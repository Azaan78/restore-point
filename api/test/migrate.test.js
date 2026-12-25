'use strict';

// The tests write throw-away SQL files into temporary folders, which is the point of them.
/* eslint-disable security/detect-non-literal-fs-filename */

// These tests need a real PostgreSQL server (DATABASE_URL), so they are skipped without one.
// Each test works in its own schema, so it cannot disturb the other tests or the seeded data.
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const { randomBytes } = require('node:crypto');
const { Pool } = require('pg');
const { migrate, listMigrations } = require('../src/migrate');

const { products } = require('../src/seed-data');
const REAL_MIGRATIONS = path.join(__dirname, '..', '..', 'db', 'migrations');
const skip = process.env.DATABASE_URL ? false : 'DATABASE_URL is not set';

function tempDir(files) {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'migrations-'));
  for (const [name, sql] of Object.entries(files)) {
    fs.writeFileSync(path.join(dir, name), sql);
  }
  return dir;
}

async function withSchema(fn) {
  const schema = `mig_${randomBytes(6).toString('hex')}`;
  const admin = new Pool({ connectionString: process.env.DATABASE_URL, max: 1 });
  await admin.query(`CREATE SCHEMA ${schema}`);
  const url = new URL(process.env.DATABASE_URL);
  url.searchParams.set('options', `-c search_path=${schema}`);
  try {
    await fn(url.toString(), admin, schema);
  } finally {
    await admin.query(`DROP SCHEMA ${schema} CASCADE`);
    await admin.end();
  }
}

test('listMigrations returns only well named files, in order', () => {
  const dir = tempDir({
    '002_second.sql': 'SELECT 1;',
    '001_first.sql': 'SELECT 1;',
    'notes.txt': 'ignore me',
    '3_bad_name.sql': 'SELECT 1;',
  });
  assert.deepEqual(listMigrations(dir), ['001_first.sql', '002_second.sql']);
});

test('applies new files in order and records them', { skip }, async () => {
  await withSchema(async (url, admin, schema) => {
    const dir = tempDir({
      '001_a.sql': 'CREATE TABLE a (id INT);',
      '002_b.sql': 'CREATE TABLE b (id INT);',
    });
    const messages = [];
    const applied = await migrate(url, dir, (m) => messages.push(m));
    assert.deepEqual(applied, ['001_a.sql', '002_b.sql']);
    assert.deepEqual(messages, ['applied 001_a.sql', 'applied 002_b.sql']);
    const { rows } = await admin.query(
      `SELECT version FROM ${schema}.schema_migrations ORDER BY version`,
    );
    assert.deepEqual(
      rows.map((r) => r.version),
      ['001_a.sql', '002_b.sql'],
    );
  });
});

test('running again applies nothing and a new file is picked up', { skip }, async () => {
  await withSchema(async (url) => {
    const dir = tempDir({ '001_a.sql': 'CREATE TABLE a (id INT);' });
    await migrate(url, dir);
    assert.deepEqual(await migrate(url, dir), []);
    fs.writeFileSync(path.join(dir, '002_b.sql'), 'CREATE TABLE b (id INT);');
    assert.deepEqual(await migrate(url, dir), ['002_b.sql']);
  });
});

test('a failing file is rolled back and not recorded', { skip }, async () => {
  await withSchema(async (url, admin, schema) => {
    const dir = tempDir({
      '001_a.sql': 'CREATE TABLE a (id INT);',
      '002_bad.sql': 'CREATE TABLE half_done (id INT); SELECT * FROM missing_table;',
    });
    await assert.rejects(migrate(url, dir), /migration 002_bad\.sql failed/);
    const { rows } = await admin.query(
      `SELECT version FROM ${schema}.schema_migrations ORDER BY version`,
    );
    assert.deepEqual(
      rows.map((r) => r.version),
      ['001_a.sql'],
    );
    const half = await admin.query(`SELECT to_regclass('${schema}.half_done') AS t`);
    assert.equal(half.rows[0].t, null);
  });
});

test('the real migrations build the schema and the catalogue', { skip }, async () => {
  await withSchema(async (url, admin, schema) => {
    const applied = await migrate(url, REAL_MIGRATIONS);
    assert.ok(applied.length >= 2);
    const { rows } = await admin.query(
      `SELECT count(*)::int AS n, count(sku)::int AS skus FROM ${schema}.products`,
    );
    // The in-memory seed and the migrations must describe the same catalogue.
    assert.equal(rows[0].n, products.length);
    assert.equal(rows[0].skus, products.filter((p) => p.sku).length);
  });
});

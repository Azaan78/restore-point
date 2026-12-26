'use strict';

const fs = require('node:fs');
const path = require('node:path');
const { Pool } = require('pg');

// Arbitrary key for the advisory lock. It makes sure only one process migrates at a
// time, even if several containers start together.
const LOCK_KEY = 481516;
const FILE_PATTERN = /^\d{3}_[a-z0-9_]+\.sql$/;

/** Migration files in the order they must run: 001_..., 002_..., and so on. */
function listMigrations(dir) {
  // The directory comes from the operator's configuration, never from a request.
  // eslint-disable-next-line security/detect-non-literal-fs-filename
  return fs
    .readdirSync(dir)
    .filter((name) => FILE_PATTERN.test(name))
    .sort();
}

/**
 * Apply every migration that has not run yet. Each file runs in its own transaction
 * and is recorded in schema_migrations, so a failed file leaves nothing half done and
 * running the command again is safe. Returns the names of the files applied.
 */
async function migrate(connectionString, dir, log = () => {}) {
  const pool = new Pool({ connectionString, max: 1 });
  const client = await pool.connect();

  try {
    await client.query('SELECT pg_advisory_lock($1)', [LOCK_KEY]);

    await client.query(
      `CREATE TABLE IF NOT EXISTS schema_migrations (
         version    TEXT PRIMARY KEY,
         applied_at TIMESTAMPTZ NOT NULL DEFAULT now()
       )`,
    );

    const { rows } = await client.query('SELECT version FROM schema_migrations');
    const done = new Set(rows.map((row) => row.version));

    const applied = [];

    for (const name of listMigrations(dir)) {
      if (done.has(name)) continue;
      // eslint-disable-next-line security/detect-non-literal-fs-filename
      const sql = fs.readFileSync(path.join(dir, name), 'utf8');

      try {
        await client.query('BEGIN');
        await client.query(sql);
        await client.query('INSERT INTO schema_migrations (version) VALUES ($1)', [name]);
        await client.query('COMMIT');
      } catch (err) {
        await client.query('ROLLBACK');
        throw new Error(`migration ${name} failed: ${err.message}`, { cause: err });
      }

      applied.push(name);
      log(`applied ${name}`);
    }

    return applied;
  } finally {
    await client.query('SELECT pg_advisory_unlock($1)', [LOCK_KEY]).catch(() => {});
    client.release();
    await pool.end();
  }
}

module.exports = { migrate, listMigrations };

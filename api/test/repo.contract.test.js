'use strict';

// The same checks run against both data stores, so the in-memory store used by the unit
// tests cannot drift from PostgreSQL. The PostgreSQL run needs DATABASE_URL, which the CI
// "integration" job and `docker compose` provide; without it only the in-memory run happens.

const { describe, test, before, after } = require('node:test');
const assert = require('node:assert/strict');
const { Pool } = require('pg');
const { createMemoryRepo } = require('../src/repo/memory');
const { createPostgresRepo } = require('../src/repo/postgres');
const { worlds, products } = require('../src/seed-data');

const implementations = [['memory', () => createMemoryRepo()]];
if (process.env.DATABASE_URL) {
  implementations.push(['postgres', () => createPostgresRepo(process.env.DATABASE_URL)]);
}

for (const [name, make] of implementations) {
  describe(`data store contract: ${name}`, () => {
    let repo;
    before(() => {
      repo = make();
    });
    after(() => repo.close());

    test('answers a readiness ping', async () => {
      await repo.ping();
    });

    test('lists every world in the seed data', async () => {
      const got = await repo.listWorlds();
      assert.deepEqual(got, worlds);
    });

    test('lists every product in the seed data', async () => {
      const got = await repo.listProducts();
      assert.deepEqual(got, products);
    });

    test('filters products by world, and returns nothing for an unknown world', async () => {
      const world = worlds[1];
      const got = await repo.listProducts({ world: world.slug });
      assert.ok(got.length > 0);
      assert.ok(got.every((p) => p.worldId === world.id));
      assert.deepEqual(await repo.listProducts({ world: 'no-such-world' }), []);
    });

    test('gets one product, or null when it does not exist', async () => {
      assert.deepEqual(await repo.getProduct(products[0].id), products[0]);
      assert.equal(await repo.getProduct(999999), null);
    });

    test('creates an order and totals it in pence', async () => {
      const [a, b] = products;
      const order = await repo.createOrder([
        { productId: a.id, quantity: 2 },
        { productId: b.id, quantity: 1 },
      ]);
      assert.ok(order.id > 0);
      assert.equal(order.totalPence, a.pricePence * 2 + b.pricePence);
    });

    test('merges repeated lines for the same product into one', async () => {
      const a = products[0];
      const order = await repo.createOrder([
        { productId: a.id, quantity: 1 },
        { productId: a.id, quantity: 2 },
      ]);
      assert.deepEqual(order.items, [{ productId: a.id, quantity: 3 }]);
      assert.equal(order.totalPence, a.pricePence * 3);
    });

    test('rejects an order that names an unknown product', async () => {
      const order = await repo.createOrder([
        { productId: products[0].id, quantity: 1 },
        { productId: 999999, quantity: 1 },
      ]);
      assert.equal(order, null);
    });
  });
}

if (process.env.DATABASE_URL) {
  describe('PostgreSQL specifics', () => {
    let pool;
    before(() => {
      pool = new Pool({ connectionString: process.env.DATABASE_URL });
    });
    after(() => pool.end());

    test('a rejected order leaves nothing behind', async () => {
      const repo = createPostgresRepo(process.env.DATABASE_URL);
      const count = async () =>
        (await pool.query('SELECT count(*)::int AS n FROM orders')).rows[0].n;
      const before = await count();
      await repo.createOrder([
        { productId: products[0].id, quantity: 1 },
        { productId: 999999, quantity: 1 },
      ]);
      assert.equal(await count(), before);
      await repo.close();
    });

    test('the readiness ping fails when the database cannot be reached', async () => {
      const repo = createPostgresRepo('postgres://nobody:nope@127.0.0.1:1/none');
      await assert.rejects(repo.ping());
      await repo.close();
    });
  });
}

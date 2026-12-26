'use strict';

// The same checks run against both data stores, so the in-memory store used by the unit
// tests cannot drift from PostgreSQL. The PostgreSQL run needs DATABASE_URL, which the CI
// "integration" job and `docker compose` provide; without it only the in-memory run happens.

const { describe, test, before, after } = require('node:test');
const assert = require('node:assert/strict');
const { Pool } = require('pg');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const { createMemoryRepo } = require('../src/repo/memory');
const { createFileRepo } = require('../src/repo/file');
const { createPostgresRepo } = require('../src/repo/postgres');
const { worlds, products } = require('../src/seed-data');
const { StockError, OrderStateError } = require('../src/errors');

// PostgreSQL keeps its stock between runs, so it is reset to the seed level first.
async function resetStock() {
  const pool = new Pool({ connectionString: process.env.DATABASE_URL });
  await pool.query('UPDATE products SET stock = 20');
  await pool.end();
}

const implementations = [
  ['memory', () => createMemoryRepo(), async () => {}],
  [
    'file',
    () =>
      createFileRepo(
        path.join(fs.mkdtempSync(path.join(os.tmpdir(), 'rp-contract-')), 'store.json'),
      ),
    async () => {},
  ],
];

if (process.env.DATABASE_URL) {
  implementations.push([
    'postgres',
    () => createPostgresRepo(process.env.DATABASE_URL),
    resetStock,
  ]);
}

for (const [name, make, prepare] of implementations) {
  describe(`data store contract: ${name}`, () => {
    let repo;

    before(async () => {
      await prepare();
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

    test('gives each Y2K site product a unique SKU and leaves the original products without one', async () => {
      const got = await repo.listProducts();
      const withSku = got.filter((p) => p.sku !== null);
      assert.equal(withSku.length, 33);
      assert.ok(withSku.every((p) => /^SU[A-Z0-9]+$/.test(p.sku)));
      assert.equal(new Set(withSku.map((p) => p.sku)).size, withSku.length);
      assert.equal(got.length - withSku.length, 7);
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
      assert.equal(order.status, 'placed');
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

    test('takes stock when an order is placed', async () => {
      const tote = products[6];
      const before = (await repo.getProduct(tote.id)).stock;
      await repo.createOrder([{ productId: tote.id, quantity: 3 }]);
      assert.equal((await repo.getProduct(tote.id)).stock, before - 3);
    });

    test('refuses more than is in stock and changes nothing', async () => {
      const [vest, tote] = [products[5], products[6]];
      const vestBefore = (await repo.getProduct(vest.id)).stock;
      const toteBefore = (await repo.getProduct(tote.id)).stock;

      await assert.rejects(
        repo.createOrder([
          { productId: vest.id, quantity: 1 },
          { productId: tote.id, quantity: 1000 },
        ]),
        (err) => err instanceof StockError && err.productId === tote.id,
      );

      assert.equal((await repo.getProduct(vest.id)).stock, vestBefore);
      assert.equal((await repo.getProduct(tote.id)).stock, toteBefore);
    });

    test('reads an order back, or null when it does not exist', async () => {
      const placed = await repo.createOrder([{ productId: products[3].id, quantity: 2 }]);
      assert.deepEqual(await repo.getOrder(placed.id), placed);
      assert.equal(await repo.getOrder(999999), null);
    });

    test('cancelling puts the stock back and cannot be done twice', async () => {
      const top = products[4];
      const before = (await repo.getProduct(top.id)).stock;
      const placed = await repo.createOrder([{ productId: top.id, quantity: 2 }]);
      assert.equal((await repo.getProduct(top.id)).stock, before - 2);

      const cancelled = await repo.cancelOrder(placed.id);
      assert.equal(cancelled.status, 'cancelled');
      assert.equal((await repo.getProduct(top.id)).stock, before);

      await assert.rejects(
        repo.cancelOrder(placed.id),
        (err) => err instanceof OrderStateError && err.status === 'cancelled',
      );

      assert.equal((await repo.getProduct(top.id)).stock, before);
      assert.equal(await repo.cancelOrder(999999), null);
    });

    test('sets stock for a product, or returns null for an unknown one', async () => {
      const mist = products[4];
      const updated = await repo.setStock(mist.id, 7);
      assert.deepEqual(updated, { ...mist, stock: 7 });
      assert.equal((await repo.getProduct(mist.id)).stock, 7);
      assert.equal(await repo.setStock(999999, 5), null);
      await repo.setStock(mist.id, mist.stock);
    });

    test('lists the newest orders first and respects the limit', async () => {
      const first = await repo.createOrder([{ productId: products[1].id, quantity: 1 }]);
      const second = await repo.createOrder([{ productId: products[1].id, quantity: 1 }]);
      const listed = await repo.listOrders({ limit: 2 });

      assert.deepEqual(
        listed.map((o) => o.id),
        [second.id, first.id],
      );

      assert.deepEqual(Object.keys(listed[0]).sort(), ['id', 'status', 'totalPence']);
      assert.equal((await repo.listOrders({ limit: 1 })).length, 1);
    });
  });
}

if (process.env.DATABASE_URL) {
  describe('PostgreSQL specifics', () => {
    let pool;

    before(async () => {
      pool = new Pool({ connectionString: process.env.DATABASE_URL });
      await pool.query('UPDATE products SET stock = 20');
    });

    after(() => pool.end());

    const count = async () => (await pool.query('SELECT count(*)::int AS n FROM orders')).rows[0].n;

    test('a rejected order leaves nothing behind', async () => {
      const repo = createPostgresRepo(process.env.DATABASE_URL);
      const before = await count();

      await repo.createOrder([
        { productId: products[0].id, quantity: 1 },
        { productId: 999999, quantity: 1 },
      ]);

      assert.equal(await count(), before);
      await repo.close();
    });

    test('an order that runs out of stock leaves no order row behind', async () => {
      const repo = createPostgresRepo(process.env.DATABASE_URL);
      const before = await count();

      await assert.rejects(
        repo.createOrder([{ productId: products[6].id, quantity: 1000 }]),
        StockError,
      );

      assert.equal(await count(), before);
      await repo.close();
    });

    test('customers racing for the last items never oversell', async () => {
      const repo = createPostgresRepo(process.env.DATABASE_URL);
      const cap = products[3].id;
      await pool.query('UPDATE products SET stock = 5 WHERE id = $1', [cap]);

      const results = await Promise.allSettled(
        Array.from({ length: 12 }, () => repo.createOrder([{ productId: cap, quantity: 1 }])),
      );

      const won = results.filter((r) => r.status === 'fulfilled');
      const lost = results.filter((r) => r.status === 'rejected');
      assert.equal(won.length, 5);
      assert.equal(lost.length, 7);
      assert.ok(lost.every((r) => r.reason instanceof StockError));
      const { rows } = await pool.query('SELECT stock FROM products WHERE id = $1', [cap]);
      assert.equal(rows[0].stock, 0);

      await pool.query('UPDATE products SET stock = 20 WHERE id = $1', [cap]);
      await repo.close();
    });

    test('the database itself refuses negative stock', async () => {
      await assert.rejects(pool.query('UPDATE products SET stock = -1 WHERE id = 1'), /check/i);
    });

    test('the readiness ping fails when the database cannot be reached', async () => {
      const repo = createPostgresRepo('postgres://nobody:nope@127.0.0.1:1/none');
      await assert.rejects(repo.ping());
      await repo.close();
    });
  });
}

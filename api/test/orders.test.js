'use strict';

// Order, stock and cancellation behaviour through the HTTP API. Each test gets its own
// app and its own in-memory store, so stock changes in one test never affect another.
const test = require('node:test');
const assert = require('node:assert/strict');
const { createApp } = require('../src/app');
const { createMemoryRepo } = require('../src/repo/memory');

async function start(t) {
  const app = createApp({ repo: createMemoryRepo(), instanceId: 'test' });

  const server = await new Promise((resolve) => {
    const s = app.listen(0, () => resolve(s));
  });

  t.after(() => server.close());
  const base = `http://127.0.0.1:${server.address().port}`;

  const post = (path, body) =>
    fetch(base + path, {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify(body),
    });

  const stockOf = async (id) => (await (await fetch(`${base}/api/products/${id}`)).json()).stock;
  return { base, post, stockOf };
}

test('placing an order takes stock and the order can be read back', async (t) => {
  const { base, post, stockOf } = await start(t);
  const res = await post('/api/orders', { items: [{ productId: 7, quantity: 4 }] });
  assert.equal(res.status, 201);
  const order = await res.json();
  assert.equal(order.status, 'placed');
  assert.equal(await stockOf(7), 16);

  const again = await fetch(`${base}/api/orders/${order.id}`);
  assert.equal(again.status, 200);
  assert.deepEqual(await again.json(), order);
});

test('ordering more than is in stock returns 409 and takes nothing', async (t) => {
  const { post, stockOf } = await start(t);

  const res = await post('/api/orders', {
    items: [
      { productId: 1, quantity: 1 },
      { productId: 2, quantity: 10 },
      { productId: 2, quantity: 10 },
      { productId: 2, quantity: 10 },
    ],
  });

  assert.equal(res.status, 409);
  const body = await res.json();
  assert.equal(body.error, 'not enough stock');
  assert.equal(body.productId, 2);
  assert.equal(await stockOf(1), 20);
  assert.equal(await stockOf(2), 20);
});

test('the last items can be bought exactly, then the product is sold out', async (t) => {
  const { post, stockOf } = await start(t);

  assert.equal(
    (await post('/api/orders', { items: [{ productId: 3, quantity: 10 }] })).status,
    201,
  );

  assert.equal(
    (await post('/api/orders', { items: [{ productId: 3, quantity: 10 }] })).status,
    201,
  );

  assert.equal(await stockOf(3), 0);
  assert.equal((await post('/api/orders', { items: [{ productId: 3, quantity: 1 }] })).status, 409);
});

test('reading an order rejects bad ids and unknown orders', async (t) => {
  const { base } = await start(t);
  assert.equal((await fetch(`${base}/api/orders/abc`)).status, 400);
  assert.equal((await fetch(`${base}/api/orders/0`)).status, 400);
  assert.equal((await fetch(`${base}/api/orders/999`)).status, 404);
});

test('cancelling restores stock, and a second cancel is a 409', async (t) => {
  const { post, stockOf } = await start(t);

  const placed = await (
    await post('/api/orders', { items: [{ productId: 5, quantity: 6 }] })
  ).json();

  assert.equal(await stockOf(5), 14);

  const res = await post(`/api/orders/${placed.id}/cancel`, {});
  assert.equal(res.status, 200);
  assert.equal((await res.json()).status, 'cancelled');
  assert.equal(await stockOf(5), 20);

  const second = await post(`/api/orders/${placed.id}/cancel`, {});
  assert.equal(second.status, 409);
  assert.equal((await second.json()).status, 'cancelled');
  assert.equal(await stockOf(5), 20);
});

test('cancelling rejects bad ids and unknown orders', async (t) => {
  const { post } = await start(t);
  assert.equal((await post('/api/orders/abc/cancel', {})).status, 400);
  assert.equal((await post('/api/orders/999/cancel', {})).status, 404);
});

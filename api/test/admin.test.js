'use strict';

// The admin routes sit behind an API key. These tests cover each way in and each way out.
const test = require('node:test');
const assert = require('node:assert/strict');
const { createApp } = require('../src/app');
const { createMemoryRepo } = require('../src/repo/memory');

const KEY = 'test-admin-key';

async function start(t, adminApiKey = KEY) {
  const app = createApp({ repo: createMemoryRepo(), instanceId: 'test', adminApiKey });

  const server = await new Promise((resolve) => {
    const s = app.listen(0, () => resolve(s));
  });

  t.after(() => server.close());
  const base = `http://127.0.0.1:${server.address().port}`;

  const call = (method, path, { key, body } = {}) =>
    fetch(base + path, {
      method,
      headers: { 'content-type': 'application/json', ...(key ? { 'x-api-key': key } : {}) },
      body: body === undefined ? undefined : JSON.stringify(body),
    });

  return { call };
}

test('the admin api is switched off when no key is configured', async (t) => {
  const { call } = await start(t, '');
  const res = await call('GET', '/api/admin/orders', { key: KEY });
  assert.equal(res.status, 503);
});

test('a missing or wrong key is refused with 401', async (t) => {
  const { call } = await start(t);
  assert.equal((await call('GET', '/api/admin/orders')).status, 401);
  assert.equal((await call('GET', '/api/admin/orders', { key: 'wrong' })).status, 401);
  assert.equal((await call('GET', '/api/admin/orders', { key: `${KEY}x` })).status, 401);
});

test('the right key lists orders, newest first, with a limit', async (t) => {
  const { call } = await start(t);

  for (const productId of [1, 2, 3]) {
    await call('POST', '/api/orders', { body: { items: [{ productId, quantity: 1 }] } });
  }

  const res = await call('GET', '/api/admin/orders?limit=2', { key: KEY });
  assert.equal(res.status, 200);
  const orders = await res.json();

  assert.deepEqual(
    orders.map((o) => o.id),
    [3, 2],
  );

  const odd = await call('GET', '/api/admin/orders?limit=banana', { key: KEY });
  assert.equal((await odd.json()).length, 3);
});

test('restocking changes the stock level and an order can then succeed', async (t) => {
  const { call } = await start(t);
  const sold = await call('PATCH', '/api/admin/products/4/stock', { key: KEY, body: { stock: 0 } });
  assert.equal(sold.status, 200);
  assert.equal((await sold.json()).stock, 0);

  const refused = await call('POST', '/api/orders', {
    body: { items: [{ productId: 4, quantity: 1 }] },
  });

  assert.equal(refused.status, 409);

  await call('PATCH', '/api/admin/products/4/stock', { key: KEY, body: { stock: 5 } });

  const ok = await call('POST', '/api/orders', {
    body: { items: [{ productId: 4, quantity: 1 }] },
  });

  assert.equal(ok.status, 201);
});

test('restocking rejects bad ids, bad values and unknown products', async (t) => {
  const { call } = await start(t);
  const patch = (id, body) => call('PATCH', `/api/admin/products/${id}/stock`, { key: KEY, body });
  assert.equal((await patch('abc', { stock: 1 })).status, 400);
  assert.equal((await patch(1, { stock: -1 })).status, 400);
  assert.equal((await patch(1, { stock: 1.5 })).status, 400);
  assert.equal((await patch(1, { stock: 'lots' })).status, 400);
  assert.equal((await patch(1, { stock: 100001 })).status, 400);
  assert.equal((await patch(1, {})).status, 400);
  assert.equal((await patch(999, { stock: 1 })).status, 404);
});

test('restocking needs the key too', async (t) => {
  const { call } = await start(t);
  const res = await call('PATCH', '/api/admin/products/1/stock', { body: { stock: 1 } });
  assert.equal(res.status, 401);
});

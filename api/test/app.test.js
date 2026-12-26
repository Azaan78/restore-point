'use strict';

const { test, before, after } = require('node:test');
const assert = require('node:assert/strict');
const { createApp } = require('../src/app');
const { createLogger } = require('../src/logger');
const { createMemoryRepo } = require('../src/repo/memory');

// keep the test output free of request log lines
const silent = createLogger(() => {});

let server;
let base;

before(async () => {
  const app = createApp({ repo: createMemoryRepo(), instanceId: 'test', logger: silent });

  await new Promise((resolve) => {
    server = app.listen(0, resolve);
  });

  base = `http://127.0.0.1:${server.address().port}`;
});

after(() => server.close());

const post = (path, body) =>
  fetch(base + path, {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify(body),
  });

test('GET /health returns ok and names the instance', async () => {
  const res = await fetch(`${base}/health`);
  assert.equal(res.status, 200);
  assert.deepEqual(await res.json(), { status: 'ok' });
  assert.equal(res.headers.get('x-instance-id'), 'test');
});

test('GET /ready returns ready when the data store answers', async () => {
  const res = await fetch(`${base}/ready`);
  assert.equal(res.status, 200);
});

test('GET /api/products lists the catalogue and can filter by world', async () => {
  const all = await (await fetch(`${base}/api/products`)).json();
  assert.ok(all.length >= 5);
  const neon = await (await fetch(`${base}/api/products?world=neon`)).json();
  assert.ok(neon.length > 0 && neon.length < all.length);
  const none = await (await fetch(`${base}/api/products?world=nope`)).json();
  assert.deepEqual(none, []);
});

test('products carry a SKU so the site can match them to its own catalogue', async () => {
  const site = await (await fetch(`${base}/api/products/28`)).json();
  assert.equal(site.sku, 'SU00025224');
  assert.equal(site.name, 'Punk Denim Mini Skirt');
  const original = await (await fetch(`${base}/api/products/1`)).json();
  assert.equal(original.sku, null);
});

test('GET /api/products/:id returns one product, 404 if missing, 400 if invalid', async () => {
  assert.equal((await fetch(`${base}/api/products/1`)).status, 200);
  assert.equal((await fetch(`${base}/api/products/9999`)).status, 404);
  assert.equal((await fetch(`${base}/api/products/abc`)).status, 400);
});

test('POST /api/orders totals the basket in pence', async () => {
  const res = await post('/api/orders', {
    items: [
      { productId: 1, quantity: 2 },
      { productId: 4, quantity: 1 },
    ],
  });

  assert.equal(res.status, 201);
  assert.equal((await res.json()).totalPence, 2400 * 2 + 1800);
});

test('POST /api/orders accepts the same product on two lines', async () => {
  const res = await post('/api/orders', {
    items: [
      { productId: 1, quantity: 1 },
      { productId: 1, quantity: 2 },
    ],
  });

  assert.equal(res.status, 201);
  const order = await res.json();
  assert.deepEqual(order.items, [{ productId: 1, quantity: 3 }]);
  assert.equal(order.totalPence, 2400 * 3);
});

test('POST /api/orders rejects bad input', async () => {
  assert.equal((await post('/api/orders', {})).status, 400);

  assert.equal(
    (await post('/api/orders', { items: [{ productId: 1, quantity: 99 }] })).status,
    400,
  );

  assert.equal(
    (await post('/api/orders', { items: [{ productId: 9999, quantity: 1 }] })).status,
    422,
  );
});

test('unknown routes return a JSON 404', async () => {
  const res = await fetch(`${base}/nothing-here`);
  assert.equal(res.status, 404);
  assert.deepEqual(await res.json(), { error: 'not found' });
});

test('GET /metrics exposes request counters using the route pattern', async () => {
  await fetch(`${base}/api/products/1`);
  const text = await (await fetch(`${base}/metrics`)).text();
  assert.match(text, /http_requests_total\{[^}]*route="\/api\/products\/:id"[^}]*\}/);
  assert.match(text, /http_request_duration_seconds_bucket/);
});

test('security headers are set and the framework is not advertised', async () => {
  const res = await fetch(`${base}/health`);
  assert.equal(res.headers.get('x-content-type-options'), 'nosniff');
  assert.equal(res.headers.get('x-powered-by'), null);
});

test('the API rate limiter returns 429 once the limit is passed', async () => {
  const limited = createApp({ repo: createMemoryRepo(), rateLimitPerMinute: 3, logger: silent });

  const srv = await new Promise((resolve) => {
    const s = limited.listen(0, () => resolve(s));
  });

  try {
    const url = `http://127.0.0.1:${srv.address().port}/api/products`;
    const codes = [];
    for (let i = 0; i < 5; i += 1) codes.push((await fetch(url)).status);
    assert.deepEqual(codes, [200, 200, 200, 429, 429]);
  } finally {
    srv.close();
  }
});

const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

// The script is a browser file; load it into a bare context (no window), which exposes only
// the pure functions, and read what it exports.
const source = fs.readFileSync(path.join(__dirname, '..', 'js', 'checkout-api.js'), 'utf8');
const context = vm.createContext({});
vm.runInContext(source, context);
const { priceLines, describeResult, submitOrder, money } = context.RPCheckout;

// Objects made inside the VM context have a different prototype, so compare plain copies.
const plain = (value) => JSON.parse(JSON.stringify(value));

const prods = [
  { id: 'SU1', apiId: 28, price: 28 },
  { id: 'SU2', apiId: 29, price: 36.5 },
  // no API match
  { id: 'SU3', price: 10 },
];

test('money formats pence as pounds', () => {
  assert.equal(money(2800), '\u00a328.00');
  assert.equal(money(5), '\u00a30.05');
});

test('prices lines by the API id and adds up the total in pence', () => {
  const lines = [
    { id: 'SU1', qty: 2 },
    { id: 'SU2', qty: 1 },
  ];

  const result = priceLines(lines, prods);

  assert.deepEqual(plain(result.items), [
    { productId: 28, quantity: 2 },
    { productId: 29, quantity: 1 },
  ]);

  assert.equal(result.totalPence, 2 * 2800 + 3650);
  assert.deepEqual(plain(result.unmatched), []);
});

test('leaves out lines the API does not know and reports them', () => {
  const result = priceLines(
    [
      { id: 'SU1', qty: 1 },
      { id: 'SU3', qty: 1 },
      { id: 'NOPE', qty: 1 },
    ],
    prods,
  );

  assert.deepEqual(plain(result.items), [{ productId: 28, quantity: 1 }]);
  assert.deepEqual(plain(result.unmatched), ['SU3', 'NOPE']);
});

test('an empty bag prices to nothing', () => {
  assert.deepEqual(plain(priceLines([], prods)), { items: [], totalPence: 0, unmatched: [] });
});

test('avoids floating point drift when a price has pence', () => {
  const result = priceLines([{ id: 'X', qty: 3 }], [{ id: 'X', apiId: 1, price: 0.1 + 0.2 }]);
  assert.equal(result.totalPence, 90);
});

test('describes each answer the API can give', () => {
  assert.match(describeResult(201, { id: 7, totalPence: 5600 }), /#7 placed for \u00a356\.00/);
  assert.match(describeResult(201, null), /placed\. No payment/);
  assert.match(describeResult(409), /sold out/);
  assert.match(describeResult(422), /no longer in the catalogue/);
  assert.match(describeResult(429), /Too many requests/);
  assert.match(describeResult(500), /could not be placed/);
});

test('posts the items as JSON and reports a 201 as ok', async () => {
  let seen;

  const result = await submitOrder([{ productId: 28, quantity: 2 }], async (url, init) => {
    seen = { url, init };
    return { status: 201, json: async () => ({ id: 3, totalPence: 5600 }) };
  });

  assert.equal(seen.url, '/api/orders');
  assert.equal(seen.init.method, 'POST');
  assert.equal(seen.init.headers['content-type'], 'application/json');
  assert.deepEqual(JSON.parse(seen.init.body), { items: [{ productId: 28, quantity: 2 }] });
  assert.equal(result.ok, true);
  assert.match(result.message, /Demo order #3/);
});

test('a sold-out answer is not ok and keeps the bag', async () => {
  const result = await submitOrder([{ productId: 28, quantity: 1 }], async () => ({
    status: 409,
    json: async () => ({ error: 'not enough stock' }),
  }));

  assert.equal(result.ok, false);
  assert.equal(result.status, 409);
  assert.match(result.message, /sold out/);
});

test('an answer that is not JSON still gives a message', async () => {
  const result = await submitOrder([], async () => ({
    status: 502,
    json: async () => {
      throw new Error('not json');
    },
  }));

  assert.equal(result.ok, false);
  assert.match(result.message, /could not be placed/);
});

test('a network failure never throws', async () => {
  const result = await submitOrder([], async () => {
    throw new Error('offline');
  });

  assert.equal(result.ok, false);
  assert.equal(result.status, 0);
  assert.match(result.message, /Could not reach the shop/);
});

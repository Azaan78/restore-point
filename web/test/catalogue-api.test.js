const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

// The adapter is a browser script, so load it into a bare context and read what it exports.
const source = fs.readFileSync(path.join(__dirname, '..', 'js', 'catalogue-api.js'), 'utf8');

function loadAdapter() {
  const context = vm.createContext({});
  vm.runInContext(source, context);
  return context.RPCatalogue;
}

const { mergeCatalogue, loadCatalogue } = loadAdapter();

const apiRows = [
  {
    id: 28,
    worldId: 1,
    sku: 'SU00025224',
    name: 'Punk Denim Mini Skirt',
    pricePence: 2800,
    stock: 20,
  },
  { id: 1, worldId: 1, sku: null, name: 'Chrome Baby Tee', pricePence: 2400, stock: 0 },
];

const siteProducts = () => [
  { id: 'SU00025224', name: 'Punk Denim Mini Skirt' },
  { id: 'SU99999999', name: 'Not in the API' },
];

const okResponse = (body) => ({ ok: true, json: async () => body });

test('merges price in pounds, stock and API id onto the product with the same SKU', () => {
  const prods = siteProducts();
  assert.equal(mergeCatalogue(prods, apiRows), 1);
  assert.equal(prods[0].price, 28);
  assert.equal(prods[0].stock, 20);
  assert.equal(prods[0].apiId, 28);
});

test('leaves products the API does not know untouched', () => {
  const prods = siteProducts();
  mergeCatalogue(prods, apiRows);
  assert.deepEqual(prods[1], { id: 'SU99999999', name: 'Not in the API' });
});

test('ignores API rows without a SKU and rows with a bad price', () => {
  const prods = siteProducts();

  const rows = [
    { id: 1, sku: null, pricePence: 100, stock: 1 },
    { id: 2, sku: 'SU00025224', pricePence: -5, stock: 1 },
    { id: 3, sku: 'SU00025224', pricePence: 'free', stock: 1 },
  ];

  assert.equal(mergeCatalogue(prods, rows), 0);
  assert.equal(prods[0].price, undefined);
});

test('loadCatalogue merges the API answer and reports the match count', async () => {
  const win = { __rp: { prods: siteProducts() } };
  const matched = await loadCatalogue(win, async () => okResponse(apiRows));
  assert.equal(matched, 1);
  assert.equal(win.__rp.prods[0].price, 28);
});

test('loadCatalogue announces the merge to the page', async () => {
  const events = [];

  const win = {
    __rp: { prods: siteProducts() },
    CustomEvent: class {
      constructor(type, init) {
        this.type = type;
        this.detail = init.detail;
      }
    },
    dispatchEvent: (e) => events.push(e),
  };

  await loadCatalogue(win, async () => okResponse(apiRows));
  assert.equal(events.length, 1);
  assert.equal(events[0].type, 'rp:catalogue');
  assert.equal(events[0].detail.matched, 1);
});

test('keeps the built-in catalogue when the API is unreachable', async () => {
  const win = { __rp: { prods: siteProducts() } };

  const matched = await loadCatalogue(win, async () => {
    throw new Error('network down');
  });

  assert.equal(matched, 0);
  assert.equal(win.__rp.prods[0].price, undefined);
});

test('keeps the built-in catalogue on an error status or an unexpected body', async () => {
  const bad = { __rp: { prods: siteProducts() } };
  assert.equal(await loadCatalogue(bad, async () => ({ ok: false, json: async () => [] })), 0);
  assert.equal(await loadCatalogue(bad, async () => okResponse({ error: 'nope' })), 0);
  assert.equal(bad.__rp.prods[0].price, undefined);
});

test('does nothing when the site has not built its catalogue', async () => {
  assert.equal(await loadCatalogue({}, async () => okResponse(apiRows)), 0);
});

'use strict';

const { describe, test, beforeEach, afterEach } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const { createFileRepo } = require('../src/repo/file');
const { products } = require('../src/seed-data');

// Product 28 is stocked (20), unlike product 1, which starts sold out.
const STOCKED = 28;

function recordingLogger() {
  const lines = [];
  const add = (level) => (message, fields) => lines.push({ level, message, ...fields });
  return { lines, info: add('info'), warn: add('warn'), error: add('error') };
}

describe('file-backed data store', () => {
  let dir;
  let file;

  beforeEach(() => {
    dir = fs.mkdtempSync(path.join(os.tmpdir(), 'rp-file-'));
    file = path.join(dir, 'data', 'store.json');
  });

  afterEach(() => fs.rmSync(dir, { recursive: true, force: true }));

  test('creates the folder and writes the seed state on first start', async () => {
    createFileRepo(file);
    const saved = JSON.parse(fs.readFileSync(file, 'utf8'));
    assert.equal(saved.catalogue.length, products.length);
    assert.deepEqual(saved.orders, []);
  });

  test('an order and the stock it took survive a restart', async () => {
    const first = createFileRepo(file);
    const order = await first.createOrder([{ productId: STOCKED, quantity: 2 }]);

    const second = createFileRepo(file);
    assert.deepEqual(await second.getOrder(order.id), order);
    assert.equal((await second.getProduct(STOCKED)).stock, 18);
  });

  test('order numbers carry on after a restart instead of starting again', async () => {
    const first = createFileRepo(file);
    await first.createOrder([{ productId: STOCKED, quantity: 1 }]);

    const second = createFileRepo(file);
    const next = await second.createOrder([{ productId: STOCKED, quantity: 1 }]);
    assert.equal(next.id, 2);
  });

  test('cancelling puts the stock back, and that survives a restart too', async () => {
    const first = createFileRepo(file);
    const order = await first.createOrder([{ productId: STOCKED, quantity: 3 }]);
    await first.cancelOrder(order.id);

    const second = createFileRepo(file);
    assert.equal((await second.getOrder(order.id)).status, 'cancelled');
    assert.equal((await second.getProduct(STOCKED)).stock, 20);
  });

  test('an admin stock change survives a restart', async () => {
    await createFileRepo(file).setStock(STOCKED, 7);
    assert.equal((await createFileRepo(file).getProduct(STOCKED)).stock, 7);
  });

  test('leaves no temporary file behind after a save', async () => {
    await createFileRepo(file).createOrder([{ productId: STOCKED, quantity: 1 }]);
    assert.deepEqual(fs.readdirSync(path.dirname(file)), ['store.json']);
  });

  test('adds products that a file from an older release does not have, and keeps saved stock', async () => {
    fs.mkdirSync(path.dirname(file), { recursive: true });
    const old = products.slice(0, 2).map((p) => ({ ...p, stock: 5 }));
    fs.writeFileSync(file, JSON.stringify({ catalogue: old, orders: [] }));

    const repo = createFileRepo(file);
    assert.equal((await repo.listProducts()).length, products.length);
    assert.equal((await repo.getProduct(products[0].id)).stock, 5);
    assert.equal((await repo.getProduct(STOCKED)).stock, 20);
  });

  test('sets a corrupt file aside, says so, and starts from the seed data', async () => {
    fs.mkdirSync(path.dirname(file), { recursive: true });
    fs.writeFileSync(file, '{not json');
    const logger = recordingLogger();

    const repo = createFileRepo(file, { logger });
    assert.equal((await repo.listProducts()).length, products.length);
    assert.ok(fs.existsSync(`${file}.corrupt`));
    assert.ok(logger.lines.some((l) => l.level === 'warn' && /unreadable/.test(l.message)));
  });

  test('sets aside a file that parses but is not a saved store', async () => {
    fs.mkdirSync(path.dirname(file), { recursive: true });
    fs.writeFileSync(file, JSON.stringify({ hello: 'world' }));
    const repo = createFileRepo(file, { logger: recordingLogger() });
    assert.equal((await repo.listProducts()).length, products.length);
    assert.ok(fs.existsSync(`${file}.corrupt`));
  });

  test('keeps working in memory, and logs it, when the file cannot be written', async () => {
    // A regular file where the data folder should be makes every write fail.
    const blocker = path.join(dir, 'blocker');
    fs.writeFileSync(blocker, 'x');
    const logger = recordingLogger();

    const repo = createFileRepo(path.join(blocker, 'store.json'), { logger });
    const order = await repo.createOrder([{ productId: STOCKED, quantity: 1 }]);
    assert.equal(order.status, 'placed');
    assert.ok(logger.lines.some((l) => l.level === 'warn' && /data folder/.test(l.message)));
    assert.ok(logger.lines.some((l) => l.level === 'error' && /could not save/.test(l.message)));
  });
});

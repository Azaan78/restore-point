'use strict';

const { describe, test, before, after } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const { createApp } = require('../src/app');
const { createLogger } = require('../src/logger');
const { createMemoryRepo } = require('../src/repo/memory');
const { cacheControlFor } = require('../src/web');

const silent = createLogger(() => {});

// A throw-away storefront: big enough text files that compression applies (it skips tiny ones).
function makeWebDir() {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'rp-web-'));
  for (const folder of ['a', 'audio', 'm', 'css', 'js']) fs.mkdirSync(path.join(dir, folder));
  const filler = 'x'.repeat(4000);

  fs.writeFileSync(
    path.join(dir, 'index.html'),
    `<!doctype html><title>Restore Point</title>${filler}`,
  );

  fs.writeFileSync(path.join(dir, 'css', 'site.css'), `body{color:red}/*${filler}*/`);
  fs.writeFileSync(path.join(dir, 'js', 'app.js'), `window.x=1;/*${filler}*/`);
  fs.writeFileSync(path.join(dir, 'a', 'abc123.png'), 'png');
  fs.writeFileSync(path.join(dir, 'audio', 'song.mp3'), 'mp3');
  fs.writeFileSync(path.join(dir, 'm', 'jay.webp'), 'webp');
  return dir;
}

function start(webDir) {
  const app = createApp({ repo: createMemoryRepo(), logger: silent, webDir });
  return new Promise((resolve) => {
    const server = app.listen(0, () =>
      resolve({ server, base: `http://127.0.0.1:${server.address().port}` }),
    );
  });
}

describe('storefront served by the API', () => {
  let dir;
  let server;
  let base;

  before(async () => {
    dir = makeWebDir();
    ({ server, base } = await start(dir));
  });

  after(() => {
    server.close();
    fs.rmSync(dir, { recursive: true, force: true });
  });

  test('serves the page at /', async () => {
    const res = await fetch(`${base}/`);
    assert.equal(res.status, 200);
    assert.match(res.headers.get('content-type'), /text\/html/);
    assert.match(await res.text(), /Restore Point/);
    assert.equal(res.headers.get('cache-control'), 'no-cache');
  });

  test('keeps hash-named media for a month and marks it immutable', async () => {
    const res = await fetch(`${base}/a/abc123.png`);
    assert.equal(res.status, 200);
    assert.equal(res.headers.get('cache-control'), 'public, max-age=2592000, immutable');
  });

  test('keeps fixed-name media for a week', async () => {
    for (const file of ['audio/song.mp3', 'm/jay.webp']) {
      const res = await fetch(`${base}/${file}`);
      assert.equal(res.status, 200);
      assert.equal(res.headers.get('cache-control'), 'public, max-age=604800');
    }
  });

  test('keeps styles and scripts for five minutes, then revalidates', async () => {
    for (const file of ['css/site.css', 'js/app.js']) {
      const res = await fetch(`${base}/${file}`);
      assert.equal(res.status, 200);
      assert.equal(res.headers.get('cache-control'), 'public, max-age=300, must-revalidate');
    }
  });

  test('compresses text files when the browser accepts gzip', async () => {
    const res = await fetch(`${base}/js/app.js`, { headers: { 'accept-encoding': 'gzip' } });
    assert.equal(res.headers.get('content-encoding'), 'gzip');
  });

  test('a missing asset is a JSON 404, not the page', async () => {
    const res = await fetch(`${base}/a/missing.png`);
    assert.equal(res.status, 404);
    assert.deepEqual(await res.json(), { error: 'not found' });
  });

  test('the API and probes still answer as before', async () => {
    assert.deepEqual(await (await fetch(`${base}/health`)).json(), { status: 'ok' });
    const products = await (await fetch(`${base}/api/products`)).json();
    assert.ok(Array.isArray(products) && products.length > 0);
    const unknown = await fetch(`${base}/api/nothing-here`);
    assert.equal(unknown.status, 404);
    assert.deepEqual(await unknown.json(), { error: 'not found' });
  });

  test('sends a content security policy that lets the scene run and nothing else in', async () => {
    const csp = (await fetch(`${base}/`)).headers.get('content-security-policy');
    assert.match(csp, /default-src 'self'/);
    assert.match(csp, /img-src 'self' data: blob:/);
    assert.match(csp, /worker-src 'self' blob:/);
    assert.doesNotMatch(csp, /unsafe-eval/);
    assert.match(csp, /object-src 'none'/);
  });
});

test('without a web folder the root is the JSON 404 it always was', async () => {
  const { server, base } = await start(undefined);

  try {
    const res = await fetch(`${base}/`);
    assert.equal(res.status, 404);
    assert.deepEqual(await res.json(), { error: 'not found' });
  } finally {
    server.close();
  }
});

test('cacheControlFor falls back to revalidating for any other file', () => {
  const dir = path.join(os.tmpdir(), 'site');
  assert.equal(cacheControlFor(dir, path.join(dir, 'robots.txt')), 'no-cache');
});

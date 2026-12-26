'use strict';

const { test, before, after } = require('node:test');
const assert = require('node:assert/strict');
const { createApp } = require('../src/app');
const { createLogger } = require('../src/logger');
const { createMemoryRepo } = require('../src/repo/memory');

const lines = [];
let server;
let base;

before(async () => {
  const logger = createLogger((line) => lines.push(JSON.parse(line)));
  const repo = createMemoryRepo();

  repo.listWorlds = async () => {
    throw new Error('database exploded');
  };

  const app = createApp({ repo, logger });

  await new Promise((resolve) => {
    server = app.listen(0, resolve);
  });

  base = `http://127.0.0.1:${server.address().port}`;
});

after(() => server.close());

const lastLine = () => lines[lines.length - 1];

// The log line is written when the response finishes, which can be just after fetch resolves.
const settle = () => new Promise((resolve) => setTimeout(resolve, 20));

test('logs one structured line per request with the route pattern and status', async () => {
  lines.length = 0;
  const res = await fetch(`${base}/api/products/1`);
  await settle();
  assert.equal(res.status, 200);
  assert.equal(lines.length, 1);
  assert.equal(lastLine().level, 'info');
  assert.equal(lastLine().message, 'request');
  assert.equal(lastLine().method, 'GET');
  assert.equal(lastLine().route, '/api/products/:id');
  assert.equal(lastLine().status, 200);
  assert.equal(typeof lastLine().durationMs, 'number');
  assert.ok(Date.parse(lastLine().time));
});

test('returns the request id in a header and logs the same id', async () => {
  lines.length = 0;
  const res = await fetch(`${base}/api/products/1`);
  await settle();
  assert.equal(res.headers.get('x-request-id'), lastLine().requestId);
});

test('reuses a well-formed request id from the caller', async () => {
  lines.length = 0;

  const res = await fetch(`${base}/api/products/1`, {
    headers: { 'x-request-id': 'abc12345-trace' },
  });

  await settle();
  assert.equal(res.headers.get('x-request-id'), 'abc12345-trace');
  assert.equal(lastLine().requestId, 'abc12345-trace');
});

test('replaces a request id that does not look like an id', async () => {
  lines.length = 0;

  const res = await fetch(`${base}/api/products/1`, {
    headers: { 'x-request-id': 'bad id with spaces and "quotes"' },
  });

  await settle();
  assert.notEqual(res.headers.get('x-request-id'), 'bad id with spaces and "quotes"');
  assert.match(lastLine().requestId, /^[0-9a-f-]{36}$/);
});

test('logs client errors as warnings', async () => {
  lines.length = 0;
  const res = await fetch(`${base}/api/products/not-a-number`);
  await settle();
  assert.equal(res.status, 400);
  assert.equal(lastLine().level, 'warn');
  assert.equal(lastLine().status, 400);
});

test('does not log health, readiness or metrics probes', async () => {
  lines.length = 0;
  await fetch(`${base}/health`);
  await fetch(`${base}/ready`);
  await fetch(`${base}/metrics`);
  await settle();
  assert.equal(lines.length, 0);
});

test('logs an unhandled error with the request id, then the failed request', async () => {
  lines.length = 0;
  const res = await fetch(`${base}/api/worlds`);
  await settle();
  assert.equal(res.status, 500);
  const failure = lines.find((l) => l.message === 'unhandled error');
  const request = lines.find((l) => l.message === 'request');
  assert.equal(failure.level, 'error');
  assert.equal(failure.error, 'database exploded');
  assert.equal(request.level, 'error');
  assert.equal(request.status, 500);
  assert.equal(failure.requestId, request.requestId);
});

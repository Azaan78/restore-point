const test = require('node:test');
const assert = require('node:assert/strict');
const http = require('node:http');
const { requestHandler } = require('../server');

test('GET /health returns a healthy response', async () => {
  const server = http.createServer(requestHandler);
  await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve));
  const { port } = server.address();
  const response = await fetch(`http://127.0.0.1:${port}/health`);
  assert.equal(response.status, 200);
  assert.deepEqual(await response.json(), { status: 'ok' });
  await new Promise((resolve) => server.close(resolve));
});

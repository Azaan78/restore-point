const http = require('node:http');

const port = Number(process.env.PORT || 8080);

function requestHandler(req, res) {
  if (req.url === '/health') {
    res.writeHead(200, { 'Content-Type': 'application/json' });
    return res.end(JSON.stringify({ status: 'ok' }));
  }

  res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
  res.end(`<!doctype html>
<html>
<head>
  <title>Hello World</title>
</head>
<body>
  <h1>Hello World</h1>
  <p>This is a test Node.js app, built into a container, published to GHCR, and deployed with Bicep.</p>
</body>
</html>`);
}

if (require.main === module) {
  http.createServer(requestHandler).listen(port, '0.0.0.0', () => {
    console.log(`Listening on port ${port}`);
  });
}

module.exports = { requestHandler };

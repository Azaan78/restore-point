'use strict';

const client = require('prom-client');

/**
 * Prometheus metrics: default process metrics plus request count and latency.
 * Labels use the matched route pattern (e.g. /api/products/:id), never the raw URL,
 * so label values stay bounded.
 */
function createMetrics() {
  const register = new client.Registry();
  client.collectDefaultMetrics({ register });

  const requests = new client.Counter({
    name: 'http_requests_total',
    help: 'HTTP requests handled',
    labelNames: ['method', 'route', 'status'],
    registers: [register],
  });

  const duration = new client.Histogram({
    name: 'http_request_duration_seconds',
    help: 'HTTP request latency in seconds',
    labelNames: ['method', 'route', 'status'],
    buckets: [0.005, 0.01, 0.025, 0.05, 0.1, 0.25, 0.5, 1, 2.5],
    registers: [register],
  });

  function middleware(req, res, next) {
    const end = duration.startTimer();

    res.on('finish', () => {
      const route = req.route ? req.baseUrl + req.route.path : 'unmatched';
      const labels = { method: req.method, route, status: res.statusCode };
      requests.inc(labels);
      end(labels);
    });

    next();
  }

  return { register, middleware };
}

module.exports = { createMetrics };

'use strict';

const { randomUUID } = require('node:crypto');

// Probes that run every few seconds would drown out real traffic in the logs.
const QUIET_PATHS = new Set(['/health', '/ready', '/metrics']);

// Ids from a caller are only trusted if they look like an id, so a request header
// cannot push arbitrary text into the logs.
const SAFE_REQUEST_ID = /^[A-Za-z0-9-]{8,64}$/;

/**
 * Structured logger: one JSON object per line, so a collector such as Promtail can
 * index fields (level, status, requestId) instead of parsing free text.
 */
function createLogger(write = (line) => process.stdout.write(`${line}\n`)) {
  const log =
    (level) =>
    (message, fields = {}) =>
      write(JSON.stringify({ time: new Date().toISOString(), level, message, ...fields }));

  return { info: log('info'), warn: log('warn'), error: log('error') };
}

/**
 * Express middleware: gives every request an id (reusing the one nginx sets), returns it
 * in `X-Request-Id`, and logs one line per request when it finishes.
 */
function requestLogger(logger) {
  return (req, res, next) => {
    const start = process.hrtime.bigint();
    const incoming = req.get('x-request-id');
    req.id = incoming && SAFE_REQUEST_ID.test(incoming) ? incoming : randomUUID();
    res.set('X-Request-Id', req.id);

    res.on('finish', () => {
      if (QUIET_PATHS.has(req.path)) return;
      const durationMs = Number(process.hrtime.bigint() - start) / 1e6;

      const log =
        res.statusCode >= 500 ? logger.error : res.statusCode >= 400 ? logger.warn : logger.info;

      log('request', {
        requestId: req.id,
        method: req.method,
        route: req.route ? req.baseUrl + req.route.path : 'unmatched',
        status: res.statusCode,
        durationMs: Math.round(durationMs * 10) / 10,
      });
    });

    next();
  };
}

module.exports = { createLogger, requestLogger };

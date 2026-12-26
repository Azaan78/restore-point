'use strict';

const express = require('express');
const helmet = require('helmet');
const rateLimit = require('express-rate-limit');
const { createMetrics } = require('./metrics');
const { createLogger, requestLogger } = require('./logger');
const { StockError, OrderStateError } = require('./errors');
const { requireApiKey } = require('./auth');
const { createWebRouter } = require('./web');

/**
 * Build the Express application.
 *
 * The data layer is injected (`repo`) so the same routes run against
 * PostgreSQL in production and an in-memory store in unit tests.
 */
function createApp({
  repo,
  instanceId = process.env.HOSTNAME || 'local',
  rateLimitPerMinute = 300,
  logger = createLogger(),
  adminApiKey = process.env.ADMIN_API_KEY,
  webDir = process.env.WEB_DIR,
}) {
  const app = express();
  app.disable('x-powered-by');
  // one proxy (nginx) in front, so req.ip is the real client
  app.set('trust proxy', 1);
  // first, so even requests rejected by later middleware are logged
  app.use(requestLogger(logger));

  app.use(
    helmet({
      // The defaults, plus what the storefront needs: it draws its scene on a canvas
      // (images and workers from blob: URLs) and plays music from its own files.
      contentSecurityPolicy: {
        directives: {
          'img-src': ["'self'", 'data:', 'blob:'],
          'media-src': ["'self'", 'blob:'],
          'worker-src': ["'self'", 'blob:'],
        },
      },
    }),
  );

  app.use(express.json({ limit: '10kb' }));

  const metrics = createMetrics();
  app.use(metrics.middleware);

  // Tell the caller which replica answered. Used to prove load balancing.
  app.use((req, res, next) => {
    res.set('X-Instance-Id', instanceId);
    next();
  });

  // Scraped by Prometheus directly from each replica (see monitoring/prometheus.yml).
  app.get('/metrics', async (req, res) => {
    res.set('Content-Type', metrics.register.contentType);
    res.send(await metrics.register.metrics());
  });

  // Liveness: the process is up.
  app.get('/health', (req, res) => {
    res.json({ status: 'ok' });
  });

  // Readiness: the process can reach its database.
  app.get('/ready', async (req, res) => {
    try {
      await repo.ping();
      res.json({ status: 'ready' });
    } catch {
      res.status(503).json({ status: 'database unavailable' });
    }
  });

  // Slow down abuse of the API. Health, readiness and metrics are not limited.
  app.use(
    '/api',
    rateLimit({
      windowMs: 60_000,
      limit: rateLimitPerMinute,
      standardHeaders: true,
      legacyHeaders: false,
    }),
  );

  app.get('/api/worlds', async (req, res, next) => {
    try {
      res.json(await repo.listWorlds());
    } catch (err) {
      next(err);
    }
  });

  app.get('/api/products', async (req, res, next) => {
    try {
      res.json(await repo.listProducts({ world: req.query.world }));
    } catch (err) {
      next(err);
    }
  });

  app.get('/api/products/:id', async (req, res, next) => {
    try {
      const id = Number.parseInt(req.params.id, 10);

      if (!Number.isInteger(id) || id < 1) {
        return res.status(400).json({ error: 'id must be a positive integer' });
      }

      const product = await repo.getProduct(id);
      if (!product) return res.status(404).json({ error: 'product not found' });
      return res.json(product);
    } catch (err) {
      return next(err);
    }
  });

  app.post('/api/orders', async (req, res, next) => {
    try {
      const { items } = req.body || {};

      if (!Array.isArray(items) || items.length === 0) {
        return res.status(400).json({ error: 'items must be a non-empty array' });
      }

      const valid = items.every(
        (i) =>
          Number.isInteger(i.productId) &&
          i.productId > 0 &&
          Number.isInteger(i.quantity) &&
          i.quantity > 0 &&
          i.quantity <= 10,
      );

      if (!valid) {
        return res
          .status(400)
          .json({ error: 'each item needs a productId and a quantity from 1 to 10' });
      }

      const order = await repo.createOrder(items);
      if (!order) return res.status(422).json({ error: 'unknown product in order' });
      return res.status(201).json(order);
    } catch (err) {
      if (err instanceof StockError) {
        return res.status(409).json({ error: 'not enough stock', productId: err.productId });
      }

      return next(err);
    }
  });

  app.get('/api/orders/:id', async (req, res, next) => {
    try {
      const id = Number.parseInt(req.params.id, 10);

      if (!Number.isInteger(id) || id < 1) {
        return res.status(400).json({ error: 'id must be a positive integer' });
      }

      const order = await repo.getOrder(id);
      if (!order) return res.status(404).json({ error: 'order not found' });
      return res.json(order);
    } catch (err) {
      return next(err);
    }
  });

  // Cancelling puts the stock back. Only an order that is still "placed" can be cancelled.
  app.post('/api/orders/:id/cancel', async (req, res, next) => {
    try {
      const id = Number.parseInt(req.params.id, 10);

      if (!Number.isInteger(id) || id < 1) {
        return res.status(400).json({ error: 'id must be a positive integer' });
      }

      const order = await repo.cancelOrder(id);
      if (!order) return res.status(404).json({ error: 'order not found' });
      return res.json(order);
    } catch (err) {
      if (err instanceof OrderStateError) {
        return res.status(409).json({ error: err.message, status: err.status });
      }

      return next(err);
    }
  });

  // Admin routes: need the ADMIN_API_KEY. Switched off when no key is configured.
  app.use('/api/admin', requireApiKey(adminApiKey));

  app.patch('/api/admin/products/:id/stock', async (req, res, next) => {
    try {
      const id = Number.parseInt(req.params.id, 10);

      if (!Number.isInteger(id) || id < 1) {
        return res.status(400).json({ error: 'id must be a positive integer' });
      }

      const { stock } = req.body || {};

      if (!Number.isInteger(stock) || stock < 0 || stock > 100000) {
        return res.status(400).json({ error: 'stock must be a whole number from 0 to 100000' });
      }

      const product = await repo.setStock(id, stock);
      if (!product) return res.status(404).json({ error: 'product not found' });
      return res.json(product);
    } catch (err) {
      return next(err);
    }
  });

  app.get('/api/admin/orders', async (req, res, next) => {
    try {
      const asked = Number.parseInt(req.query.limit, 10);
      const limit = Number.isInteger(asked) ? Math.min(Math.max(asked, 1), 100) : 20;
      res.json(await repo.listOrders({ limit }));
    } catch (err) {
      next(err);
    }
  });

  // The storefront, when this process is the only thing in front of the browser.
  if (webDir) app.use(createWebRouter(webDir));

  app.use((req, res) => {
    res.status(404).json({ error: 'not found' });
  });

  // eslint-disable-next-line no-unused-vars
  app.use((err, req, res, next) => {
    logger.error('unhandled error', { requestId: req.id, error: err.message, path: req.path });
    res.status(500).json({ error: 'internal server error' });
  });

  return app;
}

module.exports = { createApp };

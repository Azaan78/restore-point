'use strict';

const { createApp } = require('./src/app');
const { createLogger } = require('./src/logger');
const { createMemoryRepo } = require('./src/repo/memory');
const { createPostgresRepo } = require('./src/repo/postgres');

const port = Number(process.env.PORT) || 8080;

// With DATABASE_URL set we use PostgreSQL. Without it we fall back to the in-memory
// store so the container still starts on a host with no database (e.g. a free app plan).
const repo = process.env.DATABASE_URL
  ? createPostgresRepo(process.env.DATABASE_URL)
  : createMemoryRepo();

const logger = createLogger();
const app = createApp({
  repo,
  logger,
  rateLimitPerMinute: Number(process.env.RATE_LIMIT_PER_MINUTE) || 300,
});
const server = app.listen(port, () => {
  logger.info(`listening on ${port}`, { db: process.env.DATABASE_URL ? 'postgres' : 'memory' });
});

// Finish in-flight requests before exiting, so a rolling deploy drops nothing.
function shutdown() {
  server.close(async () => {
    await repo.close();
    process.exit(0);
  });
}
process.on('SIGTERM', shutdown);
process.on('SIGINT', shutdown);

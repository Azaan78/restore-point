'use strict';

const { createApp } = require('./src/app');
const { createLogger } = require('./src/logger');
const { createMemoryRepo } = require('./src/repo/memory');
const { createPostgresRepo } = require('./src/repo/postgres');
const { createFileRepo } = require('./src/repo/file');

const port = Number(process.env.PORT) || 8080;
const logger = createLogger();

// With DATABASE_URL set we use PostgreSQL. With DATA_FILE set (the Azure copy, which has a
// persistent disk but no database) the state is kept in that file. With neither we fall back
// to the in-memory store, so the container still starts anywhere.
let storage = 'memory';
let repo;

if (process.env.DATABASE_URL) {
  storage = 'postgres';
  repo = createPostgresRepo(process.env.DATABASE_URL);
} else if (process.env.DATA_FILE) {
  storage = 'file';
  repo = createFileRepo(process.env.DATA_FILE, { logger });
} else {
  repo = createMemoryRepo();
}

const app = createApp({
  repo,
  logger,
  rateLimitPerMinute: Number(process.env.RATE_LIMIT_PER_MINUTE) || 300,
});

const server = app.listen(port, () => {
  logger.info(`listening on ${port}`, { db: storage });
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

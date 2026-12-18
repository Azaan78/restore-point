'use strict';

// Command line entry point: node migrate.js
// Needs DATABASE_URL. MIGRATIONS_DIR defaults to db/migrations at the repository root.
const path = require('node:path');
const { migrate } = require('./src/migrate');

const url = process.env.DATABASE_URL;
const dir = process.env.MIGRATIONS_DIR || path.join(__dirname, '..', 'db', 'migrations');

function log(message) {
  console.log(JSON.stringify({ level: 'info', message }));
}

if (!url) {
  console.error(JSON.stringify({ level: 'error', message: 'DATABASE_URL is not set' }));
  process.exit(1);
}

migrate(url, dir, log)
  .then((applied) => {
    log(applied.length ? `${applied.length} migration(s) applied` : 'database is up to date');
  })
  .catch((err) => {
    console.error(JSON.stringify({ level: 'error', message: err.message }));
    process.exit(1);
  });

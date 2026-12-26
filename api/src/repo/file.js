'use strict';

/* eslint-disable security/detect-non-literal-fs-filename --
   The path comes from the DATA_FILE setting chosen by whoever runs the server, never from a request. */
const fs = require('node:fs');
const path = require('node:path');
const { products } = require('../seed-data');
const { createMemoryRepo } = require('./memory');

/**
 * A data store that keeps its state in one JSON file, so orders and stock survive a restart
 * on a host that has a persistent disk but no database (the Azure App Service /home folder).
 * It wraps the in-memory store: the file is read once at start, and every change rewrites it.
 *
 * One process only. Two processes sharing the file would overwrite each other's changes,
 * which is why Compose uses PostgreSQL for its three replicas.
 */
function createFileRepo(filePath, { logger } = {}) {
  const log = logger || { info() {}, warn() {}, error() {} };

  // Write to a temporary file, then rename it over the real one. A rename is atomic, so a
  // crash leaves either the old file or the new one, never half of each.
  function save(state) {
    const temp = `${filePath}.tmp`;

    try {
      fs.writeFileSync(temp, JSON.stringify(state));
      fs.renameSync(temp, filePath);
    } catch (err) {
      log.error('could not save the data file; this change is in memory only', {
        file: filePath,
        error: err.message,
      });
    }
  }

  function load() {
    let raw;

    try {
      raw = fs.readFileSync(filePath, 'utf8');
    } catch (err) {
      if (err.code !== 'ENOENT') {
        log.warn('could not read the data file; starting from the seed data', {
          file: filePath,
          error: err.message,
        });
      }

      return null;
    }

    try {
      const state = JSON.parse(raw);

      if (!Array.isArray(state.catalogue) || !Array.isArray(state.orders)) {
        throw new Error('the file does not hold a catalogue and orders');
      }

      return state;
    } catch (err) {
      // Keep the bad file for inspection instead of overwriting it.
      try {
        fs.renameSync(filePath, `${filePath}.corrupt`);
      } catch {
        // Nothing more can be done; the next save replaces it.
      }

      log.warn('the data file was unreadable and was set aside; starting from the seed data', {
        file: filePath,
        error: err.message,
      });

      return null;
    }
  }

  // A file written by an older release has none of the products added since. Add them with
  // their seed stock, and leave every product that is already there exactly as saved.
  function addNewSeedProducts(state) {
    const known = new Set(state.catalogue.map((p) => p.id));

    for (const product of products) {
      if (!known.has(product.id)) state.catalogue.push({ ...product });
    }

    return state;
  }

  try {
    fs.mkdirSync(path.dirname(filePath), { recursive: true });
  } catch (err) {
    log.warn('could not create the data folder; changes will not be saved', {
      file: filePath,
      error: err.message,
    });
  }

  const saved = load();

  const initial = saved
    ? addNewSeedProducts(saved)
    : { catalogue: products.map((p) => ({ ...p })), orders: [] };

  const repo = createMemoryRepo({ initial, onChange: save });
  save(initial);
  log.info('data file ready', { file: filePath, orders: initial.orders.length });
  return repo;
}

module.exports = { createFileRepo };

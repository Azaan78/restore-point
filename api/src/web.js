'use strict';

const path = require('node:path');
const express = require('express');
const compression = require('compression');

/**
 * Cache rules for the storefront files, the same as nginx applies in Compose:
 * - /a/ files have content-hash names, so a changed file gets a new URL and can be kept a month
 * - music and portraits keep fixed names, so a week
 * - styles and scripts are kept briefly, then checked again
 * - the page itself is always checked again
 */
function cacheControlFor(webDir, filePath) {
  const folder = path.relative(webDir, filePath).split(path.sep)[0];
  if (folder === 'a') return 'public, max-age=2592000, immutable';
  if (folder === 'audio' || folder === 'm') return 'public, max-age=604800';
  if (folder === 'css' || folder === 'js') return 'public, max-age=300, must-revalidate';
  return 'no-cache';
}

/**
 * Serves the storefront from `webDir`, compressed. Used where no nginx sits in front of the
 * API, which is the Azure copy. A file that does not exist is not answered here, so the
 * app's JSON 404 is what a missing asset gets, never the page.
 */
function createWebRouter(webDir) {
  const router = express.Router();
  router.use(compression());

  router.use(
    express.static(webDir, {
      index: 'index.html',
      setHeaders(res, filePath) {
        res.setHeader('Cache-Control', cacheControlFor(webDir, filePath));
      },
    }),
  );

  return router;
}

module.exports = { createWebRouter, cacheControlFor };

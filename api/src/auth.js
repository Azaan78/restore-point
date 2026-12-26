'use strict';

const { createHash, timingSafeEqual } = require('node:crypto');

const digest = (value) => createHash('sha256').update(String(value)).digest();

/**
 * Guard for the admin routes. The key is configured with ADMIN_API_KEY.
 *
 * - No key configured: the admin routes are switched off (503), never open by default.
 * - Missing or wrong X-API-Key header: 401.
 * - Keys are compared as SHA-256 digests with timingSafeEqual, so the comparison takes the
 *   same time whatever part of the key is right and the lengths always match.
 */
function requireApiKey(expectedKey) {
  const expected = expectedKey ? digest(expectedKey) : null;

  return (req, res, next) => {
    if (!expected) {
      return res.status(503).json({ error: 'admin api is not enabled' });
    }

    const given = req.get('x-api-key');

    if (!given || !timingSafeEqual(digest(given), expected)) {
      return res.status(401).json({ error: 'a valid X-API-Key header is required' });
    }

    return next();
  };
}

module.exports = { requireApiKey };

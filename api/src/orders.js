'use strict';

/**
 * Merge order lines that name the same product, so each product appears once.
 * The order_items table holds one row per (order, product), and a basket can
 * legitimately contain the same product twice.
 */
function mergeLines(items) {
  const byProduct = new Map();

  for (const { productId, quantity } of items) {
    byProduct.set(productId, (byProduct.get(productId) || 0) + quantity);
  }

  return [...byProduct].map(([productId, quantity]) => ({ productId, quantity }));
}

module.exports = { mergeLines };

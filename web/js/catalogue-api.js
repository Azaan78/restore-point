/*
 * Overlays live price and stock from our API onto the site's built-in catalogue.
 *
 * The site ships with its own list of products (window.__rp.prods). Each product's id is
 * its SKU, and the API returns the same SKU, so the two are matched on it. If the API is
 * down or answers something unexpected, nothing changes and the site shows its built-in
 * catalogue, so the page never depends on the API to render.
 */
(function () {
  'use strict';

  /** Copy price (pounds), stock and the API id onto matching products. Returns how many matched. */
  function mergeCatalogue(prods, apiProducts) {
    const bySku = new Map();

    for (const row of apiProducts) {
      if (row && typeof row.sku === 'string') bySku.set(row.sku, row);
    }

    let matched = 0;

    for (const product of prods) {
      const row = bySku.get(product.id);
      if (!row || !Number.isFinite(row.pricePence) || row.pricePence < 0) continue;
      product.price = row.pricePence / 100;
      product.stock = row.stock;
      product.apiId = row.id;
      matched += 1;
    }

    return matched;
  }

  /** Fetch /api/products and merge it into win.__rp.prods. Never throws; returns the match count. */
  async function loadCatalogue(win, fetchFn) {
    if (!win.__rp || !Array.isArray(win.__rp.prods)) return 0;

    try {
      const res = await fetchFn('/api/products');
      if (!res.ok) return 0;
      const body = await res.json();
      if (!Array.isArray(body)) return 0;
      const matched = mergeCatalogue(win.__rp.prods, body);

      if (typeof win.dispatchEvent === 'function' && typeof win.CustomEvent === 'function') {
        win.dispatchEvent(new win.CustomEvent('rp:catalogue', { detail: { matched } }));
      }

      return matched;
    } catch {
      return 0;
    }
  }

  globalThis.RPCatalogue = { mergeCatalogue, loadCatalogue };

  if (typeof window !== 'undefined' && window.document) {
    window.addEventListener('load', () => {
      loadCatalogue(window, window.fetch.bind(window));
    });
  }
})();

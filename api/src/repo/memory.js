'use strict';

const { worlds, products } = require('../seed-data');
const { mergeLines } = require('../orders');

/** In-memory data store with the same interface as the PostgreSQL one. Used by tests. */
function createMemoryRepo() {
  const orders = [];
  return {
    async ping() {},
    async listWorlds() {
      return worlds.map((w) => ({ ...w }));
    },
    async listProducts({ world } = {}) {
      const w = world ? worlds.find((x) => x.slug === world) : null;
      if (world && !w) return [];
      return products.filter((p) => !w || p.worldId === w.id).map((p) => ({ ...p }));
    },
    async getProduct(id) {
      const p = products.find((x) => x.id === id);
      return p ? { ...p } : null;
    },
    async createOrder(rawItems) {
      const items = mergeLines(rawItems);
      let total = 0;
      for (const item of items) {
        const p = products.find((x) => x.id === item.productId);
        if (!p) return null;
        total += p.pricePence * item.quantity;
      }
      const order = { id: orders.length + 1, items, totalPence: total };
      orders.push(order);
      return order;
    },
    async close() {},
  };
}

module.exports = { createMemoryRepo };

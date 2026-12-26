'use strict';

const { worlds, products } = require('../seed-data');
const { mergeLines } = require('../orders');
const { StockError, OrderStateError } = require('../errors');

/**
 * In-memory data store with the same interface as the PostgreSQL one. Used by tests and
 * by the cloud demo, which has no database. Each store gets its own copy of the catalogue,
 * so stock changes in one store never leak into another.
 *
 * `initial` starts the store from saved state, and `onChange` is called after every change
 * with the whole state, which is how the file-backed store saves it.
 */
function createMemoryRepo({ initial, onChange } = {}) {
  const catalogue = initial ? initial.catalogue : products.map((p) => ({ ...p }));
  const orders = initial ? initial.orders : [];

  const changed = () => {
    if (onChange) onChange({ catalogue, orders });
  };

  const copyOrder = (o) => ({ ...o, items: o.items.map((i) => ({ ...i })) });

  return {
    async ping() {},
    async listWorlds() {
      return worlds.map((w) => ({ ...w }));
    },
    async listProducts({ world } = {}) {
      const w = world ? worlds.find((x) => x.slug === world) : null;
      if (world && !w) return [];
      return catalogue.filter((p) => !w || p.worldId === w.id).map((p) => ({ ...p }));
    },
    async getProduct(id) {
      const p = catalogue.find((x) => x.id === id);
      return p ? { ...p } : null;
    },
    async setStock(id, stock) {
      const p = catalogue.find((x) => x.id === id);
      if (!p) return null;
      p.stock = stock;
      changed();
      return { ...p };
    },
    async listOrders({ limit = 20 } = {}) {
      return orders
        .slice(-limit)
        .reverse()
        .map(({ id, totalPence, status }) => ({ id, totalPence, status }));
    },
    async getOrder(id) {
      const order = orders.find((o) => o.id === id);
      return order ? copyOrder(order) : null;
    },
    async createOrder(rawItems) {
      const items = mergeLines(rawItems);
      let total = 0;

      // Check everything first, so a failed order changes nothing.
      for (const item of items) {
        const p = catalogue.find((x) => x.id === item.productId);
        if (!p) return null;
        if (p.stock < item.quantity) throw new StockError(item.productId);
        total += p.pricePence * item.quantity;
      }

      for (const item of items) {
        catalogue.find((x) => x.id === item.productId).stock -= item.quantity;
      }

      const order = { id: orders.length + 1, items, totalPence: total, status: 'placed' };
      orders.push(order);
      changed();
      return copyOrder(order);
    },
    async cancelOrder(id) {
      const order = orders.find((o) => o.id === id);
      if (!order) return null;
      if (order.status !== 'placed') throw new OrderStateError(order.status);

      for (const item of order.items) {
        catalogue.find((x) => x.id === item.productId).stock += item.quantity;
      }

      order.status = 'cancelled';
      changed();
      return copyOrder(order);
    },
    async close() {},
  };
}

module.exports = { createMemoryRepo };

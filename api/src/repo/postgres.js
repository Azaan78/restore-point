'use strict';

const { Pool } = require('pg');
const { mergeLines } = require('../orders');
const { StockError, OrderStateError } = require('../errors');

/** PostgreSQL data store. Queries are parameterised, never string-built. */
function createPostgresRepo(connectionString) {
  const pool = new Pool({ connectionString, max: 10 });

  async function getOrder(id) {
    const { rows } = await pool.query(
      'SELECT id, total_pence AS "totalPence", status FROM orders WHERE id = $1',
      [id],
    );

    if (!rows[0]) return null;

    const items = await pool.query(
      'SELECT product_id AS "productId", quantity FROM order_items WHERE order_id = $1 ORDER BY product_id',
      [id],
    );

    return { ...rows[0], items: items.rows };
  }

  return {
    async ping() {
      await pool.query('SELECT 1');
    },
    async listWorlds() {
      const { rows } = await pool.query('SELECT id, slug, name FROM worlds ORDER BY id');
      return rows;
    },
    async listProducts({ world } = {}) {
      const { rows } = await pool.query(
        `SELECT p.id, p.world_id AS "worldId", p.sku, p.name, p.price_pence AS "pricePence", p.stock
           FROM products p JOIN worlds w ON w.id = p.world_id
          WHERE $1::text IS NULL OR w.slug = $1
          ORDER BY p.id`,
        [world || null],
      );

      return rows;
    },
    async getProduct(id) {
      const { rows } = await pool.query(
        `SELECT id, world_id AS "worldId", sku, name, price_pence AS "pricePence", stock
           FROM products WHERE id = $1`,
        [id],
      );

      return rows[0] || null;
    },
    getOrder,

    async setStock(id, stock) {
      const { rows } = await pool.query(
        `UPDATE products SET stock = $2 WHERE id = $1
         RETURNING id, world_id AS "worldId", sku, name, price_pence AS "pricePence", stock`,
        [id, stock],
      );

      return rows[0] || null;
    },
    async listOrders({ limit = 20 } = {}) {
      const { rows } = await pool.query(
        'SELECT id, total_pence AS "totalPence", status FROM orders ORDER BY id DESC LIMIT $1',
        [limit],
      );

      return rows;
    },

    /**
     * Place an order. Stock is taken with a single conditional UPDATE per product, so two
     * customers racing for the last item cannot both get it. Products are visited in id
     * order so two orders can never wait on each other's rows (no deadlock).
     * Returns null for an unknown product and throws StockError when stock runs out.
     */
    async createOrder(rawItems) {
      const items = mergeLines(rawItems);
      const client = await pool.connect();

      try {
        await client.query('BEGIN');
        let total = 0;

        for (const item of [...items].sort((a, b) => a.productId - b.productId)) {
          const { rows } = await client.query(
            'UPDATE products SET stock = stock - $2 WHERE id = $1 AND stock >= $2 RETURNING price_pence',
            [item.productId, item.quantity],
          );

          if (!rows[0]) {
            const known = await client.query('SELECT 1 FROM products WHERE id = $1', [
              item.productId,
            ]);

            if (known.rowCount === 0) {
              await client.query('ROLLBACK');
              return null;
            }

            throw new StockError(item.productId);
          }

          total += rows[0].price_pence * item.quantity;
        }

        const { rows } = await client.query(
          'INSERT INTO orders (total_pence) VALUES ($1) RETURNING id',
          [total],
        );

        const orderId = rows[0].id;

        for (const item of items) {
          await client.query(
            'INSERT INTO order_items (order_id, product_id, quantity) VALUES ($1, $2, $3)',
            [orderId, item.productId, item.quantity],
          );
        }

        await client.query('COMMIT');
        return { id: orderId, items, totalPence: total, status: 'placed' };
      } catch (err) {
        await client.query('ROLLBACK');
        throw err;
      } finally {
        client.release();
      }
    },

    /**
     * Cancel a placed order and put its stock back, in one transaction. The order row is
     * locked first so a double click cannot restock twice.
     * Returns null for an unknown order and throws OrderStateError if it is not placed.
     */
    async cancelOrder(id) {
      const client = await pool.connect();

      try {
        await client.query('BEGIN');

        const { rows } = await client.query('SELECT status FROM orders WHERE id = $1 FOR UPDATE', [
          id,
        ]);

        if (!rows[0]) {
          await client.query('ROLLBACK');
          return null;
        }

        if (rows[0].status !== 'placed') throw new OrderStateError(rows[0].status);

        const lines = await client.query(
          'SELECT product_id, quantity FROM order_items WHERE order_id = $1 ORDER BY product_id',
          [id],
        );

        for (const line of lines.rows) {
          await client.query('UPDATE products SET stock = stock + $2 WHERE id = $1', [
            line.product_id,
            line.quantity,
          ]);
        }

        await client.query("UPDATE orders SET status = 'cancelled' WHERE id = $1", [id]);
        await client.query('COMMIT');
      } catch (err) {
        await client.query('ROLLBACK');
        throw err;
      } finally {
        client.release();
      }

      return getOrder(id);
    },

    async close() {
      await pool.end();
    },
  };
}

module.exports = { createPostgresRepo };

'use strict';

const { Pool } = require('pg');
const { mergeLines } = require('../orders');

/** PostgreSQL data store. Queries are parameterised, never string-built. */
function createPostgresRepo(connectionString) {
  const pool = new Pool({ connectionString, max: 10 });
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
        `SELECT p.id, p.world_id AS "worldId", p.name, p.price_pence AS "pricePence"
           FROM products p JOIN worlds w ON w.id = p.world_id
          WHERE $1::text IS NULL OR w.slug = $1
          ORDER BY p.id`,
        [world || null],
      );
      return rows;
    },
    async getProduct(id) {
      const { rows } = await pool.query(
        'SELECT id, world_id AS "worldId", name, price_pence AS "pricePence" FROM products WHERE id = $1',
        [id],
      );
      return rows[0] || null;
    },
    async createOrder(rawItems) {
      const items = mergeLines(rawItems);
      const client = await pool.connect();
      try {
        await client.query('BEGIN');
        let total = 0;
        for (const item of items) {
          const { rows } = await client.query('SELECT price_pence FROM products WHERE id = $1', [
            item.productId,
          ]);
          if (!rows[0]) {
            await client.query('ROLLBACK');
            return null;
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
        return { id: orderId, items, totalPence: total };
      } catch (err) {
        await client.query('ROLLBACK');
        throw err;
      } finally {
        client.release();
      }
    },
    async close() {
      await pool.end();
    },
  };
}

module.exports = { createPostgresRepo };

'use strict';

// Small placeholder catalogue taken from the Restore Point prototype's "worlds".
// Prices are in pence so money is never stored as a float. Stock matches the default in\n// db/migrations/003_product_stock.sql.
const worlds = [
  { id: 1, slug: 'aero', name: 'Aero Glass' },
  { id: 2, slug: 'neon', name: 'Neon Arcade' },
  { id: 3, slug: 'fog', name: 'Fog Garden' },
  { id: 4, slug: 'frozen', name: 'Frozen Static' },
  { id: 5, slug: 'archive', name: 'Archive Room' },
];

const products = [
  { id: 1, worldId: 1, name: 'Chrome Baby Tee', pricePence: 2400, stock: 20 },
  { id: 2, worldId: 1, name: 'Bubble Zip Hoodie', pricePence: 5500, stock: 20 },
  { id: 3, worldId: 2, name: 'Neon Cargo Pants', pricePence: 4800, stock: 20 },
  { id: 4, worldId: 2, name: 'Pixel Trucker Cap', pricePence: 1800, stock: 20 },
  { id: 5, worldId: 3, name: 'Mist Mesh Top', pricePence: 3200, stock: 20 },
  { id: 6, worldId: 4, name: 'Frost Puffer Vest', pricePence: 6500, stock: 20 },
  { id: 7, worldId: 5, name: 'Restore Point Tote', pricePence: 1500, stock: 20 },
];

module.exports = { worlds, products };

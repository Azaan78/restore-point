-- Products get a SKU so the site's catalogue and the API can be matched, and the site's
-- 33 placeholder products are added to the existing worlds. Prices are placeholders in pence.
ALTER TABLE products ADD COLUMN IF NOT EXISTS sku TEXT UNIQUE;

INSERT INTO products (id, world_id, sku, name, price_pence) VALUES
  (8, 2, 'SU00087633', 'CCD Digital Camera', 4500),
  (9, 2, 'SU00112627', 'Retro Handheld Console', 5500),
  (10, 2, 'SUAUDET00066', 'Chrome Wired Earphones (USB-C)', 1500),
  (11, 2, 'SUWATMD00004', 'Square Digital Watch', 2200),
  (12, 2, 'SUWATMM00035', 'Rainbow Dial Digital Watch', 2400),
  (13, 2, 'SUWATMS00002', 'Classic Digital Watch', 1800),
  (14, 2, 'SUSTACW00101', 'Digital Clock Night Light Charger', 1600),
  (15, 2, 'SUJEWNP01060', 'Crystal Phone Charm', 800),
  (16, 2, 'SUMECOJ00582', 'Spine Faux Leather Jacket', 7500),
  (17, 2, 'SU00051462', 'Rhinestone Low-Rise Jeans', 4600),
  (18, 3, 'SUWOCTS00627', 'Y2K Camisole Crop Top', 2200),
  (19, 3, 'SUWOCTL00597', 'Bell Cuff V-Neck Crop Top', 2600),
  (20, 3, 'SUWOCTL00274', 'Lace Patchwork Crop Top', 2800),
  (21, 3, 'SUBAWHT00389', 'Distressed Faux Leather Underarm Bag', 3800),
  (22, 3, 'SU00156536', 'Croc Pattern Crossbody Bag', 3200),
  (23, 3, 'SU00017019', 'Washed Denim Shoulder Bag', 3500),
  (24, 1, 'SUMECBC00253', 'Washed Loose Cargo Pants', 4200),
  (25, 1, 'SUMECBC00330', 'Straight Leg Cargo Pants', 4000),
  (26, 1, 'SU00021259', 'Low-Rise Flared Jeans', 4500),
  (27, 1, 'SU00351915', 'Low-Rise Bootcut Jeans', 4200),
  (28, 1, 'SU00025224', 'Punk Denim Mini Skirt', 2800),
  (29, 1, 'SU00025418', 'Denim Skirt Set', 3600),
  (30, 1, 'SUWOCBS00070', 'Distressed Denim Mini Skirt', 3000),
  (31, 1, 'SU00355151', 'Star Studded Denim Belt', 1600),
  (32, 1, 'SU00120265', 'Heart Buckle Wide Belt', 1400),
  (33, 4, 'SU00081465', 'Leopard Faux Fur Boots', 6400),
  (34, 4, 'SU00057271', 'Faux Fur Winter Boots', 5800),
  (35, 4, 'SU00057272', 'Fur Lined Snow Boots', 6200),
  (36, 4, 'SUMECOL00026', 'Faux Fur Collar Jacket', 6800),
  (37, 4, 'SUWOCOJ00648', 'Hooded Two-Piece Faux Leather Jacket', 6500),
  (38, 4, 'SUFAAHF00280', 'Satin-Lined Knit Beanie', 1600),
  (39, 4, 'SU00143415', 'Spiderweb Jacquard Beanie', 1500),
  (40, 4, 'SU00068007', 'Distressed Union Flag Beanie', 1400)
ON CONFLICT DO NOTHING;

SELECT setval('products_id_seq', (SELECT max(id) FROM products));

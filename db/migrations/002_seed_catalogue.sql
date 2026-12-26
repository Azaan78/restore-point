-- Starting catalogue: five worlds and their first seven products
INSERT INTO worlds (id, slug, name) VALUES
  (1, 'aero', 'Aero Glass'), (2, 'neon', 'Neon Arcade'), (3, 'fog', 'Fog Garden'),
  (4, 'frozen', 'Frozen Static'), (5, 'archive', 'Archive Room')
ON CONFLICT DO NOTHING;

INSERT INTO products (id, world_id, name, price_pence) VALUES
  (1, 1, 'Chrome Baby Tee', 2400), (2, 1, 'Bubble Zip Hoodie', 5500),
  -- ON CONFLICT DO NOTHING makes the inserts safe to run twice
  (3, 2, 'Neon Cargo Pants', 4800), (4, 2, 'Pixel Trucker Cap', 1800),
  (5, 3, 'Mist Mesh Top', 3200), (6, 4, 'Frost Puffer Vest', 6500),
  (7, 5, 'Restore Point Tote', 1500)
ON CONFLICT DO NOTHING;

-- Move the id sequences past the rows inserted with fixed ids
SELECT setval('worlds_id_seq', (SELECT max(id) FROM worlds));
SELECT setval('products_id_seq', (SELECT max(id) FROM products));

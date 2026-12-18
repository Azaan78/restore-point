-- Each product now has a stock level. The check constraint makes overselling impossible
-- even if the application code has a bug: the database refuses to go below zero.
ALTER TABLE products
  ADD COLUMN IF NOT EXISTS stock INTEGER NOT NULL DEFAULT 20 CHECK (stock >= 0);

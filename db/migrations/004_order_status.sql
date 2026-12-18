-- Orders move through a small set of states. Existing orders count as placed.
ALTER TABLE orders
  ADD COLUMN IF NOT EXISTS status TEXT NOT NULL DEFAULT 'placed'
  CHECK (status IN ('placed', 'cancelled'));

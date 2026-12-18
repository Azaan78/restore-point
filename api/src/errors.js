'use strict';

/** An order asked for more of a product than is in stock. */
class StockError extends Error {
  constructor(productId) {
    super(`not enough stock for product ${productId}`);
    this.name = 'StockError';
    this.productId = productId;
  }
}

/** An order cannot move to the requested state from where it is now. */
class OrderStateError extends Error {
  constructor(status) {
    super(`order is already ${status}`);
    this.name = 'OrderStateError';
    this.status = status;
  }
}

module.exports = { StockError, OrderStateError };

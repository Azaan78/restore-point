/*
 * Lets the bag place a demo order through our API.
 *
 * The site's own bag is browser-only and ends in a disabled "Checkout opens at launch"
 * button. Once the catalogue adapter has matched products to the API (it adds `apiId` and
 * `price` to each), this script fills in real prices, turns that button on, and posts the
 * order to /api/orders. No payment is taken. If the API is unreachable nothing changes and
 * the site keeps its original footer.
 *
 * The pure functions at the top are unit tested; the DOM code below them is thin glue.
 */
(function () {
  'use strict';

  const POUND = '\u00a3';
  const money = (pence) => `${POUND}${(pence / 100).toFixed(2)}`;

  /** Match bag lines to API products; returns the order lines, the total and the ids with no match. */
  function priceLines(lines, prods) {
    const items = [];
    const unmatched = [];
    let totalPence = 0;

    for (const line of lines) {
      const product = prods.find((p) => p.id === line.id);

      if (!product || !Number.isInteger(product.apiId) || !Number.isFinite(product.price)) {
        unmatched.push(line.id);
        continue;
      }

      items.push({ productId: product.apiId, quantity: line.qty });
      totalPence += Math.round(product.price * 100) * line.qty;
    }

    return { items, totalPence, unmatched };
  }

  /** The words shown to the shopper for each answer the API can give. */
  function describeResult(status, body) {
    if (status === 201) {
      const id = body && body.id ? ` #${body.id}` : '';

      const total =
        body && Number.isFinite(body.totalPence) ? ` for ${money(body.totalPence)}` : '';

      return `Demo order${id} placed${total}. No payment was taken.`;
    }

    if (status === 409)
      return 'Sorry, one of those pieces has just sold out. Your bag is unchanged.';
    if (status === 422)
      return 'One of those pieces is no longer in the catalogue. Your bag is unchanged.';
    if (status === 429) return 'Too many requests. Wait a moment and try again.';
    return 'The order could not be placed. Your bag is unchanged.';
  }

  /** Post the order. Never throws; `ok` is true only for a 201. */
  async function submitOrder(items, fetchFn) {
    try {
      const res = await fetchFn('/api/orders', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ items }),
      });

      let body = null;

      try {
        body = await res.json();
      } catch {
        body = null;
      }

      return {
        ok: res.status === 201,
        status: res.status,
        message: describeResult(res.status, body),
      };
    } catch {
      return { ok: false, status: 0, message: 'Could not reach the shop. Your bag is unchanged.' };
    }
  }

  globalThis.RPCheckout = { priceLines, describeResult, submitOrder, money };

  if (typeof window === 'undefined' || !window.document) return;

  const doc = window.document;
  const toast = (message) => window.__rpf && window.__rpf.toast && window.__rpf.toast(message);

  // The bag as the page shows it: one line per rendered item.
  function readBagLines() {
    return Array.from(doc.querySelectorAll('#bag .bx-i'))
      .map((el) => {
        const open = el.querySelector('[data-bagopen]');
        const qty = el.querySelector('.bx-q span');
        return {
          el,
          id: open ? open.getAttribute('data-bagopen') : null,
          qty: qty ? Number.parseInt(qty.textContent, 10) : 0,
        };
      })
      .filter((line) => line.id && line.qty > 0);
  }

  function enhanceBag() {
    const footer = doc.querySelector('#bag .bx-f');
    const button = footer && footer.querySelector('.bx-co');
    if (!button || button.hasAttribute('data-demoorder')) return;
    const prods = window.__rp && window.__rp.prods;
    if (!Array.isArray(prods)) return;
    const lines = readBagLines();
    const { items, totalPence } = priceLines(lines, prods);
    // the API matched nothing: keep the site's own footer
    if (items.length === 0) return;

    for (const line of lines) {
      const product = prods.find((p) => p.id === line.id);
      const cell = line.el.querySelector('.bx-p');

      if (cell && product && Number.isFinite(product.price)) {
        cell.textContent = money(Math.round(product.price * 100) * line.qty);
      }
    }

    const subtotal = footer.querySelector('.bx-sub b');
    if (subtotal) subtotal.textContent = money(totalPence);
    button.disabled = false;
    button.textContent = 'Place demo order';
    button.setAttribute('data-demoorder', '');

    button.insertAdjacentHTML(
      'afterend',
      '<div class="bx-note">Demo order: no payment is taken and nothing is shipped.</div>',
    );
  }

  // The bag footer is rebuilt on every change, so enhance it again each time, once per frame.
  let scheduled = false;

  new MutationObserver(() => {
    if (scheduled) return;
    scheduled = true;

    window.requestAnimationFrame(() => {
      scheduled = false;
      enhanceBag();
    });
  }).observe(doc.body, { childList: true, subtree: true });

  // Empty the bag through the site's own remove buttons, so its saved state stays correct.
  function clearBag() {
    for (let guard = 0; guard < 50; guard += 1) {
      const remove = doc.querySelector('#bag [data-bagrm]');
      if (!remove) return;
      remove.click();
    }
  }

  doc.addEventListener('click', async (event) => {
    const button = event.target.closest && event.target.closest('[data-demoorder]');
    if (!button || button.disabled) return;
    event.preventDefault();
    const { items } = priceLines(readBagLines(), window.__rp.prods);
    if (items.length === 0) return;
    button.disabled = true;
    button.textContent = 'Placing order\u2026';
    const result = await submitOrder(items, window.fetch.bind(window));
    toast(result.message);

    if (result.ok) {
      clearBag();
    } else {
      button.disabled = false;
      button.textContent = 'Place demo order';
    }
  });
})();

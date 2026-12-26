// k6 load test: a shopper browses the catalogue, opens a product and sometimes orders.
// Run:  docker run --rm -i -v "$PWD/loadtest:/scripts" grafana/k6 run /scripts/browse.js
import http from 'k6/http';
import { check, sleep } from 'k6';

const BASE = __ENV.BASE_URL || 'http://host.docker.internal:8080';

export const options = {
  stages: [
    { duration: '15s', target: 20 },
    { duration: '30s', target: 100 },
    { duration: '15s', target: 0 },
  ],
  // The test fails if these are not met.
  thresholds: {
    http_req_failed: ['rate<0.01'],
    http_req_duration: ['p(95)<300'],
  },
};

export default function () {
  const list = http.get(`${BASE}/api/products`);
  check(list, { 'catalogue 200': (r) => r.status === 200 });

  const id = 1 + Math.floor(Math.random() * 7);
  const one = http.get(`${BASE}/api/products/${id}`);
  check(one, { 'product 200': (r) => r.status === 200 });

  if (Math.random() < 0.2) {
    const order = http.post(
      `${BASE}/api/orders`,
      JSON.stringify({ items: [{ productId: id, quantity: 1 }] }),
      {
        headers: { 'Content-Type': 'application/json' },
        // Products have limited stock, so "sold out" (409) is a correct answer, not a failure.
        responseCallback: http.expectedStatuses(201, 409),
      },
    );

    check(order, { 'order placed or sold out': (r) => r.status === 201 || r.status === 409 });
  }

  sleep(0.5);
}

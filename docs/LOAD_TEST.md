# Load test

The script `loadtest/browse.js` uses [k6](https://k6.io) to act as a shopper: list the
catalogue, open one product, and place an order one time in five.

## Run it

```
RATE_LIMIT_PER_MINUTE=1000000 docker compose up -d     # PowerShell: $env:RATE_LIMIT_PER_MINUTE="1000000"
docker run --rm -i -v "$PWD/loadtest:/scripts" grafana/k6:0.55.0 run /scripts/browse.js
```

The API rate limiter (300 requests a minute per client by default) would answer a single
load generator with 429s, so it is raised for the test. Watch the run in Grafana at
http://localhost:3000.

## Load shape and pass marks

Ramp from 0 to 20 users in 15 s, to 100 users in 30 s, then back to 0 in 15 s.
The test fails unless fewer than 1% of requests fail and the 95th percentile latency is under 300 ms.

## Result (15 December 2026, laptop, three API replicas, PostgreSQL, nginx)

| Measure                 | Result           |
| ----------------------- | ---------------- |
| Requests                | 11,536           |
| Throughput              | about 192 req/s  |
| Failed requests         | 0 (0.00%)        |
| Checks passed           | 11,536 of 11,536 |
| Latency average         | 7.7 ms           |
| Latency 95th percentile | 20.6 ms          |
| Latency maximum         | 176.6 ms         |
| Peak virtual users      | 99               |

## Second run (17 December 2026, same laptop and load shape)

Run after stock, migrations and the nginx catalogue cache were added.

| Measure                 | Result          |
| ----------------------- | --------------- |
| Requests                | 11,714          |
| Throughput              | about 194 req/s |
| Failed requests         | 0               |
| Checks passed           | 100%            |
| Latency average         | 3.64 ms         |
| Latency 95th percentile | 8.44 ms         |
| Latency maximum         | 135 ms          |

The p95 fell from 20.6 ms to 8.44 ms, but stock, migrations and the cache all changed between the two runs and the cache was not run on its own, so the improvement cannot be credited to the cache alone. Orders can now answer 409 when a product sells out, so the script counts 201 and 409 as expected answers.

## What this does and does not show

- It shows the stack handles 100 concurrent users with large headroom against the pass marks,
  and that all three replicas share the load (the Grafana panel "Requests per second by replica").
- It does not prove the limit. The generator and the system under test share one laptop, and
  100 users is well below where the database would become the bottleneck. A fair next step is
  to raise the ramp until the 300 ms mark is crossed and see which tier saturates first.
- The catalogue is seven rows, so reads are cheap. A larger table would change the picture.

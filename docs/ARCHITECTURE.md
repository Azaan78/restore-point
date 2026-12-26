# Architecture

Restore Point is a three-tier application. The application is deliberately small; the
repository is about how it is built, tested, shipped and run.

```
browser --> nginx (static web + load balancer) --> api x3 (Node/Express) --> PostgreSQL
```

| Tier     | Folder           | Notes                                                                                                                                                                                                         |
| -------- | ---------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Entry    | `nginx/`, `web/` | Serves the Y2K site from `web/` (see [WEB.md](WEB.md)), caching and compressing its assets; round-robin load balancer for `/api`, re-resolves the `api` service name every 5 s. Caches the catalogue for 5 s. |
| API      | `api/`           | Stateless Express app. Any replica can answer any request.                                                                                                                                                    |
| Database | `db/`            | Numbered SQL files in `db/migrations/`, applied by `api/migrate.js`.                                                                                                                                          |

## Decisions

- **Repository injected into the app.** `createApp({ repo })` lets the same routes run on
  PostgreSQL in production and an in-memory store in unit tests, so tests need no database.
- **Three stores behind one interface.** PostgreSQL (Compose and CI), a JSON file (Azure) and memory
  (unit tests). The same contract test runs against all of them, so they cannot drift apart.
- **Money in pence.** Integers, never floats.
- **Stateless API.** Needed so replicas can be added freely. All state lives in PostgreSQL.
- **Liveness and readiness are separate.** `/health` says the process is up; `/ready` also
  checks the database, and Compose uses it to hold nginx back until the API is usable.

## Run it

```
docker compose up --build
curl http://localhost:8080/api/products
curl -i http://localhost:8080/health   # repeat: X-Instance-Id changes between replicas
```

## Observability

Each API replica exposes `/metrics` (request count and latency by route pattern, plus Node
process metrics). Prometheus finds every replica through Docker DNS and scrapes each one
every 5 seconds. Grafana loads its data source and dashboard from files in `monitoring/`,
so the dashboard is reviewed and versioned like code.

- Prometheus: http://localhost:9090
- Grafana: http://localhost:3000 (user `admin`, password from `GRAFANA_PASSWORD`)

`/metrics` is scraped inside the Compose network. nginx answers 404 for it, so it is not public.

Alert rules in `monitoring/alerts.yml` (instance down, fewer than two replicas, high error rate, slow requests, clients being rate limited) are unit-tested with promtool in CI.

Each request writes one JSON log line with a request id. nginx creates the id and the API reuses it, so one request can be followed across both. Promtail ships the `api` and `nginx` container logs to Loki, and Grafana searches them from the "Logs" dashboard.

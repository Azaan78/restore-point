# Architecture

Restore Point is a three-tier application. The application is deliberately small; the
repository is about how it is built, tested, shipped and run.

```
browser --> nginx (static web + load balancer) --> api x3 (Node/Express) --> PostgreSQL
```

| Tier     | Folder           | Notes                                                                                                                   |
| -------- | ---------------- | ----------------------------------------------------------------------------------------------------------------------- |
| Entry    | `nginx/`, `web/` | Serves the static page from `web/`; round-robin load balancer for `/api`, re-resolves the `api` service name every 5 s. |
| API      | `api/`           | Stateless Express app. Any replica can answer any request.                                                              |
| Database | `db/`            | Numbered SQL files in `db/migrations/`, applied by `api/migrate.js`.                                                    |

## Decisions

- **Repository injected into the app.** `createApp({ repo })` lets the same routes run on
  PostgreSQL in production and an in-memory store in unit tests, so tests need no database.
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

`/metrics` is scraped inside the Compose network. It is reachable through nginx on this
local setup; on a public deployment it should be blocked at the proxy.

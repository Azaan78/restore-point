# Architecture

Restore Point is a three-tier application. The application is deliberately small; the
repository is about how it is built, tested, shipped and run.

```
browser --> nginx (load balancer) --> api x3 (Node/Express) --> PostgreSQL
```

| Tier     | Folder   | Notes                                                                     |
| -------- | -------- | ------------------------------------------------------------------------- |
| Entry    | `nginx/` | Round-robin load balancer, re-resolves the `api` service name every 5 s.  |
| API      | `api/`   | Stateless Express app. Any replica can answer any request.                |
| Database | `db/`    | `schema.sql` and `seed.sql` run once when the database volume is created. |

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

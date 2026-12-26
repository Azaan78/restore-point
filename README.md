# Restore Point

A small three-tier web application, built to show DevOps practice: continuous integration,
containerised deployment, scaling, monitoring, security scanning and a clean Git history.
The shop itself (a Y2K-style clothing catalogue and order API) is deliberately small.

Module: CSC3131 DevOps. Repository: https://github.com/newcastleuniversity-computing/csc3131-actions-c4029726

Live deployment (Azure App Service, West Europe): https://ghcicdtestc4029726.azurewebsites.net/health

## Where to look

| What                                           | Where                                                                                    |
| ---------------------------------------------- | ---------------------------------------------------------------------------------------- |
| Tools used, and tools I could not use          | [`TOOLS.md`](TOOLS.md)                                                                   |
| Branches and pull requests                     | [`GIT_WORKFLOW.md`](GIT_WORKFLOW.md)                                                     |
| Architecture and decisions                     | [`docs/ARCHITECTURE.md`](docs/ARCHITECTURE.md), [`docs/DECISIONS.md`](docs/DECISIONS.md) |
| Deployment, including what is not deployed     | [`docs/DEPLOYMENT.md`](docs/DEPLOYMENT.md)                                               |
| Security controls and a finding that was fixed | [`docs/SECURITY.md`](docs/SECURITY.md)                                                   |
| The web tier, its provenance and credits       | [`docs/WEB.md`](docs/WEB.md)                                                             |
| Load test method and results                   | [`docs/LOAD_TEST.md`](docs/LOAD_TEST.md)                                                 |
| Costs, cost-saving choices and clean-up        | [`docs/FINOPS.md`](docs/FINOPS.md)                                                       |
| Picking the project up as a teammate           | [`CONTRIBUTING.md`](CONTRIBUTING.md)                                                     |
| What changed, by pull request                  | [`CHANGELOG.md`](CHANGELOG.md)                                                           |
| The module's original starter README           | [`docs/MODULE_STARTER_README.md`](docs/MODULE_STARTER_README.md)                         |

## Layout

```
api/        Node/Express API (tier 2) and its Dockerfile
db/         Numbered SQL migrations (tier 3)
nginx/      Load balancer config (entry tier)
web/        The Y2K storefront: nginx serves it in Compose, the API serves it on Azure
monitoring/ Prometheus config and alert rules, Loki and Promtail, provisioned Grafana
loadtest/   k6 load test
scripts/    Smoke test and stack checks used by CI and the deploy workflow
infra/      Bicep template for the Azure App Service
.github/    CI, image scan, Dependabot and the module's deploy workflows
docs/       Longer explanations
```

## Run it locally

Needs Docker Desktop.

```
docker compose up --build
```

- API through the load balancer: http://localhost:8080/api/products
- Grafana: http://localhost:3000 (user `admin`, password `admin_dev_only` unless `GRAFANA_PASSWORD` is set)
- Prometheus: http://localhost:9090
- Logs: in Grafana, open the "Restore Point logs" dashboard (Loki data source)
- Admin API: set `ADMIN_API_KEY` in `.env` (see `.env.example`) and send it as an `X-API-Key` header. With no key the admin routes answer 503.

Repeat `curl -i http://localhost:8080/health` and the `X-Instance-Id` header changes between the
three API replicas.

## Develop

```
npm install            # installs lint tooling and enables the pre-commit hook
npm install --prefix api
npm test               # unit tests (Node's built-in test runner)
                       # with DATABASE_URL set and `node migrate.js` run first, the same tests also run against PostgreSQL
npm run lint
npm run format:check
```

## API

| Method and path                       | Purpose                                                                                      |
| ------------------------------------- | -------------------------------------------------------------------------------------------- |
| `GET /health`                         | Liveness                                                                                     |
| `GET /ready`                          | Readiness (checks the database)                                                              |
| `GET /api/worlds`                     | The themed worlds                                                                            |
| `GET /api/products?world=neon`        | Catalogue, optionally by world                                                               |
| `GET /api/products/:id`               | One product                                                                                  |
| `POST /api/orders`                    | Body `{"items":[{"productId":1,"quantity":2}]}`, returns the total in pence. 409 if sold out |
| `GET /api/orders/:id`                 | One order and its status                                                                     |
| `POST /api/orders/:id/cancel`         | Cancel a placed order and put the stock back                                                 |
| `PATCH /api/admin/products/:id/stock` | Admin: set stock (needs `X-API-Key`)                                                         |
| `GET /api/admin/orders`               | Admin: latest orders (needs `X-API-Key`)                                                     |

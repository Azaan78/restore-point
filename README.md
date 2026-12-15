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
| Load test method and results                   | [`docs/LOAD_TEST.md`](docs/LOAD_TEST.md)                                                 |
| What changed, by pull request                  | [`CHANGELOG.md`](CHANGELOG.md)                                                           |
| The module's original starter README           | [`docs/MODULE_STARTER_README.md`](docs/MODULE_STARTER_README.md)                         |

## Layout

```
api/        Node/Express API (tier 2) and its Dockerfile
db/         PostgreSQL schema and seed data (tier 3)
nginx/      Load balancer config (entry tier)
monitoring/ Prometheus config and provisioned Grafana dashboard
loadtest/   k6 load test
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

Repeat `curl -i http://localhost:8080/health` and the `X-Instance-Id` header changes between the
three API replicas.

## Develop

```
npm install            # installs lint tooling and enables the pre-commit hook
npm install --prefix api
npm test               # unit tests (Node's built-in test runner)
npm run lint
npm run format:check
```

## API

| Method and path                | Purpose                                                                     |
| ------------------------------ | --------------------------------------------------------------------------- |
| `GET /health`                  | Liveness                                                                    |
| `GET /ready`                   | Readiness (checks the database)                                             |
| `GET /api/worlds`              | The themed worlds                                                           |
| `GET /api/products?world=neon` | Catalogue, optionally by world                                              |
| `GET /api/products/:id`        | One product                                                                 |
| `POST /api/orders`             | Body `{"items":[{"productId":1,"quantity":2}]}`, returns the total in pence |

# Tools and Requirements

This is a summary list, not a descriptive list. Longer explanations live in `docs/`.

Repository: https://github.com/newcastleuniversity-computing/csc3131-actions-c4029726

| #   | Requirement                            | Tool(s) used                                                                                                                                                                                    | Represented by code? | Evidence in repo                                                                                                                                                             |
| --- | -------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 1   | Version control and branching strategy | Git, GitHub, pull requests, short-lived feature branches (kept, not deleted)                                                                                                                    | Yes                  | Branch list and PR links in [`GIT_WORKFLOW.md`](GIT_WORKFLOW.md); commit history on `main`                                                                                   |
| 2   | Continuous integration                 | GitHub Actions (lint, format check, tests on Node 20 and 22, container build on every push and pull request)                                                                                    | Yes                  | `.github/workflows/ci.yml`, `api/test/app.test.js`                                                                                                                           |
| 3   | Deployment                             | Docker, Docker Compose, nginx, PostgreSQL, GitHub Container Registry, Azure App Service, Bicep, GitHub Actions                                                                                  | Yes                  | `api/Dockerfile`, `docker-compose.yml`, `nginx/nginx.conf`, `db/schema.sql`, `infra/main.bicep`, `.github/workflows/`                                                        |
| 4   | Maintainability                        | ESLint, Prettier, EditorConfig                                                                                                                                                                  | Partly               | `eslint.config.js`, `.prettierrc.json`, `.editorconfig`                                                                                                                      |
| 5   | Scalability                            | Docker Compose runs three stateless API replicas behind an nginx load balancer; the PostgreSQL database is the one shared state                                                                 | Yes                  | `docker-compose.yml`, `nginx/nginx.conf`, `X-Instance-Id` header in `api/src/app.js`                                                                                         |
| 6   | Observability                          | Prometheus metrics (`/metrics`, request count and latency per route), Grafana dashboard provisioned from code, `/health` and `/ready` endpoints, JSON logs                                      | Yes                  | `api/src/metrics.js`, `monitoring/prometheus.yml`, `monitoring/grafana/`                                                                                                     |
| 7   | Security                               | Dependabot (npm, Docker, Actions), CodeQL, Trivy image scan in CI, Helmet headers, API rate limiting, `/metrics` blocked at nginx, multi-stage non-root image with npm removed, pre-commit hook | Yes                  | `.github/dependabot.yml`, `.github/workflows/codeql.yml`, `.github/workflows/image-scan.yml`, `api/Dockerfile`, `api/src/app.js`, `nginx/nginx.conf`, `.githooks/pre-commit` |

This table is updated in the same pull request as the work it describes.

---

## Optional -- Tools which you couldn't use and why you couldn't

| Tool / setting      | Purpose | why you couldn't use it |
| ------------------- | ------- | ----------------------- |
| (none recorded yet) |         |                         |

---

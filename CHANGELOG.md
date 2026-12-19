# Changelog

Each entry is one pull request. Dates are the real dates the work was merged.

## 18 December 2026

- PR #53: rollback rehearsed on the live site (54 seconds each way, about 15 to 45 seconds unreachable during the switch) and a fresh-clone test of the README steps recorded.
- PR #49: `main` protected by a ruleset (pull request and four CI checks required, no force pushes or deletion); releases v1.0.0 and v1.1.0 documented.
- PR #51: `apk upgrade` in the runtime image after Trivy found BusyBox CVE-2026-124747 (HIGH) in the Alpine base image.
- PR #47: documentation brought up to date for PRs #33 to #45, rollback and recovery table.
- PR #45: end-to-end workflow (whole Compose stack, smoke test, cache, admin key, oversell and cancel checks) and `05-deploy-on-merge.yml`. Its first run deployed to Azure and passed.
- PR #37: `npm audit` and gitleaks secret scanning, also run weekly. One fake test key allowlisted in `.gitleaks.toml`.
- PR #39: `CONTRIBUTING.md`, pull request and issue templates, `CODEOWNERS`.
- PR #38: `docs/FINOPS.md` (costs, cost-saving choices, clean-up, sustainability).
- PR #44: Promtail and Loki log collection, Grafana Loki data source and logs dashboard.
- PR #36: structured JSON request logs with a request id passed from nginx.
- PR #35: Prometheus alert rules with promtool unit tests, checked in CI.

## 17 December 2026

- PR #43: nginx caches `/api/products` and `/api/worlds` for 5 seconds.
- PR #42: admin API (restock, list orders) behind an `X-API-Key`.
- PR #41: product stock, 409 on a sold-out product, order status and cancel (which restocks).
- PR #40: numbered SQL migrations and a one-shot `migrate` service.
- PR #34: tests run against real PostgreSQL in CI with a coverage gate. Found and fixed a bug with duplicate order lines.
- PR #33: removed an accidental self-dependency from `api/package.json`.

## 15 December 2026

- PR #17: static catalogue page in `web/`, served by nginx next to the API proxy.
- PR #16: README, deployment notes, decision log and changelog.
- Deployed the API to Azure App Service with the module's workflows 01 to 03.
- Merged Dependabot bumps for `actions/checkout` (7) and `actions/setup-node` (7).
- PR #15: k6 load test and recorded results.
- PR #5: Dependabot, Trivy image scan, security headers, rate limiting, `/metrics` hidden behind nginx, pre-commit hook, `eslint-plugin-security`. CodeQL tried and recorded as blocked.
- PR #4: Prometheus metrics and a provisioned Grafana dashboard.
- PR #3: Express API, PostgreSQL schema and seed, Docker Compose with three replicas behind nginx.

## 14 December 2026

- PR #2: ESLint, Prettier, EditorConfig and the CI workflow.
- PR #1: `TOOLS.md` and `GIT_WORKFLOW.md`.

# Changelog

Each entry is one pull request. Dates are the real dates the work was merged.

## 26 December 2026

- PR #12, #13, #14 and #77: Express 4 to 5, `express-rate-limit` 7 to 8, Helmet 8 to 9 and a `globals` patch (Dependabot), each merged after CI passed on the rebased branch.
- PR #76: lint runs with `--max-warnings 0`; one reasoned override for `web/js/shop.js`.
- PR #75: pull request title check, automatic labels, release note categories and conventional Dependabot titles.
- PR #74: demo checkout from the bag, posting to `/api/orders`. 10 unit tests.
- PR #73: the API image also serves the storefront, so the Azure app shows the site.
- PR #72: orders and stock are kept in a file on Azure and survive a restart.
- Documentation for the above (issue #78).

## 25 December 2026

- PR #66: documentation for the new front end (this changelog, decisions 22 to 24, architecture, security, README and branch list).
- PR #64: `scripts/web-checks.sh` in the end-to-end job: the page, assets, 404 for a missing asset, cache and gzip headers, and the SKUs in `/api/products`.
- PR #63: the web unit tests run in CI on Node 20 and 22 (`npm run test:web`).
- PR #61: `web/js/catalogue-api.js` overlays API price and stock on the site's catalogue by SKU, with a fallback to the built-in catalogue. 8 unit tests.
- PR #60: the Y2K site replaces the catalogue page as the web tier. The generated three.js bundle is kept out of lint, format and diffs, nginx caches and compresses assets and returns a real 404 for a missing file, and `docs/WEB.md` records provenance and credits. Supplier photos are held out until their licence is confirmed.
- PR #59: products get a SKU (migration 005) and the 33 products from the site are seeded.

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

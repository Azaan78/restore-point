# Changelog

Each entry is one pull request. Dates are the real dates the work was merged.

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

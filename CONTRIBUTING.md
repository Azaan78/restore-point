# Contributing and hand-over guide

This page is for a teammate picking the project up. Read it with
[README.md](README.md) (how to run it) and
[docs/ARCHITECTURE.md](docs/ARCHITECTURE.md) (how it fits together).

## First hour

1. Clone the repo and install: `npm install` (this also enables the
   pre-commit hook) and `npm ci --prefix api`.
2. Copy `.env.example` to `.env` and change the two passwords and the admin key.
3. Start everything: `docker compose up -d --build`.
4. Open the shop at http://localhost:8080, Grafana at http://localhost:3000
   and Prometheus at http://localhost:9090.
5. Check it works: `sh scripts/smoke-test.sh http://localhost:8080 10 write`.
6. Run the checks CI runs: `npm run lint`, `npm run format:check`, `npm test` and `npm run test:web` (the unit tests for the site scripts).

The pre-commit hook (`.githooks/pre-commit`) runs lint and the format check
before each commit.

## Where things live

| Folder        | What is in it                                        |
| ------------- | ---------------------------------------------------- |
| `api/`        | Express API, tests, Dockerfile                       |
| `web/`        | Static front end served by nginx                     |
| `db/`         | Numbered SQL migrations                              |
| `nginx/`      | Load balancer and reverse proxy config               |
| `monitoring/` | Prometheus rules, Loki, Promtail, Grafana dashboards |
| `infra/`      | Bicep template for the Azure App Service             |
| `loadtest/`   | k6 load test                                         |
| `scripts/`    | Smoke test used by CI and deployment                 |
| `docs/`       | Architecture, deployment, security, cost, load test  |

## How we work

- Never commit to `main`. Make a branch named `feature/…`, `fix/…`, `test/…`,
  `docs/…` or `ci/…`, and open a pull request.
- Commit messages follow Conventional Commits: `feat(api): …`, `fix: …`.
- One PR is one idea. CI must be green: lint, format, unit tests, the
  PostgreSQL integration job, the monitoring checks, the Docker build, the
  image scan and the end-to-end Compose test.
- Merge with a merge commit and keep the branch (course rule: branches are
  never deleted). Details are in [GIT_WORKFLOW.md](GIT_WORKFLOW.md).
- Database changes are a new file in `db/migrations/` (the next number). Never edit a
  migration that has already been applied, because the runner will not run it again.
  Add a test if the change affects orders or stock.
- Record choices that someone might question in [docs/DECISIONS.md](docs/DECISIONS.md).
- Add a line to [CHANGELOG.md](CHANGELOG.md) for anything a user would notice.

## Deploying

Merging to `main` deploys automatically (workflow 05): build and publish the
image, point Azure at it, then smoke test the live site. If it breaks, roll
back by running workflow 03 by hand with the last good commit SHA. See
[docs/DEPLOYMENT.md](docs/DEPLOYMENT.md).

## When something is wrong

- Alerts and what to check first: `monitoring/alerts.yml`. Each rule has a
  summary that says what it means.
- Logs: Grafana, "Restore Point logs" dashboard. Each request has an
  `X-Request-Id`; search for it to follow one request through nginx and the API.
- Security notes and known gaps: [docs/SECURITY.md](docs/SECURITY.md).
- Cost and clean-up: [docs/FINOPS.md](docs/FINOPS.md).

# Branches

Work is done on short-lived feature branches and merged into `main` through
pull requests. Branches are kept after merging so the history can be inspected.

## Branches you want the marker to see

| Branch                           | Repository URL (if different) | Purpose                                                                        | Status / PR                                                                                         |
| -------------------------------- | ----------------------------- | ------------------------------------------------------------------------------ | --------------------------------------------------------------------------------------------------- |
| `main`                           | -                             | Stable, deployable code. Merge commits show each pull request.                 | Active                                                                                              |
| `docs/git-templates`             | -                             | Add the required `TOOLS.md` and `GIT_WORKFLOW.md` templates                    | Merged, [PR #1](https://github.com/newcastleuniversity-computing/csc3131-actions-c4029726/pull/1)   |
| `ci/lint-and-test`               | -                             | Linting, formatting and the CI workflow                                        | Merged, [PR #2](https://github.com/newcastleuniversity-computing/csc3131-actions-c4029726/pull/2)   |
| `feature/api-database`           | -                             | Node/Express API, PostgreSQL schema, Docker Compose with nginx load balancing  | Merged, [PR #3](https://github.com/newcastleuniversity-computing/csc3131-actions-c4029726/pull/3)   |
| `feature/observability`          | -                             | Prometheus metrics and a provisioned Grafana dashboard                         | Merged, [PR #4](https://github.com/newcastleuniversity-computing/csc3131-actions-c4029726/pull/4)   |
| `feature/security`               | -                             | Dependabot, Trivy image scan, security headers, rate limiting, pre-commit hook | Merged, [PR #5](https://github.com/newcastleuniversity-computing/csc3131-actions-c4029726/pull/5)   |
| `feature/load-test`              | -                             | k6 load test and recorded results                                              | Merged, [PR #15](https://github.com/newcastleuniversity-computing/csc3131-actions-c4029726/pull/15) |
| `docs/project-documentation`     | -                             | README, changelog, decision log, deployment notes                              | Merged, [PR #16](https://github.com/newcastleuniversity-computing/csc3131-actions-c4029726/pull/16) |
| `feature/web-catalogue`          | -                             | Static catalogue page served by nginx                                          | Merged, [PR #17](https://github.com/newcastleuniversity-computing/csc3131-actions-c4029726/pull/17) |
| `docs/web-tier-notes`            | -                             | Docs for the web tier and PR history                                           | Merged, [PR #18](https://github.com/newcastleuniversity-computing/csc3131-actions-c4029726/pull/18) |
| `fix/remove-self-dependency`     | -                             | Remove an accidental self-dependency (issue #20)                               | Merged, [PR #33](https://github.com/newcastleuniversity-computing/csc3131-actions-c4029726/pull/33) |
| `test/postgres-integration`      | -                             | Run tests against real PostgreSQL, coverage gate (issue #21)                   | Merged, [PR #34](https://github.com/newcastleuniversity-computing/csc3131-actions-c4029726/pull/34) |
| `feature/db-migrations`          | -                             | Numbered SQL migrations and a migrate service (issue #22)                      | Merged, [PR #40](https://github.com/newcastleuniversity-computing/csc3131-actions-c4029726/pull/40) |
| `feature/stock-and-order-status` | -                             | Stock, 409 on sold out, order status and cancel (issue #23)                    | Merged, [PR #41](https://github.com/newcastleuniversity-computing/csc3131-actions-c4029726/pull/41) |
| `feature/admin-api`              | -                             | Admin API behind an API key (issue #25)                                        | Merged, [PR #42](https://github.com/newcastleuniversity-computing/csc3131-actions-c4029726/pull/42) |
| `feature/catalogue-cache`        | -                             | nginx catalogue cache (issue #24)                                              | Merged, [PR #43](https://github.com/newcastleuniversity-computing/csc3131-actions-c4029726/pull/43) |
| `feature/alerting`               | -                             | Prometheus alert rules with unit tests (issue #26)                             | Merged, [PR #35](https://github.com/newcastleuniversity-computing/csc3131-actions-c4029726/pull/35) |
| `feature/request-logging`        | -                             | Structured JSON request logs with request ids (issue #27)                      | Merged, [PR #36](https://github.com/newcastleuniversity-computing/csc3131-actions-c4029726/pull/36) |
| `feature/log-aggregation`        | -                             | Promtail, Loki and a Grafana logs dashboard (issue #28)                        | Merged, [PR #44](https://github.com/newcastleuniversity-computing/csc3131-actions-c4029726/pull/44) |
| `ci/end-to-end`                  | -                             | End-to-end workflow and deploy on merge (issue #29)                            | Merged, [PR #45](https://github.com/newcastleuniversity-computing/csc3131-actions-c4029726/pull/45) |
| `ci/security-scans`              | -                             | npm audit and gitleaks (issue #30)                                             | Merged, [PR #37](https://github.com/newcastleuniversity-computing/csc3131-actions-c4029726/pull/37) |
| `docs/finops`                    | -                             | Costs and sustainability notes (issue #31)                                     | Merged, [PR #38](https://github.com/newcastleuniversity-computing/csc3131-actions-c4029726/pull/38) |
| `docs/handover`                  | -                             | Contributing guide, templates, CODEOWNERS (issue #32)                          | Merged, [PR #39](https://github.com/newcastleuniversity-computing/csc3131-actions-c4029726/pull/39) |
| `docs/final-update`              | -                             | Changelog, decisions, tools and runbook refresh (issue #46)                    | Merged, [PR #47](https://github.com/newcastleuniversity-computing/csc3131-actions-c4029726/pull/47) |
| `docs/branch-protection`         | -                             | Branch protection ruleset and releases documented (issue #48)                  | Merged, [PR #49](https://github.com/newcastleuniversity-computing/csc3131-actions-c4029726/pull/49) |
| `fix/alpine-security-patches`    | -                             | Alpine security updates after a Trivy failure (issue #50)                      | Merged, [PR #51](https://github.com/newcastleuniversity-computing/csc3131-actions-c4029726/pull/51) |
| `docs/rollback-rehearsal`        | -                             | Rollback rehearsal and fresh-clone test recorded (issue #52)                   | [PR #53](https://github.com/newcastleuniversity-computing/csc3131-actions-c4029726/pull/53)         |
| `feat/catalogue-skus`            | -                             | Product SKUs and the 33 site products (issue #56)                              | Merged, [PR #59](https://github.com/newcastleuniversity-computing/csc3131-actions-c4029726/pull/59) |
| `feat/y2k-front-end`             | -                             | The Y2K site as the web tier (issue #55)                                       | Merged, [PR #60](https://github.com/newcastleuniversity-computing/csc3131-actions-c4029726/pull/60) |
| `feat/web-catalogue-adapter`     | -                             | API price and stock onto the site by SKU (issue #57)                           | Merged, [PR #61](https://github.com/newcastleuniversity-computing/csc3131-actions-c4029726/pull/61) |
| `ci/web-unit-tests`              | -                             | Web unit tests in CI (issue #58)                                               | [PR #63](https://github.com/newcastleuniversity-computing/csc3131-actions-c4029726/pull/63)         |
| `ci/web-smoke-checks`            | -                             | Web tier checks in the end-to-end job (issue #62)                              | [PR #64](https://github.com/newcastleuniversity-computing/csc3131-actions-c4029726/pull/64)         |
| `docs/web-release`               | -                             | Docs and release v1.2.0 for the new front end (issue #65)                      | [PR #66](https://github.com/newcastleuniversity-computing/csc3131-actions-c4029726/pull/66)         |
| `feat/file-store`                | -                             | Orders survive a restart on Azure (issue #67)                                  | Merged, [PR #72](https://github.com/newcastleuniversity-computing/csc3131-actions-c4029726/pull/72) |
| `feat/serve-web`                 | -                             | The API image serves the storefront (issue #68)                                | Merged, [PR #73](https://github.com/newcastleuniversity-computing/csc3131-actions-c4029726/pull/73) |
| `feat/web-checkout`              | -                             | Demo checkout from the bag (issue #69)                                         | Merged, [PR #74](https://github.com/newcastleuniversity-computing/csc3131-actions-c4029726/pull/74) |
| `ci/pr-title-labeler`            | -                             | Title check, labels and release notes (issue #70)                              | Merged, [PR #75](https://github.com/newcastleuniversity-computing/csc3131-actions-c4029726/pull/75) |
| `ci/lint-zero-warnings`          | -                             | Lint fails on any warning (issue #71)                                          | Merged, [PR #76](https://github.com/newcastleuniversity-computing/csc3131-actions-c4029726/pull/76) |
| `docs/live-storefront-release`   | -                             | Docs for the live storefront, checkout and tooling (issue #78)                 | Merged, [PR #79](https://github.com/newcastleuniversity-computing/csc3131-actions-c4029726/pull/79) |
| `style/code-comments`            | -                             | Code comments and spacing between sections (issue #80)                         | Open pull request                                                                                   |

## Merged branches

| Branch                  | Purpose                                                                        | Pull request                                                                                |
| ----------------------- | ------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------- |
| `docs/git-templates`    | Add the required `TOOLS.md` and `GIT_WORKFLOW.md` templates                    | [PR #1](https://github.com/newcastleuniversity-computing/csc3131-actions-c4029726/pull/1)   |
| `ci/lint-and-test`      | Linting, formatting and the CI workflow                                        | [PR #2](https://github.com/newcastleuniversity-computing/csc3131-actions-c4029726/pull/2)   |
| `feature/api-database`  | Node/Express API, PostgreSQL schema, Docker Compose with nginx load balancing  | [PR #3](https://github.com/newcastleuniversity-computing/csc3131-actions-c4029726/pull/3)   |
| `feature/observability` | Prometheus metrics and a provisioned Grafana dashboard                         | [PR #4](https://github.com/newcastleuniversity-computing/csc3131-actions-c4029726/pull/4)   |
| `feature/security`      | Dependabot, Trivy image scan, security headers, rate limiting, pre-commit hook | [PR #5](https://github.com/newcastleuniversity-computing/csc3131-actions-c4029726/pull/5)   |
| `feature/load-test`     | k6 load test and recorded results                                              | [PR #15](https://github.com/newcastleuniversity-computing/csc3131-actions-c4029726/pull/15) |

## Branch protection and releases

`main` is protected by a repository ruleset called "Protect main" (added 18 December 2026):

- changes reach `main` only through a pull request (0 approvals required, because this is a solo project)
- four CI checks must pass first: "Lint and format check", "Unit tests (Node 22)", "Integration tests (PostgreSQL) and coverage" and "Container image builds"
- force pushes to `main` and deleting `main` are blocked

Before the ruleset, the same flow was followed by convention. If a CI job is renamed, update the required check in Settings > Rules > Rulesets, or merges will wait for a check that never reports.

Releases are tags with GitHub release notes: `v1.0.0` is the 15 December baseline, `v1.1.0` covers the 17 to 18 December work, `v1.2.0` the new front end and `v1.3.0` the live storefront and checkout. See `CHANGELOG.md` for what each contains.

## Automation on pull requests

Three small tools act on every pull request, so the workflow does not depend on remembering the rules:

- **Title check** (`.github/workflows/pr-title.yml`, rule in `scripts/pr-title.js`, tests in `scripts/test/`): the title must be a conventional commit, `type(scope): summary`, which is how every merged title already reads. The title reaches the script through an environment variable, never pasted into a command.
- **Labels** (`.github/workflows/labeler.yml`, rules in `.github/labeler.yml`): `actions/labeler` adds `api`, `web`, `database`, `infrastructure`, `ci`, `docs` or `dependencies` from the folders a pull request changes. It runs on `pull_request_target`, which is safe because it checks out nothing from the pull request.
- **Release notes** (`.github/release.yml`): "Generate release notes" on a GitHub release groups the merged pull requests by those labels and leaves Dependabot out.

Dependabot titles follow the same rule through the `commit-message` prefix in `.github/dependabot.yml`. The title check is a visible check but not one of the four required ones: making it required is a ruleset change, which is the repository owner's decision.

## Dependabot branches

Dependabot opens its own branches and pull requests (`dependabot/...`). `actions/checkout` 7 (PR #9) and
`actions/setup-node` 7 (PR #11) were merged after CI passed. The other bumps are left open on purpose, see
`docs/DECISIONS.md`.

# Branches

Work is done on short-lived feature branches and merged into `main` through
pull requests. Branches are kept after merging so the history can be inspected.

## Branches you want the marker to see

| Branch                       | Repository URL (if different) | Purpose                                                                        | Status / PR                                                                                         |
| ---------------------------- | ----------------------------- | ------------------------------------------------------------------------------ | --------------------------------------------------------------------------------------------------- |
| `main`                       | -                             | Stable, deployable code. Merge commits show each pull request.                 | Active                                                                                              |
| `docs/git-templates`         | -                             | Add the required `TOOLS.md` and `GIT_WORKFLOW.md` templates                    | Merged, [PR #1](https://github.com/newcastleuniversity-computing/csc3131-actions-c4029726/pull/1)   |
| `ci/lint-and-test`           | -                             | Linting, formatting and the CI workflow                                        | Merged, [PR #2](https://github.com/newcastleuniversity-computing/csc3131-actions-c4029726/pull/2)   |
| `feature/api-database`       | -                             | Node/Express API, PostgreSQL schema, Docker Compose with nginx load balancing  | Merged, [PR #3](https://github.com/newcastleuniversity-computing/csc3131-actions-c4029726/pull/3)   |
| `feature/observability`      | -                             | Prometheus metrics and a provisioned Grafana dashboard                         | Merged, [PR #4](https://github.com/newcastleuniversity-computing/csc3131-actions-c4029726/pull/4)   |
| `feature/security`           | -                             | Dependabot, Trivy image scan, security headers, rate limiting, pre-commit hook | Merged, [PR #5](https://github.com/newcastleuniversity-computing/csc3131-actions-c4029726/pull/5)   |
| `feature/load-test`          | -                             | k6 load test and recorded results                                              | Merged, [PR #15](https://github.com/newcastleuniversity-computing/csc3131-actions-c4029726/pull/15) |
| `docs/project-documentation` | -                             | README, changelog, decision log, deployment notes                              | Merged, [PR #16](https://github.com/newcastleuniversity-computing/csc3131-actions-c4029726/pull/16) |
| `feature/web-catalogue`      | -                             | Static catalogue page served by nginx                                          | Merged, [PR #17](https://github.com/newcastleuniversity-computing/csc3131-actions-c4029726/pull/17) |
| `docs/web-tier-notes`        | -                             | Docs for the web tier and PR history                                           | Merged, [PR #18](https://github.com/newcastleuniversity-computing/csc3131-actions-c4029726/pull/18) |

## Merged branches

| Branch                  | Purpose                                                                        | Pull request                                                                                |
| ----------------------- | ------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------- |
| `docs/git-templates`    | Add the required `TOOLS.md` and `GIT_WORKFLOW.md` templates                    | [PR #1](https://github.com/newcastleuniversity-computing/csc3131-actions-c4029726/pull/1)   |
| `ci/lint-and-test`      | Linting, formatting and the CI workflow                                        | [PR #2](https://github.com/newcastleuniversity-computing/csc3131-actions-c4029726/pull/2)   |
| `feature/api-database`  | Node/Express API, PostgreSQL schema, Docker Compose with nginx load balancing  | [PR #3](https://github.com/newcastleuniversity-computing/csc3131-actions-c4029726/pull/3)   |
| `feature/observability` | Prometheus metrics and a provisioned Grafana dashboard                         | [PR #4](https://github.com/newcastleuniversity-computing/csc3131-actions-c4029726/pull/4)   |
| `feature/security`      | Dependabot, Trivy image scan, security headers, rate limiting, pre-commit hook | [PR #5](https://github.com/newcastleuniversity-computing/csc3131-actions-c4029726/pull/5)   |
| `feature/load-test`     | k6 load test and recorded results                                              | [PR #15](https://github.com/newcastleuniversity-computing/csc3131-actions-c4029726/pull/15) |

## Dependabot branches

Dependabot opens its own branches and pull requests (`dependabot/...`). `actions/checkout` 7 (PR #9) and
`actions/setup-node` 7 (PR #11) were merged after CI passed. The other bumps are left open on purpose, see
`docs/DECISIONS.md`.

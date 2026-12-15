# Branches

Work is done on short-lived feature branches and merged into `main` through
pull requests. Branches are kept after merging so the history can be inspected.

## Branches you want the marker to see

| Branch                  | Repository URL (if different) | Purpose                                                                        | Status / PR                                                                                       |
| ----------------------- | ----------------------------- | ------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------- |
| `main`                  | -                             | Stable, deployable code. Merge commits show each pull request.                 | Active                                                                                            |
| `docs/git-templates`    | -                             | Add the required `TOOLS.md` and `GIT_WORKFLOW.md` templates                    | Merged, [PR #1](https://github.com/newcastleuniversity-computing/csc3131-actions-c4029726/pull/1) |
| `ci/lint-and-test`      | -                             | Linting, formatting and the CI workflow                                        | Merged, [PR #2](https://github.com/newcastleuniversity-computing/csc3131-actions-c4029726/pull/2) |
| `feature/api-database`  | -                             | Node/Express API, PostgreSQL schema, Docker Compose with nginx load balancing  | Merged, [PR #3](https://github.com/newcastleuniversity-computing/csc3131-actions-c4029726/pull/3) |
| `feature/observability` | -                             | Prometheus metrics and a provisioned Grafana dashboard                         | Merged, [PR #4](https://github.com/newcastleuniversity-computing/csc3131-actions-c4029726/pull/4) |
| `feature/security`      | -                             | Dependabot, Trivy image scan, security headers, rate limiting, pre-commit hook | Merged, [PR #5](https://github.com/newcastleuniversity-computing/csc3131-actions-c4029726/pull/5) |
| `feature/load-test`     | -                             | k6 load test and recorded results                                              | In progress                                                                                       |

## Merged branches

| Branch                  | Purpose                                                                        | Pull request                                                                              |
| ----------------------- | ------------------------------------------------------------------------------ | ----------------------------------------------------------------------------------------- |
| `docs/git-templates`    | Add the required `TOOLS.md` and `GIT_WORKFLOW.md` templates                    | [PR #1](https://github.com/newcastleuniversity-computing/csc3131-actions-c4029726/pull/1) |
| `ci/lint-and-test`      | Linting, formatting and the CI workflow                                        | [PR #2](https://github.com/newcastleuniversity-computing/csc3131-actions-c4029726/pull/2) |
| `feature/api-database`  | Node/Express API, PostgreSQL schema, Docker Compose with nginx load balancing  | [PR #3](https://github.com/newcastleuniversity-computing/csc3131-actions-c4029726/pull/3) |
| `feature/observability` | Prometheus metrics and a provisioned Grafana dashboard                         | [PR #4](https://github.com/newcastleuniversity-computing/csc3131-actions-c4029726/pull/4) |
| `feature/security`      | Dependabot, Trivy image scan, security headers, rate limiting, pre-commit hook | [PR #5](https://github.com/newcastleuniversity-computing/csc3131-actions-c4029726/pull/5) |

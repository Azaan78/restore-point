# Branches

Work is done on short-lived feature branches and merged into `main` through
pull requests. Branches are kept after merging so the history can be inspected.

## Branches you want the marker to see

| Branch                 | Repository URL (if different) | Purpose                                                                       | Status / PR                                                                                       |
| ---------------------- | ----------------------------- | ----------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------- |
| `main`                 | -                             | Stable, deployable code                                                       | Active                                                                                            |
| `ci/lint-and-test`     | -                             | Linting, formatting and the CI workflow                                       | Merged, [PR #2](https://github.com/newcastleuniversity-computing/csc3131-actions-c4029726/pull/2) |
| `feature/api-database` | -                             | Node/Express API, PostgreSQL schema, Docker Compose with nginx load balancing | In progress                                                                                       |

## Merged branches

| Branch               | Purpose                                                     | Pull request                                                                              |
| -------------------- | ----------------------------------------------------------- | ----------------------------------------------------------------------------------------- |
| `docs/git-templates` | Add the required `TOOLS.md` and `GIT_WORKFLOW.md` templates | [PR #1](https://github.com/newcastleuniversity-computing/csc3131-actions-c4029726/pull/1) |

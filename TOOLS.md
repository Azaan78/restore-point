# Tools and Requirements

This is a summary list, not a descriptive list. Longer explanations live in `docs/`.

Repository: https://github.com/newcastleuniversity-computing/csc3131-actions-c4029726

| #   | Requirement                            | Tool(s) used                                                                                                 | Represented by code? | Evidence in repo                                                                                                           |
| --- | -------------------------------------- | ------------------------------------------------------------------------------------------------------------ | -------------------- | -------------------------------------------------------------------------------------------------------------------------- |
| 1   | Version control and branching strategy | Git, GitHub, pull requests, short-lived feature branches (kept, not deleted)                                 | Yes                  | Branch list and PR links in [`GIT_WORKFLOW.md`](GIT_WORKFLOW.md); commit history on `main`                                 |
| 2   | Continuous integration                 | GitHub Actions (lint, format check, tests on Node 20 and 22, container build on every push and pull request) | Yes                  | `.github/workflows/ci.yml`, `test/server.test.js`                                                                          |
| 3   | Deployment                             | Docker, GitHub Container Registry, Azure App Service, Bicep, GitHub Actions                                  | Yes                  | `Dockerfile`, `infra/main.bicep`, `.github/workflows/02-provision-azure.yml`, `03-deploy-container.yml`, `04-clean-up.yml` |
| 4   | Maintainability                        | ESLint, Prettier, EditorConfig                                                                               | Partly               | `eslint.config.js`, `.prettierrc.json`, `.editorconfig`                                                                    |
| 5   | Scalability                            | Not yet added                                                                                                | No                   | -                                                                                                                          |
| 6   | Observability                          | A `/health` endpoint exists; monitoring not yet added                                                        | Partly               | `server.js`                                                                                                                |
| 7   | Security                               | Non-root container user; scanning not yet added                                                              | Partly               | `Dockerfile`                                                                                                               |

This table is updated in the same pull request as the work it describes.

---

## Optional -- Tools which you couldn't use and why you couldn't

| Tool / setting      | Purpose | why you couldn't use it |
| ------------------- | ------- | ----------------------- |
| (none recorded yet) |         |                         |

---

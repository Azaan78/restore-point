# Security

| Layer           | Control                                                                                                 | Where                              |
| --------------- | ------------------------------------------------------------------------------------------------------- | ---------------------------------- |
| Dependencies    | Dependabot opens weekly update pull requests for npm, Docker and GitHub Actions                         | `.github/dependabot.yml`           |
| Source code     | `eslint-plugin-security` static checks in the lint job. CodeQL was tried and is blocked, see `TOOLS.md` | `eslint.config.js`                 |
| Container image | Trivy fails the build on fixable HIGH or CRITICAL findings                                              | `.github/workflows/image-scan.yml` |
| Image build     | Multi-stage build, non-root user, npm removed from the runtime image                                    | `api/Dockerfile`                   |
| HTTP            | Helmet security headers, no `X-Powered-By`, JSON body size limit                                        | `api/src/app.js`                   |
| Abuse           | Per-client rate limit on `/api` (default 300 per minute, `RATE_LIMIT_PER_MINUTE`)                       | `api/src/app.js`                   |
| Exposure        | `/metrics` returns 404 through nginx; Prometheus reads it on the internal network                       | `nginx/nginx.conf`                 |
| Secrets         | Passwords come from environment variables; `.env` is git-ignored; `.env.example` has placeholders       | `.env.example`, `.gitignore`       |
| Commits         | Pre-commit hook runs lint and format check (enabled by `npm install`)                                   | `.githooks/pre-commit`             |

## A finding that was fixed

The first Trivy run on the original Dockerfile reported about 30 HIGH or CRITICAL findings
(tar, cross-spawn, brace-expansion and others). All were inside npm, which ships in the Node
base image, not in the app's own dependencies. The app never runs npm at runtime, so the
Dockerfile now installs dependencies in one stage and copies only `node_modules` into a
runtime stage that has npm removed. The second scan reported 0 HIGH and 0 CRITICAL.

## Limits

- The Compose passwords are development defaults. A real deployment must set its own.
- The in-memory fallback store has no persistence and is for tests and the free host only.

# Security

| Layer           | Control                                                                                                       | Where                              |
| --------------- | ------------------------------------------------------------------------------------------------------------- | ---------------------------------- |
| Dependencies    | Dependabot opens weekly update pull requests for npm, Docker and GitHub Actions                               | `.github/dependabot.yml`           |
| Source code     | `eslint-plugin-security` static checks in the lint job. CodeQL was tried and is blocked, see `TOOLS.md`       | `eslint.config.js`                 |
| Container image | Trivy fails the build on fixable HIGH or CRITICAL findings                                                    | `.github/workflows/image-scan.yml` |
| Image build     | Multi-stage build, non-root user, npm removed from the runtime image                                          | `api/Dockerfile`                   |
| HTTP            | Helmet security headers, no `X-Powered-By`, JSON body size limit                                              | `api/src/app.js`                   |
| Abuse           | Per-client rate limit on `/api` (default 300 per minute, `RATE_LIMIT_PER_MINUTE`)                             | `api/src/app.js`                   |
| Exposure        | `/metrics` returns 404 through nginx; Prometheus reads it on the internal network                             | `nginx/nginx.conf`                 |
| Secrets         | Passwords come from environment variables; `.env` is git-ignored; `.env.example` has placeholders             | `.env.example`, `.gitignore`       |
| Commits         | Pre-commit hook runs lint and format check (enabled by `npm install`)                                         | `.githooks/pre-commit`             |
| Admin API       | Needs `X-API-Key`. The key is compared by SHA-256 digest with `timingSafeEqual`. Off (503) when no key is set | `api/src/auth.js`                  |

## A finding that was fixed

The first Trivy run on the original Dockerfile reported about 30 HIGH or CRITICAL findings
(tar, cross-spawn, brace-expansion and others). All were inside npm, which ships in the Node
base image, not in the app's own dependencies. The app never runs npm at runtime, so the
Dockerfile now installs dependencies in one stage and copies only `node_modules` into a
runtime stage that has npm removed. The second scan reported 0 HIGH and 0 CRITICAL.

## Limits

- The Compose passwords are development defaults. A real deployment must set its own.
- The file-backed store on the free host keeps orders in one JSON file written by one process. It has no locking for several writers, no backup and no encryption beyond the platform's, so it is fine for a demo and not for real customer data. An order holds only product ids and quantities, and the demo checkout takes no payment.
- The API sends a content security policy (`default-src 'self'`, with `blob:` allowed for images, media and workers because the scene needs it), checked in `api/test/web.test.js`.
- Promtail reads container logs through the Docker socket, which is mounted read-only. A read-only mount does not make the Docker API read-only: anything that can reach the socket can still ask the daemon to do things. Promtail is the only service with it, it only talks to Loki, and a relabel rule keeps just the `api` and `nginx` logs. This is acceptable for a local demo. A real deployment should ship logs from files or a logging driver instead, so no service needs the socket.
- The admin API uses one shared key. It cannot be scoped or rotated per person.
- The site's minified three.js bundle (`web/js/scene.bundle.js`) is generated and is excluded from ESLint and Prettier, so it gets no static analysis of its own. It is a vendored static file with no network calls of its own, gitleaks and Trivy still cover the repository and the nginx image, and `docs/WEB.md` says how to replace it. The bag and account live in the browser's `localStorage`; there is no checkout and no card data.

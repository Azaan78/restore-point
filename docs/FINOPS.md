# Cost and sustainability (FinOps)

The brief for this project was "completely free". This page records what costs
money, what does not, and what keeps the bill small.

## What costs money and what does not

| Item                          | Where it runs                  | Cost to the author                                                                  |
| ----------------------------- | ------------------------------ | ----------------------------------------------------------------------------------- |
| Source code, PRs, Actions     | GitHub (university org)        | Free: public repo, standard runners                                                 |
| Container images              | GitHub Container Registry      | Free for public images                                                              |
| Local stack (Compose)         | The author's own computer      | Free (electricity only)                                                             |
| Azure App Service plan B1     | Azure, resource group c4029726 | Billed to the module subscription, not to the author. The module chose B1.          |
| Azure Container Registry      | Not used                       | Avoided on purpose: GHCR does the same job for nothing                              |
| Azure Database, Log Analytics | Not used                       | Avoided: the cloud copy keeps data in a file on the plan's disk (see DEPLOYMENT.md) |
| Monitoring and logging        | Prometheus, Grafana, Loki      | Free, open source, run locally                                                      |
| Security scanning             | Trivy, ESLint, Dependabot      | Free. CodeQL was blocked (see TOOLS.md)                                             |

The only paid resource is the App Service plan, and it is the one the module
provides. Everything else was picked because it is free.

## Cost decisions

- **One region, one instance.** A second region or a second instance would
  double the plan cost for no marking benefit. The Compose stack shows
  horizontal scaling (three API replicas) without paying for it.
- **Registry on GHCR, not ACR.** ACR has a monthly charge per registry. GHCR
  has none for public images.
- **No managed database in the cloud.** A managed PostgreSQL server is billed
  while it exists. The cloud demo keeps its data in a file on the disk the plan
  already includes, so it costs nothing extra, and the trade-off is written down. PostgreSQL is used and tested in Compose and in CI.
- **CI is cheap by design.** Jobs cache npm downloads, the end-to-end job has
  a 15 minute timeout, and a concurrency group makes two deployments queue
  instead of racing. Public repos get standard runner minutes free.
- **Log retention is a week.** Loki keeps 168 hours. Longer retention costs
  disk and nobody reads old request logs.
- **One place creates cloud resources.** `infra/main.bicep` is the only
  template, so every billable resource can be traced to code in this repo.
  Resource tags are not set yet; see "What I would do with a real budget".

## Working out the bill

The App Service plan is billed for as long as it exists, not per request. To
estimate it: take the B1 Linux hourly price from the Azure pricing calculator
for the region used, and multiply by the hours the plan exists. Check the
price when you do this, because it changes. The calculator and the Cost
Management page of the subscription are the sources, not this document.

## Cleaning up

Idle cloud resources are the usual FinOps leak. Workflow 04 deletes the
App Service and its plan but leaves the resource group, which the module
created, not this repo. After the coursework is marked, run workflow 04 so
nothing keeps billing the module.

## Sustainability

- Running one small instance, not many, uses less energy.
- Alpine base images, a multi-stage build and `npm ci --omit=dev` keep the
  image small, so less is stored, pulled and scanned.
- The heavy tooling (Prometheus, Grafana, Loki) runs only on a developer
  machine or in CI when asked for, never as always-on cloud servers.
- The end-to-end job runs `docker compose down -v` so CI leaves nothing behind.

## What I would do with a real budget

- Tag every resource in Bicep (owner, module, environment) so Cost
  Management can group the bill.
- Add a budget alert in Azure Cost Management at a small monthly limit.
- Use Azure Monitor alerts on the cost forecast, and a scheduled workflow to
  scale the plan down out of hours.
- Move Postgres to a managed server and compare its price with the benefit.

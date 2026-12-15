# Deployment

## What is deployed

The API runs as a container on Azure App Service (Linux, one region: West Europe). The
module's workflows were used, in order:

1. **01 Build and publish.** Runs the tests, builds `api/Dockerfile` and pushes the image to
   GitHub Container Registry. The package was made public once so Azure can pull it.
2. **02 Provision Azure App Service.** Deploys `infra/main.bicep`, which creates a B1 plan and a
   web app in the module's resource group. B1 is the module's provided tier, billed to the module's
   subscription.
3. **03 Deploy published container.** Points the web app at the published image and restarts it.

Checked on 15 December 2026: `/health`, `/ready` and `/api/products` return 200, and the
security headers are present.

Address: https://ghcicdtestc4029726.azurewebsites.net

## What is not deployed

Azure has no PostgreSQL here. Without `DATABASE_URL` the API falls back to its in-memory store
(`api/src/repo/memory.js`), so the hosted catalogue is read-only seed data and orders are not
persisted. The database tier, load balancing, monitoring and the load test were run and verified
locally with Docker Compose. A managed PostgreSQL service was not added because every Azure option
needs paid resources and a free external one needs a new account.

## Multi-region note

Only one region is deployed. To run in two regions the same Bicep would be deployed to a second
location (for example North Europe) with a global entry point in front, such as Azure Front Door
or Traffic Manager. The API is stateless, so the application tier would scale this way without
change. The hard part is the database: it would need a managed service with a primary in one
region and a read replica or geo-replication in the other, and writes would still go to one
primary. This was not built.

## Clean-up

Workflow 04 deletes the app and plan. It should be run when marking is finished so the module's
subscription is not billed for an idle plan.

## The web page is not on Azure

The Azure container is the API image only, so the hosted site serves the JSON API and no catalogue page. The page in `web/` runs in the Compose stack, where nginx serves it. Putting it on Azure would mean adding the static files to the image or a second app, which was left out to keep to one B1 plan.

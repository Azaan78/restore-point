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

4. **05 Deploy on merge.** Runs on a push to main when code that ships has changed. It calls 01 to build and publish the image tagged with the commit SHA, calls 03 to deploy that tag, then runs scripts/smoke-test.sh against the live site. One deployment runs at a time (concurrency group deploy-production), so a second merge waits for the first.

Checked on 15 December 2026: `/health`, `/ready` and `/api/products` return 200, and the
security headers are present.

Address: https://ghcicdtestc4029726.azurewebsites.net

The first run of workflow 05 (18 December 2026, after pull request #45) built, deployed and smoke tested successfully, and the live `/api/products` then returned the new `stock` field.

## What is not deployed

Azure has no PostgreSQL here, because every Azure option needs paid resources and a free external one
needs a new account. Without `DATABASE_URL` the API keeps its state in one JSON file on the App Service
`/home` disk (`DATA_FILE`, `api/src/repo/file.js`), so orders and stock changes survive restarts and
deploys, using storage the plan already includes. It is one process writing one file, so it is not a
database: it cannot be shared by several instances, and if a write fails the error is logged and the app
carries on in memory. The storefront is served by the same container (`WEB_DIR`), so the live URL shows
the site. The admin routes are off there too, because no `ADMIN_API_KEY` is set on the web app, so they answer 503. The database tier, load balancing, monitoring and the load test were run and verified
locally with Docker Compose.

## Rolling back and recovering

Image tags are commit SHAs, so every merged commit can be redeployed.

| Situation                                      | What to do                                                                                                                                                     |
| ---------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| A merge broke the live site                    | Run workflow 03 by hand with the `image_tag` of the last good commit (find it in the Actions tab or the package page). Then revert the bad PR.                 |
| Workflow 05 failed before the smoke test       | Read the failed step in the run. Re-run the failed jobs. Nothing is half-deployed because the deploy step only repoints the app at an image.                   |
| Workflow 05 deployed but the smoke test failed | Treat as a bad merge: roll back as in the first row, then fix forward in a new pull request.                                                                   |
| Azure site is down but the code is fine        | Check `/health` in a browser, then re-run workflow 03 with the current tag, which restarts the app.                                                            |
| Local stack is in a bad state                  | `docker compose down -v` removes the containers and the database volume. `docker compose up -d --build` rebuilds and re-runs every migration.                  |
| A migration failed halfway                     | Each migration runs in one transaction, so nothing is applied for that file. Fix the file only if it has not run anywhere else, otherwise add a new migration. |

Rehearsed on 18 December 2026 against the live site: workflow 03 deployed the image from `47b2c58` (PR #45) in 54 seconds, the job log showed the app pointing at that tag, and `/health` answered 200 from a new container. A second run rolled forward to `2a3cda9` (PR #51), also in 54 seconds. Rolling back changes only the image the app runs. It does not
undo database changes, which matters locally. On Azure the data file lives on the plan's disk, not in the image, so a rollback does not reset it.

App Service B1 has no deployment slots (they start at the Standard tier), so there is no staging slot to swap. Every deploy restarts the app: during the rehearsal a poll every 5 seconds saw the site unreachable for roughly 15 to 45 seconds. Standard tier slots would remove that gap at a higher cost. The smoke
test after deploy is the safety check instead.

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

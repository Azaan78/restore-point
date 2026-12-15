# Github Actions CI/CD Demo

A simple demonstration of using Github Actions as a CI/CD platform, publishing a simple test app to Azure App Service.

This repository contains:

- `server.js` A simple Node.js application
- `Dockerfile` A Dockerfile to containerise our Node.js app
- `.github/workflows` The definition files for our Github Actions workflows
- `infra/main.bicep` Our Bicep template for the Azure resources

## Resources

- [What is Bicep?](https://learn.microsoft.com/en-us/azure/azure-resource-manager/bicep/overview?tabs=bicep)
- [Understand Github Actions](https://docs.github.com/en/actions/get-started/understand-github-actions) | [Actions Quickstart](https://docs.github.com/en/actions/get-started/quickstart)

## Initial setup

This repository has been pre-configured with the details of the Azure subscription for this module. These can be seen in the repository settings page, under **Secrets and variables** -> **Actions**.

## Running the workflows

### Action 1 - Build and Publish

This workflow builds our Node.js app into a Docker container and publishes it using Github Container Registry (GHCR).

- Click on the **Actions** tab in this repository and from the workflows on the left click **01 - Build and publish container**.

![img1](../imgs/img1.jpg)

- From the main workflow area click on the **Run workflow** drop-down and then the green **Run workflow** button.

![img2](../imgs/img2.jpg)

- The workflow will now start, you can click on the running workflow item to see the details of the run.

![img3](../imgs/img3.jpg)

- Wait for the workflow to complete.

- Go back to the **Code** tab in the repository and find the **Packages** item on the right of the page: it should now list our published package. Click on the package name to see the details of the published package.

![img4](../imgs/img4.jpg)

> [!NOTE]
> At this point we need to make the new Docker package public so that Azure App Service can pull it, _we only need to do this once_, future publishes of this package in this repository will continue to be public. On the package page click "Package settings" on the right-hand menu, scroll down to the bottom of the page and click **Change visibility** in the "Danger Zone". Select "Public" in the pop-up box, type the package name into the confirmation box and then click **I understand..**.
>
> ![img5](../imgs/img5.jpg)

### Action 2 - Provision Azure App Service

This workflow provisions a new Azure App Service instance using the Bicep template to run our app.

- Go back to the **Actions** tab in the repository and click on the workflow **02 - Provision Azure App Service**.
- Click on the **Run workflow** dropdown and then **Run workflow** to start it.
- The workflow will start, as before you can click on the running item to see the workflow detail.
- Wait for the workflow to complete.

### Action 3 - Deploy published container

This workflow deploys our published container from action 1 into our new App Service instance.

- From the **Actions** tab, click on workflow **03 - Deploy Published Container**.
- Click on the **Run workflow** drop down and note that we can specify any container image in our repository. For now leave it on "latest" and run the workflow.
- The workflow will start, click on the running item and watch the process run through. Find the workflow item "Show application URL" which will show you the URL for your running app. It will look something like https://ghcicdtestc1234567.azurewebsites.net.
- Click on the URL displayed in the workflow output to visit the app site. You should now see your running app. If the app isn't running wait a minute or so to allow the App Service to fully start the app.

At this point you can now make changes to the Node.js app in the repository and re-run actions 1 "build and publish" and 3 "deploy container" to update the running application on the fly.

### Action 4 - Clean up Azure resources

This workflow will stop the App Service app and delete the resources from Azure. This is good practice to run when you've finished with this example to stop incurring Azure charges.

- From the **Actions** tab click on workflow **04 - Clean up Azure resources**.
- Run the workflow and check that it completes successfully.

## Development ideas

- Implement a workflow that tests the application after it's been updated to ensure we don't ship a broken app.
- Change the build/deploy workflows to run automatically when updates to the application are made and tests pass.
- Investigate other languages/runtimes that are supported by Azure App Service and migrate our test application.

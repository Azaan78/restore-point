@description('Globally unique Azure App Service name.')
param appName string

@description('Azure region for the resources.')
param location string = 'westeurope'

@description('App Service Plan SKU. B1 is suitable for a small teaching lab but incurs cost.')
param skuName string = 'B1'

@description('Public container image including its tag.')
param containerImage string

var planName = '${appName}-plan'

resource plan 'Microsoft.Web/serverfarms@2024-04-01' = {
  name: planName
  location: location
  kind: 'linux'
  sku: {
    name: skuName
  }
  properties: {
    reserved: true
  }
}

resource app 'Microsoft.Web/sites@2024-04-01' = {
  name: appName
  location: location
  kind: 'app,linux,container'
  properties: {
    serverFarmId: plan.id
    httpsOnly: true
    siteConfig: {
      alwaysOn: skuName != 'F1'
      linuxFxVersion: 'DOCKER|${containerImage}'
      appSettings: [
        { name: 'WEBSITES_PORT', value: '8080' }
        { name: 'DOCKER_ENABLE_CI', value: 'false' }
        // Keep the /home disk across restarts and deploys, and store orders there.
        { name: 'WEBSITES_ENABLE_APP_SERVICE_STORAGE', value: 'true' }
        { name: 'DATA_FILE', value: '/home/data/store.json' }
      ]
    }
  }
}

output appName string = app.name
output appUrl string = 'https://${app.properties.defaultHostName}'

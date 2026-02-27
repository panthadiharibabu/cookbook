# Local deployment script for testing Azure resources
# Usage: .\deploy.ps1 [dev|prod]

param(
    [Parameter(Mandatory=$false)]
    [ValidateSet("dev", "prod")]
    [string]$Environment = "dev"
)

# Configuration
$subscriptionId = "your-subscription-id"
$resourceGroup = "rg-cookbook-$Environment"
$location = "East US"
$templateFile = "infrastructure/azure-resources.json"
$parametersFile = "infrastructure/azure-resources.$Environment.parameters.json"

Write-Host "🚀 Starting deployment for $Environment environment" -ForegroundColor Blue

# Check if Azure CLI is installed
try {
    az --version | Out-Null
} catch {
    Write-Host "❌ Azure CLI is not installed. Please install it first." -ForegroundColor Red
    exit 1
}

# Login check
Write-Host "🔐 Checking Azure login status..." -ForegroundColor Yellow
try {
    az account show | Out-Null
} catch {
    Write-Host "Please login to Azure..." -ForegroundColor Yellow
    az login
}

# Set subscription
Write-Host "📋 Setting subscription..." -ForegroundColor Yellow
az account set --subscription $subscriptionId

# Create resource group if it doesn't exist
Write-Host "🏗️ Creating resource group if needed..." -ForegroundColor Yellow
az group create --name $resourceGroup --location $location --output none

# Validate template
Write-Host "✅ Validating ARM template..." -ForegroundColor Yellow
$validationResult = az deployment group validate `
    --resource-group $resourceGroup `
    --template-file $templateFile `
    --parameters "@$parametersFile" `
    --output none

if ($LASTEXITCODE -eq 0) {
    Write-Host "✅ Template validation successful" -ForegroundColor Green
} else {
    Write-Host "❌ Template validation failed" -ForegroundColor Red
    exit 1
}

# Deploy template
Write-Host "🚀 Deploying resources..." -ForegroundColor Yellow
$deploymentName = "cookbook-deployment-$(Get-Date -Format 'yyyyMMdd-HHmmss')"

az deployment group create `
    --resource-group $resourceGroup `
    --template-file $templateFile `
    --parameters "@$parametersFile" `
    --name $deploymentName `
    --output table

# Get deployment outputs
Write-Host "📋 Getting deployment outputs..." -ForegroundColor Yellow
$webAppName = az deployment group show `
    --resource-group $resourceGroup `
    --name $deploymentName `
    --query 'properties.outputs.webAppName.value' `
    --output tsv

$webAppUrl = az deployment group show `
    --resource-group $resourceGroup `
    --name $deploymentName `
    --query 'properties.outputs.webAppUrl.value' `
    --output tsv

$storageAccount = az deployment group show `
    --resource-group $resourceGroup `
    --name $deploymentName `
    --query 'properties.outputs.storageAccountName.value' `
    --output tsv

# Configure CORS
Write-Host "🔧 Configuring storage CORS..." -ForegroundColor Yellow
az storage cors add `
    --services b `
    --methods GET POST PUT DELETE OPTIONS `
    --origins '*' `
    --allowed-headers '*' `
    --exposed-headers '*' `
    --max-age 86400 `
    --account-name $storageAccount `
    --output none

Write-Host "🎉 Deployment completed successfully!" -ForegroundColor Green
Write-Host ""
Write-Host "📋 Deployment Information:" -ForegroundColor Blue
Write-Host "=========================="
Write-Host "Environment: $Environment"
Write-Host "Resource Group: $resourceGroup"
Write-Host "Web App Name: $webAppName"
Write-Host "Web App URL: $webAppUrl"
Write-Host "Storage Account: $storageAccount"
Write-Host ""
Write-Host "🔧 Next Steps:" -ForegroundColor Yellow
Write-Host "1. Configure Azure AD App Registration"
Write-Host "2. Update environment variables in App Service"
Write-Host "3. Deploy application code"
Write-Host ""
Write-Host "💡 Save these values for your CI/CD pipeline configuration!" -ForegroundColor Green

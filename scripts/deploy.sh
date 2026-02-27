#!/bin/bash

# Local deployment script for testing Azure resources
# Usage: ./deploy.sh [dev|prod]

set -e

# Configuration
ENVIRONMENT=${1:-dev}
SUBSCRIPTION_ID="your-subscription-id"
RESOURCE_GROUP="rg-cookbook-$ENVIRONMENT"
LOCATION="East US"
TEMPLATE_FILE="infrastructure/azure-resources.json"
PARAMETERS_FILE="infrastructure/azure-resources.$ENVIRONMENT.parameters.json"

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

echo -e "${BLUE}🚀 Starting deployment for $ENVIRONMENT environment${NC}"

# Check if Azure CLI is installed
if ! command -v az &> /dev/null; then
    echo -e "${RED}❌ Azure CLI is not installed. Please install it first.${NC}"
    exit 1
fi

# Login check
echo -e "${YELLOW}🔐 Checking Azure login status...${NC}"
if ! az account show &> /dev/null; then
    echo -e "${YELLOW}Please login to Azure...${NC}"
    az login
fi

# Set subscription
echo -e "${YELLOW}📋 Setting subscription...${NC}"
az account set --subscription "$SUBSCRIPTION_ID"

# Create resource group if it doesn't exist
echo -e "${YELLOW}🏗️ Creating resource group if needed...${NC}"
az group create --name "$RESOURCE_GROUP" --location "$LOCATION" --output none

# Validate template
echo -e "${YELLOW}✅ Validating ARM template...${NC}"
az deployment group validate \
    --resource-group "$RESOURCE_GROUP" \
    --template-file "$TEMPLATE_FILE" \
    --parameters "@$PARAMETERS_FILE" \
    --output none

if [ $? -eq 0 ]; then
    echo -e "${GREEN}✅ Template validation successful${NC}"
else
    echo -e "${RED}❌ Template validation failed${NC}"
    exit 1
fi

# Deploy template
echo -e "${YELLOW}🚀 Deploying resources...${NC}"
DEPLOYMENT_NAME="cookbook-deployment-$(date +%Y%m%d-%H%M%S)"

az deployment group create \
    --resource-group "$RESOURCE_GROUP" \
    --template-file "$TEMPLATE_FILE" \
    --parameters "@$PARAMETERS_FILE" \
    --name "$DEPLOYMENT_NAME" \
    --output table

# Get deployment outputs
echo -e "${YELLOW}📋 Getting deployment outputs...${NC}"
WEB_APP_NAME=$(az deployment group show \
    --resource-group "$RESOURCE_GROUP" \
    --name "$DEPLOYMENT_NAME" \
    --query 'properties.outputs.webAppName.value' \
    --output tsv)

WEB_APP_URL=$(az deployment group show \
    --resource-group "$RESOURCE_GROUP" \
    --name "$DEPLOYMENT_NAME" \
    --query 'properties.outputs.webAppUrl.value' \
    --output tsv)

STORAGE_ACCOUNT=$(az deployment group show \
    --resource-group "$RESOURCE_GROUP" \
    --name "$DEPLOYMENT_NAME" \
    --query 'properties.outputs.storageAccountName.value' \
    --output tsv)

# Configure CORS
echo -e "${YELLOW}🔧 Configuring storage CORS...${NC}"
az storage cors add \
    --services b \
    --methods GET POST PUT DELETE OPTIONS \
    --origins '*' \
    --allowed-headers '*' \
    --exposed-headers '*' \
    --max-age 86400 \
    --account-name "$STORAGE_ACCOUNT" \
    --output none

echo -e "${GREEN}🎉 Deployment completed successfully!${NC}"
echo ""
echo -e "${BLUE}📋 Deployment Information:${NC}"
echo "=========================="
echo "Environment: $ENVIRONMENT"
echo "Resource Group: $RESOURCE_GROUP"
echo "Web App Name: $WEB_APP_NAME"
echo "Web App URL: $WEB_APP_URL"
echo "Storage Account: $STORAGE_ACCOUNT"
echo ""
echo -e "${YELLOW}🔧 Next Steps:${NC}"
echo "1. Configure Azure AD App Registration"
echo "2. Update environment variables in App Service"
echo "3. Deploy application code"
echo ""
echo -e "${GREEN}💡 Save these values for your CI/CD pipeline configuration!${NC}"

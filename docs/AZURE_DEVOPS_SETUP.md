# Azure DevOps CI/CD Setup Guide

This guide will help you set up complete CI/CD pipelines for the CookBook Documentation application using Azure DevOps and Azure App Service.

## 🏗️ Architecture Overview

### Environments

- **Development**: Triggered by PR merges to `dev` branch
- **Production**: Triggered by merges from `dev` to `main` branch with manual approval

### Azure Resources

- **App Service Plan**: Hosts the web application
- **App Service**: Runs the Next.js application
- **Storage Account**: Stores media files for uploads
- **Application Insights**: Monitors application performance
- **Deployment Slots**: Production uses staging slot for blue-green deployments

## 🚀 Quick Setup

### 1. Prerequisites

- Azure Subscription
- Azure DevOps Organization
- Azure AD App Registration (for media upload authentication)

### 2. Create Azure DevOps Project

1. Create a new Azure DevOps project
2. Import or push your code repository

### 3. Set Up Azure Service Connection

1. Go to **Project Settings** → **Service connections**
2. Create new **Azure Resource Manager** connection
3. Name it `Azure-Service-Connection`
4. Select your subscription and authorize

### 4. Deploy Infrastructure

1. Create a new pipeline using `azure-pipelines-infrastructure.yml`
2. Run the pipeline for both `dev` and `prod` environments
3. Note the output values (Web App names, Storage Account names)

### 5. Configure Azure AD (For Media Upload)

1. Go to Azure Portal → **Azure Active Directory** → **App registrations**
2. Create new registration:
    - Name: `CookBook-Docs-Auth`
    - Redirect URIs:
        - `https://your-dev-app.azurewebsites.net`
        - `https://your-prod-app.azurewebsites.net`
3. Note the **Client ID** and **Tenant ID**

### 6. Set Up Pipeline Variables

Go to **Pipelines** → **Library** and create variable groups:

#### Variable Group: `cookbook-dev`

```
NEXT_PUBLIC_AZURE_CLIENT_ID: your-client-id
NEXT_PUBLIC_AZURE_TENANT_ID: your-tenant-id
webAppName: cookbook-docs-dev (from infrastructure output)
resourceGroupName: rg-cookbook-dev
```

#### Variable Group: `cookbook-prod`

```
NEXT_PUBLIC_AZURE_CLIENT_ID: your-client-id
NEXT_PUBLIC_AZURE_TENANT_ID: your-tenant-id
webAppName: cookbook-docs-prod (from infrastructure output)
resourceGroupName: rg-cookbook-prod
```

### 7. Create Build Pipelines

1. **Development Pipeline**:
    - Create pipeline using `azure-pipelines-dev.yml`
    - Link variable group `cookbook-dev`

2. **Production Pipeline**:
    - Create pipeline using `azure-pipelines-prod.yml`
    - Link variable group `cookbook-prod`

## 🔧 Detailed Configuration

### Infrastructure Pipeline

The infrastructure pipeline (`azure-pipelines-infrastructure.yml`) creates:

- Resource Group
- App Service Plan (Basic for dev, Premium for prod)
- App Service with Linux/Node.js runtime
- Staging slot (production only)
- Storage Account with blob container
- Application Insights
- Proper CORS configuration

### Development Pipeline

Triggers: PR merged to `dev` branch

Steps:

1. **Build**: Install dependencies, lint, build application
2. **Deploy**: Deploy to development App Service
3. **Health Check**: Verify deployment success

### Production Pipeline

Triggers: PR merged to `main` branch

Steps:

1. **Build**: Install dependencies, security audit, build application
2. **Deploy to Staging**: Deploy to staging slot
3. **Staging Tests**: Validate staging deployment
4. **Manual Approval**: Require approval for production
5. **Production Deploy**: Swap staging to production
6. **Production Validation**: Verify production deployment

## 📋 Pipeline Features

### Security

- ✅ HTTPS only
- ✅ Minimum TLS 1.2
- ✅ NPM security audit
- ✅ Disabled FTP
- ✅ Always On (production)

### Deployment

- ✅ Blue-green deployment (staging slots)
- ✅ Manual approval gates
- ✅ Health checks
- ✅ Rollback capability
- ✅ Build caching

### Monitoring

- ✅ Application Insights
- ✅ Deployment notifications
- ✅ Health endpoint monitoring

## 🛠️ Customization

### Environment Variables

Add additional environment variables in the ARM template or pipeline:

```yaml
- task: AzureAppServiceSettings@1
  inputs:
      appSettings: |
          [
            {
              "name": "CUSTOM_SETTING",
              "value": "custom-value"
            }
          ]
```

### Notification Setup

Configure Teams or email notifications:

1. Create webhook service connection
2. Add notification tasks to pipelines
3. Customize messages and conditions

### Additional Environments

To add more environments (e.g., staging, UAT):

1. Duplicate ARM template with new parameters
2. Create new pipeline with environment-specific variables
3. Add branch protection rules

## 🚨 Troubleshooting

### Common Issues

1. **Build Fails**: Check Node.js version compatibility
2. **Deployment Fails**: Verify service connection permissions
3. **Health Check Fails**: Check application logs in Azure Portal
4. **Storage Issues**: Verify CORS configuration

### Debugging Steps

1. Check Azure DevOps pipeline logs
2. Review App Service logs in Azure Portal
3. Verify environment variables are set correctly
4. Test staging slot before production swap

## 📚 Additional Resources

- [Azure App Service Documentation](https://docs.microsoft.com/en-us/azure/app-service/)
- [Azure DevOps Pipelines](https://docs.microsoft.com/en-us/azure/devops/pipelines/)
- [Next.js Deployment Guide](https://nextjs.org/docs/deployment)

## 🎯 Next Steps

1. Run infrastructure pipeline for both environments
2. Configure Azure AD app registration
3. Set up pipeline variable groups
4. Test development pipeline with a feature branch
5. Test production pipeline with a dev→main merge

---

🎉 **Congratulations!** Your CI/CD pipeline is now ready for automated deployments!

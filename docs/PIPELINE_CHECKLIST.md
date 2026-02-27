# Azure DevOps Pipeline Setup Checklist

Use this checklist to ensure your CI/CD pipelines are properly configured.

## ✅ Prerequisites Setup

### Azure Resources

- [ ] Azure Subscription available
- [ ] Resource Groups created (`rg-cookbook-dev`, `rg-cookbook-prod`)
- [ ] Service Principal or Managed Identity configured
- [ ] Azure AD App Registration created for authentication

### Azure DevOps

- [ ] Azure DevOps organization and project created
- [ ] Repository imported/connected
- [ ] Azure service connection configured (`Azure-Service-Connection`)

## ✅ Infrastructure Deployment

### ARM Template Deployment

- [ ] Run infrastructure pipeline for DEV environment
- [ ] Run infrastructure pipeline for PROD environment
- [ ] Verify all resources created successfully
- [ ] Note Web App names and Storage Account names
- [ ] Verify CORS configuration on storage account

### Resource Validation

- [ ] App Services accessible
- [ ] Storage accounts configured with blob containers
- [ ] Application Insights configured
- [ ] Production deployment slots created

## ✅ Pipeline Configuration

### Variable Groups

Create variable groups in Azure DevOps Library:

#### `cookbook-dev` Variable Group

```
azureSubscription: Azure-Service-Connection
webAppName: [from infrastructure output]
resourceGroupName: rg-cookbook-dev
NEXT_PUBLIC_AZURE_CLIENT_ID: [from Azure AD app]
NEXT_PUBLIC_AZURE_TENANT_ID: [your tenant ID]
```

#### `cookbook-prod` Variable Group

```
azureSubscription: Azure-Service-Connection
webAppName: [from infrastructure output]
resourceGroupName: rg-cookbook-prod
NEXT_PUBLIC_AZURE_CLIENT_ID: [from Azure AD app]
NEXT_PUBLIC_AZURE_TENANT_ID: [your tenant ID]
```

### Pipeline Files

- [ ] `azure-pipelines-dev.yml` configured and tested
- [ ] `azure-pipelines-prod.yml` configured and tested
- [ ] `azure-pipelines-infrastructure.yml` available for updates

## ✅ Azure AD Configuration

### App Registration Setup

- [ ] App registration created in Azure AD
- [ ] Redirect URIs configured:
    - `https://[dev-webapp].azurewebsites.net`
    - `https://[prod-webapp].azurewebsites.net`
- [ ] Client ID and Tenant ID noted
- [ ] API permissions configured if needed

### Application Settings

Verify these settings are configured in App Services:

- [ ] `NEXT_PUBLIC_AZURE_CLIENT_ID`
- [ ] `NEXT_PUBLIC_AZURE_TENANT_ID`
- [ ] `AZURE_STORAGE_CONNECTION_STRING`
- [ ] `AZURE_STORAGE_MEDIA_CONTAINER_NAME`

## ✅ Pipeline Testing

### Development Pipeline

- [ ] Create feature branch
- [ ] Make test changes
- [ ] Create PR to `dev` branch
- [ ] Merge PR and verify pipeline triggers
- [ ] Verify deployment to dev environment
- [ ] Test application functionality
- [ ] Verify health checks pass

### Production Pipeline

- [ ] Create PR from `dev` to `main`
- [ ] Verify pipeline triggers
- [ ] Verify staging deployment
- [ ] Complete manual approval
- [ ] Verify production swap
- [ ] Test production application
- [ ] Verify health checks pass

## ✅ Security & Compliance

### Security Configuration

- [ ] HTTPS enforced on all App Services
- [ ] TLS 1.2 minimum version set
- [ ] FTP disabled
- [ ] Storage account secure transfer required
- [ ] Network security groups configured (if needed)

### Monitoring

- [ ] Application Insights configured
- [ ] Log Analytics workspace connected
- [ ] Health check endpoints configured
- [ ] Alert rules configured (optional)

### Backup & Recovery

- [ ] App Service backup configured (optional)
- [ ] Database backup strategy (if applicable)
- [ ] Disaster recovery plan documented

## ✅ Documentation & Handover

### Documentation

- [ ] Pipeline documentation updated
- [ ] Environment variables documented
- [ ] Deployment process documented
- [ ] Troubleshooting guide available

### Team Knowledge Transfer

- [ ] Team trained on pipeline usage
- [ ] Access permissions configured
- [ ] Escalation procedures documented
- [ ] Support contacts identified

## 🚨 Common Issues & Solutions

### Build Issues

- **Node.js version mismatch**: Verify Node version in pipeline matches runtime
- **Package installation fails**: Clear npm cache or check package-lock.json
- **Build timeout**: Increase pipeline timeout or optimize build process

### Deployment Issues

- **Service connection fails**: Verify Azure service principal permissions
- **App Service deployment fails**: Check App Service logs and configuration
- **Environment variables missing**: Verify variable groups are linked to pipelines

### Runtime Issues

- **Application won't start**: Check startup command and package.json scripts
- **Authentication fails**: Verify Azure AD configuration and redirect URIs
- **Storage access fails**: Check storage connection string and CORS settings

## 📞 Support Resources

- **Azure DevOps Documentation**: https://docs.microsoft.com/en-us/azure/devops/
- **Azure App Service Documentation**: https://docs.microsoft.com/en-us/azure/app-service/
- **Next.js Deployment Guide**: https://nextjs.org/docs/deployment
- **Azure AD Documentation**: https://docs.microsoft.com/en-us/azure/active-directory/

---

## 🎯 Final Validation

Once all items are checked, perform an end-to-end test:

1. **Make a code change** in a feature branch
2. **Create PR to dev** branch and merge
3. **Verify dev deployment** works correctly
4. **Create PR from dev to main** and merge
5. **Complete production approval** process
6. **Verify production deployment** is successful
7. **Test all application features** including media upload

✅ **Success!** Your CI/CD pipeline is fully operational and ready for production use.

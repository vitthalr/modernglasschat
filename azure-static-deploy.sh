# Alternative: Azure Static Web Apps deployment
# This avoids VM quota issues completely!

# Login to Azure
az login

# Create resource group
az group create --name glassmorphic-chat-rg --location eastus

# Create Static Web App (no VM quotas!)
az staticwebapp create \
  --name modernglasschat \
  --resource-group glassmorphic-chat-rg \
  --location eastus2 \
  --source https://github.com/yourusername/glassmorphic-chat \
  --branch main \
  --app-location "/" \
  --output-location "dist"

# Configure app settings (environment variables)
az staticwebapp appsettings set \
  --name modernglasschat \
  --resource-group glassmorphic-chat-rg \
  --setting-names \
    VITE_AZURE_OPENAI_ENDPOINT="https://vitthalr.openai.azure.com/" \
    VITE_AZURE_OPENAI_API_KEY="your_api_key_here" \
    VITE_AZURE_OPENAI_DEPLOYMENT_NAME="gpt-4" \
    VITE_AZURE_OPENAI_API_VERSION="2024-02-15-preview"

echo "Your app will be available at: https://modernglasschat.azurestaticapps.net"
echo "Note: You'll get an auto-generated subdomain, but you can add custom domain later!"

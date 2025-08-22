# Azure CLI commands to create App Service for Glass Morphic Chat
# Run these commands in your terminal after installing Azure CLI

# Login to Azure
az login

# Create resource group (try different regions if quota issues)
az group create --name glassmorphic-chat-rg --location eastus

# Create App Service plan (using your Enterprise benefits)
az appservice plan create \
  --name glassmorphic-chat-plan \
  --resource-group glassmorphic-chat-rg \
  --sku B1 \
  --is-linux

# Create Web App with your chosen subdomain name
az webapp create \
  --name glassmorphicchat \
  --resource-group glassmorphic-chat-rg \
  --plan glassmorphic-chat-plan \
  --runtime "NODE:18-lts"

# Set up deployment from local Git
az webapp deployment source config-local-git \
  --name glassmorphicchat \
  --resource-group glassmorphic-chat-rg

# Configure app settings (environment variables)
az webapp config appsettings set \
  --name glassmorphicchat \
  --resource-group glassmorphic-chat-rg \
  --settings \
    VITE_AZURE_OPENAI_ENDPOINT="https://vitthalr.openai.azure.com/" \
    VITE_AZURE_OPENAI_API_KEY="your_api_key_here" \
    VITE_AZURE_OPENAI_DEPLOYMENT_NAME="gpt-4" \
    VITE_AZURE_OPENAI_API_VERSION="2024-02-15-preview"

echo "Your app will be available at: https://glassmorphicchat.azurewebsites.net"

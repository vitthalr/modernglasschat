// Azure OpenAI integration utility
// Configuration loaded from environment variables

const AZURE_CONFIG = {
  endpoint: import.meta.env.VITE_AZURE_OPENAI_ENDPOINT,
  apiKey: import.meta.env.VITE_AZURE_OPENAI_API_KEY,
  apiVersion: import.meta.env.VITE_AZURE_OPENAI_API_VERSION || '2024-02-15-preview',
  deploymentName: import.meta.env.VITE_AZURE_OPENAI_DEPLOYMENT_NAME
};

// Validate configuration
const validateConfig = () => {
  const missing = [];
  if (!AZURE_CONFIG.endpoint) missing.push('VITE_AZURE_OPENAI_ENDPOINT');
  if (!AZURE_CONFIG.apiKey) missing.push('VITE_AZURE_OPENAI_API_KEY');
  if (!AZURE_CONFIG.deploymentName) missing.push('VITE_AZURE_OPENAI_DEPLOYMENT_NAME');
  
  if (missing.length > 0) {
    throw new Error(`Missing required environment variables: ${missing.join(', ')}`);
  }
};

export const sendMessageToAzure = async (message) => {
  try {
    validateConfig();
    
    const response = await fetch(
      `${AZURE_CONFIG.endpoint}/openai/deployments/${AZURE_CONFIG.deploymentName}/chat/completions?api-version=${AZURE_CONFIG.apiVersion}`,
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'api-key': AZURE_CONFIG.apiKey
        },
        body: JSON.stringify({
          messages: [
            {
              role: 'system',
              content: 'You are a helpful AI assistant. Provide concise and helpful responses.'
            },
            {
              role: 'user',
              content: message
            }
          ],
          max_tokens: 800,
          temperature: 0.7,
          top_p: 0.95,
          frequency_penalty: 0,
          presence_penalty: 0
        })
      }
    );

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      throw new Error(`HTTP error! status: ${response.status}, message: ${errorData.error?.message || 'Unknown error'}`);
    }

    const data = await response.json();
    return data.choices[0].message.content;
  } catch (error) {
    console.error('Error calling Azure OpenAI:', error);
    throw new Error(`Failed to get response from AI assistant: ${error.message}`);
  }
};

// Alternative configuration for Azure OpenAI with different authentication
export const sendMessageToAzureWithToken = async (message, accessToken) => {
  try {
    const response = await fetch(
      `${AZURE_CONFIG.endpoint}/openai/deployments/${AZURE_CONFIG.deploymentName}/chat/completions?api-version=${AZURE_CONFIG.apiVersion}`,
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${accessToken}`
        },
        body: JSON.stringify({
          messages: [
            {
              role: 'system',
              content: 'You are a helpful AI assistant. Provide concise and helpful responses.'
            },
            {
              role: 'user',
              content: message
            }
          ],
          max_tokens: 800,
          temperature: 0.7
        })
      }
    );

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const data = await response.json();
    return data.choices[0].message.content;
  } catch (error) {
    console.error('Error calling Azure OpenAI:', error);
    throw new Error('Failed to get response from AI assistant');
  }
};

export default AZURE_CONFIG;

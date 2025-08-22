#!/bin/bash

# Build script for Azure App Service deployment
echo "Building React app for production..."

# Build the app
npm run build

# Create web.config for Azure App Service SPA routing
cat > dist/web.config << EOF
<?xml version="1.0"?>
<configuration>
  <system.webServer>
    <rewrite>
      <rules>
        <rule name="React Routes" stopProcessing="true">
          <match url=".*" />
          <conditions logicalGrouping="MatchAll">
            <add input="{REQUEST_FILENAME}" matchType="IsFile" negate="true" />
            <add input="{REQUEST_FILENAME}" matchType="IsDirectory" negate="true" />
          </conditions>
          <action type="Rewrite" url="/" />
        </rule>
      </rules>
    </rewrite>
  </system.webServer>
</configuration>
EOF

echo "Build complete! dist/ folder is ready for Azure deployment"
echo "Files in dist/:"
ls -la dist/

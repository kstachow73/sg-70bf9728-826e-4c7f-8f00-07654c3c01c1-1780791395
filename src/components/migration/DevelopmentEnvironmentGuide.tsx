
import React, { useState, useCallback } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Code, CheckCircle, Copy, Download, Terminal } from "lucide-react";
import CopyToClipboardButton from "./shared/CopyToClipboardButton";
import FileDownloadButton from "./shared/FileDownloadButton";

const SITE_NAME = "AHYCC";

interface DevConfig {
  dockerSetup: string;
  localSetup: string;
  vscodeConfig: string;
  gitWorkflow: string;
  testingSetup: string;
}

const DevelopmentEnvironmentGuide = () => {
  const [devConfig, setDevConfig] = useState<DevConfig | null>(null);
  const [isGenerating, setIsGenerating] = useState(false);
  const [copiedStates, setCopiedStates] = useState<Record<string, boolean>>({});

  const generateConfig = useCallback(async () => {
    setIsGenerating(true);
    
    try {
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      const config: DevConfig = {
        dockerSetup: `version: '3.8'
services:
  wordpress:
    image: wordpress:latest
    container_name: ${SITE_NAME.toLowerCase()}_wordpress
    ports:
      - "8080:80"
    environment:
      WORDPRESS_DB_HOST: db
      WORDPRESS_DB_USER: wordpress
      WORDPRESS_DB_PASSWORD: wordpress
      WORDPRESS_DB_NAME: ${SITE_NAME.toLowerCase()}_wp
    volumes:
      - ./wordpress:/var/www/html
      - ./themes:/var/www/html/wp-content/themes
      - ./plugins:/var/www/html/wp-content/plugins
    depends_on:
      - db

  db:
    image: mysql:8.0
    container_name: ${SITE_NAME.toLowerCase()}_mysql
    environment:
      MYSQL_DATABASE: ${SITE_NAME.toLowerCase()}_wp
      MYSQL_USER: wordpress
      MYSQL_PASSWORD: wordpress
      MYSQL_ROOT_PASSWORD: rootpassword
    volumes:
      - db_data:/var/lib/mysql
    ports:
      - "3306:3306"

  phpmyadmin:
    image: phpmyadmin:latest
    container_name: ${SITE_NAME.toLowerCase()}_phpmyadmin
    ports:
      - "8081:80"
    environment:
      PMA_HOST: db
      MYSQL_ROOT_PASSWORD: rootpassword

volumes:
  db_data:`,

        localSetup: `#!/bin/bash
# Local WordPress Development Setup for ${SITE_NAME}

echo "🚀 Setting up local WordPress development environment..."

# Create project directory
mkdir -p ~/wordpress-dev/${SITE_NAME.toLowerCase()}
cd ~/wordpress-dev/${SITE_NAME.toLowerCase()}

# Download WordPress CLI
if ! command -v wp &> /dev/null; then
    echo "📦 Installing WP-CLI..."
    curl -O https://raw.githubusercontent.com/wp-cli/builds/gh-pages/phar/wp-cli.phar
    chmod +x wp-cli.phar
    sudo mv wp-cli.phar /usr/local/bin/wp
fi

# Download WordPress
echo "⬇️ Downloading WordPress..."
wp core download

# Create database
echo "🗄️ Setting up database..."
mysql -u root -p -e "CREATE DATABASE IF NOT EXISTS ${SITE_NAME.toLowerCase()}_wp;"

# Create wp-config.php
echo "⚙️ Creating wp-config.php..."
wp config create --dbname=${SITE_NAME.toLowerCase()}_wp --dbuser=root --dbpass='' --dbhost=localhost

# Install WordPress
echo "🔧 Installing WordPress..."
wp core install --url="http://localhost/${SITE_NAME.toLowerCase()}" --title="${SITE_NAME} Website" --admin_user=admin --admin_password=admin123 --admin_email=admin@example.com

# Install essential plugins
echo "🔌 Installing essential plugins..."
wp plugin install contact-form-7 yoast-seo wp-super-cache really-simple-ssl --activate

# Set up theme directory
echo "🎨 Setting up theme directory..."
mkdir -p wp-content/themes/therapy-theme

echo "✅ Local development environment setup complete!"
echo "🌐 Visit: http://localhost/${SITE_NAME.toLowerCase()}"
echo "👤 Admin: admin / admin123"`,

        vscodeConfig: `{
  "folders": [
    {
      "name": "${SITE_NAME} WordPress",
      "path": "./"
    }
  ],
  "settings": {
    "editor.tabSize": 2,
    "editor.insertSpaces": true,
    "editor.detectIndentation": false,
    "files.associations": {
      "*.php": "php"
    },
    "emmet.includeLanguages": {
      "php": "html"
    },
    "php.validate.enable": true,
    "php.validate.executablePath": "/usr/bin/php",
    "workbench.colorCustomizations": {
      "titleBar.activeBackground": "#10b981",
      "titleBar.activeForeground": "#ffffff"
    }
  },
  "extensions": {
    "recommendations": [
      "ms-vscode.vscode-php-pack",
      "bmewburn.vscode-intelephense-client",
      "wordpresstoolbox.wordpress-toolbox",
      "bradlc.vscode-tailwindcss",
      "esbenp.prettier-vscode"
    ]
  },
  "tasks": {
    "version": "2.0.0",
    "tasks": [
      {
        "label": "Start Local Server",
        "type": "shell",
        "command": "php -S localhost:8000",
        "group": "build",
        "problemMatcher": []
      },
      {
        "label": "Run WP-CLI",
        "type": "shell",
        "command": "wp",
        "group": "build",
        "problemMatcher": []
      }
    ]
  }
}`,

        gitWorkflow: `#!/bin/bash
# Git Workflow Setup for ${SITE_NAME} WordPress Migration

echo "🔧 Setting up Git workflow..."

# Initialize Git repository
git init

# Create .gitignore
cat > .gitignore << 'EOF'
# WordPress
wp-config-local.php
wp-config-production.php
.htaccess
wp-content/uploads/
wp-content/upgrade/
wp-content/backup-db/
wp-content/advanced-cache.php
wp-content/wp-cache-config.php
wp-content/cache/
wp-content/cache/supercache/

# OS generated files
.DS_Store
.DS_Store?
._*
.Spotlight-V100
.Trashes
ehthumbs.db
Thumbs.db

# IDE files
.vscode/
.idea/
*.swp
*.swo
*~

# Logs
*.log
logs/
error_log
access_log

# Dependencies
node_modules/
vendor/

# Temporary files
tmp/
temp/
EOF

# Set up branches
git checkout -b main
git checkout -b development
git checkout -b staging

# Set up hooks
mkdir -p .git/hooks

# Pre-commit hook
cat > .git/hooks/pre-commit << 'EOF'
#!/bin/bash
# Check PHP syntax
find . -name "*.php" -exec php -l {} \; | grep -v "No syntax errors"
if [ $? -eq 0 ]; then
    echo "PHP syntax errors found. Commit aborted."
    exit 1
fi

# Run WordPress coding standards (if available)
if command -v phpcs &> /dev/null; then
    phpcs --standard=WordPress --extensions=php .
    if [ $? -ne 0 ]; then
        echo "WordPress coding standards violations found. Commit aborted."
        exit 1
    fi
fi
EOF

chmod +x .git/hooks/pre-commit

# Initial commit
git add .
git commit -m "Initial WordPress migration setup for ${SITE_NAME}"

echo "✅ Git workflow configured!"
echo "📝 Branches created: main, development, staging"`,

        testingSetup: `<?php
/**
 * WordPress Testing Framework Setup for ${SITE_NAME}
 */

// PHPUnit configuration
$phpunit_config = <<<XML
<?xml version="1.0"?>
<phpunit 
    bootstrap="tests/bootstrap.php"
    backupGlobals="false"
    colors="true"
    convertErrorsToExceptions="true"
    convertNoticesToExceptions="true"
    convertWarningsToExceptions="true"
    >
    <testsuites>
        <testsuite name="default">
            <directory>tests</directory>
        </testsuite>
    </testsuites>
    <filter>
        <whitelist>
            <directory suffix=".php">wp-content/themes/therapy-theme</directory>
        </whitelist>
    </filter>
</phpunit>
XML;

file_put_contents('phpunit.xml', $phpunit_config);

// Create tests directory structure
$directories = [
    'tests',
    'tests/unit',
    'tests/integration',
    'tests/fixtures'
];

foreach ($directories as $dir) {
    if (!file_exists($dir)) {
        mkdir($dir, 0755, true);
    }
}

// Bootstrap file
$bootstrap_content = <<<PHP
<?php
/**
 * Test Bootstrap File
 */

// WordPress test environment
define('WP_USE_THEMES', false);
define('ABSPATH', dirname(__FILE__) . '/../');

// Load WordPress
require_once ABSPATH . 'wp-config.php';
require_once ABSPATH . 'wp-load.php';
require_once ABSPATH . 'wp-includes/wp-db.php';

// Test utilities
class TherapyThemeTestCase extends WP_UnitTestCase {
    public function setUp(): void {
        parent::setUp();
        
        // Switch to therapy theme
        switch_theme('therapy-theme');
        
        // Clean up before each test
        global \$wpdb;
        \$wpdb->query("TRUNCATE {\$wpdb->posts}");
        \$wpdb->query("TRUNCATE {\$wpdb->postmeta}");
        \$wpdb->query("TRUNCATE {\$wpdb->comments}");
    }
    
    public function tearDown(): void {
        // Clean up after each test
        wp_cache_flush();
        parent::tearDown();
    }
}
PHP;

file_put_contents('tests/bootstrap.php', $bootstrap_content);

// Sample test file
$sample_test = <<<PHP
<?php
/**
 * Sample Test for Therapy Theme
 */

class ThemeBasicTest extends TherapyThemeTestCase {
    
    public function test_theme_activation() {
        \$this->assertEquals('therapy-theme', get_template());
    }
    
    public function test_required_theme_features() {
        \$this->assertTrue(current_theme_supports('post-thumbnails'));
        \$this->assertTrue(current_theme_supports('title-tag'));
        \$this->assertTrue(current_theme_supports('html5'));
    }
    
    public function test_custom_post_types() {
        \$this->assertTrue(post_type_exists('services'));
        \$this->assertTrue(post_type_exists('testimonials'));
    }
    
    public function test_menu_locations() {
        \$locations = get_registered_nav_menus();
        \$this->assertArrayHasKey('primary', \$locations);
        \$this->assertArrayHasKey('footer', \$locations);
    }
    
    public function test_widget_areas() {
        global \$wp_registered_sidebars;
        \$this->assertArrayHasKey('sidebar-1', \$wp_registered_sidebars);
        \$this->assertArrayHasKey('footer-1', \$wp_registered_sidebars);
    }
    
    public function test_therapy_specific_functionality() {
        // Test appointment booking system
        \$this->assertTrue(function_exists('render_appointment_form'));
        
        // Test testimonials display
        \$this->assertTrue(function_exists('get_client_testimonials'));
        
        // Test services listing
        \$this->assertTrue(function_exists('get_therapy_services'));
    }
}
PHP;

file_put_contents('tests/unit/ThemeBasicTest.php', $sample_test);

echo "✅ Testing framework setup complete!\n";
echo "📋 Run tests with: vendor/bin/phpunit\n";
echo "🧪 Add more tests in the tests/ directory\n";
?>`
      };

      setDevConfig(config);
    } catch (error) {
      console.error('Config generation error:', error);
    } finally {
      setIsGenerating(false);
    }
  }, []);

  const copyToClipboard = useCallback(async (text: string, key: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedStates(prev => ({ ...prev, [key]: true }));
      setTimeout(() => {
        setCopiedStates(prev => ({ ...prev, [key]: false }));
      }, 2000);
    } catch (err) {
      console.error("Failed to copy text: ", err);
    }
  }, []);

  const downloadFile = useCallback((content: string, fileName: string) => {
    const blob = new Blob([content], { type: "text/plain" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = fileName;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  }, []);

  return (
    <Card className="w-full max-w-6xl mx-auto">
      <CardHeader>
        <CardTitle className="flex items-center space-x-2">
          <div className="w-8 h-8 bg-indigo-100 rounded-full flex items-center justify-center">
            <Code className="w-4 h-4 text-indigo-600" />
          </div>
          <span>Development Environment Guide</span>
          <Badge variant="secondary">DevOps Ready</Badge>
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="text-center">
          <Button 
            onClick={generateConfig}
            disabled={isGenerating}
            className="w-full"
          >
            {isGenerating ? "Generating Dev Environment..." : "Generate Development Environment Setup"}
          </Button>
        </div>

        {devConfig && (
          <div className="space-y-6">
            <div className="flex items-center space-x-2 text-green-600">
              <CheckCircle className="w-5 h-5" />
              <span className="font-medium">Development environment configuration generated successfully!</span>
            </div>

            <Tabs defaultValue="docker" className="w-full">
              <TabsList className="grid w-full grid-cols-5">
                <TabsTrigger value="docker">Docker</TabsTrigger>
                <TabsTrigger value="local">Local Setup</TabsTrigger>
                <TabsTrigger value="vscode">VS Code</TabsTrigger>
                <TabsTrigger value="git">Git Workflow</TabsTrigger>
                <TabsTrigger value="testing">Testing</TabsTrigger>
              </TabsList>

              <TabsContent value="docker" className="space-y-4">
                <div className="bg-gray-50 p-4 rounded-lg">
                  <div className="flex items-center justify-between mb-2">
                    <h4 className="font-medium">Docker Development Environment</h4>
                    <div className="flex space-x-2">
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => copyToClipboard(devConfig.dockerSetup, 'docker')}
                      >
                        {copiedStates.docker ? <CheckCircle className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                      </Button>
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => downloadFile(devConfig.dockerSetup, 'docker-compose.yml')}
                      >
                        <Download className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                  <pre className="text-sm bg-white p-3 rounded border overflow-x-auto max-h-96">
                    <code>{devConfig.dockerSetup}</code>
                  </pre>
                </div>
              </TabsContent>

              <TabsContent value="local" className="space-y-4">
                <div className="bg-gray-50 p-4 rounded-lg">
                  <div className="flex items-center justify-between mb-2">
                    <h4 className="font-medium">Local Development Setup</h4>
                    <div className="flex space-x-2">
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => copyToClipboard(devConfig.localSetup, 'local')}
                      >
                        {copiedStates.local ? <CheckCircle className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                      </Button>
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => downloadFile(devConfig.localSetup, 'local-setup.sh')}
                      >
                        <Download className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                  <pre className="text-sm bg-white p-3 rounded border overflow-x-auto max-h-96">
                    <code>{devConfig.localSetup}</code>
                  </pre>
                </div>
              </TabsContent>

              <TabsContent value="vscode" className="space-y-4">
                <div className="bg-gray-50 p-4 rounded-lg">
                  <div className="flex items-center justify-between mb-2">
                    <h4 className="font-medium">VS Code Configuration</h4>
                    <div className="flex space-x-2">
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => copyToClipboard(devConfig.vscodeConfig, 'vscode')}
                      >
                        {copiedStates.vscode ? <CheckCircle className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                      </Button>
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => downloadFile(devConfig.vscodeConfig, 'vscode-settings.json')}
                      >
                        <Download className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                  <pre className="text-sm bg-white p-3 rounded border overflow-x-auto max-h-96">
                    <code>{devConfig.vscodeConfig}</code>
                  </pre>
                </div>
              </TabsContent>

              <TabsContent value="git" className="space-y-4">
                <div className="bg-gray-50 p-4 rounded-lg">
                  <div className="flex items-center justify-between mb-2">
                    <h4 className="font-medium">Git Workflow Setup</h4>
                    <div className="flex space-x-2">
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => copyToClipboard(devConfig.gitWorkflow, 'git')}
                      >
                        {copiedStates.git ? <CheckCircle className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                      </Button>
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => downloadFile(devConfig.gitWorkflow, 'git-setup.sh')}
                      >
                        <Download className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                  <pre className="text-sm bg-white p-3 rounded border overflow-x-auto max-h-96">
                    <code>{devConfig.gitWorkflow}</code>
                  </pre>
                </div>
              </TabsContent>

              <TabsContent value="testing" className="space-y-4">
                <div className="bg-gray-50 p-4 rounded-lg">
                  <div className="flex items-center justify-between mb-2">
                    <h4 className="font-medium">Testing Framework Setup</h4>
                    <div className="flex space-x-2">
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => copyToClipboard(devConfig.testingSetup, 'testing')}
                      >
                        {copiedStates.testing ? <CheckCircle className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                      </Button>
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => downloadFile(devConfig.testingSetup, 'testing-setup.php')}
                      >
                        <Download className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                  <pre className="text-sm bg-white p-3 rounded border overflow-x-auto max-h-96">
                    <code>{devConfig.testingSetup}</code>
                  </pre>
                </div>
              </TabsContent>
            </Tabs>

            <div className="bg-indigo-50 p-4 rounded-lg border border-indigo-200">
              <div className="flex items-start space-x-3">
                <Terminal className="w-5 h-5 text-indigo-600 mt-0.5" />
                <div className="text-sm text-indigo-800">
                  <h4 className="font-medium mb-2">WordPress Development Environment for A Healthier You Counseling</h4>
                  <p className="mb-3">
                    This development environment is specifically configured for the WordPress transition of A Healthier You Counseling Center. 
                    It maintains all therapy practice requirements while providing enhanced development capabilities.
                  </p>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <h5 className="font-medium mb-1">Setup Steps:</h5>
                      <ol className="list-decimal list-inside space-y-1">
                        <li>Choose Docker or Local setup</li>
                        <li>Install WordPress development tools</li>
                        <li>Configure therapy practice theme</li>
                        <li>Set up testing frameworks</li>
                        <li>Deploy to staging environment</li>
                      </ol>
                    </div>
                    <div>
                      <h5 className="font-medium mb-1">WordPress Transition Goals:</h5>
                      <ul className="list-disc list-inside space-y-1">
                        <li>Preserve all Next.js functionality</li>
                        <li>Enhance content management</li>
                        <li>Maintain therapy practice branding</li>
                        <li>Ensure HIPAA compliance readiness</li>
                        <li>Optimize for Grand Blanc, MI SEO</li>
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
};

export default DevelopmentEnvironmentGuide;

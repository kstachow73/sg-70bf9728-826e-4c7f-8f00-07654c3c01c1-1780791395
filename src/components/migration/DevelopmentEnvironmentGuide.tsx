
import React, { useState, useCallback } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Download, Copy, CheckCircle, Code, Terminal } from "lucide-react";

interface DevEnvironmentConfig {
  dockerSetup: string;
  localSetup: string;
  vscodeConfig: string;
  gitWorkflow: string;
  testingSetup: string;
}

export default function DevelopmentEnvironmentGuide() {
  const [devConfig, setDevConfig] = useState<DevEnvironmentConfig | null>(null);
  const [isGenerating, setIsGenerating] = useState(false);
  const [copiedStates, setCopiedStates] = useState<{ [key: string]: boolean }>({});

  const generateDevEnvironmentConfig = useCallback((): DevEnvironmentConfig => {
    const dockerSetup = `# Docker Development Environment for WordPress
# docker-compose.yml

version: '3.8'

services:
  wordpress:
    image: wordpress:latest
    container_name: wp_dev
    restart: always
    ports:
      - "8080:80"
    environment:
      WORDPRESS_DB_HOST: db
      WORDPRESS_DB_USER: wordpress
      WORDPRESS_DB_PASSWORD: wordpress
      WORDPRESS_DB_NAME: wordpress
      WORDPRESS_DEBUG: 1
      WORDPRESS_CONFIG_EXTRA: |
        define('WP_DEBUG', true);
        define('WP_DEBUG_LOG', true);
        define('WP_DEBUG_DISPLAY', false);
        define('SCRIPT_DEBUG', true);
        define('SAVEQUERIES', true);
    volumes:
      - ./wp-content:/var/www/html/wp-content
      - ./uploads.ini:/usr/local/etc/php/conf.d/uploads.ini
    depends_on:
      - db
      - redis

  db:
    image: mysql:8.0
    container_name: wp_db
    restart: always
    environment:
      MYSQL_DATABASE: wordpress
      MYSQL_USER: wordpress
      MYSQL_PASSWORD: wordpress
      MYSQL_ROOT_PASSWORD: rootpassword
    volumes:
      - db_data:/var/lib/mysql
    ports:
      - "3306:3306"

  redis:
    image: redis:alpine
    container_name: wp_redis
    restart: always
    ports:
      - "6379:6379"

  phpmyadmin:
    image: phpmyadmin/phpmyadmin
    container_name: wp_phpmyadmin
    restart: always
    ports:
      - "8081:80"
    environment:
      PMA_HOST: db
      MYSQL_ROOT_PASSWORD: rootpassword

  mailhog:
    image: mailhog/mailhog
    container_name: wp_mailhog
    restart: always
    ports:
      - "1025:1025"
      - "8025:8025"

  node:
    image: node:18-alpine
    container_name: wp_node
    working_dir: /app
    volumes:
      - ./wp-content/themes/custom-theme:/app
    command: sh -c "npm install && npm run watch"
    ports:
      - "3000:3000"

volumes:
  db_data:

# uploads.ini
file_uploads = On
memory_limit = 256M
upload_max_filesize = 64M
post_max_size = 64M
max_execution_time = 300

# .env file
WORDPRESS_DB_HOST=db
WORDPRESS_DB_USER=wordpress
WORDPRESS_DB_PASSWORD=wordpress
WORDPRESS_DB_NAME=wordpress
WORDPRESS_TABLE_PREFIX=wp_

# Development commands
# docker-compose up -d
# docker-compose down
# docker-compose logs -f wordpress
# docker exec -it wp_dev bash`;

    const localSetup = `#!/bin/bash
# Local WordPress Development Setup Script

echo "🚀 Setting up WordPress development environment..."

# Install dependencies
echo "📦 Installing system dependencies..."
if [[ "$OSTYPE" == "darwin"* ]]; then
    # macOS
    brew install php mysql nginx composer
    brew services start mysql
    brew services start nginx
elif [[ "$OSTYPE" == "linux-gnu"* ]]; then
    # Ubuntu/Debian
    sudo apt update
    sudo apt install -y php8.1 php8.1-fpm php8.1-mysql php8.1-curl php8.1-gd php8.1-mbstring php8.1-xml php8.1-zip mysql-server nginx composer
    sudo systemctl start mysql
    sudo systemctl start nginx
fi

# Install WP-CLI
echo "⚡ Installing WP-CLI..."
curl -O https://raw.githubusercontent.com/wp-cli/wp-cli/v2.8.1/wp-cli.phar
chmod +x wp-cli.phar
sudo mv wp-cli.phar /usr/local/bin/wp

# Create project directory
echo "📁 Creating project structure..."
mkdir -p ~/wordpress-dev/{sites,tools,backups}
cd ~/wordpress-dev

# Create new WordPress site function
create_wp_site() {
    SITE_NAME=$1
    DB_NAME="${SITE_NAME}_dev"
    
    echo "🌐 Creating WordPress site: $SITE_NAME"
    
    # Create database
    mysql -u root -p -e "CREATE DATABASE IF NOT EXISTS $DB_NAME;"
    
    # Download WordPress
    mkdir -p sites/$SITE_NAME
    cd sites/$SITE_NAME
    wp core download
    
    # Create wp-config.php
    wp config create --dbname=$DB_NAME --dbuser=root --dbpass='' --dbhost=localhost
    
    # Install WordPress
    wp core install --url="http://localhost:8080/$SITE_NAME" --title="$SITE_NAME Dev" --admin_user=admin --admin_password=admin --admin_email=dev@example.com
    
    # Install development plugins
    wp plugin install query-monitor debug-bar log-deprecated-notices --activate
    
    echo "✅ WordPress site created: http://localhost:8080/$SITE_NAME"
    cd ../..
}

# Create development tools
echo "🔧 Setting up development tools..."

# Create theme development boilerplate
mkdir -p tools/theme-boilerplate
cat > tools/theme-boilerplate/package.json << EOF
{
  "name": "wordpress-theme-dev",
  "version": "1.0.0",
  "scripts": {
    "build": "webpack --mode=production",
    "dev": "webpack --mode=development --watch",
    "lint:css": "stylelint 'src/**/*.scss'",
    "lint:js": "eslint 'src/**/*.js'",
    "format": "prettier --write 'src/**/*.{js,scss}'"
  },
  "devDependencies": {
    "@babel/core": "^7.22.0",
    "@babel/preset-env": "^7.22.0",
    "babel-loader": "^9.1.0",
    "css-loader": "^6.8.0",
    "mini-css-extract-plugin": "^2.7.0",
    "sass": "^1.63.0",
    "sass-loader": "^13.3.0",
    "webpack": "^5.88.0",
    "webpack-cli": "^5.1.0"
  }
}
EOF

# Create webpack config
cat > tools/theme-boilerplate/webpack.config.js << EOF
const MiniCssExtractPlugin = require('mini-css-extract-plugin');
const path = require('path');

module.exports = {
  entry: {
    main: './src/js/main.js',
    admin: './src/js/admin.js'
  },
  output: {
    path: path.resolve(__dirname, 'dist'),
    filename: 'js/[name].js'
  },
  module: {
    rules: [
      {
        test: /\.js$/,
        exclude: /node_modules/,
        use: 'babel-loader'
      },
      {
        test: /\.scss$/,
        use: [
          MiniCssExtractPlugin.loader,
          'css-loader',
          'sass-loader'
        ]
      }
    ]
  },
  plugins: [
    new MiniCssExtractPlugin({
      filename: 'css/[name].css'
    })
  ]
};
EOF

echo "✅ Development environment setup complete!"
echo "📖 Usage: create_wp_site 'my-site-name'"`;

    const vscodeConfig = `{
  // .vscode/settings.json
  "php.validate.executablePath": "/usr/bin/php",
  "php.suggest.basic": false,
  "emmet.includeLanguages": {
    "php": "html"
  },
  "files.associations": {
    "*.php": "php"
  },
  "editor.formatOnSave": true,
  "editor.codeActionsOnSave": {
    "source.fixAll.eslint": true
  },
  "css.validate": false,
  "scss.validate": false,
  "stylelint.enable": true,
  "intelephense.files.exclude": [
    "**/node_modules/**",
    "**/vendor/**"
  ],
  "wordpress.path": "./wp-content"
}

// .vscode/extensions.json
{
  "recommendations": [
    "bmewburn.vscode-intelephense-client",
    "bradlc.vscode-tailwindcss",
    "esbenp.prettier-vscode",
    "dbaeumer.vscode-eslint",
    "stylelint.vscode-stylelint",
    "ms-vscode.vscode-json",
    "formulahendry.auto-rename-tag",
    "christian-kohler.path-intellisense",
    "wordpresstoolbox.wordpress-toolbox",
    "johnbillion.vscode-wordpress-hooks"
  ]
}

// .vscode/launch.json
{
  "version": "0.2.0",
  "configurations": [
    {
      "name": "Listen for Xdebug",
      "type": "php",
      "request": "launch",
      "port": 9003,
      "pathMappings": {
        "/var/www/html": "\${workspaceFolder}"
      }
    }
  ]
}

// .vscode/tasks.json
{
  "version": "2.0.0",
  "tasks": [
    {
      "label": "Build Theme",
      "type": "npm",
      "script": "build",
      "group": "build",
      "presentation": {
        "echo": true,
        "reveal": "always",
        "focus": false,
        "panel": "shared"
      }
    },
    {
      "label": "Watch Theme",
      "type": "npm",
      "script": "dev",
      "group": "build",
      "isBackground": true,
      "presentation": {
        "echo": true,
        "reveal": "always",
        "focus": false,
        "panel": "shared"
      }
    },
    {
      "label": "Lint PHP",
      "type": "shell",
      "command": "vendor/bin/phpcs",
      "args": ["--standard=WordPress", "wp-content/themes/"],
      "group": "test"
    }
  ]
}

// composer.json for PHP development
{
  "require-dev": {
    "squizlabs/php_codesniffer": "^3.7",
    "wp-coding-standards/wpcs": "^2.3",
    "phpcompatibility/phpcompatibility-wp": "^2.1",
    "dealerdirect/phpcodesniffer-composer-installer": "^0.7"
  },
  "scripts": {
    "post-install-cmd": [
      "vendor/bin/phpcs --config-set installed_paths vendor/wp-coding-standards/wpcs"
    ]
  }
}`;

    const gitWorkflow = `# Git Workflow for WordPress Development

# .gitignore
# WordPress core files
/wp-admin/
/wp-includes/
/wp-*.php
/xmlrpc.php
/readme.html
/license.txt

# WordPress config
wp-config.php
wp-config-local.php

# Uploads and cache
/wp-content/uploads/
/wp-content/cache/
/wp-content/upgrade/

# Plugins (manage via composer or manually track)
/wp-content/plugins/
!/wp-content/plugins/custom-plugin/

# Themes (except custom themes)
/wp-content/themes/twenty*/
!/wp-content/themes/custom-theme/

# Node modules and build files
node_modules/
npm-debug.log
.sass-cache/
dist/

# IDE and OS files
.vscode/
.idea/
.DS_Store
Thumbs.db

# Environment files
.env
.env.local

# Git Hooks Setup
#!/bin/bash
# setup-git-hooks.sh

echo "Setting up Git hooks for WordPress development..."

# Pre-commit hook
cat > .git/hooks/pre-commit << 'EOF'
#!/bin/bash

echo "Running pre-commit checks..."

# Check PHP syntax
echo "Checking PHP syntax..."
for file in $(git diff --cached --name-only --diff-filter=ACM | grep '\.php$'); do
    php -l "$file"
    if [ $? -ne 0 ]; then
        echo "PHP syntax error in $file"
        exit 1
    fi
done

# Run PHP CodeSniffer
if [ -f vendor/bin/phpcs ]; then
    echo "Running PHP CodeSniffer..."
    vendor/bin/phpcs --standard=WordPress --extensions=php $(git diff --cached --name-only --diff-filter=ACM | grep '\.php$' | tr '
' ' ')
    if [ $? -ne 0 ]; then
        echo "PHP CodeSniffer found issues"
        exit 1
    fi
fi

# Run ESLint
if [ -f node_modules/.bin/eslint ]; then
    echo "Running ESLint..."
    node_modules/.bin/eslint $(git diff --cached --name-only --diff-filter=ACM | grep '\.js$' | tr '
' ' ')
    if [ $? -ne 0 ]; then
        echo "ESLint found issues"
        exit 1
    fi
fi

echo "Pre-commit checks passed!"
EOF

chmod +x .git/hooks/pre-commit

# Branching Strategy
echo "
Git Branching Strategy:

main/master - Production ready code
develop - Integration branch for features
feature/* - Feature development branches
hotfix/* - Critical bug fixes
release/* - Release preparation

Workflow:
1. Create feature branch: git checkout -b feature/new-feature develop
2. Work on feature and commit changes
3. Push feature branch: git push origin feature/new-feature
4. Create pull request to develop
5. After review, merge to develop
6. For release: git checkout -b release/1.0.0 develop
7. Test and fix bugs in release branch
8. Merge release to main and develop
"

# Commit Message Template
cat > .gitmessage << 'EOF'
# Type: Brief description (50 chars max)
#
# Longer explanation if needed (wrap at 72 chars)
#
# Types:
# feat: New feature
# fix: Bug fix
# docs: Documentation changes
# style: Code style changes (formatting, etc)
# refactor: Code refactoring
# test: Adding or updating tests
# chore: Maintenance tasks
#
# Examples:
# feat: Add user authentication system
# fix: Resolve mobile navigation bug
# docs: Update installation instructions
EOF

git config commit.template .gitmessage

echo "Git workflow setup complete!"`;

    const testingSetup = `<?php
// PHPUnit Testing Setup for WordPress

// phpunit.xml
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
        <testsuite name="plugin">
            <directory prefix="test-" suffix=".php">./tests/</directory>
        </testsuite>
    </testsuites>
</phpunit>

// tests/bootstrap.php
<?php
$_tests_dir = getenv( 'WP_TESTS_DIR' );

if ( ! $_tests_dir ) {
    $_tests_dir = rtrim( sys_get_temp_dir(), '/\\' ) . '/wordpress-tests-lib';
}

if ( ! file_exists( $_tests_dir . '/includes/functions.php' ) ) {
    echo "Could not find $_tests_dir/includes/functions.php, have you run bin/install-wp-tests.sh ?" . PHP_EOL;
    exit( 1 );
}

// Give access to tests_add_filter() function.
require_once $_tests_dir . '/includes/functions.php';

function _manually_load_plugin() {
    require dirname( dirname( __FILE__ ) ) . '/wp-content/themes/custom-theme/functions.php';
}
tests_add_filter( 'muplugins_loaded', '_manually_load_plugin' );

// Start up the WP testing environment.
require $_tests_dir . '/includes/bootstrap.php';

// Example Test Class
// tests/test-theme-functions.php
<?php

class ThemeFunctionsTest extends WP_UnitTestCase {

    public function test_theme_setup() {
        // Test that theme supports are registered
        $this->assertTrue( current_theme_supports( 'post-thumbnails' ) );
        $this->assertTrue( current_theme_supports( 'title-tag' ) );
    }

    public function test_enqueue_scripts() {
        // Test that scripts are enqueued
        do_action( 'wp_enqueue_scripts' );
        $this->assertTrue( wp_script_is( 'theme-main', 'enqueued' ) );
    }

    public function test_custom_post_type() {
        // Test custom post type registration
        $this->assertTrue( post_type_exists( 'custom_post_type' ) );
    }
}

// JavaScript Testing with Jest
// package.json (testing section)
{
  "scripts": {
    "test": "jest",
    "test:watch": "jest --watch",
    "test:coverage": "jest --coverage"
  },
  "devDependencies": {
    "jest": "^29.5.0",
    "@testing-library/jest-dom": "^5.16.0",
    "jest-environment-jsdom": "^29.5.0"
  },
  "jest": {
    "testEnvironment": "jsdom",
    "setupFilesAfterEnv": ["<rootDir>/tests/setup.js"]
  }
}

// tests/setup.js
import '@testing-library/jest-dom';

// Example JavaScript test
// tests/main.test.js
describe('Theme JavaScript', () => {
  test('should initialize properly', () => {
    // Mock DOM elements
    document.body.innerHTML = '<div id="app"></div>';
    
    // Test your theme's JavaScript
    expect(document.getElementById('app')).toBeInTheDocument();
  });
});

// Cypress E2E Testing
// cypress.config.js
const { defineConfig } = require('cypress');

module.exports = defineConfig({
  e2e: {
    baseUrl: 'http://localhost:8080',
    supportFile: 'cypress/support/e2e.js',
    specPattern: 'cypress/e2e/**/*.cy.{js,jsx,ts,tsx}'
  }
});

// cypress/e2e/homepage.cy.js
describe('Homepage', () => {
  it('should load successfully', () => {
    cy.visit('/');
    cy.contains('Welcome');
    cy.get('header').should('be.visible');
    cy.get('footer').should('be.visible');
  });

  it('should navigate to about page', () => {
    cy.visit('/');
    cy.get('a[href="/about"]').click();
    cy.url().should('include', '/about');
  });
});

// Testing Commands
echo "
Testing Commands:

PHP Unit Tests:
vendor/bin/phpunit

JavaScript Tests:
npm test
npm run test:watch
npm run test:coverage

E2E Tests:
npx cypress open
npx cypress run

Code Quality:
vendor/bin/phpcs --standard=WordPress wp-content/themes/
npm run lint:js
npm run lint:css
"`;

    return {
      dockerSetup,
      localSetup,
      vscodeConfig,
      gitWorkflow,
      testingSetup
    };
  }, []);

  const generateConfig = useCallback(async () => {
    setIsGenerating(true);
    
    try {
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      const config = generateDevEnvironmentConfig();
      setDevConfig(config);
    } catch (error) {
      console.error('Config generation error:', error);
    } finally {
      setIsGenerating(false);
    }
  }, [generateDevEnvironmentConfig]);

  const copyToClipboard = useCallback(async (text: string, key: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedStates(prev => ({ ...prev, [key]: true }));
      setTimeout(() => {
        setCopiedStates(prev => ({ ...prev, [key]: false }));
      }, 2000);
    } catch (error) {
      console.error('Failed to copy:', error);
    }
  }, []);

  const downloadFile = useCallback((content: string, filename: string) => {
    const blob = new Blob([content], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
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
}

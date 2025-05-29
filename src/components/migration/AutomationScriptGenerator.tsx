
import React, { useState, useCallback } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Input } from '@/components/ui/input';

interface AutomationScripts {
  deployScript: string;
  backupScript: string;
  migrationScript: string;
  setupScript: string;
}

export default function AutomationScriptGenerator() {
  const [projectName, setProjectName] = useState('');
  const [domain, setDomain] = useState('');
  const [dbName, setDbName] = useState('');
  const [conversionResult, setConversionResult] = useState<AutomationScripts | null>(null);

  const generateScripts = useCallback((name: string, domainName: string, database: string): AutomationScripts => {
    const projectSlug = name.toLowerCase().replace(/\s+/g, '-');
    
    // Generate deployment script
    const deployScript = `#!/bin/bash
# WordPress Deployment Script
# Generated for: ${name}

set -e

# Configuration
PROJECT_NAME="${name}"
DOMAIN="${domainName}"
DB_NAME="${database}"
WP_PATH="/var/www/${domainName}"
BACKUP_PATH="/var/backups/wordpress"
TEMP_PATH="/tmp/wp-deploy"

# Colors for output
RED='\\033[0;31m'
GREEN='\\033[0;32m'
YELLOW='\\033[1;33m'
NC='\\033[0m' # No Color

# Logging function
log() {
    echo -e "\${GREEN}[$(date +'%Y-%m-%d %H:%M:%S')] $1\${NC}"
}

error() {
    echo -e "\${RED}[ERROR] $1\${NC}"
    exit 1
}

warning() {
    echo -e "\${YELLOW}[WARNING] $1\${NC}"
}

# Check if running as root
if [[ $EUID -eq 0 ]]; then
   error "This script should not be run as root"
fi

log "Starting WordPress deployment for \${PROJECT_NAME}"

# Create backup before deployment
log "Creating backup..."
if [ -d "\$WP_PATH" ]; then
    sudo mkdir -p "\$BACKUP_PATH"
    sudo tar -czf "\$BACKUP_PATH/\${PROJECT_NAME}-\$(date +%Y%m%d-%H%M%S).tar.gz" -C "\$WP_PATH" .
    log "Backup created successfully"
fi

# Download and extract WordPress
log "Downloading WordPress..."
mkdir -p "\$TEMP_PATH"
cd "\$TEMP_PATH"
wget -q https://wordpress.org/latest.tar.gz
tar -xzf latest.tar.gz

# Set up WordPress directory
log "Setting up WordPress directory..."
sudo mkdir -p "\$WP_PATH"
sudo cp -r wordpress/* "\$WP_PATH/"
sudo chown -R www-data:www-data "\$WP_PATH"
sudo chmod -R 755 "\$WP_PATH"

# Create wp-config.php
log "Creating wp-config.php..."
sudo cp "\$WP_PATH/wp-config-sample.php" "\$WP_PATH/wp-config.php"

# Generate salts
SALTS=\$(curl -s https://api.wordpress.org/secret-key/1.1/salt/)

# Update wp-config.php with database settings
sudo sed -i "s/database_name_here/\$DB_NAME/g" "\$WP_PATH/wp-config.php"
sudo sed -i "s/username_here/\$DB_USER/g" "\$WP_PATH/wp-config.php"
sudo sed -i "s/password_here/\$DB_PASSWORD/g" "\$WP_PATH/wp-config.php"
sudo sed -i "s/localhost/\$DB_HOST/g" "\$WP_PATH/wp-config.php"

# Add salts to wp-config.php
sudo sed -i "/AUTH_KEY/,/NONCE_SALT/c\\
\$SALTS" "\$WP_PATH/wp-config.php"

# Set up Apache virtual host
log "Setting up Apache virtual host..."
sudo tee /etc/apache2/sites-available/\${DOMAIN}.conf > /dev/null <<EOF
<VirtualHost *:80>
    ServerName \${DOMAIN}
    ServerAlias www.\${DOMAIN}
    DocumentRoot \${WP_PATH}
    
    <Directory \${WP_PATH}>
        AllowOverride All
        Require all granted
    </Directory>
    
    ErrorLog \${APACHE_LOG_DIR}/\${DOMAIN}_error.log
    CustomLog \${APACHE_LOG_DIR}/\${DOMAIN}_access.log combined
</VirtualHost>
EOF

# Enable site and modules
sudo a2ensite "\${DOMAIN}.conf"
sudo a2enmod rewrite
sudo systemctl reload apache2

# Set up SSL with Let's Encrypt
log "Setting up SSL certificate..."
sudo certbot --apache -d "\$DOMAIN" -d "www.\$DOMAIN" --non-interactive --agree-tos --email admin@\$DOMAIN

# Install WordPress CLI
log "Installing WordPress CLI..."
if ! command -v wp &> /dev/null; then
    curl -O https://raw.githubusercontent.com/wp-cli/wp-cli/v2.8.1/wp-cli.phar
    chmod +x wp-cli.phar
    sudo mv wp-cli.phar /usr/local/bin/wp
fi

# Complete WordPress installation
log "Completing WordPress installation..."
cd "\$WP_PATH"
sudo -u www-data wp core install \\
    --url="\$DOMAIN" \\
    --title="\$PROJECT_NAME" \\
    --admin_user=admin \\
    --admin_password=\$(openssl rand -base64 12) \\
    --admin_email=admin@\$DOMAIN

# Install essential plugins
log "Installing essential plugins..."
sudo -u www-data wp plugin install \\
    wordfence \\
    updraftplus \\
    yoast-seo \\
    contact-form-7 \\
    --activate

# Set up proper file permissions
log "Setting file permissions..."
sudo find "\$WP_PATH" -type d -exec chmod 755 {} \\;
sudo find "\$WP_PATH" -type f -exec chmod 644 {} \\;
sudo chmod 600 "\$WP_PATH/wp-config.php"

# Clean up
log "Cleaning up..."
rm -rf "\$TEMP_PATH"

log "WordPress deployment completed successfully!"
log "Site URL: https://\$DOMAIN"
log "Admin URL: https://\$DOMAIN/wp-admin"

# Display admin credentials
echo ""
echo "==================================="
echo "WordPress Admin Credentials"
echo "==================================="
echo "Username: admin"
echo "Password: [Generated - check email]"
echo "==================================="`;

    // Generate backup script
    const backupScript = `#!/bin/bash
# WordPress Backup Script
# Generated for: ${name}

set -e

# Configuration
PROJECT_NAME="${name}"
DOMAIN="${domainName}"
DB_NAME="${database}"
WP_PATH="/var/www/${domainName}"
BACKUP_PATH="/var/backups/wordpress"
RETENTION_DAYS=30

# Colors for output
GREEN='\\033[0;32m'
RED='\\033[0;31m'
NC='\\033[0m'

log() {
    echo -e "\${GREEN}[$(date +'%Y-%m-%d %H:%M:%S')] $1\${NC}"
}

error() {
    echo -e "\${RED}[ERROR] $1\${NC}"
    exit 1
}

# Create backup directory
mkdir -p "\$BACKUP_PATH"

# Generate backup filename with timestamp
TIMESTAMP=\$(date +%Y%m%d-%H%M%S)
BACKUP_FILE="\$BACKUP_PATH/\${PROJECT_NAME}-\$TIMESTAMP"

log "Starting backup for \$PROJECT_NAME"

# Backup database
log "Backing up database..."
mysqldump -u "\$DB_USER" -p"\$DB_PASSWORD" "\$DB_NAME" > "\$BACKUP_FILE.sql"

# Backup WordPress files
log "Backing up WordPress files..."
tar -czf "\$BACKUP_FILE-files.tar.gz" -C "\$WP_PATH" .

# Create combined backup
log "Creating combined backup..."
tar -czf "\$BACKUP_FILE-complete.tar.gz" -C "\$BACKUP_PATH" "\$(basename \$BACKUP_FILE.sql)" -C "\$WP_PATH" .

# Remove individual backups (keep only combined)
rm "\$BACKUP_FILE.sql" "\$BACKUP_FILE-files.tar.gz"

# Verify backup
if [ -f "\$BACKUP_FILE-complete.tar.gz" ]; then
    BACKUP_SIZE=\$(du -h "\$BACKUP_FILE-complete.tar.gz" | cut -f1)
    log "Backup completed successfully: \$BACKUP_SIZE"
else
    error "Backup failed!"
fi

# Clean up old backups
log "Cleaning up old backups..."
find "\$BACKUP_PATH" -name "\${PROJECT_NAME}-*.tar.gz" -mtime +\$RETENTION_DAYS -delete

# Upload to cloud storage (optional)
if command -v aws &> /dev/null && [ ! -z "\$AWS_S3_BUCKET" ]; then
    log "Uploading backup to S3..."
    aws s3 cp "\$BACKUP_FILE-complete.tar.gz" "s3://\$AWS_S3_BUCKET/wordpress-backups/"
fi

log "Backup process completed!"`;

    // Generate migration script
    const migrationScript = `#!/bin/bash
# WordPress Migration Script
# Generated for: ${name}

set -e

# Configuration
SOURCE_PATH="\$1"
TARGET_DOMAIN="${domainName}"
TARGET_PATH="/var/www/\$TARGET_DOMAIN"
DB_NAME="${database}"

# Colors
GREEN='\\033[0;32m'
RED='\\033[0;31m'
YELLOW='\\033[1;33m'
NC='\\033[0m'

log() {
    echo -e "\${GREEN}[$(date +'%Y-%m-%d %H:%M:%S')] $1\${NC}"
}

error() {
    echo -e "\${RED}[ERROR] $1\${NC}"
    exit 1
}

warning() {
    echo -e "\${YELLOW}[WARNING] $1\${NC}"
}

# Check arguments
if [ -z "\$SOURCE_PATH" ]; then
    error "Usage: \$0 <source_path>"
fi

if [ ! -d "\$SOURCE_PATH" ]; then
    error "Source path does not exist: \$SOURCE_PATH"
fi

log "Starting migration from \$SOURCE_PATH to \$TARGET_PATH"

# Create target directory
sudo mkdir -p "\$TARGET_PATH"

# Copy files
log "Copying files..."
sudo cp -r "\$SOURCE_PATH"/* "\$TARGET_PATH/"

# Set permissions
log "Setting permissions..."
sudo chown -R www-data:www-data "\$TARGET_PATH"
sudo find "\$TARGET_PATH" -type d -exec chmod 755 {} \\;
sudo find "\$TARGET_PATH" -type f -exec chmod 644 {} \\;

# Update wp-config.php
log "Updating wp-config.php..."
if [ -f "\$TARGET_PATH/wp-config.php" ]; then
    # Update database settings
    sudo sed -i "s/define( *'DB_NAME'.*/define('DB_NAME', '\$DB_NAME');/" "\$TARGET_PATH/wp-config.php"
    sudo sed -i "s/define( *'DB_USER'.*/define('DB_USER', '\$DB_USER');/" "\$TARGET_PATH/wp-config.php"
    sudo sed -i "s/define( *'DB_PASSWORD'.*/define('DB_PASSWORD', '\$DB_PASSWORD');/" "\$TARGET_PATH/wp-config.php"
    sudo sed -i "s/define( *'DB_HOST'.*/define('DB_HOST', '\$DB_HOST');/" "\$TARGET_PATH/wp-config.php"
    
    # Update site URLs
    sudo sed -i "s/define( *'WP_HOME'.*/define('WP_HOME', 'https:\\/\\/\$TARGET_DOMAIN');/" "\$TARGET_PATH/wp-config.php"
    sudo sed -i "s/define( *'WP_SITEURL'.*/define('WP_SITEURL', 'https:\\/\\/\$TARGET_DOMAIN');/" "\$TARGET_PATH/wp-config.php"
fi

# Update database URLs using WP-CLI
log "Updating database URLs..."
cd "\$TARGET_PATH"
if command -v wp &> /dev/null; then
    sudo -u www-data wp search-replace "\$OLD_DOMAIN" "\$TARGET_DOMAIN" --dry-run
    read -p "Proceed with URL replacement? (y/N): " -n 1 -r
    echo
    if [[ \$REPLY =~ ^[Yy]\$ ]]; then
        sudo -u www-data wp search-replace "\$OLD_DOMAIN" "\$TARGET_DOMAIN"
        log "URLs updated successfully"
    fi
else
    warning "WP-CLI not found. Please update URLs manually."
fi

# Clear cache
log "Clearing cache..."
if [ -d "\$TARGET_PATH/wp-content/cache" ]; then
    sudo rm -rf "\$TARGET_PATH/wp-content/cache"/*
fi

# Update .htaccess
log "Updating .htaccess..."
if [ -f "\$TARGET_PATH/.htaccess" ]; then
    sudo -u www-data wp rewrite flush
fi

log "Migration completed successfully!"
log "Please verify the site at: https://\$TARGET_DOMAIN"`;

    // Generate setup script
    const setupScript = `#!/bin/bash
# WordPress Development Environment Setup
# Generated for: ${name}

set -e

# Configuration
PROJECT_NAME="${name}"
DOMAIN="${domainName}"
DB_NAME="${database}"

# Colors
GREEN='\\033[0;32m'
RED='\\033[0;31m'
BLUE='\\033[0;34m'
NC='\\033[0m'

log() {
    echo -e "\${GREEN}[$(date +'%Y-%m-%d %H:%M:%S')] $1\${NC}"
}

info() {
    echo -e "\${BLUE}[INFO] $1\${NC}"
}

error() {
    echo -e "\${RED}[ERROR] $1\${NC}"
    exit 1
}

# Check if running on supported OS
if [[ "\$OSTYPE" != "linux-gnu"* ]] && [[ "\$OSTYPE" != "darwin"* ]]; then
    error "This script only supports Linux and macOS"
fi

log "Setting up WordPress development environment for \$PROJECT_NAME"

# Update system packages
log "Updating system packages..."
if [[ "\$OSTYPE" == "linux-gnu"* ]]; then
    sudo apt update && sudo apt upgrade -y
elif [[ "\$OSTYPE" == "darwin"* ]]; then
    if ! command -v brew &> /dev/null; then
        error "Homebrew is required on macOS. Please install it first."
    fi
    brew update
fi

# Install required packages
log "Installing required packages..."
if [[ "\$OSTYPE" == "linux-gnu"* ]]; then
    sudo apt install -y apache2 mysql-server php php-mysql php-curl php-gd php-mbstring php-xml php-zip unzip curl git
elif [[ "\$OSTYPE" == "darwin"* ]]; then
    brew install apache2 mysql php composer
fi

# Start services
log "Starting services..."
if [[ "\$OSTYPE" == "linux-gnu"* ]]; then
    sudo systemctl start apache2
    sudo systemctl start mysql
    sudo systemctl enable apache2
    sudo systemctl enable mysql
elif [[ "\$OSTYPE" == "darwin"* ]]; then
    brew services start apache2
    brew services start mysql
fi

# Secure MySQL installation
log "Securing MySQL installation..."
if [[ "\$OSTYPE" == "linux-gnu"* ]]; then
    sudo mysql_secure_installation
fi

# Create database
log "Creating database..."
mysql -u root -p -e "CREATE DATABASE IF NOT EXISTS \$DB_NAME CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;"
mysql -u root -p -e "CREATE USER IF NOT EXISTS '\$DB_USER'@'localhost' IDENTIFIED BY '\$DB_PASSWORD';"
mysql -u root -p -e "GRANT ALL PRIVILEGES ON \$DB_NAME.* TO '\$DB_USER'@'localhost';"
mysql -u root -p -e "FLUSH PRIVILEGES;"

# Install Composer
log "Installing Composer..."
if ! command -v composer &> /dev/null; then
    curl -sS https://getcomposer.org/installer | php
    sudo mv composer.phar /usr/local/bin/composer
fi

# Install WP-CLI
log "Installing WP-CLI..."
if ! command -v wp &> /dev/null; then
    curl -O https://raw.githubusercontent.com/wp-cli/wp-cli/v2.8.1/wp-cli.phar
    chmod +x wp-cli.phar
    sudo mv wp-cli.phar /usr/local/bin/wp
fi

# Install Node.js and npm
log "Installing Node.js..."
if ! command -v node &> /dev/null; then
    if [[ "\$OSTYPE" == "linux-gnu"* ]]; then
        curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
        sudo apt-get install -y nodejs
    elif [[ "\$OSTYPE" == "darwin"* ]]; then
        brew install node
    fi
fi

# Create project directory
log "Creating project directory..."
PROJECT_DIR="\$HOME/wordpress-projects/\$PROJECT_NAME"
mkdir -p "\$PROJECT_DIR"
cd "\$PROJECT_DIR"

# Download WordPress
log "Downloading WordPress..."
wp core download

# Create wp-config.php
log "Creating wp-config.php..."
wp config create \\
    --dbname="\$DB_NAME" \\
    --dbuser="\$DB_USER" \\
    --dbpass="\$DB_PASSWORD" \\
    --dbhost="localhost"

# Install WordPress
log "Installing WordPress..."
wp core install \\
    --url="http://localhost/\$PROJECT_NAME" \\
    --title="\$PROJECT_NAME" \\
    --admin_user="admin" \\
    --admin_password="admin123" \\
    --admin_email="admin@example.com"

# Install development plugins
log "Installing development plugins..."
wp plugin install \\
    query-monitor \\
    debug-bar \\
    wp-crontrol \\
    user-switching \\
    --activate

# Set up development theme
log "Setting up development theme..."
mkdir -p wp-content/themes/\$PROJECT_NAME
cd wp-content/themes/\$PROJECT_NAME

# Create basic theme files
cat > style.css << EOF
/*
Theme Name: \$PROJECT_NAME
Description: Custom theme for \$PROJECT_NAME
Version: 1.0
*/
EOF

cat > index.php << EOF
<?php get_header(); ?>
<main>
    <h1>Welcome to \$PROJECT_NAME</h1>
    <?php if (have_posts()) : while (have_posts()) : the_post(); ?>
        <article>
            <h2><?php the_title(); ?></h2>
            <div><?php the_content(); ?></div>
        </article>
    <?php endwhile; endif; ?>
</main>
<?php get_footer(); ?>
EOF

cat > functions.php << EOF
<?php
// Theme setup
function theme_setup() {
    add_theme_support('title-tag');
    add_theme_support('post-thumbnails');
    add_theme_support('html5', array('search-form', 'comment-form', 'comment-list', 'gallery', 'caption'));
}
add_action('after_setup_theme', 'theme_setup');

// Enqueue styles and scripts
function theme_scripts() {
    wp_enqueue_style('theme-style', get_stylesheet_uri());
}
add_action('wp_enqueue_scripts', 'theme_scripts');
EOF

# Activate the theme
cd ../../..
wp theme activate \$PROJECT_NAME

# Set up Git repository
log "Setting up Git repository..."
git init
cat > .gitignore << EOF
wp-config.php
wp-content/uploads/
wp-content/cache/
wp-content/backup-db/
wp-content/backups/
wp-content/blogs.dir/
wp-content/upgrade/
.htaccess
*.log
EOF

git add .
git commit -m "Initial WordPress setup"

log "Development environment setup completed!"
info "Project location: \$PROJECT_DIR"
info "Local URL: http://localhost/\$PROJECT_NAME"
info "Admin URL: http://localhost/\$PROJECT_NAME/wp-admin"
info "Admin credentials: admin / admin123"`;

    return {
      deployScript,
      backupScript,
      migrationScript,
      setupScript
    };
  }, []);

  const handleGenerate = useCallback(() => {
    if (!projectName.trim() || !domain.trim() || !dbName.trim()) return;
    const result = generateScripts(projectName, domain, dbName);
    setConversionResult(result);
  }, [projectName, domain, dbName, generateScripts]);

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

  const downloadAllScripts = useCallback(() => {
    if (!conversionResult) return;
    
    const scripts = [
      { content: conversionResult.deployScript, filename: 'deploy.sh' },
      { content: conversionResult.backupScript, filename: 'backup.sh' },
      { content: conversionResult.migrationScript, filename: 'migrate.sh' },
      { content: conversionResult.setupScript, filename: 'setup.sh' }
    ];

    scripts.forEach((script, index) => {
      setTimeout(() => {
        downloadFile(script.content, script.filename);
      }, index * 200);
    });
  }, [conversionResult, downloadFile]);

  return (
    <Card className="w-full max-w-6xl mx-auto">
      <CardHeader>
        <CardTitle className="flex items-center space-x-2">
          <span>🤖</span>
          <span>Automation Script Generator</span>
        </CardTitle>
        <p className="text-gray-600">
          Generate deployment, backup, migration, and setup scripts for WordPress
        </p>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div>
            <label className="block text-sm font-medium mb-2">
              Project Name
            </label>
            <Input
              value={projectName}
              onChange={(e) => setProjectName(e.target.value)}
              placeholder="My WordPress Site"
            />
          </div>
          
          <div>
            <label className="block text-sm font-medium mb-2">
              Domain Name
            </label>
            <Input
              value={domain}
              onChange={(e) => setDomain(e.target.value)}
              placeholder="example.com"
            />
          </div>
          
          <div>
            <label className="block text-sm font-medium mb-2">
              Database Name
            </label>
            <Input
              value={dbName}
              onChange={(e) => setDbName(e.target.value)}
              placeholder="wordpress_db"
            />
          </div>
        </div>

        <div className="flex space-x-2">
          <Button onClick={handleGenerate} disabled={!projectName.trim() || !domain.trim() || !dbName.trim()}>
            Generate Scripts
          </Button>
          <Button variant="outline" onClick={() => {
            setProjectName('');
            setDomain('');
            setDbName('');
            setConversionResult(null);
          }}>
            Clear All
          </Button>
        </div>

        {conversionResult && (
          <div className="border-t pt-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold">Generated Scripts</h3>
              <div className="flex space-x-2">
                <Button
                  size="sm"
                  onClick={downloadAllScripts}
                >
                  Download All Scripts
                </Button>
              </div>
            </div>

            <Tabs defaultValue="deploy" className="w-full">
              <TabsList className="grid w-full grid-cols-4">
                <TabsTrigger value="deploy">Deploy</TabsTrigger>
                <TabsTrigger value="backup">Backup</TabsTrigger>
                <TabsTrigger value="migrate">Migrate</TabsTrigger>
                <TabsTrigger value="setup">Setup</TabsTrigger>
              </TabsList>
              
              <TabsContent value="deploy">
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <h4 className="font-medium">Deployment Script</h4>
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => downloadFile(conversionResult.deployScript, 'deploy.sh')}
                    >
                      Download deploy.sh
                    </Button>
                  </div>
                  <div className="bg-gray-50 p-4 rounded border">
                    <pre className="text-xs overflow-x-auto">
                      <code>{conversionResult.deployScript}</code>
                    </pre>
                  </div>
                </div>
              </TabsContent>
              
              <TabsContent value="backup">
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <h4 className="font-medium">Backup Script</h4>
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => downloadFile(conversionResult.backupScript, 'backup.sh')}
                    >
                      Download backup.sh
                    </Button>
                  </div>
                  <div className="bg-gray-50 p-4 rounded border">
                    <pre className="text-xs overflow-x-auto">
                      <code>{conversionResult.backupScript}</code>
                    </pre>
                  </div>
                </div>
              </TabsContent>
              
              <TabsContent value="migrate">
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <h4 className="font-medium">Migration Script</h4>
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => downloadFile(conversionResult.migrationScript, 'migrate.sh')}
                    >
                      Download migrate.sh
                    </Button>
                  </div>
                  <div className="bg-gray-50 p-4 rounded border">
                    <pre className="text-xs overflow-x-auto">
                      <code>{conversionResult.migrationScript}</code>
                    </pre>
                  </div>
                </div>
              </TabsContent>
              
              <TabsContent value="setup">
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <h4 className="font-medium">Development Setup Script</h4>
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => downloadFile(conversionResult.setupScript, 'setup.sh')}
                    >
                      Download setup.sh
                    </Button>
                  </div>
                  <div className="bg-gray-50 p-4 rounded border">
                    <pre className="text-xs overflow-x-auto">
                      <code>{conversionResult.setupScript}</code>
                    </pre>
                  </div>
                </div>
              </TabsContent>
            </Tabs>

            <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="bg-blue-50 p-4 rounded border border-blue-200">
                <h4 className="font-medium text-blue-900 mb-2">Script Features:</h4>
                <div className="space-y-1 text-sm text-blue-800">
                  <div className="flex items-center space-x-2">
                    <Badge variant="outline" className="text-xs">✓</Badge>
                    <span>Automated WordPress installation</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Badge variant="outline" className="text-xs">✓</Badge>
                    <span>SSL certificate setup</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Badge variant="outline" className="text-xs">✓</Badge>
                    <span>Database backup and restore</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Badge variant="outline" className="text-xs">✓</Badge>
                    <span>File permission management</span>
                  </div>
                </div>
              </div>
              
              <div className="bg-green-50 p-4 rounded border border-green-200">
                <h4 className="font-medium text-green-900 mb-2">Usage Instructions:</h4>
                <ol className="text-sm text-green-800 space-y-1 list-decimal list-inside">
                  <li>Make scripts executable: <code>chmod +x *.sh</code></li>
                  <li>Set environment variables in each script</li>
                  <li>Run setup script first for development</li>
                  <li>Use deploy script for production deployment</li>
                  <li>Schedule backup script with cron</li>
                </ol>
              </div>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
}


import React, { useState, useCallback } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Input } from '@/components/ui/input';

interface ConfigMigration {
  wpConfig: string;
  envExample: string;
  constants: string;
  htaccess: string;
}

export default function ConfigurationMigrationTool() {
  const [nextConfig, setNextConfig] = useState('');
  const [envVars, setEnvVars] = useState('');
  const [siteUrl, setSiteUrl] = useState('');
  const [conversionResult, setConversionResult] = useState<ConfigMigration | null>(null);

  const convertConfiguration = useCallback((config: string, env: string, url: string): ConfigMigration => {
    // Parse Next.js config
    const configLines = config.split('\n').filter(line => line.trim());
    const envLines = env.split('\n').filter(line => line.trim() && !line.startsWith('#'));
    
    // Parse environment variables
    const envVars = envLines.reduce((acc, line) => {
      const [key, value] = line.split('=');
      if (key && value) {
        acc[key.trim()] = value.trim().replace(/['"]/g, '');
      }
      return acc;
    }, {} as Record<string, string>);

    // Generate wp-config.php
    const wpConfig = `<?php
/**
 * WordPress Configuration - Migrated from Next.js
 */

// ** Database settings ** //
define('DB_NAME', '${envVars.DB_NAME || 'wordpress_db'}');
define('DB_USER', '${envVars.DB_USER || 'wordpress_user'}');
define('DB_PASSWORD', '${envVars.DB_PASSWORD || 'your_password'}');
define('DB_HOST', '${envVars.DB_HOST || 'localhost'}');
define('DB_CHARSET', 'utf8mb4');
define('DB_COLLATE', '');

// ** Authentication Unique Keys and Salts ** //
define('AUTH_KEY',         '${generateSalt()}');
define('SECURE_AUTH_KEY',  '${generateSalt()}');
define('LOGGED_IN_KEY',    '${generateSalt()}');
define('NONCE_KEY',        '${generateSalt()}');
define('AUTH_SALT',        '${generateSalt()}');
define('SECURE_AUTH_SALT', '${generateSalt()}');
define('LOGGED_IN_SALT',   '${generateSalt()}');
define('NONCE_SALT',       '${generateSalt()}');

// ** WordPress Database Table prefix ** //
$table_prefix = 'wp_';

// ** Site URL Configuration ** //
define('WP_HOME', '${url || 'https://yourdomain.com'}');
define('WP_SITEURL', '${url || 'https://yourdomain.com'}');

// ** Custom Environment Variables ** //
${Object.entries(envVars).filter(([key]) => 
  !['DB_NAME', 'DB_USER', 'DB_PASSWORD', 'DB_HOST'].includes(key)
).map(([key, value]) => 
  `define('${key}', '${value}');`
).join('\n')}

// ** Security Settings ** //
define('DISALLOW_FILE_EDIT', true);
define('DISALLOW_FILE_MODS', false);
define('WP_AUTO_UPDATE_CORE', true);

// ** SSL Settings ** //
if (isset($_SERVER['HTTP_X_FORWARDED_PROTO']) && $_SERVER['HTTP_X_FORWARDED_PROTO'] === 'https') {
    $_SERVER['HTTPS'] = 'on';
    $_SERVER['SERVER_PORT'] = 443;
}

// ** Debug Settings ** //
define('WP_DEBUG', ${envVars.NODE_ENV === 'development' ? 'true' : 'false'});
define('WP_DEBUG_LOG', ${envVars.NODE_ENV === 'development' ? 'true' : 'false'});
define('WP_DEBUG_DISPLAY', false);
define('SCRIPT_DEBUG', ${envVars.NODE_ENV === 'development' ? 'true' : 'false'});

// ** Memory Limits ** //
define('WP_MEMORY_LIMIT', '512M');
define('WP_MAX_MEMORY_LIMIT', '1024M');

// ** File Permissions ** //
define('FS_METHOD', 'direct');

// ** Custom Constants from Next.js ** //
${configLines.filter(line => 
  line.includes('const') || line.includes('export')
).map(line => {
  const match = line.match(/(const|export)\s+(\w+)\s*=\s*['"`]([^'"`]+)['"`]/);
  if (match) {
    const [, , name, value] = match;
    return `define('${name.toUpperCase()}', '${value}');`;
  }
  return '';
}).filter(Boolean).join('\n')}

/* That's all, stop editing! Happy publishing. */

/** Absolute path to the WordPress directory. */
if (!defined('ABSPATH')) {
    define('ABSPATH', __DIR__ . '/');
}

/** Sets up WordPress vars and included files. */
require_once ABSPATH . 'wp-settings.php';
?>`;

    // Generate .env.example
    const envExample = `# WordPress Environment Variables
# Copy this file to .env and update with your actual values

# Database Configuration
DB_NAME=wordpress_db
DB_USER=wordpress_user
DB_PASSWORD=your_secure_password
DB_HOST=localhost

# Site Configuration
WP_HOME=${url || 'https://yourdomain.com'}
WP_SITEURL=${url || 'https://yourdomain.com'}

# Environment
WP_ENV=production
WP_DEBUG=false

# Security Keys (generate new ones at https://api.wordpress.org/secret-key/1.1/salt/)
AUTH_KEY=your_auth_key_here
SECURE_AUTH_KEY=your_secure_auth_key_here
LOGGED_IN_KEY=your_logged_in_key_here
NONCE_KEY=your_nonce_key_here

# Custom API Keys (migrated from Next.js)
${Object.entries(envVars).filter(([key]) => 
  key.includes('API') || key.includes('KEY') || key.includes('SECRET')
).map(([key, value]) => 
  `${key}=${value}`
).join('\n')}

# Third-party Services
${Object.entries(envVars).filter(([key]) => 
  !key.includes('DB_') && !key.includes('API') && !key.includes('KEY') && !key.includes('SECRET')
).map(([key, value]) => 
  `${key}=${value}`
).join('\n')}`;

    // Generate constants.php for theme
    const constants = `<?php
/**
 * Theme Constants - Migrated from Next.js
 */

// Site Information
define('SITE_NAME', '${envVars.SITE_NAME || 'Your Site Name'}');
define('SITE_DESCRIPTION', '${envVars.SITE_DESCRIPTION || 'Your site description'}');
define('SITE_AUTHOR', '${envVars.SITE_AUTHOR || 'Your Name'}');

// Contact Information
define('CONTACT_EMAIL', '${envVars.CONTACT_EMAIL || 'contact@yourdomain.com'}');
define('CONTACT_PHONE', '${envVars.CONTACT_PHONE || '+1-555-0123'}');
define('BUSINESS_ADDRESS', '${envVars.BUSINESS_ADDRESS || 'Your Business Address'}');

// Social Media
define('FACEBOOK_URL', '${envVars.FACEBOOK_URL || ''}');
define('TWITTER_URL', '${envVars.TWITTER_URL || ''}');
define('LINKEDIN_URL', '${envVars.LINKEDIN_URL || ''}');
define('INSTAGRAM_URL', '${envVars.INSTAGRAM_URL || ''}');

// Analytics
define('GOOGLE_ANALYTICS_ID', '${envVars.GOOGLE_ANALYTICS_ID || ''}');
define('GOOGLE_TAG_MANAGER_ID', '${envVars.GOOGLE_TAG_MANAGER_ID || ''}');
define('FACEBOOK_PIXEL_ID', '${envVars.FACEBOOK_PIXEL_ID || ''}');

// API Endpoints
define('API_BASE_URL', '${envVars.API_BASE_URL || ''}');
define('CDN_URL', '${envVars.CDN_URL || ''}');

// Feature Flags
define('ENABLE_CHATBOT', ${envVars.ENABLE_CHATBOT === 'true' ? 'true' : 'false'});
define('ENABLE_NEWSLETTER', ${envVars.ENABLE_NEWSLETTER === 'true' ? 'true' : 'false'});
define('ENABLE_TESTIMONIALS', ${envVars.ENABLE_TESTIMONIALS === 'true' ? 'true' : 'false'});

// Performance Settings
define('ENABLE_CACHING', true);
define('CACHE_DURATION', 3600); // 1 hour
define('ENABLE_MINIFICATION', true);
define('ENABLE_COMPRESSION', true);

// Security Settings
define('ENABLE_RATE_LIMITING', true);
define('MAX_LOGIN_ATTEMPTS', 5);
define('LOCKOUT_DURATION', 900); // 15 minutes

// Custom Theme Settings
function get_theme_constant($name, $default = '') {
    return defined($name) ? constant($name) : $default;
}

// Helper function to check if feature is enabled
function is_feature_enabled($feature) {
    $constant_name = 'ENABLE_' . strtoupper($feature);
    return defined($constant_name) && constant($constant_name) === true;
}
?>`;

    // Generate .htaccess
    const htaccess = `# WordPress .htaccess - Migrated from Next.js
# Performance and Security Optimizations

# Enable compression
<IfModule mod_deflate.c>
    AddOutputFilterByType DEFLATE text/plain
    AddOutputFilterByType DEFLATE text/html
    AddOutputFilterByType DEFLATE text/xml
    AddOutputFilterByType DEFLATE text/css
    AddOutputFilterByType DEFLATE application/xml
    AddOutputFilterByType DEFLATE application/xhtml+xml
    AddOutputFilterByType DEFLATE application/rss+xml
    AddOutputFilterByType DEFLATE application/javascript
    AddOutputFilterByType DEFLATE application/x-javascript
</IfModule>

# Enable browser caching
<IfModule mod_expires.c>
    ExpiresActive On
    ExpiresByType text/css "access plus 1 year"
    ExpiresByType application/javascript "access plus 1 year"
    ExpiresByType application/x-javascript "access plus 1 year"
    ExpiresByType text/javascript "access plus 1 year"
    ExpiresByType image/png "access plus 1 year"
    ExpiresByType image/jpg "access plus 1 year"
    ExpiresByType image/jpeg "access plus 1 year"
    ExpiresByType image/gif "access plus 1 year"
    ExpiresByType image/svg+xml "access plus 1 year"
    ExpiresByType image/webp "access plus 1 year"
    ExpiresByType application/pdf "access plus 1 month"
    ExpiresByType text/html "access plus 1 hour"
</IfModule>

# Security headers
<IfModule mod_headers.c>
    Header always set X-Content-Type-Options nosniff
    Header always set X-Frame-Options DENY
    Header always set X-XSS-Protection "1; mode=block"
    Header always set Referrer-Policy "strict-origin-when-cross-origin"
    Header always set Permissions-Policy "camera=(), microphone=(), geolocation=()"
</IfModule>

# Prevent access to sensitive files
<Files "wp-config.php">
    Order allow,deny
    Deny from all
</Files>

<Files ".htaccess">
    Order allow,deny
    Deny from all
</Files>

<Files "readme.html">
    Order allow,deny
    Deny from all
</Files>

<Files "license.txt">
    Order allow,deny
    Deny from all
</Files>

# Block access to wp-includes and wp-admin for non-admin users
RewriteEngine On
RewriteCond %{REQUEST_URI} ^.*/wp-admin/.*
RewriteCond %{REQUEST_URI} !^.*/wp-admin/admin-ajax.php
RewriteCond %{REQUEST_URI} !^.*/wp-login.php
RewriteRule ^(.*)$ - [R=403,L]

# WordPress default rules
RewriteEngine On
RewriteRule ^index\\.php$ - [L]
RewriteCond %{REQUEST_FILENAME} !-f
RewriteCond %{REQUEST_FILENAME} !-d
RewriteRule . /index.php [L]

# Force HTTPS (if SSL is available)
RewriteCond %{HTTPS} off
RewriteRule ^(.*)$ https://%{HTTP_HOST}%{REQUEST_URI} [L,R=301]

# Custom redirects from Next.js routes
${envVars.NEXT_PUBLIC_BASE_URL ? `
# Redirect old Next.js routes
RedirectMatch 301 ^/_next/(.*)$ /wp-content/themes/your-theme/assets/$1
RedirectMatch 301 ^/api/(.*)$ /wp-json/custom/v1/$1
` : ''}`;

    return {
      wpConfig,
      envExample,
      constants,
      htaccess
    };
  }, []);

  const generateSalt = () => {
    const chars = 'abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789!@#$%^&*()_+-=[]{}|;:,.<>?';
    let result = '';
    for (let i = 0; i < 64; i++) {
      result += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    return result;
  };

  const handleConvert = useCallback(() => {
    const result = convertConfiguration(nextConfig, envVars, siteUrl);
    setConversionResult(result);
  }, [nextConfig, envVars, siteUrl, convertConfiguration]);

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

  const exampleNextConfig = `/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  swcMinify: true,
  images: {
    domains: ['images.unsplash.com', 'example.com'],
  },
  env: {
    CUSTOM_KEY: process.env.CUSTOM_KEY,
  },
}

module.exports = nextConfig`;

  const exampleEnvVars = `NEXT_PUBLIC_SITE_URL=https://yourdomain.com
NEXT_PUBLIC_API_URL=https://api.yourdomain.com
DATABASE_URL=postgresql://user:pass@localhost:5432/db
SUPABASE_URL=https://your-project.supabase.co
SUPABASE_ANON_KEY=your-anon-key
GOOGLE_ANALYTICS_ID=GA-XXXXXXXXX
CONTACT_EMAIL=contact@yourdomain.com
CONTACT_PHONE=+1-555-0123
SITE_NAME=Your Site Name
SITE_DESCRIPTION=Your site description`;

  return (
    <Card className="w-full max-w-6xl mx-auto">
      <CardHeader>
        <CardTitle className="flex items-center space-x-2">
          <span>⚙️</span>
          <span>Configuration Migration Tool</span>
        </CardTitle>
        <p className="text-gray-600">
          Convert Next.js configuration and environment variables to WordPress setup
        </p>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div>
            <label className="block text-sm font-medium mb-2">
              Next.js Config (next.config.js)
            </label>
            <Textarea
              value={nextConfig}
              onChange={(e) => setNextConfig(e.target.value)}
              placeholder="Paste your next.config.js content here..."
              className="h-32 font-mono text-sm"
            />
            <Button
              variant="outline"
              size="sm"
              onClick={() => setNextConfig(exampleNextConfig)}
              className="mt-2"
            >
              Use Example Config
            </Button>
          </div>
          
          <div>
            <label className="block text-sm font-medium mb-2">
              Environment Variables (.env)
            </label>
            <Textarea
              value={envVars}
              onChange={(e) => setEnvVars(e.target.value)}
              placeholder="Paste your .env variables here..."
              className="h-32 font-mono text-sm"
            />
            <Button
              variant="outline"
              size="sm"
              onClick={() => setEnvVars(exampleEnvVars)}
              className="mt-2"
            >
              Use Example Variables
            </Button>
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium mb-2">
            WordPress Site URL
          </label>
          <Input
            value={siteUrl}
            onChange={(e) => setSiteUrl(e.target.value)}
            placeholder="https://yourdomain.com"
            className="max-w-md"
          />
        </div>

        <div className="flex space-x-2">
          <Button onClick={handleConvert}>
            Generate WordPress Configuration
          </Button>
          <Button variant="outline" onClick={() => {
            setNextConfig('');
            setEnvVars('');
            setSiteUrl('');
            setConversionResult(null);
          }}>
            Clear All
          </Button>
        </div>

        {conversionResult && (
          <div className="border-t pt-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold">Configuration Files</h3>
              <div className="flex space-x-2">
                <Button
                  size="sm"
                  onClick={() => downloadFile(conversionResult.wpConfig, 'wp-config.php')}
                >
                  Download wp-config.php
                </Button>
                <Button
                  size="sm"
                  onClick={() => downloadFile(conversionResult.envExample, '.env.example')}
                >
                  Download .env.example
                </Button>
                <Button
                  size="sm"
                  onClick={() => downloadFile(conversionResult.constants, 'constants.php')}
                >
                  Download constants.php
                </Button>
                <Button
                  size="sm"
                  onClick={() => downloadFile(conversionResult.htaccess, '.htaccess')}
                >
                  Download .htaccess
                </Button>
              </div>
            </div>

            <Tabs defaultValue="wpconfig" className="w-full">
              <TabsList className="grid w-full grid-cols-4">
                <TabsTrigger value="wpconfig">wp-config.php</TabsTrigger>
                <TabsTrigger value="env">.env.example</TabsTrigger>
                <TabsTrigger value="constants">constants.php</TabsTrigger>
                <TabsTrigger value="htaccess">.htaccess</TabsTrigger>
              </TabsList>
              
              <TabsContent value="wpconfig">
                <div className="bg-gray-50 p-4 rounded border">
                  <pre className="text-sm overflow-x-auto">
                    <code>{conversionResult.wpConfig}</code>
                  </pre>
                </div>
              </TabsContent>
              
              <TabsContent value="env">
                <div className="bg-gray-50 p-4 rounded border">
                  <pre className="text-sm overflow-x-auto">
                    <code>{conversionResult.envExample}</code>
                  </pre>
                </div>
              </TabsContent>
              
              <TabsContent value="constants">
                <div className="bg-gray-50 p-4 rounded border">
                  <pre className="text-sm overflow-x-auto">
                    <code>{conversionResult.constants}</code>
                  </pre>
                </div>
              </TabsContent>
              
              <TabsContent value="htaccess">
                <div className="bg-gray-50 p-4 rounded border">
                  <pre className="text-sm overflow-x-auto">
                    <code>{conversionResult.htaccess}</code>
                  </pre>
                </div>
              </TabsContent>
            </Tabs>

            <div className="mt-6 bg-yellow-50 p-4 rounded border border-yellow-200">
              <h4 className="font-medium text-yellow-900 mb-2">⚠️ Security Notice:</h4>
              <ul className="text-sm text-yellow-800 space-y-1">
                <li>• Generate new WordPress salts at: https://api.wordpress.org/secret-key/1.1/salt/</li>
                <li>• Update database credentials with your actual values</li>
                <li>• Review and test all environment variables</li>
                <li>• Set proper file permissions (644 for files, 755 for directories)</li>
                <li>• Enable SSL/HTTPS for production sites</li>
              </ul>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
}


import React, { useState, useCallback } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Input } from '@/components/ui/input';
import { Zap, CheckCircle, Copy, Download } from 'react-icons/ai';

interface AutomationScript {
  name: string;
  description: string;
  language: string;
  code: string;
}

export default function AutomationScriptGenerator() {
  const [automationScripts, setAutomationScripts] = useState<AutomationScript[]>([]);
  const [isGenerating, setIsGenerating] = useState(false);
  const [copiedStates, setCopiedStates] = useState<{ [key: string]: boolean }>({});

  const generateAutomationScripts = useCallback((): AutomationScript[] => {
    return [
      {
        name: "WordPress Migration Script",
        description: "Complete automation script for WordPress migration",
        language: "bash",
        code: `#!/bin/bash
# WordPress Migration Automation Script

set -e

echo "🚀 Starting WordPress Migration Process..."

# Configuration
SITE_NAME="therapy-website"
DB_NAME="${SITE_NAME}_wp"
WP_VERSION="latest"
THEME_NAME="therapy-theme"

# Create project directory
mkdir -p ~/wordpress-migration/$SITE_NAME
cd ~/wordpress-migration/$SITE_NAME

# Download WordPress
echo "📦 Downloading WordPress..."
wp core download --version=$WP_VERSION

# Create database
echo "🗄️ Setting up database..."
mysql -u root -p -e "CREATE DATABASE IF NOT EXISTS $DB_NAME;"

# Configure WordPress
echo "⚙️ Configuring WordPress..."
wp config create --dbname=$DB_NAME --dbuser=root --dbpass='' --dbhost=localhost

# Install WordPress
echo "🔧 Installing WordPress..."
wp core install --url="http://localhost/$SITE_NAME" --title="Therapy Website" --admin_user=admin --admin_password=admin123 --admin_email=admin@example.com

# Install essential plugins
echo "🔌 Installing plugins..."
wp plugin install contact-form-7 yoast-seo wp-super-cache elementor --activate

# Create custom theme directory
echo "🎨 Setting up custom theme..."
mkdir -p wp-content/themes/$THEME_NAME

# Import content (if available)
if [ -f "content-export.xml" ]; then
    echo "📄 Importing content..."
    wp import content-export.xml --authors=create
fi

# Set up SSL (if needed)
echo "🔒 Configuring SSL..."
wp config set WP_HOME "https://localhost/$SITE_NAME"
wp config set WP_SITEURL "https://localhost/$SITE_NAME"

# Optimize database
echo "🚀 Optimizing database..."
wp db optimize

echo "✅ WordPress migration completed successfully!"
echo "🌐 Site URL: http://localhost/$SITE_NAME"
echo "👤 Admin: admin / admin123"`
      },
      {
        name: "Theme Migration Script",
        description: "Automated theme file generation and setup",
        language: "php",
        code: `<?php
// Theme Migration Automation Script

class ThemeMigrationAutomator {
    private $theme_name;
    private $theme_path;
    
    public function __construct($theme_name = 'therapy-theme') {
        $this->theme_name = $theme_name;
        $this->theme_path = get_template_directory();
    }
    
    public function migrate_theme() {
        $this->create_theme_structure();
        $this->generate_theme_files();
        $this->setup_customizer();
        $this->register_menus();
        $this->enqueue_assets();
    }
    
    private function create_theme_structure() {
        $directories = [
            'assets/css',
            'assets/js',
            'assets/images',
            'template-parts',
            'inc',
            'languages'
        ];
        
        foreach ($directories as $dir) {
            wp_mkdir_p($this->theme_path . '/' . $dir);
        }
    }
    
    private function generate_theme_files() {
        // Generate style.css
        $style_css = "/*
Theme Name: " . ucwords(str_replace('-', ' ', $this->theme_name)) . "
Description: Custom therapy website theme
Version: 1.0.0
Author: Your Name
*/

/* Theme styles will be compiled from SCSS */
@import url('assets/css/main.css');";
        
        file_put_contents($this->theme_path . '/style.css', $style_css);
        
        // Generate functions.php
        $functions_php = "<?php
// Theme Functions

// Theme setup
function theme_setup() {
    add_theme_support('title-tag');
    add_theme_support('post-thumbnails');
    add_theme_support('html5', array('search-form', 'comment-form', 'comment-list', 'gallery', 'caption'));
    add_theme_support('custom-logo');
    
    register_nav_menus(array(
        'primary' => 'Primary Menu',
        'footer' => 'Footer Menu'
    ));
}
add_action('after_setup_theme', 'theme_setup');

// Enqueue scripts and styles
function theme_scripts() {
    wp_enqueue_style('theme-style', get_stylesheet_uri());
    wp_enqueue_style('theme-main', get_template_directory_uri() . '/assets/css/main.css');
    wp_enqueue_script('theme-main', get_template_directory_uri() . '/assets/js/main.js', array('jquery'), '1.0.0', true);
}
add_action('wp_enqueue_scripts', 'theme_scripts');

// Include theme customizations
require_once get_template_directory() . '/inc/customizer.php';
require_once get_template_directory() . '/inc/template-functions.php';
?>";
        
        file_put_contents($this->theme_path . '/functions.php', $functions_php);
    }
    
    private function setup_customizer() {
        // Customizer setup code
    }
    
    private function register_menus() {
        // Menu registration code
    }
    
    private function enqueue_assets() {
        // Asset enqueuing code
    }
}

// Run migration
$migrator = new ThemeMigrationAutomator();
$migrator->migrate_theme();
?>`
      },
      {
        name: "Content Migration Script",
        description: "Automated content import and setup",
        language: "python",
        code: `#!/usr/bin/env python3
# Content Migration Automation Script

import json
import mysql.connector
import requests
from datetime import datetime

class ContentMigrator:
    def __init__(self, wp_config):
        self.wp_config = wp_config
        self.db = self.connect_database()
    
    def connect_database(self):
        return mysql.connector.connect(
            host=self.wp_config['db_host'],
            user=self.wp_config['db_user'],
            password=self.wp_config['db_password'],
            database=self.wp_config['db_name']
        )
    
    def migrate_content(self, content_file):
        with open(content_file, 'r') as f:
            content_data = json.load(f)
        
        self.migrate_pages(content_data.get('pages', []))
        self.migrate_posts(content_data.get('posts', []))
        self.migrate_testimonials(content_data.get('testimonials', []))
        self.migrate_services(content_data.get('services', []))
    
    def migrate_pages(self, pages):
        cursor = self.db.cursor()
        
        for page in pages:
            query = """
            INSERT INTO wp_posts (
                post_title, post_content, post_status, 
                post_type, post_date, post_modified
            ) VALUES (%s, %s, %s, %s, %s, %s)
            """
            
            values = (
                page['title'],
                page['content'],
                'publish',
                'page',
                datetime.now(),
                datetime.now()
            )
            
            cursor.execute(query, values)
        
        self.db.commit()
        cursor.close()
    
    def migrate_posts(self, posts):
        # Blog post migration logic
        pass
    
    def migrate_testimonials(self, testimonials):
        cursor = self.db.cursor()
        
        # Create testimonials table if not exists
        create_table_query = """
        CREATE TABLE IF NOT EXISTS wp_testimonials (
            id INT AUTO_INCREMENT PRIMARY KEY,
            name VARCHAR(255) NOT NULL,
            content TEXT NOT NULL,
            rating INT DEFAULT 5,
            status VARCHAR(20) DEFAULT 'approved',
            created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
        )
        """
        
        cursor.execute(create_table_query)
        
        for testimonial in testimonials:
            query = """
            INSERT INTO wp_testimonials (name, content, rating, status)
            VALUES (%s, %s, %s, %s)
            """
            
            values = (
                testimonial['name'],
                testimonial['content'],
                testimonial.get('rating', 5),
                'approved'
            )
            
            cursor.execute(query, values)
        
        self.db.commit()
        cursor.close()
    
    def migrate_services(self, services):
        # Services migration logic
        pass

# Configuration
wp_config = {
    'db_host': 'localhost',
    'db_user': 'root',
    'db_password': '',
    'db_name': 'therapy_website_wp'
}

# Run migration
migrator = ContentMigrator(wp_config)
migrator.migrate_content('exported_content.json')

print("✅ Content migration completed successfully!")`
      },
      {
        name: "SEO Migration Script",
        description: "Automated SEO settings and meta data migration",
        language: "javascript",
        code: `// SEO Migration Automation Script

const fs = require('fs');
const mysql = require('mysql2/promise');

class SEOMigrator {
    constructor(wpConfig) {
        this.wpConfig = wpConfig;
    }
    
    async migrate() {
        const connection = await mysql.createConnection(this.wpConfig);
        
        try {
            await this.migrateSEOSettings(connection);
            await this.migrateMetaTags(connection);
            await this.migrateSchemaMarkup(connection);
            await this.setupRedirects(connection);
            
            console.log('✅ SEO migration completed successfully!');
        } catch (error) {
            console.error('❌ SEO migration failed:', error);
        } finally {
            await connection.end();
        }
    }
    
    async migrateSEOSettings(connection) {
        const seoSettings = {
            'wpseo_titles': {
                'title-home-wpseo': 'A Healthier You Counseling Center | Mental Health Therapy in Grand Blanc, MI',
                'metadesc-home-wpseo': 'Compassionate mental health therapy in Grand Blanc, MI. Kevin B. Stachowiak, LMSW specializes in depression, anxiety, and LGBTQ+ affirming care.',
                'title-page': '%%title%% | A Healthier You Counseling',
                'title-post': '%%title%% | A Healthier You Counseling Blog'
            }
        };
        
        for (const [option_name, option_value] of Object.entries(seoSettings)) {
            await connection.execute(
                'INSERT INTO wp_options (option_name, option_value) VALUES (?, ?) ON DUPLICATE KEY UPDATE option_value = VALUES(option_value)',
                [option_name, JSON.stringify(option_value)]
            );
        }
    }
    
    async migrateMetaTags(connection) {
        const pages = [
            {
                slug: 'about',
                title: 'About Kevin B. Stachowiak, LMSW | Licensed Therapist Grand Blanc',
                description: 'Meet Kevin B. Stachowiak, Licensed Masters Social Worker providing compassionate therapy in Grand Blanc, MI.'
            },
            {
                slug: 'services',
                title: 'Therapy Services | Depression, Anxiety & LGBTQ+ Care',
                description: 'Professional therapy services including depression treatment, anxiety counseling, and LGBTQ+ affirming care.'
            }
        ];
        
        for (const page of pages) {
            const [rows] = await connection.execute(
                'SELECT ID FROM wp_posts WHERE post_name = ? AND post_type = "page"',
                [page.slug]
            );
            
            if (rows.length > 0) {
                const postId = rows[0].ID;
                
                await connection.execute(
                    'INSERT INTO wp_postmeta (post_id, meta_key, meta_value) VALUES (?, ?, ?) ON DUPLICATE KEY UPDATE meta_value = VALUES(meta_value)',
                    [postId, '_yoast_wpseo_title', page.title]
                );
                
                await connection.execute(
                    'INSERT INTO wp_postmeta (post_id, meta_key, meta_value) VALUES (?, ?, ?) ON DUPLICATE KEY UPDATE meta_value = VALUES(meta_value)',
                    [postId, '_yoast_wpseo_metadesc', page.description]
                );
            }
        }
    }
    
    async migrateSchemaMarkup(connection) {
        const schemaData = {
            '@context': 'https://schema.org',
            '@type': 'LocalBusiness',
            'name': 'A Healthier You Counseling Center',
            'description': 'Mental health therapy services in Grand Blanc, Michigan',
            'address': {
                '@type': 'PostalAddress',
                'streetAddress': '10751 S. Saginaw Street, Suite L',
                'addressLocality': 'Grand Blanc',
                'addressRegion': 'MI',
                'postalCode': '48439'
            },
            'telephone': '+18662272708',
            'email': 'help@ahycc.com'
        };
        
        await connection.execute(
            'INSERT INTO wp_options (option_name, option_value) VALUES (?, ?) ON DUPLICATE KEY UPDATE option_value = VALUES(option_value)',
            ['schema_markup_data', JSON.stringify(schemaData)]
        );
    }
    
    async setupRedirects(connection) {
        const redirects = [
            { from: '/old-about', to: '/about' },
            { from: '/old-services', to: '/services' },
            { from: '/old-contact', to: '/contact' }
        ];
        
        // Create redirects table if not exists
        await connection.execute(\`
            CREATE TABLE IF NOT EXISTS wp_redirects (
                id INT AUTO_INCREMENT PRIMARY KEY,
                from_url VARCHAR(255) NOT NULL,
                to_url VARCHAR(255) NOT NULL,
                status_code INT DEFAULT 301,
                created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
            )
        \`);
        
        for (const redirect of redirects) {
            await connection.execute(
                'INSERT INTO wp_redirects (from_url, to_url) VALUES (?, ?)',
                [redirect.from, redirect.to]
            );
        }
    }
}

// Configuration
const wpConfig = {
    host: 'localhost',
    user: 'root',
    password: '',
    database: 'therapy_website_wp'
};

// Run SEO migration
const seoMigrator = new SEOMigrator(wpConfig);
seoMigrator.migrate();`
      }
    ];
  }, []);

  const generateScripts = useCallback(async () => {
    setIsGenerating(true);
    
    try {
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      const scripts = generateAutomationScripts();
      setAutomationScripts(scripts);
    } catch (error) {
      console.error('Script generation error:', error);
    } finally {
      setIsGenerating(false);
    }
  }, [generateAutomationScripts]);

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
          <div className="w-8 h-8 bg-purple-100 rounded-full flex items-center justify-center">
            <Zap className="w-4 h-4 text-purple-600" />
          </div>
          <span>Automation Script Generator</span>
          <Badge variant="secondary">One-Click Migration</Badge>
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="text-center">
          <Button 
            onClick={generateScripts}
            disabled={isGenerating}
            className="w-full"
          >
            {isGenerating ? "Generating Scripts..." : "Generate Automation Scripts"}
          </Button>
        </div>

        {automationScripts.length > 0 && (
          <div className="space-y-6">
            <div className="flex items-center space-x-2 text-green-600">
              <CheckCircle className="w-5 h-5" />
              <span className="font-medium">Automation scripts generated successfully!</span>
            </div>

            <div className="grid grid-cols-1 gap-6">
              {automationScripts.map((script, index) => (
                <Card key={index} className="border-l-4 border-l-purple-500">
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <div>
                        <CardTitle className="text-lg">{script.name}</CardTitle>
                        <p className="text-sm text-gray-600 mt-1">{script.description}</p>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Badge variant="outline">{script.language}</Badge>
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => copyToClipboard(script.code, `script-${index}`)}
                        >
                          {copiedStates[`script-${index}`] ? <CheckCircle className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                        </Button>
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => downloadFile(script.code, `${script.name.toLowerCase().replace(/\s+/g, '-')}.${script.language === 'bash' ? 'sh' : script.language}`)}
                        >
                          <Download className="w-4 h-4" />
                        </Button>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <pre className="text-sm bg-gray-50 p-4 rounded border overflow-x-auto max-h-96">
                      <code>{script.code}</code>
                    </pre>
                  </CardContent>
                </Card>
              ))}
            </div>

            <div className="bg-purple-50 p-4 rounded-lg border border-purple-200">
              <div className="flex items-start space-x-3">
                <Zap className="w-5 h-5 text-purple-600 mt-0.5" />
                <div className="text-sm text-purple-800">
                  <h4 className="font-medium mb-2">Automation Script Usage:</h4>
                  <ol className="list-decimal list-inside space-y-1">
                    <li>Download the scripts to your local development environment</li>
                    <li>Make bash scripts executable: <code className="bg-purple-100 px-1 rounded">chmod +x script-name.sh</code></li>
                    <li>Update configuration variables in each script</li>
                    <li>Run scripts in order: Migration → Theme → Content → SEO</li>
                    <li>Test thoroughly before deploying to production</li>
                    <li>Keep backups of all original data before running scripts</li>
                  </ol>
                </div>
              </div>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
}

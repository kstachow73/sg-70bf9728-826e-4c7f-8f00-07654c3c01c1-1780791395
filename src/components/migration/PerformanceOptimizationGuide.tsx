
import React, { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Zap, Server, Database, Code, FileCode, Download, ExternalLink } from "lucide-react";

const PerformanceOptimizationGuide: React.FC = () => {
  const [activeTab, setActiveTab] = useState("frontend");

  return (
    <Card className="w-full max-w-6xl mx-auto">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Zap className="w-6 h-6" />
          WordPress Performance Optimization Guide
        </CardTitle>
        <p className="text-gray-600">
          Comprehensive guide to optimize your WordPress site for maximum performance
        </p>
      </CardHeader>

      <CardContent>
        <Alert className="mb-6">
          <AlertDescription>
            <p className="text-sm">
              This guide provides optimization techniques to ensure your WordPress site maintains the same 
              performance level as your current Next.js application. Follow these recommendations after migration.
            </p>
          </AlertDescription>
        </Alert>

        <Tabs defaultValue="frontend" className="w-full" onValueChange={setActiveTab}>
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="frontend">Frontend</TabsTrigger>
            <TabsTrigger value="server">Server</TabsTrigger>
            <TabsTrigger value="database">Database</TabsTrigger>
            <TabsTrigger value="plugins">Plugins</TabsTrigger>
          </TabsList>

          <TabsContent value="frontend" className="space-y-6">
            <div className="space-y-4">
              <h3 className="text-xl font-semibold">Frontend Optimization</h3>
              
              <div className="bg-gray-50 p-4 rounded-lg border border-gray-200">
                <h4 className="font-medium text-lg mb-2">1. Asset Optimization</h4>
                <ul className="space-y-2 list-disc pl-5">
                  <li>
                    <strong>Minify CSS and JavaScript</strong>
                    <p className="text-sm text-gray-600">
                      Install WP Rocket or Autoptimize to automatically minify and combine CSS/JS files.
                    </p>
                    <pre className="bg-gray-100 p-2 rounded text-xs mt-1">
                      {`// Example WP Rocket configuration in wp-config.php
define('WP_ROCKET_MINIFY_CSS', true);
define('WP_ROCKET_MINIFY_JS', true);`}
                    </pre>
                  </li>
                  <li>
                    <strong>Implement Critical CSS</strong>
                    <p className="text-sm text-gray-600">
                      Extract and inline critical CSS for above-the-fold content to prevent render-blocking.
                    </p>
                    <pre className="bg-gray-100 p-2 rounded text-xs mt-1">
                      {`// Example function.php code to add critical CSS
function add_critical_css() {
  echo '<style id="critical-css">';
  include get_template_directory() . '/assets/critical.css';
  echo '</style>';
}
add_action('wp_head', 'add_critical_css', 1);`}
                    </pre>
                  </li>
                  <li>
                    <strong>Optimize Images</strong>
                    <p className="text-sm text-gray-600">
                      Use ShortPixel or Imagify for automatic image optimization. Implement WebP support.
                    </p>
                  </li>
                  <li>
                    <strong>Implement Lazy Loading</strong>
                    <p className="text-sm text-gray-600">
                      Enable native lazy loading for images and iframes.
                    </p>
                    <pre className="bg-gray-100 p-2 rounded text-xs mt-1">
                      {`// Add loading="lazy" to images in content
function add_lazy_loading($content) {
  return preg_replace('/(<img[^>]+)src=/i', '$1loading="lazy" src=', $content);
}
add_filter('the_content', 'add_lazy_loading');`}
                    </pre>
                  </li>
                </ul>
              </div>

              <div className="bg-gray-50 p-4 rounded-lg border border-gray-200">
                <h4 className="font-medium text-lg mb-2">2. Caching Implementation</h4>
                <ul className="space-y-2 list-disc pl-5">
                  <li>
                    <strong>Page Caching</strong>
                    <p className="text-sm text-gray-600">
                      Implement page caching with WP Rocket, W3 Total Cache, or LiteSpeed Cache.
                    </p>
                  </li>
                  <li>
                    <strong>Browser Caching</strong>
                    <p className="text-sm text-gray-600">
                      Set proper cache headers for static assets.
                    </p>
                    <pre className="bg-gray-100 p-2 rounded text-xs mt-1">
                      {`# Example .htaccess rules for browser caching
<IfModule mod_expires.c>
  ExpiresActive On
  ExpiresByType image/jpg "access plus 1 year"
  ExpiresByType image/jpeg "access plus 1 year"
  ExpiresByType image/webp "access plus 1 year"
  ExpiresByType image/png "access plus 1 year"
  ExpiresByType text/css "access plus 1 month"
  ExpiresByType application/javascript "access plus 1 month"
</IfModule>`}
                    </pre>
                  </li>
                  <li>
                    <strong>Object Caching</strong>
                    <p className="text-sm text-gray-600">
                      Implement Redis or Memcached for object caching to reduce database queries.
                    </p>
                    <pre className="bg-gray-100 p-2 rounded text-xs mt-1">
                      {`// Example wp-config.php configuration for Redis
define('WP_CACHE', true);
define('WP_REDIS_HOST', '127.0.0.1');
define('WP_REDIS_PORT', 6379);`}
                    </pre>
                  </li>
                </ul>
              </div>

              <div className="bg-gray-50 p-4 rounded-lg border border-gray-200">
                <h4 className="font-medium text-lg mb-2">3. Advanced Frontend Techniques</h4>
                <ul className="space-y-2 list-disc pl-5">
                  <li>
                    <strong>Implement Resource Hints</strong>
                    <p className="text-sm text-gray-600">
                      Add preload, prefetch, and preconnect hints for critical resources.
                    </p>
                    <pre className="bg-gray-100 p-2 rounded text-xs mt-1">
                      {`// Example function to add resource hints
function add_resource_hints() {
  echo '<link rel="preconnect" href="https://fonts.googleapis.com">';
  echo '<link rel="preload" href="' . get_template_directory_uri() . '/assets/fonts/main.woff2" as="font" type="font/woff2" crossorigin>';
}
add_action('wp_head', 'add_resource_hints', 1);`}
                    </pre>
                  </li>
                  <li>
                    <strong>Implement Service Worker</strong>
                    <p className="text-sm text-gray-600">
                      Add a service worker for offline support and asset caching.
                    </p>
                  </li>
                  <li>
                    <strong>Use Content Delivery Network (CDN)</strong>
                    <p className="text-sm text-gray-600">
                      Integrate Cloudflare, BunnyCDN, or other CDN services.
                    </p>
                  </li>
                </ul>
              </div>
            </div>
          </TabsContent>

          <TabsContent value="server" className="space-y-6">
            <div className="space-y-4">
              <h3 className="text-xl font-semibold">Server Optimization</h3>
              
              <div className="bg-gray-50 p-4 rounded-lg border border-gray-200">
                <h4 className="font-medium text-lg mb-2">1. PHP Optimization</h4>
                <ul className="space-y-2 list-disc pl-5">
                  <li>
                    <strong>Upgrade PHP Version</strong>
                    <p className="text-sm text-gray-600">
                      Use PHP 8.0+ for significant performance improvements.
                    </p>
                  </li>
                  <li>
                    <strong>Optimize PHP Configuration</strong>
                    <p className="text-sm text-gray-600">
                      Increase memory limits and optimize PHP-FPM settings.
                    </p>
                    <pre className="bg-gray-100 p-2 rounded text-xs mt-1">
                      {`# Example php.ini optimizations
memory_limit = 256M
max_execution_time = 300
opcache.enable = 1
opcache.memory_consumption = 128
opcache.interned_strings_buffer = 8
opcache.max_accelerated_files = 4000
opcache.revalidate_freq = 60
opcache.fast_shutdown = 1`}
                    </pre>
                  </li>
                  <li>
                    <strong>Enable OPcache</strong>
                    <p className="text-sm text-gray-600">
                      Enable and configure PHP OPcache for bytecode caching.
                    </p>
                  </li>
                </ul>
              </div>

              <div className="bg-gray-50 p-4 rounded-lg border border-gray-200">
                <h4 className="font-medium text-lg mb-2">2. Web Server Configuration</h4>
                <ul className="space-y-2 list-disc pl-5">
                  <li>
                    <strong>Use Nginx Instead of Apache</strong>
                    <p className="text-sm text-gray-600">
                      Nginx generally offers better performance for WordPress sites.
                    </p>
                  </li>
                  <li>
                    <strong>Enable HTTP/2</strong>
                    <p className="text-sm text-gray-600">
                      Configure your web server to use HTTP/2 for improved performance.
                    </p>
                    <pre className="bg-gray-100 p-2 rounded text-xs mt-1">
                      {`# Example Nginx HTTP/2 configuration
server {
    listen 443 ssl http2;
    # Other configuration...
}`}
                    </pre>
                  </li>
                  <li>
                    <strong>Enable Gzip Compression</strong>
                    <p className="text-sm text-gray-600">
                      Configure compression for text-based assets.
                    </p>
                    <pre className="bg-gray-100 p-2 rounded text-xs mt-1">
                      {`# Example Nginx gzip configuration
gzip on;
gzip_comp_level 5;
gzip_min_length 256;
gzip_proxied any;
gzip_vary on;
gzip_types
  application/javascript
  application/json
  application/x-javascript
  application/xml
  text/css
  text/javascript
  text/plain
  text/xml;`}
                    </pre>
                  </li>
                </ul>
              </div>

              <div className="bg-gray-50 p-4 rounded-lg border border-gray-200">
                <h4 className="font-medium text-lg mb-2">3. Hosting Considerations</h4>
                <ul className="space-y-2 list-disc pl-5">
                  <li>
                    <strong>Use Managed WordPress Hosting</strong>
                    <p className="text-sm text-gray-600">
                      Consider WP Engine, Kinsta, or Cloudways for optimized WordPress hosting.
                    </p>
                  </li>
                  <li>
                    <strong>Server Location</strong>
                    <p className="text-sm text-gray-600">
                      Choose a server location close to your primary audience.
                    </p>
                  </li>
                  <li>
                    <strong>Adequate Resources</strong>
                    <p className="text-sm text-gray-600">
                      Ensure your hosting plan provides sufficient CPU, RAM, and I/O performance.
                    </p>
                  </li>
                </ul>
              </div>
            </div>
          </TabsContent>

          <TabsContent value="database" className="space-y-6">
            <div className="space-y-4">
              <h3 className="text-xl font-semibold">Database Optimization</h3>
              
              <div className="bg-gray-50 p-4 rounded-lg border border-gray-200">
                <h4 className="font-medium text-lg mb-2">1. Database Cleanup</h4>
                <ul className="space-y-2 list-disc pl-5">
                  <li>
                    <strong>Remove Post Revisions</strong>
                    <p className="text-sm text-gray-600">
                      Limit or disable post revisions to reduce database bloat.
                    </p>
                    <pre className="bg-gray-100 p-2 rounded text-xs mt-1">
                      {`// Add to wp-config.php to limit revisions
define('WP_POST_REVISIONS', 3);

// Or disable completely
define('WP_POST_REVISIONS', false);`}
                    </pre>
                  </li>
                  <li>
                    <strong>Clean Transients</strong>
                    <p className="text-sm text-gray-600">
                      Regularly clean expired transients from the database.
                    </p>
                    <pre className="bg-gray-100 p-2 rounded text-xs mt-1">
                      {`// Function to delete expired transients
function delete_expired_transients() {
    global $wpdb;
    $wpdb->query("DELETE FROM {$wpdb->options} WHERE option_name LIKE '%_transient_timeout_%' AND option_value < " . time());
    $wpdb->query("DELETE FROM {$wpdb->options} WHERE option_name LIKE '%_transient_%' AND option_name NOT LIKE '%_transient_timeout_%'");
}
add_action('wp_scheduled_delete', 'delete_expired_transients');`}
                    </pre>
                  </li>
                  <li>
                    <strong>Optimize Database Tables</strong>
                    <p className="text-sm text-gray-600">
                      Regularly optimize and repair database tables.
                    </p>
                    <pre className="bg-gray-100 p-2 rounded text-xs mt-1">
                      {`// Function to optimize database tables
function optimize_database_tables() {
    global $wpdb;
    $tables = $wpdb->get_results("SHOW TABLES");
    foreach ($tables as $table) {
        $table_name = current($table);
        $wpdb->query("OPTIMIZE TABLE {$table_name}");
    }
}
// Schedule weekly optimization
if (!wp_next_scheduled('optimize_database_event')) {
    wp_schedule_event(time(), 'weekly', 'optimize_database_event');
}
add_action('optimize_database_event', 'optimize_database_tables');`}
                    </pre>
                  </li>
                </ul>
              </div>

              <div className="bg-gray-50 p-4 rounded-lg border border-gray-200">
                <h4 className="font-medium text-lg mb-2">2. Database Query Optimization</h4>
                <ul className="space-y-2 list-disc pl-5">
                  <li>
                    <strong>Use Query Monitor</strong>
                    <p className="text-sm text-gray-600">
                      Install Query Monitor plugin to identify slow or problematic database queries.
                    </p>
                  </li>
                  <li>
                    <strong>Implement Database Indexing</strong>
                    <p className="text-sm text-gray-600">
                      Add indexes to frequently queried columns.
                    </p>
                    <pre className="bg-gray-100 p-2 rounded text-xs mt-1">
                      {`// Example SQL to add an index
function add_custom_index() {
    global $wpdb;
    $wpdb->query("ALTER TABLE {$wpdb->postmeta} ADD INDEX meta_value (meta_value(32))");
}
register_activation_hook(__FILE__, 'add_custom_index');`}
                    </pre>
                  </li>
                  <li>
                    <strong>Optimize WP_Query</strong>
                    <p className="text-sm text-gray-600">
                      Use efficient query parameters and avoid unnecessary queries.
                    </p>
                    <pre className="bg-gray-100 p-2 rounded text-xs mt-1">
                      {`// Example of optimized WP_Query
$args = array(
    'post_type' => 'post',
    'posts_per_page' => 10,
    'no_found_rows' => true, // Skip counting total rows
    'update_post_meta_cache' => false, // Skip post meta
    'update_post_term_cache' => false, // Skip terms
);
$query = new WP_Query($args);`}
                    </pre>
                  </li>
                </ul>
              </div>

              <div className="bg-gray-50 p-4 rounded-lg border border-gray-200">
                <h4 className="font-medium text-lg mb-2">3. Advanced Database Strategies</h4>
                <ul className="space-y-2 list-disc pl-5">
                  <li>
                    <strong>Database Replication</strong>
                    <p className="text-sm text-gray-600">
                      Set up read replicas for high-traffic sites.
                    </p>
                  </li>
                  <li>
                    <strong>External Object Cache</strong>
                    <p className="text-sm text-gray-600">
                      Implement Redis or Memcached to reduce database load.
                    </p>
                  </li>
                  <li>
                    <strong>Database Sharding</strong>
                    <p className="text-sm text-gray-600">
                      For very large sites, consider database sharding strategies.
                    </p>
                  </li>
                </ul>
              </div>
            </div>
          </TabsContent>

          <TabsContent value="plugins" className="space-y-6">
            <div className="space-y-4">
              <h3 className="text-xl font-semibold">Plugin Optimization</h3>
              
              <div className="bg-gray-50 p-4 rounded-lg border border-gray-200">
                <h4 className="font-medium text-lg mb-2">1. Essential Performance Plugins</h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="border rounded p-3 bg-white">
                    <h5 className="font-medium">WP Rocket</h5>
                    <Badge className="mb-2">Premium</Badge>
                    <p className="text-sm text-gray-600">
                      All-in-one caching and optimization plugin with page caching, minification, lazy loading, and more.
                    </p>
                    <a href="https://wp-rocket.me/" target="_blank" rel="noopener noreferrer" className="text-blue-600 text-sm flex items-center mt-2">
                      <ExternalLink className="w-3 h-3 mr-1" />
                      Learn More
                    </a>
                  </div>
                  
                  <div className="border rounded p-3 bg-white">
                    <h5 className="font-medium">LiteSpeed Cache</h5>
                    <Badge className="mb-2">Free</Badge>
                    <p className="text-sm text-gray-600">
                      Comprehensive caching solution with server-level caching for LiteSpeed servers.
                    </p>
                    <a href="https://wordpress.org/plugins/litespeed-cache/" target="_blank" rel="noopener noreferrer" className="text-blue-600 text-sm flex items-center mt-2">
                      <ExternalLink className="w-3 h-3 mr-1" />
                      Learn More
                    </a>
                  </div>
                  
                  <div className="border rounded p-3 bg-white">
                    <h5 className="font-medium">Perfmatters</h5>
                    <Badge className="mb-2">Premium</Badge>
                    <p className="text-sm text-gray-600">
                      Lightweight performance plugin focused on disabling unused WordPress features.
                    </p>
                    <a href="https://perfmatters.io/" target="_blank" rel="noopener noreferrer" className="text-blue-600 text-sm flex items-center mt-2">
                      <ExternalLink className="w-3 h-3 mr-1" />
                      Learn More
                    </a>
                  </div>
                  
                  <div className="border rounded p-3 bg-white">
                    <h5 className="font-medium">WP-Optimize</h5>
                    <Badge className="mb-2">Free/Premium</Badge>
                    <p className="text-sm text-gray-600">
                      Database optimization, caching, and image compression.
                    </p>
                    <a href="https://wordpress.org/plugins/wp-optimize/" target="_blank" rel="noopener noreferrer" className="text-blue-600 text-sm flex items-center mt-2">
                      <ExternalLink className="w-3 h-3 mr-1" />
                      Learn More
                    </a>
                  </div>
                </div>
              </div>

              <div className="bg-gray-50 p-4 rounded-lg border border-gray-200">
                <h4 className="font-medium text-lg mb-2">2. Plugin Management Best Practices</h4>
                <ul className="space-y-2 list-disc pl-5">
                  <li>
                    <strong>Audit Plugin Usage</strong>
                    <p className="text-sm text-gray-600">
                      Regularly review and remove unused plugins. Use Query Monitor to identify slow plugins.
                    </p>
                  </li>
                  <li>
                    <strong>Selectively Load Plugin Assets</strong>
                    <p className="text-sm text-gray-600">
                      Use Asset CleanUp or Perfmatters to disable plugin CSS/JS on pages where they're not needed.
                    </p>
                    <pre className="bg-gray-100 p-2 rounded text-xs mt-1">
                      {`// Example function to selectively load plugin assets
function dequeue_unnecessary_assets() {
    if (!is_page('contact')) {
        wp_dequeue_style('contact-form-7');
        wp_dequeue_script('contact-form-7');
    }
}
add_action('wp_enqueue_scripts', 'dequeue_unnecessary_assets', 100);`}
                    </pre>
                  </li>
                  <li>
                    <strong>Replace Heavy Plugins with Code</strong>
                    <p className="text-sm text-gray-600">
                      For simple functionality, consider custom code instead of plugins.
                    </p>
                  </li>
                </ul>
              </div>

              <div className="bg-gray-50 p-4 rounded-lg border border-gray-200">
                <h4 className="font-medium text-lg mb-2">3. Performance Monitoring Tools</h4>
                <ul className="space-y-2 list-disc pl-5">
                  <li>
                    <strong>Query Monitor</strong>
                    <p className="text-sm text-gray-600">
                      Debug and analyze database queries, hooks, conditionals, HTTP requests, and more.
                    </p>
                  </li>
                  <li>
                    <strong>New Relic</strong>
                    <p className="text-sm text-gray-600">
                      Advanced application performance monitoring for WordPress.
                    </p>
                  </li>
                  <li>
                    <strong>WP Rocket Analytics</strong>
                    <p className="text-sm text-gray-600">
                      Monitor Core Web Vitals and other performance metrics.
                    </p>
                  </li>
                </ul>
              </div>
            </div>
          </TabsContent>
        </Tabs>

        <div className="mt-8 border-t pt-6">
          <h3 className="text-xl font-semibold mb-4">Performance Checklist</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="bg-gray-50 p-4 rounded-lg border border-gray-200">
              <h4 className="font-medium text-lg mb-2">Before Launch</h4>
              <ul className="space-y-1 list-disc pl-5">
                <li>Install and configure caching plugin</li>
                <li>Optimize images and implement lazy loading</li>
                <li>Minify and combine CSS/JS files</li>
                <li>Configure browser caching</li>
                <li>Implement GZIP compression</li>
                <li>Optimize database tables</li>
                <li>Configure PHP for optimal performance</li>
                <li>Set up a CDN</li>
                <li>Run performance tests and fix issues</li>
              </ul>
            </div>
            
            <div className="bg-gray-50 p-4 rounded-lg border border-gray-200">
              <h4 className="font-medium text-lg mb-2">Regular Maintenance</h4>
              <ul className="space-y-1 list-disc pl-5">
                <li>Monitor site performance weekly</li>
                <li>Clean database monthly</li>
                <li>Update plugins, themes, and core</li>
                <li>Review and optimize slow queries</li>
                <li>Audit plugin usage quarterly</li>
                <li>Check Core Web Vitals regularly</li>
                <li>Optimize new content and images</li>
                <li>Review server performance metrics</li>
                <li>Update caching configurations as needed</li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-8 flex justify-end">
          <Button className="flex items-center gap-2">
            <Download className="w-4 h-4" />
            Download Optimization Guide PDF
          </Button>
        </div>
      </CardContent>
    </Card>
  );
};

export default PerformanceOptimizationGuide;

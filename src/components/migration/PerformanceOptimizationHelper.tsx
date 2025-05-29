
import React, { useState, useCallback } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Download, Copy, CheckCircle, Zap, TrendingUp } from "lucide-react";

interface OptimizationConfig {
  cachingConfig: string;
  imageOptimization: string;
  databaseOptimization: string;
  cdnSetup: string;
  performanceMonitoring: string;
}

export default function PerformanceOptimizationHelper() {
  const [optimizationConfig, setOptimizationConfig] = useState<OptimizationConfig | null>(null);
  const [isGenerating, setIsGenerating] = useState(false);
  const [copiedStates, setCopiedStates] = useState<{ [key: string]: boolean }>({});

  const generateOptimizationConfig = useCallback((): OptimizationConfig => {
    const cachingConfig = `<?php
// WordPress Caching Configuration
// Add to wp-config.php or functions.php

// Enable WordPress built-in caching
define('WP_CACHE', true);
define('CACHE_EXPIRATION_TIME', 3600); // 1 hour

// Object caching with Redis
if (class_exists('Redis')) {
    $redis = new Redis();
    $redis->connect('127.0.0.1', 6379);
    wp_cache_init();
}

// Page caching configuration
function setup_page_caching() {
    // Cache headers for static assets
    if (!is_admin()) {
        $expires = 60 * 60 * 24 * 7; // 1 week
        header("Cache-Control: public, max-age=$expires");
        header("Expires: " . gmdate("D, d M Y H:i:s", time() + $expires) . " GMT");
    }
}
add_action('init', 'setup_page_caching');

// Database query caching
function cache_database_queries() {
    if (!defined('SAVEQUERIES')) {
        define('SAVEQUERIES', true);
    }
    
    // Cache expensive queries
    add_filter('posts_request', function($query) {
        $cache_key = 'query_' . md5($query);
        $cached_result = wp_cache_get($cache_key);
        
        if ($cached_result !== false) {
            return $cached_result;
        }
        
        // Cache for 1 hour
        wp_cache_set($cache_key, $query, '', 3600);
        return $query;
    });
}
add_action('init', 'cache_database_queries');

// Minify HTML output
function minify_html_output($buffer) {
    if (!is_admin()) {
        $buffer = preg_replace('/<!--(.|\s)*?-->/', '', $buffer);
        $buffer = preg_replace('/\s+/', ' ', $buffer);
        $buffer = preg_replace('/>\s+</', '><', $buffer);
    }
    return $buffer;
}

if (!is_admin()) {
    ob_start('minify_html_output');
}

// Nginx caching configuration
/*
Add to nginx.conf:

location ~* \.(jpg|jpeg|png|gif|ico|css|js)$ {
    expires 1y;
    add_header Cache-Control "public, immutable";
}

location / {
    try_files $uri $uri/ /index.php?$args;
    
    # Enable gzip compression
    gzip on;
    gzip_vary on;
    gzip_min_length 1024;
    gzip_types text/plain text/css text/xml text/javascript application/javascript application/xml+rss application/json;
}
*/
?>`;

    const imageOptimization = `<?php
// WordPress Image Optimization Configuration

// Enable WebP support
function add_webp_support($mimes) {
    $mimes['webp'] = 'image/webp';
    return $mimes;
}
add_filter('upload_mimes', 'add_webp_support');

// Automatic image compression
function compress_uploaded_images($file) {
    if (strpos($file['type'], 'image') !== false) {
        $image_path = $file['tmp_name'];
        $image_info = getimagesize($image_path);
        
        switch ($image_info['mime']) {
            case 'image/jpeg':
                $image = imagecreatefromjpeg($image_path);
                imagejpeg($image, $image_path, 85); // 85% quality
                break;
            case 'image/png':
                $image = imagecreatefrompng($image_path);
                imagepng($image, $image_path, 6); // Compression level 6
                break;
        }
        
        if (isset($image)) {
            imagedestroy($image);
        }
    }
    return $file;
}
add_filter('wp_handle_upload_prefilter', 'compress_uploaded_images');

// Lazy loading for images
function add_lazy_loading() {
    ?>
    <script>
    document.addEventListener('DOMContentLoaded', function() {
        const images = document.querySelectorAll('img[data-src]');
        const imageObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const img = entry.target;
                    img.src = img.dataset.src;
                    img.classList.remove('lazy');
                    imageObserver.unobserve(img);
                }
            });
        });
        
        images.forEach(img => imageObserver.observe(img));
    });
    </script>
    <style>
    img.lazy {
        opacity: 0;
        transition: opacity 0.3s;
    }
    img.lazy.loaded {
        opacity: 1;
    }
    </style>
    <?php
}
add_action('wp_footer', 'add_lazy_loading');

// Responsive images
function add_responsive_images($html, $post_id, $size, $permalink, $icon, $text) {
    if (strpos($html, 'img') !== false) {
        $html = str_replace('<img', '<img loading="lazy"', $html);
        
        // Add srcset for responsive images
        preg_match('/src="([^"]+)"/', $html, $matches);
        if (!empty($matches[1])) {
            $image_url = $matches[1];
            $image_id = attachment_url_to_postid($image_url);
            
            if ($image_id) {
                $srcset = wp_get_attachment_image_srcset($image_id, $size);
                if ($srcset) {
                    $html = str_replace('<img', '<img srcset="' . $srcset . '"', $html);
                }
            }
        }
    }
    return $html;
}
add_filter('wp_get_attachment_link', 'add_responsive_images', 10, 6);

// Image optimization with ImageMagick
function optimize_image_with_imagemagick($file_path) {
    if (extension_loaded('imagick')) {
        $image = new Imagick($file_path);
        
        // Strip metadata
        $image->stripImage();
        
        // Set compression quality
        $image->setImageCompressionQuality(85);
        
        // Optimize for web
        $image->setImageFormat('jpeg');
        $image->writeImage($file_path);
        $image->destroy();
    }
}
?>`;

    const databaseOptimization = `<?php
// WordPress Database Optimization

// Optimize database tables
function optimize_database_tables() {
    global $wpdb;
    
    // Get all WordPress tables
    $tables = $wpdb->get_results("SHOW TABLES", ARRAY_N);
    
    foreach ($tables as $table) {
        $table_name = $table[0];
        $wpdb->query("OPTIMIZE TABLE $table_name");
    }
}

// Clean up database regularly
function cleanup_database() {
    global $wpdb;
    
    // Remove spam comments
    $wpdb->query("DELETE FROM {$wpdb->comments} WHERE comment_approved = 'spam'");
    
    // Remove trashed posts
    $wpdb->query("DELETE FROM {$wpdb->posts} WHERE post_status = 'trash'");
    
    // Remove orphaned post meta
    $wpdb->query("DELETE pm FROM {$wpdb->postmeta} pm LEFT JOIN {$wpdb->posts} wp ON wp.ID = pm.post_id WHERE wp.ID IS NULL");
    
    // Remove orphaned comment meta
    $wpdb->query("DELETE cm FROM {$wpdb->commentmeta} cm LEFT JOIN {$wpdb->comments} wc ON wc.comment_ID = cm.comment_id WHERE wc.comment_ID IS NULL");
    
    // Remove expired transients
    $wpdb->query("DELETE FROM {$wpdb->options} WHERE option_name LIKE '_transient_%' AND option_value < UNIX_TIMESTAMP()");
}

// Schedule database optimization
if (!wp_next_scheduled('database_optimization')) {
    wp_schedule_event(time(), 'weekly', 'database_optimization');
}
add_action('database_optimization', 'optimize_database_tables');
add_action('database_optimization', 'cleanup_database');

// Optimize database queries
function optimize_database_queries() {
    // Disable post revisions or limit them
    define('WP_POST_REVISIONS', 3);
    
    // Increase memory limit for large queries
    ini_set('memory_limit', '256M');
    
    // Optimize WordPress queries
    add_action('pre_get_posts', function($query) {
        if (!is_admin() && $query->is_main_query()) {
            // Limit posts per page for better performance
            if (is_home()) {
                $query->set('posts_per_page', 10);
            }
            
            // Exclude unnecessary post types
            if (is_search()) {
                $query->set('post_type', array('post', 'page'));
            }
        }
    });
}
add_action('init', 'optimize_database_queries');

// Database indexing for better performance
function add_database_indexes() {
    global $wpdb;
    
    // Add indexes for common queries
    $indexes = array(
        "ALTER TABLE {$wpdb->posts} ADD INDEX idx_post_status_type (post_status, post_type)",
        "ALTER TABLE {$wpdb->postmeta} ADD INDEX idx_meta_key_value (meta_key, meta_value(10))",
        "ALTER TABLE {$wpdb->comments} ADD INDEX idx_comment_approved_date (comment_approved, comment_date_gmt)",
    );
    
    foreach ($indexes as $index) {
        $wpdb->query($index);
    }
}

// Run once to add indexes
// add_action('init', 'add_database_indexes');
?>`;

    const cdnSetup = `<?php
// CDN Configuration for WordPress

// CloudFlare CDN setup
function setup_cloudflare_cdn() {
    // Replace URLs with CDN URLs
    add_filter('wp_get_attachment_url', 'replace_with_cdn_url');
    add_filter('wp_get_attachment_image_src', 'replace_image_src_with_cdn');
    
    function replace_with_cdn_url($url) {
        $cdn_url = 'https://cdn.example.com'; // Replace with your CDN URL
        $site_url = get_site_url();
        
        return str_replace($site_url, $cdn_url, $url);
    }
    
    function replace_image_src_with_cdn($image) {
        if (is_array($image)) {
            $image[0] = replace_with_cdn_url($image[0]);
        }
        return $image;
    }
}

// AWS CloudFront CDN setup
function setup_aws_cloudfront() {
    define('CDN_URL', 'https://d1234567890.cloudfront.net');
    
    function rewrite_urls_for_cdn($content) {
        $site_url = get_site_url();
        $cdn_url = CDN_URL;
        
        // Replace static asset URLs
        $content = str_replace($site_url . '/wp-content/uploads/', $cdn_url . '/wp-content/uploads/', $content);
        $content = str_replace($site_url . '/wp-content/themes/', $cdn_url . '/wp-content/themes/', $content);
        $content = str_replace($site_url . '/wp-includes/', $cdn_url . '/wp-includes/', $content);
        
        return $content;
    }
    
    add_filter('the_content', 'rewrite_urls_for_cdn');
    add_filter('wp_get_attachment_url', 'rewrite_urls_for_cdn');
}

// Generic CDN implementation
class WordPress_CDN {
    private $cdn_url;
    private $site_url;
    
    public function __construct($cdn_url) {
        $this->cdn_url = rtrim($cdn_url, '/');
        $this->site_url = rtrim(get_site_url(), '/');
        
        add_action('init', array($this, 'init_cdn'));
    }
    
    public function init_cdn() {
        if (!is_admin()) {
            ob_start(array($this, 'rewrite_urls'));
        }
    }
    
    public function rewrite_urls($content) {
        // Only rewrite static assets
        $extensions = array('css', 'js', 'png', 'jpg', 'jpeg', 'gif', 'ico', 'svg', 'woff', 'woff2', 'ttf', 'eot');
        
        foreach ($extensions as $ext) {
            $pattern = '#' . preg_quote($this->site_url) . '([^"\'\\s]+\\.' . $ext . ')#i';
            $content = preg_replace($pattern, $this->cdn_url . '$1', $content);
        }
        
        return $content;
    }
}

// Initialize CDN (uncomment and configure)
// new WordPress_CDN('https://your-cdn-url.com');

// Preload critical resources
function preload_critical_resources() {
    ?>
    <link rel="preload" href="<?php echo get_template_directory_uri(); ?>/style.css" as="style">
    <link rel="preload" href="<?php echo get_template_directory_uri(); ?>/js/main.js" as="script">
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <?php
}
add_action('wp_head', 'preload_critical_resources', 1);
?>`;

    const performanceMonitoring = `<?php
// WordPress Performance Monitoring

// Performance monitoring class
class WordPress_Performance_Monitor {
    private $start_time;
    private $queries_count;
    private $memory_usage;
    
    public function __construct() {
        $this->start_time = microtime(true);
        $this->queries_count = get_num_queries();
        $this->memory_usage = memory_get_usage();
        
        add_action('wp_footer', array($this, 'display_performance_stats'));
        add_action('admin_footer', array($this, 'display_performance_stats'));
    }
    
    public function display_performance_stats() {
        if (current_user_can('administrator') && WP_DEBUG) {
            $end_time = microtime(true);
            $execution_time = round(($end_time - $this->start_time) * 1000, 2);
            $final_queries = get_num_queries();
            $queries_executed = $final_queries - $this->queries_count;
            $memory_used = round((memory_get_usage() - $this->memory_usage) / 1024 / 1024, 2);
            $peak_memory = round(memory_get_peak_usage() / 1024 / 1024, 2);
            
            echo "<!-- Performance Stats: 
            Execution Time: {$execution_time}ms
            Database Queries: {$queries_executed}
            Memory Used: {$memory_used}MB
            Peak Memory: {$peak_memory}MB
            -->";
            
            if (WP_DEBUG_DISPLAY) {
                echo "<div style='position:fixed;bottom:0;right:0;background:#000;color:#fff;padding:10px;font-size:12px;z-index:9999;'>
                    <strong>Performance:</strong><br>
                    Time: {$execution_time}ms<br>
                    Queries: {$queries_executed}<br>
                    Memory: {$memory_used}MB<br>
                    Peak: {$peak_memory}MB
                </div>";
            }
        }
    }
}

// Initialize performance monitoring
if (WP_DEBUG) {
    new WordPress_Performance_Monitor();
}

// Log slow queries
function log_slow_queries() {
    global $wpdb;
    
    if (defined('SAVEQUERIES') && SAVEQUERIES) {
        add_action('shutdown', function() use ($wpdb) {
            if (!empty($wpdb->queries)) {
                foreach ($wpdb->queries as $query) {
                    $query_time = $query[1];
                    if ($query_time > 0.1) { // Log queries slower than 100ms
                        error_log("Slow Query ({$query_time}s): " . $query[0]);
                    }
                }
            }
        });
    }
}
add_action('init', 'log_slow_queries');

// Monitor 404 errors
function monitor_404_errors() {
    if (is_404()) {
        $url = $_SERVER['REQUEST_URI'];
        $referer = isset($_SERVER['HTTP_REFERER']) ? $_SERVER['HTTP_REFERER'] : 'Direct';
        $user_agent = $_SERVER['HTTP_USER_AGENT'];
        
        error_log("404 Error: URL: $url, Referer: $referer, User Agent: $user_agent");
    }
}
add_action('wp', 'monitor_404_errors');

// Core Web Vitals monitoring
function add_core_web_vitals_monitoring() {
    ?>
    <script>
    // Largest Contentful Paint (LCP)
    new PerformanceObserver((entryList) => {
        for (const entry of entryList.getEntries()) {
            console.log('LCP:', entry.startTime);
            // Send to analytics
            if (typeof gtag !== 'undefined') {
                gtag('event', 'LCP', {
                    event_category: 'Web Vitals',
                    value: Math.round(entry.startTime),
                    non_interaction: true
                });
            }
        }
    }).observe({entryTypes: ['largest-contentful-paint']});
    
    // First Input Delay (FID)
    new PerformanceObserver((entryList) => {
        for (const entry of entryList.getEntries()) {
            console.log('FID:', entry.processingStart - entry.startTime);
            if (typeof gtag !== 'undefined') {
                gtag('event', 'FID', {
                    event_category: 'Web Vitals',
                    value: Math.round(entry.processingStart - entry.startTime),
                    non_interaction: true
                });
            }
        }
    }).observe({entryTypes: ['first-input']});
    
    // Cumulative Layout Shift (CLS)
    let clsValue = 0;
    new PerformanceObserver((entryList) => {
        for (const entry of entryList.getEntries()) {
            if (!entry.hadRecentInput) {
                clsValue += entry.value;
            }
        }
        console.log('CLS:', clsValue);
        if (typeof gtag !== 'undefined') {
            gtag('event', 'CLS', {
                event_category: 'Web Vitals',
                value: Math.round(clsValue * 1000),
                non_interaction: true
            });
        }
    }).observe({entryTypes: ['layout-shift']});
    </script>
    <?php
}
add_action('wp_footer', 'add_core_web_vitals_monitoring');
?>`;

    return {
      cachingConfig,
      imageOptimization,
      databaseOptimization,
      cdnSetup,
      performanceMonitoring
    };
  }, []);

  const generateConfig = useCallback(async () => {
    setIsGenerating(true);
    
    try {
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      const config = generateOptimizationConfig();
      setOptimizationConfig(config);
    } catch (error) {
      console.error('Config generation error:', error);
    } finally {
      setIsGenerating(false);
    }
  }, [generateOptimizationConfig]);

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
          <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center">
            <TrendingUp className="w-4 h-4 text-green-600" />
          </div>
          <span>Performance Optimization Helper</span>
          <Badge variant="secondary">Speed Boost</Badge>
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="text-center">
          <Button 
            onClick={generateConfig}
            disabled={isGenerating}
            className="w-full"
          >
            {isGenerating ? "Generating Optimization Config..." : "Generate Performance Optimization Code"}
          </Button>
        </div>

        {optimizationConfig && (
          <div className="space-y-6">
            <div className="flex items-center space-x-2 text-green-600">
              <CheckCircle className="w-5 h-5" />
              <span className="font-medium">Performance optimization code generated successfully!</span>
            </div>

            <Tabs defaultValue="caching" className="w-full">
              <TabsList className="grid w-full grid-cols-5">
                <TabsTrigger value="caching">Caching</TabsTrigger>
                <TabsTrigger value="images">Images</TabsTrigger>
                <TabsTrigger value="database">Database</TabsTrigger>
                <TabsTrigger value="cdn">CDN</TabsTrigger>
                <TabsTrigger value="monitoring">Monitoring</TabsTrigger>
              </TabsList>

              <TabsContent value="caching" className="space-y-4">
                <div className="bg-gray-50 p-4 rounded-lg">
                  <div className="flex items-center justify-between mb-2">
                    <h4 className="font-medium">Caching Configuration</h4>
                    <div className="flex space-x-2">
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => copyToClipboard(optimizationConfig.cachingConfig, 'caching')}
                      >
                        {copiedStates.caching ? <CheckCircle className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                      </Button>
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => downloadFile(optimizationConfig.cachingConfig, 'caching-config.php')}
                      >
                        <Download className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                  <pre className="text-sm bg-white p-3 rounded border overflow-x-auto max-h-96">
                    <code>{optimizationConfig.cachingConfig}</code>
                  </pre>
                </div>
              </TabsContent>

              <TabsContent value="images" className="space-y-4">
                <div className="bg-gray-50 p-4 rounded-lg">
                  <div className="flex items-center justify-between mb-2">
                    <h4 className="font-medium">Image Optimization</h4>
                    <div className="flex space-x-2">
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => copyToClipboard(optimizationConfig.imageOptimization, 'images')}
                      >
                        {copiedStates.images ? <CheckCircle className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                      </Button>
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => downloadFile(optimizationConfig.imageOptimization, 'image-optimization.php')}
                      >
                        <Download className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                  <pre className="text-sm bg-white p-3 rounded border overflow-x-auto max-h-96">
                    <code>{optimizationConfig.imageOptimization}</code>
                  </pre>
                </div>
              </TabsContent>

              <TabsContent value="database" className="space-y-4">
                <div className="bg-gray-50 p-4 rounded-lg">
                  <div className="flex items-center justify-between mb-2">
                    <h4 className="font-medium">Database Optimization</h4>
                    <div className="flex space-x-2">
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => copyToClipboard(optimizationConfig.databaseOptimization, 'database')}
                      >
                        {copiedStates.database ? <CheckCircle className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                      </Button>
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => downloadFile(optimizationConfig.databaseOptimization, 'database-optimization.php')}
                      >
                        <Download className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                  <pre className="text-sm bg-white p-3 rounded border overflow-x-auto max-h-96">
                    <code>{optimizationConfig.databaseOptimization}</code>
                  </pre>
                </div>
              </TabsContent>

              <TabsContent value="cdn" className="space-y-4">
                <div className="bg-gray-50 p-4 rounded-lg">
                  <div className="flex items-center justify-between mb-2">
                    <h4 className="font-medium">CDN Setup</h4>
                    <div className="flex space-x-2">
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => copyToClipboard(optimizationConfig.cdnSetup, 'cdn')}
                      >
                        {copiedStates.cdn ? <CheckCircle className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                      </Button>
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => downloadFile(optimizationConfig.cdnSetup, 'cdn-setup.php')}
                      >
                        <Download className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                  <pre className="text-sm bg-white p-3 rounded border overflow-x-auto max-h-96">
                    <code>{optimizationConfig.cdnSetup}</code>
                  </pre>
                </div>
              </TabsContent>

              <TabsContent value="monitoring" className="space-y-4">
                <div className="bg-gray-50 p-4 rounded-lg">
                  <div className="flex items-center justify-between mb-2">
                    <h4 className="font-medium">Performance Monitoring</h4>
                    <div className="flex space-x-2">
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => copyToClipboard(optimizationConfig.performanceMonitoring, 'monitoring')}
                      >
                        {copiedStates.monitoring ? <CheckCircle className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                      </Button>
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => downloadFile(optimizationConfig.performanceMonitoring, 'performance-monitoring.php')}
                      >
                        <Download className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                  <pre className="text-sm bg-white p-3 rounded border overflow-x-auto max-h-96">
                    <code>{optimizationConfig.performanceMonitoring}</code>
                  </pre>
                </div>
              </TabsContent>
            </Tabs>

            <div className="bg-green-50 p-4 rounded-lg border border-green-200">
              <div className="flex items-start space-x-3">
                <Zap className="w-5 h-5 text-green-600 mt-0.5" />
                <div className="text-sm text-green-800">
                  <h4 className="font-medium mb-2">Performance Optimization Checklist:</h4>
                  <ul className="list-disc list-inside space-y-1">
                    <li>Install and configure caching plugins (WP Super Cache, W3 Total Cache)</li>
                    <li>Set up Redis or Memcached for object caching</li>
                    <li>Optimize images with WebP format and lazy loading</li>
                    <li>Configure CDN for static assets delivery</li>
                    <li>Monitor Core Web Vitals and page load times</li>
                    <li>Optimize database queries and clean up regularly</li>
                    <li>Enable Gzip compression and browser caching</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
}

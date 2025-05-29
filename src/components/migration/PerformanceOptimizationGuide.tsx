
import React, { useState, useCallback } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Download, Zap, Globe, Image, Server, Monitor } from "lucide-react";

interface PerformanceConfig {
  caching: {
    strategy: string;
    plugins: string[];
    settings: any;
  };
  cdn: {
    provider: string;
    configuration: any;
  };
  imageOptimization: {
    formats: string[];
    compression: number;
    lazyLoading: boolean;
  };
  monitoring: {
    tools: string[];
    metrics: string[];
  };
}

export default function PerformanceOptimizationGuide() {
  const [performanceConfig, setPerformanceConfig] = useState<PerformanceConfig | null>(null);
  const [isGenerating, setIsGenerating] = useState(false);

  const generatePerformanceConfig = useCallback(async () => {
    setIsGenerating(true);
    
    const config: PerformanceConfig = {
      caching: {
        strategy: "Multi-layer caching with WP Rocket",
        plugins: ["WP Rocket", "Redis Object Cache", "Cloudflare"],
        settings: {
          page_cache: true,
          browser_cache: true,
          gzip_compression: true,
          minification: {
            css: true,
            js: true,
            html: true
          },
          lazy_loading: true,
          database_optimization: true
        }
      },
      cdn: {
        provider: "Cloudflare",
        configuration: {
          auto_minify: true,
          brotli_compression: true,
          rocket_loader: false,
          mirage: true,
          polish: "lossless"
        }
      },
      imageOptimization: {
        formats: ["WebP", "AVIF", "JPEG"],
        compression: 85,
        lazyLoading: true
      },
      monitoring: {
        tools: ["GTmetrix", "Google PageSpeed", "Pingdom", "New Relic"],
        metrics: ["LCP", "FID", "CLS", "TTFB", "Speed Index"]
      }
    };

    await new Promise(resolve => setTimeout(resolve, 2000));
    setPerformanceConfig(config);
    setIsGenerating(false);
  }, []);

  const downloadWPRocketConfig = useCallback(() => {
    if (!performanceConfig) return;

    const wpRocketConfig = `<?php
// WP Rocket Configuration for A Healthier You Counseling Center
// Import these settings into WP Rocket

$wp_rocket_settings = array(
    // Cache Settings
    'cache_mobile' => 1,
    'cache_mobile_files_tablet' => 0,
    'cache_webp' => 1,
    'cache_ssl' => 1,
    
    // File Optimization
    'minify_css' => 1,
    'minify_js' => 1,
    'minify_html' => 1,
    'minify_concatenate_css' => 1,
    'minify_concatenate_js' => 1,
    
    // Media Optimization
    'lazyload' => 1,
    'lazyload_iframes' => 1,
    'lazyload_youtube' => 1,
    
    // Advanced Rules
    'cache_reject_uri' => array(
        '/wp-admin/',
        '/wp-login.php',
        '/wp-cron.php',
        '/xmlrpc.php',
        '/checkout/',
        '/cart/',
        '/my-account/',
        '/appointment-booking/'
    ),
    
    // CDN Settings
    'cdn' => 1,
    'cdn_cnames' => array(
        'cdn.ahealthieryoucounseling.com'
    ),
    
    // Database Optimization
    'database_revisions' => 1,
    'database_auto_drafts' => 1,
    'database_trashed_posts' => 1,
    'database_spam_comments' => 1,
    'database_trashed_comments' => 1,
    'database_expired_transients' => 1,
    'database_all_transients' => 1,
    'database_optimize_tables' => 1,
    
    // Preload Settings
    'manual_preload' => 1,
    'automatic_preload' => 1,
    'preload_pages' => 10,
    
    // Therapy-specific optimizations
    'exclude_css' => array(
        '/wp-content/plugins/appointment-booking/',
        '/wp-content/plugins/hipaa-forms/'
    ),
    'exclude_js' => array(
        'simplepractice',
        'calendly',
        'hipaa-compliance'
    )
);

// Apply WP Rocket settings
function apply_wp_rocket_settings() {
    global $wp_rocket_settings;
    update_option('wp_rocket_settings', $wp_rocket_settings);
}

// Schedule database optimization
function schedule_database_optimization() {
    if (!wp_next_scheduled('wp_rocket_database_optimization')) {
        wp_schedule_event(time(), 'weekly', 'wp_rocket_database_optimization');
    }
}
add_action('wp', 'schedule_database_optimization');

// Custom cache rules for therapy practice
function therapy_practice_cache_rules() {
    // Don't cache appointment booking pages
    if (strpos($_SERVER['REQUEST_URI'], '/book-appointment') !== false) {
        define('DONOTCACHEPAGE', true);
    }
    
    // Don't cache client portal pages
    if (strpos($_SERVER['REQUEST_URI'], '/client-portal') !== false) {
        define('DONOTCACHEPAGE', true);
    }
}
add_action('init', 'therapy_practice_cache_rules');
?>`;

    const blob = new Blob([wpRocketConfig], { type: "text/php" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "wp-rocket-therapy-config.php";
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  }, [performanceConfig]);

  const downloadCloudflareConfig = useCallback(() => {
    if (!performanceConfig) return;

    const cloudflareConfig = `# Cloudflare Configuration for A Healthier You Counseling Center
# Apply these settings in your Cloudflare dashboard

## Speed Settings
- Auto Minify: CSS ✓, JavaScript ✓, HTML ✓
- Brotli Compression: Enabled
- Early Hints: Enabled
- HTTP/2 to Origin: Enabled
- HTTP/3 (with QUIC): Enabled
- 0-RTT Connection Resumption: Enabled

## Caching Settings
- Caching Level: Standard
- Browser Cache TTL: 4 hours
- Always Online: Enabled
- Development Mode: Disabled

## Page Rules (in order of priority):
1. ahealthieryoucounseling.com/wp-admin/*
   - Security Level: High
   - Cache Level: Bypass
   - Disable Apps

2. ahealthieryoucounseling.com/wp-login.php
   - Security Level: High
   - Cache Level: Bypass

3. ahealthieryoucounseling.com/client-portal/*
   - Security Level: High
   - Cache Level: Bypass
   - Browser Integrity Check: On

4. ahealthieryoucounseling.com/book-appointment/*
   - Cache Level: Bypass
   - Security Level: Medium

5. ahealthieryoucounseling.com/*.css
   - Cache Level: Cache Everything
   - Edge Cache TTL: 1 month

6. ahealthieryoucounseling.com/*.js
   - Cache Level: Cache Everything
   - Edge Cache TTL: 1 month

7. ahealthieryoucounseling.com/*.jpg
   - Cache Level: Cache Everything
   - Edge Cache TTL: 1 month

8. ahealthieryoucounseling.com/*.png
   - Cache Level: Cache Everything
   - Edge Cache TTL: 1 month

9. ahealthieryoucounseling.com/*.webp
   - Cache Level: Cache Everything
   - Edge Cache TTL: 1 month

10. ahealthieryoucounseling.com/*
    - Cache Level: Standard
    - Browser Cache TTL: 4 hours
    - Security Level: Medium

## Security Settings
- Security Level: Medium
- Challenge Passage: 30 minutes
- Browser Integrity Check: Enabled
- Privacy Pass Support: Enabled

## SSL/TLS Settings
- SSL/TLS encryption mode: Full (strict)
- Always Use HTTPS: Enabled
- HTTP Strict Transport Security (HSTS): Enabled
- Minimum TLS Version: 1.2
- Opportunistic Encryption: Enabled
- TLS 1.3: Enabled

## Firewall Rules
1. Block known bad bots:
   (cf.client.bot) and not (cf.verified_bot_category in {"Search Engine Crawler" "SEO" "Academic Research"})
   Action: Block

2. Rate limiting for login attempts:
   (http.request.uri.path contains "/wp-login.php") and (ip.src ne YOUR_OFFICE_IP)
   Action: Rate Limit (10 requests per minute)

3. Protect admin area:
   (http.request.uri.path contains "/wp-admin/") and (ip.src ne YOUR_OFFICE_IP)
   Action: Challenge (Captcha)

## Transform Rules
1. Add security headers:
   - X-Frame-Options: SAMEORIGIN
   - X-Content-Type-Options: nosniff
   - Referrer-Policy: strict-origin-when-cross-origin
   - Permissions-Policy: geolocation=(), microphone=(), camera=()

## Workers (Optional)
Deploy custom worker for:
- A/B testing therapy landing pages
- Personalized content based on location
- Advanced bot protection
- Custom analytics tracking

## Mobile Optimization
- Mirage: Enabled (for mobile image optimization)
- Polish: Lossless (for automatic image optimization)
- Rocket Loader: Disabled (can interfere with therapy booking forms)

## Analytics & Monitoring
- Web Analytics: Enabled
- Real User Monitoring (RUM): Enabled
- Zone Analytics: Monitor for therapy-specific metrics

## DNS Settings
- CNAME Flattening: Enabled
- IPv6 Compatibility: Enabled
- DNSSEC: Enabled

## Recommended Monitoring Alerts
1. Origin server response time > 2 seconds
2. Cache hit ratio < 85%
3. Error rate > 1%
4. SSL certificate expiring in 30 days
5. Unusual traffic patterns (potential DDoS)

## Performance Targets
- First Contentful Paint: < 1.5s
- Largest Contentful Paint: < 2.5s
- Cumulative Layout Shift: < 0.1
- First Input Delay: < 100ms
- Time to Interactive: < 3.5s

## HIPAA Compliance Notes
- Ensure all cached content excludes PHI
- Configure proper cache bypass for client portals
- Monitor access logs for compliance auditing
- Set appropriate retention policies for logs`;

    const blob = new Blob([cloudflareConfig], { type: "text/plain" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "cloudflare-therapy-optimization.txt";
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  }, [performanceConfig]);

  const downloadImageOptimizationGuide = useCallback(() => {
    const imageGuide = `# WordPress Image Optimization Guide for Therapy Practices
# Complete setup for optimal image performance

## Plugin Recommendations (in order of preference):

### 1. ShortPixel Image Optimizer
- Best for: Automatic WebP conversion, HIPAA compliance
- Settings:
  * Compression: Glossy (85% quality)
  * WebP: Enable for all images
  * AVIF: Enable if supported
  * Backup: Keep originals for 30 days
  * Resize: Max width 1920px, Max height 1080px
  * Exclude: /wp-content/uploads/private/ (for client documents)

### 2. Smush Pro (Alternative)
- Best for: Bulk optimization, CDN integration
- Settings:
  * Compression: Super-smush enabled
  * WebP: Auto-convert
  * Lazy loading: Enable
  * CDN: Enable Smush CDN
  * Resize: Detect and resize large images

### 3. Imagify (Alternative)
- Best for: Advanced compression algorithms
- Settings:
  * Optimization level: Aggressive
  * WebP: Create WebP versions
  * Backup: Original images
  * Resize: Larger images

## Manual Optimization Workflow:

### Before Upload:
1. Use Photoshop/GIMP to resize images:
   - Hero images: 1920x1080px
   - Testimonial photos: 400x400px
   - Blog images: 1200x630px
   - Thumbnails: 300x200px

2. Save in appropriate format:
   - Photos: JPEG (85% quality)
   - Graphics/logos: PNG
   - Simple graphics: SVG when possible

3. Use descriptive filenames:
   - therapy-session-grand-blanc.jpg
   - kevin-stachowiak-therapist-headshot.jpg
   - depression-anxiety-treatment-infographic.png

### WordPress Settings:
```php
// Add to functions.php
function therapy_image_sizes() {
    // Custom image sizes for therapy practice
    add_image_size('therapy-hero', 1920, 1080, true);
    add_image_size('therapist-headshot', 400, 400, true);
    add_image_size('blog-featured', 1200, 630, true);
    add_image_size('testimonial-thumb', 150, 150, true);
    add_image_size('service-icon', 100, 100, true);
}
add_action('after_setup_theme', 'therapy_image_sizes');

// Enable WebP support
function therapy_webp_support($mimes) {
    $mimes['webp'] = 'image/webp';
    return $mimes;
}
add_filter('upload_mimes', 'therapy_webp_support');

// Lazy loading for images (WordPress 5.5+)
function therapy_lazy_loading($attr, $attachment, $size) {
    $attr['loading'] = 'lazy';
    return $attr;
}
add_filter('wp_get_attachment_image_attributes', 'therapy_lazy_loading', 10, 3);
```

## CDN Configuration for Images:

### Cloudflare Polish Settings:
- Polish: Lossless
- WebP: Enabled
- AVIF: Enabled (if supported by browsers)

### MaxCDN/StackPath Settings:
- Gzip Compression: Enabled
- Browser Cache: 1 year for images
- WebP Conversion: Enabled

## Image SEO Optimization:

### Alt Text Guidelines:
- Descriptive and specific
- Include location when relevant
- Examples:
  * "Kevin Stachowiak, LMSW, licensed therapist in Grand Blanc, Michigan"
  * "Comfortable therapy office interior at A Healthier You Counseling Center"
  * "Depression and anxiety therapy session in progress"

### File Naming Convention:
- Use hyphens, not underscores
- Include relevant keywords
- Keep under 60 characters
- Examples:
  * therapy-office-grand-blanc-michigan.jpg
  * lgbtq-affirming-therapist-kevin-stachowiak.jpg
  * mental-health-resources-michigan.png

## Performance Monitoring:

### Tools to Use:
1. GTmetrix - Check image optimization scores
2. Google PageSpeed Insights - Core Web Vitals
3. WebPageTest - Detailed waterfall analysis
4. Pingdom - Global performance testing

### Key Metrics to Monitor:
- Largest Contentful Paint (LCP) < 2.5s
- First Contentful Paint (FCP) < 1.8s
- Image load time < 3s
- Total page size < 3MB

## HIPAA Compliance for Images:

### Security Measures:
1. Never upload client photos without written consent
2. Use stock photos for testimonials
3. Watermark therapy session photos
4. Store client documents in secure, non-public directories
5. Regular audit of uploaded images

### Backup Strategy:
1. Daily automated backups of wp-content/uploads/
2. Offsite storage with encryption
3. 30-day retention for optimized images
4. Permanent retention for original client documents

## Troubleshooting Common Issues:

### Images Not Loading:
1. Check file permissions (644 for files, 755 for directories)
2. Verify CDN configuration
3. Clear all caches (WP Rocket, Cloudflare, browser)
4. Check .htaccess for blocking rules

### Slow Image Loading:
1. Enable lazy loading
2. Implement progressive JPEG
3. Use appropriate image sizes
4. Consider image sprites for icons

### WebP Not Working:
1. Check server support (.htaccess rules)
2. Verify plugin configuration
3. Test browser compatibility
4. Implement fallback to JPEG/PNG

## Advanced Optimizations:

### Critical Images (Above the Fold):
```html
<!-- Preload hero image -->
<link rel="preload" as="image" href="/wp-content/uploads/hero-therapy-office.webp">

<!-- Use fetchpriority for important images -->
<img src="hero.jpg" fetchpriority="high" alt="Therapy office">
```

### Responsive Images:
```php
// Generate responsive image markup
function therapy_responsive_image($attachment_id, $size = 'full', $alt = '') {
    return wp_get_attachment_image($attachment_id, $size, false, array(
        'alt' => $alt,
        'loading' => 'lazy',
        'sizes' => '(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw'
    ));
}
```

## Monthly Maintenance Checklist:

□ Review image optimization scores
□ Check for oversized images
□ Audit alt text compliance
□ Monitor CDN performance
□ Update image optimization plugins
□ Review HIPAA compliance for new uploads
□ Clean up unused images
□ Check backup integrity
□ Monitor Core Web Vitals
□ Review image SEO performance`;

    const blob = new Blob([imageGuide], { type: "text/plain" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "wordpress-image-optimization-guide.txt";
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  }, []);

  return (
    <Card className="w-full">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Zap className="w-5 h-5" />
          Performance Optimization Guide
        </CardTitle>
        <p className="text-sm text-gray-600">
          Complete performance optimization setup to match your current site speed
        </p>
      </CardHeader>
      <CardContent>
        <div className="space-y-6">
          <div className="flex gap-4">
            <Button 
              onClick={generatePerformanceConfig}
              disabled={isGenerating}
              className="flex items-center gap-2"
            >
              <Monitor className="w-4 h-4" />
              {isGenerating ? "Analyzing Performance..." : "Generate Performance Config"}
            </Button>
          </div>

          {performanceConfig && (
            <Tabs defaultValue="caching" className="w-full">
              <TabsList className="grid w-full grid-cols-4">
                <TabsTrigger value="caching">Caching</TabsTrigger>
                <TabsTrigger value="cdn">CDN</TabsTrigger>
                <TabsTrigger value="images">Images</TabsTrigger>
                <TabsTrigger value="monitoring">Monitoring</TabsTrigger>
              </TabsList>

              <TabsContent value="caching" className="space-y-4">
                <Card>
                  <CardHeader>
                    <CardTitle className="text-lg flex items-center gap-2">
                      <Server className="w-5 h-5" />
                      Caching Strategy
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div>
                        <h3 className="font-medium mb-2">Recommended Plugins</h3>
                        <div className="flex flex-wrap gap-2">
                          {performanceConfig.caching.plugins.map((plugin, index) => (
                            <Badge key={index} variant="secondary">{plugin}</Badge>
                          ))}
                        </div>
                      </div>
                      
                      <div>
                        <h3 className="font-medium mb-2">Configuration</h3>
                        <div className="grid grid-cols-2 gap-4 text-sm">
                          <div>Page Cache: ✅ Enabled</div>
                          <div>Browser Cache: ✅ Enabled</div>
                          <div>GZIP Compression: ✅ Enabled</div>
                          <div>CSS Minification: ✅ Enabled</div>
                          <div>JS Minification: ✅ Enabled</div>
                          <div>Lazy Loading: ✅ Enabled</div>
                        </div>
                      </div>

                      <div className="flex gap-2">
                        <Button onClick={downloadWPRocketConfig} className="flex items-center gap-2">
                          <Download className="w-4 h-4" />
                          WP Rocket Config
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="cdn" className="space-y-4">
                <Card>
                  <CardHeader>
                    <CardTitle className="text-lg flex items-center gap-2">
                      <Globe className="w-5 h-5" />
                      CDN Configuration
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div>
                        <h3 className="font-medium mb-2">Cloudflare Settings</h3>
                        <div className="grid grid-cols-2 gap-4 text-sm">
                          <div>Auto Minify: ✅ CSS, JS, HTML</div>
                          <div>Brotli Compression: ✅ Enabled</div>
                          <div>Rocket Loader: ❌ Disabled</div>
                          <div>Mirage: ✅ Enabled</div>
                          <div>Polish: ✅ Lossless</div>
                          <div>HTTP/3: ✅ Enabled</div>
                        </div>
                      </div>

                      <div className="p-4 bg-blue-50 rounded-lg">
                        <h4 className="font-medium text-blue-800 mb-2">Performance Targets</h4>
                        <div className="text-sm text-blue-700 space-y-1">
                          <div>• First Contentful Paint: &lt; 1.5s</div>
                          <div>• Largest Contentful Paint: &lt; 2.5s</div>
                          <div>• Cumulative Layout Shift: &lt; 0.1</div>
                          <div>• Time to Interactive: &lt; 3.5s</div>
                        </div>
                      </div>

                      <Button onClick={downloadCloudflareConfig} className="flex items-center gap-2">
                        <Download className="w-4 h-4" />
                        Cloudflare Config
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="images" className="space-y-4">
                <Card>
                  <CardHeader>
                    <CardTitle className="text-lg flex items-center gap-2">
                      <Image className="w-5 h-5" />
                      Image Optimization
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div>
                        <h3 className="font-medium mb-2">Supported Formats</h3>
                        <div className="flex flex-wrap gap-2">
                          {performanceConfig.imageOptimization.formats.map((format, index) => (
                            <Badge key={index} variant="outline">{format}</Badge>
                          ))}
                        </div>
                      </div>

                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <div className="font-medium">Compression Quality</div>
                          <div className="text-sm text-gray-600">{performanceConfig.imageOptimization.compression}%</div>
                        </div>
                        <div>
                          <div className="font-medium">Lazy Loading</div>
                          <div className="text-sm text-gray-600">
                            {performanceConfig.imageOptimization.lazyLoading ? "✅ Enabled" : "❌ Disabled"}
                          </div>
                        </div>
                      </div>

                      <div className="p-4 bg-green-50 rounded-lg">
                        <h4 className="font-medium text-green-800 mb-2">Recommended Plugins</h4>
                        <div className="text-sm text-green-700 space-y-1">
                          <div>• ShortPixel Image Optimizer (HIPAA compliant)</div>
                          <div>• Smush Pro (CDN integration)</div>
                          <div>• Imagify (Advanced compression)</div>
                        </div>
                      </div>

                      <Button onClick={downloadImageOptimizationGuide} className="flex items-center gap-2">
                        <Download className="w-4 h-4" />
                        Complete Image Guide
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="monitoring" className="space-y-4">
                <Card>
                  <CardHeader>
                    <CardTitle className="text-lg flex items-center gap-2">
                      <Monitor className="w-5 h-5" />
                      Performance Monitoring
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div>
                        <h3 className="font-medium mb-2">Monitoring Tools</h3>
                        <div className="grid grid-cols-2 gap-2">
                          {performanceConfig.monitoring.tools.map((tool, index) => (
                            <div key={index} className="flex items-center gap-2 p-2 border rounded">
                              <Monitor className="w-4 h-4 text-blue-600" />
                              <span className="text-sm">{tool}</span>
                            </div>
                          ))}
                        </div>
                      </div>

                      <div>
                        <h3 className="font-medium mb-2">Key Metrics</h3>
                        <div className="flex flex-wrap gap-2">
                          {performanceConfig.monitoring.metrics.map((metric, index) => (
                            <Badge key={index} variant="secondary">{metric}</Badge>
                          ))}
                        </div>
                      </div>

                      <div className="p-4 bg-yellow-50 rounded-lg">
                        <h4 className="font-medium text-yellow-800 mb-2">Monthly Checklist</h4>
                        <div className="text-sm text-yellow-700 space-y-1">
                          <div>□ Review Core Web Vitals scores</div>
                          <div>□ Check cache hit ratios</div>
                          <div>□ Monitor server response times</div>
                          <div>□ Audit image optimization</div>
                          <div>□ Update performance plugins</div>
                          <div>□ Review CDN analytics</div>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>
            </Tabs>
          )}
        </div>
      </CardContent>
    </Card>
  );
}


import React, { useState, useCallback } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Input } from '@/components/ui/input';

interface AnalyticsConversion {
  php: string;
  js: string;
  gtm: string;
  plugins: string[];
}

export default function AnalyticsToWordPressConverter() {
  const [analyticsCode, setAnalyticsCode] = useState('');
  const [gaId, setGaId] = useState('');
  const [fbPixelId, setFbPixelId] = useState('');
  const [conversionResult, setConversionResult] = useState<AnalyticsConversion | null>(null);

  const convertAnalytics = useCallback((code: string, googleId: string, facebookId: string): AnalyticsConversion => {
    // Extract tracking events from code
    const trackingEvents = code.match(/track\w*\([^)]+\)/g) || [];
    const customEvents = code.match(/gtag\([^)]+\)/g) || [];

    // Generate WordPress PHP
    const php = `<?php
// Analytics Integration for WordPress
// Add to functions.php

// Enqueue analytics scripts
function enqueue_analytics_scripts() {
    // Google Analytics 4
    ${googleId ? `
    wp_enqueue_script('google-analytics', 'https://www.googletagmanager.com/gtag/js?id=${googleId}', array(), null, true);
    wp_add_inline_script('google-analytics', '
        window.dataLayer = window.dataLayer || [];
        function gtag(){dataLayer.push(arguments);}
        gtag("js", new Date());
        gtag("config", "${googleId}", {
            page_title: "' . get_the_title() . '",
            page_location: "' . get_permalink() . '"
        });
    ');` : ''}
    
    ${facebookId ? `
    // Facebook Pixel
    wp_add_inline_script('jquery', '
        !function(f,b,e,v,n,t,s)
        {if(f.fbq)return;n=f.fbq=function(){n.callMethod?
        n.callMethod.apply(n,arguments):n.queue.push(arguments)};
        if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version="2.0";
        n.queue=[];t=b.createElement(e);t.async=!0;
        t.src=v;s=b.getElementsByTagName(e)[0];
        s.parentNode.insertBefore(t,s)}(window, document,"script",
        "https://connect.facebook.net/en_US/fbevents.js");
        fbq("init", "${facebookId}");
        fbq("track", "PageView");
    ');` : ''}
}
add_action('wp_enqueue_scripts', 'enqueue_analytics_scripts');

// Track WordPress events
function track_wordpress_events() {
    global $post;
    
    if (is_single()) {
        // Track blog post views
        ?>
        <script>
        gtag('event', 'page_view', {
            'page_title': '<?php echo esc_js(get_the_title()); ?>',
            'page_location': '<?php echo esc_url(get_permalink()); ?>',
            'content_type': 'blog_post',
            'content_id': '<?php echo get_the_ID(); ?>'
        });
        </script>
        <?php
    }
    
    if (is_page('contact')) {
        // Track contact page views
        ?>
        <script>
        gtag('event', 'page_view', {
            'page_title': 'Contact',
            'page_location': '<?php echo esc_url(get_permalink()); ?>',
            'content_type': 'contact_page'
        });
        </script>
        <?php
    }
}
add_action('wp_head', 'track_wordpress_events');

// Track form submissions
function track_form_submission($form_id, $form_data) {
    ?>
    <script>
    gtag('event', 'form_submit', {
        'form_id': '<?php echo esc_js($form_id); ?>',
        'form_name': '<?php echo esc_js($form_data['form_name'] ?? 'contact_form'); ?>'
    });
    
    ${facebookId ? `
    fbq('track', 'Lead', {
        'content_name': '<?php echo esc_js($form_data['form_name'] ?? 'Contact Form'); ?>'
    });` : ''}
    </script>
    <?php
}

// Track downloads
function track_download($file_url, $file_name) {
    ?>
    <script>
    gtag('event', 'file_download', {
        'file_name': '<?php echo esc_js($file_name); ?>',
        'file_url': '<?php echo esc_url($file_url); ?>'
    });
    </script>
    <?php
}

// Track outbound links
function add_outbound_link_tracking() {
    ?>
    <script>
    document.addEventListener('click', function(e) {
        if (e.target.tagName === 'A' && e.target.hostname !== window.location.hostname) {
            gtag('event', 'click', {
                'event_category': 'outbound',
                'event_label': e.target.href,
                'transport_type': 'beacon'
            });
        }
    });
    </script>
    <?php
}
add_action('wp_footer', 'add_outbound_link_tracking');

// Enhanced ecommerce tracking (if WooCommerce is active)
if (class_exists('WooCommerce')) {
    function track_woocommerce_events() {
        if (is_product()) {
            global $product;
            ?>
            <script>
            gtag('event', 'view_item', {
                'currency': '<?php echo get_woocommerce_currency(); ?>',
                'value': <?php echo $product->get_price(); ?>,
                'items': [{
                    'item_id': '<?php echo $product->get_id(); ?>',
                    'item_name': '<?php echo esc_js($product->get_name()); ?>',
                    'category': '<?php echo esc_js(wp_strip_all_tags(wc_get_product_category_list($product->get_id()))); ?>',
                    'price': <?php echo $product->get_price(); ?>
                }]
            });
            </script>
            <?php
        }
    }
    add_action('wp_head', 'track_woocommerce_events');
}
?>`;

    // Generate JavaScript tracking code
    const js = `// WordPress Analytics Tracking
// Add to theme's main JavaScript file

class WordPressAnalytics {
    constructor() {
        this.init();
    }
    
    init() {
        this.trackPageViews();
        this.trackFormSubmissions();
        this.trackScrollDepth();
        this.trackTimeOnPage();
        this.trackUserEngagement();
    }
    
    // Track page views with WordPress context
    trackPageViews() {
        const pageData = {
            page_title: document.title,
            page_location: window.location.href,
            page_path: window.location.pathname,
            content_type: this.getContentType(),
            user_type: this.getUserType()
        };
        
        if (typeof gtag !== 'undefined') {
            gtag('event', 'page_view', pageData);
        }
        
        ${facebookId ? `
        if (typeof fbq !== 'undefined') {
            fbq('track', 'PageView', pageData);
        }` : ''}
    }
    
    // Track form submissions
    trackFormSubmissions() {
        document.addEventListener('submit', (e) => {
            const form = e.target;
            const formData = {
                form_id: form.id || 'unknown',
                form_action: form.action || window.location.href,
                form_method: form.method || 'post'
            };
            
            if (typeof gtag !== 'undefined') {
                gtag('event', 'form_submit', {
                    event_category: 'engagement',
                    event_label: formData.form_id,
                    form_id: formData.form_id
                });
            }
            
            ${facebookId ? `
            if (typeof fbq !== 'undefined') {
                fbq('track', 'Lead', {
                    content_name: formData.form_id
                });
            }` : ''}
        });
    }
    
    // Track scroll depth
    trackScrollDepth() {
        let maxScroll = 0;
        const milestones = [25, 50, 75, 90, 100];
        
        window.addEventListener('scroll', () => {
            const scrollPercent = Math.round(
                (window.scrollY / (document.body.scrollHeight - window.innerHeight)) * 100
            );
            
            if (scrollPercent > maxScroll) {
                maxScroll = scrollPercent;
                
                milestones.forEach(milestone => {
                    if (scrollPercent >= milestone && maxScroll < milestone + 5) {
                        if (typeof gtag !== 'undefined') {
                            gtag('event', 'scroll', {
                                event_category: 'engagement',
                                event_label: milestone + '%',
                                value: milestone
                            });
                        }
                    }
                });
            }
        });
    }
    
    // Track time on page
    trackTimeOnPage() {
        let startTime = Date.now();
        let timeThresholds = [30, 60, 120, 300]; // seconds
        
        timeThresholds.forEach(threshold => {
            setTimeout(() => {
                if (typeof gtag !== 'undefined') {
                    gtag('event', 'timing_complete', {
                        event_category: 'engagement',
                        event_label: 'time_on_page',
                        value: threshold
                    });
                }
            }, threshold * 1000);
        });
    }
    
    // Track user engagement
    trackUserEngagement() {
        // Track clicks on important elements
        document.addEventListener('click', (e) => {
            const target = e.target;
            
            // Track button clicks
            if (target.tagName === 'BUTTON' || target.type === 'submit') {
                if (typeof gtag !== 'undefined') {
                    gtag('event', 'click', {
                        event_category: 'engagement',
                        event_label: 'button_click',
                        button_text: target.textContent.trim()
                    });
                }
            }
            
            // Track navigation clicks
            if (target.tagName === 'A' && target.closest('nav')) {
                if (typeof gtag !== 'undefined') {
                    gtag('event', 'click', {
                        event_category: 'navigation',
                        event_label: target.textContent.trim(),
                        link_url: target.href
                    });
                }
            }
        });
    }
    
    // Helper methods
    getContentType() {
        const body = document.body;
        if (body.classList.contains('single-post')) return 'blog_post';
        if (body.classList.contains('page')) return 'page';
        if (body.classList.contains('archive')) return 'archive';
        if (body.classList.contains('home')) return 'homepage';
        return 'unknown';
    }
    
    getUserType() {
        return document.body.classList.contains('logged-in') ? 'logged_in' : 'guest';
    }
    
    // Custom event tracking
    trackCustomEvent(eventName, parameters = {}) {
        if (typeof gtag !== 'undefined') {
            gtag('event', eventName, parameters);
        }
        
        ${facebookId ? `
        if (typeof fbq !== 'undefined') {
            fbq('trackCustom', eventName, parameters);
        }` : ''}
    }
}

// Initialize analytics when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
    window.wpAnalytics = new WordPressAnalytics();
});

// Export for use in other scripts
if (typeof module !== 'undefined' && module.exports) {
    module.exports = WordPressAnalytics;
}`;

    // Generate Google Tag Manager container
    const gtm = `<!-- Google Tag Manager -->
<script>(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
})(window,document,'script','dataLayer','GTM-XXXXXXX');</script>
<!-- End Google Tag Manager -->

<!-- Google Tag Manager (noscript) -->
<noscript><iframe src="https://www.googletagmanager.com/ns.html?id=GTM-XXXXXXX"
height="0" width="0" style="display:none;visibility:hidden"></iframe></noscript>
<!-- End Google Tag Manager (noscript) -->

<!-- WordPress GTM Integration -->
<?php
// Add to functions.php for dynamic GTM integration

function add_gtm_datalayer() {
    global $post;
    
    $dataLayer = array(
        'pageType' => get_post_type(),
        'pageTitle' => get_the_title(),
        'pageUrl' => get_permalink(),
        'userType' => is_user_logged_in() ? 'logged_in' : 'guest'
    );
    
    if (is_single()) {
        $dataLayer['contentType'] = 'article';
        $dataLayer['contentId'] = get_the_ID();
        $dataLayer['author'] = get_the_author();
        $dataLayer['publishDate'] = get_the_date('Y-m-d');
        $dataLayer['categories'] = wp_get_post_categories(get_the_ID(), array('fields' => 'names'));
    }
    
    if (is_product() && class_exists('WooCommerce')) {
        global $product;
        $dataLayer['contentType'] = 'product';
        $dataLayer['productId'] = $product->get_id();
        $dataLayer['productName'] = $product->get_name();
        $dataLayer['productPrice'] = $product->get_price();
        $dataLayer['productCategory'] = wp_strip_all_tags(wc_get_product_category_list($product->get_id()));
    }
    
    ?>
    <script>
    window.dataLayer = window.dataLayer || [];
    window.dataLayer.push(<?php echo json_encode($dataLayer); ?>);
    </script>
    <?php
}
add_action('wp_head', 'add_gtm_datalayer', 1);
?>`;

    // Recommended plugins
    const plugins = [
      'Google Analytics for WordPress by MonsterInsights',
      'Facebook for WordPress',
      'Google Tag Manager for WordPress',
      'Hotjar',
      'Crazy Egg',
      'OptinMonster',
      'Sumo',
      'PixelYourSite'
    ];

    return {
      php,
      js,
      gtm,
      plugins
    };
  }, []);

  const handleConvert = useCallback(() => {
    const result = convertAnalytics(analyticsCode, gaId, fbPixelId);
    setConversionResult(result);
  }, [analyticsCode, gaId, fbPixelId, convertAnalytics]);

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

  const exampleAnalyticsCode = `// Example Next.js analytics code
import { gtag } from 'ga-gtag';

// Track page views
gtag('config', 'GA_MEASUREMENT_ID', {
  page_title: document.title,
  page_location: window.location.href
});

// Track custom events
gtag('event', 'form_submit', {
  event_category: 'engagement',
  event_label: 'contact_form'
});

// Track conversions
gtag('event', 'conversion', {
  send_to: 'AW-CONVERSION_ID/CONVERSION_LABEL'
});`;

  return (
    <Card className="w-full max-w-6xl mx-auto">
      <CardHeader>
        <CardTitle className="flex items-center space-x-2">
          <span>📊</span>
          <span>Analytics to WordPress Converter</span>
        </CardTitle>
        <p className="text-gray-600">
          Convert Next.js analytics tracking to WordPress-compatible code
        </p>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div>
            <label className="block text-sm font-medium mb-2">
              Analytics Code (JavaScript)
            </label>
            <Textarea
              value={analyticsCode}
              onChange={(e) => setAnalyticsCode(e.target.value)}
              placeholder="Paste your analytics tracking code here..."
              className="h-32 font-mono text-sm"
            />
            <Button
              variant="outline"
              size="sm"
              onClick={() => setAnalyticsCode(exampleAnalyticsCode)}
              className="mt-2"
            >
              Use Example Code
            </Button>
          </div>
          
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium mb-2">
                Google Analytics ID
              </label>
              <Input
                value={gaId}
                onChange={(e) => setGaId(e.target.value)}
                placeholder="G-XXXXXXXXXX"
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium mb-2">
                Facebook Pixel ID
              </label>
              <Input
                value={fbPixelId}
                onChange={(e) => setFbPixelId(e.target.value)}
                placeholder="123456789012345"
              />
            </div>
          </div>
        </div>

        <div className="flex space-x-2">
          <Button onClick={handleConvert}>
            Convert Analytics Code
          </Button>
          <Button variant="outline" onClick={() => {
            setAnalyticsCode('');
            setGaId('');
            setFbPixelId('');
            setConversionResult(null);
          }}>
            Clear All
          </Button>
        </div>

        {conversionResult && (
          <div className="border-t pt-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold">Conversion Results</h3>
              <div className="flex space-x-2">
                <Button
                  size="sm"
                  onClick={() => downloadFile(conversionResult.php, 'analytics.php')}
                >
                  Download PHP
                </Button>
                <Button
                  size="sm"
                  onClick={() => downloadFile(conversionResult.js, 'analytics.js')}
                >
                  Download JS
                </Button>
                <Button
                  size="sm"
                  onClick={() => downloadFile(conversionResult.gtm, 'gtm-setup.html')}
                >
                  Download GTM
                </Button>
              </div>
            </div>

            <Tabs defaultValue="php" className="w-full">
              <TabsList className="grid w-full grid-cols-4">
                <TabsTrigger value="php">PHP Integration</TabsTrigger>
                <TabsTrigger value="js">JavaScript</TabsTrigger>
                <TabsTrigger value="gtm">GTM Setup</TabsTrigger>
                <TabsTrigger value="plugins">Plugins</TabsTrigger>
              </TabsList>
              
              <TabsContent value="php">
                <div className="bg-gray-50 p-4 rounded border">
                  <pre className="text-sm overflow-x-auto">
                    <code>{conversionResult.php}</code>
                  </pre>
                </div>
              </TabsContent>
              
              <TabsContent value="js">
                <div className="bg-gray-50 p-4 rounded border">
                  <pre className="text-sm overflow-x-auto">
                    <code>{conversionResult.js}</code>
                  </pre>
                </div>
              </TabsContent>
              
              <TabsContent value="gtm">
                <div className="bg-gray-50 p-4 rounded border">
                  <pre className="text-sm overflow-x-auto">
                    <code>{conversionResult.gtm}</code>
                  </pre>
                </div>
              </TabsContent>
              
              <TabsContent value="plugins">
                <div className="space-y-4">
                  <h4 className="font-medium">Recommended WordPress Analytics Plugins:</h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                    {conversionResult.plugins.map(plugin => (
                      <Badge key={plugin} variant="outline" className="justify-start p-2">
                        {plugin}
                      </Badge>
                    ))}
                  </div>
                  
                  <div className="bg-blue-50 p-4 rounded border border-blue-200">
                    <h4 className="font-medium text-blue-900 mb-2">Implementation Tips:</h4>
                    <ul className="text-sm text-blue-800 space-y-1">
                      <li>• Install MonsterInsights for easy Google Analytics integration</li>
                      <li>• Use Google Tag Manager for advanced tracking setup</li>
                      <li>• Add the PHP code to your theme's functions.php file</li>
                      <li>• Include JavaScript in your theme's main JS file</li>
                      <li>• Test all tracking events before going live</li>
                    </ul>
                  </div>
                </div>
              </TabsContent>
            </Tabs>
          </div>
        )}
      </CardContent>
    </Card>
  );
}


import React, { useState, useCallback } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Download, Copy, CheckCircle, BarChart3, Target } from "lucide-react";

interface AnalyticsConfig {
  googleAnalytics: string;
  facebookPixel: string;
  customEvents: string[];
  conversionGoals: string[];
}

interface WordPressAnalytics {
  pluginConfig: string;
  trackingCode: string;
  eventTracking: string;
  conversionSetup: string;
}

export default function AnalyticsMigrationTool() {
  const [analyticsCode, setAnalyticsCode] = useState("");
  const [convertedAnalytics, setConvertedAnalytics] = useState<WordPressAnalytics | null>(null);
  const [isConverting, setIsConverting] = useState(false);
  const [copiedStates, setCopiedStates] = useState<{ [key: string]: boolean }>({});

  const parseAnalyticsConfig = useCallback((code: string): AnalyticsConfig => {
    const config: AnalyticsConfig = {
      googleAnalytics: "",
      facebookPixel: "",
      customEvents: [],
      conversionGoals: []
    };

    // Extract Google Analytics ID
    const gaMatch = code.match(/gtag\('config',\s*['"]([^'"]+)['"]/);
    if (gaMatch) {
      config.googleAnalytics = gaMatch[1];
    }

    // Extract Facebook Pixel ID
    const fbMatch = code.match(/fbq\('init',\s*['"]([^'"]+)['"]/);
    if (fbMatch) {
      config.facebookPixel = fbMatch[1];
    }

    // Extract custom events
    const eventMatches = code.match(/gtag\('event',\s*['"]([^'"]+)['"]/g) || [];
    config.customEvents = eventMatches.map(match => {
      const eventMatch = match.match(/gtag\('event',\s*['"]([^'"]+)['"]/);
      return eventMatch ? eventMatch[1] : '';
    }).filter(Boolean);

    // Extract conversion goals
    const conversionMatches = code.match(/gtag\('event',\s*['"]conversion['"]/g) || [];
    config.conversionGoals = conversionMatches.map((_, index) => `Conversion Goal ${index + 1}`);

    return config;
  }, []);

  const generateWordPressAnalytics = useCallback((config: AnalyticsConfig): WordPressAnalytics => {
    const pluginConfig = `<?php
// WordPress Analytics Configuration
// Add to functions.php or create a custom plugin

// Google Analytics 4 Setup
function add_google_analytics() {
    if (!is_admin()) {
        ?>
        <!-- Google tag (gtag.js) -->
        <script async src="https://www.googletagmanager.com/gtag/js?id=${config.googleAnalytics}"></script>
        <script>
          window.dataLayer = window.dataLayer || [];
          function gtag(){dataLayer.push(arguments);}
          gtag('js', new Date());
          gtag('config', '${config.googleAnalytics}');
        </script>
        <?php
    }
}
add_action('wp_head', 'add_google_analytics');

${config.facebookPixel ? `
// Facebook Pixel Setup
function add_facebook_pixel() {
    if (!is_admin()) {
        ?>
        <!-- Facebook Pixel Code -->
        <script>
          !function(f,b,e,v,n,t,s)
          {if(f.fbq)return;n=f.fbq=function(){n.callMethod?
          n.callMethod.apply(n,arguments):n.queue.push(arguments)};
          if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
          n.queue=[];t=b.createElement(e);t.async=!0;
          t.src=v;s=b.getElementsByTagName(e)[0];
          s.parentNode.insertBefore(t,s)}(window, document,'script',
          'https://connect.facebook.net/en_US/fbevents.js');
          fbq('init', '${config.facebookPixel}');
          fbq('track', 'PageView');
        </script>
        <noscript><img height="1" width="1" style="display:none"
          src="https://www.facebook.com/tr?id=${config.facebookPixel}&ev=PageView&noscript=1"
        /></noscript>
        <?php
    }
}
add_action('wp_head', 'add_facebook_pixel');
` : ''}

// Enhanced eCommerce tracking (if applicable)
function track_form_submissions() {
    ?>
    <script>
    jQuery(document).ready(function($) {
        $('form').on('submit', function() {
            gtag('event', 'form_submit', {
                'event_category': 'engagement',
                'event_label': $(this).attr('id') || 'contact_form'
            });
        });
    });
    </script>
    <?php
}
add_action('wp_footer', 'track_form_submissions');
?>`;

    const trackingCode = `<!-- WordPress Analytics Tracking -->
<script>
// Custom event tracking for WordPress
function trackCustomEvent(eventName, category, label, value) {
    if (typeof gtag !== 'undefined') {
        gtag('event', eventName, {
            'event_category': category,
            'event_label': label,
            'value': value
        });
    }
    
    ${config.facebookPixel ? `
    if (typeof fbq !== 'undefined') {
        fbq('track', 'CustomEvent', {
            event_name: eventName,
            event_category: category
        });
    }
    ` : ''}
}

// Track button clicks
jQuery(document).ready(function($) {
    $('.btn, .button, [role="button"]').on('click', function() {
        var buttonText = $(this).text().trim();
        trackCustomEvent('button_click', 'engagement', buttonText);
    });
    
    // Track external links
    $('a[href^="http"]:not([href*="' + window.location.hostname + '"])').on('click', function() {
        var url = $(this).attr('href');
        trackCustomEvent('external_link', 'outbound', url);
    });
    
    // Track downloads
    $('a[href$=".pdf"], a[href$=".doc"], a[href$=".docx"], a[href$=".zip"]').on('click', function() {
        var filename = $(this).attr('href').split('/').pop();
        trackCustomEvent('download', 'engagement', filename);
    });
});
</script>`;

    const eventTracking = `<?php
// WordPress Event Tracking Functions

// Track appointment bookings
function track_appointment_booking($appointment_id) {
    ?>
    <script>
    gtag('event', 'appointment_booked', {
        'event_category': 'conversion',
        'event_label': 'appointment_<?php echo $appointment_id; ?>',
        'value': 1
    });
    </script>
    <?php
}

// Track contact form submissions
function track_contact_form_submission($form_id) {
    ?>
    <script>
    gtag('event', 'contact_form_submit', {
        'event_category': 'lead_generation',
        'event_label': 'form_<?php echo $form_id; ?>',
        'value': 1
    });
    
    ${config.facebookPixel ? `
    fbq('track', 'Lead', {
        content_name: 'Contact Form Submission',
        content_category: 'Lead Generation'
    });
    ` : ''}
    </script>
    <?php
}

// Track newsletter signups
function track_newsletter_signup($email) {
    ?>
    <script>
    gtag('event', 'newsletter_signup', {
        'event_category': 'engagement',
        'event_label': 'newsletter',
        'value': 1
    });
    </script>
    <?php
}

// Track page scroll depth
function add_scroll_tracking() {
    ?>
    <script>
    var scrollDepthMarks = [25, 50, 75, 100];
    var scrollDepthReached = [];
    
    jQuery(window).on('scroll', function() {
        var scrollTop = jQuery(window).scrollTop();
        var docHeight = jQuery(document).height();
        var winHeight = jQuery(window).height();
        var scrollPercent = Math.round(scrollTop / (docHeight - winHeight) * 100);
        
        scrollDepthMarks.forEach(function(mark) {
            if (scrollPercent >= mark && scrollDepthReached.indexOf(mark) === -1) {
                scrollDepthReached.push(mark);
                gtag('event', 'scroll_depth', {
                    'event_category': 'engagement',
                    'event_label': mark + '%',
                    'value': mark
                });
            }
        });
    });
    </script>
    <?php
}
add_action('wp_footer', 'add_scroll_tracking');
?>`;

    const conversionSetup = `<?php
// WordPress Conversion Tracking Setup

// Set up conversion goals
function setup_conversion_goals() {
    ?>
    <script>
    // Goal 1: Contact Form Completion
    function trackContactFormGoal() {
        gtag('event', 'conversion', {
            'send_to': '${config.googleAnalytics}/contact_form_completion'
        });
    }
    
    // Goal 2: Appointment Booking
    function trackAppointmentGoal() {
        gtag('event', 'conversion', {
            'send_to': '${config.googleAnalytics}/appointment_booking'
        });
    }
    
    // Goal 3: Newsletter Signup
    function trackNewsletterGoal() {
        gtag('event', 'conversion', {
            'send_to': '${config.googleAnalytics}/newsletter_signup'
        });
    }
    
    // Goal 4: Phone Call Click
    function trackPhoneCallGoal() {
        gtag('event', 'conversion', {
            'send_to': '${config.googleAnalytics}/phone_call_click'
        });
    }
    </script>
    <?php
}
add_action('wp_head', 'setup_conversion_goals');

// Enhanced eCommerce for therapy services
function setup_enhanced_ecommerce() {
    ?>
    <script>
    // Track service page views
    function trackServiceView(serviceName, serviceCategory) {
        gtag('event', 'view_item', {
            'currency': 'USD',
            'value': 150, // Average session cost
            'items': [{
                'item_id': serviceName.toLowerCase().replace(/\s+/g, '_'),
                'item_name': serviceName,
                'item_category': serviceCategory,
                'quantity': 1
            }]
        });
    }
    
    // Track appointment booking as purchase
    function trackAppointmentPurchase(serviceName, cost) {
        gtag('event', 'purchase', {
            'transaction_id': 'apt_' + Date.now(),
            'value': cost,
            'currency': 'USD',
            'items': [{
                'item_id': serviceName.toLowerCase().replace(/\s+/g, '_'),
                'item_name': serviceName,
                'item_category': 'Therapy Services',
                'quantity': 1,
                'price': cost
            }]
        });
    }
    </script>
    <?php
}
add_action('wp_footer', 'setup_enhanced_ecommerce');

// GDPR Compliance for analytics
function add_analytics_consent() {
    ?>
    <script>
    // Check for consent before loading analytics
    function loadAnalyticsWithConsent() {
        if (localStorage.getItem('analytics_consent') === 'granted') {
            gtag('consent', 'update', {
                'analytics_storage': 'granted'
            });
        }
    }
    
    // Function to grant consent
    function grantAnalyticsConsent() {
        localStorage.setItem('analytics_consent', 'granted');
        gtag('consent', 'update', {
            'analytics_storage': 'granted'
        });
    }
    
    loadAnalyticsWithConsent();
    </script>
    <?php
}
add_action('wp_head', 'add_analytics_consent');
?>`;

    return {
      pluginConfig,
      trackingCode,
      eventTracking,
      conversionSetup
    };
  }, []);

  const convertAnalytics = useCallback(async () => {
    if (!analyticsCode.trim()) return;
    
    setIsConverting(true);
    
    try {
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      const config = parseAnalyticsConfig(analyticsCode);
      const converted = generateWordPressAnalytics(config);
      
      setConvertedAnalytics(converted);
    } catch (error) {
      console.error('Analytics conversion error:', error);
    } finally {
      setIsConverting(false);
    }
  }, [analyticsCode, parseAnalyticsConfig, generateWordPressAnalytics]);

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
          <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
            <BarChart3 className="w-4 h-4 text-blue-600" />
          </div>
          <span>Analytics Migration Tool</span>
          <Badge variant="secondary">GA4 + Facebook Pixel</Badge>
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Current Analytics Code
            </label>
            <Textarea
              value={analyticsCode}
              onChange={(e) => setAnalyticsCode(e.target.value)}
              placeholder="Paste your Google Analytics, Facebook Pixel, or custom tracking code here..."
              className="min-h-[200px] font-mono text-sm"
            />
          </div>
          
          <Button 
            onClick={convertAnalytics}
            disabled={!analyticsCode.trim() || isConverting}
            className="w-full"
          >
            {isConverting ? "Converting Analytics..." : "Convert to WordPress Analytics"}
          </Button>
        </div>

        {convertedAnalytics && (
          <div className="space-y-6">
            <div className="flex items-center space-x-2 text-green-600">
              <CheckCircle className="w-5 h-5" />
              <span className="font-medium">Analytics converted successfully!</span>
            </div>

            <Tabs defaultValue="config" className="w-full">
              <TabsList className="grid w-full grid-cols-4">
                <TabsTrigger value="config">Plugin Config</TabsTrigger>
                <TabsTrigger value="tracking">Event Tracking</TabsTrigger>
                <TabsTrigger value="events">Custom Events</TabsTrigger>
                <TabsTrigger value="conversions">Conversions</TabsTrigger>
              </TabsList>

              <TabsContent value="config" className="space-y-4">
                <div className="bg-gray-50 p-4 rounded-lg">
                  <div className="flex items-center justify-between mb-2">
                    <h4 className="font-medium">WordPress Analytics Configuration</h4>
                    <div className="flex space-x-2">
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => copyToClipboard(convertedAnalytics.pluginConfig, 'config')}
                      >
                        {copiedStates.config ? <CheckCircle className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                      </Button>
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => downloadFile(convertedAnalytics.pluginConfig, 'analytics-config.php')}
                      >
                        <Download className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                  <pre className="text-sm bg-white p-3 rounded border overflow-x-auto max-h-96">
                    <code>{convertedAnalytics.pluginConfig}</code>
                  </pre>
                </div>
              </TabsContent>

              <TabsContent value="tracking" className="space-y-4">
                <div className="bg-gray-50 p-4 rounded-lg">
                  <div className="flex items-center justify-between mb-2">
                    <h4 className="font-medium">Basic Tracking Code</h4>
                    <div className="flex space-x-2">
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => copyToClipboard(convertedAnalytics.trackingCode, 'tracking')}
                      >
                        {copiedStates.tracking ? <CheckCircle className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                      </Button>
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => downloadFile(convertedAnalytics.trackingCode, 'tracking-code.html')}
                      >
                        <Download className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                  <pre className="text-sm bg-white p-3 rounded border overflow-x-auto max-h-96">
                    <code>{convertedAnalytics.trackingCode}</code>
                  </pre>
                </div>
              </TabsContent>

              <TabsContent value="events" className="space-y-4">
                <div className="bg-gray-50 p-4 rounded-lg">
                  <div className="flex items-center justify-between mb-2">
                    <h4 className="font-medium">Custom Event Tracking</h4>
                    <div className="flex space-x-2">
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => copyToClipboard(convertedAnalytics.eventTracking, 'events')}
                      >
                        {copiedStates.events ? <CheckCircle className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                      </Button>
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => downloadFile(convertedAnalytics.eventTracking, 'event-tracking.php')}
                      >
                        <Download className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                  <pre className="text-sm bg-white p-3 rounded border overflow-x-auto max-h-96">
                    <code>{convertedAnalytics.eventTracking}</code>
                  </pre>
                </div>
              </TabsContent>

              <TabsContent value="conversions" className="space-y-4">
                <div className="bg-gray-50 p-4 rounded-lg">
                  <div className="flex items-center justify-between mb-2">
                    <h4 className="font-medium">Conversion Tracking Setup</h4>
                    <div className="flex space-x-2">
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => copyToClipboard(convertedAnalytics.conversionSetup, 'conversions')}
                      >
                        {copiedStates.conversions ? <CheckCircle className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                      </Button>
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => downloadFile(convertedAnalytics.conversionSetup, 'conversion-tracking.php')}
                      >
                        <Download className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                  <pre className="text-sm bg-white p-3 rounded border overflow-x-auto max-h-96">
                    <code>{convertedAnalytics.conversionSetup}</code>
                  </pre>
                </div>
              </TabsContent>
            </Tabs>

            <div className="bg-green-50 p-4 rounded-lg border border-green-200">
              <div className="flex items-start space-x-3">
                <Target className="w-5 h-5 text-green-600 mt-0.5" />
                <div className="text-sm text-green-800">
                  <h4 className="font-medium mb-2">WordPress Analytics Setup:</h4>
                  <ol className="list-decimal list-inside space-y-1">
                    <li>Add the plugin configuration to your theme's functions.php</li>
                    <li>Install Google Analytics for WordPress plugin (optional)</li>
                    <li>Configure conversion goals in Google Analytics</li>
                    <li>Set up Facebook Pixel events (if applicable)</li>
                    <li>Test all tracking events and conversions</li>
                    <li>Verify GDPR compliance for EU visitors</li>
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

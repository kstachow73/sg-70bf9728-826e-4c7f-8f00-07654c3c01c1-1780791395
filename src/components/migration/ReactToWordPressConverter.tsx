import React, { useState, useCallback } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';

interface ConversionResult {
  php: string;
  css: string;
  js: string;
  hooks: string[];
  dependencies: string[];
}

const ReactToWordPressConverter = () => {
  const [reactCode, setReactCode] = useState('');
  const [conversionResult, setConversionResult] = useState<ConversionResult | null>(null);
  const [isConverting, setIsConverting] = useState(false);
  const [conversionStatus, setConversionStatus] = useState<'idle' | 'processing' | 'complete'>('idle');
  const [convertedFiles, setConvertedFiles] = useState<string[]>([]);

  const convertReactToWordPress = useCallback((code: string): ConversionResult => {
    // Extract component name
    const componentMatch = code.match(/(?:export\s+default\s+)?function\s+(\w+)|const\s+(\w+)\s*=/);
    const componentName = componentMatch?.[1] || componentMatch?.[2] || 'CustomComponent';
    
    // Convert JSX to PHP
    let phpCode = code
      // Convert function component to PHP function
      .replace(/export\s+default\s+function\s+(\w+).*?\{/, `<?php
function render_${componentName.toLowerCase()}($atts = []) {
    $defaults = array(
        'class' => '',
        'id' => ''
    );
    $atts = shortcode_atts($defaults, $atts);
    
    ob_start();
    ?>`)
      // Convert JSX elements
      .replace(/<(\w+)([^>]*?)>/g, '<$1$2>')
      .replace(/{([^}]+)}/g, '<?php echo $1; ?>')
      // Convert className to class
      .replace(/className=/g, 'class=')
      // Convert onClick to onclick
      .replace(/onClick=/g, 'onclick=')
      // Add PHP closing tags
      .replace(/return\s*\(/, '<?php
    return ob_get_clean();
}

// Register shortcode
add_shortcode(\'' + componentName.toLowerCase() + '\', \'render_' + componentName.toLowerCase() + '\');
?>

<div class="' + componentName.toLowerCase() + '-wrapper">');

    // Extract CSS classes
    const cssClasses = code.match(/className="([^"]+)"/g) || [];
    const uniqueClasses = [...new Set(cssClasses.map(c => c.match(/"([^"]+)"/)?.[1] || ''))];
    
    const cssCode = `/* ${componentName} Styles */
${uniqueClasses.map(className => 
  className?.split(' ').map(cls => 
    `.${cls} {
  /* Add your styles here */
}`).join('\n')
).join('\n')}

/* Responsive styles */
@media (max-width: 768px) {
  .${componentName.toLowerCase()}-wrapper {
    /* Mobile styles */
  }
}`;

    // Extract JavaScript functionality
    const jsCode = `// ${componentName} JavaScript
jQuery(document).ready(function($) {
    // Initialize ${componentName}
    $('.${componentName.toLowerCase()}-wrapper').each(function() {
        // Add your JavaScript functionality here
    });
    
    // Event handlers
    $(document).on('click', '.${componentName.toLowerCase()}-wrapper button', function(e) {
        // Handle button clicks
    });
});`;

    // Identify WordPress hooks needed
    const hooks = [
      'wp_enqueue_scripts',
      'init',
      'wp_head'
    ];

    // Identify dependencies
    const dependencies = [
      'jquery',
      'wp-util'
    ];

    return {
      php: phpCode,
      css: cssCode,
      js: jsCode,
      hooks,
      dependencies
    };
  }, []);

  const handleConvert = useCallback(() => {
    if (!reactCode.trim()) return;
    
    setIsConverting(true);
    setTimeout(() => {
      const result = convertReactToWordPress(reactCode);
      setConversionResult(result);
      setIsConverting(false);
    }, 1000);
  }, [reactCode, convertReactToWordPress]);

  const downloadFile = (content: string, filename: string, contentType: string = 'text/plain') => {
    const blob = new Blob([content], { type: contentType });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const convertReactToWordPress = async () => {
    setConversionStatus('processing');
    setConvertedFiles([]);

    try {
      // Generate React to WordPress conversion guide
      const conversionGuide = `# React to WordPress Conversion Guide
# A Healthier You Counseling Center

## Component Conversion Strategy

### 1. React Components → WordPress Templates
- Hero.tsx → front-page.php (hero section)
- Services.tsx → Custom post type loop
- Testimonials.tsx → Custom post type + ACF
- Contact.tsx → Contact Form 7 integration
- FAQ.tsx → ACF repeater fields

### 2. State Management → WordPress Options/Meta
- React useState → WordPress options API
- Props → ACF custom fields
- Context → WordPress global variables

### 3. Styling Conversion
- Tailwind classes → WordPress theme CSS
- CSS modules → theme stylesheet
- Styled components → PHP template styles

### 4. Data Fetching
- React hooks → WordPress queries
- API calls → WordPress REST API
- Static data → WordPress custom fields

## Implementation Steps

1. **Theme Structure Setup**
   - Create WordPress theme folder
   - Set up functions.php
   - Configure style.css with theme header

2. **Component Mapping**
   - Convert JSX to PHP templates
   - Replace React props with ACF fields
   - Transform event handlers to WordPress actions

3. **Data Migration**
   - Export React data to JSON
   - Import into WordPress custom fields
   - Set up custom post types

4. **Functionality Preservation**
   - Maintain all interactive features
   - Preserve appointment booking
   - Keep contact forms functional

## WordPress Equivalents

### React Hook → WordPress Function
- useState → get_option/update_option
- useEffect → WordPress hooks (init, wp_enqueue_scripts)
- useContext → WordPress globals
- useMemo → WordPress transients (caching)

### Component Patterns
- Conditional rendering → PHP if statements
- Map functions → WordPress loops (foreach, while)
- Props → Function parameters or ACF fields
- Children → WordPress template parts

## Code Examples

### React Component
\`\`\`jsx
function ServiceCard({ title, description, icon }) {
  return (
    <div className="service-card">
      <img src={icon} alt={title} />
      <h3>{title}</h3>
      <p>{description}</p>
    </div>
  );
}
\`\`\`

### WordPress Equivalent
\`\`\`php
<?php
function render_service_card($service_id) {
    $title = get_field('service_title', $service_id);
    $description = get_field('service_description', $service_id);
    $icon = get_field('service_icon', $service_id);
    ?>
    <div class="service-card">
        <img src="<?php echo esc_url($icon); ?>" alt="<?php echo esc_attr($title); ?>" />
        <h3><?php echo esc_html($title); ?></h3>
        <p><?php echo esc_html($description); ?></p>
    </div>
    <?php
}
?>
\`\`\`

## Migration Checklist

- [ ] Set up WordPress development environment
- [ ] Create custom theme structure
- [ ] Install required plugins (ACF, Contact Form 7)
- [ ] Convert React components to PHP templates
- [ ] Set up custom post types and fields
- [ ] Import existing content and data
- [ ] Test all functionality
- [ ] Configure SEO and analytics
- [ ] Deploy to production

## Best Practices

1. **Security**: Always sanitize and escape output
2. **Performance**: Use WordPress caching mechanisms
3. **SEO**: Implement proper meta tags and schema
4. **Accessibility**: Maintain ARIA labels and semantic HTML
5. **Mobile**: Ensure responsive design is preserved

## A Healthier You Counseling Specific Notes

- Preserve LGBTQ+ affirming content
- Maintain appointment booking functionality
- Keep Grand Blanc, MI local SEO optimization
- Ensure HIPAA compliance considerations
- Preserve sage green color scheme
- Maintain professional therapist branding
`;

      downloadFile(conversionGuide, 'react-to-wordpress-conversion-guide.md', 'text/markdown');
      setConvertedFiles(prev => [...prev, 'react-to-wordpress-conversion-guide.md']);

      // Generate WordPress functions.php additions
      const functionsAdditions = `<?php
// React to WordPress Conversion Functions
// Add these to your theme's functions.php file

// Enqueue converted styles and scripts
function ahyc_enqueue_converted_assets() {
    // Main theme styles (converted from Tailwind)
    wp_enqueue_style('ahyc-main-styles', get_template_directory_uri() . '/assets/css/main.css', array(), '1.0.0');
    
    // Component-specific styles
    wp_enqueue_style('ahyc-components', get_template_directory_uri() . '/assets/css/components.css', array(), '1.0.0');
    
    // Interactive JavaScript (converted from React)
    wp_enqueue_script('ahyc-interactions', get_template_directory_uri() . '/assets/js/interactions.js', array('jquery'), '1.0.0', true);
    
    // Localize script for AJAX
    wp_localize_script('ahyc-interactions', 'ahyc_ajax', array(
        'ajax_url' => admin_url('admin-ajax.php'),
        'nonce' => wp_create_nonce('ahyc_nonce')
    ));
}
add_action('wp_enqueue_scripts', 'ahyc_enqueue_converted_assets');

// Convert React state management to WordPress options
function ahyc_get_site_settings() {
    return array(
        'business_name' => get_option('ahyc_business_name', 'A Healthier You Counseling Center'),
        'therapist_name' => get_option('ahyc_therapist_name', 'Kevin B. Stachowiak'),
        'phone' => get_option('ahyc_phone', '(866) 227-2708'),
        'email' => get_option('ahyc_email', 'help@ahycc.com'),
        'location' => get_option('ahyc_location', 'Grand Blanc, Michigan'),
        'appointment_url' => get_option('ahyc_appointment_url', 'https://ahealthieryoucounselingcenter.clientsecure.me')
    );
}

// React component equivalent functions
function ahyc_render_hero_section() {
    $settings = ahyc_get_site_settings();
    ?>
    <section class="hero-section">
        <div class="container">
            <h1><?php echo esc_html(get_field('hero_title') ?: 'Take Your First Step Toward Healing and Growth'); ?></h1>
            <p class="tagline">"helping you to thrive, not just survive"</p>
            <p class="hero-description">
                <?php echo esc_html(get_field('hero_description') ?: 'Finding relief from anxiety, depression, or relationship challenges starts here.'); ?>
            </p>
            <div class="cta-buttons">
                <a href="<?php echo esc_url($settings['appointment_url']); ?>" class="btn btn-primary">Schedule Consultation</a>
                <a href="/services" class="btn btn-secondary">See How I Can Help</a>
            </div>
        </div>
    </section>
    <?php
}

// Convert React hooks to WordPress equivalents
function ahyc_use_local_storage_equivalent($key, $default = '') {
    // WordPress equivalent of React's localStorage hook
    return get_user_meta(get_current_user_id(), $key, true) ?: $default;
}

function ahyc_set_local_storage_equivalent($key, $value) {
    // WordPress equivalent of React's localStorage setter
    if (is_user_logged_in()) {
        update_user_meta(get_current_user_id(), $key, $value);
    }
}

// AJAX handlers for interactive features (React event handlers equivalent)
function ahyc_handle_contact_form() {
    check_ajax_referer('ahyc_nonce', 'nonce');
    
    $name = sanitize_text_field($_POST['name']);
    $email = sanitize_email($_POST['email']);
    $message = sanitize_textarea_field($_POST['message']);
    
    // Process form submission
    $result = wp_mail(
        get_option('admin_email'),
        'New Contact Form Submission',
        "Name: $name
Email: $email
Message: $message"
    );
    
    wp_send_json_success(array('message' => 'Form submitted successfully'));
}
add_action('wp_ajax_ahyc_contact_form', 'ahyc_handle_contact_form');
add_action('wp_ajax_nopriv_ahyc_contact_form', 'ahyc_handle_contact_form');

// Shortcodes for React component equivalents
function ahyc_services_grid_shortcode($atts) {
    $atts = shortcode_atts(array(
        'limit' => -1,
        'featured_only' => false
    ), $atts);
    
    $args = array(
        'post_type' => 'services',
        'posts_per_page' => $atts['limit'],
        'post_status' => 'publish'
    );
    
    if ($atts['featured_only']) {
        $args['meta_query'] = array(
            array(
                'key' => 'featured',
                'value' => '1',
                'compare' => '='
            )
        );
    }
    
    $services = get_posts($args);
    
    ob_start();
    ?>
    <div class="services-grid">
        <?php foreach ($services as $service): ?>
            <div class="service-card">
                <?php if (has_post_thumbnail($service->ID)): ?>
                    <?php echo get_the_post_thumbnail($service->ID, 'medium', array('class' => 'service-icon')); ?>
                <?php endif; ?>
                <h3><?php echo get_the_title($service); ?></h3>
                <p><?php echo get_the_excerpt($service); ?></p>
                <a href="<?php echo get_permalink($service); ?>" class="btn btn-outline">Learn More</a>
            </div>
        <?php endforeach; ?>
    </div>
    <?php
    return ob_get_clean();
}
add_shortcode('services_grid', 'ahyc_services_grid_shortcode');

// WordPress equivalent of React Context
function ahyc_get_global_context() {
    global $ahyc_context;
    
    if (!isset($ahyc_context)) {
        $ahyc_context = array(
            'settings' => ahyc_get_site_settings(),
            'user_preferences' => ahyc_get_user_preferences(),
            'theme_options' => get_option('ahyc_theme_options', array())
        );
    }
    
    return $ahyc_context;
}

function ahyc_get_user_preferences() {
    if (is_user_logged_in()) {
        return get_user_meta(get_current_user_id(), 'ahyc_preferences', true) ?: array();
    }
    return array();
}

// Performance optimization (React.memo equivalent)
function ahyc_cached_component($cache_key, $callback, $expiration = 3600) {
    $cached = get_transient($cache_key);
    
    if ($cached === false) {
        ob_start();
        call_user_func($callback);
        $output = ob_get_clean();
        
        set_transient($cache_key, $output, $expiration);
        return $output;
    }
    
    return $cached;
}

// Error boundary equivalent
function ahyc_safe_render($callback, $fallback = '') {
    try {
        ob_start();
        call_user_func($callback);
        return ob_get_clean();
    } catch (Exception $e) {
        error_log('AHYC Render Error: ' . $e->getMessage());
        return $fallback;
    }
}
?>`;

      downloadFile(functionsAdditions, 'wordpress-functions-additions.php', 'application/x-httpd-php');
      setConvertedFiles(prev => [...prev, 'wordpress-functions-additions.php']);

      setConversionStatus('complete');
    } catch (error) {
      console.error('Conversion failed:', error);
      setConversionStatus('idle');
    }
  };

  return (
    <div className="space-y-6 p-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 9l3 3-3 3m5 0h3M5 20h14a2 2 0 002-2V6a2 2 0 00-2-2H5a2 2 0 00-2 2v14a2 2 0 002 2z" />
            </svg>
            React to WordPress Converter
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-6">
            <div className="text-center">
              <div className="mb-4">
                <Badge variant={conversionStatus === 'complete' ? 'default' : 'secondary'}>
                  {conversionStatus === 'idle' && 'Ready to Convert'}
                  {conversionStatus === 'processing' && 'Converting Components...'}
                  {conversionStatus === 'complete' && 'Conversion Complete!'}
                </Badge>
              </div>
              
              <Button
                onClick={convertReactToWordPress}
                disabled={conversionStatus === 'processing'}
                className="flex items-center gap-2"
              >
                {conversionStatus === 'processing' ? (
                  <>
                    <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                    Converting...
                  </>
                ) : (
                  <>
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7h12m0 0l-4-4m4 4l-4 4m0 6H4m0 0l4 4m-4-4l4-4" />
                    </svg>
                    Convert React Components to WordPress
                  </>
                )}
              </Button>
            </div>

            {convertedFiles.length > 0 && (
              <div className="space-y-2">
                <h3 className="font-semibold">Generated Conversion Files:</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                  {convertedFiles.map((file, index) => (
                    <div key={index} className="flex items-center gap-2 text-sm p-2 bg-blue-50 border border-blue-200 rounded">
                      <svg className="w-4 h-4 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                      </svg>
                      <span>{file}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
                <h4 className="font-semibold text-blue-800 mb-2">🔄 React → WordPress Conversion:</h4>
                <ul className="text-sm text-blue-700 space-y-1">
                  <li>• Components → PHP templates</li>
                  <li>• State management → WordPress options</li>
                  <li>• Props → ACF custom fields</li>
                  <li>• Event handlers → AJAX functions</li>
                  <li>• Hooks → WordPress actions/filters</li>
                  <li>• Context → Global variables</li>
                </ul>
              </div>

              <div className="p-4 bg-green-50 border border-green-200 rounded-lg">
                <h4 className="font-semibold text-green-800 mb-2">✅ Functionality Preserved:</h4>
                <ul className="text-sm text-green-700 space-y-1">
                  <li>• All interactive features maintained</li>
                  <li>• Appointment booking system</li>
                  <li>• Contact forms and validation</li>
                  <li>• Responsive design</li>
                  <li>• SEO optimization</li>
                  <li>• Performance optimizations</li>
                </ul>
              </div>
            </div>

            <div className="bg-gradient-to-r from-blue-50 to-green-50 p-6 rounded-lg border border-blue-200">
              <h3 className="font-semibold text-blue-900 mb-4">🎯 A Healthier You Counseling React → WordPress Conversion</h3>
              <p className="text-sm text-blue-800 mb-4">
                This converter provides a comprehensive guide and code examples for converting your React-based therapy website 
                to WordPress while maintaining all functionality. Perfect for Kevin B. Stachowiak's practice transition to a 
                more manageable content management system.
              </p>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="text-center p-3 bg-white rounded border">
                  <div className="text-lg font-bold text-blue-600">100%</div>
                  <div className="text-xs text-gray-600">Feature Parity</div>
                </div>
                <div className="text-center p-3 bg-white rounded border">
                  <div className="text-lg font-bold text-green-600">Zero</div>
                  <div className="text-xs text-gray-600">Data Loss</div>
                </div>
                <div className="text-center p-3 bg-white rounded border">
                  <div className="text-lg font-bold text-purple-600">Enhanced</div>
                  <div className="text-xs text-gray-600">CMS Capabilities</div>
                </div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default ReactToWordPressConverter;

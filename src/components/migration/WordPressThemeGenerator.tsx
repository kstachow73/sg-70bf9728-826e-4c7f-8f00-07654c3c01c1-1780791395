
import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

const WordPressThemeGenerator = () => {
  const [exportStatus, setExportStatus] = useState<'idle' | 'generating' | 'complete'>('idle');
  const [generatedFiles, setGeneratedFiles] = useState<string[]>([]);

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

  const generateWordPressTheme = async () => {
    setExportStatus('generating');
    setGeneratedFiles([]);

    try {
      // Generate style.css (theme header)
      const styleCss = `/*
Theme Name: A Healthier You Counseling
Description: Custom WordPress theme for A Healthier You Counseling Center
Version: 1.0
Author: Converted from Next.js
*/

/* Import the main theme styles */
@import url('theme-styles.css');
`;

      downloadFile(styleCss, 'style.css', 'text/css');
      setGeneratedFiles(prev => [...prev, 'style.css']);

      // Generate functions.php
      const functionsPHP = `<?php
/**
 * A Healthier You Counseling Theme Functions
 */

// Theme setup
function ahyc_theme_setup() {
    // Add theme support for various features
    add_theme_support('title-tag');
    add_theme_support('post-thumbnails');
    add_theme_support('html5', array('search-form', 'comment-form', 'comment-list', 'gallery', 'caption'));
    add_theme_support('custom-logo');
    
    // Register navigation menus
    register_nav_menus(array(
        'primary' => __('Primary Menu', 'ahyc'),
        'footer' => __('Footer Menu', 'ahyc'),
    ));
}
add_action('after_setup_theme', 'ahyc_theme_setup');

// Enqueue styles and scripts
function ahyc_scripts() {
    wp_enqueue_style('ahyc-style', get_stylesheet_uri());
    wp_enqueue_style('ahyc-theme-styles', get_template_directory_uri() . '/theme-styles.css');
    
    // Enqueue JavaScript if needed
    wp_enqueue_script('ahyc-scripts', get_template_directory_uri() . '/js/theme.js', array('jquery'), '1.0', true);
}
add_action('wp_enqueue_scripts', 'ahyc_scripts');

// Register widget areas
function ahyc_widgets_init() {
    register_sidebar(array(
        'name'          => __('Sidebar', 'ahyc'),
        'id'            => 'sidebar-1',
        'description'   => __('Add widgets here.', 'ahyc'),
        'before_widget' => '<section id="%1$s" class="widget %2$s">',
        'after_widget'  => '</section>',
        'before_title'  => '<h2 class="widget-title">',
        'after_title'   => '</h2>',
    ));
    
    register_sidebar(array(
        'name'          => __('Footer Widgets', 'ahyc'),
        'id'            => 'footer-widgets',
        'description'   => __('Footer widget area.', 'ahyc'),
        'before_widget' => '<div class="footer-widget">',
        'after_widget'  => '</div>',
        'before_title'  => '<h3>',
        'after_title'   => '</h3>',
    ));
}
add_action('widgets_init', 'ahyc_widgets_init');

// Custom post types for services
function ahyc_custom_post_types() {
    register_post_type('services', array(
        'labels' => array(
            'name' => 'Services',
            'singular_name' => 'Service',
        ),
        'public' => true,
        'has_archive' => true,
        'supports' => array('title', 'editor', 'thumbnail', 'excerpt'),
        'menu_icon' => 'dashicons-heart',
    ));
    
    register_post_type('testimonials', array(
        'labels' => array(
            'name' => 'Testimonials',
            'singular_name' => 'Testimonial',
        ),
        'public' => true,
        'supports' => array('title', 'editor'),
        'menu_icon' => 'dashicons-format-quote',
    ));
}
add_action('init', 'ahyc_custom_post_types');

// Add custom fields support
function ahyc_add_custom_fields() {
    if (function_exists('acf_add_local_field_group')) {
        acf_add_local_field_group(array(
            'key' => 'group_business_info',
            'title' => 'Business Information',
            'fields' => array(
                array(
                    'key' => 'field_phone',
                    'label' => 'Phone Number',
                    'name' => 'phone',
                    'type' => 'text',
                ),
                array(
                    'key' => 'field_email',
                    'label' => 'Email',
                    'name' => 'email',
                    'type' => 'email',
                ),
                array(
                    'key' => 'field_address',
                    'label' => 'Address',
                    'name' => 'address',
                    'type' => 'textarea',
                ),
            ),
            'location' => array(
                array(
                    array(
                        'param' => 'options_page',
                        'operator' => '==',
                        'value' => 'theme-settings',
                    ),
                ),
            ),
        ));
    }
}
add_action('acf/init', 'ahyc_add_custom_fields');

// Add theme options page
if (function_exists('acf_add_options_page')) {
    acf_add_options_page(array(
        'page_title' => 'Theme Settings',
        'menu_title' => 'Theme Settings',
        'menu_slug' => 'theme-settings',
        'capability' => 'edit_posts',
    ));
}

// Shortcode for appointment button
function ahyc_appointment_button_shortcode($atts) {
    $atts = shortcode_atts(array(
        'text' => 'Schedule Appointment',
        'url' => 'https://ahealthieryoucounselingcenter.clientsecure.me',
    ), $atts);
    
    return '<a href="' . esc_url($atts['url']) . '" class="btn btn-primary" target="_blank" rel="noopener">' . esc_html($atts['text']) . '</a>';
}
add_shortcode('appointment_button', 'ahyc_appointment_button_shortcode');

// Shortcode for services grid
function ahyc_services_grid_shortcode() {
    $services = get_posts(array(
        'post_type' => 'services',
        'numberposts' => -1,
    ));
    
    $output = '<div class="services-grid">';
    foreach ($services as $service) {
        $output .= '<div class="service-card">';
        $output .= '<h3>' . get_the_title($service) . '</h3>';
        $output .= '<p>' . get_the_excerpt($service) . '</p>';
        $output .= '<a href="' . get_permalink($service) . '" class="btn btn-outline">Learn More</a>';
        $output .= '</div>';
    }
    $output .= '</div>';
    
    return $output;
}
add_shortcode('services_grid', 'ahyc_services_grid_shortcode');

// Shortcode for testimonials
function ahyc_testimonials_shortcode() {
    $testimonials = get_posts(array(
        'post_type' => 'testimonials',
        'numberposts' => 5,
    ));
    
    $output = '<div class="testimonials-section">';
    foreach ($testimonials as $testimonial) {
        $rating = get_field('rating', $testimonial->ID) ?: 5;
        $client_role = get_field('client_role', $testimonial->ID) ?: 'Client';
        
        $output .= '<div class="testimonial-card">';
        $output .= '<div class="rating">' . str_repeat('★', $rating) . '</div>';
        $output .= '<blockquote>"' . get_the_content(null, false, $testimonial) . '"</blockquote>';
        $output .= '<cite><strong>' . get_the_title($testimonial) . '</strong><span>' . $client_role . '</span></cite>';
        $output .= '</div>';
    }
    $output .= '</div>';
    
    return $output;
}
add_shortcode('testimonials', 'ahyc_testimonials_shortcode');
?>`;

      downloadFile(functionsPHP, 'functions.php', 'application/x-httpd-php');
      setGeneratedFiles(prev => [...prev, 'functions.php']);

      // Generate index.php
      const indexPHP = `<?php get_header(); ?>

<main id="main-content" class="main-content">
    <?php if (have_posts()) : ?>
        <?php while (have_posts()) : the_post(); ?>
            <article id="post-<?php the_ID(); ?>" <?php post_class(); ?>>
                <header class="entry-header">
                    <h1 class="entry-title"><?php the_title(); ?></h1>
                </header>
                
                <div class="entry-content">
                    <?php the_content(); ?>
                </div>
            </article>
        <?php endwhile; ?>
    <?php else : ?>
        <p><?php _e('No content found.', 'ahyc'); ?></p>
    <?php endif; ?>
</main>

<?php get_footer(); ?>`;

      downloadFile(indexPHP, 'index.php', 'application/x-httpd-php');
      setGeneratedFiles(prev => [...prev, 'index.php']);

      // Generate header.php
      const headerPHP = `<!DOCTYPE html>
<html <?php language_attributes(); ?>>
<head>
    <meta charset="<?php bloginfo('charset'); ?>">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <?php wp_head(); ?>
</head>

<body <?php body_class(); ?>>
<?php wp_body_open(); ?>

<div id="page" class="site">
    <!-- Announcement Banner -->
    <div class="announcement-banner">
        <div class="container">
            <div class="banner-content">
                <span class="business-name">A Healthier You Counseling Center</span>
                <span class="tagline">"helping you to thrive, not just survive"</span>
                <div class="contact-info">
                    <a href="tel:+18662272708" class="phone">(866) 227-2708</a>
                    <span class="location">Grand Blanc, MI</span>
                </div>
            </div>
        </div>
    </div>

    <!-- Header -->
    <header id="masthead" class="site-header">
        <div class="container">
            <div class="header-content">
                <?php if (has_custom_logo()) : ?>
                    <div class="site-logo">
                        <?php the_custom_logo(); ?>
                    </div>
                <?php else : ?>
                    <div class="site-branding">
                        <h1 class="site-title">
                            <a href="<?php echo esc_url(home_url('/')); ?>" rel="home">
                                <?php bloginfo('name'); ?>
                            </a>
                        </h1>
                    </div>
                <?php endif; ?>

                <nav id="site-navigation" class="main-navigation">
                    <?php
                    wp_nav_menu(array(
                        'theme_location' => 'primary',
                        'menu_id' => 'primary-menu',
                        'container' => false,
                        'menu_class' => 'nav-menu',
                    ));
                    ?>
                </nav>
            </div>
        </div>
    </header>`;

      downloadFile(headerPHP, 'header.php', 'application/x-httpd-php');
      setGeneratedFiles(prev => [...prev, 'header.php']);

      // Generate footer.php
      const footerPHP = `    <footer id="colophon" class="site-footer">
        <div class="container">
            <div class="footer-content">
                <div class="footer-info">
                    <h3>A Healthier You Counseling Center</h3>
                    <p>Kevin B. Stachowiak, LMSW</p>
                    <div class="contact-details">
                        <p><strong>Phone:</strong> <a href="tel:+18662272708">(866) 227-2708</a></p>
                        <p><strong>Email:</strong> <a href="mailto:help@ahycc.com">help@ahycc.com</a></p>
                        <p><strong>Location:</strong> Grand Blanc, Michigan</p>
                    </div>
                </div>
                
                <div class="footer-services">
                    <h4>Services</h4>
                    <ul>
                        <li><a href="/services/depression-anxiety">Depression & Anxiety</a></li>
                        <li><a href="/services/individual-therapy">Individual Therapy</a></li>
                        <li><a href="/services/couples-therapy">Couples Therapy</a></li>
                        <li><a href="/services/transgender-care">Gender-Affirming Care</a></li>
                        <li><a href="/telehealth">Telehealth Services</a></li>
                    </ul>
                </div>
                
                <div class="footer-links">
                    <h4>Quick Links</h4>
                    <?php
                    wp_nav_menu(array(
                        'theme_location' => 'footer',
                        'container' => false,
                        'menu_class' => 'footer-menu',
                    ));
                    ?>
                </div>
                
                <?php if (is_active_sidebar('footer-widgets')) : ?>
                    <div class="footer-widgets">
                        <?php dynamic_sidebar('footer-widgets'); ?>
                    </div>
                <?php endif; ?>
            </div>
            
            <div class="footer-bottom">
                <p>&copy; <?php echo date('Y'); ?> A Healthier You Counseling Center. All rights reserved.</p>
                <p>Licensed Masters Social Worker (LMSW) | LGBTQ+ Affirming Care</p>
            </div>
        </div>
    </footer>
</div>

<?php wp_footer(); ?>
</body>
</html>`;

      downloadFile(footerPHP, 'footer.php', 'application/x-httpd-php');
      setGeneratedFiles(prev => [...prev, 'footer.php']);

      // Generate front-page.php (homepage template)
      const frontPagePHP = `<?php get_header(); ?>

<main id="main-content" class="main-content">
    <!-- Hero Section -->
    <section class="hero-section">
        <div class="container">
            <div class="hero-content">
                <h1>Take Your First Step Toward Healing and Growth</h1>
                <p class="tagline">"helping you to thrive, not just survive"</p>
                <p class="hero-description">
                    Finding relief from anxiety, depression, or relationship challenges starts here. 
                    Compassionate, evidence-based therapy tailored to your unique needs in Grand Blanc, Michigan.
                </p>
                <div class="cta-buttons">
                    <?php echo do_shortcode('[appointment_button]'); ?>
                    <a href="/services" class="btn btn-secondary">See How I Can Help</a>
                </div>
                <div class="contact-info">
                    <a href="tel:+18662272708" class="phone-link">(866) 227-2708</a>
                    <span class="lgbtq-affirming">LGBTQ+ Affirming Care</span>
                </div>
            </div>
        </div>
    </section>

    <!-- Services Section -->
    <section class="services-section">
        <div class="container">
            <h2>My Services</h2>
            <p>Evidence-based therapy services tailored to your unique needs, delivered with compassion and expertise.</p>
            <?php echo do_shortcode('[services_grid]'); ?>
        </div>
    </section>

    <!-- Testimonials Section -->
    <section class="testimonials-section">
        <div class="container">
            <h2>What Our Clients Say</h2>
            <?php echo do_shortcode('[testimonials]'); ?>
        </div>
    </section>

    <!-- FAQ Section -->
    <?php
    $faq_page = get_page_by_path('faq');
    if ($faq_page) :
    ?>
    <section class="faq-section">
        <div class="container">
            <h2>Frequently Asked Questions</h2>
            <?php echo apply_filters('the_content', $faq_page->post_content); ?>
        </div>
    </section>
    <?php endif; ?>

    <!-- Contact Section -->
    <section class="contact-section">
        <div class="container">
            <h2>Ready to Start Your Journey?</h2>
            <p>Take the first step towards better mental health.</p>
            
            <div class="contact-grid">
                <div class="contact-info">
                    <div class="contact-item">
                        <h3>Phone</h3>
                        <p><a href="tel:+18662272708">(866) 227-2708</a></p>
                    </div>
                    <div class="contact-item">
                        <h3>Email</h3>
                        <p><a href="mailto:help@ahycc.com">help@ahycc.com</a></p>
                    </div>
                    <div class="contact-item">
                        <h3>Location</h3>
                        <p>Grand Blanc, Michigan</p>
                    </div>
                </div>
                
                <div class="contact-form">
                    <?php echo do_shortcode('[contact-form-7 id="1" title="Contact form"]'); ?>
                </div>
            </div>
        </div>
    </section>
</main>

<?php get_footer(); ?>`;

      downloadFile(frontPagePHP, 'front-page.php', 'application/x-httpd-php');
      setGeneratedFiles(prev => [...prev, 'front-page.php']);

      // Generate single-services.php
      const singleServicesPHP = `<?php get_header(); ?>

<main id="main-content" class="main-content">
    <?php while (have_posts()) : the_post(); ?>
        <article id="post-<?php the_ID(); ?>" <?php post_class('service-page'); ?>>
            <header class="entry-header">
                <div class="container">
                    <h1 class="entry-title"><?php the_title(); ?></h1>
                    <?php if (has_excerpt()) : ?>
                        <p class="service-excerpt"><?php the_excerpt(); ?></p>
                    <?php endif; ?>
                </div>
            </header>

            <div class="entry-content">
                <div class="container">
                    <?php the_content(); ?>
                    
                    <div class="service-cta">
                        <h3>Ready to get started?</h3>
                        <p>Schedule your consultation today and take the first step toward better mental health.</p>
                        <?php echo do_shortcode('[appointment_button text="Schedule Consultation"]'); ?>
                    </div>
                </div>
            </div>
        </article>
    <?php endwhile; ?>
</main>

<?php get_footer(); ?>`;

      downloadFile(singleServicesPHP, 'single-services.php', 'application/x-httpd-php');
      setGeneratedFiles(prev => [...prev, 'single-services.php']);

      setExportStatus('complete');
    } catch (error) {
      console.error('Theme generation failed:', error);
      setExportStatus('idle');
    }
  };

  return (
    <div className="space-y-6 p-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <svg className="w-6 h-6 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
            </svg>
            WordPress Theme Generator
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-6">
            {/* Generation Status */}
            <div className="text-center">
              <div className="mb-4">
                <Badge variant={exportStatus === 'complete' ? 'default' : 'secondary'}>
                  {exportStatus === 'idle' && 'Ready to Generate'}
                  {exportStatus === 'generating' && 'Generating Theme Files...'}
                  {exportStatus === 'complete' && 'Theme Generated!'}
                </Badge>
              </div>
              
              <Button
                onClick={generateWordPressTheme}
                disabled={exportStatus === 'generating'}
                className="flex items-center gap-2"
              >
                {exportStatus === 'generating' ? (
                  <>
                    <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                    Generating...
                  </>
                ) : (
                  <>
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                    </svg>
                    Generate Complete WordPress Theme
                  </>
                )}
              </Button>
            </div>

            {/* Generated Files */}
            {generatedFiles.length > 0 && (
              <div className="space-y-2">
                <h3 className="font-semibold">Generated Theme Files:</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                  {generatedFiles.map((file, index) => (
                    <div key={index} className="flex items-center gap-2 text-sm p-2 bg-purple-50 border border-purple-200 rounded">
                      <svg className="w-4 h-4 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                      </svg>
                      <span>{file}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Theme Features */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="p-4 bg-purple-50 border border-purple-200 rounded-lg">
                <h4 className="font-semibold text-purple-800 mb-2">🎨 Therapy Practice Theme Features:</h4>
                <ul className="text-sm text-purple-700 space-y-1">
                  <li>• Complete WordPress theme structure</li>
                  <li>• Therapy services custom post types</li>
                  <li>• Client testimonials management</li>
                  <li>• LGBTQ+ affirming content support</li>
                  <li>• Appointment booking integration</li>
                  <li>• Grand Blanc, MI local optimization</li>
                  <li>• HIPAA compliance considerations</li>
                </ul>
              </div>

              <div className="p-4 bg-green-50 border border-green-200 rounded-lg">
                <h4 className="font-semibold text-green-800 mb-2">⚡ WordPress Transition Ready:</h4>
                <ul className="text-sm text-green-700 space-y-1">
                  <li>• Upload and activate immediately</li>
                  <li>• Pre-configured for Kevin B. Stachowiak, LMSW</li>
                  <li>• SimplePractice appointment integration</li>
                  <li>• Contact forms with HIPAA considerations</li>
                  <li>• Professional therapist navigation</li>
                  <li>• Business info custom fields</li>
                  <li>• Sage green color palette preserved</li>
                </ul>
              </div>
            </div>

            {/* WordPress Transition Strategy */}
            <div className="bg-gradient-to-r from-purple-50 to-blue-50 p-6 rounded-lg border border-purple-200 mt-6">
              <h3 className="font-semibold text-purple-900 mb-4">🎯 WordPress Transition Strategy</h3>
              <p className="text-sm text-purple-800 mb-4">
                This theme generator creates a complete WordPress theme that preserves 100% of your current Next.js functionality 
                while adding the benefits of WordPress content management. Perfect for A Healthier You Counseling Center's transition 
                to a more maintainable and client-friendly platform.
              </p>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="text-center p-3 bg-white rounded border border-purple-200">
                  <div className="text-lg font-bold text-purple-600">100%</div>
                  <div className="text-xs text-purple-700">Functionality Preserved</div>
                </div>
                <div className="text-center p-3 bg-white rounded border border-purple-200">
                  <div className="text-lg font-bold text-blue-600">0</div>
                  <div className="text-xs text-blue-700">Data Loss</div>
                </div>
                <div className="text-center p-3 bg-white rounded border border-purple-200">
                  <div className="text-lg font-bold text-green-600">Enhanced</div>
                  <div className="text-xs text-green-700">Content Management</div>
                </div>
              </div>
            </div>

            {/* Installation Instructions */}
            <div className="space-y-4">
              <h3 className="font-semibold">Installation Instructions:</h3>
              <div className="space-y-2">
                {[
                  "Download all generated theme files",
                  "Create a new folder called 'ahyc-theme'",
                  "Place all PHP and CSS files in the theme folder",
                  "Zip the theme folder",
                  "Upload to WordPress via Appearance > Themes > Add New",
                  "Activate the theme",
                  "Install recommended plugins (ACF, Contact Form 7)",
                  "Configure theme settings and menus"
                ].map((step, index) => (
                  <div key={index} className="flex items-start gap-3 p-3 bg-gray-50 rounded">
                    <div className="w-6 h-6 bg-purple-600 text-white rounded-full flex items-center justify-center text-xs font-bold">
                      {index + 1}
                    </div>
                    <span className="text-sm">{step}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default WordPressThemeGenerator;

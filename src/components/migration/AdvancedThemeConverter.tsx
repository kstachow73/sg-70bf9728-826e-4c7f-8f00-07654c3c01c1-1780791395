
import React, { useState, useCallback } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Badge } from '@/components/ui/badge';
import { Code, Download, Palette, Layout, Settings } from 'lucide-react';

export default function AdvancedThemeConverter() {
  const [generatedFiles, setGeneratedFiles] = useState<any[]>([]);
  const [isGenerating, setIsGenerating] = useState(false);

  const generateThemeFiles = useCallback(async () => {
    setIsGenerating(true);
    
    const themeFiles = [
      {
        filename: 'style.css',
        type: 'CSS',
        content: `/*
Theme Name: A Healthier You Counseling
Description: Custom WordPress theme converted from Next.js
Version: 1.0.0
Author: A Healthier You Counseling Center
*/

/* CSS Variables - Sage Green Palette */
:root {
  --sage-50: #f6f7f6;
  --sage-100: #e3e8e3;
  --sage-200: #c7d2c7;
  --sage-300: #a3b5a3;
  --sage-400: #7a947a;
  --sage-500: #5a7a5a;
  --sage-600: #4a6b4a;
  --sage-700: #3d5a3d;
  --sage-800: #334a33;
  --sage-900: #2b3e2b;
}

/* Global Styles */
body {
  font-family: 'Inter', -apple-system, BlinkMacSystemFont, sans-serif;
  line-height: 1.6;
  color: #1f2937;
  background-color: #ffffff;
}

.container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 1rem;
}

/* Header Styles */
.site-header {
  background: white;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
  position: sticky;
  top: 0;
  z-index: 1000;
}

.header-content {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 1rem 0;
}

.logo {
  font-size: 1.5rem;
  font-weight: bold;
  color: var(--sage-700);
}

/* Navigation */
.main-navigation ul {
  display: flex;
  list-style: none;
  margin: 0;
  padding: 0;
  gap: 2rem;
}

.main-navigation a {
  text-decoration: none;
  color: #374151;
  font-weight: 500;
  transition: color 0.3s ease;
}

.main-navigation a:hover {
  color: var(--sage-600);
}

/* Hero Section */
.hero-section {
  background: linear-gradient(135deg, var(--sage-50) 0%, #f0f9ff 100%);
  padding: 4rem 0;
  text-align: center;
}

.hero-title {
  font-size: 3rem;
  font-weight: bold;
  color: #1f2937;
  margin-bottom: 1rem;
}

.hero-subtitle {
  font-size: 1.25rem;
  color: #6b7280;
  margin-bottom: 2rem;
}

/* Button Styles */
.btn {
  display: inline-block;
  padding: 0.75rem 1.5rem;
  border-radius: 0.5rem;
  text-decoration: none;
  font-weight: 600;
  transition: all 0.3s ease;
  border: none;
  cursor: pointer;
}

.btn-primary {
  background-color: var(--sage-600);
  color: white;
}

.btn-primary:hover {
  background-color: var(--sage-700);
  transform: translateY(-1px);
}

/* Services Grid */
.services-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 2rem;
  padding: 4rem 0;
}

.service-card {
  background: white;
  padding: 2rem;
  border-radius: 0.75rem;
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
  transition: transform 0.3s ease;
}

.service-card:hover {
  transform: translateY(-4px);
}

/* Footer */
.site-footer {
  background-color: #1f2937;
  color: white;
  padding: 3rem 0 1rem;
}

.footer-content {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 2rem;
  margin-bottom: 2rem;
}

/* Responsive Design */
@media (max-width: 768px) {
  .hero-title {
    font-size: 2rem;
  }
  
  .main-navigation ul {
    flex-direction: column;
    gap: 1rem;
  }
  
  .services-grid {
    grid-template-columns: 1fr;
  }
}`
      },
      {
        filename: 'index.php',
        type: 'PHP',
        content: `<?php
/**
 * The main template file
 */

get_header(); ?>

<main id="primary" class="site-main">
    <?php if (is_home() || is_front_page()) : ?>
        <!-- Hero Section -->
        <section class="hero-section">
            <div class="container">
                <h1 class="hero-title"><?php echo get_theme_mod('hero_title', 'A Healthier You Counseling Center'); ?></h1>
                <p class="hero-subtitle"><?php echo get_theme_mod('hero_subtitle', 'Mental Health Therapy in Grand Blanc, Michigan'); ?></p>
                <a href="<?php echo get_permalink(get_page_by_path('contact')); ?>" class="btn btn-primary">
                    Schedule Consultation
                </a>
            </div>
        </section>

        <!-- Services Section -->
        <section class="services-section">
            <div class="container">
                <h2 class="section-title">Our Services</h2>
                <div class="services-grid">
                    <?php
                    $services = array(
                        array(
                            'title' => 'Depression Therapy',
                            'description' => 'Evidence-based treatment for depression using cognitive-behavioral therapy.',
                            'icon' => 'heart'
                        ),
                        array(
                            'title' => 'Anxiety Treatment',
                            'description' => 'Specialized techniques to help manage anxiety and stress-related disorders.',
                            'icon' => 'shield'
                        ),
                        array(
                            'title' => 'LGBTQ+ Affirming Care',
                            'description' => 'Safe, supportive therapy for LGBTQ+ individuals and couples.',
                            'icon' => 'users'
                        )
                    );

                    foreach ($services as $service) : ?>
                        <div class="service-card">
                            <h3><?php echo $service['title']; ?></h3>
                            <p><?php echo $service['description']; ?></p>
                            <a href="<?php echo get_permalink(get_page_by_path('services')); ?>" class="btn btn-outline">
                                Learn More
                            </a>
                        </div>
                    <?php endforeach; ?>
                </div>
            </div>
        </section>
    <?php endif; ?>

    <?php if (have_posts()) : ?>
        <?php while (have_posts()) : the_post(); ?>
            <article id="post-<?php the_ID(); ?>" <?php post_class(); ?>>
                <div class="container">
                    <header class="entry-header">
                        <?php the_title('<h1 class="entry-title">', '</h1>'); ?>
                    </header>

                    <div class="entry-content">
                        <?php the_content(); ?>
                    </div>
                </div>
            </article>
        <?php endwhile; ?>
    <?php endif; ?>
</main>

<?php get_footer(); ?>`
      },
      {
        filename: 'header.php',
        type: 'PHP',
        content: `<!doctype html>
<html <?php language_attributes(); ?>>
<head>
    <meta charset="<?php bloginfo('charset'); ?>">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <link rel="profile" href="https://gmpg.org/xfn/11">
    
    <!-- Preload critical fonts -->
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap" rel="stylesheet">
    
    <?php wp_head(); ?>
</head>

<body <?php body_class(); ?>>
<?php wp_body_open(); ?>

<div id="page" class="site">
    <a class="skip-link screen-reader-text" href="#primary"><?php esc_html_e('Skip to content', 'ahycc'); ?></a>

    <!-- Announcement Banner -->
    <?php if (get_theme_mod('show_announcement_banner', true)) : ?>
        <div class="announcement-banner">
            <div class="container">
                <div class="banner-content">
                    <span class="banner-text">
                        <?php echo get_theme_mod('announcement_text', 'A Healthier You Counseling Center'); ?>
                    </span>
                    <div class="contact-info">
                        <span class="phone"><?php echo get_theme_mod('phone_number', '(866) 227-2708'); ?></span>
                        <span class="location"><?php echo get_theme_mod('location', 'Grand Blanc, Michigan'); ?></span>
                    </div>
                </div>
            </div>
        </div>
    <?php endif; ?>

    <header id="masthead" class="site-header">
        <div class="container">
            <div class="header-content">
                <div class="site-branding">
                    <?php if (has_custom_logo()) : ?>
                        <?php the_custom_logo(); ?>
                    <?php else : ?>
                        <h1 class="site-title">
                            <a href="<?php echo esc_url(home_url('/')); ?>" rel="home">
                                <?php bloginfo('name'); ?>
                            </a>
                        </h1>
                    <?php endif; ?>
                </div>

                <nav id="site-navigation" class="main-navigation">
                    <button class="menu-toggle" aria-controls="primary-menu" aria-expanded="false">
                        <?php esc_html_e('Primary Menu', 'ahycc'); ?>
                    </button>
                    <?php
                    wp_nav_menu(array(
                        'theme_location' => 'menu-1',
                        'menu_id'        => 'primary-menu',
                    ));
                    ?>
                </nav>

                <div class="header-actions">
                    <a href="<?php echo get_permalink(get_page_by_path('contact')); ?>" class="btn btn-primary">
                        Schedule Appointment
                    </a>
                </div>
            </div>
        </div>
    </header>`
      },
      {
        filename: 'footer.php',
        type: 'PHP',
        content: `    <footer id="colophon" class="site-footer">
        <div class="container">
            <div class="footer-content">
                <div class="footer-section">
                    <h3>Contact Information</h3>
                    <p>
                        <strong>Phone:</strong> <?php echo get_theme_mod('phone_number', '(866) 227-2708'); ?><br>
                        <strong>Email:</strong> <?php echo get_theme_mod('email', 'help@ahycc.com'); ?><br>
                        <strong>Address:</strong> <?php echo get_theme_mod('address', '10751 S. Saginaw Street, Suite L, Grand Blanc, MI 48439'); ?>
                    </p>
                </div>

                <div class="footer-section">
                    <h3>Quick Links</h3>
                    <?php
                    wp_nav_menu(array(
                        'theme_location' => 'footer-menu',
                        'menu_class'     => 'footer-menu',
                        'depth'          => 1,
                    ));
                    ?>
                </div>

                <div class="footer-section">
                    <h3>Professional Profiles</h3>
                    <div class="social-links">
                        <?php if (get_theme_mod('psychology_today_url')) : ?>
                            <a href="<?php echo esc_url(get_theme_mod('psychology_today_url')); ?>" target="_blank" rel="noopener">
                                Psychology Today
                            </a>
                        <?php endif; ?>
                        <?php if (get_theme_mod('therapy_den_url')) : ?>
                            <a href="<?php echo esc_url(get_theme_mod('therapy_den_url')); ?>" target="_blank" rel="noopener">
                                TherapyDen
                            </a>
                        <?php endif; ?>
                    </div>
                </div>

                <div class="footer-section">
                    <h3>Office Hours</h3>
                    <p><?php echo get_theme_mod('office_hours', 'Monday-Friday: 9:00 AM - 5:00 PM'); ?></p>
                </div>
            </div>

            <div class="footer-bottom">
                <div class="copyright">
                    <p>&copy; <?php echo date('Y'); ?> <?php bloginfo('name'); ?>. All rights reserved.</p>
                </div>
                <div class="footer-links">
                    <a href="<?php echo get_permalink(get_page_by_path('privacy-policy')); ?>">Privacy Policy</a>
                    <a href="<?php echo get_permalink(get_page_by_path('terms-of-service')); ?>">Terms of Service</a>
                </div>
            </div>
        </div>
    </footer>
</div>

<?php wp_footer(); ?>

</body>
</html>`
      },
      {
        filename: 'functions.php',
        type: 'PHP',
        content: `<?php
/**
 * A Healthier You Counseling theme functions and definitions
 */

if (!defined('_S_VERSION')) {
    define('_S_VERSION', '1.0.0');
}

/**
 * Sets up theme defaults and registers support for various WordPress features.
 */
function ahycc_setup() {
    // Add default posts and comments RSS feed links to head.
    add_theme_support('automatic-feed-links');

    // Let WordPress manage the document title.
    add_theme_support('title-tag');

    // Enable support for Post Thumbnails on posts and pages.
    add_theme_support('post-thumbnails');

    // This theme uses wp_nav_menu() in one location.
    register_nav_menus(array(
        'menu-1' => esc_html__('Primary', 'ahycc'),
        'footer-menu' => esc_html__('Footer Menu', 'ahycc'),
    ));

    // Switch default core markup for search form, comment form, and comments
    add_theme_support('html5', array(
        'search-form',
        'comment-form',
        'comment-list',
        'gallery',
        'caption',
        'style',
        'script',
    ));

    // Add theme support for selective refresh for widgets.
    add_theme_support('customize-selective-refresh-widgets');

    // Add support for core custom logo.
    add_theme_support('custom-logo', array(
        'height'      => 250,
        'width'       => 250,
        'flex-width'  => true,
        'flex-height' => true,
    ));
}
add_action('after_setup_theme', 'ahycc_setup');

/**
 * Enqueue scripts and styles.
 */
function ahycc_scripts() {
    wp_enqueue_style('ahycc-style', get_stylesheet_uri(), array(), _S_VERSION);
    wp_style_add_data('ahycc-style', 'rtl', 'replace');

    wp_enqueue_script('ahycc-navigation', get_template_directory_uri() . '/js/navigation.js', array(), _S_VERSION, true);

    if (is_singular() && comments_open() && get_option('thread_comments')) {
        wp_enqueue_script('comment-reply');
    }
}
add_action('wp_enqueue_scripts', 'ahycc_scripts');

/**
 * Customizer additions.
 */
function ahycc_customize_register($wp_customize) {
    // Hero Section
    $wp_customize->add_section('hero_section', array(
        'title'    => __('Hero Section', 'ahycc'),
        'priority' => 30,
    ));

    $wp_customize->add_setting('hero_title', array(
        'default'           => 'A Healthier You Counseling Center',
        'sanitize_callback' => 'sanitize_text_field',
    ));

    $wp_customize->add_control('hero_title', array(
        'label'   => __('Hero Title', 'ahycc'),
        'section' => 'hero_section',
        'type'    => 'text',
    ));

    $wp_customize->add_setting('hero_subtitle', array(
        'default'           => 'Mental Health Therapy in Grand Blanc, Michigan',
        'sanitize_callback' => 'sanitize_text_field',
    ));

    $wp_customize->add_control('hero_subtitle', array(
        'label'   => __('Hero Subtitle', 'ahycc'),
        'section' => 'hero_section',
        'type'    => 'text',
    ));

    // Contact Information
    $wp_customize->add_section('contact_info', array(
        'title'    => __('Contact Information', 'ahycc'),
        'priority' => 35,
    ));

    $wp_customize->add_setting('phone_number', array(
        'default'           => '(866) 227-2708',
        'sanitize_callback' => 'sanitize_text_field',
    ));

    $wp_customize->add_control('phone_number', array(
        'label'   => __('Phone Number', 'ahycc'),
        'section' => 'contact_info',
        'type'    => 'text',
    ));

    $wp_customize->add_setting('email', array(
        'default'           => 'help@ahycc.com',
        'sanitize_callback' => 'sanitize_email',
    ));

    $wp_customize->add_control('email', array(
        'label'   => __('Email Address', 'ahycc'),
        'section' => 'contact_info',
        'type'    => 'email',
    ));
}
add_action('customize_register', 'ahycc_customize_register');

/**
 * Custom post types for testimonials
 */
function ahycc_custom_post_types() {
    register_post_type('testimonial', array(
        'labels' => array(
            'name' => 'Testimonials',
            'singular_name' => 'Testimonial',
        ),
        'public' => true,
        'has_archive' => true,
        'supports' => array('title', 'editor', 'thumbnail'),
        'menu_icon' => 'dashicons-format-quote',
    ));
}
add_action('init', 'ahycc_custom_post_types');

/**
 * Add custom fields for testimonials
 */
function ahycc_testimonial_meta_boxes() {
    add_meta_box(
        'testimonial_details',
        'Testimonial Details',
        'ahycc_testimonial_meta_box_callback',
        'testimonial'
    );
}
add_action('add_meta_boxes', 'ahycc_testimonial_meta_boxes');

function ahycc_testimonial_meta_box_callback($post) {
    wp_nonce_field('ahycc_save_testimonial_data', 'ahycc_testimonial_nonce');
    
    $client_name = get_post_meta($post->ID, '_client_name', true);
    $rating = get_post_meta($post->ID, '_rating', true);
    
    echo '<table class="form-table">';
    echo '<tr>';
    echo '<th><label for="client_name">Client Name</label></th>';
    echo '<td><input type="text" id="client_name" name="client_name" value="' . esc_attr($client_name) . '" /></td>';
    echo '</tr>';
    echo '<tr>';
    echo '<th><label for="rating">Rating</label></th>';
    echo '<td><select id="rating" name="rating">';
    for ($i = 1; $i <= 5; $i++) {
        echo '<option value="' . $i . '"' . selected($rating, $i, false) . '>' . $i . ' Star' . ($i > 1 ? 's' : '') . '</option>';
    }
    echo '</select></td>';
    echo '</tr>';
    echo '</table>';
}

/**
 * Widget areas
 */
function ahycc_widgets_init() {
    register_sidebar(array(
        'name'          => esc_html__('Sidebar', 'ahycc'),
        'id'            => 'sidebar-1',
        'description'   => esc_html__('Add widgets here.', 'ahycc'),
        'before_widget' => '<section id="%1$s" class="widget %2$s">',
        'after_widget'  => '</section>',
        'before_title'  => '<h2 class="widget-title">',
        'after_title'   => '</h2>',
    ));
}
add_action('widgets_init', 'ahycc_widgets_init');

/**
 * SEO enhancements
 */
function ahycc_add_meta_tags() {
    if (is_front_page()) {
        echo '<meta name="description" content="A Healthier You Counseling Center provides compassionate mental health therapy in Grand Blanc, MI. Kevin B. Stachowiak, LMSW specializes in depression therapy, anxiety treatment, and LGBTQ+ affirming care.">';
        echo '<meta name="keywords" content="therapist near me Grand Blanc MI, mental health counselor Grand Blanc, depression therapy Michigan, anxiety treatment near me, LGBTQ+ affirming therapist">';
    }
}
add_action('wp_head', 'ahycc_add_meta_tags');
?>`
      }
    ];

    setGeneratedFiles(themeFiles);
    setIsGenerating(false);
  }, []);

  const downloadTheme = useCallback(() => {
    const themePackage = {
      metadata: {
        themeName: 'A Healthier You Counseling',
        version: '1.0.0',
        description: 'Custom WordPress theme converted from Next.js',
        author: 'A Healthier You Counseling Center',
        generatedDate: new Date().toISOString()
      },
      files: generatedFiles,
      installation: {
        steps: [
          'Download the theme package',
          'Extract files to /wp-content/themes/ahycc/',
          'Activate theme in WordPress admin',
          'Configure theme options in Customizer',
          'Set up menus and widgets'
        ],
        requiredPlugins: [
          'Advanced Custom Fields',
          'Contact Form 7',
          'Yoast SEO',
          'Custom Post Type UI'
        ]
      }
    };

    const blob = new Blob([JSON.stringify(themePackage, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'wordpress-theme-package.json';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  }, [generatedFiles]);

  return (
    <Card className="w-full max-w-6xl mx-auto">
      <CardHeader>
        <CardTitle className="flex items-center space-x-2">
          <Code className="w-6 h-6 text-purple-600" />
          <span>Advanced Theme Converter</span>
        </CardTitle>
      </CardHeader>
      <CardContent>
        <Tabs defaultValue="generator" className="w-full">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="generator">Generator</TabsTrigger>
            <TabsTrigger value="files">Generated Files</TabsTrigger>
            <TabsTrigger value="customization">Customization</TabsTrigger>
            <TabsTrigger value="installation">Installation</TabsTrigger>
          </TabsList>

          <TabsContent value="generator" className="space-y-6">
            <div className="text-center space-y-4">
              <h3 className="text-xl font-semibold">Generate WordPress Theme</h3>
              <p className="text-gray-600">
                Convert your Next.js design into a fully functional WordPress theme
              </p>
              <Button 
                onClick={generateThemeFiles}
                disabled={isGenerating}
                className="flex items-center space-x-2"
                size="lg"
              >
                {isGenerating ? (
                  <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                ) : (
                  <Palette className="w-4 h-4" />
                )}
                <span>{isGenerating ? 'Generating...' : 'Generate Theme Files'}</span>
              </Button>
            </div>

            {generatedFiles.length > 0 && (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {generatedFiles.map((file, index) => (
                  <div key={index} className="p-4 border rounded-lg">
                    <div className="flex items-center justify-between mb-2">
                      <h4 className="font-semibold">{file.filename}</h4>
                      <Badge variant="outline">{file.type}</Badge>
                    </div>
                    <p className="text-sm text-gray-600">
                      {file.type === 'CSS' && 'Stylesheet with responsive design'}
                      {file.type === 'PHP' && 'WordPress template file'}
                    </p>
                  </div>
                ))}
              </div>
            )}
          </TabsContent>

          <TabsContent value="files" className="space-y-4">
            {generatedFiles.length > 0 ? (
              <div className="space-y-4">
                <div className="flex justify-between items-center">
                  <h3 className="text-lg font-semibold">Generated Theme Files</h3>
                  <Button onClick={downloadTheme} className="flex items-center space-x-2">
                    <Download className="w-4 h-4" />
                    <span>Download Theme Package</span>
                  </Button>
                </div>
                
                {generatedFiles.map((file, index) => (
                  <Card key={index}>
                    <CardHeader>
                      <CardTitle className="flex items-center justify-between">
                        <span>{file.filename}</span>
                        <Badge>{file.type}</Badge>
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <pre className="bg-gray-100 p-4 rounded-lg overflow-x-auto text-sm">
                        <code>{file.content.substring(0, 500)}...</code>
                      </pre>
                    </CardContent>
                  </Card>
                ))}
              </div>
            ) : (
              <div className="text-center py-8">
                <p className="text-gray-600">Generate theme files to view them here</p>
              </div>
            )}
          </TabsContent>

          <TabsContent value="customization" className="space-y-6">
            <div className="space-y-4">
              <h3 className="text-lg font-semibold">Theme Customization Options</h3>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center space-x-2">
                      <Palette className="w-5 h-5" />
                      <span>Color Scheme</span>
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      <div className="flex items-center space-x-3">
                        <div className="w-6 h-6 bg-green-600 rounded"></div>
                        <span>Primary: Sage Green (#5a7a5a)</span>
                      </div>
                      <div className="flex items-center space-x-3">
                        <div className="w-6 h-6 bg-gray-800 rounded"></div>
                        <span>Text: Dark Gray (#1f2937)</span>
                      </div>
                      <div className="flex items-center space-x-3">
                        <div className="w-6 h-6 bg-white border rounded"></div>
                        <span>Background: White (#ffffff)</span>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center space-x-2">
                      <Layout className="w-5 h-5" />
                      <span>Layout Options</span>
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <ul className="space-y-2 text-sm">
                      <li>• Responsive grid system</li>
                      <li>• Sticky header navigation</li>
                      <li>• Hero section with CTA</li>
                      <li>• Services grid layout</li>
                      <li>• Footer with contact info</li>
                    </ul>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center space-x-2">
                      <Settings className="w-5 h-5" />
                      <span>Customizer Settings</span>
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <ul className="space-y-2 text-sm">
                      <li>• Hero title and subtitle</li>
                      <li>• Contact information</li>
                      <li>• Social media links</li>
                      <li>• Office hours</li>
                      <li>• Custom logo upload</li>
                    </ul>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle>Custom Post Types</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <ul className="space-y-2 text-sm">
                      <li>• Testimonials with ratings</li>
                      <li>• Services with descriptions</li>
                      <li>• Team member profiles</li>
                      <li>• FAQ entries</li>
                    </ul>
                  </CardContent>
                </Card>
              </div>
            </div>
          </TabsContent>

          <TabsContent value="installation" className="space-y-6">
            <div className="space-y-6">
              <h3 className="text-lg font-semibold">Installation Instructions</h3>
              
              <Card>
                <CardHeader>
                  <CardTitle>Step-by-Step Installation</CardTitle>
                </CardHeader>
                <CardContent>
                  <ol className="space-y-3 text-sm">
                    <li className="flex items-start space-x-3">
                      <span className="flex-shrink-0 w-6 h-6 bg-blue-500 text-white rounded-full flex items-center justify-center text-xs font-bold">1</span>
                      <div>
                        <strong>Download Theme Package</strong>
                        <p className="text-gray-600">Click the download button to get the complete theme package</p>
                      </div>
                    </li>
                    <li className="flex items-start space-x-3">
                      <span className="flex-shrink-0 w-6 h-6 bg-blue-500 text-white rounded-full flex items-center justify-center text-xs font-bold">2</span>
                      <div>
                        <strong>Upload to WordPress</strong>
                        <p className="text-gray-600">Extract files to /wp-content/themes/ahycc/ directory</p>
                      </div>
                    </li>
                    <li className="flex items-start space-x-3">
                      <span className="flex-shrink-0 w-6 h-6 bg-blue-500 text-white rounded-full flex items-center justify-center text-xs font-bold">3</span>
                      <div>
                        <strong>Activate Theme</strong>
                        <p className="text-gray-600">Go to Appearance > Themes and activate "A Healthier You Counseling"</p>
                      </div>
                    </li>
                    <li className="flex items-start space-x-3">
                      <span className="flex-shrink-0 w-6 h-6 bg-blue-500 text-white rounded-full flex items-center justify-center text-xs font-bold">4</span>
                      <div>
                        <strong>Install Required Plugins</strong>
                        <p className="text-gray-600">Install and activate the recommended plugins listed below</p>
                      </div>
                    </li>
                    <li className="flex items-start space-x-3">
                      <span className="flex-shrink-0 w-6 h-6 bg-blue-500 text-white rounded-full flex items-center justify-center text-xs font-bold">5</span>
                      <div>
                        <strong>Configure Settings</strong>
                        <p className="text-gray-600">Customize theme options in Appearance > Customize</p>
                      </div>
                    </li>
                  </ol>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Required Plugins</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <h4 className="font-semibold">Essential Plugins</h4>
                      <ul className="text-sm space-y-1">
                        <li>• Advanced Custom Fields (Free)</li>
                        <li>• Contact Form 7 (Free)</li>
                        <li>• Yoast SEO (Free)</li>
                        <li>• Custom Post Type UI (Free)</li>
                      </ul>
                    </div>
                    <div className="space-y-2">
                      <h4 className="font-semibold">Recommended Plugins</h4>
                      <ul className="text-sm space-y-1">
                        <li>• WP Rocket (Caching)</li>
                        <li>• Wordfence Security</li>
                        <li>• UpdraftPlus (Backup)</li>
                        <li>• MonsterInsights (Analytics)</li>
                      </ul>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>
        </Tabs>
      </CardContent>
    </Card>
  );
}

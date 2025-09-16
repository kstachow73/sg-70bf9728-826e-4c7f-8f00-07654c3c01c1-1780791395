
import React, { useState, useCallback } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Download, Copy, Check, Palette, Code, Settings, FileText } from "lucide-react";

interface ThemeConfig {
  name: string;
  description: string;
  version: string;
  author: string;
  textDomain: string;
  colors: {
    primary: string;
    secondary: string;
    accent: string;
    background: string;
    text: string;
  };
  typography: {
    headingFont: string;
    bodyFont: string;
    fontSize: string;
  };
  layout: {
    containerWidth: string;
    sidebarWidth: string;
    headerHeight: string;
  };
}

const AdvancedThemeConverter: React.FC = () => {
  const [themeConfig, setThemeConfig] = useState<ThemeConfig>({
    name: "A Healthier You Theme",
    description: "Professional therapy website theme converted from Next.js",
    version: "1.0.0",
    author: "A Healthier You Counseling",
    textDomain: "ahealthieryou",
    colors: {
      primary: "#10b981",
      secondary: "#059669",
      accent: "#34d399",
      background: "#ffffff",
      text: "#1f2937"
    },
    typography: {
      headingFont: "Inter",
      bodyFont: "Inter",
      fontSize: "16px"
    },
    layout: {
      containerWidth: "1200px",
      sidebarWidth: "300px",
      headerHeight: "80px"
    }
  });

  const [copiedFiles, setCopiedFiles] = useState<Set<string>>(new Set());
  const [generatedFiles, setGeneratedFiles] = useState<{[key: string]: string}>({});

  const handleConfigChange = useCallback((section: keyof ThemeConfig, field: string, value: string) => {
    setThemeConfig(prev => {
      const sectionValue = prev[section];
      if (typeof sectionValue === 'object' && sectionValue !== null) {
        return {
          ...prev,
          [section]: {
            ...(sectionValue as object),
            [field]: value
          }
        };
      }
      // This part handles top-level string properties, but the UI doesn't seem to have inputs for them like this.
      // A more robust way might be to separate handlers or check field.
      // For now, assuming nested updates.
      return { ...prev };
    });
  }, []);

  const handleRootConfigChange = useCallback((field: keyof ThemeConfig, value: string) => {
    setThemeConfig(prev => ({
        ...prev,
        [field]: value
    }));
  }, []);


  const generateStyleCSS = useCallback(() => {
    return `/*
Theme Name: ${themeConfig.name}
Description: ${themeConfig.description}
Version: ${themeConfig.version}
Author: ${themeConfig.author}
Text Domain: ${themeConfig.textDomain}
*/

/* CSS Variables */
:root {
  --color-primary: ${themeConfig.colors.primary};
  --color-secondary: ${themeConfig.colors.secondary};
  --color-accent: ${themeConfig.colors.accent};
  --color-background: ${themeConfig.colors.background};
  --color-text: ${themeConfig.colors.text};
  --font-heading: '${themeConfig.typography.headingFont}', sans-serif;
  --font-body: '${themeConfig.typography.bodyFont}', sans-serif;
  --font-size-base: ${themeConfig.typography.fontSize};
  --container-width: ${themeConfig.layout.containerWidth};
  --sidebar-width: ${themeConfig.layout.sidebarWidth};
  --header-height: ${themeConfig.layout.headerHeight};
}

/* Reset and Base Styles */
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

body {
  font-family: var(--font-body);
  font-size: var(--font-size-base);
  line-height: 1.6;
  color: var(--color-text);
  background-color: var(--color-background);
}

/* Typography */
h1, h2, h3, h4, h5, h6 {
  font-family: var(--font-heading);
  font-weight: 700;
  line-height: 1.2;
  margin-bottom: 1rem;
}

h1 { font-size: 2.5rem; }
h2 { font-size: 2rem; }
h3 { font-size: 1.75rem; }
h4 { font-size: 1.5rem; }
h5 { font-size: 1.25rem; }
h6 { font-size: 1rem; }

/* Layout */
.container {
  max-width: var(--container-width);
  margin: 0 auto;
  padding: 0 1rem;
}

.header {
  height: var(--header-height);
  background-color: var(--color-background);
  border-bottom: 1px solid #e5e7eb;
  position: sticky;
  top: 0;
  z-index: 1000;
}

.sidebar {
  width: var(--sidebar-width);
  background-color: #f9fafb;
  padding: 2rem 1rem;
}

/* Components */
.btn {
  display: inline-block;
  padding: 0.75rem 1.5rem;
  background-color: var(--color-primary);
  color: white;
  text-decoration: none;
  border-radius: 0.375rem;
  border: none;
  cursor: pointer;
  font-weight: 600;
  transition: all 0.2s;
}

.btn:hover {
  background-color: var(--color-secondary);
  transform: translateY(-1px);
}

.btn-secondary {
  background-color: transparent;
  color: var(--color-primary);
  border: 2px solid var(--color-primary);
}

.btn-secondary:hover {
  background-color: var(--color-primary);
  color: white;
}

.card {
  background-color: white;
  border-radius: 0.5rem;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
  padding: 1.5rem;
  margin-bottom: 1.5rem;
}

/* WordPress Specific */
.wp-block-group {
  margin-bottom: 2rem;
}

.wp-block-columns {
  display: flex;
  gap: 2rem;
  flex-wrap: wrap;
}

.wp-block-column {
  flex: 1;
  min-width: 300px;
}

/* Responsive Design */
@media (max-width: 768px) {
  .container {
    padding: 0 0.5rem;
  }
  
  .wp-block-columns {
    flex-direction: column;
  }
  
  .sidebar {
    width: 100%;
    order: 2;
  }
  
  h1 { font-size: 2rem; }
  h2 { font-size: 1.75rem; }
  h3 { font-size: 1.5rem; }
}

/* Accessibility */
.sr-only {
  position: absolute;
  width: 1px;
  height: 1px;
  padding: 0;
  margin: -1px;
  overflow: hidden;
  clip: rect(0, 0, 0, 0);
  white-space: nowrap;
  border: 0;
}

/* Focus styles */
a:focus,
button:focus,
input:focus,
textarea:focus,
select:focus {
  outline: 2px solid var(--color-primary);
  outline-offset: 2px;
}`;
  }, [themeConfig]);

  const generateFunctionsPhp = useCallback(() => {
    return `<?php
/**
 * ${themeConfig.name} functions and definitions
 *
 * @package ${themeConfig.textDomain}
 */

// Prevent direct access
if (!defined('ABSPATH')) {
    exit;
}

// Theme setup
function ${themeConfig.textDomain}_setup() {
    // Add theme support
    add_theme_support('title-tag');
    add_theme_support('post-thumbnails');
    add_theme_support('html5', array(
        'search-form',
        'comment-form',
        'comment-list',
        'gallery',
        'caption',
        'style',
        'script'
    ));
    add_theme_support('customize-selective-refresh-widgets');
    add_theme_support('wp-block-styles');
    add_theme_support('align-wide');
    add_theme_support('editor-styles');
    add_editor_style('style.css');

    // Register navigation menus
    register_nav_menus(array(
        'primary' => esc_html__('Primary Menu', '${themeConfig.textDomain}'),
        'footer' => esc_html__('Footer Menu', '${themeConfig.textDomain}'),
    ));

    // Set content width
    global $content_width;
    if (!isset($content_width)) {
        $content_width = 1200;
    }
}
add_action('after_setup_theme', '${themeConfig.textDomain}_setup');

// Enqueue scripts and styles
function ${themeConfig.textDomain}_scripts() {
    // Main stylesheet
    wp_enqueue_style(
        '${themeConfig.textDomain}-style',
        get_stylesheet_uri(),
        array(),
        '${themeConfig.version}'
    );

    // Custom JavaScript
    wp_enqueue_script(
        '${themeConfig.textDomain}-script',
        get_template_directory_uri() . '/js/main.js',
        array('jquery'),
        '${themeConfig.version}',
        true
    );

    // Localize script for AJAX
    wp_localize_script('${themeConfig.textDomain}-script', 'ajax_object', array(
        'ajax_url' => admin_url('admin-ajax.php'),
        'nonce' => wp_create_nonce('${themeConfig.textDomain}_nonce')
    ));

    // Comment reply script
    if (is_singular() && comments_open() && get_option('thread_comments')) {
        wp_enqueue_script('comment-reply');
    }
}
add_action('wp_enqueue_scripts', '${themeConfig.textDomain}_scripts');

// Widget areas
function ${themeConfig.textDomain}_widgets_init() {
    register_sidebar(array(
        'name'          => esc_html__('Sidebar', '${themeConfig.textDomain}'),
        'id'            => 'sidebar-1',
        'description'   => esc_html__('Add widgets here.', '${themeConfig.textDomain}'),
        'before_widget' => '<section id="%1$s" class="widget %2$s">',
        'after_widget'  => '</section>',
        'before_title'  => '<h3 class="widget-title">',
        'after_title'   => '</h3>',
    ));

    register_sidebar(array(
        'name'          => esc_html__('Footer', '${themeConfig.textDomain}'),
        'id'            => 'footer-1',
        'description'   => esc_html__('Footer widget area.', '${themeConfig.textDomain}'),
        'before_widget' => '<div id="%1$s" class="footer-widget %2$s">',
        'after_widget'  => '</div>',
        'before_title'  => '<h4 class="footer-widget-title">',
        'after_title'   => '</h4>',
    ));
}
add_action('widgets_init', '${themeConfig.textDomain}_widgets_init');

// Custom post types for therapy services
function ${themeConfig.textDomain}_custom_post_types() {
    // Services post type
    register_post_type('services', array(
        'labels' => array(
            'name' => 'Services',
            'singular_name' => 'Service',
            'add_new' => 'Add New Service',
            'add_new_item' => 'Add New Service',
            'edit_item' => 'Edit Service',
            'new_item' => 'New Service',
            'view_item' => 'View Service',
            'search_items' => 'Search Services',
            'not_found' => 'No services found',
            'not_found_in_trash' => 'No services found in trash'
        ),
        'public' => true,
        'has_archive' => true,
        'supports' => array('title', 'editor', 'thumbnail', 'excerpt'),
        'menu_icon' => 'dashicons-heart',
        'rewrite' => array('slug' => 'services')
    ));

    // Testimonials post type
    register_post_type('testimonials', array(
        'labels' => array(
            'name' => 'Testimonials',
            'singular_name' => 'Testimonial',
            'add_new' => 'Add New Testimonial',
            'add_new_item' => 'Add New Testimonial',
            'edit_item' => 'Edit Testimonial',
            'new_item' => 'New Testimonial',
            'view_item' => 'View Testimonial',
            'search_items' => 'Search Testimonials',
            'not_found' => 'No testimonials found',
            'not_found_in_trash' => 'No testimonials found in trash'
        ),
        'public' => true,
        'has_archive' => true,
        'supports' => array('title', 'editor', 'thumbnail'),
        'menu_icon' => 'dashicons-format-quote',
        'rewrite' => array('slug' => 'testimonials')
    ));
}
add_action('init', '${themeConfig.textDomain}_custom_post_types');

// Security enhancements
function ${themeConfig.textDomain}_security_headers() {
    if (!is_admin()) {
        header('X-Content-Type-Options: nosniff');
        header('X-Frame-Options: SAMEORIGIN');
        header('X-XSS-Protection: 1; mode=block');
        header('Referrer-Policy: strict-origin-when-cross-origin');
    }
}
add_action('send_headers', '${themeConfig.textDomain}_security_headers');

// Remove WordPress version from head
remove_action('wp_head', 'wp_generator');

// Disable XML-RPC
add_filter('xmlrpc_enabled', '__return_false');
?>`;
  }, [themeConfig]);

  const copyToClipboard = useCallback(async (text: string, fileName: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedFiles(prev => new Set([...prev, fileName]));
      setTimeout(() => {
        setCopiedFiles(prev => {
          const newSet = new Set(prev);
          newSet.delete(fileName);
          return newSet;
        });
      }, 2000);
    } catch (err) {
      console.error("Failed to copy text: ", err);
    }
  }, []);

  const downloadFile = useCallback((content: string, fileName: string) => {
    const blob = new Blob([content], { type: "text/plain" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = fileName;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  }, []);

  const generateAllFiles = useCallback(() => {
    const files = {
      "style.css": generateStyleCSS(),
      "functions.php": generateFunctionsPhp(),
      "index.php": `<?php get_header(); ?>
<main>
  <div class="container">
    <h1>Welcome to ${themeConfig.name}</h1>
    <p>Your WordPress theme is ready!</p>
  </div>
</main>
<?php get_footer(); ?>`,
      "header.php": `<!DOCTYPE html>
<html <?php language_attributes(); ?>>
<head>
  <meta charset="<?php bloginfo('charset'); ?>">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <?php wp_head(); ?>
</head>
<body <?php body_class(); ?>>
<header class="header">
  <div class="container">
    <h1><?php bloginfo('name'); ?></h1>
  </div>
</header>`,
      "footer.php": `<footer class="footer">
  <div class="container">
    <p>&copy; <?php echo date('Y'); ?> <?php bloginfo('name'); ?></p>
  </div>
</footer>
<?php wp_footer(); ?>
</body>
</html>`
    };

    setGeneratedFiles(files);
    return files;
  }, [themeConfig, generateStyleCSS, generateFunctionsPhp]);

  const downloadAllFiles = useCallback(() => {
    const files = generateAllFiles();
    Object.entries(files).forEach(([fileName, content]) => {
      downloadFile(content, fileName);
    });
  }, [generateAllFiles, downloadFile]);

  return (
    <Card className="w-full max-w-6xl mx-auto">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Code className="w-6 h-6" />
          Advanced WordPress Theme Converter
        </CardTitle>
        <p className="text-gray-600">
          Convert your Next.js therapy website into a complete WordPress theme with advanced customization options.
        </p>
      </CardHeader>

      <CardContent>
        <Tabs defaultValue="config" className="w-full">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="config">Configuration</TabsTrigger>
            <TabsTrigger value="preview">Preview</TabsTrigger>
            <TabsTrigger value="files">Generated Files</TabsTrigger>
            <TabsTrigger value="download">Download</TabsTrigger>
          </TabsList>

          <TabsContent value="config" className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Settings className="w-5 h-5" />
                    Theme Information
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium mb-1">Theme Name</label>
                    <Input
                      value={themeConfig.name}
                      onChange={(e) => handleRootConfigChange("name", e.target.value)}
                      placeholder="Enter theme name"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-1">Description</label>
                    <Textarea
                      value={themeConfig.description}
                      onChange={(e) => handleRootConfigChange("description", e.target.value)}
                      placeholder="Enter theme description"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-1">Version</label>
                    <Input
                      value={themeConfig.version}
                      onChange={(e) => handleRootConfigChange("version", e.target.value)}
                      placeholder="1.0.0"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-1">Author</label>
                    <Input
                      value={themeConfig.author}
                      onChange={(e) => handleRootConfigChange("author", e.target.value)}
                      placeholder="Enter author name"
                    />
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Palette className="w-5 h-5" />
                    Color Scheme
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium mb-1">Primary Color</label>
                    <Input
                      type="color"
                      value={themeConfig.colors.primary}
                      onChange={(e) => handleConfigChange("colors", "primary", e.target.value)}
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-1">Secondary Color</label>
                    <Input
                      type="color"
                      value={themeConfig.colors.secondary}
                      onChange={(e) => handleConfigChange("colors", "secondary", e.target.value)}
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-1">Accent Color</label>
                    <Input
                      type="color"
                      value={themeConfig.colors.accent}
                      onChange={(e) => handleConfigChange("colors", "accent", e.target.value)}
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-1">Text Color</label>
                    <Input
                      type="color"
                      value={themeConfig.colors.text}
                      onChange={(e) => handleConfigChange("colors", "text", e.target.value)}
                    />
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="preview" className="space-y-4">
            <Alert>
              <AlertDescription>
                Preview shows how your WordPress theme will look with the current configuration.
              </AlertDescription>
            </Alert>
            <div className="border rounded-lg p-6 bg-white">
              <div 
                className="preview-header p-4 text-white rounded-t-lg"
                style={{ backgroundColor: themeConfig.colors.primary }}
              >
                <h1 className="text-2xl font-bold">{themeConfig.name}</h1>
                <p>Professional Therapy Website</p>
              </div>
              <div className="preview-content p-6">
                <h2 style={{ color: themeConfig.colors.text }}>Welcome to Our Practice</h2>
                <p style={{ color: themeConfig.colors.text }}>
                  This is a preview of how your WordPress theme will appear.
                </p>
                <button 
                  className="px-4 py-2 rounded text-white mt-4"
                  style={{ backgroundColor: themeConfig.colors.secondary }}
                >
                  Schedule Appointment
                </button>
              </div>
            </div>
          </TabsContent>

          <TabsContent value="files" className="space-y-4">
            <div className="grid gap-4">
              {Object.entries({
                "style.css": generateStyleCSS(),
                "functions.php": generateFunctionsPhp()
              }).map(([fileName, content]) => (
                <Card key={fileName}>
                  <CardHeader className="flex flex-row items-center justify-between">
                    <CardTitle className="flex items-center gap-2">
                      <FileText className="w-5 h-5" />
                      {fileName}
                    </CardTitle>
                    <div className="flex gap-2">
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => copyToClipboard(content, fileName)}
                      >
                        {copiedFiles.has(fileName) ? (
                          <Check className="w-4 h-4" />
                        ) : (
                          <Copy className="w-4 h-4" />
                        )}
                      </Button>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => downloadFile(content, fileName)}
                      >
                        <Download className="w-4 h-4" />
                      </Button>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <pre className="bg-gray-100 p-4 rounded text-sm overflow-auto max-h-64">
                      {content.substring(0, 500)}...
                    </pre>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="download" className="space-y-4">
            <Alert>
              <AlertDescription>
                Download all generated WordPress theme files. Upload these to your WordPress themes directory.
              </AlertDescription>
            </Alert>
            <div className="flex flex-col gap-4">
              <Button onClick={downloadAllFiles} className="w-full">
                <Download className="w-4 h-4 mr-2" />
                Download Complete WordPress Theme
              </Button>
              <div className="grid grid-cols-2 gap-4">
                <Badge variant="outline">5 PHP Files</Badge>
                <Badge variant="outline">1 CSS File</Badge>
                <Badge variant="outline">Custom Post Types</Badge>
                <Badge variant="outline">Security Features</Badge>
              </div>
            </div>
          </TabsContent>
        </Tabs>
      </CardContent>
    </Card>
  );
};

export default AdvancedThemeConverter;
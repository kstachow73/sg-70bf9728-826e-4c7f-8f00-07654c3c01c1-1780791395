
import React, { useState, useCallback } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Download, Palette, Code, Settings, Eye } from "lucide-react";

interface ThemeSettings {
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
    spacing: string;
    borderRadius: string;
  };
  customCSS: string;
}

export default function WordPressThemeCustomizer() {
  const [themeSettings, setThemeSettings] = useState<ThemeSettings | null>(null);
  const [isGenerating, setIsGenerating] = useState(false);

  const generateThemeSettings = useCallback(async () => {
    setIsGenerating(true);
    
    // Extract current theme settings from your site
    const currentTheme: ThemeSettings = {
      colors: {
        primary: "#10b981", // emerald-500
        secondary: "#059669", // emerald-600
        accent: "#34d399", // emerald-400
        background: "#ffffff",
        text: "#1f2937" // gray-800
      },
      typography: {
        headingFont: "Inter, system-ui, sans-serif",
        bodyFont: "Inter, system-ui, sans-serif",
        fontSize: "16px"
      },
      layout: {
        containerWidth: "1200px",
        spacing: "1.5rem",
        borderRadius: "0.5rem"
      },
      customCSS: `
/* A Healthier You Counseling Center Custom Styles */
.sage-green-theme {
  --primary-color: #10b981;
  --secondary-color: #059669;
  --accent-color: #34d399;
  --background-color: #ffffff;
  --text-color: #1f2937;
  --border-radius: 0.5rem;
  --container-width: 1200px;
  --spacing-unit: 1.5rem;
}

/* Button Styles */
.btn-primary {
  background-color: var(--primary-color);
  color: white;
  padding: 0.75rem 1.5rem;
  border-radius: var(--border-radius);
  border: none;
  font-weight: 600;
  transition: all 0.2s ease;
}

.btn-primary:hover {
  background-color: var(--secondary-color);
  transform: translateY(-1px);
}

/* Card Styles */
.therapy-card {
  background: white;
  border-radius: var(--border-radius);
  box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1);
  padding: var(--spacing-unit);
  transition: all 0.3s ease;
}

.therapy-card:hover {
  box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.1);
  transform: translateY(-2px);
}

/* Typography */
h1, h2, h3, h4, h5, h6 {
  font-family: var(--heading-font);
  color: var(--text-color);
  line-height: 1.2;
}

body {
  font-family: var(--body-font);
  color: var(--text-color);
  line-height: 1.6;
}

/* Layout */
.container {
  max-width: var(--container-width);
  margin: 0 auto;
  padding: 0 var(--spacing-unit);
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

/* HIPAA Compliance Styles */
.hipaa-notice {
  background-color: #fef3c7;
  border: 1px solid #f59e0b;
  border-radius: var(--border-radius);
  padding: var(--spacing-unit);
  margin: var(--spacing-unit) 0;
}

/* Testimonial Styles */
.testimonial {
  background: linear-gradient(135deg, #f0fdf4 0%, #ecfdf5 100%);
  border-left: 4px solid var(--primary-color);
  padding: var(--spacing-unit);
  border-radius: var(--border-radius);
  margin: var(--spacing-unit) 0;
}

/* Form Styles */
.therapy-form input,
.therapy-form textarea,
.therapy-form select {
  width: 100%;
  padding: 0.75rem;
  border: 1px solid #d1d5db;
  border-radius: var(--border-radius);
  font-size: 1rem;
  transition: border-color 0.2s ease;
}

.therapy-form input:focus,
.therapy-form textarea:focus,
.therapy-form select:focus {
  outline: none;
  border-color: var(--primary-color);
  box-shadow: 0 0 0 3px rgba(16, 185, 129, 0.1);
}
      `
    };

    // Simulate processing time
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    setThemeSettings(currentTheme);
    setIsGenerating(false);
  }, []);

  const downloadThemeJSON = useCallback(() => {
    if (!themeSettings) return;

    const themeJSON = {
      version: 2,
      settings: {
        color: {
          palette: [
            {
              slug: "primary",
              color: themeSettings.colors.primary,
              name: "Primary"
            },
            {
              slug: "secondary", 
              color: themeSettings.colors.secondary,
              name: "Secondary"
            },
            {
              slug: "accent",
              color: themeSettings.colors.accent,
              name: "Accent"
            },
            {
              slug: "background",
              color: themeSettings.colors.background,
              name: "Background"
            },
            {
              slug: "text",
              color: themeSettings.colors.text,
              name: "Text"
            }
          ]
        },
        typography: {
          fontFamilies: [
            {
              slug: "heading",
              fontFamily: themeSettings.typography.headingFont,
              name: "Heading Font"
            },
            {
              slug: "body",
              fontFamily: themeSettings.typography.bodyFont,
              name: "Body Font"
            }
          ],
          fontSizes: [
            {
              slug: "small",
              size: "14px",
              name: "Small"
            },
            {
              slug: "medium",
              size: themeSettings.typography.fontSize,
              name: "Medium"
            },
            {
              slug: "large",
              size: "20px",
              name: "Large"
            },
            {
              slug: "x-large",
              size: "24px",
              name: "Extra Large"
            }
          ]
        },
        spacing: {
          units: ["px", "em", "rem", "%", "vh", "vw"]
        },
        layout: {
          contentSize: themeSettings.layout.containerWidth,
          wideSize: "1400px"
        }
      },
      styles: {
        color: {
          background: themeSettings.colors.background,
          text: themeSettings.colors.text
        },
        typography: {
          fontFamily: themeSettings.typography.bodyFont,
          fontSize: themeSettings.typography.fontSize
        },
        spacing: {
          padding: themeSettings.layout.spacing
        },
        elements: {
          button: {
            color: {
              background: themeSettings.colors.primary,
              text: "#ffffff"
            },
            border: {
              radius: themeSettings.layout.borderRadius
            }
          },
          link: {
            color: {
              text: themeSettings.colors.primary
            }
          }
        }
      }
    };

    const blob = new Blob([JSON.stringify(themeJSON, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "wordpress-theme.json";
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  }, [themeSettings]);

  const downloadCustomCSS = useCallback(() => {
    if (!themeSettings) return;

    const blob = new Blob([themeSettings.customCSS], { type: "text/css" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "wordpress-custom-styles.css";
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  }, [themeSettings]);

  const downloadCustomizerSettings = useCallback(() => {
    if (!themeSettings) return;

    const customizerSettings = `<?php
// WordPress Customizer Settings for A Healthier You Counseling Center
// Add this to your theme's functions.php file

function ahycc_customize_register($wp_customize) {
    // Colors Section
    $wp_customize->add_section('ahycc_colors', array(
        'title' => 'A Healthier You Colors',
        'priority' => 30,
    ));

    // Primary Color
    $wp_customize->add_setting('ahycc_primary_color', array(
        'default' => '${themeSettings.colors.primary}',
        'sanitize_callback' => 'sanitize_hex_color',
    ));
    $wp_customize->add_control(new WP_Customize_Color_Control($wp_customize, 'ahycc_primary_color', array(
        'label' => 'Primary Color',
        'section' => 'ahycc_colors',
        'settings' => 'ahycc_primary_color',
    )));

    // Secondary Color
    $wp_customize->add_setting('ahycc_secondary_color', array(
        'default' => '${themeSettings.colors.secondary}',
        'sanitize_callback' => 'sanitize_hex_color',
    ));
    $wp_customize->add_control(new WP_Customize_Color_Control($wp_customize, 'ahycc_secondary_color', array(
        'label' => 'Secondary Color',
        'section' => 'ahycc_colors',
        'settings' => 'ahycc_secondary_color',
    )));

    // Typography Section
    $wp_customize->add_section('ahycc_typography', array(
        'title' => 'Typography',
        'priority' => 31,
    ));

    // Heading Font
    $wp_customize->add_setting('ahycc_heading_font', array(
        'default' => '${themeSettings.typography.headingFont}',
        'sanitize_callback' => 'sanitize_text_field',
    ));
    $wp_customize->add_control('ahycc_heading_font', array(
        'label' => 'Heading Font',
        'section' => 'ahycc_typography',
        'type' => 'text',
    ));

    // Body Font
    $wp_customize->add_setting('ahycc_body_font', array(
        'default' => '${themeSettings.typography.bodyFont}',
        'sanitize_callback' => 'sanitize_text_field',
    ));
    $wp_customize->add_control('ahycc_body_font', array(
        'label' => 'Body Font',
        'section' => 'ahycc_typography',
        'type' => 'text',
    ));

    // Layout Section
    $wp_customize->add_section('ahycc_layout', array(
        'title' => 'Layout Settings',
        'priority' => 32,
    ));

    // Container Width
    $wp_customize->add_setting('ahycc_container_width', array(
        'default' => '${themeSettings.layout.containerWidth}',
        'sanitize_callback' => 'sanitize_text_field',
    ));
    $wp_customize->add_control('ahycc_container_width', array(
        'label' => 'Container Width',
        'section' => 'ahycc_layout',
        'type' => 'text',
    ));
}
add_action('customize_register', 'ahycc_customize_register');

// Output custom CSS
function ahycc_customizer_css() {
    $primary_color = get_theme_mod('ahycc_primary_color', '${themeSettings.colors.primary}');
    $secondary_color = get_theme_mod('ahycc_secondary_color', '${themeSettings.colors.secondary}');
    $heading_font = get_theme_mod('ahycc_heading_font', '${themeSettings.typography.headingFont}');
    $body_font = get_theme_mod('ahycc_body_font', '${themeSettings.typography.bodyFont}');
    $container_width = get_theme_mod('ahycc_container_width', '${themeSettings.layout.containerWidth}');
    ?>
    <style type="text/css">
        :root {
            --primary-color: <?php echo esc_attr($primary_color); ?>;
            --secondary-color: <?php echo esc_attr($secondary_color); ?>;
            --heading-font: <?php echo esc_attr($heading_font); ?>;
            --body-font: <?php echo esc_attr($body_font); ?>;
            --container-width: <?php echo esc_attr($container_width); ?>;
        }
        
        body {
            font-family: var(--body-font);
        }
        
        h1, h2, h3, h4, h5, h6 {
            font-family: var(--heading-font);
        }
        
        .btn-primary, .wp-block-button__link {
            background-color: var(--primary-color) !important;
        }
        
        .btn-primary:hover, .wp-block-button__link:hover {
            background-color: var(--secondary-color) !important;
        }
        
        .container, .wp-block-group__inner-container {
            max-width: var(--container-width);
            margin: 0 auto;
        }
    </style>
    <?php
}
add_action('wp_head', 'ahycc_customizer_css');
?>`;

    const blob = new Blob([customizerSettings], { type: "text/php" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "wordpress-customizer-settings.php";
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  }, [themeSettings]);

  return (
    <Card className="w-full">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Palette className="w-5 h-5" />
          WordPress Theme Customizer
        </CardTitle>
        <p className="text-sm text-gray-600">
          Export your current design system for seamless WordPress theme integration
        </p>
      </CardHeader>
      <CardContent>
        <div className="space-y-6">
          <div className="flex gap-4">
            <Button 
              onClick={generateThemeSettings}
              disabled={isGenerating}
              className="flex items-center gap-2"
            >
              <Eye className="w-4 h-4" />
              {isGenerating ? "Analyzing Theme..." : "Extract Current Theme"}
            </Button>
          </div>

          {themeSettings && (
            <Tabs defaultValue="colors" className="w-full">
              <TabsList className="grid w-full grid-cols-4">
                <TabsTrigger value="colors">Colors</TabsTrigger>
                <TabsTrigger value="typography">Typography</TabsTrigger>
                <TabsTrigger value="layout">Layout</TabsTrigger>
                <TabsTrigger value="export">Export</TabsTrigger>
              </TabsList>

              <TabsContent value="colors" className="space-y-4">
                <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                  <Card>
                    <CardContent className="p-4">
                      <div className="flex items-center gap-3">
                        <div 
                          className="w-8 h-8 rounded-full border-2 border-gray-200"
                          style={{ backgroundColor: themeSettings.colors.primary }}
                        />
                        <div>
                          <div className="font-medium">Primary</div>
                          <div className="text-sm text-gray-600">{themeSettings.colors.primary}</div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardContent className="p-4">
                      <div className="flex items-center gap-3">
                        <div 
                          className="w-8 h-8 rounded-full border-2 border-gray-200"
                          style={{ backgroundColor: themeSettings.colors.secondary }}
                        />
                        <div>
                          <div className="font-medium">Secondary</div>
                          <div className="text-sm text-gray-600">{themeSettings.colors.secondary}</div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardContent className="p-4">
                      <div className="flex items-center gap-3">
                        <div 
                          className="w-8 h-8 rounded-full border-2 border-gray-200"
                          style={{ backgroundColor: themeSettings.colors.accent }}
                        />
                        <div>
                          <div className="font-medium">Accent</div>
                          <div className="text-sm text-gray-600">{themeSettings.colors.accent}</div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>

                <div className="p-4 bg-green-50 rounded-lg">
                  <h3 className="font-medium text-green-800 mb-2">Sage Green Color Palette</h3>
                  <p className="text-sm text-green-700">
                    Your current theme uses a calming sage green palette perfect for a therapy practice. 
                    This color scheme promotes trust, healing, and tranquility.
                  </p>
                </div>
              </TabsContent>

              <TabsContent value="typography" className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <Card>
                    <CardHeader>
                      <CardTitle className="text-base">Heading Font</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="text-2xl font-bold mb-2" style={{ fontFamily: themeSettings.typography.headingFont }}>
                        Sample Heading
                      </div>
                      <div className="text-sm text-gray-600">{themeSettings.typography.headingFont}</div>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardHeader>
                      <CardTitle className="text-base">Body Font</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="mb-2" style={{ fontFamily: themeSettings.typography.bodyFont }}>
                        This is sample body text that shows how your content will appear.
                      </div>
                      <div className="text-sm text-gray-600">{themeSettings.typography.bodyFont}</div>
                    </CardContent>
                  </Card>
                </div>
              </TabsContent>

              <TabsContent value="layout" className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <Card>
                    <CardContent className="p-4 text-center">
                      <Settings className="w-8 h-8 mx-auto mb-2 text-blue-600" />
                      <div className="font-medium">Container Width</div>
                      <div className="text-sm text-gray-600">{themeSettings.layout.containerWidth}</div>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardContent className="p-4 text-center">
                      <Code className="w-8 h-8 mx-auto mb-2 text-green-600" />
                      <div className="font-medium">Spacing Unit</div>
                      <div className="text-sm text-gray-600">{themeSettings.layout.spacing}</div>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardContent className="p-4 text-center">
                      <Palette className="w-8 h-8 mx-auto mb-2 text-purple-600" />
                      <div className="font-medium">Border Radius</div>
                      <div className="text-sm text-gray-600">{themeSettings.layout.borderRadius}</div>
                    </CardContent>
                  </Card>
                </div>
              </TabsContent>

              <TabsContent value="export" className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <Button 
                    onClick={downloadThemeJSON}
                    className="flex items-center gap-2 h-auto p-4 flex-col"
                  >
                    <Download className="w-6 h-6" />
                    <div className="text-center">
                      <div className="font-medium">Theme.json</div>
                      <div className="text-xs opacity-80">WordPress 5.9+ block theme</div>
                    </div>
                  </Button>

                  <Button 
                    onClick={downloadCustomCSS}
                    variant="outline"
                    className="flex items-center gap-2 h-auto p-4 flex-col"
                  >
                    <Code className="w-6 h-6" />
                    <div className="text-center">
                      <div className="font-medium">Custom CSS</div>
                      <div className="text-xs opacity-80">Complete stylesheet</div>
                    </div>
                  </Button>

                  <Button 
                    onClick={downloadCustomizerSettings}
                    variant="outline"
                    className="flex items-center gap-2 h-auto p-4 flex-col"
                  >
                    <Settings className="w-6 h-6" />
                    <div className="text-center">
                      <div className="font-medium">Customizer</div>
                      <div className="text-xs opacity-80">PHP settings file</div>
                    </div>
                  </Button>
                </div>

                <Card className="bg-blue-50 border-blue-200">
                  <CardHeader>
                    <CardTitle className="text-lg text-blue-800">Installation Instructions</CardTitle>
                  </CardHeader>
                  <CardContent className="text-sm text-blue-700 space-y-2">
                    <div><strong>1. Theme.json:</strong> Place in your theme root directory for WordPress 5.9+ block themes</div>
                    <div><strong>2. Custom CSS:</strong> Add to Appearance → Customize → Additional CSS</div>
                    <div><strong>3. Customizer Settings:</strong> Add to your theme's functions.php file</div>
                    <div className="mt-3 p-3 bg-blue-100 rounded">
                      <strong>Pro Tip:</strong> Use the theme.json file for modern WordPress themes, or the customizer settings for classic themes.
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

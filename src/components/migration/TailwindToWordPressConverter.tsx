
import React, { useState, useCallback } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Badge } from '@/components/ui/badge';

interface TailwindConversion {
  css: string;
  scss: string;
  customizer: string;
  gutenberg: string;
}

export default function TailwindToWordPressConverter() {
  const [tailwindClasses, setTailwindClasses] = useState('');
  const [conversionResult, setConversionResult] = useState<TailwindConversion | null>(null);

  const tailwindToCSS = useCallback((classes: string): TailwindConversion => {
    const classArray = classes.split(/\s+/).filter(Boolean);
    
    // Tailwind to CSS mapping
    const cssMap: Record<string, string> = {
      // Spacing
      'p-4': 'padding: 1rem;',
      'p-6': 'padding: 1.5rem;',
      'p-8': 'padding: 2rem;',
      'px-4': 'padding-left: 1rem; padding-right: 1rem;',
      'py-2': 'padding-top: 0.5rem; padding-bottom: 0.5rem;',
      'py-4': 'padding-top: 1rem; padding-bottom: 1rem;',
      'm-4': 'margin: 1rem;',
      'mx-auto': 'margin-left: auto; margin-right: auto;',
      'mb-4': 'margin-bottom: 1rem;',
      'mb-6': 'margin-bottom: 1.5rem;',
      'mt-8': 'margin-top: 2rem;',
      
      // Layout
      'flex': 'display: flex;',
      'grid': 'display: grid;',
      'block': 'display: block;',
      'inline-block': 'display: inline-block;',
      'hidden': 'display: none;',
      'items-center': 'align-items: center;',
      'justify-center': 'justify-content: center;',
      'justify-between': 'justify-content: space-between;',
      'flex-col': 'flex-direction: column;',
      'flex-wrap': 'flex-wrap: wrap;',
      
      // Grid
      'grid-cols-1': 'grid-template-columns: repeat(1, minmax(0, 1fr));',
      'grid-cols-2': 'grid-template-columns: repeat(2, minmax(0, 1fr));',
      'grid-cols-3': 'grid-template-columns: repeat(3, minmax(0, 1fr));',
      'grid-cols-4': 'grid-template-columns: repeat(4, minmax(0, 1fr));',
      'gap-4': 'gap: 1rem;',
      'gap-6': 'gap: 1.5rem;',
      'gap-8': 'gap: 2rem;',
      
      // Sizing
      'w-full': 'width: 100%;',
      'w-1/2': 'width: 50%;',
      'w-1/3': 'width: 33.333333%;',
      'w-2/3': 'width: 66.666667%;',
      'h-full': 'height: 100%;',
      'h-screen': 'height: 100vh;',
      'h-64': 'height: 16rem;',
      'max-w-md': 'max-width: 28rem;',
      'max-w-lg': 'max-width: 32rem;',
      'max-w-xl': 'max-width: 36rem;',
      'max-w-2xl': 'max-width: 42rem;',
      'max-w-4xl': 'max-width: 56rem;',
      'max-w-6xl': 'max-width: 72rem;',
      'max-w-7xl': 'max-width: 80rem;',
      
      // Colors
      'text-white': 'color: #ffffff;',
      'text-black': 'color: #000000;',
      'text-gray-600': 'color: #4b5563;',
      'text-gray-700': 'color: #374151;',
      'text-gray-800': 'color: #1f2937;',
      'text-gray-900': 'color: #111827;',
      'text-blue-600': 'color: #2563eb;',
      'text-green-600': 'color: #16a34a;',
      'text-red-600': 'color: #dc2626;',
      'bg-white': 'background-color: #ffffff;',
      'bg-gray-50': 'background-color: #f9fafb;',
      'bg-gray-100': 'background-color: #f3f4f6;',
      'bg-blue-500': 'background-color: #3b82f6;',
      'bg-green-500': 'background-color: #22c55e;',
      'bg-red-500': 'background-color: #ef4444;',
      
      // Typography
      'text-sm': 'font-size: 0.875rem; line-height: 1.25rem;',
      'text-base': 'font-size: 1rem; line-height: 1.5rem;',
      'text-lg': 'font-size: 1.125rem; line-height: 1.75rem;',
      'text-xl': 'font-size: 1.25rem; line-height: 1.75rem;',
      'text-2xl': 'font-size: 1.5rem; line-height: 2rem;',
      'text-3xl': 'font-size: 1.875rem; line-height: 2.25rem;',
      'font-bold': 'font-weight: 700;',
      'font-semibold': 'font-weight: 600;',
      'font-medium': 'font-weight: 500;',
      'text-center': 'text-align: center;',
      'text-left': 'text-align: left;',
      'text-right': 'text-align: right;',
      
      // Borders
      'border': 'border-width: 1px;',
      'border-2': 'border-width: 2px;',
      'border-gray-200': 'border-color: #e5e7eb;',
      'border-gray-300': 'border-color: #d1d5db;',
      'rounded': 'border-radius: 0.25rem;',
      'rounded-lg': 'border-radius: 0.5rem;',
      'rounded-xl': 'border-radius: 0.75rem;',
      'rounded-full': 'border-radius: 9999px;',
      
      // Effects
      'shadow': 'box-shadow: 0 1px 3px 0 rgb(0 0 0 / 0.1), 0 1px 2px -1px rgb(0 0 0 / 0.1);',
      'shadow-lg': 'box-shadow: 0 10px 15px -3px rgb(0 0 0 / 0.1), 0 4px 6px -4px rgb(0 0 0 / 0.1);',
      'shadow-xl': 'box-shadow: 0 20px 25px -5px rgb(0 0 0 / 0.1), 0 8px 10px -6px rgb(0 0 0 / 0.1);',
      
      // Responsive prefixes
      'sm:': '@media (min-width: 640px)',
      'md:': '@media (min-width: 768px)',
      'lg:': '@media (min-width: 1024px)',
      'xl:': '@media (min-width: 1280px)',
      '2xl:': '@media (min-width: 1536px)'
    };

    // Convert classes to CSS
    const cssRules: string[] = [];
    const responsiveRules: Record<string, string[]> = {};
    
    classArray.forEach(className => {
      // Handle responsive classes
      const responsiveMatch = className.match(/^(sm|md|lg|xl|2xl):(.+)$/);
      if (responsiveMatch) {
        const [, breakpoint, baseClass] = responsiveMatch;
        const mediaQuery = cssMap[`${breakpoint}:`];
        if (cssMap[baseClass]) {
          if (!responsiveRules[mediaQuery]) {
            responsiveRules[mediaQuery] = [];
          }
          responsiveRules[mediaQuery].push(cssMap[baseClass]);
        }
      } else if (cssMap[className]) {
        cssRules.push(cssMap[className]);
      }
    });

    // Generate CSS
    const css = `.custom-component {
  ${cssRules.join('\n  ')}
}

${Object.entries(responsiveRules).map(([mediaQuery, rules]) => 
  `${mediaQuery} {
  .custom-component {
    ${rules.join('\n    ')}
  }
}`).join('\n\n')}`;

    // Generate SCSS with variables
    const scss = `// SCSS Variables
$primary-color: #3b82f6;
$secondary-color: #6b7280;
$border-radius: 0.5rem;
$spacing-unit: 1rem;

.custom-component {
  ${cssRules.join('\n  ').replace(/1rem/g, '$spacing-unit').replace(/0.5rem/g, '$border-radius')}
  
  ${Object.entries(responsiveRules).map(([mediaQuery, rules]) => 
    `${mediaQuery} {
    ${rules.join('\n    ')}
  }`).join('\n  ')}
}`;

    // Generate WordPress Customizer integration
    const customizer = `<?php
// Add to functions.php
function add_custom_component_customizer($wp_customize) {
    // Add section
    $wp_customize->add_section('custom_component_section', array(
        'title' => 'Custom Component Styles',
        'priority' => 30,
    ));
    
    // Add controls for each style property
    $wp_customize->add_setting('component_bg_color', array(
        'default' => '#ffffff',
        'sanitize_callback' => 'sanitize_hex_color',
    ));
    
    $wp_customize->add_control(new WP_Customize_Color_Control($wp_customize, 'component_bg_color', array(
        'label' => 'Background Color',
        'section' => 'custom_component_section',
    )));
    
    // Add more controls as needed...
}
add_action('customize_register', 'add_custom_component_customizer');

// Output custom CSS
function output_custom_component_css() {
    $bg_color = get_theme_mod('component_bg_color', '#ffffff');
    ?>
    <style type="text/css">
        .custom-component {
            background-color: <?php echo esc_attr($bg_color); ?>;
            ${cssRules.join('\n            ')}
        }
    </style>
    <?php
}
add_action('wp_head', 'output_custom_component_css');
?>`;

    // Generate Gutenberg block styles
    const gutenberg = `// Gutenberg Block Styles
wp.blocks.registerBlockStyle('core/group', {
    name: 'custom-component',
    label: 'Custom Component Style',
});

// Add CSS for Gutenberg editor
wp.domReady(() => {
    wp.richText.registerFormatType('custom/component-style', {
        title: 'Component Style',
        tagName: 'span',
        className: 'custom-component',
    });
});

/* Editor styles */
.wp-block-group.is-style-custom-component {
    ${cssRules.join('\n    ')}
}`;

    return {
      css,
      scss,
      customizer,
      gutenberg
    };
  }, []);

  const handleConvert = useCallback(() => {
    if (!tailwindClasses.trim()) return;
    const result = tailwindToCSS(tailwindClasses);
    setConversionResult(result);
  }, [tailwindClasses, tailwindToCSS]);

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

  const exampleClasses = [
    'flex items-center justify-center p-6 bg-white rounded-lg shadow-lg',
    'grid grid-cols-1 md:grid-cols-3 gap-6 max-w-6xl mx-auto',
    'text-3xl font-bold text-center text-gray-900 mb-8',
    'bg-blue-500 hover:bg-blue-600 text-white px-6 py-3 rounded-lg transition-colors',
    'w-full max-w-md mx-auto bg-gray-50 p-8 rounded-xl border border-gray-200'
  ];

  return (
    <Card className="w-full max-w-6xl mx-auto">
      <CardHeader>
        <CardTitle className="flex items-center space-x-2">
          <span>🎨</span>
          <span>Tailwind to WordPress CSS Converter</span>
        </CardTitle>
        <p className="text-gray-600">
          Convert Tailwind CSS classes to WordPress-compatible CSS, SCSS, and Gutenberg styles
        </p>
      </CardHeader>
      <CardContent className="space-y-6">
        <div>
          <label className="block text-sm font-medium mb-2">
            Tailwind CSS Classes
          </label>
          <Textarea
            value={tailwindClasses}
            onChange={(e) => setTailwindClasses(e.target.value)}
            placeholder="Enter Tailwind CSS classes (e.g., flex items-center p-4 bg-white rounded-lg)"
            className="h-32"
          />
          
          <div className="mt-4 space-y-2">
            <p className="text-sm text-gray-600">Quick Examples:</p>
            <div className="flex flex-wrap gap-2">
              {exampleClasses.map((classes, index) => (
                <Button
                  key={index}
                  variant="outline"
                  size="sm"
                  onClick={() => setTailwindClasses(classes)}
                  className="text-xs"
                >
                  Example {index + 1}
                </Button>
              ))}
            </div>
          </div>
          
          <div className="mt-4 flex space-x-2">
            <Button onClick={handleConvert} disabled={!tailwindClasses.trim()}>
              Convert to WordPress CSS
            </Button>
            <Button variant="outline" onClick={() => setTailwindClasses('')}>
              Clear
            </Button>
          </div>
        </div>

        {conversionResult && (
          <div className="border-t pt-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold">Conversion Results</h3>
              <div className="flex space-x-2">
                <Button
                  size="sm"
                  onClick={() => downloadFile(conversionResult.css, 'styles.css')}
                >
                  Download CSS
                </Button>
                <Button
                  size="sm"
                  onClick={() => downloadFile(conversionResult.scss, 'styles.scss')}
                >
                  Download SCSS
                </Button>
                <Button
                  size="sm"
                  onClick={() => downloadFile(conversionResult.customizer, 'customizer.php')}
                >
                  Download Customizer
                </Button>
              </div>
            </div>

            <Tabs defaultValue="css" className="w-full">
              <TabsList className="grid w-full grid-cols-4">
                <TabsTrigger value="css">CSS</TabsTrigger>
                <TabsTrigger value="scss">SCSS</TabsTrigger>
                <TabsTrigger value="customizer">Customizer</TabsTrigger>
                <TabsTrigger value="gutenberg">Gutenberg</TabsTrigger>
              </TabsList>
              
              <TabsContent value="css">
                <div className="bg-gray-50 p-4 rounded border">
                  <pre className="text-sm overflow-x-auto">
                    <code>{conversionResult.css}</code>
                  </pre>
                </div>
              </TabsContent>
              
              <TabsContent value="scss">
                <div className="bg-gray-50 p-4 rounded border">
                  <pre className="text-sm overflow-x-auto">
                    <code>{conversionResult.scss}</code>
                  </pre>
                </div>
              </TabsContent>
              
              <TabsContent value="customizer">
                <div className="bg-gray-50 p-4 rounded border">
                  <pre className="text-sm overflow-x-auto">
                    <code>{conversionResult.customizer}</code>
                  </pre>
                </div>
              </TabsContent>
              
              <TabsContent value="gutenberg">
                <div className="bg-gray-50 p-4 rounded border">
                  <pre className="text-sm overflow-x-auto">
                    <code>{conversionResult.gutenberg}</code>
                  </pre>
                </div>
              </TabsContent>
            </Tabs>

            <div className="mt-6 bg-green-50 p-4 rounded border border-green-200">
              <h4 className="font-medium text-green-900 mb-2">Implementation Guide:</h4>
              <ul className="text-sm text-green-800 space-y-1">
                <li>• Add CSS to your theme's style.css or create a separate stylesheet</li>
                <li>• Use SCSS if your theme supports Sass compilation</li>
                <li>• Add Customizer code to functions.php for user customization</li>
                <li>• Include Gutenberg styles for block editor compatibility</li>
                <li>• Test responsive breakpoints match your theme's design</li>
              </ul>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
}

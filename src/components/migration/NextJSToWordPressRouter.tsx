
import React, { useState, useCallback } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';

interface RouteConversion {
  htaccess: string;
  functions: string;
  templates: string[];
  redirects: string;
}

export default function NextJSToWordPressRouter() {
  const [routes, setRoutes] = useState('');
  const [conversionResult, setConversionResult] = useState<RouteConversion | null>(null);

  const convertRoutes = useCallback((routeList: string): RouteConversion => {
    const routeLines = routeList.split('\n').filter(line => line.trim());
    
    // Parse routes
    const parsedRoutes = routeLines.map(route => {
      const trimmed = route.trim();
      
      // Handle dynamic routes
      if (trimmed.includes('[') && trimmed.includes(']')) {
        const dynamicMatch = trimmed.match(/\[([^\]]+)\]/);
        const param = dynamicMatch?.[1] || 'id';
        const basePath = trimmed.replace(/\/\[[^\]]+\]/, '');
        return {
          original: trimmed,
          wordpress: basePath,
          isDynamic: true,
          param,
          template: `single-${basePath.replace(/\//g, '-').replace(/^-/, '')}.php`
        };
      }
      
      // Handle static routes
      return {
        original: trimmed,
        wordpress: trimmed,
        isDynamic: false,
        param: null,
        template: `page-${trimmed.replace(/\//g, '-').replace(/^-/, '')}.php`
      };
    });

    // Generate .htaccess rules
    const htaccessRules = parsedRoutes.map(route => {
      if (route.isDynamic) {
        return `RewriteRule ^${route.wordpress.replace(/^\//, '')}\/([^\/]+)\/?$ /index.php?pagename=${route.wordpress.replace(/^\//, '')}&${route.param}=$1 [QSA,L]`;
      }
      return `RewriteRule ^${route.wordpress.replace(/^\//, '')}\/?$ /index.php?pagename=${route.wordpress.replace(/^\//, '')} [QSA,L]`;
    });

    const htaccess = `# Next.js to WordPress Route Conversion
# Add these rules to your .htaccess file

RewriteEngine On
RewriteBase /

# Custom route rules
${htaccessRules.join('\n')}

# WordPress default rules
RewriteRule ^index\\.php$ - [L]
RewriteCond %{REQUEST_FILENAME} !-f
RewriteCond %{REQUEST_FILENAME} !-d
RewriteRule . /index.php [L]`;

    // Generate functions.php code
    const functionsCode = `<?php
// Add to functions.php

// Register custom rewrite rules
function add_custom_rewrite_rules() {
${parsedRoutes.map(route => {
  if (route.isDynamic) {
    return `    add_rewrite_rule('^${route.wordpress.replace(/^\//, '')}\/([^\/]+)\/?$', 'index.php?pagename=${route.wordpress.replace(/^\//, '')}&${route.param}=$matches[1]', 'top');`;
  }
  return `    add_rewrite_rule('^${route.wordpress.replace(/^\//, '')}\/?$', 'index.php?pagename=${route.wordpress.replace(/^\//, '')}', 'top');`;
}).join('\n')}
}
add_action('init', 'add_custom_rewrite_rules');

// Add custom query vars
function add_custom_query_vars($vars) {
${[...new Set(parsedRoutes.filter(r => r.isDynamic).map(r => r.param))].map(param => 
  `    $vars[] = '${param}';`
).join('\n')}
    return $vars;
}
add_filter('query_vars', 'add_custom_query_vars');

// Custom template loader
function load_custom_templates($template) {
    global $wp_query;
    
${parsedRoutes.map(route => {
  if (route.isDynamic) {
    return `    // Handle ${route.original}
    if (get_query_var('${route.param}')) {
        $custom_template = locate_template('${route.template}');
        if ($custom_template) {
            return $custom_template;
        }
    }`;
  }
  return `    // Handle ${route.original}
    if (is_page('${route.wordpress.replace(/^\//, '')}')) {
        $custom_template = locate_template('${route.template}');
        if ($custom_template) {
            return $custom_template;
        }
    }`;
}).join('\n\n')}
    
    return $template;
}
add_filter('template_include', 'load_custom_templates');

// Flush rewrite rules on activation
function flush_custom_rewrite_rules() {
    add_custom_rewrite_rules();
    flush_rewrite_rules();
}
register_activation_hook(__FILE__, 'flush_custom_rewrite_rules');
?>`;

    // Generate template files
    const templates = parsedRoutes.map(route => {
      const templateContent = `<?php
/*
Template Name: ${route.original}
*/

get_header(); ?>

<div class="custom-page-wrapper">
    <div class="container">
        <?php if (have_posts()) : while (have_posts()) : the_post(); ?>
            <article id="post-<?php the_ID(); ?>" <?php post_class(); ?>>
                <header class="entry-header">
                    <h1 class="entry-title"><?php the_title(); ?></h1>
                </header>
                
                <div class="entry-content">
                    <?php the_content(); ?>
                    
                    ${route.isDynamic ? `
                    <?php
                    // Get dynamic parameter
                    $${route.param} = get_query_var('${route.param}');
                    if ($${route.param}) {
                        echo '<p>Dynamic parameter: ' . esc_html($${route.param}) . '</p>';
                        // Add your custom logic here
                    }
                    ?>` : ''}
                </div>
            </article>
        <?php endwhile; endif; ?>
    </div>
</div>

<?php get_footer(); ?>`;

      return {
        filename: route.template,
        content: templateContent
      };
    });

    // Generate redirect rules for SEO
    const redirects = `# 301 Redirects for SEO
# Add to .htaccess or use a redirect plugin

${parsedRoutes.map(route => 
  `# Redirect old Next.js route to WordPress
Redirect 301 ${route.original} ${route.wordpress}`
).join('\n')}`;

    return {
      htaccess,
      functions: functionsCode,
      templates: templates.map(t => `${t.filename}:\n\n${t.content}`),
      redirects
    };
  }, []);

  const handleConvert = useCallback(() => {
    if (!routes.trim()) return;
    const result = convertRoutes(routes);
    setConversionResult(result);
  }, [routes, convertRoutes]);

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

  const downloadAllTemplates = useCallback(() => {
    if (!conversionResult) return;
    
    conversionResult.templates.forEach((template, index) => {
      const filename = template.split(':')[0];
      const content = template.split(':\n\n')[1];
      setTimeout(() => {
        downloadFile(content, filename);
      }, index * 100);
    });
  }, [conversionResult, downloadFile]);

  const exampleRoutes = `/
/about
/services
/services/[service]
/blog
/blog/[slug]
/contact
/resources
/resources/[category]
/testimonials
/faq`;

  return (
    <Card className="w-full max-w-6xl mx-auto">
      <CardHeader>
        <CardTitle className="flex items-center space-x-2">
          <span>🛣️</span>
          <span>Next.js to WordPress Router Converter</span>
        </CardTitle>
        <p className="text-gray-600">
          Convert Next.js routes to WordPress rewrite rules, templates, and redirects
        </p>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2">
            <label className="block text-sm font-medium mb-2">
              Next.js Routes (one per line)
            </label>
            <Textarea
              value={routes}
              onChange={(e) => setRoutes(e.target.value)}
              placeholder="Enter your Next.js routes, one per line..."
              className="h-64 font-mono text-sm"
            />
            <div className="mt-4 flex space-x-2">
              <Button onClick={handleConvert} disabled={!routes.trim()}>
                Convert Routes
              </Button>
              <Button variant="outline" onClick={() => setRoutes('')}>
                Clear
              </Button>
            </div>
          </div>
          
          <div>
            <label className="block text-sm font-medium mb-2">
              Example Routes
            </label>
            <div className="bg-gray-50 p-4 rounded border">
              <pre className="text-sm whitespace-pre-wrap">{exampleRoutes}</pre>
            </div>
            <Button
              variant="outline"
              size="sm"
              onClick={() => setRoutes(exampleRoutes)}
              className="w-full mt-2"
            >
              Use Example Routes
            </Button>
            
            <div className="mt-4 space-y-2">
              <h4 className="font-medium text-sm">Route Types Supported:</h4>
              <div className="space-y-1 text-xs">
                <Badge variant="secondary">Static: /about</Badge>
                <Badge variant="secondary">Dynamic: /blog/[slug]</Badge>
                <Badge variant="secondary">Nested: /services/[service]</Badge>
              </div>
            </div>
          </div>
        </div>

        {conversionResult && (
          <div className="border-t pt-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold">Conversion Results</h3>
              <div className="flex space-x-2">
                <Button
                  size="sm"
                  onClick={() => downloadFile(conversionResult.htaccess, '.htaccess')}
                >
                  Download .htaccess
                </Button>
                <Button
                  size="sm"
                  onClick={() => downloadFile(conversionResult.functions, 'functions.php')}
                >
                  Download Functions
                </Button>
                <Button
                  size="sm"
                  onClick={downloadAllTemplates}
                >
                  Download Templates
                </Button>
              </div>
            </div>

            <Tabs defaultValue="htaccess" className="w-full">
              <TabsList className="grid w-full grid-cols-4">
                <TabsTrigger value="htaccess">.htaccess</TabsTrigger>
                <TabsTrigger value="functions">Functions.php</TabsTrigger>
                <TabsTrigger value="templates">Templates</TabsTrigger>
                <TabsTrigger value="redirects">Redirects</TabsTrigger>
              </TabsList>
              
              <TabsContent value="htaccess">
                <div className="bg-gray-50 p-4 rounded border">
                  <pre className="text-sm overflow-x-auto">
                    <code>{conversionResult.htaccess}</code>
                  </pre>
                </div>
              </TabsContent>
              
              <TabsContent value="functions">
                <div className="bg-gray-50 p-4 rounded border">
                  <pre className="text-sm overflow-x-auto">
                    <code>{conversionResult.functions}</code>
                  </pre>
                </div>
              </TabsContent>
              
              <TabsContent value="templates">
                <div className="space-y-4">
                  {conversionResult.templates.map((template, index) => {
                    const [filename, content] = template.split(':\n\n');
                    return (
                      <div key={index} className="border rounded">
                        <div className="bg-gray-100 px-4 py-2 border-b">
                          <div className="flex items-center justify-between">
                            <span className="font-medium text-sm">{filename}</span>
                            <Button
                              size="sm"
                              variant="outline"
                              onClick={() => downloadFile(content, filename)}
                            >
                              Download
                            </Button>
                          </div>
                        </div>
                        <div className="bg-gray-50 p-4">
                          <pre className="text-xs overflow-x-auto">
                            <code>{content}</code>
                          </pre>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </TabsContent>
              
              <TabsContent value="redirects">
                <div className="bg-gray-50 p-4 rounded border">
                  <pre className="text-sm overflow-x-auto">
                    <code>{conversionResult.redirects}</code>
                  </pre>
                </div>
              </TabsContent>
            </Tabs>

            <div className="mt-6 bg-blue-50 p-4 rounded border border-blue-200">
              <h4 className="font-medium text-blue-900 mb-2">Implementation Steps:</h4>
              <ol className="text-sm text-blue-800 space-y-1 list-decimal list-inside">
                <li>Upload .htaccess file to your WordPress root directory</li>
                <li>Add functions.php code to your active theme's functions.php</li>
                <li>Create template files in your theme directory</li>
                <li>Create corresponding WordPress pages for static routes</li>
                <li>Test all routes and flush permalinks in WordPress admin</li>
                <li>Set up 301 redirects for SEO preservation</li>
              </ol>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
}

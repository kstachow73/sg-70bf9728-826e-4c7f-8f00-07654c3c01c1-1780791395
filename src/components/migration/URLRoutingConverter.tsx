
import React, { useState, useCallback } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Badge } from "@/components/ui/badge";
import { Download, Copy, Check, Code, FileText, RefreshCw } from "lucide-react";

const URLRoutingConverter: React.FC = () => {
  const [nextjsRoutes, setNextjsRoutes] = useState<string[]>([
    "/",
    "/about",
    "/services",
    "/services/depression-anxiety",
    "/services/transgender-care",
    "/telehealth",
    "/therapy-approaches",
    "/resources",
    "/resources/michigan",
    "/blog",
    "/blog/[slug]",
    "/blog/category/[category]",
    "/blog/tag/[tag]",
    "/insurance-fees",
    "/new-clients",
    "/faq",
    "/mental-health-assessments",
    "/contact",
    "/privacy-policy",
    "/terms-of-service"
  ]);

  const [customRoutes, setCustomRoutes] = useState<string>("");
  const [copiedFiles, setCopiedFiles] = useState<Set<string>>(new Set());
  const [generatedCode, setGeneratedCode] = useState<{[key: string]: string}>({});

  const addCustomRoute = useCallback(() => {
    if (customRoutes.trim()) {
      const routes = customRoutes.split("\n").filter(route => route.trim());
      setNextjsRoutes(prev => [...prev, ...routes]);
      setCustomRoutes("");
    }
  }, [customRoutes]);

  const generateWordPressRewriteRules = useCallback(() => {
    let rules = `<?php
/**
 * Custom rewrite rules for WordPress to match Next.js routing
 * Add this code to your theme's functions.php file
 */

function nextjs_to_wordpress_rewrites() {
  // Flush rewrite rules on theme activation
  global $wp_rewrite;
  
  // Basic static pages
`;

    // Process static routes
    const staticRoutes = nextjsRoutes.filter(route => !route.includes("["));
    staticRoutes.forEach(route => {
      if (route === "/") return; // Skip homepage
      
      const routeSlug = route.substring(1).replace(/\//g, "_");
      const routePath = route.substring(1);
      
      rules += `  // ${route} route\n`;
      rules += `  add_rewrite_rule('^${routePath}/?$', 'index.php?pagename=${routeSlug}', 'top');\n\n`;
    });

    // Process dynamic routes
    const dynamicRoutes = nextjsRoutes.filter(route => route.includes("["));
    if (dynamicRoutes.length > 0) {
      rules += `  // Dynamic routes\n`;
      
      dynamicRoutes.forEach(route => {
        const parts = route.split("/");
        const wpRoute = parts.map(part => {
          if (part.startsWith("[") && part.endsWith("]")) {
            const paramName = part.substring(1, part.length - 1);
            return `([^/]+)`;
          }
          return part;
        }).join("/").substring(1);
        
        const paramNames = parts
          .filter(part => part.startsWith("[") && part.endsWith("]"))
          .map(part => part.substring(1, part.length - 1));
        
        const queryVars = paramNames.map((param, index) => `&${param}=$matches[${index + 1}]`).join("");
        const baseSlug = route.split("/").filter(part => !part.startsWith("["))[1] || "page";
        
        rules += `  // ${route} route\n`;
        rules += `  add_rewrite_rule('^${wpRoute}/?$', 'index.php?pagename=${baseSlug}${queryVars}', 'top');\n\n`;
      });
      
      // Register query vars
      rules += `  // Register custom query vars\n`;
      rules += `  function custom_query_vars($vars) {\n`;
      const allParams = new Set<string>();
      dynamicRoutes.forEach(route => {
        const paramNames = route.split("/")
          .filter(part => part.startsWith("[") && part.endsWith("]"))
          .map(part => part.substring(1, part.length - 1));
        
        paramNames.forEach(param => allParams.add(param));
      });
      
      Array.from(allParams).forEach(param => {
        rules += `    $vars[] = '${param}';\n`;
      });
      
      rules += `    return $vars;\n`;
      rules += `  }\n`;
      rules += `  add_filter('query_vars', 'custom_query_vars');\n`;
    }
    
    rules += `}\n`;
    rules += `add_action('init', 'nextjs_to_wordpress_rewrites');\n`;
    
    // Template selection logic
    rules += `
/**
 * Custom template selection based on URL parameters
 */
function custom_template_include($template) {
  global $wp_query;
  
  // Check for dynamic parameters
`;

    const allParams = new Set<string>();
    nextjsRoutes
      .filter(route => route.includes("["))
      .forEach(route => {
        const paramNames = route.split("/")
          .filter(part => part.startsWith("[") && part.endsWith("]"))
          .map(part => part.substring(1, part.length - 1));
        
        paramNames.forEach(param => allParams.add(param));
      });
    
    Array.from(allParams).forEach(param => {
      rules += `  $${param} = get_query_var('${param}', false);\n`;
    });
    
    rules += `
  // Example of template selection based on parameters
  if (get_query_var('slug', false)) {
    // Single blog post
    $template = locate_template('single-post.php');
  } elseif (get_query_var('category', false)) {
    // Category archive
    $template = locate_template('category.php');
  } elseif (get_query_var('tag', false)) {
    // Tag archive
    $template = locate_template('tag.php');
  }
  
  return $template;
}
add_filter('template_include', 'custom_template_include');
`;

    return rules;
  }, [nextjsRoutes]);

  const generateHtaccessRules = useCallback(() => {
    let rules = `# WordPress .htaccess rules to handle Next.js-style routing
# Add these rules to your .htaccess file

<IfModule mod_rewrite.c>
RewriteEngine On
RewriteBase /
RewriteRule ^index\\.php$ - [L]
RewriteCond %{REQUEST_FILENAME} !-f
RewriteCond %{REQUEST_FILENAME} !-d
RewriteRule . /index.php [L]
</IfModule>

# Additional rules for SPA-like behavior
<IfModule mod_headers.c>
  # Cache control for static assets
  <FilesMatch "\\.(ico|pdf|jpg|jpeg|png|webp|gif|svg|js|css|woff|woff2|ttf|eot)$">
    Header set Cache-Control "max-age=31536000, public"
  </FilesMatch>
  
  # No cache for HTML files
  <FilesMatch "\\.(html|htm|php)$">
    Header set Cache-Control "no-cache, no-store, must-revalidate"
    Header set Pragma "no-cache"
    Header set Expires "0"
  </FilesMatch>
</IfModule>
`;
    return rules;
  }, []);

  const generateNginxConfig = useCallback(() => {
    let config = `# Nginx configuration for WordPress with Next.js-style routing
# Include this in your server block

location / {
  try_files $uri $uri/ /index.php?$args;
}

# Cache static assets
location ~* \\.(ico|pdf|jpg|jpeg|png|webp|gif|svg|js|css|woff|woff2|ttf|eot)$ {
  expires 1y;
  add_header Cache-Control "public, max-age=31536000";
  try_files $uri =404;
}

# PHP handling
location ~ \\.php$ {
  include snippets/fastcgi-php.conf;
  fastcgi_pass unix:/var/run/php/php8.0-fpm.sock; # Adjust to your PHP version
}

# Deny access to hidden files
location ~ /\\. {
  deny all;
}
`;
    return config;
  }, []);

  const generateRouteMap = useCallback(() => {
    let map = `/**
 * Next.js to WordPress Route Mapping
 * This is a reference guide for your content migration
 */

const routeMapping = {
`;

    nextjsRoutes.forEach(route => {
      if (route === "/") {
        map += `  // Homepage\n`;
        map += `  "${route}": "Front Page (Set in WordPress Settings)",\n\n`;
        return;
      }
      
      if (route.includes("[")) {
        // Dynamic route
        const baseRoute = route.split("/").filter(part => !part.startsWith("["))[1] || "";
        const paramNames = route.split("/")
          .filter(part => part.startsWith("[") && part.endsWith("]"))
          .map(part => part.substring(1, part.length - 1));
        
        map += `  // Dynamic route with parameters: ${paramNames.join(", ")}\n`;
        
        if (route.includes("/blog/[slug]")) {
          map += `  "${route}": "Single Post Template (single.php or single-post.php)",\n\n`;
        } else if (route.includes("/category/")) {
          map += `  "${route}": "Category Archive Template (category.php)",\n\n`;
        } else if (route.includes("/tag/")) {
          map += `  "${route}": "Tag Archive Template (tag.php)",\n\n`;
        } else {
          map += `  "${route}": "Custom Template for ${baseRoute} with ${paramNames.join(", ")} parameter(s)",\n\n`;
        }
      } else {
        // Static route
        const routeSlug = route.substring(1).replace(/\//g, "_");
        map += `  // Static page\n`;
        map += `  "${route}": "WordPress Page with slug '${routeSlug}'",\n\n`;
      }
    });

    map += `};\n\n`;
    map += `export default routeMapping;\n`;
    
    return map;
  }, [nextjsRoutes]);

  const generateAllFiles = useCallback(() => {
    const files = {
      "wordpress-rewrites.php": generateWordPressRewriteRules(),
      ".htaccess": generateHtaccessRules(),
      "nginx.conf": generateNginxConfig(),
      "route-mapping.js": generateRouteMap()
    };
    
    setGeneratedCode(files);
    return files;
  }, [generateWordPressRewriteRules, generateHtaccessRules, generateNginxConfig, generateRouteMap]);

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

  return (
    <Card className="w-full max-w-6xl mx-auto">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Code className="w-6 h-6" />
          Next.js to WordPress URL Routing Converter
        </CardTitle>
        <p className="text-gray-600">
          Convert your Next.js routing structure to WordPress-compatible URL patterns
        </p>
      </CardHeader>

      <CardContent>
        <Tabs defaultValue="routes" className="w-full">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="routes">Routes</TabsTrigger>
            <TabsTrigger value="wordpress">WordPress</TabsTrigger>
            <TabsTrigger value="server">Server Config</TabsTrigger>
            <TabsTrigger value="mapping">Route Map</TabsTrigger>
          </TabsList>

          <TabsContent value="routes" className="space-y-6">
            <div className="space-y-4">
              <div>
                <h3 className="text-lg font-medium mb-2">Detected Next.js Routes</h3>
                <div className="bg-gray-100 p-4 rounded-md">
                  <div className="flex flex-wrap gap-2">
                    {nextjsRoutes.map((route, index) => (
                      <Badge key={index} variant="outline" className="text-sm">
                        {route}
                      </Badge>
                    ))}
                  </div>
                </div>
              </div>

              <div>
                <h3 className="text-lg font-medium mb-2">Add Custom Routes</h3>
                <div className="flex gap-2">
                  <Textarea
                    placeholder="Enter routes (one per line)"
                    value={customRoutes}
                    onChange={(e) => setCustomRoutes(e.target.value)}
                    className="font-mono"
                  />
                </div>
                <div className="mt-2">
                  <Button onClick={addCustomRoute}>Add Routes</Button>
                </div>
              </div>

              <Alert>
                <AlertDescription>
                  <p className="text-sm">
                    <strong>Note:</strong> Static routes (like /about) will be mapped to WordPress pages.
                    Dynamic routes (like /blog/[slug]) will require custom template handling.
                  </p>
                </AlertDescription>
              </Alert>

              <div className="flex justify-end">
                <Button onClick={generateAllFiles} className="flex items-center gap-2">
                  <RefreshCw className="w-4 h-4" />
                  Generate Configuration Files
                </Button>
              </div>
            </div>
          </TabsContent>

          <TabsContent value="wordpress" className="space-y-4">
            <div>
              <div className="flex justify-between items-center mb-2">
                <h3 className="text-lg font-medium">WordPress Rewrite Rules</h3>
                <div className="flex gap-2">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => copyToClipboard(generateWordPressRewriteRules(), "wordpress-rewrites.php")}
                  >
                    {copiedFiles.has("wordpress-rewrites.php") ? (
                      <Check className="w-4 h-4 mr-2" />
                    ) : (
                      <Copy className="w-4 h-4 mr-2" />
                    )}
                    Copy
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => downloadFile(generateWordPressRewriteRules(), "wordpress-rewrites.php")}
                  >
                    <Download className="w-4 h-4 mr-2" />
                    Download
                  </Button>
                </div>
              </div>
              <div className="bg-gray-100 p-4 rounded-md">
                <pre className="text-xs overflow-auto max-h-96">
                  {generateWordPressRewriteRules()}
                </pre>
              </div>
              <p className="text-sm mt-2">
                Add this code to your WordPress theme's functions.php file to handle Next.js-style routing.
              </p>
            </div>
          </TabsContent>

          <TabsContent value="server" className="space-y-6">
            <div>
              <div className="flex justify-between items-center mb-2">
                <h3 className="text-lg font-medium">.htaccess Configuration</h3>
                <div className="flex gap-2">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => copyToClipboard(generateHtaccessRules(), ".htaccess")}
                  >
                    {copiedFiles.has(".htaccess") ? (
                      <Check className="w-4 h-4 mr-2" />
                    ) : (
                      <Copy className="w-4 h-4 mr-2" />
                    )}
                    Copy
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => downloadFile(generateHtaccessRules(), ".htaccess")}
                  >
                    <Download className="w-4 h-4 mr-2" />
                    Download
                  </Button>
                </div>
              </div>
              <div className="bg-gray-100 p-4 rounded-md">
                <pre className="text-xs overflow-auto max-h-60">
                  {generateHtaccessRules()}
                </pre>
              </div>
            </div>

            <div>
              <div className="flex justify-between items-center mb-2">
                <h3 className="text-lg font-medium">Nginx Configuration</h3>
                <div className="flex gap-2">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => copyToClipboard(generateNginxConfig(), "nginx.conf")}
                  >
                    {copiedFiles.has("nginx.conf") ? (
                      <Check className="w-4 h-4 mr-2" />
                    ) : (
                      <Copy className="w-4 h-4 mr-2" />
                    )}
                    Copy
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => downloadFile(generateNginxConfig(), "nginx.conf")}
                  >
                    <Download className="w-4 h-4 mr-2" />
                    Download
                  </Button>
                </div>
              </div>
              <div className="bg-gray-100 p-4 rounded-md">
                <pre className="text-xs overflow-auto max-h-60">
                  {generateNginxConfig()}
                </pre>
              </div>
            </div>
          </TabsContent>

          <TabsContent value="mapping" className="space-y-4">
            <div>
              <div className="flex justify-between items-center mb-2">
                <h3 className="text-lg font-medium">Route Mapping Reference</h3>
                <div className="flex gap-2">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => copyToClipboard(generateRouteMap(), "route-mapping.js")}
                  >
                    {copiedFiles.has("route-mapping.js") ? (
                      <Check className="w-4 h-4 mr-2" />
                    ) : (
                      <Copy className="w-4 h-4 mr-2" />
                    )}
                    Copy
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => downloadFile(generateRouteMap(), "route-mapping.js")}
                  >
                    <Download className="w-4 h-4 mr-2" />
                    Download
                  </Button>
                </div>
              </div>
              <div className="bg-gray-100 p-4 rounded-md">
                <pre className="text-xs overflow-auto max-h-96">
                  {generateRouteMap()}
                </pre>
              </div>
              <p className="text-sm mt-2">
                This mapping shows how Next.js routes correspond to WordPress pages and templates.
                Use this as a reference when migrating your content.
              </p>
            </div>
          </TabsContent>
        </Tabs>
      </CardContent>
    </Card>
  );
};

export default URLRoutingConverter;

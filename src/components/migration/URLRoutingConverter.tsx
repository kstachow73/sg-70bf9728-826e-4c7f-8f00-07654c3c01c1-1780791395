
import React, { useState, useCallback } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Badge } from '@/components/ui/badge';
import { Route, Download, Link, ArrowRight } from 'lucide-react';

export default function URLRoutingConverter() {
  const [routeMapping, setRouteMapping] = useState<any[]>([]);
  const [redirectRules, setRedirectRules] = useState<string>('');
  const [isGenerating, setIsGenerating] = useState(false);

  const generateRouteMapping = useCallback(async () => {
    setIsGenerating(true);
    
    const nextJSRoutes = [
      { path: '/', component: 'pages/index.tsx', wpEquivalent: 'Front Page' },
      { path: '/about', component: 'pages/about.tsx', wpEquivalent: 'page-about.php' },
      { path: '/services', component: 'pages/services.tsx', wpEquivalent: 'page-services.php' },
      { path: '/services/depression-anxiety', component: 'pages/services/depression-anxiety.tsx', wpEquivalent: 'page-depression-anxiety.php' },
      { path: '/services/transgender-care', component: 'pages/services/transgender-care.tsx', wpEquivalent: 'page-transgender-care.php' },
      { path: '/blog', component: 'pages/blog.tsx', wpEquivalent: 'index.php (blog)' },
      { path: '/blog/[slug]', component: 'pages/blog/[slug].tsx', wpEquivalent: 'single.php' },
      { path: '/blog/category/[category]', component: 'pages/blog/category/[category].tsx', wpEquivalent: 'category.php' },
      { path: '/contact', component: 'pages/contact.tsx', wpEquivalent: 'page-contact.php' },
      { path: '/resources', component: 'pages/resources.tsx', wpEquivalent: 'page-resources.php' },
      { path: '/resources/michigan', component: 'pages/resources/michigan.tsx', wpEquivalent: 'page-michigan.php' }
    ];

    const mapping = nextJSRoutes.map(route => ({
      ...route,
      wpSlug: route.path === '/' ? 'home' : route.path.replace(/^\//, '').replace(/\//g, '-'),
      redirectRule: route.path.includes('[') ? 'Dynamic Route' : `Redirect 301 ${route.path} ${route.path}`,
      templateHierarchy: getTemplateHierarchy(route.path)
    }));

    setRouteMapping(mapping);
    generateRedirectRules(mapping);
    setIsGenerating(false);
  }, []);

  const getTemplateHierarchy = (path: string) => {
    if (path === '/') return ['front-page.php', 'home.php', 'index.php'];
    if (path.includes('/blog/[slug]')) return ['single-post.php', 'single.php', 'index.php'];
    if (path.includes('/blog/category/')) return ['category-{slug}.php', 'category.php', 'archive.php', 'index.php'];
    if (path.includes('/blog')) return ['home.php', 'index.php'];
    return [`page-${path.replace(/^\//, '').replace(/\//g, '-')}.php`, 'page.php', 'index.php'];
  };

  const generateRedirectRules = (mapping: any[]) => {
    const htaccessRules = `# WordPress Migration Redirects
# Generated on ${new Date().toISOString()}

RewriteEngine On

# Redirect Next.js routes to WordPress equivalents
${mapping.filter(route => !route.path.includes('[')).map(route => 
  route.path === '/' 
    ? '# Home page - no redirect needed'
    : `Redirect 301 ${route.path} ${route.path}`
).join('\n')}

# Handle dynamic routes
RewriteRule ^blog/([^/]+)/?$ /blog/$1 [R=301,L]
RewriteRule ^blog/category/([^/]+)/?$ /blog/category/$1 [R=301,L]
RewriteRule ^blog/tag/([^/]+)/?$ /blog/tag/$1 [R=301,L]

# Ensure trailing slashes for consistency
RewriteRule ^([^/]+)$ /$1/ [R=301,L]

# WordPress standard rules
RewriteRule ^index\.php$ - [L]
RewriteCond %{REQUEST_FILENAME} !-f
RewriteCond %{REQUEST_FILENAME} !-d
RewriteRule . /index.php [L]`;

    setRedirectRules(htaccessRules);
  };

  const downloadRouteMapping = useCallback(() => {
    const mappingData = {
      metadata: {
        title: 'Next.js to WordPress Route Mapping',
        generatedDate: new Date().toISOString(),
        totalRoutes: routeMapping.length
      },
      routeMapping,
      htaccessRules: redirectRules,
      wpRewriteRules: generateWPRewriteRules(),
      implementation: {
        steps: [
          'Create WordPress pages for each route',
          'Upload custom page templates',
          'Configure permalink structure',
          'Add .htaccess rules for redirects',
          'Test all route mappings'
        ]
      }
    };

    const blob = new Blob([JSON.stringify(mappingData, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'wordpress-route-mapping.json';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  }, [routeMapping, redirectRules]);

  const generateWPRewriteRules = () => {
    return `<?php
// Custom rewrite rules for WordPress migration
function ahycc_custom_rewrite_rules() {
    // Services sub-pages
    add_rewrite_rule(
        '^services/depression-anxiety/?$',
        'index.php?pagename=services-depression-anxiety',
        'top'
    );
    
    add_rewrite_rule(
        '^services/transgender-care/?$',
        'index.php?pagename=services-transgender-care',
        'top'
    );
    
    // Resources sub-pages
    add_rewrite_rule(
        '^resources/michigan/?$',
        'index.php?pagename=resources-michigan',
        'top'
    );
    
    // Blog category and tag pages
    add_rewrite_rule(
        '^blog/category/([^/]+)/?$',
        'index.php?category_name=$matches[1]',
        'top'
    );
    
    add_rewrite_rule(
        '^blog/tag/([^/]+)/?$',
        'index.php?tag=$matches[1]',
        'top'
    );
}
add_action('init', 'ahycc_custom_rewrite_rules');

// Flush rewrite rules on theme activation
function ahycc_flush_rewrite_rules() {
    ahycc_custom_rewrite_rules();
    flush_rewrite_rules();
}
register_activation_hook(__FILE__, 'ahycc_flush_rewrite_rules');
?>`;
  };

  return (
    <Card className="w-full max-w-6xl mx-auto">
      <CardHeader>
        <CardTitle className="flex items-center space-x-2">
          <Route className="w-6 h-6 text-green-600" />
          <span>URL Routing Converter</span>
        </CardTitle>
      </CardHeader>
      <CardContent>
        <Tabs defaultValue="mapping" className="w-full">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="mapping">Route Mapping</TabsTrigger>
            <TabsTrigger value="redirects">Redirects</TabsTrigger>
            <TabsTrigger value="templates">Templates</TabsTrigger>
            <TabsTrigger value="implementation">Implementation</TabsTrigger>
          </TabsList>

          <TabsContent value="mapping" className="space-y-6">
            <div className="text-center space-y-4">
              <h3 className="text-xl font-semibold">Generate Route Mapping</h3>
              <p className="text-gray-600">
                Convert Next.js dynamic routes to WordPress URL structure
              </p>
              <Button 
                onClick={generateRouteMapping}
                disabled={isGenerating}
                className="flex items-center space-x-2"
                size="lg"
              >
                {isGenerating ? (
                  <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                ) : (
                  <Link className="w-4 h-4" />
                )}
                <span>{isGenerating ? 'Generating...' : 'Generate Route Mapping'}</span>
              </Button>
            </div>

            {routeMapping.length > 0 && (
              <div className="space-y-4">
                <div className="flex justify-between items-center">
                  <h3 className="text-lg font-semibold">Route Mapping Results</h3>
                  <Button onClick={downloadRouteMapping} className="flex items-center space-x-2">
                    <Download className="w-4 h-4" />
                    <span>Download Mapping</span>
                  </Button>
                </div>
                
                <div className="space-y-3">
                  {routeMapping.map((route, index) => (
                    <Card key={index}>
                      <CardContent className="p-4">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center space-x-4">
                            <Badge variant="outline">{route.path}</Badge>
                            <ArrowRight className="w-4 h-4 text-gray-400" />
                            <Badge variant="secondary">{route.wpSlug}</Badge>
                          </div>
                          <Badge>{route.wpEquivalent}</Badge>
                        </div>
                        <div className="mt-2 text-sm text-gray-600">
                          <strong>Component:</strong> {route.component}
                        </div>
                        <div className="mt-1 text-sm text-gray-600">
                          <strong>Template Hierarchy:</strong> {route.templateHierarchy.join(' → ')}
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </div>
            )}
          </TabsContent>

          <TabsContent value="redirects" className="space-y-6">
            <div className="space-y-4">
              <h3 className="text-lg font-semibold">.htaccess Redirect Rules</h3>
              
              {redirectRules && (
                <Card>
                  <CardHeader>
                    <CardTitle>Generated .htaccess Rules</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <pre className="bg-gray-100 p-4 rounded-lg overflow-x-auto text-sm">
                      <code>{redirectRules}</code>
                    </pre>
                  </CardContent>
                </Card>
              )}

              <Card>
                <CardHeader>
                  <CardTitle>WordPress Rewrite Rules</CardTitle>
                </CardHeader>
                <CardContent>
                  <pre className="bg-gray-100 p-4 rounded-lg overflow-x-auto text-sm">
                    <code>{generateWPRewriteRules()}</code>
                  </pre>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="templates" className="space-y-6">
            <div className="space-y-4">
              <h3 className="text-lg font-semibold">WordPress Template Files</h3>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <Card>
                  <CardHeader>
                    <CardTitle>Required Templates</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <ul className="space-y-2 text-sm">
                      <li>• index.php (fallback)</li>
                      <li>• front-page.php (homepage)</li>
                      <li>• page.php (static pages)</li>
                      <li>• single.php (blog posts)</li>
                      <li>• category.php (categories)</li>
                      <li>• archive.php (archives)</li>
                    </ul>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle>Custom Page Templates</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <ul className="space-y-2 text-sm">
                      <li>• page-about.php</li>
                      <li>• page-services.php</li>
                      <li>• page-contact.php</li>
                      <li>• page-resources.php</li>
                      <li>• page-depression-anxiety.php</li>
                      <li>• page-transgender-care.php</li>
                    </ul>
                  </CardContent>
                </Card>
              </div>

              <Card>
                <CardHeader>
                  <CardTitle>Template Hierarchy Explanation</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3 text-sm">
                    <div>
                      <strong>Homepage:</strong> front-page.php → home.php → index.php
                    </div>
                    <div>
                      <strong>Static Pages:</strong> page-{slug}.php → page-{id}.php → page.php → index.php
                    </div>
                    <div>
                      <strong>Blog Posts:</strong> single-post.php → single.php → index.php
                    </div>
                    <div>
                      <strong>Categories:</strong> category-{slug}.php → category-{id}.php → category.php → archive.php → index.php
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="implementation" className="space-y-6">
            <div className="space-y-6">
              <h3 className="text-lg font-semibold">Implementation Guide</h3>
              
              <Card>
                <CardHeader>
                  <CardTitle>Step-by-Step Implementation</CardTitle>
                </CardHeader>
                <CardContent>
                  <ol className="space-y-3 text-sm">
                    <li className="flex items-start space-x-3">
                      <span className="flex-shrink-0 w-6 h-6 bg-green-500 text-white rounded-full flex items-center justify-center text-xs font-bold">1</span>
                      <div>
                        <strong>Set Permalink Structure</strong>
                        <p className="text-gray-600">Go to Settings > Permalinks and set to "Post name" structure</p>
                      </div>
                    </li>
                    <li className="flex items-start space-x-3">
                      <span className="flex-shrink-0 w-6 h-6 bg-green-500 text-white rounded-full flex items-center justify-center text-xs font-bold">2</span>
                      <div>
                        <strong>Create WordPress Pages</strong>
                        <p className="text-gray-600">Create pages for each route with matching slugs</p>
                      </div>
                    </li>
                    <li className="flex items-start space-x-3">
                      <span className="flex-shrink-0 w-6 h-6 bg-green-500 text-white rounded-full flex items-center justify-center text-xs font-bold">3</span>
                      <div>
                        <strong>Upload Template Files</strong>
                        <p className="text-gray-600">Add custom page templates to your theme directory</p>
                      </div>
                    </li>
                    <li className="flex items-start space-x-3">
                      <span className="flex-shrink-0 w-6 h-6 bg-green-500 text-white rounded-full flex items-center justify-center text-xs font-bold">4</span>
                      <div>
                        <strong>Add Rewrite Rules</strong>
                        <p className="text-gray-600">Add custom rewrite rules to functions.php</p>
                      </div>
                    </li>
                    <li className="flex items-start space-x-3">
                      <span className="flex-shrink-0 w-6 h-6 bg-green-500 text-white rounded-full flex items-center justify-center text-xs font-bold">5</span>
                      <div>
                        <strong>Configure .htaccess</strong>
                        <p className="text-gray-600">Add redirect rules to maintain SEO rankings</p>
                      </div>
                    </li>
                    <li className="flex items-start space-x-3">
                      <span className="flex-shrink-0 w-6 h-6 bg-green-500 text-white rounded-full flex items-center justify-center text-xs font-bold">6</span>
                      <div>
                        <strong>Test All Routes</strong>
                        <p className="text-gray-600">Verify all URLs work correctly and redirects function</p>
                      </div>
                    </li>
                  </ol>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Testing Checklist</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2 text-sm">
                    <label className="flex items-center space-x-2">
                      <input type="checkbox" className="rounded" />
                      <span>Homepage loads correctly</span>
                    </label>
                    <label className="flex items-center space-x-2">
                      <input type="checkbox" className="rounded" />
                      <span>All static pages accessible</span>
                    </label>
                    <label className="flex items-center space-x-2">
                      <input type="checkbox" className="rounded" />
                      <span>Blog posts display properly</span>
                    </label>
                    <label className="flex items-center space-x-2">
                      <input type="checkbox" className="rounded" />
                      <span>Category pages work</span>
                    </label>
                    <label className="flex items-center space-x-2">
                      <input type="checkbox" className="rounded" />
                      <span>Search functionality active</span>
                    </label>
                    <label className="flex items-center space-x-2">
                      <input type="checkbox" className="rounded" />
                      <span>404 page displays correctly</span>
                    </label>
                    <label className="flex items-center space-x-2">
                      <input type="checkbox" className="rounded" />
                      <span>Redirects working properly</span>
                    </label>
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

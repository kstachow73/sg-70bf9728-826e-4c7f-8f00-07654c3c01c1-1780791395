
import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { FileText, Database, Layout, Code, Download, Copy } from "lucide-react";

export default function ContentStructureDocumentationGuide() {
  const [copiedContent, setCopiedContent] = useState<string | null>(null);

  const contentMappings = [
    {
      nextjsStructure: "Static Pages (/pages/*.tsx)",
      wordpressEquivalent: "WordPress Pages",
      implementation: "Create standard WordPress pages with custom page templates",
      notes: "Use page templates for unique layouts like About, Services, Contact"
    },
    {
      nextjsStructure: "Dynamic Routes (/pages/blog/[slug].tsx)",
      wordpressEquivalent: "WordPress Posts & Custom Post Types",
      implementation: "Use built-in Posts for blog, Custom Post Types for services",
      notes: "Leverage WordPress's built-in URL structure and permalink system"
    },
    {
      nextjsStructure: "API Routes (/pages/api/*)",
      wordpressEquivalent: "WordPress REST API & Custom Endpoints",
      implementation: "Create custom REST API endpoints in functions.php or plugin",
      notes: "Use WordPress hooks and filters for backend functionality"
    },
    {
      nextjsStructure: "Components (/components/*)",
      wordpressEquivalent: "WordPress Template Parts & Shortcodes",
      implementation: "Convert to template parts, shortcodes, or Gutenberg blocks",
      notes: "Reusable components become shortcodes or custom blocks"
    }
  ];

  const customPostTypes = [
    {
      name: "Services",
      slug: "therapy-services",
      fields: ["Title", "Description", "Duration", "Price", "Featured Image", "Benefits"],
      taxonomies: ["Service Categories", "Treatment Types"],
      template: "single-therapy-services.php"
    },
    {
      name: "Testimonials",
      slug: "testimonials",
      fields: ["Client Name", "Rating", "Review Text", "Service Type", "Date"],
      taxonomies: ["Review Categories"],
      template: "single-testimonials.php"
    },
    {
      name: "Resources",
      slug: "mental-health-resources",
      fields: ["Title", "Description", "Resource Type", "Download Link", "Category"],
      taxonomies: ["Resource Categories", "Mental Health Topics"],
      template: "single-mental-health-resources.php"
    },
    {
      name: "Team Members",
      slug: "team-members",
      fields: ["Name", "Title", "Bio", "Credentials", "Photo", "Specialties"],
      taxonomies: ["Specialties", "Credentials"],
      template: "single-team-members.php"
    }
  ];

  const taxonomyStructure = [
    {
      name: "Service Categories",
      slug: "service-categories",
      postTypes: ["therapy-services"],
      terms: ["Individual Therapy", "Couples Therapy", "Group Therapy", "Specialized Care"]
    },
    {
      name: "Mental Health Topics",
      slug: "mental-health-topics",
      postTypes: ["mental-health-resources", "post"],
      terms: ["Anxiety", "Depression", "LGBTQ+ Support", "Trauma", "Relationships"]
    },
    {
      name: "Resource Types",
      slug: "resource-types",
      postTypes: ["mental-health-resources"],
      terms: ["Worksheets", "Articles", "Videos", "Tools", "Assessments"]
    }
  ];

  const templateHierarchy = [
    {
      template: "index.php",
      purpose: "Homepage template",
      nextjsEquivalent: "/pages/index.tsx",
      priority: "Fallback for all content"
    },
    {
      template: "front-page.php",
      purpose: "Static front page",
      nextjsEquivalent: "/pages/index.tsx",
      priority: "Highest for homepage"
    },
    {
      template: "page.php",
      purpose: "Default page template",
      nextjsEquivalent: "/pages/[...slug].tsx",
      priority: "All pages"
    },
    {
      template: "single.php",
      purpose: "Single post template",
      nextjsEquivalent: "/pages/blog/[slug].tsx",
      priority: "Blog posts"
    },
    {
      template: "archive.php",
      purpose: "Archive pages",
      nextjsEquivalent: "/pages/blog/index.tsx",
      priority: "Category/tag archives"
    },
    {
      template: "single-therapy-services.php",
      purpose: "Individual service pages",
      nextjsEquivalent: "/pages/services/[slug].tsx",
      priority: "Custom post type singles"
    }
  ];

  const copyToClipboard = (content: string, id: string) => {
    navigator.clipboard.writeText(content);
    setCopiedContent(id);
    setTimeout(() => setCopiedContent(null), 2000);
  };

  const generateCustomPostTypeCode = (postType: any) => {
    return `// Register ${postType.name} Custom Post Type
function register_${postType.slug.replace('-', '_')}_post_type() {
    $args = array(
        'public' => true,
        'label' => '${postType.name}',
        'supports' => array('title', 'editor', 'thumbnail', 'custom-fields'),
        'has_archive' => true,
        'rewrite' => array('slug' => '${postType.slug}'),
        'show_in_rest' => true, // Enable Gutenberg editor
        'menu_icon' => 'dashicons-heart',
    );
    register_post_type('${postType.slug}', $args);
}
add_action('init', 'register_${postType.slug.replace('-', '_')}_post_type');`;
  };

  const generateTaxonomyCode = (taxonomy: any) => {
    return `// Register ${taxonomy.name} Taxonomy
function register_${taxonomy.slug.replace('-', '_')}_taxonomy() {
    $args = array(
        'hierarchical' => true,
        'public' => true,
        'show_in_rest' => true,
        'rewrite' => array('slug' => '${taxonomy.slug}'),
    );
    register_taxonomy('${taxonomy.slug}', array(${taxonomy.postTypes.map(pt => `'${pt}'`).join(', ')}), $args);
}
add_action('init', 'register_${taxonomy.slug.replace('-', '_')}_taxonomy');`;
  };

  return (
    <div className="w-full max-w-6xl mx-auto space-y-8">
      <Card>
        <CardHeader>
          <CardTitle className="text-2xl font-bold text-gray-900 flex items-center gap-3">
            <FileText className="w-8 h-8 text-blue-600" />
            Content Structure Documentation Guide
          </CardTitle>
          <p className="text-gray-600">
            Complete mapping of Next.js content structure to WordPress equivalents
          </p>
        </CardHeader>

        <CardContent>
          <Tabs defaultValue="mapping" className="w-full">
            <TabsList className="grid w-full grid-cols-4">
              <TabsTrigger value="mapping">Structure Mapping</TabsTrigger>
              <TabsTrigger value="post-types">Custom Post Types</TabsTrigger>
              <TabsTrigger value="taxonomies">Taxonomies</TabsTrigger>
              <TabsTrigger value="templates">Template Hierarchy</TabsTrigger>
            </TabsList>

            <TabsContent value="mapping" className="space-y-6">
              <div className="space-y-4">
                <h3 className="text-xl font-semibold text-gray-900">Next.js to WordPress Structure Mapping</h3>
                {contentMappings.map((mapping, index) => (
                  <Card key={index}>
                    <CardContent className="p-6">
                      <div className="grid md:grid-cols-2 gap-6">
                        <div>
                          <h4 className="font-semibold text-blue-700 mb-2">Next.js Structure</h4>
                          <p className="text-gray-700 font-mono text-sm bg-gray-100 p-2 rounded">
                            {mapping.nextjsStructure}
                          </p>
                        </div>
                        <div>
                          <h4 className="font-semibold text-green-700 mb-2">WordPress Equivalent</h4>
                          <p className="text-gray-700 font-semibold">
                            {mapping.wordpressEquivalent}
                          </p>
                        </div>
                      </div>
                      <div className="mt-4">
                        <h5 className="font-medium text-gray-900 mb-2">Implementation:</h5>
                        <p className="text-gray-600 text-sm">{mapping.implementation}</p>
                      </div>
                      <div className="mt-2">
                        <h5 className="font-medium text-gray-900 mb-2">Notes:</h5>
                        <p className="text-gray-600 text-sm">{mapping.notes}</p>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </TabsContent>

            <TabsContent value="post-types" className="space-y-6">
              <div className="space-y-6">
                <h3 className="text-xl font-semibold text-gray-900">Recommended Custom Post Types</h3>
                {customPostTypes.map((postType, index) => (
                  <Card key={index}>
                    <CardHeader>
                      <div className="flex justify-between items-start">
                        <div>
                          <CardTitle className="text-lg">{postType.name}</CardTitle>
                          <p className="text-sm text-gray-600">Slug: {postType.slug}</p>
                        </div>
                        <Button
                          onClick={() => copyToClipboard(generateCustomPostTypeCode(postType), `post-type-${index}`)}
                          variant="outline"
                          size="sm"
                          className="flex items-center gap-2"
                        >
                          {copiedContent === `post-type-${index}` ? (
                            <>✓ Copied</>
                          ) : (
                            <>
                              <Copy className="w-4 h-4" />
                              Copy Code
                            </>
                          )}
                        </Button>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <div className="grid md:grid-cols-3 gap-4">
                        <div>
                          <h5 className="font-medium text-gray-900 mb-2">Custom Fields:</h5>
                          <ul className="text-sm text-gray-600 space-y-1">
                            {postType.fields.map((field, idx) => (
                              <li key={idx}>• {field}</li>
                            ))}
                          </ul>
                        </div>
                        <div>
                          <h5 className="font-medium text-gray-900 mb-2">Taxonomies:</h5>
                          <ul className="text-sm text-gray-600 space-y-1">
                            {postType.taxonomies.map((taxonomy, idx) => (
                              <li key={idx}>• {taxonomy}</li>
                            ))}
                          </ul>
                        </div>
                        <div>
                          <h5 className="font-medium text-gray-900 mb-2">Template File:</h5>
                          <p className="text-sm text-gray-600 font-mono bg-gray-100 p-2 rounded">
                            {postType.template}
                          </p>
                        </div>
                      </div>
                      <div className="mt-4 p-3 bg-gray-50 rounded-lg">
                        <pre className="text-xs text-gray-700 overflow-x-auto">
                          {generateCustomPostTypeCode(postType)}
                        </pre>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </TabsContent>

            <TabsContent value="taxonomies" className="space-y-6">
              <div className="space-y-6">
                <h3 className="text-xl font-semibold text-gray-900">Custom Taxonomies Structure</h3>
                {taxonomyStructure.map((taxonomy, index) => (
                  <Card key={index}>
                    <CardHeader>
                      <div className="flex justify-between items-start">
                        <div>
                          <CardTitle className="text-lg">{taxonomy.name}</CardTitle>
                          <p className="text-sm text-gray-600">Slug: {taxonomy.slug}</p>
                        </div>
                        <Button
                          onClick={() => copyToClipboard(generateTaxonomyCode(taxonomy), `taxonomy-${index}`)}
                          variant="outline"
                          size="sm"
                          className="flex items-center gap-2"
                        >
                          {copiedContent === `taxonomy-${index}` ? (
                            <>✓ Copied</>
                          ) : (
                            <>
                              <Copy className="w-4 h-4" />
                              Copy Code
                            </>
                          )}
                        </Button>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <div className="grid md:grid-cols-2 gap-4">
                        <div>
                          <h5 className="font-medium text-gray-900 mb-2">Applies to Post Types:</h5>
                          <div className="flex flex-wrap gap-2">
                            {taxonomy.postTypes.map((postType, idx) => (
                              <Badge key={idx} variant="outline">{postType}</Badge>
                            ))}
                          </div>
                        </div>
                        <div>
                          <h5 className="font-medium text-gray-900 mb-2">Example Terms:</h5>
                          <ul className="text-sm text-gray-600 space-y-1">
                            {taxonomy.terms.map((term, idx) => (
                              <li key={idx}>• {term}</li>
                            ))}
                          </ul>
                        </div>
                      </div>
                      <div className="mt-4 p-3 bg-gray-50 rounded-lg">
                        <pre className="text-xs text-gray-700 overflow-x-auto">
                          {generateTaxonomyCode(taxonomy)}
                        </pre>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </TabsContent>

            <TabsContent value="templates" className="space-y-6">
              <div className="space-y-6">
                <h3 className="text-xl font-semibold text-gray-900">WordPress Template Hierarchy</h3>
                <div className="grid gap-4">
                  {templateHierarchy.map((template, index) => (
                    <Card key={index}>
                      <CardContent className="p-4">
                        <div className="grid md:grid-cols-4 gap-4 items-center">
                          <div>
                            <h4 className="font-semibold text-gray-900">{template.template}</h4>
                            <p className="text-sm text-gray-600">{template.purpose}</p>
                          </div>
                          <div>
                            <p className="text-sm text-gray-600">Next.js Equivalent:</p>
                            <p className="font-mono text-xs bg-gray-100 p-1 rounded">{template.nextjsEquivalent}</p>
                          </div>
                          <div>
                            <p className="text-sm text-gray-600">Priority:</p>
                            <p className="text-sm font-medium">{template.priority}</p>
                          </div>
                          <div>
                            <Badge variant={template.priority.includes("Highest") ? "default" : "secondary"}>
                              {template.priority.includes("Highest") ? "High Priority" : "Standard"}
                            </Badge>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </div>
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>

      <div className="grid gap-6 md:grid-cols-2">
        <Card className="bg-blue-50 border-blue-200">
          <CardHeader>
            <CardTitle className="text-lg text-blue-800">📋 Migration Checklist</CardTitle>
          </CardHeader>
          <CardContent>
            <ul className="space-y-2 text-sm text-blue-700">
              <li>• Map all Next.js pages to WordPress equivalents</li>
              <li>• Create custom post types for specialized content</li>
              <li>• Set up taxonomies for content organization</li>
              <li>• Design template hierarchy for consistent layouts</li>
              <li>• Plan custom fields for additional data</li>
              <li>• Consider Gutenberg blocks for complex components</li>
            </ul>
          </CardContent>
        </Card>

        <Card className="bg-green-50 border-green-200">
          <CardHeader>
            <CardTitle className="text-lg text-green-800">💡 Best Practices</CardTitle>
          </CardHeader>
          <CardContent>
            <ul className="space-y-2 text-sm text-green-700">
              <li>• Use semantic post type and taxonomy names</li>
              <li>• Enable REST API for all custom content types</li>
              <li>• Plan for SEO-friendly URL structures</li>
              <li>• Consider content relationships and hierarchies</li>
              <li>• Design for content editor usability</li>
              <li>• Plan for future content scaling</li>
            </ul>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

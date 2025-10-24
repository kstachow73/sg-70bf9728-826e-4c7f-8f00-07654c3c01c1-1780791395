
import React, { useState, useCallback } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Download, Database, Users, FileText, Settings } from "lucide-react";

interface DatabaseExportData {
  posts: any[];
  pages: any[];
  testimonials: any[];
  users: any[];
  customFields: any[];
  taxonomies: any[];
}

export default function DatabaseMigrationHelper() {
  const [exportData, setExportData] = useState<DatabaseExportData | null>(null);
  const [isGenerating, setIsGenerating] = useState(false);

  const generateDatabaseExport = useCallback(async () => {
    setIsGenerating(true);
    
    // Simulate data collection from your current site
    const mockData: DatabaseExportData = {
      posts: [
        {
          post_title: "Understanding Depression and Anxiety",
          post_content: "Comprehensive guide to mental health...",
          post_status: "publish",
          post_type: "post",
          post_category: "mental-health",
          meta_fields: {
            seo_title: "Depression & Anxiety Guide | A Healthier You",
            seo_description: "Expert insights on managing depression and anxiety"
          }
        }
      ],
      pages: [
        {
          post_title: "About Kevin B. Stachowiak, LMSW",
          post_content: "Licensed Masters Social Worker specializing in...",
          post_status: "publish",
          post_type: "page",
          page_template: "page-about.php",
          menu_order: 1
        },
        {
          post_title: "Depression & Anxiety Therapy",
          post_content: "Specialized therapy services for depression and anxiety...",
          post_status: "publish",
          post_type: "page",
          page_template: "page-service.php",
          menu_order: 2
        }
      ],
      testimonials: [
        {
          post_title: "Client Testimonial - Sarah M.",
          post_content: "Working with Kevin has been transformative...",
          post_status: "publish",
          post_type: "testimonial",
          meta_fields: {
            client_name: "Sarah M.",
            rating: "5",
            service_type: "Depression & Anxiety",
            featured: "yes"
          }
        }
      ],
      users: [
        {
          user_login: "kevin_stachowiak",
          user_email: "help@ahycc.com",
          display_name: "Kevin B. Stachowiak, LMSW",
          user_role: "administrator",
          meta_fields: {
            credentials: "LMSW",
            specialties: "Depression, Anxiety, LGBTQ+ Care",
            bio: "Licensed Masters Social Worker with expertise in..."
          }
        }
      ],
      customFields: [
        {
          field_name: "therapist_credentials",
          field_type: "text",
          field_description: "Professional credentials"
        },
        {
          field_name: "service_specialties",
          field_type: "checkbox",
          field_options: ["Depression", "Anxiety", "LGBTQ+ Care", "Telehealth"]
        }
      ],
      taxonomies: [
        {
          taxonomy: "service_category",
          terms: ["Individual Therapy", "Couples Therapy", "Telehealth"]
        },
        {
          taxonomy: "resource_type",
          terms: ["Self-Help", "Crisis Resources", "Local Resources"]
        }
      ]
    };

    // Simulate processing time
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    setExportData(mockData);
    setIsGenerating(false);
  }, []);

  const downloadSQLFile = useCallback((dataType: string, data: any[]) => {
    let sqlContent = `-- WordPress ${dataType} Migration SQL\n`;
    sqlContent += `-- Generated for A Healthier You Counseling Center\n`;
    sqlContent += `-- Date: ${new Date().toISOString()}\n\n`;

    if (dataType === "posts") {
      data.forEach((item, index) => {
        sqlContent += `INSERT INTO wp_posts (post_title, post_content, post_status, post_type, post_date) VALUES (\n`;
        sqlContent += `  '${item.post_title.replace(/'/g, "\\'")}',\n`;
        sqlContent += `  '${item.post_content.replace(/'/g, "\\'")}',\n`;
        sqlContent += `  '${item.post_status}',\n`;
        sqlContent += `  '${item.post_type}',\n`;
        sqlContent += `  NOW()\n`;
        sqlContent += `);\n\n`;
      });
    }

    if (dataType === "users") {
      data.forEach((user) => {
        sqlContent += `INSERT INTO wp_users (user_login, user_email, display_name, user_registered) VALUES (\n`;
        sqlContent += `  '${user.user_login}',\n`;
        sqlContent += `  '${user.user_email}',\n`;
        sqlContent += `  '${user.display_name.replace(/'/g, "\\'")}',\n`;
        sqlContent += `  NOW()\n`;
        sqlContent += `);\n\n`;
      });
    }

    const blob = new Blob([sqlContent], { type: "text/sql" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `wordpress_${dataType}_migration.sql`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  }, []);

  const downloadCustomPostTypes = useCallback(() => {
    const customPostTypesCode = `<?php
// Custom Post Types for A Healthier You Counseling Center
// Add this to your theme's functions.php file

// Testimonials Custom Post Type
function create_testimonials_post_type() {
    register_post_type('testimonial', array(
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
        'show_in_rest' => true
    ));
}
add_action('init', 'create_testimonials_post_type');

// Services Custom Post Type
function create_services_post_type() {
    register_post_type('service', array(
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
        'show_in_rest' => true
    ));
}
add_action('init', 'create_services_post_type');

// Resources Custom Post Type
function create_resources_post_type() {
    register_post_type('resource', array(
        'labels' => array(
            'name' => 'Resources',
            'singular_name' => 'Resource',
            'add_new' => 'Add New Resource',
            'add_new_item' => 'Add New Resource',
            'edit_item' => 'Edit Resource',
            'new_item' => 'New Resource',
            'view_item' => 'View Resource',
            'search_items' => 'Search Resources',
            'not_found' => 'No resources found',
            'not_found_in_trash' => 'No resources found in trash'
        ),
        'public' => true,
        'has_archive' => true,
        'supports' => array('title', 'editor', 'thumbnail', 'excerpt'),
        'menu_icon' => 'dashicons-book-alt',
        'show_in_rest' => true
    ));
}
add_action('init', 'create_resources_post_type');

// Custom Taxonomies
function create_custom_taxonomies() {
    // Service Categories
    register_taxonomy('service_category', 'service', array(
        'labels' => array(
            'name' => 'Service Categories',
            'singular_name' => 'Service Category'
        ),
        'hierarchical' => true,
        'show_in_rest' => true
    ));
    
    // Resource Types
    register_taxonomy('resource_type', 'resource', array(
        'labels' => array(
            'name' => 'Resource Types',
            'singular_name' => 'Resource Type'
        ),
        'hierarchical' => true,
        'show_in_rest' => true
    ));
}
add_action('init', 'create_custom_taxonomies');

// Custom Fields (requires Advanced Custom Fields plugin)
function register_custom_fields() {
    if (function_exists('acf_add_local_field_group')) {
        // Testimonial Fields
        acf_add_local_field_group(array(
            'key' => 'group_testimonial_fields',
            'title' => 'Testimonial Fields',
            'fields' => array(
                array(
                    'key' => 'field_client_name',
                    'label' => 'Client Name',
                    'name' => 'client_name',
                    'type' => 'text',
                    'required' => 1
                ),
                array(
                    'key' => 'field_rating',
                    'label' => 'Rating',
                    'name' => 'rating',
                    'type' => 'select',
                    'choices' => array(
                        '5' => '5 Stars',
                        '4' => '4 Stars',
                        '3' => '3 Stars',
                        '2' => '2 Stars',
                        '1' => '1 Star'
                    ),
                    'default_value' => '5'
                ),
                array(
                    'key' => 'field_service_type',
                    'label' => 'Service Type',
                    'name' => 'service_type',
                    'type' => 'text'
                ),
                array(
                    'key' => 'field_featured',
                    'label' => 'Featured Testimonial',
                    'name' => 'featured',
                    'type' => 'true_false'
                )
            ),
            'location' => array(
                array(
                    array(
                        'param' => 'post_type',
                        'operator' => '==',
                        'value' => 'testimonial'
                    )
                )
            )
        ));
        
        // Therapist Profile Fields
        acf_add_local_field_group(array(
            'key' => 'group_therapist_fields',
            'title' => 'Therapist Profile Fields',
            'fields' => array(
                array(
                    'key' => 'field_credentials',
                    'label' => 'Credentials',
                    'name' => 'credentials',
                    'type' => 'text'
                ),
                array(
                    'key' => 'field_specialties',
                    'label' => 'Specialties',
                    'name' => 'specialties',
                    'type' => 'checkbox',
                    'choices' => array(
                        'depression' => 'Depression',
                        'anxiety' => 'Anxiety',
                        'lgbtq' => 'LGBTQ+ Care',
                        'telehealth' => 'Telehealth',
                        'couples' => 'Couples Therapy'
                    )
                ),
                array(
                    'key' => 'field_bio',
                    'label' => 'Professional Bio',
                    'name' => 'bio',
                    'type' => 'textarea'
                )
            ),
            'location' => array(
                array(
                    array(
                        'param' => 'user_form',
                        'operator' => '==',
                        'value' => 'edit'
                    )
                )
            )
        ));
    }
}
add_action('acf/init', 'register_custom_fields');
?>`;

    const blob = new Blob([customPostTypesCode], { type: "text/php" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "wordpress_custom_post_types.php";
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  }, []);

  return (
    <Card className="w-full">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Database className="w-5 h-5" />
          Database Migration Helper
        </CardTitle>
        <p className="text-sm text-gray-600">
          Export your current data structure and content for seamless WordPress import
        </p>
      </CardHeader>
      <CardContent>
        <div className="space-y-6">
          <div className="flex gap-4">
            <Button 
              onClick={generateDatabaseExport}
              disabled={isGenerating}
              className="flex items-center gap-2"
            >
              <Database className="w-4 h-4" />
              {isGenerating ? "Analyzing Data..." : "Generate Database Export"}
            </Button>
            
            <Button 
              onClick={downloadCustomPostTypes}
              variant="outline"
              className="flex items-center gap-2"
            >
              <FileText className="w-4 h-4" />
              Download Custom Post Types
            </Button>
          </div>

          {exportData && (
            <Tabs defaultValue="overview" className="w-full">
              <TabsList className="grid w-full grid-cols-4">
                <TabsTrigger value="overview">Overview</TabsTrigger>
                <TabsTrigger value="content">Content</TabsTrigger>
                <TabsTrigger value="users">Users</TabsTrigger>
                <TabsTrigger value="structure">Structure</TabsTrigger>
              </TabsList>

              <TabsContent value="overview" className="space-y-4">
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  <Card>
                    <CardContent className="p-4 text-center">
                      <FileText className="w-8 h-8 mx-auto mb-2 text-blue-600" />
                      <div className="text-2xl font-bold">{exportData.posts.length}</div>
                      <div className="text-sm text-gray-600">Blog Posts</div>
                    </CardContent>
                  </Card>
                  
                  <Card>
                    <CardContent className="p-4 text-center">
                      <Settings className="w-8 h-8 mx-auto mb-2 text-green-600" />
                      <div className="text-2xl font-bold">{exportData.pages.length}</div>
                      <div className="text-sm text-gray-600">Pages</div>
                    </CardContent>
                  </Card>
                  
                  <Card>
                    <CardContent className="p-4 text-center">
                      <Users className="w-8 h-8 mx-auto mb-2 text-purple-600" />
                      <div className="text-2xl font-bold">{exportData.testimonials.length}</div>
                      <div className="text-sm text-gray-600">Testimonials</div>
                    </CardContent>
                  </Card>
                  
                  <Card>
                    <CardContent className="p-4 text-center">
                      <Database className="w-8 h-8 mx-auto mb-2 text-orange-600" />
                      <div className="text-2xl font-bold">{exportData.customFields.length}</div>
                      <div className="text-sm text-gray-600">Custom Fields</div>
                    </CardContent>
                  </Card>
                </div>
              </TabsContent>

              <TabsContent value="content" className="space-y-4">
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <h3 className="text-lg font-semibold">Content Export</h3>
                    <div className="flex gap-2">
                      <Button 
                        size="sm" 
                        onClick={() => downloadSQLFile("posts", exportData.posts)}
                        className="flex items-center gap-1"
                      >
                        <Download className="w-3 h-3" />
                        Posts SQL
                      </Button>
                      <Button 
                        size="sm" 
                        onClick={() => downloadSQLFile("pages", exportData.pages)}
                        className="flex items-center gap-1"
                      >
                        <Download className="w-3 h-3" />
                        Pages SQL
                      </Button>
                    </div>
                  </div>
                  
                  <div className="space-y-2">
                    {exportData.posts.map((post, index) => (
                      <div key={index} className="p-3 border rounded-lg">
                        <div className="flex items-center justify-between">
                          <div>
                            <div className="font-medium">{post.post_title}</div>
                            <div className="text-sm text-gray-600">
                              Type: {post.post_type} | Status: {post.post_status}
                            </div>
                          </div>
                          <Badge variant="secondary">{post.post_category}</Badge>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </TabsContent>

              <TabsContent value="users" className="space-y-4">
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <h3 className="text-lg font-semibold">User Export</h3>
                    <Button 
                      size="sm" 
                      onClick={() => downloadSQLFile("users", exportData.users)}
                      className="flex items-center gap-1"
                    >
                      <Download className="w-3 h-3" />
                      Users SQL
                    </Button>
                  </div>
                  
                  <div className="space-y-2">
                    {exportData.users.map((user, index) => (
                      <div key={index} className="p-3 border rounded-lg">
                        <div className="flex items-center justify-between">
                          <div>
                            <div className="font-medium">{user.display_name}</div>
                            <div className="text-sm text-gray-600">
                              {user.user_email} | Role: {user.user_role}
                            </div>
                          </div>
                          <Badge variant="outline">{user.meta_fields.credentials}</Badge>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </TabsContent>

              <TabsContent value="structure" className="space-y-4">
                <div className="space-y-4">
                  <h3 className="text-lg font-semibold">Database Structure</h3>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <Card>
                      <CardHeader>
                        <CardTitle className="text-base">Custom Fields</CardTitle>
                      </CardHeader>
                      <CardContent>
                        <div className="space-y-2">
                          {exportData.customFields.map((field, index) => (
                            <div key={index} className="flex justify-between items-center">
                              <span className="text-sm font-medium">{field.field_name}</span>
                              <Badge variant="outline" className="text-xs">{field.field_type}</Badge>
                            </div>
                          ))}
                        </div>
                      </CardContent>
                    </Card>
                    
                    <Card>
                      <CardHeader>
                        <CardTitle className="text-base">Taxonomies</CardTitle>
                      </CardHeader>
                      <CardContent>
                        <div className="space-y-2">
                          {exportData.taxonomies.map((taxonomy, index) => (
                            <div key={index}>
                              <div className="text-sm font-medium">{taxonomy.taxonomy}</div>
                              <div className="text-xs text-gray-600">
                                {taxonomy.terms.join(", ")}
                              </div>
                            </div>
                          ))}
                        </div>
                      </CardContent>
                    </Card>
                  </div>
                </div>
              </TabsContent>
            </Tabs>
          )}
        </div>
      </CardContent>
    </Card>
  );
}

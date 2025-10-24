
import React, { useState, useCallback } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Badge } from '@/components/ui/badge';
import { Server, Download, Code, Database } from 'lucide-react';

export default function APIEndpointMigrator() {
  const [apiEndpoints, setApiEndpoints] = useState<any[]>([]);
  const [wpRestCode, setWpRestCode] = useState<string>('');
  const [isGenerating, setIsGenerating] = useState(false);

  const generateAPIMapping = useCallback(async () => {
    setIsGenerating(true);
    
    const nextJSEndpoints = [
      {
        path: '/api/hello',
        method: 'GET',
        file: 'pages/api/hello.ts',
        description: 'Simple hello world endpoint',
        wpEquivalent: 'wp-json/ahycc/v1/hello'
      },
      {
        path: '/api/testimonials',
        method: 'GET/POST',
        file: 'pages/api/testimonials.ts',
        description: 'Testimonials CRUD operations',
        wpEquivalent: 'wp-json/ahycc/v1/testimonials'
      },
      {
        path: '/api/intake',
        method: 'POST',
        file: 'pages/api/intake.ts',
        description: 'Client intake form submission',
        wpEquivalent: 'wp-json/ahycc/v1/intake'
      },
      {
        path: '/api/simplepractice/availability',
        method: 'GET',
        file: 'pages/api/simplepractice/availability.ts',
        description: 'SimplePractice availability check',
        wpEquivalent: 'wp-json/ahycc/v1/availability'
      },
      {
        path: '/api/validate-sp-url',
        method: 'POST',
        file: 'pages/api/validate-sp-url.ts',
        description: 'Validate SimplePractice URL',
        wpEquivalent: 'wp-json/ahycc/v1/validate-url'
      }
    ];

    setApiEndpoints(nextJSEndpoints);
    generateWPRestCode(nextJSEndpoints);
    setIsGenerating(false);
  }, []);

  const generateWPRestCode = (endpoints: any[]) => {
    const restCode = `<?php
/**
 * Custom REST API endpoints for A Healthier You Counseling
 * Converted from Next.js API routes
 */

class AHYCC_REST_API {
    
    public function __construct() {
        add_action('rest_api_init', array($this, 'register_routes'));
    }
    
    public function register_routes() {
        $namespace = 'ahycc/v1';
        
        // Hello endpoint
        register_rest_route($namespace, '/hello', array(
            'methods' => 'GET',
            'callback' => array($this, 'hello_endpoint'),
            'permission_callback' => '__return_true'
        ));
        
        // Testimonials endpoint
        register_rest_route($namespace, '/testimonials', array(
            array(
                'methods' => 'GET',
                'callback' => array($this, 'get_testimonials'),
                'permission_callback' => '__return_true'
            ),
            array(
                'methods' => 'POST',
                'callback' => array($this, 'create_testimonial'),
                'permission_callback' => array($this, 'check_testimonial_permissions'),
                'args' => array(
                    'name' => array(
                        'required' => true,
                        'type' => 'string',
                        'sanitize_callback' => 'sanitize_text_field'
                    ),
                    'content' => array(
                        'required' => true,
                        'type' => 'string',
                        'sanitize_callback' => 'sanitize_textarea_field'
                    ),
                    'rating' => array(
                        'required' => true,
                        'type' => 'integer',
                        'validate_callback' => array($this, 'validate_rating')
                    )
                )
            )
        ));
        
        // Client intake endpoint
        register_rest_route($namespace, '/intake', array(
            'methods' => 'POST',
            'callback' => array($this, 'submit_intake'),
            'permission_callback' => '__return_true',
            'args' => array(
                'name' => array(
                    'required' => true,
                    'type' => 'string',
                    'sanitize_callback' => 'sanitize_text_field'
                ),
                'email' => array(
                    'required' => true,
                    'type' => 'string',
                    'validate_callback' => array($this, 'validate_email')
                ),
                'phone' => array(
                    'required' => false,
                    'type' => 'string',
                    'sanitize_callback' => 'sanitize_text_field'
                ),
                'concerns' => array(
                    'required' => true,
                    'type' => 'string',
                    'sanitize_callback' => 'sanitize_textarea_field'
                )
            )
        ));
        
        // SimplePractice availability endpoint
        register_rest_route($namespace, '/availability', array(
            'methods' => 'GET',
            'callback' => array($this, 'get_availability'),
            'permission_callback' => '__return_true'
        ));
        
        // URL validation endpoint
        register_rest_route($namespace, '/validate-url', array(
            'methods' => 'POST',
            'callback' => array($this, 'validate_url'),
            'permission_callback' => '__return_true',
            'args' => array(
                'url' => array(
                    'required' => true,
                    'type' => 'string',
                    'validate_callback' => array($this, 'validate_url_format')
                )
            )
        ));
    }
    
    /**
     * Hello endpoint callback
     */
    public function hello_endpoint($request) {
        return new WP_REST_Response(array(
            'message' => 'Hello from A Healthier You Counseling API!',
            'timestamp' => current_time('mysql'),
            'version' => '1.0.0'
        ), 200);
    }
    
    /**
     * Get testimonials
     */
    public function get_testimonials($request) {
        $args = array(
            'post_type' => 'testimonial',
            'post_status' => 'publish',
            'posts_per_page' => -1,
            'meta_query' => array(
                array(
                    'key' => '_approved',
                    'value' => '1',
                    'compare' => '='
                )
            )
        );
        
        $testimonials = get_posts($args);
        $formatted_testimonials = array();
        
        foreach ($testimonials as $testimonial) {
            $formatted_testimonials[] = array(
                'id' => $testimonial->ID,
                'name' => get_post_meta($testimonial->ID, '_client_name', true),
                'content' => $testimonial->post_content,
                'rating' => (int) get_post_meta($testimonial->ID, '_rating', true),
                'date' => $testimonial->post_date
            );
        }
        
        return new WP_REST_Response($formatted_testimonials, 200);
    }
    
    /**
     * Create testimonial
     */
    public function create_testimonial($request) {
        $name = $request->get_param('name');
        $content = $request->get_param('content');
        $rating = $request->get_param('rating');
        
        $post_id = wp_insert_post(array(
            'post_type' => 'testimonial',
            'post_title' => 'Testimonial from ' . $name,
            'post_content' => $content,
            'post_status' => 'pending', // Require approval
            'meta_input' => array(
                '_client_name' => $name,
                '_rating' => $rating,
                '_approved' => '0',
                '_submission_date' => current_time('mysql')
            )
        ));
        
        if (is_wp_error($post_id)) {
            return new WP_REST_Response(array(
                'error' => 'Failed to create testimonial',
                'details' => $post_id->get_error_message()
            ), 500);
        }
        
        // Send notification email
        $this->send_testimonial_notification($post_id);
        
        return new WP_REST_Response(array(
            'message' => 'Testimonial submitted successfully',
            'id' => $post_id,
            'status' => 'pending_approval'
        ), 201);
    }
    
    /**
     * Submit client intake form
     */
    public function submit_intake($request) {
        $name = $request->get_param('name');
        $email = $request->get_param('email');
        $phone = $request->get_param('phone');
        $concerns = $request->get_param('concerns');
        
        // Store in custom table or as post
        global $wpdb;
        
        $table_name = $wpdb->prefix . 'client_intake';
        
        $result = $wpdb->insert(
            $table_name,
            array(
                'name' => $name,
                'email' => $email,
                'phone' => $phone,
                'concerns' => $concerns,
                'submission_date' => current_time('mysql'),
                'status' => 'new'
            ),
            array('%s', '%s', '%s', '%s', '%s', '%s')
        );
        
        if ($result === false) {
            return new WP_REST_Response(array(
                'error' => 'Failed to submit intake form',
                'details' => $wpdb->last_error
            ), 500);
        }
        
        // Send notification email
        $this->send_intake_notification($wpdb->insert_id);
        
        return new WP_REST_Response(array(
            'message' => 'Intake form submitted successfully',
            'id' => $wpdb->insert_id,
            'status' => 'received'
        ), 201);
    }
    
    /**
     * Get SimplePractice availability
     */
    public function get_availability($request) {
        // This would integrate with SimplePractice API
        // For now, return mock data
        
        $availability = array(
            'available_slots' => array(
                array(
                    'date' => date('Y-m-d', strtotime('+1 day')),
                    'time' => '10:00 AM',
                    'duration' => 60
                ),
                array(
                    'date' => date('Y-m-d', strtotime('+1 day')),
                    'time' => '2:00 PM',
                    'duration' => 60
                ),
                array(
                    'date' => date('Y-m-d', strtotime('+2 days')),
                    'time' => '11:00 AM',
                    'duration' => 60
                )
            ),
            'timezone' => 'America/Detroit',
            'last_updated' => current_time('mysql')
        );
        
        return new WP_REST_Response($availability, 200);
    }
    
    /**
     * Validate URL
     */
    public function validate_url($request) {
        $url = $request->get_param('url');
        
        // Validate SimplePractice URL format
        if (strpos($url, 'simplepractice.com') === false) {
            return new WP_REST_Response(array(
                'valid' => false,
                'error' => 'URL must be a SimplePractice URL'
            ), 400);
        }
        
        // Check if URL is accessible
        $response = wp_remote_get($url);
        
        if (is_wp_error($response)) {
            return new WP_REST_Response(array(
                'valid' => false,
                'error' => 'URL is not accessible'
            ), 400);
        }
        
        $status_code = wp_remote_retrieve_response_code($response);
        
        return new WP_REST_Response(array(
            'valid' => $status_code === 200,
            'status_code' => $status_code,
            'url' => $url
        ), 200);
    }
    
    /**
     * Validation callbacks
     */
    public function validate_rating($value) {
        return is_numeric($value) && $value >= 1 && $value <= 5;
    }
    
    public function validate_email($value) {
        return is_email($value);
    }
    
    public function validate_url_format($value) {
        return filter_var($value, FILTER_VALIDATE_URL) !== false;
    }
    
    /**
     * Permission callbacks
     */
    public function check_testimonial_permissions($request) {
        // Allow public testimonial submissions
        return true;
    }
    
    /**
     * Notification helpers
     */
    private function send_testimonial_notification($post_id) {
        $admin_email = get_option('admin_email');
        $subject = 'New Testimonial Submission';
        $message = 'A new testimonial has been submitted and is pending approval.';
        
        wp_mail($admin_email, $subject, $message);
    }
    
    private function send_intake_notification($intake_id) {
        $admin_email = get_option('admin_email');
        $subject = 'New Client Intake Form Submission';
        $message = 'A new client intake form has been submitted.';
        
        wp_mail($admin_email, $subject, $message);
    }
}

// Initialize the REST API
new AHYCC_REST_API();

/**
 * Create custom tables on activation
 */
function ahycc_create_tables() {
    global $wpdb;
    
    $table_name = $wpdb->prefix . 'client_intake';
    
    $charset_collate = $wpdb->get_charset_collate();
    
    $sql = "CREATE TABLE $table_name (
        id mediumint(9) NOT NULL AUTO_INCREMENT,
        name tinytext NOT NULL,
        email varchar(100) NOT NULL,
        phone varchar(20),
        concerns text NOT NULL,
        submission_date datetime DEFAULT CURRENT_TIMESTAMP,
        status varchar(20) DEFAULT 'new',
        PRIMARY KEY (id)
    ) $charset_collate;";
    
    require_once(ABSPATH . 'wp-admin/includes/upgrade.php');
    dbDelta($sql);
}
register_activation_hook(__FILE__, 'ahycc_create_tables');
?>`;

    setWpRestCode(restCode);
  };

  const downloadAPIMapping = useCallback(() => {
    const mappingData = {
      metadata: {
        title: 'Next.js API to WordPress REST API Migration',
        generatedDate: new Date().toISOString(),
        totalEndpoints: apiEndpoints.length
      },
      endpoints: apiEndpoints,
      wpRestCode,
      implementation: {
        steps: [
          'Add REST API code to functions.php or plugin',
          'Create custom database tables if needed',
          'Update frontend API calls to use WordPress endpoints',
          'Test all API functionality',
          'Set up proper authentication if required'
        ],
        notes: [
          'WordPress REST API uses different URL structure',
          'Authentication may need to be updated',
          'Consider using WordPress nonces for security',
          'Database operations should use WordPress functions'
        ]
      }
    };

    const blob = new Blob([JSON.stringify(mappingData, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'wordpress-api-migration.json';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  }, [apiEndpoints, wpRestCode]);

  return (
    <Card className="w-full max-w-6xl mx-auto">
      <CardHeader>
        <CardTitle className="flex items-center space-x-2">
          <Server className="w-6 h-6 text-blue-600" />
          <span>API Endpoint Migrator</span>
        </CardTitle>
      </CardHeader>
      <CardContent>
        <Tabs defaultValue="endpoints" className="w-full">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="endpoints">Endpoints</TabsTrigger>
            <TabsTrigger value="code">Generated Code</TabsTrigger>
            <TabsTrigger value="database">Database</TabsTrigger>
            <TabsTrigger value="testing">Testing</TabsTrigger>
          </TabsList>

          <TabsContent value="endpoints" className="space-y-6">
            <div className="text-center space-y-4">
              <h3 className="text-xl font-semibold">Generate API Mapping</h3>
              <p className="text-gray-600">
                Convert Next.js API routes to WordPress REST API endpoints
              </p>
              <Button 
                onClick={generateAPIMapping}
                disabled={isGenerating}
                className="flex items-center space-x-2"
                size="lg"
              >
                {isGenerating ? (
                  <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                ) : (
                  <Server className="w-4 h-4" />
                )}
                <span>{isGenerating ? 'Generating...' : 'Generate API Mapping'}</span>
              </Button>
            </div>

            {apiEndpoints.length > 0 && (
              <div className="space-y-4">
                <div className="flex justify-between items-center">
                  <h3 className="text-lg font-semibold">API Endpoint Mapping</h3>
                  <Button onClick={downloadAPIMapping} className="flex items-center space-x-2">
                    <Download className="w-4 h-4" />
                    <span>Download Mapping</span>
                  </Button>
                </div>
                
                <div className="space-y-3">
                  {apiEndpoints.map((endpoint, index) => (
                    <Card key={index}>
                      <CardContent className="p-4">
                        <div className="flex items-center justify-between mb-2">
                          <div className="flex items-center space-x-3">
                            <Badge variant="outline">{endpoint.method}</Badge>
                            <code className="text-sm bg-gray-100 px-2 py-1 rounded">{endpoint.path}</code>
                          </div>
                          <Badge variant="secondary">{endpoint.wpEquivalent}</Badge>
                        </div>
                        <p className="text-sm text-gray-600 mb-2">{endpoint.description}</p>
                        <div className="text-xs text-gray-500">
                          <strong>File:</strong> {endpoint.file}
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </div>
            )}
          </TabsContent>

          <TabsContent value="code" className="space-y-6">
            <div className="space-y-4">
              <h3 className="text-lg font-semibold">Generated WordPress REST API Code</h3>
              
              {wpRestCode && (
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center space-x-2">
                      <Code className="w-5 h-5" />
                      <span>functions.php Code</span>
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <pre className="bg-gray-100 p-4 rounded-lg overflow-x-auto text-sm max-h-96">
                      <code>{wpRestCode}</code>
                    </pre>
                  </CardContent>
                </Card>
              )}

              <Card>
                <CardHeader>
                  <CardTitle>Frontend API Call Updates</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div>
                      <h4 className="font-semibold mb-2">Before (Next.js):</h4>
                      <pre className="bg-gray-100 p-3 rounded text-sm">
                        <code>{`fetch('/api/testimonials')
  .then(response => response.json())
  .then(data => console.log(data));`}</code>
                      </pre>
                    </div>
                    <div>
                      <h4 className="font-semibold mb-2">After (WordPress):</h4>
                      <pre className="bg-gray-100 p-3 rounded text-sm">
                        <code>{`fetch('/wp-json/ahycc/v1/testimonials')
  .then(response => response.json())
  .then(data => console.log(data));`}</code>
                      </pre>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="database" className="space-y-6">
            <div className="space-y-4">
              <h3 className="text-lg font-semibold">Database Schema</h3>
              
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <Database className="w-5 h-5" />
                    <span>Custom Tables</span>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div>
                      <h4 className="font-semibold">Client Intake Table</h4>
                      <pre className="bg-gray-100 p-3 rounded text-sm mt-2">
                        <code>{`CREATE TABLE wp_client_intake (
  id mediumint(9) NOT NULL AUTO_INCREMENT,
  name tinytext NOT NULL,
  email varchar(100) NOT NULL,
  phone varchar(20),
  concerns text NOT NULL,
  submission_date datetime DEFAULT CURRENT_TIMESTAMP,
  status varchar(20) DEFAULT 'new',
  PRIMARY KEY (id)
);`}</code>
                      </pre>
                    </div>
                    
                    <div>
                      <h4 className="font-semibold">Testimonials (Custom Post Type)</h4>
                      <ul className="text-sm space-y-1 mt-2">
                        <li>• Uses WordPress posts table</li>
                        <li>• Custom meta fields for rating and approval status</li>
                        <li>• Built-in WordPress admin interface</li>
                        <li>• Automatic revision tracking</li>
                      </ul>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Data Migration</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3 text-sm">
                    <div>
                      <strong>Supabase to WordPress:</strong>
                      <p className="text-gray-600">Export data from Supabase and import using WordPress functions</p>
                    </div>
                    <div>
                      <strong>Testimonials:</strong>
                      <p className="text-gray-600">Convert to WordPress custom post type with meta fields</p>
                    </div>
                    <div>
                      <strong>User Data:</strong>
                      <p className="text-gray-600">Migrate to WordPress users table or custom tables as needed</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="testing" className="space-y-6">
            <div className="space-y-6">
              <h3 className="text-lg font-semibold">API Testing Guide</h3>
              
              <Card>
                <CardHeader>
                  <CardTitle>Testing Endpoints</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div>
                      <h4 className="font-semibold">Using cURL</h4>
                      <pre className="bg-gray-100 p-3 rounded text-sm mt-2">
                        <code>{`# Test GET endpoint
curl -X GET "https://yoursite.com/wp-json/ahycc/v1/hello"

# Test POST endpoint
curl -X POST "https://yoursite.com/wp-json/ahycc/v1/testimonials" \\
  -H "Content-Type: application/json" \\
  -d '{"name":"John Doe","content":"Great service!","rating":5}'`}</code>
                      </pre>
                    </div>
                    
                    <div>
                      <h4 className="font-semibold">Using JavaScript</h4>
                      <pre className="bg-gray-100 p-3 rounded text-sm mt-2">
                        <code>{`// Test API endpoint
fetch('/wp-json/ahycc/v1/testimonials', {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
    'X-WP-Nonce': wpApiSettings.nonce // For authenticated requests
  },
  body: JSON.stringify({
    name: 'Test User',
    content: 'Test testimonial',
    rating: 5
  })
})
.then(response => response.json())
.then(data => console.log(data));`}</code>
                      </pre>
                    </div>
                  </div>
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
                      <span>All endpoints return correct HTTP status codes</span>
                    </label>
                    <label className="flex items-center space-x-2">
                      <input type="checkbox" className="rounded" />
                      <span>Data validation works properly</span>
                    </label>
                    <label className="flex items-center space-x-2">
                      <input type="checkbox" className="rounded" />
                      <span>Error handling returns meaningful messages</span>
                    </label>
                    <label className="flex items-center space-x-2">
                      <input type="checkbox" className="rounded" />
                      <span>Database operations complete successfully</span>
                    </label>
                    <label className="flex items-center space-x-2">
                      <input type="checkbox" className="rounded" />
                      <span>Email notifications are sent</span>
                    </label>
                    <label className="flex items-center space-x-2">
                      <input type="checkbox" className="rounded" />
                      <span>Authentication works for protected endpoints</span>
                    </label>
                    <label className="flex items-center space-x-2">
                      <input type="checkbox" className="rounded" />
                      <span>CORS headers are set correctly</span>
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

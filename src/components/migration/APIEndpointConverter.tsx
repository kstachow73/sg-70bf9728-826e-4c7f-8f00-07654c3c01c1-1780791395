
import React, { useState, useCallback } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';

interface APIConversion {
  restApi: string;
  ajaxHandlers: string;
  endpoints: string[];
  security: string;
}

export default function APIEndpointConverter() {
  const [nextjsApi, setNextjsApi] = useState('');
  const [conversionResult, setConversionResult] = useState<APIConversion | null>(null);

  const convertAPIEndpoints = useCallback((apiCode: string): APIConversion => {
    // Parse Next.js API routes
    const handlerMatches = apiCode.match(/export\s+(?:default\s+)?(?:async\s+)?function\s+(\w+)/g) || [];
    const methodMatches = apiCode.match(/req\.method\s*===\s*['"`](\w+)['"`]/g) || [];
    const routeMatches = apiCode.match(/\/api\/([^'"`\s]+)/g) || [];

    const methods = methodMatches.map(m => m.match(/['"`](\w+)['"`]/)?.[1] || 'GET');
    const routes = routeMatches.map(r => r.replace('/api/', ''));

    // Generate WordPress REST API
    const restApi = `<?php
// WordPress REST API Endpoints
// Add to functions.php

// Register custom REST API routes
function register_custom_api_routes() {
    register_rest_route('custom/v1', '/endpoint', array(
        'methods' => 'GET',
        'callback' => 'handle_get_endpoint',
        'permission_callback' => '__return_true'
    ));
    
    register_rest_route('custom/v1', '/endpoint', array(
        'methods' => 'POST',
        'callback' => 'handle_post_endpoint',
        'permission_callback' => function() {
            return current_user_can('edit_posts');
        }
    ));
    
    register_rest_route('custom/v1', '/endpoint/(?P<id>\\d+)', array(
        'methods' => 'GET',
        'callback' => 'handle_get_endpoint_by_id',
        'permission_callback' => '__return_true'
    ));
    
    register_rest_route('custom/v1', '/endpoint/(?P<id>\\d+)', array(
        'methods' => 'PUT',
        'callback' => 'handle_update_endpoint',
        'permission_callback' => function() {
            return current_user_can('edit_posts');
        }
    ));
    
    register_rest_route('custom/v1', '/endpoint/(?P<id>\\d+)', array(
        'methods' => 'DELETE',
        'callback' => 'handle_delete_endpoint',
        'permission_callback' => function() {
            return current_user_can('delete_posts');
        }
    ));
}
add_action('rest_api_init', 'register_custom_api_routes');

// API Handler Functions
function handle_get_endpoint($request) {
    $params = $request->get_params();
    
    // Validate parameters
    $validated_params = validate_api_params($params, array(
        'page' => 'integer',
        'per_page' => 'integer',
        'search' => 'string'
    ));
    
    if (is_wp_error($validated_params)) {
        return $validated_params;
    }
    
    // Your logic here
    $data = array(
        'success' => true,
        'data' => array(),
        'pagination' => array(
            'page' => $validated_params['page'] ?? 1,
            'per_page' => $validated_params['per_page'] ?? 10,
            'total' => 0
        )
    );
    
    return rest_ensure_response($data);
}

function handle_post_endpoint($request) {
    $params = $request->get_json_params();
    
    // Validate required fields
    $required_fields = array('name', 'email');
    foreach ($required_fields as $field) {
        if (empty($params[$field])) {
            return new WP_Error(
                'missing_field',
                sprintf('Missing required field: %s', $field),
                array('status' => 400)
            );
        }
    }
    
    // Sanitize data
    $sanitized_data = array(
        'name' => sanitize_text_field($params['name']),
        'email' => sanitize_email($params['email']),
        'message' => sanitize_textarea_field($params['message'] ?? '')
    );
    
    // Process the data
    $result = process_form_submission($sanitized_data);
    
    if (is_wp_error($result)) {
        return $result;
    }
    
    return rest_ensure_response(array(
        'success' => true,
        'message' => 'Data processed successfully',
        'id' => $result
    ));
}

function handle_get_endpoint_by_id($request) {
    $id = $request['id'];
    
    if (!is_numeric($id)) {
        return new WP_Error(
            'invalid_id',
            'Invalid ID provided',
            array('status' => 400)
        );
    }
    
    // Get data by ID
    $data = get_data_by_id($id);
    
    if (!$data) {
        return new WP_Error(
            'not_found',
            'Resource not found',
            array('status' => 404)
        );
    }
    
    return rest_ensure_response($data);
}

function handle_update_endpoint($request) {
    $id = $request['id'];
    $params = $request->get_json_params();
    
    if (!is_numeric($id)) {
        return new WP_Error(
            'invalid_id',
            'Invalid ID provided',
            array('status' => 400)
        );
    }
    
    // Update logic here
    $result = update_data_by_id($id, $params);
    
    if (is_wp_error($result)) {
        return $result;
    }
    
    return rest_ensure_response(array(
        'success' => true,
        'message' => 'Resource updated successfully'
    ));
}

function handle_delete_endpoint($request) {
    $id = $request['id'];
    
    if (!is_numeric($id)) {
        return new WP_Error(
            'invalid_id',
            'Invalid ID provided',
            array('status' => 400)
        );
    }
    
    // Delete logic here
    $result = delete_data_by_id($id);
    
    if (is_wp_error($result)) {
        return $result;
    }
    
    return rest_ensure_response(array(
        'success' => true,
        'message' => 'Resource deleted successfully'
    ));
}

// Utility functions
function validate_api_params($params, $schema) {
    $validated = array();
    
    foreach ($schema as $key => $type) {
        if (isset($params[$key])) {
            switch ($type) {
                case 'integer':
                    $validated[$key] = intval($params[$key]);
                    break;
                case 'string':
                    $validated[$key] = sanitize_text_field($params[$key]);
                    break;
                case 'email':
                    $email = sanitize_email($params[$key]);
                    if (!is_email($email)) {
                        return new WP_Error(
                            'invalid_email',
                            'Invalid email format',
                            array('status' => 400)
                        );
                    }
                    $validated[$key] = $email;
                    break;
            }
        }
    }
    
    return $validated;
}

function process_form_submission($data) {
    // Your form processing logic here
    // Return ID on success, WP_Error on failure
    return wp_insert_post(array(
        'post_type' => 'custom_submission',
        'post_status' => 'publish',
        'post_title' => $data['name'],
        'meta_input' => $data
    ));
}

function get_data_by_id($id) {
    // Your data retrieval logic here
    return get_post($id);
}

function update_data_by_id($id, $data) {
    // Your update logic here
    return wp_update_post(array(
        'ID' => $id,
        'meta_input' => $data
    ));
}

function delete_data_by_id($id) {
    // Your delete logic here
    return wp_delete_post($id, true);
}
?>`;

    // Generate AJAX handlers
    const ajaxHandlers = `<?php
// WordPress AJAX Handlers
// Add to functions.php

// Handle AJAX requests for logged-in users
add_action('wp_ajax_custom_action', 'handle_custom_ajax');
// Handle AJAX requests for non-logged-in users
add_action('wp_ajax_nopriv_custom_action', 'handle_custom_ajax');

function handle_custom_ajax() {
    // Verify nonce for security
    if (!wp_verify_nonce($_POST['nonce'], 'custom_ajax_nonce')) {
        wp_die('Security check failed');
    }
    
    // Get and sanitize data
    $action_type = sanitize_text_field($_POST['action_type'] ?? '');
    $data = array_map('sanitize_text_field', $_POST['data'] ?? array());
    
    switch ($action_type) {
        case 'get_posts':
            $posts = get_posts(array(
                'numberposts' => intval($data['count'] ?? 10),
                'post_type' => sanitize_text_field($data['post_type'] ?? 'post')
            ));
            
            wp_send_json_success(array(
                'posts' => array_map(function($post) {
                    return array(
                        'id' => $post->ID,
                        'title' => $post->post_title,
                        'excerpt' => wp_trim_words($post->post_content, 20),
                        'permalink' => get_permalink($post->ID)
                    );
                }, $posts)
            ));
            break;
            
        case 'submit_form':
            // Process form submission
            $result = process_ajax_form($data);
            
            if (is_wp_error($result)) {
                wp_send_json_error($result->get_error_message());
            } else {
                wp_send_json_success('Form submitted successfully');
            }
            break;
            
        case 'load_more':
            // Load more content
            $page = intval($data['page'] ?? 1);
            $posts_per_page = intval($data['posts_per_page'] ?? 6);
            
            $query = new WP_Query(array(
                'post_type' => 'post',
                'posts_per_page' => $posts_per_page,
                'paged' => $page
            ));
            
            if ($query->have_posts()) {
                ob_start();
                while ($query->have_posts()) {
                    $query->the_post();
                    // Your post template here
                    echo '<div class="post-item">';
                    echo '<h3>' . get_the_title() . '</h3>';
                    echo '<p>' . get_the_excerpt() . '</p>';
                    echo '</div>';
                }
                $html = ob_get_clean();
                wp_reset_postdata();
                
                wp_send_json_success(array(
                    'html' => $html,
                    'has_more' => $query->max_num_pages > $page
                ));
            } else {
                wp_send_json_success(array(
                    'html' => '',
                    'has_more' => false
                ));
            }
            break;
            
        default:
            wp_send_json_error('Invalid action type');
    }
}

function process_ajax_form($data) {
    // Validate required fields
    if (empty($data['name']) || empty($data['email'])) {
        return new WP_Error('missing_fields', 'Name and email are required');
    }
    
    // Validate email
    if (!is_email($data['email'])) {
        return new WP_Error('invalid_email', 'Please enter a valid email address');
    }
    
    // Process the form (save to database, send email, etc.)
    $post_id = wp_insert_post(array(
        'post_type' => 'contact_submission',
        'post_status' => 'publish',
        'post_title' => sanitize_text_field($data['name']),
        'meta_input' => array(
            'email' => sanitize_email($data['email']),
            'message' => sanitize_textarea_field($data['message'] ?? ''),
            'submitted_at' => current_time('mysql')
        )
    ));
    
    if (is_wp_error($post_id)) {
        return $post_id;
    }
    
    // Send notification email
    wp_mail(
        get_option('admin_email'),
        'New Contact Form Submission',
        sprintf(
            "Name: %s\\nEmail: %s\\nMessage: %s",
            $data['name'],
            $data['email'],
            $data['message'] ?? ''
        )
    );
    
    return $post_id;
}

// Enqueue AJAX script
function enqueue_ajax_script() {
    wp_enqueue_script('custom-ajax', get_template_directory_uri() . '/js/ajax.js', array('jquery'), '1.0', true);
    
    // Localize script with AJAX URL and nonce
    wp_localize_script('custom-ajax', 'ajax_object', array(
        'ajax_url' => admin_url('admin-ajax.php'),
        'nonce' => wp_create_nonce('custom_ajax_nonce')
    ));
}
add_action('wp_enqueue_scripts', 'enqueue_ajax_script');
?>`;

    // Generate endpoint list
    const endpoints = [
      '/wp-json/custom/v1/endpoint',
      '/wp-json/custom/v1/endpoint/{id}',
      '/wp-admin/admin-ajax.php?action=custom_action'
    ];

    // Generate security recommendations
    const security = `<?php
// API Security Best Practices
// Add to functions.php

// Rate limiting for API endpoints
function api_rate_limiting($request) {
    $ip = $_SERVER['REMOTE_ADDR'];
    $transient_key = 'api_rate_limit_' . md5($ip);
    $requests = get_transient($transient_key);
    
    if ($requests === false) {
        set_transient($transient_key, 1, MINUTE_IN_SECONDS);
    } else {
        if ($requests >= 60) { // 60 requests per minute
            return new WP_Error(
                'rate_limit_exceeded',
                'Rate limit exceeded. Please try again later.',
                array('status' => 429)
            );
        }
        set_transient($transient_key, $requests + 1, MINUTE_IN_SECONDS);
    }
    
    return true;
}

// Add rate limiting to REST API
add_filter('rest_pre_dispatch', function($result, $server, $request) {
    if (strpos($request->get_route(), '/custom/') !== false) {
        $rate_limit_check = api_rate_limiting($request);
        if (is_wp_error($rate_limit_check)) {
            return $rate_limit_check;
        }
    }
    return $result;
}, 10, 3);

// API Key authentication
function validate_api_key($request) {
    $api_key = $request->get_header('X-API-Key');
    
    if (empty($api_key)) {
        return new WP_Error(
            'missing_api_key',
            'API key is required',
            array('status' => 401)
        );
    }
    
    $valid_keys = get_option('custom_api_keys', array());
    
    if (!in_array($api_key, $valid_keys)) {
        return new WP_Error(
            'invalid_api_key',
            'Invalid API key',
            array('status' => 401)
        );
    }
    
    return true;
}

// Input validation and sanitization
function validate_and_sanitize_input($data, $rules) {
    $sanitized = array();
    $errors = array();
    
    foreach ($rules as $field => $rule) {
        $value = $data[$field] ?? null;
        
        // Check required fields
        if ($rule['required'] && empty($value)) {
            $errors[] = sprintf('%s is required', $field);
            continue;
        }
        
        // Skip validation if field is not required and empty
        if (!$rule['required'] && empty($value)) {
            continue;
        }
        
        // Validate and sanitize based on type
        switch ($rule['type']) {
            case 'email':
                $sanitized[$field] = sanitize_email($value);
                if (!is_email($sanitized[$field])) {
                    $errors[] = sprintf('%s must be a valid email', $field);
                }
                break;
                
            case 'url':
                $sanitized[$field] = esc_url_raw($value);
                if (!filter_var($sanitized[$field], FILTER_VALIDATE_URL)) {
                    $errors[] = sprintf('%s must be a valid URL', $field);
                }
                break;
                
            case 'integer':
                $sanitized[$field] = intval($value);
                if (isset($rule['min']) && $sanitized[$field] < $rule['min']) {
                    $errors[] = sprintf('%s must be at least %d', $field, $rule['min']);
                }
                if (isset($rule['max']) && $sanitized[$field] > $rule['max']) {
                    $errors[] = sprintf('%s must be no more than %d', $field, $rule['max']);
                }
                break;
                
            case 'string':
                $sanitized[$field] = sanitize_text_field($value);
                if (isset($rule['max_length']) && strlen($sanitized[$field]) > $rule['max_length']) {
                    $errors[] = sprintf('%s must be no more than %d characters', $field, $rule['max_length']);
                }
                break;
                
            case 'textarea':
                $sanitized[$field] = sanitize_textarea_field($value);
                break;
        }
    }
    
    if (!empty($errors)) {
        return new WP_Error('validation_failed', implode(', ', $errors));
    }
    
    return $sanitized;
}

// CORS headers for API endpoints
function add_cors_headers() {
    header('Access-Control-Allow-Origin: *');
    header('Access-Control-Allow-Methods: GET, POST, PUT, DELETE, OPTIONS');
    header('Access-Control-Allow-Headers: Content-Type, Authorization, X-API-Key');
    
    if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
        exit(0);
    }
}
add_action('rest_api_init', 'add_cors_headers');

// Log API requests for monitoring
function log_api_request($request) {
    if (defined('WP_DEBUG') && WP_DEBUG) {
        error_log(sprintf(
            'API Request: %s %s from %s',
            $_SERVER['REQUEST_METHOD'],
            $request->get_route(),
            $_SERVER['REMOTE_ADDR']
        ));
    }
}
add_action('rest_api_init', function() {
    add_filter('rest_pre_dispatch', function($result, $server, $request) {
        log_api_request($request);
        return $result;
    }, 10, 3);
});
?>`;

    return {
      restApi,
      ajaxHandlers,
      endpoints,
      security
    };
  }, []);

  const handleConvert = useCallback(() => {
    if (!nextjsApi.trim()) return;
    const result = convertAPIEndpoints(nextjsApi);
    setConversionResult(result);
  }, [nextjsApi, convertAPIEndpoints]);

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

  const exampleApiCode = `// Example Next.js API route
export default async function handler(req, res) {
  if (req.method === 'GET') {
    const { page = 1, limit = 10 } = req.query;
    
    try {
      const data = await fetchData({ page, limit });
      res.status(200).json({ success: true, data });
    } catch (error) {
      res.status(500).json({ success: false, error: error.message });
    }
  } else if (req.method === 'POST') {
    const { name, email, message } = req.body;
    
    if (!name || !email) {
      return res.status(400).json({ 
        success: false, 
        error: 'Name and email are required' 
      });
    }
    
    try {
      const result = await saveData({ name, email, message });
      res.status(201).json({ success: true, id: result.id });
    } catch (error) {
      res.status(500).json({ success: false, error: error.message });
    }
  } else {
    res.setHeader('Allow', ['GET', 'POST']);
    res.status(405).end(\`Method \${req.method} Not Allowed\`);
  }
}`;

  return (
    <Card className="w-full max-w-6xl mx-auto">
      <CardHeader>
        <CardTitle className="flex items-center space-x-2">
          <span>🔌</span>
          <span>API Endpoint Converter</span>
        </CardTitle>
        <p className="text-gray-600">
          Convert Next.js API routes to WordPress REST API and AJAX handlers
        </p>
      </CardHeader>
      <CardContent className="space-y-6">
        <div>
          <label className="block text-sm font-medium mb-2">
            Next.js API Route Code
          </label>
          <Textarea
            value={nextjsApi}
            onChange={(e) => setNextjsApi(e.target.value)}
            placeholder="Paste your Next.js API route code here..."
            className="h-64 font-mono text-sm"
          />
          <Button
            variant="outline"
            size="sm"
            onClick={() => setNextjsApi(exampleApiCode)}
            className="mt-2"
          >
            Use Example API Code
          </Button>
        </div>

        <div className="flex space-x-2">
          <Button onClick={handleConvert} disabled={!nextjsApi.trim()}>
            Convert API Endpoints
          </Button>
          <Button variant="outline" onClick={() => {
            setNextjsApi('');
            setConversionResult(null);
          }}>
            Clear
          </Button>
        </div>

        {conversionResult && (
          <div className="border-t pt-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold">Conversion Results</h3>
              <div className="flex space-x-2">
                <Button
                  size="sm"
                  onClick={() => downloadFile(conversionResult.restApi, 'rest-api.php')}
                >
                  Download REST API
                </Button>
                <Button
                  size="sm"
                  onClick={() => downloadFile(conversionResult.ajaxHandlers, 'ajax-handlers.php')}
                >
                  Download AJAX
                </Button>
                <Button
                  size="sm"
                  onClick={() => downloadFile(conversionResult.security, 'api-security.php')}
                >
                  Download Security
                </Button>
              </div>
            </div>

            <Tabs defaultValue="rest" className="w-full">
              <TabsList className="grid w-full grid-cols-4">
                <TabsTrigger value="rest">REST API</TabsTrigger>
                <TabsTrigger value="ajax">AJAX Handlers</TabsTrigger>
                <TabsTrigger value="endpoints">Endpoints</TabsTrigger>
                <TabsTrigger value="security">Security</TabsTrigger>
              </TabsList>
              
              <TabsContent value="rest">
                <div className="bg-gray-50 p-4 rounded border">
                  <pre className="text-sm overflow-x-auto">
                    <code>{conversionResult.restApi}</code>
                  </pre>
                </div>
              </TabsContent>
              
              <TabsContent value="ajax">
                <div className="bg-gray-50 p-4 rounded border">
                  <pre className="text-sm overflow-x-auto">
                    <code>{conversionResult.ajaxHandlers}</code>
                  </pre>
                </div>
              </TabsContent>
              
              <TabsContent value="endpoints">
                <div className="space-y-4">
                  <h4 className="font-medium">Available Endpoints:</h4>
                  <div className="space-y-2">
                    {conversionResult.endpoints.map(endpoint => (
                      <Badge key={endpoint} variant="outline" className="block w-fit">
                        {endpoint}
                      </Badge>
                    ))}
                  </div>
                  
                  <div className="bg-green-50 p-4 rounded border border-green-200">
                    <h4 className="font-medium text-green-900 mb-2">Usage Examples:</h4>
                    <div className="text-sm text-green-800 space-y-2">
                      <div>
                        <strong>GET Request:</strong>
                        <code className="block bg-white p-2 rounded mt-1">
                          fetch('/wp-json/custom/v1/endpoint?page=1&per_page=10')
                        </code>
                      </div>
                      <div>
                        <strong>POST Request:</strong>
                        <code className="block bg-white p-2 rounded mt-1">
                          fetch('/wp-json/custom/v1/endpoint', {`{`}<br/>
                          &nbsp;&nbsp;method: 'POST',<br/>
                          &nbsp;&nbsp;headers: {`{'Content-Type': 'application/json'}`},<br/>
                          &nbsp;&nbsp;body: JSON.stringify({`{name: 'John', email: 'john@example.com'}`})<br/>
                          {`}`})
                        </code>
                      </div>
                    </div>
                  </div>
                </div>
              </TabsContent>
              
              <TabsContent value="security">
                <div className="bg-gray-50 p-4 rounded border">
                  <pre className="text-sm overflow-x-auto">
                    <code>{conversionResult.security}</code>
                  </pre>
                </div>
              </TabsContent>
            </Tabs>

            <div className="mt-6 bg-blue-50 p-4 rounded border border-blue-200">
              <h4 className="font-medium text-blue-900 mb-2">Implementation Steps:</h4>
              <ol className="text-sm text-blue-800 space-y-1 list-decimal list-inside">
                <li>Add the REST API code to your theme's functions.php file</li>
                <li>Create the AJAX handlers for frontend interactions</li>
                <li>Implement security measures and rate limiting</li>
                <li>Test all endpoints with proper authentication</li>
                <li>Update frontend code to use new WordPress endpoints</li>
                <li>Monitor API usage and performance</li>
              </ol>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
}


import React, { useState, useCallback } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';

interface DatabaseConversion {
  sql: string;
  php: string;
  customFields: string;
  restApi: string;
}

export default function SupabaseToWordPressConverter() {
  const [supabaseSchema, setSupabaseSchema] = useState('');
  const [conversionResult, setConversionResult] = useState<DatabaseConversion | null>(null);

  const convertSupabaseToWordPress = useCallback((schema: string): DatabaseConversion => {
    // Parse Supabase schema (simplified)
    const tables = schema.split('CREATE TABLE').filter(Boolean);
    
    const conversions = tables.map(table => {
      const tableMatch = table.match(/(\w+)\s*\(/);
      const tableName = tableMatch?.[1] || 'custom_table';
      
      // Extract columns
      const columnMatches = table.match(/(\w+)\s+(\w+)(?:\([^)]+\))?(?:\s+[^,\n]+)?/g) || [];
      const columns = columnMatches.map(col => {
        const [, name, type] = col.match(/(\w+)\s+(\w+)/) || [];
        return { name, type };
      }).filter(col => col.name && col.type);

      return { tableName, columns };
    });

    // Generate WordPress SQL
    const sql = `-- WordPress Database Migration from Supabase
-- Run these queries in phpMyAdmin or WordPress CLI

${conversions.map(({ tableName, columns }) => {
  const wpTableName = `wp_${tableName}`;
  const columnDefs = columns.map(col => {
    let wpType = 'TEXT';
    switch (col.type.toLowerCase()) {
      case 'uuid':
      case 'varchar':
        wpType = 'VARCHAR(255)';
        break;
      case 'text':
        wpType = 'LONGTEXT';
        break;
      case 'integer':
      case 'int':
        wpType = 'INT(11)';
        break;
      case 'boolean':
        wpType = 'TINYINT(1)';
        break;
      case 'timestamp':
        wpType = 'DATETIME';
        break;
      case 'json':
        wpType = 'LONGTEXT';
        break;
    }
    return `  ${col.name} ${wpType}${col.name === 'id' ? ' AUTO_INCREMENT PRIMARY KEY' : ''}`;
  }).join(',\n');

  return `CREATE TABLE ${wpTableName} (
${columnDefs},
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  updated_at DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;`;
}).join('\n\n')}`;

    // Generate PHP functions
    const php = `<?php
// Add to functions.php

${conversions.map(({ tableName, columns }) => {
  const functionName = `get_${tableName}`;
  const insertFunction = `insert_${tableName}`;
  const updateFunction = `update_${tableName}`;
  const deleteFunction = `delete_${tableName}`;

  return `// ${tableName} functions
function ${functionName}($id = null) {
    global $wpdb;
    $table_name = $wpdb->prefix . '${tableName}';
    
    if ($id) {
        return $wpdb->get_row($wpdb->prepare("SELECT * FROM $table_name WHERE id = %d", $id));
    }
    
    return $wpdb->get_results("SELECT * FROM $table_name ORDER BY created_at DESC");
}

function ${insertFunction}($data) {
    global $wpdb;
    $table_name = $wpdb->prefix . '${tableName}';
    
    $defaults = array(
${columns.filter(col => col.name !== 'id').map(col => 
  `        '${col.name}' => ''`
).join(',\n')}
    );
    
    $data = wp_parse_args($data, $defaults);
    
    $result = $wpdb->insert(
        $table_name,
        $data,
        array(
${columns.filter(col => col.name !== 'id').map(col => {
  let format = '%s';
  if (col.type.toLowerCase().includes('int')) format = '%d';
  return `            '${col.name}' => '${format}'`;
}).join(',\n')}
        )
    );
    
    if ($result === false) {
        return new WP_Error('db_insert_error', 'Could not insert ${tableName}', $wpdb->last_error);
    }
    
    return $wpdb->insert_id;
}

function ${updateFunction}($id, $data) {
    global $wpdb;
    $table_name = $wpdb->prefix . '${tableName}';
    
    $result = $wpdb->update(
        $table_name,
        $data,
        array('id' => $id),
        array(
${columns.filter(col => col.name !== 'id').map(col => {
  let format = '%s';
  if (col.type.toLowerCase().includes('int')) format = '%d';
  return `            '${col.name}' => '${format}'`;
}).join(',\n')}
        ),
        array('%d')
    );
    
    if ($result === false) {
        return new WP_Error('db_update_error', 'Could not update ${tableName}', $wpdb->last_error);
    }
    
    return $result;
}

function ${deleteFunction}($id) {
    global $wpdb;
    $table_name = $wpdb->prefix . '${tableName}';
    
    $result = $wpdb->delete(
        $table_name,
        array('id' => $id),
        array('%d')
    );
    
    if ($result === false) {
        return new WP_Error('db_delete_error', 'Could not delete ${tableName}', $wpdb->last_error);
    }
    
    return $result;
}`;
}).join('\n\n')}

// Create tables on theme activation
function create_custom_tables() {
    global $wpdb;
    
    require_once(ABSPATH . 'wp-admin/includes/upgrade.php');
    
${conversions.map(({ tableName, columns }) => {
  const wpTableName = `$wpdb->prefix . '${tableName}'`;
  const columnDefs = columns.map(col => {
    let wpType = 'TEXT';
    switch (col.type.toLowerCase()) {
      case 'uuid':
      case 'varchar':
        wpType = 'VARCHAR(255)';
        break;
      case 'text':
        wpType = 'LONGTEXT';
        break;
      case 'integer':
      case 'int':
        wpType = 'INT(11)';
        break;
      case 'boolean':
        wpType = 'TINYINT(1)';
        break;
      case 'timestamp':
        wpType = 'DATETIME';
        break;
      case 'json':
        wpType = 'LONGTEXT';
        break;
    }
    return `        ${col.name} ${wpType}${col.name === 'id' ? ' AUTO_INCREMENT' : ''}`;
  }).join(',\n');

  return `    $table_name = ${wpTableName};
    $charset_collate = $wpdb->get_charset_collate();
    
    $sql = "CREATE TABLE $table_name (
${columnDefs},
        created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
        updated_at DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
        PRIMARY KEY (id)
    ) $charset_collate;";
    
    dbDelta($sql);`;
}).join('\n\n')}
}
add_action('after_switch_theme', 'create_custom_tables');
?>`;

    // Generate Custom Fields integration
    const customFields = `<?php
// Custom Fields Integration for ${conversions.map(c => c.tableName).join(', ')}

${conversions.map(({ tableName, columns }) => {
  return `// Add ${tableName} meta boxes
function add_${tableName}_meta_boxes() {
    add_meta_box(
        '${tableName}_details',
        '${tableName.charAt(0).toUpperCase() + tableName.slice(1)} Details',
        '${tableName}_meta_box_callback',
        'post',
        'normal',
        'high'
    );
}
add_action('add_meta_boxes', 'add_${tableName}_meta_boxes');

function ${tableName}_meta_box_callback($post) {
    wp_nonce_field('${tableName}_meta_box', '${tableName}_meta_box_nonce');
    
    // Get existing values
${columns.filter(col => col.name !== 'id').map(col => 
  `    $${col.name} = get_post_meta($post->ID, '_${tableName}_${col.name}', true);`
).join('\n')}
    
    ?>
    <table class="form-table">
${columns.filter(col => col.name !== 'id').map(col => {
  const inputType = col.type.toLowerCase().includes('text') ? 'textarea' : 'input';
  return `        <tr>
            <th scope="row">
                <label for="${tableName}_${col.name}">${col.name.charAt(0).toUpperCase() + col.name.slice(1)}</label>
            </th>
            <td>
                ${inputType === 'textarea' 
                  ? `<textarea id="${tableName}_${col.name}" name="${tableName}_${col.name}" rows="4" cols="50"><?php echo esc_textarea($${col.name}); ?></textarea>`
                  : `<input type="text" id="${tableName}_${col.name}" name="${tableName}_${col.name}" value="<?php echo esc_attr($${col.name}); ?>" size="50" />`
                }
            </td>
        </tr>`;
}).join('\n')}
    </table>
    <?php
}

function save_${tableName}_meta_box($post_id) {
    if (!isset($_POST['${tableName}_meta_box_nonce'])) {
        return;
    }
    
    if (!wp_verify_nonce($_POST['${tableName}_meta_box_nonce'], '${tableName}_meta_box')) {
        return;
    }
    
    if (defined('DOING_AUTOSAVE') && DOING_AUTOSAVE) {
        return;
    }
    
    if (!current_user_can('edit_post', $post_id)) {
        return;
    }
    
${columns.filter(col => col.name !== 'id').map(col => 
  `    if (isset($_POST['${tableName}_${col.name}'])) {
        update_post_meta($post_id, '_${tableName}_${col.name}', sanitize_text_field($_POST['${tableName}_${col.name}']));
    }`
).join('\n')}
}
add_action('save_post', 'save_${tableName}_meta_box');`;
}).join('\n\n')}
?>`;

    // Generate REST API endpoints
    const restApi = `<?php
// REST API Endpoints for ${conversions.map(c => c.tableName).join(', ')}

${conversions.map(({ tableName, columns }) => {
  return `// Register ${tableName} REST routes
function register_${tableName}_rest_routes() {
    register_rest_route('custom/v1', '/${tableName}', array(
        'methods' => 'GET',
        'callback' => 'get_${tableName}_rest',
        'permission_callback' => '__return_true'
    ));
    
    register_rest_route('custom/v1', '/${tableName}/(?P<id>\\d+)', array(
        'methods' => 'GET',
        'callback' => 'get_${tableName}_by_id_rest',
        'permission_callback' => '__return_true'
    ));
    
    register_rest_route('custom/v1', '/${tableName}', array(
        'methods' => 'POST',
        'callback' => 'create_${tableName}_rest',
        'permission_callback' => function() {
            return current_user_can('edit_posts');
        }
    ));
    
    register_rest_route('custom/v1', '/${tableName}/(?P<id>\\d+)', array(
        'methods' => 'PUT',
        'callback' => 'update_${tableName}_rest',
        'permission_callback' => function() {
            return current_user_can('edit_posts');
        }
    ));
    
    register_rest_route('custom/v1', '/${tableName}/(?P<id>\\d+)', array(
        'methods' => 'DELETE',
        'callback' => 'delete_${tableName}_rest',
        'permission_callback' => function() {
            return current_user_can('delete_posts');
        }
    ));
}
add_action('rest_api_init', 'register_${tableName}_rest_routes');

function get_${tableName}_rest($request) {
    $items = get_${tableName}();
    return rest_ensure_response($items);
}

function get_${tableName}_by_id_rest($request) {
    $id = $request['id'];
    $item = get_${tableName}($id);
    
    if (!$item) {
        return new WP_Error('not_found', '${tableName} not found', array('status' => 404));
    }
    
    return rest_ensure_response($item);
}

function create_${tableName}_rest($request) {
    $data = array(
${columns.filter(col => col.name !== 'id').map(col => 
  `        '${col.name}' => $request->get_param('${col.name}')`
).join(',\n')}
    );
    
    $result = insert_${tableName}($data);
    
    if (is_wp_error($result)) {
        return $result;
    }
    
    return rest_ensure_response(array('id' => $result, 'message' => '${tableName} created successfully'));
}

function update_${tableName}_rest($request) {
    $id = $request['id'];
    $data = array(
${columns.filter(col => col.name !== 'id').map(col => 
  `        '${col.name}' => $request->get_param('${col.name}')`
).join(',\n')}
    );
    
    $result = update_${tableName}($id, $data);
    
    if (is_wp_error($result)) {
        return $result;
    }
    
    return rest_ensure_response(array('message' => '${tableName} updated successfully'));
}

function delete_${tableName}_rest($request) {
    $id = $request['id'];
    $result = delete_${tableName}($id);
    
    if (is_wp_error($result)) {
        return $result;
    }
    
    return rest_ensure_response(array('message' => '${tableName} deleted successfully'));
}`;
}).join('\n\n')}
?>`;

    return {
      sql,
      php,
      customFields,
      restApi
    };
  }, []);

  const handleConvert = useCallback(() => {
    if (!supabaseSchema.trim()) return;
    const result = convertSupabaseToWordPress(supabaseSchema);
    setConversionResult(result);
  }, [supabaseSchema, convertSupabaseToWordPress]);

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

  const exampleSchema = `CREATE TABLE testimonials (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name VARCHAR(255) NOT NULL,
  email VARCHAR(255),
  content TEXT NOT NULL,
  rating INTEGER DEFAULT 5,
  approved BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMP DEFAULT NOW()
);

CREATE TABLE blog_posts (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title VARCHAR(255) NOT NULL,
  slug VARCHAR(255) UNIQUE,
  content TEXT,
  excerpt TEXT,
  featured_image VARCHAR(255),
  published BOOLEAN DEFAULT FALSE,
  author_id UUID,
  created_at TIMESTAMP DEFAULT NOW()
);`;

  return (
    <Card className="w-full max-w-6xl mx-auto">
      <CardHeader>
        <CardTitle className="flex items-center space-x-2">
          <span>🗄️</span>
          <span>Supabase to WordPress Database Converter</span>
        </CardTitle>
        <p className="text-gray-600">
          Convert Supabase database schema to WordPress custom tables, functions, and REST API
        </p>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2">
            <label className="block text-sm font-medium mb-2">
              Supabase SQL Schema
            </label>
            <Textarea
              value={supabaseSchema}
              onChange={(e) => setSupabaseSchema(e.target.value)}
              placeholder="Paste your Supabase CREATE TABLE statements here..."
              className="h-64 font-mono text-sm"
            />
            <div className="mt-4 flex space-x-2">
              <Button onClick={handleConvert} disabled={!supabaseSchema.trim()}>
                Convert to WordPress
              </Button>
              <Button variant="outline" onClick={() => setSupabaseSchema('')}>
                Clear
              </Button>
            </div>
          </div>
          
          <div>
            <label className="block text-sm font-medium mb-2">
              Example Schema
            </label>
            <div className="bg-gray-50 p-4 rounded border">
              <pre className="text-xs whitespace-pre-wrap">{exampleSchema}</pre>
            </div>
            <Button
              variant="outline"
              size="sm"
              onClick={() => setSupabaseSchema(exampleSchema)}
              className="w-full mt-2"
            >
              Use Example Schema
            </Button>
            
            <div className="mt-4 space-y-2">
              <h4 className="font-medium text-sm">Supported Types:</h4>
              <div className="grid grid-cols-2 gap-1 text-xs">
                <Badge variant="secondary">UUID → VARCHAR</Badge>
                <Badge variant="secondary">TEXT → LONGTEXT</Badge>
                <Badge variant="secondary">INTEGER → INT</Badge>
                <Badge variant="secondary">BOOLEAN → TINYINT</Badge>
                <Badge variant="secondary">TIMESTAMP → DATETIME</Badge>
                <Badge variant="secondary">JSON → LONGTEXT</Badge>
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
                  onClick={() => downloadFile(conversionResult.sql, 'database.sql')}
                >
                  Download SQL
                </Button>
                <Button
                  size="sm"
                  onClick={() => downloadFile(conversionResult.php, 'database-functions.php')}
                >
                  Download PHP
                </Button>
                <Button
                  size="sm"
                  onClick={() => downloadFile(conversionResult.customFields, 'custom-fields.php')}
                >
                  Download Fields
                </Button>
                <Button
                  size="sm"
                  onClick={() => downloadFile(conversionResult.restApi, 'rest-api.php')}
                >
                  Download API
                </Button>
              </div>
            </div>

            <Tabs defaultValue="sql" className="w-full">
              <TabsList className="grid w-full grid-cols-4">
                <TabsTrigger value="sql">SQL Schema</TabsTrigger>
                <TabsTrigger value="php">PHP Functions</TabsTrigger>
                <TabsTrigger value="fields">Custom Fields</TabsTrigger>
                <TabsTrigger value="api">REST API</TabsTrigger>
              </TabsList>
              
              <TabsContent value="sql">
                <div className="bg-gray-50 p-4 rounded border">
                  <pre className="text-sm overflow-x-auto">
                    <code>{conversionResult.sql}</code>
                  </pre>
                </div>
              </TabsContent>
              
              <TabsContent value="php">
                <div className="bg-gray-50 p-4 rounded border">
                  <pre className="text-sm overflow-x-auto">
                    <code>{conversionResult.php}</code>
                  </pre>
                </div>
              </TabsContent>
              
              <TabsContent value="fields">
                <div className="bg-gray-50 p-4 rounded border">
                  <pre className="text-sm overflow-x-auto">
                    <code>{conversionResult.customFields}</code>
                  </pre>
                </div>
              </TabsContent>
              
              <TabsContent value="api">
                <div className="bg-gray-50 p-4 rounded border">
                  <pre className="text-sm overflow-x-auto">
                    <code>{conversionResult.restApi}</code>
                  </pre>
                </div>
              </TabsContent>
            </Tabs>

            <div className="mt-6 bg-green-50 p-4 rounded border border-green-200">
              <h4 className="font-medium text-green-900 mb-2">Implementation Guide:</h4>
              <ol className="text-sm text-green-800 space-y-1 list-decimal list-inside">
                <li>Run SQL queries in phpMyAdmin or WordPress CLI to create tables</li>
                <li>Add PHP functions to your theme's functions.php file</li>
                <li>Include custom fields code for admin interface integration</li>
                <li>Add REST API code for frontend JavaScript access</li>
                <li>Test all CRUD operations and API endpoints</li>
                <li>Set up proper user permissions and validation</li>
              </ol>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
}

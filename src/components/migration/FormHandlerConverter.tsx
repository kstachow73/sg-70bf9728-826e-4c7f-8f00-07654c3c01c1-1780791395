
import React, { useState, useCallback } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';

interface FormConversion {
  php: string;
  html: string;
  js: string;
  validation: string;
}

export default function FormHandlerConverter() {
  const [reactForm, setReactForm] = useState('');
  const [conversionResult, setConversionResult] = useState<FormConversion | null>(null);

  const convertFormHandler = useCallback((formCode: string): FormConversion => {
    // Extract form fields from React code
    const inputMatches = formCode.match(/<input[^>]*>/g) || [];
    const textareaMatches = formCode.match(/<textarea[^>]*>/g) || [];
    const selectMatches = formCode.match(/<select[^>]*>/g) || [];

    // Extract field names and types
    const fields = [...inputMatches, ...textareaMatches, ...selectMatches].map(field => {
      const nameMatch = field.match(/name=['"`]([^'"`]+)['"`]/);
      const typeMatch = field.match(/type=['"`]([^'"`]+)['"`]/);
      const requiredMatch = field.match(/required/);
      
      return {
        name: nameMatch?.[1] || 'unknown',
        type: typeMatch?.[1] || (field.includes('textarea') ? 'textarea' : 'text'),
        required: !!requiredMatch
      };
    });

    // Generate WordPress PHP form handler
    const php = `<?php
// WordPress Form Handler
// Add to functions.php

// Handle form submission
function handle_custom_form_submission() {
    if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
        return;
    }
    
    // Verify nonce for security
    if (!isset($_POST['form_nonce']) || !wp_verify_nonce($_POST['form_nonce'], 'custom_form_action')) {
        wp_die('Security check failed');
    }
    
    // Validate and sanitize form data
    $form_data = validate_form_data($_POST);
    
    if (is_wp_error($form_data)) {
        // Handle validation errors
        set_transient('form_errors_' . session_id(), $form_data->get_error_messages(), 300);
        wp_redirect($_SERVER['HTTP_REFERER'] . '#form-errors');
        exit;
    }
    
    // Process the form
    $result = process_form_data($form_data);
    
    if (is_wp_error($result)) {
        set_transient('form_errors_' . session_id(), array($result->get_error_message()), 300);
        wp_redirect($_SERVER['HTTP_REFERER'] . '#form-errors');
        exit;
    }
    
    // Success - redirect with success message
    set_transient('form_success_' . session_id(), 'Form submitted successfully!', 300);
    wp_redirect($_SERVER['HTTP_REFERER'] . '#form-success');
    exit;
}
add_action('init', 'handle_custom_form_submission');

function validate_form_data($post_data) {
    $errors = array();
    $sanitized_data = array();
    
    // Define validation rules
    $validation_rules = array(
${fields.map(field => {
  let rules = `        '${field.name}' => array(
            'required' => ${field.required ? 'true' : 'false'},
            'type' => '${field.type}'`;
  
  if (field.type === 'email') {
    rules += `,
            'validate' => 'email'`;
  }
  
  rules += `
        )`;
  return rules;
}).join(',\n')}
    );
    
    foreach ($validation_rules as $field_name => $rules) {
        $value = $post_data[$field_name] ?? '';
        
        // Check required fields
        if ($rules['required'] && empty($value)) {
            $errors[] = ucfirst(str_replace('_', ' ', $field_name)) . ' is required';
            continue;
        }
        
        // Skip validation if field is not required and empty
        if (!$rules['required'] && empty($value)) {
            $sanitized_data[$field_name] = '';
            continue;
        }
        
        // Sanitize based on type
        switch ($rules['type']) {
            case 'email':
                $sanitized_data[$field_name] = sanitize_email($value);
                if (!is_email($sanitized_data[$field_name])) {
                    $errors[] = 'Please enter a valid email address';
                }
                break;
                
            case 'url':
                $sanitized_data[$field_name] = esc_url_raw($value);
                if (!filter_var($sanitized_data[$field_name], FILTER_VALIDATE_URL)) {
                    $errors[] = 'Please enter a valid URL';
                }
                break;
                
            case 'tel':
                $sanitized_data[$field_name] = preg_replace('/[^0-9+\-\(\)\s]/', '', $value);
                break;
                
            case 'number':
                $sanitized_data[$field_name] = intval($value);
                break;
                
            case 'textarea':
                $sanitized_data[$field_name] = sanitize_textarea_field($value);
                break;
                
            default:
                $sanitized_data[$field_name] = sanitize_text_field($value);
        }
        
        // Additional validation
        if (isset($rules['validate'])) {
            switch ($rules['validate']) {
                case 'email':
                    if (!is_email($sanitized_data[$field_name])) {
                        $errors[] = 'Please enter a valid email address';
                    }
                    break;
            }
        }
    }
    
    if (!empty($errors)) {
        return new WP_Error('validation_failed', 'Validation failed', $errors);
    }
    
    return $sanitized_data;
}

function process_form_data($data) {
    // Save to database
    $post_id = wp_insert_post(array(
        'post_type' => 'form_submission',
        'post_status' => 'publish',
        'post_title' => 'Form Submission - ' . date('Y-m-d H:i:s'),
        'meta_input' => $data
    ));
    
    if (is_wp_error($post_id)) {
        return $post_id;
    }
    
    // Send notification email
    $admin_email = get_option('admin_email');
    $subject = 'New Form Submission';
    
    $message = "New form submission received:\\n\\n";
    foreach ($data as $key => $value) {
        $message .= ucfirst(str_replace('_', ' ', $key)) . ": " . $value . "\\n";
    }
    
    wp_mail($admin_email, $subject, $message);
    
    // Send confirmation email to user (if email field exists)
    if (!empty($data['email'])) {
        $user_subject = 'Thank you for your submission';
        $user_message = 'Thank you for contacting us. We will get back to you soon.';
        wp_mail($data['email'], $user_subject, $user_message);
    }
    
    return $post_id;
}

// Create custom post type for form submissions
function create_form_submission_post_type() {
    register_post_type('form_submission', array(
        'labels' => array(
            'name' => 'Form Submissions',
            'singular_name' => 'Form Submission'
        ),
        'public' => false,
        'show_ui' => true,
        'show_in_menu' => true,
        'capability_type' => 'post',
        'supports' => array('title', 'custom-fields')
    ));
}
add_action('init', 'create_form_submission_post_type');

// Display form messages
function display_form_messages() {
    if (!session_id()) {
        session_start();
    }
    
    $errors = get_transient('form_errors_' . session_id());
    $success = get_transient('form_success_' . session_id());
    
    if ($errors) {
        echo '<div id="form-errors" class="form-errors alert alert-danger">';
        echo '<ul>';
        foreach ($errors as $error) {
            echo '<li>' . esc_html($error) . '</li>';
        }
        echo '</ul>';
        echo '</div>';
        delete_transient('form_errors_' . session_id());
    }
    
    if ($success) {
        echo '<div id="form-success" class="form-success alert alert-success">';
        echo esc_html($success);
        echo '</div>';
        delete_transient('form_success_' . session_id());
    }
}
?>`;

    // Generate HTML form
    const html = `<!-- WordPress Form HTML -->
<!-- Add to your page template -->

<?php display_form_messages(); ?>

<form id="custom-form" method="post" action="" class="custom-form">
    <?php wp_nonce_field('custom_form_action', 'form_nonce'); ?>
    
${fields.map(field => {
  let html = '';
  switch (field.type) {
    case 'textarea':
      html = `    <div class="form-group">
        <label for="${field.name}">${field.name.charAt(0).toUpperCase() + field.name.slice(1).replace('_', ' ')}</label>
        <textarea 
            id="${field.name}" 
            name="${field.name}" 
            class="form-control"
            ${field.required ? 'required' : ''}
        ></textarea>
    </div>`;
      break;
    case 'select':
      html = `    <div class="form-group">
        <label for="${field.name}">${field.name.charAt(0).toUpperCase() + field.name.slice(1).replace('_', ' ')}</label>
        <select 
            id="${field.name}" 
            name="${field.name}" 
            class="form-control"
            ${field.required ? 'required' : ''}
        >
            <option value="">Please select...</option>
            <option value="option1">Option 1</option>
            <option value="option2">Option 2</option>
        </select>
    </div>`;
      break;
    default:
      html = `    <div class="form-group">
        <label for="${field.name}">${field.name.charAt(0).toUpperCase() + field.name.slice(1).replace('_', ' ')}</label>
        <input 
            type="${field.type}" 
            id="${field.name}" 
            name="${field.name}" 
            class="form-control"
            ${field.required ? 'required' : ''}
        />
    </div>`;
  }
  return html;
}).join('\n\n')}
    
    <div class="form-group">
        <button type="submit" class="btn btn-primary">Submit</button>
    </div>
</form>`;

    // Generate JavaScript validation
    const js = `// WordPress Form JavaScript
// Add to your theme's main JavaScript file

document.addEventListener('DOMContentLoaded', function() {
    const form = document.getElementById('custom-form');
    
    if (form) {
        // Add real-time validation
        form.addEventListener('submit', function(e) {
            if (!validateForm()) {
                e.preventDefault();
                return false;
            }
            
            // Show loading state
            const submitBtn = form.querySelector('button[type="submit"]');
            const originalText = submitBtn.textContent;
            submitBtn.textContent = 'Submitting...';
            submitBtn.disabled = true;
            
            // Re-enable button after 5 seconds (in case of redirect failure)
            setTimeout(() => {
                submitBtn.textContent = originalText;
                submitBtn.disabled = false;
            }, 5000);
        });
        
        // Add real-time field validation
        const fields = form.querySelectorAll('input, textarea, select');
        fields.forEach(field => {
            field.addEventListener('blur', function() {
                validateField(this);
            });
            
            field.addEventListener('input', function() {
                clearFieldError(this);
            });
        });
    }
    
    function validateForm() {
        let isValid = true;
        const fields = form.querySelectorAll('input, textarea, select');
        
        fields.forEach(field => {
            if (!validateField(field)) {
                isValid = false;
            }
        });
        
        return isValid;
    }
    
    function validateField(field) {
        const value = field.value.trim();
        const fieldName = field.name;
        const isRequired = field.hasAttribute('required');
        
        // Clear previous errors
        clearFieldError(field);
        
        // Check required fields
        if (isRequired && !value) {
            showFieldError(field, 'This field is required');
            return false;
        }
        
        // Skip validation if field is not required and empty
        if (!isRequired && !value) {
            return true;
        }
        
        // Type-specific validation
        switch (field.type) {
            case 'email':
                if (!isValidEmail(value)) {
                    showFieldError(field, 'Please enter a valid email address');
                    return false;
                }
                break;
                
            case 'url':
                if (!isValidUrl(value)) {
                    showFieldError(field, 'Please enter a valid URL');
                    return false;
                }
                break;
                
            case 'tel':
                if (!isValidPhone(value)) {
                    showFieldError(field, 'Please enter a valid phone number');
                    return false;
                }
                break;
                
            case 'number':
                if (isNaN(value)) {
                    showFieldError(field, 'Please enter a valid number');
                    return false;
                }
                break;
        }
        
        return true;
    }
    
    function showFieldError(field, message) {
        const formGroup = field.closest('.form-group');
        const errorElement = document.createElement('div');
        errorElement.className = 'field-error text-danger';
        errorElement.textContent = message;
        
        formGroup.appendChild(errorElement);
        field.classList.add('is-invalid');
    }
    
    function clearFieldError(field) {
        const formGroup = field.closest('.form-group');
        const errorElement = formGroup.querySelector('.field-error');
        
        if (errorElement) {
            errorElement.remove();
        }
        
        field.classList.remove('is-invalid');
    }
    
    // Validation helper functions
    function isValidEmail(email) {
        const emailRegex = /^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/;
        return emailRegex.test(email);
    }
    
    function isValidUrl(url) {
        try {
            new URL(url);
            return true;
        } catch {
            return false;
        }
    }
    
    function isValidPhone(phone) {
        const phoneRegex = /^[\\+]?[1-9][\\d\\s\\-\\(\\)]{7,}$/;
        return phoneRegex.test(phone.replace(/\\s/g, ''));
    }
});`;

    // Generate validation rules
    const validation = `<?php
// Advanced Form Validation Rules
// Add to functions.php

class FormValidator {
    private $rules = array();
    private $errors = array();
    
    public function __construct($rules = array()) {
        $this->rules = $rules;
    }
    
    public function validate($data) {
        $this->errors = array();
        
        foreach ($this->rules as $field => $fieldRules) {
            $value = $data[$field] ?? '';
            $this->validateField($field, $value, $fieldRules);
        }
        
        return empty($this->errors);
    }
    
    public function getErrors() {
        return $this->errors;
    }
    
    private function validateField($field, $value, $rules) {
        foreach ($rules as $rule => $parameter) {
            switch ($rule) {
                case 'required':
                    if ($parameter && empty($value)) {
                        $this->addError($field, 'This field is required');
                    }
                    break;
                    
                case 'email':
                    if ($parameter && !empty($value) && !is_email($value)) {
                        $this->addError($field, 'Please enter a valid email address');
                    }
                    break;
                    
                case 'min_length':
                    if (!empty($value) && strlen($value) < $parameter) {
                        $this->addError($field, "Minimum length is {$parameter} characters");
                    }
                    break;
                    
                case 'max_length':
                    if (!empty($value) && strlen($value) > $parameter) {
                        $this->addError($field, "Maximum length is {$parameter} characters");
                    }
                    break;
                    
                case 'numeric':
                    if ($parameter && !empty($value) && !is_numeric($value)) {
                        $this->addError($field, 'This field must be numeric');
                    }
                    break;
                    
                case 'url':
                    if ($parameter && !empty($value) && !filter_var($value, FILTER_VALIDATE_URL)) {
                        $this->addError($field, 'Please enter a valid URL');
                    }
                    break;
                    
                case 'regex':
                    if (!empty($value) && !preg_match($parameter, $value)) {
                        $this->addError($field, 'Invalid format');
                    }
                    break;
                    
                case 'in':
                    if (!empty($value) && !in_array($value, $parameter)) {
                        $this->addError($field, 'Invalid selection');
                    }
                    break;
            }
        }
    }
    
    private function addError($field, $message) {
        if (!isset($this->errors[$field])) {
            $this->errors[$field] = array();
        }
        $this->errors[$field][] = $message;
    }
}

// Usage example
function validate_contact_form($data) {
    $validator = new FormValidator(array(
${fields.map(field => {
  let rules = `        '${field.name}' => array(
            'required' => ${field.required ? 'true' : 'false'}`;
  
  if (field.type === 'email') {
    rules += `,
            'email' => true`;
  }
  
  if (field.type === 'url') {
    rules += `,
            'url' => true`;
  }
  
  if (field.type === 'number') {
    rules += `,
            'numeric' => true`;
  }
  
  rules += `
        )`;
  return rules;
}).join(',\n')}
    ));
    
    if (!$validator->validate($data)) {
        return new WP_Error('validation_failed', 'Validation failed', $validator->getErrors());
    }
    
    return true;
}

// Sanitization functions
function sanitize_form_data($data) {
    $sanitized = array();
    
    foreach ($data as $key => $value) {
        switch ($key) {
            case 'email':
                $sanitized[$key] = sanitize_email($value);
                break;
                
            case 'url':
            case 'website':
                $sanitized[$key] = esc_url_raw($value);
                break;
                
            case 'phone':
            case 'telephone':
                $sanitized[$key] = preg_replace('/[^0-9+\\-\\(\\)\\s]/', '', $value);
                break;
                
            case 'message':
            case 'description':
            case 'comments':
                $sanitized[$key] = sanitize_textarea_field($value);
                break;
                
            default:
                $sanitized[$key] = sanitize_text_field($value);
        }
    }
    
    return $sanitized;
}
?>`;

    return {
      php,
      html,
      js,
      validation
    };
  }, []);

  const handleConvert = useCallback(() => {
    if (!reactForm.trim()) return;
    const result = convertFormHandler(reactForm);
    setConversionResult(result);
  }, [reactForm, convertFormHandler]);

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

  const exampleFormCode = `// Example React form component
export default function ContactForm({ onSubmit }) {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: ''
  });

  return (
    <form onSubmit={onSubmit} className="contact-form">
      <input 
        type="text" 
        name="name"
        placeholder="Your Name"
        value={formData.name}
        required
      />
      
      <input 
        type="email" 
        name="email"
        placeholder="Your Email"
        value={formData.email}
        required
      />
      
      <input 
        type="tel" 
        name="phone"
        placeholder="Phone Number"
        value={formData.phone}
      />
      
      <textarea 
        name="message"
        placeholder="Your Message"
        value={formData.message}
        required
      />
      
      <button type="submit">Send Message</button>
    </form>
  );
}`;

  return (
    <Card className="w-full max-w-6xl mx-auto">
      <CardHeader>
        <CardTitle className="flex items-center space-x-2">
          <span>📝</span>
          <span>Form Handler Converter</span>
        </CardTitle>
        <p className="text-gray-600">
          Convert React forms to WordPress form handlers with validation and processing
        </p>
      </CardHeader>
      <CardContent className="space-y-6">
        <div>
          <label className="block text-sm font-medium mb-2">
            React Form Component Code
          </label>
          <Textarea
            value={reactForm}
            onChange={(e) => setReactForm(e.target.value)}
            placeholder="Paste your React form component code here..."
            className="h-64 font-mono text-sm"
          />
          <Button
            variant="outline"
            size="sm"
            onClick={() => setReactForm(exampleFormCode)}
            className="mt-2"
          >
            Use Example Form
          </Button>
        </div>

        <div className="flex space-x-2">
          <Button onClick={handleConvert} disabled={!reactForm.trim()}>
            Convert Form Handler
          </Button>
          <Button variant="outline" onClick={() => {
            setReactForm('');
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
                  onClick={() => downloadFile(conversionResult.php, 'form-handler.php')}
                >
                  Download PHP
                </Button>
                <Button
                  size="sm"
                  onClick={() => downloadFile(conversionResult.html, 'form.html')}
                >
                  Download HTML
                </Button>
                <Button
                  size="sm"
                  onClick={() => downloadFile(conversionResult.js, 'form-validation.js')}
                >
                  Download JS
                </Button>
                <Button
                  size="sm"
                  onClick={() => downloadFile(conversionResult.validation, 'form-validator.php')}
                >
                  Download Validator
                </Button>
              </div>
            </div>

            <Tabs defaultValue="php" className="w-full">
              <TabsList className="grid w-full grid-cols-4">
                <TabsTrigger value="php">PHP Handler</TabsTrigger>
                <TabsTrigger value="html">HTML Form</TabsTrigger>
                <TabsTrigger value="js">JavaScript</TabsTrigger>
                <TabsTrigger value="validation">Validation</TabsTrigger>
              </TabsList>
              
              <TabsContent value="php">
                <div className="bg-gray-50 p-4 rounded border">
                  <pre className="text-sm overflow-x-auto">
                    <code>{conversionResult.php}</code>
                  </pre>
                </div>
              </TabsContent>
              
              <TabsContent value="html">
                <div className="bg-gray-50 p-4 rounded border">
                  <pre className="text-sm overflow-x-auto">
                    <code>{conversionResult.html}</code>
                  </pre>
                </div>
              </TabsContent>
              
              <TabsContent value="js">
                <div className="bg-gray-50 p-4 rounded border">
                  <pre className="text-sm overflow-x-auto">
                    <code>{conversionResult.js}</code>
                  </pre>
                </div>
              </TabsContent>
              
              <TabsContent value="validation">
                <div className="bg-gray-50 p-4 rounded border">
                  <pre className="text-sm overflow-x-auto">
                    <code>{conversionResult.validation}</code>
                  </pre>
                </div>
              </TabsContent>
            </Tabs>

            <div className="mt-6 bg-green-50 p-4 rounded border border-green-200">
              <h4 className="font-medium text-green-900 mb-2">Features Included:</h4>
              <div className="grid grid-cols-2 gap-2 text-sm text-green-800">
                <div className="flex items-center space-x-2">
                  <Badge variant="outline" className="text-xs">✓</Badge>
                  <span>Server-side validation</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Badge variant="outline" className="text-xs">✓</Badge>
                  <span>Client-side validation</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Badge variant="outline" className="text-xs">✓</Badge>
                  <span>CSRF protection</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Badge variant="outline" className="text-xs">✓</Badge>
                  <span>Email notifications</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Badge variant="outline" className="text-xs">✓</Badge>
                  <span>Database storage</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Badge variant="outline" className="text-xs">✓</Badge>
                  <span>Error handling</span>
                </div>
              </div>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
}

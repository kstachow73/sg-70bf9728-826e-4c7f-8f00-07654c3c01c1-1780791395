
import React, { useState, useCallback } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Download, Copy, CheckCircle, AlertCircle } from "lucide-react";

interface FormField {
  name: string;
  type: string;
  label: string;
  required: boolean;
  validation?: string;
  options?: string[];
}

interface ConvertedForm {
  phpCode: string;
  shortcode: string;
  validationRules: string;
  emailTemplate: string;
}

export default function FormHandlingConverter() {
  const [reactFormCode, setReactFormCode] = useState("");
  const [convertedForms, setConvertedForms] = useState<ConvertedForm[]>([]);
  const [isConverting, setIsConverting] = useState(false);
  const [copiedStates, setCopiedStates] = useState<{ [key: string]: boolean }>({});

  const analyzeReactForm = useCallback((code: string): FormField[] => {
    const fields: FormField[] = [];
    
    // Extract form fields from React code
    const inputMatches = code.match(/<input[^>]*>/g) || [];
    const textareaMatches = code.match(/<textarea[^>]*>/g) || [];
    const selectMatches = code.match(/<select[^>]*>/g) || [];
    
    [...inputMatches, ...textareaMatches, ...selectMatches].forEach(match => {
      const nameMatch = match.match(/name="([^"]*)"/) || match.match(/name='([^']*)'/);
      const typeMatch = match.match(/type="([^"]*)"/) || match.match(/type='([^']*)'/);
      const requiredMatch = match.includes('required');
      
      if (nameMatch) {
        fields.push({
          name: nameMatch[1],
          type: typeMatch ? typeMatch[1] : (match.includes('textarea') ? 'textarea' : 'text'),
          label: nameMatch[1].replace(/([A-Z])/g, ' $1').replace(/^./, str => str.toUpperCase()),
          required: requiredMatch
        });
      }
    });
    
    return fields;
  }, []);

  const generateWordPressForm = useCallback((fields: FormField[]): ConvertedForm => {
    // Generate Contact Form 7 shortcode
    const shortcode = `[contact-form-7 id="1234" title="Contact form 1"]
${fields.map(field => {
  const required = field.required ? '*' : '';
  switch (field.type) {
    case 'email':
      return `[email${required} ${field.name} placeholder "${field.label}"]`;
    case 'tel':
      return `[tel${required} ${field.name} placeholder "${field.label}"]`;
    case 'textarea':
      return `[textarea${required} ${field.name} placeholder "${field.label}"]`;
    case 'select':
      return `[select${required} ${field.name} "${field.label}" "Option 1" "Option 2"]`;
    default:
      return `[text${required} ${field.name} placeholder "${field.label}"]`;
  }
}).join('\n')}
[submit "Send Message"]
[/contact-form-7]`;

    // Generate PHP validation code
    const phpCode = `<?php
// WordPress form handler
function handle_custom_form_submission() {
    if ($_POST['action'] === 'submit_form') {
        $errors = array();
        
        // Validate fields
${fields.map(field => `        
        if (${field.required ? 'empty($_POST["' + field.name + '"])' : 'false'}) {
            $errors[] = "${field.label} is required";
        }
        ${field.type === 'email' ? `
        if (!empty($_POST["${field.name}"]) && !is_email($_POST["${field.name}"])) {
            $errors[] = "Please enter a valid email address";
        }` : ''}
`).join('')}
        
        if (empty($errors)) {
            // Process form submission
            $to = get_option('admin_email');
            $subject = 'New Form Submission';
            $message = build_email_message($_POST);
            
            wp_mail($to, $subject, $message);
            
            wp_send_json_success('Form submitted successfully');
        } else {
            wp_send_json_error($errors);
        }
    }
}
add_action('wp_ajax_submit_form', 'handle_custom_form_submission');
add_action('wp_ajax_nopriv_submit_form', 'handle_custom_form_submission');

function build_email_message($data) {
    $message = "New form submission:\\n\\n";
${fields.map(field => `    $message .= "${field.label}: " . sanitize_text_field($data['${field.name}']) . "\\n";`).join('\n')}
    return $message;
}
?>`;

    // Generate validation rules
    const validationRules = `// WordPress form validation rules
const formValidation = {
${fields.map(field => `    '${field.name}': {
        required: ${field.required},
        type: '${field.type}'${field.type === 'email' ? ',\n        email: true' : ''}
    }`).join(',\n')}
};`;

    // Generate email template
    const emailTemplate = `<!DOCTYPE html>
<html>
<head>
    <title>New Form Submission</title>
</head>
<body>
    <h2>New Form Submission</h2>
    <table style="border-collapse: collapse; width: 100%;">
${fields.map(field => `        <tr>
            <td style="border: 1px solid #ddd; padding: 8px; font-weight: bold;">${field.label}:</td>
            <td style="border: 1px solid #ddd; padding: 8px;">{{${field.name}}}</td>
        </tr>`).join('\n')}
    </table>
    <p>Submitted on: {{submission_date}}</p>
</body>
</html>`;

    return {
      phpCode,
      shortcode,
      validationRules,
      emailTemplate
    };
  }, []);

  const convertForms = useCallback(async () => {
    if (!reactFormCode.trim()) return;
    
    setIsConverting(true);
    
    try {
      // Simulate processing time
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      const fields = analyzeReactForm(reactFormCode);
      const converted = generateWordPressForm(fields);
      
      setConvertedForms([converted]);
    } catch (error) {
      console.error('Form conversion error:', error);
    } finally {
      setIsConverting(false);
    }
  }, [reactFormCode, analyzeReactForm, generateWordPressForm]);

  const copyToClipboard = useCallback(async (text: string, key: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedStates(prev => ({ ...prev, [key]: true }));
      setTimeout(() => {
        setCopiedStates(prev => ({ ...prev, [key]: false }));
      }, 2000);
    } catch (error) {
      console.error('Failed to copy:', error);
    }
  }, []);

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

  return (
    <Card className="w-full max-w-6xl mx-auto">
      <CardHeader>
        <CardTitle className="flex items-center space-x-2">
          <div className="w-8 h-8 bg-purple-100 rounded-full flex items-center justify-center">
            <svg className="w-4 h-4 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
            </svg>
          </div>
          <span>Form Handling Converter</span>
          <Badge variant="secondary">React → WordPress</Badge>
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              React Form Code
            </label>
            <Textarea
              value={reactFormCode}
              onChange={(e) => setReactFormCode(e.target.value)}
              placeholder="Paste your React form JSX code here..."
              className="min-h-[200px] font-mono text-sm"
            />
          </div>
          
          <Button 
            onClick={convertForms}
            disabled={!reactFormCode.trim() || isConverting}
            className="w-full"
          >
            {isConverting ? "Converting Forms..." : "Convert to WordPress Forms"}
          </Button>
        </div>

        {convertedForms.length > 0 && (
          <div className="space-y-6">
            <div className="flex items-center space-x-2 text-green-600">
              <CheckCircle className="w-5 h-5" />
              <span className="font-medium">Forms converted successfully!</span>
            </div>

            {convertedForms.map((form, index) => (
              <Tabs key={index} defaultValue="shortcode" className="w-full">
                <TabsList className="grid w-full grid-cols-4">
                  <TabsTrigger value="shortcode">Contact Form 7</TabsTrigger>
                  <TabsTrigger value="php">PHP Handler</TabsTrigger>
                  <TabsTrigger value="validation">Validation</TabsTrigger>
                  <TabsTrigger value="email">Email Template</TabsTrigger>
                </TabsList>

                <TabsContent value="shortcode" className="space-y-4">
                  <div className="bg-gray-50 p-4 rounded-lg">
                    <div className="flex items-center justify-between mb-2">
                      <h4 className="font-medium">Contact Form 7 Shortcode</h4>
                      <div className="flex space-x-2">
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => copyToClipboard(form.shortcode, 'shortcode')}
                        >
                          {copiedStates.shortcode ? <CheckCircle className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                        </Button>
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => downloadFile(form.shortcode, 'contact-form-shortcode.txt')}
                        >
                          <Download className="w-4 h-4" />
                        </Button>
                      </div>
                    </div>
                    <pre className="text-sm bg-white p-3 rounded border overflow-x-auto">
                      <code>{form.shortcode}</code>
                    </pre>
                  </div>
                </TabsContent>

                <TabsContent value="php" className="space-y-4">
                  <div className="bg-gray-50 p-4 rounded-lg">
                    <div className="flex items-center justify-between mb-2">
                      <h4 className="font-medium">PHP Form Handler</h4>
                      <div className="flex space-x-2">
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => copyToClipboard(form.phpCode, 'php')}
                        >
                          {copiedStates.php ? <CheckCircle className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                        </Button>
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => downloadFile(form.phpCode, 'form-handler.php')}
                        >
                          <Download className="w-4 h-4" />
                        </Button>
                      </div>
                    </div>
                    <pre className="text-sm bg-white p-3 rounded border overflow-x-auto max-h-96">
                      <code>{form.phpCode}</code>
                    </pre>
                  </div>
                </TabsContent>

                <TabsContent value="validation" className="space-y-4">
                  <div className="bg-gray-50 p-4 rounded-lg">
                    <div className="flex items-center justify-between mb-2">
                      <h4 className="font-medium">Validation Rules</h4>
                      <div className="flex space-x-2">
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => copyToClipboard(form.validationRules, 'validation')}
                        >
                          {copiedStates.validation ? <CheckCircle className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                        </Button>
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => downloadFile(form.validationRules, 'validation-rules.js')}
                        >
                          <Download className="w-4 h-4" />
                        </Button>
                      </div>
                    </div>
                    <pre className="text-sm bg-white p-3 rounded border overflow-x-auto">
                      <code>{form.validationRules}</code>
                    </pre>
                  </div>
                </TabsContent>

                <TabsContent value="email" className="space-y-4">
                  <div className="bg-gray-50 p-4 rounded-lg">
                    <div className="flex items-center justify-between mb-2">
                      <h4 className="font-medium">Email Template</h4>
                      <div className="flex space-x-2">
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => copyToClipboard(form.emailTemplate, 'email')}
                        >
                          {copiedStates.email ? <CheckCircle className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                        </Button>
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => downloadFile(form.emailTemplate, 'email-template.html')}
                        >
                          <Download className="w-4 h-4" />
                        </Button>
                      </div>
                    </div>
                    <pre className="text-sm bg-white p-3 rounded border overflow-x-auto max-h-96">
                      <code>{form.emailTemplate}</code>
                    </pre>
                  </div>
                </TabsContent>
              </Tabs>
            ))}

            <div className="bg-blue-50 p-4 rounded-lg border border-blue-200">
              <div className="flex items-start space-x-3">
                <AlertCircle className="w-5 h-5 text-blue-600 mt-0.5" />
                <div className="text-sm text-blue-800">
                  <h4 className="font-medium mb-2">Implementation Steps:</h4>
                  <ol className="list-decimal list-inside space-y-1">
                    <li>Install Contact Form 7 plugin in WordPress</li>
                    <li>Create a new form and paste the shortcode</li>
                    <li>Add the PHP handler to your theme's functions.php</li>
                    <li>Configure email templates in Contact Form 7 settings</li>
                    <li>Test form submission and email delivery</li>
                  </ol>
                </div>
              </div>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
}

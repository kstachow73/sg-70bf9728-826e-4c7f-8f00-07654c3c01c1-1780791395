
import React, { useState, useCallback } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';

interface ConversionResult {
  php: string;
  css: string;
  js: string;
  hooks: string[];
  dependencies: string[];
}

export default function ReactToWordPressConverter() {
  const [reactCode, setReactCode] = useState('');
  const [conversionResult, setConversionResult] = useState<ConversionResult | null>(null);
  const [isConverting, setIsConverting] = useState(false);

  const convertReactToWordPress = useCallback((code: string): ConversionResult => {
    // Extract component name
    const componentMatch = code.match(/(?:export\s+default\s+)?function\s+(\w+)|const\s+(\w+)\s*=/);
    const componentName = componentMatch?.[1] || componentMatch?.[2] || 'CustomComponent';
    
    // Convert JSX to PHP
    let phpCode = code
      // Convert function component to PHP function
      .replace(/export\s+default\s+function\s+(\w+).*?\{/, `<?php
function render_${componentName.toLowerCase()}($atts = []) {
    $defaults = array(
        'class' => '',
        'id' => ''
    );
    $atts = shortcode_atts($defaults, $atts);
    
    ob_start();
    ?>`)
      // Convert JSX elements
      .replace(/<(\w+)([^>]*?)>/g, '<$1$2>')
      .replace(/{([^}]+)}/g, '<?php echo $1; ?>')
      // Convert className to class
      .replace(/className=/g, 'class=')
      // Convert onClick to onclick
      .replace(/onClick=/g, 'onclick=')
      // Add PHP closing tags
      .replace(/return\s*\(/, '<?php
    return ob_get_clean();
}

// Register shortcode
add_shortcode(\'' + componentName.toLowerCase() + '\', \'render_' + componentName.toLowerCase() + '\');
?>

<div class="' + componentName.toLowerCase() + '-wrapper">');

    // Extract CSS classes
    const cssClasses = code.match(/className="([^"]+)"/g) || [];
    const uniqueClasses = [...new Set(cssClasses.map(c => c.match(/"([^"]+)"/)?.[1] || ''))];
    
    const cssCode = `/* ${componentName} Styles */
${uniqueClasses.map(className => 
  className?.split(' ').map(cls => 
    `.${cls} {
  /* Add your styles here */
}`).join('\n')
).join('\n')}

/* Responsive styles */
@media (max-width: 768px) {
  .${componentName.toLowerCase()}-wrapper {
    /* Mobile styles */
  }
}`;

    // Extract JavaScript functionality
    const jsCode = `// ${componentName} JavaScript
jQuery(document).ready(function($) {
    // Initialize ${componentName}
    $('.${componentName.toLowerCase()}-wrapper').each(function() {
        // Add your JavaScript functionality here
    });
    
    // Event handlers
    $(document).on('click', '.${componentName.toLowerCase()}-wrapper button', function(e) {
        // Handle button clicks
    });
});`;

    // Identify WordPress hooks needed
    const hooks = [
      'wp_enqueue_scripts',
      'init',
      'wp_head'
    ];

    // Identify dependencies
    const dependencies = [
      'jquery',
      'wp-util'
    ];

    return {
      php: phpCode,
      css: cssCode,
      js: jsCode,
      hooks,
      dependencies
    };
  }, []);

  const handleConvert = useCallback(() => {
    if (!reactCode.trim()) return;
    
    setIsConverting(true);
    setTimeout(() => {
      const result = convertReactToWordPress(reactCode);
      setConversionResult(result);
      setIsConverting(false);
    }, 1000);
  }, [reactCode, convertReactToWordPress]);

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

  const exampleComponents = {
    button: `export default function CustomButton({ children, onClick, variant = 'primary' }) {
  return (
    <button 
      className={\`btn btn-\${variant} px-4 py-2 rounded\`}
      onClick={onClick}
    >
      {children}
    </button>
  );
}`,
    card: `export default function InfoCard({ title, content, image }) {
  return (
    <div className="card bg-white shadow-lg rounded-lg p-6">
      {image && <img src={image} alt={title} className="w-full h-48 object-cover rounded" />}
      <h3 className="text-xl font-bold mb-2">{title}</h3>
      <p className="text-gray-600">{content}</p>
    </div>
  );
}`,
    form: `export default function ContactForm({ onSubmit }) {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  
  return (
    <form onSubmit={onSubmit} className="contact-form space-y-4">
      <input 
        type="text" 
        placeholder="Name"
        className="w-full p-3 border rounded"
        value={formData.name}
        onChange={(e) => setFormData({...formData, name: e.target.value})}
      />
      <input 
        type="email" 
        placeholder="Email"
        className="w-full p-3 border rounded"
        value={formData.email}
        onChange={(e) => setFormData({...formData, email: e.target.value})}
      />
      <textarea 
        placeholder="Message"
        className="w-full p-3 border rounded h-32"
        value={formData.message}
        onChange={(e) => setFormData({...formData, message: e.target.value})}
      />
      <button type="submit" className="btn btn-primary">Send Message</button>
    </form>
  );
}`
  };

  return (
    <Card className="w-full max-w-6xl mx-auto">
      <CardHeader>
        <CardTitle className="flex items-center space-x-2">
          <span>⚛️</span>
          <span>React to WordPress Converter</span>
        </CardTitle>
        <p className="text-gray-600">
          Convert React components to WordPress PHP, CSS, and JavaScript
        </p>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
          <div className="lg:col-span-2">
            <label className="block text-sm font-medium mb-2">
              React Component Code
            </label>
            <Textarea
              value={reactCode}
              onChange={(e) => setReactCode(e.target.value)}
              placeholder="Paste your React component code here..."
              className="h-64 font-mono text-sm"
            />
            <div className="mt-4 flex space-x-2">
              <Button onClick={handleConvert} disabled={!reactCode.trim() || isConverting}>
                {isConverting ? 'Converting...' : 'Convert to WordPress'}
              </Button>
              <Button variant="outline" onClick={() => setReactCode('')}>
                Clear
              </Button>
            </div>
          </div>
          
          <div>
            <label className="block text-sm font-medium mb-2">
              Example Components
            </label>
            <div className="space-y-2">
              {Object.entries(exampleComponents).map(([name, code]) => (
                <Button
                  key={name}
                  variant="outline"
                  size="sm"
                  onClick={() => setReactCode(code)}
                  className="w-full justify-start"
                >
                  {name.charAt(0).toUpperCase() + name.slice(1)} Component
                </Button>
              ))}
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
                  onClick={() => downloadFile(conversionResult.php, 'component.php')}
                >
                  Download PHP
                </Button>
                <Button
                  size="sm"
                  onClick={() => downloadFile(conversionResult.css, 'component.css')}
                >
                  Download CSS
                </Button>
                <Button
                  size="sm"
                  onClick={() => downloadFile(conversionResult.js, 'component.js')}
                >
                  Download JS
                </Button>
              </div>
            </div>

            <Tabs defaultValue="php" className="w-full">
              <TabsList className="grid w-full grid-cols-4">
                <TabsTrigger value="php">PHP</TabsTrigger>
                <TabsTrigger value="css">CSS</TabsTrigger>
                <TabsTrigger value="js">JavaScript</TabsTrigger>
                <TabsTrigger value="info">Info</TabsTrigger>
              </TabsList>
              
              <TabsContent value="php">
                <div className="bg-gray-50 p-4 rounded border">
                  <pre className="text-sm overflow-x-auto">
                    <code>{conversionResult.php}</code>
                  </pre>
                </div>
              </TabsContent>
              
              <TabsContent value="css">
                <div className="bg-gray-50 p-4 rounded border">
                  <pre className="text-sm overflow-x-auto">
                    <code>{conversionResult.css}</code>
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
              
              <TabsContent value="info">
                <div className="space-y-4">
                  <div>
                    <h4 className="font-medium mb-2">Required WordPress Hooks:</h4>
                    <div className="flex flex-wrap gap-2">
                      {conversionResult.hooks.map(hook => (
                        <Badge key={hook} variant="secondary">{hook}</Badge>
                      ))}
                    </div>
                  </div>
                  
                  <div>
                    <h4 className="font-medium mb-2">Dependencies:</h4>
                    <div className="flex flex-wrap gap-2">
                      {conversionResult.dependencies.map(dep => (
                        <Badge key={dep} variant="outline">{dep}</Badge>
                      ))}
                    </div>
                  </div>
                  
                  <div className="bg-blue-50 p-4 rounded border border-blue-200">
                    <h4 className="font-medium text-blue-900 mb-2">Implementation Notes:</h4>
                    <ul className="text-sm text-blue-800 space-y-1">
                      <li>• Add the PHP code to your theme's functions.php file</li>
                      <li>• Include CSS in your theme's style.css or enqueue separately</li>
                      <li>• Enqueue JavaScript using wp_enqueue_script()</li>
                      <li>• Use the shortcode in posts/pages or call the function in templates</li>
                    </ul>
                  </div>
                </div>
              </TabsContent>
            </Tabs>
          </div>
        )}
      </CardContent>
    </Card>
  );
}

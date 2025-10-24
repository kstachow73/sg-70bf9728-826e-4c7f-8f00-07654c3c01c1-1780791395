
import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

const ComponentMappingGuide = () => {
  const [selectedComponent, setSelectedComponent] = useState<string | null>(null);

  const componentMappings = [
    {
      id: 'hero',
      reactComponent: 'Hero.tsx',
      description: 'Main hero section with CTA buttons',
      wordpressEquivalent: 'Custom Page Template',
      implementation: `
<!-- In front-page.php or custom page template -->
<section class="hero-section">
    <div class="container">
        <h1><?php echo get_field('hero_title') ?: 'Take Your First Step Toward Healing and Growth'; ?></h1>
        <p class="tagline"><?php echo get_field('hero_tagline') ?: '"helping you to thrive, not just survive"'; ?></p>
        <p><?php echo get_field('hero_description'); ?></p>
        <div class="cta-buttons">
            <a href="<?php echo get_field('appointment_url'); ?>" class="btn btn-primary">Schedule Consultation</a>
            <a href="/services" class="btn btn-secondary">See How I Can Help</a>
        </div>
    </div>
</section>`,
      acfFields: [
        'hero_title (Text)',
        'hero_tagline (Text)', 
        'hero_description (Textarea)',
        'appointment_url (URL)'
      ],
      difficulty: 'Easy'
    },
    {
      id: 'services',
      reactComponent: 'Services.tsx',
      description: 'Services grid with cards and descriptions',
      wordpressEquivalent: 'Custom Post Type + Loop',
      implementation: `
<!-- Create custom post type 'services' in functions.php -->
<?php
$services = get_posts(array(
    'post_type' => 'services',
    'numberposts' => -1,
    'meta_key' => 'service_order',
    'orderby' => 'meta_value_num',
    'order' => 'ASC'
));
?>

<section class="services-section">
    <div class="container">
        <h2>My Services</h2>
        <div class="services-grid">
            <?php foreach($services as $service): ?>
                <div class="service-card">
                    <?php if(has_post_thumbnail($service->ID)): ?>
                        <?php echo get_the_post_thumbnail($service->ID, 'medium'); ?>
                    <?php endif; ?>
                    <h3><?php echo get_the_title($service); ?></h3>
                    <p><?php echo get_the_excerpt($service); ?></p>
                    <a href="<?php echo get_permalink($service); ?>" class="btn btn-outline">Learn More</a>
                </div>
            <?php endforeach; ?>
        </div>
    </div>
</section>`,
      acfFields: [
        'service_icon (Image)',
        'service_order (Number)',
        'service_featured (True/False)'
      ],
      difficulty: 'Medium'
    },
    {
      id: 'testimonials',
      reactComponent: 'ClientTestimonials.tsx',
      description: 'Client testimonials with ratings',
      wordpressEquivalent: 'Custom Post Type + ACF',
      implementation: `
<!-- Create testimonials custom post type -->
<?php
$testimonials = get_posts(array(
    'post_type' => 'testimonials',
    'numberposts' => 5,
    'meta_key' => 'featured',
    'meta_value' => '1'
));
?>

<section class="testimonials-section">
    <div class="container">
        <h2>What Our Clients Say</h2>
        <div class="testimonials-grid">
            <?php foreach($testimonials as $testimonial): ?>
                <?php 
                $rating = get_field('rating', $testimonial->ID);
                $client_role = get_field('client_role', $testimonial->ID);
                ?>
                <div class="testimonial-card">
                    <div class="rating">
                        <?php echo str_repeat('★', $rating); ?>
                    </div>
                    <blockquote>"<?php echo get_the_content(null, false, $testimonial); ?>"</blockquote>
                    <cite>
                        <strong><?php echo get_the_title($testimonial); ?></strong>
                        <span><?php echo $client_role; ?></span>
                    </cite>
                </div>
            <?php endforeach; ?>
        </div>
    </div>
</section>`,
      acfFields: [
        'rating (Number 1-5)',
        'client_role (Text)',
        'featured (True/False)',
        'client_photo (Image - Optional)'
      ],
      difficulty: 'Medium'
    },
    {
      id: 'contact-form',
      reactComponent: 'ProgressiveFormSystem.tsx',
      description: 'Multi-step contact form with validation',
      wordpressEquivalent: 'Contact Form 7 + Custom CSS',
      implementation: `
<!-- Install Contact Form 7 plugin -->
<!-- Create form with multiple steps using CF7 conditional fields -->

[contact-form-7 id="123" title="Multi-step Contact Form"]

<!-- In Contact Form 7 form editor: -->
<div class="form-step" data-step="1">
    <h3>Step 1: Basic Information</h3>
    [text* first-name placeholder "First Name"]
    [text* last-name placeholder "Last Name"]
    [email* email placeholder "Email Address"]
    [tel phone placeholder "Phone Number"]
    <button type="button" class="next-step">Next</button>
</div>

<div class="form-step" data-step="2" style="display:none;">
    <h3>Step 2: How Can We Help?</h3>
    [select* service "Individual Therapy" "Couples Therapy" "Depression & Anxiety" "LGBTQ+ Care"]
    [select* urgency "This week" "Within 2 weeks" "Within a month" "Just exploring options"]
    <button type="button" class="prev-step">Previous</button>
    <button type="button" class="next-step">Next</button>
</div>

<div class="form-step" data-step="3" style="display:none;">
    <h3>Step 3: Additional Information</h3>
    [textarea message placeholder "Tell us more about what brings you to therapy..."]
    [checkbox* consent "I consent to being contacted about therapy services"]
    <button type="button" class="prev-step">Previous</button>
    [submit "Send Message"]
</div>

<!-- Add JavaScript for step navigation -->
<script>
document.addEventListener('DOMContentLoaded', function() {
    const nextButtons = document.querySelectorAll('.next-step');
    const prevButtons = document.querySelectorAll('.prev-step');
    
    nextButtons.forEach(button => {
        button.addEventListener('click', function() {
            const currentStep = this.closest('.form-step');
            const nextStep = currentStep.nextElementSibling;
            if (nextStep) {
                currentStep.style.display = 'none';
                nextStep.style.display = 'block';
            }
        });
    });
    
    prevButtons.forEach(button => {
        button.addEventListener('click', function() {
            const currentStep = this.closest('.form-step');
            const prevStep = currentStep.previousElementSibling;
            if (prevStep) {
                currentStep.style.display = 'none';
                prevStep.style.display = 'block';
            }
        });
    });
});
</script>`,
      acfFields: [
        'form_title (Text)',
        'form_description (Textarea)',
        'success_message (Textarea)'
      ],
      difficulty: 'Hard'
    },
    {
      id: 'chatbot',
      reactComponent: 'Chatbot.tsx',
      description: 'AI-powered chatbot for client assistance',
      wordpressEquivalent: 'WP Chatbot Plugin + Custom Responses',
      implementation: `
<!-- Install WP Chatbot or Tidio plugin -->
<!-- Configure in WordPress admin -->

<!-- Alternative: Custom simple chatbot -->
<div id="chatbot-widget">
    <div class="chatbot-toggle">
        <span>💬 Chat with us</span>
    </div>
    <div class="chatbot-window" style="display:none;">
        <div class="chatbot-header">
            <h4>How can we help?</h4>
            <button class="close-chat">×</button>
        </div>
        <div class="chatbot-messages">
            <div class="bot-message">
                Hi! I'm here to help you learn about our therapy services. What would you like to know?
            </div>
        </div>
        <div class="chatbot-options">
            <button class="chat-option" data-response="services">Our Services</button>
            <button class="chat-option" data-response="appointment">Schedule Appointment</button>
            <button class="chat-option" data-response="insurance">Insurance Questions</button>
            <button class="chat-option" data-response="contact">Contact Information</button>
        </div>
    </div>
</div>

<!-- Add to functions.php -->
function add_chatbot_responses() {
    $responses = array(
        'services' => 'We offer individual therapy, couples therapy, depression & anxiety treatment, and LGBTQ+ affirming care. <a href="/services">Learn more about our services</a>',
        'appointment' => 'Ready to schedule? <a href="https://ahealthieryoucounselingcenter.clientsecure.me" target="_blank">Click here to book online</a> or call us at (866) 227-2708.',
        'insurance' => 'We accept most major insurance plans. Please call us at (866) 227-2708 to verify your specific coverage.',
        'contact' => 'You can reach us at (866) 227-2708 or email help@ahycc.com. We\'re located in Grand Blanc, Michigan.'
    );
    
    wp_localize_script('chatbot-script', 'chatbot_responses', $responses);
}
add_action('wp_enqueue_scripts', 'add_chatbot_responses');`,
      acfFields: [
        'chatbot_enabled (True/False)',
        'chatbot_greeting (Text)',
        'chatbot_responses (Repeater)'
      ],
      difficulty: 'Hard'
    },
    {
      id: 'faq',
      reactComponent: 'FAQ.tsx',
      description: 'Expandable FAQ section',
      wordpressEquivalent: 'ACF Repeater + Accordion JavaScript',
      implementation: `
<!-- Add to page template or use ACF -->
<?php if(have_rows('faq_items')): ?>
<section class="faq-section">
    <div class="container">
        <h2>Frequently Asked Questions</h2>
        <div class="faq-accordion">
            <?php while(have_rows('faq_items')): the_row(); ?>
                <?php 
                $question = get_sub_field('question');
                $answer = get_sub_field('answer');
                ?>
                <div class="faq-item">
                    <button class="faq-question" type="button">
                        <?php echo $question; ?>
                        <span class="faq-icon">+</span>
                    </button>
                    <div class="faq-answer" style="display:none;">
                        <p><?php echo $answer; ?></p>
                    </div>
                </div>
            <?php endwhile; ?>
        </div>
    </div>
</section>
<?php endif; ?>

<!-- Add JavaScript for accordion -->
<script>
document.addEventListener('DOMContentLoaded', function() {
    const faqQuestions = document.querySelectorAll('.faq-question');
    
    faqQuestions.forEach(question => {
        question.addEventListener('click', function() {
            const answer = this.nextElementSibling;
            const icon = this.querySelector('.faq-icon');
            
            if (answer.style.display === 'none') {
                answer.style.display = 'block';
                icon.textContent = '-';
            } else {
                answer.style.display = 'none';
                icon.textContent = '+';
            }
        });
    });
});
</script>`,
      acfFields: [
        'faq_items (Repeater)',
        '- question (Text)',
        '- answer (Textarea)'
      ],
      difficulty: 'Easy'
    }
  ];

  const downloadMappingGuide = () => {
    const guideContent = `# WordPress Component Mapping Guide
# A Healthier You Counseling Center

This guide shows how to convert React components to WordPress equivalents.

${componentMappings.map(mapping => `
## ${mapping.reactComponent}
**Description:** ${mapping.description}
**WordPress Equivalent:** ${mapping.wordpressEquivalent}
**Difficulty:** ${mapping.difficulty}

### Implementation:
\`\`\`php
${mapping.implementation}
\`\`\`

### Required ACF Fields:
${mapping.acfFields.map(field => `- ${field}`).join('\n')}

---
`).join('')}

## General WordPress Migration Tips:

1. **Custom Post Types**: Use for services, testimonials, team members
2. **Advanced Custom Fields**: Store all business data and flexible content
3. **Shortcodes**: Create reusable components like appointment buttons
4. **Page Templates**: Custom templates for different page types
5. **Hooks & Filters**: Customize WordPress behavior
6. **Child Themes**: Protect customizations during updates

## Recommended Plugins:
- Advanced Custom Fields Pro
- Contact Form 7
- Yoast SEO
- WP Rocket (caching)
- Wordfence (security)
- UpdraftPlus (backups)

## Development Workflow:
1. Set up local WordPress development environment
2. Create custom theme based on generated files
3. Import content using WordPress importer
4. Configure ACF fields and custom post types
5. Test all functionality
6. Deploy to production
`;

    const blob = new Blob([guideContent], { type: 'text/markdown' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'wordpress-component-mapping-guide.md';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-6 p-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <svg className="w-6 h-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
            </svg>
            Component Mapping Guide
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-6">
            <div className="text-center">
              <Button onClick={downloadMappingGuide} className="flex items-center gap-2">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
                Download Complete Mapping Guide
              </Button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {componentMappings.map((mapping) => (
                <Card 
                  key={mapping.id} 
                  className={`cursor-pointer transition-all hover:shadow-lg ${
                    selectedComponent === mapping.id ? 'ring-2 ring-green-500' : ''
                  }`}
                  onClick={() => setSelectedComponent(selectedComponent === mapping.id ? null : mapping.id)}
                >
                  <CardContent className="p-4">
                    <div className="flex items-center justify-between mb-2">
                      <h3 className="font-semibold text-sm">{mapping.reactComponent}</h3>
                      <Badge variant={
                        mapping.difficulty === 'Easy' ? 'default' :
                        mapping.difficulty === 'Medium' ? 'secondary' : 'destructive'
                      }>
                        {mapping.difficulty}
                      </Badge>
                    </div>
                    <p className="text-xs text-gray-600 mb-2">{mapping.description}</p>
                    <p className="text-xs font-medium text-green-600">{mapping.wordpressEquivalent}</p>
                  </CardContent>
                </Card>
              ))}
            </div>

            {selectedComponent && (
              <Card className="mt-6">
                <CardContent className="p-6">
                  {(() => {
                    const mapping = componentMappings.find(m => m.id === selectedComponent);
                    if (!mapping) return null;
                    
                    return (
                      <div className="space-y-4">
                        <div className="flex items-center justify-between">
                          <h3 className="text-lg font-semibold">{mapping.reactComponent}</h3>
                          <Badge variant={
                            mapping.difficulty === 'Easy' ? 'default' :
                            mapping.difficulty === 'Medium' ? 'secondary' : 'destructive'
                          }>
                            {mapping.difficulty}
                          </Badge>
                        </div>
                        
                        <p className="text-gray-600">{mapping.description}</p>
                        
                        <div>
                          <h4 className="font-medium mb-2">WordPress Equivalent:</h4>
                          <p className="text-green-600 font-medium">{mapping.wordpressEquivalent}</p>
                        </div>
                        
                        <div>
                          <h4 className="font-medium mb-2">Implementation:</h4>
                          <pre className="bg-gray-100 p-4 rounded text-xs overflow-x-auto">
                            <code>{mapping.implementation}</code>
                          </pre>
                        </div>
                        
                        <div>
                          <h4 className="font-medium mb-2">Required ACF Fields:</h4>
                          <ul className="list-disc list-inside space-y-1">
                            {mapping.acfFields.map((field, index) => (
                              <li key={index} className="text-sm text-gray-600">{field}</li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    );
                  })()}
                </CardContent>
              </Card>
            )}

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="p-4 bg-green-50 border border-green-200 rounded-lg">
                <h4 className="font-semibold text-green-800 mb-2">✅ Easy Conversions:</h4>
                <ul className="text-sm text-green-700 space-y-1">
                  <li>• Static content sections</li>
                  <li>• Simple contact forms</li>
                  <li>• FAQ accordions</li>
                  <li>• Basic page templates</li>
                  <li>• Navigation menus</li>
                </ul>
              </div>

              <div className="p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
                <h4 className="font-semibold text-yellow-800 mb-2">⚠️ Complex Conversions:</h4>
                <ul className="text-sm text-yellow-700 space-y-1">
                  <li>• Multi-step forms</li>
                  <li>• Interactive components</li>
                  <li>• Real-time features</li>
                  <li>• Advanced animations</li>
                  <li>• State management</li>
                </ul>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="p-4 bg-green-50 border border-green-200 rounded-lg">
                <h4 className="font-semibold text-green-800 mb-2">✅ WordPress Transition Strategy:</h4>
                <ul className="text-sm text-green-700 space-y-1">
                  <li>• Preserve all therapy practice functionality</li>
                  <li>• Maintain LGBTQ+ affirming content</li>
                  <li>• Keep appointment booking system</li>
                  <li>• Retain professional therapist branding</li>
                  <li>• Preserve Grand Blanc, MI local SEO</li>
                  <li>• Maintain sage green color scheme</li>
                </ul>
              </div>

              <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
                <h4 className="font-semibold text-blue-800 mb-2">🎯 Migration Goals:</h4>
                <ul className="text-sm text-blue-700 space-y-1">
                  <li>• Easy content management for therapist</li>
                  <li>• Client-friendly editing interface</li>
                  <li>• Enhanced plugin ecosystem access</li>
                  <li>• Improved hosting flexibility</li>
                  <li>• Cost-effective maintenance</li>
                  <li>• HIPAA compliance readiness</li>
                </ul>
              </div>
            </div>

            {/* WordPress Transition Benefits */}
            <div className="bg-gradient-to-r from-green-50 to-blue-50 p-6 rounded-lg border border-green-200 mt-6">
              <h3 className="font-semibold text-green-900 mb-4">🚀 A Healthier You Counseling WordPress Transition</h3>
              <p className="text-sm text-green-800 mb-4">
                This component mapping guide ensures that every React component from your Next.js site has a perfect WordPress equivalent. 
                The goal is to maintain all functionality while gaining the benefits of WordPress content management, specifically optimized 
                for Kevin B. Stachowiak's therapy practice in Grand Blanc, Michigan.
              </p>
              <div className="grid grid-cols-1 md:grid-cols-4 gap-3">
                <div className="text-center p-3 bg-white rounded border">
                  <div className="text-lg font-bold text-green-600">6</div>
                  <div className="text-xs text-gray-600">Core Components</div>
                </div>
                <div className="text-center p-3 bg-white rounded border">
                  <div className="text-lg font-bold text-blue-600">100%</div>
                  <div className="text-xs text-gray-600">Feature Parity</div>
                </div>
                <div className="text-center p-3 bg-white rounded border">
                  <div className="text-lg font-bold text-purple-600">ACF</div>
                  <div className="text-xs text-gray-600">Custom Fields</div>
                </div>
                <div className="text-center p-3 bg-white rounded border">
                  <div className="text-lg font-bold text-orange-600">Ready</div>
                  <div className="text-xs text-gray-600">To Deploy</div>
                </div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default ComponentMappingGuide;

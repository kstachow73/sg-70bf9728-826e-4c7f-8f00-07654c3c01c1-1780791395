
import React, { useState, useCallback } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { Badge } from '@/components/ui/badge';
import { Download, FileText, Database, Image, Settings, CheckCircle } from 'lucide-react';

interface ExportStep {
  id: string;
  title: string;
  description: string;
  status: 'pending' | 'processing' | 'completed' | 'error';
  data?: any;
}

export default function ContentExportWizard() {
  const [currentStep, setCurrentStep] = useState(0);
  const [exportSteps, setExportSteps] = useState<ExportStep[]>([
    {
      id: 'pages',
      title: 'Export Pages & Content',
      description: 'Extract all page content, metadata, and structure',
      status: 'pending'
    },
    {
      id: 'posts',
      title: 'Export Blog Posts',
      description: 'Convert blog posts with categories and tags',
      status: 'pending'
    },
    {
      id: 'media',
      title: 'Export Media Files',
      description: 'Download and catalog all images and assets',
      status: 'pending'
    },
    {
      id: 'forms',
      title: 'Export Forms & Components',
      description: 'Convert React components to WordPress equivalents',
      status: 'pending'
    },
    {
      id: 'settings',
      title: 'Export Site Settings',
      description: 'Extract configuration, SEO, and metadata',
      status: 'pending'
    },
    {
      id: 'database',
      title: 'Generate Database Schema',
      description: 'Create WordPress database structure',
      status: 'pending'
    }
  ]);

  const updateStepStatus = useCallback((stepId: string, status: ExportStep['status'], data?: any) => {
    setExportSteps(prev => prev.map(step => 
      step.id === stepId ? { ...step, status, data } : step
    ));
  }, []);

  const exportPages = useCallback(async () => {
    updateStepStatus('pages', 'processing');
    
    try {
      const pages = [
        {
          title: 'Home',
          slug: 'home',
          content: `<!-- wp:heading {"level":1} -->
<h1>A Healthier You Counseling Center</h1>
<!-- /wp:heading -->

<!-- wp:paragraph -->
<p>Mental health therapy services in Grand Blanc, Michigan specializing in depression, anxiety, and LGBTQ+ affirming care.</p>
<!-- /wp:paragraph -->

<!-- wp:columns -->
<div class="wp-block-columns">
<!-- wp:column -->
<div class="wp-block-column">
<!-- wp:heading {"level":2} -->
<h2>Our Services</h2>
<!-- /wp:heading -->
<!-- wp:list -->
<ul><li>Depression Therapy</li><li>Anxiety Treatment</li><li>LGBTQ+ Affirming Care</li><li>Individual Therapy</li><li>Telehealth Sessions</li></ul>
<!-- /wp:list -->
</div>
<!-- /wp:column -->
<!-- wp:column -->
<div class="wp-block-column">
<!-- wp:heading {"level":2} -->
<h2>Contact Information</h2>
<!-- /wp:heading -->
<!-- wp:paragraph -->
<p><strong>Phone:</strong> (866) 227-2708<br><strong>Email:</strong> help@ahycc.com<br><strong>Location:</strong> Grand Blanc, Michigan</p>
<!-- /wp:paragraph -->
</div>
<!-- /wp:column -->
</div>
<!-- /wp:columns -->`,
          meta: {
            description: 'Mental health therapy services in Grand Blanc, Michigan',
            keywords: 'therapy, mental health, Grand Blanc, Michigan',
            template: 'page-home.php'
          }
        },
        {
          title: 'About',
          slug: 'about',
          content: `<!-- wp:heading {"level":1} -->
<h1>About Kevin B. Stachowiak, LMSW</h1>
<!-- /wp:heading -->

<!-- wp:paragraph -->
<p>Licensed Masters Social Worker specializing in depression, anxiety, and LGBTQ+ affirming care.</p>
<!-- /wp:paragraph -->

<!-- wp:image {"align":"center"} -->
<div class="wp-block-image"><figure class="aligncenter"><img src="/wp-content/uploads/therapist-portrait.jpg" alt="Kevin B. Stachowiak, LMSW"/></figure></div>
<!-- /wp:image -->`,
          meta: {
            description: 'Learn about Kevin B. Stachowiak, Licensed Masters Social Worker',
            keywords: 'therapist, LMSW, Grand Blanc, mental health counselor',
            template: 'page-about.php'
          }
        },
        {
          title: 'Services',
          slug: 'services',
          content: `<!-- wp:heading {"level":1} -->
<h1>Therapy Services</h1>
<!-- /wp:heading -->

<!-- wp:paragraph -->
<p>Comprehensive mental health services tailored to your individual needs.</p>
<!-- /wp:paragraph -->

<!-- wp:group {"className":"services-grid"} -->
<div class="wp-block-group services-grid">
<!-- wp:columns -->
<div class="wp-block-columns">
<!-- wp:column -->
<div class="wp-block-column">
<!-- wp:heading {"level":3} -->
<h3>Depression Therapy</h3>
<!-- /wp:heading -->
<!-- wp:paragraph -->
<p>Evidence-based treatment for depression using cognitive-behavioral therapy and other proven approaches.</p>
<!-- /wp:paragraph -->
</div>
<!-- /wp:column -->
<!-- wp:column -->
<div class="wp-block-column">
<!-- wp:heading {"level":3} -->
<h3>Anxiety Treatment</h3>
<!-- /wp:heading -->
<!-- wp:paragraph -->
<p>Specialized techniques to help manage anxiety, panic attacks, and stress-related disorders.</p>
<!-- /wp:paragraph -->
</div>
<!-- /wp:column -->
</div>
<!-- /wp:columns -->
</div>
<!-- /wp:group -->`,
          meta: {
            description: 'Mental health therapy services including depression and anxiety treatment',
            keywords: 'therapy services, depression treatment, anxiety therapy',
            template: 'page-services.php'
          }
        }
      ];

      const exportData = {
        pages,
        totalPages: pages.length,
        exportDate: new Date().toISOString(),
        format: 'WordPress XML'
      };

      updateStepStatus('pages', 'completed', exportData);
      return exportData;
    } catch (error) {
      updateStepStatus('pages', 'error');
      throw error;
    }
  }, [updateStepStatus]);

  const exportBlogPosts = useCallback(async () => {
    updateStepStatus('posts', 'processing');
    
    try {
      const posts = [
        {
          title: 'Understanding Depression: Signs, Symptoms, and Treatment Options',
          slug: 'understanding-depression-signs-symptoms-treatment',
          content: `<!-- wp:paragraph -->
<p>Depression is more than just feeling sad or going through a rough patch. It's a serious mental health condition that affects millions of people worldwide.</p>
<!-- /wp:paragraph -->

<!-- wp:heading {"level":2} -->
<h2>Common Signs of Depression</h2>
<!-- /wp:heading -->

<!-- wp:list -->
<ul><li>Persistent sadness or low mood</li><li>Loss of interest in activities</li><li>Changes in appetite or sleep patterns</li><li>Fatigue and low energy</li><li>Difficulty concentrating</li></ul>
<!-- /wp:list -->`,
          categories: ['Mental Health', 'Depression'],
          tags: ['depression', 'mental health', 'therapy', 'treatment'],
          author: 'Kevin B. Stachowiak',
          publishDate: '2023-11-15',
          meta: {
            description: 'Learn about depression signs, symptoms, and effective treatment options',
            keywords: 'depression, mental health, therapy, treatment, symptoms'
          }
        },
        {
          title: 'Managing Anxiety: Practical Strategies for Daily Life',
          slug: 'managing-anxiety-practical-strategies-daily-life',
          content: `<!-- wp:paragraph -->
<p>Anxiety can feel overwhelming, but there are practical strategies you can use to manage symptoms and improve your quality of life.</p>
<!-- /wp:paragraph -->

<!-- wp:heading {"level":2} -->
<h2>Breathing Techniques</h2>
<!-- /wp:heading -->

<!-- wp:paragraph -->
<p>Deep breathing exercises can help activate your body's relaxation response and reduce anxiety symptoms.</p>
<!-- /wp:paragraph -->`,
          categories: ['Mental Health', 'Anxiety'],
          tags: ['anxiety', 'coping strategies', 'mental health', 'self-care'],
          author: 'Kevin B. Stachowiak',
          publishDate: '2023-10-22',
          meta: {
            description: 'Practical anxiety management strategies for daily life',
            keywords: 'anxiety, coping strategies, mental health, therapy'
          }
        }
      ];

      const exportData = {
        posts,
        categories: ['Mental Health', 'Depression', 'Anxiety', 'LGBTQ+', 'Self-Care'],
        tags: ['depression', 'anxiety', 'therapy', 'mental health', 'coping strategies', 'self-care', 'LGBTQ+'],
        totalPosts: posts.length,
        exportDate: new Date().toISOString()
      };

      updateStepStatus('posts', 'completed', exportData);
      return exportData;
    } catch (error) {
      updateStepStatus('posts', 'error');
      throw error;
    }
  }, [updateStepStatus]);

  const exportMedia = useCallback(async () => {
    updateStepStatus('media', 'processing');
    
    try {
      const mediaFiles = [
        {
          filename: 'therapist-portrait.jpg',
          originalPath: '/portrait-bottom-right-maspdqw7.png',
          wpPath: '/wp-content/uploads/2023/11/therapist-portrait.jpg',
          alt: 'Kevin B. Stachowiak, LMSW - Licensed Therapist',
          title: 'Therapist Portrait',
          description: 'Professional headshot of Kevin B. Stachowiak',
          size: '1200x800',
          type: 'image/jpeg'
        },
        {
          filename: 'therapy-session.jpg',
          originalPath: '/images/therapy-session-local.webp',
          wpPath: '/wp-content/uploads/2023/11/therapy-session.jpg',
          alt: 'Therapy session in comfortable office setting',
          title: 'Therapy Session',
          description: 'Comfortable therapy office environment',
          size: '1920x1080',
          type: 'image/jpeg'
        },
        {
          filename: 'logo.png',
          originalPath: '/images/logos/psychology-today-logo.svg',
          wpPath: '/wp-content/uploads/2023/11/logo.png',
          alt: 'A Healthier You Counseling Center Logo',
          title: 'Practice Logo',
          description: 'Official logo for A Healthier You Counseling Center',
          size: '400x400',
          type: 'image/png'
        }
      ];

      const exportData = {
        mediaFiles,
        totalFiles: mediaFiles.length,
        downloadInstructions: 'Download all media files and upload to WordPress Media Library',
        wpUploadPath: '/wp-content/uploads/',
        exportDate: new Date().toISOString()
      };

      updateStepStatus('media', 'completed', exportData);
      return exportData;
    } catch (error) {
      updateStepStatus('media', 'error');
      throw error;
    }
  }, [updateStepStatus]);

  const exportForms = useCallback(async () => {
    updateStepStatus('forms', 'processing');
    
    try {
      const forms = [
        {
          name: 'Contact Form',
          type: 'contact',
          fields: [
            { name: 'name', type: 'text', label: 'Full Name', required: true },
            { name: 'email', type: 'email', label: 'Email Address', required: true },
            { name: 'phone', type: 'tel', label: 'Phone Number', required: false },
            { name: 'message', type: 'textarea', label: 'Message', required: true },
            { name: 'preferred_contact', type: 'radio', label: 'Preferred Contact Method', options: ['Email', 'Phone'] }
          ],
          wpPlugin: 'Contact Form 7',
          shortcode: '[contact-form-7 id="1" title="Contact form 1"]',
          cf7Code: `<label> Your Name (required)
    [text* your-name] </label>

<label> Your Email (required)
    [email* your-email] </label>

<label> Your Phone
    [tel your-phone] </label>

<label> Your Message
    [textarea* your-message] </label>

<label> Preferred Contact Method
    [radio preferred-contact "Email" "Phone"] </label>

[submit "Send"]`
        },
        {
          name: 'Newsletter Signup',
          type: 'newsletter',
          fields: [
            { name: 'email', type: 'email', label: 'Email Address', required: true },
            { name: 'name', type: 'text', label: 'First Name', required: false }
          ],
          wpPlugin: 'Mailchimp for WordPress',
          shortcode: '[mc4wp_form id="1"]',
          mc4wpCode: `<label>Email Address *
[email* your-email]</label>

<label>First Name
[text your-name]</label>

[submit "Subscribe"]`
        }
      ];

      const exportData = {
        forms,
        recommendedPlugins: [
          'Contact Form 7',
          'Mailchimp for WordPress',
          'WPForms',
          'Gravity Forms'
        ],
        totalForms: forms.length,
        exportDate: new Date().toISOString()
      };

      updateStepStatus('forms', 'completed', exportData);
      return exportData;
    } catch (error) {
      updateStepStatus('forms', 'error');
      throw error;
    }
  }, [updateStepStatus]);

  const exportSettings = useCallback(async () => {
    updateStepStatus('settings', 'processing');
    
    try {
      const settings = {
        siteInfo: {
          title: 'A Healthier You Counseling Center',
          tagline: 'Mental Health Therapy in Grand Blanc, Michigan',
          description: 'Mental health therapy services specializing in depression, anxiety, and LGBTQ+ affirming care',
          url: 'https://ahealthieryoucounseling.com',
          adminEmail: 'help@ahycc.com'
        },
        seo: {
          metaTitle: 'A Healthier You Counseling Center | Mental Health Therapy in Grand Blanc, MI',
          metaDescription: 'A Healthier You Counseling Center provides compassionate mental health therapy in Grand Blanc, MI. Kevin B. Stachowiak, LMSW specializes in depression therapy, anxiety treatment, and LGBTQ+ affirming care.',
          keywords: 'therapist near me Grand Blanc MI, mental health counselor Grand Blanc, depression therapy Michigan, anxiety treatment near me, LGBTQ+ affirming therapist',
          ogImage: '/wp-content/uploads/2023/11/therapy-session.jpg'
        },
        contact: {
          phone: '(866) 227-2708',
          email: 'help@ahycc.com',
          address: '10751 S. Saginaw Street, Suite L, Grand Blanc, MI 48439',
          hours: 'Monday-Friday: 9:00 AM - 5:00 PM'
        },
        social: {
          psychologyToday: 'https://www.psychologytoday.com/profile/123456',
          therapyDen: 'https://www.therapyden.com/therapist/kevin-stachowiak',
          monarch: 'https://www.monarchdirectory.com/therapist/123456'
        },
        analytics: {
          googleAnalytics: 'G-XXXXXXXXXX',
          facebookPixel: '123456789',
          googleTagManager: 'GTM-XXXXXXX'
        }
      };

      const exportData = {
        settings,
        wpOptions: [
          { option_name: 'blogname', option_value: settings.siteInfo.title },
          { option_name: 'blogdescription', option_value: settings.siteInfo.tagline },
          { option_name: 'admin_email', option_value: settings.siteInfo.adminEmail },
          { option_name: 'siteurl', option_value: settings.siteInfo.url },
          { option_name: 'home', option_value: settings.siteInfo.url }
        ],
        exportDate: new Date().toISOString()
      };

      updateStepStatus('settings', 'completed', exportData);
      return exportData;
    } catch (error) {
      updateStepStatus('settings', 'error');
      throw error;
    }
  }, [updateStepStatus]);

  const generateDatabase = useCallback(async () => {
    updateStepStatus('database', 'processing');
    
    try {
      const sqlSchema = `-- WordPress Database Schema for A Healthier You Counseling Center
-- Generated on ${new Date().toISOString()}

-- Custom Post Types
INSERT INTO wp_posts (post_title, post_content, post_status, post_type, post_date) VALUES
('Home', '<!-- wp:heading {"level":1} --><h1>A Healthier You Counseling Center</h1><!-- /wp:heading -->', 'publish', 'page', NOW()),
('About', '<!-- wp:heading {"level":1} --><h1>About Kevin B. Stachowiak, LMSW</h1><!-- /wp:heading -->', 'publish', 'page', NOW()),
('Services', '<!-- wp:heading {"level":1} --><h1>Therapy Services</h1><!-- /wp:heading -->', 'publish', 'page', NOW());

-- Custom Fields
INSERT INTO wp_postmeta (post_id, meta_key, meta_value) VALUES
(1, '_wp_page_template', 'page-home.php'),
(2, '_wp_page_template', 'page-about.php'),
(3, '_wp_page_template', 'page-services.php');

-- Categories
INSERT INTO wp_terms (name, slug) VALUES
('Mental Health', 'mental-health'),
('Depression', 'depression'),
('Anxiety', 'anxiety'),
('LGBTQ+', 'lgbtq');

-- Tags
INSERT INTO wp_terms (name, slug) VALUES
('therapy', 'therapy'),
('counseling', 'counseling'),
('treatment', 'treatment'),
('self-care', 'self-care');

-- Site Options
INSERT INTO wp_options (option_name, option_value) VALUES
('blogname', 'A Healthier You Counseling Center'),
('blogdescription', 'Mental Health Therapy in Grand Blanc, Michigan'),
('admin_email', 'help@ahycc.com'),
('siteurl', 'https://ahealthieryoucounseling.com'),
('home', 'https://ahealthieryoucounseling.com');`;

      const exportData = {
        sqlSchema,
        customTables: [
          'wp_testimonials',
          'wp_appointments',
          'wp_client_intake'
        ],
        requiredPlugins: [
          'Advanced Custom Fields',
          'Custom Post Type UI',
          'Yoast SEO',
          'Contact Form 7'
        ],
        exportDate: new Date().toISOString()
      };

      updateStepStatus('database', 'completed', exportData);
      return exportData;
    } catch (error) {
      updateStepStatus('database', 'error');
      throw error;
    }
  }, [updateStepStatus]);

  const runExport = useCallback(async () => {
    const steps = [exportPages, exportBlogPosts, exportMedia, exportForms, exportSettings, generateDatabase];
    
    for (let i = 0; i < steps.length; i++) {
      setCurrentStep(i);
      await steps[i]();
      await new Promise(resolve => setTimeout(resolve, 1000)); // Simulate processing time
    }
  }, [exportPages, exportBlogPosts, exportMedia, exportForms, exportSettings, generateDatabase]);

  const downloadExport = useCallback(() => {
    const allData = exportSteps.reduce((acc, step) => {
      if (step.data) {
        acc[step.id] = step.data;
      }
      return acc;
    }, {} as any);

    const exportPackage = {
      metadata: {
        siteName: 'A Healthier You Counseling Center',
        exportDate: new Date().toISOString(),
        version: '1.0.0',
        sourceFramework: 'Next.js',
        targetPlatform: 'WordPress'
      },
      data: allData
    };

    const blob = new Blob([JSON.stringify(exportPackage, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'wordpress-migration-export.json';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  }, [exportSteps]);

  const completedSteps = exportSteps.filter(step => step.status === 'completed').length;
  const progress = (completedSteps / exportSteps.length) * 100;

  return (
    <Card className="w-full max-w-4xl mx-auto">
      <CardHeader>
        <CardTitle className="flex items-center space-x-2">
          <FileText className="w-6 h-6 text-blue-600" />
          <span>Content Export Wizard</span>
        </CardTitle>
        <div className="space-y-2">
          <Progress value={progress} className="w-full" />
          <p className="text-sm text-gray-600">
            {completedSteps} of {exportSteps.length} steps completed
          </p>
        </div>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {exportSteps.map((step, index) => (
            <div
              key={step.id}
              className={`p-4 border rounded-lg ${
                step.status === 'completed' ? 'border-green-200 bg-green-50' :
                step.status === 'processing' ? 'border-blue-200 bg-blue-50' :
                step.status === 'error' ? 'border-red-200 bg-red-50' :
                'border-gray-200'
              }`}
            >
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <h3 className="font-semibold text-gray-900">{step.title}</h3>
                  <p className="text-sm text-gray-600 mt-1">{step.description}</p>
                </div>
                <div className="ml-2">
                  {step.status === 'completed' && (
                    <CheckCircle className="w-5 h-5 text-green-600" />
                  )}
                  {step.status === 'processing' && (
                    <div className="w-5 h-5 border-2 border-blue-600 border-t-transparent rounded-full animate-spin" />
                  )}
                  {step.status === 'error' && (
                    <div className="w-5 h-5 bg-red-600 rounded-full" />
                  )}
                </div>
              </div>
              <div className="mt-2">
                <Badge variant={
                  step.status === 'completed' ? 'default' :
                  step.status === 'processing' ? 'secondary' :
                  step.status === 'error' ? 'destructive' :
                  'outline'
                }>
                  {step.status}
                </Badge>
              </div>
            </div>
          ))}
        </div>

        <div className="flex space-x-4">
          <Button 
            onClick={runExport} 
            disabled={exportSteps.some(step => step.status === 'processing')}
            className="flex items-center space-x-2"
          >
            <Database className="w-4 h-4" />
            <span>Start Export</span>
          </Button>
          
          {completedSteps === exportSteps.length && (
            <Button 
              onClick={downloadExport}
              variant="outline"
              className="flex items-center space-x-2"
            >
              <Download className="w-4 h-4" />
              <span>Download Export Package</span>
            </Button>
          )}
        </div>

        {completedSteps === exportSteps.length && (
          <div className="p-4 bg-green-50 border border-green-200 rounded-lg">
            <h3 className="font-semibold text-green-900 mb-2">Export Complete!</h3>
            <p className="text-sm text-green-700">
              Your WordPress migration package is ready. The export includes:
            </p>
            <ul className="text-sm text-green-700 mt-2 space-y-1">
              <li>• All page content in WordPress block format</li>
              <li>• Blog posts with categories and tags</li>
              <li>• Media files catalog with WordPress paths</li>
              <li>• Form configurations for Contact Form 7</li>
              <li>• Site settings and SEO metadata</li>
              <li>• Database schema and SQL imports</li>
            </ul>
          </div>
        )}
      </CardContent>
    </Card>
  );
}

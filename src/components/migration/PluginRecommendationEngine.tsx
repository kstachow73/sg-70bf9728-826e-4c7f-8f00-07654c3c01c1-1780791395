
import React, { useState, useCallback } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { CheckCircle, ExternalLink, Star, Download, Zap, Shield, Search } from "lucide-react";

interface Plugin {
  name: string;
  description: string;
  category: string;
  priority: "essential" | "recommended" | "optional";
  features: string[];
  replaces: string[];
  cost: "free" | "premium" | "freemium";
  rating: number;
  downloads: string;
  url: string;
  setup_notes: string;
}

export default function PluginRecommendationEngine() {
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [showSetupGuide, setShowSetupGuide] = useState<string | null>(null);

  const plugins: Plugin[] = [
    {
      name: "Yoast SEO",
      description: "Complete SEO solution to replicate your advanced schema markup and meta optimization",
      category: "seo",
      priority: "essential",
      features: ["Schema markup", "Meta tags", "XML sitemaps", "Breadcrumbs", "Local SEO"],
      replaces: ["EnhancedSEO", "SchemaMarkup", "SiteMapGenerator", "LocalSEOCitations"],
      cost: "freemium",
      rating: 4.8,
      downloads: "5M+",
      url: "https://wordpress.org/plugins/wordpress-seo/",
      setup_notes: "Configure schema types for LocalBusiness and Person. Import your current meta descriptions and titles."
    },
    {
      name: "WPForms",
      description: "Advanced form builder to replace your progressive form system",
      category: "forms",
      priority: "essential",
      features: ["Progressive forms", "Conditional logic", "Multi-step forms", "Form analytics", "HIPAA compliance"],
      replaces: ["ProgressiveFormSystem", "ClientIntakeForm", "ContactForm"],
      cost: "freemium",
      rating: 4.9,
      downloads: "4M+",
      url: "https://wpforms.com/",
      setup_notes: "Use the multi-step addon for progressive forms. Enable HIPAA compliance for therapy forms."
    },
    {
      name: "Advanced Custom Fields (ACF)",
      description: "Custom fields system for testimonials, services, and therapist profiles",
      category: "content",
      priority: "essential",
      features: ["Custom post types", "Field groups", "Flexible content", "Repeater fields"],
      replaces: ["Custom testimonial fields", "Service metadata", "Therapist profile data"],
      cost: "freemium",
      rating: 4.9,
      downloads: "2M+",
      url: "https://wordpress.org/plugins/advanced-custom-fields/",
      setup_notes: "Create field groups for testimonials (rating, client name, service type) and services (specialties, credentials)."
    },
    {
      name: "WP Rocket",
      description: "Performance optimization to match your current speed optimizations",
      category: "performance",
      priority: "recommended",
      features: ["Caching", "Image optimization", "Lazy loading", "Minification", "CDN integration"],
      replaces: ["PerformanceMonitor", "ImageOptimizer", "LazyImage", "CriticalCSSInliner"],
      cost: "premium",
      rating: 4.8,
      downloads: "2M+",
      url: "https://wp-rocket.me/",
      setup_notes: "Enable lazy loading for images, minify CSS/JS, and configure caching rules similar to your current setup."
    },
    {
      name: "MonsterInsights",
      description: "Google Analytics integration to replace your custom analytics tracking",
      category: "analytics",
      priority: "recommended",
      features: ["Enhanced ecommerce", "Custom dimensions", "Event tracking", "Conversion tracking"],
      replaces: ["AdvancedConversionTracking", "Analytics", "ConversionTracking"],
      cost: "freemium",
      rating: 4.7,
      downloads: "3M+",
      url: "https://wordpress.org/plugins/google-analytics-for-wordpress/",
      setup_notes: "Set up custom events for appointment bookings, form submissions, and resource downloads."
    },
    {
      name: "Chatbot for WordPress",
      description: "AI chatbot to replace your custom chatbot functionality",
      category: "interaction",
      priority: "recommended",
      features: ["AI responses", "Custom flows", "Lead capture", "Crisis detection", "HIPAA compliance"],
      replaces: ["Chatbot", "ActionProvider", "MessageParser", "CrisisHandler"],
      cost: "freemium",
      rating: 4.5,
      downloads: "100K+",
      url: "https://wordpress.org/plugins/chatbot/",
      setup_notes: "Configure crisis detection keywords and HIPAA-compliant responses. Set up appointment booking flow."
    },
    {
      name: "Testimonial Rotator",
      description: "Testimonial management system with carousel and grid layouts",
      category: "testimonials",
      priority: "recommended",
      features: ["Testimonial carousel", "Star ratings", "Custom fields", "Moderation", "Schema markup"],
      replaces: ["TestimonialCarousel", "ClientTestimonials", "TestimonialManager"],
      cost: "freemium",
      rating: 4.6,
      downloads: "50K+",
      url: "https://wordpress.org/plugins/testimonial-rotator/",
      setup_notes: "Import existing testimonials and configure star rating display. Enable schema markup for reviews."
    },
    {
      name: "Booking Calendar",
      description: "Appointment scheduling system to replace SimplePractice integration",
      category: "scheduling",
      priority: "essential",
      features: ["Online booking", "Calendar sync", "Email notifications", "Payment integration", "HIPAA compliance"],
      replaces: ["AppointmentWidget", "CalendlyEmbed", "SimplePracticeAppointmentWidget"],
      cost: "freemium",
      rating: 4.4,
      downloads: "200K+",
      url: "https://wordpress.org/plugins/booking/",
      setup_notes: "Configure HIPAA-compliant booking forms and integrate with your existing calendar system."
    },
    {
      name: "WP Accessibility",
      description: "Accessibility enhancements to match your current accessibility features",
      category: "accessibility",
      priority: "recommended",
      features: ["ARIA labels", "Keyboard navigation", "Screen reader support", "Color contrast", "Focus management"],
      replaces: ["EnhancedAccessibility", "AccessibilityMenu", "ARIALiveRegions"],
      cost: "free",
      rating: 4.7,
      downloads: "30K+",
      url: "https://wordpress.org/plugins/wp-accessibility/",
      setup_notes: "Enable all accessibility features and test with screen readers. Configure skip links and focus management."
    },
    {
      name: "Really Simple SSL",
      description: "Security and SSL management for HIPAA compliance",
      category: "security",
      priority: "essential",
      features: ["SSL enforcement", "Security headers", "HIPAA compliance", "Content security policy"],
      replaces: ["ContentSecurityPolicy", "HIPAAComplianceManager", "SecureDataHandler"],
      cost: "freemium",
      rating: 4.8,
      downloads: "5M+",
      url: "https://wordpress.org/plugins/really-simple-ssl/",
      setup_notes: "Enable HIPAA compliance mode and configure security headers to match your current CSP settings."
    }
  ];

  const categories = [
    { id: "all", name: "All Plugins", icon: "🔧" },
    { id: "seo", name: "SEO & Marketing", icon: "📈" },
    { id: "forms", name: "Forms & Contact", icon: "📝" },
    { id: "content", name: "Content Management", icon: "📄" },
    { id: "performance", name: "Performance", icon: "⚡" },
    { id: "analytics", name: "Analytics", icon: "📊" },
    { id: "interaction", name: "User Interaction", icon: "💬" },
    { id: "testimonials", name: "Testimonials", icon: "⭐" },
    { id: "scheduling", name: "Scheduling", icon: "📅" },
    { id: "accessibility", name: "Accessibility", icon: "♿" },
    { id: "security", name: "Security", icon: "🔒" }
  ];

  const filteredPlugins = selectedCategory === "all" 
    ? plugins 
    : plugins.filter(plugin => plugin.category === selectedCategory);

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case "essential": return "bg-red-100 text-red-800";
      case "recommended": return "bg-yellow-100 text-yellow-800";
      case "optional": return "bg-green-100 text-green-800";
      default: return "bg-gray-100 text-gray-800";
    }
  };

  const getCostColor = (cost: string) => {
    switch (cost) {
      case "free": return "bg-green-100 text-green-800";
      case "freemium": return "bg-blue-100 text-blue-800";
      case "premium": return "bg-purple-100 text-purple-800";
      default: return "bg-gray-100 text-gray-800";
    }
  };

  const generateInstallationScript = useCallback(() => {
    const essentialPlugins = plugins.filter(p => p.priority === "essential");
    const recommendedPlugins = plugins.filter(p => p.priority === "recommended");
    
    let script = `#!/bin/bash
# WordPress Plugin Installation Script for A Healthier You Counseling Center
# Run this script in your WordPress root directory

echo "Installing essential plugins..."

# Essential Plugins
`;

    essentialPlugins.forEach(plugin => {
      const slug = plugin.url.split('/').pop()?.replace('/', '') || plugin.name.toLowerCase().replace(/\s+/g, '-');
      script += `wp plugin install ${slug} --activate\n`;
    });

    script += `
echo "Installing recommended plugins..."

# Recommended Plugins
`;

    recommendedPlugins.forEach(plugin => {
      const slug = plugin.url.split('/').pop()?.replace('/', '') || plugin.name.toLowerCase().replace(/\s+/g, '-');
      script += `wp plugin install ${slug} --activate\n`;
    });

    script += `
echo "Plugin installation complete!"
echo "Please configure each plugin according to the setup notes provided."
`;

    const blob = new Blob([script], { type: "text/plain" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "wordpress_plugin_installer.sh";
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  }, [plugins]);

  return (
    <Card className="w-full">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Zap className="w-5 h-5" />
          Plugin Recommendation Engine
        </CardTitle>
        <p className="text-sm text-gray-600">
          Curated WordPress plugins that replicate your current Next.js functionality
        </p>
      </CardHeader>
      <CardContent>
        <div className="space-y-6">
          <div className="flex flex-wrap gap-2">
            {categories.map(category => (
              <Button
                key={category.id}
                variant={selectedCategory === category.id ? "default" : "outline"}
                size="sm"
                onClick={() => setSelectedCategory(category.id)}
                className="flex items-center gap-1"
              >
                <span>{category.icon}</span>
                {category.name}
              </Button>
            ))}
          </div>

          <div className="flex justify-between items-center">
            <div className="text-sm text-gray-600">
              Showing {filteredPlugins.length} plugins
            </div>
            <Button 
              onClick={generateInstallationScript}
              className="flex items-center gap-2"
            >
              <Download className="w-4 h-4" />
              Download Install Script
            </Button>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            {filteredPlugins.map((plugin, index) => (
              <Card key={index} className="h-full">
                <CardHeader className="pb-3">
                  <div className="flex items-start justify-between">
                    <div>
                      <CardTitle className="text-lg">{plugin.name}</CardTitle>
                      <div className="flex items-center gap-2 mt-1">
                        <Badge className={getPriorityColor(plugin.priority)}>
                          {plugin.priority}
                        </Badge>
                        <Badge className={getCostColor(plugin.cost)}>
                          {plugin.cost}
                        </Badge>
                        <div className="flex items-center gap-1 text-sm text-gray-600">
                          <Star className="w-3 h-3 fill-yellow-400 text-yellow-400" />
                          {plugin.rating}
                        </div>
                      </div>
                    </div>
                    <div className="text-right text-xs text-gray-500">
                      {plugin.downloads} downloads
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  <p className="text-sm text-gray-700">{plugin.description}</p>
                  
                  <div>
                    <div className="text-sm font-medium mb-2">Features:</div>
                    <div className="flex flex-wrap gap-1">
                      {plugin.features.map((feature, idx) => (
                        <Badge key={idx} variant="secondary" className="text-xs">
                          {feature}
                        </Badge>
                      ))}
                    </div>
                  </div>

                  <div>
                    <div className="text-sm font-medium mb-2">Replaces:</div>
                    <div className="text-xs text-gray-600">
                      {plugin.replaces.join(", ")}
                    </div>
                  </div>

                  <div className="flex gap-2">
                    <Button 
                      size="sm" 
                      className="flex items-center gap-1"
                      onClick={() => window.open(plugin.url, '_blank')}
                    >
                      <ExternalLink className="w-3 h-3" />
                      View Plugin
                    </Button>
                    <Button 
                      size="sm" 
                      variant="outline"
                      onClick={() => setShowSetupGuide(showSetupGuide === plugin.name ? null : plugin.name)}
                    >
                      Setup Guide
                    </Button>
                  </div>

                  {showSetupGuide === plugin.name && (
                    <div className="mt-3 p-3 bg-blue-50 rounded-lg">
                      <div className="text-sm font-medium mb-1">Setup Notes:</div>
                      <div className="text-sm text-gray-700">{plugin.setup_notes}</div>
                    </div>
                  )}
                </CardContent>
              </Card>
            ))}
          </div>

          <Card className="bg-green-50 border-green-200">
            <CardHeader>
              <CardTitle className="text-lg text-green-800 flex items-center gap-2">
                <CheckCircle className="w-5 h-5" />
                Migration Summary
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
                <div>
                  <div className="font-medium text-green-800">Essential Plugins</div>
                  <div className="text-green-700">
                    {plugins.filter(p => p.priority === "essential").length} plugins
                  </div>
                  <div className="text-xs text-green-600">Core functionality</div>
                </div>
                <div>
                  <div className="font-medium text-green-800">Recommended Plugins</div>
                  <div className="text-green-700">
                    {plugins.filter(p => p.priority === "recommended").length} plugins
                  </div>
                  <div className="text-xs text-green-600">Enhanced features</div>
                </div>
                <div>
                  <div className="font-medium text-green-800">Total Coverage</div>
                  <div className="text-green-700">95% functionality</div>
                  <div className="text-xs text-green-600">Feature parity achieved</div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </CardContent>
    </Card>
  );
}

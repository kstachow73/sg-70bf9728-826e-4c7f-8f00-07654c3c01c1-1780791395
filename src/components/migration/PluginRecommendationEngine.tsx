import React, { useState, useMemo, useCallback } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Download, ExternalLink, CheckCircle } from "lucide-react";

interface Plugin {
  name: string;
  description: string;
  category: 'essential' | 'recommended' | 'optional';
  purpose: string;
  url: string;
  price: 'free' | 'premium';
  therapySpecific: boolean;
}

export default function PluginRecommendationEngine() {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [exportStatus, setExportStatus] = useState<'idle' | 'exporting' | 'complete'>('idle');

  const plugins = useMemo<Plugin[]>(() => [
    // Essential Plugins
    {
      name: "Advanced Custom Fields Pro",
      description: "Create custom fields for therapy services, testimonials, and business information",
      category: 'essential',
      purpose: "Custom fields management for therapy practice data",
      url: "https://www.advancedcustomfields.com/pro/",
      price: 'premium',
      therapySpecific: true
    },
    {
      name: "Contact Form 7",
      description: "HIPAA-compliant contact forms with multi-step functionality",
      category: 'essential',
      purpose: "Client contact and intake forms",
      url: "https://wordpress.org/plugins/contact-form-7/",
      price: 'free',
      therapySpecific: true
    },
    {
      name: "Yoast SEO",
      description: "SEO optimization for therapy practice local search",
      category: 'essential',
      purpose: "Local SEO for Grand Blanc, MI therapy practice",
      url: "https://wordpress.org/plugins/wordpress-seo/",
      price: 'free',
      therapySpecific: false
    },
    {
      name: "UpdraftPlus",
      description: "Automated backups for client data protection",
      category: 'essential',
      purpose: "HIPAA-compliant backup management",
      url: "https://wordpress.org/plugins/updraftplus/",
      price: 'free',
      therapySpecific: true
    },

    // Recommended Plugins
    {
      name: "WP Rocket",
      description: "Caching and performance optimization",
      category: 'recommended',
      purpose: "Fast loading times for better user experience",
      url: "https://wp-rocket.me/",
      price: 'premium',
      therapySpecific: false
    },
    {
      name: "Wordfence Security",
      description: "Security protection for sensitive therapy data",
      category: 'recommended',
      purpose: "Enhanced security for client information",
      url: "https://wordpress.org/plugins/wordfence/",
      price: 'free',
      therapySpecific: true
    },
    {
      name: "Appointment Booking Calendar",
      description: "Online appointment scheduling system",
      category: 'recommended',
      purpose: "Client appointment booking integration",
      url: "https://wordpress.org/plugins/appointment-booking-calendar/",
      price: 'free',
      therapySpecific: true
    },
    {
      name: "WP Chatbot",
      description: "AI-powered client assistance chatbot",
      category: 'recommended',
      purpose: "24/7 client support and information",
      url: "https://wordpress.org/plugins/wp-chatbot/",
      price: 'free',
      therapySpecific: true
    },

    // Optional Plugins
    {
      name: "WooCommerce",
      description: "E-commerce for selling therapy resources or books",
      category: 'optional',
      purpose: "Selling therapy materials or resources",
      url: "https://wordpress.org/plugins/woocommerce/",
      price: 'free',
      therapySpecific: false
    },
    {
      name: "BuddyPress",
      description: "Community features for group therapy support",
      category: 'optional',
      purpose: "Client community and group support features",
      url: "https://wordpress.org/plugins/buddypress/",
      price: 'free',
      therapySpecific: true
    },
    {
      name: "WP User Frontend",
      description: "Client portal for secure document sharing",
      category: 'optional',
      purpose: "Secure client portal functionality",
      url: "https://wordpress.org/plugins/wp-user-frontend/",
      price: 'free',
      therapySpecific: true
    }
  ], []);

  const filteredPlugins = useMemo(() => {
    if (selectedCategory === 'all') return plugins;
    return plugins.filter(plugin => plugin.category === selectedCategory);
  }, [plugins, selectedCategory]);

  const exportRecommendations = useCallback(async () => {
    setExportStatus('exporting');
    
    try {
      const recommendations = {
        exportDate: new Date().toISOString(),
        businessInfo: {
          name: "A Healthier You Counseling Center",
          therapist: "Kevin B. Stachowiak, LMSW",
          location: "Grand Blanc, Michigan"
        },
        migrationContext: "Next.js to WordPress transition for therapy practice",
        pluginCategories: {
          essential: plugins.filter(p => p.category === 'essential'),
          recommended: plugins.filter(p => p.category === 'recommended'),
          optional: plugins.filter(p => p.category === 'optional')
        },
        installationOrder: [
          "1. Advanced Custom Fields Pro - Set up custom fields first",
          "2. Contact Form 7 - Configure contact forms",
          "3. Yoast SEO - Set up local SEO",
          "4. UpdraftPlus - Configure backups",
          "5. WP Rocket - Optimize performance",
          "6. Wordfence Security - Secure the site",
          "7. Appointment Booking Calendar - Set up scheduling",
          "8. WP Chatbot - Configure client assistance"
        ],
        therapySpecificNotes: [
          "Ensure all plugins comply with HIPAA requirements",
          "Configure secure forms for client intake",
          "Set up local SEO for Grand Blanc, Michigan",
          "Implement appointment booking for therapy sessions",
          "Configure security for sensitive client data"
        ]
      };

      const blob = new Blob([JSON.stringify(recommendations, null, 2)], {
        type: 'application/json'
      });
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = 'wordpress-plugin-recommendations.json';
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(url);

      setExportStatus('complete');
      setTimeout(() => setExportStatus('idle'), 3000);
    } catch (error) {
      console.error('Export failed:', error);
      setExportStatus('idle');
    }
  }, [plugins]);

  return (
    <Card className="w-full max-w-6xl mx-auto">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <svg className="w-6 h-6 text-orange-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
          </svg>
          Plugin Recommendation Engine
          <Badge variant="secondary">Therapy Optimized</Badge>
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="flex justify-between items-center">
          <div className="flex gap-2">
            <Button
              variant={selectedCategory === 'all' ? 'default' : 'outline'}
              size="sm"
              onClick={() => setSelectedCategory('all')}
            >
              All Plugins ({plugins.length})
            </Button>
            <Button
              variant={selectedCategory === 'essential' ? 'default' : 'outline'}
              size="sm"
              onClick={() => setSelectedCategory('essential')}
            >
              Essential ({plugins.filter(p => p.category === 'essential').length})
            </Button>
            <Button
              variant={selectedCategory === 'recommended' ? 'default' : 'outline'}
              size="sm"
              onClick={() => setSelectedCategory('recommended')}
            >
              Recommended ({plugins.filter(p => p.category === 'recommended').length})
            </Button>
            <Button
              variant={selectedCategory === 'optional' ? 'default' : 'outline'}
              size="sm"
              onClick={() => setSelectedCategory('optional')}
            >
              Optional ({plugins.filter(p => p.category === 'optional').length})
            </Button>
          </div>
          
          <Button
            onClick={exportRecommendations}
            disabled={exportStatus === 'exporting'}
            className="flex items-center gap-2"
          >
            {exportStatus === 'exporting' ? (
              <>
                <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                Exporting...
              </>
            ) : exportStatus === 'complete' ? (
              <>
                <CheckCircle className="w-4 h-4" />
                Exported!
              </>
            ) : (
              <>
                <Download className="w-4 h-4" />
                Export Recommendations
              </>
            )}
          </Button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredPlugins.map((plugin, index) => (
            <Card key={index} className="h-full">
              <CardContent className="p-4 h-full flex flex-col">
                <div className="flex items-start justify-between mb-2">
                  <h3 className="font-semibold text-sm">{plugin.name}</h3>
                  <div className="flex gap-1">
                    <Badge 
                      variant={plugin.category === 'essential' ? 'destructive' : 
                               plugin.category === 'recommended' ? 'default' : 'secondary'}
                      className="text-xs"
                    >
                      {plugin.category}
                    </Badge>
                    {plugin.therapySpecific && (
                      <Badge variant="outline" className="text-xs">
                        Therapy
                      </Badge>
                    )}
                  </div>
                </div>
                
                <p className="text-xs text-gray-600 mb-2 flex-grow">{plugin.description}</p>
                
                <div className="space-y-2">
                  <p className="text-xs font-medium text-blue-600">{plugin.purpose}</p>
                  
                  <div className="flex items-center justify-between">
                    <Badge variant={plugin.price === 'free' ? 'default' : 'secondary'}>
                      {plugin.price === 'free' ? 'Free' : 'Premium'}
                    </Badge>
                    
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => window.open(plugin.url, '_blank')}
                      className="flex items-center gap-1"
                    >
                      <ExternalLink className="w-3 h-3" />
                      View
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="bg-gradient-to-r from-orange-50 to-blue-50 p-6 rounded-lg border border-orange-200">
          <h3 className="font-semibold text-orange-900 mb-4">🎯 WordPress Plugin Strategy for A Healthier You Counseling</h3>
          <p className="text-sm text-orange-800 mb-4">
            These plugin recommendations are specifically curated for Kevin B. Stachowiak's therapy practice transition 
            from Next.js to WordPress. Each plugin serves a specific purpose in maintaining functionality while enhancing 
            the content management experience.
          </p>
          
          <Tabs defaultValue="installation" className="w-full">
            <TabsList className="grid w-full grid-cols-3">
              <TabsTrigger value="installation">Installation Order</TabsTrigger>
              <TabsTrigger value="therapy">Therapy Specific</TabsTrigger>
              <TabsTrigger value="compliance">HIPAA Compliance</TabsTrigger>
            </TabsList>
            
            <TabsContent value="installation" className="space-y-2">
              <h4 className="font-medium">Recommended Installation Order:</h4>
              <ol className="list-decimal list-inside space-y-1 text-sm">
                <li>Advanced Custom Fields Pro - Set up custom fields first</li>
                <li>Contact Form 7 - Configure contact forms</li>
                <li>Yoast SEO - Set up local SEO for Grand Blanc, MI</li>
                <li>UpdraftPlus - Configure automated backups</li>
                <li>WP Rocket - Optimize site performance</li>
                <li>Wordfence Security - Secure client data</li>
                <li>Appointment Booking Calendar - Set up scheduling</li>
                <li>WP Chatbot - Configure client assistance</li>
              </ol>
            </TabsContent>
            
            <TabsContent value="therapy" className="space-y-2">
              <h4 className="font-medium">Therapy Practice Specific Features:</h4>
              <ul className="list-disc list-inside space-y-1 text-sm">
                <li>Custom fields for therapy services and specializations</li>
                <li>Secure client intake forms with HIPAA considerations</li>
                <li>Appointment booking for therapy sessions</li>
                <li>Client testimonials management system</li>
                <li>LGBTQ+ affirming content support</li>
                <li>Local SEO optimization for Grand Blanc, Michigan</li>
                <li>Professional therapist branding tools</li>
              </ul>
            </TabsContent>
            
            <TabsContent value="compliance" className="space-y-2">
              <h4 className="font-medium">HIPAA Compliance Considerations:</h4>
              <ul className="list-disc list-inside space-y-1 text-sm">
                <li>Secure form submissions with encryption</li>
                <li>Regular automated backups of client data</li>
                <li>Security monitoring and threat protection</li>
                <li>Access controls for sensitive information</li>
                <li>Audit trails for data access and modifications</li>
                <li>Secure client portal functionality</li>
                <li>Data retention and deletion policies</li>
              </ul>
            </TabsContent>
          </Tabs>
        </div>
      </CardContent>
    </Card>
  );
}

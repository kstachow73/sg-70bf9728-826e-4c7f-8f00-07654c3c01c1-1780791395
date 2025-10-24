
import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Server, Zap, Shield, DollarSign, Star, ExternalLink } from "lucide-react";

interface HostingProvider {
  name: string;
  logo: string;
  pricing: string;
  features: string[];
  pros: string[];
  cons: string[];
  bestFor: string;
  rating: number;
  wpOptimized: boolean;
  managedWP: boolean;
  affiliate?: string;
}

export default function WordPressHostingGuide() {
  const [selectedProvider, setSelectedProvider] = useState<string | null>(null);

  const hostingProviders: HostingProvider[] = [
    {
      name: "WP Engine",
      logo: "🚀",
      pricing: "$20-30/month",
      features: [
        "Managed WordPress hosting",
        "Daily backups",
        "SSL certificates included",
        "CDN included",
        "Staging environments",
        "24/7 expert support"
      ],
      pros: [
        "Excellent performance",
        "WordPress-specific optimizations",
        "Great security features",
        "Easy staging/development"
      ],
      cons: [
        "Higher cost",
        "Limited storage on basic plans",
        "No email hosting"
      ],
      bestFor: "Professional therapy practices wanting premium performance",
      rating: 4.8,
      wpOptimized: true,
      managedWP: true
    },
    {
      name: "SiteGround",
      logo: "⚡",
      pricing: "$15-25/month",
      features: [
        "WordPress optimized servers",
        "Free SSL & CDN",
        "Daily backups",
        "WordPress auto-updates",
        "Staging tool",
        "24/7 support"
      ],
      pros: [
        "Great performance/price ratio",
        "Excellent customer support",
        "Easy WordPress management",
        "Good security features"
      ],
      cons: [
        "Renewal prices higher",
        "Limited storage",
        "No unlimited bandwidth"
      ],
      bestFor: "Small to medium therapy practices",
      rating: 4.7,
      wpOptimized: true,
      managedWP: false
    },
    {
      name: "Kinsta",
      logo: "💎",
      pricing: "$30-60/month",
      features: [
        "Google Cloud Platform",
        "Premium managed hosting",
        "Free migrations",
        "Advanced caching",
        "Multiple staging environments",
        "Expert support"
      ],
      pros: [
        "Top-tier performance",
        "Excellent developer tools",
        "Great scalability",
        "Premium support"
      ],
      cons: [
        "Expensive",
        "Overkill for simple sites",
        "No email hosting"
      ],
      bestFor: "Large practices or tech-savvy users",
      rating: 4.9,
      wpOptimized: true,
      managedWP: true
    },
    {
      name: "Bluehost",
      logo: "🔵",
      pricing: "$8-15/month",
      features: [
        "WordPress recommended hosting",
        "Free domain for 1 year",
        "Free SSL certificate",
        "WordPress auto-install",
        "24/7 support",
        "Email hosting included"
      ],
      pros: [
        "Very affordable",
        "Good for beginners",
        "Includes email hosting",
        "WordPress.org recommended"
      ],
      cons: [
        "Performance can be inconsistent",
        "Upselling pressure",
        "Renewal prices increase"
      ],
      bestFor: "Budget-conscious new practices",
      rating: 4.2,
      wpOptimized: true,
      managedWP: false
    }
  ];

  const migrationSteps = [
    {
      step: 1,
      title: "Choose Your Hosting Provider",
      description: "Select a hosting provider based on your budget and needs",
      time: "30 minutes"
    },
    {
      step: 2,
      title: "Set Up WordPress Installation",
      description: "Most hosts offer 1-click WordPress installation",
      time: "15 minutes"
    },
    {
      step: 3,
      title: "Configure Basic Settings",
      description: "Set up admin account, site title, and basic configurations",
      time: "30 minutes"
    },
    {
      step: 4,
      title: "Install Migration Tools",
      description: "Use our migration toolkit to transfer your content",
      time: "2-3 hours"
    },
    {
      step: 5,
      title: "Test Everything",
      description: "Thoroughly test all functionality before going live",
      time: "2-4 hours"
    },
    {
      step: 6,
      title: "Update DNS & Go Live",
      description: "Point your domain to the new WordPress hosting",
      time: "1-24 hours (DNS propagation)"
    }
  ];

  const essentialPlugins = [
    {
      name: "Yoast SEO",
      purpose: "SEO optimization",
      cost: "Free / $99/year",
      essential: true
    },
    {
      name: "WP Rocket",
      purpose: "Caching & performance",
      cost: "$59/year",
      essential: true
    },
    {
      name: "Wordfence Security",
      purpose: "Security & firewall",
      cost: "Free / $119/year",
      essential: true
    },
    {
      name: "UpdraftPlus",
      purpose: "Backups",
      cost: "Free / $70/year",
      essential: true
    },
    {
      name: "WPForms",
      purpose: "Contact forms",
      cost: "Free / $199/year",
      essential: true
    },
    {
      name: "Amelia",
      purpose: "Appointment booking",
      cost: "$89/year",
      essential: true
    }
  ];

  return (
    <div className="w-full max-w-6xl mx-auto space-y-8">
      <Card>
        <CardHeader>
          <CardTitle className="text-2xl font-bold text-gray-900 flex items-center gap-3">
            <Server className="w-8 h-8 text-blue-600" />
            WordPress Hosting Guide for Therapy Practices
          </CardTitle>
          <p className="text-gray-600">
            Choose the perfect hosting solution for your WordPress therapy website
          </p>
        </CardHeader>

        <CardContent>
          <Tabs defaultValue="providers" className="w-full">
            <TabsList className="grid w-full grid-cols-4">
              <TabsTrigger value="providers">Hosting Providers</TabsTrigger>
              <TabsTrigger value="migration">Migration Steps</TabsTrigger>
              <TabsTrigger value="plugins">Essential Plugins</TabsTrigger>
              <TabsTrigger value="checklist">Go-Live Checklist</TabsTrigger>
            </TabsList>

            <TabsContent value="providers" className="space-y-6">
              <div className="grid gap-6 md:grid-cols-2">
                {hostingProviders.map((provider, index) => (
                  <Card 
                    key={provider.name}
                    className={`cursor-pointer transition-all duration-200 ${
                      selectedProvider === provider.name 
                        ? "ring-2 ring-blue-500 shadow-lg" 
                        : "hover:shadow-md"
                    }`}
                    onClick={() => setSelectedProvider(
                      selectedProvider === provider.name ? null : provider.name
                    )}
                  >
                    <CardHeader>
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          <span className="text-2xl">{provider.logo}</span>
                          <div>
                            <h3 className="font-semibold text-lg">{provider.name}</h3>
                            <p className="text-sm text-gray-600">{provider.pricing}</p>
                          </div>
                        </div>
                        <div className="flex items-center gap-2">
                          <div className="flex items-center gap-1">
                            <Star className="w-4 h-4 text-yellow-500 fill-current" />
                            <span className="text-sm font-medium">{provider.rating}</span>
                          </div>
                          {provider.wpOptimized && (
                            <Badge variant="secondary" className="text-xs">WP Optimized</Badge>
                          )}
                          {provider.managedWP && (
                            <Badge variant="default" className="text-xs">Managed</Badge>
                          )}
                        </div>
                      </div>
                    </CardHeader>

                    {selectedProvider === provider.name && (
                      <CardContent className="pt-0">
                        <div className="space-y-4">
                          <div>
                            <h4 className="font-medium text-green-800 mb-2">✅ Key Features</h4>
                            <ul className="text-sm text-gray-600 space-y-1">
                              {provider.features.map((feature, idx) => (
                                <li key={idx}>• {feature}</li>
                              ))}
                            </ul>
                          </div>

                          <div className="grid md:grid-cols-2 gap-4">
                            <div>
                              <h4 className="font-medium text-green-800 mb-2">👍 Pros</h4>
                              <ul className="text-sm text-gray-600 space-y-1">
                                {provider.pros.map((pro, idx) => (
                                  <li key={idx}>• {pro}</li>
                                ))}
                              </ul>
                            </div>

                            <div>
                              <h4 className="font-medium text-red-800 mb-2">👎 Cons</h4>
                              <ul className="text-sm text-gray-600 space-y-1">
                                {provider.cons.map((con, idx) => (
                                  <li key={idx}>• {con}</li>
                                ))}
                              </ul>
                            </div>
                          </div>

                          <div className="p-3 bg-blue-50 rounded-lg">
                            <p className="text-sm">
                              <strong>Best for:</strong> {provider.bestFor}
                            </p>
                          </div>

                          <Button className="w-full" variant="outline">
                            <ExternalLink className="w-4 h-4 mr-2" />
                            Visit {provider.name}
                          </Button>
                        </div>
                      </CardContent>
                    )}
                  </Card>
                ))}
              </div>
            </TabsContent>

            <TabsContent value="migration" className="space-y-6">
              <div className="space-y-4">
                {migrationSteps.map((step, index) => (
                  <Card key={step.step}>
                    <CardContent className="p-6">
                      <div className="flex items-start gap-4">
                        <div className="flex-shrink-0 w-8 h-8 bg-blue-600 text-white rounded-full flex items-center justify-center font-bold">
                          {step.step}
                        </div>
                        <div className="flex-grow">
                          <div className="flex items-center justify-between mb-2">
                            <h3 className="font-semibold text-lg text-gray-900">
                              {step.title}
                            </h3>
                            <Badge variant="outline">{step.time}</Badge>
                          </div>
                          <p className="text-gray-600">{step.description}</p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </TabsContent>

            <TabsContent value="plugins" className="space-y-6">
              <div className="grid gap-4">
                {essentialPlugins.map((plugin, index) => (
                  <Card key={plugin.name}>
                    <CardContent className="p-4">
                      <div className="flex items-center justify-between">
                        <div>
                          <h3 className="font-semibold text-gray-900">{plugin.name}</h3>
                          <p className="text-sm text-gray-600">{plugin.purpose}</p>
                        </div>
                        <div className="text-right">
                          <p className="font-medium text-gray-900">{plugin.cost}</p>
                          {plugin.essential && (
                            <Badge variant="destructive" className="text-xs">Essential</Badge>
                          )}
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>

              <div className="p-4 bg-yellow-50 rounded-lg border border-yellow-200">
                <p className="text-sm text-yellow-800">
                  <strong>💡 Budget Tip:</strong> Start with free versions of plugins and upgrade as your practice grows. 
                  Total essential plugin costs: approximately $400-600/year for premium versions.
                </p>
              </div>
            </TabsContent>

            <TabsContent value="checklist" className="space-y-6">
              <div className="space-y-4">
                <h3 className="text-xl font-semibold text-gray-900">Pre-Launch Checklist</h3>
                
                <div className="grid gap-3">
                  {[
                    "WordPress installation complete",
                    "Theme uploaded and activated",
                    "All content imported successfully",
                    "Contact forms working properly",
                    "Appointment booking system functional",
                    "SSL certificate installed and active",
                    "Google Analytics connected",
                    "Search Console verified",
                    "All pages loading correctly",
                    "Mobile responsiveness tested",
                    "Site speed optimized (under 3 seconds)",
                    "Backup system configured",
                    "Security plugins installed",
                    "301 redirects set up",
                    "Email functionality tested"
                  ].map((item, index) => (
                    <div key={index} className="flex items-center gap-3 p-3 border rounded-lg">
                      <input type="checkbox" className="w-4 h-4" />
                      <span className="text-gray-700">{item}</span>
                    </div>
                  ))}
                </div>
              </div>
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>
    </div>
  );
}

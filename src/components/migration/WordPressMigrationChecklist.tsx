
import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Badge } from "@/components/ui/badge";
import { CheckCircle, Circle, AlertTriangle, Download } from "lucide-react";

interface ChecklistItem {
  id: string;
  title: string;
  description: string;
  category: "pre" | "during" | "post";
  priority: "high" | "medium" | "low";
  completed: boolean;
  estimatedTime: string;
}

export default function WordPressMigrationChecklist() {
  const [checklist, setChecklist] = useState<ChecklistItem[]>([
    // Pre-Migration
    {
      id: "backup-current",
      title: "Create Complete Site Backup",
      description: "Export all content, database, and files from current Next.js site",
      category: "pre",
      priority: "high",
      completed: false,
      estimatedTime: "30 mins"
    },
    {
      id: "staging-setup",
      title: "Set Up WordPress Staging Site",
      description: "Create a staging environment to test migration before going live",
      category: "pre",
      priority: "high",
      completed: false,
      estimatedTime: "1 hour"
    },
    {
      id: "domain-dns",
      title: "Prepare Domain & DNS Settings",
      description: "Document current DNS settings and prepare for WordPress hosting",
      category: "pre",
      priority: "high",
      completed: false,
      estimatedTime: "15 mins"
    },
    {
      id: "plugin-research",
      title: "Research & Test Required Plugins",
      description: "Install and configure plugins for appointment booking, forms, SEO",
      category: "pre",
      priority: "medium",
      completed: false,
      estimatedTime: "2 hours"
    },
    {
      id: "content-audit",
      title: "Content Audit & Organization",
      description: "Review all content and organize for WordPress structure",
      category: "pre",
      priority: "medium",
      completed: false,
      estimatedTime: "1 hour"
    },

    // During Migration
    {
      id: "wordpress-install",
      title: "Install WordPress & Basic Setup",
      description: "Fresh WordPress installation with basic configuration",
      category: "during",
      priority: "high",
      completed: false,
      estimatedTime: "30 mins"
    },
    {
      id: "theme-upload",
      title: "Upload & Activate Custom Theme",
      description: "Install the generated WordPress theme from migration tools",
      category: "during",
      priority: "high",
      completed: false,
      estimatedTime: "15 mins"
    },
    {
      id: "content-import",
      title: "Import All Content & Media",
      description: "Import pages, posts, images, and other media files",
      category: "during",
      priority: "high",
      completed: false,
      estimatedTime: "45 mins"
    },
    {
      id: "database-import",
      title: "Import Custom Database Tables",
      description: "Import testimonials, custom fields, and other data",
      category: "during",
      priority: "high",
      completed: false,
      estimatedTime: "30 mins"
    },
    {
      id: "plugin-config",
      title: "Configure All Plugins",
      description: "Set up appointment booking, contact forms, SEO plugins",
      category: "during",
      priority: "high",
      completed: false,
      estimatedTime: "2 hours"
    },
    {
      id: "menu-setup",
      title: "Create Navigation Menus",
      description: "Set up main navigation and footer menus",
      category: "during",
      priority: "medium",
      completed: false,
      estimatedTime: "30 mins"
    },

    // Post-Migration
    {
      id: "functionality-test",
      title: "Test All Site Functionality",
      description: "Test forms, booking system, mobile responsiveness",
      category: "post",
      priority: "high",
      completed: false,
      estimatedTime: "2 hours"
    },
    {
      id: "seo-setup",
      title: "Configure SEO & Analytics",
      description: "Set up Google Analytics, Search Console, and SEO plugins",
      category: "post",
      priority: "high",
      completed: false,
      estimatedTime: "1 hour"
    },
    {
      id: "redirects-setup",
      title: "Implement 301 Redirects",
      description: "Set up redirects from old URLs to new WordPress URLs",
      category: "post",
      priority: "high",
      completed: false,
      estimatedTime: "45 mins"
    },
    {
      id: "ssl-security",
      title: "Configure SSL & Security",
      description: "Enable SSL, install security plugins, set up backups",
      category: "post",
      priority: "high",
      completed: false,
      estimatedTime: "1 hour"
    },
    {
      id: "performance-optimize",
      title: "Performance Optimization",
      description: "Install caching, optimize images, configure CDN",
      category: "post",
      priority: "medium",
      completed: false,
      estimatedTime: "1.5 hours"
    },
    {
      id: "client-notification",
      title: "Notify Clients of Changes",
      description: "Send email to clients about any changes or improvements",
      category: "post",
      priority: "low",
      completed: false,
      estimatedTime: "30 mins"
    }
  ]);

  const toggleItem = (id: string) => {
    setChecklist(prev => prev.map(item => 
      item.id === id ? { ...item, completed: !item.completed } : item
    ));
  };

  const getProgress = (category: string) => {
    const categoryItems = checklist.filter(item => item.category === category);
    const completed = categoryItems.filter(item => item.completed).length;
    return Math.round((completed / categoryItems.length) * 100);
  };

  const exportChecklist = () => {
    const checklistData = {
      exportDate: new Date().toISOString(),
      totalItems: checklist.length,
      completedItems: checklist.filter(item => item.completed).length,
      checklist: checklist
    };

    const blob = new Blob([JSON.stringify(checklistData, null, 2)], {
      type: "application/json"
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "wordpress-migration-checklist.json";
    a.click();
    URL.revokeObjectURL(url);
  };

  const categories = [
    { key: "pre", title: "Pre-Migration", color: "bg-blue-500" },
    { key: "during", title: "During Migration", color: "bg-orange-500" },
    { key: "post", title: "Post-Migration", color: "bg-green-500" }
  ];

  return (
    <Card className="w-full max-w-4xl mx-auto">
      <CardHeader>
        <div className="flex justify-between items-center">
          <div>
            <CardTitle className="text-2xl font-bold text-gray-900">
              WordPress Migration Checklist
            </CardTitle>
            <p className="text-gray-600 mt-2">
              Complete step-by-step checklist for seamless WordPress migration
            </p>
          </div>
          <Button onClick={exportChecklist} variant="outline" className="flex items-center gap-2">
            <Download className="w-4 h-4" />
            Export Progress
          </Button>
        </div>
      </CardHeader>

      <CardContent className="space-y-8">
        {categories.map(category => {
          const categoryItems = checklist.filter(item => item.category === category.key);
          const progress = getProgress(category.key);
          
          return (
            <div key={category.key} className="space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="text-xl font-semibold text-gray-900 flex items-center gap-3">
                  <div className={`w-4 h-4 rounded-full ${category.color}`} />
                  {category.title}
                </h3>
                <Badge variant={progress === 100 ? "default" : "secondary"}>
                  {progress}% Complete
                </Badge>
              </div>

              <div className="w-full bg-gray-200 rounded-full h-2">
                <div 
                  className={`h-2 rounded-full transition-all duration-300 ${category.color}`}
                  style={{ width: `${progress}%` }}
                />
              </div>

              <div className="grid gap-3">
                {categoryItems.map(item => (
                  <div 
                    key={item.id}
                    className={`p-4 border rounded-lg transition-all duration-200 ${
                      item.completed 
                        ? "bg-green-50 border-green-200" 
                        : "bg-white border-gray-200 hover:border-gray-300"
                    }`}
                  >
                    <div className="flex items-start gap-3">
                      <button
                        onClick={() => toggleItem(item.id)}
                        className="mt-1 flex-shrink-0"
                      >
                        {item.completed ? (
                          <CheckCircle className="w-5 h-5 text-green-600" />
                        ) : (
                          <Circle className="w-5 h-5 text-gray-400 hover:text-gray-600" />
                        )}
                      </button>

                      <div className="flex-grow">
                        <div className="flex items-center justify-between mb-2">
                          <h4 className={`font-medium ${
                            item.completed ? "text-green-800 line-through" : "text-gray-900"
                          }`}>
                            {item.title}
                          </h4>
                          <div className="flex items-center gap-2">
                            <Badge 
                              variant={item.priority === "high" ? "destructive" : 
                                     item.priority === "medium" ? "default" : "secondary"}
                              className="text-xs"
                            >
                              {item.priority}
                            </Badge>
                            <span className="text-sm text-gray-500">
                              {item.estimatedTime}
                            </span>
                          </div>
                        </div>
                        <p className={`text-sm ${
                          item.completed ? "text-green-700" : "text-gray-600"
                        }`}>
                          {item.description}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          );
        })}

        <div className="mt-8 p-6 bg-gradient-to-r from-blue-50 to-green-50 rounded-lg border border-blue-200">
          <div className="flex items-start gap-3">
            <AlertTriangle className="w-6 h-6 text-blue-600 flex-shrink-0 mt-1" />
            <div>
              <h4 className="font-semibold text-blue-900 mb-2">WordPress Transition Strategy for A Healthier You Counseling</h4>
              <p className="text-sm text-blue-800 mb-3">
                This checklist ensures a seamless transition from Next.js to WordPress while preserving all therapy practice 
                functionality, LGBTQ+ affirming content, and professional branding for Kevin B. Stachowiak, LMSW.
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <h5 className="font-medium text-blue-900 mb-1">Migration Goals:</h5>
                  <ul className="text-sm text-blue-800 space-y-1">
                    <li>• Zero functionality loss</li>
                    <li>• Enhanced content management</li>
                    <li>• Maintained SEO rankings</li>
                    <li>• Improved client experience</li>
                  </ul>
                </div>
                <div>
                  <h5 className="font-medium text-blue-900 mb-1">Success Criteria:</h5>
                  <ul className="text-sm text-blue-800 space-y-1">
                    <li>• All appointment booking functional</li>
                    <li>• Contact forms working properly</li>
                    <li>• Mobile responsiveness maintained</li>
                    <li>• Local Grand Blanc SEO preserved</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="text-center bg-white p-4 rounded-lg border">
          <h4 className="font-semibold text-gray-900 mb-2">WordPress Transition Timeline</h4>
          <p className="text-sm text-gray-600 mb-2">
            Estimated total migration time: <strong>12-15 hours</strong> (spread over 2-3 days)
          </p>
          <p className="text-xs text-gray-500">
            Goal: Complete transition with zero downtime and 100% functionality preservation
          </p>
        </div>
      </CardContent>
    </Card>
  );
}

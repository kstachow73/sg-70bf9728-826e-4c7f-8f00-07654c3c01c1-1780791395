
import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Zap, Search, Shield, TrendingUp, CheckCircle, AlertTriangle, Download } from "lucide-react";

interface OptimizationTask {
  id: string;
  title: string;
  description: string;
  category: "performance" | "seo" | "security" | "analytics";
  priority: "high" | "medium" | "low";
  completed: boolean;
  impact: "high" | "medium" | "low";
  difficulty: "easy" | "medium" | "hard";
  estimatedTime: string;
}

export default function WordPressPostMigrationOptimizer() {
  const [optimizationTasks, setOptimizationTasks] = useState<OptimizationTask[]>([
    // Performance Optimizations
    {
      id: "install-caching",
      title: "Install Caching Plugin",
      description: "Install and configure WP Rocket or W3 Total Cache for faster loading",
      category: "performance",
      priority: "high",
      completed: false,
      impact: "high",
      difficulty: "easy",
      estimatedTime: "30 mins"
    },
    {
      id: "optimize-images",
      title: "Optimize Images",
      description: "Install Smush or ShortPixel to compress and optimize all images",
      category: "performance",
      priority: "high",
      completed: false,
      impact: "high",
      difficulty: "easy",
      estimatedTime: "45 mins"
    },
    {
      id: "setup-cdn",
      title: "Configure CDN",
      description: "Set up Cloudflare or MaxCDN for global content delivery",
      category: "performance",
      priority: "medium",
      completed: false,
      impact: "medium",
      difficulty: "medium",
      estimatedTime: "1 hour"
    },
    {
      id: "database-optimization",
      title: "Database Optimization",
      description: "Clean up database, remove spam, and optimize tables",
      category: "performance",
      priority: "medium",
      completed: false,
      impact: "medium",
      difficulty: "easy",
      estimatedTime: "20 mins"
    },

    // SEO Optimizations
    {
      id: "yoast-configuration",
      title: "Configure Yoast SEO",
      description: "Set up Yoast SEO with proper meta tags, sitemaps, and schema",
      category: "seo",
      priority: "high",
      completed: false,
      impact: "high",
      difficulty: "medium",
      estimatedTime: "1 hour"
    },
    {
      id: "google-analytics",
      title: "Install Google Analytics",
      description: "Set up GA4 and Google Search Console for tracking",
      category: "analytics",
      priority: "high",
      completed: false,
      impact: "high",
      difficulty: "easy",
      estimatedTime: "30 mins"
    },
    {
      id: "schema-markup",
      title: "Implement Schema Markup",
      description: "Add structured data for local business and services",
      category: "seo",
      priority: "high",
      completed: false,
      impact: "high",
      difficulty: "medium",
      estimatedTime: "45 mins"
    },
    {
      id: "301-redirects",
      title: "Set Up 301 Redirects",
      description: "Redirect old URLs to new WordPress URLs to preserve SEO",
      category: "seo",
      priority: "high",
      completed: false,
      impact: "high",
      difficulty: "medium",
      estimatedTime: "1 hour"
    },

    // Security Optimizations
    {
      id: "security-plugin",
      title: "Install Security Plugin",
      description: "Set up Wordfence or Sucuri for comprehensive security",
      category: "security",
      priority: "high",
      completed: false,
      impact: "high",
      difficulty: "easy",
      estimatedTime: "30 mins"
    },
    {
      id: "ssl-certificate",
      title: "Configure SSL Certificate",
      description: "Ensure HTTPS is properly configured and force SSL",
      category: "security",
      priority: "high",
      completed: false,
      impact: "high",
      difficulty: "easy",
      estimatedTime: "15 mins"
    },
    {
      id: "backup-system",
      title: "Set Up Automated Backups",
      description: "Configure UpdraftPlus for daily automated backups",
      category: "security",
      priority: "high",
      completed: false,
      impact: "high",
      difficulty: "easy",
      estimatedTime: "30 mins"
    },
    {
      id: "user-permissions",
      title: "Review User Permissions",
      description: "Audit user accounts and set appropriate permissions",
      category: "security",
      priority: "medium",
      completed: false,
      impact: "medium",
      difficulty: "easy",
      estimatedTime: "20 mins"
    },

    // Analytics & Tracking
    {
      id: "conversion-tracking",
      title: "Set Up Conversion Tracking",
      description: "Track appointment bookings and form submissions",
      category: "analytics",
      priority: "medium",
      completed: false,
      impact: "medium",
      difficulty: "medium",
      estimatedTime: "45 mins"
    },
    {
      id: "heatmap-tracking",
      title: "Install Heatmap Tracking",
      description: "Set up Hotjar or Crazy Egg for user behavior analysis",
      category: "analytics",
      priority: "low",
      completed: false,
      impact: "medium",
      difficulty: "easy",
      estimatedTime: "30 mins"
    }
  ]);

  const [selectedCategory, setSelectedCategory] = useState<string>("all");

  const toggleTask = (taskId: string) => {
    setOptimizationTasks(prev => prev.map(task => 
      task.id === taskId ? { ...task, completed: !task.completed } : task
    ));
  };

  const getFilteredTasks = () => {
    if (selectedCategory === "all") return optimizationTasks;
    return optimizationTasks.filter(task => task.category === selectedCategory);
  };

  const getProgress = (category?: string) => {
    const tasks = category ? optimizationTasks.filter(task => task.category === category) : optimizationTasks;
    const completed = tasks.filter(task => task.completed).length;
    return Math.round((completed / tasks.length) * 100);
  };

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case "performance": return <Zap className="w-5 h-5" />;
      case "seo": return <Search className="w-5 h-5" />;
      case "security": return <Shield className="w-5 h-5" />;
      case "analytics": return <TrendingUp className="w-5 h-5" />;
      default: return <CheckCircle className="w-5 h-5" />;
    }
  };

  const getCategoryColor = (category: string) => {
    switch (category) {
      case "performance": return "text-blue-600 bg-blue-50 border-blue-200";
      case "seo": return "text-green-600 bg-green-50 border-green-200";
      case "security": return "text-red-600 bg-red-50 border-red-200";
      case "analytics": return "text-purple-600 bg-purple-50 border-purple-200";
      default: return "text-gray-600 bg-gray-50 border-gray-200";
    }
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case "high": return "destructive";
      case "medium": return "default";
      case "low": return "secondary";
      default: return "secondary";
    }
  };

  const getImpactColor = (impact: string) => {
    switch (impact) {
      case "high": return "text-green-700 bg-green-100";
      case "medium": return "text-yellow-700 bg-yellow-100";
      case "low": return "text-gray-700 bg-gray-100";
      default: return "text-gray-700 bg-gray-100";
    }
  };

  const exportProgress = () => {
    const progressData = {
      exportDate: new Date().toISOString(),
      overallProgress: getProgress(),
      categoryProgress: {
        performance: getProgress("performance"),
        seo: getProgress("seo"),
        security: getProgress("security"),
        analytics: getProgress("analytics")
      },
      tasks: optimizationTasks,
      completedTasks: optimizationTasks.filter(task => task.completed).length,
      totalTasks: optimizationTasks.length
    };

    const blob = new Blob([JSON.stringify(progressData, null, 2)], {
      type: "application/json"
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "wordpress-optimization-progress.json";
    a.click();
    URL.revokeObjectURL(url);
  };

  const categories = [
    { key: "all", title: "All Tasks", icon: CheckCircle },
    { key: "performance", title: "Performance", icon: Zap },
    { key: "seo", title: "SEO", icon: Search },
    { key: "security", title: "Security", icon: Shield },
    { key: "analytics", title: "Analytics", icon: TrendingUp }
  ];

  const overallProgress = getProgress();
  const filteredTasks = getFilteredTasks();

  return (
    <div className="w-full max-w-6xl mx-auto space-y-8">
      <Card>
        <CardHeader>
          <div className="flex justify-between items-center">
            <div>
              <CardTitle className="text-2xl font-bold text-gray-900 flex items-center gap-3">
                <TrendingUp className="w-8 h-8 text-green-600" />
                WordPress Post-Migration Optimizer
              </CardTitle>
              <p className="text-gray-600 mt-2">
                Complete optimization checklist to maximize your WordPress site's performance, SEO, and security
              </p>
            </div>
            <Button onClick={exportProgress} variant="outline" className="flex items-center gap-2">
              <Download className="w-4 h-4" />
              Export Progress
            </Button>
          </div>
        </CardHeader>

        <CardContent className="space-y-8">
          {/* Progress Overview */}
          <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
            <Card className="p-4 text-center">
              <div className="text-2xl font-bold text-gray-900">{overallProgress}%</div>
              <div className="text-sm text-gray-600">Overall Progress</div>
            </Card>
            {["performance", "seo", "security", "analytics"].map(category => (
              <Card key={category} className="p-4 text-center">
                <div className="text-2xl font-bold text-gray-900">{getProgress(category)}%</div>
                <div className="text-sm text-gray-600 capitalize">{category}</div>
              </Card>
            ))}
          </div>

          {/* Category Filter */}
          <div className="flex flex-wrap gap-2">
            {categories.map(category => {
              const Icon = category.icon;
              return (
                <Button
                  key={category.key}
                  variant={selectedCategory === category.key ? "default" : "outline"}
                  onClick={() => setSelectedCategory(category.key)}
                  className="flex items-center gap-2"
                >
                  <Icon className="w-4 h-4" />
                  {category.title}
                </Button>
              );
            })}
          </div>

          {/* Task List */}
          <div className="space-y-4">
            {filteredTasks.map(task => (
              <Card 
                key={task.id}
                className={`transition-all duration-200 ${
                  task.completed 
                    ? "bg-green-50 border-green-200" 
                    : "bg-white border-gray-200 hover:border-gray-300"
                }`}
              >
                <CardContent className="p-6">
                  <div className="flex items-start gap-4">
                    <button
                      onClick={() => toggleTask(task.id)}
                      className="mt-1 flex-shrink-0"
                    >
                      {task.completed ? (
                        <CheckCircle className="w-6 h-6 text-green-600" />
                      ) : (
                        <div className="w-6 h-6 border-2 border-gray-300 rounded-full hover:border-gray-400" />
                      )}
                    </button>

                    <div className="flex-grow">
                      <div className="flex items-start justify-between mb-3">
                        <div>
                          <h3 className={`text-lg font-semibold ${
                            task.completed ? "text-green-800 line-through" : "text-gray-900"
                          }`}>
                            {task.title}
                          </h3>
                          <p className={`text-sm mt-1 ${
                            task.completed ? "text-green-700" : "text-gray-600"
                          }`}>
                            {task.description}
                          </p>
                        </div>

                        <div className="flex flex-col items-end gap-2">
                          <div className="flex items-center gap-2">
                            <div className={`p-2 rounded-lg border ${getCategoryColor(task.category)}`}>
                              {getCategoryIcon(task.category)}
                            </div>
                          </div>
                        </div>
                      </div>

                      <div className="flex items-center gap-3 text-sm">
                        <Badge variant={getPriorityColor(task.priority) as any}>
                          {task.priority} priority
                        </Badge>
                        
                        <div className={`px-2 py-1 rounded text-xs font-medium ${getImpactColor(task.impact)}`}>
                          {task.impact} impact
                        </div>
                        
                        <div className="text-gray-500">
                          {task.difficulty} • {task.estimatedTime}
                        </div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Optimization Tips */}
          <div className="mt-8 p-6 bg-gradient-to-r from-blue-50 to-green-50 rounded-lg border border-blue-200">
            <div className="flex items-start gap-3">
              <AlertTriangle className="w-6 h-6 text-blue-600 flex-shrink-0 mt-1" />
              <div>
                <h4 className="font-semibold text-blue-900 mb-3">Post-Migration Optimization Tips</h4>
                <div className="grid md:grid-cols-2 gap-4 text-sm text-blue-800">
                  <div>
                    <h5 className="font-medium mb-2">Performance Priority:</h5>
                    <ul className="space-y-1">
                      <li>• Install caching plugin first</li>
                      <li>• Optimize images before CDN setup</li>
                      <li>• Test site speed after each change</li>
                      <li>• Monitor Core Web Vitals</li>
                    </ul>
                  </div>
                  <div>
                    <h5 className="font-medium mb-2">SEO Priority:</h5>
                    <ul className="space-y-1">
                      <li>• Set up redirects immediately</li>
                      <li>• Submit new sitemap to Google</li>
                      <li>• Monitor search rankings</li>
                      <li>• Update Google My Business</li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Completion Summary */}
          {overallProgress === 100 && (
            <Card className="bg-gradient-to-r from-green-50 to-blue-50 border-green-200">
              <CardContent className="p-8 text-center">
                <CheckCircle className="w-16 h-16 text-green-600 mx-auto mb-4" />
                <h3 className="text-2xl font-bold text-gray-900 mb-2">
                  🎉 Optimization Complete!
                </h3>
                <p className="text-gray-600 mb-4">
                  Congratulations! Your WordPress site is now fully optimized for performance, SEO, and security.
                </p>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                  <div className="p-3 bg-white rounded-lg border">
                    <div className="font-medium text-gray-900">Performance</div>
                    <div className="text-green-600">✓ Optimized</div>
                  </div>
                  <div className="p-3 bg-white rounded-lg border">
                    <div className="font-medium text-gray-900">SEO</div>
                    <div className="text-green-600">✓ Configured</div>
                  </div>
                  <div className="p-3 bg-white rounded-lg border">
                    <div className="font-medium text-gray-900">Security</div>
                    <div className="text-green-600">✓ Secured</div>
                  </div>
                  <div className="p-3 bg-white rounded-lg border">
                    <div className="font-medium text-gray-900">Analytics</div>
                    <div className="text-green-600">✓ Tracking</div>
                  </div>
                </div>
              </CardContent>
            </Card>
          )}
        </CardContent>
      </Card>
    </div>
  );
}

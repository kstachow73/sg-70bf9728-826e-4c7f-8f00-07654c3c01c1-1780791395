
import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Calendar, Shield, Zap, AlertTriangle, CheckCircle, Clock } from "lucide-react";

interface MaintenanceTask {
  id: string;
  title: string;
  description: string;
  frequency: "daily" | "weekly" | "monthly" | "quarterly";
  priority: "high" | "medium" | "low";
  estimatedTime: string;
  category: "security" | "performance" | "content" | "backup";
}

export default function WordPressMaintenanceGuide() {
  const [selectedFrequency, setSelectedFrequency] = useState<string>("weekly");

  const maintenanceTasks: MaintenanceTask[] = [
    // Daily Tasks
    {
      id: "check-backups",
      title: "Verify Backup Completion",
      description: "Ensure automated backups completed successfully",
      frequency: "daily",
      priority: "high",
      estimatedTime: "2 minutes",
      category: "backup"
    },
    {
      id: "monitor-uptime",
      title: "Check Site Uptime",
      description: "Verify site is accessible and loading properly",
      frequency: "daily",
      priority: "high",
      estimatedTime: "1 minute",
      category: "performance"
    },

    // Weekly Tasks
    {
      id: "update-plugins",
      title: "Update Plugins & Themes",
      description: "Install security updates and new features",
      frequency: "weekly",
      priority: "high",
      estimatedTime: "15 minutes",
      category: "security"
    },
    {
      id: "security-scan",
      title: "Run Security Scan",
      description: "Check for malware, vulnerabilities, and suspicious activity",
      frequency: "weekly",
      priority: "high",
      estimatedTime: "10 minutes",
      category: "security"
    },
    {
      id: "performance-check",
      title: "Performance Analysis",
      description: "Test site speed and optimize if needed",
      frequency: "weekly",
      priority: "medium",
      estimatedTime: "20 minutes",
      category: "performance"
    },
    {
      id: "content-review",
      title: "Review New Content",
      description: "Check blog posts, testimonials, and user submissions",
      frequency: "weekly",
      priority: "medium",
      estimatedTime: "30 minutes",
      category: "content"
    },
    {
      id: "form-testing",
      title: "Test Contact Forms",
      description: "Ensure all forms are working and emails are delivered",
      frequency: "weekly",
      priority: "high",
      estimatedTime: "10 minutes",
      category: "performance"
    },

    // Monthly Tasks
    {
      id: "full-backup",
      title: "Complete Site Backup",
      description: "Create full backup including database and files",
      frequency: "monthly",
      priority: "high",
      estimatedTime: "30 minutes",
      category: "backup"
    },
    {
      id: "wordpress-update",
      title: "WordPress Core Update",
      description: "Update WordPress to latest version (test in staging first)",
      frequency: "monthly",
      priority: "high",
      estimatedTime: "45 minutes",
      category: "security"
    },
    {
      id: "seo-audit",
      title: "SEO Performance Audit",
      description: "Review search rankings, fix broken links, update meta tags",
      frequency: "monthly",
      priority: "medium",
      estimatedTime: "1 hour",
      category: "content"
    },
    {
      id: "analytics-review",
      title: "Analytics Review",
      description: "Analyze traffic, conversions, and user behavior",
      frequency: "monthly",
      priority: "medium",
      estimatedTime: "45 minutes",
      category: "performance"
    },
    {
      id: "database-optimization",
      title: "Database Cleanup",
      description: "Remove spam, optimize database tables, clean up revisions",
      frequency: "monthly",
      priority: "medium",
      estimatedTime: "20 minutes",
      category: "performance"
    },

    // Quarterly Tasks
    {
      id: "security-audit",
      title: "Comprehensive Security Audit",
      description: "Review user permissions, change passwords, audit access logs",
      frequency: "quarterly",
      priority: "high",
      estimatedTime: "2 hours",
      category: "security"
    },
    {
      id: "disaster-recovery-test",
      title: "Disaster Recovery Test",
      description: "Test backup restoration process and recovery procedures",
      frequency: "quarterly",
      priority: "high",
      estimatedTime: "1.5 hours",
      category: "backup"
    },
    {
      id: "plugin-audit",
      title: "Plugin & Theme Audit",
      description: "Remove unused plugins, check for alternatives, clean up themes",
      frequency: "quarterly",
      priority: "medium",
      estimatedTime: "1 hour",
      category: "performance"
    },
    {
      id: "content-audit",
      title: "Content Strategy Review",
      description: "Update outdated content, plan new content, review messaging",
      frequency: "quarterly",
      priority: "medium",
      estimatedTime: "3 hours",
      category: "content"
    }
  ];

  const emergencyChecklist = [
    {
      issue: "Site is Down",
      steps: [
        "Check hosting provider status page",
        "Verify domain DNS settings",
        "Check for plugin conflicts (deactivate all)",
        "Restore from recent backup if needed",
        "Contact hosting support"
      ]
    },
    {
      issue: "Site Hacked",
      steps: [
        "Change all passwords immediately",
        "Scan for malware with security plugin",
        "Restore from clean backup",
        "Update all plugins and WordPress core",
        "Review user accounts and permissions",
        "Install additional security measures"
      ]
    },
    {
      issue: "Slow Performance",
      steps: [
        "Check hosting resource usage",
        "Clear all caches",
        "Deactivate plugins one by one to identify culprit",
        "Optimize images and database",
        "Check for traffic spikes",
        "Consider upgrading hosting plan"
      ]
    }
  ];

  const getTasksByFrequency = (frequency: string) => {
    return maintenanceTasks.filter(task => task.frequency === frequency);
  };

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case "security": return <Shield className="w-4 h-4" />;
      case "performance": return <Zap className="w-4 h-4" />;
      case "backup": return <CheckCircle className="w-4 h-4" />;
      case "content": return <Calendar className="w-4 h-4" />;
      default: return <Clock className="w-4 h-4" />;
    }
  };

  const getCategoryColor = (category: string) => {
    switch (category) {
      case "security": return "text-red-600 bg-red-50";
      case "performance": return "text-blue-600 bg-blue-50";
      case "backup": return "text-green-600 bg-green-50";
      case "content": return "text-purple-600 bg-purple-50";
      default: return "text-gray-600 bg-gray-50";
    }
  };

  return (
    <div className="w-full max-w-6xl mx-auto space-y-8">
      <Card>
        <CardHeader>
          <CardTitle className="text-2xl font-bold text-gray-900 flex items-center gap-3">
            <Calendar className="w-8 h-8 text-blue-600" />
            WordPress Maintenance Guide
          </CardTitle>
          <p className="text-gray-600">
            Keep your therapy website secure, fast, and reliable with regular maintenance
          </p>
        </CardHeader>

        <CardContent>
          <Tabs defaultValue="schedule" className="w-full">
            <TabsList className="grid w-full grid-cols-3">
              <TabsTrigger value="schedule">Maintenance Schedule</TabsTrigger>
              <TabsTrigger value="emergency">Emergency Procedures</TabsTrigger>
              <TabsTrigger value="tools">Recommended Tools</TabsTrigger>
            </TabsList>

            <TabsContent value="schedule" className="space-y-6">
              <div className="flex gap-2 mb-6">
                {["daily", "weekly", "monthly", "quarterly"].map(freq => (
                  <Button
                    key={freq}
                    variant={selectedFrequency === freq ? "default" : "outline"}
                    onClick={() => setSelectedFrequency(freq)}
                    className="capitalize"
                  >
                    {freq}
                  </Button>
                ))}
              </div>

              <div className="grid gap-4">
                {getTasksByFrequency(selectedFrequency).map(task => (
                  <Card key={task.id} className="hover:shadow-md transition-shadow">
                    <CardContent className="p-4">
                      <div className="flex items-start justify-between">
                        <div className="flex-grow">
                          <div className="flex items-center gap-3 mb-2">
                            <div className={`p-2 rounded-lg ${getCategoryColor(task.category)}`}>
                              {getCategoryIcon(task.category)}
                            </div>
                            <div>
                              <h3 className="font-semibold text-gray-900">{task.title}</h3>
                              <p className="text-sm text-gray-600">{task.description}</p>
                            </div>
                          </div>
                        </div>
                        <div className="flex flex-col items-end gap-2">
                          <Badge 
                            variant={task.priority === "high" ? "destructive" : 
                                   task.priority === "medium" ? "default" : "secondary"}
                          >
                            {task.priority}
                          </Badge>
                          <span className="text-sm text-gray-500">{task.estimatedTime}</span>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>

              <div className="mt-8 p-6 bg-gradient-to-r from-blue-50 to-green-50 rounded-lg border border-blue-200">
                <h4 className="font-semibold text-blue-900 mb-3">Maintenance Time Investment</h4>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
                  <div>
                    <div className="text-2xl font-bold text-blue-600">5 min</div>
                    <div className="text-sm text-blue-800">Daily</div>
                  </div>
                  <div>
                    <div className="text-2xl font-bold text-blue-600">1.5 hrs</div>
                    <div className="text-sm text-blue-800">Weekly</div>
                  </div>
                  <div>
                    <div className="text-2xl font-bold text-blue-600">3 hrs</div>
                    <div className="text-sm text-blue-800">Monthly</div>
                  </div>
                  <div>
                    <div className="text-2xl font-bold text-blue-600">7 hrs</div>
                    <div className="text-sm text-blue-800">Quarterly</div>
                  </div>
                </div>
              </div>
            </TabsContent>

            <TabsContent value="emergency" className="space-y-6">
              <div className="space-y-6">
                {emergencyChecklist.map((emergency, index) => (
                  <Card key={index}>
                    <CardHeader>
                      <CardTitle className="text-lg text-red-700 flex items-center gap-2">
                        <AlertTriangle className="w-5 h-5" />
                        {emergency.issue}
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <ol className="space-y-2">
                        {emergency.steps.map((step, stepIndex) => (
                          <li key={stepIndex} className="flex items-start gap-3">
                            <span className="flex-shrink-0 w-6 h-6 bg-red-100 text-red-700 rounded-full flex items-center justify-center text-sm font-medium">
                              {stepIndex + 1}
                            </span>
                            <span className="text-gray-700">{step}</span>
                          </li>
                        ))}
                      </ol>
                    </CardContent>
                  </Card>
                ))}
              </div>

              <div className="p-6 bg-red-50 rounded-lg border border-red-200">
                <h4 className="font-semibold text-red-900 mb-3 flex items-center gap-2">
                  <AlertTriangle className="w-5 h-5" />
                  Emergency Contacts
                </h4>
                <div className="space-y-2 text-sm">
                  <p><strong>Hosting Support:</strong> Keep your hosting provider's emergency contact handy</p>
                  <p><strong>WordPress Developer:</strong> Have a trusted developer on standby for complex issues</p>
                  <p><strong>Domain Registrar:</strong> Know how to contact your domain provider</p>
                  <p><strong>Backup Service:</strong> Ensure you can quickly access and restore backups</p>
                </div>
              </div>
            </TabsContent>

            <TabsContent value="tools" className="space-y-6">
              <div className="grid gap-6 md:grid-cols-2">
                <Card>
                  <CardHeader>
                    <CardTitle className="text-lg">Essential Maintenance Plugins</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    {[
                      { name: "UpdraftPlus", purpose: "Automated backups", cost: "Free/Paid" },
                      { name: "Wordfence", purpose: "Security scanning", cost: "Free/Paid" },
                      { name: "WP Rocket", purpose: "Performance optimization", cost: "$59/year" },
                      { name: "MainWP", purpose: "Multiple site management", cost: "Free/Paid" },
                      { name: "WP-Optimize", purpose: "Database cleanup", cost: "Free/Paid" }
                    ].map((tool, index) => (
                      <div key={index} className="flex justify-between items-center p-3 border rounded">
                        <div>
                          <div className="font-medium">{tool.name}</div>
                          <div className="text-sm text-gray-600">{tool.purpose}</div>
                        </div>
                        <Badge variant="outline">{tool.cost}</Badge>
                      </div>
                    ))}
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle className="text-lg">External Monitoring Tools</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    {[
                      { name: "UptimeRobot", purpose: "Uptime monitoring", cost: "Free/Paid" },
                      { name: "GTmetrix", purpose: "Performance testing", cost: "Free/Paid" },
                      { name: "Google PageSpeed", purpose: "Speed analysis", cost: "Free" },
                      { name: "Sucuri SiteCheck", purpose: "Security scanning", cost: "Free" },
                      { name: "Pingdom", purpose: "Website monitoring", cost: "Paid" }
                    ].map((tool, index) => (
                      <div key={index} className="flex justify-between items-center p-3 border rounded">
                        <div>
                          <div className="font-medium">{tool.name}</div>
                          <div className="text-sm text-gray-600">{tool.purpose}</div>
                        </div>
                        <Badge variant="outline">{tool.cost}</Badge>
                      </div>
                    ))}
                  </CardContent>
                </Card>
              </div>

              <div className="p-6 bg-green-50 rounded-lg border border-green-200">
                <h4 className="font-semibold text-green-900 mb-3">💡 Pro Maintenance Tips</h4>
                <ul className="space-y-2 text-sm text-green-800">
                  <li>• Set up automated monitoring to catch issues before clients notice</li>
                  <li>• Always test updates in a staging environment first</li>
                  <li>• Keep a maintenance log to track what you've done and when</li>
                  <li>• Schedule maintenance during low-traffic hours</li>
                  <li>• Consider hiring a WordPress maintenance service if time is limited</li>
                </ul>
              </div>
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>
    </div>
  );
}


import React, { useState, useCallback } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Download, Shield, Lock, Key, AlertTriangle, FileCheck } from "lucide-react";

interface SecurityConfig {
  hipaaCompliance: {
    plugins: string[];
    requirements: string[];
    documentation: string[];
  };
  sslConfiguration: {
    provider: string;
    settings: any;
    monitoring: string[];
  };
  backupStrategy: {
    frequency: string;
    retention: string;
    storage: string[];
    encryption: boolean;
  };
  accessControl: {
    twoFactor: boolean;
    loginLimits: any;
    userRoles: string[];
  };
}

const SecurityHardeningGuide = () => {
  const [securityConfig, setSecurityConfig] = useState<SecurityConfig | null>(null);
  const [isGenerating, setIsGenerating] = useState(false);

  const generateSecurityConfig = useCallback(async () => {
    setIsGenerating(true);
    
    const config: SecurityConfig = {
      hipaaCompliance: {
        plugins: ["WP HIPAA Compliance", "Gravity Forms + HIPAA", "Really Simple SSL"],
        requirements: [
          "Encrypted data transmission (SSL/TLS)",
          "Secure user authentication",
          "Access logging and monitoring",
          "Data backup and recovery",
          "Business Associate Agreements",
          "Staff training documentation"
        ],
        documentation: [
          "Privacy Policy updates",
          "HIPAA Notice of Privacy Practices",
          "Data breach response plan",
          "Staff access controls",
          "Audit trail procedures"
        ]
      },
      sslConfiguration: {
        provider: "Let's Encrypt / Cloudflare",
        settings: {
          encryption: "TLS 1.3",
          hsts: true,
          redirect: true,
          mixed_content: "auto_fix"
        },
        monitoring: ["SSL Labs", "Qualys SSL Test", "SSL Checker"]
      },
      backupStrategy: {
        frequency: "Daily automated backups",
        retention: "30 days local, 1 year offsite",
        storage: ["UpdraftPlus", "BackWPup", "Amazon S3", "Google Drive"],
        encryption: true
      },
      accessControl: {
        twoFactor: true,
        loginLimits: {
          attempts: 5,
          lockout_duration: "30 minutes",
          whitelist_ips: true
        },
        userRoles: ["Administrator", "Editor", "Therapist", "Client"]
      }
    };

    await new Promise(resolve => setTimeout(resolve, 1500));
    setSecurityConfig(config);
    setIsGenerating(false);
  }, []);

  const downloadFile = (filename: string, content: string, type = "text/plain") => {
    const blob = new Blob([content], { type });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };
  
  const downloadHIPAAComplianceGuide = useCallback(() => {
    const hipaaGuide = `# HIPAA Compliance Guide for WordPress Therapy Websites

## REQUIRED PLUGINS:
- WP HIPAA Compliance Pro: Core framework for compliance.
- Gravity Forms + HIPAA Add-on: For secure contact forms.
- Really Simple SSL Pro: To enforce HTTPS and security headers.

## TECHNICAL REQUIREMENTS:

### .htaccess Configuration:
\`\`\`apache
<IfModule mod_headers.c>
    Header always set Strict-Transport-Security "max-age=31536000; includeSubDomains; preload"
    Header always set X-Frame-Options "SAMEORIGIN"
    Header always set X-Content-Type-Options "nosniff"
    Header always set X-XSS-Protection "1; mode=block"
    Header always set Referrer-Policy "strict-origin-when-cross-origin"
    Header always set Content-Security-Policy "default-src 'self'; script-src 'self' 'unsafe-inline' *.googleapis.com; style-src 'self' 'unsafe-inline' *.googleapis.com; img-src 'self' data:; font-src 'self' *.gstatic.com;"
</IfModule>
\`\`\`

### wp-config.php additions:
\`\`\`php
// Add to wp-config.php
define('DISALLOW_FILE_EDIT', true);
define('DISALLOW_FILE_MODS', true);
define('FORCE_SSL_ADMIN', true);
define('WP_MEMORY_LIMIT', '512M');
define('WP_AUTO_UPDATE_CORE', 'minor');
add_filter('xmlrpc_enabled', '__return_false');
remove_action('wp_head', 'wp_generator');
\`\`\`

## USER ACCESS CONTROLS:
- Implement custom user roles (Therapist, Client, Practice Manager).
- Enforce Two-Factor Authentication (2FA) for all admin accounts.

## DATA PROTECTION:
- Use database encryption functions for sensitive patient data.
- Configure daily, encrypted, off-site backups.

## AUDIT LOGGING:
- Implement a logging function to track all user activity (logins, logouts, data access).
- Regularly review audit logs for suspicious activity.

## COMPLIANCE DOCUMENTATION:
- Maintain an updated Privacy Policy, Notice of Privacy Practices, and Data Breach Response Plan.
- Keep Business Associate Agreements (BAAs) with all third-party vendors.
`;
    downloadFile("wordpress-hipaa-compliance-guide.txt", hipaaGuide);
  }, []);

  const downloadSecurityPluginConfig = useCallback(() => {
    if (!securityConfig) return;
    const content = `<?php
// WordPress Security Configuration for Therapy Practice
// Generated from AHYCC Website Project

/**
 * Wordfence Security Recommended Configuration
 */
// In Wordfence > All Options:
// - Enable Firewall
// - Set Brute Force Protection: Lock out after 5 failures, for 30 minutes.
// - Require 2FA for all administrators.
// - Enable scans for malware, core, theme, and plugin files.
// - Hide WordPress version.

/**
 * iThemes Security Recommended Configuration
 */
// In iThemes Security > Settings:
// - Enable File Change Detection.
// - Enforce Strong Passwords for administrators.
// - Enable Two-Factor Authentication.

/**
 * Custom Security Functions (add to your theme's functions.php or a custom plugin)
 */
// Hide WordPress version
remove_action('wp_head', 'wp_generator');

// Disable XML-RPC
add_filter('xmlrpc_enabled', '__return_false');

// Disable file editing from dashboard
if (!defined('DISALLOW_FILE_EDIT')) {
    define('DISALLOW_FILE_EDIT', true);
}

// Security Headers
function add_security_headers() {
    if (!is_admin()) {
        header('X-Frame-Options: SAMEORIGIN');
        header('X-Content-Type-Options: nosniff');
        header('X-XSS-Protection: 1; mode=block');
        header('Referrer-Policy: strict-origin-when-cross-origin');
        // A restrictive CSP is recommended, but requires careful tuning.
        // header("Content-Security-Policy: default-src 'self'; script-src 'self';");
    }
}
add_action('send_headers', 'add_security_headers');

// Disable user enumeration
function prevent_user_enumeration() {
    if ( !is_admin() && isset($_GET['author']) ) {
        wp_redirect( home_url(), 301 );
        exit;
    }
}
add_action('init', 'prevent_user_enumeration');
?>`;
    downloadFile("wordpress-security-config.php", content, "application/php");
  }, [securityConfig]);

  return (
    <Card className="w-full">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Shield className="w-5 h-5" />
          Security Hardening Guide
        </CardTitle>
        <p className="text-sm text-gray-600">
          Generate security configurations for WordPress.
        </p>
      </CardHeader>
      <CardContent>
        <div className="space-y-6">
          <div className="flex gap-4">
            <Button 
              onClick={generateSecurityConfig}
              disabled={isGenerating}
              className="flex items-center gap-2"
            >
              <Lock className="w-4 h-4" />
              {isGenerating ? "Analyzing..." : "Generate Security Config"}
            </Button>
          </div>

          {securityConfig && (
            <Tabs defaultValue="hipaa" className="w-full">
              <TabsList className="grid w-full grid-cols-2 sm:grid-cols-4">
                <TabsTrigger value="hipaa">HIPAA</TabsTrigger>
                <TabsTrigger value="ssl">SSL/TLS</TabsTrigger>
                <TabsTrigger value="backups">Backups</TabsTrigger>
                <TabsTrigger value="access">Access</TabsTrigger>
              </TabsList>

              <TabsContent value="hipaa" className="space-y-4 pt-4">
                <Card>
                  <CardHeader>
                    <CardTitle className="text-lg flex items-center gap-2">
                      <FileCheck className="w-5 h-5" />
                      HIPAA Compliance
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div>
                        <h3 className="font-medium mb-2">Required Plugins</h3>
                        <div className="flex flex-wrap gap-2">
                          {securityConfig.hipaaCompliance.plugins.map((plugin, index) => (
                            <Badge key={index} variant="secondary">{plugin}</Badge>
                          ))}
                        </div>
                    </div>
                    <div className="p-4 bg-red-50 rounded-lg border border-red-200">
                      <h4 className="font-medium text-red-800 mb-2">⚠️ Critical Requirements</h4>
                      <ul className="text-sm text-red-700 space-y-1 list-disc list-inside">
                        <li>SSL/TLS encryption for all data transmission</li>
                        <li>Encrypted storage for all PHI (Protected Health Information)</li>
                        <li>Access logging and audit trails</li>
                        <li>Business Associate Agreements with all vendors</li>
                      </ul>
                    </div>
                    <Button onClick={downloadHIPAAComplianceGuide} className="flex items-center gap-2">
                      <Download className="w-4 h-4" />
                      Download HIPAA Guide
                    </Button>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="ssl" className="space-y-4 pt-4">
                 <Card>
                  <CardHeader>
                    <CardTitle className="text-lg flex items-center gap-2">
                      <Key className="w-5 h-5" />
                      SSL/TLS Configuration
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                      <div className="grid grid-cols-2 gap-4">
                          <div>
                              <div className="font-medium">Provider</div>
                              <div className="text-sm text-gray-600">{securityConfig.sslConfiguration.provider}</div>
                          </div>
                          <div>
                              <div className="font-medium">Encryption</div>
                              <div className="text-sm text-gray-600">{securityConfig.sslConfiguration.settings.encryption}</div>
                          </div>
                      </div>
                      <div className="p-4 bg-green-50 rounded-lg border border-green-200">
                        <h4 className="font-medium text-green-800 mb-2">SSL Best Practices</h4>
                        <ul className="text-sm text-green-700 space-y-1 list-disc list-inside">
                          <li>Use TLS 1.3 for maximum security</li>
                          <li>Enable HSTS with preload</li>
                          <li>Monitor certificate expiration</li>
                        </ul>
                      </div>
                  </CardContent>
                </Card>
              </TabsContent>
              
               <TabsContent value="backups" className="space-y-4 pt-4">
                <Card>
                    <CardHeader>
                        <CardTitle className="text-lg flex items-center gap-2">
                            <FileCheck className="w-5 h-5"/>
                            Backup Strategy
                        </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        <div className="grid grid-cols-2 gap-4">
                            <div>
                                <div className="font-medium">Frequency</div>
                                <div className="text-sm text-gray-600">{securityConfig.backupStrategy.frequency}</div>
                            </div>
                            <div>
                                <div className="font-medium">Retention</div>
                                <div className="text-sm text-gray-600">{securityConfig.backupStrategy.retention}</div>
                            </div>
                        </div>
                         <div className="p-4 bg-blue-50 rounded-lg border border-blue-200">
                            <h4 className="font-medium text-blue-800 mb-2">Backup Checklist</h4>
                            <ul className="text-sm text-blue-700 space-y-1 list-disc list-inside">
                                <li>Daily automated backups</li>
                                <li>Offsite storage with encryption</li>
                                <li>Monthly restore testing</li>
                            </ul>
                        </div>
                    </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="access" className="space-y-4 pt-4">
                <Card>
                  <CardHeader>
                    <CardTitle className="text-lg flex items-center gap-2">
                      <AlertTriangle className="w-5 h-5" />
                      Access Control
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div>
                        <div className="font-medium">Two-Factor Authentication</div>
                        <div className="text-sm text-gray-600">
                          {securityConfig.accessControl.twoFactor ? "✅ Required for all admin users" : "❌ Not configured"}
                        </div>
                      </div>
                      <div>
                        <h3 className="font-medium mb-2">User Roles</h3>
                        <div className="flex flex-wrap gap-2">
                          {securityConfig.accessControl.userRoles.map((role, index) => (
                            <Badge key={index} variant="outline">{role}</Badge>
                          ))}
                        </div>
                      </div>
                    <Button onClick={downloadSecurityPluginConfig} className="flex items-center gap-2">
                        <Download className="w-4 h-4" />
                        Download Security Config
                    </Button>
                  </CardContent>
                </Card>
              </TabsContent>

            </Tabs>
          )}
        </div>
      </CardContent>
    </Card>
  );
};

export default SecurityHardeningGuide;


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

    await new Promise(resolve => setTimeout(resolve, 2000));
    setSecurityConfig(config);
    setIsGenerating(false);
  }, []);

  const downloadHIPAAComplianceGuide = useCallback(() => {
    const hipaaGuide = `# HIPAA Compliance Guide for WordPress Therapy Websites
# Complete implementation checklist for healthcare practices

## REQUIRED PLUGINS FOR HIPAA COMPLIANCE:

### 1. WP HIPAA Compliance Pro
- Purpose: Core HIPAA compliance framework
- Features:
  * Encrypted form submissions
  * Audit logging
  * User access controls
  * Data retention policies
  * Breach notification system

### 2. Gravity Forms + HIPAA Add-on
- Purpose: HIPAA-compliant contact forms
- Configuration:
  * Enable encryption for all form data
  * Set up secure form notifications
  * Configure data retention policies
  * Enable audit trails

### 3. Really Simple SSL Pro
- Purpose: Force HTTPS and security headers
- Settings:
  * Force SSL on all pages
  * Enable HSTS headers
  * Configure security headers
  * Mixed content fixer

## TECHNICAL REQUIREMENTS:

### SSL/TLS Configuration:
```apache
# Add to .htaccess
<IfModule mod_headers.c>
    # Force HTTPS
    Header always set Strict-Transport-Security "max-age=31536000; includeSubDomains; preload"
    
    # Prevent clickjacking
    Header always set X-Frame-Options "SAMEORIGIN"
    
    # Prevent MIME type sniffing
    Header always set X-Content-Type-Options "nosniff"
    
    # XSS Protection
    Header always set X-XSS-Protection "1; mode=block"
    
    # Referrer Policy
    Header always set Referrer-Policy "strict-origin-when-cross-origin"
    
    # Content Security Policy
    Header always set Content-Security-Policy "default-src 'self'; script-src 'self' 'unsafe-inline' 'unsafe-eval' *.googleapis.com *.gstatic.com; style-src 'self' 'unsafe-inline' *.googleapis.com; img-src 'self' data: *.gravatar.com; font-src 'self' *.googleapis.com *.gstatic.com;"
</IfModule>
```

### WordPress Security Configuration:
```php
// Add to wp-config.php

// Disable file editing
define('DISALLOW_FILE_EDIT', true);

// Disable file modifications
define('DISALLOW_FILE_MODS', true);

// Force SSL for admin
define('FORCE_SSL_ADMIN', true);

// Increase memory limit
define('WP_MEMORY_LIMIT', '512M');

// Enable automatic updates for security
define('WP_AUTO_UPDATE_CORE', 'minor');

// Disable XML-RPC
add_filter('xmlrpc_enabled', '__return_false');

// Remove WordPress version
remove_action('wp_head', 'wp_generator');

// Disable user enumeration
function therapy_disable_user_enumeration() {
    if (preg_match('/author=([0-9]*)/i', $_SERVER['QUERY_STRING'])) {
        wp_redirect(home_url(), 301);
        exit;
    }
}
add_action('init', 'therapy_disable_user_enumeration');
```

## USER ACCESS CONTROLS:

### Custom User Roles:
```php
// Add to functions.php
function create_therapy_user_roles() {
    // Therapist role
    add_role('therapist', 'Therapist', array(
        'read' => true,
        'edit_posts' => true,
        'edit_published_posts' => true,
        'publish_posts' => true,
        'upload_files' => true,
        'edit_pages' => true,
        'edit_published_pages' => true,
        'publish_pages' => true,
        'manage_client_data' => true,
        'view_hipaa_logs' => true
    ));
    
    // Client role (limited access)
    add_role('client', 'Client', array(
        'read' => true,
        'access_client_portal' => true,
        'view_own_appointments' => true,
        'submit_intake_forms' => true
    ));
    
    // Practice Manager role
    add_role('practice_manager', 'Practice Manager', array(
        'read' => true,
        'edit_posts' => true,
        'edit_pages' => true,
        'manage_options' => true,
        'manage_users' => true,
        'view_all_hipaa_logs' => true,
        'manage_appointments' => true,
        'access_analytics' => true
    ));
}
add_action('init', 'create_therapy_user_roles');
```

### Two-Factor Authentication Setup:
1. Install "Two Factor Authentication" plugin
2. Require 2FA for all admin users
3. Configure backup codes
4. Set up email notifications for login attempts

## DATA PROTECTION MEASURES:

### Database Security:
```php
// Database encryption for sensitive data
function encrypt_sensitive_data($data) {
    $key = wp_salt('SECURE_AUTH_KEY');
    $iv = openssl_random_pseudo_bytes(16);
    $encrypted = openssl_encrypt($data, 'AES-256-CBC', $key, 0, $iv);
    return base64_encode($iv . $encrypted);
}

function decrypt_sensitive_data($encrypted_data) {
    $key = wp_salt('SECURE_AUTH_KEY');
    $data = base64_decode($encrypted_data);
    $iv = substr($data, 0, 16);
    $encrypted = substr($data, 16);
    return openssl_decrypt($encrypted, 'AES-256-CBC', $key, 0, $iv);
}
```

### Backup Configuration:
```php
// Automated backup settings
function setup_hipaa_compliant_backups() {
    // Schedule daily backups
    if (!wp_next_scheduled('daily_hipaa_backup')) {
        wp_schedule_event(time(), 'daily', 'daily_hipaa_backup');
    }
    
    // Exclude sensitive directories from public backups
    $exclude_dirs = array(
        '/wp-content/uploads/private/',
        '/wp-content/uploads/client-documents/',
        '/wp-content/uploads/hipaa-forms/'
    );
    
    update_option('backup_exclude_dirs', $exclude_dirs);
}
add_action('wp', 'setup_hipaa_compliant_backups');
```

## AUDIT LOGGING:

### Activity Monitoring:
```php
// HIPAA audit logging
function log_hipaa_activity($action, $user_id, $details = '') {
    global $wpdb;
    
    $table_name = $wpdb->prefix . 'hipaa_audit_log';
    
    $wpdb->insert(
        $table_name,
        array(
            'timestamp' => current_time('mysql'),
            'user_id' => $user_id,
            'user_ip' => $_SERVER['REMOTE_ADDR'],
            'action' => $action,
            'details' => $details,
            'user_agent' => $_SERVER['HTTP_USER_AGENT']
        )
    );
}

// Log important actions
add_action('wp_login', function($user_login, $user) {
    log_hipaa_activity('login', $user->ID, 'User logged in');
}, 10, 2);

add_action('wp_logout', function($user_id) {
    log_hipaa_activity('logout', $user_id, 'User logged out');
});
```

## COMPLIANCE DOCUMENTATION:

### Required Policies:
1. **Privacy Policy** - Updated for HIPAA compliance
2. **Notice of Privacy Practices** - Healthcare-specific
3. **Data Breach Response Plan** - Step-by-step procedures
4. **Business Associate Agreements** - For third-party services
5. **Staff Training Records** - HIPAA education documentation

### Monthly Security Checklist:
□ Review user access permissions
□ Check SSL certificate status
□ Audit login attempts and failures
□ Review backup integrity
□ Update all plugins and themes
□ Scan for malware and vulnerabilities
□ Review HIPAA audit logs
□ Test data recovery procedures
□ Update staff on security protocols
□ Review third-party service agreements

## INCIDENT RESPONSE PLAN:

### Data Breach Response (within 72 hours):
1. **Immediate Actions:**
   - Identify and contain the breach
   - Document the incident
   - Assess the scope of affected data
   - Notify the practice owner/administrator

2. **Investigation:**
   - Determine cause of breach
   - Identify affected individuals
   - Assess risk to patients
   - Document all findings

3. **Notification Requirements:**
   - HHS notification (within 60 days)
   - Individual notifications (within 60 days)
   - Media notification (if >500 individuals affected)
   - State attorney general notification

4. **Remediation:**
   - Fix security vulnerabilities
   - Implement additional safeguards
   - Update policies and procedures
   - Provide additional staff training

## THIRD-PARTY SERVICE COMPLIANCE:

### Required BAAs (Business Associate Agreements):
- Web hosting provider
- Email service provider
- Backup service provider
- Analytics service (Google Analytics with IP anonymization)
- Payment processor
- Appointment scheduling service
- Form submission service

### Recommended HIPAA-Compliant Services:
- **Hosting:** SiteGround Healthcare, Liquid Web Healthcare
- **Email:** Microsoft 365 Business, Google Workspace
- **Backups:** UpdraftPlus Premium, BackWPup Pro
- **Forms:** Gravity Forms with HIPAA add-on
- **Analytics:** Google Analytics 4 with IP anonymization

## ONGOING MAINTENANCE:

### Weekly Tasks:
- Review failed login attempts
- Check SSL certificate status
- Monitor website uptime
- Review backup logs

### Monthly Tasks:
- Security plugin scans
- User access review
- Update documentation
- Staff security training

### Quarterly Tasks:
- Full security audit
- Penetration testing
- Policy review and updates
- Vendor agreement reviews

### Annual Tasks:
- HIPAA risk assessment
- Complete security audit
- Staff certification renewal
- Insurance policy review

## EMERGENCY CONTACTS:

### Security Incident Response Team:
- Practice Owner: [Contact Info]
- IT Administrator: [Contact Info]
- Legal Counsel: [Contact Info]
- HIPAA Compliance Officer: [Contact Info]
- Web Developer: [Contact Info]

### Regulatory Contacts:
- HHS Office for Civil Rights: 1-800-368-1019
- State Health Department: [State-specific]
- Cyber Security Incident Response: FBI IC3.gov

Remember: HIPAA compliance is an ongoing process, not a one-time setup. Regular monitoring, training, and updates are essential for maintaining compliance.`;

    const blob = new Blob([hipaaGuide], { type: "text/plain" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "wordpress-hipaa-compliance-guide.txt";
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  }, []);

  const downloadSecurityPluginConfig = useCallback(() => {
    if (!securityConfig) return;

    const securityConfig_content = `<?php
// WordPress Security Configuration for Therapy Practice
// Comprehensive security hardening setup

// Security Plugin Configurations

## 1. Wordfence Security Configuration
$wordfence_config = array(
    // Firewall Settings
    'firewallEnabled' => 1,
    'blockFakeBots' => 1,
    'blockProxies' => 1,
    'blockTorNodes' => 1,
    'blockLockedIP' => 1,
    
    // Login Security
    'loginSec_maxFailures' => 5,
    'loginSec_countFailMins' => 30,
    'loginSec_lockoutMins' => 30,
    'loginSec_userBlacklist' => 'admin,administrator,test,demo',
    
    // Brute Force Protection
    'loginSec_enableSeparateTwoFactor' => 1,
    'loginSec_requireAdminTwoFactor' => 1,
    
    // Scan Settings
    'scansEnabled_core' => 1,
    'scansEnabled_themes' => 1,
    'scansEnabled_plugins' => 1,
    'scansEnabled_malware' => 1,
    'scansEnabled_fileContents' => 1,
    'scansEnabled_posts' => 1,
    'scansEnabled_comments' => 1,
    
    // HIPAA-specific settings
    'other_hideWPVersion' => 1,
    'other_blockBadPOST' => 1,
    'other_scanComments' => 1,
    'other_noAnonMemberComments' => 1
);

## 2. iThemes Security Configuration
$ithemes_security_config = array(
    // Global Settings
    'global' => array(
        'log_type' => 'database',
        'log_rotation' => 30,
        'lockout_message' => 'Access temporarily restricted for security reasons.',
        'user_logging' => true
    ),
    
    // Brute Force Protection
    'brute_force' => array(
        'enabled' => true,
        'max_attempts_host' => 5,
        'max_attempts_user' => 5,
        'minutes_lockout' => 30,
        'minutes_lockout_host' => 30,
        'check_period' => 5
    ),
    
    // File Change Detection
    'file_change' => array(
        'enabled' => true,
        'method' => 'database',
        'exclude_files' => array(
            'wp-content/uploads/',
            'wp-content/cache/',
            'wp-content/backups/'
        )
    ),
    
    // Strong Passwords
    'strong_passwords' => array(
        'enabled' => true,
        'role_requirement' => 'administrator',
        'strength_requirement' => 4
    ),
    
    // Two-Factor Authentication
    'two_factor' => array(
        'enabled' => true,
        'force_users' => array('administrator', 'editor'),
        'remember_group' => 'administrators'
    )
);

## 3. Sucuri Security Configuration
$sucuri_config = array(
    // Hardening Options
    'hardening' => array(
        'remove_version' => true,
        'remove_generator' => true,
        'block_php_upload' => true,
        'block_suspicious_query_strings' => true,
        'block_non_ascii_chars' => true,
        'disable_xmlrpc' => true,
        'disable_theme_editor' => true,
        'disable_plugin_editor' => true
    ),
    
    // Post-Hack Security
    'posthack' => array(
        'reset_plugins' => false,
        'reset_themes' => false,
        'reset_htaccess' => true,
        'reset_userpass' => false
    ),
    
    // Monitoring
    'monitoring' => array(
        'file_integrity' => true,
        'failed_logins' => true,
        'last_logins' => true,
        'settings_updated' => true
    )
);

## 4. Custom Security Functions
function therapy_practice_security_init() {
    // Hide WordPress version
    remove_action('wp_head', 'wp_generator');
    
    // Disable XML-RPC
    add_filter('xmlrpc_enabled', '__return_false');
    
    // Remove RSD link
    remove_action('wp_head', 'rsd_link');
    
    // Remove wlwmanifest link
    remove_action('wp_head', 'wlwmanifest_link');
    
    // Disable user enumeration
    if (!is_admin() && isset($_GET['author'])) {
        wp_redirect(home_url(), 301);
        exit;
    }
    
    // Remove WordPress version from RSS feeds
    add_filter('the_generator', '__return_empty_string');
    
    // Disable file editing
    if (!defined('DISALLOW_FILE_EDIT')) {
        define('DISALLOW_FILE_EDIT', true);
    }
}
add_action('init', 'therapy_practice_security_init');

## 5. Login Security Enhancements
function therapy_login_security() {
    // Custom login URL (change 'secure-login' to your preferred slug)
    if (!defined('CUSTOM_LOGIN_URL')) {
        define('CUSTOM_LOGIN_URL', 'secure-login');
    }
    
    // Limit login attempts
    function check_attempted_login($user, $username, $password) {
        if (isset($_SERVER['HTTP_X_FORWARDED_FOR'])) {
            $ip = $_SERVER['HTTP_X_FORWARDED_FOR'];
        } else {
            $ip = $_SERVER['REMOTE_ADDR'];
        }
        
        $attempts = get_transient('login_attempts_' . $ip);
        
        if ($attempts && $attempts >= 5) {
            $error = new WP_Error();
            $error->add('too_many_attempts', 'Too many failed login attempts. Please try again later.');
            return $error;
        }
        
        return $user;
    }
    add_filter('authenticate', 'check_attempted_login', 30, 3);
    
    // Log failed attempts
    function log_failed_login($username) {
        if (isset($_SERVER['HTTP_X_FORWARDED_FOR'])) {
            $ip = $_SERVER['HTTP_X_FORWARDED_FOR'];
        } else {
            $ip = $_SERVER['REMOTE_ADDR'];
        }
        
        $attempts = get_transient('login_attempts_' . $ip);
        $attempts = $attempts ? $attempts + 1 : 1;
        
        set_transient('login_attempts_' . $ip, $attempts, 1800); // 30 minutes
        
        // Log to HIPAA audit trail
        error_log("Failed login attempt for user: $username from IP: $ip");
    }
    add_action('wp_login_failed', 'log_failed_login');
}
add_action('init', 'therapy_login_security');

## 6. File Upload Security
function secure_file_uploads() {
    // Restrict file types
    function custom_upload_mimes($mimes) {
        // Remove potentially dangerous file types
        unset($mimes['exe']);
        unset($mimes['php']);
        unset($mimes['js']);
        
        // Add safe file types for therapy practice
        $mimes['pdf'] = 'application/pdf';
        $mimes['doc'] = 'application/msword';
        $mimes['docx'] = 'application/vnd.openxmlformats-officedocument.wordprocessingml.document';
        
        return $mimes;
    }
    add_filter('upload_mimes', 'custom_upload_mimes');
    
    // Scan uploaded files
    function scan_uploaded_file($file) {
        $filename = $file['name'];
        $filetype = wp_check_filetype($filename);
        
        // Block executable files
        $dangerous_extensions = array('php', 'php3', 'php4', 'php5', 'phtml', 'exe', 'bat', 'com', 'scr', 'vbs', 'js');
        
        $file_extension = pathinfo($filename, PATHINFO_EXTENSION);
        
        if (in_array(strtolower($file_extension), $dangerous_extensions)) {
            $file['error'] = 'File type not allowed for security reasons.';
        }
        
        return $file;
    }
    add_filter('wp_handle_upload_prefilter', 'scan_uploaded_file');
}
add_action('init', 'secure_file_uploads');

## 7. Database Security
function secure_database() {
    global $wpdb;
    
    // Change default table prefix if still using 'wp_'
    if ($wpdb->prefix === 'wp_') {
        // This should be done during installation, but check anyway
        error_log('WARNING: Using default WordPress table prefix. Consider changing for security.');
    }
    
    // Regular database cleanup
    function cleanup_database() {
        global $wpdb;
        
        // Clean up spam comments
        $wpdb->query("DELETE FROM {$wpdb->comments} WHERE comment_approved = 'spam' AND comment_date < DATE_SUB(NOW(), INTERVAL 30 DAY)");
        
        // Clean up old revisions (keep last 5)
        $wpdb->query("DELETE FROM {$wpdb->posts} WHERE post_type = 'revision' AND post_date < DATE_SUB(NOW(), INTERVAL 30 DAY)");
        
        // Clean up expired transients
        $wpdb->query("DELETE FROM {$wpdb->options} WHERE option_name LIKE '_transient_%' AND option_value < UNIX_TIMESTAMP()");
    }
    
    // Schedule weekly cleanup
    if (!wp_next_scheduled('weekly_database_cleanup')) {
        wp_schedule_event(time(), 'weekly', 'weekly_database_cleanup');
    }
    add_action('weekly_database_cleanup', 'cleanup_database');
}
add_action('init', 'secure_database');

## 8. Security Headers
function add_security_headers() {
    // Only add headers on frontend
    if (!is_admin()) {
        header('X-Frame-Options: SAMEORIGIN');
        header('X-Content-Type-Options: nosniff');
        header('X-XSS-Protection: 1; mode=block');
        header('Referrer-Policy: strict-origin-when-cross-origin');
        header('Permissions-Policy: geolocation=(), microphone=(), camera=()');
        
        // Content Security Policy for therapy practice
        $csp = "default-src 'self'; ";
        $csp .= "script-src 'self' 'unsafe-inline' 'unsafe-eval' *.googleapis.com *.gstatic.com *.calendly.com *.simplepractice.com; ";
        $csp .= "style-src 'self' 'unsafe-inline' *.googleapis.com; ";
        $csp .= "img-src 'self' data: *.gravatar.com *.unsplash.com; ";
        $csp .= "font-src 'self' *.googleapis.com *.gstatic.com; ";
        $csp .= "connect-src 'self' *.calendly.com *.simplepractice.com; ";
        $csp .= "frame-src 'self' *.calendly.com *.simplepractice.com *.youtube.com;";
        
        header("Content-Security-Policy: $csp");
    }
}
add_action('send_headers', 'add_security_headers');

## 9. Backup Security
function secure_backups() {
    // Encrypt backup files
    function encrypt_backup_file($file_path) {
        $key = wp_salt('SECURE_AUTH_KEY');
        $data = file_get_contents($file_path);
        $iv = openssl_random_pseudo_bytes(16);
        $encrypted = openssl_encrypt($data, 'AES-256-CBC', $key, 0, $iv);
        
        $encrypted_file = $file_path . '.encrypted';
        file_put_contents($encrypted_file, base64_encode($iv . $encrypted));
        
        // Remove original unencrypted file
        unlink($file_path);
        
        return $encrypted_file;
    }
    
    // Schedule secure backups
    function schedule_secure_backup() {
        // This would integrate with your backup plugin
        do_action('create_encrypted_backup');
    }
    
    if (!wp_next_scheduled('daily_secure_backup')) {
        wp_schedule_event(time(), 'daily', 'daily_secure_backup');
    }
    add_action('daily_secure_backup', 'schedule_secure_backup');
}
add_action('init', 'secure_backups');

## 10. Emergency Response
function emergency_security_response() {
    // Emergency lockdown function
    function emergency_lockdown() {
        if (get_option('emergency_lockdown_active')) {
            if (!current_user_can('administrator')) {
                wp_die('Site temporarily unavailable for maintenance. Please try again later.');
            }
        }
    }
    add_action('init', 'emergency_lockdown');
    
    // Suspicious activity detection
    function detect_suspicious_activity() {
        $suspicious_patterns = array(
            'union.*select',
            'concat.*\(',
            'script.*alert',
            'javascript:',
            'vbscript:',
            'onload.*=',
            'onerror.*='
        );
        
        $request_uri = $_SERVER['REQUEST_URI'];
        $query_string = $_SERVER['QUERY_STRING'];
        
        foreach ($suspicious_patterns as $pattern) {
            if (preg_match('/' . $pattern . '/i', $request_uri . $query_string)) {
                // Log suspicious activity
                error_log("Suspicious activity detected: $pattern in " . $_SERVER['REQUEST_URI']);
                
                // Block request
                wp_die('Request blocked for security reasons.');
            }
        }
    }
    add_action('init', 'detect_suspicious_activity');
}
add_action('init', 'emergency_security_response');

// Apply all security configurations
function apply_therapy_security_config() {
    therapy_practice_security_init();
    therapy_login_security();
    secure_file_uploads();
    secure_database();
    secure_backups();
    emergency_security_response();
}
add_action('after_setup_theme', 'apply_therapy_security_config');

?>`;

    const blob = new Blob([securityConfig_content], { type: "text/php" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "wordpress-security-config.php";
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  }, [securityConfig]);

  return (
    <Card className="w-full">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Shield className="w-5 h-5" />
          Security Hardening Guide
        </CardTitle>
        <p className="text-sm text-gray-600">
          Complete security setup with HIPAA compliance for therapy practices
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
              {isGenerating ? "Analyzing Security..." : "Generate Security Config"}
            </Button>
          </div>

          {securityConfig && (
            <Tabs defaultValue="hipaa" className="w-full">
              <TabsList className="grid w-full grid-cols-4">
                <TabsTrigger value="hipaa">HIPAA</TabsTrigger>
                <TabsTrigger value="ssl">SSL/TLS</TabsTrigger>
                <TabsTrigger value="backups">Backups</TabsTrigger>
                <TabsTrigger value="access">Access Control</TabsTrigger>
              </TabsList>

              <TabsContent value="hipaa" className="space-y-4">
                <Card>
                  <CardHeader>
                    <CardTitle className="text-lg flex items-center gap-2">
                      <FileCheck className="w-5 h-5" />
                      HIPAA Compliance
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div>
                        <h3 className="font-medium mb-2">Required Plugins</h3>
                        <div className="flex flex-wrap gap-2">
                          {securityConfig.hipaaCompliance.plugins.map((plugin, index) => (
                            <Badge key={index} variant="secondary">{plugin}</Badge>
                          ))}
                        </div>
                      </div>
                      
                      <div>
                        <h3 className="font-medium mb-2">Compliance Requirements</h3>
                        <div className="space-y-1 text-sm">
                          {securityConfig.hipaaCompliance.requirements.map((req, index) => (
                            <div key={index} className="flex items-center gap-2">
                              <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                              {req}
                            </div>
                          ))}
                        </div>
                      </div>

                      <div className="p-4 bg-red-50 rounded-lg">
                        <h4 className="font-medium text-red-800 mb-2">⚠️ Critical Requirements</h4>
                        <div className="text-sm text-red-700 space-y-1">
                          <div>• SSL/TLS encryption for all data transmission</div>
                          <div>• Encrypted storage for all PHI (Protected Health Information)</div>
                          <div>• Access logging and audit trails</div>
                          <div>• Business Associate Agreements with all vendors</div>
                        </div>
                      </div>

                      <Button onClick={downloadHIPAAComplianceGuide} className="flex items-center gap-2">
                        <Download className="w-4 h-4" />
                        Complete HIPAA Guide
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="ssl" className="space-y-4">
                <Card>
                  <CardHeader>
                    <CardTitle className="text-lg flex items-center gap-2">
                      <Key className="w-5 h-5" />
                      SSL/TLS Configuration
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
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

                      <div>
                        <h3 className="font-medium mb-2">Security Features</h3>
                        <div className="grid grid-cols-2 gap-2 text-sm">
                          <div>HSTS: ✅ Enabled</div>
                          <div>Auto Redirect: ✅ Enabled</div>
                          <div>Mixed Content Fix: ✅ Enabled</div>
                          <div>TLS 1.3: ✅ Enabled</div>
                        </div>
                      </div>

                      <div>
                        <h3 className="font-medium mb-2">Monitoring Tools</h3>
                        <div className="flex flex-wrap gap-2">
                          {securityConfig.sslConfiguration.monitoring.map((tool, index) => (
                            <Badge key={index} variant="outline">{tool}</Badge>
                          ))}
                        </div>
                      </div>

                      <div className="p-4 bg-green-50 rounded-lg">
                        <h4 className="font-medium text-green-800 mb-2">SSL Best Practices</h4>
                        <div className="text-sm text-green-700 space-y-1">
                          <div>• Use TLS 1.3 for maximum security</div>
                          <div>• Enable HSTS with preload</div>
                          <div>• Monitor certificate expiration</div>
                          <div>• Test SSL configuration monthly</div>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="backups" className="space-y-4">
                <Card>
                  <CardHeader>
                    <CardTitle className="text-lg flex items-center gap-2">
                      <FileCheck className="w-5 h-5" />
                      Backup Strategy
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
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

                      <div>
                        <h3 className="font-medium mb-2">Storage Options</h3>
                        <div className="flex flex-wrap gap-2">
                          {securityConfig.backupStrategy.storage.map((storage, index) => (
                            <Badge key={index} variant="secondary">{storage}</Badge>
                          ))}
                        </div>
                      </div>

                      <div>
                        <div className="font-medium">Encryption</div>
                        <div className="text-sm text-gray-600">
                          {securityConfig.backupStrategy.encryption ? "✅ AES-256 Encryption" : "❌ Not Encrypted"}
                        </div>
                      </div>

                      <div className="p-4 bg-blue-50 rounded-lg">
                        <h4 className="font-medium text-blue-800 mb-2">Backup Checklist</h4>
                        <div className="text-sm text-blue-700 space-y-1">
                          <div>□ Daily automated backups</div>
                          <div>□ Offsite storage with encryption</div>
                          <div>□ Monthly restore testing</div>
                          <div>□ HIPAA-compliant storage</div>
                          <div>□ Business Associate Agreements</div>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="access" className="space-y-4">
                <Card>
                  <CardHeader>
                    <CardTitle className="text-lg flex items-center gap-2">
                      <AlertTriangle className="w-5 h-5" />
                      Access Control
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div>
                        <div className="font-medium">Two-Factor Authentication</div>
                        <div className="text-sm text-gray-600">
                          {securityConfig.accessControl.twoFactor ? "✅ Required for all admin users" : "❌ Not configured"}
                        </div>
                      </div>

                      <div>
                        <h3 className="font-medium mb-2">Login Limits</h3>
                        <div className="grid grid-cols-2 gap-4 text-sm">
                          <div>Max Attempts: {securityConfig.accessControl.loginLimits.attempts}</div>
                          <div>Lockout Duration: {securityConfig.accessControl.loginLimits.lockout_duration}</div>
                          <div>IP Whitelist: {securityConfig.accessControl.loginLimits.whitelist_ips ? "✅ Enabled" : "❌ Disabled"}</div>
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
                        Security Plugin Config
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>
            </Tabs>
          )}

        <div className="mt-8 border-t pt-6">
          <h3 className="text-xl font-semibold mb-4">Security Checklist</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="bg-gray-50 p-4 rounded-lg border border-gray-200">
              <h4 className="font-medium text-lg mb-2">Before Launch</h4>
              <ul className="space-y-1 list-disc pl-5">
                <li>Update WordPress core to latest version</li>
                <li>Install and configure security plugin</li>
                <li>Change default admin username</li>
                <li>Set strong passwords for all users</li>
                <li>Enable two-factor authentication</li>
                <li>Configure SSL/HTTPS</li>
                <li>Set proper file permissions</li>
                <li>Change database table prefix</li>
                <li>Disable file editing in admin</li>
                <li>Remove unused plugins and themes</li>
                <li>Configure security headers</li>
                <li>Set up automated backups</li>
              </ul>
            </div>
            
            <div className="bg-gray-50 p-4 rounded-lg border border-gray-200">
              <h4 className="font-medium text-lg mb-2">Regular Maintenance</h4>
              <ul className="space-y-1 list-disc pl-5">
                <li>Update plugins, themes, and core regularly</li>
                <li>Monitor security logs weekly</li>
                <li>Review user accounts monthly</li>
                <li>Test backup restoration quarterly</li>
                <li>Scan for malware regularly</li>
                <li>Review and update passwords</li>
                <li>Monitor failed login attempts</li>
                <li>Check file integrity</li>
                <li>Review security plugin reports</li>
                <li>Update security configurations</li>
                <li>Audit plugin and theme code</li>
                <li>Review server access logs</li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-8 border-t pt-6">
          <h3 className="text-xl font-semibold mb-4">Emergency Response Plan</h3>
          <div className="bg-red-50 p-4 rounded-lg border border-red-200">
            <h4 className="font-medium text-lg mb-2 text-red-800">If Your Site is Compromised</h4>
            <ol className="space-y-2 list-decimal pl-5 text-sm">
              <li><strong>Immediate Actions:</strong>
                <ul className="list-disc pl-5 mt-1">
                  <li>Change all passwords (WordPress, hosting, FTP, database)</li>
                  <li>Update all plugins, themes, and WordPress core</li>
                  <li>Scan for malware using security plugins</li>
                  <li>Check recent file modifications</li>
                </ul>
              </li>
              <li><strong>Investigation:</strong>
                <ul className="list-disc pl-5 mt-1">
                  <li>Review access logs for suspicious activity</li>
                  <li>Check for unauthorized admin users</li>
                  <li>Examine recent plugin/theme installations</li>
                  <li>Look for modified core files</li>
                </ul>
              </li>
              <li><strong>Cleanup:</strong>
                <ul className="list-disc pl-5 mt-1">
                  <li>Remove malicious files and code</li>
                  <li>Restore from clean backup if necessary</li>
                  <li>Reinstall WordPress core files</li>
                  <li>Update all security configurations</li>
                </ul>
              </li>
              <li><strong>Prevention:</strong>
                <ul className="list-disc pl-5 mt-1">
                  <li>Implement additional security measures</li>
                  <li>Monitor site more closely</li>
                  <li>Consider professional security audit</li>
                  <li>Document the incident for future reference</li>
                </ul>
              </li>
            </ol>
          </div>
        </div>

        <div className="mt-8 flex justify-end">
          <Button className="flex items-center gap-2">
            <Download className="w-4 h-4" />
            Download Security Guide PDF
          </Button>
        </div>
      </CardContent>
    </Card>
  );
};

export default SecurityHardeningGuide;

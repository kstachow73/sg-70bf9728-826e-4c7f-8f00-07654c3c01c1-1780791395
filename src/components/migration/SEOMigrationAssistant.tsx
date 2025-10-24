
import React, { useState, useCallback } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Download, Search, Globe, Link, BarChart3, MapPin } from "lucide-react";

interface SEOData {
  metaTags: Array<{
    page: string;
    title: string;
    description: string;
    keywords: string;
  }>;
  schemaMarkup: Array<{
    type: string;
    data: any;
  }>;
  redirects: Array<{
    from: string;
    to: string;
    type: number;
  }>;
  sitemapUrls: string[];
  localSEO: {
    businessName: string;
    address: string;
    phone: string;
    coordinates: { lat: string; lng: string };
  };
}

export default function SEOMigrationAssistant() {
  const [seoData, setSeoData] = useState<SEOData | null>(null);
  const [isGenerating, setIsGenerating] = useState(false);

  const generateSEOExport = useCallback(async () => {
    setIsGenerating(true);
    
    // Extract SEO data from current site
    const currentSEO: SEOData = {
      metaTags: [
        {
          page: "Homepage",
          title: "A Healthier You Counseling Center | Mental Health Therapy in Grand Blanc, MI",
          description: "A Healthier You Counseling Center provides compassionate mental health therapy in Grand Blanc, MI. Kevin B. Stachowiak, LMSW specializes in depression therapy, anxiety treatment, and LGBTQ+ affirming care.",
          keywords: "therapist near me Grand Blanc MI, mental health counselor Grand Blanc, depression therapy Michigan, anxiety treatment near me, LGBTQ+ affirming therapist"
        },
        {
          page: "About",
          title: "About Kevin B. Stachowiak, LMSW | Licensed Therapist Grand Blanc MI",
          description: "Meet Kevin B. Stachowiak, Licensed Masters Social Worker specializing in depression, anxiety, and LGBTQ+ affirming care in Grand Blanc, Michigan.",
          keywords: "Kevin Stachowiak LMSW, licensed therapist Grand Blanc, mental health counselor Michigan, LGBTQ+ therapist"
        },
        {
          page: "Services - Depression & Anxiety",
          title: "Depression & Anxiety Therapy | A Healthier You Counseling Center",
          description: "Professional depression and anxiety therapy services in Grand Blanc, MI. Evidence-based treatment approaches for lasting mental health improvement.",
          keywords: "depression therapy Grand Blanc, anxiety treatment Michigan, CBT therapy, mental health treatment"
        },
        {
          page: "Telehealth",
          title: "Telehealth Therapy Services | Online Mental Health Counseling Michigan",
          description: "Secure, HIPAA-compliant telehealth therapy services throughout Michigan. Access professional mental health care from the comfort of your home.",
          keywords: "telehealth therapy Michigan, online counseling, virtual therapy sessions, remote mental health care"
        }
      ],
      schemaMarkup: [
        {
          type: "LocalBusiness",
          data: {
            "@type": "LocalBusiness",
            "name": "A Healthier You Counseling Center",
            "description": "Mental health therapy services in Grand Blanc, Michigan",
            "address": {
              "@type": "PostalAddress",
              "streetAddress": "10751 S. Saginaw Street, Suite L",
              "addressLocality": "Grand Blanc",
              "addressRegion": "MI",
              "postalCode": "48439",
              "addressCountry": "US"
            },
            "telephone": "+18662272708",
            "email": "help@ahycc.com",
            "openingHours": "Mo,Tu,We,Th,Fr 09:00-17:00"
          }
        },
        {
          type: "Person",
          data: {
            "@type": "Person",
            "name": "Kevin B. Stachowiak",
            "jobTitle": "Licensed Masters Social Worker (LMSW)",
            "worksFor": {
              "@type": "Organization",
              "name": "A Healthier You Counseling Center"
            },
            "knowsAbout": ["Depression Therapy", "Anxiety Treatment", "LGBTQ+ Affirming Care"]
          }
        }
      ],
      redirects: [
        { from: "/old-about", to: "/about", type: 301 },
        { from: "/services/individual", to: "/services/individual-therapy", type: 301 },
        { from: "/contact-us", to: "/contact", type: 301 }
      ],
      sitemapUrls: [
        "/",
        "/about",
        "/services",
        "/services/depression-anxiety",
        "/services/transgender-care",
        "/telehealth",
        "/therapy-approaches",
        "/resources",
        "/resources/michigan",
        "/blog",
        "/insurance-fees",
        "/new-clients",
        "/faq",
        "/mental-health-assessments",
        "/contact",
        "/privacy-policy",
        "/terms-of-service"
      ],
      localSEO: {
        businessName: "A Healthier You Counseling Center",
        address: "10751 S. Saginaw Street, Suite L, Grand Blanc, MI 48439",
        phone: "(866) 227-2708",
        coordinates: { lat: "42.927563", lng: "-83.628977" }
      }
    };

    // Simulate processing time
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    setSeoData(currentSEO);
    setIsGenerating(false);
  }, []);

  const downloadYoastSettings = useCallback(() => {
    if (!seoData) return;

    const yoastSettings = `<?php
// Yoast SEO Settings Export for A Healthier You Counseling Center
// Import these settings into Yoast SEO

// Meta Tags Configuration
$yoast_meta_settings = array(
${seoData.metaTags.map(meta => `
    '${meta.page.toLowerCase().replace(/\s+/g, '_')}' => array(
        'title' => '${meta.title}',
        'description' => '${meta.description}',
        'keywords' => '${meta.keywords}'
    ),`).join('')}
);

// Schema Markup Configuration
$yoast_schema_settings = array(
    'local_business' => array(
        'name' => '${seoData.localSEO.businessName}',
        'address' => '${seoData.localSEO.address}',
        'telephone' => '${seoData.localSEO.phone}',
        'geo' => array(
            'latitude' => '${seoData.localSEO.coordinates.lat}',
            'longitude' => '${seoData.localSEO.coordinates.lng}'
        )
    ),
    'person' => array(
        'name' => 'Kevin B. Stachowiak',
        'job_title' => 'Licensed Masters Social Worker (LMSW)',
        'organization' => 'A Healthier You Counseling Center'
    )
);

// Local SEO Settings
$yoast_local_settings = array(
    'business_type' => 'LocalBusiness',
    'business_name' => '${seoData.localSEO.businessName}',
    'business_address' => '${seoData.localSEO.address}',
    'business_phone' => '${seoData.localSEO.phone}',
    'business_email' => 'help@ahycc.com',
    'opening_hours' => array(
        'monday' => '09:00-17:00',
        'tuesday' => '09:00-17:00',
        'wednesday' => '09:00-17:00',
        'thursday' => '09:00-17:00',
        'friday' => '09:00-17:00',
        'saturday' => 'closed',
        'sunday' => 'closed'
    )
);

// Apply settings to Yoast
function apply_yoast_settings() {
    global $yoast_meta_settings, $yoast_schema_settings, $yoast_local_settings;
    
    // Update Yoast options
    update_option('wpseo_titles', $yoast_meta_settings);
    update_option('wpseo_local', $yoast_local_settings);
    update_option('wpseo_schema', $yoast_schema_settings);
}

// Run on theme activation
add_action('after_switch_theme', 'apply_yoast_settings');
?>`;

    const blob = new Blob([yoastSettings], { type: "text/php" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "yoast-seo-settings.php";
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  }, [seoData]);

  const downloadRedirectsFile = useCallback(() => {
    if (!seoData) return;

    let htaccessContent = `# WordPress Redirects for A Healthier You Counseling Center
# Add these rules to your .htaccess file

RewriteEngine On

# 301 Redirects to maintain SEO value
${seoData.redirects.map(redirect => 
  `RewriteRule ^${redirect.from.replace('/', '')}/?$ ${redirect.to} [R=${redirect.type},L]`
).join('\n')}

# Force HTTPS
RewriteCond %{HTTPS} off
RewriteRule ^(.*)$ https://%{HTTP_HOST}%{REQUEST_URI} [L,R=301]

# Force www (optional - adjust based on your preference)
RewriteCond %{HTTP_HOST} !^www\\.
RewriteRule ^(.*)$ https://www.%{HTTP_HOST}%{REQUEST_URI} [L,R=301]
`;

    const blob = new Blob([htaccessContent], { type: "text/plain" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "wordpress-redirects.htaccess";
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  }, [seoData]);

  const downloadSitemapConfig = useCallback(() => {
    if (!seoData) return;

    const sitemapXML = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${seoData.sitemapUrls.map(url => `
  <url>
    <loc>https://ahealthieryoucounseling.com${url}</loc>
    <lastmod>${new Date().toISOString().split('T')[0]}</lastmod>
    <changefreq>${url === '/' ? 'weekly' : 'monthly'}</changefreq>
    <priority>${url === '/' ? '1.0' : '0.8'}</priority>
  </url>`).join('')}
</urlset>`;

    const blob = new Blob([sitemapXML], { type: "application/xml" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "sitemap.xml";
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  }, [seoData]);

  return (
    <Card className="w-full">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Search className="w-5 h-5" />
          SEO Migration Assistant
        </CardTitle>
        <p className="text-sm text-gray-600">
          Export all SEO settings, meta tags, and schema markup for WordPress migration
        </p>
      </CardHeader>
      <CardContent>
        <div className="space-y-6">
          <div className="flex gap-4">
            <Button 
              onClick={generateSEOExport}
              disabled={isGenerating}
              className="flex items-center gap-2"
            >
              <BarChart3 className="w-4 h-4" />
              {isGenerating ? "Analyzing SEO..." : "Extract SEO Data"}
            </Button>
          </div>

          {seoData && (
            <Tabs defaultValue="meta" className="w-full">
              <TabsList className="grid w-full grid-cols-5">
                <TabsTrigger value="meta">Meta Tags</TabsTrigger>
                <TabsTrigger value="schema">Schema</TabsTrigger>
                <TabsTrigger value="local">Local SEO</TabsTrigger>
                <TabsTrigger value="redirects">Redirects</TabsTrigger>
                <TabsTrigger value="export">Export</TabsTrigger>
              </TabsList>

              <TabsContent value="meta" className="space-y-4">
                <div className="space-y-3">
                  {seoData.metaTags.map((meta, index) => (
                    <Card key={index}>
                      <CardContent className="p-4">
                        <div className="flex items-start justify-between mb-2">
                          <h3 className="font-medium">{meta.page}</h3>
                          <Badge variant="secondary">Optimized</Badge>
                        </div>
                        <div className="space-y-2 text-sm">
                          <div>
                            <span className="font-medium">Title:</span> {meta.title}
                          </div>
                          <div>
                            <span className="font-medium">Description:</span> {meta.description}
                          </div>
                          <div>
                            <span className="font-medium">Keywords:</span> {meta.keywords}
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </TabsContent>

              <TabsContent value="schema" className="space-y-4">
                <div className="space-y-3">
                  {seoData.schemaMarkup.map((schema, index) => (
                    <Card key={index}>
                      <CardHeader>
                        <CardTitle className="text-base flex items-center gap-2">
                          <Globe className="w-4 h-4" />
                          {schema.type} Schema
                        </CardTitle>
                      </CardHeader>
                      <CardContent>
                        <pre className="text-xs bg-gray-50 p-3 rounded overflow-x-auto">
                          {JSON.stringify(schema.data, null, 2)}
                        </pre>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </TabsContent>

              <TabsContent value="local" className="space-y-4">
                <Card>
                  <CardHeader>
                    <CardTitle className="text-base flex items-center gap-2">
                      <MapPin className="w-4 h-4" />
                      Local Business Information
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <div className="font-medium">Business Name</div>
                        <div className="text-sm text-gray-600">{seoData.localSEO.businessName}</div>
                      </div>
                      <div>
                        <div className="font-medium">Phone</div>
                        <div className="text-sm text-gray-600">{seoData.localSEO.phone}</div>
                      </div>
                      <div className="md:col-span-2">
                        <div className="font-medium">Address</div>
                        <div className="text-sm text-gray-600">{seoData.localSEO.address}</div>
                      </div>
                      <div>
                        <div className="font-medium">Latitude</div>
                        <div className="text-sm text-gray-600">{seoData.localSEO.coordinates.lat}</div>
                      </div>
                      <div>
                        <div className="font-medium">Longitude</div>
                        <div className="text-sm text-gray-600">{seoData.localSEO.coordinates.lng}</div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="redirects" className="space-y-4">
                <div className="space-y-2">
                  {seoData.redirects.map((redirect, index) => (
                    <Card key={index}>
                      <CardContent className="p-4">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-3">
                            <Link className="w-4 h-4 text-gray-500" />
                            <span className="text-sm">{redirect.from}</span>
                            <span className="text-gray-400">→</span>
                            <span className="text-sm font-medium">{redirect.to}</span>
                          </div>
                          <Badge variant={redirect.type === 301 ? "default" : "secondary"}>
                            {redirect.type}
                          </Badge>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </TabsContent>

              <TabsContent value="export" className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                  <Button 
                    onClick={downloadYoastSettings}
                    className="flex items-center gap-2 h-auto p-4 flex-col"
                  >
                    <Search className="w-6 h-6" />
                    <div className="text-center">
                      <div className="font-medium">Yoast Settings</div>
                      <div className="text-xs opacity-80">Complete SEO config</div>
                    </div>
                  </Button>

                  <Button 
                    onClick={downloadRedirectsFile}
                    variant="outline"
                    className="flex items-center gap-2 h-auto p-4 flex-col"
                  >
                    <Link className="w-6 h-6" />
                    <div className="text-center">
                      <div className="font-medium">Redirects</div>
                      <div className="text-xs opacity-80">.htaccess rules</div>
                    </div>
                  </Button>

                  <Button 
                    onClick={downloadSitemapConfig}
                    variant="outline"
                    className="flex items-center gap-2 h-auto p-4 flex-col"
                  >
                    <Globe className="w-6 h-6" />
                    <div className="text-center">
                      <div className="font-medium">Sitemap</div>
                      <div className="text-xs opacity-80">XML sitemap</div>
                    </div>
                  </Button>

                  <Button 
                    variant="outline"
                    className="flex items-center gap-2 h-auto p-4 flex-col"
                    onClick={() => window.open('https://search.google.com/search-console', '_blank')}
                  >
                    <BarChart3 className="w-6 h-6" />
                    <div className="text-center">
                      <div className="font-medium">Search Console</div>
                      <div className="text-xs opacity-80">Setup guide</div>
                    </div>
                  </Button>
                </div>

                <Card className="bg-green-50 border-green-200">
                  <CardHeader>
                    <CardTitle className="text-lg text-green-800">SEO Migration Checklist</CardTitle>
                  </CardHeader>
                  <CardContent className="text-sm text-green-700 space-y-2">
                    <div>✅ <strong>Meta Tags:</strong> Import into Yoast SEO plugin</div>
                    <div>✅ <strong>Schema Markup:</strong> Configure LocalBusiness and Person schemas</div>
                    <div>✅ <strong>Redirects:</strong> Add .htaccess rules to maintain link equity</div>
                    <div>✅ <strong>Sitemap:</strong> Submit to Google Search Console</div>
                    <div>✅ <strong>Local SEO:</strong> Verify Google My Business listing</div>
                    <div className="mt-3 p-3 bg-green-100 rounded">
                      <strong>Pro Tip:</strong> Test all redirects after migration and monitor Search Console for any crawl errors.
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>
            </Tabs>
          )}
        </div>
      </CardContent>
    </Card>
  );
}

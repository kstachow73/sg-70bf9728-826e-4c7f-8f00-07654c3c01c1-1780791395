
import { useEffect } from "react";
import Head from "next/head";

interface SiteMapGeneratorProps {
  domain: string;
  routes: string[];
  excludePatterns?: string[];
}

export default function SiteMapGenerator({
  domain = "https://ahycc.com",
  routes = [
    "/",
    "/about",
    "/services",
    "/resources",
    "/blog",
    "/insurance-fees",
    "/new-clients",
    "/faq",
    "/mental-health-assessments",
    "/contact",
    "/privacy-policy",
    "/terms-of-service"
  ],
  excludePatterns = ["/api/", "/_", "/404"]
}: SiteMapGeneratorProps) {
  
  useEffect(() => {
    // This component doesn't render anything visible
    // It's just for generating the sitemap.xml file
    // In a production environment, you would generate this server-side
  }, []);

  const generateSitemapXml = () => {
    const baseUrl = domain.endsWith("/") ? domain.slice(0, -1) : domain;
    
    // Filter out excluded routes
    const filteredRoutes = routes.filter(route => 
      !excludePatterns.some(pattern => route.includes(pattern))
    );
    
    const urlElements = filteredRoutes.map(route => {
      // Determine priority based on route depth
      const depth = (route.match(/\//g) || []).length;
      const priority = Math.max(0.1, 1 - (depth * 0.2)).toFixed(1);
      
      // Determine change frequency based on route type
      let changefreq = "monthly";
      if (route === "/") changefreq = "weekly";
      if (route.includes("/blog")) changefreq = "weekly";
      if (route.includes("/resources")) changefreq = "weekly";
      
      return `
  <url>
    <loc>${baseUrl}${route}</loc>
    <lastmod>${new Date().toISOString().split('T')[0]}</lastmod>
    <changefreq>${changefreq}</changefreq>
    <priority>${priority}</priority>
  </url>`;
    }).join("");
    
    return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urlElements}
</urlset>`;
  };

  return (
    <Head>
      {/* This link element tells search engines where to find your sitemap */}
      <link rel="sitemap" type="application/xml" href="/sitemap.xml" />
    </Head>
  );
}

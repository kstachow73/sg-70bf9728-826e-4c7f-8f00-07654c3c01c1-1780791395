
import { GetServerSideProps } from "next";
import { siteConfig, navigationConfig } from "@/config/siteConfig";

// Function to extract all routes from navigation config
function extractRoutesFromNavigation(nav: any): string[] {
  const routes: string[] = [];
  
  // Process main navigation items
  nav.mainNav.forEach((item: any) => {
    if (item.href) {
      routes.push(item.href);
    }
    
    // Process child items if any
    if (item.children && item.children.length > 0) {
      item.children.forEach((child: any) => {
        if (child.href && !child.external) {
          routes.push(child.href);
        }
      });
    }
  });
  
  // Process footer navigation items
  Object.values(nav.footerNav).forEach((section: any) => {
    (section as any[]).forEach((item: any) => {
      if (item.href && !item.external) {
        routes.push(item.href);
      }
    });
  });
  
  // Remove duplicates and filter out external links
  return [...new Set(routes)].filter(route => !route.startsWith('http'));
}

// Generate dynamic sitemap
const SitemapXml: React.FC = () => null;

export const getServerSideProps: GetServerSideProps = async ({ res }) => {
  // Get all routes from navigation config
  const routes = extractRoutesFromNavigation(navigationConfig);
  
  // Add additional routes that might not be in navigation
  const additionalRoutes = [
    "/",
    "/privacy-policy",
    "/terms-of-service",
    "/resources/seasonal-depression",
    "/resources/anxiety-toolkit",
    "/resources/depression-recovery",
    "/resources/self-care",
    "/blog",
    "/mental-health-assessments"
  ];
  
  // Combine all routes and remove duplicates
  const allRoutes = [...new Set([...routes, ...additionalRoutes])];
  
  // Generate sitemap XML
  const domain = siteConfig.url.endsWith("/") ? siteConfig.url.slice(0, -1) : siteConfig.url;
  const lastmod = new Date().toISOString();
  
  let xml = '<?xml version="1.0" encoding="UTF-8"?>\n';
  xml += '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n';
  
  // Add homepage with highest priority
  xml += '  <url>\n';
  xml += `    <loc>${domain}/</loc>\n`;
  xml += `    <lastmod>${lastmod}</lastmod>\n`;
  xml += '    <changefreq>daily</changefreq>\n';
  xml += '    <priority>1.0</priority>\n';
  xml += '  </url>\n';
  
  // Add all routes
  allRoutes.forEach(route => {
    // Skip homepage (already added)
    if (route === "/") {
      return;
    }
    
    // Calculate route-specific priority (deeper routes get lower priority)
    const routeDepth = route.split("/").filter(Boolean).length;
    const routePriority = Math.max(0.1, 0.8 - (routeDepth - 1) * 0.1).toFixed(1);
    const routeChangefreq = routeDepth === 1 ? "weekly" : "monthly";
    
    // Add URL entry
    xml += '  <url>\n';
    xml += `    <loc>${domain}${route}</loc>\n`;
    xml += `    <lastmod>${lastmod}</lastmod>\n`;
    xml += `    <changefreq>${routeChangefreq}</changefreq>\n`;
    xml += `    <priority>${routePriority}</priority>\n`;
    xml += '  </url>\n';
  });
  
  // Close XML
  xml += '</urlset>';
  
  // Set response headers
  res.setHeader('Content-Type', 'text/xml');
  res.setHeader('Cache-Control', 'public, max-age=3600, s-maxage=3600');
  res.write(xml);
  res.end();
  
  return {
    props: {},
  };
};

export default SitemapXml;

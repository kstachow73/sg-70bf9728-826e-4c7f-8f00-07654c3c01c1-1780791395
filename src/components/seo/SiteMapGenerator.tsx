import React, { useEffect } from 'react';

interface SiteMapGeneratorProps {
  pages?: string[];
  priority?: Record<string, number>;
  changeFrequency?: Record<string, string>;
}

export default function SiteMapGenerator({ 
  pages = [],
  priority = {},
  changeFrequency = {}
}: SiteMapGeneratorProps) {
  
  useEffect(() => {
    // Generate sitemap data for server-side processing
    const sitemapData = {
      pages: pages.length > 0 ? pages : [
        '/',
        '/about',
        '/services',
        '/services/individual-therapy',
        '/services/couples-therapy',
        '/services/depression-anxiety',
        '/services/transgender-care',
        '/telehealth',
        '/resources',
        '/resources/michigan',
        '/resources/self-care',
        '/resources/depression-recovery',
        '/resources/anxiety-toolkit',
        '/blog',
        '/faq',
        '/new-clients',
        '/mental-health-assessments',
        '/therapy-approaches',
        '/insurance-fees',
        '/contact',
        '/credentials',
        '/privacy-policy',
        '/terms-of-service'
      ],
      priority: {
        '/': 1.0,
        '/about': 0.9,
        '/services': 0.9,
        '/services/individual-therapy': 0.8,
        '/services/couples-therapy': 0.8,
        '/services/depression-anxiety': 0.8,
        '/services/transgender-care': 0.8,
        '/telehealth': 0.8,
        '/resources': 0.7,
        '/resources/michigan': 0.6,
        '/blog': 0.6,
        '/faq': 0.5,
        '/new-clients': 0.9,
        '/mental-health-assessments': 0.7,
        '/contact': 0.8,
        ...priority
      },
      changeFrequency: {
        '/': 'weekly',
        '/about': 'monthly',
        '/services': 'monthly',
        '/telehealth': 'monthly',
        '/resources': 'weekly',
        '/blog': 'weekly',
        '/faq': 'monthly',
        '/new-clients': 'monthly',
        '/mental-health-assessments': 'weekly',
        '/contact': 'monthly',
        ...changeFrequency
      }
    };

    // Store sitemap data for server-side access
    if (typeof window !== 'undefined') {
      (window as any).__SITEMAP_DATA__ = sitemapData;
    }
  }, [pages, priority, changeFrequency]);

  // This component doesn't render anything visible
  return null;
}
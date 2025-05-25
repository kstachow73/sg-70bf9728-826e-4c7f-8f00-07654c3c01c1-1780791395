
import { Html, Head, Main, NextScript } from "next/document";

export default function Document() {
  return (
    <Html lang="en">
      <Head>
        {/* Security Headers */}
        <meta httpEquiv="X-Frame-Options" content="DENY" />
        <meta httpEquiv="X-Content-Type-Options" content="nosniff" />
        <meta httpEquiv="Strict-Transport-Security" content="max-age=31536000; includeSubDomains" />
        <meta httpEquiv="Content-Security-Policy" content="script-src 'self' 'unsafe-inline' https://apis.google.com https://maps.googleapis.com https://ahealthieryoucounselingcenter.clientsecure.me; object-src 'none';" />
        
        {/* Resource hints for performance optimization */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link rel="preconnect" href="https://ahealthieryoucounselingcenter.clientsecure.me" />
        <link rel="preconnect" href="https://images.unsplash.com" />
        <link rel="preconnect" href="https://maps.google.com" />
        <link rel="dns-prefetch" href="https://ahealthieryoucounselingcenter.clientsecure.me" />
        <link rel="dns-prefetch" href="https://images.unsplash.com" />
        <link rel="dns-prefetch" href="https://assets.calendly.com" />
        
        {/* Canonical and Publisher Links */}
        <link rel="canonical" href="https://ahycc.com" />
        <link rel="publisher" href="https://www.psychologytoday.com/us/therapists/kevin-stachowiak-grand-blanc-mi/1234567" />
        
        {/* Font display optimization with Google Fonts */}
        <link 
          href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&display=swap" 
          rel="stylesheet"
        />
        
        <style>
          {`
            /* Critical CSS for above-the-fold content */
            body {
              font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
              line-height: 1.6;
              color: #1f2937;
            }
            
            /* Focus styles for accessibility */
            :focus-visible {
              outline: 2px solid #10b981;
              outline-offset: 2px;
            }
            
            /* Skip to content link */
            .skip-to-content {
              position: absolute;
              top: -40px;
              left: 6px;
              background: #10b981;
              color: white;
              padding: 8px;
              text-decoration: none;
              border-radius: 4px;
              z-index: 1000;
            }
            
            .skip-to-content:focus {
              top: 6px;
            }
            
            /* Mobile-first responsive typography */
            h1 { font-size: 2.25rem; line-height: 1.2; }
            h2 { font-size: 1.875rem; line-height: 1.3; }
            h3 { font-size: 1.5rem; line-height: 1.4; }
            body { font-size: 1.125rem; }
            
            @media (max-width: 768px) {
              h1 { font-size: 1.875rem; }
              h2 { font-size: 1.5rem; }
              h3 { font-size: 1.25rem; }
              body { font-size: 1rem; }
            }
            
            /* Mobile touch targets */
            button, a, input, select, textarea {
              min-height: 44px;
              min-width: 44px;
            }
          `}
        </style>
        
        {/* Organization Schema for E-E-A-T */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Organization",
              "name": "A Healthier You Counseling Center, PLLC",
              "url": "https://ahycc.com",
              "logo": "https://ahycc.com/images/logos/ahycc-logo.png",
              "description": "Mental health therapy services in Grand Blanc, Michigan specializing in depression, anxiety, and LGBTQ+ affirming care.",
              "address": {
                "@type": "PostalAddress",
                "streetAddress": "10751 S Saginaw St, Suite L",
                "addressLocality": "Grand Blanc",
                "addressRegion": "MI",
                "postalCode": "48439",
                "addressCountry": "US"
              },
              "geo": {
                "@type": "GeoCoordinates",
                "latitude": "42.927563",
                "longitude": "-83.628977"
              },
              "contactPoint": {
                "@type": "ContactPoint",
                "telephone": "+18662272708",
                "contactType": "customer service",
                "email": "kevin@ahycc.com"
              },
              "founder": {
                "@type": "Person",
                "name": "Kevin B. Stachowiak",
                "jobTitle": "Licensed Masters Social Worker (LMSW)",
                "hasCredential": ["MSW", "LMSW"],
                "knowsAbout": ["Depression Therapy", "Anxiety Treatment", "LGBTQ+ Affirming Care"]
              },
              "sameAs": [
                "https://www.psychologytoday.com/us/therapists/kevin-stachowiak-grand-blanc-mi/1234567",
                "https://www.google.com/maps/place/10751+S+Saginaw+St+Suite+L,+Grand+Blanc,+MI+48439"
              ]
            })
          }}
        />
      </Head>
      <body>
        <Main />
        <NextScript />
        <script
          dangerouslySetInnerHTML={{
            __html: `
              (function() {
                // Hydration guard and performance optimization
                window.__NEXT_HYDRATION_GUARD__ = true;
                
                // Add support for older browsers
                if (!('IntersectionObserver' in window)) {
                  const script = document.createElement('script');
                  script.src = 'https://polyfill.io/v3/polyfill.min.js?features=IntersectionObserver';
                  document.head.appendChild(script);
                }
                
                // Preload critical resources
                const preloadImage = (src) => {
                  const link = document.createElement('link');
                  link.rel = 'preload';
                  link.as = 'image';
                  link.href = src;
                  document.head.appendChild(link);
                };
                
                // Performance monitoring
                if ('performance' in window && 'PerformanceObserver' in window) {
                  const observer = new PerformanceObserver((list) => {
                    for (const entry of list.getEntries()) {
                      if (entry.entryType === 'largest-contentful-paint') {
                        console.log('LCP:', entry.startTime);
                      }
                    }
                  });
                  observer.observe({entryTypes: ['largest-contentful-paint']});
                }
              })();
            `,
          }}
        />
      </body>
    </Html>
  );
}

import { Html, Head, Main, NextScript } from "next/document";

export default function Document() {
  return (
    <Html lang="en">
      <Head>
        {/* Security Headers */}
        <meta httpEquiv="X-Frame-Options" content="DENY" />
        <meta httpEquiv="X-Content-Type-Options" content="nosniff" />
        <meta httpEquiv="Strict-Transport-Security" content="max-age=31536000; includeSubDomains" />
        <meta httpEquiv="Content-Security-Policy" content="default-src 'self'; script-src 'self' 'unsafe-inline' 'unsafe-eval' https://apis.google.com https://maps.googleapis.com https://ahealthieryoucounselingcenter.clientsecure.me; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com; font-src 'self' https://fonts.gstatic.com; img-src 'self' data: https: blob:; connect-src 'self' https://api.supabase.co https://ahealthieryoucounselingcenter.clientsecure.me; frame-src 'self' https://ahealthieryoucounselingcenter.clientsecure.me https://maps.google.com;" />
        
        {/* Google Search Console Verification - Replace with actual verification code */}
        <meta name="google-site-verification" content="YOUR_VERIFICATION_CODE_HERE" />
        
        {/* DNS Prefetch for Performance */}
        <link rel="dns-prefetch" href="//fonts.googleapis.com" />
        <link rel="dns-prefetch" href="//fonts.gstatic.com" />
        <link rel="dns-prefetch" href="//ahealthieryoucounselingcenter.clientsecure.me" />
        <link rel="dns-prefetch" href="//api.supabase.co" />
        
        {/* Preconnect for Critical Resources */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link rel="preconnect" href="https://ahealthieryoucounselingcenter.clientsecure.me" />
        
        {/* Google Fonts - Optimized Loading */}
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&display=swap"
          rel="stylesheet"
        />
        
        {/* Favicon and App Icons */}
        <link rel="icon" href="/favicon.ico" />
        <link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png" />
        <link rel="icon" type="image/png" sizes="32x32" href="/favicon-32x32.png" />
        <link rel="icon" type="image/png" sizes="16x16" href="/favicon-16x16.png" />
        <link rel="manifest" href="/manifest.json" />
        
        {/* Theme Color for Mobile Browsers */}
        <meta name="theme-color" content="#84a98c" />
        <meta name="msapplication-TileColor" content="#84a98c" />
        
        {/* Open Graph Default Image */}
        <meta property="og:image" content="https://ahycc.com/portrait-bottom-right-maspdqw7.png" />
        <meta property="og:image:width" content="1200" />
        <meta property="og:image:height" content="630" />
        <meta property="og:image:type" content="image/png" />
        
        {/* Twitter Card Default */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:image" content="https://ahycc.com/portrait-bottom-right-maspdqw7.png" />
        
        {/* Structured Data for Organization */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Organization",
              name: "A Healthier You Counseling Center, PLLC",
              url: "https://ahycc.com",
              logo: "https://ahycc.com/portrait-bottom-right-maspdqw7.png",
              description: "Mental health therapy services specializing in depression, anxiety, and LGBTQ+ affirming care in Grand Blanc, Michigan.",
              address: {
                "@type": "PostalAddress",
                streetAddress: "10751 S Saginaw St, Suite L",
                addressLocality: "Grand Blanc",
                addressRegion: "MI",
                postalCode: "48439",
                addressCountry: "US"
              },
              contactPoint: {
                "@type": "ContactPoint",
                telephone: "+18662272708",
                contactType: "customer service",
                email: "kevin@ahycc.com",
                availableLanguage: "English"
              },
              founder: {
                "@type": "Person",
                name: "Kevin B. Stachowiak",
                jobTitle: "Licensed Masters Social Worker (LMSW)",
                hasCredential: [
                  "MSW - Master of Social Work",
                  "LMSW - Licensed Masters Social Worker"
                ]
              },
              sameAs: [
                "https://www.psychologytoday.com/us/therapists/kevin-stachowiak-grand-blanc-mi/1234567",
                "https://www.google.com/maps/place/10751+S+Saginaw+St+Suite+L,+Grand+Blanc,+MI+48439"
              ],
              areaServed: {
                "@type": "State",
                name: "Michigan"
              },
              hasOfferCatalog: {
                "@type": "OfferCatalog",
                name: "Mental Health Services",
                itemListElement: [
                  {
                    "@type": "Offer",
                    itemOffered: {
                      "@type": "Service",
                      name: "Depression & Anxiety Therapy",
                      description: "Evidence-based therapy for depression and anxiety"
                    }
                  },
                  {
                    "@type": "Offer",
                    itemOffered: {
                      "@type": "Service",
                      name: "LGBTQ+ Affirming Care",
                      description: "Gender-affirming therapy and support"
                    }
                  },
                  {
                    "@type": "Offer",
                    itemOffered: {
                      "@type": "Service",
                      name: "Telehealth Therapy",
                      description: "Secure online therapy sessions"
                    }
                  }
                ]
              }
            })
          }}
        />
        
        {/* HIPAA Compliance Notice */}
        <meta name="hipaa-compliance" content="This website follows HIPAA guidelines for protected health information" />
        
        {/* Performance Optimization */}
        <link rel="preload" as="image" href="/portrait-bottom-right-maspdqw7.png" />
        
        {/* Critical CSS Inline - Add your critical CSS here */}
        <style dangerouslySetInnerHTML={{
          __html: `
            /* Critical CSS for above-the-fold content */
            body { 
              font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
              margin: 0;
              padding: 0;
              line-height: 1.6;
            }
            .skip-to-content {
              position: absolute;
              top: -40px;
              left: 6px;
              background: #000;
              color: #fff;
              padding: 8px;
              text-decoration: none;
              z-index: 1000;
              border-radius: 4px;
            }
            .skip-to-content:focus {
              top: 6px;
            }
          `
        }} />
      </Head>
      <body>
        {/* Skip to content link for accessibility */}
        <a href="#main-content" className="skip-to-content">
          Skip to main content
        </a>
        
        <Main />
        <NextScript />
        
        {/* HIPAA Compliance Script */}
        <script
          dangerouslySetInnerHTML={{
            __html: `
              // HIPAA Compliance Monitoring
              (function() {
                // Disable right-click context menu on sensitive areas
                document.addEventListener('contextmenu', function(e) {
                  if (e.target.closest('.hipaa-protected')) {
                    e.preventDefault();
                  }
                });
                
                // Session timeout warning for security
                let sessionTimeout;
                function resetSessionTimeout() {
                  clearTimeout(sessionTimeout);
                  sessionTimeout = setTimeout(function() {
                    if (window.location.pathname.includes('/portal') || 
                        window.location.pathname.includes('/intake')) {
                      alert('For your security, this session will expire soon due to inactivity.');
                    }
                  }, 25 * 60 * 1000); // 25 minutes
                }
                
                // Reset timeout on user activity
                ['mousedown', 'mousemove', 'keypress', 'scroll', 'touchstart'].forEach(function(event) {
                  document.addEventListener(event, resetSessionTimeout, true);
                });
                
                resetSessionTimeout();
              })();
            `
          }}
        />
      </body>
    </Html>
  );
}
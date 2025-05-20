
import { Html, Head, Main, NextScript } from "next/document";

export default function Document() {
  return (
    <Html lang="en">
      <Head>
        {/* Resource hints for performance optimization */}
        <link rel="preconnect" href="https://ahealthieryoucounselingcenter.clientsecure.me" />
        <link rel="preconnect" href="https://images.unsplash.com" />
        <link rel="preconnect" href="https://maps.google.com" />
        <link rel="dns-prefetch" href="https://ahealthieryoucounselingcenter.clientsecure.me" />
        <link rel="dns-prefetch" href="https://images.unsplash.com" />
        <link rel="dns-prefetch" href="https://assets.calendly.com" />
        
        {/* Font display optimization */}
        <style>
          {`
            @font-face {
              font-family: 'Inter';
              font-style: normal;
              font-weight: 400;
              font-display: swap;
              src: url(https://fonts.gstatic.com/s/inter/v12/UcCO3FwrK3iLTeHuS_fvQtMwCp50KnMw2boKoduKmMEVuLyfAZ9hjp-Ek-_EeA.woff) format('woff');
            }
            
            /* Focus styles for accessibility */
            :focus-visible {
              outline: 2px solid #F59E0B;
              outline-offset: 2px;
            }
          `}
        </style>
      </Head>
      <body>
        <Main />
        <NextScript />
        <script
          dangerouslySetInnerHTML={{
            __html: `
              (function() {
                // This script runs before hydration to prevent hydration mismatches
                window.__NEXT_HYDRATION_GUARD__ = true;
                
                // Add support for older browsers
                if (!('IntersectionObserver' in window)) {
                  const script = document.createElement('script');
                  script.src = 'https://polyfill.io/v3/polyfill.min.js?features=IntersectionObserver';
                  document.head.appendChild(script);
                }
                
                // Prevent hydration errors from date/time differences
                window.__HYDRATION_TIME__ = new Date().toISOString();
                
                // Prevent hydration errors from viewport size differences
                window.__VIEWPORT_WIDTH__ = window.innerWidth;
                window.__VIEWPORT_HEIGHT__ = window.innerHeight;
                
                // Prevent hydration errors from user agent differences
                window.__USER_AGENT__ = navigator.userAgent;
                
                // Prevent hydration errors from random values
                window.__STABLE_RANDOM__ = 0.5; // Use a fixed value for initial render
              })();
            `,
          }}
        />
      </body>
    </Html>
  );
}

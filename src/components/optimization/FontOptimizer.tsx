
import Head from 'next/head';

export default function FontOptimizer() {
  return (
    <Head>
      {/* Preconnect to Google Fonts */}
      <link rel="preconnect" href="https://fonts.googleapis.com" crossOrigin="anonymous" />
      <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      
      {/* Optimized Google Fonts loading with font-display: swap */}
      <link
        href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&display=swap"
        rel="stylesheet"
      />
      
      {/* Preload critical font files */}
      <link
        rel="preload"
        href="https://fonts.gstatic.com/s/inter/v12/UcCO3FwrK3iLTeHuS_fvQtMwCp50KnMw2boKoduKmMEVuLyfAZ9hiA.woff2"
        as="font"
        type="font/woff2"
        crossOrigin="anonymous"
      />
      
      {/* Font loading optimization styles */}
      <style jsx>{`
        /* Font loading optimization */
        @font-face {
          font-family: 'Inter';
          font-style: normal;
          font-weight: 400;
          font-display: swap;
          src: url('https://fonts.gstatic.com/s/inter/v12/UcCO3FwrK3iLTeHuS_fvQtMwCp50KnMw2boKoduKmMEVuLyfAZ9hiA.woff2') format('woff2');
          unicode-range: U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+2000-206F, U+2074, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD;
        }
        
        /* Fallback font stack */
        body {
          font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif;
        }
        
        /* Prevent layout shift during font loading */
        .font-loading {
          visibility: hidden;
        }
        
        .font-loaded {
          visibility: visible;
        }
      `}</style>
      
      {/* Font loading detection script */}
      <script
        dangerouslySetInnerHTML={{
          __html: `
            (function() {
              // Add font loading class
              document.documentElement.classList.add('font-loading');
              
              // Check if fonts are loaded
              if (document.fonts && document.fonts.ready) {
                document.fonts.ready.then(function() {
                  document.documentElement.classList.remove('font-loading');
                  document.documentElement.classList.add('font-loaded');
                });
              } else {
                // Fallback for older browsers
                setTimeout(function() {
                  document.documentElement.classList.remove('font-loading');
                  document.documentElement.classList.add('font-loaded');
                }, 3000);
              }
            })();
          `
        }}
      />
    </Head>
  );
}

// Hook for font loading optimization
export const useFontOptimization = () => {
  if (typeof window !== 'undefined') {
    // Preload critical fonts
    const preloadFont = (url: string, format: string = 'woff2') => {
      const link = document.createElement('link');
      link.rel = 'preload';
      link.href = url;
      link.as = 'font';
      link.type = `font/${format}`;
      link.crossOrigin = 'anonymous';
      document.head.appendChild(link);
    };

    // Monitor font loading performance
    if ('fonts' in document) {
      document.fonts.ready.then(() => {
        console.log('All fonts loaded successfully');
      });
    }
  }
};

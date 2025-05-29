
import Head from 'next/head';

export default function FontOptimizer() {
  return (
    <Head>
      {/* Self-hosted font preloading for critical performance */}
      <link
        rel="preload"
        href="/fonts/inter-regular.woff2"
        as="font"
        type="font/woff2"
        crossOrigin="anonymous"
      />
      <link
        rel="preload"
        href="/fonts/inter-medium.woff2"
        as="font"
        type="font/woff2"
        crossOrigin="anonymous"
      />
      <link
        rel="preload"
        href="/fonts/inter-semibold.woff2"
        as="font"
        type="font/woff2"
        crossOrigin="anonymous"
      />
      <link
        rel="preload"
        href="/fonts/inter-bold.woff2"
        as="font"
        type="font/woff2"
        crossOrigin="anonymous"
      />
      
      {/* Self-hosted font definitions with font-display: swap */}
      <style jsx>{`
        /* Self-hosted Inter font family */
        @font-face {
          font-family: 'Inter';
          font-style: normal;
          font-weight: 400;
          font-display: swap;
          src: url('/fonts/inter-regular.woff2') format('woff2');
          unicode-range: U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+2000-206F, U+2074, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD;
        }
        
        @font-face {
          font-family: 'Inter';
          font-style: normal;
          font-weight: 500;
          font-display: swap;
          src: url('/fonts/inter-medium.woff2') format('woff2');
          unicode-range: U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+2000-206F, U+2074, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD;
        }
        
        @font-face {
          font-family: 'Inter';
          font-style: normal;
          font-weight: 600;
          font-display: swap;
          src: url('/fonts/inter-semibold.woff2') format('woff2');
          unicode-range: U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+2000-206F, U+2074, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD;
        }
        
        @font-face {
          font-family: 'Inter';
          font-style: normal;
          font-weight: 700;
          font-display: swap;
          src: url('/fonts/inter-bold.woff2') format('woff2');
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
        
        /* Font loading optimization */
        html {
          font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
          line-height: 1.6;
          -webkit-text-size-adjust: 100%;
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
        console.log('All self-hosted fonts loaded successfully');
      });
    }
  }
};

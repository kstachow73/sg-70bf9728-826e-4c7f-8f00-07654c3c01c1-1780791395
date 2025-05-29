
import Head from 'next/head';

export default function CriticalCSSInliner() {
  return (
    <Head>
      {/* Critical CSS for above-the-fold content */}
      <style jsx>{`
        /* Critical CSS - Above the fold styles */
        
        /* Reset and base styles */
        * {
          box-sizing: border-box;
          margin: 0;
          padding: 0;
        }
        
        html {
          font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
          line-height: 1.6;
          -webkit-text-size-adjust: 100%;
        }
        
        body {
          background-color: #ffffff;
          color: #1f2937;
          font-size: 16px;
          line-height: 1.6;
        }
        
        /* Header critical styles */
        .header-critical {
          position: fixed;
          top: 120px;
          left: 0;
          right: 0;
          z-index: 40;
          background-color: rgba(255, 255, 255, 0.95);
          backdrop-filter: blur(8px);
          transition: all 0.3s ease;
        }
        
        /* Hero section critical styles */
        .hero-critical {
          position: relative;
          overflow: hidden;
          background: linear-gradient(to bottom, #f0f4f0, #ffffff);
          padding: 4rem 1rem;
          min-height: 100vh;
          display: flex;
          align-items: center;
        }
        
        .hero-container {
          max-width: 1400px;
          margin: 0 auto;
          width: 100%;
        }
        
        .hero-grid {
          display: grid;
          grid-template-columns: 1fr;
          gap: 3rem;
          align-items: center;
        }
        
        @media (min-width: 768px) {
          .hero-grid {
            grid-template-columns: 1fr 1fr;
          }
        }
        
        .hero-heading {
          font-size: 2.5rem;
          font-weight: 700;
          line-height: 1.2;
          color: #1f2937;
          margin-bottom: 1.5rem;
        }
        
        @media (min-width: 768px) {
          .hero-heading {
            font-size: 3rem;
          }
        }
        
        @media (min-width: 1024px) {
          .hero-heading {
            font-size: 3.75rem;
          }
        }
        
        .hero-tagline {
          font-size: 1.25rem;
          color: #6d8a6d;
          font-weight: 600;
          margin-bottom: 2rem;
          text-align: center;
        }
        
        @media (min-width: 768px) {
          .hero-tagline {
            font-size: 1.5rem;
          }
        }
        
        .hero-description {
          font-size: 1.125rem;
          color: #4b5563;
          margin-bottom: 2.5rem;
          line-height: 1.7;
        }
        
        /* Button critical styles */
        .btn-primary {
          background-color: #6d8a6d;
          color: white;
          padding: 1rem 2rem;
          border-radius: 0.5rem;
          font-weight: 500;
          font-size: 1.125rem;
          border: none;
          cursor: pointer;
          transition: all 0.3s ease;
          display: inline-flex;
          align-items: center;
          gap: 0.75rem;
          text-decoration: none;
          box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1);
        }
        
        .btn-primary:hover {
          background-color: #5a7a5a;
          box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.1);
          transform: translateY(-1px);
        }
        
        .btn-outline {
          background-color: transparent;
          color: #6d8a6d;
          border: 2px solid #a3b8a3;
          padding: 1rem 2rem;
          border-radius: 0.5rem;
          font-weight: 500;
          font-size: 1.125rem;
          cursor: pointer;
          transition: all 0.3s ease;
          display: inline-flex;
          align-items: center;
          gap: 0.75rem;
          text-decoration: none;
        }
        
        .btn-outline:hover {
          background-color: #f0f4f0;
        }
        
        /* Services section critical styles */
        .services-critical {
          padding: 5rem 1rem;
          background-color: #f0f4f0;
        }
        
        .services-grid {
          display: grid;
          grid-template-columns: 1fr;
          gap: 2rem;
          max-width: 1400px;
          margin: 0 auto;
        }
        
        @media (min-width: 768px) {
          .services-grid {
            grid-template-columns: repeat(2, 1fr);
          }
        }
        
        @media (min-width: 1024px) {
          .services-grid {
            grid-template-columns: repeat(4, 1fr);
          }
        }
        
        .service-card {
          background-color: white;
          border-radius: 0.75rem;
          padding: 2rem;
          box-shadow: 0 1px 3px 0 rgba(0, 0, 0, 0.1);
          transition: all 0.3s ease;
          height: 100%;
          display: flex;
          flex-direction: column;
        }
        
        .service-card:hover {
          box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.1);
          transform: translateY(-4px);
        }
        
        /* Utility classes */
        .container {
          max-width: 1400px;
          margin: 0 auto;
          padding: 0 1rem;
        }
        
        @media (min-width: 768px) {
          .container {
            padding: 0 1.5rem;
          }
        }
        
        @media (min-width: 1024px) {
          .container {
            padding: 0 2rem;
          }
        }
        
        .text-center {
          text-align: center;
        }
        
        .mb-4 { margin-bottom: 1rem; }
        .mb-6 { margin-bottom: 1.5rem; }
        .mb-8 { margin-bottom: 2rem; }
        .mb-12 { margin-bottom: 3rem; }
        .mb-16 { margin-bottom: 4rem; }
        
        .mt-4 { margin-top: 1rem; }
        .mt-8 { margin-top: 2rem; }
        .mt-12 { margin-top: 3rem; }
        
        .py-20 { padding-top: 5rem; padding-bottom: 5rem; }
        
        /* Sage color utilities */
        .text-sage-600 { color: #6d8a6d; }
        .text-sage-700 { color: #5a7a5a; }
        .bg-sage-50 { background-color: #f0f4f0; }
        .bg-sage-600 { background-color: #6d8a6d; }
        .border-sage-200 { border-color: #d1d9d1; }
        
        /* Loading states */
        .loading-skeleton {
          background: linear-gradient(90deg, #f0f0f0 25%, #e0e0e0 50%, #f0f0f0 75%);
          background-size: 200% 100%;
          animation: loading 1.5s infinite;
        }
        
        @keyframes loading {
          0% { background-position: 200% 0; }
          100% { background-position: -200% 0; }
        }
        
        /* Accessibility */
        .sr-only {
          position: absolute;
          width: 1px;
          height: 1px;
          padding: 0;
          margin: -1px;
          overflow: hidden;
          clip: rect(0, 0, 0, 0);
          white-space: nowrap;
          border: 0;
        }
        
        /* Focus styles */
        .focus-visible:focus {
          outline: 2px solid #6d8a6d;
          outline-offset: 2px;
        }
      `}</style>
    </Head>
  );
}

// Hook to load non-critical CSS after page load
export const useNonCriticalCSS = () => {
  if (typeof window !== 'undefined') {
    const loadNonCriticalCSS = () => {
      const link = document.createElement('link');
      link.rel = 'stylesheet';
      link.href = '/styles/non-critical.css';
      link.media = 'print';
      link.onload = () => {
        link.media = 'all';
      };
      document.head.appendChild(link);
    };

    // Load after page is interactive
    if (document.readyState === 'complete') {
      loadNonCriticalCSS();
    } else {
      window.addEventListener('load', loadNonCriticalCSS);
    }
  }
};

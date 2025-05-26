
import { useEffect } from 'react';
import type { AppProps } from 'next/app';
import { Analytics } from '@/components/analytics/Analytics';
import ContentSecurityPolicy from '@/components/security/ContentSecurityPolicy';
import ConsentManager from '@/components/legal/ConsentManager';
import { ErrorBoundary } from '@/components/ErrorBoundary';
import '@/styles/globals.css';
import '@/styles/unified-theme.css';

// Import any additional CSS files here

export default function App({ Component, pageProps }: AppProps) {
  // Initialize consent state
  useEffect(() => {
    // Check if consent has been given before
    if (typeof window !== 'undefined') {
      const hasConsent = localStorage.getItem('analytics-consent');
      
      // If no consent decision has been made yet, we'll show the consent manager
      if (hasConsent === null) {
        // Initialize with default (false) values
        localStorage.setItem('analytics-consent', 'false');
      }
    }
  }, []);

  const handleConsentChange = (consents: { analytics: boolean; marketing: boolean; functional: boolean; necessary: boolean }) => {
    if (typeof window !== 'undefined') {
      localStorage.setItem('analytics-consent', consents.analytics.toString());
    }
  };

  return (
    <ErrorBoundary>
      {/* Apply Content Security Policy */}
      <ContentSecurityPolicy />
      
      {/* Main application */}
      <Component {...pageProps} />
      
      {/* Analytics (only loads if consent is given) */}
      <Analytics />
      
      {/* Consent Manager */}
      <ConsentManager onConsentChange={handleConsentChange} />
    </ErrorBoundary>
  );
}

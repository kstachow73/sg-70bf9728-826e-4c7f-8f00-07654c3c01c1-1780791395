import { useEffect } from 'react';
import Head from 'next/head';

export default function ContentSecurityPolicy() {
  useEffect(() => {
    // Enhanced CSP for therapy website security
    const cspDirectives = [
      "default-src 'self'",
      "script-src 'self' 'unsafe-inline' 'unsafe-eval' https://www.googletagmanager.com https://www.google-analytics.com https://connect.facebook.net https://www.facebook.com https://ajax.googleapis.com https://maps.googleapis.com https://apis.google.com",
      "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com https://cdnjs.cloudflare.com",
      "img-src 'self' data: blob: https: http:",
      "font-src 'self' https://fonts.gstatic.com https://cdnjs.cloudflare.com data:",
      "connect-src 'self' https://www.google-analytics.com https://vitals.vercel-insights.com https://*.supabase.co wss://*.supabase.co https://api.emailjs.com",
      "frame-src 'self' https://www.google.com https://maps.google.com https://www.youtube.com https://player.vimeo.com https://ahealthieryoucounselingcenter.clientsecure.me",
      "object-src 'none'",
      "base-uri 'self'",
      "form-action 'self' https://ahealthieryoucounselingcenter.clientsecure.me",
      "frame-ancestors 'self'",
      "upgrade-insecure-requests"
    ].join('; ');

    // Set CSP via meta tag for client-side enforcement
    const metaTag = document.createElement('meta');
    metaTag.httpEquiv = 'Content-Security-Policy';
    metaTag.content = cspDirectives;
    
    // Only add if not already present
    if (!document.querySelector('meta[http-equiv="Content-Security-Policy"]')) {
      document.head.appendChild(metaTag);
    }

    return () => {
      // Cleanup on unmount
      const existingTag = document.querySelector('meta[http-equiv="Content-Security-Policy"]');
      if (existingTag) {
        existingTag.remove();
      }
    };
  }, []);

  return (
    <Head>
      {/* Security Headers via Meta Tags */}
      <meta httpEquiv="X-Content-Type-Options" content="nosniff" />
      <meta httpEquiv="X-Frame-Options" content="SAMEORIGIN" />
      <meta httpEquiv="X-XSS-Protection" content="1; mode=block" />
      <meta httpEquiv="Referrer-Policy" content="strict-origin-when-cross-origin" />
      <meta httpEquiv="Permissions-Policy" content="camera=(), microphone=(), geolocation=(self), payment=()" />
    </Head>
  );
}
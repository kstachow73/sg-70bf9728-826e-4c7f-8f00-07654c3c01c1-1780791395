import { memo } from 'react';
import Head from 'next/head';

interface ContentSecurityPolicyProps {
  nonce?: string;
}

const ContentSecurityPolicy = memo(function ContentSecurityPolicy({ nonce }: ContentSecurityPolicyProps) {
  // Enhanced CSP for better security while maintaining functionality
  const cspPolicy = [
    "default-src 'self'",
    `script-src 'self' 'unsafe-inline' 'unsafe-eval' https://maps.googleapis.com https://www.googletagmanager.com https://www.google-analytics.com https://ahealthieryoucounselingcenter.clientsecure.me ${nonce ? `'nonce-${nonce}'` : ''}`,
    "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com",
    "font-src 'self' https://fonts.gstatic.com data:",
    "img-src 'self' data: https: blob:",
    "connect-src 'self' https://maps.googleapis.com https://www.google-analytics.com https://ahealthieryoucounselingcenter.clientsecure.me https://*.supabase.co wss://*.supabase.co",
    "frame-src 'self' https://maps.google.com https://ahealthieryoucounselingcenter.clientsecure.me",
    "object-src 'none'",
    "base-uri 'self'",
    "form-action 'self' https://ahealthieryoucounselingcenter.clientsecure.me",
    "frame-ancestors 'self'", // Allow iframe for preview functionality
    "upgrade-insecure-requests",
    "block-all-mixed-content"
  ].join('; ');

  return (
    <Head>
      <meta httpEquiv="Content-Security-Policy" content={cspPolicy} />
      <meta httpEquiv="X-Content-Type-Options" content="nosniff" />
      <meta httpEquiv="X-XSS-Protection" content="1; mode=block" />
      <meta httpEquiv="Referrer-Policy" content="strict-origin-when-cross-origin" />
      <meta httpEquiv="Permissions-Policy" content="geolocation=(), microphone=(), camera=(), payment=(), usb=(), magnetometer=(), gyroscope=(), accelerometer=()" />
      {/* HIPAA Compliance Headers */}
      <meta httpEquiv="Cache-Control" content="no-store, no-cache, must-revalidate, private" />
      <meta httpEquiv="Pragma" content="no-cache" />
      <meta httpEquiv="Expires" content="0" />
    </Head>
  );
});

export default ContentSecurityPolicy;

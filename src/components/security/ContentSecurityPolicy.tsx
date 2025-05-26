
import Head from 'next/head';

export default function ContentSecurityPolicy() {
  const cspPolicy = [
    "default-src 'self'",
    "script-src 'self' 'unsafe-inline' 'unsafe-eval' https://www.googletagmanager.com https://connect.facebook.net https://ahealthieryoucounselingcenter.clientsecure.me https://maps.googleapis.com",
    "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com",
    "font-src 'self' https://fonts.gstatic.com",
    "img-src 'self' data: https: blob:",
    "media-src 'self' data: blob:",
    "connect-src 'self' https://www.google-analytics.com https://analytics.google.com https://ahealthieryoucounselingcenter.clientsecure.me https://maps.googleapis.com wss:",
    "frame-src 'self' https://ahealthieryoucounselingcenter.clientsecure.me https://maps.google.com https://www.google.com",
    "object-src 'none'",
    "base-uri 'self'",
    "form-action 'self' https://ahealthieryoucounselingcenter.clientsecure.me",
    "frame-ancestors 'none'",
    "upgrade-insecure-requests"
  ].join('; ');

  return (
    <Head>
      <meta httpEquiv="Content-Security-Policy" content={cspPolicy} />
      <meta httpEquiv="X-Content-Type-Options" content="nosniff" />
      <meta httpEquiv="X-Frame-Options" content="DENY" />
      <meta httpEquiv="X-XSS-Protection" content="1; mode=block" />
      <meta httpEquiv="Referrer-Policy" content="strict-origin-when-cross-origin" />
      <meta httpEquiv="Permissions-Policy" content="camera=(), microphone=(), geolocation=()" />
    </Head>
  );
}

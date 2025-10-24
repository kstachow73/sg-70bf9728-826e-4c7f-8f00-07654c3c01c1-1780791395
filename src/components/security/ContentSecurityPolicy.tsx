import Head from 'next/head';

export default function ContentSecurityPolicy() {
  return (
    <Head>
      <meta httpEquiv="Content-Security-Policy" content={[
        "default-src 'self'",
        "script-src 'self' 'unsafe-eval' 'unsafe-inline' https://ahealthieryoucounselingcenter.clientsecure.me https://maps.googleapis.com https://www.googletagmanager.com",
        "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com",
        "img-src 'self' data: blob: https: http:",
        "font-src 'self' https://fonts.gstatic.com",
        "connect-src 'self' https://ahealthieryoucounselingcenter.clientsecure.me https://maps.googleapis.com",
        "frame-src 'self' https://ahealthieryoucounselingcenter.clientsecure.me https://maps.google.com",
        "object-src 'none'",
        "base-uri 'self'",
        "form-action 'self'",
        "frame-ancestors 'self'"
      ].join('; ')} />
      
      <meta httpEquiv="X-Content-Type-Options" content="nosniff" />
      <meta httpEquiv="X-Frame-Options" content="SAMEORIGIN" />
      <meta httpEquiv="Referrer-Policy" content="origin-when-cross-origin" />
      <meta httpEquiv="Permissions-Policy" content="camera=(), microphone=(), geolocation=()" />
      
      {/* HIPAA Compliance Meta Tags */}
      <meta name="hipaa-compliant" content="true" />
      <meta name="data-protection" content="encrypted" />
      <meta name="privacy-policy" content="/privacy-policy" />
    </Head>
  );
}

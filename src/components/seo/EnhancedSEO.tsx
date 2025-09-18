import React from 'react';
import Head from 'next/head';
import { useRouter } from 'next/router';

interface EnhancedSEOProps {
  title?: string;
  description?: string;
  keywords?: string[];
  canonicalUrl?: string;
  ogImage?: string;
  ogImageAlt?: string;
  structuredData?: object;
  noindex?: boolean;
  nofollow?: boolean;
}

export default function EnhancedSEO({
  title = "A Healthier You Counseling Center - Licensed Therapy in Michigan",
  description = "Professional mental health counseling with Kevin B. Stachowiak, LMSW. Specializing in transgender care, depression, anxiety treatment. Telehealth available throughout Michigan.",
  keywords = [
    "mental health counseling",
    "therapy Michigan", 
    "LMSW therapist",
    "transgender care",
    "depression treatment",
    "anxiety therapy",
    "telehealth counseling",
    "LGBTQ+ affirming therapy",
    "Kevin Stachowiak",
    "individual therapy"
  ],
  canonicalUrl,
  ogImage = "/kevin-badge-pic-masmn2ft.jpg",
  ogImageAlt = "Kevin B. Stachowiak, LMSW - Licensed Mental Health Counselor",
  structuredData,
  noindex = false,
  nofollow = false
}: EnhancedSEOProps) {
  const router = useRouter();
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://ahealthieryoucounselingcenter.com';
  const fullCanonicalUrl = canonicalUrl || `${siteUrl}${router.asPath}`;
  const fullOgImageUrl = ogImage.startsWith('http') ? ogImage : `${siteUrl}${ogImage}`;

  // Robot directives
  const robotsContent = [
    noindex ? 'noindex' : 'index',
    nofollow ? 'nofollow' : 'follow',
    'max-snippet:-1',
    'max-image-preview:large',
    'max-video-preview:-1'
  ].join(', ');

  return (
    <Head>
      {/* Basic Meta Tags */}
      <title>{title}</title>
      <meta name="description" content={description} />
      <meta name="keywords" content={keywords.join(', ')} />
      <meta name="robots" content={robotsContent} />
      <meta name="viewport" content="width=device-width, initial-scale=1" />
      <link rel="canonical" href={fullCanonicalUrl} />

      {/* Open Graph Meta Tags */}
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:type" content="website" />
      <meta property="og:url" content={fullCanonicalUrl} />
      <meta property="og:image" content={fullOgImageUrl} />
      <meta property="og:image:alt" content={ogImageAlt} />
      <meta property="og:site_name" content="A Healthier You Counseling Center" />
      <meta property="og:locale" content="en_US" />

      {/* Twitter Card Meta Tags */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:site" content="@ahealthieryou" />
      <meta name="twitter:creator" content="@ahealthieryou" />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={fullOgImageUrl} />
      <meta name="twitter:image:alt" content={ogImageAlt} />

      {/* Additional Meta Tags for Therapy Practice */}
      <meta name="author" content="Kevin B. Stachowiak, LMSW" />
      <meta name="theme-color" content="#16a34a" />
      <meta name="msapplication-TileColor" content="#16a34a" />
      <meta name="application-name" content="A Healthier You Counseling Center" />
      
      {/* Geographic Tags for Local SEO */}
      <meta name="geo.region" content="US-MI" />
      <meta name="geo.position" content="42.3314;-84.5467" />
      <meta name="ICBM" content="42.3314, -84.5467" />
      <meta name="geo.placename" content="Michigan" />
      
      {/* Professional Service Tags */}
      <meta name="category" content="Mental Health" />
      <meta name="coverage" content="Worldwide" />
      <meta name="distribution" content="Global" />
      <meta name="rating" content="General" />
      
      {/* Language and Accessibility */}
      <meta httpEquiv="content-language" content="en" />
      <meta name="language" content="English" />
      
      {/* Preconnect to External Domains for Performance */}
      <link rel="preconnect" href="https://fonts.googleapis.com" />
      <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
      <link rel="preconnect" href="https://www.google-analytics.com" />
      
      {/* DNS Prefetch for Performance */}
      <link rel="dns-prefetch" href="//www.googletagmanager.com" />
      <link rel="dns-prefetch" href="//connect.facebook.net" />
      
      {/* Structured Data */}
      {structuredData && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(structuredData)
          }}
        />
      )}

      {/* Alternate Language Pages (if applicable) */}
      <link rel="alternate" hrefLang="en" href={fullCanonicalUrl} />
      <link rel="alternate" hrefLang="x-default" href={fullCanonicalUrl} />

      {/* Apple Touch Icons and Favicons */}
      <link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png" />
      <link rel="icon" type="image/png" sizes="32x32" href="/favicon-32x32.png" />
      <link rel="icon" type="image/png" sizes="16x16" href="/favicon-16x16.png" />
      <link rel="manifest" href="/manifest.json" />

      {/* Rich Snippets Hints */}
      <meta name="format-detection" content="telephone=yes" />
      <meta name="format-detection" content="address=no" />
    </Head>
  );
}
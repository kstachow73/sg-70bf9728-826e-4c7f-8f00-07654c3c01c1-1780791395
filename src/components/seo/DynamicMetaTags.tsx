
import React from "react";
import Head from "next/head";
import { siteConfig } from "@/config/siteConfig";

interface MetaTagsProps {
  title?: string;
  description?: string;
  keywords?: string[];
  ogImage?: string;
  ogType?: string;
  canonicalUrl?: string;
  noIndex?: boolean;
  structuredData?: Record<string, any>;
  children?: React.ReactNode;
}

export default function DynamicMetaTags({
  title,
  description,
  keywords,
  ogImage,
  ogType = "website",
  canonicalUrl,
  noIndex = false,
  structuredData,
  children
}: MetaTagsProps) {
  // Use provided values or fall back to defaults from site config
  const metaTitle = title 
    ? `${title} | ${siteConfig.siteName}`
    : siteConfig.defaultTitle;
  
  const metaDescription = description || siteConfig.defaultDescription;
  const metaKeywords = keywords || siteConfig.defaultKeywords;
  
  // Construct canonical URL
  const fullCanonicalUrl = canonicalUrl 
    ? `${siteConfig.siteUrl}${canonicalUrl}` 
    : siteConfig.siteUrl;
  
  // Use provided OG image or default
  const ogImageUrl = ogImage || `${siteConfig.siteUrl}/og-image.jpg`;

  return (
    <Head>
      {/* Basic Meta Tags */}
      <title>{metaTitle}</title>
      <meta name="description" content={metaDescription} />
      <meta name="keywords" content={metaKeywords.join(", ")} />
      
      {/* Canonical Link */}
      <link rel="canonical" href={fullCanonicalUrl} />
      
      {/* Open Graph / Facebook */}
      <meta property="og:type" content={ogType} />
      <meta property="og:url" content={fullCanonicalUrl} />
      <meta property="og:title" content={metaTitle} />
      <meta property="og:description" content={metaDescription} />
      <meta property="og:image" content={ogImageUrl} />
      <meta property="og:site_name" content={siteConfig.siteName} />
      
      {/* Twitter */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:url" content={fullCanonicalUrl} />
      <meta name="twitter:title" content={metaTitle} />
      <meta name="twitter:description" content={metaDescription} />
      <meta name="twitter:image" content={ogImageUrl} />
      
      {/* Robots */}
      {noIndex ? (
        <meta name="robots" content="noindex, nofollow" />
      ) : (
        <meta name="robots" content="index, follow" />
      )}
      
      {/* Structured Data */}
      {structuredData && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(structuredData)
          }}
        />
      )}
      
      {/* Additional Meta Tags */}
      {children}
    </Head>
  );
}

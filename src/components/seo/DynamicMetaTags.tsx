
import Head from "next/head";
import { useRouter } from "next/router";
import { seoConfig } from "@/config/siteConfig";

interface MetaTagsProps {
  title?: string;
  description?: string;
  keywords?: string[];
  ogImage?: string;
  ogType?: "website" | "article" | "profile" | "book";
  twitterCard?: "summary" | "summary_large_image" | "app" | "player";
  canonicalUrl?: string;
  noIndex?: boolean;
  children?: React.ReactNode;
}

/**
 * Dynamic meta tags component that generates SEO-friendly meta tags based on page content
 * Automatically handles title templates, default descriptions, and canonical URLs
 */
export default function DynamicMetaTags({
  title,
  description,
  keywords,
  ogImage,
  ogType = "website",
  twitterCard = "summary_large_image",
  canonicalUrl,
  noIndex = false,
  children
}: MetaTagsProps) {
  const router = useRouter();
  
  // Generate page title with template
  const pageTitle = title 
    ? seoConfig.titleTemplate.replace("%s", title)
    : seoConfig.defaultTitle;
  
  // Use provided description or default
  const metaDescription = description || seoConfig.defaultDescription;
  
  // Combine provided keywords with default keywords
  const metaKeywords = keywords 
    ? [...keywords, ...seoConfig.defaultKeywords].join(", ")
    : seoConfig.defaultKeywords.join(", ");
  
  // Generate canonical URL
  const canonical = canonicalUrl || `${seoConfig.url}${router.asPath}`;
  
  // Use provided OG image or default
  const openGraphImage = ogImage || seoConfig.ogImage;
  
  return (
    <Head>
      {/* Basic Meta Tags */}
      <title>{pageTitle}</title>
      <meta name="description" content={metaDescription} />
      <meta name="keywords" content={metaKeywords} />
      
      {/* Canonical URL */}
      <link rel="canonical" href={canonical} />
      
      {/* Open Graph / Facebook */}
      <meta property="og:type" content={ogType} />
      <meta property="og:url" content={canonical} />
      <meta property="og:title" content={pageTitle} />
      <meta property="og:description" content={metaDescription} />
      <meta property="og:image" content={openGraphImage} />
      <meta property="og:site_name" content={seoConfig.name} />
      <meta property="og:locale" content="en_US" />
      
      {/* Twitter */}
      <meta name="twitter:card" content={twitterCard} />
      <meta name="twitter:url" content={canonical} />
      <meta name="twitter:title" content={pageTitle} />
      <meta name="twitter:description" content={metaDescription} />
      <meta name="twitter:image" content={openGraphImage} />
      
      {/* Robots */}
      {noIndex ? (
        <meta name="robots" content="noindex, nofollow" />
      ) : (
        <meta name="robots" content="index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1" />
      )}
      
      {/* Additional meta tags */}
      <meta name="viewport" content="width=device-width, initial-scale=1" />
      
      {/* Allow additional custom meta tags */}
      {children}
    </Head>
  );
}

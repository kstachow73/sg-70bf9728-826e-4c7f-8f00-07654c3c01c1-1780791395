
import { useRouter } from "next/router";
import { siteConfig, therapistInfo } from "@/config/siteConfig";
import { LocalBusinessData, WebSiteData, TherapistProfileData, ArticleData, FAQPageData, ServiceData } from "@/types/schema";

interface EnhancedSchemaMarkupProps {
  type: "LocalBusiness" | "WebSite" | "Person" | "Article" | "FAQPage" | "Service" | "BreadcrumbList" | "Review" | "Event";
  data?: any;
  breadcrumbItems?: Array<{ name: string; path: string }>;
  faqItems?: Array<{ question: string; answer: string }>;
  serviceDetails?: {
    name: string;
    description: string;
    provider: string;
    areaServed: string;
    audience?: string;
  };
  reviews?: Array<{
    author: string;
    rating: number;
    reviewBody: string;
    datePublished: string;
  }>;
}

/**
 * Enhanced schema markup component that generates structured data for better search engine visibility
 * Supports multiple schema types and automatically includes context-aware data
 */
export default function EnhancedSchemaMarkup({
  type,
  data,
  breadcrumbItems,
  faqItems,
  serviceDetails,
  reviews
}: EnhancedSchemaMarkupProps) {
  const router = useRouter();
  
  // Generate base schema with @context
  const baseSchema = {
    "@context": "https://schema.org",
  };
  
  // Generate schema based on type
  let schema;
  
  switch (type) {
    case "LocalBusiness":
      schema = {
        ...baseSchema,
        "@type": "MedicalBusiness",
        "@id": `${siteConfig.url}/#organization`,
        additionalType: "MentalHealthService",
        name: data?.name || siteConfig.name,
        description: data?.description || siteConfig.description,
        url: data?.url || siteConfig.url,
        logo: `${siteConfig.url}/logo.png`,
        image: data?.image || siteConfig.ogImage,
        telephone: data?.telephone || siteConfig.contact.phone.value,
        email: data?.email || siteConfig.contact.email,
        priceRange: data?.priceRange || "$$",
        address: {
          "@type": "PostalAddress",
          streetAddress: data?.address?.streetAddress || siteConfig.contact.address.street,
          addressLocality: data?.address?.addressLocality || siteConfig.contact.address.city,
          addressRegion: data?.address?.addressRegion || siteConfig.contact.address.state,
          postalCode: data?.address?.postalCode || siteConfig.contact.address.zip,
          addressCountry: data?.address?.addressCountry || siteConfig.contact.address.country
        },
        geo: {
          "@type": "GeoCoordinates",
          latitude: data?.geo?.latitude || siteConfig.contact.location.latitude,
          longitude: data?.geo?.longitude || siteConfig.contact.location.longitude
        },
        openingHoursSpecification: [
          {
            "@type": "OpeningHoursSpecification",
            dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
            opens: "09:00",
            closes: "17:00"
          }
        ],
        sameAs: [
          siteConfig.social.facebook,
          siteConfig.social.instagram,
          siteConfig.social.psychologyToday,
          siteConfig.social.therapyDen
        ],
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: "Mental Health Services",
          itemListElement: [
            {
              "@type": "Offer",
              itemOffered: {
                "@type": "Service",
                name: "Depression & Anxiety Therapy",
                description: "Evidence-based therapy for depression and anxiety disorders"
              }
            },
            {
              "@type": "Offer",
              itemOffered: {
                "@type": "Service",
                name: "LGBTQ+ Affirming Care",
                description: "Supportive therapy for LGBTQ+ individuals"
              }
            },
            {
              "@type": "Offer",
              itemOffered: {
                "@type": "Service",
                name: "Telehealth Services",
                description: "Virtual therapy sessions via secure video platform"
              }
            }
          ]
        },
        areaServed: {
          "@type": "State",
          name: "Michigan"
        }
      };
      break;
      
    case "WebSite":
      schema = {
        ...baseSchema,
        "@type": "WebSite",
        "@id": `${siteConfig.url}/#website`,
        name: data?.name || siteConfig.name,
        url: data?.url || siteConfig.url,
        description: data?.description || siteConfig.description,
        publisher: {
          "@type": "Organization",
          "@id": `${siteConfig.url}/#organization`,
          name: siteConfig.name,
          logo: `${siteConfig.url}/logo.png`
        },
        potentialAction: [
          {
            "@type": "SearchAction",
            target: {
              "@type": "EntryPoint",
              urlTemplate: `${siteConfig.url}/search?q={search_term_string}`
            },
            "query-input": "required name=search_term_string"
          }
        ],
        inLanguage: "en-US"
      };
      break;
      
    case "Person":
      schema = {
        ...baseSchema,
        "@type": "Person",
        "@id": `${siteConfig.url}/#person`,
        name: data?.name || therapistInfo.name,
        description: data?.description || therapistInfo.description,
        image: data?.image || therapistInfo.image,
        jobTitle: data?.jobTitle || therapistInfo.jobTitle,
        url: data?.url || `${siteConfig.url}/about`,
        telephone: data?.telephone || therapistInfo.telephone,
        email: data?.email || therapistInfo.email,
        worksFor: data?.worksFor || therapistInfo.worksFor,
        knowsAbout: data?.knowsAbout || therapistInfo.knowsAbout,
        hasCredential: data?.hasCredential || therapistInfo.hasCredential,
        alumniOf: {
          "@type": "CollegeOrUniversity",
          name: "University of Michigan School of Social Work"
        },
        memberOf: [
          {
            "@type": "Organization",
            name: "National Association of Social Workers"
          },
          {
            "@type": "Organization",
            name: "American Mental Health Counselors Association"
          }
        ],
        sameAs: [
          siteConfig.social.psychologyToday,
          siteConfig.social.therapyDen
        ]
      };
      break;
      
    case "Article":
      if (!data) {
        throw new Error("Article schema requires data prop");
      }
      
      schema = {
        ...baseSchema,
        "@type": "Article",
        "@id": `${siteConfig.url}${router.asPath}#article`,
        headline: data.headline,
        description: data.description,
        image: data.image,
        datePublished: data.datePublished,
        dateModified: data.dateModified || data.datePublished,
        author: {
          "@type": "Person",
          name: data.author?.name || therapistInfo.name,
          url: data.author?.url || `${siteConfig.url}/about`
        },
        publisher: {
          "@type": "Organization",
          name: siteConfig.name,
          logo: {
            "@type": "ImageObject",
            url: `${siteConfig.url}/logo.png`
          }
        },
        url: data.url || `${siteConfig.url}${router.asPath}`,
        mainEntityOfPage: {
          "@type": "WebPage",
          "@id": `${siteConfig.url}${router.asPath}`
        },
        articleSection: data.articleSection || "Mental Health",
        keywords: data.keywords || seoConfig.defaultKeywords.join(", "),
        inLanguage: "en-US"
      };
      break;
      
    case "FAQPage":
      if (!faqItems || faqItems.length === 0) {
        throw new Error("FAQPage schema requires faqItems prop");
      }
      
      schema = {
        ...baseSchema,
        "@type": "FAQPage",
        "@id": `${siteConfig.url}${router.asPath}#faqpage`,
        mainEntity: faqItems.map(item => ({
          "@type": "Question",
          name: item.question,
          acceptedAnswer: {
            "@type": "Answer",
            text: item.answer
          }
        }))
      };
      break;
      
    case "Service":
      if (!serviceDetails) {
        throw new Error("Service schema requires serviceDetails prop");
      }
      
      schema = {
        ...baseSchema,
        "@type": "Service",
        "@id": `${siteConfig.url}${router.asPath}#service`,
        name: serviceDetails.name,
        description: serviceDetails.description,
        provider: {
          "@type": "MedicalBusiness",
          name: serviceDetails.provider || siteConfig.name,
          url: siteConfig.url
        },
        areaServed: {
          "@type": "State",
          name: serviceDetails.areaServed || "Michigan"
        },
        audience: serviceDetails.audience ? {
          "@type": "Audience",
          name: serviceDetails.audience
        } : undefined,
        serviceType: "Mental Health Service",
        termsOfService: `${siteConfig.url}/terms-of-service`,
        offers: {
          "@type": "Offer",
          price: "120.00",
          priceCurrency: "USD",
          availability: "https://schema.org/InStock",
          validFrom: "2023-01-01",
          url: `${siteConfig.url}${router.asPath}`
        }
      };
      break;
      
    case "BreadcrumbList":
      if (!breadcrumbItems || breadcrumbItems.length === 0) {
        throw new Error("BreadcrumbList schema requires breadcrumbItems prop");
      }
      
      schema = {
        ...baseSchema,
        "@type": "BreadcrumbList",
        "@id": `${siteConfig.url}${router.asPath}#breadcrumb`,
        itemListElement: breadcrumbItems.map((item, index) => ({
          "@type": "ListItem",
          position: index + 1,
          name: item.name,
          item: `${siteConfig.url}${item.path}`
        }))
      };
      break;
      
    case "Review":
      if (!reviews || reviews.length === 0) {
        throw new Error("Review schema requires reviews prop");
      }
      
      schema = {
        ...baseSchema,
        "@type": "Review",
        "@id": `${siteConfig.url}${router.asPath}#review`,
        itemReviewed: {
          "@type": "MedicalBusiness",
          name: siteConfig.name,
          url: siteConfig.url
        },
        reviewRating: {
          "@type": "AggregateRating",
          ratingValue: reviews.reduce((sum, review) => sum + review.rating, 0) / reviews.length,
          bestRating: "5",
          worstRating: "1",
          ratingCount: reviews.length
        },
        author: {
          "@type": "Person",
          name: reviews[0].author
        },
        reviewBody: reviews[0].reviewBody,
        datePublished: reviews[0].datePublished
      };
      break;
      
    default:
      schema = { ...baseSchema, ...data };
  }
  
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}

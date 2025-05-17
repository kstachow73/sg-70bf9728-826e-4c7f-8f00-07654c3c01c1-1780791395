
import Head from "next/head";

interface LocalBusinessData {
  name: string;
  description: string;
  url: string;
  telephone: string;
  priceRange: string;
  address: {
    streetAddress: string;
    addressLocality: string;
    addressRegion: string;
    postalCode: string;
    addressCountry: string;
  };
  geo: {
    latitude: string;
    longitude: string;
  };
  openingHours: string;
  image?: string;
  sameAs?: string[];
}

interface WebPageData {
  title: string;
  description: string;
  url: string;
  lastReviewed?: string;
  reviewedBy?: string;
}

interface TherapistData {
  name: string;
  description: string;
  url: string;
  image?: string;
  jobTitle: string;
  worksFor: {
    name: string;
    url: string;
  };
  credentials?: string[];
  sameAs?: string[];
}

interface FAQData {
  questions: Array<{
    question: string;
    answer: string;
  }>;
}

interface ServiceData {
  name: string;
  description: string;
  provider: {
    name: string;
    url: string;
  };
  serviceType: string;
  areaServed?: string;
  audience?: string;
}

interface ArticleData {
  headline: string;
  description: string;
  image: string;
  datePublished: string;
  dateModified?: string;
  author: {
    name: string;
    url?: string;
  };
  publisher: {
    name: string;
    logo?: string;
  };
  url: string;
}

type SchemaData = 
  | LocalBusinessData 
  | WebPageData 
  | TherapistData 
  | FAQData 
  | ServiceData 
  | ArticleData;

interface SchemaMarkupProps {
  type: "LocalBusiness" | "WebPage" | "Person" | "FAQPage" | "Service" | "Article";
  data: SchemaData;
}

export default function SchemaMarkup({ type, data }: SchemaMarkupProps) {
  let schemaData: any = {};

  switch (type) {
    case "LocalBusiness":
      const businessData = data as LocalBusinessData;
      schemaData = {
        "@context": "https://schema.org",
        "@type": "MedicalBusiness",
        "@id": `${businessData.url}#organization`,
        name: businessData.name,
        description: businessData.description,
        url: businessData.url,
        telephone: businessData.telephone,
        priceRange: businessData.priceRange,
        address: {
          "@type": "PostalAddress",
          streetAddress: businessData.address.streetAddress,
          addressLocality: businessData.address.addressLocality,
          addressRegion: businessData.address.addressRegion,
          postalCode: businessData.address.postalCode,
          addressCountry: businessData.address.addressCountry
        },
        geo: {
          "@type": "GeoCoordinates",
          latitude: businessData.geo.latitude,
          longitude: businessData.geo.longitude
        },
        openingHoursSpecification: businessData.openingHours.split(",").map(day => {
          const [dayOfWeek, hours] = day.trim().split(" ");
          const [open, close] = hours.split("-");
          return {
            "@type": "OpeningHoursSpecification",
            dayOfWeek: `https://schema.org/${dayOfWeek}`,
            opens: open,
            closes: close
          };
        }),
        image: businessData.image,
        sameAs: businessData.sameAs,
        additionalType: "http://schema.org/MentalHealthService"
      };
      break;

    case "WebPage":
      const pageData = data as WebPageData;
      schemaData = {
        "@context": "https://schema.org",
        "@type": "WebPage",
        name: pageData.title,
        description: pageData.description,
        url: pageData.url,
        lastReviewed: pageData.lastReviewed,
        reviewedBy: {
          "@type": "Person",
          name: pageData.reviewedBy
        }
      };
      break;

    case "Person":
      const therapistData = data as TherapistData;
      schemaData = {
        "@context": "https://schema.org",
        "@type": "Person",
        name: therapistData.name,
        description: therapistData.description,
        url: therapistData.url,
        image: therapistData.image,
        jobTitle: therapistData.jobTitle,
        worksFor: {
          "@type": "Organization",
          name: therapistData.worksFor.name,
          url: therapistData.worksFor.url
        },
        hasCredential: therapistData.credentials?.map(credential => ({
          "@type": "EducationalOccupationalCredential",
          name: credential
        })),
        sameAs: therapistData.sameAs
      };
      break;

    case "FAQPage":
      const faqData = data as FAQData;
      schemaData = {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: faqData.questions.map(q => ({
          "@type": "Question",
          name: q.question,
          acceptedAnswer: {
            "@type": "Answer",
            text: q.answer
          }
        }))
      };
      break;

    case "Service":
      const serviceData = data as ServiceData;
      schemaData = {
        "@context": "https://schema.org",
        "@type": "Service",
        name: serviceData.name,
        description: serviceData.description,
        provider: {
          "@type": "Organization",
          name: serviceData.provider.name,
          url: serviceData.provider.url
        },
        serviceType: serviceData.serviceType,
        areaServed: serviceData.areaServed,
        audience: serviceData.audience
      };
      break;

    case "Article":
      const articleData = data as ArticleData;
      schemaData = {
        "@context": "https://schema.org",
        "@type": "Article",
        headline: articleData.headline,
        description: articleData.description,
        image: articleData.image,
        datePublished: articleData.datePublished,
        dateModified: articleData.dateModified || articleData.datePublished,
        author: {
          "@type": "Person",
          name: articleData.author.name,
          url: articleData.author.url
        },
        publisher: {
          "@type": "Organization",
          name: articleData.publisher.name,
          logo: articleData.publisher.logo ? {
            "@type": "ImageObject",
            url: articleData.publisher.logo
          } : undefined
        },
        mainEntityOfPage: {
          "@type": "WebPage",
          "@id": articleData.url
        }
      };
      break;
  }

  return (
    <Head>
      <script 
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaData) }}
      />
    </Head>
  );
}

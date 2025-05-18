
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
  areaServed?: string[];
  serviceArea?: {
    type: string;
    name: string;
  }[];
  paymentAccepted?: string[];
  insuranceAccepted?: string[];
}

interface WebPageData {
  title: string;
  description: string;
  url: string;
  lastReviewed?: string;
  reviewedBy?: string;
  speakable?: {
    cssSelector: string;
  };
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
  areaServed?: string[];
  knowsAbout?: string[];
  hasOccupation?: {
    name: string;
    occupationLocation?: {
      address: {
        addressLocality: string;
        addressRegion: string;
      };
    };
  };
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
  areaServed?: string | {
    type: string;
    name: string;
  }[];
  audience?: string;
  availableChannel?: {
    type: string;
    name: string;
    url: string;
  };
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
  keywords?: string[];
  articleSection?: string;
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
  let schemaData: any = {
    "@context": "https://schema.org"
  };

  switch (type) {
    case "LocalBusiness":
      const businessData = data as LocalBusinessData;
      const openingHoursSpec = businessData.openingHours.split(",").map(day => {
        const dayOfWeek = day.trim();
        return {
          "@type": "OpeningHoursSpecification",
          dayOfWeek: `https://schema.org/${dayOfWeek}`,
          opens: "09:00",
          closes: "17:00"
        };
      });

      schemaData = {
        ...schemaData,
        "@type": "MentalHealthService",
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
        openingHoursSpecification: openingHoursSpec,
        image: businessData.image || "/ahycc-transparent-logo-mar6gb1g.png",
        sameAs: businessData.sameAs,
        areaServed: businessData.areaServed || [
          "Grand Blanc, MI", 
          "Genesee County, MI", 
          "Flint, MI", 
          "Burton, MI", 
          "Fenton, MI", 
          "Davison, MI",
          "Goodrich, MI",
          "Holly, MI"
        ],
        serviceArea: businessData.serviceArea || [
          {
            "@type": "GeoCircle",
            "geoMidpoint": {
              "@type": "GeoCoordinates",
              "latitude": "42.927563",
              "longitude": "-83.628977"
            },
            "geoRadius": "30000"
          },
          {
            "@type": "Place",
            "name": "Genesee County, Michigan"
          }
        ],
        paymentAccepted: businessData.paymentAccepted || [
          "Cash", 
          "Credit Card", 
          "Debit Card", 
          "Health Savings Account", 
          "Insurance"
        ],
        insuranceAccepted: businessData.insuranceAccepted || [
          "Blue Cross Blue Shield", 
          "Blue Care Network", 
          "Aetna", 
          "Cigna", 
          "United Healthcare", 
          "Medicare", 
          "Meridian", 
          "Optum", 
          "Beacon Health Options", 
          "McLaren Health Plan"
        ],
        additionalType: "http://schema.org/MentalHealthService"
      };
      break;

    case "WebPage":
      const pageData = data as WebPageData;
      schemaData = {
        ...schemaData,
        "@type": "WebPage",
        "@id": `${pageData.url}#webpage`,
        name: pageData.title,
        description: pageData.description,
        url: pageData.url,
        lastReviewed: pageData.lastReviewed,
        reviewedBy: pageData.reviewedBy ? {
          "@type": "Person",
          name: pageData.reviewedBy
        } : undefined,
        speakable: pageData.speakable || {
          "@type": "SpeakableSpecification",
          cssSelector: ["h1", "h2", ".speakable"]
        },
        isPartOf: {
          "@id": "https://ahycc.com/#website"
        },
        about: {
          "@type": "Thing",
          name: "Mental Health Therapy in Grand Blanc, Michigan"
        },
        primaryImageOfPage: {
          "@type": "ImageObject",
          url: "https://ahycc.com/ahycc-transparent-logo-mar6gb1g.png"
        }
      };
      break;

    case "Person":
      const therapistData = data as TherapistData;
      schemaData = {
        ...schemaData,
        "@type": "Person",
        "@id": `${therapistData.url}#person`,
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
        sameAs: therapistData.sameAs,
        areaServed: therapistData.areaServed || [
          "Grand Blanc, Michigan", 
          "Genesee County, Michigan", 
          "Michigan"
        ],
        knowsAbout: therapistData.knowsAbout || [
          "Depression", 
          "Anxiety", 
          "LGBTQ+ Issues", 
          "Trauma", 
          "Cognitive Behavioral Therapy", 
          "Mental Health"
        ],
        hasOccupation: therapistData.hasOccupation || {
          "@type": "Occupation",
          name: "Licensed Master Social Worker",
          occupationLocation: {
            "@type": "Place",
            address: {
              "@type": "PostalAddress",
              addressLocality: "Grand Blanc",
              addressRegion: "MI"
            }
          }
        }
      };
      break;

    case "FAQPage":
      const faqData = data as FAQData;
      schemaData = {
        ...schemaData,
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
        ...schemaData,
        "@type": "Service",
        name: serviceData.name,
        description: serviceData.description,
        provider: {
          "@type": "Organization",
          name: serviceData.provider.name,
          url: serviceData.provider.url
        },
        serviceType: serviceData.serviceType,
        areaServed: serviceData.areaServed || [
          {
            "@type": "City",
            name: "Grand Blanc"
          },
          {
            "@type": "County",
            name: "Genesee County"
          },
          {
            "@type": "State",
            name: "Michigan"
          }
        ],
        audience: serviceData.audience,
        availableChannel: serviceData.availableChannel || {
          "@type": "ServiceChannel",
          name: "Online Appointment Booking",
          url: "https://ahealthieryoucounselingcenter.clientsecure.me"
        }
      };
      break;

    case "Article":
      const articleData = data as ArticleData;
      schemaData = {
        ...schemaData,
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
        },
        keywords: articleData.keywords || [
          "mental health", 
          "therapy", 
          "Grand Blanc", 
          "Michigan", 
          "depression", 
          "anxiety"
        ],
        articleSection: articleData.articleSection || "Mental Health Resources"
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

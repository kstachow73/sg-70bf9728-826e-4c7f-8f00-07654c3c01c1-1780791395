
import Head from "next/head";

interface SchemaMarkupProps {
  type: "LocalBusiness" | "FAQPage" | "ProfessionalService" | "Article" | "WebPage";
  data: any;
}

export default function SchemaMarkup({ type, data }: SchemaMarkupProps) {
  let schema;

  switch (type) {
    case "LocalBusiness":
      schema = {
        "@context": "https://schema.org",
        "@type": "MentalHealthService",
        name: "A Healthier You Counseling Center",
        image: "https://ahycc.com/logo.png",
        "@id": "https://ahycc.com",
        url: "https://ahycc.com",
        telephone: "(866) 227-2708",
        priceRange: "$$",
        description: "Professional mental health therapy services in Grand Blanc, Michigan specializing in depression, anxiety, and other mental health concerns.",
        slogan: "Begin Your Journey to Mental Wellness",
        address: {
          "@type": "PostalAddress",
          streetAddress: "10751 S. Saginaw Street, Suite L",
          addressLocality: "Grand Blanc",
          addressRegion: "MI",
          postalCode: "48439",
          addressCountry: "US"
        },
        geo: {
          "@type": "GeoCoordinates",
          latitude: 42.927563,
          longitude: -83.628977
        },
        openingHoursSpecification: [
          {
            "@type": "OpeningHoursSpecification",
            dayOfWeek: [
              "Monday",
              "Tuesday",
              "Wednesday",
              "Thursday",
              "Friday"
            ],
            opens: "09:00",
            closes: "17:00"
          },
          {
            "@type": "OpeningHoursSpecification",
            dayOfWeek: "Saturday",
            opens: "09:00",
            closes: "17:00",
            description: "By appointment only"
          }
        ],
        sameAs: [
          "https://www.psychologytoday.com/us/therapists/kevin-stachowiak-grand-blanc-mi/959978",
          "https://www.linkedin.com/in/kstachowiak/",
          "https://www.therapyden.com/therapist/kevin-stachowiak-grand-blanc-mi"
        ],
        areaServed: {
          "@type": "GeoCircle",
          geoMidpoint: {
            "@type": "GeoCoordinates",
            latitude: 42.927563,
            longitude: -83.628977
          },
          geoRadius: "30000"
        },
        serviceType: ["Depression Treatment", "Anxiety Treatment", "Individual Therapy", "Family Therapy", "Telehealth Services"],
        availableChannel: {
          "@type": "ServiceChannel",
          serviceUrl: "https://ahealthieryoucounselingcenter.clientsecure.me",
          servicePhone: "(866) 227-2708"
        }
      };
      break;

    case "FAQPage":
      schema = {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: data.faqs.map((faq: any) => ({
          "@type": "Question",
          name: faq.question,
          acceptedAnswer: {
            "@type": "Answer",
            text: faq.answer
          }
        }))
      };
      break;

    case "ProfessionalService":
      schema = {
        "@context": "https://schema.org",
        "@type": "ProfessionalService",
        name: "Kevin B. Stachowiak, MSW, LMSW",
        description: "Licensed Master Social Worker specializing in depression, anxiety, and mental health therapy in Grand Blanc, Michigan.",
        url: "https://ahycc.com",
        telephone: "(866) 227-2708",
        address: {
          "@type": "PostalAddress",
          streetAddress: "10751 S. Saginaw Street, Suite L",
          addressLocality: "Grand Blanc",
          addressRegion: "MI",
          postalCode: "48439",
          addressCountry: "US"
        },
        priceRange: "$$",
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: "Mental Health Services",
          itemListElement: [
            {
              "@type": "Offer",
              itemOffered: {
                "@type": "Service",
                name: "Depression & Anxiety Treatment"
              }
            },
            {
              "@type": "Offer",
              itemOffered: {
                "@type": "Service",
                name: "Individual Therapy"
              }
            },
            {
              "@type": "Offer",
              itemOffered: {
                "@type": "Service",
                name: "Family Therapy"
              }
            },
            {
              "@type": "Offer",
              itemOffered: {
                "@type": "Service",
                name: "Telehealth Services"
              }
            }
          ]
        },
        makesOffer: [
          {
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: "Depression & Anxiety Treatment",
              description: "Evidence-based therapy to help manage symptoms of depression and anxiety, develop coping skills, and improve overall well-being."
            }
          },
          {
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: "Individual Therapy",
              description: "One-on-one sessions tailored to your specific needs, goals, and challenges using various therapeutic approaches."
            }
          }
        ]
      };
      break;

    case "Article":
      schema = {
        "@context": "https://schema.org",
        "@type": "Article",
        headline: data.title,
        description: data.description,
        image: data.image,
        author: {
          "@type": "Person",
          name: "Kevin B. Stachowiak, MSW, LMSW",
          jobTitle: "Licensed Master Social Worker",
          url: "https://ahycc.com/about"
        },
        publisher: {
          "@type": "Organization",
          name: "A Healthier You Counseling Center",
          logo: {
            "@type": "ImageObject",
            url: "https://ahycc.com/logo.png"
          }
        },
        datePublished: data.datePublished,
        dateModified: data.dateModified,
        keywords: data.keywords || "mental health, therapy, depression, anxiety, Grand Blanc"
      };
      break;

    case "WebPage":
      schema = {
        "@context": "https://schema.org",
        "@type": "WebPage",
        name: data.title,
        description: data.description,
        url: data.url,
        breadcrumb: data.breadcrumb || {
          "@type": "BreadcrumbList",
          itemListElement: [
            {
              "@type": "ListItem",
              position: 1,
              name: "Home",
              item: "https://ahycc.com"
            },
            {
              "@type": "ListItem",
              position: 2,
              name: data.title,
              item: data.url
            }
          ]
        }
      };
      break;

    default:
      schema = {};
  }

  return (
    <Head>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />
    </Head>
  );
}

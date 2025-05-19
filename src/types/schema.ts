
export interface ArticleData {
  "@type": "Article";
  headline: string;
  description: string;
  image: string;
  datePublished: string;
  url: string;
  author: {
    "@type": "Person";
    name: string;
    url?: string;
  };
  publisher: {
    "@type": "Organization";
    name: string;
    logo: {
      "@type": "ImageObject";
      url: string;
    };
  };
}

export interface LocalBusinessData {
  "@type": "LocalBusiness";
  name: string;
  description: string;
  url: string;
  address: {
    "@type": "PostalAddress";
    streetAddress: string;
    addressLocality: string;
    addressRegion: string;
    postalCode: string;
    addressCountry: string;
  };
  geo: {
    "@type": "GeoCoordinates";
    latitude: string;
    longitude: string;
  };
  telephone: string;
  priceRange: string;
  openingHours: string;
}

export interface FAQPageData {
  "@type": "FAQPage";
  questions: Array<{
    question: string;
    answer: string;
  }>;
}

export interface ServiceData {
  "@type": "Service";
  name: string;
  description: string;
  provider: {
    "@type": "Organization";
    name: string;
    url: string;
  };
  serviceType: string;
  areaServed: string;
}

export type SchemaData = ArticleData | LocalBusinessData | FAQPageData | ServiceData;

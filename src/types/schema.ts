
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
  mainEntity: Array<{
    "@type": "Question";
    name: string;
    acceptedAnswer: {
      "@type": "Answer";
      text: string;
    };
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

export interface TherapistProfileData {
  "@type": "Person";
  name: string;
  description: string;
  image: string;
  jobTitle: string;
  worksFor: {
    "@type": "Organization";
    name: string;
    url: string;
  };
  knowsAbout: string[];
  hasCredential: string[];
  url: string;
  telephone?: string;
  email?: string;
}

export interface ReviewData {
  "@type": "Review";
  itemReviewed: {
    "@type": "LocalBusiness";
    name: string;
    url: string;
  };
  reviewRating: {
    "@type": "Rating";
    ratingValue: string;
    bestRating: string;
  };
  author: {
    "@type": "Person";
    name: string;
  };
  reviewBody: string;
  datePublished: string;
}

export interface WebSiteData {
  "@type": "WebSite";
  name: string;
  url: string;
  description: string;
  potentialAction: {
    "@type": "SearchAction";
    target: string;
    query: string;
  };
}

export interface BreadcrumbListData {
  "@type": "BreadcrumbList";
  itemListElement: Array<{
    "@type": "ListItem";
    position: number;
    name: string;
    item: string;
  }>;
}

export interface EventData {
  "@type": "Event";
  name: string;
  description: string;
  startDate: string;
  endDate: string;
  location: {
    "@type": "Place";
    name: string;
    address: {
      "@type": "PostalAddress";
      streetAddress: string;
      addressLocality: string;
      addressRegion: string;
      postalCode: string;
      addressCountry: string;
    };
  };
  organizer: {
    "@type": "Organization";
    name: string;
    url: string;
  };
  offers: {
    "@type": "Offer";
    price: string;
    priceCurrency: string;
    availability: string;
    url: string;
  };
  image?: string;
}

export interface OrganizationData {
  "@type": "Organization";
  name: string;
  description?: string;
  url?: string;
  logo?: {
    "@type": "ImageObject";
    url: string;
  };
  address?: {
    "@type": "PostalAddress";
    streetAddress: string;
    addressLocality: string;
    addressRegion: string;
    postalCode: string;
    addressCountry: string;
  };
  telephone?: string;
  email?: string;
  sameAs?: string[];
  review?: Array<{
    "@type": "Review";
    author: {
      "@type": "Person";
      name: string;
    };
    reviewRating: {
      "@type": "Rating";
      ratingValue: number | string;
      bestRating: string;
    };
    reviewBody: string;
    datePublished: string;
  }>;
}

export type SchemaData = 
  | ArticleData 
  | LocalBusinessData 
  | FAQPageData 
  | ServiceData 
  | TherapistProfileData 
  | ReviewData 
  | WebSiteData 
  | BreadcrumbListData 
  | EventData
  | OrganizationData;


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
  geo?: {
    "@type": "GeoCoordinates";
    latitude: string;
    longitude: string;
  };
  telephone: string;
  priceRange?: string;
  openingHours?: string;
  image?: string;
  sameAs?: string[];
}

export interface WebSiteData {
  "@type": "WebSite";
  name: string;
  url: string;
  description?: string;
  potentialAction?: {
    "@type": "SearchAction";
    target: string;
    query: string;
  };
}

export interface TherapistProfileData {
  "@type": "Person";
  name: string;
  description: string;
  image?: string;
  jobTitle: string;
  worksFor: {
    "@type": "Organization";
    name: string;
    url?: string;
  };
  knowsAbout?: string[];
  hasCredential?: string[];
  url?: string;
  telephone?: string;
  email?: string;
  sameAs?: string[];
}

export interface ArticleData {
  "@type": "Article";
  headline: string;
  image: string;
  datePublished: string;
  dateModified?: string;
  author: {
    "@type": "Person";
    name: string;
  };
  publisher: {
    "@type": "Organization";
    name: string;
    logo: {
      "@type": "ImageObject";
      url: string;
    };
  };
  description?: string;
  mainEntityOfPage?: {
    "@type": "WebPage";
    "@id": string;
  };
  url: string;
}

export interface FAQData {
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
  provider: {
    "@type": "Organization" | "Person";
    name: string;
    address?: {
      "@type": "PostalAddress";
      streetAddress: string;
      addressLocality: string;
      addressRegion: string;
      postalCode: string;
      addressCountry: string;
    };
  };
  description: string;
  audience?: string;
  serviceType?: string;
  areaServed?: string;
}

export interface OrganizationData {
  "@type": "Organization";
  name: string;
  description?: string;
  url: string;
  address?: {
    "@type": "PostalAddress";
    streetAddress: string;
    addressLocality: string;
    addressRegion: string;
    postalCode: string;
    addressCountry: string;
  };
  telephone?: string;
  review?: Array<{
    "@type": "Review";
    author: {
      "@type": "Person";
      name: string;
    };
    reviewRating: {
      "@type": "Rating";
      ratingValue: number;
      bestRating: number;
    };
    reviewBody?: string;
    datePublished?: string;
  }>;
}

export interface ReviewData {
  author: string;
  rating: number;
  reviewBody?: string;
  datePublished?: string;
}

export interface BreadcrumbItemData {
  name: string;
  path: string;
}

export type SchemaData = 
  | LocalBusinessData 
  | WebSiteData 
  | TherapistProfileData 
  | ArticleData 
  | FAQData 
  | ServiceData 
  | OrganizationData;


import { ReactNode } from "react";

export interface LocalBusinessData {
  "@type": "LocalBusiness";
  name: string;
  description: string;
  url: string;
  address: PostalAddressData;
  geo?: GeoCoordinatesData;
  telephone: string;
  priceRange?: string;
  openingHours?: string;
  image?: string;
  sameAs?: string[];
  email?: string;
  hasOfferCatalog?: any;
}

export interface PostalAddressData {
  "@type": "PostalAddress";
  streetAddress: string;
  addressLocality: string;
  addressRegion: string;
  postalCode: string;
  addressCountry: string;
}

export interface GeoCoordinatesData {
  "@type": "GeoCoordinates";
  latitude: string;
  longitude: string;
}

export interface WebSiteData {
  "@type": "WebSite";
  name: string;
  url: string;
  description?: string;
  potentialAction?: SearchActionData;
}

export interface SearchActionData {
  "@type": "SearchAction";
  target: string;
  query: string;
}

export interface TherapistProfileData {
  "@type": "Person";
  name: string;
  description: string;
  image?: string;
  jobTitle: string;
  worksFor: OrganizationReferenceData;
  knowsAbout?: string[];
  hasCredential?: string[];
  url?: string;
  telephone?: string;
  email?: string;
  sameAs?: string[];
}

export interface OrganizationReferenceData {
  "@type": "Organization";
  name: string;
  url?: string;
}

export interface ArticleData {
  "@type": "Article";
  headline: string;
  image: string;
  datePublished: string;
  dateModified?: string;
  author: PersonReferenceData;
  publisher: PublisherData;
  description?: string;
  mainEntityOfPage?: WebPageReferenceData;
  url: string;
}

export interface PersonReferenceData {
  "@type": "Person";
  name: string;
  url?: string;
  jobTitle?: string;
}

export interface PublisherData {
  "@type": "Organization";
  name: string;
  logo: ImageObjectData;
}

export interface ImageObjectData {
  "@type": "ImageObject";
  url: string;
}

export interface WebPageReferenceData {
  "@type": "WebPage";
  "@id": string;
}

export interface FAQData {
  "@type": "FAQPage";
  mainEntity: QuestionData[];
}

export interface QuestionData {
  "@type": "Question";
  name: string;
  acceptedAnswer: AnswerData;
}

export interface AnswerData {
  "@type": "Answer";
  text: string;
}

export interface ServiceData {
  "@type": "Service";
  name: string;
  provider: ServiceProviderData;
  description: string;
  audience?: string;
  serviceType?: string;
  areaServed?: string;
  availableChannel?: {
    "@type": string;
    serviceType: string;
  };
}

export type ServiceProviderData = OrganizationReferenceData | PersonReferenceData;

export interface OrganizationData {
  "@type": "Organization";
  name: string;
  description?: string;
  url: string;
  address?: PostalAddressData;
  telephone?: string;
  review?: ReviewData[];
}

export interface ReviewData {
  "@type": "Review";
  author: PersonReferenceData;
  reviewRating: RatingData;
  reviewBody?: string;
  datePublished?: string;
}

export interface RatingData {
  "@type": "Rating";
  ratingValue: number;
  bestRating: number;
}

export interface BreadcrumbListData {
  "@type": "BreadcrumbList";
  itemListElement: BreadcrumbItemData[];
}

export interface BreadcrumbItemData {
  "@type": "ListItem";
  position: number;
  name: string;
  item: string;
}

export interface EventData {
  "@type": "Event";
  name: string;
  startDate: string;
  endDate?: string;
  location: PostalAddressData | string;
  description: string;
  organizer?: OrganizationReferenceData;
  url?: string;
}

// Add PersonData interface for the about page
export interface PersonData {
  "@type": "Person";
  name: string;
  jobTitle: string;
  description: string;
  image?: string;
  url?: string;
  sameAs?: string[];
  worksFor?: OrganizationReferenceData;
  address?: PostalAddressData;
  telephone?: string;
  email?: string;
  hasCredential?: string[];
  knowsAbout?: string[];
  alumniOf?: {
    "@type": string;
    name: string;
  };
}

// Add ProfilePageData interface for the about page
export interface ProfilePageData {
  "@type": "ProfilePage";
  mainEntity: PersonData;
  about: string;
}

export type SchemaData = 
  | LocalBusinessData 
  | WebSiteData 
  | TherapistProfileData 
  | ArticleData 
  | FAQData 
  | ServiceData 
  | OrganizationData
  | BreadcrumbListData
  | ReviewData
  | EventData
  | PersonData
  | ProfilePageData;

export interface SchemaMarkupProps {
  type: keyof typeof schemaTypes;
  data: SchemaData;
}

const schemaTypes = {
  LocalBusiness: "LocalBusiness",
  WebSite: "WebSite",
  Person: "Person",
  Article: "Article",
  FAQPage: "FAQPage",
  Service: "Service",
  Organization: "Organization",
  BreadcrumbList: "BreadcrumbList",
  Review: "Review",
  Event: "Event",
  ProfilePage: "ProfilePage"
} as const;

// Blog post types for consistency
export interface BlogPostData {
  id: string;
  slug: string;
  title: string;
  content: string;
  excerpt: string;
  date: string;
  author: {
    name: string;
    image: string;
    bio?: string;
  };
  category: string;
  tags: string[];
  image: string;
  readingTime?: string;
  viewCount?: number;
  likeCount?: number;
  commentCount?: number;
  isFeatured?: boolean;
}

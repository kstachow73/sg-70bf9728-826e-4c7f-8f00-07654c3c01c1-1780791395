
import { SchemaOrgArticle } from "schema-dts";

export interface ArticleData {
  "@type": "Article";
  headline: string;
  description: string;
  image: string;
  datePublished: string;
  url: string;
  author: {
    name: string;
    url?: string;
  };
  publisher: string;
  logo: string;
}

export interface LocalBusinessData {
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

export type SchemaData = ArticleData | LocalBusinessData;

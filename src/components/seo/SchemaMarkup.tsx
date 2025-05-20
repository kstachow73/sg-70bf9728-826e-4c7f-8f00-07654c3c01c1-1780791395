
import { SchemaData } from "@/types/schema";
import Head from "next/head";

interface SchemaMarkupProps {
  type: "Article" | "LocalBusiness" | "FAQPage" | "Service" | "Person" | "Review" | "WebSite" | "BreadcrumbList" | "Event";
  data: SchemaData;
}

/**
 * Component for adding structured data schema markup to pages
 * Generates JSON-LD schema for SEO and rich search results
 */
export default function SchemaMarkup({ type, data }: SchemaMarkupProps) {
  const generateSchema = () => {
    try {
      // Ensure all required properties are present based on schema type
      if (!data["@type"]) {
        data = { ...data, "@type": type };
      }
      
      const baseSchema = {
        "@context": "https://schema.org",
        ...data
      };

      return JSON.stringify(baseSchema, null, 2);
    } catch (error) {
      console.error("Error generating schema markup:", error);
      return "";
    }
  };

  const schemaString = generateSchema();
  if (!schemaString) return null;

  return (
    <Head>
      <script
        key={`schema-${type}-${Math.random().toString(36).substring(2, 9)}`}
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: schemaString }}
      />
    </Head>
  );
}

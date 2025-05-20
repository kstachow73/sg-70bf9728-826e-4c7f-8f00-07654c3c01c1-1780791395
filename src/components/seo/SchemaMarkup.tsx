
import { SchemaData } from "@/types/schema";
import Head from "next/head";

interface SchemaMarkupProps {
  type: "Article" | "LocalBusiness" | "FAQPage" | "Service" | "Person" | "Review" | "WebSite" | "BreadcrumbList" | "Event";
  data: SchemaData;
}

export default function SchemaMarkup({ type, data }: SchemaMarkupProps) {
  const generateSchema = () => {
    try {
      const baseSchema = {
        "@context": "https://schema.org",
        "@type": type,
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
        key={`schema-${type}-${Date.now()}`}
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: schemaString }}
      />
    </Head>
  );
}

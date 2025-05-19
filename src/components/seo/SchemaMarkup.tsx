
import { ArticleData, LocalBusinessData, FAQPageData, ServiceData, SchemaData } from "@/types/schema";
import Head from "next/head";

interface SchemaMarkupProps {
  type: "Article" | "LocalBusiness" | "FAQPage" | "Service";
  data: SchemaData;
}

export default function SchemaMarkup({ type, data }: SchemaMarkupProps) {
  const generateSchema = () => {
    const baseSchema = {
      "@context": "https://schema.org",
      ...data
    };

    return JSON.stringify(baseSchema);
  };

  return (
    <Head>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: generateSchema() }}
      />
    </Head>
  );
}

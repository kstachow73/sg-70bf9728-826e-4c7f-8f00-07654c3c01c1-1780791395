
import { ArticleData, LocalBusinessData, SchemaData } from "@/types/schema";
import Head from "next/head";

interface SchemaMarkupProps {
  type: "Article" | "LocalBusiness";
  data: SchemaData;
}

export default function SchemaMarkup({ type, data }: SchemaMarkupProps) {
  const generateArticleSchema = (data: ArticleData) => {
    return {
      "@context": "https://schema.org",
      "@type": "Article",
      headline: data.headline,
      description: data.description,
      image: data.image,
      datePublished: data.datePublished,
      url: data.url,
      author: {
        "@type": "Person",
        name: data.author.name,
        url: data.author.url
      },
      publisher: {
        "@type": "Organization",
        name: data.publisher,
        logo: {
          "@type": "ImageObject",
          url: data.logo
        }
      }
    };
  };

  const generateLocalBusinessSchema = (data: LocalBusinessData) => {
    return {
      "@context": "https://schema.org",
      "@type": "LocalBusiness",
      ...data
    };
  };

  const schema = type === "Article" 
    ? generateArticleSchema(data as ArticleData)
    : generateLocalBusinessSchema(data as LocalBusinessData);

  return (
    <Head>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />
    </Head>
  );
}

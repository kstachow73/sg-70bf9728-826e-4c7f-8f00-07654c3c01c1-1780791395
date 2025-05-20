
import { BreadcrumbListData } from "@/types/schema";
import SchemaMarkup from "./SchemaMarkup";

interface BreadcrumbItem {
  name: string;
  path: string;
}

interface BreadcrumbSchemaProps {
  items: Array<BreadcrumbItem>;
  baseUrl?: string;
}

/**
 * Component for generating BreadcrumbList schema markup
 * Improves SEO by providing structured breadcrumb data for search engines
 */
export default function BreadcrumbSchema({ 
  items, 
  baseUrl = "https://ahycc.com" 
}: BreadcrumbSchemaProps) {
  // Create schema data in the correct format
  const schemaData: BreadcrumbListData = {
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: `${baseUrl}${item.path}`
    }))
  };

  return <SchemaMarkup type="BreadcrumbList" data={schemaData} />;
}

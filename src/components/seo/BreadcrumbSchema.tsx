
import { BreadcrumbListData } from "@/types/schema";
import SchemaMarkup from "./SchemaMarkup";

interface BreadcrumbSchemaProps {
  items: Array<{
    name: string;
    path: string;
  }>;
  baseUrl?: string;
}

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

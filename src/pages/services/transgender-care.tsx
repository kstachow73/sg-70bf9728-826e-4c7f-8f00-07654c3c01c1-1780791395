
import Layout from "@/components/layout/Layout";
import SchemaMarkup from "@/components/seo/SchemaMarkup";
import { ServiceData } from "@/types/schema";

export default function TransgenderCarePage() {
  const schemaData: ServiceData = {
    "@type": "Service",
    name: "Gender-Affirming Therapy Services",
    description: "Compassionate and affirming mental health care for transgender, non-binary, and gender-questioning individuals in Grand Blanc, Michigan.",
    provider: {
      "@type": "Organization",
      name: "A Healthier You Counseling Center",
      url: "https://ahycc.com"
    },
    serviceType: "Mental Health Service",
    areaServed: "Grand Blanc, Michigan and surrounding areas"
  };

  return (
    <Layout>
      <SchemaMarkup type="Service" data={schemaData} />
      {/* Rest of the transgender care page content */}
    </Layout>
  );
}

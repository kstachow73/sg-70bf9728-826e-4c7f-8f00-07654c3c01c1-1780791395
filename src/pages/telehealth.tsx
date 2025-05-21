
import Layout from "@/components/layout/Layout";
import { ServiceData } from "@/types/schema";
import SchemaMarkup from "@/components/seo/SchemaMarkup";

export default function TelehealthPage() {
  // Schema data for SEO
  const serviceSchema: ServiceData = {
    "@type": "Service",
    name: "Telehealth Therapy Services",
    provider: {
      "@type": "Person",
      name: "Kevin B. Stachowiak"
    },
    description: "Secure, HIPAA-compliant telehealth therapy services for clients throughout Michigan. Providing the same quality care as in-person sessions with the convenience of attending from your home.",
    audience: "Adults seeking therapy in Michigan",
    serviceType: "Mental Health Therapy",
    areaServed: "Michigan"
  };

  return (
    <Layout>
      <SchemaMarkup type="Service" data={serviceSchema} />
      {/* Rest of the page content */}
    </Layout>
  );
}

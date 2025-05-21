
import Layout from "@/components/layout/Layout";
import { TherapistProfileData } from "@/types/schema";
import SchemaMarkup from "@/components/seo/SchemaMarkup";

export default function CredentialsPage() {
  // Schema data for SEO
  const therapistSchema: TherapistProfileData = {
    "@type": "Person",
    name: "Kevin B. Stachowiak",
    description: "Licensed Masters Social Worker specializing in depression, anxiety, and LGBTQ+ affirming care in Grand Blanc, Michigan.",
    image: "/portrait-bottom-right-maspdqw7.png",
    jobTitle: "Licensed Masters Social Worker (LMSW)",
    worksFor: {
      "@type": "Organization",
      name: "A Healthier You Counseling Center",
      url: "https://ahycc.com"
    },
    knowsAbout: [
      "Depression Therapy",
      "Anxiety Treatment",
      "LGBTQ+ Affirming Care",
      "Mental Health Counseling"
    ],
    hasCredential: [
      "MSW - Master of Social Work",
      "LMSW - Licensed Masters Social Worker"
    ],
    url: "https://ahycc.com/about",
    telephone: "(866) 227-2708",
    email: "help@ahycc.com"
  };

  return (
    <Layout>
      <SchemaMarkup type="Person" data={therapistSchema} />
      {/* Rest of the page content */}
    </Layout>
  );
}

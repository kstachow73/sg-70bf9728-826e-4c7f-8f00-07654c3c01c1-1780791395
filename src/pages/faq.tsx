
import Layout from "@/components/layout/Layout";
import SchemaMarkup from "@/components/seo/SchemaMarkup";
import { FAQPageData } from "@/types/schema";

export default function FAQPage() {
  const schemaData: FAQPageData = {
    "@type": "FAQPage",
    questions: [
      {
        question: "What types of therapy do you offer?",
        answer: "We offer individual therapy for depression, anxiety, gender-affirming care, and life transitions. Our approach is evidence-based and tailored to each client's needs."
      },
      {
        question: "Do you accept insurance?",
        answer: "Yes, we accept most major insurance plans including Blue Cross Blue Shield, Blue Care Network, Aetna, Cigna, United Healthcare, Medicare, and more."
      },
      {
        question: "How long are therapy sessions?",
        answer: "Standard therapy sessions are 50 minutes long. Initial consultations may be longer to allow time for comprehensive assessment."
      }
    ]
  };

  return (
    <Layout>
      <SchemaMarkup type="FAQPage" data={schemaData} />
      {/* Rest of the FAQ page content */}
    </Layout>
  );
}

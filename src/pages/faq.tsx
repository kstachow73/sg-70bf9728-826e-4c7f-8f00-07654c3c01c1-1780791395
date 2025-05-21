
import Layout from "@/components/layout/Layout";
import { FAQData } from "@/types/schema";
import SchemaMarkup from "@/components/seo/SchemaMarkup";

export default function FAQPage() {
  const faqSchema: FAQData = {
    "@type": "FAQPage",
    mainEntity: [
      {
        "@type": "Question",
        name: "What types of therapy do you offer?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "I offer individual therapy for adults, specializing in depression, anxiety, trauma, and LGBTQ+ affirming care. My approach is client-centered and evidence-based, drawing from cognitive-behavioral therapy, mindfulness practices, and strengths-based interventions."
        }
      },
      {
        "@type": "Question",
        name: "Do you accept insurance?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Yes, I accept many major insurance plans including Blue Cross Blue Shield, Aetna, Cigna, United Healthcare, Medicare, and Medicaid. I also offer self-pay options with a sliding scale fee structure for those without insurance coverage."
        }
      },
      {
        "@type": "Question",
        name: "How long are therapy sessions?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Initial consultations are 45 minutes, and regular therapy sessions are typically 50-55 minutes."
        }
      },
      {
        "@type": "Question",
        name: "Do you offer telehealth services?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Yes, I offer secure, HIPAA-compliant telehealth therapy sessions for clients throughout Michigan. Telehealth provides the same quality care as in-person sessions, with the added convenience of attending from your home or other private location."
        }
      },
      {
        "@type": "Question",
        name: "How do I schedule an appointment?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "You can schedule an appointment through my online booking system, which shows all available times. Alternatively, you can call my office at (866) 227-2708 or email help@ahycc.com to request an appointment."
        }
      }
    ]
  };

  return (
    <Layout>
      <SchemaMarkup type="FAQPage" data={faqSchema} />
      {/* Rest of the page content */}
    </Layout>
  );
}

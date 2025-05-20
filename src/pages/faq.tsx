
import Layout from "@/components/layout/Layout";
import SchemaMarkup from "@/components/seo/SchemaMarkup";
import { FAQPageData } from "@/types/schema";
import MetaTags from "@/components/seo/MetaTags";
import { Card, CardContent } from "@/components/ui/card";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";

export default function FAQPage() {
  const faqItems = [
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
    },
    {
      question: "What is your cancellation policy?",
      answer: "We request at least 24 hours notice for cancellations. Late cancellations or no-shows may be subject to a fee, though we understand emergencies happen and evaluate each situation individually."
    },
    {
      question: "Is therapy confidential?",
      answer: "Yes, therapy is confidential. There are legal limits to confidentiality that will be explained during your first session, such as if there is risk of harm to yourself or others, or in cases of child or elder abuse."
    },
    {
      question: "Do you offer telehealth/virtual sessions?",
      answer: "Yes, we offer secure, HIPAA-compliant telehealth sessions for clients throughout Michigan. Many clients find this option convenient and just as effective as in-person therapy."
    },
    {
      question: "How do I know if therapy is right for me?",
      answer: "If you're experiencing emotional distress, relationship difficulties, or simply want to understand yourself better, therapy can be beneficial. We offer a free 15-minute consultation to discuss your needs and determine if our services are a good fit."
    }
  ];

  // Create schema data in the correct format
  const schemaData: FAQPageData = {
    "@type": "FAQPage",
    mainEntity: faqItems.map(item => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer
      }
    }))
  };

  return (
    <Layout>
      <MetaTags 
        title="Frequently Asked Questions | Therapy Services"
        description="Find answers to common questions about therapy services, insurance coverage, session length, and more at A Healthier You Counseling Center in Grand Blanc, MI."
        canonicalUrl="/faq"
        keywords="therapy FAQ, counseling questions, mental health therapy Grand Blanc, insurance coverage therapy, therapy session length, Michigan therapist FAQ"
      />
      <SchemaMarkup type="FAQPage" data={schemaData} />
      
      <section className="py-12 md:py-16 lg:py-20 bg-gradient-to-b from-amber-50/50 to-white">
        <div className="container mx-auto px-4 md:px-6 lg:px-8 max-w-[1000px]">
          <div className="text-center mb-12">
            <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
              Frequently Asked Questions
            </h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Find answers to common questions about therapy services at A Healthier You Counseling Center
            </p>
          </div>
          
          <Card className="border-amber-200 shadow-sm">
            <CardContent className="p-6 md:p-8">
              <Accordion type="single" collapsible className="w-full">
                {faqItems.map((item, index) => (
                  <AccordionItem key={index} value={`item-${index}`}>
                    <AccordionTrigger className="text-left font-medium text-lg text-gray-900 hover:text-amber-600 py-4">
                      {item.question}
                    </AccordionTrigger>
                    <AccordionContent className="text-gray-700 pb-4 pt-2">
                      {item.answer}
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </CardContent>
          </Card>
          
          <div className="mt-12 text-center">
            <p className="text-gray-700 mb-6">
              Have a question that's not answered here? Feel free to reach out to us directly.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a 
                href="tel:+18662272708"
                className="inline-flex items-center justify-center px-6 py-3 rounded-md bg-amber-600 text-white hover:bg-amber-700 transition-colors min-h-[44px]"
              >
                Call (866) 227-2708
              </a>
              <a 
                href="mailto:help@ahycc.com"
                className="inline-flex items-center justify-center px-6 py-3 rounded-md bg-white border border-amber-300 text-amber-700 hover:bg-amber-50 transition-colors min-h-[44px]"
              >
                Email Us
              </a>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
}

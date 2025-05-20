import Layout from "@/components/layout/Layout";
import { Card, CardContent } from "@/components/ui/card";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import SchemaMarkup from "@/components/seo/SchemaMarkup";
import { FAQPageData } from "@/types/schema";

export default function FAQPage() {
  const faqData: FAQPageData = {
    "@type": "FAQPage",
    mainEntity: [
      {
        "@type": "Question",
        name: "What is therapy and how does it work?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Therapy is a collaborative process between you and a trained professional designed to help you develop insights, coping skills, and strategies to address mental health concerns. It works by providing a safe, confidential space to explore thoughts, feelings, and behaviors with guidance from a therapist who can help you identify patterns and develop healthier ways of thinking and relating to yourself and others."
        }
      },
      {
        "@type": "Question",
        name: "How long does therapy typically last?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "The length of therapy varies depending on your specific needs and goals. Some people benefit from short-term therapy (8-12 sessions) focused on specific issues, while others may engage in longer-term therapy to address more complex concerns. We'll discuss timeframes during your initial sessions and regularly review your progress to determine the appropriate duration for your unique situation."
        }
      },
      {
        "@type": "Question",
        name: "Do you prescribe medication?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "As a Licensed Master Social Worker (LMSW), I don't prescribe medication. However, if we determine that medication might be beneficial as part of your treatment plan, I can coordinate with your primary care physician or refer you to a psychiatrist who can evaluate you for medication options while we continue our therapy work together."
        }
      },
      {
        "@type": "Question",
        name: "Is therapy confidential?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Yes, therapy is confidential, and your privacy is protected by law. Information shared in sessions cannot be disclosed without your written permission, with a few exceptions required by law: if there is suspected child or elder abuse, if you are in danger of harming yourself or others, or in rare legal situations where records are court-ordered. I'll explain these limitations to confidentiality in detail during our first session."
        }
      },
      {
        "@type": "Question",
        name: "What insurance plans do you accept?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "I accept most major insurance plans including Blue Cross Blue Shield, Blue Care Network, Aetna, Cigna, United Healthcare, Medicare, Meridian, Optum, Beacon Health Options, and McLaren Health Plan. I can verify your benefits before your first appointment to determine coverage and any out-of-pocket costs. If you don't have insurance or prefer not to use it, I also offer affordable self-pay options."
        }
      },
      {
        "@type": "Question",
        name: "How do I know if therapy is right for me?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Therapy can be beneficial for anyone looking to improve their mental health, work through challenges, or grow personally. If you're experiencing persistent sadness, anxiety, relationship difficulties, stress, or simply feel stuck in patterns that aren't serving you well, therapy might be helpful. I offer a free 15-minute consultation to discuss your concerns and determine if my approach would be a good fit for your needs."
        }
      },
      {
        "@type": "Question",
        name: "What can I expect in the first session?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "The first session is primarily focused on getting to know each other. I'll gather information about your background, current concerns, and goals for therapy. You'll have the opportunity to ask questions about the therapy process and my approach. We'll also discuss practical matters like scheduling, fees, and confidentiality. This initial session helps us establish a foundation for our work together and begin developing a treatment plan tailored to your needs."
        }
      },
      {
        "@type": "Question",
        name: "Do you offer virtual/telehealth sessions?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Yes, I offer secure, HIPAA-compliant telehealth sessions that allow you to attend therapy from the comfort of your home or any private space. Many clients find telehealth convenient and just as effective as in-person therapy. Most insurance plans cover telehealth sessions, and I'm happy to discuss this option if it better suits your needs and schedule."
        }
      }
    ]
  };

  return (
    <Layout>
      <SchemaMarkup type="FAQPage" data={faqData} />
      
      <section className="py-12 md:py-16 bg-white">
        <div className="container mx-auto px-4 md:px-6 lg:px-8 max-w-[1400px]">
          <div className="text-center mb-10">
            <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Frequently Asked Questions</h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Find answers to common questions about therapy, insurance, and what to expect when working with A Healthier You Counseling Center.
            </p>
          </div>
          
          <Card className="border-amber-200 max-w-4xl mx-auto">
            <CardContent className="p-6 md:p-8">
              <Accordion type="single" collapsible className="w-full">
                {faqData.mainEntity.map((faq, index) => (
                  <AccordionItem key={index} value={`item-${index}`}>
                    <AccordionTrigger className="text-left font-medium text-gray-900 hover:text-amber-700">
                      {faq.name}
                    </AccordionTrigger>
                    <AccordionContent className="text-gray-600">
                      {faq.acceptedAnswer.text}
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </CardContent>
          </Card>
          
          <div className="mt-12 text-center">
            <p className="text-gray-600 mb-6">
              Don't see your question answered here? Feel free to reach out directly.
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-4">
              <a 
                href="tel:+18662272708" 
                className="inline-flex items-center justify-center px-6 py-3 border border-amber-300 text-amber-700 bg-white hover:bg-amber-50 rounded-md font-medium"
              >
                Call (866) 227-2708
              </a>
              <a 
                href="mailto:info@ahycc.com" 
                className="inline-flex items-center justify-center px-6 py-3 bg-amber-500 hover:bg-amber-600 text-white rounded-md font-medium"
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

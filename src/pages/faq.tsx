
import Layout from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Plus, Minus } from "lucide-react";
import { useState } from "react";
import SchemaMarkup from "@/components/seo/SchemaMarkup";
import MetaTags from "@/components/seo/MetaTags";
import Link from "next/link";

export default function FAQPage() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const allFaqs = [
    {
      question: "What should I expect in my first therapy session?",
      answer: "Your first session is primarily focused on getting to know each other and understanding what brings you to therapy. We'll discuss your current challenges, history, and goals. This helps us develop a clear picture of your needs and how we might work together. You'll also have the opportunity to ask questions and determine if my approach feels right for you."
    },
    {
      question: "How long are therapy sessions?",
      answer: "Individual therapy sessions typically last 50 minutes. The frequency of sessions (weekly, bi-weekly, etc.) will be determined based on your specific needs and goals."
    },
    {
      question: "Do you accept insurance?",
      answer: "Yes, I accept most major insurance plans including Blue Cross Blue Shield, Blue Care Network, Aetna, Cigna, United Healthcare, Medicare, Meridian, Optum, Beacon Health Options, and McLaren Health Plan. I can verify your insurance coverage before your first appointment."
    },
    {
      question: "Do you offer telehealth services?",
      answer: "Yes, I offer secure, HIPAA-compliant video therapy sessions. Telehealth is a convenient option that provides the same quality care as in-person sessions, making therapy more accessible for those with busy schedules or transportation challenges."
    },
    {
      question: "How do I know if therapy is right for me?",
      answer: "Therapy can be beneficial for anyone looking to improve their mental health, work through challenges, or develop better coping strategies. If you're experiencing persistent feelings of anxiety, depression, relationship difficulties, or simply want to better understand yourself, therapy might be helpful."
    },
    {
      question: "Is everything I say in therapy confidential?",
      answer: "Yes, therapy sessions are confidential and protected by HIPAA regulations. There are only a few specific exceptions to confidentiality, such as if there is immediate risk of harm to yourself or others, or in cases of suspected abuse of minors or vulnerable adults."
    },
    {
      question: "What therapeutic approaches do you use?",
      answer: "I use evidence-based approaches tailored to each client's needs, including Cognitive Behavioral Therapy (CBT), mindfulness techniques, and solution-focused therapy. My approach is collaborative and strengths-based, focusing on practical strategies for positive change."
    },
    {
      question: "How long will I need to be in therapy?",
      answer: "The length of therapy varies depending on your goals and needs. Some clients achieve their goals in a few months, while others benefit from longer-term support. We'll regularly review your progress and adjust our approach as needed."
    }
  ];

  // Transform FAQs for schema markup
  const faqSchemaData = {
    questions: allFaqs.map(faq => ({
      question: faq.question,
      answer: faq.answer
    }))
  };

  return (
    <Layout>
      <SchemaMarkup type="FAQPage" data={faqSchemaData} />
      
      <MetaTags
        title="Frequently Asked Questions | A Healthier You Counseling Center"
        description="Find answers to common questions about therapy services, insurance coverage, telehealth options, and what to expect in your first session."
      />
      
      <section className="py-16 bg-gradient-to-b from-amber-50 to-white">
        <div className="container mx-auto px-4 md:px-6 lg:px-8 max-w-[2000px]">
          <div className="text-center mb-12">
            <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-6">Frequently Asked Questions</h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Find answers to common questions about therapy services at A Healthier You Counseling Center.
            </p>
          </div>

          <div className="max-w-3xl mx-auto space-y-4">
            {allFaqs.map((faq, index) => (
              <Card 
                key={index} 
                className={`border-amber-200 transition-all duration-200 ${openIndex === index ? "shadow-md" : "hover:shadow-sm"}`}
              >
                <CardContent className="p-0">
                  <Button
                    variant="ghost"
                    className="w-full p-6 flex items-center justify-between text-left"
                    onClick={() => setOpenIndex(openIndex === index ? null : index)}
                  >
                    <span className="font-medium text-gray-900">{faq.question}</span>
                    {openIndex === index ? (
                      <Minus className="h-4 w-4 flex-shrink-0 text-gray-500" />
                    ) : (
                      <Plus className="h-4 w-4 flex-shrink-0 text-gray-500" />
                    )}
                  </Button>
                  <div className={`px-6 overflow-hidden transition-all ${openIndex === index ? "pb-6" : "max-h-0"}`}>
                    <p className="text-gray-600">{faq.answer}</p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="mt-12 text-center">
            <p className="text-gray-600 mb-6">
              Have a question that's not answered here? Feel free to reach out.
            </p>
            <Button asChild size="lg" className="bg-amber-600 hover:bg-amber-700">
              <Link href="/#contact">
                Contact Me
              </Link>
            </Button>
          </div>
        </div>
      </section>
    </Layout>
  );
}

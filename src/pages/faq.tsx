
import Layout from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import Link from "next/link";
import AppointmentWidget from "@/components/scheduling/AppointmentWidget";
import SchemaMarkup from "@/components/seo/SchemaMarkup";

export default function FAQPage() {
  const faqCategories = [
    {
      category: "Therapy Process",
      questions: [
        {
          question: "What can I expect in our first session?",
          answer: "Our first session is about getting to know each other and understanding your needs. We'll discuss what brings you to therapy, your history, and your goals. I'll explain my approach and answer any questions you have. This initial session helps us determine if we're a good fit and how to proceed with your treatment plan."
        },
        {
          question: "How long does therapy typically last?",
          answer: "The duration of therapy varies based on your individual needs and goals. Some clients benefit from short-term therapy (8-12 sessions) focused on specific issues, while others prefer longer-term support. We'll regularly review your progress and adjust our approach as needed. My goal is to provide you with the tools to eventually continue your growth independently."
        },
        {
          question: "How often will we meet?",
          answer: "Most clients start with weekly sessions to build momentum and establish a strong therapeutic relationship. As you progress, we may adjust to biweekly or monthly sessions. The frequency is flexible and can be adjusted based on your needs, schedule, and progress."
        },
        {
          question: "What's the difference between in-person and telehealth sessions?",
          answer: "In-person sessions take place at my office in Grand Blanc, while telehealth sessions are conducted via a secure video platform. Both formats are equally effective for most clients. Telehealth offers convenience and accessibility, while in-person sessions provide a dedicated space away from your daily environment. We can discuss which option might work best for your specific situation."
        }
      ]
    },
    {
      category: "Insurance & Payment",
      questions: [
        {
          question: "Do you accept insurance?",
          answer: "Yes, I accept many major insurance plans. Please contact me with your insurance information, and we can verify your benefits before your first appointment. I also offer self-pay options and can provide superbills for out-of-network reimbursement."
        },
        {
          question: "What are your fees?",
          answer: "My standard fees are $175 for the initial assessment and $150 for individual therapy sessions. Family therapy sessions are $165. For clients using insurance, your cost will depend on your specific plan's coverage, copays, and deductibles. Please visit the Insurance & Fees page for more detailed information."
        },
        {
          question: "What if I need to cancel my appointment?",
          answer: "I understand that circumstances may arise that require you to cancel or reschedule. Please provide at least 24 hours' notice to avoid a late cancellation fee. This policy allows me to offer that time to another client who may be waiting for an appointment."
        },
        {
          question: "Do you offer a sliding scale?",
          answer: "I offer a limited number of sliding scale spots for clients experiencing financial hardship. Please contact me directly to discuss your situation and determine if you qualify for reduced fees."
        }
      ]
    },
    {
      category: "Confidentiality & Privacy",
      questions: [
        {
          question: "Is everything I share in therapy confidential?",
          answer: "Yes, with a few important exceptions. As a licensed therapist, I'm legally required to break confidentiality if there's imminent risk of harm to yourself or others, suspected abuse of children or vulnerable adults, or if required by court order. I'll always discuss these limitations with you at the beginning of our work together and aim to involve you in any decisions about disclosures when possible."
        },
        {
          question: "Will my employer or family know I'm in therapy?",
          answer: "No, your participation in therapy is confidential. I will not disclose any information about you without your written consent, except in the limited circumstances described in my confidentiality policy. If you're using insurance, your insurance company will know you're receiving services, but the specific content of our sessions remains private."
        },
        {
          question: "How do you protect my privacy with telehealth sessions?",
          answer: "I use a HIPAA-compliant telehealth platform that encrypts our video sessions to ensure your privacy. I conduct sessions from a private office where conversations cannot be overheard, and I recommend you find a private space for your sessions as well. We'll discuss additional privacy measures during your first telehealth appointment."
        }
      ]
    },
    {
      category: "Treatment Approaches",
      questions: [
        {
          question: "What types of mental health concerns do you treat?",
          answer: "I work with a wide range of mental health concerns including depression, anxiety, stress management, relationship issues, grief and loss, life transitions, and trauma. While I do have experience with substance use concerns, my practice primarily focuses on general mental health issues."
        },
        {
          question: "What therapeutic approaches do you use?",
          answer: "I draw from several evidence-based approaches, tailoring my methods to meet your specific needs and goals. Some of the primary therapeutic approaches I integrate include Cognitive Behavioral Therapy (CBT), mindfulness-based approaches, Solution-Focused Brief Therapy, and Motivational Interviewing. I believe in a collaborative, strengths-based approach that recognizes your unique experiences and resources."
        },
        {
          question: "Do you prescribe medication?",
          answer: "As a Licensed Master Social Worker (LMSW), I don't prescribe medication. However, I can collaborate with your primary care physician or psychiatrist if medication might be beneficial as part of your treatment plan. I'm happy to provide referrals to trusted psychiatric providers if needed."
        },
        {
          question: "How do I know if therapy is working?",
          answer: "Progress in therapy can look different for each person. Some signs that therapy is working include: feeling more equipped to handle challenges, noticing changes in your thought patterns or behaviors, improved relationships, reduced symptoms, and greater self-awareness. We'll regularly review your progress toward your specific goals and make adjustments to our approach as needed."
        }
      ]
    },
    {
      category: "Getting Started",
      questions: [
        {
          question: "How do I schedule an appointment?",
          answer: "Scheduling is easy! You can book directly through our secure online portal at ahealthieryoucounselingcenter.clientsecure.me, call our office at (866) 227-2708, or use the contact form on this website. The online portal is available 24/7 and allows you to see all available appointment times and choose what works best for your schedule."
        },
        {
          question: "What should I bring to my first appointment?",
          answer: "For your first appointment, please bring your insurance card (if using insurance), a form of payment, and any previous mental health records you feel might be relevant. Most importantly, come with an open mind and willingness to engage in the therapeutic process. Before your first appointment, you'll receive intake forms to complete through our secure client portal."
        },
        {
          question: "Is there parking available at your office?",
          answer: "Yes, there is ample free parking available in the lot outside our office building. The office is located on the ground floor and is wheelchair accessible."
        },
        {
          question: "How do I know if we're a good fit?",
          answer: "Finding the right therapist is important for successful therapy. During our initial consultation, we'll both have the opportunity to determine if our therapeutic relationship feels like a good match. I encourage you to ask questions and share your expectations. If for any reason we determine that another provider might better meet your needs, I'm happy to provide appropriate referrals."
        }
      ]
    }
  ];

  // Flatten all FAQs for schema markup
  const allFaqs = faqCategories.flatMap(category => 
    category.questions.map(q => ({ question: q.question, answer: q.answer }))
  );

  return (
    <Layout>
      <SchemaMarkup type="FAQPage" data={{ faqs: allFaqs }} />
      
      <section className="py-16 bg-gradient-to-b from-amber-50 to-white">
        <div className="container mx-auto px-4 md:px-6 lg:px-8 max-w-[2000px]">
          <div className="text-center mb-12">
            <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-6">Frequently Asked Questions</h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Find answers to common questions about therapy, my approach, and what to expect when working together.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
            <div className="md:col-span-1 space-y-4">
              <div className="sticky top-20">
                <h2 className="text-xl font-bold text-gray-900 mb-4">Categories</h2>
                <ul className="space-y-2">
                  {faqCategories.map((category, index) => (
                    <li key={index}>
                      <Button
                        variant="ghost"
                        className="w-full justify-start text-left hover:text-amber-600 hover:bg-amber-50"
                        onClick={() => {
                          document.getElementById(`category-${index}`)?.scrollIntoView({ behavior: 'smooth' });
                        }}
                      >
                        {category.category}
                      </Button>
                    </li>
                  ))}
                </ul>

                <div className="mt-8 p-6 bg-amber-50 rounded-lg border border-amber-200">
                  <h3 className="font-semibold text-gray-900 mb-3">Still Have Questions?</h3>
                  <p className="text-gray-700 mb-4">
                    If you don't see your question answered here, please don't hesitate to reach out directly.
                  </p>
                  <div className="space-y-3">
                    <Button asChild className="w-full bg-amber-600 hover:bg-amber-700">
                      <Link href="/#contact">
                        Contact Me
                      </Link>
                    </Button>
                    <AppointmentWidget />
                  </div>
                </div>
              </div>
            </div>

            <div className="md:col-span-2 space-y-12">
              {faqCategories.map((category, categoryIndex) => (
                <div key={categoryIndex} id={`category-${categoryIndex}`} className="scroll-mt-20">
                  <h2 className="text-2xl font-bold text-gray-900 mb-6 pb-2 border-b border-amber-200">
                    {category.category}
                  </h2>
                  
                  <Accordion type="single" collapsible className="bg-white rounded-lg shadow-sm border border-amber-100">
                    {category.questions.map((faq, faqIndex) => (
                      <AccordionItem key={faqIndex} value={`item-${categoryIndex}-${faqIndex}`}>
                        <AccordionTrigger className="text-left font-medium text-gray-900 px-6 hover:text-amber-700 hover:no-underline">
                          {faq.question}
                        </AccordionTrigger>
                        <AccordionContent className="px-6 pb-4 text-gray-600">
                          {faq.answer}
                        </AccordionContent>
                      </AccordionItem>
                    ))}
                  </Accordion>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-amber-50 p-8 rounded-lg max-w-3xl mx-auto text-center">
            <h3 className="text-2xl font-semibold text-gray-900 mb-4">Ready to Take the First Step?</h3>
            <p className="text-lg text-gray-700 mb-6">
              I'm here to support you on your journey toward better mental health. Reach out today to schedule your initial consultation.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <AppointmentWidget />
              <Button asChild className="bg-amber-600 hover:bg-amber-700 h-11 min-w-[180px]">
                <Link href="/#contact">
                  Contact Me
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
}

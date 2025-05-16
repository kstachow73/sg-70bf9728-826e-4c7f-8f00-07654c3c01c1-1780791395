
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";

export default function FAQ() {
  const faqs = [
    {
      question: "What can I expect in our first session?",
      answer: "Our first session is about getting to know each other and understanding your needs. We'll discuss what brings you to therapy, your history, and your goals. I'll explain my approach and answer any questions you have. This initial session helps us determine if we're a good fit and how to proceed with your treatment plan."
    },
    {
      question: "How long does therapy typically last?",
      answer: "The duration of therapy varies based on your individual needs and goals. Some clients benefit from short-term therapy (8-12 sessions) focused on specific issues, while others prefer longer-term support. We'll regularly review your progress and adjust our approach as needed. My goal is to provide you with the tools to eventually continue your growth independently."
    },
    {
      question: "Do you accept insurance?",
      answer: "Yes, I accept many major insurance plans. Please contact me with your insurance information, and we can verify your benefits before your first appointment. I also offer self-pay options and can provide superbills for out-of-network reimbursement."
    },
    {
      question: "What's the difference between in-person and telehealth sessions?",
      answer: "In-person sessions take place at my office in Grand Blanc, while telehealth sessions are conducted via a secure video platform. Both formats are equally effective for most clients. Telehealth offers convenience and accessibility, while in-person sessions provide a dedicated space away from your daily environment. We can discuss which option might work best for your specific situation."
    },
    {
      question: "How do I know if I have a substance use disorder?",
      answer: "Substance use disorders exist on a spectrum and can manifest differently for each person. Some signs include using substances in larger amounts or for longer than intended, unsuccessful attempts to cut down, spending significant time obtaining or recovering from substances, experiencing cravings, or continued use despite negative consequences. A professional assessment can help determine if your substance use is problematic and what level of support might be beneficial."
    },
    {
      question: "Is everything I share in therapy confidential?",
      answer: "Yes, with a few important exceptions. As a licensed therapist, I'm legally required to break confidentiality if there's imminent risk of harm to yourself or others, suspected abuse of children or vulnerable adults, or if required by court order. I'll always discuss these limitations with you at the beginning of our work together and aim to involve you in any decisions about disclosures when possible."
    },
    {
      question: "How do I schedule an appointment?",
      answer: "Scheduling is easy! You can book directly through our secure online portal at ahealthieryoucounselingcenter.clientsecure.me, call our office at (810) 771-7624, or use the contact form on this website. The online portal is available 24/7 and allows you to see all available appointment times and choose what works best for your schedule."
    }
  ];

  return (
    <section className="py-16 bg-amber-50">
      <div className="container mx-auto px-4 md:px-6 lg:px-8 max-w-[2000px]">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Frequently Asked Questions</h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Answers to common questions about therapy, my approach, and what to expect when working together.
          </p>
        </div>

        <div className="max-w-3xl mx-auto">
          <Accordion type="single" collapsible className="bg-white rounded-lg shadow-sm border border-amber-100">
            {faqs.map((faq, index) => (
              <AccordionItem key={index} value={`item-${index}`}>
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

        <div className="mt-12 text-center">
          <p className="text-gray-600 mb-4">
            Have another question that's not answered here?
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button asChild className="bg-amber-600 hover:bg-amber-700 text-white font-medium py-3 px-6 rounded-lg transition-colors">
              <a href="#contact" className="text-white no-underline">
                Ask Me Directly
              </a>
            </Button>
            <Button asChild className="bg-amber-700 hover:bg-amber-800 text-white font-medium py-3 px-6 rounded-lg transition-colors">
              <a href="https://ahealthieryoucounselingcenter.clientsecure.me/" target="_blank" rel="noopener noreferrer" className="text-white no-underline">
                Schedule an Appointment
              </a>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}

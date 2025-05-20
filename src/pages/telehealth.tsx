
import Layout from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { Calendar, CheckCircle, Video, Phone, Shield } from "lucide-react";
import Head from "next/head";
import SchemaMarkup from "@/components/seo/SchemaMarkup";
import { ServiceData } from "@/types/schema";
import BreadcrumbSchema from "@/components/seo/BreadcrumbSchema";

export default function TelehealthPage() {
  const serviceData: ServiceData = {
    "@type": "Service",
    name: "Telehealth Therapy Services",
    description: "Secure, convenient online therapy sessions from the comfort of your home. HIPAA-compliant video sessions with Kevin B. Stachowiak, MSW, LMSW.",
    provider: {
      "@type": "Organization",
      name: "A Healthier You Counseling Center",
      url: "https://ahycc.com"
    },
    serviceType: "Mental Health Therapy",
    areaServed: "Michigan"
  };

  const breadcrumbItems = [
    { name: "Home", path: "/" },
    { name: "Services", path: "/services" },
    { name: "Telehealth", path: "/telehealth" }
  ];

  return (
    <Layout>
      <Head>
        <title>Telehealth Therapy Services | A Healthier You Counseling Center</title>
        <meta 
          name="description" 
          content="Convenient, secure online therapy from the comfort of your home. HIPAA-compliant telehealth sessions with Kevin B. Stachowiak, MSW, LMSW in Michigan."
        />
      </Head>

      <SchemaMarkup type="Service" data={serviceData} />
      <BreadcrumbSchema items={breadcrumbItems} />

      {/* Hero Section */}
      <section className="py-16 md:py-20 bg-gradient-to-b from-sage-50 to-white">
        <div className="container mx-auto px-4 md:px-6 lg:px-8 max-w-[1400px]">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              Telehealth Therapy Services
            </h1>
            <p className="text-xl text-gray-700 mb-8">
              Secure, convenient therapy from the comfort of your home. Connect with a licensed therapist through HIPAA-compliant video sessions.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button 
                asChild 
                size="lg" 
                className="bg-sage-600 hover:bg-sage-700 text-white h-12 px-6 text-base font-medium shadow-md"
              >
                <Link href="https://ahealthieryoucounselingcenter.clientsecure.me">
                  <Calendar className="mr-2 h-5 w-5" />
                  Schedule Telehealth Session
                </Link>
              </Button>
              <Button 
                asChild 
                variant="outline" 
                size="lg" 
                className="border-sage-400 text-sage-700 hover:bg-sage-50 h-12 px-6 text-base font-medium"
              >
                <a href="tel:+18662272708">
                  <Phone className="mr-2 h-5 w-5" />
                  Call (866) 227-2708
                </a>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4 md:px-6 lg:px-8 max-w-[1400px]">
          <div className="max-w-3xl mx-auto text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Benefits of Telehealth Therapy
            </h2>
            <p className="text-xl text-gray-600">
              Online therapy offers numerous advantages while maintaining the same quality of care as in-person sessions.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                icon: <Shield className="h-8 w-8 text-sage-600" />,
                title: "Secure & Private",
                description: "All sessions are conducted through HIPAA-compliant platforms to ensure your privacy and confidentiality."
              },
              {
                icon: <Video className="h-8 w-8 text-sage-600" />,
                title: "Convenient Access",
                description: "Connect from anywhere in Michigan without the need to commute to an office."
              },
              {
                icon: <CheckCircle className="h-8 w-8 text-sage-600" />,
                title: "Same Quality Care",
                description: "Receive the same evidence-based therapy approaches as in-person sessions."
              },
              {
                icon: <Calendar className="h-8 w-8 text-sage-600" />,
                title: "Flexible Scheduling",
                description: "More appointment options to fit your busy schedule."
              },
              {
                icon: <Phone className="h-8 w-8 text-sage-600" />,
                title: "Multiple Platforms",
                description: "Connect via computer, tablet, or smartphone based on your preference."
              },
              {
                icon: <Shield className="h-8 w-8 text-sage-600" />,
                title: "Insurance Coverage",
                description: "Most insurance plans cover telehealth therapy sessions the same as in-person visits."
              }
            ].map((benefit, index) => (
              <div key={index} className="bg-sage-50 p-6 rounded-lg border border-sage-100">
                <div className="bg-white w-16 h-16 rounded-full flex items-center justify-center mb-4 mx-auto shadow-sm">
                  {benefit.icon}
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2 text-center">
                  {benefit.title}
                </h3>
                <p className="text-gray-600 text-center">
                  {benefit.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="py-16 bg-sage-50">
        <div className="container mx-auto px-4 md:px-6 lg:px-8 max-w-[1400px]">
          <div className="max-w-3xl mx-auto text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              How Telehealth Therapy Works
            </h2>
            <p className="text-xl text-gray-600">
              Getting started with online therapy is simple and straightforward.
            </p>
          </div>

          <div className="max-w-4xl mx-auto">
            <div className="grid gap-8">
              {[
                {
                  step: "1",
                  title: "Schedule Your Session",
                  description: "Book your telehealth appointment through our secure online portal or by calling our office."
                },
                {
                  step: "2",
                  title: "Receive Session Link",
                  description: "Prior to your appointment, you'll receive an email with a secure link to join your video session."
                },
                {
                  step: "3",
                  title: "Prepare Your Space",
                  description: "Find a quiet, private space where you can speak freely without interruptions or concerns about privacy."
                },
                {
                  step: "4",
                  title: "Join Your Session",
                  description: "At your appointment time, click the link to join your secure video session with your therapist."
                },
                {
                  step: "5",
                  title: "Engage in Therapy",
                  description: "Participate in your therapy session just as you would in person, with the same quality of care and attention."
                }
              ].map((step, index) => (
                <div key={index} className="flex items-start gap-6 bg-white p-6 rounded-lg border border-sage-100 shadow-sm">
                  <div className="flex-shrink-0 bg-sage-600 text-white w-10 h-10 rounded-full flex items-center justify-center font-bold text-lg">
                    {step.step}
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-gray-900 mb-2">
                      {step.title}
                    </h3>
                    <p className="text-gray-600">
                      {step.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Technical Requirements */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4 md:px-6 lg:px-8 max-w-[1400px]">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4 text-center">
              Technical Requirements
            </h2>
            <p className="text-xl text-gray-600 mb-8 text-center">
              To ensure the best telehealth experience, you'll need:
            </p>

            <div className="bg-sage-50 p-8 rounded-lg border border-sage-100">
              <ul className="space-y-4">
                <li className="flex items-start gap-3">
                  <CheckCircle className="h-6 w-6 text-sage-600 flex-shrink-0 mt-0.5" />
                  <span className="text-gray-700">A computer, tablet, or smartphone with a camera and microphone</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle className="h-6 w-6 text-sage-600 flex-shrink-0 mt-0.5" />
                  <span className="text-gray-700">A stable internet connection (broadband, LTE, or 4G)</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle className="h-6 w-6 text-sage-600 flex-shrink-0 mt-0.5" />
                  <span className="text-gray-700">A private, quiet space where you can speak freely</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle className="h-6 w-6 text-sage-600 flex-shrink-0 mt-0.5" />
                  <span className="text-gray-700">An updated web browser (Chrome, Firefox, Safari, or Edge)</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle className="h-6 w-6 text-sage-600 flex-shrink-0 mt-0.5" />
                  <span className="text-gray-700">Headphones for better audio quality and privacy (recommended)</span>
                </li>
              </ul>

              <div className="mt-8 p-4 bg-sage-100 rounded-md">
                <p className="text-gray-700 font-medium">
                  Need help with technical setup? Call our office at (866) 227-2708 before your appointment, and we'll be happy to assist you.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-16 bg-sage-50">
        <div className="container mx-auto px-4 md:px-6 lg:px-8 max-w-[1400px]">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4 text-center">
              Frequently Asked Questions
            </h2>
            <p className="text-xl text-gray-600 mb-8 text-center">
              Common questions about telehealth therapy services
            </p>

            <div className="space-y-6">
              {[
                {
                  question: "Is telehealth therapy as effective as in-person therapy?",
                  answer: "Research shows that telehealth therapy is just as effective as in-person therapy for most mental health concerns. The therapeutic relationship and evidence-based approaches remain the same, regardless of the delivery method."
                },
                {
                  question: "Is my telehealth session private and secure?",
                  answer: "Yes, we use HIPAA-compliant video platforms specifically designed for healthcare. All sessions are encrypted and never recorded. We also recommend you find a private space for your sessions to ensure confidentiality on your end."
                },
                {
                  question: "Does insurance cover telehealth therapy?",
                  answer: "Most insurance plans now cover telehealth therapy sessions the same way they cover in-person visits. We can verify your coverage before your first appointment."
                },
                {
                  question: "What if I have technical difficulties during my session?",
                  answer: "If you experience technical issues, we have backup options in place. Your therapist will call you by phone to troubleshoot or continue the session by phone if necessary."
                },
                {
                  question: "Do I need to be in Michigan to receive telehealth therapy?",
                  answer: "Yes, due to licensing regulations, you must be physically located in Michigan during your telehealth sessions. Your therapist is licensed to practice in Michigan."
                }
              ].map((faq, index) => (
                <div key={index} className="bg-white p-6 rounded-lg border border-sage-100 shadow-sm">
                  <h3 className="text-xl font-bold text-gray-900 mb-2">
                    {faq.question}
                  </h3>
                  <p className="text-gray-600">
                    {faq.answer}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4 md:px-6 lg:px-8 max-w-[1400px]">
          <div className="max-w-3xl mx-auto text-center bg-sage-50 p-8 rounded-lg border border-sage-100">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Ready to Get Started with Telehealth Therapy?
            </h2>
            <p className="text-xl text-gray-600 mb-8">
              Take the first step toward better mental health from the comfort of your home.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button 
                asChild 
                size="lg" 
                className="bg-sage-600 hover:bg-sage-700 text-white h-12 px-6 text-base font-medium shadow-md"
              >
                <Link href="https://ahealthieryoucounselingcenter.clientsecure.me">
                  <Calendar className="mr-2 h-5 w-5" />
                  Schedule Your Session
                </Link>
              </Button>
              <Button 
                asChild 
                variant="outline" 
                size="lg" 
                className="border-sage-400 text-sage-700 hover:bg-sage-50 h-12 px-6 text-base font-medium"
              >
                <Link href="/contact">
                  Contact Us With Questions
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
}

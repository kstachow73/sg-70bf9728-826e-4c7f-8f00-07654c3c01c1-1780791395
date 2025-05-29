
import Head from "next/head";
import Layout from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import Link from "next/link";
import { Heart, Shield, Users, FileText, CheckCircle, ArrowRight, Calendar, Phone, Star } from "lucide-react";
import { ServiceData } from "@/types/schema";
import SchemaMarkup from "@/components/seo/SchemaMarkup";

export default function TransgenderCarePage() {
  const serviceSchema: ServiceData = {
    "@type": "Service",
    name: "LGBTQ+ Affirming Therapy & Transgender Care",
    provider: {
      "@type": "Person",
      name: "Kevin B. Stachowiak"
    },
    description: "Specialized LGBTQ+ affirming therapy and transgender care services in Grand Blanc, Michigan. Providing a safe, supportive environment for gender identity exploration, transition support, and mental health care.",
    audience: "LGBTQ+ individuals, transgender and non-binary people",
    serviceType: "Mental Health Therapy",
    areaServed: "Grand Blanc, Michigan and surrounding areas"
  };

  const services = [
    {
      icon: <Heart className="h-8 w-8 text-sage-600" />,
      title: "Gender Identity Exploration",
      description: "Safe space to explore and understand your gender identity at your own pace, without pressure or judgment."
    },
    {
      icon: <Shield className="h-8 w-8 text-sage-600" />,
      title: "Transition Support",
      description: "Comprehensive support throughout your transition journey, including social, medical, and legal aspects."
    },
    {
      icon: <FileText className="h-8 w-8 text-sage-600" />,
      title: "Letters of Support",
      description: "Professional letters for hormone therapy, gender-affirming surgeries, and other medical interventions following WPATH guidelines."
    },
    {
      icon: <Users className="h-8 w-8 text-sage-600" />,
      title: "Family & Relationship Support",
      description: "Guidance for families, partners, and loved ones navigating gender transition together."
    }
  ];

  const supportAreas = [
    "Gender dysphoria and distress",
    "Coming out and disclosure decisions",
    "Family and relationship dynamics",
    "Workplace transition planning",
    "Legal name and document changes",
    "Medical transition decisions",
    "Social transition support",
    "Minority stress and discrimination",
    "Intersectionality and multiple identities",
    "Self-acceptance and confidence building"
  ];

  const affirmingPrinciples = [
    {
      title: "Your Identity is Valid",
      description: "I affirm and respect your gender identity, pronouns, and chosen name from our very first session."
    },
    {
      title: "Self-Determination",
      description: "You are the expert on your own experience. I support your decisions about your gender journey."
    },
    {
      title: "Informed Consent Model",
      description: "I follow an informed consent approach, providing information while respecting your autonomy."
    },
    {
      title: "Culturally Responsive Care",
      description: "I understand the intersection of gender identity with race, culture, religion, and other identities."
    }
  ];

  return (
    <Layout>
      <Head>
        <title>Gender-Affirming Care & LGBTQ+ Therapy | A Healthier You Counseling Center</title>
        <meta 
          name="description" 
          content="Specialized gender-affirming therapy and LGBTQ+ mental health services in Grand Blanc, MI. Kevin B. Stachowiak, LMSW provides supportive care for gender identity exploration, transition support, and letters for gender-affirming medical care."
        />
        <meta 
          name="keywords" 
          content="gender affirming therapy Grand Blanc MI, transgender therapist Michigan, LGBTQ+ counseling, gender dysphoria treatment, transition support, hormone therapy letters, gender identity counseling, affirming therapist near me"
        />
      </Head>

      <SchemaMarkup type="Service" data={serviceSchema} />

      <main className="pt-32">
        {/* Hero Section */}
        <section className="bg-gradient-to-br from-sage-50 to-white py-20">
          <div className="container mx-auto px-4 md:px-6 lg:px-8 max-w-6xl">
            <div className="text-center mb-12">
              <div className="inline-flex items-center bg-sage-100 text-sage-800 px-4 py-2 rounded-full text-sm font-medium mb-6">
                <Star className="h-4 w-4 mr-2" />
                LGBTQ+ Affirming & Transgender Specialist
              </div>
              <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
                Gender-Affirming Care
              </h1>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
                Compassionate, affirming therapy for LGBTQ+ individuals and transgender clients. 
                I provide a safe space for gender exploration, transition support, and mental health care 
                that honors your authentic self.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button 
                asChild 
                size="lg" 
                className="bg-sage-600 hover:bg-sage-700 text-white h-14 px-8"
              >
                <Link href="https://ahealthieryoucounselingcenter.clientsecure.me" target="_blank">
                  <Calendar className="h-5 w-5 mr-2" />
                  Schedule Consultation
                </Link>
              </Button>
              <Button 
                asChild 
                variant="outline" 
                size="lg" 
                className="border-sage-300 text-sage-700 hover:bg-sage-50 h-14 px-8"
              >
                <Link href="tel:8662272708">
                  <Phone className="h-5 w-5 mr-2" />
                  Call (866) 227-2708
                </Link>
              </Button>
            </div>
          </div>
        </section>

        {/* Affirming Approach */}
        <section className="py-20 bg-white">
          <div className="container mx-auto px-4 md:px-6 lg:px-8 max-w-6xl">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
                My Affirming Approach
              </h2>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                I believe that every person deserves to live authentically and be treated with dignity and respect. 
                My practice is built on affirming principles that center your experience and autonomy.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {affirmingPrinciples.map((principle, index) => (
                <Card key={index} className="border-sage-200 hover:shadow-md transition-shadow">
                  <CardContent className="p-8">
                    <h3 className="text-xl font-bold text-gray-900 mb-4">{principle.title}</h3>
                    <p className="text-gray-600 leading-relaxed">{principle.description}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Services Offered */}
        <section className="py-20 bg-sage-50">
          <div className="container mx-auto px-4 md:px-6 lg:px-8 max-w-6xl">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
                Gender-Affirming Services
              </h2>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                Comprehensive support for every stage of your gender journey, from exploration to transition and beyond.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {services.map((service, index) => (
                <Card key={index} className="border-sage-200 bg-white hover:shadow-lg transition-shadow">
                  <CardContent className="p-8">
                    <div className="bg-sage-100 p-3 rounded-lg w-fit mb-6">
                      {service.icon}
                    </div>
                    <h3 className="text-xl font-bold text-gray-900 mb-4">{service.title}</h3>
                    <p className="text-gray-600 leading-relaxed">{service.description}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Areas of Support */}
        <section className="py-20 bg-white">
          <div className="container mx-auto px-4 md:px-6 lg:px-8 max-w-6xl">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
                Areas of Support
              </h2>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                I provide specialized support for the unique challenges and experiences faced by LGBTQ+ individuals.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {supportAreas.map((area, index) => (
                <div key={index} className="flex items-center space-x-3 bg-sage-50 p-4 rounded-lg">
                  <CheckCircle className="h-5 w-5 text-sage-600 flex-shrink-0" />
                  <span className="text-gray-700 font-medium">{area}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Letters and Documentation */}
        <section className="py-20 bg-sage-50">
          <div className="container mx-auto px-4 md:px-6 lg:px-8 max-w-6xl">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div>
                <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
                  Letters for Gender-Affirming Care
                </h2>
                <p className="text-lg text-gray-600 mb-6 leading-relaxed">
                  I provide professional letters of support for gender-affirming medical interventions, 
                  following the World Professional Association for Transgender Health (WPATH) Standards of Care.
                </p>
                <div className="space-y-4 mb-8">
                  <div className="flex items-start space-x-3">
                    <CheckCircle className="h-5 w-5 text-sage-600 mt-1 flex-shrink-0" />
                    <span className="text-gray-700">Hormone replacement therapy (HRT) letters</span>
                  </div>
                  <div className="flex items-start space-x-3">
                    <CheckCircle className="h-5 w-5 text-sage-600 mt-1 flex-shrink-0" />
                    <span className="text-gray-700">Gender-affirming surgery letters</span>
                  </div>
                  <div className="flex items-start space-x-3">
                    <CheckCircle className="h-5 w-5 text-sage-600 mt-1 flex-shrink-0" />
                    <span className="text-gray-700">Legal name and gender marker change support</span>
                  </div>
                  <div className="flex items-start space-x-3">
                    <CheckCircle className="h-5 w-5 text-sage-600 mt-1 flex-shrink-0" />
                    <span className="text-gray-700">Insurance advocacy and documentation</span>
                  </div>
                </div>
                <Button asChild variant="outline" className="border-sage-300 text-sage-700 hover:bg-sage-50">
                  <Link href="/new-clients">
                    Learn About the Process
                    <ArrowRight className="h-4 w-4 ml-2" />
                  </Link>
                </Button>
              </div>
              <div className="bg-white p-8 rounded-xl border border-sage-200 shadow-sm">
                <h3 className="text-2xl font-bold text-gray-900 mb-6">WPATH Standards</h3>
                <p className="text-gray-600 mb-6 leading-relaxed">
                  I follow the internationally recognized WPATH Standards of Care, ensuring that 
                  all letters and recommendations meet professional guidelines and are accepted 
                  by medical providers and insurance companies.
                </p>
                <div className="bg-sage-50 p-6 rounded-lg">
                  <h4 className="font-semibold text-gray-900 mb-3">Typical Timeline:</h4>
                  <ul className="space-y-2 text-gray-600">
                    <li>• Initial consultation and assessment</li>
                    <li>• Ongoing therapy sessions (as needed)</li>
                    <li>• Letter preparation and review</li>
                    <li>• Follow-up support throughout process</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Safety and Confidentiality */}
        <section className="py-20 bg-white">
          <div className="container mx-auto px-4 md:px-6 lg:px-8 max-w-6xl">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
                Your Safety & Privacy
              </h2>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                I understand the importance of safety and confidentiality for LGBTQ+ clients. 
                Your privacy and well-being are my top priorities.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <Card className="border-sage-200 text-center">
                <CardContent className="p-8">
                  <Shield className="h-12 w-12 text-sage-600 mx-auto mb-6" />
                  <h3 className="text-xl font-bold text-gray-900 mb-4">Confidential Care</h3>
                  <p className="text-gray-600">
                    All sessions are completely confidential. I will never disclose your identity 
                    or personal information without your explicit consent.
                  </p>
                </CardContent>
              </Card>

              <Card className="border-sage-200 text-center">
                <CardContent className="p-8">
                  <Heart className="h-12 w-12 text-sage-600 mx-auto mb-6" />
                  <h3 className="text-xl font-bold text-gray-900 mb-4">Affirming Environment</h3>
                  <p className="text-gray-600">
                    My office is a safe space where you can be your authentic self without 
                    fear of judgment or discrimination.
                  </p>
                </CardContent>
              </Card>

              <Card className="border-sage-200 text-center">
                <CardContent className="p-8">
                  <Users className="h-12 w-12 text-sage-600 mx-auto mb-6" />
                  <h3 className="text-xl font-bold text-gray-900 mb-4">Chosen Family Support</h3>
                  <p className="text-gray-600">
                    I understand the importance of chosen family and can include supportive 
                    people in your care with your permission.
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* Getting Started */}
        <section className="py-20 bg-sage-50">
          <div className="container mx-auto px-4 md:px-6 lg:px-8 max-w-6xl">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
                Getting Started
              </h2>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                Taking the first step can feel overwhelming. I'm here to make the process as comfortable as possible.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <Card className="border-sage-200">
                <CardContent className="p-8 text-center">
                  <div className="bg-sage-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6">
                    <span className="text-2xl font-bold text-sage-600">1</span>
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-4">Initial Contact</h3>
                  <p className="text-gray-600">
                    Reach out via phone, email, or online scheduling. I'll respect your preferred name and pronouns from the start.
                  </p>
                </CardContent>
              </Card>

              <Card className="border-sage-200">
                <CardContent className="p-8 text-center">
                  <div className="bg-sage-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6">
                    <span className="text-2xl font-bold text-sage-600">2</span>
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-4">First Session</h3>
                  <p className="text-gray-600">
                    We'll discuss your goals, concerns, and what you hope to achieve. You set the pace and direction.
                  </p>
                </CardContent>
              </Card>

              <Card className="border-sage-200">
                <CardContent className="p-8 text-center">
                  <div className="bg-sage-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6">
                    <span className="text-2xl font-bold text-sage-600">3</span>
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-4">Ongoing Support</h3>
                  <p className="text-gray-600">
                    Regular sessions tailored to your needs, whether for exploration, transition support, or ongoing mental health care.
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20 bg-sage-600">
          <div className="container mx-auto px-4 md:px-6 lg:px-8 max-w-4xl text-center">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
              You Deserve Affirming Care
            </h2>
            <p className="text-xl text-sage-100 mb-8 max-w-2xl mx-auto">
              Your gender identity is valid, and you deserve support from a therapist who understands 
              and affirms your experience. Let's work together on your journey.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button 
                asChild 
                size="lg" 
                variant="secondary"
                className="bg-white text-sage-600 hover:bg-sage-50 h-14 px-8"
              >
                <Link href="https://ahealthieryoucounselingcenter.clientsecure.me" target="_blank">
                  <Calendar className="h-5 w-5 mr-2" />
                  Schedule Consultation
                </Link>
              </Button>
              <Button 
                asChild 
                size="lg" 
                variant="outline"
                className="border-white text-white hover:bg-white hover:text-sage-600 h-14 px-8"
              >
                <Link href="/contact">
                  Contact Me Directly
                  <ArrowRight className="h-5 w-5 ml-2" />
                </Link>
              </Button>
            </div>
          </div>
        </section>
      </main>
    </Layout>
  );
}

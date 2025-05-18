
import Layout from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import SchemaMarkup from "@/components/seo/SchemaMarkup";
import MetaTags from "@/components/seo/MetaTags";
import AppointmentWidget from "@/components/scheduling/AppointmentWidget";
import Link from "next/link";
import { CheckCircle, Clock, FileText, Heart, ShieldCheck, Users } from "lucide-react";
import ClientOnly from "@/components/ClientOnly";
import Image from "next/image";

export default function TransgenderCarePage() {
  // Data for schema markup
  const serviceData = {
    name: "Gender-Affirming Mental Health Evaluations & Support Letters",
    description: "Professional mental health evaluations and support letters for transgender individuals seeking gender-affirming surgery in Michigan.",
    provider: {
      "@type": "Organization",
      name: "A Healthier You Counseling Center",
      url: "https://ahycc.com"
    },
    serviceType: "Mental Health Evaluation",
    areaServed: "Michigan" // Changed to string as per SchemaData expectation for Service
  };

  return (
    <Layout>
      <MetaTags 
        title="Gender-Affirming Mental Health Evaluations & Support Letters | A Healthier You"
        description="Compassionate, affirming mental health evaluations and support letters for transgender individuals seeking gender-affirming surgery in Michigan."
        keywords="transgender mental health evaluation, gender-affirming surgery letter, WPATH standards, transgender care Michigan, gender dysphoria assessment, gender-affirming care, trans healthcare Michigan"
      />
      <SchemaMarkup type="Service" data={serviceData} />
      
      {/* Hero Section */}
      <section className="py-16 md:py-24 bg-gradient-to-b from-amber-50 to-white">
        <div className="container mx-auto px-4 md:px-6 lg:px-8 max-w-[2000px]">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="inline-block bg-amber-100 text-amber-800 px-4 py-1 rounded-full text-sm font-medium mb-6">
                Gender-Affirming Care
              </div>
              <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
                Mental Health Evaluations for Gender-Affirming Surgery
              </h1>
              <p className="text-xl text-gray-700 mb-8">
                Compassionate, affirming evaluations and support letters for transgender individuals seeking gender-affirming procedures, following WPATH Standards of Care.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Button asChild className="bg-amber-600 hover:bg-amber-700 text-white h-12 px-6">
                  <Link href="#appointment">Schedule a Consultation</Link>
                </Button>
                <Button variant="outline" className="border-amber-300 text-amber-700 hover:bg-amber-50 h-12 px-6">
                  <Link href="#faq">
                    Learn More
                  </Link>
                </Button>
              </div>
              
              <div className="mt-8 flex flex-col sm:flex-row items-start sm:items-center gap-4">
                <div className="flex items-center gap-2">
                  <ShieldCheck className="h-5 w-5 text-amber-600" />
                  <span className="text-sm text-gray-700">WPATH-informed approach</span>
                </div>
                <div className="flex items-center gap-2">
                  <Heart className="h-5 w-5 text-amber-600" />
                  <span className="text-sm text-gray-700">LGBTQ+ affirming practice</span>
                </div>
                <div className="flex items-center gap-2">
                  <Users className="h-5 w-5 text-amber-600" />
                  <span className="text-sm text-gray-700">Experienced provider</span>
                </div>
              </div>
            </div>
            
            <div className="relative h-[400px] rounded-xl overflow-hidden shadow-lg">
              <ClientOnly>
                <Image 
                  src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80"
                  alt="Supportive therapy environment"
                  fill
                  className="object-cover"
                />
              </ClientOnly>
            </div>
          </div>
        </div>
      </section>
      
      {/* Services Overview */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4 md:px-6 lg:px-8 max-w-[2000px]">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Comprehensive Gender-Affirming Services
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Supporting your gender journey with professional mental health services tailored to your needs.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <Card className="border-amber-200">
              <CardContent className="pt-6">
                <div className="bg-amber-100 p-3 rounded-full w-fit mb-4">
                  <FileText className="h-6 w-6 text-amber-600" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">
                  Surgery Support Letters
                </h3>
                <p className="text-gray-600">
                  Professional letters of support for top surgery, bottom surgery, and other gender-affirming procedures, following WPATH Standards of Care.
                </p>
                <ul className="mt-4 space-y-2">
                  <li className="flex items-start gap-2">
                    <CheckCircle className="h-5 w-5 text-amber-600 mt-0.5 flex-shrink-0" />
                    <span className="text-gray-700">Comprehensive evaluation</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="h-5 w-5 text-amber-600 mt-0.5 flex-shrink-0" />
                    <span className="text-gray-700">Detailed documentation</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="h-5 w-5 text-amber-600 mt-0.5 flex-shrink-0" />
                    <span className="text-gray-700">Surgeon coordination</span>
                  </li>
                </ul>
              </CardContent>
            </Card>
            
            <Card className="border-amber-200">
              <CardContent className="pt-6">
                <div className="bg-amber-100 p-3 rounded-full w-fit mb-4">
                  <Clock className="h-6 w-6 text-amber-600" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">
                  Timely Evaluation Process
                </h3>
                <p className="text-gray-600">
                  Efficient, respectful evaluations that honor your timeline while meeting clinical requirements for surgery approval.
                </p>
                <ul className="mt-4 space-y-2">
                  <li className="flex items-start gap-2">
                    <CheckCircle className="h-5 w-5 text-amber-600 mt-0.5 flex-shrink-0" />
                    <span className="text-gray-700">Initial consultation</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="h-5 w-5 text-amber-600 mt-0.5 flex-shrink-0" />
                    <span className="text-gray-700">Assessment sessions</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="h-5 w-5 text-amber-600 mt-0.5 flex-shrink-0" />
                    <span className="text-gray-700">Letter preparation</span>
                  </li>
                </ul>
              </CardContent>
            </Card>
            
            <Card className="border-amber-200">
              <CardContent className="pt-6">
                <div className="bg-amber-100 p-3 rounded-full w-fit mb-4">
                  <Heart className="h-6 w-6 text-amber-600" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">
                  Ongoing Support
                </h3>
                <p className="text-gray-600">
                  Continued therapeutic support throughout your gender journey, including pre and post-surgery counseling.
                </p>
                <ul className="mt-4 space-y-2">
                  <li className="flex items-start gap-2">
                    <CheckCircle className="h-5 w-5 text-amber-600 mt-0.5 flex-shrink-0" />
                    <span className="text-gray-700">Pre-surgery preparation</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="h-5 w-5 text-amber-600 mt-0.5 flex-shrink-0" />
                    <span className="text-gray-700">Post-surgery adjustment</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="h-5 w-5 text-amber-600 mt-0.5 flex-shrink-0" />
                    <span className="text-gray-700">Ongoing therapy options</span>
                  </li>
                </ul>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>
      
      {/* Process Section */}
      <section className="py-16 bg-amber-50">
        <div className="container mx-auto px-4 md:px-6 lg:px-8 max-w-[2000px]">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              The Evaluation Process
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              A clear, supportive path to obtaining your surgery support letter.
            </p>
          </div>
          
          <div className="max-w-4xl mx-auto">
            <div className="relative">
              {/* Timeline line */}
              <div className="absolute left-4 md:left-1/2 h-full w-0.5 bg-amber-200 transform -translate-x-1/2"></div>
              
              {/* Timeline items */}
              <div className="space-y-12">
                {/* Step 1 */}
                <div className="relative flex flex-col md:flex-row items-center md:justify-between">
                  <div className="flex-1 md:pr-8 md:text-right order-2 md:order-1 mt-4 md:mt-0">
                    <h3 className="text-xl font-bold text-gray-900 mb-2">Initial Consultation</h3>
                    <p className="text-gray-600">
                      Meet to discuss your goals, timeline, and the evaluation process. We'll review what documentation your surgeon requires.
                    </p>
                  </div>
                  <div className="z-10 flex items-center justify-center w-8 h-8 bg-amber-600 rounded-full order-1 md:order-2">
                    <span className="text-white font-bold">1</span>
                  </div>
                  <div className="flex-1 md:pl-8 order-3 mt-4 md:mt-0">
                    <div className="bg-white p-4 rounded-lg shadow-sm border border-amber-100">
                      <p className="text-sm text-gray-500">
                        Bring any relevant medical records or previous mental health documentation if available.
                      </p>
                    </div>
                  </div>
                </div>
                
                {/* Step 2 */}
                <div className="relative flex flex-col md:flex-row items-center md:justify-between">
                  <div className="flex-1 md:pr-8 md:text-right order-2 md:order-1 mt-4 md:mt-0">
                    <div className="bg-white p-4 rounded-lg shadow-sm border border-amber-100">
                      <p className="text-sm text-gray-500">
                        These sessions focus on your gender history, transition journey, support systems, and readiness for surgery.
                      </p>
                    </div>
                  </div>
                  <div className="z-10 flex items-center justify-center w-8 h-8 bg-amber-600 rounded-full order-1 md:order-2">
                    <span className="text-white font-bold">2</span>
                  </div>
                  <div className="flex-1 md:pl-8 order-3 mt-4 md:mt-0">
                    <h3 className="text-xl font-bold text-gray-900 mb-2">Assessment Sessions</h3>
                    <p className="text-gray-600">
                      Complete 1-3 evaluation sessions based on your specific needs and the requirements for your desired procedure.
                    </p>
                  </div>
                </div>
                
                {/* Step 3 */}
                <div className="relative flex flex-col md:flex-row items-center md:justify-between">
                  <div className="flex-1 md:pr-8 md:text-right order-2 md:order-1 mt-4 md:mt-0">
                    <h3 className="text-xl font-bold text-gray-900 mb-2">Letter Preparation</h3>
                    <p className="text-gray-600">
                      Following the assessment, your support letter will be prepared according to WPATH guidelines and your surgeon's requirements.
                    </p>
                  </div>
                  <div className="z-10 flex items-center justify-center w-8 h-8 bg-amber-600 rounded-full order-1 md:order-2">
                    <span className="text-white font-bold">3</span>
                  </div>
                  <div className="flex-1 md:pl-8 order-3 mt-4 md:mt-0">
                    <div className="bg-white p-4 rounded-lg shadow-sm border border-amber-100">
                      <p className="text-sm text-gray-500">
                        Letters typically include confirmation of gender dysphoria diagnosis, mental health stability, and informed consent.
                      </p>
                    </div>
                  </div>
                </div>
                
                {/* Step 4 */}
                <div className="relative flex flex-col md:flex-row items-center md:justify-between">
                  <div className="flex-1 md:pr-8 md:text-right order-2 md:order-1 mt-4 md:mt-0">
                    <div className="bg-white p-4 rounded-lg shadow-sm border border-amber-100">
                      <p className="text-sm text-gray-500">
                        The letter will be sent directly to your surgeon and a copy provided to you for your records.
                      </p>
                    </div>
                  </div>
                  <div className="z-10 flex items-center justify-center w-8 h-8 bg-amber-600 rounded-full order-1 md:order-2">
                    <span className="text-white font-bold">4</span>
                  </div>
                  <div className="flex-1 md:pl-8 order-3 mt-4 md:mt-0">
                    <h3 className="text-xl font-bold text-gray-900 mb-2">Letter Delivery</h3>
                    <p className="text-gray-600">
                      Your completed letter will be provided to you and sent to your surgeon or other healthcare providers as needed.
                    </p>
                  </div>
                </div>
                
                {/* Step 5 */}
                <div className="relative flex flex-col md:flex-row items-center md:justify-between">
                  <div className="flex-1 md:pr-8 md:text-right order-2 md:order-1 mt-4 md:mt-0">
                    <h3 className="text-xl font-bold text-gray-900 mb-2">Follow-Up Support</h3>
                    <p className="text-gray-600">
                      Optional ongoing therapy to support you before and after your surgery for optimal mental health outcomes.
                    </p>
                  </div>
                  <div className="z-10 flex items-center justify-center w-8 h-8 bg-amber-600 rounded-full order-1 md:order-2">
                    <span className="text-white font-bold">5</span>
                  </div>
                  <div className="flex-1 md:pl-8 order-3 mt-4 md:mt-0">
                    <div className="bg-white p-4 rounded-lg shadow-sm border border-amber-100">
                      <p className="text-sm text-gray-500">
                        Continued support can help with pre-surgery anxiety and post-surgery adjustment.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      
      {/* WPATH Standards Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4 md:px-6 lg:px-8 max-w-[2000px]">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="inline-block bg-amber-100 text-amber-800 px-4 py-1 rounded-full text-sm font-medium mb-6">
                Professional Standards
              </div>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
                WPATH Standards of Care
              </h2>
              <p className="text-lg text-gray-600 mb-6">
                Our evaluation process follows the World Professional Association for Transgender Health (WPATH) Standards of Care, which are internationally recognized guidelines for the health of transgender and gender diverse people.
              </p>
              <p className="text-lg text-gray-600 mb-6">
                These standards ensure that you receive ethical, evidence-based care that respects your autonomy while providing the documentation needed for surgery approval.
              </p>
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <CheckCircle className="h-6 w-6 text-amber-600 mt-0.5 flex-shrink-0" />
                  <div>
                    <h3 className="font-semibold text-gray-900">Informed Consent</h3>
                    <p className="text-gray-600">Ensuring you understand all aspects of your gender-affirming care</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle className="h-6 w-6 text-amber-600 mt-0.5 flex-shrink-0" />
                  <div>
                    <h3 className="font-semibold text-gray-900">Individualized Approach</h3>
                    <p className="text-gray-600">Recognizing that each person's gender journey is unique</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle className="h-6 w-6 text-amber-600 mt-0.5 flex-shrink-0" />
                  <div>
                    <h3 className="font-semibold text-gray-900">Harm Reduction</h3>
                    <p className="text-gray-600">Prioritizing your wellbeing throughout the evaluation process</p>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="relative h-[400px] rounded-xl overflow-hidden shadow-lg">
              <ClientOnly>
                <Image 
                  src="https://images.unsplash.com/photo-1582213782179-e0d53f98f2ca?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80"
                  alt="Professional mental health support"
                  fill
                  className="object-cover"
                />
              </ClientOnly>
            </div>
          </div>
        </div>
      </section>
      
      {/* Letter Requirements Tabs */}
      <section className="py-16 bg-amber-50" id="requirements">
        <div className="container mx-auto px-4 md:px-6 lg:px-8 max-w-[2000px]">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Surgery Letter Requirements
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Different procedures have different evaluation requirements. Learn what to expect for your specific needs.
            </p>
          </div>
          
          <div className="max-w-4xl mx-auto">
            <ClientOnly>
              <Tabs defaultValue="top" className="w-full">
                <TabsList className="grid w-full grid-cols-3 mb-8">
                  <TabsTrigger value="top">Top Surgery</TabsTrigger>
                  <TabsTrigger value="bottom">Bottom Surgery</TabsTrigger>
                  <TabsTrigger value="other">Other Procedures</TabsTrigger>
                </TabsList>
                
                <TabsContent value="top" className="bg-white p-6 rounded-lg shadow-sm border border-amber-100">
                  <h3 className="text-xl font-bold text-gray-900 mb-4">Top Surgery Letter Requirements</h3>
                  <p className="text-gray-600 mb-6">
                    For chest/breast surgeries (mastectomy, breast augmentation), most surgeons require:
                  </p>
                  <ul className="space-y-3">
                    <li className="flex items-start gap-3">
                      <CheckCircle className="h-5 w-5 text-amber-600 mt-0.5 flex-shrink-0" />
                      <span className="text-gray-700">One letter from a qualified mental health professional</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <CheckCircle className="h-5 w-5 text-amber-600 mt-0.5 flex-shrink-0" />
                      <span className="text-gray-700">Confirmation of persistent gender dysphoria</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <CheckCircle className="h-5 w-5 text-amber-600 mt-0.5 flex-shrink-0" />
                      <span className="text-gray-700">Capacity to consent to treatment</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <CheckCircle className="h-5 w-5 text-amber-600 mt-0.5 flex-shrink-0" />
                      <span className="text-gray-700">Assessment of mental health stability</span>
                    </li>
                  </ul>
                  <p className="mt-6 text-gray-600">
                    The evaluation process typically requires 1-2 sessions to complete.
                  </p>
                </TabsContent>
                
                <TabsContent value="bottom" className="bg-white p-6 rounded-lg shadow-sm border border-amber-100">
                  <h3 className="text-xl font-bold text-gray-900 mb-4">Bottom Surgery Letter Requirements</h3>
                  <p className="text-gray-600 mb-6">
                    For genital surgeries (vaginoplasty, phalloplasty, metoidioplasty), most surgeons require:
                  </p>
                  <ul className="space-y-3">
                    <li className="flex items-start gap-3">
                      <CheckCircle className="h-5 w-5 text-amber-600 mt-0.5 flex-shrink-0" />
                      <span className="text-gray-700">Two letters from qualified mental health professionals</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <CheckCircle className="h-5 w-5 text-amber-600 mt-0.5 flex-shrink-0" />
                      <span className="text-gray-700">12+ months of living in congruence with gender identity</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <CheckCircle className="h-5 w-5 text-amber-600 mt-0.5 flex-shrink-0" />
                      <span className="text-gray-700">12+ months of hormone therapy (if appropriate)</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <CheckCircle className="h-5 w-5 text-amber-600 mt-0.5 flex-shrink-0" />
                      <span className="text-gray-700">Well-controlled mental health conditions</span>
                    </li>
                  </ul>
                  <p className="mt-6 text-gray-600">
                    I can provide one of the required letters and can coordinate with another provider for the second letter if needed.
                  </p>
                </TabsContent>
                
                <TabsContent value="other" className="bg-white p-6 rounded-lg shadow-sm border border-amber-100">
                  <h3 className="text-xl font-bold text-gray-900 mb-4">Other Gender-Affirming Procedures</h3>
                  <p className="text-gray-600 mb-6">
                    For facial feminization/masculinization surgery, tracheal shave, voice surgery, and other procedures:
                  </p>
                  <ul className="space-y-3">
                    <li className="flex items-start gap-3">
                      <CheckCircle className="h-5 w-5 text-amber-600 mt-0.5 flex-shrink-0" />
                      <span className="text-gray-700">Requirements vary by surgeon and procedure</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <CheckCircle className="h-5 w-5 text-amber-600 mt-0.5 flex-shrink-0" />
                      <span className="text-gray-700">Some surgeons require one letter</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <CheckCircle className="h-5 w-5 text-amber-600 mt-0.5 flex-shrink-0" />
                      <span className="text-gray-700">Some procedures may not require formal letters</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <CheckCircle className="h-5 w-5 text-amber-600 mt-0.5 flex-shrink-0" />
                      <span className="text-gray-700">Insurance coverage often requires documentation</span>
                    </li>
                  </ul>
                  <p className="mt-6 text-gray-600">
                    During your consultation, we'll discuss your specific surgeon's requirements and create a plan to meet them.
                  </p>
                </TabsContent>
              </Tabs>
            </ClientOnly>
          </div>
        </div>
      </section>
      
      {/* FAQ Section */}
      <section className="py-16 bg-white" id="faq">
        <div className="container mx-auto px-4 md:px-6 lg:px-8 max-w-[2000px]">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Frequently Asked Questions
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Answers to common questions about gender-affirming surgery evaluations and support letters.
            </p>
          </div>
          
          <div className="max-w-3xl mx-auto">
            <ClientOnly>
              <Accordion type="single" collapsible className="w-full">
                <AccordionItem value="item-1">
                  <AccordionTrigger className="text-left">How long does the evaluation process take?</AccordionTrigger>
                  <AccordionContent>
                    <p className="text-gray-600">
                      The timeline varies based on the type of surgery and your individual circumstances. For top surgery letters, the process can often be completed in 1-2 sessions over 2-3 weeks. For bottom surgery letters, which typically require more extensive evaluation, the process may take 3-4 sessions over 4-6 weeks. I strive to be efficient while still providing thorough, ethical evaluations.
                    </p>
                  </AccordionContent>
                </AccordionItem>
                
                <AccordionItem value="item-2">
                  <AccordionTrigger className="text-left">What if I don't have a surgeon yet?</AccordionTrigger>
                  <AccordionContent>
                    <p className="text-gray-600">
                      You don't need to have a surgeon selected before starting the evaluation process. I can provide a general letter that meets WPATH standards, which can later be updated with specific surgeon information when you choose one. I can also provide referrals to transgender-affirming surgeons in Michigan and surrounding areas if needed.
                    </p>
                  </AccordionContent>
                </AccordionItem>
                
                <AccordionItem value="item-3">
                  <AccordionTrigger className="text-left">Is hormone therapy required before surgery?</AccordionTrigger>
                  <AccordionContent>
                    <p className="text-gray-600">
                      This depends on the type of surgery. For top surgery, hormone therapy is generally not required, though some surgeons or insurance companies may have their own requirements. For bottom surgeries, WPATH guidelines recommend 12 months of hormone therapy (if medically appropriate for the individual) prior to surgery. There are exceptions to this guideline based on individual circumstances, which we can discuss during your evaluation.
                    </p>
                  </AccordionContent>
                </AccordionItem>
                
                <AccordionItem value="item-4">
                  <AccordionTrigger className="text-left">Will my insurance cover the evaluation?</AccordionTrigger>
                  <AccordionContent>
                    <p className="text-gray-600">
                      Many insurance plans cover mental health evaluations for gender-affirming care. I accept Blue Cross Blue Shield, Blue Care Network, Aetna, Cigna, United Healthcare, Medicare, Meridian, Optum, Beacon Health Options, and McLaren Health Plan. For other insurance plans, I can provide documentation for out-of-network reimbursement. We'll discuss insurance coverage during your initial consultation.
                    </p>
                  </AccordionContent>
                </AccordionItem>
                
                <AccordionItem value="item-5">
                  <AccordionTrigger className="text-left">What if I have other mental health conditions?</AccordionTrigger>
                  <AccordionContent>
                    <p className="text-gray-600">
                      Having mental health conditions does not automatically disqualify you from receiving gender-affirming surgery. The evaluation focuses on ensuring that any mental health conditions are reasonably well-managed so they won't interfere with your ability to consent to and recover from surgery. If needed, we can work on stabilizing mental health concerns as part of the process, which may extend the timeline but still lead to surgery approval.
                    </p>
                  </AccordionContent>
                </AccordionItem>
                
                <AccordionItem value="item-6">
                  <AccordionTrigger className="text-left">Do I need to be on hormones for a specific period?</AccordionTrigger>
                  <AccordionContent>
                    <p className="text-gray-600">
                      For top surgery, hormone therapy is typically not required. For bottom surgeries (genital surgeries), WPATH guidelines recommend 12 months of hormone therapy if medically appropriate for you. However, if hormone therapy is contraindicated for medical reasons or not aligned with your gender goals, exceptions can be made. Each surgeon and insurance provider may have different requirements, which we'll review during your evaluation.
                    </p>
                  </AccordionContent>
                </AccordionItem>
                
                <AccordionItem value="item-7">
                  <AccordionTrigger className="text-left">What information will be in my letter?</AccordionTrigger>
                  <AccordionContent>
                    <p className="text-gray-600">
                      Your surgery support letter will typically include: confirmation of your gender identity and any gender dysphoria diagnosis, your history of gender identity development, your understanding of the surgery and its risks/benefits, assessment of your capacity to consent, confirmation that any mental health conditions are reasonably well-managed, and a statement of support for your desired procedure. You'll have an opportunity to review the letter before it's sent to your surgeon.
                    </p>
                  </AccordionContent>
                </AccordionItem>
                
                <AccordionItem value="item-8">
                  <AccordionTrigger className="text-left">What if I need a second letter for bottom surgery?</AccordionTrigger>
                  <AccordionContent>
                    <p className="text-gray-600">
                      For bottom surgeries that require two letters, I can provide one letter and help coordinate with another qualified mental health professional for the second letter. I maintain a network of transgender-affirming providers who can provide the second evaluation. This coordination helps streamline the process while still meeting the requirements of WPATH standards and your surgeon's protocols.
                    </p>
                  </AccordionContent>
                </AccordionItem>
              </Accordion>
            </ClientOnly>
          </div>
        </div>
      </section>
      
      {/* Testimonials Section */}
      <section className="py-16 bg-amber-50">
        <div className="container mx-auto px-4 md:px-6 lg:px-8 max-w-[2000px]">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Client Experiences
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Stories from transgender individuals who have gone through the evaluation process.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <Card className="border-amber-200">
              <CardContent className="pt-6">
                <div className="flex items-center mb-4">
                  <div className="bg-amber-100 h-10 w-10 rounded-full flex items-center justify-center mr-3">
                    <span className="font-semibold text-amber-700">AJ</span>
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900">Alex J.</h3>
                    <p className="text-sm text-gray-500">Top Surgery Letter</p>
                  </div>
                </div>
                <p className="text-gray-600 italic">
                  "The evaluation process was so much less stressful than I expected. I felt respected and affirmed throughout, and my letter was ready quickly. I'm now six months post-op and couldn't be happier."
                </p>
              </CardContent>
            </Card>
            
            <Card className="border-amber-200">
              <CardContent className="pt-6">
                <div className="flex items-center mb-4">
                  <div className="bg-amber-100 h-10 w-10 rounded-full flex items-center justify-center mr-3">
                    <span className="font-semibold text-amber-700">MT</span>
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900">Morgan T.</h3>
                    <p className="text-sm text-gray-500">Bottom Surgery Letters</p>
                  </div>
                </div>
                <p className="text-gray-600 italic">
                  "Getting two letters for bottom surgery seemed overwhelming, but the coordination between providers made it seamless. I appreciated the thorough approach while still respecting my timeline."
                </p>
              </CardContent>
            </Card>
            
            <Card className="border-amber-200">
              <CardContent className="pt-6">
                <div className="flex items-center mb-4">
                  <div className="bg-amber-100 h-10 w-10 rounded-full flex items-center justify-center mr-3">
                    <span className="font-semibold text-amber-700">JR</span>
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900">Jamie R.</h3>
                    <p className="text-sm text-gray-500">Ongoing Support</p>
                  </div>
                </div>
                <p className="text-gray-600 italic">
                  "Beyond just getting my surgery letter, the ongoing therapy helped me prepare mentally for surgery and navigate recovery. Having support through the entire process made such a difference."
                </p>
              </CardContent>
            </Card>
          </div>
          
          <div className="mt-8 text-center">
            <p className="text-gray-500 text-sm">
              Testimonials are from real clients with permission. Names have been changed to protect privacy.
            </p>
          </div>
        </div>
      </section>
      
      {/* Appointment Scheduling Section */}
      <section className="py-16 bg-white" id="appointment">
        <div className="container mx-auto px-4 md:px-6 lg:px-8 max-w-[2000px]">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Begin Your Evaluation Process
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Schedule your initial consultation to discuss your needs and start your journey toward gender-affirming surgery.
            </p>
          </div>
          
          <div className="max-w-3xl mx-auto">
            <Card className="border-amber-200">
              <CardContent className="pt-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div>
                    <h3 className="text-xl font-bold text-gray-900 mb-4">Schedule Online</h3>
                    <p className="text-gray-600 mb-6">
                      Use our secure online scheduling system to book your initial consultation at a time that works for you.
                    </p>
                    <AppointmentWidget />
                  </div>
                  
                  <div className="border-t md:border-t-0 md:border-l border-amber-100 pt-6 md:pt-0 md:pl-8">
                    <h3 className="text-xl font-bold text-gray-900 mb-4">Contact Us Directly</h3>
                    <p className="text-gray-600 mb-6">
                      Prefer to speak with someone? Contact us directly to schedule your appointment.
                    </p>
                    <div className="space-y-4">
                      <div className="flex items-start gap-3">
                        <div className="bg-amber-100 p-2 rounded-full">
                          <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-amber-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                          </svg>
                        </div>
                        <div>
                          <h4 className="font-medium text-gray-900">Phone</h4>
                          <p className="text-gray-600">+1 (866) 227-2708</p>
                        </div>
                      </div>
                      
                      <div className="flex items-start gap-3">
                        <div className="bg-amber-100 p-2 rounded-full">
                          <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-amber-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                          </svg>
                        </div>
                        <div>
                          <h4 className="font-medium text-gray-900">Email</h4>
                          <p className="text-gray-600">info@ahycc.com</p>
                        </div>
                      </div>
                      
                      <div className="flex items-start gap-3">
                        <div className="bg-amber-100 p-2 rounded-full">
                          <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-amber-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                          </svg>
                        </div>
                        <div>
                          <h4 className="font-medium text-gray-900">Location</h4>
                          <p className="text-gray-600">10751 S. Saginaw Street, Suite L<br />Grand Blanc, MI 48439</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>
      
      {/* Resources Section */}
      <section className="py-16 bg-amber-50">
        <div className="container mx-auto px-4 md:px-6 lg:px-8 max-w-[2000px]">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Additional Resources
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Helpful information for transgender individuals seeking gender-affirming care.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-5xl mx-auto">
            <Card className="border-amber-200">
              <CardContent className="pt-6">
                <h3 className="text-xl font-bold text-gray-900 mb-3">Michigan Transgender Resources</h3>
                <ul className="space-y-2">
                  <li>
                    <Link href="https://www.standwithtrans.org/" target="_blank" rel="noopener noreferrer" className="text-amber-600 hover:text-amber-700 underline">
                      Stand with Trans
                    </Link>
                  </li>
                  <li>
                    <Link href="https://www.uofmhealth.org/conditions-treatments/transgender-services" target="_blank" rel="noopener noreferrer" className="text-amber-600 hover:text-amber-700 underline">
                      University of Michigan Comprehensive Gender Services
                    </Link>
                  </li>
                  <li>
                    <Link href="https://www.henryford.com/services/transgender" target="_blank" rel="noopener noreferrer" className="text-amber-600 hover:text-amber-700 underline">
                      Henry Ford Health LGBTQ+ Health Services
                    </Link>
                  </li>
                  <li>
                    <Link href="https://www.transgendermichigan.org/" target="_blank" rel="noopener noreferrer" className="text-amber-600 hover:text-amber-700 underline">
                      Transgender Michigan
                    </Link>
                  </li>
                </ul>
              </CardContent>
            </Card>
            
            <Card className="border-amber-200">
              <CardContent className="pt-6">
                <h3 className="text-xl font-bold text-gray-900 mb-3">Surgery Information</h3>
                <ul className="space-y-2">
                  <li>
                    <Link href="https://www.wpath.org/publications/soc" target="_blank" rel="noopener noreferrer" className="text-amber-600 hover:text-amber-700 underline">
                      WPATH Standards of Care
                    </Link>
                  </li>
                  <li>
                    <Link href="https://transhealthproject.org/" target="_blank" rel="noopener noreferrer" className="text-amber-600 hover:text-amber-700 underline">
                      Trans Health Project (Insurance Info)
                    </Link>
                  </li>
                  <li>
                    <Link href="https://www.topsurgery.net/" target="_blank" rel="noopener noreferrer" className="text-amber-600 hover:text-amber-700 underline">
                      Top Surgery Resource Guide
                    </Link>
                  </li>
                  <li>
                    <Link href="https://www.genderspectrum.org/" target="_blank" rel="noopener noreferrer" className="text-amber-600 hover:text-amber-700 underline">
                      Gender Spectrum
                    </Link>
                  </li>
                </ul>
              </CardContent>
            </Card>
            
            <Card className="border-amber-200">
              <CardContent className="pt-6">
                <h3 className="text-xl font-bold text-gray-900 mb-3">Support Groups</h3>
                <ul className="space-y-2">
                  <li>
                    <Link href="https://pflag.org/find-a-chapter/" target="_blank" rel="noopener noreferrer" className="text-amber-600 hover:text-amber-700 underline">
                      PFLAG Chapters
                    </Link>
                  </li>
                  <li>
                    <Link href="https://www.glaad.org/resourcelist" target="_blank" rel="noopener noreferrer" className="text-amber-600 hover:text-amber-700 underline">
                      GLAAD Resource List
                    </Link>
                  </li>
                  <li>
                    <Link href="https://www.thetrevorproject.org/" target="_blank" rel="noopener noreferrer" className="text-amber-600 hover:text-amber-700 underline">
                      The Trevor Project
                    </Link>
                  </li>
                  <li>
                    <Link href="https://www.nami.org/Your-Journey/Identity-and-Cultural-Dimensions/LGBTQI" target="_blank" rel="noopener noreferrer" className="text-amber-600 hover:text-amber-700 underline">
                      NAMI LGBTQ+ Resources
                    </Link>
                  </li>
                </ul>
              </CardContent>
            </Card>
          </div>
          
          <div className="mt-12 text-center">
            <Button asChild variant="outline" className="bg-white border-amber-300 text-amber-700 hover:bg-amber-50">
              <Link href="/resources/michigan">
                View All Michigan Resources
              </Link>
            </Button>
          </div>
        </div>
      </section>
    </Layout>
  );
}


import Layout from "@/components/layout/Layout";
import Head from "next/head";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Heart, Users, MessageCircle, CheckCircle2, ArrowRight } from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import BreadcrumbSchema from "@/components/seo/BreadcrumbSchema";
import SchemaMarkup from "@/components/seo/SchemaMarkup";

export default function CouplesTherapyPage() {
  // Breadcrumb data
  const breadcrumbItems = [
    { name: "Home", path: "/" },
    { name: "Services", path: "/services" },
    { name: "Couples Therapy", path: "/services/couples-therapy" }
  ];

  // Schema data
  const serviceData = {
    "@type": "Service",
    name: "Couples Therapy",
    provider: {
      "@type": "MedicalOrganization",
      name: "A Healthier You Counseling Center",
      address: {
        "@type": "PostalAddress",
        streetAddress: "10751 S. Saginaw Street, Suite L",
        addressLocality: "Grand Blanc",
        addressRegion: "MI",
        postalCode: "48439",
        addressCountry: "US"
      }
    },
    description: "Professional couples therapy services to improve communication, resolve conflicts, and strengthen relationships.",
    audience: "Couples experiencing relationship difficulties",
    serviceType: "Couples Counseling",
    areaServed: "Grand Blanc, Michigan and surrounding areas"
  };

  return (
    <Layout>
      <Head>
        <title>Couples Therapy | A Healthier You Counseling Center</title>
        <meta name="description" content="Strengthen your relationship with professional couples therapy at A Healthier You Counseling Center in Grand Blanc, Michigan. Improve communication, resolve conflicts, and rebuild connection." />
        <meta property="og:title" content="Couples Therapy | A Healthier You Counseling Center" />
        <meta property="og:description" content="Strengthen your relationship with professional couples therapy at A Healthier You Counseling Center in Grand Blanc, Michigan. Improve communication, resolve conflicts, and rebuild connection." />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://ahycc.com/services/couples-therapy" />
        <meta property="og:image" content="https://images.unsplash.com/photo-1516585427167-9f4af9627e6c?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80" />
      </Head>
      
      <BreadcrumbSchema items={breadcrumbItems} />
      <SchemaMarkup type="Service" data={serviceData} />
      
      <div className="container mx-auto px-4 py-12">
        <div className="max-w-4xl mx-auto mb-12">
          <div className="grid md:grid-cols-2 gap-8 items-center">
            <div>
              <h1 className="text-3xl md:text-4xl font-bold mb-4">Couples Therapy</h1>
              <p className="text-lg text-gray-600 mb-6">
                Strengthen your relationship with professional guidance to improve communication, 
                resolve conflicts, and rebuild connection.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Button asChild size="lg">
                  <Link href="/appointment">
                    Schedule Consultation
                  </Link>
                </Button>
                <Button variant="outline" size="lg" asChild>
                  <Link href="/contact">
                    Ask a Question
                  </Link>
                </Button>
              </div>
            </div>
            <div className="relative h-64 md:h-80 rounded-lg overflow-hidden">
              <Image
                src="https://images.unsplash.com/photo-1516585427167-9f4af9627e6c?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80"
                alt="Couple holding hands during therapy session"
                fill
                style={{ objectFit: "cover" }}
              />
            </div>
          </div>
        </div>
        
        <div className="max-w-4xl mx-auto mb-16">
          <Tabs defaultValue="about">
            <TabsList className="grid w-full grid-cols-4">
              <TabsTrigger value="about">About</TabsTrigger>
              <TabsTrigger value="approach">Approach</TabsTrigger>
              <TabsTrigger value="benefits">Benefits</TabsTrigger>
              <TabsTrigger value="faq">FAQ</TabsTrigger>
            </TabsList>
            
            <TabsContent value="about" className="pt-6">
              <div className="space-y-6">
                <div>
                  <h2 className="text-2xl font-semibold mb-4">What is Couples Therapy?</h2>
                  <p className="mb-4">
                    Couples therapy is a form of psychotherapy that helps couples recognize and resolve conflicts, 
                    improve communication, and strengthen their relationship. Whether you're experiencing serious 
                    issues or simply want to enhance your connection, couples therapy provides a supportive 
                    environment to work through challenges together.
                  </p>
                  <p>
                    At A Healthier You Counseling Center, our approach to couples therapy is collaborative, 
                    respectful, and focused on practical solutions. We work with couples at all stages of 
                    their relationship, from those considering marriage to those navigating separation or divorce.
                  </p>
                </div>
                
                <div>
                  <h3 className="text-xl font-medium mb-3">When to Consider Couples Therapy</h3>
                  <ul className="space-y-2">
                    <li className="flex items-start">
                      <CheckCircle2 className="h-5 w-5 text-sage-500 mr-2 mt-0.5 flex-shrink-0" />
                      <span>Communication has become negative, critical, or has broken down</span>
                    </li>
                    <li className="flex items-start">
                      <CheckCircle2 className="h-5 w-5 text-sage-500 mr-2 mt-0.5 flex-shrink-0" />
                      <span>You're experiencing the same conflicts repeatedly without resolution</span>
                    </li>
                    <li className="flex items-start">
                      <CheckCircle2 className="h-5 w-5 text-sage-500 mr-2 mt-0.5 flex-shrink-0" />
                      <span>Trust has been damaged due to infidelity or other breaches</span>
                    </li>
                    <li className="flex items-start">
                      <CheckCircle2 className="h-5 w-5 text-sage-500 mr-2 mt-0.5 flex-shrink-0" />
                      <span>Intimacy or connection has diminished</span>
                    </li>
                    <li className="flex items-start">
                      <CheckCircle2 className="h-5 w-5 text-sage-500 mr-2 mt-0.5 flex-shrink-0" />
                      <span>Major life transitions are causing relationship strain</span>
                    </li>
                    <li className="flex items-start">
                      <CheckCircle2 className="h-5 w-5 text-sage-500 mr-2 mt-0.5 flex-shrink-0" />
                      <span>You want to strengthen an already good relationship</span>
                    </li>
                  </ul>
                </div>
              </div>
            </TabsContent>
            
            <TabsContent value="approach" className="pt-6">
              <div className="space-y-6">
                <h2 className="text-2xl font-semibold mb-4">Our Therapeutic Approach</h2>
                <p className="mb-6">
                  Our approach to couples therapy draws from evidence-based methods that have been shown to 
                  effectively improve relationship satisfaction and communication. We tailor our approach 
                  to meet the unique needs of each couple.
                </p>
                
                <div className="grid md:grid-cols-2 gap-6">
                  <Card>
                    <CardHeader>
                      <CardTitle className="flex items-center">
                        <MessageCircle className="h-5 w-5 mr-2 text-sage-500" />
                        Emotionally Focused Therapy (EFT)
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p>
                        EFT helps couples identify and transform negative interaction patterns into positive, 
                        secure bonds. This approach focuses on emotional responses and attachment needs that 
                        drive relationship dynamics.
                      </p>
                    </CardContent>
                  </Card>
                  
                  <Card>
                    <CardHeader>
                      <CardTitle className="flex items-center">
                        <Users className="h-5 w-5 mr-2 text-sage-500" />
                        The Gottman Method
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p>
                        Based on over 40 years of research, this approach helps couples build friendship, 
                        manage conflict constructively, and create shared meaning in their relationship.
                      </p>
                    </CardContent>
                  </Card>
                </div>
                
                <h3 className="text-xl font-medium mt-8 mb-4">What to Expect in Sessions</h3>
                <div className="space-y-4">
                  <div className="flex items-start">
                    <div className="bg-sage-100 text-sage-700 rounded-full w-6 h-6 flex items-center justify-center text-sm mr-3 mt-0.5">1</div>
                    <div>
                      <h4 className="font-medium">Assessment</h4>
                      <p className="text-gray-600">
                        Initial sessions focus on understanding your relationship history, patterns, 
                        strengths, and areas for growth. Both partners will have opportunities to share 
                        their perspectives.
                      </p>
                    </div>
                  </div>
                  
                  <div className="flex items-start">
                    <div className="bg-sage-100 text-sage-700 rounded-full w-6 h-6 flex items-center justify-center text-sm mr-3 mt-0.5">2</div>
                    <div>
                      <h4 className="font-medium">Treatment Planning</h4>
                      <p className="text-gray-600">
                        Together, we'll establish clear goals for therapy and develop a plan to address 
                        your specific concerns and strengthen your relationship.
                      </p>
                    </div>
                  </div>
                  
                  <div className="flex items-start">
                    <div className="bg-sage-100 text-sage-700 rounded-full w-6 h-6 flex items-center justify-center text-sm mr-3 mt-0.5">3</div>
                    <div>
                      <h4 className="font-medium">Skill Building</h4>
                      <p className="text-gray-600">
                        Learn and practice effective communication, conflict resolution, and emotional 
                        regulation skills that you can apply outside of sessions.
                      </p>
                    </div>
                  </div>
                  
                  <div className="flex items-start">
                    <div className="bg-sage-100 text-sage-700 rounded-full w-6 h-6 flex items-center justify-center text-sm mr-3 mt-0.5">4</div>
                    <div>
                      <h4 className="font-medium">Implementation & Growth</h4>
                      <p className="text-gray-600">
                        Apply new insights and skills to create lasting positive changes in your relationship, 
                        with ongoing support and adjustments as needed.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </TabsContent>
            
            <TabsContent value="benefits" className="pt-6">
              <div className="space-y-6">
                <h2 className="text-2xl font-semibold mb-4">Benefits of Couples Therapy</h2>
                <p className="mb-6">
                  Couples who engage in therapy often experience significant improvements in their relationship 
                  and individual well-being. Research shows that couples therapy can be highly effective when 
                  both partners are committed to the process.
                </p>
                
                <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
                  <Card>
                    <CardHeader className="pb-2">
                      <CardTitle className="text-lg flex items-center">
                        <Heart className="h-5 w-5 mr-2 text-sage-500" />
                        Improved Communication
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p className="text-gray-600">
                        Learn to express needs, listen effectively, and understand each other's perspectives 
                        without criticism or defensiveness.
                      </p>
                    </CardContent>
                  </Card>
                  
                  <Card>
                    <CardHeader className="pb-2">
                      <CardTitle className="text-lg flex items-center">
                        <Heart className="h-5 w-5 mr-2 text-sage-500" />
                        Conflict Resolution
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p className="text-gray-600">
                        Develop skills to address disagreements constructively and find solutions that 
                        respect both partners' needs.
                      </p>
                    </CardContent>
                  </Card>
                  
                  <Card>
                    <CardHeader className="pb-2">
                      <CardTitle className="text-lg flex items-center">
                        <Heart className="h-5 w-5 mr-2 text-sage-500" />
                        Deeper Connection
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p className="text-gray-600">
                        Rebuild emotional intimacy, trust, and the sense of partnership that may have 
                        diminished over time.
                      </p>
                    </CardContent>
                  </Card>
                  
                  <Card>
                    <CardHeader className="pb-2">
                      <CardTitle className="text-lg flex items-center">
                        <Heart className="h-5 w-5 mr-2 text-sage-500" />
                        Individual Growth
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p className="text-gray-600">
                        Gain insights about yourself and develop personal skills that benefit both your 
                        relationship and other areas of life.
                      </p>
                    </CardContent>
                  </Card>
                  
                  <Card>
                    <CardHeader className="pb-2">
                      <CardTitle className="text-lg flex items-center">
                        <Heart className="h-5 w-5 mr-2 text-sage-500" />
                        Healthier Patterns
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p className="text-gray-600">
                        Break free from destructive cycles and establish new, positive ways of relating 
                        to each other.
                      </p>
                    </CardContent>
                  </Card>
                  
                  <Card>
                    <CardHeader className="pb-2">
                      <CardTitle className="text-lg flex items-center">
                        <Heart className="h-5 w-5 mr-2 text-sage-500" />
                        Renewed Commitment
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p className="text-gray-600">
                        Rediscover reasons for choosing each other and develop a shared vision for your 
                        relationship's future.
                      </p>
                    </CardContent>
                  </Card>
                </div>
              </div>
            </TabsContent>
            
            <TabsContent value="faq" className="pt-6">
              <div className="space-y-6">
                <h2 className="text-2xl font-semibold mb-4">Frequently Asked Questions</h2>
                
                <div className="space-y-4">
                  <div className="border-b pb-4">
                    <h3 className="font-medium mb-2">How long does couples therapy typically last?</h3>
                    <p className="text-gray-600">
                      The duration varies depending on your specific needs and goals. Some couples attend 
                      for 8-12 sessions, while others benefit from longer-term therapy. We'll discuss 
                      expectations during your initial consultation and regularly review progress.
                    </p>
                  </div>
                  
                  <div className="border-b pb-4">
                    <h3 className="font-medium mb-2">What if my partner is reluctant to attend therapy?</h3>
                    <p className="text-gray-600">
                      This is common. We can discuss strategies for inviting your partner to participate. 
                      Sometimes starting with individual therapy can be helpful. We also offer resources 
                      and information that might address your partner's concerns about the process.
                    </p>
                  </div>
                  
                  <div className="border-b pb-4">
                    <h3 className="font-medium mb-2">Is couples therapy only for relationships in crisis?</h3>
                    <p className="text-gray-600">
                      Not at all. Many couples use therapy proactively to strengthen an already good 
                      relationship, prepare for major life transitions, or develop skills before problems 
                      become serious. Prevention is often more effective than intervention during crisis.
                    </p>
                  </div>
                  
                  <div className="border-b pb-4">
                    <h3 className="font-medium mb-2">Do you work with non-traditional relationships?</h3>
                    <p className="text-gray-600">
                      Yes. We provide affirming therapy for all relationship structures, including LGBTQ+ 
                      couples, polyamorous relationships, and other non-traditional arrangements. Our 
                      approach is respectful of your unique relationship structure and goals.
                    </p>
                  </div>
                  
                  <div className="border-b pb-4">
                    <h3 className="font-medium mb-2">What if we're considering separation or divorce?</h3>
                    <p className="text-gray-600">
                      Therapy can be valuable whether you're working to save your relationship or navigate 
                      a conscious uncoupling. We can help you gain clarity about your decision and communicate 
                      effectively through the process, especially when children are involved.
                    </p>
                  </div>
                  
                  <div>
                    <h3 className="font-medium mb-2">Is couples therapy covered by insurance?</h3>
                    <p className="text-gray-600">
                      Coverage varies by insurance plan. We can help you understand your benefits and provide 
                      necessary documentation. Some couples choose to use out-of-network benefits or pay 
                      directly for services. We offer a sliding scale fee structure to make therapy accessible.
                    </p>
                  </div>
                </div>
              </div>
            </TabsContent>
          </Tabs>
        </div>
        
        <div className="max-w-4xl mx-auto">
          <div className="bg-sage-50 rounded-lg p-8">
            <div className="text-center mb-6">
              <h2 className="text-2xl font-semibold">Ready to Strengthen Your Relationship?</h2>
              <p className="text-gray-600 mt-2">
                Take the first step toward a more connected, fulfilling partnership.
              </p>
            </div>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" asChild>
                <Link href="/appointment">
                  Schedule a Consultation <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
              <Button variant="outline" size="lg" asChild>
                <Link href="/contact">
                  Contact Us
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
}

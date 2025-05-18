
import Layout from "@/components/layout/Layout";
import dynamic from "next/dynamic";
import Services from "@/components/home/Services";
import About from "@/components/home/About";
import ClientJourney from "@/components/home/ClientJourney";
import FAQ from "@/components/home/FAQ";
import ResourcesPreview from "@/components/home/ResourcesPreview";
import Contact from "@/components/home/Contact";
import SchemaMarkup from "@/components/seo/SchemaMarkup";
import SiteMapGenerator from "@/components/seo/SiteMapGenerator";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { Shield, Award, CheckCircle } from "lucide-react";
import ClientOnly from "@/components/ClientOnly";

// Dynamically import components with client-side state to prevent hydration errors
const Hero = dynamic(() => import("@/components/home/Hero"), { ssr: false });
const VideoIntroduction = dynamic(() => import("@/components/home/VideoIntroduction"), { ssr: false });
const TestimonialCarousel = dynamic(() => import("@/components/testimonials/TestimonialCarousel"), { ssr: false });
const Chatbot = dynamic(() => import("@/components/chatbot/Chatbot"), { ssr: false });
const NewsletterSignup = dynamic(() => import("@/components/newsletter/NewsletterSignup"), { ssr: false });
const QuickAssessment = dynamic(() => import("@/components/assessments/QuickAssessment"), { ssr: false });
const ContentPersonalizer = dynamic(() => import("@/components/personalization/ContentPersonalizer"), { ssr: false });

export default function Home() {
  // Data for schema markup
  const businessData = {
    name: "A Healthier You Counseling Center",
    description: "Mental health therapy services in Grand Blanc, Michigan specializing in depression, anxiety, and other mental health concerns.",
    url: "https://ahycc.com", // Replace with actual domain when live
    address: {
      "@type": "PostalAddress",
      streetAddress: "10751 S. Saginaw Street, Suite L",
      addressLocality: "Grand Blanc",
      addressRegion: "MI",
      postalCode: "48439",
      addressCountry: "US"
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: "42.927563",
      longitude: "-83.628977"
    },
    telephone: "+18662272708",
    priceRange: "$$", // Example: $, $$, $$$
    openingHours: "Mo,Tu,We,Th,Fr 09:00-17:00" // Adjust as needed
  };

  // Data for sitemap
  const siteMapData = {
    domain: "https://ahycc.com", // Replace with actual domain when live
    routes: [
      "/",
      "/about",
      "/services",
      "/services/depression-anxiety",
      "/services/transgender-care",
      "/therapy-approaches",
      "/resources",
      "/resources/michigan",
      "/blog",
      "/insurance-fees",
      "/new-clients",
      "/faq",
      "/mental-health-assessments",
      "/contact",
      "/privacy-policy",
      "/terms-of-service"
    ]
  };

  return (
    <Layout>
      <SchemaMarkup type="LocalBusiness" data={businessData} />
      <SiteMapGenerator {...siteMapData} />
      
      {/* Hero Section */}
      <Hero />
      
      {/* Video Introduction */}
      <VideoIntroduction />
      
      {/* Trust Badges Section */}
      <section className="py-8 bg-white border-y border-amber-100">
        <div className="container mx-auto px-4 md:px-6 lg:px-8 max-w-[2000px]">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="flex items-center justify-center">
              <div className="flex items-center space-x-3">
                <div className="bg-amber-100 p-2 rounded-full">
                  <Shield className="h-6 w-6 text-amber-600" />
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900">HIPAA Compliant</h3>
                  <p className="text-sm text-gray-600">Your privacy is protected</p>
                </div>
              </div>
            </div>
            
            <div className="flex items-center justify-center">
              <div className="flex items-center space-x-3">
                <div className="bg-amber-100 p-2 rounded-full">
                  <Award className="h-6 w-6 text-amber-600" />
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900">Licensed Professional</h3>
                  <p className="text-sm text-gray-600">LMSW with specialized training</p>
                </div>
              </div>
            </div>
            
            <div className="flex items-center justify-center">
              <div className="flex items-center space-x-3">
                <div className="bg-amber-100 p-2 rounded-full">
                  <CheckCircle className="h-6 w-6 text-amber-600" />
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900">Insurance Accepted</h3>
                  <p className="text-sm text-gray-600">Most major plans covered</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      
      {/* Services Section */}
      <Services />
      
      {/* About the Practice Section */}
      <About />
      
      {/* Quick Assessment Section */}
      <section className="py-16 bg-amber-50">
        <div className="container mx-auto px-4 md:px-6 lg:px-8 max-w-[2000px]">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">How Are You Feeling Today?</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Take this quick assessment to check in with your mental health and see if you might benefit from additional support.
            </p>
          </div>
          
          <div className="max-w-3xl mx-auto">
            <ClientOnly>
              <QuickAssessment />
            </ClientOnly>
          </div>
        </div>
      </section>
      
      {/* Client Journey Section */}
      <ClientJourney />
      
      {/* Testimonials Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4 md:px-6 lg:px-8 max-w-[2000px]">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Client Stories</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Hear from individuals who have experienced positive change through our work together at A Healthier You Counseling Center.
            </p>
          </div>
          
          <div className="max-w-4xl mx-auto">
            <TestimonialCarousel />
          </div>
          
          <div className="mt-10 text-center">
            <p className="text-gray-500 text-sm">
              Testimonials are from real clients with permission. Names have been changed to protect privacy.
            </p>
          </div>
        </div>
      </section>
      
      {/* FAQ Section */}
      <FAQ />
      
      {/* Personalized Resources Section */}
      <section className="py-16 bg-amber-50">
        <div className="container mx-auto px-4 md:px-6 lg:px-8 max-w-[2000px]">
          <ClientOnly>
            <ContentPersonalizer 
              title="Resources Tailored For You"
              description="Content based on your interests and needs"
              maxItems={3}
            />
          </ClientOnly>
          
          <div className="mt-8 text-center">
            <Button asChild variant="outline" className="bg-white border-amber-300 text-amber-700 hover:bg-amber-50">
              <Link href="/resources">
                View All Resources
              </Link>
            </Button>
          </div>
        </div>
      </section>
      
      {/* Resources Preview Section */}
      <ResourcesPreview />
      
      {/* Newsletter Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4 md:px-6 lg:px-8 max-w-[2000px]">
          <div className="max-w-3xl mx-auto">
            <ClientOnly>
              <NewsletterSignup />
            </ClientOnly>
          </div>
        </div>
      </section>
      
      {/* Insurance Accepted Section */}
      <section className="py-12 bg-amber-50">
        <div className="container mx-auto px-4 md:px-6 lg:px-8 max-w-[2000px]">
          <div className="text-center mb-8">
            <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-2">Insurance Plans Accepted</h2>
            <p className="text-gray-600">
              We work with most major insurance providers to make therapy accessible.
            </p>
          </div>
          
          <div className="flex flex-wrap justify-center gap-4 max-w-4xl mx-auto">
            {["Blue Cross Blue Shield", "Blue Care Network", "Aetna", "Cigna", "United Healthcare", 
              "Medicare", "Meridian", "Optum", "Beacon Health Options", "McLaren Health Plan"].map((insurance, index) => (
              <Card key={index} className="border-amber-200 bg-white">
                <CardContent className="p-4 flex items-center justify-center h-16">
                  <span className="font-medium text-gray-800">{insurance}</span>
                </CardContent>
              </Card>
            ))}
          </div>
          
          <div className="text-center mt-8">
            <Button asChild variant="outline" className="bg-white border-amber-300 text-amber-700 hover:bg-amber-50 h-11 min-w-[180px]">
              <Link href="/insurance-fees">
                View Insurance & Fees Details
              </Link>
            </Button>
          </div>
        </div>
      </section>
      
      {/* Contact Section */}
      <Contact />
      
      {/* Chatbot */}
      <Chatbot />
    </Layout>
  );
}

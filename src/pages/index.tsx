
import Layout from "@/components/layout/Layout";
import dynamic from "next/dynamic";
import Services from "@/components/home/Services";
import About from "@/components/home/About";
import ClientJourney from "@/components/home/ClientJourney";
import FAQ from "@/components/home/FAQ";
import ResourcesPreview from "@/components/home/ResourcesPreview";
import Contact from "@/components/home/Contact";
import BlogPreview from "@/components/home/BlogPreview";
import SchemaMarkup from "@/components/seo/SchemaMarkup";
import SiteMapGenerator from "@/components/seo/SiteMapGenerator";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { Shield, Award, CheckCircle, Phone } from "lucide-react";
import ClientOnly from "@/components/ClientOnly";
import VideoTestimonialSection from "@/components/testimonials/VideoTestimonialSection";
import { LocalBusinessData, WebSiteData, TherapistProfileData } from "@/types/schema";
import Head from "next/head";
import ReviewSchema from "@/components/seo/ReviewSchema";
import BreadcrumbSchema from "@/components/seo/BreadcrumbSchema";

const Hero = dynamic(() => import("@/components/home/Hero"), { ssr: false });
const VideoIntroduction = dynamic(() => import("@/components/home/VideoIntroduction"), { ssr: false });
const TestimonialCarousel = dynamic(() => import("@/components/testimonials/TestimonialCarousel"), { ssr: false });
const Chatbot = dynamic(() => import("@/components/chatbot/Chatbot"), { ssr: false });
const NewsletterSignup = dynamic(() => import("@/components/newsletter/NewsletterSignup"), { ssr: false });
const QuickAssessment = dynamic(() => import("@/components/assessments/QuickAssessment"), { ssr: false });
const ContentPersonalizer = dynamic(() => import("@/components/personalization/ContentPersonalizer"), { ssr: false });
const AccessibilityMenu = dynamic(() => import("@/components/accessibility/AccessibilityMenu"), { ssr: false });

export default function Home() {
  const businessData: LocalBusinessData = {
    "@type": "LocalBusiness",
    name: "A Healthier You Counseling Center",
    description: "Mental health therapy services in Grand Blanc, Michigan specializing in depression, anxiety, and other mental health concerns.",
    url: "https://ahycc.com",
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
    priceRange: "$$",
    openingHours: "Mo,Tu,We,Th,Fr 09:00-17:00"
  };

  const websiteData: WebSiteData = {
    "@type": "WebSite",
    name: "A Healthier You Counseling Center",
    url: "https://ahycc.com",
    description: "Mental health therapy services in Grand Blanc, Michigan specializing in depression, anxiety, and other mental health concerns.",
    potentialAction: {
      "@type": "SearchAction",
      target: "https://ahycc.com/search?q={search_term_string}",
      query: "required"
    }
  };

  const therapistData: TherapistProfileData = {
    "@type": "Person",
    name: "Kevin B. Stachowiak",
    description: "Licensed Masters Social Worker specializing in depression, anxiety, and LGBTQ+ affirming care in Grand Blanc, Michigan.",
    image: "https://ahycc.com/images/kevin-stachowiak.jpg",
    jobTitle: "Licensed Masters Social Worker (LMSW)",
    worksFor: {
      "@type": "Organization",
      name: "A Healthier You Counseling Center",
      url: "https://ahycc.com"
    },
    knowsAbout: [
      "Depression Therapy",
      "Anxiety Treatment",
      "LGBTQ+ Affirming Care",
      "Mental Health Counseling"
    ],
    hasCredential: [
      "MSW - Master of Social Work",
      "LMSW - Licensed Masters Social Worker"
    ],
    url: "https://ahycc.com/about",
    telephone: "+18662272708",
    email: "help@ahycc.com"
  };

  const siteMapData = {
    domain: "https://ahycc.com",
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

  // Sample reviews for schema markup
  const reviews = [
    {
      author: "Jane D.",
      rating: 5,
      reviewBody: "Kevin has been incredibly helpful in my journey with anxiety. His approach is compassionate and practical.",
      datePublished: "2023-09-15"
    },
    {
      author: "Michael S.",
      rating: 5,
      reviewBody: "I've made tremendous progress in therapy at A Healthier You. The LGBTQ+ affirming environment made me feel safe from day one.",
      datePublished: "2023-11-22"
    }
  ];

  // Breadcrumb data
  const breadcrumbItems = [
    { name: "Home", path: "/" }
  ];

  return (
    <Layout>
      <Head>
        {/* Resource hints for performance optimization */}
        <link rel="preconnect" href="https://ahealthieryoucounselingcenter.clientsecure.me" />
        <link rel="preconnect" href="https://images.unsplash.com" />
        <link rel="preconnect" href="https://maps.google.com" />
        <link rel="dns-prefetch" href="https://ahealthieryoucounselingcenter.clientsecure.me" />
        <link rel="dns-prefetch" href="https://images.unsplash.com" />
        
        {/* Preload critical resources */}
        <link rel="preload" as="image" href="https://images.unsplash.com/photo-1573497620053-ea5300f94f21?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80" />
      </Head>
      
      <SchemaMarkup type="LocalBusiness" data={businessData} />
      <SchemaMarkup type="WebSite" data={websiteData} />
      <SchemaMarkup type="Person" data={therapistData} />
      <ReviewSchema reviews={reviews} />
      <BreadcrumbSchema items={breadcrumbItems} />
      <SiteMapGenerator {...siteMapData} />
      
      <Hero />
      <VideoIntroduction />
      
      <section className="py-10 bg-white border-y border-emerald-100">
        <div className="container mx-auto px-4 md:px-6 lg:px-8 max-w-[1400px]">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                icon: <Shield className="h-6 w-6 text-emerald-600" aria-hidden="true" />,
                title: "HIPAA Compliant",
                description: "Your privacy is protected"
              },
              {
                icon: <Award className="h-6 w-6 text-emerald-600" aria-hidden="true" />,
                title: "Licensed Professional",
                description: "LMSW with specialized training"
              },
              {
                icon: <CheckCircle className="h-6 w-6 text-emerald-600" aria-hidden="true" />,
                title: "Insurance Accepted",
                description: "Most major plans covered"
              }
            ].map((badge, index) => (
              <div key={index} className="flex items-center justify-center">
                <div className="flex items-center space-x-4">
                  <div className="bg-emerald-100 p-3 rounded-full flex items-center justify-center w-12 h-12">
                    {badge.icon}
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900 text-lg">{badge.title}</h3>
                    <p className="text-gray-600">{badge.description}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
      
      <Services />
      <About />
      <VideoTestimonialSection />
      
      <section className="py-20 bg-emerald-50">
        <div className="container mx-auto px-4 md:px-6 lg:px-8 max-w-[1400px]">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">How Are You Feeling Today?</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Take this quick assessment to check in with your mental health and see if you might benefit from additional support.
            </p>
          </div>
          
          <div className="max-w-3xl mx-auto bg-white p-8 rounded-xl shadow-sm border border-emerald-100">
            <ClientOnly>
              <QuickAssessment />
            </ClientOnly>
          </div>
        </div>
      </section>
      
      <ClientJourney />
      
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 md:px-6 lg:px-8 max-w-[1400px]">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Client Stories</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Hear from individuals who have experienced positive change through our work together at A Healthier You Counseling Center.
            </p>
          </div>
          
          <div className="max-w-4xl mx-auto bg-emerald-50/50 p-8 rounded-xl">
            <TestimonialCarousel />
          </div>
          
          <div className="mt-8 text-center">
            <p className="text-gray-500 text-sm">
              Testimonials are from real clients with permission. Names have been changed to protect privacy.
            </p>
          </div>
        </div>
      </section>
      
      <BlogPreview />
      
      <FAQ />
      
      <section className="py-20 bg-emerald-50">
        <div className="container mx-auto px-4 md:px-6 lg:px-8 max-w-[1400px]">
          <div className="text-center mb-10">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Resources Tailored For You</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Content based on your interests and needs to support your mental health journey.
            </p>
          </div>
          
          <div className="bg-white p-8 rounded-xl shadow-sm border border-emerald-100">
            <ClientOnly>
              <ContentPersonalizer 
                title=""
                description=""
                maxItems={3}
              />
            </ClientOnly>
          </div>
          
          <div className="mt-10 text-center">
            <Button 
              asChild 
              variant="outline" 
              className="bg-white border-emerald-300 text-emerald-700 hover:bg-emerald-50 h-12 px-8 text-base font-medium"
            >
              <Link href="/resources">
                View All Resources
              </Link>
            </Button>
          </div>
        </div>
      </section>
      
      <ResourcesPreview />
      
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 md:px-6 lg:px-8 max-w-[1400px]">
          <div className="max-w-3xl mx-auto bg-emerald-50/50 p-8 rounded-xl shadow-sm border border-emerald-100">
            <ClientOnly>
              <NewsletterSignup />
            </ClientOnly>
          </div>
        </div>
      </section>
      
      <section className="py-20 bg-emerald-50">
        <div className="container mx-auto px-4 md:px-6 lg:px-8 max-w-[1400px]">
          <div className="text-center mb-10">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Insurance Plans Accepted</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              We work with most major insurance providers to make therapy accessible.
            </p>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 max-w-4xl mx-auto">
            {["Blue Cross Blue Shield", "Blue Care Network", "Aetna", "Cigna", "United Healthcare", 
              "Medicare", "Meridian", "Optum", "Beacon Health Options", "McLaren Health Plan"].map((insurance, index) => (
              <Card key={index} className="border-emerald-200 bg-white h-24 flex items-center justify-center">
                <CardContent className="p-4 flex items-center justify-center h-full w-full">
                  <span className="font-medium text-gray-800 text-center">{insurance}</span>
                </CardContent>
              </Card>
            ))}
          </div>
          
          <div className="text-center mt-10">
            <Button 
              asChild 
              variant="outline" 
              className="bg-white border-emerald-300 text-emerald-700 hover:bg-emerald-50 h-12 px-8 text-base font-medium"
            >
              <Link href="/insurance-fees">
                View Insurance & Fees Details
              </Link>
            </Button>
          </div>
        </div>
      </section>
      
      <Contact />
      <Chatbot />
      
      {/* Mobile sticky CTA */}
      <div className="md:hidden fixed bottom-4 right-4 z-30">
        <Button 
          asChild 
          className="bg-emerald-600 hover:bg-emerald-700 text-white shadow-lg rounded-full h-14 w-14 flex items-center justify-center"
        >
          <a href="tel:+18662272708" aria-label="Call us">
            <Phone className="h-6 w-6" />
          </a>
        </Button>
      </div>
    </Layout>
  );
}

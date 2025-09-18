import dynamic from "next/dynamic";
import Head from "next/head";
import { memo, useMemo } from "react";
import Layout from "@/components/layout/Layout";
import { LocalBusinessData, WebSiteData, TherapistProfileData } from "@/types/schema";

// Security and optimization components
import ContentSecurityPolicy from "@/components/security/ContentSecurityPolicy";
import EnhancedAccessibility from "@/components/accessibility/EnhancedAccessibility";
import EnhancedSEO from "@/components/seo/EnhancedSEO";
import FontOptimizer from "@/components/optimization/FontOptimizer";
import CriticalCSSInliner from "@/components/optimization/CriticalCSSInliner";
import ConversionTracking from "@/components/analytics/ConversionTracking";

// Layout components - restore announcement banner for proper header positioning
import AnnouncementBanner from "@/components/layout/AnnouncementBanner";

// Advanced interaction and analytics components
import { InteractiveButton, InteractiveCard, MicroInteraction } from "@/components/animations/MicroInteractions";
import { Card, CardContent } from "@/components/ui/card";

// Performance monitoring - restore from original
const PerformanceMonitor = dynamic(() => import("@/components/performance/PerformanceMonitor"));

// Critical above-the-fold components - load immediately
import Hero from "@/components/home/Hero";
import Services from "@/components/home/Services";

// Lazy load non-critical components for better performance
const About = dynamic(() => import("@/components/home/About"), {
  loading: () => <div className="h-96 animate-pulse bg-gray-100 rounded-lg" />
});
const ClientJourney = dynamic(() => import("@/components/home/ClientJourney"));
const FAQ = dynamic(() => import("@/components/home/FAQ"));
const ResourcesPreview = dynamic(() => import("@/components/home/ResourcesPreview"));
const Contact = dynamic(() => import("@/components/home/Contact"));
const BlogPreview = dynamic(() => import("@/components/home/BlogPreview"));
const TrustBadges = dynamic(() => import("@/components/home/TrustBadges"));
const InsuranceSection = dynamic(() => import("@/components/home/InsuranceSection"));
const NewsletterSection = dynamic(() => import("@/components/home/NewsletterSection"));
const PersonalizedResourcesSection = dynamic(() => import("@/components/home/PersonalizedResourcesSection"));
const AssessmentSection = dynamic(() => import("@/components/home/AssessmentSection"));
const ClientTestimonials = dynamic(() => import("@/components/testimonials/ClientTestimonials"));
const VideoIntroduction = dynamic(() => import("@/components/home/VideoIntroduction"));
const TherapistBio = dynamic(() => import("@/components/home/TherapistBio"));
const TestimonialSection = dynamic(() => import("@/components/home/TestimonialSection"));
const WelcomeModal = dynamic(() => import("@/components/shared/WelcomeModal"));

// Advanced features - lazy loaded
const ProgressiveFormEnhancement = dynamic(() => import("@/components/forms/ProgressiveFormEnhancement"), { ssr: false });
const AdvancedConversionTracking = dynamic(() => import("@/components/analytics/ConversionTracking"), { ssr: false });

// SEO components - load with priority
const SchemaMarkup = dynamic(() => import("@/components/seo/SchemaMarkup"));
const ReviewSchema = dynamic(() => import("@/components/seo/ReviewSchema"));
const BreadcrumbSchema = dynamic(() => import("@/components/seo/BreadcrumbSchema"));
const SiteMapGenerator = dynamic(() => import("@/components/seo/SiteMapGenerator"));

// Interactive components - load when needed
const Chatbot = dynamic(() => import("@/components/chatbot/Chatbot"), { ssr: false });
const MobileCTA = dynamic(() => import("@/components/shared/MobileCTA"), { ssr: false });

// Performance monitoring and optimization
const ServiceWorkerManager = dynamic(() => import("@/components/optimization/ServiceWorkerManager"), { ssr: false });

// Enhanced sections with micro-interactions
const EnhancedHero = memo(function EnhancedHero() {
  return (
    <MicroInteraction type="scroll" effect="float" intensity="subtle">
      <Hero />
    </MicroInteraction>
  );
});

const EnhancedServices = memo(function EnhancedServices() {
  return (
    <div className="space-y-8">
      <MicroInteraction type="hover" effect="pulse" intensity="subtle">
        <Services />
      </MicroInteraction>
    </div>
  );
});

const EnhancedTestimonials = memo(function EnhancedTestimonials({ testimonials }: { testimonials: any[] }) {
  return (
    <section className="py-16 bg-gradient-to-br from-emerald-50 to-green-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <MicroInteraction type="hover" effect="glow" intensity="medium">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              What Our Clients Say
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Real stories from people who have found healing and growth through therapy
            </p>
          </div>
        </MicroInteraction>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <InteractiveCard key={testimonial.id} className="p-6 h-full">
              <div className="flex flex-col h-full">
                <div className="flex items-center mb-4">
                  <div className="flex text-yellow-400">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <MicroInteraction key={i} type="hover" effect="bounce" intensity="subtle">
                        <svg className="w-5 h-5 fill-current" viewBox="0 0 20 20">
                          <path d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z"/>
                        </svg>
                      </MicroInteraction>
                    ))}
                  </div>
                </div>
                <blockquote className="text-gray-700 mb-4 flex-grow">
                  "{testimonial.content}"
                </blockquote>
                <div className="border-t pt-4">
                  <div className="font-semibold text-gray-900">{testimonial.name}</div>
                  <div className="text-sm text-gray-600">{testimonial.role}</div>
                </div>
              </div>
            </InteractiveCard>
          ))}
        </div>
      </div>
    </section>
  );
});

// Enhanced Contact section with progressive form
const EnhancedContact = memo(function EnhancedContact() {
  return (
    <section className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <MicroInteraction type="scroll" effect="slideUp" intensity="medium">
          <div className="max-w-2xl mx-auto text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Ready to Begin Your Journey?
            </h2>
            <p className="text-lg text-gray-600">
              Take the first step toward better mental health. Contact us today to schedule your consultation.
            </p>
          </div>
        </MicroInteraction>
        <Contact />
      </div>
    </section>
  );
});

// Data for structured markup
const getBusinessData = (): LocalBusinessData => ({
  "@context": "https://schema.org",
  "@type": "MedicalBusiness",
  name: "A Healthier You Counseling Center",
  description: "Professional mental health counseling services specializing in transgender care, depression, and anxiety treatment.",
  url: "https://ahealthieryoucounselingcenter.com",
  telephone: "+18662272708",
  address: {
    "@type": "PostalAddress",
    streetAddress: "",
    addressLocality: "Michigan",
    addressRegion: "MI",
    postalCode: "",
    addressCountry: "US"
  },
  openingHours: ["Mo-Fr 09:00-17:00"],
  priceRange: "$$",
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Mental Health Services",
    itemListElement: [
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "Individual Therapy"
        }
      },
      {
        "@type": "Offer", 
        itemOffered: {
          "@type": "Service",
          name: "Transgender Care"
        }
      },
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service", 
          name: "Depression & Anxiety Treatment"
        }
      }
    ]
  }
});

const getTherapistProfileData = (): TherapistProfileData => ({
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Kevin B. Stachowiak",
  jobTitle: "Licensed Master Social Worker (LMSW)",
  description: "Licensed therapist specializing in transgender care, depression, and anxiety treatment with years of experience helping clients achieve mental wellness.",
  worksFor: {
    "@type": "Organization",
    name: "A Healthier You Counseling Center"
  },
  knowsAbout: ["Mental Health Counseling", "Transgender Care", "Depression Treatment", "Anxiety Treatment", "LGBTQ+ Affirming Therapy"],
  hasCredential: "LMSW"
});

export default function HomePage() {
  // Sample testimonials data - keeping current content
  const testimonials = useMemo(() => [
    {
      id: "1",
      name: "Alex, 28",
      rating: 5,
      content: "Kevin is a fantastic therapist. He really listens and provides practical strategies that have made a huge difference in my life. I finally feel like I have the tools to manage my anxiety."
    },
    {
      id: "2", 
      name: "Jamie, 34",
      rating: 5,
      content: "Working with Kevin on my gender identity has been a life-changing experience. He created a safe and affirming space for me to explore my true self. I can't recommend him enough."
    },
    {
      id: "3",
      name: "Sam, 42", 
      rating: 5,
      content: "I was hesitant about telehealth, but Kevin made it so comfortable and effective. It's convenient, and I feel just as connected as I would in person. Highly recommend for anyone with a busy schedule."
    },
    {
      id: "4",
      name: "Morgan, 31",
      rating: 5, 
      content: "The coping mechanisms and thought exercises Kevin taught me have been invaluable. I feel more resilient and better equipped to handle life's challenges. He is compassionate and truly skilled at what he does."
    }
  ], []);

  const businessData = useMemo(() => getBusinessData(), []);
  const therapistData = useMemo(() => getTherapistProfileData(), []);

  return (
    <>
      <Head>
        <title>A Healthier You Counseling Center - Licensed Therapy in Michigan</title>
        <meta name="description" content="Professional mental health counseling with Kevin B. Stachowiak, LMSW. Specializing in transgender care, depression, anxiety treatment. Telehealth available throughout Michigan." />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="canonical" href="https://ahealthieryoucounselingcenter.com" />
        
        {/* Open Graph Meta Tags */}
        <meta property="og:title" content="A Healthier You Counseling Center - Licensed Therapy in Michigan" />
        <meta property="og:description" content="Professional mental health counseling with Kevin B. Stachowiak, LMSW. Specializing in transgender care, depression, anxiety treatment." />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://ahealthieryoucounselingcenter.com" />
        <meta property="og:image" content="https://ahealthieryoucounselingcenter.com/kevin-badge-pic-masmn2ft.jpg" />
        
        {/* Twitter Card Meta Tags */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="A Healthier You Counseling Center" />
        <meta name="twitter:description" content="Professional mental health counseling specializing in transgender care, depression, and anxiety treatment." />
        <meta name="twitter:image" content="https://ahealthieryoucounselingcenter.com/kevin-badge-pic-masmn2ft.jpg" />
      </Head>

      {/* Announcement Banner - restores the 120px space for header positioning */}
      <AnnouncementBanner />

      <Layout>
        {/* Security and Performance Components */}
        <ContentSecurityPolicy />
        <EnhancedAccessibility />
        <FontOptimizer />
        <CriticalCSSInliner />
        <PerformanceMonitor />
        
        {/* Enhanced Structured Data */}
        <SchemaMarkup data={businessData} />
        <SchemaMarkup data={therapistData} />
        <ReviewSchema 
          businessName="A Healthier You Counseling Center"
          reviews={testimonials.map(t => ({
            author: t.name.split(',')[0],
            rating: t.rating,
            content: t.content,
            datePublished: "2025-01-01"
          }))}
        />
        <BreadcrumbSchema 
          items={[
            { name: "Home", url: "https://ahealthieryoucounselingcenter.com" }
          ]}
        />

        {/* Welcome Modal */}
        <WelcomeModal />

        {/* Main Content Sections */}
        <EnhancedHero />
        <TrustBadges />
        <About />
        <EnhancedServices />
        <TherapistBio />
        <AssessmentSection />
        <InsuranceSection />
        <EnhancedTestimonials testimonials={testimonials} />
        <BlogPreview />
        <FAQ />
        <EnhancedContact />

        {/* Advanced Features */}
        <PersonalizedResourcesSection />
        <NewsletterSection />
        <ResourcesPreview />

        {/* Analytics and Conversion Tracking */}
        <ConversionTracking />
        <AdvancedConversionTracking />

        {/* Interactive Features */}
        <Chatbot />
        <MobileCTA />
        
        {/* Performance Optimization */}
        <ServiceWorkerManager />
        
        {/* SEO Generation */}
        <SiteMapGenerator />
      </Layout>
    </>
  );
}

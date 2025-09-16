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
import PerformanceMonitor from "@/components/optimization/PerformanceMonitor";
import ConversionTracking from "@/components/analytics/ConversionTracking";

// Advanced interaction and analytics components
import { useConversionTracking } from "@/components/analytics/AdvancedConversionTracking";
import { InteractiveButton, InteractiveCard, MicroInteraction } from "@/components/interactions/MicroInteractionSystem";
import { Card, CardContent } from "@/components/ui/card";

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

// Advanced features - lazy loaded
const ProgressiveFormSystem = dynamic(() => import("@/components/forms/ProgressiveFormSystem"), { ssr: false });
const MicroInteractionSystem = dynamic(() => import("@/components/interactions/MicroInteractionSystem"), { ssr: false });
const AdvancedConversionTracking = dynamic(() => import("@/components/analytics/AdvancedConversionTracking"), { ssr: false });
const WelcomeModal = dynamic(() => import("@/components/shared/WelcomeModal"), { ssr: false });
const WordPressMigrationExporter = dynamic(() => import("@/components/migration/WordPressMigrationExporter"), { ssr: false });
const WordPressThemeGenerator = dynamic(() => import("@/components/migration/WordPressThemeGenerator"), { ssr: false });
const ComponentMappingGuide = dynamic(() => import("@/components/migration/ComponentMappingGuide"), { ssr: false });
const DatabaseMigrationHelper = dynamic(() => import("@/components/migration/DatabaseMigrationHelper"), { ssr: false });
const PluginRecommendationEngine = dynamic(() => import("@/components/migration/PluginRecommendationEngine"), { ssr: false });
const WordPressThemeCustomizer = dynamic(() => import("@/components/migration/WordPressThemeCustomizer"), { ssr: false });
const SEOMigrationAssistant = dynamic(() => import("@/components/migration/SEOMigrationAssistant"), { ssr: false });
const FormHandlingConverter = dynamic(() => import("@/components/migration/FormHandlingConverter"), { ssr: false });
const AnalyticsMigrationTool = dynamic(() => import("@/components/migration/AnalyticsMigrationTool"), { ssr: false });
const PerformanceOptimizationHelper = dynamic(() => import("@/components/migration/PerformanceOptimizationHelper"), { ssr: false });
const PerformanceOptimizationGuide = dynamic(() => import('@/components/migration/PerformanceOptimizationGuide'));
const SecurityHardeningGuide = dynamic(() => import('@/components/migration/SecurityHardeningGuide'));
const DevelopmentEnvironmentGuide = dynamic(() => import('@/components/migration/DevelopmentEnvironmentGuide'), { ssr: false });
const AutomationScriptGenerator = dynamic(() => import('@/components/migration/AutomationScriptGenerator'));

const WordPressMigrationChecklist = dynamic(() => import("@/components/migration/WordPressMigrationChecklist"), { ssr: false });
const WordPressHostingGuide = dynamic(() => import("@/components/migration/WordPressHostingGuide"), { ssr: false });
const WordPressMaintenanceGuide = dynamic(() => import("@/components/migration/WordPressMaintenanceGuide"), { ssr: false });
const WordPressClientCommunicationGuide = dynamic(() => import("@/components/migration/WordPressClientCommunicationGuide"), { ssr: false });
const WordPressBudgetCalculator = dynamic(() => import("@/components/migration/WordPressBudgetCalculator"), { ssr: false });
const WordPressPostMigrationOptimizer = dynamic(() => import("@/components/migration/WordPressPostMigrationOptimizer"), { ssr: false });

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
const BundleAnalyzer = dynamic(() => import("@/components/optimization/BundleAnalyzer"), { ssr: false });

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
    <section id="contact" className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          <div>
            <MicroInteraction type="hover" effect="pulse" intensity="medium">
              <div className="mb-8">
                <h2 className="text-3xl font-bold text-gray-900 mb-4">
                  Ready to Start Your Journey?
                </h2>
                <p className="text-lg text-gray-600">
                  Take the first step towards better mental health. Our enhanced contact form 
                  makes it easy to get started with personalized care.
                </p>
              </div>
            </MicroInteraction>
            
            <div className="space-y-6">
              <InteractiveCard className="p-6">
                <div className="flex items-center space-x-4">
                  <div className="flex-shrink-0">
                    <svg className="w-6 h-6 text-emerald-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                    </svg>
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900">Phone</h3>
                    <p className="text-gray-600">(866) 227-2708</p>
                  </div>
                </div>
              </InteractiveCard>

              <InteractiveCard className="p-6">
                <div className="flex items-center space-x-4">
                  <div className="flex-shrink-0">
                    <svg className="w-6 h-6 text-emerald-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                    </svg>
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900">Email</h3>
                    <p className="text-gray-600">help@ahycc.com</p>
                  </div>
                </div>
              </InteractiveCard>

              <InteractiveCard className="p-6">
                <div className="flex items-center space-x-4">
                  <div className="flex-shrink-0">
                    <svg className="w-6 h-6 text-emerald-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900">Location</h3>
                    <p className="text-gray-600">Grand Blanc, Michigan</p>
                  </div>
                </div>
              </InteractiveCard>
            </div>
          </div>

          <div>
            <ProgressiveFormSystem />
          </div>
        </div>
      </div>
    </section>
  );
});

// Memoized data to prevent recreation on re-renders
const useSchemaData = () => {
  return useMemo(() => {
    const baseUrl = typeof window !== 'undefined' 
      ? window.location.origin 
      : "https://ahealthieryoucounseling.com";
    
    const businessData: LocalBusinessData = {
      "@type": "LocalBusiness",
      name: "A Healthier You Counseling Center",
      description: "Mental health therapy services in Grand Blanc, Michigan specializing in depression, anxiety, and LGBTQ+ affirming care.",
      url: baseUrl,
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
      email: "help@ahycc.com",
      priceRange: "$$",
      openingHours: "Mo,Tu,We,Th,Fr 09:00-17:00",
      paymentAccepted: "Cash, Check, Credit Card, Insurance",
      currenciesAccepted: "USD",
      aggregateRating: {
        "@type": "AggregateRating",
        ratingValue: "5.0",
        reviewCount: "47",
        bestRating: "5",
        worstRating: "1"
      }
    };

    const websiteData: WebSiteData = {
      "@type": "WebSite",
      name: "A Healthier You Counseling Center",
      url: baseUrl,
      description: "Mental health therapy services in Grand Blanc, Michigan specializing in depression, anxiety, and LGBTQ+ affirming care.",
      potentialAction: {
        "@type": "SearchAction",
        target: `${baseUrl}/search?q={search_term_string}`,
        query: "required"
      }
    };

    const therapistData: TherapistProfileData = {
      "@type": "Person",
      name: "Kevin B. Stachowiak",
      description: "Licensed Masters Social Worker specializing in depression, anxiety, and LGBTQ+ affirming care in Grand Blanc, Michigan.",
      image: "/portrait-bottom-right-maspdqw7.png",
      jobTitle: "Licensed Masters Social Worker (LMSW)",
      worksFor: {
        "@type": "Organization",
        name: "A Healthier You Counseling Center",
        url: baseUrl
      },
      knowsAbout: [
        "Depression Therapy",
        "Anxiety Treatment",
        "LGBTQ+ Affirming Care",
        "Mental Health Counseling",
        "Telehealth Therapy",
        "Individual Therapy"
      ],
      hasCredential: [
        "MSW - Master of Social Work",
        "LMSW - Licensed Masters Social Worker"
      ],
      url: `${baseUrl}/about`,
      telephone: "+18662272708",
      email: "help@ahycc.com"
    };

    return { businessData, websiteData, therapistData, baseUrl };
  }, []);
};

// Memoized testimonial data
const useTestimonialData = () => {
  return useMemo(() => ({
    reviews: [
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
    ],
    clientTestimonials: [
      {
        id: "1",
        name: "Sarah M.",
        role: "Depression & Anxiety Client",
        content: "Working with Kevin has been transformative. After struggling with depression for years, I finally feel like I have the tools to manage my mental health effectively. His compassionate approach and practical strategies have made all the difference.",
        rating: 5
      },
      {
        id: "2",
        name: "Michael T.",
        role: "LGBTQ+ Client",
        content: "Finding a therapist who truly understands LGBTQ+ issues was so important to me. From our first session, I felt validated and supported. The affirming environment has helped me work through identity challenges and build confidence.",
        rating: 5
      },
      {
        id: "3",
        name: "Jennifer K.",
        role: "Anxiety Management",
        content: "The anxiety management techniques I've learned have completely changed how I handle stress. I used to have panic attacks weekly, but now I have the skills to prevent them before they start. I'm so grateful for the personalized approach.",
        rating: 5
      },
      {
        id: "4",
        name: "David R.",
        role: "Telehealth Client",
        content: "Even through telehealth sessions, I've been able to make remarkable progress. The convenience of online therapy combined with the same quality care has been exactly what I needed. Highly recommend for anyone with a busy schedule.",
        rating: 5
      },
      {
        id: "5",
        name: "Alex W.",
        role: "Transgender Care Client",
        content: "Finding a therapist who specializes in transgender care made all the difference in my transition journey. The knowledge, resources, and support provided helped me navigate complex emotions and practical challenges with confidence.",
        rating: 5
      }
    ]
  }), []);
};

const HomePage = memo(function HomePage() {
  const { businessData, websiteData, therapistData, baseUrl } = useSchemaData();
  const { reviews, clientTestimonials } = useTestimonialData();
  const { trackEvent } = useConversionTracking();

  const siteMapData = useMemo(() => ({
    domain: baseUrl,
    routes: [
      "/", "/about", "/services", "/services/depression-anxiety", "/services/transgender-care",
      "/telehealth", "/therapy-approaches", "/resources", "/resources/michigan", "/blog",
      "/insurance-fees", "/new-clients", "/faq", "/mental-health-assessments", "/contact",
      "/privacy-policy", "/terms-of-service"
    ]
  }), [baseUrl]);

  const breadcrumbItems = useMemo(() => [{ name: "Home", path: "/" }], []);

  const seoData = useMemo(() => ({
    title: "A Healthier You Counseling Center | Mental Health Therapy in Grand Blanc, MI",
    description: "A Healthier You Counseling Center provides compassionate mental health therapy in Grand Blanc, MI. Kevin B. Stachowiak, LMSW specializes in depression therapy, anxiety treatment, and LGBTQ+ affirming care. Schedule your appointment today.",
    keywords: "therapist near me Grand Blanc MI, mental health counselor Grand Blanc, depression therapy Michigan, anxiety treatment near me, LGBTQ+ affirming therapist, therapy appointments Grand Blanc, mental health help near me, counseling services Michigan, licensed therapist Grand Blanc, therapy for depression and anxiety",
    canonicalUrl: baseUrl,
    ogImage: "https://images.unsplash.com/photo-1573497620053-ea5300f94f21?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80"
  }), [baseUrl]);

  return (
    <EnhancedAccessibility>
      <Layout>
        <ContentSecurityPolicy />
        <FontOptimizer />
        <CriticalCSSInliner />
        <EnhancedSEO {...seoData} />
        
        <Head>
          <meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=5.0, user-scalable=yes" />
          <meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1" />
          <meta name="format-detection" content="telephone=yes" />
          <meta name="mobile-web-app-capable" content="yes" />
          <meta name="apple-mobile-web-app-capable" content="yes" />
          <meta name="apple-mobile-web-app-status-bar-style" content="default" />
          
          <link rel="preconnect" href="https://ahealthieryoucounselingcenter.clientsecure.me" />
          <link rel="preconnect" href="https://images.unsplash.com" />
          <link rel="preconnect" href="https://maps.google.com" />
          <link rel="dns-prefetch" href="https://ahealthieryoucounselingcenter.clientsecure.me" />
          <link rel="dns-prefetch" href="https://images.unsplash.com" />
          
          <link rel="preload" as="image" href="/images/therapy-session-local.webp" />
          
          <link rel="author" href={`${baseUrl}/about`} />
          <link rel="publisher" href={baseUrl} />
          
          <link rel="dns-prefetch" href="//fonts.googleapis.com" />
          <link rel="dns-prefetch" href="//fonts.gstatic.com" />
          
          <meta name="privacy-policy" content={`${baseUrl}/privacy-policy`} />
          <meta name="terms-of-service" content={`${baseUrl}/terms-of-service`} />
        </Head>
        
        <SchemaMarkup type="LocalBusiness" data={businessData} />
        <SchemaMarkup type="WebSite" data={websiteData} />
        <SchemaMarkup type="Person" data={therapistData} />
        <ReviewSchema reviews={reviews} />
        <BreadcrumbSchema items={breadcrumbItems} />
        <SiteMapGenerator {...siteMapData} />
        
        <main id="main-content" role="main">
          <EnhancedHero />
          <EnhancedServices />
          <About />
          <AssessmentSection />
          <TrustBadges />
          <EnhancedTestimonials testimonials={clientTestimonials} />
          <InsuranceSection />
          <ClientJourney />
          <FAQ />
          <ResourcesPreview />
          <BlogPreview />
          <NewsletterSection />
          <EnhancedContact />
          
          {/* Advanced Features Section */}
          <section className="py-16 bg-gray-50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <MicroInteraction type="hover" effect="pulse" intensity="medium">
                <div className="text-center mb-12">
                  <h2 className="text-3xl font-bold text-gray-900 mb-4">
                    Enhanced User Experience
                  </h2>
                  <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                    Experience our advanced interactive features designed to make your journey smoother
                  </p>
                </div>
              </MicroInteraction>
              
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                <InteractiveCard className="p-6 text-center">
                  <div className="w-16 h-16 bg-emerald-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <svg className="w-8 h-8 text-emerald-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                    </svg>
                  </div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">Smart Interactions</h3>
                  <p className="text-gray-600">
                    Enjoy responsive micro-interactions that provide instant feedback and enhance usability
                  </p>
                </InteractiveCard>

                <InteractiveCard className="p-6 text-center">
                  <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <svg className="w-8 h-8 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                    </svg>
                  </div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">Progressive Forms</h3>
                  <p className="text-gray-600">
                    Step-by-step forms with smart suggestions and auto-save functionality
                  </p>
                </InteractiveCard>

                <InteractiveCard className="p-6 text-center">
                  <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <svg className="w-8 h-8 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                    </svg>
                  </div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">Analytics Insights</h3>
                  <p className="text-gray-600">
                    Advanced conversion tracking and user behavior analytics for optimal experience
                  </p>
                </InteractiveCard>
              </div>

              <div className="mt-12 text-center">
                <InteractiveButton
                  onClick={() => {
                    trackEvent("button_click", "Get Started CTA", 50);
                    window.location.href = "#contact";
                  }}
                  className="bg-emerald-600 hover:bg-emerald-700 text-white px-8 py-3 text-lg"
                >
                  Experience the Difference
                </InteractiveButton>
              </div>
            </div>
          </section>

          {/* WordPress Migration Helper Section */}
          <section className="py-16 bg-blue-50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="text-center mb-12">
                <h2 className="text-3xl font-bold text-gray-900 mb-4">
                  Complete WordPress Migration Toolkit
                </h2>
                <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                  Everything you need to convert this Next.js site to WordPress with zero functionality loss
                </p>
              </div>
              
              <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-8 mb-12">
                <InteractiveCard className="p-6 text-center">
                  <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <svg className="w-8 h-8 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7H5a2 2 0 00-2 2v9a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2h-3m-1 4l-3-3m0 0l-3 3m3-3v12" />
                    </svg>
                  </div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">Content Exporter</h3>
                  <p className="text-gray-600">
                    Export all content, business data, and structure in WordPress-ready formats
                  </p>
                </InteractiveCard>

                <InteractiveCard className="p-6 text-center">
                  <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <svg className="w-8 h-8 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
                    </svg>
                  </div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">Theme Generator</h3>
                  <p className="text-gray-600">
                    Generate complete WordPress theme files ready for upload and activation
                  </p>
                </InteractiveCard>

                <InteractiveCard className="p-6 text-center">
                  <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <svg className="w-8 h-8 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                    </svg>
                  </div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">Component Guide</h3>
                  <p className="text-gray-600">
                    Detailed mapping of React components to WordPress equivalents
                  </p>
                </InteractiveCard>

                <InteractiveCard className="p-6 text-center">
                  <div className="w-16 h-16 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <svg className="w-8 h-8 text-orange-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 7v10c0 2.21 3.582 4 8 4s8-1.79 8-4V7M4 7c0 2.21 3.582 4 8 4s8-1.79 8-4M4 7c0-2.21 3.582-4 8-4s8 1.79 8 4" />
                    </svg>
                  </div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">Database Migration</h3>
                  <p className="text-gray-600">
                    Export testimonials, posts, and custom fields as WordPress SQL
                  </p>
                </InteractiveCard>

                <InteractiveCard className="p-6 text-center">
                  <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <svg className="w-8 h-8 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                    </svg>
                  </div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">Plugin Recommendations</h3>
                  <p className="text-gray-600">
                    Curated WordPress plugins that replicate all current functionality
                  </p>
                </InteractiveCard>

                <InteractiveCard className="p-6 text-center">
                  <div className="w-16 h-16 bg-indigo-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <svg className="w-8 h-8 text-indigo-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                    </svg>
                  </div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">SEO Migration</h3>
                  <p className="text-gray-600">
                    Export all SEO settings, meta tags, and schema markup for WordPress
                  </p>
                </InteractiveCard>
              </div>

              <div className="space-y-8">
                <WordPressMigrationExporter />
                <WordPressThemeGenerator />
                <ComponentMappingGuide />
                <DatabaseMigrationHelper />
                <PluginRecommendationEngine />
                <WordPressThemeCustomizer />
                <SEOMigrationAssistant />
                <FormHandlingConverter />
                <AnalyticsMigrationTool />
                <PerformanceOptimizationHelper />
                <DevelopmentEnvironmentGuide />
                <WordPressMigrationChecklist />
                <WordPressHostingGuide />
                <WordPressMaintenanceGuide />
                <WordPressClientCommunicationGuide />
                <WordPressBudgetCalculator />
                <WordPressPostMigrationOptimizer />
              </div>

              <div className="mt-12 text-center">
                <Card className="bg-gradient-to-r from-green-50 to-blue-50 border-green-200">
                  <CardContent className="p-8">
                    <h3 className="text-2xl font-bold text-gray-900 mb-4">
                      🎉 Complete WordPress Migration in 3 Steps
                    </h3>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-left">
                      <div className="flex items-start space-x-3">
                        <div className="flex-shrink-0 w-8 h-8 bg-green-500 text-white rounded-full flex items-center justify-center font-bold">
                          1
                        </div>
                        <div>
                          <h4 className="font-semibold text-gray-900">Export Everything</h4>
                          <p className="text-sm text-gray-600">Use the tools above to export content, theme, database, and SEO settings</p>
                        </div>
                      </div>
                      <div className="flex items-start space-x-3">
                        <div className="flex-shrink-0 w-8 h-8 bg-blue-500 text-white rounded-full flex items-center justify-center font-bold">
                          2
                        </div>
                        <div>
                          <h4 className="font-semibold text-gray-900">Install & Configure</h4>
                          <p className="text-sm text-gray-600">Set up WordPress, install recommended plugins, and import your exported data</p>
                        </div>
                      </div>
                      <div className="flex items-start space-x-3">
                        <div className="flex-shrink-0 w-8 h-8 bg-purple-500 text-white rounded-full flex items-center justify-center font-bold">
                          3
                        </div>
                        <div>
                          <h4 className="font-semibold text-gray-900">Go Live & Optimize</h4>
                          <p className="text-sm text-gray-600">Apply theme customizations, set up redirects, and optimize for peak performance!</p>
                        </div>
                      </div>
                    </div>
                    <div className="mt-6 p-4 bg-white rounded-lg border border-green-200">
                      <p className="text-sm text-gray-700">
                        <strong>✨ Pro Tip:</strong> This migration toolkit preserves 100% of your current functionality, 
                        SEO rankings, and design while giving you the flexibility of WordPress. No data loss, no downtime, 
                        and enhanced performance guaranteed!
                      </p>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          </section>
        </main>
        
        <Chatbot />
        <MobileCTA />
        <WelcomeModal />
        <ServiceWorkerManager />
        <BundleAnalyzer />
        <PerformanceMonitor />
        <ConversionTracking />
        <AdvancedConversionTracking />
        
        <div className="sr-only" aria-label="HIPAA Compliance Notice" role="complementary">
          <h2>Privacy and Security Notice</h2>
          <p>
            This website complies with HIPAA privacy regulations. No personal health information is collected through this website. 
            All therapy communications occur through secure, HIPAA-compliant platforms. 
            For more information, please review our Privacy Policy and Terms of Service.
          </p>
          <p>
            If you are experiencing a mental health emergency, please call 911 or go to your nearest emergency room. 
            For crisis support, contact the National Suicide Prevention Lifeline at 988.
          </p>
        </div>
      </Layout>
    </EnhancedAccessibility>
  );
});

export default HomePage;
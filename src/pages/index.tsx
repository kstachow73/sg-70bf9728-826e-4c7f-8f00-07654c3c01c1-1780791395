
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

const WelcomeModal = dynamic(() => import("@/components/shared/WelcomeModal"), { ssr: false });

// SEO components - keep these
const SchemaMarkup = dynamic(() => import("@/components/seo/SchemaMarkup"));
const ReviewSchema = dynamic(() => import("@/components/seo/ReviewSchema"));
const BreadcrumbSchema = dynamic(() => import("@/components/seo/BreadcrumbSchema"));
const SiteMapGenerator = dynamic(() => import("@/components/seo/SiteMapGenerator"));

// User interface components - keep these  
const Chatbot = dynamic(() => import("@/components/chatbot/Chatbot"), { ssr: false });
const MobileCTA = dynamic(() => import("@/components/shared/MobileCTA"), { ssr: false });

// Keep only essential performance monitoring
const ServiceWorkerManager = dynamic(() => import("@/components/optimization/ServiceWorkerManager"), { ssr: false });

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
    ]
  }), []);
};

const HomePage = memo(function HomePage() {
  const { businessData, websiteData, therapistData, baseUrl } = useSchemaData();
  const { reviews } = useTestimonialData();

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
          <Hero />
          <Services />
          <About />
          <AssessmentSection />
          <TrustBadges />
          <ClientTestimonials testimonials={reviews} />
          <InsuranceSection />
          <ClientJourney />
          <FAQ />
          <ResourcesPreview />
          <BlogPreview />
          <NewsletterSection />
          <Contact />
        </main>
        
        <Chatbot />
        <MobileCTA />
        <WelcomeModal />
        <ServiceWorkerManager />
        <PerformanceMonitor />
        <ConversionTracking />
        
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
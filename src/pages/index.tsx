import dynamic from "next/dynamic";
import Head from "next/head";
import { memo, useMemo } from "react";
import Layout from "@/components/layout/Layout";
import { LocalBusinessData, WebSiteData, TherapistProfileData, BlogPost } from "@/types/schema";
import { Heart, Brain, Users } from "lucide-react";

// Security and optimization components
import ContentSecurityPolicy from "@/components/security/ContentSecurityPolicy";
import EnhancedAccessibility from "@/components/accessibility/EnhancedAccessibility";
import FontOptimizer from "@/components/optimization/FontOptimizer";
import CriticalCSSInliner from "@/components/optimization/CriticalCSSInliner";
import ConversionTracking from "@/components/analytics/ConversionTracking";

// Layout components - restore announcement banner for proper header positioning
import AnnouncementBanner from "@/components/layout/AnnouncementBanner";

// Advanced interaction and analytics components
import { InteractiveCard, MicroInteraction } from "@/components/animations/MicroInteractions";
import { Card, CardContent } from "@/components/ui/card";

// Performance monitoring - restore from original
const PerformanceMonitor = dynamic(() => import("@/components/performance/PerformanceMonitor"));

// Critical above-the-fold components - load immediately
import Hero from "@/components/home/Hero";
import Services from "@/components/home/Services";

// Lazy load non-critical components for better performance
const About = dynamic(() => import("@/components/home/About"), {
  loading: () => <div className="h-96 animate-pulse bg-gray-100 rounded-lg" />,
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
      <Hero 
        title="A Healthier You Starts Here"
        subtitle="Compassionate and evidence-based therapy to help you navigate life's challenges. Specializing in transgender care, depression, and anxiety."
        ctaText="Schedule a Consultation"
        ctaLink="/appointment"
        imageUrl="/kevin-badge-pic-masmn2ft.jpg"
        imageAlt="Kevin B. Stachowiak, LMSW"
      />
    </MicroInteraction>
  );
});

const servicesData = [
  {
    title: "Individual Therapy",
    description: "Personalized one-on-one sessions to help you navigate life's challenges, develop coping skills, and achieve your mental wellness goals.",
    icon: <Brain className="w-10 h-10 text-emerald-600" />,
    href: "/services/individual-therapy",
  },
  {
    title: "Transgender Care",
    description: "Affirming and knowledgeable support for individuals exploring their gender identity, navigating transition, or seeking mental health care.",
    icon: <Heart className="w-10 h-10 text-emerald-600" />,
    href: "/services/transgender-care",
  },
  {
    title: "Couples Therapy",
    description: "Strengthen your relationship, improve communication, and navigate challenges together in a supportive and collaborative environment.",
    icon: <Users className="w-10 h-10 text-emerald-600" />,
    href: "/services/couples-therapy",
  },
];

const EnhancedServices = memo(function EnhancedServices() {
  return (
    <div className="space-y-8">
      <MicroInteraction type="hover" effect="pulse" intensity="subtle">
        <Services services={servicesData} />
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
        <Contact email="kevin@ahealthieryoucc.com" phone="(866) 227-2708" location="Grand Blanc, MI" />
      </div>
    </section>
  );
});

// Data for structured markup
const getBusinessData = (): LocalBusinessData => ({
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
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
    name: "A Healthier You Counseling Center",
    url: "https://ahealthieryoucounselingcenter.com"
  },
  knowsAbout: ["Mental Health Counseling", "Transgender Care", "Depression Treatment", "Anxiety Treatment", "LGBTQ+ Affirming Therapy"],
  hasCredential: ["LMSW"],
  image: "https://ahealthieryoucounselingcenter.com/kevin-badge-pic-masmn2ft.jpg",
  url: "https://ahealthieryoucounselingcenter.com/about",
  telephone: "+18662272708",
  email: "kevin@ahealthieryoucc.com"
});

export default function HomePage() {
  const testimonials = useMemo(() => [
    {
      id: "1",
      name: "Alex, 28",
      rating: 5,
      content: "Kevin is a fantastic therapist. He really listens and provides practical strategies that have made a huge difference in my life. I finally feel like I have the tools to manage my anxiety.",
      role: "Client"
    },
    {
      id: "2", 
      name: "Jamie, 34",
      rating: 5,
      content: "Working with Kevin on my gender identity has been a life-changing experience. He created a safe and affirming space for me to explore my true self. I can't recommend him enough.",
      role: "Client"
    },
    {
      id: "3",
      name: "Sam, 42", 
      rating: 5,
      content: "I was hesitant about telehealth, but Kevin made it so comfortable and effective. It's convenient, and I feel just as connected as I would in person. Highly recommend for anyone with a busy schedule.",
      role: "Client"
    },
    {
      id: "4",
      name: "Morgan, 31",
      rating: 5, 
      content: "The coping mechanisms and thought exercises Kevin taught me have been invaluable. I feel more resilient and better equipped to handle life's challenges. He is compassionate and truly skilled at what he does.",
      role: "Client"
    }
  ], []);
  
  const blogPosts: any[] = useMemo(() => [
    // Sample blog post data
    {
      id: "1",
      slug: "understanding-anxiety",
      title: "Understanding Anxiety and How to Cope",
      excerpt: "Anxiety is a normal human emotion, but when it becomes overwhelming, it can significantly impact your quality of life. This article explores the nature of anxiety and provides practical coping strategies.",
      published_at: "2025-09-10T12:00:00Z",
      author: { name: "Kevin B. Stachowiak", image: "/kevin-badge-pic-masmn2ft.jpg" },
      category: "Mental Health",
      tags: ["anxiety", "coping", "mental wellness"],
      featured_image: "/images/blog/anxiety.jpg"
    },
    {
      id: "2",
      slug: "transgender-affirming-therapy",
      title: "The Importance of Transgender-Affirming Therapy",
      excerpt: "Affirming therapy provides a safe and supportive space for transgender and gender non-conforming individuals. Learn about its benefits and what to look for in a therapist.",
      published_at: "2025-09-02T12:00:00Z",
      author: { name: "Kevin B. Stachowiak", image: "/kevin-badge-pic-masmn2ft.jpg" },
      category: "Transgender Care",
      tags: ["transgender", "lgbtq+", "affirming therapy"],
      featured_image: "/images/blog/trans-care.jpg"
    },
    {
      id: "3",
      slug: "navigating-depression",
      title: "Navigating Depression: Strategies for Hope and Healing",
      excerpt: "Depression can feel isolating, but you're not alone. This article provides evidence-based strategies to help you navigate depression and find a path toward healing.",
      published_at: "2025-08-25T12:00:00Z",
      author: { name: "Kevin B. Stachowiak", image: "/kevin-badge-pic-masmn2ft.jpg" },
      category: "Mental Health",
      tags: ["depression", "healing", "wellness"],
      featured_image: "/images/blog/depression.jpg"
    }
  ], []);
  
  const faqItems = useMemo(() => [
    {
      question: "What are your fees and do you accept insurance?",
      answer: "I accept Blue Cross Blue Shield of Michigan. For other insurance plans, I can provide you with a receipt for out-of-network reimbursement. My standard fee is $150 per session. I also offer a sliding scale for those with financial hardship."
    },
    {
      question: "What services do you offer?",
      answer: "I offer individual therapy, couples therapy, and transgender care services. I specialize in treating depression, anxiety, and providing affirming care for the LGBTQ+ community."
    },
    {
      question: "How does telehealth work?",
      answer: "Telehealth sessions are conducted through a secure, HIPAA-compliant video platform. You'll receive a link to join the session before your appointment. All you need is a private space and a device with an internet connection."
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
        
        <meta property="og:title" content="A Healthier You Counseling Center - Licensed Therapy in Michigan" />
        <meta property="og:description" content="Professional mental health counseling with Kevin B. Stachowiak, LMSW. Specializing in transgender care, depression, anxiety treatment." />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://ahealthieryoucounselingcenter.com" />
        <meta property="og:image" content="https://ahealthieryoucounselingcenter.com/kevin-badge-pic-masmn2ft.jpg" />
        
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="A Healthier You Counseling Center" />
        <meta name="twitter:description" content="Professional mental health counseling specializing in transgender care, depression, and anxiety treatment." />
        <meta name="twitter:image" content="https://ahealthieryoucounselingcenter.com/kevin-badge-pic-masmn2ft.jpg" />
      </Head>

      <EnhancedAccessibility>
        <AnnouncementBanner />

        <Layout>
          <ContentSecurityPolicy />
          <FontOptimizer />
          <CriticalCSSInliner />
          <PerformanceMonitor />
          
          <SchemaMarkup type="LocalBusiness" data={businessData} />
          <SchemaMarkup type="Person" data={therapistData} />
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

          <WelcomeModal />

          <EnhancedHero />
          <TrustBadges />
          <About 
            title="About Me"
            bio="I'm Kevin B. Stachowiak, a Licensed Master Social Worker (LMSW) dedicated to helping individuals thrive. My approach is client-centered, evidence-based, and compassionate. I believe in creating a safe, non-judgmental space where you can explore your challenges and build resilience."
            imageUrl="/kevin-badge-pic-masmn2ft.jpg"
            imageAlt="Kevin B. Stachowiak, LMSW"
          />
          <EnhancedServices />
          <TherapistBio 
            name="Kevin B. Stachowiak"
            credentials={["LMSW", "ACSW"]}
            specialties={["Transgender Care", "Depression & Anxiety", "Mindfulness", "CBT"]}
            imageUrl="/kevin-badge-pic-masmn2ft.jpg"
          />
          <AssessmentSection />
          <InsuranceSection />
          <EnhancedTestimonials testimonials={testimonials} />
          <BlogPreview posts={blogPosts} />
          <FAQ items={faqItems} />
          <EnhancedContact />

          <PersonalizedResourcesSection />
          <NewsletterSection />
          <ResourcesPreview />

          <ConversionTracking />
          <AdvancedConversionTracking />

          <Chatbot />
          <MobileCTA />
          
          <ServiceWorkerManager />
          
          <SiteMapGenerator />
        </Layout>
      </EnhancedAccessibility>
    </>
  );
}

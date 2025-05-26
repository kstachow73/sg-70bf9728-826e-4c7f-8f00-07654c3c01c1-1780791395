
import Layout from "@/components/layout/Layout";
import Services from "@/components/home/Services";
import About from "@/components/home/About";
import ClientJourney from "@/components/home/ClientJourney";
import FAQ from "@/components/home/FAQ";
import ResourcesPreview from "@/components/home/ResourcesPreview";
import Contact from "@/components/home/Contact";
import BlogPreview from "@/components/home/BlogPreview";
import SchemaMarkup from "@/components/seo/SchemaMarkup";
import SiteMapGenerator from "@/components/seo/SiteMapGenerator";
import { LocalBusinessData, WebSiteData, TherapistProfileData } from "@/types/schema";
import Head from "next/head";
import ReviewSchema from "@/components/seo/ReviewSchema";
import BreadcrumbSchema from "@/components/seo/BreadcrumbSchema";
import TrustBadges from "@/components/home/TrustBadges";
import InsuranceSection from "@/components/home/InsuranceSection";
import NewsletterSection from "@/components/home/NewsletterSection";
import PersonalizedResourcesSection from "@/components/home/PersonalizedResourcesSection";
import AssessmentSection from "@/components/home/AssessmentSection";
import TestimonialSection from "@/components/home/TestimonialSection";
import MobileCTA from "@/components/shared/MobileCTA";
import ClientTestimonials from "@/components/testimonials/ClientTestimonials";
import Hero from "@/components/home/Hero";
import VideoIntroduction from "@/components/home/VideoIntroduction";
import VideoTestimonialSection from "@/components/testimonials/VideoTestimonialSection";
import Chatbot from "@/components/chatbot/Chatbot";

export default function Home() {
  // Schema data for SEO
  const businessData: LocalBusinessData = {
    "@type": "LocalBusiness",
    name: "A Healthier You Counseling Center",
    description: "Mental health therapy services in Grand Blanc, Michigan specializing in depression, anxiety, and other mental health concerns.",
    url: "https://3000-5255a4b4-406b-41bc-bd05-ccf103217ba7.h1100.daytona.work",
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
    url: "https://3000-5255a4b4-406b-41bc-bd05-ccf103217ba7.h1100.daytona.work",
    description: "Mental health therapy services in Grand Blanc, Michigan specializing in depression, anxiety, and other mental health concerns.",
    potentialAction: {
      "@type": "SearchAction",
      target: "https://3000-5255a4b4-406b-41bc-bd05-ccf103217ba7.h1100.daytona.work/search?q={search_term_string}",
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
      url: "https://3000-5255a4b4-406b-41bc-bd05-ccf103217ba7.h1100.daytona.work"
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
    url: "https://3000-5255a4b4-406b-41bc-bd05-ccf103217ba7.h1100.daytona.work/about",
    telephone: "+18662272708",
    email: "help@ahycc.com"
  };

  const siteMapData = {
    domain: "https://3000-5255a4b4-406b-41bc-bd05-ccf103217ba7.h1100.daytona.work",
    routes: [
      "/",
      "/about",
      "/services",
      "/services/depression-anxiety",
      "/services/transgender-care",
      "/telehealth",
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

  // Sample testimonials for VideoTestimonialSection
  const videoTestimonials = [
    {
      id: "testimonial1",
      title: "Finding Hope Again",
      description: "After struggling with depression for years, therapy with Kevin helped me rediscover joy and purpose in my life.",
      thumbnailUrl: "https://images.unsplash.com/photo-1573497620053-ea5300f94f21?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
      videoUrl: "#",
      patientName: "Sarah M.",
      patientAge: 34,
      concern: "Depression"
    },
    {
      id: "testimonial2",
      title: "Managing Anxiety",
      description: "The coping techniques I learned have transformed how I handle stress and anxiety in my daily life.",
      thumbnailUrl: "https://images.unsplash.com/photo-1544717305-2782549b5136?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
      videoUrl: "#",
      patientName: "David K.",
      patientAge: 29,
      concern: "Anxiety"
    },
    {
      id: "testimonial3",
      title: "Embracing My Identity",
      description: "The affirming environment helped me navigate my gender journey with confidence and support.",
      thumbnailUrl: "https://images.unsplash.com/photo-1596075780750-81249df16d19?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
      videoUrl: "#",
      patientName: "Alex T.",
      concern: "Gender Identity"
    }
  ];

  // Client testimonials for the new section
  const clientTestimonials = [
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
  ];

  return (
    <Layout>
      <Head>
        <title>A Healthier You Counseling Center | Mental Health Therapy in Grand Blanc, MI</title>
        
        {/* Enhanced meta description for voice search */}
        <meta name="description" content="A Healthier You Counseling Center provides compassionate mental health therapy in Grand Blanc, MI. Kevin B. Stachowiak, LMSW specializes in depression therapy, anxiety treatment, and LGBTQ+ affirming care. Schedule your appointment today." />
        
        {/* Voice search optimized keywords */}
        <meta name="keywords" content="therapist near me Grand Blanc MI, mental health counselor Grand Blanc, depression therapy Michigan, anxiety treatment near me, LGBTQ+ affirming therapist, therapy appointments Grand Blanc, mental health help near me, counseling services Michigan, licensed therapist Grand Blanc, therapy for depression and anxiety" />
        
        {/* Mobile optimization */}
        <meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=5.0, user-scalable=yes" />
        <meta name="format-detection" content="telephone=yes" />
        <meta name="mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-status-bar-style" content="default" />
        
        {/* Resource hints for performance optimization */}
        <link rel="preconnect" href="https://ahealthieryoucounselingcenter.clientsecure.me" />
        <link rel="preconnect" href="https://images.unsplash.com" />
        <link rel="preconnect" href="https://maps.google.com" />
        <link rel="dns-prefetch" href="https://ahealthieryoucounselingcenter.clientsecure.me" />
        <link rel="dns-prefetch" href="https://images.unsplash.com" />
        
        {/* Preload critical resources */}
        <link rel="preload" as="image" href="https://images.unsplash.com/photo-1573497620053-ea5300f94f21?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80" />
        
        {/* Enhanced Open Graph tags */}
        <meta property="og:title" content="A Healthier You Counseling Center | Mental Health Therapy in Grand Blanc, MI" />
        <meta property="og:description" content="Compassionate mental health therapy specializing in depression, anxiety, and LGBTQ+ affirming care in Grand Blanc, Michigan. Licensed therapist Kevin B. Stachowiak, LMSW." />
        <meta property="og:image" content="https://images.unsplash.com/photo-1573497620053-ea5300f94f21?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80" />
        <meta property="og:url" content="https://3000-5255a4b4-406b-41bc-bd05-ccf103217ba7.h1100.daytona.work" />
        <meta property="og:type" content="website" />
        <meta property="og:site_name" content="A Healthier You Counseling Center" />
        <meta property="og:locale" content="en_US" />
        
        {/* Enhanced Twitter Card tags */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="A Healthier You Counseling Center | Mental Health Therapy in Grand Blanc, MI" />
        <meta name="twitter:description" content="Compassionate mental health therapy specializing in depression, anxiety, and LGBTQ+ affirming care." />
        <meta name="twitter:image" content="https://images.unsplash.com/photo-1573497620053-ea5300f94f21?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80" />
        <meta name="twitter:site" content="@ahycc" />
        <meta name="twitter:creator" content="@kevinstachowiak" />
        
        {/* Canonical URL */}
        <link rel="canonical" href="https://3000-5255a4b4-406b-41bc-bd05-ccf103217ba7.h1100.daytona.work" />
        
        {/* Author and publisher meta tags for E-E-A-T */}
        <meta name="author" content="Kevin B. Stachowiak, MSW, LMSW" />
        <link rel="author" href="https://3000-5255a4b4-406b-41bc-bd05-ccf103217ba7.h1100.daytona.work/about" />
        <link rel="publisher" href="https://3000-5255a4b4-406b-41bc-bd05-ccf103217ba7.h1100.daytona.work" />
        
        {/* Voice search and local SEO optimization */}
        <meta name="geo.region" content="US-MI" />
        <meta name="geo.placename" content="Grand Blanc" />
        <meta name="geo.position" content="42.927563;-83.628977" />
        <meta name="ICBM" content="42.927563, -83.628977" />
        
        {/* Enhanced robots meta for better indexing */}
        <meta name="robots" content="index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1" />
        <meta name="googlebot" content="index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1" />
        
        {/* Performance optimization */}
        <link rel="dns-prefetch" href="//fonts.googleapis.com" />
        <link rel="dns-prefetch" href="//fonts.gstatic.com" />
        
        {/* HIPAA compliance notice */}
        <meta name="privacy-policy" content="https://3000-5255a4b4-406b-41bc-bd05-ccf103217ba7.h1100.daytona.work/privacy-policy" />
        <meta name="terms-of-service" content="https://3000-5255a4b4-406b-41bc-bd05-ccf103217ba7.h1100.daytona.work/terms-of-service" />
      </Head>
      
      {/* Schema markup for SEO */}
      <SchemaMarkup type="LocalBusiness" data={businessData} />
      <SchemaMarkup type="WebSite" data={websiteData} />
      <SchemaMarkup type="Person" data={therapistData} />
      <ReviewSchema reviews={reviews} />
      <BreadcrumbSchema items={breadcrumbItems} />
      <SiteMapGenerator {...siteMapData} />
      
      {/* Skip to content link for accessibility */}
      <a href="#main-content" className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 bg-sage-600 text-white px-4 py-2 rounded-md z-50">
        Skip to content
      </a>
      
      {/* Main content sections */}
      <main id="main-content" role="main">
        <Hero />
        <VideoIntroduction />
        <TrustBadges />
        <Services />
        <About />
        
        <ClientTestimonials testimonials={clientTestimonials} />
        <VideoTestimonialSection testimonials={videoTestimonials} />
        
        <AssessmentSection />
        <ClientJourney />
        <TestimonialSection />
        
        <BlogPreview />
        <FAQ />
        <PersonalizedResourcesSection />
        <ResourcesPreview />
        <NewsletterSection />
        <InsuranceSection />
        <Contact />
      </main>
      
      {/* Chatbot */}
      <Chatbot />
      
      {/* Mobile sticky CTA */}
      <MobileCTA />
      
      {/* HIPAA Compliance Notice - Hidden but accessible to screen readers */}
      <div className="sr-only" aria-label="HIPAA Compliance Notice">
        <p>
          This website complies with HIPAA privacy regulations. No personal health information is collected through this website. 
          All therapy communications occur through secure, HIPAA-compliant platforms. 
          For more information, please review our Privacy Policy and Terms of Service.
        </p>
      </div>
    </Layout>
  );
}

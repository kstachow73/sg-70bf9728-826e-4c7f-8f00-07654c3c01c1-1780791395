
import { useState } from "react";
import Layout from "@/components/layout/Layout";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import TestimonialCarousel from "@/components/testimonials/TestimonialCarousel";
import PublicTestimonialForm from "@/components/testimonials/PublicTestimonialForm";
import VideoTestimonialGrid from "@/components/testimonials/VideoTestimonialGrid";
import { TestimonialSubmission } from "@/components/testimonials/PublicTestimonialForm";
import { useToast } from "@/hooks/use-toast";
import Head from "next/head";
import SchemaMarkup from "@/components/seo/SchemaMarkup";
import BreadcrumbSchema from "@/components/seo/BreadcrumbSchema";

export default function TestimonialsPage() {
  const { toast } = useToast();
  
  // In a real implementation, this would be connected to a backend
  const handleTestimonialSubmit = async (data: TestimonialSubmission) => {
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000));
    console.log("Testimonial submitted:", data);
    return true;
  };

  // Sample testimonials data
  const testimonials = [
    {
      id: "1",
      name: "Sarah M.",
      role: "Depression & Anxiety Client",
      content: "Working with Kevin has been transformative. After struggling with depression for years, I finally feel like I have the tools to manage my mental health effectively. The compassionate approach and practical strategies have made all the difference.",
      rating: 5,
      date: "2025-04-15",
      approved: true
    },
    {
      id: "2",
      name: "Michael T.",
      role: "LGBTQ+ Client",
      content: "Finding a therapist who truly understands LGBTQ+ issues was so important to me. From our first session, I felt validated and supported. The affirming environment has helped me work through identity challenges and build confidence.",
      rating: 5,
      date: "2025-03-22",
      approved: true
    },
    {
      id: "3",
      name: "Jennifer K.",
      role: "Anxiety Management",
      content: "The anxiety management techniques I've learned have completely changed how I handle stress. I used to have panic attacks weekly, but now I have the skills to prevent them before they start. I'm so grateful for the personalized approach.",
      rating: 4.5,
      date: "2025-02-18",
      approved: true
    },
    {
      id: "4",
      name: "David R.",
      role: "Telehealth Client",
      content: "Even through telehealth sessions, I've been able to make remarkable progress. The convenience of online therapy combined with the same quality care has been exactly what I needed. Highly recommend for anyone with a busy schedule.",
      rating: 5,
      date: "2025-01-30",
      approved: true
    },
    {
      id: "5",
      name: "Alex W.",
      role: "Transgender Care Client",
      content: "Finding a therapist who specializes in transgender care made all the difference in my transition journey. The knowledge, resources, and support provided helped me navigate complex emotions and practical challenges with confidence.",
      rating: 5,
      date: "2024-12-12",
      approved: true
    }
  ];

  // Sample video testimonials
  const videoTestimonials = [
    {
      id: "video1",
      title: "Finding Hope Again",
      description: "After struggling with depression for years, therapy with Kevin helped me rediscover joy and purpose in my life.",
      thumbnailUrl: "https://images.unsplash.com/photo-1573497620053-ea5300f94f21?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
      videoUrl: "#",
      patientName: "Sarah M.",
      patientAge: 34,
      concern: "Depression"
    },
    {
      id: "video2",
      title: "Managing Anxiety",
      description: "The coping techniques I learned have transformed how I handle stress and anxiety in my daily life.",
      thumbnailUrl: "https://images.unsplash.com/photo-1544717305-2782549b5136?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
      videoUrl: "#",
      patientName: "David K.",
      patientAge: 29,
      concern: "Anxiety"
    },
    {
      id: "video3",
      title: "Embracing My Identity",
      description: "The affirming environment helped me navigate my gender journey with confidence and support.",
      thumbnailUrl: "https://images.unsplash.com/photo-1596075780750-81249df16d19?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
      videoUrl: "#",
      patientName: "Alex T.",
      concern: "Gender Identity"
    }
  ];

  // Schema data for SEO - using LocalBusiness type which supports reviews
  const reviewsSchemaData = {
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
    telephone: "+18662272708",
    review: testimonials.map(t => ({
      "@type": "Review",
      author: {
        "@type": "Person",
        name: t.name
      },
      reviewRating: {
        "@type": "Rating",
        ratingValue: t.rating,
        bestRating: "5"
      },
      reviewBody: t.content,
      datePublished: t.date
    }))
  };

  // Breadcrumb data
  const breadcrumbItems = [
    { name: "Home", path: "/" },
    { name: "Testimonials", path: "/testimonials" }
  ];

  return (
    <Layout>
      <Head>
        <title>Client Testimonials | A Healthier You Counseling Center</title>
        <meta name="description" content="Read real experiences from clients who have benefited from therapy at A Healthier You Counseling Center in Grand Blanc, Michigan." />
        <meta property="og:title" content="Client Testimonials | A Healthier You Counseling Center" />
        <meta property="og:description" content="Read real experiences from clients who have benefited from therapy at A Healthier You Counseling Center in Grand Blanc, Michigan." />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://ahycc.com/testimonials" />
      </Head>
      
      <SchemaMarkup type="LocalBusiness" data={reviewsSchemaData} />
      <BreadcrumbSchema items={breadcrumbItems} />
      
      <div className="container mx-auto px-4 py-12">
        <div className="max-w-4xl mx-auto mb-12 text-center">
          <h1 className="text-3xl md:text-4xl font-bold mb-4">Client Testimonials</h1>
          <p className="text-lg text-gray-600">
            Read about the experiences of clients who have benefited from therapy at A Healthier You Counseling Center. 
            These stories reflect real journeys of growth and healing.
          </p>
        </div>
        
        <Tabs defaultValue="written" className="max-w-5xl mx-auto">
          <TabsList className="grid w-full grid-cols-3 mb-8">
            <TabsTrigger value="written">Written Testimonials</TabsTrigger>
            <TabsTrigger value="video">Video Stories</TabsTrigger>
            <TabsTrigger value="share">Share Your Story</TabsTrigger>
          </TabsList>
          
          <TabsContent value="written" className="pt-4">
            <div className="mb-8">
              <h2 className="text-2xl font-semibold mb-6">What My Clients Say</h2>
              <TestimonialCarousel testimonials={testimonials} />
            </div>
            
            <div className="bg-sage-50 rounded-lg p-6 mt-12">
              <h3 className="text-xl font-medium mb-4">Why Client Feedback Matters</h3>
              <p className="mb-4">
                At A Healthier You Counseling Center, I value the experiences of my clients. Your feedback helps me 
                improve my services and provides insight for others who may be considering therapy.
              </p>
              <p>
                All testimonials are shared with permission, and I respect the privacy and confidentiality of all my clients. 
                Some details may be altered to protect identities while preserving the essence of each person's journey.
              </p>
            </div>
          </TabsContent>
          
          <TabsContent value="video" className="pt-4">
            <h2 className="text-2xl font-semibold mb-6">Client Video Stories</h2>
            <VideoTestimonialGrid testimonials={videoTestimonials} />
            
            <div className="bg-sage-50 rounded-lg p-6 mt-12">
              <h3 className="text-xl font-medium mb-4">About My Video Testimonials</h3>
              <p>
                These video stories are shared by clients who wanted to speak directly about their therapy experience. 
                All participants have provided consent for their stories to be shared, and some have chosen to use only 
                their first names or initials to maintain privacy.
              </p>
            </div>
          </TabsContent>
          
          <TabsContent value="share" className="pt-4">
            <div className="grid md:grid-cols-2 gap-8">
              <div>
                <h2 className="text-2xl font-semibold mb-4">Share Your Experience</h2>
                <p className="mb-4">
                  Your story can help others who are considering therapy or struggling with similar challenges. 
                  I invite you to share your experience with A Healthier You Counseling Center.
                </p>
                <div className="bg-sage-50 rounded-lg p-6 mb-6">
                  <h3 className="text-lg font-medium mb-2">Privacy Commitment</h3>
                  <p className="text-sm">
                    I respect your privacy. Your email will never be published or shared. You can choose how your name appears, 
                    and I'll review all submissions before publishing to ensure confidentiality is maintained.
                  </p>
                </div>
                <div className="bg-sage-50 rounded-lg p-6">
                  <h3 className="text-lg font-medium mb-2">Guidelines for Sharing</h3>
                  <ul className="text-sm list-disc pl-5 space-y-1">
                    <li>Focus on your personal experience and growth</li>
                    <li>Avoid sharing highly specific or identifying details</li>
                    <li>Consider how your story might help others</li>
                    <li>Be honest while maintaining appropriate boundaries</li>
                  </ul>
                </div>
              </div>
              
              <PublicTestimonialForm 
                onSubmit={handleTestimonialSubmit}
              />
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </Layout>
  );
}

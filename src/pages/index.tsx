
import { useState, useEffect } from "react";
import Head from "next/head";
import { useTheme } from "next-themes";

// UI Components
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { ArrowRight, Sun, Moon, CheckCircle, Shield, Heart } from "lucide-react";

// Layout and specific components
import Layout from "@/components/layout/Layout";
import Logo from "@/components/layout/Logo";
import Hero from "@/components/home/Hero";
import About from "@/components/home/About";
import Services from "@/components/home/Services";
import TherapistBio from "@/components/home/TherapistBio";
import TestimonialSection from "@/components/home/TestimonialSection";
import FAQ from "@/components/home/FAQ";
import Contact from "@/components/home/Contact";
import BlogPreview from "@/components/home/BlogPreview";
import WelcomeModal from "@/components/shared/WelcomeModal";
import ClientTestimonials from "@/components/testimonials/ClientTestimonials";
import AssessmentSection from "@/components/home/AssessmentSection";
import InsuranceSection from "@/components/home/InsuranceSection";
import TrustBadges from "@/components/home/TrustBadges";
import VideoIntroduction from "@/components/home/VideoIntroduction";
import ClientOnlyWithFallback from "@/components/ClientOnlyWithFallback";

// Hooks and config
import { useTherapistInfo } from "@/hooks/useTherapistInfo";
import { siteConfig } from "@/config/siteConfig";

// Types and data
import type { BlogPost } from "@/data/blogPosts";
import blogPosts from "@/data/blogPosts";

interface Testimonial {
  id: string;
  name: string;
  content: string;
  rating: number;
}

// Function to get recent blog posts
const getRecentBlogPosts = (count: number = 3): BlogPost[] => {
  return blogPosts
    .sort((a, b) => new Date(b.published_at).getTime() - new Date(a.published_at).getTime())
    .slice(0, count);
};

export default function HomePage() {
  const { setTheme, theme } = useTheme();
  const [isModalOpen, setIsModalOpen] = useState(true);
  const { therapistInfo } = useTherapistInfo();
  const [recentPosts, setRecentPosts] = useState<BlogPost[]>([]);

  useEffect(() => {
    const posts = getRecentBlogPosts(3);
    setRecentPosts(posts);
  }, []);

  const testimonials: Testimonial[] = [
    {
      id: "1",
      name: "Alex, 28",
      rating: 5,
      content:
        "Kevin is a fantastic therapist. He really listens and provides practical strategies that have made a huge difference in my life. I finally feel like I have the tools to manage my anxiety.",
    },
    {
      id: "2",
      name: "Jamie, 34",
      rating: 5,
      content:
        "Working with Kevin on my gender identity has been a life-changing experience. He created a safe and affirming space for me to explore my true self. I can't recommend him enough.",
    },
    {
      id: "3",
      name: "Sam, 42",
      rating: 5,
      content:
        "I was hesitant about telehealth, but Kevin made it so comfortable and effective. It's convenient, and I feel just as connected as I would in person. Highly recommend for anyone with a busy schedule.",
    },
    {
      id: "4",
      name: "Morgan, 31",
      rating: 5,
      content:
        "The coping mechanisms and thought exercises Kevin taught me have been invaluable. I feel more resilient and better equipped to handle life's challenges. He is compassionate and truly skilled at what he does.",
    },
  ];

  const faqItems = [
    {
      question: "What types of therapy do you offer?",
      answer: `I specialize in several evidence-based approaches, including Cognitive Behavioral Therapy (CBT), Dialectical Behavior Therapy (DBT), and Eye Movement Desensitization and Reprocessing (EMDR), tailored to your unique needs. You can find more details on the <a href="/therapy-approaches" class="text-emerald-600 hover:underline">Therapy Approaches</a> page.`,
    },
    {
      question: "Do you offer in-person or online sessions?",
      answer: `To provide flexible and accessible care, I currently offer telehealth (video) sessions for all clients residing in Michigan. Learn more about the benefits on my <a href="/telehealth" class="text-emerald-600 hover:underline">Telehealth</a> page.`,
    },
    {
      question: "What are your fees and do you accept insurance?",
      answer: `I am in-network with several insurance providers. For detailed information on fees, accepted insurance plans, and out-of-network options, please visit the <a href="/insurance-fees" class="text-emerald-600 hover:underline">Insurance & Fees</a> page.`,
    },
    {
      question: "How do I schedule my first appointment?",
      answer: `Getting started is easy. You can request an appointment directly through my <a href="/appointment" class="text-emerald-600 hover:underline">online scheduling portal</a>. I look forward to connecting with you.`,
    },
  ];
  
  const services = [
    {
      title: "Individual Therapy",
      description:
        "One-on-one sessions to address personal challenges and work towards your goals.",
      icon: <Heart className="w-8 h-8 text-emerald-500" />,
      href: "/services/individual-therapy",
    },
    {
      title: "Transgender Care",
      description:
        "Affirming support for gender identity exploration, transition, and well-being.",
      icon: <CheckCircle className="w-8 h-8 text-emerald-500" />,
      href: "/services/transgender-care",
    },
    {
      title: "Depression & Anxiety",
      description:
        "Evidence-based strategies to manage mood, overcome anxiety, and reclaim your life.",
      icon: <Shield className="w-8 h-8 text-emerald-500" />,
      href: "/services/depression-anxiety",
    },
  ];

  return (
    <Layout>
      <Head>
        <title>{`${siteConfig.siteName} - ${siteConfig.defaultTitle}`}</title>
        <meta name="description" content={siteConfig.description} />
      </Head>

      <ClientOnlyWithFallback>
        <WelcomeModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
      </ClientOnlyWithFallback>

      <Hero
        title={therapistInfo.name}
        subtitle="Licensed Therapist | Specializing in Transgender Care, Depression & Anxiety"
        ctaText="Schedule a Free Consultation"
        ctaLink="/appointment"
        imageUrl="/kevin-badge-pic-masmn2ft.jpg"
        imageAlt={`Portrait of ${therapistInfo.name}`}
      />

      <TrustBadges />
      
      <About
        title={`About ${therapistInfo.name}`}
        bio={therapistInfo.bio}
        imageUrl={therapistInfo.profileImage}
        imageAlt={`A photo of ${therapistInfo.name}`}
      />
      
      {/* Temporarily remove VideoIntroduction until real video ID is provided */}
      {/* <VideoIntroduction
        videoId="dQw4w9WgXcQ"
        title="A Personal Message From Kevin"
      /> */}

      <Services services={services} />

      <TherapistBio
        name={therapistInfo.name}
        credentials={therapistInfo.credentials}
        specialties={therapistInfo.specialties}
        imageUrl={therapistInfo.profileImage}
      />
      
      <AssessmentSection />
      
      <InsuranceSection />

      <ClientTestimonials
        testimonials={testimonials}
        className="bg-white"
        title="Words of Wellness"
        description="Discover the positive impact of therapy through the stories of those I've had the privilege to support."
      />

      <BlogPreview posts={recentPosts} />

      <FAQ items={faqItems} />
      
      <Contact
        email={therapistInfo.email}
        phone={therapistInfo.phone}
        location={`${therapistInfo.address.city}, ${therapistInfo.address.state}`}
      />
    </Layout>
  );
}
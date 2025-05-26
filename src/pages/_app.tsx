
import "@/styles/globals.css";
import type { AppProps } from "next/app";
import { Toaster } from "@/components/ui/toaster";
import { ErrorBoundaryWrapper } from "@/components/ErrorBoundaryWrapper";
import BehavioralWatchdog from "@/components/monitoring/BehavioralWatchdog";
import GoogleSearchConsoleVerification from "@/components/seo/GoogleSearchConsoleVerification";
import dynamic from "next/dynamic";

// Dynamically import advanced components
const AnalyticsProvider = dynamic(() => import("@/components/analytics/AnalyticsProvider"), { ssr: false });
const DevelopmentMonitor = dynamic(() => import("@/components/monitoring/DevelopmentMonitor"), { ssr: false });
const ErrorBoundaryWithReporting = dynamic(() => import("@/components/monitoring/ErrorBoundaryWithReporting"), { ssr: false });
const SocialMediaIntegration = dynamic(() => import("@/components/social/SocialMediaIntegration"), { ssr: false });
const AdvancedSEOOptimizer = dynamic(() => import("@/components/seo/AdvancedSEOOptimizer"), { ssr: false });
const TopicalAuthorityCluster = dynamic(() => import("@/components/seo/TopicalAuthorityCluster"), { ssr: false });
const OfflineDisasterRecovery = dynamic(() => import("@/components/interstellar/OfflineDisasterRecovery"), { ssr: false });

const protectedFiles = [
  "/components/Logo.tsx",
  "/components/Footer.tsx", 
  "/components/home/Hero.tsx",
  "/components/chatbot/config.tsx",
  "/pages/_app.tsx",
  "/pages/_document.tsx"
];

// Default page data for SEO with all required properties
const defaultPageData = {
  title: "A Healthier You Counseling Center | Mental Health Therapy in Grand Blanc, MI",
  description: "Compassionate mental health therapy specializing in depression, anxiety, and LGBTQ+ affirming care in Grand Blanc, Michigan.",
  keywords: [
    "therapy",
    "mental health", 
    "depression",
    "anxiety",
    "LGBTQ+",
    "Grand Blanc",
    "Michigan"
  ],
  canonicalUrl: "https://3000-5255a4b4-406b-41bc-bd05-ccf103217ba7.h1100.daytona.work",
  ogImage: "https://images.unsplash.com/photo-1573497620053-ea5300f94f21?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
  h1: "Mental Health Therapy in Grand Blanc, MI",
  h2: ["Depression, Anxiety, and LGBTQ+ Affirming Care", "Licensed Masters Social Worker"],
  h3: ["Licensed Masters Social Worker", "Compassionate Mental Health Care"],
  searchIntent: "informational" as const,
  contentType: "service page",
  targetAudience: "individuals seeking mental health therapy",
  voiceSearchPhrases: [
    "therapist near me Grand Blanc MI",
    "mental health counselor Grand Blanc",
    "depression therapy Michigan",
    "anxiety treatment near me",
    "LGBTQ+ affirming therapist"
  ],
  localKeywords: [
    "Grand Blanc therapy",
    "Michigan mental health",
    "Genesee County counseling"
  ],
  serviceCluster: [
    "Depression Therapy",
    "Anxiety Treatment",
    "LGBTQ+ Affirming Care",
    "Telehealth Therapy"
  ]
};

// Default cluster data for topical authority with all required properties
const defaultClusterData = {
  mainTopic: "Mental Health Therapy",
  subtopics: [
    "Depression Treatment",
    "Anxiety Management",
    "LGBTQ+ Affirming Care",
    "Telehealth Therapy",
    "Transgender Care"
  ],
  relatedTopics: [
    "Therapy Approaches",
    "Mental Health Resources",
    "Insurance Coverage for Therapy"
  ],
  pillarPage: {
    title: "Mental Health Services",
    slug: "services",
    description: "Comprehensive mental health therapy services"
  },
  clusterContent: [
    {
      id: "depression-anxiety",
      url: "/services/depression-anxiety",
      title: "Depression & Anxiety Treatment",
      slug: "depression-anxiety",
      description: "Specialized therapy for depression and anxiety disorders",
      category: "Mental Health Services",
      keywords: ["depression therapy", "anxiety treatment", "mental health"],
      lastModified: "2024-01-01",
      priority: 0.9,
      changeFreq: "monthly" as const,
      searchVolume: 1200,
      difficulty: 65,
      intent: "informational" as const,
      relatedTopics: ["anxiety disorders", "depression symptoms", "therapy techniques"]
    },
    {
      id: "transgender-care",
      url: "/services/transgender-care",
      title: "Transgender Care",
      slug: "transgender-care",
      description: "Affirming therapy for transgender individuals",
      category: "Specialized Services",
      keywords: ["transgender therapy", "gender affirming care", "LGBTQ+"],
      lastModified: "2024-01-01",
      priority: 0.8,
      changeFreq: "monthly" as const,
      searchVolume: 800,
      difficulty: 55,
      intent: "informational" as const,
      relatedTopics: ["gender identity", "transition support", "LGBTQ+ therapy"]
    }
  ],
  semanticKeywords: [
    "mental health counseling",
    "therapy sessions",
    "psychological support",
    "emotional wellness",
    "behavioral therapy"
  ],
  entityRelationships: [
    "Kevin B. Stachowiak - Licensed Masters Social Worker providing therapy services",
    "Grand Blanc, Michigan - Primary service area for therapy practice"
  ]
};

export default function App({ Component, pageProps }: AppProps) {
  const handleWatchdogViolation = (file: string, action: string) => {
    console.warn(`Watchdog Alert: ${action} detected in ${file}`);
  };

  return (
    <ErrorBoundaryWrapper>
      <ErrorBoundaryWithReporting>
        <AnalyticsProvider>
          <GoogleSearchConsoleVerification />
          <BehavioralWatchdog 
            protectedFiles={protectedFiles}
            onViolation={handleWatchdogViolation}
          />
          <DevelopmentMonitor />
          <AdvancedSEOOptimizer pageData={defaultPageData} />
          <TopicalAuthorityCluster cluster={defaultClusterData} />
          <SocialMediaIntegration />
          <OfflineDisasterRecovery>
            <Component {...pageProps} />
          </OfflineDisasterRecovery>
          <Toaster />
        </AnalyticsProvider>
      </ErrorBoundaryWithReporting>
    </ErrorBoundaryWrapper>
  );
}

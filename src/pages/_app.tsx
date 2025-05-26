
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
          <AdvancedSEOOptimizer />
          <TopicalAuthorityCluster />
          <SocialMediaIntegration />
          <OfflineDisasterRecovery />
          <Component {...pageProps} />
          <Toaster />
        </AnalyticsProvider>
      </ErrorBoundaryWithReporting>
    </ErrorBoundaryWrapper>
  );
}


import "@/styles/globals.css";
import type { AppProps } from "next/app";
import { Toaster } from "@/components/ui/toaster";
import { ErrorBoundaryWrapper } from "@/components/ErrorBoundaryWrapper";
import BehavioralWatchdog from "@/components/monitoring/BehavioralWatchdog";
import GoogleSearchConsoleVerification from "@/components/seo/GoogleSearchConsoleVerification";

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
      <GoogleSearchConsoleVerification />
      <BehavioralWatchdog 
        protectedFiles={protectedFiles}
        onViolation={handleWatchdogViolation}
      />
      <Component {...pageProps} />
      <Toaster />
    </ErrorBoundaryWrapper>
  );
}

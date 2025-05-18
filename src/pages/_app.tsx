
import type { AppProps } from "next/app";
import { Toaster } from "@/components/ui/toaster";
import "@/styles/globals.css";
import "@/styles/mindful-greens.css";
import dynamic from "next/dynamic";

// Dynamically import analytics to prevent SSR issues
const DynamicAnalytics = dynamic(() => import("@/components/analytics/AnalyticsProvider"), {
  ssr: false,
});

export default function App({ Component, pageProps }: AppProps) {
  return (
    <>
      <Component {...pageProps} />
      <Toaster />
      <DynamicAnalytics />
    </>
  );
}

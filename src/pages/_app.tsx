
import type { AppProps } from "next/app";
import { Toaster } from "@/components/ui/toaster";
import "@/styles/globals.css";
import "@/styles/light-sage.css";
import dynamic from "next/dynamic";
import { useEffect, useState } from "react";
import ErrorBoundary from "@/components/ErrorBoundary";

const DynamicAnalytics = dynamic(() => import("@/components/analytics/AnalyticsProvider"), {
  ssr: false,
  loading: () => <div className="hidden">Loading analytics...</div>
});

export default function App({ Component, pageProps }: AppProps) {
  const [isBrowser, setIsBrowser] = useState(false);

  useEffect(() => {
    setIsBrowser(true);
  }, []);

  return (
    <ErrorBoundary componentName="Application">
      <Component {...pageProps} />
      <Toaster />
      {isBrowser && <DynamicAnalytics />}
    </ErrorBoundary>
  );
}


"use client";

import { useEffect } from "react";
import { useRouter } from "next/router";
import dynamic from "next/dynamic";

// Create a wrapper component for analytics
function AnalyticsWrapper() {
  const router = useRouter();

  useEffect(() => {
    if (typeof window === "undefined") return;

    // Initialize analytics
    const initAnalytics = async () => {
      const analytics = await import("@/lib/analytics").then(mod => mod.default);
      analytics.initialize();
      analytics.trackPageView(window.location.pathname);
    };

    initAnalytics();

    // Track page views on route changes
    const handleRouteChange = (url: string) => {
      if (typeof window === "undefined") return;
      
      const loadAnalytics = async () => {
        const analytics = await import("@/lib/analytics").then(mod => mod.default);
        analytics.trackPageView(url);
      };
      
      loadAnalytics();
    };

    router.events.on("routeChangeComplete", handleRouteChange);
    
    return () => {
      router.events.off("routeChangeComplete", handleRouteChange);
    };
  }, [router]);

  return null;
}

// Use dynamic import for the wrapper component
const AnalyticsProvider = dynamic(() => Promise.resolve(AnalyticsWrapper), {
  ssr: false,
});

export default AnalyticsProvider;


"use client";

import { useEffect } from "react";
import { useRouter } from "next/router";

export default function AnalyticsProvider() {
  const router = useRouter();

  useEffect(() => {
    // Only run in browser environment
    if (typeof window === "undefined") return;

    // Import analytics module dynamically
    const initAnalytics = async () => {
      const { initializeAnalytics, trackPageView } = await import("@/lib/analytics");
      
      // Initialize analytics
      initializeAnalytics();
      
      // Track initial page view
      trackPageView(window.location.pathname);
    };

    initAnalytics();

    // Track page views on route changes
    const handleRouteChange = async (url: string) => {
      if (typeof window === "undefined") return;
      
      const { trackPageView } = await import("@/lib/analytics");
      trackPageView(url);
    };

    router.events.on("routeChangeComplete", handleRouteChange);
    
    return () => {
      router.events.off("routeChangeComplete", handleRouteChange);
    };
  }, [router]);

  return null;
}

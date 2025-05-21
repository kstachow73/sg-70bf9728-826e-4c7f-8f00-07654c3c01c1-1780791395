
"use client";

import { useEffect } from "react";

interface AnalyticsEvent {
  category: string;
  action: string;
  label?: string;
  value?: number;
  nonInteraction?: boolean;
}

// Define window interface for Google Analytics
declare global {
  interface Window {
    gtag?: (command: string, action: string, params?: any) => void;
    dataLayer?: any[];
    fbq?: (command: string, event: string, params?: any) => void;
  }
}

// Initialize Google Analytics
const initGA = () => {
  if (typeof window !== "undefined" && !window.gtag) {
    const script1 = document.createElement("script");
    script1.async = true;
    script1.src = `https://www.googletagmanager.com/gtag/js?id=${process.env.NEXT_PUBLIC_GA_TRACKING_ID}`;
    document.head.appendChild(script1);

    window.dataLayer = window.dataLayer || [];
    window.gtag = function gtag() {
      window.dataLayer.push(arguments);
    };
    window.gtag("js", new Date().toISOString());
    window.gtag("config", process.env.NEXT_PUBLIC_GA_TRACKING_ID, {
      page_path: window.location.pathname,
    });
  }
};

// Initialize Facebook Pixel
const initFBPixel = () => {
  if (typeof window !== "undefined" && !window.fbq) {
    // Initialize fbq function
    window.fbq = function() {
      // @ts-ignore
      if (window.fbq.callMethod) {
        // @ts-ignore
        window.fbq.callMethod.apply(window.fbq, arguments);
      } else {
        // @ts-ignore
        if (!window.fbq._fbq) window.fbq._fbq = [];
        // @ts-ignore
        window.fbq._fbq.push(arguments);
      }
    };
    
    const script = document.createElement("script");
    script.async = true;
    script.src = "https://connect.facebook.net/en_US/fbevents.js";
    document.head.appendChild(script);
    
    window.fbq("init", process.env.NEXT_PUBLIC_FB_PIXEL_ID || "");
    window.fbq("track", "PageView");
  }
};

// Track page views
export const trackPageView = (url: string) => {
  if (typeof window !== "undefined") {
    if (window.gtag) {
      window.gtag("config", process.env.NEXT_PUBLIC_GA_TRACKING_ID || "", {
        page_path: url,
      });
    }
    
    if (window.fbq) {
      window.fbq("track", "PageView");
    }
  }
};

// Track events
export const trackEvent = (event: AnalyticsEvent) => {
  if (typeof window !== "undefined") {
    if (window.gtag) {
      window.gtag("event", event.action, {
        event_category: event.category,
        event_label: event.label,
        value: event.value,
        non_interaction: event.nonInteraction,
      });
    }
    
    if (window.fbq) {
      window.fbq("trackCustom", event.action, {
        category: event.category,
        label: event.label,
        value: event.value,
      });
    }
  }
};

// Analytics component for Next.js
export function Analytics() {
  useEffect(() => {
    initGA();
    initFBPixel();
    
    // Track page views on route change
    const handleRouteChange = (url: string) => {
      trackPageView(url);
    };
    
    // Add listener for route changes
    window.addEventListener("popstate", () => handleRouteChange(window.location.pathname));
    
    return () => {
      window.removeEventListener("popstate", () => handleRouteChange(window.location.pathname));
    };
  }, []);
  
  return null;
}

// Export default object for compatibility
const analytics = {
  trackPageView,
  trackEvent,
  Analytics
};

export default analytics;

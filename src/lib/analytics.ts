
/**
 * Simple analytics implementation that avoids SSR issues
 */

// Simple event tracking function that works client-side only
export function trackEvent(eventName: string, eventProperties?: Record<string, any>): void {
  // Only run in browser environment
  if (typeof window === "undefined") return;
  
  // Log event to console in development
  if (process.env.NODE_ENV === "development") {
    console.log(`[Analytics] Event: ${eventName}`, eventProperties);
  }
  
  // Send to Google Analytics if available
  if (window.gtag) {
    try {
      window.gtag("event", eventName, eventProperties);
    } catch (error) {
      console.error("Google Analytics error:", error);
    }
  }
}

// Simple page view tracking
export function trackPageView(url: string): void {
  // Only run in browser environment
  if (typeof window === "undefined") return;
  
  // Log page view to console in development
  if (process.env.NODE_ENV === "development") {
    console.log(`[Analytics] Page View: ${url}`);
  }
  
  // Send to Google Analytics if available
  if (window.gtag) {
    try {
      window.gtag("config", process.env.NEXT_PUBLIC_GA_TRACKING_ID || "", {
        page_path: url
      });
    } catch (error) {
      console.error("Google Analytics error:", error);
    }
  }
}

// Add Google Analytics script to the page
export function initializeAnalytics(): void {
  // Only run in browser environment
  if (typeof window === "undefined") return;
  
  // Skip if already initialized
  if (window.gtag) return;
  
  const GA_ID = process.env.NEXT_PUBLIC_GA_TRACKING_ID;
  if (!GA_ID) return;
  
  // Add the Google Analytics script
  const script = document.createElement("script");
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtag/js?id=${GA_ID}`;
  document.head.appendChild(script);
  
  // Initialize gtag
  window.dataLayer = window.dataLayer || [];
  window.gtag = function() {
    window.dataLayer.push(arguments);
  };
  window.gtag("js", new Date());
  window.gtag("config", GA_ID, { send_page_view: false });
}

// Export a default object for compatibility with existing code
const analytics = {
  trackEvent,
  trackPageView,
  initialize: initializeAnalytics
};

export default analytics;

// Add type definitions for global window object
declare global {
  interface Window {
    dataLayer: any[];
    gtag: (...args: any[]) => void;
  }
}

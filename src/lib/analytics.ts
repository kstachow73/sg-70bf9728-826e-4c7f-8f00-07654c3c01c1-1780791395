
// This file is imported dynamically to prevent SSR issues

// Define types for analytics services
interface AnalyticsService {
  initialize: () => void;
  trackPageView: (url: string) => void;
  trackEvent: (name: string, params?: Record<string, any>) => void;
}

// Google Analytics
const initializeGA = (): void => {
  if (typeof window === "undefined" || (window as any).gtag) return;
  
  const GA_TRACKING_ID = process.env.NEXT_PUBLIC_GA_TRACKING_ID;
  if (!GA_TRACKING_ID) return;

  // Add Google Analytics script
  const script1 = document.createElement("script");
  script1.async = true;
  script1.src = `https://www.googletagmanager.com/gtag/js?id=${GA_TRACKING_ID}`;
  document.head.appendChild(script1);

  // Initialize gtag
  const script2 = document.createElement("script");
  script2.innerHTML = `
    window.dataLayer = window.dataLayer || [];
    function gtag(){dataLayer.push(arguments);}
    gtag('js', new Date());
    gtag('config', '${GA_TRACKING_ID}', { 'send_page_view': false });
  `;
  document.head.appendChild(script2);
};

// Facebook Pixel
const initializeFBPixel = (): void => {
  if (typeof window === "undefined" || (window as any).fbq) return;
  
  const FB_PIXEL_ID = process.env.NEXT_PUBLIC_FB_PIXEL_ID;
  if (!FB_PIXEL_ID) return;

  // Add Facebook Pixel script
  (window as any).fbq = function() {
    (window as any)._fbq.push(arguments);
  };
  (window as any)._fbq = (window as any)._fbq || [];
  (window as any).fbq("init", FB_PIXEL_ID);

  const script = document.createElement("script");
  script.async = true;
  script.src = "https://connect.facebook.net/en_US/fbevents.js";
  document.head.appendChild(script);
};

// Google Analytics implementation
const googleAnalytics: AnalyticsService = {
  initialize: initializeGA,
  
  trackPageView: (url: string): void => {
    if (typeof window === "undefined" || !(window as any).gtag) return;
    
    try {
      (window as any).gtag("config", process.env.NEXT_PUBLIC_GA_TRACKING_ID, {
        page_path: url,
      });
    } catch (error) {
      console.error("Google Analytics tracking error:", error);
    }
  },
  
  trackEvent: (name: string, params?: Record<string, any>): void => {
    if (typeof window === "undefined" || !(window as any).gtag) return;
    
    try {
      (window as any).gtag("event", name, params);
    } catch (error) {
      console.error("Google Analytics event error:", error);
    }
  },
};

// Facebook Pixel implementation
const facebookPixel: AnalyticsService = {
  initialize: initializeFBPixel,
  
  trackPageView: (url: string): void => {
    if (typeof window === "undefined" || !(window as any).fbq) return;
    
    try {
      (window as any).fbq("track", "PageView");
    } catch (error) {
      console.error("Facebook Pixel tracking error:", error);
    }
  },
  
  trackEvent: (name: string, params?: Record<string, any>): void => {
    if (typeof window === "undefined" || !(window as any).fbq) return;
    
    try {
      (window as any).fbq("track", name, params);
    } catch (error) {
      console.error("Facebook Pixel event error:", error);
    }
  },
};

// Combined analytics service
export class Analytics {
  private services: AnalyticsService[] = [googleAnalytics, facebookPixel];
  private initialized = false;

  initialize(): void {
    if (this.initialized || typeof window === "undefined") return;
    
    this.services.forEach(service => service.initialize());
    this.initialized = true;
  }

  trackPageView(url: string): void {
    if (typeof window === "undefined") return;
    
    if (!this.initialized) {
      this.initialize();
    }
    
    this.services.forEach(service => service.trackPageView(url));
  }

  trackEvent(name: string, params?: Record<string, any>): void {
    if (typeof window === "undefined") return;
    
    if (!this.initialized) {
      this.initialize();
    }
    
    this.services.forEach(service => service.trackEvent(name, params));
  }
}

// Export a singleton instance
const analytics = new Analytics();
export default analytics;

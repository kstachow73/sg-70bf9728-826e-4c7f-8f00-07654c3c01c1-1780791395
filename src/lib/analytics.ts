
    
declare global {
  interface Window {
    dataLayer: any[];
    gtag: (...args: any[]) => void;
    fbq: (...args: any[]) => void;
  }
}

export interface AnalyticsEvent {
  category: string;
  action: string;
  label?: string;
  value?: number;
  nonInteraction?: boolean;
}

export interface PageView {
  path: string;
  title: string;
  referrer?: string;
}

class Analytics {
  private initialized = false;
  private gaId = "";
  private fbPixelId = "";
  
  init(gaId: string = "", fbPixelId: string = "") {
    if (typeof window === "undefined") return;
    
    this.gaId = gaId;
    this.fbPixelId = fbPixelId;
    
    if (gaId) {
      this.initGoogleAnalytics(gaId);
    }
    
    if (fbPixelId) {
      this.initFacebookPixel(fbPixelId);
    }
    
    this.initialized = true;
  }
  
  private initGoogleAnalytics(gaId: string) {
    const script = document.createElement("script");
    script.async = true;
    script.src = `https://www.googletagmanager.com/gtag/js?id=${gaId}`;
    document.head.appendChild(script);
    
    window.dataLayer = window.dataLayer || [];
    window.gtag = function gtag(...args: any[]) {
      window.dataLayer.push(args);
    };
    window.gtag("js", new Date());
    window.gtag("config", gaId, {
      send_page_view: false, 
    });
  }
  
  private initFacebookPixel(fbPixelId: string) {
    window.fbq = window.fbq || function(...args: any[]) {
      if (window.fbq.q) {
        window.fbq.q.push(args);
      } else {
        window.fbq.q = [args];
      }
    };
    
    const script = document.createElement("script");
    script.async = true;
    script.src = "https://connect.facebook.net/en_US/fbevents.js";
    document.head.appendChild(script);
    
    window.fbq("init", fbPixelId);
  }
  
  pageView({ path, title, referrer }: PageView) {
    if (!this.initialized || typeof window === "undefined") return;
    
    if (this.gaId && window.gtag) {
      window.gtag("event", "page_view", {
        page_path: path,
        page_title: title,
        page_location: window.location.href,
        referrer: referrer || document.referrer,
      });
    }
    
    if (this.fbPixelId && window.fbq) {
      window.fbq("track", "PageView");
    }
  }
  
  event({ category, action, label, value, nonInteraction = false }: AnalyticsEvent) {
    if (!this.initialized || typeof window === "undefined") return;
    
    if (this.gaId && window.gtag) {
      window.gtag("event", action, {
        event_category: category,
        event_label: label,
        value: value,
        non_interaction: nonInteraction,
      });
    }
    
    if (this.fbPixelId && window.fbq) {
      if (category === "Conversion" || category === "Lead") {
        window.fbq("track", action, {
          content_name: label,
          value: value,
          currency: "USD",
        });
      }
    }
  }
  
  timing(category: string, variable: string, value: number, label?: string) {
    if (!this.initialized || typeof window === "undefined") return;
    
    if (this.gaId && window.gtag) {
      window.gtag("event", "timing_complete", {
        name: variable,
        value: value,
        event_category: category,
        event_label: label,
      });
    }
  }
  
  exception(description: string, fatal: boolean = false) {
    if (!this.initialized || typeof window === "undefined") return;
    
    if (this.gaId && window.gtag) {
      window.gtag("event", "exception", {
        description: description,
        fatal: fatal,
      });
    }
  }
}

const analytics = new Analytics();

export default analytics;
  
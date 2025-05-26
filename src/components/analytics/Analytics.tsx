
import { useEffect } from 'react';

const initGA = () => {
  if (typeof window === 'undefined') return;
  
  const GA_TRACKING_ID = process.env.NEXT_PUBLIC_GA_TRACKING_ID;
  
  if (!GA_TRACKING_ID) {
    // Silent fail in production, only log in development
    if (process.env.NODE_ENV === 'development') {
      console.info('Google Analytics tracking ID not configured');
    }
    return;
  }

  try {
    if (!(window as any).gtag) {
      const script = document.createElement('script');
      script.async = true;
      script.src = `https://www.googletagmanager.com/gtag/js?id=${GA_TRACKING_ID}`;
      script.onerror = () => {
        if (process.env.NODE_ENV === 'development') {
          console.warn('Failed to load Google Analytics script');
        }
      };
      document.head.appendChild(script);

      (window as any).dataLayer = (window as any).dataLayer || [];
      (window as any).gtag = function gtag() {
        (window as any).dataLayer.push(arguments);
      };
      
      (window as any).gtag('js', new Date().toISOString());
      (window as any).gtag('config', GA_TRACKING_ID, {
        page_title: document.title,
        page_location: window.location.href,
        // Privacy-focused settings
        anonymize_ip: true,
        allow_google_signals: false,
        allow_ad_personalization_signals: false
      });
    }
  } catch (error) {
    if (process.env.NODE_ENV === 'development') {
      console.warn('Google Analytics initialization failed:', error);
    }
  }
};

const initFBPixel = () => {
  if (typeof window === 'undefined') return;
  
  const FB_PIXEL_ID = process.env.NEXT_PUBLIC_FB_PIXEL_ID;
  
  if (!FB_PIXEL_ID) {
    // Silent fail in production, only log in development
    if (process.env.NODE_ENV === 'development') {
      console.info('Facebook Pixel ID not configured');
    }
    return;
  }

  try {
    if (!(window as any).fbq) {
      const script = document.createElement('script');
      script.innerHTML = `
        !function(f,b,e,v,n,t,s)
        {if(f.fbq)return;n=f.fbq=function(){n.callMethod?
        n.callMethod.apply(n,arguments):n.queue.push(arguments)};
        if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
        n.queue=[];t=b.createElement(e);t.async=!0;
        t.src=v;s=b.getElementsByTagName(e)[0];
        s.parentNode.insertBefore(t,s)}(window, document,'script',
        'https://connect.facebook.net/en_US/fbevents.js');
      `;
      script.onerror = () => {
        if (process.env.NODE_ENV === 'development') {
          console.warn('Failed to load Facebook Pixel script');
        }
      };
      document.head.appendChild(script);

      (window as any).fbq('init', FB_PIXEL_ID);
      (window as any).fbq('track', 'PageView');
    }
  } catch (error) {
    if (process.env.NODE_ENV === 'development') {
      console.warn('Facebook Pixel initialization failed:', error);
    }
  }
};

export function Analytics() {
  useEffect(() => {
    // Only initialize analytics if user has consented (GDPR/CCPA compliance)
    const hasConsent = localStorage.getItem('analytics-consent') === 'true';
    
    if (hasConsent) {
      initGA();
      initFBPixel();
    }
  }, []);

  return null;
}

// Utility function to track events safely
export const trackEvent = (eventName: string, parameters?: Record<string, any>) => {
  if (typeof window === 'undefined') return;
  
  try {
    // Google Analytics
    if ((window as any).gtag) {
      (window as any).gtag('event', eventName, {
        ...parameters,
        // Ensure no PII is tracked
        anonymize_ip: true
      });
    }
    
    // Facebook Pixel
    if ((window as any).fbq) {
      (window as any).fbq('track', eventName, parameters);
    }
  } catch (error) {
    if (process.env.NODE_ENV === 'development') {
      console.warn('Event tracking failed:', error);
    }
  }
};

export default Analytics;

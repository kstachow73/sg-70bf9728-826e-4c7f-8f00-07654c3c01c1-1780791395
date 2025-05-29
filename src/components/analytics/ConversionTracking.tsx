
import { useEffect, useCallback } from 'react';
import { useRouter } from 'next/router';

interface ConversionEvent {
  event: string;
  category: string;
  action: string;
  label?: string;
  value?: number;
  custom_parameters?: Record<string, any>;
}

export default function ConversionTracking() {
  const router = useRouter();

  // Track page views
  useEffect(() => {
    const handleRouteChange = (url: string) => {
      trackPageView(url);
    };

    router.events.on('routeChangeComplete', handleRouteChange);
    return () => {
      router.events.off('routeChangeComplete', handleRouteChange);
    };
  }, [router.events]);

  // Track page view
  const trackPageView = (url: string) => {
    if (typeof window !== 'undefined' && window.gtag) {
      window.gtag('config', process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID || '', {
        page_path: url,
      });
    }
  };

  return null;
}

// Conversion tracking utilities
export const trackConversion = (event: ConversionEvent) => {
  // Google Analytics 4
  if (typeof window !== 'undefined' && window.gtag) {
    window.gtag('event', event.action, {
      event_category: event.category,
      event_label: event.label,
      value: event.value,
      ...event.custom_parameters
    });
  }

  // Facebook Pixel
  if (typeof window !== 'undefined' && window.fbq) {
    window.fbq('track', event.event, {
      content_category: event.category,
      content_name: event.label,
      value: event.value,
      currency: 'USD'
    });
  }

  // Custom analytics endpoint
  if (typeof window !== 'undefined') {
    fetch('/api/analytics/conversion', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        ...event,
        timestamp: Date.now(),
        url: window.location.href,
        referrer: document.referrer,
        user_agent: navigator.userAgent
      })
    }).catch(() => {
      // Silently fail if analytics endpoint is not available
    });
  }
};

// Specific conversion tracking functions
export const trackAppointmentScheduled = (method: string = 'unknown') => {
  trackConversion({
    event: 'Schedule',
    category: 'Appointment',
    action: 'appointment_scheduled',
    label: method,
    value: 1,
    custom_parameters: {
      conversion_type: 'lead',
      lead_source: method
    }
  });
};

export const trackContactFormSubmitted = (formType: string = 'contact') => {
  trackConversion({
    event: 'Lead',
    category: 'Contact',
    action: 'form_submitted',
    label: formType,
    value: 1,
    custom_parameters: {
      conversion_type: 'lead',
      form_type: formType
    }
  });
};

export const trackPhoneCallClicked = () => {
  trackConversion({
    event: 'Contact',
    category: 'Phone',
    action: 'phone_clicked',
    label: 'header_phone',
    value: 1,
    custom_parameters: {
      conversion_type: 'engagement',
      contact_method: 'phone'
    }
  });
};

export const trackResourceDownloaded = (resourceName: string) => {
  trackConversion({
    event: 'Download',
    category: 'Resource',
    action: 'resource_downloaded',
    label: resourceName,
    value: 1,
    custom_parameters: {
      conversion_type: 'engagement',
      resource_type: 'download'
    }
  });
};

export const trackAssessmentCompleted = (assessmentType: string, score?: number) => {
  trackConversion({
    event: 'Complete',
    category: 'Assessment',
    action: 'assessment_completed',
    label: assessmentType,
    value: score,
    custom_parameters: {
      conversion_type: 'engagement',
      assessment_type: assessmentType,
      score: score
    }
  });
};

export const trackVideoWatched = (videoTitle: string, duration: number) => {
  trackConversion({
    event: 'Video',
    category: 'Engagement',
    action: 'video_watched',
    label: videoTitle,
    value: duration,
    custom_parameters: {
      conversion_type: 'engagement',
      video_title: videoTitle,
      watch_duration: duration
    }
  });
};

export const trackServicePageViewed = (serviceName: string) => {
  trackConversion({
    event: 'View',
    category: 'Service',
    action: 'service_viewed',
    label: serviceName,
    value: 1,
    custom_parameters: {
      conversion_type: 'interest',
      service_type: serviceName
    }
  });
};

export const trackNewsletterSignup = () => {
  trackConversion({
    event: 'Subscribe',
    category: 'Newsletter',
    action: 'newsletter_signup',
    label: 'footer_newsletter',
    value: 1,
    custom_parameters: {
      conversion_type: 'lead',
      signup_location: 'footer'
    }
  });
};

// Enhanced tracking with user journey
export const trackUserJourney = (step: string, data?: Record<string, any>) => {
  const journeyData = {
    step,
    timestamp: Date.now(),
    url: typeof window !== 'undefined' ? window.location.href : '',
    ...data
  };

  // Store in session storage for journey analysis
  if (typeof window !== 'undefined') {
    const existingJourney = JSON.parse(sessionStorage.getItem('user_journey') || '[]');
    existingJourney.push(journeyData);
    sessionStorage.setItem('user_journey', JSON.stringify(existingJourney));
  }

  trackConversion({
    event: 'Journey',
    category: 'User Journey',
    action: 'step_completed',
    label: step,
    value: 1,
    custom_parameters: journeyData
  });
};

// A/B testing support
export const trackABTest = (testName: string, variant: string, converted: boolean = false) => {
  trackConversion({
    event: converted ? 'Convert' : 'View',
    category: 'AB Test',
    action: converted ? 'ab_test_converted' : 'ab_test_viewed',
    label: `${testName}_${variant}`,
    value: converted ? 1 : 0,
    custom_parameters: {
      test_name: testName,
      variant: variant,
      converted: converted
    }
  });
};

// Hook for conversion tracking
export const useConversionTracking = () => {
  const trackEvent = useCallback((event: ConversionEvent) => {
    trackConversion(event);
  }, []);

  const trackAppointment = useCallback((method: string) => {
    trackAppointmentScheduled(method);
  }, []);

  const trackContact = useCallback((formType: string) => {
    trackContactFormSubmitted(formType);
  }, []);

  const trackPhone = useCallback(() => {
    trackPhoneCallClicked();
  }, []);

  return {
    trackEvent,
    trackAppointment,
    trackContact,
    trackPhone,
    trackResourceDownloaded,
    trackAssessmentCompleted,
    trackVideoWatched,
    trackServicePageViewed,
    trackNewsletterSignup,
    trackUserJourney,
    trackABTest
  };
};

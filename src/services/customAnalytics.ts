import { supabase } from "@/integrations/supabase/client";

interface AnalyticsEvent {
  event_type: string;
  event_category: string;
  event_action: string;
  event_label?: string;
  event_value?: number;
  page_url: string;
  page_title: string;
  user_agent: string;
  referrer: string;
  timestamp: string;
  session_id: string;
  user_id?: string;
  custom_data?: Record<string, any>;
}

interface PageView {
  page_url: string;
  page_title: string;
  referrer: string;
  user_agent: string;
  timestamp: string;
  session_id: string;
  user_id?: string;
  time_on_page?: number;
}

class CustomAnalytics {
  private sessionId: string;
  private startTime: number;
  private lastPageView: string | null = null;

  constructor() {
    this.sessionId = this.generateSessionId();
    this.startTime = Date.now();
    
    // Initialize session tracking
    if (typeof window !== 'undefined') {
      this.initializeTracking();
    }
  }

  private generateSessionId(): string {
    return `session_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
  }

  private initializeTracking() {
    // Track page visibility changes
    document.addEventListener('visibilitychange', () => {
      if (document.visibilityState === 'hidden') {
        this.trackPageExit();
      }
    });

    // Track page unload
    window.addEventListener('beforeunload', () => {
      this.trackPageExit();
    });

    // Track scroll depth
    this.trackScrollDepth();
    
    // Track time on page
    this.trackTimeOnPage();
  }

  // Core tracking methods
  async trackEvent(event: Omit<AnalyticsEvent, 'timestamp' | 'session_id' | 'page_url' | 'page_title' | 'user_agent' | 'referrer'>) {
    const analyticsEvent: AnalyticsEvent = {
      ...event,
      page_url: window.location.href,
      page_title: document.title,
      user_agent: navigator.userAgent,
      referrer: document.referrer,
      timestamp: new Date().toISOString(),
      session_id: this.sessionId
    };

    // Store locally first for offline support
    this.storeEventLocally(analyticsEvent);

    // Try to send to Supabase
    try {
      await supabase.from('analytics_events').insert([analyticsEvent]);
    } catch (error) {
      console.log('Analytics event stored locally for later sync');
    }
  }

  async trackPageView(url?: string) {
    const pageView: PageView = {
      page_url: url || window.location.href,
      page_title: document.title,
      referrer: document.referrer,
      user_agent: navigator.userAgent,
      timestamp: new Date().toISOString(),
      session_id: this.sessionId
    };

    // Calculate time on previous page
    if (this.lastPageView) {
      const timeOnPage = Date.now() - this.startTime;
      await this.updateTimeOnPage(this.lastPageView, timeOnPage);
    }

    this.lastPageView = pageView.page_url;
    this.startTime = Date.now();

    // Store locally first
    this.storePageViewLocally(pageView);

    // Try to send to Supabase
    try {
      await supabase.from('analytics_pageviews').insert([pageView]);
    } catch (error) {
      console.log('Page view stored locally for later sync');
    }
  }

  // Specific tracking methods
  trackAppointmentScheduled(method: string) {
    this.trackEvent({
      event_type: 'conversion',
      event_category: 'appointment',
      event_action: 'scheduled',
      event_label: method,
      event_value: 1,
      custom_data: { conversion_type: 'lead', method }
    });
  }

  trackContactFormSubmitted(formType: string) {
    this.trackEvent({
      event_type: 'conversion',
      event_category: 'contact',
      event_action: 'form_submitted',
      event_label: formType,
      event_value: 1,
      custom_data: { conversion_type: 'lead', form_type: formType }
    });
  }

  trackPhoneClicked() {
    this.trackEvent({
      event_type: 'engagement',
      event_category: 'contact',
      event_action: 'phone_clicked',
      event_label: 'header_phone',
      event_value: 1,
      custom_data: { contact_method: 'phone' }
    });
  }

  trackResourceDownload(resourceName: string) {
    this.trackEvent({
      event_type: 'engagement',
      event_category: 'resource',
      event_action: 'downloaded',
      event_label: resourceName,
      event_value: 1,
      custom_data: { resource_type: 'download' }
    });
  }

  trackAssessmentCompleted(assessmentType: string, score?: number) {
    this.trackEvent({
      event_type: 'engagement',
      event_category: 'assessment',
      event_action: 'completed',
      event_label: assessmentType,
      event_value: score,
      custom_data: { assessment_type: assessmentType, score }
    });
  }

  trackVideoWatched(videoTitle: string, duration: number) {
    this.trackEvent({
      event_type: 'engagement',
      event_category: 'video',
      event_action: 'watched',
      event_label: videoTitle,
      event_value: duration,
      custom_data: { video_title: videoTitle, watch_duration: duration }
    });
  }

  trackServiceViewed(serviceName: string) {
    this.trackEvent({
      event_type: 'interest',
      event_category: 'service',
      event_action: 'viewed',
      event_label: serviceName,
      event_value: 1,
      custom_data: { service_type: serviceName }
    });
  }

  trackNewsletterSignup() {
    this.trackEvent({
      event_type: 'conversion',
      event_category: 'newsletter',
      event_action: 'signup',
      event_label: 'footer_newsletter',
      event_value: 1,
      custom_data: { conversion_type: 'lead', signup_location: 'footer' }
    });
  }

  // Advanced tracking features
  private trackScrollDepth() {
    let maxScroll = 0;
    const trackingPoints = [25, 50, 75, 100];
    const tracked = new Set<number>();

    const handleScroll = () => {
      const scrollPercent = Math.round(
        (window.scrollY / (document.documentElement.scrollHeight - window.innerHeight)) * 100
      );
      
      maxScroll = Math.max(maxScroll, scrollPercent);

      trackingPoints.forEach(point => {
        if (scrollPercent >= point && !tracked.has(point)) {
          tracked.add(point);
          this.trackEvent({
            event_type: 'engagement',
            event_category: 'scroll',
            event_action: 'depth',
            event_label: `${point}%`,
            event_value: point,
            custom_data: { scroll_depth: point }
          });
        }
      });
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
  }

  private trackTimeOnPage() {
    // Track time milestones
    const milestones = [30, 60, 120, 300]; // seconds
    const tracked = new Set<number>();

    milestones.forEach(milestone => {
      setTimeout(() => {
        if (!tracked.has(milestone)) {
          tracked.add(milestone);
          this.trackEvent({
            event_type: 'engagement',
            event_category: 'time',
            event_action: 'milestone',
            event_label: `${milestone}s`,
            event_value: milestone,
            custom_data: { time_milestone: milestone }
          });
        }
      }, milestone * 1000);
    });
  }

  private trackPageExit() {
    if (this.lastPageView) {
      const timeOnPage = Date.now() - this.startTime;
      this.updateTimeOnPage(this.lastPageView, timeOnPage);
    }
  }

  private async updateTimeOnPage(pageUrl: string, timeOnPage: number) {
    try {
      await supabase
        .from('analytics_pageviews')
        .update({ time_on_page: timeOnPage })
        .eq('page_url', pageUrl)
        .eq('session_id', this.sessionId);
    } catch (error) {
      // Store locally for later sync
      const updateData = { pageUrl, timeOnPage, sessionId: this.sessionId };
      this.storeUpdateLocally('time_on_page_updates', updateData);
    }
  }

  // Local storage for offline support
  private storeEventLocally(event: AnalyticsEvent) {
    if (typeof window === 'undefined') return;
    
    const stored = JSON.parse(localStorage.getItem('pending_analytics_events') || '[]');
    stored.push(event);
    localStorage.setItem('pending_analytics_events', JSON.stringify(stored));
  }

  private storePageViewLocally(pageView: PageView) {
    if (typeof window === 'undefined') return;
    
    const stored = JSON.parse(localStorage.getItem('pending_pageviews') || '[]');
    stored.push(pageView);
    localStorage.setItem('pending_pageviews', JSON.stringify(stored));
  }

  private storeUpdateLocally(type: string, data: any) {
    if (typeof window === 'undefined') return;
    
    const stored = JSON.parse(localStorage.getItem(`pending_${type}`) || '[]');
    stored.push(data);
    localStorage.setItem(`pending_${type}`, JSON.stringify(stored));
  }

  // Sync offline data
  async syncOfflineData() {
    if (typeof window === 'undefined') return;

    try {
      // Sync events
      const pendingEvents = JSON.parse(localStorage.getItem('pending_analytics_events') || '[]');
      if (pendingEvents.length > 0) {
        await supabase.from('analytics_events').insert(pendingEvents);
        localStorage.removeItem('pending_analytics_events');
      }

      // Sync page views
      const pendingPageViews = JSON.parse(localStorage.getItem('pending_pageviews') || '[]');
      if (pendingPageViews.length > 0) {
        await supabase.from('analytics_pageviews').insert(pendingPageViews);
        localStorage.removeItem('pending_pageviews');
      }

      // Sync time on page updates
      const pendingUpdates = JSON.parse(localStorage.getItem('pending_time_on_page_updates') || '[]');
      for (const update of pendingUpdates) {
        await supabase
          .from('analytics_pageviews')
          .update({ time_on_page: update.timeOnPage })
          .eq('page_url', update.pageUrl)
          .eq('session_id', update.sessionId);
      }
      if (pendingUpdates.length > 0) {
        localStorage.removeItem('pending_time_on_page_updates');
      }

      console.log('Offline analytics data synced successfully');
    } catch (error) {
      console.log('Failed to sync offline analytics data:', error);
    }
  }

  // Analytics dashboard data
  async getAnalyticsSummary(days: number = 30) {
    const startDate = new Date();
    startDate.setDate(startDate.getDate() - days);

    try {
      const { data: events } = await supabase
        .from('analytics_events')
        .select('*')
        .gte('timestamp', startDate.toISOString());

      const { data: pageViews } = await supabase
        .from('analytics_pageviews')
        .select('*')
        .gte('timestamp', startDate.toISOString());

      return {
        totalEvents: events?.length || 0,
        totalPageViews: pageViews?.length || 0,
        uniqueSessions: new Set(events?.map(e => e.session_id)).size,
        topPages: this.getTopPages(pageViews || []),
        conversionEvents: events?.filter(e => e.event_type === 'conversion').length || 0,
        engagementEvents: events?.filter(e => e.event_type === 'engagement').length || 0
      };
    } catch (error) {
      console.error('Failed to get analytics summary:', error);
      return null;
    }
  }

  private getTopPages(pageViews: PageView[]) {
    const pageCounts = pageViews.reduce((acc, pv) => {
      acc[pv.page_url] = (acc[pv.page_url] || 0) + 1;
      return acc;
    }, {} as Record<string, number>);

    return Object.entries(pageCounts)
      .sort(([,a], [,b]) => b - a)
      .slice(0, 10)
      .map(([url, count]) => ({ url, count }));
  }
}

// Create singleton instance
export const customAnalytics = new CustomAnalytics();

// Initialize sync on page load
if (typeof window !== 'undefined') {
  window.addEventListener('load', () => {
    customAnalytics.syncOfflineData();
  });

  // Sync periodically
  setInterval(() => {
    customAnalytics.syncOfflineData();
  }, 5 * 60 * 1000); // Every 5 minutes
}

export default customAnalytics;
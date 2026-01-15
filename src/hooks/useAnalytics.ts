import { useCallback } from 'react';

interface TrackEventOptions {
  category: string;
  action: string;
  label?: string;
  value?: number;
  metadata?: Record<string, unknown>;
}

export const useAnalytics = () => {
  const trackEvent = useCallback((options: TrackEventOptions) => {
    const { category, action, label, value, metadata } = options;
    
    // Log to console in development
    if (import.meta.env.DEV) {
      console.log('[Analytics Event]', {
        category,
        action,
        label,
        value,
        metadata,
        timestamp: new Date().toISOString(),
      });
    }

    // Store events for later processing
    const events = JSON.parse(localStorage.getItem('analytics_events') || '[]');
    events.push({
      category,
      action,
      label,
      value,
      metadata,
      timestamp: new Date().toISOString(),
      url: window.location.href,
    });
    localStorage.setItem('analytics_events', JSON.stringify(events.slice(-100))); // Keep last 100 events

    // Future: Send to backend analytics endpoint
    // await fetch('/api/analytics', { method: 'POST', body: JSON.stringify(options) });
  }, []);

  const trackCTAClick = useCallback((ctaType: 'login' | 'signup' | 'get-started', location: string) => {
    trackEvent({
      category: 'CTA',
      action: 'click',
      label: ctaType,
      metadata: { location },
    });
  }, [trackEvent]);

  const trackPageView = useCallback((pageName: string) => {
    trackEvent({
      category: 'Page',
      action: 'view',
      label: pageName,
    });
  }, [trackEvent]);

  return {
    trackEvent,
    trackCTAClick,
    trackPageView,
  };
};

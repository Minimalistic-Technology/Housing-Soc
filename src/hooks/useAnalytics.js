// Custom Analytics Hook
// Tracks user interactions and sends events to analytics service

import { useCallback } from 'react';

/**
 * Analytics hook for tracking user events
 * Supports multiple analytics providers (Segment, Google Analytics, Mixpanel, etc.)
 * 
 * @returns {Object} Analytics methods
 */
export const useAnalytics = () => {
  /**
   * Track a custom event
   * @param {string} eventName - Name of the event to track
   * @param {Object} properties - Additional properties for the event
   */
  const trackEvent = useCallback((eventName, properties = {}) => {
    const event = {
      event: eventName,
      properties: {
        ...properties,
        timestamp: new Date().toISOString(),
        url: window.location.href,
        userAgent: navigator.userAgent,
        viewport: {
          width: window.innerWidth,
          height: window.innerHeight
        }
      }
    };
    
    // Log to console in development
    if (process.env.NODE_ENV === 'development') {
      console.log('📊 Analytics Event:', event);
    }
    
    // Send to Segment (if available)
    if (window.analytics && typeof window.analytics.track === 'function') {
      window.analytics.track(eventName, properties);
    }
    
    // Send to Google Analytics 4 (if available)
    if (window.gtag && typeof window.gtag === 'function') {
      window.gtag('event', eventName, properties);
    }
    
    // Send to Mixpanel (if available)
    if (window.mixpanel && typeof window.mixpanel.track === 'function') {
      window.mixpanel.track(eventName, properties);
    }
    
    // Send to custom backend API endpoint
    sendToBackend(event);
  }, []);
  
  /**
   * Track page view
   * @param {string} pageName - Name/path of the page
   */
  const trackPageView = useCallback((pageName) => {
    trackEvent('page_view', {
      page: pageName,
      title: document.title,
      referrer: document.referrer
    });
  }, [trackEvent]);
  
  /**
   * Track CTA click specifically
   * @param {string} ctaName - Name/identifier of the CTA
   * @param {string} destination - Where the CTA leads
   */
  const trackCTAClick = useCallback((ctaName, destination) => {
    trackEvent('cta_click', {
      cta: ctaName,
      destination: destination,
      section: getCurrentSection()
    });
  }, [trackEvent]);
  
  /**
   * Track form submission
   * @param {string} formName - Name of the form
   * @param {boolean} success - Whether submission was successful
   */
  const trackFormSubmit = useCallback((formName, success = true) => {
    trackEvent('form_submit', {
      form: formName,
      success: success
    });
  }, [trackEvent]);
  
  /**
   * Track error
   * @param {string} errorMessage - Error message
   * @param {Object} context - Additional error context
   */
  const trackError = useCallback((errorMessage, context = {}) => {
    trackEvent('error', {
      message: errorMessage,
      ...context
    });
  }, [trackEvent]);
  
  return {
    trackEvent,
    trackPageView,
    trackCTAClick,
    trackFormSubmit,
    trackError
  };
};

/**
 * Send event to backend API
 * @param {Object} event - Event object to send
 */
const sendToBackend = async (event) => {
  try {
    // Only send to backend in production or if API is available
    const apiUrl = process.env.REACT_APP_API_URL || '';
    
    if (!apiUrl) {
      return; // Skip if no API URL configured
    }
    
    const response = await fetch(`${apiUrl}/api/analytics/event`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(event),
      // Don't wait for response to avoid blocking UI
      keepalive: true
    });
    
    if (!response.ok) {
      console.warn('Failed to send analytics event to backend');
    }
  } catch (error) {
    // Silently fail - analytics should never break the app
    if (process.env.NODE_ENV === 'development') {
      console.warn('Analytics backend error:', error);
    }
  }
};

/**
 * Get current section of page based on scroll position
 * @returns {string} Section name
 */
const getCurrentSection = () => {
  const sections = ['hero', 'features', 'testimonials', 'footer'];
  const scrollPosition = window.scrollY + window.innerHeight / 2;
  
  for (const sectionName of sections) {
    const element = document.getElementById(sectionName);
    if (element) {
      const rect = element.getBoundingClientRect();
      const elementTop = rect.top + window.scrollY;
      const elementBottom = elementTop + rect.height;
      
      if (scrollPosition >= elementTop && scrollPosition <= elementBottom) {
        return sectionName;
      }
    }
  }
  
  return 'unknown';
};

export default useAnalytics;
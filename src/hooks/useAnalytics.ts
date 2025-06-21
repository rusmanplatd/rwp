import { useEffect, useRef } from 'react';
import { useLocation } from 'react-router-dom';
import * as analytics from '../lib/analytics';

interface UseAnalyticsOptions {
  trackPageView?: boolean;
  trackScrollDepth?: boolean;
  trackTimeSpent?: boolean;
}

/**
 * Hook to track analytics events
 * 
 * @param pageName Custom page name (defaults to pathname)
 * @param options Configuration options
 * @returns Analytics tracking functions
 */
export function useAnalytics(
  pageName?: string,
  options: UseAnalyticsOptions = {
    trackPageView: true,
    trackScrollDepth: true,
    trackTimeSpent: true,
  }
) {
  const location = useLocation();
  const pageNameRef = useRef<string>(pageName || location.pathname);
  const scrollListenerRef = useRef<(() => void) | undefined>(undefined);
  
  // Track page view on mount and route change
  useEffect(() => {
    // Update page name if not explicitly provided
    if (!pageName) {
      pageNameRef.current = location.pathname;
    }
    
    // Track page view
    if (options.trackPageView !== false) {
      analytics.trackPageView(pageNameRef.current, {
        search_query: new URLSearchParams(location.search).toString(),
        referrer: document.referrer,
      });
    }
    
    // Start time tracking
    if (options.trackTimeSpent !== false) {
      analytics.startTimeTracking();
    }
    
    // Setup scroll depth tracking
    if (options.trackScrollDepth !== false) {
      const handleScroll = () => {
        const scrollTop = window.scrollY;
        const documentHeight = document.documentElement.scrollHeight;
        const windowHeight = window.innerHeight;
        const scrollPercentage = (scrollTop / (documentHeight - windowHeight)) * 100;
        
        analytics.trackScrollDepth(Math.round(scrollPercentage));
      };
      
      // Throttle scroll events
      const throttleScroll = () => {
        let lastScrollTime = 0;
        const throttleMs = 2000; // Only track every 2 seconds max
        
        return () => {
          const now = Date.now();
          if (now - lastScrollTime > throttleMs) {
            lastScrollTime = now;
            handleScroll();
          }
        };
      };
      
      scrollListenerRef.current = throttleScroll();
      window.addEventListener('scroll', scrollListenerRef.current);
    }
    
    // Cleanup function
    return () => {
      // Track time spent when unmounting
      if (options.trackTimeSpent !== false) {
        analytics.trackTimeSpent(pageNameRef.current);
      }
      
      // Remove scroll listener
      if (options.trackScrollDepth !== false && scrollListenerRef.current) {
        window.removeEventListener('scroll', scrollListenerRef.current);
      }
    };
  }, [location, pageName, options.trackPageView, options.trackScrollDepth, options.trackTimeSpent]);
  
  // Return tracking functions for component use
  return {
    trackButtonClick: (buttonName: string, additionalParams?: Record<string, unknown>) => {
      analytics.trackButtonClick(buttonName, pageNameRef.current, additionalParams);
    },
    trackContentView: (contentType: string, contentId: string, contentName: string) => {
      analytics.trackContentView(contentType, contentId, contentName);
    },
    trackFormSubmit: (formName: string, formSuccess: boolean, additionalParams?: Record<string, unknown>) => {
      analytics.trackFormSubmit(formName, formSuccess, additionalParams);
    },
    trackFormError: (formName: string, errorField: string, errorMessage: string) => {
      analytics.trackFormError(formName, errorField, errorMessage);
    },
    trackError: (errorType: string, errorMessage: string) => {
      analytics.trackError(errorType, errorMessage, pageNameRef.current);
    },
    trackProjectView: (projectId: string, projectName: string) => {
      analytics.trackProjectView(projectId, projectName);
    },
    // Expose other tracking functions as needed
  };
} 
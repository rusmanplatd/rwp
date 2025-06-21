import React, { createContext, useContext, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import * as analytics from './analytics';

// Analytics context type
interface AnalyticsContextType {
  trackButtonClick: (buttonName: string, additionalParams?: Record<string, unknown>) => void;
  trackContentView: (contentType: string, contentId: string, contentName: string) => void;
  trackProjectView: (projectId: string, projectName: string) => void;
  trackError: (errorType: string, errorMessage: string, errorLocation: string) => void;
  trackApiError: (endpoint: string, errorCode: string | number, errorMessage: string) => void;
}

// Create context with default values
const AnalyticsContext = createContext<AnalyticsContextType>({
  trackButtonClick: () => {},
  trackContentView: () => {},
  trackProjectView: () => {},
  trackError: () => {},
  trackApiError: () => {},
});

// Analytics provider props
interface AnalyticsProviderProps {
  children: React.ReactNode;
}

/**
 * Analytics Provider component
 * Provides analytics tracking functions throughout the app
 */
export function AnalyticsProvider({ children }: AnalyticsProviderProps) {
  const location = useLocation();
  
  // Track page views on route changes
  useEffect(() => {
    // Track page view
    analytics.trackPageView(location.pathname, {
      search_query: new URLSearchParams(location.search).toString(),
      referrer: document.referrer,
    });
    
    // Start time tracking
    analytics.startTimeTracking();
    
    // Setup scroll depth tracking
    const handleScroll = () => {
      const scrollTop = window.scrollY;
      const documentHeight = document.documentElement.scrollHeight;
      const windowHeight = window.innerHeight;
      const scrollPercentage = (scrollTop / (documentHeight - windowHeight)) * 100;
      
      analytics.trackScrollDepth(Math.round(scrollPercentage));
    };
    
    // Throttle scroll events
    let lastScrollTime = 0;
    const throttleMs = 2000; // Only track every 2 seconds max
    
    const throttledScrollHandler = () => {
      const now = Date.now();
      if (now - lastScrollTime > throttleMs) {
        lastScrollTime = now;
        handleScroll();
      }
    };
    
    window.addEventListener('scroll', throttledScrollHandler);
    
    // Cleanup function
    return () => {
      // Track time spent when unmounting
      analytics.trackTimeSpent(location.pathname);
      
      // Remove scroll listener
      window.removeEventListener('scroll', throttledScrollHandler);
    };
  }, [location]);
  
  // Context value with tracking functions
  const contextValue: AnalyticsContextType = {
    trackButtonClick: (buttonName, additionalParams) => {
      analytics.trackButtonClick(buttonName, location.pathname, additionalParams);
    },
    trackContentView: (contentType, contentId, contentName) => {
      analytics.trackContentView(contentType, contentId, contentName);
    },
    trackProjectView: (projectId, projectName) => {
      analytics.trackProjectView(projectId, projectName);
    },
    trackError: (errorType, errorMessage, errorLocation) => {
      analytics.trackError(errorType, errorMessage, errorLocation);
    },
    trackApiError: (endpoint, errorCode, errorMessage) => {
      analytics.trackApiError(endpoint, errorCode, errorMessage);
    },
  };
  
  return (
    <AnalyticsContext.Provider value={contextValue}>
      {children}
    </AnalyticsContext.Provider>
  );
}

/**
 * Hook to use analytics context
 * @returns Analytics tracking functions
 */
export function useAnalyticsContext() {
  const context = useContext(AnalyticsContext);
  
  if (!context) {
    throw new Error('useAnalyticsContext must be used within an AnalyticsProvider');
  }
  
  return context;
} 
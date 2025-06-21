import { logEvent } from './firebase';

// Define event categories
export const EventCategory = {
  NAVIGATION: 'navigation',
  ENGAGEMENT: 'engagement',
  CONVERSION: 'conversion',
  ERROR: 'error',
  PERFORMANCE: 'performance',
  USER: 'user',
} as const;

// Define common events
export const Events = {
  // Navigation events
  PAGE_VIEW: 'page_view',
  SECTION_VIEW: 'section_view',
  MENU_OPEN: 'menu_open',
  MENU_CLOSE: 'menu_close',
  LINK_CLICK: 'link_click',
  
  // Engagement events
  CONTENT_VIEW: 'content_view',
  SCROLL_DEPTH: 'scroll_depth',
  TIME_SPENT: 'time_spent',
  BUTTON_CLICK: 'button_click',
  FORM_INTERACTION: 'form_interaction',
  DOWNLOAD: 'download',
  SHARE: 'share',
  
  // Conversion events
  FORM_SUBMIT: 'form_submit',
  CONTACT_REQUEST: 'contact_request',
  PROJECT_VIEW: 'project_view',
  
  // Error events
  ERROR: 'error',
  FORM_ERROR: 'form_error',
  API_ERROR: 'api_error',
  
  // Performance events
  PAGE_LOAD: 'page_load',
  RESOURCE_LOAD: 'resource_load',
  PERFORMANCE: 'performance',
  
  // User events
  THEME_CHANGE: 'theme_change',
  LANGUAGE_CHANGE: 'language_change',
  PREFERENCE_CHANGE: 'preference_change',
} as const;

// Track page views
export const trackPageView = (pageName: string, pageParams?: Record<string, unknown>) => {
  logEvent(Events.PAGE_VIEW, {
    page_name: pageName,
    page_path: window.location.pathname,
    page_url: window.location.href,
    ...pageParams,
  });
};

// Track button clicks
export const trackButtonClick = (buttonName: string, buttonLocation: string, additionalParams?: Record<string, unknown>) => {
  logEvent(Events.BUTTON_CLICK, {
    button_name: buttonName,
    button_location: buttonLocation,
    category: EventCategory.ENGAGEMENT,
    ...additionalParams,
  });
};

// Track form submissions
export const trackFormSubmit = (formName: string, formSuccess: boolean, additionalParams?: Record<string, unknown>) => {
  logEvent(Events.FORM_SUBMIT, {
    form_name: formName,
    form_success: formSuccess,
    category: EventCategory.CONVERSION,
    ...additionalParams,
  });
};

// Track form errors
export const trackFormError = (formName: string, errorField: string, errorMessage: string) => {
  logEvent(Events.FORM_ERROR, {
    form_name: formName,
    error_field: errorField,
    error_message: errorMessage,
    category: EventCategory.ERROR,
  });
};

// Track content views (blog posts, projects, etc.)
export const trackContentView = (contentType: string, contentId: string, contentName: string) => {
  logEvent(Events.CONTENT_VIEW, {
    content_type: contentType,
    content_id: contentId,
    content_name: contentName,
    category: EventCategory.ENGAGEMENT,
  });
};

// Track project views
export const trackProjectView = (projectId: string, projectName: string) => {
  logEvent(Events.PROJECT_VIEW, {
    project_id: projectId,
    project_name: projectName,
    category: EventCategory.CONVERSION,
  });
};

// Track theme changes
export const trackThemeChange = (newTheme: string) => {
  logEvent(Events.THEME_CHANGE, {
    theme: newTheme,
    category: EventCategory.USER,
  });
};

// Track language changes
export const trackLanguageChange = (newLanguage: string) => {
  logEvent(Events.LANGUAGE_CHANGE, {
    language: newLanguage,
    category: EventCategory.USER,
  });
};

// Track errors
export const trackError = (errorType: string, errorMessage: string, errorLocation: string) => {
  logEvent(Events.ERROR, {
    error_type: errorType,
    error_message: errorMessage,
    error_location: errorLocation,
    category: EventCategory.ERROR,
  });
};

// Track API errors
export const trackApiError = (endpoint: string, errorCode: string | number, errorMessage: string) => {
  logEvent(Events.API_ERROR, {
    endpoint,
    error_code: errorCode,
    error_message: errorMessage,
    category: EventCategory.ERROR,
  });
};

// Track performance metrics
export const trackPerformance = (metricName: string, value: number, additionalParams?: Record<string, unknown>) => {
  logEvent(Events.PERFORMANCE, {
    metric_name: metricName,
    value,
    category: EventCategory.PERFORMANCE,
    ...additionalParams,
  });
};

// Track scroll depth
export const trackScrollDepth = (depth: number, pageUrl: string = window.location.href) => {
  // Only track at specific thresholds (25%, 50%, 75%, 90%)
  const thresholds = [25, 50, 75, 90];
  const nearestThreshold = thresholds.find(threshold => depth <= threshold);
  
  if (nearestThreshold) {
    logEvent(Events.SCROLL_DEPTH, {
      depth_percentage: nearestThreshold,
      page_url: pageUrl,
      category: EventCategory.ENGAGEMENT,
    });
  }
};

// Track time spent on page
let pageEnterTime = Date.now();

export const startTimeTracking = () => {
  pageEnterTime = Date.now();
};

export const trackTimeSpent = (pageName: string = window.location.pathname) => {
  const timeSpentMs = Date.now() - pageEnterTime;
  const timeSpentSeconds = Math.floor(timeSpentMs / 1000);
  
  // Only track if the user spent at least 5 seconds on the page
  if (timeSpentSeconds >= 5) {
    logEvent(Events.TIME_SPENT, {
      page_name: pageName,
      time_seconds: timeSpentSeconds,
      category: EventCategory.ENGAGEMENT,
    });
  }
}; 
import { trackApiError } from '../lib/analytics';

/**
 * Enhanced fetch function with analytics tracking
 * 
 * @param url The URL to fetch
 * @param options Fetch options
 * @returns Promise with the fetch response
 */
export async function trackingFetch(url: string, options?: RequestInit): Promise<Response> {
  const startTime = performance.now();
  
  try {
    const response = await fetch(url, options);
    const endTime = performance.now();
    const duration = endTime - startTime;
    
    // Track API response time
    if (window.gtag) {
      window.gtag('event', 'api_request', {
        event_category: 'performance',
        event_label: url,
        value: Math.round(duration),
        method: options?.method || 'GET',
        status: response.status,
      });
    }
    
    // Track API errors
    if (!response.ok) {
      let errorData: unknown = null;
      
      try {
        // Try to parse error response
        errorData = await response.clone().json();
      } catch {
        // If parsing fails, use text
        try {
          errorData = await response.clone().text();
        } catch {
          // If that fails too, use status text
          errorData = response.statusText;
        }
      }
      
      const errorMessage = 
        typeof errorData === 'object' && errorData !== null 
          ? (
              (errorData as Record<string, unknown>).message as string || 
              (errorData as Record<string, unknown>).error as string || 
              JSON.stringify(errorData)
            )
          : String(errorData);
      
      trackApiError(url, response.status, errorMessage);
    }
    
    return response;
  } catch (error) {
    // Track network errors
    trackApiError(url, 'network_error', (error as Error).message);
    throw error;
  }
}

/**
 * Extend the global Window interface to include gtag
 */
declare global {
  interface Window {
    gtag?: (command: string, action: string, params?: Record<string, unknown>) => void;
  }
} 
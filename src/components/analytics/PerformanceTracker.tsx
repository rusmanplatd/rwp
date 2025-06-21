import { useEffect } from 'react';
import { trackPerformance } from '../../lib/analytics';

// Type for Performance Memory API (non-standard)
interface PerformanceMemory {
  usedJSHeapSize: number;
  totalJSHeapSize: number;
  jsHeapSizeLimit: number;
}

// Extend Performance interface to include memory
interface ExtendedPerformance extends Performance {
  memory?: PerformanceMemory;
}

// Simple component to track web vitals
export function PerformanceTracker() {
  useEffect(() => {
    // Track initial page load time
    if (window.performance) {
      const pageLoadTime = performance.now();
      trackPerformance('page_load_time', pageLoadTime);
      
      // Track navigation timing metrics if available
      if (performance.getEntriesByType) {
        const navigationEntries = performance.getEntriesByType('navigation');
        if (navigationEntries.length > 0) {
          const navTiming = navigationEntries[0] as PerformanceNavigationTiming;
          
          // Track key navigation timing metrics
          trackPerformance('dom_complete', navTiming.domComplete);
          trackPerformance('dom_interactive', navTiming.domInteractive);
          trackPerformance('load_event_end', navTiming.loadEventEnd);
          trackPerformance('response_start', navTiming.responseStart);
          trackPerformance('dom_content_loaded', navTiming.domContentLoadedEventEnd);
          
          // Calculate and track derived metrics
          const ttfb = navTiming.responseStart - navTiming.requestStart;
          trackPerformance('time_to_first_byte', ttfb);
          
          const domLoad = navTiming.domComplete - navTiming.domInteractive;
          trackPerformance('dom_load_time', domLoad);
          
          const totalLoad = navTiming.loadEventEnd - navTiming.startTime;
          trackPerformance('total_load_time', totalLoad);
        }
      }
      
      // Track resource timing for key resources
      if (performance.getEntriesByType) {
        const resourceEntries = performance.getEntriesByType('resource');
        
        // Group resources by type
        const resourcesByType: Record<string, PerformanceResourceTiming[]> = {};
        
        resourceEntries.forEach((entry) => {
          const resource = entry as PerformanceResourceTiming;
          const url = resource.name;
          let type = 'other';
          
          if (url.endsWith('.js')) type = 'script';
          else if (url.endsWith('.css')) type = 'style';
          else if (url.match(/\.(png|jpg|jpeg|gif|webp|svg)/)) type = 'image';
          else if (url.match(/\.(woff|woff2|ttf|otf)/)) type = 'font';
          else if (url.includes('api') || url.includes('graphql')) type = 'api';
          
          if (!resourcesByType[type]) {
            resourcesByType[type] = [];
          }
          
          resourcesByType[type].push(resource);
        });
        
        // Track average load time by resource type
        Object.entries(resourcesByType).forEach(([type, resources]) => {
          if (resources.length > 0) {
            const totalDuration = resources.reduce((sum, resource) => sum + resource.duration, 0);
            const avgDuration = totalDuration / resources.length;
            
            trackPerformance(`avg_${type}_load_time`, avgDuration, {
              count: resources.length,
            });
          }
        });
      }
    }
    
    // Track web vitals
    import('web-vitals').then((webVitals) => {
      const reportWebVital = (metric: { name: string; value: number }) => {
        trackPerformance(metric.name.toLowerCase(), metric.value);
      };

      // Use available web vitals metrics based on the version
      if (typeof webVitals.onCLS === 'function') {
        webVitals.onCLS(reportWebVital);
      }
      if (typeof webVitals.onLCP === 'function') {
        webVitals.onLCP(reportWebVital);
      }
      if (typeof webVitals.onFCP === 'function') {
        webVitals.onFCP(reportWebVital);
      }
      if (typeof webVitals.onTTFB === 'function') {
        webVitals.onTTFB(reportWebVital);
      }
      if (typeof webVitals.onINP === 'function') {
        webVitals.onINP(reportWebVital);
      }
    }).catch(error => {
      console.error('Failed to load web-vitals:', error);
    });
    
    // Track memory usage if available
    const extendedPerformance = performance as ExtendedPerformance;
    if (extendedPerformance.memory) {
      trackPerformance('used_js_heap_size', extendedPerformance.memory.usedJSHeapSize);
      trackPerformance('total_js_heap_size', extendedPerformance.memory.totalJSHeapSize);
    }
  }, []);
  
  // This is a utility component that doesn't render anything
  return null;
} 
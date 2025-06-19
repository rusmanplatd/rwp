import { useEffect } from 'react';

/**
 * Component to preload important chunks when the app is idle
 */
const PreloadChunks = () => {
  useEffect(() => {
    // Use requestIdleCallback to preload chunks when browser is idle
    const preloadChunks = () => {
      // Preload common chunks
      const chunks = [
        // UI components that are used across the app
        () => import('../components/ui/button'),
        () => import('../components/ui/card'),
        () => import('../components/ui/badge'),
        
        // Blog components for blog pages
        () => import('../components/blog/BlogCard'),
        () => import('../components/blog/BlogList'),
      ];
      
      // Use requestIdleCallback to load chunks when browser is idle
      if ('requestIdleCallback' in window) {
        window.requestIdleCallback(() => {
          chunks.forEach(chunk => {
            // Dynamically import the chunk but don't do anything with the result
            chunk().catch(() => {
              // Silently catch errors - this is just preloading
            });
          });
        });
      } else {
        // Fallback for browsers that don't support requestIdleCallback
        setTimeout(() => {
          chunks.forEach(chunk => {
            chunk().catch(() => {
              // Silently catch errors
            });
          });
        }, 1000); // Wait 1 second before starting preload
      }
    };
    
    // Start preloading after the app has loaded
    if (document.readyState === 'complete') {
      preloadChunks();
    } else {
      window.addEventListener('load', preloadChunks);
      return () => window.removeEventListener('load', preloadChunks);
    }
  }, []);
  
  // This component doesn't render anything
  return null;
};

export default PreloadChunks; 
import React, { useEffect, useRef } from 'react';
import mermaid from 'mermaid';

interface MermaidRendererProps {
  chart: string;
}

const MermaidRenderer: React.FC<MermaidRendererProps> = ({ chart }) => {
  const mermaidRef = useRef<HTMLDivElement>(null);
  
  useEffect(() => {
    if (mermaidRef.current) {
      // Check if dark mode is active
      const isDarkMode = window.matchMedia('(prefers-color-scheme: dark)').matches || 
                         document.documentElement.classList.contains('dark');
      
      mermaid.initialize({
        startOnLoad: true,
        theme: isDarkMode ? 'dark' : 'default',
        securityLevel: 'loose',
        fontFamily: 'inherit',
      });
      
      try {
        mermaid.contentLoaded();
      } catch (error) {
        console.error('Mermaid rendering error:', error);
      }
    }
  }, [chart]);
  
  // Add a listener for theme changes
  useEffect(() => {
    const handleThemeChange = () => {
      if (mermaidRef.current) {
        const isDarkMode = window.matchMedia('(prefers-color-scheme: dark)').matches || 
                          document.documentElement.classList.contains('dark');
        
        // Re-initialize mermaid with the new theme
        mermaid.initialize({
          startOnLoad: true,
          theme: isDarkMode ? 'dark' : 'default',
          securityLevel: 'loose',
          fontFamily: 'inherit',
        });
        
        try {
          // Clear and re-render
          if (mermaidRef.current) {
            mermaidRef.current.innerHTML = chart;
            mermaid.contentLoaded();
          }
        } catch (error) {
          console.error('Mermaid re-rendering error:', error);
        }
      }
    };

    // Listen for system preference changes
    const darkModeMediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
    darkModeMediaQuery.addEventListener('change', handleThemeChange);

    // Listen for manual theme toggles (assuming a 'dark' class on html element)
    const observer = new MutationObserver((mutations) => {
      mutations.forEach((mutation) => {
        if (mutation.attributeName === 'class') {
          handleThemeChange();
        }
      });
    });

    observer.observe(document.documentElement, { attributes: true });

    return () => {
      darkModeMediaQuery.removeEventListener('change', handleThemeChange);
      observer.disconnect();
    };
  }, [chart]);
  
  return (
    <div className="my-6 overflow-auto">
      <div className="mermaid" ref={mermaidRef}>
        {chart}
      </div>
    </div>
  );
};

export default MermaidRenderer; 
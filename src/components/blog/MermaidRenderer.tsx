import React, { useEffect, useRef, useState } from 'react';
import mermaid from 'mermaid';
import { useTheme } from '../ThemeProvider';
import { ZoomIn, ZoomOut, RotateCcw } from 'lucide-react';
import { Button } from '../ui/button';

interface MermaidRendererProps {
  chart: string;
}

const MermaidRenderer: React.FC<MermaidRendererProps> = ({ chart }) => {
  const mermaidRef = useRef<HTMLDivElement>(null);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [zoom, setZoom] = useState(1);
  const { theme } = useTheme();
  
  // Reset zoom to 1
  const resetZoom = () => setZoom(1);
  
  // Increase zoom by 0.2
  const zoomIn = () => setZoom(prev => Math.min(prev + 0.2, 3));
  
  // Decrease zoom by 0.2
  const zoomOut = () => setZoom(prev => Math.max(prev - 0.2, 0.5));

  const renderMermaid = () => {
    if (!mermaidRef.current) return;
    
    setLoading(true);
    setError(null);
    
    // Clear previous content
    mermaidRef.current.innerHTML = chart;
    
    // Determine theme based on current app theme
    const isDarkMode = 
      theme === 'dark' || 
      (theme === 'system' && window.matchMedia('(prefers-color-scheme: dark)').matches);
    
    try {
      mermaid.initialize({
        startOnLoad: true,
        theme: isDarkMode ? 'dark' : 'default',
        securityLevel: 'loose',
        fontFamily: 'inherit',
        flowchart: {
          htmlLabels: true,
          curve: 'basis',
        },
        sequence: {
          diagramMarginX: 50,
          diagramMarginY: 10,
          actorMargin: 50,
          width: 150,
          height: 65,
        },
      });
      
      mermaid.contentLoaded();
      setLoading(false);
    } catch (err) {
      console.error('Mermaid rendering error:', err);
      setError(err instanceof Error ? err.message : 'Failed to render diagram');
      setLoading(false);
    }
  };
  
  // Initial render and when chart changes
  useEffect(() => {
    renderMermaid();
  }, [chart]);
  
  // Re-render when theme changes
  useEffect(() => {
    renderMermaid();
  }, [theme]);
  
  if (error) {
    return (
      <div className="my-6 p-4 border border-red-300 bg-red-50 dark:bg-red-900/20 dark:border-red-800 rounded-lg text-red-600 dark:text-red-400">
        <p className="font-medium mb-2">Error rendering diagram:</p>
        <pre className="text-sm overflow-auto p-2 bg-red-100 dark:bg-red-900/30 rounded">
          {error}
        </pre>
        <div className="mt-2 text-sm">
          <p>Please check your Mermaid syntax and try again.</p>
          <pre className="mt-2 p-2 bg-gray-100 dark:bg-gray-800 rounded overflow-auto">
            {chart}
          </pre>
        </div>
      </div>
    );
  }
  
  return (
    <div className="my-6 relative">
      {loading && (
        <div className="absolute inset-0 flex items-center justify-center bg-gray-100/50 dark:bg-gray-800/50 backdrop-blur-sm rounded">
          <div className="animate-spin h-8 w-8 border-4 border-blue-500 rounded-full border-t-transparent"></div>
        </div>
      )}
      
      <div className="flex justify-end gap-2 mb-2">
        <Button
          variant="outline"
          size="icon"
          className="h-8 w-8"
          onClick={zoomOut}
          disabled={zoom <= 0.5}
          title="Zoom out"
        >
          <ZoomOut className="h-4 w-4" />
        </Button>
        <Button
          variant="outline"
          size="icon"
          className="h-8 w-8"
          onClick={resetZoom}
          disabled={zoom === 1}
          title="Reset zoom"
        >
          <RotateCcw className="h-4 w-4" />
        </Button>
        <Button
          variant="outline"
          size="icon"
          className="h-8 w-8"
          onClick={zoomIn}
          disabled={zoom >= 3}
          title="Zoom in"
        >
          <ZoomIn className="h-4 w-4" />
        </Button>
      </div>
      
      <div 
        className="overflow-auto border border-gray-200 dark:border-gray-700 rounded-lg p-4 bg-white dark:bg-gray-900"
        style={{ maxHeight: '80vh' }}
      >
        <div 
          style={{ 
            transform: `scale(${zoom})`, 
            transformOrigin: 'top left',
            transition: 'transform 0.2s ease'
          }}
        >
          <div className="mermaid" ref={mermaidRef}>
            {chart}
          </div>
        </div>
      </div>
    </div>
  );
};

export default MermaidRenderer; 
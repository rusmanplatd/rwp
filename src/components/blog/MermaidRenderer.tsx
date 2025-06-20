import React, { useEffect, useRef, useState } from 'react';
import mermaid from 'mermaid';
import { useTheme } from '../ThemeProvider';
import { ZoomIn, ZoomOut, RotateCcw, Download } from 'lucide-react';
import { Button } from '../ui/button';
import { v4 as uuidv4 } from 'uuid';

interface MermaidRendererProps {
  chart: string;
  className?: string;
}

// Initialize mermaid only once with common settings
const initializeMermaid = () => {
  mermaid.initialize({
    startOnLoad: false,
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
    gantt: {
      titleTopMargin: 25,
      barHeight: 20,
      barGap: 4,
      topPadding: 50
    }
  });
};

// Initialize once on module load
initializeMermaid();

const MermaidRenderer: React.FC<MermaidRendererProps> = ({ chart, className = '' }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [zoom, setZoom] = useState(1);
  const [diagramId] = useState(() => `mermaid-${uuidv4()}`);
  const [svgContent, setSvgContent] = useState<string | null>(null);
  const { theme } = useTheme();
  
  // Reset zoom to 1
  const resetZoom = () => setZoom(1);
  
  // Increase zoom by 0.2
  const zoomIn = () => setZoom(prev => Math.min(prev + 0.2, 3));
  
  // Decrease zoom by 0.2
  const zoomOut = () => setZoom(prev => Math.max(prev - 0.2, 0.5));

  // Download SVG
  const downloadSvg = () => {
    if (!svgContent) return;
    
    // Create a Blob from the SVG string
    const blob = new Blob([svgContent], { type: 'image/svg+xml' });
    
    // Create a download link
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `diagram-${Date.now()}.svg`;
    
    // Trigger download
    document.body.appendChild(link);
    link.click();
    
    // Clean up
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const renderMermaid = async () => {
    if (!containerRef.current) return;
    
    setLoading(true);
    setError(null);
    
    try {
      // Determine theme based on current app theme
      const isDarkMode = 
        theme === 'dark' || 
        (theme === 'system' && window.matchMedia('(prefers-color-scheme: dark)').matches);
      
      // Update mermaid config for the current theme
      mermaid.initialize({
        startOnLoad: false,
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
        gantt: {
          titleTopMargin: 25,
          barHeight: 20,
          barGap: 4,
          topPadding: 50
        }
      });
      
      // Clear previous content
      containerRef.current.innerHTML = '';
      
      // Create a temporary container outside the DOM for rendering
      const tempContainer = document.createElement('div');
      tempContainer.style.position = 'absolute';
      tempContainer.style.visibility = 'hidden';
      tempContainer.id = diagramId;
      document.body.appendChild(tempContainer);
      
      try {
        // Use the proper async API to render the diagram
        const { svg } = await mermaid.render(diagramId, chart);
        
        // Store the SVG content for download
        setSvgContent(svg);
        
        // Insert the rendered SVG into our actual container
        if (containerRef.current) {
          containerRef.current.innerHTML = svg;
          
          // Apply some styling fixes to the SVG
          const svgElement = containerRef.current.querySelector('svg');
          if (svgElement) {
            // Make SVG responsive
            svgElement.setAttribute('width', '100%');
            svgElement.setAttribute('height', 'auto');
            svgElement.style.maxWidth = '100%';
            
            // Fix background for dark mode
            if (isDarkMode) {
              const backgrounds = svgElement.querySelectorAll('[fill="white"]');
              backgrounds.forEach(bg => {
                if (bg.getAttribute('class')?.includes('background')) {
                  bg.setAttribute('fill', 'transparent');
                }
              });
            }
          }
        }
      } finally {
        // Clean up the temporary container
        document.body.removeChild(tempContainer);
      }
      
      setLoading(false);
    } catch (err) {
      console.error('Mermaid rendering error:', err);
      
      // Improve error handling
      let errorMessage = 'Failed to render diagram';
      
      if (err instanceof Error) {
        errorMessage = err.message;
        
        // Try to extract more useful error information from mermaid errors
        if (errorMessage.includes('Parse error')) {
          const match = errorMessage.match(/Parse error on line (\d+):/);
          if (match && match[1]) {
            const lineNumber = parseInt(match[1], 10);
            const chartLines = chart.split('\n');
            const errorLine = chartLines[lineNumber - 1] || '';
            
            errorMessage = `Parse error on line ${lineNumber}: ${errorLine}`;
          }
        }
      }
      
      setError(errorMessage);
      setLoading(false);
    }
  };
  
  // Initial render after component mount
  useEffect(() => {
    // Small delay to ensure DOM is ready
    const timer = setTimeout(() => {
      renderMermaid();
    }, 100);
    
    return () => clearTimeout(timer);
  }, [chart, theme]);
  
  if (error) {
    return (
      <div className={`my-6 p-4 border border-red-300 bg-red-50 dark:bg-red-900/20 dark:border-red-800 rounded-lg text-red-600 dark:text-red-400 ${className}`}>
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
    <div className={`my-6 relative ${className}`}>
      {loading && (
        <div className="absolute inset-0 flex items-center justify-center bg-gray-100/50 dark:bg-gray-800/50 backdrop-blur-sm rounded z-10">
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
        <Button
          variant="outline"
          size="icon"
          className="h-8 w-8"
          onClick={downloadSvg}
          title="Download SVG"
          disabled={loading || !svgContent}
        >
          <Download className="h-4 w-4" />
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
          <div ref={containerRef} className="mermaid-container"></div>
        </div>
      </div>
    </div>
  );
};

export default MermaidRenderer; 
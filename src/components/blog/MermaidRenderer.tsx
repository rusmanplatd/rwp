import React, { useEffect, useRef, useState, useCallback, useMemo } from 'react';
import mermaid from 'mermaid';
import { useTheme } from '../ThemeProvider';
import { ZoomIn, ZoomOut, RotateCcw, Download, Maximize2, Copy, Check } from 'lucide-react';
import { Button } from '../ui/button';

interface MermaidRendererProps {
  chart: string;
  className?: string;
  maxHeight?: string;
  enableFullscreen?: boolean;
  showControls?: boolean;
}

// Mermaid configuration constants
const MERMAID_CONFIG = {
  startOnLoad: false,
  securityLevel: 'loose' as const,
  fontFamily: 'inherit',
  flowchart: {
    htmlLabels: true,
    curve: 'basis' as const,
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
};

const ZOOM_LIMITS = {
  min: 0.3,
  max: 3,
  step: 0.2,
  default: 1
};

// Initialize mermaid only once
let mermaidInitialized = false;

const initializeMermaid = (isDarkMode: boolean) => {
  if (!mermaidInitialized) {
    mermaid.initialize({
      ...MERMAID_CONFIG,
      theme: isDarkMode ? 'dark' : 'default',
    });
    mermaidInitialized = true;
  }
};

const MermaidRenderer: React.FC<MermaidRendererProps> = ({ 
  chart, 
  className = '',
  maxHeight = '80vh',
  enableFullscreen = true,
  showControls = true
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const renderTimeoutRef = useRef<NodeJS.Timeout | null>(null);
  
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [zoom, setZoom] = useState(ZOOM_LIMITS.default);
  const [svgString, setSvgString] = useState<string | null>(null);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [copied, setCopied] = useState(false);
  
  const { theme } = useTheme();
  
  // Memoize theme detection
  const isDarkMode = useMemo(() => {
    return theme === 'dark' || 
           (theme === 'system' && window.matchMedia('(prefers-color-scheme: dark)').matches);
  }, [theme]);

  // Zoom controls with bounds checking
  const resetZoom = useCallback(() => setZoom(ZOOM_LIMITS.default), []);
  const zoomIn = useCallback(() => setZoom(prev => Math.min(prev + ZOOM_LIMITS.step, ZOOM_LIMITS.max)), []);
  const zoomOut = useCallback(() => setZoom(prev => Math.max(prev - ZOOM_LIMITS.step, ZOOM_LIMITS.min)), []);

  // Enhanced download functionality
  const downloadSvg = useCallback(() => {
    if (!svgString) return;
    
    try {
      const blob = new Blob([svgString], { type: 'image/svg+xml;charset=utf-8' });
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      
      link.href = url;
      link.download = `mermaid-diagram-${new Date().toISOString().slice(0, 19).replace(/:/g, '-')}.svg`;
      link.style.display = 'none';
      
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(url);
    } catch (err) {
      console.error('Failed to download SVG:', err);
    }
  }, [svgString]);

  // Copy SVG to clipboard
  const copySvg = useCallback(async () => {
    if (!svgString) return;
    
    try {
      await navigator.clipboard.writeText(svgString);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error('Failed to copy SVG:', err);
    }
  }, [svgString]);

  // Toggle fullscreen mode
  const toggleFullscreen = useCallback(() => {
    setIsFullscreen(prev => !prev);
  }, []);

  // Enhanced error parsing
  const parseError = useCallback((err: unknown): string => {
    let errorMessage = 'Failed to render diagram';
    
    if (err instanceof Error) {
      errorMessage = err.message;
      
      // Extract line number from parse errors
      const parseErrorMatch = errorMessage.match(/Parse error on line (\d+):/);
      if (parseErrorMatch?.length && parseErrorMatch[1]) {
        const lineNumber = parseInt(parseErrorMatch[1], 10);
        const chartLines = chart.split('\n');
        const errorLine = chartLines[lineNumber - 1]?.trim();
        
        if (errorLine) {
          errorMessage = `Parse error on line ${lineNumber}: "${errorLine}"`;
        }
      }
      
      // Handle syntax errors
      if (errorMessage.includes('Syntax error')) {
        errorMessage += '\n\nPlease check your Mermaid syntax. Common issues:\n• Missing quotes around text with spaces\n• Incorrect arrow syntax\n• Unbalanced brackets or parentheses';
      }
    }
    
    return errorMessage;
  }, [chart]);

  // Optimized SVG processing
  const processSvg = useCallback((svgElement: SVGElement, isDark: boolean) => {
    // Store original dimensions
    const originalWidth = svgElement.getAttribute('width');
    const originalHeight = svgElement.getAttribute('height');
    
    // Make SVG responsive while preserving aspect ratio
    svgElement.setAttribute('width', '100%');
    svgElement.removeAttribute('height'); // Remove height attribute to allow CSS control
    svgElement.style.maxWidth = '100%';
    svgElement.style.height = 'auto';
    
    // Preserve viewBox if it doesn't exist
    if (!svgElement.getAttribute('viewBox') && originalWidth && originalHeight) {
      svgElement.setAttribute('viewBox', `0 0 ${originalWidth} ${originalHeight}`);
    }
    
    // Improve dark mode compatibility
    if (isDark) {
      const backgrounds = svgElement.querySelectorAll('[fill="white"], [fill="#ffffff"]');
      backgrounds.forEach(bg => {
        const element = bg as SVGElement;
        if (element.getAttribute('class')?.includes('background') || 
            element.tagName.toLowerCase() === 'rect') {
          element.setAttribute('fill', 'transparent');
        }
      });
      
      // Ensure text is visible in dark mode
      const texts = svgElement.querySelectorAll('text');
      texts.forEach(text => {
        const currentFill = text.getAttribute('fill');
        if (!currentFill || currentFill === 'black' || currentFill === '#000000') {
          text.setAttribute('fill', 'currentColor');
        }
      });
    }
  }, []);

  // Main render effect with cleanup and error boundaries
  useEffect(() => {
    if (!containerRef.current || !chart.trim()) {
      setLoading(false);
      return;
    }
    
    // Clear any existing timeout
    if (renderTimeoutRef.current) {
      clearTimeout(renderTimeoutRef.current);
    }
    
    setLoading(true);
    setError(null);
    setSvgString(null);
    
    const renderDiagram = async () => {
      try {
        // Initialize mermaid with current theme
        initializeMermaid(isDarkMode);
        
        // Reconfigure theme if needed
        mermaid.initialize({
          ...MERMAID_CONFIG,
          theme: isDarkMode ? 'dark' : 'default',
        });
        
        const id = `mermaid-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
        
        // Create temporary container
        const tempContainer = document.createElement('div');
        tempContainer.id = id;
        tempContainer.style.position = 'absolute';
        tempContainer.style.visibility = 'hidden';
        tempContainer.style.top = '-9999px';
        document.body.appendChild(tempContainer);
        
        try {
          // Validate chart syntax before rendering
          if (!chart.trim()) {
            throw new Error('Empty chart definition');
          }
          
          const { svg } = await mermaid.render(id, chart);
          
          if (!svg) {
            throw new Error('No SVG generated');
          }
          
          setSvgString(svg);
          
          // Update container with rendered SVG
          if (containerRef.current) {
            containerRef.current.innerHTML = svg;
            
            const svgElement = containerRef.current.querySelector('svg');
            if (svgElement) {
              processSvg(svgElement, isDarkMode);
            }
          }
          
          setLoading(false);
        } finally {
          // Always cleanup temp container
          if (document.body.contains(tempContainer)) {
            document.body.removeChild(tempContainer);
          }
        }
      } catch (err) {
        console.error('Mermaid rendering error:', err);
        setError(parseError(err));
        setLoading(false);
      }
    };
    
    // Debounce rendering to avoid excessive re-renders
    renderTimeoutRef.current = setTimeout(renderDiagram, 150);
    
    return () => {
      if (renderTimeoutRef.current) {
        clearTimeout(renderTimeoutRef.current);
      }
    };
  }, [chart, isDarkMode, parseError, processSvg]);

  // Keyboard shortcuts
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!containerRef.current) return;
      
      // Only handle shortcuts when focused on the component
      if (!containerRef.current.contains(document.activeElement)) return;
      
      switch (e.key) {
        case '=':
        case '+':
          if (e.ctrlKey || e.metaKey) {
            e.preventDefault();
            zoomIn();
          }
          break;
        case '-':
          if (e.ctrlKey || e.metaKey) {
            e.preventDefault();
            zoomOut();
          }
          break;
        case '0':
          if (e.ctrlKey || e.metaKey) {
            e.preventDefault();
            resetZoom();
          }
          break;
        case 'f':
          if (e.ctrlKey || e.metaKey) {
            e.preventDefault();
            toggleFullscreen();
          }
          break;
      }
    };
    
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [zoomIn, zoomOut, resetZoom, toggleFullscreen]);

  if (error) {
    return (
      <div className={`my-6 p-4 border border-red-300 bg-red-50 dark:bg-red-900/20 dark:border-red-800 rounded-lg ${className}`}>
        <div className="text-red-600 dark:text-red-400">
          <h3 className="font-medium mb-2 flex items-center gap-2">
            <span className="text-red-500">⚠</span>
            Error rendering diagram
          </h3>
          <pre className="text-sm overflow-auto p-3 bg-red-100 dark:bg-red-900/30 rounded border whitespace-pre-wrap">
            {error}
          </pre>
          <details className="mt-3">
            <summary className="cursor-pointer text-sm font-medium hover:text-red-700 dark:hover:text-red-300">
              View chart source
            </summary>
            <pre className="mt-2 p-3 bg-gray-100 dark:bg-gray-800 rounded border text-xs overflow-auto">
              {chart}
            </pre>
          </details>
        </div>
      </div>
    );
  }
  
  const containerClasses = `
    my-6 relative 
    ${isFullscreen ? 'fixed inset-0 z-50 bg-white dark:bg-gray-900 p-4' : ''}
    ${className}
  `.trim();
  
  return (
    <div className={containerClasses}>
      {loading && (
        <div className="absolute inset-0 flex items-center justify-center bg-white/80 dark:bg-gray-900/80 backdrop-blur-sm rounded-lg z-10">
          <div className="flex items-center gap-3 p-4 bg-white dark:bg-gray-800 rounded-lg shadow-lg">
            <div className="animate-spin h-6 w-6 border-2 border-blue-500 rounded-full border-t-transparent"></div>
            <span className="text-sm text-gray-600 dark:text-gray-400">Rendering diagram...</span>
          </div>
        </div>
      )}
      
      {showControls && (
        <div className="flex justify-between items-center gap-2 mb-3">
          <div className="flex gap-1">
            <Button
              variant="outline"
              size="sm"
              className="h-8 px-2"
              onClick={zoomOut}
              disabled={zoom <= ZOOM_LIMITS.min}
              title="Zoom out (Ctrl+-)"
            >
              <ZoomOut className="h-3 w-3" />
            </Button>
            <Button
              variant="outline"
              size="sm"
              className="h-8 px-3 min-w-[60px]"
              onClick={resetZoom}
              disabled={zoom === ZOOM_LIMITS.default}
              title="Reset zoom (Ctrl+0)"
            >
              {Math.round(zoom * 100)}%
            </Button>
            <Button
              variant="outline"
              size="sm"
              className="h-8 px-2"
              onClick={zoomIn}
              disabled={zoom >= ZOOM_LIMITS.max}
              title="Zoom in (Ctrl++)"
            >
              <ZoomIn className="h-3 w-3" />
            </Button>
          </div>
          
          <div className="flex gap-1">
            <Button
              variant="outline"
              size="sm"
              className="h-8 px-2"
              onClick={copySvg}
              title="Copy SVG to clipboard"
              disabled={loading || !svgString}
            >
              {copied ? <Check className="h-3 w-3" /> : <Copy className="h-3 w-3" />}
            </Button>
            <Button
              variant="outline"
              size="sm"
              className="h-8 px-2"
              onClick={downloadSvg}
              title="Download SVG"
              disabled={loading || !svgString}
            >
              <Download className="h-3 w-3" />
            </Button>
            {enableFullscreen && (
              <Button
                variant="outline"
                size="sm"
                className="h-8 px-2"
                onClick={toggleFullscreen}
                title="Toggle fullscreen (Ctrl+F)"
              >
                <Maximize2 className="h-3 w-3" />
              </Button>
            )}
          </div>
        </div>
      )}
      
      <div 
        className="overflow-auto border border-gray-200 dark:border-gray-700 rounded-lg bg-white dark:bg-gray-900 relative"
        style={{ maxHeight: isFullscreen ? 'calc(100vh - 120px)' : maxHeight }}
        tabIndex={0}
        role="img"
        aria-label="Mermaid diagram"
      >
        <div 
          className="transition-transform duration-200 ease-out origin-top-left p-4"
          style={{ 
            transform: `scale(${zoom})`,
            minHeight: zoom < 1 ? `${100 / zoom}%` : undefined
          }}
        >
          <div 
            ref={containerRef} 
            className="mermaid-container [&>svg]:w-full [&>svg]:h-auto"
          />
        </div>
      </div>
      
      {isFullscreen && (
        <Button
          variant="outline"
          size="sm"
          className="absolute top-4 right-4"
          onClick={toggleFullscreen}
        >
          Exit Fullscreen
        </Button>
      )}
    </div>
  );
};

export default MermaidRenderer;
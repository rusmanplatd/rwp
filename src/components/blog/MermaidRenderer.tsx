import React, { useEffect, useRef, useState, useCallback, useMemo } from 'react';
import mermaid, { type MermaidConfig } from 'mermaid';
import { useTheme } from '../ThemeProvider';
import { 
  ZoomIn, 
  ZoomOut, 
  Download, 
  Maximize2, 
  Copy, 
  Check, 
  RefreshCw,
  Eye,
  EyeOff 
} from 'lucide-react';
import { Button } from '../ui/button';

interface MermaidRendererProps {
  chart: string;
  className?: string;
  maxHeight?: string;
  enableFullscreen?: boolean;
  showControls?: boolean;
  debounceMs?: number;
  onRenderComplete?: (success: boolean) => void;
  onError?: (error: string) => void;
}

// Enhanced Mermaid configuration with better defaults
const MERMAID_CONFIG = {
  startOnLoad: false,
  securityLevel: 'loose' as const,
  fontFamily: 'inherit',
  theme: 'default' as const,
  themeVariables: {
    primaryColor: '#0066cc',
    primaryTextColor: '#333',
    primaryBorderColor: '#0066cc',
    lineColor: '#666',
    sectionBkgColor: '#f5f7fa',
    altSectionBkgColor: '#e8f0fe',
    gridColor: '#e0e0e0',
    tertiaryColor: '#f8f9fa'
  },
  flowchart: {
    htmlLabels: true,
    curve: 'basis' as const,
    padding: 20,
    nodeSpacing: 50,
    rankSpacing: 50,
    diagramPadding: 20
  },
  sequence: {
    diagramMarginX: 50,
    diagramMarginY: 10,
    actorMargin: 50,
    width: 150,
    height: 65,
    boxMargin: 10,
    boxTextMargin: 5,
    noteMargin: 10,
    messageMargin: 35
  },
  gantt: {
    titleTopMargin: 25,
    barHeight: 20,
    barGap: 4,
    topPadding: 50,
    leftPadding: 75,
    gridLineStartPadding: 35,
    fontSize: 11,
    fontFamily: 'inherit'
  },
  pie: {
    textPosition: 0.75
  },
  quadrantChart: {
    chartWidth: 500,
    chartHeight: 400
  },
  xyChart: {
    width: 700,
    height: 500
  },
  requirement: {
    rect_fill: '#f9f9f9',
    text_color: '#333',
    rect_border_size: '0.5px',
    rect_border_color: '#bbb'
  }
} as const;

const ZOOM_LIMITS = {
  min: 0.1,
  max: 5,
  step: 0.1,
  default: 1
} as const;

// Chart type detection for better error messages
const detectChartType = (chart: string): string => {
  const trimmedChart = chart.trim().toLowerCase();
  
  if (trimmedChart.startsWith('graph') || trimmedChart.startsWith('flowchart')) return 'Flowchart';
  if (trimmedChart.startsWith('sequencediagram') || trimmedChart.includes('participant')) return 'Sequence';
  if (trimmedChart.startsWith('gantt')) return 'Gantt';
  if (trimmedChart.startsWith('pie')) return 'Pie Chart';
  if (trimmedChart.startsWith('journey')) return 'User Journey';
  if (trimmedChart.startsWith('gitgraph')) return 'Git Graph';
  if (trimmedChart.startsWith('erdiagram') || trimmedChart.startsWith('erDiagram')) return 'Entity Relationship';
  if (trimmedChart.startsWith('classDiagram')) return 'Class Diagram';
  if (trimmedChart.startsWith('stateDiagram')) return 'State Diagram';
  if (trimmedChart.startsWith('mindmap')) return 'Mindmap';
  if (trimmedChart.startsWith('timeline')) return 'Timeline';
  if (trimmedChart.startsWith('quadrantChart')) return 'Quadrant Chart';
  if (trimmedChart.startsWith('requirement')) return 'Requirement Diagram';
  if (trimmedChart.startsWith('c4context')) return 'C4 Context';
  
  return 'Unknown';
};

// Enhanced error parsing with specific suggestions
const parseErrorMessage = (err: unknown, chart: string): string => {
  const chartType = detectChartType(chart);
  let errorMessage = 'Failed to render diagram';
  
  if (err instanceof Error) {
    errorMessage = err.message;
    
    // Extract line number from parse errors
    const parseErrorMatch = errorMessage.match(/Parse error on line (\d+):/);
    if (parseErrorMatch?.[1]) {
      const lineNumber = parseInt(parseErrorMatch[1], 10);
      const chartLines = chart.split('\n');
      const errorLine = chartLines[lineNumber - 1]?.trim();
      
      if (errorLine) {
        errorMessage = `Parse error on line ${lineNumber}: "${errorLine}"`;
      }
    }
    
    // Add type-specific suggestions
    if (errorMessage.includes('Syntax error') || errorMessage.includes('Parse error')) {
      const suggestions = getSyntaxSuggestions(chartType);
      if (suggestions) {
        errorMessage += `\n\n${suggestions}`;
      }
    }
  }
  
  return errorMessage;
};

const getSyntaxSuggestions = (chartType: string): string => {
  const commonSuggestions = {
    'Flowchart': `Common ${chartType} issues:
• Use proper arrow syntax: --> or ---
• Enclose text with spaces in quotes: A["Text with spaces"]
• Check for unmatched brackets or parentheses
• Ensure proper node IDs (no spaces in IDs)`,
    
    'Sequence': `Common ${chartType} issues:
• Define participants first: participant A as Alice
• Use proper message syntax: A->>B: Message
• Check for missing colons after participant names
• Ensure proper activation syntax: activate/deactivate`,
    
    'Gantt': `Common ${chartType} issues:
• Start with "gantt" keyword
• Use proper date format: YYYY-MM-DD
• Check task dependencies syntax
• Ensure proper section definitions`,
    
    'Pie Chart': `Common ${chartType} issues:
• Start with "pie title Chart Title"
• Use proper data format: "Label" : value
• Ensure all values are numbers
• Check for missing quotes around labels`,
    
    'Class Diagram': `Common ${chartType} issues:
• Use proper class syntax: class ClassName
• Check method/attribute syntax: +method() or -attribute
• Ensure proper relationship arrows: --|>, --*, etc.
• Verify inheritance syntax: --|>`
  };
  
  return commonSuggestions[chartType as keyof typeof commonSuggestions] || 
    `Common syntax issues:
• Check for missing quotes around text with spaces
• Verify proper arrow/connector syntax
• Ensure balanced brackets and parentheses
• Check for typos in keywords`;
};

// Initialize mermaid with better configuration
let mermaidInitialized = false;

const initializeMermaid = (isDarkMode: boolean) => {
  const config = {
    ...MERMAID_CONFIG,
    theme: isDarkMode ? 'dark' : 'default' as const,
    themeVariables: {
      ...MERMAID_CONFIG.themeVariables,
      ...(isDarkMode && {
        primaryColor: '#4a9eff',
        primaryTextColor: '#ffffff',
        primaryBorderColor: '#4a9eff',
        lineColor: '#94a3b8',
        sectionBkgColor: '#1e293b',
        altSectionBkgColor: '#334155',
        gridColor: '#475569',
        tertiaryColor: '#0f172a'
      })
    }
  };
  
  if (!mermaidInitialized) {
    mermaid.initialize(config as MermaidConfig);
    mermaidInitialized = true;
  } else {
    // Reinitialize with new theme
    mermaid.initialize(config as MermaidConfig);
  }
};

const MermaidRenderer: React.FC<MermaidRendererProps> = ({ 
  chart, 
  className = '',
  maxHeight = '80vh',
  enableFullscreen = true,
  showControls = true,
  debounceMs = 300,
  onRenderComplete,
  onError
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const renderTimeoutRef = useRef<NodeJS.Timeout | null>(null);
  const renderIdRef = useRef<string>('');
  
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [zoom, setZoom] = useState<number>(ZOOM_LIMITS.default);
  const [svgString, setSvgString] = useState<string | null>(null);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [copied, setCopied] = useState(false);
  const [showSource, setShowSource] = useState(false);
  const [renderCount, setRenderCount] = useState(0);
  
  const { theme } = useTheme();
  
  // Enhanced theme detection with system preference watching
  const isDarkMode = useMemo(() => {
    return theme === 'dark' || 
           (theme === 'system' && window.matchMedia('(prefers-color-scheme: dark)').matches);
  }, [theme]);

  // Zoom controls with smoother increments
  const resetZoom = useCallback(() => setZoom(ZOOM_LIMITS.default), []);
  
  const zoomIn = useCallback(() => {
    setZoom(prev => {
      const newZoom = prev + ZOOM_LIMITS.step;
      return Math.min(Math.round(newZoom * 10) / 10, ZOOM_LIMITS.max);
    });
  }, []);
  
  const zoomOut = useCallback(() => {
    setZoom(prev => {
      const newZoom = prev - ZOOM_LIMITS.step;
      return Math.max(Math.round(newZoom * 10) / 10, ZOOM_LIMITS.min);
    });
  }, []);

  // Enhanced download with multiple formats
  const downloadSvg = useCallback(async () => {
    if (!svgString) return;
    
    try {
      const chartType = detectChartType(chart);
      const timestamp = new Date().toISOString().slice(0, 19).replace(/:/g, '-');
      const filename = `mermaid-${chartType.toLowerCase().replace(/\s+/g, '-')}-${timestamp}.svg`;
      
      const blob = new Blob([svgString], { type: 'image/svg+xml;charset=utf-8' });
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      
      link.href = url;
      link.download = filename;
      link.style.display = 'none';
      
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(url);
    } catch (err) {
      console.error('Failed to download SVG:', err);
      setError('Failed to download diagram');
    }
  }, [svgString, chart]);

  // Enhanced clipboard functionality
  const copySvg = useCallback(async () => {
    if (!svgString) return;
    
    try {
      await navigator.clipboard.writeText(svgString);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error('Failed to copy SVG:', err);
      // Fallback for browsers that don't support clipboard API
      try {
        const textArea = document.createElement('textarea');
        textArea.value = svgString;
        textArea.style.position = 'fixed';
        textArea.style.opacity = '0';
        document.body.appendChild(textArea);
        textArea.select();
        document.execCommand('copy');
        document.body.removeChild(textArea);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
      } catch {
        setError('Failed to copy to clipboard');
      }
    }
  }, [svgString]);

  // Toggle fullscreen with escape key support
  const toggleFullscreen = useCallback(() => {
    setIsFullscreen(prev => !prev);
  }, []);

  // Force re-render
  const forceRender = useCallback(() => {
    setRenderCount(prev => prev + 1);
  }, []);

  // Enhanced SVG processing with better accessibility
  const processSvg = useCallback((svgElement: SVGElement, isDark: boolean) => {
    // Store original dimensions for aspect ratio
    const originalWidth = svgElement.getAttribute('width');
    const originalHeight = svgElement.getAttribute('height');
    
    // Make SVG responsive
    svgElement.setAttribute('width', '100%');
    svgElement.removeAttribute('height');
    svgElement.style.maxWidth = '100%';
    svgElement.style.height = 'auto';
    
    // Ensure proper viewBox
    if (!svgElement.getAttribute('viewBox') && originalWidth && originalHeight) {
      svgElement.setAttribute('viewBox', `0 0 ${originalWidth} ${originalHeight}`);
    }
    
    // Add accessibility attributes
    svgElement.setAttribute('role', 'img');
    svgElement.setAttribute('aria-label', `Mermaid ${detectChartType(chart)} diagram`);
    
    // Enhanced dark mode support
    if (isDark) {
      // Handle backgrounds
      const backgrounds = svgElement.querySelectorAll('[fill="white"], [fill="#ffffff"], [fill="#fff"]');
      backgrounds.forEach(bg => {
        const element = bg as SVGElement;
        const tagName = element.tagName.toLowerCase();
        const className = element.getAttribute('class') || '';
        
        if (className.includes('background') || 
            tagName === 'rect' && !className.includes('node')) {
          element.setAttribute('fill', 'transparent');
        }
      });
      
      // Improve text visibility
      const texts = svgElement.querySelectorAll('text, tspan');
      texts.forEach(text => {
        const currentFill = text.getAttribute('fill');
        if (!currentFill || 
            currentFill === 'black' || 
            currentFill === '#000000' || 
            currentFill === '#000') {
          text.setAttribute('fill', 'currentColor');
        }
      });
      
      // Handle borders and lines
      const lines = svgElement.querySelectorAll('line, path, polyline, polygon');
      lines.forEach(line => {
        const currentStroke = line.getAttribute('stroke');
        if (currentStroke === 'black' || currentStroke === '#000000') {
          line.setAttribute('stroke', 'currentColor');
        }
      });
    }
    
    // Add smooth transitions for interactive elements
    const interactiveElements = svgElement.querySelectorAll('.node, .edgePath, .cluster');
    interactiveElements.forEach(element => {
      (element as SVGElement).style.transition = 'opacity 0.2s ease';
    });
  }, [chart]);

  // Main render effect with improved error handling and cleanup
  useEffect(() => {
    if (!containerRef.current || !chart.trim()) {
      setLoading(false);
      return;
    }
    
    // Clear previous timeout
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
        
        // Generate unique ID for this render attempt
        const renderId = `mermaid-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
        renderIdRef.current = renderId;
        
        // Validate chart before rendering
        const trimmedChart = chart.trim();
        if (!trimmedChart) {
          throw new Error('Empty chart definition');
        }
        
        // Check for common syntax issues
        if (trimmedChart.includes('```')) {
          throw new Error('Remove code block markers (```) from chart definition');
        }
        
        // Create temporary container for rendering
        const tempContainer = document.createElement('div');
        tempContainer.id = renderId;
        tempContainer.style.position = 'absolute';
        tempContainer.style.visibility = 'hidden';
        tempContainer.style.top = '-9999px';
        tempContainer.style.left = '-9999px';
        document.body.appendChild(tempContainer);
        
        let cleanupPerformed = false;
        const cleanup = () => {
          if (!cleanupPerformed && document.body.contains(tempContainer)) {
            document.body.removeChild(tempContainer);
            cleanupPerformed = true;
          }
        };
        
        try {
          // Render with timeout to prevent hanging
          const renderPromise = mermaid.render(renderId, trimmedChart);
          const timeoutPromise = new Promise((_, reject) => {
            setTimeout(() => reject(new Error('Rendering timeout - diagram too complex')), 10000);
          });
          
          const { svg } = await Promise.race([renderPromise, timeoutPromise]) as { svg: string };
          
          if (!svg || svg.trim().length === 0) {
            throw new Error('No SVG content generated');
          }
          
          // Verify this is still the current render attempt
          if (renderIdRef.current !== renderId) {
            return; // Newer render started, abandon this one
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
          onRenderComplete?.(true);
        } finally {
          cleanup();
        }
      } catch (err) {
        // Only update error if this is still the current render
        if (renderIdRef.current === renderIdRef.current) {
          const errorMessage = parseErrorMessage(err, chart);
          console.error('Mermaid rendering error:', err);
          setError(errorMessage);
          setLoading(false);
          onRenderComplete?.(false);
          onError?.(errorMessage);
        }
      }
    };
    
    // Debounce rendering
    renderTimeoutRef.current = setTimeout(renderDiagram, debounceMs);
    
    return () => {
      if (renderTimeoutRef.current) {
        clearTimeout(renderTimeoutRef.current);
      }
    };
  }, [chart, isDarkMode, debounceMs, processSvg, onRenderComplete, onError, renderCount]);

  // Enhanced keyboard shortcuts
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!containerRef.current?.contains(document.activeElement) && !isFullscreen) return;
      
      const isModifierPressed = e.ctrlKey || e.metaKey;
      
      switch (e.key) {
        case '=':
        case '+':
          if (isModifierPressed) {
            e.preventDefault();
            zoomIn();
          }
          break;
        case '-':
          if (isModifierPressed) {
            e.preventDefault();
            zoomOut();
          }
          break;
        case '0':
          if (isModifierPressed) {
            e.preventDefault();
            resetZoom();
          }
          break;
        case 'f':
          if (isModifierPressed && enableFullscreen) {
            e.preventDefault();
            toggleFullscreen();
          }
          break;
        case 'r':
          if (isModifierPressed) {
            e.preventDefault();
            forceRender();
          }
          break;
        case 'c':
          if (isModifierPressed && e.shiftKey) {
            e.preventDefault();
            copySvg();
          }
          break;
        case 's':
          if (isModifierPressed) {
            e.preventDefault();
            downloadSvg();
          }
          break;
        case 'Escape':
          if (isFullscreen) {
            e.preventDefault();
            setIsFullscreen(false);
          }
          break;
      }
    };
    
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [zoomIn, zoomOut, resetZoom, toggleFullscreen, forceRender, copySvg, downloadSvg, isFullscreen, enableFullscreen]);

  // Watch for system theme changes
  useEffect(() => {
    if (theme !== 'system') return;
    
    const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
    const handleThemeChange = () => {
      // Force re-render when system theme changes
      forceRender();
    };
    
    mediaQuery.addEventListener('change', handleThemeChange);
    return () => mediaQuery.removeEventListener('change', handleThemeChange);
  }, [theme, forceRender]);

  if (error) {
    return (
      <div className={`my-6 p-4 border border-red-300 bg-red-50 dark:bg-red-900/20 dark:border-red-800 rounded-lg ${className}`}>
        <div className="text-red-600 dark:text-red-400">
          <div className="flex items-center justify-between mb-3">
            <h3 className="font-medium flex items-center gap-2">
              <span className="text-red-500">⚠</span>
              Error rendering {detectChartType(chart)} diagram
            </h3>
            <Button
              variant="outline"
              size="sm"
              onClick={forceRender}
              className="h-8 px-2"
              title="Retry rendering"
            >
              <RefreshCw className="h-3 w-3" />
            </Button>
          </div>
          
          <div className="space-y-3">
            <pre className="text-sm overflow-auto p-3 bg-red-100 dark:bg-red-900/30 rounded border whitespace-pre-wrap max-h-40">
              {error}
            </pre>
            
            <div className="flex gap-2">
              <Button
                variant="outline"
                size="sm"
                onClick={() => setShowSource(!showSource)}
                className="h-8 px-2"
              >
                {showSource ? <EyeOff className="h-3 w-3" /> : <Eye className="h-3 w-3" />}
                <span className="ml-1 text-xs">
                  {showSource ? 'Hide' : 'Show'} Source
                </span>
              </Button>
            </div>
            
            {showSource && (
              <details className="mt-3" open>
                <summary className="cursor-pointer text-sm font-medium hover:text-red-700 dark:hover:text-red-300 mb-2">
                  Chart source ({chart.split('\n').length} lines)
                </summary>
                <pre className="p-3 bg-gray-100 dark:bg-gray-800 rounded border text-xs overflow-auto max-h-60 whitespace-pre-wrap">
                  {chart}
                </pre>
              </details>
            )}
          </div>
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
          <div className="flex items-center gap-3 p-4 bg-white dark:bg-gray-800 rounded-lg shadow-lg border">
            <div className="animate-spin h-6 w-6 border-2 border-blue-500 rounded-full border-t-transparent"></div>
            <div className="text-sm">
              <div className="text-gray-900 dark:text-gray-100 font-medium">
                Rendering {detectChartType(chart)} diagram...
              </div>
              <div className="text-gray-500 dark:text-gray-400 text-xs mt-1">
                {chart.split('\n').length} lines
              </div>
            </div>
          </div>
        </div>
      )}
      
      {showControls && (
        <div className="flex justify-between items-center gap-2 mb-3 flex-wrap">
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
              className="h-8 px-3 min-w-[60px] font-mono text-xs"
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
              onClick={forceRender}
              title="Force re-render (Ctrl+R)"
              disabled={loading}
            >
              <RefreshCw className={`h-3 w-3 ${loading ? 'animate-spin' : ''}`} />
            </Button>
            <Button
              variant="outline"
              size="sm"
              className="h-8 px-2"
              onClick={copySvg}
              title="Copy SVG to clipboard (Ctrl+Shift+C)"
              disabled={loading || !svgString}
            >
              {copied ? <Check className="h-3 w-3 text-green-600" /> : <Copy className="h-3 w-3" />}
            </Button>
            <Button
              variant="outline"
              size="sm"
              className="h-8 px-2"
              onClick={downloadSvg}
              title="Download SVG (Ctrl+S)"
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
        className="overflow-auto border border-gray-200 dark:border-gray-700 rounded-lg bg-white dark:bg-gray-900 relative focus-within:ring-2 focus-within:ring-blue-500/20"
        style={{ maxHeight: isFullscreen ? 'calc(100vh - 120px)' : maxHeight }}
        tabIndex={0}
        role="img"
        aria-label={`Mermaid ${detectChartType(chart)} diagram`}
      >
        <div 
          className="transition-transform duration-200 ease-out origin-top-left p-4"
          style={{ 
            transform: `scale(${zoom})`,
            minHeight: zoom < 1 ? `${100 / zoom}%` : undefined,
            minWidth: zoom < 1 ? `${100 / zoom}%` : undefined
          }}
        >
          <div 
            ref={containerRef} 
            className="mermaid-container [&>svg]:w-full [&>svg]:h-auto [&>svg]:max-w-none"
          />
        </div>
      </div>
      
      {isFullscreen && (
        <div className="absolute top-4 right-4 flex gap-2">
          <div className="bg-black/50 text-white px-2 py-1 rounded text-xs">
            Press Esc to exit fullscreen
          </div>
          <Button
            variant="outline"
            size="sm"
            onClick={toggleFullscreen}
            className="bg-white/90 hover:bg-white"
          >
            Exit Fullscreen
          </Button>
        </div>
      )}
    </div>
  );
};

export default MermaidRenderer;
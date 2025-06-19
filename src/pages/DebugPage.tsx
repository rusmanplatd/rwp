import { useState, useEffect } from 'react';
import { AnimatedBackground } from '../components/ui/AnimatedBackground';
import { useTheme } from '../components/ThemeProvider';

export default function DebugPage() {
  const { theme, setTheme } = useTheme();
  const [particleCount, setParticleCount] = useState(100);
  const [particleSpeed, setParticleSpeed] = useState(0.3);
  const [connectionDistance, setConnectionDistance] = useState(150);
  const [canvasInfo, setCanvasInfo] = useState<string>('Checking canvas...');
  
  useEffect(() => {
    setTimeout(() => {
      const canvases = document.querySelectorAll('canvas');
      if (canvases.length === 0) {
        setCanvasInfo('No canvas elements found!');
      } else {
        setCanvasInfo(`Found ${canvases.length} canvas element(s)`);
      }
    }, 1000);
  }, []);
  
  return (
    <div className="min-h-screen p-8 relative">
      <div className="absolute inset-0">
        <AnimatedBackground 
          particleCount={particleCount}
          particleSpeed={particleSpeed}
          connectionDistance={connectionDistance}
        />
      </div>
      
      <div className="relative z-10 max-w-3xl mx-auto bg-white dark:bg-gray-800 p-6 rounded-lg shadow-lg">
        <h1 className="text-2xl font-bold mb-4">Animation Debug</h1>
        
        <div className="mb-6">
          <p className="text-sm font-medium mb-2">Current theme: <strong>{theme}</strong></p>
          <div className="flex gap-2">
            <button 
              onClick={() => setTheme('light')}
              className="px-3 py-1 bg-gray-200 dark:bg-gray-700 rounded"
            >
              Light
            </button>
            <button 
              onClick={() => setTheme('dark')}
              className="px-3 py-1 bg-gray-200 dark:bg-gray-700 rounded"
            >
              Dark
            </button>
            <button 
              onClick={() => setTheme('system')}
              className="px-3 py-1 bg-gray-200 dark:bg-gray-700 rounded"
            >
              System
            </button>
          </div>
        </div>
        
        <div className="space-y-4">
          <div>
            <label className="block mb-1">Particle Count: {particleCount}</label>
            <input 
              type="range" 
              min="10" 
              max="200" 
              value={particleCount}
              onChange={(e) => setParticleCount(Number(e.target.value))}
              className="w-full"
            />
          </div>
          
          <div>
            <label className="block mb-1">Particle Speed: {particleSpeed}</label>
            <input 
              type="range" 
              min="0.1" 
              max="1" 
              step="0.1"
              value={particleSpeed}
              onChange={(e) => setParticleSpeed(Number(e.target.value))}
              className="w-full"
            />
          </div>
          
          <div>
            <label className="block mb-1">Connection Distance: {connectionDistance}</label>
            <input 
              type="range" 
              min="50" 
              max="300" 
              value={connectionDistance}
              onChange={(e) => setConnectionDistance(Number(e.target.value))}
              className="w-full"
            />
          </div>
        </div>
        
        <div className="mt-6 p-4 bg-gray-100 dark:bg-gray-900 rounded">
          <h2 className="font-bold mb-2">Debug Info:</h2>
          <p>{canvasInfo}</p>
        </div>
      </div>
    </div>
  );
} 
import { useEffect } from 'react';

export function AnimationTest() {
  useEffect(() => {
    // Add a colored div to verify positioning
    const testDiv = document.createElement('div');
    testDiv.style.position = 'fixed';
    testDiv.style.top = '50%';
    testDiv.style.left = '50%';
    testDiv.style.transform = 'translate(-50%, -50%)';
    testDiv.style.width = '200px';
    testDiv.style.height = '200px';
    testDiv.style.backgroundColor = 'rgba(255, 0, 0, 0.2)';
    testDiv.style.zIndex = '1000';
    testDiv.style.display = 'flex';
    testDiv.style.alignItems = 'center';
    testDiv.style.justifyContent = 'center';
    testDiv.style.color = 'white';
    testDiv.style.fontWeight = 'bold';
    testDiv.style.borderRadius = '8px';
    testDiv.textContent = 'Animation Test Overlay';
    
    document.body.appendChild(testDiv);
    
    // Check if canvas exists
    const canvases = document.querySelectorAll('canvas');
    console.log('Found canvases:', canvases.length);
    
    canvases.forEach((canvas, index) => {
      console.log(`Canvas ${index}:`, {
        width: canvas.width,
        height: canvas.height,
        style: canvas.style.cssText,
        zIndex: canvas.style.zIndex,
        position: canvas.style.position
      });
    });
    
    return () => {
      document.body.removeChild(testDiv);
    };
  }, []);
  
  return null;
} 
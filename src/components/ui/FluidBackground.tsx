import React, { useState, useEffect } from "react";
import { useTheme } from "../ThemeProvider";
import { Scene3D } from "./fluid-background/Scene3D";

interface FluidBackgroundProps {
  className?: string;
  speed?: number;
  amplitude?: number;
  boatCount?: number;
  birdCount?: number;
}

export function FluidBackground({ 
  className = "",
  speed = 0.35,
  amplitude = 0.75,
  boatCount = 15,
  birdCount = 8
}: FluidBackgroundProps) {
  const { theme } = useTheme();
  
  // Determine if dark theme is active
  const isDarkTheme = theme === "dark" || 
    (theme === "system" && window.matchMedia("(prefers-color-scheme: dark)").matches);
  
  // Add state for theme transition
  const [transitionProgress, setTransitionProgress] = useState(isDarkTheme ? 1 : 0);
  
  // Animate theme transition
  useEffect(() => {
    let animationFrame: number;
    let startTime: number | null = null;
    const transitionDuration = 1500; // 1.5 second transition for smoother effect
    
    const animateTransition = (timestamp: number) => {
      if (!startTime) startTime = timestamp;
      const elapsed = timestamp - startTime;
      const progress = Math.min(elapsed / transitionDuration, 1);
      
      // Calculate transition value based on target theme with easing
      const targetValue = isDarkTheme ? 1 : 0;
      const currentValue = transitionProgress;
      
      // Use easeInOutCubic for smoother transition
      const easing = (t: number) => t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
      const easedProgress = easing(progress);
      
      const newValue = currentValue + (targetValue - currentValue) * easedProgress;
      
      setTransitionProgress(newValue);
      
      if (progress < 1) {
        animationFrame = requestAnimationFrame(animateTransition);
      }
    };
    
    animationFrame = requestAnimationFrame(animateTransition);
    
    return () => {
      if (animationFrame) {
        cancelAnimationFrame(animationFrame);
      }
    };
  }, [isDarkTheme, transitionProgress]);
  
  return (
    <div 
      className={`fixed top-0 left-0 w-full h-full pointer-events-none ${className}`}
      style={{ 
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
        zIndex: -1,
        opacity: 1,
        background: 'transparent'
      }}
    >
      <Scene3D 
        speed={speed}
        amplitude={amplitude}
        boatCount={boatCount}
        birdCount={birdCount}
        isDarkTheme={isDarkTheme}
        themeTransition={transitionProgress}
      />
    </div>
  );
}
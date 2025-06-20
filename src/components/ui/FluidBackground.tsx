import React from "react";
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
      />
    </div>
  );
}
import React, { useEffect, useRef } from "react";
import { useTheme } from "../ThemeProvider";

interface AnimatedBackgroundProps {
  className?: string;
  waveCount?: number;
  speed?: number;
  amplitude?: number;
}

export function AnimatedBackground({ 
  className = "",
  waveCount = 3,
  speed = 0.5,
  amplitude = 1.0
}: AnimatedBackgroundProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const { theme } = useTheme();
  
  useEffect(() => {
    // Determine if dark theme is active
    const isDarkTheme = theme === "dark" || 
      (theme === "system" && window.matchMedia("(prefers-color-scheme: dark)").matches);
    
    const canvas = canvasRef.current;
    if (!canvas) return;
    
    const ctx = canvas.getContext("2d", { alpha: true });
    if (!ctx) return;
    
    // Set canvas dimensions to match window size
    const resizeCanvas = () => {
      // Set display size (css pixels)
      canvas.style.width = '100vw';
      canvas.style.height = '100vh';
      
      // Set actual size in memory (scaled for device pixel ratio)
      const dpr = window.devicePixelRatio || 1;
      canvas.width = window.innerWidth * dpr;
      canvas.height = window.innerHeight * dpr;
      
      // Scale context to match device pixel ratio
      ctx.scale(dpr, dpr);
    };
    
    resizeCanvas();
    window.addEventListener("resize", resizeCanvas);
    
    // Create waves with different properties
    const waves: Wave[] = [];
    for (let i = 0; i < waveCount; i++) {
      waves.push(new Wave(
        canvas,
        isDarkTheme,
        speed * (0.8 + Math.random() * 0.4), // Slightly randomize speed
        amplitude * (0.7 + Math.random() * 0.6), // Randomize amplitude
        i / waveCount // Phase offset based on index
      ));
    }
    
    // Mouse interaction
    let mouseX: number | null = null;
    let mouseY: number | null = null;
    
    const handleMouseMove = (e: MouseEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
    };
    
    const handleMouseLeave = () => {
      mouseX = null;
      mouseY = null;
    };
    
    window.addEventListener("mousemove", handleMouseMove);
    window.addEventListener("mouseleave", handleMouseLeave);
    
    // Animation loop
    let animationFrameId: number;
    let lastTime = 0;
    const fps = 60;
    const interval = 1000 / fps;
    let time = 0;
    
    const animate = (timestamp: number) => {
      animationFrameId = requestAnimationFrame(animate);
      
      const deltaTime = timestamp - lastTime;
      if (deltaTime < interval) return;
      
      // Clear canvas
      ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
      
      // Update time
      time += deltaTime * 0.001; // Convert to seconds
      
      // Draw waves
      waves.forEach(wave => {
        wave.draw(ctx, time, mouseX, mouseY);
      });
      
      lastTime = timestamp - (deltaTime % interval);
    };
    
    // Start animation
    animationFrameId = requestAnimationFrame(animate);
    
    // Cleanup
    return () => {
      window.removeEventListener("resize", resizeCanvas);
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("mouseleave", handleMouseLeave);
      cancelAnimationFrame(animationFrameId);
    };
  }, [theme, waveCount, speed, amplitude]);
  
  return (
    <canvas 
      ref={canvasRef}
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
    />
  );
}

// Wave class for fluid animation
class Wave {
  canvas: HTMLCanvasElement;
  isDarkTheme: boolean;
  speed: number;
  amplitude: number;
  phase: number;
  frequency: number;
  color: string;
  points: number;
  height: number;
  
  constructor(
    canvas: HTMLCanvasElement, 
    isDarkTheme: boolean, 
    speed: number,
    amplitude: number,
    phaseOffset: number
  ) {
    this.canvas = canvas;
    this.isDarkTheme = isDarkTheme;
    this.speed = speed;
    this.amplitude = amplitude;
    this.phase = phaseOffset * Math.PI * 2;
    this.frequency = 0.005 + Math.random() * 0.005; // Randomize frequency
    this.points = Math.floor(canvas.width / window.devicePixelRatio / 10); // Point every 10px
    this.height = Math.random() * 0.3 + 0.2; // Random vertical position (20-50% from top)
    
    // Set colors based on theme
    if (isDarkTheme) {
      const hue = Math.random() * 60 + 200; // Blue to purple range
      const saturation = 70 + Math.random() * 20;
      const lightness = 60 + Math.random() * 20;
      const opacity = 0.15 + Math.random() * 0.1;
      this.color = `hsla(${hue}, ${saturation}%, ${lightness}%, ${opacity})`;
    } else {
      const hue = Math.random() * 60 + 190; // Blue range
      const saturation = 60 + Math.random() * 20;
      const lightness = 40 + Math.random() * 20;
      const opacity = 0.15 + Math.random() * 0.1;
      this.color = `hsla(${hue}, ${saturation}%, ${lightness}%, ${opacity})`;
    }
  }
  
  draw(ctx: CanvasRenderingContext2D, time: number, mouseX: number | null, mouseY: number | null) {
    const width = this.canvas.width / window.devicePixelRatio;
    const height = this.canvas.height / window.devicePixelRatio;
    const centerY = height * this.height;
    
    // Create wave path
    ctx.beginPath();
    ctx.moveTo(0, centerY);
    
    // Calculate wave points
    for (let i = 0; i <= this.points; i++) {
      const x = (width / this.points) * i;
      
      // Base wave calculation
      let y = centerY + Math.sin(i * this.frequency + time * this.speed + this.phase) * 
              (height * 0.1 * this.amplitude);
      
      // Add mouse interaction
      if (mouseX !== null && mouseY !== null) {
        const distX = x - mouseX;
        const distY = y - mouseY;
        const distance = Math.sqrt(distX * distX + distY * distY);
        const maxDistance = 150;
        
        if (distance < maxDistance) {
          const force = (1 - distance / maxDistance) * 20 * this.amplitude;
          y += force * Math.sin(time * 2); // Pulsating effect near mouse
        }
      }
      
      ctx.lineTo(x, y);
    }
    
    // Complete the wave path to form a shape
    ctx.lineTo(width, height);
    ctx.lineTo(0, height);
    ctx.closePath();
    
    // Fill the wave
    const gradient = ctx.createLinearGradient(0, centerY - 100, 0, height);
    
    // Extract base color components
    const colorMatch = this.color.match(/hsla?\(([^)]+)\)/);
    if (colorMatch && colorMatch[1]) {
      const parts = colorMatch[1].split(',');
      const h = parts[0].trim();
      const s = parts[1].trim();
      const l = parts[2].trim();
      const a = parts[3] ? parseFloat(parts[3].trim()) : 1;
      
      gradient.addColorStop(0, `hsla(${h}, ${s}, ${l}, ${a * 0.7})`);
      gradient.addColorStop(1, `hsla(${h}, ${s}, ${l}, 0)`);
    } else {
      gradient.addColorStop(0, this.color);
      gradient.addColorStop(1, 'rgba(0, 0, 0, 0)');
    }
    
    ctx.fillStyle = gradient;
    ctx.fill();
  }
} 
import React, { useEffect, useRef } from "react";
import { useTheme } from "../ThemeProvider";

interface FluidBackgroundProps {
  className?: string;
  waveCount?: number;
  speed?: number;
  amplitude?: number;
}

export function FluidBackground({ 
  className = "",
  waveCount = 3,
  speed = 0.5,
  amplitude = 1.0
}: FluidBackgroundProps) {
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

    // Create floating particles
    const particleCount = isDarkTheme ? 15 : 20;
    const particles: Particle[] = [];
    for (let i = 0; i < particleCount; i++) {
      particles.push(new Particle(canvas, isDarkTheme));
    }
    
    // Create boat
    const boat = new Boat(canvas, isDarkTheme);
    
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

      // Update and draw particles
      particles.forEach(particle => {
        particle.update(time);
        particle.draw(ctx);
      });
      
      // Update and draw boat
      boat.update(time);
      boat.draw(ctx, time, waves[0].getWaveHeight(boat.x, time));
      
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

// Floating particle class
class Particle {
  x: number;
  y: number;
  size: number;
  speed: number;
  color: string;
  canvas: HTMLCanvasElement;
  amplitude: number;
  offset: number;
  
  constructor(canvas: HTMLCanvasElement, isDarkTheme: boolean) {
    this.canvas = canvas;
    this.x = Math.random() * (canvas.width / window.devicePixelRatio);
    this.y = Math.random() * (canvas.height / window.devicePixelRatio);
    this.size = Math.random() * 4 + 2;
    this.speed = Math.random() * 0.5 + 0.1;
    this.amplitude = Math.random() * 20 + 10;
    this.offset = Math.random() * Math.PI * 2;
    
    // Set colors based on theme
    if (isDarkTheme) {
      const hue = Math.random() * 60 + 200; // Blue to purple range
      const saturation = 70 + Math.random() * 20;
      const lightness = 70 + Math.random() * 20;
      const opacity = 0.2 + Math.random() * 0.3;
      this.color = `hsla(${hue}, ${saturation}%, ${lightness}%, ${opacity})`;
    } else {
      const hue = Math.random() * 60 + 190; // Blue range
      const saturation = 70 + Math.random() * 20;
      const lightness = 50 + Math.random() * 20;
      const opacity = 0.2 + Math.random() * 0.3;
      this.color = `hsla(${hue}, ${saturation}%, ${lightness}%, ${opacity})`;
    }
  }
  
  update(time: number) {
    // Gentle floating movement
    this.y -= this.speed;
    this.x += Math.sin(time + this.offset) * 0.5;
    
    // Reset when out of view
    if (this.y < -this.size * 2) {
      this.y = this.canvas.height / window.devicePixelRatio + this.size;
      this.x = Math.random() * (this.canvas.width / window.devicePixelRatio);
    }
  }
  
  draw(ctx: CanvasRenderingContext2D) {
    // Draw glowing circle
    const gradient = ctx.createRadialGradient(
      this.x, this.y, 0,
      this.x, this.y, this.size * 2
    );
    
    gradient.addColorStop(0, this.color);
    gradient.addColorStop(1, 'rgba(255, 255, 255, 0)');
    
    ctx.fillStyle = gradient;
    ctx.beginPath();
    ctx.arc(this.x, this.y, this.size * 2, 0, Math.PI * 2);
    ctx.fill();
    
    // Draw core
    ctx.fillStyle = this.color;
    ctx.beginPath();
    ctx.arc(this.x, this.y, this.size / 2, 0, Math.PI * 2);
    ctx.fill();
  }
}

// Boat class for sailing animation
class Boat {
  x: number;
  y: number;
  width: number;
  height: number;
  speed: number;
  color: string;
  sailColor: string;
  canvas: HTMLCanvasElement;
  bobOffset: number;
  
  constructor(canvas: HTMLCanvasElement, isDarkTheme: boolean) {
    this.canvas = canvas;
    this.width = 60;
    this.height = 40;
    this.x = -this.width; // Start off-screen
    this.y = canvas.height / window.devicePixelRatio * 0.6; // Position at 60% from top
    this.speed = 30 + Math.random() * 20;
    this.bobOffset = Math.random() * Math.PI * 2;
    
    // Set colors based on theme
    if (isDarkTheme) {
      this.color = 'rgba(40, 50, 80, 0.8)';
      this.sailColor = 'rgba(220, 230, 255, 0.9)';
    } else {
      this.color = 'rgba(60, 80, 120, 0.8)';
      this.sailColor = 'rgba(255, 255, 255, 0.9)';
    }
  }
  
  update(time: number) {
    // Move boat horizontally (speed adjusted by time for consistent movement)
    this.x += this.speed * 0.01 * (1 + Math.sin(time * 0.1) * 0.2); // Slightly vary speed with time
    
    // Reset when off-screen
    if (this.x > this.canvas.width / window.devicePixelRatio + this.width) {
      this.x = -this.width;
      // Randomize vertical position a bit for next pass
      this.y = (this.canvas.height / window.devicePixelRatio * 0.6) + 
               (Math.random() * 30 - 15);
    }
  }
  
  draw(ctx: CanvasRenderingContext2D, time: number, waveHeight: number) {
    // Calculate bobbing motion
    const bob = Math.sin(time * 1.5 + this.bobOffset) * 3;
    
    // Adjust y position based on wave height if provided
    const yPos = waveHeight !== undefined ? waveHeight - this.height/2 : this.y + bob;
    
    // Save context state
    ctx.save();
    
    // Translate to boat position and apply slight rotation for bobbing effect
    ctx.translate(this.x + this.width/2, yPos);
    ctx.rotate(Math.sin(time + this.bobOffset) * 0.05);
    
    // Draw boat hull
    ctx.fillStyle = this.color;
    ctx.beginPath();
    ctx.moveTo(-this.width/2, 0);
    ctx.bezierCurveTo(
      -this.width/2, this.height/2,
      this.width/2, this.height/2,
      this.width/2, 0
    );
    ctx.closePath();
    ctx.fill();
    
    // Draw sail
    ctx.fillStyle = this.sailColor;
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(0, -this.height);
    ctx.lineTo(this.width/3, -this.height/2);
    ctx.closePath();
    ctx.fill();
    
    // Draw mast
    ctx.strokeStyle = this.color;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(0, -this.height);
    ctx.stroke();
    
    // Restore context state
    ctx.restore();
  }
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
    // Position waves lower: 60-80% from top instead of 20-50%
    this.height = Math.random() * 0.2 + 0.6; 
    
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
  
  // Get wave height at a specific x position for boat positioning
  getWaveHeight(x: number, time: number): number {
    const width = this.canvas.width / window.devicePixelRatio;
    const height = this.canvas.height / window.devicePixelRatio;
    const centerY = height * this.height;
    
    // Calculate wave height at position x
    const normalizedX = x / width * this.points;
    const waveHeight = centerY + 
      Math.sin(normalizedX * this.frequency + time * this.speed + this.phase) * (height * 0.1 * this.amplitude) +
      Math.sin(normalizedX * this.frequency * 2 + time * (this.speed * 0.8) + this.phase) * (height * 0.05 * this.amplitude);
    
    return waveHeight;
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
      
      // Base wave calculation with compound sine waves for more natural look
      let y = centerY + 
              Math.sin(i * this.frequency + time * this.speed + this.phase) * (height * 0.1 * this.amplitude) +
              Math.sin(i * this.frequency * 2 + time * (this.speed * 0.8) + this.phase) * (height * 0.05 * this.amplitude);
      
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
    
    // Fill the wave with gradient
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
    
    // Add highlight line on top of the wave for extra definition
    ctx.beginPath();
    ctx.moveTo(0, centerY);
    
    for (let i = 0; i <= this.points; i++) {
      const x = (width / this.points) * i;
      
      const y = centerY + 
              Math.sin(i * this.frequency + time * this.speed + this.phase) * (height * 0.1 * this.amplitude) +
              Math.sin(i * this.frequency * 2 + time * (this.speed * 0.8) + this.phase) * (height * 0.05 * this.amplitude);
      
      ctx.lineTo(x, y);
    }
    
    // Style for highlight line
    ctx.strokeStyle = this.isDarkTheme ? 
      'rgba(255, 255, 255, 0.1)' : 
      'rgba(255, 255, 255, 0.2)';
    ctx.lineWidth = 1;
    ctx.stroke();
  }
} 
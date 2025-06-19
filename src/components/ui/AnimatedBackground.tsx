import React, { useEffect, useRef } from "react";
import { useTheme } from "../ThemeProvider";

interface AnimatedBackgroundProps {
  className?: string;
  particleCount?: number;
  particleSpeed?: number;
  connectionDistance?: number;
}

export function AnimatedBackground({ 
  className = "",
  particleCount = 50,
  particleSpeed = 0.5,
  connectionDistance = 150
}: AnimatedBackgroundProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const { theme } = useTheme();
  
  useEffect(() => {
    // Determine if dark theme is active
    const darkMode = theme === "dark" || 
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
    
    // Particles configuration
    const particles: Particle[] = [];
    
    // Create particles
    const actualParticleCount = Math.min(particleCount, 150); // Cap for performance
    for (let i = 0; i < actualParticleCount; i++) {
      particles.push(new Particle(canvas, darkMode, particleSpeed));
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
    
    const animate = (timestamp: number) => {
      animationFrameId = requestAnimationFrame(animate);
      
      const deltaTime = timestamp - lastTime;
      if (deltaTime < interval) return;
      
      ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
      
      // Update and draw particles
      particles.forEach(particle => {
        particle.update();
        particle.draw(ctx);
        
        // Add mouse interaction
        if (mouseX !== null && mouseY !== null) {
          const dx = particle.x - mouseX;
          const dy = particle.y - mouseY;
          const distance = Math.sqrt(dx * dx + dy * dy);
          const maxDistance = 100;
          
          if (distance < maxDistance) {
            const force = (maxDistance - distance) / maxDistance;
            const angle = Math.atan2(dy, dx);
            particle.x += Math.cos(angle) * force * 1;
            particle.y += Math.sin(angle) * force * 1;
          }
        }
      });
      
      // Draw connections between particles
      drawConnections(particles, ctx, darkMode, connectionDistance);
      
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
  }, [theme, particleCount, particleSpeed, connectionDistance]);
  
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

// Particle class
class Particle {
  x: number;
  y: number;
  size: number;
  speedX: number;
  speedY: number;
  color: string;
  canvas: HTMLCanvasElement;
  originalSpeedFactor: number;
  glowSize: number;
  hue: number;
  saturation: number;
  lightness: number;
  
  constructor(canvas: HTMLCanvasElement, isDarkTheme: boolean, speedFactor: number) {
    this.canvas = canvas;
    this.originalSpeedFactor = speedFactor;
    this.x = Math.random() * (canvas.width / window.devicePixelRatio);
    this.y = Math.random() * (canvas.height / window.devicePixelRatio);
    this.size = Math.random() * 3 + 1; // Larger particles
    this.speedX = (Math.random() - 0.5) * speedFactor;
    this.speedY = (Math.random() - 0.5) * speedFactor;
    this.glowSize = Math.random() * 10 + 5;
    
    // Theme-adaptive colors with higher opacity and more vibrant colors
    if (isDarkTheme) {
      // For dark theme - light particles with blue tint
      this.hue = Math.random() * 40 + 190; // Blue-purple hue range
      this.saturation = Math.random() * 40 + 60; // Medium-high saturation
      this.lightness = Math.random() * 30 + 60; // High lightness
      this.color = `hsla(${this.hue}, ${this.saturation}%, ${this.lightness}%, ${Math.random() * 0.4 + 0.3})`;
    } else {
      // For light theme - colorful particles with higher contrast
      this.hue = Math.random() * 360; // Full color spectrum
      this.saturation = Math.random() * 40 + 60; // Medium-high saturation
      this.lightness = Math.random() * 30 + 20; // Lower lightness for contrast
      this.color = `hsla(${this.hue}, ${this.saturation}%, ${this.lightness}%, ${Math.random() * 0.5 + 0.25})`;
    }
  }
  
  update() {
    // Move particles
    this.x += this.speedX;
    this.y += this.speedY;
    
    // Bounce off edges with slight randomization
    if (this.x > this.canvas.width / window.devicePixelRatio || this.x < 0) {
      this.speedX = -this.speedX * (0.9 + Math.random() * 0.2);
      
      // Keep particles within bounds
      if (this.x > this.canvas.width / window.devicePixelRatio) {
        this.x = this.canvas.width / window.devicePixelRatio;
      } else if (this.x < 0) {
        this.x = 0;
      }
    }
    
    if (this.y > this.canvas.height / window.devicePixelRatio || this.y < 0) {
      this.speedY = -this.speedY * (0.9 + Math.random() * 0.2);
      
      // Keep particles within bounds
      if (this.y > this.canvas.height / window.devicePixelRatio) {
        this.y = this.canvas.height / window.devicePixelRatio;
      } else if (this.y < 0) {
        this.y = 0;
      }
    }
    
    // Occasionally randomize speed slightly to create more organic movement
    if (Math.random() < 0.01) {
      this.speedX = (Math.random() - 0.5) * this.originalSpeedFactor;
      this.speedY = (Math.random() - 0.5) * this.originalSpeedFactor;
    }
  }
  
  draw(ctx: CanvasRenderingContext2D) {
    // Add glow effect
    const gradient = ctx.createRadialGradient(
      this.x, this.y, 0,
      this.x, this.y, this.glowSize
    );
    
    // Extract color components for the glow
    const baseColor = `hsla(${this.hue}, ${this.saturation}%, ${this.lightness}%, 0.1)`;
    const coreColor = `hsla(${this.hue}, ${this.saturation}%, ${this.lightness}%, 0.8)`;
    
    gradient.addColorStop(0, coreColor);
    gradient.addColorStop(1, baseColor);
    
    // Draw glow
    ctx.fillStyle = gradient;
    ctx.beginPath();
    ctx.arc(this.x, this.y, this.glowSize, 0, Math.PI * 2);
    ctx.fill();
    
    // Draw particle core
    ctx.fillStyle = this.color;
    ctx.beginPath();
    ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
    ctx.fill();
  }
}

// Draw connections between particles that are close to each other
function drawConnections(
  particles: Particle[], 
  ctx: CanvasRenderingContext2D, 
  isDarkTheme: boolean,
  maxDistance: number
) {
  for (let i = 0; i < particles.length; i++) {
    for (let j = i + 1; j < particles.length; j++) {
      const dx = particles[i].x - particles[j].x;
      const dy = particles[i].y - particles[j].y;
      const distance = Math.sqrt(dx * dx + dy * dy);
      
      if (distance < maxDistance) {
        // Calculate opacity based on distance
        const opacity = 1 - (distance / maxDistance);
        
        // Set line color based on theme with gradient effect
        if (isDarkTheme) {
          const gradient = ctx.createLinearGradient(
            particles[i].x, 
            particles[i].y, 
            particles[j].x, 
            particles[j].y
          );
          gradient.addColorStop(0, `hsla(${particles[i].hue}, ${particles[i].saturation}%, ${particles[i].lightness}%, ${opacity * 0.3})`);
          gradient.addColorStop(1, `hsla(${particles[j].hue}, ${particles[j].saturation}%, ${particles[j].lightness}%, ${opacity * 0.3})`);
          ctx.strokeStyle = gradient;
        } else {
          // More vibrant connections for light mode
          const gradient = ctx.createLinearGradient(
            particles[i].x, 
            particles[i].y, 
            particles[j].x, 
            particles[j].y
          );
          gradient.addColorStop(0, `hsla(${particles[i].hue}, ${particles[i].saturation}%, ${particles[i].lightness}%, ${opacity * 0.4})`);
          gradient.addColorStop(1, `hsla(${particles[j].hue}, ${particles[j].saturation}%, ${particles[j].lightness}%, ${opacity * 0.4})`);
          ctx.strokeStyle = gradient;
        }
        
        ctx.lineWidth = opacity * 1.5;
        ctx.beginPath();
        ctx.moveTo(particles[i].x, particles[i].y);
        ctx.lineTo(particles[j].x, particles[j].y);
        ctx.stroke();
      }
    }
  }
} 
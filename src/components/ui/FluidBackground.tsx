import React, { useEffect, useRef } from "react";
import { useTheme } from "../ThemeProvider";
import { Bird } from "./fluid-background/Bird";
import { Particle } from "./fluid-background/Particle";
import { Boat } from "./fluid-background/Boat";
import { Fish } from "./fluid-background/FIsh";
import { Wave } from "./fluid-background/Wave";

interface FluidBackgroundProps {
  className?: string;
  waveCount?: number;
  speed?: number;
  amplitude?: number;
  boatCount?: number;
  birdCount?: number;
}

export function FluidBackground({ 
  className = "",
  waveCount = 3,
  speed = 0.5,
  amplitude = 1.0,
  boatCount = 15,
  birdCount = 8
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
    
    // Create multiple boats scattered across all waves
    const boats: Boat[] = [];
    const canvasWidth = canvas.width / window.devicePixelRatio;
    
    // Distribute boats across the entire canvas width with some randomness
    for (let i = 0; i < boatCount; i++) {
      // Assign each boat to a random wave
      const waveIndex = Math.floor(Math.random() * waves.length);
      
      // Calculate horizontal position across the entire canvas with good distribution
      // Use a combination of even spacing and randomness
      const segmentWidth = canvasWidth * 1.5 / boatCount;
      const basePosition = i * segmentWidth - canvasWidth * 0.25;
      const randomOffset = (Math.random() - 0.5) * segmentWidth * 0.8;
      const initialOffset = basePosition + randomOffset;
      
      // Vary vertical position based on the wave they're assigned to
      const verticalVariation = (waveIndex / waves.length) * 0.2 - 0.1; // -10% to +10% variation
      
      boats.push(new Boat(
        canvas, 
        isDarkTheme, 
        initialOffset, 
        verticalVariation,
        waveIndex // Pass the wave index the boat should follow
      ));
    }
    
    // Create birds flying in the sky
    const birds: Bird[] = [];
    for (let i = 0; i < birdCount; i++) {
      birds.push(new Bird(canvas, isDarkTheme));
    }
    
    // Create jumping fish (5-8 fish)
    const fishCount = Math.floor(Math.random() * 4) + 5; // 5-8 fish
    const fishes: Fish[] = [];
    for (let i = 0; i < fishCount; i++) {
      // Stagger jump times
      const jumpDelay = i * 2 + Math.random() * 5;
      fishes.push(new Fish(canvas, isDarkTheme, jumpDelay));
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

      // Update and draw particles
      particles.forEach(particle => {
        particle.update(time);
        particle.draw(ctx);
      });
      
      // Update and draw birds
      birds.forEach(bird => {
        bird.update(time);
        bird.draw(ctx, time);
      });
      
      // Update and draw boats
      boats.forEach(boat => {
        boat.update(time);
        // Use the wave corresponding to the boat's assigned waveIndex
        const waveToFollow = waves[boat.waveIndex % waves.length];
        boat.draw(ctx, time, waveToFollow.getWaveHeight(boat.x, time));
      });
      
      // Update and draw fish
      fishes.forEach(fish => {
        fish.update(time);
        fish.draw(ctx, time, waves[0].getWaveHeight(fish.x, time));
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
  }, [theme, waveCount, speed, amplitude, boatCount, birdCount]);
  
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
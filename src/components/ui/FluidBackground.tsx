import React, { useEffect, useRef } from "react";
import { useTheme } from "../ThemeProvider";
import { Bird } from "./fluid-background/Bird";
import { Particle } from "./fluid-background/Particle";
import { Boat } from "./fluid-background/Boat";
import { Fish } from "./fluid-background/FIsh";
import { Wave } from "./fluid-background/Wave";
import { SunMoon } from "./fluid-background/SunMoon";
import { Star } from "./fluid-background/Star";
import { NightSky } from "./fluid-background/NightSky";
import { Cloud } from "./fluid-background/Cloud";

interface FluidBackgroundProps {
  className?: string;
  waveCount?: number;
  speed?: number;
  amplitude?: number;
  boatCount?: number;
  birdCount?: number;
  starCount?: number;
  cloudCount?: number;
}

export function FluidBackground({ 
  className = "",
  waveCount = 5,
  speed = 0.35,
  amplitude = 0.75,
  boatCount = 12, // Increased boat count to ensure Indonesian flag visibility
  birdCount = 8,
  starCount = 100,
  cloudCount = 6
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
      // Use non-linear phase distribution for more scattered appearance
      const phaseOffset = (i / waveCount) * (1 + Math.random() * 0.5);
      
      waves.push(new Wave(
        canvas,
        isDarkTheme,
        // More varied speeds for scattered effect
        speed * (0.7 + Math.random() * 0.6),
        // More varied amplitudes for scattered effect
        amplitude * (0.6 + Math.random() * 0.8),
        phaseOffset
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
    
    // First, create a guaranteed catamaran with Indonesian flag in a visible position
    const guaranteedCatamaranWaveIndex = Math.floor(Math.random() * waves.length);
    const guaranteedCatamaran = new Boat(
      canvas,
      isDarkTheme,
      canvasWidth * 0.5, // Position in the center of the visible area
      0.02, // Very slight vertical variation for stability
      guaranteedCatamaranWaveIndex
    );
    // Force this boat to be a catamaran with Indonesian flag
    guaranteedCatamaran.boatType = 3;
    guaranteedCatamaran.hasIndonesianFlag = true;
    guaranteedCatamaran.width = 250; // Make it larger for better visibility
    boats.push(guaranteedCatamaran);
    
    // Distribute remaining boats across the entire canvas width with some randomness
    for (let i = 0; i < boatCount - 1; i++) {
      // Assign each boat to a random wave - more scattered distribution
      const waveIndex = Math.floor(Math.random() * waves.length);
      
      // Calculate horizontal position across the entire canvas with good distribution
      // Use a combination of even spacing and randomness
      const segmentWidth = canvasWidth * 1.5 / (boatCount - 1);
      const basePosition = i * segmentWidth - canvasWidth * 0.25;
      // More randomness in positioning for scattered effect
      const randomOffset = (Math.random() - 0.5) * segmentWidth * 1.2;
      const initialOffset = basePosition + randomOffset;
      
      // More variation in vertical positioning
      const verticalVariation = (Math.random() * 0.3) - 0.15; // -15% to +15% variation
      
      boats.push(new Boat(
        canvas, 
        isDarkTheme, 
        initialOffset, 
        verticalVariation,
        waveIndex
      ));
    }
    
    // Create birds flying in the sky (only in light mode)
    const birds: Bird[] = [];
    // Only create birds in light mode
    if (!isDarkTheme) {
      for (let i = 0; i < birdCount; i++) {
        birds.push(new Bird(canvas, isDarkTheme));
      }
    }
    
    // Create clouds (only in light mode)
    const clouds: Cloud[] = [];
    if (!isDarkTheme) {
      for (let i = 0; i < cloudCount; i++) {
        clouds.push(new Cloud(canvas));
      }
    }
    
    // Create jumping fish (5-10 fish) - more fish for scattered effect
    const fishCount = Math.floor(Math.random() * 6) + 5; // 5-10 fish
    const fishes: Fish[] = [];
    for (let i = 0; i < fishCount; i++) {
      // More varied jump times for scattered effect
      const jumpDelay = i * 1.5 + Math.random() * 8;
      fishes.push(new Fish(canvas, isDarkTheme, jumpDelay));
    }
    
    // Create night sky for dark theme or stars for light theme
    let nightSky: NightSky | null = null;
    const stars: Star[] = [];
    
    if (isDarkTheme) {
      nightSky = new NightSky(canvas);
    } else {
      // Create stars for light theme (fewer stars visible during day)
      for (let i = 0; i < starCount / 4; i++) { // Fewer stars visible during day
        stars.push(new Star(canvas));
      }
    }
    
    // Create sun or moon based on theme and current time
    const sunMoon = new SunMoon(canvas, isDarkTheme);
    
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
    let lastMinute = -1;
    let currentSunMoon = sunMoon;
    
    const animate = (timestamp: number) => {
      animationFrameId = requestAnimationFrame(animate);
      
      const deltaTime = timestamp - lastTime;
      if (deltaTime < interval) return;
      
      // Clear canvas
      ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
      
      // Update time
      time += deltaTime * 0.001;
      
      if (isDarkTheme && nightSky) {
        // Use the enhanced night sky for dark theme
        nightSky.update();
        nightSky.draw(ctx, time);
      } else {
        // Draw basic sky gradient background for light theme
        const skyGradient = ctx.createLinearGradient(0, 0, 0, window.innerHeight * 0.7);
        // Light theme - day sky with more vibrant blue
        skyGradient.addColorStop(0, "rgba(100, 181, 246, 0.6)"); // More vibrant sky blue
        skyGradient.addColorStop(0.5, "rgba(100, 181, 246, 0.5)");
        skyGradient.addColorStop(1, "rgba(100, 181, 246, 0.4)");
        ctx.fillStyle = skyGradient;
        ctx.fillRect(0, 0, window.innerWidth, window.innerHeight);
        
        // Draw stars if any (fewer visible during day)
        stars.forEach(star => {
          star.update();
          star.draw(ctx, time);
        });
      }
      
      // Check if we need to update the sun/moon position (every minute)
      const now = new Date();
      const currentMinute = now.getMinutes();
      if (currentMinute !== lastMinute) {
        currentSunMoon = new SunMoon(canvas, isDarkTheme);
        lastMinute = currentMinute;
      }
      
      // Draw sun or moon with current time position
      currentSunMoon.draw(ctx, time);
      
      // Draw clouds in light mode
      if (!isDarkTheme) {
        clouds.forEach(cloud => {
          cloud.update();
          cloud.draw(ctx);
        });
      }
      
      // Draw waves in random order for more scattered appearance
      const waveDrawOrder = [...waves].sort(() => Math.random() - 0.5);
      waveDrawOrder.forEach(wave => {
        wave.draw(ctx, time, mouseX, mouseY, currentSunMoon);
      });

      // Update and draw particles
      particles.forEach(particle => {
        particle.update(time);
        particle.draw(ctx);
      });
      
      // Update and draw birds (only in light mode)
      if (!isDarkTheme && birds.length > 0) {
        birds.forEach(bird => {
          bird.update(time);
          bird.draw(ctx, time);
        });
      }
      
      // Update and draw boats
      boats.forEach(boat => {
        boat.update(time);
        // Use the wave corresponding to the boat's assigned waveIndex
        // Ensure wave index is valid
        const waveIndex = boat.waveIndex % waves.length;
        const waveToFollow = waves[waveIndex];
        // Get wave height at boat's current x position
        // This ensures the boat always sits on the water
        const waveHeight = waveToFollow.getWaveHeight(boat.x, time);
        boat.draw(ctx, time, waveHeight);
      });
      
      // Update and draw fish - use random waves for each fish
      fishes.forEach((fish, index) => {
        fish.update(time);
        // Use different waves for different fish
        const waveIndex = index % waves.length;
        fish.draw(ctx, time, waves[waveIndex].getWaveHeight(fish.x, time));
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
  }, [theme, waveCount, speed, amplitude, boatCount, birdCount, starCount, cloudCount]);
  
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
import React, { useEffect, useRef } from "react";
import { useTheme } from "../ThemeProvider";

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

// Bird class for flying animation
class Bird {
  x: number;
  y: number;
  size: number;
  speed: number;
  color: string;
  accentColor: string;
  canvas: HTMLCanvasElement;
  wingOffset: number;
  wingSpeed: number;
  flapAmplitude: number;
  verticalSpeed: number;
  verticalAmplitude: number;
  verticalOffset: number;
  birdType: number;
  direction: number; // 1 for right, -1 for left
  
  constructor(canvas: HTMLCanvasElement, isDarkTheme: boolean) {
    this.canvas = canvas;
    this.size = 5 + Math.random() * 8; // Random size between 5-13
    
    // Randomly start from left or right side
    this.direction = Math.random() > 0.5 ? 1 : -1;
    
    // Position based on direction
    if (this.direction > 0) {
      // Flying right, start from left side
      this.x = -this.size * 3;
    } else {
      // Flying left, start from right side
      this.x = canvas.width / window.devicePixelRatio + this.size * 3;
    }
    
    // Position in top 40% of screen
    this.y = (canvas.height / window.devicePixelRatio) * (0.1 + Math.random() * 0.3);
    
    this.speed = (15 + Math.random() * 25) * this.direction; // Speed with direction
    this.wingOffset = Math.random() * Math.PI * 2; // Random wing phase
    this.wingSpeed = 5 + Math.random() * 10; // How fast wings flap
    this.flapAmplitude = 0.3 + Math.random() * 0.4; // How much wings flap
    
    // Vertical movement
    this.verticalSpeed = 0.2 + Math.random() * 0.4;
    this.verticalAmplitude = 10 + Math.random() * 20;
    this.verticalOffset = Math.random() * Math.PI * 2;
    
    // Different bird types (0-4)
    this.birdType = Math.floor(Math.random() * 5);
    
    // Set colors based on theme
    if (isDarkTheme) {
      // Dark theme - lighter birds with more variety
      const hue = Math.random() > 0.7 ? 
        Math.random() * 60 : // Yellow/orange tones for some birds
        180 + Math.random() * 60; // Blue/purple tones for others
      
      const saturation = 20 + Math.random() * 30;
      const lightness = 70 + Math.random() * 20;
      this.color = `hsla(${hue}, ${saturation}%, ${lightness}%, 0.9)`;
      
      // Accent color for details
      this.accentColor = `hsla(${hue + 30}, ${saturation + 20}%, ${lightness - 20}%, 0.9)`;
    } else {
      // Light theme - darker birds with more variety
      const hue = Math.random() > 0.7 ? 
        Math.random() * 60 + 20 : // Brown/orange tones for some birds
        200 + Math.random() * 40; // Blue/teal tones for others
      
      const saturation = 30 + Math.random() * 40;
      const lightness = 20 + Math.random() * 30;
      this.color = `hsla(${hue}, ${saturation}%, ${lightness}%, 0.9)`;
      
      // Accent color for details
      this.accentColor = `hsla(${hue - 20}, ${saturation - 10}%, ${lightness + 10}%, 0.9)`;
    }
  }
  
  update(time: number) {
    // Move horizontally
    this.x += this.speed * 0.01;
    
    // Vertical bobbing motion
    this.y += Math.sin(time * this.verticalSpeed + this.verticalOffset) * 0.1;
    
    // Reset when off-screen
    const width = this.canvas.width / window.devicePixelRatio;
    if ((this.direction > 0 && this.x > width + this.size * 3) || 
        (this.direction < 0 && this.x < -this.size * 3)) {
      
      // Switch direction occasionally
      if (Math.random() > 0.7) {
        this.direction *= -1;
      }
      
      if (this.direction > 0) {
        // Reset to left side
        this.x = -this.size * 3;
      } else {
        // Reset to right side
        this.x = width + this.size * 3;
      }
      
      // Randomize height
      this.y = (this.canvas.height / window.devicePixelRatio) * (0.1 + Math.random() * 0.3);
      
      // Randomize speed
      this.speed = (15 + Math.random() * 25) * this.direction;
    }
  }
  
  // Helper method to draw a seagull
  drawSeagull(ctx: CanvasRenderingContext2D, wingFlap: number) {
    // Body
    ctx.fillStyle = this.color;
    ctx.beginPath();
    ctx.ellipse(0, 0, this.size * 1.5, this.size * 0.7, 0, 0, Math.PI * 2);
    ctx.fill();
    
    // Head
    ctx.beginPath();
    ctx.arc(this.size * 1.2, -this.size * 0.3, this.size * 0.5, 0, Math.PI * 2);
    ctx.fill();
    
    // Eye
    ctx.fillStyle = 'rgba(0, 0, 0, 0.8)';
    ctx.beginPath();
    ctx.arc(this.size * 1.4, -this.size * 0.4, this.size * 0.12, 0, Math.PI * 2);
    ctx.fill();
    
    // Beak
    ctx.fillStyle = 'rgba(255, 180, 0, 0.9)';
    ctx.beginPath();
    ctx.moveTo(this.size * 1.7, -this.size * 0.3);
    ctx.lineTo(this.size * 2.2, -this.size * 0.2);
    ctx.lineTo(this.size * 1.7, -this.size * 0.1);
    ctx.closePath();
    ctx.fill();
    
    // Wings - dynamic flapping
    ctx.fillStyle = this.color;
    
    // Left wing
    ctx.beginPath();
    ctx.moveTo(-this.size * 0.2, 0);
    // Wing shape changes based on flap position
    if (wingFlap > 0) {
      // Wing up position - more curved
      ctx.bezierCurveTo(
        -this.size * 1.5, -this.size * 2 * wingFlap,
        -this.size * 3, -this.size * 1.5 * wingFlap,
        -this.size * 3.5, -this.size * 0.5 * wingFlap
      );
      ctx.lineTo(-this.size * 3, 0);
    } else {
      // Wing down position - more straight
      ctx.bezierCurveTo(
        -this.size * 1.5, this.size * 0.5 * -wingFlap,
        -this.size * 2.5, this.size * -wingFlap,
        -this.size * 3.5, this.size * 0.5 * -wingFlap
      );
    }
    ctx.lineTo(-this.size * 0.2, 0);
    ctx.closePath();
    ctx.fill();
    
    // Right wing (smaller, behind body)
    ctx.beginPath();
    ctx.moveTo(this.size * 0.2, 0);
    if (wingFlap > 0) {
      ctx.bezierCurveTo(
        this.size * 0.8, -this.size * 1.5 * wingFlap,
        this.size * 1.2, -this.size * 1.2 * wingFlap,
        this.size * 1.8, -this.size * 0.5 * wingFlap
      );
    } else {
      ctx.bezierCurveTo(
        this.size * 0.8, this.size * 0.5 * -wingFlap,
        this.size * 1.2, this.size * -wingFlap,
        this.size * 1.8, this.size * 0.5 * -wingFlap
      );
    }
    ctx.lineTo(this.size * 0.2, 0);
    ctx.closePath();
    ctx.fill();
    
    // Tail
    ctx.fillStyle = this.color;
    ctx.beginPath();
    ctx.moveTo(-this.size * 1.5, 0);
    ctx.lineTo(-this.size * 2.5, -this.size * 0.6);
    ctx.lineTo(-this.size * 2.2, 0);
    ctx.lineTo(-this.size * 2.5, this.size * 0.6);
    ctx.closePath();
    ctx.fill();
    
    // Legs (only visible when wings are up)
    if (wingFlap > 0.2) {
      ctx.strokeStyle = 'rgba(255, 180, 0, 0.9)';
      ctx.lineWidth = this.size / 10;
      
      // Left leg
      ctx.beginPath();
      ctx.moveTo(-this.size * 0.5, this.size * 0.6);
      ctx.lineTo(-this.size * 0.7, this.size * 1.2);
      ctx.stroke();
      
      // Right leg
      ctx.beginPath();
      ctx.moveTo(0, this.size * 0.6);
      ctx.lineTo(-this.size * 0.2, this.size * 1.2);
      ctx.stroke();
    }
  }
  
  // Helper method to draw a crow/raven
  drawCrow(ctx: CanvasRenderingContext2D, wingFlap: number) {
    // Body
    ctx.fillStyle = this.color;
    ctx.beginPath();
    ctx.ellipse(0, 0, this.size * 1.6, this.size * 0.8, 0, 0, Math.PI * 2);
    ctx.fill();
    
    // Head
    ctx.beginPath();
    ctx.arc(this.size * 1.3, -this.size * 0.2, this.size * 0.6, 0, Math.PI * 2);
    ctx.fill();
    
    // Eye
    ctx.fillStyle = 'rgba(200, 200, 200, 0.9)';
    ctx.beginPath();
    ctx.arc(this.size * 1.5, -this.size * 0.3, this.size * 0.15, 0, Math.PI * 2);
    ctx.fill();
    
    // Pupil
    ctx.fillStyle = 'rgba(0, 0, 0, 0.9)';
    ctx.beginPath();
    ctx.arc(this.size * 1.5, -this.size * 0.3, this.size * 0.08, 0, Math.PI * 2);
    ctx.fill();
    
    // Beak - sharp and pointed
    ctx.fillStyle = this.color;
    ctx.beginPath();
    ctx.moveTo(this.size * 1.8, -this.size * 0.3);
    ctx.lineTo(this.size * 2.5, -this.size * 0.1);
    ctx.lineTo(this.size * 1.8, this.size * 0.1);
    ctx.closePath();
    ctx.fill();
    
    // Wings with detailed feathers
    ctx.fillStyle = this.color;
    
    // Main wing
    ctx.beginPath();
    ctx.moveTo(-this.size * 0.2, 0);
    
    if (wingFlap > 0) {
      // Wing up - show feather details
      ctx.bezierCurveTo(
        -this.size * 1.5, -this.size * 2 * wingFlap,
        -this.size * 3, -this.size * 1.5 * wingFlap,
        -this.size * 4, -this.size * 0.5 * wingFlap
      );
      
      // Draw feather details
      for (let i = 1; i <= 5; i++) {
        const featherX = -this.size * (0.5 + i * 0.7);
        const featherY = -this.size * wingFlap * (1.5 - i * 0.2);
        const featherLength = this.size * 0.8;
        
        ctx.lineTo(featherX, featherY);
        ctx.lineTo(featherX - featherLength * 0.2, featherY + featherLength * 0.3);
      }
      
      ctx.lineTo(-this.size * 4, 0);
    } else {
      // Wing down
      ctx.bezierCurveTo(
        -this.size * 1.5, this.size * 0.5 * -wingFlap,
        -this.size * 3, this.size * -wingFlap,
        -this.size * 4, this.size * 0.5 * -wingFlap
      );
    }
    
    ctx.lineTo(-this.size * 0.2, 0);
    ctx.closePath();
    ctx.fill();
    
    // Tail - fan shaped with feather details
    ctx.fillStyle = this.color;
    ctx.beginPath();
    ctx.moveTo(-this.size * 1.5, 0);
    ctx.lineTo(-this.size * 3, -this.size * 0.5);
    ctx.lineTo(-this.size * 3.2, -this.size * 0.2);
    ctx.lineTo(-this.size * 3.3, 0);
    ctx.lineTo(-this.size * 3.2, this.size * 0.2);
    ctx.lineTo(-this.size * 3, this.size * 0.5);
    ctx.closePath();
    ctx.fill();
  }
  
  // Helper method to draw a hummingbird
  drawHummingbird(ctx: CanvasRenderingContext2D, wingFlap: number) {
    // Very small body
    ctx.fillStyle = this.color;
    ctx.beginPath();
    ctx.ellipse(0, 0, this.size * 1.2, this.size * 0.5, 0, 0, Math.PI * 2);
    ctx.fill();
    
    // Head
    ctx.beginPath();
    ctx.arc(this.size * 0.9, -this.size * 0.1, this.size * 0.4, 0, Math.PI * 2);
    ctx.fill();
    
    // Eye
    ctx.fillStyle = 'rgba(0, 0, 0, 0.9)';
    ctx.beginPath();
    ctx.arc(this.size * 1.1, -this.size * 0.2, this.size * 0.1, 0, Math.PI * 2);
    ctx.fill();
    
    // Long thin beak
    ctx.strokeStyle = 'rgba(0, 0, 0, 0.8)';
    ctx.lineWidth = this.size / 12;
    ctx.beginPath();
    ctx.moveTo(this.size * 1.3, -this.size * 0.1);
    ctx.lineTo(this.size * 2.5, -this.size * 0.05);
    ctx.stroke();
    
    // Iridescent throat patch
    const gradient = ctx.createRadialGradient(
      this.size * 0.7, this.size * 0.1, 0,
      this.size * 0.7, this.size * 0.1, this.size * 0.5
    );
    gradient.addColorStop(0, 'rgba(255, 0, 100, 0.9)');
    gradient.addColorStop(0.5, 'rgba(200, 0, 255, 0.8)');
    gradient.addColorStop(1, 'rgba(100, 0, 255, 0.7)');
    
    ctx.fillStyle = gradient;
    ctx.beginPath();
    ctx.ellipse(this.size * 0.7, this.size * 0.1, this.size * 0.4, this.size * 0.3, 0, 0, Math.PI * 2);
    ctx.fill();
    
    // Fast fluttering wings (blur effect)
    ctx.fillStyle = 'rgba(255, 255, 255, 0.3)';
    
    // Left wing blur
    ctx.beginPath();
    ctx.ellipse(
      -this.size * 0.2, 
      0, 
      this.size * 1.5, 
      this.size * 0.8 * (1 + Math.abs(wingFlap)), 
      Math.PI / 4 * (1 - wingFlap), 
      0, 
      Math.PI * 2
    );
    ctx.fill();
    
    // Right wing blur
    ctx.beginPath();
    ctx.ellipse(
      this.size * 0.2, 
      0, 
      this.size * 1.5, 
      this.size * 0.8 * (1 + Math.abs(wingFlap)), 
      -Math.PI / 4 * (1 - wingFlap), 
      0, 
      Math.PI * 2
    );
    ctx.fill();
    
    // Tail
    ctx.fillStyle = this.color;
    ctx.beginPath();
    ctx.moveTo(-this.size * 1.2, 0);
    ctx.lineTo(-this.size * 2.2, -this.size * 0.4);
    ctx.lineTo(-this.size * 2.5, 0);
    ctx.lineTo(-this.size * 2.2, this.size * 0.4);
    ctx.closePath();
    ctx.fill();
  }
  
  // Helper method to draw a songbird
  drawSongbird(ctx: CanvasRenderingContext2D, wingFlap: number) {
    // Rounded body
    ctx.fillStyle = this.color;
    ctx.beginPath();
    ctx.ellipse(0, 0, this.size * 1.2, this.size * 0.9, 0, 0, Math.PI * 2);
    ctx.fill();
    
    // Head
    ctx.beginPath();
    ctx.arc(this.size * 0.9, -this.size * 0.5, this.size * 0.6, 0, Math.PI * 2);
    ctx.fill();
    
    // Eye
    ctx.fillStyle = 'rgba(0, 0, 0, 0.9)';
    ctx.beginPath();
    ctx.arc(this.size * 1.1, -this.size * 0.6, this.size * 0.15, 0, Math.PI * 2);
    ctx.fill();
    
    // Small beak
    ctx.fillStyle = this.accentColor;
    ctx.beginPath();
    ctx.moveTo(this.size * 1.5, -this.size * 0.6);
    ctx.lineTo(this.size * 1.9, -this.size * 0.5);
    ctx.lineTo(this.size * 1.5, -this.size * 0.4);
    ctx.closePath();
    ctx.fill();
    
    // Breast with different color
    ctx.fillStyle = this.accentColor;
    ctx.beginPath();
    ctx.ellipse(this.size * 0.4, this.size * 0.2, this.size * 0.8, this.size * 0.7, 0, 0, Math.PI * 2);
    ctx.fill();
    
    // Wings
    ctx.fillStyle = this.color;
    
    // Wing
    ctx.beginPath();
    ctx.moveTo(0, -this.size * 0.2);
    
    if (wingFlap > 0) {
      // Wing up
      ctx.bezierCurveTo(
        -this.size * 0.5, -this.size * 1.5 * wingFlap,
        -this.size * 1.5, -this.size * 2 * wingFlap,
        -this.size * 2.5, -this.size * wingFlap
      );
      ctx.lineTo(-this.size * 2, this.size * 0.2);
    } else {
      // Wing down
      ctx.bezierCurveTo(
        -this.size * 0.5, this.size * 0.5 * -wingFlap,
        -this.size * 1.5, this.size * -wingFlap,
        -this.size * 2.5, this.size * 0.5 * -wingFlap
      );
    }
    
    ctx.lineTo(0, this.size * 0.2);
    ctx.closePath();
    ctx.fill();
    
    // Tail
    ctx.fillStyle = this.color;
    ctx.beginPath();
    ctx.moveTo(-this.size * 1.2, this.size * 0.1);
    ctx.lineTo(-this.size * 2.2, -this.size * 0.3);
    ctx.lineTo(-this.size * 2.4, 0);
    ctx.lineTo(-this.size * 2.2, this.size * 0.3);
    ctx.closePath();
    ctx.fill();
    
    // Legs
    if (wingFlap > 0.1) {
      ctx.strokeStyle = 'rgba(100, 100, 100, 0.9)';
      ctx.lineWidth = this.size / 12;
      
      // Left leg
      ctx.beginPath();
      ctx.moveTo(-this.size * 0.3, this.size * 0.8);
      ctx.lineTo(-this.size * 0.4, this.size * 1.3);
      ctx.stroke();
      
      // Right leg
      ctx.beginPath();
      ctx.moveTo(this.size * 0.3, this.size * 0.8);
      ctx.lineTo(this.size * 0.2, this.size * 1.3);
      ctx.stroke();
    }
  }
  
  // Helper method to draw a hawk/eagle
  drawHawk(ctx: CanvasRenderingContext2D, wingFlap: number) {
    // Body
    ctx.fillStyle = this.color;
    ctx.beginPath();
    ctx.ellipse(0, 0, this.size * 1.8, this.size * 0.9, 0, 0, Math.PI * 2);
    ctx.fill();
    
    // Head
    ctx.beginPath();
    ctx.arc(this.size * 1.4, -this.size * 0.3, this.size * 0.7, 0, Math.PI * 2);
    ctx.fill();
    
    // Eye - fierce look
    ctx.fillStyle = 'rgba(255, 220, 0, 0.9)';
    ctx.beginPath();
    ctx.arc(this.size * 1.6, -this.size * 0.4, this.size * 0.2, 0, Math.PI * 2);
    ctx.fill();
    
    // Pupil
    ctx.fillStyle = 'rgba(0, 0, 0, 0.9)';
    ctx.beginPath();
    ctx.arc(this.size * 1.6, -this.size * 0.4, this.size * 0.1, 0, Math.PI * 2);
    ctx.fill();
    
    // Hooked beak
    ctx.fillStyle = this.accentColor;
    ctx.beginPath();
    ctx.moveTo(this.size * 2.0, -this.size * 0.5);
    ctx.quadraticCurveTo(
      this.size * 2.5, -this.size * 0.3,
      this.size * 2.3, this.size * 0.1
    );
    ctx.lineTo(this.size * 1.9, -this.size * 0.1);
    ctx.closePath();
    ctx.fill();
    
    // Wings with detailed feathers
    ctx.fillStyle = this.color;
    
    // Main wing
    ctx.beginPath();
    ctx.moveTo(-this.size * 0.2, 0);
    
    if (wingFlap > 0) {
      // Wing up - show spread feathers
      ctx.bezierCurveTo(
        -this.size * 2, -this.size * 2 * wingFlap,
        -this.size * 4, -this.size * 1.5 * wingFlap,
        -this.size * 5, -this.size * 0.5 * wingFlap
      );
      
      // Draw primary feathers
      for (let i = 1; i <= 6; i++) {
        const featherX = -this.size * (1 + i * 0.7);
        const featherY = -this.size * wingFlap * (1.2 - i * 0.15);
        const featherLength = this.size * 0.9;
        
        ctx.lineTo(featherX, featherY);
        ctx.lineTo(featherX - featherLength * 0.2, featherY + featherLength * 0.3);
      }
      
      ctx.lineTo(-this.size * 5, 0);
    } else {
      // Wing down - more streamlined
      ctx.bezierCurveTo(
        -this.size * 2, this.size * 0.5 * -wingFlap,
        -this.size * 4, this.size * -wingFlap,
        -this.size * 5, this.size * 0.5 * -wingFlap
      );
    }
    
    ctx.lineTo(-this.size * 0.2, 0);
    ctx.closePath();
    ctx.fill();
    
    // Tail - fan shaped with feather details
    ctx.fillStyle = this.color;
    ctx.beginPath();
    ctx.moveTo(-this.size * 1.8, 0);
    ctx.lineTo(-this.size * 3.5, -this.size * 0.8);
    ctx.lineTo(-this.size * 3.8, -this.size * 0.4);
    ctx.lineTo(-this.size * 4.0, 0);
    ctx.lineTo(-this.size * 3.8, this.size * 0.4);
    ctx.lineTo(-this.size * 3.5, this.size * 0.8);
    ctx.closePath();
    ctx.fill();
    
    // Talons (only visible when wings are up)
    if (wingFlap > 0.2) {
      ctx.fillStyle = this.accentColor;
      
      // Left talon
      ctx.beginPath();
      ctx.moveTo(-this.size * 0.5, this.size * 0.8);
      ctx.lineTo(-this.size * 0.7, this.size * 1.2);
      ctx.lineTo(-this.size * 0.5, this.size * 1.3);
      ctx.lineTo(-this.size * 0.3, this.size * 1.2);
      ctx.closePath();
      ctx.fill();
      
      // Right talon
      ctx.beginPath();
      ctx.moveTo(this.size * 0.5, this.size * 0.8);
      ctx.lineTo(this.size * 0.3, this.size * 1.2);
      ctx.lineTo(this.size * 0.5, this.size * 1.3);
      ctx.lineTo(this.size * 0.7, this.size * 1.2);
      ctx.closePath();
      ctx.fill();
    }
  }
  
  draw(ctx: CanvasRenderingContext2D, time: number) {
    // Calculate wing flap
    const wingFlap = Math.sin(time * this.wingSpeed + this.wingOffset) * this.flapAmplitude;
    
    // Save context
    ctx.save();
    
    // Move to bird position
    ctx.translate(this.x, this.y);
    
    // Scale based on direction
    ctx.scale(this.direction, 1);
    
    // Draw bird based on type
    switch(this.birdType) {
      case 0: // Seagull
        this.drawSeagull(ctx, wingFlap);
        break;
        
      case 1: // Crow/Raven
        this.drawCrow(ctx, wingFlap);
        break;
        
      case 2: // Hummingbird
        this.drawHummingbird(ctx, wingFlap);
        break;
        
      case 3: // Songbird
        this.drawSongbird(ctx, wingFlap);
        break;
        
      case 4: // Hawk/Eagle
      default:
        this.drawHawk(ctx, wingFlap);
        break;
    }
    
    // Restore context
    ctx.restore();
  }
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
  boatType: number; // Different boat designs
  waveIndex: number; // Which wave this boat follows
  
  constructor(
    canvas: HTMLCanvasElement, 
    isDarkTheme: boolean, 
    initialOffset: number = 0,
    verticalVariation: number = 0,
    waveIndex: number = 0 // Default to first wave
  ) {
    this.canvas = canvas;
    this.width = 40 + Math.random() * 30; // Random size between 40-70
    this.height = this.width * 0.7;
    this.x = initialOffset; // Start with provided offset
    // Apply vertical variation to y position
    this.y = canvas.height / window.devicePixelRatio * (0.6 + verticalVariation); // Position with variation
    this.speed = 20 + Math.random() * 30; // Random speed
    this.bobOffset = Math.random() * Math.PI * 2;
    this.boatType = Math.floor(Math.random() * 5); // 0-4 for different boat types
    this.waveIndex = waveIndex;
    
    // Set colors based on theme
    if (isDarkTheme) {
      // Dark theme colors
      this.color = `rgba(${30 + Math.random() * 20}, ${40 + Math.random() * 20}, ${70 + Math.random() * 30}, 0.8)`;
      this.sailColor = `rgba(${200 + Math.random() * 55}, ${220 + Math.random() * 35}, ${240 + Math.random() * 15}, 0.9)`;
    } else {
      // Light theme colors
      this.color = `rgba(${50 + Math.random() * 30}, ${70 + Math.random() * 30}, ${110 + Math.random() * 40}, 0.8)`;
      this.sailColor = `rgba(${240 + Math.random() * 15}, ${240 + Math.random() * 15}, ${240 + Math.random() * 15}, 0.9)`;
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
  
  // Helper method to draw smoke for steamboat
  drawSteamboatSmoke(ctx: CanvasRenderingContext2D, time: number) {
    ctx.fillStyle = 'rgba(255, 255, 255, 0.2)';
    for (let i = -1; i <= 1; i += 2) {
      // Smoke base position
      const smokeBaseY = -this.height * 0.85;
      const smokeBaseX = i * this.width/6;
      
      // Multiple smoke puffs
      for (let j = 1; j <= 3; j++) {
        const puffSize = (this.width/15) * j * 0.8;
        const yOffset = j * this.height/6;
        
        ctx.beginPath();
        ctx.arc(
          smokeBaseX + Math.sin(time * 0.5 + j) * 5, 
          smokeBaseY - yOffset, 
          puffSize, 
          0, Math.PI * 2
        );
        ctx.fill();
      }
    }
  }
  
  // Helper method to draw animated paddlewheel
  drawPaddlewheel(ctx: CanvasRenderingContext2D, time: number) {
    const wheelX = this.width/2 - this.width/20;
    const wheelY = -this.height/8;
    const wheelRadiusX = this.width/10;
    const wheelRadiusY = this.height/5;
    
    // Outer wheel rim
    ctx.fillStyle = 'rgba(100, 70, 50, 0.9)';
    ctx.beginPath();
    ctx.ellipse(wheelX, wheelY, wheelRadiusX, wheelRadiusY, 0, 0, Math.PI * 2);
    ctx.fill();
    
    // Wheel outline
    ctx.strokeStyle = 'rgba(60, 40, 30, 0.8)';
    ctx.lineWidth = 1.5;
    ctx.stroke();
    
    // Inner hub
    ctx.fillStyle = 'rgba(80, 50, 30, 0.9)';
    ctx.beginPath();
    ctx.arc(wheelX, wheelY, wheelRadiusX/3, 0, Math.PI * 2);
    ctx.fill();
    
    // Paddlewheel spokes and paddles
    ctx.strokeStyle = 'rgba(60, 40, 30, 0.8)';
    ctx.lineWidth = 1;
    
    // Draw 8 spokes with paddles
    for (let i = 0; i < 8; i++) {
      const angle = (time * 2 + i * Math.PI/4) % (Math.PI * 2);
      const cosAngle = Math.cos(angle);
      const sinAngle = Math.sin(angle);
      
      // Draw spoke
      ctx.beginPath();
      ctx.moveTo(wheelX, wheelY);
      ctx.lineTo(
        wheelX + cosAngle * wheelRadiusX,
        wheelY + sinAngle * wheelRadiusY
      );
      ctx.stroke();
      
      // Draw paddle (only when visible - front half of wheel)
      if (cosAngle > 0) {
        // Paddle dimensions
        const paddleWidth = wheelRadiusX * 0.3;
        const paddleHeight = wheelRadiusY * 0.4;
        
        // Calculate paddle position
        const paddleX = wheelX + cosAngle * wheelRadiusX * 0.8;
        const paddleY = wheelY + sinAngle * wheelRadiusY * 0.8;
        
        // Save context to restore after rotation
        ctx.save();
        ctx.translate(paddleX, paddleY);
        ctx.rotate(angle + Math.PI/2); // Rotate perpendicular to spoke
        
        // Draw paddle rectangle
        ctx.fillStyle = 'rgba(180, 160, 140, 0.9)';
        ctx.fillRect(-paddleWidth/2, -paddleHeight/2, paddleWidth, paddleHeight);
        ctx.strokeStyle = 'rgba(60, 40, 30, 0.8)';
        ctx.lineWidth = 0.5;
        ctx.strokeRect(-paddleWidth/2, -paddleHeight/2, paddleWidth, paddleHeight);
        
        // Restore context
        ctx.restore();
      }
    }
    
    // Water splash effect at bottom of wheel
    ctx.fillStyle = 'rgba(255, 255, 255, 0.3)';
    for (let i = 0; i < 5; i++) {
      const splashX = wheelX + (Math.random() * wheelRadiusX * 0.5) - (wheelRadiusX * 0.25);
      const splashY = wheelY + wheelRadiusY * 0.9;
      const splashSize = Math.random() * 4 + 2;
      
      ctx.beginPath();
      ctx.arc(splashX, splashY, splashSize, 0, Math.PI * 2);
      ctx.fill();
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
    
    // Define colors that might be needed for different boat types
    const cabinColor = 'rgba(240, 240, 240, 0.9)';
    
    switch(this.boatType) {
      case 0: // Detailed sailboat
        // Hull with more detailed shape
        ctx.beginPath();
        ctx.moveTo(-this.width/2, 0);
        // Create more realistic hull shape with keel
        ctx.bezierCurveTo(
          -this.width/2, this.height/2,
          -this.width/4, this.height/1.8,
          0, this.height/2
        );
        ctx.bezierCurveTo(
          this.width/4, this.height/1.8,
          this.width/2, this.height/2,
          this.width/2, 0
        );
        ctx.closePath();
        ctx.fill();
        
        // Hull outline for definition
        ctx.strokeStyle = 'rgba(0, 0, 0, 0.3)';
        ctx.lineWidth = 0.5;
        ctx.stroke();
        
        // Draw deck
        ctx.fillStyle = 'rgba(240, 230, 210, 0.9)';
        ctx.beginPath();
        ctx.moveTo(-this.width/2, 0);
        ctx.lineTo(-this.width/2.5, -this.height/8);
        ctx.lineTo(this.width/2.5, -this.height/8);
        ctx.lineTo(this.width/2, 0);
        ctx.closePath();
        ctx.fill();
        
        // Draw mast
        ctx.strokeStyle = '#8B4513';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(0, -this.height/8);
        ctx.lineTo(0, -this.height * 1.2);
        ctx.stroke();
        
        // Draw boom
        ctx.strokeStyle = '#8B4513';
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.moveTo(0, -this.height * 0.3);
        ctx.lineTo(this.width/2 + this.width/10, -this.height * 0.3);
        ctx.stroke();
        
        // Draw main sail with curve
        ctx.fillStyle = this.sailColor;
        ctx.beginPath();
        ctx.moveTo(0, -this.height * 0.3); // Start at boom height
        ctx.lineTo(0, -this.height * 1.2); // Up to top of mast
        // Curved sail edge
        ctx.quadraticCurveTo(
          this.width/3, -this.height * 0.7,
          this.width/2 + this.width/10, -this.height * 0.3
        );
        ctx.closePath();
        ctx.fill();
        
        // Sail details - seams
        ctx.strokeStyle = 'rgba(255, 255, 255, 0.5)';
        ctx.lineWidth = 0.5;
        for (let i = 1; i < 4; i++) {
          ctx.beginPath();
          ctx.moveTo(0, -this.height * 0.3 - (i * this.height * 0.2));
          ctx.quadraticCurveTo(
            this.width/4, -this.height * 0.3 - (i * this.height * 0.15),
            this.width/3 + (this.width/10 * (4-i)), -this.height * 0.3
          );
          ctx.stroke();
        }
        
        // Draw jib sail with curve
        ctx.fillStyle = this.sailColor;
        ctx.beginPath();
        ctx.moveTo(0, -this.height * 0.4); // Attach point on mast
        ctx.lineTo(0, -this.height * 0.9); // Up the mast
        // Curved front edge
        ctx.quadraticCurveTo(
          -this.width/6, -this.height * 0.6,
          -this.width/2.2, -this.height/10
        );
        ctx.closePath();
        ctx.fill();
        
        // Jib sail seams
        ctx.beginPath();
        ctx.moveTo(0, -this.height * 0.65);
        ctx.quadraticCurveTo(
          -this.width/8, -this.height * 0.5,
          -this.width/3, -this.height/8
        );
        ctx.stroke();
        
        // Rigging lines
        ctx.strokeStyle = 'rgba(0, 0, 0, 0.4)';
        ctx.lineWidth = 0.5;
        // Forestay
        ctx.beginPath();
        ctx.moveTo(0, -this.height * 1.2);
        ctx.lineTo(-this.width/2.2, -this.height/10);
        ctx.stroke();
        // Backstay
        ctx.beginPath();
        ctx.moveTo(0, -this.height * 1.2);
        ctx.lineTo(this.width/2.2, -this.height/10);
        ctx.stroke();
        break;
        
      case 1: // Detailed fishing boat
        // Hull with more realistic shape
        ctx.beginPath();
        ctx.moveTo(-this.width/2, 0);
        ctx.bezierCurveTo(
          -this.width/2, this.height/2.5,
          -this.width/3, this.height/2,
          0, this.height/2
        );
        ctx.bezierCurveTo(
          this.width/3, this.height/2,
          this.width/2, this.height/2.5,
          this.width/2, 0
        );
        ctx.closePath();
        ctx.fill();
        
        // Hull outline
        ctx.strokeStyle = 'rgba(0, 0, 0, 0.3)';
        ctx.lineWidth = 0.5;
        ctx.stroke();
        
        // Draw deck
        ctx.fillStyle = 'rgba(220, 200, 180, 0.9)';
        ctx.beginPath();
        ctx.moveTo(-this.width/2, 0);
        ctx.lineTo(-this.width/2.2, -this.height/10);
        ctx.lineTo(this.width/2.2, -this.height/10);
        ctx.lineTo(this.width/2, 0);
        ctx.closePath();
                 ctx.fill();
         
         // Draw cabin with windows
         ctx.fillStyle = cabinColor;
        
        // Main cabin
        ctx.beginPath();
        ctx.moveTo(-this.width/3, -this.height/10);
        ctx.lineTo(-this.width/3, -this.height/2);
        ctx.lineTo(this.width/5, -this.height/2);
        ctx.lineTo(this.width/5, -this.height/10);
        ctx.closePath();
        ctx.fill();
        
        // Cabin top
        ctx.fillStyle = 'rgba(200, 200, 200, 0.9)';
        ctx.fillRect(-this.width/3.2, -this.height/2, this.width/2.8, this.height/10);
        
        // Windows
        ctx.fillStyle = 'rgba(100, 180, 220, 0.7)';
        // Front window
        ctx.fillRect(-this.width/3.5, -this.height/2.5, this.width/10, this.height/8);
        // Side windows
        for (let i = 0; i < 2; i++) {
          ctx.fillRect(-this.width/5 + (i * this.width/8), -this.height/2.5, this.width/12, this.height/8);
        }
        
        // Window frames
        ctx.strokeStyle = 'rgba(60, 60, 60, 0.8)';
        ctx.lineWidth = 0.8;
        ctx.strokeRect(-this.width/3.5, -this.height/2.5, this.width/10, this.height/8);
        for (let i = 0; i < 2; i++) {
          ctx.strokeRect(-this.width/5 + (i * this.width/8), -this.height/2.5, this.width/12, this.height/8);
        }
        
        // Draw fishing rod
        ctx.strokeStyle = '#8B4513';
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.moveTo(this.width/3, -this.height/10);
        ctx.lineTo(this.width/2, -this.height * 0.9);
        ctx.stroke();
        
        // Fishing line
        ctx.strokeStyle = 'rgba(255, 255, 255, 0.6)';
        ctx.lineWidth = 0.5;
        ctx.beginPath();
        ctx.moveTo(this.width/2, -this.height * 0.9);
        ctx.quadraticCurveTo(
          this.width/2 + 10, -this.height/2,
          this.width/2 + 15, this.height/3
        );
        ctx.stroke();
        
        // Fishing float
        ctx.fillStyle = 'rgba(255, 50, 50, 0.9)';
        ctx.beginPath();
        ctx.arc(this.width/2 + 15, this.height/3, 3, 0, Math.PI * 2);
        ctx.fill();
        
        // Radar/antenna
        ctx.strokeStyle = 'rgba(80, 80, 80, 0.9)';
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(-this.width/10, -this.height/2);
        ctx.lineTo(-this.width/10, -this.height * 0.7);
        ctx.stroke();
        
        // Radar dish
        ctx.beginPath();
        ctx.arc(-this.width/10, -this.height * 0.7, 3, 0, Math.PI * 2);
        ctx.stroke();
        break;
        
      case 2: // Detailed yacht/sailboat
        // Hull with more realistic shape
        ctx.beginPath();
        ctx.moveTo(-this.width/2, 0);
        // Sleeker hull shape
        ctx.bezierCurveTo(
          -this.width/2, this.height/3,
          -this.width/4, this.height/2.5,
          0, this.height/2.5
        );
        ctx.bezierCurveTo(
          this.width/4, this.height/2.5,
          this.width/2, this.height/3,
          this.width/2, 0
        );
        ctx.closePath();
        ctx.fill();
        
        // Hull outline
        ctx.strokeStyle = 'rgba(0, 0, 0, 0.3)';
        ctx.lineWidth = 0.5;
        ctx.stroke();
        
        // Draw deck
        ctx.fillStyle = 'rgba(250, 240, 230, 0.9)';
        ctx.beginPath();
        ctx.moveTo(-this.width/2, 0);
        ctx.lineTo(-this.width/2.2, -this.height/12);
        ctx.lineTo(this.width/2.2, -this.height/12);
        ctx.lineTo(this.width/2, 0);
        ctx.closePath();
        ctx.fill();
        
        // Draw cockpit/cabin outline
        ctx.fillStyle = 'rgba(240, 240, 240, 0.9)';
        ctx.beginPath();
        ctx.moveTo(-this.width/4, -this.height/12);
        ctx.lineTo(-this.width/4, -this.height/4);
        ctx.lineTo(this.width/4, -this.height/4);
        ctx.lineTo(this.width/4, -this.height/12);
        ctx.closePath();
        ctx.fill();
        
        // Cabin windows
        ctx.fillStyle = 'rgba(100, 180, 220, 0.7)';
        for (let i = -1; i <= 1; i+=2) {
          ctx.beginPath();
          ctx.ellipse(i * this.width/8, -this.height/6, this.width/16, this.height/12, 0, 0, Math.PI * 2);
          ctx.fill();
          
          // Window frames
          ctx.strokeStyle = 'rgba(60, 60, 60, 0.8)';
          ctx.lineWidth = 0.5;
          ctx.stroke();
        }
        
        // Draw mast
        ctx.strokeStyle = '#8B4513';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(0, -this.height/4);
        ctx.lineTo(0, -this.height * 1.3);
        ctx.stroke();
        
        // Draw boom
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.moveTo(0, -this.height * 0.4);
        ctx.lineTo(this.width/2 + this.width/8, -this.height * 0.4);
        ctx.stroke();
        
        // Draw main sail with curve
        ctx.fillStyle = this.sailColor;
        ctx.beginPath();
        ctx.moveTo(0, -this.height * 0.4); // Start at boom height
        ctx.lineTo(0, -this.height * 1.3); // Up to top of mast
        // Curved sail edge
        ctx.quadraticCurveTo(
          this.width/3, -this.height * 0.8,
          this.width/2 + this.width/8, -this.height * 0.4
        );
        ctx.closePath();
        ctx.fill();
        
        // Sail details - seams
        ctx.strokeStyle = 'rgba(255, 255, 255, 0.5)';
        ctx.lineWidth = 0.5;
        for (let i = 1; i < 5; i++) {
          ctx.beginPath();
          ctx.moveTo(0, -this.height * 0.4 - (i * this.height * 0.18));
          ctx.quadraticCurveTo(
            this.width/4, -this.height * 0.4 - (i * this.height * 0.12),
            this.width/3 + (this.width/10 * (5-i)), -this.height * 0.4
          );
          ctx.stroke();
        }
        
        // Draw jib sail with curve
        ctx.fillStyle = this.sailColor;
        ctx.beginPath();
        ctx.moveTo(0, -this.height * 0.5); // Attach point on mast
        ctx.lineTo(0, -this.height * 1.1); // Up the mast
        // Curved front edge
        ctx.quadraticCurveTo(
          -this.width/5, -this.height * 0.7,
          -this.width/2, -this.height/6
        );
        ctx.closePath();
        ctx.fill();
        
        // Jib sail seams
        ctx.beginPath();
        ctx.moveTo(0, -this.height * 0.8);
        ctx.quadraticCurveTo(
          -this.width/8, -this.height * 0.6,
          -this.width/3, -this.height/5
        );
        ctx.stroke();
        
        // Rigging lines
        ctx.strokeStyle = 'rgba(0, 0, 0, 0.4)';
        ctx.lineWidth = 0.5;
        // Forestay
        ctx.beginPath();
        ctx.moveTo(0, -this.height * 1.3);
        ctx.lineTo(-this.width/2, -this.height/6);
        ctx.stroke();
        // Backstay
        ctx.beginPath();
        ctx.moveTo(0, -this.height * 1.3);
        ctx.lineTo(this.width/2, -this.height/8);
        ctx.stroke();
        // Shrouds (side stays)
        ctx.beginPath();
        ctx.moveTo(0, -this.height * 1.2);
        ctx.lineTo(-this.width/3, -this.height/12);
        ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(0, -this.height * 1.2);
        ctx.lineTo(this.width/3, -this.height/12);
        ctx.stroke();
        break;
        
      case 3: // Luxury catamaran
        // Draw twin hulls
        for (let i = -1; i <= 1; i += 2) {
          ctx.fillStyle = this.color;
          ctx.beginPath();
          ctx.moveTo(i * this.width/3, 0);
          ctx.bezierCurveTo(
            i * this.width/3, this.height/4,
            i * this.width/4, this.height/3.5,
            i * this.width/6, this.height/3.5
          );
          ctx.bezierCurveTo(
            i * this.width/10, this.height/3.5,
            i * this.width/12, this.height/4,
            i * this.width/12, 0
          );
          ctx.closePath();
          ctx.fill();
          
          // Hull outline
          ctx.strokeStyle = 'rgba(0, 0, 0, 0.3)';
          ctx.lineWidth = 0.5;
          ctx.stroke();
        }
        
        // Draw connecting deck/platform
        ctx.fillStyle = 'rgba(250, 245, 240, 0.9)';
        ctx.beginPath();
        ctx.moveTo(-this.width/3, -this.height/15);
        ctx.lineTo(-this.width/3, 0);
        ctx.lineTo(this.width/3, 0);
        ctx.lineTo(this.width/3, -this.height/15);
        ctx.quadraticCurveTo(0, -this.height/10, -this.width/3, -this.height/15);
        ctx.closePath();
        ctx.fill();
        
        // Deck outline
        ctx.strokeStyle = 'rgba(60, 60, 60, 0.3)';
        ctx.lineWidth = 0.5;
        ctx.stroke();
        
        // Draw cabin structure
        ctx.fillStyle = 'rgba(250, 250, 250, 0.9)';
        ctx.beginPath();
        ctx.roundRect(-this.width/4, -this.height/2, this.width/2, this.height/2.5, 5);
        ctx.fill();
        ctx.strokeStyle = 'rgba(60, 60, 60, 0.4)';
        ctx.lineWidth = 0.5;
        ctx.stroke();
        
        // Cabin windows
        ctx.fillStyle = 'rgba(100, 200, 255, 0.6)';
        for (let i = -1; i <= 1; i += 0.8) {
          if (i === 0) continue; // Skip middle position
          ctx.beginPath();
          ctx.roundRect(i * this.width/8, -this.height/3, this.width/12, this.height/8, 2);
          ctx.fill();
          ctx.strokeStyle = 'rgba(60, 60, 60, 0.5)';
          ctx.lineWidth = 0.5;
          ctx.stroke();
        }
        
        // Front panoramic window
        ctx.beginPath();
        ctx.ellipse(0, -this.height/3, this.width/6, this.height/10, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = 'rgba(60, 60, 60, 0.5)';
        ctx.lineWidth = 0.5;
        ctx.stroke();
        
        // Upper deck
        ctx.fillStyle = 'rgba(240, 240, 240, 0.9)';
        ctx.beginPath();
        ctx.roundRect(-this.width/4.5, -this.height/2 - this.height/20, this.width/2.25, this.height/20, 3);
        ctx.fill();
        
        // Mast
        ctx.strokeStyle = '#8B4513';
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.moveTo(0, -this.height/2);
        ctx.lineTo(0, -this.height * 1.2);
        ctx.stroke();
        
        // Sail (triangular)
        ctx.fillStyle = this.sailColor;
        ctx.beginPath();
        ctx.moveTo(0, -this.height/2);
        ctx.lineTo(0, -this.height * 1.2);
        ctx.lineTo(this.width/2, -this.height/2);
        ctx.closePath();
        ctx.fill();
        
        // Sail seams
        ctx.strokeStyle = 'rgba(255, 255, 255, 0.5)';
        ctx.lineWidth = 0.5;
        for (let i = 1; i < 4; i++) {
          ctx.beginPath();
          ctx.moveTo(0, -this.height/2 - (i * this.height * 0.15));
          ctx.lineTo(this.width/2 * (1 - i/4), -this.height/2);
          ctx.stroke();
        }
        
        // Railings
        ctx.strokeStyle = 'rgba(200, 200, 200, 0.8)';
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(-this.width/3, -this.height/15);
        ctx.lineTo(-this.width/3, -this.height/6);
        ctx.lineTo(this.width/3, -this.height/6);
        ctx.lineTo(this.width/3, -this.height/15);
        ctx.stroke();
        
        // Railing posts
        for (let i = -3; i <= 3; i++) {
          ctx.beginPath();
          ctx.moveTo(i * this.width/9, -this.height/15);
          ctx.lineTo(i * this.width/9, -this.height/6);
          ctx.stroke();
        }
        break;
        
      case 4: // Steamboat/riverboat
        // Main hull
        ctx.fillStyle = this.color;
        ctx.beginPath();
        ctx.moveTo(-this.width/2, 0);
        ctx.bezierCurveTo(
          -this.width/2, this.height/3,
          -this.width/3, this.height/2.8,
          0, this.height/2.8
        );
        ctx.bezierCurveTo(
          this.width/3, this.height/2.8,
          this.width/2, this.height/3,
          this.width/2, 0
        );
        ctx.closePath();
        ctx.fill();
        
        // Hull outline
        ctx.strokeStyle = 'rgba(0, 0, 0, 0.3)';
        ctx.lineWidth = 0.5;
        ctx.stroke();
        
        // Main deck
        ctx.fillStyle = 'rgba(230, 210, 190, 0.9)';
        ctx.beginPath();
        ctx.moveTo(-this.width/2, -this.height/20);
        ctx.lineTo(-this.width/2.2, -this.height/10);
        ctx.lineTo(this.width/2.2, -this.height/10);
        ctx.lineTo(this.width/2, -this.height/20);
        ctx.closePath();
        ctx.fill();
        
        // Lower cabin/structure
        ctx.fillStyle = 'rgba(255, 250, 240, 0.9)';
        ctx.beginPath();
        ctx.moveTo(-this.width/2.5, -this.height/10);
        ctx.lineTo(-this.width/2.5, -this.height/3);
        ctx.lineTo(this.width/2.5, -this.height/3);
        ctx.lineTo(this.width/2.5, -this.height/10);
        ctx.closePath();
        ctx.fill();
        
        // Lower cabin outline
        ctx.strokeStyle = 'rgba(60, 60, 60, 0.3)';
        ctx.lineWidth = 0.5;
        ctx.stroke();
        
        // Upper cabin/wheelhouse
        ctx.fillStyle = 'rgba(255, 250, 240, 0.9)';
        ctx.beginPath();
        ctx.moveTo(-this.width/4, -this.height/3);
        ctx.lineTo(-this.width/4, -this.height/1.8);
        ctx.lineTo(this.width/4, -this.height/1.8);
        ctx.lineTo(this.width/4, -this.height/3);
        ctx.closePath();
        ctx.fill();
        
        // Upper cabin outline
        ctx.strokeStyle = 'rgba(60, 60, 60, 0.3)';
        ctx.lineWidth = 0.5;
        ctx.stroke();
        
        // Windows - lower deck
        ctx.fillStyle = 'rgba(100, 180, 220, 0.7)';
        for (let i = -2; i <= 2; i++) {
          ctx.beginPath();
          ctx.rect(i * this.width/6, -this.height/5, this.width/14, this.height/12);
          ctx.fill();
          ctx.strokeStyle = 'rgba(60, 60, 60, 0.5)';
          ctx.lineWidth = 0.5;
          ctx.stroke();
        }
        
        // Windows - upper deck
        ctx.fillStyle = 'rgba(100, 180, 220, 0.7)';
        for (let i = -1; i <= 1; i++) {
          if (i === 0) continue; // Skip middle
          ctx.beginPath();
          ctx.rect(i * this.width/8, -this.height/2.2, this.width/16, this.height/12);
          ctx.fill();
          ctx.strokeStyle = 'rgba(60, 60, 60, 0.5)';
          ctx.lineWidth = 0.5;
          ctx.stroke();
        }
        
        // Front window (wheelhouse)
        ctx.beginPath();
        ctx.rect(-this.width/10, -this.height/2.2, this.width/5, this.height/12);
        ctx.fill();
        ctx.strokeStyle = 'rgba(60, 60, 60, 0.5)';
        ctx.lineWidth = 0.5;
        ctx.stroke();
        
        // Smokestacks
        for (let i = -1; i <= 1; i += 2) {
          ctx.fillStyle = 'rgba(80, 80, 80, 0.9)';
          ctx.beginPath();
          ctx.moveTo(i * this.width/6, -this.height/1.8);
          
          // Base of smokestack
          ctx.lineTo(i * this.width/6 - this.width/16, -this.height/1.8);
          ctx.lineTo(i * this.width/6 - this.width/16, -this.height * 0.9);
          ctx.lineTo(i * this.width/6 - this.width/12, -this.height * 0.85);
          ctx.lineTo(i * this.width/6 + this.width/12, -this.height * 0.85);
          ctx.lineTo(i * this.width/6 + this.width/16, -this.height * 0.9);
          ctx.lineTo(i * this.width/6 + this.width/16, -this.height/1.8);
          ctx.closePath();
          ctx.fill();
          
          // Smokestack ring
          ctx.strokeStyle = 'rgba(255, 220, 180, 0.8)';
          ctx.lineWidth = 1.5;
          ctx.beginPath();
          ctx.ellipse(i * this.width/6, -this.height * 0.95, this.width/20, this.width/40, 0, 0, Math.PI * 2);
          ctx.stroke();
        }
        
        // Draw smoke from smokestacks
        this.drawSteamboatSmoke(ctx, time);
        
        // Draw animated paddlewheel
        this.drawPaddlewheel(ctx, time);
        
        // Railings
        ctx.strokeStyle = 'rgba(255, 255, 255, 0.7)';
        ctx.lineWidth = 0.8;
        
        // Lower deck railings
        ctx.beginPath();
        ctx.moveTo(-this.width/2.5, -this.height/10);
        ctx.lineTo(-this.width/2.5, -this.height/6);
        ctx.lineTo(this.width/2.5, -this.height/6);
        ctx.lineTo(this.width/2.5, -this.height/10);
        ctx.stroke();
        
        // Upper deck railings
        ctx.beginPath();
        ctx.moveTo(-this.width/4, -this.height/3);
        ctx.lineTo(-this.width/4, -this.height/2.5);
        ctx.lineTo(this.width/4, -this.height/2.5);
        ctx.lineTo(this.width/4, -this.height/3);
        ctx.stroke();
        
        // Flag on top
        // Flag pole
        ctx.strokeStyle = 'rgba(150, 150, 150, 0.9)';
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(0, -this.height/1.8);
        ctx.lineTo(0, -this.height/1.8 - this.height/5);
        ctx.stroke();
        
        // Flag
        ctx.fillStyle = 'rgba(220, 50, 50, 0.9)';
        ctx.beginPath();
        ctx.moveTo(0, -this.height/1.8 - this.height/5);
        ctx.lineTo(0 + this.width/8, -this.height/1.8 - this.height/5 + this.height/20);
        ctx.lineTo(0, -this.height/1.8 - this.height/5 + this.height/10);
        ctx.closePath();
        ctx.fill();
        break;
    }
    
    // Restore context state
    ctx.restore();
  }
}

// Fish class for jumping animation
class Fish {
  x: number = 0;
  y: number = 0;
  size: number;
  speed: number;
  color: string;
  canvas: HTMLCanvasElement;
  jumpHeight: number;
  jumpTime: number;
  isJumping: boolean;
  jumpDuration: number;
  nextJumpTime: number;
  fishType: number;
  
  constructor(canvas: HTMLCanvasElement, isDarkTheme: boolean, jumpDelay: number = 0) {
    this.canvas = canvas;
    this.size = 10 + Math.random() * 15;
    this.resetPosition(); // This will set x and y values
    this.speed = 40 + Math.random() * 60;
    this.jumpHeight = 80 + Math.random() * 120;
    this.jumpTime = 0;
    this.isJumping = false;
    this.jumpDuration = 1.2 + Math.random() * 0.8; // 1.2-2 seconds for jump
    this.nextJumpTime = jumpDelay + Math.random() * 10; // Initial jump time with staggered delay
    this.fishType = Math.floor(Math.random() * 5); // 0-4 for different fish types
    
    // Set colors based on theme
    if (isDarkTheme) {
      const options = [
        'rgba(120, 180, 210, 0.9)', // Light blue
        'rgba(200, 210, 255, 0.9)', // Light purple
        'rgba(220, 220, 255, 0.9)', // Silver
        'rgba(255, 150, 150, 0.9)'  // Pinkish
      ];
      this.color = options[Math.floor(Math.random() * options.length)];
    } else {
      const options = [
        'rgba(70, 130, 180, 0.9)', // Steel blue
        'rgba(100, 149, 237, 0.9)', // Cornflower blue
        'rgba(30, 144, 255, 0.9)',  // Dodger blue
        'rgba(255, 69, 0, 0.9)'     // Orange-red
      ];
      this.color = options[Math.floor(Math.random() * options.length)];
    }
  }
  
  resetPosition() {
    // Position fish somewhere along the width of the canvas
    this.x = Math.random() * (this.canvas.width / window.devicePixelRatio);
    // Position below the waves (not visible until jump)
    this.y = this.canvas.height / window.devicePixelRatio + this.size;
  }
  
  update(time: number) {
    if (this.isJumping) {
      // Update jump progress
      this.jumpTime += 0.016; // Approximately 16ms per frame
      
      // Calculate jump arc (parabola)
      const progress = this.jumpTime / this.jumpDuration;
      
      if (progress >= 1) {
        // Jump complete, reset
        this.isJumping = false;
        this.jumpTime = 0;
        this.nextJumpTime = time + 5 + Math.random() * 15; // Schedule next jump
        this.resetPosition();
      }
    } else if (time > this.nextJumpTime) {
      // Start a new jump
      this.isJumping = true;
      this.jumpTime = 0;
    }
  }
  
  draw(ctx: CanvasRenderingContext2D, time: number, waveHeight: number) {
    if (!this.isJumping) return;
    
    // Calculate jump position
    const progress = this.jumpTime / this.jumpDuration;
    
    // Parabolic arc: y = -4h(x-0.5)² + h where h is jump height
    // This gives a peak at x=0.5 (middle of jump) and lands at x=1
    const jumpOffset = -4 * this.jumpHeight * Math.pow(progress - 0.5, 2) + this.jumpHeight;
    
    // Base y position is the wave height
    const baseY = waveHeight !== undefined ? waveHeight : this.canvas.height / window.devicePixelRatio * 0.6;
    const yPos = baseY - jumpOffset;
    
    // Calculate rotation based on jump progress
    // Fish points up during first half of jump, then down during second half
    const rotation = Math.PI * (-0.5 + progress);
    
    // Save context state
    ctx.save();
    
    // Translate to fish position and apply rotation
    ctx.translate(this.x, yPos);
    ctx.rotate(rotation);
    
         // Create gradients that might be needed for fish types
     const wingGradient = ctx.createLinearGradient(0, -this.size/4, 0, -this.size * 1.5);
     wingGradient.addColorStop(0, this.color);
     wingGradient.addColorStop(1, 'rgba(255, 255, 255, 0.7)');
     
     // Draw fish based on type
     switch(this.fishType) {
       case 0: // Simple fish
         // Fish body
         ctx.fillStyle = this.color;
         ctx.beginPath();
         ctx.ellipse(0, 0, this.size, this.size/2, 0, 0, Math.PI * 2);
         ctx.fill();
         
         // Tail
         ctx.beginPath();
         ctx.moveTo(this.size * 0.8, 0);
         ctx.lineTo(this.size * 1.5, -this.size/2);
         ctx.lineTo(this.size * 1.5, this.size/2);
         ctx.closePath();
         ctx.fill();
         
         // Eye
         ctx.fillStyle = 'white';
         ctx.beginPath();
         ctx.arc(-this.size/2, -this.size/6, this.size/6, 0, Math.PI * 2);
         ctx.fill();
         
         ctx.fillStyle = 'black';
         ctx.beginPath();
         ctx.arc(-this.size/2, -this.size/6, this.size/10, 0, Math.PI * 2);
         ctx.fill();
         break;
         
       case 1: // Tropical fish
         // Fish body
         ctx.fillStyle = this.color;
         ctx.beginPath();
         ctx.ellipse(0, 0, this.size, this.size/1.5, 0, 0, Math.PI * 2);
         ctx.fill();
         
         // Fancy tail
         ctx.beginPath();
         ctx.moveTo(this.size * 0.7, -this.size/2);
         ctx.lineTo(this.size * 1.6, -this.size);
         ctx.lineTo(this.size * 1.6, this.size);
         ctx.lineTo(this.size * 0.7, this.size/2);
         ctx.closePath();
         ctx.fill();
         
         // Top fin
         ctx.beginPath();
         ctx.moveTo(-this.size/4, -this.size/2);
         ctx.quadraticCurveTo(
           this.size/2, -this.size * 1.5,
           this.size/2, -this.size/2
         );
         ctx.closePath();
         ctx.fill();
         
         // Eye
         ctx.fillStyle = 'white';
         ctx.beginPath();
         ctx.arc(-this.size/1.5, 0, this.size/5, 0, Math.PI * 2);
         ctx.fill();
         
         ctx.fillStyle = 'black';
         ctx.beginPath();
         ctx.arc(-this.size/1.5, 0, this.size/8, 0, Math.PI * 2);
         ctx.fill();
         break;
         
       case 2: // Dolphin-like fish
         // Body
         ctx.fillStyle = this.color;
         ctx.beginPath();
         ctx.ellipse(0, 0, this.size * 1.2, this.size/2, 0, 0, Math.PI * 2);
         ctx.fill();
         
         // Snout
         ctx.beginPath();
         ctx.moveTo(-this.size, 0);
         ctx.quadraticCurveTo(
           -this.size * 1.5, 0,
           -this.size * 1.3, -this.size/4
         );
         ctx.quadraticCurveTo(
           -this.size * 1.1, -this.size/3,
           -this.size, 0
         );
         ctx.closePath();
         ctx.fill();
         
         // Tail
         ctx.beginPath();
         ctx.moveTo(this.size, -this.size/4);
         ctx.lineTo(this.size * 1.5, -this.size);
         ctx.lineTo(this.size * 1.5, this.size);
         ctx.lineTo(this.size, this.size/4);
         ctx.closePath();
         ctx.fill();
         
         // Dorsal fin
         ctx.beginPath();
         ctx.moveTo(0, -this.size/2);
         ctx.lineTo(0, -this.size * 1.2);
         ctx.lineTo(this.size/2, -this.size/2);
         ctx.closePath();
         ctx.fill();
         
         // Eye
         ctx.fillStyle = 'white';
         ctx.beginPath();
         ctx.arc(-this.size * 0.8, -this.size/6, this.size/8, 0, Math.PI * 2);
         ctx.fill();
         
         ctx.fillStyle = 'black';
         ctx.beginPath();
         ctx.arc(-this.size * 0.8, -this.size/6, this.size/12, 0, Math.PI * 2);
         ctx.fill();
         break;
         
       case 3: // Flying fish with wings
         // Body
         ctx.fillStyle = this.color;
         ctx.beginPath();
         ctx.ellipse(0, 0, this.size, this.size/2.5, 0, 0, Math.PI * 2);
         ctx.fill();
         
         // Tail
         ctx.beginPath();
         ctx.moveTo(this.size * 0.8, 0);
         ctx.lineTo(this.size * 1.6, -this.size/3);
         ctx.lineTo(this.size * 1.6, this.size/3);
         ctx.closePath();
         ctx.fill();
         
                   // Wings (larger for flying fish)
          ctx.beginPath();
          ctx.moveTo(0, -this.size/4);
          ctx.quadraticCurveTo(
            0, -this.size * 2,
            this.size, -this.size/4
          );
          ctx.lineTo(0, -this.size/4);
          ctx.closePath();
          
          // Use the pre-created wing gradient
          ctx.fillStyle = wingGradient;
          ctx.fill();
         
         // Second wing (bottom)
         ctx.beginPath();
         ctx.moveTo(0, this.size/4);
         ctx.quadraticCurveTo(
           0, this.size * 1.2,
           this.size * 0.8, this.size/4
         );
         ctx.lineTo(0, this.size/4);
         ctx.closePath();
         ctx.fillStyle = wingGradient;
         ctx.fill();
         
         // Eye
         ctx.fillStyle = 'white';
         ctx.beginPath();
         ctx.arc(-this.size/1.5, 0, this.size/7, 0, Math.PI * 2);
         ctx.fill();
         
         ctx.fillStyle = 'black';
         ctx.beginPath();
         ctx.arc(-this.size/1.5, 0, this.size/12, 0, Math.PI * 2);
         ctx.fill();
         break;
         
       case 4: // Swordfish/marlin
         // Elongated body
         ctx.fillStyle = this.color;
         ctx.beginPath();
         ctx.ellipse(0, 0, this.size * 1.4, this.size/3, 0, 0, Math.PI * 2);
         ctx.fill();
         
         // Sword/bill
         ctx.beginPath();
         ctx.moveTo(-this.size * 1.2, 0);
         ctx.lineTo(-this.size * 2.2, 0);
         ctx.lineTo(-this.size * 1.2, -this.size/8);
         ctx.closePath();
         ctx.fill();
         
         // Tall dorsal fin
         ctx.beginPath();
         ctx.moveTo(-this.size/2, -this.size/3);
         ctx.lineTo(this.size/2, -this.size * 1.8);
         ctx.lineTo(this.size, -this.size/3);
         ctx.closePath();
         ctx.fill();
         
         // Tail
         ctx.beginPath();
         ctx.moveTo(this.size * 1.2, -this.size/6);
         ctx.lineTo(this.size * 1.8, -this.size);
         ctx.lineTo(this.size * 1.8, this.size);
         ctx.lineTo(this.size * 1.2, this.size/6);
         ctx.closePath();
         ctx.fill();
         
         // Eye
         ctx.fillStyle = 'white';
         ctx.beginPath();
         ctx.arc(-this.size, 0, this.size/8, 0, Math.PI * 2);
         ctx.fill();
         
         ctx.fillStyle = 'black';
         ctx.beginPath();
         ctx.arc(-this.size, 0, this.size/14, 0, Math.PI * 2);
         ctx.fill();
         
         // Gill detail
         ctx.strokeStyle = 'rgba(255, 255, 255, 0.4)';
         ctx.lineWidth = 1;
         ctx.beginPath();
         ctx.arc(-this.size/2, 0, this.size/4, Math.PI * 0.7, Math.PI * 1.3);
         ctx.stroke();
         break;
    }
    
         // Add water splash effects
     // Entry splash (beginning of jump)
     if (progress > 0 && progress < 0.2) {
       const splashIntensity = 1 - progress * 5; // Fades out as fish rises
       
       // Draw water droplets
       ctx.resetTransform(); // Reset transform to draw relative to canvas
       
       const dropletCount = Math.floor(8 * splashIntensity);
       for (let i = 0; i < dropletCount; i++) {
         const angle = Math.random() * Math.PI - Math.PI/2; // Mostly upward
         const distance = Math.random() * 30 * splashIntensity;
         const dropSize = Math.random() * 3 * splashIntensity + 1;
         
         const dropX = this.x + Math.cos(angle) * distance;
         const dropY = baseY + Math.sin(angle) * distance;
         
         ctx.fillStyle = 'rgba(255, 255, 255, 0.7)';
         ctx.beginPath();
         ctx.arc(dropX, dropY, dropSize, 0, Math.PI * 2);
         ctx.fill();
       }
       
       // Small splash circle
       ctx.fillStyle = 'rgba(255, 255, 255, 0.3)';
       ctx.beginPath();
       ctx.arc(this.x, baseY, this.size * splashIntensity, 0, Math.PI * 2);
       ctx.fill();
     }
     
     // Peak splash (middle of jump)
     if (progress > 0.4 && progress < 0.6) {
       const splashIntensity = 1 - Math.abs(progress - 0.5) * 10; // Max at 0.5, zero at 0.4/0.6
       
       // Draw water droplets
       ctx.resetTransform(); // Reset transform to draw relative to canvas
       
       const dropletCount = Math.floor(6 * splashIntensity);
       for (let i = 0; i < dropletCount; i++) {
         const angle = Math.random() * Math.PI * 2;
         const distance = Math.random() * 25 * splashIntensity;
         const dropSize = Math.random() * 3 * splashIntensity + 1;
         
         const dropX = this.x + Math.cos(angle) * distance;
         const dropY = yPos + Math.sin(angle) * distance;
         
         ctx.fillStyle = 'rgba(255, 255, 255, 0.7)';
         ctx.beginPath();
         ctx.arc(dropX, dropY, dropSize, 0, Math.PI * 2);
         ctx.fill();
       }
     }
     
     // Re-entry splash (end of jump)
     if (progress > 0.8 && progress < 1) {
       const splashIntensity = (progress - 0.8) * 5; // Grows as fish falls back
       
       // Draw water droplets
       ctx.resetTransform(); // Reset transform to draw relative to canvas
       
       const dropletCount = Math.floor(10 * splashIntensity);
       for (let i = 0; i < dropletCount; i++) {
         const angle = Math.random() * Math.PI - Math.PI/2; // Mostly upward
         const distance = Math.random() * 40 * splashIntensity;
         const dropSize = Math.random() * 4 * splashIntensity + 1;
         
         const dropX = this.x + Math.cos(angle) * distance;
         const dropY = baseY + Math.sin(angle) * distance;
         
         ctx.fillStyle = 'rgba(255, 255, 255, 0.7)';
         ctx.beginPath();
         ctx.arc(dropX, dropY, dropSize, 0, Math.PI * 2);
         ctx.fill();
       }
       
       // Larger splash circle
       ctx.fillStyle = 'rgba(255, 255, 255, 0.4)';
       ctx.beginPath();
       ctx.arc(this.x, baseY, this.size * 2 * splashIntensity, 0, Math.PI * 2);
       ctx.fill();
       
       // Ripple effect
       ctx.strokeStyle = 'rgba(255, 255, 255, 0.3)';
       ctx.lineWidth = 2 * splashIntensity;
       ctx.beginPath();
       ctx.arc(this.x, baseY, this.size * 3 * splashIntensity, 0, Math.PI * 2);
       ctx.stroke();
     }
    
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
// Floating particle class
export class Particle {
  x: number;
  y: number;
  size: number;
  speed: number;
  color: string;
  canvas: HTMLCanvasElement;
  amplitude: number;
  offset: number;
  particleType: number; // Different particle types
  
  constructor(canvas: HTMLCanvasElement, isDarkTheme: boolean) {
    this.canvas = canvas;
    this.x = Math.random() * (canvas.width / window.devicePixelRatio);
    this.y = Math.random() * (canvas.height / window.devicePixelRatio);
    this.size = Math.random() * 3 + 1;
    this.speed = Math.random() * 0.4 + 0.05;
    this.amplitude = Math.random() * 20 + 5;
    this.offset = Math.random() * Math.PI * 2;
    this.particleType = Math.floor(Math.random() * 3); // 0: mist, 1: sea spray, 2: light sparkle
    
    // Set colors based on theme and particle type
    if (isDarkTheme) {
      if (this.particleType === 0) {
        // Mist - subtle blue-gray
        const opacity = 0.1 + Math.random() * 0.15;
        this.color = `rgba(180, 190, 210, ${opacity})`;
      } else if (this.particleType === 1) {
        // Sea spray - white with blue tint
        const opacity = 0.15 + Math.random() * 0.2;
        this.color = `rgba(200, 210, 230, ${opacity})`;
      } else {
        // Light sparkle - brighter
        const opacity = 0.2 + Math.random() * 0.3;
        this.color = `rgba(220, 225, 255, ${opacity})`;
      }
    } else {
      if (this.particleType === 0) {
        // Mist - white with slight blue
        const opacity = 0.08 + Math.random() * 0.12;
        this.color = `rgba(240, 245, 255, ${opacity})`;
      } else if (this.particleType === 1) {
        // Sea spray - white
        const opacity = 0.1 + Math.random() * 0.15;
        this.color = `rgba(255, 255, 255, ${opacity})`;
      } else {
        // Light sparkle - bright white
        const opacity = 0.15 + Math.random() * 0.25;
        this.color = `rgba(255, 255, 255, ${opacity})`;
      }
    }
  }
  
  update(time: number) {
    // Different movement patterns based on particle type
    if (this.particleType === 0) {
      // Mist - gentle floating with slight horizontal drift
      this.y -= this.speed * 0.5;
      this.x += Math.sin(time * 0.2 + this.offset) * 0.3;
    } else if (this.particleType === 1) {
      // Sea spray - rises faster with more horizontal movement
      this.y -= this.speed * 1.2;
      this.x += Math.sin(time * 0.5 + this.offset) * 0.7;
    } else {
      // Light sparkle - gentle twinkling effect with minimal movement
      this.y -= this.speed * 0.3;
      this.x += Math.sin(time + this.offset) * 0.2;
    }
    
    // Reset when out of view
    if (this.y < -this.size * 2) {
      this.y = this.canvas.height / window.devicePixelRatio + this.size;
      this.x = Math.random() * (this.canvas.width / window.devicePixelRatio);
    }
  }
  
  draw(ctx: CanvasRenderingContext2D) {
    if (this.particleType === 0) {
      // Mist - soft diffuse glow
      const gradient = ctx.createRadialGradient(
        this.x, this.y, 0,
        this.x, this.y, this.size * 3
      );
      
      gradient.addColorStop(0, this.color);
      gradient.addColorStop(1, 'rgba(255, 255, 255, 0)');
      
      ctx.fillStyle = gradient;
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.size * 3, 0, Math.PI * 2);
      ctx.fill();
    } else if (this.particleType === 1) {
      // Sea spray - small droplet with slight trail
      ctx.fillStyle = this.color;
      ctx.beginPath();
      ctx.ellipse(this.x, this.y, this.size * 0.7, this.size * 1.2, 0, 0, Math.PI * 2);
      ctx.fill();
      
      // Add slight trail
      const trailGradient = ctx.createLinearGradient(
        this.x, this.y,
        this.x, this.y + this.size * 2
      );
      
      trailGradient.addColorStop(0, this.color);
      trailGradient.addColorStop(1, 'rgba(255, 255, 255, 0)');
      
      ctx.fillStyle = trailGradient;
      ctx.beginPath();
      ctx.ellipse(this.x, this.y + this.size, this.size * 0.5, this.size * 1.5, 0, 0, Math.PI * 2);
      ctx.fill();
    } else {
      // Light sparkle - small bright point with glow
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
      
      // Bright center
      ctx.fillStyle = 'rgba(255, 255, 255, 0.8)';
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.size / 3, 0, Math.PI * 2);
      ctx.fill();
    }
  }
} 
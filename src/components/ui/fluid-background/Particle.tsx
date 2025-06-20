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
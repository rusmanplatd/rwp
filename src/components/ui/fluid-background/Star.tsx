// Star class for rendering stars in the night sky
export class Star {
  x: number;
  y: number;
  size: number;
  opacity: number;
  twinkleSpeed: number;
  twinkleOffset: number;
  canvas: HTMLCanvasElement;
  
  constructor(canvas: HTMLCanvasElement) {
    this.canvas = canvas;
    
    // Random position across the entire canvas
    const canvasWidth = canvas.width / window.devicePixelRatio;
    const canvasHeight = canvas.height / window.devicePixelRatio;
    
    // Position stars in the upper 70% of the screen
    this.x = Math.random() * canvasWidth;
    this.y = Math.random() * (canvasHeight * 0.7);
    
    // Random size - mostly small with occasional larger stars
    const sizeRandom = Math.random();
    this.size = sizeRandom < 0.8 
      ? 0.5 + Math.random() * 1.5 // 80% small stars (0.5-2px)
      : 2 + Math.random() * 2;    // 20% larger stars (2-4px)
    
    // Random opacity for varied visibility
    this.opacity = 0.3 + Math.random() * 0.7;
    
    // Random twinkle speed and offset
    this.twinkleSpeed = 0.3 + Math.random() * 1.2;
    this.twinkleOffset = Math.random() * Math.PI * 2;
  }
  
  update(): void {
    // Stars don't move, but they twinkle
  }
  
  draw(ctx: CanvasRenderingContext2D, time: number): void {
    // Calculate twinkle effect
    const twinkle = 0.5 + 0.5 * Math.sin(time * this.twinkleSpeed + this.twinkleOffset);
    const currentOpacity = this.opacity * twinkle;
    
    // Save context state
    ctx.save();
    
    // Draw star with glow
    const gradient = ctx.createRadialGradient(
      this.x, this.y, 0,
      this.x, this.y, this.size * 2
    );
    gradient.addColorStop(0, `rgba(255, 255, 255, ${currentOpacity})`);
    gradient.addColorStop(0.5, `rgba(200, 220, 255, ${currentOpacity * 0.6})`);
    gradient.addColorStop(1, `rgba(200, 220, 255, 0)`);
    
    ctx.fillStyle = gradient;
    ctx.beginPath();
    ctx.arc(this.x, this.y, this.size * 2, 0, Math.PI * 2);
    ctx.fill();
    
    // Draw star core
    ctx.fillStyle = `rgba(255, 255, 255, ${currentOpacity})`;
    ctx.beginPath();
    ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
    ctx.fill();
    
    // Occasionally draw a "sparkle" effect for larger stars
    if (this.size > 1.5 && Math.random() < 0.3) {
      const sparkleSize = this.size * 3;
      ctx.strokeStyle = `rgba(255, 255, 255, ${currentOpacity * 0.4})`;
      ctx.lineWidth = 0.5;
      
      // Draw sparkle lines
      for (let i = 0; i < 4; i++) {
        const angle = (i / 4) * Math.PI * 2;
        ctx.beginPath();
        ctx.moveTo(this.x, this.y);
        ctx.lineTo(
          this.x + Math.cos(angle) * sparkleSize,
          this.y + Math.sin(angle) * sparkleSize
        );
        ctx.stroke();
      }
    }
    
    // Restore context state
    ctx.restore();
  }
} 
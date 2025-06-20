// SunMoon class for rendering sun or moon based on theme
export class SunMoon {
  x: number;
  y: number;
  size: number;
  canvas: HTMLCanvasElement;
  isDarkTheme: boolean;
  glowIntensity: number;
  cloudOffset: number;
  
  constructor(canvas: HTMLCanvasElement, isDarkTheme: boolean) {
    this.canvas = canvas;
    this.isDarkTheme = isDarkTheme;
    
    // Position in top right quadrant of the sky
    const canvasWidth = canvas.width / window.devicePixelRatio;
    const canvasHeight = canvas.height / window.devicePixelRatio;
    
    this.x = canvasWidth * (0.75 + Math.random() * 0.15); // Position in right side
    this.y = canvasHeight * (0.15 + Math.random() * 0.15); // Position in top area
    
    // Size relative to canvas
    const minDimension = Math.min(canvasWidth, canvasHeight);
    this.size = minDimension * (0.05 + Math.random() * 0.03); // 5-8% of screen size
    
    // Random cloud offset for moon
    this.cloudOffset = Math.random() * Math.PI * 2;
    
    // Glow intensity that will pulse
    this.glowIntensity = 0.5 + Math.random() * 0.3;
  }
  
  draw(ctx: CanvasRenderingContext2D, time: number) {
    if (this.isDarkTheme) {
      this.drawMoon(ctx, time);
    } else {
      this.drawSun(ctx, time);
    }
  }
  
  drawSun(ctx: CanvasRenderingContext2D, time: number) {
    // Save context state
    ctx.save();
    
    // Pulsing glow effect
    const glowPulse = 0.7 + Math.sin(time * 0.5) * 0.3;
    const glowRadius = this.size * (1.2 + glowPulse * 0.4);
    
    // Create radial gradient for sun glow
    const gradient = ctx.createRadialGradient(
      this.x, this.y, this.size * 0.5,
      this.x, this.y, glowRadius
    );
    gradient.addColorStop(0, "rgba(255, 220, 100, 0.9)");
    gradient.addColorStop(0.2, "rgba(255, 180, 80, 0.7)");
    gradient.addColorStop(0.5, "rgba(255, 150, 50, 0.4)");
    gradient.addColorStop(1, "rgba(255, 150, 50, 0)");
    
    // Draw sun glow
    ctx.fillStyle = gradient;
    ctx.beginPath();
    ctx.arc(this.x, this.y, glowRadius, 0, Math.PI * 2);
    ctx.fill();
    
    // Draw sun body
    ctx.fillStyle = "rgba(255, 240, 180, 1.0)";
    ctx.beginPath();
    ctx.arc(this.x, this.y, this.size * 0.5, 0, Math.PI * 2);
    ctx.fill();
    
    // Draw sun rays
    ctx.strokeStyle = "rgba(255, 220, 100, 0.6)";
    ctx.lineWidth = this.size * 0.05;
    
    const rayCount = 12;
    const innerRadius = this.size * 0.6;
    const outerRadius = this.size * 1.1;
    const angleOffset = time * 0.2; // Rotate rays slowly
    
    for (let i = 0; i < rayCount; i++) {
      const angle = (i / rayCount) * Math.PI * 2 + angleOffset;
      const x1 = this.x + Math.cos(angle) * innerRadius;
      const y1 = this.y + Math.sin(angle) * innerRadius;
      const x2 = this.x + Math.cos(angle) * outerRadius;
      const y2 = this.y + Math.sin(angle) * outerRadius;
      
      ctx.beginPath();
      ctx.moveTo(x1, y1);
      ctx.lineTo(x2, y2);
      ctx.stroke();
    }
    
    // Restore context state
    ctx.restore();
  }
  
  drawMoon(ctx: CanvasRenderingContext2D, time: number) {
    // Save context state
    ctx.save();
    
    // Pulsing subtle glow effect
    const glowPulse = 0.7 + Math.sin(time * 0.3) * 0.3;
    const glowRadius = this.size * (1.1 + glowPulse * 0.3);
    
    // Create radial gradient for moon glow
    const gradient = ctx.createRadialGradient(
      this.x, this.y, this.size * 0.45,
      this.x, this.y, glowRadius
    );
    gradient.addColorStop(0, "rgba(220, 225, 240, 0.7)");
    gradient.addColorStop(0.3, "rgba(200, 210, 240, 0.4)");
    gradient.addColorStop(0.7, "rgba(180, 195, 230, 0.2)");
    gradient.addColorStop(1, "rgba(160, 180, 220, 0)");
    
    // Draw moon glow
    ctx.fillStyle = gradient;
    ctx.beginPath();
    ctx.arc(this.x, this.y, glowRadius, 0, Math.PI * 2);
    ctx.fill();
    
    // Draw moon body
    ctx.fillStyle = "rgba(230, 235, 245, 0.95)";
    ctx.beginPath();
    ctx.arc(this.x, this.y, this.size * 0.45, 0, Math.PI * 2);
    ctx.fill();
    
    // Draw moon craters
    ctx.fillStyle = "rgba(200, 205, 215, 0.7)";
    
    // Draw several craters of different sizes
    const craters = [
      { x: -0.2, y: -0.15, size: 0.1 },
      { x: 0.15, y: 0.2, size: 0.15 },
      { x: -0.1, y: 0.25, size: 0.08 },
      { x: 0.25, y: -0.2, size: 0.12 },
      { x: 0.0, y: 0.0, size: 0.18 }
    ];
    
    craters.forEach(crater => {
      ctx.beginPath();
      ctx.arc(
        this.x + crater.x * this.size, 
        this.y + crater.y * this.size, 
        crater.size * this.size, 
        0, Math.PI * 2
      );
      ctx.fill();
    });
    
    // Occasionally draw thin clouds passing over the moon
    const cloudTime = time + this.cloudOffset;
    if (Math.sin(cloudTime * 0.2) > 0.7) {
      ctx.fillStyle = "rgba(40, 45, 55, 0.4)";
      ctx.beginPath();
      
      // Cloud shape using bezier curves
      const cloudY = this.y + Math.sin(cloudTime * 0.5) * this.size * 0.3;
      const cloudWidth = this.size * 1.2;
      const cloudHeight = this.size * 0.3;
      
      ctx.moveTo(this.x - cloudWidth/2, cloudY);
      ctx.bezierCurveTo(
        this.x - cloudWidth/3, cloudY - cloudHeight,
        this.x, cloudY - cloudHeight,
        this.x + cloudWidth/4, cloudY
      );
      ctx.bezierCurveTo(
        this.x + cloudWidth/2, cloudY - cloudHeight/2,
        this.x + cloudWidth/2, cloudY + cloudHeight/2,
        this.x + cloudWidth/3, cloudY
      );
      ctx.bezierCurveTo(
        this.x + cloudWidth/4, cloudY + cloudHeight,
        this.x - cloudWidth/3, cloudY + cloudHeight/2,
        this.x - cloudWidth/2, cloudY
      );
      
      ctx.fill();
    }
    
    // Restore context state
    ctx.restore();
  }
} 
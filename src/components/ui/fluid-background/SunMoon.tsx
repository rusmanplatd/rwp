// SunMoon class for rendering sun or moon based on theme
export class SunMoon {
  x: number;
  y: number;
  size: number;
  canvas: HTMLCanvasElement;
  isDarkTheme: boolean;
  glowIntensity: number;
  cloudOffset: number;
  timePosition: number; // Position based on time of day (0-1)
  
  constructor(canvas: HTMLCanvasElement, isDarkTheme: boolean) {
    this.canvas = canvas;
    this.isDarkTheme = isDarkTheme;
    
    // Calculate position based on current time
    const now = new Date();
    const hours = now.getHours();
    const minutes = now.getMinutes();
    
    // Convert time to a 0-1 position (0 = midnight, 0.5 = noon, 1 = next midnight)
    // Using 12-hour format for calculation (AM: 0-0.5, PM: 0.5-1)
    const hour12 = hours % 12;
    this.timePosition = (hours >= 12 ? 0.5 : 0) + (hour12 + minutes / 60) / 24;
    
    // Size relative to canvas
    const canvasWidth = canvas.width / window.devicePixelRatio;
    const canvasHeight = canvas.height / window.devicePixelRatio;
    const minDimension = Math.min(canvasWidth, canvasHeight);
    this.size = minDimension * (0.05 + Math.random() * 0.03); // 5-8% of screen size
    
    // Set x position based on time (arc across the sky)
    this.x = this.calculateXPosition(canvasWidth);
    
    // Set y position based on time (higher at noon, lower at dawn/dusk)
    this.y = this.calculateYPosition(canvasHeight);
    
    // Random cloud offset for moon
    this.cloudOffset = Math.random() * Math.PI * 2;
    
    // Glow intensity that will pulse
    this.glowIntensity = 0.5 + Math.random() * 0.3;
  }
  
  // Calculate x position based on time (arc across the sky)
  calculateXPosition(canvasWidth: number): number {
    // Map timePosition (0-1) to an arc across the sky
    // For both day and night, we want a nice arc from left to right
    
    // Normalize time to 0-1 for the visible period
    let normalizedTime: number;
    
    if (this.isDarkTheme) {
      // In dark theme, moon is always visible
      if (this.timePosition > 0.75 || this.timePosition < 0.25) {
        // Night time (6 PM - 6 AM) mapped to 0-1
        normalizedTime = this.timePosition > 0.75 
          ? (this.timePosition - 0.75) * 2 // 6 PM to midnight: 0 to 0.5
          : 0.5 + (this.timePosition * 2); // midnight to 6 AM: 0.5 to 1
      } else {
        // During day time, use a normalized position for visibility
        normalizedTime = (this.timePosition - 0.25) * 2; // Map 0.25-0.75 to 0-1
      }
    } else {
      // Day time (6 AM - 6 PM) mapped to 0-1
      if (this.timePosition >= 0.25 && this.timePosition <= 0.75) {
        // If time is between 6 AM (0.25) and 6 PM (0.75)
        normalizedTime = (this.timePosition - 0.25) * 2; // Map 0.25-0.75 to 0-1
      } else {
        // Sun not visible during night, position it just below horizon
        normalizedTime = this.timePosition < 0.25 ? 0 : 1;
      }
    }
    
    // Calculate x position based on normalized time (arc across sky)
    return canvasWidth * normalizedTime;
  }
  
  // Calculate y position based on time (higher at peak, lower at edges)
  calculateYPosition(canvasHeight: number): number {
    // Normalize time to 0-1 for the visible period
    let normalizedTime: number;
    let visible = true;
    
    if (this.isDarkTheme) {
      // In dark theme, moon is always visible
      // Use the same time position but map it to a full cycle
      if (this.timePosition > 0.75 || this.timePosition < 0.25) {
        // Night time (6 PM - 6 AM) mapped to 0-1
        normalizedTime = this.timePosition > 0.75 
          ? (this.timePosition - 0.75) * 2 // 6 PM to midnight: 0 to 0.5
          : 0.5 + (this.timePosition * 2); // midnight to 6 AM: 0.5 to 1
      } else {
        // During day time, use a normalized position for visibility
        normalizedTime = (this.timePosition - 0.25) * 2; // Map 0.25-0.75 to 0-1
      }
    } else {
      // Day time (6 AM - 6 PM) mapped to 0-1
      if (this.timePosition >= 0.25 && this.timePosition <= 0.75) {
        // If time is between 6 AM (0.25) and 6 PM (0.75)
        normalizedTime = (this.timePosition - 0.25) * 2; // Map 0.25-0.75 to 0-1
      } else {
        // Sun not visible during night
        normalizedTime = 0.5;
        visible = false;
      }
    }
    
    if (!visible) {
      // Position below horizon if not visible
      return canvasHeight * 1.2; // Below the bottom of the canvas
    }
    
    // Calculate y position - arc path (parabola)
    // Lowest at 0 and 1 (dawn/dusk), highest at 0.5 (noon/midnight)
    // y = a(x-h)² + k where (h,k) is the vertex (0.5, highest point)
    const lowestPoint = canvasHeight * 0.5; // At dawn/dusk
    const highestPoint = canvasHeight * 0.15; // At peak (noon/midnight)
    
    // Parabola formula: y = a(x-0.5)² + highestPoint
    // When x = 0 or x = 1, y = lowestPoint
    // a = (lowestPoint - highestPoint) / 0.25
    const a = (lowestPoint - highestPoint) / 0.25;
    
    return a * Math.pow(normalizedTime - 0.5, 2) + highestPoint;
  }
  
  draw(ctx: CanvasRenderingContext2D, time: number) {
    // Skip drawing if celestial body is below horizon
    const canvasHeight = this.canvas.height / window.devicePixelRatio;
    if (!this.isDarkTheme && this.y > canvasHeight) {
      return;
    }
    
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
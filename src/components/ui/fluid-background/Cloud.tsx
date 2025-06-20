export class Cloud {
  private canvas: HTMLCanvasElement;
  private x: number;
  private y: number;
  private width: number;
  private height: number;
  private speed: number;
  private opacity: number;
  private cloudParts: { x: number; y: number; radius: number }[];

  constructor(canvas: HTMLCanvasElement) {
    this.canvas = canvas;
    
    // Random cloud position
    this.width = Math.random() * 150 + 100; // Cloud width between 100-250px
    this.height = this.width * 0.6; // Height proportional to width
    
    // Start from outside the left edge of the canvas
    this.x = -this.width - Math.random() * canvas.width;
    
    // Position in upper half of the sky
    this.y = Math.random() * (canvas.height / 3);
    
    // Random speed
    this.speed = (Math.random() * 0.2 + 0.05) * 0.5;
    
    // Random opacity
    this.opacity = Math.random() * 0.3 + 0.2;
    
    // Create cloud parts (circles that form the cloud shape)
    this.cloudParts = this.generateCloudParts();
  }

  private generateCloudParts(): { x: number; y: number; radius: number }[] {
    const parts = [];
    const baseRadius = this.width / 5;
    
    // Center large circle
    parts.push({
      x: 0,
      y: 0,
      radius: baseRadius
    });
    
    // Add 4-7 circles of varying sizes to form the cloud shape
    const numParts = Math.floor(Math.random() * 4) + 4;
    for (let i = 0; i < numParts; i++) {
      const angle = (i / numParts) * Math.PI * 2;
      const distance = baseRadius * 0.8;
      
      parts.push({
        x: Math.cos(angle) * distance,
        y: Math.sin(angle) * distance * 0.6,
        radius: baseRadius * (0.5 + Math.random() * 0.5)
      });
    }
    
    return parts;
  }

  update(): void {
    // Move cloud from left to right
    this.x += this.speed;
    
    // Reset position when cloud moves off screen
    if (this.x > this.canvas.width / window.devicePixelRatio + this.width) {
      this.x = -this.width;
      this.y = Math.random() * (this.canvas.height / window.devicePixelRatio / 3);
    }
  }

  draw(ctx: CanvasRenderingContext2D): void {
    ctx.save();
    
    // Move to cloud position
    ctx.translate(this.x, this.y);
    
    // Set cloud color and opacity
    ctx.fillStyle = `rgba(255, 255, 255, ${this.opacity})`;
    
    // Draw cloud parts
    this.cloudParts.forEach(part => {
      ctx.beginPath();
      ctx.arc(part.x, part.y, part.radius, 0, Math.PI * 2);
      ctx.fill();
    });
    
    ctx.restore();
  }
} 
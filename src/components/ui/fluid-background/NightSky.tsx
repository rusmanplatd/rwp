// NightSky class for rendering a realistic night sky with stars and nebulae
export class NightSky {
  canvas: HTMLCanvasElement;
  stars: Star[];
  nebulae: Nebula[];
  shootingStars: ShootingStars[];
  
  constructor(canvas: HTMLCanvasElement) {
    this.canvas = canvas;
    this.stars = [];
    this.nebulae = [];
    this.shootingStars = [];
    
    // Create stars with varied sizes, colors and brightness
    const starCount = 200;
    for (let i = 0; i < starCount; i++) {
      this.stars.push(new Star(canvas));
    }
    
    // Create nebulae
    const nebulaCount = 3;
    for (let i = 0; i < nebulaCount; i++) {
      this.nebulae.push(new Nebula(canvas));
    }
    
    // Create shooting star system
    const shootingStarCount = 2;
    for (let i = 0; i < shootingStarCount; i++) {
      this.shootingStars.push(new ShootingStars(canvas));
    }
  }
  
  update(): void {
    // Update shooting stars
    this.shootingStars.forEach(shootingStar => shootingStar.update());
  }
  
  draw(ctx: CanvasRenderingContext2D, time: number): void {
    // Draw sky gradient background
    const canvasWidth = this.canvas.width / window.devicePixelRatio;
    const canvasHeight = this.canvas.height / window.devicePixelRatio;
    
    const skyGradient = ctx.createLinearGradient(0, 0, 0, canvasHeight);
    skyGradient.addColorStop(0, "rgba(5, 8, 20, 1)"); // Deep space black-blue
    skyGradient.addColorStop(0.4, "rgba(15, 20, 40, 1)"); // Dark blue
    skyGradient.addColorStop(0.8, "rgba(25, 30, 60, 1)"); // Lighter blue near horizon
    skyGradient.addColorStop(1, "rgba(35, 40, 70, 0.95)"); // Lightest at horizon
    
    ctx.fillStyle = skyGradient;
    ctx.fillRect(0, 0, canvasWidth, canvasHeight);
    
    // Draw nebulae first (behind stars)
    this.nebulae.forEach(nebula => {
      nebula.draw(ctx, time);
    });
    
    // Draw stars
    this.stars.forEach(star => {
      star.draw(ctx, time);
    });
    
    // Draw shooting stars
    this.shootingStars.forEach(shootingStar => {
      shootingStar.draw(ctx, time);
    });
  }
}

// Enhanced Star class for more realistic stars
class Star {
  x: number;
  y: number;
  size: number;
  color: string;
  opacity: number;
  twinkleSpeed: number;
  twinkleOffset: number;
  canvas: HTMLCanvasElement;
  
  constructor(canvas: HTMLCanvasElement) {
    this.canvas = canvas;
    
    // Random position across the entire canvas
    const canvasWidth = canvas.width / window.devicePixelRatio;
    const canvasHeight = canvas.height / window.devicePixelRatio;
    
    // Position stars across the sky, with more concentration higher up
    this.x = Math.random() * canvasWidth;
    const heightDistribution = Math.pow(Math.random(), 1.5); // More stars higher up
    this.y = heightDistribution * (canvasHeight * 0.8);
    
    // Random size with realistic distribution
    const sizeRandom = Math.random();
    if (sizeRandom < 0.7) {
      // 70% tiny stars (0.5-1.5px)
      this.size = 0.5 + Math.random();
    } else if (sizeRandom < 0.95) {
      // 25% medium stars (1.5-2.5px)
      this.size = 1.5 + Math.random();
    } else {
      // 5% large stars (2.5-4px)
      this.size = 2.5 + Math.random() * 1.5;
    }
    
    // Random color - realistic star colors
    const colorRandom = Math.random();
    if (colorRandom < 0.1) {
      // 10% reddish stars
      this.color = `rgb(255, ${180 + Math.random() * 30}, ${180 + Math.random() * 30})`;
    } else if (colorRandom < 0.3) {
      // 20% yellowish stars
      this.color = `rgb(255, ${220 + Math.random() * 35}, ${180 + Math.random() * 40})`;
    } else if (colorRandom < 0.8) {
      // 50% white/blue-white stars
      this.color = `rgb(${240 + Math.random() * 15}, ${240 + Math.random() * 15}, 255)`;
    } else {
      // 20% pure white stars
      this.color = `rgb(255, 255, 255)`;
    }
    
    // Random opacity for varied visibility
    this.opacity = 0.4 + Math.random() * 0.6;
    
    // Random twinkle speed and offset
    this.twinkleSpeed = 0.3 + Math.random() * 1.5;
    this.twinkleOffset = Math.random() * Math.PI * 2;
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
    
    // Use the star's color for the gradient
    const colorParts = this.color.match(/\d+/g);
    if (colorParts && colorParts.length >= 3) {
      const r = parseInt(colorParts[0]);
      const g = parseInt(colorParts[1]);
      const b = parseInt(colorParts[2]);
      
      gradient.addColorStop(0, `rgba(${r}, ${g}, ${b}, ${currentOpacity})`);
      gradient.addColorStop(0.5, `rgba(${r}, ${g}, ${b}, ${currentOpacity * 0.6})`);
      gradient.addColorStop(1, `rgba(${r}, ${g}, ${b}, 0)`);
    }
    
    ctx.fillStyle = gradient;
    ctx.beginPath();
    ctx.arc(this.x, this.y, this.size * 2, 0, Math.PI * 2);
    ctx.fill();
    
    // Draw star core
    ctx.fillStyle = `rgba(${colorParts?.[0] || 255}, ${colorParts?.[1] || 255}, ${colorParts?.[2] || 255}, ${currentOpacity})`;
    ctx.beginPath();
    ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
    ctx.fill();
    
    // Draw diffraction spikes for brighter stars
    if (this.size > 2 && Math.random() < 0.7) {
      const spikeLength = this.size * (3 + twinkle * 2);
      ctx.strokeStyle = `rgba(${colorParts?.[0] || 255}, ${colorParts?.[1] || 255}, ${colorParts?.[2] || 255}, ${currentOpacity * 0.5})`;
      ctx.lineWidth = 0.5;
      
      // Draw cross-shaped diffraction spikes
      for (let i = 0; i < 2; i++) {
        const angle = (i / 2) * Math.PI;
        ctx.beginPath();
        ctx.moveTo(
          this.x - Math.cos(angle) * spikeLength,
          this.y - Math.sin(angle) * spikeLength
        );
        ctx.lineTo(
          this.x + Math.cos(angle) * spikeLength,
          this.y + Math.sin(angle) * spikeLength
        );
        ctx.stroke();
      }
    }
    
    // Restore context state
    ctx.restore();
  }
}

// Nebula class for cosmic dust clouds and nebulae
class Nebula {
  x: number;
  y: number;
  width: number;
  height: number;
  opacity: number;
  color: string;
  cloudPoints: { x: number, y: number, radius: number }[];
  canvas: HTMLCanvasElement;
  
  constructor(canvas: HTMLCanvasElement) {
    this.canvas = canvas;
    
    const canvasWidth = canvas.width / window.devicePixelRatio;
    const canvasHeight = canvas.height / window.devicePixelRatio;
    
    // Position nebula in upper part of sky
    this.x = Math.random() * canvasWidth;
    this.y = Math.random() * (canvasHeight * 0.5);
    
    // Size relative to canvas
    this.width = canvasWidth * (0.2 + Math.random() * 0.3);
    this.height = this.width * (0.5 + Math.random() * 0.5);
    
    // Random opacity
    this.opacity = 0.05 + Math.random() * 0.1;
    
    // Random color - nebulae colors
    const colorType = Math.floor(Math.random() * 4);
    switch (colorType) {
      case 0: // Red (emission nebula)
        this.color = `${120 + Math.random() * 50}, ${50 + Math.random() * 30}, ${70 + Math.random() * 30}`;
        break;
      case 1: // Blue (reflection nebula)
        this.color = `${50 + Math.random() * 30}, ${80 + Math.random() * 40}, ${150 + Math.random() * 50}`;
        break;
      case 2: // Purple/Pink (combination)
        this.color = `${120 + Math.random() * 50}, ${50 + Math.random() * 30}, ${130 + Math.random() * 50}`;
        break;
      default: // Teal/Green (unusual nebula)
        this.color = `${50 + Math.random() * 30}, ${120 + Math.random() * 50}, ${120 + Math.random() * 50}`;
    }
    
    // Generate cloud points for the nebula shape
    this.cloudPoints = [];
    const pointCount = 20 + Math.floor(Math.random() * 15);
    
    for (let i = 0; i < pointCount; i++) {
      // Distribute points in an elliptical shape
      const angle = (i / pointCount) * Math.PI * 2;
      const radiusX = this.width * 0.5 * (0.7 + Math.random() * 0.6);
      const radiusY = this.height * 0.5 * (0.7 + Math.random() * 0.6);
      
      this.cloudPoints.push({
        x: this.x + Math.cos(angle) * radiusX,
        y: this.y + Math.sin(angle) * radiusY,
        radius: (this.width + this.height) * 0.1 * (0.5 + Math.random())
      });
    }
    
    this.canvas = canvas;
  }
  
  draw(ctx: CanvasRenderingContext2D, time: number): void {
    // Save context state
    ctx.save();
    
    // Create a temporary canvas for the nebula
    const tempCanvas = document.createElement('canvas');
    const tempCtx = tempCanvas.getContext('2d');
    if (!tempCtx) return;
    
    // Set temp canvas size
    tempCanvas.width = this.width * 2;
    tempCanvas.height = this.height * 2;
    
    // Draw nebula shape on temp canvas
    tempCtx.fillStyle = `rgba(${this.color}, 1)`;
    
    // Draw cloud points with gradients
    this.cloudPoints.forEach(point => {
      const localX = point.x - this.x + this.width;
      const localY = point.y - this.y + this.height;
      
      const gradient = tempCtx.createRadialGradient(
        localX, localY, 0,
        localX, localY, point.radius
      );
      
      gradient.addColorStop(0, `rgba(${this.color}, 0.4)`);
      gradient.addColorStop(0.5, `rgba(${this.color}, 0.2)`);
      gradient.addColorStop(1, `rgba(${this.color}, 0)`);
      
      tempCtx.fillStyle = gradient;
      tempCtx.beginPath();
      tempCtx.arc(localX, localY, point.radius, 0, Math.PI * 2);
      tempCtx.fill();
    });
    
    // Apply a subtle animation to the nebula
    const pulseScale = 0.95 + 0.1 * Math.sin(time * 0.2);
    
    // Draw the temp canvas onto the main canvas with global composite operation
    ctx.globalAlpha = this.opacity * (0.8 + 0.2 * Math.sin(time * 0.1));
    ctx.globalCompositeOperation = 'screen';
    ctx.drawImage(
      tempCanvas, 
      this.x - this.width, 
      this.y - this.height,
      this.width * 2 * pulseScale,
      this.height * 2 * pulseScale
    );
    
    // Restore context state
    ctx.restore();
  }
}

// ShootingStars class for meteor effects
class ShootingStars {
  canvas: HTMLCanvasElement;
  meteors: Meteor[];
  nextMeteorTime: number;
  
  constructor(canvas: HTMLCanvasElement) {
    this.canvas = canvas;
    this.meteors = [];
    // Random time until next meteor (5-15 seconds)
    this.nextMeteorTime = 5 + Math.random() * 10;
  }
  
  update(): void {
    // Update existing meteors
    this.meteors = this.meteors.filter(meteor => {
      meteor.update();
      return meteor.active;
    });
  }
  
  draw(ctx: CanvasRenderingContext2D, time: number): void {
    // Check if it's time to create a new meteor
    this.nextMeteorTime -= 1/60; // Assuming 60fps
    
    if (this.nextMeteorTime <= 0) {
      // Create a new meteor
      this.meteors.push(new Meteor(this.canvas));
      // Reset timer with random interval (5-15 seconds)
      this.nextMeteorTime = 5 + Math.random() * 10;
    }
    
    // Draw all active meteors
    this.meteors.forEach(meteor => {
      meteor.draw(ctx);
    });
  }
}

// Meteor class for individual shooting stars
class Meteor {
  x: number;
  y: number;
  length: number;
  angle: number;
  speed: number;
  active: boolean;
  trail: {x: number, y: number, opacity: number}[];
  canvas: HTMLCanvasElement;
  
  constructor(canvas: HTMLCanvasElement) {
    this.canvas = canvas;
    
    const canvasWidth = canvas.width / window.devicePixelRatio;
    const canvasHeight = canvas.height / window.devicePixelRatio;
    
    // Start position - anywhere in the top half of the sky
    this.x = Math.random() * canvasWidth;
    this.y = Math.random() * (canvasHeight * 0.5);
    
    // Angle of travel (downward trajectory)
    this.angle = Math.PI * 0.25 + Math.random() * Math.PI * 0.5;
    
    // Speed and length
    this.speed = 5 + Math.random() * 15;
    this.length = 20 + Math.random() * 40;
    
    // Active flag
    this.active = true;
    
    // Trail points
    this.trail = [];
  }
  
  update(): void {
    // Move meteor
    this.x += Math.cos(this.angle) * this.speed;
    this.y += Math.sin(this.angle) * this.speed;
    
    // Add current position to trail
    this.trail.unshift({x: this.x, y: this.y, opacity: 1.0});
    
    // Limit trail length
    if (this.trail.length > 20) {
      this.trail.pop();
    }
    
    // Fade trail points
    this.trail.forEach((point, index) => {
      point.opacity = 1 - (index / this.trail.length);
    });
    
    // Check if meteor has left the canvas
    const canvasWidth = this.canvas.width / window.devicePixelRatio;
    const canvasHeight = this.canvas.height / window.devicePixelRatio;
    
    if (this.x < 0 || this.x > canvasWidth || this.y > canvasHeight) {
      this.active = false;
    }
  }
  
  draw(ctx: CanvasRenderingContext2D): void {
    if (!this.active || this.trail.length < 2) return;
    
    // Save context
    ctx.save();
    
    // Draw trail
    ctx.beginPath();
    ctx.moveTo(this.trail[0].x, this.trail[0].y);
    
    // Create gradient for trail
    const gradient = ctx.createLinearGradient(
      this.trail[0].x, this.trail[0].y,
      this.trail[this.trail.length - 1].x, this.trail[this.trail.length - 1].y
    );
    
    gradient.addColorStop(0, 'rgba(255, 255, 255, 0.9)');
    gradient.addColorStop(0.3, 'rgba(200, 220, 255, 0.5)');
    gradient.addColorStop(1, 'rgba(120, 180, 255, 0)');
    
    // Draw trail segments
    for (let i = 1; i < this.trail.length; i++) {
      const point = this.trail[i];
      ctx.lineTo(point.x, point.y);
    }
    
    ctx.strokeStyle = gradient;
    ctx.lineWidth = 2;
    ctx.lineCap = 'round';
    ctx.stroke();
    
    // Draw meteor head
    ctx.fillStyle = 'rgba(255, 255, 255, 0.9)';
    ctx.beginPath();
    ctx.arc(this.trail[0].x, this.trail[0].y, 2, 0, Math.PI * 2);
    ctx.fill();
    
    // Restore context
    ctx.restore();
  }
}

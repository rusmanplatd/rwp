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
    
    // Create stars with varied sizes, colors and brightness using realistic distribution
    // Milky Way-like concentration along a band with more realistic star count
    const starCount = 300; // Increased star count for more realism
    
    // Create stars with different distribution patterns
    for (let i = 0; i < starCount; i++) {
      // Determine if this star is part of the denser "Milky Way" band
      const isMilkyWay = Math.random() < 0.4; // 40% of stars in the Milky Way band
      
      if (isMilkyWay) {
        // Create a star in the Milky Way band (concentrated in a curved band)
        const star = new Star(canvas, true);
        this.stars.push(star);
      } else {
        // Create a star with normal distribution
        const star = new Star(canvas, false);
        this.stars.push(star);
      }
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
    // Draw sky gradient background with more realistic colors
    const canvasWidth = this.canvas.width / window.devicePixelRatio;
    const canvasHeight = this.canvas.height / window.devicePixelRatio;
    
    // Create a more realistic night sky gradient with subtle time-based variation
    const skyGradient = ctx.createLinearGradient(0, 0, 0, canvasHeight);
    
    // Subtle color shift based on time
    const timeShift = Math.sin(time * 0.05) * 2;
    
    // More realistic deep space colors
    skyGradient.addColorStop(0, `rgba(${2 + timeShift}, ${5 + timeShift}, ${15 + timeShift}, 1)`); // Deep space black-blue
    skyGradient.addColorStop(0.3, `rgba(${8 + timeShift}, ${12 + timeShift}, ${28 + timeShift}, 1)`); // Very dark blue
    skyGradient.addColorStop(0.6, `rgba(${12 + timeShift}, ${18 + timeShift}, ${35 + timeShift}, 1)`); // Dark blue
    skyGradient.addColorStop(0.8, `rgba(${18 + timeShift}, ${25 + timeShift}, ${50 + timeShift}, 1)`); // Lighter blue near horizon
    skyGradient.addColorStop(0.95, `rgba(${25 + timeShift}, ${32 + timeShift}, ${60 + timeShift}, 1)`); // Light blue at horizon
    skyGradient.addColorStop(1, `rgba(${30 + timeShift}, ${35 + timeShift}, ${65 + timeShift}, 0.95)`); // Lightest at horizon
    
    ctx.fillStyle = skyGradient;
    ctx.fillRect(0, 0, canvasWidth, canvasHeight);
    
    // Add atmospheric scattering effect near the horizon
    const atmosphereGradient = ctx.createLinearGradient(0, canvasHeight * 0.7, 0, canvasHeight);
    atmosphereGradient.addColorStop(0, `rgba(40, 50, 80, 0)`);
    atmosphereGradient.addColorStop(1, `rgba(60, 70, 100, ${0.2 + Math.sin(time * 0.1) * 0.05})`);
    
    ctx.fillStyle = atmosphereGradient;
    ctx.fillRect(0, canvasHeight * 0.7, canvasWidth, canvasHeight * 0.3);
    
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
  
  constructor(canvas: HTMLCanvasElement, isMilkyWay: boolean = false) {
    this.canvas = canvas;
    
    // Random position across the entire canvas
    const canvasWidth = canvas.width / window.devicePixelRatio;
    const canvasHeight = canvas.height / window.devicePixelRatio;
    
    if (isMilkyWay) {
      // Create a star in the Milky Way band (concentrated in a curved band)
      // Define the Milky Way as an arc across the sky
      const bandCenterX = canvasWidth * 0.5;
      const bandCenterY = canvasHeight * 0.4;
      const bandRadius = canvasWidth * 0.8;
      const bandWidth = canvasHeight * 0.3;
      
      // Random angle within the Milky Way arc
      const angle = (Math.random() * Math.PI * 0.6) + Math.PI * 0.2; // Arc spanning about 108 degrees
      
      // Calculate position along the arc with some random variation
      const distanceFromCenter = bandRadius + (Math.random() - 0.5) * bandWidth;
      this.x = bandCenterX + Math.cos(angle) * distanceFromCenter;
      this.y = bandCenterY + Math.sin(angle) * distanceFromCenter * 0.5; // Flatten the arc
      
      // Ensure the star is within canvas bounds
      this.x = Math.max(0, Math.min(canvasWidth, this.x));
      this.y = Math.max(0, Math.min(canvasHeight * 0.8, this.y));
    } else {
      // Position regular stars across the sky, with more concentration higher up
      this.x = Math.random() * canvasWidth;
      const heightDistribution = Math.pow(Math.random(), 1.5); // More stars higher up
      this.y = heightDistribution * (canvasHeight * 0.8);
    }
    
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
    
    // Random color - astronomically accurate star colors based on stellar classification
    const colorRandom = Math.random();
    
    if (colorRandom < 0.05) {
      // 5% O-type stars (very hot, blue-white)
      this.color = `rgb(${200 + Math.random() * 30}, ${220 + Math.random() * 20}, 255)`;
    } else if (colorRandom < 0.15) {
      // 10% B-type stars (hot, blue-white)
      this.color = `rgb(${220 + Math.random() * 20}, ${230 + Math.random() * 20}, 255)`;
    } else if (colorRandom < 0.35) {
      // 20% A-type stars (white)
      this.color = `rgb(${245 + Math.random() * 10}, ${245 + Math.random() * 10}, 255)`;
    } else if (colorRandom < 0.55) {
      // 20% F-type stars (yellow-white)
      this.color = `rgb(255, ${240 + Math.random() * 15}, ${220 + Math.random() * 20})`;
    } else if (colorRandom < 0.75) {
      // 20% G-type stars (yellow, like our Sun)
      this.color = `rgb(255, ${220 + Math.random() * 30}, ${180 + Math.random() * 30})`;
    } else if (colorRandom < 0.9) {
      // 15% K-type stars (orange)
      this.color = `rgb(255, ${190 + Math.random() * 30}, ${140 + Math.random() * 30})`;
    } else {
      // 10% M-type stars (red)
      this.color = `rgb(255, ${150 + Math.random() * 40}, ${140 + Math.random() * 30})`;
    }
    
    // Adjust color based on position in the sky (atmospheric extinction)
    // Stars near the horizon appear redder due to atmospheric scattering
    const horizonFactor = this.y / (this.canvas.height / window.devicePixelRatio);
    if (horizonFactor > 0.6) {
      // Apply reddening effect near the horizon
      const redShift = Math.min(30, horizonFactor * 50);
      const blueReduction = Math.min(30, horizonFactor * 50);
      
      // Parse the RGB values
      const colorParts = this.color.match(/\d+/g);
      if (colorParts && colorParts.length >= 3) {
        const r = Math.min(255, parseInt(colorParts[0]) + redShift);
        const g = parseInt(colorParts[1]);
        const b = Math.max(0, parseInt(colorParts[2]) - blueReduction);
        this.color = `rgb(${r}, ${g}, ${b})`;
      }
    }
    
    // Random opacity for varied visibility
    this.opacity = 0.4 + Math.random() * 0.6;
    
    // Random twinkle speed and offset
    this.twinkleSpeed = 0.3 + Math.random() * 1.5;
    this.twinkleOffset = Math.random() * Math.PI * 2;
  }
  
  draw(ctx: CanvasRenderingContext2D, time: number): void {
    // Calculate more natural twinkle effect with multiple sine waves
    const primaryTwinkle = 0.5 + 0.5 * Math.sin(time * this.twinkleSpeed + this.twinkleOffset);
    const secondaryTwinkle = 0.5 + 0.5 * Math.sin(time * (this.twinkleSpeed * 0.6) + this.twinkleOffset + Math.PI);
    
    // Combine twinkle effects for more natural, non-uniform twinkling
    const twinkle = primaryTwinkle * 0.7 + secondaryTwinkle * 0.3;
    
    // Apply atmospheric extinction - stars lower in the sky appear dimmer
    const atmosphericFactor = 1 - (this.y / (this.canvas.height / window.devicePixelRatio)) * 0.5;
    const currentOpacity = this.opacity * twinkle * atmosphericFactor;
    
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
    
    // Apply a more complex, subtle animation to the nebula
    const primaryPulse = Math.sin(time * 0.2);
    const secondaryPulse = Math.sin(time * 0.07 + Math.PI / 3);
    
    // Combine pulses for more natural movement
    const pulseScale = 0.95 + 0.1 * (primaryPulse * 0.7 + secondaryPulse * 0.3);
    
    // Subtle rotation based on time
    const rotationAngle = time * 0.01;
    
    // Save context for rotation
    ctx.save();
    ctx.translate(this.x, this.y);
    ctx.rotate(rotationAngle);
    
    // Draw the temp canvas onto the main canvas with global composite operation
    ctx.globalAlpha = this.opacity * (0.8 + 0.2 * Math.sin(time * 0.1));
    ctx.globalCompositeOperation = 'screen';
    
    // Apply atmospheric extinction - nebulae lower in the sky appear slightly dimmer
    const atmosphericFactor = 1 - (this.y / (this.canvas.height / window.devicePixelRatio)) * 0.3;
    ctx.globalAlpha *= atmosphericFactor;
    
    ctx.drawImage(
      tempCanvas, 
      -this.width, 
      -this.height,
      this.width * 2 * pulseScale,
      this.height * 2 * pulseScale
    );
    
    // Restore rotation context
    ctx.restore();
    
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
      // Pass the time parameter to add animation effects
      meteor.draw(ctx, time);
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
  
  draw(ctx: CanvasRenderingContext2D, time?: number): void {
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
    
    // Use time parameter to add subtle color variation if available
    const colorPulse = time ? 0.1 * Math.sin(time * 0.5) : 0;
    const headBrightness = 0.9 + (colorPulse * 0.1);
    const tailBrightness = 0.5 + (colorPulse * 0.05);
    
    gradient.addColorStop(0, `rgba(255, 255, 255, ${headBrightness})`);
    gradient.addColorStop(0.3, `rgba(200, 220, 255, ${tailBrightness})`);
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
    ctx.fillStyle = `rgba(255, 255, 255, ${headBrightness})`;
    
    // Vary the size slightly based on time if available
    const headSize = time ? 2 + 0.5 * Math.sin(time) : 2;
    
    ctx.beginPath();
    ctx.arc(this.trail[0].x, this.trail[0].y, headSize, 0, Math.PI * 2);
    ctx.fill();
    
    // Add a subtle glow effect
    const glowGradient = ctx.createRadialGradient(
      this.trail[0].x, this.trail[0].y, 0,
      this.trail[0].x, this.trail[0].y, headSize * 3
    );
    glowGradient.addColorStop(0, `rgba(255, 255, 255, ${headBrightness * 0.7})`);
    glowGradient.addColorStop(1, 'rgba(255, 255, 255, 0)');
    
    ctx.fillStyle = glowGradient;
    ctx.beginPath();
    ctx.arc(this.trail[0].x, this.trail[0].y, headSize * 3, 0, Math.PI * 2);
    ctx.fill();
    
    // Restore context
    ctx.restore();
  }
}

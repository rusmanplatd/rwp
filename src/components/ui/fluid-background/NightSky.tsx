// NightSky class for rendering a realistic night sky with stars, planets, galaxies and nebulae
export class NightSky {
  canvas: HTMLCanvasElement;
  stars: Star[];
  nebulae: Nebula[];
  shootingStars: ShootingStars[];
  planets: Planet[];
  galaxies: Galaxy[];
  celestialEvents: CelestialEvent[];
  
  constructor(canvas: HTMLCanvasElement) {
    this.canvas = canvas;
    this.stars = [];
    this.nebulae = [];
    this.shootingStars = [];
    this.planets = [];
    this.galaxies = [];
    this.celestialEvents = [];
    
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
    
    // Create random planets (1-3 visible planets)
    const planetCount = 1 + Math.floor(Math.random() * 3);
    for (let i = 0; i < planetCount; i++) {
      this.planets.push(new Planet(canvas));
    }
    
    // Create distant galaxies (1-2 visible galaxies)
    const galaxyCount = 1 + Math.floor(Math.random() * 2);
    for (let i = 0; i < galaxyCount; i++) {
      this.galaxies.push(new Galaxy(canvas));
    }
    
    // Small chance of a rare celestial event (comet, supernova, etc.)
    if (Math.random() < 0.3) { // 30% chance of a celestial event
      this.celestialEvents.push(new CelestialEvent(canvas));
    }
  }
  
  update(): void {
    // Update shooting stars
    this.shootingStars.forEach(shootingStar => shootingStar.update());
    
    // Update celestial events
    this.celestialEvents.forEach(event => event.update());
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
    
    // Draw distant galaxies first (furthest objects)
    this.galaxies.forEach(galaxy => {
      galaxy.draw(ctx, time);
    });
    
    // Draw nebulae next (behind stars)
    this.nebulae.forEach(nebula => {
      nebula.draw(ctx, time);
    });
    
    // Draw stars
    this.stars.forEach(star => {
      star.draw(ctx, time);
    });
    
    // Draw celestial events (between stars and planets)
    this.celestialEvents.forEach(event => {
      event.draw(ctx, time);
    });
    
    // Draw planets (in front of stars)
    this.planets.forEach(planet => {
      planet.draw(ctx, time);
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

// Planet class for rendering planets
class Planet {
  x: number;
  y: number;
  size: number;
  color: string;
  hasRings: boolean;
  ringColor: string = '';
  ringWidth: number = 0;
  ringAngle: number = 0;
  canvas: HTMLCanvasElement;
  
  constructor(canvas: HTMLCanvasElement) {
    this.canvas = canvas;
    
    const canvasWidth = canvas.width / window.devicePixelRatio;
    const canvasHeight = canvas.height / window.devicePixelRatio;
    
    // Position the planet in the sky (more likely to be near the ecliptic - middle of sky)
    this.x = Math.random() * canvasWidth;
    
    // Planets tend to appear along the ecliptic (the path the Sun follows)
    const eclipticCenter = canvasHeight * 0.5;
    const eclipticWidth = canvasHeight * 0.3;
    this.y = eclipticCenter + (Math.random() - 0.5) * eclipticWidth;
    
    // Size - planets appear as small discs, not points
    this.size = 2 + Math.random() * 3;
    
    // Determine planet type and color
    const planetType = Math.floor(Math.random() * 5);
    switch (planetType) {
      case 0: // Mars-like (reddish)
        this.color = `rgb(${210 + Math.random() * 30}, ${120 + Math.random() * 30}, ${80 + Math.random() * 20})`;
        this.size *= 0.8; // Mars is smaller
        this.hasRings = false;
        break;
      case 1: // Jupiter-like (banded)
        this.color = `rgb(${230 + Math.random() * 25}, ${220 + Math.random() * 30}, ${180 + Math.random() * 40})`;
        this.size *= 1.2; // Jupiter is larger
        this.hasRings = false;
        break;
      case 2: // Saturn-like (with rings)
        this.color = `rgb(${220 + Math.random() * 35}, ${200 + Math.random() * 40}, ${150 + Math.random() * 30})`;
        this.hasRings = true;
        this.ringColor = `rgb(${200 + Math.random() * 55}, ${180 + Math.random() * 50}, ${140 + Math.random() * 40})`;
        this.ringWidth = this.size * (1.8 + Math.random() * 0.4);
        this.ringAngle = Math.PI * (0.1 + Math.random() * 0.2);
        break;
      case 3: // Venus-like (yellowish)
        this.color = `rgb(${240 + Math.random() * 15}, ${240 + Math.random() * 15}, ${200 + Math.random() * 30})`;
        this.size *= 0.9;
        this.hasRings = false;
        break;
      default: // Ice giant (blue-green)
        this.color = `rgb(${100 + Math.random() * 40}, ${160 + Math.random() * 50}, ${200 + Math.random() * 55})`;
        this.size *= 1.0;
        this.hasRings = Math.random() > 0.5; // 50% chance of rings
        if (this.hasRings) {
          this.ringColor = `rgb(${150 + Math.random() * 50}, ${170 + Math.random() * 50}, ${200 + Math.random() * 55})`;
          this.ringWidth = this.size * (1.5 + Math.random() * 0.3);
          this.ringAngle = Math.PI * (0.1 + Math.random() * 0.15);
        }
    }
  }
  
  draw(ctx: CanvasRenderingContext2D, time: number): void {
    // Save context
    ctx.save();
    
    // Apply atmospheric extinction - objects lower in the sky appear dimmer
    const atmosphericFactor = 1 - (this.y / (this.canvas.height / window.devicePixelRatio)) * 0.4;
    
    // Draw planet
    ctx.fillStyle = this.color;
    ctx.beginPath();
    ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
    ctx.fill();
    
    // Add subtle highlight to give a sense of a spherical body
    const gradient = ctx.createRadialGradient(
      this.x - this.size * 0.3, this.y - this.size * 0.3, 0,
      this.x, this.y, this.size
    );
    
    // Extract base color components
    const colorParts = this.color.match(/\d+/g);
    if (colorParts && colorParts.length >= 3) {
      const r = parseInt(colorParts[0]);
      const g = parseInt(colorParts[1]);
      const b = parseInt(colorParts[2]);
      
      // Create highlight gradient
      gradient.addColorStop(0, `rgba(${Math.min(255, r + 30)}, ${Math.min(255, g + 30)}, ${Math.min(255, b + 30)}, ${0.7 * atmosphericFactor})`);
      gradient.addColorStop(1, `rgba(${r}, ${g}, ${b}, 0)`);
      
      ctx.fillStyle = gradient;
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
      ctx.fill();
    }
    
    // Draw rings if the planet has them
    if (this.hasRings) {
      ctx.save();
      ctx.translate(this.x, this.y);
      ctx.rotate(this.ringAngle);
      
      // Draw elliptical rings
      ctx.beginPath();
      ctx.ellipse(0, 0, this.ringWidth, this.ringWidth * 0.3, 0, 0, Math.PI * 2);
      ctx.strokeStyle = this.ringColor;
      ctx.lineWidth = 1;
      ctx.globalAlpha = 0.7 * atmosphericFactor;
      ctx.stroke();
      
      // Add a second ring for more detail
      ctx.beginPath();
      ctx.ellipse(0, 0, this.ringWidth * 0.8, this.ringWidth * 0.3 * 0.8, 0, 0, Math.PI * 2);
      ctx.stroke();
      
      ctx.restore();
    }
    
    // Restore context
    ctx.restore();
  }
}

// Galaxy class for distant galaxies
class Galaxy {
  x: number;
  y: number;
  size: number;
  rotation: number;
  type: string;
  color: string;
  canvas: HTMLCanvasElement;
  
  constructor(canvas: HTMLCanvasElement) {
    this.canvas = canvas;
    
    const canvasWidth = canvas.width / window.devicePixelRatio;
    const canvasHeight = canvas.height / window.devicePixelRatio;
    
    // Position galaxy high in the sky (deep space)
    this.x = Math.random() * canvasWidth;
    this.y = Math.random() * (canvasHeight * 0.4); // Upper 40% of sky
    
    // Size - distant galaxies appear small
    this.size = 5 + Math.random() * 15;
    
    // Random rotation
    this.rotation = Math.random() * Math.PI * 2;
    
    // Determine galaxy type
    const galaxyTypeRandom = Math.random();
    if (galaxyTypeRandom < 0.6) {
      // 60% spiral galaxies
      this.type = 'spiral';
    } else if (galaxyTypeRandom < 0.85) {
      // 25% elliptical galaxies
      this.type = 'elliptical';
    } else {
      // 15% irregular galaxies
      this.type = 'irregular';
    }
    
    // Galaxy color
    const colorRandom = Math.random();
    if (colorRandom < 0.3) {
      // Bluish galaxy (younger stars)
      this.color = `${120 + Math.random() * 50}, ${140 + Math.random() * 40}, ${180 + Math.random() * 75}`;
    } else if (colorRandom < 0.7) {
      // Yellowish galaxy (mix of stars)
      this.color = `${180 + Math.random() * 50}, ${170 + Math.random() * 40}, ${140 + Math.random() * 40}`;
    } else {
      // Reddish galaxy (older stars)
      this.color = `${180 + Math.random() * 50}, ${120 + Math.random() * 40}, ${120 + Math.random() * 30}`;
    }
  }
  
  draw(ctx: CanvasRenderingContext2D, time: number): void {
    // Save context
    ctx.save();
    
    // Apply atmospheric extinction - objects lower in the sky appear dimmer
    const atmosphericFactor = 1 - (this.y / (this.canvas.height / window.devicePixelRatio)) * 0.4;
    
    // Set up for galaxy drawing
    ctx.translate(this.x, this.y);
    ctx.rotate(this.rotation + time * 0.01); // Slow rotation effect
    ctx.globalAlpha = 0.6 * atmosphericFactor;
    
    if (this.type === 'spiral') {
      // Draw spiral galaxy
      this.drawSpiralGalaxy(ctx);
    } else if (this.type === 'elliptical') {
      // Draw elliptical galaxy
      this.drawEllipticalGalaxy(ctx);
    } else {
      // Draw irregular galaxy
      this.drawIrregularGalaxy(ctx);
    }
    
    // Restore context
    ctx.restore();
  }
  
  drawSpiralGalaxy(ctx: CanvasRenderingContext2D): void {
    // Draw galactic core
    const gradient = ctx.createRadialGradient(0, 0, 0, 0, 0, this.size);
    gradient.addColorStop(0, `rgba(${this.color}, 0.8)`);
    gradient.addColorStop(0.2, `rgba(${this.color}, 0.6)`);
    gradient.addColorStop(0.6, `rgba(${this.color}, 0.3)`);
    gradient.addColorStop(1, `rgba(${this.color}, 0)`);
    
    ctx.fillStyle = gradient;
    ctx.beginPath();
    ctx.arc(0, 0, this.size, 0, Math.PI * 2);
    ctx.fill();
    
    // Draw spiral arms
    const armCount = 2 + Math.floor(Math.random() * 2); // 2-3 arms
    
    for (let arm = 0; arm < armCount; arm++) {
      ctx.beginPath();
      
      const startAngle = (arm / armCount) * Math.PI * 2;
      let angle = startAngle;
      let radius = this.size * 0.2;
      const maxRadius = this.size * 1.2;
      
      ctx.moveTo(0, 0);
      
      while (radius < maxRadius) {
        // Logarithmic spiral
        const x = radius * Math.cos(angle);
        const y = radius * Math.sin(angle);
        
        ctx.lineTo(x, y);
        
        radius += 0.5;
        angle += 0.1;
      }
      
      ctx.strokeStyle = `rgba(${this.color}, 0.5)`;
      ctx.lineWidth = 1 + Math.random();
      ctx.stroke();
      
      // Add some star clusters along the arm
      for (let i = 0; i < 5; i++) {
        const t = i / 5;
        const clusterRadius = this.size * 0.2 + t * this.size;
        const clusterAngle = startAngle + t * 2;
        const clusterX = clusterRadius * Math.cos(clusterAngle);
        const clusterY = clusterRadius * Math.sin(clusterAngle);
        
        const clusterSize = 1 + Math.random() * 2;
        
        ctx.fillStyle = `rgba(${this.color}, ${0.6 - t * 0.3})`;
        ctx.beginPath();
        ctx.arc(clusterX, clusterY, clusterSize, 0, Math.PI * 2);
        ctx.fill();
      }
    }
  }
  
  drawEllipticalGalaxy(ctx: CanvasRenderingContext2D): void {
    // Elliptical galaxies are simpler - just a glowing ellipse
    ctx.save();
    
    // Random ellipse shape
    const xRadius = this.size;
    const yRadius = this.size * (0.6 + Math.random() * 0.4);
    
    // Create gradient
    const gradient = ctx.createRadialGradient(0, 0, 0, 0, 0, Math.max(xRadius, yRadius));
    gradient.addColorStop(0, `rgba(${this.color}, 0.7)`);
    gradient.addColorStop(0.3, `rgba(${this.color}, 0.5)`);
    gradient.addColorStop(0.7, `rgba(${this.color}, 0.2)`);
    gradient.addColorStop(1, `rgba(${this.color}, 0)`);
    
    ctx.fillStyle = gradient;
    
    // Draw ellipse
    ctx.beginPath();
    ctx.ellipse(0, 0, xRadius, yRadius, 0, 0, Math.PI * 2);
    ctx.fill();
    
    // Add some random star clusters
    const clusterCount = 3 + Math.floor(Math.random() * 4);
    
    for (let i = 0; i < clusterCount; i++) {
      const angle = Math.random() * Math.PI * 2;
      const distance = Math.random() * xRadius * 0.8;
      
      const x = Math.cos(angle) * distance;
      const y = Math.sin(angle) * distance;
      
      const clusterSize = 0.5 + Math.random() * 1.5;
      
      ctx.fillStyle = `rgba(${this.color}, 0.8)`;
      ctx.beginPath();
      ctx.arc(x, y, clusterSize, 0, Math.PI * 2);
      ctx.fill();
    }
    
    ctx.restore();
  }
  
  drawIrregularGalaxy(ctx: CanvasRenderingContext2D): void {
    // Irregular galaxies have random blob-like shapes
    
    // Create base shape
    const gradient = ctx.createRadialGradient(0, 0, 0, 0, 0, this.size);
    gradient.addColorStop(0, `rgba(${this.color}, 0.7)`);
    gradient.addColorStop(0.6, `rgba(${this.color}, 0.3)`);
    gradient.addColorStop(1, `rgba(${this.color}, 0)`);
    
    ctx.fillStyle = gradient;
    ctx.beginPath();
    ctx.arc(0, 0, this.size, 0, Math.PI * 2);
    ctx.fill();
    
    // Add random blobs to create irregular shape
    const blobCount = 3 + Math.floor(Math.random() * 4);
    
    for (let i = 0; i < blobCount; i++) {
      const angle = Math.random() * Math.PI * 2;
      const distance = this.size * (0.3 + Math.random() * 0.7);
      
      const x = Math.cos(angle) * distance;
      const y = Math.sin(angle) * distance;
      
      const blobSize = this.size * (0.3 + Math.random() * 0.4);
      
      const blobGradient = ctx.createRadialGradient(x, y, 0, x, y, blobSize);
      blobGradient.addColorStop(0, `rgba(${this.color}, 0.6)`);
      blobGradient.addColorStop(1, `rgba(${this.color}, 0)`);
      
      ctx.fillStyle = blobGradient;
      ctx.beginPath();
      ctx.arc(x, y, blobSize, 0, Math.PI * 2);
      ctx.fill();
    }
    
    // Add bright star formation regions
    const starRegionCount = 2 + Math.floor(Math.random() * 3);
    
    for (let i = 0; i < starRegionCount; i++) {
      const angle = Math.random() * Math.PI * 2;
      const distance = this.size * (0.2 + Math.random() * 0.7);
      
      const x = Math.cos(angle) * distance;
      const y = Math.sin(angle) * distance;
      
      const regionSize = 1 + Math.random() * 2;
      
      // Bright blue star formation regions
      ctx.fillStyle = `rgba(150, 180, 255, 0.8)`;
      ctx.beginPath();
      ctx.arc(x, y, regionSize, 0, Math.PI * 2);
      ctx.fill();
    }
  }
}

// CelestialEvent class for rare astronomical events like comets and supernovae
class CelestialEvent {
  x: number;
  y: number;
  type: string;
  size: number;
  color: string;
  age: number;
  maxAge: number;
  canvas: HTMLCanvasElement;
  // For comets
  tailLength: number = 0;
  tailAngle: number = 0;
  // For supernovae
  expansionRate: number = 0;
  
  constructor(canvas: HTMLCanvasElement) {
    this.canvas = canvas;
    
    const canvasWidth = canvas.width / window.devicePixelRatio;
    const canvasHeight = canvas.height / window.devicePixelRatio;
    
    // Position the event in the sky
    this.x = Math.random() * canvasWidth;
    this.y = Math.random() * (canvasHeight * 0.7); // Not too close to horizon
    
    // Determine event type
    const eventType = Math.random();
    if (eventType < 0.6) {
      // 60% chance of comet
      this.type = 'comet';
      this.size = 2 + Math.random() * 2;
      
      // Comet color (icy blue-white)
      this.color = `rgb(${200 + Math.random() * 55}, ${220 + Math.random() * 35}, 255)`;
      
      // Comet tail properties
      this.tailLength = this.size * (15 + Math.random() * 20);
      this.tailAngle = Math.PI * (0.8 + Math.random() * 0.4); // Pointing roughly away from bottom of screen
      
      // Age properties - comets persist longer
      this.age = 0;
      this.maxAge = 1000 + Math.random() * 1000; // Long-lived
    } else if (eventType < 0.9) {
      // 30% chance of supernova
      this.type = 'supernova';
      this.size = 1 + Math.random() * 3;
      
      // Supernova color (bright, energetic)
      const colorType = Math.floor(Math.random() * 3);
      switch (colorType) {
        case 0: // Blue supernova
          this.color = `rgb(${150 + Math.random() * 50}, ${180 + Math.random() * 40}, 255)`;
          break;
        case 1: // Red supernova
          this.color = `rgb(255, ${100 + Math.random() * 50}, ${100 + Math.random() * 50})`;
          break;
        default: // White supernova
          this.color = `rgb(255, ${240 + Math.random() * 15}, ${220 + Math.random() * 35})`;
      }
      
      // Expansion rate for the supernova
      this.expansionRate = 0.05 + Math.random() * 0.1;
      
      // Age properties - supernovae are transient
      this.age = 0;
      this.maxAge = 300 + Math.random() * 200; // Shorter-lived than comets
    } else {
      // 10% chance of binary star system
      this.type = 'binary';
      this.size = 2 + Math.random() * 2;
      
      // Binary star colors (usually similar but can be different)
      const primaryColor = Math.random();
      if (primaryColor < 0.3) {
        // Blue-white stars
        this.color = `rgb(${200 + Math.random() * 55}, ${220 + Math.random() * 35}, 255)`;
      } else if (primaryColor < 0.7) {
        // Yellow stars
        this.color = `rgb(255, ${220 + Math.random() * 35}, ${150 + Math.random() * 50})`;
      } else {
        // Red stars
        this.color = `rgb(255, ${150 + Math.random() * 50}, ${100 + Math.random() * 50})`;
      }
      
      // Age properties - binary stars are permanent
      this.age = 0;
      this.maxAge = Infinity; // Never expires
    }
  }
  
  update(): void {
    // Increment age
    this.age++;
    
    // For supernovae, increase size as they expand
    if (this.type === 'supernova' && this.age < this.maxAge * 0.7) {
      this.size += this.expansionRate;
    }
    
    // For comets, potentially adjust position to create movement
    if (this.type === 'comet') {
      // Slow movement across the sky
      const moveSpeed = 0.1;
      this.x += moveSpeed * Math.cos(this.tailAngle + Math.PI); // Move opposite to tail direction
      this.y += moveSpeed * Math.sin(this.tailAngle + Math.PI);
      
      // Wrap around if off screen
      const canvasWidth = this.canvas.width / window.devicePixelRatio;
      const canvasHeight = this.canvas.height / window.devicePixelRatio;
      
      if (this.x < -this.tailLength) this.x = canvasWidth + this.tailLength;
      if (this.x > canvasWidth + this.tailLength) this.x = -this.tailLength;
      if (this.y < -this.tailLength) this.y = canvasHeight + this.tailLength;
      if (this.y > canvasHeight + this.tailLength) this.y = -this.tailLength;
    }
  }
  
  draw(ctx: CanvasRenderingContext2D, time: number): void {
    // Skip drawing if past max age
    if (this.age > this.maxAge) return;
    
    // Use time parameter to add subtle animation effects based on the event type
    const timeFactor = Math.sin(time * 0.3) * 0.1;
    
    // Save context
    ctx.save();
    
    // Apply atmospheric extinction - objects lower in the sky appear dimmer
    const atmosphericFactor = 1 - (this.y / (this.canvas.height / window.devicePixelRatio)) * 0.4;
    
    // Apply subtle position variation based on time for all celestial events
    const animatedX = this.x + (timeFactor * 2);
    const animatedY = this.y + (timeFactor * 1.5);
    
    if (this.type === 'comet') {
      // For comets, we'll keep the original position to maintain proper movement
      this.drawComet(ctx, time, atmosphericFactor);
    } else if (this.type === 'supernova') {
      // For supernovae, we'll temporarily adjust the position
      const originalX = this.x;
      const originalY = this.y;
      this.x = animatedX;
      this.y = animatedY;
      this.drawSupernova(ctx, time, atmosphericFactor);
      this.x = originalX;
      this.y = originalY;
    } else if (this.type === 'binary') {
      // For binary systems, we'll temporarily adjust the position
      const originalX = this.x;
      const originalY = this.y;
      this.x = animatedX;
      this.y = animatedY;
      this.drawBinarySystem(ctx, time, atmosphericFactor);
      this.x = originalX;
      this.y = originalY;
    }
    
    // Restore context
    ctx.restore();
  }
  
  drawComet(ctx: CanvasRenderingContext2D, time: number, atmosphericFactor: number): void {
    // Calculate comet head opacity with subtle pulsing
    const headOpacity = (0.8 + 0.2 * Math.sin(time * 2)) * atmosphericFactor;
    
    // Draw comet head
    ctx.fillStyle = this.color;
    ctx.globalAlpha = headOpacity;
    ctx.beginPath();
    ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
    ctx.fill();
    
    // Add a glow around the head
    const headGlow = ctx.createRadialGradient(
      this.x, this.y, 0,
      this.x, this.y, this.size * 3
    );
    
    // Extract color components
    const colorParts = this.color.match(/\d+/g);
    if (colorParts && colorParts.length >= 3) {
      const r = parseInt(colorParts[0]);
      const g = parseInt(colorParts[1]);
      const b = parseInt(colorParts[2]);
      
      headGlow.addColorStop(0, `rgba(${r}, ${g}, ${b}, ${headOpacity * 0.7})`);
      headGlow.addColorStop(1, `rgba(${r}, ${g}, ${b}, 0)`);
      
      ctx.fillStyle = headGlow;
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.size * 3, 0, Math.PI * 2);
      ctx.fill();
    }
    
    // Draw comet tail
    ctx.save();
    ctx.translate(this.x, this.y);
    ctx.rotate(this.tailAngle);
    
    // Create gradient for tail
    const tailGradient = ctx.createLinearGradient(0, 0, this.tailLength, 0);
    
    if (colorParts && colorParts.length >= 3) {
      const r = parseInt(colorParts[0]);
      const g = parseInt(colorParts[1]);
      const b = parseInt(colorParts[2]);
      
      tailGradient.addColorStop(0, `rgba(${r}, ${g}, ${b}, ${headOpacity * 0.8})`);
      tailGradient.addColorStop(0.2, `rgba(${r}, ${g}, ${b}, ${headOpacity * 0.4})`);
      tailGradient.addColorStop(1, `rgba(${r}, ${g}, ${b}, 0)`);
    }
    
    // Draw the tail as a tapered shape
    ctx.fillStyle = tailGradient;
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(this.tailLength * 0.2, -this.size * 0.5);
    ctx.lineTo(this.tailLength, 0);
    ctx.lineTo(this.tailLength * 0.2, this.size * 0.5);
    ctx.closePath();
    ctx.fill();
    
    // Add some particles/dust in the tail
    const particleCount = 10 + Math.floor(Math.random() * 10);
    for (let i = 0; i < particleCount; i++) {
      const t = Math.random();
      const particleX = this.tailLength * t;
      const spread = this.size * t * 3;
      const particleY = (Math.random() - 0.5) * spread;
      const particleSize = 0.5 + Math.random() * 1.0;
      
      ctx.fillStyle = `rgba(${colorParts?.[0] || 255}, ${colorParts?.[1] || 255}, ${colorParts?.[2] || 255}, ${(1 - t) * headOpacity * 0.7})`;
      ctx.beginPath();
      ctx.arc(particleX, particleY, particleSize, 0, Math.PI * 2);
      ctx.fill();
    }
    
    ctx.restore();
  }
  
  drawSupernova(ctx: CanvasRenderingContext2D, time: number, atmosphericFactor: number): void {
    // Calculate lifecycle phase (0-1)
    const lifecycle = Math.min(1, this.age / this.maxAge);
    
    // Opacity peaks in middle of lifecycle
    let opacity;
    if (lifecycle < 0.2) {
      // Rapidly brightening
      opacity = lifecycle * 5;
    } else if (lifecycle < 0.7) {
      // Peak brightness
      opacity = 1;
    } else {
      // Fading
      opacity = 1 - ((lifecycle - 0.7) / 0.3);
    }
    
    opacity *= atmosphericFactor;
    
    // Extract color components
    const colorParts = this.color.match(/\d+/g);
    if (!colorParts || colorParts.length < 3) return;
    
    const r = parseInt(colorParts[0]);
    const g = parseInt(colorParts[1]);
    const b = parseInt(colorParts[2]);
    
    // Create expanding shockwave effect
    const innerRadius = this.size * (0.2 + lifecycle * 0.3);
    const outerRadius = this.size * (1 + lifecycle * 3);
    
    // Draw outer glow
    const outerGlow = ctx.createRadialGradient(
      this.x, this.y, innerRadius,
      this.x, this.y, outerRadius
    );
    
    outerGlow.addColorStop(0, `rgba(${r}, ${g}, ${b}, ${opacity * 0.8})`);
    outerGlow.addColorStop(0.3, `rgba(${r}, ${g}, ${b}, ${opacity * 0.4})`);
    outerGlow.addColorStop(0.7, `rgba(${r}, ${g}, ${b}, ${opacity * 0.2})`);
    outerGlow.addColorStop(1, `rgba(${r}, ${g}, ${b}, 0)`);
    
    ctx.fillStyle = outerGlow;
    ctx.beginPath();
    ctx.arc(this.x, this.y, outerRadius, 0, Math.PI * 2);
    ctx.fill();
    
    // Draw bright core
    const coreGlow = ctx.createRadialGradient(
      this.x, this.y, 0,
      this.x, this.y, innerRadius
    );
    
    coreGlow.addColorStop(0, `rgba(255, 255, 255, ${opacity})`);
    coreGlow.addColorStop(0.5, `rgba(${r}, ${g}, ${b}, ${opacity * 0.9})`);
    coreGlow.addColorStop(1, `rgba(${r}, ${g}, ${b}, ${opacity * 0.7})`);
    
    ctx.fillStyle = coreGlow;
    ctx.beginPath();
    ctx.arc(this.x, this.y, innerRadius, 0, Math.PI * 2);
    ctx.fill();
    
    // Add rays/spikes for dramatic effect
    if (lifecycle > 0.1 && lifecycle < 0.8) {
      const rayCount = 6 + Math.floor(Math.random() * 4);
      const rayLength = this.size * (2 + lifecycle * 4);
      
      ctx.strokeStyle = `rgba(${r}, ${g}, ${b}, ${opacity * 0.5})`;
      ctx.lineWidth = 1 + Math.random();
      
      for (let i = 0; i < rayCount; i++) {
        const angle = (i / rayCount) * Math.PI * 2 + time * 0.1;
        
        ctx.beginPath();
        ctx.moveTo(
          this.x + Math.cos(angle) * innerRadius,
          this.y + Math.sin(angle) * innerRadius
        );
        ctx.lineTo(
          this.x + Math.cos(angle) * rayLength,
          this.y + Math.sin(angle) * rayLength
        );
        ctx.stroke();
      }
    }
  }
  
  drawBinarySystem(ctx: CanvasRenderingContext2D, time: number, atmosphericFactor: number): void {
    // Binary stars orbit each other
    const orbitRadius = this.size * 2;
    const orbitSpeed = time * 0.5;
    
    // Calculate positions of both stars
    const star1X = this.x + Math.cos(orbitSpeed) * orbitRadius;
    const star1Y = this.y + Math.sin(orbitSpeed) * orbitRadius;
    
    const star2X = this.x - Math.cos(orbitSpeed) * orbitRadius;
    const star2Y = this.y - Math.sin(orbitSpeed) * orbitRadius;
    
    // Extract color components for first star
    const colorParts = this.color.match(/\d+/g);
    if (!colorParts || colorParts.length < 3) return;
    
    const r1 = parseInt(colorParts[0]);
    const g1 = parseInt(colorParts[1]);
    const b1 = parseInt(colorParts[2]);
    
    // Second star has slightly different color
    const r2 = Math.min(255, r1 + (Math.random() > 0.5 ? 30 : -30));
    const g2 = Math.min(255, g1 + (Math.random() > 0.5 ? 30 : -30));
    const b2 = Math.min(255, b1 + (Math.random() > 0.5 ? 30 : -30));
    
    // Calculate twinkle effect
    const twinkle1 = 0.7 + 0.3 * Math.sin(time * 1.5);
    const twinkle2 = 0.7 + 0.3 * Math.sin(time * 1.5 + Math.PI);
    
    const opacity1 = twinkle1 * atmosphericFactor;
    const opacity2 = twinkle2 * atmosphericFactor;
    
    // Draw first star
    const gradient1 = ctx.createRadialGradient(
      star1X, star1Y, 0,
      star1X, star1Y, this.size * 2
    );
    
    gradient1.addColorStop(0, `rgba(${r1}, ${g1}, ${b1}, ${opacity1})`);
    gradient1.addColorStop(0.5, `rgba(${r1}, ${g1}, ${b1}, ${opacity1 * 0.6})`);
    gradient1.addColorStop(1, `rgba(${r1}, ${g1}, ${b1}, 0)`);
    
    ctx.fillStyle = gradient1;
    ctx.beginPath();
    ctx.arc(star1X, star1Y, this.size * 2, 0, Math.PI * 2);
    ctx.fill();
    
    // Draw star core
    ctx.fillStyle = `rgba(${r1}, ${g1}, ${b1}, ${opacity1})`;
    ctx.beginPath();
    ctx.arc(star1X, star1Y, this.size * 0.7, 0, Math.PI * 2);
    ctx.fill();
    
    // Draw second star
    const gradient2 = ctx.createRadialGradient(
      star2X, star2Y, 0,
      star2X, star2Y, this.size * 1.8
    );
    
    gradient2.addColorStop(0, `rgba(${r2}, ${g2}, ${b2}, ${opacity2})`);
    gradient2.addColorStop(0.5, `rgba(${r2}, ${g2}, ${b2}, ${opacity2 * 0.6})`);
    gradient2.addColorStop(1, `rgba(${r2}, ${g2}, ${b2}, 0)`);
    
    ctx.fillStyle = gradient2;
    ctx.beginPath();
    ctx.arc(star2X, star2Y, this.size * 1.8, 0, Math.PI * 2);
    ctx.fill();
    
    // Draw star core
    ctx.fillStyle = `rgba(${r2}, ${g2}, ${b2}, ${opacity2})`;
    ctx.beginPath();
    ctx.arc(star2X, star2Y, this.size * 0.6, 0, Math.PI * 2);
    ctx.fill();
    
    // Draw orbital path (faint)
    ctx.strokeStyle = `rgba(255, 255, 255, ${0.1 * atmosphericFactor})`;
    ctx.lineWidth = 0.5;
    ctx.beginPath();
    ctx.arc(this.x, this.y, orbitRadius, 0, Math.PI * 2);
    ctx.stroke();
  }
}

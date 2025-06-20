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
  
  draw(ctx: CanvasRenderingContext2D, time: number): void {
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
  color: string = '';
  hasRings: boolean = false;
  ringColor: string = '';
  ringWidth: number = 0;
  ringAngle: number = 0;
  canvas: HTMLCanvasElement;
  // New properties for enhanced planets
  hasMoons: boolean = false;
  moons: Moon[] = [];
  hasAtmosphere: boolean = false;
  atmosphereColor: string = '';
  atmosphereSize: number = 0;
  surfaceFeatures: string = '';
  rotationSpeed: number = 0;
  rotationAngle: number = 0;
  hasPolarCaps: boolean = false;
  polarCapColor: string = '';
  hasBands: boolean = false;
  bandColors: string[] = [];
  hasStorm: boolean = false;
  stormColor: string = '';
  stormPosition: {x: number, y: number} = {x: 0, y: 0};
  stormSize: number = 0;
  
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
    
    // Random rotation properties
    this.rotationSpeed = 0.001 + Math.random() * 0.003;
    this.rotationAngle = Math.random() * Math.PI * 2;
    
    // Determine planet type and color
    const planetType = Math.floor(Math.random() * 7); // Expanded planet types
    switch (planetType) {
      case 0: // Mars-like (reddish)
        this.color = `rgb(${210 + Math.random() * 30}, ${120 + Math.random() * 30}, ${80 + Math.random() * 20})`;
        this.size *= 0.8; // Mars is smaller
        this.hasRings = false;
        this.hasAtmosphere = Math.random() > 0.7; // Thin atmosphere
        if (this.hasAtmosphere) {
          this.atmosphereColor = `rgb(${180 + Math.random() * 20}, ${100 + Math.random() * 20}, ${80 + Math.random() * 20})`;
          this.atmosphereSize = this.size * (1.1 + Math.random() * 0.05);
        }
        this.surfaceFeatures = 'craters';
        this.hasPolarCaps = Math.random() > 0.3; // Polar ice caps
        if (this.hasPolarCaps) {
          this.polarCapColor = `rgb(${240 + Math.random() * 15}, ${240 + Math.random() * 15}, ${240 + Math.random() * 15})`;
        }
        this.hasMoons = Math.random() > 0.5; // 50% chance of moons
        if (this.hasMoons) {
          const moonCount = 1 + Math.floor(Math.random() * 2); // 1-2 moons
          for (let i = 0; i < moonCount; i++) {
            this.moons.push(new Moon(this.size));
          }
        }
        break;
      case 1: // Jupiter-like (banded)
        this.color = `rgb(${230 + Math.random() * 25}, ${220 + Math.random() * 30}, ${180 + Math.random() * 40})`;
        this.size *= 1.2; // Jupiter is larger
        this.hasRings = Math.random() > 0.7; // Small chance of faint rings
        if (this.hasRings) {
          this.ringColor = `rgb(${200 + Math.random() * 30}, ${190 + Math.random() * 30}, ${170 + Math.random() * 30})`;
          this.ringWidth = this.size * (1.3 + Math.random() * 0.2);
          this.ringAngle = Math.PI * (0.05 + Math.random() * 0.1);
        }
        this.hasBands = true; // Jupiter has cloud bands
        this.bandColors = [
          `rgb(${210 + Math.random() * 30}, ${200 + Math.random() * 30}, ${160 + Math.random() * 30})`,
          `rgb(${240 + Math.random() * 15}, ${230 + Math.random() * 20}, ${190 + Math.random() * 30})`,
          `rgb(${190 + Math.random() * 30}, ${180 + Math.random() * 30}, ${150 + Math.random() * 30})`
        ];
        this.hasStorm = Math.random() > 0.3; // Great Red Spot
        if (this.hasStorm) {
          this.stormColor = `rgb(${220 + Math.random() * 35}, ${150 + Math.random() * 40}, ${120 + Math.random() * 30})`;
          this.stormPosition = {
            x: (Math.random() - 0.5) * this.size * 0.6,
            y: (Math.random() - 0.5) * this.size * 0.6
          };
          this.stormSize = this.size * (0.2 + Math.random() * 0.15);
        }
        this.hasMoons = Math.random() > 0.2; // 80% chance of moons
        if (this.hasMoons) {
          const moonCount = 2 + Math.floor(Math.random() * 3); // 2-4 moons
          for (let i = 0; i < moonCount; i++) {
            this.moons.push(new Moon(this.size));
          }
        }
        break;
      case 2: // Saturn-like (with rings)
        this.color = `rgb(${220 + Math.random() * 35}, ${200 + Math.random() * 40}, ${150 + Math.random() * 30})`;
        this.hasRings = true;
        this.ringColor = `rgb(${200 + Math.random() * 55}, ${180 + Math.random() * 50}, ${140 + Math.random() * 40})`;
        this.ringWidth = this.size * (1.8 + Math.random() * 0.4);
        this.ringAngle = Math.PI * (0.1 + Math.random() * 0.2);
        this.hasBands = true; // Saturn has subtle bands
        this.bandColors = [
          `rgb(${220 + Math.random() * 35}, ${200 + Math.random() * 40}, ${150 + Math.random() * 30})`,
          `rgb(${230 + Math.random() * 25}, ${210 + Math.random() * 30}, ${160 + Math.random() * 30})`
        ];
        this.hasMoons = Math.random() > 0.3; // 70% chance of moons
        if (this.hasMoons) {
          const moonCount = 2 + Math.floor(Math.random() * 4); // 2-5 moons
          for (let i = 0; i < moonCount; i++) {
            this.moons.push(new Moon(this.size));
          }
        }
        break;
      case 3: // Venus-like (yellowish)
        this.color = `rgb(${240 + Math.random() * 15}, ${240 + Math.random() * 15}, ${200 + Math.random() * 30})`;
        this.size *= 0.9;
        this.hasRings = false;
        this.hasAtmosphere = true; // Thick atmosphere
        this.atmosphereColor = `rgb(${240 + Math.random() * 15}, ${220 + Math.random() * 20}, ${180 + Math.random() * 30})`;
        this.atmosphereSize = this.size * (1.15 + Math.random() * 0.1);
        this.hasMoons = false; // Venus has no moons
        break;
      case 4: // Ice giant (blue-green)
        this.color = `rgb(${100 + Math.random() * 40}, ${160 + Math.random() * 50}, ${200 + Math.random() * 55})`;
        this.size *= 1.0;
        this.hasRings = Math.random() > 0.5; // 50% chance of rings
        if (this.hasRings) {
          this.ringColor = `rgb(${150 + Math.random() * 50}, ${170 + Math.random() * 50}, ${200 + Math.random() * 55})`;
          this.ringWidth = this.size * (1.5 + Math.random() * 0.3);
          this.ringAngle = Math.PI * (0.1 + Math.random() * 0.15);
        }
        this.hasBands = Math.random() > 0.3; // Subtle bands
        if (this.hasBands) {
          this.bandColors = [
            `rgb(${80 + Math.random() * 40}, ${140 + Math.random() * 50}, ${180 + Math.random() * 55})`,
            `rgb(${120 + Math.random() * 40}, ${180 + Math.random() * 40}, ${220 + Math.random() * 35})`
          ];
        }
        this.hasMoons = Math.random() > 0.4; // 60% chance of moons
        if (this.hasMoons) {
          const moonCount = 1 + Math.floor(Math.random() * 3); // 1-3 moons
          for (let i = 0; i < moonCount; i++) {
            this.moons.push(new Moon(this.size));
          }
        }
        break;
      case 5: // Mercury-like (cratered)
        this.color = `rgb(${180 + Math.random() * 30}, ${170 + Math.random() * 30}, ${160 + Math.random() * 30})`;
        this.size *= 0.7; // Mercury is small
        this.hasRings = false;
        this.hasAtmosphere = false; // No atmosphere
        this.surfaceFeatures = 'craters';
        this.hasMoons = false; // No moons
        break;
      case 6: // Exoplanet (exotic)
        // Create an exotic planet with random features
        this.createExoticPlanet();
        break;
    }
  }
  
  draw(ctx: CanvasRenderingContext2D, time: number): void {
    // Save context
    ctx.save();
    
    // Apply atmospheric extinction - objects lower in the sky appear dimmer
    const atmosphericFactor = 1 - (this.y / (this.canvas.height / window.devicePixelRatio)) * 0.4;
    
    // Update rotation angle based on time
    this.rotationAngle += this.rotationSpeed;
    
    // Draw atmosphere if present
    if (this.hasAtmosphere) {
      const atmosphereGradient = ctx.createRadialGradient(
        this.x, this.y, this.size * 0.8,
        this.x, this.y, this.atmosphereSize
      );
      
      // Extract atmosphere color components
      const atmColorParts = this.atmosphereColor.match(/\d+/g);
      if (atmColorParts && atmColorParts.length >= 3) {
        const r = parseInt(atmColorParts[0]);
        const g = parseInt(atmColorParts[1]);
        const b = parseInt(atmColorParts[2]);
        
        atmosphereGradient.addColorStop(0, `rgba(${r}, ${g}, ${b}, 0)`);
        atmosphereGradient.addColorStop(0.5, `rgba(${r}, ${g}, ${b}, ${0.2 * atmosphericFactor})`);
        atmosphereGradient.addColorStop(0.8, `rgba(${r}, ${g}, ${b}, ${0.3 * atmosphericFactor})`);
        atmosphereGradient.addColorStop(1, `rgba(${r}, ${g}, ${b}, 0)`);
        
        ctx.fillStyle = atmosphereGradient;
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.atmosphereSize, 0, Math.PI * 2);
        ctx.fill();
      }
    }
    
    // Draw planet base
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
    
    // Draw surface features based on planet type
    if (this.surfaceFeatures === 'craters') {
      this.drawCraters(ctx, atmosphericFactor);
    }
    
    // Draw cloud bands if present
    if (this.hasBands) {
      this.drawCloudBands(ctx, atmosphericFactor, time);
    }
    
    // Draw polar caps if present
    if (this.hasPolarCaps) {
      this.drawPolarCaps(ctx, atmosphericFactor);
    }
    
    // Draw storm if present
    if (this.hasStorm) {
      this.drawStorm(ctx, atmosphericFactor, time);
    }
    
    // Draw rings if the planet has them
    if (this.hasRings) {
      ctx.save();
      ctx.translate(this.x, this.y);
      ctx.rotate(this.ringAngle);
      
      // Draw elliptical rings with more detail
      // Main ring
      ctx.beginPath();
      ctx.ellipse(0, 0, this.ringWidth, this.ringWidth * 0.3, 0, 0, Math.PI * 2);
      ctx.strokeStyle = this.ringColor;
      ctx.lineWidth = 1;
      ctx.globalAlpha = 0.7 * atmosphericFactor;
      ctx.stroke();
      
      // Add multiple rings for more detail
      const ringCount = 2 + Math.floor(Math.random() * 3);
      for (let i = 0; i < ringCount; i++) {
        const ringScale = 0.6 + (i * 0.1);
        ctx.beginPath();
        ctx.ellipse(
          0, 0, 
          this.ringWidth * ringScale, 
          this.ringWidth * 0.3 * ringScale, 
          0, 0, Math.PI * 2
        );
        ctx.globalAlpha = (0.5 - i * 0.1) * atmosphericFactor;
        ctx.stroke();
      }
      
      // Add ring shadow on planet
      ctx.restore();
    }
    
    // Draw moons if present
    if (this.hasMoons) {
      this.drawMoons(ctx, time, atmosphericFactor);
    }
    
    // Restore context
    ctx.restore();
  }
  
  drawCraters(ctx: CanvasRenderingContext2D, atmosphericFactor: number): void {
    const craterCount = 3 + Math.floor(Math.random() * 4);
    
    for (let i = 0; i < craterCount; i++) {
      // Random position within planet disc
      const angle = Math.random() * Math.PI * 2;
      const distance = Math.random() * this.size * 0.7;
      const craterX = this.x + Math.cos(angle) * distance;
      const craterY = this.y + Math.sin(angle) * distance;
      
      // Random crater size
      const craterSize = this.size * (0.1 + Math.random() * 0.15);
      
      // Draw crater rim (slightly lighter than planet)
      const colorParts = this.color.match(/\d+/g);
      if (colorParts && colorParts.length >= 3) {
        const r = parseInt(colorParts[0]);
        const g = parseInt(colorParts[1]);
        const b = parseInt(colorParts[2]);
        
        // Rim is lighter
        ctx.strokeStyle = `rgba(${Math.min(255, r + 20)}, ${Math.min(255, g + 20)}, ${Math.min(255, b + 20)}, ${0.6 * atmosphericFactor})`;
        ctx.lineWidth = 0.5;
        ctx.beginPath();
        ctx.arc(craterX, craterY, craterSize, 0, Math.PI * 2);
        ctx.stroke();
        
        // Crater floor is darker
        ctx.fillStyle = `rgba(${Math.max(0, r - 20)}, ${Math.max(0, g - 20)}, ${Math.max(0, b - 20)}, ${0.5 * atmosphericFactor})`;
        ctx.beginPath();
        ctx.arc(craterX, craterY, craterSize * 0.8, 0, Math.PI * 2);
        ctx.fill();
      }
    }
  }
  
  drawCloudBands(ctx: CanvasRenderingContext2D, atmosphericFactor: number, time: number): void {
    // Draw cloud bands perpendicular to rotation axis
    const bandCount = this.bandColors.length;
    
    ctx.save();
    ctx.translate(this.x, this.y);
    
    // Apply rotation to bands
    ctx.rotate(this.rotationAngle);
    
    for (let i = 0; i < bandCount; i++) {
      const bandPosition = (i / bandCount) * 2 - 1; // -1 to 1
      const bandWidth = this.size * (0.2 + Math.random() * 0.1);
      const bandY = bandPosition * this.size * 0.7;
      
      // Add time-based horizontal offset for cloud movement
      const offset = Math.sin(time * 0.2 + i) * this.size * 0.1;
      
      ctx.fillStyle = this.bandColors[i];
      ctx.globalAlpha = 0.4 * atmosphericFactor;
      ctx.beginPath();
      ctx.ellipse(
        offset, bandY, 
        this.size * 0.9, 
        bandWidth / 2, 
        0, 0, Math.PI * 2
      );
      ctx.fill();
    }
    
    ctx.restore();
  }
  
  drawPolarCaps(ctx: CanvasRenderingContext2D, atmosphericFactor: number): void {
    // Draw polar caps at top and bottom of planet
    const capSize = this.size * (0.3 + Math.random() * 0.1);
    
    ctx.fillStyle = this.polarCapColor;
    ctx.globalAlpha = 0.8 * atmosphericFactor;
    
    // North polar cap
    ctx.beginPath();
    ctx.ellipse(
      this.x, this.y - this.size * 0.7, 
      this.size * 0.5, capSize, 
      0, 0, Math.PI * 2
    );
    ctx.fill();
    
    // South polar cap (smaller)
    ctx.beginPath();
    ctx.ellipse(
      this.x, this.y + this.size * 0.7, 
      this.size * 0.4, capSize * 0.8, 
      0, 0, Math.PI * 2
    );
    ctx.fill();
  }
  
  drawStorm(ctx: CanvasRenderingContext2D, atmosphericFactor: number, time: number): void {
    // Draw a storm feature (like Jupiter's Great Red Spot)
    ctx.save();
    ctx.translate(this.x, this.y);
    
    // Apply rotation to storm
    ctx.rotate(this.rotationAngle * 0.7); // Storm rotates slightly slower than planet
    
    // Add subtle pulsing effect based on time
    const pulseFactor = 1 + 0.1 * Math.sin(time * 0.3);
    
    ctx.fillStyle = this.stormColor;
    ctx.globalAlpha = 0.7 * atmosphericFactor;
    ctx.beginPath();
    ctx.ellipse(
      this.stormPosition.x, 
      this.stormPosition.y, 
      this.stormSize * pulseFactor, 
      this.stormSize * 0.6 * pulseFactor, 
      Math.PI * 0.2, 
      0, Math.PI * 2
    );
    ctx.fill();
    
    ctx.restore();
  }
  
  drawMoons(ctx: CanvasRenderingContext2D, time: number, atmosphericFactor: number): void {
    // Draw moons orbiting the planet
    this.moons.forEach(moon => {
      moon.draw(ctx, this.x, this.y, time, atmosphericFactor);
    });
  }
  
  createExoticPlanet(): void {
    // Random exotic planet type
    const exoticType = Math.floor(Math.random() * 4);
    
    switch (exoticType) {
      case 0: // Hot Jupiter (orange-red)
        this.color = `rgb(${240 + Math.random() * 15}, ${150 + Math.random() * 50}, ${100 + Math.random() * 50})`;
        this.size *= 1.3;
        this.hasAtmosphere = true;
        this.atmosphereColor = `rgb(${255}, ${180 + Math.random() * 40}, ${120 + Math.random() * 40})`;
        this.atmosphereSize = this.size * (1.2 + Math.random() * 0.15);
        break;
      case 1: // Super-Earth (bluish)
        this.color = `rgb(${100 + Math.random() * 50}, ${150 + Math.random() * 50}, ${220 + Math.random() * 35})`;
        this.size *= 1.1;
        this.hasAtmosphere = true;
        this.atmosphereColor = `rgb(${150 + Math.random() * 40}, ${180 + Math.random() * 40}, ${240 + Math.random() * 15})`;
        this.atmosphereSize = this.size * (1.15 + Math.random() * 0.1);
        this.hasPolarCaps = Math.random() > 0.5;
        if (this.hasPolarCaps) {
          this.polarCapColor = `rgb(${240 + Math.random() * 15}, ${240 + Math.random() * 15}, ${240 + Math.random() * 15})`;
        }
        break;
      case 2: // Desert planet (tan)
        this.color = `rgb(${210 + Math.random() * 30}, ${190 + Math.random() * 30}, ${150 + Math.random() * 40})`;
        this.size *= 0.9;
        this.hasAtmosphere = Math.random() > 0.5;
        if (this.hasAtmosphere) {
          this.atmosphereColor = `rgb(${230 + Math.random() * 25}, ${200 + Math.random() * 30}, ${150 + Math.random() * 40})`;
          this.atmosphereSize = this.size * (1.1 + Math.random() * 0.05);
        }
        break;
      case 3: // Exotic (unusual color)
        this.color = `rgb(${150 + Math.random() * 50}, ${100 + Math.random() * 50}, ${200 + Math.random() * 55})`;
        this.size *= 1.0;
        this.hasAtmosphere = Math.random() > 0.3;
        if (this.hasAtmosphere) {
          this.atmosphereColor = `rgb(${180 + Math.random() * 40}, ${130 + Math.random() * 40}, ${230 + Math.random() * 25})`;
          this.atmosphereSize = this.size * (1.2 + Math.random() * 0.1);
        }
        break;
    }
    
    // Add rings with exotic colors
    this.hasRings = Math.random() > 0.7;
    if (this.hasRings) {
      this.ringColor = `rgb(${150 + Math.random() * 100}, ${150 + Math.random() * 100}, ${150 + Math.random() * 100})`;
      this.ringWidth = this.size * (1.6 + Math.random() * 0.5);
      this.ringAngle = Math.PI * (0.05 + Math.random() * 0.25);
    }
    
    // Add moons
    this.hasMoons = Math.random() > 0.5;
    if (this.hasMoons) {
      const moonCount = 1 + Math.floor(Math.random() * 5); // 1-5 moons
      for (let i = 0; i < moonCount; i++) {
        this.moons.push(new Moon(this.size));
      }
    }
  }
}

// Moon class for planet moons
class Moon {
  orbitRadius: number;
  orbitSpeed: number;
  orbitOffset: number;
  size: number;
  color: string;
  
  constructor(planetSize: number) {
    // Orbit properties
    this.orbitRadius = planetSize * (2 + Math.random() * 3);
    this.orbitSpeed = 0.002 + Math.random() * 0.005;
    this.orbitOffset = Math.random() * Math.PI * 2;
    
    // Physical properties
    this.size = planetSize * (0.1 + Math.random() * 0.2);
    
    // Color (generally gray with variations)
    const brightness = 150 + Math.random() * 70;
    this.color = `rgb(${brightness}, ${brightness}, ${brightness * 0.95})`;
  }
  
  draw(ctx: CanvasRenderingContext2D, planetX: number, planetY: number, time: number, atmosphericFactor: number): void {
    // Calculate position based on orbit
    const angle = this.orbitOffset + time * this.orbitSpeed;
    const x = planetX + Math.cos(angle) * this.orbitRadius;
    const y = planetY + Math.sin(angle) * this.orbitRadius;
    
    // Draw moon
    ctx.fillStyle = this.color;
    ctx.globalAlpha = 0.9 * atmosphericFactor;
    ctx.beginPath();
    ctx.arc(x, y, this.size, 0, Math.PI * 2);
    ctx.fill();
    
    // Add subtle highlight
    const gradient = ctx.createRadialGradient(
      x - this.size * 0.3, y - this.size * 0.3, 0,
      x, y, this.size
    );
    
    gradient.addColorStop(0, `rgba(255, 255, 255, ${0.5 * atmosphericFactor})`);
    gradient.addColorStop(1, `rgba(255, 255, 255, 0)`);
    
    ctx.fillStyle = gradient;
    ctx.beginPath();
    ctx.arc(x, y, this.size, 0, Math.PI * 2);
    ctx.fill();
    
    // Draw orbit path (very faint)
    ctx.strokeStyle = `rgba(255, 255, 255, ${0.05 * atmosphericFactor})`;
    ctx.lineWidth = 0.2;
    ctx.beginPath();
    ctx.arc(planetX, planetY, this.orbitRadius, 0, Math.PI * 2);
    ctx.stroke();
  }
}

// Galaxy class for distant galaxies
class Galaxy {
  x: number;
  y: number;
  size: number;
  rotation: number;
  type: string;
  subtype: string = '';
  color: string;
  secondaryColor: string;
  dustLanes: boolean = false;
  hasCentralBar: boolean = false;
  armTightness: number = 0.1;
  armCount: number = 2;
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
    
    // Determine galaxy type with more variety
    const galaxyTypeRandom = Math.random();
    if (galaxyTypeRandom < 0.6) {
      // 60% spiral galaxies
      this.type = 'spiral';
      
      // Determine spiral subtype
      const spiralSubtypeRandom = Math.random();
      if (spiralSubtypeRandom < 0.4) {
        this.subtype = 'grand-design'; // Classic well-defined spiral
        this.armCount = 2 + Math.floor(Math.random() * 2); // 2-3 arms
        this.armTightness = 0.08 + Math.random() * 0.04; // Tighter arms
      } else if (spiralSubtypeRandom < 0.7) {
        this.subtype = 'barred'; // Barred spiral
        this.armCount = 2; // Usually 2 arms in barred spirals
        this.armTightness = 0.1 + Math.random() * 0.05; // Looser arms
        this.hasCentralBar = true;
      } else if (spiralSubtypeRandom < 0.9) {
        this.subtype = 'flocculent'; // Many short arm segments
        this.armCount = 4 + Math.floor(Math.random() * 3); // 4-6 arms
        this.armTightness = 0.12 + Math.random() * 0.08; // Varied arm tightness
      } else {
        this.subtype = 'ring'; // Ring galaxy
        this.armCount = 1;
        this.armTightness = 0.01; // Very tight - almost circular
      }
      
      // Determine if galaxy has visible dust lanes
      this.dustLanes = Math.random() < 0.7; // 70% have visible dust lanes
      
    } else if (galaxyTypeRandom < 0.85) {
      // 25% elliptical galaxies
      this.type = 'elliptical';
      
      // Determine elliptical subtype (E0-E7 classification)
      const ellipticalClass = Math.floor(Math.random() * 8); // E0-E7
      this.subtype = `E${ellipticalClass}`;
      this.armCount = 0;
      this.armTightness = 0;
      this.hasCentralBar = false;
      this.dustLanes = Math.random() < 0.2; // Only 20% have visible dust
      
    } else {
      // 15% irregular galaxies
      this.type = 'irregular';
      
      // Determine irregular subtype
      const irregularSubtypeRandom = Math.random();
      if (irregularSubtypeRandom < 0.4) {
        this.subtype = 'magellanic'; // Magellanic-type irregular
      } else if (irregularSubtypeRandom < 0.7) {
        this.subtype = 'peculiar'; // Peculiar galaxy (disturbed)
      } else {
        this.subtype = 'starburst'; // Starburst galaxy with intense star formation
      }
      
      this.armCount = 0;
      this.armTightness = 0;
      this.hasCentralBar = Math.random() < 0.3; // 30% have some bar-like structure
      this.dustLanes = Math.random() < 0.5; // 50% have visible dust
    }
    
    // Primary galaxy color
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
    
    // Secondary color for dust lanes and special features
    if (this.dustLanes) {
      // Darker, dusty color
      this.secondaryColor = `${60 + Math.random() * 30}, ${50 + Math.random() * 20}, ${40 + Math.random() * 20}`;
    } else {
      // Slightly different color variation
      const r = parseInt(this.color.split(',')[0]);
      const g = parseInt(this.color.split(',')[1]);
      const b = parseInt(this.color.split(',')[2]);
      this.secondaryColor = `${Math.max(20, r - 40 - Math.random() * 30)}, ${Math.max(20, g - 30 - Math.random() * 20)}, ${Math.max(20, b - 20 - Math.random() * 30)}`;
    }
  }
  
  draw(ctx: CanvasRenderingContext2D, time: number): void {
    // Save context
    ctx.save();
    
    // Apply atmospheric extinction - objects lower in the sky appear dimmer
    const atmosphericFactor = 1 - (this.y / (this.canvas.height / window.devicePixelRatio)) * 0.4;
    
    // Set up for galaxy drawing
    ctx.translate(this.x, this.y);
    
    // Calculate rotation speed based on galaxy type
    // Spiral galaxies rotate faster than elliptical galaxies
    let rotationSpeed = 0.01; // Base rotation speed
    
    if (this.type === 'spiral') {
      // Spiral galaxies rotate at different speeds based on subtype
      if (this.subtype === 'barred') {
        rotationSpeed = 0.015; // Barred spirals rotate a bit faster
      } else if (this.subtype === 'flocculent') {
        rotationSpeed = 0.008; // Flocculent spirals rotate slower
      } else if (this.subtype === 'ring') {
        rotationSpeed = 0.02; // Ring galaxies rotate faster
      }
    } else if (this.type === 'elliptical') {
      // Elliptical galaxies rotate slower
      rotationSpeed = 0.005;
    } else {
      // Irregular galaxies have varied rotation
      rotationSpeed = 0.012;
    }
    
    // Apply rotation with time-based animation
    ctx.rotate(this.rotation + time * rotationSpeed);
    
    // Calculate opacity with subtle pulsing effect for some galaxy types
    let opacity = 0.6;
    
    if (this.type === 'irregular' && this.subtype === 'starburst') {
      // Starburst galaxies pulse slightly
      opacity = 0.6 + Math.sin(time * 0.2) * 0.1;
    } else if (this.type === 'spiral' && this.subtype === 'ring') {
      // Ring galaxies also have subtle brightness variations
      opacity = 0.6 + Math.sin(time * 0.3) * 0.08;
    }
    
    ctx.globalAlpha = opacity * atmosphericFactor;
    
    if (this.type === 'spiral') {
      // Draw spiral galaxy
      this.drawSpiralGalaxy(ctx, time);
    } else if (this.type === 'elliptical') {
      // Draw elliptical galaxy
      this.drawEllipticalGalaxy(ctx, time);
    } else {
      // Draw irregular galaxy
      this.drawIrregularGalaxy(ctx, time);
    }
    
    // Restore context
    ctx.restore();
  }
  
  drawSpiralGalaxy(ctx: CanvasRenderingContext2D, time: number): void {
    // Draw galactic core with enhanced details and time-based animation
    // Subtle pulsing effect for the core
    const corePulse = 0.05 * Math.sin(time * 0.3);
    
    const coreGradient = ctx.createRadialGradient(0, 0, 0, 0, 0, this.size * (0.4 + corePulse));
    coreGradient.addColorStop(0, `rgba(${this.color}, ${0.9 + corePulse})`);
    coreGradient.addColorStop(0.4, `rgba(${this.color}, ${0.7 + corePulse})`);
    coreGradient.addColorStop(0.8, `rgba(${this.color}, 0.4)`);
    coreGradient.addColorStop(1, `rgba(${this.color}, 0.1)`);
    
    ctx.fillStyle = coreGradient;
    ctx.beginPath();
    ctx.arc(0, 0, this.size * 0.4, 0, Math.PI * 2);
    ctx.fill();
    
    // Draw central bar for barred spiral galaxies
    if (this.hasCentralBar) {
      const barLength = this.size * 0.7;
      const barWidth = this.size * 0.15;
      
      // Bar gradient
      const barGradient = ctx.createLinearGradient(-barLength/2, 0, barLength/2, 0);
      barGradient.addColorStop(0, `rgba(${this.color}, 0.1)`);
      barGradient.addColorStop(0.2, `rgba(${this.color}, 0.6)`);
      barGradient.addColorStop(0.5, `rgba(${this.color}, 0.8)`);
      barGradient.addColorStop(0.8, `rgba(${this.color}, 0.6)`);
      barGradient.addColorStop(1, `rgba(${this.color}, 0.1)`);
      
      ctx.fillStyle = barGradient;
      ctx.beginPath();
      ctx.ellipse(0, 0, barLength/2, barWidth/2, 0, 0, Math.PI * 2);
      ctx.fill();
    }
    
    // Draw spiral arms with enhanced details based on subtype
    for (let arm = 0; arm < this.armCount; arm++) {
      const startAngle = (arm / this.armCount) * Math.PI * 2;
      
      // For ring galaxies, draw a complete ring instead of spiral arms
      if (this.subtype === 'ring') {
        const ringRadius = this.size * 0.8;
        const ringWidth = this.size * 0.2;
        
        // Ring gradient
        const ringGradient = ctx.createRadialGradient(0, 0, ringRadius - ringWidth/2, 0, 0, ringRadius + ringWidth/2);
        ringGradient.addColorStop(0, `rgba(${this.color}, 0)`);
        ringGradient.addColorStop(0.3, `rgba(${this.color}, 0.7)`);
        ringGradient.addColorStop(0.5, `rgba(${this.color}, 0.9)`);
        ringGradient.addColorStop(0.7, `rgba(${this.color}, 0.7)`);
        ringGradient.addColorStop(1, `rgba(${this.color}, 0)`);
        
        ctx.fillStyle = ringGradient;
        ctx.beginPath();
        ctx.arc(0, 0, ringRadius, 0, Math.PI * 2);
        ctx.lineWidth = ringWidth;
        ctx.stroke();
        
        // Add star clusters around the ring
        for (let i = 0; i < 12; i++) {
          const angle = (i / 12) * Math.PI * 2;
          const clusterX = ringRadius * Math.cos(angle);
          const clusterY = ringRadius * Math.sin(angle);
          const clusterSize = 1 + Math.random() * 2;
          
          ctx.fillStyle = `rgba(${this.color}, 0.8)`;
          ctx.beginPath();
          ctx.arc(clusterX, clusterY, clusterSize, 0, Math.PI * 2);
          ctx.fill();
        }
        
        // Only need to draw one ring
        break;
      }
      
      // For other spiral types, draw spiral arms
      ctx.beginPath();
      
      // Start from edge of core or bar
      const startRadius = this.hasCentralBar ? this.size * 0.35 : this.size * 0.2;
      let angle = startAngle;
      let radius = startRadius;
      const maxRadius = this.size * (this.subtype === 'flocculent' ? 1.1 : 1.3);
      
      // Move to the start position
      const startX = radius * Math.cos(angle);
      const startY = radius * Math.sin(angle);
      ctx.moveTo(startX, startY);
      
      // Draw the spiral arm
      while (radius < maxRadius) {
        // Logarithmic spiral with variable tightness
        angle += this.armTightness;
        radius = startRadius * Math.exp(this.armTightness * angle);
        
        const x = radius * Math.cos(angle);
        const y = radius * Math.sin(angle);
        
        ctx.lineTo(x, y);
      }
      
      // Arm style based on subtype
      if (this.subtype === 'flocculent') {
        // Flocculent arms are thinner and more numerous
        ctx.lineWidth = this.size * 0.05 + Math.random() * 0.05;
        ctx.strokeStyle = `rgba(${this.color}, 0.4)`;
      } else if (this.subtype === 'grand-design') {
        // Grand design arms are thicker and more defined
        ctx.lineWidth = this.size * 0.1 + Math.random() * 0.1;
        ctx.strokeStyle = `rgba(${this.color}, 0.6)`;
      } else {
        // Barred spiral arms
        ctx.lineWidth = this.size * 0.08 + Math.random() * 0.08;
        ctx.strokeStyle = `rgba(${this.color}, 0.5)`;
      }
      
      ctx.stroke();
      
      // Draw dust lanes if present
      if (this.dustLanes) {
        ctx.beginPath();
        
        // Reset angle and radius for dust lane
        angle = startAngle + 0.1; // Slight offset
        radius = startRadius;
        
        // Move to the start position
        const dustStartX = radius * Math.cos(angle);
        const dustStartY = radius * Math.sin(angle);
        ctx.moveTo(dustStartX, dustStartY);
        
        // Draw the dust lane along the inner edge of the arm
        while (radius < maxRadius * 0.9) {
          // Logarithmic spiral with same tightness but slight offset
          angle += this.armTightness;
          radius = startRadius * Math.exp(this.armTightness * angle);
          
          const x = radius * Math.cos(angle);
          const y = radius * Math.sin(angle);
          
          ctx.lineTo(x, y);
        }
        
        ctx.lineWidth = this.size * 0.03 + Math.random() * 0.02;
        ctx.strokeStyle = `rgba(${this.secondaryColor}, 0.5)`;
        ctx.stroke();
      }
      
      // Add star clusters along the arm
      const clusterCount = this.subtype === 'flocculent' ? 3 : 6;
      for (let i = 0; i < clusterCount; i++) {
        const t = i / clusterCount;
        // Calculate position along the spiral
        const clusterAngle = startAngle + t * 6 * this.armTightness;
        const clusterRadius = startRadius * Math.exp(this.armTightness * clusterAngle);
        const clusterX = clusterRadius * Math.cos(clusterAngle);
        const clusterY = clusterRadius * Math.sin(clusterAngle);
        
        // Vary cluster size based on position
        const clusterSize = 1 + Math.random() * 2;
        
        // Star clusters are brighter near the core
        const clusterBrightness = 0.8 - t * 0.4;
        ctx.fillStyle = `rgba(${this.color}, ${clusterBrightness})`;
        ctx.beginPath();
        ctx.arc(clusterX, clusterY, clusterSize, 0, Math.PI * 2);
        ctx.fill();
        
        // Some clusters have blue star formation regions
        if (Math.random() < 0.3) {
          ctx.fillStyle = 'rgba(150, 180, 255, 0.7)';
          ctx.beginPath();
          ctx.arc(
            clusterX + (Math.random() - 0.5) * clusterSize, 
            clusterY + (Math.random() - 0.5) * clusterSize, 
            clusterSize * 0.6, 
            0, 
            Math.PI * 2
          );
          ctx.fill();
        }
      }
    }
  }
  
  drawEllipticalGalaxy(ctx: CanvasRenderingContext2D, time: number): void {
    // Elliptical galaxies with enhanced details based on subtype
    ctx.save();
    
    // Get elliptical classification number (0-7)
    const eClass = parseInt(this.subtype.substring(1), 10) || 0;
    
    // Calculate elliptical shape based on classification
    // E0 is nearly circular, E7 is highly elongated
    const xRadius = this.size;
    const yRadius = this.size * (1 - eClass * 0.08); // E0: 1.0, E7: 0.44 ratio
    const rotation = eClass > 3 ? Math.PI * 0.25 : 0; // Rotate more elongated galaxies
    
    // Create enhanced gradient with more realistic falloff
    const gradient = ctx.createRadialGradient(0, 0, 0, 0, 0, Math.max(xRadius, yRadius));
    gradient.addColorStop(0, `rgba(${this.color}, 0.9)`);
    gradient.addColorStop(0.2, `rgba(${this.color}, 0.7)`);
    gradient.addColorStop(0.5, `rgba(${this.color}, 0.4)`);
    gradient.addColorStop(0.8, `rgba(${this.color}, 0.1)`);
    gradient.addColorStop(1, `rgba(${this.color}, 0)`);
    
    ctx.fillStyle = gradient;
    
    // Draw rotated ellipse
    ctx.beginPath();
    ctx.ellipse(0, 0, xRadius, yRadius, rotation, 0, Math.PI * 2);
    ctx.fill();
    
    // Add central brightness concentration (de Vaucouleurs profile)
    const coreGradient = ctx.createRadialGradient(0, 0, 0, 0, 0, this.size * 0.3);
    coreGradient.addColorStop(0, `rgba(${this.color}, 0.9)`);
    coreGradient.addColorStop(0.7, `rgba(${this.color}, 0.5)`);
    coreGradient.addColorStop(1, `rgba(${this.color}, 0)`);
    
    ctx.fillStyle = coreGradient;
    ctx.beginPath();
    ctx.ellipse(0, 0, this.size * 0.3, this.size * 0.3 * (yRadius/xRadius), rotation, 0, Math.PI * 2);
    ctx.fill();
    
    // Draw dust lanes if present (more common in larger ellipticals)
    if (this.dustLanes) {
      // Draw a subtle dust lane across the galaxy
      ctx.beginPath();
      
      const laneWidth = this.size * (0.05 + Math.random() * 0.1);
      const laneOffset = this.size * (Math.random() * 0.4 - 0.2);
      const laneRotation = Math.random() * Math.PI;
      
      // Calculate lane endpoints based on rotation
      const x1 = -xRadius * Math.cos(laneRotation);
      const y1 = -yRadius * Math.sin(laneRotation);
      const x2 = xRadius * Math.cos(laneRotation);
      const y2 = yRadius * Math.sin(laneRotation);
      
      // Draw the lane with varying opacity
      const laneGradient = ctx.createLinearGradient(x1, y1, x2, y2);
      laneGradient.addColorStop(0, `rgba(${this.secondaryColor}, 0)`);
      laneGradient.addColorStop(0.2, `rgba(${this.secondaryColor}, 0.3)`);
      laneGradient.addColorStop(0.5, `rgba(${this.secondaryColor}, 0.4)`);
      laneGradient.addColorStop(0.8, `rgba(${this.secondaryColor}, 0.3)`);
      laneGradient.addColorStop(1, `rgba(${this.secondaryColor}, 0)`);
      
      ctx.strokeStyle = laneGradient;
      ctx.lineWidth = laneWidth;
      ctx.beginPath();
      ctx.moveTo(x1, y1 + laneOffset);
      ctx.lineTo(x2, y2 + laneOffset);
      ctx.stroke();
    }
    
    // Add globular clusters around the galaxy with time-based twinkling
    const clusterCount = 5 + Math.floor(Math.random() * 8);
    
    for (let i = 0; i < clusterCount; i++) {
      const angle = Math.random() * Math.PI * 2;
      // Clusters are distributed in a halo around the galaxy
      const distance = this.size * (0.8 + Math.random() * 0.8);
      
      const x = Math.cos(angle) * distance;
      const y = Math.sin(angle) * distance;
      
      const clusterSize = 0.5 + Math.random() * 1.0;
      
      // Time-based twinkling effect for each cluster
      const twinkleOffset = i * Math.PI / clusterCount;
      const twinkle = 0.2 + 0.1 * Math.sin(time * 0.5 + twinkleOffset);
      
      // Globular clusters are yellowish with slight time-based brightness variation
      ctx.fillStyle = `rgba(255, 230, 180, ${0.6 + twinkle})`;
      ctx.beginPath();
      ctx.arc(x, y, clusterSize * (1 + 0.2 * Math.sin(time * 0.3 + twinkleOffset)), 0, Math.PI * 2);
      ctx.fill();
      
      // Add subtle glow with time-based animation
      const clusterGlow = ctx.createRadialGradient(x, y, 0, x, y, clusterSize * (2 + 0.5 * Math.sin(time * 0.2 + twinkleOffset)));
      clusterGlow.addColorStop(0, `rgba(255, 230, 180, ${0.3 + 0.1 * Math.sin(time * 0.4 + twinkleOffset)})`);
      clusterGlow.addColorStop(1, `rgba(255, 230, 180, 0)`);
      
      ctx.fillStyle = clusterGlow;
      ctx.beginPath();
      ctx.arc(x, y, clusterSize * (2 + 0.5 * Math.sin(time * 0.2 + twinkleOffset)), 0, Math.PI * 2);
      ctx.fill();
    }
    
    ctx.restore();
  }
  
  drawIrregularGalaxy(ctx: CanvasRenderingContext2D, time: number): void {
    // Irregular galaxies with enhanced details based on subtype
    
    // Create base shape - more diffuse for irregular galaxies
    const baseGradient = ctx.createRadialGradient(0, 0, 0, 0, 0, this.size);
    baseGradient.addColorStop(0, `rgba(${this.color}, 0.7)`);
    baseGradient.addColorStop(0.4, `rgba(${this.color}, 0.5)`);
    baseGradient.addColorStop(0.7, `rgba(${this.color}, 0.2)`);
    baseGradient.addColorStop(1, `rgba(${this.color}, 0)`);
    
    ctx.fillStyle = baseGradient;
    ctx.beginPath();
    
    // Irregular galaxies have asymmetric shapes
    if (this.subtype === 'magellanic') {
      // Magellanic-type galaxies have an elongated, asymmetric shape
      // Draw an irregular ellipse
      const xRadius = this.size * 1.2;
      const yRadius = this.size * 0.8;
      ctx.ellipse(0, 0, xRadius, yRadius, Math.PI * 0.2, 0, Math.PI * 2);
    } else {
      // Other irregular types are more chaotic
      ctx.arc(0, 0, this.size, 0, Math.PI * 2);
    }
    
    ctx.fill();
    
    // Add bar structure if present
    if (this.hasCentralBar) {
      const barLength = this.size * 0.8;
      const barWidth = this.size * 0.2;
      const barAngle = Math.PI * (Math.random() * 0.5);
      
      ctx.save();
      ctx.rotate(barAngle);
      
      const barGradient = ctx.createLinearGradient(-barLength/2, 0, barLength/2, 0);
      barGradient.addColorStop(0, `rgba(${this.color}, 0.1)`);
      barGradient.addColorStop(0.2, `rgba(${this.color}, 0.5)`);
      barGradient.addColorStop(0.5, `rgba(${this.color}, 0.6)`);
      barGradient.addColorStop(0.8, `rgba(${this.color}, 0.5)`);
      barGradient.addColorStop(1, `rgba(${this.color}, 0.1)`);
      
      ctx.fillStyle = barGradient;
      ctx.beginPath();
      ctx.ellipse(0, 0, barLength/2, barWidth/2, 0, 0, Math.PI * 2);
      ctx.fill();
      
      ctx.restore();
    }
    
    // Add random blobs to create irregular shape
    const blobCount = this.subtype === 'starburst' ? 6 + Math.floor(Math.random() * 4) : 3 + Math.floor(Math.random() * 4);
    
    for (let i = 0; i < blobCount; i++) {
      const angle = Math.random() * Math.PI * 2;
      const distance = this.size * (0.3 + Math.random() * 0.7);
      
      const x = Math.cos(angle) * distance;
      const y = Math.sin(angle) * distance;
      
      const blobSize = this.size * (0.2 + Math.random() * 0.4);
      
      const blobGradient = ctx.createRadialGradient(x, y, 0, x, y, blobSize);
      
      if (this.subtype === 'starburst' && Math.random() < 0.6) {
        // Starburst galaxies have bright blue star-forming regions
        blobGradient.addColorStop(0, `rgba(150, 180, 255, 0.8)`);
        blobGradient.addColorStop(0.5, `rgba(150, 180, 255, 0.5)`);
        blobGradient.addColorStop(1, `rgba(150, 180, 255, 0)`);
      } else if (this.subtype === 'peculiar' && Math.random() < 0.5) {
        // Peculiar galaxies have unusual colors and features
        const peculiarColor = Math.random() < 0.5 ? 
          `180, 100, 180` : // Purple regions
          `100, 180, 160`;  // Teal regions
        
        blobGradient.addColorStop(0, `rgba(${peculiarColor}, 0.7)`);
        blobGradient.addColorStop(0.6, `rgba(${peculiarColor}, 0.3)`);
        blobGradient.addColorStop(1, `rgba(${peculiarColor}, 0)`);
      } else {
        // Normal stellar regions
        blobGradient.addColorStop(0, `rgba(${this.color}, 0.7)`);
        blobGradient.addColorStop(0.6, `rgba(${this.color}, 0.3)`);
        blobGradient.addColorStop(1, `rgba(${this.color}, 0)`);
      }
      
      ctx.fillStyle = blobGradient;
      ctx.beginPath();
      ctx.arc(x, y, blobSize, 0, Math.PI * 2);
      ctx.fill();
    }
    
    // Add dust lanes if present
    if (this.dustLanes) {
      // Draw irregular dust patches
      const dustCount = 2 + Math.floor(Math.random() * 3);
      
      for (let i = 0; i < dustCount; i++) {
        const angle = Math.random() * Math.PI * 2;
        const distance = this.size * (0.2 + Math.random() * 0.5);
        
        const x = Math.cos(angle) * distance;
        const y = Math.sin(angle) * distance;
        
        const dustSize = this.size * (0.2 + Math.random() * 0.3);
        
        // Draw irregular dust patch
        ctx.fillStyle = `rgba(${this.secondaryColor}, 0.5)`;
        ctx.beginPath();
        
        // Create irregular shape with bezier curves
        const startAngle = Math.random() * Math.PI * 2;
        ctx.moveTo(
          x + Math.cos(startAngle) * dustSize,
          y + Math.sin(startAngle) * dustSize
        );
        
        for (let j = 1; j <= 5; j++) {
          const angle = startAngle + (j / 5) * Math.PI * 2;
          const controlAngle1 = startAngle + ((j - 0.7) / 5) * Math.PI * 2;
          const controlAngle2 = startAngle + ((j - 0.3) / 5) * Math.PI * 2;
          
          const radius = dustSize * (0.7 + Math.random() * 0.6);
          const controlRadius1 = dustSize * (0.7 + Math.random() * 0.6);
          const controlRadius2 = dustSize * (0.7 + Math.random() * 0.6);
          
          ctx.bezierCurveTo(
            x + Math.cos(controlAngle1) * controlRadius1,
            y + Math.sin(controlAngle1) * controlRadius1,
            x + Math.cos(controlAngle2) * controlRadius2,
            y + Math.sin(controlAngle2) * controlRadius2,
            x + Math.cos(angle) * radius,
            y + Math.sin(angle) * radius
          );
        }
        
        ctx.closePath();
        ctx.fill();
      }
    }
    
    // Add bright star formation regions with time-based pulsing
    const starRegionCount = this.subtype === 'starburst' ? 
      5 + Math.floor(Math.random() * 5) : // More star formation in starburst galaxies
      2 + Math.floor(Math.random() * 3);
    
    for (let i = 0; i < starRegionCount; i++) {
      const angle = Math.random() * Math.PI * 2;
      const distance = this.size * (0.2 + Math.random() * 0.7);
      
      const x = Math.cos(angle) * distance;
      const y = Math.sin(angle) * distance;
      
      const regionSize = 1 + Math.random() * 2;
      
      // Time-based pulsing for star formation regions
      const pulseOffset = i * Math.PI / starRegionCount;
      const pulseFactor = 1 + 0.3 * Math.sin(time * 0.7 + pulseOffset);
      
      // Vary color slightly with time for more realism
      const blueShift = Math.floor(10 * Math.sin(time * 0.5 + pulseOffset));
      
      // Bright blue star formation regions with time-based effects
      ctx.fillStyle = `rgba(150, ${180 + blueShift}, 255, ${0.7 + 0.2 * Math.sin(time * 0.4 + pulseOffset)})`;
      ctx.beginPath();
      ctx.arc(x, y, regionSize * pulseFactor, 0, Math.PI * 2);
      ctx.fill();
      
      // Add glow for starburst regions with animated effects
      if (this.subtype === 'starburst') {
        const glowSize = 3 + Math.sin(time * 0.3 + pulseOffset);
        const glowGradient = ctx.createRadialGradient(x, y, 0, x, y, regionSize * glowSize);
        
        // Animate glow colors
        const glowOpacity = 0.5 + 0.2 * Math.sin(time * 0.6 + pulseOffset);
        glowGradient.addColorStop(0, `rgba(150, ${180 + blueShift}, 255, ${glowOpacity})`);
        glowGradient.addColorStop(0.5, `rgba(150, ${180 + blueShift}, 255, ${glowOpacity * 0.4})`);
        glowGradient.addColorStop(1, `rgba(150, ${180 + blueShift}, 255, 0)`);
        
        ctx.fillStyle = glowGradient;
        ctx.beginPath();
        ctx.arc(x, y, regionSize * glowSize, 0, Math.PI * 2);
        ctx.fill();
      }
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

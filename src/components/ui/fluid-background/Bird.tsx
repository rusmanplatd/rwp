// Bird class for flying animation
export class Bird {
  x: number;
  y: number;
  size: number;
  speed: number;
  color: string;
  accentColor: string;
  outlineColor: string; // Added outline color for better visibility
  canvas: HTMLCanvasElement;
  wingOffset: number;
  wingSpeed: number;
  flapAmplitude: number;
  verticalSpeed: number;
  verticalAmplitude: number;
  verticalOffset: number;
  birdType: number;
  direction: number; // 1 for right, -1 for left
  
  constructor(canvas: HTMLCanvasElement, isDarkTheme: boolean) {
    this.canvas = canvas;
    
    // Increase base size slightly for better visibility
    this.size = isDarkTheme ? (5 + Math.random() * 4) : (6 + Math.random() * 5);
    
    // Randomly choose direction
    this.direction = Math.random() > 0.5 ? 1 : -1;
    
    const width = canvas.width / window.devicePixelRatio;
    const height = canvas.height / window.devicePixelRatio;
    
    // Determine starting position with more randomness
    const startPosition = Math.random();
    
    if (startPosition < 0.6) {
      // 60% chance to start from edges (traditional behavior)
      if (this.direction > 0) {
        // Flying right, start from left side
        this.x = -this.size * 3;
      } else {
        // Flying left, start from right side
        this.x = width + this.size * 3;
      }
    } else if (startPosition < 0.8) {
      // 20% chance to start from random position on screen
      this.x = Math.random() * width;
    } else {
      // 20% chance to start from top or bottom edges
      this.x = Math.random() * width;
      // If starting from top/bottom, randomize direction again
      this.direction = Math.random() > 0.5 ? 1 : -1;
    }
    
    // Position in top 60% of screen with more vertical variation
    this.y = height * (0.05 + Math.random() * 0.55);
    
    this.speed = (15 + Math.random() * 25) * this.direction; // Speed with direction
    this.wingOffset = Math.random() * Math.PI * 2; // Random wing phase
    this.wingSpeed = 5 + Math.random() * 10; // How fast wings flap
    this.flapAmplitude = 0.3 + Math.random() * 0.4; // How much wings flap
    
    // Vertical movement
    this.verticalSpeed = 0.2 + Math.random() * 0.4;
    this.verticalAmplitude = 10 + Math.random() * 20;
    this.verticalOffset = Math.random() * Math.PI * 2;
    
    // Different bird types (0-5) - Added Garuda as type 5
    // Make Garuda rarer (only 5% chance) to make it more special
    const garudaChance = 0.05;
    this.birdType = Math.random() < garudaChance ? 5 : Math.floor(Math.random() * 5);
    
    // Set realistic seabird colors based on theme
    if (isDarkTheme) {
      // Dark theme - more visible seabirds
      const birdTypes = [
        { // Seagull - white with gray accents
          main: "rgba(230, 235, 240, 0.9)",
          accent: "rgba(180, 190, 200, 0.9)",
          outline: "rgba(100, 110, 120, 0.5)"
        },
        { // Albatross - white with dark wingtips
          main: "rgba(240, 240, 245, 0.9)",
          accent: "rgba(100, 110, 120, 0.9)",
          outline: "rgba(80, 90, 100, 0.5)"
        },
        { // Pelican - gray-white
          main: "rgba(210, 215, 220, 0.9)",
          accent: "rgba(160, 170, 180, 0.9)",
          outline: "rgba(120, 130, 140, 0.5)"
        },
        { // Cormorant - dark
          main: "rgba(60, 65, 70, 0.9)",
          accent: "rgba(40, 45, 50, 0.9)",
          outline: "rgba(20, 25, 30, 0.5)"
        },
        { // Tern - light gray
          main: "rgba(200, 210, 220, 0.9)",
          accent: "rgba(150, 160, 170, 0.9)",
          outline: "rgba(100, 110, 120, 0.5)"
        },
        { // Garuda - golden with red accents (more vibrant for dark mode)
          main: "rgba(255, 215, 0, 0.95)",
          accent: "rgba(220, 20, 60, 0.95)",
          outline: "rgba(139, 69, 19, 0.7)"
        }
      ];
      
      const selectedBird = birdTypes[this.birdType];
      this.color = selectedBird.main;
      this.accentColor = selectedBird.accent;
      this.outlineColor = selectedBird.outline;
    } else {
      // Light theme - more visible seabird colors with higher contrast
      const birdTypes = [
        { // Seagull - darker for better visibility
          main: "rgba(200, 210, 220, 0.95)",
          accent: "rgba(120, 130, 150, 0.95)",
          outline: "rgba(70, 80, 100, 0.7)"
        },
        { // Albatross - more contrast
          main: "rgba(210, 215, 225, 0.95)",
          accent: "rgba(60, 70, 90, 0.95)",
          outline: "rgba(40, 50, 70, 0.7)"
        },
        { // Pelican - darker gray-brown for visibility
          main: "rgba(180, 170, 160, 0.95)",
          accent: "rgba(130, 120, 110, 0.95)",
          outline: "rgba(90, 80, 70, 0.7)"
        },
        { // Cormorant - darker black
          main: "rgba(30, 30, 35, 0.95)",
          accent: "rgba(20, 20, 25, 0.95)",
          outline: "rgba(10, 10, 15, 0.7)"
        },
        { // Tern - darker gray with more visible cap
          main: "rgba(180, 185, 190, 0.95)",
          accent: "rgba(30, 35, 40, 0.95)",
          outline: "rgba(20, 25, 30, 0.7)"
        },
        { // Garuda - golden with red accents (more vibrant for light mode)
          main: "rgba(255, 215, 0, 0.98)",
          accent: "rgba(220, 20, 60, 0.98)",
          outline: "rgba(139, 69, 19, 0.9)"
        }
      ];
      
      const selectedBird = birdTypes[this.birdType];
      this.color = selectedBird.main;
      this.accentColor = selectedBird.accent;
      this.outlineColor = selectedBird.outline;
    }
    
    // Make Garuda larger and adjust its flying behavior
    if (this.birdType === 5) {
      this.size *= 2.0; // Doubled size (was 1.5)
      this.wingSpeed *= 0.7; // Slower, more majestic wing flaps
      this.flapAmplitude *= 1.2; // Larger wing movements
      this.speed *= 0.8; // Slightly slower flight speed
    }
  }
  
  update(time: number) {
    // Move horizontally
    this.x += this.speed * 0.01;
    
    // Vertical bobbing motion
    this.y += Math.sin(time * this.verticalSpeed + this.verticalOffset) * 0.1;
    
    // Reset when off-screen
    const width = this.canvas.width / window.devicePixelRatio;
    const height = this.canvas.height / window.devicePixelRatio;
    
    // Check if bird is off-screen
    const isOffScreen = (this.direction > 0 && this.x > width + this.size * 3) || 
                        (this.direction < 0 && this.x < -this.size * 3) ||
                        (this.y < -this.size * 5) ||
                        (this.y > height + this.size * 5);
    
    if (isOffScreen) {
      // Switch direction occasionally
      if (Math.random() > 0.7) {
        this.direction *= -1;
      }
      
      // Determine new starting position with randomness
      const startPosition = Math.random();
      
      if (startPosition < 0.7) {
        // 70% chance to start from left/right edges
        if (this.direction > 0) {
          // Reset to left side
          this.x = -this.size * 3;
        } else {
          // Reset to right side
          this.x = width + this.size * 3;
        }
        // Randomize height
        this.y = height * (0.05 + Math.random() * 0.55);
      } else {
        // 30% chance to start from random position
        this.x = Math.random() * width;
        
        // Decide if starting from top/bottom or just random position
        if (Math.random() > 0.5) {
          // Start from top/bottom
          this.y = Math.random() > 0.5 ? -this.size * 2 : height + this.size * 2;
        } else {
          // Random position within visible area
          this.y = height * (0.05 + Math.random() * 0.55);
        }
      }
      
      // Randomize speed
      this.speed = (15 + Math.random() * 25) * this.direction;
    }
  }
  
  // Helper method to draw a seagull
  drawSeagull(ctx: CanvasRenderingContext2D, wingFlap: number) {
    // Add subtle outline for better visibility
    ctx.strokeStyle = this.outlineColor;
    ctx.lineWidth = this.size / 15;
    
    // Body - more streamlined shape
    ctx.fillStyle = this.color;
    ctx.beginPath();
    ctx.ellipse(0, 0, this.size * 1.5, this.size * 0.7, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    
    // Neck - add neck definition
    ctx.beginPath();
    ctx.moveTo(this.size * 0.8, -this.size * 0.1);
    ctx.quadraticCurveTo(
      this.size * 1.0, -this.size * 0.3,
      this.size * 1.2, -this.size * 0.3
    );
    ctx.fill();
    
    // Head - slightly more oval
    ctx.beginPath();
    ctx.ellipse(this.size * 1.2, -this.size * 0.4, this.size * 0.55, this.size * 0.45, Math.PI * 0.1, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    
    // Eye
    ctx.fillStyle = 'rgba(0, 0, 0, 0.8)';
    ctx.beginPath();
    ctx.arc(this.size * 1.4, -this.size * 0.45, this.size * 0.12, 0, Math.PI * 2);
    ctx.fill();
    
    // Eye highlight
    ctx.fillStyle = 'rgba(255, 255, 255, 0.7)';
    ctx.beginPath();
    ctx.arc(this.size * 1.43, -this.size * 0.47, this.size * 0.05, 0, Math.PI * 2);
    ctx.fill();
    
    // Beak - more detailed shape
    ctx.fillStyle = 'rgba(255, 180, 0, 0.9)';
    ctx.beginPath();
    ctx.moveTo(this.size * 1.7, -this.size * 0.4);
    ctx.lineTo(this.size * 2.2, -this.size * 0.35);
    ctx.lineTo(this.size * 2.1, -this.size * 0.25);
    ctx.lineTo(this.size * 1.7, -this.size * 0.2);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    
    // Beak tip - distinctive seagull hook
    ctx.beginPath();
    ctx.moveTo(this.size * 2.1, -this.size * 0.25);
    ctx.lineTo(this.size * 2.2, -this.size * 0.2);
    ctx.lineTo(this.size * 2.0, -this.size * 0.15);
    ctx.lineTo(this.size * 1.7, -this.size * 0.2);
    ctx.closePath();
    ctx.fill();
    
    // Wings - dynamic flapping with more detail
    ctx.fillStyle = this.color;
    
    // Left wing with feather details
    ctx.beginPath();
    ctx.moveTo(-this.size * 0.2, 0);
    
    // Wing shape changes based on flap position
    if (wingFlap > 0) {
      // Wing up position - more curved with feather details
      ctx.bezierCurveTo(
        -this.size * 1.5, -this.size * 2 * wingFlap,
        -this.size * 3, -this.size * 1.5 * wingFlap,
        -this.size * 3.5, -this.size * 0.5 * wingFlap
      );
      
      // Add primary feather details
      for (let i = 1; i <= 4; i++) {
        const featherX = -this.size * (1.5 + i * 0.5);
        const featherY = -this.size * wingFlap * (1.2 - i * 0.2);
        
        ctx.lineTo(featherX, featherY);
        ctx.lineTo(featherX - this.size * 0.2, featherY + this.size * 0.2);
      }
      
      ctx.lineTo(-this.size * 3, 0);
    } else {
      // Wing down position - more streamlined
      ctx.bezierCurveTo(
        -this.size * 1.5, this.size * 0.5 * -wingFlap,
        -this.size * 2.5, this.size * -wingFlap,
        -this.size * 3.5, this.size * 0.5 * -wingFlap
      );
      
      // Subtle wing texture even when down
      ctx.lineTo(-this.size * 3.2, this.size * 0.1);
      ctx.lineTo(-this.size * 2.8, this.size * 0.05);
      ctx.lineTo(-this.size * 2.4, this.size * 0.1);
      ctx.lineTo(-this.size * 2.0, this.size * 0.05);
    }
    
    ctx.lineTo(-this.size * 0.2, 0);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    
    // Wing accent - dark wingtips
    if (wingFlap > 0) {
      ctx.fillStyle = this.accentColor;
      ctx.beginPath();
      ctx.moveTo(-this.size * 3.0, -this.size * 0.5 * wingFlap);
      ctx.lineTo(-this.size * 3.5, -this.size * 0.4 * wingFlap);
      ctx.lineTo(-this.size * 3.3, -this.size * 0.2 * wingFlap);
      ctx.lineTo(-this.size * 2.8, -this.size * 0.3 * wingFlap);
      ctx.closePath();
      ctx.fill();
    }
    
    // Right wing (smaller, behind body)
    ctx.fillStyle = this.color;
    ctx.beginPath();
    ctx.moveTo(this.size * 0.2, 0);
    if (wingFlap > 0) {
      ctx.bezierCurveTo(
        this.size * 0.8, -this.size * 1.5 * wingFlap,
        this.size * 1.2, -this.size * 1.2 * wingFlap,
        this.size * 1.8, -this.size * 0.5 * wingFlap
      );
    } else {
      ctx.bezierCurveTo(
        this.size * 0.8, this.size * 0.5 * -wingFlap,
        this.size * 1.2, this.size * -wingFlap,
        this.size * 1.8, this.size * 0.5 * -wingFlap
      );
    }
    ctx.lineTo(this.size * 0.2, 0);
    ctx.closePath();
    ctx.fill();
    
    // Tail - more detailed fan shape
    ctx.fillStyle = this.color;
    ctx.beginPath();
    ctx.moveTo(-this.size * 1.5, 0);
    ctx.lineTo(-this.size * 2.5, -this.size * 0.6);
    ctx.lineTo(-this.size * 2.7, -this.size * 0.4);
    ctx.lineTo(-this.size * 2.8, -this.size * 0.2);
    ctx.lineTo(-this.size * 2.9, 0);
    ctx.lineTo(-this.size * 2.8, this.size * 0.2);
    ctx.lineTo(-this.size * 2.7, this.size * 0.4);
    ctx.lineTo(-this.size * 2.5, this.size * 0.6);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    
    // Legs (only visible when wings are up)
    if (wingFlap > 0.2) {
      // Leg color
      ctx.strokeStyle = 'rgba(255, 180, 0, 0.9)';
      ctx.lineWidth = this.size / 10;
      
      // Left leg
      ctx.beginPath();
      ctx.moveTo(-this.size * 0.5, this.size * 0.6);
      ctx.lineTo(-this.size * 0.7, this.size * 1.2);
      ctx.stroke();
      
      // Left foot
      ctx.beginPath();
      ctx.moveTo(-this.size * 0.7, this.size * 1.2);
      ctx.lineTo(-this.size * 0.9, this.size * 1.3);
      ctx.stroke();
      
      // Right leg
      ctx.beginPath();
      ctx.moveTo(0, this.size * 0.6);
      ctx.lineTo(-this.size * 0.2, this.size * 1.2);
      ctx.stroke();
      
      // Right foot
      ctx.beginPath();
      ctx.moveTo(-this.size * 0.2, this.size * 1.2);
      ctx.lineTo(-this.size * 0.4, this.size * 1.3);
      ctx.stroke();
    }
  }
  
  // Helper method to draw a crow/raven
  drawCrow(ctx: CanvasRenderingContext2D, wingFlap: number) {
    // Add subtle outline for better visibility
    ctx.strokeStyle = this.outlineColor;
    ctx.lineWidth = this.size / 15;
    
    // Body - more defined shape
    ctx.fillStyle = this.color;
    ctx.beginPath();
    ctx.ellipse(0, 0, this.size * 1.6, this.size * 0.8, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    
    // Neck - add neck definition
    ctx.beginPath();
    ctx.moveTo(this.size * 0.8, -this.size * 0.1);
    ctx.quadraticCurveTo(
      this.size * 1.0, -this.size * 0.2,
      this.size * 1.3, -this.size * 0.2
    );
    ctx.fill();
    
    // Head - more defined shape
    ctx.beginPath();
    ctx.ellipse(this.size * 1.3, -this.size * 0.25, this.size * 0.65, this.size * 0.55, Math.PI * 0.05, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    
    // Forehead - distinctive crow forehead
    ctx.beginPath();
    ctx.moveTo(this.size * 1.0, -this.size * 0.6);
    ctx.quadraticCurveTo(
      this.size * 1.3, -this.size * 0.8,
      this.size * 1.6, -this.size * 0.6
    );
    ctx.quadraticCurveTo(
      this.size * 1.5, -this.size * 0.5,
      this.size * 1.0, -this.size * 0.6
    );
    ctx.fill();
    ctx.stroke();
    
    // Eye
    ctx.fillStyle = 'rgba(200, 200, 200, 0.9)';
    ctx.beginPath();
    ctx.arc(this.size * 1.5, -this.size * 0.3, this.size * 0.15, 0, Math.PI * 2);
    ctx.fill();
    
    // Pupil
    ctx.fillStyle = 'rgba(0, 0, 0, 0.9)';
    ctx.beginPath();
    ctx.arc(this.size * 1.5, -this.size * 0.3, this.size * 0.08, 0, Math.PI * 2);
    ctx.fill();
    
    // Eye highlight
    ctx.fillStyle = 'rgba(255, 255, 255, 0.7)';
    ctx.beginPath();
    ctx.arc(this.size * 1.53, -this.size * 0.32, this.size * 0.04, 0, Math.PI * 2);
    ctx.fill();
    
    // Beak - more detailed and sharp
    ctx.fillStyle = this.color;
    ctx.beginPath();
    ctx.moveTo(this.size * 1.8, -this.size * 0.3);
    ctx.lineTo(this.size * 2.5, -this.size * 0.1);
    ctx.lineTo(this.size * 2.3, 0);
    ctx.lineTo(this.size * 1.8, this.size * 0.1);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    
    // Throat feathers - distinctive corvid throat feathers
    ctx.beginPath();
    ctx.moveTo(this.size * 1.3, this.size * 0.1);
    ctx.lineTo(this.size * 1.1, this.size * 0.3);
    ctx.lineTo(this.size * 0.9, this.size * 0.2);
    ctx.lineTo(this.size * 0.7, this.size * 0.3);
    ctx.lineTo(this.size * 0.5, this.size * 0.1);
    ctx.fill();
    
    // Wings with detailed feathers
    ctx.fillStyle = this.color;
    
    // Main wing
    ctx.beginPath();
    ctx.moveTo(-this.size * 0.2, 0);
    
    if (wingFlap > 0) {
      // Wing up - show detailed feather structure
      ctx.bezierCurveTo(
        -this.size * 1.5, -this.size * 2 * wingFlap,
        -this.size * 3, -this.size * 1.5 * wingFlap,
        -this.size * 4, -this.size * 0.5 * wingFlap
      );
      
      // Draw primary feathers - more detailed
      for (let i = 1; i <= 7; i++) {
        const featherX = -this.size * (0.5 + i * 0.5);
        const featherY = -this.size * wingFlap * (1.5 - i * 0.15);
        const featherLength = this.size * 0.8;
        
        ctx.lineTo(featherX, featherY);
        ctx.lineTo(featherX - featherLength * 0.15, featherY + featherLength * 0.25);
      }
      
      // Secondary feathers
      for (let i = 1; i <= 3; i++) {
        const featherX = -this.size * (1.5 + i * 0.4);
        const featherY = -this.size * wingFlap * (0.6 - i * 0.15);
        
        ctx.lineTo(featherX, featherY);
        ctx.lineTo(featherX - this.size * 0.1, featherY + this.size * 0.1);
      }
      
      ctx.lineTo(-this.size * 4, 0);
    } else {
      // Wing down - layered feather effect
      ctx.bezierCurveTo(
        -this.size * 1.5, this.size * 0.5 * -wingFlap,
        -this.size * 3, this.size * -wingFlap,
        -this.size * 4, this.size * 0.5 * -wingFlap
      );
      
      // Subtle feather details even when wing is down
      for (let i = 1; i <= 3; i++) {
        const featherX = -this.size * (1.0 + i * 0.8);
        ctx.lineTo(featherX, this.size * 0.1);
        ctx.lineTo(featherX - this.size * 0.2, this.size * 0.05);
      }
    }
    
    ctx.lineTo(-this.size * 0.2, 0);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    
    // Tail - fan shaped with more detailed feather structure
    ctx.fillStyle = this.color;
    ctx.beginPath();
    ctx.moveTo(-this.size * 1.5, 0);
    
    // More detailed wedge-shaped tail (characteristic of corvids)
    ctx.lineTo(-this.size * 3.0, -this.size * 0.5);
    ctx.lineTo(-this.size * 3.2, -this.size * 0.3);
    ctx.lineTo(-this.size * 3.3, -this.size * 0.1);
    ctx.lineTo(-this.size * 3.4, 0);
    ctx.lineTo(-this.size * 3.3, this.size * 0.1);
    ctx.lineTo(-this.size * 3.2, this.size * 0.3);
    ctx.lineTo(-this.size * 3.0, this.size * 0.5);
    
    // Individual tail feather details
    for (let i = 0; i < 4; i++) {
      const x = -this.size * (3.0 - i * 0.4);
      ctx.lineTo(x, this.size * 0.3);
      ctx.lineTo(x + this.size * 0.2, this.size * 0.2);
    }
    
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    
    // Legs (only visible when wings are up)
    if (wingFlap > 0.1) {
      ctx.strokeStyle = 'rgba(50, 50, 50, 0.9)';
      ctx.lineWidth = this.size / 12;
      
      // Left leg
      ctx.beginPath();
      ctx.moveTo(-this.size * 0.3, this.size * 0.7);
      ctx.lineTo(-this.size * 0.4, this.size * 1.2);
      ctx.stroke();
      
      // Left foot with toes
      ctx.beginPath();
      ctx.moveTo(-this.size * 0.4, this.size * 1.2);
      ctx.lineTo(-this.size * 0.5, this.size * 1.3);
      ctx.stroke();
      
      ctx.beginPath();
      ctx.moveTo(-this.size * 0.4, this.size * 1.2);
      ctx.lineTo(-this.size * 0.3, this.size * 1.3);
      ctx.stroke();
      
      // Right leg
      ctx.beginPath();
      ctx.moveTo(this.size * 0.1, this.size * 0.7);
      ctx.lineTo(0, this.size * 1.2);
      ctx.stroke();
      
      // Right foot with toes
      ctx.beginPath();
      ctx.moveTo(0, this.size * 1.2);
      ctx.lineTo(-this.size * 0.1, this.size * 1.3);
      ctx.stroke();
      
      ctx.beginPath();
      ctx.moveTo(0, this.size * 1.2);
      ctx.lineTo(this.size * 0.1, this.size * 1.3);
      ctx.stroke();
    }
  }
  
  // Helper method to draw a hummingbird
  drawHummingbird(ctx: CanvasRenderingContext2D, wingFlap: number) {
    // Very small body - more streamlined shape
    ctx.fillStyle = this.color;
    ctx.beginPath();
    ctx.ellipse(0, 0, this.size * 1.2, this.size * 0.5, Math.PI * 0.1, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    
    // Head - slightly more oval
    ctx.beginPath();
    ctx.ellipse(this.size * 0.9, -this.size * 0.1, this.size * 0.45, this.size * 0.4, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    
    // Eye
    ctx.fillStyle = 'rgba(0, 0, 0, 0.9)';
    ctx.beginPath();
    ctx.arc(this.size * 1.1, -this.size * 0.2, this.size * 0.1, 0, Math.PI * 2);
    ctx.fill();
    
    // Eye highlight
    ctx.fillStyle = 'rgba(255, 255, 255, 0.7)';
    ctx.beginPath();
    ctx.arc(this.size * 1.12, -this.size * 0.22, this.size * 0.04, 0, Math.PI * 2);
    ctx.fill();
    
    // Long thin beak - more detailed with slight curve
    ctx.strokeStyle = 'rgba(0, 0, 0, 0.8)';
    ctx.lineWidth = this.size / 12;
    ctx.beginPath();
    ctx.moveTo(this.size * 1.3, -this.size * 0.1);
    
    // Curved beak path
    ctx.bezierCurveTo(
      this.size * 1.7, -this.size * 0.15,
      this.size * 2.1, -this.size * 0.1,
      this.size * 2.5, -this.size * 0.05
    );
    ctx.stroke();
    
    // Restore outline style for the rest of the bird
    ctx.strokeStyle = this.outlineColor;
    ctx.lineWidth = this.size / 15;
    
    // Iridescent throat patch - more complex gradient
    const gradient = ctx.createRadialGradient(
      this.size * 0.7, this.size * 0.1, 0,
      this.size * 0.7, this.size * 0.1, this.size * 0.5
    );
    gradient.addColorStop(0, 'rgba(255, 0, 100, 0.9)');
    gradient.addColorStop(0.3, 'rgba(200, 0, 255, 0.8)');
    gradient.addColorStop(0.6, 'rgba(100, 0, 255, 0.7)');
    gradient.addColorStop(0.9, 'rgba(50, 0, 200, 0.7)');
    
    ctx.fillStyle = gradient;
    ctx.beginPath();
    ctx.ellipse(this.size * 0.7, this.size * 0.1, this.size * 0.4, this.size * 0.3, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    
    // Iridescent head feathers
    const headGradient = ctx.createRadialGradient(
      this.size * 0.9, -this.size * 0.2, 0,
      this.size * 0.9, -this.size * 0.2, this.size * 0.3
    );
    headGradient.addColorStop(0, 'rgba(0, 200, 100, 0.9)');
    headGradient.addColorStop(0.5, 'rgba(0, 150, 200, 0.8)');
    headGradient.addColorStop(1, 'rgba(0, 100, 150, 0.7)');
    
    ctx.fillStyle = headGradient;
    ctx.beginPath();
    ctx.ellipse(this.size * 0.9, -this.size * 0.2, this.size * 0.25, this.size * 0.2, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    
    // Fast fluttering wings (blur effect with more detail)
    // Create a semi-transparent layered effect for wings
    
    // Left wing blur - multiple layers for more detailed effect
    for (let i = 0; i < 3; i++) {
      const opacity = 0.3 - i * 0.07;
      ctx.fillStyle = `rgba(255, 255, 255, ${opacity})`;
      
      ctx.beginPath();
      ctx.ellipse(
        -this.size * 0.2, 
        0, 
        this.size * (1.5 - i * 0.2), 
        this.size * (0.8 - i * 0.1) * (1 + Math.abs(wingFlap)), 
        Math.PI / 4 * (1 - wingFlap * (1 - i * 0.2)), 
        0, 
        Math.PI * 2
      );
      ctx.fill();
    }
    
    // Right wing blur - multiple layers
    for (let i = 0; i < 3; i++) {
      const opacity = 0.3 - i * 0.07;
      ctx.fillStyle = `rgba(255, 255, 255, ${opacity})`;
      
      ctx.beginPath();
      ctx.ellipse(
        this.size * 0.2, 
        0, 
        this.size * (1.5 - i * 0.2), 
        this.size * (0.8 - i * 0.1) * (1 + Math.abs(wingFlap)), 
        -Math.PI / 4 * (1 - wingFlap * (1 - i * 0.2)), 
        0, 
        Math.PI * 2
      );
      ctx.fill();
    }
    
    // Wing edge highlights - subtle detail
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.4)';
    ctx.lineWidth = this.size / 20;
    
    // Left wing edge
    ctx.beginPath();
    ctx.ellipse(
      -this.size * 0.2, 
      0, 
      this.size * 1.5, 
      this.size * 0.8 * (1 + Math.abs(wingFlap)), 
      Math.PI / 4 * (1 - wingFlap), 
      Math.PI * 0.3, 
      Math.PI * 0.8
    );
    ctx.stroke();
    
    // Right wing edge
    ctx.beginPath();
    ctx.ellipse(
      this.size * 0.2, 
      0, 
      this.size * 1.5, 
      this.size * 0.8 * (1 + Math.abs(wingFlap)), 
      -Math.PI / 4 * (1 - wingFlap), 
      Math.PI * 0.2, 
      Math.PI * 0.7
    );
    ctx.stroke();
    
    // Restore outline style for the rest of the bird
    ctx.strokeStyle = this.outlineColor;
    ctx.lineWidth = this.size / 15;
    
    // Tail - more detailed fan shape
    ctx.fillStyle = this.color;
    ctx.beginPath();
    ctx.moveTo(-this.size * 1.2, 0);
    
    // Fan-shaped tail with individual feathers
    for (let i = 0; i < 5; i++) {
      const angle = (i - 2) * 0.2;
      const length = this.size * (1.3 + Math.cos(angle) * 0.2);
      
      ctx.lineTo(
        -this.size * 1.2 - length * Math.cos(angle),
        length * Math.sin(angle)
      );
      
      // Small gap between feathers
      if (i < 4) {
        const nextAngle = (i - 1.5) * 0.2;
        const nextLength = this.size * (1.2 + Math.cos(nextAngle) * 0.2);
        
        ctx.lineTo(
          -this.size * 1.2 - nextLength * Math.cos(nextAngle),
          nextLength * Math.sin(nextAngle)
        );
      }
    }
    
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    
    // Tail iridescence
    const tailGradient = ctx.createLinearGradient(
      -this.size * 1.2, 0,
      -this.size * 2.5, 0
    );
    tailGradient.addColorStop(0, 'rgba(50, 50, 50, 0)');
    tailGradient.addColorStop(0.5, 'rgba(0, 100, 200, 0.3)');
    tailGradient.addColorStop(1, 'rgba(0, 50, 100, 0.1)');
    
    ctx.fillStyle = tailGradient;
    ctx.beginPath();
    ctx.moveTo(-this.size * 1.2, -this.size * 0.3);
    ctx.lineTo(-this.size * 2.5, -this.size * 0.4);
    ctx.lineTo(-this.size * 2.5, this.size * 0.4);
    ctx.lineTo(-this.size * 1.2, this.size * 0.3);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
  }
  
  // Helper method to draw a songbird
  drawSongbird(ctx: CanvasRenderingContext2D, wingFlap: number) {
    // Rounded body - more detailed shape
    ctx.fillStyle = this.color;
    ctx.beginPath();
    ctx.ellipse(0, 0, this.size * 1.2, this.size * 0.9, Math.PI * 0.05, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    
    // Neck - add neck definition
    ctx.beginPath();
    ctx.moveTo(this.size * 0.6, -this.size * 0.2);
    ctx.quadraticCurveTo(
      this.size * 0.7, -this.size * 0.4,
      this.size * 0.9, -this.size * 0.5
    );
    ctx.fill();
    
    // Head - more detailed oval shape
    ctx.beginPath();
    ctx.ellipse(this.size * 0.9, -this.size * 0.5, this.size * 0.6, this.size * 0.5, Math.PI * 0.05, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    
    // Eye
    ctx.fillStyle = 'rgba(0, 0, 0, 0.9)';
    ctx.beginPath();
    ctx.arc(this.size * 1.1, -this.size * 0.6, this.size * 0.15, 0, Math.PI * 2);
    ctx.fill();
    
    // Eye highlight
    ctx.fillStyle = 'rgba(255, 255, 255, 0.7)';
    ctx.beginPath();
    ctx.arc(this.size * 1.13, -this.size * 0.62, this.size * 0.06, 0, Math.PI * 2);
    ctx.fill();
    
    // Small beak - more detailed shape
    ctx.fillStyle = this.accentColor;
    ctx.beginPath();
    ctx.moveTo(this.size * 1.5, -this.size * 0.6);
    ctx.lineTo(this.size * 1.9, -this.size * 0.5);
    ctx.lineTo(this.size * 1.8, -this.size * 0.45);
    ctx.lineTo(this.size * 1.5, -this.size * 0.4);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    
    // Breast with different color - more defined shape
    ctx.fillStyle = this.accentColor;
    ctx.beginPath();
    ctx.ellipse(this.size * 0.4, this.size * 0.2, this.size * 0.8, this.size * 0.7, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    
    // Breast pattern - subtle texture
    ctx.fillStyle = this.color;
    for (let i = 0; i < 5; i++) {
      const x = this.size * (0.2 + i * 0.15);
      const y = this.size * (0.1 + i * 0.1);
      const radius = this.size * 0.1;
      
      ctx.beginPath();
      ctx.arc(x, y, radius, 0, Math.PI * 2);
      ctx.fill();
    }
    
    // Wings with more detailed feathers
    ctx.fillStyle = this.color;
    
    // Wing
    ctx.beginPath();
    ctx.moveTo(0, -this.size * 0.2);
    
    if (wingFlap > 0) {
      // Wing up - with feather details
      ctx.bezierCurveTo(
        -this.size * 0.5, -this.size * 1.5 * wingFlap,
        -this.size * 1.5, -this.size * 2 * wingFlap,
        -this.size * 2.5, -this.size * wingFlap
      );
      
      // Primary feathers
      for (let i = 1; i <= 5; i++) {
        const featherX = -this.size * (1.0 + i * 0.3);
        const featherY = -this.size * wingFlap * (0.8 - i * 0.1);
        
        ctx.lineTo(featherX, featherY);
        ctx.lineTo(featherX - this.size * 0.1, featherY + this.size * 0.15);
      }
      
      ctx.lineTo(-this.size * 2, this.size * 0.2);
    } else {
      // Wing down - with subtle feather details
      ctx.bezierCurveTo(
        -this.size * 0.5, this.size * 0.5 * -wingFlap,
        -this.size * 1.5, this.size * -wingFlap,
        -this.size * 2.5, this.size * 0.5 * -wingFlap
      );
      
      // Subtle feather details even when wing is down
      for (let i = 1; i <= 3; i++) {
        const featherX = -this.size * (1.0 + i * 0.5);
        ctx.lineTo(featherX, this.size * 0.1);
        ctx.lineTo(featherX - this.size * 0.1, this.size * 0.05);
      }
    }
    
    ctx.lineTo(0, this.size * 0.2);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    
    // Wing accent - different colored wingtips
    if (wingFlap > 0) {
      ctx.fillStyle = 'rgba(80, 80, 80, 0.6)';
      ctx.beginPath();
      ctx.moveTo(-this.size * 2.0, -this.size * 0.4 * wingFlap);
      ctx.lineTo(-this.size * 2.5, -this.size * 0.3 * wingFlap);
      ctx.lineTo(-this.size * 2.3, -this.size * 0.1 * wingFlap);
      ctx.lineTo(-this.size * 1.8, -this.size * 0.2 * wingFlap);
      ctx.closePath();
      ctx.fill();
    }
    
    // Tail - more detailed fan shape
    ctx.fillStyle = this.color;
    ctx.beginPath();
    ctx.moveTo(-this.size * 1.2, this.size * 0.1);
    
    // Fan-shaped tail with individual feathers
    for (let i = 0; i < 5; i++) {
      const angle = (i - 2) * 0.15;
      const length = this.size * (1.0 + Math.cos(angle) * 0.2);
      
      ctx.lineTo(
        -this.size * 1.2 - length * Math.cos(angle),
        this.size * 0.1 + length * Math.sin(angle)
      );
      
      // Small gap between feathers
      if (i < 4) {
        const nextAngle = (i - 1.5) * 0.15;
        const nextLength = this.size * (0.9 + Math.cos(nextAngle) * 0.2);
        
        ctx.lineTo(
          -this.size * 1.2 - nextLength * Math.cos(nextAngle),
          this.size * 0.1 + nextLength * Math.sin(nextAngle)
        );
      }
    }
    
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    
    // Legs with more detail
    if (wingFlap > 0.1) {
      ctx.strokeStyle = 'rgba(100, 100, 100, 0.9)';
      ctx.lineWidth = this.size / 12;
      
      // Left leg
      ctx.beginPath();
      ctx.moveTo(-this.size * 0.3, this.size * 0.8);
      ctx.lineTo(-this.size * 0.4, this.size * 1.1);
      ctx.lineTo(-this.size * 0.4, this.size * 1.3);
      ctx.stroke();
      
      // Left foot with toes
      ctx.beginPath();
      ctx.moveTo(-this.size * 0.4, this.size * 1.3);
      ctx.lineTo(-this.size * 0.5, this.size * 1.4);
      ctx.stroke();
      
      ctx.beginPath();
      ctx.moveTo(-this.size * 0.4, this.size * 1.3);
      ctx.lineTo(-this.size * 0.3, this.size * 1.4);
      ctx.stroke();
      
      // Right leg
      ctx.beginPath();
      ctx.moveTo(this.size * 0.1, this.size * 0.7);
      ctx.lineTo(0, this.size * 1.2);
      ctx.stroke();
      
      // Right foot with toes
      ctx.beginPath();
      ctx.moveTo(0, this.size * 1.2);
      ctx.lineTo(-this.size * 0.1, this.size * 1.3);
      ctx.stroke();
      
      ctx.beginPath();
      ctx.moveTo(0, this.size * 1.2);
      ctx.lineTo(this.size * 0.1, this.size * 1.3);
      ctx.stroke();
    }
  }
  
  // Helper method to draw a hawk/eagle
  drawHawk(ctx: CanvasRenderingContext2D, wingFlap: number) {
    // Body - more muscular shape
    ctx.fillStyle = this.color;
    ctx.beginPath();
    ctx.ellipse(0, 0, this.size * 1.8, this.size * 0.9, Math.PI * 0.05, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    
    // Neck - add strong neck definition
    ctx.beginPath();
    ctx.moveTo(this.size * 0.8, -this.size * 0.1);
    ctx.quadraticCurveTo(
      this.size * 1.1, -this.size * 0.2,
      this.size * 1.4, -this.size * 0.3
    );
    ctx.fill();
    
    // Head - more defined shape
    ctx.beginPath();
    ctx.ellipse(this.size * 1.4, -this.size * 0.35, this.size * 0.7, this.size * 0.6, Math.PI * 0.05, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    
    // Eye - fierce look with more detail
    ctx.fillStyle = 'rgba(255, 220, 0, 0.9)';
    ctx.beginPath();
    ctx.arc(this.size * 1.6, -this.size * 0.4, this.size * 0.2, 0, Math.PI * 2);
    ctx.fill();
    
    // Pupil - narrow predator pupil
    ctx.fillStyle = 'rgba(0, 0, 0, 0.9)';
    ctx.beginPath();
    ctx.ellipse(this.size * 1.6, -this.size * 0.4, this.size * 0.05, this.size * 0.1, Math.PI * 0.5, 0, Math.PI * 2);
    ctx.fill();
    
    // Eye highlight
    ctx.fillStyle = 'rgba(255, 255, 255, 0.7)';
    ctx.beginPath();
    ctx.arc(this.size * 1.63, -this.size * 0.43, this.size * 0.07, 0, Math.PI * 2);
    ctx.fill();
    
    // Brow ridge - characteristic raptor feature
    ctx.fillStyle = this.color;
    ctx.beginPath();
    ctx.moveTo(this.size * 1.3, -this.size * 0.7);
    ctx.quadraticCurveTo(
      this.size * 1.5, -this.size * 0.8,
      this.size * 1.7, -this.size * 0.6
    );
    ctx.quadraticCurveTo(
      this.size * 1.6, -this.size * 0.5,
      this.size * 1.3, -this.size * 0.7
    );
    ctx.fill();
    ctx.stroke();
    
    // Hooked beak - more detailed and sharper
    ctx.fillStyle = this.accentColor;
    ctx.beginPath();
    ctx.moveTo(this.size * 2.0, -this.size * 0.5);
    ctx.quadraticCurveTo(
      this.size * 2.5, -this.size * 0.3,
      this.size * 2.3, this.size * 0.1
    );
    ctx.lineTo(this.size * 2.0, 0);
    ctx.lineTo(this.size * 1.9, -this.size * 0.1);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    
    // Cere (fleshy area above beak)
    ctx.fillStyle = 'rgba(200, 200, 100, 0.9)';
    ctx.beginPath();
    ctx.moveTo(this.size * 1.8, -this.size * 0.5);
    ctx.lineTo(this.size * 2.0, -this.size * 0.5);
    ctx.lineTo(this.size * 1.9, -this.size * 0.4);
    ctx.lineTo(this.size * 1.8, -this.size * 0.4);
    ctx.closePath();
    ctx.fill();
    
    // Wings with detailed feathers
    ctx.fillStyle = this.color;
    
    // Main wing
    ctx.beginPath();
    ctx.moveTo(-this.size * 0.2, 0);
    
    if (wingFlap > 0) {
      // Wing up - show spread primary and secondary feathers
      ctx.bezierCurveTo(
        -this.size * 2, -this.size * 2 * wingFlap,
        -this.size * 4, -this.size * 1.5 * wingFlap,
        -this.size * 5, -this.size * 0.5 * wingFlap
      );
      
      // Draw primary feathers - more detailed with gaps
      for (let i = 1; i <= 8; i++) {
        const featherX = -this.size * (1 + i * 0.5);
        const featherY = -this.size * wingFlap * (1.2 - i * 0.1);
        const featherLength = this.size * 0.9;
        
        ctx.lineTo(featherX, featherY);
        
        // Create slight gaps between feathers
        if (i < 8) {
          ctx.lineTo(featherX - featherLength * 0.1, featherY + featherLength * 0.15);
          ctx.lineTo(featherX - featherLength * 0.15, featherY + featherLength * 0.1);
        }
      }
      
      // Secondary feathers
      for (let i = 1; i <= 4; i++) {
        const featherX = -this.size * (2.5 + i * 0.4);
        const featherY = -this.size * wingFlap * (0.5 - i * 0.1);
        
        ctx.lineTo(featherX, featherY);
        ctx.lineTo(featherX - this.size * 0.1, featherY + this.size * 0.1);
      }
      
      ctx.lineTo(-this.size * 5, 0);
    } else {
      // Wing down - more streamlined with subtle feather details
      ctx.bezierCurveTo(
        -this.size * 2, this.size * 0.5 * -wingFlap,
        -this.size * 4, this.size * -wingFlap,
        -this.size * 5, this.size * 0.5 * -wingFlap
      );
      
      // Subtle feather details even when wing is down
      for (let i = 1; i <= 4; i++) {
        const featherX = -this.size * (1.0 + i * 1.0);
        ctx.lineTo(featherX, this.size * 0.1);
        ctx.lineTo(featherX - this.size * 0.2, this.size * 0.05);
      }
    }
    
    ctx.lineTo(-this.size * 0.2, 0);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    
    // Wing accent - darker wingtips
    if (wingFlap > 0) {
      ctx.fillStyle = this.accentColor;
      ctx.beginPath();
      ctx.moveTo(-this.size * 4.0, -this.size * 0.5 * wingFlap);
      ctx.lineTo(-this.size * 5.0, -this.size * 0.3 * wingFlap);
      ctx.lineTo(-this.size * 4.8, -this.size * 0.1 * wingFlap);
      ctx.lineTo(-this.size * 3.8, -this.size * 0.3 * wingFlap);
      ctx.closePath();
      ctx.fill();
    }
    
    // Tail - fan shaped with more detailed feather structure
    ctx.fillStyle = this.color;
    ctx.beginPath();
    ctx.moveTo(-this.size * 1.8, 0);
    
    // More detailed wedge-shaped tail
    ctx.lineTo(-this.size * 3.5, -this.size * 0.8);
    ctx.lineTo(-this.size * 3.8, -this.size * 0.4);
    ctx.lineTo(-this.size * 4.0, 0);
    ctx.lineTo(-this.size * 3.8, this.size * 0.4);
    ctx.lineTo(-this.size * 3.5, this.size * 0.8);
    
    // Individual tail feather details
    for (let i = 0; i < 5; i++) {
      const x = -this.size * (3.5 - i * 0.4);
      ctx.lineTo(x, this.size * 0.4);
      ctx.lineTo(x + this.size * 0.2, this.size * 0.3);
    }
    
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    
    // Tail pattern - distinctive raptor banding
    ctx.fillStyle = this.accentColor;
    ctx.beginPath();
    ctx.moveTo(-this.size * 2.8, -this.size * 0.3);
    ctx.lineTo(-this.size * 3.5, -this.size * 0.4);
    ctx.lineTo(-this.size * 3.5, this.size * 0.4);
    ctx.lineTo(-this.size * 2.8, this.size * 0.3);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    
    // Talons (only visible when wings are up)
    if (wingFlap > 0.2) {
      ctx.fillStyle = this.accentColor;
      
      // Left talon - more detailed with individual claws
      ctx.beginPath();
      ctx.moveTo(-this.size * 0.5, this.size * 0.8);
      ctx.lineTo(-this.size * 0.7, this.size * 1.2);
      ctx.lineTo(-this.size * 0.5, this.size * 1.3);
      ctx.lineTo(-this.size * 0.3, this.size * 1.2);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      
      // Left talon claws
      ctx.strokeStyle = 'rgba(30, 30, 30, 0.9)';
      ctx.lineWidth = this.size / 15;
      
      for (let i = 0; i < 3; i++) {
        const offset = (i - 1) * 0.1;
        ctx.beginPath();
        ctx.moveTo(-this.size * (0.5 + offset), this.size * 1.3);
        ctx.lineTo(-this.size * (0.5 + offset), this.size * 1.45);
        ctx.stroke();
      }
      
      // Right talon - more detailed
      ctx.fillStyle = this.accentColor;
      ctx.beginPath();
      ctx.moveTo(this.size * 0.5, this.size * 0.8);
      ctx.lineTo(this.size * 0.3, this.size * 1.2);
      ctx.lineTo(this.size * 0.5, this.size * 1.3);
      ctx.lineTo(this.size * 0.7, this.size * 1.2);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      
      // Right talon claws
      for (let i = 0; i < 3; i++) {
        const offset = (i - 1) * 0.1;
        ctx.beginPath();
        ctx.moveTo(this.size * (0.5 + offset), this.size * 1.3);
        ctx.lineTo(this.size * (0.5 + offset), this.size * 1.45);
        ctx.stroke();
      }
    }
  }
  
  // Helper method to draw a Garuda - mythical bird with detailed features
  drawGaruda(ctx: CanvasRenderingContext2D, wingFlap: number) {
    // Add subtle glow effect for the mythical Garuda
    ctx.shadowColor = 'rgba(255, 215, 0, 0.4)';
    ctx.shadowBlur = this.size * 1.5;
    
    // Set up main outline and fill styles
    ctx.strokeStyle = this.outlineColor;
    ctx.lineWidth = this.size / 12;
    ctx.fillStyle = this.color;
    
    // Muscular body - larger and more majestic than other birds
    ctx.beginPath();
    ctx.ellipse(0, 0, this.size * 2.0, this.size * 1.1, Math.PI * 0.05, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    
    // Strong neck - thick and powerful
    ctx.beginPath();
    ctx.moveTo(this.size * 1.0, -this.size * 0.2);
    ctx.quadraticCurveTo(
      this.size * 1.3, -this.size * 0.6,
      this.size * 1.6, -this.size * 0.8
    );
    ctx.quadraticCurveTo(
      this.size * 1.7, -this.size * 0.9,
      this.size * 1.8, -this.size * 1.0
    );
    ctx.lineTo(this.size * 2.0, -this.size * 0.9);
    ctx.lineTo(this.size * 1.9, -this.size * 0.7);
    ctx.quadraticCurveTo(
      this.size * 1.8, -this.size * 0.5,
      this.size * 1.6, -this.size * 0.3
    );
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    
    // Human-like head - distinctive Garuda feature with more detail
    ctx.beginPath();
    ctx.ellipse(this.size * 1.8, -this.size * 1.2, this.size * 0.75, this.size * 0.85, Math.PI * 0.1, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    
    // Facial features - more human-like with enhanced details
    // Eyes - fierce and alert with more detail
    ctx.fillStyle = 'rgba(255, 255, 255, 0.95)';
    ctx.beginPath();
    ctx.ellipse(this.size * 2.0, -this.size * 1.3, this.size * 0.28, this.size * 0.22, Math.PI * 0.1, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    
    // Pupils - intense gaze with more detail
    ctx.fillStyle = 'rgba(0, 0, 0, 0.95)';
    ctx.beginPath();
    ctx.ellipse(this.size * 2.1, -this.size * 1.3, this.size * 0.14, this.size * 0.16, Math.PI * 0.1, 0, Math.PI * 2);
    ctx.fill();
    
    // Eye highlight - brighter
    ctx.fillStyle = 'rgba(255, 255, 255, 0.9)';
    ctx.beginPath();
    ctx.arc(this.size * 2.15, -this.size * 1.35, this.size * 0.06, 0, Math.PI * 2);
    ctx.fill();
    
    // Add eyebrows for more expressive face
    ctx.strokeStyle = 'rgba(139, 69, 19, 0.9)';
    ctx.lineWidth = this.size / 15;
    ctx.beginPath();
    ctx.moveTo(this.size * 1.7, -this.size * 1.5);
    ctx.quadraticCurveTo(
      this.size * 2.0, -this.size * 1.65,
      this.size * 2.3, -this.size * 1.5
    );
    ctx.stroke();
    
    // Restore outline style
    ctx.strokeStyle = this.outlineColor;
    ctx.lineWidth = this.size / 12;
    
    // Beak - eagle-like, hooked and powerful
    ctx.fillStyle = this.accentColor;
    ctx.beginPath();
    ctx.moveTo(this.size * 2.3, -this.size * 1.2);
    ctx.quadraticCurveTo(
      this.size * 2.8, -this.size * 1.1,
      this.size * 2.7, -this.size * 0.9
    );
    ctx.lineTo(this.size * 2.3, -this.size * 0.8);
    ctx.quadraticCurveTo(
      this.size * 2.2, -this.size * 0.9,
      this.size * 2.3, -this.size * 1.2
    );
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    
    // Crown/crest - enhanced ornate feature with more detail and shimmer effect
    // Create gradient for crown
    const crownGradient = ctx.createLinearGradient(
      this.size * 1.4, -this.size * 2.0,
      this.size * 2.4, -this.size * 2.0
    );
    crownGradient.addColorStop(0, this.accentColor);
    crownGradient.addColorStop(0.5, 'rgba(255, 240, 150, 0.95)');
    crownGradient.addColorStop(1, this.accentColor);
    
    ctx.fillStyle = crownGradient;
    ctx.beginPath();
    ctx.moveTo(this.size * 1.4, -this.size * 1.8);
    
    // Create more ornate crown with multiple peaks and gems
    for (let i = 0; i < 5; i++) {
      const peakX = this.size * (1.4 + i * 0.2);
      const peakHeight = this.size * (0.35 + Math.sin(i * 0.8) * 0.25);
      
      ctx.lineTo(peakX, -this.size * 1.8 - peakHeight);
      ctx.lineTo(peakX + this.size * 0.1, -this.size * 1.8 - peakHeight * 0.7);
    }
    
    ctx.lineTo(this.size * 2.4, -this.size * 1.8);
    ctx.lineTo(this.size * 2.2, -this.size * 1.6);
    ctx.quadraticCurveTo(
      this.size * 1.8, -this.size * 1.7,
      this.size * 1.4, -this.size * 1.6
    );
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    
    // Add decorative gems to crown
    for (let i = 0; i < 5; i++) {
      const gemX = this.size * (1.5 + i * 0.2);
      const gemY = -this.size * (1.9 + Math.sin(i * 0.8) * 0.2);
      const gemRadius = this.size * 0.06;
      
      // Gem base
      ctx.fillStyle = i % 2 === 0 ? 'rgba(220, 20, 60, 0.9)' : 'rgba(0, 191, 255, 0.9)';
      ctx.beginPath();
      ctx.arc(gemX, gemY, gemRadius, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      
      // Gem highlight
      ctx.fillStyle = 'rgba(255, 255, 255, 0.8)';
      ctx.beginPath();
      ctx.arc(gemX - gemRadius * 0.3, gemY - gemRadius * 0.3, gemRadius * 0.4, 0, Math.PI * 2);
      ctx.fill();
    }
    
    // Majestic wings - enhanced with more detail and shimmer
    // Create wing gradient for more majestic appearance
    const wingGradient = ctx.createLinearGradient(
      -this.size * 3.0, -this.size * 2.0,
      -this.size * 3.0, this.size * 0.5
    );
    wingGradient.addColorStop(0, 'rgba(255, 240, 150, 0.95)');
    wingGradient.addColorStop(0.4, this.color);
    wingGradient.addColorStop(0.7, this.color);
    wingGradient.addColorStop(1, 'rgba(255, 240, 150, 0.85)');
    
    // Main wing structure
    ctx.fillStyle = wingGradient;
    ctx.beginPath();
    ctx.moveTo(-this.size * 0.5, -this.size * 0.3);
    
    if (wingFlap > 0) {
      // Wing up position - majestically spread with enhanced curve
      ctx.bezierCurveTo(
        -this.size * 2.5, -this.size * 3.2 * wingFlap,
        -this.size * 5, -this.size * 2.7 * wingFlap,
        -this.size * 6.8, -this.size * 1.0 * wingFlap
      );
      
      // Primary feathers - detailed and layered with more definition
      for (let i = 1; i <= 9; i++) {
        const featherX = -this.size * (2.0 + i * 0.5);
        const featherY = -this.size * wingFlap * (2.0 - i * 0.15);
        const featherLength = this.size * 1.0;
        
        ctx.lineTo(featherX, featherY);
        
        // Create more detailed feather shapes
        if (i < 9) {
          ctx.lineTo(featherX - featherLength * 0.12, featherY + featherLength * 0.22);
          ctx.lineTo(featherX - featherLength * 0.18, featherY + featherLength * 0.16);
        }
      }
      
      // Secondary feathers - more decorative and defined
      for (let i = 1; i <= 5; i++) {
        const featherX = -this.size * (3.0 + i * 0.6);
        const featherY = -this.size * wingFlap * (0.5 - i * 0.1);
        
        ctx.lineTo(featherX, featherY);
        ctx.lineTo(featherX - this.size * 0.25, featherY + this.size * 0.18);
      }
      
      ctx.lineTo(-this.size * 6.0, -this.size * 0.2);
      ctx.lineTo(-this.size * 5.5, this.size * 0.2);
      ctx.lineTo(-this.size * 4.0, this.size * 0.1);
      ctx.lineTo(-this.size * 2.0, this.size * 0.3);
      ctx.lineTo(-this.size * 0.5, this.size * 0.2);
    } else {
      // Wing down position - still majestic but more compact
      ctx.bezierCurveTo(
        -this.size * 2.5, this.size * 0.8 * -wingFlap,
        -this.size * 5, this.size * 0.5 * -wingFlap,
        -this.size * 6.5, this.size * 0.3 * -wingFlap
      );
      
      // Subtle feather details even when wing is down
      for (let i = 1; i <= 6; i++) {
        const featherX = -this.size * (1.5 + i * 0.8);
        ctx.lineTo(featherX, this.size * 0.15);
        ctx.lineTo(featherX - this.size * 0.3, this.size * 0.1);
      }
      
      ctx.lineTo(-this.size * 0.5, this.size * 0.2);
    }
    
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    
    // Wing decorative patterns - enhanced with more intricate designs
    if (wingFlap > 0) {
      // Gold and red patterns on wings
      ctx.fillStyle = this.accentColor;
      
      // Main decorative pattern - more ornate
      ctx.beginPath();
      ctx.moveTo(-this.size * 2.0, -this.size * 1.8 * wingFlap);
      ctx.bezierCurveTo(
        -this.size * 3.0, -this.size * 1.6 * wingFlap,
        -this.size * 4.0, -this.size * 1.2 * wingFlap,
        -this.size * 5.0, -this.size * 0.7 * wingFlap
      );
      ctx.bezierCurveTo(
        -this.size * 4.5, -this.size * 0.9 * wingFlap,
        -this.size * 3.5, -this.size * 1.3 * wingFlap,
        -this.size * 2.5, -this.size * 1.5 * wingFlap
      );
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      
      // Additional decorative wing patterns - traditional Indonesian batik-inspired
      for (let i = 0; i < 3; i++) {
        const offsetX = i * this.size * 1.2;
        const offsetY = i * this.size * 0.3 * wingFlap;
        const scale = 1.0 - i * 0.2;
        
        // Circular patterns
        ctx.beginPath();
        ctx.ellipse(
          -this.size * (3.5 + offsetX * 0.1), 
          -this.size * (1.0 + offsetY) * wingFlap, 
          this.size * 0.5 * scale, 
          this.size * 0.3 * scale, 
          Math.PI * 0.2, 
          0, 
          Math.PI * 2
        );
        ctx.fill();
        ctx.stroke();
        
        // Add small decorative dots around the patterns
        if (i === 0) {
          for (let j = 0; j < 8; j++) {
            const angle = j * Math.PI / 4;
            const dotX = -this.size * (3.5 + offsetX * 0.1) + Math.cos(angle) * this.size * 0.7 * scale;
            const dotY = -this.size * (1.0 + offsetY) * wingFlap + Math.sin(angle) * this.size * 0.5 * scale;
            
            ctx.fillStyle = j % 2 === 0 ? 'rgba(255, 240, 150, 0.9)' : this.accentColor;
            ctx.beginPath();
            ctx.arc(dotX, dotY, this.size * 0.08, 0, Math.PI * 2);
            ctx.fill();
          }
        }
      }
    }
    
    // Second wing (partially visible behind body)
    ctx.fillStyle = wingGradient;
    ctx.beginPath();
    ctx.moveTo(this.size * 0.5, -this.size * 0.3);
    
    if (wingFlap > 0) {
      // Wing up position - more elegant
      ctx.bezierCurveTo(
        this.size * 1.5, -this.size * 2.0 * wingFlap,
        this.size * 2.5, -this.size * 1.8 * wingFlap,
        this.size * 3.0, -this.size * 1.0 * wingFlap
      );
      ctx.bezierCurveTo(
        this.size * 2.5, -this.size * 0.5 * wingFlap,
        this.size * 1.5, -this.size * 0.3 * wingFlap,
        this.size * 0.5, this.size * 0.2
      );
    } else {
      // Wing down position
      ctx.bezierCurveTo(
        this.size * 1.5, this.size * 0.5 * -wingFlap,
        this.size * 2.5, this.size * 0.3 * -wingFlap,
        this.size * 3.0, this.size * 0.2 * -wingFlap
      );
      ctx.bezierCurveTo(
        this.size * 2.5, this.size * 0.1,
        this.size * 1.5, this.size * 0.2,
        this.size * 0.5, this.size * 0.2
      );
    }
    
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    
    // Ornate tail - long and decorative with enhanced features
    // Create tail gradient for more majestic appearance
    const tailGradient = ctx.createLinearGradient(
      -this.size * 2.0, this.size * 0.2,
      -this.size * 5.0, this.size * 0.2
    );
    tailGradient.addColorStop(0, this.color);
    tailGradient.addColorStop(0.7, this.color);
    tailGradient.addColorStop(1, 'rgba(255, 240, 150, 0.9)');
    
    ctx.fillStyle = tailGradient;
    ctx.beginPath();
    ctx.moveTo(-this.size * 2.0, this.size * 0.2);
    
    // Main tail structure - longer and more majestic
    ctx.lineTo(-this.size * 5.2, -this.size * 0.3);
    ctx.lineTo(-this.size * 5.7, 0);
    ctx.lineTo(-this.size * 5.2, this.size * 0.3);
    
    // Tail feathers with detailed structure - more ornate
    for (let i = 0; i < 7; i++) {
      const angle = (i - 3) * 0.12;
      const length = this.size * (4.2 + Math.cos(angle) * 0.5);
      
      ctx.lineTo(
        -this.size * 2.0 - length * Math.cos(angle),
        this.size * 0.2 + length * Math.sin(angle)
      );
      
      // Create gaps between feathers for more detail
      if (i < 6) {
        const nextAngle = (i - 2.5) * 0.12;
        const nextLength = this.size * (4.0 + Math.cos(nextAngle) * 0.5);
        
        ctx.lineTo(
          -this.size * 2.0 - nextLength * Math.cos(nextAngle),
          this.size * 0.2 + nextLength * Math.sin(nextAngle)
        );
      }
    }
    
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    
    // Tail decorative patterns - more intricate
    ctx.fillStyle = this.accentColor;
    
    // Main tail pattern - enhanced design
    ctx.beginPath();
    ctx.moveTo(-this.size * 3.0, this.size * 0.1);
    ctx.lineTo(-this.size * 4.5, -this.size * 0.2);
    ctx.lineTo(-this.size * 4.8, 0);
    ctx.lineTo(-this.size * 4.5, this.size * 0.2);
    ctx.lineTo(-this.size * 3.0, this.size * 0.1);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    
    // Circular tail patterns with more detail
    for (let i = 0; i < 3; i++) {
      const offsetX = i * this.size * 0.8;
      
      // Main circle
      ctx.beginPath();
      ctx.arc(
        -this.size * (3.5 + offsetX), 
        this.size * 0.1, 
        this.size * 0.25, 
        0, 
        Math.PI * 2
      );
      ctx.fill();
      ctx.stroke();
      
      // Add decorative inner circle
      if (i === 0) {
        ctx.fillStyle = 'rgba(255, 240, 150, 0.9)';
        ctx.beginPath();
        ctx.arc(
          -this.size * (3.5 + offsetX), 
          this.size * 0.1, 
          this.size * 0.12, 
          0, 
          Math.PI * 2
        );
        ctx.fill();
      }
    }
    
    // Powerful legs and talons
    if (wingFlap > 0.1) {
      ctx.fillStyle = this.color;
      
      // Muscular legs with more definition
      // Left leg
      ctx.beginPath();
      ctx.moveTo(-this.size * 0.8, this.size * 0.9);
      ctx.quadraticCurveTo(
        -this.size * 1.0, this.size * 1.3,
        -this.size * 0.9, this.size * 1.7
      );
      ctx.quadraticCurveTo(
        -this.size * 0.8, this.size * 1.8,
        -this.size * 0.6, this.size * 1.7
      );
      ctx.quadraticCurveTo(
        -this.size * 0.5, this.size * 1.5,
        -this.size * 0.5, this.size * 1.2
      );
      ctx.quadraticCurveTo(
        -this.size * 0.6, this.size * 1.0,
        -this.size * 0.8, this.size * 0.9
      );
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      
      // Right leg
      ctx.beginPath();
      ctx.moveTo(this.size * 0.3, this.size * 0.9);
      ctx.quadraticCurveTo(
        this.size * 0.5, this.size * 1.3,
        this.size * 0.4, this.size * 1.7
      );
      ctx.quadraticCurveTo(
        this.size * 0.3, this.size * 1.8,
        0, this.size * 1.7
      );
      ctx.quadraticCurveTo(
        0, this.size * 1.5,
        this.size * 0.1, this.size * 1.2
      );
      ctx.quadraticCurveTo(
        this.size * 0.1, this.size * 1.0,
        this.size * 0.3, this.size * 0.9
      );
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      
      // Powerful talons with more detail
      ctx.fillStyle = this.accentColor;
      
      // Left talon - enhanced shape
      ctx.beginPath();
      ctx.moveTo(-this.size * 0.9, this.size * 1.7);
      ctx.lineTo(-this.size * 1.1, this.size * 2.0);
      ctx.lineTo(-this.size * 0.9, this.size * 2.1);
      ctx.lineTo(-this.size * 0.7, this.size * 2.0);
      ctx.lineTo(-this.size * 0.6, this.size * 1.7);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      
      // Left talon claws - sharp and curved with more definition
      ctx.strokeStyle = 'rgba(30, 30, 30, 0.95)';
      ctx.lineWidth = this.size / 12;
      
      for (let i = 0; i < 3; i++) {
        const offset = (i - 1) * 0.1;
        ctx.beginPath();
        ctx.moveTo(-this.size * (0.9 + offset), this.size * 2.1);
        
        // Curved claw shape - more pronounced and menacing
        ctx.quadraticCurveTo(
          -this.size * (0.9 + offset - 0.1), this.size * 2.25,
          -this.size * (0.9 + offset - 0.25), this.size * 2.35
        );
        ctx.stroke();
      }
      
      // Right talon - more detailed
      ctx.fillStyle = this.accentColor;
      ctx.beginPath();
      ctx.moveTo(this.size * 0.4, this.size * 1.7);
      ctx.lineTo(this.size * 0.6, this.size * 2.0);
      ctx.lineTo(this.size * 0.4, this.size * 2.1);
      ctx.lineTo(this.size * 0.2, this.size * 2.0);
      ctx.lineTo(this.size * 0.1, this.size * 1.7);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      
      // Right talon claws - more pronounced
      for (let i = 0; i < 3; i++) {
        const offset = (i - 1) * 0.1;
        ctx.beginPath();
        ctx.moveTo(this.size * (0.5 + offset), this.size * 2.1);
        
        // Curved claw shape - more pronounced and menacing
        ctx.quadraticCurveTo(
          this.size * (0.5 + offset + 0.1), this.size * 2.25,
          this.size * (0.5 + offset + 0.25), this.size * 2.35
        );
        ctx.stroke();
      }
    }
    
    // Clear shadow effect to prevent affecting other elements
    ctx.shadowColor = 'transparent';
    ctx.shadowBlur = 0;
  }
  
  draw(ctx: CanvasRenderingContext2D, time: number) {
    // Calculate wing flap
    const wingFlap = Math.sin(time * this.wingSpeed + this.wingOffset) * this.flapAmplitude;
    
    // Save context
    ctx.save();
    
    // Move to bird position
    ctx.translate(this.x, this.y);
    
    // Scale based on direction
    ctx.scale(this.direction, 1);
    
    // Set up outline properties for all bird types
    ctx.strokeStyle = this.outlineColor;
    ctx.lineWidth = this.size / 15;
    
    // Draw bird based on type
    switch(this.birdType) {
      case 0: // Seagull
        this.drawSeagull(ctx, wingFlap);
        break;
        
      case 1: // Crow/Raven
        this.drawCrow(ctx, wingFlap);
        break;
        
      case 2: // Hummingbird
        this.drawHummingbird(ctx, wingFlap);
        break;
        
      case 3: // Songbird
        this.drawSongbird(ctx, wingFlap);
        break;
        
      case 4: // Hawk/Eagle
        this.drawHawk(ctx, wingFlap);
        break;
        
      case 5: // Garuda - mythical bird
        this.drawGaruda(ctx, wingFlap);
        break;
        
      default:
        this.drawSeagull(ctx, wingFlap);
        break;
    }
    
    // Restore context
    ctx.restore();
  }
} 
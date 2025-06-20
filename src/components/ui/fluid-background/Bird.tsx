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
    const garudaChance = 0.1;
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
    
    // Make Garuda much larger and adjust its flying behavior to be more beast-like
    if (this.birdType === 5) {
      this.size *= 3.0; // 3.0x larger for an even more imposing beast-like presence
      this.wingSpeed *= 0.5; // Even slower, more powerful wing flaps
      this.flapAmplitude *= 1.6; // Larger wing movements for more intimidating appearance
      this.speed *= 0.6; // Slower, more menacing flight speed
      this.verticalAmplitude *= 1.5; // More pronounced vertical movement
      this.verticalSpeed *= 0.7; // Slower vertical oscillation for more intimidating presence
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
    // Add intense glow effect for the beast-like Garuda
    ctx.shadowColor = 'rgba(255, 60, 0, 0.6)';
    ctx.shadowBlur = this.size * 2.0;
    
    // Set up main outline and fill styles
    ctx.strokeStyle = this.outlineColor;
    ctx.lineWidth = this.size / 12;
    ctx.fillStyle = this.color;
    
    // Muscular, beast-like body with anatomical details
    // Create body gradient for more realistic musculature
    const bodyGradient = ctx.createRadialGradient(
      0, 0, 0,
      0, 0, this.size * 2.0
    );
    bodyGradient.addColorStop(0, this.color);
    bodyGradient.addColorStop(0.7, 'rgba(200, 150, 0, 0.95)');
    bodyGradient.addColorStop(1, 'rgba(150, 100, 0, 0.9)');
    
    ctx.fillStyle = bodyGradient;
    ctx.beginPath();
    ctx.ellipse(0, 0, this.size * 2.2, this.size * 1.3, Math.PI * 0.05, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    
    // Add muscle definition with darker lines
    ctx.strokeStyle = 'rgba(100, 50, 0, 0.5)';
    ctx.lineWidth = this.size / 30;
    
    // Chest muscles
    ctx.beginPath();
    ctx.moveTo(-this.size * 0.5, -this.size * 0.2);
    ctx.quadraticCurveTo(
      0, -this.size * 0.5,
      this.size * 0.5, -this.size * 0.2
    );
    ctx.stroke();
    
    // Shoulder muscles
    ctx.beginPath();
    ctx.arc(-this.size * 0.7, -this.size * 0.3, this.size * 0.4, Math.PI * 0.2, Math.PI * 0.8);
    ctx.stroke();
    
    ctx.beginPath();
    ctx.arc(this.size * 0.7, -this.size * 0.3, this.size * 0.4, Math.PI * 0.2, Math.PI * 0.8);
    ctx.stroke();
    
    // Restore outline style
    ctx.strokeStyle = this.outlineColor;
    ctx.lineWidth = this.size / 12;
    
    // Powerful, beast-like neck with scales and musculature
    // Create neck gradient
    const neckGradient = ctx.createLinearGradient(
      this.size * 1.0, -this.size * 0.5,
      this.size * 1.8, -this.size * 1.0
    );
    neckGradient.addColorStop(0, 'rgba(200, 150, 0, 0.95)');
    neckGradient.addColorStop(0.5, 'rgba(180, 130, 0, 0.95)');
    neckGradient.addColorStop(1, 'rgba(160, 100, 0, 0.95)');
    
    ctx.fillStyle = neckGradient;
    ctx.beginPath();
    ctx.moveTo(this.size * 1.0, -this.size * 0.2);
    ctx.quadraticCurveTo(
      this.size * 1.4, -this.size * 0.6,
      this.size * 1.7, -this.size * 0.9
    );
    ctx.quadraticCurveTo(
      this.size * 1.8, -this.size * 1.0,
      this.size * 1.9, -this.size * 1.1
    );
    ctx.lineTo(this.size * 2.1, -this.size * 1.0);
    ctx.lineTo(this.size * 2.0, -this.size * 0.8);
    ctx.quadraticCurveTo(
      this.size * 1.9, -this.size * 0.5,
      this.size * 1.6, -this.size * 0.3
    );
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    
    // Add neck scales for reptilian appearance
    ctx.strokeStyle = 'rgba(100, 50, 0, 0.5)';
    ctx.lineWidth = this.size / 40;
    
    for (let i = 0; i < 5; i++) {
      const scaleY = -this.size * (0.3 + i * 0.15);
      const scaleWidth = this.size * (0.8 - i * 0.1);
      const scaleX = this.size * (1.2 + i * 0.1);
      
      ctx.beginPath();
      ctx.moveTo(scaleX - scaleWidth/2, scaleY);
      ctx.quadraticCurveTo(
        scaleX, scaleY - this.size * 0.05,
        scaleX + scaleWidth/2, scaleY
      );
      ctx.stroke();
    }
    
    // Restore outline style
    ctx.strokeStyle = this.outlineColor;
    ctx.lineWidth = this.size / 12;
    
    // Beast-like head - more reptilian and predatory
    // Create head gradient
    const headGradient = ctx.createRadialGradient(
      this.size * 1.8, -this.size * 1.2, 0,
      this.size * 1.8, -this.size * 1.2, this.size * 0.9
    );
    headGradient.addColorStop(0, 'rgba(180, 130, 0, 0.95)');
    headGradient.addColorStop(0.7, 'rgba(150, 100, 0, 0.95)');
    headGradient.addColorStop(1, 'rgba(120, 70, 0, 0.95)');
    
    ctx.fillStyle = headGradient;
    ctx.beginPath();
    
    // More angular, beast-like head shape
    ctx.moveTo(this.size * 1.3, -this.size * 0.9);
    ctx.lineTo(this.size * 1.5, -this.size * 1.5);
    ctx.lineTo(this.size * 2.0, -this.size * 1.7);
    ctx.lineTo(this.size * 2.4, -this.size * 1.4);
    ctx.lineTo(this.size * 2.3, -this.size * 0.9);
    ctx.lineTo(this.size * 1.9, -this.size * 0.7);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    
    // Add head scales/plates
    ctx.strokeStyle = 'rgba(100, 50, 0, 0.6)';
    ctx.lineWidth = this.size / 35;
    
    // Forehead plates
    ctx.beginPath();
    ctx.moveTo(this.size * 1.6, -this.size * 1.5);
    ctx.lineTo(this.size * 1.9, -this.size * 1.6);
    ctx.lineTo(this.size * 2.2, -this.size * 1.4);
    ctx.stroke();
    
    // Cheek scales
    ctx.beginPath();
    ctx.moveTo(this.size * 2.2, -this.size * 1.2);
    ctx.lineTo(this.size * 2.0, -this.size * 1.0);
    ctx.stroke();
    
    ctx.beginPath();
    ctx.moveTo(this.size * 2.2, -this.size * 1.1);
    ctx.lineTo(this.size * 2.0, -this.size * 0.9);
    ctx.stroke();
    
    // Restore outline style
    ctx.strokeStyle = this.outlineColor;
    ctx.lineWidth = this.size / 12;
    
    // Facial features - beast-like with predatory details
    // Eyes - fierce and glowing with beast-like intensity
    // Create glowing eye effect with gradient
    const eyeGradient = ctx.createRadialGradient(
      this.size * 2.0, -this.size * 1.3, 0,
      this.size * 2.0, -this.size * 1.3, this.size * 0.3
    );
    eyeGradient.addColorStop(0, 'rgba(255, 30, 0, 0.95)');
    eyeGradient.addColorStop(0.6, 'rgba(255, 80, 0, 0.85)');
    eyeGradient.addColorStop(1, 'rgba(100, 0, 0, 0.8)');
    
    ctx.fillStyle = eyeGradient;
    ctx.beginPath();
    ctx.ellipse(this.size * 2.0, -this.size * 1.3, this.size * 0.28, this.size * 0.22, Math.PI * 0.1, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    
    // Pupils - reptilian/beast-like slit
    ctx.fillStyle = 'rgba(0, 0, 0, 0.95)';
    ctx.beginPath();
    ctx.ellipse(this.size * 2.1, -this.size * 1.3, this.size * 0.04, this.size * 0.18, Math.PI * 0.1, 0, Math.PI * 2);
    ctx.fill();
    
    // Eye highlight - intense
    ctx.fillStyle = 'rgba(255, 255, 255, 0.95)';
    ctx.beginPath();
    ctx.arc(this.size * 2.15, -this.size * 1.35, this.size * 0.05, 0, Math.PI * 2);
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
    
    // Beak - predatory, razor-sharp and menacing
    // Create a fierce-looking gradient for the beak
    const beakGradient = ctx.createLinearGradient(
      this.size * 2.3, -this.size * 1.0,
      this.size * 3.0, -this.size * 1.0
    );
    beakGradient.addColorStop(0, 'rgba(50, 50, 50, 0.95)');
    beakGradient.addColorStop(0.7, 'rgba(30, 30, 30, 0.95)');
    beakGradient.addColorStop(1, 'rgba(10, 10, 10, 0.95)');
    
    ctx.fillStyle = beakGradient;
    ctx.beginPath();
    ctx.moveTo(this.size * 2.3, -this.size * 1.2);
    // More exaggerated hook for a more fearsome look
    ctx.quadraticCurveTo(
      this.size * 3.0, -this.size * 1.1,
      this.size * 2.9, -this.size * 0.85
    );
    ctx.lineTo(this.size * 2.3, -this.size * 0.8);
    ctx.quadraticCurveTo(
      this.size * 2.2, -this.size * 0.9,
      this.size * 2.3, -this.size * 1.2
    );
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    
    // Add serrated edge to beak for more beast-like appearance
    ctx.strokeStyle = 'rgba(10, 10, 10, 0.9)';
    ctx.lineWidth = this.size / 25;
    ctx.beginPath();
    for (let i = 0; i < 5; i++) {
      const startX = this.size * (2.4 + i * 0.1);
      const startY = -this.size * (1.0 - i * 0.03);
      const endY = startY + this.size * 0.06;
      ctx.moveTo(startX, startY);
      ctx.lineTo(startX, endY);
    }
    ctx.stroke();
    
    // Restore outline style
    ctx.strokeStyle = this.outlineColor;
    ctx.lineWidth = this.size / 12;
    
    // Fearsome spiked crest - beast-like and intimidating
    // Create gradient for spikes
    const crownGradient = ctx.createLinearGradient(
      this.size * 1.4, -this.size * 2.0,
      this.size * 2.4, -this.size * 2.0
    );
    crownGradient.addColorStop(0, 'rgba(50, 0, 0, 0.95)');
    crownGradient.addColorStop(0.5, 'rgba(120, 0, 0, 0.95)');
    crownGradient.addColorStop(1, 'rgba(50, 0, 0, 0.95)');
    
    ctx.fillStyle = crownGradient;
    
    // Base of the crest
    ctx.beginPath();
    ctx.moveTo(this.size * 1.2, -this.size * 1.6);
    ctx.lineTo(this.size * 2.4, -this.size * 1.6);
    ctx.lineTo(this.size * 2.2, -this.size * 1.4);
    ctx.lineTo(this.size * 1.4, -this.size * 1.4);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    
    // Draw sharp, menacing spikes
    for (let i = 0; i < 7; i++) {
      const baseX = this.size * (1.3 + i * 0.15);
      const baseY = -this.size * 1.6;
      const spikeHeight = this.size * (0.5 + Math.random() * 0.3);
      
      // Create sharp spike
      ctx.beginPath();
      ctx.moveTo(baseX - this.size * 0.05, baseY);
      ctx.lineTo(baseX, baseY - spikeHeight);
      ctx.lineTo(baseX + this.size * 0.05, baseY);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      
      // Add texture to spikes
      ctx.strokeStyle = 'rgba(30, 0, 0, 0.7)';
      ctx.lineWidth = this.size / 40;
      ctx.beginPath();
      ctx.moveTo(baseX, baseY);
      ctx.lineTo(baseX, baseY - spikeHeight * 0.7);
      ctx.stroke();
    }
    
    // Restore outline style
    ctx.strokeStyle = this.outlineColor;
    ctx.lineWidth = this.size / 12;
    
    // Add glowing red "eyes" in the crest for more beast-like appearance
    for (let i = 0; i < 3; i++) {
      const eyeX = this.size * (1.4 + i * 0.4);
      const eyeY = -this.size * 1.5;
      const eyeRadius = this.size * 0.06;
      
      // Create glowing effect
      const eyeGlow = ctx.createRadialGradient(
        eyeX, eyeY, 0,
        eyeX, eyeY, eyeRadius * 1.5
      );
      eyeGlow.addColorStop(0, 'rgba(255, 30, 0, 0.95)');
      eyeGlow.addColorStop(0.7, 'rgba(200, 0, 0, 0.8)');
      eyeGlow.addColorStop(1, 'rgba(100, 0, 0, 0.1)');
      
      ctx.fillStyle = eyeGlow;
      ctx.beginPath();
      ctx.arc(eyeX, eyeY, eyeRadius, 0, Math.PI * 2);
      ctx.fill();
      
      // Small bright center
      ctx.fillStyle = 'rgba(255, 200, 200, 0.95)';
      ctx.beginPath();
      ctx.arc(eyeX, eyeY, eyeRadius * 0.3, 0, Math.PI * 2);
      ctx.fill();
    }
    
    // Beast-like wings with leathery texture and bone structure
    // Create wing gradient for more realistic, leathery appearance with proper perspective
    const wingGradient = ctx.createLinearGradient(
      -this.size * 3.0, -this.size * 2.0,
      -this.size * 3.0, this.size * 0.5
    );
    wingGradient.addColorStop(0, 'rgba(180, 100, 0, 0.95)');
    wingGradient.addColorStop(0.4, 'rgba(150, 80, 0, 0.95)');
    wingGradient.addColorStop(0.7, 'rgba(120, 60, 0, 0.95)');
    wingGradient.addColorStop(1, 'rgba(100, 40, 0, 0.95)');
    
    // Main wing structure - more bat/dragon-like with proper perspective
    ctx.fillStyle = wingGradient;
    ctx.beginPath();
    ctx.moveTo(-this.size * 0.5, -this.size * 0.3);
    
    if (wingFlap > 0) {
      // Wing up position - beast-like spread with proper perspective
      // Adjust curve to show proper wing perspective - higher at shoulder, tapering outward
      ctx.bezierCurveTo(
        -this.size * 2.0, -this.size * 3.6 * wingFlap, // Higher curve near body
        -this.size * 4.5, -this.size * 2.4 * wingFlap, // Middle section with less height
        -this.size * 7.0, -this.size * 0.8 * wingFlap  // Wing tip lower for proper perspective
      );
      
      // Draw the main wing membrane with perspective-correct bottom curve
      ctx.lineTo(-this.size * 7.0, this.size * 0.2);
      // Create a more natural curve for the bottom edge of the wing
      ctx.bezierCurveTo(
        -this.size * 5.5, this.size * 0.1,  // Control point 1
        -this.size * 4.0, this.size * 0.25, // Control point 2
        -this.size * 2.5, this.size * 0.15  // End point
      );
      ctx.lineTo(-this.size * 0.5, this.size * 0.2);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      
      // Add bone structure with proper perspective
      ctx.strokeStyle = 'rgba(80, 40, 0, 0.7)';
      ctx.lineWidth = this.size / 20;
      
      // Main "arm" bone with proper curve
      ctx.beginPath();
      ctx.moveTo(-this.size * 0.5, -this.size * 0.3);
      ctx.bezierCurveTo(
        -this.size * 2.0, -this.size * 3.2 * wingFlap,
        -this.size * 4.5, -this.size * 2.2 * wingFlap,
        -this.size * 7.0, -this.size * 0.8 * wingFlap
      );
      ctx.stroke();
      
      // "Finger" bones with perspective-correct angles
      for (let i = 1; i <= 4; i++) {
        // Adjust starting points to follow main bone curve
        const startX = -this.size * (1.5 + i * 1.2);
        const startY = -this.size * (3.2 - i * 0.6) * wingFlap;
        
        // Adjust ending points to create proper fan shape
        const endX = -this.size * (3.5 + i * 0.9);
        const endY = this.size * (0.05 + i * 0.04);
        
        ctx.beginPath();
        ctx.moveTo(startX, startY);
        // Adjust control point for more natural curve
        const controlX = (startX + endX) / 2 - this.size * 0.3;
        const controlY = (startY + endY) / 2 - this.size * (0.4 - i * 0.08);
        
        ctx.quadraticCurveTo(controlX, controlY, endX, endY);
        ctx.stroke();
      }
      
      // Add membrane texture - veins with proper perspective
      ctx.strokeStyle = 'rgba(120, 60, 0, 0.4)';
      ctx.lineWidth = this.size / 40;
      
      // Create more natural vein patterns that follow wing curvature
      for (let i = 0; i < 15; i++) {
        // Adjust starting points to follow the wing's curve
        const progress = i / 14; // 0 to 1 representing position along wing
        const startX = -this.size * (1.0 + progress * 6.0);
        const startY = -this.size * (3.0 - progress * 2.2) * wingFlap * (1 - progress * 0.8);
        
        // Create veins that curve toward the trailing edge
        const endX = startX - this.size * (1.0 - progress * 0.5);
        const endY = Math.min(this.size * 0.15, startY + this.size * (0.8 + progress * 0.8));
        
        // Control point for natural curve
        const controlX = startX - this.size * 0.5;
        const controlY = (startY + endY) / 2 - this.size * 0.1 * (1 - progress);
        
        ctx.beginPath();
        ctx.moveTo(startX, startY);
        ctx.quadraticCurveTo(controlX, controlY, endX, endY);
        ctx.stroke();
      }
    } else {
      // Wing down position - folded with proper perspective
      // Create a more natural folded wing curve that follows body contour
      ctx.bezierCurveTo(
        -this.size * 2.0, this.size * 0.6 * -wingFlap, // Higher near body
        -this.size * 4.0, this.size * 0.4 * -wingFlap, // Middle section
        -this.size * 6.5, this.size * 0.2 * -wingFlap  // Wing tip slightly raised
      );
      
      // Complete the wing shape with a natural curve
      ctx.lineTo(-this.size * 6.5, this.size * 0.3);
      // Create a more natural curve for bottom edge of folded wing
      ctx.bezierCurveTo(
        -this.size * 5.0, this.size * 0.35, // Control point 1
        -this.size * 3.5, this.size * 0.3,  // Control point 2
        -this.size * 2.0, this.size * 0.25  // End point
      );
      ctx.lineTo(-this.size * 0.5, this.size * 0.2);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      
      // Add folded bone structure with proper perspective
      ctx.strokeStyle = 'rgba(80, 40, 0, 0.7)';
      ctx.lineWidth = this.size / 25;
      
      // Main "arm" bone with natural curve following body
      ctx.beginPath();
      ctx.moveTo(-this.size * 0.5, -this.size * 0.3);
      ctx.bezierCurveTo(
        -this.size * 2.0, this.size * 0.4 * -wingFlap,
        -this.size * 4.0, this.size * 0.3 * -wingFlap,
        -this.size * 6.5, this.size * 0.2 * -wingFlap
      );
      ctx.stroke();
      
      // Folded "finger" bones with proper perspective
      for (let i = 1; i <= 4; i++) {
        // Create more natural folded finger bones
        const startX = -this.size * (1.8 + i * 1.1);
        const startY = this.size * (0.0 - wingFlap * 0.1);
        const length = this.size * (0.6 + i * 0.1);
        const angle = Math.PI * (0.3 - i * 0.03);
        
        ctx.beginPath();
        ctx.moveTo(startX, startY);
        ctx.lineTo(
          startX + Math.cos(angle) * length,
          startY + Math.sin(angle) * length
        );
        ctx.stroke();
      }
      
      // Add folded membrane texture
      ctx.strokeStyle = 'rgba(120, 60, 0, 0.3)';
      ctx.lineWidth = this.size / 50;
      
      // Create subtle folded membrane wrinkles
      for (let i = 0; i < 8; i++) {
        const startX = -this.size * (2.0 + i * 0.6);
        const endX = -this.size * (2.5 + i * 0.7);
        const y = this.size * (0.15 - i * 0.01);
        const controlY = y - this.size * 0.1;
        
        ctx.beginPath();
        ctx.moveTo(startX, y);
        ctx.quadraticCurveTo(
          (startX + endX) / 2,
          controlY,
          endX,
          y
        );
        ctx.stroke();
      }
    }
    
    // Restore outline style
    ctx.strokeStyle = this.outlineColor;
    ctx.lineWidth = this.size / 12;
    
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
    
    // Draw body again to create proper layering for 3D effect
    // This ensures the body appears in front of the left wing but behind the right wing
    const bodyGradient = ctx.createRadialGradient(
      0, 0, 0,
      0, 0, this.size * 2.2
    );
    bodyGradient.addColorStop(0, this.color);
    bodyGradient.addColorStop(0.7, 'rgba(200, 150, 0, 0.95)');
    bodyGradient.addColorStop(1, 'rgba(150, 100, 0, 0.9)');
    
    ctx.fillStyle = bodyGradient;
    ctx.beginPath();
    ctx.ellipse(0, 0, this.size * 2.2, this.size * 1.3, Math.PI * 0.05, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    
    // Second wing (only small portion visible behind body for 3D effect)
    // Create a darker gradient for the second wing to enhance depth perception
    const secondWingGradient = ctx.createLinearGradient(
      this.size * 1.0, -this.size * 1.5,
      this.size * 3.0, this.size * 0.5
    );
    secondWingGradient.addColorStop(0, 'rgba(140, 80, 0, 0.8)');
    secondWingGradient.addColorStop(0.4, 'rgba(110, 60, 0, 0.8)');
    secondWingGradient.addColorStop(0.7, 'rgba(90, 45, 0, 0.8)');
    secondWingGradient.addColorStop(1, 'rgba(70, 30, 0, 0.8)');
    
    // Save context to create clipping region
    ctx.save();
    
    // Create clipping region to only show part of the wing
    // This simulates the 3D effect where only a portion of the rear wing is visible
    ctx.beginPath();
    
    if (wingFlap > 0) {
      // When wing is up, show a small portion on the upper right side
      ctx.moveTo(this.size * 0.8, -this.size * 0.5);
      ctx.lineTo(this.size * 2.0, -this.size * 2.0 * wingFlap);
      ctx.lineTo(this.size * 3.0, -this.size * 1.0 * wingFlap);
      ctx.lineTo(this.size * 2.0, this.size * 0.0);
      ctx.lineTo(this.size * 0.8, this.size * 0.2);
    } else {
      // When wing is down, show a small portion on the right side
      ctx.moveTo(this.size * 0.8, -this.size * 0.5);
      ctx.lineTo(this.size * 1.5, -this.size * 0.2);
      ctx.lineTo(this.size * 2.5, this.size * 0.1);
      ctx.lineTo(this.size * 2.0, this.size * 0.3);
      ctx.lineTo(this.size * 0.8, this.size * 0.2);
    }
    
    ctx.closePath();
    ctx.clip();
    
    // Draw the actual wing (will only be visible in the clipped region)
    ctx.fillStyle = secondWingGradient;
    ctx.beginPath();
    ctx.moveTo(this.size * 0.5, -this.size * 0.3);
    
    if (wingFlap > 0) {
      // Wing up position with proper perspective
      ctx.bezierCurveTo(
        this.size * 1.2, -this.size * 2.4 * wingFlap,
        this.size * 2.2, -this.size * 1.6 * wingFlap,
        this.size * 3.0, -this.size * 0.7 * wingFlap
      );
      
      ctx.bezierCurveTo(
        this.size * 2.5, -this.size * 0.2 * wingFlap,
        this.size * 2.0, this.size * 0.0,
        this.size * 1.5, this.size * 0.1
      );
      ctx.lineTo(this.size * 0.5, this.size * 0.2);
    } else {
      // Wing down position with proper perspective
      ctx.bezierCurveTo(
        this.size * 1.2, this.size * 0.4 * -wingFlap,
        this.size * 2.2, this.size * 0.3 * -wingFlap,
        this.size * 3.0, this.size * 0.15 * -wingFlap
      );
      
      ctx.bezierCurveTo(
        this.size * 2.5, this.size * 0.2,
        this.size * 1.8, this.size * 0.15,
        this.size * 0.5, this.size * 0.2
      );
    }
    
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    
    // Add subtle bone structure to visible part of second wing
    if (wingFlap > 0.3) {
      ctx.strokeStyle = 'rgba(80, 40, 0, 0.5)';
      ctx.lineWidth = this.size / 30;
      
      // Just one visible bone for 3D effect
      ctx.beginPath();
      ctx.moveTo(this.size * 1.0, -this.size * 0.5);
      ctx.bezierCurveTo(
        this.size * 1.5, -this.size * 1.5 * wingFlap,
        this.size * 2.0, -this.size * 1.0 * wingFlap,
        this.size * 2.5, -this.size * 0.5 * wingFlap
      );
      ctx.stroke();
    }
    
    // Restore context to remove clipping
    ctx.restore();
    
    // Reptilian tail - long, spiked and menacing
    // Create tail gradient for more beast-like appearance
    const tailGradient = ctx.createLinearGradient(
      -this.size * 2.0, this.size * 0.2,
      -this.size * 6.0, this.size * 0.2
    );
    tailGradient.addColorStop(0, 'rgba(150, 80, 0, 0.95)');
    tailGradient.addColorStop(0.4, 'rgba(120, 60, 0, 0.95)');
    tailGradient.addColorStop(0.7, 'rgba(100, 50, 0, 0.95)');
    tailGradient.addColorStop(1, 'rgba(80, 40, 0, 0.95)');
    
    ctx.fillStyle = tailGradient;
    ctx.beginPath();
    ctx.moveTo(-this.size * 2.0, this.size * 0.2);
    
    // Main tail structure - segmented reptilian tail
    // Base of the tail
    ctx.lineTo(-this.size * 2.5, -this.size * 0.3);
    ctx.lineTo(-this.size * 3.0, -this.size * 0.4);
    ctx.lineTo(-this.size * 3.5, -this.size * 0.3);
    ctx.lineTo(-this.size * 4.0, -this.size * 0.2);
    ctx.lineTo(-this.size * 4.5, -this.size * 0.1);
    ctx.lineTo(-this.size * 5.0, 0);
    ctx.lineTo(-this.size * 5.5, this.size * 0.1);
    ctx.lineTo(-this.size * 6.0, this.size * 0.2);
    
    // Bottom of the tail
    ctx.lineTo(-this.size * 5.5, this.size * 0.3);
    ctx.lineTo(-this.size * 5.0, this.size * 0.4);
    ctx.lineTo(-this.size * 4.5, this.size * 0.5);
    ctx.lineTo(-this.size * 4.0, this.size * 0.6);
    ctx.lineTo(-this.size * 3.5, this.size * 0.5);
    ctx.lineTo(-this.size * 3.0, this.size * 0.4);
    ctx.lineTo(-this.size * 2.5, this.size * 0.3);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    
    // Add tail segments/scales
    ctx.strokeStyle = 'rgba(80, 40, 0, 0.7)';
    ctx.lineWidth = this.size / 30;
    
    for (let i = 1; i <= 8; i++) {
      const segmentX = -this.size * (2.0 + i * 0.5);
      
      ctx.beginPath();
      ctx.moveTo(segmentX, -this.size * 0.3);
      ctx.quadraticCurveTo(
        segmentX + this.size * 0.1, 0,
        segmentX, this.size * 0.3
      );
      ctx.stroke();
    }
    
    // Add menacing spikes along the tail
    ctx.fillStyle = 'rgba(100, 50, 0, 0.9)';
    
    for (let i = 0; i < 6; i++) {
      const spikeBaseX = -this.size * (2.5 + i * 0.6);
      const spikeBaseY = -this.size * 0.3;
      const spikeHeight = this.size * (0.5 + Math.random() * 0.3);
      const spikeWidth = this.size * 0.15;
      
      // Create sharp spike
      ctx.beginPath();
      ctx.moveTo(spikeBaseX - spikeWidth, spikeBaseY);
      ctx.lineTo(spikeBaseX, spikeBaseY - spikeHeight);
      ctx.lineTo(spikeBaseX + spikeWidth, spikeBaseY);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
    }
    
    // Add tail tip spikes - more threatening
    const tipX = -this.size * 6.0;
    const tipY = this.size * 0.2;
    
    // Create a cluster of spikes at the tail tip
    for (let i = 0; i < 3; i++) {
      const angle = (i - 1) * Math.PI / 6;
      const spikeLength = this.size * (0.7 + Math.random() * 0.3);
      
      ctx.beginPath();
      ctx.moveTo(tipX, tipY);
      ctx.lineTo(
        tipX - Math.cos(angle) * spikeLength,
        tipY + Math.sin(angle) * spikeLength
      );
      ctx.lineTo(
        tipX - Math.cos(angle + 0.1) * (spikeLength * 0.8),
        tipY + Math.sin(angle + 0.1) * (spikeLength * 0.8)
      );
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
    }
    
    // Restore outline style
    ctx.strokeStyle = this.outlineColor;
    ctx.lineWidth = this.size / 12;
    
    // Add armored plates/scales along the tail
    ctx.fillStyle = 'rgba(180, 100, 0, 0.7)';
    
    for (let i = 0; i < 5; i++) {
      const plateX = -this.size * (3.0 + i * 0.7);
      const plateY = this.size * 0.1;
      const plateSize = this.size * (0.3 - i * 0.02);
      
      // Diamond-shaped armor plate
      ctx.beginPath();
      ctx.moveTo(plateX, plateY - plateSize);
      ctx.lineTo(plateX + plateSize, plateY);
      ctx.lineTo(plateX, plateY + plateSize);
      ctx.lineTo(plateX - plateSize, plateY);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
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
      
      // Left talon claws - razor-sharp, longer and more beast-like
      const clawGradient = ctx.createLinearGradient(
        -this.size * 0.9, this.size * 2.1,
        -this.size * 1.2, this.size * 2.6
      );
      clawGradient.addColorStop(0, 'rgba(60, 60, 60, 0.95)');
      clawGradient.addColorStop(0.7, 'rgba(30, 30, 30, 0.95)');
      clawGradient.addColorStop(1, 'rgba(10, 10, 10, 0.95)');
      
      ctx.strokeStyle = 'rgba(20, 20, 20, 0.95)';
      ctx.lineWidth = this.size / 15;
      
      for (let i = 0; i < 3; i++) {
        const offset = (i - 1) * 0.15;
        const clawLength = this.size * (0.5 + Math.random() * 0.2);
        
        // Fill claw with gradient for more dimension
        ctx.fillStyle = clawGradient;
        ctx.beginPath();
        ctx.moveTo(-this.size * (0.9 + offset), this.size * 2.1);
        
        // More exaggerated, vicious claw shape
        ctx.quadraticCurveTo(
          -this.size * (0.9 + offset - 0.2), this.size * 2.4,
          -this.size * (0.9 + offset - clawLength), this.size * 2.6
        );
        
        // Make it thicker at the base
        ctx.lineTo(-this.size * (0.9 + offset - clawLength + 0.1), this.size * 2.55);
        ctx.quadraticCurveTo(
          -this.size * (0.9 + offset - 0.1), this.size * 2.35,
          -this.size * (0.9 + offset + 0.05), this.size * 2.1
        );
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
        
        // Add claw highlight for sharpness
        ctx.strokeStyle = 'rgba(255, 255, 255, 0.3)';
        ctx.lineWidth = this.size / 50;
        ctx.beginPath();
        ctx.moveTo(-this.size * (0.9 + offset - 0.05), this.size * 2.15);
        ctx.lineTo(-this.size * (0.9 + offset - clawLength * 0.8), this.size * 2.5);
        ctx.stroke();
      }
      
      // Right talon - more beast-like
      ctx.fillStyle = this.accentColor;
      ctx.beginPath();
      ctx.moveTo(this.size * 0.4, this.size * 1.7);
      ctx.lineTo(this.size * 0.7, this.size * 2.0);
      ctx.lineTo(this.size * 0.4, this.size * 2.1);
      ctx.lineTo(this.size * 0.1, this.size * 2.0);
      ctx.lineTo(this.size * 0.0, this.size * 1.7);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      
      // Right talon claws - matching the left side
      ctx.strokeStyle = 'rgba(20, 20, 20, 0.95)';
      ctx.lineWidth = this.size / 15;
      
      for (let i = 0; i < 3; i++) {
        const offset = (i - 1) * 0.15;
        const clawLength = this.size * (0.5 + Math.random() * 0.2);
        
        // Fill claw with gradient for more dimension
        ctx.fillStyle = clawGradient;
        ctx.beginPath();
        ctx.moveTo(this.size * (0.5 + offset), this.size * 2.1);
        
        // More exaggerated, vicious claw shape
        ctx.quadraticCurveTo(
          this.size * (0.5 + offset + 0.2), this.size * 2.4,
          this.size * (0.5 + offset + clawLength), this.size * 2.6
        );
        
        // Make it thicker at the base
        ctx.lineTo(this.size * (0.5 + offset + clawLength - 0.1), this.size * 2.55);
        ctx.quadraticCurveTo(
          this.size * (0.5 + offset + 0.1), this.size * 2.35,
          this.size * (0.5 + offset - 0.05), this.size * 2.1
        );
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
        
        // Add claw highlight for sharpness
        ctx.strokeStyle = 'rgba(255, 255, 255, 0.3)';
        ctx.lineWidth = this.size / 50;
        ctx.beginPath();
        ctx.moveTo(this.size * (0.5 + offset + 0.05), this.size * 2.15);
        ctx.lineTo(this.size * (0.5 + offset + clawLength * 0.8), this.size * 2.5);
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
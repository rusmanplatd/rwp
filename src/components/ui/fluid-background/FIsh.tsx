export class Fish {
  x: number = 0;
  y: number = 0;
  size: number;
  speed: number;
  color: string;
  accentColor: string;
  canvas: HTMLCanvasElement;
  jumpHeight: number;
  jumpTime: number;
  isJumping: boolean;
  jumpDuration: number;
  nextJumpTime: number;
  fishType: number;

  constructor(
    canvas: HTMLCanvasElement,
    isDarkTheme: boolean,
    jumpDelay: number = 0
  ) {
    this.canvas = canvas;
    this.size = 10 + Math.random() * 15;
    this.resetPosition(); // This will set x and y values
    this.speed = 40 + Math.random() * 60;
    this.jumpHeight = 80 + Math.random() * 120;
    this.jumpTime = 0;
    this.isJumping = false;
    this.jumpDuration = 1.2 + Math.random() * 0.8; // 1.2-2 seconds for jump
    this.nextJumpTime = jumpDelay + Math.random() * 10; // Initial jump time with staggered delay
    this.fishType = Math.floor(Math.random() * 6); // 0-5 for different fish types

    // Set colors based on theme with realistic ocean fish colors
    if (isDarkTheme) {
      // Dark theme - slightly brighter colors for visibility
      const options = [
        "rgba(120, 180, 210, 0.9)", // Light blue (mackerel)
        "rgba(190, 190, 220, 0.9)", // Silver (herring)
        "rgba(100, 140, 180, 0.9)", // Blue (tuna)
        "rgba(200, 120, 80, 0.9)",  // Orange-red (salmon)
        "rgba(150, 200, 200, 0.9)", // Light teal (sardine)
      ];
      this.color = options[Math.floor(Math.random() * options.length)];
      
      // Accent color for patterns and details
      const accentOptions = [
        "rgba(80, 120, 170, 0.9)",  // Deep blue
        "rgba(130, 130, 180, 0.9)", // Blue-gray
        "rgba(220, 100, 80, 0.9)",  // Coral
        "rgba(220, 180, 80, 0.9)",  // Gold
      ];
      this.accentColor = accentOptions[Math.floor(Math.random() * accentOptions.length)];
    } else {
      // Light theme - realistic ocean fish colors
      const options = [
        "rgba(70, 130, 180, 0.9)",  // Steel blue (marlin)
        "rgba(192, 192, 192, 0.9)", // Silver (mackerel)
        "rgba(0, 90, 170, 0.9)",    // Deep blue (tuna)
        "rgba(220, 100, 60, 0.9)",  // Salmon
        "rgba(0, 128, 128, 0.9)",   // Teal (mahi-mahi)
      ];
      this.color = options[Math.floor(Math.random() * options.length)];
      
      // Accent color for patterns and details
      const accentOptions = [
        "rgba(40, 80, 130, 0.9)",   // Dark blue
        "rgba(245, 215, 80, 0.9)",  // Gold
        "rgba(200, 60, 50, 0.9)",   // Red
        "rgba(0, 180, 180, 0.9)",   // Turquoise
      ];
      this.accentColor = accentOptions[Math.floor(Math.random() * accentOptions.length)];
    }
  }

  resetPosition() {
    // Position fish somewhere along the width of the canvas
    this.x = Math.random() * (this.canvas.width / window.devicePixelRatio);
    // Position below the waves (not visible until jump)
    this.y = this.canvas.height / window.devicePixelRatio + this.size;
  }

  update(time: number) {
    if (this.isJumping) {
      // Update jump progress
      this.jumpTime += 0.016; // Approximately 16ms per frame

      // Calculate jump arc (parabola)
      const progress = this.jumpTime / this.jumpDuration;

      if (progress >= 1) {
        // Jump complete, reset
        this.isJumping = false;
        this.jumpTime = 0;
        this.nextJumpTime = time + 5 + Math.random() * 15; // Schedule next jump
        this.resetPosition();
      }
    } else if (time > this.nextJumpTime) {
      // Start a new jump
      this.isJumping = true;
      this.jumpTime = 0;
    }
  }

  draw(ctx: CanvasRenderingContext2D, time: number, waveHeight: number) {
    if (!this.isJumping) return;

    // Calculate jump position
    const progress = this.jumpTime / this.jumpDuration;

    // Parabolic arc: y = -4h(x-0.5)² + h where h is jump height
    // This gives a peak at x=0.5 (middle of jump) and lands at x=1
    const jumpOffset =
      -4 * this.jumpHeight * Math.pow(progress - 0.5, 2) + this.jumpHeight;

    // Base y position is the wave height
    const baseY =
      waveHeight !== undefined
        ? waveHeight
        : (this.canvas.height / window.devicePixelRatio) * 0.6;
    const yPos = baseY - jumpOffset;

    // Calculate rotation based on jump progress
    // Fish points up during first half of jump, then down during second half
    const rotation = Math.PI * (-0.5 + progress);

    // Save context state
    ctx.save();

    // Translate to fish position and apply rotation
    ctx.translate(this.x, yPos);
    ctx.rotate(rotation);

    // Create gradients that might be needed for fish types
    const wingGradient = ctx.createLinearGradient(
      0,
      -this.size / 4,
      0,
      -this.size * 1.5
    );
    wingGradient.addColorStop(0, this.color);
    wingGradient.addColorStop(1, "rgba(255, 255, 255, 0.7)");
    
    // Body gradient for more realistic look
    const bodyGradient = ctx.createLinearGradient(
      0, -this.size/2, 
      0, this.size/2
    );
    bodyGradient.addColorStop(0, this.color);
    bodyGradient.addColorStop(0.5, this.accentColor);
    bodyGradient.addColorStop(1, this.color);

    // Draw fish based on type
    switch (this.fishType) {
      case 0: // Simple goldfish with better details
        // Fish body
        ctx.fillStyle = this.color;
        ctx.beginPath();
        ctx.ellipse(0, 0, this.size, this.size / 2, 0, 0, Math.PI * 2);
        ctx.fill();

        // Tail - more elegant curved shape
        ctx.beginPath();
        ctx.moveTo(this.size * 0.7, -this.size / 4);
        ctx.quadraticCurveTo(
          this.size * 1.3, 0,
          this.size * 0.7, this.size / 4
        );
        ctx.quadraticCurveTo(
          this.size * 1.5, this.size / 2,
          this.size * 1.8, 0
        );
        ctx.quadraticCurveTo(
          this.size * 1.5, -this.size / 2,
          this.size * 0.7, -this.size / 4
        );
        ctx.closePath();
        ctx.fill();

        // Top fin
        ctx.beginPath();
        ctx.moveTo(-this.size * 0.1, -this.size / 2);
        ctx.quadraticCurveTo(
          this.size * 0.3, -this.size * 0.9,
          this.size * 0.5, -this.size / 2
        );
        ctx.closePath();
        ctx.fill();

        // Bottom fin
        ctx.beginPath();
        ctx.moveTo(0, this.size / 2);
        ctx.quadraticCurveTo(
          this.size * 0.3, this.size * 0.8,
          this.size * 0.4, this.size / 2
        );
        ctx.closePath();
        ctx.fill();

        // Eye
        ctx.fillStyle = "white";
        ctx.beginPath();
        ctx.arc(-this.size / 2, -this.size / 6, this.size / 6, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = "black";
        ctx.beginPath();
        ctx.arc(-this.size / 2, -this.size / 6, this.size / 10, 0, Math.PI * 2);
        ctx.fill();
        
        // Gill detail
        ctx.strokeStyle = "rgba(255, 255, 255, 0.5)";
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.arc(-this.size * 0.3, 0, this.size / 3, Math.PI * 1.6, Math.PI * 2.4);
        ctx.stroke();
        break;

      case 1: // Tropical fish with patterns
        // Fish body
        ctx.fillStyle = this.color;
        ctx.beginPath();
        ctx.ellipse(0, 0, this.size, this.size / 1.5, 0, 0, Math.PI * 2);
        ctx.fill();

        // Fancy tail - more flowing
        ctx.beginPath();
        ctx.moveTo(this.size * 0.7, -this.size / 2);
        ctx.bezierCurveTo(
          this.size * 1.2, -this.size * 0.8,
          this.size * 1.6, -this.size * 1.2,
          this.size * 1.8, -this.size / 3
        );
        ctx.lineTo(this.size * 1.8, this.size / 3);
        ctx.bezierCurveTo(
          this.size * 1.6, this.size * 1.2,
          this.size * 1.2, this.size * 0.8,
          this.size * 0.7, this.size / 2
        );
        ctx.closePath();
        ctx.fill();

        // Top fin - more flowing
        ctx.beginPath();
        ctx.moveTo(-this.size / 4, -this.size / 2);
        ctx.bezierCurveTo(
          this.size / 4, -this.size * 1.8,
          this.size / 2, -this.size * 1.8,
          this.size / 2, -this.size / 2
        );
        ctx.closePath();
        ctx.fill();
        
        // Bottom fin
        ctx.beginPath();
        ctx.moveTo(0, this.size / 2);
        ctx.quadraticCurveTo(
          this.size * 0.3, this.size,
          this.size * 0.5, this.size / 2
        );
        ctx.closePath();
        ctx.fill();

        // Stripes pattern
        ctx.fillStyle = this.accentColor;
        for (let i = 0; i < 3; i++) {
          ctx.beginPath();
          ctx.ellipse(
            -this.size * 0.5 + i * this.size * 0.5,
            0,
            this.size / 10,
            this.size / 1.8,
            0,
            0,
            Math.PI * 2
          );
          ctx.fill();
        }

        // Eye
        ctx.fillStyle = "white";
        ctx.beginPath();
        ctx.arc(-this.size / 1.5, 0, this.size / 5, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = "black";
        ctx.beginPath();
        ctx.arc(-this.size / 1.5, 0, this.size / 8, 0, Math.PI * 2);
        ctx.fill();
        
        // Highlight in eye
        ctx.fillStyle = "white";
        ctx.beginPath();
        ctx.arc(-this.size / 1.5 - this.size/20, -this.size/20, this.size / 20, 0, Math.PI * 2);
        ctx.fill();
        break;

      case 2: // Dolphin-like fish with better curves
        // Body
        ctx.fillStyle = bodyGradient;
        ctx.beginPath();
        ctx.ellipse(0, 0, this.size * 1.2, this.size / 2, 0, 0, Math.PI * 2);
        ctx.fill();

        // Snout - improved shape
        ctx.beginPath();
        ctx.moveTo(-this.size, -this.size / 8);
        ctx.bezierCurveTo(
          -this.size * 1.5, -this.size / 6,
          -this.size * 1.6, -this.size / 3,
          -this.size * 1.3, -this.size / 4
        );
        ctx.quadraticCurveTo(-this.size * 1.1, -this.size / 3, -this.size, -this.size / 8);
        ctx.closePath();
        ctx.fill();

        // Tail - more fluid shape
        ctx.beginPath();
        ctx.moveTo(this.size, -this.size / 4);
        ctx.bezierCurveTo(
          this.size * 1.3, -this.size / 2,
          this.size * 1.5, -this.size,
          this.size * 1.7, -this.size / 2
        );
        ctx.lineTo(this.size * 1.7, this.size / 2);
        ctx.bezierCurveTo(
          this.size * 1.5, this.size,
          this.size * 1.3, this.size / 2,
          this.size, this.size / 4
        );
        ctx.closePath();
        ctx.fill();

        // Dorsal fin - more realistic curve
        ctx.beginPath();
        ctx.moveTo(0, -this.size / 2);
        ctx.bezierCurveTo(
          this.size / 4, -this.size,
          this.size / 3, -this.size * 1.2,
          this.size / 2, -this.size / 2
        );
        ctx.closePath();
        ctx.fill();
        
        // Pectoral fin
        ctx.beginPath();
        ctx.moveTo(-this.size * 0.5, this.size / 4);
        ctx.quadraticCurveTo(
          -this.size * 0.3, this.size * 0.7,
          -this.size * 0.1, this.size / 4
        );
        ctx.closePath();
        ctx.fill();

        // Eye
        ctx.fillStyle = "white";
        ctx.beginPath();
        ctx.arc(
          -this.size * 0.8,
          -this.size / 6,
          this.size / 8,
          0,
          Math.PI * 2
        );
        ctx.fill();

        ctx.fillStyle = "black";
        ctx.beginPath();
        ctx.arc(
          -this.size * 0.8,
          -this.size / 6,
          this.size / 12,
          0,
          Math.PI * 2
        );
        ctx.fill();
        
        // Highlight in eye
        ctx.fillStyle = "white";
        ctx.beginPath();
        ctx.arc(-this.size * 0.8 - this.size/25, -this.size/6 - this.size/25, this.size / 25, 0, Math.PI * 2);
        ctx.fill();
        
        // Body pattern - subtle spots
        ctx.fillStyle = "rgba(255, 255, 255, 0.3)";
        for (let i = 0; i < 5; i++) {
          const spotX = -this.size * 0.5 + i * this.size * 0.4;
          const spotY = (i % 2 === 0) ? this.size / 6 : -this.size / 6;
          const spotSize = this.size / 10 + (Math.random() * this.size / 20);
          
          ctx.beginPath();
          ctx.arc(spotX, spotY, spotSize, 0, Math.PI * 2);
          ctx.fill();
        }
        break;

      case 3: // Flying fish with improved wings
        // Body
        ctx.fillStyle = this.color;
        ctx.beginPath();
        ctx.ellipse(0, 0, this.size, this.size / 2.5, 0, 0, Math.PI * 2);
        ctx.fill();

        // Tail - more detailed
        ctx.beginPath();
        ctx.moveTo(this.size * 0.8, -this.size / 6);
        ctx.lineTo(this.size * 1.6, -this.size / 2);
        ctx.lineTo(this.size * 1.8, 0);
        ctx.lineTo(this.size * 1.6, this.size / 2);
        ctx.lineTo(this.size * 0.8, this.size / 6);
        ctx.closePath();
        ctx.fill();

        // Wings (larger and more detailed for flying fish)
        ctx.beginPath();
        ctx.moveTo(-this.size * 0.2, -this.size / 4);
        ctx.bezierCurveTo(
          -this.size * 0.1, -this.size * 1.5,
          this.size * 0.5, -this.size * 2,
          this.size * 0.8, -this.size / 4
        );
        ctx.lineTo(-this.size * 0.2, -this.size / 4);
        ctx.closePath();

        // Use the pre-created wing gradient
        ctx.fillStyle = wingGradient;
        ctx.fill();
        
        // Wing details - veins
        ctx.strokeStyle = "rgba(255, 255, 255, 0.5)";
        ctx.lineWidth = 0.5;
        for (let i = 0; i < 3; i++) {
          ctx.beginPath();
          ctx.moveTo(-this.size * 0.2 + (i * this.size * 0.3), -this.size / 4);
          ctx.quadraticCurveTo(
            -this.size * 0.1 + (i * this.size * 0.3), -this.size * (1.2 - i * 0.3),
            this.size * 0.2 + (i * this.size * 0.2), -this.size / 4
          );
          ctx.stroke();
        }

        // Second wing (bottom)
        ctx.beginPath();
        ctx.moveTo(-this.size * 0.2, this.size / 4);
        ctx.bezierCurveTo(
          -this.size * 0.1,
          this.size * 1.2,
          this.size * 0.5,
          this.size * 1.5,
          this.size * 0.8,
          this.size / 4
        );
        ctx.lineTo(-this.size * 0.2, this.size / 4);
        ctx.closePath();
        ctx.fillStyle = wingGradient;
        ctx.fill();
        
        // Bottom wing details - veins
        ctx.strokeStyle = "rgba(255, 255, 255, 0.5)";
        ctx.lineWidth = 0.5;
        for (let i = 0; i < 3; i++) {
          ctx.beginPath();
          ctx.moveTo(-this.size * 0.2 + (i * this.size * 0.3), this.size / 4);
          ctx.quadraticCurveTo(
            -this.size * 0.1 + (i * this.size * 0.3), this.size * (1.0 - i * 0.2),
            this.size * 0.2 + (i * this.size * 0.2), this.size / 4
          );
          ctx.stroke();
        }

        // Eye
        ctx.fillStyle = "white";
        ctx.beginPath();
        ctx.arc(-this.size / 1.5, 0, this.size / 7, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = "black";
        ctx.beginPath();
        ctx.arc(-this.size / 1.5, 0, this.size / 12, 0, Math.PI * 2);
        ctx.fill();
        
        // Highlight in eye
        ctx.fillStyle = "white";
        ctx.beginPath();
        ctx.arc(-this.size / 1.5 - this.size/20, -this.size/20, this.size / 25, 0, Math.PI * 2);
        ctx.fill();
        break;

      case 4: // Swordfish/marlin with better details
        // Elongated body
        ctx.fillStyle = bodyGradient;
        ctx.beginPath();
        ctx.ellipse(0, 0, this.size * 1.4, this.size / 3, 0, 0, Math.PI * 2);
        ctx.fill();

        // Sword/bill - more refined
        ctx.beginPath();
        ctx.moveTo(-this.size * 1.2, -this.size / 15);
        ctx.lineTo(-this.size * 2.2, 0);
        ctx.lineTo(-this.size * 1.2, this.size / 15);
        ctx.closePath();
        ctx.fill();

        // Tall dorsal fin - more flowing
        ctx.beginPath();
        ctx.moveTo(-this.size / 2, -this.size / 3);
        ctx.bezierCurveTo(
          0, -this.size * 1.5,
          this.size / 2, -this.size * 1.8,
          this.size, -this.size / 3
        );
        ctx.closePath();
        ctx.fill();

        // Tail - more detailed
        ctx.beginPath();
        ctx.moveTo(this.size * 1.2, -this.size / 6);
        ctx.bezierCurveTo(
          this.size * 1.5, -this.size / 2,
          this.size * 1.8, -this.size,
          this.size * 2.0, -this.size / 3
        );
        ctx.lineTo(this.size * 2.0, this.size / 3);
        ctx.bezierCurveTo(
          this.size * 1.8, this.size,
          this.size * 1.5, this.size / 2,
          this.size * 1.2, this.size / 6
        );
        ctx.closePath();
        ctx.fill();
        
        // Pectoral fin
        ctx.beginPath();
        ctx.moveTo(-this.size * 0.5, this.size / 6);
        ctx.quadraticCurveTo(
          -this.size * 0.3, this.size / 2,
          -this.size * 0.1, this.size / 6
        );
        ctx.closePath();
        ctx.fill();

        // Eye
        ctx.fillStyle = "white";
        ctx.beginPath();
        ctx.arc(-this.size, 0, this.size / 8, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = "black";
        ctx.beginPath();
        ctx.arc(-this.size, 0, this.size / 14, 0, Math.PI * 2);
        ctx.fill();
        
        // Highlight in eye
        ctx.fillStyle = "white";
        ctx.beginPath();
        ctx.arc(-this.size - this.size/25, -this.size/25, this.size / 30, 0, Math.PI * 2);
        ctx.fill();

        // Gill detail
        ctx.strokeStyle = "rgba(255, 255, 255, 0.4)";
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.arc(-this.size / 2, 0, this.size / 4, Math.PI * 0.7, Math.PI * 1.3);
        ctx.stroke();
        
        // Body stripes
        ctx.strokeStyle = this.accentColor;
        ctx.lineWidth = 1;
        for (let i = 0; i < 4; i++) {
          ctx.beginPath();
          ctx.moveTo(-this.size / 2 + i * this.size / 2, -this.size / 3);
          ctx.lineTo(-this.size / 2 + i * this.size / 2, this.size / 3);
          ctx.stroke();
        }
        break;
        
      case 5: // New fish type: Angelfish/Discus with vertical body
        // Rounded diamond body shape
        ctx.fillStyle = bodyGradient;
        ctx.beginPath();
        ctx.ellipse(0, 0, this.size * 0.8, this.size, 0, 0, Math.PI * 2);
        ctx.fill();
        
        // Dorsal fin
        ctx.fillStyle = this.color;
        ctx.beginPath();
        ctx.moveTo(-this.size * 0.5, -this.size);
        ctx.bezierCurveTo(
          0, -this.size * 1.5,
          this.size * 0.5, -this.size * 1.5,
          this.size * 0.7, -this.size
        );
        ctx.lineTo(-this.size * 0.5, -this.size);
        ctx.closePath();
        ctx.fill();
        
        // Anal fin (bottom)
        ctx.beginPath();
        ctx.moveTo(-this.size * 0.5, this.size);
        ctx.bezierCurveTo(
          0, this.size * 1.5,
          this.size * 0.5, this.size * 1.5,
          this.size * 0.7, this.size
        );
        ctx.lineTo(-this.size * 0.5, this.size);
        ctx.closePath();
        ctx.fill();
        
        // Tail
        ctx.beginPath();
        ctx.moveTo(this.size * 0.7, -this.size * 0.5);
        ctx.lineTo(this.size * 1.3, 0);
        ctx.lineTo(this.size * 0.7, this.size * 0.5);
        ctx.closePath();
        ctx.fill();
        
        // Pectoral fin
        ctx.beginPath();
        ctx.moveTo(-this.size * 0.5, 0);
        ctx.quadraticCurveTo(
          -this.size * 0.8, 0,
          -this.size * 0.6, -this.size * 0.3
        );
        ctx.closePath();
        ctx.fill();
        
        // Eye
        ctx.fillStyle = "white";
        ctx.beginPath();
        ctx.arc(-this.size * 0.3, -this.size * 0.3, this.size / 8, 0, Math.PI * 2);
        ctx.fill();
        
        ctx.fillStyle = "black";
        ctx.beginPath();
        ctx.arc(-this.size * 0.3, -this.size * 0.3, this.size / 12, 0, Math.PI * 2);
        ctx.fill();
        
        // Highlight in eye
        ctx.fillStyle = "white";
        ctx.beginPath();
        ctx.arc(-this.size * 0.3 - this.size/25, -this.size * 0.3 - this.size/25, this.size / 30, 0, Math.PI * 2);
        ctx.fill();
        
        // Vertical stripes pattern
        ctx.fillStyle = this.accentColor;
        for (let i = 0; i < 3; i++) {
          ctx.beginPath();
          ctx.rect(
            -this.size * 0.4 + i * this.size * 0.4,
            -this.size * 0.9,
            this.size * 0.1,
            this.size * 1.8
          );
          ctx.fill();
        }
        
        // Gill detail
        ctx.strokeStyle = "rgba(255, 255, 255, 0.4)";
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.arc(-this.size * 0.1, 0, this.size / 3, Math.PI * 1.3, Math.PI * 1.7);
        ctx.stroke();
        break;
    }

    // Add water splash effects
    // Entry splash (beginning of jump)
    if (progress > 0 && progress < 0.2) {
      const splashIntensity = 1 - progress * 5; // Fades out as fish rises

      // Draw water droplets
      ctx.resetTransform(); // Reset transform to draw relative to canvas

      const dropletCount = Math.floor(8 * splashIntensity);
      for (let i = 0; i < dropletCount; i++) {
        const angle = Math.random() * Math.PI - Math.PI / 2; // Mostly upward
        const distance = Math.random() * 30 * splashIntensity;
        const dropSize = Math.random() * 3 * splashIntensity + 1;

        const dropX = this.x + Math.cos(angle) * distance;
        const dropY = baseY + Math.sin(angle) * distance;

        ctx.fillStyle = "rgba(255, 255, 255, 0.7)";
        ctx.beginPath();
        ctx.arc(dropX, dropY, dropSize, 0, Math.PI * 2);
        ctx.fill();
      }

      // Small splash circle
      ctx.fillStyle = "rgba(255, 255, 255, 0.3)";
      ctx.beginPath();
      ctx.arc(this.x, baseY, this.size * splashIntensity, 0, Math.PI * 2);
      ctx.fill();
    }

    // Peak splash (middle of jump)
    if (progress > 0.4 && progress < 0.6) {
      const splashIntensity = 1 - Math.abs(progress - 0.5) * 10; // Max at 0.5, zero at 0.4/0.6

      // Draw water droplets
      ctx.resetTransform(); // Reset transform to draw relative to canvas

      const dropletCount = Math.floor(6 * splashIntensity);
      for (let i = 0; i < dropletCount; i++) {
        const angle = Math.random() * Math.PI * 2;
        const distance = Math.random() * 25 * splashIntensity;
        const dropSize = Math.random() * 3 * splashIntensity + 1;

        const dropX = this.x + Math.cos(angle) * distance;
        const dropY = yPos + Math.sin(angle) * distance;

        ctx.fillStyle = "rgba(255, 255, 255, 0.7)";
        ctx.beginPath();
        ctx.arc(dropX, dropY, dropSize, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    // Re-entry splash (end of jump)
    if (progress > 0.8 && progress < 1) {
      const splashIntensity = (progress - 0.8) * 5; // Grows as fish falls back

      // Draw water droplets
      ctx.resetTransform(); // Reset transform to draw relative to canvas

      const dropletCount = Math.floor(10 * splashIntensity);
      for (let i = 0; i < dropletCount; i++) {
        const angle = Math.random() * Math.PI - Math.PI / 2; // Mostly upward
        const distance = Math.random() * 40 * splashIntensity;
        const dropSize = Math.random() * 4 * splashIntensity + 1;

        const dropX = this.x + Math.cos(angle) * distance;
        const dropY = baseY + Math.sin(angle) * distance;

        ctx.fillStyle = "rgba(255, 255, 255, 0.7)";
        ctx.beginPath();
        ctx.arc(dropX, dropY, dropSize, 0, Math.PI * 2);
        ctx.fill();
      }

      // Larger splash circle
      ctx.fillStyle = "rgba(255, 255, 255, 0.4)";
      ctx.beginPath();
      ctx.arc(this.x, baseY, this.size * 2 * splashIntensity, 0, Math.PI * 2);
      ctx.fill();

      // Ripple effect
      ctx.strokeStyle = "rgba(255, 255, 255, 0.3)";
      ctx.lineWidth = 2 * splashIntensity;
      ctx.beginPath();
      ctx.arc(this.x, baseY, this.size * 3 * splashIntensity, 0, Math.PI * 2);
      ctx.stroke();
    }

    // Restore context state
    ctx.restore();
  }
}

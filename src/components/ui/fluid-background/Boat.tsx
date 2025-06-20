// Boat class for sailing animation
export class Boat {
  x: number;
  y: number;
  width: number;
  height: number;
  speed: number;
  color: string;
  sailColor: string;
  canvas: HTMLCanvasElement;
  bobOffset: number;
  boatType: number; // Different boat designs
  waveIndex: number; // Which wave this boat follows

  constructor(
    canvas: HTMLCanvasElement,
    isDarkTheme: boolean,
    initialOffset: number = 0,
    verticalVariation: number = 0,
    waveIndex: number = 0 // Default to first wave
  ) {
    this.canvas = canvas;
    this.width = 30 + Math.random() * 40;
    this.height = this.width * 0.6;
    this.x = initialOffset;
    this.y = (canvas.height / window.devicePixelRatio) * (0.6 + verticalVariation);
    this.speed = 5 + Math.random() * 15;
    this.bobOffset = Math.random() * Math.PI * 2;
    this.boatType = Math.floor(Math.random() * 5); // 0-4 for different boat types
    this.waveIndex = waveIndex;

    // Set realistic boat colors based on theme and boat type
    if (isDarkTheme) {
      // Dark theme colors - slightly brighter for visibility
      const boatColors = [
        // Wooden sailboat
        { hull: "rgba(120, 80, 50, 0.85)", sail: "rgba(220, 220, 240, 0.9)" },
        // Fishing boat
        { hull: "rgba(50, 70, 100, 0.85)", sail: "rgba(200, 210, 230, 0.9)" },
        // Yacht
        { hull: "rgba(240, 240, 245, 0.85)", sail: "rgba(230, 230, 240, 0.9)" },
        // Steamboat
        { hull: "rgba(80, 60, 50, 0.85)", sail: "rgba(180, 180, 200, 0.9)" },
        // Cargo ship
        { hull: "rgba(100, 110, 130, 0.85)", sail: "rgba(160, 170, 190, 0.9)" }
      ];
      
      const selectedBoat = boatColors[this.boatType];
      this.color = selectedBoat.hull;
      this.sailColor = selectedBoat.sail;
    } else {
      // Light theme colors - more realistic boat colors
      const boatColors = [
        // Wooden sailboat
        { hull: "rgba(100, 60, 30, 0.85)", sail: "rgba(250, 250, 255, 0.9)" },
        // Fishing boat
        { hull: "rgba(30, 50, 80, 0.85)", sail: "rgba(240, 245, 255, 0.9)" },
        // Yacht
        { hull: "rgba(255, 255, 255, 0.85)", sail: "rgba(245, 245, 250, 0.9)" },
        // Steamboat
        { hull: "rgba(60, 40, 30, 0.85)", sail: "rgba(200, 200, 210, 0.9)" },
        // Cargo ship
        { hull: "rgba(80, 90, 110, 0.85)", sail: "rgba(150, 160, 180, 0.9)" }
      ];
      
      const selectedBoat = boatColors[this.boatType];
      this.color = selectedBoat.hull;
      this.sailColor = selectedBoat.sail;
    }
  }

  update(time: number) {
    // Move boat horizontally (speed adjusted by time for consistent movement)
    this.x += this.speed * 0.01 * (1 + Math.sin(time * 0.1) * 0.2); // Slightly vary speed with time

    // Reset when off-screen
    if (this.x > this.canvas.width / window.devicePixelRatio + this.width) {
      this.x = -this.width;
      // Randomize vertical position a bit for next pass
      this.y =
        (this.canvas.height / window.devicePixelRatio) * 0.6 +
        (Math.random() * 30 - 15);
    }
  }

  // Helper method to draw smoke for steamboat
  drawSteamboatSmoke(ctx: CanvasRenderingContext2D, time: number) {
    ctx.fillStyle = "rgba(255, 255, 255, 0.2)";
    for (let i = -1; i <= 1; i += 2) {
      // Smoke base position
      const smokeBaseY = -this.height * 0.85;
      const smokeBaseX = (i * this.width) / 6;

      // Multiple smoke puffs
      for (let j = 1; j <= 3; j++) {
        const puffSize = (this.width / 15) * j * 0.8;
        const yOffset = (j * this.height) / 6;

        ctx.beginPath();
        ctx.arc(
          smokeBaseX + Math.sin(time * 0.5 + j) * 5,
          smokeBaseY - yOffset,
          puffSize,
          0,
          Math.PI * 2
        );
        ctx.fill();
      }
    }
  }

  // Helper method to draw animated paddlewheel
  drawPaddlewheel(ctx: CanvasRenderingContext2D, time: number) {
    const wheelX = this.width / 2 - this.width / 20;
    const wheelY = -this.height / 8;
    const wheelRadiusX = this.width / 10;
    const wheelRadiusY = this.height / 5;

    // Outer wheel rim
    ctx.fillStyle = "rgba(100, 70, 50, 0.9)";
    ctx.beginPath();
    ctx.ellipse(wheelX, wheelY, wheelRadiusX, wheelRadiusY, 0, 0, Math.PI * 2);
    ctx.fill();

    // Wheel outline
    ctx.strokeStyle = "rgba(60, 40, 30, 0.8)";
    ctx.lineWidth = 1.5;
    ctx.stroke();

    // Inner hub
    ctx.fillStyle = "rgba(80, 50, 30, 0.9)";
    ctx.beginPath();
    ctx.arc(wheelX, wheelY, wheelRadiusX / 3, 0, Math.PI * 2);
    ctx.fill();

    // Paddlewheel spokes and paddles
    ctx.strokeStyle = "rgba(60, 40, 30, 0.8)";
    ctx.lineWidth = 1;

    // Draw 8 spokes with paddles
    for (let i = 0; i < 8; i++) {
      const angle = (time * 2 + (i * Math.PI) / 4) % (Math.PI * 2);
      const cosAngle = Math.cos(angle);
      const sinAngle = Math.sin(angle);

      // Draw spoke
      ctx.beginPath();
      ctx.moveTo(wheelX, wheelY);
      ctx.lineTo(
        wheelX + cosAngle * wheelRadiusX,
        wheelY + sinAngle * wheelRadiusY
      );
      ctx.stroke();

      // Draw paddle (only when visible - front half of wheel)
      if (cosAngle > 0) {
        // Paddle dimensions
        const paddleWidth = wheelRadiusX * 0.3;
        const paddleHeight = wheelRadiusY * 0.4;

        // Calculate paddle position
        const paddleX = wheelX + cosAngle * wheelRadiusX * 0.8;
        const paddleY = wheelY + sinAngle * wheelRadiusY * 0.8;

        // Save context to restore after rotation
        ctx.save();
        ctx.translate(paddleX, paddleY);
        ctx.rotate(angle + Math.PI / 2); // Rotate perpendicular to spoke

        // Draw paddle rectangle
        ctx.fillStyle = "rgba(180, 160, 140, 0.9)";
        ctx.fillRect(
          -paddleWidth / 2,
          -paddleHeight / 2,
          paddleWidth,
          paddleHeight
        );
        ctx.strokeStyle = "rgba(60, 40, 30, 0.8)";
        ctx.lineWidth = 0.5;
        ctx.strokeRect(
          -paddleWidth / 2,
          -paddleHeight / 2,
          paddleWidth,
          paddleHeight
        );

        // Restore context
        ctx.restore();
      }
    }

    // Water splash effect at bottom of wheel
    ctx.fillStyle = "rgba(255, 255, 255, 0.3)";
    for (let i = 0; i < 5; i++) {
      const splashX =
        wheelX + Math.random() * wheelRadiusX * 0.5 - wheelRadiusX * 0.25;
      const splashY = wheelY + wheelRadiusY * 0.9;
      const splashSize = Math.random() * 4 + 2;

      ctx.beginPath();
      ctx.arc(splashX, splashY, splashSize, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  draw(ctx: CanvasRenderingContext2D, time: number, waveHeight: number) {
    // Calculate bobbing motion
    const bob = Math.sin(time * 1.5 + this.bobOffset) * 3;

    // Adjust y position based on wave height if provided
    const yPos =
      waveHeight !== undefined ? waveHeight - this.height / 2 : this.y + bob;

    // Save context state
    ctx.save();

    // Translate to boat position and apply slight rotation for bobbing effect
    ctx.translate(this.x + this.width / 2, yPos);
    ctx.rotate(Math.sin(time + this.bobOffset) * 0.05);

    // Draw boat hull
    ctx.fillStyle = this.color;

    // Define colors that might be needed for different boat types
    const cabinColor = "rgba(240, 240, 240, 0.9)";

    switch (this.boatType) {
      case 0: // Detailed sailboat
        // Hull with more detailed shape
        ctx.beginPath();
        ctx.moveTo(-this.width / 2, 0);
        // Create more realistic hull shape with keel
        ctx.bezierCurveTo(
          -this.width / 2,
          this.height / 2,
          -this.width / 4,
          this.height / 1.8,
          0,
          this.height / 2
        );
        ctx.bezierCurveTo(
          this.width / 4,
          this.height / 1.8,
          this.width / 2,
          this.height / 2,
          this.width / 2,
          0
        );
        ctx.closePath();
        ctx.fill();

        // Hull outline for definition
        ctx.strokeStyle = "rgba(0, 0, 0, 0.3)";
        ctx.lineWidth = 0.5;
        ctx.stroke();

        // Draw deck
        ctx.fillStyle = "rgba(240, 230, 210, 0.9)";
        ctx.beginPath();
        ctx.moveTo(-this.width / 2, 0);
        ctx.lineTo(-this.width / 2.5, -this.height / 8);
        ctx.lineTo(this.width / 2.5, -this.height / 8);
        ctx.lineTo(this.width / 2, 0);
        ctx.closePath();
        ctx.fill();

        // Draw mast
        ctx.strokeStyle = "#8B4513";
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(0, -this.height / 8);
        ctx.lineTo(0, -this.height * 1.2);
        ctx.stroke();

        // Draw boom
        ctx.strokeStyle = "#8B4513";
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.moveTo(0, -this.height * 0.3);
        ctx.lineTo(this.width / 2 + this.width / 10, -this.height * 0.3);
        ctx.stroke();

        // Draw main sail with curve
        ctx.fillStyle = this.sailColor;
        ctx.beginPath();
        ctx.moveTo(0, -this.height * 0.3); // Start at boom height
        ctx.lineTo(0, -this.height * 1.2); // Up to top of mast
        // Curved sail edge
        ctx.quadraticCurveTo(
          this.width / 3,
          -this.height * 0.7,
          this.width / 2 + this.width / 10,
          -this.height * 0.3
        );
        ctx.closePath();
        ctx.fill();

        // Sail details - seams
        ctx.strokeStyle = "rgba(255, 255, 255, 0.5)";
        ctx.lineWidth = 0.5;
        for (let i = 1; i < 4; i++) {
          ctx.beginPath();
          ctx.moveTo(0, -this.height * 0.3 - i * this.height * 0.2);
          ctx.quadraticCurveTo(
            this.width / 4,
            -this.height * 0.3 - i * this.height * 0.15,
            this.width / 3 + (this.width / 10) * (4 - i),
            -this.height * 0.3
          );
          ctx.stroke();
        }

        // Draw jib sail with curve
        ctx.fillStyle = this.sailColor;
        ctx.beginPath();
        ctx.moveTo(0, -this.height * 0.4); // Attach point on mast
        ctx.lineTo(0, -this.height * 0.9); // Up the mast
        // Curved front edge
        ctx.quadraticCurveTo(
          -this.width / 6,
          -this.height * 0.6,
          -this.width / 2.2,
          -this.height / 10
        );
        ctx.closePath();
        ctx.fill();

        // Jib sail seams
        ctx.beginPath();
        ctx.moveTo(0, -this.height * 0.65);
        ctx.quadraticCurveTo(
          -this.width / 8,
          -this.height * 0.5,
          -this.width / 3,
          -this.height / 8
        );
        ctx.stroke();

        // Rigging lines
        ctx.strokeStyle = "rgba(0, 0, 0, 0.4)";
        ctx.lineWidth = 0.5;
        // Forestay
        ctx.beginPath();
        ctx.moveTo(0, -this.height * 1.2);
        ctx.lineTo(-this.width / 2.2, -this.height / 10);
        ctx.stroke();
        // Backstay
        ctx.beginPath();
        ctx.moveTo(0, -this.height * 1.2);
        ctx.lineTo(this.width / 2.2, -this.height / 10);
        ctx.stroke();
        break;

      case 1: // Detailed fishing boat
        // Hull with more realistic shape
        ctx.beginPath();
        ctx.moveTo(-this.width / 2, 0);
        ctx.bezierCurveTo(
          -this.width / 2,
          this.height / 2.5,
          -this.width / 3,
          this.height / 2,
          0,
          this.height / 2
        );
        ctx.bezierCurveTo(
          this.width / 3,
          this.height / 2,
          this.width / 2,
          this.height / 2.5,
          this.width / 2,
          0
        );
        ctx.closePath();
        ctx.fill();

        // Hull outline
        ctx.strokeStyle = "rgba(0, 0, 0, 0.3)";
        ctx.lineWidth = 0.5;
        ctx.stroke();

        // Draw deck
        ctx.fillStyle = "rgba(220, 200, 180, 0.9)";
        ctx.beginPath();
        ctx.moveTo(-this.width / 2, 0);
        ctx.lineTo(-this.width / 2.2, -this.height / 10);
        ctx.lineTo(this.width / 2.2, -this.height / 10);
        ctx.lineTo(this.width / 2, 0);
        ctx.closePath();
        ctx.fill();

        // Draw cabin with windows
        ctx.fillStyle = cabinColor;

        // Main cabin
        ctx.beginPath();
        ctx.moveTo(-this.width / 3, -this.height / 10);
        ctx.lineTo(-this.width / 3, -this.height / 2);
        ctx.lineTo(this.width / 5, -this.height / 2);
        ctx.lineTo(this.width / 5, -this.height / 10);
        ctx.closePath();
        ctx.fill();

        // Cabin top
        ctx.fillStyle = "rgba(200, 200, 200, 0.9)";
        ctx.fillRect(
          -this.width / 3.2,
          -this.height / 2,
          this.width / 2.8,
          this.height / 10
        );

        // Windows
        ctx.fillStyle = "rgba(100, 180, 220, 0.7)";
        // Front window
        ctx.fillRect(
          -this.width / 3.5,
          -this.height / 2.5,
          this.width / 10,
          this.height / 8
        );
        // Side windows
        for (let i = 0; i < 2; i++) {
          ctx.fillRect(
            -this.width / 5 + (i * this.width) / 8,
            -this.height / 2.5,
            this.width / 12,
            this.height / 8
          );
        }

        // Window frames
        ctx.strokeStyle = "rgba(60, 60, 60, 0.8)";
        ctx.lineWidth = 0.8;
        ctx.strokeRect(
          -this.width / 3.5,
          -this.height / 2.5,
          this.width / 10,
          this.height / 8
        );
        for (let i = 0; i < 2; i++) {
          ctx.strokeRect(
            -this.width / 5 + (i * this.width) / 8,
            -this.height / 2.5,
            this.width / 12,
            this.height / 8
          );
        }

        // Draw fishing rod
        ctx.strokeStyle = "#8B4513";
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.moveTo(this.width / 3, -this.height / 10);
        ctx.lineTo(this.width / 2, -this.height * 0.9);
        ctx.stroke();

        // Fishing line
        ctx.strokeStyle = "rgba(255, 255, 255, 0.6)";
        ctx.lineWidth = 0.5;
        ctx.beginPath();
        ctx.moveTo(this.width / 2, -this.height * 0.9);
        ctx.quadraticCurveTo(
          this.width / 2 + 10,
          -this.height / 2,
          this.width / 2 + 15,
          this.height / 3
        );
        ctx.stroke();

        // Fishing float
        ctx.fillStyle = "rgba(255, 50, 50, 0.9)";
        ctx.beginPath();
        ctx.arc(this.width / 2 + 15, this.height / 3, 3, 0, Math.PI * 2);
        ctx.fill();

        // Radar/antenna
        ctx.strokeStyle = "rgba(80, 80, 80, 0.9)";
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(-this.width / 10, -this.height / 2);
        ctx.lineTo(-this.width / 10, -this.height * 0.7);
        ctx.stroke();

        // Radar dish
        ctx.beginPath();
        ctx.arc(-this.width / 10, -this.height * 0.7, 3, 0, Math.PI * 2);
        ctx.stroke();
        break;

      case 2: // Detailed yacht/sailboat
        // Hull with more realistic shape
        ctx.beginPath();
        ctx.moveTo(-this.width / 2, 0);
        // Sleeker hull shape
        ctx.bezierCurveTo(
          -this.width / 2,
          this.height / 3,
          -this.width / 4,
          this.height / 2.5,
          0,
          this.height / 2.5
        );
        ctx.bezierCurveTo(
          this.width / 4,
          this.height / 2.5,
          this.width / 2,
          this.height / 3,
          this.width / 2,
          0
        );
        ctx.closePath();
        ctx.fill();

        // Hull outline
        ctx.strokeStyle = "rgba(0, 0, 0, 0.3)";
        ctx.lineWidth = 0.5;
        ctx.stroke();

        // Draw deck
        ctx.fillStyle = "rgba(250, 240, 230, 0.9)";
        ctx.beginPath();
        ctx.moveTo(-this.width / 2, 0);
        ctx.lineTo(-this.width / 2.2, -this.height / 12);
        ctx.lineTo(this.width / 2.2, -this.height / 12);
        ctx.lineTo(this.width / 2, 0);
        ctx.closePath();
        ctx.fill();

        // Draw cockpit/cabin outline
        ctx.fillStyle = "rgba(240, 240, 240, 0.9)";
        ctx.beginPath();
        ctx.moveTo(-this.width / 4, -this.height / 12);
        ctx.lineTo(-this.width / 4, -this.height / 4);
        ctx.lineTo(this.width / 4, -this.height / 4);
        ctx.lineTo(this.width / 4, -this.height / 12);
        ctx.closePath();
        ctx.fill();

        // Cabin windows
        ctx.fillStyle = "rgba(100, 180, 220, 0.7)";
        for (let i = -1; i <= 1; i += 2) {
          ctx.beginPath();
          ctx.ellipse(
            (i * this.width) / 8,
            -this.height / 6,
            this.width / 16,
            this.height / 12,
            0,
            0,
            Math.PI * 2
          );
          ctx.fill();

          // Window frames
          ctx.strokeStyle = "rgba(60, 60, 60, 0.8)";
          ctx.lineWidth = 0.5;
          ctx.stroke();
        }

        // Draw mast
        ctx.strokeStyle = "#8B4513";
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(0, -this.height / 4);
        ctx.lineTo(0, -this.height * 1.3);
        ctx.stroke();

        // Draw boom
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.moveTo(0, -this.height * 0.4);
        ctx.lineTo(this.width / 2 + this.width / 8, -this.height * 0.4);
        ctx.stroke();

        // Draw main sail with curve
        ctx.fillStyle = this.sailColor;
        ctx.beginPath();
        ctx.moveTo(0, -this.height * 0.4); // Start at boom height
        ctx.lineTo(0, -this.height * 1.3); // Up to top of mast
        // Curved sail edge
        ctx.quadraticCurveTo(
          this.width / 3,
          -this.height * 0.8,
          this.width / 2 + this.width / 8,
          -this.height * 0.4
        );
        ctx.closePath();
        ctx.fill();

        // Sail details - seams
        ctx.strokeStyle = "rgba(255, 255, 255, 0.5)";
        ctx.lineWidth = 0.5;
        for (let i = 1; i < 5; i++) {
          ctx.beginPath();
          ctx.moveTo(0, -this.height * 0.4 - i * this.height * 0.18);
          ctx.quadraticCurveTo(
            this.width / 4,
            -this.height * 0.4 - i * this.height * 0.12,
            this.width / 3 + (this.width / 10) * (5 - i),
            -this.height * 0.4
          );
          ctx.stroke();
        }

        // Draw jib sail with curve
        ctx.fillStyle = this.sailColor;
        ctx.beginPath();
        ctx.moveTo(0, -this.height * 0.5); // Attach point on mast
        ctx.lineTo(0, -this.height * 1.1); // Up the mast
        // Curved front edge
        ctx.quadraticCurveTo(
          -this.width / 5,
          -this.height * 0.7,
          -this.width / 2,
          -this.height / 6
        );
        ctx.closePath();
        ctx.fill();

        // Jib sail seams
        ctx.beginPath();
        ctx.moveTo(0, -this.height * 0.8);
        ctx.quadraticCurveTo(
          -this.width / 8,
          -this.height * 0.6,
          -this.width / 3,
          -this.height / 5
        );
        ctx.stroke();

        // Rigging lines
        ctx.strokeStyle = "rgba(0, 0, 0, 0.4)";
        ctx.lineWidth = 0.5;
        // Forestay
        ctx.beginPath();
        ctx.moveTo(0, -this.height * 1.3);
        ctx.lineTo(-this.width / 2, -this.height / 6);
        ctx.stroke();
        // Backstay
        ctx.beginPath();
        ctx.moveTo(0, -this.height * 1.3);
        ctx.lineTo(this.width / 2, -this.height / 8);
        ctx.stroke();
        // Shrouds (side stays)
        ctx.beginPath();
        ctx.moveTo(0, -this.height * 1.2);
        ctx.lineTo(-this.width / 3, -this.height / 12);
        ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(0, -this.height * 1.2);
        ctx.lineTo(this.width / 3, -this.height / 12);
        ctx.stroke();
        break;

      case 3: // Luxury catamaran
        // Draw twin hulls
        for (let i = -1; i <= 1; i += 2) {
          ctx.fillStyle = this.color;
          ctx.beginPath();
          ctx.moveTo((i * this.width) / 3, 0);
          ctx.bezierCurveTo(
            (i * this.width) / 3,
            this.height / 4,
            (i * this.width) / 4,
            this.height / 3.5,
            (i * this.width) / 6,
            this.height / 3.5
          );
          ctx.bezierCurveTo(
            (i * this.width) / 10,
            this.height / 3.5,
            (i * this.width) / 12,
            this.height / 4,
            (i * this.width) / 12,
            0
          );
          ctx.closePath();
          ctx.fill();

          // Hull outline
          ctx.strokeStyle = "rgba(0, 0, 0, 0.3)";
          ctx.lineWidth = 0.5;
          ctx.stroke();
        }

        // Draw connecting deck/platform
        ctx.fillStyle = "rgba(250, 245, 240, 0.9)";
        ctx.beginPath();
        ctx.moveTo(-this.width / 3, -this.height / 15);
        ctx.lineTo(-this.width / 3, 0);
        ctx.lineTo(this.width / 3, 0);
        ctx.lineTo(this.width / 3, -this.height / 15);
        ctx.quadraticCurveTo(
          0,
          -this.height / 10,
          -this.width / 3,
          -this.height / 15
        );
        ctx.closePath();
        ctx.fill();

        // Deck outline
        ctx.strokeStyle = "rgba(60, 60, 60, 0.3)";
        ctx.lineWidth = 0.5;
        ctx.stroke();

        // Draw cabin structure
        ctx.fillStyle = "rgba(250, 250, 250, 0.9)";
        ctx.beginPath();
        ctx.roundRect(
          -this.width / 4,
          -this.height / 2,
          this.width / 2,
          this.height / 2.5,
          5
        );
        ctx.fill();
        ctx.strokeStyle = "rgba(60, 60, 60, 0.4)";
        ctx.lineWidth = 0.5;
        ctx.stroke();

        // Cabin windows
        ctx.fillStyle = "rgba(100, 200, 255, 0.6)";
        for (let i = -1; i <= 1; i += 0.8) {
          if (i === 0) continue; // Skip middle position
          ctx.beginPath();
          ctx.roundRect(
            (i * this.width) / 8,
            -this.height / 3,
            this.width / 12,
            this.height / 8,
            2
          );
          ctx.fill();
          ctx.strokeStyle = "rgba(60, 60, 60, 0.5)";
          ctx.lineWidth = 0.5;
          ctx.stroke();
        }

        // Front panoramic window
        ctx.beginPath();
        ctx.ellipse(
          0,
          -this.height / 3,
          this.width / 6,
          this.height / 10,
          0,
          0,
          Math.PI * 2
        );
        ctx.fill();
        ctx.strokeStyle = "rgba(60, 60, 60, 0.5)";
        ctx.lineWidth = 0.5;
        ctx.stroke();

        // Upper deck
        ctx.fillStyle = "rgba(240, 240, 240, 0.9)";
        ctx.beginPath();
        ctx.roundRect(
          -this.width / 4.5,
          -this.height / 2 - this.height / 20,
          this.width / 2.25,
          this.height / 20,
          3
        );
        ctx.fill();

        // Mast
        ctx.strokeStyle = "#8B4513";
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.moveTo(0, -this.height / 2);
        ctx.lineTo(0, -this.height * 1.2);
        ctx.stroke();

        // Sail (triangular)
        ctx.fillStyle = this.sailColor;
        ctx.beginPath();
        ctx.moveTo(0, -this.height / 2);
        ctx.lineTo(0, -this.height * 1.2);
        ctx.lineTo(this.width / 2, -this.height / 2);
        ctx.closePath();
        ctx.fill();

        // Sail seams
        ctx.strokeStyle = "rgba(255, 255, 255, 0.5)";
        ctx.lineWidth = 0.5;
        for (let i = 1; i < 4; i++) {
          ctx.beginPath();
          ctx.moveTo(0, -this.height / 2 - i * this.height * 0.15);
          ctx.lineTo((this.width / 2) * (1 - i / 4), -this.height / 2);
          ctx.stroke();
        }

        // Railings
        ctx.strokeStyle = "rgba(200, 200, 200, 0.8)";
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(-this.width / 3, -this.height / 15);
        ctx.lineTo(-this.width / 3, -this.height / 6);
        ctx.lineTo(this.width / 3, -this.height / 6);
        ctx.lineTo(this.width / 3, -this.height / 15);
        ctx.stroke();

        // Railing posts
        for (let i = -3; i <= 3; i++) {
          ctx.beginPath();
          ctx.moveTo((i * this.width) / 9, -this.height / 15);
          ctx.lineTo((i * this.width) / 9, -this.height / 6);
          ctx.stroke();
        }
        break;

      case 4: // Steamboat/riverboat
        // Main hull
        ctx.fillStyle = this.color;
        ctx.beginPath();
        ctx.moveTo(-this.width / 2, 0);
        ctx.bezierCurveTo(
          -this.width / 2,
          this.height / 3,
          -this.width / 3,
          this.height / 2.8,
          0,
          this.height / 2.8
        );
        ctx.bezierCurveTo(
          this.width / 3,
          this.height / 2.8,
          this.width / 2,
          this.height / 3,
          this.width / 2,
          0
        );
        ctx.closePath();
        ctx.fill();

        // Hull outline
        ctx.strokeStyle = "rgba(0, 0, 0, 0.3)";
        ctx.lineWidth = 0.5;
        ctx.stroke();

        // Main deck
        ctx.fillStyle = "rgba(230, 210, 190, 0.9)";
        ctx.beginPath();
        ctx.moveTo(-this.width / 2, -this.height / 20);
        ctx.lineTo(-this.width / 2.2, -this.height / 10);
        ctx.lineTo(this.width / 2.2, -this.height / 10);
        ctx.lineTo(this.width / 2, -this.height / 20);
        ctx.closePath();
        ctx.fill();

        // Lower cabin/structure
        ctx.fillStyle = "rgba(255, 250, 240, 0.9)";
        ctx.beginPath();
        ctx.moveTo(-this.width / 2.5, -this.height / 10);
        ctx.lineTo(-this.width / 2.5, -this.height / 3);
        ctx.lineTo(this.width / 2.5, -this.height / 3);
        ctx.lineTo(this.width / 2.5, -this.height / 10);
        ctx.closePath();
        ctx.fill();

        // Lower cabin outline
        ctx.strokeStyle = "rgba(60, 60, 60, 0.3)";
        ctx.lineWidth = 0.5;
        ctx.stroke();

        // Upper cabin/wheelhouse
        ctx.fillStyle = "rgba(255, 250, 240, 0.9)";
        ctx.beginPath();
        ctx.moveTo(-this.width / 4, -this.height / 3);
        ctx.lineTo(-this.width / 4, -this.height / 1.8);
        ctx.lineTo(this.width / 4, -this.height / 1.8);
        ctx.lineTo(this.width / 4, -this.height / 3);
        ctx.closePath();
        ctx.fill();

        // Upper cabin outline
        ctx.strokeStyle = "rgba(60, 60, 60, 0.3)";
        ctx.lineWidth = 0.5;
        ctx.stroke();

        // Windows - lower deck
        ctx.fillStyle = "rgba(100, 180, 220, 0.7)";
        for (let i = -2; i <= 2; i++) {
          ctx.beginPath();
          ctx.rect(
            (i * this.width) / 6,
            -this.height / 5,
            this.width / 14,
            this.height / 12
          );
          ctx.fill();
          ctx.strokeStyle = "rgba(60, 60, 60, 0.5)";
          ctx.lineWidth = 0.5;
          ctx.stroke();
        }

        // Windows - upper deck
        ctx.fillStyle = "rgba(100, 180, 220, 0.7)";
        for (let i = -1; i <= 1; i++) {
          if (i === 0) continue; // Skip middle
          ctx.beginPath();
          ctx.rect(
            (i * this.width) / 8,
            -this.height / 2.2,
            this.width / 16,
            this.height / 12
          );
          ctx.fill();
          ctx.strokeStyle = "rgba(60, 60, 60, 0.5)";
          ctx.lineWidth = 0.5;
          ctx.stroke();
        }

        // Front window (wheelhouse)
        ctx.beginPath();
        ctx.rect(
          -this.width / 10,
          -this.height / 2.2,
          this.width / 5,
          this.height / 12
        );
        ctx.fill();
        ctx.strokeStyle = "rgba(60, 60, 60, 0.5)";
        ctx.lineWidth = 0.5;
        ctx.stroke();

        // Smokestacks
        for (let i = -1; i <= 1; i += 2) {
          ctx.fillStyle = "rgba(80, 80, 80, 0.9)";
          ctx.beginPath();
          ctx.moveTo((i * this.width) / 6, -this.height / 1.8);

          // Base of smokestack
          ctx.lineTo(
            (i * this.width) / 6 - this.width / 16,
            -this.height / 1.8
          );
          ctx.lineTo(
            (i * this.width) / 6 - this.width / 16,
            -this.height * 0.9
          );
          ctx.lineTo(
            (i * this.width) / 6 - this.width / 12,
            -this.height * 0.85
          );
          ctx.lineTo(
            (i * this.width) / 6 + this.width / 12,
            -this.height * 0.85
          );
          ctx.lineTo(
            (i * this.width) / 6 + this.width / 16,
            -this.height * 0.9
          );
          ctx.lineTo(
            (i * this.width) / 6 + this.width / 16,
            -this.height / 1.8
          );
          ctx.closePath();
          ctx.fill();

          // Smokestack ring
          ctx.strokeStyle = "rgba(255, 220, 180, 0.8)";
          ctx.lineWidth = 1.5;
          ctx.beginPath();
          ctx.ellipse(
            (i * this.width) / 6,
            -this.height * 0.95,
            this.width / 20,
            this.width / 40,
            0,
            0,
            Math.PI * 2
          );
          ctx.stroke();
        }

        // Draw smoke from smokestacks
        this.drawSteamboatSmoke(ctx, time);

        // Draw animated paddlewheel
        this.drawPaddlewheel(ctx, time);

        // Railings
        ctx.strokeStyle = "rgba(255, 255, 255, 0.7)";
        ctx.lineWidth = 0.8;

        // Lower deck railings
        ctx.beginPath();
        ctx.moveTo(-this.width / 2.5, -this.height / 10);
        ctx.lineTo(-this.width / 2.5, -this.height / 6);
        ctx.lineTo(this.width / 2.5, -this.height / 6);
        ctx.lineTo(this.width / 2.5, -this.height / 10);
        ctx.stroke();

        // Upper deck railings
        ctx.beginPath();
        ctx.moveTo(-this.width / 4, -this.height / 3);
        ctx.lineTo(-this.width / 4, -this.height / 2.5);
        ctx.lineTo(this.width / 4, -this.height / 2.5);
        ctx.lineTo(this.width / 4, -this.height / 3);
        ctx.stroke();

        // Flag on top
        // Flag pole
        ctx.strokeStyle = "rgba(150, 150, 150, 0.9)";
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(0, -this.height / 1.8);
        ctx.lineTo(0, -this.height / 1.8 - this.height / 5);
        ctx.stroke();

        // Flag
        ctx.fillStyle = "rgba(220, 50, 50, 0.9)";
        ctx.beginPath();
        ctx.moveTo(0, -this.height / 1.8 - this.height / 5);
        ctx.lineTo(
          0 + this.width / 8,
          -this.height / 1.8 - this.height / 5 + this.height / 20
        );
        ctx.lineTo(0, -this.height / 1.8 - this.height / 5 + this.height / 10);
        ctx.closePath();
        ctx.fill();
        break;
    }

    // Restore context state
    ctx.restore();
  }
}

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
  sailBillowOffset: number; // For sail animation
  flagWaveOffset: number; // For flag animation
  splashOffsets: number[]; // For water splash animations
  passengers: {
    x: number, 
    y: number, 
    color: string, 
    clothingColor: string, 
    clothingType: number, // 0: casual, 1: formal, 2: swimwear, 3: sailor
    hasHat: boolean,
    hairColor: string,
    hairStyle: number, // 0: short, 1: medium, 2: long, 3: bald
    facialExpression: number, // 0: neutral, 1: happy, 2: surprised
    facialHair: boolean, // Whether the passenger has facial hair
    accessory: number // 0: none, 1: sunglasses, 2: regular glasses, 3: necklace
  }[]; // For passenger animations with clothing details and more human-like features
  hasIndonesianFlag: boolean; // Whether this boat has Indonesian flag

  constructor(
    canvas: HTMLCanvasElement,
    isDarkTheme: boolean,
    initialOffset: number = 0,
    verticalVariation: number = 0,
    waveIndex: number = 0 // Default to first wave
  ) {
    this.canvas = canvas;
    this.width = 200 + Math.random() * 40; // Smaller boats for better visibility
    this.height = this.width * 0.6;
    this.x = initialOffset;
    // The y position is only used as a fallback if wave height is not available
    // This should rarely be used since we're using wave heights for positioning
    this.y = (canvas.height / window.devicePixelRatio) * (0.6 + verticalVariation);
    this.speed = 5 + Math.random() * 15;
    this.bobOffset = Math.random() * Math.PI * 2;
    
    this.boatType = Math.floor(Math.random() * 7); // 0-6 for different boat types (including galley)
    
    this.waveIndex = waveIndex;
    this.sailBillowOffset = Math.random() * Math.PI * 2;
    this.flagWaveOffset = Math.random() * Math.PI * 2;
    // Make both luxury catamaran and galley have Indonesian flag
    this.hasIndonesianFlag = this.boatType === 3 || this.boatType === 6;
    
    // Initialize splash effects
    this.splashOffsets = [];
    for (let i = 0; i < 3; i++) {
      this.splashOffsets.push(Math.random() * Math.PI * 2);
    }
    
    // Initialize passengers with more diversity and quantity
    this.passengers = [];
    
    // Add passengers based on boat type
    if (this.boatType === 3) { // Luxury catamaran - more passengers
      const passengerCount = Math.floor(Math.random() * 4) + 5; // 5-8 passengers
      
      // Create a diverse group of passengers with varied positions and skin tones
      for (let i = 0; i < passengerCount; i++) {
        // Create more organized positioning on the catamaran
        let xPos, yPos;
        
        if (i < 3) {
          // Front deck passengers
          xPos = (i - 1) * (this.width / 8);
          yPos = -this.height * 0.15;
        } else if (i < 6) {
          // Upper deck passengers
          xPos = ((i - 3) - 1) * (this.width / 8);
          yPos = -this.height * 0.45;
        } else {
          // Random positions for remaining passengers
          xPos = (Math.random() - 0.5) * this.width * 0.4;
          yPos = -this.height * (0.2 + Math.random() * 0.3);
        }
        
        // Create diverse skin tones
        const skinToneType = Math.floor(Math.random() * 5); // 0-4 different skin tone types
        let skinTone = `rgba(${190 + Math.random() * 30}, ${140 + Math.random() * 30}, ${100 + Math.random() * 30}, 0.9)`; // Default medium tone
        
        switch (skinToneType) {
          case 0: // Light
            skinTone = `rgba(${220 + Math.random() * 35}, ${190 + Math.random() * 30}, ${170 + Math.random() * 30}, 0.9)`;
            break;
          case 1: // Medium
            skinTone = `rgba(${190 + Math.random() * 30}, ${140 + Math.random() * 30}, ${100 + Math.random() * 30}, 0.9)`;
            break;
          case 2: // Tan
            skinTone = `rgba(${170 + Math.random() * 30}, ${120 + Math.random() * 30}, ${80 + Math.random() * 30}, 0.9)`;
            break;
          case 3: // Brown
            skinTone = `rgba(${110 + Math.random() * 30}, ${75 + Math.random() * 25}, ${50 + Math.random() * 20}, 0.9)`;
            break;
          case 4: // Dark
            skinTone = `rgba(${60 + Math.random() * 30}, ${40 + Math.random() * 20}, ${30 + Math.random() * 15}, 0.9)`;
            break;
        }
        
        this.passengers.push({
          x: xPos,
          y: yPos,
          color: skinTone,
          clothingColor: `rgba(${190 + Math.random() * 30}, ${140 + Math.random() * 30}, ${100 + Math.random() * 30}, 0.9)`,
          clothingType: Math.floor(Math.random() * 4),
          hasHat: Math.random() < 0.5,
          hairColor: `rgba(${150 + Math.random() * 100}, ${100 + Math.random() * 100}, ${50 + Math.random() * 50}, 0.9)`,
          hairStyle: Math.floor(Math.random() * 4),
          facialExpression: Math.floor(Math.random() * 3),
          facialHair: Math.random() < 0.5,
          accessory: Math.floor(Math.random() * 4)
        });
      }
    } else if (this.boatType === 4) { // Steamboat
      const passengerCount = Math.floor(Math.random() * 3) + 3; // 3-5 passengers
      
      for (let i = 0; i < passengerCount; i++) {
        // More organized positioning on the steamboat
        let xPos, yPos;
        
        if (i < 2) {
          // Front deck passengers
          xPos = (i - 0.5) * (this.width / 6);
          yPos = -this.height * 0.15;
        } else {
          // Upper deck passengers
          xPos = ((i - 2) - 0.5) * (this.width / 6);
          yPos = -this.height * 0.35;
        }
        
        // Create diverse skin tones
        const skinToneType = Math.floor(Math.random() * 5); // 0-4 different skin tone types
        let skinTone = `rgba(${190 + Math.random() * 30}, ${140 + Math.random() * 30}, ${100 + Math.random() * 30}, 0.9)`; // Default medium tone
        
        switch (skinToneType) {
          case 0: // Light
            skinTone = `rgba(${220 + Math.random() * 35}, ${190 + Math.random() * 30}, ${170 + Math.random() * 30}, 0.9)`;
            break;
          case 1: // Medium
            skinTone = `rgba(${190 + Math.random() * 30}, ${140 + Math.random() * 30}, ${100 + Math.random() * 30}, 0.9)`;
            break;
          case 2: // Tan
            skinTone = `rgba(${170 + Math.random() * 30}, ${120 + Math.random() * 30}, ${80 + Math.random() * 30}, 0.9)`;
            break;
          case 3: // Brown
            skinTone = `rgba(${110 + Math.random() * 30}, ${75 + Math.random() * 25}, ${50 + Math.random() * 20}, 0.9)`;
            break;
          case 4: // Dark
            skinTone = `rgba(${60 + Math.random() * 30}, ${40 + Math.random() * 20}, ${30 + Math.random() * 15}, 0.9)`;
            break;
        }
        
        this.passengers.push({
          x: xPos,
          y: yPos,
          color: skinTone,
          clothingColor: `rgba(${190 + Math.random() * 30}, ${140 + Math.random() * 30}, ${100 + Math.random() * 30}, 0.9)`,
          clothingType: Math.floor(Math.random() * 4),
          hasHat: Math.random() < 0.5,
          hairColor: `rgba(${150 + Math.random() * 100}, ${100 + Math.random() * 100}, ${50 + Math.random() * 50}, 0.9)`,
          hairStyle: Math.floor(Math.random() * 4),
          facialExpression: Math.floor(Math.random() * 3),
          facialHair: Math.random() < 0.5,
          accessory: Math.floor(Math.random() * 4)
        });
      }
    } else if (this.boatType === 5) { // Pirate ship - add some pirates
      const pirateCount = Math.floor(Math.random() * 3) + 2; // 2-4 pirates
      
      for (let i = 0; i < pirateCount; i++) {
        // Position pirates around the ship
        let xPos, yPos;
        
        if (i === 0) {
          // Captain at the helm
          xPos = -this.width / 5;
          yPos = -this.height * 0.3;
        } else {
          // Crew members
          xPos = (Math.random() - 0.5) * this.width * 0.4;
          yPos = -this.height * (0.15 + Math.random() * 0.15);
        }
        
        // Pirate skin tones - tend toward tanned from being at sea
        const skinTone = `rgba(${160 + Math.random() * 40}, ${110 + Math.random() * 30}, ${70 + Math.random() * 30}, 0.9)`;
        
        this.passengers.push({
          x: xPos,
          y: yPos,
          color: skinTone,
          clothingColor: `rgba(${160 + Math.random() * 40}, ${110 + Math.random() * 30}, ${70 + Math.random() * 30}, 0.9)`,
          clothingType: Math.floor(Math.random() * 4),
          hasHat: Math.random() < 0.5,
          hairColor: `rgba(${150 + Math.random() * 100}, ${100 + Math.random() * 100}, ${50 + Math.random() * 50}, 0.9)`,
          hairStyle: Math.floor(Math.random() * 4),
          facialExpression: Math.floor(Math.random() * 3),
          facialHair: Math.random() < 0.5,
          accessory: Math.floor(Math.random() * 4)
        });
      }
    }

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
        { hull: "rgba(100, 110, 130, 0.85)", sail: "rgba(160, 170, 190, 0.9)" },
        // Pirate ship
        { hull: "rgba(70, 40, 20, 0.85)", sail: "rgba(180, 180, 200, 0.9)" },
        // Galley ship
        { hull: "rgba(90, 65, 35, 0.85)", sail: "rgba(200, 190, 160, 0.9)" }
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
        { hull: "rgba(80, 90, 110, 0.85)", sail: "rgba(150, 160, 180, 0.9)" },
        // Pirate ship
        { hull: "rgba(50, 30, 15, 0.85)", sail: "rgba(200, 200, 210, 0.9)" },
        // Galley ship
        { hull: "rgba(75, 50, 25, 0.85)", sail: "rgba(220, 210, 180, 0.9)" }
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
      // We don't need to reset vertical position anymore as it's determined by waves
      // But keep a fallback in case wave height is not available for some reason
      this.y = (this.canvas.height / window.devicePixelRatio) * 0.6;
      
      // Randomize passenger positions for next pass
      if (this.passengers.length > 0) {
        this.passengers.forEach(passenger => {
          passenger.x = (Math.random() - 0.5) * this.width * 0.5;
          passenger.y = -this.height * (0.2 + Math.random() * 0.2);
        });
      }
    }
    
    // Update splash animations
    for (let i = 0; i < this.splashOffsets.length; i++) {
      this.splashOffsets[i] += 0.03 + Math.random() * 0.02;
      if (this.splashOffsets[i] > Math.PI * 2) {
        this.splashOffsets[i] -= Math.PI * 2;
      }
    }
  }

  // Helper method to draw enhanced smoke for steamboat
  drawSteamboatSmoke(ctx: CanvasRenderingContext2D, time: number) {
    for (let i = -1; i <= 1; i += 2) {
      // Smoke base position
      const smokeBaseY = -this.height * 0.85;
      const smokeBaseX = (i * this.width) / 6;

      // Multiple smoke puffs with gradient
      for (let j = 1; j <= 4; j++) {
        const puffSize = (this.width / 15) * j * 0.8;
        const yOffset = (j * this.height) / 6;
        const opacity = 0.3 - (j * 0.05);
        
        // Create radial gradient for more realistic smoke
        const gradient = ctx.createRadialGradient(
          smokeBaseX + Math.sin(time * 0.5 + j) * 5,
          smokeBaseY - yOffset,
          0,
          smokeBaseX + Math.sin(time * 0.5 + j) * 5,
          smokeBaseY - yOffset,
          puffSize
        );
        
        gradient.addColorStop(0, `rgba(255, 255, 255, ${opacity})`);
        gradient.addColorStop(0.5, `rgba(220, 220, 220, ${opacity * 0.7})`);
        gradient.addColorStop(1, `rgba(200, 200, 200, ${opacity * 0.3})`);
        
        ctx.fillStyle = gradient;
        ctx.beginPath();
        ctx.arc(
          smokeBaseX + Math.sin(time * 0.5 + j) * 5,
          smokeBaseY - yOffset - Math.sin(time * 0.3 + j) * 3, // Add vertical movement
          puffSize,
          0,
          Math.PI * 2
        );
        ctx.fill();
      }
    }
  }
  
  // Helper method to draw water splashes
  drawWaterSplashes(ctx: CanvasRenderingContext2D, time: number) {
    // Use time to animate splash positions
    const splashTime = time * 0.5;
    ctx.fillStyle = "rgba(255, 255, 255, 0.4)";
    
    // Draw splashes on both sides of the boat
    for (let side = -1; side <= 1; side += 2) {
      for (let i = 0; i < this.splashOffsets.length; i++) {
        const splashPhase = this.splashOffsets[i] + splashTime;
        const splashX = (side * this.width / 2.2) + Math.cos(splashPhase) * 5;
        const splashY = Math.sin(splashPhase * 2) * 3;
        const splashSize = 2 + Math.sin(splashPhase) * 2;
        
        // Draw splash droplet
        ctx.beginPath();
        ctx.arc(splashX, splashY, splashSize, 0, Math.PI * 2);
        ctx.fill();
        
        // Draw smaller splash particles
        for (let j = 0; j < 2; j++) {
          const particleX = splashX + Math.cos(splashPhase * 3 + j) * 4;
          const particleY = splashY - 2 - Math.sin(splashPhase * 2 + j) * 3;
          const particleSize = 1 + Math.random();
          
          ctx.beginPath();
          ctx.arc(particleX, particleY, particleSize, 0, Math.PI * 2);
          ctx.fill();
        }
      }
    }
  }
  
  // Helper method to draw Indonesian flag (red and white) - completely redesigned for stability
  drawIndonesianFlag(ctx: CanvasRenderingContext2D, time: number, x: number, y: number, width: number, height: number) {
    // Save context to restore later
    ctx.save();
    
    const flagPoleWidth = 2;
    
    // Draw flag pole (thicker and more visible)
    ctx.strokeStyle = "rgba(100, 100, 100, 1.0)";
    ctx.lineWidth = flagPoleWidth;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(x, y - height * 1.3);
    ctx.stroke();
    
    // Calculate flag dimensions
    const flagTopY = y - height * 1.3;
    const flagHeight = height;
    
    // Create wave effect parameters
    const waveAmplitude = height * 0.08; // Reduced wave amplitude for stability
    const waveFrequency = 1.2; // Wave frequency
    
    // Draw the flag rectangle first (as background)
    ctx.fillStyle = "rgba(255, 255, 255, 1.0)";
    
    // Create wavy flag path
    ctx.beginPath();
    
    // Top-left corner
    ctx.moveTo(x, flagTopY);
    
    // Top edge with waves
    for (let i = 0; i <= 10; i++) {
      const waveX = x + (i * width / 10);
      const waveY = flagTopY + Math.sin(time * waveFrequency + this.flagWaveOffset + i * 0.5) * waveAmplitude;
      ctx.lineTo(waveX, waveY);
    }
    
    // Right edge
    const rightEdgeX = x + width;
    const rightEdgeBottomY = flagTopY + flagHeight + Math.sin(time * waveFrequency + this.flagWaveOffset + 10 * 0.5) * waveAmplitude;
    ctx.lineTo(rightEdgeX, rightEdgeBottomY);
    
    // Bottom edge with waves (reverse direction)
    for (let i = 10; i >= 0; i--) {
      const waveX = x + (i * width / 10);
      const waveY = flagTopY + flagHeight + Math.sin(time * waveFrequency + this.flagWaveOffset + i * 0.5) * waveAmplitude;
      ctx.lineTo(waveX, waveY);
    }
    
    // Close path
    ctx.closePath();
    
    // Fill with white (base color)
    ctx.fill();
    
    // Now draw the red top half
    // Save context for clipping
    ctx.save();
    
    // Create clip path for top half with same wave pattern
    ctx.beginPath();
    
    // Top-left corner
    ctx.moveTo(x, flagTopY);
    
    // Top edge with waves
    for (let i = 0; i <= 10; i++) {
      const waveX = x + (i * width / 10);
      const waveY = flagTopY + Math.sin(time * waveFrequency + this.flagWaveOffset + i * 0.5) * waveAmplitude;
      ctx.lineTo(waveX, waveY);
    }
    
    // Right edge to middle
    ctx.lineTo(rightEdgeX, flagTopY + flagHeight/2);
    
    // Straight line back to middle left
    ctx.lineTo(x, flagTopY + flagHeight/2);
    
    // Close path
    ctx.closePath();
    
    // Create clip for top half
    ctx.clip();
    
    // Fill the red top half
    ctx.fillStyle = "rgb(255, 0, 0)"; // Pure red
    ctx.fillRect(x - 5, flagTopY - 5, width + 10, flagHeight + 10); // Extend beyond borders to ensure full coverage
    
    // Restore context after red half
    ctx.restore();
    
    // Draw flag outline
    ctx.beginPath();
    
    // Retrace the entire flag path
    // Top-left corner
    ctx.moveTo(x, flagTopY);
    
    // Top edge with waves
    for (let i = 0; i <= 10; i++) {
      const waveX = x + (i * width / 10);
      const waveY = flagTopY + Math.sin(time * waveFrequency + this.flagWaveOffset + i * 0.5) * waveAmplitude;
      ctx.lineTo(waveX, waveY);
    }
    
    // Right edge
    ctx.lineTo(rightEdgeX, rightEdgeBottomY);
    
    // Bottom edge with waves (reverse direction)
    for (let i = 10; i >= 0; i--) {
      const waveX = x + (i * width / 10);
      const waveY = flagTopY + flagHeight + Math.sin(time * waveFrequency + this.flagWaveOffset + i * 0.5) * waveAmplitude;
      ctx.lineTo(waveX, waveY);
    }
    
    // Close path
    ctx.closePath();
    
    // Draw outline
    ctx.strokeStyle = "rgba(0, 0, 0, 0.3)";
    ctx.lineWidth = 0.7;
    ctx.stroke();
    
    // Draw dividing line between red and white
    ctx.beginPath();
    ctx.moveTo(x, flagTopY + flagHeight/2);
    ctx.lineTo(x + width, flagTopY + flagHeight/2);
    ctx.strokeStyle = "rgba(0, 0, 0, 0.2)";
    ctx.lineWidth = 0.5;
    ctx.stroke();
    
    // Restore final context
    ctx.restore();
  }
  
  // Helper method to draw animated flag
  drawAnimatedFlag(ctx: CanvasRenderingContext2D, time: number, x: number, y: number, width: number, height: number, color: string) {
    const flagPoleWidth = 1;
    
    // Draw flag pole
    ctx.strokeStyle = "rgba(150, 150, 150, 0.9)";
    ctx.lineWidth = flagPoleWidth;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(x, y - height * 1.2);
    ctx.stroke();
    
    // Draw waving flag
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.moveTo(x, y - height * 1.2); // Top of pole
    
    // Create wavy flag shape
    for (let i = 1; i <= 10; i++) {
      const waveX = x + (i * width / 10);
      const waveY = y - height * 1.2 + Math.sin(time * 2 + this.flagWaveOffset + i * 0.5) * (height * 0.15);
      ctx.lineTo(waveX, waveY);
    }
    
    // Bottom edge of flag with waves
    for (let i = 10; i >= 1; i--) {
      const waveX = x + (i * width / 10);
      const waveY = y - height + Math.sin(time * 2 + this.flagWaveOffset + i * 0.5) * (height * 0.15);
      ctx.lineTo(waveX, waveY);
    }
    
    ctx.closePath();
    ctx.fill();
    
    // Flag highlights/shadow
    ctx.strokeStyle = "rgba(255, 255, 255, 0.3)";
    ctx.lineWidth = 0.5;
    ctx.beginPath();
    for (let i = 1; i <= 10; i += 3) {
      const startX = x + (i * width / 10);
      const startY = y - height * 1.2 + Math.sin(time * 2 + this.flagWaveOffset + i * 0.5) * (height * 0.15);
      const endX = x + (i * width / 10);
      const endY = y - height + Math.sin(time * 2 + this.flagWaveOffset + i * 0.5) * (height * 0.15);
      
      ctx.moveTo(startX, startY);
      ctx.lineTo(endX, endY);
    }
    ctx.stroke();
  }
  
  // Helper method to draw animated oars for galley
  drawGalleyOars(ctx: CanvasRenderingContext2D, time: number, hullWidth: number, hullHeight: number) {
    const oarCount = 8; // Number of oars on each side
    const oarLength = hullWidth * 0.4; // Length of each oar
    const oarWidth = hullHeight * 0.02; // Width of each oar
    
    // Draw oars on both sides of the galley
    for (let side = -1; side <= 1; side += 2) {
      for (let i = 0; i < oarCount; i++) {
        // Position oars along the hull
        const oarX = (i - oarCount/2 + 0.5) * (hullWidth * 0.7 / oarCount);
        const oarY = -hullHeight * 0.05;
        
        // Calculate oar angle based on time for rowing animation
        const baseAngle = side > 0 ? Math.PI * 0.4 : Math.PI * 0.6; // Base angle depends on side
        const oarPhase = time * 1.5 + i * (Math.PI / oarCount);
        const oarAngle = baseAngle + Math.sin(oarPhase) * 0.15; // Rowing motion
        
        // Calculate oar tip position
        const oarTipX = oarX + Math.cos(oarAngle) * oarLength * side;
        const oarTipY = oarY + Math.sin(oarAngle) * oarLength;
        
        // Draw oar shaft
        ctx.strokeStyle = "rgba(160, 140, 110, 0.9)";
        ctx.lineWidth = oarWidth;
        ctx.beginPath();
        ctx.moveTo(oarX, oarY);
        ctx.lineTo(oarTipX, oarTipY);
        ctx.stroke();
        
        // Draw oar blade
        const bladeWidth = oarWidth * 2.5;
        const bladeLength = oarLength * 0.2;
        
        // Calculate blade angle (perpendicular to oar shaft)
        const bladeAngle = oarAngle + Math.PI/2;
        
        // Draw blade as a rectangle
        ctx.save();
        ctx.translate(oarTipX, oarTipY);
        ctx.rotate(bladeAngle);
        ctx.fillStyle = "rgba(200, 190, 170, 0.9)";
        ctx.fillRect(-bladeWidth/2, -bladeLength/2, bladeWidth, bladeLength);
        ctx.strokeStyle = "rgba(120, 100, 80, 0.8)";
        ctx.lineWidth = 0.5;
        ctx.strokeRect(-bladeWidth/2, -bladeLength/2, bladeWidth, bladeLength);
        ctx.restore();
        
        // Draw water splash where oar hits water
        if (Math.sin(oarPhase) > 0.7) {
          ctx.fillStyle = "rgba(255, 255, 255, 0.5)";
          const splashSize = 1 + Math.random() * 2;
          ctx.beginPath();
          ctx.arc(oarTipX, oarTipY, splashSize, 0, Math.PI * 2);
          ctx.fill();
          
          // Additional splash particles
          for (let j = 0; j < 2; j++) {
            const particleX = oarTipX + (Math.random() - 0.5) * 5;
            const particleY = oarTipY + (Math.random() - 0.5) * 3;
            const particleSize = 0.5 + Math.random() * 1;
            
            ctx.beginPath();
            ctx.arc(particleX, particleY, particleSize, 0, Math.PI * 2);
            ctx.fill();
          }
        }
      }
    }
  }
  
  // Helper method to draw passengers with detailed clothing
  drawPassengers(ctx: CanvasRenderingContext2D, time: number) {
    this.passengers.forEach((passenger, index) => {
      // Slight bobbing motion for passengers
      const bobY = Math.sin(time * 1.2 + index) * 1;
      
      // Draw passenger with more human-like details
      ctx.fillStyle = passenger.color;
      
      // Head
      ctx.beginPath();
      ctx.arc(passenger.x, passenger.y + bobY, this.width / 25, 0, Math.PI * 2);
      ctx.fill();
      
      // Face details
      const faceDetailColor = "rgba(40, 30, 20, 0.7)";
      
      // Eyes
      ctx.fillStyle = faceDetailColor;
      const eyeSize = this.width / 100;
      const eyeY = passenger.y + bobY - this.width / 80;
      
      // Left eye
      ctx.beginPath();
      ctx.ellipse(
        passenger.x - this.width / 60, 
        eyeY, 
        eyeSize, 
        eyeSize * 1.2, 
        0, 0, Math.PI * 2
      );
      ctx.fill();
      
      // Right eye
      ctx.beginPath();
      ctx.ellipse(
        passenger.x + this.width / 60, 
        eyeY, 
        eyeSize, 
        eyeSize * 1.2, 
        0, 0, Math.PI * 2
      );
      ctx.fill();
      
      // Mouth - sometimes smiling
      ctx.strokeStyle = faceDetailColor;
      ctx.lineWidth = this.width / 150;
      ctx.beginPath();
      
      const mouthY = passenger.y + bobY + this.width / 60;
      const smileAmount = Math.sin(time * 0.5 + index * 3) > 0 ? 1 : -0.2;
      
      ctx.arc(
        passenger.x, 
        mouthY, 
        this.width / 80, 
        Math.PI * 0.2, 
        Math.PI * 0.8, 
        smileAmount < 0
      );
      ctx.stroke();
      
      // Hair
      ctx.fillStyle = `rgba(${30 + Math.random() * 20}, ${20 + Math.random() * 20}, ${10 + Math.random() * 20}, 0.8)`;
      ctx.beginPath();
      ctx.arc(
        passenger.x, 
        passenger.y + bobY - this.width / 50, 
        this.width / 22, 
        Math.PI, 
        Math.PI * 2
      );
      ctx.fill();
      
      // Draw hat if passenger has one
      if (passenger.hasHat) {
        // Hat based on clothing type
        const hatColor = passenger.clothingType === 3 ? 
          "rgba(250, 250, 250, 0.9)" : // Sailor hat
          `rgba(${50 + Math.random() * 150}, ${50 + Math.random() * 150}, ${50 + Math.random() * 150}, 0.9)`;
          
        ctx.fillStyle = hatColor;
        ctx.beginPath();
        
        if (passenger.clothingType === 3) {
          // Sailor hat
          ctx.ellipse(
            passenger.x,
            passenger.y + bobY - this.width / 20,
            this.width / 20,
            this.width / 40,
            0, 0, Math.PI * 2
          );
        } else {
          // Regular hat
          ctx.arc(
            passenger.x,
            passenger.y + bobY - this.width / 25,
            this.width / 20,
            Math.PI, 0, true
          );
        }
        
        ctx.fill();
      }
      
      // Body - with clothing color based on type
      let clothingColor = passenger.clothingColor;
      
      // Adjust color based on clothing type
      switch (passenger.clothingType) {
        case 0: // Casual - keep original
          break;
        case 1: // Formal - darker colors
          clothingColor = "rgba(50, 50, 60, 0.9)";
          break;
        case 2: // Swimwear - bright colors
          clothingColor = `rgba(${150 + Math.random() * 105}, ${150 + Math.random() * 105}, ${Math.random() * 100}, 0.9)`;
          break;
        case 3: // Sailor - navy blue
          clothingColor = "rgba(20, 40, 90, 0.9)";
          break;
      }
      
      // Torso with clothing
      ctx.fillStyle = clothingColor;
      ctx.beginPath();
      ctx.ellipse(
        passenger.x, 
        passenger.y + this.width / 20 + bobY, 
        this.width / 30, 
        this.width / 15, 
        0, 0, Math.PI * 2
      );
      ctx.fill();
      
      // Neck
      ctx.fillStyle = passenger.color;
      ctx.beginPath();
      ctx.rect(
        passenger.x - this.width / 100,
        passenger.y + this.width / 40 + bobY,
        this.width / 50,
        this.width / 40
      );
      ctx.fill();
      
      // Legs with pants color based on clothing type
      let pantsColor;
      
      switch (passenger.clothingType) {
        case 0: // Casual - blue jeans
          pantsColor = "rgba(40, 70, 120, 0.9)";
          break;
        case 1: // Formal - dark pants
          pantsColor = "rgba(40, 40, 50, 0.9)";
          break;
        case 2: // Swimwear - shorts (skin color)
          pantsColor = passenger.color;
          break;
        case 3: // Sailor - white pants
          pantsColor = "rgba(250, 250, 250, 0.9)";
          break;
        default:
          pantsColor = "rgba(80, 80, 100, 0.9)";
      }
      
      ctx.fillStyle = pantsColor;
      
      // Left leg
      ctx.beginPath();
      ctx.rect(
        passenger.x - this.width / 40,
        passenger.y + this.width / 15 + bobY,
        this.width / 80,
        passenger.clothingType === 2 ? this.width / 40 : this.width / 20 // Shorter for swimwear
      );
      ctx.fill();
      
      // Right leg
      ctx.beginPath();
      ctx.rect(
        passenger.x + this.width / 80,
        passenger.y + this.width / 15 + bobY,
        this.width / 80,
        passenger.clothingType === 2 ? this.width / 40 : this.width / 20 // Shorter for swimwear
      );
      ctx.fill();
      
      // Arms - one or both arms may be waving
      ctx.strokeStyle = passenger.color;
      ctx.lineWidth = this.width / 50;
      
      // Left arm (always down or slightly angled)
      const leftArmAngle = Math.PI / 2 + Math.sin(time + index) * 0.2;
      const leftArmLength = this.width / 25;
      
      ctx.beginPath();
      ctx.moveTo(passenger.x - this.width / 40, passenger.y + this.width / 25 + bobY);
      ctx.lineTo(
        passenger.x - this.width / 40 + Math.cos(leftArmAngle) * leftArmLength,
        passenger.y + this.width / 25 + bobY + Math.sin(leftArmAngle) * leftArmLength
      );
      ctx.stroke();
      
      // Right arm (may be waving)
      const isWaving = Math.sin(time + index * 5) > 0.7;
      const rightArmAngle = isWaving 
        ? -Math.PI / 4 + Math.sin(time * 3 + index) * 0.5 
        : Math.PI / 2 - Math.sin(time + index) * 0.2;
      const rightArmLength = this.width / 25;
      
      ctx.beginPath();
      ctx.moveTo(passenger.x + this.width / 40, passenger.y + this.width / 25 + bobY);
      ctx.lineTo(
        passenger.x + this.width / 40 + Math.cos(rightArmAngle) * rightArmLength,
        passenger.y + this.width / 25 + bobY + Math.sin(rightArmAngle) * rightArmLength
      );
      ctx.stroke();
      
      // Add clothing details based on type
      if (passenger.clothingType === 0) { // Casual - shirt collar
        ctx.strokeStyle = "rgba(255, 255, 255, 0.7)";
        ctx.lineWidth = this.width / 200;
        ctx.beginPath();
        ctx.moveTo(passenger.x - this.width / 60, passenger.y + this.width / 30 + bobY);
        ctx.lineTo(passenger.x, passenger.y + this.width / 25 + bobY);
        ctx.lineTo(passenger.x + this.width / 60, passenger.y + this.width / 30 + bobY);
        ctx.stroke();
      }
      else if (passenger.clothingType === 1) { // Formal - tie
        ctx.fillStyle = `rgba(${180 + Math.random() * 75}, ${Math.random() * 100}, ${Math.random() * 100}, 0.9)`;
        ctx.beginPath();
        ctx.moveTo(passenger.x, passenger.y + this.width / 30 + bobY);
        ctx.lineTo(passenger.x - this.width / 120, passenger.y + this.width / 15 + bobY);
        ctx.lineTo(passenger.x, passenger.y + this.width / 12 + bobY);
        ctx.lineTo(passenger.x + this.width / 120, passenger.y + this.width / 15 + bobY);
        ctx.closePath();
        ctx.fill();
      }
      else if (passenger.clothingType === 2) { // Swimwear - sunglasses
        ctx.fillStyle = "rgba(40, 40, 40, 0.9)";
        ctx.beginPath();
        ctx.roundRect(
          passenger.x - this.width / 50,
          passenger.y + bobY - this.width / 70,
          this.width / 25,
          this.width / 100,
          this.width / 200
        );
        ctx.fill();
      }
      else if (passenger.clothingType === 3) { // Sailor - white collar
        ctx.fillStyle = "rgba(250, 250, 250, 0.9)";
        ctx.beginPath();
        ctx.moveTo(passenger.x - this.width / 25, passenger.y + this.width / 30 + bobY);
        ctx.lineTo(passenger.x, passenger.y + this.width / 20 + bobY);
        ctx.lineTo(passenger.x + this.width / 25, passenger.y + this.width / 30 + bobY);
        ctx.closePath();
        ctx.fill();
        
        // Blue stripes
        ctx.strokeStyle = "rgba(20, 40, 90, 0.9)";
        ctx.lineWidth = this.width / 200;
        ctx.beginPath();
        ctx.moveTo(passenger.x - this.width / 30, passenger.y + this.width / 25 + bobY);
        ctx.lineTo(passenger.x + this.width / 30, passenger.y + this.width / 25 + bobY);
        ctx.stroke();
      }
    });
  }
  
  // Helper method to draw different hat styles
  drawHat(ctx: CanvasRenderingContext2D, passenger: {x: number, y: number, clothingType: number}, bobY: number) {
    const hatType = passenger.clothingType === 3 ? 0 : Math.floor(Math.random() * 3); // Sailors always get sailor hats
    
    switch (hatType) {
      case 0: // Sailor hat or captain hat
        if (passenger.clothingType === 3) {
          // Sailor hat (white flat top)
          ctx.fillStyle = "rgba(250, 250, 250, 0.9)";
          ctx.beginPath();
          ctx.ellipse(
            passenger.x,
            passenger.y + bobY - this.width / 20,
            this.width / 20,
            this.width / 40,
            0, 0, Math.PI * 2
          );
          ctx.fill();
          
          // Hat band
          ctx.fillStyle = "rgba(30, 50, 100, 0.9)";
          ctx.beginPath();
          ctx.rect(
            passenger.x - this.width / 25,
            passenger.y + bobY - this.width / 20 - this.width / 60,
            this.width / 12.5,
            this.width / 60
          );
          ctx.fill();
        } else {
          // Captain/fancy hat
          ctx.fillStyle = "rgba(40, 40, 50, 0.9)";
          ctx.beginPath();
          ctx.ellipse(
            passenger.x,
            passenger.y + bobY - this.width / 20,
            this.width / 18,
            this.width / 45,
            0, 0, Math.PI * 2
          );
          ctx.fill();
          
          // Hat top
          ctx.beginPath();
          ctx.rect(
            passenger.x - this.width / 40,
            passenger.y + bobY - this.width / 15,
            this.width / 20,
            -this.width / 30
          );
          ctx.fill();
        }
        break;
        
      case 1: // Sun hat
        ctx.fillStyle = "rgba(220, 190, 140, 0.9)";
        ctx.beginPath();
        ctx.ellipse(
          passenger.x,
          passenger.y + bobY - this.width / 30,
          this.width / 18,
          this.width / 45,
          0, 0, Math.PI * 2
        );
        ctx.fill();
        break;
        
      case 2: // Baseball cap
        ctx.fillStyle = `rgba(${Math.random() * 100 + 50}, ${Math.random() * 100 + 50}, ${Math.random() * 100 + 50}, 0.9)`;
        
        // Cap main part
        ctx.beginPath();
        ctx.arc(
          passenger.x,
          passenger.y + bobY - this.width / 30,
          this.width / 30,
          Math.PI, 
          0,
          true
        );
        ctx.fill();
        
        // Cap bill
        ctx.beginPath();
        ctx.moveTo(passenger.x - this.width / 30, passenger.y + bobY - this.width / 30);
        ctx.lineTo(passenger.x - this.width / 20, passenger.y + bobY - this.width / 40);
        ctx.lineTo(passenger.x, passenger.y + bobY - this.width / 30);
        ctx.fill();
        break;
    }
  }
  
  // Helper method to draw different clothing styles
  drawClothing(ctx: CanvasRenderingContext2D, passenger: {x: number, y: number, color: string, clothingColor: string, clothingType: number}, bobY: number) {
    // Body shape first (will be partially covered by clothes)
    ctx.fillStyle = passenger.color;
    ctx.beginPath();
    ctx.ellipse(
      passenger.x, 
      passenger.y + this.width / 20 + bobY, 
      this.width / 30, 
      this.width / 15, 
      0, 0, Math.PI * 2
    );
    ctx.fill();
    
    // Neck
    ctx.fillStyle = passenger.color;
    ctx.beginPath();
    ctx.rect(
      passenger.x - this.width / 100,
      passenger.y + this.width / 40 + bobY,
      this.width / 50,
      this.width / 40
    );
    ctx.fill();
    
    // Legs with appropriate pants/shorts based on clothing type
    this.drawLegs(ctx, passenger, bobY);
    
    // Draw different clothing types
    switch (passenger.clothingType) {
      case 0: // Casual clothing
        // T-shirt
        ctx.fillStyle = passenger.clothingColor;
        ctx.beginPath();
        ctx.roundRect(
          passenger.x - this.width / 30,
          passenger.y + this.width / 40 + bobY,
          this.width / 15,
          this.width / 12,
          this.width / 100
        );
        ctx.fill();
        
        // Shirt collar
        ctx.fillStyle = "rgba(255, 255, 255, 0.8)";
        ctx.beginPath();
        ctx.moveTo(passenger.x - this.width / 60, passenger.y + this.width / 30 + bobY);
        ctx.lineTo(passenger.x, passenger.y + this.width / 25 + bobY);
        ctx.lineTo(passenger.x + this.width / 60, passenger.y + this.width / 30 + bobY);
        ctx.closePath();
        ctx.fill();
        break;
        
      case 1: // Formal clothing
        // Suit/jacket
        ctx.fillStyle = "rgba(50, 50, 60, 0.9)";
        ctx.beginPath();
        ctx.roundRect(
          passenger.x - this.width / 25,
          passenger.y + this.width / 40 + bobY,
          this.width / 12.5,
          this.width / 11,
          this.width / 100
        );
        ctx.fill();
        
        // Shirt
        ctx.fillStyle = "rgba(255, 255, 255, 0.9)";
        ctx.beginPath();
        ctx.moveTo(passenger.x - this.width / 60, passenger.y + this.width / 25 + bobY);
        ctx.lineTo(passenger.x, passenger.y + this.width / 15 + bobY);
        ctx.lineTo(passenger.x + this.width / 60, passenger.y + this.width / 25 + bobY);
        ctx.closePath();
        ctx.fill();
        
        // Tie
        ctx.fillStyle = `rgba(${180 + Math.random() * 75}, ${Math.random() * 100}, ${Math.random() * 100}, 0.9)`;
        ctx.beginPath();
        ctx.moveTo(passenger.x, passenger.y + this.width / 25 + bobY);
        ctx.lineTo(passenger.x - this.width / 120, passenger.y + this.width / 15 + bobY);
        ctx.lineTo(passenger.x, passenger.y + this.width / 12 + bobY);
        ctx.lineTo(passenger.x + this.width / 120, passenger.y + this.width / 15 + bobY);
        ctx.closePath();
        ctx.fill();
        break;
        
      case 2: // Swimwear/vacation clothing
        // Colorful shirt or top
        ctx.fillStyle = `rgba(${150 + Math.random() * 105}, ${150 + Math.random() * 105}, ${Math.random() * 100}, 0.9)`;
        
        // Hawaiian shirt or similar
        ctx.beginPath();
        ctx.roundRect(
          passenger.x - this.width / 30,
          passenger.y + this.width / 40 + bobY,
          this.width / 15,
          this.width / 12,
          this.width / 100
        );
        ctx.fill();
        
        // Pattern on shirt (simple dots)
        ctx.fillStyle = `rgba(${Math.random() * 255}, ${Math.random() * 255}, ${Math.random() * 255}, 0.8)`;
        for (let i = 0; i < 4; i++) {
          ctx.beginPath();
          ctx.arc(
            passenger.x - this.width / 60 + (i % 2) * (this.width / 30),
            passenger.y + this.width / 30 + bobY + Math.floor(i/2) * (this.width / 30),
            this.width / 150,
            0,
            Math.PI * 2
          );
          ctx.fill();
        }
        
        // Sunglasses
        ctx.fillStyle = "rgba(40, 40, 40, 0.9)";
        ctx.beginPath();
        ctx.roundRect(
          passenger.x - this.width / 50,
          passenger.y + bobY - this.width / 70,
          this.width / 25,
          this.width / 100,
          this.width / 200
        );
        ctx.fill();
        break;
        
      case 3: // Sailor/nautical clothing
        // Navy blue top
        ctx.fillStyle = "rgba(20, 40, 90, 0.9)";
        ctx.beginPath();
        ctx.roundRect(
          passenger.x - this.width / 30,
          passenger.y + this.width / 40 + bobY,
          this.width / 15,
          this.width / 12,
          this.width / 100
        );
        ctx.fill();
        
        // White sailor collar
        ctx.fillStyle = "rgba(250, 250, 250, 0.9)";
        ctx.beginPath();
        ctx.moveTo(passenger.x - this.width / 25, passenger.y + this.width / 25 + bobY);
        ctx.lineTo(passenger.x, passenger.y + this.width / 15 + bobY);
        ctx.lineTo(passenger.x + this.width / 25, passenger.y + this.width / 25 + bobY);
        ctx.closePath();
        ctx.fill();
        
        // Blue stripes on collar
        ctx.strokeStyle = "rgba(20, 40, 90, 0.9)";
        ctx.lineWidth = this.width / 200;
        ctx.beginPath();
        ctx.moveTo(passenger.x - this.width / 30, passenger.y + this.width / 22 + bobY);
        ctx.lineTo(passenger.x + this.width / 30, passenger.y + this.width / 22 + bobY);
        ctx.stroke();
        
        ctx.beginPath();
        ctx.moveTo(passenger.x - this.width / 35, passenger.y + this.width / 19 + bobY);
        ctx.lineTo(passenger.x + this.width / 35, passenger.y + this.width / 19 + bobY);
        ctx.stroke();
        break;
    }
  }
  
  // Helper method to draw clothing details
  drawClothingDetails(ctx: CanvasRenderingContext2D, passenger: {x: number, y: number, clothingType: number}, bobY: number) {
    // Add clothing details based on type
    if (passenger.clothingType === 0) { // Casual - shirt collar
      ctx.strokeStyle = "rgba(255, 255, 255, 0.7)";
      ctx.lineWidth = this.width / 200;
      ctx.beginPath();
      ctx.moveTo(passenger.x - this.width / 60, passenger.y + this.width / 30 + bobY);
      ctx.lineTo(passenger.x, passenger.y + this.width / 25 + bobY);
      ctx.lineTo(passenger.x + this.width / 60, passenger.y + this.width / 30 + bobY);
      ctx.stroke();
    }
    else if (passenger.clothingType === 1) { // Formal - tie
      ctx.fillStyle = `rgba(${180 + Math.random() * 75}, ${Math.random() * 100}, ${Math.random() * 100}, 0.9)`;
      ctx.beginPath();
      ctx.moveTo(passenger.x, passenger.y + this.width / 30 + bobY);
      ctx.lineTo(passenger.x - this.width / 120, passenger.y + this.width / 15 + bobY);
      ctx.lineTo(passenger.x, passenger.y + this.width / 12 + bobY);
      ctx.lineTo(passenger.x + this.width / 120, passenger.y + this.width / 15 + bobY);
      ctx.closePath();
      ctx.fill();
    }
    else if (passenger.clothingType === 2) { // Swimwear - sunglasses
      ctx.fillStyle = "rgba(40, 40, 40, 0.9)";
      ctx.beginPath();
      ctx.roundRect(
        passenger.x - this.width / 50,
        passenger.y + bobY - this.width / 70,
        this.width / 25,
        this.width / 100,
        this.width / 200
      );
      ctx.fill();
    }
    else if (passenger.clothingType === 3) { // Sailor - white collar
      ctx.fillStyle = "rgba(250, 250, 250, 0.9)";
      ctx.beginPath();
      ctx.moveTo(passenger.x - this.width / 25, passenger.y + this.width / 30 + bobY);
      ctx.lineTo(passenger.x, passenger.y + this.width / 20 + bobY);
      ctx.lineTo(passenger.x + this.width / 25, passenger.y + this.width / 30 + bobY);
      ctx.closePath();
      ctx.fill();
      
      // Blue stripes
      ctx.strokeStyle = "rgba(20, 40, 90, 0.9)";
      ctx.lineWidth = this.width / 200;
      ctx.beginPath();
      ctx.moveTo(passenger.x - this.width / 30, passenger.y + this.width / 25 + bobY);
      ctx.lineTo(passenger.x + this.width / 30, passenger.y + this.width / 25 + bobY);
      ctx.stroke();
    }
  }
  
  // Helper method to draw legs with appropriate pants/shorts
  drawLegs(ctx: CanvasRenderingContext2D, passenger: {x: number, y: number, color: string, clothingColor: string, clothingType: number}, bobY: number) {
    // Determine pants/shorts color based on clothing type
    let legwearColor;
    
    switch (passenger.clothingType) {
      case 0: // Casual - blue jeans
        legwearColor = "rgba(40, 70, 120, 0.9)";
        break;
      case 1: // Formal - dark pants
        legwearColor = "rgba(40, 40, 50, 0.9)";
        break;
      case 2: // Vacation - shorts
        legwearColor = `rgba(${200 + Math.random() * 55}, ${200 + Math.random() * 55}, ${150 + Math.random() * 55}, 0.9)`;
        break;
      case 3: // Sailor - white pants
        legwearColor = "rgba(250, 250, 250, 0.9)";
        break;
      default:
        legwearColor = "rgba(80, 80, 100, 0.9)";
    }
    
    ctx.fillStyle = legwearColor;
    
    // Left leg
    ctx.beginPath();
    ctx.rect(
      passenger.x - this.width / 40,
      passenger.y + this.width / 15 + bobY,
      this.width / 80,
      passenger.clothingType === 2 ? this.width / 40 : this.width / 20 // Shorter for shorts
    );
    ctx.fill();
    
    // Right leg
    ctx.beginPath();
    ctx.rect(
      passenger.x + this.width / 80,
      passenger.y + this.width / 15 + bobY,
      this.width / 80,
      passenger.clothingType === 2 ? this.width / 40 : this.width / 20 // Shorter for shorts
    );
    ctx.fill();
    
    // If shorts, draw skin below shorts
    if (passenger.clothingType === 2) {
      ctx.fillStyle = passenger.color;
      
      // Left lower leg
      ctx.beginPath();
      ctx.rect(
        passenger.x - this.width / 40,
        passenger.y + this.width / 15 + this.width / 40 + bobY,
        this.width / 80,
        this.width / 40
      );
      ctx.fill();
      
      // Right lower leg
      ctx.beginPath();
      ctx.rect(
        passenger.x + this.width / 80,
        passenger.y + this.width / 15 + this.width / 40 + bobY,
        this.width / 80,
        this.width / 40
      );
      ctx.fill();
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
    // Calculate enhanced bobbing motion
    const bob = Math.sin(time * 1.5 + this.bobOffset) * 3;
    const extraBob = Math.sin(time * 0.7 + this.bobOffset * 2) * 1; // Secondary bobbing

    // Ensure waveHeight is always defined to prevent flying boats
    let actualWaveHeight = waveHeight;
    
    // If waveHeight is undefined (shouldn't happen with proper setup), use fallback
    if (actualWaveHeight === undefined || actualWaveHeight === null) {
      actualWaveHeight = this.y;
    }
    
    // Make boat sit ON the water by adjusting vertical position
    // Only a small portion (about 1/4) of the hull should be below the wave line for better appearance
    const waterlineOffset = this.height / 4; // Only 1/4 of the boat should be below water
    const yPos = actualWaveHeight - waterlineOffset + bob * 0.5 + extraBob * 0.5;

    // Save context state
    ctx.save();

    // Create a clipping path to hide the part of the boat that should be underwater
    const canvasWidth = this.canvas.width / window.devicePixelRatio;
    
    // Create clipping path for the visible part (above water)
    ctx.beginPath();
    
    // Start from left edge of canvas
    ctx.moveTo(0, 0);
    
    // Top edge of canvas
    ctx.lineTo(canvasWidth, 0);
    
    // Right edge to wave height
    ctx.lineTo(canvasWidth, actualWaveHeight);
    
    // Follow the wave shape around the boat
    // We'll use a simple approximation of the wave around the boat area
    // For a more accurate clipping, we would need the actual wave path
    const waveSegmentWidth = 20; // Width of each wave segment
    const boatLeftEdge = this.x;
    const boatRightEdge = this.x + this.width;
    const waveMargin = this.width; // Extra margin to ensure smooth clipping
    
    // Draw wave segments from right edge to boat
    for (let x = canvasWidth; x > boatRightEdge + waveMargin; x -= waveSegmentWidth) {
      // Simple wave approximation
      const waveY = actualWaveHeight + Math.sin((x + time) * 0.05) * 2;
      ctx.lineTo(x, waveY);
    }
    
    // Draw more detailed wave segments around the boat
    for (let x = boatRightEdge + waveMargin; x >= boatLeftEdge - waveMargin; x -= waveSegmentWidth/2) {
      // More detailed wave around boat
      const waveY = actualWaveHeight + 
                    Math.sin((x + time) * 0.05) * 2 + 
                    Math.sin((x + time * 1.5) * 0.1) * 1;
      ctx.lineTo(x, waveY);
    }
    
    // Draw wave segments from boat to left edge
    for (let x = boatLeftEdge - waveMargin; x > 0; x -= waveSegmentWidth) {
      // Simple wave approximation
      const waveY = actualWaveHeight + Math.sin((x + time) * 0.05) * 2;
      ctx.lineTo(x, waveY);
    }
    
    // Complete the clipping path
    ctx.lineTo(0, actualWaveHeight);
    ctx.lineTo(0, 0);
    ctx.closePath();
    
    // Apply the clipping path
    ctx.clip();

    // Translate to boat position and apply enhanced rotation for more dynamic bobbing effect
    ctx.translate(this.x + this.width / 2, yPos);
    const rotationAmount = Math.sin(time + this.bobOffset) * 0.05 + Math.sin(time * 0.3 + this.bobOffset) * 0.02;
    ctx.rotate(rotationAmount);
    
    // Draw water splashes
    this.drawWaterSplashes(ctx, time);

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
        
        // Add keel with bulb
        ctx.fillStyle = "rgba(80, 80, 100, 0.9)";
        ctx.beginPath();
        ctx.moveTo(-this.width / 20, this.height / 2);
        ctx.lineTo(0, this.height / 1.2);
        ctx.lineTo(this.width / 20, this.height / 2);
        ctx.closePath();
        ctx.fill();
        
        // Keel bulb
        ctx.fillStyle = "rgba(100, 100, 120, 0.9)";
        ctx.beginPath();
        ctx.ellipse(
          0, 
          this.height / 1.15, 
          this.width / 25, 
          this.height / 15,
          0,
          0,
          Math.PI * 2
        );
        ctx.fill();
        
        // Add rudder
        ctx.fillStyle = "rgba(80, 80, 100, 0.9)";
        ctx.beginPath();
        ctx.moveTo(this.width / 3, this.height / 4);
        ctx.lineTo(this.width / 3, this.height / 2);
        ctx.lineTo(this.width / 2.7, this.height / 2);
        ctx.closePath();
        ctx.fill();

        // Draw deck
        ctx.fillStyle = "rgba(240, 230, 210, 0.9)";
        ctx.beginPath();
        ctx.moveTo(-this.width / 2, 0);
        ctx.lineTo(-this.width / 2.5, -this.height / 8);
        ctx.lineTo(this.width / 2.5, -this.height / 8);
        ctx.lineTo(this.width / 2, 0);
        ctx.closePath();
        ctx.fill();
        
        // Draw cockpit
        ctx.fillStyle = "rgba(220, 210, 190, 0.9)";
        ctx.beginPath();
        ctx.roundRect(
          -this.width / 6,
          -this.height / 8,
          this.width / 3,
          this.height / 6,
          3
        );
        ctx.fill();
        ctx.strokeStyle = "rgba(60, 60, 60, 0.3)";
        ctx.lineWidth = 0.5;
        ctx.stroke();
        
        // Cockpit seating
        ctx.fillStyle = "rgba(180, 170, 150, 0.9)";
        // Port side seat
        ctx.beginPath();
        ctx.roundRect(
          -this.width / 6,
          -this.height / 8,
          this.width / 20,
          this.height / 6,
          [0, 0, 0, 3]
        );
        ctx.fill();
        
        // Starboard side seat
        ctx.beginPath();
        ctx.roundRect(
          this.width / 6 - this.width / 20,
          -this.height / 8,
          this.width / 20,
          this.height / 6,
          [0, 0, 3, 0]
        );
        ctx.fill();
        
        // Helm/wheel
        ctx.strokeStyle = "rgba(80, 60, 40, 0.9)";
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.arc(
          0,
          -this.height / 12,
          this.width / 25,
          0,
          Math.PI * 2
        );
        ctx.stroke();
        
        // Wheel spokes
        for (let i = 0; i < 6; i++) {
          const angle = (i * Math.PI) / 3;
          ctx.beginPath();
          ctx.moveTo(0, -this.height / 12);
          ctx.lineTo(
            Math.cos(angle) * this.width / 30,
            -this.height / 12 + Math.sin(angle) * this.width / 30
          );
          ctx.stroke();
        }
        
        // Add winches
        for (let i = -1; i <= 1; i += 2) {
          ctx.fillStyle = "rgba(180, 180, 180, 0.9)";
          ctx.beginPath();
          ctx.arc(
            i * this.width / 8,
            -this.height / 10,
            this.width / 50,
            0,
            Math.PI * 2
          );
          ctx.fill();
          
          // Winch top
          ctx.fillStyle = "rgba(100, 100, 100, 0.9)";
          ctx.beginPath();
          ctx.arc(
            i * this.width / 8,
            -this.height / 10,
            this.width / 80,
            0,
            Math.PI * 2
          );
          ctx.fill();
        }
        
        // Add lifelines and stanchions
        ctx.strokeStyle = "rgba(255, 255, 255, 0.8)";
        ctx.lineWidth = 0.5;
        
        // Upper lifeline
        ctx.beginPath();
        ctx.moveTo(-this.width / 2.5, -this.height / 8);
        ctx.lineTo(-this.width / 6, -this.height / 8);
        ctx.moveTo(this.width / 6, -this.height / 8);
        ctx.lineTo(this.width / 2.5, -this.height / 8);
        ctx.stroke();
        
        // Lower lifeline
        ctx.beginPath();
        ctx.moveTo(-this.width / 2.5, -this.height / 12);
        ctx.lineTo(-this.width / 6, -this.height / 12);
        ctx.moveTo(this.width / 6, -this.height / 12);
        ctx.lineTo(this.width / 2.5, -this.height / 12);
        ctx.stroke();
        
        // Stanchions
        ctx.strokeStyle = "rgba(200, 200, 200, 0.9)";
        ctx.lineWidth = 1;
        for (let i = -2; i <= 2; i++) {
          if (i !== -1 && i !== 1) { // Skip positions where cockpit is
            const x = (i * this.width) / 5;
            ctx.beginPath();
            ctx.moveTo(x, -this.height / 16);
            ctx.lineTo(x, -this.height / 5);
            ctx.stroke();
          }
        }
        
        // Add cleats
        for (let i = -1; i <= 1; i += 2) {
          ctx.fillStyle = "rgba(150, 150, 150, 0.9)";
          ctx.beginPath();
          ctx.roundRect(
            i * this.width / 3,
            -this.height / 10,
            this.width / 30,
            this.height / 40,
            1
          );
          ctx.fill();
        }
        
        // Add bow pulpit
        ctx.strokeStyle = "rgba(200, 200, 200, 0.9)";
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(this.width / 2.5, -this.height / 8);
        ctx.quadraticCurveTo(
          this.width / 2.3,
          -this.height / 5,
          this.width / 2.1,
          -this.height / 5
        );
        ctx.stroke();
        
        // Add stern pulpit
        ctx.beginPath();
        ctx.moveTo(-this.width / 2.5, -this.height / 8);
        ctx.quadraticCurveTo(
          -this.width / 2.3,
          -this.height / 5,
          -this.width / 2.1,
          -this.height / 5
        );
        ctx.stroke();

        // Draw mast
        ctx.strokeStyle = "#8B4513";
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(0, -this.height / 8);
        ctx.lineTo(0, -this.height * 1.2);
        ctx.stroke();
        
        // Add spreaders
        for (let i = 1; i <= 2; i++) {
          const y = -this.height * (0.3 + i * 0.25);
          ctx.strokeStyle = "#8B4513";
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.moveTo(-this.width / 15, y);
          ctx.lineTo(this.width / 15, y);
          ctx.stroke();
        }
        
        // Add shrouds (side stays)
        ctx.strokeStyle = "rgba(255, 255, 255, 0.6)";
        ctx.lineWidth = 0.5;
        
        // Lower shrouds
        ctx.beginPath();
        ctx.moveTo(0, -this.height * 0.55);
        ctx.lineTo(-this.width / 3, -this.height / 10);
        ctx.moveTo(0, -this.height * 0.55);
        ctx.lineTo(this.width / 3, -this.height / 10);
        ctx.stroke();
        
        // Upper shrouds
        ctx.beginPath();
        ctx.moveTo(0, -this.height * 0.8);
        ctx.lineTo(-this.width / 2.8, -this.height / 10);
        ctx.moveTo(0, -this.height * 0.8);
        ctx.lineTo(this.width / 2.8, -this.height / 10);
        ctx.stroke();
        
        // Add forestay
        ctx.beginPath();
        ctx.moveTo(0, -this.height * 1.2);
        ctx.lineTo(this.width / 2.2, -this.height / 10);
        ctx.stroke();
        
        // Add backstay
        ctx.beginPath();
        ctx.moveTo(0, -this.height * 1.2);
        ctx.lineTo(-this.width / 2.2, -this.height / 10);
        ctx.stroke();

        // Draw boom
        ctx.strokeStyle = "#8B4513";
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.moveTo(0, -this.height * 0.3);
        ctx.lineTo(this.width / 2 + this.width / 10, -this.height * 0.3);
        ctx.stroke();

        // Draw main sail with animated curve
        ctx.fillStyle = this.sailColor;
        ctx.beginPath();
        ctx.moveTo(0, -this.height * 0.3); // Start at boom height
        ctx.lineTo(0, -this.height * 1.2); // Up to top of mast
        
        // Curved sail edge with billowing animation
        for (let i = 1; i <= 10; i++) {
          const t = i / 10;
          const baseX = this.width / 2 * t + this.width / 10 * t;
          const baseY = -this.height * (1.2 - 0.9 * t);
          
          // Add billowing effect
          const billowAmount = Math.sin(time * 1.2 + this.sailBillowOffset + t * Math.PI) * (this.width / 20);
          
          ctx.lineTo(
            baseX + billowAmount,
            baseY
          );
        }
        
        ctx.lineTo(this.width / 2 + this.width / 10, -this.height * 0.3);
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
        
        // Add sail numbers
        ctx.fillStyle = "rgba(80, 80, 150, 0.8)";
        ctx.font = `${this.width / 20}px Arial`;
        ctx.textAlign = "center";
        ctx.fillText(
          "21",
          this.width / 4,
          -this.height * 0.7
        );

        // Draw jib sail with animated curve
        ctx.fillStyle = this.sailColor;
        ctx.beginPath();
        ctx.moveTo(0, -this.height * 0.4); // Attach point on mast
        ctx.lineTo(0, -this.height * 0.9); // Up the mast
        
        // Curved front edge with animation
        for (let i = 1; i <= 8; i++) {
          const t = i / 8;
          const baseX = -this.width / 2.2 * t;
          const baseY = -this.height * 0.9 + t * (this.height * 0.8);
          
          // Add billowing effect (different phase from main sail)
          const billowAmount = Math.sin(time * 1.3 + this.sailBillowOffset + Math.PI/3 + t * Math.PI) * (this.width / 25);
          
          ctx.lineTo(
            baseX + billowAmount,
            baseY
          );
        }
        
        ctx.lineTo(-this.width / 2.2, -this.height / 10);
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
        
        // Add telltales (wind indicators) on jib
        ctx.strokeStyle = "rgba(255, 0, 0, 0.7)";
        ctx.lineWidth = 0.5;
        
        for (let i = 1; i <= 3; i++) {
          const y = -this.height * (0.9 - i * 0.2);
          const x = -this.width / 8 * i;
          
          // Animated telltales
          const telltaleAngle = Math.sin(time * 2 + i) * 0.3 + Math.PI * 0.2;
          const telltaleLength = this.width / 40;
          
          ctx.beginPath();
          ctx.moveTo(x, y);
          ctx.lineTo(
            x + Math.cos(telltaleAngle) * telltaleLength,
            y + Math.sin(telltaleAngle) * telltaleLength
          );
          ctx.stroke();
        }
        
        // Add navigation lights
        // Port (left) red light
        ctx.fillStyle = "rgba(255, 0, 0, 0.8)";
        ctx.beginPath();
        ctx.arc(-this.width / 2.5, -this.height / 8, this.width / 80, 0, Math.PI * 2);
        ctx.fill();
        
        // Starboard (right) green light
        ctx.fillStyle = "rgba(0, 255, 0, 0.8)";
        ctx.beginPath();
        ctx.arc(this.width / 2.5, -this.height / 8, this.width / 80, 0, Math.PI * 2);
        ctx.fill();
        
        // Add flag on stern
        this.drawAnimatedFlag(
          ctx, 
          time, 
          -this.width / 2.5, 
          -this.height / 5, 
          this.width / 15, 
          this.height / 20, 
          "rgba(220, 50, 50, 0.9)"
        );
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
        for (let i = -1; i <= 1; i++) {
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

        // Draw main sail with animated curve
        ctx.fillStyle = this.sailColor;
        ctx.beginPath();
        ctx.moveTo(0, -this.height * 0.4); // Start at boom height
        ctx.lineTo(0, -this.height * 1.3); // Up to top of mast
        
        // Curved sail edge with billowing animation
        for (let i = 1; i <= 10; i++) {
          const t = i / 10;
          const baseX = (this.width / 2 + this.width / 8) * t;
          const baseY = -this.height * (1.3 - 0.9 * t);
          
          // Add billowing effect
          const billowAmount = Math.sin(time * 1.4 + this.sailBillowOffset + t * Math.PI) * (this.width / 18);
          
          ctx.lineTo(
            baseX + billowAmount,
            baseY
          );
        }
        
        ctx.lineTo(this.width / 2 + this.width / 8, -this.height * 0.4);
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

        // Draw jib sail with animated curve
        ctx.fillStyle = this.sailColor;
        ctx.beginPath();
        ctx.moveTo(0, -this.height * 0.5); // Attach point on mast
        ctx.lineTo(0, -this.height * 1.1); // Up the mast
        
        // Curved front edge with animation
        for (let i = 1; i <= 8; i++) {
          const t = i / 8;
          const baseX = -this.width / 2 * t;
          const baseY = -this.height * 1.1 + t * (this.height * 0.95);
          
          // Add billowing effect (different phase from main sail)
          const billowAmount = Math.sin(time * 1.5 + this.sailBillowOffset + Math.PI/2 + t * Math.PI) * (this.width / 22);
          
          ctx.lineTo(
            baseX + billowAmount,
            baseY
          );
        }
        
        ctx.lineTo(-this.width / 2, -this.height / 6);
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
          
          // Add hull windows/portholes
          ctx.fillStyle = "rgba(100, 200, 255, 0.6)";
          for (let j = 1; j <= 3; j++) {
            const portX = (i * this.width) / 4 - (j * i * this.width) / 15;
            ctx.beginPath();
            ctx.arc(portX, -this.height / 30, this.width / 60, 0, Math.PI * 2);
            ctx.fill();
            ctx.strokeStyle = "rgba(60, 60, 60, 0.5)";
            ctx.lineWidth = 0.5;
            ctx.stroke();
          }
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
        
        // Draw deck details - teak planking
        ctx.strokeStyle = "rgba(120, 100, 80, 0.3)";
        ctx.lineWidth = 0.5;
        for (let i = -6; i <= 6; i++) {
          ctx.beginPath();
          ctx.moveTo((i * this.width) / 12, -this.height / 15);
          ctx.lineTo((i * this.width) / 12, 0);
          ctx.stroke();
        }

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
        
        // Add flybridge (elevated helm station)
        ctx.fillStyle = "rgba(245, 245, 245, 0.9)";
        ctx.beginPath();
        ctx.roundRect(
          -this.width / 6,
          -this.height / 2 - this.height / 15,
          this.width / 3,
          this.height / 12,
          3
        );
        ctx.fill();
        ctx.strokeStyle = "rgba(60, 60, 60, 0.4)";
        ctx.lineWidth = 0.5;
        ctx.stroke();
        
        // Flybridge windshield
        ctx.fillStyle = "rgba(100, 200, 255, 0.6)";
        ctx.beginPath();
        ctx.roundRect(
          -this.width / 7,
          -this.height / 2 - this.height / 15,
          this.width / 3.5,
          this.height / 25,
          2
        );
        ctx.fill();
        ctx.strokeStyle = "rgba(60, 60, 60, 0.5)";
        ctx.lineWidth = 0.5;
        ctx.stroke();
        
        // Helm wheel
        ctx.strokeStyle = "rgba(80, 80, 80, 0.8)";
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.arc(
          0,
          -this.height / 2 - this.height / 12,
          this.width / 50,
          0,
          Math.PI * 2
        );
        ctx.stroke();
        
        // Helm wheel spokes
        for (let i = 0; i < 6; i++) {
          const angle = (i * Math.PI) / 3;
          ctx.beginPath();
          ctx.moveTo(0, -this.height / 2 - this.height / 12);
          ctx.lineTo(
            Math.cos(angle) * this.width / 35,
            -this.height / 2 - this.height / 12 + Math.sin(angle) * this.width / 35
          );
          ctx.stroke();
        }
        
        // Add solar panels on roof
        ctx.fillStyle = "rgba(40, 40, 80, 0.8)";
        ctx.beginPath();
        ctx.roundRect(
          -this.width / 5,
          -this.height / 2 - this.height / 20,
          this.width / 2.5,
          this.height / 30,
          1
        );
        ctx.fill();
        
        // Solar panel grid lines
        ctx.strokeStyle = "rgba(200, 200, 200, 0.5)";
        ctx.lineWidth = 0.3;
        for (let i = -2; i <= 2; i++) {
          // Vertical lines
          ctx.beginPath();
          ctx.moveTo(
            (i * this.width) / 10,
            -this.height / 2 - this.height / 20
          );
          ctx.lineTo(
            (i * this.width) / 10,
            -this.height / 2 - this.height / 20 + this.height / 30
          );
          ctx.stroke();
        }
        for (let i = 0; i < 3; i++) {
          // Horizontal lines
          ctx.beginPath();
          ctx.moveTo(
            -this.width / 5,
            -this.height / 2 - this.height / 20 + (i * this.height) / 90
          );
          ctx.lineTo(
            this.width / 10,
            -this.height / 2 - this.height / 20 + (i * this.height) / 90
          );
          ctx.stroke();
        }
        
        // Add forward lounge area
        ctx.fillStyle = "rgba(230, 230, 230, 0.9)";
        ctx.beginPath();
        ctx.ellipse(
          this.width / 4,
          -this.height / 15,
          this.width / 12,
          this.height / 20,
          0,
          0,
          Math.PI * 2
        );
        ctx.fill();
        ctx.strokeStyle = "rgba(60, 60, 60, 0.3)";
        ctx.lineWidth = 0.5;
        ctx.stroke();
        
        // Forward lounge cushions
        ctx.fillStyle = "rgba(180, 210, 240, 0.9)";
        ctx.beginPath();
        ctx.ellipse(
          this.width / 4,
          -this.height / 15,
          this.width / 14,
          this.height / 25,
          0,
          0,
          Math.PI * 2
        );
        ctx.fill();

        // Mast
        ctx.strokeStyle = "#8B4513";
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.moveTo(0, -this.height / 2);
        ctx.lineTo(0, -this.height * 1.2);
        ctx.stroke();
        
        // Add a second, smaller mast for the flag
        ctx.strokeStyle = "#8B4513";
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(this.width / 4, -this.height / 2);
        ctx.lineTo(this.width / 4, -this.height * 0.8);
        ctx.stroke();

        // Sail (triangular with animation)
        ctx.fillStyle = this.sailColor;
        ctx.beginPath();
        ctx.moveTo(0, -this.height / 2);
        ctx.lineTo(0, -this.height * 1.2);
        
        // Add billowing animation to the sail edge
        for (let i = 1; i <= 8; i++) {
          const t = i / 8;
          const baseX = this.width / 2 * t;
          const baseY = -this.height * 1.2 + t * (this.height * 0.7);
          
          // Add billowing effect
          const billowAmount = Math.sin(time * 1.3 + this.sailBillowOffset + t * Math.PI) * (this.width / 20);
          
          ctx.lineTo(
            baseX + billowAmount,
            baseY
          );
        }
        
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
        
        // Add stairs between decks
        ctx.strokeStyle = "rgba(180, 180, 180, 0.8)";
        ctx.lineWidth = 0.8;
        for (let i = 0; i < 4; i++) {
          ctx.beginPath();
          ctx.moveTo(-this.width / 10, -this.height / 4 + i * this.height / 20);
          ctx.lineTo(-this.width / 20, -this.height / 4 + i * this.height / 20);
          ctx.stroke();
        }
        
        // Add navigation lights
        // Port (left) red light
        ctx.fillStyle = "rgba(255, 0, 0, 0.8)";
        ctx.beginPath();
        ctx.arc(-this.width / 3, -this.height / 15, this.width / 80, 0, Math.PI * 2);
        ctx.fill();
        
        // Starboard (right) green light
        ctx.fillStyle = "rgba(0, 255, 0, 0.8)";
        ctx.beginPath();
        ctx.arc(this.width / 3, -this.height / 15, this.width / 80, 0, Math.PI * 2);
        ctx.fill();
        
        // Draw Indonesian flag on the catamaran (always present, larger, and better positioned)
        this.drawIndonesianFlag(
          ctx, 
          time, 
          this.width / 4, 
          -this.height * 0.7, 
          this.width / 2.2, // Wider flag
          this.height / 3.5 // Taller flag
        );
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

        // Use animated flag instead of static flag
        this.drawAnimatedFlag(
          ctx, 
          time, 
          0, 
          -this.height / 1.8, 
          this.width / 8, 
          this.height / 10, 
          "rgba(220, 50, 50, 0.9)"
        );
        break;
        
      case 5: // Pirate ship
        // Main hull (darker, weathered wood)
        ctx.fillStyle = this.color;
        ctx.beginPath();
        ctx.moveTo(-this.width / 2, 0);
        ctx.bezierCurveTo(
          -this.width / 2,
          this.height / 3,
          -this.width / 3,
          this.height / 2.5,
          0,
          this.height / 2.5
        );
        ctx.bezierCurveTo(
          this.width / 3,
          this.height / 2.5,
          this.width / 2,
          this.height / 3,
          this.width / 2,
          0
        );
        ctx.closePath();
        ctx.fill();

        // Hull outline
        ctx.strokeStyle = "rgba(0, 0, 0, 0.4)";
        ctx.lineWidth = 0.8;
        ctx.stroke();

        // Draw deck
        ctx.fillStyle = "rgba(100, 70, 40, 0.9)";
        ctx.beginPath();
        ctx.moveTo(-this.width / 2, 0);
        ctx.lineTo(-this.width / 2.2, -this.height / 12);
        ctx.lineTo(this.width / 2.2, -this.height / 12);
        ctx.lineTo(this.width / 2, 0);
        ctx.closePath();
        ctx.fill();
        
        // Draw cabin/quarterdeck
        ctx.fillStyle = "rgba(80, 50, 30, 0.9)";
        ctx.beginPath();
        ctx.moveTo(-this.width / 4, -this.height / 12);
        ctx.lineTo(-this.width / 4, -this.height / 4);
        ctx.lineTo(this.width / 3, -this.height / 4);
        ctx.lineTo(this.width / 3, -this.height / 12);
        ctx.closePath();
        ctx.fill();
        
        // Cabin windows (portholes)
        ctx.fillStyle = "rgba(255, 220, 150, 0.6)";
        for (let i = -1; i <= 1; i++) {
          if (i === 0) continue; // Skip middle
          ctx.beginPath();
          ctx.arc(
            (i * this.width) / 8,
            -this.height / 6,
            this.width / 25,
            0,
            Math.PI * 2
          );
          ctx.fill();
          
          // Porthole frames
          ctx.strokeStyle = "rgba(60, 40, 20, 0.8)";
          ctx.lineWidth = 1;
          ctx.stroke();
        }
        
        // Main mast
        ctx.strokeStyle = "rgba(80, 50, 30, 0.9)";
        ctx.lineWidth = 2.5;
        ctx.beginPath();
        ctx.moveTo(0, -this.height / 4);
        ctx.lineTo(0, -this.height * 1.4);
        ctx.stroke();
        
        // Secondary mast
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(-this.width / 4, -this.height / 4);
        ctx.lineTo(-this.width / 4, -this.height * 1.1);
        ctx.stroke();
        
        // Bowsprit (diagonal mast at front)
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.moveTo(this.width / 3, -this.height / 8);
        ctx.lineTo(this.width / 2 + this.width / 10, -this.height / 2);
        ctx.stroke();
        
        // Rigging (complex web of ropes)
        ctx.strokeStyle = "rgba(0, 0, 0, 0.3)";
        ctx.lineWidth = 0.5;
        
        // Horizontal lines
        for (let i = 1; i <= 3; i++) {
          ctx.beginPath();
          ctx.moveTo(-this.width / 4, -this.height / 4 - i * this.height / 6);
          ctx.lineTo(0, -this.height / 4 - i * this.height / 6);
          ctx.stroke();
        }
        
        // Diagonal rigging
        ctx.beginPath();
        ctx.moveTo(-this.width / 4, -this.height * 1.1);
        ctx.lineTo(this.width / 4, -this.height / 4);
        ctx.stroke();
        
        ctx.beginPath();
        ctx.moveTo(0, -this.height * 1.4);
        ctx.lineTo(-this.width / 3, -this.height / 4);
        ctx.stroke();
        
        // Main sail with billowing animation
        ctx.fillStyle = this.sailColor;
        ctx.beginPath();
        ctx.moveTo(0, -this.height * 0.5); // Start at lower point
        ctx.lineTo(0, -this.height * 1.3); // Up to top of mast
        
        // Curved sail edge with animation
        for (let i = 1; i <= 10; i++) {
          const t = i / 10;
          const curveX = this.width / 2 * t;
          const curveY = -this.height * (1.3 - 0.8 * t);
          
          // Add billowing effect
          const billowAmount = Math.sin(time * 1.5 + this.sailBillowOffset + t * Math.PI) * (this.width / 15);
          
          ctx.lineTo(
            curveX + billowAmount,
            curveY
          );
        }
        
        ctx.lineTo(this.width / 2, -this.height * 0.5); // Bottom right corner
        ctx.closePath();
        ctx.fill();
        
        // Sail details - seams
        ctx.strokeStyle = "rgba(0, 0, 0, 0.2)";
        ctx.lineWidth = 0.5;
        for (let i = 1; i < 5; i++) {
          ctx.beginPath();
          ctx.moveTo(0, -this.height * 0.5 - i * this.height * 0.16);
          
          // Curved seams with same billowing effect
          for (let j = 1; j <= 5; j++) {
            const t = j / 5;
            const curveX = this.width / 2 * t;
            const curveY = -this.height * (0.5 + i * 0.16);
            
            // Add billowing effect (matching the sail)
            const billowAmount = Math.sin(time * 1.5 + this.sailBillowOffset + t * Math.PI) * (this.width / 15);
            
            ctx.lineTo(
              curveX + billowAmount,
              curveY
            );
          }
          ctx.stroke();
        }
        
        // Secondary sail (on front mast)
        ctx.fillStyle = this.sailColor;
        ctx.beginPath();
        ctx.moveTo(-this.width / 4, -this.height * 0.4); // Start at lower point
        ctx.lineTo(-this.width / 4, -this.height * 1.0); // Up to top of mast
        
        // Curved sail edge with animation
        for (let i = 1; i <= 8; i++) {
          const t = i / 8;
          const curveX = -this.width / 4 + this.width / 3 * t;
          const curveY = -this.height * (1.0 - 0.6 * t);
          
          // Add billowing effect (different phase)
          const billowAmount = Math.sin(time * 1.2 + this.sailBillowOffset + Math.PI/2 + t * Math.PI) * (this.width / 20);
          
          ctx.lineTo(
            curveX + billowAmount,
            curveY
          );
        }
        
        ctx.lineTo(this.width / 12, -this.height * 0.4); // Bottom right corner
        ctx.closePath();
        ctx.fill();
        
        // Pirate flag (Jolly Roger)
        this.drawAnimatedFlag(
          ctx, 
          time, 
          0, 
          -this.height * 1.4, 
          this.width / 6, 
          this.height / 8, 
          "rgba(20, 20, 20, 0.9)"
        );
        
        // Draw skull and crossbones on flag
        ctx.fillStyle = "rgba(255, 255, 255, 0.9)";
        
        // Skull
        ctx.beginPath();
        ctx.arc(
          this.width / 12, 
          -this.height * 1.4 - this.height / 16, 
          this.width / 30, 
          0, 
          Math.PI * 2
        );
        ctx.fill();
        
        // Crossbones
        ctx.strokeStyle = "rgba(255, 255, 255, 0.9)";
        ctx.lineWidth = 1.5;
        
        // First bone
        ctx.beginPath();
        ctx.moveTo(this.width / 24, -this.height * 1.4 - this.height / 10);
        ctx.lineTo(this.width / 8, -this.height * 1.4);
        ctx.stroke();
        
        // Second bone
        ctx.beginPath();
        ctx.moveTo(this.width / 24, -this.height * 1.4);
        ctx.lineTo(this.width / 8, -this.height * 1.4 - this.height / 10);
        ctx.stroke();
        
        // Draw passengers/pirates
        this.drawPassengers(ctx, time);
        break;
        
      case 6: // Detailed Ancient Galley
        // Main hull with more elongated and sleeker shape
        ctx.fillStyle = this.color;
        ctx.beginPath();
        ctx.moveTo(-this.width / 2, 0);
        // Create elongated hull shape for galley with sharper bow
        ctx.bezierCurveTo(
          -this.width / 2,
          this.height / 3.5,
          -this.width / 3,
          this.height / 3,
          -this.width / 6,
          this.height / 3
        );
        ctx.bezierCurveTo(
          0,
          this.height / 3,
          this.width / 4,
          this.height / 3.5,
          this.width / 2 + this.width / 20,
          0
        );
        ctx.closePath();
        ctx.fill();

        // Hull outline
        ctx.strokeStyle = "rgba(0, 0, 0, 0.4)";
        ctx.lineWidth = 0.8;
        ctx.stroke();
        
        // Add hull planking details
        ctx.strokeStyle = "rgba(60, 40, 20, 0.3)";
        ctx.lineWidth = 0.5;
        {
          for (let i = 1; i <= 5; i++) {
            ctx.beginPath();
            ctx.moveTo(-this.width / 2, i * this.height / 15);
            ctx.bezierCurveTo(
              -this.width / 3, i * this.height / 12,
              this.width / 3, i * this.height / 12,
              this.width / 2, i * this.height / 15
            );
            ctx.stroke();
          }
        }
        
        // Draw deck
        ctx.fillStyle = "rgba(140, 110, 80, 0.9)";
        ctx.beginPath();
        ctx.moveTo(-this.width / 2, -this.height / 20);
        ctx.lineTo(-this.width / 2.1, -this.height / 10);
        ctx.lineTo(this.width / 2.1, -this.height / 10);
        ctx.lineTo(this.width / 2, -this.height / 20);
        ctx.closePath();
        ctx.fill();
        
        // Draw deck planks
        ctx.strokeStyle = "rgba(60, 40, 20, 0.5)";
        ctx.lineWidth = 0.5;
        for (let i = -9; i <= 9; i++) {
          ctx.beginPath();
          ctx.moveTo((i * this.width) / 20, -this.height / 20);
          ctx.lineTo((i * this.width) / 20, -this.height / 10);
          ctx.stroke();
        }
        
        // Draw ram (front spike) - more detailed and aggressive
        ctx.fillStyle = "rgba(180, 160, 120, 0.9)";
        ctx.beginPath();
        ctx.moveTo(this.width / 2, -this.height / 15);
        ctx.lineTo(this.width / 2 + this.width / 8, -this.height / 20);
        ctx.lineTo(this.width / 2 + this.width / 10, -this.height / 15);
        ctx.lineTo(this.width / 2 + this.width / 8, -this.height / 10);
        ctx.lineTo(this.width / 2, -this.height / 8);
        ctx.closePath();
        ctx.fill();
        
        // Add bronze cladding effect to ram
        ctx.fillStyle = "rgba(150, 120, 60, 0.9)";
        ctx.beginPath();
        ctx.moveTo(this.width / 2 + this.width / 15, -this.height / 18);
        ctx.lineTo(this.width / 2 + this.width / 8, -this.height / 20);
        ctx.lineTo(this.width / 2 + this.width / 10, -this.height / 15);
        ctx.lineTo(this.width / 2 + this.width / 8, -this.height / 10);
        ctx.lineTo(this.width / 2 + this.width / 15, -this.height / 12);
        ctx.closePath();
        ctx.fill();
        
        ctx.strokeStyle = "rgba(60, 40, 20, 0.8)";
        ctx.lineWidth = 0.8;
        ctx.stroke();
        
        // Draw central raised platform
        ctx.fillStyle = "rgba(120, 90, 60, 0.9)";
        ctx.beginPath();
        ctx.rect(
          -this.width / 6,
          -this.height / 10,
          this.width / 3,
          -this.height / 5
        );
        ctx.fill();
        ctx.strokeStyle = "rgba(60, 40, 20, 0.7)";
        ctx.lineWidth = 0.5;
        ctx.stroke();
        
        // Draw captain's platform at stern (back)
        ctx.fillStyle = "rgba(130, 100, 70, 0.9)";
        ctx.beginPath();
        ctx.moveTo(-this.width / 2, -this.height / 10);
        ctx.lineTo(-this.width / 2.5, -this.height / 4);
        ctx.lineTo(-this.width / 4, -this.height / 4);
        ctx.lineTo(-this.width / 5, -this.height / 10);
        ctx.closePath();
        ctx.fill();
        ctx.strokeStyle = "rgba(60, 40, 20, 0.7)";
        ctx.lineWidth = 0.5;
        ctx.stroke();
        
        // Draw ornate stern decoration (curved up back) - more elaborate
        ctx.fillStyle = "rgba(150, 120, 80, 0.9)";
        ctx.beginPath();
        ctx.moveTo(-this.width / 2.5, -this.height / 4);
        ctx.bezierCurveTo(
          -this.width / 2.4, 
          -this.height / 2.8,
          -this.width / 2.2, 
          -this.height / 1.8,
          -this.width / 2.1, 
          -this.height / 1.5
        );
        ctx.bezierCurveTo(
          -this.width / 2.0,
          -this.height / 1.8,
          -this.width / 1.9,
          -this.height / 2.2,
          -this.width / 2.1, 
          -this.height / 3
        );
        ctx.lineTo(-this.width / 2.5, -this.height / 4);
        ctx.closePath();
        ctx.fill();
        
        // Stern decoration outline
        ctx.strokeStyle = "rgba(80, 60, 40, 0.8)";
        ctx.lineWidth = 0.8;
        ctx.stroke();
        
        // Draw ornate stern patterns - more elaborate designs
        {
          // Gold decorative elements
          ctx.fillStyle = "rgba(220, 190, 100, 0.9)";
          
          // Circular ornaments
          for (let i = 0; i < 3; i++) {
            ctx.beginPath();
            ctx.arc(
              -this.width / 2.2, 
              -this.height / 3.5 - i * this.height / 10,
              this.width / 50,
              0,
              Math.PI * 2
            );
            ctx.fill();
            ctx.strokeStyle = "rgba(100, 80, 40, 0.8)";
            ctx.lineWidth = 0.5;
            ctx.stroke();
          }
          
          // Curved decorative lines
          ctx.strokeStyle = "rgba(220, 190, 100, 0.8)";
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.arc(
            -this.width / 2.1,
            -this.height / 2.2,
            this.width / 20,
            Math.PI * 0.8,
            Math.PI * 1.5
          );
          ctx.stroke();
        }
        
        // Draw more detailed mast structure
        {
          // Main mast - thicker and more detailed
          ctx.fillStyle = "rgba(110, 80, 50, 0.9)";
          ctx.beginPath();
          ctx.rect(-this.width / 50, -this.height / 10, this.width / 25, -this.height * 1.0);
          ctx.fill();
          
          // Mast outline
          ctx.strokeStyle = "rgba(60, 40, 20, 0.8)";
          ctx.lineWidth = 0.5;
          ctx.stroke();
          
          // Mast reinforcement rings
          ctx.strokeStyle = "rgba(80, 60, 30, 0.9)";
          ctx.lineWidth = 1.5;
          for (let i = 1; i <= 3; i++) {
            ctx.beginPath();
            ctx.ellipse(
              0,
              -this.height / 10 - i * this.height / 4,
              this.width / 40,
              this.width / 100,
              0,
              0,
              Math.PI * 2
            );
            ctx.stroke();
          }
          
          // Draw sail support beam (yard) - more detailed
          ctx.fillStyle = "rgba(100, 80, 50, 0.9)";
          ctx.beginPath();
          ctx.rect(-this.width / 3, -this.height * 0.6 - this.width / 80, this.width / 1.5, this.width / 40);
          ctx.fill();
          ctx.strokeStyle = "rgba(60, 40, 20, 0.8)";
          ctx.lineWidth = 0.5;
          ctx.stroke();
          
          // Yard support ropes
          ctx.strokeStyle = "rgba(120, 100, 70, 0.7)";
          ctx.lineWidth = 0.8;
          
          // Left support rope
          ctx.beginPath();
          ctx.moveTo(-this.width / 3, -this.height * 0.6);
          ctx.lineTo(0, -this.height * 0.8);
          ctx.stroke();
          
          // Right support rope
          ctx.beginPath();
          ctx.moveTo(this.width / 3, -this.height * 0.6);
          ctx.lineTo(0, -this.height * 0.8);
          ctx.stroke();
        }
        
        // Draw rectangular sail with enhanced billowing animation
        {
          ctx.fillStyle = this.sailColor;
          ctx.beginPath();
          ctx.moveTo(-this.width / 3, -this.height * 0.6); // Left top corner
          
          // Draw top edge
          ctx.lineTo(this.width / 3, -this.height * 0.6); // Right top corner
          
          // Draw right edge with enhanced billowing
          for (let i = 1; i <= 8; i++) {
            const t = i / 8;
            const rightX = this.width / 3;
            const rightY = -this.height * 0.6 + t * (this.height * 0.5);
            
            // Add enhanced billowing effect with secondary wave
            const billowAmount = 
              Math.sin(time * 1.2 + this.sailBillowOffset + t * Math.PI) * (this.width / 22) +
              Math.sin(time * 2.2 + this.sailBillowOffset + t * Math.PI * 2) * (this.width / 45);
            
            ctx.lineTo(
              rightX - billowAmount,
              rightY
            );
          }
          
          // Draw bottom edge
          ctx.lineTo(-this.width / 3, -this.height * 0.1); // Left bottom corner
          
          // Draw left edge with enhanced billowing
          for (let i = 8; i >= 1; i--) {
            const t = i / 8;
            const leftX = -this.width / 3;
            const leftY = -this.height * 0.6 + t * (this.height * 0.5);
            
            // Add enhanced billowing effect (opposite phase) with secondary wave
            const billowAmount = 
              Math.sin(time * 1.2 + this.sailBillowOffset + Math.PI + t * Math.PI) * (this.width / 22) +
              Math.sin(time * 2.2 + this.sailBillowOffset + Math.PI * 1.5 + t * Math.PI * 2) * (this.width / 45);
            
            ctx.lineTo(
              leftX - billowAmount,
              leftY
            );
          }
          
          ctx.closePath();
          ctx.fill();
          
          // Sail outline for definition
          ctx.strokeStyle = "rgba(100, 90, 70, 0.3)";
          ctx.lineWidth = 0.5;
          ctx.stroke();
          
          // Draw sail details - horizontal lines and vertical reinforcement
          ctx.strokeStyle = "rgba(180, 160, 120, 0.6)";
          ctx.lineWidth = 0.7;
          
          // Horizontal reinforcement lines
          for (let i = 1; i < 5; i++) {
            const lineY = -this.height * 0.6 + i * (this.height * 0.5 / 5);
            
            ctx.beginPath();
            
            // Left point with enhanced billow
            const leftBillow = 
              Math.sin(time * 1.2 + this.sailBillowOffset + Math.PI + (i/5) * Math.PI) * (this.width / 22) +
              Math.sin(time * 2.2 + this.sailBillowOffset + Math.PI * 1.5 + (i/5) * Math.PI * 2) * (this.width / 45);
            ctx.moveTo(-this.width / 3 - leftBillow, lineY);
            
            // Right point with enhanced billow
            const rightBillow = 
              Math.sin(time * 1.2 + this.sailBillowOffset + (i/5) * Math.PI) * (this.width / 22) +
              Math.sin(time * 2.2 + this.sailBillowOffset + (i/5) * Math.PI * 2) * (this.width / 45);
            ctx.lineTo(this.width / 3 - rightBillow, lineY);
            
            ctx.stroke();
          }
          
          // Vertical center reinforcement
          ctx.beginPath();
          ctx.moveTo(0, -this.height * 0.6);
          ctx.lineTo(0, -this.height * 0.1);
          ctx.stroke();
        }
        
        // Draw shields along the sides
        {
          // Shield designs and patterns
          const shieldPatterns = [
            {
              mainColor: "rgba(180, 30, 30, 0.9)",  // Red
              borderColor: "rgba(240, 220, 160, 0.9)",  // Gold
              pattern: 0  // Circle
            },
            {
              mainColor: "rgba(30, 30, 150, 0.9)",  // Blue
              borderColor: "rgba(240, 220, 160, 0.9)",  // Gold
              pattern: 1  // Cross
            },
            {
              mainColor: "rgba(30, 120, 30, 0.9)",  // Green
              borderColor: "rgba(240, 220, 160, 0.9)",  // Gold
              pattern: 2  // Stripes
            }
          ];
          
          for (let i = -5; i <= 5; i++) {
            if (i === 0) continue; // Skip center
            
            const shieldX = i * (this.width / 12);
            const shieldY = -this.height / 15;
            const shieldWidth = this.width / 25;
            const shieldHeight = this.height / 10;
            
            // Select shield design based on position
            const shieldDesign = shieldPatterns[Math.abs(i) % shieldPatterns.length];
            
            // Draw shield base
            ctx.fillStyle = shieldDesign.mainColor;
            ctx.beginPath();
            ctx.ellipse(
              shieldX,
              shieldY,
              shieldWidth,
              shieldHeight,
              0,
              0,
              Math.PI * 2
            );
            ctx.fill();
            
            // Shield border
            ctx.strokeStyle = shieldDesign.borderColor;
            ctx.lineWidth = 0.8;
            ctx.stroke();
            
            // Draw shield pattern
            switch (shieldDesign.pattern) {
              case 0:  // Circle pattern
                ctx.fillStyle = shieldDesign.borderColor;
                ctx.beginPath();
                ctx.arc(
                  shieldX,
                  shieldY,
                  shieldWidth / 3,
                  0,
                  Math.PI * 2
                );
                ctx.fill();
                break;
                
              case 1:  // Cross pattern
                ctx.strokeStyle = shieldDesign.borderColor;
                ctx.lineWidth = shieldWidth / 6;
                ctx.beginPath();
                ctx.moveTo(shieldX, shieldY - shieldHeight * 0.7);
                ctx.lineTo(shieldX, shieldY + shieldHeight * 0.7);
                ctx.stroke();
                
                ctx.beginPath();
                ctx.moveTo(shieldX - shieldWidth * 0.7, shieldY);
                ctx.lineTo(shieldX + shieldWidth * 0.7, shieldY);
                ctx.stroke();
                break;
                
              case 2:  // Stripes pattern
                ctx.fillStyle = shieldDesign.borderColor;
                for (let j = -1; j <= 1; j += 2) {
                  ctx.beginPath();
                  ctx.rect(
                    shieldX - shieldWidth * 0.7,
                    shieldY + j * shieldHeight * 0.25,
                    shieldWidth * 1.4,
                    shieldHeight * 0.2
                  );
                  ctx.fill();
                }
                break;
            }
          }
        }
        
        // Draw animated oars
        this.drawGalleyOars(ctx, time, this.width, this.height);
        
        // Draw captain figure at stern
        ctx.fillStyle = "rgba(60, 50, 40, 0.9)";
        ctx.beginPath();
        ctx.arc(
          -this.width / 3,
          -this.height / 3,
          this.width / 30,
          0,
          Math.PI * 2
        );
        ctx.fill();
        
        // Captain's body
        ctx.beginPath();
        ctx.ellipse(
          -this.width / 3,
          -this.height / 3 + this.width / 20,
          this.width / 40,
          this.width / 20,
          0,
          0,
          Math.PI * 2
        );
        ctx.fill();
        
        // Draw drummer (for keeping rowing rhythm)
        ctx.fillStyle = "rgba(80, 70, 60, 0.9)";
        ctx.beginPath();
        ctx.arc(
          0,
          -this.height / 4,
          this.width / 35,
          0,
          Math.PI * 2
        );
        ctx.fill();
        
        // Drummer's body
        ctx.beginPath();
        ctx.ellipse(
          0,
          -this.height / 4 + this.width / 25,
          this.width / 45,
          this.width / 22,
          0,
          0,
          Math.PI * 2
        );
        ctx.fill();
        
        // Drummer's arm (animated)
        {
          const drummerArmAngle = Math.sin(time * 5) * 0.5;
          ctx.strokeStyle = "rgba(80, 70, 60, 0.9)";
          ctx.lineWidth = this.width / 100;
          ctx.beginPath();
          ctx.moveTo(0, -this.height / 4);
          ctx.lineTo(
            this.width / 20 * Math.cos(drummerArmAngle + Math.PI/4),
            -this.height / 4 + this.width / 20 * Math.sin(drummerArmAngle + Math.PI/4)
          );
          ctx.stroke();
        }
        
        // Drum
        ctx.fillStyle = "rgba(140, 120, 90, 0.9)";
        ctx.beginPath();
        ctx.ellipse(
          this.width / 40,
          -this.height / 4 + this.width / 30,
          this.width / 50,
          this.width / 70,
          0,
          0,
          Math.PI * 2
        );
        ctx.fill();
        ctx.strokeStyle = "rgba(60, 50, 40, 0.8)";
        ctx.lineWidth = 0.5;
        ctx.stroke();
        
        // Draw additional rowers
        for (let i = -2; i <= 2; i += 2) {
          if (i === 0) continue;
          
          const rowerX = i * (this.width / 10);
          const rowerY = -this.height / 6;
          
          // Rower's head
          ctx.fillStyle = "rgba(70, 60, 50, 0.9)";
          ctx.beginPath();
          ctx.arc(
            rowerX,
            rowerY,
            this.width / 40,
            0,
            Math.PI * 2
          );
          ctx.fill();
          
          // Rower's body
          ctx.beginPath();
          ctx.ellipse(
            rowerX,
            rowerY + this.width / 30,
            this.width / 50,
            this.width / 25,
            0,
            0,
            Math.PI * 2
          );
          ctx.fill();
        }
        
        // Draw Indonesian flag on the galley - positioned at top center
        // Always display the flag prominently at the top of the mast
        this.drawIndonesianFlag(
          ctx, 
          time, 
          0, // Centered horizontally
          -this.height * 1.05, // At the very top of the mast
          this.width / 4, // Wider flag
          this.height / 5 // Taller flag
        );
        break;
    }

    // Draw passengers on boats that have them (except pirate ship which already has them drawn)
    if (this.passengers.length > 0 && this.boatType !== 5) {
      this.drawPassengers(ctx, time);
    }
    
    // Restore context state
    ctx.restore();
  }
}

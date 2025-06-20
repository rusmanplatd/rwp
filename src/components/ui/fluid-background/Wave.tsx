export class Wave {
  canvas: HTMLCanvasElement;
  isDarkTheme: boolean;
  speed: number;
  amplitude: number;
  phase: number;
  frequency: number;
  secondaryFrequency: number;
  tertiaryFrequency: number;
  color: string;
  points: number;
  height: number;
  irregularityFactor: number;

  constructor(
    canvas: HTMLCanvasElement,
    isDarkTheme: boolean,
    speed: number,
    amplitude: number,
    phaseOffset: number
  ) {
    this.canvas = canvas;
    this.isDarkTheme = isDarkTheme;
    this.speed = speed * 0.5;
    this.amplitude = amplitude * 0.6;
    this.phase = phaseOffset * Math.PI * 2;
    
    // Reduced frequencies for softer, more gentle waves
    this.frequency = 0.002 + Math.random() * 0.003;
    // Softer secondary and tertiary frequencies
    this.secondaryFrequency = this.frequency * (1.1 + Math.random() * 0.8);
    this.tertiaryFrequency = this.frequency * (0.3 + Math.random() * 0.4);
    
    // More points for smoother waves
    this.points = Math.floor(canvas.width / window.devicePixelRatio / 4);
    
    // Position waves lower on the canvas (increased value means lower position)
    this.height = Math.random() * 0.15 + 0.75;
    
    // Reduced irregularity for smoother appearance
    this.irregularityFactor = 0.2 + Math.random() * 0.5;

    // Set colors based on theme with more realistic ocean colors
    if (isDarkTheme) {
      // Dark theme - deeper blue to dark purple range
      const hue = Math.random() * 40 + 210;
      const saturation = 60 + Math.random() * 15;
      const lightness = 25 + Math.random() * 15;
      const opacity = 0.12 + Math.random() * 0.06;
      this.color = `hsla(${hue}, ${saturation}%, ${lightness}%, ${opacity})`;
    } else {
      // Light theme - ocean blue range
      const hue = Math.random() * 30 + 195;
      const saturation = 65 + Math.random() * 15;
      const lightness = 35 + Math.random() * 15;
      const opacity = 0.12 + Math.random() * 0.06;
      this.color = `hsla(${hue}, ${saturation}%, ${lightness}%, ${opacity})`;
    }
  }

  // Add noise function for scattered effect
  noise(x: number, time: number): number {
    // Create a pseudo-random value based on position and time
    const noiseValue = Math.sin(x * 0.08 + time * 0.15) * 
                       Math.sin(x * 0.12 + time * 0.08) * 
                       Math.cos(x * 0.04 + time * 0.04);
    return noiseValue * this.irregularityFactor;
  }

  // Get wave height at a specific x position for boat positioning
  getWaveHeight(x: number, time: number): number {
    const width = this.canvas.width / window.devicePixelRatio;
    const height = this.canvas.height / window.devicePixelRatio;
    const centerY = height * this.height;

    // Calculate wave height at position x with scattered compound sine waves
    const normalizedX = (x / width) * this.points;
    
    // Add noise for scattered effect - reduced for softer look
    const noiseEffect = this.noise(x, time) * height * 0.02;
    
    const waveHeight =
      centerY +
      Math.sin(normalizedX * this.frequency + time * this.speed + this.phase) *
        (height * 0.06 * this.amplitude) +
      Math.sin(
        normalizedX * this.secondaryFrequency + 
          time * (this.speed * 0.5) +
          this.phase * 1.1
      ) *
        (height * 0.03 * this.amplitude) +
      Math.sin(
        normalizedX * this.tertiaryFrequency + 
          time * (this.speed * 0.3) +
          this.phase * 0.6
      ) *
        (height * 0.02 * this.amplitude) +
      noiseEffect;

    return waveHeight;
  }

  draw(
    ctx: CanvasRenderingContext2D,
    time: number,
    mouseX: number | null,
    mouseY: number | null
  ) {
    const width = this.canvas.width / window.devicePixelRatio;
    const height = this.canvas.height / window.devicePixelRatio;
    const centerY = height * this.height;

    // Create wave path
    ctx.beginPath();
    ctx.moveTo(0, centerY);

    // Calculate wave points with softer transitions
    for (let i = 0; i <= this.points; i++) {
      const x = (width / this.points) * i;
      

      // Base wave calculation with compound sine waves for softer look
      let y =
        centerY +
        Math.sin(i * this.frequency + time * this.speed + this.phase) *
          (height * 0.06 * this.amplitude) +
        Math.sin(
          i * this.secondaryFrequency + 
            time * (this.speed * 0.5) +
            this.phase * 1.1
        ) *
          (height * 0.03 * this.amplitude) +
        Math.sin(
          i * this.tertiaryFrequency + 
            time * (this.speed * 0.3) +
            this.phase * 0.6
        ) *
          (height * 0.02 * this.amplitude);

      // Add gentler mouse interaction
      if (mouseX !== null && mouseY !== null) {
        const distX = x - mouseX;
        const distY = y - mouseY;
        const distance = Math.sqrt(distX * distX + distY * distY);
        const maxDistance = 200;

        if (distance < maxDistance) {
          // Softer mouse interaction
          const force = (1 - distance / maxDistance) * (1 - distance / maxDistance) * 10 * this.amplitude;
          y += force * Math.sin(time * 1.2 + x * 0.008);
        }
      }

      ctx.lineTo(x, y);
    }

    // Complete the wave path to form a shape
    ctx.lineTo(width, height);
    ctx.lineTo(0, height);
    ctx.closePath();

    // Fill the wave with gradient
    const gradient = ctx.createLinearGradient(0, centerY - 100, 0, height);

    // Extract base color components
    const colorMatch = this.color.match(/hsla?\(([^)]+)\)/);
    if (colorMatch && colorMatch[1]) {
      const parts = colorMatch[1].split(",");
      const h = parts[0].trim();
      const s = parts[1].trim();
      const l = parts[2].trim();
      const a = parts[3] ? parseFloat(parts[3].trim()) : 1;

      // Smoother gradient transition with deeper fade
      gradient.addColorStop(0, `hsla(${h}, ${s}, ${l}, ${a * 0.7})`);
      gradient.addColorStop(0.5, `hsla(${h}, ${s}, ${l}, ${a * 0.5})`);
      gradient.addColorStop(0.8, `hsla(${h}, ${s}, ${l}, ${a * 0.2})`);
      gradient.addColorStop(1, `hsla(${h}, ${s}, ${l}, 0)`);
    } else {
      gradient.addColorStop(0, this.color);
      gradient.addColorStop(0.5, this.color.replace(/[^,]+(?=\))/, '0.4'));
      gradient.addColorStop(1, "rgba(0, 0, 0, 0)");
    }

    ctx.fillStyle = gradient;
    ctx.fill();

    // Add softer highlight line on top of the wave
    ctx.beginPath();
    ctx.moveTo(0, centerY);

    for (let i = 0; i <= this.points; i++) {
      const x = (width / this.points) * i;
      
      // Add noise for scattered effect - reduced for softer look
      const noiseEffect = this.noise(x, time) * height * 0.02;

      const y =
        centerY +
        Math.sin(i * this.frequency + time * this.speed + this.phase) *
          (height * 0.06 * this.amplitude) +
        Math.sin(
          i * this.secondaryFrequency + 
            time * (this.speed * 0.5) +
            this.phase * 1.1
        ) *
          (height * 0.03 * this.amplitude) +
        Math.sin(
          i * this.tertiaryFrequency + 
            time * (this.speed * 0.3) +
            this.phase * 0.6
        ) *
          (height * 0.02 * this.amplitude) +
        noiseEffect;

      ctx.lineTo(x, y);
    }

    // Style for highlight line - more subtle
    ctx.strokeStyle = this.isDarkTheme
      ? "rgba(255, 255, 255, 0.05)"
      : "rgba(255, 255, 255, 0.10)";
    ctx.lineWidth = 0.6;
    ctx.stroke();
  }
}

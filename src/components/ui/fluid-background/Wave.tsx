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
    this.speed = speed * 0.7;
    this.amplitude = amplitude * 0.8;
    this.phase = phaseOffset * Math.PI * 2;
    
    // Create more varied frequencies for scattered effect
    this.frequency = 0.003 + Math.random() * 0.004;
    // Add significantly different secondary and tertiary frequencies
    this.secondaryFrequency = this.frequency * (1.2 + Math.random() * 1.0); 
    this.tertiaryFrequency = this.frequency * (0.3 + Math.random() * 0.5);
    
    // More points for detailed scattered waves
    this.points = Math.floor(canvas.width / window.devicePixelRatio / 6);
    
    // Scattered heights - more variation
    this.height = Math.random() * 0.25 + 0.55;
    
    // Add irregularity factor for scattered appearance
    this.irregularityFactor = 0.3 + Math.random() * 0.7;

    // Set colors based on theme with more realistic ocean colors
    if (isDarkTheme) {
      // Dark theme - deeper blue to dark purple range
      const hue = Math.random() * 40 + 210; // Deep blue to purple range
      const saturation = 65 + Math.random() * 20;
      const lightness = 25 + Math.random() * 15;
      const opacity = 0.15 + Math.random() * 0.08;
      this.color = `hsla(${hue}, ${saturation}%, ${lightness}%, ${opacity})`;
    } else {
      // Light theme - ocean blue range
      const hue = Math.random() * 30 + 195; // Ocean blue range
      const saturation = 70 + Math.random() * 20;
      const lightness = 35 + Math.random() * 15;
      const opacity = 0.15 + Math.random() * 0.08;
      this.color = `hsla(${hue}, ${saturation}%, ${lightness}%, ${opacity})`;
    }
  }

  // Add noise function for scattered effect
  noise(x: number, time: number): number {
    // Create a pseudo-random value based on position and time
    const noiseValue = Math.sin(x * 0.1 + time * 0.2) * 
                       Math.sin(x * 0.15 + time * 0.1) * 
                       Math.cos(x * 0.05 + time * 0.05);
    return noiseValue * this.irregularityFactor;
  }

  // Get wave height at a specific x position for boat positioning
  getWaveHeight(x: number, time: number): number {
    const width = this.canvas.width / window.devicePixelRatio;
    const height = this.canvas.height / window.devicePixelRatio;
    const centerY = height * this.height;

    // Calculate wave height at position x with scattered compound sine waves
    const normalizedX = (x / width) * this.points;
    
    // Add noise for scattered effect
    const noiseEffect = this.noise(x, time) * height * 0.03;
    
    const waveHeight =
      centerY +
      Math.sin(normalizedX * this.frequency + time * this.speed + this.phase) *
        (height * 0.08 * this.amplitude) +
      Math.sin(
        normalizedX * this.secondaryFrequency + 
          time * (this.speed * 0.6) + 
          this.phase * 1.2
      ) *
        (height * 0.04 * this.amplitude) +
      Math.sin(
        normalizedX * this.tertiaryFrequency + 
          time * (this.speed * 0.4) + 
          this.phase * 0.7
      ) *
        (height * 0.03 * this.amplitude) +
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

    // Calculate wave points with scattered transitions
    for (let i = 0; i <= this.points; i++) {
      const x = (width / this.points) * i;
      
      // Add noise for scattered effect
      const noiseEffect = this.noise(x, time) * height * 0.03;

      // Base wave calculation with compound sine waves for scattered look
      let y =
        centerY +
        Math.sin(i * this.frequency + time * this.speed + this.phase) *
          (height * 0.08 * this.amplitude) +
        Math.sin(
          i * this.secondaryFrequency + 
            time * (this.speed * 0.6) + 
            this.phase * 1.2
        ) *
          (height * 0.04 * this.amplitude) +
        Math.sin(
          i * this.tertiaryFrequency + 
            time * (this.speed * 0.4) + 
            this.phase * 0.7
        ) *
          (height * 0.03 * this.amplitude) +
        // Add scattered pattern with noise
        noiseEffect;

      // Add gentler mouse interaction
      if (mouseX !== null && mouseY !== null) {
        const distX = x - mouseX;
        const distY = y - mouseY;
        const distance = Math.sqrt(distX * distX + distY * distY);
        const maxDistance = 180;

        if (distance < maxDistance) {
          // Scattered mouse interaction
          const force = (1 - distance / maxDistance) * (1 - distance / maxDistance) * 15 * this.amplitude;
          y += force * Math.sin(time * 1.5 + x * 0.01);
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
      gradient.addColorStop(0, `hsla(${h}, ${s}, ${l}, ${a * 0.8})`);
      gradient.addColorStop(0.4, `hsla(${h}, ${s}, ${l}, ${a * 0.6})`);
      gradient.addColorStop(0.7, `hsla(${h}, ${s}, ${l}, ${a * 0.3})`);
      gradient.addColorStop(1, `hsla(${h}, ${s}, ${l}, 0)`);
    } else {
      gradient.addColorStop(0, this.color);
      gradient.addColorStop(0.5, this.color.replace(/[^,]+(?=\))/, '0.5'));
      gradient.addColorStop(1, "rgba(0, 0, 0, 0)");
    }

    ctx.fillStyle = gradient;
    ctx.fill();

    // Add scattered highlight line on top of the wave
    ctx.beginPath();
    ctx.moveTo(0, centerY);

    for (let i = 0; i <= this.points; i++) {
      const x = (width / this.points) * i;
      
      // Add noise for scattered effect
      const noiseEffect = this.noise(x, time) * height * 0.03;

      const y =
        centerY +
        Math.sin(i * this.frequency + time * this.speed + this.phase) *
          (height * 0.08 * this.amplitude) +
        Math.sin(
          i * this.secondaryFrequency + 
            time * (this.speed * 0.6) + 
            this.phase * 1.2
        ) *
          (height * 0.04 * this.amplitude) +
        Math.sin(
          i * this.tertiaryFrequency + 
            time * (this.speed * 0.4) + 
            this.phase * 0.7
        ) *
          (height * 0.03 * this.amplitude) +
        noiseEffect;

      ctx.lineTo(x, y);
    }

    // Style for highlight line - more subtle
    ctx.strokeStyle = this.isDarkTheme
      ? "rgba(255, 255, 255, 0.07)"
      : "rgba(255, 255, 255, 0.15)";
    ctx.lineWidth = 0.8;
    ctx.stroke();
  }
}

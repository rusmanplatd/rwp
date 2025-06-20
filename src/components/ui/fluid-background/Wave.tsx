export class Wave {
  canvas: HTMLCanvasElement;
  isDarkTheme: boolean;
  speed: number;
  amplitude: number;
  phase: number;
  frequency: number;
  color: string;
  points: number;
  height: number;

  constructor(
    canvas: HTMLCanvasElement,
    isDarkTheme: boolean,
    speed: number,
    amplitude: number,
    phaseOffset: number
  ) {
    this.canvas = canvas;
    this.isDarkTheme = isDarkTheme;
    this.speed = speed * 0.7; // Reduce speed by 30% for softer movement
    this.amplitude = amplitude * 0.8; // Reduce amplitude by 20% for gentler waves
    this.phase = phaseOffset * Math.PI * 2;
    this.frequency = 0.003 + Math.random() * 0.003; // Lower frequency range for smoother waves
    this.points = Math.floor(canvas.width / window.devicePixelRatio / 8); // More points for smoother curves
    // Position waves lower: 60-80% from top instead of 20-50%
    this.height = Math.random() * 0.2 + 0.6;

    // Set colors based on theme with increased transparency for softer look
    if (isDarkTheme) {
      const hue = Math.random() * 60 + 200; // Blue to purple range
      const saturation = 70 + Math.random() * 20;
      const lightness = 60 + Math.random() * 20;
      const opacity = 0.12 + Math.random() * 0.08; // Reduced opacity
      this.color = `hsla(${hue}, ${saturation}%, ${lightness}%, ${opacity})`;
    } else {
      const hue = Math.random() * 60 + 190; // Blue range
      const saturation = 60 + Math.random() * 20;
      const lightness = 40 + Math.random() * 20;
      const opacity = 0.12 + Math.random() * 0.08; // Reduced opacity
      this.color = `hsla(${hue}, ${saturation}%, ${lightness}%, ${opacity})`;
    }
  }

  // Get wave height at a specific x position for boat positioning
  getWaveHeight(x: number, time: number): number {
    const width = this.canvas.width / window.devicePixelRatio;
    const height = this.canvas.height / window.devicePixelRatio;
    const centerY = height * this.height;

    // Calculate wave height at position x with smoother compound sine waves
    const normalizedX = (x / width) * this.points;
    const waveHeight =
      centerY +
      Math.sin(normalizedX * this.frequency + time * this.speed + this.phase) *
        (height * 0.08 * this.amplitude) + // Reduced primary wave height
      Math.sin(
        normalizedX * this.frequency * 1.5 + // Reduced secondary frequency
          time * (this.speed * 0.6) + // Slower secondary wave
          this.phase
      ) *
        (height * 0.04 * this.amplitude); // Reduced secondary wave height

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

    // Calculate wave points with smoother transitions
    for (let i = 0; i <= this.points; i++) {
      const x = (width / this.points) * i;

      // Base wave calculation with compound sine waves for more natural look
      // Using smoother wave combinations with reduced amplitudes
      let y =
        centerY +
        Math.sin(i * this.frequency + time * this.speed + this.phase) *
          (height * 0.08 * this.amplitude) + // Reduced primary wave height
        Math.sin(
          i * this.frequency * 1.5 + // Reduced secondary frequency
            time * (this.speed * 0.6) + // Slower secondary wave
            this.phase
        ) *
          (height * 0.04 * this.amplitude) + // Reduced secondary wave height
        // Add a third very subtle wave component for more natural movement
        Math.sin(
          i * this.frequency * 0.5 + // Very slow tertiary frequency
            time * (this.speed * 0.3) + // Very slow tertiary wave
            this.phase * 1.5
        ) *
          (height * 0.02 * this.amplitude); // Very subtle tertiary wave height

      // Add gentler mouse interaction
      if (mouseX !== null && mouseY !== null) {
        const distX = x - mouseX;
        const distY = y - mouseY;
        const distance = Math.sqrt(distX * distX + distY * distY);
        const maxDistance = 180; // Increased interaction radius

        if (distance < maxDistance) {
          // Smoother falloff for mouse interaction
          const force = (1 - distance / maxDistance) * (1 - distance / maxDistance) * 15 * this.amplitude;
          y += force * Math.sin(time * 1.5); // Gentler pulsating effect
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

      // Smoother gradient transition
      gradient.addColorStop(0, `hsla(${h}, ${s}, ${l}, ${a * 0.7})`);
      gradient.addColorStop(0.4, `hsla(${h}, ${s}, ${l}, ${a * 0.5})`);
      gradient.addColorStop(0.7, `hsla(${h}, ${s}, ${l}, ${a * 0.3})`);
      gradient.addColorStop(1, `hsla(${h}, ${s}, ${l}, 0)`);
    } else {
      gradient.addColorStop(0, this.color);
      gradient.addColorStop(0.5, this.color.replace(/[^,]+(?=\))/, '0.5'));
      gradient.addColorStop(1, "rgba(0, 0, 0, 0)");
    }

    ctx.fillStyle = gradient;
    ctx.fill();

    // Add softer highlight line on top of the wave for extra definition
    ctx.beginPath();
    ctx.moveTo(0, centerY);

    for (let i = 0; i <= this.points; i++) {
      const x = (width / this.points) * i;

      const y =
        centerY +
        Math.sin(i * this.frequency + time * this.speed + this.phase) *
          (height * 0.08 * this.amplitude) +
        Math.sin(
          i * this.frequency * 1.5 +
            time * (this.speed * 0.6) +
            this.phase
        ) *
          (height * 0.04 * this.amplitude) +
        Math.sin(
          i * this.frequency * 0.5 +
            time * (this.speed * 0.3) +
            this.phase * 1.5
        ) *
          (height * 0.02 * this.amplitude);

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

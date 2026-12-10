// Ambient café particles (dust motes, rain streaks, golden glints, midnight fireflies)
// + celebratory word-clear burst particles and rainbow sparkles.

export class ParticleLayer {
  constructor(canvas) {
    this.canvas = canvas;
    this.ctx = canvas.getContext('2d');
    this.theme = 'morning';
    this.ambient = [];
    this.bursts = [];
    this.width = 0;
    this.height = 0;

    this.resize();
    window.addEventListener('resize', () => this.resize());
    this.seedAmbient();
  }

  resize() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    this.width = window.innerWidth;
    this.height = window.innerHeight;
    this.canvas.width = Math.floor(this.width * dpr);
    this.canvas.height = Math.floor(this.height * dpr);
    this.ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  setTheme(themeId) {
    this.theme = themeId;
    this.seedAmbient();
  }

  seedAmbient() {
    this.ambient = [];
    const isRain = this.theme === 'rainy';
    const isXmas = this.theme === 'christmas';
    const count = isRain ? 55 : isXmas ? 46 : 28;
    for (let i = 0; i < count; i++) {
      const isSnowflake = isXmas && i % 4 !== 0;
      this.ambient.push({
        x: Math.random() * this.width,
        y: Math.random() * this.height,
        r: isSnowflake ? 1.8 + Math.random() * 2.8 : 1.5 + Math.random() * 2.8,
        vx: isRain ? -45 : isSnowflake ? (Math.random() - 0.5) * 14 : (Math.random() - 0.5) * 10,
        vy: isRain ? 320 + Math.random() * 140 : isSnowflake ? 26 + Math.random() * 28 : -6 - Math.random() * 12,
        phase: Math.random() * Math.PI * 2,
        alpha: isSnowflake ? 0.38 + Math.random() * 0.48 : 0.2 + Math.random() * 0.45,
        kind: isSnowflake ? 'snow' : 'mote'
      });
    }
  }

  spawnWordBurst(x, y, kind = 'task') {
    const count = kind === 'rainbow' ? 28 : kind === 'currency' ? 18 : 14;
    const rainbowPalette = ['#FF6B6B', '#FFB84D', '#FFE066', '#6BCB77', '#4D96FF', '#B983FF'];
    const currencyPalette = ['#FBBF24', '#FDE047', '#F59E0B', '#FFFBEB'];
    const taskPalette = ['#F5D0A9', '#E8A87C', '#98C1A9', '#FFF8EC'];

    const palette = kind === 'rainbow'
      ? rainbowPalette
      : kind === 'currency'
        ? currencyPalette
        : taskPalette;

    for (let i = 0; i < count; i++) {
      const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.35;
      const speed = (kind === 'rainbow' ? 95 : 70) + Math.random() * 110;
      this.bursts.push({
        x,
        y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 40,
        r: kind === 'rainbow' ? 3 + Math.random() * 4 : 2.5 + Math.random() * 3,
        color: palette[i % palette.length],
        life: 0,
        maxLife: 0.55 + Math.random() * 0.35,
        shape: kind === 'currency' ? 'diamond' : 'circle'
      });
    }
  }

  updateAndDraw(dt, timeScale = 1) {
    const ctx = this.ctx;
    ctx.clearRect(0, 0, this.width, this.height);

    // Draw ambient café particles
    const ambScale = 0.45 + 0.55 * timeScale;
    for (const p of this.ambient) {
      p.phase += dt * 1.4;
      p.x += (p.vx + (this.theme !== 'rainy' ? Math.sin(p.phase) * 7 : 0)) * dt * ambScale;
      p.y += p.vy * dt * ambScale;

      if (p.y < -20) p.y = this.height + 15;
      if (p.y > this.height + 20) p.y = -15;
      if (p.x < -20) p.x = this.width + 15;
      if (p.x > this.width + 20) p.x = -15;

      if (this.theme === 'rainy') {
        ctx.strokeStyle = `rgba(215, 232, 248, ${p.alpha * 0.45})`;
        ctx.lineWidth = 1.2;
        ctx.beginPath();
        ctx.moveTo(p.x, p.y);
        ctx.lineTo(p.x - 4, p.y + 18);
        ctx.stroke();
      } else if (p.kind === 'snow') {
        ctx.fillStyle = `rgba(255, 255, 255, ${p.alpha})`;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fill();
      } else {
        const pulse = 0.65 + 0.35 * Math.sin(p.phase * 1.8);
        const color = this.theme === 'midnight' || this.theme === 'christmas'
          ? `rgba(255, 224, 140, ${p.alpha * pulse})`
          : this.theme === 'golden'
            ? `rgba(255, 210, 145, ${p.alpha * pulse})`
            : `rgba(255, 248, 220, ${p.alpha * pulse})`;
        ctx.fillStyle = color;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    // Draw burst particles
    for (let i = this.bursts.length - 1; i >= 0; i--) {
      const b = this.bursts[i];
      b.life += dt;
      if (b.life >= b.maxLife) {
        this.bursts.splice(i, 1);
        continue;
      }
      b.vy += 170 * dt;
      b.x += b.vx * dt;
      b.y += b.vy * dt;

      const t = 1 - b.life / b.maxLife;
      ctx.save();
      ctx.globalAlpha = Math.max(0, t);
      ctx.fillStyle = b.color;
      if (b.shape === 'diamond') {
        ctx.translate(b.x, b.y);
        ctx.rotate(Math.PI / 4);
        ctx.fillRect(-b.r, -b.r, b.r * 2, b.r * 2);
      } else {
        ctx.beginPath();
        ctx.arc(b.x, b.y, b.r * (0.4 + 0.6 * t), 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
    }
  }
}

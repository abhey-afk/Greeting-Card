/** Fixed-capacity, allocation-free per-frame particle pool. Shapes: 0 trail, 1 petal, 2 confetti. */
const STRIDE = 10;
export class FireworksPool {
  private capacity = 1300;
  private values = new Float32Array(this.capacity * STRIDE);
  private active = new Uint8Array(this.capacity);
  private trails = new Float32Array(this.capacity * 12);
  private cursor = 0;
  private palette = ['#ffe3a9', '#f8a8ca', '#ddc0ff', '#fff3d5', '#e7a97f'];
  private flashes: { x: number; y: number; life: number; size: number }[] = [];
  private spawn(x: number, y: number, vx: number, vy: number, life: number, color: number, gravity = 24, shape = 0) {
    const id = this.cursor++ % this.capacity;
    this.active[id] = 1;
    this.values.set([x, y, vx, vy, life, life, color, gravity, .7 + Math.random() * .8, shape], id * STRIDE);
    for (let j = 0; j < 6; j++) { this.trails[id * 12 + j * 2] = x; this.trails[id * 12 + j * 2 + 1] = y; }
  }
  /** 0 peony, 1 tilted ring, 2 willow, 3 double ring. */
  burst(x: number, y: number, pattern: number, small: boolean, color = Math.floor(Math.random() * 5)) {
    const count = small ? 55 : 100;
    if (this.flashes.length < 6) this.flashes.push({ x, y, life: 1, size: small ? 90 : 190 });
    for (let i = 0; i < count; i++) {
      const angle = i / count * Math.PI * 2, inner = pattern === 3 && i % 2 === 0;
      const speed = pattern === 1 ? 95 : pattern === 3 ? (inner ? 60 : small ? 115 : 165) : 55 + Math.random() * (small ? 105 : 175);
      const life = pattern === 2 ? 2.5 + Math.random() : 1.5 + Math.random();
      this.spawn(x, y, Math.cos(angle) * speed, Math.sin(angle) * speed * (pattern === 1 ? .5 : 1), life, inner ? (color + 1) % 5 : color, pattern === 2 ? 40 : 24);
    }
  }
  sparkle(x: number, y: number, count = 16) {
    for (let i = 0; i < count; i++) {
      const angle = Math.random() * Math.PI * 2, speed = 25 + Math.random() * 95;
      this.spawn(x, y, Math.cos(angle) * speed, Math.sin(angle) * speed, .5 + Math.random() * .6, i % 2 ? 0 : 1, 60);
    }
  }
  confetti(x: number, y: number, count = 46) {
    for (let i = 0; i < count; i++) {
      const angle = -Math.PI / 2 + (Math.random() - .5) * 2.1, speed = 140 + Math.random() * 230;
      this.spawn(x, y, Math.cos(angle) * speed, Math.sin(angle) * speed, 1.6 + Math.random() * 1.2, i % 5, 230, 2);
    }
  }
  petals(x: number, y: number, count = 18) {
    for (let i = 0; i < count; i++) {
      const angle = Math.random() * Math.PI * 2, speed = 40 + Math.random() * 130;
      this.spawn(x, y, Math.cos(angle) * speed, Math.sin(angle) * speed - 40, 2.5 + Math.random() * 2, 1, 38, 1);
    }
  }
  render(ctx: CanvasRenderingContext2D, dt: number) {
    const p = this.values;
    ctx.lineCap = 'round';
    ctx.globalCompositeOperation = 'lighter';
    for (const flash of this.flashes) {
      flash.life -= dt * 2.2;
      if (flash.life <= 0) continue;
      const glow = ctx.createRadialGradient(flash.x, flash.y, 0, flash.x, flash.y, flash.size);
      glow.addColorStop(0, '#ffe2b4'); glow.addColorStop(.3, '#e58fae55'); glow.addColorStop(1, '#00000000');
      ctx.globalAlpha = flash.life * .55; ctx.fillStyle = glow;
      ctx.fillRect(flash.x - flash.size, flash.y - flash.size, flash.size * 2, flash.size * 2);
    }
    if (this.flashes.length && this.flashes[0].life <= 0) this.flashes.shift();
    ctx.globalCompositeOperation = 'source-over';
    for (let i = 0; i < this.capacity; i++) {
      if (!this.active[i]) continue;
      const at = i * STRIDE, tr = i * 12;
      p[at + 4] -= dt;
      if (p[at + 4] <= 0) { this.active[i] = 0; continue; }
      const fade = p[at + 4] / p[at + 5], shape = p[at + 9];
      if (shape === 0) {
        for (let j = 0; j < 10; j++) this.trails[tr + j] = this.trails[tr + j + 2];
        this.trails[tr + 10] = p[at]; this.trails[tr + 11] = p[at + 1];
      }
      p[at] += p[at + 2] * dt; p[at + 1] += p[at + 3] * dt;
      p[at + 2] *= Math.pow(shape ? .965 : .985, dt * 60); if (shape) p[at + 3] *= Math.pow(.975, dt * 60);
      p[at + 3] += p[at + 7] * dt;
      if (shape) {
        const spin = p[at + 4] * (shape === 2 ? 7 : 2) + i;
        ctx.globalAlpha = Math.min(1, fade * 2.4) * (shape === 2 ? .95 : .75);
        ctx.fillStyle = shape === 2 ? this.palette[p[at + 6]] : '#d9809f';
        ctx.beginPath();
        ctx.ellipse(p[at], p[at + 1], shape === 2 ? 4.5 : 7, Math.max(.7, Math.abs(Math.sin(spin)) * (shape === 2 ? 3 : 4)), spin * .5, 0, Math.PI * 2);
        ctx.fill();
        continue;
      }
      ctx.globalAlpha = fade * .7;
      ctx.strokeStyle = this.palette[p[at + 6]]; ctx.lineWidth = p[at + 8];
      ctx.beginPath(); ctx.moveTo(this.trails[tr], this.trails[tr + 1]);
      for (let j = 2; j < 12; j += 2) ctx.lineTo(this.trails[tr + j], this.trails[tr + j + 1]);
      ctx.lineTo(p[at], p[at + 1]); ctx.stroke();
      ctx.globalAlpha = fade;
      ctx.fillStyle = '#fff5e4'; ctx.beginPath(); ctx.arc(p[at], p[at + 1], 1.2, 0, Math.PI * 2); ctx.fill();
    }
    ctx.globalAlpha = 1;
  }
}

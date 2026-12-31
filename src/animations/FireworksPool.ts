/** Fixed-capacity, allocation-free per-frame particle pool. */
export class FireworksPool {
  private capacity = 720;
  private values = new Float32Array(this.capacity * 9);
  private active = new Uint8Array(this.capacity);
  private trails = new Float32Array(this.capacity * 12);
  private cursor = 0;
  private palette = ['#ffe3a9', '#f8a8ca', '#ddc0ff', '#fff3d5'];
  private spawn(x: number, y: number, vx: number, vy: number, life: number, color: number, gravity = 24) {
    const id = this.cursor++ % this.capacity, at = id * 9;
    this.active[id] = 1;
    this.values.set([x, y, vx, vy, life, life, color, gravity, .7 + Math.random() * .8], at);
    for (let j = 0; j < 6; j++) { this.trails[id * 12 + j * 2] = x; this.trails[id * 12 + j * 2 + 1] = y; }
  }
  burst(x: number, y: number, pattern: number, small: boolean, color = Math.floor(Math.random() * 4)) {
    const count = small ? 55 : 90;
    for (let i = 0; i < count; i++) {
      const angle = i / count * Math.PI * 2;
      const speed = pattern === 1 ? 95 : 55 + Math.random() * (small ? 105 : 165);
      const life = pattern === 2 ? 2.5 + Math.random() : 1.5 + Math.random();
      this.spawn(x, y, Math.cos(angle) * speed, Math.sin(angle) * speed * (pattern === 1 ? .5 : 1), life, color, pattern === 2 ? 40 : 24);
    }
  }
  render(ctx: CanvasRenderingContext2D, dt: number) {
    const p = this.values;
    ctx.lineCap = 'round';
    for (let i = 0; i < this.capacity; i++) {
      if (!this.active[i]) continue;
      const at = i * 9, tr = i * 12;
      p[at + 4] -= dt;
      if (p[at + 4] <= 0) { this.active[i] = 0; continue; }
      for (let j = 0; j < 10; j++) this.trails[tr + j] = this.trails[tr + j + 2];
      this.trails[tr + 10] = p[at]; this.trails[tr + 11] = p[at + 1];
      p[at] += p[at + 2] * dt; p[at + 1] += p[at + 3] * dt;
      p[at + 2] *= Math.pow(.985, dt * 60); p[at + 3] += p[at + 7] * dt;
      const fade = p[at + 4] / p[at + 5];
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

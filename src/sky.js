// The backdrop behind the room: falling snow by day, twinkling stars by night. Decoration only.
const TAU = Math.PI * 2;
const sprite = (size, draw) => { const c = document.createElement('canvas'); c.width = c.height = size; const g = c.getContext('2d'); g.translate(size / 2, size / 2); draw(g, size / 2); return c; };

function flakeSprites() {
  const shade = (g) => { g.shadowColor = 'rgba(58, 84, 110, .45)'; g.shadowBlur = 7; }; // keeps white snow visible on pale walls
  const dot = sprite(48, (g, r) => { shade(g); g.fillStyle = '#fff'; g.beginPath(); g.arc(0, 0, r * 0.62, 0, TAU); g.fill(); });
  const crystal = sprite(96, (g, r) => {
    shade(g); g.strokeStyle = '#fff'; g.lineWidth = 6.5; g.lineCap = 'round'; g.beginPath();
    for (let i = 0; i < 6; i++) { const a = (i * TAU) / 6, at = (d, off = 0) => [Math.cos(a + off) * r * d, Math.sin(a + off) * r * d]; g.moveTo(0, 0); g.lineTo(...at(0.8)); for (const s of [-1, 1]) { g.moveTo(...at(0.46)); g.lineTo(...at(0.7, s * 0.36)); } }
    g.stroke();
  });
  return [dot, crystal];
}
const starSprite = (colour, glow) => sprite(96, (g, r) => { // the four-pointed sparkle from the logo, in a soft halo
  const halo = g.createRadialGradient(0, 0, 0, 0, 0, r); halo.addColorStop(0, glow); halo.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = halo; g.fillRect(-r, -r, r * 2, r * 2);
  const p = r * 0.86, q = p * 0.13; g.fillStyle = colour; g.beginPath(); g.moveTo(0, -p); g.quadraticCurveTo(q, -q, p, 0); g.quadraticCurveTo(q, q, 0, p); g.quadraticCurveTo(-q, q, -p, 0); g.quadraticCurveTo(-q, -q, 0, -p); g.fill();
});

/** Returns draw(dt, dusk): dusk runs from 0 (day) to 1 (night). With `still` nothing moves. */
export function makeSky(canvas, still) {
  const g = canvas.getContext('2d'), flakes = flakeSprites(), stars = [starSprite('#fffbe6', 'rgba(255,244,200,.35)'), starSprite('#ffd970', 'rgba(255,205,90,.35)'), starSprite('#dbe8ff', 'rgba(170,200,255,.35)')];
  const rnd = Math.random, snow = [], sky = [];
  for (let i = 0; i < 150; i++) { const near = rnd(); snow.push({ x: rnd(), y: rnd(), near, sort: i % 4 === 0 ? 1 : 0, size: i % 4 === 0 ? 13 + near * 11 : 5 + near * 8, fall: 16 + near * 34, sway: 8 + rnd() * 18, beat: 0.3 + rnd() * 0.6, phase: rnd() * TAU, spin: (rnd() - 0.5) * 0.9 }); }
  for (let i = 0; i < 150; i++) { const big = i % 5 === 0; sky.push({ x: rnd(), y: rnd(), size: big ? 15 + rnd() * 15 : 4 + rnd() * 6, look: i % 3, beat: 0.6 + rnd() * 1.7, phase: rnd() * TAU, low: big ? 0.12 : 0.35 }); }
  let W = 0, H = 0, clock = 0, shown = -1;
  return function draw(dt, dusk) {
    if (W !== innerWidth || H !== innerHeight) { W = innerWidth; H = innerHeight; const r = Math.min(devicePixelRatio, 2); canvas.width = W * r; canvas.height = H * r; g.setTransform(r, 0, 0, r, 0, 0); shown = -1; }
    if (still && Math.abs(shown - dusk) < 0.002) return; // nothing has changed
    shown = dusk; if (!still) clock += dt;
    const n = Math.round(Math.min(1, (W * H) / 1100000) * 150); // fewer on small screens
    g.clearRect(0, 0, W, H);
    if (dusk < 0.98) for (const f of snow.slice(0, n)) {
      const y = ((f.y * (H + 40) + clock * f.fall) % (H + 40)) - 20, x = f.x * W + Math.sin(clock * f.beat + f.phase) * f.sway, a = f.spin * clock + f.phase;
      g.globalAlpha = (1 - dusk) * (0.6 + f.near * 0.4);
      if (f.sort) { g.save(); g.translate(x, y); g.rotate(a); g.drawImage(flakes[1], -f.size / 2, -f.size / 2, f.size, f.size); g.restore(); } else g.drawImage(flakes[0], x - f.size / 2, y - f.size / 2, f.size, f.size);
    }
    if (dusk > 0.02) for (const s of sky.slice(0, n)) {
      const t = 0.5 + 0.5 * Math.sin(clock * s.beat + s.phase), k = s.low + (1 - s.low) * t * t, d = s.size * (0.7 + 0.3 * k);
      g.globalAlpha = dusk * k; g.drawImage(stars[s.look], s.x * W - d / 2, s.y * H - d / 2, d, d);
    }
    g.globalAlpha = 1;
  };
}

// The Grand Staircase: stairs that change their minds, portraits that talk back, four common-room doors.
import { box, cyl, ball, tor, cap, lathe, group, label, run, smooth, flame, flicker, C, metal, brass, ring } from '../kit.js';
import { person, face, wand, owl, owlTick, crest, HOUSES, LOOKS, kid, adult, mcgonagall } from '../people.js';

const { PI, sin, cos, abs } = Math;
const STONE = '#c3b69c', STONE2 = '#a3967e', OAK = '#6d4527', GILT = '#cf9c3c', INK = '#2b2430';

/** 0..1..0 with long pauses at both ends, the way the staircases move. */
const swing = (c) => { const u = (c / 5) % 2; return u < 1 ? smooth((u - 0.45) * 1.9) : 1 - smooth((u - 1.45) * 1.9); };
const step = (g, x, y, z, w, d) => { box(g, w, 0.16, d, x, y, z, STONE, { r: 0.03, rough: 0.9 }); box(g, w * 0.96, 0.05, d * 0.6, x, y + 0.13, z, '#93302f', { r: 0.02, rough: 1 }); };

/* ---------- portraits ---------- */
/** Gilded frame; paint(canvas, parts) works in a group squashed flat against the canvas. */
function painting(g, p, w, h, bg, paint, fr = GILT) {
  const f = 0.11;
  box(g, w - 0.06, h - 0.06, 0.04, 0, 0.03, -0.105, bg, { r: 0.01, rough: 1 });
  [0, h - f].forEach((y) => box(g, w, f, 0.17, 0, y, -0.03, fr, { ...brass, r: 0.04 }));
  [-1, 1].forEach((k) => { box(g, f, h, 0.17, k * (w - f) / 2, 0, -0.03, fr, { ...brass, r: 0.04 }); [0.06, h - 0.06].forEach((y) => ball(g, 0.085, k * (w / 2 - 0.06), y, 0.02, fr, { ...brass, s: [1, 1, 0.6] })); });
  const cv = group(g, 0, 0, -0.08); cv.scale.z = 0.14;
  paint(cv, p);
}
/** Shoulders-up sitter: returns the head so it can nod, blink and snore. */
function sitter(cv, x, y, s, look) {
  const n = group(cv, x, y, 0); n.scale.setScalar(s);
  ball(n, 0.52, 0, 0, 0, look.robe || '#5b3a5e', { s: [1.15, 0.8, 0.8], rough: 1 });
  if (look.collar) tor(n, 0.24, 0.08, 0, 0.36, 0.2, look.collar, { rot: [PI / 2.3, 0, 0] });
  return face(n, 0, 0.72, 0.15, look);
}
const hills = (cv, w, c1, c2) => { box(cv, w, 0.16, 0.1, 0, 0.06, 0, c2); ball(cv, w * 0.32, -w * 0.17, 0.12, 0.1, c1, { half: true, s: [1, 0.75, 0.5] }); ball(cv, w * 0.31, w * 0.18, 0.1, 0.3, c2, { half: true, s: [1, 0.65, 0.5] }); };
const nod = (p, t) => { const q = t + p.seed; p.h.rotation.z = sin(q * 0.6) * 0.09; p.h.rotation.y = sin(q * 0.35) * 0.35; };
const portrait = (id, name, w, h, bg, paint, tick, extra = {}) => ({ id, name, cat: 'paintings', kind: 'wall', size: [w, h, 0.25], build: (g, p) => painting(g, p, w, h, bg, paint, extra.frame), tick, ...extra });

/* ---------- common-room entrances ---------- */
/** Stone arch with a glowing room behind; returns the hinge the door hangs on. */
function doorway(g, p, glow, stone = STONE) {
  p.glow = box(g, 1.62, 2.3, 0.06, 0, 0, -0.3, glow, { own: true, unlit: true, rough: 1, glow: 0.35, r: 0.01 });
  cyl(g, 0.81, 0.81, 0.06, 0, 2.27, -0.3, glow, { mat: p.glow.material, rot: [PI / 2, 0, 0] });
  [-1, 1].forEach((k) => { for (let i = 0; i < 5; i++) box(g, 0.32, 0.45, 0.55, k * 0.955, i * 0.46, -0.1, i % 2 ? stone : STONE2, { r: 0.035, rough: 0.95 }); });
  for (let i = 0; i < 9; i++) { const a = (i + 0.5) / 9 * PI; box(g, 0.31, 0.32, 0.55, cos(a) * 0.95, 2.14 + sin(a) * 0.95, -0.1, i % 2 ? stone : STONE2, { r: 0.035, rough: 0.95, rot: [0, 0, a - PI / 2] }); }
  return p.hinge = group(g, -0.78, 0, -0.18);
}
const leafDoor = (n, c, th = 0.14) => { box(n, 1.54, 2.27, th, 0.78, 0.02, 0, c, { r: 0.02 }); cyl(n, 0.77, 0.77, th, 0.78, 2.27 - th / 2, 0, c, { rot: [PI / 2, 0, 0] }); };
const opens = (p, t, k) => { p.hinge.rotation.y = -k * 1.75; p.glow.material.emissiveIntensity = 0.25 + k * 0.75; };
const door = { cat: 'houses', kind: 'wall', door: true, size: [2.25, 3.5, 0.75] };

const banner = (house, name) => ({
  id: `h_banner_${house}`, name: `${name} banner`, cat: 'houses', kind: 'wall', size: [1.25, 2.5, 0.25],
  build(g, p) {
    const [a, b] = HOUSES[house]; cap(g, 0.035, 1.12, 0, 2.42, 0, GILT, { ...brass, rot: [0, 0, PI / 2] }); p.n = group(g, 0, 2.42, 0);
    box(p.n, 1.02, 1.95, 0.04, 0, -1.95, 0, a, { r: 0.015, rough: 1 }); [-1, 1].forEach((k) => { box(p.n, 0.07, 1.95, 0.05, k * 0.42, -1.95, 0, b, { r: 0.015, rough: 1 }); cyl(p.n, 0.255, 0.255, 0.04, k * 0.255, -1.96, 0, a, { seg: 3, rot: [PI / 2, PI, 0], rough: 1 }); });
    crest(p.n, house, 0, -0.95, 0.03, 0.85);
  },
  tick(p, t) { p.n.rotation.x = sin(t * 0.9 + p.seed) * 0.012; },
});

const catalog = [
  /* ===== STAIRS & STONE ===== */
  {
    id: 'h_stair', name: 'Moving staircase', cat: 'castle', kind: 'floor', size: [3.5, 3.4, 3.5], count: 2, on: true, act: ['Let it move', 'Hold still'],
    surfaces: [[-1.3, -1.3, 0.85, 0.85, 2.5]],
    build(g, p) {
      [[1.0, 0, 0.3], [0.78, 0.28, 2.0], [0.9, 2.2, 0.3]].forEach(([w, y, h]) => box(g, w * 0.88, h, w * 0.88, -1.3, y, -1.3, y ? STONE : STONE2, { r: 0.05, rough: 0.95 }));
      const f = p.f = group(g, -1.3, 0, -1.3), n = 10;
      for (let i = 0; i < n; i++) {
        const x = 0.5 + i * 0.262, y = 2.32 - i * 0.232; step(f, x, y, 0, 0.3, 0.8);
        [-1, 1].forEach((k) => { cyl(f, 0.028, 0.036, 0.5, x, y + 0.16, k * 0.35, STONE, { seg: 8 }); box(f, 0.38, 0.09, 0.1, x, y + 0.63, k * 0.35, STONE2, { r: 0.03, rot: [0, 0, -0.72] }); });
      }
      box(f, 3.3, 0.16, 0.6, 1.68, 1.04, 0, STONE2, { r: 0.04, rot: [0, 0, -0.725] });
      [-1, 1].forEach((k) => { box(f, 0.13, 0.95, 0.13, 2.9, 0.12, k * 0.34, STONE, { r: 0.03 }); ball(f, 0.1, 2.9, 1.12, k * 0.34, STONE); });
    },
    tick(p, t, k) { p.f.rotation.y = -swing(run(p, t, k) + p.seed) * PI / 2; },
  },
  {
    id: 'h_flight', name: 'Wandering wall stairs', cat: 'castle', kind: 'wall', size: [3.5, 3, 1.1], count: 2, on: true, act: ['Let it move', 'Hold still'],
    build(g, p) { // one solid flight, a little shorter than its place on the wall, so it has room to glide
      const f = p.f = group(g), n = 9; p.g = g; p.s = []; p.b = [];
      for (let i = 0; i < n; i++) { const m = group(f, (i - 4) * 0.282, 0, 0); step(m, 0, 0, 0, 0.3, 0.95); box(m, 0.29, 0.16, 0.8, 0, -0.13, 0, STONE2, { r: 0.04 }); cyl(m, 0.03, 0.038, 0.5, 0, 0.16, 0.42, STONE, { seg: 8 }); p.s.push(m); }
      p.b.push(box(f, 2.95, 0.09, 0.11, 0, 1.76, 0.42, STONE2, { r: 0.035 }), box(f, 2.8, 0.14, 0.6, 0, 0.88, 0, STONE2, { r: 0.04 }));
      p.e = [-1, 1].map((k) => { const m = group(f, k * 1.2, 0, 0.42); box(m, 0.13, 0.85, 0.13, 0, 0, 0, STONE, { r: 0.03 }); ball(m, 0.09, 0, 0.9, 0, STONE); return m; });
    },
    tick(p, t, k) {
      const up = abs(sin(p.g.parent?.rotation.y || 0)) > 0.5 ? 1 : -1; // on either wall it climbs towards the corner of the room
      if (up !== p.up) { p.up = up; p.s.forEach((m, i) => { m.position.y = 1.02 + up * (i - 4) * 0.2; }); p.b.forEach((b) => { b.rotation.z = up * Math.atan2(0.2, 0.282); }); p.e.forEach((m, i) => { m.position.y = 1.02 + up * (i * 2 - 1) * 0.85; }); }
      p.f.position.x = (swing(run(p, t, k) + p.seed) - 0.5) * 0.86; // sideways only
    },
  },
  {
    id: 'h_armour', name: 'Suit of armour', cat: 'castle', kind: 'floor', hugsWall: true, size: [1.25, 3, 1.25], count: 2, act: ['Salute', 'At ease'],
    build(g, p) {
      const S = '#aeb8c0', D = '#7f8a94', M = { metal: 0.7, rough: 0.35 };
      box(g, 1, 0.22, 0.95, 0, 0, 0, STONE2, { r: 0.05 }); [-1, 1].forEach((k) => { ball(g, 0.14, k * 0.17, 0.3, 0.1, D, { ...M, s: [0.9, 0.6, 1.5] }); cyl(g, 0.13, 0.1, 0.42, k * 0.17, 0.3, 0, S, M); ball(g, 0.13, k * 0.17, 0.74, 0.03, D, M); cyl(g, 0.16, 0.13, 0.35, k * 0.17, 0.78, 0, S, M); });
      cyl(g, 0.24, 0.34, 0.25, 0, 1.06, 0, D, M); lathe(g, [[0.2, 0], [0.33, 0.25], [0.36, 0.5], [0.18, 0.72], [0, 0.74]], 0, 1.27, 0, S, M); box(g, 0.03, 0.5, 0.03, 0, 1.4, 0.35, GILT, brass);
      const arm = (k) => { const a = group(g, k * 0.38, 1.85, 0); ball(a, 0.17, 0, 0, 0, D, M); cyl(a, 0.09, 0.09, 0.36, k * 0.05, -0.42, 0, S, M); const e = group(a, k * 0.06, -0.42, 0); ball(e, 0.1, 0, 0, 0, D, M); cyl(e, 0.09, 0.07, 0.34, 0, -0.36, 0.02, S, M); ball(e, 0.1, 0, -0.4, 0.03, D, M); return [a, e]; };
      arm(-1); p.a = arm(1); cyl(g, 0.025, 0.025, 2.1, -0.47, 0.22, 0.2, OAK); cyl(g, 0, 0.07, 0.3, -0.47, 2.3, 0.2, S, M);
      const h = p.h = group(g, 0, 2.2, 0); cyl(h, 0.2, 0.22, 0.32, 0, -0.14, 0, S, M); ball(h, 0.2, 0, 0.18, 0, S, M); box(h, 0.3, 0.05, 0.1, 0, 0.05, 0.16, INK, { r: 0.02 }); p.v = group(h, 0, 0.12, 0); cyl(p.v, 0.23, 0.19, 0.2, 0, -0.18, 0.05, D, M); ball(h, 0.1, 0, 0.42, -0.06, '#a02c2c', { s: [0.6, 1.4, 1.4], rough: 1 });
    },
    tick(p, t, k) { p.v.rotation.x = -k * 0.75; p.a[0].rotation.z = k * 1.35; p.a[1].rotation.z = k * 1.85; p.h.rotation.y = sin(t * 0.5 + p.seed) * 0.25; },
  },
  {
    id: 'h_gargoyle', name: 'Griffin statue', cat: 'castle', kind: 'floor', hugsWall: true, size: [1.5, 2.75, 1.5],
    build(g) { box(g, 1.4, 0.25, 1.4, 0, 0, 0, STONE2, { r: 0.05 }); box(g, 1.15, 0.65, 1.15, 0, 0.24, 0, STONE, { r: 0.05 }); const S = '#a79c8a', y = 0.88; ball(g, 0.36, 0, y + 0.42, -0.1, S, { s: [0.95, 1.25, 1], rough: 1 }); [-1, 1].forEach((k) => { cap(g, 0.1, 0.42, k * 0.18, y + 0.28, 0.28, S, { rough: 1 }); ball(g, 0.12, k * 0.18, y + 0.07, 0.36, S, { s: [1, 0.6, 1.3] }); ball(g, 0.2, k * 0.26, y + 0.17, -0.2, S, { rough: 1 }); for (let i = 0; i < 4; i++) cap(g, 0.06, 0.62 - i * 0.1, k * (0.32 + i * 0.085), y + 0.98 - i * 0.12, -0.3, S, { rot: [0, 0, -k * (0.12 + i * 0.2)], rough: 1 }); cyl(g, 0, 0.07, 0.18, k * 0.14, y + 1.33, 0.02, S); ball(g, 0.03, k * 0.1, y + 1.17, 0.29, GILT, { glow: 0.3 }); }); ball(g, 0.25, 0, y + 1.12, 0.08, S, { rough: 1 }); cyl(g, 0.09, 0.01, 0.25, 0, y + 0.92, 0.34, S, { rot: [-0.9, 0, 0], seg: 10 }); },
  },
  { id: 'h_plinth', name: 'Stone plinth', cat: 'castle', kind: 'floor', size: [1.25, 1.5, 1.25], count: 2, surfaces: [[0, 0, 1.25, 1.25, 1.5]], build(g) { box(g, 1.15, 0.2, 1.15, 0, 0, 0, STONE2, { r: 0.04 }); cyl(g, 0.4, 0.44, 1.12, 0, 0.18, 0, STONE, { seg: 8, flat: true, rough: 0.95 }); box(g, 1.25, 0.22, 1.25, 0, 1.28, 0, STONE2, { r: 0.05 }); } },
  { id: 'h_bench', name: 'Oak bench', cat: 'castle', kind: 'floor', hugsWall: true, size: [2.5, 0.9, 1], surfaces: [[0, 0.05, 2.3, 0.9, 0.9]], build(g) { box(g, 2.5, 0.12, 0.95, 0, 0.78, 0, OAK, { r: 0.04 }); [-1, 1].forEach((k) => { box(g, 0.14, 0.78, 0.85, k * 1.0, 0, 0, '#5a381f', { r: 0.03 }); cyl(g, 0.16, 0.16, 0.06, k * 1.09, 0.42, 0, OAK, { rot: [0, 0, PI / 2] }); }); box(g, 1.95, 0.1, 0.1, 0, 0.3, 0, '#5a381f', { r: 0.03 }); } },
  {
    id: 'h_points', name: 'House points', cat: 'castle', kind: 'floor', hugsWall: true, size: [3, 2.75, 1], act: ['Ten points!', 'Take them back'],
    build(g, p) {
      box(g, 3, 0.4, 0.95, 0, 0, 0, OAK, { r: 0.05 }); box(g, 3, 0.22, 0.95, 0, 2.5, 0, OAK, { r: 0.05 }); box(g, 2.9, 2.2, 0.08, 0, 0.35, -0.4, '#5a381f', { r: 0.02 }); p.g = [];
      Object.values(HOUSES).forEach(([a, b], i) => { const x = -1.08 + i * 0.72, c = i === 3 ? a : a, lv = [0.62, 0.45, 0.5, 0.36][i]; const m = cyl(g, 0.2, 0.2, 1, x, 0.42, 0.05, c, { rough: 0.35, metal: 0.2 }); p.g.push([m, lv]); lathe(g, [[0.22, 0], [0.26, 0.15], [0.26, 0.75], [0.09, 1.0], [0.26, 1.3], [0.26, 1.85], [0.2, 2.05]], x, 0.42, 0.05, '#e8f4f6', { mat: undefined, rough: 0.05 }).material = p.glass || (p.glass = box(g, 0.01, 0.01, 0.01, 0, 0.2, 0, '#e8f4f6', { opacity: 0.25, rough: 0.05 }).material); ball(g, 0.2, x, 2.12, 0.05, c, { s: [1, 0.6, 1], rough: 0.35 }); [0.4, 2.44].forEach((y) => cyl(g, 0.28, 0.28, 0.06, x, y, 0.05, GILT, brass)); ball(g, 0.05, x, 0.2, 0.49, b); });
    },
    tick(p, t, k) { p.g.forEach(([m, l], i) => { const v = l + (i ? 0 : k * 0.35); m.scale.y = v; m.position.y = 0.42 + v / 2; }); },
  },
  { id: 'h_torch', name: 'Wall torch', cat: 'castle', kind: 'wall', size: [0.5, 1.2, 0.6], count: 4, on: true, act: ['Light', 'Put out'], light: { y: 1.1, z: 0.35, color: '#ff9f45', power: 8 }, build(g, p) { box(g, 0.2, 0.4, 0.06, 0, 0.1, -0.26, C.dark, { r: 0.02 }); cap(g, 0.03, 0.22, 0, 0.32, -0.1, C.dark, { rot: [1.2, 0, 0] }); cyl(g, 0.07, 0.035, 0.5, 0, 0.12, 0.04, OAK, { rot: [0.12, 0, 0] }); tor(g, 0.1, 0.025, 0, 0.6, 0.07, C.dark, { rot: [PI / 2, 0, 0] }); p.f = [flame(g, 0, 0.78, 0.07, 0.13, '#ff8a2e'), flame(g, 0, 0.74, 0.09, 0.085, '#ffd45e')]; }, tick(p, t, k) { p.f.forEach((f, i) => { f.visible = k > 0.05; flicker(f, (i ? 0.085 : 0.13) * k, t, p.seed + i); }); } },
  { id: 'h_window', name: 'Gothic window', cat: 'castle', kind: 'wall', size: [1.75, 3.25, 0.35], light: { y: 1.5, z: 0.8, color: '#9fc0ff', power: 3 }, on: true, build(g, p) {
    box(g, 1.4, 2.35, 0.03, 0, 0.12, -0.15, '#33507f', { glow: 0.45, r: 0.01 }); cyl(g, 0.7, 0.7, 0.03, 0, 2.43, -0.15, '#33507f', { glow: 0.45, rot: [PI / 2, 0, 0] }); ball(g, 0.24, 0.28, 2.3, -0.13, '#fdf4cf', { s: [1, 1, 0.05], glow: 0.9 }); for (let i = 0; i < 12; i++) ball(g, 0.016, -0.6 + ((i * 0.618) % 1) * 1.2, 1.2 + ((i * 0.37) % 1) * 1.6, -0.13, '#ffffff', { glow: 0.9 });
    ball(g, 0.6, 0, 0.12, -0.13, '#1f3350', { half: true, s: [1.1, 0.75, 0.03] }); p.o = group(g, 0, 1.7, -0.09); p.o.scale.z = 0.2; ball(p.o, 0.07, 0, 0, 0, C.white); p.w = [-1, 1].map((k) => { const w = group(p.o, 0, 0.02, 0); ball(w, 0.1, k * 0.1, 0, 0, C.white, { s: [1, 0.35, 0.5] }); return w; });
    [-1, 1].forEach((k) => box(g, 0.17, 2.5, 0.3, k * 0.78, 0.08, -0.02, STONE, { r: 0.03 })); tor(g, 0.78, 0.09, 0, 2.43, -0.02, STONE, { arc: PI }); box(g, 1.75, 0.13, 0.35, 0, 0, 0, STONE2, { r: 0.03 }); [-0.24, 0.24].forEach((x) => box(g, 0.05, 2.9, 0.05, x, 0.12, -0.09, C.dark, { r: 0.015 })); [0.9, 1.7, 2.43].forEach((y) => box(g, 1.4, 0.05, 0.05, 0, y, -0.09, C.dark, { r: 0.015 })); },
  tick(p, t) { const u = (t * 0.12 + p.seed) % 1; p.o.position.set(-0.6 + u * 1.2, 1.5 + sin(u * 9) * 0.12, -0.09); p.w.forEach((w, i) => { w.rotation.z = (i ? 1 : -1) * sin(t * 9) * 0.6; }); } },
  { id: 'h_candles', name: 'Floating candles', cat: 'castle', kind: 'wall', size: [2.5, 1.5, 1], count: 2, on: true, act: ['Light', 'Snuff'], light: { y: 0.9, z: 0.5, color: '#ffd08a', power: 5 }, build(g, p) { p.c = Array.from({ length: 9 }, (_, i) => { const n = group(g, -1.1 + i * 0.275, 0, ((i * 0.618) % 1) * 0.8 - 0.4), h = 0.26 + (i % 3) * 0.07; cyl(n, 0.045, 0.05, h, 0, 0, 0, C.cream); const f = flame(n, 0, h + 0.06, 0, 0.036); return [n, f, 0.12 + ((i * 0.377) % 1) * 0.75]; }); }, tick(p, t, k) { p.c.forEach(([n, f, y], i) => { n.position.y = y + sin(t * 0.9 + i * 1.7) * 0.07; f.visible = k > 0.1; flicker(f, 0.036 * k, t, i); }); } },
  { id: 'h_carpet', name: 'Corridor carpet', cat: 'castle', kind: 'rug', size: [5, 0.04, 1.75], build(g) { box(g, 5, 0.028, 1.75, 0, 0, 0, GILT, { r: 0.012, rough: 1 }); box(g, 4.9, 0.034, 1.5, 0, 0, 0, '#8d2b30', { r: 0.012, rough: 1 }); for (let i = 0; i < 8; i++) box(g, 0.26, 0.038, 0.26, -2.1 + i * 0.6, 0, 0, GILT, { r: 0.012, rough: 1, rot: [0, PI / 4, 0] }); } },

  /* ===== HOUSE ENTRANCES ===== */
  {
    ...door, id: 'h_gryffindor', name: 'Gryffindor: the Fat Lady', act: ['Say the password', 'Close portrait'], light: { y: 1.5, z: 0.9, color: '#ffb04f', power: 8 },
    build(g, p) {
      const n = doorway(g, p, '#d9803a'); const q = group(n, 0.8, 0.08, 0); painting(q, p, 1.62, 3, '#7d9a78', (cv) => {
        hills(cv, 1.4, '#5f7f55', '#6d8d5f'); [-1, 1].forEach((k) => cyl(cv, 0.09, 0.11, 2.6, k * 0.6, 0.15, 0.1, '#e6dcc6')); const b = group(cv, 0, 0.95, 0.5);
        ball(b, 0.62, 0, -0.32, 0, '#e58fa3', { s: [1, 0.85, 0.8] }); ball(b, 0.42, 0, 0.18, 0.1, '#f0a3b4', { s: [1.15, 0.85, 0.8] }); [-1, 1].forEach((k) => { ball(b, 0.2, k * 0.46, 0.27, 0.1, '#f7c3cd'); cap(b, 0.09, 0.3, k * 0.46, 0.0, 0.3, '#f3c9a2', { rot: [0, 0, k * 0.5] }); }); tor(b, 0.2, 0.035, 0, 0.46, 0.3, '#fff3dc', { rot: [1.1, 0, 0] });
        p.h = face(b, 0, 0.9, 0.2, { hair: '#4a2a22', style: 'curls' }); ring(7, (a) => ball(p.h, 0.055, cos(a) * 0.36, 0.33 + abs(sin(a)) * 0.12, 0.24, a % 2 ? '#e58fa3' : '#fff3dc')); p.gl = group(b, 0.62, 0.02, 0.5); cyl(p.gl, 0.09, 0.03, 0.17, 0, 0, 0, '#f7e3a4'); cyl(p.gl, 0.015, 0.05, 0.14, 0, -0.13, 0, '#fff');
      });
      crest(g, 'gryffindor', 0, 3.16, 0.24, 0.52);
    },
    tick(p, t, k) { opens(p, t, k); nod(p, t); p.gl.rotation.z = sin(t * 1.4) * 0.2; },
  },
  {
    ...door, id: 'h_slytherin', name: 'Slytherin: dungeon wall', act: ['Say the password', 'Seal the wall'], light: { y: 1.5, z: 0.9, color: '#5fe08f', power: 8 },
    build(g, p) {
      const n = doorway(g, p, '#2fa565', '#8f9c93'); p.st = [];
      for (let r = 0; r < 7; r++) for (let i = 0; i < 2; i++) { const w = 0.76 * (r > 5 ? 0.72 : 1), b = group(n, 0.78 + (i ? 1 : -1) * w / 2, 0, 0); box(b, w - 0.02, 0.4, 0.2, 0, r * 0.41 + 0.01, 0, (r + i) % 2 ? '#7b8a82' : '#6c7b73', { r: 0.03, rough: 0.95 }); p.st.push([b, i ? 1 : -1, r, b.position.x]); }
      const s = p.sn = group(n, 0.78, 0, 0.15); for (let i = 0; i < 26; i++) { const u = i / 25; ball(s, 0.075 - abs(u - 0.6) * 0.045, sin(u * 11) * 0.34 * (1 - u * 0.3), 0.35 + u * 1.75, 0, i % 2 ? '#c5ccd0' : '#9fb0a8', metal); } ball(s, 0.12, sin(11) * 0.24, 2.18, 0.04, '#c5ccd0', { ...metal, s: [1.1, 0.8, 0.7] }); [-1, 1].forEach((k) => ball(s, 0.024, sin(11) * 0.24 + k * 0.055, 2.21, 0.12, '#4ff08c', { glow: 1 }));
      crest(g, 'slytherin', 0, 3.16, 0.24, 0.52); [-1, 1].forEach((k) => { ball(g, 0.1, k * 0.95, 2.05, 0.22, '#7dffb0', { glow: 0.8 }); });
    },
    // the bare wall folds aside brick by brick
    tick(p, t, k) { p.st.forEach(([b, s, r, x]) => { const q = smooth(k * 1.6 - r * 0.09); b.position.x = x + s * q * 0.33; b.scale.x = 1 - q * 0.86; b.position.z = q * 0.02; }); p.sn.visible = k < 0.25; p.glow.material.emissiveIntensity = 0.25 + k * 0.7; },
  },
  {
    ...door, id: 'h_ravenclaw', name: 'Ravenclaw: eagle knocker', act: ['Answer the riddle', 'Close door'], light: { y: 1.5, z: 0.9, color: '#7fb4ff', power: 8 },
    build(g, p) {
      const n = doorway(g, p, '#4d86d6'); for (let i = 0; i < 16; i++) ball(g, 0.022, -0.65 + ((i * 0.618) % 1) * 1.3, 0.5 + ((i * 0.37) % 1) * 2.2, -0.255, '#ffffff', { glow: 1 });
      leafDoor(n, '#2d4f8c'); [0.28, 0.78, 1.28].forEach((x) => box(n, 0.025, 2.6, 0.02, x, 0.1, 0.075, '#223d6e', { r: 0.008 })); [0.35, 1.95].forEach((y) => box(n, 1.4, 0.09, 0.03, 0.78, y, 0.08, '#b9854b', { ...brass, r: 0.012 }));
      const e = group(n, 0.78, 1.45, 0.12); ball(e, 0.13, 0, 0, 0, '#b9854b', { ...brass, s: [0.9, 1.3, 0.7] }); ball(e, 0.1, 0, 0.2, 0.05, '#b9854b', brass); cyl(e, 0.035, 0.004, 0.11, 0, 0.13, 0.14, GILT, { rot: [-0.7, 0, 0], seg: 8 }); [-1, 1].forEach((k) => { [0, 1, 2, 3].forEach((i) => cap(e, 0.032, 0.28 - i * 0.04, k * (0.17 + i * 0.05), 0.09 - i * 0.075, 0, '#b9854b', { ...brass, rot: [0, 0, k * (-0.9 - i * 0.2)] })); ball(e, 0.018, k * 0.045, 0.23, 0.14, '#bfe0ff', { glow: 0.8 }); }); p.k = group(e, 0, -0.1, 0.1); tor(p.k, 0.13, 0.025, 0, -0.13, 0, GILT, brass); crest(g, 'ravenclaw', 0, 3.16, 0.24, 0.52);
    },
    tick(p, t, k) { opens(p, t, k); p.k.rotation.x = -abs(sin(t * 5)) * 0.5 * (sin(t * 0.7) > 0.8 ? 1 : 0); },
  },
  {
    ...door, id: 'h_hufflepuff', name: 'Hufflepuff: the barrels', act: ['Tap the rhythm', 'Close barrel'], light: { y: 1.0, z: 0.9, color: '#ffd45e', power: 8 },
    build(g, p) {
      p.glow = cyl(g, 0.62, 0.62, 0.06, 0, 0.72, -0.12, '#f2b93b', { own: true, unlit: true, rough: 1, glow: 0.35, rot: [PI / 2, 0, 0] });
      const barrel = (x, y, r, lid) => { cyl(g, r * 0.96, r, 0.5, x, y - 0.25, -0.1, '#9b6a3c', { rot: [PI / 2, 0, 0], rough: 0.9 }); tor(g, r * 0.94, 0.045, x, y, 0.17, C.dark, metal); if (lid) { for (let i = -2; i <= 2; i++) box(g, r * 0.34, 2 * r * Math.sqrt(1 - (i * 0.36) ** 2) * 0.86, 0.04, x + i * r * 0.36, y - r * Math.sqrt(1 - (i * 0.36) ** 2) * 0.86, 0.16, i % 2 ? '#b07e4a' : '#a5723f', { r: 0.012 }); ball(g, 0.05, x, y - r * 0.4, 0.2, GILT, brass); } };
      p.glow.position.z = 0.16; cyl(g, 0.72, 0.72, 0.5, 0, 0.47, -0.1, '#9b6a3c', { rot: [PI / 2, 0, 0], rough: 0.9 }); tor(g, 0.68, 0.05, 0, 0.75, 0.17, C.dark, metal); [-1, 1].forEach((k) => { barrel(k * 0.52, 1.9, 0.51, true); box(g, 0.2, 0.75, 0.5, k * 0.98, 0, -0.1, '#6d4527', { r: 0.03 }); }); barrel(0, 2.74, 0.5, true); [-1, 1].forEach((k) => { box(g, 0.5, 0.12, 0.6, k * 0.75, 2.38, -0.05, OAK, { r: 0.03 }); cyl(g, 0.14, 0.1, 0.2, k * 0.8, 2.5, 0, '#c4693f'); ring(6, (a) => ball(g, 0.09, k * 0.8 + cos(a) * 0.1, 2.78, sin(a) * 0.1, '#7db35c')); });
      p.hinge = group(g, -0.62, 0.75, 0.24); for (let i = -2; i <= 2; i++) { const l = Math.sqrt(1 - (i * 0.37) ** 2) * 0.61; box(p.hinge, 0.235, l * 2, 0.05, 0.62 + i * 0.235, -l, 0, i % 2 ? '#c08d55' : '#b27f49', { r: 0.014 }); } crest(p.hinge, 'hufflepuff', 0.62, 0.02, 0.05, 0.62);
    },
    tick(p, t, k) { p.hinge.rotation.y = -k * 1.9; p.glow.material.emissiveIntensity = 0.2 + k * 0.8; },
  },
  banner('gryffindor', 'Gryffindor'), banner('slytherin', 'Slytherin'), banner('ravenclaw', 'Ravenclaw'), banner('hufflepuff', 'Hufflepuff'),

  /* ===== LIVING PORTRAITS ===== */
  portrait('h_p_sleeper', 'Snoring wizard', 1.25, 1.5, '#4d3b4f', (cv, p) => { p.h = sitter(cv, 0, 0.42, 0.72, { robe: '#3f5a84', hair: '#d9d5cc', beard: 0.3, asleep: true, collar: '#cbb27a' }); cyl(p.h, 0.05, 0.4, 0.35, 0, 0.3, 0, '#3f5a84'); ball(p.h, 0.09, 0.2, 0.62, 0.1, C.white); p.z = [0, 1, 2].map((i) => { const n = group(cv, 0, 0, 0.6); [[0.05, 0], [-0.05, 0]].forEach(([y]) => box(n, 0.1, 0.02, 0.1, 0, y, 0, '#fff')); box(n, 0.13, 0.02, 0.1, 0, 0, 0, '#fff', { rot: [0, 0, 0.8] }); return n; }); }, (p, t) => { p.h.rotation.z = 0.22 + sin(t * 1.1) * 0.06; p.z.forEach((n, i) => { const f = (t * 0.3 + i / 3) % 1; n.position.set(0.24 + f * 0.18, 0.95 + f * 0.36, 0.6); n.scale.setScalar(0.4 + f * 0.5); }); }),
  portrait('h_p_head', 'Old headmaster', 1.5, 1.75, '#59402c', (cv, p) => { p.h = sitter(cv, 0, 0.4, 0.74, { robe: '#6c5aa0', hair: '#e4e2dd', style: 'long', beard: 0.5, glasses: GILT, halfMoon: true, hat: '#6c5aa0' }); }, nod),
  portrait('h_p_cadogan', 'Sir Cadogan & pony', 1.75, 1.25, '#a9c6d6', (cv, p) => { hills(cv, 1.6, '#7ea05f', '#91b06e'); const n = p.n = group(cv, 0, 0.42, 0.7), P = '#b9b0a4'; ball(n, 0.2, 0, 0, 0, P, { s: [1.35, 0.85, 0.8] }); ball(n, 0.1, 0.29, 0.16, 0, P); cap(n, 0.07, 0.12, 0.23, 0.08, 0, P, { rot: [0, 0, -0.7] }); ball(n, 0.07, 0.36, 0.13, 0, P); [-0.17, -0.09, 0.1, 0.18].forEach((x) => cap(n, 0.032, 0.12, x, -0.2, 0, P)); cap(n, 0.03, 0.14, -0.3, 0, 0, '#6b5f54', { rot: [0, 0, -0.5] }); cyl(n, 0.09, 0.12, 0.24, 0, 0.12, 0.1, '#aeb8c0', metal); ball(n, 0.1, 0, 0.44, 0.1, '#aeb8c0', metal); box(n, 0.12, 0.025, 0.1, 0.03, 0.43, 0.2, INK); ball(n, 0.05, -0.04, 0.56, 0.1, C.red, { s: [1.4, 1, 1] }); p.sw = group(n, 0.1, 0.28, 0.2); box(p.sw, 0.025, 0.4, 0.05, 0, 0, 0, '#dfe6ea', metal); }, (p, t) => { const u = t * 0.5 + p.seed; p.n.position.x = sin(u) * 0.42; p.n.position.y = 0.42 + abs(sin(t * 5)) * 0.04; p.n.scale.x = cos(u) >= 0 ? 1 : -1; p.sw.rotation.z = -0.5 + sin(t * 4) * 0.5; }),
  portrait('h_p_fruit', 'Bowl of fruit', 1.5, 1.25, '#3f4a45', (cv, p) => { box(cv, 1.3, 0.25, 0.5, 0, 0.08, 0, '#7a4a2b'); lathe(cv, [[0, 0], [0.18, 0.02], [0.42, 0.2], [0.44, 0.24]], 0, 0.3, 0.4, '#c9a24a', brass); ball(cv, 0.14, -0.24, 0.6, 0.4, C.red); ball(cv, 0.13, 0.26, 0.58, 0.4, '#ee8a3a'); [[0.14, 0.72], [0.22, 0.79], [0.08, 0.8], [0.15, 0.86]].forEach(([x, y]) => ball(cv, 0.065, x, y, 0.3, '#6b4a8c')); p.p = group(cv, -0.03, 0.52, 0.6); ball(p.p, 0.15, 0, 0.1, 0, '#a9bf4b'); ball(p.p, 0.095, 0, 0.27, 0, '#a9bf4b'); cyl(p.p, 0.012, 0.012, 0.09, 0, 0.34, 0, OAK); [-1, 1].forEach((k) => ball(p.p, 0.018, k * 0.045, 0.15, 0.2, INK)); tor(p.p, 0.04, 0.01, 0, 0.09, 0.2, INK, { arc: PI, rot: [0, 0, PI] }); }, (p, t, k) => { p.p.rotation.z = k * sin(t * 16) * 0.25 + sin(t) * 0.03; p.p.scale.y = 1 + k * sin(t * 13) * 0.08; }, { act: ['Tickle the pear', 'Stop tickling'] }),
  portrait('h_p_quidditch', 'Quidditch match', 2, 1.5, '#8fb8d8', (cv, p) => { hills(cv, 1.8, '#6f9d56', '#82ad62'); [[-0.62, 0.95], [-0.4, 1.12], [-0.18, 0.9]].forEach(([x, y]) => { tor(cv, 0.09, 0.016, x, y, 0.2, GILT); cyl(cv, 0.012, 0.012, y - 0.3, x, 0.22, 0.2, GILT); }); ball(cv, 0.14, 0.6, 1.2, 0, C.white, { s: [1.7, 0.6, 1] }); p.r = [['#a02c2c', 0], ['#2d6b4b', 1.2], ['#a02c2c', 3]].map(([c, o]) => { const n = group(cv, 0, 0, 0.8); cap(n, 0.012, 0.36, 0, 0, 0, OAK, { rot: [0, 0, PI / 2] }); cyl(n, 0.02, 0.06, 0.13, -0.24, -0.06, 0, '#c9a35c', { rot: [0, 0, -PI / 2] }); ball(n, 0.075, 0, 0.07, 0, c, { s: [1.3, 0.9, 1] }); ball(n, 0.055, 0.09, 0.15, 0, '#f3c9a2'); return [n, o]; }); p.sn = ball(cv, 0.028, 0, 0.8, 1, GILT, { glow: 0.6 }); }, (p, t) => { p.r.forEach(([n, o], i) => { const a = t * (0.6 + i * 0.12) + o; n.position.set(cos(a) * 0.62, 0.8 + sin(a * 1.6) * 0.3, 0.8); n.scale.x = sin(a) > 0 ? -1 : 1; }); p.sn.position.set(sin(t * 1.9) * 0.7, 0.8 + cos(t * 2.7) * 0.4, 1); }),
  portrait('h_p_cat', 'Witch and her cat', 1.25, 1.75, '#2f5a55', (cv, p) => { p.h = sitter(cv, -0.08, 0.5, 0.72, { robe: '#7a2f45', hair: '#b7512f', style: 'long', hat: '#7a2f45' }); const c = p.c = group(cv, 0.27, 0.42, 0.9); ball(c, 0.15, 0, -0.06, 0, INK, { s: [1, 1.15, 0.8] }); ball(c, 0.12, 0, 0.17, 0, INK); [-1, 1].forEach((k) => { cyl(c, 0, 0.045, 0.09, k * 0.07, 0.24, 0, INK, { seg: 6 }); ball(c, 0.022, k * 0.045, 0.18, 0.14, '#b7e04f', { glow: 0.5 }); }); }, (p, t) => { nod(p, t); p.c.rotation.z = sin(t * 0.8) * 0.12; }),
  portrait('h_p_trolls', 'Trolls in tutus', 2, 1.5, '#b8a27a', (cv, p) => { box(cv, 1.8, 0.25, 0.3, 0, 0.08, 0, '#8a7350'); p.t = [-0.55, 0, 0.55].map((x, i) => { const n = group(cv, x, 0.33, 0.6), S = ['#7f9170', '#8a9a78', '#75876a'][i]; [-1, 1].forEach((k) => { cap(n, 0.05, 0.13, k * 0.08, 0.09, 0, S); cap(n, 0.045, 0.24, k * 0.2, 0.58, 0, S, { rot: [0, 0, -k * 0.7] }); }); ball(n, 0.2, 0, 0.38, 0, S, { s: [1, 1.1, 0.8] }); cyl(n, 0.12, 0.3, 0.09, 0, 0.22, 0, '#f2abc4', { rough: 1 }); ball(n, 0.12, 0, 0.7, 0, S); [-1, 1].forEach((k) => { ball(n, 0.045, k * 0.12, 0.72, 0, S); ball(n, 0.016, k * 0.04, 0.73, 0.15, INK); }); ball(n, 0.035, 0, 0.68, 0.15, '#93a583'); return n; }); }, (p, t) => { p.t.forEach((n, i) => { n.position.y = 0.33 + abs(sin(t * 2.6 + i)) * 0.1; n.rotation.z = sin(t * 2.6 + i) * 0.16; }); }, { frame: '#8c5a30' }),
  portrait('h_p_ship', 'Ship in a storm', 1.75, 1.25, '#56708a', (cv, p) => { ball(cv, 0.2, -0.45, 1.0, 0, '#8296a8', { s: [1.8, 0.6, 1] }); ball(cv, 0.2, 0.4, 0.95, 0, '#74899d', { s: [2, 0.6, 1] }); const n = p.s = group(cv, 0, 0.42, 0.4); box(n, 0.55, 0.14, 0.2, 0, -0.07, 0, OAK); [-1, 1].forEach((k) => box(n, 0.2, 0.08, 0.2, k * 0.27, 0.03, 0, OAK, { rot: [0, 0, k * 0.5] })); [[-0.13, 0.4], [0.12, 0.5]].forEach(([x, h]) => { cyl(n, 0.012, 0.012, h, x, 0.05, 0, OAK); box(n, 0.2, h * 0.6, 0.1, x + 0.02, 0.15, 0.1, C.cream, { r: 0.04 }); }); p.w = [0, 1, 2].map((j) => { const w = group(cv, 0, 0.12 + j * 0.0, 0.5 + j * 0.25); for (let i = 0; i < 7; i++) ball(w, 0.16, -0.72 + i * 0.24, 0.12 - j * 0.07, 0, ['#4a7f9c', '#3b6d8a', '#2f5c78'][j], { s: [1, 0.85, 0.8] }); return w; }); }, (p, t) => { p.s.rotation.z = sin(t * 1.3) * 0.22; p.s.position.y = 0.42 + sin(t * 1.9) * 0.05; p.w.forEach((w, j) => { w.position.x = sin(t * 1.2 + j * 2) * 0.06; }); }),
  portrait('h_p_monks', 'Merry monks', 1.75, 1.5, '#54402f', (cv, p) => { p.m = [-0.38, 0.38].map((x, i) => sitter(cv, x, 0.42, 0.62, { robe: i ? '#7a5a38' : '#6a4d30', hair: i ? '#8a6a48' : '#b9a58c', style: 'curls', wide: 1.2, nose: 0.07 })); box(cv, 1.55, 0.2, 0.9, 0, 0.08, 0.6, '#8b5a33'); p.c = [-0.12, 0.12].map((x) => { const n = group(cv, x, 0.36, 1.4); cyl(n, 0.07, 0.06, 0.16, 0, 0, 0, '#cfd6da', metal); ball(n, 0.075, 0, 0.17, 0, C.white, { s: [1, 0.5, 1] }); return n; }); }, (p, t) => { p.m.forEach((h, i) => { h.rotation.z = sin(t * 2 + i * PI) * 0.13; }); p.c.forEach((n, i) => { const u = Math.max(0, sin(t * 2)); n.position.x = (i ? 1 : -1) * (0.2 - u * 0.12); n.position.y = 0.34 + u * 0.1; }); }),
  portrait('h_p_visitor', 'Usually empty frame', 1.25, 1.5, '#6f7d5c', (cv, p) => { hills(cv, 1.1, '#5d6e4a', '#687a54'); box(cv, 0.5, 0.5, 0.2, 0, 0.08, 0.2, '#7a3f34', { r: 0.08 }); p.n = group(cv, 0, 0, 0.5); p.h = sitter(p.n, 0, 0.45, 0.66, { robe: '#35523f', hair: '#3a2c26', style: 'slick', beard: 0.12, collar: C.white }); }, (p, t) => { const u = sin(t * 0.35 + p.seed); p.n.visible = u > -0.35; p.n.scale.x = Math.max(0.05, smooth((u + 0.35) * 5)); nod(p, t); }),
  portrait('h_p_castle', 'Castle by moonlight', 2, 1.25, '#22365e', (cv, p) => { ball(cv, 0.15, 0.6, 0.92, 0, '#fdf4cf', { glow: 0.6 }); hills(cv, 1.8, '#1c3a3c', '#24494a'); const S = '#8494ad'; [[-0.5, 0.42, 0.14], [-0.28, 0.6, 0.12], [-0.02, 0.42, 0.2], [0.24, 0.52, 0.11]].forEach(([x, h, w]) => { box(cv, w, h, 0.2, x, 0.3, 0.6, S, { r: 0.01 }); cyl(cv, 0, w * 0.68, 0.2, x, 0.3 + h, 0.6, '#4a5a7a', { seg: 12 }); }); box(cv, 0.8, 0.26, 0.2, -0.12, 0.28, 0.5, S, { r: 0.01 }); p.w = Array.from({ length: 9 }, (_, i) => ball(cv, 0.02, -0.52 + (i % 5) * 0.19, 0.42 + ((i * 0.37) % 1) * 0.3, 1.2, '#ffd36b', { own: true, glow: 1 })); }, (p, t) => { p.w.forEach((m, i) => { m.material.emissiveIntensity = sin(t * 0.8 + i * 1.9) > -0.4 ? 1 : 0.05; }); }),
  portrait('h_p_duchess', 'Disapproving duchess', 1, 1.25, '#6a3440', (cv, p) => { p.h = sitter(cv, 0, 0.36, 0.6, { robe: '#2f2b3a', hair: '#cfc8bd', style: 'bun', stern: true, collar: C.white }); }, nod),

  /* ===== PEOPLE & CREATURES ===== */
  { ...kid, id: 'h_harry', name: 'Harry', build(g, p) { person(g, p, { ...LOOKS.harry, scarf: HOUSES.gryffindor }); wand(p.armL); } },
  { ...kid, id: 'h_ron', name: 'Ron', build(g, p) { person(g, p, { ...LOOKS.ron, scarf: HOUSES.gryffindor }); } },
  { ...kid, id: 'h_hermione', name: 'Hermione', build(g, p) { person(g, p, { ...LOOKS.hermione, scarf: HOUSES.gryffindor }); box(p.armL, 0.3, 0.38, 0.12, 0.06, -0.62, 0.14, '#7a2f45', { r: 0.03 }); } },
  { ...adult, id: 'h_dumbledore', name: 'Professor Dumbledore', size: [1.75, 3.35, 1.75], build(g, p) { person(g, p, { s: 1.32, robe: '#6c5aa0', front: '#8d7cc0', hair: '#e8e6e0', style: 'long', beard: 0.5, glasses: GILT, halfMoon: true, hat: '#6c5aa0' }); } },
  mcgonagall('h_mcgonagall', 1.25, { robe: '#2f5c48', front: '#26303a', hair: '#5a4c44', glasses: '#3b3533', hat: '#2b3a33', band: '#2f5c48' }),
  { id: 'h_ghost', name: 'Nearly Headless Nick', cat: 'people', kind: 'floor', size: [1.25, 2.75, 1.25], alive: true, act: ['Show us how', 'Pop it back'], build(g, p) { const c = '#cfe3f2', o = { opacity: 0.62, rough: 0.4, glow: 0.12 }; const n = p.n = group(g, 0, 0.35, 0); lathe(n, [[0.05, 0], [0.3, 0.2], [0.38, 0.6], [0.22, 1.15], [0.12, 1.3], [0, 1.3]], 0, 0, 0, c).material = ball(n, 0.2, 0, 1.08, 0, c, { ...o, s: [1.6, 0.6, 1] }).material; tor(n, 0.2, 0.075, 0, 1.33, 0, '#e9f4fb', { ...o, rot: [PI / 2, 0, 0] }); [-1, 1].forEach((k) => { cap(n, 0.08, 0.42, k * 0.36, 0.86, 0.12, c, { ...o, rot: [-0.5, 0, k * 0.4] }); }); const h = p.h = group(n, 0.16, 1.36, 0); const q = group(h, -0.16, 0.38, 0); ball(q, 0.34, 0, 0, 0, c, o); ball(q, 0.36, 0, 0.08, -0.07, '#b4cde0', o); [-1, 1].forEach((k) => { ball(q, 0.04, k * 0.12, 0.02, 0.32, '#3d536b'); cap(q, 0.03, 0.12, k * 0.07, -0.13, 0.31, '#b4cde0', { ...o, rot: [0, 0, k * 1.2] }); cap(q, 0.09, 0.2, k * 0.31, -0.18, 0, '#b4cde0', o); }); }, tick(p, t, k) { p.n.position.y = 0.38 + sin(t * 1.2 + p.seed) * 0.12; p.n.rotation.y = sin(t * 0.4) * 0.3; p.h.rotation.z = -k * 1.5; } },
  { id: 'h_norris', name: 'Mrs Norris', cat: 'people', kind: 'small', size: [0.65, 1, 0.9], alive: true, build(g, p) { const c = '#8d7f72', d = '#6b5f55'; ball(g, 0.24, 0, 0.25, -0.05, c, { s: [0.95, 1.15, 1.1], rough: 1 }); [-1, 1].forEach((k) => cap(g, 0.055, 0.22, k * 0.1, 0.16, 0.17, c, { rough: 1 })); p.h = group(g, 0, 0.62, 0.1); ball(p.h, 0.2, 0, 0, 0, c, { s: [1.1, 0.95, 0.95], rough: 1 }); [-1, 1].forEach((k) => { cyl(p.h, 0, 0.075, 0.16, k * 0.12, 0.13, 0, d, { seg: 8 }); ball(p.h, 0.042, k * 0.08, 0.02, 0.165, '#e0483b', { glow: 0.5 }); }); ball(p.h, 0.025, 0, -0.04, 0.2, C.pink); p.t = group(g, 0, 0.12, -0.25); cap(p.t, 0.05, 0.4, 0, 0.22, 0, d, { rough: 1 }); }, tick(p, t) { p.h.rotation.y = sin(t * 0.5) * 0.6; p.t.rotation.z = sin(t * 1.4) * 0.35; } },
  { id: 'h_hedwig', name: 'Hedwig', cat: 'people', kind: 'small', size: [0.75, 0.85, 0.65], alive: true, act: ['Flap', 'Fold wings'], build: (g, p) => owl(g, p), tick: owlTick },

  /* ===== MAGICAL THINGS ===== */
  { id: 'h_hat', name: 'Sorting Hat', cat: 'things', kind: 'small', size: [0.95, 1, 0.95], act: ['Sort someone', 'Hush'], build(g, p) { const c = '#7a5634', d = '#5c3f25'; lathe(g, [[0.46, 0], [0.45, 0.05], [0.28, 0.08], [0.22, 0.42], [0.14, 0.6], [0, 0.62]], 0, 0, 0, c, { rough: 1 }); p.t = group(g, 0, 0.56, 0); cyl(p.t, 0.07, 0.15, 0.2, 0.03, -0.02, 0, c, { rot: [0, 0, -0.3], rough: 1 }); cyl(p.t, 0.01, 0.075, 0.24, 0.13, 0.13, 0, c, { rot: [0, 0, -0.9], rough: 1 }); [-1, 1].forEach((k) => box(g, 0.13, 0.04, 0.06, k * 0.09, 0.42, 0.2, d, { r: 0.018, rot: [0, 0, k * 0.4] })); p.m = box(g, 0.27, 0.07, 0.08, 0, 0.22, 0.225, '#2f1e10', { r: 0.03 }); [0.1, 0.32].forEach((y) => tor(g, y > 0.2 ? 0.245 : 0.28, 0.014, 0, y, 0, d, { rot: [PI / 2, 0, 0] })); }, tick(p, t, k) { p.m.scale.y = 0.5 + k * (1 + sin(t * 9)); p.t.rotation.z = sin(t * 1.1) * 0.1 + k * sin(t * 5) * 0.15; } },
  { id: 'h_cup', name: 'House Cup', cat: 'things', kind: 'small', size: [0.8, 1.1, 0.6], build(g) { cyl(g, 0.2, 0.24, 0.14, 0, 0, 0, OAK); lathe(g, [[0.16, 0], [0.05, 0.12], [0.05, 0.26], [0.22, 0.42], [0.27, 0.72], [0.28, 0.82], [0.25, 0.8]], 0, 0.14, 0, GILT, brass); [-1, 1].forEach((k) => tor(g, 0.13, 0.025, k * 0.27, 0.72, 0, GILT, { ...brass, arc: PI * 1.2, rot: [0, 0, k > 0 ? -PI * 0.6 : PI * 0.4] })); ball(g, 0.06, 0, 0.7, 0.26, '#a02c2c', { rough: 0.15 }); } },
  { id: 'h_books', name: 'Spellbooks', cat: 'things', kind: 'small', size: [0.8, 0.65, 0.65], count: 2, build(g) { ['#7a2f45', '#2d4f8c', '#2f6446', '#8c5a30'].forEach((c, i) => { const n = group(g, 0, i * 0.14, 0); n.rotation.y = [0.1, -0.2, 0.15, -0.05][i]; box(n, 0.66 - i * 0.03, 0.13, 0.5, 0, 0, 0, c, { r: 0.03 }); box(n, 0.62 - i * 0.03, 0.09, 0.47, 0.03, 0.02, 0.025, C.cream, { r: 0.01 }); [-0.2, 0.2].forEach((x) => box(n, 0.03, 0.135, 0.505, x - 0.03, 0, 0, GILT, { r: 0.01 })); }); } },
  { id: 'h_trunk', name: 'School trunk', cat: 'things', kind: 'floor', size: [1.75, 1, 1], surfaces: [[0, 0, 1.6, 0.9, 1]], build(g) { box(g, 1.7, 0.62, 0.95, 0, 0.04, 0, '#7a4a2b', { r: 0.04 }); box(g, 1.7, 0.32, 0.95, 0, 0.67, 0, '#8b5733', { r: 0.1 }); [-0.55, 0.55].forEach((x) => { box(g, 0.1, 0.96, 0.98, x, 0.03, 0, '#4d2f1b', { r: 0.03 }); box(g, 0.13, 0.14, 0.04, x, 0.6, 0.485, GILT, brass); }); label(g, 'H.P.', 0.4, 0.26, 0, 0.36, 0.482, { ink: '#f0d58c' }); } },
  { id: 'h_snitch', name: 'Golden Snitch', cat: 'things', kind: 'small', size: [0.75, 0.95, 0.5], on: true, act: ['Release', 'Catch'], build(g, p) { cyl(g, 0.17, 0.2, 0.08, 0, 0, 0, '#7a2f45', { rough: 1 }); const n = p.n = group(g, 0, 0.2, 0); ball(n, 0.11, 0, 0, 0, GILT, brass); tor(n, 0.11, 0.012, 0, 0, 0, '#a5772a', { ...brass, rot: [0, 0, 0.4] }); p.w = [-1, 1].map((k) => { const w = group(n, k * 0.09, 0.03, 0); [0, 1, 2].forEach((i) => ball(w, 0.12, k * 0.1, i * 0.035, 0, '#fdf6e0', { s: [1.1 - i * 0.2, 0.16, 0.4], rot: [0, 0, k * (0.15 + i * 0.25)] })); return w; }); }, tick(p, t, k) { p.n.position.set(sin(t * 2.3) * 0.1 * k, 0.2 + k * (0.42 + sin(t * 3.1) * 0.12), cos(t * 1.9) * 0.08 * k); p.w.forEach((w, i) => { w.rotation.z = (i ? 1 : -1) * (sin(t * 40) * 0.5 * k + (1 - k) * 0.9); }); } },
  { id: 'h_broom', name: 'Racing broom', cat: 'things', kind: 'wall', size: [2.5, 0.6, 0.4], build(g) { cap(g, 0.035, 1.5, 0.35, 0.3, 0.02, '#7a4a2b', { rot: [0, 0, PI / 2] }); cyl(g, 0.05, 0.17, 0.62, -0.82, 0, 0.02, '#c9a35c', { rot: [0, 0, -PI / 2], rough: 1 }).position.y = 0.3; [-0.52, -0.62].forEach((x) => tor(g, 0.07, 0.018, x, 0.3, 0.02, GILT, { ...brass, rot: [0, PI / 2, 0] })); [-0.2, 0.8].forEach((x) => { box(g, 0.08, 0.2, 0.05, x, 0.12, -0.17, C.dark, { r: 0.02 }); box(g, 0.05, 0.05, 0.22, x, 0.18, -0.06, C.dark, { r: 0.02 }); }); } },
  { id: 'h_cauldron', name: 'Bubbling cauldron', cat: 'things', kind: 'small', size: [0.8, 0.8, 0.8], act: ['Brew', 'Cool'], build(g, p) { lathe(g, [[0, 0.1], [0.2, 0.12], [0.35, 0.3], [0.33, 0.52], [0.28, 0.58], [0.34, 0.63]], 0, 0, 0, C.dark, { ...metal, rough: 0.55 }); ring(3, (a) => cyl(g, 0.035, 0.03, 0.18, cos(a) * 0.2, 0, sin(a) * 0.2, C.dark)); p.l = cyl(g, 0.28, 0.28, 0.02, 0, 0.53, 0, '#76d08a', { own: true, glow: 0.2 }); p.b = Array.from({ length: 7 }, (_, i) => ball(g, 0.05, cos(i * 2.4) * 0.16, 0.55, sin(i * 2.4) * 0.16, '#a5efb4', { rough: 0.15 })); }, tick(p, t, k) { p.l.material.emissiveIntensity = 0.1 + k * 0.5; p.b.forEach((b, i) => { const f = (t * 0.9 + i * 0.29) % 1; b.position.y = 0.54 + f * 0.1 * k; b.scale.setScalar(0.001 + 0.06 * sin(f * PI) * (0.25 + k * 0.75)); }); } },
  { id: 'h_frogs', name: 'Chocolate frogs', cat: 'things', kind: 'small', size: [0.85, 0.5, 0.65], act: ['Hop!', 'Stay'], build(g, p) { cyl(g, 0.24, 0.24, 0.12, -0.14, 0, 0, '#3f4f94', { seg: 5 }); cyl(g, 0.18, 0.24, 0.05, -0.14, 0.12, 0, GILT, { seg: 5, ...brass }); const f = p.f = group(g, 0.24, 0, 0.1); ball(f, 0.1, 0, 0.09, 0, C.choc, { s: [1, 0.75, 1.15], rough: 0.4 }); [-1, 1].forEach((k) => { ball(f, 0.035, k * 0.05, 0.17, 0.05, C.choc, { rough: 0.4 }); ball(f, 0.05, k * 0.1, 0.05, -0.04, C.choc, { s: [0.7, 0.8, 1.5] }); }); }, tick(p, t, k) { p.f.position.y = k * abs(sin(t * 4)) * 0.28; p.f.rotation.y = sin(t * 0.8) * 0.5; } },
];

const example = [
  ['h_carpet', 0.2, 2, 0],
  ['h_stair', -3, -3, 0], ['h_stair', 3.2, 3.2, 0],
  ['h_slytherin', -0.1, 0, 0, 'wall'], ['h_gryffindor', 3.7, 0, 0, 'wall'], ['h_ravenclaw', -0.1, 0, 1, 'wall'], ['h_hufflepuff', 3.7, 0, 1, 'wall'],
  ['h_banner_gryffindor', 1.72, 0.7, 0, 'wall'], ['h_banner_slytherin', -2.4, 0.9, 0, 'wall'], ['h_banner_ravenclaw', -2.4, 0.9, 1, 'wall'], ['h_banner_hufflepuff', 1.72, 0.7, 1, 'wall'],
  ['h_armour', 1.72, -4.1, 0], ['h_armour', -4.1, 1.72, 1],
  ['h_flight', -3.2, 3.6, 0, 'wall'], ['h_flight', 3.25, 3.75, 1, 'wall'],
  ['h_p_quidditch', -0.35, 3.65, 0, 'wall'], ['h_p_sleeper', 1.35, 3.65, 0, 'wall'], ['h_p_trolls', 3, 3.65, 0, 'wall'], ['h_torch', 4.5, 3.8, 0, 'wall'],
  ['h_p_monks', 0.3, 6.95, 0, 'wall'], ['h_p_visitor', 1.85, 6.95, 0, 'wall'], ['h_p_duchess', 3.1, 7, 0, 'wall'], ['h_torch', 4.4, 7, 0, 'wall'], ['h_broom', -3.2, 7, 0, 'wall'],
  ['h_candles', 3.2, 6.9, 1, 'wall'], ['h_torch', -3, 7.1, 1, 'wall'],
  ['h_p_head', -0.6, 5.18, 0, 'wall'], ['h_p_cadogan', 1.05, 5.4, 0, 'wall'], ['h_candles', 3.6, 5.4, 0, 'wall'],
  ['h_window', -3, 3.7, 1, 'wall'], ['h_p_fruit', -1.2, 3.65, 1, 'wall'], ['h_p_ship', -1.2, 4.95, 1, 'wall'], ['h_p_cat', 0.35, 3.65, 1, 'wall'], ['h_p_castle', 0.4, 6.22, 1, 'wall'],
  ['h_torch', 1.225, 3.6, 1, 'wall'],
  ['h_dumbledore', 0.6, -1.4, 0], ['h_mcgonagall', 2.6, -1.2, 0], ['h_harry', -1.6, 1.4, 0], ['h_ron', -0.2, 2.2, 0], ['h_hermione', -1.9, 2.9, 0], ['h_ghost', -0.9, -0.3, 0],
  ['h_gargoyle', 4.2, -2.7, 0], ['h_plinth', 4.3, -0.6, 0], [['h_cup', 0, 0, 0]], ['h_plinth', -3, 0.3, 0], [['h_hat', 0, 0, 0]],
  ['h_cauldron', 1, 4.4, 0], ['h_bench', -0.7, 4.4, 0], [['h_books', -0.75, 0, 0], ['h_frogs', 0.15, 0, 0]], ['h_norris', 0.9, 2.9, 0],
  ['h_trunk', 4, 0.9, 0], [['h_hedwig', -0.4, 0, 0], ['h_snitch', 0.4, 0, 0]],
];

export default {
  id: 'hogwarts', name: 'Stairways of Hogwarts', height: 8.5, day: '#a9b3cf', night: '#191f38',
  done: 'The corridor is complete. Ten points to every house!',
  cats: [['castle', 'Stairs & stone'], ['houses', 'Houses'], ['paintings', 'Portraits'], ['people', 'People'], ['things', 'Magical things']],
  // doors first, so they get first pick of the wall
  catalog: [...catalog.filter((d) => d.door), ...catalog.filter((d) => !d.door)], example,
};

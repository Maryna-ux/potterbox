// Moaning Myrtle's bathroom: out of order, slightly flooded, and hiding the way into the Chamber.
import { box, cyl, ball, tor, cap, lathe, group, label, mat, flame, flicker, smooth, C, metal, brass, ring } from '../kit.js';
import { person, face, LOOKS, HOUSES, kid, adult } from '../people.js';

const { PI, sin, cos, abs } = Math;
const PORC = '#f3f1e8', STONE = '#b9beb4', STONE2 = '#98a199', DOOR = '#55786f', DOOR2 = '#466760', IRON = '#46424c', OAK = '#7d5433', INK = '#2b2430', WATER = '#9fd8df', SNAKE = '#4f7a58', SNAKE2 = '#88a878', GILT = '#cf9c3c';
const gloss = { rough: 0.2 };

/** Turn an opaque model into a pearly ghost, keeping a hint of its own colours. */
function ghostly(g) {
  const pale = mat('#d3e8f4').color, seen = new Map();
  g.traverse((o) => {
    if (!o.isMesh) return;
    if (!seen.has(o.material)) { const m = mat('#ffffff', { own: true, opacity: 0.84, rough: 0.5 }); m.color.copy(o.material.color).lerp(pale, 0.48); m.emissive.copy(m.color); m.emissiveIntensity = 0.1; m.depthWrite = true; seen.set(o.material, m); }
    o.material = seen.get(o.material); o.castShadow = false;
  });
}
function toilet(g, z = 0) {
  lathe(g, [[0.2, 0], [0.16, 0.2], [0.29, 0.5], [0.33, 0.56], [0.24, 0.55], [0.12, 0.4], [0, 0.38]], 0, 0, z + 0.12, PORC, gloss); tor(g, 0.28, 0.045, 0, 0.58, z + 0.12, OAK, { rot: [PI / 2, 0, 0] });
  box(g, 0.62, 0.42, 0.26, 0, 1.55, z - 0.34, PORC, { r: 0.05, ...gloss }); cyl(g, 0.035, 0.035, 1.1, 0, 0.48, z - 0.34, C.brass, brass); cyl(g, 0.01, 0.01, 0.5, 0.25, 1.15, z - 0.2, C.brass, brass); ball(g, 0.045, 0.25, 1.13, z - 0.2, PORC);
}
function cubicle(g, p) {
  [-1, 1].forEach((k) => box(g, 0.09, 2.75, 1.65, k * 0.7, 0.25, -0.04, DOOR, { r: 0.02 })); [-1, 1].forEach((k) => { box(g, 0.14, 3.05, 0.14, k * 0.68, 0, 0.78, DOOR2, { r: 0.03 }); ball(g, 0.09, k * 0.68, 3.1, 0.78, C.brass, brass); }); box(g, 1.4, 0.16, 0.12, 0, 2.88, 0.78, DOOR2, { r: 0.03 });
  toilet(g, -0.25); const d = p.door = group(g, -0.6, 0, 0.78); box(d, 1.18, 2.4, 0.08, 0.6, 0.35, 0, DOOR, { r: 0.02 }); [0.5, 1.6].forEach((y) => box(d, 0.85, 0.9, 0.03, 0.6, y, 0.04, DOOR2, { r: 0.012 })); ball(d, 0.05, 1.05, 1.5, 0.08, C.brass, brass);
}
const jar = (g, x, z, h, c, lid = OAK) => { cyl(g, 0.1, 0.1, h * 0.7, x, 0.02, z, c, { rough: 0.6 }); cyl(g, 0.115, 0.115, h, x, 0, z, '#dff1f4', { opacity: 0.32, rough: 0.05 }); cyl(g, 0.09, 0.12, 0.06, x, h, z, lid); };

const catalog = [
  /* ===== THE CHAMBER ===== */
  {
    id: 'm_sinks', name: 'Entrance to the Chamber', cat: 'chamber', kind: 'floor', size: [3.5, 3.75, 3.5], act: ['Speak Parseltongue', 'Seal the Chamber'], light: { y: 1, z: 0.5, color: '#5fe08f', power: 9 },
    build(g, p) {
      const n = 6; cyl(g, 1.05, 1.1, 0.14, 0, 0, 0, STONE2, { seg: 12, rough: 0.9 });
      const t = p.t = group(g); cyl(t, 0.52, 0.6, 2.7, 0, 0.12, 0, STONE, { seg: 12, flat: true, rough: 0.85 }); cyl(t, 0.75, 0.55, 0.3, 0, 2.75, 0, STONE2, { seg: 12 }); lathe(t, [[0.72, 0], [0.62, 0.22], [0.3, 0.42], [0.08, 0.5], [0, 0.6]], 0, 3.05, 0, '#7d9a92', { rough: 0.5 });
      p.hole = group(g); const a0 = PI / 4; // the sink facing the camera is the secret one
      cyl(p.hole, 0.56, 0.56, 0.03, cos(a0) * 1.12, 0.005, sin(a0) * 1.12, '#0c1613', { rough: 1 }); tor(p.hole, 0.56, 0.07, cos(a0) * 1.12, 0.05, sin(a0) * 1.12, STONE2, { rot: [PI / 2, 0, 0] }); p.gl = cyl(p.hole, 0.36, 0.36, 0.02, cos(a0) * 1.12, 0.03, sin(a0) * 1.12, '#3fd07c', { own: true, unlit: true, glow: 0.4 });
      p.s = []; ring(n, (a) => {
        const s = group(g); s.rotation.y = -a + PI / 2; const q = group(s, 0, 0, 1.05); cyl(q, 0.1, 0.17, 0.95, 0, 0, 0, PORC, gloss); lathe(q, [[0, 0], [0.2, 0.03], [0.42, 0.28], [0.45, 0.36], [0.38, 0.35], [0.22, 0.16], [0, 0.13]], 0, 0.88, 0, PORC, gloss);
        cap(q, 0.035, 0.2, 0, 1.4, -0.34, C.brass, { ...brass, rot: [PI / 2, 0, 0] }); [-1, 1].forEach((k) => ball(q, 0.05, k * 0.13, 1.4, -0.36, C.brass, brass)); cyl(q, 0.03, 0.035, 0.12, 0, 1.28, -0.22, C.brass, brass);
        cyl(s, 0.27, 0.27, 0.05, 0, 2.05, 0.545, GILT, { ...brass, rot: [PI / 2, 0, 0] }).position.y = 2.08; cyl(s, 0.23, 0.23, 0.06, 0, 2.05, 0.55, '#cfe3e8', { metal: 0.5, rough: 0.12, rot: [PI / 2, 0, 0] }).position.y = 2.08; p.s.push(q);
      }, a0);
      // the tiny snake scratched on the tap that never worked
      const sn = group(p.s[0], 0.0, 1.5, -0.24); for (let i = 0; i < 9; i++) ball(sn, 0.022, sin(i * 1.1) * 0.05, i * 0.024, 0, '#5fae76', metal); ball(sn, 0.032, 0.03, 0.23, 0.02, '#5fae76', metal);
    },
    tick(p, t, k) {
      p.s.forEach((q, i) => { q.position.z = 1.05 + (i ? smooth(k * 2) * 0.12 : 0); }); const d = smooth(k * 1.7 - 0.7); p.s[0].scale.y = Math.max(0.001, 1 - d); p.s[0].visible = d < 0.98;
      p.t.position.y = smooth(k * 2) * 0.12; p.hole.visible = k > 0.02; p.gl.material.emissiveIntensity = d * (0.75 + sin(t * 2.3) * 0.2);
    },
  },
  {
    id: 'm_basilisk', name: 'Basilisk in the pipe', cat: 'chamber', kind: 'floor', size: [2.25, 3, 2.25], act: ["Don't look!", 'Back down the pipe'],
    build(g, p) {
      cyl(g, 0.95, 1.05, 0.5, 0, 0, 0, STONE2, { rough: 0.95 }); tor(g, 0.88, 0.14, 0, 0.55, 0, STONE, { rot: [PI / 2, 0, 0], rough: 0.95 }); cyl(g, 0.78, 0.78, 0.02, 0, 0.5, 0, '#10201b', { rough: 1 }); ring(8, (a) => ball(g, 0.07, cos(a) * 0.99, 0.28, sin(a) * 0.99, IRON, metal)); [[0.7, 0.6], [-0.4, 0.85], [0.95, -0.1]].forEach(([x, z], i) => ball(g, 0.16, x, 0.62 - i * 0.1, z, '#6f9a5c', { s: [1.2, 0.6, 1], rough: 1 }));
      p.b = Array.from({ length: 11 }, (_, i) => { const r = 0.34 - i * 0.012; const n = group(g); ball(n, r, 0, 0, 0, i % 2 ? SNAKE : '#456d4e', { rough: 0.45 }); ball(n, r * 0.82, 0, -0.02, r * 0.35, SNAKE2, { rough: 0.6 }); return n; });
      const h = p.h = group(g); ball(h, 0.38, 0, 0.05, 0.08, SNAKE, { s: [1.05, 0.72, 1.3], rough: 0.4 }); [-1, 1].forEach((k) => { ball(h, 0.075, k * 0.27, 0.17, 0.28, '#ffd43a', { glow: 0.8 }); box(h, 0.02, 0.1, 0.03, k * 0.315, 0.12, 0.33, INK, { r: 0.008 }); cyl(h, 0, 0.05, 0.26, k * 0.2, 0.2, -0.22, '#5d8a63', { rot: [-1, 0, k * -0.3] }); ball(h, 0.025, k * 0.08, 0.14, 0.56, INK); }); p.j = group(h, 0, -0.08, -0.1); ball(p.j, 0.33, 0, -0.06, 0.2, SNAKE2, { s: [0.95, 0.35, 1.25] }); [-1, 1].forEach((k) => cyl(h, 0.045, 0.004, 0.26, k * 0.17, -0.28, 0.4, C.white, { seg: 8 })); p.tn = box(p.j, 0.05, 0.02, 0.42, 0, 0.03, 0.62, C.red, { r: 0.008 });
    },
    tick(p, t, k) {
      const r = 0.12 + k * 0.88, at = (u) => [sin(u * 4 + t * 1.1) * 0.2 * u * k, 0.45 + u * 1.85 * r, cos(u * 3.2 + t * 0.8) * 0.16 * u * k + u * u * 0.25];
      p.b.forEach((n, i) => { n.position.set(...at(i / 10)); n.visible = n.position.y > 0.42; }); const [x, y, z] = at(1); p.h.position.set(x, y + 0.12, z + 0.14); p.h.rotation.y = 0.5 + sin(t * 0.7) * 0.3; p.j.rotation.x = k * (0.4 + sin(t * 1.6) * 0.14); p.tn.position.z = 0.42 + (sin(t * 5) > 0.4 ? 0.2 : 0);
    },
  },
  {
    id: 'm_diary', name: "Tom Riddle's diary", cat: 'chamber', kind: 'small', size: [1.25, 0.9, 0.75], act: ['Write in it', 'Shut it'], light: { y: 0.6, z: 0.2, color: '#ffe2a0', power: 3 },
    build(g, p) {
      const W = 0.6, D = 0.74, B = '#26222b', b = p.b = group(g), corner = (n, y) => [-1, 1].forEach((k) => box(n, 0.11, 0.045, 0.11, W - 0.05, y, k * (D / 2 - 0.05), GILT, { ...brass, r: 0.012 }));
      box(b, W, 0.035, D, W / 2, 0, 0, B, { r: 0.012 }); corner(b, -0.004); box(b, W - 0.05, 0.13, D - 0.06, W / 2 - 0.015, 0.03, 0, '#e8d9b4', { r: 0.015, rough: 1 }); [0.065, 0.095, 0.125].forEach((y) => box(b, W - 0.045, 0.006, D - 0.055, W / 2 - 0.015, y, 0, '#c9b78c', { r: 0.002 }));
      const c = p.c = group(b, 0, 0.165, 0); box(c, W, 0.04, D, W / 2, 0, 0, B, { r: 0.014 }); corner(c, 0); box(c, 0.05, 0.05, D, 0.02, -0.005, 0, '#3a3342', { r: 0.02 }); // the cover turns on the spine
      box(c, W - 0.07, 0.012, D - 0.08, W / 2 - 0.01, -0.012, 0, '#e8d9b4', { r: 0.004, rough: 1 }); label(c, 'T. M.\nRIDDLE', 0.46, 0.34, W / 2 + 0.01, 0.043, -0.04, { ink: '#e9bd55', rot: [-PI / 2, 0, 0] }); box(c, 0.3, 0.006, 0.014, W / 2 + 0.01, 0.038, 0.19, GILT, brass);
      // what is written on the page: the question soaks in, and an answer comes up
      p.w = ["I'm Harry\nPotter.", "Hello,\nHarry. I'm\nTom Riddle."].map((t) => { const m = label(b, t, 0.5, 0.56, W / 2 - 0.01, 0.164, 0, { ink: '#2c2440', rot: [-PI / 2, 0, 0] }); m.material = m.material.clone(); m.castShadow = false; return m; });
      const q = p.q = group(b, 0.3, 0.17, 0); cyl(q, 0.012, 0.004, 0.42, 0.07, 0, 0, C.cream, { rot: [0, 0, -0.35] }); ball(q, 0.065, 0.12, 0.33, 0, '#f6f0df', { s: [0.5, 2.3, 0.3], rot: [0, 0, -0.35] });
    },
    tick(p, t, k) {
      if (k < 0.02) p.up = undefined; else p.up ??= t;
      const c = t ? (t - (p.up ?? t)) % 10 : 7, show = (a, z) => smooth((c - a) / 0.8) * smooth((z - c) / 0.8), open = smooth(k), ask = open * show(0.6, 4.6), pen = open * smooth((c - 0.3) / 0.3) * smooth((3.4 - c) / 0.4);
      p.b.position.x = -0.3 * (1 - open); p.c.rotation.z = open * PI; p.c.position.y = 0.165 - open * 0.125;
      [ask, open * show(5, 9.8)].forEach((o, i) => { p.w[i].material.opacity = o; p.w[i].visible = k > 0.6 && o > 0.02; });
      p.q.visible = pen > 0.02; p.q.scale.setScalar(pen + 0.001); p.q.position.x = 0.12 + ((c * 0.9) % 1) * 0.36; p.q.position.z = -0.16 + Math.min(2, Math.floor(c * 0.9)) * 0.16; p.q.rotation.z = sin(t * 18) * 0.08;
    },
  },
  { id: 'm_fang', name: 'Basilisk fang', cat: 'chamber', kind: 'small', size: [0.8, 0.35, 0.55], build(g) { box(g, 0.75, 0.08, 0.5, 0, 0, 0, '#7a2f45', { r: 0.035, rough: 1 }); for (let i = 0; i < 9; i++) ball(g, 0.085 - i * 0.0085, -0.24 + i * 0.058, 0.17 + sin(i * 0.35) * 0.05, 0, '#f1ead4', { rough: 0.3 }); ball(g, 0.04, 0.24, 0.1, 0.06, INK, { s: [1.6, 0.4, 1.2], rough: 0.1 }); } },
  { id: 'm_writing', name: 'Writing on the wall', cat: 'chamber', kind: 'wall', size: [3.75, 1.75, 0.2], build(g) { label(g, 'THE CHAMBER OF SECRETS\nHAS BEEN OPENED\nENEMIES OF THE HEIR\nBEWARE', 3.6, 1.6, 0, 0.9, -0.05, { ink: '#a3201f', font: 'Papyrus, Luminari, fantasy' }); [[-1.3, 0.25, 0.22], [-0.4, 0.0, 0.14], [0.7, 0.1, 0.24], [1.35, 0.4, 0.3]].forEach(([x, y, l]) => cap(g, 0.014, l, x, y + 0.12, -0.075, '#a3201f', gloss)); } },
  { id: 'm_spiders', name: 'Fleeing spiders', cat: 'chamber', kind: 'wall', size: [1.25, 1.5, 0.25], build(g, p) { cyl(g, 0.006, 0.006, 1.4, 0, 0.05, -0.09, '#e6eceb'); p.s = Array.from({ length: 7 }, (_, i) => { const n = group(g); ball(n, 0.055, 0, 0, 0, INK, { s: [1, 1.2, 0.8] }); ball(n, 0.036, 0, 0.07, 0, INK); [-1, 1].forEach((k) => [0, 1, 2, 3].forEach((j) => cap(n, 0.008, 0.09, k * 0.075, 0.05 - j * 0.03, 0, INK, { rot: [0, 0, k * (-1 + j * 0.45)] }))); return n; }); }, tick(p, t) { p.s.forEach((n, i) => { const f = (t * 0.07 + i / 7) % 1; n.position.set(sin(f * 9 + i) * 0.34, 0.14 + f * 1.2, -0.07); n.rotation.z = cos(f * 9 + i) * -0.5 + sin(t * 16 + i) * 0.08; n.scale.setScalar(Math.min(1, f * 8, (1 - f) * 8) + 0.001); }); } },

  /* ===== PLUMBING ===== */
  { id: 'm_stall', name: 'Cubicle', cat: 'bath', kind: 'floor', hugsWall: true, size: [1.5, 3.25, 1.75], count: 3, act: ['Open door', 'Close door'], build: cubicle, tick(p, t, k) { p.door.rotation.y = -k * 1.35; } },
  { id: 'm_mystall', name: "Myrtle's cubicle", cat: 'bath', kind: 'floor', hugsWall: true, size: [1.5, 3.25, 1.75], act: ['Flush!', 'Stop the flood'], build(g, p) { cubicle(g, p); const s = group(p.door, 0.6, 1.95, 0.09); s.rotation.z = -0.08; label(s, 'OUT OF\nORDER', 0.7, 0.42, 0, 0, 0, { paper: '#efe3c4', ink: '#8c2f24' }); p.w = Array.from({ length: 22 }, (_, i) => ball(g, 0.09, 0, 0.6, -0.1, i % 3 ? WATER : '#e9fafc', { rough: 0.05 })); }, tick(p, t, k) { p.door.rotation.y = -k * 1.35; p.w.forEach((w, i) => { const f = (t * 0.75 + i / 22) % 1, a = i * 2.4; w.visible = k > 0.1; w.position.set(cos(a) * f * 0.42, 0.55 + k * 2.1 * 4 * f * (1 - f) * (0.7 + (i % 4) * 0.1), -0.13 + sin(a) * f * 0.42); w.scale.setScalar(0.05 + (i % 3) * 0.025); }); } },
  { id: 'm_tub', name: 'Clawfoot bath', cat: 'bath', kind: 'floor', hugsWall: true, size: [3, 1.75, 1.5], act: ['Run a bath', 'Pull the plug'], build(g, p) { const s = group(g, 0, 0.25, 0); s.scale.set(2, 1, 1); lathe(s, [[0, 0], [0.42, 0.02], [0.6, 0.3], [0.66, 0.85], [0.72, 0.9], [0.62, 0.88], [0.55, 0.35], [0.35, 0.1], [0, 0.09]], 0, 0, 0, PORC, gloss); [[-0.9, -0.35], [0.9, -0.35], [-0.9, 0.35], [0.9, 0.35]].forEach(([x, z]) => { ball(g, 0.11, x, 0.1, z, C.brass, brass); cap(g, 0.05, 0.2, x * 0.95, 0.26, z * 0.9, C.brass, brass); }); cyl(g, 0.035, 0.035, 1.55, 1.36, 0, 0, C.brass, brass); tor(g, 0.13, 0.032, 1.24, 1.55, 0, C.brass, { ...brass, arc: PI }); p.w = cyl(s, 0.6, 0.6, 0.02, 0, 0.62, 0, WATER, { rough: 0.05 }); p.b = Array.from({ length: 16 }, (_, i) => ball(g, 0.1, cos(i * 2.4) * (0.25 + (i % 5) * 0.17), 1.0, sin(i * 2.4) * 0.33, ['#ffffff', '#f3d3e4', '#d3e8f4'][i % 3], { rough: 0.15 })); p.j = cyl(g, 0.025, 0.03, 0.7, 1.11, 0.85, 0, WATER, { rough: 0.05 }); }, tick(p, t, k) { p.w.position.y = 0.2 + k * 0.52; p.w.visible = k > 0.05; p.j.visible = k > 0.1; p.b.forEach((b, i) => { b.visible = k > 0.3; b.position.y = 0.46 + k * 0.55 + sin(t * 1.4 + i) * 0.03; b.scale.setScalar((0.09 + (i % 3) * 0.045) * k + 0.001); }); } },
  { id: 'm_radiator', name: 'Cast-iron radiator', cat: 'bath', kind: 'floor', hugsWall: true, size: [1.5, 1.4, 0.6], build(g) { for (let i = 0; i < 7; i++) box(g, 0.15, 1.15, 0.38, -0.57 + i * 0.19, 0.14, 0, '#a7b3ad', { r: 0.07, rough: 0.45 }); [0.3, 1.05].forEach((y) => cap(g, 0.05, 1.25, 0, y, 0, '#8f9c96', { rot: [0, 0, PI / 2] })); [-0.5, 0.5].forEach((x) => box(g, 0.12, 0.16, 0.42, x, 0, 0, '#8f9c96', { r: 0.03 })); } },
  { id: 'm_puddle', name: 'Puddle', cat: 'bath', kind: 'rug', size: [2.5, 0.04, 1.75], count: 2, build(g, p) { const o = { rough: 0.03, metal: 0.1, shadow: false }; [[0, 0, 0.75, 1.35], [-0.65, 0.25, 0.42, 1.2], [0.72, -0.22, 0.42, 1.15], [0.3, 0.45, 0.32, 1.3]].forEach(([x, z, r, s], i) => cyl(g, r, r, 0.012 + i * 0.001, x, 0, z, '#8fc3c8', { ...o, s: [s, 1, 1] })); p.r = [0, 1, 2].map(() => tor(g, 0.3, 0.007, 0, 0.02, 0, '#e6f8fa', { rot: [PI / 2, 0, 0], shadow: false })); }, tick(p, t) { p.r.forEach((r, i) => { const f = (t * 0.35 + i / 3 + p.seed) % 1; r.position.set([-0.35, 0.3, 0.05][i], 0.02, [0.1, -0.1, 0.2][i]); r.scale.setScalar(0.1 + f * 1.1); r.visible = f < 0.9; }); } },
  { id: 'm_mop', name: "Filch's mop & bucket", cat: 'bath', kind: 'floor', size: [1, 2.25, 1], build(g) { cyl(g, 0.34, 0.27, 0.55, 0, 0, 0, '#8f9ba0', { ...metal, rough: 0.5 }); cyl(g, 0.31, 0.31, 0.02, 0, 0.44, 0, '#8aa79c', { rough: 0.1 }); tor(g, 0.35, 0.02, 0, 0.5, 0, IRON, { arc: PI, rot: [0.35, 0, 0], ...metal }); const n = group(g, -0.05, 0.3, 0); n.rotation.z = -0.13; cyl(n, 0.03, 0.03, 1.8, 0, 0, 0, OAK); ring(9, (a) => cap(n, 0.045, 0.3, cos(a) * 0.1, 0.1, sin(a) * 0.1, '#d9d3c0', { rough: 1 })); } },
  { id: 'm_sign', name: 'Out-of-order sign', cat: 'bath', kind: 'floor', size: [1, 1.25, 0.8], build(g) { [-1, 1].forEach((k) => box(g, 0.85, 1.2, 0.05, 0, 0, k * 0.17, '#e3b63f', { r: 0.02, rot: [-k * 0.25, 0, 0] })); label(g, 'OUT OF\nORDER', 0.7, 0.5, 0, 0.68, 0.202, { ink: INK, rot: [-0.25, 0, 0], font: 'Fredoka Variable, sans-serif' }); } },
  { id: 'm_stool', name: 'Bathroom stool', cat: 'bath', kind: 'floor', size: [1, 0.9, 1], count: 3, surfaces: [[0, 0, 1, 1, 0.9]], build(g) { [[-1, -1], [1, -1], [-1, 1], [1, 1]].forEach(([x, z]) => cyl(g, 0.05, 0.04, 0.8, x * 0.35, 0, z * 0.35, '#dfe3da')); box(g, 0.98, 0.12, 0.98, 0, 0.78, 0, '#e9ece3', { r: 0.05 }); } },
  { id: 'm_rolls', name: 'Loo-roll tower', cat: 'bath', kind: 'small', size: [0.8, 0.75, 0.5], build(g) { [[-0.2, 0], [0.2, 0], [0, 0.25], [0, 0.5]].forEach(([x, y]) => { cyl(g, 0.17, 0.17, 0.24, x, y, 0, C.white, { rough: 1 }); cyl(g, 0.055, 0.055, 0.245, x, y, 0, '#b99a72'); }); } },
  { id: 'm_towels', name: 'Towels & soap', cat: 'bath', kind: 'small', size: [0.95, 0.5, 0.6], build(g) { ['#7fb0a6', C.cream, '#d98b9a'].forEach((c, i) => box(g, 0.55, 0.13, 0.48, -0.16, i * 0.125, 0, c, { r: 0.055, rough: 1 })); cyl(g, 0.13, 0.1, 0.04, 0.3, 0, 0.08, PORC, gloss); box(g, 0.15, 0.08, 0.1, 0.3, 0.035, 0.08, '#b7dcc4', { r: 0.035, ...gloss }); [[0.27, 0.14], [0.35, 0.16], [0.31, 0.19]].forEach(([x, y]) => ball(g, 0.03, x, y, 0.08, '#fff', gloss)); } },

  /* ===== POLYJUICE ===== */
  { id: 'm_cauldron', name: 'Polyjuice Potion', cat: 'potion', kind: 'small', size: [0.95, 1.2, 0.95], on: true, act: ['Brew', 'Let it stew'], light: { y: 0.3, z: 0.6, color: '#7fe08a', power: 4 }, build(g, p) { ring(3, (a) => cap(g, 0.025, 0.36, cos(a) * 0.3, 0.2, sin(a) * 0.3, IRON, { rot: [sin(a) * -0.2, 0, cos(a) * 0.2] })); p.f = [[-0.1, 0], [0.1, 0.05], [0, -0.08]].map(([x, z]) => flame(g, x, 0.14, z, 0.07, '#4f9ae8')); lathe(g, [[0, 0], [0.22, 0.03], [0.39, 0.22], [0.36, 0.44], [0.31, 0.49], [0.38, 0.54]], 0, 0.32, 0, IRON, { ...metal, rough: 0.55 }); p.l = cyl(g, 0.31, 0.31, 0.02, 0, 0.78, 0, '#7a8f3a', { rough: 0.15 }); p.b = Array.from({ length: 8 }, (_, i) => ball(g, 0.05, cos(i * 2.4) * 0.18, 0.8, sin(i * 2.4) * 0.18, '#a3b85a', gloss)); p.s = [0, 1, 2].map(() => ball(g, 0.08, 0, 1, 0, '#c9dca0', { opacity: 0.4 })); }, tick(p, t, k) { p.f.forEach((f, i) => { f.visible = k > 0.05; flicker(f, 0.07 * k, t, i); }); p.b.forEach((b, i) => { const f = (t * 0.7 + i * 0.29) % 1; b.position.y = 0.78 + f * 0.09 * k; b.scale.setScalar(0.001 + 0.065 * sin(f * PI) * (0.3 + 0.7 * k)); }); p.s.forEach((s, i) => { const f = (t * 0.3 + i / 3) % 1; s.visible = k > 0.2; s.position.set(sin(t + i * 2) * 0.1, 0.85 + f * 0.32 * k, 0); s.scale.setScalar(0.001 + 0.1 * sin(f * PI)); }); } },
  { id: 'm_jars', name: 'Stolen ingredients', cat: 'potion', kind: 'small', size: [1.15, 0.6, 0.6], build(g) { jar(g, -0.4, -0.05, 0.42, '#8fae5c'); jar(g, -0.13, 0.08, 0.34, '#6b4a8c'); jar(g, 0.14, -0.06, 0.46, '#8c3f3a'); const n = group(g, 0.4, 0, 0.05); [0, 1, 2, 3].forEach((i) => cyl(n, 0.055 - i * 0.012, 0.065 - i * 0.012, 0.11, i * 0.02, i * 0.1, 0, '#e6dcc0', { rot: [0, 0, -0.15 * i] })); [[-0.4, 'FLIES'], [0.14, 'SNAKE']].forEach(([x, s]) => label(g, s, 0.18, 0.09, x, 0.18, 0.072, { paper: '#efe3c4' })); } },
  { id: 'm_potent', name: 'Moste Potente Potions', cat: 'potion', kind: 'small', size: [0.9, 0.3, 0.7], build(g) { box(g, 0.82, 0.2, 0.62, 0, 0, 0, '#3f3a5a', { r: 0.04 }); box(g, 0.78, 0.15, 0.59, 0.035, 0.025, 0.03, '#d9c79a', { r: 0.015 }); label(g, 'MOSTE\nPOTENTE\nPOTIONS', 0.55, 0.42, 0, 0.206, 0, { ink: '#e2c777', rot: [-PI / 2, 0, 0] }); [-1, 1].forEach((a) => [-1, 1].forEach((b) => ball(g, 0.045, a * 0.36, 0.19, b * 0.26, GILT, { ...brass, s: [1, 0.5, 1] }))); } },
  { id: 'm_glasses', name: 'Three brave glasses', cat: 'potion', kind: 'small', size: [0.95, 0.4, 0.5], act: ['Cheers!', 'Put down'], build(g, p) { p.n = ['#8a8f3a', '#c9a23a', '#6f5a2f'].map((c, i) => { const n = group(g, -0.3 + i * 0.3, 0, (i % 2) * 0.1 - 0.04); cyl(n, 0.08, 0.065, 0.2, 0, 0.02, 0, c, { rough: 0.15 }); cyl(n, 0.11, 0.08, 0.3, 0, 0, 0, '#e6f4f6', { opacity: 0.35, rough: 0.05 }); return n; }); }, tick(p, t, k) { p.n.forEach((n, i) => { n.position.y = k * (0.22 + sin(t * 2 + i) * 0.03); n.position.x = (i - 1) * (0.3 - k * 0.09); n.rotation.z = (i - 1) * k * 0.3; }); } },
  { id: 'm_cakes', name: 'Drowsy chocolate cakes', cat: 'potion', kind: 'small', size: [0.85, 0.75, 0.6], act: ['Levitate', 'Set down'], build(g, p) { cyl(g, 0.34, 0.26, 0.04, 0, 0, 0, PORC, gloss); p.n = [-0.15, 0.15].map((x) => { const n = group(g, x, 0.04, 0); cyl(n, 0.12, 0.09, 0.13, 0, 0, 0, '#5b3a26'); ball(n, 0.13, 0, 0.16, 0, C.choc, { s: [1, 0.7, 1] }); ball(n, 0.035, 0, 0.27, 0, C.red); return n; }); }, tick(p, t, k) { p.n.forEach((n, i) => { n.position.y = 0.04 + k * (0.27 + sin(t * 2 + i * 2) * 0.06); n.rotation.y = t * k; }); } },

  /* ===== PEOPLE ===== */
  {
    id: 'm_myrtle', name: 'Moaning Myrtle', cat: 'people', kind: 'floor', size: [1.5, 3, 1.5], alive: true, shriek: true, act: ['Tease her', 'Say sorry'],
    build(g, p) { const n = p.n = group(g, 0, 0.6, 0); person(n, p, { hair: '#4c4a58', style: 'fringe', glasses: '#3b3a48', robe: '#4a5168', front: '#7d879c', tie: HOUSES.ravenclaw, stern: true }); [-1, 1].forEach((k) => { [0, 1, 2].forEach((i) => ball(p.head, 0.12 - i * 0.018, k * (0.46 + i * 0.025), -0.1 - i * 0.14, -0.02, '#4c4a58')); tor(p.head, 0.09, 0.02, k * 0.45, -0.03, -0.02, '#8fa8cc', { rot: [PI / 2, 0, 0] }); }); n.children[0].children.slice(0, 2).forEach((f) => { f.visible = false; }); ghostly(g); p.d = Array.from({ length: 6 }, () => ball(g, 0.03, 0, 1, 0, '#bfe9f5', { rough: 0.05, shadow: false })); },
    tick(p, t, k) { p.n.position.set(sin(t * 3) * 0.12 * k, 0.55 + sin(t * 1.3) * 0.1, 0); p.n.rotation.y = sin(t * 0.5) * 0.3 + k * sin(t * 2.4) * 0.8; p.n.rotation.z = k * sin(t * 3) * 0.13; p.head.rotation.x = 0.12 - k * 0.45; p.head.rotation.z = sin(t * 0.8) * 0.1; [p.armL, p.armR].forEach((a, i) => { a.rotation.z = (i ? 1 : -1) * (0.36 + k * (1.7 + sin(t * 11) * 0.25)); }); p.d.forEach((d, i) => { const f = (t * (0.5 + k * 0.6) + i / 6) % 1; d.position.set((i % 2 ? 1 : -1) * (0.16 + f * (0.1 + k * 0.4)), 2.0 - f * 1.4, 0.42 + f * 0.12); d.scale.setScalar(0.03 * (1 - f * 0.4)); }); },
  },
  { ...kid, id: 'm_harry', name: 'Harry', build(g, p) { person(g, p, { ...LOOKS.harry }); } },
  { ...kid, id: 'm_ron', name: 'Ron', build(g, p) { person(g, p, { ...LOOKS.ron }); } },
  { ...kid, id: 'm_hermione', name: 'Hermione', build(g, p) { person(g, p, { ...LOOKS.hermione }); } },
  {
    ...kid, id: 'm_cat', name: 'Hermione with Polyjuice', wave: false, act: ['Drink Polyjuice Potion', 'Take the antidote'], // the hair was not Millicent's
    build(g, p) {
      const F = '#a9835c', soft = { rough: 1 }; person(g, p, { ...LOOKS.hermione });
      const skin = p.head.children[0].material, own = p.fur = skin.clone(); g.traverse((o) => { if (o.material === skin) o.material = own; }); p.tones = [skin.color.clone(), mat('#c9a67c').color.clone()]; // hers alone, so it can turn to fur
      p.ears = [-1, 1].map((k) => { const e = group(p.head, k * 0.24, 0.38, 0); e.rotation.z = -k * 0.3; cyl(e, 0, 0.14, 0.29, 0, 0, 0, F, { ...soft, seg: 10 }); cyl(e, 0, 0.08, 0.19, 0, 0.02, 0.055, C.pink, { seg: 8 }); return e; });
      p.face = group(p.head, 0, -0.08, 0.38); ball(p.face, 0.045, 0, 0.02, 0.07, C.pink, { s: [1.2, 0.8, 0.7] }); [-1, 1].forEach((k) => [-0.05, 0, 0.05].forEach((y) => cap(p.face, 0.006, 0.22, k * 0.27, -0.02 + y, 0, C.white, { rot: [0, 0, PI / 2 + k * y * 4] })));
      p.tail = group(p.body, 0.12, 0.2, -0.4); for (let i = 0; i < 10; i++) ball(p.tail, 0.072, 0.03 + sin(i * 0.5) * 0.18, i * 0.08, -sin(i * 0.4) * 0.12, F, soft);
      p.pf = Array.from({ length: 10 }, (_, i) => ball(g, 0.12, 0, 0.8, 0, i % 2 ? '#a9d97c' : '#d3ecb0', { opacity: 0.6, shadow: false }));
    },
    tick(p, t, k) {
      const puff = sin(Math.min(1, k) * PI), grow = (a) => { const u = smooth((k - a) / 0.35); return u + sin(u * PI) * 0.35; }; // ears, whiskers and tail pop out one after another
      kid.tick(p, t, 0); p.fur.color.lerpColors(p.tones[0], p.tones[1], smooth(k * 1.4 - 0.2));
      [[p.ears[0], 0.25], [p.ears[1], 0.35], [p.face, 0.45], [p.tail, 0.6]].forEach(([n, a]) => { const v = grow(a); n.visible = v > 0.01; n.scale.setScalar(v + 0.001); });
      p.ears.forEach((e, i) => { e.rotation.x = Math.max(0, sin(t * 1.7 + i * 0.9) - 0.85) * 2; }); p.tail.rotation.z = sin(t * 2.2) * 0.3;
      if (t) p.head.rotation.z += puff * sin(t * 40) * 0.05;
      p.pf.forEach((d, i) => { const a = i * 2.4; d.visible = puff > 0.05; d.position.set(cos(a) * 0.55, 0.4 + (i % 5) * 0.36 + k * 0.2, sin(a) * 0.55); d.scale.setScalar(0.12 * (0.7 + (i % 3) * 0.3) * puff + 0.001); });
    },
  },
  { ...kid, id: 'm_ginny', name: 'Ginny', build(g, p) { person(g, p, { s: 0.92, hair: '#d8692d', style: 'long', freckles: true, front: '#8f8a88', tie: HOUSES.gryffindor }); box(p.armL, 0.26, 0.34, 0.07, 0.04, -0.7, 0.12, INK, { r: 0.02 }); } },
  { ...adult, id: 'm_lockhart', name: 'Professor Lockhart', size: [1.75, 2.75, 1.5], build(g, p) { person(g, p, { s: 1.22, robe: '#8f7fc0', front: '#e6d9a8', hair: '#e6bf5a', style: 'curls', tie: ['#6a5aa0', GILT] }); box(p.head, 0.15, 0.04, 0.02, 0, -0.185, 0.395, '#ffffff', { r: 0.01 }); tor(p.body, 0.26, 0.06, 0, 1.08, 0, GILT, { rot: [PI / 2, 0, 0] }); } },
  { id: 'm_fawkes', name: 'Fawkes', cat: 'people', kind: 'small', size: [0.95, 1.2, 0.95], alive: true, act: ['Spread wings', 'Settle'], build(g, p) { const R = '#d1402c', G = '#f0a63a'; cyl(g, 0.2, 0.24, 0.06, 0, 0, 0, GILT, brass); cyl(g, 0.03, 0.03, 0.3, 0, 0.05, 0, GILT, brass); cap(g, 0.03, 0.4, 0, 0.37, 0, GILT, { ...brass, rot: [0, 0, PI / 2] }); const n = p.n = group(g, 0, 0.4, 0); ball(n, 0.18, 0, 0.18, 0, R, { s: [0.9, 1.15, 1], rough: 0.9 }); ball(n, 0.13, 0, 0.17, 0.09, G, { rough: 0.9 }); [-1, 0, 1].forEach((k) => cap(n, 0.035, 0.42, k * 0.06, -0.1, -0.2, k ? G : R, { rot: [0.5, 0, k * 0.15] })); p.h = group(n, 0, 0.45, 0.05); ball(p.h, 0.13, 0, 0, 0, R, { rough: 0.9 }); cyl(p.h, 0.04, 0.003, 0.13, 0, -0.08, 0.15, G, { rot: [-1, 0, 0], seg: 8 }); [-1, 1].forEach((k) => ball(p.h, 0.024, k * 0.075, 0.03, 0.095, INK, gloss)); [0, 1, 2].forEach((i) => cap(p.h, 0.018, 0.13, 0, 0.13, -0.03 - i * 0.045, G, { rot: [-0.4 - i * 0.35, 0, 0] })); p.w = [-1, 1].map((k) => { const w = group(n, k * 0.13, 0.3, -0.02); [0, 1, 2, 3].forEach((i) => cap(w, 0.045, 0.24 - i * 0.02, k * 0.045, -0.13, -0.09 + i * 0.05, i % 2 ? G : R, { rough: 0.9 })); return w; }); }, tick(p, t, k) { p.w.forEach((w, i) => { w.rotation.z = (i ? 1 : -1) * k * (1.5 + sin(t * 6) * 0.45); }); p.h.rotation.y = sin(t * 0.7) * 0.6; } },

  /* ===== WALLS ===== */
  { id: 'm_mirror', name: 'Haunted mirror', cat: 'walls', kind: 'wall', size: [1.25, 1.9, 0.25], count: 2, act: ['Look closer', 'Look away'], build(g, p) { box(g, 1.2, 1.85, 0.1, 0, 0.02, -0.07, GILT, { ...brass, r: 0.05 }); box(g, 0.98, 1.6, 0.03, 0, 0.14, -0.025, '#a9c9cf', { metal: 0.45, rough: 0.15, r: 0.01 }); ball(g, 0.1, 0, 1.82, 0, GILT, { ...brass, s: [2, 0.6, 0.8] }); [[0.2, 1.25, 0.5, 0.5], [0.32, 1.05, 0.35, -0.7], [0.12, 1.42, 0.25, 1.4]].forEach(([x, y, l, r]) => box(g, 0.01, l, 0.008, x, y - l / 2, -0.006, '#f4fbfc', { r: 0.002, rot: [0, 0, r] })); p.n = group(g, 0, 0.85, -0.01); p.n.scale.set(0.8, 0.8, 0.08); face(p.n, 0, 0, 0, { hair: '#4c4a58', style: 'fringe', glasses: '#3b3a48', stern: true }); ghostly(p.n); }, tick(p, t, k) { p.n.visible = k > 0.03; p.n.scale.set(0.8 * k + 0.001, 0.8 * k + 0.001, 0.08); p.n.position.x = sin(t * 0.9) * 0.06; } },
  { id: 'm_window', name: 'Tall leaded window', cat: 'walls', kind: 'wall', size: [1.5, 3, 0.35], count: 2, on: true, light: { y: 1.4, z: 0.8, color: '#bfe0e6', power: 3 }, build(g) { const P = '#a9cdd0', o = { glow: 0.3 }; box(g, 1.2, 2.15, 0.03, 0, 0.14, -0.15, P, { ...o, r: 0.01 }); cyl(g, 0.6, 0.6, 0.03, 0, 2.27, -0.15, P, { ...o, rot: [PI / 2, 0, 0] }); [['#7fb7b0', -0.3, 0.6], ['#c5dcae', 0.3, 1.1], ['#7fb7b0', 0.3, 1.9], ['#c5dcae', -0.3, 1.5]].forEach(([c, x, y]) => box(g, 0.36, 0.36, 0.02, x, y, -0.135, c, { ...o, r: 0.005, rot: [0, 0, PI / 4] })); [-1, 1].forEach((k) => box(g, 0.15, 2.25, 0.28, k * 0.67, 0.1, -0.03, STONE, { r: 0.03 })); tor(g, 0.67, 0.08, 0, 2.27, -0.03, STONE, { arc: PI }); box(g, 1.5, 0.14, 0.35, 0, 0, 0, STONE2, { r: 0.03 }); box(g, 0.05, 2.7, 0.05, 0, 0.14, -0.1, IRON, { r: 0.015 }); [0.8, 1.55, 2.27].forEach((y) => box(g, 1.2, 0.05, 0.05, 0, y, -0.1, IRON, { r: 0.015 })); } },
  { id: 'm_pipes', name: 'Leaky pipes', cat: 'walls', kind: 'wall', size: [2, 3, 0.5], build(g, p) { const P = '#8a9c8f', o = { metal: 0.45, rough: 0.45 }; [[-0.75, 0.13, 2.95], [0.15, 0.1, 1.9]].forEach(([x, r, h]) => { cyl(g, r, r, h, x, 0.02, 0, P, o); [0.4, h - 0.35].forEach((y) => cyl(g, r + 0.05, r + 0.05, 0.12, x, y, 0, '#728478', o)); }); cap(g, 0.1, 1.5, 0.1, 1.92, 0, P, { ...o, rot: [0, 0, PI / 2] }); cyl(g, 0.1, 0.1, 1.2, 0.85, 0.75, 0, P, o); cyl(g, 0.15, 0.15, 0.1, 0.85, 0.72, 0, '#728478', o); p.v = group(g, -0.3, 1.92, 0.14); tor(p.v, 0.17, 0.035, 0, 0, 0.06, C.red); [0, 1].forEach((i) => box(p.v, 0.3, 0.035, 0.03, 0, -0.017, 0.06, C.red, { rot: [0, 0, i * PI / 2] })); p.d = [0, 1, 2].map(() => ball(g, 0.035, 0.85, 0.6, 0, WATER, { rough: 0.05, s: [1, 1.4, 1] })); }, tick(p, t) { p.d.forEach((d, i) => { const f = (t * 0.6 + i / 3) % 1; d.position.y = 0.68 - f * f * 0.62; }); p.v.rotation.z = Math.max(0, sin(t * 0.5)) * 0.4; } },
  { id: 'm_sconce', name: 'Candle sconce', cat: 'walls', kind: 'wall', size: [0.75, 1.1, 0.6], count: 3, on: true, act: ['Light', 'Snuff'], light: { y: 0.9, z: 0.4, color: '#ffc872', power: 6 }, build(g, p) { cyl(g, 0.16, 0.16, 0.05, 0, 0, 0, C.brass, { ...brass, rot: [PI / 2, 0, 0] }).position.set(0, 0.35, -0.26); p.f = [-0.22, 0, 0.22].map((x, i) => { const y = i === 1 ? 0.42 : 0.3; cap(g, 0.022, 0.24, x / 2, y - 0.03, -0.08, C.brass, { ...brass, rot: [1.2, 0, -x * 2] }); cyl(g, 0.09, 0.05, 0.05, x, y, 0.05, C.brass, brass); cyl(g, 0.045, 0.05, 0.3, x, y + 0.04, 0.05, C.cream); return flame(g, x, y + 0.42, 0.05, 0.036); }); }, tick(p, t, k) { p.f.forEach((f, i) => { f.visible = k > 0.1; flicker(f, 0.036 * k, t, p.seed + i); }); } },
  { id: 'm_mermaid', name: 'Mermaid picture', cat: 'walls', kind: 'wall', size: [1.75, 1.5, 0.25], build(g, p) { box(g, 1.75, 1.5, 0.1, 0, 0, -0.07, GILT, { ...brass, r: 0.05 }); box(g, 1.5, 1.25, 0.03, 0, 0.125, -0.02, '#6fb0b8', { r: 0.01 }); const cv = group(g, 0, 0, 0.0); cv.scale.z = 0.12; ball(cv, 0.42, 0.05, 0.13, 0, '#7d8a80', { half: true, s: [1.4, 0.8, 1] }); const n = group(cv, 0, 0.62, 0.5); n.scale.setScalar(0.5); ball(n, 0.24, 0, -0.02, 0, '#f3c9a2', { s: [0.9, 1.2, 1] }); p.h = face(n, 0, 0.62, 0.1, { hair: '#e8c25a', style: 'long' }); p.t = []; let q = group(n, 0, -0.22, 0); for (let i = 0; i < 6; i++) { ball(q, 0.25 - i * 0.03, 0.08, 0, 0, i % 2 ? '#3f9a86' : '#56b39a', gloss); p.t.push(q); q = group(q, 0.2, -0.04, 0); } [-1, 1].forEach((k) => ball(q, 0.16, 0.08, k * 0.1, 0, '#86d0b8', { s: [1.1, 0.6, 1], rot: [0, 0, k * 0.7] })); p.b = [0, 1, 2, 3].map(() => ball(cv, 0.03, 0, 0, 1, '#eafafc', gloss)); }, tick(p, t) { p.t.forEach((q, i) => { q.rotation.z = (i ? 0.12 : -0.35) + sin(t * 1.6 - i * 0.6) * 0.1; }); p.h.rotation.z = sin(t * 0.8) * 0.12; p.b.forEach((b, i) => { const f = (t * 0.2 + i / 4) % 1; b.position.set(-0.5 + sin(t + i) * 0.04 + (i % 2) * 0.1, 0.2 + f * 1.05, 1); }); } },
  { id: 'm_shelf', name: 'Tiled shelf', cat: 'walls', kind: 'wall', size: [2.5, 0.4, 0.75], count: 2, surfaces: [[0, 0, 2.5, 0.75, 0.4]], build(g) { box(g, 2.5, 0.11, 0.75, 0, 0.29, 0, PORC, { r: 0.03, ...gloss }); [-0.9, 0.9].forEach((x) => { box(g, 0.08, 0.3, 0.06, x, 0, -0.34, C.brass, { ...brass, r: 0.02 }); box(g, 0.06, 0.05, 0.5, x, 0.18, -0.12, C.brass, { ...brass, r: 0.02, rot: [-0.35, 0, 0] }); }); } },
  { id: 'm_rail', name: 'House towels', cat: 'walls', kind: 'wall', size: [1.5, 1.1, 0.3], build(g) { cap(g, 0.03, 1.4, 0, 1.0, 0.02, C.brass, { ...brass, rot: [0, 0, PI / 2] }); [-0.66, 0.66].forEach((x) => box(g, 0.06, 0.06, 0.2, x, 0.97, -0.06, C.brass, { ...brass, r: 0.02 })); [['gryffindor', -0.32], ['ravenclaw', 0.32]].forEach(([h, x]) => { box(g, 0.5, 0.9, 0.09, x, 0.13, 0.02, HOUSES[h][0], { r: 0.035, rough: 1 }); [0.24, 0.36].forEach((y) => box(g, 0.505, 0.05, 0.1, x, y, 0.02, HOUSES[h][1], { r: 0.015, rough: 1 })); }); } },
];

const example = [
  ['m_puddle', 3.5, 0.2, 0], ['m_puddle', -1.9, 3.7, 0],
  ['m_mystall', -4.2, -4.125, 0], ['m_stall', -2.7, -4.125, 0], ['m_stall', -1.2, -4.125, 0], ['m_stall', 0.3, -4.125, 0],
  ['m_radiator', 1.8, -4.7, 0], ['m_basilisk', 3.75, -3.75, 0],
  ['m_tub', -4.25, -0.6, 1], ['m_mop', -4.45, -2.65, 0], ['m_stool', -4.45, 1.45, 0], [['m_rolls', 0, 0, 1]], ['m_stool', -4.45, 2.8, 0], [['m_fawkes', 0, 0, 1]],
  ['m_sinks', 0.7, 0, 0], ['m_myrtle', -2.2, -1.9, 0],
  ['m_cauldron', -3, 4.3, 0], ['m_diary', 0.4, 4.25, 0], ['m_sign', 4.3, -1.6, 0], ['m_stool', 4.3, 0.6, 0], [['m_cakes', 0, 0, 0]],
  ['m_harry', -2.4, 1, 0], ['m_ron', -2.3, 2.5, 0], ['m_hermione', -0.8, 2.7, 0], ['m_cat', 0.7, 2.9, 0], ['m_ginny', 2.1, 3.3, 0], ['m_lockhart', 4.1, 1.95, 0],
  ['m_writing', -2.05, 4.3, 0, 'wall'], ['m_window', 0.6, 3.3, 0, 'wall'], ['m_window', 3.75, 3.2, 0, 'wall'], ['m_mirror', 2, 2, 0, 'wall'],
  ['m_sconce', 2.2, 4.5, 0, 'wall'], ['m_sconce', 1.45, 3.9, 1, 'wall'],
  ['m_pipes', -3.9, 3.35, 1, 'wall'], ['m_mermaid', -1.6, 3, 1, 'wall'], ['m_mirror', 0.2, 2.2, 1, 'wall'], ['m_spiders', 0.2, 4.6, 1, 'wall'],
  ['m_shelf', 2.4, 2.3, 1, 'wall'], [['m_jars', 0.6, 0, 0], ['m_potent', -0.5, 0, 0]],
  ['m_shelf', 3.6, 3.9, 1, 'wall'], [['m_glasses', 0, 0, 0]],
  ['m_rail', 4.2, 1.1, 1, 'wall'],
];

export default {
  id: 'myrtle', name: "Myrtle's bathroom", height: 6.5, day: '#aeccc8', night: '#152a30',
  done: 'All in place. Myrtle is almost pleased. Almost.',
  cats: [['chamber', 'The Chamber'], ['bath', 'Bathroom'], ['potion', 'Polyjuice'], ['people', 'People'], ['walls', 'On the wall']],
  catalog, example,
};

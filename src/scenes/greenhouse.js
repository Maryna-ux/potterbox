// Greenhouse Three: second-year Herbology, repotting the mandrakes.
import { box, cyl, ball, tor, cap, lathe, group, label, run, flame, flicker, C, metal, brass, ring } from '../kit.js';
import { person, LOOKS, kid, adult } from '../people.js';

const { PI, sin, cos, abs } = Math;
const TERRA = '#c4693f', SOIL = '#4e3626', LEAF = '#5f9a4c', LEAF2 = '#7db35c', ROOT = '#c49a68', ROOTD = '#9c7446';

const pot = (g, r, h, x = 0, z = 0, c = TERRA, y = 0) => {
  cyl(g, r * 0.93, r * 0.68, h * 0.85, x, y, z, c, { rough: 0.95 }); cyl(g, r, r * 0.97, h * 0.22, x, y + h * 0.78, z, c, { rough: 0.95 });
  cyl(g, r * 0.86, r * 0.86, 0.02, x, y + h * 0.985, z, SOIL, { rough: 1 });
};
const leaf = (g, len, w, x, y, z, yaw, lean, c) => { const n = group(g, x, y, z); n.rotation.set(0, yaw, 0); const m = group(n); m.rotation.z = -lean; ball(m, 1, 0, len / 2, 0, c, { s: [w * 0.25, len / 2, w / 2], rough: 0.85 }); return m; };

/** A mandrake: leafy on top, a furious baby made of root underneath. Origin is where leaves meet soil. */
function mandrake(g, p, asleep) {
  const top = p.m = group(g), m = p.root = group(top); // the root squashes to fit its pot
  ball(m, 0.17, 0, -0.2, 0, ROOT, { s: [1, 1.05, 0.95], rough: 1 }); ball(m, 0.15, 0, -0.42, 0, ROOT, { s: [1, 1.15, 0.9], rough: 1 });
  [-1, 1].forEach((k) => {
    ball(m, 0.028, k * 0.065, -0.17, 0.15, asleep ? ROOTD : '#2b2430', { s: asleep ? [1.4, 0.35, 0.6] : [1, 1.1, 0.7] });
    box(m, 0.09, 0.022, 0.03, k * 0.068, -0.125, 0.15, ROOTD, { r: 0.01, rot: [0, 0, k * 0.4] });
    cap(m, 0.035, 0.14, k * 0.07, -0.61, 0, ROOT, { rot: [0, 0, k * 0.2], rough: 1 });
  });
  p.arms = [-1, 1].map((k) => { const a = group(m, k * 0.12, -0.36, 0.02); cap(a, 0.035, 0.16, k * 0.09, 0.02, 0, ROOT, { rot: [0, 0, -k * 1.2], rough: 1 }); ball(a, 0.045, k * 0.19, 0.05, 0, ROOT); return a; });
  p.mouth = ball(m, 0.05, 0, -0.26, 0.145, '#5e2a26', { s: [1, 0.3, 0.6] });
  p.lv = []; ring(6, (a, i) => p.lv.push(leaf(top, 0.34 + (i % 2) * 0.1, 0.16, 0, -0.05, 0, a, 0.75, i % 2 ? LEAF : LEAF2))); leaf(top, 0.42, 0.14, 0, -0.05, 0, 0, 0.1, LEAF2);
}
const vine = (g, n, f, c) => { for (let i = 0; i < n; i++) { const [x, y, z, r] = f(i / (n - 1), i); ball(g, r, x, y, z, c, { rough: 0.8 }); } };
const flower = (g, x, y, z, r, c, mid = C.yolk) => { ring(5, (a) => ball(g, r * 0.55, x + cos(a) * r * 0.6, y, z + sin(a) * r * 0.6, c, { s: [1, 0.4, 1] })); ball(g, r * 0.38, x, y + r * 0.12, z, mid); };

const catalog = [
  /* ===== PLANTS ===== */
  {
    id: 'g_mandrake', name: 'Mandrake', cat: 'plants', kind: 'small', size: [0.8, 0.95, 0.8], count: 5, act: ['Pull up!', 'Replant'], shriek: true,
    build(g, p) { pot(g, 0.3, 0.5); mandrake(group(g, 0, 0.5, 0), p); },
    tick(p, t, k) {
      p.m.position.y = k * 0.72; p.root.scale.y = 0.68 + 0.32 * k; p.m.rotation.z = k * sin(t * 17 + p.seed) * 0.13; p.m.rotation.y = k * sin(t * 6) * 0.35;
      p.arms.forEach((a, i) => { a.rotation.z = k * sin(t * 20 + i * 2) * 0.8; }); p.mouth.scale.y = 0.05 * (0.3 + k * (1.1 + 0.4 * sin(t * 26)));
      p.lv.forEach((l, i) => { l.rotation.z = -0.75 + sin(t * 1.5 + i + p.seed) * 0.05; });
    },
  },
  {
    id: 'g_asleep', name: 'Tucked-in mandrake', cat: 'plants', kind: 'small', size: [0.95, 1.2, 0.95],
    build(g, p) { pot(g, 0.42, 0.55, 0, 0, '#8d6a9f'); mandrake(group(g, 0, 0.86, 0), p, true); tor(g, 0.17, 0.075, 0, 0.56, 0, C.red, { rot: [PI / 2, 0, 0], rough: 1 }); box(g, 0.13, 0.26, 0.05, 0.12, 0.36, 0.41, C.red, { r: 0.02, rough: 1 }); },
    tick(p, t) { p.m.rotation.z = sin(t * 0.9) * 0.05; p.m.position.y = sin(t * 1.8) * 0.012; },
  },
  {
    id: 'g_tentacula', name: 'Venomous Tentacula', cat: 'plants', kind: 'floor', size: [2.25, 3, 2.25], act: ['Provoke', 'Calm down'],
    build(g, p) {
      pot(g, 0.55, 0.7, 0, 0, '#7f8a86'); ball(g, 0.36, 0, 0.95, 0, '#7c3f58', { s: [1, 1.2, 1], rough: 0.7 }); p.arms = [];
      ring(7, (a, i) => { const segs = []; let n = group(g, cos(a) * 0.2, 1.05, sin(a) * 0.2); n.rotation.y = -a; for (let j = 0; j < 7; j++) { const r = 0.105 - j * 0.011; cap(n, r, 0.2, 0, 0.13, 0, j % 2 ? '#5f8f4a' : '#4d7c40'); if (j % 2) cyl(n, 0, 0.025, 0.09, r, 0.12, 0, C.red, { seg: 6, rot: [0, 0, -1.4] }); segs.push(n); n = group(n, 0, 0.27, 0); } ball(n, 0.075, 0, 0.02, 0, C.redD, { s: [1, 1.4, 1] }); p.arms.push([segs, i]); });
      const h = group(g, 0, 1.35, 0); p.h = h; ball(h, 0.3, 0, 0.18, 0, '#a5405a', { s: [1, 0.9, 1] }); [-1, 1].forEach((k) => ball(h, 0.03, k * 0.1, 0.27, 0.26, C.yolk)); for (let i = 0; i < 5; i++) cyl(h, 0.03, 0, 0.1, -0.14 + i * 0.07, 0.06, 0.27 - abs(i - 2) * 0.02, C.white, { seg: 6 });
    },
    tick(p, t, k) { const c = run(p, t, 1 + k * 4); p.arms.forEach(([s, i]) => s.forEach((n, j) => { n.rotation.z = (j ? -0.07 : -0.2) + sin(c * 1.1 + i * 1.7 + j * 0.55) * (0.1 + k * 0.1) + (j > 3 ? 0.2 : 0); })); p.h.rotation.x = k * sin(c * 3) * 0.12; },
  },
  {
    id: 'g_snare', name: "Devil's Snare", cat: 'plants', kind: 'floor', size: [2, 1.25, 2], act: ['Cast Lumos', 'Nox'], light: { y: 1.6, z: 0, color: '#eaf6ff', power: 7 },
    build(g, p) { p.n = group(g); ball(p.n, 0.45, 0, 0.16, 0, '#2f4a35', { s: [1.2, 0.5, 1.2] }); ring(9, (a, i) => vine(p.n, 16, (u) => { const r = u * 0.84, q = a + sin(u * 5 + i) * 0.45; return [cos(q) * r, 0.1 + sin(u * PI) * (0.45 + (i % 3) * 0.22), sin(q) * r, 0.095 - u * 0.045]; }, i % 2 ? '#3f6246' : '#34523c')); p.l = ball(g, 0.07, 0, 1.1, 0, '#eef9ff', { own: true, glow: 1.5, shadow: false }); },
    tick(p, t, k) { p.n.scale.set(1 - k * 0.42, 1 - k * 0.45 + sin(t * 1.3) * 0.03, 1 - k * 0.42); p.n.rotation.y = sin(t * 0.5) * 0.06; p.l.visible = k > 0.05; p.l.scale.setScalar(0.07 * k + 0.001); },
  },
  {
    id: 'g_umbrella', name: 'Umbrella flowers', cat: 'plants', kind: 'floor', size: [2, 3.25, 2],
    build(g, p) {
      pot(g, 0.5, 0.6); p.f = [[0, 0, 2.5, 0.78, '#8c6bb8'], [-0.45, 0.35, 1.75, 0.5, '#d987a5'], [0.42, 0.42, 1.4, 0.45, '#8c6bb8']].map(([x, z, h, r, c]) => {
        const n = group(g, x * 0.3, 0.55, z * 0.3); n.rotation.set(z * 0.35, 0, -x * 0.35); cyl(n, 0.035, 0.05, h, 0, 0, 0, LEAF); lathe(n, [[0.02, 0.5], [0.45, 0.36], [0.82, 0.12], [1, -0.08], [0.93, -0.05]].map(([a, b]) => [a * r, b * r]), 0, h - 0.12, 0, c); ring(8, (a) => ball(n, r * 0.1, cos(a) * r, h - 0.12 - r * 0.07, sin(a) * r, C.yolk)); return n;
      });
      ring(5, (a, i) => leaf(g, 0.6, 0.3, 0, 0.55, 0, a, 0.95, i % 2 ? LEAF : LEAF2));
    },
    tick(p, t) { p.f.forEach((n, i) => { n.rotation.y = sin(t * 0.7 + i) * 0.12; }); },
  },
  { id: 'g_palm', name: 'Potted fern', cat: 'plants', kind: 'floor', size: [1.5, 2, 1.5], count: 2, build(g) { pot(g, 0.42, 0.65, 0, 0, '#c98a5a'); ring(14, (a, i) => vine(g, 9, (u) => [cos(a) * u * 0.66, 0.65 + (0.95 + (i % 3) * 0.2) * sin(u * 2.1), sin(a) * u * 0.66, 0.085 - u * 0.045], i % 2 ? LEAF : LEAF2)); } },
  { id: 'g_puff', name: 'Puffapods', cat: 'plants', kind: 'small', size: [0.8, 0.65, 0.65], build(g) { pot(g, 0.27, 0.3); [[-0.17, 0.42, 0.05], [0.15, 0.4, 0.1], [0, 0.5, -0.1], [0.02, 0.36, 0.2]].forEach(([x, y, z], i) => { ball(g, 0.13, x, y, z, i % 2 ? '#e88fb0' : '#f2abc4', { s: [1, 0.85, 1], rough: 0.4 }); ball(g, 0.03, x, y + 0.1, z, LEAF); }); [-1, 1].forEach((k) => flower(g, k * 0.29, 0.03, 0.18, 0.07, '#f6c2d6')); } },
  { id: 'g_bubo', name: 'Bubotuber', cat: 'plants', kind: 'small', size: [0.7, 0.8, 0.6], build(g) { pot(g, 0.27, 0.28, 0, 0, '#8a7f73'); [[-0.1, 0.42, 0.13], [0.1, 0.34, 0.12], [0, 0.26, 0.11]].forEach(([x, h, r], n) => { cap(g, r, h * 0.7, x, 0.26 + h / 2, n === 2 ? 0.13 : 0, '#3d4a36', { rot: [0, 0, -x * 1.2] }); for (let i = 0; i < 6; i++) ball(g, 0.032, x + cos(i * 2.4) * r * 0.9, 0.3 + i * h * 0.13, (n === 2 ? 0.13 : 0) + abs(sin(i * 2.4)) * r * 0.9, '#c7cf5b', { rough: 0.25 }); }); } },
  {
    id: 'g_mimbulus', name: 'Mimbulus mimbletonia', cat: 'plants', kind: 'small', size: [0.65, 0.75, 0.65], act: ['Poke', 'Leave alone'],
    build(g, p) { pot(g, 0.25, 0.28, 0, 0, '#5b7fa3'); p.n = group(g, 0, 0.28, 0); ball(p.n, 0.21, 0, 0.17, 0, '#7d8a78', { s: [1, 1.05, 1] }); for (let i = 0; i < 18; i++) { const v = 1 - (i / 18) * 1.4, r = Math.sqrt(1 - v * v) * 0.2, a = i * 2.4; ball(p.n, 0.045, cos(a) * r, 0.17 + v * 0.21, sin(a) * r, i % 3 ? '#96a48c' : '#a98aa8'); } },
    tick(p, t, k) { const s = 1 + sin(t * (2 + k * 14)) * (0.02 + k * 0.05); p.n.scale.set(s, 2 - s, s); },
  },
  {
    id: 'g_toad', name: 'Leaping toadstools', cat: 'plants', kind: 'small', size: [0.85, 0.5, 0.6], act: ['Leap', 'Settle'],
    build(g, p) { box(g, 0.8, 0.1, 0.55, 0, 0, 0, SOIL, { r: 0.05, rough: 1 }); p.f = [[-0.24, 0.05, 1], [0.05, -0.08, 1.25], [0.27, 0.1, 0.85]].map(([x, z, s]) => { const n = group(g, x, 0.09, z); n.scale.setScalar(s); cyl(n, 0.045, 0.06, 0.15, 0, 0, 0, C.cream); ball(n, 0.12, 0, 0.16, 0, C.red, { s: [1, 0.65, 1] }); ring(5, (a) => ball(n, 0.02, cos(a) * 0.075, 0.215, sin(a) * 0.075, C.white)); return n; }); },
    tick(p, t, k) { p.f.forEach((n, i) => { n.position.y = 0.09 + k * abs(sin(t * 5 + i * 1.3)) * 0.3; }); },
  },

  /* ===== POTTING BENCH ===== */
  {
    id: 'g_bench', name: 'Potting bench', cat: 'potting', kind: 'floor', size: [4, 1.5, 1.5], count: 2, surfaces: [[0, 0, 4, 1.5, 1.5]],
    build(g) { [-1, 0, 1].forEach((k, i) => box(g, 4, 0.12, 0.48, 0, 1.38, k * 0.505, ['#a8825a', '#b58e64', '#9f7a53'][i], { r: 0.03, rough: 0.95 })); [-1, 1].forEach((a) => [-1, 1].forEach((b) => box(g, 0.17, 1.38, 0.17, a * 1.75, 0, b * 0.58, '#7d5c3b', { r: 0.03 }))); box(g, 3.5, 0.08, 1.15, 0, 0.38, 0, '#8d6a46', { r: 0.02 }); pot(g, 0.27, 0.42, -1.2, 0.1, TERRA, 0.46); pot(g, 0.22, 0.36, -0.65, 0, '#a9583a', 0.46); box(g, 0.75, 0.42, 0.65, 0.75, 0.46, 0, '#c9ab7e', { r: 0.12, rough: 1 }); },
  },
  { id: 'g_stand', name: 'Plant stand', cat: 'potting', kind: 'floor', hugsWall: true, size: [2.25, 2.25, 2], surfaces: [[0, 0.665, 2.25, 0.67, 0.75, 1.4], [0, 0, 2.25, 0.67, 1.5, 1.4], [0, -0.665, 2.25, 0.67, 2.25]], build(g) { [[0.665, 0.75], [0, 1.5], [-0.665, 2.25]].forEach(([z, y]) => { box(g, 2.25, 0.09, 0.66, 0, y - 0.09, z, '#dfe6d3', { r: 0.02 }); [-1, 1].forEach((k) => box(g, 0.07, y - 0.08, 0.07, k * 1.02, 0, z, '#8ba08a', { r: 0.02 })); }); [-1, 1].forEach((k) => box(g, 0.06, 0.06, 1.85, k * 1.02, 0.25, 0, '#8ba08a', { r: 0.02 })); } },
  { id: 'g_pots', name: 'Stack of pots', cat: 'potting', kind: 'small', size: [1.15, 0.95, 0.65], count: 2, build(g) { [0, 1, 2, 3].forEach((i) => pot(g, 0.27, 0.42, -0.26, 0, i % 2 ? '#b75f39' : TERRA, i * 0.13)); pot(g, 0.24, 0.36, 0.28, 0.02, '#a9583a'); pot(g, 0.21, 0.32, 0.28, 0.02, TERRA, 0.2); } },
  { id: 'g_seed', name: 'Seedling tray', cat: 'potting', kind: 'small', size: [1.25, 0.4, 0.65], count: 2, build(g) { box(g, 1.2, 0.14, 0.6, 0, 0, 0, '#8d6a46', { r: 0.03 }); box(g, 1.1, 0.03, 0.5, 0, 0.125, 0, SOIL, { r: 0.01, rough: 1 }); for (let i = 0; i < 12; i++) { const x = -0.44 + (i % 6) * 0.176, z = i < 6 ? -0.13 : 0.13; [-1, 1].forEach((k) => leaf(g, 0.17, 0.08, x, 0.14, z, k > 0 ? 0.4 : PI + 0.4, 0.5, i % 3 ? LEAF2 : LEAF)); } } },
  {
    id: 'g_can', name: 'Watering can', cat: 'potting', kind: 'small', size: [1, 0.85, 0.55], act: ['Pour', 'Stop'],
    build(g0, p) { const g = group(g0, -0.15, 0, 0), n = group(g); p.n = n; cyl(n, 0.22, 0.24, 0.42, -0.1, 0, 0, '#7fa7a3', { ...metal, rough: 0.5 }); cyl(n, 0.035, 0.05, 0.5, 0.26, 0.12, 0, '#7fa7a3', { ...metal, rot: [0, 0, -0.75] }); cyl(n, 0.09, 0.035, 0.08, 0.42, 0.49, 0, C.brass, { ...brass, rot: [0, 0, -0.75] }); tor(n, 0.2, 0.025, -0.1, 0.45, 0, '#7fa7a3', { arc: PI, ...metal }); p.d = Array.from({ length: 9 }, (_, i) => ball(g, 0.022, 0.5, 0.3, 0, '#a9dcf0', { rough: 0.1 })); },
    tick(p, t, k) { p.n.rotation.z = -k * 0.5; p.n.position.y = k * 0.28; p.d.forEach((d, i) => { const f = (t * 1.6 + i / 9) % 1; d.visible = k > 0.5; d.position.set(0.5 + f * 0.14, 0.42 * (1 - f * f), ((i % 3) - 1) * 0.05); }); },
  },
  { id: 'g_muffs', name: 'Box of earmuffs', cat: 'potting', kind: 'small', size: [1.1, 0.65, 0.75], build(g) { box(g, 1.05, 0.06, 0.7, 0, 0, 0, '#a8825a', { r: 0.02 }); [-1, 1].forEach((k) => { box(g, 1.05, 0.36, 0.05, 0, 0, k * 0.33, '#b58e64', { r: 0.02 }); box(g, 0.05, 0.36, 0.7, k * 0.5, 0, 0, '#a8825a', { r: 0.02 }); }); [['#f2abc4', -0.3, 0], [C.brass, 0.02, 0.6], ['#8c6bb8', 0.32, 0.2]].forEach(([c, x, r]) => { const n = group(g, x, 0.35, 0); n.rotation.y = r; tor(n, 0.17, 0.018, 0, 0, 0, C.dark, { arc: PI }); [-1, 1].forEach((k) => ball(n, 0.12, k * 0.17, -0.02, 0, c, { s: [0.7, 1, 1], rough: 1 })); }); } },
  { id: 'g_tools', name: 'Trowels & twine', cat: 'potting', kind: 'small', size: [0.95, 0.2, 0.65], build(g) { [[-0.2, C.red], [0.02, C.green]].forEach(([x, c], i) => { cap(g, 0.035, 0.18, x, 0.05, 0.18, c, { rot: [PI / 2, 0, 0] }); cyl(g, 0.012, 0.012, 0.14, x, -0.02, 0, C.steel, { ...metal, rot: [PI / 2, 0, 0] }); if (i) [-1, 0, 1].forEach((k) => box(g, 0.018, 0.02, 0.17, x + k * 0.04, 0.04, -0.15, C.steel, { ...metal, r: 0.006 })); else ball(g, 0.09, x, 0.05, -0.14, C.steel, { ...metal, s: [0.75, 0.3, 1.2] }); }); cyl(g, 0.1, 0.1, 0.15, 0.32, 0, 0, '#d9b98a', { rough: 1 }); [0.03, 0.075, 0.12].forEach((y) => tor(g, 0.1, 0.014, 0.32, y, 0, '#c4a06c', { rot: [PI / 2, 0, 0] })); } },
  { id: 'g_compost', name: 'Dragon dung compost', cat: 'potting', kind: 'floor', size: [1.5, 1.25, 1], build(g) { box(g, 0.85, 0.95, 0.6, -0.27, 0, -0.05, '#c9ab7e', { r: 0.16, rough: 1 }); ball(g, 0.3, -0.27, 0.95, -0.05, SOIL, { s: [1.05, 0.45, 0.7], rough: 1 }); box(g, 0.7, 0.4, 0.6, 0.35, 0, 0.15, '#bd9d70', { r: 0.14, rough: 1 }); label(g, 'DRAGON\nDUNG\nCOMPOST', 0.6, 0.5, -0.27, 0.48, 0.258, { ink: '#7c2f22' }); ball(g, 0.1, 0.15, 0.06, 0.42, SOIL, { s: [1.5, 0.6, 1] }); } },
  { id: 'g_barrow', name: 'Wheelbarrow', cat: 'potting', kind: 'floor', size: [1.25, 1.25, 2.5], build(g) { cyl(g, 0.25, 0.25, 0.1, 0, 0.2, 0.92, C.dark, { rot: [0, 0, PI / 2], s: [1, 1, 1] }).position.set(0, 0.27, 0.92); box(g, 1.0, 0.1, 1.3, 0, 0.42, 0.15, '#8d6a46', { r: 0.03 }); [-1, 1].forEach((k) => { box(g, 0.07, 0.42, 1.35, k * 0.52, 0.47, 0.15, '#a8825a', { r: 0.02, rot: [0, 0, -k * 0.14] }); box(g, 0.07, 0.07, 2.2, k * 0.42, 0.4, -0.1, '#7d5c3b', { r: 0.02, rot: [0.1, 0, 0] }); box(g, 0.07, 0.45, 0.07, k * 0.42, 0, -0.45, '#7d5c3b', { r: 0.02 }); }); [0.8, -0.5].forEach((z) => box(g, 1.02, 0.4, 0.07, 0, 0.47, z, '#a8825a', { r: 0.02 })); ball(g, 0.5, 0, 0.72, 0.15, SOIL, { s: [0.95, 0.45, 1.15], rough: 1 }); [[-0.2, 0.1], [0.2, 0.35], [0.05, -0.2]].forEach(([x, z], i) => { ring(5, (a) => leaf(g, 0.28, 0.12, x, 0.85, z, a + i, 0.7, i % 2 ? LEAF : LEAF2)); }); } },
  { id: 'g_barrel', name: 'Water barrel', cat: 'potting', kind: 'floor', size: [1, 1.25, 1], build(g) { lathe(g, [[0, 0], [0.38, 0], [0.47, 0.45], [0.47, 0.75], [0.4, 1.18], [0.35, 1.18]], 0, 0, 0, '#9b7146', { rough: 0.9 }); [0.25, 0.92].forEach((y) => tor(g, 0.445, 0.025, 0, y, 0, C.dark, { ...metal, rot: [PI / 2, 0, 0] })); cyl(g, 0.4, 0.4, 0.02, 0, 1.08, 0, '#7fb8cc', { rough: 0.05 }); [[0.1, 0.05], [-0.15, -0.12]].forEach(([x, z]) => ball(g, 0.1, x, 1.105, z, LEAF2, { s: [1, 0.12, 1] })); flower(g, 0.12, 1.13, 0.05, 0.08, '#f6c2d6'); } },
  { id: 'g_book', name: 'Herbology textbook', cat: 'potting', kind: 'small', size: [0.8, 0.4, 0.65], count: 2, build(g) { box(g, 0.68, 0.12, 0.5, 0, 0, 0, C.greenD, { r: 0.03 }); box(g, 0.64, 0.09, 0.47, 0.03, 0.015, 0.02, C.cream, { r: 0.01 }); box(g, 0.6, 0.11, 0.46, 0.02, 0.13, -0.02, '#6d4a2c', { r: 0.03, rot: [0, 0.2, 0] }); label(g, 'ONE THOUSAND\nMAGICAL HERBS\n& FUNGI', 0.46, 0.3, 0.02, 0.246, -0.02, { ink: '#f0d58c', rot: [-PI / 2, 0, 0.2] }); } },
  { id: 'g_gloves', name: 'Dragon-hide gloves', cat: 'potting', kind: 'small', size: [0.7, 0.2, 0.6], build(g) { [-1, 1].forEach((k) => { const n = group(g, k * 0.16, 0.06, 0); n.rotation.y = k * 0.2; box(n, 0.2, 0.1, 0.26, 0, -0.05, 0.06, '#5d7f56', { r: 0.045, rough: 0.6 }); box(n, 0.24, 0.12, 0.14, 0, -0.06, 0.2, '#4b6a46', { r: 0.04 }); for (let i = 0; i < 4; i++) cap(n, 0.026, 0.11, -0.075 + i * 0.05, 0, -0.13, '#5d7f56', { rot: [PI / 2, 0, 0] }); cap(n, 0.028, 0.07, -k * 0.12, 0, 0, '#5d7f56', { rot: [PI / 2, 0, k * 0.7] }); }); } },
  { id: 'g_lantern', name: 'Garden lantern', cat: 'potting', kind: 'small', size: [0.5, 0.9, 0.5], count: 2, on: true, act: ['Light', 'Put out'], light: { y: 0.4, z: 0, color: '#ffc266', power: 4 }, build(g, p) { cyl(g, 0.2, 0.22, 0.08, 0, 0, 0, '#4d6b5a', metal); cyl(g, 0.15, 0.15, 0.36, 0, 0.08, 0, '#e8f6e8', { opacity: 0.35, rough: 0.05 }); ring(4, (a) => cyl(g, 0.014, 0.014, 0.38, cos(a) * 0.17, 0.07, sin(a) * 0.17, '#4d6b5a', metal)); cyl(g, 0.05, 0.22, 0.14, 0, 0.44, 0, '#4d6b5a', metal); tor(g, 0.13, 0.014, 0, 0.68, 0, C.brass, brass); p.f = flame(g, 0, 0.24, 0, 0.055); }, tick(p, t, k) { p.f.visible = k > 0.1; flicker(p.f, 0.055 * k, t, p.seed); } },
  { id: 'g_mat', name: 'Straw mat', cat: 'potting', kind: 'rug', size: [3, 0.04, 1.75], build(g) { for (let i = 0; i < 10; i++) box(g, 3, 0.03, 0.168, 0, 0, -0.79 + i * 0.1755, i % 2 ? '#d9bd80' : '#c9a968', { r: 0.014, rough: 1 }); } },

  /* ===== PEOPLE ===== */
  { ...adult, id: 'g_sprout', name: 'Professor Sprout', size: [1.75, 3, 1.75], build(g, p) { person(g, p, { s: 1.22, wide: 1.3, robe: '#7b6a45', front: '#5e7f4d', apron: '#c9a872', hair: '#b9b1a6', style: 'curls', hat: '#6d5a3c', band: C.green, patch: true, gloves: '#5d7f56', muffs: '#f2abc4' }); } },
  { ...kid, id: 'g_harry', name: 'Harry', build(g, p) { person(g, p, { ...LOOKS.harry, muffs: '#7f6a55', gloves: '#5d7f56' }); } },
  { ...kid, id: 'g_ron', name: 'Ron', build(g, p) { person(g, p, { ...LOOKS.ron, muffs: '#c9a872', gloves: '#5d7f56' }); } },
  { ...kid, id: 'g_hermione', name: 'Hermione', build(g, p) { person(g, p, { ...LOOKS.hermione, muffs: '#a7805f', gloves: '#5d7f56' }); } },
  { ...kid, id: 'g_draco', name: 'Draco', build(g, p) { person(g, p, { ...LOOKS.draco, muffs: '#5c6b62', gloves: '#5d7f56' }); } },
  {
    ...kid, id: 'g_neville', name: 'Neville', size: [1.5, 2.15, 2.25], wave: false, act: ['Faint', 'Wake up'],
    build(g, p) { p.z = group(g, 0, 0, -0.35); person(p.z, p, { ...LOOKS.neville, muffs: '#d9b98a' }); },
    tick(p, t, k) { p.head.rotation.y = sin(t * 0.6) * 0.15 * (1 - k); p.body.scale.y = 1 + sin(t * 1.8) * 0.012; p.z.rotation.x = -k * PI * 0.46; p.z.position.set(0, k * 0.32, -0.35 + k * 1.25); p.armR.rotation.z = p.rest[1] + k * 0.9; p.armL.rotation.z = -p.rest[1] - k * 0.9; },
  },

  /* ===== WALLS ===== */
  { id: 'g_ivy', name: 'Climbing ivy', cat: 'walls', kind: 'wall', size: [2.5, 1.5, 0.35], count: 2, build(g) { vine(g, 20, (u) => [-1.15 + u * 2.3, 1.3 + sin(u * 9) * 0.08, -0.1, 0.045], '#6d5a3c'); for (let i = 0; i < 46; i++) { const u = (i * 0.618) % 1, d = ((i * 0.377) % 1) * (0.35 + 0.65 * abs(sin(u * 7 + 0.6))); ball(g, 0.1, -1.1 + u * 2.2, 1.32 - d * 1.15, -0.03 + (i % 3) * 0.05, [LEAF, LEAF2, C.green][i % 3], { s: [1, 1.1, 0.4], rough: 0.9 }); } } },
  { id: 'g_basket', name: 'Hanging basket', cat: 'walls', kind: 'wall', size: [1.1, 1.65, 1], count: 2, build(g, p) { box(g, 0.07, 0.35, 0.05, 0, 1.28, -0.47, C.dark, { r: 0.02 }); box(g, 0.05, 0.05, 0.55, 0, 1.55, -0.22, C.dark, { r: 0.02 }); p.n = group(g, 0, 1.55, 0.02); [-0.25, 0.25].forEach((x) => cyl(p.n, 0.01, 0.01, 0.8, x / 2, -0.78, 0, C.dark, { rot: [0, 0, x * 1.2] })); lathe(p.n, [[0, -1.15], [0.2, -1.1], [0.33, -0.92], [0.36, -0.75]], 0, 0, 0, '#a07a4d'); ring(12, (a, i) => { ball(p.n, 0.14, cos(a) * 0.3, -0.72, sin(a) * 0.28, i % 2 ? LEAF : LEAF2, { rough: 1 }); if (i % 2) { flower(p.n, cos(a) * 0.36, -0.62, sin(a) * 0.32, 0.09, i % 4 === 1 ? '#e2798f' : '#a98ad0'); } else ball(p.n, 0.08, cos(a) * 0.38, -0.98 - (i % 3) * 0.12, sin(a) * 0.34, LEAF2); }); ball(p.n, 0.2, 0, -0.62, 0, LEAF); }, tick(p, t) { p.n.rotation.z = sin(t * 0.8 + p.seed) * 0.03; } },
  { id: 'g_rail', name: 'Garden tools', cat: 'walls', kind: 'wall', size: [2, 1.9, 0.3], build(g) { box(g, 2, 0.14, 0.1, 0, 1.7, -0.1, '#8d6a46', { r: 0.03 }); [[-0.7, 'fork'], [-0.1, 'spade'], [0.55, 'rake']].forEach(([x, k]) => { cyl(g, 0.03, 0.03, 1.15, x, 0.6, 0, C.wood); tor(g, 0.07, 0.022, x, 1.74, 0, C.wood); if (k === 'spade') box(g, 0.3, 0.42, 0.03, x, 0.22, 0, C.steel, { ...metal, r: 0.014 }); else { box(g, k === 'rake' ? 0.55 : 0.3, 0.05, 0.05, x, 0.56, 0, C.steel, { ...metal, r: 0.02 }); for (let i = 0; i < (k === 'rake' ? 6 : 4); i++) box(g, 0.025, k === 'rake' ? 0.14 : 0.36, 0.025, x + (k === 'rake' ? -0.25 + i * 0.1 : -0.13 + i * 0.087), k === 'rake' ? 0.42 : 0.22, 0, C.steel, { ...metal, r: 0.01 }); } }); } },
  { id: 'g_shelf', name: 'Greenhouse shelf', cat: 'walls', kind: 'wall', size: [2.5, 0.4, 0.75], count: 2, surfaces: [[0, 0, 2.5, 0.75, 0.4]], build(g) { box(g, 2.5, 0.1, 0.75, 0, 0.3, 0, '#dfe6d3', { r: 0.03 }); [-0.9, 0.9].forEach((x) => tor(g, 0.27, 0.025, x, 0.3, -0.36, '#8ba08a', { arc: PI / 2, rot: [PI, PI / 2, 0] })); } },
  { id: 'g_chart', name: 'Mandrake chart', cat: 'walls', kind: 'wall', size: [1.5, 1.9, 0.2], build(g) { [0, 1.78].forEach((y) => cap(g, 0.045, 1.35, 0, y + 0.06, -0.03, C.wood, { rot: [0, 0, PI / 2] })); box(g, 1.3, 1.75, 0.03, 0, 0.06, -0.06, '#f0dfb6', { r: 0.01, rough: 1 }); label(g, 'MANDRAGORA', 1.1, 0.2, 0, 1.6, -0.035); const n = group(g, 0, 1.18, -0.03), p = {}; n.scale.set(1.15, 1.15, 0.2); mandrake(n, p); label(g, 'The cry is fatal\nto all who hear it', 1.1, 0.26, 0, 0.24, -0.035, { ink: '#8c2f24' }); } },
  { id: 'g_sign', name: 'Greenhouse sign', cat: 'walls', kind: 'wall', size: [1.75, 0.8, 0.2], build(g) { box(g, 1.7, 0.6, 0.1, 0, 0.04, -0.04, '#4d6b5a', { r: 0.04 }); label(g, 'GREENHOUSE\nTHREE', 1.5, 0.5, 0, 0.34, 0.015, { ink: '#f0e3b8' }); tor(g, 0.13, 0.014, 0, 0.64, -0.04, C.dark, { arc: PI }); } },
];

const example = [
  ['g_mat', -0.2, 3.5, 0],
  ['g_stand', -3.2, -4, 0], [
    ['g_seed', -0.45, 0.665, 0, 0], ['g_toad', 0.65, 0.665, 0, 0], ['g_mimbulus', -0.75, 0, 0, 1], ['g_puff', 0.02, 0, 0, 1],
    ['g_bubo', 0.77, 0, 0, 1], ['g_book', -0.6, -0.665, 0, 2], ['g_lantern', 0.5, -0.665, 0, 2]],
  ['g_bench', 0.5, -4.25, 0], [['g_asleep', -1.5, 0, 0], ['g_muffs', -0.47, 0, 0], ['g_can', 0.6, -0.4, 0], ['g_tools', 0.6, 0.35, 0], ['g_mandrake', 1.55, 0, 0]],
  ['g_bench', 0.3, 0.4, 0], [
    ['g_mandrake', -1.5, 0.33, 0], ['g_mandrake', -0.5, 0.33, 0], ['g_mandrake', 0.5, 0.33, 0], ['g_mandrake', 1.5, 0.33, 0],
    ['g_pots', -1.3, -0.42, 0], ['g_seed', 0, -0.42, 0], ['g_gloves', 1.1, -0.42, 0]],
  ['g_tentacula', 3.875, -3.875, 0], ['g_palm', 4.2, -1.9, 0], ['g_palm', -2.2, 4.2, 0],
  ['g_compost', -4.5, -2.2, 1], ['g_barrel', -4.5, -0.95, 0], ['g_snare', -4, 0.6, 0], ['g_umbrella', -4, 2.7, 0], ['g_barrow', 4.2, 3.4, 0],
  ['g_sprout', 0.3, -1.6, 0], ['g_harry', -1.4, 2, 0], ['g_hermione', 0, 2, 0], ['g_ron', 1.4, 2, 0], ['g_draco', 3.1, 0.4, 0], ['g_neville', 2.3, 3.8, 0],
  ['g_ivy', -3.2, 3.8, 0, 'wall'], ['g_basket', -1.3, 3, 0, 'wall'], ['g_chart', 0.2, 2.4, 0, 'wall'], ['g_sign', 0.2, 4.5, 0, 'wall'],
  ['g_shelf', 2.9, 3.1, 0, 'wall'], [['g_lantern', 0.6, 0, 0]],
  ['g_rail', -2.2, 1.9, 1, 'wall'], ['g_shelf', 0.4, 2.4, 1, 'wall'], [['g_pots', -0.65, 0, 0], ['g_book', 0.4, 0, 0]],
  ['g_ivy', 0.5, 3.9, 1, 'wall'], ['g_basket', 2.7, 3.6, 1, 'wall'],
];

export default {
  id: 'greenhouse', name: 'Mandrake lesson', height: 5.5, day: '#c5dcb8', night: '#1c3330',
  done: 'Class is ready. Earmuffs on!', cats: [['plants', 'Plants'], ['potting', 'Potting bench'], ['people', 'Class'], ['walls', 'On the wall']],
  catalog, example,
};

// The name board of each room: it grows out of the top of the right-hand wall, in the room's own materials. Optional.
// The room sign clicks onto it. Without the sign it shows an emblem, so an empty board looks finished too.
import * as THREE from 'three';
import { box, ball, cyl, sheet, tor, cap, label, group, mat, ring } from './kit.js';
import { crest } from './people.js';

const { PI, sin, cos, abs } = Math, GOLD = '#d2a044', gilt = { metal: 0.5, rough: 0.35 };
const pick = (list, i) => list[(Math.imul(i + 7, 2654435761) >>> 9) % list.length];
const cache = new Map();
/** A flat board cut from a list of points or a ready shape; z is its front face. */
function board(g, key, make, depth, z, colour, o = {}) {
  if (!cache.has(key)) cache.set(key, new THREE.ExtrudeGeometry(make(), { depth: depth - 0.04, bevelThickness: 0.02, bevelSize: 0.02, bevelSegments: 2, curveSegments: 24 }));
  const m = new THREE.Mesh(cache.get(key), mat(colour, { rough: 0.85, ...o }));
  m.position.z = z - depth + 0.02; m.castShadow = m.receiveShadow = true; g.add(m); return m;
}
const poly = (pts) => new THREE.Shape(pts.map(([x, y]) => new THREE.Vector2(x, y)));

/** A garden arch: a wide hump between two round shoulders. `d` makes it smaller all round. */
const hump = (d = 0) => {
  const w = 3.25 - d, a = 1.62 - d * 0.75, r = 0.72, k = 0.4, s = new THREE.Shape();
  s.moveTo(-w, -0.1 + d); s.lineTo(-w, a - r); s.bezierCurveTo(-w, a - r + k, -w + r - k, a, -w + r, a);
  s.bezierCurveTo(-1.75, 2.85 - d, 1.75, 2.85 - d, w - r, a); s.bezierCurveTo(w - r + k, a, w, a - r + k, w, a - r); s.lineTo(w, -0.1 + d); return s;
};
/** A round-headed board: straight sides up to `a`, then one curve that peaks at `top`. */
const arch = (w, a, top, d = 0) => { const s = new THREE.Shape(), x = w - d, y = a - d * 0.6, t = (top - d - y * 0.25) / 0.75; s.moveTo(-x, -0.1 + d); s.lineTo(-x, y); s.bezierCurveTo(-x * 0.6, t, x * 0.6, t, x, y); s.lineTo(x, -0.1 + d); return s; };
/** A triangular gable on short upright sides. */
const gable = (w, a, top, d = 0) => poly([[-w + d, -0.1 + d], [-w + d, a - d * 0.7], [0, top - d * 1.15], [w - d, a - d * 0.7], [w - d, -0.1 + d]]);
const star = (g, x, y, z, r, c = '#f0cd7a') => { const q = r * 0.22; sheet(g, [[0, r], [q, q], [r, 0], [q, -q], [0, -r], [-q, -q], [-r, 0], [-q, q]], x, y, z, c, { rough: 0.5 }); };
/** The outline of a stepped castle gable. */
const steps = (d = 0) => { const half = [[2.95 - d, -0.1 + d], [2.95 - d, 1.2 - d], [2.5 - d, 1.2 - d], [2.5 - d, 1.68 - d], [1.85 - d, 1.68 - d], [1.85 - d, 2.1 - d], [1.05 - d, 2.1 - d], [1.05 - d, 2.5 - d]]; return poly([...half, ...half.map(([x, y]) => [-x, y]).reverse()]); };

const LOOKS = {
  greenhouse(g, emblem) {
    board(g, 'hump', hump, 0.36, 0.2, '#c99c66'); board(g, 'hump1', () => hump(0.17), 0.1, 0.235, '#e6d3a4'); board(g, 'hump2', () => hump(0.22), 0.1, 0.25, '#2f5f45');
    // a creeper has found the board: thick at both shoulders, thin over the top
    const G = ['#3b7a42', '#4c8f4b', '#2f6a3a', '#5fa055', '#356f3d'], edge = hump(0.06).getSpacedPoints(120);
    edge.forEach((q, i) => {
      if (q.y < 0.1) return; const thick = abs(q.x) > 1.9 ? 1 : 0, n = thick ? 2 : i % 3 === 0 ? 1 : 0;
      for (let j = 0; j < n; j++) ball(g, 0.15, q.x + sin(i * 2.3 + j * 4) * 0.13, q.y + cos(i * 1.7 + j * 3) * 0.13, 0.27 + (i + j) % 3 * 0.03, G[(i + j * 2) % 5], { s: [0.62, 1, 0.3], rot: [0.2, 0, sin(i * 1.9 + j) * 1.3], rough: 0.8 });
      if (thick && i % 5 === 0) { const x = q.x - Math.sign(q.x) * 0.05, y = q.y - 0.08; for (let k = 0; k < 5; k++) ball(g, 0.05, x + cos(k * 1.257) * 0.06, y + sin(k * 1.257) * 0.06, 0.36, '#f2abc4', { rough: 0.8 }); ball(g, 0.04, x, y, 0.39, '#f7bf47'); }
    });
    // a mandrake's leaves over a pot
    const n = group(emblem, 0, 0.42, 0.27);
    cyl(n, 0.36, 0.25, 0.5, 0, 0, 0, '#c4683c', { s: [1, 1, 0.3] }); cyl(n, 0.41, 0.41, 0.15, 0, 0.43, 0, '#d47a4a', { s: [1, 1, 0.32] });
    [[-1.05, 0.72], [-0.52, 0.98], [0, 1.12], [0.52, 0.98], [1.05, 0.72]].forEach(([a, l], i) => sheet(n, [[0, 0], [-0.13, l * 0.45], [-0.09, l * 0.75], [0, l], [0.09, l * 0.75], [0.13, l * 0.45]], 0, 0.56, 0.02 + (i % 2) * 0.03, i % 2 ? '#8cc06a' : '#6fae58', { rot: [0, 0, -a] }));
    [-1, 1].forEach((k) => [1.15, 1.75].forEach((x, i) => { for (let q = 0; q < 4; q++) ball(emblem, 0.1 - i * 0.02, k * x + cos(q * PI / 2 + 0.78) * 0.1, 0.95 - i * 0.1 + sin(q * PI / 2 + 0.78) * 0.1, 0.27, '#f1e3b4', { s: [1, 1, 0.4] }); ball(emblem, 0.06, k * x, 0.95 - i * 0.1, 0.31, '#e9bd55'); }));
  },
  hogwarts(g, emblem) {
    const S = ['#b3a68d', '#a99c84', '#bcaf96', '#a3977f', '#b0a28a'];
    board(g, 'steps', steps, 0.36, 0.19, '#a99c84', { rough: 0.95 });
    // capstones on every step, then the banner in its gold frame
    [[-2.72, 1.2, 0.5], [2.72, 1.2, 0.5], [-2.17, 1.68, 0.74], [2.17, 1.68, 0.74], [-1.45, 2.1, 0.88], [1.45, 2.1, 0.88], [0, 2.5, 2.24]].forEach(([x, y, w], i) => box(g, w, 0.13, 0.46, x, y, 0, '#cbbd9f', { r: 0.03, rough: 0.9 }));
    [-0.72, 0, 0.72].forEach((x) => box(g, 0.42, 0.24, 0.34, x, 2.61, 0, pick(S, x * 10 + 9), { r: 0.03, rough: 0.95 }));
    board(g, 'steps1', () => steps(0.16), 0.08, 0.225, GOLD, gilt); board(g, 'steps2', () => steps(0.22), 0.08, 0.245, '#6d1f2a', { rough: 1 });
    [-1, 1].forEach((k) => { // a round turret at each end, with a lit window and a pennant
      const t = group(g, k * 3.08, -0.1, 0.02); cyl(t, 0.27, 0.27, 1.2, 0, 0, 0, '#b3a68d', { rough: 0.95 });
      for (let r = 0; r < 4; r++) tor(t, 0.27, 0.012, 0, 0.22 + r * 0.27, 0, '#8f8470', { rot: [PI / 2, 0, 0] });
      cyl(t, 0.34, 0.28, 0.14, 0, 1.17, 0, '#cbbd9f'); cyl(t, 0, 0.38, 0.62, 0, 1.31, 0, '#4a5674', { rough: 0.7 }); ball(t, 0.05, 0, 1.95, 0, GOLD, gilt);
      box(t, 0.1, 0.26, 0.04, 0, 0.62, 0.26, '#ffd98a', { glow: 0.8, r: 0.02 });
    });
    ['gryffindor', 'slytherin', 'ravenclaw', 'hufflepuff'].forEach((h, i) => crest(emblem, h, -1.8 + i * 1.2, 0.85 + (i === 1 || i === 2 ? 0.2 : 0), 0.27, 1.0));
  },
  burrow(g, emblem) {
    // an extra gable that somebody added by hand: odd planks under a crooked roof
    const roof = (x) => 2.55 - abs(x - 0.12) * 0.42, P = ['#d9a866', '#cf9c5a', '#e2b676', '#c8924f', '#d6a25f'], n = 11, w = 6.1 / n;
    board(g, 'gable', () => poly([[-3.05, -0.1], [-3.05, roof(-3.05)], [0.12, 2.55], [3.05, roof(3.05)], [3.05, -0.1]]), 0.26, 0.12, '#7a5230');
    for (let i = 0; i < n; i++) { const x = -3.05 + w * (i + 0.5), a = x - w / 2 + 0.015, b = x + w / 2 - 0.015; board(g, `plank${i}`, () => poly([[a, -0.06 - (i * 5 % 3) * 0.03], [a, roof(a) - 0.04], [(a < 0.12 && b > 0.12) ? 0.12 : (a + b) / 2, roof((a < 0.12 && b > 0.12) ? 0.12 : (a + b) / 2) - 0.04], [b, roof(b) - 0.04], [b, -0.06 - (i * 5 % 3) * 0.03]]), 0.09, 0.19 + (i % 3) * 0.008, pick(P, i), { rough: 0.9 }); }
    [-2.85, 2.82].forEach((x, i) => box(g, 0.17, 1.35, 0.1, x, -0.1, 0.2, '#7a5230', { r: 0.02, rot: [0, 0, i ? -0.03 : 0.04] }));
    // shingles in two layers, none of them straight
    for (const k of [-1, 1]) for (let i = 0; i < 9; i++) { const x = 0.12 + k * (0.2 + i * 0.385), y = roof(x) + 0.03; box(g, 0.47, 0.13, 0.56, x, y - 0.03, 0.03, pick(['#a4513a', '#8f4431', '#b35f43', '#9a4c37'], i + (k + 1) * 9), { r: 0.03, rough: 0.95, rot: [0, 0, -k * (0.4 + (i % 3 - 1) * 0.05)] }); }
    box(g, 0.34, 0.16, 0.6, 0.12, 2.56, 0.03, '#7d3b2b', { r: 0.05, rough: 0.95 });
    // the chimney leans, naturally
    const c = group(g, 2.15, 1.5, -0.02); c.rotation.z = -0.07;
    for (let r = 0; r < 6; r++) for (let q = 0; q < 2; q++) box(c, 0.27, 0.17, 0.38, (q - 0.5) * 0.28 + (r % 2 ? 0.03 : -0.03), r * 0.185, 0, pick(['#b5674a', '#a85c42', '#c07554', '#9d5a44'], r * 3 + q), { r: 0.02, rough: 0.95 });
    box(c, 0.74, 0.11, 0.5, 0, 1.11, 0, '#7a5230', { r: 0.03 }); cyl(c, 0.13, 0.16, 0.26, 0, 1.22, 0, '#c4683c');
    // sunflowers lean on the left end
    [[-3.0, 1.2, 0.2], [-2.62, 0.86, 0.15]].forEach(([x, h, r], j) => { cyl(g, 0.025, 0.03, h, x, -0.05, 0.31, '#5b8c4b'); [0.35, 0.65].forEach((u, i) => ball(g, 0.12, x + (i ? 0.1 : -0.1), h * u, 0.32, '#6ea05a', { s: [1, 0.45, 0.3], rot: [0, 0, i ? 0.5 : -0.5] })); for (let q = 0; q < 11; q++) ball(g, r * 0.42, x + cos(q * 0.571) * r, h + sin(q * 0.571) * r, 0.34, '#f3b93c', { s: [1, 1, 0.4] }); ball(g, r * 0.72, x, h, 0.36, '#6b4029', { s: [1, 1, 0.45], rough: 1 }); });
    // the attic window
    const o = group(emblem, 0.1, 1.12, 0.24); cyl(o, 0.62, 0.62, 0.05, 0, 0, 0, '#ffdf94', { glow: 0.55, rot: [PI / 2, 0, 0] }).position.set(0, 0, 0); tor(o, 0.64, 0.075, 0, 0, 0.03, '#7a5230');
    box(o, 0.06, 1.24, 0.05, 0, -0.62, 0.05, '#7a5230', { r: 0.015 }); box(o, 1.24, 0.06, 0.05, 0, -0.03, 0.05, '#7a5230', { r: 0.015 });
    [-1, 1].forEach((k) => sheet(o, [[0, 0.5], [k * 0.36, 0.42], [k * 0.5, 0.05], [k * 0.42, -0.1], [k * 0.3, 0.12]], 0, 0, 0.09, '#c94f45', { rough: 1 }));
    box(emblem, 1.7, 0.2, 0.24, 0.1, 0.16, 0.3, '#8f5a33', { r: 0.03 }); for (let i = 0; i < 9; i++) { ball(emblem, 0.1, -0.62 + i * 0.18, 0.38 + (i % 2) * 0.05, 0.36, ['#d4453f', '#f7bf47', '#5b8c4b'][i % 3], { s: [1, 1, 0.8] }); }
  },
  hagrid(g, emblem) {
    // rough planks under a heavy thatch
    const roof = (x) => 2.62 - x * x * 0.125, W = ['#8d6844', '#7c5a3a', '#99734d', '#84603e'], n = 7;
    board(g, 'hut', () => arch(3.1, 1.35, 2.55), 0.3, 0.13, '#4a3021', { rough: 1 });
    for (let i = 0; i < n; i++) { const y0 = -0.08 + i * 0.36, x = Math.min(2.98, Math.sqrt(Math.max(0, (2.5 - y0 - 0.33) / 0.125))); if (x > 0.5) box(g, x * 2, 0.335, 0.08, (i % 2 ? 0.03 : -0.03), y0, 0.17, W[i % 4], { r: 0.04, rough: 1, rot: [0, 0, i % 2 ? 0.006 : -0.007] }); }
    [[-1.9, 0.5], [2.1, 0.86], [-0.9, 1.58], [1.5, 1.2]].forEach(([x, y], i) => { tor(g, 0.09, 0.016, x, y, 0.215, '#5c3c26', { s: [1.5, 0.7, 1] }); ball(g, 0.045, x, y, 0.21, '#5c3c26', { s: [1.4, 0.7, 0.4] }); });
    for (let l = 0; l < 2; l++) for (let i = 0; i < 27; i++) { const x = -3.2 + (i + (l ? 0.5 : 0)) * 0.246; if (x > 3.25) continue; cap(g, 0.1, 0.34, x, roof(x) + 0.02 + l * 0.13, 0.17 - l * 0.12, pick(['#c9a55c', '#d6b56c', '#b8934c', '#cfae63'], i + l * 40), { rough: 1, rot: [-0.25, 0, x * 0.16 + sin(i * 2.1) * 0.12] }); }
    for (let i = 0; i < 14; i++) { const x = -3.1 + i * 0.477; cap(g, 0.13, 0.36, x, roof(x) + 0.24, -0.04, pick(['#b8934c', '#c9a55c', '#a98443'], i + 9), { rough: 1, rot: [0, 0, PI / 2 - x * 0.22] }); }
    { const q = group(g, 2.72, 0.06, 0.36); for (let i = 0; i < 7; i++) ball(q, 0.17, cos(i * 0.898) * 0.14, 0.05, sin(i * 0.898) * 0.09, i % 2 ? '#e8822f' : '#dd7424', { s: [0.8, 1, 0.7] }); cyl(q, 0.03, 0.045, 0.14, 0, 0.18, 0, '#5b8c4b', { rot: [0, 0, 0.3] }); }
    // the pink umbrella nobody is supposed to ask about
    const u = group(emblem, 0, 1.12, 0.27), k = 5; u.rotation.z = -0.28;
    for (let i = 0; i < k; i++) { const a = PI - i * PI / k, b = PI - (i + 1) * PI / k, r = 0.88; sheet(u, [[0, 0.98], [cos(a) * r * 0.78, 0.62 + sin(a) * 0.12], [cos(a) * r, 0.12], [(cos(a) + cos(b)) / 2 * r, 0.24], [cos(b) * r, 0.12], [cos(b) * r * 0.78, 0.62 + sin(b) * 0.12]], 0, 0, i % 2 ? 0.01 : 0.02, i % 2 ? '#f2a0bd' : '#e87fa5', { rough: 0.9 }); }
    cyl(u, 0.035, 0.035, 1.15, 0, -0.85, 0, '#7a4d2e'); tor(u, 0.12, 0.035, -0.12, -0.85, 0, '#7a4d2e', { arc: PI, rot: [0, 0, PI] }); ball(u, 0.05, 0, 1.0, 0.02, GOLD, gilt);
    [-1, 1].forEach((k) => { const n = group(emblem, k * 1.7, 0.62, 0.24); ball(n, 0.2, 0, 0, 0, '#5c3c26', { s: [1.15, 0.9, 0.3] }); [-0.24, -0.08, 0.08, 0.24].forEach((x, i) => ball(n, 0.085, x, 0.27 - abs(x) * 0.35, 0, '#5c3c26', { s: [0.8, 1.1, 0.4] })); });
  },
  myrtle(g, emblem) {
    // glazed tiles in a white surround, with the plumbing on show
    board(g, 'bath', () => arch(3.0, 1.45, 2.6), 0.34, 0.17, '#e6ebe0', { rough: 0.35 }); board(g, 'bath1', () => arch(3.0, 1.45, 2.6, 0.17), 0.1, 0.2, '#55706a', { rough: 0.3 }); board(g, 'bath2', () => arch(3.0, 1.45, 2.6, 0.23), 0.1, 0.225, '#2c6b64', { rough: 0.2 });
    const T = arch(3.0, 1.45, 2.6, 0.32), edge = T.getSpacedPoints(80), inside = (x, y) => { let c = false; for (let i = 0, j = edge.length - 1; i < edge.length; j = i++) if ((edge[i].y > y) !== (edge[j].y > y) && x < (edge[j].x - edge[i].x) * (y - edge[i].y) / (edge[j].y - edge[i].y) + edge[i].x) c = !c; return c; };
    for (let c = 0; c < 15; c++) for (let r = 0; r < 6; r++) { const x = -2.66 + c * 0.38, y = 0.36 + r * 0.38; if ([[-1, -1], [1, -1], [-1, 1], [1, 1]].every(([a, b]) => inside(x + a * 0.17, y + b * 0.17))) box(g, 0.35, 0.35, 0.03, x, y - 0.175, 0.235, pick(['#33776f', '#2f7068', '#3a8078', '#2a665f'], c * 7 + r), { r: 0.02, rough: 0.18 }); }
    const P = '#b9764a', cu = { metal: 0.55, rough: 0.35 }, up = arch(3.0, 1.45, 2.6, -0.1).getSpacedPoints(90).filter((q) => q.y > 0.35);
    for (let i = 1; i < up.length; i++) { const a = up[i - 1], b = up[i], len = a.distanceTo(b); if (len < 0.5) cap(g, 0.075, len, (a.x + b.x) / 2, (a.y + b.y) / 2, 0.02, P, { ...cu, rot: [0, 0, Math.atan2(b.y - a.y, b.x - a.x) - PI / 2] }); }
    [[-3.1, 0.75, 0], [3.1, 0.75, 0], [-1.6, 2.38, 1.27], [1.6, 2.38, -1.27]].forEach(([x, y, r]) => cyl(g, 0.115, 0.115, 0.13, x, y - 0.065, 0.02, '#d18d5c', { ...cu, rot: [0, 0, r] }));
    [-1, 1].forEach((k) => { const v = group(g, k * 3.1, 0.35, 0.16); cyl(v, 0.03, 0.03, 0.2, 0, -0.1, 0, P, { ...cu, rot: [PI / 2, 0, 0] }); tor(v, 0.13, 0.03, 0, 0, 0.1, '#c94f45', { rough: 0.4 }); [0, PI / 2].forEach((r) => box(v, 0.24, 0.03, 0.03, 0, -0.015, 0.1, '#c94f45', { rot: [0, 0, r], r: 0.01 })); });
    // a mirror, and what comes up through the drains
    const m = group(emblem, 0, 1.2, 0.28); cyl(m, 0.68, 0.68, 0.05, 0, 0, 0, '#cfe6ea', { rough: 0.08, metal: 0.3, rot: [PI / 2, 0, 0] }).position.y = 0; tor(m, 0.7, 0.08, 0, 0, 0.02, '#e6ebe0', { rough: 0.3 });
    [[-0.22, 0.2, 0.42], [0.1, -0.08, 0.6]].forEach(([x, y, l]) => box(m, 0.07, l, 0.015, x, y - l / 2, 0.035, '#f6fbfc', { r: 0.007, rot: [0, 0, -0.7] }));
    [[-1.15, 0.6, 0.17], [-1.55, 1.05, 0.12], [-1.95, 0.55, 0.2], [-1.25, 1.35, 0.09], [1.15, 0.65, 0.19], [1.6, 1.15, 0.13], [1.95, 0.6, 0.15], [1.3, 1.5, 0.09]].forEach(([x, y, r]) => { ball(emblem, r, x, y, 0.3, '#bfe6ea', { rough: 0.1, s: [1, 1, 0.5] }); ball(emblem, r * 0.25, x - r * 0.35, y + r * 0.35, 0.3 + r * 0.45, '#ffffff', { rough: 0.2 }); });
  },
  gringotts(g, emblem) {
    // a marble pediment with a gilded cornice
    const M = '#efe8da', f = (d) => () => gable(3.15, 0.95, 2.75, d);
    board(g, 'bank', f(0), 0.36, 0.17, M, { rough: 0.3 }); board(g, 'bank1', f(0.2), 0.08, 0.2, GOLD, gilt); board(g, 'bank2', f(0.26), 0.08, 0.22, '#7a1f2c', { rough: 1 });
    const slope = Math.atan2(1.8, 3.15), len = Math.hypot(1.8, 3.15);
    [-1, 1].forEach((k) => { box(g, len + 0.12, 0.13, 0.52, k * 1.575, 1.85 - 0.02, 0.02, '#f7f1e6', { r: 0.03, rough: 0.3, rot: [0, 0, -k * slope] }); box(g, len, 0.05, 0.56, k * 1.6, 1.95, 0.02, GOLD, { ...gilt, r: 0.02, rot: [0, 0, -k * slope] }); });
    box(g, 6.4, 0.13, 0.5, 0, -0.12, 0.02, '#f7f1e6', { r: 0.03, rough: 0.3 });
    [-1, 1].forEach((k) => { box(g, 0.46, 0.34, 0.5, k * 3.05, 0.95, 0.02, M, { r: 0.03, rough: 0.3 }); ball(g, 0.19, k * 3.05, 1.45, 0.02, GOLD, gilt); cyl(g, 0.11, 0.15, 0.08, k * 3.05, 1.27, 0.02, GOLD, gilt); });
    cyl(g, 0.2, 0.26, 0.12, 0, 2.78, 0.02, GOLD, gilt); for (let i = 0; i < 3; i++) cyl(g, 0.17, 0.17, 0.05, sin(i * 2) * 0.03, 2.9 + i * 0.055, 0.02, i % 2 ? '#e9bd55' : '#d9a441', gilt);
    // crossed vault keys among the Galleons
    [-1, 1].forEach((k) => { const n = group(emblem, 0, 1.05, 0.27 + (k > 0 ? 0.05 : 0)); n.rotation.z = k * 0.95; tor(n, 0.2, 0.06, 0, 0.72, 0, '#e9bd55', gilt); cyl(n, 0.05, 0.05, 1.2, 0, -0.7, 0, '#e9bd55', gilt); [-0.62, -0.42].forEach((y, i) => box(n, 0.26, 0.11, 0.07, -k * 0.13, y, 0, '#e9bd55', { ...gilt, r: 0.02 })); });
    [[-1.45, 0.62], [-1.85, 0.42], [-2.2, 0.62], [1.45, 0.62], [1.85, 0.42], [2.2, 0.62]].forEach(([x, y]) => { cyl(emblem, 0.17, 0.17, 0.05, x, y, 0.25, '#e9bd55', { ...gilt, rot: [PI / 2, 0, 0] }); tor(emblem, 0.12, 0.014, x, y + 0.025, 0.28, '#b98a2e', gilt); });
  },
  ministry(g, emblem) {
    // the great fireplace shape: green glaze, a gilded sunburst, dark panel
    const f = (d) => () => arch(2.75, 1.5, 2.5, d);
    for (let i = 0; i < 15; i++) { const a = 0.16 + i * (PI - 0.32) / 14, r = i % 2 ? 0.28 : 0.42, x = cos(a) * 2.62, y = 0.95 + sin(a) * 1.55; box(g, 0.14, r * 2, 0.12, x, y - r, -0.04, i % 2 ? '#b98a2e' : '#e0a93a', { ...gilt, r: 0.03, rot: [0, 0, a - PI / 2] }); }
    board(g, 'min', f(0), 0.34, 0.16, '#1f5a4c', { rough: 0.2 }); board(g, 'min1', f(0.17), 0.08, 0.19, '#dba53a', gilt); board(g, 'min2', f(0.24), 0.08, 0.21, '#2b1f3d', { rough: 0.8 });
    [-1, 1].forEach((k) => { for (let i = 0; i < 3; i++) box(g, 0.3, 1.45 - i * 0.36, 0.36 - i * 0.05, k * (2.72 + i * 0.2), -0.1, 0, ['#256655', '#1f5a4c', '#1a5145'][i], { r: 0.03, rough: 0.2 }); for (let i = 0; i < 3; i++) box(g, 0.32, 0.08, 0.4 - i * 0.05, k * (2.72 + i * 0.2), 1.35 - i * 0.36, 0, '#dba53a', { ...gilt, r: 0.02 }); });
    // memos on their way to another department, around a gilded M
    label(emblem, 'M', 1.5, 1.5, 0, 1.12, 0.26, { ink: '#f0cd7a' }); tor(emblem, 0.78, 0.05, 0, 1.12, 0.24, '#dba53a', gilt);
    [[-1.35, 0.75, 0.35, '#d9c4ea'], [-1.95, 1.2, -0.2, '#c5a9de'], [1.4, 1.15, 0.5, '#c5a9de'], [1.95, 0.65, 0.1, '#d9c4ea'], [-1.95, 0.45, 0.6, '#b494d2']].forEach(([x, y, r, c]) => { const n = group(emblem, x, y, 0.27); n.rotation.z = r; sheet(n, [[0.36, 0], [-0.24, 0.2], [-0.12, 0.02]], 0, 0, 0, c, { rough: 1 }); sheet(n, [[0.36, 0], [-0.12, 0.02], [-0.2, -0.14]], 0, 0, 0.01, '#9a78bd', { rough: 1 }); });
  },
  grimmauld(g, emblem) {
    // the front of a London townhouse that has not been painted for years
    const S = '#3a2c29', f = (d) => () => poly([[-3 + d, -0.1 + d], [-3 + d, 1.5 - d], [-2.1 + d * 0.5, 1.5 - d], [-1.75 + d * 0.5, 2.15 - d], [1.75 - d * 0.5, 2.15 - d], [2.1 - d * 0.5, 1.5 - d], [3 - d, 1.5 - d], [3 - d, -0.1 + d]]);
    board(g, 'house', f(0), 0.34, 0.16, '#5b4a45', { rough: 0.95 }); board(g, 'house1', f(0.17), 0.08, 0.19, '#8d7b52', { metal: 0.4, rough: 0.5 }); board(g, 'house2', f(0.23), 0.08, 0.21, '#1f2f29', { rough: 0.8 });
    box(g, 3.75, 0.13, 0.5, 0, 2.13, 0, S, { r: 0.03 }); box(g, 3.35, 0.1, 0.42, 0, 2.25, 0, '#4a3833', { r: 0.03 }); [-1, 1].forEach((k) => box(g, 1.0, 0.13, 0.48, k * 2.56, 1.47, 0, S, { r: 0.03 }));
    // iron railings along the roof
    const iron = { metal: 0.4, rough: 0.5 }, spike = (x, y, h) => { cyl(g, 0.022, 0.022, h, x, y, 0, '#23232a', iron); cyl(g, 0, 0.055, 0.15, x, y + h, 0, '#23232a', { ...iron, seg: 8 }); };
    for (let i = 0; i < 11; i++) spike(-1.5 + i * 0.3, 2.33, 0.26); box(g, 3.1, 0.035, 0.035, 0, 2.47, 0, '#23232a', iron); [-1, 1].forEach((k) => { for (let i = 0; i < 3; i++) spike(k * (2.25 + i * 0.27), 1.58, 0.22); });
    [-1, 1].forEach((k) => { const l = group(g, k * 2.72, 0.35, 0.36); box(l, 0.05, 0.05, 0.2, 0, 0.52, -0.09, '#23232a', iron); box(l, 0.2, 0.34, 0.16, 0, 0.08, 0, '#ffd98a', { glow: 0.7, r: 0.02 }); cyl(l, 0.03, 0.17, 0.13, 0, 0.42, 0, '#23232a', { ...iron, seg: 8 }); box(l, 0.24, 0.05, 0.2, 0, 0.04, 0, '#23232a', iron); });
    // the serpent knocker, with the number that appears for those who know the secret
    const n = group(emblem, 0, 1.28, 0.28), silver = { metal: 0.5, rough: 0.35 }; tor(n, 0.42, 0.085, 0, -0.12, 0, '#b9c4c6', { ...silver, arc: PI * 1.72, rot: [0, 0, PI * 0.72] }); ball(n, 0.15, 0.1, 0.36, 0.04, '#c9d3d4', { ...silver, s: [1.35, 0.85, 0.8] }); ball(n, 0.03, 0.19, 0.41, 0.14, '#3fae6a', { glow: 0.6 }); ball(n, 0.13, 0, 0.33, -0.02, '#8f9c9e', silver);
    [-1, 1].forEach((k) => { box(emblem, 0.82, 0.62, 0.05, k * 1.35, 0.72, 0.25, '#b48a45', { ...gilt, r: 0.04 }); label(emblem, k < 0 ? '1' : '2', 0.6, 0.56, k * 1.35, 1.03, 0.285, { ink: '#2a211c' }); });
  },
  quidditch(g, emblem) {
    // the top of a stand: painted planks in the four house colours, flags flying
    const f = (d) => () => arch(3.05, 1.2, 2.45, d), H = ['#a02c2c', '#d9a531', '#2d5a9a', '#2f7a4c'];
    board(g, 'stand', f(0), 0.34, 0.16, '#8a5a30', { rough: 0.95 }); board(g, 'stand1', f(0.15), 0.08, 0.19, '#e9d9b4'); board(g, 'stand2', f(0.21), 0.08, 0.21, '#24406e', { rough: 1 });
    // a striped awning edge along the foot
    for (let i = 0; i < 16; i++) { const x = -2.96 + (i + 0.5) * 0.37; box(g, 0.37, 0.2, 0.42, x, -0.12, 0.03, i % 2 ? '#f1e6c8' : H[(i / 2 | 0) % 4], { r: 0.02, rough: 1 }); cyl(g, 0.185, 0.185, 0.05, x, -0.12, 0.24, i % 2 ? '#f1e6c8' : H[(i / 2 | 0) % 4], { rough: 1, rot: [PI / 2, 0, 0] }).position.set(x, -0.12, 0.215); }
    [[-2.95, 1.1, 0.75], [-1.5, 2.05, 0.6], [1.5, 2.05, 0.7], [2.95, 1.1, 0.85]].forEach(([x, y, h], i) => { cyl(g, 0.03, 0.035, h, x, y, 0, '#6b4429'); ball(g, 0.05, x, y + h, 0, GOLD, gilt); sheet(g, [[0, 0], [0.62, -0.17], [0, -0.36]], x + 0.02, y + h - 0.04, 0, H[[0, 3, 2, 1][i]], { rough: 1 }); });
    // the Golden Snitch between two hoops
    const n = group(emblem, 0, 1.1, 0.34); ball(n, 0.32, 0, 0, 0, '#e9bd55', gilt); tor(n, 0.32, 0.018, 0, 0, 0, '#b98a2e', { ...gilt, rot: [0.5, 0.4, 0] });
    [-1, 1].forEach((k) => { const w = group(n, k * 0.26, 0.1, -0.04); w.rotation.z = k * 0.12; [[0, 1.25, 0], [-0.13, 1.0, 1], [-0.24, 0.7, 2]].forEach(([y, l, i]) => sheet(w, [[0, 0.06], [k * l * 0.5, 0.2], [k * l, 0.24], [k * l * 0.75, 0.02], [0, -0.08]], 0, y, -i * 0.015, ['#fbf3d9', '#efe2b8', '#e2d09a'][i], { rough: 0.8 })); });
    [-1, 1].forEach((k) => { tor(emblem, 0.26, 0.04, k * 2.1, 1.0, 0.27, '#e9bd55', gilt); cyl(emblem, 0.035, 0.035, 0.62, k * 2.1, 0.13, 0.26, '#e9bd55', gilt); });
  },
  office(g, emblem) {
    // a midnight observatory dome
    const f = (d) => () => arch(2.95, 1.1, 2.7, d);
    board(g, 'dome', f(0), 0.36, 0.17, '#c2ae8e', { rough: 0.95 }); board(g, 'dome1', f(0.16), 0.08, 0.2, '#d2a044', gilt); board(g, 'dome2', f(0.23), 0.08, 0.22, '#33306a', { rough: 0.9 });
    const rim = arch(2.95, 1.1, 2.7, 0.08).getSpacedPoints(60).filter((q) => q.y > 0.1); rim.forEach((q, i) => { if (i % 3 === 0) ball(g, 0.055, q.x, q.y, 0.19, '#e9bd55', { ...gilt, s: [1, 1, 0.6] }); });
    [[-1.95, 1.62], [-2.35, 0.95], [2.0, 1.55], [2.4, 0.9], [-1.0, 2.15], [1.15, 2.1], [-2.35, 0.4], [2.4, 0.38]].forEach(([x, y], i) => star(g, x, y, 0.235, 0.1 + (i % 3) * 0.035));
    { const m = group(g, 0, 2.95, 0); cyl(m, 0.09, 0.16, 0.18, 0, -0.27, 0, GOLD, gilt); board(m, 'moon', () => { const s = new THREE.Shape(); s.absarc(0, 0.12, 0.27, 0.75, PI * 2 - 0.75, false); s.absarc(0.14, 0.12, 0.2, PI * 2 - 1.15, 1.15, true); return s; }, 0.12, 0.06, '#e9bd55', gilt); }
    [-1, 1].forEach((k) => { const t = group(g, k * 2.98, -0.1, 0.04); box(t, 0.4, 1.2, 0.42, 0, 0, 0, '#cbb899', { r: 0.03, rough: 0.95 }); box(t, 0.5, 0.12, 0.5, 0, 1.17, 0, GOLD, { ...gilt, r: 0.03 }); [[0, 0.24], [-0.13, 0.15], [0.13, 0.18]].forEach(([x, h]) => { cyl(t, 0.045, 0.05, h, x, 1.29, 0.05, '#f6efdc'); ball(t, 0.035, x, 1.35 + h, 0.05, '#ffc861', { glow: 1, unlit: true, s: [1, 1.8, 1], shadow: false }); }); });
    // the phoenix
    const n = group(emblem, 0, 1.0, 0.27), feather = (x, y, l, w, r, c, z) => sheet(n, [[0, 0], [-w, l * 0.5], [-w * 0.5, l * 0.85], [0, l], [w * 0.5, l * 0.85], [w, l * 0.5]], x, y, z, c, { rough: 0.8, rot: [0, 0, r] });
    [-1, 1].forEach((k) => ['#c8372d', '#dd5a2c', '#ec8330', '#f4b23f'].forEach((c, i) => feather(k * 0.12, 0.05, 1.2 - i * 0.17, 0.15, -k * (0.75 + i * 0.27), c, 0.01 * i)));
    [-0.32, 0, 0.32].forEach((r, i) => feather(0, -0.1, 0.85, 0.1, PI + r, i % 2 ? '#f4b23f' : '#dd5a2c', 0.01)); ball(n, 0.24, 0, 0.05, 0.03, '#d8452e', { s: [0.85, 1.4, 0.4] }); ball(n, 0.16, 0, 0.48, 0.05, '#e0572f', { s: [1, 1, 0.6] });
    cyl(n, 0, 0.05, 0.16, -0.2, 0.42, 0.06, '#f4b23f', { seg: 8, rot: [0, 0, PI / 2] }); ball(n, 0.026, -0.07, 0.53, 0.14, '#2b2430'); [-0.1, 0.08, 0.26].forEach((r) => feather(0.02, 0.58, 0.26, 0.04, -r, '#f4b23f', 0.03));
  },
};

/** A catalogue entry for a scene: it clicks onto the top of the wall, with or without the sign. */
export const nameBoard = (scene) => ({
  id: `spot_${scene}`, name: 'Name board', cat: 'sign', kind: 'spot', size: [7.2, 3.3, 1.3], optional: true,
  build(g, p) { p.emblem = new THREE.Group(); g.add(p.emblem); LOOKS[scene](g, p.emblem); },
});

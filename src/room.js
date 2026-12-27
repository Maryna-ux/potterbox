import * as THREE from 'three';
import { box, ball, cyl } from './kit.js';
import { ROOM } from './logic.js';

const H = ROOM.half, T = 0.25;
const m = new THREE.Matrix4(), c = new THREE.Color();

/** Many same-sized blocks in one draw call; place(i) returns [x, y, z, colour]. */
function blocks(g, n, [w, h, d], place, rough = 0.85) {
  const im = new THREE.InstancedMesh(new THREE.BoxGeometry(w, h, d), new THREE.MeshStandardMaterial({ roughness: rough }), n);
  for (let i = 0; i < n; i++) { const [x, y, z, col] = place(i); im.setMatrixAt(i, m.makeTranslation(x, y, z)); im.setColorAt(i, c.set(col)); }
  im.receiveShadow = true;
  g.add(im);
}
const pickFrom = (list, i) => list[(Math.imul(i + 7, 2654435761) >>> 9) % list.length];

function floor(g, base, n, gap, colour, rough) {
  const s = (2 * H) / n;
  box(g, 2 * H + T, 0.4, 2 * H + T, -T / 2, -0.46, -T / 2, base, { r: 0.04 });
  blocks(g, n * n, [s - gap, 0.08, s - gap], (i) => { const x = i % n, z = (i / n) | 0; return [-H + s * (x + 0.5), -0.04, -H + s * (z + 0.5), colour(x, z, i)]; }, rough);
}
/** Runs build(group, cornerOffset, side) for both walls; the wall face is at z = -H. */
function walls(g, build) {
  for (const side of [0, 1]) { const w = new THREE.Group(); w.rotation.y = side * Math.PI / 2; build(w, side ? T / 2 : -T / 2, side); g.add(w); }
}
const slab = (w, off, h, y, colour, o = {}) => box(w, 2 * H + T, h, T, off, y, -H - T / 2, colour, { r: 0.02, rough: 0.95, ...o });
const trim = (w, off, y, colour) => box(w, 2 * H + T + 0.02, 0.1, T + 0.04, off, y, -H - T / 2, colour, { r: 0.03 });

/** Timber arches along a 10 unit wall: two pointed ribs pierced with round holes, and rings filling the gaps between them.
    Drawn from y = 0, where the ribs spring; about 4.1 tall. */
let archGeo;
function arches() {
  if (archGeo) return archGeo;
  const R = 4.45, B = 0.36, TOP = 64, shapes = [], a = Math.PI / 180, at = (cx, k, r, t) => new THREE.Vector2(cx + k * (r * Math.cos(t * a) - (R - H / 2)), r * Math.sin(t * a));
  const hole = (x, y, r) => new THREE.Path().absarc(x, y, r, 0, Math.PI * 2, true);
  for (const cx of [-H / 2, H / 2]) {
    const pts = [], inner = Math.acos((R - H / 2) / (R - B)) / a, outer = Math.acos((R - H / 2) / R) / a, N = 22;
    for (let i = 0; i <= N; i++) pts.push(at(cx, -1, R, outer * i / N)); for (let i = N - 1; i >= 0; i--) pts.push(at(cx, 1, R, outer * i / N));
    for (let i = 0; i <= N; i++) pts.push(at(cx, 1, R - B, inner * i / N)); for (let i = N - 1; i >= 0; i--) pts.push(at(cx, -1, R - B, inner * i / N));
    const s = new THREE.Shape(pts);
    for (const k of [-1, 1]) [7, 15, 23, 31, 39, 47, 54.5].forEach((t, i) => { const p = at(cx, k, R - B / 2, t); s.holes.push(hole(p.x, p.y, i % 2 ? 0.065 : 0.1)); });
    shapes.push(s);
  }
  // the largest circle that touches both ribs and the top beam, and a smaller one under it; cut in half at the corners
  for (const [y, r, b] of [[3.1, 0.99, 0.17], [1.78, 0.35, 0.1]]) {
    const s = new THREE.Shape().absarc(0, y, r, 0, Math.PI * 2); s.holes.push(hole(0, y, r - b)); shapes.push(s);
    for (const k of [-1, 1]) { const q = k * Math.PI / 2, h = new THREE.Shape(); h.absarc(k * H, y, r, q, q + Math.PI, false); h.absarc(k * H, y, r - b, q + Math.PI, q, true); shapes.push(h); }
  }
  archGeo = new THREE.ExtrudeGeometry(shapes, { depth: 0.12, bevelThickness: 0.015, bevelSize: 0.015, bevelSegments: 1, curveSegments: 28 });
  return archGeo;
}

const SHELLS = {
  greenhouse(g) {
    floor(g, '#5d5140', 8, 0.05, (x, z, i) => pickFrom(['#b9b39c', '#aaa68f', '#c4bda6', '#9fa588', '#b3ac96'], i), 0.95);
    const iron = '#f1f4ea';
    walls(g, (w, off, side) => {
      slab(w, off, 1.26, -0.06, '#8d4f39');
      blocks(w, 80, [0.59, 0.21, 0.03], (i) => { const r = (i / 16) | 0; return [-H + 0.625 * ((i % 16) + 0.5), 0.12 + r * 0.24, -H, pickFrom(['#b5674a', '#a85c42', '#c07554', '#9d5a44'], i + side * 99)]; }, 0.95);
      box(w, 2 * H + T, 0.12, T + 0.12, off, 1.2, -H - T / 2, '#d9d3bf', { r: 0.03 });
      // the garden outside, seen through the glass
      for (let i = 0; i < 15; i++) ball(w, 0.75, -H + 0.35 + i * 0.67, 1.35 + (i * 7 % 5) * 0.24, -H - 0.62, ['#6f9d62', '#5c8a57', '#83ad6c'][i % 3], { s: [1, 1.15, 0.35], rough: 1, shadow: false });
      box(w, 2 * H, ROOM.h - 1.3, 0.04, 0, 1.3, -H - T / 2, '#d8f0e6', { opacity: 0.42, rough: 0.08, r: 0.01 });
      for (let i = 0; i <= 8; i++) box(w, 0.09, ROOM.h - 1.3, 0.12, -H + i * 1.25, 1.3, -H - T / 2, iron, { r: 0.02 });
      [2.7, 4.1].forEach((y) => box(w, 2 * H, 0.07, 0.1, 0, y, -H - T / 2, iron, { r: 0.02 }));
      const wood = '#c99c66', ribs = new THREE.Mesh(arches(), new THREE.MeshStandardMaterial({ color: wood, roughness: 0.85 }));
      ribs.position.set(0, 1.3, -H - 0.1); ribs.castShadow = ribs.receiveShadow = true; w.add(ribs);
      [-H + 0.17, 0, H - 0.17].forEach((x) => box(w, 0.34, 1.36, 0.1, x, 0, -H, wood, { r: 0.03, rough: 0.85 }));
      box(w, 2 * H + T, 0.17, T + 0.1, off, ROOM.h - 0.1, -H - T / 2, wood, { r: 0.03, rough: 0.85 });
      for (let i = 0; i < 9; i++) cyl(w, 0, 0.08, 0.28, -H + i * 1.25, ROOM.h + 0.07, -H - T / 2, iron, { seg: 10 });
    });
  },
  hogwarts(g) {
    floor(g, '#4d463f', 8, 0.04, (x, z, i) => ((x + z) % 2 ? pickFrom(['#8c8375', '#948a7a'], i) : pickFrom(['#b9ac93', '#c2b59c', '#b1a48c'], i)), 0.7);
    const n = 10, rows = Math.round(ROOM.h / 0.5);
    walls(g, (w, off, side) => {
      slab(w, off, ROOM.h + 0.06, -0.06, '#8a7e6b');
      // staggered courses; the half block at each end is trimmed by the corner
      blocks(w, n * rows, [0.96, 0.46, 0.05], (i) => { const r = (i / n) | 0; return [-H + (i % n) + 0.5, r * 0.5 + 0.25, -H - 0.005, pickFrom(['#b3a68d', '#a99c84', '#bcaf96', '#a3977f', '#b0a28a'], i + side * 53)]; }, 0.95);
      box(w, 2 * H, 0.35, 0.09, 0, 0, -H, '#94886f', { r: 0.03 });
      trim(w, off, ROOM.h, '#cbbd9f');
      for (let i = 0; i < 6; i++) box(w, 0.9, 0.42, T, -H + 0.55 + i * 1.78, ROOM.h + 0.08, -H - T / 2, '#b3a68d', { r: 0.03 });
    });
  },
  burrow(g) {
    box(g, 2 * H + T, 0.4, 2 * H + T, -T / 2, -0.46, -T / 2, '#5f4027', { r: 0.04 });
    blocks(g, 60, [1.97, 0.08, 0.8], (i) => { const r = (i / 5) | 0; return [-H + 2 * (i % 5) + 1, -0.04, -H + 0.833 * (r + 0.5), pickFrom(['#b98552', '#ad7a49', '#c4915d', '#a57141', '#b47f4d'], i)]; }, 0.75);
    walls(g, (w, off, side) => {
      slab(w, off, ROOM.h + 0.02, -0.06, '#eec98d');
      blocks(w, 25, [0.385, 1.7, 0.04], (i) => [-H + 0.4 * (i + 0.5), 0.85, -H, pickFrom(['#8fae7e', '#86a676', '#98b688', '#a3b27a'], i + side * 31)], 0.95);
      box(w, 2 * H, 0.1, 0.09, 0, 1.7, -H, '#7a5230', { r: 0.02 }); box(w, 2 * H, 0.18, 0.08, 0, 0, -H, '#7a5230', { r: 0.02 });
      // nothing at the Burrow is quite straight
      [-3.4, 0.1, 3.3].forEach((x, i) => box(w, 0.24, ROOM.h - 1.75, 0.05, x, 1.78, -H, '#7a5230', { r: 0.02, rot: [0, 0, [0.03, -0.035, 0.025][i]] }));
      for (let i = 0; i < 10; i++) box(w, 1.06, 0.2, T + 0.12, -H + i + 0.5 + off * 0.5, ROOM.h - 0.04 + (i * 5 % 4) * 0.03, -H - T / 2, pickFrom(['#7a5230', '#86592f', '#6d4a2c'], i), { r: 0.03, rot: [0, 0, i % 2 ? 0.035 : -0.03] });
    });
  },
  hagrid(g) {
    box(g, 2 * H + T, 0.4, 2 * H + T, -T / 2, -0.46, -T / 2, '#4a3524', { r: 0.04 });
    blocks(g, 40, [2.46, 0.08, 0.96], (i) => { const r = (i / 4) | 0; return [-H + 2.5 * (i % 4) + 1.25, -0.04, -H + r + 0.5, pickFrom(['#8d6a48', '#81603f', '#967250', '#7a5a3b'], i)]; }, 0.95);
    walls(g, (w, off, side) => {
      slab(w, off, ROOM.h + 0.06, -0.06, '#928b7d');
      // rounded fieldstones, laid in uneven courses; all close in colour, so a full room stays easy to read
      const n = 13 * 9, im = new THREE.InstancedMesh(new THREE.SphereGeometry(1, 12, 8), new THREE.MeshStandardMaterial({ roughness: 0.95 }), n);
      for (let i = 0; i < n; i++) {
        const r = (i / 13) | 0, x = -H + 0.385 + (i % 13) * 0.769, y = 0.34 + r * 0.66;
        m.makeScale(0.36 + (i * 7 % 5) * 0.012, 0.3, 0.03); m.setPosition(x, y + ((i * 5) % 3) * 0.03, -H - 0.01);
        im.setMatrixAt(i, m); im.setColorAt(i, c.set(pickFrom(['#a19988', '#9c9585', '#a59d8c', '#99917f', '#9f9787'], i + side * 41)));
      }
      im.receiveShadow = true; w.add(im);
      box(w, 2 * H, 0.22, 0.1, 0, 0, -H, '#5f442d', { r: 0.03 }); [-4.85, 4.85].forEach((x) => box(w, 0.26, ROOM.h, 0.1, x, 0, -H, '#5f442d', { r: 0.03 }));
      for (let i = 0; i < 8; i++) box(w, 1.32, 0.3, T + 0.2, -H + 0.625 + i * 1.25 + off * 0.5, ROOM.h - 0.04, -H - T / 2, pickFrom(['#6b4d33', '#5f442d', '#775739'], i), { r: 0.06, rot: [0, 0, i % 2 ? 0.03 : -0.03] });
    });
  },
  myrtle(g) {
    floor(g, '#4f5a56', 10, 0.03, (x, z, i) => ((x + z) % 2 ? pickFrom(['#5f7f7a', '#587670', '#668781'], i) : pickFrom(['#d5dcd2', '#c9d2c8', '#dde3d9'], i)), 0.22);
    walls(g, (w, off, side) => {
      slab(w, off, ROOM.h + 0.06, -0.06, '#b7c4b8');
      const n = 16 * 7; // glazed tiles, a few gone dull with damp
      blocks(w, n, [0.6, 0.36, 0.03], (i) => { const r = (i / 16) | 0; return [-H + 0.625 * ((i % 16) + 0.5), 0.39 + r * 0.385, -H, pickFrom(['#7fa9a0', '#88b1a8', '#76a097', '#8fb8ae', '#6c948b'], i + side * 67)]; }, 0.2);
      box(w, 2 * H, 0.2, 0.08, 0, 0, -H, '#55706a', { r: 0.03 }); box(w, 2 * H, 0.12, 0.1, 0, 2.9, -H, '#e6ebe0', { r: 0.03 }); box(w, 2 * H, 0.05, 0.07, 0, 3.05, -H, '#55706a', { r: 0.02 });
      box(w, 2 * H, 0.16, 0.1, 0, ROOM.h - 0.2, -H, '#d9e0d4', { r: 0.04 }); trim(w, off, ROOM.h, '#e6ebe0');
    });
  },
  gringotts(g) {
    floor(g, '#5a4a3a', 8, 0.025, (x, z, i) => ((x + z) % 2 ? pickFrom(['#8f8478', '#968b7f', '#887d71'], i) : pickFrom(['#f1ece1', '#e9e3d6', '#f5f1e8'], i)), 0.14);
    walls(g, (w, off) => {
      slab(w, off, ROOM.h + 0.06, -0.06, '#e6dfd0'); trim(w, off, ROOM.h, '#e0a93a');
      box(w, 2 * H, 0.35, 0.09, 0, 0, -H, '#a89c8a', { r: 0.03 });
      // marble panels between shallow gilded pilasters
      blocks(w, 12, [1.46, 3.2, 0.03], (i) => [-H + 0.833 + (i % 6) * 1.667, i < 6 ? 2.05 : 5.75, -H, pickFrom(['#f3eee3', '#ece5d7', '#efe9dc'], i)], 0.2);
      for (let i = 0; i <= 6; i++) { const x = Math.max(-H + 0.08, Math.min(H - 0.08, -H + i * 1.667)); box(w, 0.13, ROOM.h - 0.3, 0.06, x, 0.3, -H, '#cbbfa9', { r: 0.02 }); }
      [3.8, ROOM.h - 0.45].forEach((y) => { box(w, 2 * H, 0.14, 0.09, 0, y, -H, '#cbbfa9', { r: 0.03 }); box(w, 2 * H, 0.04, 0.11, 0, y + 0.05, -H, '#e0a93a', { r: 0.015 }); });
    });
  },
  ministry(g) {
    floor(g, '#2c211b', 10, 0.02, (x, z, i) => ((x + z) % 2 ? pickFrom(['#7d6350', '#846a56', '#775d4b'], i) : pickFrom(['#947863', '#9b7f69', '#8d725d'], i)), 0.16);
    walls(g, (w, off, side) => {
      slab(w, off, ROOM.h + 0.06, -0.06, '#1b3f3b'); trim(w, off, ROOM.h, '#dba53a');
      const n = 12 * 10; // glossy bottle-green tiles up to a gilded frieze
      blocks(w, n, [0.8, 0.62, 0.03], (i) => [-H + 0.8333 * ((i % 12) + 0.5), 0.35 + ((i / 12) | 0) * 0.65, -H, pickFrom(['#2c625a', '#316b62', '#285a53', '#35736a', '#2a5e58'], i + side * 131)], 0.14);
      box(w, 2 * H, 0.3, 0.09, 0, 0, -H, '#1b3f3b', { r: 0.03 });
      box(w, 2 * H, 1.0, 0.05, 0, 6.8, -H, '#1f5a78', { r: 0.02 });
      [6.75, 7.75].forEach((y) => box(w, 2 * H, 0.09, 0.1, 0, y, -H, '#dba53a', { r: 0.02 }));
      for (let i = 0; i < 12; i++) box(w, 0.26, 0.26, 0.03, -H + 0.8333 * (i + 0.5), 7.17, -H + 0.04, '#dba53a', { r: 0.02, rot: [0, 0, i % 2 ? Math.PI / 4 : 0] });
    });
  },
  grimmauld(g) {
    floor(g, '#1f1815', 10, 0.02, (x, z, i) => pickFrom(['#6a5145', '#604a3f', '#73594b', '#665043', '#5a463c'], i), 0.6);
    walls(g, (w, off, side) => {
      slab(w, off, ROOM.h + 0.06, -0.06, '#4d6158'); trim(w, off, ROOM.h, '#3a2c29');
      // faded striped paper with a tarnished silver motif, above dark panelling
      for (let i = 0; i < 10; i++) box(w, 0.5, ROOM.h - 2.0, 0.012, -H + 0.5 + i, 1.95, -H, '#566c61', { r: 0.004, rough: 1 });
      blocks(w, 10 * 9, [0.12, 0.12, 0.012], (i) => [-H + 0.5 + (i % 10), 2.4 + ((i / 10) | 0) * 0.55, -H + 0.012, '#8a9a8c'], 0.8);
      box(w, 2 * H, 1.9, 0.05, 0, 0, -H, '#4a352f', { r: 0.01, rough: 0.6 }); blocks(w, 10, [0.78, 1.25, 0.03], (i) => [-H + 0.5 + i, 1.03, -H + 0.05, pickFrom(['#5a4138', '#543c34', '#614740'], i + side * 13)], 0.5);
      box(w, 2 * H, 0.3, 0.1, 0, 0, -H, '#3a2c29', { r: 0.03 }); box(w, 2 * H, 0.12, 0.13, 0, 1.86, -H, '#3a2c29', { r: 0.03 }); box(w, 2 * H, 0.25, 0.1, 0, ROOM.h - 0.25, -H, '#3a2c29', { r: 0.03 });
    });
  },
  quidditch(g) {
    floor(g, '#6b4f36', 20, 0, (x, z, i) => (((x / 2) | 0) % 2 ? pickFrom(['#7fb35c', '#7bae58', '#83b760'], i) : pickFrom(['#6fa34f', '#6b9e4b', '#73a753'], i)), 1);
    walls(g, (w, off, side) => {
      // no walls here: painted sky, hills, and the castle on its crag
      const Z = -H, soft = { rough: 1, shadow: false }, flat = (r, x, y, c, sx, sy, d) => ball(w, r, x, y, Z, c, { ...soft, half: true, s: [sx, sy, d] });
      slab(w, off, ROOM.h + 0.06, -0.06, '#a5d3ea'); box(w, 2 * H, 2.6, 0.012, 0, 0, Z, '#c6e4ee', { ...soft, r: 0.004 }); trim(w, off, ROOM.h, '#f4f8f4');
      [[-3.2, 1.7, 3.6], [0.4, 2.1, 3.3], [3.3, 1.65, 3.9]].forEach(([x, r, h], i) => flat(r, x, 0, ['#8fb5a8', '#9bbfb0', '#86ad9f'][i], 1, h / r, 0.03));
      [[-3.6, 1.35, 2.2], [-1.2, 1.7, 1.9], [1.6, 1.8, 2.3], [3.7, 1.25, 1.8]].forEach(([x, r, h], i) => flat(r, x, 0, ['#6f9d68', '#7ba872', '#699662', '#78a46e'][i], 1, h / r, 0.045));
      const cloud = (x, y, s) => [[-0.55, 0, 0.36], [0, 0.12, 0.5], [0.55, 0, 0.38]].forEach(([a, b, r]) => ball(w, r * s, x + a * s, y + b * s, Z, '#f7fbfa', { ...soft, s: [1.2, 0.7, 0.06] }));
      (side ? [[-3.4, 8.2, 0.9], [0.6, 8.4, 0.7], [3.6, 7.6, 1]] : [[-3.6, 8.1, 1], [-0.6, 8.4, 0.7]]).forEach((c) => cloud(...c));
      if (!side) {
        flat(1.9, 2.9, 0, '#7f9a8c', 1, 2.5, 0.035); const S = '#8d8f9c', R = '#5a6076', T = (x, y, r, h) => { box(w, r * 2, h, 0.05, x, y, Z + 0.05, S, { ...soft, r: 0.01 }); cyl(w, 0, r * 1.35, r * 3.2, x, y + h, Z + 0.05, R, { ...soft, seg: 12, s: [1, 1, 0.12] }); [0.45, 0.7].forEach((v) => box(w, 0.05, 0.1, 0.06, x, y + h * v, Z + 0.055, '#ffe9a8', { ...soft, r: 0.01, glow: 0.5 })); };
        box(w, 1.9, 0.75, 0.05, 2.95, 4.35, Z + 0.04, S, { ...soft, r: 0.01 }); T(2.05, 4.3, 0.16, 1.3); T(2.5, 4.4, 0.2, 1.7); T(3.0, 4.5, 0.28, 2.15); T(3.5, 4.4, 0.17, 1.55); T(3.9, 4.2, 0.2, 1.15);
      }
      box(w, 2 * H, 0.75, 0.05, 0, 0, Z, '#8a5f3a', { r: 0.02 }); for (let i = 0; i < 20; i++) box(w, 0.42, 0.68, 0.03, -H + 0.25 + i * 0.5, 0.02, Z + 0.04, i % 2 ? '#a87a4c' : '#b58756', { r: 0.02 });
    });
  },
  office(g) {
    floor(g, '#3a2a20', 10, 0.02, (x, z, i) => pickFrom(['#9a7350', '#8f6a49', '#a57d59', '#946e4d', '#87633f'], i), 0.45);
    walls(g, (w, off, side) => {
      slab(w, off, ROOM.h + 0.06, -0.06, '#a8957c'); trim(w, off, ROOM.h, '#d2a044');
      blocks(w, 10 * 12, [0.97, 0.53, 0.03], (i) => { const r = (i / 10) | 0, s = r % 2 ? 0.25 : -0.25; return [Math.max(-H + 0.49, Math.min(H - 0.49, -H + 0.5 + (i % 10) + s)), 0.45 + r * 0.55, -H + (r % 2 ? 0 : 0.002), pickFrom(['#c9b697', '#c2ae8e', '#d0bea1', '#bba686', '#cbb899'], i + side * 131)]; }, 0.95);
      box(w, 2 * H, 0.32, 0.1, 0, 0, -H, '#5c3822', { r: 0.03 });
      // midnight frieze with gilded stars and moons
      box(w, 2 * H, 0.95, 0.06, 0, 6.95, -H, '#3d3a72', { r: 0.02 }); [6.9, 7.85].forEach((y) => box(w, 2 * H, 0.09, 0.11, 0, y, -H, '#d2a044', { r: 0.02 }));
      for (let i = 0; i < 12; i++) { const x = -H + 0.42 + i * 0.833, y = 7.4 + (i % 2 ? 0.1 : -0.1); [0, 1].forEach((j) => box(w, 0.2 - (i % 3) * 0.03, 0.2 - (i % 3) * 0.03, 0.02, x, y - 0.1 + (i % 3) * 0.015, -H + 0.04, '#f0cd7a', { r: 0.01, rot: [0, 0, j * Math.PI / 4] })); }
    });
  },
};

export function buildRoom(id) { const g = new THREE.Group(); SHELLS[id](g); return g; }

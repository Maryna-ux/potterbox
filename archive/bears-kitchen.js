// Retired scene: the bears' kitchen. Not loaded by the app.
// To bring it back: move this file to src/scenes/kitchen.js, change './kit.js' to '../kit.js',
// list it in src/scenes/index.js, and paste this shell into SHELLS in src/room.js:
//
//  kitchen(g) {
//    floor(g, '#94613a', 10, 0.02, (x, z) => ((x + z) % 2 ? '#9dc3b4' : '#fbf0dc'), 0.55);
//    walls(g, (w, off) => {
//      slab(w, off, ROOM.h + 0.06, -0.06, '#f5d3a1'); trim(w, off, ROOM.h, '#fff3dc');
//      box(w, 2 * H, 0.2, 0.05, 0, 0, -H, '#fff3dc', { r: 0.015 });
//      blocks(w, 80, [0.595, 0.39, 0.03], (i) => [-H + 0.625 * ((i % 16) + 0.5), 0.2 + 0.42 * (((i / 16) | 0) + 0.5), -H, '#fbf0dc'], 0.3);
//      box(w, 2 * H, 0.07, 0.07, 0, 2.3, -H, '#5d958f', { r: 0.02 });
//    });
//  },

// The catalogue. Each entry: size [w,h,d], where it can go (kind), and a build() that models it.
//   kind      floor | small (floor or any surface) | wall | rug
//   surfaces  [centreX, centreZ, width, depth, y, clearance]
//   act       [label when off, label when on]; tick(parts, time, k) animates, k eases 0..1 with the switch
import { box, cyl, ball, tor, cap, lathe, group, C, metal, brass, ring } from './kit.js';

const { PI, sin, cos, abs } = Math;

/* ---------- shared pieces ---------- */
// A 4-sided cone is square; squash it through a parent so the turn and the scale do not mix.
const group4 = (g, sz) => { const n = group(g, 0, 0, -0.05); n.scale.z = sz; return n; };
function baseCabinet(g, w, { doors = 2, drawers = 0, top = C.top } = {}) {
  box(g, w - 0.1, 0.14, 1.0, 0, 0, -0.06, C.dark, { r: 0.01 });
  box(g, w, 1.32, 1.12, 0, 0.13, -0.065, C.cab, { r: 0.02 });
  if (top) box(g, w, 0.15, 1.25, 0, 1.45, 0, top, { r: 0.03, rough: 0.4 });
  const front = (x, y, fw, fh) => {
    box(g, fw, fh, 0.06, x, y, 0.505, C.cab, { r: 0.03 });
    box(g, fw - 0.18, fh - 0.18, 0.03, x, y + 0.09, 0.53, C.cabD, { r: 0.015 });
  };
  if (drawers) {
    const h = 1.2 / drawers;
    for (let i = 0; i < drawers; i++) {
      front(0, 0.19 + i * h, w - 0.12, h - 0.05);
      cap(g, 0.025, 0.26, 0, 0.19 + i * h + h / 2 - 0.02, 0.575, C.brass, { ...brass, rot: [0, 0, PI / 2] });
    }
  } else {
    const fw = (w - 0.12) / doors;
    for (let i = 0; i < doors; i++) {
      const x = -w / 2 + 0.06 + fw * (i + 0.5);
      front(x, 0.19, fw - 0.04, 1.18);
      ball(g, 0.045, x + (i % 2 ? -1 : 1) * (fw / 2 - 0.09), 1.1, 0.575, C.brass, brass);
    }
  }
}

export function cookie(g, x, y, z, s = 1, c = C.cookie) {
  cyl(g, 0.1 * s, 0.11 * s, 0.045, x, y, z, c, { seg: 16 });
  ring(4, (a) => ball(g, 0.017, x + cos(a) * 0.055 * s, y + 0.045, z + sin(a) * 0.055 * s, C.choc), x * 7);
}

export function mug(g, c, x = 0, y = 0, z = 0, drink = C.choc) {
  cyl(g, 0.12, 0.105, 0.24, x, y, z, c, { rough: 0.35 });
  cyl(g, 0.1, 0.1, 0.012, x, y + 0.235, z, drink);
  tor(g, 0.07, 0.022, x + 0.14, y + 0.12, z, c, { rough: 0.35 });
}

function gingerMan(g, x, y, z, s = 1) {
  const m = group(g, x, y, z); m.scale.setScalar(s);
  ball(m, 0.09, 0, 0.3, 0, C.cookie, { s: [1, 1, 0.35] });
  cap(m, 0.05, 0.1, 0, 0.17, 0, C.cookie, { s: [1.3, 1, 0.6] });
  [-1, 1].forEach((k) => {
    cap(m, 0.035, 0.08, k * 0.09, 0.2, 0, C.cookie, { rot: [0, 0, k * 1.1] });
    cap(m, 0.038, 0.08, k * 0.045, 0.07, 0, C.cookie, { rot: [0, 0, k * 0.25] });
    ball(m, 0.012, k * 0.03, 0.32, 0.032, C.white);
  });
  ball(m, 0.014, 0, 0.19, 0.035, C.red);
}

/* ---------- bears ---------- */
function bear(g, p, { s = 1, fur, light, sit = false, blink = '#2b2024' }) {
  const b = group(g); b.scale.setScalar(s);
  const dy = sit ? -0.26 : 0;
  const body = group(b, 0, dy, 0);
  ball(body, 0.52, 0, 0.8, 0, fur, { s: [1, 1.08, 0.88], rough: 0.95 });
  ball(body, 0.4, 0, 0.77, 0.16, light, { s: [0.92, 1.05, 0.82], rough: 0.95 });
  ball(body, 0.12, 0, 0.55, -0.46, light, { rough: 0.95 });
  [-1, 1].forEach((k) => {
    if (sit) {
      cap(b, 0.17, 0.26, k * 0.27, 0.18, 0.34, fur, { rot: [PI / 2, 0, -k * 0.2], rough: 0.95 });
      ball(b, 0.19, k * 0.32, 0.21, 0.56, fur, { s: [1, 1.1, 0.55], rough: 0.95 });
      ball(b, 0.11, k * 0.32, 0.21, 0.63, light, { s: [1, 1.1, 0.45] });
    } else {
      cap(b, 0.2, 0.16, k * 0.25, 0.29, 0, fur, { rough: 0.95 });
      ball(b, 0.2, k * 0.26, 0.13, 0.12, fur, { s: [1, 0.65, 1.3], rough: 0.95 });
    }
  });
  const arm = (k) => {
    const a = group(body, k * 0.43, 1.06, 0.04);
    cap(a, 0.135, 0.34, k * 0.04, -0.22, 0.03, fur, { rough: 0.95 });
    ball(a, 0.14, k * 0.05, -0.42, 0.06, fur, { rough: 0.95 });
    a.rotation.z = k * 0.42; a.rotation.x = -0.35;
    return a;
  };
  const armL = arm(-1), armR = arm(1);
  const head = group(body, 0, 1.55, 0.03);
  ball(head, 0.47, 0, 0, 0, fur, { s: [1.1, 0.95, 0.95], rough: 0.95 });
  [-1, 1].forEach((k) => {
    ball(head, 0.17, k * 0.36, 0.35, -0.02, p.earC || fur, { s: [1, 1, 0.6], rough: 0.95 });
    ball(head, 0.1, k * 0.36, 0.35, 0.065, light, { s: [1, 1, 0.45] });
    if (p.earC) ball(head, 0.13, k * 0.18, 0.05, 0.37, p.earC, { s: [0.95, 1.2, 0.5], rot: [0, 0, -k * 0.4] });
    ball(head, 0.05, k * 0.17, 0.07, p.earC ? 0.435 : 0.415, p.earC ? '#fff' : blink, { rough: 0.2, s: [1, 1.15, 0.7] });
    if (p.earC) ball(head, 0.032, k * 0.17, 0.07, 0.468, blink, { rough: 0.2 });
    ball(head, 0.07, k * 0.3, -0.09, 0.36, C.pink, { s: [1, 0.7, 0.4] });
  });
  ball(head, 0.19, 0, -0.1, 0.39, light, { s: [1.1, 0.8, 0.75], rough: 0.95 });
  ball(head, 0.07, 0, -0.03, 0.53, blink, { s: [1.25, 0.8, 0.7], rough: 0.25 });
  tor(head, 0.045, 0.012, 0, -0.13, 0.525, blink, { arc: PI, rot: [0, 0, PI] });
  Object.assign(p, { b, body, head, armL, armR });
  p.rest = [armR.rotation.x, armR.rotation.z];
  return p;
}
const bearTick = (p, t, k) => {
  const q = t + p.seed;
  p.body.scale.y = 1 + sin(q * 1.8) * 0.012;
  p.head.rotation.z = sin(q * 0.7) * 0.05 + k * sin(q * 5) * 0.07;
  p.head.rotation.y = sin(q * 0.43) * 0.16 * (1 - k);
  p.armR.rotation.x = p.rest[0] * (1 - k);
  p.armR.rotation.z = p.rest[1] * (1 - k) + k * (2.45 + sin(q * 8) * 0.25);
};
export const waves = { alive: true, wave: true, act: ['Wave', 'Stop waving'], tick: bearTick };

function santaHat(head, s = 1) {
  const h = group(head, 0, 0.36, -0.02); h.scale.setScalar(s); h.rotation.z = -0.16;
  tor(h, 0.27, 0.075, 0, 0, 0, C.white, { rot: [PI / 2, 0, 0], rough: 1 });
  cyl(h, 0.13, 0.28, 0.26, 0, 0, 0, C.red, { rough: 0.9 });
  cyl(h, 0.04, 0.14, 0.24, 0.07, 0.21, 0, C.red, { rot: [0, 0, -0.55], rough: 0.9 });
  ball(h, 0.085, 0.17, 0.42, 0, C.white, { rough: 1 });
}
function scarf(body, c, c2) {
  tor(body, 0.31, 0.095, 0, 1.2, 0.04, c, { rot: [PI / 2, 0, 0], rough: 1, s: [1.05, 1, 1] });
  box(body, 0.18, 0.4, 0.08, 0.2, 0.78, 0.44, c, { rot: [-0.12, 0, 0.1], rough: 1 });
  box(body, 0.185, 0.07, 0.085, 0.215, 0.83, 0.445, c2, { rot: [-0.12, 0, 0.1], rough: 1 });
}

/* ---------- gifts ---------- */
const gift = (w, h, d, c, r) => (g) => {
  box(g, w, h * 0.72, d, 0, 0, 0, c, { r: 0.03 });
  box(g, w * 0.17, h * 0.725, d + 0.02, 0, 0, 0, r, { r: 0.01 });
  box(g, w + 0.02, h * 0.725, d * 0.17, 0, 0, 0, r, { r: 0.01 });
  [-1, 1].forEach((k) => tor(g, h * 0.12, 0.035, k * h * 0.13, h * 0.82, 0, r, { rot: [0, 0.5 * k, k * 0.5] }));
  ball(g, 0.055, 0, h * 0.76, 0, r);
};

const list = [
  /* ===== KITCHEN ===== */
  {
    id: 'fridge', name: 'Fridge', cat: 'kitchen', kind: 'floor', hugsWall: true, size: [1.75, 3.5, 1.5],
    surfaces: [[0, -0.1, 1.55, 1.1, 3.5]], act: ['Open door', 'Close door'],
    build(g, p) {
      box(g, 1.55, 0.14, 1.1, 0, 0, -0.1, C.dark);
      const D = 1.15, z = -0.15;
      box(g, 1.7, 3.4, 0.12, 0, 0.1, z - D / 2 + 0.06, C.red, { r: 0.05 });
      [-1, 1].forEach((k) => box(g, 0.14, 3.4, D, k * 0.79, 0.1, z, C.red, { r: 0.06, rough: 0.35 }));
      box(g, 1.72, 0.14, D, 0, 3.36, z, C.red, { r: 0.06, rough: 0.35 });
      box(g, 1.7, 0.14, D, 0, 0.1, z, C.red, { r: 0.05, rough: 0.35 });
      box(g, 1.45, 3.12, 0.04, 0, 0.24, z - 0.4, '#eef7f8', { r: 0.01 });
      [0.24, 0.9, 1.55, 2.3].forEach((y, i) => box(g, 1.46, i === 3 ? 0.14 : 0.04, 0.9, 0, y, z + 0.05, i === 3 ? C.redD : '#dcebee', { r: 0.01 }));
      p.bulb = box(g, 0.7, 0.05, 0.3, 0, 2.23, z, '#fff3cf', { own: true, glow: 0.01, r: 0.02 });
      // groceries
      cyl(g, 0.11, 0.12, 0.36, -0.5, 0.94, 0, C.white); cyl(g, 0.05, 0.09, 0.12, -0.5, 1.3, 0, C.blue);
      box(g, 0.3, 0.3, 0.3, 0.42, 0.94, 0, C.green); ball(g, 0.12, 0, 1.06, 0.05, C.red); ball(g, 0.12, 0.17, 1.06, -0.1, C.yolk);
      box(g, 0.5, 0.2, 0.32, -0.35, 1.59, 0, C.yolk); cyl(g, 0.13, 0.12, 0.26, 0.25, 1.59, 0, C.honey); cyl(g, 0.14, 0.14, 0.05, 0.25, 1.85, 0, C.white);
      ball(g, 0.2, -0.35, 0.46, 0, '#7fb069'); cap(g, 0.06, 0.3, 0.2, 0.34, 0.1, '#ee8a3a', { rot: [0, 0.4, PI / 2] });
      box(g, 0.4, 0.26, 0.4, 0.3, 2.44, 0, '#cfe6ee'); box(g, 0.35, 0.18, 0.35, -0.35, 2.44, 0, C.pink);
      const door = group(g, -0.85, 0, z + D / 2 + 0.02);
      box(door, 1.7, 2.12, 0.22, 0.85, 0.12, 0.11, C.red, { r: 0.1, rough: 0.3 });
      box(door, 1.4, 1.9, 0.05, 0.85, 0.24, -0.005, '#eef7f8', { r: 0.02 });
      cap(door, 0.04, 0.55, 1.5, 1.75, 0.26, C.steel, metal);
      const top = group(g, -0.85, 0, z + D / 2 + 0.02);
      box(top, 1.7, 1.18, 0.22, 0.85, 2.28, 0.11, C.red, { r: 0.1, rough: 0.3 });
      cap(top, 0.04, 0.3, 1.5, 2.62, 0.26, C.steel, metal);
      box(top, 0.5, 0.09, 0.03, 0.55, 3.12, 0.22, C.steel, metal);
      gingerMan(door, 0.6, 1.5, 0.235, 0.9); box(door, 0.3, 0.36, 0.02, 0.95, 1.5, 0.225, C.white, { r: 0.005 });
      ball(door, 0.035, 0.95, 1.83, 0.24, C.yolk);
      p.door = door;
    },
    tick(p, t, k) { p.door.rotation.y = -k * 1.9; p.bulb.material.emissiveIntensity = k * 1.2; },
  },
  {
    id: 'oven', name: 'Oven', cat: 'kitchen', kind: 'floor', hugsWall: true, size: [1.5, 1.75, 1.25],
    surfaces: [[0, 0.02, 1.4, 1.0, 1.6]], act: ['Bake', 'Turn off'], light: { y: 0.8, z: 1.1, color: '#ff9b45', power: 5 },
    build(g, p) {
      box(g, 1.4, 0.12, 1.05, 0, 0, -0.05, C.dark);
      box(g, 1.5, 1.4, 1.12, 0, 0.1, -0.065, C.cream, { r: 0.05, rough: 0.35 });
      box(g, 1.5, 0.08, 1.2, 0, 1.49, -0.02, C.dark, { r: 0.03, rough: 0.3 });
      box(g, 1.5, 0.2, 0.08, 0, 1.55, -0.585, C.cream, { r: 0.03 });
      [[-0.36, -0.25], [0.36, -0.25], [-0.36, 0.25], [0.36, 0.25]].forEach(([x, z]) => {
        tor(g, 0.17, 0.018, x, 1.58, z, '#5a5862', { rot: [PI / 2, 0, 0], ...metal });
        tor(g, 0.09, 0.015, x, 1.58, z, '#5a5862', { rot: [PI / 2, 0, 0], ...metal });
      });
      [-0.5, -0.25, 0.25, 0.5].forEach((x) => cyl(g, 0.065, 0.065, 0.08, x, 1.28, 0.52, C.red, { rot: [PI / 2, 0, 0] }));
      box(g, 0.24, 0.12, 0.03, 0, 1.26, 0.5, C.dark, { r: 0.01 });
      box(g, 1.3, 0.95, 0.09, 0, 0.2, 0.5, C.cream, { r: 0.04, rough: 0.35 });
      p.win = box(g, 0.96, 0.5, 0.03, 0, 0.36, 0.545, '#ff8b2e', { own: true, glow: 0.01, r: 0.012 });
      p.win.material.color.set('#40343a');
      cap(g, 0.032, 0.95, 0, 1.03, 0.585, C.brass, { ...brass, rot: [0, 0, PI / 2] });
      p.buns = group(g, 0, 0.46, 0.555);
      [-0.3, 0, 0.3].forEach((x) => ball(p.buns, 0.12, x, 0.06, 0, C.cookie, { s: [1, 0.7, 0.2] }));
      box(p.buns, 0.9, 0.025, 0.02, 0, -0.03, 0, C.steel, { r: 0.005 });
    },
    tick(p, t, k) {
      p.win.material.emissiveIntensity = k * (0.95 + sin(t * 3) * 0.12);
      p.buns.children.forEach((b, i) => { if (i < 3) b.scale.y = 0.12 * (0.45 + 0.4 * k); });
    },
  },
  {
    id: 'sink', name: 'Sink', cat: 'kitchen', kind: 'floor', hugsWall: true, size: [1.75, 2.25, 1.25],
    surfaces: [[-0.72, 0, 0.3, 1.2, 1.6]], act: ['Run tap', 'Stop tap'],
    build(g, p) {
      baseCabinet(g, 1.75, { top: null });
      box(g, 0.36, 0.15, 1.25, -0.695, 1.45, 0, C.top, { r: 0.03, rough: 0.4 });
      box(g, 0.2, 0.15, 1.25, 0.775, 1.45, 0, C.top, { r: 0.03, rough: 0.4 });
      box(g, 1.25, 0.15, 0.3, 0.08, 1.45, -0.475, C.top, { r: 0.03, rough: 0.4 });
      box(g, 1.2, 0.5, 0.1, 0.08, 1.1, 0.57, C.white, { r: 0.04, rough: 0.25 });
      box(g, 1.2, 0.04, 0.85, 0.08, 1.45, 0.12, '#e3ebec', { r: 0.01 });
      [-0.5, 0.66].forEach((x) => box(g, 0.08, 0.16, 0.9, x, 1.45, 0.1, C.white, { r: 0.03, rough: 0.25 }));
      cyl(g, 0.045, 0.06, 0.42, 0.08, 1.6, -0.42, C.brass, brass);
      tor(g, 0.16, 0.036, 0.08, 2.02, -0.26, C.brass, { ...brass, arc: PI, rot: [0, PI / 2, 0] });
      [-0.15, 0.31].forEach((x) => { cyl(g, 0.035, 0.045, 0.1, x, 1.6, -0.42, C.brass, brass); box(g, 0.14, 0.035, 0.035, x, 1.69, -0.42, C.brass, brass); });
      p.water = cyl(g, 0.03, 0.035, 0.52, 0.08, 1.49, -0.1, '#a9dcf0', { opacity: 0.75, rough: 0.1 });
      p.pool = box(g, 1.08, 0.05, 0.8, 0.08, 1.48, 0.12, '#a9dcf0', { opacity: 0.7, rough: 0.05, r: 0.01 });
      p.suds = [[0.3, 0.3], [0.42, 0.2], [0.35, 0.12], [-0.2, 0.3], [-0.1, 0.38]].map(([x, z], i) => ball(g, 0.06 + (i % 3) * 0.02, x, 1.53, z, '#ffffff', { rough: 0.3 }));
    },
    tick(p, t, k) {
      p.water.visible = p.pool.visible = k > 0.05;
      p.water.scale.x = p.water.scale.z = k * (1 + sin(t * 30) * 0.08);
      p.suds.forEach((s, i) => { s.visible = k > 0.3; s.position.y = 1.53 + sin(t * 2 + i) * 0.012; });
    },
  },
  { id: 'counter', name: 'Counter', cat: 'kitchen', kind: 'floor', hugsWall: true, size: [1.5, 1.6, 1.25], count: 3, surfaces: [[0, 0, 1.5, 1.25, 1.6]], build: (g) => baseCabinet(g, 1.5) },
  { id: 'drawers', name: 'Drawers', cat: 'kitchen', kind: 'floor', hugsWall: true, size: [1.5, 1.6, 1.25], surfaces: [[0, 0, 1.5, 1.25, 1.6]], build: (g) => baseCabinet(g, 1.5, { drawers: 3 }) },
  {
    id: 'island', name: 'Cooking island', cat: 'kitchen', kind: 'floor', size: [3.5, 1.6, 1.75], surfaces: [[0, 0, 3.5, 1.75, 1.6]],
    build(g) {
      box(g, 3.1, 0.14, 1.2, 0, 0, 0, C.dark);
      box(g, 3.25, 1.32, 1.35, 0, 0.12, 0, C.redD, { r: 0.03 });
      box(g, 3.5, 0.17, 1.75, 0, 1.43, 0, C.wood, { r: 0.05, rough: 0.5 });
      for (let i = 0; i < 6; i++) box(g, 3.44, 0.012, 0.02, 0, 1.592, -0.7 + i * 0.28, C.woodD, { r: 0.004, shadow: false });
      for (let i = 0; i < 3; i++) {
        const x = -1.04 + i * 1.04;
        [1, -1].forEach((k) => { box(g, 0.96, 1.14, 0.05, x, 0.2, k * 0.68, C.red, { r: 0.025 }); box(g, 0.74, 0.92, 0.03, x, 0.31, k * 0.7, C.redD, { r: 0.015 }); });
      }
      [1, -1].forEach((k) => box(g, 0.05, 1.14, 1.2, k * 1.63, 0.2, 0, C.red, { r: 0.025 }));
      cap(g, 0.025, 0.8, 1.71, 1.15, 0, C.brass, { ...brass, rot: [PI / 2, 0, 0] });
      box(g, 0.03, 0.55, 0.5, 1.71, 0.6, 0.05, C.white, { r: 0.014, rough: 1 });
      box(g, 0.035, 0.06, 0.505, 1.711, 0.7, 0.05, C.green, { r: 0.01 });
    },
  },
  {
    id: 'stool', name: 'Bar stool', cat: 'kitchen', kind: 'floor', size: [0.75, 1.1, 0.75], count: 3, surfaces: [[0, 0, 0.75, 0.75, 1.1]],
    build(g) {
      ring(4, (a) => cyl(g, 0.04, 0.045, 0.98, cos(a) * 0.23, 0, sin(a) * 0.23, C.wood, { rot: [sin(a) * 0.09, 0, -cos(a) * 0.09] }), PI / 4);
      tor(g, 0.25, 0.022, 0, 0.35, 0, C.brass, { ...brass, rot: [PI / 2, 0, 0] });
      cyl(g, 0.36, 0.34, 0.08, 0, 0.94, 0, C.wood); cyl(g, 0.33, 0.35, 0.09, 0, 1.01, 0, C.red, { rough: 0.95 });
    },
  },
  {
    id: 'rack', name: "Baker's rack", cat: 'kitchen', kind: 'floor', hugsWall: true, size: [1.75, 3, 1],
    surfaces: [[0, 0, 1.55, 0.9, 0.3, 0.8], [0, 0, 1.55, 0.9, 1.2, 0.8], [0, 0, 1.55, 0.9, 2.1, 0.78], [0, 0, 1.75, 1, 3]],
    build(g) {
      [[-1, -1], [1, -1], [-1, 1], [1, 1]].forEach(([x, z]) => box(g, 0.09, 2.95, 0.09, x * 0.82, 0, z * 0.44, C.dark, { r: 0.02 }));
      [0.22, 1.12, 2.02, 2.92].forEach((y) => box(g, 1.74, 0.08, 0.98, 0, y, 0, C.woodL, { r: 0.02 }));
      [-1, 1].forEach((k) => box(g, 0.03, 0.05, 2.5, k * 0.82, 1.55, 0, C.dark, { rot: [1.22, 0, 0], s: [1, 1, 0.38] }));
    },
  },
  {
    id: 'kettle', name: 'Kettle', cat: 'kitchen', kind: 'small', size: [0.65, 0.62, 0.5],
    build(g) {
      lathe(g, [[0, 0], [0.24, 0], [0.25, 0.05], [0.22, 0.24], [0.12, 0.35], [0, 0.36]], 0, 0, 0, C.blue, { rough: 0.25 });
      ball(g, 0.04, 0, 0.39, 0, C.dark);
      cyl(g, 0.03, 0.055, 0.24, 0.23, 0.14, 0, C.blue, { rot: [0, 0, -0.8], rough: 0.25 });
      tor(g, 0.19, 0.025, 0, 0.36, 0, C.wood, { arc: PI });
    },
  },
  {
    id: 'toaster', name: 'Toaster', cat: 'kitchen', kind: 'small', size: [0.7, 0.62, 0.45], act: ['Toast', 'Pop down'],
    build(g, p) {
      p.t = [-0.08, 0.08].map((z) => box(g, 0.34, 0.32, 0.07, 0, 0.12, z, '#e2a85c', { r: 0.03 }));
      box(g, 0.62, 0.4, 0.38, 0, 0.03, 0, C.pink, { r: 0.12, rough: 0.3 });
      box(g, 0.56, 0.05, 0.32, 0, 0, 0, C.dark); [-0.08, 0.08].forEach((z) => box(g, 0.42, 0.012, 0.09, 0, 0.425, z, C.dark, { r: 0.004 }));
      box(g, 0.05, 0.05, 0.1, 0.32, 0.26, 0, C.dark, { r: 0.02 });
    },
    tick(p, t, k) { p.t.forEach((m) => { m.position.y = 0.26 + k * 0.18; }); },
  },
  {
    id: 'coffee', name: 'Coffee machine', cat: 'kitchen', kind: 'small', size: [0.7, 0.85, 0.7],
    build(g) {
      box(g, 0.64, 0.1, 0.64, 0, 0, 0, C.dark); box(g, 0.64, 0.75, 0.28, 0, 0.08, -0.18, C.steel, { ...metal, r: 0.06 });
      box(g, 0.64, 0.24, 0.62, 0, 0.58, 0, C.steel, { ...metal, r: 0.07 }); cyl(g, 0.08, 0.07, 0.09, 0, 0.5, 0.13, C.dark);
      box(g, 0.07, 0.05, 0.2, 0, 0.52, 0.22, C.woodD); mug(g, C.red, 0, 0.1, 0.13);
      ball(g, 0.03, 0.18, 0.7, 0.32, C.red); ball(g, 0.03, 0.08, 0.7, 0.32, C.green);
    },
  },
  {
    id: 'plates', name: 'Plates & mugs', cat: 'kitchen', kind: 'small', size: [0.95, 0.4, 0.5],
    build(g) {
      for (let i = 0; i < 5; i++) cyl(g, 0.23, 0.15, 0.045, -0.23, i * 0.045, 0, i % 2 ? C.blue : C.white, { rough: 0.3 });
      mug(g, C.green, 0.24, 0, 0.08); mug(g, C.yolk, 0.22, 0, -0.12);
    },
  },
  {
    id: 'pot', name: 'Soup pot', cat: 'kitchen', kind: 'small', size: [0.75, 0.6, 0.55], act: ['Simmer', 'Cool down'],
    build(g, p) {
      cyl(g, 0.25, 0.23, 0.32, 0, 0, 0, C.red, { rough: 0.3 });
      [-1, 1].forEach((k) => tor(g, 0.06, 0.02, k * 0.27, 0.24, 0, C.redD, { rot: [PI / 2, 0, 0] }));
      p.lid = group(g, 0, 0.32, 0); lathe(p.lid, [[0.26, 0], [0.25, 0.03], [0.12, 0.08], [0, 0.09]], 0, 0, 0, C.red, { rough: 0.3 }); ball(p.lid, 0.04, 0, 0.12, 0, C.brass, brass);
      p.puffs = [0, 1, 2].map(() => ball(g, 0.07, 0, 0.5, 0, '#ffffff', { opacity: 0.45 }));
    },
    tick(p, t, k) {
      p.lid.position.y = 0.32 + k * abs(sin(t * 9)) * 0.03; p.lid.rotation.z = k * sin(t * 11) * 0.05;
      p.puffs.forEach((s, i) => { const f = (t * 0.5 + i / 3) % 1; s.visible = k > 0.1; s.position.set(sin(t + i * 2) * 0.08, 0.45 + f * 0.7 * k, 0); s.scale.setScalar(0.09 * sin(f * PI) * k + 0.001); });
    },
  },
  {
    id: 'plant', name: 'Potted herb', cat: 'kitchen', kind: 'small', size: [0.55, 0.65, 0.55],
    build(g) {
      cyl(g, 0.17, 0.12, 0.24, 0, 0, 0, C.wood); cyl(g, 0.15, 0.15, 0.02, 0, 0.23, 0, C.choc);
      ring(9, (a, i) => ball(g, 0.1, cos(a) * 0.13, 0.36 + (i % 3) * 0.08, sin(a) * 0.13, i % 2 ? '#6aa35b' : '#7fb869', { s: [1, 0.7, 1] })); ball(g, 0.11, 0, 0.53, 0, '#7fb869');
    },
  },
  {
    id: 'rug', name: 'Festive rug', cat: 'kitchen', kind: 'rug', size: [4, 0.04, 2.5],
    build(g) {
      box(g, 4, 0.025, 2.5, 0, 0, 0, C.redD, { r: 0.012, rough: 1 }); box(g, 3.7, 0.03, 2.2, 0, 0, 0, C.cream, { r: 0.012, rough: 1 });
      box(g, 3.5, 0.035, 2, 0, 0, 0, C.red, { r: 0.012, rough: 1 });
      for (let i = 0; i < 5; i++) box(g, 0.32, 0.038, 0.32, -1.3 + i * 0.65, 0, 0, C.cream, { r: 0.012, rough: 1, rot: [0, PI / 4, 0] });
    },
  },

  /* ===== BAKING ===== */
  {
    id: 'mixer', name: 'Stand mixer', cat: 'baking', kind: 'small', size: [0.6, 0.98, 0.95], act: ['Mix', 'Stop'],
    build(g, p) {
      const m = '#8fd0bd';
      box(g, 0.46, 0.1, 0.85, 0, 0, 0, m, { r: 0.05, rough: 0.3 }); box(g, 0.26, 0.6, 0.24, 0, 0.05, -0.28, m, { r: 0.1, rough: 0.3 });
      cap(g, 0.16, 0.45, 0, 0.77, -0.01, m, { rot: [PI / 2, 0, 0], rough: 0.3 }); cyl(g, 0.09, 0.09, 0.06, 0, 0.74, 0.39, C.steel, { rot: [PI / 2, 0, 0], ...metal });
      ball(g, 0.04, 0.16, 0.76, -0.15, C.dark);
      p.w = group(g, 0, 0, 0.18); cyl(p.w, 0.025, 0.025, 0.28, 0, 0.36, 0, C.steel, metal);
      [0, 1].forEach((i) => tor(p.w, 0.075, 0.012, 0, 0.33, 0, C.steel, { ...metal, rot: [0, i * PI / 2, 0], s: [1, 1.4, 1] }));
      lathe(g, [[0.08, 0], [0.14, 0.02], [0.22, 0.14], [0.24, 0.3], [0.25, 0.31]], 0, 0.1, 0.18, C.steel, metal);
      cyl(g, 0.21, 0.2, 0.02, 0, 0.29, 0.18, C.dough);
    },
    tick(p, t, k) { p.a = (p.a || 0) + k * 0.35; p.w.rotation.y = p.a; },
  },
  {
    id: 'bowl', name: 'Batter bowl', cat: 'baking', kind: 'small', size: [0.65, 0.56, 0.65],
    build(g) {
      lathe(g, [[0, 0.01], [0.13, 0], [0.15, 0.03], [0.27, 0.18], [0.31, 0.32], [0.32, 0.33]], 0, 0, 0, C.blue, { rough: 0.3 });
      cyl(g, 0.28, 0.25, 0.03, 0, 0.23, 0, C.dough); ball(g, 0.1, 0.03, 0.26, 0.02, C.dough, { s: [1, 0.5, 1] });
      cyl(g, 0.02, 0.025, 0.42, -0.1, 0.17, -0.05, C.wood, { rot: [0.2, 0, 0.45] });
    },
  },
  {
    id: 'dough', name: 'Dough & rolling pin', cat: 'baking', kind: 'small', size: [1.25, 0.24, 0.8],
    build(g) {
      box(g, 1.2, 0.05, 0.76, 0, 0, 0, C.woodL, { r: 0.02 }); cyl(g, 0.28, 0.3, 0.04, -0.2, 0.05, 0.02, C.dough, { s: [1.2, 1, 1] });
      cyl(g, 0.075, 0.075, 0.62, 0.36, -0.17, 0, C.wood, { rot: [PI / 2, 0, 0] }); [-1, 1].forEach((k) => cap(g, 0.03, 0.06, 0.36, 0.14, k * 0.33, C.red, { rot: [PI / 2, 0, 0] }));
      ball(g, 0.035, -0.3, 0.09, 0.1, C.white, { s: [2, 0.2, 1.4] });
    },
  },
  {
    id: 'flour', name: 'Flour sack', cat: 'baking', kind: 'small', size: [0.5, 0.75, 0.4],
    build(g) {
      box(g, 0.46, 0.55, 0.34, 0, 0, 0, '#f1e3c6', { r: 0.11, rough: 1 }); box(g, 0.4, 0.14, 0.2, 0, 0.52, 0, '#e6d3ae', { r: 0.06, rough: 1 });
      box(g, 0.3, 0.24, 0.02, 0, 0.16, 0.168, C.red, { r: 0.008 }); [-0.06, 0, 0.06].forEach((x) => ball(g, 0.025, x, 0.3, 0.182, C.dough, { s: [0.7, 1.6, 0.4] }));
      box(g, 0.02, 0.12, 0.015, 0, 0.18, 0.178, C.dough, { r: 0.004 });
    },
  },
  {
    id: 'jars', name: 'Sugar & cocoa jars', cat: 'baking', kind: 'small', size: [0.95, 0.55, 0.36],
    build(g) {
      [[-0.3, C.white, 0.34], [0, C.choc, 0.28], [0.3, C.pink, 0.22]].forEach(([x, c, h]) => {
        cyl(g, 0.12, 0.12, h, x, 0.02, 0, c, { rough: 1 }); cyl(g, 0.14, 0.14, 0.4, x, 0, 0, '#dff1f4', { opacity: 0.32, rough: 0.05 });
        cyl(g, 0.13, 0.145, 0.06, x, 0.4, 0, C.wood); ball(g, 0.035, x, 0.48, 0, C.wood);
      });
    },
  },
  {
    id: 'eggs', name: 'Egg carton', cat: 'baking', kind: 'small', size: [0.75, 0.25, 0.5],
    build(g) {
      box(g, 0.72, 0.1, 0.46, 0, 0, 0, '#a9b7c4', { r: 0.04, rough: 1 });
      for (let i = 0; i < 8; i++) if (i !== 6) ball(g, 0.075, -0.255 + (i % 4) * 0.17, 0.135, i < 4 ? -0.1 : 0.1, i % 3 ? '#f2cfa4' : C.white, { s: [1, 1.25, 1], rough: 0.5 });
    },
  },
  {
    id: 'milk', name: 'Milk & butter', cat: 'baking', kind: 'small', size: [0.8, 0.62, 0.4],
    build(g) {
      lathe(g, [[0, 0], [0.12, 0], [0.13, 0.03], [0.13, 0.32], [0.06, 0.45], [0.065, 0.54], [0, 0.54]], -0.25, 0, 0, C.white, { rough: 0.2 }); cyl(g, 0.07, 0.07, 0.05, -0.25, 0.54, 0, C.red);
      box(g, 0.44, 0.04, 0.28, 0.15, 0, 0, C.blue, { rough: 0.3 }); box(g, 0.28, 0.14, 0.15, 0.13, 0.04, 0, '#fbdc74', { r: 0.02 }); box(g, 0.03, 0.14, 0.15, 0.31, 0.04, 0, '#fbdc74', { r: 0.01, rot: [0, 0, -0.35] });
    },
  },
  {
    id: 'cookies', name: 'Tray of cookies', cat: 'baking', kind: 'small', size: [1.05, 0.16, 0.7],
    build(g) {
      box(g, 1.02, 0.04, 0.68, 0, 0, 0, '#8d949c', { ...metal, r: 0.02 }); box(g, 0.92, 0.012, 0.58, 0, 0.036, 0, C.cream, { r: 0.004 });
      for (let i = 0; i < 12; i++) cookie(g, -0.345 + (i % 4) * 0.23, 0.045, -0.2 + ((i / 4) | 0) * 0.2, 0.9);
    },
  },
  {
    id: 'gingers', name: 'Gingerbread bakes', cat: 'baking', kind: 'small', size: [0.85, 0.46, 0.4],
    build(g) { box(g, 0.82, 0.05, 0.36, 0, 0, 0, C.green, { r: 0.02 }); [-0.25, 0, 0.25].forEach((x, i) => gingerMan(g, x, 0.04, i % 2 ? 0.06 : -0.04)); },
  },
  {
    id: 'cupcakes', name: 'Cupcakes', cat: 'baking', kind: 'small', size: [0.85, 0.42, 0.6],
    build(g) {
      box(g, 0.82, 0.04, 0.56, 0, 0, 0, C.white, { r: 0.015 });
      for (let i = 0; i < 6; i++) {
        const x = -0.25 + (i % 3) * 0.25, z = i < 3 ? -0.13 : 0.13, c = [C.pink, C.white, '#b7dcc4'][i % 3];
        cyl(g, 0.095, 0.07, 0.12, x, 0.04, z, C.choc, { seg: 14 }); ball(g, 0.1, x, 0.18, z, c, { s: [1, 0.6, 1] }); ball(g, 0.07, x, 0.235, z, c, { s: [1, 0.6, 1] }); ball(g, 0.033, x, 0.29, z, C.red);
      }
    },
  },
  {
    id: 'cake', name: 'Strawberry cake', cat: 'baking', kind: 'small', size: [0.8, 0.95, 0.8],
    build(g) {
      cyl(g, 0.16, 0.2, 0.04, 0, 0, 0, C.white); cyl(g, 0.05, 0.07, 0.16, 0, 0.03, 0, C.white); cyl(g, 0.39, 0.37, 0.04, 0, 0.18, 0, C.white, { rough: 0.3 });
      cyl(g, 0.31, 0.31, 0.13, 0, 0.22, 0, '#e8b36c'); cyl(g, 0.32, 0.32, 0.05, 0, 0.34, 0, C.white); cyl(g, 0.31, 0.31, 0.12, 0, 0.38, 0, '#e8b36c'); cyl(g, 0.325, 0.325, 0.09, 0, 0.49, 0, C.pink);
      ring(8, (a) => ball(g, 0.05, cos(a) * 0.29, 0.49, sin(a) * 0.29, C.pink, { s: [1, 1.5, 1] }));
      ring(8, (a) => { ball(g, 0.05, cos(a) * 0.23, 0.61, sin(a) * 0.23, C.white, { s: [1, 0.7, 1] }); ball(g, 0.045, cos(a) * 0.23, 0.66, sin(a) * 0.23, C.red, { s: [1, 1.2, 1] }); });
      ball(g, 0.08, 0, 0.64, 0, C.red, { s: [1, 1.2, 1] }); ball(g, 0.05, 0, 0.73, 0, C.green, { s: [1.3, 0.3, 1.3] });
    },
  },
  {
    id: 'pie', name: 'Apple pie', cat: 'baking', kind: 'small', size: [0.75, 0.3, 0.75],
    build(g) {
      cyl(g, 0.35, 0.27, 0.13, 0, 0, 0, C.blue, { rough: 0.3 }); cyl(g, 0.31, 0.31, 0.03, 0, 0.12, 0, '#c9702f');
      [-0.18, -0.06, 0.06, 0.18].forEach((v) => { const l = 2 * Math.sqrt(0.09 - v * v); box(g, l, 0.035, 0.065, 0, 0.14, v, '#e9b56b', { r: 0.015 }); box(g, 0.065, 0.035, l, v, 0.155, 0, '#e9b56b', { r: 0.015 }); });
      ring(18, (a) => ball(g, 0.055, cos(a) * 0.31, 0.15, sin(a) * 0.31, '#e0a457', { s: [1, 0.8, 1] }));
    },
  },
  {
    id: 'bread', name: 'Fresh bread', cat: 'baking', kind: 'small', size: [1, 0.4, 0.55],
    build(g) {
      box(g, 0.96, 0.05, 0.5, 0, 0, 0, C.woodD, { r: 0.02 }); cap(g, 0.16, 0.36, -0.06, 0.19, 0, '#cb8a45', { rot: [0, 0, PI / 2], s: [1, 1, 1.1], rough: 0.9 });
      [-0.2, -0.06, 0.08].forEach((x) => cap(g, 0.02, 0.14, x, 0.342, 0, C.dough, { rot: [PI / 2, 0, 0.5] })); [0.28, 0.35].forEach((x) => cyl(g, 0.14, 0.14, 0.035, x, 0.17, 0, C.dough, { rot: [0, 0, 1.3] }));
    },
  },
  {
    id: 'scale', name: 'Kitchen scale', cat: 'baking', kind: 'small', size: [0.55, 0.65, 0.5],
    build(g) {
      box(g, 0.44, 0.36, 0.34, 0, 0, 0, C.yolk, { r: 0.09, rough: 0.35 }); cyl(g, 0.13, 0.13, 0.03, 0, 0.16, 0.17, C.white, { rot: [PI / 2, 0, 0] }); box(g, 0.015, 0.1, 0.012, 0.02, 0.18, 0.192, C.red, { r: 0.004, rot: [0, 0, -0.5] });
      cyl(g, 0.03, 0.03, 0.07, 0, 0.35, 0, C.steel, metal); lathe(g, [[0, 0.02], [0.13, 0], [0.24, 0.1], [0.245, 0.11]], 0, 0.42, 0, C.steel, metal); ball(g, 0.16, 0, 0.5, 0, C.white, { s: [1, 0.55, 1], rough: 1 });
    },
  },
  {
    id: 'utensils', name: 'Whisks & spoons', cat: 'baking', kind: 'small', size: [0.55, 0.98, 0.45],
    build(g) {
      cyl(g, 0.16, 0.14, 0.32, 0, 0, 0, C.cream, { rough: 0.4 }); cyl(g, 0.163, 0.158, 0.06, 0, 0.2, 0, C.green);
      cyl(g, 0.016, 0.016, 0.5, 0.06, 0.2, 0.04, C.wood, { rot: [0.1, 0, -0.16] }); ball(g, 0.065, 0.12, 0.74, 0.07, C.wood, { s: [1, 1.4, 0.4] });
      cyl(g, 0.016, 0.016, 0.45, -0.07, 0.2, 0.03, C.red, { rot: [0.1, 0, 0.2] }); box(g, 0.12, 0.2, 0.03, -0.14, 0.62, 0.05, C.red, { r: 0.014, rot: [0, 0, 0.2] });
      cyl(g, 0.016, 0.016, 0.4, 0, 0.2, -0.06, C.steel, { ...metal, rot: [-0.1, 0, 0] }); [0, 1, 2].forEach((i) => tor(g, 0.07, 0.009, 0, 0.72, -0.1, C.steel, { ...metal, rot: [0, i * PI / 3, 0], s: [1, 1.8, 1] }));
    },
  },
  {
    id: 'muffins', name: 'Muffin tin', cat: 'baking', kind: 'small', size: [0.9, 0.26, 0.62],
    build(g) {
      box(g, 0.87, 0.09, 0.6, 0, 0, 0, '#7d8590', { ...metal, r: 0.03 });
      for (let i = 0; i < 6; i++) { const x = -0.27 + (i % 3) * 0.27, z = i < 3 ? -0.14 : 0.14; ball(g, 0.115, x, 0.12, z, i % 2 ? '#d99a52' : '#8a5735', { s: [1, 0.85, 1], rough: 0.95 }); [0, 2, 4].forEach((a) => ball(g, 0.018, x + cos(a) * 0.05, 0.205, z + sin(a) * 0.05, i % 2 ? '#4e6fae' : C.dough)); }
    },
  },
  {
    id: 'icing', name: 'Icing & sprinkles', cat: 'baking', kind: 'small', size: [0.85, 0.36, 0.45],
    build(g) {
      cyl(g, 0.12, 0.03, 0.4, -0.18, -0.09, 0.04, C.pink, { rot: [0, 0.3, 1.45], rough: 0.8 }); cyl(g, 0.032, 0.012, 0.08, 0.06, 0.05, -0.03, C.steel, { ...metal, rot: [0, 0.3, 1.45] });
      [[0.18, C.green], [0.34, C.red]].forEach(([x, c], i) => { cyl(g, 0.07, 0.07, 0.22, x, 0, i ? 0.06 : -0.08, c); cyl(g, 0.06, 0.073, 0.07, x, 0.22, i ? 0.06 : -0.08, C.white); });
      ring(7, (a, i) => ball(g, 0.014, 0.12 + cos(a) * 0.1, 0.014, 0.14 + sin(a) * 0.05, [C.red, C.yolk, C.green, C.blue][i % 4]));
    },
  },
  {
    id: 'honey', name: 'Honey pot', cat: 'baking', kind: 'small', size: [0.6, 0.72, 0.6],
    build(g) {
      lathe(g, [[0, 0], [0.18, 0], [0.26, 0.12], [0.26, 0.26], [0.19, 0.38], [0.21, 0.42], [0.16, 0.42]], 0, 0, 0, C.wood, { rough: 0.45 }); cyl(g, 0.18, 0.18, 0.02, 0, 0.39, 0, C.honey, { rough: 0.15 });
      ball(g, 0.05, 0.17, 0.36, 0.13, C.honey, { s: [1, 2.2, 0.8], rough: 0.15 }); box(g, 0.26, 0.14, 0.03, 0, 0.12, 0.25, C.cream, { r: 0.012 }); ball(g, 0.035, 0, 0.19, 0.27, C.honey);
      cyl(g, 0.015, 0.015, 0.4, -0.08, 0.3, 0, C.woodL, { rot: [0, 0, 0.3] });
    },
  },
  {
    id: 'book', name: 'Recipe book', cat: 'baking', kind: 'small', size: [0.8, 0.55, 0.45],
    build(g) {
      const b = group(g, 0, 0.04, 0.02); b.rotation.x = -0.42;
      box(b, 0.76, 0.46, 0.03, 0, 0, 0, C.redD, { r: 0.012 }); [-1, 1].forEach((k) => { box(b, 0.34, 0.41, 0.03, k * 0.18, 0.025, 0.02, C.white, { r: 0.012, rot: [0, -k * 0.08, 0] }); for (let i = 0; i < 4; i++) if (k > 0 || i > 1) box(b, 0.22, 0.012, 0.006, k * 0.18, 0.09 + (3 - i) * 0.065, 0.042, '#b9a994', { r: 0.002 }); });
      cyl(b, 0.07, 0.07, 0.01, -0.18, 0.31, 0.034, C.cookie, { rot: [PI / 2, 0, 0] });
      box(g, 0.6, 0.05, 0.36, 0, 0, 0, C.wood, { r: 0.02 });
    },
  },

  /* ===== BEARS ===== */
  {
    id: 'chef', name: 'Chef Bruno', cat: 'bears', kind: 'floor', size: [1.75, 2.95, 1.5], ...waves,
    build(g, p) {
      bear(g, p, { s: 1.15, fur: '#a56a3f', light: '#ecc99a' });
      lathe(p.head, [[0.27, 0], [0.27, 0.16], [0.36, 0.24], [0.38, 0.36], [0.28, 0.45], [0, 0.48]], 0, 0.36, -0.03, C.white, { rough: 1 });
      box(p.body, 0.62, 0.62, 0.08, 0, 0.42, 0.47, C.white, { r: 0.035, rough: 1 }); box(p.body, 0.36, 0.3, 0.06, 0, 1.0, 0.43, C.white, { r: 0.028, rough: 1, rot: [-0.3, 0, 0] });
      tor(p.body, 0.5, 0.03, 0, 0.88, 0, C.red, { rot: [PI / 2, 0, 0], s: [1.03, 0.95, 1] }); box(p.body, 0.26, 0.18, 0.03, 0, 0.55, 0.52, C.red, { r: 0.014 });
      cyl(p.armL, 0.022, 0.022, 0.5, -0.05, -0.5, 0.2, C.wood, { rot: [0.9, 0, 0] }); ball(p.armL, 0.09, -0.05, -0.08, 0.42, C.wood, { s: [1, 1.3, 0.5] });
    },
  },
  {
    id: 'mama', name: 'Mama Hazel', cat: 'bears', kind: 'floor', size: [1.75, 2.45, 1.5], ...waves,
    build(g, p) {
      bear(g, p, { s: 1.08, fur: '#c98a4e', light: '#f6dcb0' }); scarf(p.body, C.green, C.cream);
      [-1, 1].forEach((k) => ball(p.head, 0.12, 0.3 + k * 0.1, 0.44, 0.12, C.red, { s: [1, 0.75, 0.5], rot: [0, 0, k * 0.4] })); ball(p.head, 0.05, 0.3, 0.44, 0.17, C.redD);
      const m = group(p.armL, -0.05, -0.5, 0.2); m.rotation.x = 0.35; mug(m, C.red); [0, 1].forEach((i) => box(m, 0.07, 0.06, 0.07, i * 0.07 - 0.03, 0.23, i * 0.05 - 0.02, C.white));
    },
  },
  {
    id: 'polar', name: 'Polar Nico', cat: 'bears', kind: 'floor', size: [1.75, 2.75, 1.5], ...waves,
    build(g, p) { bear(g, p, { s: 1.12, fur: '#f4f3ee', light: '#ffffff' }); santaHat(p.head); scarf(p.body, C.red, C.white); },
  },
  {
    id: 'panda', name: 'Panda Mei', cat: 'bears', kind: 'floor', size: [1.5, 2.1, 1.5], ...waves,
    build(g, p) {
      p.earC = '#38343c'; bear(g, p, { s: 0.95, fur: '#f7f4ee', light: '#ffffff' });
      [p.armL, p.armR].forEach((a) => a.children.forEach((m) => { m.material = p.head.children[0].material === m.material ? m.material.clone() : m.material; m.material.color.set('#38343c'); }));
      tor(p.body, 0.31, 0.07, 0, 1.2, 0.04, C.pink, { rot: [PI / 2, 0, 0], rough: 1 }); [-1, 1].forEach((k) => ball(p.body, 0.11, k * 0.12, 1.13, 0.42, C.pink, { s: [1.1, 0.8, 0.5], rot: [0, 0, k * 0.4] })); ball(p.body, 0.05, 0, 1.13, 0.46, C.red);
    },
  },
  {
    id: 'cubA', name: 'Cub Pip', cat: 'bears', kind: 'small', size: [0.75, 1.1, 0.75], ...waves,
    build(g, p) { const c = group(g, 0, 0, -0.1); bear(c, p, { s: 0.52, fur: '#dba05c', light: '#fbe5bf', sit: true }); santaHat(p.head, 1); },
  },
  {
    id: 'cubB', name: 'Cub Coco', cat: 'bears', kind: 'small', size: [0.75, 1, 0.75], ...waves,
    build(g, p) {
      const c = group(g, 0, 0, -0.1); bear(c, p, { s: 0.52, fur: '#7d4e33', light: '#dcb488', sit: true });
      tor(p.body, 0.3, 0.08, 0, 1.2, 0.04, C.yolk, { rot: [PI / 2, 0, 0], rough: 1 }); const k = group(p.armL, -0.05, -0.45, 0.2); cyl(k, 0.17, 0.17, 0.06, 0, 0, 0, C.cookie, { rot: [1.2, 0, 0] });
    },
  },
  {
    id: 'cubC', name: 'Cub Snowy', cat: 'bears', kind: 'small', size: [0.75, 1, 0.75], ...waves,
    build(g, p) { const c = group(g, 0, 0, -0.1); bear(c, p, { s: 0.52, fur: '#f4f3ee', light: '#ffffff', sit: true }); scarf(p.body, C.blue, C.white); },
  },

  /* ===== CHRISTMAS ===== */
  {
    id: 'tree', name: 'Christmas tree', cat: 'christmas', kind: 'floor', size: [2.5, 4.7, 2.5], on: true, act: ['Lights on', 'Lights off'], light: { y: 1.9, z: 2.3, color: '#ffc46b', power: 11 },
    build(g, p) {
      cyl(g, 0.45, 0.36, 0.45, 0, 0, 0, C.wood); tor(g, 0.44, 0.04, 0, 0.42, 0, C.brass, { ...brass, rot: [PI / 2, 0, 0] }); cyl(g, 0.13, 0.15, 0.5, 0, 0.35, 0, C.woodD);
      const tiers = [[1.2, 1.35, 0.65], [1.0, 1.25, 1.35], [0.78, 1.15, 2.05], [0.54, 1.05, 2.75]];
      const colors = ['#ffd36b', '#ff7a6b', '#8fd3ff', '#ffe9b8'];
      p.l = colors.map(() => []);
      tiers.forEach(([R, h, y], n) => {
        cyl(g, 0.06, R, h, 0, y, 0, n % 2 ? '#3f8a5c' : C.greenD, { seg: 14, flat: true, rough: 0.95, rot: [0, n * 0.3, 0] });
        ring(14, (a) => ball(g, R * 0.17, cos(a) * R * 0.86, y + 0.05, sin(a) * R * 0.86, n % 2 ? '#3f8a5c' : C.greenD, { s: [1, 0.55, 1], rough: 1 }), n * 0.3);
        const on = (f) => R + (0.06 - R) * f;
        ring(9 - n, (a, i) => { const f = 0.12 + (i % 3) * 0.13, q = on(f) + 0.04; ball(g, 0.095, cos(a) * q, y + h * f, sin(a) * q, [C.red, C.brass, '#e9eef2', C.blue][i % 4], { rough: 0.2, metal: 0.25 }); }, n);
        ring(12 - n * 2, (a, i) => { const f = 0.08 + (i % 4) * 0.12, q = on(f) + 0.03, c = i % 4; p.l[c].push(ball(g, 0.045, cos(a) * q, y + h * f, sin(a) * q, colors[c], { own: true, glow: 1, shadow: false })); }, n + 0.35);
      });
      // each colour shares one material so a whole string twinkles together
      p.m = p.l.map((l) => { l.forEach((m) => { m.material = l[0].material; }); return l[0].material; });
      const star = group(g, 0, 4.12, 0); p.star = ball(star, 0.14, 0, 0, 0, '#ffd257', { own: true, glow: 1 });
      ring(5, (a) => cyl(star, 0.005, 0.1, 0.27, cos(a) * 0.19, sin(a) * 0.19 - 0.135, 0, '#ffd257', { mat: p.star.material, rot: [0, 0, a - PI / 2], seg: 8 }), PI / 2);
      star.rotation.y = PI / 4; star.scale.setScalar(1.15);
    },
    tick(p, t, k) { p.m.forEach((m, i) => { m.emissiveIntensity = k * (0.9 + 0.8 * sin(t * 2.2 + i * 1.6)) + 0.05; }); p.star.material.emissiveIntensity = 0.1 + k * 0.7; },
  },
  { id: 'giftA', name: 'Big red gift', cat: 'christmas', kind: 'small', size: [0.85, 0.85, 0.85], build: gift(0.8, 0.82, 0.8, C.red, C.yolk) },
  { id: 'giftB', name: 'Long green gift', cat: 'christmas', kind: 'small', size: [1.05, 0.55, 0.6], build: gift(1, 0.52, 0.56, C.green, C.white) },
  { id: 'giftC', name: 'Little blue gifts', cat: 'christmas', kind: 'small', size: [0.55, 0.6, 0.55], count: 2, build: gift(0.5, 0.56, 0.5, C.blue, C.red) },
  {
    id: 'house', name: 'Gingerbread house', cat: 'christmas', kind: 'small', size: [1.1, 1.05, 0.95], act: ['Light up', 'Lights off'], light: { y: 0.4, z: 0.6, color: '#ffbf66', power: 2 },
    build(g, p) {
      box(g, 1.08, 0.05, 0.92, 0, 0, 0, C.white, { r: 0.02 }); box(g, 0.66, 0.42, 0.56, 0, 0.05, 0, '#b8733a', { r: 0.02 });
      cyl(g, 0.02, 0.47, 0.33, 0, 0.46, 0, '#b8733a', { seg: 4, rot: [0, PI / 4, 0], s: [1, 1, 0.82] });
      [-1, 1].forEach((k) => { box(g, 0.56, 0.05, 0.74, k * 0.2, 0.62, 0, C.choc, { r: 0.02, rot: [0, 0, -k * 0.72] }); for (let i = 0; i < 9; i++) ball(g, 0.036, k * (0.06 + (i % 3) * 0.14), 0.8 - (i % 3) * 0.123, -0.25 + ((i / 3) | 0) * 0.25, [C.red, C.green, C.yolk][i % 3]); });
      for (let i = 0; i < 6; i++) ball(g, 0.045, 0, 0.83, -0.3 + i * 0.12, C.white);
      box(g, 0.16, 0.26, 0.03, 0, 0.05, 0.285, C.red, { r: 0.014 }); p.w = [-0.21, 0.21].map((x) => box(g, 0.13, 0.13, 0.02, x, 0.2, 0.285, '#ffd98a', { own: true, glow: 0.01, r: 0.008 }));
      box(g, 0.12, 0.26, 0.12, 0.2, 0.68, -0.15, '#b8733a', { r: 0.02 }); ball(g, 0.08, 0.2, 0.95, -0.15, C.white, { s: [1, 0.5, 1] }); cyl(g, 0, 0.12, 0.3, -0.42, 0.05, 0.27, C.green, { seg: 10 }); ball(g, 0.05, 0.42, 0.09, 0.3, C.red);
    },
    tick(p, t, k) { p.w.forEach((m) => { m.material.emissiveIntensity = k * 1.3; }); },
  },
  {
    id: 'globe', name: 'Snow globe', cat: 'christmas', kind: 'small', size: [0.5, 0.62, 0.5], act: ['Shake', 'Settle'],
    build(g, p) {
      cyl(g, 0.17, 0.22, 0.14, 0, 0, 0, C.redD); ball(g, 0.19, 0, 0.19, 0, C.white, { s: [1, 0.35, 1] }); cyl(g, 0, 0.08, 0.22, 0, 0.21, 0, C.green, { seg: 10 }); ball(g, 0.025, 0, 0.44, 0, C.yolk);
      p.f = Array.from({ length: 14 }, (_, i) => ball(g, 0.011, cos(i * 2.4) * 0.03 * (i % 5), 0.3, sin(i * 2.4) * 0.03 * (i % 5), '#ffffff')); ball(g, 0.225, 0, 0.35, 0, '#e2f5fa', { opacity: 0.28, rough: 0.03 });
    },
    tick(p, t, k) { p.f.forEach((s, i) => { s.position.y = 0.24 + ((1 - ((t * 0.35 + i * 0.137) % 1)) * 0.27) * k; }); },
  },
  {
    id: 'canes', name: 'Candy canes', cat: 'christmas', kind: 'small', size: [0.55, 0.78, 0.4],
    build(g) {
      cyl(g, 0.14, 0.14, 0.34, 0, 0, 0, '#dff1f4', { opacity: 0.4, rough: 0.05 }); tor(g, 0.14, 0.025, 0, 0.27, 0, C.green, { rot: [PI / 2, 0, 0] });
      [[-0.05, 0.12, 0], [0.05, -0.12, 0.05], [0, 0, -0.06]].forEach(([x, r, z]) => { const c = group(g, x, 0.02, z); c.rotation.z = r; for (let i = 0; i < 8; i++) cyl(c, 0.022, 0.022, 0.072, 0, i * 0.07, 0, i % 2 ? C.white : C.red, { seg: 10 }); tor(c, 0.06, 0.022, 0.06, 0.56, 0, C.red, { arc: PI }); });
    },
  },
  {
    id: 'lantern', name: 'Candle lantern', cat: 'christmas', kind: 'small', size: [0.5, 0.88, 0.5], on: true, act: ['Light', 'Blow out'], light: { y: 0.4, z: 0, color: '#ffae4f', power: 4 },
    build(g, p) {
      box(g, 0.46, 0.06, 0.46, 0, 0, 0, C.dark, { r: 0.02 }); [[-1, -1], [1, -1], [-1, 1], [1, 1]].forEach(([x, z]) => box(g, 0.035, 0.5, 0.035, x * 0.19, 0.05, z * 0.19, C.dark, { r: 0.01 }));
      cyl(g, 0.06, 0.34, 0.16, 0, 0.54, 0, C.dark, { seg: 4, rot: [0, PI / 4, 0], s: [0.95, 1, 0.95] }); tor(g, 0.07, 0.016, 0, 0.77, 0, C.brass, brass); cyl(g, 0.09, 0.09, 0.24, 0, 0.06, 0, C.cream);
      p.f = ball(g, 0.045, 0, 0.36, 0, '#ffb84d', { own: true, glow: 1.5, s: [1, 1.9, 1], shadow: false });
    },
    tick(p, t, k) { p.f.visible = k > 0.05; p.f.scale.y = 0.085 * k * (1 + sin(t * 11 + p.seed) * 0.12); },
  },
  {
    id: 'cracker', name: 'Nutcracker', cat: 'christmas', kind: 'small', size: [0.5, 1.2, 0.45],
    build(g) {
      box(g, 0.44, 0.07, 0.36, 0, 0, 0, C.green, { r: 0.02 }); [-0.08, 0.08].forEach((x) => { cyl(g, 0.065, 0.065, 0.3, x, 0.12, 0, C.white); box(g, 0.13, 0.12, 0.2, x, 0.06, 0.03, C.dark); });
      box(g, 0.33, 0.34, 0.22, 0, 0.4, 0, C.red, { r: 0.05 }); box(g, 0.335, 0.045, 0.23, 0, 0.42, 0, C.brass, { r: 0.01 }); [-1, 1].forEach((k) => { cap(g, 0.05, 0.2, k * 0.19, 0.56, 0.01, C.red); ball(g, 0.05, k * 0.19, 0.42, 0.01, C.white); ball(g, 0.06, k * 0.18, 0.71, 0, C.brass, { s: [1.1, 0.5, 1] }); });
      cyl(g, 0.115, 0.115, 0.22, 0, 0.74, 0, '#f3cda5'); box(g, 0.14, 0.1, 0.05, 0, 0.73, 0.1, C.white, { r: 0.02 }); [-1, 1].forEach((k) => ball(g, 0.018, k * 0.045, 0.89, 0.11, C.dark)); ball(g, 0.022, 0, 0.85, 0.12, '#e79c7d');
      cyl(g, 0.13, 0.12, 0.2, 0, 0.95, 0, C.dark); box(g, 0.08, 0.08, 0.02, 0, 1.0, 0.125, C.brass, { r: 0.008 });
    },
  },
  {
    id: 'cocoa', name: 'Hot cocoa', cat: 'christmas', kind: 'small', size: [0.95, 0.4, 0.55],
    build(g) { box(g, 0.92, 0.05, 0.5, 0, 0, 0, C.wood, { r: 0.02 }); [[-0.28, C.red], [0.02, C.green]].forEach(([x, c]) => { mug(g, c, x, 0.05, 0); [0, 1, 2].forEach((i) => box(g, 0.055, 0.045, 0.055, x + cos(i * 2.1) * 0.045, 0.29, sin(i * 2.1) * 0.045, C.white, { r: 0.018 })); }); cookie(g, 0.32, 0.05, 0.05); cookie(g, 0.33, 0.095, 0.03); },
  },

  /* ===== WALLS ===== */
  {
    id: 'window', name: 'Snowy window', cat: 'walls', kind: 'wall', size: [2, 2, 0.35], surfaces: [[0, 0.03, 1.9, 0.29, 0.12, 1.7]],
    build(g, p) {
      box(g, 1.8, 1.8, 0.03, 0, 0.12, -0.155, '#8fb9d8', { glow: 0.22, r: 0.01 }); ball(g, 0.5, -0.4, 0.3, -0.13, '#eaf4fa', { s: [1.1, 0.5, 0.03], glow: 0.15 }); ball(g, 0.5, 0.4, 0.24, -0.125, '#ffffff', { s: [1.1, 0.5, 0.03], glow: 0.15 });
      [[-0.45, 0.5], [0.5, 0.42], [0.25, 0.4]].forEach(([x, y], i) => cyl(g, 0, 0.16 - i * 0.02, 0.5 - i * 0.08, x, y, -0.12, C.green, { seg: 8, s: [1, 1, 0.08] }));
      p.f = Array.from({ length: 22 }, (_, i) => ball(g, 0.018 + (i % 3) * 0.006, -0.82 + ((i * 0.371) % 1) * 1.64, 1, -0.1, '#ffffff', { glow: 0.5, shadow: false }));
      [-0.92, 0.92].forEach((x) => box(g, 0.15, 1.9, 0.14, x, 0.08, -0.105, C.white, { r: 0.03 })); box(g, 2, 0.15, 0.16, 0, 1.84, -0.095, C.white, { r: 0.03 }); box(g, 2, 0.12, 0.35, 0, 0, 0, C.white, { r: 0.03 });
      box(g, 0.07, 1.8, 0.06, 0, 0.12, -0.08, C.white, { r: 0.02 }); box(g, 1.8, 0.07, 0.06, 0, 1.0, -0.08, C.white, { r: 0.02 });
      for (let i = 0; i < 10; i++) box(g, 0.185, 0.4 - abs(i - 4.5) * 0.012, 0.05, -0.83 + i * 0.185, 1.5, 0.01, i % 2 ? C.white : C.red, { r: 0.02, rough: 1 });
    },
    tick(p, t) { p.f.forEach((s, i) => { s.position.y = 0.16 + (1 - ((t * (0.07 + (i % 4) * 0.015) + i * 0.171) % 1)) * 1.7; }); },
  },
  {
    id: 'hood', name: 'Range hood', cat: 'walls', kind: 'wall', size: [1.5, 1.75, 1],
    build(g) { box(g, 1.5, 0.2, 1, 0, 0, 0, C.cream, { r: 0.04 }); box(g, 1.5, 0.05, 1, 0, 0.17, 0, C.brass, { ...brass, r: 0.02 }); cyl(group4(g, 0.64), 0.45, 1.0, 0.6, 0, 0.2, 0, C.cream, { seg: 4, rot: [0, PI / 4, 0], flat: true }); box(g, 0.62, 1, 0.42, 0, 0.75, -0.27, C.cream, { r: 0.03 }); },
  },
  {
    id: 'cupboard', name: 'Wall cupboard', cat: 'walls', kind: 'wall', size: [1.5, 1.5, 0.75], count: 2, surfaces: [[0, 0, 1.5, 0.75, 1.5]],
    build(g) { box(g, 1.5, 1.5, 0.66, 0, 0, -0.045, C.cab, { r: 0.03 }); [-1, 1].forEach((k) => { box(g, 0.7, 1.4, 0.05, k * 0.365, 0.05, 0.3, C.cab, { r: 0.024 }); box(g, 0.5, 1.2, 0.03, k * 0.365, 0.15, 0.325, C.cabD, { r: 0.014 }); ball(g, 0.04, k * 0.07, 0.25, 0.345, C.brass, { ...brass, s: [1, 1, 0.7] }); }); },
  },
  {
    id: 'shelf', name: 'Wooden shelf', cat: 'walls', kind: 'wall', size: [2.5, 0.4, 0.75], count: 2, surfaces: [[0, 0, 2.5, 0.75, 0.4]],
    build(g) { box(g, 2.5, 0.1, 0.75, 0, 0.3, 0, C.wood, { r: 0.03 }); [-0.85, 0.85].forEach((x) => { box(g, 0.07, 0.36, 0.07, x, 0, -0.33, C.dark, { r: 0.02 }); box(g, 0.06, 0.06, 0.6, x, 0.15, -0.08, C.dark, { r: 0.02, rot: [-0.5, 0, 0] }); }); },
  },
  {
    id: 'pans', name: 'Hanging pans', cat: 'walls', kind: 'wall', size: [2, 1.05, 0.3],
    build(g) {
      cap(g, 0.03, 1.85, 0, 1, 0, C.brass, { ...brass, rot: [0, 0, PI / 2] }); [-0.8, 0.8].forEach((x) => cyl(g, 0.025, 0.025, 0.14, x, 0.93, -0.075, C.brass, { ...brass, rot: [PI / 2, 0, 0] }));
      [[-0.65, 0.25, '#c87345'], [-0.05, 0.2, '#c87345'], [0.42, 0.15, C.dark]].forEach(([x, r, c]) => { box(g, 0.05, 0.42, 0.03, x, 0.54, 0, C.dark, { r: 0.014 }); cyl(g, r, r * 0.9, 0.1, x, 0.52 - r, 0.02, c, { ...metal, rot: [PI / 2, 0, 0] }); });
      cyl(g, 0.015, 0.015, 0.5, 0.78, 0.46, 0, C.steel, metal); ball(g, 0.09, 0.78, 0.4, 0.02, C.steel, { ...metal, s: [1, 1, 0.6] });
    },
  },
  {
    id: 'clock', name: 'Wall clock', cat: 'walls', kind: 'wall', size: [1, 1, 0.2],
    build(g, p) {
      cyl(g, 0.48, 0.48, 0.12, 0, 0.44, -0.03, C.red, { rot: [PI / 2, 0, 0], rough: 0.35 }); cyl(g, 0.4, 0.4, 0.02, 0, 0.49, 0.035, C.white, { rot: [PI / 2, 0, 0] }); ring(12, (a, i) => ball(g, i % 3 ? 0.015 : 0.028, cos(a) * 0.33, 0.5 + sin(a) * 0.33, 0.05, C.dark));
      p.h = group(g, 0, 0.5, 0.055); box(p.h, 0.04, 0.2, 0.015, 0, 0, 0, C.dark, { r: 0.006 }); p.mi = group(g, 0, 0.5, 0.068); box(p.mi, 0.026, 0.29, 0.015, 0, 0, 0, C.dark, { r: 0.006 }); ball(g, 0.03, 0, 0.5, 0.075, C.red, { s: [1, 1, 0.5] });
    },
    tick(p) { const d = new Date(), m = d.getMinutes() / 60; p.mi.rotation.z = -m * PI * 2; p.h.rotation.z = -((d.getHours() % 12) + m) / 12 * PI * 2; },
  },
  {
    id: 'portrait', name: 'Bear portrait', cat: 'walls', kind: 'wall', size: [1, 1.2, 0.2],
    build(g) {
      box(g, 1, 1.2, 0.1, 0, 0, -0.05, C.brass, { ...brass, r: 0.04 }); box(g, 0.82, 1.02, 0.03, 0, 0.09, 0, '#b9d9cf', { r: 0.012 }); const f = 0.18;
      ball(g, 0.34, 0, 0.16, 0.0, C.red, { s: [1, 0.55, 0.12] }); ball(g, 0.25, 0, 0.55, 0.02, '#a56a3f', { s: [1.1, 0.95, f] }); [-1, 1].forEach((k) => { ball(g, 0.09, k * 0.2, 0.75, 0.01, '#a56a3f', { s: [1, 1, f] }); ball(g, 0.025, k * 0.09, 0.59, 0.065, C.dark, { s: [1, 1, 0.4] }); }); ball(g, 0.11, 0, 0.5, 0.06, '#ecc99a', { s: [1.1, 0.8, 0.2] }); ball(g, 0.035, 0, 0.53, 0.082, C.dark, { s: [1.2, 0.8, 0.3] });
    },
  },
  {
    id: 'wreath', name: 'Wreath', cat: 'walls', kind: 'wall', size: [1.25, 1.25, 0.4],
    build(g) {
      ring(20, (a, i) => ball(g, 0.15, cos(a) * 0.43, 0.62 + sin(a) * 0.43, -0.05, i % 2 ? C.green : '#4c9366', { s: [1, 1, 0.8], rough: 1 })); ring(9, (a, i) => ball(g, 0.055, cos(a) * 0.43, 0.62 + sin(a) * 0.43, 0.09, i % 3 ? C.red : C.brass, { rough: 0.25 }), 0.2);
      [-1, 1].forEach((k) => { ball(g, 0.15, k * 0.15, 0.2, 0.08, C.red, { s: [1.1, 0.7, 0.4], rot: [0, 0, k * 0.35] }); box(g, 0.1, 0.24, 0.03, k * 0.08, 0.0, 0.08, C.redD, { r: 0.014, rot: [0, 0, k * 0.25] }); }); ball(g, 0.07, 0, 0.2, 0.12, C.redD);
    },
  },
  {
    id: 'stockings', name: 'Stockings', cat: 'walls', kind: 'wall', size: [2, 1, 0.3],
    build(g) {
      box(g, 2, 0.1, 0.12, 0, 0.88, -0.09, C.wood, { r: 0.03 });
      [[-0.65, C.red], [0, C.green], [0.65, C.blue]].forEach(([x, c]) => { box(g, 0.3, 0.55, 0.16, x, 0.26, 0, c, { r: 0.07, rough: 1 }); cap(g, 0.12, 0.17, x + 0.1, 0.17, 0, c, { rot: [0, 0, PI / 2 - 0.15], s: [1, 1, 0.8], rough: 1 }); box(g, 0.36, 0.16, 0.21, x, 0.7, 0, C.white, { r: 0.07, rough: 1 }); });
    },
  },
  {
    id: 'garland', name: 'Fairy-light garland', cat: 'walls', kind: 'wall', size: [4, 0.75, 0.3], on: true, act: ['Lights on', 'Lights off'], light: { y: 0.2, z: 0.8, color: '#ffcf87', power: 6 },
    build(g, p) {
      const colors = ['#ffd36b', '#ff7a6b', '#8fd3ff'];
      p.m = colors.map(() => null);
      for (let i = 0; i <= 40; i++) {
        const u = i / 20 - 1, x = u * 1.86, y = 0.18 + 0.42 * Math.pow(abs(sin(u * PI)) < 1 ? cos(u * PI) : 0, 2);
        ball(g, 0.095, x, y, -0.04, i % 2 ? C.green : '#4c9366', { rough: 1 });
        if (i % 3 === 1) { const c = ((i / 3) | 0) % 3; const b = ball(g, 0.055, x, y - 0.05, 0.075, colors[c], { mat: p.m[c] || undefined, own: true, glow: 1, shadow: false }); p.m[c] ||= b.material; }
      }
      [-1.86, 0, 1.86].forEach((x) => [-1, 1].forEach((k) => ball(g, 0.09, x + k * 0.05, 0.64, 0.05, C.red, { s: [0.9, 0.7, 0.5], rot: [0, 0, k * 0.4] })));
    },
    tick(p, t, k) { p.m.forEach((m, i) => { m.emissiveIntensity = 0.05 + k * (1 + 0.7 * sin(t * 2.6 + i * 2.1)); }); },
  },
];

const CATS = [['kitchen', 'Kitchen'], ['baking', 'Baking'], ['bears', 'Bears'], ['christmas', 'Christmas'], ['walls', 'On the wall']];
const CATALOG = list.map((d) => ({ count: 1, ...d }));

// A finished kitchen for "Decorate for me".
// Floor: [id, x, z, r]. Wall: [id, along, y, r, 'wall'].
// A nested array stands on the entry before it: [id, dx, dz, r, surfaceIndex], relative to its host.
const EXAMPLE = [
  ['rug', 1.6, 2.9, 0],
  ['counter', -4.25, -4.375, 0], [['house', -0.1, 0, 0]],
  ['sink', -2.625, -4.375, 0],
  ['counter', -1, -4.375, 0], [['mixer', -0.4, 0, 0], ['utensils', 0.3, -0.3, 0], ['eggs', 0.3, 0.25, 0]],
  ['oven', 0.5, -4.375, 0], [['pot', -0.32, 0.2, 0], ['kettle', 0.36, -0.2, 0]],
  ['drawers', 2, -4.375, 0], [['jars', -0.2, -0.4, 0], ['bread', -0.2, 0.2, 0]],
  ['fridge', 3.75, -4.25, 0], [['plant', -0.4, 0, 0], ['cracker', 0.4, 0, 0]],
  ['rack', -4.5, -1.6, 1], [
    ['plates', -0.3, 0, 0, 0], ['honey', 0.475, 0, 0, 0], ['pie', -0.35, 0, 0, 1], ['scale', 0.42, 0, 0, 1],
    ['muffins', -0.3, 0, 0, 2], ['flour', 0.45, 0, 0, 2], ['canes', -0.3, 0, 0, 3], ['lantern', 0.4, 0, 0, 3]],
  ['counter', -4.375, 0.3, 1], [['coffee', -0.35, 0, 0], ['toaster', 0.4, 0, 0]],
  ['island', 0.8, -0.8, 0], [
    ['dough', 0, 0.4, 0], ['bowl', -1.1, 0.4, 0], ['milk', -1.3, -0.5, 0], ['cookies', -0.2, -0.45, 0],
    ['cake', 1.2, -0.4, 0], ['cupcakes', 1.2, 0.4, 0]],
  ['stool', -0.4, 0.75, 0], ['stool', 0.8, 0.75, 0], [['cubB', 0, 0, 0]], ['stool', 2, 0.75, 0],
  ['chef', -2.2, -1.5, 0], ['mama', 3.75, -0.9, 0], ['polar', -1.2, 2.6, 0], ['panda', 2.6, 3.1, 0],
  ['cubA', 0.6, 2.9, 0], ['cubC', 1.3, 3.7, 0],
  ['tree', -3.4, 3.3, 1], ['giftA', -1.6, 4.45, 0], ['giftB', -1.6, 3.7, 0], ['giftC', -0.85, 4.5, 0], ['giftC', -0.8, 3.75, 0],
  ['window', -2.75, 2.5, 0, 'wall'], ['cupboard', -1, 3.25, 0, 'wall'], ['hood', 0.5, 3.5, 0, 'wall'],
  ['cupboard', 2, 3.25, 0, 'wall'], ['wreath', 3.75, 4.2, 0, 'wall'], ['clock', -4.3, 4, 0, 'wall'],
  ['shelf', -3.75, 2.75, 1, 'wall'], [['book', -0.6, 0, 0], ['cocoa', 0.5, 0, 0]],
  ['portrait', -3.6, 4, 1, 'wall'], ['pans', -1.6, 4.1, 1, 'wall'],
  ['shelf', 0.75, 2.5, 1, 'wall'], [['globe', -0.95, 0, 0], ['icing', -0.2, 0, 0], ['gingers', 0.75, 0, 0]],
  ['stockings', 0.75, 3.6, 1, 'wall'], ['garland', 2.9, 4.75, 1, 'wall'],
];

export default {
  id: 'kitchen', name: "Bears' kitchen", height: 5.5, day: '#b5d3cc', night: '#1d2f45',
  done: 'Everything is unpacked. The bears are delighted!', cats: CATS, catalog: CATALOG, example: EXAMPLE,
};

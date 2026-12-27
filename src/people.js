// Little round-headed witches and wizards, plus the owls that carry their post.
import { box, cyl, ball, tor, cap, group, smooth, C, ring } from './kit.js';

const { PI, sin, cos } = Math;
/** The right arm, from hanging down (k = 0) to waving (k = 1): out to the side and a little forward, so the hand stays clear of hair, hats and earmuffs. */
export const waveArm = (p, q, k) => {
  p.armR.position.x = p.rest[2] + k * 0.08;
  p.armR.rotation.x = p.rest[0] * (1 - k) + k * 0.6;
  p.armR.rotation.z = p.rest[1] * (1 - k) + k * (2.25 + sin(q * 8) * 0.25);
};
/** Idle sway, plus a wave when switched on. Needs p.body, p.head, p.armR and p.rest. */
const waveTick = (p, t, k) => {
  const q = t + p.seed;
  p.body.scale.y = 1 + sin(q * 1.8) * 0.012;
  p.head.rotation.z = sin(q * 0.7) * 0.05 + k * sin(q * 5) * 0.07;
  p.head.rotation.y = sin(q * 0.43) * 0.16 * (1 - k);
  waveArm(p, q, k);
};
export const waves = { alive: true, wave: true, act: ['Wave', 'Stop waving'], tick: waveTick };

export const HOUSES = {
  gryffindor: ['#a02c2c', '#e2ab3c'], slytherin: ['#2d6b4b', '#c5ccd0'],
  ravenclaw: ['#2d4f8c', '#b9854b'], hufflepuff: ['#e6b52f', '#3b3533'],
};
const SKIN = '#f3c9a2', INK = '#2b2430', ROBE = '#35323c';

/** Head with face, hair and accessories. Radius is about 0.42, centred on the returned group. */
export function face(g, x, y, z, o = {}) {
  const h = group(g, x, y, z), skin = o.skin || SKIN, hair = o.hair || '#4a3225', R = 0.95;
  ball(h, 0.42, 0, 0, 0, skin, { s: [1.05, 1, 0.98], rough: 0.85 });
  [-1, 1].forEach((k) => {
    if (o.asleep) box(h, 0.1, 0.018, 0.02, k * 0.15, 0.0, 0.392, INK, { r: 0.008 });
    else ball(h, 0.046, k * 0.15, 0.01, 0.385, INK, { s: [1, 1.25, 0.6], rough: 0.2 });
    box(h, 0.12, 0.022, 0.03, k * 0.155, 0.105, 0.375, o.brow || hair, { r: 0.01, rot: [0, 0, k * (o.stern ? 0.28 : -0.12)] });
    ball(h, 0.06, k * 0.25, -0.11, 0.325, C.pink, { s: [1, 0.7, 0.4] });
    ball(h, 0.075, k * 0.43, -0.03, 0, skin, { s: [0.5, 1, 0.8] });
    if (o.freckles) [[0.19, -0.07], [0.24, -0.05], [0.215, -0.1]].forEach(([a, b]) => ball(h, 0.011, k * a, b, 0.372, '#c27f4c'));
    if (o.glasses) tor(h, 0.1, 0.015, k * 0.15, 0.01, 0.415, o.glasses, { s: [1, o.halfMoon ? 0.65 : 1, 1] });
  });
  if (o.glasses) box(h, 0.08, 0.016, 0.016, 0, 0.015, 0.43, o.glasses, { r: 0.006 });
  ball(h, o.nose || 0.045, 0, -0.07, 0.415, skin);
  p_mouth(h, o);
  if (hair !== 'none') {
    ball(h, 0.44, 0, 0.075, -0.07, hair, { s: [1.06, 1, 1], rough: R });
    const st = o.style;
    if (st === 'messy') ring(9, (a, i) => cyl(h, 0.005, 0.11, 0.24, cos(a) * 0.25, 0.3 + (i % 2) * 0.05, sin(a) * 0.22 - 0.02, hair, { seg: 8, rot: [sin(a) * 0.9, 0, -cos(a) * 0.9], rough: R }));
    if (st === 'bushy') { ring(11, (a, i) => { if (sin(a) < 0.5) ball(h, 0.2, cos(a) * 0.4, -0.08 - (i % 3) * 0.1, sin(a) * 0.32 - 0.1, hair, { rough: 1 }); }); ring(6, (a) => ball(h, 0.17, cos(a) * 0.27, 0.32, sin(a) * 0.22 - 0.08, hair, { rough: 1 })); }
    if (st === 'long') { cap(h, 0.3, 0.42, 0, -0.27, -0.2, hair, { s: [1.25, 1, 0.55], rough: R }); [-1, 1].forEach((k) => cap(h, 0.09, 0.42, k * 0.39, -0.2, 0.02, hair, { rough: R })); }
    if (st === 'bun') ball(h, 0.17, 0, 0.45, -0.22, hair, { rough: R });
    if (st === 'curls') ring(12, (a, i) => { if (sin(a) < 0.75) ball(h, 0.13, cos(a) * 0.42, 0.02 + (i % 2) * 0.12, sin(a) * 0.38 - 0.03, hair, { rough: 1 }); });
    if (st === 'fringe') [-0.2, -0.07, 0.07, 0.2].forEach((v, i) => ball(h, 0.12, v, 0.24 - (i % 2) * 0.02, 0.3, hair, { s: [1, 0.8, 0.6], rough: R }));
    if (st === 'slick') box(h, 0.5, 0.05, 0.4, 0, 0.42, 0.02, hair, { r: 0.02, rot: [0.25, 0, 0] });
  }
  if (o.beard) { cap(h, 0.21, o.beard, 0, -0.22 - o.beard / 2, 0.27, o.beardC || hair, { s: [1, 1, 0.6], rough: 1 }); [-1, 1].forEach((k) => cap(h, 0.05, 0.13, k * 0.09, -0.14, 0.4, o.beardC || hair, { rot: [0, 0, k * 1.2], rough: 1 })); }
  if (o.scar) [[0.04, 0.27, 0.6], [0.055, 0.235, -0.5], [0.04, 0.2, 0.6]].forEach(([a, b, r]) => box(h, 0.016, 0.05, 0.02, a, b, 0.4 - (b - 0.2) * 0.6, '#b8473d', { r: 0.006, rot: [0, 0, r] }));
  if (o.hat) {
    const t = group(h, 0, 0.27, -0.05); t.rotation.set(-0.12, 0, 0.06);
    cyl(t, 0.62, 0.62, 0.04, 0, 0, 0, o.hat, { rough: 1 }); cyl(t, 0.17, 0.38, 0.38, 0, 0.03, 0, o.hat, { rough: 1 });
    cyl(t, 0.015, 0.175, 0.36, 0.05, 0.38, 0, o.hat, { rough: 1, rot: [0, 0, -0.28] }); cyl(t, 0.375, 0.385, 0.08, 0, 0.04, 0, o.band || C.brass);
    if (o.patch) { box(t, 0.14, 0.13, 0.02, 0.12, 0.17, 0.3, '#b98d5a', { r: 0.008, rot: [-0.45, 0.3, 0.2] }); ball(t, 0.06, -0.3, 0.08, 0.32, C.green, { s: [1.6, 0.6, 1] }); }
  }
  if (o.muffs) { tor(h, 0.47, 0.03, 0, 0.02, -0.02, C.dark, { arc: PI }); [-1, 1].forEach((k) => ball(h, 0.17, k * 0.47, 0, -0.02, o.muffs, { s: [0.65, 1, 1], rough: 1 })); }
  return h;
}
function p_mouth(h, o) {
  if (o.stern) box(h, 0.13, 0.02, 0.02, 0, -0.19, 0.37, INK, { r: 0.008 });
  else tor(h, 0.055, 0.012, 0, -0.165, 0.383, INK, { arc: PI, rot: [0, 0, PI] });
}

/** A whole standing figure, about 2 units tall at s = 1. */
export function person(g, p, o = {}) {
  const b = group(g); b.scale.setScalar(o.s || 1);
  const robe = o.robe || ROBE, skin = o.skin || SKIN;
  [-1, 1].forEach((k) => ball(b, 0.13, k * 0.15, 0.08, 0.1, '#4a3124', { s: [1, 0.65, 1.5] }));
  const body = group(b), w = o.wide || 1;
  cyl(body, 0.21 * w, 0.44 * w, 0.95, 0, 0.1, 0, robe, { rough: 0.95 });
  ball(body, 0.215 * w, 0, 1.05, 0, robe, { s: [1.15, 0.6, 1], rough: 0.95 });
  if (o.front) { // open robe over a jumper, shirt or dress
    cyl(body, 0.16 * w, 0.31 * w, 0.93, 0, 0.12, 0.085 * w, o.front, { rough: 0.95 });
    if (o.tie) { box(body, 0.085, 0.4, 0.03, 0, 0.66, 0.29, o.tie[0], { r: 0.012, rot: [-0.18, 0, 0] }); [0.72, 0.86].forEach((y) => box(body, 0.088, 0.04, 0.032, 0, y, 0.305 - (y - 0.72) * 0.17, o.tie[1], { r: 0.01, rot: [-0.18, 0, 0.35] })); }
  }
  if (o.letter) o.letter(body);
  if (o.apron) { box(body, 0.46 * w, 0.62, 0.06, 0, 0.2, 0.37 * w, o.apron, { r: 0.025, rough: 1, rot: [-0.24, 0, 0] }); tor(body, 0.29 * w, 0.03, 0, 0.78, 0, o.apron, { rot: [PI / 2, 0, 0] }); }
  if (o.scarf) {
    tor(body, 0.21, 0.08, 0, 1.12, 0.02, o.scarf[0], { rot: [PI / 2, 0, 0], rough: 1 });
    for (let i = 0; i < 4; i++) box(body, 0.15, 0.13, 0.07, 0.15, 0.93 - i * 0.12, 0.27 + i * 0.022, o.scarf[i % 2], { r: 0.02, rough: 1, rot: [-0.18, 0, 0] });
  }
  const arm = (k) => {
    const a = group(body, k * 0.24 * w, 1.02, 0.02);
    cyl(a, 0.08, 0.125, 0.46, 0, -0.5, 0, o.sleeve || robe, { rough: 0.95 }); ball(a, 0.085, 0, 0, 0, o.sleeve || robe, { rough: 0.95 });
    ball(a, 0.095, 0, -0.55, 0, o.gloves || skin); a.rotation.set(-0.45, 0, k * 0.36);
    return a;
  };
  const armL = arm(-1), armR = arm(1);
  const head = face(body, 0, 1.52, 0.02, o);
  Object.assign(p, { b, body, head, armL, armR, rest: [armR.rotation.x, armR.rotation.z, armR.position.x] });
  return p;
}
export const wand = (arm, c = '#6b4327') => cyl(arm, 0.01, 0.022, 0.42, 0, -0.62, 0.3, c, { rot: [1.35, 0, 0] });

const G = HOUSES.gryffindor;
export const LOOKS = {
  harry: { hair: '#2a2327', style: 'messy', glasses: '#2a2327', scar: true, front: '#8f8a88', tie: G },
  ron: { hair: '#d8692d', style: 'fringe', freckles: true, front: '#8f8a88', tie: G },
  hermione: { hair: '#8a5a35', style: 'bushy', front: '#8f8a88', tie: G },
  neville: { hair: '#5b3c26', style: 'fringe', wide: 1.12, front: '#8f8a88', tie: G },
  draco: { hair: '#f0e2b4', style: 'slick', brow: '#c9b482', stern: true, front: '#8f8a88', tie: HOUSES.slytherin },
};
export const kid = { cat: 'people', kind: 'floor', size: [1.25, 2.15, 1.25], ...waves };
export const adult = { ...kid, size: [1.5, 3, 1.5] };

const cloth = { rough: 1 };
/** Professor McGonagall and her tabby cat. She keeps the shape the player chose during a celebration (wave: false). */
export const mcgonagall = (id, s, look) => ({
  ...adult, id, name: 'Professor McGonagall', size: [s * 1.25, 3.1, 1.5], act: ['Turn into a cat', 'Turn back'], wave: false,
  build(g, p) {
    person(p.hu = group(g), p, { s, style: 'bun', stern: true, ...look });
    const c = p.c = group(g), F = '#9a9590', D = '#5f5b5c';
    ball(c, 0.3, 0, 0.32, -0.08, F, { ...cloth, s: [0.85, 1.05, 1.15] });
    [-0.25, -0.08, 0.08].forEach((z) => tor(c, 0.25, 0.028, 0, 0.36, z - 0.05, D, { ...cloth, s: [1, 1.08, 1] }));
    [-1, 1].forEach((k) => cap(c, 0.055, 0.3, k * 0.11, 0.2, 0.2, F, cloth));
    p.t = group(c, 0, 0.15, -0.38);
    for (let i = 0; i < 6; i++) ball(p.t, 0.06, sin(i * 0.5) * 0.1, i * 0.1, -i * 0.02, i % 2 ? D : F, cloth);
    const q = p.q = group(c, 0, 0.76, 0.14); ball(q, 0.22, 0, 0, 0, F, { ...cloth, s: [1.08, 0.95, 0.95] });
    [-1, 1].forEach((k) => { cyl(q, 0, 0.08, 0.17, k * 0.13, 0.14, 0, F, { ...cloth, seg: 4 }); ball(q, 0.035, k * 0.085, 0.02, 0.19, '#7fae4a', { rough: 0.1 }); ball(q, 0.016, k * 0.085, 0.02, 0.218, INK, { s: [0.6, 1.4, 0.6] }); box(q, 0.13, 0.095, 0.012, k * 0.09, -0.025, 0.212, D, { r: 0.02, opacity: 0.35 }); [0, 1].forEach((j) => cap(q, 0.005, 0.15, k * 0.17, -0.06 - j * 0.03, 0.17, '#f2efe8', { rot: [0, 0, PI / 2 + k * j * 0.25] })); });
    ball(q, 0.024, 0, -0.045, 0.215, C.pink);
    p.pf = Array.from({ length: 8 }, () => ball(g, 0.1, 0, 0.8, 0, '#a8c4b2', { opacity: 0.5, shadow: false }));
    c.scale.setScalar(0.001);
  },
  tick(p, t, k) {
    const a = smooth(1 - k * 2), b = smooth(k * 2 - 1), f = sin(k * PI); p.hu.visible = a > 0.01; p.c.visible = b > 0.01;
    p.hu.scale.setScalar(a + 0.001); p.c.scale.setScalar(b * 1.15 + 0.001);
    p.head.rotation.y = sin(t * 0.6) * 0.2; p.q.rotation.y = sin(t * 0.8) * 0.45; p.t.rotation.z = sin(t * 2.2) * 0.35;
    p.pf.forEach((s, i) => { const c = i * 2.4; s.visible = f > 0.05; s.position.set(cos(c) * 0.45, 0.5 + (i % 4) * 0.35, sin(c) * 0.45); s.scale.setScalar(0.3 * f + 0.001); });
  },
});

export function owl(g, p, c = '#f7f4ee', c2 = '#d9d2c4') {
  const o = group(g); p.owl = o;
  ball(o, 0.24, 0, 0.27, 0, c, { s: [0.95, 1.15, 0.9], rough: 1 }); ball(o, 0.2, 0, 0.26, 0.07, c2, { s: [0.85, 1, 0.8], rough: 1 });
  const h = group(o, 0, 0.59, 0.02); p.oh = h; ball(h, 0.2, 0, 0, 0, c, { s: [1.1, 0.95, 1], rough: 1 });
  [-1, 1].forEach((k) => { ball(h, 0.085, k * 0.085, 0.02, 0.145, '#ffffff', { s: [1, 1, 0.5] }); ball(h, 0.058, k * 0.085, 0.02, 0.18, C.honey, { s: [1, 1, 0.5] }); ball(h, 0.032, k * 0.085, 0.02, 0.205, INK, { s: [1, 1, 0.5] }); });
  cyl(h, 0.032, 0.002, 0.08, 0, -0.08, 0.2, C.dark, { seg: 8, rot: [-0.3, 0, 0] });
  p.wg = [-1, 1].map((k) => { const w = group(o, k * 0.2, 0.42, 0); ball(w, 0.2, k * 0.02, -0.15, -0.02, c, { s: [0.35, 1.05, 0.75], rough: 1 }); return w; });
  [-1, 1].forEach((k) => ball(o, 0.045, k * 0.08, 0.03, 0.08, C.honey, { s: [1, 0.6, 1.5] }));
}
export function owlTick(p, t, k) {
  const q = t + p.seed; p.oh.rotation.y = Math.max(-1, Math.min(1, sin(q * 0.6) * 2)) * 0.7 * (1 - k);
  p.wg.forEach((w, i) => { w.rotation.z = (i ? 1 : -1) * k * (1.2 + sin(t * 14) * 0.6); });
}

/** Heraldic shield with the house animal, facing +z, about 1 unit tall at s = 1. */
export function crest(g, house, x, y, z, s = 1) {
  const [a, b] = HOUSES[house], n = group(g, x, y, z); n.scale.set(s, s, s * 0.5);
  const shield = (r, col, dz) => { cyl(n, r, r, 0.1, 0, 0.13 - 0.05, dz, col, { rot: [PI / 2, 0, 0] }); box(n, r * 2, r * 0.8, 0.1, 0, 0.13, dz, col, { r: 0.03 }); box(n, r * 1.32, r * 1.32, 0.1, 0, -0.14 - r * 0.62, dz, col, { r: 0.04, rot: [0, 0, PI / 4] }); };
  shield(0.42, b, 0); shield(0.36, a, 0.04);
  const q = group(n, 0, 0.05, 0.13);
  if (house === 'gryffindor') { ring(9, (t) => ball(q, 0.09, cos(t) * 0.15, sin(t) * 0.15, 0, b)); ball(q, 0.15, 0, 0, 0.03, '#f3cf7a'); [-1, 1].forEach((k) => ball(q, 0.022, k * 0.055, 0.03, 0.17, INK)); ball(q, 0.035, 0, -0.04, 0.17, '#7a3b1c'); }
  if (house === 'slytherin') { tor(q, 0.1, 0.038, 0, 0.1, 0, b, { arc: PI * 1.5, rot: [0, 0, 0] }); tor(q, 0.1, 0.038, 0, -0.1, 0, b, { arc: PI * 1.5, rot: [0, 0, PI] }); ball(q, 0.06, 0.13, 0.08, 0.04, b, { s: [1.4, 0.9, 1] }); ball(q, 0.014, 0.16, 0.1, 0.1, INK); }
  if (house === 'ravenclaw') { ball(q, 0.09, 0, -0.02, 0, b, { s: [0.8, 1.6, 1] }); ball(q, 0.06, 0, 0.16, 0.02, b); [-1, 1].forEach((k) => [0, 1, 2].forEach((i) => cap(q, 0.03, 0.18, k * (0.12 + i * 0.05), 0.08 - i * 0.05, 0, b, { rot: [0, 0, k * (-0.7 - i * 0.25)] }))); }
  if (house === 'hufflepuff') { ball(q, 0.17, 0, -0.01, 0, b, { s: [0.95, 1.1, 1] }); box(q, 0.07, 0.32, 0.06, 0, -0.14, 0.14, '#ffffff', { r: 0.025 }); [-1, 1].forEach((k) => { ball(q, 0.06, k * 0.13, 0.15, 0, b); ball(q, 0.02, k * 0.075, 0.04, 0.165, '#fff'); }); ball(q, 0.035, 0, -0.13, 0.19, INK); }
  return n;
}

// Tiny modelling kit: every object in the game is assembled from these primitives.
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';

const geos = new Map(), mats = new Map();
const memo = (map, key, make) => { if (!map.has(key)) map.set(key, make()); return map.get(key); };

const makeMat = (color, { rough = 0.72, metal = 0, glow = 0, opacity = 1, flat = false, unlit = false }) =>
  new THREE.MeshStandardMaterial({
    color: unlit ? '#000' : color, roughness: rough, metalness: metal, flatShading: flat,
    emissive: glow ? color : '#000', emissiveIntensity: glow,
    transparent: opacity < 1, opacity, depthWrite: opacity === 1,
  });

// `own: true` gives the mesh a private material, for parts whose glow is animated.
export const mat = (color, o = {}) =>
  o.own ? makeMat(color, o) : memo(mats, [color, o.rough, o.metal, o.glow, o.opacity, o.flat, o.unlit].join(), () => makeMat(color, o));

function put(g, geo, x, y, z, color, o = {}) {
  const m = new THREE.Mesh(geo, o.mat || mat(color, o));
  m.position.set(x, y, z);
  if (o.rot) m.rotation.set(...o.rot);
  if (o.s) m.scale.set(...o.s);
  m.castShadow = o.shadow !== false && !(o.opacity < 1);
  m.receiveShadow = true;
  g.add(m);
  return m;
}

// box / cyl / lathe take y as their bottom; ball / tor / cap take y as their centre.
export const box = (g, w, h, d, x, y, z, c, o = {}) => {
  const r = Math.min(o.r ?? 0.05, Math.min(w, h, d) * 0.49);
  return put(g, memo(geos, `b${w},${h},${d},${r}`, () => new RoundedBoxGeometry(w, h, d, 3, r)), x, y + h / 2, z, c, o);
};
export const cyl = (g, rt, rb, h, x, y, z, c, o = {}) =>
  put(g, memo(geos, `c${rt},${rb},${h},${o.seg}`, () => new THREE.CylinderGeometry(rt, rb, h, o.seg || 28)), x, y + h / 2, z, c, o);
export const ball = (g, r, x, y, z, c, o = {}) =>
  put(g, memo(geos, `s${r > 0.12}${!!o.half}`, () => new THREE.SphereGeometry(1, r > 0.12 ? 28 : 14, r > 0.12 ? 20 : 10, 0, Math.PI * 2, 0, o.half ? Math.PI / 2 : Math.PI)), x, y, z, c,
    { ...o, s: (o.s || [1, 1, 1]).map((v) => v * r) });
export const tor = (g, R, r, x, y, z, c, o = {}) =>
  put(g, memo(geos, `t${R},${r},${o.arc}`, () => new THREE.TorusGeometry(R, r, 10, 32, o.arc || Math.PI * 2)), x, y, z, c, o);
export const cap = (g, r, len, x, y, z, c, o = {}) =>
  put(g, memo(geos, `p${r},${len}`, () => new THREE.CapsuleGeometry(r, len, 6, 18)), x, y, z, c, o);
export const lathe = (g, pts, x, y, z, c, o = {}) =>
  put(g, memo(geos, `l${pts}`, () => new THREE.LatheGeometry(pts.map((p) => new THREE.Vector2(...p)), 32)), x, y, z, c,
    { ...o, mat: o.mat || memo(mats, `ds${c}${o.rough}${o.metal}`, () => { const m = makeMat(c, o); m.side = THREE.DoubleSide; return m; }) });
/** Thin double-sided panel cut from a list of [x, y] points: wings, sails, flags. */
export const sheet = (g, pts, x, y, z, c, o = {}) => put(g, memo(geos, `sh${pts}`, () => new THREE.ShapeGeometry(new THREE.Shape(pts.map((p) => new THREE.Vector2(...p))))), x, y, z, c,
  { ...o, mat: memo(mats, `sh${c}${o.rough}`, () => { const m = makeMat(c, o); m.side = THREE.DoubleSide; return m; }) });
export const group = (g, x = 0, y = 0, z = 0) => { const n = new THREE.Group(); n.position.set(x, y, z); g.add(n); return n; };

/* ---------- palette and helpers shared by every scene ---------- */
export const C = {
  cab: '#5d958f', cabD: '#467872', top: '#fbf4e8', wood: '#c98f56', woodD: '#94613a', woodL: '#e8c18c',
  brass: '#d9a441', steel: '#ccd4d8', dark: '#3a3840', red: '#d4453f', redD: '#ad322f', cream: '#fbf1dc',
  white: '#fffdf8', green: '#3f7d55', greenD: '#2f6446', pink: '#f4a9b0', choc: '#6b4029', dough: '#f3d9a8',
  cookie: '#cf8d4a', blue: '#7fb0cf', yolk: '#f7bf47', honey: '#eda62f',
};
export const metal = { metal: 0.65, rough: 0.32 };
export const brass = { metal: 0.6, rough: 0.35 };
export const ring = (n, f, off = 0) => { for (let i = 0; i < n; i++) f((i / n) * Math.PI * 2 + off, i); };

/** Printed text on a flat panel. Outside a browser (tests) the panel is blank. */
export function label(g, text, w, h, x, y, z, { ink = '#3b2a1c', paper = null, font = 'Georgia, serif', rot, weight = 'bold' } = {}) {
  const m = memo(mats, ['label', text, w, h, ink, paper, font, weight].join(), () => {
    const material = new THREE.MeshStandardMaterial({ roughness: 0.9, transparent: !paper, color: paper || '#fff' });
    if (typeof document === 'undefined') return material;
    const cv = document.createElement('canvas'), px = 220; cv.width = Math.ceil(w * px); cv.height = Math.ceil(h * px);
    const c = cv.getContext('2d'), rows = text.split('\n');
    if (paper) { c.fillStyle = paper; c.fillRect(0, 0, cv.width, cv.height); }
    let size = cv.height / rows.length * 0.8;
    c.font = `${weight} ${size}px ${font}`;
    size *= Math.min(1, cv.width * 0.92 / Math.max(...rows.map((r) => c.measureText(r).width)));
    c.font = `${weight} ${size}px ${font}`; c.fillStyle = ink; c.textAlign = 'center'; c.textBaseline = 'middle';
    rows.forEach((r, i) => c.fillText(r, cv.width / 2, cv.height * (i + 0.5) / rows.length));
    material.map = new THREE.CanvasTexture(cv); material.map.colorSpace = THREE.SRGBColorSpace; material.map.anisotropy = 8; material.color.set('#fff');
    return material;
  });
  const p = put(g, memo(geos, `pl${w},${h}`, () => new THREE.PlaneGeometry(w, h)), x, y, z, '#fff', { mat: m, rot, shadow: false });
  return p;
}

/** Seconds of animation while switched on; pausing keeps the pose instead of jumping back. */
export const run = (p, t, k) => { const d = t - (p.lt ?? t); p.lt = t; p.c = (p.c || 0) + d * k; return p.c; };
export const smooth = (v) => { const u = Math.min(1, Math.max(0, v)); return u * u * (3 - 2 * u); };
export const flame = (g, x, y, z, r = 0.05, c = '#ffb84d') => ball(g, r, x, y, z, c, { glow: 1, unlit: true, rough: 1, s: [1, 1.9, 1], shadow: false });
export const flicker = (f, r, t, i = 0) => { f.scale.y = r * 1.9 * (1 + Math.sin(t * 11 + i * 2.3) * 0.13); };

export function mug(g, c, x = 0, y = 0, z = 0, drink = C.choc) {
  cyl(g, 0.12, 0.105, 0.24, x, y, z, c, { rough: 0.35 });
  cyl(g, 0.1, 0.1, 0.012, x, y + 0.235, z, drink);
  tor(g, 0.07, 0.022, x + 0.14, y + 0.12, z, c, { rough: 0.35 });
}

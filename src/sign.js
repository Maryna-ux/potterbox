// The scene's name as a graphic title, lettered like the Potterbox logo. Optional: a room is finished without it.
import * as THREE from 'three';
import { ball } from './kit.js';

const PX = 200, FONT = '"Fredoka Variable", ui-rounded, system-ui, sans-serif';
const LIFT = [0, 2, -3, 1, -2, 2, -1], TILT = [-5, 4, -4, 5, -3, 4, -5];

/** Where every letter goes, in logo units (letters are 60 tall), and the scale that fits them on the panel. */
function plan(c, text, w, h) {
  const letters = [], stars = []; let n = 0, wide = 0;
  const rows = text.split('\n').map((row, line) => {
    let x = 0; const mine = [];
    [...row].forEach((ch, i) => {
      if (ch === ' ') { x += 17; return; }
      const size = i === 0 || row[i - 1] === ' ' ? 70 : 60;
      c.font = `700 ${size}px ${FONT}`; const a = c.measureText(ch).width;
      mine.push({ ch, size, x: x + a / 2, y: 74 + line * 62 + LIFT[n % 7], tilt: TILT[n % 7] * Math.PI / 180, line }); x += a + 5; n++;
    });
    wide = Math.max(wide, x - 5); return [mine, x - 5];
  });
  rows.forEach(([mine, len]) => mine.forEach((l) => letters.push({ ...l, x: l.x + (wide - len) / 2 })));
  const top = letters.filter((l) => l.line === 0), low = top.filter((l, i) => i && /[aceimnorsuvwxz]/.test(l.ch)); // stars sit over short letters
  [low[Math.floor(low.length * 0.3)], low.at(-1)].forEach((l, i) => l && stars.push([l.x, 17, i ? 8 : 10]));
  const W = wide + 30, H = 74 + (rows.length - 1) * 62 + 34, s = Math.min(w * PX / W, h * PX / H);
  return { letters, stars, s, ox: (w * PX - W * s) / 2 + 15 * s, oy: (h * PX - H * s) / 2 };
}
const starPath = (c, x, y, r) => { const q = r * 0.18; c.beginPath(); c.moveTo(x, y - r); c.quadraticCurveTo(x + q, y - q, x + r, y); c.quadraticCurveTo(x + q, y + q, x, y + r); c.quadraticCurveTo(x - q, y + q, x - r, y); c.quadraticCurveTo(x - q, y - q, x, y - r); c.closePath(); };

function paint(cv, text, w, h) {
  const c = cv.getContext('2d'); c.setTransform(1, 0, 0, 1, 0, 0); c.clearRect(0, 0, cv.width, cv.height);
  const { letters, stars, s, ox, oy } = plan(c, text, w, h);
  c.textAlign = 'center'; c.lineJoin = 'round';
  // the same four layers as the logo: cream edge, raised side, green stroke, gold face
  for (const [colour, stroke, down] of [['#fff8ea', 21, 3], ['#142a27', 12, 5], ['#23413d', 12, 0], ['gold', 2.5, 0]]) {
    c.lineWidth = stroke;
    for (const l of letters) {
      c.setTransform(s, 0, 0, s, ox + l.x * s, oy + (l.y + down) * s);
      const g = c.createLinearGradient(0, -48, 0, 4); g.addColorStop(0, '#fff0a6'); g.addColorStop(0.45, '#ffcf47'); g.addColorStop(1, '#f59a23');
      c.rotate(l.tilt); c.font = `700 ${l.size}px ${FONT}`; c.fillStyle = c.strokeStyle = colour === 'gold' ? g : colour; c.strokeText(l.ch, 0, 0); c.fillText(l.ch, 0, 0);
    }
    c.setTransform(s, 0, 0, s, ox, oy + down * s); c.fillStyle = c.strokeStyle = colour === 'gold' ? '#fff0a6' : colour;
    for (const [x, y, r] of stars) { starPath(c, x, y, r); c.stroke(); c.fill(); }
  }
}

function face(text, w, h) {
  const m = new THREE.MeshBasicMaterial({ transparent: true, depthWrite: false, toneMapped: false }); // the logo's exact colours, readable at night
  if (typeof document === 'undefined') return m;
  const cv = document.createElement('canvas'); cv.width = Math.ceil(w * PX); cv.height = Math.ceil(h * PX);
  const draw = () => paint(cv, text, w, h); draw();
  m.map = new THREE.CanvasTexture(cv); m.map.colorSpace = THREE.SRGBColorSpace; m.map.anisotropy = 8;
  if (!document.fonts.check(`700 60px ${FONT}`, text)) document.fonts.load(`700 60px ${FONT}`, text).then(() => { draw(); m.map.needsUpdate = true; }, () => {});
  return m;
}

/** A catalogue entry for a scene. It sits on the scene's name board (crown.js) or floats; see hungOn in logic.js. */
export function roomSign(scene, text, [w, h] = [4.6, 1.95]) {
  let panel, side;
  return {
    id: `sign_${scene}`, name: 'Room sign', cat: 'sign', kind: 'sign', size: [w, h, 0.2], optional: true, act: ['Sparkle', 'Stop sparkling'],
    build(g, p) {
      panel ||= new THREE.Mesh(new THREE.PlaneGeometry(w, h), face(text, w, h));
      side ||= Object.assign(panel.material.clone(), { color: new THREE.Color('#9a7648') });
      for (const z of [-0.12, -0.09, -0.06, -0.03, 0]) { const q = panel.clone(); if (z) q.material = side; q.position.set(0, h / 2, z); q.renderOrder = 3 + z; g.add(q); } // thick, like cut wood
      p.s = Array.from({ length: 9 }, (_, i) => ball(g, 0.04, 0, h / 2, 0.05, i % 2 ? '#fff6c4' : '#ffffff', { unlit: true, glow: 1, shadow: false }));
    },
    tick(p, t, k) {
      p.s.forEach((s, i) => { const u = (t * 0.45 + i * 0.37) % 1, n = Math.floor(t * 0.45 + i * 0.37) + i * 5; s.visible = k > 0.05; s.position.set(Math.sin(n * 12.9) * (w / 2 - 0.15), h / 2 + Math.sin(n * 7.3) * (h / 2 - 0.15), 0.05); s.scale.setScalar(0.07 * Math.sin(u * Math.PI) * k + 0.001); });
    },
  };
}

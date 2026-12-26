// The room sign's own place: a piece of wall below the front-left edge of the floor, with a row of tiles at its foot.
// Each one is made of its scene's materials and dressed with miniatures of its scene's things.
import * as THREE from 'three';
import { box, ball, sheet } from './kit.js';
import { ROOM, DOCK, SPOT } from './logic.js';

const L = -4.75, R = 2.25, W = R - L, MID = (L + R) / 2, FRONT = ROOM.half + 0.125, DEPTH = 1.25, FOOT = -2.65, TOP = -0.46;
const pick = (list, i) => list[(Math.imul(i + 11, 2654435761) >>> 9) % list.length];

// wall: [style, colours]; tiles: colours (two = a checkerboard); board: behind the sign; props: [id, x, z, turn, size, switched on]
const LOOKS = {
  greenhouse: { wall: ['brick', ['#a9583b', '#b5654a', '#9c4e34', '#bd7052']], tiles: ['#b9b39c', '#aaa68f', '#c4bda6', '#9fa588'], trim: '#f1f4ea', board: '#2f5a3f',
    props: [['g_umbrella', -4.2, 5.75, 0, 0.55], ['g_mandrake', 1.72, 5.7, 0, 0.92, 1], ['g_pots', -2.7, 6.02, 0, 0.62], ['g_toad', -1.1, 6.05, 0.4, 0.75], ['g_can', 0.45, 6.02, 0, 0.62]] },
  hogwarts: { wall: ['stone', ['#a89d88', '#9a907c', '#b5aa94', '#8f8573']], tiles: ['#cdbf9f', '#8b806c'], trim: '#c9bda3', board: '#6d1f2a',
    props: [['h_armour', -4.2, 5.75, 0, 0.62], ['h_hat', 1.7, 5.72, 0, 1.25], ['h_books', -2.8, 6.02, 0.3, 0.72], ['h_hedwig', -1.15, 6.02, 0.2, 0.7], ['h_cup', 0.35, 6.02, 0, 0.62]] },
  burrow: { wall: ['plank', ['#8fae6a', '#83a25f', '#9ab977', '#7c9a59']], tiles: ['#c98d55', '#b97d47', '#d29a62', '#bf854d'], trim: '#7a4d2e', board: '#7c3f24',
    props: [['b_brooms', -4.2, 5.75, 0, 0.68], ['b_gnome', 1.75, 5.72, 0, 1.45, 1], ['b_wellies', -2.75, 6.02, 0, 0.6], ['b_duck', -1.15, 6.02, 0.3, 0.95], ['b_pumpkin', 0.35, 6.02, 0, 0.8]] },
  hagrid: { wall: ['cobble', ['#9b9384', '#8b8374', '#aaa08f', '#7f7768']], tiles: ['#8a6a48', '#7c5e3f', '#977551', '#836443'], trim: '#5c3c26', board: '#3f2a1c',
    props: [['d_boots', -4.15, 5.75, 0.2, 0.75], ['d_pumpkin', 1.65, 5.72, 0, 1.05], ['d_egg', -2.7, 6.02, 0, 0.72], ['d_cake', -1.1, 6.02, 0, 0.75, 1], ['d_small', 0.4, 6.02, 0, 0.8]] },
  myrtle: { wall: ['tile', ['#3f8a80', '#478f86', '#388076', '#4d998f']], tiles: ['#eef2ee', '#2f6e66'], trim: '#dfe8e4', board: '#16423f',
    props: [['m_mop', -4.25, 5.75, 0, 0.78], ['m_cauldron', 1.7, 5.7, 0, 1.15, 1], ['m_rolls', -2.75, 6.02, 0, 0.72], ['m_diary', -1.1, 6.02, 0.2, 0.7], ['m_cakes', 0.4, 6.02, 0, 0.68]] },
  gringotts: { wall: ['stone', ['#ece4d3', '#e2d8c4', '#f4eddf', '#d9cfba']], tiles: ['#f2ece0', '#4a4650'], trim: '#dba53a', board: '#7a1f2c',
    props: [['v_statue', -4.2, 5.75, 0, 0.62], ['v_gold', 1.6, 5.72, 0, 0.58], ['v_sacks', -2.7, 6.0, 0, 0.55], ['v_cup', -1.1, 6.02, 0, 0.85], ['v_coins', 0.35, 6.02, 0, 0.9]] },
  ministry: { wall: ['tile', ['#1f5a4c', '#1a5145', '#256655', '#17483d']], tiles: ['#3a2f3a', '#5a3b34', '#443440', '#4f3631'], trim: '#dba53a', board: '#241a33',
    props: [['n_phone', -4.2, 5.75, 0, 0.58], ['n_prophecy', 1.72, 5.72, 0, 1.5, 1], ['n_prophet', -2.75, 6.02, 0, 0.8], ['n_scales', -1.1, 6.02, 0, 0.8], ['n_quill', 0.4, 6.02, 0, 0.85]] },
  grimmauld: { wall: ['plank', ['#3f4a34', '#384230', '#46523a', '#333c2b']], tiles: ['#5a3d2a', '#4e3424', '#64452f', '#533828'], trim: '#8d6b3a', board: '#1f2a22',
    props: [['s_umbrella', -4.25, 5.75, 0, 0.88], ['s_kreacher', 1.7, 5.72, 0, 1.0], ['s_silver', -2.75, 6.02, 0, 0.72], ['s_locket', -1.15, 6.02, 0, 0.8, 1], ['s_butterbeer', 0.35, 6.02, 0, 0.85]] },
  quidditch: { wall: ['plank', ['#a32c33', '#d9a531', '#2d5a9a', '#e0b83c', '#2f7a4c', '#c9cdd3']], tiles: ['#6fae4a', '#7fbd57', '#76b650', '#68a544'], trim: '#8a5a30', board: '#25406e',
    props: [['q_hoops', -4.05, 5.6, 0, 0.4], ['q_cup', 1.72, 5.72, 0, 0.75], ['q_quaffle', -2.65, 6.02, 0, 0.85], ['q_bludger', -1.15, 6.02, 0, 0.8], ['q_kit', 0.35, 6.02, 0, 0.75]] },
  office: { wall: ['stone', ['#c9b697', '#c2ae8e', '#d0bea1', '#bba686']], tiles: ['#4b4788', '#3d3a72'], trim: '#d2a044', board: '#33306a',
    props: [['o_candles', -4.25, 5.72, 0, 0.7, 1], ['o_fawkes', 1.65, 5.68, 0, 0.62], ['o_drops', -2.75, 6.02, 0, 0.85], ['o_frog', -1.15, 6.02, 0, 0.8], ['o_letter', 0.35, 6.02, 0, 0.8]] },
};

/** The bricks, planks or tiles on the face of the wall. */
function face(g, [style, colours]) {
  const [w, h, d, shift] = { brick: [0.5, 0.2, 0.05, 1], stone: [0.875, 0.42, 0.06, 1], plank: [0.28, TOP - FOOT, 0.05, 0], tile: [0.35, 0.35, 0.04, 0], cobble: [0.42, 0.36, 0.2, 1] }[style];
  const rows = Math.round((TOP - FOOT) / h), H = (TOP - FOOT) / rows, cols = Math.round(W / w), C = W / cols;
  for (let r = 0; r < rows; r++) for (let c = 0; c < cols + (shift && r % 2 ? 1 : 0); c++) {
    const half = shift && r % 2, a = Math.max(L, L + (c - (half ? 0.5 : 0)) * C), b = Math.min(R, L + (c + (half ? 0.5 : 1)) * C), i = r * 31 + c, colour = style === 'plank' ? colours[c % colours.length] : pick(colours, i);
    if (style === 'cobble') ball(g, 1, (a + b) / 2, FOOT + (r + 0.5) * H, FRONT - 0.03, colour, { s: [(b - a) / 2 * 1.02, H / 2 * 1.05, 0.085], rough: 1 });
    else box(g, b - a - 0.025, H - 0.025, d, (a + b) / 2, FOOT + r * H + 0.012, FRONT, colour, { r: 0.012, rough: style === 'tile' ? 0.3 : 0.9 });
  }
}

function buildPorch(g, id, defs) {
  const { wall, tiles, trim, board, props } = LOOKS[id], ticks = [];
  box(g, W, TOP - FOOT + 0.2, 0.3, MID, FOOT - 0.2, FRONT - 0.17, trim, { r: 0.02, rough: 0.9 }); face(g, wall);
  // the tiles
  const n = 14, s = W / n, m = 2, sz = (DEPTH - 0.06) / m;
  box(g, W + 0.12, 0.26, DEPTH + 0.08, MID, FOOT - 0.3, FRONT + DEPTH / 2, trim, { r: 0.05, rough: 0.85 });
  for (let x = 0; x < n; x++) for (let z = 0; z < m; z++) box(g, s - 0.03, 0.08, sz - 0.03, L + s * (x + 0.5), FOOT - 0.07, FRONT + 0.03 + sz * (z + 0.5), tiles.length === 2 ? tiles[(x + z) % 2] : pick(tiles, x * 7 + z), { r: 0.012, rough: 0.7 });
  // end posts and the framed board the sign hangs on
  [L, R].forEach((x) => { box(g, 0.2, TOP - FOOT + 0.02, 0.24, x, FOOT, FRONT, trim, { r: 0.03 }); ball(g, 0.13, x, TOP + 0.1, FRONT + 0.06, '#dba53a', { metal: 0.6, rough: 0.3 }); });
  const [bw, bh] = [5.1, 1.95], by = DOCK.y + 0.1;
  box(g, bw + 0.2, bh + 0.2, 0.08, DOCK.x, by - 0.1, FRONT + 0.03, '#d2a044', { metal: 0.5, rough: 0.35, r: 0.05 }); box(g, bw, bh, 0.05, DOCK.x, by, FRONT + 0.06, board, { r: 0.03, rough: 1 });
  [-1, 1].forEach((k) => [0.12, bh - 0.12].forEach((y) => ball(g, 0.05, DOCK.x + k * (bw / 2 - 0.12), by + y, FRONT + 0.09, '#f3cf7a', { metal: 0.6, rough: 0.3, s: [1, 1, 0.5] })));
  const star = (x, y, r) => { const q = r * 0.2; sheet(g, [[0, r], [q, q], [r, 0], [q, -q], [0, -r], [-q, -q], [-r, 0], [-q, q]], x, y, FRONT + 0.1, '#e9bd55', { rough: 0.5 }); };
  star(DOCK.x, by + bh / 2, 0.5); star(DOCK.x - 1.1, by + bh / 2, 0.24); star(DOCK.x + 1.1, by + bh / 2, 0.24); // seen while the sign is still in the box
  for (const [item, x, z, turn, size, on = 0] of props) {
    const def = defs[item], body = new THREE.Group(), p = { seed: x * 3 + 20 };
    def.build(body, p); def.tick?.(p, 0, on); body.position.set(x, FOOT + 0.01, z); body.rotation.y = turn; body.scale.setScalar(size); g.add(body);
    if (def.tick) ticks.push((t) => def.tick(p, t, on));
  }
  return (t) => ticks.forEach((f) => f(t));
}

/** A catalogue entry for a scene: it starts in the box, clicks onto the room, and can be moved anywhere. */
export const roomSpot = (scene, defs) => ({
  id: `spot_${scene}`, name: 'Sign wall', cat: 'sign', kind: 'spot', size: [7.3, 2.7, 1.9], optional: true,
  build(g, p) { const all = new THREE.Group(); all.position.set(-SPOT.x, -SPOT.y, -SPOT.z); g.add(all); p.tick = buildPorch(all, scene, defs); },
  tick(p, t) { p.tick(t); },
});
export const PORCHES = LOOKS;

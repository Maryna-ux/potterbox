// Pure placement rules: no rendering in here, so it can be unit-tested in Node.
// Items are plain objects {uid,id,x,y,z,r,parent,on}; (x,z) is the centre, y the bottom,
// r counts quarter turns. A model faces +z at r=0 and +x at r=1.

export const ROOM = { half: 5, h: 5.5 }; // h is set per scene
const EPS = 0.02;

/** The room sign and its wall hang outside the room, so they never get in the way of anything. */
export const isLoose = (def) => def.kind === 'sign' || def.kind === 'spot';

export const dims = (def, r) => (r % 2 ? [def.size[2], def.size[1], def.size[0]] : def.size);

export const rotXZ = (x, z, r) => [[x, z], [z, -x], [-x, -z], [-z, x]][((r % 4) + 4) % 4];

export function aabb(def, p) {
  const [w, h, d] = dims(def, p.r);
  return [p.x - w / 2, p.y, p.z - d / 2, p.x + w / 2, p.y + h, p.z + d / 2];
}

const overlap = (a, b) =>
  a[0] < b[3] - EPS && b[0] < a[3] - EPS &&
  a[1] < b[4] - EPS && b[1] < a[4] - EPS &&
  a[2] < b[5] - EPS && b[2] < a[5] - EPS;

const inRoom = ([x0, y0, z0, x1, y1, z1]) => {
  const H = ROOM.half + EPS;
  return x0 >= -H && z0 >= -H && x1 <= H && z1 <= H && y0 >= -EPS && y1 <= ROOM.h + EPS;
};

/** World-space rectangles on which small things can stand. */
export function surfacesOf(def, it) {
  return (def.surfaces || []).map(([cx, cz, w, d, y, clear = 9]) => {
    const [ox, oz] = rotXZ(cx, cz, it.r);
    const [sw, sd] = it.r % 2 ? [d, w] : [w, d];
    return {
      parent: it.uid, y: it.y + y, clear,
      x0: it.x + ox - sw / 2, x1: it.x + ox + sw / 2,
      z0: it.z + oz - sd / 2, z1: it.z + oz + sd / 2,
    };
  });
}

const FLOOR = { parent: null, y: 0, clear: 9, x0: -ROOM.half, x1: ROOM.half, z0: -ROOM.half, z1: ROOM.half };

export function descendants(items, uid) {
  const out = [];
  const walk = (id) => items.forEach((i) => { if (i.parent === id) { out.push(i); walk(i.uid); } });
  walk(uid);
  return out;
}

/** Remember where riders sit relative to the thing that carries them. */
export const relativeTo = (base, riders) => riders.map((i) => {
  const [x, z] = rotXZ(i.x - base.x, i.z - base.z, -base.r);
  return { uid: i.uid, id: i.id, x, z, y: i.y - base.y, r: i.r - base.r };
});

export const ridersAt = (base, rels) => rels.map((q) => {
  const [x, z] = rotXZ(q.x, q.z, base.r);
  return { uid: q.uid, id: q.id, x: base.x + x, z: base.z + z, y: base.y + q.y, r: (((base.r + q.r) % 4) + 4) % 4 };
});

export function isLegal(defs, p, others) {
  const def = defs[p.id];
  if (isLoose(def)) return true;
  const box = aabb(def, p);
  if (!inRoom(box)) return false;
  // A host and its riders may share space: standing on or inside it is the point.
  return others.every((o) => {
    if (o.uid === p.parent || (o.parent !== null && o.parent === p.uid)) return true;
    const od = defs[o.id];
    if (isLoose(od)) return true;
    if ((def.kind === 'rug') !== (od.kind === 'rug')) return true;
    return !overlap(box, aabb(od, o));
  });
}

const OFFSETS = [];
for (let a = -10; a <= 10; a++) for (let b = -10; b <= 10; b++) OFFSETS.push([a, b, Math.hypot(a, b)]);
OFFSETS.sort((p, q) => p[2] - q[2]);

const clamp = (v, lo, hi) => Math.min(hi, Math.max(lo, v));
const snap = (v, lo, hi, step) => clamp(lo + Math.round((v - lo) / step) * step, lo, hi);

/** Snap to the support, then slide to the closest free spot within `reach`. */
function settle(defs, base, a, b, make, others, rels, step, reach) {
  const [av, a0, a1] = a, [bv, b0, b1] = b;
  const fits = (p) => isLegal(defs, p, others) && ridersAt(p, rels).every((q) => isLegal(defs, q, others));
  const first = make(snap(av, a0, a1, step), snap(bv, b0, b1, step));
  for (const [i, j, dist] of OFFSETS) {
    if (dist * step > reach) break;
    const p = { ...base, ...make(snap(av + i * step, a0, a1, step), snap(bv + j * step, b0, b1, step)) };
    if (fits(p)) return { ...p, ok: true };
  }
  return { ...base, ...first, ok: false };
}

function onSurface(defs, def, base, s, x, z, others, rels, reach) {
  const [w, , d] = dims(def, base.r);
  const step = def.kind === 'small' ? 0.125 : 0.25;
  return settle(defs, { ...base, parent: s.parent, y: s.y },
    [x, s.x0 + w / 2, s.x1 - w / 2], [z, s.z0 + d / 2, s.z1 - d / 2],
    (nx, nz) => ({ x: nx, z: nz }), others, rels, step, reach);
}

function onWall(defs, def, base, r, u, y, others, rels, reach) {
  const [w, h, d] = def.size;
  const H = ROOM.half;
  return settle(defs, { ...base, parent: null, r },
    [u, -H + w / 2, H - w / 2], [y, 0, def.door ? 0 : ROOM.h - h], // doorways stand on the floor
    (nu, ny) => (r ? { x: -H + d / 2, z: nu, y: ny } : { x: nu, z: -H + d / 2, y: ny }),
    others, rels, 0.125, reach);
}

const fitsOn = (def, r, s) => {
  const [w, h, d] = dims(def, r);
  return w <= s.x1 - s.x0 + EPS && d <= s.z1 - s.z0 + EPS && h <= s.clear;
};

/** Where would item `p` land when pointing along `ray` ({o:[x,y,z], d:[x,y,z]})? */
export function placeByRay(defs, p, ray, others, rels = [], { auto = false } = {}) {
  const def = defs[p.id];
  const { o, d } = ray;
  const H = ROOM.half;
  if (def.kind === 'wall') {
    const tx = (-H - o[0]) / d[0], tz = (-H - o[2]) / d[2];
    const left = tx < tz;
    const t = Math.min(tx, tz);
    return onWall(defs, def, p, left ? 1 : 0, left ? o[2] + d[2] * t : o[0] + d[0] * t, o[1] + d[1] * t, others, rels, 0.75);
  }
  let support = FLOOR, best = Infinity, x, z;
  const at = (y) => { const t = (y - o[1]) / d[1]; return [t, o[0] + d[0] * t, o[2] + d[2] * t]; };
  [, x, z] = at(0);
  if (def.kind === 'small') {
    for (const it of others) for (const s of surfacesOf(defs[it.id], it)) {
      const [t, sx, sz] = at(s.y);
      if (t < best && sx >= s.x0 && sx <= s.x1 && sz >= s.z0 && sz <= s.z1 && fitsOn(def, p.r, s)) {
        best = t; support = s; x = sx; z = sz;
      }
    }
  }
  let r = p.r;
  // Furniture turns its back to whichever wall is nearer until the player rotates it.
  if (auto && def.kind === 'floor') r = x < z ? 1 : 0;
  return onSurface(defs, def, { ...p, r }, support, x, z, others, rels, def.kind === 'small' ? 0.6 : 1.25);
}

/** Where the sign wall (porch.js) is attached: below the floor's front-left edge. It can be taken off and moved about in
    its own upright plane, so its z never changes. */
export const SPOT = { x: -1.25, y: -2.95, z: 5.75 };
/** Where the sign hangs when its wall is attached. A sign on the wall has the wall as its parent and moves with it. */
export const DOCK = { x: -1.65, y: -2.6, z: 5.32 };
export const hungOn = (spot) => ({ x: spot.x + DOCK.x - SPOT.x, y: spot.y + DOCK.y - SPOT.y, z: spot.z + DOCK.z - SPOT.z, r: 0, parent: spot.uid });
/** A sign without a wall (no parent) floats in front of the room: x and y are measured on the screen, in room units from
    the middle of the room, and z is 0. This is where it starts. */
export const floating = () => ({ x: -4.7, y: -4.35 - (ROOM.h / 2 - 0.4) * 0.85, z: 0, r: 0, parent: null });

/** Find any sensible free spot (used when a tray card is clicked instead of dragged). */
export function autoPlace(defs, p, others) {
  const def = defs[p.id];
  if (def.kind === 'spot') return { ...p, ...SPOT, r: 0, parent: null, ok: true };
  if (def.kind === 'sign') { const spot = others.find((o) => defs[o.id].kind === 'spot'); return { ...p, ...(spot ? hungOn(spot) : floating()), ok: true }; }
  const H = ROOM.half;
  const tries = [];
  if (def.kind === 'wall') {
    // eye level first, then higher, then lower; left to right along both walls
    const ys = []; for (let y = 2.75; y <= ROOM.h; y += 0.25) ys.push(y); for (let y = 2.5; y >= 0.5; y -= 0.25) ys.push(y);
    for (const y of ys) for (let u = -H + def.size[0] / 2; u <= H; u += 0.25) for (const r of [0, 1])
      tries.push(() => onWall(defs, def, p, r, u, y, others, [], 0));
  } else if (def.kind === 'small') {
    for (const it of others) for (const s of surfacesOf(defs[it.id], it)) if (fitsOn(def, p.r, s))
      for (let x = s.x0; x <= s.x1; x += 0.25) for (let z = s.z1; z >= s.z0; z -= 0.25)
        tries.push(() => onSurface(defs, def, p, s, x, z, others, [], 0));
  } else if (def.hugsWall) {
    for (let u = -H; u <= H; u += 0.25) tries.push(() => onSurface(defs, def, { ...p, r: 0 }, FLOOR, u, -H, others, [], 0));
    for (let u = -H; u <= H; u += 0.25) tries.push(() => onSurface(defs, def, { ...p, r: 1 }, FLOOR, -H, u, others, [], 0));
  }
  if (def.kind !== 'wall') for (const [i, j] of OFFSETS)
    tries.push(() => onSurface(defs, def, p, FLOOR, i / 2, 1 + j / 2, others, [], 0));
  for (const t of tries) { const q = t(); if (q.ok) return q; }
  return null;
}

/** Expand the compact EXAMPLE layout into item records. */
export function expandLayout(defs, layout) {
  const out = [];
  let uid = 1;
  const add = (id, x, y, z, r, parent) => { const it = { uid: uid++, id, x, y, z, r, parent, on: !!defs[id].on }; out.push(it); return it; };
  let host;
  for (const e of layout) {
    if (Array.isArray(e[0])) {
      for (const [id, dx, dz, r, s = 0] of e) {
        const [ox, oz] = rotXZ(dx, dz, host.r);
        add(id, host.x + ox, surfacesOf(defs[host.id], host)[s].y, host.z + oz, (host.r + r) % 4, host.uid);
      }
    } else if (e[4] === 'wall') {
      const [id, u, y, r] = e, back = -ROOM.half + defs[id].size[2] / 2;
      host = r ? add(id, back, y, u, 1, null) : add(id, u, y, back, 0, null);
    } else host = add(e[0], e[1], 0, e[2], e[3], null);
  }
  return out;
}

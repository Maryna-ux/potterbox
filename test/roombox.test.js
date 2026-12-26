import test from 'node:test';
import assert from 'node:assert/strict';
import * as THREE from 'three';
import { SCENES, DEFS } from '../src/scenes/index.js';
import { ROOM, DOCK, SPOT, isLegal, expandLayout, placeByRay, autoPlace, relativeTo, ridersAt, descendants, surfacesOf, dims } from '../src/logic.js';

const item = (id, x, z, r = 0, extra = {}) => ({ uid: id, id, x, y: 0, z, r, parent: null, on: false, ...extra });
// A ray parallel to the game camera's view, passing through a given point.
const rayTo = (x, y, z) => { const d = [-0.6, -0.53, -0.6]; return { o: [x - d[0] * 30, y - d[1] * 30, z - d[2] * 30], d }; };
// The space a model takes up. Passing effects, such as the sound waves of a scream, are not part of it.
const sizeOf = (g) => { const fx = []; g.traverse((o) => { if (o.userData.effect) fx.push(o); }); fx.forEach((o) => o.removeFromParent()); return new THREE.Box3().setFromObject(g, true); };

test('scene catalogues are consistent', () => {
  const all = SCENES.flatMap((s) => s.catalog);
  assert.equal(Object.keys(DEFS).length, all.length, 'ids are unique across scenes');
  for (const s of SCENES) for (const d of s.catalog) assert.ok(s.cats.some(([c]) => c === d.cat), `${d.id} has a tab`);
});

for (const scene of SCENES) {
  test(`${scene.id}: every model builds, animates and stays inside its declared size`, () => {
    const bad = [];
    for (const def of scene.catalog) {
      const g = new THREE.Group(), p = { seed: 1 };
      def.build(g, p);
      def.tick?.(p, 1.3, def.on ? 1 : 0);
      const b = sizeOf(g), [w, h, d] = def.size, tol = 0.08;
      if (b.min.x < -w / 2 - tol || b.max.x > w / 2 + tol || b.min.z < -d / 2 - tol || b.max.z > d / 2 + tol || b.min.y < -tol || b.max.y > h + tol)
        bad.push(`${def.id} size ${def.size} got x ${b.min.x.toFixed(2)}..${b.max.x.toFixed(2)} y ${b.min.y.toFixed(2)}..${b.max.y.toFixed(2)} z ${b.min.z.toFixed(2)}..${b.max.z.toFixed(2)}`);
      for (let t = 1.4; t < 14; t += 0.7) for (const k of [0, 0.5, 1]) def.tick?.(p, t, k);
      g.traverse((o) => assert.ok([...o.position, ...o.scale, o.rotation.x, o.rotation.y, o.rotation.z].every(Number.isFinite), `${def.id} animates to NaN`));
    }
    assert.deepEqual(bad, []);
  });

  test(`${scene.id}: the example layout is legal`, () => {
    ROOM.h = scene.height;
    const all = expandLayout(DEFS, scene.example), bad = [];
    for (const i of all) {
      if (!isLegal(DEFS, i, [])) bad.push(`${i.id} leaves the room`);
      else for (const o of all) if (o.uid > i.uid && !isLegal(DEFS, i, [o])) bad.push(`${i.id}@${i.x},${i.y},${i.z} hits ${o.id}@${o.x},${o.y},${o.z}`);
      const host = all.find((h) => h.uid === i.parent);
      if (host) {
        const [w, h, d] = dims(DEFS[i.id], i.r);
        if (!surfacesOf(DEFS[host.id], host).some((s) => Math.abs(s.y - i.y) < 1e-6 && h <= s.clear &&
          i.x - w / 2 >= s.x0 - 0.03 && i.x + w / 2 <= s.x1 + 0.03 && i.z - d / 2 >= s.z0 - 0.03 && i.z + d / 2 <= s.z1 + 0.03)) bad.push(`${i.id} hangs off ${host.id}`);
      }
    }
    const used = (id) => all.filter((i) => i.id === id).length;
    for (const d of scene.catalog) if (used(d.id) > d.count) bad.push(`${d.id} used too often`);
    assert.deepEqual(bad, []);
    assert.ok(all.length >= scene.total * 0.8, `only ${all.length} of ${scene.total} used`);
    ROOM.h = 5.5;
  });

  test(`${scene.id}: the room sign is a bonus that gets in nobody's way`, () => {
    ROOM.h = scene.height;
    const signs = scene.catalog.filter((d) => d.optional), all = expandLayout(DEFS, scene.example);
    assert.deepEqual(signs.map((d) => d.kind), ['sign', 'spot']);
    assert.ok(!all.some((i) => DEFS[i.id].optional), 'hanging it is up to the player');
    assert.equal(scene.total, scene.catalog.reduce((n, d) => n + d.count, 0) - 2);
    const spot = autoPlace(DEFS, { uid: 998, id: signs[1].id, x: 0, y: 0, z: 0, r: 0, parent: null }, all); all.push(spot);
    const sign = autoPlace(DEFS, { uid: 999, id: signs[0].id, x: 0, y: 0, z: 0, r: 0, parent: null }, all);
    ROOM.h = 5.5;
    assert.ok(sign.ok); assert.ok(['x', 'y', 'z'].every((k) => Math.abs(sign[k] - DOCK[k]) < 1e-9), 'it goes to its own place');
    ROOM.h = scene.height;
    assert.ok(all.every((i) => isLegal(DEFS, i, [sign])));
    ROOM.h = 5.5;
  });

  test(`${scene.id}: clicking cards finds room for nearly everything`, () => {
    ROOM.h = scene.height;
    const placed = [], missed = []; let uid = 1;
    for (const d of scene.catalog) for (let i = 0; i < d.count; i++) {
      const p = autoPlace(DEFS, { uid: uid++, id: d.id, x: 0, y: 0, z: 0, r: 0, parent: null }, placed);
      if (p) placed.push(p); else missed.push(d.id);
    }
    ROOM.h = 5.5;
    assert.ok(missed.length <= scene.total * 0.12, `no room for ${missed}`);
  });
}

// A small furniture set of its own, so these rules do not depend on any scene.
const KIT = {
  oven: { kind: 'floor', hugsWall: true, size: [1.5, 1.75, 1.25] }, fridge: { kind: 'floor', hugsWall: true, size: [1.75, 3.5, 1.5] },
  island: { kind: 'floor', size: [3.5, 1.6, 1.75], surfaces: [[0, 0, 3.5, 1.75, 1.6]] }, stool: { kind: 'floor', size: [0.75, 1.1, 0.75], surfaces: [[0, 0, 0.75, 0.75, 1.1]] },
  cake: { kind: 'small', size: [0.8, 0.95, 0.8] }, chef: { kind: 'floor', size: [1.75, 2.95, 1.5] }, clock: { kind: 'wall', size: [1, 1, 0.2] },
};

test('furniture slides out of collisions and backs onto the nearest wall', () => {
  const p = placeByRay(KIT, item('oven', 0, 0), rayTo(-4.9, 0, 1), [], [], { auto: true });
  assert.equal(p.ok, true); assert.equal(p.r, 1); assert.equal(p.x, -4.375);
  const q = placeByRay(KIT, item('fridge', 0, 0), rayTo(1, 0, -4.4), [item('oven', 0, -4.375)]);
  assert.equal(q.ok, true); assert.ok(isLegal(KIT, q, [item('oven', 0, -4.375)]));
  const r = placeByRay(KIT, item('stool', 0, 0), rayTo(0, 0, 0), [item('island', 0, 0)]);
  assert.ok(!r.ok || isLegal(KIT, r, [item('island', 0, 0)]));
});

test('small things land on worktops, big things do not', () => {
  const isl = item('island', 0, 0);
  const cake = placeByRay(KIT, item('cake', 0, 0), rayTo(0.5, 1.6, 0.2), [isl]);
  assert.equal(cake.parent, 'island'); assert.equal(cake.y, 1.6); assert.equal(cake.ok, true);
  assert.equal(placeByRay(KIT, item('chef', 0, 0), rayTo(0.5, 1.6, 0.2), [isl]).parent, null);
});

test('wall things stick to the wall being pointed at', () => {
  const l = placeByRay(KIT, item('clock', 0, 0), rayTo(-5, 3, 1), []);
  assert.equal(l.r, 1); assert.equal(l.x, -4.9);
  const b = placeByRay(KIT, item('clock', 0, 0), rayTo(1, 3, -5), []);
  assert.equal(b.r, 0); assert.equal(b.z, -4.9);
});

test('riders keep their place when the host moves and turns', () => {
  const host = item('island', 0, 0), cake = item('cake', 1, 0.5, 0, { y: 1.6, parent: 'island' });
  const [m] = ridersAt({ ...host, x: 2, r: 1 }, relativeTo(host, [cake]));
  assert.deepEqual([m.x, m.y, m.z, m.r], [2.5, 1.6, -1, 1]);
  const [back] = ridersAt(host, relativeTo({ ...host, x: 2, r: 1 }, [m]));
  assert.ok(Math.abs(back.x - 1) < 1e-9 && Math.abs(back.z - 0.5) < 1e-9 && back.r === 0);
});

test('music: every bar lasts three beats and uses known chords and notes', async () => {
  const { TUNE, CHORDS, readBar, pitch } = await import('../src/music.js');
  assert.ok(Math.abs(pitch('A4') - 440) < 1e-9 && Math.abs(pitch('C4') - 261.626) < 0.01);
  TUNE.forEach(([chord, melody], i) => {
    assert.ok(CHORDS[chord], `bar ${i + 1}: chord ${chord}`);
    assert.equal(readBar(melody).reduce((a, [, b]) => a + b, 0), 3, `bar ${i + 1} length`);
    readBar(melody).forEach(([n]) => assert.ok(n === '-' || (pitch(n) > 200 && pitch(n) < 1400), `bar ${i + 1}: ${n}`));
  });
});

test('every scene has a wall for its sign, dressed with its own things', async () => {
  const { PORCHES } = await import('../src/porch.js');
  for (const s of SCENES) {
    assert.ok(PORCHES[s.id].props.every(([id]) => s.catalog.some((d) => d.id === id)), `${s.id}: foreign things`);
    const g = new THREE.Group(), p = {}, def = DEFS[`spot_${s.id}`]; def.build(g, p); g.position.set(SPOT.x, SPOT.y, SPOT.z);
    const b = sizeOf(g);
    for (let t = 0; t < 6; t += 0.7) def.tick(p, t, 0);
    assert.ok(b.max.y < 0.05, `${s.id}: rises above the floor (${b.max.y.toFixed(2)})`);
    assert.ok(b.min.x > -5.3 && b.max.x < 2.8 && b.max.z < 6.7, `${s.id}: too wide (${b.min.x.toFixed(2)}..${b.max.x.toFixed(2)}, z ${b.max.z.toFixed(2)})`);
  }
});

test('the sign hangs on its wall, travels with it, and floats without it', () => {
  const blank = { x: 0, y: 0, z: 0, r: 0, parent: null };
  const spot = { ...autoPlace(DEFS, { uid: 1, id: 'spot_office', ...blank }, []) }, sign = autoPlace(DEFS, { uid: 2, id: 'sign_office', ...blank }, [spot]);
  assert.equal(sign.parent, 1); assert.deepEqual(descendants([spot, sign], 1), [sign]);
  const [moved] = ridersAt({ ...spot, x: spot.x + 3, y: spot.y + 1 }, relativeTo(spot, [sign]));
  assert.ok(Math.abs(moved.x - DOCK.x - 3) < 1e-9 && Math.abs(moved.y - DOCK.y - 1) < 1e-9 && Math.abs(moved.z - DOCK.z) < 1e-9);
  const free = autoPlace(DEFS, { uid: 3, id: 'sign_office', ...blank }, []); assert.equal(free.parent, null); assert.equal(free.z, 0);
});

test('a mandrake screams only while it is out of its pot, and turns to the player', () => {
  const def = DEFS.g_mandrake;
  for (const r of [0, 1, 2, 3]) {
    const root = new THREE.Group(), g = new THREE.Group(), p = { seed: 1 }; root.add(g); root.rotation.y = r * Math.PI / 2; def.build(g, p);
    def.tick(p, 1, 0); assert.ok(p.waves.every((w) => !w.visible) && p.shut.every((e) => !e.visible), 'quiet in the pot');
    let howls = 0, breaths = 0;
    for (let t = 1.02; t < 6; t += 0.02) { def.tick(p, t, 1); if (p.shut[0].visible) howls++; else breaths++; }
    assert.ok(howls > 50 && breaths > 50, 'it screams, then gasps for air');
    root.updateMatrixWorld(true); const f = new THREE.Vector3(0, 0, 1).applyQuaternion(p.m.getWorldQuaternion(new THREE.Quaternion()));
    assert.ok(f.x > 0.35 && f.z > 0.35, `faces away when turned ${r}`);
    def.tick(p, 7, 0); assert.ok(p.waves.every((w) => !w.visible) && !p.shut[0].visible, 'quiet once replanted');
  }
});

import '@fontsource-variable/fredoka';
import './style.css';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { SCENES, DEFS } from './scenes/index.js';
import { ROOM, dims, isLoose, boardAt, hungOn, floating, placeByRay, autoPlace, descendants, relativeTo, ridersAt, expandLayout } from './logic.js';
import { buildRoom } from './room.js';
import { count } from './stats.js';
import { makeSky } from './sky.js';
import { startRenderer } from './webgl.js';
import { setMusic, musicState } from './music.js';

const $ = (id) => document.getElementById(id);
const PREFS = 'roombox.prefs', saveKey = (id) => `roombox.${id}.v1`;
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ---------- scene ---------- */
const canvas = $('stage');
const renderer = startRenderer(canvas);
renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFShadowMap;
renderer.shadowMap.autoUpdate = false;
renderer.toneMapping = THREE.NeutralToneMapping;

const scene = new THREE.Scene();
const pmrem = new THREE.PMREMGenerator(renderer);
scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;

const hemi = new THREE.HemisphereLight('#fff6e6', '#c89f7a', 1);
const sun = new THREE.DirectionalLight('#fff', 1);
sun.position.set(7, 13, 9);
sun.castShadow = true;
sun.shadow.mapSize.set(2048, 2048);
Object.assign(sun.shadow.camera, { left: -9, right: 9, top: 9, bottom: -9, near: 1, far: 34 });
sun.shadow.normalBias = 0.03;
sun.shadow.radius = 4;
scene.add(hemi, sun);
// A fixed pool: adding or removing lights would recompile every shader.
const lamps = Array.from({ length: 7 }, () => { const l = new THREE.PointLight('#fff', 0, 9, 1.6); scene.add(l); return l; });

const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0.1, 90);
const headroom = () => innerWidth <= 1000 ? 195 : 72; // where the tip of the roof may start, clear of the buttons
const ROOF = 0.4; // the walls reach this much further above the middle of the room than the floor does below it
const cam = { az: Math.PI / 4, el: 0.56, zoom: 1, px: 0, py: 0, scale: 50 };
const RISE = 0.3; // the name board stands this much above the corner of the room, in room units on the screen
let rise = 0; // what is kept free for it now: nothing while it is in the box
function frameCamera() {
  const W = innerWidth, Hh = innerHeight, small = W <= 1000;
  const bottom = $('box').offsetHeight, top = headroom();
  cam.scale = Math.min((W - 20) / 15.4, (Hh - bottom - top) / (8.5 + rise + ROOM.h * 0.85)) * cam.zoom;
  if (cam.zoom === 1) cam.px = cam.py = 0;
  const s = cam.scale, cy = (Hh - bottom + top) / 2 + (ROOF + rise / 2) * s / cam.zoom - Hh / 2; // free area centre, px below screen centre
  camera.left = -W / 2 / s + cam.px; camera.right = W / 2 / s + cam.px;
  camera.top = (Hh / 2 + cy) / s + cam.py; camera.bottom = -(Hh / 2 - cy) / s + cam.py;
  const c = Math.cos(cam.el);
  camera.position.set(Math.sin(cam.az) * c, Math.sin(cam.el), Math.cos(cam.az) * c).multiplyScalar(40);
  camera.position.y += ROOM.h / 2 - 0.4;
  camera.lookAt(0, ROOM.h / 2 - 0.4, 0);
  camera.updateProjectionMatrix();
  camera.updateMatrixWorld();
}
function resize() { renderer.setSize(innerWidth, innerHeight, false); frameCamera(); }
function zoomAt(f, x, y) {
  const z = THREE.MathUtils.clamp(cam.zoom * f, 1, 3.5), k = z / cam.zoom, s = cam.scale;
  const dx = (x - innerWidth / 2) / s, dy = (innerHeight / 2 - y) / s;
  cam.px = THREE.MathUtils.clamp(cam.px + dx * (1 - 1 / k), -7, 7);
  cam.py = THREE.MathUtils.clamp(cam.py + dy * (1 - 1 / k), -6, 6);
  cam.zoom = z; frameCamera();
}

/* ---------- state ---------- */
let items = [], nextUid = 1, history = [], selected = null, drag = null, cheerUntil = 0, night = false, tab = '', soundOn = true, musicOn = false, place = SCENES[0], shell = null;
const histories = {};
const views = new Map();
const unpacked = (list) => list.filter((i) => !DEFS[i.id].optional).length; // the room sign is a bonus
const left = (id) => DEFS[id].count - items.filter((i) => i.id === id).length;
const find = (uid) => items.find((i) => i.uid === uid);
const spotItem = () => items.find((i) => DEFS[i.id].kind === 'spot');
const snapshot = () => JSON.stringify(items);

function view(it) {
  let v = views.get(it.uid);
  if (!v) {
    const root = new THREE.Group(), body = new THREE.Group(), p = { seed: it.uid * 1.7 };
    root.add(body); DEFS[it.id].build(body, p);
    root.userData.uid = it.uid;
    root.position.set(it.x, it.y, it.z); root.rotation.y = it.r * Math.PI / 2;
    scene.add(root);
    v = { root, body, p, k: it.on ? 1 : 0, pop: 1, red: false };
    views.set(it.uid, v);
  }
  return v;
}
function syncViews() {
  for (const [uid, v] of views) if (!find(uid)) {
    scene.remove(v.root); views.delete(uid);
    v.root.traverse((m) => { if (m.isInstancedMesh) m.dispose(); });
  }
  items.forEach(view);
  if (selected && !find(selected)) selected = null;
}
function restore(json) { items = JSON.parse(json); syncViews(); refresh(); }
function celebrate() { cheerUntil = clock + 5; toast(place.done); chime([523, 659, 784, 1047]); }
function commit(before) {
  history.push(before); if (history.length > 60) history.shift();
  if (unpacked(items) === place.total && unpacked(JSON.parse(before)) < place.total) celebrate();
  refresh();
}
function persist() { try { localStorage.setItem(saveKey(place.id), JSON.stringify({ items, v: 3 })); localStorage.setItem(PREFS, JSON.stringify({ night, soundOn, scene: place.id, bg: [place.day, place.night] })); } catch { /* private mode: play on without saving */ } }
const readJSON = (key) => { try { return JSON.parse(localStorage.getItem(key)); } catch { return null; } };
function loadItems(id) {
  const own = new Set(place.catalog.map((d) => d.id));
  const save = readJSON(saveKey(id)), known = (save?.items || []).filter((i) => own.has(i.id) && [i.x, i.y, i.z].every(Number.isFinite));
  const list = known.filter((i) => i.parent === null || known.some((h) => h.uid === i.parent));
  nextUid = Math.max(nextUid, ...list.map((i) => i.uid + 1));
  if (!(save?.v >= 3)) { // for a while the sign's place was put up by itself; it belongs in the box until the player takes it out
    const spot = list.find((i) => DEFS[i.id].kind === 'spot' && i.x === -1.25 && i.y === -2.95);
    for (const i of list) if (DEFS[i.id].kind === 'sign' && (spot ? i.parent === spot.uid : i.z && i.parent === null)) Object.assign(i, floating());
    if (spot) list.splice(list.indexOf(spot), 1);
  }
  for (const i of list) if (DEFS[i.id].kind === 'spot') Object.assign(i, boardAt()); // it used to be a separate wall that could stand anywhere
  for (const i of list) if (DEFS[i.id].kind === 'sign' && (i.parent !== null || i.z)) Object.assign(i, i.parent !== null ? hungOn(list.find((h) => h.uid === i.parent)) : floating());
  return list;
}
function enter(id) {
  place = SCENES.find((s) => s.id === id) || SCENES[0];
  views.forEach((v) => scene.remove(v.root)); views.clear();
  if (shell) { scene.remove(shell); shell.traverse((m) => { if (m.isInstancedMesh) { m.geometry.dispose(); m.material.dispose(); m.dispose(); } }); }
  ROOM.h = place.height; shell = buildRoom(place.id); scene.add(shell);
  document.body.style.setProperty('--day', place.day); document.body.style.setProperty('--dark', place.night);
  document.title = `Potterbox: ${place.name}`;
  history = histories[place.id] ||= []; tab = place.cats[0][0]; selected = null; cheerUntil = 0; cam.zoom = 1; cam.az = Math.PI / 4; cam.el = 0.56;
  makeThumbs(); items = loadItems(place.id); items.forEach(view); rise = spotItem() ? RISE : 0;
  $('scenes').replaceChildren(...SCENES.map((s) => { const b = document.createElement('button'); b.textContent = s.name; b.dataset.scene = s.id; b.setAttribute('aria-pressed', s === place); b.onclick = () => { if (s !== place && !drag) { enter(s.id); count(`scene-${s.id}`, `Scene: ${s.name}`); } }; return b; }));
  $('cards').scrollLeft = 0; refresh(); frameCamera();
  if (!items.length) toast('Drag things out of the box and into the room. Press R to rotate');
}

/* ---------- sound ---------- */
let audio;
function chime(notes, len = 0.12) {
  if (!soundOn) return;
  try {
    audio ||= new AudioContext(); audio.resume();
    notes.forEach((f, i) => {
      const o = audio.createOscillator(), g = audio.createGain(), t = audio.currentTime + i * 0.09;
      o.type = 'triangle'; o.frequency.setValueAtTime(f, t);
      g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(0.13, t + 0.01); g.gain.exponentialRampToValueAtTime(0.0001, t + len + 0.08);
      o.connect(g).connect(audio.destination); o.start(t); o.stop(t + len + 0.1);
    });
  } catch { /* no audio device */ }
}
function shriek(pitch) { // mandrakes, Howlers and one wanted wizard: short, and kept quiet on purpose
  if (!soundOn) return;
  try {
    audio ||= new AudioContext(); audio.resume();
    const t = audio.currentTime, o = audio.createOscillator(), v = audio.createOscillator(), d = audio.createGain(), g = audio.createGain();
    o.type = 'sawtooth'; o.frequency.setValueAtTime(700 * pitch, t); o.frequency.linearRampToValueAtTime(1150 * pitch, t + 0.15); o.frequency.linearRampToValueAtTime(800 * pitch, t + 0.9);
    v.frequency.value = 17; d.gain.value = 90 * pitch; v.connect(d).connect(o.frequency);
    g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(0.035, t + 0.05); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.95);
    o.connect(g).connect(audio.destination); o.start(t); v.start(t); o.stop(t + 1); v.stop(t + 1);
  } catch { /* no audio device */ }
}
const sfx = { pick: () => chime([420]), drop: () => chime([240, 330]), nope: () => chime([180, 140]), turn: () => chime([520], 0.05), stow: () => chime([330, 220]) };

/* ---------- thumbnails ---------- */
const thumbs = {};
function makeThumbs() {
  if (thumbs[place.catalog[0].id]) return;
  const r = renderer, size = r.getSize(new THREE.Vector2()), ratio = r.getPixelRatio(); // borrowed from the room for a moment: a second renderer would cost a second graphics context
  r.setPixelRatio(1); r.setSize(176, 176, false);
  const s = new THREE.Scene(); s.environment = scene.environment; s.environmentIntensity = 0.45;
  const l = new THREE.DirectionalLight('#fff', 1.8); l.position.set(3, 6, 5); s.add(l, new THREE.HemisphereLight('#fff', '#d8b792', 0.6));
  const c = new THREE.OrthographicCamera(-1, 1, 1, -1, 0.1, 60);
  for (const d of place.catalog) {
    const g = new THREE.Group(), p = { seed: 1 }; d.build(g, p); d.tick?.(p, 1, d.on ? 1 : 0); s.add(g);
    const [w, h, dp] = d.size, R = Math.hypot(w, h, dp) / 2 * (d.kind === 'rug' ? 0.8 : 0.97);
    c.left = c.bottom = -R; c.right = c.top = R; c.updateProjectionMatrix();
    if (d.kind === 'sign') c.position.set(0, h / 2, 20); else c.position.set(d.kind === 'wall' || d.kind === 'spot' ? 8 : 12, 11 + h / 2, 17); c.lookAt(0, h / 2, 0);
    r.render(s, c); thumbs[d.id] = r.domElement.toDataURL(); s.remove(g);
  }
  r.setPixelRatio(ratio); r.setSize(size.x, size.y, false);
}

/* ---------- interface ---------- */
function refresh() {
  $('progress').textContent = `${unpacked(items)} of ${place.total} unpacked`;
  $('undo').disabled = !history.length; $('clear').disabled = $('finish').disabled = !items.length;
  const other = night ? 'Day' : 'Night'; $('night').title = `Switch to ${other.toLowerCase()}`; $('night').querySelector('span').textContent = other;
  $('sound').title = soundOn ? 'Sound effects are on. Click to mute' : 'Sound effects are off. Click to hear them'; $('sound').setAttribute('aria-pressed', soundOn); $('music').setAttribute('aria-pressed', musicOn); $('music').title = musicOn ? 'Music is on. Click to stop' : 'Music is off. Click to play';
  document.body.classList.toggle('night', night);
  $('tabs').replaceChildren(...place.cats.map(([id, name]) => {
    const b = document.createElement('button'), n = place.catalog.filter((d) => d.cat === id).reduce((a, d) => a + left(d.id), 0);
    b.role = 'tab'; b.setAttribute('aria-selected', id === tab); b.append(name);
    const c = document.createElement('span'); c.textContent = n || '✓'; b.append(c);
    b.onclick = () => { tab = id; refresh(); $('cards').scrollLeft = 0; };
    return b;
  }));
  const cards = place.catalog.filter((d) => d.cat === tab && left(d.id) > 0).map((d) => {
    const b = document.createElement('button'), img = new Image(), n = left(d.id);
    b.className = 'card'; b.dataset.id = d.id; img.src = thumbs[d.id]; img.alt = ''; b.append(img, d.name);
    if (n > 1) { const c = document.createElement('b'); c.textContent = `×${n}`; b.append(c); }
    return b;
  });
  if (!cards.length) { const e = document.createElement('p'); e.className = 'empty'; e.textContent = 'All unpacked here. Drag something back to the box to store it.'; cards.push(e); }
  $('cards').replaceChildren(...cards);
  const it = find(selected), act = it && DEFS[it.id].act;
  $('menu').hidden = !it || !!drag;
  if (it) { $('menuName').textContent = DEFS[it.id].name; $('mAct').hidden = !act; if (act) $('mAct').textContent = act[+it.on]; $('mTurn').hidden = flatKind(DEFS[it.id]); }
  persist();
}
let toastTimer;
function toast(msg) { $('toast').textContent = msg; $('toast').classList.add('show'); clearTimeout(toastTimer); toastTimer = setTimeout(() => $('toast').classList.remove('show'), 3200); }
const select = (uid) => { selected = uid; refresh(); };

/* ---------- actions ---------- */
function toggleOn(uid) {
  const it = find(uid); if (!it || !DEFS[it.id].act) return;
  const before = snapshot(); it.on = !it.on; sfx.turn(); if (it.on && DEFS[it.id].shriek) shriek(+DEFS[it.id].shriek); commit(before);
}
function stow(uid) {
  const before = snapshot(), gone = new Set([uid, ...descendants(items, uid).map((i) => i.uid)]);
  items = items.filter((i) => !gone.has(i.uid)); selected = null; syncViews(); sfx.stow(); commit(before);
}
function applyGroup(place, rels) {
  for (const q of [place, ...ridersAt(place, rels)]) { const it = find(q.uid); it.x = q.x; it.y = q.y; it.z = q.z; it.r = q.r; if (q === place) it.parent = q.parent; }
}
const flatKind = (def) => def.kind === 'wall' || isLoose(def); // these do not turn
function turn(uid) {
  const it = find(uid); if (!it || flatKind(DEFS[it.id])) return;
  const rels = relativeTo(it, descendants(items, uid)), group = new Set([uid, ...rels.map((q) => q.uid)]), others = items.filter((i) => !group.has(i.uid));
  // Re-aim at the current spot so a turned item can slide clear of its neighbours.
  for (const step of [1, 2, 3]) {
    const p = placeByRay(DEFS, { ...it, r: (it.r + step) % 4 }, rayThrough(it.x, it.y, it.z), others, rels);
    if (p.ok && p.parent === it.parent) { const before = snapshot(); applyGroup(p, rels); sfx.turn(); commit(before); return; }
  }
  sfx.nope(); toast('Not enough space to turn here');
}
function quickAdd(id) {
  const p = autoPlace(DEFS, { uid: nextUid, id, x: 0, y: 0, z: 0, r: 0, parent: null, on: !!DEFS[id].on }, items);
  if (!p) { sfx.nope(); return toast('No free spot for that. Make some room first'); }
  const before = snapshot(); nextUid++; delete p.ok; items.push(p); syncViews(); catchSign(p.uid); drop(p.uid); select(p.uid); commit(before);
}
const drop = (uid) => { const v = views.get(uid); if (v) v.pop = 0; sfx.drop(); };

/* ---------- pointer ---------- */
const caster = new THREE.Raycaster(), v2 = new THREE.Vector2(), v3 = new THREE.Vector3();
const aim = (x, y) => { v2.set((x / innerWidth) * 2 - 1, 1 - (y / innerHeight) * 2); caster.setFromCamera(v2, camera); return caster.ray; };
const plain = (ray) => ({ o: ray.origin.toArray(), d: ray.direction.toArray() });
const rayThrough = (x, y, z) => { const d = camera.getWorldDirection(new THREE.Vector3()); return { o: [x - d.x * 40, y - d.y * 40, z - d.z * 40], d: d.toArray() }; };
const toScreen = (x, y, z) => { v3.set(x, y, z).project(camera); return [(v3.x + 1) / 2 * innerWidth, (1 - v3.y) / 2 * innerHeight]; };
function pick(x, y) {
  aim(x, y);
  const hit = caster.intersectObjects([...views.values()].map((v) => v.root), true).find((h) => h.object.visible);
  let o = hit?.object; while (o && o.userData.uid === undefined) o = o.parent;
  return o ? o.userData.uid : null;
}

const plate = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.MeshBasicMaterial({ transparent: true, opacity: 0.45, depthWrite: false }));
plate.renderOrder = 2; plate.visible = false; scene.add(plate);
const ghost = new THREE.MeshStandardMaterial({ color: '#e5544d', transparent: true, opacity: 0.6, roughness: 0.8 });
function paint(v, red) {
  if (v.red === red) return; v.red = red;
  v.root.traverse((m) => { if (m.isMesh) { if (red) { m.userData.mat = m.material; m.material = ghost; } else m.material = m.userData.mat; } });
}

/* The sign: on its board, or wherever the player left it (see hungOn and floating in logic.js). */
function hang(it, px, py) {
  const [w, h] = DEFS[it.id].size, c = camera, fit = THREE.MathUtils.clamp;
  const x = c.left + (px / innerWidth) * (c.right - c.left), y = c.top - (py / innerHeight) * (c.top - c.bottom);
  const spot = spotItem();
  if (spot) { // close to the board, it clicks into place
    const q = hungOn(spot), [hx, hy] = toScreen(q.x, q.y, q.z);
    if (Math.hypot(px - hx, py - hy) < 2.8 * cam.scale) return { ...it, ...q, ok: true };
  }
  return { ...it, x: fit(x, c.left + w / 2, c.right - w / 2), y: fit(y, c.bottom, c.top - h), z: 0, r: 0, parent: null, ok: true };
}
const axis = new THREE.Vector3();
/** A board that arrives takes a floating sign, if that is close by or still where it started. */
function catchSign(uid) {
  const sign = DEFS[find(uid).id].kind === 'spot' && items.find((i) => DEFS[i.id].kind === 'sign' && i.parent === null); if (!sign) return;
  const root = views.get(sign.uid).root, start = floating(); faceCamera(sign, root);
  const p = sign.x === start.x && sign.y === start.y ? { ...sign, ...hungOn(find(uid)) } : hang(sign, ...toScreen(...root.position));
  if (p.parent !== null) applyGroup({ ...p, uid: sign.uid }, []);
}
function faceCamera(it, root) {
  if (it.parent !== null) { root.position.copy(hungOn(find(it.parent))); root.rotation.set(0, 0, 0); return; }
  const half = innerWidth / 2 / cam.scale * cam.zoom - DEFS[it.id].size[0] / 2, x = THREE.MathUtils.clamp(it.x, -half, half); // stays on screen in a narrower window
  root.quaternion.copy(camera.quaternion);
  root.position.set(0, ROOM.h / 2 - 0.4, 0).addScaledVector(axis.setFromMatrixColumn(camera.matrixWorld, 0), x)
    .addScaledVector(axis.setFromMatrixColumn(camera.matrixWorld, 1), it.y).addScaledVector(axis.setFromMatrixColumn(camera.matrixWorld, 2), 22);
}

function beginDrag(uid, x, y, isNew, before) {
  const it = find(uid), def = DEFS[it.id];
  selected = null;
  drag = { uid, isNew, before, x, y, auto: isNew, rels: relativeTo(it, descendants(items, uid)), place: null };
  if (isNew) drag.off = [0, flatKind(def) ? (def.size[1] / 2) * cam.scale * Math.cos(cam.el) : def.size[1] * 0.4 * cam.scale];
  else { const s = isLoose(def) ? toScreen(...views.get(uid).root.position) : toScreen(it.x, it.y, it.z); drag.off = [s[0] - x, s[1] - y]; }
  document.body.classList.add('dragging'); $('menu').hidden = true; sfx.pick();
}
const overBox = (y) => y > $('box').getBoundingClientRect().top;
function moveDrag(x, y) {
  drag.x = x; drag.y = y;
  const it = find(drag.uid), group = new Set([drag.uid, ...drag.rels.map((q) => q.uid)]);
  const kind = DEFS[it.id].kind, p = kind === 'sign' ? hang(it, x + drag.off[0], y + drag.off[1]) : kind === 'spot' ? { ...it, ...boardAt(), ok: true } : placeByRay(DEFS, { ...it }, plain(aim(x + drag.off[0], y + drag.off[1])), items.filter((i) => !group.has(i.uid)), drag.rels, { auto: drag.auto });
  drag.place = p; applyGroup(p, drag.rels);
  const inBox = overBox(y);
  group.forEach((u) => { const v = views.get(u); paint(v, !p.ok && !inBox); v.root.visible = !inBox; });
}
function endDrag(x, y, cancel) {
  const d = drag; drag = null; document.body.classList.remove('dragging');
  [d.uid, ...d.rels.map((q) => q.uid)].forEach((u) => { const v = views.get(u); paint(v, false); v.root.visible = true; });
  if (!cancel && overBox(y)) {
    if (d.isNew) return restore(d.before);
    const gone = new Set([d.uid, ...d.rels.map((q) => q.uid)]);
    items = items.filter((i) => !gone.has(i.uid)); syncViews(); sfx.stow(); return commit(d.before);
  }
  if (cancel || !d.place?.ok) {
    if (!cancel && d.place) { sfx.nope(); toast('It does not fit there'); }
    return restore(d.before);
  }
  catchSign(d.uid); selected = d.uid; drop(d.uid); commit(d.before);
}

const pointers = new Map(); let press = null, pinch = 0, lastTap = { t: 0, uid: null };
canvas.addEventListener('pointerdown', (e) => {
  if (e.button === 2 || drag) return;
  canvas.setPointerCapture(e.pointerId); pointers.set(e.pointerId, [e.clientX, e.clientY]);
  if (pointers.size === 2) { press = null; const [a, b] = [...pointers.values()]; pinch = Math.hypot(a[0] - b[0], a[1] - b[1]); return; }
  press = { x: e.clientX, y: e.clientY, px: e.clientX, py: e.clientY, uid: e.button === 1 ? null : pick(e.clientX, e.clientY), pan: e.button === 1 || e.shiftKey, moved: false };
});
$('cards').addEventListener('pointerdown', (e) => {
  const c = e.target.closest('.card');
  if (c && e.button === 0 && !drag) press = { card: c.dataset.id, x: e.clientX, y: e.clientY, touch: e.pointerType !== 'mouse', moved: false };
});
addEventListener('pointermove', (e) => {
  if (pointers.has(e.pointerId)) pointers.set(e.pointerId, [e.clientX, e.clientY]);
  if (pointers.size === 2) {
    const [a, b] = [...pointers.values()], d = Math.hypot(a[0] - b[0], a[1] - b[1]);
    if (pinch) zoomAt(d / pinch, (a[0] + b[0]) / 2, (a[1] + b[1]) / 2);
    pinch = d; return;
  }
  if (drag) return moveDrag(e.clientX, e.clientY);
  if (!press) return;
  const dx = e.clientX - press.x, dy = e.clientY - press.y;
  if (!press.moved && Math.hypot(dx, dy) < 6) return;
  press.moved = true;
  if (press.card) {
    if (press.touch && -dy < Math.abs(dx)) return; // sideways swipes scroll the tray
    const before = snapshot(), uid = nextUid++, id = press.card;
    items.push({ uid, id, x: 0, y: 0, z: 0, r: 0, parent: null, on: !!DEFS[id].on });
    syncViews(); press = null; beginDrag(uid, e.clientX, e.clientY, true, before); moveDrag(e.clientX, e.clientY);
    const it = find(uid); views.get(uid).root.position.set(it.x, it.y, it.z);
  } else if (press.uid && !press.pan) {
    beginDrag(press.uid, press.x, press.y, false, snapshot()); press = null; moveDrag(e.clientX, e.clientY);
  } else {
    const mx = e.clientX - press.px, my = e.clientY - press.py; press.px = e.clientX; press.py = e.clientY;
    if (press.pan) { cam.px -= mx / cam.scale; cam.py += my / cam.scale; } else {
      cam.az = THREE.MathUtils.clamp(cam.az - mx * 0.005, 0.2, 1.37); cam.el = THREE.MathUtils.clamp(cam.el + my * 0.004, 0.3, 1.0);
    }
    frameCamera();
  }
});
function release(e, cancel) {
  pointers.delete(e.pointerId); if (pointers.size < 2) pinch = 0;
  if (drag) endDrag(e.clientX, e.clientY, cancel);
  else if (press && !press.moved && !press.card && !cancel) {
    const now = performance.now();
    if (press.uid && lastTap.uid === press.uid && now - lastTap.t < 350) toggleOn(press.uid);
    lastTap = { t: now, uid: press.uid }; select(press.uid);
  }
  if (!press?.card) press = null;
}
addEventListener('pointerup', (e) => release(e, false));
addEventListener('pointercancel', (e) => release(e, true));
$('cards').addEventListener('click', (e) => {
  const c = e.target.closest('.card'), moved = press?.moved; press = null;
  if (c && !moved && !drag) quickAdd(c.dataset.id);
});
$('cards').addEventListener('wheel', (e) => { if (Math.abs(e.deltaY) > Math.abs(e.deltaX)) { $('cards').scrollLeft += e.deltaY; e.preventDefault(); } }, { passive: false });
canvas.addEventListener('wheel', (e) => { e.preventDefault(); zoomAt(Math.exp(-e.deltaY * 0.0016), e.clientX, e.clientY); }, { passive: false });
addEventListener('contextmenu', (e) => { if (e.target === canvas || drag) { e.preventDefault(); if (drag) spinDrag(); } });
function spinDrag() {
  const it = find(drag.uid); if (flatKind(DEFS[it.id])) return;
  drag.auto = false; it.r = (it.r + 1) % 4; sfx.turn(); moveDrag(drag.x, drag.y);
}
addEventListener('keydown', (e) => {
  const key = e.key.toLowerCase();
  if ((e.metaKey || e.ctrlKey) && key === 'z') { e.preventDefault(); return undo(); }
  if (e.metaKey || e.ctrlKey || e.altKey) return;
  if (key === 'escape') { if (drag) endDrag(0, 0, true); else select(null); }
  if (key === 'r') drag ? spinDrag() : selected && turn(selected);
  if (key === 'e' && selected && !drag) toggleOn(selected);
  if ((key === 'delete' || key === 'backspace') && selected && !drag) stow(selected);
});

function undo() { if (drag || !history.length) return; restore(history.pop()); sfx.turn(); }
$('undo').onclick = undo;
$('night').onclick = () => { night = !night; refresh(); };
$('sound').onclick = () => { soundOn = !soundOn; refresh(); sfx.turn(); };
$('music').onclick = () => { musicOn = !musicOn; setMusic(musicOn); refresh(); if (musicOn) count('music', 'Music on'); }; // starts off on every visit
$('clear').onclick = () => { const b = snapshot(); items = []; syncViews(); sfx.stow(); commit(b); toast('Back in the box. Undo brings it all back'); };
$('decorate').onclick = () => {
  const before = snapshot();
  items = expandLayout(DEFS, place.example).map((i) => ({ ...i, uid: i.uid + nextUid, parent: i.parent === null ? null : i.parent + nextUid }));
  nextUid += items.length + 1; selected = null;
  for (const kind of ['spot', 'sign']) { // the name board first, then the sign on it
    const def = place.catalog.find((d) => d.kind === kind), { ok, ...it } = autoPlace(DEFS, { uid: nextUid++, id: def.id, x: 0, y: 0, z: 0, r: 0, parent: null, on: !!def.on }, items); items.push(it);
  }
  syncViews();
  items.forEach((i, n) => { views.get(i.uid).pop = -n * 0.05; }); // cascade in
  commit(before); count('decorate', 'Decorate for me');
};
$('finish').onclick = () => { // the player decides when the room is finished
  selected = null; celebrate(); refresh(); count('finish', "I'm done");
  if (!calm) for (const i of items) if (!DEFS[i.id].alive) views.get(i.uid).pop = 0; // whatever cannot jump gives a little bounce
};
$('github').onclick = () => count('github', 'GitHub button');
$('photo').onclick = () => {
  count('save-photo', 'Save photo');
  const s = selected; selected = null; render(0); selected = s;
  canvas.toBlob((b) => { const a = document.createElement('a'); a.href = URL.createObjectURL(b); a.download = `potterbox-${place.id}.png`; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 2000); });
};
$('mAct').onclick = () => toggleOn(selected);
$('mTurn').onclick = () => turn(selected);
$('mStow').onclick = () => stow(selected);

/* ---------- frame loop ---------- */
let clock = 0, dusk = 0, frame = 0;
const mix = THREE.MathUtils.lerp;
const sky = makeSky($('sky'), calm);
function render(dt) {
  clock += dt; frame++;
  const ease = 1 - Math.exp(-dt * 18), t = calm ? 0 : clock;
  dusk = mix(dusk, +night, 1 - Math.exp(-dt * 4));
  sun.intensity = mix(1.9, 0.4, dusk); sun.color.set('#fff1d6').lerp(new THREE.Color('#8fb0ff'), dusk);
  hemi.intensity = mix(0.6, 0.25, dusk); scene.environmentIntensity = mix(0.36, 0.12, dusk);
  const want = drag ? rise : spotItem() ? RISE : 0, board = spotItem(); // the room makes a little space for the board
  if (want !== rise) { rise = !dt || calm || Math.abs(want - rise) < 0.002 ? want : mix(rise, want, 1 - Math.exp(-dt * 9)); frameCamera(); }
  if (board) views.get(board.uid).p.emblem.visible = !items.some((i) => i.parent === board.uid && views.get(i.uid).root.visible);
  const glowing = [];
  for (const it of items) {
    const v = views.get(it.uid), def = DEFS[it.id], cheer = def.alive && clock < cheerUntil;
    if (def.kind === 'sign') faceCamera(it, v.root); else if (def.kind === 'spot') v.root.position.copy(boardAt()); else {
      v.root.position.lerp(v3.set(it.x, it.y, it.z), dt ? ease : 1);
      const target = it.r * Math.PI / 2, gap = Math.atan2(Math.sin(target - v.root.rotation.y), Math.cos(target - v.root.rotation.y));
      v.root.rotation.y += gap * (dt ? ease : 1);
    }
    v.k += ((it.on || (cheer && def.wave) ? 1 : 0) - v.k) * Math.min(1, dt * 6);
    v.pop = Math.min(1, v.pop + dt * 2.6);
    const p = Math.max(0, v.pop), b = p < 1 ? Math.sin(p * Math.PI * 2.5) * (1 - p) * 0.16 : 0, grow = v.pop < 0 ? 0.001 : 1;
    v.body.scale.set((1 + b) * grow, (1 - b) * grow, (1 + b) * grow);
    v.body.position.y = cheer && !calm ? Math.abs(Math.sin(clock * 6 + v.p.seed)) * 0.25 : 0;
    if (def.party) v.p.joy = mix(v.p.joy || 0, clock < cheerUntil && !calm ? 1 : 0, Math.min(1, dt * 6)); // joins in the celebration in its own way
    def.tick?.(v.p, t, v.k);
    if (def.light && v.k > 0.02 && v.root.visible) glowing.push([def.light, v]);
  }
  glowing.sort((a, b) => b[0].power - a[0].power);
  lamps.forEach((l, i) => {
    const g = glowing[i]; if (!g) { l.intensity = 0; return; }
    const [d, v] = g; l.color.set(d.color); l.intensity = d.power * v.k * mix(0.25, 1.5, dusk);
    l.position.set(0, d.y, d.z).applyAxisAngle(THREE.Object3D.DEFAULT_UP, v.root.rotation.y).add(v.root.position);
  });
  const focus = find(drag ? drag.uid : selected);
  plate.visible = !!focus && !isLoose(DEFS[focus.id]) && !(drag && overBox(drag.y));
  if (focus) {
    const def = DEFS[focus.id], [w, h, d] = dims(def, focus.r), pad = 0.12;
    plate.material.color.set(drag && !drag.place?.ok ? '#d4453f' : '#fff3b0');
    if (def.kind === 'wall') {
      plate.scale.set((def.size[0]) + pad, h + pad, 1); plate.rotation.set(0, focus.r * Math.PI / 2, 0);
      plate.position.set(focus.r ? -ROOM.half + 0.05 : focus.x, focus.y + h / 2, focus.r ? focus.z : -ROOM.half + 0.05);
    } else { plate.scale.set(w + pad, d + pad, 1); plate.rotation.set(-Math.PI / 2, 0, 0); plate.position.set(focus.x, focus.y + 0.045, focus.z); }
    if (!drag) {
      const [x, y] = isLoose(def) ? toScreen(...v3.copy(views.get(focus.uid).root.position).addScaledVector(axis.setFromMatrixColumn(camera.matrixWorld, 1), h)) : toScreen(focus.x, focus.y + h, focus.z), m = $('menu'), W = m.offsetWidth, top = innerWidth <= 1000 ? 197 : 66;
      m.style.transform = `translate(${Math.round(THREE.MathUtils.clamp(x - W / 2, 8, innerWidth - W - 8))}px, ${Math.round(Math.max(top, y - 62))}px)`;
    }
  }
  if (frame % 2 === 0 || !dt) renderer.shadowMap.needsUpdate = true;
  renderer.render(scene, camera);
  sky(dt, dusk);
}

/* ---------- start ---------- */
const prefs = readJSON(PREFS) || {};
night = !!prefs.night; soundOn = prefs.soundOn !== false;
await Promise.race([document.fonts.load('700 60px "Fredoka Variable"', 'Potterbox'), new Promise((r) => setTimeout(r, 1500))]).catch(() => {}); // the signs are drawn with it
enter(prefs.scene); // an unknown or retired scene falls back to the first one
new ResizeObserver(resize).observe(document.body); addEventListener('resize', resize); resize();
// Everything is drawn once behind the loading screen, then shown together.
dusk = +night; render(0.001);
getComputedStyle(document.body).backgroundColor; // settle on the room's colour now, without a fade
document.body.classList.remove('loading');
requestAnimationFrame(() => { const l = $('loader'); l.classList.add('done'); setTimeout(() => l.remove(), 500); });
let last = performance.now();
renderer.setAnimationLoop((now) => { const dt = Math.min(0.05, Math.max(0.001, (now - last) / 1000)); last = now; render(dt); });
if (import.meta.env.DEV) window.__room = { get items() { return items; }, toScreen, musicState };

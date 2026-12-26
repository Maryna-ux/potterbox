// Background music: an original music-box waltz in D minor, played by the browser with no audio files.
// It is deliberately not the film theme, which is under copyright.
const BEAT = 0.44, BAR = BEAT * 3, VOLUME = 0.5;

/** One entry per bar: [chord, melody], the melody as "note:beats" adding up to three beats ("-" is a rest). */
export const TUNE = [
  ['Dm', 'A5:1 F5:.5 D5:.5 E5:1'], ['Dm', 'F5:2 D5:1'], ['Bb', 'D6:1 Bb5:.5 F5:.5 G5:1'], ['Bb', 'F5:3'],
  ['Gm', 'G5:1 Bb5:.5 D6:.5 C#6:1'], ['Gm', 'D6:2 Bb5:1'], ['A', 'A5:1 G5:.5 E5:.5 C#5:1'], ['A', 'E5:3'],
  ['Dm', 'A5:1 F5:.5 D5:.5 E5:1'], ['F', 'F5:1 A5:1 C6:1'], ['Bb', 'D6:1.5 C6:.5 Bb5:1'], ['Eb', 'G5:2 Bb5:1'],
  ['Gm', 'A5:.5 Bb5:.5 A5:.5 G5:.5 D5:1'], ['A', 'E5:1 G5:1 C#5:1'], ['Dm', 'D5:3'], ['Dm', '-:3'],
  ['F', 'C6:1.5 A5:.5 F5:1'], ['C', 'G5:1 E5:1 G5:1'], ['Gm', 'Bb5:1.5 G5:.5 D5:1'], ['Dm', 'F5:3'],
  ['Bb', 'D5:.5 F5:.5 Bb5:1 D6:1'], ['F', 'C6:2 A5:1'], ['Eb', 'Bb5:1 G5:1 Eb5:1'], ['A', 'E5:3'],
  ['Dm', 'D6:1 A5:.5 F5:.5 A5:1'], ['Bb', 'Bb5:2 F5:1'], ['Gm', 'G5:.5 A5:.5 Bb5:1 D6:1'], ['Eb', 'Eb6:2 D6:1'],
  ['A', 'C#6:1 A5:1 G5:1'], ['A', 'E5:1 F5:.5 E5:.5 C#5:1'], ['Dm', 'D5:3'], ['Dm', '-:3'],
];
/** Bass note, then the notes that answer it on beats two and three. */
export const CHORDS = {
  Dm: ['D3', 'F4', 'A4'], Bb: ['Bb2', 'D4', 'F4'], Gm: ['G2', 'D4', 'Bb4'], A: ['A2', 'E4', 'C#4'],
  F: ['F2', 'C4', 'A4'], C: ['C3', 'E4', 'G4'], Eb: ['Eb3', 'G4', 'Bb4'],
};
/** 'C#6' to hertz. */
export function pitch(name) {
  const [, letter, mark, octave] = /^([A-G])([#b]?)(\d)$/.exec(name);
  const step = { C: 0, D: 2, E: 4, F: 5, G: 7, A: 9, B: 11 }[letter] + (mark === '#' ? 1 : mark === 'b' ? -1 : 0);
  return 440 * 2 ** ((step + (octave - 4) * 12 - 9) / 12);
}
export const readBar = (bar) => bar.split(' ').map((n) => { const [note, beats] = n.split(':'); return [note, +beats]; });

function tone(ctx, out, f, t, peak, attack, length, type = 'sine') {
  const o = ctx.createOscillator(), g = ctx.createGain();
  o.type = type; o.frequency.value = f;
  g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(peak, t + attack); g.gain.exponentialRampToValueAtTime(0.0001, t + length);
  o.connect(g).connect(out); o.start(t); o.stop(t + length + 0.02);
}
/** A celesta: a soft bar with a short, bright ping on top. */
function bell(ctx, out, f, t, v, length = 1.9) {
  tone(ctx, out, f, t, v, 0.006, length); tone(ctx, out, f * 2, t, v * 0.22, 0.004, length * 0.5); tone(ctx, out, f * 4, t, v * 0.16, 0.003, 0.22);
}
/** Speaker chain with the echo of a stone hall. Returns where the instruments plug in. */
export function hall(ctx) {
  const input = ctx.createGain(), wet = ctx.createGain(), echo = ctx.createConvolver(), n = Math.floor(ctx.sampleRate * 2.4), b = ctx.createBuffer(2, n, ctx.sampleRate);
  for (let c = 0; c < 2; c++) { const d = b.getChannelData(c); for (let i = 0; i < n; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / n) ** 3; }
  echo.buffer = b; wet.gain.value = 0.35; input.connect(ctx.destination); input.connect(echo).connect(wet).connect(ctx.destination);
  return input;
}
export function playBar(ctx, out, n, t) {
  const [chord, melody] = TUNE[n % TUNE.length], [bass, ...upper] = CHORDS[chord].map(pitch), again = Math.floor(n / TUNE.length) % 2;
  tone(ctx, out, bass, t, 0.09, 0.03, BAR * 1.1, 'triangle');
  upper.forEach((f) => { tone(ctx, out, f, t, 0.014, BAR * 0.5, BAR * 1.35, 'triangle'); [1, 2].forEach((b) => bell(ctx, out, f, t + b * BEAT, 0.022, 0.9)); });
  let at = t;
  for (const [note, beats] of readBar(melody)) {
    if (note !== '-') { bell(ctx, out, pitch(note), at, 0.15); if (again) bell(ctx, out, pitch(note) * 2, at + 0.012, 0.035, 1.1); } // the repeat gets a sparkle an octave up
    at += beats * BEAT;
  }
}

let ctx, out, on = false, bar = 0, next = 0, timer = 0, rest = 0;
const visible = () => document.visibilityState === 'visible';
function fill() { while (next < ctx.currentTime + 1.5) { playBar(ctx, out, bar++, next); next += BAR; } }
function start() {
  if (!ctx) { ctx = new AudioContext(); out = hall(ctx); out.gain.value = 0.0001; document.addEventListener('visibilitychange', () => { if (on) visible() ? start() : stop(); }); }
  clearTimeout(rest); clearInterval(timer); ctx.resume();
  next = Math.max(next, ctx.currentTime + 0.08); fill(); timer = setInterval(fill, 400);
  out.gain.cancelScheduledValues(ctx.currentTime); out.gain.setTargetAtTime(VOLUME, ctx.currentTime, 0.25);
}
function stop() { // fade, then let the sound engine sleep
  clearInterval(timer); out.gain.cancelScheduledValues(ctx.currentTime); out.gain.setTargetAtTime(0.0001, ctx.currentTime, 0.12);
  rest = setTimeout(() => ctx.suspend(), 700);
}
/** Turns the music on or off. Call it from a click: browsers do not allow sound before one. */
export function setMusic(value) {
  if (value === on) return;
  on = value;
  try { if (on) start(); else stop(); } catch { /* no audio device */ }
}
/** For checks: what the player is doing right now. */
export const musicState = () => ({ on, engine: ctx?.state ?? 'none', bar });

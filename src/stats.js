// Anonymous visit counts with GoatCounter (https://potterbox.goatcounter.com): no cookies, totals only.
// Runs on the published site alone, so local work and other people's copies are never counted.
const LIVE = 'maryna-ux.github.io', CODE = 'potterbox';
const live = location.hostname === LIVE;
let waiting = [];

/** Count one use of something, e.g. count('scene-office', 'Scene: Dumbledore\'s office'). */
export function count(path, title) {
  if (!live) return;
  if (waiting) waiting.push([path, title]); // the script has not arrived yet
  else window.goatcounter.count({ path, title, event: true });
}

if (live) {
  const s = document.createElement('script');
  s.dataset.goatcounter = `https://${CODE}.goatcounter.com/count`;
  s.dataset.goatcounterSettings = JSON.stringify({ title: 'Potterbox' });
  // A fixed version with a checksum: the browser refuses the file if it is ever altered.
  s.src = 'https://gc.zgo.at/count.v5.js'; s.crossOrigin = 'anonymous';
  s.integrity = 'sha384-atnOLvQb9t+jTSipvd75X2yginT4PjVbqDdlJAmxMm+wYElFmeR6EmLP5bYeoRVQ';
  s.async = true;
  s.onload = () => { const early = waiting; waiting = null; early.forEach((e) => count(...e)); };
  s.onerror = () => { waiting = { push() {} }; }; // blocked by an ad blocker: the game carries on uncounted
  document.head.append(s);
}

// Starting the 3D graphics, and what to do when the browser refuses: try again with less, once more on a fresh page, then explain.
import * as THREE from 'three';

const TRIED = 'roombox.retry'; // for this tab only
const session = (f) => { try { return f(sessionStorage); } catch { return undefined; } };

export function startRenderer(canvas) {
  for (const o of [{ antialias: true }, { antialias: true, powerPreference: 'low-power' }, { antialias: false, powerPreference: 'low-power' }]) {
    try {
      const r = new THREE.WebGLRenderer({ canvas, alpha: true, ...o });
      session((s) => s.removeItem(TRIED));
      // Graphics can also stop later, for example after sleep or a driver restart. The room is saved, so a fresh page brings it back.
      let gone; canvas.addEventListener('webglcontextlost', () => { gone = setTimeout(() => location.reload(), 4000); });
      canvas.addEventListener('webglcontextrestored', () => { clearTimeout(gone); location.reload(); });
      return r;
    } catch { /* next, simpler settings */ }
  }
  const first = session((s) => { const n = !s.getItem(TRIED); s.setItem(TRIED, '1'); return n; });
  if (first) setTimeout(() => location.reload(), 1500); else explain(); // the browser may only be restarting its graphics
  throw new Error('This browser did not start WebGL, which the 3D room needs.');
}

function explain() {
  const loader = document.getElementById('loader'), p = document.createElement('p'), list = document.createElement('ol'), b = document.createElement('button');
  loader.className = 'help'; loader.dataset.help = '1'; loader.setAttribute('role', 'alert');
  p.textContent = 'Your browser could not start 3D graphics, which this game needs.';
  for (const t of ['Close the browser completely, open it again and come back.', 'Still not working? In Chrome or Edge, open Settings, then System, turn on graphics (hardware) acceleration and restart the browser.', 'Or try another browser. Your saved rooms stay in this one.']) { const li = document.createElement('li'); li.textContent = t; list.append(li); }
  b.textContent = 'Try again'; b.onclick = () => location.reload();
  loader.querySelector('p').replaceWith(p, list, b);
}

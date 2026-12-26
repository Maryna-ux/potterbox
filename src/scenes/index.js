import greenhouse from './greenhouse.js';
import hogwarts from './hogwarts.js';
import burrow from './burrow.js';
import hagrid from './hagrid.js';
import myrtle from './myrtle.js';
import gringotts from './gringotts.js';
import ministry from './ministry.js';
import grimmauld from './grimmauld.js';
import quidditch from './quidditch.js';
import office from './office.js';

// To add a scene: write its module, list it here, and give it a shell in room.js.
export const SCENES = [greenhouse, hogwarts, burrow, hagrid, myrtle, gringotts, ministry, grimmauld, quidditch, office];
for (const s of SCENES) {
  s.catalog = s.catalog.map((d) => ({ count: 1, ...d }));
  s.total = s.catalog.reduce((n, d) => n + d.count, 0);
}
export const DEFS = Object.fromEntries(SCENES.flatMap((s) => s.catalog).map((d) => [d.id, d]));

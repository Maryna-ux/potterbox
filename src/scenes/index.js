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
import { roomSign } from '../sign.js';
import { roomSpot } from '../porch.js';

// To add a scene: write its module, list it here, and give it a shell in room.js.
export const SCENES = [greenhouse, hogwarts, burrow, hagrid, myrtle, gringotts, ministry, grimmauld, quidditch, office];
// What the name sign of each scene says, over two lines.
const SIGNS = {
  greenhouse: 'Mandrake\npotting', hogwarts: 'Stairways\nof Hogwarts', burrow: 'The\nBurrow', hagrid: "Hagrid's\nhut", myrtle: "Myrtle's\nbathroom",
  gringotts: 'Gringotts\nbank', ministry: 'Ministry\nof Magic', grimmauld: '12 Grimmauld\nPlace', quidditch: 'Quidditch\npitch', office: "Dumbledore's\noffice",
};
export const DEFS = {};
for (const s of SCENES) {
  s.cats = [...s.cats, ['sign', 'Room sign']];
  s.catalog = [...s.catalog, roomSign(s.id, SIGNS[s.id]), roomSpot(s.id, DEFS)].map((d) => ({ count: 1, ...d }));
  s.total = s.catalog.reduce((n, d) => n + (d.optional ? 0 : d.count), 0); // what it takes to finish the room
}
for (const d of SCENES.flatMap((s) => s.catalog)) DEFS[d.id] = d;

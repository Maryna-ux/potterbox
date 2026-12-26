// One small picture per scene for the scene buttons. All icons in the app share one style: solid shapes in the text
// colour with softly rounded corners, and details cut out of them (never outlines). 24 x 24, shown at 20 px.
const icon = (id, shapes, cuts = '') => `<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">${
  cuts && `<mask id="cut-${id}" maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24"><path fill="#fff" d="M0 0h24v24H0z"/><g fill="#000" stroke="#000" stroke-width="0" stroke-linecap="round">${cuts}</g></mask>`
}<g fill="currentColor" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round"${cuts && ` mask="url(#cut-${id})"`}>${shapes}</g></svg>`;

export const ICONS = {
  // a seedling in its pot
  greenhouse: icon('greenhouse', '<path d="M5.5 14.5h13l-1.7 7H7.2z"/><path d="M12 14V9" stroke-width="2.4"/><path d="M12 8.5C12 5.2 9.5 3.2 5 3.2c0 3.4 2.5 5.3 7 5.3zM12.5 10c0-2.5 2-4.2 6.2-4.2 0 2.8-2.4 4.2-6.2 4.2z"/>'),
  // a flight of steps
  hogwarts: icon('hogwarts', '<path d="M2.8 21.2v-4.7h5.5v-4.4h5.2V7.7h5.2V3.3h2.5v17.9z"/>'),
  // a house with a chimney
  burrow: icon('burrow', '<path d="M12 3.3 2.5 11.7H5v9.5h14v-9.5h2.5L18.8 9.3V4.2h-2.6V7z"/>', '<path d="M9.7 24v-7.5a2.3 2.3 0 0 1 4.6 0V24z"/>'),
  // a pumpkin
  hagrid: icon('hagrid', '<path d="M12 8c5.5-1.8 9.7.7 9.7 6.2 0 5-3.7 8.3-9.7 6.8-6 1.5-9.7-1.8-9.7-6.8C2.3 8.7 6.5 6.2 12 8z"/><path d="M12 7c0-2 .7-3.3 2.6-4" stroke-width="2.8" fill="none"/>', '<path d="M8.6 9.7c-1.7 2.7-1.7 6.8 0 9.5M15.4 9.7c1.7 2.7 1.7 6.8 0 9.5" fill="none" stroke-width="1.7"/>'),
  // a ghost
  myrtle: icon('myrtle', '<path d="M4.5 20.8V10.3a7.5 7.5 0 0 1 15 0v10.5L17 18.7l-2.5 2.1-2.5-2.1-2.5 2.1L7 18.7z"/>', '<circle cx="9.2" cy="10.7" r="1.8"/><circle cx="14.8" cy="10.7" r="1.8"/>'),
  // two piles of Galleons
  gringotts: icon('gringotts', '<g stroke-width="1"><rect x="2.5" y="17.7" width="9" height="3.3" rx="1.6"/><rect x="2.5" y="12.4" width="9" height="3.3" rx="1.6"/><rect x="2.5" y="7.1" width="9" height="3.3" rx="1.6"/><rect x="2.5" y="1.8" width="9" height="3.3" rx="1.6"/><rect x="13.5" y="17.7" width="8.5" height="3.3" rx="1.6"/><rect x="13.5" y="12.4" width="8.5" height="3.3" rx="1.6"/></g>'),
  // the telephone box that is the visitors' entrance
  ministry: icon('ministry', '<path d="M6.2 21V5.8h11.6V21z"/><path d="M7.5 3.6C8.6 2.4 15.4 2.4 16.5 3.6M4.6 5.8h14.8M4.6 21.2h14.8" stroke-width="2"/>', '<path d="M8.1 8.5h2.1v2.7H8.1zM10.95 8.5h2.1v2.7h-2.1zM13.8 8.5h2.1v2.7h-2.1zM8.1 12.3h2.1V15H8.1zM10.95 12.3h2.1V15h-2.1zM13.8 12.3h2.1V15h-2.1zM8.1 16.1h2.1v2.7H8.1zM10.95 16.1h2.1v2.7h-2.1zM13.8 16.1h2.1v2.7h-2.1z"/>'),
  // a paw print, for Padfoot
  grimmauld: icon('grimmauld', '<g stroke-width=".6"><path d="M12 11.5c-3 0-6 3.3-6 6.3 0 2 1.3 3.2 3 3.2 1.2 0 2-.5 3-.5s1.8.5 3 .5c1.7 0 3-1.2 3-3.2 0-3-3-6.3-6-6.3z"/><ellipse cx="4.3" cy="11.5" rx="2" ry="2.7"/><ellipse cx="9" cy="6" rx="2.2" ry="3"/><ellipse cx="15" cy="6" rx="2.2" ry="3"/><ellipse cx="19.7" cy="11.5" rx="2" ry="2.7"/></g>'),
  // a racing broom
  quidditch: icon('quidditch', '<path d="M21.6 2.4 13 11" stroke-width="2.8"/><path d="M10.8 8.8C7 9.2 4.2 11 1.8 13.8l2.9.9-1.2 2.7 3 .1.1 3 2.7-1.2.9 2.9c2.8-2.4 4.6-5.2 5-9z" stroke-width="1.2"/>', '<path d="M8.3 9.3l6.4 6.4" stroke-width="1.5"/>'),
  // a wizard's hat
  office: icon('office', '<path d="M6.2 17.5 10 7C10.9 4.8 13 3 16.3 3.2l-1.6 3.6 3.1 10.7z"/><path d="M2.8 20.5c6 1.3 12.4 1.3 18.4 0" stroke-width="2.8" fill="none"/>', '<path d="M4 17.3c5.5 1.4 10.5 1.4 16 0" fill="none" stroke-width="1.5"/>'),
};

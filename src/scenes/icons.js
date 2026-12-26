// One small picture per scene for the scene buttons: 24 x 24, drawn in the button's text colour.
const svg = (inner) => `<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${inner}</svg>`;
const solid = 'fill="currentColor" stroke="none"';

export const ICONS = {
  // a seedling in its pot
  greenhouse: svg('<path d="M5 14h14l-2 8H7z" fill="currentColor"/><path d="M12 14V8"/><path d="M12 8c0-3.5-2.5-5.5-7-5.5C5 6 7.5 8 12 8zM12 9.5c0-2.5 2-4.5 6.5-4.5 0 3-2.5 4.5-6.5 4.5z" fill="currentColor" stroke-width="1"/>'),
  // a flight of steps
  hogwarts: svg('<path d="M2.5 21.5V17H8v-4.5h5.5V8H19V3.5h2.5v18z" fill="currentColor"/>'),
  // a crooked house with a chimney
  burrow: svg('<path d="M5 11.5V21h14V11.5"/><path d="M2.5 12 11 3.5l10.5 8.5" /><path d="M17 8V3.5"/><path d="M10 21v-5.5h4V21z" fill="currentColor"/>'),
  // a pumpkin
  hagrid: svg('<ellipse cx="12" cy="14" rx="9.5" ry="7.3"/><ellipse cx="12" cy="14" rx="4" ry="7.3"/><path d="M12 6.5c0-2 .8-3.5 3-4"/>'),
  // a ghost
  myrtle: svg('<path d="M4.5 21V10.5a7.5 7.5 0 0 1 15 0V21L17 18.8 14.5 21 12 18.8 9.5 21 7 18.8z"/><circle cx="9.3" cy="10.8" r="1.5" ' + solid + '/><circle cx="14.7" cy="10.8" r="1.5" ' + solid + '/>'),
  // a heap of Galleons
  gringotts: svg('<ellipse cx="9" cy="6" rx="6.5" ry="3"/><path d="M2.5 6v5c0 1.7 2.9 3 6.5 3M2.5 11v5c0 1.7 2.9 3 6.5 3M15.5 6v2.5"/><circle cx="16.5" cy="15.5" r="5.5" fill="currentColor"/>'),
  // the telephone box that is the visitors' entrance
  ministry: svg('<path d="M6 21.5V5c0-1.7 2.7-2.5 6-2.5s6 .8 6 2.5v16.5zM4 21.5h16M6 7h12M12 7v10M6 12h12M6 17h12"/>'),
  // a paw print, for Padfoot
  grimmauld: svg('<g ' + solid + '><path d="M12 11.5c-3 0-6 3.3-6 6.3 0 2 1.3 3.2 3 3.2 1.2 0 2-.5 3-.5s1.8.5 3 .5c1.7 0 3-1.2 3-3.2 0-3-3-6.3-6-6.3z"/><ellipse cx="4.3" cy="11.5" rx="2" ry="2.7"/><ellipse cx="9" cy="6" rx="2.2" ry="3"/><ellipse cx="15" cy="6" rx="2.2" ry="3"/><ellipse cx="19.7" cy="11.5" rx="2" ry="2.7"/></g>'),
  // the three goal hoops
  quidditch: svg('<circle cx="4.7" cy="10.5" r="3"/><circle cx="12" cy="5.5" r="3.5"/><circle cx="19.3" cy="10.5" r="3"/><path d="M4.7 13.5v8M12 9v12.5M19.3 13.5v8"/>'),
  // a wizard's hat
  office: svg('<path d="M5.5 18 10 6.5C10.8 4.5 13 2.8 16.5 3l-1.8 3.5L18.5 18z" fill="currentColor"/><path d="M2 20.5c6 1.5 14 1.5 20 0"/>'),
};

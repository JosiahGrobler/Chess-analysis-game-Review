// Clean line icons drawn in SVG (no emoji or font symbols, which look boxy on some phones).
const P = {
  mic: '<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5.5 11a6.5 6.5 0 0013 0"/><path d="M12 17.5V21"/>',
  dice: '<rect x="4" y="4" width="16" height="16" rx="3.5"/><circle cx="8.5" cy="8.5" r="1.3" fill="currentColor" stroke="none"/><circle cx="15.5" cy="15.5" r="1.3" fill="currentColor" stroke="none"/><circle cx="12" cy="12" r="1.3" fill="currentColor" stroke="none"/><circle cx="15.5" cy="8.5" r="1.3" fill="currentColor" stroke="none"/><circle cx="8.5" cy="15.5" r="1.3" fill="currentColor" stroke="none"/>',
  flag: '<path d="M6 21V4"/><path d="M6 4.5h10.5l-2 4 2 4H6"/>',
  swords: '<path d="M4 4l11 11M4 4v3.2l9 9M4 4h3.2l9 9"/><path d="M20 4l-6.2 6.2M20 4v3.2l-4.8 4.8M20 4h-3.2L12 8.8"/><path d="M12.5 18l5.5-5.5M16.5 16.5l3.5 3.5M11.5 18L6 12.5M7.5 16.5L4 20"/>',
  trophy: '<path d="M8 4h8v6a4 4 0 0 1-8 0zM8 6H4.5c0 3 1.5 5 4 5M16 6h3.5c0 3-1.5 5-4 5M12 14v4M8.5 20h7"/>',
  crown: '<path d="M4 17.5h16"/><path d="M5 15l-1-8 4.5 3.5L12 5l3.5 5.5L20 7l-1 8z"/>',
  bolt: '<path d="M13 3L5.5 13.5H11L10 21l8.5-11H13z"/>',
  chart: '<path d="M4 20h16"/><rect x="6" y="11" width="3" height="7" rx="1"/><rect x="11" y="6" width="3" height="12" rx="1"/><rect x="16" y="13" width="3" height="5" rx="1"/>',
  user: '<circle cx="12" cy="8.5" r="3.8"/><path d="M4.5 20c1.2-4 4-6 7.5-6s6.3 2 7.5 6"/>',
  play: '<path d="M8 5.5v13l10.5-6.5z" fill="currentColor" stroke="none"/>',
  pause: '<rect x="7" y="5.5" width="3.6" height="13" rx="1.2" fill="currentColor" stroke="none"/><rect x="13.4" y="5.5" width="3.6" height="13" rx="1.2" fill="currentColor" stroke="none"/>',
  prev: '<path d="M14.5 6l-6 6 6 6"/>',
  next: '<path d="M9.5 6l6 6-6 6"/>',
  first: '<path d="M17 6l-6 6 6 6"/><path d="M7 6v12"/>',
  last: '<path d="M7 6l6 6-6 6"/><path d="M17 6v12"/>',
  flip: '<path d="M8 4v15"/><path d="M4.5 15.5L8 19l3.5-3.5"/><path d="M16 20V5"/><path d="M12.5 8.5L16 5l3.5 3.5"/>',
  replay: '<path d="M4.5 12a7.5 7.5 0 107.5-7.5H6"/><path d="M9.5 1.5L6 4.5l3.5 3"/>',
  replay2: '<path d="M9 14.5L4.5 10 9 5.5"/><path d="M5 10h9a5.5 5.5 0 010 11h-3"/>',
  eye: '<path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12z"/><circle cx="12" cy="12" r="3"/>',
  skip: '<path d="M5 6l7 6-7 6zM12.5 6l7 6-7 6z"/>',
  back: '<path d="M15 5l-7 7 7 7"/>',
  gear: '<circle cx="12" cy="12" r="3"/><path d="M12 2.8v2.4M12 18.8v2.4M21.2 12h-2.4M5.2 12H2.8M18.5 5.5l-1.7 1.7M7.2 16.8l-1.7 1.7M18.5 18.5l-1.7-1.7M7.2 7.2L5.5 5.5"/><circle cx="12" cy="12" r="6.6"/>',
  speaker: '<path d="M4 9.5h3.5L12 5.5v13l-4.5-4H4z" fill="currentColor" stroke="none"/><path d="M15.5 9a4 4 0 010 6M18 6.5a7.5 7.5 0 010 11"/>',
  star: '<path d="M12 4.2l2.3 4.8 5.2.7-3.8 3.6.9 5.2L12 16l-4.6 2.5.9-5.2-3.8-3.6 5.2-.7z" fill="currentColor" stroke="none"/>',
  check: '<path d="M6 12.5l4 4 8-9"/>',
  thumb: '<path d="M7 11v8M7 11l3.5-6.5c1.2 0 2 .9 1.8 2.1L11.8 10H17a1.8 1.8 0 011.8 2.1l-1 5.4A1.8 1.8 0 0116 19H7"/>',
  cross: '<path d="M7 7l10 10M17 7L7 17"/>',
  arrow: '<path d="M5 12h13M13 7l5 5-5 5"/>',
  book: '<path d="M4.5 5.5c2.3-.9 4.6-.9 7.5.8 2.9-1.7 5.2-1.7 7.5-.8v12.5c-2.3-.9-4.6-.9-7.5.8-2.9-1.7-5.2-1.7-7.5-.8z"/><path d="M12 6.3v12.5"/>',
  chat: '<path d="M5 5.5h14a1.5 1.5 0 011.5 1.5v8.5a1.5 1.5 0 01-1.5 1.5H10l-4.5 3.5V17H5a1.5 1.5 0 01-1.5-1.5V7A1.5 1.5 0 015 5.5z"/>',
  puzzle: '<path d="M10 4.5h4v2.2a1.8 1.8 0 103.3 1.3h2.2v4h-2.2a1.8 1.8 0 10-1.3 3.3v4.2h-4v-2.2a1.8 1.8 0 10-3.3-1.3H4.5v-4h2.2a1.8 1.8 0 101.3-3.3V4.5z"/>',
  board: '<rect x="4" y="4" width="16" height="16" rx="1.5"/><rect x="4" y="4" width="8" height="8" fill="currentColor" stroke="none" opacity=".35"/><rect x="12" y="12" width="8" height="8" fill="currentColor" stroke="none" opacity=".35"/>',
  bulb: '<path d="M9 17.5h6M10 20.5h4M12 3.5a6 6 0 00-3.6 10.8c.7.6 1.1 1.4 1.1 2.2h5c0-.8.4-1.6 1.1-2.2A6 6 0 0012 3.5z"/>',
  target: '<circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="4"/><circle cx="12" cy="12" r="1" fill="currentColor"/>',
};

export function icon(name, cls = 'ic') {
  const s = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
  s.setAttribute('viewBox', '0 0 24 24');
  s.setAttribute('class', cls);
  s.setAttribute('aria-hidden', 'true');
  s.setAttribute('fill', 'none');
  s.setAttribute('stroke', 'currentColor');
  s.setAttribute('stroke-width', '2.2');
  s.setAttribute('stroke-linecap', 'round');
  s.setAttribute('stroke-linejoin', 'round');
  s.innerHTML = P[name] || ''; // constant strings only, never user data
  return s;
}

// Small helpers shared by every module.
// Safety rule for the whole app: text that comes from outside (usernames, PGN headers,
// anything from Chess.com) is only ever put on the page with textContent, never innerHTML.

/** Create an element. props: {class, text, attrs:{}, on:{event:fn}, style:{}}; children: nodes/strings. */
export function h(tag, props = {}, ...children) {
  const el = document.createElement(tag);
  if (props.class) el.className = props.class;
  if (props.text != null) el.textContent = String(props.text);
  if (props.attrs) for (const [k, v] of Object.entries(props.attrs)) if (v != null && v !== false) el.setAttribute(k, v === true ? '' : String(v));
  if (props.on) for (const [k, fn] of Object.entries(props.on)) el.addEventListener(k, fn);
  if (props.style) Object.assign(el.style, props.style);
  for (const c of children.flat()) {
    if (c == null || c === false) continue;
    el.appendChild(typeof c === 'string' || typeof c === 'number' ? document.createTextNode(String(c)) : c);
  }
  return el;
}

const SVGNS = 'http://www.w3.org/2000/svg';
export function svg(tag, attrs = {}, ...children) {
  const el = document.createElementNS(SVGNS, tag);
  for (const [k, v] of Object.entries(attrs)) if (v != null) el.setAttribute(k, String(v));
  for (const c of children.flat()) if (c) el.appendChild(typeof c === 'string' ? document.createTextNode(c) : c);
  return el;
}

export const clamp = (x, lo, hi) => Math.max(lo, Math.min(hi, x));

/** Position key without move counters, so transpositions and repeats match. */
export const epd = (fen) => fen.split(' ').slice(0, 4).join(' ');

export const PIECE_NAMES = { p: 'pawn', n: 'knight', b: 'bishop', r: 'rook', q: 'queen', k: 'king' };
export const PIECE_VALUES = { p: 1, n: 3, b: 3, r: 5, q: 9, k: 0 };

export function sleep(ms) { return new Promise((r) => setTimeout(r, ms)); }

export function fmtDate(unixSeconds) {
  if (!unixSeconds) return '';
  const d = new Date(unixSeconds * 1000);
  return d.toLocaleDateString(undefined, { day: 'numeric', month: 'short', year: 'numeric' });
}

/** Plain-language duration, e.g. "1:05" or "0:09.8" */
export function fmtClock(seconds) {
  if (seconds == null || !isFinite(seconds)) return '';
  const s = Math.max(0, seconds);
  const hrs = Math.floor(s / 3600), mins = Math.floor((s % 3600) / 60), secs = s % 60;
  const secStr = s < 20 ? secs.toFixed(1).padStart(4, '0') : String(Math.floor(secs)).padStart(2, '0');
  return hrs ? `${hrs}:${String(mins).padStart(2, '0')}:${secStr}` : `${mins}:${secStr}`;
}

export class CancelledError extends Error {
  constructor() { super('cancelled'); this.name = 'CancelledError'; }
}

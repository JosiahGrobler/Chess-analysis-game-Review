// The puzzle road: a winding road of 20 jigsaw pieces up to your home. Every finished road builds something new
// there (see realm.js). Every piece is real jigsaw geometry bent along the road, so neighbours lock together exactly.
// All pictures are drawn here from numbers and constants (no image files, no user text in markup).
import { homeSvg, homeBox, BUILDS, HOME_STYLE } from './realm.js';
import { LAND as VESSAMER } from './land2.js';
import { LAND as CORROW } from './land3.js';
import { LAND as TARRANDS } from './land4.js';
import { LAND as LINDMOOR } from './land5.js';
import { LAND as HOLLIN } from './land6.js';

export const PER_WORLD = 20;

/** The land around your home through the year. kind: which hills, trees and stones it uses. */
export const WORLDS = [
  { id: 'spring', kind: 'highlands', light: [318, 118, 15, '#f3e3b8'], sky: ['#22384a', '#7f9a97', '#d9c9a2'], far: ['#6f8d8b', '#53736f'], ground: ['#3f5f57', '#34524b', '#294440', '#1f3634'], bed: '#1a2a2a', rim: '#111d1e' },
  { id: 'summer', kind: 'summer', light: [84, 128, 17, '#fff0c4'], sky: ['#285674', '#7db0bd', '#e2dcb4'], far: ['#7fa7a2', '#5f8a7b'], ground: ['#587c55', '#486b48', '#38553d', '#294230'], bed: '#1e2c22', rim: '#141f18' },
  { id: 'harvest', kind: 'harvest', light: [326, 142, 24, '#ffd999'], sky: ['#35324c', '#a96a58', '#efc283'], far: ['#93685a', '#6f5548'], ground: ['#756d45', '#5f5a3a', '#4a4730', '#353324'], bed: '#24221a', rim: '#181712' },
  { id: 'ember', kind: 'ember', light: [88, 138, 22, '#f6cf8f'], sky: ['#33222c', '#92503c', '#e0a566'], far: ['#8a4c3a', '#67392f'], ground: ['#57352c', '#492b26', '#3a2220', '#2c1a1a'], bed: '#20130f', rim: '#150b0a' },
  { id: 'night', kind: 'highlands', night: true, light: [316, 96, 14, '#e6ebe6'], sky: ['#070c18', '#15263e', '#2f4a63'], far: ['#22384c', '#1b2e3f'], ground: ['#2b4350', '#233843', '#1b2c37', '#14222b'], bed: '#0f181f', rim: '#0a1015' },
  { id: 'frost', kind: 'frost', light: [312, 92, 13, '#eef4f6'], sky: ['#1d2c44', '#5f7f9f', '#cbd8de'], far: ['#8ea9bd', '#a9bfcd'], ground: ['#b4c6d1', '#9bb0bf', '#8098aa', '#667f93'], bed: '#33475a', rim: '#233443' },
];
export const ROADS = BUILDS.length; // roads per land
/** Lands after your own that are open, in order. Each brings its own palettes, places and seat (see land2.js). */
export const AWAY = [VESSAMER, CORROW, TARRANDS, LINDMOOR, HOLLIN];
export const ALL_ROADS = ROADS * (1 + AWAY.length);
/** The land road n runs through: null at home. */
export const landAt = (n) => (n < ROADS ? null : AWAY[Math.min(AWAY.length, Math.floor(n / ROADS)) - 1]);
const roadIn = (n) => Math.min(ROADS - 1, n - ROADS * Math.min(AWAY.length, Math.floor(n / ROADS)));
export const worldAt = (n) => { const L = landAt(n); return L ? L.worlds[roadIn(n) % L.worlds.length] : WORLDS[n % WORLDS.length]; };
/** What road n (0-based) builds: { name, text }. */
export const buildAt = (n) => (landAt(n) ? { name: landAt(n).places[roadIn(n)][0], text: landAt(n).places[roadIn(n)][1], away: true } : { name: BUILDS[Math.min(n, ROADS - 1)][0], text: BUILDS[Math.min(n, ROADS - 1)][1] });
/** The same name in the middle of a sentence. */
export const placeName = (n) => { const B = buildAt(n); return !B.away || /^The /.test(B.name) ? B.name.charAt(0).toLowerCase() + B.name.slice(1) : B.name; };

const INK = '#0d1014';
const BRASS = ['#d1ab67', '#bd9550'];
/** Piece medals, best first: one letter each, by how many wrong moves it took. Two close tones, so neighbours read apart. */
export const MEDALS = {
  D: { name: 'diamond', wrong: 'no wrong moves', tone: ['#a5dbec', '#8ac8de'] },
  G: { name: 'gold', wrong: '1 wrong move', tone: ['#dba83c', '#c99530'] },
  S: { name: 'silver', wrong: '2 wrong moves', tone: ['#b9c1c9', '#a5aeb8'] },
  B: { name: 'bronze', wrong: '3 wrong moves', tone: ['#ad6b3c', '#995c32'] },
  K: { name: 'black', wrong: '4 or more wrong moves', tone: ['#3b3e47', '#30333b'] },
};
export const MEDAL_ORDER = 'DGSBK';
export const medalFor = (wrong) => MEDAL_ORDER[Math.max(0, Math.min(4, wrong))];
/** Is medal a better than medal b? */
export const beats = (a, b) => MEDAL_ORDER.indexOf(a) < MEDAL_ORDER.indexOf(b);
let uid = 0; // gradient ids must be unique on the page
const f1 = (n) => Math.round(n * 10) / 10;

// ---------- a road: a smooth curve cut into jigsaw pieces ----------
/** points: [[x, y]…] from start to end; width(x, y) → road width there; n pieces. */
export function makeRoad(points, width, n) {
  const at = (i) => points[Math.max(0, Math.min(points.length - 1, i))];
  const raw = [];
  for (let i = 0; i < points.length - 1; i++) {
    const [p0, p1, p2, p3] = [at(i - 1), at(i), at(i + 1), at(i + 2)];
    for (let k = 0; k < 40; k++) {
      const t = k / 40, t2 = t * t, t3 = t2 * t;
      raw.push([0, 1].map((a) => 0.5 * (2 * p1[a] + (p2[a] - p0[a]) * t + (2 * p0[a] - 5 * p1[a] + 4 * p2[a] - p3[a]) * t2 + (3 * p1[a] - p0[a] - 3 * p2[a] + p3[a]) * t3)));
    }
  }
  raw.push(points[points.length - 1]);
  // cumulative "size": distance measured in road widths, so pieces shrink with the road
  const cum = [0];
  for (let i = 1; i < raw.length; i++) {
    const d = Math.hypot(raw[i][0] - raw[i - 1][0], raw[i][1] - raw[i - 1][1]);
    cum.push(cum[i - 1] + d / width((raw[i][0] + raw[i - 1][0]) / 2, (raw[i][1] + raw[i - 1][1]) / 2));
  }
  const total = cum[cum.length - 1];
  const unit = total / n; // piece length in road widths
  /** Position along the road, u = 0 … n (in pieces). Runs straight on past both ends. */
  const pos = (u) => {
    const s = u * unit;
    let i = 1;
    if (s >= total) i = raw.length - 1; else if (s > 0) { let lo = 1, hi = raw.length - 1; while (lo < hi) { const m = (lo + hi) >> 1; if (cum[m] < s) lo = m + 1; else hi = m; } i = lo; }
    const t = (s - cum[i - 1]) / (cum[i] - cum[i - 1]);
    const x = raw[i - 1][0] + (raw[i][0] - raw[i - 1][0]) * t, y = raw[i - 1][1] + (raw[i][1] - raw[i - 1][1]) * t;
    const a = raw[Math.max(0, i - 4)], b = raw[Math.min(raw.length - 1, i + 3)];
    const L = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1;
    return { x, y, w: width(x, y), nx: -(b[1] - a[1]) / L, ny: (b[0] - a[0]) / L };
  };
  const map = (u, v) => { const p = pos(u); return [p.x + p.nx * v * p.w, p.y + p.ny * v * p.w]; };
  return { n, unit, pos, map };
}

/** A jigsaw knob as [along, out] pairs in road widths. */
function knob(r, neck, lift) {
  const out = [];
  const a0 = Math.asin(neck / r);
  const cu = lift + r * Math.cos(a0) * 0.72;
  for (let i = 0; i <= 14; i++) { const a = -Math.PI + a0 + (i / 14) * (2 * Math.PI - 2 * a0); out.push([Math.sin(a) * r, cu + Math.cos(a) * r]); }
  return out;
}
const END_KNOB = knob(0.15, 0.085, 0.03);
const SIDE_KNOB = knob(0.1, 0.06, 0.015);

/** Outline of piece k (0-based) as an SVG path. grow widens it a little (for shadows and glows). */
export function piecePath(road, k) {
  const U = road.unit;
  const pts = [];
  const add = (u, v) => pts.push(road.map(k + u, v));
  const side = (v, dir, sign) => { // along one side, with a small knob in the middle (out or in)
    const steps = [];
    for (let i = 0; i <= 5; i++) steps.push([0.05 + (i / 5) * 0.32, v]);
    const kn = SIDE_KNOB.map(([a, o]) => [0.5 + a / U, v + Math.sign(v) * o * sign]);
    const rest = []; for (let i = 0; i <= 5; i++) rest.push([0.63 + (i / 5) * 0.32, v]);
    const all = steps.concat(kn, rest);
    for (const [u, w] of dir > 0 ? all : all.reverse()) add(u, w);
  };
  const R = 0.46;
  // back edge (socket for the previous piece's knob), then right side, front edge (knob), left side
  for (const [a, o] of END_KNOB) add(o / U, a * 1);
  add(0, R - 0.06);
  side(R, 1, k % 2 ? 1 : -1);
  add(1, R - 0.06);
  for (const [a, o] of END_KNOB.slice().reverse()) add(1 + o / U, a);
  add(1, -R + 0.06);
  side(-R, -1, k % 2 ? -1 : 1);
  add(0, -R + 0.06);
  return pts.map(([x, y], i) => `${i ? 'L' : 'M'}${f1(x)} ${f1(y)}`).join('') + 'Z';
}

/** One loose jigsaw piece, for the piece that travels to the road and for summaries. */
export function loosePiece(medal = 'D') {
  const r = makeRoad([[18, 50], [34, 50], [66, 50], [82, 50]], () => 60, 1);
  const d = piecePath(r, 0), c = MEDALS[medal].tone[0];
  return `<svg class="jig" viewBox="8 6 92 92" aria-hidden="true"><path d="${d}" transform="translate(0 6)" fill="${shade(c, -0.55)}"/><path d="${d}" fill="${c}"/><path d="${d}" fill="none" stroke="#fff" stroke-opacity=".35" stroke-width="1.5" transform="translate(56 52) scale(.955) translate(-56 -52)"/>${mark(medal, 50, 52, 12)}</svg>`;
}

function shade(hex, k) {
  const n = parseInt(hex.slice(1), 16);
  const c = [n >> 16, (n >> 8) & 255, n & 255].map((v) => Math.round(k < 0 ? v * (1 + k) : v + (255 - v) * k));
  return `#${c.map((v) => v.toString(16).padStart(2, '0')).join('')}`;
}
/** What's engraved on a piece: a cut gem for diamond, otherwise one dot per wrong move (a cross for black). */
function mark(medal, x, y, r) {
  const c = MEDALS[medal].tone[0];
  const P = (a) => a.map(([dx, dy], i) => `${i ? 'L' : 'M'}${f1(x + dx * r)} ${f1(y + dy * r)}`).join('');
  if (medal === 'D') return `<path d="${P([[-0.62, -0.72], [0.62, -0.72], [1.05, -0.2], [0, 0.95], [-1.05, -0.2]])}Z" fill="#f4fcff" stroke="#3d7e98" stroke-width="${f1(r * 0.12)}" stroke-linejoin="round"/><path d="${P([[-1.05, -0.2], [1.05, -0.2]])}${P([[-0.62, -0.72], [-0.36, -0.2], [0, 0.95], [0.36, -0.2], [0.62, -0.72]])}${P([[-0.36, -0.2], [0, -0.72], [0.36, -0.2]])}" fill="none" stroke="#3d7e98" stroke-width="${f1(r * 0.1)}" stroke-linejoin="round"/>`;
  if (medal === 'K') return `<path d="${P([[-0.45, -0.45], [0.45, 0.45]])}${P([[0.45, -0.45], [-0.45, 0.45]])}" stroke="#8d929e" stroke-width="${f1(r * 0.26)}" stroke-linecap="round" fill="none"/>`;
  const n = MEDAL_ORDER.indexOf(medal);
  return Array.from({ length: n }, (_, i) => `<circle cx="${f1(x + (i - (n - 1) / 2) * r * 0.75)}" cy="${f1(y)}" r="${f1(r * 0.25)}" fill="${shade(c, -0.55)}"/>`).join('');
}

/** Every piece of a road. got(k) → its medal letter, 'x' (before the first road) or '' (still empty). */
function piecesSvg(road, W, got, shift, { next = -1, from = 0, to = road.n - 1 } = {}) {
  let sides = '', tops = '', slots = '';
  for (let k = from; k <= to; k++) {
    const q = got(k);
    const d = piecePath(road, k);
    const p = road.pos(k + 0.5);
    if (!q) { slots += `<path class="slot${k === next ? ' next' : ''}" data-k="${k}" d="${d}" fill="${k === next ? BRASS[0] : '#fff'}" fill-opacity="${k === next ? 0.32 : 0.045}" stroke="${k === next ? BRASS[0] : '#fff'}" stroke-opacity="${k === next ? 1 : 0.24}" stroke-width="${k === next ? 1.8 : 1}" stroke-linejoin="round"/>`; continue; }
    const M = MEDALS[q], c = (M ? M.tone : BRASS)[(k + shift) % 2];
    sides += `<path data-side="${k}" d="${d}" transform="translate(0 ${f1(p.w * 0.09)})" fill="${shade(c, -0.6)}"/>`;
    // the lit edge: a thin highlight along the upper side of the piece
    const up = road.map(k + 0.5, -0.4)[1] < road.map(k + 0.5, 0.4)[1] ? -0.4 : 0.4;
    const lit = [0.12, 0.25, 0.38].map((u) => road.map(k + u, up)), lit2 = [0.64, 0.76, 0.88].map((u) => road.map(k + u, up));
    const ln = (a) => `M${a.map((v) => v.map(f1).join(' ')).join('L')}`;
    tops += `<g data-top="${k}"><path d="${d}" fill="${c}" stroke="${q === 'K' ? '#6d727e' : shade(c, -0.55)}" stroke-width="1.1" stroke-linejoin="round"/><path d="${ln(lit)}${ln(lit2)}" stroke="#fff" stroke-opacity=".5" stroke-width="${f1(p.w * 0.03)}" stroke-linecap="round" fill="none"/>${M ? mark(q, p.x, p.y, p.w * 0.19) : ''}</g>`;
  }
  return slots + sides + tops;
}

function bedSvg(road, W, from = 0, to = road.n) {
  const edge = (v) => { const a = []; for (let u = from; u <= to + 0.001; u += 0.2) a.push(road.map(u, v)); return a; };
  const poly = (v) => edge(-v).concat(edge(v).reverse()).map(([x, y], i) => `${i ? 'L' : 'M'}${f1(x)} ${f1(y)}`).join('') + 'Z';
  return `<path d="${poly(0.66)}" transform="translate(0 5)" fill="${W.rim}" stroke="${W.rim}" stroke-width="8" stroke-linejoin="round"/><path d="${poly(0.64)}" fill="${W.bed}" stroke="${W.bed}" stroke-width="6" stroke-linejoin="round"/>`;
}

// ---------- scenery ----------
const rng = (seed) => { let s = seed >>> 0; return () => { s = (Math.imul(s, 1664525) + 1013904223) >>> 0; return s / 4294967296; }; };
// Everything here is a flat silhouette with one lit side: no outlines, few colours, all taken from the world.
const shadow = (w) => `<ellipse cx="${w * 0.35}" cy="0" rx="${w}" ry="${w * 0.17}" fill="#000" opacity=".2"/>`;
const pine = (a, b, snow) => `${shadow(15)}<path d="M-2 0 V-10 H2 V0Z" fill="${b}"/><path d="M0 -84 L7 -62 L4 -63 L12 -42 L8 -43 L17 -20 L12 -21 L20 -5 H-20 L-12 -21 L-17 -20 L-8 -43 L-12 -42 L-4 -63 L-7 -62Z" fill="${b}"/><path d="M0 -84 L-7 -62 L-4 -63 L-12 -42 L-8 -43 L-17 -20 L-12 -21 L-20 -5 H-3 Q3 -40 0 -84Z" fill="${a}"/>${snow ? '<path d="M0 -84 L-7 -62 L-4 -63 L-2 -66 Q1 -72 0 -84ZM-12 -42 L-8 -43 L-3 -47 L-6 -57ZM-17 -20 L-12 -21 L-5 -26 L-10 -38Z" fill="#e4edf2" opacity=".85"/>' : ''}`;
const boulder = (a, b) => `<!--rock-->${shadow(15)}<path d="M-16 0 L-13 -11 L-4 -19 L8 -15 L16 0Z" fill="${b}"/><path d="M-16 0 L-13 -11 L-4 -19 L0 -8 L-3 0Z" fill="${a}"/>`;
const slab = (a, b, ht) => `<!--rock-->${shadow(9)}<path d="M-8 0 L-7 -${ht - 5} L1 -${ht} L8 -${ht - 7} L9 0Z" fill="${b}"/><path d="M-8 0 L-7 -${ht - 5} L1 -${ht} L2 0Z" fill="${a}"/>`;
const grass = (a) => `<path d="M-7 0 Q-8 -7 -11 -11 Q-4 -8 -3 0ZM-3 0 Q-3 -10 -1 -16 Q2 -9 2 0ZM2 0 Q4 -8 9 -11 Q7 -5 7 0Z" fill="${a}"/>`;
const bareTree = (a) => `${shadow(12)}<path d="M-3 0 Q-1 -20 -2 -36 L-14 -52 M-2 -34 L4 -60 M0 -26 L15 -44 M8 -36 L10 -52 M-9 -46 L-7 -58 M2 -48 L-4 -62" fill="none" stroke="${a}" stroke-width="3" stroke-linecap="round"/><path d="M-5 0 Q-2 -12 -3 -26 H2 Q1 -12 5 0Z" fill="${a}"/>`;
const mangrove = (a, b) => `${shadow(17)}<path d="M0 -24Q-14 -18 -17 0M0 -24Q-6 -14 -6 0M1 -24Q8 -14 8 0M1 -24Q16 -18 19 0" fill="none" stroke="#4b3a2c" stroke-width="3" stroke-linecap="round"/><path d="M-3 -20Q-5 -44 -2 -60H4Q3 -44 5 -20Z" fill="#4b3a2c"/><path d="M-22 -54Q-26 -72 -10 -74Q-4 -92 10 -84Q26 -82 22 -66Q28 -54 12 -52Q-4 -46 -22 -54Z" fill="${b}"/><path d="M-22 -54Q-26 -72 -10 -74Q-4 -92 8 -85Q-2 -74 2 -62Q-8 -56 -22 -54Z" fill="${a}"/><path d="M12 -54V-38M16 -55V-44M-14 -53V-42" stroke="${a}" stroke-width="1.600" stroke-linecap="round"/>`;
const fern = (a, b) => [-62, -34, -8, 20, 48].map((r, i) => `<path transform="rotate(${r})" d="M-1 0Q-9 -16 0 -34Q8 -16 2 0Z" fill="${i % 2 ? a : b}"/>`).join('');
const bigLeaf = (a, b) => `<path d="M0 0Q-26 -6 -20 -24Q-6 -28 0 0Z" fill="${b}"/><path d="M0 0Q26 -8 18 -28Q2 -26 0 0Z" fill="${a}"/><path d="M0 0L-15 -20M0 0L14 -23" stroke="#1c4338" stroke-width="1.200"/>`;
const orchids = () => [[-6, -16], [4, -22], [9, -12]].map(([x, y]) => `<path d="M0 0Q${x} ${y / 2} ${x} ${y}" fill="none" stroke="#3f7652" stroke-width="1.500"/><path d="M${x} ${y}m-4 0q4 -6 8 0q-1 5 -4 4q-3 1 -4 -4Z" fill="#ead9ee"/><circle cx="${x}" cy="${y + 1}" r="1.400" fill="#a0509a"/>`).join('');
const PROPS = {
  summer: [[pine('#4d7a57', '#2f5642'), 20, 86, 10], [`${shadow(16)}<path d="M-2.5 0V-26h5V0Z" fill="#4a3a2b"/><circle cx="2" cy="-40" r="18" fill="#3f6a47"/><circle cx="-5" cy="-44" r="12" fill="#5f8d59"/>`, 19, 60, 8], [boulder('#8f9a8f', '#626e66'), 17, 21, 4], [grass('#7ba46c'), 11, 17, 14]],
  harvest: [[`${shadow(16)}<path d="M-2.5 0V-26h5V0Z" fill="#3d2c20"/><circle cx="2" cy="-40" r="18" fill="#8a6231"/><circle cx="-5" cy="-44" r="12" fill="#b58642"/>`, 19, 60, 9], [`${shadow(9)}<path d="M-9 0Q-10 -13 0 -17Q10 -13 9 0Z" fill="#9a7a3c"/><path d="M-9 0Q-10 -13 0 -17Q-3 -8 -3 0Z" fill="#d0aa5b"/>`, 11, 18, 7], [boulder('#93886c', '#625a48'), 17, 21, 4], [grass('#a99a5a'), 11, 17, 14]],
  highlands: [[pine('#2f4f49', '#1d3634'), 20, 86, 13], [slab('#8c9691', '#5b6866', 34), 11, 36, 4], [boulder('#7d8a86', '#56645f'), 17, 21, 5], [grass('#577a6c'), 11, 17, 12]],
  delta: [[mangrove('#2f6b50', '#1c4338'), 19, 92, 11], [fern('#4f8f63', '#2c5c48'), 13, 34, 13], [bigLeaf('#6fa36a', '#3f7652'), 12, 26, 8], [orchids(), 10, 24, 9], [grass('#8fb56e'), 11, 17, 8]],
  ember: [[pine('#a35a38', '#6b3527'), 20, 86, 9], [pine('#c07a43', '#844428'), 20, 86, 5], [bareTree('#1d1010'), 17, 64, 5], [boulder('#7b5a4e', '#4c3430'), 17, 21, 5], [grass('#8e5636'), 11, 17, 10]],
  frost: [[pine('#3d5a6c', '#263f52', true), 20, 86, 14], [boulder('#dbe6ec', '#6f8899'), 17, 21, 7], [slab('#c9dbe5', '#7f9db1', 40), 11, 42, 5], [bareTree('#2b3f50'), 17, 64, 3]],
};
for (const L of AWAY) if (L.props) PROPS[L.kind] = L.props; // later lands bring their own plants and skyline
const OWN_LINE = Object.fromEntries(AWAY.filter((L) => L.horizon).map((L) => [L.kind, L]));

/** Scatter props over the ground, never on top of the road . */
function propsSvg(W, road, box, seed, scaleAt, count = 1) {
  const R = rng(seed);
  const roadPts = [];
  for (let u = 0; u <= road.n; u += 0.25) roadPts.push(road.pos(u));
  const put = [];
  const list = PROPS[W.kind].flatMap(([m, r, ht, n]) => Array.from({ length: Math.ceil(n * count) }, () => [m, r, ht])).sort((a, b) => b[1] - a[1]);
  for (const [m, r, ht] of list) {
    for (let tr = 0; tr < 60; tr++) {
      const x = box.x0 + R() * (box.x1 - box.x0), y = box.y0 + R() * (box.y1 - box.y0);
      const s = scaleAt(y), rr = r * s, top = y - ht * s;
      const hitRoad = roadPts.some((p) => { const cy = Math.max(top, Math.min(y, p.y)); return Math.hypot(p.x - x, p.y - cy) < p.w * 0.72 + rr; });
      if (hitRoad) continue;
      if (box.keep && box.keep.some((k) => x > k[0] - rr && x < k[2] + rr && y > k[1] && top < k[3])) continue;
      if (put.some((q) => Math.hypot(q.x - x, (q.y - y) * 1.5) < (q.rr + rr) * 0.8)) continue;
      put.push({ x, y, rr, s, m });
      break;
    }
  }
  return put.sort((a, b) => a.y - b.y).map((q) => `<g transform="translate(${f1(q.x)} ${f1(q.y)}) scale(${f1(q.s * 100) / 100})">${q.m.includes('<!--rock-->') ? q.m : `<g class="sway" style="animation-delay:${f1(q.x / 200 - 4)}s">${q.m}</g>`}</g>`).join('');
}

const band = (x, y, w, o, cls = 'drift') => `<g class="${cls}"><path d="M${x} ${y} q${w * 0.2} -5 ${w * 0.42} -3 q${w * 0.3} -6 ${w * 0.58} 3 q-${w * 0.5} 5 -${w} 0Z" fill="#fff" opacity="${o}"/></g>`;

function skySvg(W, id) {
  const [x, y, r, c] = W.light;
  let extra = '';
  if (W.night) {
    const R = rng(77);
    for (let i = 0; i < 70; i++) extra += `<circle class="${i % 6 ? '' : 'tw'}" cx="${f1(R() * 400)}" cy="${f1(R() * 200)}" r="${f1(0.4 + R() * 0.9)}" fill="#fff" opacity="${f1(0.3 + R() * 0.6)}"/>`;
    extra += `<circle cx="${x}" cy="${y}" r="${r * 4}" fill="url(#${id}-glow)" opacity=".6"/><path d="M${x - 4} ${y - r}A${r} ${r} 0 1 0 ${x + r} ${y + 4}A${r * 0.86} ${r * 0.86} 0 0 1 ${x - 4} ${y - r}Z" fill="${c}"/>`;
  } else extra = `<circle cx="${x}" cy="${y}" r="${r * 4.5}" fill="url(#${id}-glow)"/><circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>${band(20, 112, 130, 0.13)}${band(210, 90, 170, 0.1, 'drift slow')}${band(120, 146, 200, 0.12, 'drift slow')}`;
  return `<defs><linearGradient id="${id}-sky" x1="0" y1="0" x2="0" y2="1"><stop offset=".12" stop-color="${W.sky[0]}"/><stop offset=".55" stop-color="${W.sky[1]}"/><stop offset=".82" stop-color="${W.sky[2]}"/></linearGradient><radialGradient id="${id}-glow"><stop offset="0" stop-color="${c}" stop-opacity=".55"/><stop offset="1" stop-color="${c}" stop-opacity="0"/></radialGradient><linearGradient id="${id}-dusk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".34"/></linearGradient></defs><rect width="400" height="260" fill="url(#${id}-sky)"/>${extra}`;
}

function farSvg(W) {
  const [a, b] = W.far, own = OWN_LINE[W.kind];
  if (own) return `<path d="${own.horizon}" fill="${a}" opacity=".85"/>${own.beyond ? own.beyond(a, b) : ''}<path d="M-10 226 Q70 186 170 206 T410 196 V240 H-10Z" fill="${b}"/>`;
  const jag = { delta: ['M-10 230 L-10 190 Q30 160 74 176 Q120 150 170 174 Q220 156 268 176 Q320 150 410 172 V240 H-10Z', 0], summer: ['M-10 230 L30 178 L70 190 L118 158 L160 184 L210 164 L258 186 L306 150 L352 176 L410 160 V240 H-10Z', 0], harvest: ['M-10 230 L44 176 L96 192 L150 160 L204 188 L268 166 L330 186 L410 164 V240 H-10Z', 0], highlands: ['M-10 230 L22 168 L50 184 L96 132 L128 166 L150 152 L190 186 L232 150 L262 172 L300 158 L352 178 L410 148 V240 H-10Z', 0], ember: ['M-10 230 L40 170 L84 188 L140 150 L196 182 L260 160 L330 180 L410 158 V240 H-10Z', 0], frost: ['M-10 230 L58 104 L84 144 L104 128 L160 184 L214 112 L238 140 L256 130 L318 188 L372 140 L410 166 V240 H-10Z', '<path d="M58 104 L84 144 L104 128 L160 184 L120 176 L96 150 L82 166 L64 142ZM214 112 L238 140 L256 130 L318 188 L276 176 L254 150 L236 164 L220 142ZM372 140 L410 166 V180 L384 164Z" fill="#6c8aa3" opacity=".7"/>'], farside: ['M-10 230 L36 178 L74 190 L120 160 L176 192 L240 172 L300 188 L356 164 L410 180 V240 H-10Z', 0] }[W.kind];
  const wood = W.kind === 'delta' ? Array.from({ length: 24 }, (_, i) => { const t = 16 + (i * 37) % 15; return `M${i * 18 - 12} 216 v-${t} q9 -13 18 0 v${t}Z`; }).join('') : W.kind !== 'frost' ? Array.from({ length: 34 }, (_, i) => { const t = 22 + (i * 37) % 17; return `M${i * 12.5 - 8} 214 l6 -${t} l6 ${t}Z`; }).join('') : '';
  return `<path d="${jag[0]}" fill="${a}" opacity="${W.kind === 'frost' ? 1 : 0.8}"/>${jag[1] || ''}${wood ? `<path d="${wood}" fill="${b}" opacity=".85"/>` : ''}<path d="M-10 226 Q70 186 170 206 T410 196 V240 H-10Z" fill="${b}"/>`;
}

/** Your home at the end of the road, after n finished roads. */
const HOME_X = 200;
const homeY = (n) => (n < 13 ? 224 : 206);
const homeScale = (n) => (n >= 46 ? 0.8 : n >= 40 ? 0.88 : 1);
function homeAt(W, n) {
  const dim = (c) => (W.night ? shade(c, -0.38) : c);
  const S = {};
  for (const [k, v] of Object.entries(HOME_STYLE)) S[k] = k === 'glow' ? v : Array.isArray(v) ? v.map(dim) : dim(v);
  S.hill = [shade(W.ground[0], 0.1), W.ground[1]];
  S.water = dim('#4f7f92');
  const b = homeBox(n), y = homeY(n), path = n < 37 ? `<path d="M${HOME_X - 5} ${y + (n < 13 ? 1 : 12)}L${HOME_X + 5} ${y + (n < 13 ? 1 : 12)}L${HOME_X + 14} 250H${HOME_X - 8}Z" fill="${W.bed}" opacity=".7"/>` : '';
  return `${path}<g class="my-home" transform="translate(${HOME_X} ${y}) scale(${homeScale(n)})"><rect x="${b[0] - 14}" y="${b[1] - 14}" width="${b[2] - b[0] + 28}" height="${b[3] - b[1] + 14}" fill="transparent"/>${homeSvg(n, S)}</g>`;
}

/** The seat of a land that isn't yours: far off on the first road, right in front of you on the last. */
function seatAt(L, W, index, n) {
  const k = (roadIn(index) + n / PER_WORLD) / ROADS, dark = W.night || n > 15;
  return `<g class="my-home seat" transform="translate(${HOME_X} ${f1(210 + k * 8)}) scale(${f1((0.42 + k * 0.6) * 100) / 100})"><rect x="${-L.seatW}" y="-120" width="${L.seatW * 2}" height="130" fill="transparent"/>${L.seat(k, dark)}</g>`;
}

/** Poles and planks going up beside your home as the road fills: the next building is on its way. */
function scaffold(n, k) {
  const b = homeBox(n), s = homeScale(n), x0 = HOME_X + Math.min(b[2] - 6, 96) * s - 30, y0 = homeY(n) + 2, floors = 1 + Math.floor(k * 3.9), fh = 11, w = 30;
  let o = '';
  for (let f = 0; f < floors; f++) {
    const y = y0 - f * fh;
    o += `<path d="M${f1(x0)} ${f1(y)}L${f1(x0 + w)} ${f1(y - fh)}M${f1(x0 + w)} ${f1(y)}L${f1(x0)} ${f1(y - fh)}" stroke="#5a4128" stroke-width="1"/><path d="M${f1(x0 - 3)} ${f1(y - fh)}H${f1(x0 + w + 3)}" stroke="#b58a55" stroke-width="2.2"/>`;
  }
  const top = y0 - floors * fh;
  for (const x of [x0, x0 + w / 2, x0 + w]) o += `<path d="M${f1(x)} ${f1(y0)}V${f1(top - 5)}" stroke="#7d5c38" stroke-width="1.8"/>`;
  return `<g class="scaffold" stroke-linecap="round" fill="none">${o}<g class="hoist" style="transform-origin:${f1(x0 + w)}px ${f1(top - 8)}px"><path d="M${f1(x0 + w)} ${f1(top - 5)}V${f1(top - 13)}H${f1(x0 + w + 13)}" stroke="#7d5c38" stroke-width="1.8"/><path d="M${f1(x0 + w + 12)} ${f1(top - 13)}V${f1(top - 2)}" stroke="#d8c7a3" stroke-width=".8"/><rect x="${f1(x0 + w + 8)}" y="${f1(top - 2)}" width="8" height="5" fill="#9aa0a3" stroke="none"/></g></g>`;
}

/** The day passes as the road fills: morning, a gold afternoon, dusk, and lit windows at the end. */
function duskSvg(W, id, n, level) {
  if (W.night || n < 7) return '';
  const k = Math.min(1, (n - 6) / 14), gold = Math.sin(Math.min(1, k * 1.25) * Math.PI) * 0.26, dark = Math.max(0, (k - 0.45) / 0.55);
  const R = rng(31), y = homeY(level), stars = dark > 0.35 ? Array.from({ length: 34 }, (_, i) => `<circle class="${i % 5 ? '' : 'tw'}" cx="${f1(R() * 400)}" cy="${f1(48 + R() * 92)}" r="${f1(0.4 + R() * 0.8)}" fill="#fff" opacity="${f1(dark * (0.35 + R() * 0.5) * 10) / 10}"/>`).join('') : '';
  return `<g pointer-events="none"><rect y="${MAP_TOP}" width="400" height="${MAP_H}" fill="#d9792f" opacity="${f1(gold * 100) / 100}"/><rect y="${MAP_TOP}" width="400" height="${MAP_H}" fill="#0a1430" opacity="${Math.round(dark * 56) / 100}"/>${stars}${dark > 0.2 ? `<radialGradient id="${id}-lamp"><stop offset="0" stop-color="#ffc877" stop-opacity="${Math.round(dark * 62) / 100}"/><stop offset="1" stop-color="#ffc877" stop-opacity="0"/></radialGradient><ellipse cx="${HOME_X}" cy="${y - 12}" rx="${f1(70 + homeBox(level)[2] * 0.5)}" ry="46" fill="url(#${id}-lamp)"/>` : ''}</g>`;
}

const MAP_W = 400, MAP_TOP = 44, MAP_H = 620; // the picture is cropped to y = 44 … 664
const MAP_PTS = [[20, 632], [105, 628], [215, 640], [318, 610], [338, 540], [262, 498], [150, 492], [66, 452], [74, 384], [160, 360], [262, 352], [324, 322], [300, 284], [246, 272], [206, 252]];
const mapRoad = makeRoad(MAP_PTS, (x, y) => 30 + Math.max(0, (y - 210) / 430) * 28, PER_WORLD);
export const MAP_SIZE = { w: MAP_W, h: MAP_H };

/** Where your marker stands after n pieces of this world (0 = at the start), as percentages of the map, and his size. */
export function standAt(n) {
  const p = mapRoad.pos(n <= 0 ? 0.5 : n - 0.5);
  return { left: (p.x / MAP_W) * 100, top: ((p.y - MAP_TOP) / MAP_H) * 100, w: (p.w * 1.5 / MAP_W) * 100 };
}

/** The same land without its road, for the battlefield. tall: the whole screen; otherwise a strip along the horizon. */
export function vistaSvg(index, tall) {
  const W = worldAt(index), L = landAt(index), g = W.ground, id = `vista${++uid}`;
  const flat = [[196, 0], [300, 1], [418, 2], [548, 3]].map(([y, i]) => `<path d="M0 ${y + 10} Q100 ${y - 14 + (i % 2) * 22} 200 ${y + 4} T400 ${y + (i % 2 ? -8 : 8)} V680 H0Z" fill="${g[i]}"/>`).join('');
  const nowhere = { n: 0, pos: () => ({ x: -999, y: -999, w: 1 }) };
  return `${skySvg(W, id)}${farSvg(W)}${flat}${L ? seatAt(L, W, index, 6) : ''}<g>${propsSvg(W, nowhere, { x0: 6, x1: 394, y0: tall ? 560 : 226, y1: tall ? 664 : 250, keep: [] }, 5 + index, (y) => (tall ? 1.15 : 0.5), tall ? 0.55 : 0.4)}</g>`;
}

/** The whole picture of one world. quality: one medal letter per piece placed. */
export function worldSvg(index, quality, { locked = false } = {}) {
  const W = worldAt(index);
  const id = `sky${++uid}`;
  const n = quality.length;
  const g = W.ground;
  const bands = [[196, 0], [300, 1], [418, 2], [548, 3]].map(([y, i]) => `<path d="M0 ${y + 10} Q100 ${y - 14 + (i % 2) * 22} 200 ${y + 4} T400 ${y + (i % 2 ? -8 : 8)} V680 H0Z" fill="${g[i]}"/>`).join('');
  const water = W.kind === 'highlands' || W.kind === 'frost' || W.kind === 'delta' ? `<g transform="translate(214 430)"><path d="M-56 2 Q-40 -12 -8 -11 Q38 -14 56 -2 Q50 10 14 12 Q-42 15 -56 2Z" fill="${W.sky[1]}" opacity=".85"/><path d="M-30 -2 h26 M4 5 h28 M-14 8 h14" stroke="#fff" stroke-opacity=".35" stroke-width="1.4" stroke-linecap="round"/></g>` : '';
  const scale = (y) => 0.5 + Math.max(0, (y - 205) / 440) * 0.55;
  const L = landAt(index), level = Math.min(ROADS, index + (n >= PER_WORLD ? 1 : 0)), hb = L ? [-L.seatW * 0.72, -118, L.seatW * 0.72, 6] : homeBox(level), hy = L ? 214 : homeY(level);
  const keep = [[HOME_X + hb[0], hy + hb[1], HOME_X + hb[2], hy + hb[3]]];
  if (water) keep.push([154, 404, 274, 500]);
  return `<svg class="world" viewBox="0 ${MAP_TOP} ${MAP_W} ${MAP_H}" aria-hidden="true">${skySvg(W, id)}${farSvg(W)}${bands}${water}
  <rect y="190" width="400" height="490" fill="url(#${id}-dusk)"/>
  ${bedSvg(mapRoad, W, -1, PER_WORLD + 0.2)}
  ${L ? seatAt(L, W, index, n) : homeAt(W, level)}${!L && n >= 4 && n < PER_WORLD && !locked ? scaffold(level, n / PER_WORLD) : ''}
  <g class="props">${propsSvg(W, mapRoad, { x0: 8, x1: 392, y0: 222, y1: 674, keep }, 11 + (index % WORLDS.length) * 97, scale)}</g>
  ${duskSvg(W, id, n, level)}
  <g class="pieces-layer">${piecesSvg(mapRoad, W, (k) => quality[k] || '', 0, { next: locked ? -1 : n })}</g></svg>`;
}


// ---------- the strip under the board: the stretch of road you're on now ----------
const STRIP_N = 7;
const stripRoad = makeRoad([[-20, 64], [40, 62], [120, 54], [200, 60], [280, 66], [360, 57], [420, 52]], () => 37, STRIP_N + 1);
/** first = the first piece shown. Returns markup; slotPos() tells where a piece sits. */
export function stripSvg(index, quality, first = stripFirst(quality.length)) {
  const W = worldAt(index);
  const n = quality.length;
  const gid = `sky${++uid}`;
  const got = (k) => (first + k < 0 ? 'x' : quality[first + k] || '');
  const g = W.ground;
  const scale = () => 0.46;
  // piece colours follow the map, so shift the palette by `first`
  const end = PER_WORLD - first; // the castle, once it's in sight
  const castle = end <= STRIP_N ? `<g transform="translate(${f1(stripRoad.pos(Math.min(end + 0.75, STRIP_N + 0.5)).x)} 62) scale(.36)">${landAt(index) ? landAt(index).seat(1, W.night) : homeSvg(Math.min(ROADS, index + (n >= PER_WORLD ? 1 : 0)))}</g>` : '';
  return `<svg class="strip-svg" viewBox="0 0 400 92" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><defs><linearGradient id="${gid}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${W.sky[0]}"/><stop offset=".7" stop-color="${W.sky[1]}"/><stop offset="1" stop-color="${W.sky[2]}"/></linearGradient></defs><rect width="400" height="42" fill="url(#${gid})"/>
  <path d="M0 34 L46 18 L82 27 L130 12 L176 28 L236 16 L282 27 L338 11 L400 26 V60 H0Z" fill="${W.far[0]}"/><path d="M0 34 Q100 24 200 32 T400 30 V92 H0Z" fill="${g[0]}"/><path d="M0 74 Q100 66 200 76 T400 70 V92 H0Z" fill="${g[2]}"/>
  <g>${propsSvg(W, stripRoad, { x0: 6, x1: 394, y0: 32, y1: 41 }, 5 + first * 13 + index, scale, 0.5)}</g>
  ${bedSvg(stripRoad, W, 0, end <= STRIP_N ? end + 0.3 : STRIP_N + 1)}${castle}
  ${piecesSvg(stripRoad, W, got, first, { next: n - first, from: Math.max(0, -first), to: Math.min(STRIP_N, end - 1) })}</svg>`;
}
export function stripFirst(n) { return Math.max(0, Math.min(PER_WORLD - STRIP_N + 1, n - 3)); }
export function stripSlot(n, first = stripFirst(n)) { const p = stripRoad.pos(n - first + 0.5); return { x: p.x / 400, y: p.y / 92 }; }

// ---------- progress (kept with the puzzle stats on this phone) ----------
/**
 * stats.road = {
 *   v: 2, q: 'DDGS…' one medal letter per piece ever earned, seen: how many the map has shown you,
 *   ids: 7 characters per piece saying which puzzle it was: a 5-letter Lichess id + its rating (halved, base 36),
 *        '~' + 6 digits for a position from your own games (kept in own), or dashes when it isn't known,
 *   own: [positions from your own games],
 * }
 */
const REF = 7, NONE = '-'.repeat(REF);
export function roadOf(stats) {
  if (!stats.road || typeof stats.road.q !== 'string') {
    // puzzles solved before the road existed count: you keep what you earned
    const before = Object.values(stats.done || {}).filter((x) => x === 1).length + Object.values(stats.spots || {}).filter((x) => x === 1).length;
    stats.road = { q: 'g'.repeat(before), seen: before };
  }
  const r = stats.road;
  if (r.v !== 2) { // before medals: 'g' was solved first try, 'b' solved with help
    r.q = r.q.replace(/g/g, 'D').replace(/b/g, 'G');
    r.ids = NONE.repeat(r.q.length);
    r.own = [];
    r.v = 2;
  }
  return r;
}
const refOf = (p) => (/^[\w]{5}$/.test(p.id || '') ? p.id + Math.floor(Math.max(0, p.rating || 0) / 2).toString(36).padStart(2, '0') : NONE);
const ownKey = (s) => `${s.id}:${s.i}`;

/** Which puzzle a piece came from: { id, rating }, { spot } (your own game) or null when it isn't known. */
export function pieceSource(stats, index) {
  const r = roadOf(stats);
  const ref = r.ids.slice(index * REF, (index + 1) * REF);
  if (!ref || ref === NONE) return null;
  if (ref[0] === '~') { const spot = r.own[+ref.slice(1)]; return spot ? { spot } : null; }
  return { id: ref.slice(0, 5), rating: parseInt(ref.slice(5), 36) * 2 };
}
/** The place on the road a puzzle already has, or -1. */
export function findPiece(stats, { puzzle = null, spot = null }) {
  const r = roadOf(stats);
  let want = null;
  if (spot) { const k = r.own.findIndex((s) => ownKey(s) === ownKey(spot)); if (k < 0) return -1; want = '~' + String(k).padStart(REF - 1, '0'); } else if (refOf(puzzle) !== NONE) want = puzzle.id;
  if (!want) return -1;
  for (let i = 0; i < r.q.length; i++) if (r.ids.startsWith(want, i * REF)) return i;
  return -1;
}
/**
 * Put a solved puzzle on the road. A puzzle that already has a place keeps it, and its medal can only get
 * better. at: a place to take over (an old piece whose puzzle isn't known).
 */
export function placePiece(stats, source, medal, at = -1) {
  const r = roadOf(stats);
  let index = findPiece(stats, source);
  if (index < 0 && at >= 0 && at < r.q.length) index = at;
  const isNew = index < 0;
  if (isNew) index = r.q.length;
  const old = isNew ? null : r.q[index];
  const best = isNew || beats(medal, old) ? medal : old;
  if (isNew || !pieceSource(stats, index)) {
    let ref;
    if (source.spot) { let k = r.own.findIndex((s) => ownKey(s) === ownKey(source.spot)); if (k < 0) k = r.own.push(source.spot) - 1; ref = '~' + String(k).padStart(REF - 1, '0'); } else ref = refOf(source.puzzle);
    r.ids = r.ids.slice(0, index * REF) + ref + r.ids.slice((index + 1) * REF);
  }
  r.q = r.q.slice(0, index) + best + r.q.slice(index + 1);
  return { index, world: Math.floor(index / PER_WORLD), slot: index % PER_WORLD, medal: best, old, isNew, better: !isNew && best !== old, worldDone: isNew && (index + 1) % PER_WORLD === 0 };
}
export function progressOf(stats) {
  const n = roadOf(stats).q.length;
  const world = Math.floor(n / PER_WORLD);
  return { total: n, world, inWorld: n % PER_WORLD, quality: roadOf(stats).q.slice(world * PER_WORLD), left: PER_WORLD - (n % PER_WORLD) };
}
export const worldQuality = (stats, w) => roadOf(stats).q.slice(w * PER_WORLD, (w + 1) * PER_WORLD);

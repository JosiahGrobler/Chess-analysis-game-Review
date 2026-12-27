// The puzzle road: six illustrated worlds, each a winding road of 20 jigsaw pieces up to a castle.
// Every piece is real jigsaw geometry bent along the road, so neighbours lock together exactly.
// All pictures are drawn here from numbers and constants (no image files, no user text in markup).

export const PER_WORLD = 20;

export const WORLDS = [
  { id: 'highlands', name: 'The Highlands', sky: ['#22384a', '#7f9a97', '#d9c9a2'], far: ['#6f8d8b', '#53736f'], ground: ['#3f5f57', '#34524b', '#294440', '#1f3634'], bed: '#1a2a2a', rim: '#111d1e', stone: ['#27393b', '#1b2a2d'] },
  { id: 'coast', name: 'Black Coast', sky: ['#182a3f', '#4d718a', '#c5b7a3'], far: ['#40667f', '#2e5169'], ground: ['#4c5a60', '#3e4b52', '#313d45', '#252f38'], bed: '#1a222a', rim: '#10161d', stone: ['#28343d', '#1a242c'] },
  { id: 'ember', name: 'Ember Forest', sky: ['#33222c', '#92503c', '#e0a566'], far: ['#8a4c3a', '#67392f'], ground: ['#57352c', '#492b26', '#3a2220', '#2c1a1a'], bed: '#20130f', rim: '#150b0a', stone: ['#38221f', '#271615'] },
  { id: 'frost', name: 'Frostline', sky: ['#1d2c44', '#5f7f9f', '#cbd8de'], far: ['#8ea9bd', '#a9bfcd'], ground: ['#b4c6d1', '#9bb0bf', '#8098aa', '#667f93'], bed: '#33475a', rim: '#233443', stone: ['#364b60', '#26384b'] },
  { id: 'canyon', name: 'Red Canyon', sky: ['#2c2438', '#9a5146', '#e8b27a'], far: ['#9a5445', '#7c4038'], ground: ['#86483a', '#713b31', '#5a2e29', '#442220'], bed: '#2c1614', rim: '#1d0d0d', stone: ['#4a2824', '#341a18'] },
  { id: 'farside', name: 'The Far Side', sky: ['#05070f', '#111a30', '#2b3a57'], far: ['#33415c', '#27334b'], ground: ['#5a6478', '#4a5467', '#3a4355', '#2b3343'], bed: '#161c29', rim: '#0c101a', stone: ['#28324a', '#1b2336'] },
];
export const worldAt = (n) => WORLDS[n % WORLDS.length];

const INK = '#0d1014';
/** Piece metals: brass for a clean solve, steel for one with help. Two close tones each, so neighbours read apart. */
const BRASS = ['#d1ab67', '#bd9550'], STEEL = ['#8c98a4', '#7a8692'];
export const metal = (clean) => (clean ? BRASS[0] : STEEL[0]);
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
export function loosePiece(clean = true) {
  const r = makeRoad([[18, 50], [34, 50], [66, 50], [82, 50]], () => 60, 1);
  const d = piecePath(r, 0), c = metal(clean);
  return `<svg class="jig" viewBox="8 6 92 92" aria-hidden="true"><path d="${d}" transform="translate(0 6)" fill="${shade(c, -0.55)}"/><path d="${d}" fill="${c}"/><path d="${d}" fill="none" stroke="#fff" stroke-opacity=".35" stroke-width="1.5" transform="translate(56 52) scale(.955) translate(-56 -52)"/>${clean ? `<path d="${gem(52, 50, 10)}" fill="${shade(c, -0.5)}"/>` : ''}</svg>`;
}

function shade(hex, k) {
  const n = parseInt(hex.slice(1), 16);
  const c = [n >> 16, (n >> 8) & 255, n & 255].map((v) => Math.round(k < 0 ? v * (1 + k) : v + (255 - v) * k));
  return `#${c.map((v) => v.toString(16).padStart(2, '0')).join('')}`;
}
const gem = (x, y, r) => `M${f1(x)} ${f1(y - r)}L${f1(x + r * 0.72)} ${f1(y)}L${f1(x)} ${f1(y + r)}L${f1(x - r * 0.72)} ${f1(y)}Z`;

/** Every piece of a road. got(k) → 'g' (solved clean), 'b' (solved with help) or '' (still empty). */
function piecesSvg(road, W, got, shift, { next = -1, from = 0, to = road.n - 1 } = {}) {
  let sides = '', tops = '', slots = '';
  for (let k = from; k <= to; k++) {
    const q = got(k);
    const d = piecePath(road, k);
    const p = road.pos(k + 0.5);
    if (!q) { slots += `<path class="slot${k === next ? ' next' : ''}" data-k="${k}" d="${d}" fill="${k === next ? BRASS[0] : '#fff'}" fill-opacity="${k === next ? 0.32 : 0.045}" stroke="${k === next ? BRASS[0] : '#fff'}" stroke-opacity="${k === next ? 1 : 0.24}" stroke-width="${k === next ? 1.8 : 1}" stroke-linejoin="round"/>`; continue; }
    const c = (q === 'g' ? BRASS : STEEL)[(k + shift) % 2];
    sides += `<path data-side="${k}" d="${d}" transform="translate(0 ${f1(p.w * 0.09)})" fill="${shade(c, -0.6)}"/>`;
    // the lit edge: a thin highlight along the upper side of the piece
    const up = road.map(k + 0.5, -0.4)[1] < road.map(k + 0.5, 0.4)[1] ? -0.4 : 0.4;
    const lit = [0.12, 0.25, 0.38].map((u) => road.map(k + u, up)), lit2 = [0.64, 0.76, 0.88].map((u) => road.map(k + u, up));
    const ln = (a) => `M${a.map((v) => v.map(f1).join(' ')).join('L')}`;
    tops += `<g data-top="${k}"><path d="${d}" fill="${c}" stroke="${shade(c, -0.55)}" stroke-width="1.1" stroke-linejoin="round"/><path d="${ln(lit)}${ln(lit2)}" stroke="#fff" stroke-opacity=".5" stroke-width="${f1(p.w * 0.03)}" stroke-linecap="round" fill="none"/>${q === 'g' ? `<path d="${gem(p.x, p.y, p.w * 0.15)}" fill="${shade(c, -0.5)}"/>` : ''}</g>`;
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
const boulder = (a, b) => `${shadow(15)}<path d="M-16 0 L-13 -11 L-4 -19 L8 -15 L16 0Z" fill="${b}"/><path d="M-16 0 L-13 -11 L-4 -19 L0 -8 L-3 0Z" fill="${a}"/>`;
const slab = (a, b, ht) => `${shadow(9)}<path d="M-8 0 L-7 -${ht - 5} L1 -${ht} L8 -${ht - 7} L9 0Z" fill="${b}"/><path d="M-8 0 L-7 -${ht - 5} L1 -${ht} L2 0Z" fill="${a}"/>`;
const grass = (a) => `<path d="M-7 0 Q-8 -7 -11 -11 Q-4 -8 -3 0ZM-3 0 Q-3 -10 -1 -16 Q2 -9 2 0ZM2 0 Q4 -8 9 -11 Q7 -5 7 0Z" fill="${a}"/>`;
const bareTree = (a) => `${shadow(12)}<path d="M-3 0 Q-1 -20 -2 -36 L-14 -52 M-2 -34 L4 -60 M0 -26 L15 -44 M8 -36 L10 -52 M-9 -46 L-7 -58 M2 -48 L-4 -62" fill="none" stroke="${a}" stroke-width="3" stroke-linecap="round"/><path d="M-5 0 Q-2 -12 -3 -26 H2 Q1 -12 5 0Z" fill="${a}"/>`;
const PROPS = {
  highlands: [[pine('#2f4f49', '#1d3634'), 20, 86, 13], [slab('#8c9691', '#5b6866', 34), 11, 36, 4], [boulder('#7d8a86', '#56645f'), 17, 21, 5], [grass('#577a6c'), 11, 17, 12]],
  coast: [[boulder('#77848b', '#424e57'), 17, 21, 10], [slab('#66747c', '#37434c', 46), 11, 48, 5], [grass('#7f8b7c'), 11, 17, 12], [bareTree('#1f2830'), 17, 64, 4], [`${shadow(17)}<path d="M-20 -3 Q0 8 22 -5 L18 3 Q0 11 -16 4Z" fill="#141b22"/><path d="M-12 -2 L-15 -15 M-4 1 L-6 -17 M5 1 L5 -16 M13 -1 L17 -13" stroke="#141b22" stroke-width="2.4" stroke-linecap="round"/>`, 23, 20, 1]],
  ember: [[pine('#a35a38', '#6b3527'), 20, 86, 9], [pine('#c07a43', '#844428'), 20, 86, 5], [bareTree('#1d1010'), 17, 64, 5], [boulder('#7b5a4e', '#4c3430'), 17, 21, 5], [grass('#8e5636'), 11, 17, 10]],
  frost: [[pine('#3d5a6c', '#263f52', true), 20, 86, 14], [boulder('#dbe6ec', '#6f8899'), 17, 21, 7], [slab('#c9dbe5', '#7f9db1', 40), 11, 42, 5], [bareTree('#2b3f50'), 17, 64, 3]],
  canyon: [[`${shadow(9)}<path d="M-4 0 V-48 Q-4 -53 0 -53 Q4 -53 4 -48 V0Z" fill="#33433a"/><path d="M-4 0 V-48 Q-4 -53 0 -53 V0Z" fill="#53695a"/><path d="M-4 -18 H-10 Q-13 -18 -13 -22 V-33 M4 -25 H9 Q12 -25 12 -29 V-40" fill="none" stroke="#43564a" stroke-width="5" stroke-linecap="round"/>`, 17, 56, 7],
    [`${shadow(26)}<path d="M-26 0 L-21 -34 L-17 -36 L-15 -52 H10 L13 -38 L19 -35 L27 0Z" fill="#6f382e"/><path d="M-26 0 L-21 -34 L-17 -36 L-15 -52 H-3 L-1 -36 L2 0Z" fill="#b06a4e"/>`, 29, 54, 4], [boulder('#b57558', '#6c3a30'), 17, 21, 7], [grass('#a9764f'), 11, 17, 8], [bareTree('#2a1412'), 17, 64, 2]],
  farside: [['<ellipse cx="0" cy="-4" rx="26" ry="8" fill="#2a3242"/><path d="M-26 -4 A26 8 0 0 0 26 -4 A25 5.6 0 0 1 -26 -4Z" fill="#75809a"/>', 28, 13, 8], [boulder('#8993a8', '#3a4457'), 17, 21, 9], [slab('#7f8aa3', '#394359', 44), 11, 46, 4],
    [`${shadow(20)}<path d="M-15 0 L-8 -13 M15 0 L8 -13" stroke="#1c2331" stroke-width="2.6"/><path d="M-13 -11 H13 L9 -26 H-9Z" fill="#5c667b"/><path d="M-13 -11 H-1 V-26 H-9Z" fill="#a4aec2"/><path d="M0 -26 V-42" stroke="#a4aec2" stroke-width="1.8"/><path d="M-9 -45 Q0 -34 9 -45Z" fill="#a4aec2"/><circle cx="4" cy="-19" r="2.4" fill="#f0c878"/>`, 20, 48, 1]],
};

/** Scatter props over the ground, never on top of the road . */
function propsSvg(W, road, box, seed, scaleAt, count = 1) {
  const R = rng(seed);
  const roadPts = [];
  for (let u = 0; u <= road.n; u += 0.25) roadPts.push(road.pos(u));
  const put = [];
  const list = PROPS[W.id].flatMap(([m, r, ht, n]) => Array.from({ length: Math.ceil(n * count) }, () => [m, r, ht])).sort((a, b) => b[1] - a[1]);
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
  return put.sort((a, b) => a.y - b.y).map((q) => `<g transform="translate(${f1(q.x)} ${f1(q.y)}) scale(${f1(q.s * 100) / 100})">${q.m}</g>`).join('');
}

const band = (x, y, w, o, cls = 'drift') => `<g class="${cls}"><path d="M${x} ${y} q${w * 0.2} -5 ${w * 0.42} -3 q${w * 0.3} -6 ${w * 0.58} 3 q-${w * 0.5} 5 -${w} 0Z" fill="#fff" opacity="${o}"/></g>`;
const LIGHT = { highlands: [318, 128, 15, '#f3e3b8'], coast: [92, 150, 17, '#efdcbc'], ember: [312, 140, 24, '#f6cf8f'], frost: [306, 88, 13, '#eef4f6'], canyon: [84, 142, 26, '#fbdba4'], farside: [306, 100, 30, '#a9b9cf'] };

function skySvg(W, id) {
  const [x, y, r, c] = LIGHT[W.id];
  let extra = '';
  if (W.id === 'farside') {
    const R = rng(77);
    for (let i = 0; i < 80; i++) extra += `<circle class="${i % 6 ? '' : 'tw'}" cx="${f1(R() * 400)}" cy="${f1(R() * 200)}" r="${f1(0.4 + R() * 0.9)}" fill="#fff" opacity="${f1(0.3 + R() * 0.6)}"/>`;
    extra += `<circle cx="${x}" cy="${y}" r="${r}" fill="#3f6a92"/><path d="M${x - 24} ${y - 12} q14 -10 26 -4 q-2 10 -12 11 q-8 6 -14 -7ZM${x - 6} ${y + 8} q12 -5 22 1 q-4 12 -14 15 q-10 -4 -8 -16Z" fill="#8fae9d"/><path d="M${x + 6} ${y - r} A${r} ${r} 0 0 1 ${x + 6} ${y + r} A${r * 1.25} ${r * 1.25} 0 0 0 ${x + 6} ${y - r}Z" fill="#060a14" opacity=".75"/>`;
  } else extra = `<circle cx="${x}" cy="${y}" r="${r * 4.5}" fill="url(#${id}-glow)"/><circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>${band(20, 112, 130, 0.13)}${band(210, 90, 170, 0.1, 'drift slow')}${band(120, 146, 200, 0.12, 'drift slow')}`;
  return `<defs><linearGradient id="${id}-sky" x1="0" y1="0" x2="0" y2="1"><stop offset=".12" stop-color="${W.sky[0]}"/><stop offset=".55" stop-color="${W.sky[1]}"/><stop offset=".82" stop-color="${W.sky[2]}"/></linearGradient><radialGradient id="${id}-glow"><stop offset="0" stop-color="${c}" stop-opacity=".55"/><stop offset="1" stop-color="${c}" stop-opacity="0"/></radialGradient><linearGradient id="${id}-dusk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".34"/></linearGradient></defs><rect width="400" height="260" fill="url(#${id}-sky)"/>${extra}`;
}

function farSvg(W) {
  const [a, b] = W.far;
  if (W.id === 'coast') return `<rect y="172" width="400" height="60" fill="${a}"/><path d="M58 182 h70 M50 190 h90 M66 198 h54 M240 186 h44 M300 196 h60" stroke="#efdcbc" stroke-opacity=".4" stroke-width="1.6" stroke-linecap="round"/><path d="M262 206 L286 156 L300 150 L318 160 L344 152 L372 134 L410 128 V240 H250Z" fill="${b}"/><path d="M344 152 L345 122 H353 L354 150Z" fill="#d8d3c6"/><path d="M349.5 122 H353 L354 150 H350Z" fill="#8b8f90"/><path d="M344 122 H354 V115 L349 110 L344 115Z" fill="#1c2832"/><path class="tw" d="M345 117 L240 104 V126Z" fill="#ffe9b8" opacity=".25"/>`;
  if (W.id === 'canyon') return `<path d="M-10 230 V166 L16 160 L20 142 H82 L88 164 L118 172 L150 176 L156 136 L166 130 H206 L214 140 L222 180 L278 184 L288 150 L296 144 H352 L362 156 L410 150 V240 H-10Z" fill="${a}" opacity=".75"/><path d="M-10 230 V196 L40 188 L70 196 L230 200 L250 176 L262 172 H318 L330 196 L410 188 V240 H-10Z" fill="${b}"/>`;
  const jag = { highlands: ['M-10 230 L22 168 L50 184 L96 132 L128 166 L150 152 L190 186 L232 150 L262 172 L300 158 L352 178 L410 148 V240 H-10Z', 0], ember: ['M-10 230 L40 170 L84 188 L140 150 L196 182 L260 160 L330 180 L410 158 V240 H-10Z', 0], frost: ['M-10 230 L58 104 L84 144 L104 128 L160 184 L214 112 L238 140 L256 130 L318 188 L372 140 L410 166 V240 H-10Z', '<path d="M58 104 L84 144 L104 128 L160 184 L120 176 L96 150 L82 166 L64 142ZM214 112 L238 140 L256 130 L318 188 L276 176 L254 150 L236 164 L220 142ZM372 140 L410 166 V180 L384 164Z" fill="#6c8aa3" opacity=".7"/>'], farside: ['M-10 230 L36 178 L74 190 L120 160 L176 192 L240 172 L300 188 L356 164 L410 180 V240 H-10Z', 0] }[W.id];
  const wood = W.id === 'ember' || W.id === 'highlands' ? Array.from({ length: 34 }, (_, i) => { const t = 22 + (i * 37) % 17; return `M${i * 12.5 - 8} 214 l6 -${t} l6 ${t}Z`; }).join('') : '';
  return `<path d="${jag[0]}" fill="${a}" opacity="${W.id === 'frost' ? 1 : 0.8}"/>${jag[1] || ''}${wood ? `<path d="${wood}" fill="${b}" opacity=".85"/>` : ''}<path d="M-10 226 Q70 186 170 206 T410 196 V240 H-10Z" fill="${b}"/>`;
}

/** The fortress at the end of the road. Its windows light up once the road is finished. */
function castleSvg(W, done) {
  const [a, b] = W.stone;
  const lit = done ? '#ffcf7a' : '#0b0f13';
  const win = (x, y, w = 3, t = 8) => `<path d="M${x - w / 2} ${y} v-${t - 2} q${w / 2} -3 ${w} 0 v${t - 2}Z" fill="${lit}"/>`;
  const tower = (x, w, ht, roof) => `<path d="M${x - w / 2} 0 V-${ht} H${x + w / 2} V0Z" fill="${b}"/><path d="M${x - w / 2} 0 V-${ht} H${x - w * 0.08} V0Z" fill="${a}"/><path d="M${x - w / 2 - 3} -${ht} L${x} -${ht + roof} L${x + w / 2 + 3} -${ht}Z" fill="${b}"/><path d="M${x - w / 2 - 3} -${ht} L${x} -${ht + roof} L${x - 1} -${ht}Z" fill="${a}"/>`;
  return `<g><ellipse cx="6" cy="0" rx="62" ry="8" fill="#000" opacity=".25"/>${done ? '<circle cx="0" cy="-44" r="78" fill="#ffcf7a" opacity=".14"/><circle cx="0" cy="-44" r="50" fill="#ffcf7a" opacity=".12"/>' : ''}${tower(-13, 15, 78, 30)}${tower(17, 12, 62, 24)}<path d="M-44 0 V-40 h6 v4 h6 v-4 h6 v4 h6 v-4 h6 v4 h7 v-4 h6 v4 h6 v-4 h6 v4 h6 v-4 h6 v4 h6 v-4 h6 V0Z" fill="${b}"/><path d="M-44 0 V-40 h6 v4 h6 v-4 h6 v4 h6 v-4 h6 v4 h7 v-4 h4 V0Z" fill="${a}"/>${tower(-46, 17, 54, 22)}${tower(44, 17, 48, 20)}<path d="M-9 0 V-16 Q0 -28 9 -16 V0Z" fill="${lit}"/>${win(-46, -32)}${win(44, -28)}${win(-13, -58)}${win(17, -46)}${win(-24, -18)}${win(25, -18)}<path d="M-13 -108 V-122" stroke="${b}" stroke-width="1.6"/><path class="wave" d="M-13 -122 L4 -118 L-13 -113Z" fill="${done ? BRASS[0] : b}"/></g>`;
}

const MAP_W = 400, MAP_TOP = 44, MAP_H = 620; // the picture is cropped to y = 44 … 664
const MAP_PTS = [[20, 632], [105, 628], [215, 640], [318, 610], [338, 540], [262, 498], [150, 492], [66, 452], [74, 384], [160, 360], [262, 352], [322, 312], [290, 264], [222, 254], [170, 240]];
const mapRoad = makeRoad(MAP_PTS, (x, y) => 30 + Math.max(0, (y - 210) / 430) * 28, PER_WORLD);
export const MAP_SIZE = { w: MAP_W, h: MAP_H };

/** Where your marker stands after n pieces of this world (0 = at the start), as percentages of the map, and his size. */
export function standAt(n) {
  const p = mapRoad.pos(n <= 0 ? 0.5 : n - 0.5);
  return { left: (p.x / MAP_W) * 100, top: ((p.y - MAP_TOP) / MAP_H) * 100, w: (p.w * 1.02 / MAP_W) * 100 };
}

/** The whole picture of one world. quality: string of 'g'/'b' per piece placed. */
export function worldSvg(index, quality, { locked = false } = {}) {
  const W = worldAt(index);
  const id = `sky${++uid}`;
  const n = quality.length;
  const g = W.ground;
  const bands = [[196, 0], [300, 1], [418, 2], [548, 3]].map(([y, i]) => `<path d="M0 ${y + 10} Q100 ${y - 14 + (i % 2) * 22} 200 ${y + 4} T400 ${y + (i % 2 ? -8 : 8)} V680 H0Z" fill="${g[i]}"/>`).join('');
  const water = W.id === 'highlands' || W.id === 'frost' ? `<g transform="translate(214 430)"><path d="M-56 2 Q-40 -12 -8 -11 Q38 -14 56 -2 Q50 10 14 12 Q-42 15 -56 2Z" fill="${W.sky[1]}" opacity=".85"/><path d="M-30 -2 h26 M4 5 h28 M-14 8 h14" stroke="#fff" stroke-opacity=".35" stroke-width="1.4" stroke-linecap="round"/></g>` : '';
  const scale = (y) => 0.5 + Math.max(0, (y - 205) / 440) * 0.55;
  const keep = [[74, 100, 222, 250]];
  if (water) keep.push([154, 404, 274, 500]);
  return `<svg class="world" viewBox="0 ${MAP_TOP} ${MAP_W} ${MAP_H}" aria-hidden="true">${skySvg(W, id)}${farSvg(W)}${bands}${water}
  <rect y="190" width="400" height="490" fill="url(#${id}-dusk)"/>
  ${bedSvg(mapRoad, W, -1, PER_WORLD + 0.2)}
  <g transform="translate(146 224) scale(.95)">${castleSvg(W, n >= PER_WORLD)}</g>
  <g class="props">${propsSvg(W, mapRoad, { x0: 8, x1: 392, y0: 222, y1: 674, keep }, 11 + (index % WORLDS.length) * 97, scale)}</g>
  <g class="pieces-layer">${piecesSvg(mapRoad, W, (k) => quality[k] || '', 0, { next: locked ? -1 : n })}</g></svg>`;
}

/** Your marker on the map: a turned ivory knight. */
export const MARKER = '<svg class="marker" viewBox="0 0 60 80" aria-hidden="true"><ellipse cx="34" cy="73" rx="25" ry="5" fill="#000" opacity=".35"/><path d="M8 70 Q8 63 14 62 H46 Q52 63 52 70 Q30 78 8 70Z" fill="#b3a78f"/><path d="M8 70 Q8 63 14 62 H28 V73.5 Q17 73 8 70Z" fill="#efe8d9"/><path d="M14 62 Q14 57 19 56 H41 Q46 57 46 62 Q30 67 14 62Z" fill="#c9bda6"/><path d="M18 57 Q17 44 27 34 L18 37 Q12 40 8 35 Q6 31 10 26 L20 13 L22 4 L29 11 Q46 16 46 38 Q46 50 42 57 Q30 61 18 57Z" fill="#efe8d9"/><path d="M29 11 Q46 16 46 38 Q46 50 42 57 Q36 59.5 30 59.5 Q40 44 38 30 Q36 18 29 11Z" fill="#b3a78f"/><path d="M24 20 L20 22" stroke="#4a4233" stroke-width="2.4" stroke-linecap="round"/><path d="M12 33 L15 32" stroke="#4a4233" stroke-width="1.6" stroke-linecap="round"/></svg>';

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
  const castle = end <= STRIP_N ? `<g transform="translate(${f1(stripRoad.pos(Math.min(end + 0.75, STRIP_N + 0.5)).x)} 62) scale(.56)">${castleSvg(W, n >= PER_WORLD)}</g>` : '';
  return `<svg class="strip-svg" viewBox="0 0 400 92" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><defs><linearGradient id="${gid}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${W.sky[0]}"/><stop offset=".7" stop-color="${W.sky[1]}"/><stop offset="1" stop-color="${W.sky[2]}"/></linearGradient></defs><rect width="400" height="42" fill="url(#${gid})"/>
  <path d="M0 34 L46 18 L82 27 L130 12 L176 28 L236 16 L282 27 L338 11 L400 26 V60 H0Z" fill="${W.far[0]}"/><path d="M0 34 Q100 24 200 32 T400 30 V92 H0Z" fill="${g[0]}"/><path d="M0 74 Q100 66 200 76 T400 70 V92 H0Z" fill="${g[2]}"/>
  <g>${propsSvg(W, stripRoad, { x0: 6, x1: 394, y0: 32, y1: 41 }, 5 + first * 13 + index, scale, 0.5)}</g>
  ${bedSvg(stripRoad, W, 0, end <= STRIP_N ? end + 0.3 : STRIP_N + 1)}${castle}
  ${piecesSvg(stripRoad, W, got, first, { next: n - first, from: Math.max(0, -first), to: Math.min(STRIP_N, end - 1) })}</svg>`;
}
export function stripFirst(n) { return Math.max(0, Math.min(PER_WORLD - STRIP_N + 1, n - 3)); }
export function stripSlot(n, first = stripFirst(n)) { const p = stripRoad.pos(n - first + 0.5); return { x: p.x / 400, y: p.y / 92 }; }

// ---------- progress (kept with the puzzle stats on this phone) ----------
/** stats.road = { q: 'ggbg…' one letter per piece ever earned, seen: how many the map has shown you }. */
export function roadOf(stats) {
  if (!stats.road || typeof stats.road.q !== 'string') {
    // puzzles solved before the road existed count: you keep what you earned
    const before = Object.values(stats.done || {}).filter((x) => x === 1).length + Object.values(stats.spots || {}).filter((x) => x === 1).length;
    stats.road = { q: 'g'.repeat(before), seen: before };
  }
  return stats.road;
}
export function addPiece(stats, clean) {
  const r = roadOf(stats);
  const n = r.q.length;
  r.q += clean ? 'g' : 'b';
  const world = Math.floor(n / PER_WORLD);
  return { world, slot: n % PER_WORLD, worldDone: (n + 1) % PER_WORLD === 0 };
}
export function progressOf(stats) {
  const n = roadOf(stats).q.length;
  const world = Math.floor(n / PER_WORLD);
  return { total: n, world, inWorld: n % PER_WORLD, quality: roadOf(stats).q.slice(world * PER_WORLD), left: PER_WORLD - (n % PER_WORLD) };
}
export const worldQuality = (stats, w) => roadOf(stats).q.slice(w * PER_WORLD, (w + 1) * PER_WORLD);

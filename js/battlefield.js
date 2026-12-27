// The battlefield: two armies that march, charge, fall back and break, drawn on one canvas. Every figure is a painted
// body on legs that really step. Rules are in war.js. No blood: whoever falls goes down in the dust.
import { h } from './util.js';
import { still } from './fx.js';
import { sfx } from './sfx.js';
import { vistaSvg } from './road.js';

const TAU = Math.PI * 2, rnd = (a, b) => a + Math.random() * (b - a), clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v)), mix = (a, b, k) => a + (b - a) * k;
const f = (d, c, o) => `<path d="${d}" fill="${c}"${o ? ` opacity="${o}"` : ''}/>`, l = (d, c, w) => `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`, dot = (x, y, r, c) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>`;
const crown = (x, y, s, c = '#e6bf6c') => `<path transform="translate(${x} ${y}) scale(${s})" d="M-9 6L-11 -6L-5 -1L0 -9L5 -1L11 -6L9 6Z" fill="${c}"/>`;

// ---------- the armies ----------
// body: drawn facing right, feet at y = 0. legs: [hip x, hip y, how long, how thick, colour] for each leg; gait: how they move.
const ASHLAR = {
  foot: { gait: 'march', body: l('M17 -118V-8', '#6b4a2f', 3) + f('M17 -134L12 -117H22Z', '#dfe6ea') + f('M-13 -40Q-15 -74 -9 -82H10Q16 -72 13 -40Z', '#9b2f33') + f('M3 -82H10Q16 -72 13 -40H4Q8 -62 3 -82Z', '#6e1f26') + l('M-12 -54H13', '#d9ae4e', 3) + f('M-8 -92H9V-82H-8Z', '#8d99a5') + dot(1, -94, 9.5, '#d9a98a') + f('M-11 -96Q-10 -112 1 -112Q12 -112 13 -96L17 -94H-15Z', '#c6d0d8') + f('M4 -112Q12 -112 13 -96L17 -94H6Q8 -104 4 -112Z', '#8794a2') + l('M-6 -74L-2 -56L15 -60', '#7d2429', 6.5) + f('M-20 -80Q-6 -86 8 -80V-58Q6 -44 -6 -38Q-18 -44 -20 -58Z', '#e6bf6c') + f('M-17 -77Q-6 -82 5 -77V-58Q3 -47 -6 -42Q-15 -47 -17 -58Z', '#b8443c') + crown(-6, -62, 0.72), legs: [[-5, -42, 42, 7, '#3a3f49'], [6, -42, 42, 7, '#4b515d']] },
  lead: { gait: 'gallop', big: 1.12, body: f('M-20 -78Q-52 -70 -56 -34Q-40 -48 -16 -52Z', '#8e2a2e') + f('M-40 -34Q-48 -50 -38 -60Q-10 -66 18 -60L34 -84L38 -94L43 -84L58 -72L55 -65L42 -68L34 -48Q32 -38 26 -34Q-10 -26 -40 -34Z', '#efe9dc') + f('M-40 -34Q-10 -26 26 -34Q32 -38 34 -48Q10 -40 -44 -44Z', '#c3baa8') + f('M36 -88Q20 -84 12 -61L22 -58Q26 -74 38 -80Z', '#a89c86') + l('M54 -66L30 -56L6 -60', '#6b4a2f', 2.4) + f('M-14 -60H16L12 -52H-10Z', '#b8443c') + l('M2 -62L8 -40', '#3a3f49', 7) + f('M-12 -62Q-14 -88 -6 -96H8Q14 -86 10 -62Z', '#2f4a6b') + f('M2 -96H8Q14 -86 10 -62H3Z', '#213650') + dot(2, -106, 9, '#d9a98a') + f('M-6 -104Q2 -92 11 -104Q10 -92 2 -91Q-5 -92 -6 -104Z', '#5d3f2a') + crown(2, -117, 1) + l('M8 -84L26 -98', '#2f4a6b', 6.5) + f('M25 -96L30 -140L34 -146L36 -140L31 -95Z', '#e6edf2') + l('M22 -98L36 -94', '#e6bf6c', 3.4), legs: [[-32, -40, 40, 8, '#cfc6b4'], [-26, -40, 40, 8, '#efe9dc'], [20, -40, 40, 7.5, '#cfc6b4'], [26, -40, 40, 7.5, '#efe9dc']] },
  flag: (s) => l('M0 0V-150', '#6b4a2f', 3.4) + f(`M0 -150Q${16 + s * 4} ${-156 - s * 3} 32 -149T62 ${-148 + s * 3}V${-114 + s * 3}Q46 ${-118 + s * 4} 32 -114T0 -114Z`, '#b8443c') + crown(28, -131, 1.25),
  dust: '#cbb78e', shout: 'sfx',
};
const ARMIES = {
  delta: { // archers on stilts, in masks with a long filter
    foot: { gait: 'wade', shoots: '#d8cdb4', body: f('M-12 -74L-9 -118Q0 -126 10 -118L13 -74L4 -70L1 -90L-3 -70Z', '#2f5a48') + f('M2 -122Q8 -122 10 -118L13 -74L4 -70L2 -92Z', '#1d3f34') + l('M-9 -96L11 -92', '#c9a9cf', 3) + f('M-13 -122Q-17 -146 0 -148Q14 -147 13 -128Q2 -116 -13 -122Z', '#3f7752') + f('M2 -140L30 -127L3 -124Z', '#e2d8bd') + f('M2 -132L30 -127L3 -124Z', '#b3a684') + dot(5, -135, 3.2, '#8fd0ba') + l('M4 -108L32 -108', '#2f5a48', 5) + l('M28 -146Q54 -108 28 -70', '#7a5233', 3.4) + l('M28 -146L20 -108L28 -70', '#efe6d0', 1) + l('M-10 -126L-20 -100', '#7a5233', 5) + l('M-14 -130L-18 -124M-10 -132L-15 -126', '#f4ecf2', 2), legs: [[-5, -74, 74, 4, '#5b4030'], [6, -74, 74, 4, '#7a5a40']] },
    flag: (s) => l('M0 0V-150', '#5b4030', 3) + f(`M0 -150H40L${34 + s * 3} -132L40 -112H0Z`, '#1f4337') + [0, 72, 144, 216, 288].map((a) => `<path transform="translate(18 -131) rotate(${a})" d="M0 0Q-6 -6 0 -14Q6 -6 0 0Z" fill="#f4ecf2"/>`).join('') + dot(18, -131, 2.4, '#f2cf6a'), dust: '#9fc7b4' },
  even: { // everybody carries the same
    foot: { gait: 'march', step: true, body: f('M-34 -82H-10V-46H-34Z', '#a85a3c') + f('M-16 -82H-10V-46H-16Z', '#7c3f2b') + l('M-34 -70H-10M-34 -61H-10', '#f3e6cb', 3.6) + f('M-11 -40Q-14 -72 -8 -82H9Q15 -72 12 -40Z', '#d9c29a') + f('M3 -82H9Q15 -72 12 -40H4Z', '#a98d63') + l('M-9 -80L8 -56', '#6e3626', 3) + l('M-11 -52H12', '#6e3626', 3) + dot(1, -93, 9.5, '#c99a78') + f('M-10 -95H15L11 -106H-7Z', '#a85a3c') + f('M4 -106H11L15 -95H5Z', '#7c3f2b') + l('M22 -136V-6', '#5a4030', 3.4) + f('M18 -126L22 -146L26 -126L22 -120Z', '#c6d0d8') + l('M-2 -72L8 -58L22 -66', '#c0a67a', 6), legs: [[-5, -42, 42, 7, '#4a2f22'], [6, -42, 42, 7, '#6e4632']] },
    flag: () => l('M0 0V-150', '#5a4030', 3.4) + f('M0 -150H50V-112H0Z', '#f3e6cb') + f('M6 -142H44V-134H6ZM6 -128H44V-120H6Z', '#a85a3c'), dust: '#d2a27c' },
  steppe: { // no saddles, no reins
    foot: { gait: 'gallop', wide: 1.5, body: f('M-38 -34Q-46 -50 -34 -58Q-10 -62 16 -57L32 -80L36 -90L41 -80L56 -68L53 -61L40 -64L32 -46Q30 -36 24 -32Q-10 -24 -38 -34Z', '#7a4a2e') + f('M-38 -34Q-10 -24 24 -32Q30 -36 32 -46Q8 -36 -42 -42Z', '#54301f') + f('M34 -84Q20 -80 10 -57L20 -54Q24 -70 36 -76Z', '#2a1a14') + f('M-36 -56Q-58 -62 -70 -46Q-54 -50 -38 -44Z', '#2a1a14') + f('M-14 -56Q-22 -78 -10 -92Q4 -96 8 -80L6 -58L12 -40L6 -38L-4 -54Z', '#a34a2c') + f('M0 -94Q6 -92 8 -80L6 -58L12 -40L8 -39L0 -58Z', '#742f1e') + dot(1, -101, 9, '#9a6a4a') + f('M-9 -103Q-8 -114 3 -113Q12 -111 10 -102Q0 -108 -9 -103Z', '#1d1512') + f('M-7 -108Q-22 -106 -30 -90Q-18 -96 -6 -99Z', '#1d1512') + l('M4 -86L18 -92', '#a34a2c', 6) + l('M-6 -78L44 -112', '#6b4a33', 3) + f('M42 -114L56 -122L48 -107Z', '#dfe6ea'), legs: [[-30, -38, 38, 7.5, '#54301f'], [-24, -38, 38, 7.5, '#7a4a2e'], [18, -38, 38, 7, '#54301f'], [24, -38, 38, 7, '#7a4a2e']] },
    flag: (s) => l('M0 0V-150', '#5f412d', 3.4) + f(`M0 -150Q24 ${-156 - s * 4} 50 -147L42 -131L52 -113Q24 ${-120 + s * 4} 0 -112Z`, '#93452a') + '<g transform="translate(20 -131) scale(.62)">' + f('M-9 -20Q0 -26 9 -20L10 -8L5 10Q4 18 0 18Q-4 18 -5 10L-10 -8Z', '#efe6d0') + f('M-8 -11Q-4 -14 -3 -8Q-5 -4 -8 -7ZM8 -11Q4 -14 3 -8Q5 -4 8 -7Z', '#38261c') + '</g>', dust: '#dcb47e' },
  arches: { // the bridge guard: pikes twice as long as the men, and the front ones already lowered
    foot: { gait: 'march', step: true, wide: 1.15, body: l('M-34 -34L78 -96', '#6b5538', 3.2) + f('M76 -98L96 -106L82 -90Z', '#dfe6e6') + f('M-14 -36Q-17 -72 -9 -82H10Q17 -72 14 -36Z', '#4f6d7c') + f('M3 -82H10Q17 -72 14 -36H5Q9 -60 3 -82Z', '#344b58') + f('M-6 -78H6V-40L0 -34L-6 -40Z', '#dfe3e2') + l('M0 -70V-46M0 -64q5 -2 6 -6', '#4f6d7c', 2) + f('M-9 -36H13L14 -22H-13Z', '#2c414c') + dot(1, -92, 9.5, '#d9a98a') + f('M-18 -95Q-2 -118 21 -95Q10 -99 1 -98Q-8 -99 -18 -95Z', '#b4bfc1') + f('M4 -108Q14 -105 21 -95Q12 -98 6 -98Z', '#7f8c90') + l('M-6 -74L6 -58L24 -66', '#344b58', 6.5) + dot(25, -66, 3.6, '#d9a98a'), legs: [[-5, -34, 34, 7.5, '#2a343a'], [6, -34, 34, 7.5, '#3c4a52']] },
    flag: (s) => l('M0 0V-150', '#5a4a38', 3.4) + f(`M0 -150H46V${-108 + s * 2}L23 ${-118 + s * 3}L0 -108Z`, '#dfe3e2') + '<g transform="translate(20 -113) scale(.58)">' + f('M-15 -18Q-12 -30 2 -31Q5 -42 0 -47Q-2 -54 5 -55L21 -51L8 -50Q6 -46 8 -40Q10 -28 6 -20Q-2 -13 -15 -18Z', '#4f6d7c') + l('M1 -16V0', '#8a7a4c', 2) + '</g>', dust: '#c9cdb0' },
  hedge: { // foresters. Each pair of legs carries a piece of the hedge
    foot: { gait: 'march', wide: 1.1, body: f('M-15 -30Q-19 -74 -8 -84H8Q16 -74 13 -34Z', '#4f7236') + f('M2 -84H8Q16 -74 13 -34H5Q10 -60 2 -84Z', '#2f4a2b') + dot(1, -92, 9, '#c79068') + f('M-12 -90Q-13 -108 1 -113Q13 -108 12 -93Q5 -103 -3 -101Q-8 -98 -8 -84Z', '#3a5d2e') + f('M-1 -113Q-12 -122 -20 -116Q-12 -112 -6 -106Z', '#3a5d2e') + l('M-8 -132L-14 -30', '#7a5d44', 3.4) + f('M-8 -130Q-2 -142 6 -138Q8 -128 -4 -126Z', '#a9744a') + f('M4 -16Q-2 -30 4 -42Q-1 -56 8 -66Q8 -80 19 -80Q30 -84 33 -70Q41 -60 35 -48Q42 -34 35 -24Q32 -10 19 -13Q9 -8 4 -16Z', '#5f8a3f') + f('M22 -81Q31 -82 33 -70Q41 -60 35 -48Q42 -34 35 -24Q32 -10 19 -13Q32 -40 22 -81Z', '#34562c') + f('M10 -64q5 -6 10 0q-5 5 -10 0ZM8 -46q5 -6 10 0q-5 5 -10 0ZM12 -28q5 -6 10 0q-5 5 -10 0Z', '#a3c066') + dot(27, -58, 2, '#d9483b') + dot(29, -36, 2, '#d9483b') + dot(23, -22, 2, '#d9483b'), legs: [[-6, -36, 36, 7, '#3b2f25'], [5, -36, 36, 7, '#574536']] },
    flag: (s) => l('M0 0V-150', '#4f3b2c', 3.4) + f(`M0 -150Q24 ${-153 - s * 2} 48 ${-150 + s * 2}V${-112 + s * 2}Q24 ${-115 + s * 2} 0 -112Z`, '#f3efdf') + l('M8 -143H41V-119H14V-135H33V-127H22', '#4f7236', 3.6), dust: '#b9b878' },
};
export const hasArmy = (kind) => !!ARMIES[kind];
/** One figure as a small picture (for panels). */
export const figureSvg = (kind) => { const A = (ARMIES[kind] || ASHLAR).foot; return `<svg viewBox="-80 -158 160 166" aria-hidden="true">${A.legs.map(([x, y, n, w, c]) => l(`M${x} ${y}V${y + n - 2}`, c, w)).join('')}${A.body}</svg>`; };
export const bannerSvg = (kind, down) => `<svg viewBox="-4 -162 58 76" class="${down ? 'down' : ''}" aria-hidden="true">${(ARMIES[kind] || ASHLAR).flag(0)}</svg>`;

const cache = new Map();
/** An SVG drawing as a picture for the canvas. */
function paint(key, markup, x, y, w, t, px) {
  if (!cache.has(key)) cache.set(key, new Promise((ok) => { const im = new Image(); im.onload = () => ok({ im, x, y, w, t }); im.onerror = () => ok(null); im.src = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="${w * px}" height="${t * px}" viewBox="${x} ${y} ${w} ${t}">${markup}</svg>`)}`; }));
  return cache.get(key);
}

/** Where a foot is, for a leg of length n at moment ph (0…1), in the way this army moves. Returns [knee, foot] relative to the hip. */
function step(gait, n, ph, k) {
  const a = ph * TAU;
  if (gait === 'gallop') { const s = Math.sin(a) * 0.72 * k, up = Math.max(0, Math.cos(a)) * 0.42 * k; return [[Math.sin(s) * n * 0.52, Math.cos(s) * n * 0.5], [Math.sin(s * 1.1) * n * 0.95 - up * n * 0.5, Math.cos(s) * n * (1 - up)]]; }
  const s = Math.sin(a) * (gait === 'wade' ? 0.26 : 0.46) * k, up = Math.max(0, Math.cos(a)) * (gait === 'wade' ? 0.12 : 0.24) * k;
  return [[Math.sin(s) * n * 0.5 + up * n * 0.55, Math.cos(s) * n * 0.5 - up * n * 0.1], [Math.sin(s) * n * 0.98 - up * n * 0.1, Math.cos(s) * n * (1 - up)]];
}

/**
 * A field in a box. opts: road (which road's land and light), foe (land kind), tall: the whole screen instead of the strip
 * under the board, rows, cols: how the armies stand. line: -1 (they're on top of you) … 1 (you've broken through).
 */
export class Field {
  constructor(box, { road, foe, tall = false, rows = 3, cols = 4, apart = false }) {
    Object.assign(this, { box, foe, tall, rows, cols, W: 0, H: 0, u: 1, line: 0, at: 0, t: 0, quake: 0, units: [], bits: [], shots: [], order: 'hold', beat: 0, dead: false, last: 0 });
    this.cv = h('canvas', { class: 'war-field', attrs: { 'aria-hidden': 'true' } }); box.append(this.cv); this.g = this.cv.getContext('2d');
    this.back = paint(`v${road}${tall}`, vistaSvg(road, tall), 0, tall ? 44 : 128, 400, tall ? 620 : 150, tall ? 2 : 2.4);
    this.apart = apart ? 1.5 : 0; // how far away the armies still are
    const A = { 1: ASHLAR, '-1': ARMIES[foe] };
    for (const side of [1, -1]) { const S = A[side], wide = S.foot.wide || 1, nc = Math.max(2, Math.round(cols / wide)); for (let r = 0; r < rows; r++) for (let c = 0; c < nc; c++) this.units.push({ side, S, kind: S.foot, row: r, col: c * wide, jx: rnd(-0.1, 0.1), x: null, ph: S.foot.step ? 0 : rnd(0, 1), st: 'stand', t: 0, on: true, pace: rnd(0.92, 1.08), dy: rnd(-3, 3) }); }
    this.units.push({ side: 1, S: ASHLAR, kind: ASHLAR.lead, row: rows - 1.4, col: -0.95, jx: 0, x: null, ph: 0, st: 'stand', t: 0, on: true, pace: 1, dy: 0, lead: true });
    this.pics = Promise.all([['a', ASHLAR.foot], ['l', ASHLAR.lead], [foe, ARMIES[foe].foot]].map(async ([k, F]) => { F.pic = await paint(`u${k}`, F.body, -80, -158, 160, 160, 2); }).concat([['a', ASHLAR], [foe, ARMIES[foe]]].map(async ([k, S]) => { S.flags = await Promise.all([0, 1, 0, -1].map((s) => paint(`f${k}${s}`, S.flag(s), -8, -162, 84, 166, 2))); }))).then(async () => { this.sky = await this.back; this.ready = true; });
    this.go = (now) => this.frame(now); requestAnimationFrame(this.go);
  }

  size() {
    const w = this.box.clientWidth, t = this.box.clientHeight, d = Math.min(2, window.devicePixelRatio || 1); if (!w || !t) return false;
    if (this.cv.width !== Math.round(w * d) || this.cv.height !== Math.round(t * d)) { this.cv.width = Math.round(w * d); this.cv.height = Math.round(t * d); }
    this.W = w; this.H = t; this.d = d; this.E = this.tall ? Math.min(w, t * 1.9) : w; // E: how much of a wide screen they use
    this.k = this.tall ? clamp(Math.min(w / 400, t / 440), 0.5, 1.5) * 0.72 : t / 250; // size of a figure
    return true;
  }

  /** Where the feet of row r are, and how big things are there. */
  ground(r) { const q = this.rows > 1 ? r / (this.rows - 1) : 1; return this.tall ? { y: mix(this.H * 0.45, this.H * 0.8, q), s: this.k * mix(0.66, 1.1, q) } : { y: mix(this.H * 0.66, this.H * 0.95, q), s: this.k * mix(0.78, 1.08, q) }; }

  /** Where a unit belongs right now. */
  home(q) {
    const { s } = this.ground(q.row), gap = (this.tall ? 46 : 84) * s, dx = (this.tall ? 40 : 46) * s;
    let x = this.W / 2 + this.at * this.E * 0.2 - q.side * (gap + (q.col + q.jx + (q.row % 2) * 0.35) * dx + this.apart * this.E * 0.5);
    if (this.order === 'broken' && q.side === this.loser) x -= q.side * this.W * 1.3;
    if (this.order === 'broken' && q.side !== this.loser) x += q.side * this.W * 0.16;
    if (q.lunge > 0) x += q.side * 34 * s * Math.sin(Math.min(1, q.lunge) * Math.PI);
    return x;
  }

  puff(x, y, n, s, c) { for (let i = 0; i < n; i++) this.bits.push({ x: x + rnd(-10, 10) * s, y: y - rnd(0, 6) * s, vx: rnd(-26, 26) * s, vy: rnd(-24, -4) * s, r: rnd(5, 13) * s, t: 0, life: rnd(0.5, 1.2), c, a: 0.34 }); }
  spark(x, y, s) { for (let i = 0; i < 9; i++) { const a = rnd(0, TAU), v = rnd(60, 210) * s; this.bits.push({ x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v - 40 * s, r: rnd(1, 2.2) * s, t: 0, life: rnd(0.15, 0.4), c: Math.random() < 0.5 ? '#ffd98c' : '#fff6e0', a: 1, fall: 380 * s }); } }
  shake(k) { this.quake = Math.max(this.quake, k); }

  /** Some of one side go down. */
  fall(side, n) { const live = this.units.filter((q) => q.side === side && q.on && !q.lead && q.st !== 'fall').sort((a, b) => a.col - b.col + rnd(-0.7, 0.7)); live.slice(0, Math.min(n, live.length - 2)).forEach((q, i) => setTimeout(() => { q.st = 'fall'; q.t = 0; if (!this.dead && this.W) { const { y, s } = this.ground(q.row); this.puff(q.x, y, 7, s * 1.2, q.S.dust); } }, i * 90 + rnd(0, 60))); }

  /** One clash: side 1 (you) or -1 (them) drives the other back. */
  clash(side, line, n = 2) {
    this.line = line; const live = this.units.filter((q) => q.side === side && q.on);
    for (const q of live) q.lunge = 1 + rnd(0, 0.25) + q.col * 0.06;
    if (!still()) {
      const S = live.find((q) => !q.lead)?.kind; if (S && S.shoots) live.filter((q) => !q.lead).forEach((q, i) => { if (i % 2) return; const { y, s } = this.ground(q.row); this.shots.push({ x: q.x, y: y - 108 * s, to: this.W / 2 - side * -rnd(30, 150) * this.k, ty: y - 40 * s, side, t: -i * 0.03, d: 0.42, c: S.shoots, s }); });
      setTimeout(() => { if (this.dead) return; this.shake(this.tall ? 9 : 5); for (let i = 0; i < 3; i++) { const { y, s } = this.ground(rnd(0, this.rows - 1)); this.spark(this.W / 2 + this.at * this.E * 0.2 + rnd(-24, 24) * s, y - rnd(50, 90) * s, s); this.puff(this.W / 2 + this.at * this.E * 0.2, y, 4, s, ARMIES[this.foe].dust); } this.fall(-side, n); }, S && S.shoots ? 360 : 230);
    } else this.fall(-side, n);
    sfx('drum', 0.9); setTimeout(() => { sfx(Math.random() < 0.5 ? 'hit1' : 'hit2', 0.8); sfx('knock2', 0.6); }, 240);
  }
  /** It's over: one side runs. */
  rout(loser) { this.loser = loser; this.order = 'broken'; this.line = -loser; for (const q of this.units) if (q.side !== loser) q.lunge = 1.2; sfx('boom', 0.9); [0, 0.28, 0.5].forEach((t, i) => setTimeout(() => { if (!this.dead) { sfx('drum', 1); this.shake(8 - i * 2); } }, t * 1000)); }
  /** They come on, in step, to the drums. */
  advance() { this.order = 'march'; }
  meet() { this.apart = 0; this.order = 'hold'; }

  frame(now) {
    if (this.dead) return; if (!this.cv.isConnected && this.was) { this.stop(); return; } this.was = this.cv.isConnected; requestAnimationFrame(this.go);
    if (document.hidden) { this.last = 0; return; } if (this.last && now - this.last < 24) return;
    const dt = this.last ? Math.min(0.06, (now - this.last) / 1000) : 0.016; this.last = now;
    if (!this.ready || !this.size()) return; if (still() && this.drawn && this.line === this.at && this.order !== 'broken') return; this.step(dt); this.draw(); this.drawn = true;
  }
  step(dt) {
    this.t += dt; const calm = still(); this.at = calm ? this.line : this.at + (this.line - this.at) * Math.min(1, dt * 2.6);
    if (this.order === 'march') { this.apart = Math.max(0.16, this.apart - dt * 0.27); const b = Math.floor(this.t / 0.5); if (b !== this.beat && this.apart > 0.17) { this.beat = b; sfx('drum', b % 4 ? 0.55 : 1); this.shake(b % 4 ? 1.6 : 4); } }
    for (const q of this.units) {
      if (!q.on) continue; q.t += dt; if (q.lunge > 0) q.lunge -= dt * 1.7;
      const { y, s } = this.ground(q.row); if (q.x == null || calm) { q.x = this.home(q); if (calm && q.st !== 'fall') { q.vx = 0; q.go = 0; q.y = y + q.dy * s; continue; } }
      if (q.st === 'fall') { if (q.t > 1.5 || calm) q.on = false; continue; }
      const want = this.home(q) - q.x, max = (this.order === 'broken' && q.side === this.loser ? 230 : q.lunge > 0 ? 260 : this.order === 'march' ? 95 : 130) * s * q.pace, v = clamp(want * 5, -max, max); q.x += v * dt; q.vx = v;
      const go = clamp(Math.abs(v) / (40 * s)); q.go = mix(q.go || 0, go, Math.min(1, dt * 8)); const rate = q.kind.gait === 'gallop' ? 2.3 : q.kind.gait === 'wade' ? 1.1 : 1; q.ph = q.kind.step && this.order === 'march' ? (this.t / 1) % 1 : (q.ph + dt * rate * (0.25 + go * (max > 150 * s ? 1.7 : 0.75))) % 1;
      q.y = y + q.dy * s; if (go > 0.6 && Math.random() < dt * 2.2) this.puff(q.x - Math.sign(v) * 12 * s, q.y, 1, s * 0.8, ARMIES[this.foe].dust);
    }
    this.bits = this.bits.filter((b) => { b.t += dt; b.x += b.vx * dt; b.y += b.vy * dt; if (b.fall) b.vy += b.fall * dt; else { b.vx *= 0.96; b.r += dt * 9 * this.k; } return b.t < b.life; });
    this.shots = this.shots.filter((a) => { a.t += dt; return a.t < a.d; }); this.quake *= Math.exp(-5.5 * dt);
  }
  draw() {
    const g = this.g, { W, H, d } = this; g.setTransform(d, 0, 0, d, 0, 0); g.clearRect(0, 0, W, H); const q = this.quake; g.translate(Math.sin(this.t * 71) * q * 0.7, Math.cos(this.t * 83) * q);
    if (this.sky) { const { im, w, t } = this.sky, s = Math.max((W + 24) / w, (H + 24) / t); g.drawImage(im, (W - w * s) / 2, this.tall ? (H - t * s) / 2 : H + 12 - t * s, w * s, t * s); }
    const list = this.units.filter((u) => u.on && u.x > -90 && u.x < W + 90).sort((a, b) => a.y - b.y), wave = Math.floor(this.t * 5) % 4;
    for (const row of [...new Set(list.map((u) => u.row))].sort((a, b) => a - b)) {
      const here = list.filter((u) => u.row === row); const back = here.filter((u) => u.st !== 'fall'); // a banner in the back of the first and last row
      if (row === 0) for (const side of [1, -1]) { const m = back.filter((u) => u.side === side && !u.lead).sort((a, b) => a.col - b.col)[1] || back.find((u) => u.side === side); if (m) { const P = m.S.flags[(wave + (side > 0 ? 0 : 2)) % 4], { s } = this.ground(row); if (P) { g.save(); g.translate(m.x - side * 6 * s, m.y); g.scale(s * 1.15, s * 1.15); g.drawImage(P.im, P.x, P.y, P.w, P.t); g.restore(); } } }
      for (const u of here) this.figure(g, u);
    }
    for (const a of this.shots) { if (a.t < 0) continue; const k = a.t / a.d, x = mix(a.x, a.to, k), y = mix(a.y, a.ty, k) - Math.sin(k * Math.PI) * 26 * a.s, r = Math.atan2(a.ty - a.y - Math.cos(k * Math.PI) * 82 * a.s, a.to - a.x); g.strokeStyle = a.c; g.lineWidth = 2 * a.s; g.beginPath(); g.moveTo(x, y); g.lineTo(x - Math.cos(r) * 26 * a.s, y - Math.sin(r) * 26 * a.s); g.stroke(); }
    for (const b of this.bits) { g.globalAlpha = b.a * (1 - b.t / b.life); g.fillStyle = b.c; g.beginPath(); g.arc(b.x, b.y, b.r, 0, TAU); g.fill(); } g.globalAlpha = 1;
  }
  figure(g, u) {
    const { s: z } = this.ground(u.row), s = z * (u.kind.big || 1), F = u.kind, run = this.order === 'broken' && u.side === this.loser, face = run ? -u.side : u.side, go = u.go || 0;
    g.save(); g.translate(u.x, u.y); let lift = 0;
    if (u.st === 'fall') { const k = clamp(u.t / 0.5); g.globalAlpha = 1 - clamp((u.t - 0.7) / 0.7); g.rotate(-u.side * k * k * 1.45); lift = 0; } else { g.globalAlpha = 1; g.fillStyle = 'rgba(0,0,0,.24)'; g.beginPath(); g.ellipse(0, 0, (F.gait === 'gallop' ? 38 : 17) * s, 4.5 * s, 0, 0, TAU); g.fill(); lift = F.gait === 'gallop' ? Math.abs(Math.sin(u.ph * TAU)) * 7 * go : Math.abs(Math.cos(u.ph * TAU)) * 3 * go + Math.sin(this.t * 1.7 + u.col * 2 + u.row) * 0.7; g.rotate(u.side * (u.lunge > 0 ? 0.12 : 0.03 * go)); }
    g.scale(face * s, s); g.translate(0, -lift); g.lineCap = 'round'; g.lineJoin = 'round';
    F.legs.forEach(([x, y, n, w, c], i) => { const ph = F.gait === 'gallop' ? u.ph + [0, 0.12, 0.45, 0.57][i] : u.ph + i * 0.5, [kn, ft] = step(F.gait, n, ph, go); g.strokeStyle = c; g.lineWidth = w; g.beginPath(); g.moveTo(x, y); g.lineTo(x + kn[0], y + kn[1]); g.lineTo(x + ft[0], y + ft[1] + (u.st === 'fall' ? 0 : lift * 0.6)); g.stroke(); if (F.gait === 'march') { g.lineWidth = w * 0.95; g.beginPath(); g.moveTo(x + ft[0], y + ft[1] - 2); g.lineTo(x + ft[0] + 6, y + ft[1] - 1.5); g.stroke(); } });
    if (F.pic) { if (F.gait === 'gallop' && go > 0.1) { g.translate(0, -36); g.rotate(Math.sin(u.ph * TAU) * 0.05 * go); g.translate(0, 36); } g.drawImage(F.pic.im, F.pic.x, F.pic.y, F.pic.w, F.pic.t); }
    g.restore();
  }
  stop() { if (this.dead) return; this.dead = true; this.cv.remove(); }
}

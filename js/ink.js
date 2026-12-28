// Pen and ink: the pieces the story pages are drawn with. Flat colours, heavy blacks, hatching. Constants only, no user data.
import { heroSvg, portraitSvg } from './hero.js';
import { folkFace, folkSvg } from './folk.js';
import { homeSvg, HOME_STYLE } from './realm.js';

export const K = '#12141a';
const r1 = (n) => Math.round(n * 10) / 10;
export const f = (d, c = K, o) => `<path d="${d}" fill="${c}"${o ? ` opacity="${o}"` : ''}/>`;
export const l = (d, c = K, w = 1.6, o) => `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"${o ? ` opacity="${o}"` : ''}/>`;
export const at = (x, y, s, g, extra = '') => `<g transform="translate(${r1(x)} ${r1(y)}) scale(${s})${extra}">${g}</g>`;
export const box = (x, y, w, h, c, o) => `<rect x="${r1(x)}" y="${r1(y)}" width="${r1(w)}" height="${r1(h)}" fill="${c}"${o ? ` opacity="${o}"` : ''}/>`;
export const dot = (x, y, r, c, o) => `<circle cx="${r1(x)}" cy="${r1(y)}" r="${r1(r)}" fill="${c}"${o ? ` opacity="${o}"` : ''}/>`;
export const rng = (s) => () => { s = (s * 16807) % 2147483647; return s / 2147483647; };
let uid = 0;
/** A sky or a wall: bands of colour from top to bottom, each with a rough lower edge. */
export function bands(w, h, colors, seed = 3) {
  const R = rng(seed), n = colors.length; let o = box(0, 0, w, h, colors[n - 1]);
  for (let i = n - 2; i >= 0; i--) { const y = ((i + 1) / n) * h; let d = `M0 0H${w}V${r1(y)}`; for (let x = w; x > 0; x -= w / 7) d += `Q${r1(x - w / 14)} ${r1(y + (R() - 0.5) * 16)} ${r1(x - w / 7)} ${r1(y + (R() - 0.5) * 8)}`; o += f(`${d}Z`, colors[i]); }
  return o;
}
/** Hatching inside a box: strokes that lean, thin out and don't quite line up. */
export function hatch(x, y, w, h, { lean = 0.5, gap = 6, c = K, o = 0.5, seed = 5, sw = 1.1 } = {}) {
  const R = rng(seed); let d = '';
  for (let i = 0; i * gap < w; i++) { const a = R() * 0.25, b = 1 - R() * 0.35, X = x + i * gap; d += `M${r1(X + (1 - a) * h * lean)} ${r1(y + a * h)}L${r1(X + (1 - b) * h * lean)} ${r1(y + b * h)}`; }
  return l(d, c, sw, o);
}
export const hill = (w, h, y, bump, c, seed = 2) => { const R = rng(seed); let d = `M-4 ${h + 4}V${y}`; const n = 5; for (let i = 0; i < n; i++) d += `Q${r1(((i + 0.5) / n) * w)} ${r1(y - bump * (0.3 + R()))} ${r1(((i + 1) / n) * w + 4)} ${r1(y + (R() - 0.5) * bump * 0.6)}`; return f(`${d}V${h + 4}Z`, c); };
export function pines(w, y, n, c, { min = 12, max = 34, seed = 4, x0 = 0 } = {}) { const R = rng(seed); let d = ''; for (let i = 0; i < n; i++) { const x = x0 + ((i + R()) / n) * w, t = min + R() * (max - min), b = t * 0.24; d += `M${r1(x - b)} ${y}L${r1(x - b * 0.4)} ${r1(y - t * 0.45)}L${r1(x - b * 0.7)} ${r1(y - t * 0.42)}L${r1(x)} ${r1(y - t)}L${r1(x + b * 0.7)} ${r1(y - t * 0.42)}L${r1(x + b * 0.4)} ${r1(y - t * 0.45)}L${r1(x + b)} ${y}Z`; } return f(d, c); }
/** A wall of fog that rolls in from one side. */
export function fogBank(w, h, x, c = '#c9d2d4', seed = 9, dir = 1) {
  const R = rng(seed); let o = '';
  for (let k = 0; k < 3; k++) {
    let d = `M${dir > 0 ? w + 6 : -6} -6H${r1(x + dir * (40 + k * 22))}V${h + 6}H${dir > 0 ? w + 6 : -6}Z`;
    for (let y = -4; y < h + 14;) { const r = 13 + R() * R() * 34, cx = x + dir * (30 + k * 24 + (R() - 0.4) * 34); d += `M${r1(cx - r * 1.35)} ${r1(y + r * 0.6)}a${r1(r * 1.35)} ${r1(r)} 0 1 1 ${r1(r * 2.7)} 0a${r1(r * 1.35)} ${r1(r)} 0 1 1 ${r1(-r * 2.7)} 0Z`; y += r * 0.8; }
    o += f(d, c, 0.34 + k * 0.2);
  }
  return `<g class="ink-fog">${o}</g>`;
}
export const rain = (w, h, n = 46, c = '#dfe8ea', seed = 8, lean = 7) => { const R = rng(seed); let d = ''; for (let i = 0; i < n; i++) { const x = R() * (w + 20), y = R() * h, t = 9 + R() * 13; d += `M${r1(x)} ${r1(y)}l${r1(-lean * t / 16)} ${r1(t)}`; } return `<g class="ink-rain">${l(d, c, 1.1, 0.55)}</g>`; };
export const moon = (x, y, r, c = '#efe7cf') => dot(x, y, r * 2.3, c, 0.12) + dot(x, y, r * 1.6, c, 0.16) + dot(x, y, r, c);
/** Light falling as a wedge, hard-edged. */
export const beam = (d, c = '#f3d594', o = 0.3) => f(d, c, o);

// ---------- people and buildings from the rest of the game, placed in a panel ----------
const place = (svg, x, y, w, h, flip) => { const s = svg.replace('<svg ', `<svg x="${flip ? 0 : r1(x)}" y="${flip ? 0 : r1(y)}" width="${r1(w)}" height="${r1(h)}" `); return flip ? `<g transform="translate(${r1(x + w)} ${r1(y)}) scale(-1 1)">${s}</g>` : s; };
/** Bram standing: x = middle, y = ground, h = height. */
export const bram = (rank, x, y, h, { mood = 'idle', gear = {}, flip } = {}) => place(heroSvg(rank, { mood, gear }).replace(/<ellipse cx="80" cy="468"[^>]*>/, ''), x - (h * 280) / 520 / 2, y - h * 0.955, (h * 280) / 520, h, flip);
export const bust = (rank, mood, x, y, w, { gear = {}, flip } = {}) => place(portraitSvg(mood, rank, gear), x, y, w, (w * 150) / 132, flip);
export const face = (look, x, y, w, flip) => place(folkFace(look), x, y, w, (w * 200) / 168, flip);
export const folk = (look, x, y, h, flip) => place(folkSvg(look).replace(/<ellipse cx="80" cy="468"[^>]*>/, ''), x - (h * 280) / 550 / 2, y - h * 0.96, (h * 280) / 550, h, flip);
export const home = (n, x, y, s) => at(x, y, s, homeSvg(n, HOME_STYLE));
/** Everything in one colour: a silhouette against the light. */
export function shape(g, c = K) { const id = `ink${++uid}`; const v = parseInt(c.slice(1), 16), q = [v >> 16, (v >> 8) & 255, v & 255].map((a) => ((a / 255) ** 2.2).toFixed(4)); return `<filter id="${id}" x="-20%" y="-20%" width="140%" height="140%"><feColorMatrix values="0 0 0 0 ${q[0]} 0 0 0 0 ${q[1]} 0 0 0 0 ${q[2]} 0 0 0 1 0"/></filter><g filter="url(#${id})">${g}</g>`; }

// ---------- things ----------
export const envelope = (seal = '#1b1c22', torn) => f('M-60 -38H60V38H-60Z', '#d9c9a0') + f('M-60 38L0 -4L60 38Z', '#c4b185') + f('M-60 -38L0 12L60 -38Z', '#e6d8b4') + l('M-60 -38L0 12L60 -38M-60 38L-12 4M60 38L12 4M-60 -38H60V38H-60Z', '#5a4a2e', 1.8) + hatch(24, 12, 30, 22, { c: '#5a4a2e', o: 0.5, gap: 5 }) + f('M-52 -30q8 5 4 13q-7 2 -6 -7ZM34 24q9 -3 12 5q-8 5 -12 -5Z', '#a98f5c', 0.55) + (torn ? '' : f('M0 -13Q9 -17 13 -8Q21 -4 16 5Q18 14 8 15Q1 22 -7 15Q-17 16 -16 6Q-22 -2 -14 -8Q-10 -17 0 -13Z', seal) + dot(0, 1, 9.5, '#000', 0.25) + l('M-5 -4a8 8 0 0 1 9 -1', '#fff', 1.5, 0.4) + l('M-4 5L4 5M-3 1h6M0 -4v9', '#6b6d78', 1.6));
/** A chess board lying on a table, seen from one side. men: [file, rank, piece letter] from the near left. */
const MAN = { p: 'M-5 0H5L3 -4L2 -10H-2L-3 -4ZM0 -18a4.500 4.500 0 1 1 -.1 0Z', r: 'M-6 0H6L4 -5V-15H6V-21H3V-18H1.500V-21H-1.500V-18H-3V-21H-6V-15H-4V-5Z', k: 'M-6 0H6L4 -5L5 -18Q0 -23 -5 -18L-4 -5ZM-1.200 -29H1.200V-26H4V-23.600H1.200V-20H-1.200V-23.600H-4V-26H-1.200Z', q: 'M-6 0H6L4 -6L7 -21L3 -16L0 -23L-3 -16L-7 -21L-4 -6Z', b: 'M-6 0H6L3 -5Q7 -13 0 -23Q-7 -13 -3 -5Z', n: 'M-6 0H6Q7 -9 3 -14Q5 -19 0 -22L-1 -19Q-7 -15 -7 -10L-3 -10Q-1 -9 -5 -4Z' };
export function board(w, h, slant, men = [], [lt, dk] = ['#cdb98c', '#6b5236']) {
  const p = (u, v) => { const k = 1 - v * 0.34; return [(u - 0.5) * w * k + v * slant, -v * h]; }; let o = '';
  const q = (u, v, a, b) => `M${[p(u, v), p(a, v), p(a, b), p(u, b)].map((z) => z.map(r1).join(' ')).join('L')}Z`;
  o += f(q(-0.05, -0.06, 1.05, 1.05), '#2d2119') + f(`M${p(-0.05, -0.06).map(r1).join(' ')}L${p(1.05, -0.06).map(r1).join(' ')}l0 7H${r1(p(-0.05, -0.06)[0])}Z`, K) + f(q(0, 0, 1, 1), lt);
  for (let i = 0; i < 8; i++) for (let j = 0; j < 8; j++) if (!((i + j) % 2)) o += f(q(i / 8, j / 8, (i + 1) / 8, (j + 1) / 8), dk);
  for (const [i, j, m, big = 1] of [...men].sort((a, b) => b[1] - a[1])) { const [x, y] = p((i + 0.5) / 8, (j + 0.4) / 8), s = (w / 210) * (1 - (j / 8) * 0.3) * big, light = m === m.toUpperCase(); o += at(x, y, r1(s * 100) / 100, `<ellipse cx="3" cy="0" rx="9" ry="2.600" fill="#000" opacity=".35"/><path d="${MAN[m.toLowerCase()]}" fill="${light ? '#efe5cd' : '#26272d'}" stroke="${light ? '#4b3a26' : '#0b0c10'}" stroke-width="1.300" stroke-linejoin="round"/>`); }
  return o;
}
export const candle = (s = 1, lit = true) => at(0, 0, s, f('M-9 0H9L6 -4H-6Z', '#8a6a35') + f('M-4 -4H4V-26H-4Z', '#e9dfc4') + f('M1 -4H4V-26H1Z', '#b9ab86') + (lit ? `<g class="ink-flame">${f('M0 -27Q-6 -34 0 -46Q6 -34 0 -27Z', '#f6b344')}${f('M0 -28Q-3 -33 0 -39Q3 -33 0 -28Z', '#fff1c4')}</g>` : l('M0 -28Q-5 -36 1 -43Q6 -50 0 -58', '#9aa3a8', 1.6, 0.8)));
export const chair = (c = '#2a2320', hi = '#4b3d33') => f('M-14 0V-28H-17V-70Q0 -80 17 -70V-28H14V0H10V-24H-10V0Z', c) + f('M-13 -34V-66Q0 -74 13 -66V-34Z', hi) + f('M-19 -30H19V-25H-19Z', hi) + l('M-6 -38V-68M0 -37V-70M6 -38V-68', c, 2);
export const table = (w, y, c = ['#5b4330', '#3b2b20']) => box(-w / 2, y, w, 7, c[0]) + box(-w / 2, y + 7, w, 4, K, 0.7) + box(-w / 2 + 8, y + 9, 9, 70, c[1]) + box(w / 2 - 17, y + 9, 9, 70, c[1]);
export const horse = (c = K) => f('M-40 0L-36 -28Q-46 -34 -44 -48L-50 -30L-53 -31Q-52 -56 -36 -56Q-10 -50 12 -57L30 -84L33 -91L37 -84L50 -72L47 -65L37 -68L30 -44Q29 -34 26 -30L32 -14L28 0H23L25 -13L15 -28Q-8 -23 -24 -28L-28 -15L-33 0Z', c);
export const rider = (c = K, king = false) => horse(c) + f('M-4 -54L-10 -84Q-6 -96 4 -96Q14 -94 14 -80L22 -66L20 -62L8 -72L6 -54L12 -36L6 -34L0 -50ZM3 -99a7 7 0 1 1 -.1 0Z' + (king ? 'M-5 -98L-7 -109L-1 -104L3 -111L7 -104L13 -109L11 -98Z' : 'M-9 -100H15V-97H-9ZM-3 -99V-108H9V-99Z'), c);
/** A pawn cut from stone, as tall as you like. */
export const stonePawn = () => f('M-14 0H14L9 -7L6 -20H-6L-9 -7Z', '#8f9794') + f('M2 0H14L9 -7L6 -20H1Q4 -10 2 0Z', '#5b625f') + dot(0, -27, 9.5, '#a9b0ab') + f('M2 -36.300A9.500 9.500 0 0 1 2 -17.700Q7 -27 2 -36.300Z', '#5b625f') + f('M-8.500 -20.500H8.500V-17H-8.500Z', '#b9c0bb') + f('M2 -20.500H8.500V-17H2Z', '#6d7471');
/** Somebody in a crowd. */
export const nobody = (c = K) => f('M-22 0L-18 -62Q0 -78 18 -62L22 0Z', c) + dot(0, -82, 13, c);

// ---------- small things that many lands share: people a thumb high, paper, letters ----------
/** Bram a thumb high, in his crown. */
export const king = (x, y, s, { flip, arm } = {}) => at(x, y, s, f('M-9 0L-10 -26Q-8 -38 0 -38Q9 -38 10 -26L9 0Z', '#4a5f7a') + f('M3 -37Q9 -36 10 -26L9 0H3Q7 -20 3 -37Z', '#38495f') + dot(0, -44, 6.5, '#d9a98a') + dot(-2.5, -45, 0.9, K) + dot(2.5, -45, 0.9, K) + f('M-7 -48L-8 -57L-3 -53L0 -60L3 -53L8 -57L7 -48Z', '#e2ad4b') + (arm ? l(`M7 -32L${arm[0]} ${arm[1]}`, '#4a5f7a', 5) + dot(arm[0], arm[1], 2.7, '#d9a98a') : ''), flip ? ' scale(-1 1)' : '');
/** Anybody else that size. o: skin, c: coat [light, dark], hair, dress, arm [x, y], sit, hat: a drawing, hold: a drawing at the hand, beard, blind. */
export const man = (x, y, s, { skin = '#d9a882', c = ['#6b5036', '#4a3728'], hair = '#3b2a22', dress, arm, arm2, sit, hat = '', hold = '', beard, shut, legs = '#2b2926', flip } = {}) => at(x, y, s, (sit ? l('M-3 -10L10 -11L11 0', legs, 5) : dress ? '' : l('M-4 0V-16M4 0V-16', legs, 5)) + (dress && !sit ? f('M-13 0Q-10 -20 -6 -28L-7 -37Q0 -42 7 -37L6 -28Q10 -20 13 0Z', c[0]) + f('M2 -40Q5 -40 7 -37L6 -28Q10 -20 13 0H5Q7 -20 2 -40Z', c[1]) : f('M-9 -11L-8 -36Q0 -42 8 -36L9 -11Z', c[0]) + f('M2 -40Q6 -39 8 -36L9 -11H4Z', c[1])) + dot(0, -46, 6.5, skin) + (shut ? l('M-4 -46h2.6M1.4 -46h2.6', K, 1) : dot(-2.5, -46, 0.9, K) + dot(2.5, -46, 0.9, K)) + (beard ? f('M-6 -45Q-6 -36 0 -35Q6 -36 6 -45Q3 -42 0 -42Q-3 -42 -6 -45Z', beard) : '') + (hair ? f('M-7 -46Q-8 -55 0 -55Q8 -55 7 -46Q4 -51 0 -51Q-4 -51 -7 -46Z', hair) : '') + hat + [arm, arm2].map((a) => a ? l(`M${a[0] < 0 ? -7 : 7} -34L${a[0]} ${a[1]}`, c[a[0] < 0 ? 0 : 1], 4.2) + dot(a[0], a[1], 2.6, skin) : '').join('') + (hold ? at(arm[0], arm[1], 1, hold) : ''), flip ? ' scale(-1 1)' : '');
export const serif = (t, x, y, s, c = '#2c2a26', o = '') => `<text x="${r1(x)}" y="${r1(y)}" font-family="Georgia, serif" font-size="${s}" fill="${c}" text-anchor="middle"${o}>${t}</text>`;
/** A sheet of paper with writing on it, middle at x, y. */
export const sheet = (x, y, w, h, lines, { r = 0, size = 11, gap = 15, c = ['#f3ecd8', '#a99c7c'], ink = '#2c2a26', bold, extra = '' } = {}) => at(x, y, 1, f(`M${-w / 2 + 3} ${-h / 2 + 4}H${w / 2 + 3}V${h / 2 + 4}H${-w / 2 + 3}Z`, K, 0.22) + f(`M${-w / 2} ${-h / 2}H${w / 2 - 10}L${w / 2} ${-h / 2 + 10}V${h / 2}H${-w / 2}Z`, c[0]) + f(`M${w / 2 - 10} ${-h / 2}L${w / 2} ${-h / 2 + 10}H${w / 2 - 10}Z`, c[1]) + lines.map((t, i) => serif(t, 0, -((lines.length - 1) * gap) / 2 + size * 0.32 + i * gap, size, ink, bold || !i && lines.length > 1 ? ' font-weight="700"' : '')).join('') + extra, ` rotate(${r})`);
/** n of something, thrown over a box. draw(R, i) gives the thing itself. */
export const scatter = (x, y, w, h, n, seed, draw, { s = [0.7, 1.3], turn = 40 } = {}) => { const R = rng(seed * 7 + 3); return Array.from({ length: n }, (_, i) => at(x + R() * w, y + R() * h, (s[0] + R() * (s[1] - s[0])).toFixed(2), draw(R, i), ` rotate(${Math.round((R() - 0.5) * turn)})`)).join(''); };
/** A round pool of light. */
export const glow = (x, y, r, c = '#ffd58a', o = 0.14) => dot(x, y, r, c, o) + dot(x, y, r * 0.6, c, o * 0.8);
/** An arm coming in from below, with something in its hand. tip: where the fingers are. */
export const reach = (x0, y0, x, y, skin, sleeve, w = 13) => { const a = x0 + (x - x0) * 0.62, b = y0 + (y - y0) * 0.62; return l(`M${r1(x0)} ${r1(y0)}L${r1(a)} ${r1(b)}`, sleeve, w * 1.35) + l(`M${r1(a)} ${r1(b)}L${r1(x)} ${r1(y)}`, skin, w * 0.8); };
/** Something growing or standing by the road. stone: it isn't alive, so the wind leaves it alone. */
export const prop = (w, g, alive) => `${alive ? '' : '<!--rock-->'}<ellipse cx="${r1(w * 0.35)}" cy="0" rx="${w}" ry="${r1(w * 0.17)}" fill="#000" opacity=".22"/>${g}`;
/** Fifty places, one to a line: Name | what it says when you get there. */
export const places = (s) => s.trim().split('\n').map((x) => x.split(' | '));
/** The five lights of a land: [id, night, [x, y, r, colour], sky x3, far x2, ground x4]. */
export const lights = (kind, bed, list) => list.map(([id, night, light, sky, far, ground], i) => ({ id: `${kind}-${id}`, kind, air: kind, night, light, sky, far, ground, bed: bed[night ? 1 : 0][0], rim: bed[night ? 1 : 0][1] }));

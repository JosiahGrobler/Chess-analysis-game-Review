// The fourth land: The Tarrands, windy grass under the great mountains. Queen Meb Tarrand, who counts horses.
import { K, f, l, at, box, dot, rng, bands, moon, bust, face, candle } from './ink.js';

const GRASS = ['#d8b872', '#b08c4c', '#7b5f35'], RUST = ['#c0683c', '#93452a', '#5c2a1e'], TIMBER = ['#8a6243', '#5f412d', '#38261c'], BONE = '#efe6d0';
export const MEB = { skin: 3, hair: 'braid', tint: 'white', soft: 1, old: 1, eyes: 'tired', chest: ['coat', ['#7c3a26', '#54261b'], ['#e2cfa2', '#a98d5c']] };
const MEB19 = { skin: 3, hair: 'braid', tint: 'black', soft: 1, eyes: 'wide', chest: ['tunic', ['#93452a', '#5c2a1e'], ['#e2cfa2', '#a98d5c']] };
const WHISTLER = { skin: 4, hair: 'ponytail', tint: 'black', beard: 'stubble', young: 1, chest: ['jerkin', ['#6b4a35', '#4a3226'], ['#c9a45a', '#8f7038']] };

/** A white mare's skull. */
const skull = (s = 1) => at(0, 0, s, f('M-9 -20Q0 -26 9 -20L10 -8L5 10Q4 18 0 18Q-4 18 -5 10L-10 -8Z', BONE) + f('M2 -23Q6 -23 9 -20L10 -8L5 10Q4 18 1 18Q5 0 2 -23Z', '#c9b995') + f('M-8 -11Q-4 -14 -3 -8Q-5 -4 -8 -7ZM8 -11Q4 -14 3 -8Q5 -4 8 -7ZM-2.500 8L-1 13L-3 13ZM2.500 8L1 13L3 13Z', '#38261c') + f('M-9 -20L-12 -29L-4 -23ZM9 -20L12 -29L4 -23Z', BONE));
const banner = (h = 34, s = 1) => at(0, 0, s, l(`M0 0V${-h}`, TIMBER[2], 2) + f(`M0 ${-h}Q10 ${-h - 3} 22 ${-h + 2}L18 ${-h + 9}L23 ${-h + 17}Q10 ${-h + 13} 0 ${-h + 17}Z`, RUST[1]) + at(9, -h + 8.5, 0.24, skull()));
/** A gate with nothing on either side of it. Nine kinds of top, so that no two are the same. t = 0…8 */
const TOPS = [
  (w, y) => f(`M${-w - 9} ${y}Q0 ${y - 20} ${w + 9} ${y}L${w + 5} ${y + 7}Q0 ${y - 11} ${-w - 5} ${y + 7}Z`, TIMBER[0]),
  (w, y) => f(`M${-w - 6} ${y + 4}L0 ${y - 24}L${w + 6} ${y + 4}L${w - 2} ${y + 4}L0 ${y - 14}L${-w + 2} ${y + 4}Z`, RUST[1]),
  (w, y) => box(-w - 10, y - 2, w * 2 + 20, 7, TIMBER[0]) + box(-w - 5, y - 13, w * 2 + 10, 6, TIMBER[1]),
  (w, y) => f(`M${-w - 5} ${y + 5}Q${-w - 14} ${y - 22} ${-w + 4} ${y - 8}L0 ${y - 3}L${w - 4} ${y - 8}Q${w + 14} ${y - 22} ${w + 5} ${y + 5}Z`, TIMBER[0]),
  (w, y) => box(-w - 7, y - 3, w * 2 + 14, 8, TIMBER[0]) + at(0, y - 13, 0.55, skull()),
  (w, y) => l(`M${-w} ${y + 4}A${w} ${w} 0 0 1 ${w} ${y + 4}`, '#b9ab92', 8) + l(`M${-w} ${y + 4}A${w} ${w} 0 0 1 ${w} ${y + 4}`, '#8c7d66', 2),
  (w, y) => box(-w - 9, y - 1, w * 2 + 18, 6, TIMBER[1]) + [-0.8, -0.4, 0, 0.4, 0.8].map((k) => f(`M${k * w - 3} ${y - 1}L${k * w} ${y - 17}L${k * w + 3} ${y - 1}Z`, TIMBER[0])).join(''),
  (w, y) => f(`M${-w - 12} ${y + 5}L${-w - 3} ${y - 7}H${w + 3}L${w + 12} ${y + 5}Z`, '#a39a55') + l(`M${-w - 8} ${y}H${w + 8}`, '#6e6a3c', 1.4),
  (w, y) => box(-w - 6, y - 2, w * 2 + 12, 7, TIMBER[0]) + l(`M${-w} ${y + 5}Q${-w / 2} ${y + 16} 0 ${y + 7}Q${w / 2} ${y + 16} ${w} ${y + 5}`, RUST[0], 3) + [-0.6, 0, 0.6].map((k) => l(`M${k * w} ${y + 9}v9`, BONE, 2)).join(''),
];
const gate = (t, x, y, s, { open = 0.55, lit } = {}) => {
  const w = 17, h = 56, top = -h, leaf = (d) => { const q = w * (1 - open); return f(`M${d * w} 0V${top + 6}L${d * (w - q)} ${top + 6 - open * 5}V${-open * -5}Z`, d < 0 ? TIMBER[1] : '#6b4a33') + l(`M${d * w} ${top + 18}L${d * (w - q)} ${top + 16}M${d * w} -14L${d * (w - q)} -10`, TIMBER[2], 1.2); };
  return at(x, y, s, (lit ? f(`M-14 0V${top + 8}H14V0Z`, '#ffd98c', 0.55) : '') + leaf(-1) + leaf(1) + f(`M${-w - 5} 2L${-w - 4} ${top}H${-w + 2}L${-w + 3} 2Z`, TIMBER[0]) + f(`M${w - 3} 2L${w - 2} ${top}H${w + 4}L${w + 5} 2Z`, TIMBER[0]) + f(`M${w + 1} 2V${top}H${w + 4}L${w + 5} 2ZM${-w - 0.5} 2V${top}H${-w + 2}L${-w + 3} 2Z`, TIMBER[2], 0.7) + TOPS[t](w, top));
};
/** Her hall: a long felt roof on poles, open on all sides. */
const hall = (lit) => f('M-46 0V-14L-34 -30Q0 -56 34 -30L46 -14V0Z', '#d9c6a0') + f('M6 -47Q24 -42 34 -30L46 -14V0H18Q24 -26 6 -47Z', '#ab8f62') + f('M-46 -14Q0 -2 46 -14V-8Q0 4 -46 -8Z', RUST[1]) + f('M-10 0V-20Q0 -28 10 -20V0Z', lit ? '#ffd98c' : '#38261c') + l('M-34 -30L-40 -40M34 -30L40 -40M0 -45V-56', TIMBER[2], 2) + at(0, -62, 0.6, skull());
/** Nine Gates: k = 0 (posts on the skyline) to 1. A ring of gates and no wall. */
export function ring(k = 1, lit = false) {
  const G = [[0, -92, -14, 0.62], [1, -58, -22, 0.5], [2, -22, -26, 0.45], [3, 20, -26, 0.45], [6, 57, -22, 0.5], [5, 92, -14, 0.62], [7, -62, 4, 0.92], [8, 62, 4, 0.92], [4, 0, 10, 1.12]];
  const far = G.slice(0, 6), near = G.slice(6), put = (a) => a.map(([t, x, y, s]) => gate(t, x, y, s, { lit })).join('');
  return '<ellipse cx="0" cy="-6" rx="104" ry="19" fill="#5c4526" opacity=".32"/>' + put(far) + at(0, -10, k > 0.35 ? 0.92 : 0.7, hall(lit)) + (k > 0.6 ? at(-40, 0, 0.8, banner()) + at(36, 0, 0.8, banner()) : '') + (k > 0.2 ? put(near) : put(near.slice(0, 2)));
}
/** A horse, side on: grazing or running. */
const horse = (c = '#5f3a26', mane = '#2a1a14', run) => run
  ? f('M-34 -30Q-38 -44 -26 -46Q-6 -48 12 -46L30 -64L34 -72L38 -64L52 -54L50 -48L38 -50L28 -36Q26 -30 22 -28L40 -14L46 -4L41 -3L34 -11L14 -22Q-10 -20 -20 -24L-34 -12L-50 -8L-51 -13L-38 -18Z', c) + f('M32 -66Q18 -64 10 -47L4 -52Q14 -66 34 -72ZM-32 -44Q-50 -50 -62 -40Q-48 -42 -34 -34Z', mane) + f('M22 -28L30 -12L26 0L21 0L23 -11L12 -24ZM-22 -24L-24 -10L-34 -2L-37 -6L-30 -12L-30 -26Z', mane, 0.75)
  : f('M-30 0L-28 -20Q-36 -30 -32 -42Q-20 -48 10 -44L26 -37L33 -35L38 -41L40 -31L50 -10Q51 -3 45 -2L40 -4L31 -14L19 -20L14 -18L16 0H11L8 -18Q-8 -14 -18 -18L-20 0H-25L-24 -18L-26 0Z', c) + f('M10 -45Q24 -44 36 -36L31 -20L28 -26L12 -37ZM-32 -42Q-42 -30 -38 -12Q-34 -24 -29 -32Z', mane) + dot(39, -24, 1.4, '#16100d');
/** A rider of the Tarrands: no saddle, no reins, two fingers in the mouth. */
const rider = (c = K, coat = RUST[1], s = 1, x = 0, y = 0) => at(x, y, s, horse(c, '#000', true) + f('M-6 -44Q-14 -64 -4 -76Q8 -80 12 -66L10 -46L16 -28L10 -26L2 -42Z', coat) + dot(6, -84, 7.5, c) + l('M8 -70L18 -76L12 -82', coat, 4) + f('M0 -88Q-12 -84 -20 -70Q-10 -76 1 -80Z', c) + l('M-2 -70L-22 -112', '#5a4030', 2.2) + f('M-22 -112L-27 -122L-18 -117Z', '#b9ab92'));
const mountains = (w, y, c = ['#8fa3b0', '#e9ece8', '#6a7f90'], seed = 5) => { const R = rng(seed); let a = '', b = '', d = ''; for (let i = -1; i < 7; i++) { const x = (i / 6) * w + R() * 24, t = 34 + R() * 40, q = 34 + R() * 18; a += `M${(x - q).toFixed(0)} ${y}L${x.toFixed(0)} ${(y - t).toFixed(0)}L${(x + q).toFixed(0)} ${y}Z`; d += `M${x.toFixed(0)} ${(y - t).toFixed(0)}L${(x + q).toFixed(0)} ${y}H${(x + 6).toFixed(0)}L${(x + 9).toFixed(0)} ${(y - t * 0.5).toFixed(0)}Z`; b += `M${x.toFixed(0)} ${(y - t).toFixed(0)}L${(x - q * 0.36).toFixed(0)} ${(y - t * 0.64).toFixed(0)}l6 -3l5 6l5 -5l7 5L${(x + q * 0.33).toFixed(0)} ${(y - t * 0.67).toFixed(0)}Z`; } return f(a, c[0]) + f(d, c[2], 0.55) + f(b, c[1]); };
const steppe = (w, y, c = GRASS, seed = 7) => { const R = rng(seed); let a = ''; for (let i = 0; i < 90; i++) { const x = R() * w, q = y + 4 + R() * (198 - y), t = 5 + ((q - y) / (200 - y)) * 13; a += `M${x.toFixed(0)} ${q.toFixed(0)}q${(t * 0.3).toFixed(1)} ${(-t * 0.7).toFixed(1)} ${(t * 0.95).toFixed(1)} ${(-t).toFixed(1)}`; } return f(`M0 200V${y}Q${w * 0.3} ${y - 7} ${w * 0.55} ${y}T${w} ${y - 3}V200Z`, c[1]) + l(a, c[0], 1.3, 0.85); };
const devil = (x, y, s, c = '#d9b98c') => at(x, y, s, [0, 1, 2, 3, 4, 5, 6].map((i) => l(`M${-3 - i * 3} ${-i * 13}Q0 ${-i * 13 + 6 + i} ${4 + i * 3.4} ${-i * 13 - 3}`, c, 5 - i * 0.35, 0.75 - i * 0.07)).join(''));
const tent = (c = '#d9c6a0', hi = '#ab8f62', lit) => f('M-34 0L-26 -26L0 -44L26 -26L34 0Z', c) + f('M0 -44L26 -26L34 0H12Z', hi) + f('M-8 0L0 -26L8 0Z', lit ? '#ffd98c' : '#38261c') + l('M0 -44V-54', TIMBER[2], 2);
const envoy = (c, hat) => f('M-13 0L-11 -40Q-9 -56 0 -56Q9 -56 11 -40L13 0Z', c) + dot(0, -64, 8, '#c99a78') + hat;
const small = (t, x, y, s = 11, c = '#38261c', extra = '') => `<text x="${x}" y="${y}" font-family="Georgia, serif" font-size="${s}" fill="${c}"${extra}>${t}</text>`;
const COATS = ['#5f3a26', '#8a5a36', '#2f2320', '#b89468', '#ddd0b8', '#744230'];
const herd = (n, x0, y0, w, h, s, seed = 9) => { const R = rng(seed); return Array.from({ length: n }, (_, i) => [x0 + R() * w, y0 + (i / n) * h, i]).map(([x, y, i]) => at(x, y, s * (0.7 + ((y - y0) / Math.max(1, h)) * 0.5), horse(COATS[(i * 5) % 6], i % 3 ? '#2a1a14' : '#4a3226'), i % 2 ? ' scale(-1 1)' : '')).join(''); };
/** A door laid flat on the grass, seen along the road. */
const plank = (y, w, t) => f(`M${180 - w / 2} ${y}H${180 + w / 2}L${180 + w * 0.42} ${y - t}H${180 - w * 0.42}Z`, TIMBER[0]) + l([-0.25, 0, 0.25].map((k) => `M${180 + k * w} ${y}L${180 + k * w * 0.84} ${y - t}`).join(''), TIMBER[2], 1.4) + f(`M${180 - w / 2} ${y}H${180 + w / 2}v${t * 0.2}H${180 - w / 2}Z`, TIMBER[2]);

export const TARRANDS = (panel) => {
  const W = 360, H = 200, h2 = 172, wide = (...p) => panel(W, ...p), half = (...p) => panel(h2, ...p);
  const sky = ['#5f8fae', '#a9c6cc', '#f0dfb4'];
  return [
    { id: 't-open', at: 3001, title: 'The Tarrands', opening: true, page: [
      { cap: 'The Tarrands. Nothing but grass and wind, up to the feet of the mountains. There are more horses here than people, and the horses know it.', draw: () => wide(bands(W, H, sky, 6), mountains(W, 116), steppe(W, 114), devil(52, 132, 0.62), at(212, 142, 0.82, ring(1)), herd(5, 26, 158, 110, 30, 0.42), herd(3, 270, 164, 70, 22, 0.46, 21), l('M0 60Q80 44 150 58M210 40Q290 28 360 46', '#fff', 2, 0.4)) },
      { half: 1, cap: 'A gate, standing in a field. No wall. No fence. Just the gate.', draw: () => half(bands(h2, H, sky), mountains(h2, 124, undefined, 11), steppe(h2, 124), gate(4, 86, 178, 1.95, { open: 0.06 })) },
      { half: 1, say: 'You could have ridden round it. You didn\'t. Good.', who: 'Queen Meb', draw: () => half(bands(h2, H, ['#b06a40', '#dda86c', '#f3dcae']), l('M0 64Q60 52 172 70', '#fff', 2, 0.35), face(MEB, 8, 32, 156)) },
      { cap: 'Her riders have no saddles and no reins. They give their orders by whistling, and three hundred horses turn like one bird.', draw: () => wide(bands(W, H, ['#d98f58', '#efc184', '#fae6b6'], 4), dot(292, 58, 24, '#fff2c8'), mountains(W, 112, ['#b98a72', '#f3dcc0', '#94685a'], 8), steppe(W, 112, ['#e8c27a', '#b98642', '#7b5528']), [[64, 146, 0.52], [150, 140, 0.48], [236, 146, 0.54], [310, 138, 0.46]].map(([x, y, s]) => rider('#4a2c20', '#7c3a26', s, x, y)).join(''), rider(K, RUST[1], 1.04, 96, 190), rider('#1d1512', RUST[1], 1.12, 262, 196), Array.from({ length: 9 }, (_, i) => dot(10 + i * 42, 190 + (i % 3) * 4, 12 + (i % 3) * 4, '#ecd2a0', 0.42)).join('')) }] },
    { id: 't-count', at: 3200, title: 'The evening count', page: [
      { cap: 'Every evening Meb Tarrand counts her horses. Nobody else is allowed to. She does it by name.', draw: () => wide(bands(W, H, ['#4a4568', '#b0685a', '#f0b878']), mountains(W, 108, ['#6e5a74', '#e2a88c', '#564660'], 3), steppe(W, 108, ['#c08c50', '#7f5a35', '#4a3424']), herd(15, 14, 124, 330, 62, 0.5, 33), at(306, 196, 1.02, standing())) },
      { half: 1, cap: 'She got to the end. She frowned, and counted the last one again.', draw: () => half(bands(h2, H, ['#6e4a5a', '#d08a64']), face({ ...MEB, brow: 'hard', eyes: undefined }, 8, 32, 156), small('2,317', 104, 40, 25, '#f7e6c4', ' font-weight="700"')) },
      { half: 1, say: 'That one\'s mine.', who: 'Bram', draw: () => half(bands(h2, H, ['#6e5a74', '#d9986c']), bust(11, 'oops', 8, 30, 156)) },
      { say: 'He\'s eaten my grass for a day and answered to a whistle. Do you want to tell him, or shall I?', who: 'Queen Meb', draw: () => wide(bands(W, H, ['#38304a', '#8a4f56', '#dd9a68']), steppe(W, 144, ['#a87a48', '#64472f', '#3a2920']), at(250, 184, 1.62, horse('#8a5a36', '#38241a')), face(MEB, 24, 50, 126), l('M286 118q12 -10 24 0', '#f7e6c4', 2, 0.6)) }] },
    { id: 't-whistle', at: 3400, title: 'What the whistles say', page: [
      { cap: 'There are fifty-one whistles. Left, right, wolf, water. They let him try the easy ones.', draw: () => wide(bands(W, H, sky), mountains(W, 104, undefined, 14), steppe(W, 104), face(WHISTLER, 34, 48, 128), bust(11, 'think', 204, 40, 134, { flip: true }), NOTES.map(([x, y, s]) => at(x, y, s, l('M0 0V-22Q8 -20 9 -12', K, 2.4) + dot(-4, 0, 5, K))).join('')) },
      { half: 1, cap: 'He got one note wrong.', draw: () => half(bands(h2, H, ['#c98a4e', '#f0d49a']), bust(11, 'oops', 8, 30, 156), l('M124 86Q140 70 150 84Q158 98 170 78M126 100Q142 96 150 106', K, 3)) },
      { half: 1, say: 'That was "dinner".', who: 'A rider', draw: () => half(bands(h2, H, ['#93452a', '#d98f58']), face({ ...WHISTLER, eyes: 'wide' }, 8, 32, 156)) },
      { cap: 'Two thousand three hundred horses came for dinner.', draw: () => wide(bands(W, H, ['#b9a07c', '#e2cba0', '#f3e2bb']), mountains(W, 84, ['#b9a68c', '#e9dcc0', '#a08c74'], 6), box(0, 84, W, 116, '#caa66c'), Array.from({ length: 21 }, (_, i) => { const r = Math.floor(i / 7), x = (i % 7) * 58 - 6 + r * 13, y = 116 + r * 30; return dot(x, y - 4, 24 + r * 5, '#ead0a0', 0.4) + at(x, y, 0.62 + r * 0.24, horse(COATS[(i * 7) % 6], '#2a1a14', true)); }).join(''), at(326, 194, 1, tinyKing())) }] },
    { id: 't-three', at: 3600, title: 'Three promises', page: [
      { cap: 'Three stones stood behind her chair, and a promise was cut in each. To the west: nobody will cross my grass.', draw: () => wide(box(0, 0, W, H, '#4a2f22'), f('M0 0H360L330 40H30Z', '#6b4632'), box(0, 160, W, 40, '#2c1b14'), [[74, 'NOBODY', 'CROSSES'], [180, 'NOBODY IS', 'TURNED AWAY'], [286, 'NO GATE', 'IS SHUT']].map(([x, a, b]) => f(`M${x - 44} 164V62Q${x - 40} 40 ${x} 38Q${x + 40} 40 ${x + 44} 62V164Z`, '#b9ab92') + f(`M${x + 24} 164V46Q${x + 41} 48 ${x + 44} 62V164Z`, '#8c7d66') + small(a, x - 2, 96, 11, '#38261c', ' text-anchor="middle" font-weight="700"') + small(b, x - 2, 114, 11, '#38261c', ' text-anchor="middle" font-weight="700"')).join(''), at(127, 160, 1, candle(1)), at(233, 160, 1, candle(1))) },
      { half: 1, cap: 'To the north: nobody who asks will be turned away. To the south: my gates will never be shut.', draw: () => half(bands(h2, H, sky), mountains(h2, 118, undefined, 9), steppe(h2, 118), gate(0, 50, 168, 1.05, { open: 0.7 }), gate(5, 122, 172, 1.15, { open: 0.7 })) },
      { half: 1, say: 'Those can\'t all be true.', who: 'Bram', draw: () => half(bands(h2, H, ['#5c2a1e', '#a85a36']), bust(11, 'think', 8, 30, 156)) },
      { say: 'They\'ve all been true for forty-four years. Nobody\'s asked. You were about to ask. Don\'t.', who: 'Queen Meb', draw: () => wide(bands(W, H, ['#38241c', '#6e3a28', '#b0683f']), dot(290, 70, 90, '#f3c56f', 0.14), face({ ...MEB, brow: 'hard', eyes: undefined }, 106, 26, 146), f('M0 200V90Q34 70 52 112L66 200Z', '#1d1210', 0.7), f('M360 200V84Q320 72 310 118L296 200Z', '#1d1210', 0.7)) }] },
    { id: 't-nineteen', at: 3800, title: 'Nineteen', page: [
      { cap: 'Her father fell from a horse on a Monday. By Tuesday three armies were camped on the grass, and three envoys were waiting in three tents.', draw: () => wide(bands(W, H, ['#141a30', '#2c3450', '#5a4f66']), moon(302, 36, 12), mountains(W, 112, ['#2f3a52', '#8f9ab0', '#232c42'], 4), steppe(W, 112, ['#5a5444', '#33322f', '#1d1d20']), [[70, 160, 1.2, '#7f95a8', '#566a7c'], [184, 154, 1.1, '#b0745c', '#7c4a3a'], [296, 162, 1.25, '#8c9a6a', '#606c46']].map(([x, y, s, a, b]) => at(x, y, s, tent(a, b, true))).join('')) },
      { half: 1, cap: 'She was nineteen. She went from tent to tent, and said yes in each of them.', draw: () => half(bands(h2, H, ['#1d2238', '#4a3f56']), dot(130, 120, 66, '#f3c56f', 0.16), face(MEB19, 8, 32, 156)) },
      { half: 1, cap: 'All three armies were gone by morning.', draw: () => half(bands(h2, H, ['#6f86a0', '#d9b094', '#f3dcae']), mountains(h2, 122, undefined, 12), steppe(h2, 122), [[34, 150], [76, 162], [130, 154]].map(([x, y]) => `<ellipse cx="${x}" cy="${y}" rx="17" ry="4" fill="#5c4526" opacity=".55"/>` + l(`M${x - 5} ${y - 1}l9 -4M${x - 3} ${y - 5}l7 5`, '#2a1a14', 2.4)).join(''), l('M86 122V104M94 122V108', TIMBER[2], 1.6)) },
      { say: 'I worked it out at breakfast. I\'ve been careful about who I talk to ever since.', who: 'Queen Meb', draw: () => wide(bands(W, H, ['#241a24', '#5a3438', '#a8603f']), f('M150 200Q180 120 212 200Z', '#e8743b') + f('M162 200Q180 144 200 200Z', '#ffd98c'), dot(180, 170, 110, '#f3a75f', 0.16), face(MEB, 22, 44, 130), bust(11, 'sad', 208, 36, 134, { flip: true })) }] },
    { id: 't-doors', at: 4000, title: 'Not one blade', page: [
      { cap: 'Bram didn\'t ask. He walked round the nearest gate twice. Then he took the door off.', draw: () => wide(bands(W, H, ['#8fb2c0', '#d3d9bc', '#f3e0ae']), mountains(W, 112, undefined, 16), steppe(W, 112), gate(2, 118, 178, 2, { open: 1 }), at(236, 192, 1, `<g transform="rotate(8)">${box(-22, -96, 44, 92, TIMBER[0]) + l('M-8 -96V-4M8 -96V-4M-22 -76H22M-22 -24H22', TIMBER[2], 2)}</g>`), at(262, 194, 1, tinyKing(1.3))) },
      { half: 1, say: 'If I walk on your doors, I\'m still in your gate.', who: 'Bram', draw: () => half(bands(h2, H, ['#6f9cb4', '#d9d6b0']), bust(11, 'wink', 8, 30, 156)) },
      { half: 1, cap: 'She looked at the door for a long time. Then she put two fingers in her mouth and whistled.', draw: () => half(bands(h2, H, ['#c0683c', '#efc184']), face({ ...MEB, eyes: 'wide' }, 8, 32, 156), l('M104 130Q120 122 128 136', '#b98a68', 7), l('M126 96Q142 86 150 98M132 112Q150 104 160 116M122 80Q136 66 148 74', '#fff', 2.6, 0.8)) },
      { move: 1, cap: 'Eighteen doors, laid end to end. The riders took up the last and laid it down in front, all the way to the border. He never stepped on one blade of her grass. At the far side she gave him her page.', draw: () => wide(bands(W, H, ['#d98f58', '#f0c88c', '#fbeac0']), dot(180, 92, 22, '#fff4d0'), mountains(W, 106, ['#b98a72', '#f3dcc0', '#94685a'], 19), steppe(W, 106, ['#e8c27a', '#b98642', '#7b5528']), [[122, 26, 3], [128, 36, 4], [136, 52, 6], [147, 74, 9], [164, 106, 13], [190, 156, 20]].map(([y, w, t]) => plank(y, w, t)).join(''), at(180, 158, 0.72, tinyKing(1.3)), rider('#38241c', RUST[1], 0.62, 66, 168), at(306, 164, 0.62, rider('#38241c', RUST[1]), ' scale(-1 1)'), at(304, 62, 0.62, f('M-56 -40H54L58 44L-52 48Z', '#f0e6c8') + l('M-56 -40H54L58 44L-52 48Z', '#8a7a52', 2) + small('2. e4', 0, 16, 38, '#2b2b33', ' text-anchor="middle" font-weight="700"'), ' rotate(4)')) }] },
  ];
};
const NOTES = [[176, 60, 1], [192, 44, 0.8], [172, 96, 0.8]];
function standing() { return f('M-17 0L-13 -46Q-12 -66 2 -66Q16 -64 15 -46L19 0Z', K) + dot(1, -76, 10, K) + l('M8 -70Q18 -54 14 -34', '#e9e2d2', 4) + l('M-10 -54L-30 -66', K, 5); }
function tinyKing(s = 1) { return at(0, 0, s, f('M-9 0L-10 -26Q-8 -38 0 -38Q9 -38 10 -26L9 0Z', '#2f4a6b') + dot(0, -44, 6.5, '#d9a98a') + f('M-7 -47L-8 -56L-3 -52L0 -59L3 -52L8 -56L7 -47Z', '#e2ad4b')); }

/** The road through the grass. Five skies; the ring of gates gets closer. */
const day = (id, night, light, sky, far, ground) => ({ id: `steppe-${id}`, kind: 'steppe', air: 'steppe', night, light, sky, far, ground, bed: night ? '#1c1716' : '#5a4128', rim: night ? '#120e0e' : '#3a2919' });
export const WORLDS = [
  day('wide', false, [92, 110, 16, '#fff6d6'], ['#3f7ba6', '#93bccb', '#f0e2b8'], ['#8fa3b0', '#a3925c'], ['#cfab62', '#b48f4c', '#92713a', '#6b522c']),
  day('dust', false, [288, 124, 22, '#ffe6b0'], ['#a07a5a', '#d6ae7c', '#f3d9a4'], ['#b59a80', '#a1804e'], ['#c89a56', '#a97d44', '#865f35', '#604327']),
  day('storm', false, [210, 96, 13, '#dfe2da'], ['#333f50', '#66727a', '#b5ab8e'], ['#566473', '#77704e'], ['#8f854e', '#756b40', '#5b5233', '#403a27']),
  day('red', false, [84, 144, 26, '#ffc07a'], ['#3b2f4c', '#b85c46', '#f4b06c'], ['#7c5266', '#86543c'], ['#a5643a', '#86502f', '#643b27', '#44291e']),
  day('night', true, [308, 88, 14, '#eeead8'], ['#090e1e', '#1d2a48', '#4a4c66'], ['#2c3850', '#2f2f34'], ['#4a4434', '#3b372c', '#2c2a25', '#1e1d1c']),
];
const shadow = (w) => `<ellipse cx="${w * 0.35}" cy="0" rx="${w}" ry="${w * 0.17}" fill="#000" opacity=".2"/>`;
const plume = '<path d="M-8 0Q-8 -16 -16 -29M-3 0Q-3 -20 -7 -38M2 0Q3 -20 9 -36M7 0Q9 -13 19 -25" fill="none" stroke="#b9964f" stroke-width="1.700" stroke-linecap="round"/><path d="M-16 -29q-6 -3 -7 -10q6 2 7 10ZM-7 -38q-4 -5 -2 -12q5 5 2 12ZM9 -36q-1 -7 5 -11q2 7 -5 11ZM19 -25q1 -7 8 -8q-1 7 -8 8Z" fill="#f0ddb0"/>';
const cairn = `<!--rock-->${shadow(13)}<path d="M-14 0Q-14 -9 -4 -9H8Q15 -7 14 0ZM-9 -9Q-8 -17 0 -17Q9 -16 9 -9ZM-5 -17Q-3 -24 2 -24Q7 -22 6 -17Z" fill="#8f8674"/><path d="M-14 0Q-14 -9 -4 -9H0L-3 0ZM-9 -9Q-8 -17 0 -17L-2 -9ZM-5 -17Q-3 -24 2 -24L0 -17Z" fill="#c2b79f"/><path d="M1 -23V-42" stroke="#5f412d" stroke-width="2"/><path d="M1 -41Q10 -44 17 -38L13 -34L17 -29Q9 -33 1 -31Z" fill="#a34a2c"/>`;
const thorn = `${shadow(13)}<path d="M-2 0Q0 -12 -2 -20L-15 -31M-1 -18Q6 -24 14 -36M0 -12L12 -18M-9 -26L-13 -39M7 -27L5 -40M-1 -20L-3 -34" fill="none" stroke="#54392a" stroke-width="2.600" stroke-linecap="round"/><path d="M-22 -30Q-14 -42 -4 -37Q4 -47 14 -39Q24 -36 19 -28Q6 -34 -4 -29Q-14 -24 -22 -30Z" fill="#8a7f42"/>`;
const graze = (c, m) => `<!--rock-->${shadow(20)}<g transform="scale(.66)">${horse(c, m)}</g>`;
const post = `<!--rock-->${shadow(7)}<path d="M-3 0L-2 -40H3L4 0Z" fill="#6b4a33"/><g transform="translate(0 -44) scale(.5)">${skull()}</g><path d="M3 -34Q12 -36 14 -28M3 -30Q10 -30 11 -22" fill="none" stroke="#c0683c" stroke-width="2"/>`;
const PROPS = [[plume, 13, 48, 17], [cairn, 14, 44, 4], [thorn, 15, 44, 5], [graze('#5f3a26', '#2a1a14'), 19, 32, 3], [graze('#cbb594', '#6b4a35'), 19, 32, 2], [post, 9, 56, 3]];
const HORIZON = 'M-10 230V170L26 126L46 148L84 92L112 134L140 112L178 156L206 130L250 86L284 138L312 116L348 158L372 132L410 164V240H-10Z';
/** Snow on the great mountains, and the edge of the grass. */
const beyond = (a, b) => `<path d="M84 92L72 109L80 107L86 114L93 107L102 119ZM250 86L236 101L244 101L251 110L259 102L269 112ZM140 112L131 119L139 121L146 119L150 122ZM312 116L305 124L313 125L322 127ZM26 126L19 135L27 134L34 137Z" fill="#f3f1e8" opacity=".85"/><path d="M-10 214Q100 200 200 208T410 202V240H-10Z" fill="${b}" opacity=".7"/>`;
const P = (s) => s.trim().split('\n').map((x) => x.split(' | '));
export const PLACES = P(`
The First Gate | You could walk round it. Nobody has.
Longwind | The washing here dries before you've hung it.
Halter's Rest | They keep the halters as a joke.
Whistledown | If you hum here, something will come.
The Salt Stone | Licked into the shape of a chair by four hundred years of horses.
Mare's Leap | She did it once, for a carrot.
The Felt Makers | Beat it, roll it, ride over it, sleep under it.
Dry Fork | In spring it's a river. Don't camp there in spring.
The Name Tree | A ribbon for every foal. It hasn't needed leaves for years.
Colt's Folly | It was a very small fence.
The Milk Tents | It fizzes. You get used to it, or you lie down.
Bonewhite | The old horses come here by themselves.
The Bare Back School | Lesson one is falling off. So is lesson two.
Kite Rock | The wind took the first three kites and a small dog. They got the dog back.
Two-Finger Pass | The echo answers in a better accent.
The Grandmother | A stone woman, facing the wrong way. They like to see her back.
Dust Market | You choose your carpet by where it lands.
The Blind Rider | He's never been lost. He says the rest of us look too much.
Stirrup Hill | Somebody buried one here, and said some words over it.
The Dinner Whistle | They still talk about it. They'll talk about it for a long time.
The Long Shadow | At sunset your horse's legs are a mile long.
Bride's Mile | She gets a head start. It's rude to win.
Wolf Watch | The wolves have one too.
The Hair Rope Bridge | Forty tails. It smells when it rains.
The Seventh Foal | All the others were brown. He never lets them forget it.
Quiet Hoof | Take off your boots. Somebody's asleep under here.
The Lee Side | The only place in The Tarrands out of the wind. There's a queue.
Crow's Table | Set for one.
The Wandering Well | It's a cart, but people like the name.
The Three Stones | Read one of them and you'll be fine.
Thunder Flat | It isn't always thunder.
The Smoke Line | Eleven fires in a row, and news running down it.
Saddler's Shame | He came from abroad. He sells hats now.
The Foaling Ground | Speak low. Somebody's trying out their legs.
Feather Grass | It moves like the sea. Some people get seasick.
The Little Gate | For children and goats. The goats go round.
Tether's End | A rope tied to nothing, and nobody will say why.
The Three Fires | They keep the grass from growing back over them.
Tuesday Camp | Three tents stood here once, for one night.
The Far Mares | You can't get near them. She can.
High Pasture | The snow comes down to have a look and goes back up.
Swallow Bank | A thousand doors, and none of them gates.
The Drum Hollow | Put your ear on the ground. They're coming, but not today.
The Father's Stone | He fell here. She rides round it every time.
Last Grass | From here on, it's her lawn.
The Outer Herd | They all look up at the same moment.
The Counting Hill | She stands here in the evening. The grass has worn away in two places.
The Eighth Gate | It hangs a little crooked. It was put back in a hurry.
The Open Hall | It has a roof, and she thinks that's plenty.
Nine Gates | Eighteen doors. He'd asked for every one of them back on its hinges.`);
export const LAND = { name: 'The Tarrands', queen: 'Queen Meb Tarrand', worlds: WORLDS, places: PLACES, seat: ring, seatW: 122, home: 'Nine Gates', kind: 'steppe', props: PROPS, horizon: HORIZON, beyond };

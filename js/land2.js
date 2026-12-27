// The second land: Vessamer, a warm river delta that sells memories by the drop. Queen Oriande Vesk, the Perfumer.
import { K, f, l, at, box, dot, rng, bands, hatch, hill, fogBank, rain, moon, beam, bram, bust, face, shape, envelope, candle, table } from './ink.js';

const LEAF = ['#4f8f63', '#2c5c48', '#1b3d35'], GLASS = ['#bfe0cf', '#7fb5a4', '#3f7468'], PETAL = ['#f4ecf2', '#c9a9cf', '#8a4f8f'];
export const ORIANDE = { skin: 4, hair: 'updo', tint: 'black', soft: 1, brow: 'sly', chest: ['doublet', ['#2f5a48', '#1f3f34'], ['#e9dff0', '#b993c4']] };
const GARDENER = { skin: 5, hair: 'none', tint: 'white', beard: 'short', old: 1, eyes: 'tired', head: ['straw', ['#cdb77c', '#96814e']], chest: ['jerkin', ['#5c6f48', '#414f34'], ['#8f7038', '#5e4530']] };
const SELLER = { skin: 3, hair: 'braid', tint: 'red', soft: 1, eyes: 'wide', chest: ['tunic', ['#8a4f6d', '#63384f'], ['#c9a45a', '#8f7038']] };

/** One orchid. */
const orchid = (s = 1) => at(0, 0, s, [0, 72, 144, 216, 288].map((a) => `<path transform="rotate(${a})" d="M0 0Q-9 -9 0 -22Q9 -9 0 0Z" fill="${a % 144 ? PETAL[1] : PETAL[0]}"/>`).join('') + f('M-5 2Q0 12 5 2Q3 -4 0 -3Q-3 -4 -5 2Z', PETAL[2]) + dot(0, -1, 2, '#f2cf6a'));
/** A glass dome on legs. x = middle, y = water line. */
const dome = (x, y, r, legs, lit) => {
  let o = '';
  for (let i = -2; i <= 2; i++) o += l(`M${x + i * r * 0.36} ${y - legs}L${x + i * r * 0.4} ${y}`, '#4b3a2c', Math.max(1, r * 0.07));
  o += box(x - r * 1.06, y - legs - r * 0.12, r * 2.12, r * 0.18, '#6b5236') + f(`M${x - r} ${y - legs - r * 0.12}V${y - legs - r * 0.5}Q${x - r} ${y - legs - r * 1.5} ${x} ${y - legs - r * 1.62}Q${x + r} ${y - legs - r * 1.5} ${x + r} ${y - legs - r * 0.5}V${y - legs - r * 0.12}Z`, lit ? '#e9d79a' : GLASS[1]);
  o += f(`M${x - r} ${y - legs - r * 0.12}V${y - legs - r * 0.5}Q${x - r} ${y - legs - r * 1.4} ${x - r * 0.2} ${y - legs - r * 1.6}Q${x - r * 0.62} ${y - legs - r} ${x - r * 0.5} ${y - legs - r * 0.12}Z`, lit ? '#fbf0c4' : GLASS[0]);
  o += f(`M${x - r * 0.7} ${y - legs - r * 0.12}q${r * 0.1} ${-r * 0.7} ${r * 0.34} ${-r * 0.4}q${r * 0.2} ${-r * 0.5} ${r * 0.4} ${-r * 0.1}q${r * 0.24} ${-r * 0.4} ${r * 0.44} ${r * 0.5}Z`, LEAF[1], 0.8);
  o += l(`M${x} ${y - legs - r * 1.62}V${y - legs}M${x - r * 0.5} ${y - legs}Q${x - r * 0.5} ${y - legs - r * 1.2} ${x} ${y - legs - r * 1.62}Q${x + r * 0.5} ${y - legs - r * 1.2} ${x + r * 0.5} ${y - legs}M${x - r} ${y - legs - r * 0.6}Q${x} ${y - legs - r * 0.44} ${x + r} ${y - legs - r * 0.6}`, GLASS[2], Math.max(0.7, r * 0.045));
  return o + l(`M${x} ${y - legs - r * 1.6}v${-r * 0.36}`, '#e6bf6c', Math.max(1, r * 0.06)) + dot(x, y - legs - r * 2, r * 0.09, '#e6bf6c');
};
const bridge = (x0, x1, y, drop, lit) => l(`M${x0} ${y}Q${(x0 + x1) / 2} ${y + drop} ${x1} ${y}`, '#6b5236', 4) + l(`M${x0} ${y - 9}Q${(x0 + x1) / 2} ${y + drop - 9} ${x1} ${y - 9}`, GLASS[1], 3.4) + Array.from({ length: 5 }, (_, i) => { const t = (i + 0.5) / 5, x = x0 + (x1 - x0) * t, q = y + drop * 2 * t * (1 - t); return l(`M${x} ${q}v-9`, GLASS[2], 1.2) + (lit ? dot(x, q - 5, 1.8, '#ffe39a') : ''); }).join('');
/** The Glasswort Palace: k = 0 (a glint in the trees) to 1 (you're at the door). Stands at 0,0 and is about 200 wide. */
export function palace(k = 1, lit = false) {
  const flags = k >= 1 ? l('M0 -128v-16', '#2b2320', 1.6) + f('M0 -144l17 5l-17 6Z', '#a33c37') : '';
  return bridge(-72, -34, -30, 7, lit) + bridge(34, 74, -30, 7, lit) + (k > 0.3 ? bridge(-104, -84, -20, 5, lit) + dome(-112, 0, 10, 14, lit) : '') + (k > 0.55 ? bridge(88, 106, -20, 5, lit) + dome(114, 0, 11, 14, lit) : '') + dome(-76, 0, 18, 22, lit) + dome(78, 0, 20, 22, lit) + dome(0, 0, 38, 30, lit) + (k > 0.75 ? dome(-38, 2, 13, 14, lit) + dome(40, 2, 12, 14, lit) : '') + flags;
}
/** An archer on stilts, in a mask with a long filter. */
const stilts = (c = K, mask = '#d8cdb4') => l('M-7 -62L-12 0M8 -62L13 0', c, 3.6) + f('M-13 -60L-9 -112Q0 -122 10 -112L14 -60L5 -56L1 -84L-4 -56Z', c) + dot(1, -128, 10, c) + f('M4 -134L26 -120L4 -119Z', mask) + dot(6, -130, 3, '#7fb5a4') + l('M10 -106L36 -100', c, 4.4) + l('M34 -138Q58 -100 34 -62', '#6b4a2f', 3) + l('M34 -138L34 -62M10 -98L52 -101', '#d8cdb4', 1);
const water = (w, y, h, c = ['#2f6a62', '#8fc2ae'], seed = 6) => { const R = rng(seed); let d = ''; for (let i = 0; i < 16; i++) { const x = R() * w, q = y + 6 + R() * (h - 8), t = 10 + R() * 34; d += `M${x.toFixed(0)} ${q.toFixed(0)}h${t.toFixed(0)}`; } return box(0, y, w, h, c[0]) + l(d, c[1], 1.5, 0.6); };
const frond = (x, y, s, r = 0, c = LEAF[2]) => at(x, y, s, f('M0 0Q-14 -50 -4 -110Q4 -60 6 0Z', c) + Array.from({ length: 7 }, (_, i) => f(`M0 ${-14 - i * 13}Q-26 ${-26 - i * 13} -40 ${-10 - i * 14}Q-20 ${-12 - i * 13} 0 ${-6 - i * 13}ZM1 ${-14 - i * 13}Q28 ${-26 - i * 13} 42 ${-8 - i * 14}Q22 ${-12 - i * 13} 1 ${-6 - i * 13}Z`, c)).join(''), ` rotate(${r})`);
const roots = (x, y, s, c = LEAF[2]) => at(x, y, s, f('M-6 -40Q-8 -120 -4 -200H8Q6 -120 8 -40Z', c) + l('M0 -44Q-30 -34 -36 0M0 -44Q-14 -30 -16 0M2 -44Q16 -30 18 0M2 -44Q32 -34 40 0', c, 5));
const bottle = (c, h = 30, empty) => f(`M-7 0Q-9 ${-h * 0.7} -3 ${-h * 0.72}V${-h}H3V${-h * 0.72}Q9 ${-h * 0.7} 7 0Z`, '#cfe4da', 0.55) + (empty ? '' : f(`M-7 0Q-8.500 ${-h * 0.5} -5 ${-h * 0.5}H5Q8.500 ${-h * 0.5} 7 0Z`, c)) + box(-3.6, -h - 4, 7.2, 5, '#8a6a4c') + l(`M-4 ${-h * 0.2}V${-h * 0.5}`, '#fff', 1.4, 0.7);
const BOT = ['#d98f4e', '#8a4f8f', '#5f9ac0', '#b8443c', '#6fa36a', '#d9b04a', '#c9a9cf'];
const crowned = (x, y, w) => at(x + (w * 84) / 168, y + (w * 26) / 168, w / 168, [[-34, 14, 0.9], [34, 14, 0.9], [-18, 2, 1.1], [18, 2, 1.1], [0, -4, 1.45]].map(([a, b, s]) => at(a, b, s, orchid(1))).join(''));
const queen = (x, y, w, look = {}) => face({ ...ORIANDE, ...look }, x, y, w) + crowned(x, y, w);

export const VESSAMER = (panel) => {
  const W = 360, H = 200, h2 = 172, wide = (...p) => panel(W, ...p), half = (...p) => panel(h2, ...p);
  return [
    { id: 'v-open', at: 1001, title: 'Vessamer', opening: true, page: [
      { cap: 'Vessamer. It rains here with the sun out, and everything smells of something.', draw: () => wide(bands(W, H, ['#5f9a8e', '#a9cfa4', '#f0e3a8'], 5), dot(292, 46, 22, '#fff6cf'), hill(W, H, 112, 26, '#5f9a78', 8), hill(W, H, 124, 12, '#3b7560', 3), water(W, 138, 62), at(176, 146, 1.06, palace(1)), at(176, 150, 1.06, `<g opacity=".22" transform="scale(1 -.5)">${palace(1)}</g>`), roots(18, 204, 0.9), roots(344, 206, 1.05), frond(60, 210, 0.66, 14), frond(306, 212, 0.6, -16), rain(W, H, 34, '#fffbe0', 6, 2)) },
      { half: 1, cap: 'Somebody was standing in the river. Quite high up.', draw: () => half(bands(h2, H, ['#6fa894', '#b9d6a4']), hill(h2, H, 128, 18, '#4a866c', 4), water(h2, 150, 50), at(84, 176, 1.12, stilts()), at(30, 160, 0.5, stilts('#24453d')), frond(150, 210, 0.8, -8), rain(h2, H, 20, '#fffbe0', 9, 2)) },
      { half: 1, say: 'You smell of smoke. Thatch smoke. Turn around.', who: 'Queen Oriande', draw: () => half(bands(h2, H, ['#234a40', '#3f7468', '#7fb5a4']), l('M20 0Q30 90 20 200M150 0Q140 90 152 200', GLASS[0], 3, 0.6), queen(10, 38, 152)) },
      { cap: 'Oriande Vesk makes scents that bring back a day you thought you\'d lost. She sells them by the drop. She doesn\'t sell the way through.', draw: () => wide(box(0, 0, W, H, '#1d3a34'), beam('M120 0H250L330 200H40Z', '#e9efb8', 0.16), [0, 1, 2].map((r) => box(24, 56 + r * 48, 312, 5, '#6b5236') + Array.from({ length: 17 }, (_, i) => at(38 + i * 18, 56 + r * 48, 0.9, bottle(BOT[(i * 3 + r * 5) % 7], 22 + ((i * 7 + r) % 4) * 4))).join('')).join(''), hatch(0, 0, 60, 200, { gap: 7, c: '#000', o: 0.5 }), shape(bram(11, 300, 226, 178), '#0f211d')) }] },
    { id: 'v-market', at: 1200, title: 'A drop of June', page: [
      { cap: 'The market floats. You step from boat to boat, and people cry, laugh or blush with a bottle under their nose.', draw: () => wide(bands(W, H, ['#e0a869', '#f0cf8f', '#f7e8b8']), hill(W, H, 96, 16, '#8aa070', 5), water(W, 104, 96, ['#4a8a7c', '#d9e6b4']), [[70, 150, 1, '#b8443c'], [196, 134, 0.8, '#5f7f9a'], [300, 158, 1.05, '#c08a2c']].map(([x, y, s, c], i) => at(x, y, s, l('M-34 -6V-62M34 -6V-62', '#4b3a2c', 3) + f('M-46 -56L-38 -74H38L46 -56Z', c) + f('M-15 -56L-13 -74H13L15 -56ZM-46 -56L-38 -74H-26L-31 -56Z', '#f1e6c8') + f('M-52 -8H52Q44 12 28 12H-28Q-44 12 -52 -8Z', '#5b4330') + [-22, -8, 8, 22].map((a, k) => at(a, -8, 0.8, bottle(BOT[(i * 2 + k) % 7], 22))).join('') + at(i % 2 ? 26 : -30, -6, 0.44, nobodyIn('#2b3a34')))).join(''), l('M0 182H360', '#2f6a62', 3, 0.5)) },
      { half: 1, say: 'First one\'s free. What did you lose?', who: 'A stallholder', draw: () => half(bands(h2, H, ['#c98a5e', '#ecc68a']), face(SELLER, 8, 36, 156), at(144, 190, 2, bottle('#d98f4e', 30))) },
      { half: 1, cap: 'Onions in butter. Rain on a thatched roof. Somebody humming, out of tune.', draw: () => half(box(0, 0, h2, H, '#6b4a35'), dot(86, 96, 92, '#e9b45f', 0.3), dot(86, 96, 58, '#f6d58f', 0.4), at(86, 158, 1, f('M-46 0V-60Q0 -74 46 -60V0Z', '#3a2a20') + f('M-30 0V-34Q0 -46 30 -34V0Z', '#e8743b') + f('M-16 0Q-18 -22 -6 -30Q0 -14 8 -26Q18 -14 14 0Z', '#ffd98c') + f('M-20 -60H20L16 -84H-16Z', '#20242b') + l('M-24 -86H24', '#3a4048', 5) + l('M-8 -92q-6 -10 2 -18q6 -8 0 -16M10 -92q-6 -10 2 -18q6 -8 0 -16', '#f4e7c8', 2.4, 0.7)), hatch(0, 0, h2, 50, { gap: 7, o: 0.4 })) },
      { say: 'My mother. She\'s been dead for twenty years.', who: 'Bram', draw: () => wide(bands(W, H, ['#a8694a', '#dd9f66', '#f0cf8f']), water(W, 150, 50, ['#4a7a6c', '#f0d9a0']), bust(11, 'sad', 100, 20, 160), f('M0 0H50Q34 90 66 200H0ZM360 0H310Q326 90 296 200H360Z', K, 0.75), hatch(40, 10, 40, 170, { gap: 6 })) }] },
    { id: 'v-stilts', at: 1400, title: 'The night crossing', page: [
      { cap: 'The stilt archers only shoot what they can smell. So the river people taught him a trick.', draw: () => wide(bands(W, H, ['#0e1d26', '#1a3a40', '#2f5f5c']), moon(66, 40, 14, '#e6f0d9'), hill(W, H, 116, 20, '#15302f', 6), water(W, 134, 66, ['#17393b', '#6fa9a0']), [[214, 150, 0.78], [272, 144, 0.62], [322, 156, 0.86]].map(([x, y, s]) => at(x, y, s, stilts('#0b1417', '#9db5a8'))).join(''), at(98, 172, 0.9, f('M-60 -10Q0 6 60 -10Q44 14 0 14Q-44 14 -60 -10Z', K) + f('M-34 -8Q-30 -34 -4 -34Q24 -34 26 -8Z', K)), fogBank(W, 200, 330, '#7fa39c', 8)) },
      { half: 1, cap: 'Mud, mint and three-day-old fish.', draw: () => half(box(0, 0, h2, H, '#1a2f2c'), bust(11, 'shock', 10, 34, 152), f('M44 150Q60 120 86 128Q118 118 134 154L128 176Q90 190 52 176Z', '#4a3d2a', 0.9), f('M50 84l16 -6l4 10l-18 6ZM104 92l18 -4l2 9l-16 4Z', '#4a3d2a', 0.85), frond(24, 214, 0.7, 24, '#2f6b50')) },
      { half: 1, say: 'Nobody there. Only a dead fish. A big one.', who: 'An archer', draw: () => half(bands(h2, H, ['#12252c', '#25484a']), at(70, 252, 1.7, stilts('#0b1417')), moon(140, 34, 10, '#e6f0d9')) },
      { cap: 'He was the first king ever to enter Vessamer as a fish.', draw: () => wide(bands(W, H, ['#31606a', '#8fae96', '#eec98a']), at(230, 140, 0.8, palace(1, true)), water(W, 146, 54, ['#2f5f5c', '#f0d08a']), f('M0 200V150Q60 140 110 162L150 200Z', '#233a30'), bram(11, 70, 182, 130, { mood: 'wink' }), l('M52 186q-8 8 -4 12M88 188q6 6 2 12', '#6fa9a0', 2.4), frond(0, 214, 0.9, 10)) }] },
    { id: 'v-shelf', at: 1600, title: 'Four thousand tries', page: [
      { cap: 'Under the biggest dome she kept a room nobody was shown. Every bottle in it had the same label.', draw: () => wide(box(0, 0, W, H, '#162c28'), beam('M150 0H220L280 200H90Z', '#e9efb8', 0.18), Array.from({ length: 5 }, (_, r) => box(0, 40 + r * 38, 128, 4, '#5b4330') + box(232, 40 + r * 38, 128, 4, '#5b4330') + Array.from({ length: 9 }, (_, i) => at(10 + i * 14, 40 + r * 38, 0.72, bottle('#b9a57a', 24 + ((i + r) % 3) * 5)) + at(242 + i * 14, 40 + r * 38, 0.72, bottle('#b9a57a', 24 + ((i * 2 + r) % 3) * 5))).join('')).join(''), shape(bram(11, 180, 206, 128), '#0c1916')) },
      { half: 1, cap: 'WRONG. WRONG. WRONG. WRONG.', draw: () => half(box(0, 0, h2, H, '#1c3530'), box(0, 176, h2, 24, '#5b4330'), [[42, 3.6], [90, 4.1], [138, 3.4]].map(([x, s], i) => at(x, 177, s, bottle(['#b98f4e', '#a88a5a', '#c09a62'][i], 34)) + at(x, 140, 1, f('M-19 -10H19V10H-19Z', '#efe6cd') + `<text y="4.500" text-anchor="middle" font-family="Georgia, serif" font-style="italic" font-size="11" fill="#5a2f2f">wrong</text>`, ` rotate(${[-4, 2, 5][i]})`)).join('')) },
      { half: 1, say: 'I dream of a smell. I wake up before I know what it is.', who: 'Queen Oriande', draw: () => half(bands(h2, H, ['#14302b', '#27564a']), beam('M172 0L172 90L40 200L0 200Z', '#e9efb8', 0.14), queen(8, 40, 156, { eyes: 'tired', brow: undefined })) },
      { say: 'Then I smelled it on you, and I hated you for it.', who: 'Queen Oriande', draw: () => wide(bands(W, H, ['#183833', '#336557', '#6fa58e']), l('M60 0Q90 100 60 200M180 0V200M300 0Q270 100 300 200M0 60Q180 90 360 60', GLASS[0], 3, 0.4), queen(24, 46, 140, { brow: 'hard' }), bust(11, 'think', 214, 34, 140, { flip: true })) }] },
    { id: 'v-basket', at: 1800, title: 'The gardener remembers', page: [
      { cap: 'The oldest man in the palace had looked after the orchids under three queens. He waited until she was out of the room.', draw: () => wide(bands(W, H, ['#4f8f7c', '#a4cba2', '#eae6b4']), l('M20 0Q60 80 40 200M340 0Q300 80 322 200M180 0V60M0 50Q180 80 360 50', GLASS[2], 4, 0.6), Array.from({ length: 11 }, (_, i) => { const x = 14 + i * 34, y = 172 - (i % 3) * 15; return l(`M${x} 200Q${x - 6} ${y + 16} ${x} ${y}`, LEAF[1], 3) + at(x, y, 1.05, orchid(1)); }).join(''), bram(11, 246, 206, 142), at(120, 204, 1, nobodyOld())) },
      { half: 1, say: 'The old queen\'s baby lived one night. In the morning there was a baby again.', who: 'The gardener', draw: () => half(bands(h2, H, ['#6fa58e', '#cfe0b0']), face(GARDENER, 8, 36, 156)) },
      { half: 1, cap: 'She came in a roofer\'s basket, wrapped in straw.', draw: () => half(box(0, 0, h2, H, '#22302c'), beam('M50 0H122L150 200H20Z', '#f3e3a4', 0.3), at(86, 158, 1.24, f('M-52 -30Q-46 14 0 14Q46 14 52 -30Z', '#9a7146') + l('M-50 -22H50M-46 -10H46M-38 2H38M-34 -28L-26 10M-12 -30L-8 13M12 -30L8 13M34 -28L26 10', '#5b4024', 2) + l('M-46 -30Q0 -112 46 -30', '#7a5733', 5) + Array.from({ length: 22 }, (_, i) => l(`M${-48 + i * 4.6} -28l${(i % 5) * 3 - 6} ${-10 - (i % 4) * 4}`, i % 2 ? '#e0bf74' : '#b39257', 2.6)).join('') + dot(0, -40, 13, '#a97350') + f('M-15 -36Q-16 -58 0 -58Q16 -58 15 -36Q10 -50 0 -50Q-10 -50 -15 -36Z', '#f1ead8') + l('M-6 -39q2 2 4 0M3 -39q2 2 4 0M-2 -33q2 1.500 4 0', K, 1.3))) },
      { say: 'She knows. She\'s never told anybody. Neither have I, until you walked in smelling like that basket.', who: 'The gardener', draw: () => wide(bands(W, H, ['#3b6f62', '#7fae92', '#d3dba4']), l('M0 40Q180 74 360 40M250 0Q240 90 262 200', GLASS[2], 4, 0.5), face(GARDENER, 20, 44, 138), shape(at(286, 200, 1.18, f('M-20 0Q-28 -56 -12 -78Q0 -88 12 -78Q28 -56 20 0Z') + dot(0, -94, 12) + dot(0, -110, 8) + dot(-9, -106, 5) + dot(9, -106, 5)), '#17332c'), hatch(230, 150, 120, 46, { gap: 7 })) }] },
    { id: 'v-smoke', at: 2000, title: 'Smoke', page: [
      { cap: 'He\'d carried a handful of the old roof with him for luck. He put it in a dish and lit it.', draw: () => wide(box(0, 0, W, H, '#152b27'), dot(180, 120, 100, '#e9a94d', 0.14), dot(180, 128, 60, '#f3c56f', 0.18), at(180, 168, 1, f('M-50 -14H50Q42 10 0 10Q-42 10 -50 -14Z', '#8a8f8a') + f('M10 -14H50Q42 10 0 10Q20 0 10 -14Z', '#575d5a') + Array.from({ length: 17 }, (_, i) => l(`M${-34 + i * 4.2} -14l${(i % 5) * 4 - 8} ${-10 - (i % 3) * 5}`, i % 2 ? '#e0bf74' : '#a9803f', 2.8)).join('') + `<g class="ink-flame">${f('M-12 -18Q-16 -34 -4 -46Q-4 -34 4 -40Q14 -28 8 -18Z', '#f0903a')}${f('M-5 -18Q-6 -28 1 -32Q6 -24 4 -18Z', '#ffe39a')}</g>` + l('M-4 -50Q-26 -76 0 -98T-6 -160M10 -48Q30 -80 10 -104T22 -160', '#c9d2cc', 5, 0.35)), bust(11, 'cool', -10, 84, 104), queen(248, 74, 110, { eyes: 'closed', brow: undefined })) },
      { half: 1, say: 'There it is.', who: 'Queen Oriande', draw: () => half(bands(h2, H, ['#4a3a34', '#a8704a', '#e9b872']), queen(8, 38, 156, { eyes: 'closed', brow: undefined }), l('M70 142q-3 9 0 17M102 142q3 9 0 17', '#d9eef0', 3.2), l('M0 120Q40 90 20 40M172 140Q140 90 160 30', '#f1e6d0', 5, 0.3)) },
      { half: 1, cap: 'She wrote one word on the label herself. It wasn\'t "wrong".', draw: () => half(box(0, 0, h2, H, '#1c3530'), dot(86, 100, 84, '#e9efb8', 0.14), box(0, 178, h2, 22, '#5b4330'), at(86, 179, 5, bottle('#d9a24a', 32)), at(86, 128, 1.3, f('M-26 -12H26V12H-26Z', '#efe6cd') + `<text y="5.500" text-anchor="middle" font-family="Georgia, serif" font-style="italic" font-size="15" fill="#2c4a3f">home</text>`, ' rotate(-3)')) },
      { move: 1, say: 'My family has kept this for three hundred years. It\'s one move from one game. Nobody ever told us which.', who: 'Queen Oriande', draw: () => wide(bands(W, H, ['#3f7468', '#8fbf9f', '#f0e3a8']), at(270, 150, 0.6, palace(1)), water(W, 152, 48, ['#3b7a6c', '#e6e6b0']), at(110, 100, 1, f('M-70 -56H66L72 60L-64 66Z', '#f0e6c8') + f('M-70 -56H66L68 -20L-68 -14Z', '#ddcfa8') + l('M-70 -56H66L72 60L-64 66ZM-68 -14L68 -20', '#6d5c3c', 1.8) + `<text x="2" y="34" text-anchor="middle" font-family="Georgia, serif" font-size="40" font-weight="700" fill="#2b2b33">1. d4</text>`, ' rotate(-5)'), at(312, 206, 0.9, orchid(1)), frond(350, 214, 0.8, -12)) }] },
  ];
};
function nobodyIn(c) { return f('M-22 0L-18 -62Q0 -78 18 -62L22 0Z', c) + dot(0, -82, 13, c); }
function nobodyOld() { return f('M-24 0L-20 -66Q-14 -92 14 -90Q28 -84 24 0Z', '#41503a') + dot(20, -98, 13, '#5f4029') + f('M-2 -102Q18 -122 44 -102Q22 -96 -2 -102Z', '#cdb77c') + l('M22 -70L46 -40L46 0', '#5b4330', 3.4); }

/** The road through Vessamer. One palette per time of day; the palace gets closer as you go. */
const day = (id, night, light, sky, far, ground) => ({ id: `delta-${id}`, kind: 'delta', air: 'delta', night, light, sky, far, ground, bed: night ? '#0f1f20' : '#1f3129', rim: night ? '#0a1516' : '#14221d' });
export const WORLDS = [
  day('sun', false, [306, 116, 18, '#fff6cf'], ['#4f8f94', '#9fcab0', '#f0e6b0'], ['#6fa890', '#4a8570'], ['#4a8a66', '#3b7357', '#2d5c48', '#1f4337']),
  day('gold', false, [90, 134, 24, '#ffe0a0'], ['#4a5f6d', '#c08a62', '#f0cf8a'], ['#8f9a6a', '#66794f'], ['#6b8048', '#566c40', '#425636', '#2d3f2b']),
  day('rain', false, [200, 100, 14, '#dfeae0'], ['#38565c', '#6f9490', '#b4c8b4'], ['#5f8a80', '#437064'], ['#3f7560', '#336352', '#274f44', '#1b3a34']),
  day('violet', false, [320, 138, 20, '#ffcfd0'], ['#2f2c4f', '#8a5f86', '#e0a9a4'], ['#6f6286', '#4f4c6e'], ['#4a5f66', '#3b4f58', '#2c3f49', '#1e2e37']),
  day('night', true, [84, 98, 13, '#e6f0d9'], ['#07131a', '#123038', '#2b5a5a'], ['#1f4a4a', '#173a3c'], ['#1f4a44', '#183c39', '#12302f', '#0d2425']),
];
const P = (s) => s.trim().split('\n').map((x) => x.split(' | '));
export const PLACES = P(`
The Wet Gate | It has no doors. The river is the door.
Frog Stairs | Two hundred steps, and somebody on every one of them.
The Drowned Orchard | They pick the plums by boat.
Mother Quay | Everyone in Vessamer learned to swim here, usually by accident.
The Rope Ferry | One old man, one rope, no hurry at all.
Lantern Reeds | They hang lamps so the herons can find their way home.
The Honey Barges | You can hear them before you see them.
Clove Landing | Your coat will smell of it until spring.
The Leaning Shrine | It has leaned for a century. They've stopped worrying and started leaning too.
The Drop Market | Memories by the drop. No refunds.
Eel Court | A courtroom on a raft. Quarrels are kept short, because it leaks.
The Green Tunnel | Four miles without a sky.
Midwife's Bend | Half the kingdom was born in this boat.
The Pepper Sheds | Hold your breath. Everyone does.
Stork Hill | The only hill in Vessamer. It's eleven feet high and they're very proud of it.
The Bottle Works | Nine glassblowers, and one apprentice who hiccups.
Tamarind Lock | The gate goes up at dawn, if the keeper is in the mood.
The Wading School | Stilts for beginners. The river is full of beginners.
The Quiet Reach | Even the frogs lower their voices here.
The Night Crossing | You got over it as a fish. Nobody needs to know.
The Weir | Nets, baskets and an argument about whose eel that is.
Moss Theatre | The seats grow back every year.
The Fever Garden | One of these flowers cures everything. They've lost the label.
Ladle Island | One kitchen, forty boats waiting for lunch.
The Heron Post | Letters go by heron. They arrive wet, but they arrive.
The Vanilla Loft | The guards here are always in a good mood.
Ink Water | So dark that you can't see the oar in it.
The Moth Mills | They spin at night, and only by lamplight.
The Listening Bridge | Say it at one end and they'll hear it at the other.
The Secret Shelf | Four thousand bottles, and one word on all of them.
Saffron Steps | Worth more than the people standing on them, as the people will tell you.
The Paper Boats | One for every person they've lost. They float for longer than you'd think.
The Mask Maker | Yours would be crooked too, if you'd worn it for a year.
Turtle Causeway | Wait for it to move.
The Balm House | They rub your feet and ask for no names.
Seven Oars | An inn. The eighth is over the door, broken.
The Drying Lines | A mile of petals pegged out like washing.
The Blind Nose | The best perfumer in the city has never seen a flower.
Copper Still | It has been dripping into the same jar since her grandmother's day.
The Orchid Beds | Three queens, and one gardener for all of them.
The Glass Moorings | From here you can see the palace breathing.
Condensation Row | It rains indoors, at four, every day.
The Warm Cellar | They keep the winter plants here, and tell them stories.
Pollen Yard | The archers train here. Nobody sneezes twice.
The Covered Bridge | Glass over you and glass under you. Walk softly.
The Tasting Room | You taste things with your nose. It takes a while to get used to it.
The Seed Vault | One of everything that ever flowered.
The Queen's Landing | No boat but hers has tied up here in ten years. Until now.
The Great Dome | Two hundred years old, and one cracked pane.
The Glasswort Palace | She opened the door herself.`);
export const LAND = { name: 'Vessamer', queen: 'Queen Oriande Vesk', worlds: WORLDS, places: PLACES, seat: palace, seatW: 128, home: 'The palace', kind: 'delta' };

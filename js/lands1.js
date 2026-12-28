// Made by tools/lands.py from the lands folder: change the files there, not this one.
import { K, at, bands, beam, box, bram, bust, candle, chair, dot, envelope, f, face, fogBank, hatch, hill, home, l, moon, nobody, pines, rain, rng, shape, table } from './ink.js';

export const LAND2 = (() => {
// The second land: Vessamer, a warm river delta that sells memories by the drop. Queen Oriande Vesk, the Perfumer.

const LEAF = ['#4f8f63', '#2c5c48', '#1b3d35'], GLASS = ['#bfe0cf', '#7fb5a4', '#3f7468'], PETAL = ['#f4ecf2', '#c9a9cf', '#8a4f8f'];
const ORIANDE = { skin: 4, hair: 'updo', tint: 'black', soft: 1, brow: 'sly', chest: ['doublet', ['#2f5a48', '#1f3f34'], ['#e9dff0', '#b993c4']] };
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
function palace(k = 1, lit = false) {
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

const VESSAMER = (panel) => {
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
      { say: 'She knows. She\'s never told anybody. Neither have I, until you walked in smelling like that basket.', who: 'The gardener', draw: () => wide(bands(W, H, ['#3b6f62', '#7fae92', '#d3dba4']), l('M0 40Q180 74 360 40M250 0Q240 90 262 200', GLASS[2], 4, 0.5), face(GARDENER, 20, 44, 138), shape(at(286, 200, 1.18, f('M-20 0Q-28 -56 -12 -78Q0 -88 12 -78Q28 -56 20 0Z') + dot(0, -94, 12, '#17332c') + dot(0, -110, 8, '#17332c') + dot(-9, -106, 5, '#17332c') + dot(9, -106, 5, '#17332c')), '#17332c'), hatch(230, 150, 120, 46, { gap: 7 })) }] },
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
const WORLDS = [
  day('sun', false, [306, 116, 18, '#fff6cf'], ['#4f8f94', '#9fcab0', '#f0e6b0'], ['#6fa890', '#4a8570'], ['#4a8a66', '#3b7357', '#2d5c48', '#1f4337']),
  day('gold', false, [90, 134, 24, '#ffe0a0'], ['#4a5f6d', '#c08a62', '#f0cf8a'], ['#8f9a6a', '#66794f'], ['#6b8048', '#566c40', '#425636', '#2d3f2b']),
  day('rain', false, [200, 100, 14, '#dfeae0'], ['#38565c', '#6f9490', '#b4c8b4'], ['#5f8a80', '#437064'], ['#3f7560', '#336352', '#274f44', '#1b3a34']),
  day('violet', false, [320, 138, 20, '#ffcfd0'], ['#2f2c4f', '#8a5f86', '#e0a9a4'], ['#6f6286', '#4f4c6e'], ['#4a5f66', '#3b4f58', '#2c3f49', '#1e2e37']),
  day('night', true, [84, 98, 13, '#e6f0d9'], ['#07131a', '#123038', '#2b5a5a'], ['#1f4a4a', '#173a3c'], ['#1f4a44', '#183c39', '#12302f', '#0d2425']),
];
const P = (s) => s.trim().split('\n').map((x) => x.split(' | '));
const PLACES = P(`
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
const LAND = { name: 'Vessamer', queen: 'Queen Oriande Vesk', worlds: WORLDS, places: PLACES, seat: palace, seatW: 128, home: 'The palace', kind: 'delta' };

return { LAND, STORY: VESSAMER };
})();

export const LAND3 = (() => {
// The third land: Corrow, high meadow and red clay, where everybody owns exactly the same. King Hask Duller, the Even.

const CLAY = ['#d08a62', '#a85a3c', '#6e3626'], CREAM = ['#f3e6cb', '#d9c29a', '#a98d63'], MEAD = ['#a9b56a', '#7f9150', '#55683c'];
const HASK = { skin: 1, hair: 'tonsure', tint: 'grey', beard: 'short', brow: 'hard', chest: ['tunic', ['#a2694c', '#7c4a35'], ['#d9c29a', '#a98d63']] };
const CLERK = { skin: 2, hair: 'bob', tint: 'brown', soft: 1, specs: 1, chest: ['tunic', ['#a2694c', '#7c4a35'], ['#d9c29a', '#a98d63']] };
const NEW_MOTHER = { skin: 0, hair: 'bun', tint: 'fair', soft: 1, eyes: 'tired', chest: ['tunic', ['#a2694c', '#7c4a35'], ['#d9c29a', '#a98d63']] };

/** The banner: two equal bars, clay on cream. */
const flag = (x, y, s = 1) => at(x, y, s, l('M0 0V-22', '#3a2a22', 1.6) + f('M0 -22H17V-10H0Z', CREAM[0]) + box(2.6, -19.6, 11.8, 2.6, CLAY[1]) + box(2.6, -15, 11.8, 2.6, CLAY[1]));
/** One tower of Levelstone. They are all this one. x = middle, foot at y. */
const tower = (x, y, w, t, lit) => {
  const b = w / 4; let o = box(x - w / 2, y - t, w, t, CREAM[1]) + box(x + w * 0.16, y - t, w * 0.34, t, CREAM[2]), j = '';
  for (let q = y - b * 0.62, r = 0; q > y - t; q -= b * 0.62, r++) { j += `M${(x - w / 2).toFixed(1)} ${q.toFixed(1)}h${w}`; for (let i = r % 2 ? 0.5 : 1; i < 4; i++) j += `M${(x - w / 2 + i * b).toFixed(1)} ${q.toFixed(1)}v${(b * 0.62).toFixed(1)}`; }
  o += l(j, '#8f7450', Math.max(0.35, w * 0.018), 0.65) + box(x - w * 0.56, y - t - w * 0.12, w * 1.12, w * 0.14, CLAY[1]);
  for (const i of [-1.5, -0.5, 0.5, 1.5]) o += box(x + i * w * 0.29 - w * 0.09, y - t - w * 0.28, w * 0.18, w * 0.17, i < 0.6 ? CREAM[0] : CREAM[1]);
  for (const d of [-0.2, 0.2]) o += box(x + d * w - w * 0.055, y - t * 0.72, w * 0.11, w * 0.24, lit ? '#ffd98c' : '#4a3026');
  return o;
};
/** Levelstone: k = 0 (a square on the hill) to 1 (at the gate). The same wall, the same towers, the same flags. */
function fort(k = 1, lit = false) {
  const wall = (x0, x1) => { let o = box(x0, -30, x1 - x0, 30, CREAM[1]) + box(x0, -33, x1 - x0, 4, CLAY[1]), j = ''; for (let r = 0; r < 6; r++) j += `M${x0} ${-r * 5}H${x1}`; for (let r = 0; r < 6; r++) for (let x = x0 + (r % 2 ? 4 : 8); x < x1; x += 8) j += `M${x} ${-r * 5}v-5`; return o + l(j, '#8f7450', 0.5, 0.6); };
  return wall(-96, -10) + wall(10, 96) + box(-12, -30, 24, 30, CREAM[1]) + f('M-7 0V-20H7V0Z', '#3a221a') + l('M-3.500 0V-20M0 0V-20M3.500 0V-20M-7 -7H7M-7 -14H7', '#7a5a44', 0.8)
    + [-92, -46, 46, 92].map((x) => tower(x, 0, 24, 52, lit)).join('') + (k > 0.3 ? tower(-14, -30, 16, 32, lit) + tower(14, -30, 16, 32, lit) : box(-20, -58, 40, 28, CREAM[2]))
    + (k > 0.6 ? [-92, -46, 46, 92].map((x) => flag(x, -55, 0.95)).join('') : '');
}
/** A cow with the only bell in the field. */
const cow = (c = '#7c4030', bell) => f('M-26 0V-14Q-30 -34 -22 -38H16Q24 -40 28 -46L40 -44L44 -34L34 -28Q28 -14 22 -12V0H17V-11H-18L-20 0Z', c) + f('M-14 -38H4Q6 -26 -4 -24Q-14 -26 -14 -38Z', '#efe0c6') + l('M29 -46l-4 -5M37 -45l4 -6', '#efe0c6', 2) + l('M-26 -34q-6 8 -4 18', c, 2) + (bell ? f('M24 -27l7 1l-1 9h-7Z', '#d9ae4e') + dot(26.5, -16, 1.6, '#8a6a2c') : '');
/** A foot soldier of Corrow: the same pack, the same pole, the same everything. */
const soldier = (c = K, hi = CLAY[1]) => f('M-10 0L-7 -36L-13 -66Q-8 -80 4 -78Q14 -76 13 -62L10 -36L13 0H6L1 -32L-3 0Z', c) + dot(3, -89, 9, c) + f('M-7 -92H14L10 -99H-3Z', hi) + f('M-29 -76H-11V-44H-29Z', hi) + box(-29, -64, 18, 3.4, CREAM[0]) + box(-29, -57, 18, 3.4, CREAM[0]) + l('M14 -112V0', '#5a4030', 2.8) + l('M4 -66L15 -56', c, 4.4);
/** Cumulus: flat below, piled above. */
const cloud = (x, y, s, c = '#fdf5e2', lo = '#d8cbb4') => at(x, y, s, f('M-60 0Q-74 -16 -52 -22Q-50 -44 -24 -40Q-10 -62 14 -48Q38 -56 42 -32Q66 -32 62 -10Q66 0 52 0Z', c) + f('M-60 0Q-68 -8 -60 -14Q-30 -4 0 -10Q34 -2 63 -12Q66 0 52 0Z', lo));
const scales = (tip = 0, a = '', b = '') => l('M0 0V-92', '#4a3226', 5) + f('M-22 0H22L14 -7H-14Z', '#4a3226') + `<g transform="rotate(${tip} 0 -90)">${l('M-56 -90H56', '#4a3226', 4)}</g>` + [[-1, a], [1, b]].map(([s, g]) => { const r = (tip * Math.PI) / 180, x = s * 56 * Math.cos(r), y = -90 + s * 56 * Math.sin(r); return l(`M${x} ${y}l-18 44M${x} ${y}l18 44`, '#4a3226', 1.6) + f(`M${x - 24} ${y + 44}H${x + 24}Q${x + 14} ${y + 56} ${x} ${y + 56}Q${x - 14} ${y + 56} ${x - 24} ${y + 44}Z`, '#8a5a40') + at(x, y + 44, 1, g); }).join('') + dot(0, -92, 5, '#d9ae4e');
const cottage = (c = CREAM[0]) => box(-20, -24, 40, 24, c) + box(6, -24, 14, 24, CREAM[1]) + f('M-25 -23L0 -46L25 -23Z', CLAY[1]) + f('M0 -46L25 -23H8Z', CLAY[2]) + box(-14, -17, 8, 9, '#4a3026') + box(1, -15, 9, 15, '#4a3026') + box(9, -44, 5, 12, CLAY[2]);
const row = (n, x0, dx, y, s) => Array.from({ length: n }, (_, i) => at(x0 + i * dx, y, s, cottage())).join('');
/** The wooden horse. */
const toy = (s = 1) => at(0, 0, s, f('M-34 -10Q0 6 34 -10L36 -5Q0 14 -36 -5Z', '#7a3f28') + f('M-22 -8L-18 -30Q-26 -34 -24 -44L-14 -46H8L16 -66L20 -74L25 -66L36 -56L32 -49L24 -52L20 -34L22 -8H15L11 -27H-9L-14 -8Z', '#c08048') + f('M8 -46L16 -66L20 -74L21 -64L14 -46L11 -27H4Z', '#93582f') + l('M18 -67Q8 -62 7 -48M-24 -43Q-34 -36 -31 -20', '#3a2018', 4) + dot(26, -61, 1.7, '#1d1410') + f('M-12 -47H2L0 -33H-10Z', '#a33c37') + l('M-6 -46V-34', '#e6bf6c', 1.6));
const meadow = (w, y, c = MEAD, seed = 3) => { const R = rng(seed); let a = '', b = ''; for (let i = 0; i < 70; i++) { const x = R() * w, q = y + 6 + R() * (200 - y), t = 4 + R() * 8; (i % 9 ? (a += `M${x.toFixed(0)} ${q.toFixed(0)}l${(t * 0.4).toFixed(1)} ${(-t).toFixed(1)}`) : (b += `M${x.toFixed(0)} ${q.toFixed(0)}v.1`)); } return hill(w, 200, y, 8, c[1], seed) + l(a, c[0], 1.3, 0.8) + l(b, '#c4452f', 4); };
const small = (t, x, y, s = 11, c = '#4a3226', extra = '') => `<text x="${x}" y="${y}" font-family="Georgia, serif" font-size="${s}" fill="${c}"${extra}>${t}</text>`;

const CORROW = (panel) => {
  const W = 360, H = 200, h2 = 172, wide = (...p) => panel(W, ...p), half = (...p) => panel(h2, ...p);
  const sky = ['#6f9cb4', '#a9c6c4', '#efe2bd'];
  return [
    { id: 'c-open', at: 2001, title: 'Corrow', opening: true, page: [
      { cap: 'Corrow. Every house is as wide as the next one, every hedge is as high, and the clouds take turns.', draw: () => wide(bands(W, H, sky, 5), cloud(86, 62, 0.8), cloud(262, 44, 1), cloud(350, 82, 0.6), hill(W, H, 120, 14, '#8fa36a', 4), at(214, 126, 0.86, fort(1)), hill(W, H, 132, 8, MEAD[1], 8), f('M40 200Q120 158 190 150Q210 144 214 128L220 128Q218 148 204 156Q150 172 108 200Z', CLAY[1]), row(5, 24, 28, 152, 0.5), f('M0 170Q90 150 180 172T360 168V200H0Z', K, 0.16), at(292, 190, 0.9, cow('#7c4030', true)), at(46, 196, 0.7, cow('#8f4d38'))) },
      { half: 1, cap: 'The border post had no guards. It had a pair of scales.', draw: () => half(bands(h2, H, ['#8fb2b8', '#e8dcb8']), cloud(120, 50, 0.6), hill(h2, H, 150, 8, MEAD[1], 5), at(86, 180, 0.94, scales(9, at(0, 0, 0.3, nobodyPack()), at(0, 0, 0.42, crownish())))) },
      { half: 1, say: 'You weigh more than one man should.', who: 'King Hask', draw: () => half(bands(h2, H, ['#b06a4a', '#d9a274', '#efd3a2']), box(0, 52, h2, 7, CLAY[2], 0.4), box(0, 128, h2, 7, CLAY[2], 0.4), face(HASK, 8, 36, 156)) },
      { cap: 'His soldiers all carry the same load, stone for stone. So does the king. He\'d never lost a war, because nobody could work out who to aim at.', draw: () => wide(bands(W, H, ['#c98660', '#e8b98a', '#f6e2ba']), cloud(300, 54, 0.8, '#fbe9cc', '#d9b48f'), hill(W, H, 158, 6, CLAY[2], 3), Array.from({ length: 8 }, (_, i) => at(38 + i * 44, 186, 1.12, soldier(K, i === 5 ? '#a85a3c' : '#a85a3c'))).join(''), box(0, 186, W, 14, '#3f2118')) }] },
    { id: 'c-count', at: 2200, title: 'Forty-one things', page: [
      { cap: 'Everybody in Corrow owns forty-one things. Not forty. Not forty-two. A clerk came to count Bram\'s.', draw: () => wide(box(0, 0, W, H, '#e2cda6'), Array.from({ length: 41 }, (_, i) => { const x = 24 + (i % 14) * 24, y = 40 + Math.floor(i / 14) * 34; return at(x, y, 0.8, THINGS[i % THINGS.length]); }).join(''), box(0, 142, W, 58, '#8a5a40'), box(0, 142, W, 4, '#b88460'), at(46, 184, 1, f('M-26 0H26V-8H-26Z', '#efe6cd') + f('M-26 -8L-22 -14H30L26 -8Z', '#d9c9a0')), small('forty-two?', 268, 178, 20, '#f3e6cb', ' font-style="italic"')) },
      { half: 1, say: 'A chess set is one thing. We argued about that for nine years.', who: 'The clerk', draw: () => half(bands(h2, H, ['#8f5a42', '#c08a66']), face(CLERK, 8, 34, 156), at(140, 188, 1, f('M-24 -34H22V2H-24Z', '#efe6cd') + l('M-18 -26H14M-18 -19H16M-18 -12H10M-18 -5H14', '#6e3626', 1.6))) },
      { half: 1, say: 'And if I need one more?', who: 'Bram', draw: () => half(bands(h2, H, ['#6f8f8a', '#c9cfa8']), bust(11, 'think', 8, 32, 156)) },
      { cap: 'A woman down the lane had been given a cradle that morning. So she was carrying a chair back to the store. She had two chairs. Now she had one, and nobody could come to see the baby and sit down.', draw: () => wide(bands(W, H, ['#5f7f8f', '#a9b9a6', '#e6cf9c']), row(6, 26, 62, 128, 1.15), box(0, 128, W, 72, CLAY[1]), l('M0 146H360M0 172H360', CLAY[2], 1.4, 0.6), face(NEW_MOTHER, 30, 62, 116), at(214, 190, 1.5, chairDown())) }] },
    { id: 'c-mirror', at: 2400, title: 'A drawing of your city', page: [
      { cap: 'Hask had a drawing brought in. It was Bram\'s own city, seen from the hill. It was a good drawing. It hid nothing.', draw: () => wide(box(0, 0, W, H, '#6b3b2b'), f('M36 14H324V178H36Z', '#efe0bd'), f('M36 14H324V20H36ZM36 172H324V178H36Z', '#a98d63'), home(50, 180, 142, 0.72), Array.from({ length: 13 }, (_, i) => at(56 + i * 21, 164 + (i % 3) * 3, 0.36 + (i % 4) * 0.03, cottage('#d9c9a0'))).join(''), hatch(44, 128, 270, 36, { gap: 7, o: 0.2 })) },
      { half: 1, say: 'Who lives in the big ones?', who: 'King Hask', draw: () => half(bands(h2, H, ['#8f4d38', '#c98660']), face(HASK, 6, 34, 158)) },
      { half: 1, cap: 'Bram knew them all. The Tallers, the Moss family, old Verrin with his clocks.', draw: () => half(bands(h2, H, ['#6f8f8a', '#c9cfa8']), bust(11, 'happy', 8, 32, 156)) },
      { say: 'And who lives in the small ones?', who: 'King Hask', draw: () => wide(bands(W, H, ['#4a2a20', '#7c4030']), beam('M130 0H230L290 200H70Z', '#f3d594', 0.16), Array.from({ length: 9 }, (_, i) => at(28 + i * 38, 176, 0.72, cottage('#b99a72'))).join(''), box(0, 176, W, 24, '#2c1812'), bust(11, 'sad', 124, 34, 118)) }] },
    { id: 'c-march', at: 2600, title: 'The same load', page: [
      { cap: 'On the last day of every month the army walks to the far hedge and back. The king walks in the ninth row.', draw: () => wide(bands(W, H, ['#55788a', '#8fa9a4', '#d9c9a0']), cloud(70, 60, 1), cloud(236, 40, 0.9), meadow(W, 124), f('M0 168Q120 138 250 140T360 122V140Q260 156 180 170T40 200H0Z', CLAY[1]), Array.from({ length: 9 }, (_, i) => at(30 + i * 38, 178 - i * 5.6, 0.72 - i * 0.045, soldier())).join('')) },
      { half: 1, cap: 'He was sixty-eight. By the second mile he was in the twelfth row, and nobody looked round. Helping him would have been a favour.', draw: () => half(bands(h2, H, ['#7f95a0', '#c9c2a0']), hill(h2, H, 166, 6, CLAY[2], 3), at(150, 176, 0.72, soldier('#2b2320')), at(122, 178, 0.8, soldier('#2b2320')), at(48, 188, 1.12, `<g transform="rotate(16)">${soldier(K, '#c06a46')}</g>`)) },
      { half: 1, cap: 'Bram took one strap.', draw: () => half(bands(h2, H, ['#c98660', '#efcf9c']), f('M-4 200V120Q40 96 70 112L84 200Z', '#7c4a35'), f('M90 200L104 108Q140 92 176 118V200Z', '#2f4a5c'), f('M50 84H122V148H50Z', '#a85a3c'), box(50, 104, 72, 8, CREAM[0]), box(50, 122, 72, 8, CREAM[0]), dot(34, 78, 25, '#8c8b88'), f('M34 53A25 25 0 0 1 34 103Q46 78 34 53Z', '#65645f'), dot(146, 74, 26, '#5d3f2a'), f('M120 62L114 26L128 40L146 18L160 38L174 24L172 62Q146 50 120 62Z', '#e2ad4b'), l('M54 86Q40 60 26 104M118 86Q136 62 146 104', '#3a2018', 6), f('M136 92q12 -8 20 2q4 14 -8 20q-14 0 -12 -22Z', '#d9a98a')) },
      { say: 'If you tell anyone, I\'ll have you weighed again.', who: 'King Hask', draw: () => wide(bands(W, H, ['#7c4030', '#c98660', '#f0cf9a']), dot(60, 60, 20, '#fbe3b0'), meadow(W, 170, ['#c08a52', '#7c5a38', '#4a3226'], 6), face(HASK, 26, 46, 128), bust(11, 'wink', 206, 40, 132, { flip: true })) }] },
    { id: 'c-door', at: 2800, title: 'The door without a number', page: [
      { cap: 'Levelstone has two hundred and twelve rooms, all four paces by four. Bram counted two hundred and thirteen doors.', draw: () => wide(box(0, 0, W, H, '#b89468'), f('M0 0H360L220 66H140ZM0 200H360L220 128H140Z', '#8a6a48'), box(140, 66, 80, 62, '#5a3a2a'), [[0, 1], [360, -1]].map(([x, s]) => [[14, 46, 30, 168], [64, 90, 50, 152], [102, 120, 60, 140]].map(([a, b, y0, y1]) => f(`M${x + s * a} ${y0}L${x + s * b} ${y0 + (b - a) * 0.34}V${y1 - (b - a) * 0.4}L${x + s * a} ${y1 + 6}Z`, '#6e3626') + dot(x + s * (a + (b - a) * 0.76), (y0 + y1) / 2 + 4, 2, '#d9ae4e')).join('')).join(''), box(164, 82, 32, 46, '#2b1a14'), l('M164 82H196V128', '#d9ae4e', 1.2, 0.7), at(180, 160, 0.9, candle(1))) },
      { half: 1, cap: 'At night a light went in there. It stayed for an hour.', draw: () => half(box(0, 0, h2, H, '#1d1413'), f('M52 28H120V186H52Z', '#4a2a1f'), l('M52 28H120V186H52Z', '#2b1a14', 4), l('M121 30V186M54 187H120', '#ffd98c', 2.6), f('M54 188H122L160 200H30Z', '#f3c56f', 0.35), dot(110, 110, 3.4, '#d9ae4e')) },
      { half: 1, say: 'That door\'s a mistake. We counted it. It\'s a mistake.', who: 'The clerk', draw: () => half(bands(h2, H, ['#3a2420', '#6e4434']), face({ ...CLERK, eyes: 'wide' }, 8, 34, 156)) },
      { cap: 'It wasn\'t locked that night. On a shelf stood the forty-second thing.', draw: () => wide(box(0, 0, W, H, '#2a1a16'), dot(196, 104, 110, '#e9a94d', 0.13), dot(196, 108, 66, '#f3c56f', 0.2), box(60, 142, 240, 9, '#6b4630'), box(60, 151, 240, 4, K, 0.5), l('M84 151V186M276 151V186', '#4a3024', 6), at(196, 132, 1.3, toy()), at(110, 142, 0.9, candle(1)), f('M0 200V60Q30 60 40 96L52 200Z', K), dot(20, 52, 20, K)) }] },
    { id: 'c-horse', at: 3000, title: 'One of a kind', page: [
      { say: 'There were two of us, and one horse. I was the elder, so I got it.', who: 'King Hask', draw: () => wide(bands(W, H, ['#6f5a52', '#b99a7c', '#e9d3a8']), hill(W, H, 142, 8, '#efe6d2', 3), box(0, 148, W, 52, '#e9e2d2'), at(112, 176, 0.7, toy()), kid(76, 180, 0.92, '#7c4030'), kid(284, 178, 0.74, '#4a5a66'), l('M150 178Q200 170 262 178', '#b9ad98', 2, 0.8), Array.from({ length: 26 }, (_, i) => dot((i * 53) % 356, (i * 37) % 170, 1.6 + (i % 3) * 0.5, '#fff', 0.9)).join('')) },
      { half: 1, cap: 'His brother went out on the ice that winter, to see if he could find something as good.', draw: () => half(bands(h2, H, ['#8fa3ad', '#cfd6d2']), box(0, 110, h2, 90, '#dfe8e8'), f('M54 150Q84 134 122 148Q136 160 112 170Q70 178 52 164Z', '#33505f'), l('M54 150L30 138M122 148L150 134M112 170L128 190M60 168L40 184', '#8fa9b3', 2), Array.from({ length: 6 }, (_, i) => f(`M${20 + i * 7} ${196 - i * 8}q3 -4 6 0q-3 4 -6 0Z`, '#9fb3b9')).join(''), l('M0 110H172', '#b4c4c8', 2)) },
      { half: 1, say: 'I\'ve been making it even ever since.', who: 'King Hask', draw: () => half(bands(h2, H, ['#4a2a20', '#7c4a35']), dot(150, 60, 60, '#f3c56f', 0.16), face({ ...HASK, eyes: 'tired', brow: undefined }, 8, 36, 156)) },
      { move: 1, say: 'This paper is my forty-first thing. Take it. Then there\'s room for the horse.', who: 'King Hask', draw: () => wide(box(0, 0, W, H, '#8a5a40'), box(0, 150, W, 50, '#5f3a28'), dot(270, 80, 90, '#f3c56f', 0.18), at(112, 100, 1, f('M-72 -58H68L74 58L-66 64Z', '#f0e6c8') + f('M-72 -58H68L70 -22L-70 -16Z', '#ddcfa8') + l('M-72 -58H68L74 58L-66 64ZM-70 -16L70 -22', '#8a7a52', 1.8) + small('1 … d6', 2, 32, 38, '#2b2b33', ' text-anchor="middle" font-weight="700"'), ' rotate(-4)'), at(274, 160, 1.12, toy())) }] },
  ];
};
function nobodyPack() { return f('M-34 0V-60H34V0Z', CLAY[1]) + box(-34, -44, 68, 9, CREAM[0]) + box(-34, -26, 68, 9, CREAM[0]); }
function crownish() { return f('M-34 0L-40 -46L-20 -28L0 -58L20 -28L40 -46L34 0Z', '#e2ad4b') + box(-34, -10, 68, 10, '#b58a3b') + dot(0, -5, 4, '#a33c37'); }
function chairDown() { return `<g transform="rotate(-14)">${l('M-14 0V-30M12 0V-30M-15 -30H13M-14 -30V-66M12 -30V-66M-14 -62H12M-14 -50H12M-14 -40H12', '#4a2f22', 4.6)}</g>`; }
function kid(x, y, s, c) { return at(x, y, s, f('M-10 0L-7 -18L-12 -40Q0 -52 12 -40L8 -18L10 0H4L0 -16L-4 0Z', c) + dot(0, -54, 10, '#e2b795') + f('M-10 -56Q-9 -68 2 -66Q12 -64 10 -54Q0 -62 -10 -56Z', '#4a3226')); }
/** What people own here. */
const THINGS = [
  f('M-7 6H7L9 -6H-9Z', '#a85a3c') + l('M9 -3q6 1 0 7', '#a85a3c', 2), l('M0 9V-3', '#6b4a35', 2.4) + `<ellipse cx="0" cy="-6" rx="4" ry="5.500" fill="#8a6a4c"/>`, f('M-9 8V-6L0 -10L9 -6V8Z', '#7f9150'), box(-9, -5, 18, 12, '#8a5a40') + box(-9, -5, 18, 4, '#6e3626'),
  l('M-8 8L6 -8', '#5a4a40', 2.4) + f('M4 -10L10 -4L6 0L0 -6Z', '#8f9794'), f('M-10 7Q-8 -3 -2 -3V-9H4V3Q10 3 10 7Z', '#4a3226'), dot(0, 0, 8, '#c9b48a') + dot(0, 0, 4, '#e2cda6'), f('M-8 9V-7H8V9L0 4Z', '#a33c37'),
  l('M-7 9V-9M7 9V-9M-7 0H7M-7 -8H7', '#5a4030', 2.4), f('M-4 9H4V-1H-4Z', '#efe6cd') + f('M0 -2Q-3 -6 0 -11Q3 -6 0 -2Z', '#e8943b'),
];

/** The road through Corrow. Same land, five kinds of light; the fort gets closer as you go. */
const day = (id, night, light, sky, far, ground) => ({ id: `even-${id}`, kind: 'even', air: 'even', night, light, sky, far, ground, bed: night ? '#24161a' : '#6b3626', rim: night ? '#170e12' : '#43211a' });
const WORLDS = [
  day('noon', false, [300, 112, 17, '#fff3cf'], ['#4f86a4', '#9cc3c9', '#efe4c0'], ['#a3b58a', '#7f9668'], ['#93a35c', '#7d8f4e', '#667a43', '#4d6036']),
  day('haze', false, [96, 122, 21, '#ffeec2'], ['#8fa5a8', '#d0c9ae', '#f3deb0'], ['#b9ad84', '#968f66'], ['#a59a58', '#8b8449', '#6e6c3e', '#525433']),
  day('dusk', false, [316, 140, 25, '#ffc98f'], ['#4a4664', '#b8705c', '#f2b983'], ['#9a6f62', '#7a564f'], ['#80683f', '#6b5737', '#54452f', '#3d3427']),
  day('grey', false, [180, 100, 15, '#e9ebe2'], ['#5b6f7a', '#94a5a6', '#c9cdbb'], ['#8a9a86', '#6b7d6b'], ['#74875a', '#627550', '#4e6144', '#3a4b37']),
  day('night', true, [310, 92, 14, '#ece6d2'], ['#0d1220', '#263048', '#5a5160'], ['#363b4c', '#2a2e3e'], ['#3d443c', '#323832', '#262b28', '#1a1e1d']),
];
const shadow = (w) => `<ellipse cx="${w * 0.35}" cy="0" rx="${w}" ry="${w * 0.17}" fill="#000" opacity=".2"/>`;
const poplar = `${shadow(11)}<path d="M-2 0V-14H2V0Z" fill="#4a3226"/><path d="M0 -76Q-13 -44 -8 -16Q0 -8 8 -16Q13 -44 0 -76Z" fill="#4f6b3c"/><path d="M0 -76Q-13 -44 -8 -16Q-4 -11 -1 -11Q-5 -44 0 -76Z" fill="#7f9a55"/>`;
const bale = `<!--rock-->${shadow(12)}<path d="M-13 0V-15L-8 -19H15V-4L10 0Z" fill="#a5803f"/><path d="M-13 0V-15H10V0Z" fill="#d3ad5c"/><path d="M-13 -5H10M-13 -10H10M-6 -15V0M4 -15V0" stroke="#8f6c34" stroke-width="1"/>`;
const marker = `<!--rock-->${shadow(7)}<path d="M-6 0V-26H5V0Z" fill="#efe2c4"/><path d="M5 0V-26L9 -23V0Z" fill="#a98d63"/><path d="M-4 -21H3M-4 -16H3" stroke="#a85a3c" stroke-width="2.400"/>`;
const bank = `<!--rock-->${shadow(16)}<path d="M-18 0Q-16 -12 -4 -14Q12 -16 18 0Z" fill="#7c4030"/><path d="M-18 0Q-16 -12 -4 -14Q2 -14 5 -13Q-4 -9 -6 0Z" fill="#b8684a"/><path d="M-16 -7Q-6 -18 8 -14" fill="none" stroke="#7f9150" stroke-width="4" stroke-linecap="round"/>`;
const tall = '<path d="M-9 0Q-10 -12 -15 -21M-5 0Q-5 -16 -8 -28M0 0Q1 -18 3 -31M4 0Q6 -14 11 -25M8 0Q10 -9 16 -16" fill="none" stroke="#b4b26a" stroke-width="1.800" stroke-linecap="round"/><path d="M-15 -21l-2 -5M-8 -28l-1 -6M3 -31l1 -6M11 -25l3 -5" stroke="#e2cf94" stroke-width="2.600" stroke-linecap="round"/>';
const poppies = '<path d="M-6 0Q-7 -9 -8 -15M1 0Q2 -12 2 -20M7 0Q8 -7 11 -12" fill="none" stroke="#66793f" stroke-width="1.400"/><path d="M-12 -16Q-8 -22 -4 -16Q-8 -12 -12 -16ZM-2 -21Q2 -27 6 -21Q2 -17 -2 -21ZM8 -13Q11 -18 15 -13Q11 -9 8 -13Z" fill="#c4452f"/>';
const PROPS = [[poplar, 13, 78, 11], [bale, 15, 20, 5], [marker, 9, 28, 4], [bank, 19, 18, 5], [tall, 12, 36, 14], [poppies, 11, 24, 9]];
const HORIZON = 'M-10 230V188L46 172H128L168 182H236L268 166H350L410 180V240H-10Z'; // flat-topped hills, all about the same
const P = (s) => s.trim().split('\n').map((x) => x.split(' | '));
const PLACES = P(`
The Weighing Gate | You come in with what you can carry, and leave with the same.
Plumb Lane | The straightest road in the country. People walk down it just to calm down.
Forty-One | A village named after its shopping list.
The Common Coat | One tailor, one pattern, three sizes. He dreams in stripes.
Quarter Meadow | Four farmers, four corners, one cow who won't pick a side.
The Bell Cow | There's only one bell. She got it by lot, and she's never let them forget it.
Levelling Field | They took the top off the hill and gave it to the valley.
The Swap Barn | Bring a hammer, take a kettle. No sighing.
Red Ditch | The clay gets into everything. Everybody gets the same amount.
Halfway Oak | It leans to the left. There's been a complaint.
The Spoon Store | Eleven thousand, all alike. The keeper says he has a favourite.
Evenhand | Nobody here has ever won a race.
The Two Wells | The left one's sweeter. You're not supposed to say.
Mason's Square | Every stone the same size, and one mason who whistles.
The Quiet Orchard | Apples too big for the ring go back to the pigs. The pigs are doing very well.
Tally Bridge | They count you on, and they count you off.
The Fair Copy | Two hundred clerks write the same letter. It says that all is well.
Hedge End | Cut at chest height. Whose chest was a long debate.
The Turn-About Inn | You sleep in the best bed on Tuesdays.
The Chair Store | If somebody has a baby, a chair comes back. Nobody sits here.
Brickfield | Rows of red, as far as you can see. One has a child's hand in it.
The Same Again | A tavern. It has one kind of beer, and people are proud of it.
Shared Hill | They take turns with the view.
The Lost Glove | It hangs on a post. Taking it makes forty-two.
Ledger Hall | Everything anybody ever owned, by date.
The Moderate | A windmill. In a storm they apologise for it.
Little Difference | Two villages that can't tell which one they are.
The Long Table | It seats nine hundred. There's no head.
Clayfoot | You leave a shoe here. Everyone does.
The Drill Yard | Left, right, and nobody first.
Hollow Weight | One stone in the king's pack is hollow. Somebody loves him.
The Sorting House | Beautiful things come in here. Useful things come out.
Cloud Acre | They let it lie empty, so the shadows have somewhere to go.
The Even Fair | Every ticket wins. Every prize is a spoon.
Ninth Row | Keep your eyes in front of you.
The Schoolroom | "If Tom has three apples, who did he take them from?"
The Patient Mule | The only thing in Corrow that refuses to carry its share.
Millstone Rise | Two hundred steps up, two hundred steps down. They checked.
The Unfinished Fence | Somebody ran out of posts and wouldn't borrow.
Potter's Row | A hundred bowls a day. On the bottom of one, a very small bird.
The Night Watch | Four men guard what nobody would steal.
Father's Boots | You get them on the day you fit them.
Threshing Green | The dust makes everybody the same colour.
The Singing Lesson | One note. They do it beautifully.
Straw Court | Every quarrel ends in half. Even the one about the goat.
The Last Milestone | It says the same as the first one.
The Far Hedge | The king walked here with a stone in his shoe. He carried it back.
The Outer Yard | From here you can count the windows. You'll want to.
Two Hundred and Thirteen | It's only a door.
Levelstone | He'd put out two chairs, exactly alike.`);
const LAND = { name: 'Corrow', queen: 'King Hask Duller', worlds: WORLDS, places: PLACES, seat: fort, seatW: 122, home: 'Levelstone', kind: 'even', props: PROPS, horizon: HORIZON };

return { LAND, STORY: CORROW };
})();

export const LAND4 = (() => {
// The fourth land: The Tarrands, windy grass under the great mountains. Queen Meb Tarrand, who counts horses.

const GRASS = ['#d8b872', '#b08c4c', '#7b5f35'], RUST = ['#c0683c', '#93452a', '#5c2a1e'], TIMBER = ['#8a6243', '#5f412d', '#38261c'], BONE = '#efe6d0';
const MEB = { skin: 3, hair: 'braid', tint: 'white', soft: 1, old: 1, eyes: 'tired', chest: ['coat', ['#7c3a26', '#54261b'], ['#e2cfa2', '#a98d5c']] };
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
function ring(k = 1, lit = false) {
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

const TARRANDS = (panel) => {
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
const WORLDS = [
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
const PLACES = P(`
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
const LAND = { name: 'The Tarrands', queen: 'Queen Meb Tarrand', worlds: WORLDS, places: PLACES, seat: ring, seatW: 122, home: 'Nine Gates', kind: 'steppe', props: PROPS, horizon: HORIZON, beyond };

return { LAND, STORY: TARRANDS };
})();

export const LAND5 = (() => {
// The fifth land: Lindmoor, green hills around a slow river. King Aubrey the Late, and the three who speak for him.

const STONE = ['#c9cbc0', '#969a92', '#62685f'], ROOF = ['#4f6d7c', '#344b58', '#21323c'], WATER = ['#a9c4c2', '#6f979b', '#3f6670'], GREEN = ['#a3b872', '#6f8c50', '#43603c'], SILVER = ['#dfe3e2', '#a9b2b3'];
const AUBREY = { skin: 0, hair: 'long', tint: 'white', beard: 'full', old: 1, eyes: 'closed', chest: ['coat', ['#3d5a68', '#263c47'], ['#dfe3e2', '#a9b2b3']] };
const WREN = { skin: 1, hair: 'bun', tint: 'grey', soft: 1, old: 1, specs: 1, chest: ['coat', ['#4c5a54', '#313c38'], ['#dfe3e2', '#a9b2b3']] };
const PELL = { skin: 2, hair: 'bald', tint: 'brown', beard: 'moustache', round: 1, eyes: 'tired', chest: ['coat', ['#6a4a44', '#48302c'], ['#d9c08a', '#a3874f']] };
const THRIFT = { skin: 4, hair: 'tonsure', tint: 'black', eyes: 'wide', thin: 1, chest: ['tunic', ['#8a8f86', '#62685f'], ['#dfe3e2', '#a9b2b3']] };
const TOLL = { skin: 0, hair: 'short', tint: 'red', beard: 'short', chest: ['jerkin', ['#4f6d7c', '#344b58'], ['#dfe3e2', '#a9b2b3']] };
const BOY = { skin: 1, hair: 'curly', tint: 'fair', young: 1, soft: 1, eyes: 'wide', chest: ['tunic', ['#8a6a44', '#5f472c'], ['#c9a45a', '#8f7038']] };

/** The heron of Lindmoor, on one leg. */
const heron = (s = 1, c = '#4f6d7c') => at(0, 0, s, l('M1 -16V0M1 0l5 0M1 0l-4 1', '#8a7a4c', 1.6) + f('M-15 -18Q-12 -30 2 -31Q5 -42 0 -47Q-2 -54 5 -55L21 -51L8 -50Q6 -46 8 -40Q10 -28 6 -20Q-2 -13 -15 -18Z', c) + f('M-15 -18Q-9 -26 3 -27Q4 -20 0 -17Q-7 -14 -15 -18Z', '#2c414c') + l('M4 -54Q-4 -58 -10 -53', '#21323c', 1.6) + dot(5.5, -52, 1, '#f3eed8'));
const banner = (h = 40, s = 1) => at(0, 0, s, l(`M0 0V${-h}`, '#4a4033', 2) + f(`M0 ${-h}H18V${-h + 24}L9 ${-h + 19}L0 ${-h + 24}Z`, SILVER[0]) + at(8, -h + 19, 0.27, heron()));
const roof = (x, y, w, t, c = ROOF) => f(`M${x - w} ${y}L${x} ${y - t}L${x + w} ${y}Z`, c[0]) + f(`M${x} ${y - t}L${x + w} ${y}H${x + w * 0.25}Z`, c[1]);
const slit = (x, y, lit, h = 7) => f(`M${x - 2} ${y}v${-h}q2 -3 4 0v${h}Z`, lit ? '#ffd98c' : '#2b3136');
/** Saint Orrin's Bridge: five arches over the river with a whole castle standing on them. k = 0 (far, only the bridge and a keep) … 1. */
function bridge(k = 1, lit = false) {
  const deck = -30, piers = [-84, -42, 0, 42, 84];
  let o = `<ellipse cx="0" cy="2" rx="112" ry="10" fill="${WATER[1]}"/><ellipse cx="-10" cy="1" rx="86" ry="5" fill="${WATER[0]}" opacity=".8"/>`;
  // houses and towers first, so that they stand behind the parapet
  const house = (x, w, t, r) => box(x - w, deck - t, w * 2, t + 2, STONE[0]) + box(x + w * 0.3, deck - t, w * 0.7, t + 2, STONE[1]) + roof(x, deck - t, w + 3, r) + slit(x - w * 0.35, deck - t * 0.4, lit);
  if (k > 0.35) o += house(-68, 9, 17, 11) + house(-49, 8, 24, 13) + house(50, 9, 21, 12) + house(69, 8, 15, 10);
  if (k > 0.65) o += house(-31, 7, 18, 16) + house(33, 7, 27, 12);
  const tower = (x, w, t, r) => box(x - w, deck - t, w * 2, t + 2, STONE[0]) + box(x + w * 0.35, deck - t, w * 0.65, t + 2, STONE[1]) + f(`M${x - w - 3} ${deck - t}h${w * 2 + 6}v5h${-(w * 2 + 6)}Z`, STONE[1]) + roof(x, deck - t, w + 4, r) + slit(x - w * 0.2, deck - t * 0.6, lit) + slit(x - w * 0.2, deck - t * 0.25, lit);
  o += tower(-13, 9, 48, 24) + tower(14, 8, 38, 20) + box(-6, deck - 30, 13, 32, STONE[1]) + f(`M-5 ${deck + 1}v-13q6 -8 12 0v13Z`, lit ? '#ffd98c' : '#2b3136');
  if (k > 0.2) o += tower(-88, 7, 30, 16) + tower(88, 7, 30, 16);
  // the bridge itself
  o += f(`M-106 2V${deck}Q0 ${deck - 7} 106 ${deck}V2Z`, STONE[0]) + f(`M-106 ${deck + 7}Q0 ${deck} 106 ${deck + 7}V${deck + 10}Q0 ${deck + 3} -106 ${deck + 10}Z`, STONE[1]);
  o += [-63, -21, 21, 63].map((x) => f(`M${x - 15} 3V-8Q${x - 15} -23 ${x} -23Q${x + 15} -23 ${x + 15} -8V3Z`, '#2f4d57') + f(`M${x - 15} 3V-8Q${x - 15} -23 ${x} -23Q${x - 9} -19 ${x - 9} -8V3Z`, STONE[2]) + l(`M${x - 6} 1h14`, WATER[0], 1.2, 0.6)).join('');
  o += piers.map((x) => f(`M${x - 6} 5L${x} -1L${x + 6} 5L${x} 8Z`, STONE[1]) + f(`M${x} -1L${x + 6} 5L${x} 8Z`, STONE[2])).join('');
  return o + (k > 0.65 ? at(-13, deck - 70, 0.75, banner(30)) + at(88, deck - 45, 0.6, banner(28)) : '');
}
const ripple = (w, y, n, c = WATER[0], seed = 6) => { const R = rng(seed); let d = ''; for (let i = 0; i < n; i++) { const x = R() * w, q = y + R() * (198 - y), t = 6 + ((q - y) / (200 - y)) * 22; d += `M${x.toFixed(0)} ${q.toFixed(0)}q${(t / 2).toFixed(0)} -2 ${t.toFixed(0)} 0`; } return l(d, c, 1.4, 0.7); };
const down = (w, y, bump, c, seed) => { const R = rng(seed); let d = `M-4 204V${y}`; for (let i = 0; i < 4; i++) d += `Q${((i + 0.5) * w / 4).toFixed(0)} ${(y - bump * (0.6 + R())).toFixed(0)} ${((i + 1) * w / 4 + 2).toFixed(0)} ${(y - bump * R() * 0.3).toFixed(0)}`; return f(`${d}V204Z`, c); };
const willow = (x, y, s, c = '#6f8c50', d = '#4b6a41') => at(x, y, s, f('M-4 0Q0 -24 -6 -44L4 -46Q2 -24 6 0Z', '#5a4a38') + f('M-34 -8Q-42 -58 -8 -70Q26 -76 34 -40Q38 -22 30 -6Q26 -30 20 -36Q22 -16 14 -10Q14 -32 6 -40Q4 -22 -6 -12Q-4 -34 -12 -42Q-16 -22 -22 -4Q-24 -26 -28 -30Q-32 -20 -34 -8Z', c) + f('M4 -71Q30 -68 34 -40Q38 -22 30 -6Q26 -30 20 -36Q24 -52 4 -71Z', d));
/** One of the guard, pike twice as long as the man. */
const guard = (x, y, s, dark) => at(x, y, s, l('M14 0V-128', dark || '#6b5538', 2.6) + f('M14 -146L9 -128H19Z', dark || '#dfe3e2') + f('M-11 0L-9 -34H9L11 0Z', dark || '#2f3f48') + f('M-13 -30Q-15 -60 -8 -66H8Q15 -60 13 -30Z', dark || ROOF[0]) + f('M3 -66H8Q15 -60 13 -30H5Z', dark || ROOF[1]) + dot(0, -74, 8, dark || '#d9a98a') + f('M-15 -76Q0 -96 15 -76Z', dark || SILVER[1]) + l('M-7 -58L14 -46', dark || ROOF[1], 5));
const text = (t, x, y, s = 11, c = '#26323a', extra = '') => `<text x="${x}" y="${y}" font-family="Georgia, serif" font-size="${s}" fill="${c}"${extra}>${t}</text>`;
const MID = ' text-anchor="middle"';
const cup = (x, y, s, skin) => at(x, y, s, f('M-9 -12H9Q9 0 0 0Q-9 0 -9 -12Z', '#ece8da') + f('M3 -12H9Q9 0 0 0Q5 -4 3 -12Z', '#bdb8a6') + l('M9 -9q6 0 4 5q-2 3 -6 2', '#ece8da', 1.8) + `<ellipse cx="0" cy="-12" rx="9" ry="2.200" fill="${skin ? '#8d7f68' : '#7a4a2a'}"/>` + (skin ? l('M-5 -12.500q3 1 5 0t5 0', '#b9ad95', 0.8) : l('M-3 -17q-3 -4 0 -8M3 -17q-3 -4 0 -8', '#fff', 1.3, 0.55)));
/** The king on his throne, seen from the hall. Always from the hall. */
const enthroned = (s = 1) => at(0, 0, s, f('M-30 0V-86Q0 -112 30 -86V0Z', '#3d4a50') + f('M-24 0V-82Q0 -103 24 -82V0Z', '#586a70') + f('M-24 0Q-28 -44 -15 -56H15Q28 -44 24 0Z', '#3d5a68') + f('M5 -56H15Q28 -44 24 0H8Q16 -30 5 -56Z', '#263c47') + f('M-11 -54Q0 -28 11 -54Q12 -36 0 -28Q-12 -36 -11 -54Z', '#e9e7dd') + dot(0, -64, 10, '#cfc3b2') + f('M-10 -62Q-9 -46 0 -44Q9 -46 10 -62Q0 -54 -10 -62Z', '#e9e7dd') + l('M-6 -66h4M2 -66h4', '#5f5a52', 1.4) + f('M-11 -70L-13 -83L-5 -77L0 -86L5 -77L13 -83L11 -70Z', '#cfd6d6') + f('M-30 -26h14v7h-14ZM16 -26h14v7h-14Z', '#cfc3b2'));
function king(s = 1) { return at(0, 0, s, f('M-9 0L-10 -26Q-8 -38 0 -38Q9 -38 10 -26L9 0Z', '#8e2a2e') + dot(0, -44, 6.5, '#d9a98a') + f('M-7 -47L-8 -56L-3 -52L0 -59L3 -52L8 -56L7 -47Z', '#e2ad4b')); }
const hall = (w, c = ['#75868a', '#56666b', '#3b484e']) => bands(w, 200, c, 4) + box(0, 162, w, 38, '#2b3438') + Array.from({ length: Math.ceil(w / 40) }, (_, i) => l(`M${i * 40 + 20} 162L${i * 58 - w * 0.22 + 20} 200`, '#1f272b', 1.4)).join('');
const arch = (x, w, t, c) => f(`M${x - w} 162V${162 - t}Q${x - w} ${162 - t - w * 1.2} ${x} ${162 - t - w * 1.4}Q${x + w} ${162 - t - w * 1.2} ${x + w} ${162 - t}V162Z`, c);
const sheet = (x, y, s, r, lines, seal = 1) => at(x, y, s, f('M-50 -62H50V62H-50Z', '#f0ecdc') + f('M-50 48L-36 62H-50Z', '#c9c2aa') + lines + (seal ? dot(30, 46, 9, '#8fa3aa') + at(30, 52, 0.2, heron(1, '#dfe3e2')) : ''), ` rotate(${r})`);

const LINDMOOR = (panel) => {
  const W = 360, H = 200, h2 = 172, wide = (...p) => panel(W, ...p), half = (...p) => panel(h2, ...p);
  const sky = ['#8fb3bd', '#bcd0c6', '#e9e6c8'];
  return [
    { id: 'l-open', at: 4001, title: 'Lindmoor', opening: true, page: [
      { cap: 'Lindmoor. The hills are round, the river is in no hurry, and there\'s only one way across. Somebody built a castle on it.', draw: () => wide(bands(W, H, sky, 5), down(W, 112, 34, '#9db48f', 12), down(W, 124, 24, '#7f9c66', 31), box(0, 134, W, 66, WATER[1]), f('M0 134H360V140Q180 146 0 140Z', WATER[0], 0.8), at(186, 156, 1.2, bridge(1)), ripple(W, 166, 24), willow(26, 178, 1.05), f('M0 200V172Q40 166 74 184L84 200Z', GREEN[2]), l('M96 52l7 4l7 -4M116 44l6 3l6 -3M262 40l7 4l7 -4', '#3b4d55', 1.6)) },
      { half: 1, cap: 'The road goes in at one end. The money goes in at the same end.', draw: () => half(bands(h2, H, sky), box(0, 0, h2, 200, STONE[0]), hatch(0, 0, h2, 150, { c: STONE[1], gap: 13, o: 0.55 }), f('M36 200V96Q36 44 86 40Q136 44 136 96V200Z', '#2b3a42'), f('M58 200V112Q60 78 86 76Q112 78 114 112V200Z', '#d8dfcf'), f('M58 200V160Q86 150 114 160V200Z', '#8a7c62'), guard(30, 196, 1.02), guard(134, 196, 1.02), at(86, 190, 0.8, king())) },
      { half: 1, say: 'A penny to cross. A penny to come back. You can stand in the middle for nothing.', who: 'The toll keeper', draw: () => half(bands(h2, H, ['#5f7f8a', '#9db8b4', '#dfe0c4']), face(TOLL, 8, 32, 156)) },
      { cap: 'Bram paid. The coin rolled down a pipe and rang in a box somewhere under his feet. Behind him a bell gave him a receipt.', draw: () => wide(hall(W, ['#5a6b70', '#43525a', '#303c43']), arch(64, 34, 76, '#b9cdc6'), arch(296, 34, 76, '#b9cdc6'), l('M150 40V92Q150 104 164 104H214Q228 104 228 118V164', '#8a9294', 9), l('M147 40V92', '#c9d0cf', 2), dot(150, 56, 6, '#e2ad4b'), at(184, 192, 1, box(24, -34, 44, 32, '#5a4a38') + box(24, -34, 44, 5, '#7a664c') + box(40, -25, 12, 3, K)), at(126, 194, 1.7, king()), at(196, 62, 1, f('M-9 0Q-9 -17 0 -18Q9 -17 9 0L12 4H-12Z', '#d9b45a') + dot(0, 6, 3, '#8f7038'))) }] },
    { id: 'l-letters', at: 4200, title: 'By return of post', page: [
      { cap: 'It was the best-run country he\'d ever seen. The roofs were whole. The judges were on time. The bakers\' scales were right, and nobody was watching them.', draw: () => wide(bands(W, H, sky), down(W, 104, 26, '#9db48f', 18), ...[[24, 46], [92, 60], [164, 50], [234, 62], [306, 48]].map(([x, t], i) => box(x - 26, 156 - t, 54, t, i % 2 ? '#e3dcc6' : '#d2cfc0') + box(x + 12, 156 - t, 16, t, '#a9a693') + roof(x, 157 - t, 32, 26, i % 2 ? ['#8a5f4a', '#5f4033'] : ROOF) + box(x - 16, 156 - t + 14, 9, 11, '#3b4d55') + box(x - 2, 134, 11, 22, '#5a4a38')), box(0, 156, W, 44, '#b3a88c'), l('M0 170H360M0 186H360', '#968b70', 1.4), at(120, 192, 1.1, king()), [[60, 0.62, '#4c5a54'], [196, 0.6, '#6a4a44'], [272, 0.66, '#344b58']].map(([x, s, c]) => at(x, 190, s, nobody(c))).join('')) },
      { half: 1, cap: 'He wrote to the king to ask for a bed for the night. The answer came with breakfast. It was a yes, and it was signed.', draw: () => half(box(0, 0, h2, H, '#6b5840'), hatch(0, 0, h2, 200, { c: '#4a3b2a', gap: 16, lean: 0, o: 0.5 }), sheet(90, 100, 1.12, -4, text('Certainly.', -36, -30, 17) + text('Blue room.', -36, -8, 13) + l('M-36 24q8 -16 12 -2q3 10 9 -4q6 -10 9 2q4 8 12 -4t14 0', '#26323a', 1.8)), cup(26, 184, 1.5)) },
      { half: 1, say: 'He answers everybody. He\'s never been so quick as these two years.', who: 'The toll keeper', draw: () => half(bands(h2, H, ['#4f6d7c', '#a9c0b8']), face(TOLL, 8, 32, 156)) },
      { cap: 'That night Bram laid the letter next to the toll receipt, and the receipt next to the bill for the room. All three signatures were exactly the same length.', draw: () => wide(box(0, 0, W, H, '#33291f'), dot(180, 60, 130, '#f3c56f', 0.16), at(0, 0, 1, [[84, 112, -5], [184, 118, 2], [282, 110, 6]].map(([x, y, r]) => sheet(x, y, 0.86, r, l('M-36 -40H30M-36 -26H34M-36 -12H18', '#a59d85', 2.4) + l('M-36 24q8 -16 12 -2q3 10 9 -4q6 -10 9 2q4 8 12 -4t14 0', '#26323a', 2.2), 0)).join('')), at(180, 48, 1.3, candle(1))) }] },
    { id: 'l-parade', at: 4400, title: 'The wave', page: [
      { cap: 'On the first of the month the king waves from the balcony. All of Lindmoor comes to look, and brings a sandwich.', draw: () => wide(box(0, 0, W, H, STONE[0]), hatch(0, 0, W, 128, { c: STONE[1], gap: 17, o: 0.5 }), f('M122 100V44Q124 12 180 8Q236 12 238 44V100Z', '#2b3a42'), at(180, 104, 0.86, enthroned()), box(104, 94, 152, 12, STONE[1]), box(104, 106, 152, 5, STONE[2]), Array.from({ length: 11 }, (_, i) => box(110 + i * 13.4, 78, 5, 17, STONE[1])).join(''), at(62, 104, 1.1, banner(54)), at(286, 104, 1.1, banner(54)), Array.from({ length: 10 }, (_, i) => at(10 + i * 38, 214 + (i % 3) * 4, 0.82, nobody(['#2f3f48', '#4c5a54', '#48302c', '#3b4d55'][i % 4]))).join('')) },
      { half: 1, say: 'He waved with the other one at Easter.', who: 'A boy', draw: () => half(bands(h2, H, ['#7f9aa0', '#c9d3c0']), face(BOY, 8, 40, 156)) },
      { half: 1, cap: 'His mother put a hand over his mouth. She did it very fast, as if she\'d done it before.', draw: () => half(bands(h2, H, ['#7f9aa0', '#c9d3c0']), face(BOY, 8, 40, 156), f('M172 200V120Q150 116 128 132Q98 128 74 136Q60 142 66 150Q58 156 66 162Q62 170 74 172Q96 178 124 166Q144 180 172 200Z', '#c39271'), l('M66 150Q86 146 104 148M66 162Q86 158 106 160', '#8f6448', 2)) },
      { cap: 'Up on the balcony the arm went up, and down, and up. Bram counted. It was a very regular arm.', draw: () => wide(bands(W, H, ['#2b3a42', '#3b4d55']), at(120, 214, 1.9, enthroned()), l('M150 128L196 74', '#3d5a68', 17), dot(200, 66, 11, '#cfc3b2'), l('M202 62L238 0M196 80L252 0', '#e9e7dd', 1.1, 0.8), bust(11, 'think', 226, 44, 130, { flip: true })) }] },
    { id: 'l-council', at: 4600, title: 'Three councillors', page: [
      { cap: 'The king\'s council asked him to tea. There were three of them and five cups.', draw: () => wide(hall(W), arch(180, 44, 60, '#c4d3c8'), face(WREN, 6, 30, 108), face(PELL, 126, 26, 108), face(THRIFT, 246, 30, 108), box(0, 156, W, 44, '#5a4a38'), box(0, 156, W, 6, '#7a664c'), [52, 116, 180, 244, 308].map((x) => cup(x, 180, 1.35, x === 180)).join('')) },
      { half: 1, say: 'His Majesty is resting. He rests a great deal. He\'s very good at it.', who: 'Dame Wren', draw: () => half(bands(h2, H, ['#56666b', '#8d9c98']), face(WREN, 8, 32, 156)) },
      { half: 1, say: 'If someone were to ask... Would you like some cake?', who: 'Master Pell', draw: () => half(bands(h2, H, ['#6a4a44', '#a98a78']), face(PELL, 8, 32, 156)) },
      { say: 'It\'s lovely weather for it. For the time of year. I didn\'t mean anything by "it".', who: 'Canon Thrift', draw: () => wide(bands(W, H, ['#4a5a60', '#75868a', '#a9b5ab']), face(THRIFT, 24, 40, 134), f('M196 60H330V200H196Z', '#2b3438'), f('M204 68H322V200H204Z', '#c4d3c8'), at(262, 200, 0.95, enthroned()), f('M196 60H330V200H322V68H204V200H196Z', '#3b2f25')) }] },
    { id: 'l-audience', at: 4800, title: 'An audience', page: [
      { cap: 'So Bram asked to see the king alone. It took them a week to find a reason why not, and they couldn\'t.', draw: () => wide(hall(W, ['#3d4a50', '#2f3b41', '#232c31']), f('M150 0H210L268 200H92Z', '#dfe6d2', 0.13), arch(180, 36, 84, '#46565c'), at(180, 164, 1.05, enthroned()), at(180, 196, 1.15, king()), [40, 320].map((x) => at(x, 178, 1.3, candle(1))).join('')) },
      { half: 1, say: 'I\'ve come a long way. I had a roof once with a hole in it.', who: 'Bram', draw: () => half(bands(h2, H, ['#2f3b41', '#56666b']), bust(11, 'happy', 8, 30, 156)) },
      { half: 1, cap: 'He told him about the roof. He told him everything. Nobody had ever listened to him so well.', draw: () => half(bands(h2, H, ['#2f3b41', '#46565c']), face(AUBREY, 8, 32, 156), at(7, 62, 1, f('M50 36L45 10L62 22L80 2L98 22L115 10L110 36Z', '#cfd6d6') + f('M80 2L98 22L115 10L110 36H92Z', '#98a3a4') + l('M50 30H110', '#7d898b', 2))) },
      { cap: 'Then he saw the tea by the king\'s hand. It had a skin on it. The skin had dust on it.', draw: () => wide(bands(W, H, ['#263035', '#3b484e']), box(0, 150, W, 50, '#4a3b2a'), box(0, 150, W, 6, '#6b5840'), at(214, 164, 4.4, cup(0, 0, 1, true)), f('M0 200V96Q44 84 76 104L128 118Q142 122 138 132Q120 136 96 134L132 142Q146 146 140 156Q98 158 60 154L40 200Z', '#cfc3b2'), f('M0 200V128Q40 128 60 154L40 200Z', '#3d5a68'), l('M96 134L70 128M98 120L72 114', '#9a8d7a', 2.2), l('M276 60Q288 74 282 96M282 96l-4 6m4 -6l5 5m-5 -5l-8 1m8 -1l8 0', '#8d9c98', 1.4, 0.8)) }] },
    { id: 'l-late', at: 5000, title: 'The late king', page: [
      { say: 'He\'s dead, isn\'t he?', who: 'Bram', draw: () => wide(hall(W), arch(300, 34, 70, '#c4d3c8'), bust(11, 'sad', 20, 38, 140), box(178, 150, 182, 50, '#5a4a38'), box(178, 150, 182, 6, '#7a664c'), cup(218, 176, 1.4), cup(268, 176, 1.4), cup(318, 176, 1.4)) },
      { cap: 'Three cups were put down. Dame Wren began to cry. Then she began to laugh, and then all three of them did, until they had to hold on to the table.', draw: () => wide(bands(W, H, ['#8d9c98', '#c9cdb4', '#ece2bd']), face({ ...WREN, eyes: 'closed', wet: 1 }, 6, 34, 116), face({ ...PELL, eyes: 'closed', wet: 1 }, 122, 28, 116), face({ ...THRIFT, eyes: 'closed', wet: 1 }, 238, 34, 116), box(0, 158, W, 42, '#5a4a38'), box(0, 158, W, 6, '#7a664c'), cup(66, 184, 1.3), cup(180, 184, 1.3), at(292, 180, 1.3, cup(0, 0, 1), ' rotate(64)')) },
      { half: 1, say: 'Two years and a month. We only meant to get through the harvest.', who: 'Dame Wren', draw: () => half(bands(h2, H, ['#75868a', '#c9cdb4']), face({ ...WREN, eyes: 'tired' }, 8, 32, 156)) },
      { half: 1, cap: 'All of Lindmoor came to the funeral. Every one of them had already owned a black hat. They\'d had it since last spring.', draw: () => half(bands(h2, H, ['#8fa3a6', '#c4cbb8', '#e3dfc2']), down(h2, 112, 20, '#7f9c66', 9), Array.from({ length: 10 }, (_, i) => { const r = i < 4 ? 0 : i < 7 ? 1 : 2, x = r === 0 ? 22 + i * 43 : r === 1 ? 34 + (i - 4) * 52 : 8 + (i - 7) * 76, y = 158 + r * 32, c = ['#5d6c6c', '#3f4b4e', '#262d31'][r]; return at(x, y, 0.42 + r * 0.17, nobody(c) + f('M-20 -90H20V-86H-20ZM-12 -90V-112H12V-90Z', ['#4a5759', '#2d3739', '#14181b'][r])); }).join('')) },
      { move: 1, cap: 'They took the page out from under the king\'s cushion. He\'d sat on it for thirty-one years, and two more after that. Dame Wren opened the toll gate and left it open.', draw: () => wide(bands(W, H, ['#d9a878', '#ecd0a0', '#f6e8c4'], 6), down(W, 116, 28, '#a9a870', 12), box(0, 136, W, 64, '#8fa39a'), f('M0 136H360V142Q180 148 0 142Z', '#f3e2b8', 0.8), at(150, 158, 1.15, bridge(1)), ripple(W, 168, 20, '#f3e2b8'), willow(12, 186, 0.95, '#8c9654', '#66743f'), at(304, 66, 0.62, f('M-56 -40H54L58 44L-52 48Z', '#f0ecdc') + l('M-56 -40H54L58 44L-52 48Z', '#7d8478', 2) + text('2 … g6', 0, 14, 31, '#26323a', `${MID} font-weight="700"`), ' rotate(4)')) }] },
  ];
};

/** The road along the river. Five skies; the bridge gets longer and taller. */
const day = (id, night, light, sky, far, ground) => ({ id: `arches-${id}`, kind: 'arches', air: 'arches', night, light, sky, far, ground, bed: night ? '#171d20' : '#4d4b3d', rim: night ? '#0f1416' : '#312f26' });
const WORLDS = [
  day('early', false, [86, 118, 15, '#fbf3d8'], ['#7d9fae', '#b5cbc6', '#ece6c6'], ['#93ab9a', '#7d986e'], ['#88a45e', '#6f8d50', '#577443', '#3f5834']),
  day('noon', false, [296, 92, 15, '#fffbe6'], ['#5b95b0', '#a3c8cd', '#e2e8cc'], ['#86a78f', '#7c9c60'], ['#93ae58', '#789649', '#5e7b3d', '#445c30']),
  day('pewter', false, [204, 100, 13, '#eef0ea'], ['#5d6d74', '#8f9d9c', '#c8cbbb'], ['#77887f', '#6c7d5c'], ['#74895a', '#5e734c', '#495b3e', '#354430']),
  day('gold', false, [78, 146, 24, '#ffdf9c'], ['#6a7690', '#d3a88a', '#f6dda2'], ['#92927f', '#908a55'], ['#a89b4c', '#86803f', '#666434', '#494a2a']),
  day('night', true, [312, 90, 14, '#e6ebe6'], ['#0c161f', '#213641', '#4d6468'], ['#28404a', '#2a3f38'], ['#33493a', '#293c31', '#1f2f28', '#16231f']),
];
const shadow = (w) => `<ellipse cx="${w * 0.35}" cy="0" rx="${w}" ry="${w * 0.17}" fill="#000" opacity=".2"/>`;
const reeds = '<path d="M-9 0Q-11 -18 -8 -34M-3 0Q-3 -22 -5 -44M3 0Q5 -20 4 -38M9 0Q13 -14 15 -26M0 0Q8 -20 20 -14" fill="none" stroke="#5f7a45" stroke-width="2.200" stroke-linecap="round"/><path d="M-8 -34v-9M-5 -44v-10M4 -38v-9" stroke="#6b4a2f" stroke-width="4.400" stroke-linecap="round"/>';
const pollard = `${shadow(15)}<path d="M-6 0Q-4 -18 -8 -30L8 -31Q5 -16 7 0Z" fill="#66543f"/><path d="M2 -31H8Q5 -16 7 0H2Q0 -16 2 -31Z" fill="#483a2b"/><path d="M-24 -30Q-26 -54 -4 -58Q22 -58 24 -34Q14 -42 9 -26Q3 -40 -3 -27Q-9 -41 -13 -25Q-19 -38 -24 -30Z" fill="#7f9c55"/><path d="M4 -58Q23 -55 24 -34Q14 -42 9 -26Q8 -44 4 -58Z" fill="#577443"/>`;
const milestone = `<!--rock-->${shadow(10)}<path d="M-9 0V-22Q-8 -31 0 -32Q9 -31 10 0Z" fill="#b9bcb0"/><path d="M3 -31Q9 -29 10 0H4Q6 -18 3 -31Z" fill="#868b82"/><path d="M-5 -13H4M-4 -19H3" stroke="#5a6058" stroke-width="1.500"/>`;
const wader = `<!--rock--><ellipse cx="2" cy="0" rx="16" ry="4" fill="#8fb0b0" opacity=".75"/>${at(0, 0, 0.95, heron())}`;
const punt = `<!--rock--><ellipse cx="2" cy="-1" rx="27" ry="6" fill="#7da1a3" opacity=".8"/><path d="M-26 -9L-21 -1H20L28 -10Q0 -4 -26 -9Z" fill="#7a5c3e"/><path d="M-23 -5L-21 -1H20L24 -5Q0 0 -23 -5Z" fill="#543d29"/><path d="M12 -6L20 -46" stroke="#8a7350" stroke-width="2" stroke-linecap="round"/><path d="M-10 -7Q-8 -15 0 -14Q6 -13 5 -6Z" fill="#a9b2b3"/>`;
const tollbox = `<!--rock-->${shadow(10)}<path d="M-2 0V-20H3V0Z" fill="#5a4a38"/><path d="M-11 -20H12V-37H-11Z" fill="#4f6d7c"/><path d="M5 -20H12V-37H5Z" fill="#344b58"/><path d="M-14 -37L0 -45L15 -37Z" fill="#33434b"/><path d="M-5 -31H4" stroke="#12141a" stroke-width="2"/><circle cx="-1" cy="-26" r="2.200" fill="#e2ad4b"/>`;
const PROPS = [[reeds, 12, 54, 13], [pollard, 17, 60, 8], [milestone, 10, 34, 3], [wader, 13, 54, 4], [punt, 22, 46, 2], [tollbox, 10, 46, 2]];
const HORIZON = 'M-10 230V184Q30 152 78 172Q112 134 162 164Q198 146 232 166Q282 128 330 166Q372 150 410 176V240H-10Z';
/** The river across the plain, and the light on it. */
const beyond = (a, b) => `<path d="M-10 222Q60 196 140 205T300 202T410 208V226Q300 214 200 220T-10 234Z" fill="#a9c4c2" opacity=".85"/><path d="M40 211H92M150 209H210M286 208H340" stroke="#f3f3e4" stroke-width="1.600" stroke-linecap="round" opacity=".7"/><path d="M-10 240V230Q90 216 200 221T410 224V240Z" fill="${b}" opacity=".8"/>`;
const P = (s) => s.trim().split('\n').map((x) => x.split(' | '));
const PLACES = P(`
The Penny Gate | It used to be a halfpenny, and people still bring it up.
Slow Water | Throw in a stick and have lunch. The stick will wait.
The Three Willows | There are four. The sign was expensive.
Heron Stand | He's been on that leg since Tuesday.
Punter's Elbow | Everybody falls in here once. The regulars bring chairs.
The Honest Scales | Put your thumb on them and they cough.
Eel Pie Reach | It's better if you don't ask which end.
Miller's Pardon | He was let off, and he's never said what for.
The Watercress Beds | They're made every morning.
Dry Feet | The proudest village on the river.
The Receipt Office | You'll need the receipt to get in.
Otter Weir | They pay nothing, and they know it.
Bellrope | Pull it, and somebody comes. In Lindmoor somebody always comes.
The Long Meadow | It's as long as you've got.
Two Lock Cottage | He keeps the top lock and she keeps the bottom one. They wave.
The Ferryman's Grudge | He was here before the bridge.
Lantern Steps | One for every boat that's late.
The Mended Road | They mend it on Mondays, whether it needs it or not.
Swan Upping | Forty swans, eleven men, and one good hat lost.
Tench Pool | There's a big one. There's always a big one.
The Post House | Your answer's already here. You only have to ask.
Osier Island | They weave the baskets. The baskets hold the island together.
The Quiet Judge | She's never raised her voice. She's never needed the hammer.
Pikemen's Green | The grass is short here, and the ceilings are high.
Sandwich Corner | The best view of the balcony, if you come early.
Willowherb | It grew where the old toll house burned down. They were quite pleased about it.
The Drowned Bell | It rings when the river's low. Nobody's allowed to say what it means.
Cobbler's Bridge | It's only a plank, but he made it himself.
The Copying School | They all learn the same handwriting.
Candle Wharf | They unload it at night, and they're very careful.
Goose Green | It belongs to the geese.
The Second Penny | You thought there was only one.
Tidy Bottom | They swept the wood.
The Clerk's Walk | Up and down, up and down. The path's two feet deep.
Kingfisher Bank | You just missed it.
The Glove Maker | One customer. Always the left.
Rope Walk | A hundred yards of it, all very fine. For kites, she says.
The Tea House | They'll fill it up again before you've noticed.
Physic Garden | It's gone to seed. Nobody up there has asked for anything in two years.
The Doctor's Boat | For sale. He says he isn't needed.
The Black Hat Shop | A good spring for them, last spring.
Reedmace | It whispers. It's only the wind, but it's well informed.
Evensong Lock | It shuts at six, and the river stops talking.
The Boy's Wall | He sits here on the first of the month and counts.
The Old Ford | You could always cross here for nothing. It's considered rude.
Under the Arches | You can hear the coins go by.
The Balcony Yard | There's a little oil on the stones.
The Water Stair | They come down here to talk, and then they don't.
The Blue Room | A clean bed, and a view of a window that's never opened.
Saint Orrin's Bridge | The gate's open. Nobody remembers how to shut it.`);
const LAND = { name: 'Lindmoor', queen: 'King Aubrey the Late', worlds: WORLDS, places: PLACES, seat: bridge, seatW: 124, home: 'Saint Orrin\'s Bridge', kind: 'arches', props: PROPS, horizon: HORIZON, beyond };

return { LAND, STORY: LINDMOOR };
})();

export const LAND6 = (() => {
// The sixth land: Hollin Vale, steep valleys full of trees. Queen Perrine Holloway, the Hedge Queen, and her maze.

const LEAF = ['#7f9f4a', '#4f7236', '#2f4a2b', '#1d3020'], GOLD = ['#d9b04c', '#a87f2f'], BARK = ['#7a5d44', '#4f3b2c'], CREAM = '#f3efdf';
const PERRINE = { skin: 2, hair: 'updo', tint: 'red', soft: 1, chest: ['coat', ['#3f6236', '#263f27'], ['#f3efdf', '#b9b498']] };
const IVO = { skin: 0, hair: 'long', tint: 'brown', beard: 'full', chest: ['jerkin', ['#5c6b34', '#3c4823'], ['#d9b04c', '#a87f2f']] };
const CAPTAIN = { skin: 3, hair: 'short', tint: 'black', beard: 'goatee', brow: 'hard', scar: 1, chest: ['tunic', ['#9b2f33', '#6e1f26'], ['#e6bf6c', '#a87f2f']] };
const BAKER = { skin: 1, hair: 'bald', tint: 'fair', beard: 'moustache', round: 1, old: 1, chest: ['tunic', ['#e9e2cc', '#bdb294'], ['#8a5f4a', '#5f4033']] };

/** Leaves along an edge: a clipped hedge that has started growing again. */
const tuft = (x, y, w, c, seed = 3) => { const R = rng(seed); let d = `M${x} ${y + 5}`; const n = Math.max(3, Math.round(w / 9)); for (let i = 0; i < n; i++) { const a = x + (i / n) * w, b = x + ((i + 1) / n) * w; d += `L${a.toFixed(1)} ${y}Q${((a + b) / 2).toFixed(1)} ${(y - 4 - R() * 5).toFixed(1)} ${b.toFixed(1)} ${y}`; } return f(`${d}L${x + w} ${y + 5}Z`, c); };
const specks = (x, y, w, t, n, c, seed = 5) => { const R = rng(seed); let d = ''; for (let i = 0; i < n; i++) { const a = x + 4 + R() * (w - 10), b = y + 5 + R() * (t - 10); d += `M${a.toFixed(1)} ${b.toFixed(1)}q4 -5 8 0q-4 4 -8 0Z`; } return f(d, c, 0.6); };
/** A block of hedge with a lit front and a dark side. */
const hedge = (x, y, w, t, { side = 8, c = LEAF, seed = 3 } = {}) => box(x, y, w, t, c[1]) + f(`M${x + w} ${y}L${x + w + side} ${y - 4}V${y + t - 4}L${x + w} ${y + t}Z`, c[2]) + specks(x, y, w, t, Math.round((w * t) / 170), c[0], seed) + tuft(x, y, w, c[0], seed);
const dark = [LEAF[1], LEAF[2], LEAF[3]];
/** The maze seen from the hill: rings of hedge lying in the valley. */
const maze = (cx, cy, s) => at(cx, cy, s, `<ellipse rx="92" ry="34" fill="${LEAF[2]}"/>` + [[84, 30], [66, 23.5], [48, 17], [30, 10.500]].map(([a, b], i) => `<ellipse rx="${a}" ry="${b}" fill="none" stroke="#a9b56a" stroke-width="5" stroke-dasharray="${[150, 118, 86, 60][i]} ${[14, 12, 10, 9][i]}" stroke-dashoffset="${[20, 90, 30, 66][i]}"/><ellipse cy="2.600" rx="${a}" ry="${b}" fill="none" stroke="${LEAF[3]}" stroke-width="2" opacity=".6"/>`).join('') + l('M72 -8L58 -5M-60 12L-46 8M10 -17V-10M-20 27L-16 20M40 6L28 4', '#4f7236', 4) + `<ellipse rx="13" ry="5" fill="${GOLD[0]}"/>`);
const flagArt = l('M3 3H25V21H7V9H19V16H12', LEAF[1], 2.4);
const banner = (h = 40, s = 1) => at(0, 0, s, l(`M0 0V${-h}`, BARK[1], 2) + box(0, -h, 28, 24, CREAM) + at(0, -h, 1, flagArt));
/** A tower of living hedge: clipped in tiers around old trunks. */
const tower = (x, y, w, tiers, { lit, ball, c = LEAF } = {}) => { let o = f(`M${x - w * 0.5} ${y}Q${x - w * 0.3} ${y - 10} ${x - w * 0.55} ${y - 18}H${x + w * 0.55}Q${x + w * 0.3} ${y - 10} ${x + w * 0.5} ${y}Z`, BARK[0]) + f(`M${x + w * 0.1} ${y}Q${x + w * 0.1} ${y - 10} ${x + w * 0.2} ${y - 18}H${x + w * 0.55}Q${x + w * 0.3} ${y - 10} ${x + w * 0.5} ${y}Z`, BARK[1]), q = y - 8; tiers.forEach(([k, t], i) => { const a = w * k; o += f(`M${x - a} ${q}Q${x - a - 2} ${q - t} ${x - a + 3} ${q - t}H${x + a - 3}Q${x + a + 2} ${q - t} ${x + a} ${q}Z`, c[1]) + f(`M${x + a * 0.3} ${q}V${q - t}H${x + a - 3}Q${x + a + 2} ${q - t} ${x + a} ${q}Z`, c[2]) + tuft(x - a + 2, q - t, a * 2 - 4, c[0], 3 + i) + (a > 5 ? f(`M${x - a * 0.4 - 2} ${q - t * 0.25}v${-t * 0.35}q2 -3 4 0v${t * 0.35}Z`, lit ? '#ffd98c' : '#16241a') : ''); q -= t; }); return o + (ball ? dot(x, q - ball, ball, c[1]) + f(`M${x} ${q - ball * 2}a${ball} ${ball} 0 0 1 0 ${ball * 2}Q${x + ball * 0.5} ${q - ball} ${x} ${q - ball * 2}Z`, c[2]) : f(`M${x - 5} ${q}L${x} ${q - 15}L${x + 5} ${q}Z`, c[1]) + f(`M${x} ${q - 15}L${x + 5} ${q}H${x + 1}Z`, c[2])); };
/** Thornkeep: a castle nobody built. k = 0 (far, one tree and a hedge) … 1. */
function thornkeep(k = 1, lit = false) {
  let o = '<ellipse cx="0" cy="2" rx="100" ry="9" fill="#16241a" opacity=".4"/>';
  if (k > 0.6) o += tower(-72, 0, 11, [[1, 22], [0.75, 17], [0.5, 12]], { lit }) + tower(74, 0, 11, [[1, 25], [0.75, 14], [0.5, 12]], { lit, ball: 6 });
  if (k > 0.3) o += tower(-43, 0, 14, [[1, 26], [0.8, 21], [0.55, 15]], { lit, ball: 7 }) + tower(43, 0, 14, [[1, 28], [0.8, 23], [0.55, 14]], { lit });
  o += tower(0, 0, 21, [[1, 31], [0.8, 25], [0.6, 20], [0.4, 13]], { lit });
  o += hedge(-94, -20, 78, 21, { side: 0, seed: 7 }) + hedge(16, -20, 78, 21, { side: 0, seed: 11 });
  o += f('M-19 1V-25Q-18 -45 0 -46Q18 -45 19 -25V1Z', LEAF[2]) + tuft(-17, -38, 34, LEAF[0], 9) + f('M-11 1V-21Q-10 -33 0 -34Q10 -33 11 -21V1Z', lit ? '#ffd98c' : '#16241a') + l('M-14 1Q-17 -26 -3 -38M14 1Q18 -24 4 -38', BARK[0], 2.6);
  return o + (k > 0.6 ? at(-43, -84, 0.62, banner(32)) + at(0, -112, 0.72, banner(30)) : '');
}
/** Tree trunks and the crowns above them, close by. */
const trunks = (w, seed, c = BARK[1], n = 6) => { const R = rng(seed); return Array.from({ length: n }, (_, i) => { const x = ((i + 0.2 + R() * 0.6) / n) * w, t = 5 + R() * 8; return f(`M${x - t} 200Q${x - t * 0.5} 90 ${x - t * 0.8} -4H${x + t * 0.8}Q${x + t * 0.4} 90 ${x + t * 1.1} 200Z`, c); }).join(''); };
const slope = (w, h, c, pts) => f(`M-4 ${h + 4}${pts.map(([x, y], i) => (i ? `Q${(x + pts[i - 1][0]) / 2} ${Math.min(y, pts[i - 1][1]) - 8} ${x} ${y}` : `V${y}`)).join('')}L${w + 4} ${pts[pts.length - 1][1]}V${h + 4}Z`, c);
const crowns = (w, y, n, r, c, seed = 8) => { const R = rng(seed); return Array.from({ length: n }, (_, i) => dot(((i + R()) / n) * w, y + (R() - 0.5) * r, r * (0.7 + R() * 0.7), c)).join(''); };
const bowl = (x, y, s, steam = true) => at(x, y, s, f('M-16 -11H16Q15 3 5 4H-5Q-15 3 -16 -11Z', '#a9744a') + f('M5 -11H16Q15 3 5 4Q10 -2 5 -11Z', '#76492c') + '<ellipse cx="0" cy="-11" rx="16" ry="4" fill="#8f5f3a"/><ellipse cx="0" cy="-10.500" rx="13" ry="2.800" fill="#d9a548"/>' + (steam ? l('M-5 -18q-4 -6 0 -11M5 -18q-4 -6 0 -11', '#fff', 1.7, 0.6) : ''));
const pot = (s = 1) => at(0, 0, s, f('M-24 -34H24Q28 0 12 0H-12Q-28 0 -24 -34Z', '#30363a') + f('M8 -34H24Q28 0 12 0H4Q16 -10 8 -34Z', '#1d2124') + '<ellipse cx="0" cy="-34" rx="25" ry="6" fill="#454d52"/><ellipse cx="0" cy="-33.500" rx="20" ry="4.200" fill="#d9a548"/>' + l('M6 -34L22 -62', '#a9744a', 3.4) + l('M-8 -44q-6 -8 0 -16M2 -46q-6 -8 0 -16', '#fff', 2, 0.55));
const text = (t, x, y, s = 11, c = '#263f27', extra = '') => `<text x="${x}" y="${y}" font-family="Georgia, serif" font-size="${s}" fill="${c}"${extra}>${t}</text>`;
const MID = ' text-anchor="middle"';
const shears = (s = 1, r = 0) => at(0, 0, s, l('M-7 0Q-14 14 -5 20Q4 18 0 0M7 0Q14 14 5 20Q-4 18 0 0', '#7a2b2b', 4) + f('M-3 2L7 -36L10 -30L4 4ZM3 2L-7 -36L-10 -30L-4 4Z', '#cfd6d6') + f('M3 2L-7 -36L-4 -37L4 -2Z', '#8f9a9c') + dot(0, 0, 2.2, '#454d52'), ` rotate(${r})`);
function king(s = 1, c = '#8e2a2e') { return at(0, 0, s, f('M-9 0L-10 -26Q-8 -38 0 -38Q9 -38 10 -26L9 0Z', c) + dot(0, -44, 6.5, '#d9a98a') + f('M-7 -47L-8 -56L-3 -52L0 -59L3 -52L8 -56L7 -47Z', '#e2ad4b')); }
function queen(s = 1) { return at(0, 0, s, f('M-12 0L-8 -28Q-6 -38 0 -38Q7 -38 8 -28L12 0Z', LEAF[1]) + f('M2 -38Q7 -38 8 -28L12 0H4Z', LEAF[2]) + dot(0, -44, 6.3, '#c79068') + f('M-7 -44Q-9 -58 1 -58Q9 -56 7 -43Q4 -50 -2 -50Q-6 -48 -7 -44Z', '#a3522c')); }
const forester = (x, y, s, c = LEAF[1]) => at(x, y, s, f('M-13 0Q-16 -38 -7 -48H7Q16 -38 13 0Z', c) + f('M2 -48H7Q16 -38 13 0H5Q9 -28 2 -48Z', LEAF[2]) + dot(0, -53, 7, '#c79068') + f('M-10 -52Q-10 -66 2 -69Q11 -64 10 -51Q4 -59 -4 -58Z', LEAF[2]) + l('M16 0V-62', BARK[0], 2.4));
/** Standing between two hedges and looking down the path. */
const lane = (w, { seed = 4, end = LEAF[3], far = 74, sky = ['#c9d3a4', '#ecebc6'], cl = LEAF } = {}) => { const m = w / 2; return bands(w, 200, sky, seed) + box(m - 26, far, 52, 60, end) + tuft(m - 26, far, 52, cl[1], seed) + f(`M0 200L${m - 26} 132H${m + 26}L${w} 200Z`, '#b9a56c') + f(`M${m - 6} 200L${m - 3} 132H${m + 10}L${m + 40} 200Z`, '#a28d56') + f(`M-2 200V8L${m - 26} ${far - 2}V134Z`, cl[1]) + f(`M${w + 2} 200V8L${m + 26} ${far - 2}V134Z`, cl[2]) + [0.12, 0.34, 0.54, 0.72].map((k, i) => { const x = k * (m - 26), y = 8 + k * (far - 10); return f(`M${x} ${y + 4}q${14 - i * 2} -16 ${26 - i * 4} 6ZM${w - x} ${y + 4}q${-14 + i * 2} -16 ${-26 + i * 4} 6Z`, cl[i % 2]); }).join('') + specks(0, 40, m - 40, 106, 20, cl[0], seed + 2) + specks(m + 40, 40, m - 40, 106, 16, cl[1], seed + 5); };

const HOLLIN = (panel) => {
  const W = 360, H = 200, h2 = 172, wide = (...p) => panel(W, ...p), half = (...p) => panel(h2, ...p);
  const sky = ['#8fae9a', '#c3cfa0', '#ece6b8'];
  return [
    { id: 'h-open', at: 5001, title: 'Hollin Vale', opening: true, page: [
      { cap: 'Hollin Vale. The valleys are so steep that the sun has to lean over to look in. At the bottom of the deepest one, somebody planted a hedge two hundred years ago, and nobody\'s ever told it to stop.', draw: () => wide(bands(W, H, sky, 5), slope(W, H, '#8aa36a', [[-4, 60], [70, 96], [150, 120], [240, 104], [364, 44]]), slope(W, H, '#5f8245', [[-4, 92], [80, 124], [180, 140], [280, 128], [364, 84]]), crowns(W, 120, 18, 10, '#4f7236', 13), box(0, 146, W, 54, LEAF[1]), at(182, 142, 0.86, thornkeep(1)), maze(180, 170, 1.45), f('M-4 200V122Q30 126 48 160L60 200Z', LEAF[3]), f('M364 200V116Q330 124 314 160L304 200Z', LEAF[3]), crowns(56, 126, 5, 17, LEAF[2], 6), at(306, 0, 1, crowns(60, 122, 5, 17, LEAF[2], 9))) },
      { half: 1, cap: 'There was a door in it, and a notice.', draw: () => half(box(0, 0, h2, H, LEAF[1]), specks(0, 0, h2, 200, 90, LEAF[0], 21), specks(0, 0, h2, 200, 60, LEAF[2], 5), f('M24 200V100Q28 58 62 56Q96 58 100 100V200Z', LEAF[3]), box(32, 104, 60, 96, BARK[0]) + f('M32 104Q34 68 62 66Q90 68 92 104Z', BARK[0]) + l('M47 72V200M62 66V200M77 72V200', BARK[1], 2) + dot(84, 142, 3.4, GOLD[0]), at(136, 112, 1, f('M-30 -32H30V32H-30Z', CREAM) + l('M-30 -32H30V32H-30Z', BARK[1], 3) + text('PLEASE', 0, -15, 10, undefined, MID) + text('DON\'T CUT', 0, -2, 10, undefined, MID) + text('Soup at six', 0, 18, 9, '#7a4a2a', `${MID} font-style="italic"`))) },
      { half: 1, say: 'Go in if you like. We\'ll come and get you before it\'s cold.', who: 'Ivo, a forester', draw: () => half(bands(h2, H, ['#5c6b34', '#a9b56a', '#e2dca4']), face(IVO, 8, 32, 156)) },
      { cap: 'Bram went in with a ball of red thread, so that he could find his way back. He\'d read about it. He was very pleased with himself.', draw: () => wide(lane(W), at(180, 178, 1.55, king(1, '#4a5f7a')), l('M40 199Q90 186 120 192T168 168', '#c0392f', 2.4), dot(166, 160, 6, '#c0392f'), l('M161 157q5 -3 10 1M161 162q5 -3 10 1', '#7a1f1a', 1.2)) }] },
    { id: 'h-lost', at: 5200, title: 'Red thread', page: [
      { cap: 'By noon he\'d passed the same crooked branch four times. By three he\'d followed the red thread home, and it went straight into a hedge.', draw: () => wide(lane(W, { seed: 9, far: 58, end: LEAF[2] }), box(118, 40, 124, 104, LEAF[1]), specks(118, 40, 124, 104, 40, LEAF[0], 31), tuft(118, 40, 124, LEAF[0], 12), at(134, 188, 1.5, king(1, '#4a5f7a')), l('M10 198Q70 190 112 176Q150 158 184 112', '#c0392f', 2.6), l('M184 112l10 -8', '#c0392f', 2.6, 0.5)) },
      { half: 1, say: 'It was a path this morning.', who: 'Bram', draw: () => half(bands(h2, H, [LEAF[2], LEAF[1]]), specks(0, 0, h2, 190, 50, LEAF[0], 17), bust(11, 'think', 8, 30, 156)) },
      { half: 1, cap: 'There wasn\'t any wind. He listened. Something large was turning over in its sleep.', draw: () => half(bands(h2, H, ['#22382a', '#1d3020', '#14221a']), Array.from({ length: 7 }, (_, i) => l(`M${-10 + i * 30} 200Q${20 + i * 24} ${140 - i * 7} ${4 + i * 30} ${84 - (i % 3) * 18}T${20 + i * 27} 0`, i % 2 ? '#4f7236' : '#35542f', 9 - (i % 3) * 2)).join(''), specks(0, 0, h2, 200, 60, '#7f9f4a', 40), at(86, 200, 0.95, king(1, '#0e1712'))) },
      { cap: 'At six o\'clock two foresters stepped out of the leaves, turned him round, and walked him to the kitchen in eleven steps.', draw: () => wide(box(0, 0, W, H, '#4f3b2c'), box(0, 150, W, 50, '#35271d'), dot(74, 150, 130, '#f3a75f', 0.2), at(74, 172, 1.5, pot()), box(166, 146, 194, 10, BARK[0]), box(166, 156, 194, 44, '#5f4735'), bust(11, 'happy', 206, 26, 106, { flip: true }), box(166, 146, 194, 10, BARK[0]), bowl(256, 146, 1.4), forester(154, 188, 1.55), forester(334, 146, 1.2, '#5c6b34'), l('M20 0V34M50 0V26M82 0V38M112 0V24', '#35271d', 2), f('M14 34h12l-6 16ZM44 26h12l-6 16ZM76 38h12l-6 16ZM106 24h12l-6 16Z', '#8a9a4c')) }] },
    { id: 'h-armies', at: 5400, title: 'Four armies', page: [
      { cap: 'Four kings had brought their armies here before him. The first came with axes, the second with fire, the third with a map.', draw: () => wide(bands(W, H, ['#a9744a', '#dba75c', '#f0d996'], 7), box(0, 132, W, 68, LEAF[2]), tuft(0, 132, W, LEAF[1], 22), specks(0, 136, W, 64, 60, LEAF[1], 18), Array.from({ length: 13 }, (_, i) => at(16 + i * 27, 138 + (i % 3) * 7, 1, l('M0 0V-52', '#2b2019', 2.4) + (i % 4 === 0 ? f('M0 -52Q14 -56 13 -42Q6 -44 0 -42Z', '#2b2019') : i % 4 === 1 ? f('M-4 -50Q-9 -62 0 -70Q9 -62 4 -50Z', '#e8743b') : i % 4 === 2 ? f('M0 -54L-4 -44H4Z', '#2b2019') : box(0, -54, 20, 13, ['#7a2b2b', '#30566b', '#6b5a2a'][i % 3])))).join('')) },
      { half: 1, cap: 'They were all home for supper. It took nine kitchens.', draw: () => half(box(0, 0, h2, H, '#5f4735'), dot(86, 110, 100, '#f3c56f', 0.18), Array.from({ length: 12 }, (_, i) => bowl(28 + (i % 4) * 39 + (Math.floor(i / 4) % 2) * 6, 74 + Math.floor(i / 4) * 50, 1)).join('')) },
      { half: 1, say: 'I came with the fourth lot. I was a terrible soldier. Have a bun.', who: 'The baker', draw: () => half(bands(h2, H, ['#a9744a', '#e2c088']), face(BAKER, 8, 32, 156), at(132, 184, 1.25, f('M-17 0Q-20 -16 0 -18Q20 -16 17 0Z', '#c98a4a') + f('M4 -18Q20 -16 17 0H8Q12 -10 4 -18Z', '#93592c') + l('M-9 -11l5 4M-1 -13l5 5', '#f0d9a8', 2))) },
      { say: 'A hedge doesn\'t hate anybody. It only wants to know if you\'re going to be stupid about it.', who: 'Queen Perrine', draw: () => wide(bands(W, H, ['#3f6236', '#7f9f4a', '#d9d59a'], 9), face(PERRINE, 104, 24, 148), hedge(-6, 104, 84, 100, { seed: 5 }), hedge(284, 96, 84, 108, { side: 0, seed: 15 })) }] },
    { id: 'h-shears', at: 5600, title: 'Shears', page: [
      { cap: 'His own captain brought him a present, wrapped in a flag.', draw: () => wide(bands(W, H, ['#4f5f4a', '#8f9c62', '#d9cf92']), face(CAPTAIN, 16, 34, 138), at(256, 128, 1, f('M-74 30Q-60 -26 0 -30Q64 -28 78 28Q30 50 -20 44Z', '#b8443c') + f('M6 -30Q64 -28 78 28Q50 42 20 44Q44 10 6 -30Z', '#8e2a2e') + at(-4, 6, 1.7, shears(1, 82)))) },
      { half: 1, say: 'Twenty cuts, straight on. We\'d be in the middle by lunch.', who: 'The captain', draw: () => half(bands(h2, H, ['#8f9c62', '#d9cf92']), face(CAPTAIN, 8, 32, 156)) },
      { half: 1, cap: 'Bram held them for a long time. They were very good shears.', draw: () => half(bands(h2, H, ['#35542f', '#5f8245']), f('M172 200V140Q128 132 100 120Q84 116 82 128L112 142Q86 142 84 152Q88 160 112 160Q120 184 150 200Z', '#d9a98a'), at(72, 124, 2.7, shears(1, -28)), f('M172 200V140L148 136L140 190L150 200Z', '#8e2a2e')) },
      { cap: 'He hung them on the nail by the door. There was a nail, because he wasn\'t the first. There were a good many pairs.', draw: () => wide(box(0, 0, W, H, LEAF[1]), specks(0, 0, W, 200, 130, LEAF[0], 27), specks(0, 0, W, 200, 90, LEAF[2], 7), Array.from({ length: 13 }, (_, i) => { const x = 26 + (i % 7) * 40 + (i > 6 ? 20 : 0), y = i > 6 ? 138 : 62; return dot(x, y - 10, 2.4, '#1d2124') + at(x, y, 1.05, shears(1, 180 + ((i * 37) % 22) - 11)); }).join(''), at(328, 196, 2.1, king(1, '#4a5f7a'))) }] },
    { id: 'h-walk', at: 5800, title: 'She only turns left', page: [
      { cap: 'The queen said she\'d walk with him, for company. She talked about pruning. At every corner she turned left.', draw: () => wide(lane(W, { seed: 14 }), at(152, 182, 1.6, queen()), at(208, 182, 1.6, king(1, '#4a5f7a'))) },
      { half: 1, say: 'What\'s it like? In the middle?', who: 'Bram', draw: () => half(bands(h2, H, [LEAF[2], LEAF[1], LEAF[0]]), bust(11, 'wink', 8, 30, 156)) },
      { half: 1, cap: 'She clipped a twig that didn\'t need it.', draw: () => half(bands(h2, H, [LEAF[2], LEAF[1], LEAF[0]]), face({ ...PERRINE, eyes: 'tired' }, 8, 32, 156)) },
      { say: 'My grandmother said there was a bench. I\'ve been looking for it since I was six. Please don\'t tell the soup people.', who: 'Queen Perrine', draw: () => wide(bands(W, H, ['#22382a', '#35542f', '#5f7f45']), moon(300, 40, 14), hedge(-6, 126, 372, 80, { side: 0, c: dark.concat(LEAF[3]), seed: 41 }), face({ ...PERRINE, eyes: 'tired' }, 26, 22, 136), bust(11, 'sad', 208, 22, 130, { flip: true }), hedge(-6, 172, 372, 34, { side: 0, c: dark.concat(LEAF[3]), seed: 19 })) }] },
    { id: 'h-middle', at: 6000, title: 'The bench', page: [
      { cap: 'They were lost by four. Bram\'s feet hurt, so he sat down on the path. After a while she sat down too. For the first time in two hundred years, nobody in the maze was trying to get anywhere.', draw: () => wide(bands(W, H, sky, 4), hedge(-6, 50, 372, 104, { side: 0, seed: 23 }), box(0, 152, W, 48, '#b9a56c'), f('M0 152H360V158Q180 166 0 158Z', '#8c7845'), at(146, 184, 1.35, queen()), at(206, 186, 1.35, king(1, '#4a5f7a')), l('M196 178L240 184M136 178L104 184', '#3b2f25', 6)) },
      { half: 1, cap: 'There wasn\'t any wind.', draw: () => half(box(0, 0, h2, H, LEAF[2]), specks(0, 0, h2, 200, 60, LEAF[1], 9), f('M70 200Q60 110 82 40Q92 20 104 42Q124 116 108 200Z', '#f0e3a0'), [[64, 170, -30], [58, 120, -12], [70, 70, -30], [116, 60, 30], [124, 118, 14], [116, 172, 30]].map(([x, y, r]) => at(x, y, 1.5, f('M0 0Q-12 -8 0 -24Q12 -8 0 0Z', LEAF[0]) + l('M0 0V-18', LEAF[2], 1), ` rotate(${r})`)).join('')) },
      { half: 1, say: 'Don\'t get up.', who: 'Bram', draw: () => half(bands(h2, H, ['#f0e3a0', '#a9b56a', LEAF[1]]), bust(11, 'oops', 8, 30, 156)) },
      { cap: 'The hedge folded itself back like a curtain. Behind it were a round lawn, an old bench, and room for two.', draw: () => wide(bands(W, H, ['#f3e2a4', '#f6ecc4', '#d9d59a'], 8), hedge(60, 66, 240, 50, { side: 0, seed: 33 }), `<ellipse cx="180" cy="160" rx="150" ry="44" fill="${LEAF[0]}"/><ellipse cx="176" cy="156" rx="112" ry="28" fill="#a9b95c"/>`, f('M-4 204V-4H74Q40 60 66 120Q70 170 40 204Z', LEAF[1]), f('M364 204V-4H288Q322 60 296 120Q290 170 322 204Z', LEAF[2]), specks(0, 6, 62, 190, 30, LEAF[0], 3), specks(304, 6, 56, 190, 24, LEAF[1], 4), box(132, 124, 96, 7, BARK[0]), box(132, 108, 96, 5, BARK[0]), box(132, 98, 96, 5, BARK[0]), l('M138 98V152M222 98V152', BARK[1], 5), box(168, 114, 22, 11, CREAM), l('M168 114h22v11h-22Z', BARK[1], 1)) },
      { move: 1, cap: 'The page had been lying on the bench since her grandmother\'s day. Perrine read it, shrugged, and gave it to him. Then she sat down where it had been. When he looked back from the corner, she hadn\'t moved, and neither had the hedge.', draw: () => wide(bands(W, H, ['#e2b765', '#f0d58e', '#f8ecc0'], 6), hedge(-6, 58, 372, 62, { side: 0, seed: 29 }), `<ellipse cx="150" cy="160" rx="176" ry="42" fill="${LEAF[0]}"/><ellipse cx="146" cy="156" rx="126" ry="26" fill="#b3c063"/>`, box(98, 126, 100, 7, BARK[0]), box(98, 108, 100, 5, BARK[0]), l('M104 106V154M192 106V154', BARK[1], 5), at(148, 146, 1.4, queen()), at(290, 76, 0.86, f('M-56 -40H54L58 44L-52 48Z', CREAM) + l('M-56 -40H54L58 44L-52 48Z', '#8c8a5c', 2) + text('3. f4', 0, 16, 40, '#263f27', `${MID} font-weight="700"`), ' rotate(4)')) }] },
  ];
};

/** The road down through the trees. Five skies; the keep grows, because it does. */
const day = (id, night, light, sky, far, ground) => ({ id: `hedge-${id}`, kind: 'hedge', air: 'hedge', night, light, sky, far, ground, bed: night ? '#151c17' : '#4a4029', rim: night ? '#0d120f' : '#2e271a' });
const WORLDS = [
  day('green', false, [98, 96, 14, '#fdf6cf'], ['#7ba08e', '#b9cba0', '#ece6b4'], ['#7f9c78', '#5f8250'], ['#55803a', '#446a33', '#33532c', '#233c23']),
  day('gold', false, [290, 116, 18, '#fff0bd'], ['#9a9a68', '#d3bd78', '#f3e0a0'], ['#93955f', '#8f8440'], ['#a08a35', '#7d732f', '#585a2b', '#3a4125']),
  day('shade', false, [212, 88, 11, '#eaf0dc'], ['#4d6a60', '#7f9a80', '#bccaa0'], ['#5c7a68', '#466a49'], ['#3f6a3c', '#335733', '#27442b', '#1b3122']),
  day('rust', false, [82, 140, 23, '#ffd69a'], ['#6a5a56', '#c08a5c', '#eec57c'], ['#80695a', '#84583a'], ['#96622f', '#754d2a', '#533b25', '#38301f']),
  day('night', true, [310, 84, 14, '#eef0d8'], ['#0a1613', '#1c3529', '#46604a'], ['#1f3a30', '#22382a'], ['#264029', '#1e3324', '#17281e', '#111d17']),
];
const shadow = (w) => `<ellipse cx="${w * 0.35}" cy="0" rx="${w}" ry="${w * 0.17}" fill="#000" opacity=".22"/>`;
const ball = `${shadow(12)}<path d="M-2 0V-18H3V0Z" fill="#6b4f38"/><circle cx="0" cy="-28" r="13" fill="#5f8a3f"/><path d="M0 -41A13 13 0 0 1 0 -15Q9 -28 0 -41Z" fill="#3a5d2e"/><path d="M-8 -33q4 -5 8 0q-4 4 -8 0ZM-6 -23q4 -5 8 0q-4 4 -8 0Z" fill="#8fb058"/>`;
const cone = `${shadow(12)}<path d="M-13 0Q-8 -26 0 -46Q8 -26 13 0Z" fill="#4f7a38"/><path d="M0 -46Q8 -26 13 0H3Q6 -24 0 -46Z" fill="#2f4f29"/><path d="M-9 -9Q0 -4 10 -12M-6 -21Q0 -17 7 -24M-3 -32Q0 -29 4 -35" fill="none" stroke="#8fb058" stroke-width="2.200" stroke-linecap="round"/>`;
const peacock = `${shadow(18)}<path d="M-3 0V-8H4V0Z" fill="#6b4f38"/><path d="M-14 -8H12Q17 -20 11 -28Q12 -38 17 -41L25 -40L18 -47Q9 -49 6 -39Q4 -28 -6 -28Q-20 -34 -36 -26Q-28 -10 -14 -8Z" fill="#57823a"/><path d="M-14 -8H12Q17 -20 11 -28Q8 -16 -6 -15Q-20 -14 -30 -18Q-24 -9 -14 -8Z" fill="#34562c"/><path d="M12 -48l-2 -7M14 -48l2 -7" stroke="#57823a" stroke-width="1.800" stroke-linecap="round"/>`;
const wall = `${shadow(22)}<path d="M-24 0V-22Q-20 -27 -16 -23Q-11 -28 -6 -23Q-1 -28 4 -23Q9 -28 14 -23Q19 -27 23 -22V0Z" fill="#4a7234"/><path d="M8 0V-24Q11 -26 14 -23Q19 -27 23 -22V0Z" fill="#2c4a28"/><path d="M-9 0V-11Q-8 -17 -2 -17Q4 -17 5 -11V0Z" fill="#16241a"/><path d="M-19 -14q4 -5 8 0q-4 4 -8 0ZM-20 -6q4 -5 8 0q-4 4 -8 0Z" fill="#8fb058"/>`;
const signs = `<!--rock-->${shadow(9)}<path d="M-2 0V-42H2V0Z" fill="#6b4f38"/><path d="M-16 -40H8L14 -35L8 -30H-16ZM16 -27H-7L-13 -22L-7 -17H16Z" fill="#c9b27c"/><path d="M-11 -35H5M-4 -22H11" stroke="#5a4630" stroke-width="1.700"/>`;
const snail = '<!--rock--><ellipse cx="2" cy="0" rx="15" ry="3" fill="#000" opacity=".2"/><path d="M-15 0Q-14 -5 -4 -4H10Q12 -12 17 -12Q22 -11 19 -4Q17 0 12 0Z" fill="#c9b48a"/><path d="M17 -12l-1 -6M19 -11l4 -5" stroke="#c9b48a" stroke-width="1.500" stroke-linecap="round"/><circle cx="-2" cy="-10" r="9" fill="#a5672f"/><path d="M-2 -10q3 -1 2 2t-5 1t-2 -7t9 -1" fill="none" stroke="#e2b46c" stroke-width="1.900" stroke-linecap="round"/>';
const PROPS = [[ball, 13, 56, 7], [cone, 13, 58, 7], [peacock, 20, 48, 3], [wall, 22, 48, 9], [signs, 12, 46, 3], [snail, 13, 30, 2]];
const HORIZON = 'M-10 230V104Q22 112 44 138T106 172T200 178T288 160T352 124T410 92V240H-10Z';
/** The far side of the valley, and the tops of the trees along the bottom. */
const beyond = (a, b) => `<path d="M-10 230V146Q30 150 62 178T130 204T250 206T330 176T410 134V240H-10Z" fill="${b}" opacity=".6"/><path d="M-10 214q8 -14 18 -4q8 -14 20 -2q10 -12 20 0q8 -10 18 0q10 -12 22 0q10 -8 18 2V230H-10ZM410 210q-8 -14 -18 -4q-8 -14 -20 -2q-10 -12 -20 0q-8 -10 -18 0q-10 -12 -22 0q-10 -8 -18 2V230H410Z" fill="${b}"/>`;
const P = (s) => s.trim().split('\n').map((x) => x.split(' | '));
const PLACES = P(`
The Door in the Hedge | It opens both ways. It's in no hurry about either.
Leanlight | The sun gets here at eleven and leaves at one.
Snail's Post | Letters go out on Monday. They don't say which Monday.
The Crooked Branch | You'll see it again.
Peacock Green | They clipped one for a joke. It's laid an egg.
The First Wrong Turn | It's the one that looks right.
Mossy Stair | Hold on to the wall. The wall will hold on to you.
Button Hollow | Everybody loses one here. Nobody's found any.
The Fourth King's Tent | He left the pegs in, and they've rooted.
Robin's Chair | He owns this whole valley and he'll tell you so.
Bracken Edge | There are paths in it, for people under two feet tall.
The Second Wrong Turn | You've been here before. It's moved, though.
Gall Oak | They make the ink here, and the excuses.
The Axe Heads | Twelve hundred of them, melted into one very good stove.
Whisperholt | It says your name, but in a nice way.
The Ladder Orchard | They tried to climb out. The ladders gave apples.
Seven Stiles | There are six. You have to believe in the last one.
The Ash Line | The fire stopped here and said sorry.
Hedgehog Assizes | They meet at dusk. The sentence is always slugs.
Ivo's Bench | It's a good bench, but it isn't the bench.
The Map Maker's Grave | It's roughly here.
Nettle Ladies | Three old sisters and a cloth you can't tear.
Dead End | Somebody's put out a chair and a book.
Treacle Spring | It isn't treacle. Don't let them talk you into it.
The Kitchen Garden | Nine rows of leeks and a man who dreams about leeks.
Bluebell Bottom | You walk round it. Everybody walks round it.
The Sawyer's Regret | He cut one. It fell on his house.
The Bun Gate | Go through it with your hands full.
Owl Parliament | They've agreed on nothing since the spring.
The Turning Path | Stand still and see which of you gets there first.
Clipper's Row | Four hundred shears on the wall. None of them sharp.
Hart's Leap | He looked back once. They put up a stone about it.
The Woven Arch | They married the two trees. It was a lovely day.
Acorn Bank | Bring one, take one, plant one.
Fern Chapel | It has no roof, and it doesn't leak.
The Lost Drummer | He still practises. You can hear him on Thursdays.
Root Bridge | It took ninety years, and nobody lifted a stone.
The Third Wrong Turn | That's the last one. The rest are only paths.
Badger's Front Step | Swept every morning.
The Grandmother Yew | It's older than the kingdom, and it has opinions.
The Ladle Tree | Hang yours up when you've finished.
Hollow Way | A thousand years of feet made it, all of them late.
Woodpecker Yard | Always building, never finished.
The Echo Hedge | It answers, but it thinks about it first.
Thistle Court | Goldfinches only.
Soup Hill | You can smell it from here. Tonight it's parsnip.
The Pruning Hook | She hung it up, and she's never said why.
The Inner Ring | From here on, there aren't any mistakes left to make.
Left, Left, Left | She's walked this one since she was six.
Thornkeep | It's grown since you left the road.`);
const LAND = { name: 'Hollin Vale', queen: 'Queen Perrine Holloway', worlds: WORLDS, places: PLACES, seat: thornkeep, seatW: 112, home: 'Thornkeep', kind: 'hedge', props: PROPS, horizon: HORIZON, beyond };

return { LAND, STORY: HOLLIN };
})();

export const LAND7 = (() => {
// The seventh land: Brackwater, a wooded coast full of rocks. King Osric Tolle, the Wrecker, and the lamp in the wrong place.

const TAR = ['#4a4a52', '#2d2e36', '#1a1b21'], PLANK = ['#9a7a58', '#6d533b', '#433325'], SEA = ['#8fa9ab', '#4f7078', '#2c4a55', '#1a303a'], ROCK = ['#7d8387', '#545c62', '#363d43'], LAMP = '#ffc766', PAPER = '#efe6cc';
const OSRIC = { skin: 1, hair: 'wild', tint: 'grey', beard: 'short', old: 1, eyes: 'tired', chest: ['coat', ['#33343d', '#1d1e25'], ['#c98a3c', '#8a5a24']] };
const PEG = { skin: 3, hair: 'bob', tint: 'black', soft: 1, brow: 'sly', chest: ['jerkin', ['#4f6a70', '#32474d'], ['#c98a3c', '#8a5a24']] };
const COOK = { skin: 0, hair: 'bun', tint: 'fair', soft: 1, round: 1, old: 1, chest: ['tunic', ['#8a5a4a', '#5f3c31'], ['#efe6cc', '#b9ae90']] };
const SKIPPER = { skin: 4, hair: 'short', tint: 'white', beard: 'full', chest: ['coat', ['#2f5568', '#1d3845'], ['#d9b45a', '#93732f']] };

const lampGlow = (x, y, r) => dot(x, y, r, LAMP, 0.12) + dot(x, y, r * 0.6, LAMP, 0.18) + dot(x, y, r * 0.28, '#fff0c4', 0.5);
const lampArt = (s = 1, lit = true) => at(0, 0, s, l('M0 -18V-23M-5 -23h10', '#c98a3c', 2) + f('M-9 -13L0 -19L9 -13Z', '#c98a3c') + f('M-7 -13H7V5H-7Z', lit ? LAMP : '#59636a') + (lit ? f('M0 3Q-6 -2 0 -11Q6 -2 0 3Z', '#fff4d2') : '') + l('M-7 -13V5M7 -13V5M0 -13V-11', '#7a4f1f', 1.8) + f('M-10 5H10V9H-10Z', '#c98a3c'));
const banner = (h = 40, s = 1) => at(0, 0, s, l(`M0 0V${-h}`, PLANK[1], 2) + f(`M0 ${-h}L28 ${-h + 3}L22 ${-h + 13}L28 ${-h + 24}L0 ${-h + 25}Z`, TAR[2]) + at(11, -h + 16, 0.6, lampArt()));
/** The sea, with a few lines of swell. */
const sea = (w, y, c = SEA, seed = 5, n = 15) => { const R = rng(seed); let a = '', b = ''; for (let i = 0; i < n; i++) { const k = (i + 0.6) / n, q = y + k * k * (198 - y), x = R() * w * 0.8 - 20, t = 26 + k * 90; a += `M${x.toFixed(0)} ${q.toFixed(0)}q${(t / 4).toFixed(0)} ${(-3 - k * 6).toFixed(1)} ${(t / 2).toFixed(0)} 0t${(t / 2).toFixed(0)} 0`; if (i % 3 === 0) b += `M${(x + t * 0.3).toFixed(0)} ${(q - 2).toFixed(0)}q8 -4 16 0`; } return box(0, y, w, 200 - y, c[1]) + box(0, y + (200 - y) * 0.5, w, (200 - y) * 0.5 + 1, c[2]) + l(a, c[0], 1.5, 0.6) + l(b, '#eef2ea', 2, 0.75); };
const crag = (x, y, w, t, seed = 4, c = ROCK) => { const R = rng(seed), p = [-1, -0.72, -0.42, -0.12, 0.16, 0.46, 0.74, 1].map((k) => [x + k * w, y - t * (1 - Math.abs(k) ** 1.6) * (0.72 + R() * 0.42)]); const mid = p[4]; return f(`M${p.map((q) => q.map((v) => v.toFixed(1)).join(' ')).join('L')}L${x + w} ${y + 3}H${x - w}Z`, c[0]) + f(`M${mid.map((v) => v.toFixed(1)).join(' ')}L${p.slice(5).map((q) => q.map((v) => v.toFixed(1)).join(' ')).join('L')}L${x + w} ${y + 3}H${x + w * 0.1}L${x + w * 0.24} ${y - t * 0.4}Z`, c[1]) + l(`M${x - w * 0.5} ${y - t * 0.2}l${w * 0.2} ${-t * 0.22}M${x - w * 0.2} ${y - t * 0.1}l${w * 0.12} ${-t * 0.3}`, c[2], 1.4, 0.6) + l(`M${x - w * 1.05} ${y + 2}q${w * 0.25} -4 ${w * 0.5} 0t${w * 0.5} 0t${w * 0.5} 0t${w * 0.6} 0`, '#eef2ea', 2, 0.7); };
/** A house made from half a ship, keel to the sky. */
const hull = (x, y, s, { lit, c = PLANK } = {}) => at(x, y, s, f('M-24 0Q-26 -22 0 -31Q26 -22 24 0Z', c[0]) + f('M0 -31Q26 -22 24 0H9Q13 -18 0 -31Z', c[1]) + l('M-22 -8Q0 -13 22 -8M-19 -16Q0 -22 19 -16', c[2], 1.1, 0.7) + l('M0 -33V-29M-5 -31.500H5', c[2], 2) + f('M-6 0V-9Q0 -15 6 -9V0Z', lit ? LAMP : TAR[2]) + dot(-14, -5, 2.4, lit ? LAMP : TAR[1]));
/** The Lantern: a lighthouse on a crag, with everything the sea has brought nailed to it. k = 0 (a light and a rock) … 1. */
function lantern(k = 1, lit = false) {
  let o = '<ellipse cx="0" cy="3" rx="104" ry="8" fill="#1a303a" opacity=".45"/>';
  if (k > 0.55) o += crag(-62, 2, 38, 26, 7) + crag(66, 2, 36, 30, 12);
  o += crag(0, 3, 60, 40, 3);
  if (k > 0.55) o += hull(-68, -17, 0.82, { lit }) + hull(68, -21, 0.78, { lit }) + l('M-52 -20Q-38 -14 -28 -28M52 -23Q40 -18 30 -30', PLANK[1], 2);
  if (k > 0.3) o += hull(-34, -26, 0.78, { lit }) + hull(35, -27, 0.72, { lit, c: ['#7f8a86', '#55605e', '#333c3c'] });
  // the tower: striped in tar, a little crooked
  o += f('M-15 -30L-9 -104H10L16 -30Z', '#d8d2c0') + f('M3 -30L4 -104H10L16 -30Z', '#a9a28f') + f('M-13.600 -48L-12.200 -65H12.900L14.300 -48ZM-10.800 -82L-9.700 -96H11L12 -82Z', TAR[1]) + f('M3.500 -48L3.600 -65H12.900L14.300 -48ZM3.800 -82L3.900 -96H11L12 -82Z', TAR[2]) + f('M-5 -30V-40Q0 -46 5 -40V-30Z', lit ? LAMP : TAR[2]) + f('M-3 -70v-5q2.500 -4 5 0v5Z', lit ? LAMP : TAR[1]);
  o += f('M-16 -104H17V-108H-16Z', PLANK[1]) + l('M-15 -108V-114M-7 -108V-114M8 -108V-114M16 -108V-114M-16 -114H17', PLANK[2], 1.2) + lampGlow(0, -118, lit ? 34 : 22) + f('M-8 -108V-126H9V-108Z', LAMP) + dot(0.5, -117, 5, '#fff4d2') + l('M-8 -108V-126M0 -126V-122M9 -108V-126', TAR[2], 1.8) + f('M-12 -126L0 -138L13 -126Z', TAR[1]) + f('M0 -138L13 -126H3Z', TAR[2]);
  if (k > 0.55) o += l('M-24 -34L-46 -60M-46 -60v-16M-54 -70h16', PLANK[1], 2.4) + at(26, -58, 0.8, l('M0 30V-6', PLANK[1], 2.4)) + at(26, -64, 0.75, banner(26));
  return o;
}
const ship = (x, y, s, { c = PLANK, sail = '#e6dcc0', dark, tilt = 0 } = {}) => at(x, y, s, l('M-14 -8V-62M14 -8V-56M-42 -12L-56 -24', dark || c[2], 2.6) + f('M-32 -56Q-14 -50 2 -57V-22Q-14 -14 -32 -21Z', dark || sail) + f('M2 -50Q15 -45 28 -51V-22Q15 -15 2 -21Z', dark || '#bdb294') + f('M-44 -14H36L42 -20L36 2Q0 9 -34 2Z', dark || c[0]) + f('M10 -14H36L42 -20L36 2Q20 6 4 6Z', dark || c[1]) + (dark ? '' : l('M-38 -7H37', c[2], 1.4)), tilt ? ` rotate(${tilt})` : '');
const gulls = (d, c = '#eef2ea') => l(d.map(([x, y, s]) => `M${x - 7 * s} ${y - 2 * s}q${4 * s} ${-4 * s} ${7 * s} ${2 * s}q${3 * s} ${-6 * s} ${7 * s} ${-2 * s}`).join(''), c, 1.8);
const text = (t, x, y, s = 11, c = '#2d2620', extra = '') => `<text x="${x}" y="${y}" font-family="Georgia, serif" font-size="${s}" fill="${c}"${extra}>${t}</text>`;
const MID = ' text-anchor="middle"';
function king(s = 1, c = '#8e2a2e') { return at(0, 0, s, f('M-9 0L-10 -26Q-8 -38 0 -38Q9 -38 10 -26L9 0Z', c) + dot(0, -44, 6.5, '#d9a98a') + f('M-7 -47L-8 -56L-3 -52L0 -59L3 -52L8 -56L7 -47Z', '#e2ad4b')); }
function osric(s = 1) { return at(0, 0, s, f('M-13 0L-10 -30Q-8 -40 0 -40Q8 -40 10 -30L13 0Z', TAR[1]) + f('M2 -40Q8 -40 10 -30L13 0H4Z', TAR[2]) + dot(0, -46, 6.5, '#d9a882') + f('M-9 -45Q-13 -58 -3 -58L0 -62L4 -58Q12 -56 9 -44Q5 -51 -4 -51Z', '#8c8b88') + f('M-6 -44Q0 -34 6 -44Q6 -36 0 -35Q-6 -36 -6 -44Z', '#8c8b88')); }
/** One of the boat crews: oilskin hat, long hook. */
const crew = (x, y, s, c = '#4f6a70') => at(x, y, s, f('M-12 0L-13 -34Q-10 -46 0 -46Q10 -46 13 -34L12 0Z', c) + f('M3 -45Q10 -44 13 -34L12 0H5Z', TAR[1], 0.5) + dot(0, -52, 7, '#c79068') + f('M-13 -53Q-9 -65 1 -65Q10 -64 11 -54L6 -55Q0 -58 -5 -54Z', '#c98a3c') + l('M15 4V-72q0 -9 -7 -9q-6 0 -6 6', PLANK[1], 2.4));
/** The book of names. */
const ledger = (x, y, s, rows, extra = '') => at(x, y, s, f('M-84 -50H84V54H-84Z', PLANK[2]) + f('M-80 -52Q-40 -58 0 -50Q40 -58 80 -52V48Q40 42 0 50Q-40 42 -80 48Z', PAPER) + f('M0 -50Q40 -58 80 -52V48Q40 42 0 50Z', '#dccfae') + l('M0 -50V50', '#a9966e', 1.6) + rows) + extra;
const names = (a, x, y0 = -36, s = 8.6) => a.map((n, i) => text(n, x, y0 + i * 13, s, '#3b3027', ' font-style="italic"')).join('');
const boards = (w, c = PLANK) => box(0, 0, w, 200, c[1]) + Array.from({ length: Math.ceil(w / 34) }, (_, i) => box(i * 34, 0, 1.6, 200, c[2]) + dot(i * 34 + 8, 16 + ((i * 53) % 150), 1.6, c[2])).join('');

const BRACKWATER = (panel) => {
  const W = 360, H = 200, h2 = 172, wide = (...p) => panel(W, ...p), half = (...p) => panel(h2, ...p);
  const dusk = ['#33464f', '#6f8587', '#c4b48f'], night = ['#0f1a22', '#1b2d38', '#2f4750'];
  return [
    { id: 'b-open', at: 6001, title: 'Brackwater', opening: true, page: [
      { cap: 'Brackwater. More rocks than fish, and trees right down to the tide. There was one light on the whole coast, and it was a beautiful light. It was in the wrong place.', draw: () => wide(bands(W, H, dusk, 6), f('M0 118Q50 88 110 104L128 124H0Z', '#2c4038'), f('M4 104l7 -22l7 22ZM24 96l8 -26l8 26ZM48 94l8 -24l8 24ZM74 96l7 -22l7 22ZM98 104l6 -18l6 18Z', '#22332d'), sea(W, 122), at(236, 152, 0.98, lantern(1, true)), f('M236 36L-10 12V74Z', LAMP, 0.2), crag(60, 178, 34, 26, 9), crag(132, 190, 26, 18, 21), gulls([[70, 40, 1], [96, 54, 0.8], [330, 60, 1]])) },
      { half: 1, cap: 'Down on the beach, some people were carrying a piano out of the sea. They were being very careful with it.', draw: () => half(bands(h2, H, dusk), sea(h2, 96, SEA, 8, 10), f('M0 200V150Q90 134 172 156V200Z', '#a9997a'), at(84, 132, 1, f('M-34 -4V-40H34V-4Z', '#3b2820') + f('M8 -40H34V-4H20Z', '#281a15') + box(-36, -26, 72, 7, '#efe6cc') + l('M-30 -26v4M-24 -26v4M-18 -26v4M-12 -26v4M-6 -26v4M0 -26v4M6 -26v4M12 -26v4M18 -26v4M24 -26v4M30 -26v4', K, 1.8)), crew(34, 186, 1), crew(136, 186, 1, '#6a5a4a'), crew(88, 212, 0.95, '#3f5560')) },
      { half: 1, say: 'Finders keepers. We always look for the owners first. We look for about a minute.', who: 'Peg, of the boat crews', draw: () => half(bands(h2, H, ['#4f7078', '#8fa9ab', '#c9bf9f']), face(PEG, 8, 32, 156)) },
      { cap: 'Everything in the town had been something else. The church door was a rudder. The inn was the front half of a ship called Patience.', draw: () => wide(bands(W, H, ['#5d6f72', '#9aa394', '#d3c6a0']), box(0, 150, W, 50, '#6f6653'), hull(66, 156, 2.3), hull(300, 158, 2.2, { c: ['#7f8a86', '#55605e', '#333c3c'] }), at(184, 158, 1, f('M-40 0V-58Q-34 -92 20 -98L52 -108Q44 -44 38 0Z', PLANK[0]) + f('M10 -96L52 -108Q44 -44 38 0H16Q28 -50 10 -96Z', PLANK[1]) + l('M-39 -20H40M-40 -42H43M-36 -66H46', PLANK[2], 1.4) + f('M-14 0V-28Q-3 -38 8 -28V0Z', TAR[2]) + box(-30, -58, 58, 15, PAPER) + text('PATIENCE', -1, -47, 10, '#2d2620', `${MID} font-weight="700"`)), at(248, 192, 1.35, king(1, '#4a5f7a'))) }] },
    { id: 'b-names', at: 6200, title: 'The big book', page: [
      { cap: 'The king of Brackwater was at his desk. He didn\'t look up. He was copying something out of a wet logbook, in very neat writing.', draw: () => wide(boards(W, ['#6a5846', '#4a3c30', '#2f261f']), dot(92, 96, 120, LAMP, 0.14), box(0, 156, W, 44, '#38291e'), box(0, 156, W, 5, PLANK[1]), at(92, 156, 1.5, candle(1)), face(OSRIC, 118, 30, 132), box(0, 160, W, 44, '#38291e'), f('M116 160L128 148H238L252 160Z', PAPER), l('M182 148V160', '#a9966e', 1.4), l('M226 156L262 116', PAPER, 3), f('M258 122Q262 100 280 92Q280 110 262 122Z', '#d8d2c0')) },
      { half: 1, say: 'Forty-one hands. The cook could play the fiddle. Do you know how you spell Anstruther?', who: 'King Osric', draw: () => half(bands(h2, H, ['#2f261f', '#6a5846']), dot(20, 160, 90, LAMP, 0.16), face(OSRIC, 8, 32, 156)) },
      { half: 1, cap: 'There were eleven of these books. He\'d filled every one of them himself.', draw: () => half(boards(h2, ['#6a5846', '#4a3c30', '#2f261f']), box(0, 160, h2, 9, PLANK[0]), Array.from({ length: 11 }, (_, i) => { const x = 10 + i * 14, t = 92 + ((i * 29) % 26); return box(x, 160 - t, 12.500, t, ['#5f3c31', '#33464f', '#4a4a52', '#3f4a34'][i % 4]) + box(x, 160 - t + 12, 12.500, 5, '#c98a3c') + box(x + 9, 160 - t, 3.500, t, '#000', 0.25); }).join('')) },
      { cap: 'Bram read a page. Then he read another. After that he sat on the stairs for a while.', draw: () => wide(box(0, 0, W, H, '#38291e'), dot(180, 90, 150, LAMP, 0.12), ledger(180, 102, 1.7, names(['Tam Anstruther', 'Joss Hale, cook', 'Peter Hale', 'Little Finn', 'Ruy de Castro', 'The other Finn'], -74) + names(['Noll Cray', 'Wim Oster', 'Wim Oster\'s boy', 'Abel Quist', 'A man called Red', 'Sorrel (a dog)'], 8))) }] },
    { id: 'b-supper', at: 6400, title: 'What they eat', page: [
      { cap: 'They gave him supper. The plates didn\'t match, and nor did the forks. Every one of them had somebody\'s initials on it.', draw: () => wide(box(0, 0, W, H, '#5a4636'), hatch(0, 0, W, 200, { c: '#3f3026', gap: 22, lean: 0, o: 0.6 }), [[66, 104, 44, '#dfe3df', 'A.Q.'], [180, 100, 50, '#d9c79f', 'J.H.'], [296, 106, 43, '#b9c9cc', 'W.O.']].map(([x, y, r, c, t]) => dot(x + 3, y + 5, r, '#000', 0.25) + dot(x, y, r, c) + dot(x, y, r * 0.72, '#fff', 0.35) + `<g transform="translate(${x} ${y}) rotate(-24)">${f('M-20 0Q-6 -11 12 -2L22 -8V9L12 3Q-6 11 -20 0Z', '#8fa3a6') + f('M-16 2Q-4 9 12 3L22 9L12 -1Q-2 6 -16 2Z', '#5f757a') + dot(-13, -1, 1.300, K)}</g>` + text(t, x, y + r * 0.88, 9, '#6b5a40', MID)).join(''), l('M120 66V140M116 66v14q4 5 8 0v-14M240 64V140', '#c9cdc6', 3.4), f('M237 64q8 6 6 34h-6Z', '#c9cdc6')) },
      { half: 1, say: 'Before the lamp we ate limpets. Have you ever eaten a limpet, love? You\'ve eaten a boot, then.', who: 'The cook', draw: () => half(bands(h2, H, ['#8a5a4a', '#c79a78']), face(COOK, 8, 32, 156)) },
      { half: 1, cap: 'There were nineteen children at the table. They were called Patience, Swift, Good Intent and Mary of Leith.', draw: () => half(bands(h2, H, ['#5a4636', '#8f6f52']), Array.from({ length: 9 }, (_, i) => { const r = Math.floor(i / 5), x = 18 + (i % 5) * 34 + r * 17, y = 134 + r * 44; return at(x, y, 0.62, nobody(['#4f6a70', '#8a5a4a', '#6a5a34', '#3f4a5a'][i % 4]) + dot(0, -82, 13, ['#d9a882', '#a97350', '#e6bd9c'][i % 3]) + f('M-14 -82Q-14 -100 0 -100Q14 -100 14 -82Q6 -92 -14 -82Z', ['#2c2829', '#a3522c', '#cda863', '#5d3f2a'][i % 4])); }).join(''), box(0, 176, h2, 24, PLANK[1])) },
      { say: 'Go on, then. Tell them which winter they should\'ve been hungry.', who: 'Peg', draw: () => wide(bands(W, H, ['#2f261f', '#5a4636', '#8f6f52']), dot(330, 150, 110, LAMP, 0.18), face({ ...PEG, brow: 'hard' }, 18, 30, 144), bust(11, 'sad', 210, 40, 130, { flip: true })) }] },
    { id: 'b-lamp', at: 6600, title: 'Two hundred and six steps', page: [
      { cap: 'He climbed up at night to put it out. He\'d made up his mind on the beach. He\'d brought a bucket.', draw: () => wide(box(0, 0, W, H, '#262a30'), dot(180, 10, 150, LAMP, 0.16), Array.from({ length: 9 }, (_, i) => { const a = i * 0.52, x = 180 + Math.cos(a + 2.9) * (150 - i * 9), y = 196 - i * 21; return f(`M${x - 30} ${y}h60v8h-60Z`, ROCK[0]) + f(`M${x - 30} ${y + 8}h60l-6 9h-48Z`, ROCK[2]); }).join(''), at(100, 174, 1.55, king(1, '#4a5f7a')), at(124, 162, 1, f('M-10 -16H10L7 2H-7Z', '#8f9a9c') + l('M-10 -16Q0 -34 10 -16', '#8f9a9c', 1.8))) },
      { half: 1, say: 'Go ahead. I\'ve done it nine times. They light it again before I\'m down the stairs.', who: 'King Osric', draw: () => half(bands(h2, H, ['#1a1b21', '#4a3a2a']), lampGlow(150, 60, 110), face(OSRIC, 8, 32, 156)) },
      { half: 1, cap: 'So he\'d taken the job himself. If it was going to be done, he said, then it should be done by someone who wrote it down.', draw: () => half(bands(h2, H, night), lampGlow(86, 84, 120), at(86, 122, 4, lampArt()), f('M172 200V150Q140 138 120 122L106 116Q100 122 108 128L122 140Q124 170 140 200Z', '#d9a882'), f('M172 200V150L146 140L134 188L140 200Z', TAR[1])) },
      { cap: 'Bram put down the bucket. Out in the dark, something small was coming towards the light. It thought it was coming home.', draw: () => wide(bands(W, H, night, 4), sea(W, 104, ['#5f7f86', '#1f3640', '#152832', '#0d1a22'], 12), f('M360 -6V84L96 116L84 108Z', LAMP, 0.18), ship(84, 118, 0.5), crag(178, 158, 34, 30, 9, ['#2c363c', '#1c2429', '#0f1519']), crag(262, 182, 44, 34, 17, ['#2c363c', '#1c2429', '#0f1519']), crag(120, 186, 22, 15, 5, ['#2c363c', '#1c2429', '#0f1519'])) }] },
    { id: 'b-first', at: 6800, title: 'The first name', page: [
      { cap: 'The first page of the first book had only one name on it. The writing was a child\'s.', draw: () => wide(box(0, 0, W, H, '#2f2219'), dot(180, 100, 140, LAMP, 0.13), ledger(180, 102, 1.7, text('Edwin Tolle', -72, -6, 13, '#3b3027'))) },
      { half: 1, say: 'My brother was out late with the boat. I was eight. I thought, he\'ll want a light.', who: 'King Osric', draw: () => half(bands(h2, H, ['#1a1b21', '#3a3a40', '#5a4a38']), face({ ...OSRIC, eyes: 'closed', wet: 1 }, 8, 32, 156)) },
      { half: 1, cap: 'He\'d carried it up to the highest place he could find. It was heavy, and he was proud of himself.', draw: () => half(bands(h2, H, night), f('M0 200L60 120L86 84L118 112L172 200Z', ROCK[2]), f('M86 84L118 112L172 200H112Z', '#22292e'), lampGlow(98, 50, 72), at(84, 88, 0.95, f('M-7 0L-7 -20Q0 -30 7 -20L7 0Z', '#4f6a70') + dot(0, -31, 5.5, '#d9a882') + f('M-7 -31Q-5 -40 2 -39Q8 -37 6 -30Q0 -36 -7 -31Z', '#5d3f2a') + l('M4 -20L14 -34', '#4f6a70', 4)), at(98, 58, 1, lampArt())) },
      { cap: 'It was on the wrong rock. The boat broke up at four in the morning. There was a ship\'s store of flour behind it, and the village ate until spring, and nobody ever told him to move the lamp.', draw: () => wide(bands(W, H, ['#5f6f74', '#a3a797', '#dccfa6']), sea(W, 112, ['#c4cfc6', '#7f979a', '#557277', '#38545c'], 9), crag(206, 146, 60, 46, 6), at(126, 160, 1, f('M-34 0Q-24 -10 0 -8L20 -20L14 2Z', PLANK[0]) + l('M-4 -8L-18 -40', PLANK[2], 3)), l('M260 160l26 -5M52 172l30 4M300 178l22 -3', PLANK[1], 5), [[330, 156], [40, 150], [286, 190]].map(([x, y]) => at(x, y, 1, f('M-12 0Q-15 -16 0 -18Q15 -16 12 0Z', PAPER) + l('M-5 -18q5 -5 10 0', '#a9966e', 2.2))).join('')) }] },
    { id: 'b-moved', at: 7000, title: 'The right rock', page: [
      { say: 'Then let\'s move it.', who: 'Bram', draw: () => wide(bands(W, H, ['#33464f', '#7d8f8a', '#d9bf8c']), bust(11, 'cool', 24, 30, 146), at(276, 152, 3.7, lampArt(1, false))) },
      { half: 1, say: 'You know what it weighs? You know what it costs?', who: 'King Osric', draw: () => half(bands(h2, H, ['#33343d', '#7d8f8a']), face({ ...OSRIC, eyes: 'wide' }, 8, 32, 156)) },
      { half: 1, cap: 'It weighed forty people. They came one at a time, and not one of them would look at the others.', draw: () => half(bands(h2, H, ['#4f7078', '#a3a797', '#e2cf9f']), f('M0 200L172 116V200Z', ROCK[1]), l('M8 172L168 88', PLANK[1], 6), [[22, 0], [52, 1], [112, 2], [146, 3]].map(([x, i]) => at(x, 190 - x * 0.48, 0.58, nobody(['#4f6a70', '#6a5a4a', '#8a5a4a', TAR[1]][i]) + dot(0, -82, 13, '#c79068'))).join(''), at(84, 122, 2.1, lampArt(1, false))) },
      { cap: 'The first ship came by at dusk. It saw the light, and it steered round the rocks, and it was gone. Nobody cheered. They could all count what was in it.', draw: () => wide(bands(W, H, ['#3b3a4f', '#8f6a63', '#e2ad72'], 5), sea(W, 116, ['#d9b48c', '#6a6a74', '#454c5a', '#2c3644'], 14), ship(248, 128, 0.72, { dark: '#2a2a35' }), crag(30, 134, 40, 34, 8, ['#4a4550', '#36333e', '#25232c']), at(24, 98, 0.8, lampArt()), lampGlow(24, 94, 40), Array.from({ length: 8 }, (_, i) => at(108 + i * 30, 214 + (i % 2) * 5, 0.75, nobody('#1d1c25'))).join('')) },
      { move: 1, cap: 'In the morning it was back. The captain wanted to know if this was a harbour now, because he\'d been looking for one for thirty years. He\'d brought flour, and he wanted paying for it. Osric tore the last page out of the last book, and gave it to Bram. There weren\'t going to be any more names.', draw: () => wide(bands(W, H, ['#8fb3b4', '#cfd3b4', '#f3dfae'], 7), sea(W, 110, ['#e6ead6', '#7fa0a2', '#5a8087', '#3f646c'], 19), ship(84, 142, 0.98), box(0, 164, 262, 7, PLANK[0]), l('M20 170V200M90 170V200M160 170V200M230 170V200', PLANK[1], 7), at(150, 164, 1.15, osric()), at(186, 164, 1, f('M-14 0Q-17 -18 0 -20Q17 -18 14 0Z', PAPER) + l('M-6 -20q6 -6 12 0', '#a9966e', 2.4)), at(222, 164, 1.15, f('M-11 0L-10 -28Q-8 -38 0 -38Q8 -38 10 -28L11 0Z', '#2f5568') + dot(0, -45, 6.5, '#84543a') + f('M-6 -43Q0 -30 6 -43Q8 -32 0 -30Q-8 -32 -6 -43Z', '#dedbd2') + f('M-9 -49H10V-52L6 -57H-6Z', '#1d3845')), at(304, 74, 0.72, f('M-56 -40H54L58 44L-52 48Z', PAPER) + l('M-56 -40H54L58 44L-52 48Z', '#8a7a52', 2) + text('3 … Nd7', 0, 13, 24, '#2d2620', `${MID} font-weight="700"`), ' rotate(4)')) }] },
  ];
};

/** The road above the shore. Five skies; the light gets nearer. */
const day = (id, night, light, sky, far, ground) => ({ id: `wreck-${id}`, kind: 'wreck', air: 'wreck', night, light, sky, far, ground, bed: night ? '#16191d' : '#45413a', rim: night ? '#0d0f12' : '#2a2723' });
const WORLDS = [
  day('slack', false, [96, 100, 14, '#f7f0d8'], ['#6d8a92', '#a9bab4', '#e0d9ba'], ['#7f9294', '#6f7a68'], ['#7a8662', '#626f53', '#4b5743', '#353f34']),
  day('blow', false, [286, 88, 13, '#fbfaea'], ['#4f7f92', '#92b3b6', '#d3dcc6'], ['#738c90', '#64766a'], ['#6f8a66', '#567257', '#3f5847', '#2c4038']),
  day('squall', false, [206, 92, 11, '#dfe3dd'], ['#2f3d46', '#5d6d70', '#a3a68f'], ['#4a595e', '#4f5a4f'], ['#59664f', '#455142', '#343e36', '#242c29']),
  day('tide', false, [82, 142, 24, '#ffcf94'], ['#3f3f55', '#a56f60', '#eebc80'], ['#6f6068', '#6a5a4a'], ['#7a6a4a', '#5f5440', '#474037', '#302d2b']),
  day('night', true, [312, 86, 13, '#e6eaea'], ['#080f16', '#17262f', '#3a4f57'], ['#1c2c34', '#222e2e'], ['#283630', '#1f2a27', '#171f1f', '#101617']),
];
const shadow = (w) => `<ellipse cx="${w * 0.35}" cy="0" rx="${w}" ry="${w * 0.17}" fill="#000" opacity=".22"/>`;
const anchor = `<!--rock-->${shadow(13)}<g transform="rotate(16)"><path d="M0 -2V-38M-9 -30H9" stroke="#4a4a52" stroke-width="4" stroke-linecap="round"/><path d="M-16 -14Q-13 1 0 1Q13 1 16 -14" fill="none" stroke="#4a4a52" stroke-width="4.200" stroke-linecap="round"/><path d="M-20 -12L-15 -21L-11 -12ZM20 -12L15 -21L11 -12Z" fill="#4a4a52"/><circle cx="0" cy="-42" r="4" fill="none" stroke="#6a6a72" stroke-width="2.400"/></g>`;
const boatHouse = `${shadow(20)}<g transform="scale(.92)">${hull(0, 0, 1)}</g>`;
const pots = `<!--rock-->${shadow(14)}<path d="M-15 0V-9Q-15 -16 -5 -16Q5 -16 5 -9V0ZM-3 -15Q-3 -27 6 -27Q15 -27 15 -18V-9H5" fill="#9a7a58"/><path d="M-15 -5H5M-12 -14V0M-5 -16V0M2 -14V0M-1 -21H14M4 -27V-15M11 -25V-9" stroke="#433325" stroke-width="1.300"/>`;
const gullRock = `<!--rock-->${shadow(15)}<path d="M-15 0L-10 -14L1 -19L11 -11L16 0Z" fill="#7d8387"/><path d="M1 -19L11 -11L16 0H4Z" fill="#545c62"/><path d="M-7 -21Q-9 -31 1 -31Q3 -36 7 -35L12 -33L7 -31Q8 -23 0 -20Q-6 -19 -13 -23Z" fill="#efeee4"/><path d="M-13 -23Q-7 -29 1 -28Q1 -22 -4 -21Z" fill="#8d999d"/><path d="M-1 -20V-16M2 -20V-17" stroke="#c98a3c" stroke-width="1.400"/>`;
const buoy = `<!--rock-->${shadow(12)}<path d="M-13 -2Q0 6 14 -2L10 -13H-10Z" fill="#a5482f"/><path d="M3 -13H10L14 -2Q8 2 2 2Z" fill="#6f2c20"/><path d="M-8 -13L-3 -40H3L8 -13M-6 -24H6" fill="none" stroke="#2d2e36" stroke-width="2.200"/><path d="M-4 -26Q-4 -33 0 -34Q4 -33 4 -26Z" fill="#d9b45a"/><circle cx="0" cy="-43" r="3.400" fill="#ffc766"/>`;
const lady = `<!--rock-->${shadow(10)}<path d="M-5 0Q-10 -16 -3 -27Q-6 -34 0 -38Q7 -38 7 -31L11 -29L7 -27Q6 -23 8 -18Q9 -8 4 0Z" fill="#d8cdb0"/><path d="M-3 -27Q-10 -30 -6 -37Q-1 -43 5 -38Q-1 -36 0 -30Q-1 -20 -9 -13Q-8 -20 -3 -27Z" fill="#a5672f"/><path d="M-5 0Q-10 -14 -5 -21Q2 -12 8 -14Q8 -6 4 0Z" fill="#4f7078"/>`;
const PROPS = [[anchor, 14, 48, 4], [boatHouse, 24, 38, 5], [pots, 15, 34, 5], [gullRock, 16, 42, 7], [buoy, 13, 52, 3], [lady, 11, 48, 2]];
const HORIZON = 'M-10 230V172Q10 160 26 164L34 144L42 164L50 140L59 166L68 146L78 170Q92 178 110 180H410V240H-10Z';
/** The open sea, its rocks, and the woods going down to it. */
const beyond = (a, b) => `<path d="M60 180H410V226H-10V196Q40 178 60 180Z" fill="#6f9096" opacity=".8"/><path d="M120 190h46M196 186h60M286 192h52M150 200h70M250 204h84" stroke="#e6ecE4" stroke-width="1.800" stroke-linecap="round" opacity=".55"/><path d="M302 190L310 172L318 180L326 164L336 190ZM352 196L359 182L368 196ZM116 194L122 184L130 194Z" fill="${b}"/><path d="M96 180l2 -14M89 180h16l-3 5h-10ZM98 166q9 5 0 11Z" stroke="#2d2e36" stroke-width="1.200" fill="#e6dcc0"/>`;
const P = (s) => s.trim().split('\n').map((x) => x.split(' | '));
const PLACES = P(`
The Welcome Post | It was a mast once. It's been welcomed too.
Limpet Row | They hold on. That's all they do, and they're the best at it.
The Rudder Church | On rough nights it still tries to turn.
Salt Stile | Lick your lips. That's lunch.
Good Intent | A street named after a ship, and paved with it.
Gull Tax | They take one chip in three.
The Net Loft | Forty miles of string and one kitten.
Rope's End | It's where the rope ends.
Cabin Corner | Everybody here sleeps in a drawer.
The Tilted Chapel | They stand at an angle to sing. It sounds fine.
Barnacle Bill's | He's a barnacle.
The Tar Pits | Don't sit down.
Halfway Wreck | They were having breakfast. The table's still laid.
Drift Wood | It walked up the beach and started growing again.
Whelk Hill | An old kitchen, thrown out one supper at a time.
The Captain's Garden | Cabbages, planted in lines, saluting.
Three Bells | They ring them for the tide. The tide doesn't need telling.
The Glass Beach | Four hundred years of bottles, and not a sharp one left.
Mermaid's Elbow | The rest of her's further along.
The Long Haul | Everybody takes hold of the rope. You too.
Cask Lane | It rolls when it's wet. So will you.
The Button Box | Eleven thousand, all sorted. Nobody's allowed to ask from what.
Seal Assembly | They've heard about you.
The Weather Widow | She knows by her knee. The knee's never wrong.
Patience | Bed, breakfast and half a ship.
Otter's Till | He pays in shells.
Cork Street | The houses float. They've only had to once.
The Compass Rose | It's a rose, but it does lean north.
Kelp Market | Fresh, dried, or worn.
The Unlucky Cat | She's come off four ships. The ships were unlucky.
Lost Oar | Somebody went round in circles here for a week.
Crab Assizes | Guilty, but only sideways.
The Hook Maker | You choose your own. It chooses you back.
Fiddler's Rock | On still nights you can hear him. He's very good.
The Mending Wall | Nets on Monday, sails on Tuesday, people on Wednesday.
The Piano | It's dried out. It plays everything but the low ones.
Sorrel's Kennel | She swam. She's got the best chair in Brackwater.
The Flour Cellar | It still smells of that winter.
Ebb Lane | It's only a lane for six hours.
The Letter Pool | Bottles, mostly. He answers every one.
Black Shingle | The sea breathes in here, and you wait for it to breathe out.
The Sand Clock | They turn it over at high water.
The Quiet Slip | One small boat with a good coat of paint. It's never been out.
The Inkmaker | One customer, and he's never been late to pay.
The Two Hundred Steps | There are two hundred and six. They're proud of the six.
Candle End | It's where they keep the old ones. You don't throw a light away.
Tolle's Stair | One brother carved it. The other one's never used it.
The Wrong Rock | It has the best view on the coast.
The Lamp Room | It's warm, it's bright, and he can't stand it.
The Lantern | Look where it's shining now.`);
const LAND = { name: 'Brackwater', queen: 'King Osric Tolle', worlds: WORLDS, places: PLACES, seat: lantern, seatW: 112, home: 'The Lantern', kind: 'wreck', props: PROPS, horizon: HORIZON, beyond };

return { LAND, STORY: BRACKWATER };
})();

export const LAND8 = (() => {
// The eighth land: Oldenshaw, the oldest forest there is. Queen Maud the Unread, and a hundred thousand books.

const BARK = ['#8b6b52', '#5e4636', '#3b2c24', '#261d19'], MOSS = ['#8c9a4f', '#5f7040', '#3d4c30', '#263122'], PAGE = ['#f1e8cf', '#cdbf9b'], GLOW = '#ffd58a', INKY = ['#2a2b38', '#15161f'];
const SPINES = ['#7a3b34', '#3f5a4a', '#8a6a34', '#34495e', '#5a3f5c', '#94724a', '#2f4a4f'];
const MAUD = { skin: 4, hair: 'afro', tint: 'grey', soft: 1, old: 1, chest: ['coat', ['#4a3352', '#2f2036'], ['#d9b45a', '#93732f']] };
const HUSH = { skin: 0, hair: 'bald', tint: 'white', beard: 'goatee', old: 1, thin: 1, specs: 1, chest: ['tunic', ['#5f7040', '#3d4c30'], ['#f1e8cf', '#cdbf9b']] };
const PIP = { skin: 2, hair: 'bun', tint: 'red', soft: 1, young: 1, eyes: 'wide', chest: ['tunic', ['#5f7040', '#3d4c30'], ['#f1e8cf', '#cdbf9b']] };

/** Books on a shelf, no two the same. */
const books = (x, y, w, t, seed = 3) => { const R = rng(seed); let o = '', q = x; for (let i = 0; q < x + w - 3; i++) { const b = Math.min(3 + R() * 5.500, x + w - q), h = t * (0.66 + R() * 0.32), c = SPINES[Math.floor(R() * 7)]; if (R() < 0.07) { q += b; continue; } o += box(q, y - h, b - 0.6, h, c) + box(q + b * 0.6, y - h, b * 0.4 - 0.6, h, '#000', 0.22); if (R() < 0.45) o += box(q, y - h * 0.78, b - 0.6, 1.500, '#d9b45a'); q += b; } return o; };
const shelves = (x, y, w, t, rows, seed = 4) => Array.from({ length: rows }, (_, i) => { const h = t / rows, q = y + (i + 1) * h; return books(x, q - 2.500, w, h - 5, seed + i * 7) + box(x, q - 3, w, 3.200, BARK[0]) + box(x, q, w, 1, K, 0.5); }).join('');
const closed = (s = 1, c = MOSS[2]) => at(0, 0, s, f('M-13 -9Q-6 -13 0 -9Q6 -13 13 -9V9Q6 5 0 9Q-6 5 -13 9Z', PAGE[1]) + f('M-11 -10H11V8H-11Z', '#7a3b34') + f('M5 -10H11V8H5Z', '#532620') + box(-11, 5, 22, 3, PAGE[0]) + dot(0, -2, 3, '#d9b45a') + box(-9, -10, 2, 15, '#d9b45a', 0.8));
const banner = (h = 40, s = 1) => at(0, 0, s, l(`M0 0V${-h}`, BARK[1], 2) + f(`M0 ${-h}H26V${-h + 27}Q13 ${-h + 21} 0 ${-h + 27}Z`, MOSS[1]) + at(13, -h + 12, 0.72, closed()));
/** One of the great trees, hollowed out: roots, a trunk with lit windows, a crown. */
const giant = (x, y, s, { lit, win = 3, seed = 2, crown = 1 } = {}) => {
  const R = rng(seed); let o = '';
  if (crown) o += [[-26, -112, 21], [25, -114, 22], [-9, -128, 24], [12, -130, 20], [-40, -99, 13], [41, -100, 14]].map(([a, b, r]) => dot(a, b, r * (0.92 + R() * 0.16), MOSS[2])).join('') + [[-28, -118, 14], [-6, -136, 16], [22, -122, 13]].map(([a, b, r]) => dot(a, b, r, MOSS[1])).join('') + [[-32, -123, 6], [-10, -143, 7], [18, -128, 6]].map(([a, b, r]) => dot(a, b, r, MOSS[0], 0.8)).join('');
  o += f('M-34 0Q-18 -8 -17 -34L-15 -88Q-18 -104 -30 -112L-24 -115Q-10 -104 -4 -98Q2 -108 14 -118L20 -114Q13 -100 15 -86L17 -34Q18 -8 36 0Q20 3 12 -3Q4 4 -4 -2Q-16 4 -34 0Z', BARK[0]);
  o += f('M4 -98Q4 -106 14 -118L20 -114Q13 -100 15 -86L17 -34Q18 -8 36 0Q20 3 12 -3Q6 1 2 0Q9 -40 4 -98Z', BARK[1]) + l('M-10 -84Q-13 -50 -12 -20M-4 -60V-34M10 -80Q12 -52 11 -26', BARK[2], 1.2, 0.7);
  const W = [[-3, -80, 5], [5, -62, 5.500], [-6, -46, 5.500], [7, -30, 5]];
  for (let i = 0; i < win; i++) { const [a, b, r] = W[i]; o += f(`M${a - r} ${b}q${r} ${-r * 2.1} ${r * 2} 0v${r}h${-r * 2}Z`, lit ? GLOW : BARK[3]) + box(a - r + 1, b - 0.500, r * 0.5, r + 0.500, SPINES[(i + seed) % 7]) + box(a - r + 1.5 + r * 0.6, b + 0.8, r * 0.4, r - 0.8, SPINES[(i + seed + 3) % 7]) + box(a + r * 0.3, b - 0.2, r * 0.45, r + 0.200, SPINES[(i + seed + 5) % 7]); }
  o += f('M-8 0V-13Q0 -24 8 -13V0Z', lit ? GLOW : BARK[3]) + l('M-8 0V-13Q0 -24 8 -13V0', BARK[2], 1.8);
  return at(x, y, s, o);
};
/** The Stacks: a library in hollow trees, joined by bridges. k = 0 (one tree, a few lights) … 1. */
function stacks(k = 1, lit = false) {
  let o = '<ellipse cx="0" cy="2" rx="104" ry="9" fill="#1a1d14" opacity=".45"/>';
  if (k > 0.65) o += giant(-78, -3, 0.6, { lit, seed: 8, win: 3 }) + giant(79, -3, 0.62, { lit, seed: 5, win: 3 });
  if (k > 0.3) o += giant(-43, 0, 0.78, { lit, seed: 3, win: 3 }) + giant(44, 0, 0.74, { lit, seed: 6, win: 3 });
  const span = (a, b, c, d) => l(`M${a} ${b}Q${(a + c) / 2} ${Math.max(b, d) + 7} ${c} ${d}`, BARK[2], 3) + l(`M${a} ${b - 7}Q${(a + c) / 2} ${Math.max(b, d)} ${c} ${d - 7}`, BARK[1], 1.2) + [0.25, 0.5, 0.75].map((q) => l(`M${a + (c - a) * q} ${b + (d - b) * q + 3 - 7}v7`, BARK[1], 1)).join('');
  if (k > 0.65) o += span(-70, -32, -52, -38) + span(52, -36, 72, -32);
  if (k > 0.3) o += span(-34, -46, -14, -52) + span(14, -48, 36, -44);
  o += giant(0, 3, 1.02, { lit, win: 4 });
  return o + (k > 0.65 ? at(-16, -66, 0.6, banner(24)) + at(15, -74, 0.6, banner(24)) : '');
}
const shaft = (d, o = 0.16) => f(d, '#f3e6a8', o);
const motes = (w, n, seed = 6, c = '#f6ecc0') => { const R = rng(seed); return Array.from({ length: n }, () => dot(R() * w, R() * 180, 0.7 + R() * 1.3, c, 0.5 + R() * 0.4)).join(''); };
const boles = (w, n, c, seed = 5, y = 200) => { const R = rng(seed); return Array.from({ length: n }, (_, i) => { const x = ((i + 0.2 + R() * 0.6) / n) * w, t = 9 + R() * 14; return f(`M${x - t * 1.7} ${y}Q${x - t * 0.8} ${y - 24} ${x - t * 0.8} ${y - 60}V-4H${x + t * 0.8}V${y - 60}Q${x + t * 0.8} ${y - 24} ${x + t * 1.9} ${y}Z`, c); }).join(''); };
const hound = (x, y, s, { sit, tag = true, c = INKY } = {}) => at(x, y, s, sit
  ? f('M-20 0Q-26 -20 -10 -36Q-6 -50 4 -56L2 -68L10 -60Q20 -60 24 -52L34 -48Q34 -42 26 -41L16 -40Q14 -28 15 -14L17 0H9L6 -18Q0 -8 4 0Z', c[0]) + f('M-20 0Q-26 -20 -10 -36Q-12 -14 4 0Z', c[1]) + f('M2 -68L10 -60Q4 -52 -2 -58Z', c[1]) + dot(20, -52, 1.500, GLOW) + dot(34, -46, 2, K) + (tag ? l('M4 -40Q10 -36 16 -40', '#d9b45a', 2.4) + dot(10, -35, 2.600, '#d9b45a') : '')
  : f('M-40 -30Q-56 -44 -60 -38Q-50 -34 -40 -22Q-10 -16 14 -24L26 -38L46 -36Q48 -41 40 -44L32 -50L24 -62L22 -50Q14 -46 8 -38Q-18 -44 -40 -30Z', c[0]) + l('M-36 -26L-50 -10L-60 -8M-30 -24L-28 -8L-38 0M10 -26L26 -12L36 -10M4 -24L6 -8L16 0', c[1], 5.500) + dot(34, -44, 1.500, GLOW));
const book = (s = 1, c = SPINES[0]) => at(0, 0, s, f('M-22 -30H18Q22 -30 22 -26V30H-18Q-22 30 -22 26Z', c) + f('M-18 24H22V30H-18Q-22 27 -18 24Z', PAGE[0]) + f('M10 -30H18Q22 -30 22 -26V24H10Z', '#000', 0.2) + l('M-15 -30V24', '#d9b45a', 1.8) + dot(3, -8, 6, '#d9b45a') + dot(3, -8, 3.400, c));
const openBook = (s, flip) => at(0, 0, s, f('M-46 -30Q-22 -38 0 -30Q22 -38 46 -30V26Q22 18 0 26Q-22 18 -46 26Z', PAGE[0]) + f('M0 -30Q22 -38 46 -30V26Q22 18 0 26Z', PAGE[1]) + l('M0 -30V26', '#8f8060', 1.4) + l([-20, -11, -2, 7].map((y) => `M-38 ${y}Q-22 ${y - 5} -7 ${y}M8 ${y}Q23 ${y - 5} 38 ${y}`).join(''), '#8f8060', 1.6, 0.8), flip ? ' rotate(180)' : '');
const text = (t, x, y, s = 11, c = '#33291f', extra = '') => `<text x="${x}" y="${y}" font-family="Georgia, serif" font-size="${s}" fill="${c}"${extra}>${t}</text>`;
const MID = ' text-anchor="middle"';
function king(s = 1, c = '#4a5f7a') { return at(0, 0, s, f('M-9 0L-10 -26Q-8 -38 0 -38Q9 -38 10 -26L9 0Z', c) + dot(0, -44, 6.5, '#d9a98a') + f('M-7 -47L-8 -56L-3 -52L0 -59L3 -52L8 -56L7 -47Z', '#e2ad4b')); }
function maud(s = 1) { return at(0, 0, s, dot(0, -50, 10.500, '#8c8b88') + f('M-14 0L-9 -29Q-7 -39 0 -39Q8 -39 10 -29L14 0Z', '#4a3352') + f('M2 -39Q8 -39 10 -29L14 0H5Z', '#2f2036') + dot(0, -45, 6.300, '#84543a')); }
const spoon = (x, y, s, r = 0, c = '#c9cfcc') => at(x, y, s, l('M0 0V34', c, 3) + `<ellipse cx="0" cy="-8" rx="7" ry="10" fill="${c}"/><ellipse cx="1.500" cy="-7" rx="4" ry="7" fill="#8d9896"/>`, ` rotate(${r})`);
const wood = (w, c = BARK) => box(0, 0, w, 200, c[2]) + l(Array.from({ length: Math.ceil(w / 16) }, (_, i) => `M${i * 16 + 4} -4Q${i * 16 - 6 + (i % 3) * 8} 90 ${i * 16 + 6} 204`).join(''), c[1], 2, 0.6);

const OLDENSHAW = (panel) => {
  const W = 360, H = 200, h2 = 172, wide = (...p) => panel(W, ...p), half = (...p) => panel(h2, ...p);
  const deep = ['#5f7a58', '#93a068', '#d6cf90'], inside = ['#2c221d', '#4a382c', '#6d523e'];
  return [
    { id: 'o-open', at: 7001, title: 'Oldenshaw', opening: true, page: [
      { cap: 'Oldenshaw. The trees were old when the first king was a boy. It took Bram an hour to walk round one of them, and halfway round he found a door.', draw: () => wide(bands(W, H, deep, 5), boles(W, 9, '#7d8a5c', 7, 150), boles(W, 5, '#5a6644', 17, 160), shaft('M80 -4H140L60 200H-40Z'), shaft('M210 -4H250L190 200H110Z', 0.12), box(0, 146, W, 54, MOSS[2]), f('M0 150Q90 134 180 146T360 142V160H0Z', MOSS[1]), at(190, 158, 1.02, stacks(1, true)), motes(W, 40), at(52, 186, 0.7, king()), f('M-4 204V-4H26Q20 110 40 160L58 204Z', BARK[3]), f('M364 204V-4H342Q346 120 330 170L320 204Z', BARK[3])) },
      { half: 1, cap: 'Inside there were shelves instead of rings.', draw: () => half(box(0, 0, h2, H, BARK[3]), shelves(8, 4, 156, 192, 6, 11), f('M-4 -4H30Q14 90 26 204H-4ZM176 -4H148Q160 100 146 204H176Z', BARK[1]), dot(86, 96, 78, GLOW, 0.14)) },
      { half: 1, say: 'Shoes.', who: 'The keeper', draw: () => half(bands(h2, H, inside), face(HUSH, 8, 32, 156)) },
      { cap: 'A hundred thousand books, and not one sound. The keepers wore felt on their feet. Even the owl had been spoken to.', draw: () => wide(box(0, 0, W, H, BARK[3]), shelves(0, -6, 118, 190, 5, 21), shelves(242, -6, 118, 190, 5, 33), box(118, 0, 124, 200, '#3b2c24'), f('M150 200V64Q180 20 210 64V200Z', '#93a068'), shaft('M160 50H204L250 200H110Z', 0.3), box(0, 184, W, 16, BARK[1]), at(180, 190, 1.4, king()), at(292, 184, 1, f('M-14 0L-10 -52Q0 -62 10 -52L14 0Z', MOSS[1]) + dot(0, -64, 8, '#e6bd9c') + f('M-17 0h16v-5h-12ZM2 0h16l-4 -5H2Z', PAGE[1])), at(60, 60, 1, f('M-11 4Q-14 -22 -9 -24L-4 -20H4L9 -24Q14 -22 11 4Z', '#a58a62') + dot(-4.500, -13, 4, PAGE[0]) + dot(4.500, -13, 4, PAGE[0]) + dot(-4.500, -13, 1.800, K) + dot(4.500, -13, 1.800, K) + f('M-1.500 -9H1.500L0 -5Z', '#c98a3c'))) }] },
    { id: 'o-hounds', at: 7200, title: 'Overdue', page: [
      { cap: 'The hounds of Oldenshaw were as black as ink, and they could smell a stolen book through a wall. They went out every evening and came back with cookery.', draw: () => wide(bands(W, H, ['#1b2430', '#39485a', '#7f8a84'], 6), moon(66, 40, 15), boles(W, 5, '#2b3a42', 9, 166), box(0, 150, W, 50, '#5a6a66'), box(0, 172, W, 28, '#475650'), hound(98, 186, 0.92), hound(196, 180, 0.8), hound(300, 188, 1), at(336, 146, 0.36, book(1, SPINES[2])), at(230, 146, 0.28, book(1, SPINES[0]))) },
      { half: 1, cap: 'One of them sat down in front of Bram and put a paw on his bag.', draw: () => half(bands(h2, H, inside), box(0, 176, h2, 24, BARK[3]), hound(58, 182, 1.75, { sit: true }), at(138, 182, 1, f('M-22 0Q-26 -30 -14 -36H14Q26 -30 22 0Z', '#8a6a44') + f('M4 -36H14Q26 -30 22 0H10Q16 -20 4 -36Z', '#5f472c') + l('M-10 -36Q0 -54 10 -36', '#5f472c', 3)), l('M84 154L118 158', INKY[0], 9)) },
      { half: 1, say: 'That was in the bag when I bought it.', who: 'Bram', draw: () => half(bands(h2, H, inside), bust(11, 'oops', 8, 30, 156)) },
      { say: 'It\'s forty years late. The fine is one kingdom. We\'ll take tea, though.', who: 'The keeper', draw: () => wide(wood(W), face(HUSH, 26, 30, 140), at(262, 118, 1.5, book(1, SPINES[3])), motes(W, 18, 9), box(196, 164, 134, 8, BARK[0]), box(196, 172, 134, 28, BARK[3])) }] },
    { id: 'o-weight', at: 7400, title: 'By weight', page: [
      { cap: 'People came from all over the country to ask the queen what to read. She\'d hold a book in one hand, and look at them, and then she\'d know.', draw: () => wide(box(0, 0, W, H, BARK[3]), shelves(196, -4, 170, 176, 4, 41), dot(120, 90, 110, GLOW, 0.13), face(MAUD, 44, 14, 146), box(0, 172, W, 28, BARK[1]), at(214, 140, 1.1, book(1, SPINES[4])), f('M176 200Q174 172 194 164L236 160Q246 166 236 172L214 176Q212 192 206 200Z', '#84543a')) },
      { half: 1, say: 'This one\'s sad for a while, and then there\'s a boat. You\'ll like the boat.', who: 'Queen Maud', draw: () => half(bands(h2, H, ['#3b2c24', '#5e4636', '#8b6b52']), face(MAUD, 8, 32, 156)) },
      { half: 1, cap: 'There was a boat. He did like it. He didn\'t sleep until he\'d got to the end.', draw: () => half(box(0, 0, h2, H, '#1f1a1b'), dot(120, 80, 86, GLOW, 0.2), at(132, 172, 1.6, candle(1)), at(64, 134, 1.35, openBook(1)), box(0, 172, h2, 28, BARK[1])) },
      { say: 'How can she have read them all?', who: 'Bram', draw: () => wide(wood(W), bust(11, 'think', 22, 34, 140), face({ ...PIP, eyes: undefined, brow: 'sly' }, 206, 40, 134, true)) }] },
    { id: 'o-upside', at: 7600, title: 'Upside down', page: [
      { cap: 'He saw it by accident. She was in her chair by the window with a big red book. She turned a page. She smiled. The book was upside down.', draw: () => wide(box(0, 0, W, H, BARK[3]), shelves(0, 0, 90, 180, 4, 51), f('M214 160V40Q256 0 300 40V160Z', '#a3ac72'), l('M256 14V160M214 90H300', BARK[1], 4), shaft('M214 30H300L210 200H70Z', 0.22), box(0, 172, W, 28, BARK[2]), f('M118 176V84Q152 60 188 84V176Z', '#5a3f5c'), f('M160 72Q178 74 188 84V176H160Z', '#3b2840'), at(152, 172, 2, maud()), at(178, 122, 0.62, openBook(1, true)), motes(W, 26, 14)) },
      { half: 1, cap: 'He looked at the keeper. The keeper looked at the owl.', draw: () => half(bands(h2, H, inside), face({ ...HUSH, eyes: 'wide' }, 8, 32, 156)) },
      { half: 1, say: 'We\'re very quiet here.', who: 'The keeper', draw: () => half(bands(h2, H, inside), face({ ...HUSH, eyes: 'tired' }, 8, 32, 156)) },
      { say: 'She watches their faces when they bring one back. She\'s done it for fifty years. She\'s never been wrong. I couldn\'t do that, and I can read.', who: 'Pip, the youngest keeper', draw: () => wide(bands(W, H, ['#3d4c30', '#5f7040', '#93a068']), face(PIP, 112, 22, 146), at(56, 150, 0.8, book(1, SPINES[1])), at(62, 104, 0.7, book(1, SPINES[5])), at(312, 150, 0.8, book(1, SPINES[0])), at(306, 108, 0.66, book(1, SPINES[3]))) }] },
    { id: 'o-letter', at: 7800, title: 'One letter', page: [
      { cap: 'She came to him at night, without her crown. She had a letter in her hand. It had been folded and unfolded so often that it was coming apart.', draw: () => wide(box(0, 0, W, H, '#1d1819'), dot(140, 130, 120, GLOW, 0.14), box(0, 180, W, 20, BARK[3]), f('M10 184V30Q50 -6 92 30V184Z', BARK[1]), f('M20 184V36Q50 8 82 36V184Z', '#2c221d'), at(130, 186, 2, maud()), at(164, 122, 1.1, candle(1)), at(258, 188, 2, king()), at(196, 134, 0.42, f('M-34 -24H34V24H-34Z', PAGE[0]) + l('M-34 0H34M0 -24V24', '#a9966e', 2.400) + l('M-26 -14H-6M8 -14H26M-26 12H-6', '#6b5a40', 2))) },
      { half: 1, say: 'It\'s from my mother. She left it on the table, the day she died. I\'ve always meant to... My eyes aren\'t what they were.', who: 'Queen Maud', draw: () => half(bands(h2, H, ['#1d1819', '#3b2840', '#5a3f5c']), face({ ...MAUD, eyes: 'tired' }, 8, 32, 156)) },
      { half: 1, say: 'The light\'s terrible in here. Shall I?', who: 'Bram', draw: () => half(bands(h2, H, ['#1d1819', '#4a382c', '#8b6b52']), bust(11, 'happy', 8, 30, 156)) },
      { cap: 'She\'d carried it for fifty-one years. She\'d thought of everything it might say. She sat down, and held on to the chair.', draw: () => wide(box(0, 0, W, H, '#33261e'), dot(180, 90, 150, GLOW, 0.14), at(180, 100, 1, f('M-96 -66L-34 -72L-30 -66L32 -72L96 -64V70L34 64L28 70L-34 62L-98 68Z', PAGE[0]) + f('M32 -72L96 -64V70L34 64Z', PAGE[1]) + l('M-34 -70V62M31 -70V66M-97 0L96 2', '#a9966e', 1.500) + l('M-80 -40Q-30 -46 20 -40T80 -38M-80 -22Q-30 -28 14 -22M-80 18Q-20 12 30 18T78 20M-80 36Q-40 30 -8 36', '#5a4a38', 2.200, 0.75)), f('M0 200V140Q26 128 62 134L92 140Q98 148 88 152L60 152Q48 176 40 200Z', '#84543a'), f('M360 200V140Q334 128 300 134L270 140Q264 148 274 152L302 152Q314 176 322 200Z', '#84543a')) }] },
    { id: 'o-spoons', at: 8000, title: 'The third drawer', page: [
      { say: '"Maud. The soup spoons are in the third drawer, not the second. Back by six. Love, Mum."', who: 'Bram, reading', draw: () => wide(bands(W, H, ['#2c221d', '#5e4636', '#a5835f']), bust(11, 'sad', 24, 26, 146), at(268, 120, 1.15, f('M-50 -34L-16 -37L16 -36L50 -33V36L14 33L-16 37L-51 34Z', PAGE[0]) + f('M16 -36L50 -33V36L14 33Z', PAGE[1]) + l('M-40 -18Q-10 -23 40 -18M-40 -4Q0 -9 30 -4M-40 12Q-14 7 10 12', '#5a4a38', 2))) },
      { half: 1, say: 'I\'ve been looking in the second.', who: 'Queen Maud', draw: () => half(bands(h2, H, ['#3b2840', '#5a3f5c', '#a5835f']), face({ ...MAUD, eyes: 'wide', wet: 1 }, 8, 32, 156)) },
      { half: 1, cap: 'She laughed so loudly that forty keepers came running, in felt.', draw: () => half(bands(h2, H, inside), dot(86, 60, 90, GLOW, 0.16), Array.from({ length: 11 }, (_, i) => { const r = i < 5 ? 0 : 1, x = r ? 14 + (i - 5) * 29 : 26 + i * 30, y = r ? 196 : 158; return at(x, y, r ? 0.9 : 0.72, f('M-14 0L-10 -44Q0 -54 10 -44L14 0Z', MOSS[r ? 1 : 2]) + dot(0, -56, 9, ['#e6bd9c', '#a97350', '#d9a882', '#84543a'][i % 4]) + dot(-3, -57, 1.300, K) + dot(3, -57, 1.300, K) + `<ellipse cx="0" cy="-51" rx="2" ry="2.600" fill="${K}"/>`); }).join('')) },
      { cap: 'There were six soup spoons in the third drawer. There was a folded page under them, and she held it out to him without looking at it. Then she stopped, and looked at it.', draw: () => wide(box(0, 0, W, H, BARK[2]), box(24, 30, 312, 140, BARK[0]), box(38, 44, 284, 112, BARK[3]), at(250, 104, 0.9, f('M-52 -34H52V38H-52Z', PAGE[0]) + l('M-52 2H52M0 -34V38', '#a9966e', 2)), [66, 90, 114, 138, 162, 186].map((x, i) => spoon(x, 86, 1.5, (i % 3) * 3 - 3)).join(''), box(24, 156, 312, 14, BARK[1]), dot(180, 178, 8, '#d9b45a'), dot(182, 180, 4, '#93732f')) },
      { move: 1, say: 'That\'s an N. Pip showed me an N on Tuesday. Don\'t tell me the next one.', who: 'Queen Maud', draw: () => wide(bands(W, H, ['#8c9a4f', '#c3bd74', '#f0e3a4'], 6), shaft('M90 -4H200L120 200H-40Z', 0.35), boles(74, 1, BARK[2], 6), motes(W, 30, 22, '#fffbe0'), face(MAUD, 62, 26, 142), at(282, 98, 1.05, f('M-56 -40H54L58 44L-52 48Z', PAGE[0]) + l('M-56 -40H54L58 44L-52 48Z', '#8a7a52', 2) + text('4. Nc3', 0, 16, 34, '#33291f', `${MID} font-weight="700"`), ' rotate(4)')) }] },
  ];
};

/** The road between the roots. Five skies, and more windows every time. */
const day = (id, night, light, sky, far, ground) => ({ id: `stacks-${id}`, kind: 'stacks', air: 'stacks', night, light, sky, far, ground, bed: night ? '#1a1614' : '#4a382b', rim: night ? '#100d0c' : '#2c211a' });
const WORLDS = [
  day('slant', false, [92, 82, 14, '#fff3c0'], ['#87986a', '#b9bb7c', '#e9dfa2'], ['#7b8758', '#5b6640'], ['#6d7a3f', '#566334', '#404c2b', '#2c3621']),
  day('dapple', false, [290, 90, 14, '#fffbe0'], ['#6f9478', '#a9ba88', '#dfe0b0'], ['#6d8462', '#526b48'], ['#5f7d42', '#4a6538', '#374d2e', '#263723']),
  day('umber', false, [210, 96, 12, '#f0dcb4'], ['#6a5a48', '#a08a64', '#d6bf8a'], ['#7a6a4c', '#5f5238'], ['#75693a', '#5c5331', '#443e28', '#2f2c1f']),
  day('russet', false, [80, 136, 23, '#ffcb8c'], ['#573f48', '#a5684c', '#e6aa6c'], ['#74584c', '#6a4632'], ['#7d5730', '#614429', '#483323', '#30241c']),
  day('night', true, [314, 88, 13, '#ece8d2'], ['#0c1012', '#20292a', '#454f42'], ['#20292a', '#262b22'], ['#2f3626', '#252b20', '#1b201a', '#131714']),
];
const shadow = (w) => `<ellipse cx="${w * 0.35}" cy="0" rx="${w}" ry="${w * 0.17}" fill="#000" opacity=".22"/>`;
const pile = `<!--rock-->${shadow(15)}<path d="M-15 0V-7H14V0Z" fill="#7a3b34"/><path d="M-12 -7V-13H16V-7Z" fill="#34495e"/><path d="M-14 -13V-20H10V-13Z" fill="#8a6a34"/><path d="M-9 -20L-7 -26L14 -23L13 -17Z" fill="#3f5a4a"/><path d="M8 0V-7H14V0ZM10 -7V-13H16V-7ZM5 -13V-20H10V-13Z" fill="#f1e8cf"/>`;
const caps = `<!--rock-->${shadow(13)}<path d="M-8 0Q-7 -12 -9 -18H0Q-3 -10 -2 0ZM5 0Q6 -7 4 -11H11Q9 -6 10 0Z" fill="#e6dcc0"/><path d="M-20 -17Q-17 -33 -5 -33Q8 -32 11 -17Q-4 -13 -20 -17Z" fill="#a5482f"/><path d="M-4 -33Q8 -32 11 -17Q4 -15 -1 -15Q6 -24 -4 -33Z" fill="#6f2c20"/><path d="M-2 -10Q0 -20 8 -20Q16 -19 18 -10Q8 -8 -2 -10Z" fill="#c4643e"/><circle cx="-12" cy="-23" r="2.200" fill="#f1e8cf"/><circle cx="-3" cy="-27" r="1.800" fill="#f1e8cf"/>`;
const stump = `<!--rock-->${shadow(15)}<path d="M-18 0Q-10 -4 -10 -18H11Q11 -4 19 0Q10 3 5 -1Q-4 3 -18 0Z" fill="#8b6b52"/><path d="M4 -18H11Q11 -4 19 0Q10 3 5 -1Z" fill="#5e4636"/><ellipse cx="0.500" cy="-18" rx="10.500" ry="3.600" fill="#c9a777"/><path d="M-4 -18a5 1.600 0 1 0 9 0" fill="none" stroke="#8b6b52" stroke-width="1"/><path d="M-6 -21L1 -24L9 -21L2 -18Z" fill="#f1e8cf"/><path d="M1 -24L2 -18" stroke="#8f8060" stroke-width="1"/>`;
const lampPost = `${shadow(8)}<path d="M-2 0Q-3 -24 0 -40Q5 -50 13 -46" fill="none" stroke="#5e4636" stroke-width="3.400" stroke-linecap="round"/><circle cx="13" cy="-34" r="11" fill="#ffd58a" opacity=".22"/><path d="M13 -46V-42M8 -42H18L16 -28H10Z" fill="#ffd58a" stroke="#3b2c24" stroke-width="1.500"/>`;
const fern = `<path d="M0 0Q-6 -20 -22 -28M0 0Q-2 -24 -8 -38M0 0Q3 -24 10 -36M0 0Q8 -16 23 -24" fill="none" stroke="#6f8246" stroke-width="2.200" stroke-linecap="round"/><path d="M-7 -14l-9 1M-11 -20l-10 3M-10 -19l-1 -9M-4 -20l-7 1M-6 -29l-7 1M-5 -26l6 -4M4 -20l7 1M7 -28l7 0M5 -24l-4 -5M10 -13l8 2M15 -19l9 3M14 -18l1 -8" stroke="#8c9a4f" stroke-width="1.800" stroke-linecap="round"/>`;
const owl = `<!--rock-->${shadow(9)}<path d="M-3 0L-2 -24H4L5 0Z" fill="#5e4636"/><path d="M-9 -23Q-12 -44 -7 -47L-3 -44H4L8 -47Q13 -44 10 -23Q1 -19 -9 -23Z" fill="#a58a62"/><path d="M3 -44L8 -47Q13 -44 10 -23Q7 -21 3 -21Q8 -32 3 -44Z" fill="#76603f"/><circle cx="-3.500" cy="-38" r="3.700" fill="#f1e8cf"/><circle cx="4.500" cy="-38" r="3.700" fill="#f1e8cf"/><circle cx="-3.500" cy="-38" r="1.700" fill="#12141a"/><circle cx="4.500" cy="-38" r="1.700" fill="#12141a"/><path d="M-1 -35H2L0.500 -31Z" fill="#c98a3c"/>`;
const PROPS = [[fern, 14, 50, 12], [caps, 15, 38, 6], [pile, 14, 34, 5], [stump, 16, 32, 5], [lampPost, 11, 58, 3], [owl, 9, 56, 3]];
const HORIZON = 'M-10 230V96Q30 86 60 100T140 104T220 98T300 104T410 92V240H-10Z';
/** Not a skyline: trunks. The road comes in between them. */
const beyond = (a, b) => `<path d="M8 232Q18 200 18 90H34Q34 200 46 232ZM74 232Q84 206 84 96H94Q95 206 104 232ZM298 232Q308 204 308 98H320Q321 204 332 232ZM356 232Q366 200 366 92H384Q385 200 398 232ZM120 232Q126 210 126 102H133Q134 210 140 232ZM262 232Q268 210 268 102H275Q276 210 282 232Z" fill="${b}" opacity=".62"/><path d="M-10 112Q-4 78 26 84Q46 66 66 86Q88 72 104 90Q122 78 138 94Q170 104 200 100T262 94Q278 78 296 90Q312 72 334 86Q354 66 374 84Q404 78 410 112Q380 108 360 114T290 112T200 118T110 112T40 114T-10 112Z" fill="${b}" opacity=".75"/>`;
const P = (s) => s.trim().split('\n').map((x) => x.split(' | '));
const PLACES = P(`
The Shoe Rack | Leave yours. Take the felt. Don't look at the hole in your sock.
Chapter One | Everybody gets this far.
Overdue Lane | There are scratches on every door, all at the same height.
The Dust Meadow | Clap once and it's evening.
Moth Common | They've eaten a whole encyclopedia, as far as M. They're very well informed as far as M.
The Index | It's over there. Or see: There, Over.
Old Fern | He's four thousand years old, and he still curls up at night.
Bookmark Bridge | It's thin, but it holds your place.
The Whisper Market | You point.
Owl Post | He's been spoken to.
The Mushroom Reader | He says he's nearly at the good bit. He's been saying it since the frost.
Ladder Wood | They grow like that.
Page Ninety | Something's about to happen.
The Long E | It's a pond. Say it aloud and you'll see.
Candle Forbidden | They read by fireflies here, and pay them by the hour.
The Lost Umbrella Oak | A hundred and six. Two of them have nests in.
Thumb Lane | It's a bit greasy.
The Binder's Yard | Thread, glue and a great deal of patience.
Torn Corner | Nobody's owned up.
The Kennel | They're asleep. One of them's dreaming about a dictionary.
Squirrel Returns | They bring everything back in spring. They can't remember who lent it.
The Reading Root | It fits your back. It fits everybody's back.
Footnote | It's small, it's at the bottom, and it's the best thing here.
The Inkwell | You can't see the bottom, but you can write home about it.
Halfway Down the Page | Have a rest. Look up. There, that's a tree.
The Large Print Tree | It's for the grandmothers and the badgers.
Silence Hill | A man sneezed here in the year of the comet. There's a plaque.
Dog Ear | He likes it folded over.
The Misprint | They ment to fix it.
Appendix | They took it out, and it's been fine ever since.
Wormhole | It goes straight through nine books, and it's the only one who's read them in that order.
The Spelling Bees | Honey, H, O, N...
Foxed Hollow | Brown spots all over. It only makes it nicer.
The Unfinished Shelf | They all stop in the middle of a
Mossback | The biggest book in Oldenshaw. Somebody's been using it as a hill.
Cook's Corner | Overdue, all of them, and all of them stained.
The Quiet Argument | Two professors, with notes. It's getting nasty.
Margin | Somebody's drawn a small horse.
The Great Vowel | You have to open your mouth to get through.
Blotting Green | Lie down here, and you'll come up with yesterday's news on your back.
The Returned Book | It had been round the world. It wouldn't stop talking.
Lantern Shelf | They put one out for everybody who's still reading.
Pip's Step | She practises here. She does the voices.
The Red Book | There's a dent in the cushion, and a thumbprint on the wrong side.
The Face Room | Two chairs and no books. She says it's where she reads.
Second Drawer | String, a cork, and a key to nothing.
The Mother's Table | It's been laid for two since then.
The Night Stair | Forty keepers know which step creaks. They tread on it, so she'll know they're there.
The Letter N | It's cut into the doorpost, low down. It's the right way up.
The Stacks | Somebody's reading aloud in there. It's slow, and nobody's told her to hush.`);
const LAND = { name: 'Oldenshaw', queen: 'Queen Maud the Unread', worlds: WORLDS, places: PLACES, seat: stacks, seatW: 118, home: 'The Stacks', kind: 'stacks', props: PROPS, horizon: HORIZON, beyond };

return { LAND, STORY: OLDENSHAW };
})();

export const LAND9 = (() => {
// The ninth land: Skerrith, a headland the sea cut in half. King Fen and King Dav, and thirty years of letters.

const ROCK = ['#b3aa9c', '#7f7871', '#524f52', '#302f36'], WET = ['#8b949b', '#616b75', '#414a55', '#272e38'], THRIFT = ['#e58ba5', '#b65476'], SUN = ['#f2c14e', '#c98f2c'], SEA = ['#5fa3a3', '#2f6f78', '#1c4a55'], COAT = ['#2f5d6b', '#1e404b'], CREAM = ['#f1ead9', '#cdc3a9'], ROOF = ['#c8674a', '#8f4330'], GLOW = '#ffd58a', SQUALL = ['#6b7f8e', '#465a6b', '#2c3b4a'];
const FEN = { skin: 0, hair: 'fringe', tint: 'grey', beard: 'moustache', old: 1, brow: 'hard', chest: ['coat', COAT, ['#f2c14e', '#c98f2c']] };
const UNA = { skin: 5, hair: 'bun', tint: 'grey', soft: 1, old: 1, brow: 'sly', head: ['felt', ['#d9a93a', '#a3761f'], ['#5b4a2e', '#3c301d']], chest: ['jerkin', ['#d9a93a', '#a3761f'], ['#5b4a2e', '#3c301d']] };
const GUARD = { skin: 3, hair: 'short', tint: 'brown', young: 1, head: ['coif', ['#a9b4b8', '#727e85']], chest: ['tunic', COAT, ['#f1ead9', '#cdc3a9']] };

const crest = (s = 1) => at(0, 0, s, f('M-13 -14H-1V15Q-12 9 -13 -4Z', SUN[0]) + f('M1 -14H13V-4Q12 9 1 15Z', '#4d6a80') + l('M0 -17V18', CREAM[0], 1.8) + dot(-7, -4, 3, CREAM[0]) + l('M5 -8l4 4M4 -3l5 5M5 2l3 3', CREAM[0], 1.500));
const banner = (h = 40, s = 1) => at(0, 0, s, l(`M0 0V${-h}`, ROCK[2], 2) + f(`M0 ${-h}H28L23 ${-h + 13}L28 ${-h + 26}H0Z`, CREAM[0]) + at(12, -h + 12.5, 0.7, crest()));
const gull = (x, y, s, c = '#f6f3ea') => at(x, y, s, f('M0 0Q-7 -11 -19 -7Q-10 -6 -4 3L0 5L4 3Q10 -6 19 -7Q7 -11 0 0Z', c) + f('M-19 -7Q-15 -8 -13 -7.500L-12 -5.500ZM19 -7Q15 -8 13 -7.500L12 -5.500Z', K));
const basket = (s = 1) => at(0, 0, s, l('M-8 0Q0 -22 8 0', '#6b4a2c', 1.8) + f('M-10 0H10L7 13H-7Z', '#a97b47') + f('M3 0H10L7 13H2Z', '#76522d') + l('M-9 4H9M-8 8.500H8', '#76522d', 1.200) + f('M-6 0L-3 -8L7 -5L5 0Z', CREAM[0]));
/** One half of the castle, cut clean through the middle: s = 1 the left one, in the sun; -1 the right one, in the rain. */
function halfKeep(s, k, lit) {
  const R = s > 0 ? ROCK : WET, T = s > 0 ? ROOF : ['#8c5650', '#603a3b'], w = (x, y, a = 3.4) => f(`M${x - a} ${y}v${-a * 1.700}q${a} ${-a * 1.500} ${a * 2} 0v${a * 1.700}Z`, lit ? GLOW : R[3]);
  let o = f('M-108 6L-101 -20L-82 -31Q-60 -27 -44 -34L-15 -32L-11 -15L-15 6Z', R[2]) + f('M-101 -20L-82 -31Q-60 -27 -44 -34L-15 -32L-17 -25Q-60 -18 -101 -20Z', s > 0 ? '#8f9a5a' : '#66755c') + l('M-88 -12L-84 2M-62 -16L-66 0M-38 -20L-34 -2', R[3], 1.600, 0.7);
  if (k > 0.3) o += f('M-84 -26V-58H-79V-53H-74V-58H-69V-53H-64V-58H-59V-53H-54V-58H-46V-26Z', R[0]) + box(-84, -47, 40, 2, R[1]) + w(-74, -34) + w(-58, -34);
  if (k > 0.65) o += f('M-100 -22V-82H-80V-26Z', R[0]) + f('M-87 -82H-80V-26L-87 -24Z', R[1]) + f('M-104 -82L-90 -111L-76 -82Z', T[0]) + f('M-90 -111L-76 -82H-86Z', T[1]) + w(-93, -60) + w(-93, -38) + at(-90, -109, 0.44 * 1, s > 0 ? banner(34) : at(0, 0, 1, banner(34), ' scale(-1 1)'));
  o += f('M-48 -30V-104H-15V-32Z', R[0]) + f('M-52 -104L-15 -152V-104Z', T[0]) + l('M-48 -72H-15M-48 -100H-15', R[1], 2.200) + w(-37, -82, 4) + w(-37, -50, 4);
  o += f('M-15 -152L-8 -143V-35L-15 -32Z', R[3]) + l('M-15 -104L-8 -99M-15 -80L-8 -76M-15 -56L-8 -53', R[1], 2) + (lit ? f('M-14 -84L-9 -80V-92L-14 -97ZM-14 -60L-9 -56V-68L-14 -73Z', GLOW, 0.9) : '');
  o += f('M-15 -66L-2 -61L-5 -58L-3 -55L-9 -54Q-14 -51 -15 -43Z', R[1]);
  return at(0, 0, 1, o, ` scale(${s} 1)`);
}
/** Skerrith Castle, both halves of it, with the sea in between and a rope for the post. */
function twain(k = 1, lit = false) {
  let o = '<ellipse cx="0" cy="6" rx="112" ry="8" fill="#0f2229" opacity=".4"/>' + f('M-20 8Q-14 -8 0 -8Q14 -8 20 8Z', SEA[1]) + l('M-10 1q5 -3 10 0t10 0', '#cfe6e2', 1.400, 0.8);
  o += halfKeep(1, k, lit) + halfKeep(-1, k, lit);
  if (k > 0.3) o += l('M-15 -90Q0 -83 15 -90', '#d8cba8', 1.100) + at(3, -84, 0.5, basket());
  return o;
}
/** Sun on the left, a squall on the right. */
const twoSkies = (w, h, cut = 0.52, seed = 5) => bands(w, h, ['#6fb0bd', '#a9d0c4', '#f3dfa6'], seed) + dot(w * 0.17, 34, 30, '#fff1bd', 0.35) + dot(w * 0.17, 34, 15, '#fff6d6') + f(`M${w * cut + 26} -4Q${w * cut - 8} 34 ${w * cut + 10} 62T${w * cut - 12} 130T${w * cut - 4} ${h + 4}H${w + 4}V-4Z`, SQUALL[0]) + f(`M${w * cut + 60} -4Q${w * cut + 24} 26 ${w * cut + 48} 50T${w * cut + 40} 96Q${w * cut + 90} 70 ${w + 4} 84V-4Z`, SQUALL[1]) + f(`M${w * cut + 96} -4Q${w * cut + 80} 30 ${w * cut + 120} 34T${w + 4} 44V-4Z`, SQUALL[2]) + at(w * cut + 6, 0, 1, rain(w * (1 - cut), h, 44, '#dfe8ea', seed + 3, 9));
const sea = (w, y, h = 80, seed = 3) => { const R = rng(seed); return box(0, y, w, h, SEA[1]) + box(0, y + 16, w, h, SEA[2], 0.5) + l(Array.from({ length: Math.ceil(w / 24) }, () => `M${Math.round(R() * w)} ${Math.round(y + 5 + R() * h * 0.6)}q5 -3 10 0t10 0`).join(''), '#cfe6e2', 1.400, 0.6); };
/** A person a long way off. hand: which one is up, 1 right or -1 left. */
const man = (x, y, s, { hand = 0, c = COAT, hat = '#a9b4b8', skin = '#c79068' } = {}) => at(x, y, s, l('M-4 0L-3 -20M4 0L3 -20', K, 5) + f('M-9 -16L-8 -44Q0 -50 8 -44L9 -16Z', c[0]) + f('M2 -47Q6 -46 8 -44L9 -16H3Z', c[1]) + l('M-7 -43L7 -20', CREAM[0], 2.600) + dot(0, -54, 6.200, skin) + f('M-7 -55Q-6 -64 0 -64Q6 -64 7 -55Z', hat) + (hand ? l(`M${hand * 7} -41L${hand * 16} -47L${hand * 6} -57`, c[hand > 0 ? 1 : 0], 4.600) + l(`M${-hand * 7} -41L${-hand * 9} -24`, c[0], 4.600) : l('M-7 -41L-10 -24M7 -41L10 -24', c[1], 4.600)));
const twin = (x, y, s, dir = 1) => at(x, y, s, f('M-12 0L-10 -36Q0 -44 10 -36L12 0Z', COAT[0]) + f('M3 -40Q7 -39 10 -36L12 0H5Z', COAT[1]) + l('M0 -38V-2', SUN[0], 1.800) + dot(0, -47, 7, '#e6bd9c') + f('M-8 -46Q-10 -40 -8 -37M8 -46Q10 -40 8 -37', '#8c8b88') + l('M-7.500 -48L-8.500 -41M7.500 -48L8.500 -41', '#8c8b88', 3) + l('M-5 -43Q0 -46 5 -43', '#8c8b88', 2.600) + dot(-2.600, -48, 0.900, K) + dot(2.600, -48, 0.900, K) + f('M-7 -52L-8 -60L-4 -56L0 -62L4 -56L8 -60L7 -52Z', '#e2ad4b'), dir < 0 ? ' scale(-1 1)' : '');
const boat = (x, y, s, { king = 0, una = 1 } = {}) => at(x, y, s, (king ? at(26, -4, 0.92, f('M-9 0L-10 -26Q-8 -38 0 -38Q9 -38 10 -26L9 0Z', '#4a5f7a') + dot(0, -44, 6.500, '#d9a98a') + f('M-7 -47L-8 -56L-3 -52L0 -59L3 -52L8 -56L7 -47Z', '#e2ad4b')) : '') + (una ? at(-12, -4, 1, f('M-11 0Q-13 -22 -4 -30H5Q12 -22 11 0Z', '#d9a93a') + f('M2 -30H5Q12 -22 11 0H4Z', '#a3761f') + dot(1, -36, 6.500, '#66412e') + f('M-11 -37Q0 -42 13 -37Q9 -46 1 -47Q-7 -46 -11 -37Z', '#a3761f') + l('M4 -22L17 -16', '#a3761f', 4.500)) : '') + f('M-50 -12Q0 2 52 -14L42 8H-40Z', '#6f4a34') + f('M-50 -12Q0 2 52 -14L50 -8Q0 8 -48 -6Z', '#a5744c') + l('M8 -18L-24 14', '#cda97a', 3));
const thrift = (w, y, n, seed = 6) => { const R = rng(seed); return Array.from({ length: n }, () => { const x = R() * w, q = y + R() * 22, s = 0.6 + R() * 0.8; return l(`M${(x).toFixed(1)} ${(q).toFixed(1)}v${(-9 * s).toFixed(1)}`, '#5f7048', 1.300) + dot(x, q - 11 * s, 3.200 * s, THRIFT[0]) + dot(x + 1.200 * s, q - 10 * s, 2 * s, THRIFT[1], 0.7); }).join(''); };
const letter = (lines, s = 1, size = 13, w = 120) => at(0, 0, s, f(`M${-w / 2} -46L${w / 2 - 3} -48L${w / 2} 44L${-w / 2 + 3} 47Z`, CREAM[0]) + f(`M${w / 2 - 24} 46L${w / 2} 26V44Z`, CREAM[1]) + lines.map((t, i) => `<text x="0" y="${(i - (lines.length - 1) / 2) * size * 1.500 + size * 0.35}" font-family="Georgia, serif" font-size="${size}" fill="#2d2b33" text-anchor="middle" font-style="italic">${t}</text>`).join(''));
const purse = (s = 1) => at(0, 0, s, f('M-20 0Q-26 -26 -9 -34L-12 -42H12L9 -34Q26 -26 20 0Z', '#8a5a34') + f('M4 -34H9Q26 -26 20 0H6Q16 -18 4 -34Z', '#5f3b20') + l('M-10 -34H10', SUN[0], 3) + dot(0, -15, 7, SUN[0]) + dot(1, -14, 4, SUN[1]));
const frame = (x, y, s, seed) => at(x, y, s, box(-30, -38, 60, 76, '#8a6a2f') + box(-26, -34, 52, 68, SUN[0]) + box(-22, -30, 44, 60, CREAM[0]) + l(['M-16 -20Q-4 -24 14 -20', 'M-16 -10Q0 -14 16 -10', 'M-16 0Q-6 -4 10 0', seed ? 'M-16 10Q0 6 13 10' : 'M-16 10Q-8 7 2 10', 'M2 20Q8 16 15 20'].join(''), '#3b3942', 1.800));
const inkwell = (x, y, s = 1) => at(x, y, s, f('M-10 0V-10Q-4 -13 -4 -17H4Q4 -13 10 -10V0Z', '#26303c') + l('M2 -14L20 -46', CREAM[0], 2.400) + f('M20 -46Q32 -58 28 -34Q22 -28 14 -34Z', CREAM[0]));

const SKERRITH = (panel) => {
  const W = 360, H = 200, h2 = 172, wide = (...p) => panel(W, ...p), half = (...p) => panel(h2, ...p);
  const warm = ['#7fb8bd', '#c3d5b8', '#f0dba6'], wetIn = ['#33424f', '#4f6373', '#7e929c'], sunIn = ['#8b6b45', '#bd9a62', '#e6cd96'];
  return [
    { id: 's-open', at: 8001, title: 'Skerrith', opening: true, page: [
      { cap: 'Skerrith had been one headland, until the sea came through the middle. It had been one castle, too. The morning Bram got there it was sunny on the left and raining on the right.', draw: () => wide(twoSkies(W, H, 0.53), sea(W, 146), at(184, 160, 0.98, twain(1)), f('M-4 204V178Q60 160 128 182T250 186T364 176V204Z', ROCK[3]), f('M-4 204V184Q50 168 104 186L112 204Z', '#7c8a4c'), thrift(96, 178, 14), at(140, 192, 0.72, f('M-9 0L-10 -26Q-8 -38 0 -38Q9 -38 10 -26L9 0Z', '#4a5f7a') + dot(0, -44, 6.500, '#d9a98a') + f('M-7 -47L-8 -56L-3 -52L0 -59L3 -52L8 -56L7 -47Z', '#e2ad4b')), gull(66, 66, 0.8), gull(112, 42, 0.55), gull(286, 58, 0.6, '#c9d2d6')) },
      { half: 1, cap: 'He stood on the line for a while, to see what it was like. It was exactly what you\'d think.', draw: () => half(twoSkies(h2, H, 0.5, 9), box(0, 176, h2, 24, '#7c8a4c'), box(88, 176, 90, 24, '#4c5a4a'), thrift(80, 176, 10, 4), bust(11, 'think', 26, 38, 120)) },
      { half: 1, say: 'Which king d\'you want? They\'re the same. I\'d keep that to yourself.', who: 'Una Skail, the ferry', draw: () => half(bands(h2, H, warm), sea(h2, 140), face(UNA, 8, 30, 156)) },
      { cap: 'King Fen had the left half and King Dav had the right. They were twins. They hadn\'t spoken in thirty years, and you could see into each other\'s kitchens.', draw: () => wide(bands(W, H, ['#6fb0bd', '#a9d0c4', '#e9dcae'], 7), sea(W, 164, 40), f('M-4 204V22H128L134 60L126 100L136 150L130 204Z', ROCK[0]), f('M364 204V22H232L226 60L234 100L224 150L230 204Z', WET[0]), box(-4, 40, 120, 66, '#6b5136'), box(-4, 122, 122, 62, '#5a4431'), box(244, 40, 120, 66, '#46525e'), box(242, 122, 122, 62, '#3c4752'), [[46, 106], [314, 106]].map(([x, y]) => at(x, y, 1, box(-24, -26, 48, 4, '#c29a66') + l('M-18 -22V0M18 -22V0', '#8b6840', 4) + f('M-8 -26Q-8 -34 0 -34Q8 -34 8 -26Z', '#4d6a80') + l('M-3 -38q3 -4 0 -8M4 -38q3 -4 0 -8', '#fff', 1.400, 0.7))).join(''), twin(96, 106, 0.94), twin(264, 106, 0.94, -1), [[30, 184], [330, 184]].map(([x, y]) => at(x, y, 0.95, f('M-22 0V-40Q0 -54 22 -40V0Z', '#2b2526') + f('M-10 0Q-14 -18 -2 -30Q0 -18 6 -22Q14 -10 8 0Z', '#f0943c') + f('M-4 0Q-6 -10 0 -16Q6 -8 3 0Z', GLOW))).join(''), at(84, 184, 0.7, crest(1.6)), at(276, 184, 0.7, crest(1.6))) }] },
    { id: 's-hire', at: 8200, title: 'Two purses', page: [
      { half: 1, say: 'I want my brother beaten. Properly, and in front of people.', who: 'King Fen', draw: () => half(bands(h2, H, sunIn), box(120, 20, 40, 60, '#a9d0c4'), l('M140 20V80M120 50H160', ROCK[2], 3), face(FEN, 8, 32, 156)) },
      { half: 1, say: 'I want my brother beaten. Properly, and in front of people.', who: 'King Dav', draw: () => half(bands(h2, H, wetIn), box(12, 20, 40, 60, SQUALL[0]), at(12, 20, 1, rain(30, 50, 12)), l('M32 20V80M12 50H52', WET[3], 3), face(FEN, 8, 32, 156, true)) },
      { cap: 'They paid the same, too. The purses had been a pair. Somebody had once sewn a small F on one of them and a small D on the other, and then the kings had got them mixed up.', draw: () => wide(bands(W, H, ['#5a4431', '#7a5d41', '#a5835f']), box(0, 148, W, 52, '#4b3626'), box(0, 148, W, 5, '#8b6840'), at(116, 156, 2.200, purse()), at(246, 156, 2.200, purse()), `<text x="116" y="100" font-family="Georgia, serif" font-size="17" fill="${CREAM[0]}" text-anchor="middle" font-weight="700">D</text><text x="246" y="100" font-family="Georgia, serif" font-size="17" fill="${CREAM[0]}" text-anchor="middle" font-weight="700">F</text>`, [[34, 164], [180, 172], [196, 166], [326, 166], [310, 174]].map(([x, y]) => `<ellipse cx="${x}" cy="${y}" rx="9" ry="4" fill="${SUN[0]}"/><ellipse cx="${x + 1}" cy="${y + 1}" rx="5" ry="2" fill="${SUN[1]}"/>`).join('')) },
      { say: 'Everybody takes both. I did. That\'s how I bought the boat.', who: 'Una', draw: () => wide(twoSkies(W, H, 0.6, 12), sea(W, 140), face(UNA, 22, 28, 144), boat(282, 172, 1.05, { una: 0 })) }] },
    { id: 's-salute', at: 8400, title: 'The wrong hand', page: [
      { cap: 'They had two armies in one uniform. Every morning both of them marched to the edge and saluted, one with the right hand and one with the left. It was the only way to tell.', draw: () => wide(twoSkies(W, H, 0.5, 15), sea(W, 156), f('M-4 204V138H140L150 152L144 204Z', ROCK[1]), f('M-4 146V136H140L146 146Z', '#8f9a5a'), f('M364 204V138H220L210 152L216 204Z', WET[1]), f('M364 146V136H220L214 146Z', '#66755c'), [18, 46, 74, 102, 130].map((x) => man(x, 138, 1.05, { hand: 1 })).join(''), [230, 258, 286, 314, 342].map((x) => man(x, 138, 1.05, { hand: -1 })).join(''), gull(180, 112, 0.7)) },
      { half: 1, say: 'My sister\'s over there. Third from the end. She\'s got our mum\'s teapot.', who: 'A guard', draw: () => half(bands(h2, H, warm), face(GUARD, 8, 32, 156)) },
      { half: 1, cap: 'Third from the end had seen him looking. She held up a teapot.', draw: () => half(bands(h2, H, ['#465a6b', '#6b7f8e', '#93a3a9']), rain(h2, H, 34), box(0, 172, h2, 28, WET[2]), man(28, 176, 1.7, { hand: -1 }), man(146, 176, 1.7, { hand: -1 }), at(86, 176, 2.300, l('M-4 0L-3 -20M4 0L3 -20', K, 5) + f('M-9 -16L-8 -44Q0 -50 8 -44L9 -16Z', COAT[0]) + l('M-7 -43L7 -20', CREAM[0], 2.600) + dot(0, -54, 6.200, '#c79068') + f('M-7 -55Q-6 -64 0 -64Q6 -64 7 -55Z', '#a9b4b8') + l('M7 -41L16 -50', COAT[1], 4.600) + at(18, -55, 0.62, f('M-10 6Q-14 -8 0 -9Q14 -8 10 6Z', CREAM[0]) + l('M11 -3L19 -9M-11 -5q-9 0 -7 8q2 4 7 2', CREAM[0], 3) + dot(0, -11, 2.400, THRIFT[0])))) },
      { cap: 'On Sundays both choirs sang, each trying to drown the other. It was the same hymn, and they came in half a line apart. From the boat, in the middle, it was the best thing Bram had ever heard.', draw: () => wide(bands(W, H, ['#364a66', '#7d6f86', '#e0a07c', '#f5d196'], 8), sea(W, 142), f('M-4 146V60L40 66L70 96L62 146Z', ROCK[3]), f('M364 146V60L320 66L290 96L298 146Z', ROCK[3]), [4, 16, 28, 40].map((x, i) => man(x, 66 + i * 1.500, 0.42, { c: [CREAM[0], CREAM[1]] })).join(''), [320, 332, 344, 356].map((x, i) => man(x, 71 - i * 1.500, 0.42, { c: [CREAM[0], CREAM[1]] })).join(''), l('M58 52q20 -14 40 0t40 0M62 66q18 -12 34 0t34 0M302 52q-20 -14 -40 0t-40 0M298 66q-18 -12 -34 0t-34 0', '#fff1c4', 1.800, 0.7), boat(180, 172, 1.300, { king: 1 }), box(120, 186, 120, 3, '#f5d196', 0.5)) }] },
    { id: 's-post', at: 8600, title: 'The post', page: [
      { cap: 'They ruled by letter. A basket went over on a rope, eleven times a day. Una read them all. She said somebody ought to.', draw: () => wide(twoSkies(W, H, 0.55, 21), f('M-4 204V60L52 66L62 104L54 204Z', ROCK[1]), f('M364 204V60L308 66L298 104L306 204Z', WET[1]), sea(W, 176, 30), l('M52 74Q180 116 308 74', '#e8dcba', 2.200), at(196, 95, 2.500, basket()), gull(150, 58, 1), gull(256, 130, 0.7, '#c9d2d6'), dot(52, 74, 5, K), dot(308, 74, 5, K)) },
      { half: 1, cap: '"Sir. Your gull is on my roof."', draw: () => half(bands(h2, H, sunIn), box(0, 150, h2, 50, '#6b4a2c'), at(80, 96, 1.150, letter(['Sir.', 'Your gull', 'is on my roof.'], 1, 14)), inkwell(142, 178, 1.100)) },
      { half: 1, cap: '"Sir. That is your gull. Mine is thinner."', draw: () => half(bands(h2, H, wetIn), box(0, 150, h2, 50, '#33302f'), at(92, 96, 1.150, letter(['Sir.', 'That is your gull.', 'Mine is thinner.'], 1, 14, 128)), at(30, 178, 1.100, inkwell(0, 0))) },
      { say: 'It goes on for eleven pages, that one. There\'s a drawing.', who: 'Una', draw: () => wide(twoSkies(W, H, 0.5, 25), sea(W, 150), face(UNA, 196, 26, 146, true), at(96, 106, 1.150, f('M-60 -46L57 -48L60 44L-57 47Z', CREAM[0]) + l('M-36 24Q-44 -14 -16 -22Q-6 -40 10 -32Q18 -26 14 -14Q30 6 8 22Q-10 30 -36 24ZM14 -28L30 -24L15 -20M-14 26V36M2 24V35', '#2d2b33', 2.400) + dot(6, -27, 2, '#2d2b33') + l('M-30 -30L-44 -40M38 6H20M38 6l-5 -4M38 6l-5 4', '#2d2b33', 1.500) + `<text x="40" y="10" font-family="Georgia, serif" font-size="9" fill="#2d2b33" font-style="italic">fat</text>`, ' rotate(-4)')) }] },
    { id: 's-word', at: 8800, title: 'The first word', page: [
      { half: 1, say: 'What did he say to you? The very first thing?', who: 'Bram', draw: () => half(bands(h2, H, sunIn), bust(11, 'think', 8, 30, 156)) },
      { half: 1, say: 'He knows what he said.', who: 'King Fen', draw: () => half(bands(h2, H, sunIn), face(FEN, 8, 32, 156)) },
      { cap: 'It took him eleven minutes to row across, and he got wet halfway. He asked King Dav.', draw: () => wide(twoSkies(W, H, 0.42, 31), sea(W, 120, 90), f('M364 124V52L330 58L322 90L330 124Z', WET[2]), boat(190, 158, 1.500, { king: 1, una: 0 }), at(190, 158, 1.500, l('M34 -24L4 16', '#cda97a', 3))) },
      { half: 1, say: 'He knows what he said.', who: 'King Dav', draw: () => half(bands(h2, H, wetIn), at(6, 14, 1, rain(50, 60, 10)), face(FEN, 8, 32, 156, true)) },
      { half: 1, cap: 'There was one picture on the wall behind him. It wasn\'t a picture. It was a letter, in a gold frame.', draw: () => half(bands(h2, H, wetIn), frame(86, 92, 1.900, 1), box(0, 178, h2, 22, WET[3]), f('M34 178Q36 160 46 160H126Q136 160 138 178Z', '#26303c')) },
      { say: 'The other one\'s got one just the same. It\'s the last one before they started calling each other Sir.', who: 'Una', draw: () => wide(box(0, 0, 180, H, '#a5835f'), box(180, 0, 180, H, '#4f6373'), box(177, 0, 6, H, K), frame(66, 88, 1.300, 0), frame(294, 88, 1.300, 1), face(UNA, 112, 44, 136)) }] },
    { id: 's-low', at: 9000, title: 'Low water', page: [
      { cap: 'Once in thirty years the tide at Skerrith goes out so far that you can walk across. Bram had beaten both of them by then, properly, and in front of people. He told each of them that the other one was coming down to say sorry.', draw: () => wide(bands(W, H, ['#5d86a0', '#b9b7a8', '#f3cf96'], 6), f('M-4 204V34L74 40L96 96L82 150L92 204Z', ROCK[1]), f('M364 204V34L286 40L264 96L278 150L268 204Z', WET[1]), f('M-4 204V178Q90 158 180 164T364 178V204Z', '#d1b88a'), l('M120 180q12 -4 24 0M206 176q12 -4 24 0M160 192q12 -4 24 0', '#a98f62', 2), f('M140 172Q180 166 224 172Q180 178 140 172Z', '#7fb0b0'), twin(132, 182, 1.050), twin(228, 182, 1.050, -1), boat(180, 160, 0.560, { king: 1 }), Array.from({ length: 6 }, (_, i) => man(8 + i * 12, 42 + (i > 4 ? 2 : 0), 0.360, { hand: 1 }) + man(352 - i * 12, 42 + (i > 4 ? 2 : 0), 0.360, { hand: -1 })).join('')) },
      { half: 1, say: 'Well, go on, then. What did I say?', who: 'King Fen', draw: () => half(bands(h2, H, ['#5d86a0', '#b9b7a8', '#f3cf96']), face({ ...FEN, eyes: 'tired' }, 8, 32, 156)) },
      { half: 1, say: 'I thought you\'d know. I was hoping you\'d know.', who: 'King Dav', draw: () => half(bands(h2, H, ['#5d86a0', '#b9b7a8', '#f3cf96']), face({ ...FEN, brow: undefined, eyes: 'wide', wet: 1 }, 8, 32, 156, true)) },
      { cap: 'Nobody said anything. The gulls didn\'t either. Then the tide turned, and a wave came in round their knees, and the first word in thirty years was "Boots."', draw: () => wide(bands(W, H, ['#8fa9b0', '#e2c79a', '#f5d9a4'], 11), box(0, 150, W, 50, '#d1b88a'), twin(138, 176, 2.100), twin(222, 176, 2.100, -1), f('M-4 204V172Q14 150 40 158Q66 142 92 160Q116 150 140 166Q176 152 204 166Q236 148 262 162Q292 144 318 160Q344 150 364 168V204Z', SEA[1]), l('M-4 172Q14 150 40 158Q66 142 92 160Q116 150 140 166Q176 152 204 166Q236 148 262 162Q292 144 318 160Q344 150 364 168', '#f6f3ea', 4), gull(54, 50, 1), gull(300, 44, 0.9)) },
      { move: 1, say: 'Father tore it down the middle, so we\'d always have to ask each other. I\'ve got the "a".', who: 'King Fen', draw: () => wide(bands(W, H, ['#5a4431', '#8b6b45', '#d9b87c']), dot(180, 90, 130, GLOW, 0.16), face({ ...FEN, brow: undefined }, -22, 40, 140), face({ ...FEN, brow: undefined }, 242, 40, 140, true), at(178, 98, 1, f('M-62 -40H2L-5 -26L4 -12L-4 4L5 20L-2 40H-62Z', CREAM[0]) + `<text x="-34" y="11" font-family="Georgia, serif" font-size="27" font-weight="700" fill="#2d2b33" text-anchor="middle">4...a</text>`, ' rotate(-3)'), at(190, 98, 1, f('M2 -40H50V40H-2L5 20L-4 4L4 -12L-5 -26Z', CREAM[1]) + `<text x="20" y="11" font-family="Georgia, serif" font-size="27" font-weight="700" fill="#2d2b33" text-anchor="middle">6</text>`, ' rotate(4)'), box(80, 184, 200, 16, '#4b3626'), at(114, 184, 1.100, candle(1)), at(250, 184, 1, f('M-10 0Q-14 -14 0 -15Q14 -14 10 0Z', CREAM[0]) + l('M11 -9L19 -15', CREAM[0], 3) + dot(0, -17, 2.400, THRIFT[0]))) }] },
  ];
};

/** The cliff road, sun on one side of it and rain on the other. */
const day = (id, night, light, sky, far, ground) => ({ id: `twain-${id}`, kind: 'twain', air: 'twain', night, light, sky, far, ground, bed: night ? '#1b1d25' : '#5f5a55', rim: night ? '#101219' : '#3b3839' });
const WORLDS = [
  day('fair', false, [74, 62, 17, '#fff6d6'], ['#4f9db4', '#9bcac6', '#e9e2b8'], ['#6f8f8c', '#4d6d70'], ['#8c9a50', '#6c7c42', '#4f5e38', '#39452c']),
  day('thrift', false, [60, 88, 18, '#fff1c4'], ['#5a92b3', '#b0c8cc', '#f1d6c6'], ['#8d7f92', '#66607a'], ['#a07c78', '#7f6263', '#5d4a4f', '#40353d']),
  day('brass', false, [88, 104, 20, '#ffe2a0'], ['#5c7f92', '#b8ab8c', '#efc987'], ['#8a7a66', '#66594f'], ['#a08a48', '#7d6b3b', '#594d30', '#3d3625']),
  day('dusk', false, [66, 138, 25, '#ffc186'], ['#3f4a72', '#a2697f', '#f0a878'], ['#5f4f6c', '#453c58'], ['#6f6450', '#544c42', '#3d3836', '#29272b']),
  day('night', true, [80, 72, 14, '#eef0e6'], ['#0a1220', '#1a2b3d', '#3f5564'], ['#1b2a38', '#1c2632'], ['#2d3836', '#222b2c', '#192022', '#111618']),
];
const shadow = (w) => `<ellipse cx="${w * 0.35}" cy="0" rx="${w}" ry="${w * 0.17}" fill="#000" opacity=".22"/>`;
const pinks = `<path d="M-15 0Q-14 -11 0 -12Q14 -11 15 0Z" fill="#5f7048"/><path d="M3 -12Q14 -11 15 0H6Q9 -7 3 -12Z" fill="#43523a"/><path d="M-10 -9L-12 -20M-4 -11L-5 -25M3 -11L4 -22M9 -9L12 -18" stroke="#7d8c58" stroke-width="1.300"/><g fill="#e58ba5"><circle cx="-12" cy="-21" r="4"/><circle cx="-5" cy="-26" r="4.400"/><circle cx="4" cy="-23" r="4"/><circle cx="12" cy="-19" r="3.600"/></g><g fill="#b65476"><circle cx="-11" cy="-20" r="2"/><circle cx="-4" cy="-25" r="2.200"/><circle cx="5" cy="-22" r="2"/><circle cx="13" cy="-18" r="1.800"/></g>`;
const splitRock = `<!--rock-->${shadow(18)}<path d="M-19 0L-17 -22L-9 -35L-2 -31L-5 -18L-1 -8L-4 0Z" fill="#b3aa9c"/><path d="M-9 -35L-2 -31L-5 -18L-1 -8L-4 0H-9L-7 -16Z" fill="#7f7871"/><path d="M2 0L5 -9L1 -19L4 -30L13 -32L19 -17L18 0Z" fill="#a39b8f"/><path d="M13 -32L19 -17L18 0H11L13 -15Z" fill="#6f6964"/>`;
const puffin = `<!--rock-->${shadow(8)}<path d="M-6 0H-1V-3H2V0H7V-2L4 -5H-4L-6 -2Z" fill="#e07b3a"/><path d="M-9 -8Q-11 -26 0 -34Q12 -30 10 -10Q6 -3 -2 -3Q-8 -4 -9 -8Z" fill="#22242c"/><path d="M-1 -5Q-6 -16 2 -23Q11 -22 9 -10Q6 -4 -1 -5Z" fill="#f4f1e6"/><circle cx="3" cy="-30" r="6.200" fill="#f4f1e6"/><path d="M-6 -30Q-3 -40 5 -37Q9 -35 8 -32Q0 -36 -6 -30Z" fill="#22242c"/><path d="M8 -34Q17 -32 18 -26Q12 -25 7 -26Z" fill="#e07b3a"/><path d="M8 -34Q11 -33.500 12 -32.500L10.500 -25.700L7 -26Z" fill="#46566b"/><path d="M12.200 -32.300L14 -31.200L12.800 -25.700H11Z" fill="#f2c14e"/><circle cx="4.500" cy="-31.500" r="1.200" fill="#12141a"/>`;
const halfArch = `<!--rock-->${shadow(20)}<path d="M-22 0V-46H-6Q8 -45 15 -37L10 -31L13 -27Q2 -33 -4 -24Q-8 -17 -8 0Z" fill="#b3aa9c"/><path d="M-13 0V-20Q-11 -36 4 -38L15 -37L10 -31L13 -27Q2 -33 -4 -24Q-8 -17 -8 0Z" fill="#7f7871"/><path d="M-22 -14H-12M-22 -30H-11M-16 -46V-30" stroke="#7f7871" stroke-width="1.400"/><path d="M14 0L17 -7L25 -8L28 0Z" fill="#8d857c"/><path d="M-22 -46H-6L-8 -50Q-16 -53 -22 -49Z" fill="#8c9a50"/>`;
const postRope = `${shadow(9)}<path d="M-3 0V-46H4V0Z" fill="#8b6840"/><path d="M1 0V-46H4V0Z" fill="#5f4529"/><path d="M-17 -42H16" stroke="#8b6840" stroke-width="4"/><path d="M12 -42V-31" stroke="#e8dcba" stroke-width="1.500"/><path d="M5 -31H19L17 -20H7Z" fill="#a97b47"/><path d="M13 -31H19L17 -20H13Z" fill="#76522d"/><path d="M8 -31L10 -37L17 -35L16 -31Z" fill="#f1ead9"/><path d="M-15 -42V-36H-9V-42" fill="none" stroke="#e8dcba" stroke-width="1.500"/>`;
const mapSign = `${shadow(8)}<path d="M-2 0V-50H3V0Z" fill="#7a5d3c"/><path d="M1 -46H-20L-27 -40L-20 -34H1Z" fill="#f2c14e"/><path d="M1 -34H-20L-24 -37.500H1Z" fill="#c98f2c"/><path d="M1 -46H22L29 -40L22 -34H1Z" fill="#6b8396"/><path d="M1 -34H22L26 -37.500H1Z" fill="#465a6b"/><path d="M-17 -40H-6M7 -40H18" stroke="#2d2b33" stroke-width="2"/>`;
const PROPS = [[pinks, 14, 28, 15], [splitRock, 18, 38, 7], [puffin, 11, 40, 5], [halfArch, 21, 52, 4], [postRope, 13, 48, 3], [mapSign, 16, 52, 2]];
const HORIZON = 'M-10 230V120L34 114L96 122L132 118L150 134L146 176L156 226V240H-10ZM410 240V112L356 118L300 110L252 118L238 132L244 174L232 226V240Z'; // one headland, with a piece missing
/** The rain that only ever falls on the right. */
const beyond = (a, b) => `<path d="M262 -6Q232 40 252 78T236 150T242 236H412V-6Z" fill="${b}" opacity=".3"/><path d="M304 -6Q276 30 296 58T288 96Q340 74 412 84V-6Z" fill="${b}" opacity=".36"/><path d="M${Array.from({ length: 20 }, (_, i) => `${262 + ((i * 47) % 140)} ${24 + ((i * 31) % 150)}l8 ${18 + (i % 4) * 5}`).join('M')}" stroke="#dfe8ea" stroke-width="1.300" opacity=".4" stroke-linecap="round"/><path d="M150 226Q194 214 240 226V238H146Z" fill="${a}" opacity=".6"/>`;
const P = (s) => s.trim().split('\n').map((x) => x.split(' | '));
const PLACES = P(`
Halfway | It's half of the first bit. There's another one just like it over there.
Left Beach | Bring a hat.
Right Beach | Bring the other hat.
Una's Landing | She'll take you over, and she'll have read your letters by the time you're there.
Puffin Parade | They walk like the vicar.
The Pink Cushions | Sit down. They grow here so you'll sit down.
Rope End | There's another end. He's got that one.
The Fat Gull | Nobody'll say whose he is.
Umbrella Stile | You put it up on one side and take it down on the other.
The Weather Bench | Two people can sit here and argue about the day, and they'll both be right.
Salute Rock | Which hand? Think about it.
Dry Dock | It's next to Wet Dock.
Wet Dock | See above.
The Echo | It doesn't echo. That's somebody on the other side, being rude.
Teapot Point | She's holding it up. It means come over. He can't come over.
Half a Bridge | It's the better half.
The Other Half of the Bridge | They say that over here, too.
The Twin Stones | They used to touch. You can see where.
Rainbow Corner | It's always here. After a week you don't look up.
Choir Steps | They came in half a line late in the year of the big wind, and they've kept it up.
The Peg Line | His washing dries. His brother's washing doesn't. There've been letters about it.
Eleven Minutes | That's how long it takes. It's long enough to change your mind twice.
Blow Hole | It does it every ninth wave, and the dogs still fall for it.
The Shared Cow | She goes round by the neck of the land on Tuesdays. She's the only one who's allowed.
Same Again, Please | It's an inn. So is the one opposite.
Middle Rock | It's nobody's. The seals have moved in.
Squall Gate | Hold your hat. Now hold the gate.
The Mirror Shops | You buy one shoe here.
Low Fence | It's three feet high and it's guarded day and night.
The Rook's Ledge | A chess one. It fell off a windowsill, and neither will ask for it back.
Letterbox Hill | Four thousand and fifteen a year, and leap years are worse.
Sir | They start with that. Then they get going.
The Sundial | It works.
The Other Sundial | It never has, but he winds it.
Cousins' Corner | They're all cousins. They wave when nobody's saluting.
The Split Oak | The left side's got acorns on. The right side's got a lamp in it.
Cold Kitchen | He lays two spoons. He'll tell you it's a habit.
The Other Cold Kitchen | Two spoons.
Birthday Bay | It's the same day, of course. Each of them lets off one firework, and waits.
The Short Cut | It isn't one, any more.
Two Ladders | They're both leaning on the same cloud.
Coin Toss | It's still up there somewhere.
Father's Chair | It was sawn very neatly. They took turns with the saw.
Second Thoughts | You can turn back here. Nobody's ever told them that.
The Gold Frame | It's dusted every morning. He does it himself.
The Other Gold Frame | Him too.
The Height Marks | They're on the doorpost, in pencil. It says F and D and D and F, and it's always a draw.
Slack Water | It's very quiet. Everything's deciding which way to go.
The Wet Step | There are two pairs of boots on it, drying.
Skerrith | They're building the bridge from both ends, and shouting.`);
const LAND = { name: 'Skerrith', queen: 'King Fen and King Dav', worlds: WORLDS, places: PLACES, seat: twain, seatW: 124, home: 'Skerrith Castle', kind: 'twain', props: PROPS, horizon: HORIZON, beyond };

return { LAND, STORY: SKERRITH };
})();

export const LAND10 = (() => {
// The tenth land: Cape Mourne, where the country stops. Queen Ottilie, a thousand windows, and one ship.

const SLATE = ['#b0b7b8', '#828b8f', '#565f65', '#343b42'], PINE = ['#6b8472', '#486055', '#304440', '#1e2c2e'], SEA = ['#a3b5b5', '#728a8e', '#4d6469'], BLACK = ['#45404b', '#2a2730'], PALE = ['#eef0ea', '#c3cac6'], GLOW = '#f7d489', RED = ['#b04a3e', '#7b2f2b'], WOOD = ['#8a7059', '#5f4c3e', '#3d312b'];
const OTTILIE = { skin: 1, hair: 'long', tint: 'black', soft: 1, eyes: 'tired', head: ['circlet', ['#c6ced0', '#8e999e'], ['#d5dee0', '#9aa7ab']], chest: ['robe', BLACK, PALE] };
const HESK = { skin: 2, hair: 'ponytail', tint: 'grey', soft: 1, brow: 'hard', scar: 1, chest: ['jerkin', BLACK, RED] };
const LISE = { skin: 3, hair: 'bob', tint: 'red', soft: 1, young: 1, chest: ['tunic', ['#8d9a94', '#66736e'], RED] };
const TAM = { skin: 0, hair: 'curly', tint: 'brown', beard: 'stubble', eyes: 'wide', chest: ['apron', PALE, WOOD] };
const OBED = { skin: 4, hair: 'bald', tint: 'white', beard: 'full', old: 1, patch: 1, chest: ['coat', ['#46606a', '#2c3f48'], ['#c6a04e', '#8c6d2f']] };

const ring = (s = 1, c = ['#e8d9a0', '#b39743']) => at(0, 0, s, `<circle r="9" fill="none" stroke="${c[1]}" stroke-width="4"/><circle r="9.500" cx="-0.500" cy="-0.500" fill="none" stroke="${c[0]}" stroke-width="2"/>`);
const banner = (h = 40, s = 1) => at(0, 0, s, l(`M0 0V${-h}`, SLATE[2], 2) + f(`M0 ${-h}Q14 ${-h - 3} 27 ${-h}V${-h + 26}Q14 ${-h + 23} 0 ${-h + 26}Z`, '#9aa3a5') + at(13.500, -h + 12, 0.72, ring()));
/** Windows, row upon row. Every one of them has the same view. */
const panes = (x, y, w, t, cols, rows, lit) => { let on = '', sill = ''; const a = w / cols, b = t / rows; for (let j = 0; j < rows; j++) for (let i = 0; i < cols; i++) { const X = x + a * (i + 0.24), Y = y + b * (j + 0.2); on += `M${X.toFixed(1)} ${Y.toFixed(1)}h${(a * 0.52).toFixed(1)}v${(b * 0.58).toFixed(1)}h${(-a * 0.52).toFixed(1)}Z`; sill += `M${(X - 0.300).toFixed(1)} ${(Y + b * 0.62).toFixed(1)}h${(a * 0.62).toFixed(1)}`; } return f(on, lit ? GLOW : '#3a464e') + l(sill, SLATE[0], 0.700, 0.8); };
const horn = (x, y, s = 1) => at(x, y, s, box(-3, -8, 6, 8, SLATE[3]) + f('M-6 -13H4Q14 -14 22 -22V2Q14 -6 4 -7H-6Z', '#b3843c') + f('M-6 -10H4Q14 -9 22 -6V2Q14 -6 4 -7H-6Z', '#7d5a26') + `<ellipse cx="22" cy="-10" rx="3.400" ry="12" fill="#4a3517"/>`);
/** Greywatch: one long house on the last cliff. k = 0 (the middle, two floors) … 1 (all thousand windows). */
function vigil(k = 1, lit = false) {
  let o = '<ellipse cx="0" cy="4" rx="112" ry="8" fill="#141d21" opacity=".42"/>' + f('M-112 6L-104 -18L-98 -26H100L107 -12L112 6Q60 0 0 4T-112 6Z', SLATE[2]) + f('M-98 -26H100L103 -20Q40 -15 -101 -21Z', PINE[1]) + l('M-86 -14L-90 2M-52 -15L-46 0M-8 -14L-13 1M34 -15L40 0M76 -15L72 1', SLATE[3], 1.800, 0.8);
  const wing = (x, w, t, c, r) => box(x, -26 - t, w, t, SLATE[1]) + box(x, -26 - t, w * 0.5, t, SLATE[0], 0.35) + panes(x + 1.500, -24 - t, w - 3, t - 4, c, r, lit) + f(`M${x - 2} ${-26 - t}L${x + 5} ${-36 - t}H${x + w - 5}L${x + w + 2} ${-26 - t}Z`, SLATE[3]) + l(`M${x - 2} ${-26 - t}H${x + w + 2}`, SLATE[0], 1.300);
  const stack = (x, y) => box(x, y - 13, 5, 13, SLATE[2]) + box(x - 1, y - 14, 7, 2.500, SLATE[3]);
  if (k > 0.65) o += stack(-84, -66) + stack(-66, -66) + stack(63, -66) + stack(82, -66) + wing(-98, 44, 32, 11, 4) + wing(54, 44, 32, 11, 4);
  if (k > 0.3) o += stack(-48, -80) + stack(42, -80) + wing(-56, 32, 46, 8, 6) + wing(24, 32, 46, 8, 6);
  o += box(-26, -98, 52, 72, SLATE[1]) + box(-26, -98, 24, 72, SLATE[0], 0.4) + panes(-24, -95, 48, 58, 12, 7, lit) + f('M-30 -98L0 -119L30 -98Z', SLATE[2]) + f('M0 -119L30 -98H8Z', SLATE[3]) + l('M-30 -98H30', PALE[0], 1.600) + at(0, -105.500, 0.62, ring()) + f('M-5 -26V-34Q0 -41 5 -34V-26Z', BLACK[1]);
  if (k > 0.3) o += horn(-4, -117, 0.86);
  if (k > 0.65) o += at(-96, -66, 0.66, banner(28)) + at(80, -66, 0.66, banner(28));
  return o;
}
const flat = (w, h, y = 104, c = ['#7f9095', '#a4b0b0', '#cdd3cd'], seed = 4) => bands(w, y + 30, c, seed) + box(0, y, w, h - y, SEA[1]) + box(0, y, w, 5, SEA[0]) + box(0, y + 34, w, h, SEA[2], 0.55) + l(Array.from({ length: 16 }, (_, i) => `M${(i * 67) % w} ${y + 12 + ((i * 29) % Math.max(20, h - y - 14))}q6 -3 12 0t12 0`).join(''), PALE[0], 1.300, 0.45);
const wet = (w, h, n = 40, seed = 8) => rain(w, h, n, '#edf2f0', seed, 5);
/** A woman of the watch. gun: up, or on her shoulder. lamp: lit on the end of it. */
const watcher = (x, y, s, { gun = 1, lamp, c = BLACK, back } = {}) => at(x, y, s, (gun ? l('M10 4L26 -108', WOOD[1], 3.400) + l('M14 -26L26 -108', '#9aa5a9', 2) + (lamp ? dot(27, -114, 15, GLOW, 0.25) + dot(27, -114, 5, GLOW) + dot(27, -114, 2.400, '#fff8dc') : f('M25 -108L27.500 -122L29 -107Z', '#dfe6e6')) : '') + f('M-15 0Q-13 -22 -7 -32L-8 -46Q0 -52 8 -46L7 -32Q13 -22 15 0Z', c[0]) + f('M3 -49Q6 -48 8 -46L7 -32Q13 -22 15 0H6Q8 -24 3 -49Z', c[1]) + f('M-8 -46Q0 -40 8 -46L9 -40Q0 -33 -9 -40Z', RED[0]) + dot(0, -55, 6.600, back ? '#3a3034' : '#c79068') + f(back ? 'M-7 -55Q-7 -64 0 -64Q7 -64 7 -55Q8 -44 3 -40Q-6 -42 -7 -55Z' : 'M-7.500 -54Q-8 -65 0 -65Q8 -65 7.500 -54Q4 -60 0 -60Q-5 -60 -7.500 -54Z', '#4a4246') + (gun ? l('M7 -43L17 -34', c[1], 4.800) : ''));
const king = (x, y, s) => at(x, y, s, f('M-9 0L-10 -26Q-8 -38 0 -38Q9 -38 10 -26L9 0Z', '#4a5f7a') + dot(0, -44, 6.500, '#d9a98a') + f('M-7 -47L-8 -56L-3 -52L0 -59L3 -52L8 -56L7 -47Z', '#e2ad4b'));
const queen = (x, y, s, back) => at(x, y, s, f('M-17 0Q-13 -24 -7 -34L-8 -46Q0 -52 8 -46L7 -34Q13 -24 17 0Z', BLACK[0]) + f('M3 -49Q6 -48 8 -46L7 -34Q13 -24 17 0H7Q8 -26 3 -49Z', BLACK[1]) + dot(0, -55, 6.600, '#d9a882') + f(back ? 'M-7.500 -55Q-8 -65 0 -65Q8 -65 7.500 -55Q10 -40 7 -28Q0 -25 -7 -28Q-10 -40 -7.500 -55Z' : 'M-7 -52Q-9 -65 0 -65Q9 -65 7 -52Q11 -40 7 -32L5 -50Q4 -60 -1 -60Q-5 -58 -5 -50L-7 -32Q-11 -40 -7 -52Z', '#221f25') + l('M-7 -60Q0 -64 7 -60', PALE[0], 1.700));
const clock = (x, y, r, { hands, c = WOOD } = {}) => at(x, y, r / 20, dot(0, 0, 23, c[1]) + dot(-1, -1, 21, c[0]) + dot(0, 0, 18, PALE[0]) + f('M6 -17A18 18 0 0 1 6 17Q13 0 6 -17Z', PALE[1]) + l(Array.from({ length: 12 }, (_, i) => { const a = (i / 12) * Math.PI * 2; return `M${(Math.cos(a) * 15.500).toFixed(1)} ${(Math.sin(a) * 15.500).toFixed(1)}L${(Math.cos(a) * 13).toFixed(1)} ${(Math.sin(a) * 13).toFixed(1)}`; }).join(''), K, 1.700) + (hands ? l(`M0 0L${hands[0]} ${hands[1]}M0 0L${hands[2]} ${hands[3]}`, K, 2.200) : '') + dot(0, 0, 1.900, K));
const windowSea = (x, y, w, t, ship) => box(x - 5, y - 5, w + 10, t + 10, PALE[1]) + `<svg x="${x}" y="${y}" width="${w}" height="${t}">${bands(w, t * 0.66, ['#7f9095', '#a4b0b0', '#cdd3cd'], 5) + box(0, t * 0.6, w, t * 0.4, SEA[1]) + box(0, t * 0.6, w, 3, SEA[0]) + (ship || '')}</svg>` + l(`M${x + w / 2} ${y}V${y + t}M${x} ${y + t * 0.5}H${x + w}`, PALE[1], 4) + box(x - 9, y + t + 4, w + 18, 6, PALE[0]);
const ship = (x, y, s, lit = 1) => at(x, y, s, f('M-46 -10H48L38 8H-36Z', BLACK[1]) + l('M-20 -10V-72M12 -10V-84M36 -10V-58', WOOD[2], 2.600) + f('M-22 -68Q-46 -50 -40 -20H-22ZM10 -80Q-16 -54 -8 -18H10ZM34 -56Q20 -40 24 -18H34Z', PALE[0]) + f('M10 -80Q4 -50 5 -18H10ZM-22 -68Q-27 -44 -26 -20H-22Z', PALE[1]) + (lit ? [[-46, -14], [-20, -75], [12, -87], [36, -61], [48, -14], [0, -14]].map(([a, b]) => dot(a, b, 9, GLOW, 0.3) + dot(a, b, 3, GLOW)).join('') : ''));
const cake = (s = 1) => at(0, 0, s, box(-34, -24, 68, 24, '#e6e1d2') + box(-24, -46, 48, 22, '#d9d3c2') + box(-14, -66, 28, 20, '#e6e1d2') + box(10, -24, 24, 24, '#b9b5a8') + box(8, -46, 16, 22, '#aeaa9d') + box(5, -66, 9, 20, '#b9b5a8') + l('M-34 -20q5.700 7 11.300 0t11.300 0t11.300 0t11.300 0t11.300 0t11.300 0M-24 -42q4 6 8 0t8 0t8 0t8 0t8 0t8 0', RED[0], 2) + f('M-9 -66Q-9 -80 -5 -80Q-1 -80 -1 -66Z', BLACK[0]) + f('M1 -66Q1 -80 5 -80Q11 -78 11 -66Z', PALE[0]) + dot(-5, -83, 3.200, '#e6bd9c') + dot(5.500, -83, 3.200, '#e6bd9c') + l('M-8 -84Q-5 -88 -2 -84M2 -84Q5 -88 9 -84', '#d9d9d6', 2));
const room = (w, h, c = ['#3b4147', '#586066', '#798286']) => bands(w, h, c, 6);

const MOURNE = (panel) => {
  const W = 360, H = 200, h2 = 172, wide = (...p) => panel(W, ...p), half = (...p) => panel(h2, ...p);
  const dusk = ['#2c3640', '#4c5a63', '#7d8a8c'];
  return [
    { id: 'm-open', at: 9001, title: 'Cape Mourne', opening: true, page: [
      { cap: 'Cape Mourne. The road ran out of country at last. There was a house at the end of it with a thousand windows, and all of them looked at the sea.', draw: () => wide(flat(W, H, 112), f('M-4 204V150Q60 138 120 146L246 150L262 172L256 204Z', SLATE[2]), f('M-4 156V148Q60 136 120 144L246 148L252 158Q120 150 -4 160Z', PINE[1]), at(140, 160, 1.02, vigil(1, true)), pines(120, 204, 7, PINE[3], { min: 50, max: 96, seed: 5, x0: -18 }), pines(70, 206, 4, PINE[3], { min: 40, max: 74, seed: 9, x0: 300 }), wet(W, H, 52)) },
      { half: 1, cap: 'Bram knocked. He coughed. He knocked again. Nobody turned round.', draw: () => half(room(h2, H), windowSea(14, 16, 64, 92), windowSea(96, 16, 64, 92), box(0, 172, h2, 28, WOOD[2]), [[30, 0.9], [66, 1], [104, 0.94], [142, 1.040]].map(([x, s]) => watcher(x, 178, s * 1.500, { gun: 0, back: 1 })).join('')) },
      { half: 1, say: 'Is it him? No. It\'s only a king.', who: 'Sergeant Hesk', draw: () => half(room(h2, H), face(HESK, 8, 32, 156)) },
      { cap: 'Once a minute the horn blew, in case he was close. Nobody at Cape Mourne had finished a long sentence in eleven years.', draw: () => wide(flat(W, H, 128, dusk, 9), f('M-4 204V70L112 74L136 92L128 204Z', SLATE[2]), f('M-4 78V68L112 72L128 82Z', PINE[1]), horn(70, 76, 3.100), [0, 1, 2, 3].map((i) => l(`M${166 + i * 34} ${24 - i * 5}Q${190 + i * 38} 46 ${166 + i * 34} ${70 + i * 5}`, PALE[0], 4.500 - i * 0.7, 0.75 - i * 0.15)).join(''), watcher(26, 76, 0.900), wet(W, H, 34, 12)) }] },
    { id: 'm-clocks', at: 9200, title: 'Before', page: [
      { cap: 'The clocks had no hands. The queen had taken them off, the day he sailed. They were in a drawer, all of them, with a label on.', draw: () => wide(room(W, H), [[44, 48, 24], [102, 40, 17], [158, 54, 27], [218, 42, 19], [274, 52, 25], [328, 42, 18], [74, 100, 18], [122, 108, 22], [190, 112, 18], [244, 102, 21], [304, 108, 22]].map(([x, y, r], i) => clock(x, y, r, { c: i % 3 ? WOOD : BLACK })).join(''), box(60, 158, 240, 46, WOOD[0]), box(60, 152, 240, 7, WOOD[1]), box(130, 168, 100, 26, WOOD[1]), dot(180, 188, 4, '#c6a04e'), box(156, 171, 48, 11, PALE[0]), l('M162 176.500h36', K, 1.400)) },
      { half: 1, say: 'What time is it?', who: 'Bram', draw: () => half(room(h2, H), clock(140, 40, 22), bust(11, 'think', 4, 34, 150)) },
      { half: 1, say: 'Before.', who: 'Sergeant Hesk', draw: () => half(room(h2, H), clock(28, 38, 20), face(HESK, 12, 34, 152, true)) },
      { cap: 'They didn\'t plant trees, because he\'d want to say where. They didn\'t paint the doors, because he\'d look for the old colour. There was a loaf on the table that nobody was allowed to mention.', draw: () => wide(room(W, H, ['#4a5157', '#6a7378', '#8e9796']), windowSea(26, 22, 80, 78), box(262, 26, 66, 150, '#7f9486'), box(296, 26, 32, 150, '#667b6e'), dot(272, 106, 4, '#c6a04e'), f('M262 60l12 -5l4 16l-9 9l5 12l-12 6ZM310 176l5 -22l9 6l4 -12v28Z', WOOD[0]), box(0, 176, W, 24, WOOD[2]), box(56, 130, 190, 9, WOOD[0]), box(70, 139, 9, 42, WOOD[1]), box(222, 139, 9, 42, WOOD[1]), at(150, 130, 1.200, f('M-30 0Q-38 -22 -14 -25Q12 -31 28 -20Q38 -6 30 0Z', '#74786a') + f('M8 -27Q38 -22 30 0H14Q24 -14 8 -27Z', '#565b52') + l('M-16 -20l5 9M-2 -23l4 10M12 -22l3 9', '#45493f', 2) + [[-20, -8, 4], [-6, -6, 3], [18, -9, 4], [4, -14, 2.600]].map(([a, b, r]) => dot(a, b, r, '#9fb08c', 0.9)).join('')), at(98, 130, 1, f('M-13 0Q-15 -4 -13 -4H13Q15 -4 13 0Z', PALE[0])), at(202, 130, 1, f('M-13 0Q-15 -4 -13 -4H13Q15 -4 13 0Z', PALE[0]))) }] },
    { id: 'm-cake', at: 9400, title: 'The cake', page: [
      { half: 1, say: 'We\'re engaged.', who: 'Lise', draw: () => half(bands(h2, H, ['#6a7378', '#9aa39f', '#c9cdbf']), face(LISE, 8, 32, 156)) },
      { half: 1, say: 'Eleven years in March. If there is a March.', who: 'Tam, the baker', draw: () => half(bands(h2, H, ['#6a7378', '#9aa39f', '#c9cdbf']), face(TAM, 8, 32, 156, true)) },
      { cap: 'The cake was under glass. It had three floors, and a small sugar couple on the top. The small sugar couple had gone grey.', draw: () => wide(room(W, H, ['#33393f', '#4e565b', '#6a7378']), dot(180, 100, 100, GLOW, 0.13), box(70, 172, 220, 10, WOOD[0]), box(70, 182, 220, 22, WOOD[2]), at(180, 172, 1.500, cake()), f('M112 172V90Q112 22 180 22Q248 22 248 90V172Z', '#e8f1f0', 0.15), l('M112 172V90Q112 22 180 22Q248 22 248 90V172', '#e8f1f0', 2.400, 0.75), l('M126 96Q128 48 160 36', '#fff', 5, 0.45), dot(180, 17, 6, PALE[0]), l('M212 172Q236 158 246 132M246 132L224 172M238 150L248 156', '#e8ecea', 1, 0.8), at(238, 146, 1, dot(0, 0, 2.600, K) + l('M-6 -3L0 0L6 -4M-6 3L0 0L6 3', K, 1))) },
      { say: 'It wouldn\'t be kind, would it? To dance, in front of her?', who: 'Lise', draw: () => wide(flat(W, H, 120, undefined, 7), f('M-4 204V160Q90 148 190 158L360 164V204Z', PINE[1]), at(96, 172, 1.450, f('M-13 0Q-11 -22 -6 -32L-7 -45Q0 -50 7 -45L6 -32Q11 -22 13 0Z', '#8d9a94') + dot(0, -54, 6.400, '#a97350') + dot(-2.600, -53, 0.900, K) + dot(2.600, -53, 0.900, K) + f('M-8 -48Q-9 -64 0 -64Q9 -64 8 -48L5 -50Q5 -58 0 -58Q-5 -58 -5 -50Z', '#a3522c')), at(140, 172, 1.500, f('M-9 0L-9 -30Q-9 -45 0 -45Q9 -45 9 -30L9 0Z', PALE[0]) + dot(0, -53, 6.400, '#e6bd9c') + dot(-2.600, -52, 0.900, K) + dot(2.600, -52, 0.900, K) + dot(-3, -59, 4, '#5d3f2a') + dot(3, -59, 4, '#5d3f2a')), l('M107 112L129 112', '#a97350', 5), at(300, 166, 0.5, vigil(0.5, true)), wet(W, H, 38, 15)) }] },
    { id: 'm-rifles', at: 9600, title: 'The long rifles', page: [
      { cap: 'The rifles were twelve feet long. They\'d been made for whales, and nobody had ever fired one at anything. Every night the women took them out on the cliff, hung a lamp on the end of each, and waved.', draw: () => wide(flat(W, H, 134, ['#141c25', '#26323c', '#465660'], 11), f('M-4 204V172Q90 158 190 166T364 170V204Z', '#1a2427'), [[30, 1.050], [78, 1], [126, 1.080], [176, 0.98], [226, 1.050], [276, 1], [324, 1.060]].map(([x, s], i) => at(x, 178, 1, watcher(0, 0, s, { lamp: 1 }), ` rotate(${[-6, 4, -2, 7, -5, 3, -4][i]})`)).join(''), [40, 90, 150, 200, 250, 300, 340].map((x) => l(`M${x} 142v${8 + (x % 5) * 3}`, GLOW, 2, 0.45)).join('')) },
      { half: 1, say: 'What if he doesn\'t know what the lamps are for?', who: 'Bram', draw: () => half(bands(h2, H, ['#141c25', '#26323c', '#465660']), dot(150, 40, 20, GLOW, 0.25), dot(150, 40, 6, GLOW), bust(11, 'think', 4, 34, 150)) },
      { half: 1, say: 'He hung them up.', who: 'Sergeant Hesk', draw: () => half(bands(h2, H, ['#141c25', '#26323c', '#465660']), dot(24, 40, 20, GLOW, 0.25), dot(24, 40, 6, GLOW), face(HESK, 10, 32, 154, true)) },
      { cap: 'The harbour-master kept a book of every ship, in and out. Bram read eleven years of herring. Nine years back, somebody had cut out a page.', draw: () => wide(box(0, 0, W, H, WOOD[2]), dot(76, 60, 80, GLOW, 0.14), at(52, 120, 1.700, candle(1)), at(196, 106, 1, f('M-120 -72Q-60 -84 0 -70Q60 -84 120 -72V70Q60 58 0 72Q-60 58 -120 70Z', PALE[0]) + f('M0 -70Q60 -84 120 -72V70Q60 58 0 72Z', PALE[1]) + l([0, 1, 2, 3, 4, 5, 6].map((i) => `M-106 ${-52 + i * 16}Q-60 ${-60 + i * 16} -14 ${-51 + i * 16}`).join(''), '#5a6266', 1.800, 0.8) + l([0, 1, 2, 3, 4, 5, 6].map((i) => `M32 ${-52 + i * 16}Q70 ${-60 + i * 16} 106 ${-52 + i * 16}`).join(''), '#5a6266', 1.800, 0.8) + f('M0 -70L24 -76L19 -54L25 -36L18 -18L24 4L17 24L23 44L18 58L22 64L0 72Z', '#000', 0.28) + f('M0 -70L18 -76L14 -54L20 -36L13 -18L19 4L12 24L18 44L13 58L17 66L0 72Z', '#fbfbf4') + l('M18 -76L14 -54L20 -36L13 -18L19 4L12 24L18 44L13 58L17 66', RED[0], 1.800))) }] },
    { id: 'm-night', at: 9800, title: 'A way of coming in', page: [
      { cap: 'He sat up with the queen one night. They looked at the sea. It did what it does.', draw: () => wide(box(0, 0, W, H, '#20262c'), windowSea(60, 18, 240, 120), at(60, 18, 1, f('M0 0H240V72H0Z', '#1d2833', 0.6)), dot(236, 48, 9, '#e8ebe2', 0.9), l('M228 100h18M230 108h13M226 117h20', '#e8ebe2', 2, 0.6), l('M180 18V138M60 78H300', PALE[1], 4), box(0, 178, W, 22, WOOD[2]), at(136, 182, 1.300, chair('#15181c', '#2e343a')), at(228, 182, 1.300, chair('#15181c', '#2e343a')), at(136, 128, 1.250, dot(0, -15, 9, '#221f25') + f('M-10 -14Q-13 6 -9 14H9Q13 6 10 -14Z', '#221f25') + l('M-9 -20Q0 -26 9 -20', PALE[0], 2)), at(228, 126, 1.250, f('M-10 -20Q-14 6 -10 15H10Q14 6 10 -20Z', '#4a3126') + l('M-4 -12V12M4 -12V12', '#6b4a38', 1.500) + f('M-10 -16L-12 -30L-4 -24L0 -34L4 -24L12 -30L10 -16Z', '#e2ad4b'))) },
      { half: 1, say: 'What\'s he like?', who: 'Bram', draw: () => half(bands(h2, H, ['#20262c', '#333c44', '#4e5a62']), bust(11, 'idle', 8, 30, 156)) },
      { half: 1, say: 'He had a way of coming into a room.', who: 'Queen Ottilie', draw: () => half(bands(h2, H, ['#20262c', '#333c44', '#4e5a62']), face(OTTILIE, 8, 32, 156)) },
      { half: 1, cap: 'The horn blew. She waited until it had finished.', draw: () => half(bands(h2, H, ['#20262c', '#333c44', '#4e5a62']), face({ ...OTTILIE, eyes: 'closed' }, 8, 32, 156)) },
      { half: 1, say: 'I can\'t remember the way. But he did have one.', who: 'Queen Ottilie', draw: () => half(bands(h2, H, ['#20262c', '#333c44', '#4e5a62']), face({ ...OTTILIE, wet: 1 }, 8, 32, 156)) },
      { say: 'Somebody rowed out, that night nine years ago. It was me. I had a note for them. I can\'t read, but I know what a ship looks like when it turns round.', who: 'Obed, the harbour-master', draw: () => wide(flat(W, H, 110, ['#1a232c', '#33414b', '#586a72'], 13), face(OBED, 24, 28, 144), ship(280, 118, 0.62), at(276, 168, 1, f('M-26 -8Q0 2 28 -9L22 5H-20Z', WOOD[1]) + f('M-6 -4Q-8 -22 1 -24Q9 -22 8 -4Z', '#2c3f48') + dot(1, -29, 5, '#84543a') + l('M10 -16L-14 12', WOOD[0], 2.400))) }] },
    { id: 'm-ship', at: 10000, title: 'On a Tuesday', page: [
      { cap: 'The ship had come back nine years ago, on a Tuesday, with all its lamps lit. She\'d seen it before anybody. The table was laid.', draw: () => wide(box(0, 0, W, H, '#2a2f35'), windowSea(116, 16, 200, 118, at(120, 78, 0.72, ship(0, 0, 1)) + l('M96 92v12M112 92v18M130 92v14M150 92v10', GLOW, 2.400, 0.5)), queen(74, 184, 2.050, 1), box(0, 184, W, 16, WOOD[2]), box(176, 158, 170, 7, PALE[0]), f('M176 165H346V178Q318 170 290 178T232 178T176 176Z', PALE[1]), at(214, 158, 0.9, candle(1)), at(308, 158, 0.9, candle(1)), at(262, 158, 1.100, f('M-14 0Q-16 -4 -14 -4H14Q16 -4 14 0Z', '#9fb0b2'))) },
      { half: 1, say: 'And I thought, who shall I be tomorrow?', who: 'Queen Ottilie', draw: () => half(bands(h2, H, ['#2a2f35', '#4e5a62', '#8a7f6a']), face(OTTILIE, 8, 32, 156)) },
      { half: 1, say: 'I\'d got so good at it. So I sent a note. It said, not yet.', who: 'Queen Ottilie', draw: () => half(bands(h2, H, ['#2a2f35', '#4e5a62', '#8a7f6a']), face({ ...OTTILIE, wet: 1 }, 8, 32, 156, true)) },
      { cap: 'She fetched the drawer herself. It took her until morning to find out which hands went on which clock. Then they all struck at once, eleven years of it, and somebody had to go and stop the horn so they could hear.', draw: () => wide(bands(W, H, ['#8fa0a0', '#d5cfae', '#f4dfa6'], 7), [[40, 50, 24, [0, -9, 7, 5]], [98, 40, 17, [0, -9, 9, -3]], [154, 52, 27, [2, -10, -6, 6]], [326, 42, 18, [0, -9, 8, 3]], [288, 98, 21, [-8, -3, 0, -12]], [72, 104, 19, [6, -8, 9, 7]], [270, 40, 17, [0, -10, -8, 4]]].map(([x, y, r, h]) => clock(x, y, r, { hands: h }) + l(`M${x - r - 7} ${y - 8}q-4 8 0 16M${x + r + 7} ${y - 8}q4 8 0 16`, RED[0], 2.200)).join(''), box(0, 180, W, 20, WOOD[1]), queen(206, 184, 1.900), at(206, 184, 1, l('M-14 -78L-36 -98', BLACK[0], 9) + dot(-38, -100, 5, '#d9a882')), box(110, 168, 66, 16, WOOD[0]), l('M118 168l8 -14M132 168l-3 -18M146 168l9 -13M160 168l-2 -20', K, 2.600)) },
      { half: 1, cap: 'There was a wedding at ten. They ate the cake. Nobody\'s been able to describe it.', draw: () => half(bands(h2, H, ['#a9bdba', '#dcd9ba', '#f4dfa6']), l('M-4 22Q44 48 88 24T176 26', WOOD[1], 1.600), Array.from({ length: 9 }, (_, i) => f(`M${6 + i * 19} ${27 + Math.sin(i * 1.400) * 7}h12l-6 13Z`, [RED[0], PALE[0], PINE[0]][i % 3])).join(''), box(0, 172, h2, 28, PINE[1]), at(66, 178, 1.900, f('M-13 0Q-11 -22 -6 -32L-7 -45Q0 -50 7 -45L6 -32Q11 -22 13 0Z', PALE[0]) + dot(0, -54, 6.400, '#a97350') + dot(-2.600, -53, 0.900, K) + dot(2.600, -53, 0.900, K) + f('M-8 -48Q-9 -64 0 -64Q9 -64 8 -48L5 -50Q5 -58 0 -58Q-5 -58 -5 -50Z', '#a3522c') + [-6, 0, 6].map((x) => dot(x, -63, 2.200, RED[0])).join('')), at(112, 178, 1.950, f('M-9 0L-9 -30Q-9 -45 0 -45Q9 -45 9 -30L9 0Z', BLACK[0]) + dot(0, -53, 6.400, '#e6bd9c') + dot(-2.600, -52, 0.900, K) + dot(2.600, -52, 0.900, K) + dot(-3, -59, 4, '#5d3f2a') + dot(3, -59, 4, '#5d3f2a') + dot(-4, -38, 2, RED[0])), l('M79 98L96 98', '#a97350', 6)) },
      { half: 1, say: 'There. No, wait. There.', who: 'Queen Ottilie, planting', draw: () => half(bands(h2, H, ['#a9bdba', '#cfd5c4', '#e9e3c0']), box(0, 158, h2, 42, PINE[1]), queen(54, 178, 2.050), at(54, 178, 1, l('M14 -80L46 -58', BLACK[1], 9) + dot(48, -56, 5, '#d9a882')), at(126, 176, 1.500, f('M-12 0Q0 -7 12 0Z', WOOD[2]) + l('M0 -2V-26', WOOD[1], 2) + f('M-9 -8L0 -20L9 -8ZM-7 -17L0 -28L7 -17ZM-4.500 -26L0 -35L4.500 -26Z', PINE[0])), l('M152 182L160 112', WOOD[0], 4), f('M144 176H160L158 196Q151 200 146 194Z', SLATE[1])) },
      { move: 1, say: 'I told everybody the ring was from him. It was only ever something to keep this rolled up in.', who: 'Queen Ottilie', draw: () => wide(bands(W, H, ['#8fa0a0', '#cfd5c4', '#f0e6bd'], 9), face({ ...OTTILIE, eyes: undefined }, 12, 30, 142), at(256, 106, 1, f('M-66 -38Q0 -48 64 -36Q58 0 66 40Q0 32 -64 42Q-58 0 -66 -38Z', PALE[0]) + f('M-66 -38Q-56 -34 -58 -20Q-55 10 -64 42Q-50 38 -52 2Q-50 -30 -66 -38Z', PALE[1]) + f('M64 -36Q54 -32 56 -18Q52 10 66 40Q74 0 64 -36Z', PALE[1]) + `<text x="2" y="12" font-family="Georgia, serif" font-size="34" font-weight="700" fill="#2d2b33" text-anchor="middle">5. Be3</text>`, ' rotate(-3)'), at(206, 170, 1.900, ring())) }] },
  ];
};

/** The last cliff. Flat light, drizzle, and one kind of weather after another that can't make up its mind. */
const day = (id, night, light, sky, far, ground) => ({ id: `vigil-${id}`, kind: 'vigil', air: 'vigil', night, light, sky, far, ground, bed: night ? '#171b20' : '#4e5459', rim: night ? '#0d1014' : '#2c3136' });
const WORLDS = [
  day('pearl', false, [196, 74, 13, '#f7f6ea'], ['#7f9297', '#aebaba', '#dde0d6'], ['#73868a', '#52666b'], ['#66786a', '#4f6157', '#3b4b45', '#2a3735']),
  day('slate', false, [230, 86, 11, '#e6ebe8'], ['#54646d', '#83949a', '#b9c3c1'], ['#5c6f77', '#435660'], ['#566a65', '#43554f', '#33423f', '#253130']),
  day('gap', false, [150, 112, 18, '#fff0c0'], ['#66787d', '#a9ab98', '#ecd9a2'], ['#7a8078', '#5a645f'], ['#737a56', '#596148', '#42493a', '#2f352d']),
  day('ember', false, [120, 146, 22, '#ffc9a0'], ['#3e4757', '#80717d', '#d59c86'], ['#5d5d6b', '#484a59'], ['#55605c', '#444d4c', '#343b3d', '#25292d']),
  day('night', true, [258, 70, 12, '#e8ebe2'], ['#0d141b', '#1f2b34', '#46565e'], ['#1d2830', '#1b242b'], ['#26332f', '#1e2928', '#171f20', '#101517']),
];
const shadow = (w) => `<ellipse cx="${w * 0.35}" cy="0" rx="${w}" ry="${w * 0.17}" fill="#000" opacity=".22"/>`;
const bent = `${shadow(15)}<path d="M-8 0Q-7 -26 4 -46L9 -44Q2 -24 3 0Z" fill="#5f4c3e"/><path d="M-12 -24Q0 -30 6 -28L30 -22Q14 -17 0 -18Z" fill="#304440"/><path d="M-8 -34Q4 -44 14 -40L40 -34Q22 -26 4 -28Z" fill="#486055"/><path d="M-4 -46Q8 -58 20 -53L44 -47Q26 -38 6 -41Z" fill="#304440"/><path d="M2 -56Q12 -68 22 -63L38 -57Q24 -50 8 -52Z" fill="#6b8472"/><path d="M8 -36L30 -33M10 -48L34 -46" stroke="#6b8472" stroke-width="2" stroke-linecap="round"/>`;
const noHands = `<!--rock-->${shadow(9)}<path d="M-3 0V-34H3V0Z" fill="#343b42"/><path d="M-7 0L-4 -5H4L7 0Z" fill="#565f65"/><circle cy="-44" r="12.500" fill="#343b42"/><circle cy="-44" r="10" fill="#eef0ea"/><path d="M3 -53.500A10 10 0 0 1 3 -34.500Q8 -44 3 -53.500Z" fill="#c3cac6"/><path d="M0 -52V-50M8 -44H6M0 -36V-38M-8 -44H-6M5.700 -49.700L4.400 -48.400M-5.700 -49.700L-4.400 -48.400M5.700 -38.300L4.400 -39.600M-5.700 -38.300L-4.400 -39.600" stroke="#12141a" stroke-width="1.500"/><circle cy="-44" r="1.300" fill="#12141a"/><path d="M-5 -55L0 -62L5 -55Z" fill="#565f65"/>`;
const bench = `<!--rock-->${shadow(18)}<path d="M-19 -10H19V-14H-19Z" fill="#8a7059"/><path d="M-19 -20H19V-24H-19ZM-19 -27H19V-31H-19Z" fill="#8a7059"/><path d="M-15 0V-33H-11V0ZM11 0V-33H15V0Z" fill="#5f4c3e"/><path d="M-6 -31Q-7 -40 0 -41Q7 -40 6 -31Z" fill="#b04a3e"/><path d="M-6 -31L-9 -20H-3L-2 -31Z" fill="#7b2f2b"/>`;
const ribs = `<!--rock-->${shadow(20)}<path d="M-20 0Q-24 -30 -3 -46Q-14 -28 -13 0ZM20 0Q24 -30 3 -46Q14 -28 13 0Z" fill="#e2e2d4"/><path d="M20 0Q24 -30 3 -46Q20 -30 17 0Z" fill="#a9aca2"/><path d="M-9 0Q-12 -20 -1 -34Q-6 -18 -5 0ZM9 0Q12 -20 1 -34Q6 -18 5 0Z" fill="#c3c6ba"/>`;
const scope = `<!--rock-->${shadow(10)}<path d="M-9 0L-1 -28H1L9 0H6L0 -20L-6 0ZM-1.500 0V-26H1.500V0Z" fill="#5f4c3e"/><path d="M-20 -26L-18 -31L12 -40L15 -33L-17 -23Z" fill="#c6a04e"/><path d="M-19 -24L14 -35.500L15 -33L-17 -23Z" fill="#8c6d2f"/><path d="M12 -42L21 -44.500L24 -35L15 -31Z" fill="#c6a04e"/><path d="M14 -34L23.500 -37.500L24 -35L15 -31Z" fill="#8c6d2f"/>`;
const lampRifle = `${shadow(8)}<path d="M-8 0Q-7 -6 0 -7Q8 -6 9 0Z" fill="#565f65"/><path d="M-1 -4L2 -62" stroke="#5f4c3e" stroke-width="3.600" stroke-linecap="round"/><path d="M0.500 -24L2.200 -64" stroke="#9aa5a9" stroke-width="2"/><circle cx="3" cy="-68" r="13" fill="#f7d489" opacity=".22"/><path d="M-2 -64H8L6.500 -74H-0.500Z" fill="#f7d489" stroke="#343b42" stroke-width="1.400"/><path d="M-1.500 -74L3 -79L7.500 -74Z" fill="#343b42"/>`;
const PROPS = [[bent, 16, 70, 13], [noHands, 11, 62, 4], [bench, 18, 42, 4], [ribs, 20, 48, 3], [scope, 15, 46, 3], [lampRifle, 10, 80, 5]];
const HORIZON = 'M-10 230V158L20 150L64 156L88 172L96 184H410V240H-10Z'; // a cape, and then nothing at all
/** The sea, right across, with nothing on it. */
const beyond = (a, b) => `<path d="M88 178H410V240H88Z" fill="${a}"/><path d="M96 178H410V181H96Z" fill="#eef0ea" opacity=".5"/><path d="M150 190h26M214 187h34M286 192h22M330 186h30M186 197h30M262 200h36M352 198h26" stroke="#eef0ea" stroke-width="1.600" opacity=".4" stroke-linecap="round"/><path d="M-8 160L-2 132L4 158L10 126L17 156L24 136L30 154L37 130L44 156L51 138L57 158L63 142L70 162V176H-8Z" fill="${b}" opacity=".85"/>`;
const P = (s) => s.trim().split('\n').map((x) => x.split(' | '));
const PLACES = P(`
The Milestone That Lies | It says nought.
The Back Door | You can come in. Nobody's going to look.
Dripping Pines | It stopped raining an hour ago. Tell them.
Hush for the Horn | Now go on. What were you saying?
Bent Tree | It's been leaning out to look since it was small.
The Empty Bench | It's taken.
Whale Gate | It was enormous, and it was only passing.
Kettle Rise | It's been on since then. They top it up.
The First Window | You can see the sea.
Second Window | Sea.
Handless Clock | It's right. You can't prove it isn't.
Herring Lane | They don't wait for anybody.
Not Yet Cottage | He's got the roof ready. It's in the garden, under a sheet.
The Unplanted Orchard | There are forty holes, and a man who keeps them tidy.
Old Paint | It used to be green. He'll want it green.
The Whale Rifle | It kicks like a horse. They think. Nobody's tried.
Lamp Row | There's one for each night he's been gone, and they start again on Sundays.
The Drip | You get to know it. You give it a name.
Tam's Oven | Bread's allowed. It's only cake that's difficult.
The Glass Dome | Somebody dusts it, and doesn't look in.
Sandwich Rock | She brings two. She eats one and a half.
Telescope Hill | There's a ring round everybody's eye.
Third Window | It's a bit greyer from this one.
Obed's Hut | He'll tell you about any ship but one.
The Half-Knitted Jersey | It's been let out twice. They're guessing.
Low Cloud | It isn't fog. She asked, and it promised.
Lost Glove Fence | They're all left hands. He'd only taken the right.
The Missing Page | It was cut out with a butter knife, by somebody upset.
Practice Pier | On Fridays they practise what they'll say.
"Oh, It's You" | That's the one they've agreed on.
The Best Chair | You can't sit in that.
Nine Hundredth Window | She does them all herself, on the inside. The rain does the rest.
Calendar Wall | It's a very old picture of a kitten, and it's a very old March.
The Engaged Couple | They come up here to hold hands, on the side away from the house.
The Quiet Fiddle | He tunes it every night and puts it back.
Slipway | It's been swept so often that it's got shorter.
Gulls' Opinion | They've seen it. They won't stop going on about it. Nobody here speaks gull.
The Good Plates | Two of them. They're washed every day, and they've never been used.
A Grey Feather | It's from nothing in particular. She's kept it, in case.
Where He Stood | The grass has grown back everywhere else.
Tuesday | Don't mention Tuesdays.
The Rowing Boat | It's upside down, and there are two dry patches where somebody sits.
Eleven Candles | She lights them all, and then she can't think of a wish.
The Thousandth Window | It's got a different view. There's a chair turned to the wall under it.
The Drawer | You can hear it if you put your ear to it. It isn't ticking. It'd like to.
The Note's Twin | It took her four goes. These are the other three.
The Minute | It's between one horn and the next. A lot can happen in there.
The Young Pine | It comes up to your knee. Give it a hundred years.
The Dance Floor | It was the hall. They've pushed the chairs back.
Greywatch | Somebody's opened a window. It turns out that they open.`);
const LAND = { name: 'Cape Mourne', queen: 'Queen Ottilie Dray, the Widow of Nobody', worlds: WORLDS, places: PLACES, seat: vigil, seatW: 126, home: 'Greywatch', kind: 'vigil', props: PROPS, horizon: HORIZON, beyond };

return { LAND, STORY: MOURNE };
})();

export const LAND11 = (() => {
// The eleventh land: Tarn Hallow, forty kilns and hardly any trees. King Eskil, who is getting ready for twelve pale ones.

const BRICK = ['#8a5a48', '#5d3b33', '#3a2826', '#211a1c'], SOOT = ['#3a3536', '#242122', '#151315'], FIRE = ['#ffd27a', '#f28a34', '#b8431f'], PEAT = ['#6d5a45', '#4a3d33', '#2f2826'], PINE = ['#4c6250', '#33453c', '#22302c'], FLOUR = ['#f6f0e2', '#d8ccb4'], CUT = '#d9b27c', IRON = ['#a9b0b3', '#6f777b'];
const ESKIL = { skin: 0, hair: 'long', tint: 'red', beard: 'full', brow: 'hard', head: ['circlet', ['#6f777b', '#474e52'], ['#f28a34', '#b8431f']], chest: ['coat', SOOT, ['#c9793a', '#8a4a22']] };
const RUNA = { skin: 0, hair: 'braid', tint: 'fair', soft: 1, young: 1, chest: ['apron', FLOUR, ['#8a6a4a', '#5f4733']] };
const GRIST = { skin: 2, hair: 'none', tint: 'grey', beard: 'full', head: ['hood', ['#77706c', '#524c4a']], chest: ['jerkin', SOOT, ['#6d5a45', '#4a3d33']] };

const mark = (s = 1) => at(0, 0, s, [[-7, 4], [7, 4], [0, -7]].map(([x, y]) => at(x, y, 1, f('M0 -7Q7 -2 5 4Q0 9 -5 4Q-7 -2 0 -7Z', FIRE[2]) + f('M0 -3Q4 0 3 4Q0 6 -3 4Q-4 0 0 -3Z', FIRE[0]))).join(''));
const banner = (h = 40, s = 1) => at(0, 0, s, l(`M0 0V${-h}`, PEAT[0], 2) + f(`M0 ${-h}H27V${-h + 24}L20 ${-h + 20}L13.500 ${-h + 27}L7 ${-h + 20}L0 ${-h + 25}Z`, SOOT[2]) + at(13.500, -h + 11, 0.64, mark()));
const smoke = (x, y, s = 1, c = '#8d8583', o = 0.5) => at(x, y, s, l('M0 0Q-7 -12 1 -22T2 -42Q-3 -54 8 -62', c, 5, o) + l('M8 -62Q16 -68 26 -66', c, 3, o * 0.7));
/** One kiln: a round tower like a beehive, with the fire showing at the foot. */
const kiln = (x, y, s, { lit = 1, puff = 0, seed = 1 } = {}) => {
  let o = f('M-17 0Q-21 -26 -13 -45Q-8 -56 -5 -60H5Q8 -56 13 -45Q21 -26 17 0Z', BRICK[0]) + f('M2 -60H5Q8 -56 13 -45Q21 -26 17 0H4Q12 -30 2 -60Z', BRICK[1]) + l('M-18.500 -14Q0 -9 18.500 -14M-17.500 -28Q0 -23 17.500 -28M-14 -42Q0 -38 14 -42', BRICK[2], 1.300, 0.8) + l(Array.from({ length: 5 }, (_, i) => `M${-12 + i * 6 + (seed % 3)} ${-12 - (i % 2) * 13}v-10`).join(''), BRICK[2], 1, 0.6) + `<ellipse cx="0" cy="-60" rx="6" ry="2.200" fill="${lit ? FIRE[1] : SOOT[2]}"/>`;
  o += f('M-7 0V-9Q0 -18 7 -9V0Z', lit ? FIRE[2] : SOOT[2]) + (lit ? f('M-5 0V-7Q0 -14 5 -7V0Z', FIRE[1]) + f('M-3 0Q-3 -7 0 -9Q3 -7 3 0Z', FIRE[0]) : '') + (puff ? smoke(0, -62, 0.7) : '');
  return at(x, y, s, o);
};
/** The Kilns: k = 0 (three of them, working) … 1 (forty, and the king's hall in the biggest). */
function kilns(k = 1, lit = false) {
  let o = '<ellipse cx="0" cy="3" rx="110" ry="9" fill="#120f10" opacity=".5"/>' + (lit ? `<ellipse cx="0" cy="-8" rx="104" ry="24" fill="${FIRE[1]}" opacity=".16"/>` : '');
  const back = [-92, -74, -55, 55, 74, 92], mid = [-82, -64, -44, 45, 64, 83];
  if (k > 0.65) o += back.map((x, i) => kiln(x, -14, 0.62, { seed: i, puff: i % 2 })).join('') + mid.map((x, i) => kiln(x, -4, 0.76, { seed: i + 2 })).join('');
  if (k > 0.3) o += [-34, 35].map((x, i) => kiln(x, -14, 1.02, { seed: i, puff: 1 })).join('') + [-54, 54].map((x, i) => kiln(x, 0, 0.94, { seed: i + 1 })).join('');
  o += kiln(0, -4, 1.72, { puff: 0 }) + smoke(0, -108, 0.8) + [[-11, -46], [11, -46], [0, -64]].map(([x, y]) => f(`M${x - 3.500} ${y}v-6q3.500 -6 7 0v6Z`, lit ? FIRE[0] : BRICK[3])).join('') + kiln(-26, 2, 0.74, { seed: 4 }) + kiln(27, 2, 0.7, { seed: 5 });
  if (k > 0.65) o += at(-38, -72, 0.6, banner(26)) + at(36, -72, 0.6, banner(26));
  return o + f('M-104 4Q-60 -2 -20 3T60 2T106 5V8H-104Z', PEAT[1]);
}
const stump = (x, y, s = 1) => at(x, y, s, f('M-12 0Q-8 -3 -8 -12H8Q8 -3 13 0Q0 4 -12 0Z', PEAT[0]) + f('M3 -12H8Q8 -3 13 0Q8 2 3 1Z', PEAT[1]) + `<ellipse cx="0" cy="-12" rx="8" ry="3" fill="${CUT}"/><ellipse cx="0" cy="-12" rx="4" ry="1.400" fill="none" stroke="#a5804f" stroke-width=".9"/>`);
const stumps = (w, y, h, n, seed = 5) => { const R = rng(seed); return Array.from({ length: n }, () => { const v = R(); return [R() * w, y + v * h, 0.45 + v * 0.8]; }).sort((a, b) => a[1] - b[1]).map(([x, q, s]) => stump(x, q, s)).join(''); };
/** An axeman in the dark: a hood, a beard, and the glow of a pipe. lit: how much of him the pipe shows. */
const smoker = (x, y, s, { body = '#2b2829', axe, lit = 1 } = {}) => at(x, y, s, (axe ? l('M23 62L28 -30', PEAT[0], 3) + f('M27 -32Q45 -40 45 -20Q37 -24 26 -18Z', IRON[1]) : '') + f('M-22 62Q-23 24 -10 14Q-18 2 -14 -12Q-9 -26 2 -27Q15 -24 16 -8Q17 4 10 14Q23 24 22 62Z', body) + f('M-9 -6Q-7 -17 2 -17Q10 -16 11 -6Q12 6 3 12Q-7 8 -9 -6Z', '#171415') + (lit ? f('M-6 0Q-7 14 3 18Q12 12 11 0Q3 5 -6 0Z', '#7d756e') + f('M2 -8Q7 -5 8 0L2 1Z', '#b98a68') + l('M-5 -7q3 -2 5 0M6 -7q3 -2 4 0', '#cfc4b4', 1.400) : '') + dot(16, 6, 15, FIRE[1], 0.2) + l('M4 3L13 6', '#8a6a4a', 2) + f('M12 3H20L19 10H13Z', '#5d3b33') + dot(16, 3, 2.800, FIRE[1]) + dot(16, 2.600, 1.400, FIRE[0]));
const pipe = (x, y, s = 1) => dot(x, y, 11 * s, FIRE[1], 0.16) + dot(x, y, 5.500 * s, FIRE[1], 0.3) + dot(x, y, 2.200 * s, FIRE[0]) + l(`M${x} ${y - 5 * s}q${-3 * s} ${-6 * s} 0 ${-11 * s}t${s} ${-10 * s}`, '#8d8583', 1.200 * s, 0.4);
const bram = (x, y, s) => at(x, y, s, f('M-9 0L-10 -26Q-8 -38 0 -38Q9 -38 10 -26L9 0Z', '#4a5f7a') + dot(0, -44, 6.500, '#d9a98a') + dot(-2.500, -45, 0.900, K) + dot(2.500, -45, 0.900, K) + f('M-7 -48L-8 -57L-3 -53L0 -60L3 -53L8 -57L7 -48Z', '#e2ad4b'));
const loaf = (x, y, s, { pale, end } = {}) => at(x, y, s, f('M-20 0Q-26 -4 -22 -12Q-14 -22 0 -22Q14 -22 22 -12Q26 -4 20 0Z', pale ? FLOUR[0] : '#c98a48') + f('M6 -21Q16 -20 22 -12Q26 -4 20 0H8Q18 -10 6 -21Z', pale ? FLOUR[1] : '#96602c') + l('M-12 -17l5 8M-2 -19l4 9M9 -17l3 8', pale ? '#c4b698' : '#f0cf96', 2.200) + (end ? f('M12 -20Q20 -16 22 -12Q26 -4 20 0H10Q14 -10 12 -20Z', '#f3e2bd') : ''));
const sword = (x, y, s, r = 0) => at(x, y, s, f('M-2 0L-2.600 -52L0 -58L2.600 -52L2 0Z', IRON[0]) + f('M0.300 0V-57L2.600 -52L2 0Z', IRON[1]) + box(-8, 0, 16, 3, PEAT[0]) + box(-1.500, 3, 3, 11, PEAT[1]), ` rotate(${r})`);
const sky = (w, h, seed = 4) => bands(w, h, ['#3b3a3f', '#6b5a55', '#a87a5c', '#d9a46c'], seed);
const lines = (t, x, y, s = 13, c = '#e8d9c0', lead = 1.600) => t.map((q, i) => `<text x="${x}" y="${y + i * s * lead}" font-family="Georgia, serif" font-size="${s}" fill="${c}" text-anchor="middle" font-style="italic">${q}</text>`).join('');

const TARNHALLOW = (panel) => {
  const W = 360, H = 200, h2 = 172, wide = (...p) => panel(W, ...p), half = (...p) => panel(h2, ...p);
  const dark = ['#151315', '#1d1a1b', '#2b2423'], hall = ['#241c1b', '#46302a', '#7a4a30'], white = ['#cfc4ae', '#e8dfca', '#f6f0e2'];
  return [
    { id: 'k-open', at: 10001, title: 'Tarn Hallow', opening: true, page: [
      { cap: 'Tarn Hallow. The trees stopped halfway up the valley. There were forty round towers instead, and not one of them had gone out in nine years.', draw: () => wide(sky(W, H), pines(150, 134, 12, PINE[1], { min: 26, max: 52, seed: 3, x0: -16 }), f('M-4 204V136Q60 124 130 138T260 140T364 134V204Z', PEAT[1]), at(216, 158, 1.060, kilns(1, true)), f('M-4 204V176Q90 160 190 174T364 172V204Z', PEAT[2]), stumps(230, 172, 26, 13, 7), pines(70, 206, 4, PINE[2], { min: 60, max: 104, seed: 8, x0: -20 }), smoke(290, 78, 1.200), smoke(158, 80, 1)) },
      { half: 1, cap: 'It got dark. Something lit a pipe.', draw: () => half(box(0, 0, h2, H, '#0d0c0d'), dot(118, 108, 74, FIRE[1], 0.1), smoker(74, 92, 2.500, { body: '#1d1a1b' })) },
      { half: 1, say: 'Mind the wood.', who: 'The dark', draw: () => half(box(0, 0, h2, H, '#0d0c0d'), pipe(44, 66, 1.500), pipe(128, 92, 1.900), pipe(84, 132, 1.300), l('M22 178H156', PEAT[1], 14), l('M22 175H156', PEAT[0], 3), `<ellipse cx="156" cy="178" rx="4" ry="7" fill="${CUT}"/>`) },
      { cap: 'They were axemen, grey with ash from the hood down. There had been thirty of them round him for about an hour.', draw: () => wide(bands(W, H, ['#0d0c0d', '#191617', '#2a2322'], 5), box(0, 176, W, 24, '#120f10'), [[18, 92], [44, 74], [70, 96], [96, 70], [120, 90], [146, 66], [168, 86], [196, 68], [222, 88], [250, 70], [274, 94], [298, 72], [324, 90], [346, 72], [58, 116], [132, 112], [236, 114], [308, 116]].map(([x, y], i) => pipe(x, y, 0.7 + (i % 3) * 0.150)).join(''), dot(184, 150, 56, FIRE[1], 0.16), at(206, 182, 1, f('M-6 0L-4 -9H4L6 0Z', PEAT[1]) + f('M-5 -9Q-8 -22 0 -32Q8 -20 5 -9Z', FIRE[1]) + f('M-3 -9Q-3 -18 0 -22Q4 -16 3 -9Z', FIRE[0])), bram(176, 184, 1.350), [[40, 146, 1.250], [96, 154, 1.350], [276, 152, 1.350], [330, 146, 1.250]].map(([x, y, s]) => smoker(x, y, s, { axe: 1 })).join('')) }] },
    { id: 'k-war', at: 10200, title: 'Twelve pale ones', page: [
      { cap: 'King Eskil was getting ready for a war. He\'d made forty thousand swords, and he hadn\'t got anybody to hit. He said they were on their way.', draw: () => wide(bands(W, H, hall, 6), f('M-4 204V130Q40 78 96 96T190 60Q250 40 300 74T364 66V204Z', '#2a2222'), Array.from({ length: 46 }, (_, i) => { const R = rng(i * 91 + 7); R(); const x = R() * 372 - 6, d = R(); return [x, 118 + d * 86 - Math.max(0, x - 120) * 0.10, 0.7 + d * 0.5, (R() - 0.5) * 80]; }).sort((a, b) => a[1] - b[1]).map(([x, y, s, r]) => sword(x, y, s, r)).join(''), kiln(38, 128, 1.300, { seed: 2 })) },
      { half: 1, say: 'Twelve pale ones. They rise before the sun. It\'s written down.', who: 'King Eskil', draw: () => half(bands(h2, H, hall), face(ESKIL, 8, 32, 156)) },
      { half: 1, say: 'Where?', who: 'Bram', draw: () => half(bands(h2, H, hall), bust(11, 'think', 8, 30, 156)) },
      { cap: 'It was over his bed, in iron letters.', draw: () => wide(bands(W, H, ['#1b1617', '#2b2221', '#3d2c28'], 9), box(34, 10, 292, 134, SOOT[2]), box(40, 16, 280, 122, '#2e2a2b'), [[46, 22], [314, 22], [46, 132], [314, 132]].map(([x, y]) => dot(x, y, 3, IRON[1])).join(''), lines(['Twelve pale ones lie beneath the cloth.', 'They rise before the sun.', 'Keep the fire in, and the iron near.', 'By noon there will be none of them left.'], 180, 50, 15), f('M90 200V170Q90 160 104 160H256Q270 160 270 170V200Z', '#6b2f24'), f('M112 160Q112 150 126 150H168Q180 150 180 160ZM186 160Q186 150 200 150H236Q248 150 248 160Z', FLOUR[1]), box(82, 150, 8, 50, PEAT[0]), box(270, 150, 8, 50, PEAT[0])) }] },
    { id: 'k-stumps', at: 10400, title: 'Eleven to a sword', page: [
      { cap: 'It took eleven trees to make one sword. Bram counted stumps until he had to sit down, and then he was sitting on one.', draw: () => wide(sky(W, H, 9), f('M-4 204V96Q60 78 140 92T280 84T364 92V204Z', PEAT[0]), f('M-4 204V136Q100 118 200 134T364 128V204Z', PEAT[1]), stumps(W, 92, 34, 34, 11), stumps(W, 138, 30, 20, 15), smoke(40, 86, 1.300), smoke(322, 80, 1.100), stump(196, 194, 2.500), at(196, 170, 1.500, f('M-11 0L-10 -22Q-8 -33 0 -33Q9 -33 10 -22L11 0Z', '#4a5f7a') + l('M-6 0V14M6 0V14', '#2c3a4c', 5) + dot(0, -39, 6.500, '#d9a98a') + f('M-7 -43L-8 -52L-3 -48L0 -55L3 -48L8 -52L7 -43Z', '#e2ad4b'))) },
      { half: 1, cap: 'The owls had moved in with the king. So had a woodpecker. He let them. He felt bad about it.', draw: () => half(bands(h2, H, hall), face({ ...ESKIL, brow: undefined, eyes: 'tired' }, 14, 50, 144), at(126, 52, 1, f('M-10 14Q-14 -12 -8 -15L-4 -11H4L8 -15Q14 -12 10 14Z', '#a5835a') + dot(-4, -4, 4, FLOUR[0]) + dot(4, -4, 4, FLOUR[0]) + dot(-4, -4, 1.700, K) + dot(4, -4, 1.700, K) + f('M-1.500 0H1.500L0 4Z', FIRE[1])), at(50, 64, 0.86, f('M-8 12Q-12 -12 -7 -14L-4 -10H4L7 -14Q12 -12 8 12Z', '#7d6b5a') + dot(-3.500, -4, 3.500, FLOUR[0]) + dot(3.500, -4, 3.500, FLOUR[0]) + dot(-3.500, -4, 1.500, K) + dot(3.500, -4, 1.500, K))) },
      { half: 1, say: 'It\'s only until the war. Then they can have it back.', who: 'King Eskil', draw: () => half(bands(h2, H, hall), face(ESKIL, 8, 32, 156, true)) },
      { say: 'We leave one standing in every valley. He thinks we can\'t count.', who: 'Grist, an axeman', draw: () => wide(sky(W, H, 13), f('M-4 204V150Q120 134 240 146T364 142V204Z', PEAT[1]), stumps(W, 148, 26, 10, 21), at(286, 168, 1, box(-4, -24, 8, 24, PEAT[2]) + f('M-32 -20L-14 -52H-24L-8 -82H-15L0 -116L15 -82H8L24 -52H14L32 -20Z', PINE[1]) + f('M0 -116L15 -82H8L24 -52H14L32 -20H6Z', PINE[2])), face(GRIST, 20, 28, 146)) }] },
    { id: 'k-flour', at: 10600, title: 'The white door', page: [
      { cap: 'There was one white door in Tarn Hallow. The king\'s daughter was behind it, up to her elbows.', draw: () => wide(bands(W, H, ['#1d1a1b', '#352b29', '#4a3933'], 7), box(0, 172, W, 28, PEAT[2]), f('M116 178V44Q180 6 244 44V178Z', BRICK[2]), f('M126 178V50Q180 16 234 50V178Z', FLOUR[0]), f('M126 178V50Q152 32 180 32V178Z', '#fffaf0'), f('M128 178L60 204H300L232 178Z', '#fff2d0', 0.35), at(180, 178, 1.550, f('M-12 0Q-12 -24 -7 -34L-8 -45Q0 -50 8 -45L7 -34Q12 -24 12 0Z', '#8a6a4a') + f('M-8 0L-6 -40H6L8 0Z', FLOUR[0]) + l('M-8 -43L-16 -28L-9 -22M8 -43L16 -28L9 -22', '#e6bd9c', 4.600) + dot(0, -54, 6.500, '#e6bd9c') + dot(-2.500, -54, 0.900, K) + dot(2.500, -54, 0.900, K) + f('M-7 -53Q-8 -64 0 -64Q8 -64 7 -53Q4 -59 0 -59Q-4 -59 -7 -53Z', '#cda863')), smoker(44, 118, 1.150, { axe: 1 }), smoker(306, 114, 1.150, { axe: 1 })) },
      { half: 1, say: 'He never comes in. It\'s the only oven here he didn\'t light.', who: 'Runa', draw: () => half(bands(h2, H, white), face(RUNA, 8, 32, 156)) },
      { half: 1, cap: 'She hummed while she worked. It was a good tune.', draw: () => half(bands(h2, H, white), face({ ...RUNA, eyes: 'closed' }, 2, 40, 150), [[128, 58], [148, 36], [112, 32]].map(([x, y]) => at(x, y, 1, `<ellipse cx="0" cy="0" rx="4.500" ry="3.400" fill="${PEAT[1]}" transform="rotate(-18)"/>` + l('M4 -1V-17Q10 -14 11 -8', PEAT[1], 2))).join('')) },
      { cap: 'On the table there were twelve loaves, under a cloth. They were rising nicely. They were quite pale.', draw: () => wide(bands(W, H, white, 8), box(0, 142, W, 58, '#a5835a'), box(0, 142, W, 6, '#c9a777'), [0, 1, 2, 3, 4, 5].map((i) => loaf(50 + i * 53, 140, 1.080, { pale: 1 })).join(''), [0, 1, 2, 3, 4, 5].map((i) => loaf(38 + i * 57, 174, 1.250, { pale: 1 })).join(''), f('M190 176Q200 112 230 112Q256 106 282 112Q312 108 344 120L372 150V196Q350 186 330 194Q300 182 276 194Q246 184 226 194Q206 184 190 194Z', '#fffdf6', 0.94), l('M214 128Q206 156 206 184M256 116Q250 150 252 186M304 118Q306 150 302 184M340 126Q346 152 346 184', '#d8ccb4', 2)) }] },
    { id: 'k-song', at: 10800, title: 'A good tune', page: [
      { half: 1, say: 'How long have you been singing that?', who: 'Bram', draw: () => half(bands(h2, H, white), bust(11, 'think', 8, 30, 156)) },
      { half: 1, say: 'Since I was six. I made it up. It helps with the timing.', who: 'Runa', draw: () => half(bands(h2, H, white), face(RUNA, 8, 32, 156, true)) },
      { say: 'There was a man at the window once, writing it down. He had a very serious beard. I thought he wanted the recipe.', who: 'Runa', draw: () => wide(bands(W, H, white, 11), box(172, 14, 166, 134, PEAT[1]), box(180, 22, 150, 118, '#8fa0a0'), at(262, 148, 1.700, f('M-20 0Q-20 -24 -8 -30H8Q20 -24 20 0Z', '#4a4252') + dot(0, -40, 11, '#c79068') + f('M-11 -38Q-10 -14 0 -8Q10 -14 11 -38Q0 -32 -11 -38Z', '#dedbd2') + f('M-13 -46Q0 -40 13 -46L8 -60Q0 -64 -8 -60Z', '#332d3a') + dot(-4, -41, 1.200, K) + dot(4, -41, 1.200, K)), f('M218 108L252 102L256 138L222 142Z', FLOUR[0]), l('M226 114l20 -3M227 121l20 -3M228 128l12 -2M250 124L270 96', K, 1.600), box(252, 22, 5, 118, PEAT[1], 0.6), box(166, 140, 178, 10, PEAT[0]), at(78, 186, 2, f('M-10 0Q-10 -20 -6 -28L-6 -37Q0 -41 6 -37L6 -28Q10 -20 10 0Z', '#8a6a4a') + f('M-6 0L-5 -32H5L6 0Z', FLOUR[0]) + dot(0, -45, 7, '#e6bd9c') + dot(-2.500, -45, 0.900, K) + dot(2.500, -45, 0.900, K) + f('M-7.500 -44Q-9 -56 0 -56Q9 -56 7.500 -44Q4 -51 0 -51Q-4 -51 -7.500 -44Z', '#cda863') + l('M-6 -35L-14 -44M6 -35L14 -44', '#e6bd9c', 4))) },
      { half: 1, cap: 'She stopped humming.', draw: () => half(bands(h2, H, white), face({ ...RUNA, eyes: 'wide' }, 8, 32, 156)) },
      { half: 1, say: 'Oh, no.', who: 'Runa', draw: () => half(bands(h2, H, ['#a8987e', '#c9bca4', '#e0d6c2']), face({ ...RUNA, eyes: 'wide', wet: 1 }, 8, 32, 156)) }] },
    { id: 'k-noon', at: 11000, title: 'None left by noon', page: [
      { cap: 'They told him at dawn. She\'d brought a loaf, so that he\'d have something to hold.', draw: () => wide(bands(W, H, ['#4a4048', '#a8705c', '#f0b87c'], 5), dot(300, 128, 30, '#ffe6b0', 0.8), f('M-4 204V150Q90 132 190 146T364 142V204Z', PEAT[2]), stumps(W, 150, 12, 12, 31), at(150, 186, 2.100, f('M-16 0Q-16 -28 -9 -37H9Q16 -28 16 0Z', SOOT[0]) + f('M3 -37H9Q16 -28 16 0H6Q10 -24 3 -37Z', SOOT[1]) + dot(0, -46, 8, '#e6bd9c') + f('M-8.500 -47Q-9 -26 0 -20Q9 -26 8.500 -47Q4 -41 0 -41Q-4 -41 -8.500 -47Z', '#a3522c') + dot(-3, -48, 1, K) + dot(3, -48, 1, K) + f('M-9 -49Q-10 -60 0 -60Q10 -60 9 -49Q5 -54 0 -54Q-5 -54 -9 -49Z', '#a3522c') + l('M-8 -52Q0 -56 8 -52', IRON[0], 2.200) + l('M-9 -32L-12 -16L0 -14M9 -32L12 -16L0 -14', SOOT[1], 5)), loaf(150, 160, 1.050), at(228, 186, 1.850, f('M-10 0Q-10 -20 -6 -30L-6 -39Q0 -43 6 -39L6 -30Q10 -20 10 0Z', '#8a6a4a') + f('M-6 0L-5 -34H5L6 0Z', FLOUR[0]) + dot(0, -48, 6.500, '#e6bd9c') + dot(-2.500, -48, 0.900, K) + dot(2.500, -48, 0.900, K) + f('M-7 -47Q-8 -58 0 -58Q8 -58 7 -47Q4 -53 0 -53Q-4 -53 -7 -47Z', '#cda863') + l('M-6 -37L-18 -28', '#e6bd9c', 4))) },
      { half: 1, say: 'Nine years.', who: 'King Eskil', draw: () => half(bands(h2, H, ['#4a4048', '#a8705c', '#f0b87c']), face({ ...ESKIL, brow: undefined, eyes: 'tired', wet: 1 }, 8, 32, 156)) },
      { half: 1, say: 'Is there any butter?', who: 'King Eskil', draw: () => half(bands(h2, H, ['#4a4048', '#a8705c', '#f0b87c']), face({ ...ESKIL, brow: undefined }, 4, 28, 150), loaf(122, 190, 1.900, { end: 1 })) },
      { cap: 'They let the fires go out, thirty-nine of them. They kept one, for the bread. The twelve pale ones came out at eleven, and by noon there were none of them left.', draw: () => wide(bands(W, H, ['#8fb0b8', '#c9d6c4', '#f3e2b4'], 12), f('M-4 204V140Q90 124 190 136T364 132V204Z', PEAT[0]), [18, 52, 88, 270, 306, 342].map((x, i) => kiln(x, 146 + (i % 2) * 6, 0.9, { lit: 0, seed: i })).join(''), kiln(180, 156, 1.500), smoke(180, 66, 0.8, '#f3ede0', 0.9), box(108, 172, 144, 7, '#c9a777'), box(116, 179, 6, 25, '#8a6a4a'), box(238, 179, 6, 25, '#8a6a4a'), [[132, 0], [160, 1], [200, 1], [228, 0]].map(([x, e]) => loaf(x, 172, 0.6, { end: e })).join(''), [[84, '#66412e'], [276, '#e6bd9c'], [304, '#a97350'], [58, '#d9a882']].map(([x, c]) => at(x, 196, 1.250, f('M-10 0Q-10 -24 -6 -32H6Q10 -24 10 0Z', SOOT[0]) + dot(0, -40, 6.500, c) + f('M-7 -42Q-6 -51 0 -51Q6 -51 7 -42Z', SOOT[1]) + dot(-2.500, -40, 0.900, K) + dot(2.500, -40, 0.900, K) + l('M-2.500 -36.500Q0 -35 2.500 -36.500', K, 0.900))).join('')) },
      { half: 1, cap: 'Grist planted the first one. He went back four times that day to see if it had grown.', draw: () => half(bands(h2, H, ['#8fb0b8', '#c9d6c4', '#f3e2b4']), f('M-4 204V160Q80 146 176 158V204Z', PEAT[0]), at(62, 182, 2.050, f('M-15 0Q-16 -28 -9 -38H9Q16 -28 15 0Z', '#77706c') + f('M3 -38H9Q16 -28 15 0H6Q9 -24 3 -38Z', '#524c4a') + f('M-10 -42Q-11 -58 0 -58Q11 -58 10 -42Q4 -38 0 -38Q-4 -38 -10 -42Z', '#77706c') + dot(0, -47, 6.500, '#c79068') + f('M-6.500 -46Q-7 -33 0 -30Q7 -33 6.500 -46Q0 -41 -6.500 -46Z', '#8c8b88') + dot(-2.500, -48.500, 0.900, K) + dot(2.500, -48.500, 0.900, K) + l('M9 -34L15 -22L10 -16', '#524c4a', 5)), at(136, 182, 1.500, f('M-11 0Q0 -6 11 0Z', PEAT[2]) + l('M0 -2V-20', PEAT[1], 1.800) + f('M-7 -7L0 -18L7 -7ZM-5 -15L0 -25L5 -15Z', '#6f9465'))) },
      { half: 1, cap: 'They\'re beating the swords into spades. There\'s a good deal of planting to do.', draw: () => half(bands(h2, H, ['#8fb0b8', '#c9d6c4', '#f3e2b4']), f('M-4 204V146Q60 132 176 144V204Z', PEAT[0]), [[24, 168], [62, 160], [144, 164], [112, 186], [20, 194]].map(([x, y]) => stump(x, y, 0.8) + at(x + 13, y + 2, 0.9, l('M0 0V-12', PEAT[1], 1.600) + f('M-6 -4L0 -14L6 -4ZM-4.500 -10L0 -19L4.500 -10Z', '#6f9465'))).join(''), at(86, 176, 1.700, l('M0 0V-54', PEAT[1], 3.400) + l('M-5 -55H5', PEAT[1], 3.400) + f('M-7 -12H7L6 4Q0 11 -6 4Z', IRON[0]) + f('M1 -12H7L6 4Q3 8 1 9Z', IRON[1]))) },
      { move: 1, say: 'My grandfather had it put under the floor of the first kiln. It\'s the only thing in Tarn Hallow that hasn\'t been burned.', who: 'King Eskil', draw: () => wide(bands(W, H, ['#46302a', '#8a5a3c', '#d9a46c'], 6), dot(250, 110, 100, FIRE[0], 0.16), face({ ...ESKIL, brow: undefined }, 14, 28, 146), at(258, 104, 1, f('M-62 -40L-20 -42L58 -38L62 6L58 42L10 40L-60 43L-63 4Z', FLOUR[0]) + f('M58 -38L62 6L58 42L38 41Q50 8 40 -39Z', FLOUR[1]) + f('M-62 -40L-44 -41L-52 -30L-62 -24ZM58 42L36 41L48 34L60 26ZM-60 43L-63 24L-50 36Z', SOOT[1]) + `<text x="-4" y="12" font-family="Georgia, serif" font-size="33" font-weight="700" fill="#2d2520" text-anchor="middle">5...e6</text>`, ' rotate(-3)'), loaf(326, 190, 1.300, { end: 1 })) }] },
  ];
};

/** The road through the cut wood: low brown light, and a red one behind it. */
const day = (id, night, light, sky, far, ground) => ({ id: `kilns-${id}`, kind: 'kilns', air: 'kilns', night, light, sky, far, ground, bed: night ? '#171212' : '#40322b', rim: night ? '#0d0a0b' : '#231a18' });
const WORLDS = [
  day('peat', false, [90, 90, 16, '#ffe3b4'], ['#6b7274', '#a59a86', '#dcc193'], ['#5d6156', '#44493f'], ['#75603f', '#5b4b35', '#43382c', '#2f2824']),
  day('smoke', false, [300, 96, 15, '#ffd9ac'], ['#5a5459', '#937a6e', '#cf9f78'], ['#5b4f4c', '#453b3b'], ['#6a533f', '#514034', '#3c302b', '#2a2322']),
  day('pine', false, [70, 78, 13, '#f3efd6'], ['#4d6468', '#86968a', '#c8c39c'], ['#445a50', '#30433c'], ['#5a6242', '#454d37', '#343b2e', '#262b24']),
  day('iron', false, [110, 140, 25, '#ff9a5c'], ['#322c38', '#7c4440', '#d9703c'], ['#4b3436', '#36282c'], ['#5e4034', '#46312c', '#342625', '#241c1e']),
  day('night', true, [300, 72, 12, '#efdcc4'], ['#0f0d12', '#251c1f', '#58332a'], ['#211a1c', '#191416'], ['#31261f', '#251d1b', '#1b1617', '#131012']),
];
const shadow = (w) => `<ellipse cx="${w * 0.35}" cy="0" rx="${w}" ry="${w * 0.17}" fill="#000" opacity=".24"/>`;
const cutTree = `<!--rock-->${shadow(15)}<path d="M-19 0Q-11 -4 -11 -16H11Q11 -4 20 0Q10 4 4 0Q-6 4 -19 0Z" fill="#6d5a45"/><path d="M4 -16H11Q11 -4 20 0Q10 3 5 0Z" fill="#4a3d33"/><ellipse cy="-16" rx="11" ry="4" fill="#d9b27c"/><ellipse cy="-16" rx="6.500" ry="2.200" fill="none" stroke="#a5804f" stroke-width="1"/><ellipse cy="-16" rx="2.600" ry=".9" fill="#a5804f"/><path d="M-9 -9l1 6M-3 -10v7M3 -9v6" stroke="#4a3d33" stroke-width="1.300"/>`;
const lastPine = `${shadow(16)}<path d="M-3 0V-16H4V0Z" fill="#4a3d33"/><path d="M-20 -13L-10 -32H-16L-6 -51H-11L1 -76L12 -51H7L17 -32H11L21 -13Z" fill="#33453c"/><path d="M1 -76L12 -51H7L17 -32H11L21 -13H5Z" fill="#22302c"/><path d="M-13 -17L-7 -28M-9 -36L-4 -46" stroke="#4c6250" stroke-width="2" stroke-linecap="round"/>`;
const logs = `<!--rock-->${shadow(19)}<g fill="#6d5a45"><rect x="-16" y="-11" width="34" height="11" rx="5"/><rect x="-12" y="-20" width="28" height="10" rx="5"/></g><path d="M-10 -3H12M-6 -13H10" stroke="#4a3d33" stroke-width="1.600"/><g fill="#d9b27c"><circle cx="-14" cy="-5.500" r="5.500"/><circle cx="-10" cy="-15" r="5"/></g><g fill="none" stroke="#a5804f"><circle cx="-14" cy="-5.500" r="2.600"/><circle cx="-10" cy="-15" r="2.200"/></g><path d="M8 -20L18 -44" stroke="#8a6a4a" stroke-width="2.600"/><path d="M4 -18L3 -26L13 -23L12 -17Z" fill="#a9b0b3"/>`;
const smallKiln = `<!--rock-->${shadow(15)}<path d="M-14 0Q-18 -20 -10 -34L-4 -41H4L10 -34Q18 -20 14 0Z" fill="#8a5a48"/><path d="M1 -41H4L10 -34Q18 -20 14 0H4Q11 -22 1 -41Z" fill="#5d3b33"/><path d="M-15.500 -11Q0 -7 15.500 -11M-14.500 -23Q0 -19 14.500 -23" fill="none" stroke="#3a2826" stroke-width="1.200"/><path d="M-6 0V-8Q0 -15 6 -8V0Z" fill="#b8431f"/><path d="M-4 0V-6Q0 -12 4 -6V0Z" fill="#f28a34"/><path d="M-2 0Q-2 -5 0 -7Q2 -5 2 0Z" fill="#ffd27a"/><path d="M0 -43Q-6 -52 1 -58T3 -70" fill="none" stroke="#a39a96" stroke-width="3" opacity=".45" stroke-linecap="round"/>`;
const swords = `<!--rock-->${shadow(11)}<path d="M-13 0L-15 -20H15L13 0Z" fill="#6d5a45"/><path d="M5 0L6 -20H15L13 0Z" fill="#4a3d33"/><path d="M-14.500 -15H14.500M-13.500 -5H13.500" stroke="#6f777b" stroke-width="2"/><path d="M-9 -20L-13 -44M-3 -20L-4 -50M4 -20L6 -46M10 -20L15 -40" stroke="#a9b0b3" stroke-width="2.800"/><path d="M-16 -39L-8 -41M-8 -43L0 -43M1 -39L10 -38M10 -34L17 -32" stroke="#8a6a4a" stroke-width="2.200"/>`;
const bread = `<!--rock-->${shadow(12)}<path d="M-11 0V-19H-8V0ZM8 0V-19H11V0Z" fill="#8a6a4a"/><path d="M-15 -19H15V-23H-15Z" fill="#c9a777"/><path d="M-12 -23Q-14 -32 -5 -32Q3 -32 2 -23Z" fill="#c98a48"/><path d="M1 -23Q1 -31 8 -31Q15 -30 13 -23Z" fill="#b0743a"/><path d="M-9 -30l2 4M-4 -31l2 5M6 -30l2 4" stroke="#f0cf96" stroke-width="1.300"/>`;
const PROPS = [[cutTree, 15, 28, 17], [lastPine, 16, 78, 3], [logs, 18, 46, 5], [smallKiln, 14, 62, 6], [swords, 14, 50, 3], [bread, 13, 34, 1]];
const HORIZON = 'M-10 230V150Q36 100 92 138T196 128T300 142T410 108V240H-10Z'; // two bare shoulders, and the valley between
/** Stubble of a forest on the near ridge, and forty thin smokes. */
const beyond = (a, b) => `<path d="${Array.from({ length: 24 }, (_, i) => { const x = 4 + i * 17, y = 168 + Math.round(Math.sin(i * 0.9) * 5); return `M${x} ${y}V${y - 5 - (i % 3) * 2}`; }).join('')}" stroke="${b}" stroke-width="5" opacity=".8"/><path d="M14 172L24 134L34 172ZM372 170L383 128L394 170Z" fill="${b}"/><path d="${[52, 98, 144, 268, 312, 352].map((x, i) => `M${x} ${142 - (i % 3) * 6}Q${x - 6} ${118 - (i % 2) * 8} ${x + 3} ${98 - i * 3}T${x + 12} ${58 + (i % 3) * 8}`).join('')}" fill="none" stroke="${a}" stroke-width="4" opacity=".5" stroke-linecap="round"/>`;
const P = (s) => s.trim().split('\n').map((x) => x.split(' | '));
const PLACES = P(`
The Last Leaf | It's a birch. They've put a rope round it, so nobody leans.
Mind Your Step | Stump. Stump. Stump.
Elbow Rest | It used to be an oak.
Kiln One | It's older than the valley, or that's how it talks.
Soot Lane | They sweep it every day, from one end to the other and back.
The Handkerchief | It was white once. It's in the museum.
Pipe Corner | Say good evening to everything. Something'll say it back.
The Peat Steps | They're soft, and they remember your boots.
Kiln Seven | It's got a cough.
The Woodpecker's Complaint | He's been knocking at the king's window since March.
Axe Song | One, two, and duck.
The Whetstone | It's as thin as a biscuit now.
Crumb Trail | It's fresh. Follow it.
Ember Pond | It never freezes, and the ducks know why.
Eleven Stumps | That's one sword. There's the sword. It's quite a small one.
Kiln Twelve | They use it for socks.
The Forester's Bench | He's got nothing to do, and he's very bitter about it.
A Nest on a Hatstand | Three eggs. They've asked visitors to keep their hats on.
The Armoury | You can't get the door open for swords.
The Second Armoury | You can't get the door shut.
Charcoal Portraits | They're all very good, and they're all of trees.
The Sentry's Fire | He's looking out for something pale.
A White Cow | She's been arrested twice.
Bellows Hill | It breathes. You start doing it in time with it.
Halfway Kiln | Warm your back. Now the front.
The Swan's Mistake | He's had to explain himself.
Shingle Row | The roofs are the only wood that's left, so the squirrels live in the gutters.
The War Room | There's a map of where they're coming from. It's blank.
Low Smoke | Walk on your knees and it's a lovely day.
The Snowman | They took him away for questioning. There was a puddle.
Kiln Twenty | The children say it's haunted. It's Grist, having his lunch.
The Acorn Jar | Forty foresters put in one each, and nobody's told the king.
The One They Missed | It's a very big pine. They've all got the same excuse.
Smell That? | You'll walk a bit faster now.
Yeast Lane | It's a little higher than it was this morning.
The Serious Beard | He passed through once, wrote something down, and never bought anything.
The Rolling Pin | It's the only thing here that nobody's sharpened.
The White Door | Wipe your feet. No, properly.
A Window with a Pie in It | It's guarded by twelve axemen. There were two pies.
The Iron Letters | The w keeps falling off.
Bedtime Hill | She used to sing him to sleep from here.
The Tune | You've got it now. It'll be gone in a week or two.
Kiln Thirty-Nine | It's a bit cooler than the others. Nobody's said anything.
The Small Oven | It's the only one with a queue.
Flour Prints | They go right up to the king's door, and stop, and go back.
The Dough Bell | It rings when they've risen. It gives the sentries a dreadful turn.
Butter Bridge | It's a loan from Corrow. Everybody gets the same.
The First Spade | You can still see that it used to be a sword. It's better at this.
Forty Thousand Holes | They've put something small and green in every one.
The Kilns | It's quiet. There's one going, and it smells wonderful.`);
const LAND = { name: 'Tarn Hallow', queen: 'King Eskil Brome, the Charcoal King', worlds: WORLDS, places: PLACES, seat: kilns, seatW: 122, home: 'The Kilns', kind: 'kilns', props: PROPS, horizon: HORIZON, beyond };

return { LAND, STORY: TARNHALLOW };
})();

export const LAND12 = (() => {
// The twelfth land: Rookmere, black pines and first snow. Queen Sunniva, who reads everybody's letters and has never had one.

const STONE = ['#a3a0ad', '#73707f', '#4b4958', '#2e2d3a'], LAKE = ['#a9b9cc', '#6d829c', '#43566f'], NIGHT = ['#23263a', '#3d4260', '#6a6e90'], SNOW = ['#f3f4f8', '#cdd3e0'], ROOK = ['#2f3044', '#191a26', '#6e7396'], WAX = ['#b8324a', '#7c1f34'], PLUM = ['#5a3f66', '#3b2946'], BRASS = ['#d9b45a', '#93732f'], TWIG = ['#7a614e', '#54413a', '#372b2b'], PINE = ['#46586a', '#2f3e50', '#1f2a39'], GLOW = '#ffd58a', SKIN = '#d9a882';
const SUNNIVA = { skin: 1, hair: 'wild', tint: 'white', soft: 1, old: 1, brow: 'sly', chest: ['robe', PLUM, ['#d9b45a', '#93732f']] };
const COL = { skin: 4, hair: 'short', tint: 'black', young: 1, soft: 1, chest: ['tunic', ['#6d829c', '#43566f'], ['#d9b45a', '#93732f']] };

const key = (x, y, s, r = 0, c = BRASS) => at(x, y, s, `<circle cx="0" cy="-9" r="5" fill="none" stroke="${c[0]}" stroke-width="2.800"/>` + l('M0 -4V11M0 11H5M0 6.500H4', c[0], 2.600), ` rotate(${r})`);
const letter = (x, y, s, r = 0) => at(x, y, s, f('M-13 -9H13V9H-13Z', SNOW[0]) + f('M-13 9L0 -1L13 9Z', SNOW[1]) + l('M-13 -9L0 2L13 -9', '#8d93a8', 1.200) + dot(0, 1, 3.400, WAX[0]), ` rotate(${r})`);
/** A rook. fly: wings out; holds: what's in his beak. */
const rook = (x, y, s, { fly, holds, flip } = {}) => at(x, y, s, (fly
  ? f('M-4 -4Q-18 -30 -44 -34L-38 -27L-44 -24L-34 -19L-38 -15L-24 -10L-10 4ZM6 -4Q14 -32 40 -40L36 -32L42 -30L33 -23L37 -19L24 -12L12 3Z', ROOK[0]) + f('M-10 4L-24 -10L-38 -15L-28 -13Q-14 -12 -4 -4ZM12 3L24 -12L37 -19L28 -16Q14 -14 6 -4Z', ROOK[1]) + f('M-24 6L-12 -4Q4 -9 16 -4Q24 -10 30 -5L43 -2L30 2Q22 9 6 8Q-8 8 -24 6Z', ROOK[0]) + f('M30 -5L43 -2L30 2Z', '#8f8b98') + dot(26, -3, 1.500, SNOW[0])
  : l('M-4 0V-9M4 0V-9', '#8f8b98', 2) + f('M-26 -6Q-20 -26 -4 -34Q-2 -46 8 -48Q17 -48 18 -39Q18 -16 4 -8Q-8 -5 -14 -9Z', ROOK[0]) + f('M-26 -6Q-18 -24 -4 -28Q8 -24 4 -8Q-8 -5 -14 -9Z', ROOK[1]) + l('M-16 -14Q-6 -16 0 -23M-12 -10Q-3 -11 3 -17', ROOK[2], 1.300) + f('M15 -46Q26 -44 34 -37Q24 -37 17 -37Z', '#8f8b98') + dot(11, -42, 2, SNOW[0]) + dot(11.500, -42, 1, K))
  + (holds ? at(fly ? 46 : 34, fly ? 3 : -29, 1, holds) : ''), flip ? ' scale(-1 1)' : '');
const banner = (h = 40, s = 1) => at(0, 0, s, l(`M0 0V${-h}`, STONE[3], 2) + f(`M0 ${-h}H30Q25 ${-h + 7} 30 ${-h + 13}T28 ${-h + 26}H0Z`, '#c9cbdc') + rook(12, -h + 23, 0.4) + key(24, -h + 12, 0.5, 0, WAX));
const specks = (w, h, n, seed = 3, c = ROOK[1]) => { const R = rng(seed); return l(Array.from({ length: n }, () => { const x = R() * w, y = R() * h, s = 2 + R() * 4; return `M${(x - s).toFixed(1)} ${(y - s * 0.5).toFixed(1)}Q${(x - s * 0.4).toFixed(1)} ${(y - s * 0.8).toFixed(1)} ${x.toFixed(1)} ${y.toFixed(1)}Q${(x + s * 0.4).toFixed(1)} ${(y - s * 0.8).toFixed(1)} ${(x + s).toFixed(1)} ${(y - s * 0.5).toFixed(1)}`; }).join(''), c, 1.600); };
const flakes = (w, n, seed = 7, o = 0.9) => { const R = rng(seed); return Array.from({ length: n }, () => dot(R() * w, R() * 200, 0.9 + R() * 1.700, SNOW[0], o)).join(''); };
/** Twigs, badly tidied. */
const nest = (x, y, w, seed = 2) => { const R = rng(seed), t = w * 0.3; return f(`M${x - w / 2} ${y - t}Q${x - w * 0.4} ${y + t * 0.5} ${x} ${y + t * 0.5}T${x + w / 2} ${y - t}Q${x} ${y - t * 0.4} ${x - w / 2} ${y - t}Z`, TWIG[2]) + l(Array.from({ length: Math.round(w * 0.7) }, () => { const a = (R() - 0.5) * w * 0.86, b = y - t * 0.7 + R() * t * (1 - Math.abs(a) / w), d = (0.5 + R()) * w * 0.12; return `M${(x + a - d).toFixed(1)} ${(b + (R() - 0.5) * 4).toFixed(1)}L${(x + a + d).toFixed(1)} ${(b + (R() - 0.6) * 5).toFixed(1)}`; }).join(''), TWIG[0], Math.max(0.8, w * 0.018)); };
/** The Rookery: one tower on a rock in the lake, and no way in lower down than the top. k = 0 (the shaft and one nest) … 1. */
function rookery(k = 1, lit = false) {
  const slit = (x, y, a = 3) => f(`M${x - a} ${y}v${-a * 2.400}q${a} ${-a * 1.600} ${a * 2} 0v${a * 2.400}Z`, lit ? GLOW : STONE[3]);
  let o = '<ellipse cx="0" cy="4" rx="86" ry="8" fill="#101422" opacity=".4"/>' + f('M-46 6L-38 -8L-26 -12L-20 -22H22L30 -12L42 -8L50 6Q0 11 -46 6Z', STONE[2]) + f('M-38 -8L-26 -12L-20 -22H22L24 -18Q0 -15 -16 -16L-22 -8Z', SNOW[1]) + l('M-60 8q8 -3 16 0M46 9q9 -3 18 0', LAKE[0], 1.600);
  const arm = (x, y, w, t, d) => f(`M${d * 14} ${y + 24}L${x - d * w * 0.3} ${y}H${x + d * w * 0.3}L${d * 14} ${y + 10}Z`, STONE[2]) + box(x - w / 2, y - t, w, t + 2, d < 0 ? STONE[0] : STONE[1]) + box(x, y - t, w / 2, t + 2, STONE[2], 0.6) + f(`M${x - w * 0.72} ${y - t}L${x} ${y - t - w * 1.500}L${x + w * 0.72} ${y - t}Z`, PLUM[0]) + f(`M${x} ${y - t - w * 1.500}L${x + w * 0.72} ${y - t}H${x + w * 0.1}Z`, PLUM[1]) + f(`M${x - w * 0.72} ${y - t}L${x - w * 0.3} ${y - t - w * 0.870}L${x} ${y - t - w * 0.6}L${x - w * 0.1} ${y - t}Z`, SNOW[0], 0.85) + slit(x, y - t * 0.34, 2.600) + nest(x, y - t - w * 1.420, w * 0.9, 5 + Math.abs(x));
  if (k > 0.65) o += arm(-42, -62, 17, 22, -1) + arm(43, -76, 17, 24, 1);
  if (k > 0.3) o += arm(-30, -96, 15, 20, -1) + arm(31, -42, 14, 18, 1);
  o += f('M-17 -18L-13 -128H13L17 -18Z', STONE[0]) + f('M3 -128H13L17 -18H6Z', STONE[1]) + l('M-15 -48H0M2 -70H14M-14 -88H-3M4 -104H13M-13 -112H-5M4 -34H15', STONE[1], 1.300);
  o += slit(-3, -96, 3.300) + slit(4, -74, 3) + slit(-4, -54, 3) + f('M-21 -124L-13 -110H13L21 -124Z', STONE[2]) + box(-22, -138, 44, 15, STONE[0]) + box(4, -138, 18, 15, STONE[1]) + slit(-12, -127, 3.200) + slit(0, -127, 3.200) + slit(12, -127, 3.200);
  o += nest(0, -138, 58, 4) + (k > 0.3 ? nest(-3, -150, 38, 9) : '') + (k > 0.65 ? nest(2, -160, 22, 12) : '') + rook(-20, -148, 0.4) + rook(19, k > 0.65 ? -158 : -149, 0.42, { flip: 1 }) + rook(k > 0.65 ? 2 : -2, k > 0.65 ? -166 : -157, 0.46);
  if (k > 0.65) o += at(-13, -106, 0.66, at(0, 0, 1, banner(30), ' rotate(-24)'));
  return at(0, 0, 0.74, o);
}
const lake = (w, y, h = 90) => box(0, y, w, h, LAKE[1]) + box(0, y, w, 4, LAKE[0]) + box(0, y + 26, w, h, LAKE[2], 0.55) + l(Array.from({ length: 13 }, (_, i) => `M${(i * 83) % w} ${y + 12 + ((i * 17) % 40)}h${12 + (i % 3) * 7}`).join(''), SNOW[0], 1.300, 0.4);
const bram = (x, y, s) => at(x, y, s, f('M-9 0L-10 -26Q-8 -38 0 -38Q9 -38 10 -26L9 0Z', '#4a5f7a') + dot(0, -44, 6.500, '#d9a98a') + dot(-2.500, -45, 0.900, K) + dot(2.500, -45, 0.900, K) + f('M-7 -48L-8 -57L-3 -53L0 -60L3 -53L8 -57L7 -48Z', '#e2ad4b'));
const boy = (x, y, s, c = ['#6d829c', '#43566f'], sk = '#84543a') => at(x, y, s, l('M-4 0V-14M4 0V-14', K, 4.500) + f('M-9 -10L-7 -32Q0 -37 7 -32L9 -10Z', c[0]) + f('M2 -35Q5 -34 7 -32L9 -10H3Z', c[1]) + dot(0, -42, 6.500, sk) + f('M-7 -42Q-8 -51 0 -51Q8 -51 7 -42Q4 -47 0 -47Q-4 -47 -7 -42Z', '#2c2829') + dot(-2.500, -42, 0.900, K) + dot(2.500, -42, 0.900, K) + `<ellipse cx="0" cy="-38.500" rx="1.800" ry="1.500" fill="${K}"/>` + l('M-7 -30L-10 -20L3 -20M7 -30L11 -21L5 -20', c[1], 3.600) + f('M-3 -27H11V-14H-3Z', SNOW[0]) + l('M-1 -24h9M-1 -21h9M-1 -18h6', '#8d93a8', 1));
const page = (x, y, s, t, r = 0, pin = WAX[0]) => at(x, y, s, f('M-20 -12L19 -13L21 12L-19 13Z', SNOW[0]) + f('M10 13L21 2V12Z', SNOW[1]) + `<text x="0" y="5" font-family="Georgia, serif" font-size="12" font-weight="700" fill="#2d2b3a" text-anchor="middle">${t}</text>` + dot(0, -11, 2, pin), ` rotate(${r})`);
const text = (t, x, y, s, c = '#2d2b3a', extra = '') => `<text x="${x}" y="${y}" font-family="Georgia, serif" font-size="${s}" fill="${c}" font-style="italic"${extra}>${t}</text>`;
const quill = (x, y, s, r = 0) => at(x, y, s, l('M0 0L6 -30', '#8f8b98', 1.800) + f('M4 -20Q-4 -38 10 -56Q18 -40 9 -20Z', ROOK[0]) + l('M6 -20L10 -54', ROOK[2], 1), ` rotate(${r})`);

const ROOKMERE = (panel) => {
  const W = 360, H = 200, h2 = 172, wide = (...p) => panel(W, ...p), half = (...p) => panel(h2, ...p);
  const cold = ['#7b86a6', '#a9b2c8', '#d9dbe4'], room = ['#2b2438', '#453852', '#6b5870'], dusk = ['#3a3f60', '#7a6f92', '#d3a3a0', '#f0cfae'];
  return [
    { id: 'r-open', at: 11001, title: 'Rookmere', opening: true, page: [
      { cap: 'Rookmere. There was a tower in the lake with no stairs and no door. There were ten thousand rooks on it, and they\'d been expecting him.', draw: () => wide(bands(W, H, dusk, 5), pines(W, 128, 26, PINE[0], { min: 16, max: 36, seed: 4 }), lake(W, 126), at(214, 174, 1.140, rookery(1, true)), specks(W, 96, 62, 11), rook(74, 58, 0.66, { fly: 1, holds: letter(0, 0, 0.8, 12) }), f('M-4 204V178Q50 164 116 182L128 204Z', PINE[2]), pines(60, 200, 4, PINE[2], { min: 60, max: 110, seed: 6, x0: -20 }), bram(98, 186, 0.8)) },
      { half: 1, cap: 'One of them took his breakfast. One of them took his map. One of them took a good look at him, and wrote something down.', draw: () => half(bands(h2, H, cold), f('M-4 204V160Q80 150 176 162V204Z', PINE[1]), rook(58, 176, 2.050, { holds: quill(0, 4, 0.66, -14) }), f('M112 178L158 172L162 180L116 187Z', SNOW[0]), l('M118 181l30 -4M119 184l20 -2.500', '#8d93a8', 1.200), rook(128, 56, 1, { fly: 1, flip: 1, holds: f('M-10 -3Q-10 -12 2 -12Q14 -12 14 -3Q14 4 2 4Q-10 4 -10 -3Z', '#c98a48') })) },
      { half: 1, say: '"King Bram. Hums when he\'s losing."', who: 'A boy, reading it out', draw: () => half(bands(h2, H, cold), face(COL, 8, 32, 156), letter(136, 172, 1.700, -6)) },
      { cap: 'It went on like that. The rooks stole his orders before the ink was dry, and the boys read them to everybody from the wall. They did his voice.', draw: () => wide(bands(W, H, cold, 9), specks(W, 70, 26, 21), f('M-4 204V108H46V96H70V108H116V96H140V108H190V96H214V108H262V96H286V108H336V96H364V204Z', STONE[1]), box(-4, 132, W + 8, 4, STONE[2]), l('M20 150h30M70 166h34M130 150h30M190 170h30M240 152h34M300 168h30', STONE[2], 2), boy(88, 108, 1.350), boy(164, 108, 1.350, WAX, '#e6bd9c'), boy(238, 108, 1.350, BRASS, '#c79068'), boy(312, 108, 1.350, PLUM, '#66412e'), rook(26, 60, 0.7, { fly: 1, holds: letter(0, 0, 0.8) }), flakes(W, 16, 5)) }] },
    { id: 'r-hand', at: 11200, title: 'In other people\'s handwriting', page: [
      { cap: 'The birds brought the queen every letter in the west. She read them, and sealed them up again, and sent them on. That was the usual way. Sometimes she sent on a better one.', draw: () => wide(bands(W, H, room, 7), box(0, 150, W, 50, TWIG[1]), box(0, 150, W, 5, TWIG[0]), Array.from({ length: 21 }, (_, i) => letter(24 + (i * 53) % 130, 146 - Math.floor(i / 5) * 9, 0.95, ((i * 37) % 40) - 20)).join(''), at(208, 176, 2.350, f('M-15 0Q-16 -22 -9 -34H9Q16 -22 15 0Z', PLUM[0]) + f('M3 -34H9Q16 -22 15 0H7Q8 -22 3 -34Z', PLUM[1]) + dot(0, -43, 7, SKIN) + f('M-8 -40L-13 -44L-9 -48L-12 -54L-5 -53L-2 -58L2 -53L8 -56L8 -50L13 -48L8 -42Q7 -49 0 -49Q-7 -49 -8 -40Z', '#dedbd2') + dot(-2.500, -43, 0.900, K) + dot(2.500, -43, 0.900, K) + l('M9 -31L15 -18L20 -13', PLUM[1], 5)), f('M232 152L282 148L286 158L236 163Z', SNOW[0]), quill(262, 154, 0.95, 14), Array.from({ length: 7 }, (_, i) => at(300 + (i % 4) * 15, 150 - (i > 3 ? 14 : 0), 0.9, f('M-6 0V-8L-3 -11V-13H3V-11L6 -8V0Z', [WAX[0], '#26303c', PLUM[0], BRASS[0], LAKE[2], '#3b5a48', TWIG[2]][i]))).join(''), at(332, 40, 1, rook(0, 40, 0.9, { flip: 1 }))) },
      { half: 1, say: 'He\'d put, "I have been thinking about your roof." What\'s a girl to do with that?', who: 'Queen Sunniva', draw: () => half(bands(h2, H, room), face(SUNNIVA, 8, 32, 156)) },
      { half: 1, say: 'So I helped.', who: 'Queen Sunniva', draw: () => half(bands(h2, H, room), face({ ...SUNNIVA, eyes: 'wide' }, 8, 32, 156, true), quill(28, 176, 1.500, -8)) },
      { cap: 'Half the marriages in the west were her work. Nobody knew. Each of them thought that the other one had suddenly got very good at letters.', draw: () => wide(bands(W, H, ['#a9b2c8', '#dcdde4', '#f3e4cc'], 11), f('M-4 204V166Q120 152 364 164V204Z', SNOW[1]), [[52, '#c79068', '#e6bd9c'], [136, '#84543a', '#a97350'], [220, '#e6bd9c', '#66412e'], [304, '#a97350', '#d9a882']].map(([x, a, b], i) => at(x, 186, 1.750, at(-10, 0, 1, f('M-9 0L-8 -30Q0 -38 8 -30L9 0Z', [LAKE[2], TWIG[1], '#3b5a48', PLUM[1]][i]) + dot(0, -41, 6, a) + f('M-6.500 -42Q-6 -50 0 -50Q6 -50 6.500 -42Q0 -46 -6.500 -42Z', ['#2c2829', '#5d3f2a', '#a3522c', '#1d1512'][i]) + dot(0, -41, 0.900, K) + dot(4, -41, 0.900, K)) + at(10, 0, 1, f('M-13 0Q-11 -20 -6 -26L-7 -34Q0 -38 7 -34L6 -26Q11 -20 13 0Z', SNOW[0]) + dot(0, -41, 6, b) + f('M-7 -36Q-8 -50 0 -50Q8 -50 7 -36L5 -42Q3 -46 0 -46Q-3 -46 -5 -42Z', ['#cda863', '#2c2829', '#1d1512', '#5d3f2a'][i]) + dot(-4, -41, 0.900, K) + dot(0, -41, 0.900, K)) + letter(0, -16, 0.5, i * 9 - 14))).join(''), specks(W, 60, 14, 31)) }] },
    { id: 'r-chair', at: 11400, title: 'No stairs', page: [
      { cap: 'There was only one way up. It was a kitchen chair and two hundred rooks.', draw: () => wide(bands(W, H, dusk, 13), lake(W, 172, 40), pines(W, 174, 24, PINE[1], { min: 14, max: 30, seed: 8 }), f('M286 204L296 -4H346L356 204Z', STONE[0]), f('M328 -4H346L356 204H334Z', STONE[1]), [[312, 60], [322, 118]].map(([x, y]) => f(`M${x - 6} ${y}v-16q6 -9 12 0v16Z`, GLOW)).join(''), l(Array.from({ length: 11 }, (_, i) => `M${150 + (i % 2) * 40} ${116}L${60 + i * 21} ${36 + Math.abs(i - 5) * 6}`).join(''), SNOW[1], 0.800, 0.7), Array.from({ length: 11 }, (_, i) => rook(60 + i * 21, 36 + Math.abs(i - 5) * 6 + (i % 2) * 7, 0.55, { fly: 1 })).join(''), Array.from({ length: 8 }, (_, i) => rook(76 + i * 26, 20 + Math.abs(i - 4) * 5, 0.38, { fly: 1 })).join(''), at(170, 150, 1.300, l('M-15 -28V14M15 -2V14M-15 -2H15M-15 -26H-13M-15 -16H-13', TWIG[0], 4) + f('M-9 -3L-10 -28Q-8 -38 0 -38Q9 -38 10 -28L11 -8L16 -6V4H9V0Z', '#4a5f7a') + dot(0, -45, 7, '#d9a98a') + dot(-2.500, -46, 1.600, SNOW[0]) + dot(3, -46, 1.600, SNOW[0]) + dot(-2.500, -45.500, 0.800, K) + dot(3, -45.500, 0.800, K) + `<ellipse cx="0" cy="-41" rx="1.800" ry="2.200" fill="${K}"/>` + f('M-7.500 -49L-9 -59L-3 -54L0 -62L3 -54L9 -59L7.500 -49Z', '#e2ad4b'))) },
      { half: 1, say: 'Do they ever let go?', who: 'Bram', draw: () => half(bands(h2, H, dusk), specks(h2, 60, 12, 41), bust(11, 'oops', 8, 30, 156)) },
      { half: 1, say: 'Not if they like you. I\'d stop humming.', who: 'Col, one of the boys', draw: () => half(bands(h2, H, dusk), specks(h2, 60, 12, 43), face(COL, 8, 32, 156, true)) },
      { cap: 'At the top there was one round room, and everything that had ever gone missing. They\'d brought her eleven thousand keys. She\'d never had a door to try them on.', draw: () => wide(bands(W, H, room, 15), dot(180, 60, 110, GLOW, 0.12), Array.from({ length: 58 }, (_, i) => { const R = rng(i * 53 + 11); R(); return key(8 + R() * 344, 10 + R() * 82, 0.7 + R() * 0.6, (R() - 0.5) * 50, R() < 0.3 ? ['#a3a0ad'] : BRASS); }).join(''), l('M0 6Q90 22 180 8T360 10M0 46Q90 62 180 48T360 50', TWIG[2], 1.800), nest(70, 184, 130, 3), nest(286, 188, 150, 7), [[36, 150], [58, 146], [92, 152]].map(([x, y], i) => [dot(x, y, 7, '#c9d6dc') + dot(x, y, 4.500, SNOW[0]), at(x, y, 0.9, f('M-9 4Q-9 -8 0 -8Q9 -8 9 4Z', '#b0bcc4') + l('M9 0q6 0 5 5', '#b0bcc4', 2)), letter(x, y, 0.9, 20)][i]).join(''), letter(282, 148, 1, -16), at(314, 156, 1, f('M-10 4L-8 -8L-3 -3L0 -11L3 -3L8 -8L10 4Z', '#e2ad4b')), f('M244 160Q240 146 252 142Q264 146 260 160Z', '#7a573a'), bram(178, 188, 1.500)) }] },
    { id: 'r-shelf', at: 11600, title: 'The empty one', page: [
      { cap: 'She kept a shelf with a space for everybody in the west. There was one with nothing in it.', draw: () => wide(bands(W, H, room, 17), box(14, 10, 332, 178, TWIG[2]), Array.from({ length: 28 }, (_, i) => { const x = 20 + (i % 7) * 46.500, y = 16 + Math.floor(i / 7) * 43, n = i === 17 ? 0 : 2 + (i * 5) % 4; return box(x, y, 42, 38, i === 17 ? '#17131d' : TWIG[1]) + Array.from({ length: n }, (_, j) => box(x + 4 + j * 1.500, y + 30 - j * 5, 32, 4, j % 2 ? SNOW[1] : SNOW[0])).join('') + (n ? dot(x + 21, y + 32 - (n - 1) * 5, 2, WAX[0]) : ''); }).join('')) },
      { half: 1, say: 'Whose is that?', who: 'Bram', draw: () => half(bands(h2, H, room), bust(11, 'think', 8, 30, 156)) },
      { half: 1, say: 'Mine, dear. Nobody writes to the post.', who: 'Queen Sunniva', draw: () => half(bands(h2, H, room), face({ ...SUNNIVA, brow: undefined, eyes: 'tired' }, 8, 32, 156)) },
      { cap: 'It snowed that night for the first time. He asked the boys for some paper. He sat up until two, and he crossed out nearly all of it.', draw: () => wide(box(0, 0, W, H, '#1c1a2a'), box(196, 18, 130, 104, NIGHT[1]), `<svg x="196" y="18" width="130" height="104">${pines(130, 104, 9, NIGHT[0], { min: 18, max: 44, seed: 3 })}${flakes(130, 40, 13)}</svg>`, l('M261 18V122M196 70H326', TWIG[1], 4), box(188, 122, 146, 8, SNOW[0]), dot(76, 120, 78, GLOW, 0.17), box(0, 168, W, 32, TWIG[2]), box(20, 148, 176, 7, TWIG[0]), box(30, 155, 7, 46, TWIG[1]), box(180, 155, 7, 46, TWIG[1]), at(44, 148, 1.300, candle(1)), at(122, 172, 1.900, f('M-11 0L-11 -22Q-9 -34 0 -34Q9 -34 11 -22L11 0Z', '#4a5f7a') + l('M-9 -26L-18 -14L-8 -12', '#38495f', 5) + dot(0, -41, 7, '#d9a98a') + f('M-7 -41Q-7 -29 0 -28Q7 -29 7 -41Q0 -36 -7 -41Z', '#5d3f2a') + l('M-4.500 -43h3M2 -43h3', K, 1.200) + f('M-7.500 -45L-9 -55L-3 -50L0 -58L3 -50L9 -55L7.500 -45Z', '#e2ad4b')), f('M70 146L104 144L106 150L72 151Z', SNOW[0]), [[60, 190], [96, 182], [168, 192], [206, 186], [232, 194], [30, 184]].map(([x, y], i) => at(x, y, 0.9, f('M-8 0L-10 -7L-3 -11L4 -9L9 -4L5 2Z', i % 2 ? SNOW[1] : SNOW[0]) + l('M-6 -4l6 -3l5 4', '#8d93a8', 1))).join('')) }] },
    { id: 'r-wall', at: 11800, title: 'Behind the curtain', page: [
      { half: 1, say: 'They will bring me these. They\'ve done it for forty years. It\'s always the same sort of scrap, and it\'s never got a name on.', who: 'Queen Sunniva', draw: () => half(bands(h2, H, room), f('M112 -4H176V204H122Q134 100 112 -4Z', WAX[0]), l('M130 -4Q146 100 138 204M152 -4Q160 100 156 204', WAX[1], 5), face(SUNNIVA, -12, 34, 150)) },
      { half: 1, cap: 'She pulled back the curtain.', draw: () => half(box(0, 0, h2, H, TWIG[2]), [[30, 30, 'Nf3?', -6], [82, 24, 'g6', 4], [136, 34, 'e5', -3], [36, 74, '...d6', 5], [92, 70, 'O-O', -5], [142, 80, 'gxf6', 6], [28, 122, 'Bxf6', 3], [84, 118, 'Kb1?', -4], [138, 126, 'a5', 5], [40, 168, 'Rd3', -6], [96, 166, '...b2', 3], [144, 172, 'e4', -2]].map(([x, y, t, r]) => page(x, y, 1.080, t, r)).join(''), l('M30 20L82 14L136 24M92 60L142 70M28 112L84 108', WAX[0], 1, 0.8), f('M-4 -4H26Q10 90 20 204H-4Z', WAX[0]), l('M6 -4Q0 100 8 204', WAX[1], 5)) },
      { cap: 'Bram got his own scraps out, ten of them, one from every crown he\'d beaten. He held them up against hers. They were the same hand. They were the same paper. They went in order.', draw: () => wide(box(0, 0, W, H, TWIG[1]), dot(180, 80, 150, GLOW, 0.12), [['1. d4', 'd6'], ['2. e4', 'g6'], ['3. f4', 'Nd7'], ['4. Nc3', 'a6'], ['5. Be3', 'e6']].map(([a, b], i) => page(44 + i * 68, 46, 1.380, a, (i % 2) * 4 - 2, BRASS[0]) + page(44 + i * 68, 92, 1.380, b, 2 - (i % 2) * 5, BRASS[0])).join(''), l('M44 30V92M112 30V92M180 30V92M248 30V92M316 30V92M44 76L112 30M112 76L180 30M180 76L248 30M248 76L316 30', WAX[0], 1.300, 0.75), f('M96 204Q92 160 112 142Q116 134 122 138L118 156L130 140Q136 140 134 148L128 160Q138 154 140 160L128 178V204Z', '#d9a98a'), f('M272 204V176L258 160Q258 152 268 158L262 146Q264 138 270 142L280 158L278 138Q284 132 288 142Q308 164 302 204Z', '#d9a98a')) },
      { half: 1, say: 'It\'s one game. All of it. It was always one game.', who: 'Bram', draw: () => half(bands(h2, H, room), bust(11, 'think', 8, 30, 156)) },
      { half: 1, say: 'I know who stole the Duke\'s spoons, dear. I know what the Duchess does on Thursdays. I don\'t know who was playing.', who: 'Queen Sunniva', draw: () => half(bands(h2, H, room), face({ ...SUNNIVA, brow: undefined, eyes: 'wide' }, 8, 32, 156, true)) }] },
    { id: 'r-snow', at: 12000, title: 'Post', page: [
      { cap: 'In the morning a rook came in with a letter. The queen put on her glasses and reached for the kettle, to steam it open. Then she saw the name on it.', draw: () => wide(bands(W, H, ['#8d98b8', '#c9cede', '#f0e4d6'], 19), f('M250 160V44Q286 4 322 44V160Z', '#e6ebf4'), flakes(W, 0), `<svg x="250" y="14" width="72" height="146">${flakes(72, 34, 17)}</svg>`, l('M286 22V160M250 92H322', STONE[2], 3), box(0, 176, W, 24, TWIG[1]), rook(214, 128, 1.500, { fly: 1, flip: 1, holds: letter(0, 6, 1.300, 8) }), at(84, 184, 2.450, f('M-15 0Q-16 -22 -9 -34H9Q16 -22 15 0Z', PLUM[0]) + f('M3 -34H9Q16 -22 15 0H7Q8 -22 3 -34Z', PLUM[1]) + dot(0, -43, 7, SKIN) + f('M-8 -40L-13 -44L-9 -48L-12 -54L-5 -53L-2 -58L2 -53L8 -56L8 -50L13 -48L8 -42Q7 -49 0 -49Q-7 -49 -8 -40Z', '#dedbd2') + `<circle cx="-2.500" cy="-43" r="2.700" fill="none" stroke="${K}" stroke-width=".9"/><circle cx="3.500" cy="-43" r="2.700" fill="none" stroke="${K}" stroke-width=".9"/>` + dot(-2.500, -43, 0.900, K) + dot(3.500, -43, 0.900, K) + l('M9 -31L20 -30', PLUM[1], 5) + dot(22, -30, 3, SKIN))) },
      { half: 1, cap: '"Dear Queen. I have been thinking about your roof."', draw: () => half(bands(h2, H, ['#c9cede', '#dfe0e6', '#f0e4d6']), at(86, 100, 1, f('M-70 -82L66 -86L72 78L-66 84Z', SNOW[0]) + f('M44 80L72 52V78Z', SNOW[1]) + text('Dear Queen.', -54, -48, 16) + text('I have been', -54, -20, 16) + text('thinking about', -54, 2, 16) + text('your roof.', -54, 24, 16) + l('M-54 44q20 -5 40 0t40 0M-54 60q14 -4 28 0', '#8d93a8', 1.800) + l('M-56 -34h70M-50 -38h50', '#8d93a8', 2.600, 0.5), ' rotate(-3)')) },
      { half: 1, say: 'It\'s terrible. It\'s the worst one I\'ve ever seen.', who: 'Queen Sunniva', draw: () => half(bands(h2, H, ['#8d98b8', '#c9cede', '#f0e4d6']), face({ ...SUNNIVA, brow: undefined, wet: 1 }, 8, 32, 156)) },
      { cap: 'She put it in the empty space, and took it out again, and read it, and put it back. She did that all day. The rooks had never had to wait before.', draw: () => wide(bands(W, H, room, 23), box(190, 12, 156, 176, TWIG[2]), Array.from({ length: 9 }, (_, i) => { const x = 196 + (i % 3) * 50, y = 18 + Math.floor(i / 3) * 57, n = i === 4 ? 0 : 3 + (i % 3); return box(x, y, 45, 51, i === 4 ? GLOW : TWIG[1], i === 4 ? 0.5 : 1) + Array.from({ length: n }, (_, j) => box(x + 4 + j * 1.500, y + 42 - j * 6, 34, 4.500, j % 2 ? SNOW[1] : SNOW[0])).join(''); }).join(''), letter(268, 108, 1.250, -4), at(132, 190, 2.500, f('M-15 0Q-16 -22 -9 -34H9Q16 -22 15 0Z', PLUM[0]) + f('M-3 -34H-9Q-16 -22 -15 0H-7Q-8 -22 -3 -34Z', PLUM[1]) + dot(0, -43, 7, SKIN) + f('M-8 -36L-13 -44L-9 -48L-12 -54L-5 -53L-2 -58L2 -53L8 -56L8 -50L13 -48L8 -42Q4 -47 2 -38L-2 -35Z', '#dedbd2') + dot(4, -43, 0.900, K) + l('M8 -31L24 -36L42 -34', PLUM[0], 5) + dot(44, -34, 3, SKIN)), [18, 46, 74].map((x, i) => rook(x + 4, 196 - i * 3, 0.95, { holds: letter(0, 4, 0.8, i * 10 - 8) })).join('')) },
      { move: 1, say: 'This was sewn into my pillow when I was born. It\'s the only letter I never opened. You do it, dear. I\'ve got something to read.', who: 'Queen Sunniva', draw: () => wide(bands(W, H, ['#8d98b8', '#c9cede', '#f0e4d6'], 25), face({ ...SUNNIVA, brow: undefined }, 8, 28, 146), at(256, 98, 1, f('M-64 -30L0 -78L64 -30V48H-64Z', '#b7bccd') + f('M-54 -66H54V30H-54Z', SNOW[0]) + `<text x="0" y="-24" font-family="Georgia, serif" font-size="34" font-weight="700" fill="#2d2b3a" text-anchor="middle">6. Bd3</text>` + f('M-64 -30L-4 18H4L64 -30V48H-64Z', '#dfe2ec') + f('M-64 48L-8 14Q0 10 8 14L64 48Z', SNOW[1]) + f('M-11 22Q-13 11 0 9Q13 11 12 22Q9 33 0 33Q-10 32 -11 22Z', WAX[0]) + l('M-9 14L-2 20L-6 26L3 32', WAX[1], 2.200), ' rotate(-3)'), specks(W, 26, 12, 51)) }] },
  ];
};

/** Lakes and black pines, and the first snow. */
const day = (id, night, light, sky, far, ground) => ({ id: `rookery-${id}`, kind: 'rookery', air: 'rookery', night, light, sky, far, ground, bed: night ? '#15172a' : '#4d4c60', rim: night ? '#0c0d18' : '#2c2b3c' });
const WORLDS = [
  day('first', false, [84, 84, 13, '#fdf6ea'], ['#8593b4', '#b4bdd0', '#e6e2e0'], ['#7585a0', '#566681'], ['#c3cadb', '#99a4bd', '#6f7c99', '#4f5b77']),
  day('lilac', false, [300, 92, 14, '#ffeadb'], ['#6e739c', '#a99cba', '#e6c6c4'], ['#6d6f95', '#52547a'], ['#aeabc8', '#8584a7', '#615f84', '#454463']),
  day('slush', false, [96, 80, 11, '#f0f1ee'], ['#6f7f8e', '#9fabb3', '#d0d3d2'], ['#617482', '#475a69'], ['#8b9aa0', '#6a7a83', '#4e5d68', '#384550']),
  day('roost', false, [286, 134, 23, '#ffb99a'], ['#383a63', '#865f88', '#e69a88'], ['#5a4d76', '#42395f'], ['#7c6c94', '#5d5177', '#443c5c', '#302b45']),
  day('night', true, [292, 70, 14, '#eef0fa'], ['#0c0f20', '#1d2340', '#434a6e'], ['#1c223c', '#1a1e35'], ['#3a4263', '#292f4b', '#1d2239', '#15182a']),
];
const shadow = (w) => `<ellipse cx="${w * 0.35}" cy="0" rx="${w}" ry="${w * 0.17}" fill="#000" opacity=".22"/>`;
const snowPine = `${shadow(15)}<path d="M-3 0V-11H3V0Z" fill="#372b2b"/><path d="M-19 -9L-10 -26H-14L-6 -43H-9L0 -66L9 -43H6L14 -26H10L19 -9Q0 -4 -19 -9Z" fill="#2f3e50"/><path d="M0 -66L9 -43H6L14 -26H10L19 -9Q12 -7 5 -6.500Z" fill="#1f2a39"/><path d="M0 -66L-8 -46L-3 -48L1 -45L7 -48ZM-7 -41L-13 -28L-6 -30L-1 -27L5 -31L-2 -40ZM-11 -23L-18 -10L-9 -13L-3 -10L3 -14L-4 -23Z" fill="#f3f4f8"/>`;
const rookPost = `${shadow(8)}<path d="M-2.500 0V-34H2.500V0Z" fill="#54413a"/><path d="M-13 -31H13" stroke="#54413a" stroke-width="3"/><path d="M-20 -35Q-15 -49 -4 -54Q-2 -63 5 -64Q12 -64 13 -57Q13 -41 3 -36Q-6 -33 -11 -36Z" fill="#2f3044"/><path d="M-20 -35Q-13 -48 -3 -50Q6 -47 3 -36Q-6 -33 -11 -36Z" fill="#191a26"/><path d="M11 -62.500Q19 -61 25 -56Q18 -55.500 12.500 -56Z" fill="#8f8b98"/><circle cx="8" cy="-59" r="1.500" fill="#f3f4f8"/><path d="M21 -56H32V-47H21Z" fill="#f3f4f8"/><path d="M21 -56L26.500 -51L32 -56" fill="none" stroke="#8d93a8"/><circle cx="26.500" cy="-51" r="1.700" fill="#b8324a"/>`;
const pigeonholes = `<!--rock-->${shadow(14)}<path d="M-9 0V-14H-6V0ZM6 0V-14H9V0Z" fill="#372b2b"/><path d="M-15 -14H15V-42H-15Z" fill="#7a614e"/><path d="M6 -14H15V-42H6Z" fill="#54413a"/><g fill="#191520"><rect x="-12" y="-39" width="7" height="6"/><rect x="-3.500" y="-39" width="7" height="6"/><rect x="5" y="-39" width="7" height="6"/><rect x="-12" y="-31" width="7" height="6"/><rect x="-3.500" y="-31" width="7" height="6"/><rect x="5" y="-31" width="7" height="6"/><rect x="-12" y="-23" width="7" height="6"/><rect x="-3.500" y="-23" width="7" height="6"/><rect x="5" y="-23" width="7" height="6"/></g><path d="M-11 -33.500h5M-2.500 -25.500h5M6 -33.500h5M-11 -17.500h5M6 -17.500h5M-2.500 -34h5" stroke="#f3f4f8" stroke-width="2"/><path d="M-19 -42L0 -54L19 -42Z" fill="#5a3f66"/><path d="M-19 -42L0 -54L8 -49Q0 -44 -6 -46Q-12 -40 -19 -42Z" fill="#f3f4f8"/>`;
const keyTree = `<!--rock-->${shadow(12)}<path d="M-4 0Q-2 -18 -4 -30L-17 -44M-3 -26L10 -42M-4 -30L-3 -52M-11 -38L-10 -48M5 -36L16 -38" fill="none" stroke="#54413a" stroke-width="4" stroke-linecap="round"/><g fill="none" stroke="#d9b45a" stroke-width="1.800"><circle cx="-16" cy="-35" r="2.600"/><path d="M-16 -32.400V-24H-13"/><circle cx="11" cy="-32" r="2.600"/><path d="M11 -29.400V-21H14"/><circle cx="1" cy="-38" r="2.300"/><path d="M1 -35.700V-28H3.500"/></g><path d="M-9 0Q-3 -5 5 0Z" fill="#f3f4f8"/>`;
const ice = `<ellipse rx="22" ry="7" fill="#6d829c"/><ellipse cx="-1" cy="-1" rx="20" ry="5.600" fill="#a9b9cc"/><path d="M-14 -2L-3 0L2 -4M-3 0L3 3L12 1" fill="none" stroke="#f3f4f8" stroke-width="1.300"/><path d="M-22 0Q-20 -6 -10 -7Q-18 -3 -16 3Z" fill="#f3f4f8"/><path d="M16 3L18 -17M20 2L23 -13" stroke="#7a614e" stroke-width="1.700" stroke-linecap="round"/><path d="M17.500 -17v7M22.500 -14v6" stroke="#54413a" stroke-width="3.600" stroke-linecap="round"/>`;
const chairUp = `<!--rock-->${shadow(12)}<path d="M-10 0V-34H-6V0ZM7 0V-15H11V0Z" fill="#7a614e"/><path d="M-10 -18H12V-13H-10Z" fill="#54413a"/><path d="M-10 -30H-1V-26H-10Z" fill="#7a614e"/><path d="M-8 -34Q-14 -48 -20 -56M-8 -34Q-6 -50 -2 -60M10 -18Q14 -40 16 -54" stroke="#cdd3e0" stroke-width="1"/><path d="M-10 -18Q0 -22 12 -18Z" fill="#f3f4f8"/>`;
const PROPS = [[snowPine, 15, 68, 14], [rookPost, 12, 66, 6], [pigeonholes, 15, 54, 3], [keyTree, 13, 54, 3], [ice, 22, 18, 5], [chairUp, 12, 58, 1]];
const HORIZON = 'M-10 230V146L4 128L16 144L28 118L42 142L54 124L68 148L84 160H326L338 140L350 120L362 142L376 114L390 140L410 122V240H-10Z'; // black pines on both sides, a lake between
const beyond = (a, b) => `<path d="M78 158H332V200H78Z" fill="${a}"/><path d="M84 158H328V161H84Z" fill="#f3f4f8" opacity=".55"/><path d="M112 172h34M180 168h26M236 175h40M286 167h22M146 182h30" stroke="#f3f4f8" stroke-width="1.500" opacity=".4" stroke-linecap="round"/><path d="${Array.from({ length: 34 }, (_, i) => { const t = i * 0.74, r = 46 + (i % 7) * 13, x = Math.round(200 + Math.cos(t) * r * 1.35), y = Math.round(82 + Math.sin(t) * r * 0.46), s = 2.4 + (i % 4); return `M${x - s} ${y - s * 0.5}Q${x - s * 0.4} ${y - s * 0.8} ${x} ${y}Q${x + s * 0.4} ${y - s * 0.8} ${x + s} ${y - s * 0.5}`; }).join('')}" fill="none" stroke="#191a26" stroke-width="1.600" opacity=".7" stroke-linecap="round"/><path d="M-10 200V176L2 152L12 174L24 146L36 172L48 154L60 178L74 186ZM338 184L350 166L362 180L374 150L388 178L410 158V200H338Z" fill="${b}" opacity=".9"/>`;
const P = (s) => s.trim().split('\n').map((x) => x.split(' | '));
const PLACES = P(`
First Snow | It's only practising.
The Watching Pine | All of it.
Sandwich Point | You had one. You had one a second ago.
Lake Hush | It's listening as well.
The Return Address | They all put it on. It saves the birds asking.
Feather Fall | Write with it, or put it in your hat. Don't give it back.
Col's Rock | He does you very well. He's got the walk.
The Second Post | It's when the first one changes its mind.
Whisper Ice | It creaks in other people's voices.
The Button Hoard | They've sorted them by how annoyed you were.
The Love Letters | They're hers. I mean that she wrote them. She wrote both ends.
Dear Sir or Madam | It turned out to be a goose.
The Wax Pond | It's red, and it never sets if you're sorry.
Rook School | Lesson one is spoons.
Ten Thousand Eyes | Give or take one. He was in a fight.
The Steam Kettle | It's never made tea.
The Reading Stone | The boys stand on it. Yesterday it was your laundry list.
Black Pine Bend | It gets dark here about an hour before it needs to.
The Stolen Signpost | It says Rookmere, and they've got it in a nest.
Kind Regards | She thinks that's the saddest place in the west.
Lost and Found | Found, mostly.
The Envelope Maker | He's never read a word. He says the outsides are enough.
P.S. | That's where they put what they meant.
The Blot | She spilt it on purpose. They got married in June.
Halfway Nest | There's an egg, two rings, and somebody's glasses.
Crow Corner | He isn't one of them. He's hoping they won't notice.
The Unsent Drawer | It's the heaviest thing in Rookmere.
The Chair Lift | Tuck your feet in.
Two Hundred Strings | One's gone. It's fine. It's probably fine.
A Long Way Down | The boys spit. They've got it down to a science.
The Ink Well | It's forty fathoms, and she's nearly through it.
Thursday's Secret | It's about the Duchess. It's not what you think. It's knitting.
Gossip Reeds | They've got it slightly wrong.
Snowed-Over Lane | The hedgehogs have a post box here. It's very small.
The Forger's Pen | Eleven handwritings, and a different nib for each.
The Duke's Spoons | They're all here. He's written to complain. That's here, too.
The Key Wood | It jingles when the wind gets up.
No Door | Knock wherever you like.
The Boys' Attic | Forty hammocks, and one book about a pirate, in forty pieces.
The Slow Rook | He walks. It gets there.
Dictation Hill | They wait on the fence until she's finished the sentence.
The Third Wedding | Neither of them could write. She was very pleased with that one.
The Empty Space | Somebody dusts it.
Red Curtain | You're not supposed to. Nobody ever supposes.
A Pin and a Thread | It goes from here to somewhere you've already been.
Same Hand, Same Paper | Look at the g.
Two in the Morning | There's one light on, and a lot of crossing out.
The Kettle's Day Off | It's sulking.
Wait in Line | There are four hundred rooks here, and she's reading it again.
The Rookery | They've built her a letter box. It's got one thing in it, so far.`);
const LAND = { name: 'Rookmere', queen: 'Queen Sunniva Alder, the Birdwife', worlds: WORLDS, places: PLACES, seat: rookery, seatW: 80, home: 'The Rookery', kind: 'rookery', props: PROPS, horizon: HORIZON, beyond };

return { LAND, STORY: ROOKMERE };
})();

export const LAND13 = (() => {
// The thirteenth land: Merrow Green, river meadows and a palace made of canvas. King Jocelyn, elected for a year, eleven years ago.

const CANVAS = ['#f0e2c0', '#d3bd90', '#a48b62'], STRIPE = ['#a8433a', '#742c2c'], GOLD = ['#dcae48', '#a0762c'], TEAL = ['#3f6b69', '#294846'], MEAD = ['#8fa050', '#6a8043', '#4a6038', '#33452f'], RIVER = ['#a8c8c4', '#6b9a9c', '#47747c'], WOOD = ['#8b6845', '#5f452f', '#3e2d22'], NIGHT = ['#1f2536', '#34405a', '#5b6a7c'], GLOW = '#ffd58a';
const PASK = { skin: 2, hair: 'curly', tint: 'fair', beard: 'moustache', brow: 'sly', chest: ['motley', ['#a8433a', '#742c2c'], ['#dcae48', '#a0762c']] };
const DOT = { skin: 1, hair: 'bun', tint: 'red', soft: 1, brow: 'sly', chest: ['apron', CANVAS, TEAL] };
const HATLESS = { skin: 0, hair: 'fringe', tint: 'brown', beard: 'short', eyes: 'wide', chest: ['jerkin', ['#6a8043', '#4a6038'], GOLD] };
const GRAN = { skin: 3, hair: 'bun', tint: 'white', soft: 1, old: 1, chest: ['tunic', TEAL, GOLD] };

const pennant = (x, y, s = 1, c = STRIPE[0], d = 1) => at(x, y, s, l('M0 0V-16', WOOD[1], 1.500) + f(`M0 -16Q${7 * d} -18 ${16 * d} -11Q${8 * d} -11 0 -7Z`, c));
const banner = (h = 40, s = 1) => at(0, 0, s, l(`M0 0V${-h}`, WOOD[1], 2) + f(`M0 ${-h}H29V${-h + 25}H0Z`, GOLD[0]) + at(14.500, -h + 21, 0.44, tent(0, 0, 40, 34, 5)));
/** One striped tent: a cone on a drum. n = stripes. */
function tent(x, y, w, t, n = 7, { lit, c = STRIPE, open = 1 } = {}) {
  const e = y - t * 0.42, top = y - t; let o = '';
  const X = (i, k) => x - (w / 2) * k + (w * k * i) / n;
  for (let i = 0; i < n; i++) o += f(`M${X(i, 1)} ${y}L${X(i, 1)} ${e}H${X(i + 1, 1)}V${y}Z`, i % 2 ? c[i > n * 0.6 ? 1 : 0] : CANVAS[i > n * 0.6 ? 1 : 0]) + f(`M${X(i, 1.120)} ${e}Q${x + (X(i, 1) - x) * 0.4} ${e - t * 0.24} ${x} ${top}Q${x + (X(i + 1, 1) - x) * 0.4} ${e - t * 0.24} ${X(i + 1, 1.120)} ${e}Z`, i % 2 ? c[i > n * 0.6 ? 1 : 0] : CANVAS[i > n * 0.6 ? 1 : 0]) + f(`M${X(i, 1.120)} ${e - 0.500}h${(w * 1.120) / n}q${-(w * 0.560) / n} ${t * 0.15} ${-(w * 1.120) / n} 0Z`, i % 2 ? CANVAS[0] : c[0]);
  if (open) o += f(`M${x - w * 0.1} ${y}Q${x - w * 0.07} ${y - t * 0.26} ${x} ${y - t * 0.33}Q${x + w * 0.07} ${y - t * 0.26} ${x + w * 0.1} ${y}Z`, lit ? GLOW : WOOD[2]);
  return o;
}
/** The Fairground: a palace that's packed up every Sunday. k = 0 (one tent and a wagon) … 1. */
function fair(k = 1, lit = false) {
  let o = '<ellipse cx="0" cy="4" rx="112" ry="8" fill="#1a2415" opacity=".4"/>';
  if (k > 0.65) o += at(-74, -12, 1, l(`M0 -44L-14 0M0 -44L14 0`, WOOD[1], 3) + `<circle cx="0" cy="-44" r="30" fill="none" stroke="${WOOD[0]}" stroke-width="3.400"/><circle cx="0" cy="-44" r="24" fill="none" stroke="${GOLD[0]}" stroke-width="1.200"/>` + l(Array.from({ length: 8 }, (_, i) => { const a = (i / 8) * Math.PI * 2 + 0.2; return `M0 -44L${(Math.cos(a) * 30).toFixed(1)} ${(-44 + Math.sin(a) * 30).toFixed(1)}`; }).join(''), WOOD[0], 1.500) + Array.from({ length: 8 }, (_, i) => { const a = (i / 8) * Math.PI * 2 + 0.2, x = Math.cos(a) * 30, y = -44 + Math.sin(a) * 30; return f(`M${(x - 5).toFixed(1)} ${(y + 1).toFixed(1)}h10l-2 7h-6Z`, i % 2 ? STRIPE[0] : TEAL[0]) + (lit ? dot(x, y, 1.800, GLOW) : ''); }).join('')) + tent(80, -8, 48, 62, 7, { lit, c: TEAL }) + pennant(80, -69, 1, TEAL[0]);
  if (k > 0.3) o += tent(-47, -4, 48, 74, 7, { lit, c: GOLD }) + pennant(-47, -77, 1, GOLD[0]) + tent(48, -2, 46, 70, 7, { lit }) + pennant(48, -71, 1, STRIPE[0]);
  o += tent(0, 2, 74, 116, 9, { lit }) + pennant(0, -113, 1.500, GOLD[0]) + `<path d="M-40 -46Q0 -36 40 -46" fill="none" stroke="${GOLD[0]}" stroke-width="1.600"/>`;
  if (k > 0.3) o += l('M0 -98Q-30 -74 -47 -66M0 -98Q30 -72 48 -64', WOOD[1], 0.900) + [[-13, -88], [-26, -78], [-38, -70], [13, -87], [26, -77], [38, -69]].map(([x, y], i) => lit ? dot(x, y + 1, 2, GLOW) : f(`M${x - 2.500} ${y - 1}h5l-2.500 5Z`, [GOLD[0], TEAL[0], STRIPE[0]][i % 3])).join('');
  o += at(k > 0.3 ? 92 : 58, 4, 0.9, cart());
  return o + (k > 0.65 ? at(-100, 2, 0.6, banner(38)) : '');
}
const cart = (c = STRIPE) => box(-20, -26, 40, 18, c[0]) + box(6, -26, 14, 18, c[1]) + f('M-24 -26Q0 -40 24 -26Z', CANVAS[0]) + f('M4 -33Q16 -32 24 -26H8Z', CANVAS[1]) + box(-14, -22, 9, 9, WOOD[2]) + box(-20, -11, 40, 3, GOLD[0]) + [-12, 12].map((x) => `<circle cx="${x}" cy="-6" r="6.500" fill="none" stroke="${WOOD[1]}" stroke-width="2.200"/>` + l(`M${x - 6} -6h12M${x} -12v12`, WOOD[1], 1.200)).join('');
const meadow = (w, h, seed = 4) => bands(w, h, ['#8fb4b8', '#c3d2b8', '#eedfa8'], seed);
const seeds = (w, n, seed = 7, c = '#fffdf0') => { const R = rng(seed); return Array.from({ length: n }, () => at(R() * w, R() * 150, 0.7 + R() * 0.6, l('M0 0V6M0 0L-4 -4M0 0L0 -5M0 0L4 -4M0 0L-5 -1M0 0L5 -1', c, 0.900))).join(''); };
const kite = (x, y, s, c = STRIPE) => at(x, y, s, f('M0 -14L10 0L0 18L-10 0Z', c[0]) + f('M0 -14L10 0L0 18Z', c[1]) + l('M0 18Q-6 26 0 34T0 50', WOOD[1], 1) + f('M-4 27l5 2l-1 -5ZM4 38l-5 1l3 4Z', GOLD[0]));
const bram = (x, y, s) => at(x, y, s, f('M-9 0L-10 -26Q-8 -38 0 -38Q9 -38 10 -26L9 0Z', '#4a5f7a') + dot(0, -44, 6.500, '#d9a98a') + dot(-2.500, -45, 0.900, K) + dot(2.500, -45, 0.900, K) + f('M-7 -48L-8 -57L-3 -53L0 -60L3 -53L8 -57L7 -48Z', '#e2ad4b'));
const who = (x, y, s, sk, c, hair = '#3b2a22', { arm = 0, dress } = {}) => at(x, y, s, (dress ? f('M-13 0Q-10 -20 -6 -28L-7 -37Q0 -42 7 -37L6 -28Q10 -20 13 0Z', c) : l('M-4 0V-16M4 0V-16', '#2b2926', 5) + f('M-9 -13L-8 -36Q0 -42 8 -36L9 -13Z', c)) + dot(0, -46, 6.500, sk) + dot(-2.500, -46, 0.900, K) + dot(2.500, -46, 0.900, K) + l('M-2.500 -42.500Q0 -41 2.500 -42.500', K, 0.900) + f('M-7 -46Q-8 -55 0 -55Q8 -55 7 -46Q4 -51 0 -51Q-4 -51 -7 -46Z', hair) + (arm ? l(`M7 -35L13 -46L12 -${58 + arm}`, c, 4) + dot(12, -60 - arm, 2.600, sk) : ''));
const strong = (x, y, s) => at(x, y, s, l('M-7 0L-6 -20M7 0L6 -20', '#c79068', 8) + f('M-14 -16Q-20 -44 -14 -52H14Q20 -44 14 -16Z', STRIPE[0]) + l('M-16 -26H16M-17 -37H17', CANVAS[0], 4) + l('M-14 -48L-28 -60L-22 -78M14 -48L28 -60L22 -78', '#c79068', 8) + dot(0, -61, 8.500, '#c79068') + l('M-7 -57Q-2 -61 0 -57Q2 -61 7 -57', '#3b2a22', 3) + dot(-3, -63, 1.100, K) + dot(3, -63, 1.100, K) + l('M-46 -80H46', '#4b4a4f', 3.600) + dot(-46, -80, 13, '#4b4a4f') + dot(46, -80, 13, '#4b4a4f') + dot(-49, -84, 4, '#85858c') + dot(43, -84, 4, '#85858c'));
const poster = (x, y, s, t, r = 0, c = GOLD[0]) => at(x, y, s, box(-32, -40, 64, 80, CANVAS[0]) + box(-28, -36, 56, 40, c) + dot(0, -14, 11, '#c79068') + f('M-12 -14Q-16 -30 0 -30Q16 -30 12 -14Q8 -23 0 -23Q-8 -23 -12 -14Z', '#cda863') + l('M-6 -8Q-2 -12 0 -8Q2 -12 6 -8', '#cda863', 2.600) + dot(-4, -15, 1.200, K) + dot(4, -15, 1.200, K) + t.map((q, i) => `<text x="0" y="${17 + i * 13}" font-family="Georgia, serif" font-size="${i ? 10 : 12}" font-weight="700" fill="#4a2c26" text-anchor="middle">${q}</text>`).join(''), ` rotate(${r})`);
const law = (x, y, s, lines, r = 0) => at(x, y, s, f('M-46 -34L44 -36L47 33L-44 36Z', CANVAS[0]) + dot(0, -31, 2.600, STRIPE[0]) + lines.map((t, i) => `<text x="0" y="${-14 + i * 12.500}" font-family="Georgia, serif" font-size="9.500" fill="#3f352a" text-anchor="middle" font-style="italic">${t}</text>`).join(''), ` rotate(${r})`);
const goose = (x, y, s) => at(x, y, s, l('M-2 0V-8M5 0V-8', '#d98a3c', 2) + f('M-24 -14Q-10 -30 6 -24L8 -40Q8 -50 16 -50Q24 -49 22 -42Q17 -40 17 -22Q14 -6 0 -6Q-14 -6 -24 -14Z', '#f3efe2') + f('M-24 -14Q-6 -22 8 -16Q6 -6 -2 -6Q-14 -6 -24 -14Z', '#cfc8b4') + f('M21 -48L31 -44L21 -42Z', '#d98a3c') + dot(17, -46, 1.200, K));
const bells = (x, y, s, r = 0) => at(x, y, s, f('M-18 6Q-20 -14 -34 -12Q-20 -28 -4 -18Q4 -34 18 -26Q14 -18 18 6Z', STRIPE[0]) + f('M0 6Q-4 -10 -4 -18Q4 -34 18 -26Q14 -18 18 6Z', GOLD[0]) + dot(-34, -11, 4, GOLD[1]) + dot(19, -27, 4, STRIPE[1]) + box(-19, 4, 38, 5, CANVAS[1]), ` rotate(${r})`);

const MERROW = (panel) => {
  const W = 360, H = 200, h2 = 172, wide = (...p) => panel(W, ...p), half = (...p) => panel(h2, ...p);
  const inside = ['#6b3431', '#a8655a', '#dcb88c'], dim = ['#251f2a', '#46343a', '#6e5048'];
  return [
    { id: 'f-open', at: 12001, title: 'Merrow Green', opening: true, page: [
      { cap: 'Merrow Green. The palace had been here on Saturday. There was a big square of flat grass, and a man looking for his hat.', draw: () => wide(meadow(W, H), f('M-4 204V122Q90 106 190 116T364 110V204Z', MEAD[0]), at(262, 122, 0.56, fair(1)), f('M-4 138Q60 128 130 138T260 134T364 130V146Q260 150 130 154T-4 154Z', RIVER[1]), l('M20 145h26M90 147h30M180 143h34M280 141h30', RIVER[0], 1.600), f('M-4 204V156Q120 146 364 150V204Z', MEAD[1]), f('M96 160H232L268 196H62Z', '#b0b264'), l('M96 160L62 196M232 160L268 196M150 160L140 196M190 160L200 196', '#d3cf86', 1.600), [[62, 196], [268, 196], [96, 160], [232, 160]].map(([x, y]) => l(`M${x - 4} ${y + 2}L${x + 2} ${y - 8}`, WOOD[1], 3)).join(''), at(176, 188, 1.250, f('M-10 0L-14 -16Q-10 -28 2 -28L12 -20L8 -6L10 0Z', '#6a8043') + dot(16, -22, 6, '#e6bd9c') + f('M11 -24Q12 -32 20 -29Q16 -27 14 -22Z', '#5d3f2a') + l('M8 -14L18 -4', '#6a8043', 4) + dot(17, -22, 0.900, K)), bram(304, 192, 0.9), kite(48, 50, 0.9), kite(330, 34, 0.6, TEAL), seeds(W, 16)) },
      { half: 1, say: 'It\'s Sunday. It\'s gone to Lower Merrow. It\'ll have my hat on it somewhere.', who: 'A man with no hat', draw: () => half(meadow(h2, H), face(HATLESS, 8, 32, 156), seeds(h2, 7, 11)) },
      { half: 1, cap: 'Bram caught up with it on Tuesday.', draw: () => half(meadow(h2, H, 8), f('M-4 204V136Q80 124 176 132V204Z', MEAD[0]), f('M-4 204V176Q80 168 176 172V204Z', '#c3a878'), at(120, 176, 1.900, cart()), l('M78 158L58 156', WOOD[1], 3), at(26, 178, 1.500, l('M-3 -12L-12 -2M3 -12L10 0', '#2c3a4c', 5) + f('M-7 -10L-5 -36Q2 -42 10 -34L9 -10Z', '#4a5f7a') + l('M8 -32L20 -28', '#38495f', 4.500) + dot(6, -43, 6.500, '#d9a98a') + dot(9, -44, 0.900, K) + f('M-1 -47L-3 -56L3 -52L6 -59L9 -52L14 -56L13 -47Z', '#e2ad4b')), l('M2 168h-14M4 158h-18M160 60h0', '#fff', 2)) },
      { cap: 'There were wrestlers, and tumblers, and a cook people crossed borders for. The throne was round the back, behind the coconuts.', draw: () => wide(bands(W, H, inside, 9), Array.from({ length: 10 }, (_, i) => f(`M180 -30L${i * 40 - 20} 92H${i * 40}Z`, i % 2 ? STRIPE[1] : CANVAS[1], 0.5)).join(''), f('M-4 204V160H364V204Z', '#8d7a45'), strong(70, 182, 1.300), at(166, 184, 1.150, who(0, 0, 1, '#84543a', TEAL[0]) + who(0, -53, 0.9, '#e6bd9c', GOLD[0], '#a3522c', { arm: 1 }) + [[-20, -112], [-6, -124], [10, -122], [24, -110]].map(([x, y], i) => dot(x, y, 3.400, [STRIPE[0], CANVAS[0], TEAL[0], GOLD[0]][i])).join('')), box(216, 126, 66, 8, WOOD[0]), box(222, 134, 5, 50, WOOD[1]), box(272, 134, 5, 50, WOOD[1]), [226, 240, 254, 268].map((x) => dot(x, 118, 7, '#6e4f34') + l(`M${x - 4} 114l3 3M${x + 1} 112l1 4`, '#a98a64', 1.300)).join(''), at(318, 184, 1.300, f('M-18 0V-58Q0 -72 18 -58V0Z', GOLD[1]) + f('M-13 0V-54Q0 -64 13 -54V0Z', STRIPE[1]) + box(-20, -24, 40, 6, GOLD[0])), bells(318, 118, 0.7, 8)) }] },
    { id: 'f-joke', at: 12200, title: 'Why not?', page: [
      { half: 1, say: 'I stood for a bet. I was a clown. My slogan was, Why not?', who: 'King Jocelyn', draw: () => half(bands(h2, H, inside), face(PASK, 8, 32, 156)) },
      { half: 1, say: 'And?', who: 'Bram', draw: () => half(bands(h2, H, inside), bust(11, 'think', 8, 30, 156)) },
      { cap: 'They\'d elected him for one year, to see what would happen. That was eleven years ago. He\'d won every time since, and every time he\'d promised a bit less.', draw: () => wide(bands(W, H, ['#7a5d41', '#94744f', '#a98a62'], 6), l(Array.from({ length: 9 }, (_, i) => `M${i * 44 + 6} -4V204`).join(''), WOOD[1], 2, 0.5), poster(58, 72, 1.300, ['WHY', 'NOT?'], -4), poster(144, 80, 1.300, ['WHY NOT', 'AGAIN?'], 3, TEAL[0]), poster(230, 72, 1.300, ['STILL', 'HERE'], -2, STRIPE[0]), poster(314, 84, 1.250, ['OH, ALL', 'RIGHT'], 5), goose(188, 198, 0.9)) },
      { say: 'Last year I promised them nothing at all. They cheered for an hour. I went and sat in the coconuts.', who: 'King Jocelyn', draw: () => wide(bands(W, H, inside, 12), face({ ...PASK, brow: undefined }, 26, 26, 146), box(204, 150, 150, 50, WOOD[1]), Array.from({ length: 9 }, (_, i) => { const x = 220 + (i % 5) * 29 + (i > 4 ? 14 : 0), y = i > 4 ? 120 : 142; return dot(x, y, 14, '#6e4f34') + l(`M${x - 8} ${y - 7}l5 5M${x} ${y - 11}l1 7M${x + 6} ${y - 8}l-3 6`, '#a98a64', 1.800); }).join(''), box(200, 152, 160, 6, WOOD[0])) }] },
    { id: 'f-friend', at: 12400, title: 'A friend', page: [
      { cap: 'It was the best-run country Bram had ever been in. The bridges were mended. The wells were clean. He asked who\'d done it, and nobody could tell him.', draw: () => wide(meadow(W, H, 14), f('M-4 204V112Q120 98 364 108V204Z', MEAD[0]), f('M130 104Q160 130 144 160T166 204H240Q214 170 226 148T206 102Z', RIVER[1]), l('M158 122h26M166 146h28M176 176h26', RIVER[0], 1.600), f('M104 146Q186 104 268 146V158H252Q186 124 120 158H104Z', '#b7a98c'), f('M186 124Q230 128 268 146V158H252Q220 132 186 126Z', '#8d8068'), l('M104 142Q186 100 268 142', '#d9cdb0', 4), at(312, 176, 1.250, f('M-16 0V-14H16V0Z', '#b7a98c') + box(4, -14, 12, 14, '#8d8068') + l('M-13 -14V-36M13 -14V-36', WOOD[1], 3) + f('M-20 -36L0 -50L20 -36Z', STRIPE[0]) + l('M0 -36V-26', WOOD[1], 1.500) + f('M-4 -26H4L3 -18H-3Z', WOOD[0])), at(52, 176, 1, box(-22, -34, 44, 34, CANVAS[0]) + box(6, -34, 16, 34, CANVAS[1]) + f('M-28 -34L0 -58L28 -34Z', '#a5673f') + box(-6, -18, 12, 18, WOOD[1])), bram(186, 122, 0.72), seeds(W, 12, 17)) },
      { half: 1, cap: 'There was just a notice.', draw: () => half(bands(h2, H, ['#6a8043', '#8b6845', '#5f452f']), box(8, 14, 156, 170, WOOD[0]), box(14, 20, 144, 158, WOOD[1]), law(86, 98, 1.500, ['Every child shall', 'have boots by the', 'first frost. Signed,', 'a friend.'], -2)) },
      { half: 1, say: 'We get one every few months. We think it\'s the goose.', who: 'Dot, the cook', draw: () => half(bands(h2, H, inside), face(DOT, 8, 32, 156)) },
      { cap: 'There were forty of them. They were all good. They were all about things like drains.', draw: () => wide(box(0, 0, W, H, WOOD[1]), Array.from({ length: 27 }, (_, i) => law(24 + (i % 7) * 52 + ((i * 7) % 9), 26 + Math.floor(i / 7) * 48 + ((i * 11) % 8), 0.62, [['Lamps by', 'the ford.'], ['One goose', 'each.'], ['Mind the', 'old wells.'], ['No tax on', 'soup.'], ['Drains', '(part two)'], ['Midwives', 'ride free.'], ['Fill in', 'that hole.']][i % 7], ((i * 13) % 11) - 5)).join(''), goose(318, 196, 1.250)) }] },
    { id: 'f-light', at: 12600, title: 'Behind the coconuts', page: [
      { cap: 'Dot fed both armies out of the same pot. Most of the wars at Merrow Green had ended that way.', draw: () => wide(meadow(W, H, 16), f('M-4 204V130Q120 120 364 128V204Z', MEAD[1]), who(180, 134, 1.250, '#e6bd9c', CANVAS[0], '#a3522c', { arm: 4, dress: 1 }), at(180, 178, 1.900, f('M-26 -30Q-32 2 0 4Q32 2 26 -30Z', '#33363b') + f('M8 -30H26Q32 2 0 4Q18 -6 8 -30Z', '#1f2125') + `<ellipse cx="0" cy="-30" rx="27" ry="6" fill="#a8653a"/>` + dot(-9, -31, 3, '#d98a3c') + dot(6, -29, 2.600, MEAD[0]) + dot(14, -31, 2.200, CANVAS[0]) + l('M-8 -40Q-13 -48 -7 -54M8 -40Q3 -48 9 -56', '#fff', 2, 0.6)), [[26, '#c79068'], [60, '#e6bd9c'], [94, '#84543a']].map(([x, c], i) => who(x, 188 - i * 2, 1.400, c, '#7d3a34', '#8d9599')).join(''), [[266, '#a97350'], [300, '#d9a882'], [334, '#66412e']].map(([x, c], i) => who(x, 184 + i * 2, 1.400, c, GOLD[0], '#3b2a22')).join(''), [[38, 150], [72, 148], [106, 148], [254, 148], [288, 150], [322, 152]].map(([x, y]) => at(x, y, 1, f('M-8 0Q-7 8 0 8Q7 8 8 0Z', CANVAS[1]))).join('')) },
      { half: 1, say: 'He won\'t eat on a Sunday night. He says his stomach hurts from laughing.', who: 'Dot', draw: () => half(bands(h2, H, dim), face({ ...DOT, brow: undefined }, 8, 32, 156, true)) },
      { half: 1, cap: 'There was a light on, round the back.', draw: () => half(bands(h2, H, NIGHT), moon(142, 34, 11), f('M-4 204V168Q80 160 176 166V204Z', '#1d2620'), tent(86, 176, 116, 148, 9, { lit: 1 }), box(0, 0, h2, H, '#141a2a', 0.42), f('M74 176Q78 134 86 124Q94 134 98 176Z', GLOW), dot(86, 152, 40, GLOW, 0.2), bram(138, 192, 1.150)) },
      { cap: 'The king had his glasses on. His hat was on the peg, with a sock in each bell. He\'d got eleven books on drains.', draw: () => wide(bands(W, H, dim, 18), dot(196, 110, 120, GLOW, 0.16), box(60, 150, 250, 9, WOOD[0]), box(72, 159, 9, 45, WOOD[1]), box(288, 159, 9, 45, WOOD[1]), at(182, 152, 2.100, f('M-13 0L-12 -24Q-9 -34 0 -34Q9 -34 12 -24L13 0Z', STRIPE[0]) + f('M0 -34Q9 -34 12 -24L13 0H0Z', GOLD[0]) + l('M9 -26L17 -10L6 -3', GOLD[1], 5) + dot(0, -43, 8, '#c79068') + [[-8, -47], [-5, -52], [1, -54], [7, -51], [9, -46]].map(([x, y]) => dot(x, y, 4, '#cda863')).join('') + l('M-5 -39Q-2 -42 0 -39Q2 -42 5 -39', '#cda863', 2.400) + `<circle cx="-3" cy="-44" r="2.900" fill="none" stroke="${K}" stroke-width="1"/><circle cx="3.500" cy="-44" r="2.900" fill="none" stroke="${K}" stroke-width="1"/>` + dot(-3, -44, 0.900, K) + dot(3.500, -44, 0.900, K)), f('M164 146L208 143L212 150L166 151Z', CANVAS[0]), [0, 1, 2, 3, 4, 5].map((i) => box(236 - (i % 2) * 4, 140 - i * 11, 58, 10, [TEAL[0], STRIPE[0], WOOD[0], GOLD[1], NIGHT[1], MEAD[1]][i]) + box(242, 143 - i * 11, 26, 2, CANVAS[0])).join(''), [0, 1, 2, 3, 4].map((i) => box(82 + (i % 2) * 5, 140 - i * 11, 52, 10, [STRIPE[1], MEAD[2], GOLD[0], TEAL[1], WOOD[0]][i]) + box(92, 143 - i * 11, 22, 2, CANVAS[0])).join(''), at(150, 150, 0.9, candle(1)), l('M330 34V44', WOOD[1], 5), bells(330, 54, 1, 0), l('M296 44v14M349 28v14', CANVAS[0], 6)) }] },
    { id: 'f-caught', at: 12800, title: 'It\'s for a joke', page: [
      { half: 1, say: 'It\'s for a joke. I\'m doing a funny one, about drains.', who: 'King Jocelyn', draw: () => half(bands(h2, H, dim), dot(86, 100, 80, GLOW, 0.14), face({ ...PASK, brow: undefined, eyes: 'wide', specs: 1 }, 8, 32, 156)) },
      { half: 1, say: 'It isn\'t very funny. It\'s very good.', who: 'Bram', draw: () => half(bands(h2, H, dim), bust(11, 'idle', 8, 30, 156)) },
      { say: 'If they find out that I mean it, they\'ll expect things. You can\'t let people down if you\'re a clown. You start there.', who: 'King Jocelyn', draw: () => wide(bands(W, H, dim, 21), dot(100, 100, 110, GLOW, 0.14), face({ ...PASK, brow: undefined, specs: 1 }, 26, 28, 144), law(276, 100, 1.380, ['Any person who is', 'frightened at night may', 'knock at the palace,', 'wherever it is.'], 3)) },
      { half: 1, cap: 'He\'d got ink on his nose. His hand was shaking.', draw: () => half(bands(h2, H, dim), dot(80, 90, 90, GLOW, 0.14), f('M16 116L150 106L160 176L20 184Z', CANVAS[0]), l('M34 128q20 -6 40 -2t36 -4M36 142q24 -6 50 -2', '#3f352a', 2.200), f('M176 204V150Q150 128 126 132L98 136Q92 142 100 146L118 148Q112 158 118 166Q132 184 146 204Z', '#c79068'), l('M100 144L74 124', '#3f352a', 3), f('M100 144L122 92Q136 78 134 100Q126 124 106 146Z', '#f3efe2'), l('M90 122q-4 5 0 9M146 122q5 4 2 9', '#3f352a', 1.600)) },
      { half: 1, say: 'What if I get one wrong?', who: 'King Jocelyn', draw: () => half(bands(h2, H, dim), dot(86, 100, 80, GLOW, 0.14), face({ ...PASK, brow: undefined, eyes: 'tired', specs: 1 }, 8, 32, 156, true)) }] },
    { id: 'f-hands', at: 13000, title: 'A show of hands', page: [
      { cap: 'On election day he had a speech ready. There was a pie in it. He got up on the box and looked at them all, and he couldn\'t find the pie.', draw: () => wide(meadow(W, H, 23), at(290, 128, 0.5, fair(0.6)), f('M-4 204V134Q120 122 364 130V204Z', MEAD[0]), box(154, 150, 52, 30, WOOD[0]), box(188, 150, 18, 30, WOOD[1]), at(180, 150, 1.500, l('M-4 0V-16M4 0V-16', TEAL[1], 5) + f('M-10 -12L-9 -36Q0 -42 0 -42V-12Z', STRIPE[0]) + f('M10 -12L9 -36Q0 -42 0 -42V-12Z', GOLD[0]) + l('M-8 -34L-14 -22L-5 -20M8 -34L14 -22L5 -20', STRIPE[1], 4) + dot(0, -48, 7, '#c79068') + dot(-2.500, -48, 0.900, K) + dot(2.500, -48, 0.900, K) + l('M-4 -44Q-2 -46 0 -44Q2 -46 4 -44', '#cda863', 2)), at(180, 82, 0.72, bells(0, 0, 0.9)), Array.from({ length: 22 }, (_, i) => { const r = i < 10 ? 0 : 1, x = r ? (i - 10) * 32 + 4 : 18 + i * 36, y = r ? 206 : 188; return !r && Math.abs(x - 180) < 34 ? '' : at(x, y, r ? 1.150 : 0.95, f('M-13 0Q-12 -20 -7 -24H7Q12 -20 13 0Z', [TEAL[1], WOOD[1], STRIPE[1], MEAD[3], GOLD[1]][i % 5]) + dot(0, -30, 7.500, ['#3b2a22', '#8c8b88', '#a3522c', '#1d1512', '#cda863'][(i * 3) % 5])); }).join('')) },
      { half: 1, say: 'I wrote the one about the boots.', who: 'King Jocelyn', draw: () => half(meadow(h2, H, 25), face({ ...PASK, brow: undefined, eyes: 'wide' }, 8, 32, 156)) },
      { half: 1, say: 'We know, love.', who: 'Everybody', draw: () => half(meadow(h2, H, 27), face(GRAN, 8, 32, 156)) },
      { cap: 'They\'d known for nine years. It was the handwriting. He puts a tiny tent on the letter i. They hadn\'t said so, because he\'d seemed so pleased about the secret.', draw: () => wide(bands(W, H, ['#a98a62', '#c9ae82', '#dcc79c'], 9), at(180, 102, 1, f('M-150 -80L146 -86L154 78L-146 86Z', CANVAS[0]) + f('M104 82L154 44V78Z', CANVAS[1]) + '<text x="0" y="20" font-family="Georgia, serif" font-size="74" fill="#3f352a" text-anchor="middle" font-style="italic">a fr&#305;end</text>' + at(-9, -24, 0.34, tent(0, 0, 60, 60, 5, { open: 0 }) + pennant(0, -58, 1)) + l('M-120 52Q-40 44 40 50T126 46', '#3f352a', 2.600)), dot(180, 24, 5, STRIPE[0])) },
      { half: 1, cap: 'He won. It was close. The goose got forty votes.', draw: () => half(meadow(h2, H, 29), f('M-4 204V160Q80 150 176 156V204Z', MEAD[1]), box(48, 134, 76, 46, WOOD[0]), box(98, 134, 26, 46, WOOD[1]), goose(80, 136, 2), l('M66 98Q84 110 104 98', STRIPE[0], 6), f('M84 104L96 110L92 118L80 112Z', GOLD[0]), seeds(h2, 9, 31)) },
      { half: 1, say: 'Now will you sit down and eat something?', who: 'Dot', draw: () => half(bands(h2, H, inside), face(DOT, 14, 26, 144), at(86, 190, 1.500, f('M-34 0L-26 14H26L34 0Z', '#8d9599') + f('M-34 0Q-30 -20 0 -22Q30 -20 34 0Z', '#c98a48') + f('M8 -21Q30 -18 34 0H16Q20 -12 8 -21Z', '#96602c') + l('M-14 -14l5 6M0 -17v8M14 -14l-5 6', '#f0cf96', 2))) },
      { move: 1, say: 'It\'s been in the prize barrel for three hundred years. Every Sunday I pull out something else. I thought, one day I\'ll be a proper king, and I\'ll know what it\'s for.', who: 'King Jocelyn', draw: () => wide(meadow(W, H, 31), face({ ...PASK, brow: undefined }, 6, 26, 142), at(214, 182, 1.200, f('M-24 0Q-32 -24 -24 -48H24Q32 -24 24 0Z', WOOD[0]) + f('M10 -48H24Q32 -24 24 0H12Q20 -24 10 -48Z', WOOD[1]) + l('M-28 -14H28M-28 -34H28', '#6f777b', 3) + `<ellipse cx="0" cy="-48" rx="24" ry="6" fill="${CANVAS[1]}"/>` + l('M-14 -50q5 -6 10 0t10 0t8 -1', '#fff7de', 3)), at(292, 74, 1, f('M-58 -34L54 -40L60 32L-52 40Z', CANVAS[0]) + f('M30 35L60 10V32Z', CANVAS[1]) + '<text x="0" y="12" font-family="Georgia, serif" font-size="32" font-weight="700" fill="#3f352a" text-anchor="middle">6...Bg7</text>', ' rotate(4)'), l('M224 122L248 104', '#c79068', 8), seeds(W, 10, 33)) }] },
  ];
};

/** Water meadows on a Sunday: everything's moving house. */
const day = (id, night, light, sky, far, ground) => ({ id: `fair-${id}`, kind: 'fair', air: 'fair', night, light, sky, far, ground, bed: night ? '#1c2224' : '#5a5140', rim: night ? '#101416' : '#373024' });
const WORLDS = [
  day('noon', false, [84, 74, 16, '#fff7dc'], ['#6fa6b4', '#afcbbd', '#efe0ac'], ['#87a07a', '#65845f'], ['#9aa84f', '#768a44', '#566b39', '#3b4c30']),
  day('river', false, [306, 88, 16, '#fff3d2'], ['#6b9aa6', '#a5c4b0', '#e2dba4'], ['#6f9688', '#527a70'], ['#6f9250', '#557645', '#3f5b3a', '#2d422f']),
  day('hay', false, [100, 96, 18, '#ffe7a8'], ['#8aa39a', '#c9c08a', '#f0cd7c'], ['#a3985c', '#7f7a4a'], ['#b59a45', '#92793a', '#6b5a30', '#483f26']),
  day('lamps', false, [90, 140, 25, '#ffb98a'], ['#48466a', '#a3677a', '#f0a570'], ['#6c5868', '#4e4356'], ['#74694a', '#5a523f', '#423d34', '#2d2b28']),
  day('night', true, [300, 72, 14, '#f3eed6'], ['#0e1524', '#22304a', '#4d5c68'], ['#22303a', '#1f2a30'], ['#33402f', '#273328', '#1c2621', '#141b19']),
];
const shadow = (w) => `<ellipse cx="${w * 0.35}" cy="0" rx="${w}" ry="${w * 0.17}" fill="#000" opacity=".22"/>`;
const dandelions = `<path d="M-8 0Q-9 -14 -11 -26M0 0Q1 -18 0 -36M8 0Q9 -12 12 -22" fill="none" stroke="#5c7a3c" stroke-width="1.700"/><path d="M-16 0Q-12 -8 -3 -5Q3 -10 6 -4Q14 -8 17 0Z" fill="#5c7a3c"/><circle cx="-11" cy="-29" r="6" fill="#f5f2e2" opacity=".9"/><circle cx="0" cy="-40" r="7" fill="#f5f2e2" opacity=".9"/><path d="M-11 -29l-4 -3M-11 -29l4 -3M-11 -29v-5M0 -40l-5 -3M0 -40l5 -3M0 -40v-6M0 -40l-5 3M0 -40l5 3" stroke="#a9ab92" stroke-width=".8"/><circle cx="12" cy="-24" r="4.600" fill="#dcae48"/><circle cx="13" cy="-23" r="2.400" fill="#a0762c"/>`;
const smallTent = `<!--rock-->${shadow(18)}<path d="M-18 0V-17H18V0Z" fill="#f0e2c0"/><path d="M-11 0V-17H-4V0ZM4 0V-17H11V0Z" fill="#a8433a"/><path d="M11 0V-17H18V0Z" fill="#d3bd90"/><path d="M-21 -17Q-6 -26 0 -44Q6 -26 21 -17Z" fill="#f0e2c0"/><path d="M-12 -17Q-4 -28 0 -44Q-1 -28 -4 -17ZM4 -17Q1 -28 0 -44Q4 -28 12 -17Z" fill="#a8433a"/><path d="M12 -17Q4 -28 0 -44Q6 -26 21 -17Z" fill="#d3bd90"/><path d="M-3.500 0V-12H3.500V0Z" fill="#3e2d22"/><path d="M0 -44V-54" stroke="#5f452f" stroke-width="1.500"/><path d="M0 -54Q6 -56 12 -51Q6 -50 0 -48Z" fill="#dcae48"/>`;
const wagon = `<!--rock-->${shadow(21)}<path d="M-20 -8V-28H20V-8Z" fill="#3f6b69"/><path d="M6 -8V-28H20V-8Z" fill="#294846"/><path d="M-24 -28Q0 -43 24 -28Z" fill="#f0e2c0"/><path d="M4 -35Q16 -34 24 -28H8Z" fill="#d3bd90"/><path d="M-14 -24H-5V-15H-14Z" fill="#ffd58a"/><path d="M-20 -11H20V-8H-20Z" fill="#dcae48"/><path d="M20 -9L31 -4" stroke="#5f452f" stroke-width="2"/><g fill="none" stroke="#5f452f" stroke-width="2.200"><circle cx="-11" cy="-6" r="6.500"/><circle cx="11" cy="-6" r="6.500"/></g>`;
const shy = `<!--rock-->${shadow(13)}<path d="M-10 0V-28H-7V0ZM7 0V-28H10V0Z" fill="#5f452f"/><path d="M-14 -28H14V-24H-14Z" fill="#8b6845"/><circle cx="-9" cy="-34" r="5.500" fill="#6e4f34"/><circle cx="1" cy="-34" r="5.500" fill="#6e4f34"/><path d="M-12 -36l2 3M-8 -38v3M-2 -36l2 3M3 -38l-1 3" stroke="#a98a64" stroke-width="1.100"/><circle cx="15" cy="-4" r="4.500" fill="#6e4f34"/>`;
const gooseProp = `<!--rock-->${shadow(12)}<path d="M-2 0V-7M5 0V-7" stroke="#d98a3c" stroke-width="2"/><path d="M-20 -12Q-8 -26 6 -21L7 -35Q7 -43 14 -43Q21 -42 19 -36Q15 -34 15 -19Q12 -5 0 -5Q-12 -5 -20 -12Z" fill="#f3efe2"/><path d="M-20 -12Q-5 -19 7 -14Q5 -5 -2 -5Q-12 -5 -20 -12Z" fill="#cfc8b4"/><path d="M18 -41L27 -38L18 -36Z" fill="#d98a3c"/><circle cx="14.500" cy="-39.500" r="1.100" fill="#12141a"/>`;
const willow = `${shadow(17)}<path d="M-5 0Q-3 -18 -6 -32H5Q3 -16 7 0Z" fill="#5f452f"/><path d="M-22 -8Q-28 -44 -10 -56Q0 -66 12 -57Q28 -48 24 -8Q19 -20 17 -6Q13 -24 9 -10Q5 -28 0 -13Q-5 -27 -9 -9Q-13 -24 -16 -6Q-19 -20 -22 -8Z" fill="#7f9a4c"/><path d="M12 -57Q28 -48 24 -8Q19 -20 17 -6Q13 -24 9 -10Q16 -34 6 -59Z" fill="#5c7a3c"/><path d="M-13 -45Q-18 -32 -17 -20M-3 -52Q-7 -36 -6 -24" fill="none" stroke="#a9ba68" stroke-width="1.800" stroke-linecap="round"/>`;
const PROPS = [[dandelions, 14, 44, 14], [willow, 17, 64, 5], [smallTent, 18, 54, 5], [wagon, 21, 40, 3], [shy, 14, 40, 3], [gooseProp, 13, 42, 4]];
const HORIZON = 'M-10 230V178Q60 164 130 172T270 168T410 172V240H-10Z'; // as flat as a table, and the river going through it
const beyond = (a, b) => `<path d="M-10 188Q80 176 150 186T300 182T410 186V196Q300 194 150 200T-10 200Z" fill="#a8c8c4" opacity=".6"/><path d="M36 172L44 152L52 172ZM56 172L62 158L68 172ZM330 168L340 144L350 168ZM354 169L360 156L366 169Z" fill="${b}"/><path d="M44 152v-6l6 2M340 144v-6l6 2" stroke="${b}" stroke-width="1.200" fill="none"/><g opacity=".85"><path d="M66 62l9 12l-9 16l-9 -16Z" fill="#a8433a"/><path d="M66 90q-5 8 0 14t0 14q-3 20 14 52" fill="none" stroke="${b}" stroke-width="1"/><path d="M322 40l7 9l-7 12l-7 -12Z" fill="#dcae48"/><path d="M322 61q4 7 0 12t0 12q4 40 22 60" fill="none" stroke="${b}" stroke-width=".9"/></g>`;
const P = (s) => s.trim().split('\n').map((x) => x.split(' | '));
const PLACES = P(`
Where It Was | The grass hasn't got up yet.
Lost Hat Meadow | There are eleven. None of them's his.
Dandelion Post Office | You blow, and it goes.
The Follow Me | It's a line of tent pegs, and a rather out-of-breath dog.
Coconut Corner | They're glued on. Everybody knows. It's tradition.
The Mended Bridge | It doesn't wobble. It used to be famous for it.
Strong Man's Rest | He's lifting a teacup. You can see it's an effort.
Clean Well | Somebody's put a lid on, and a cup on a string.
The Kite Fence | You'd never think that a fence could get away.
Slippery Pole | There's a ham at the top. It's been there since the last king.
River Bend | It's in no hurry, and it's got a good view of the hammers.
The Fortune Teller | She says you'll go on a journey. She says it to the wagons, too.
Monday Hill | Everything's in the wrong place, and the kettle's in the tuba.
Soup Queue | Both armies. Mind the spears.
The Tumblers' Ladder | They haven't got one. They are one.
First Frost | Forty pairs, all sizes. Nobody signed for them.
The Goose | She isn't saying.
Halfway Up the Pole | You can see Lower Merrow from here. It's got the palace. No, it's gone.
The Hall of Mirrors | It's two of them, and one's a window.
A Second Slice | You don't need to ask here. Remember that when you get to the next place.
Hammer Song | It takes nine men, and it goes in on the word heave.
Willow Barber | She does your hair, and the willow's.
The Late Lion | He's asleep. He's a very old dog in a rug.
Raffle Rock | First prize was the rock.
The Frightened Child's Bell | Ring it, and they come. It doesn't matter what time.
The Organ Grinder | He knows one tune. He's got it in a box.
The Good Drain | You won't have noticed it. That's how you know.
Wrestlers' Pond | Best of three, and then they help each other out.
Pie in the Sky | It was a very good throw.
Lamp by the Ford | It's lit every night, and the man who lights it doesn't know who pays him.
The Big Drum | Two families live in it on weekdays.
Ballot Box | It's a biscuit tin. It rattles a bit.
Why Not Lane | It doesn't go anywhere. It's lovely.
The Heckler | He's paid. He's been saying the same thing for years, and he's started to mean it.
Tent Peg Forest | They came back for the tents and not for the pegs.
Forty Votes | She had some very good points.
The Stilt Walker's Socks | They're six feet up the line.
Candyfloss Bush | It's old man's beard. Don't. Oh.
Seed Lane | Each of those is somebody's wish, so keep your mouth shut.
Book Wagon | There's a gap on the shelf, under D.
The Sock in the Bell | That's so nobody'll hear him get up.
Straight Face | He practises it here. He can do nearly a minute.
The Peg | The hat goes on that, and then he can think.
Ink Spot | It's shaped like a duck. It's in the law about wells, and nobody dares take it out.
The Empty Box | He stands on it to be taller. He gets down when he's got something to say.
A Friend's Bench | It's got no name on. It's very comfortable.
Tiny Tent | Look at the i.
Show of Hands | Put yours up. Go on. Why not?
The Trestles | Everybody's here, and he's having seconds.
The Fairground | It's Sunday, and nobody's packing.`);
const LAND = { name: 'Merrow Green', queen: 'King Jocelyn Pask, elected for a year', worlds: WORLDS, places: PLACES, seat: fair, seatW: 124, home: 'The Fairground', kind: 'fair', props: PROPS, horizon: HORIZON, beyond };

return { LAND, STORY: MERROW };
})();

export const LAND14 = (() => {
// The fourteenth land: Quillon, small square fields and a fortress made of drawers. Queen Hester, who has a rule for everything but one.

const PAPER = ['#f3ecd8', '#d8ccab', '#a99c7c'], INKB = ['#3a4d70', '#25344f', '#172136'], WAX = ['#a8352e', '#6f2224'], FIELD = ['#b3bd90', '#8d9c72', '#677856', '#475740'], OAK = ['#97754f', '#6b5036', '#443327'], BRASS = ['#cfa74e', '#8f6e30'], ICE = ['#e3edf0', '#b4cbd6', '#7f9fb2'], NIGHT = ['#1a2233', '#2f3b52', '#566378'], GLOW = '#ffd58a';
const HESTER = { skin: 3, hair: 'updo', tint: 'grey', soft: 1, old: 1, brow: 'hard', chest: ['doublet', INKB, BRASS] };
const PYM = { skin: 0, hair: 'fringe', tint: 'white', old: 1, specs: 1, chest: ['shirt', OAK, INKB] };
const NAN = { skin: 3, hair: 'braid', tint: 'brown', soft: 1, young: 1, chest: ['tunic', WAX, BRASS] };
const LAWYER = { skin: 2, hair: 'short', tint: 'black', beard: 'goatee', brow: 'sly', chest: ['plate', ['#a9b3b8', '#6c777e'], BRASS] };

const serif = (t, x, y, s, c = '#2c2a26', o = '') => `<text x="${x}" y="${y}" font-family="Georgia, serif" font-size="${s}" fill="${c}" text-anchor="middle"${o}>${t}</text>`;
const wax = (x, y, s = 1, c = WAX) => at(x, y, s, f('M-9 -3Q-10 -10 -2 -9Q4 -12 8 -6Q12 0 7 6Q2 11 -4 8Q-11 6 -9 -3Z', c[0]) + `<circle cx="0" cy="0" r="5.400" fill="none" stroke="${c[1]}" stroke-width="1.600"/>` + l('M-2.500 2.500L2.500 -2.500', c[1], 1.800));
/** A rubber stamp: a knob, a neck and a block. */
const stamp = (x, y, s, r = 0, c = OAK) => at(x, y, s, box(-14, -9, 28, 9, c[1]) + box(4, -9, 10, 9, c[2]) + box(-14, -2, 28, 3, WAX[0]) + f('M-6 -9Q-3 -17 -5 -23H5Q3 -17 6 -9Z', c[0]) + f('M1 -23H5Q3 -17 6 -9H2Z', c[1]) + `<ellipse cx="0" cy="-28" rx="8.500" ry="7.500" fill="${c[0]}"/>` + f('M2 -35Q9 -33 8.500 -27Q8 -21 2 -20.500Q6 -28 2 -35Z', c[1]) + dot(-3, -31, 1.800, PAPER[1]), ` rotate(${r})`);
const sheet = (x, y, w, h, lines, r = 0, { size = 9, seal, gap = 12, top } = {}) => at(x, y, 1, f(`M${-w / 2 + 3} ${-h / 2 + 4}H${w / 2 + 3}V${h / 2 + 4}H${-w / 2 + 3}Z`, K, 0.22) + f(`M${-w / 2} ${-h / 2}H${w / 2 - 12}L${w / 2} ${-h / 2 + 12}V${h / 2}H${-w / 2}Z`, PAPER[0]) + f(`M${w / 2 - 12} ${-h / 2}L${w / 2} ${-h / 2 + 12}H${w / 2 - 12}Z`, PAPER[2]) + lines.map((t, i) => serif(t, 0, (top ?? -((lines.length - 1) * gap) / 2 + size * 0.32) + i * gap, i || lines.length === 1 ? size : size * 1.060, '#2c2a26', i ? '' : ' font-weight="700"')).join('') + (seal ? wax(w / 2 - 14, h / 2 - 12, 0.9) : ''), ` rotate(${r})`);
const banner = (h = 40, s = 1) => at(0, 0, s, l(`M0 0V${-h}`, OAK[2], 2) + f(`M0 ${-h}H30V${-h + 25}L22 ${-h + 22}L15 ${-h + 25}L8 ${-h + 22}L0 ${-h + 25}Z`, PAPER[0]) + wax(15, -h + 11, 0.85));
const who = (x, y, s, sk, c, hair, { dress, arm } = {}) => at(x, y, s, (dress ? f('M-12 0Q-10 -20 -6 -28L-7 -37Q0 -42 7 -37L6 -28Q10 -20 12 0Z', c) : l('M-4 0V-16M4 0V-16', '#2b2a2c', 5) + f('M-9 -13L-8 -36Q0 -42 8 -36L9 -13Z', c)) + dot(0, -46, 6.500, sk) + dot(-2.500, -46, 0.900, K) + dot(2.500, -46, 0.900, K) + f('M-7 -46Q-8 -55 0 -55Q8 -55 7 -46Q4 -51 0 -51Q-4 -51 -7 -46Z', hair) + (arm ? l('M7 -34L17 -30', c, 4) : ''));
const bram = (x, y, s) => at(x, y, s, f('M-9 0L-10 -26Q-8 -38 0 -38Q9 -38 10 -26L9 0Z', '#4a5f7a') + dot(0, -44, 6.500, '#d9a98a') + dot(-2.500, -45, 0.900, K) + dot(2.500, -45, 0.900, K) + f('M-7 -48L-8 -57L-3 -53L0 -60L3 -53L8 -57L7 -48Z', '#e2ad4b'));
/** A block of drawers, n by m. open: which ones have been left out. */
function cabinet(x, y, w, h, n, m, { lit, open = [] } = {}) {
  let o = box(x, y - h, w, h, OAK[1]) + box(x + w * 0.72, y - h, w * 0.28, h, OAK[2], 0.75); const a = w / n, b = h / m;
  for (let j = 0; j < m; j++) for (let i = 0; i < n; i++) { const X = x + i * a, Y = y - h + j * b, sh = i >= n * 0.7, on = lit && (i * 5 + j * 3) % 7 < 2; o += box(X + 1, Y + 1, a - 2, b - 2, on ? GLOW : sh ? OAK[1] : OAK[0]) + box(X + a * 0.3, Y + b * 0.22, a * 0.4, b * 0.24, on ? '#fff3cf' : PAPER[sh ? 1 : 0]) + box(X + a * 0.36, Y + b * 0.62, a * 0.28, Math.max(1, b * 0.12), BRASS[sh ? 1 : 0]); }
  for (const [i, j] of open) { const X = x + i * a, Y = y - h + j * b; o += f(`M${X - 1.500} ${Y + b * 0.2}L${X + 1} ${Y - b * 0.35}L${X + a * 0.4} ${Y - b * 0.1}L${X + a * 0.7} ${Y - b * 0.5}L${X + a + 1} ${Y + b * 0.2}Z`, PAPER[0]) + box(X - 2, Y + b * 0.15, a + 4, b, OAK[0]) + box(X + a * 0.28, Y + b * 0.4, a * 0.44, b * 0.24, PAPER[0]) + box(X + a * 0.36, Y + b * 0.78, a * 0.28, Math.max(1, b * 0.12), BRASS[0]) + f(`M${X - 2} ${Y + b * 1.150}H${X + a + 2}L${X + a} ${Y + b * 1.500}H${X}Z`, K, 0.3); }
  return o + box(x - 2, y - h - 3, w + 4, 4, OAK[0]) + box(x + w * 0.72, y - h - 3, w * 0.28 + 2, 4, OAK[1]);
}
/** The Notary: a castle you can pull out and look something up in. k = 0 (one cabinet and a door) … 1. */
function notary(k = 1, lit = false) {
  let o = '<ellipse cx="0" cy="4" rx="104" ry="8" fill="#1c2417" opacity=".38"/>';
  if (k > 0.65) o += cabinet(-94, 0, 26, 62, 3, 7, { lit, open: [[0, 2]] }) + stamp(-81, -64, 0.9) + cabinet(68, 0, 26, 74, 3, 8, { lit, open: [[2, 3]] }) + stamp(81, -76, 0.9);
  if (k > 0.3) o += cabinet(-68, 2, 36, 88, 4, 9, { lit, open: [[1, 3], [3, 6]] }) + stamp(-50, -88, 1.150) + cabinet(32, 2, 36, 100, 4, 10, { lit, open: [[2, 2], [0, 6]] }) + stamp(50, -100, 1.150);
  o += cabinet(-32, 4, 64, 116, 6, 11, { lit, open: [[1, 1], [4, 3], [0, 6]] }) + stamp(0, -114, 2.050);
  o += f('M-13 4V-22Q0 -36 13 -22V4Z', PAPER[1]) + f('M-10 4V-20Q0 -31 10 -20V4Z', lit ? GLOW : OAK[2]) + l('M0 -27V4', lit ? BRASS[1] : K, 1.200) + wax(0, -39, 0.9);
  if (k > 0.65) o += l('M-32 -72L-39 -60M32 -86L25 -70', OAK[2], 2) + l('M-28 -66L-22 4M-22 -66L-16 4M-28 -58h6M-27 -48h6M-26 -38h6M-25 -28h6M-24 -18h6M-23 -8h6', BRASS[1], 1.300) + at(-100, 2, 0.6, banner(40));
  return at(0, 0, 0.8, o);
}
const sign = (x, y, s, t, r = 0) => at(x, y, s, l('M0 0V-26', OAK[1], 3) + box(-23, -45, 46, 22, PAPER[1]) + box(-21, -43, 42, 18, PAPER[0]) + t.map((q, i) => serif(q, 0, (t.length > 1 ? -36 : -31) + i * 8, 7.500)).join(''), ` rotate(${r})`);
/** Fields drawn with a ruler. */
const plain = (w, y, h) => { let o = box(0, y, w, h, FIELD[1]); const v = w * 0.52; for (let j = 0; j < 4; j++) { const a = y + h * (j / 4) ** 1.500, b = y + h * ((j + 1) / 4) ** 1.500; for (let i = -7; i < 8; i++) { const q = (n, Y) => (v + n * w * 0.13 * (0.6 + 1.500 * ((Y - y) / h))).toFixed(1); if ((i + j * 2 + 20) % 3) o += f(`M${q(i, a)} ${a}H${q(i + 1, a)}L${q(i + 1, b)} ${b}H${q(i, b)}Z`, [FIELD[0], FIELD[1], '#c9bd84', FIELD[2]][(i * 3 + j + 30) % 4]); o += l(`M${q(i, a)} ${a}L${q(i, b)} ${b}`, FIELD[3], 1.100, 0.65); } o += l(`M0 ${b}H${w}`, FIELD[3], 1.200, 0.65); } return o; };
const sky = (w, h, seed = 4) => bands(w, h, ['#9db2bf', '#c8d2cd', '#efe6cc'], seed);
const scraps = (w, n, seed = 5) => { const R = rng(seed); return Array.from({ length: n }, () => at(R() * w, R() * 130, 0.7 + R() * 0.7, f('M-6 -3Q0 -6 6 -3L5 4Q-1 1 -6 4Z', PAPER[0]) + l('M-3 -1Q0 -2 3 -1M-3 1Q0 0 3 1', PAPER[2], 0.700), ` rotate(${Math.round(R() * 80 - 40)})`)).join(''); };
const wall = (w, h, seed = 0) => { let o = box(0, 0, w, h, OAK[2]); for (let j = 0; j * 22 < h; j++) for (let i = 0; i * 34 < w; i++) { const d = (i * 7 + j * 5 + seed) % 6 === 0; o += box(i * 34 + 2, j * 22 + 2, 30, 18, d ? OAK[1] : '#7f6040') + box(i * 34 + 9, j * 22 + 5, 16, 6, PAPER[1]) + box(i * 34 + 12, j * 22 + 14, 10, 2, BRASS[1]); } return o; };
const cool = ['#33415c', '#5b6b80', '#a9ac9f'], dim = ['#1d2536', '#354157', '#5d6473'];

const QUILLON = (panel) => {
  const W = 360, H = 200, h2 = 172, wide = (...p) => panel(W, ...p), half = (...p) => panel(h2, ...p);
  const hall = (w, seed = 2) => wall(w, H, seed) + box(0, 0, w, H, '#1b2233', 0.52);
  const pond = (w, y, c = ICE) => f(`M-4 204V${y + 14}Q${w * 0.2} ${y} ${w * 0.5} ${y}T${w + 4} ${y + 12}V204Z`, c[1]) + f(`M${w * 0.12} ${y + 18}Q${w * 0.3} ${y + 6} ${w * 0.55} ${y + 8}L${w * 0.4} ${y + 24}Z`, c[0], 0.8) + l(`M${w * 0.1} ${y + 44}l${w * 0.2} -8M${w * 0.55} ${y + 32}l${w * 0.25} 6M${w * 0.3} ${y + 58}l${w * 0.16} -4`, c[0], 1.500);
  return [
    { id: 'q-open', at: 13001, title: 'Quillon', opening: true, page: [
      { cap: 'Quillon was very tidy. The first tree had a label on it. The label said that it was a tree.', draw: () => wide(sky(W, H), box(0, 116, W, 8, FIELD[2]), plain(W, 122, 82), at(196, 132, 0.62, notary(1)), at(58, 188, 1.500, f('M-5 0L-3 -34H4L6 0Z', OAK[1]) + f('M-24 -34V-78Q0 -90 24 -78V-34Q0 -28 -24 -34Z', FIELD[2]) + f('M8 -83Q18 -82 24 -78V-34Q16 -31 8 -31Z', FIELD[3]) + box(-13, -26, 26, 11, PAPER[0]) + serif('TREE', 0, -17.500, 8, '#2c2a26', ' font-weight="700"')), sign(312, 170, 0.9, ['Field 9'], 2), sign(262, 150, 0.6, ['Field 8']), bram(126, 192, 1), scraps(W, 13)) },
      { half: 1, cap: 'He\'d been whistling. He stopped.', draw: () => half(sky(h2, H, 8), box(0, 150, h2, 54, FIELD[1]), l('M0 168H172M34 150L18 204M120 150L140 204', FIELD[3], 1.300, 0.6), sign(86, 178, 2.600, ['No whistling', '(see form 6)'], -2), scraps(h2, 6, 9)) },
      { half: 1, say: 'You aren\'t here yet. There\'s a form for that.', who: 'A lawyer', draw: () => half(sky(h2, H, 11), face(LAWYER, 8, 32, 156)) },
      { cap: 'The army of Quillon serves papers first, and then it charges. Bram had been sued twice before he\'d got his boots dry.', draw: () => wide(sky(W, H, 13), box(0, 128, W, 76, FIELD[1]), l('M0 146H360M0 172H360', FIELD[3], 1.200, 0.6), [0, 1, 2, 3].map((i) => at(54 + i * 62, 190 - (i % 2) * 8, 1.500, l('M-5 -2L-10 -16L-1 -26M7 -2L10 -16L2 -26', INKB[2], 5) + f('M-9 -22L-8 -48Q0 -53 8 -48L9 -22Z', INKB[0]) + f('M0 -51Q6 -51 8 -48L9 -22H1Z', '#a9b3b8') + dot(1, -58, 6.500, ['#c79068', '#e6bd9c', '#84543a', '#d9a882'][i]) + f('M-6 -58Q-8 -69 1 -69Q10 -68 9 -60L4 -63Z', '#a9b3b8') + dot(4, -58, 1, K) + l('M6 -44L17 -48', '#6c777e', 4) + box(14, -60, 14, 17, PAPER[0]) + l('M17 -56h8M17 -53h8M17 -50h5', INKB[0], 1))).join(''), bram(326, 190, 1.250), sheet(300, 70, 60, 74, ['WRIT', 'Boots,', 'muddy.'], 12, { size: 10, seal: 1, top: -18, gap: 14 })) }] },
    { id: 'q-soup', at: 13200, title: 'Second helpings', page: [
      { half: 1, say: 'Reason for visit?', who: 'Queen Hester', draw: () => half(hall(h2, 1), face(HESTER, 8, 32, 156)) },
      { half: 1, say: 'I saw the smoke, and I thought there might be soup.', who: 'Bram', draw: () => half(hall(h2, 3), bust(11, 'idle', 8, 30, 156)) },
      { cap: 'There was soup. A second bowl took two signatures and a reason. He put, still hungry. It was refused. He put, hungry again, and they brought it straight away.', draw: () => wide(bands(W, H, ['#6b5036', '#8a6b4a', '#a98a62'], 4), box(0, 150, W, 54, OAK[1]), box(0, 150, W, 5, OAK[0]), at(92, 146, 2.200, f('M-28 -14Q-26 8 0 8Q26 8 28 -14Z', PAPER[1]) + f('M8 -14H28Q26 8 0 8Q14 2 8 -14Z', PAPER[2]) + '<ellipse cx="0" cy="-14" rx="28" ry="6" fill="#c07a3c"/>' + dot(-9, -15, 2.500, FIELD[1]) + dot(6, -13, 2.500, '#d9a24a') + l('M-6 -24q-4 -6 0 -11t0 -10M7 -24q-4 -6 0 -11', '#fff', 1.800, 0.55)), sheet(206, 96, 92, 98, ['SOUP, SECOND', 'Reason:', 'still hungry', ''], -5, { size: 11, gap: 18, top: -28 }), at(208, 134, 0.9, `<rect x="-37" y="-11" width="74" height="21" fill="none" stroke="${WAX[0]}" stroke-width="2.400"/>` + serif('REFUSED', 0, 5, 14, WAX[0], ' font-weight="700"'), ' rotate(-13)'), sheet(300, 100, 80, 92, ['SOUP, SECOND', 'Reason:', 'hungry again'], 6, { size: 9.500, gap: 17, top: -26, seal: 1 }), stamp(330, 172, 1.500, 8)) },
      { half: 1, say: 'You\'re lucky, sir. You used to have to apply to be early.', who: 'Mr Pym, the clerk', draw: () => half(hall(h2, 5), face(PYM, 8, 32, 156, true)) },
      { half: 1, cap: 'You could be cross on Thursdays.', draw: () => half(hall(h2, 2), sheet(86, 100, 128, 138, ['CROSS, being', 'Thursdays, two', 'till four.', 'Doors may be', 'slammed (one).'], -3, { size: 14, gap: 21, top: -36, seal: 1 })) },
      { cap: 'There was a window for everything. The queue at the last one didn\'t talk. The sign said Grief, and underneath it said, up to nine days.', draw: () => wide(hall(W, 7), box(0, 172, W, 32, OAK[2]), box(224, 40, 112, 100, OAK[0]), box(232, 62, 96, 70, GLOW, 0.85), at(280, 134, 1.300, f('M-14 0L-12 -14Q0 -22 12 -14L14 0Z', INKB[1]) + dot(0, -24, 7, '#e6bd9c') + l('M-6 -27Q-8 -20 -7 -18M6 -27Q8 -20 7 -18', '#f3f0e6', 2.500)), box(218, 132, 124, 9, OAK[1]), box(238, 24, 84, 30, PAPER[0]), serif('GRIEF', 280, 38, 13, '#2c2a26', ' font-weight="700"'), serif('up to nine days', 280, 49, 9), [[190, '#6b5036', '#8c8b88', 1], [146, '#4f5a4a', '#3b2a22'], [102, '#3a3f52', '#a3522c', 1], [58, '#5b3f3c', '#2c2829'], [18, '#43513f', '#e8e3d6', 1]].map(([x, c, q, d], i) => who(x, 190, 1.450, ['#c79068', '#84543a', '#e6bd9c', '#a97350', '#d9a882'][i], c, q, { dress: d })).join('')) }] },
    { id: 'q-wall', at: 13400, title: 'If it\'s written down', page: [
      { say: 'Everything that\'s ever hurt anybody here is in this wall. We read it, we make a rule, and it doesn\'t happen again.', who: 'Queen Hester', draw: () => wide(wall(W, H, 3), box(0, 0, W, H, '#1b2233', 0.32), l('M250 204L286 -4M276 204L312 -4', BRASS[1], 4), l(Array.from({ length: 9 }, (_, i) => `M${254 + i * 4} ${180 - i * 23}h26`).join(''), BRASS[1], 3), at(226, 194, 1.300, who(0, 0, 1, '#e6bd9c', OAK[0], '#f3f0e6', { arm: 1 })), face(HESTER, 20, 28, 144)) },
      { half: 1, say: 'And does it work?', who: 'Bram', draw: () => half(hall(h2, 4), bust(11, 'think', 8, 30, 156)) },
      { half: 1, say: 'Nobody\'s fallen off a ladder in eleven years.', who: 'Queen Hester', draw: () => half(hall(h2, 1), face(HESTER, 8, 32, 156)) },
      { cap: 'There were nine hundred pages on ladders. Nobody went up them any more. There were a lot of apples in the tops of the trees.', draw: () => wide(sky(W, H, 21), box(0, 158, W, 46, FIELD[1]), l('M0 176H360', FIELD[3], 1.200, 0.6), [[74, 1.050], [196, 1.150], [310, 1]].map(([x, s]) => at(x, 184, s, f('M-7 0Q-4 -26 -6 -48H7Q4 -26 9 0Z', OAK[1]) + f('M-48 -58Q-58 -98 -22 -112Q4 -130 28 -112Q58 -98 48 -58Q24 -40 0 -46Q-26 -40 -48 -58Z', FIELD[2]) + f('M20 -116Q58 -98 48 -58Q30 -44 10 -45Q36 -78 20 -116Z', FIELD[3]) + [[-22, -98], [-4, -110], [14, -100], [30, -92], [-34, -86], [4, -92]].map(([a, b]) => dot(a, b, 4.500, WAX[0]) + dot(a - 1.200, b - 1.500, 1.300, '#dd8a6c')).join(''))).join(''), who(136, 194, 1.200, '#c79068', '#6b5036', '#3b2a22'), who(252, 194, 1.200, '#84543a', '#8c4a3a', '#2c2829', { dress: 1 }), at(20, 196, 1, l('M0 0L6 -40M14 0L20 -40M2 -10h14M3 -20h14M5 -30h14', OAK[0], 2.600) + box(-7, -34, 36, 14, PAPER[0]) + serif('Form 31', 11, -24, 8.500))) }] },
    { id: 'q-page', at: 13600, title: 'Page 4,112', page: [
      { cap: 'It was a cold night, so he looked up ice. It said, Ice, thin. See page 4,112.', draw: () => wide(bands(W, H, dim, 5), dot(178, 108, 104, GLOW, 0.15), box(40, 156, 280, 8, OAK[0]), box(40, 164, 280, 40, OAK[2]), at(180, 156, 1, f('M-92 0Q-50 -14 0 -2Q50 -14 92 0V-14Q50 -30 0 -16Q-50 -30 -92 -14Z', PAPER[1]) + f('M0 -16Q50 -30 92 -14V-10Q50 -26 0 -12Z', PAPER[0]) + f('M-92 -14Q-50 -30 0 -16V-12Q-50 -26 -92 -10Z', PAPER[0]) + l('M-76 -19Q-44 -26 -14 -18M14 -18Q44 -26 76 -19', INKB[0], 1.200)), at(180, 146, 1.800, f('M-15 0L-13 -26Q-9 -36 0 -36Q9 -36 13 -26L15 0Z', '#4a5f7a') + f('M2 -36Q9 -36 13 -26L15 0H6Z', '#38495f') + dot(0, -45, 8, '#d9a98a') + l('M-5 -43h3M2 -43h3', K, 1.200) + f('M-8 -50L-9 -60L-3 -55L0 -63L3 -55L9 -60L8 -50Z', '#e2ad4b')), at(286, 156, 1.200, candle(1)), stamp(78, 156, 1.100)) },
      { half: 1, cap: 'There was a 4,111. There was a 4,113.', draw: () => half(bands(h2, H, dim, 7), f('M-6 60Q40 40 84 58V190Q40 172 -6 190Z', PAPER[0]), f('M88 58Q132 40 178 60V190Q132 172 88 190Z', PAPER[0]), f('M84 58L88 58V190H84Z', OAK[2]), l('M8 82Q40 70 72 80M8 98Q40 86 72 96M8 114Q40 102 72 112M8 130Q36 120 56 126M102 80Q132 70 164 82M102 96Q132 86 164 98M102 112Q132 102 164 114', PAPER[2], 2.400), serif('4,111', 34, 168, 17), serif('4,113', 140, 168, 17), f('M84 62L89 66L84 84L90 104L85 128L89 150L85 186L88 188V58H84Z', PAPER[1])) },
      { half: 1, say: 'It hasn\'t gone missing, sir. It was never handed in.', who: 'Mr Pym', draw: () => half(bands(h2, H, dim, 9), dot(86, 100, 80, GLOW, 0.13), face({ ...PYM, eyes: 'tired' }, 8, 32, 156, true)) },
      { cap: 'There was a pond behind the Notary. It had a fence round it, and there was a fence round the fence. It was the only place in Quillon with no sign.', draw: () => wide(bands(W, H, NIGHT, 11), moon(300, 38, 12), box(0, 118, W, 90, '#39463f'), at(66, 124, 0.5, notary(1, true)), `<ellipse cx="206" cy="152" rx="92" ry="19" fill="${ICE[2]}"/><ellipse cx="190" cy="148" rx="54" ry="9" fill="${ICE[1]}" opacity=".6"/>`, l('M100 134H312M100 142H312', OAK[1], 1.600), l(Array.from({ length: 18 }, (_, i) => `M${102 + i * 12.300} 148V126`).join(''), OAK[1], 2.200), l('M76 172H340M76 184H340', OAK[0], 2.600), l(Array.from({ length: 15 }, (_, i) => `M${78 + i * 18.500} 194V160`).join(''), OAK[0], 3.600), bram(34, 194, 1.200)) }] },
    { id: 'q-ice', at: 13800, title: 'What it doesn\'t say', page: [
      { half: 1, say: 'There were two of them. The little one was Nan. She whistled. Morning till night, sir. It drove everybody up the wall.', who: 'Mr Pym', draw: () => half(bands(h2, H, dim, 13), dot(86, 100, 80, GLOW, 0.13), face(PYM, 8, 32, 156, true)) },
      { half: 1, cap: 'She was seven.', draw: () => half(bands(h2, H, ['#b9c9cf', '#dfe3da', '#f1ead2'], 13), face(NAN, 14, 38, 144), l('M134 104q9 -5 8 5M146 88q12 -6 10 8', INKB[0], 2.200), dot(140, 112, 3.600, INKB[0]), dot(153, 98, 3.600, INKB[0])) },
      { say: 'She asked me if she could go out on the ice. I was reading. I said yes. I didn\'t look up.', who: 'Queen Hester', draw: () => wide(bands(W, H, ['#7d6a58', '#a08a70', '#c4b08e'], 15), box(0, 172, W, 32, OAK[1]), box(116, 32, 86, 74, ICE[0]), f('M116 84Q160 72 202 86V106H116Z', ICE[1]), l('M159 32V106M116 69H202', OAK[2], 4), l('M116 32H202V106H116Z', OAK[2], 5), at(78, 186, 1.950, f('M-20 0V-52Q-18 -60 -10 -60V-22H16V0H10V-14H-12V0Z', OAK[2]) + f('M-9 -20Q-10 -44 0 -44Q9 -44 9 -28L22 -20L21 -2H15L13 -13H-6Z', INKB[0]) + dot(2, -51, 6.500, '#a97350') + f('M-5 -49Q-7 -60 3 -60Q11 -59 9 -52Q4 -56 0 -54Q-2 -50 -3 -44Q-7 -44 -5 -49Z', '#40291a') + l('M4 -52h3', K, 1.100) + l('M3 -38L16 -32', INKB[1], 4) + f('M12 -36L24 -42L26 -30L15 -25Z', WAX[0]) + f('M14 -36L24 -41L25 -32L16 -27Z', PAPER[0])), box(258, 34, 74, 146, ICE[0]), f('M258 128Q296 116 332 130V180H258Z', '#f7f8f5'), l('M258 180V34H332V180', OAK[2], 5), at(292, 186, 1.350, f('M-13 0Q-10 -20 -6 -28L-7 -37Q0 -42 7 -37L6 -28Q10 -20 13 0Z', WAX[0]) + f('M1 -40Q5 -40 7 -37L6 -28Q10 -20 13 0H5Z', WAX[1]) + dot(0, -46, 6.500, '#a97350') + dot(-4, -46, 0.900, K) + dot(0, -46, 0.900, K) + f('M-7 -46Q-8 -55 0 -55Q8 -55 7 -46Q12 -40 10 -30Q6 -34 5 -44Q4 -51 0 -51Q-4 -51 -7 -46Z', '#40291a') + l('M-7 -34L-13 -22', WAX[0], 4) + l('M-13 -22L-16 -14M-13 -22L-10 -14', OAK[2], 1.200) + l('M-20 -12h8M-13 -12h8', '#6c777e', 2)), f('M202 40L236 172H150L160 106Z', '#fff3cf', 0.18)) },
      { half: 1, say: 'Now everybody has to ask. And somebody has to look up.', who: 'Queen Hester', draw: () => half(bands(h2, H, dim, 17), face({ ...HESTER, brow: undefined, eyes: 'tired' }, 8, 32, 156)) },
      { half: 1, cap: 'She\'d tried to write it every winter. The first line asks who did it.', draw: () => half(bands(h2, H, dim, 19), dot(80, 100, 90, GLOW, 0.13), sheet(82, 104, 118, 136, ['4,112', 'Done by:', '', '', ''], -4, { size: 15, gap: 24, top: -42 }), l('M38 124l24 -2M34 152l84 -7', PAPER[2], 1.600), l('M70 119q7 -8 9 0', INKB[0], 2.200), f('M178 208V170Q150 150 128 146L104 136Q96 138 104 146L118 154Q116 164 128 174Q140 188 150 208Z', '#a97350'), l('M104 142L84 120', INKB[2], 3), f('M104 142L118 92Q132 74 132 96Q124 124 109 145Z', PAPER[0])) }] },
    { id: 'q-form', at: 14000, title: 'Form 9', page: [
      { cap: 'He stood in the queue at the last window until it was his turn. It took all night. Nobody pushed in. Then he went upstairs and put the form on her desk.', draw: () => wide(hall(W, 9), dot(150, 96, 96, GLOW, 0.14), box(20, 146, 230, 10, OAK[0]), box(34, 156, 200, 50, OAK[1]), at(116, 148, 1.750, f('M-14 0L-12 -26Q-8 -36 0 -36Q8 -36 12 -26L14 0Z', INKB[0]) + f('M2 -36Q8 -36 12 -26L14 0H6Z', INKB[1]) + dot(0, -45, 7.500, '#a97350') + f('M-8 -44Q-10 -57 0 -60Q12 -60 8 -44Q6 -51 0 -51Q-6 -51 -8 -44Z', '#8c8b88') + l('M-4 -43h2.500M2 -43h2.500', K, 1.100)), at(48, 146, 1.100, candle(1)), at(192, 142, 1, f('M-26 2L-18 -8H24L28 2Z', PAPER[0]) + l('M-12 -4H16M-14 -1H8', INKB[0], 1)), bram(290, 194, 2.050), l('M272 126L226 136', '#4a5f7a', 11), dot(222, 137, 6, '#d9a98a')) },
      { half: 1, say: 'It says up to nine days. You\'ve done forty years, and you never applied.', who: 'Bram', draw: () => half(hall(h2, 4), bust(11, 'think', 8, 30, 156)) },
      { half: 1, say: 'What do I put for the reason?', who: 'Queen Hester', draw: () => half(hall(h2, 1), face({ ...HESTER, brow: undefined, eyes: 'wide' }, 8, 32, 156)) },
      { cap: 'It took her until it was light. It was a short page. Mr Pym read it, and took off his glasses, and stamped it himself.', draw: () => wide(bands(W, H, ['#8a7458', '#b39c78', '#d9c69d'], 23), sheet(166, 100, 262, 168, ['4,112', 'Nan Quill, aged seven.', 'She asked, and I said yes.', 'I was reading. It was a nice day.', 'It was an accident.'], -2, { size: 16, gap: 28, top: -50 }), at(306, 116, 2.500, stamp(0, 0, 1, 14)), at(258, 168, 0.86, `<rect x="-44" y="-13" width="88" height="25" fill="none" stroke="${WAX[0]}" stroke-width="2.600"/>` + serif('GRANTED', 0, 5.500, 16, WAX[0], ' font-weight="700"'), ' rotate(-8)')) },
      { half: 1, cap: 'By the afternoon there was only one fence, and it had a gate in it.', draw: () => half(bands(h2, H, ['#a9bcc6', '#d3dbd6', '#f3e9cd'], 25), pond(h2, 128), l('M0 150H46M0 166H46M126 150H172M126 166H172', OAK[0], 3.600), l('M8 178V138M26 178V138M46 184V132M126 184V132M146 178V138M164 178V138', OAK[0], 5), l('M126 146L92 154M126 164L92 174M92 146V182M126 148L92 172', OAK[1], 3.600), who(66, 194, 1.650, '#a97350', INKB[0], '#8c8b88', { dress: 1 })) },
      { half: 1, say: 'Somebody should look up form 6.', who: 'Queen Hester', draw: () => half(bands(h2, H, ['#a9bcc6', '#d3dbd6', '#f3e9cd'], 27), face({ ...HESTER, brow: 'sly' }, 8, 32, 156), scraps(h2, 7, 15)) },
      { cap: 'They were out of practice. It was a terrible noise. She asked them to do it again.', draw: () => wide(bands(W, H, ['#a9bcc6', '#d3dbd6', '#f3e9cd'], 29), at(310, 126, 0.42, notary(1)), box(0, 122, W, 12, FIELD[2]), pond(W, 128), [[40, 168, '#c79068', '#6b5036', '#3b2a22'], [92, 184, '#e6bd9c', INKB[0], '#a3522c', 1], [146, 166, '#84543a', '#8c4a3a', '#2c2829'], [204, 186, '#d9a882', FIELD[3], '#e8e3d6', 1], [258, 170, '#a97350', BRASS[1], '#40291a'], [318, 186, '#e6bd9c', OAK[0], '#f3f0e6']].map(([x, y, sk, c, q, d], i) => who(x, y, 1.150, sk, c, q, { dress: d }) + dot(x, y - 48.500, 2, WAX[1]) + at(x + 16, y - 62, 0.9, l('M3 0V-14L11 -17V-3', INKB[1], 2) + `<ellipse cx="0" cy="0" rx="4" ry="3" fill="${INKB[1]}"/><ellipse cx="8" cy="-3" rx="4" ry="3" fill="${INKB[1]}"/>`, ` rotate(${i * 9 - 20})`)).join(''), scraps(W, 10, 19)) },
      { move: 1, say: 'This was in Lost Property before there was a Lost Property. Nobody\'s ever signed for it. Just your initials, please. Oh, never mind. Take it.', who: 'Queen Hester', draw: () => wide(hall(W, 2), face({ ...HESTER, brow: undefined }, 8, 26, 144), sheet(262, 98, 156, 112, ['', '7. Qe2', ''], 4, { size: 36, gap: 34, top: -22, seal: 1 }), at(200, 48, 1, l('M0 0Q-10 -10 -20 -4', OAK[0], 1.500) + f('M-42 -12H-20V4H-42L-48 -4Z', PAPER[1]) + serif('lost', -31, -1, 8)), l('M160 210L192 150', '#25344f', 14) + l('M190 154L199 138', '#a97350', 9)) }] },
  ];
};

/** The plain on an ordinary Tuesday, properly dated. */
const day = (id, night, light, skies, far, ground) => ({ id: `ledger-${id}`, kind: 'ledger', air: 'ledger', night, light, sky: skies, far, ground, bed: night ? '#1a202a' : '#565342', rim: night ? '#0f131b' : '#343226' });
const WORLDS = [
  day('open', false, [308, 82, 15, '#fff6de'], ['#8ea6b6', '#c0cdc9', '#ece2c6'], ['#93a08a', '#738268'], ['#a4ae80', '#839168', '#5f7052', '#43523e']),
  day('stubble', false, [92, 90, 16, '#fff0c6'], ['#9aa9ab', '#cdcab0', '#efdca6'], ['#a59c78', '#847d60'], ['#c0ad72', '#9c8b5c', '#736848', '#4d4835']),
  day('ink', false, [286, 98, 16, '#eef0ee'], ['#5f7187', '#92a1ad', '#ccccc2'], ['#74828a', '#596771'], ['#7f8b74', '#637060', '#4a564d', '#343e3b']),
  day('close', false, [98, 142, 23, '#ffc49a'], ['#4a5069', '#96808a', '#e0ac82'], ['#6c6670', '#4f4d5a'], ['#7a7258', '#5d5849', '#444239', '#2f2f2b']),
  day('night', true, [306, 70, 13, '#eef0ea'], ['#0f1624', '#243048', '#4d5a6e'], ['#253040', '#1e2733'], ['#354038', '#29332f', '#1e2628', '#151b1e']),
];
const shadow = (w) => `<ellipse cx="${w * 0.35}" cy="0" rx="${w}" ry="${w * 0.17}" fill="#000" opacity=".22"/>`;
const clipped = `${shadow(16)}<path d="M-3 0V-14H4V0Z" fill="#6b5036"/><path d="M-15 -12V-46H9V-12Z" fill="#7f9060"/><path d="M9 -12V-46L16 -50V-17Z" fill="#475740"/><path d="M-15 -46L-7 -50H16L9 -46Z" fill="#a4b27c"/><path d="M-10 -36h5M0 -28h5M-8 -22h5M1 -39h4" stroke="#a4b27c" stroke-width="2" stroke-linecap="round"/><path d="M-8 -9H9V-2H-8Z" fill="#f3ecd8"/><path d="M-5 -5.500H6" stroke="#25344f" stroke-width="1.500"/>`;
const postSign = `<!--rock-->${shadow(12)}<path d="M-2 0V-24H2V0Z" fill="#6b5036"/><path d="M-15 -42H15V-22H-15Z" fill="#d8ccab"/><path d="M-13 -40H13V-24H-13Z" fill="#f3ecd8"/><path d="M-9 -36H9M-9 -32H7M-9 -28H2" stroke="#25344f" stroke-width="1.500"/><circle cx="8" cy="-27.500" r="2.800" fill="#a8352e"/>`;
const drawers = `<!--rock-->${shadow(15)}<path d="M-14 0V-36H9V0Z" fill="#6b5036"/><path d="M9 0V-36L16 -39V-3Z" fill="#443327"/><path d="M-14 -36L-7 -39H16L9 -36Z" fill="#97754f"/><path d="M-12 -34H7V-24H-12ZM-12 -11H7V-2H-12Z" fill="#97754f"/><path d="M-13 -26L-10 -31L-4 -28L1 -32L8 -26Z" fill="#f3ecd8"/><path d="M-15 -24H9V-13H-15Z" fill="#a98660"/><path d="M-6 -32H1V-29H-6ZM-6 -21H0V-18H-6ZM-6 -9H1V-6H-6Z" fill="#f3ecd8"/><path d="M-5 -15.500H-1" stroke="#cfa74e" stroke-width="1.600"/>`;
const inkwell = `<!--rock-->${shadow(12)}<path d="M-12 0Q-14 -14 -6 -17H6Q14 -14 12 0Z" fill="#3a4d70"/><path d="M2 -17H6Q14 -14 12 0H5Q8 -10 2 -17Z" fill="#25344f"/><path d="M-7 -21H7V-17H-7Z" fill="#cfa74e"/><path d="M0 -20L12 -46" stroke="#d8ccab" stroke-width="1.700"/><path d="M4 -29Q2 -46 18 -60Q22 -44 9 -28Z" fill="#f3ecd8"/><path d="M9 -28Q22 -44 18 -60Q14 -44 6 -30Z" fill="#d8ccab"/><path d="M-8 -10Q-7 -13 -4 -14" stroke="#7f9fb2" stroke-width="1.800" fill="none" stroke-linecap="round"/>`;
const stile = `<!--rock-->${shadow(20)}<path d="M-20 0V-20H-16V0ZM-2 0V-20H2V0ZM16 0V-20H20V0Z" fill="#6b5036"/><path d="M-23 -17H23V-13H-23ZM-23 -9H23V-5H-23Z" fill="#97754f"/><path d="M-7 -19H8V-7H-7Z" fill="#f3ecd8"/><path d="M-4 -15.500H5M-4 -12.500H5M-4 -9.500H1" stroke="#25344f" stroke-width="1.200"/>`;
const scare = `<!--rock-->${shadow(12)}<path d="M-1.500 0V-34H1.500V0Z" fill="#6b5036"/><path d="M-18 -30H18V-27H-18Z" fill="#6b5036"/><path d="M-10 -33H10L8 -11H-8Z" fill="#3a4d70"/><path d="M2 -33H10L8 -11H3Z" fill="#25344f"/><path d="M-19 -31H-10V-24H-19ZM10 -31H19V-24H10Z" fill="#3a4d70"/><circle cx="0" cy="-41" r="7" fill="#d8ccab"/><path d="M-11 -45Q0 -49 11 -45L7 -47L5 -55H-5L-7 -47Z" fill="#443327"/><path d="M-3 -42v2M3 -42v2M-3 -37h6" stroke="#25344f" stroke-width="1.300"/><path d="M-5 -28H4V-19H-5Z" fill="#f3ecd8"/><path d="M-3 -25H2M-3 -22H1" stroke="#a8352e" stroke-width="1.200"/>`;
const PROPS = [[clipped, 15, 50, 9], [postSign, 14, 42, 6], [drawers, 15, 40, 4], [inkwell, 13, 58, 3], [stile, 21, 22, 6], [scare, 17, 56, 3]];
const HORIZON = 'M-10 230V174H46V170H128V174H214V168H292V173H410V240H-10Z'; // the hills have been put straight
const beyond = (a, b) => `<path d="M-10 178H410V182H-10ZM-10 188H410V191H-10Z" fill="${b}" opacity=".5"/><path d="M20 170V160H26V170ZM36 170V160H42V170ZM52 170V160H58V170ZM68 170V160H74V170ZM300 173V163H306V173ZM316 173V163H322V173ZM332 173V163H338V173ZM348 173V163H354V173ZM364 173V163H370V173Z" fill="${b}"/><path d="M96 170V132H118V170Z" fill="${b}"/><path d="M100 138h6v4h-6ZM109 138h6v4h-6ZM100 146h6v4h-6ZM109 146h6v4h-6ZM100 154h6v4h-6ZM109 154h6v4h-6Z" fill="${a}"/><path d="M102 132q3 -5 2 -9h6q-1 4 2 9Z" fill="${b}"/><ellipse cx="107" cy="120" rx="6" ry="5" fill="${b}"/>`;
const P = (s) => s.trim().split('\n').map((x) => x.split(' | '));
const PLACES = P(`
A Tree | It's got a label, in case.
Field 9 | It's just like field 8, but later.
Form 6 | No whistling. No reason given.
The Arrivals Desk | You're here. You've got it in writing.
Two Fences | One's to keep people out. The other one's to keep the fence in.
The Straight Stream | It used to wander. It was asked not to.
Window 1 | For asking which window.
The Early Bench | You're not late. You can prove it.
Sheep, Counted | 212. Please don't move them.
Writ Corner | They jump out. They're very polite about it.
Thursday Gate | You can slam it. Just the once.
Second Spoon | Denied, pending a pudding.
The Low Orchard | You can have anything you can reach.
Ladder Nine | It's lying down, for safety.
The Scarecrow's Licence | He's allowed to frighten crows. He's got to stop at six.
Hedge in Triplicate | There's a pink one and a yellow one.
A Puddle | It's shallow. It's been measured.
The Queue | It isn't for anything. It just feels right.
Window 40 | Lost buttons. Bring the coat.
Mr Pym's Hook | It's got his other scarf on. She knitted it. He won't say who.
Clerks' Rest | They play cards, and there are minutes.
Scrap Wind | It's a good day for post. It's a bad day for filing.
The Loophole | It's a hole in a wall. People come from miles away.
Half a Knight | His left side's a lawyer.
The Small Print | Get down on your knees. No, lower.
The Sealed Well | It's sealed with wax. You've got to break it to drink, and then there's a form.
Nine Hundred Pages | That's only as far as rungs.
The Snowman Permit | Expired. So's he.
Lane, Bent | They're very sorry about it. Somebody's looking into it.
Witness Stone | It saw everything. It isn't saying.
Dry Ink | She sat here for a long time, and then she put the top back on.
Window 113 | Sorry, being. The clerk says there's no need.
The Dropped Skate | It's a small one. Nobody's filed it.
Cold Drawer | It sticks. He says he's never been able to open it. He's holding the key.
Signpost to Nowhere | Fully approved.
Blot Hill | It's the only thing in Quillon that's got a shape.
The Last Window | Nobody hurries you here.
Nine Days | Then you've got to hand back the handkerchief.
Index of Sighs | They're under S. There's also a letter O.
Ice, Thin | See page 4,112.
4,111 | It's about icicles. It stops halfway down.
4,113 | It's about icing. It starts as if nothing had happened.
The Reading Chair | It's by the window. Its back's to the glass.
Winter Drafts | There are forty. They've all got the same first line.
The Quiet Pond | There's no sign here. That's how you know.
Red Mitten | It's on the fence post, and somebody washes it every spring.
Form 9 | You don't have to fill in all of it.
One Gate | It opens. It's just been oiled.
The Third Tune | It's still awful. Nobody's going to stop.
The Notary | The drawers are open, and there's a bit of a wind.`);
const LAND = { name: 'Quillon', queen: 'Queen Hester Quill, the Contract', worlds: WORLDS, places: PLACES, seat: notary, seatW: 118, home: 'The Notary', kind: 'ledger', props: PROPS, horizon: HORIZON, beyond };

return { LAND, STORY: QUILLON };
})();

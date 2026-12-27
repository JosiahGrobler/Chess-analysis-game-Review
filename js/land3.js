// The third land: Corrow, high meadow and red clay, where everybody owns exactly the same. King Hask Duller, the Even.
import { K, f, l, at, box, dot, rng, bands, hatch, hill, beam, bust, face, candle, home } from './ink.js';

const CLAY = ['#d08a62', '#a85a3c', '#6e3626'], CREAM = ['#f3e6cb', '#d9c29a', '#a98d63'], MEAD = ['#a9b56a', '#7f9150', '#55683c'];
export const HASK = { skin: 1, hair: 'tonsure', tint: 'grey', beard: 'short', brow: 'hard', chest: ['tunic', ['#a2694c', '#7c4a35'], ['#d9c29a', '#a98d63']] };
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
export function fort(k = 1, lit = false) {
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

export const CORROW = (panel) => {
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
export const WORLDS = [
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
export const PLACES = P(`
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
export const LAND = { name: 'Corrow', queen: 'King Hask Duller', worlds: WORLDS, places: PLACES, seat: fort, seatW: 122, home: 'Levelstone', kind: 'even', props: PROPS, horizon: HORIZON };

// The fifth land: Lindmoor, green hills around a slow river. King Aubrey the Late, and the three who speak for him.
import { K, f, l, at, box, dot, rng, bands, bust, face, candle, table, nobody, hatch } from './ink.js';

const STONE = ['#c9cbc0', '#969a92', '#62685f'], ROOF = ['#4f6d7c', '#344b58', '#21323c'], WATER = ['#a9c4c2', '#6f979b', '#3f6670'], GREEN = ['#a3b872', '#6f8c50', '#43603c'], SILVER = ['#dfe3e2', '#a9b2b3'];
export const AUBREY = { skin: 0, hair: 'long', tint: 'white', beard: 'full', old: 1, eyes: 'closed', chest: ['coat', ['#3d5a68', '#263c47'], ['#dfe3e2', '#a9b2b3']] };
export const WREN = { skin: 1, hair: 'bun', tint: 'grey', soft: 1, old: 1, specs: 1, chest: ['coat', ['#4c5a54', '#313c38'], ['#dfe3e2', '#a9b2b3']] };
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
export function bridge(k = 1, lit = false) {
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

export const LINDMOOR = (panel) => {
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
export const WORLDS = [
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
export const PLACES = P(`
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
export const LAND = { name: 'Lindmoor', queen: 'King Aubrey the Late', worlds: WORLDS, places: PLACES, seat: bridge, seatW: 124, home: 'Saint Orrin\'s Bridge', kind: 'arches', props: PROPS, horizon: HORIZON, beyond };

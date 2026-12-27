// The sixth land: Hollin Vale, steep valleys full of trees. Queen Perrine Holloway, the Hedge Queen, and her maze.
import { K, f, l, at, box, dot, rng, bands, moon, bust, face } from './ink.js';

const LEAF = ['#7f9f4a', '#4f7236', '#2f4a2b', '#1d3020'], GOLD = ['#d9b04c', '#a87f2f'], BARK = ['#7a5d44', '#4f3b2c'], CREAM = '#f3efdf';
export const PERRINE = { skin: 2, hair: 'updo', tint: 'red', soft: 1, chest: ['coat', ['#3f6236', '#263f27'], ['#f3efdf', '#b9b498']] };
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
export function thornkeep(k = 1, lit = false) {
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

export const HOLLIN = (panel) => {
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
export const WORLDS = [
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
export const PLACES = P(`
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
export const LAND = { name: 'Hollin Vale', queen: 'Queen Perrine Holloway', worlds: WORLDS, places: PLACES, seat: thornkeep, seatW: 112, home: 'Thornkeep', kind: 'hedge', props: PROPS, horizon: HORIZON, beyond };

// Made by tools/lands.py from the lands folder: change the files there, not this one.
import { K, at, bands, board, box, bust, candle, chair, dot, envelope, f, face, fogBank, glow, hill, king, l, lights, man, moon, pines, places, prop, rain, reach, rng, scatter, serif, sheet, table } from './ink.js';

export const LAND15 = (() => {
// The fifteenth land: Stonemarrow, and a castle built from the top down. King Garrick, who's been digging toward a sound for thirty years.

const SLATE = ['#8e98a0', '#646e78', '#444c56', '#2b313a'], EARTH = ['#6d5a4a', '#4f4138', '#382f2b', '#241f20'], LAMP = ['#ffc865', '#e0913a'], MOSS = ['#87916a', '#646f52', '#49533f', '#343c31'], IRON = ['#a3adb2', '#5b656c'], RUST = ['#a5603a', '#713d28'], GLOW = '#ffd58a', SKIN = '#c79068';
const GARRICK = { skin: 2, hair: 'bald', tint: 'grey', beard: 'full', old: 1, chest: ['jerkin', ['#4f5862', '#363d46'], LAMP] };
const ODA = { skin: 1, hair: 'bun', tint: 'grey', soft: 1, old: 1, specs: 1, chest: ['apron', RUST, SLATE] };
const HILD = { skin: 4, hair: 'braid', tint: 'white', soft: 1, old: 1, chest: ['tunic', MOSS, RUST] };
const DIGGER = { skin: 0, hair: 'short', tint: 'red', beard: 'stubble', brow: 'sly', chest: ['patched', EARTH, SLATE] };

const helmet = f('M-9 -49Q-9 -60 0 -60Q9 -60 9 -49Z', IRON[0]) + f('M2 -60Q9 -59 9 -49H4Z', IRON[1]) + dot(4, -54, 3, LAMP[0]) + dot(4, -54, 6.5, GLOW, 0.25);
const pick = l('M0 14L0 -18', EARTH[0], 2.6) + f('M-14 -11Q0 -24 14 -11Q0 -18 -14 -11Z', IRON[0]);
const miner = (x, y, s, o = {}) => man(x, y, s, { skin: SKIN, c: ['#5d6771', '#424b55'], hat: helmet, hair: null, ...o });
/** Rock in layers, with veins that glitter. */
const rock = (w, h, seed = 3) => bands(w, h, [EARTH[1], EARTH[2], '#322b2b', EARTH[3]], seed) + l(`M-4 ${h * 0.3}Q${w * 0.3} ${h * 0.2} ${w * 0.5} ${h * 0.36}T${w + 4} ${h * 0.28}M-4 ${h * 0.68}Q${w * 0.2} ${h * 0.8} ${w * 0.6} ${h * 0.66}T${w + 4} ${h * 0.76}`, SLATE[2], 3) + scatter(0, 0, w, h, Math.round(w / 12), seed, (R) => f('M0 -3L2 0L0 3L-2 0Z', R() < 0.4 ? LAMP[0] : SLATE[0], 0.75));
/** One storey of the tower that hangs: wide at the top, windows with a lamp in each. */
const storey = (y, w, w2, h, lit, n) => f(`M${-w / 2} ${y}H${w / 2}L${w2 / 2} ${y + h}H${-w2 / 2}Z`, SLATE[0]) + f(`M${w * 0.16} ${y}H${w / 2}L${w2 / 2} ${y + h}H${w2 * 0.16}Z`, SLATE[1]) + box(-w / 2 - 2, y - 2, w + 4, 4, SLATE[2]) + Array.from({ length: n }, (_, i) => { const x = -w2 / 2 + (w2 * (i + 0.5)) / n; return f(`M${x - 2.4} ${y + 6}h4.800v${h - 13}q-2.400 4 -4.800 0Z`, lit || i % 2 ? LAMP[0] : SLATE[3]); }).join('');
/** Downside: the hill's cut open, or you wouldn't see a thing. k = 0 (a shed and one room) … 1. */
function downside(k = 1, lit = false) {
  const n = k > 0.8 ? 6 : k > 0.6 ? 5 : k > 0.3 ? 3 : 1, H = 34 + n * 15.5; let o = f(`M-104 6Q-92 ${-H * 0.62} -46 ${-H}Q0 ${-H - 12} 46 ${-H}Q92 ${-H * 0.62} 104 6Q0 14 -104 6Z`, MOSS[1]) + f(`M46 ${-H}Q92 ${-H * 0.62} 104 6Q80 10 56 9Q74 ${-H * 0.5} 30 ${-H - 4}Z`, MOSS[2]);
  o += f(`M-74 5Q-70 ${-H * 0.6} -40 ${-H + 7}H40Q70 ${-H * 0.6} 74 5Q0 11 -74 5Z`, EARTH[2]) + l(`M-60 ${-H * 0.5}Q-46 ${-H * 0.55} -36 ${-H * 0.46}M36 ${-H * 0.34}Q50 ${-H * 0.4} 62 ${-H * 0.3}M-64 ${-H * 0.2}Q-50 ${-H * 0.26} -34 ${-H * 0.16}`, SLATE[2], 2.4) + [[-52, 0.3], [50, 0.55], [-44, 0.72], [42, 0.14], [-60, 0.1]].map(([x, q]) => f(`M${x} ${-H * q - 3}l2.400 3l-2.400 3l-2.400 -3Z`, LAMP[0], 0.8)).join('');
  const w = [66, 58, 50, 41, 32, 23, 13]; for (let i = 0; i < n; i++) o += storey(-H + 7 + i * 15.5, w[i], w[i + 1], 14.5, lit, Math.max(1, 5 - i));
  const b = -H + 7 + n * 15.5; o += f(`M${-w[n] / 2} ${b}H${w[n] / 2}L0 ${b + 13}Z`, SLATE[2]) + dot(0, b + 4, 2.6, LAMP[0]) + dot(0, b + 4, 7, GLOW, 0.25);
  o += box(-13, -H - 14, 26, 21, SLATE[0]) + box(4, -H - 14, 9, 21, SLATE[1]) + f(`M-17 ${-H - 13}L0 ${-H - 27}L17 ${-H - 13}Z`, RUST[0]) + f(`M0 ${-H - 27}L17 ${-H - 13}H5Z`, RUST[1]) + f(`M-5 ${-H + 7}v-12q5 -6 10 0v12Z`, lit ? GLOW : EARTH[3]);
  if (k > 0.3) o += l(`M22 ${-H + 2}V${-H - 26}H40M30 ${-H - 26}V${-H - 6}`, EARTH[1], 2.6) + `<circle cx="22" cy="${-H - 26}" r="5" fill="none" stroke="${IRON[1]}" stroke-width="2.2"/>` + box(25, -H - 7, 10, 7, RUST[0]);
  if (k > 0.6) o += at(-32, -H + 3, 0.62, l('M0 0V-40', EARTH[1], 2.4) + f('M0 -40H30V-15H0Z', SLATE[1]) + f('M7 -36H23L20 -28L18 -22L15 -17L12 -22L10 -28Z', SLATE[0]));
  return at(0, 0, k > 0.8 ? 0.95 : 1, o);
}
const hollow = (w, h, seed) => rock(w, h, seed) + f(`M-4 ${h + 4}V${h * 0.4}Q${w * 0.12} ${h * 0.12} ${w * 0.5} ${h * 0.1}T${w + 4} ${h * 0.42}V${h + 4}Z`, '#4b4340') + f(`M-4 ${h + 4}V${h * 0.84}H${w + 4}V${h + 4}Z`, EARTH[1]);

const STONEMARROW = (panel) => {
  const W = 360, H = 200, h2 = 172, wide = (...p) => panel(W, ...p), half = (...p) => panel(h2, ...p);
  const deep = (w, seed = 5) => rock(w, H, seed) + box(0, 0, w, H, '#1a1a22', 0.28), tok = (x, y, s, r = 0, c = '#fff4d6') => at(x, y, s, `<text x="0" y="0" font-family="Georgia, serif" font-style="italic" font-weight="700" font-size="22" fill="${c}" text-anchor="middle">tok</text>`, ` rotate(${r})`);
  return [
    { id: 'k-open', at: 14001, title: 'Stonemarrow', opening: true, page: [
      { cap: 'The castle at Stonemarrow was about as big as a shed. It had a flag on it, and a mat. Bram wiped his feet and opened the door.', draw: () => wide(bands(W, H, ['#8d9dab', '#b9c3c4', '#dcd8c6'], 4), f('M-4 130L60 60L110 104L170 40L240 108L300 70L364 124V204H-4Z', SLATE[0]) + f('M170 40L240 108L300 70L364 124V150H200Z', SLATE[1], 0.6) + f('M150 60L170 40L188 58L176 66L166 60ZM46 76L60 60L74 72L62 78Z', '#eef0ee'), f('M-4 204V140Q120 104 364 146V204Z', MOSS[0]), f('M150 204Q170 160 214 142Q206 170 212 204Z', '#b5a98a'), at(214, 144, 1.15, box(-20, -34, 40, 36, SLATE[0]) + box(6, -34, 14, 36, SLATE[1]) + f('M-26 -33L0 -54L26 -33Z', RUST[0]) + f('M0 -54L26 -33H8Z', RUST[1]) + box(-8, -22, 15, 24, EARTH[1]) + dot(4, -10, 1.4, LAMP[0]) + box(-12, 2, 23, 3, LAMP[1]) + l('M20 -40V-66', EARTH[1], 2) + f('M20 -66H42V-50H20Z', SLATE[2]) + f('M25 -63H37L31 -52Z', SLATE[0])), king(170, 180, 1.1), scatter(0, 156, W, 40, 12, 6, () => f('M-7 0L-4 -7L4 -6L7 0Z', SLATE[1]), { turn: 10 })) },
      { half: 1, cap: 'It was mostly stairs.', draw: () => half(deep(h2, 6), f('M86 -10L150 40V190L86 230L22 190V40Z', EARTH[3]), Array.from({ length: 9 }, (_, i) => { const y = 14 + i * 24, d = i % 2 ? 1 : -1, s = 1 - i * 0.055; return f(`M${86 - 60 * s * d} ${y}L${86 + 52 * s * d} ${y + 20}V${y + 27}L${86 - 60 * s * d} ${y + 8}Z`, i % 2 ? SLATE[1] : SLATE[0]) + dot(86 + 58 * s * d, y + 8, 2.6, LAMP[0]) + dot(86 + 58 * s * d, y + 8, 8, GLOW, 0.2); }).join(''), king(66, 26, 0.56)) },
      { half: 1, say: 'Mind your head. And then keep on minding it.', who: 'A miner', draw: () => half(deep(h2, 8), glow(86, 90, 90), face(DIGGER, 8, 32, 156)) },
      { cap: 'They\'d built it from the top down. The poor lived in the attic, because it had a view. The throne was at the bottom, and the king hadn\'t been up for a while.', draw: () => wide(box(0, 0, W, H, '#b9c3c4'), f('M-4 26Q180 4 364 30V204H-4Z', MOSS[1]), at(0, 34, 1, rock(W, 170, 9)), at(180, 34, 1.5, [0, 1, 2, 3, 4, 5].map((i) => storey(i * 16, [84, 72, 60, 48, 37, 26][i], [72, 60, 48, 37, 26, 14][i], 15, true, 6 - i)).join('') + f('M-7 96H7L0 106Z', SLATE[2]) + box(-10, -15, 20, 15, SLATE[0]) + f('M-13 -14L0 -23L13 -14Z', RUST[0])), l('M258 44V190M270 44V190', EARTH[0], 2) + l(Array.from({ length: 13 }, (_, i) => `M258 ${54 + i * 11}h12`).join(''), EARTH[0], 1.6), miner(264, 150, 0.8), king(264, 98, 0.8), miner(80, 196, 0.8, { arm: [16, -40], hold: pick }), miner(46, 190, 0.7)) }] },
    { id: 'k-knock', at: 14200, title: 'Shh', page: [
      { half: 1, say: 'Shh.', who: 'King Garrick', draw: () => half(deep(h2, 11), glow(120, 80, 80), face(GARRICK, 8, 32, 156)) },
      { half: 1, cap: 'Bram shushed.', draw: () => half(deep(h2, 12), glow(50, 80, 80), bust(11, 'think', 8, 30, 156)) },
      { cap: 'It was a long way off. It was slow, and it was coming out of the rock. The king knocked twice with a spoon. He held up a finger. It knocked back.', draw: () => wide(hollow(W, H, 14), glow(110, 110, 90), f('M214 204V20Q250 0 364 10V204Z', EARTH[3]), l('M226 40Q236 90 222 140M250 20Q270 70 256 120', SLATE[2], 2.4), at(150, 176, 2, l('M-5 0V-16M4 0V-16', '#2b2926', 6) + f('M-12 -11L-10 -37Q0 -45 10 -37L12 -11Z', '#4f5862') + f('M2 -41Q8 -40 10 -37L12 -11H5Z', '#363d46') + dot(3, -47, 7.5, SKIN) + f('M-4 -45Q-5 -28 4 -25Q12 -30 11 -44Q4 -40 -4 -45Z', '#8c8b88') + dot(6, -49, 1, K) + l('M9 -33L28 -44', '#4f5862', 5) + dot(28, -44, 3, SKIN) + l('M28 -44L33 -52', IRON[0], 1.8) + `<ellipse cx="34" cy="-55" rx="2.2" ry="3.6" fill="${IRON[0]}"/>`), at(60, 178, 1.3, box(-20, -10, 40, 10, SLATE[1]) + box(-18, -56, 36, 48, SLATE[2]) + box(-13, -50, 26, 40, SLATE[1]) + f('M-18 -56L-12 -66L-6 -57L0 -69L6 -57L12 -66L18 -56Z', LAMP[0])), tok(268, 74, 1, -6), tok(310, 110, 0.8, 5, '#c9b892'), tok(340, 146, 0.6, -4, '#8d8068')) },
      { say: 'Thirty years. I had my head against the wall. It was a bad week. And something on the other side went tok. As if to say, are you still there?', who: 'King Garrick', draw: () => wide(deep(W, 15), glow(90, 90, 100), face({ ...GARRICK, eyes: 'wide' }, 20, 28, 144), man(292, 190, 2.1, { skin: SKIN, c: ['#4f5862', '#363d46'], hair: '#6b4a33', beard: '#6b4a33', shut: 1, arm: [14, -50] }), box(314, 0, 50, 204, EARTH[3])) }] },
    { id: 'k-dig', at: 14400, title: 'A place at the table', page: [
      { cap: 'The army comes up through your floor. They\'re very good about it. They put the carpet back.', draw: () => wide(bands(W, H, ['#6d5f55', '#8d7b69', '#b09a80'], 6), box(0, 142, W, 62, EARTH[1]), box(30, 46, 60, 64, '#c9d2cf') + l('M60 46V110M30 78H90', EARTH[2], 3.6) + l('M30 46H90V110H30Z', EARTH[2], 4), f('M120 168Q180 152 250 166Q262 184 196 192Q124 190 120 168Z', EARTH[3]), miner(166, 178, 1.35, { arm: [18, -44], hold: pick }), miner(212, 182, 1.35), f('M108 178Q180 208 268 178V204H108Z', EARTH[1]), f('M250 158L334 146L340 162L262 178Z', RUST[0]) + l('M258 163L334 151M262 172L338 158', LAMP[0], 1.6), scatter(110, 176, 150, 14, 14, 8, () => f('M-5 0L-2 -5L4 -4L5 0Z', EARTH[0])), king(318, 194, 1.25)) },
      { half: 1, say: 'Lamps are on the left. Lunch is at the bottom. If you get to the lunch too fast, you\'ve fallen.', who: 'Oda, the engineer', draw: () => half(deep(h2, 17), glow(86, 100, 90), face(ODA, 8, 32, 156)) },
      { half: 1, cap: 'Bram dug for nine days. He was awful at it, and then he wasn\'t.', draw: () => half(deep(h2, 18), glow(96, 80, 90), f('M112 -4Q96 80 122 204H176V-4Z', EARTH[3]), at(64, 186, 2.4, l('M-5 0L-7 -16M5 0L4 -16', '#2c3a4c', 6) + f('M-9 -10L-7 -36Q2 -42 10 -34L9 -10Z', '#4a5f7a') + dot(6, -43, 6.5, '#d9a98a') + dot(9, -44, 0.9, K) + f('M-1 -47L-3 -56L3 -52L6 -59L9 -52L14 -56L13 -47Z', '#e2ad4b') + l('M8 -32L16 -44', '#38495f', 4.5) + l('M8 -36L24 -58', EARTH[0], 2.6) + f('M10 -62Q26 -62 30 -44Q24 -56 10 -62Z', IRON[0])), scatter(100, 40, 30, 90, 9, 10, () => f('M0 -4L3 0L0 4L-3 0Z', LAMP[0]))) },
      { cap: 'There was a table by the rock face, and it was set for one more than there were. There was always a clean cup on the side by the wall. Nobody said anything about it.', draw: () => wide(hollow(W, H, 19), glow(150, 100, 110), f('M286 204V10Q310 0 364 4V204Z', EARTH[3]), [[52, SKIN], [100, '#84543a'], [148, '#e6bd9c']].map(([x, c]) => miner(x, 168, 1.3, { skin: c })).join(''), man(196, 168, 1.3, { skin: SKIN, c: ['#4f5862', '#363d46'], hair: null, beard: '#8c8b88' }), box(20, 138, 250, 9, EARTH[0]) + box(20, 147, 250, 4, K, 0.4) + box(34, 151, 9, 40, EARTH[1]) + box(248, 151, 9, 40, EARTH[1]), [52, 100, 148, 196].map((x) => f(`M${x - 8} 138v-9h12v9Z`, IRON[0]) + `<ellipse cx="${x + 17}" cy="137" rx="9" ry="2.500" fill="${SLATE[0]}"/>`).join(''), at(248, 138, 1, f('M-9 0V-12H7V0Z', '#f3ecd8') + l('M7 -9q6 0 5 4t-5 3', '#f3ecd8', 2) + dot(-1, -6, 2, LAMP[1])), at(122, 138, 0.9, candle(1)), l('M276 188V150H292M292 188V122', EARTH[0], 4)) }] },
    { id: 'k-echo', at: 14600, title: 'The engineer', page: [
      { half: 1, say: 'It\'s an echo, love. It\'s him. I worked it out in the second year.', who: 'Oda', draw: () => half(deep(h2, 21), glow(70, 90, 80), face({ ...ODA, eyes: 'tired' }, 8, 32, 156)) },
      { half: 1, say: 'Have you told him?', who: 'Bram', draw: () => half(deep(h2, 22), glow(100, 90, 80), bust(11, 'think', 8, 30, 156)) },
      { say: 'He comes down in the mornings singing. You tell him.', who: 'Oda', draw: () => wide(deep(W, 23), sheet(250, 100, 172, 128, ['', '', '', '', ''], { r: 3, c: ['#d9dfe0', '#9aa6ab'] }), at(250, 100, 1, l('M-70 -30H20Q40 -30 40 -10V0H-70M40 0V20Q40 34 20 34H-70', '#4f7394', 2) + l('M-60 -22h64M-60 -14h64', '#4f7394', 1, 0.6) + serif('2nd year', -40, 52, 11, '#34506b') + serif('same place', 34, 52, 11, '#34506b') + l('M28 0l6 -5M28 0l6 5', RUST[0], 2), ' rotate(3)'), glow(80, 90, 90), face({ ...ODA, eyes: 'tired' }, 12, 28, 144)) },
      { cap: 'That night Bram went down by himself. He knocked, twice, with the spoon. It knocked twice. He nearly went to bed.', draw: () => wide(hollow(W, H, 24), box(0, 0, W, H, '#12131b', 0.35), f('M230 204V8Q270 0 364 6V204Z', EARTH[3]), glow(176, 116, 70), king(196, 184, 1.9, { arm: [21, -40] }), l('M236 108L242 98', IRON[0], 3), at(142, 184, 1, candle(1)), tok(284, 92, 0.9, -5), tok(326, 82, 0.7, 6, '#c9b892')) }] },
    { id: 'k-count', at: 14800, title: 'Three', page: [
      { half: 1, cap: 'Then he knocked three times.', draw: () => half(deep(h2, 26), glow(60, 100, 80), f('M104 204V-4H176V204Z', EARTH[3]), reach(-6, 206, 96, 96, '#d9a98a', '#4a5f7a', 20), l('M94 98L110 84', IRON[0], 5) + `<ellipse cx="114" cy="80" rx="6" ry="9" fill="${IRON[0]}" transform="rotate(40 114 80)"/>`, tok(140, 52, 0.75, -8), tok(146, 98, 0.75, 4), tok(140, 146, 0.75, -4)) },
      { half: 1, cap: 'Four came back.', draw: () => half(deep(h2, 27), box(0, 0, h2, H, '#12131b', 0.3), tok(44, 60, 0.9, -6), tok(118, 82, 0.9, 5), tok(56, 122, 0.9, 3), tok(126, 156, 1.1, -8, LAMP[0])) },
      { half: 1, say: 'Oda! Oda, it can count!', who: 'Bram', draw: () => half(deep(h2, 28), glow(86, 90, 90), bust(11, 'wow', 8, 30, 156)) },
      { half: 1, say: 'Get everybody up.', who: 'Oda', draw: () => half(deep(h2, 29), glow(86, 90, 90), face({ ...ODA, eyes: 'wide' }, 8, 32, 156)) },
      { cap: 'It took them until the Thursday. The king made the last hole himself, with the spoon. It was about as big as a plum. There was a light in it, and then there was an eye.', draw: () => wide(box(0, 0, W, H, EARTH[3]), scatter(0, 0, W, H, 40, 31, (R) => f('M-14 6L-10 -8L4 -11L14 -2L8 9Z', [EARTH[2], '#322b2b', EARTH[1]][Math.floor(R() * 3)]), { turn: 180, s: [0.8, 2.2] }), glow(180, 100, 110, GLOW, 0.2), f('M126 104Q122 58 172 48Q232 46 240 96Q240 146 188 154Q132 152 126 104Z', EARTH[1]), f('M136 104Q134 66 174 58Q222 58 230 98Q228 138 186 144Q142 142 136 104Z', GLOW), f('M140 102Q180 66 224 100Q184 134 140 102Z', '#f6efe0') + dot(183, 101, 17, '#6a4a30') + dot(183, 101, 8, K) + dot(177, 95, 4, '#fff') + l('M140 102Q180 66 224 100', '#613a27', 4)) }] },
    { id: 'k-other', at: 15000, title: 'You took your time', page: [
      { half: 1, say: 'You took your time.', who: 'Hild, from the other side', draw: () => half(deep(h2, 32), glow(86, 90, 100, GLOW, 0.2), face(HILD, 8, 32, 156, true)) },
      { half: 1, say: 'You knocked first.', who: 'King Garrick', draw: () => half(deep(h2, 33), glow(86, 90, 100, GLOW, 0.2), face({ ...GARRICK, eyes: 'wide' }, 8, 32, 156)) },
      { cap: 'She said that they\'d only started digging because of the knocking. So had he. They talked it over for a good while, and nobody could find out who\'d begun.', draw: () => wide(hollow(W, H, 34), glow(180, 110, 120, GLOW, 0.2), f('M150 204V80Q150 40 182 38Q214 42 212 82V204Z', GLOW, 0.5), man(150, 186, 1.8, { skin: SKIN, c: ['#4f5862', '#363d46'], hair: null, beard: '#8c8b88', arm: [20, -30] }), man(214, 186, 1.8, { skin: '#84543a', c: MOSS, hair: '#e8e3d6', dress: 1, arm: [20, -30], flip: 1 }), miner(80, 188, 1.35), miner(44, 192, 1.35, { skin: '#e6bd9c' }), miner(286, 188, 1.35, { c: MOSS, skin: '#a97350' }), miner(324, 192, 1.35, { c: MOSS, skin: '#d9a882' })) },
      { cap: 'They\'d got a table on their side too, right up against the rock. It had one clean cup on it.', draw: () => wide(hollow(W, H, 35), glow(180, 90, 130, GLOW, 0.2), box(14, 128, 332, 10, EARTH[0]) + l('M180 128V138', K, 1.4) + box(30, 138, 9, 56, EARTH[1]) + box(322, 138, 9, 56, EARTH[1]), at(156, 128, 1.9, f('M-9 0V-12H7V0Z', '#f3ecd8') + l('M7 -9q6 0 5 4t-5 3', '#f3ecd8', 2) + dot(-1, -6, 2, LAMP[1])), at(206, 128, 1.9, f('M-7 0V-12H9V0Z', '#f3ecd8') + l('M-7 -9q-6 0 -5 4t5 3', '#f3ecd8', 2) + dot(1, -6, 2, MOSS[1])), at(180, 128, 0.8, candle(1)), [50, 92, 274, 316].map((x, i) => at(x, 128, 1.2, i % 2 ? f('M-13 0Q-11 -11 0 -12Q11 -11 13 0Z', '#c98a48') + l('M-5 -8l3 4M3 -9l2 4', '#f0cf96', 1.6) : f('M-9 0V-12H9V0Z', IRON[0]))).join('')) },
      { half: 1, cap: 'On the Friday he went up all the stairs. It was raining. He stood in it for a bit.', draw: () => half(bands(h2, H, ['#8d9dab', '#a9b5b9', '#c9ccc2'], 36), f('M-4 204V160Q80 148 176 158V204Z', MOSS[1]), man(92, 186, 2, { skin: SKIN, c: ['#4f5862', '#363d46'], hair: null, beard: '#8c8b88', shut: 1, arm: [22, -22], arm2: [-22, -22] }), l(Array.from({ length: 24 }, (_, i) => `M${(i * 37) % 180} ${(i * 53) % 190}l-3 12`).join(''), '#dfe8ea', 1.3, 0.7)) },
      { half: 1, say: 'There\'s so much of it. Has it always gone up like that?', who: 'King Garrick', draw: () => half(bands(h2, H, ['#8d9dab', '#a9b5b9', '#c9ccc2'], 37), face({ ...GARRICK, eyes: 'wide' }, 8, 32, 156)) },
      { move: 1, say: 'This was in the rock, halfway between us. We didn\'t put it there. They say they didn\'t, either. It\'s cut very deep, as if somebody never wanted to see it again.', who: 'King Garrick', draw: () => wide(deep(W, 38), glow(260, 100, 100), face(GARRICK, 6, 28, 142), at(262, 100, 1, f('M-74 -44L-30 -60L52 -54L78 -14L66 44L-14 58L-70 38Z', SLATE[1]) + f('M52 -54L78 -14L66 44L30 51L44 0Z', SLATE[2]) + f('M-74 -44L-30 -60L52 -54L38 -44L-34 -48Z', SLATE[0]) + serif('7...Ne7', -4, 13, 36, SLATE[3], ' font-weight="700"') + serif('7...Ne7', -3, 14.5, 36, '#aab3b9', ' font-weight="700" opacity=".35"'), ' rotate(-3)')) }] },
  ];
};

const WORLDS = lights('delve', [['#5b564f', '#38342f'], ['#1b1d25', '#101219']], [
  ['noon', false, [306, 84, 15, '#fff4da'], ['#7f95a8', '#b3c0c4', '#e2dcc6'], ['#8d979f', '#6d7780'], ['#8d9670', '#6d775a', '#4f5946', '#393f35']],
  ['slate', false, [90, 92, 15, '#f3f0e4'], ['#6e7f8d', '#9aa7ab', '#c8c8bb'], ['#79848c', '#5a656e'], ['#7d8482', '#61696b', '#474e53', '#31363c']],
  ['ore', false, [104, 104, 17, '#ffe2ad'], ['#8f8f90', '#c4ad90', '#eec992'], ['#8d7f78', '#6b605e'], ['#96805e', '#756449', '#544939', '#39332c']],
  ['dusk', false, [298, 140, 23, '#ffb287'], ['#403f5c', '#8b6b7c', '#dd9a74'], ['#5d5668', '#443f51'], ['#615a52', '#4b4643', '#383538', '#27262b']],
  ['night', true, [92, 74, 13, '#eceae0'], ['#0c111d', '#1f293b', '#445064'], ['#202937', '#19202b'], ['#2c322f', '#232829', '#1a1e22', '#12151a']],
]);
const lampPost = `<path d="M-1.500 0V-34H1.500V0Z" fill="#4f4138"/><path d="M0 -33H12" stroke="#4f4138" stroke-width="2.400"/><path d="M8 -31H16L14 -20H10Z" fill="#ffc865"/><path d="M7 -33H17V-30H7ZM9 -20H15V-18H9Z" fill="#5b656c"/><circle cx="12" cy="-25" r="10" fill="#ffd58a" opacity=".22"/>`;
const crystal = `<path d="M-13 0L-16 -13L-9 -20L-5 0ZM-6 0L-8 -30L1 -40L7 -28L5 0ZM5 0L8 -20L15 -25L17 -10L12 0Z" fill="#a3adb2"/><path d="M1 -40L7 -28L5 0H0ZM15 -25L17 -10L12 0H9ZM-9 -20L-5 0H-9Z" fill="#646e78"/><path d="M-8 -30L1 -40L-1 -27Z" fill="#e2e7e6"/>`;
const barrow = `<path d="M-17 -18H15L9 -6H-10Z" fill="#a5603a"/><path d="M5 -18H15L9 -6H3Z" fill="#713d28"/><path d="M-13 -18L-9 -26L-2 -23L3 -28L11 -18Z" fill="#646e78"/><path d="M-9 -26L-2 -23L-5 -18H-13Z" fill="#8e98a0"/><path d="M-17 -18L-28 -21M-10 -6L-13 0" stroke="#4f4138" stroke-width="2.600"/><circle cx="10" cy="-4" r="5" fill="none" stroke="#4f4138" stroke-width="2.600"/><path d="M-4 -22l2 2l-2 2l-2 -2Z" fill="#ffc865"/>`;
const hole = `<ellipse cx="0" cy="-2" rx="19" ry="7" fill="#4f4138"/><ellipse cx="0" cy="-2.500" rx="14" ry="4.600" fill="#1c181a"/><path d="M-6 0V-24M5 0V-24M-6 -6H5M-6 -12H5M-6 -18H5" stroke="#8b6f55" stroke-width="2.400" fill="none"/><path d="M13 -2L19 -9L24 -3L20 1Z" fill="#6d5a4a"/>`;
const heap = `<path d="M-23 0Q-13 -8 -7 -19Q0 -29 7 -18Q14 -7 24 0Z" fill="#646e78"/><path d="M1 -26Q5 -24 7 -18Q14 -7 24 0H7Q8 -13 1 -26Z" fill="#444c56"/><path d="M-12 -4l3 -3l3 3l-3 3ZM-2 -13l2.500 -3l2.500 3l-2.500 3ZM9 -4l2 -2.500l2 2.500l-2 2.500Z" fill="#ffc865"/>`;
const heather = `<path d="M-14 0Q-16 -14 -20 -20M-6 0Q-6 -18 -9 -27M3 0Q4 -18 3 -30M10 0Q12 -14 17 -22" stroke="#49533f" stroke-width="2" fill="none"/><path d="M-20 -22q-3 6 1 11M-9 -29q-4 7 0 14M3 -32q-4 8 0 16M17 -24q-3 7 -3 12" stroke="#8a6f86" stroke-width="4.600" stroke-linecap="round" fill="none"/>`;
const PROPS = [[prop(15, heather, 1), 17, 34, 11], [prop(17, crystal), 17, 42, 6], [prop(12, lampPost), 14, 38, 5], [prop(22, heap), 24, 30, 5], [prop(18, barrow), 22, 30, 3], [prop(19, hole), 22, 28, 4]];
const HORIZON = 'M-10 230V170L34 128L60 146L112 96L150 138L196 112L238 150L290 104L336 144L372 122L410 150V240H-10Z';
const beyond = (a, b) => `<path d="M112 96L98 110L106 114L112 108L120 114L126 110ZM290 104L278 114L286 118L292 112L300 117L304 116Z" fill="#eef0ee" opacity=".9"/><path d="M34 128L26 136L34 138L42 134Z" fill="#eef0ee" opacity=".7"/><path d="M196 112L238 150L290 104L336 144V178H176Z" fill="${b}" opacity=".28"/>`;
const PLACES = places(`
The Shed | It's the castle. Wipe your feet.
Upstairs Down | Everybody here gives directions the wrong way up.
Mind Your Head | You didn't. Nobody does.
The Attic | That's where they grow the potatoes, and the poor. They've got the best view.
Lamp Lane | You take one going down, and you leave one coming up. It nearly evens out.
A Hole | Hello!
The Same Hole | Hello!
Ladder's End | It isn't.
Bucket Hall | They go up full and they come down with the post.
The Canary's Day Off | He's gone to look at a tree.
Slate Garden | It's all doing very well. It's slate.
The Carpet | They always put it back. Look, it's even straight.
Second Left | Then down.
Miner's Moon | It's a hole with a lid. They open it on Sundays.
Thirty Years' Heap | That used to be where the king is.
Echo Gallery | Somebody's written HELLO on the wall, to save time.
The Deep Kitchen | It's a stew. It's been the same stew since the fourteenth step.
Glitter Fall | You'll find it in your ears in spring.
Garrick's Hat | It's got a dent in, for every time he looked up.
The Level | The bubble's in the middle. It's the only thing that is.
Pit Pony Paddock | They've got the top field, and they've all retired, and none of them will go in a stable.
The Spoon | It used to be longer.
Quiet, Please | Tok.
The Bad Week | There's a mark on the wall, about as high as a forehead.
Oda's Drawing | She's folded it very small.
Shaft Nine | It's straight. They're all very proud of it.
The Underneath Inn | The rooms with no window cost more.
Two Lamps | One goes out so that you'll look after the other one.
Moleskin Bend | They saw us coming. No, they didn't.
Damp Stair | It's four hundred steps, and one of them's a frog.
The Grinding Stone | Everybody gives it a pat.
Gold, a Bit | Nobody's stopped for it. It was in the way.
Boots by the Door | There's one pair more than there are feet.
Singing Shaft | He's got a nice voice. He doesn't know that it carries.
Wet Wall | Put your ear on it. It's cold. Wait.
The Crooked Prop | It's been holding up the hill for years, and it'd like that known.
The Clean Cup | Somebody washes it every night. It hasn't been used.
Halfway Lamp | It's just as far to either.
Under the River | You can hear it going over. It's got no idea.
Blunt Pick Heap | A hundred and sixty. They've got names.
Lunch | You fell, didn't you?
Listening Post | It's a stool, a glass, and a very patient man.
Warm Rock | It shouldn't be.
Three Knocks | One for hello. Two for I'm here. They've never needed a three.
The Thin Part | Talk quietly. It's only manners.
Plum Hole | That's all it takes.
Both Sides | It's the same stew.
Pushed-Together Tables | There's a step in the middle. You'll spill something. Everybody has.
The Way Up | It's raining. Come and see.
Downside | The lights are on, and there's nobody at the bottom.`);

const mole = f('M-15 -34Q-18 -70 -9 -82H9Q18 -70 15 -34Z', '#5d6771') + f('M3 -82H9Q18 -70 15 -34H5Q12 -58 3 -82Z', '#424b55') + l('M-14 -48H15', '#382f2b', 4) + dot(1, -92, 9.5, '#c79068') + f('M-7 -90Q-6 -78 2 -76Q10 -79 10 -90Q2 -86 -7 -90Z', '#6b4a33') + f('M-11 -94Q-11 -111 1 -111Q13 -111 13 -94Z', '#a3adb2') + f('M5 -111Q13 -109 13 -94H7Q9 -104 5 -111Z', '#5b656c') + dot(9, -101, 4, '#ffc865') + dot(9, -101, 9, '#ffd58a', 0.25) + l('M-26 -118L-6 -52', '#6d5a4a', 3.4) + f('M-46 -108Q-28 -132 -6 -124Q-26 -122 -46 -108Z', '#a3adb2') + f('M10 -76H34Q40 -56 34 -38Q22 -26 10 -38Q6 -56 10 -76Z', '#646e78') + f('M24 -76H34Q40 -56 34 -38Q30 -34 25 -32Q32 -54 24 -76Z', '#444c56') + dot(23, -55, 7.5, '#ffc865') + dot(23, -55, 4, '#fff1c9') + dot(23, -55, 15, '#ffd58a', 0.22);
const WAR = {
  army: {
    foot: { gait: 'march', body: mole, legs: [[-5, -36, 36, 8, '#2b313a'], [7, -36, 36, 8, '#444c56']] },
    flag: (s) => l('M0 0V-150', '#4f4138', 3.4) + f(`M0 -150H48V${-112 + s * 2}Q24 ${-116 - s * 2} 0 -112Z`, '#444c56') + f('M10 -146H38L34 -136H31L29 -128H27L24 -117L21 -128H19L17 -136H14Z', '#a3adb2') + f('M22 -143H26V-139H22ZM22 -134H26V-130H22Z', '#ffc865'), dust: '#a39a8c' },
  stone: ({ pawn, pole, V, M, drum, ball, ring, cut, box }) => [pawn(), [...drum(0.235, 0.215, 0.13, M(0, 1.05, 0), 1)], ball(0.045, 0.21, 1.07, 0, 3), pole(V(0.02, 0.35, 0.32), V(-0.12, 1.42, 0.32), 0.022), cut([[-0.36, 0.02], [-0.16, 0.13], [0.04, 0.16], [0.22, 0.11], [0.36, -0.02], [0.2, 0.05], [0.04, 0.08], [-0.16, 0.06]], 0.03, M(-0.12, 1.36, 0.32, 0, 0, 0.13), 1, 0.012), drum(0.27, 0.27, 0.05, M(0.33, 0.52, -0.06, 0, 0, Math.PI / 2), 1), ring(0.13, 0.02, M(0.37, 0.52, -0.06, 0, Math.PI / 2, 0), 1), ball(0.105, 0.36, 0.52, -0.06, 3), ...[[0.34, 0.09, 0.22, 0.09], [-0.26, 0.07, 0.3, 0.11], [0.1, 0.06, -0.38, 0.1], [-0.36, 0.05, -0.12, 0.08]].map(([x, y, z, r]) => box(r * 1.6, r, r * 1.3, M(x, y * 0.6, z, r * 3, x * 5, r * 4)))],
  mat: [[0.022, 0.026, 0.032], [0.085, 0.095, 0.108], [1, 0.62, 0.12], [0.03, 0.029, 0.028], 0.62],
  lines: ['The enemy isn\'t here. The ground\'s a bit warm.', 'We put our ears down, and we could hear somebody telling somebody else to shush.', 'They came up in the middle of the tent. They said sorry, wrong tent, and they went down again.', 'The horses won\'t stand still. I wouldn\'t either.', 'We\'ve lost the cook wagon. You can still see the top of the chimney.', 'There\'s forty lamps coming, and they\'re under us.', 'The hill moved. It\'s stopped now. It\'s between us and home.', 'They\'ve dug all round us. It\'s a very tidy moat. We\'re an island.', 'Corporal Venn put his foot on a mole. It wasn\'t a mole.', 'You can beat them if you get them to look up. They don\'t like it.', 'They pulled the flag down from underneath. It just went, like a carrot.', 'Their shields have got lamps in. They turn them all on you at once, and you remember things you did.', 'The big guns have sunk. We\'re firing at some clouds.', 'They stop for lunch. We\'d laid our own table, and they sent up a stew.', 'Nobody\'s sitting down any more.', 'They\'re singing down there. It\'s coming up through my boots.', 'The left wing\'s in a hole, and the right wing\'s in the same hole. They\'ve met.', 'We\'re at the door. It\'s a very small door. There\'s ten thousand of them behind it, on the stairs.', 'We\'ve taken the attic. That was the easy bit. It gets grander.', 'It\'s the bottom. There\'s a throne, and an old man with a spoon, and he says, could we all keep it down?'],
};
const AIR = { n: 34, tones: ['#ffe6a8', '#dfe6e8', '#c7d0d4'], birds: true, born(p, w, h, first, rnd) { p.y = first ? rnd(0, h) : -8; }, move(p, dt, wind, u) { p.y += 13 * p.z * u * dt; p.x += (wind * 9 + Math.sin(p.t * 0.6 + p.a) * 5) * u * dt; }, draw(g, p, u) { const k = Math.abs(Math.sin(p.t * 1.6 * p.s + p.a)) ** 3, r = (1.1 + 2.4 * k) * p.z * u; g.globalAlpha = 0.25 + 0.7 * k; g.beginPath(); g.moveTo(p.x, p.y - r * 1.5); g.lineTo(p.x + r * 0.7, p.y); g.lineTo(p.x, p.y + r * 1.5); g.lineTo(p.x - r * 0.7, p.y); g.fill(); } }; // stone dust, that glitters when it turns
const call = (tone, k) => { if (k < 0.6) { const n = 3 + Math.floor(k * 8); for (let i = 0; i < n; i++) { tone({ freq: 92, dur: 0.09, type: 'sine', gain: 0.026, delay: i * 0.52, slide: 0.8 }); tone({ freq: 1450, dur: 0.03, type: 'triangle', gain: 0.004, delay: i * 0.52 }); } } else for (const d of [0, 0.7, 2.4, 3.1]) tone({ freq: d > 2 ? 150 : 190, dur: 0.07, type: 'triangle', gain: d > 2 ? 0.012 : 0.024, delay: d, slide: 0.7 }); }; // picks under your feet; or two knocks, and two that come back
const LAND = { name: 'Stonemarrow', queen: 'King Garrick Dunmarrow, the Digger', worlds: WORLDS, places: PLACES, seat: downside, seatW: 124, home: 'Downside', kind: 'delve', props: PROPS, horizon: HORIZON, beyond, war: WAR, air: AIR, call };

return { LAND, STORY: STONEMARROW };
})();

export const LAND16 = (() => {
// The sixteenth land: the White Table, the flat top of the country, and a palace that moves one step a day. Queen Solveig, who draws everything she can see.

const ICE = ['#eef4f6', '#c4d8e2', '#8fb0c4', '#587c96'], DEEP = ['#38566e', '#22394f', '#152536'], SNOW = ['#f8faf9', '#dbe5ea'], NAVY = ['#33425e', '#212c42'], BRASS = ['#cfa95a', '#8d6d34'], RED = ['#b3423a', '#7a2a2a'], PAPER = ['#f3ecd8', '#cbbd99'], INK = '#2b3446', GLOW = '#ffdf9e';
const SOLVEIG = { skin: 0, hair: 'bob', tint: 'white', soft: 1, brow: 'hard', chest: ['coat', NAVY, BRASS] };
const STEN = { skin: 0, hair: 'fringe', tint: 'fair', beard: 'moustache', old: 1, chest: ['coat', NAVY, BRASS] };
const VIGGO = { skin: 4, hair: 'curly', tint: 'black', young: 1, chest: ['jerkin', ['#5b7f99', '#3b5a72'], BRASS] };

const pillar = (x, y, w, t, lean = 0) => f(`M${x - w / 2} ${y}L${x - w * 0.4 + lean} ${y - t * 0.86}L${x + lean} ${y - t}L${x + w * 0.4 + lean} ${y - t * 0.82}L${x + w / 2} ${y}Z`, ICE[1]) + f(`M${x + w * 0.08 + lean * 0.4} ${y}L${x + lean} ${y - t}L${x + w * 0.4 + lean} ${y - t * 0.82}L${x + w / 2} ${y}Z`, ICE[2]) + f(`M${x - w / 2} ${y}L${x - w * 0.4 + lean} ${y - t * 0.86}L${x + lean} ${y - t}L${x - w * 0.14 + lean * 0.7} ${y - t * 0.6}Z`, ICE[0]);
const pane = (x, y, s, lit) => f(`M${x - 2.6 * s} ${y}V${y - 8 * s}L${x} ${y - 12 * s}L${x + 2.6 * s} ${y - 8 * s}V${y}Z`, lit ? GLOW : DEEP[0]);
/** The Table: a palace cut out of a glacier, standing on its own ice. k = 0 (one spire and a door) … 1. */
function table16(k = 1, lit = false) {
  let o = '<ellipse cx="0" cy="6" rx="112" ry="7" fill="#22394f" opacity=".35"/>' + f('M-104 6L-96 -14L-60 -20L-20 -17L30 -21L80 -16L104 -8L108 6Q0 12 -104 6Z', ICE[1]) + f('M-104 6L-96 -14L-60 -20L-20 -17L30 -21L80 -16L104 -8Q20 -13 -92 -6Z', SNOW[0]) + l('M-70 -2L-60 6M-22 -4L-28 7M36 -4L42 7M78 -3L74 6', ICE[2], 1.6);
  if (k > 0.65) o += pillar(-84, -14, 15, 38, -3) + pillar(84, -14, 15, 44, 3) + pillar(-70, -14, 17, 62, -2) + pillar(70, -15, 17, 56, 2) + pane(-70, -32, 1, lit) + pane(70, -32, 1, lit);
  if (k > 0.3) o += pillar(-50, -14, 23, 82, -2) + pillar(50, -15, 23, 92, 2) + pane(-50, -34, 1.3, lit) + pane(-50, -52, 1.1, lit) + pane(51, -36, 1.3, lit) + pane(51, -56, 1.1, lit) + pillar(-31, -14, 20, 58) + pillar(31, -14, 20, 66);
  o += pillar(-15, -14, 24, 84, -2) + pillar(16, -14, 24, 98, 2) + pillar(0, -13, 30, 134) + pane(0, -62, 1.5, lit) + pane(0, -84, 1.2, lit) + pane(-15, -44, 1.1, lit) + pane(16, -48, 1.1, lit);
  o += f('M-12 -12V-30L0 -44L12 -30V-12Z', DEEP[0]) + f('M-8 -12V-28L0 -37L8 -28V-12Z', lit ? GLOW : DEEP[2]) + f('M-15 -12H15L20 -6H-20Z', SNOW[0]);
  if (k > 0.3) o += l('M0 -147V-166', DEEP[0], 1.8) + f('M0 -166Q12 -169 24 -165V-152Q12 -156 0 -153Z', SNOW[0]) + l('M0 -166Q12 -169 24 -165V-152Q12 -156 0 -153', ICE[2], 0.9);
  if (k > 0.65) o += l('M-110 9L-128 13M-108 4L-126 7M110 9H124', ICE[2], 1.6) + scatter(-60, -112, 120, 80, 9, 4, () => f('M0 -4L1 -1L4 0L1 1L0 4L-1 1L-4 0L-1 -1Z', SNOW[0]), { s: [0.5, 1] });
  return at(0, 0, 0.86, o);
}
const guard = (x, y, s, o = {}) => man(x, y, s, { skin: '#e6bd9c', c: ['#5b7f99', '#3b5a72'], hair: null, hat: f('M-9 -46Q-10 -61 0 -61Q10 -61 9 -46L5 -50H-5Z', SNOW[0]) + f('M3 -61Q10 -60 9 -46L5 -50Z', SNOW[1]), ...o }) + at(x, y, s, l('M-9 1H2M1 1H11', '#5b656c', 1.8) + (o.bare ? '' : `<ellipse cx="-12" cy="-24" rx="8" ry="12" fill="${DEEP[0]}"/><ellipse cx="-12" cy="-24" rx="6.4" ry="10.2" fill="${ICE[1]}"/>` + f('M-16 -28L-9 -33L-8 -29L-16 -22Z', '#fff')));
/** The whole country, very small: fields, a river, fog. sq: the fog the way she sees it. */
const country = (x, y, s, { fog = true, sq } = {}) => at(x, y, s, f('M-74 -8Q-78 -44 -40 -50Q-18 -66 14 -56Q58 -62 72 -26Q88 8 62 34Q40 62 2 54Q-36 66 -58 38Q-82 22 -74 -8Z', '#a8b08a') + f('M-40 -50Q-18 -66 14 -56Q4 -36 -20 -34Q-36 -36 -40 -50Z', '#d9dfdf') + f('M34 34Q48 24 62 34Q40 62 2 54Q18 40 34 34Z', '#d6b67c') + f('M40 -34Q58 -42 72 -26Q82 -8 78 10Q58 4 48 -8Q40 -20 40 -34Z', '#6b5a58') + l('M-8 -34Q0 -14 -16 0T-20 30Q-20 44 -34 50', '#6d9ab2', 3) + l('M-60 6l6 -9l6 9M-48 8l6 -9l6 9M10 0l7 -11l7 11M22 3l6 -10l6 10', '#5a6350', 2) + (fog ? sq ? [[-38, -30], [-6, -30], [26, -30], [-22, -14], [10, -14], [42, -14], [-6, 2], [26, 2], [42, 18], [10, 18], [-22, 18], [-6, 34], [26, 34]].map(([a, b]) => box(a, b, 16, 16, SNOW[0], 0.88)).join('') : [[-10, -20, 30], [26, 2, 34], [2, 28, 26], [44, -12, 22]].map(([a, b, r]) => `<ellipse cx="${a}" cy="${b}" rx="${r}" ry="${r * 0.5}" fill="${SNOW[0]}" opacity=".8"/>`).join('') : ''));
const flat = (w, h, seed = 3) => bands(w, h, ['#6f97b4', '#a5c1d2', '#dbe7ec'], seed) + f(`M-4 ${h * 0.6}H${w + 4}V${h + 4}H-4Z`, SNOW[0]) + f(`M-4 ${h * 0.7}Q${w * 0.3} ${h * 0.66} ${w * 0.6} ${h * 0.72}T${w + 4} ${h * 0.7}V${h * 0.8}Q${w * 0.5} ${h * 0.76} -4 ${h * 0.82}Z`, ICE[1], 0.8);
const blow = (w, h, n, seed = 5) => { const R = rng(seed); return l(Array.from({ length: n }, () => { const x = R() * w, y = R() * h, d = 10 + R() * 26; return `M${x.toFixed(0)} ${y.toFixed(0)}l${d.toFixed(0)} ${(-d * 0.12).toFixed(1)}`; }).join(''), '#fff', 1.4, 0.75); };
const inside = (w, h, seed = 7) => bands(w, h, ['#7ea2b9', '#a9c6d5', '#cfe0e8'], seed) + scatter(0, -10, w, 40, Math.round(w / 22), seed, () => f('M-6 -8H6L0 22Z', ICE[0], 0.8), { turn: 6, s: [0.8, 1.7] });

const WHITETABLE = (panel) => {
  const W = 360, H = 200, h2 = 172, wide = (...p) => panel(W, ...p), half = (...p) => panel(h2, ...p);
  const night = (w, seed = 9) => bands(w, H, ['#162236', '#273a55', '#4b6684'], seed);
  return [
    { id: 'i-open', at: 15001, title: 'The White Table', opening: true, page: [
      { cap: 'Right in the middle of the country there\'s a flat piece of ice, and there\'s nothing on it. Bram walked for three days. There was still nothing on it.', draw: () => wide(flat(W, H), king(212, 160, 0.62), l(Array.from({ length: 13 }, (_, i) => `M${200 - i * 15} ${160 + i * 2.2}l5 .6`).join(''), ICE[2], 2.6), blow(W, H, 26)) },
      { half: 1, cap: 'On the fourth day there was a line, and a man with a flag was moving it.', draw: () => half(flat(h2, H, 5), l('M10 170L160 158', RED[0], 4), man(92, 176, 2, { skin: '#e6bd9c', c: NAVY, beard: '#cda863', hair: '#cda863', arm: [22, -44], hold: l('M0 20V-34', '#5f4a36', 2.4) + f('M0 -34H22V-19H0Z', RED[0]) }), blow(h2, H, 14, 8)) },
      { half: 1, say: 'One step back, if you please, sir. It\'s gone ten.', who: 'Sten, the Marker', draw: () => half(flat(h2, H, 7), face(STEN, 8, 32, 156), blow(h2, H, 10, 9)) },
      { cap: 'The palace was on a glacier, and the glacier was on its way out. It went one step a day. Every morning at ten the whole court got up, took hold of the furniture, and walked it one step back.', draw: () => wide(inside(W, H, 11), box(0, 160, W, 44, ICE[0]), box(0, 160, W, 3, ICE[2]), f('M92 160V118H150V100H156V160H150V130H98V160Z', '#6b4a3a') + f('M94 118H150V126H94Z', RED[0]), man(82, 176, 1.35, { skin: '#c79068', c: NAVY, arm: [12, -32] }), man(174, 176, 1.35, { skin: '#e6bd9c', c: RED, hair: '#cda863', dress: 1, arm: [-13, -34] }), at(262, 170, 1.4, f('M-26 -34H26V-28H-26ZM-23 -28H-19V0H-23ZM19 -28H23V0H19Z', '#6b4a3a') + at(0, -34, 0.7, candle(1))), man(218, 178, 1.35, { skin: '#84543a', c: NAVY, arm: [12, -36] }), man(310, 178, 1.35, { skin: '#d9a882', c: ['#5b7f99', '#3b5a72'], hair: '#8c8b88', arm: [-13, -36] }), man(32, 184, 1.35, { skin: '#d9a882', c: RED, hair: '#e8e3d6', dress: 1, arm: [18, -30], hold: f('M-6 4Q-10 -10 0 -12Q10 -10 7 4Z', '#b98a5a') + f('M-3 -10l-2 -6l4 3ZM3 -10l3 -6l-5 3Z', '#b98a5a') + dot(-2, -5, 0.9, K) + dot(3, -5, 0.9, K) })) }] },
    { id: 'i-draw', at: 15200, title: 'Everything', page: [
      { half: 1, say: 'You\'re standing in my light. You\'re standing in Corrow, in fact.', who: 'Queen Solveig', draw: () => half(inside(h2, H, 13), face(SOLVEIG, 8, 32, 156)) },
      { half: 1, cap: 'He moved. He was in the sea.', draw: () => half(inside(h2, H, 14), bust(11, 'think', 8, 30, 156)) },
      { cap: 'You could see all fifty-two lands from up there. She drew them every day, and she started at the top left. It had taken twenty-six years, and she\'d never been to any of them.', draw: () => wide(bands(W, H, ['#6f97b4', '#a5c1d2', '#e6e3cf'], 15), at(246, 120, 1.25, country(0, 0, 1)), f('M-4 204V150L70 142L150 156L176 204Z', SNOW[0]) + f('M150 156L176 204H120Z', ICE[2]), at(74, 172, 1.7, f('M20 0L26 -34H30L34 0ZM18 -30L42 -34L44 -12L20 -8Z', '#6b4a3a') + f('M20 -31L41 -34L43 -14L21 -10Z', PAPER[0]) + l('M24 -26q6 -4 14 -3M25 -20q6 3 13 -1', '#6d9ab2', 1) + f('M-13 0Q-11 -20 -7 -28L-8 -37Q0 -42 8 -37L7 -28Q11 -20 13 0Z', NAVY[0]) + f('M-9 -36Q0 -30 9 -36L10 -31Q0 -25 -10 -31Z', SNOW[0]) + dot(2, -46, 6.5, '#e6bd9c') + dot(5, -46, 0.9, K) + f('M-6 -40Q-8 -55 2 -55Q9 -55 9 -49Q4 -51 1 -49L-1 -39Z', '#e8e3d6') + l('M6 -34L20 -24', NAVY[1], 4.4))) },
      { half: 1, say: 'Doesn\'t it get lonely?', who: 'Bram', draw: () => half(inside(h2, H, 17), bust(11, 'idle', 8, 30, 156)) },
      { half: 1, say: 'I\'ve got everybody.', who: 'Queen Solveig', draw: () => half(inside(h2, H, 18), face({ ...SOLVEIG, brow: undefined }, 8, 32, 156)) },
      { cap: 'There were nine thousand drawings. They kept them in the cold, on lines, and when it blew you could hear the whole country flapping.', draw: () => wide(inside(W, H, 19), [30, 84, 138].map((y, j) => l(`M-4 ${y - 12}Q180 ${y + 6} 364 ${y - 12}`, '#5f4a36', 1.6) + Array.from({ length: 6 }, (_, i) => { const x = 34 + i * 58 + (j % 2) * 14, q = (x - 180) / 184; return at(x, y - 6 + 9 * (1 - q * q), 1, box(-23, 0, 46, 36, PAPER[0]) + box(-20, 3, 40, 30, ['#c9dbe3', '#d9d6bd', '#b9c8c9'][(i + j) % 3]) + country(0, 18, 0.24) + box(-14, -4, 3, 8, '#8b6845') + box(11, -4, 3, 8, '#8b6845'), ` rotate(${((i * 7 + j * 5) % 9) - 4})`); }).join('')).join(''), king(180, 200, 0.95)) }] },
    { id: 'i-edges', at: 15400, title: 'A ruler', page: [
      { half: 1, say: 'You know what fog is? It\'s damp. It hasn\'t got corners.', who: 'Queen Solveig', draw: () => half(inside(h2, H, 21), face(SOLVEIG, 8, 32, 156)) },
      { half: 1, cap: 'She took out a ruler.', draw: () => half(inside(h2, H, 22), sheet(86, 116, 140, 120, [], { r: -3 }), country(86, 114, 0.84, { fog: true }), at(96, 98, 1, box(-70, -8, 140, 16, BRASS[0]) + l(Array.from({ length: 17 }, (_, i) => `M${-64 + i * 8} -8v${i % 4 ? 5 : 9}`).join(''), INK, 1.1), ' rotate(12)')) },
      { cap: 'She laid it down one way, and then the other. She drew the lines in very lightly, as if she\'d rather not have. It was the same size everywhere, and every other one was clear.', draw: () => wide(box(0, 0, W, H, '#7a5a42'), box(0, 0, W, 8, '#946f52'), sheet(178, 102, 262, 184, [], { r: -1 }), at(178, 102, 1.32, country(0, 0, 1, { sq: 1 }) + l([-54, -38, -22, -6, 10, 26, 42, 58].map((x) => `M${x} -60V60`).join('') + [-46, -30, -14, 2, 18, 34, 50].map((y) => `M-84 ${y}H84`).join(''), INK, 0.6, 0.6)), reach(330, 214, 268, 128, '#e6bd9c', NAVY[0], 17), l('M270 130L252 108', '#33363b', 3.4)) },
      { half: 1, say: 'That\'s a board.', who: 'Bram', draw: () => half(inside(h2, H, 24), bust(11, 'wow', 8, 30, 156)) },
      { half: 1, say: 'I\'ve been trying very hard not to say so for twenty-six years.', who: 'Queen Solveig', draw: () => half(inside(h2, H, 25), face({ ...SOLVEIG, brow: undefined, eyes: 'tired' }, 8, 32, 156)) }] },
    { id: 'i-names', at: 15600, title: 'The old map', page: [
      { cap: 'She\'d got one from before the fog. It was the only one there was, and it was in the coldest room, under a sheet, like somebody asleep.', draw: () => wide(bands(W, H, ['#2f4c64', '#4d6f8a', '#7c9db4'], 27), scatter(0, -10, W, 30, 16, 6, () => f('M-6 -8H6L0 26Z', ICE[1], 0.8), { turn: 6 }), box(70, 138, 220, 46, ICE[1]) + box(70, 138, 220, 6, ICE[0]) + box(226, 144, 64, 40, ICE[2]), f('M84 138L98 118H262L278 138Z', PAPER[0]) + f('M176 138L182 116H264L280 138Z', '#fff') + f('M182 116H264L280 138L268 150L250 140L232 154L214 141L196 152L176 138Z', SNOW[1]) + l('M104 130Q124 122 140 130T168 126', '#8b7a55', 1.6), man(306, 190, 1.6, { skin: '#e6bd9c', c: NAVY, hair: '#e8e3d6', dress: 1, arm: [-20, -38] }), king(44, 192, 1.55), at(56, 118, 1, l('M0 0V-12', BRASS[1], 2) + glow(0, 0, 36))) },
      { half: 1, cap: 'Thirty of the names had been scratched out. It had been done with a knife. It had been done neatly.', draw: () => half(box(0, 0, h2, H, PAPER[0]), l('M-4 150Q40 120 70 140T176 110M20 -4Q50 40 30 90', '#9c8a62', 2), [[44, 34, 'Haddon'], [122, 58, ''], [58, 82, ''], [128, 104, 'Lorn'], [48, 128, ''], [118, 150, ''], [60, 176, 'Tey']].map(([x, y, t]) => t ? serif(t, x, y, 17, '#4a4030', ' font-style="italic"') : l(`M${x - 28} ${y - 9}l54 9M${x - 28} ${y}l54 -10M${x - 26} ${y - 5}h52M${x - 24} ${y + 3}l48 -13M${x - 22} ${y - 12}l46 14`, '#8a6f4c', 2.2)).join('')) },
      { half: 1, say: 'There were eighty-two of us. I\'d like to know who tidied up.', who: 'Queen Solveig', draw: () => half(bands(h2, H, ['#2f4c64', '#4d6f8a', '#7c9db4'], 29), glow(30, 60, 90), face(SOLVEIG, 8, 32, 156)) }] },
    { id: 'i-light', at: 15800, title: 'A light', page: [
      { half: 1, say: 'You\'ll want the blue drawer, sir. I didn\'t tell you that.', who: 'Viggo, who does the pegs', draw: () => half(inside(h2, H, 31), face(VIGGO, 8, 32, 156)) },
      { half: 1, cap: 'It said Ashlar on the front, and it was full.', draw: () => half(bands(h2, H, ['#4d6f8a', '#6f93ab', '#a5c1d2'], 32), box(18, 58, 136, 130, '#4f7394') + box(118, 58, 36, 130, '#3b5a72') + box(10, 104, 152, 58, '#5b83a5') + box(122, 104, 40, 58, '#466a88'), f('M22 104L30 74L60 82L84 68L112 80L142 72L150 104Z', PAPER[0]) + l('M34 92L60 84M70 90L104 84M112 92L140 86', PAPER[1], 2), box(54, 118, 64, 22, PAPER[0]) + serif('Ashlar', 86, 134, 15, INK), box(74, 148, 24, 5, BRASS[0])) },
      { cap: 'It was the same drawing, four thousand times. It was a dark hill with a hut on it, and there was a light in the window. On some of them she\'d written, late again. On one she\'d written, roof!', draw: () => wide(box(0, 0, W, H, '#7a5a42'), [[74, 74, -7, 'late again'], [286, 78, 6, 'roof!'], [104, 142, 4, ''], [262, 146, -5, 'late again'], [180, 98, -1, 'good night']].map(([x, y, r, t]) => at(x, y, 1.12, box(-54, -38, 108, 80, K, 0.2) + box(-56, -41, 108, 80, PAPER[0]) + box(-51, -36, 98, 60, '#273a55') + f('M-51 24V6Q-20 -10 10 -4T47 6V24Z', '#1a2b22') + f('M-14 -5V-15L-4 -23L6 -15V-5Z', '#0f1a18') + box(-7, -13, 6, 6, GLOW) + dot(-4, -10, 9, GLOW, 0.25) + scatter(-48, -34, 92, 24, 9, 3 + Math.abs(r), () => dot(0, 0, 0.9, '#e6eaf4')) + (t ? serif(t, 0, 35, 9.5, INK, ' font-style="italic"') : ''), ` rotate(${r})`)).join('')) },
      { say: 'It\'s the last thing at night. I finish at the bottom right, and I look for that, and then I go to bed. It went out, in the spring. I thought that you\'d died. And then a very small dot came through the gate.', who: 'Queen Solveig', draw: () => wide(night(W, 34), glow(96, 100, 100), face({ ...SOLVEIG, brow: undefined, eyes: 'wide' }, 20, 28, 144), at(272, 104, 1.1, f('M-80 100V20Q-30 -10 20 0T90 14V100Z', '#1a2b22') + l('M-20 2Q0 24 30 28T84 60', '#4a5a46', 3) + dot(-20, 0, 2.4, GLOW) + dot(-20, 0, 9, GLOW, 0.24)), scatter(190, 0, 170, 80, 24, 5, () => dot(0, 0, 1, '#e6eaf4'))) }] },
    { id: 'i-dot', at: 16000, title: 'One missing', page: [
      { half: 1, cap: 'Bram looked at the drawings for a long time. There was something wrong with the middle.', draw: () => half(box(0, 0, h2, H, PAPER[0]), country(86, 96, 1.06, { fog: false }), `<circle cx="84" cy="70" r="17" fill="${PAPER[0]}"/><circle cx="84" cy="70" r="17" fill="none" stroke="${RED[0]}" stroke-width="1.600" stroke-dasharray="4 4"/>`) },
      { half: 1, say: 'You\'ve left one out.', who: 'Bram', draw: () => half(inside(h2, H, 37), bust(11, 'idle', 8, 30, 156)) },
      { half: 1, say: 'I can\'t see it from here.', who: 'Queen Solveig', draw: () => half(inside(h2, H, 38), face({ ...SOLVEIG, brow: undefined }, 8, 32, 156)) },
      { half: 1, cap: 'So he took her down.', draw: () => half(bands(h2, H, ['#8fb0c4', '#c9d9d6', '#e9e4cb'], 39), f('M-4 60L60 74L120 150L176 170V204H-4Z', SNOW[0]) + f('M60 74L120 150L90 204H40Z', ICE[1]), f('M96 204Q130 176 176 172V204Z', '#93a06c'), man(70, 118, 1.1, { skin: '#e6bd9c', c: NAVY, hair: '#e8e3d6', dress: 1, arm: [16, -22] }), king(100, 142, 1.1, { arm: [-14, -36] })) },
      { cap: 'It was four hours to the first grass. She stood on it. She asked them what you did with your feet. Then she turned round, and for the first time she had a look at where she lived.', draw: () => wide(bands(W, H, ['#8fb0c4', '#c3d6da', '#e9e4cb'], 40), f('M40 110L330 104L364 128V204H-4V130Z', ICE[1]) + f('M40 110L330 104L364 128Q180 118 -4 130Z', SNOW[0]) + l('M90 122l-8 26M190 118l6 30M280 118l10 24', ICE[2], 2), at(196, 112, 0.72, table16(1)), f('M-4 204V166Q120 146 364 160V204Z', '#93a06c') + scatter(0, 168, W, 26, 26, 7, (R) => l('M-3 0L-4 -7M0 0V-9M3 0L4 -7', '#6d7a4e', 1.4) + (R() < 0.4 ? dot(0, -10, 2, GLOW) : ''), { turn: 12 }), man(104, 194, 1.7, { skin: '#e6bd9c', c: NAVY, hair: '#e8e3d6', dress: 1, arm: [20, -44], hold: f('M-3 -8H11V4H-3Z', PAPER[0]) }), king(62, 196, 1.45)) },
      { half: 1, say: 'It\'s so small. I could have waved.', who: 'Queen Solveig', draw: () => half(bands(h2, H, ['#8fb0c4', '#c9d9d6', '#e9e4cb'], 41), face({ ...SOLVEIG, brow: undefined, eyes: 'wide' }, 8, 32, 156)) },
      { half: 1, cap: 'Somebody on the ice was waving, as it happens. They\'d stopped the furniture and come out to see.', draw: () => half(flat(h2, H, 43), [[34, 182, '#c79068', NAVY], [70, 174, '#e6bd9c', RED], [106, 180, '#84543a', ['#5b7f99', '#3b5a72']], [142, 174, '#d9a882', NAVY]].map(([x, y, sk, c], i) => man(x, y, 1.3, { skin: sk, c, dress: i % 2, arm: [16, -58] })).join(''), blow(h2, 110, 9, 6)) },
      { move: 1, say: 'It\'s on the back of the old map, in the corner, where you\'d put the price. I always thought it was one. I think that you\'d better have it. I\'ll leave a light on.', who: 'Queen Solveig', draw: () => wide(night(W, 45), glow(90, 100, 110), face({ ...SOLVEIG, brow: undefined }, 6, 26, 142), sheet(262, 100, 164, 122, [], { r: 4 }), at(262, 100, 1, l('M-70 -40Q-30 -52 0 -40T70 -46M-70 40Q-40 30 -20 42', PAPER[1], 1.6) + serif('8. e5', 6, 14, 44, INK, ' font-weight="700"'), ' rotate(4)')) }] },
  ];
};

const WORLDS = lights('glacier', [['#7d98a9', '#58748a'], ['#22344a', '#152335']], [
  ['bright', false, [96, 76, 15, '#fffdf0'], ['#5f93b8', '#a3c6d8', '#e3eef0'], ['#b7cfdb', '#98b7c8'], ['#eef4f5', '#d5e3ea', '#b4cbd8', '#8fadc0']],
  ['whiteout', false, [300, 96, 18, '#ffffff'], ['#b3c6d0', '#d3dfe3', '#eef1ef'], ['#cfdde3', '#b9ccd6'], ['#f3f5f4', '#dfe7ea', '#c3d2da', '#a0b6c4']],
  ['low', false, [306, 132, 21, '#ffd9a0'], ['#6b88a8', '#c0b5b5', '#f4d3a5'], ['#b3b0bd', '#9099ae'], ['#ecdfd3', '#cfc8cd', '#a8aebe', '#7d8ca4']],
  ['blue', false, [86, 142, 21, '#ffc7b0'], ['#2f4270', '#7a739c', '#dba6a4'], ['#71779c', '#535f86'], ['#a9b4cc', '#8795b6', '#66769b', '#47577c']],
  ['aurora', true, [304, 64, 13, '#f3f6ee'], ['#0a1528', '#17415a', '#3f8a86'], ['#24445c', '#1b3349'], ['#5c7d98', '#456480', '#314c67', '#20364d']],
]);
const spike = `<path d="M-13 0L-9 -17L-4 0ZM-6 0L1 -40L8 0ZM6 0L12 -23L17 0Z" fill="#c4d8e2"/><path d="M1 -40L8 0H1ZM12 -23L17 0H12Z" fill="#8fb0c4"/><path d="M-6 0L1 -40L0 -14Z" fill="#f8faf9"/>`;
const drift = `<path d="M-27 0Q-22 -13 -6 -14Q8 -17 14 -8Q24 -8 28 0Z" fill="#f8faf9"/><path d="M6 -14Q12 -13 14 -8Q24 -8 28 0H0Q12 -4 6 -14Z" fill="#b9cedb"/>`;
const flag = `<path d="M-1 0L1 -42" stroke="#5f4a36" stroke-width="2.200"/><path d="M1 -42Q10 -45 20 -40V-28Q10 -33 0.500 -30Z" fill="#b3423a"/><path d="M-9 0Q-4 -6 0 -5Q6 -6 10 0Z" fill="#f8faf9"/>`;
const crack = `<path d="M-26 -3L-12 -7L0 -4L10 -8L27 -4L14 0L2 1L-10 -1Z" fill="#22394f"/><path d="M-26 -3L-12 -7L0 -4L10 -8L27 -4L10 -5L0 -1L-12 -4Z" fill="#587c96"/>`;
const chairs = `<path d="M-14 0V-22H-11V0ZM5 0V-34H8V0ZM-14 -22H8V-17H-14Z" fill="#6b4a3a"/><path d="M5 -34H8V-22H5Z" fill="#4d342a"/><path d="M-13 -24H6V-20H-13Z" fill="#b3423a"/><path d="M-15 -23Q-4 -28 7 -23L5 -21H-13Z" fill="#f8faf9"/><path d="M4 -34Q7 -38 10 -34Z" fill="#f8faf9"/>`;
const easel = `<path d="M-8 0L0 -36L8 0M0 -30L3 0" stroke="#6b4a3a" stroke-width="2.400" fill="none"/><path d="M-14 -34H14V-13H-14Z" fill="#f3ecd8"/><path d="M-11 -31H11V-16H-11Z" fill="#a5c1d2"/><path d="M-11 -16V-21Q-4 -26 2 -22T11 -22V-16Z" fill="#a8b08a"/><path d="M-15 -12H15V-10H-15Z" fill="#4d342a"/>`;
const PROPS = [[prop(17, spike), 17, 42, 9], [prop(26, drift), 28, 18, 10], [prop(10, flag), 14, 46, 4], [prop(24, crack), 27, 10, 4], [prop(13, chairs), 15, 38, 2], [prop(14, easel), 16, 38, 2]];
const HORIZON = 'M-10 230V166H410V240H-10Z'; // it isn't called the Table for nothing
const beyond = (a, b) => `<path d="M-10 166H410V172H-10Z" fill="#fff" opacity=".55"/><path d="M-10 166L20 160L52 166ZM300 166L336 158L372 166Z" fill="${b}" opacity=".7"/><g fill="none" stroke-linecap="round" opacity=".28"><path d="M-10 60Q90 20 190 52T410 34" stroke="#9fe0d0" stroke-width="12"/><path d="M-10 84Q110 48 210 78T410 62" stroke="#c9b8e6" stroke-width="7"/></g>`;
const PLACES = places(`
Nothing | There's more of it further on.
A Bit of Snow | It's the one that came with you.
The First Flag | They've moved it. It was over there when you set off.
Ten O'Clock | One step back, please.
Bram's Footprints | They're yours, from this morning. You've been round.
The Long Straight | It could do with a bend.
Blue Crack | Don't look down. Well, you have now.
Somebody's Chair | It got left behind on a Tuesday. It's on its way to the sea.
Mirror Guard | That's not him. That's you, and you look tired.
The Dent | It fell out of the sky, and nobody's owned up.
Cold Kettle | It froze while it was boiling. It's still got the steam on.
Top Left | That's where she starts.
The Groan | It isn't a bear. It's only the floor.
Skate Rack | The left ones are quicker. No one's talking about it.
Slow Corner | It takes a year to turn. You can watch.
Windowsill of the World | That smudge is Vessamer. It's still raining there.
A Hat, Going Past | It's from Lindmoor. It went by at noon.
Yesterday's Dining Room | It's that dip there, with the crumbs in.
Halfway Across | It's flat on both sides. Take your pick.
The Snow Clock | It's got one hand, and it's pointing at you.
Peg Store | Nine thousand. He counts them when he can't sleep.
Sten's Line | He's painted it eight thousand times. It's still the best one in the country.
The Quiet | You can hear your own scarf.
Ice Library | They're all about swimming.
The Other Glove | It's waving.
Corner of the Fog | You could cut yourself on it.
Clear Square | It's nice here. There's a sheep.
Foggy Square | There's a sheep in here as well. You can hear it.
The Ruler | It's brass, and it's cold, and it's never been wrong. It's sorry.
Pencil Shavings | She's blue on Mondays.
Frozen Echo | Come back in April. It says hello in April.
The Old Edge | There was a ballroom here. It's in the river now.
Under the Sheet | Let it sleep.
A Neat Knife | It's in the ice, about an arm down. It's very old, and very clean.
Haddon | It's just a name on a post. There isn't a Haddon.
Thirty Posts | Somebody's put them up again, and they've left them blank.
Lamp Oil | She doesn't put it on the list. It's on the list every week.
The Blue Drawer | It sticks a bit. It gets opened every night.
Late Again | There's a mark where she leans.
The Night It Went Out | There isn't a drawing for that one. There's a hole in the paper.
A Very Small Dot | That's you, there. No, there.
Steep Bit | She held on to your sleeve. She says that she didn't.
First Grass | It tickles. It's supposed to.
What Feet Do | You're getting the hang of it.
The Wave | They're still at it.
A Mistake | She's rubbed it out, and done it again, and now it's got her in.
The Eighty-Second Name | It'll come to her.
Good Night | You can see it from here, if you know where to look.
Bottom Right | Nearly home.
The Table | It's one step nearer than it was.`);

const skater = l('M-14 1H4M2 1H20', '#8a979e', 2.6) + f('M-13 -32Q-16 -68 -8 -82H9Q16 -68 14 -32Z', '#5b7f99') + f('M3 -82H9Q16 -68 14 -32H5Q10 -56 3 -82Z', '#3b5a72') + f('M-13 -40H14L16 -26H-16Z', '#f8faf9') + f('M6 -40H14L16 -26H4Z', '#c4d8e2') + dot(1, -92, 9.5, '#e6bd9c') + f('M-13 -90Q-15 -112 1 -112Q16 -112 14 -90L8 -97H-6Z', '#f8faf9') + f('M6 -111Q16 -108 14 -90L8 -97Z', '#c4d8e2') + dot(5, -91, 1.3, '#17191e') + l('M-28 -6L-14 -138', '#5f4a36', 3) + f('M-17 -134L-13 -154L-9 -133Z', '#dfe6e6') + '<ellipse cx="20" cy="-58" rx="17" ry="25" fill="#22394f"/><ellipse cx="20" cy="-58" rx="14" ry="22" fill="#a9c6d5"/>' + f('M10 -70L28 -80L30 -72L10 -58ZM11 -52L31 -64L31 -60L12 -48Z', '#fff');
const WAR = {
  army: {
    foot: { gait: 'march', step: true, body: skater, legs: [[-5, -34, 33, 7.5, '#22394f'], [7, -34, 33, 7.5, '#38566e']] },
    flag: (s) => l('M0 0V-150', '#5f4a36', 3.4) + f(`M0 -150Q24 ${-155 - s * 4} 50 ${-149 + s * 3}V${-111 + s * 3}Q24 ${-117 - s * 3} 0 -112Z`, '#f8faf9') + l(`M0 -150Q24 ${-155 - s * 4} 50 ${-149 + s * 3}V${-111 + s * 3}Q24 ${-117 - s * 3} 0 -112`, '#8fb0c4', 1.6), dust: '#eef4f6' },
  stone: ({ pawn, spear, cut, M, drum, ring, box, V, pole }) => [pawn(), ...[-0.13, 0.13].flatMap((z) => [cut([[-0.42, 0.03], [-0.36, 0], [0.36, 0], [0.48, 0.09], [0.4, 0.05], [0.3, 0.035]], 0.012, M(0, 0.0, z), 1, 0.008)]), drum(0.36, 0.36, 0.03, M(0.36, 0.62, -0.03, 0, 0, Math.PI / 2 - 0.12, V(1, 1, 0.78)), 1, false, 30), ring(0.355, 0.026, M(0.36, 0.62, -0.03, 0, Math.PI / 2, 0.12, V(0.78, 1, 1)), 1), ring(0.355, 0.012, M(0.39, 0.62, -0.03, 0, Math.PI / 2, 0.12, V(0.78, 1, 1)), 3), ...spear(-0.2, 0.3, 1.5), drum(0.12, 0.25, 0.14, M(-0.01, 1.06, 0), 0)],
  mat: [[0.05, 0.075, 0.1], [0.2, 0.27, 0.33], [0.9, 0.96, 1], [0.034, 0.042, 0.052], 0.06],
  lines: ['We can\'t see them. We can see us. It\'s their shields.', 'They went by very fast, and they said good morning on the way.', 'The front line\'s fallen over. Nobody\'s hit them yet.', 'I ordered them to stand still, and they did, and they\'re still going.', 'There\'s nowhere to hide up here. Private Lisk is hiding behind Private Moss.', 'They skated round us in a circle. Now we\'re on an island.', 'They\'ve sent a white flag. It\'s not a surrender. It\'s just their flag.', 'Our own arrows are coming back. They\'re very well polished, those shields.', 'It\'s ten o\'clock, and they\'ve all taken one step back. We cheered. They do it every day.', 'The sun\'s come out, and it\'s come out four hundred times.', 'The ice said something. Nobody\'s breathing.', 'She\'s up there, drawing it. The men are sucking their stomachs in.', 'We charged downhill. There isn\'t a downhill. I don\'t know what we did.', 'You can hear their blades before you see them. It\'s like somebody tearing paper, a long way off.', 'We\'ve lost the east. It broke off.', 'They bow at the end of each charge, and they don\'t stop while they\'re doing it.', 'It\'s so white that the lads have started walking into each other and saying sorry to the snow.', 'The palace is a step nearer to us than it was. It\'s the first thing that\'s gone our way all week.', 'They\'re all round the door with their mirrors up. There are ten thousand of you coming the other way, and you don\'t look friendly.', 'She\'s at her table, and she says she\'ll be with us in a moment. She\'s just got to put us in.'],
};
const AIR = { n: 36, tones: ['#ffffff', '#f3f8fa', '#dbe8ef'], birds: false, born(p, w, h, first, rnd) { p.x = first ? rnd(0, w) : -20; p.y = rnd(0.2, 1) * h; p.k = rnd(0.5, 1.5); }, move(p, dt, wind, u) { p.x += (46 + 70 * wind + 30 * Math.sin(p.t * 0.5 + p.a)) * p.z * p.k * u * dt; p.y += (Math.sin(p.t * 1.4 + p.a) * 7 + 3) * u * dt; }, draw(g, p, u) { const d = (5 + 15 * p.k) * p.z * u; g.globalAlpha = 0.25 + 0.5 * p.z; g.strokeStyle = p.c; g.lineCap = 'round'; g.lineWidth = (0.8 + p.z) * u; g.beginPath(); g.moveTo(p.x, p.y); g.quadraticCurveTo(p.x - d * 0.5, p.y + 1.5 * u, p.x - d, p.y + 0.4 * u); g.stroke(); } }; // snow going by, low and in a hurry
const call = (tone, k) => { if (k < 0.7) { const q = 46 + k * 26; tone({ freq: q, dur: 1.8, type: 'sawtooth', gain: 0.009, slide: 1.35 }); tone({ freq: q * 1.52, dur: 1.5, type: 'triangle', gain: 0.012, delay: 0.25, slide: 0.72 }); tone({ freq: q * 3.1, dur: 0.5, type: 'sawtooth', gain: 0.004, delay: 1.5, slide: 0.6 }); } else for (let i = 0; i < 4; i++) tone({ freq: 2600 + (i % 2) * 500, dur: 0.22, noise: true, gain: 0.014, delay: i * 0.38 }); }; // the ice groaning like a ship; or somebody going by on skates
const LAND = { name: 'The White Table', queen: 'Queen Solveig Isk, the Cold Regent', worlds: WORLDS, places: PLACES, seat: table16, seatW: 118, home: 'The Table', kind: 'glacier', props: PROPS, horizon: HORIZON, beyond, war: WAR, air: AIR, call };

return { LAND, STORY: WHITETABLE };
})();

export const LAND17 = (() => {
// The seventeenth land: Garrowdeep, where everything you say comes back. King Tamas, sixty drummers, and a very large noise.

const ROCK = ['#c4a98c', '#9c8069', '#715a4c', '#483a35'], DEEP = ['#5d5560', '#3e3a46', '#28262f'], SKY = ['#8fa3ad', '#b9c3c0', '#e0d9c6'], PLUM = ['#6d4458', '#4a2d3d'], HIDE = ['#e6d6b4', '#b9a27a'], WOOD = ['#7a5a3f', '#533c2b'], GLOW = '#ffcf7a', INK = '#2c2730';
const TAMAS = { skin: 2, hair: 'wild', tint: 'grey', eyes: 'tired', beard: 'short', chest: ['coat', PLUM, HIDE] };
const BRIJ = { skin: 4, hair: 'bun', tint: 'black', soft: 1, brow: 'hard', chest: ['jerkin', ['#7b5b49', '#533c33'], HIDE] };
const OLLO = { skin: 1, hair: 'curly', tint: 'red', young: 1, eyes: 'wide', chest: ['tunic', PLUM, HIDE] };

/** One wall of a gorge, in steps, leaning over you. side: 1 = on the left. */
const cliff = (w, h, side, seed = 3, c = ROCK) => { const R = rng(seed), X = (x) => (side > 0 ? x : w - x); let a = `M${X(-4)} -4H${X(w * 0.34)}`, b = ''; for (let i = 0; i < 7; i++) { const y = (i / 6) * h, x = w * (0.16 + 0.2 * R()); a += `L${X(x).toFixed(0)} ${y.toFixed(0)}L${X(x * 0.88).toFixed(0)} ${(y + h * 0.09).toFixed(0)}`; b += `M${X(-4)} ${(y + 8 + R() * 6).toFixed(0)}L${X(x * 0.84).toFixed(0)} ${(y + h * 0.08).toFixed(0)}`; } return f(`${a}V${h + 4}H${X(-4)}Z`, c[1]) + f(`M${X(-4)} -4H${X(w * 0.12)}L${X(w * 0.07)} ${h * 0.4}L${X(w * 0.13)} ${h + 4}H${X(-4)}Z`, side > 0 ? c[0] : c[2]) + l(b, c[2], 2, 0.75); };
const gorge = (w, h, seed = 3, sky = SKY) => bands(w, h, sky, seed) + f(`M${w * 0.3} ${h * 0.42}L${w * 0.42} ${h * 0.2}L${w * 0.55} ${h * 0.34}L${w * 0.72} ${h * 0.16}V${h + 4}H${w * 0.3}Z`, '#a89a92', 0.8) + cliff(w, h, 1, seed) + cliff(w, h, -1, seed + 4) + f(`M-4 ${h * 0.86}Q${w * 0.5} ${h * 0.8} ${w + 4} ${h * 0.86}V${h + 4}H-4Z`, ROCK[2]);
const drum = (x, y, s, o = '') => at(x, y, s, f('M-16 -18Q-18 0 -13 14Q0 20 13 14Q18 0 16 -18Z', PLUM[0]) + f('M4 -14Q6 4 3 17Q9 17 13 14Q18 0 16 -18Z', PLUM[1]) + `<ellipse cx="0" cy="-18" rx="16" ry="6" fill="${HIDE[0]}"/><ellipse cx="0" cy="-18" rx="16" ry="6" fill="none" stroke="${WOOD[1]}" stroke-width="2"/>` + l('M-15 -12L-8 14L-1 -11L6 15L14 -12', HIDE[1], 1.6) + o);
const drummer = (x, y, s, o = {}) => man(x, y, s, { skin: '#c79068', c: PLUM, hair: '#2f2620', arm: [15, -26], arm2: [-15, -28], ...o }) + drum(x, y - 14 * s, s * 0.72) + at(x, y, s, l('M15 -26L6 -21M-15 -28L-6 -21', WOOD[0], 2));
/** Rings of sound. */
const ring = (x, y, n, c = '#fff', step = 16, o = 0.5) => Array.from({ length: n }, (_, i) => `<circle cx="${x}" cy="${y}" r="${14 + i * step}" fill="none" stroke="${c}" stroke-width="${(2.6 - i * 0.25).toFixed(1)}" opacity="${(o * (1 - i / (n + 1))).toFixed(2)}"/>`).join('');
const hail = (w, h, n, seed = 5) => scatter(0, 0, w, h, n, seed, (R) => dot(0, 0, 1.4 + R() * 1.4, '#fff') + l('M2 -3l3 -7', '#fff', 0.9, 0.6), { turn: 10 });
/** Patience: a very fine cannon, from the front. */
const cannon = (s = 1, plank) => at(0, 0, s, f('M-46 -20L34 -38L40 -14L-40 0Z', '#3d4147') + f('M-46 -20L34 -38L36 -31L-45 -13Z', '#646a70') + `<ellipse cx="37" cy="-26" rx="7" ry="13" fill="#23262a"/>` + l('M-28 -25L-24 -4M4 -32L9 -10', '#a88a4c', 4) + dot(-14, 0, 17, WOOD[1]) + dot(-14, 0, 12.5, WOOD[0]) + l('M-14 -14V14M-28 0H0M-24 -10L-4 10M-4 -10L-24 10', WOOD[1], 2.4) + dot(-14, 0, 4, '#a88a4c') + (plank ? l('M-36 -14L30 -29M-20 -10L20 -19', WOOD[0], 2.4) + f('M10 -33L22 -36L25 -26L14 -23Z', WOOD[0]) + l('M12 -31l10 -2M14 -27l9 -2', WOOD[1], 1) : ''));
/** Answer: a castle hung in a gorge like a bell in a tower. k = 0 (one arch, one drum) … 1. */
function answer(k = 1, lit = false) {
  const win = (x, y, s = 1) => f(`M${x - 2.6 * s} ${y}V${y - 6 * s}Q${x} ${y - 10 * s} ${x + 2.6 * s} ${y - 6 * s}V${y}Z`, lit ? GLOW : DEEP[1]);
  let o = '<ellipse cx="0" cy="7" rx="108" ry="6" fill="#28262f" opacity=".3"/>' + f('M-106 6L-98 -52L-86 -60L-80 -104L-60 -112L-54 -70L-46 -40L-40 6Z', ROCK[1]) + f('M-106 6L-98 -52L-86 -60L-80 -104L-72 -108L-76 -50L-88 6Z', ROCK[0]) + f('M106 6L100 -64L88 -74L82 -116L62 -122L54 -80L46 -42L40 6Z', ROCK[2]) + f('M106 6L100 -64L88 -74L82 -116L74 -119L80 -60L92 6Z', ROCK[3]) + l('M-92 -40L-58 -52M-98 -16L-50 -26M60 -90L84 -84M54 -46L98 -36M50 -20L102 -10', ROCK[3], 1.8, 0.6);
  o += f('M-52 6V-30Q0 -74 52 -30V6H36V-14Q0 -48 -36 -14V6Z', ROCK[0]) + f('M20 -47Q38 -42 52 -30V6H36V-14Q30 -22 20 -28Z', ROCK[1]) + l('M-44 -22L-34 -10M-24 -40L-18 -28M0 -50V-34M24 -40L18 -28M44 -22L34 -10', ROCK[2], 1.8);
  if (k > 0.3) o += f('M-40 -44V-84H-16V-56Q-30 -52 -40 -44Z', ROCK[0]) + f('M-22 -84H-16V-56L-22 -54Z', ROCK[1]) + f('M-44 -84H-12L-28 -102Z', PLUM[0]) + f('M-28 -102L-12 -84H-24Z', PLUM[1]) + win(-30, -64) + f('M16 -56V-92H40V-44Q30 -52 16 -56Z', ROCK[0]) + f('M33 -92H40V-44L33 -49Z', ROCK[1]) + f('M12 -92H44L28 -112Z', PLUM[0]) + f('M28 -112L44 -92H32Z', PLUM[1]) + win(27, -68);
  if (k > 0.55) o += f('M-16 -58V-108H16V-58Q0 -62 -16 -58Z', ROCK[0]) + f('M6 -108H16V-58L6 -60Z', ROCK[1]) + f('M-18 -108Q-20 -134 0 -140Q20 -134 18 -108Z', PLUM[0]) + f('M6 -138Q20 -132 18 -108H8Q12 -126 6 -138Z', PLUM[1]) + f('M-9 -84Q0 -98 9 -84V-72Q0 -64 -9 -72Z', DEEP[2]) + win(-9, -98, 0.8) + win(9, -98, 0.8) + l('M0 -140V-152', WOOD[1], 1.8) + f('M0 -152Q10 -156 20 -150V-140Q10 -146 0 -142Z', '#e0d9c6');
  if (k > 0.8) o += f('M-86 -60H-64V-86H-86Z', ROCK[0]) + f('M-88 -86H-62L-75 -100Z', PLUM[0]) + win(-75, -68) + f('M64 -74H88V-100H64Z', ROCK[1]) + f('M62 -100H90L76 -115Z', PLUM[1]) + win(76, -80) + l('M-64 -72Q-52 -64 -40 -70M40 -76Q54 -70 64 -84', WOOD[1], 2.4);
  o += at(0, 0, 0.42, drum(0, -4, 1.5)) + (k > 0.3 ? at(-24, 0, 0.36, drum(0, -4, 1.5)) + at(24, 0, 0.36, drum(0, -4, 1.5)) : '');
  return at(0, 0, 0.92, o);
}

const GARROWDEEP = (panel) => {
  const W = 360, H = 200, h2 = 172, wide = (...p) => panel(W, ...p), half = (...p) => panel(h2, ...p);
  const hall = (w, seed = 9) => bands(w, H, ['#3e3a46', '#5d4a50', '#7a5f58'], seed) + l(`M-4 40Q${w / 2} -10 ${w + 4} 40M-4 64Q${w / 2} 14 ${w + 4} 64`, DEEP[2], 3, 0.6);
  return [
    { id: '17-open', at: 16001, title: 'Garrowdeep', opening: true, page: [
      { cap: 'After the ice, it was good to have a wall on each side. Bram said so. The walls said so too.', draw: () => wide(gorge(W, H, 3), ring(180, 134, 6, '#fff', 19), king(180, 176, 1)) },
      { half: 1, say: 'Hello?', who: 'Bram', draw: () => half(gorge(h2, H, 5), bust(11, 'idle', 8, 30, 156)) },
      { half: 1, say: 'Hello. Hello. Who is it? Hello.', who: 'The gorge', draw: () => half(bands(h2, H, SKY, 7), cliff(h2 * 1.9, H, 1, 7), ring(40, 100, 7, '#fff', 20, 0.8), scatter(12, 20, 110, 160, 7, 5, () => f('M-7 0Q0 -7 7 0Q0 6 -7 0Z', DEEP[1]), { turn: 20 })) },
      { cap: 'Then the drums started. It was a whole army, and then it was ten. It came from in front, and behind, and from underneath his hat. He counted the banners. There was one.', draw: () => wide(gorge(W, H, 8), f('M120 168Q180 120 240 168V204H120Z', DEEP[1]), ring(180, 150, 9, GLOW, 17, 0.6), Array.from({ length: 9 }, (_, i) => drummer(122 + i * 14.5, 170 - Math.sin((i / 8) * 3.14) * 15, 0.62)).join(''), l('M180 146V96', WOOD[1], 2) + f('M180 96Q198 90 212 97V120Q196 114 180 119Z', '#e0d9c6') + f('M186 106Q196 100 207 107Q196 114 186 106Z', PLUM[0]), hail(W, H, 26)) }] },
    { id: '17-threat', at: 16200, title: 'Six thousand men', page: [
      { half: 1, say: 'Turn back. I have six thousand men, and I haven\'t slept, and they haven\'t either.', who: 'King Tamas', draw: () => half(hall(h2, 11), face({ ...TAMAS, brow: 'hard', eyes: undefined }, 8, 32, 156)) },
      { half: 1, cap: 'He was good. His hand was shaking, though, and he\'d put it in his pocket.', draw: () => half(hall(h2, 12), f('M8 204L18 -4H128L150 204Z', PLUM[0]) + f('M98 -4H128L150 204H108Z', PLUM[1]) + l('M74 -4L80 204', PLUM[1], 2) + [30, 74, 118, 162].map((y) => dot(68, y, 4.5, HIDE[1])).join('') + f('M96 -4H136Q168 40 158 86Q152 118 128 134L106 118Q128 96 124 70Z', '#7d5067') + f('M130 -4H136Q168 40 158 86Q152 118 128 134L120 128Q146 96 140 50Z', '#5a3549') + f('M108 116L128 134L122 142L100 124Z', HIDE[0]) + f('M102 124L121 140L112 156H90Q88 138 102 124Z', '#c79068') + f('M80 146H132L126 204H84Z', PLUM[1]) + l('M79 146H133', HIDE[1], 4) + l('M146 116q7 5 5 14M154 108q10 8 8 22M84 126q-6 5 -4 13', '#fff', 2, 0.75)) },
      { cap: 'So the drums went on all night. Nobody on Bram\'s side slept. It turned out that nobody on the other side did either. They had four sticks each, and the sticks were worn down to pencils.', draw: () => wide(bands(W, H, ['#211f2a', '#38323f', '#5a4a50'], 13), cliff(W, H, 1, 15, [ROCK[2], ROCK[3], '#33292a']), cliff(W, H, -1, 17, [ROCK[2], ROCK[3], '#33292a']), glow(180, 150, 110), [[92, 0], [136, 1], [180, 0], [224, 2], [268, 0]].map(([x, z], i) => drummer(x, 184 + (i % 2) * 6, 1.25, { shut: z, skin: ['#c79068', '#84543a', '#e6bd9c', '#d9a882', '#a97350'][i] })).join('')) },
      { half: 1, say: 'Permission to stop, sire. Ollo\'s asleep, and he\'s still going.', who: 'Brij, who beats time', draw: () => half(hall(h2, 18), face(BRIJ, 8, 32, 156)) },
      { half: 1, cap: 'Ollo was. He had the best rhythm of any of them.', draw: () => half(hall(h2, 19), glow(86, 90, 90), face({ ...OLLO, eyes: 'closed' }, 8, 32, 156)) }] },
    { id: '17-count', at: 16400, title: 'Bram counts', page: [
      { half: 1, cap: 'A ploughman can tell how many sheep there are in a field without looking. You listen for the feet.', draw: () => half(gorge(h2, H, 21), king(86, 168, 2), ring(86, 60, 3, '#fff', 12, 0.4)) },
      { half: 1, say: 'Sixty.', who: 'Bram', draw: () => half(gorge(h2, H, 22), bust(11, 'think', 8, 30, 156)) },
      { cap: 'You could hear the king swallow. Then you could hear it again, from the other side.', draw: () => wide(hall(W, 23), f('M150 204V60Q180 40 210 60V204Z', ROCK[2]) + at(180, 178, 1.9, f('M-16 0V-40Q0 -52 16 -40V0Z', PLUM[1])), man(180, 178, 1.9, { skin: '#c79068', c: PLUM, hair: '#8c8b88', beard: '#8c8b88', hat: f('M-7 -53L-8 -61L-3 -57L0 -63L3 -57L8 -61L7 -53Z', '#c9a04a') }), ring(180, 100, 8, '#fff', 20, 0.35)) },
      { half: 1, say: 'Would you believe seventy?', who: 'King Tamas', draw: () => half(hall(h2, 24), face({ ...TAMAS, brow: 'sly' }, 8, 32, 156)) },
      { half: 1, say: 'I\'d believe it if you gave me some supper.', who: 'Bram', draw: () => half(hall(h2, 25), bust(11, 'cool', 8, 30, 156)) }] },
    { id: '17-patience', at: 16600, title: 'Patience', page: [
      { cap: 'There was a cannon on the roof. It was black, and it was as long as a barn, and it had kept the whole of the north polite for twenty years.', draw: () => wide(gorge(W, H, 27), box(0, 160, W, 44, ROCK[1]), box(0, 160, W, 4, ROCK[0]), at(186, 156, 2.3, cannon(1)), man(66, 166, 1.35, { skin: '#c79068', c: PLUM, hair: '#8c8b88', beard: '#8c8b88', arm: [18, -34] })) },
      { half: 1, cap: 'Bram leaned on it. It moved.', draw: () => half(gorge(h2, H, 28), box(0, 166, h2, 40, ROCK[1]), at(104, 160, 1.7, cannon(1)), king(38, 168, 1.7, { arm: [18, -40] })) },
      { half: 1, cap: 'There was a bit where the paint had come off. You could see the knots.', draw: () => half(box(0, 0, h2, H, '#3d4147'), l('M-4 40Q80 24 180 34M-4 160Q90 150 180 166', '#646a70', 5), f('M36 70L72 56L128 66L142 100L120 138L64 142L34 112Z', WOOD[0]) + l('M42 82Q90 72 134 90M38 104Q90 92 138 108M48 124Q90 116 126 126', WOOD[1], 2) + `<ellipse cx="88" cy="99" rx="11" ry="7" fill="${WOOD[1]}"/><ellipse cx="88" cy="99" rx="5" ry="3" fill="#2f211a"/>`, l('M36 70L72 56L128 66L142 100L120 138L64 142L34 112Z', '#25282c', 3)) },
      { half: 1, say: 'She\'s called Patience. I made her myself. She\'s never let me down, because I\'ve never asked.', who: 'King Tamas', draw: () => half(gorge(h2, H, 29), face(TAMAS, 8, 32, 156)) },
      { half: 1, say: 'She\'s lovely.', who: 'Bram', draw: () => half(gorge(h2, H, 30), bust(11, 'idle', 8, 30, 156)) }] },
    { id: '17-quiet', at: 16800, title: 'The quiet part', page: [
      { half: 1, say: 'If I stop, somebody will hear how small it is.', who: 'King Tamas', draw: () => half(bands(h2, H, ['#211f2a', '#38323f', '#5a4a50'], 31), glow(86, 80, 100), face(TAMAS, 8, 32, 156)) },
      { half: 1, say: 'I heard it on Tuesday. I came anyway. I liked the tune.', who: 'Bram', draw: () => half(bands(h2, H, ['#211f2a', '#38323f', '#5a4a50'], 32), glow(86, 80, 100), bust(11, 'idle', 8, 30, 156)) },
      { cap: 'It took him a while. Then he put his hand up, and sixty people stopped at once, for the first time in twenty years. The gorge went on for a bit without them. It got to the end, and it stopped too.', draw: () => wide(bands(W, H, ['#1b1a26', '#2f2c3c', '#4a4050'], 33), cliff(W, H, 1, 35, [ROCK[2], ROCK[3], '#33292a']), cliff(W, H, -1, 36, [ROCK[2], ROCK[3], '#33292a']), scatter(110, 4, 140, 60, 26, 7, () => dot(0, 0, 1.1, '#f3ead6')), man(180, 132, 1.5, { skin: '#c79068', c: PLUM, hair: '#8c8b88', beard: '#8c8b88', arm: [13, -64] }), f('M130 134H230V146H130Z', ROCK[1]), Array.from({ length: 10 }, (_, i) => man(86 + i * 21, 190 + (i % 2) * 5, 0.95, { skin: ['#c79068', '#84543a', '#e6bd9c', '#d9a882'][i % 4], c: PLUM, shut: i % 3 === 0 }) + drum(86 + i * 21, 178 + (i % 2) * 5, 0.6)).join('')) }] },
    { id: '17-back', at: 17000, title: 'What came back', page: [
      { half: 1, cap: 'They all slept until Thursday. No one invaded. One man did come up the gorge, but he only wanted to know if they were all right.', draw: () => half(hall(h2, 41), [[30, 180], [70, 188], [114, 182], [148, 190]].map(([x, y], i) => man(x, y, 1.4, { sit: 1, shut: 1, skin: ['#c79068', '#84543a', '#e6bd9c', '#d9a882'][i], c: PLUM })).join(''), serif('z', 60, 96, 20, '#e0d9c6'), serif('z', 74, 74, 27, '#e0d9c6'), serif('z', 94, 48, 35, '#e0d9c6')) },
      { half: 1, say: 'Listen. My father taught me this. You have to say it, or it doesn\'t come.', who: 'King Tamas', draw: () => half(gorge(h2, H, 42), face({ ...TAMAS, eyes: undefined }, 8, 32, 156)) },
      { cap: 'He leaned out over the drop and he shouted, "And what did you do then?" There was nothing at all, for as long as it takes to butter some bread. It\'s a very old gorge. It\'s got a lot in it.', draw: () => wide(gorge(W, H, 43), f('M-4 126L110 118L96 146L60 204H-4Z', ROCK[1]) + f('M-4 126L110 118L104 130L-4 136Z', ROCK[0]), man(86, 122, 1.5, { skin: '#c79068', c: PLUM, hair: '#8c8b88', beard: '#8c8b88', arm: [12, -44], arm2: [-10, -44] }), king(46, 126, 1.3), ring(120, 74, 9, '#fff', 22, 0.5)) },
      { half: 1, cap: 'And then a voice said something. It wasn\'t his. It was a long way down, and it sounded pleased with itself.', draw: () => half(bands(h2, H, [DEEP[0], DEEP[1], DEEP[2]], 44), f('M50 -4L62 90L40 204H134L112 100L126 -4Z', '#15141b'), ring(86, 170, 8, GLOW, 18, 0.6)) },
      { half: 1, say: 'It says that every time. We used to think it was a sneeze.', who: 'Brij', draw: () => half(gorge(h2, H, 45), face({ ...BRIJ, brow: undefined }, 8, 32, 156)) },
      { move: 1, say: 'He\'s put his king away in the corner, look, behind a wall. I know how he felt. You can have it. And if you\'re ever passing, make a noise.', who: 'King Tamas', draw: () => wide(gorge(W, H, 46), face({ ...TAMAS, eyes: undefined }, 6, 26, 142), sheet(262, 104, 170, 112, [], { r: -3 }), at(262, 104, 1, serif('8... O-O', 0, 10, 38, INK, ' font-weight="700"') + serif('8... O-O', 5, 30, 20, INK, ' opacity=".35"') + serif('8... O-O', 8, 43, 12, INK, ' opacity=".2"'), ' rotate(-3)')) }] },
  ];
};

const WORLDS = lights('gorge', [['#a08a78', '#6f5b50'], ['#2c2833', '#1a1820']], [
  ['noon', false, [200, 58, 13, '#fff7e0'], ['#7f9aa8', '#b3c2c2', '#e4dcc6'], ['#bda893', '#a08a78'], ['#cbb091', '#ab8f75', '#87705d', '#625048']],
  ['hail', false, [96, 84, 15, '#f3f3ec'], ['#5f6b74', '#8b9599', '#c0c3bb'], ['#958a86', '#7c7270'], ['#ab9a89', '#8b7a6d', '#6c5e57', '#4e4442']],
  ['late', false, [312, 122, 20, '#ffd08a'], ['#6f6a80', '#c08c78', '#f0c38c'], ['#a7796a', '#875f58'], ['#d09a72', '#a87558', '#7f5647', '#5a3d38']],
  ['plum', false, [84, 138, 19, '#ffc2a8'], ['#3d3350', '#7d5468', '#d09a88'], ['#74546a', '#584055'], ['#a27c78', '#7e5d60', '#5d444c', '#412f3a']],
  ['deep', true, [290, 60, 14, '#f5ecd6'], ['#14131d', '#27243a', '#4c4258'], ['#332d40', '#262230'], ['#5c5058', '#463c46', '#332c36', '#221e28']],
]);
const stack = `<path d="M-16 0L-13 -18L-15 -22L-8 -42L-10 -46L0 -62L9 -48L7 -42L14 -24L11 -18L17 0Z" fill="#9c8069"/><path d="M0 -62L9 -48L7 -42L14 -24L11 -18L17 0H4L6 -20L1 -40Z" fill="#715a4c"/><path d="M-14 -20L10 -16M-9 -44L7 -40" stroke="#483a35" stroke-width="1.800" fill="none"/>`;
const shelf = `<path d="M-28 0L-24 -14L-4 -20L20 -16L28 0Z" fill="#9c8069"/><path d="M-24 -14L-4 -20L20 -16L4 -11Z" fill="#c4a98c"/><path d="M4 -11L20 -16L28 0H8Z" fill="#715a4c"/>`;
const bigdrum = `<path d="M-13 -26Q-16 -10 -10 0Q0 4 10 0Q16 -10 13 -26Z" fill="#6d4458"/><path d="M4 -24Q6 -10 3 2Q8 1 10 0Q16 -10 13 -26Z" fill="#4a2d3d"/><ellipse cx="0" cy="-26" rx="13" ry="5" fill="#e6d6b4"/><path d="M-13 -20L-7 0L-1 -20L5 0L12 -20" fill="none" stroke="#b9a27a" stroke-width="1.500"/>`;
const thorn = `<path d="M0 0Q-2 -14 -12 -22M0 -6Q3 -18 12 -24M-1 -12Q-1 -24 3 -32" stroke="#5a4a3e" stroke-width="2.400" fill="none" stroke-linecap="round"/><path d="M-12 -22l-5 -2M-12 -22l1 -6M12 -24l5 -2M12 -24l-1 -6M3 -32l-4 -4M3 -32l4 -3" stroke="#8a7a5a" stroke-width="1.800" stroke-linecap="round"/>`;
const horn = `<path d="M-1 0V-26H2V0Z" fill="#533c2b"/><path d="M-12 -24Q-2 -30 6 -36L18 -46L22 -30L8 -26Q-2 -22 -12 -20Z" fill="#a88a4c"/><path d="M6 -28L22 -30L8 -26Q-2 -22 -12 -20V-22Q-2 -24 6 -28Z" fill="#6f5a30"/><ellipse cx="20" cy="-38" rx="3.500" ry="8" fill="#3a2e1c"/>`;
const ear = `<path d="M-14 0V-20Q-16 -40 2 -40Q18 -38 14 -22Q12 -14 6 -10V0Z" fill="#c4a98c"/><path d="M-6 -12Q-10 -32 2 -33Q11 -32 8 -23Q4 -26 0 -22Q4 -16 -2 -11Z" fill="#483a35"/><path d="M6 -39Q18 -36 14 -22Q12 -14 6 -10V0H0V-12Q10 -20 9 -28Q9 -35 6 -39Z" fill="#9c8069"/>`;
const PROPS = [[prop(18, stack), 20, 64, 9], [prop(27, shelf), 30, 22, 9], [prop(13, bigdrum), 15, 32, 4], [prop(10, thorn, 1), 16, 38, 7], [prop(12, horn), 17, 48, 2], [prop(14, ear), 16, 42, 2]];
const HORIZON = 'M-10 230V120L20 112L34 60L58 52L70 96L96 104L108 40L140 28L152 88L176 132L196 176L214 134L238 92L250 34L286 22L298 80L330 88L346 48L376 40L410 96V240H-10Z';
const beyond = (a, b) => `<path d="M176 186V96L188 84L200 98L214 80L226 100V186Z" fill="${b}" opacity=".5"/><path d="M34 60L40 120M108 40L118 110M140 28L138 96M250 34L254 100M286 22L280 90M346 48L350 110" stroke="${a}" stroke-width="3" opacity=".5"/><g fill="none" stroke="#fff" opacity=".16"><circle cx="198" cy="150" r="22" stroke-width="3"/><circle cx="198" cy="150" r="42" stroke-width="2.400"/><circle cx="198" cy="150" r="66" stroke-width="1.800"/></g>`;
const PLACES = places(`
First Hello | It says hello back. It's got better manners than most.
Two Walls | They've been standing there looking at each other for a very long time.
The Cough | That was you. Then it was you again.
Pebble Drop | Count until you hear it. You'll want to sit down.
One Banner | They move it about a lot.
Hail Shelf | It comes in sideways, and it's in a mood.
Brij's Corner | She's never missed a beat. She's missed quite a lot of dinners.
Worn Stick Heap | It makes a good fire. You can dance to it.
Somebody's Secret | He told it to the rocks. Everyone in the valley knows now.
The Long Bend | You'll hear yourself coming the other way.
Goat Ledge | They don't echo. No one's ever found out why.
Ollo's Nap | Mind the drumsticks. He'll have your ear off.
The Lie | It said six thousand. It's very sure.
Supper Bell | It rings once, and you get asked nine times.
A Slammed Door | It was in the spring, and it's still going.
Whisper Turn | Don't. It'll come out in the market.
The Big Stone | That's where he practises looking cross.
Sixty Cups | They've all got names on. One says Six Thousand.
Three-Legged Drum | It limps a bit. You get to like it.
Singing Crack | It's only ever got the one song.
Cannon Road | They carried her up here in a wheelbarrow. No one's to know.
Paint Shed | Black, mostly.
The Big Black Gun | You can lean on her if you're gentle.
The Splinter | That's how you'd have found out as well.
Twenty Years | He's scratched them on the wall. He's done it neatly.
Broken Boast | You can still see where it landed.
Hollow Step | It sounds like there's somebody downstairs. It's you.
The Argument | They've both gone home. It hasn't.
Left Behind Laugh | It's a nice one. It's been here since a wedding.
Soft Mitten Pass | They wear them on Sundays. It's still loud.
Empty Barracks | There's beds for six thousand. He does the pillows himself.
Bootprints | It's the same boots. They go round and round.
Night Drum | You can feel it in your teeth.
Half a Threat | He forgot how it ended.
The Yawn | You've caught it now.
Somebody Counting | It's sheep. He's up to nine hundred.
The Raised Hand | It got quiet here. You can still feel the edge of it.
First Quiet | Birds! There've been birds all along.
Late Breakfast | It's Thursday.
The Kind Stranger | He'd only come to see if they were all right.
Old Voices | You could listen all day. Some of them have.
A Question | Somebody asked it three hundred years ago. It's still waiting.
A Sort of Sneeze | It isn't one.
Deep Down | There's a bit that hasn't come back up yet.
The Corner | It's a good place for a king to hide.
Small Drum | A little girl's learning. Nobody's told her to stop.
Your Own Name | Go on. Nobody's listening. Well, everybody is.
Thank You | Thank you.
The Last Bend | It's telling them you're here.
Answer | It's a castle. It's also what you get.`);

const body17 = f('M-16 -32Q-20 -70 -10 -84H10Q20 -70 16 -32Z', PLUM[0]) + f('M4 -84H10Q20 -70 16 -32H6Q12 -60 4 -84Z', PLUM[1]) + f('M-15 -40H16V-34H-16Z', HIDE[1]) + dot(0, -94, 10, '#c79068') + f('M-12 -94Q-13 -112 0 -112Q13 -112 12 -94L6 -100H-7Z', WOOD[1]) + dot(4, -94, 1.4, '#17191e') + f('M10 -66Q6 -40 14 -30Q28 -24 42 -30Q50 -46 46 -66Z', '#8c5a6d') + f('M32 -64Q36 -44 32 -27Q38 -27 42 -30Q50 -46 46 -66Z', PLUM[1]) + '<ellipse cx="28" cy="-66" rx="18" ry="6.500" fill="#e6d6b4"/>' + l('M12 -58L18 -30L26 -58L33 -28L44 -58', HIDE[1], 1.8) + l('M-8 -72L6 -92L24 -72M8 -70L34 -96L36 -74', WOOD[0], 3) + l('M-10 -74L4 -88M8 -74L30 -90', PLUM[1], 6);
const WAR = {
  army: {
    foot: { gait: 'march', body: body17, legs: [[-6, -34, 34, 8, '#533c2b'], [8, -34, 34, 8, '#3b2a1f']] },
    flag: (s) => l('M0 0V-150', '#533c2b', 3.4) + f(`M0 -150Q24 ${-156 - s * 4} 50 ${-148 + s * 3}V${-110 + s * 3}Q24 ${-118 - s * 3} 0 -112Z`, '#e0d9c6') + f('M9 -122L20 -138L26 -130L32 -136L42 -121Z', '#9c8069') + f('M14 -141Q25 -149 37 -140Q25 -133 14 -141Z', '#6d4458') + l('M16 -141H35', '#2c2730', 1.2), dust: '#c4a98c' },
  stone: ({ pawn, drum, ring, pole, V, M, ball }) => [pawn(), drum(0.2, 0.15, 0.34, M(0.36, 0.52, 0, 0, 0, -0.18), 2), drum(0.195, 0.195, 0.02, M(0.33, 0.7, 0, 0, 0, -0.18), 3), ring(0.2, 0.018, M(0.33, 0.69, 0, Math.PI / 2, 0.18, 0), 1), ring(0.155, 0.016, M(0.39, 0.36, 0, Math.PI / 2, 0.18, 0), 1), pole(V(0.12, 0.98, 0.26), V(0.34, 0.75, 0.08), 0.016), ball(0.035, 0.34, 0.75, 0.08, 1), pole(V(0.08, 1.24, -0.28), V(0.26, 1.0, -0.12), 0.016), ball(0.035, 0.26, 1.0, -0.12, 1), drum(0.03, 0.22, 0.22, M(-0.03, 1.15, 0, 0, 0, 0.12), 1)],
  mat: [[0.05, 0.03, 0.04], [0.17, 0.105, 0.125], [1, 0.72, 0.36], [0.036, 0.031, 0.034], 0.6], best: 'rpk',
  lines: ['We can hear six thousand of them. We can see about eleven.', 'They\'re behind us as well. They\'re doing the same tune.', 'I shouted "charge", and it was still shouting it when we got back.', 'The hail\'s started. It\'s keeping time.', 'Nobody\'s slept. Corporal Venn has started to march in the bath.', 'Their line\'s one man deep. He\'s very wide awake.', 'They\'ve pointed the cannon at us. It\'s huge. It\'s got a bird\'s nest in it.', 'I told the lads to whisper. Now the whole mountain\'s whispering.', 'They\'ve sent a message. It says, go away, away, away.', 'We\'ve got the high ground. It\'s got us.', 'It\'s gone quiet, and I don\'t like it. No, there it goes.', 'Two drummers have swapped sides. They said that ours have biscuits.', 'I asked how many they were, and somebody said "a lot", and somebody else said "shh".', 'You can feel it come up through the ground. My tea\'s got rings in it.', 'They drummed us backwards for half a mile. It was a very good march. We all agreed.', 'The lads have started joining in.', 'That\'s the last of the bends. The drums sound tired. They sound like I feel.', 'The gate\'s open. There\'s a boy asleep on it.', 'There\'s sixty of them, and there\'s a wall behind them, and they\'re playing as if there\'s a sea.', 'He\'s on the roof, with his hand on the cannon. He\'s telling it that it\'s all right.'],
};
const AIR = { n: 34, tones: ['#ffffff', '#e8edf0', '#d8d4c8'], birds: true, born(p, w, h, first, rnd) { p.x = rnd(-0.05, 1.05) * w; p.y = first ? rnd(0, h) : -10; p.v = 0; p.g = rnd(0.78, 0.98) * h; p.hop = 0; }, move(p, dt, wind, u) { const on = Math.sin(p.t * 0.32 + 1.4) > -0.25; p.v += (on ? 340 : 200) * u * dt; p.v = Math.min(p.v, 250 * p.z * u); p.y += p.v * dt; p.x += wind * 26 * u * dt; if (p.y > p.g && p.v > 0 && p.hop < 2) { p.hop++; p.y = p.g; p.v *= -0.36; } else if (p.y > p.g + 6) { p.y = -20 - 300 * Math.random(); p.v = 0; p.hop = 0; } }, draw(g, p, u) { const r = (0.9 + p.z) * u; g.globalAlpha = 0.85; g.beginPath(); g.arc(p.x, p.y, r, 0, 6.3); g.fill(); if (!p.hop) { g.globalAlpha = 0.25; g.fillRect(p.x - r * 0.3, p.y - r * 7, r * 0.6, r * 6); } } }; // hail, and it bounces
const call = (tone, k) => { const hits = k < 0.5 ? [0, 0.34, 0.5, 0.84] : [0, 0.22, 0.44, 0.88]; for (let e = 0; e < 3; e++) for (const d of hits) { tone({ freq: 84 - e * 6, dur: 0.16, type: 'sine', gain: 0.034 / (1 + e * 1.6), delay: d + e * 1.15, slide: 0.55 }); if (!e) tone({ freq: 900, dur: 0.03, noise: true, gain: 0.005, delay: d }); } }; // one drum; and then the gorge, and then the gorge again
const LAND = { name: 'Garrowdeep', queen: 'King Tamas Rill, the Echo', worlds: WORLDS, places: PLACES, seat: answer, seatW: 122, home: 'Answer', kind: 'gorge', props: PROPS, horizon: HORIZON, beyond, war: WAR, air: AIR, call };

return { LAND, STORY: GARROWDEEP };
})();

export const LAND18 = (() => {
// The eighteenth land: Sallowfell, a hospital with battlements. Queen Nerys, who doesn't let anybody die, and one man who'd like a word about that.

const SAGE = ['#a9b59a', '#7f8f75', '#56654f'], LIME = ['#ece7da', '#cfc8b6', '#9f9886'], SLATE = ['#6d7a80', '#465259'], COPPER = ['#c9855a', '#8b5438'], GLASS = '#9fc7bd', SKY = ['#aebcc0', '#cbd4d1', '#e2e4d8'], GRASS = ['#b7b88a', '#93986c', '#6d7554'], WARM = '#ffd89a', INK = '#2f352f';
const NERYS = { skin: 1, hair: 'updo', tint: 'white', specs: 1, thin: 1, chest: ['coat', SAGE, LIME] };
const PELL = { skin: 3, hair: 'bun', tint: 'brown', round: 1, chest: ['apron', LIME, SAGE] };
const HOB = { skin: 0, hair: 'bald', tint: 'white', beard: 'full', old: 1, thin: 1, eyes: 'tired', chest: ['shirt', LIME, SAGE] };

const jar = (x, y, s, c, o = '') => at(x, y, s, f('M-9 0V-20Q-9 -25 -5 -26V-30H5V-26Q9 -25 9 -20V0Z', GLASS, 0.75) + f('M-8 -1V-15H8V-1Z', c) + f('M-6 -34H6V-29H-6Z', COPPER[1]) + f('M-6 -22V-4', GLASS) + l('M-6 -21V-6', '#fff', 1.5, 0.6) + o);
/** Shelves of bottles, as many as you like. */
const shelves = (x, y, w, rows, seed = 3, s = 0.8) => { const R = rng(seed), C = ['#7c9a5a', '#c78a4e', '#8a4a4a', '#5b7f8c', '#c9b45c', '#74608a', '#d8d2b8']; let o = ''; for (let r = 0; r < rows; r++) { const Y = y + r * 34 * s; for (let i = 0; i < w / (22 * s); i++) if (R() > 0.12) o += jar(x + (i + 0.5) * 22 * s, Y, s * (0.75 + R() * 0.3), C[(R() * 7) | 0]); o += box(x - 3, Y, w + 6, 4, '#7a5f45') + box(x - 3, Y + 4, w + 6, 2.5, '#4b392a'); } return o; };
const bed = (x, y, s, { who, c = SAGE, awake } = {}) => at(x, y, s, l('M-40 0V-34M40 0V-24', SLATE[1], 3.4) + f('M-40 -18H40V-9H-40Z', LIME[1]) + f('M-38 -24Q-26 -32 -16 -24V-18H-38Z', '#fff') + (who ? dot(-27, -30, 7, who) + (awake ? dot(-29, -31, 0.9, K) + dot(-24.6, -31, 0.9, K) : l('M-31 -30h3M-26 -30h3', K, 1)) : '') + f(`M-18 -18V${who ? -30 : -22}Q8 ${who ? -38 : -24} 40 -21V-12H-18Z`, c[0]) + f(`M-18 -18V${who ? -30 : -22}L-10 ${who ? -32 : -23}V-12H-18Z`, '#fff') + f('M22 -28Q34 -24 40 -21V-12H20Z', c[1], who ? 1 : 0));
const nurse = (x, y, s, o = {}) => man(x, y, s, { skin: '#d9a882', c: SAGE, hair: null, hat: f('M-8 -46Q-9 -58 0 -58Q9 -58 8 -46L11 -36L5 -42V-49H-5V-42L-11 -36Z', LIME[0]) + f('M3 -57Q9 -56 8 -46L11 -36L5 -42V-49Z', LIME[1]), ...o }) + at(x, y, s, f('M-6 -26H6L8 -7H-8Z', LIME[0]) + f('M-1.4 -21H1.4V-18H4.4V-15.2H1.4V-12H-1.4V-15.2H-4.4V-18H-1.4Z', '#4f7a5c'));
const slope = (w, h, seed = 3, sky = SKY) => bands(w, h, sky, seed) + hill(w, h, h * 0.52, 30, '#aeb7a4', seed) + hill(w, h, h * 0.68, 26, GRASS[0], seed + 3) + hill(w, h, h * 0.84, 18, GRASS[1], seed + 6) + scatter(0, h * 0.72, w, h * 0.24, Math.round(w / 14), seed, () => l('M-3 0L-5 -8M0 0V-11M3 0L6 -8', GRASS[2], 1.2), { turn: 12 });
const ward = (w, h, seed = 7) => bands(w, h, ['#d9d6c6', '#cbc8b4', '#b9b69f'], seed) + f(`M-4 ${h * 0.8}H${w + 4}V${h + 4}H-4Z`, '#8f8a72');
const win = (x, y, s, c = '#dfe7e2') => at(x, y, s, f('M-16 24V-10Q0 -32 16 -10V24Z', LIME[2]) + f('M-13 22V-9Q0 -27 13 -9V22Z', c) + l('M0 -20V22M-13 4H13', LIME[2], 2));
const lamp = (w, h, seed) => bands(w, h, ['#23302f', '#33433d', '#4c5749'], seed);

/** The Stillroom: battlements, and washing. k = 0 (a gate with a lamp) … 1. */
function stillroom(k = 1, lit = false) {
  const g = lit ? WARM : SLATE[1], w = (x, y, s = 1) => f(`M${x - 3 * s} ${y}V${y - 8 * s}Q${x} ${y - 12 * s} ${x + 3 * s} ${y - 8 * s}V${y}Z`, g), cren = (x, y, n, c) => f(Array.from({ length: n }, (_, i) => `M${x + i * 9} ${y}V${y - 6}H${x + i * 9 + 5.4}V${y}Z`).join(''), c);
  let o = '<ellipse cx="0" cy="5" rx="110" ry="7" fill="#56654f" opacity=".35"/>';
  if (k > 0.55) o += f('M-104 2V-46H-62V2Z', LIME[0]) + f('M-72 -46H-62V2H-72Z', LIME[1]) + cren(-104, -46, 5, LIME[0]) + w(-94, -22) + w(-80, -22) + f('M62 2V-54H104V2Z', LIME[1]) + f('M94 -54H104V2H94Z', LIME[2]) + cren(62, -54, 5, LIME[1]) + w(74, -26) + w(88, -26) + f('M66 -60H100L96 -78Q83 -88 70 -78Z', GLASS, 0.75) + l('M66 -60H100L96 -78Q83 -88 70 -78ZM83 -84V-60M74 -80V-60M92 -80V-60', SLATE[1], 1.4);
  if (k > 0.25) o += f('M-64 2V-70H-26V2Z', LIME[0]) + f('M-36 -70H-26V2H-36Z', LIME[1]) + cren(-64, -70, 4, LIME[0]) + w(-54, -24) + w(-42, -24) + w(-54, -46) + w(-42, -46) + f('M26 2V-78H64V2Z', LIME[1]) + f('M54 -78H64V2H54Z', LIME[2]) + cren(26, -78, 4, LIME[1]) + w(36, -28) + w(49, -28) + w(36, -52) + w(49, -52);
  o += f('M-28 2V-62H28V2Z', LIME[0]) + f('M16 -62H28V2H16Z', LIME[1]) + cren(-28, -62, 6, LIME[0]) + f('M-13 2V-22Q0 -40 13 -22V2Z', SLATE[1]) + f('M-10 2V-21Q0 -35 10 -21V2Z', lit ? WARM : '#2d3639') + f('M-2.4 -57H2.4V-52.400H7V-47.600H2.4V-43H-2.4V-47.600H-7V-52.400H-2.4Z', '#4f7a5c');
  if (k > 0.55) o += f('M-15 -62V-112H15V-62Z', LIME[0]) + f('M6 -112H15V-62H6Z', LIME[1]) + w(-6, -76) + w(6, -76) + f('M-19 -112H19L12 -124Q0 -146 -12 -124Z', COPPER[0]) + f('M3 -138Q9 -132 12 -124L19 -112H8Q9 -126 3 -138Z', COPPER[1]) + f('M-2 -139H2V-150H-2Z', COPPER[1]) + f('M0 -156Q8 -162 16 -158T30 -160', 'none');
  if (k > 0.25) o += l('M-62 -80Q-20 -70 24 -88', SLATE[1], 1) + [[-52, -78], [-38, -76], [-24, -75.5]].map(([x, y], i) => f(`M${x} ${y}h9l1 ${13 + i * 2}h-10Z`, i % 2 ? '#fff' : SAGE[0])).join('') + l('M38 -84V-104', COPPER[1], 5) + l('M38 -110Q32 -118 40 -124T38 -140', '#fff', 5, 0.45);
  if (k > 0.8) o += l('M-104 -52L-104 -84', SLATE[1], 1.8) + f('M-104 -84Q-88 -88 -74 -83V-65Q-88 -70 -104 -66Z', SAGE[1]) + at(-90, -72, 0.45, HAND) + scatter(-100, -4, 200, 6, 16, 4, () => l('M0 0V-7', SAGE[2], 1.4) + dot(0, -8, 2.6, '#cfa6c4'), { turn: 16 });
  return at(0, 0, 0.92, o);
}
const HAND = f('M-9 12V-1L-14 -9Q-15 -13 -11 -12L-6 -5V-17Q-4 -20 -2 -17L-1 -7V-20Q1 -23 3 -20L3 -7L5 -18Q8 -21 9 -17L8 -5L10 -11Q13 -13 13 -9L11 6Q9 11 7 12Z', '#fff');

const SALLOWFELL = (panel) => {
  const W = 360, H = 200, h2 = 172, wide = (...p) => panel(W, ...p), half = (...p) => panel(h2, ...p);
  return [
    { id: '18-open', at: 17001, title: 'Sallowfell', opening: true, page: [
      { cap: 'The grass was cold and the cloud came down to about his knees. Somewhere inside it, somebody had put a kettle on.', draw: () => wide(slope(W, H, 3), at(276, 122, 0.52, stillroom(1)), king(96, 172, 1.2), fogBank(W, H, 210, '#e4e8e2', 6), f('M-4 168Q90 154 190 168T364 162V204H-4Z', '#e4e8e2', 0.6)) },
      { half: 1, cap: 'A line of women came out of it. They had shields, and very clean aprons.', draw: () => half(slope(h2, H, 5), [34, 62, 90, 118, 146].map((x, i) => nurse(x, 160 + (i % 2) * 10, 1.35, { skin: ['#d9a882', '#84543a', '#e6bd9c', '#a97350', '#c79068'][i] })).join(''), f('M-4 178Q80 168 176 180V204H-4Z', '#e4e8e2', 0.6)) },
      { half: 1, say: 'Good morning. This is going to hurt, and then it\'ll be soup.', who: 'Sister Pell', draw: () => half(slope(h2, H, 6), face(PELL, 8, 32, 156)) },
      { cap: 'Six of his men got knocked over. Then the same six got picked up, and carried in, and had their arms set, and were asked if they\'d been eating enough greens.', draw: () => wide(ward(W, H, 8), win(60, 54, 1), win(180, 54, 1), win(300, 54, 1), [[62, 130], [180, 130], [298, 130]].map(([x, y], i) => bed(x, y, 0.95, { who: ['#d9a98a', '#84543a', '#e6bd9c'][i], awake: 1, c: ['#a9b59a', '#b9a27a', '#93a7b0'].map((c) => [c, '#6f7a68'])[i] })).join(''), nurse(120, 186, 1.35, { arm: [12, -30] }), nurse(242, 188, 1.35, { skin: '#84543a', arm2: [-12, -30] }), at(140, 150, 0.7, f('M-9 0Q0 8 9 0L8 -5H-8Z', COPPER[0]) + l('M-3 -9q3 -4 0 -8M3 -9q3 -4 0 -8', '#fff', 1.6, 0.8))) }] },
    { id: '18-rule', at: 17200, title: 'The rule', page: [
      { cap: 'She was on a ladder, counting jars. She didn\'t look round.', draw: () => wide(bands(W, H, ['#8d8a74', '#a29d84'], 11), shelves(14, 38, 334, 6, 13), at(214, 194, 1, l('M-18 0L-6 -150M18 0L10 -150M-16 -22H16M-14 -46H15M-12 -70H13M-10 -94H12', '#5d4632', 4)), man(212, 122, 1.6, { skin: '#e6bd9c', c: SAGE, hair: '#e8e6e0', back: 1, arm: [18, -42] }), king(66, 192, 1.5)) },
      { half: 1, say: 'There\'s only one law in Sallowfell. Nobody dies. Wipe your feet.', who: 'Queen Nerys', draw: () => half(ward(h2, H, 14), shelves(0, 46, 172, 2, 15), face(NERYS, 8, 32, 156)) },
      { half: 1, say: 'Nobody?', who: 'Bram', draw: () => half(ward(h2, H, 16), bust(11, 'think', 8, 30, 156)) },
      { half: 1, say: 'Not since I took it over. We\'ve had some near ones. We\'ve had a man who was mostly soup.', who: 'Queen Nerys', draw: () => half(ward(h2, H, 17), shelves(0, 46, 172, 2, 18), face({ ...NERYS, brow: 'sly' }, 8, 32, 156, 1)) },
      { half: 1, cap: 'There was a board on the wall. It\'d been painted once, a long time ago, and nobody had ever had to touch it up.', draw: () => half(ward(h2, H, 19), f('M22 26H150V146H22Z', '#5d4632') + box(28, 32, 116, 108, '#39443d'), serif('LOST', 86, 64, 21, LIME[0], ' letter-spacing="4"'), serif('0', 86, 126, 56, LIME[0], ' font-weight="700"'), at(150, 194, 0.9, jar(0, 0, 1, '#7c9a5a'))) }] },
    { id: '18-hob', at: 17400, title: 'The man at the end', page: [
      { cap: 'In the last bed there was somebody who\'d been in it for forty-one years. His name was Hob Tranter. He\'d had a farm.', draw: () => wide(lamp(W, H, 21), win(284, 62, 1.5, '#5c7480'), glow(118, 110, 90), bed(170, 172, 1.8, { who: '#e6bd9c', awake: 1 }), f('M108 118Q111 142 130 136Q136 122 132 114Q120 124 108 118Z', '#f0efe9'), at(74, 172, 1, box(-16, -40, 32, 40, '#5d4632') ), at(74, 132, 0.8, candle(1))) },
      { half: 1, say: 'Are you the king? Good. Sit down. I want a word about the soup.', who: 'Hob', draw: () => half(lamp(h2, H, 22), glow(86, 90, 90), face(HOB, 8, 32, 156)) },
      { half: 1, say: 'Is it bad?', who: 'Bram', draw: () => half(lamp(h2, H, 23), glow(86, 90, 90), bust(11, 'idle', 8, 30, 156)) },
      { half: 1, say: 'It\'s lovely. I\'ve had fifteen thousand of them. I\'d like to stop now.', who: 'Hob', draw: () => half(lamp(h2, H, 24), glow(86, 90, 90), face({ ...HOB, eyes: undefined }, 8, 32, 156, 1)) },
      { half: 1, cap: 'He wasn\'t sad about it. He said it the way you\'d say that it was getting late, and you\'d a fair way to walk.', draw: () => half(lamp(h2, H, 25), f('M20 30H152V150H20Z', '#2b3533') + bands(0, 0, ['#000'], 1) + f('M26 36H146V144H26Z', '#7e8f94') + f('M26 110Q80 84 146 104V144H26Z', GRASS[2]) + f('M70 144Q84 118 78 104Q76 96 86 93L90 94Q84 100 88 108Q96 124 92 144Z', '#c9bf9a') + dot(118, 62, 11, '#f0e6c4') + l('M86 36V144M26 90H146', '#2b3533', 4)) }] },
    { id: '18-eleven', at: 17600, title: 'Eleven', page: [
      { half: 1, say: 'He asks everyone. It\'s a symptom.', who: 'Queen Nerys', draw: () => half(ward(h2, H, 31), shelves(0, 46, 172, 2, 32), face({ ...NERYS, brow: 'hard' }, 8, 32, 156)) },
      { half: 1, say: 'How old are you, if you don\'t mind?', who: 'Bram', draw: () => half(ward(h2, H, 33), bust(11, 'think', 8, 30, 156)) },
      { cap: 'She did mind. She got a jar down from the top shelf. It had no label. Inside, there was a child\'s mitten, and a tooth.', draw: () => wide(bands(W, H, ['#4a5148', '#5d6454'], 34), shelves(10, 30, 340, 2, 35, 0.7), glow(180, 118, 92), at(180, 190, 3.6, f('M-14 0V-27Q-14 -33 -8 -34V-38H8V-34Q14 -33 14 -27V0Z', GLASS, 0.45) + f('M-9 -44H9V-37H-9Z', COPPER[1]) + f('M-7 -3V-14Q-7 -20 -1 -20Q5 -20 5 -14L9 -13Q10 -8 5 -7V-3Z', '#a8493f') + f('M-8 -5H6V-1H-8Z', '#d9cbb0') + f('M8 -2L8.4 -5Q10.600 -6.400 12 -5L11.800 -2L10.800 -3Z', '#fff') + l('M-11 -26V-8', '#fff', 1.4, 0.7))) },
      { half: 1, say: 'I was eleven. It was only a fever. There wasn\'t anybody who knew what to do, so I got better by being furious. I never really stopped.', who: 'Queen Nerys', draw: () => half(lamp(h2, H, 36), glow(86, 90, 90), face({ ...NERYS, eyes: 'tired' }, 8, 32, 156)) },
      { half: 1, say: 'That was ninety-eight years ago.', who: 'Queen Nerys', draw: () => half(lamp(h2, H, 37), at(86, 188, 1.9, nurse(0, 0, 0.001) + man(0, 0, 1, { skin: '#e6bd9c', c: SAGE, hair: '#e8e6e0' })), f('M86 188', K), l('M14 196H158', SAGE[2], 3), serif('109', 86, 62, 42, LIME[0], ' opacity=".28" font-weight="700"')) }] },
    { id: '18-field', at: 17800, title: 'A fair way to walk', page: [
      { cap: 'It was Pell who found the boots. Hob said that they still fitted. The queen carried his blanket. She said it was only because of the damp.', draw: () => wide(slope(W, H, 41, ['#c9b7a0', '#e0cfae', '#efe3c4']), man(158, 166, 1.55, { skin: '#e6bd9c', c: ['#d9d2bd', '#b0a88f'], hair: null, beard: '#f0efe9', arm: [14, -20] }), l('M181 137V168', '#5d4632', 3), man(118, 170, 1.5, { skin: '#e6bd9c', c: SAGE, hair: '#e8e6e0' }), f('M100 128Q118 138 136 128V142Q118 150 100 142Z', '#a8493f'), nurse(76, 174, 1.4, { skin: '#c79068' }), king(214, 170, 1.4)) },
      { half: 1, say: 'That\'s barley, is that. Somebody\'s kept it going.', who: 'Hob', draw: () => half(slope(h2, H, 42, ['#d9b98c', '#ecd3a0', '#f5e8c4']), face({ ...HOB, eyes: undefined }, 8, 32, 156)) },
      { half: 1, cap: 'He sat down against the wall, in the sun, where he used to have his dinner. They talked about drains. After a bit he shut his eyes, and she took his wrist, and she kept hold of it. She didn\'t do anything else.', draw: () => half(slope(h2, H, 43, ['#d9b98c', '#ecd3a0', '#f5e8c4']), f('M-4 128H176V176H-4Z', LIME[2]) + l('M-4 144H176M-4 160H176M20 128V144M66 128V144M118 128V144M42 144V160M96 144V160M146 144V160', LIME[1], 1.6), man(100, 190, 1.7, { sit: 1, shut: 1, skin: '#e6bd9c', c: ['#d9d2bd', '#b0a88f'], hair: null, beard: '#f0efe9' }), man(58, 190, 1.7, { sit: 1, skin: '#e6bd9c', c: SAGE, hair: '#e8e6e0', arm: [15, -20] }), scatter(0, 172, h2, 30, 14, 5, () => l('M0 0V-14', '#b99a4e', 1.4) + f('M0 -13Q-3 -19 0 -24Q3 -19 0 -13Z', '#d9b45c'), { turn: 14 })) }] },
    { id: '18-one', at: 18000, title: 'One', page: [
      { cap: 'She did the board herself, that evening. She stood in front of it for a long time first. She\'d got very neat handwriting.', draw: () => wide(lamp(W, H, 51), glow(204, 90, 110), f('M130 18H280V158H130Z', '#5d4632') + box(137, 25, 136, 126, '#39443d'), serif('LOST', 205, 60, 22, LIME[0], ' letter-spacing="4"'), serif('1', 205, 122, 50, LIME[0], ' font-weight="700"'), serif('H. Tranter, farmer', 205, 143, 12, LIME[1], ' font-style="italic"'), man(92, 192, 1.9, { skin: '#e6bd9c', c: SAGE, hair: '#e8e6e0', back: 1, arm: [16, -40] })) },
      { half: 1, say: 'I thought I\'d be crosser.', who: 'Queen Nerys', draw: () => half(lamp(h2, H, 52), glow(86, 90, 90), face({ ...NERYS, eyes: undefined, brow: undefined }, 8, 32, 156)) },
      { half: 1, say: 'You could sit down for a minute.', who: 'Bram', draw: () => half(lamp(h2, H, 53), glow(86, 90, 90), bust(11, 'idle', 8, 30, 156)) },
      { half: 1, cap: 'She did. Nobody in the building had ever seen it before. Somebody brought her some soup.', draw: () => half(ward(h2, H, 54), win(40, 50, 1), at(92, 192, 1.6, chair('#5d4632', '#7a5f45')), man(92, 178, 1.7, { sit: 1, skin: '#e6bd9c', c: SAGE, hair: '#e8e6e0', arm: [14, -22] }), at(118, 142, 0.9, f('M-10 0Q0 9 10 0L9 -5H-9Z', COPPER[0]) + l('M-3 -9q3 -4 0 -8M3 -9q3 -4 0 -8', '#fff', 1.8)), nurse(28, 190, 1.4, { skin: '#c79068' })) },
      { half: 1, cap: 'She was a hundred and nine, and she had two bowls.', draw: () => half(bands(h2, H, ['#8d7f63', '#7a6b51'], 55), [[60, 118], [116, 134]].map(([x, y], i) => `<ellipse cx="${x}" cy="${y + 5}" rx="42" ry="21" fill="#2f2a20" opacity=".35"/><ellipse cx="${x}" cy="${y}" rx="40" ry="20" fill="${LIME[0]}"/><ellipse cx="${x}" cy="${y}" rx="31" ry="14" fill="${i ? LIME[1] : LIME[2]}"/>` + (i ? `<ellipse cx="${x - 3}" cy="${y + 3}" rx="13" ry="4" fill="#b9853f"/>` : '')).join('') + l('M20 160L74 150', SLATE[0], 5) + `<ellipse cx="80" cy="149" rx="10" ry="6" fill="${SLATE[0]}"/>`) },
      { move: 1, say: 'This was my grandmother\'s. White goes over to the long side and gets behind the wall. She said that it isn\'t running away, it\'s only knowing when. I never understood what she was on about.', who: 'Queen Nerys', draw: () => wide(ward(W, H, 56), face({ ...NERYS, brow: undefined }, 6, 26, 142), sheet(262, 100, 172, 116, [], { r: 2 }), at(262, 100, 1, serif('9. O-O-O', 0, 6, 34, INK, ' font-weight="700"') + l('M-62 20H62', SAGE[1], 1.4) + at(-44, 40, 0.8, l('M0 6Q0 -6 6 -14M1 -2Q-8 -4 -10 -11M3 -7Q10 -7 13 -12', SAGE[2], 2)) + serif('for the pain, as needed', 14, 40, 12, SAGE[2], ' font-style="italic"'), ' rotate(2)')) }] },
  ];
};

const WORLDS = lights('ward', [['#8e936a', '#5c6448'], ['#2b3530', '#19211e']], [
  ['morning', false, [118, 62, 15, '#fbf6e2'], ['#9fb2b8', '#c4cfcc', '#e6e6d6'], ['#a9b59f', '#8c9a83'], ['#bcbe8e', '#9ca073', '#7c825c', '#5c6348']],
  ['cloud', false, [250, 50, 17, '#ffffff'], ['#b9c3c2', '#d0d6d1', '#e3e4da'], ['#b9c2b4', '#9ca797'], ['#aab194', '#8b947a', '#6c7661', '#505a4a']],
  ['barley', false, [298, 104, 20, '#ffe0a0'], ['#b7a98e', '#dcc79a', '#f3e2b4'], ['#b8ac7c', '#97905f'], ['#d6bd74', '#b39a58', '#8b7846', '#635636']],
  ['rounds', true, [90, 56, 15, '#f3efdc'], ['#16211f', '#2a3a35', '#54645a'], ['#33453d', '#26352f'], ['#53614e', '#40503f', '#2f3c31', '#202a23']],
  ['first', false, [70, 128, 19, '#ffd9b8'], ['#8094a0', '#c4b3a8', '#f0cdaa'], ['#92a08c', '#788670'], ['#a7ab82', '#878d6a', '#687055', '#4c5441']],
]);
const bedprop = `<path d="M-18 0V-18M18 0V-13" stroke="#465259" stroke-width="2"/><path d="M-18 -10H18V-5H-18Z" fill="#cfc8b6"/><path d="M-17 -14Q-12 -18 -7 -14V-10H-17Z" fill="#fff"/><path d="M-8 -10V-15H18V-6H-8Z" fill="#a9b59a"/><path d="M8 -15H18V-6H8Z" fill="#7f8f75"/><path d="M-8 -15H-4V-6H-8Z" fill="#ece7da"/>`;
const linen = `<path d="M-24 0V-34M24 0V-32" stroke="#5d4632" stroke-width="2.600"/><path d="M-24 -33Q0 -28 24 -31" stroke="#465259" stroke-width="1" fill="none"/><path d="M-19 -31.500H-6V-10H-19Z" fill="#fff"/><path d="M-10 -31H-6V-10H-10Z" fill="#cfc8b6"/><path d="M-2 -30H11L12 -14H-3Z" fill="#a9b59a"/><path d="M14 -30.500H21V-19H14Z" fill="#ece7da"/>`;
const comfrey = `<path d="M0 0V-22M0 -6Q-8 -8 -12 -4M0 -10Q8 -13 12 -8" stroke="#56654f" stroke-width="2" fill="none" stroke-linecap="round"/><path d="M-12 -4Q-9 -13 0 -8Q-4 0 -12 -4ZM12 -8Q9 -17 0 -12Q4 -3 12 -8Z" fill="#7f8f75"/><path d="M-5 -22q2 -5 5 0q3 -5 5 0l-2 7h-2l-1 -4l-1 4h-2Z" fill="#b48ab4"/>`;
const still = `<path d="M-14 0V-6H14V0Z" fill="#9f9886"/><path d="M-11 -6Q-17 -26 0 -28Q17 -26 11 -6Z" fill="#c9855a"/><path d="M3 -27Q17 -25 11 -6H5Q11 -20 3 -27Z" fill="#8b5438"/><path d="M-3 -28V-36Q0 -42 8 -40L24 -24V-8" stroke="#c9855a" stroke-width="3.600" fill="none"/><path d="M20 -8H28L30 0H18Z" fill="#9fc7bd"/>`;
const cairn = `<path d="M-14 0Q-16 -8 -6 -9H8Q16 -8 14 0Z" fill="#cfc8b6"/><path d="M4 -9H8Q16 -8 14 0H6Q9 -4 4 -9Z" fill="#9f9886"/><path d="M-9 -9Q-10 -16 -2 -17H6Q12 -15 9 -9Z" fill="#ece7da"/><path d="M-5 -17Q-5 -23 1 -23Q7 -22 6 -17Z" fill="#cfc8b6"/>`;
const wheel = `<path d="M-20 -9H16L20 -18H-22Z" fill="#7a5f45"/><path d="M-20 -18Q-4 -30 18 -18Z" fill="#ece7da"/><path d="M4 -24Q14 -22 18 -18H8Z" fill="#cfc8b6"/><path d="M16 -14L32 -18" stroke="#5d4632" stroke-width="3" stroke-linecap="round"/><circle cx="-8" cy="-6" r="6.500" fill="none" stroke="#5d4632" stroke-width="2.600"/><path d="M12 -9V0" stroke="#5d4632" stroke-width="2.600"/>`;
const PROPS = [[prop(12, comfrey, 1), 13, 28, 12], [prop(14, cairn), 15, 25, 6], [prop(24, linen), 25, 36, 4], [prop(18, bedprop), 19, 20, 3], [prop(17, still), 20, 42, 3], [prop(22, wheel), 24, 30, 3]];
const HORIZON = 'M-10 230V146Q40 100 96 128Q150 154 200 112Q262 66 320 108Q364 134 410 104V240H-10Z';
const beyond = (a, b) => `<path d="M-10 176Q80 140 170 164T410 150V200H-10Z" fill="${b}" opacity=".5"/><path d="M60 140V120H76V130H84V112H94V140Z" fill="${a}" opacity=".6"/><g fill="#fff" opacity=".2"><path d="M-20 158Q60 146 140 156T300 150Q220 170 130 168T-20 158Z"/><path d="M190 132Q270 120 410 130Q330 142 270 140T190 132Z"/></g>`;
const PLACES = places(`
The Kettle | It's always just boiled. You're expected.
Wipe Your Feet | Both of them. She'll know.
Clean Apron | There's a cupboard with four hundred in it.
Greens | Yes, all of it.
Soup One | Barley and leek. You can stand a spoon up in it.
Apology Bench | They knock you down at that end, and they say sorry at this one.
Splint Wood | They grow it straight on purpose.
Damp Socks | It gets into your socks.
Jar Four Hundred | It says "don't". She doesn't say what.
Sister Pell's Post | She's held this wall for nine years. She's knitted most of a tent.
A Good Bandage | It's got a little bow on it.
The Zero | It's been round for so long that they've stopped seeing it.
Once a Minute | It drips once a minute. You can set your heart by it.
Cold Hands | She does warm them up first.
Spare Crutches | They're sorted by height, and then by mood.
The Man Who Was Soup | He's fine now. He's a postman.
Lint Loft | It's like the inside of a sheep.
Six Arms Set | They're all yours, and they'd all like to stay for supper.
Hush | That's you.
Night Round | There's a lamp going past, and then there isn't.
Comfrey Bank | It'll mend a bone. It won't do anything for your handwriting.
Long Ward | You can walk down it for an hour, and get waved at.
Forty-One Years | He's worn a dip in the mattress.
Fifteen Thousand Bowls | He counted. There wasn't a lot else on.
Hob's Window | You can see a path from here, if you know that it's there.
Late, He Said | He'd a fair way to walk.
The Spare Key | It's for the front gate. It's never been asked for.
Symptoms | She's got a list. One of them is "hums".
Top Shelf | You'd need the ladder.
No Label | She knows what's in it.
A Child's Mitten | It's red. There's only one.
Fever Year | There's a tree for it.
Being Furious | It does work. It takes it out of you, though.
Ninety-Eight Winters | She's not got a favourite.
The Loose Tile | She fixed that as well.
Two Spoons | You're not to share them.
Pell Finds the Boots | They were in the shed. Somebody had kept them oiled.
Down the Steps | He said to go slowly. He wanted to look at it.
His Own Gate | It still sticks.
Barley | Somebody's kept it going.
Dinner Wall | It gets the sun until four.
About Drains | He'd got a lot to say. It was good, too.
Her Hand | She didn't do anything else.
Four O'Clock | The sun's gone round.
A Bit of Chalk | It took her three tries to pick it up.
One | It's very neat.
The Chair | It's been there the whole time.
Visiting Hours | It's all of them, now.
Bitter Medicine | It's better with company.
The Stillroom | It's a hospital. It's also a very good castle. Shoes off.`);

const nurse18 = f('M-15 -32L-10 -78Q0 -86 10 -78L16 -32Z', SAGE[0]) + f('M4 -82Q8 -80 10 -78L16 -32H6Z', SAGE[1]) + f('M-10 -70H9L12 -28H-14Z', LIME[0]) + f('M-2 -62H3V-56H9V-51H3V-45H-2V-51H-8V-56H-2Z', '#4f7a5c') + dot(0, -92, 9.5, '#d9a882') + f('M-11 -86Q-14 -108 0 -109Q14 -108 11 -88L14 -76L6 -86V-97H-6L-7 -84L-16 -74Z', LIME[0]) + f('M4 -108Q14 -106 11 -88L14 -76L6 -86V-97Z', LIME[1]) + dot(5, -92, 1.4, K) + `<ellipse cx="20" cy="-54" rx="13" ry="19" fill="${SLATE[1]}"/><ellipse cx="19" cy="-54" rx="10.500" ry="16" fill="${SAGE[1]}"/>` + at(19, -54, 0.62, HAND) + l('M-8 -70L-20 -46', SAGE[1], 6) + l('M-24 -30V-112', '#7a5f45', 3) + f('M-31 -112H-17V-122Q-24 -128 -31 -122Z', COPPER[0]) + f('M-22 -126Q-18 -125 -17 -122V-112H-22Z', COPPER[1]);
const WAR = {
  army: {
    foot: { gait: 'march', body: nurse18, legs: [[-5, -34, 34, 7, '#465259'], [7, -34, 34, 7, '#323c42']] },
    flag: (s) => l('M0 0V-150', '#5d4632', 3.2) + f(`M0 -150Q24 ${-156 - s * 4} 48 ${-148 + s * 3}V${-108 + s * 3}L24 ${-116 - s * 2}L0 -108Z`, SAGE[1]) + at(24, -131 - s, 0.95, HAND), dust: '#d3d6c0' },
  stone: ({ pawn, part, drum, box, ring, M, V, pole, ball }) => [pawn(), part(0.178, M(0, 0.8, -0.03, 0, 0, 0, 1, 1.12, 1), 1, 0, Math.PI * 2, 0, 1.75), drum(0.17, 0.3, 0.26, M(-0.05, 0.62, 0, 0, 0, 0.12), 1), drum(0.2, 0.2, 0.05, M(0.29, 0.46, 0, 0, 0, Math.PI / 2, 1, 1, 1.35), 2, false, 26), ring(0.2, 0.018, M(0.32, 0.46, 0, 0, Math.PI / 2, 0, 1.35), 1), box(0.02, 0.24, 0.07, M(0.335, 0.46, 0), 3), box(0.02, 0.07, 0.24, M(0.335, 0.46, 0), 3), pole(V(0.04, 0, -0.3), V(0.04, 1.16, -0.3), 0.017), part(0.1, M(0.04, 1.16, -0.3, Math.PI), 1, 0, Math.PI * 2, 0, 1.6), ball(0.03, 0.04, 1.2, -0.3, 1)],
  mat: [[0.045, 0.055, 0.045], [0.19, 0.205, 0.165], [1, 0.8, 0.5], [0.05, 0.056, 0.052], 0.74], best: 'bpr',
  lines: ['They\'ve sent out a stretcher. It\'s got my name on it.', 'I got hit with a ladle. Then she looked at my teeth.', 'We can\'t see them for the cloud. We can hear them washing their hands.', 'Two of ours have surrendered. They said that they\'d heard about the beds.', 'I\'ve been stabbed, and stitched, and stabbed. It\'s very tidy.', 'Corporal Venn\'s been told to put a vest on. By the enemy.', 'They\'ve stopped for tea. They say that we ought to as well.', 'They\'re carrying our wounded in faster than we can get wounded.', 'Their left\'s weak. They\'ve told us, so we wouldn\'t strain ourselves.', 'She came up behind me and said, "This might pinch."', 'I asked her how bad it was. She said, "Compared to what?"', 'We\'ve got a hundred men left. They\'ve got the rest, and they\'re giving them pudding.', 'The lads are fitter than when we started.', 'They won\'t fight on an empty stomach. Ours, I mean.', 'We tried it at night. They\'d left a lamp on for us.', 'I\'ve had my shoulder put back in. It was the other side who took it out, but still.', 'They\'ve taken our swords away. They said we\'d get them back when we\'d slept.', 'The gate\'s open. It\'s always been open. There\'s a mat.', 'They\'re on the battlements with hot water. It\'s for our feet.', 'She\'s standing in the door on her own. I don\'t think anybody\'s ever got past her.'],
};
const AIR = { n: 16, tones: ['#ffffff', '#f3f5ee', '#e6eae2'], birds: true, born(p, w, h, first, rnd) { p.x = first ? rnd(-0.2, 1) * w : -0.3 * w; p.y = rnd(0.3, 0.98) * h; p.r = rnd(0.1, 0.24); p.life = 40; p.v = rnd(5, 12); p.w = w; }, move(p, dt, wind, u) { p.x += (p.v + wind * 14) * u * dt; p.y += Math.sin(p.t * 0.3 + p.r * 40) * 2 * u * dt; }, draw(g, p) { const r = p.r * p.w; g.globalAlpha = 0.05; for (let i = 0; i < 3; i++) { g.beginPath(); g.ellipse(p.x + i * r * 0.35, p.y - i * 2, r * (1 - i * 0.22), r * 0.13 * (1 - i * 0.15), 0, 0, 6.3); g.fill(); } } }; // thin rags of low cloud, over the grass; you can always see through
const call = (tone, k) => { const n = k < 0.5 ? [1760, 2093, 1568] : [2093, 1760, 2349, 1568]; n.forEach((q, i) => { tone({ freq: q, dur: 0.5, type: 'sine', gain: 0.012, delay: i * 0.21 + (i % 2) * 0.05 }); tone({ freq: q * 2.76, dur: 0.14, type: 'sine', gain: 0.006, delay: i * 0.21 + (i % 2) * 0.05 }); }); tone({ freq: 2600, dur: 1.1, noise: true, gain: 0.006, delay: 1.1, slide: 1.5 }); }; // glass stoppers going back in; a kettle, not quite singing
const LAND = { name: 'Sallowfell', queen: 'Queen Nerys Coil, the Herbalist', worlds: WORLDS, places: PLACES, seat: stillroom, seatW: 118, home: 'the Stillroom', kind: 'ward', props: PROPS, horizon: HORIZON, beyond, war: WAR, air: AIR, call };

return { LAND, STORY: SALLOWFELL };
})();

export const LAND19 = (() => {
// The nineteenth land: Hallan's Reach, where there's a castle inside a castle, nine times, and where the ninth Hallan has never once had a lie-in.

const IRON = ['#a7adb0', '#747c82', '#474e55', '#2a2f35'], CLAY = ['#c9a27a', '#a57c57', '#78573e', '#503a2c'], OCHRE = ['#d6a24a', '#99702f'], WINE = ['#7c3a37', '#552626'], SKY = ['#767a8c', '#a59a98', '#d3bb9a'], GRASS = ['#b79e6c', '#93794e', '#6c5839'], LINEN = ['#efe6d2', '#c9bc9f'], GLOW = '#ffc56b', INK = '#33281f';
const HALLAN = { skin: 1, hair: 'short', tint: 'brown', beard: 'full', eyes: 'tired', round: 1, chest: ['robe', WINE, OCHRE] };
const MUNCE = { skin: 5, hair: 'none', beard: 'goatee', tint: 'white', old: 1, specs: 1, chest: ['coat', IRON.slice(1), OCHRE] };
const NINE = ['First', 'Second', 'Third', 'Fourth', 'Fifth', 'Sixth', 'Seventh', 'Eighth', 'Ninth'];

const rings = (x, y, s, c, n = 9) => at(x, y, s, Array.from({ length: n }, (_, i) => `<circle cx="0" cy="0" r="${3 + i * 3.4}" fill="none" stroke="${c}" stroke-width="1.5"/>`).join(''));
/** An archway inside an archway inside an archway. */
const nest = (x, y, w, h, n, c0 = [201, 162, 122], c1 = [70, 50, 40], end = GLOW) => { let o = ''; for (let i = 0; i < n; i++) { const k = 1 - i / (n + 0.6), a = w * k, b = h * k, q = i / (n - 1), c = `#${c0.map((v, j) => Math.round(v + (c1[j] - v) * q).toString(16).padStart(2, '0')).join('')}`; o += f(`M${x - a / 2} ${y}V${y - b * 0.62}Q${x - a / 2} ${y - b} ${x} ${y - b}Q${x + a / 2} ${y - b} ${x + a / 2} ${y - b * 0.62}V${y}Z`, c) + l(`M${x - a / 2} ${y}V${y - b * 0.62}Q${x - a / 2} ${y - b} ${x} ${y - b}Q${x + a / 2} ${y - b} ${x + a / 2} ${y - b * 0.62}V${y}`, '#2a2019', 1.4, 0.5); } const e = 1 / (n + 0.6); return o + f(`M${x - w * e * 0.4} ${y}V${y - h * e * 0.6}Q${x} ${y - h * e} ${x + w * e * 0.4} ${y - h * e * 0.6}V${y}Z`, end); };
/** A suit of armour with nobody in it. i = whose it was: every Hallan had his own idea of a hat. */
const suit = (x, y, s, i = 0, { tilt = 0, flag, hang } = {}) => at(x, y, s, (hang ? '' : l('M-4 0V-16M4 0V-16', IRON[2], 6) + l('M-7 0H-1M1 0H8', IRON[3], 3)) + f('M-11 -13L-9 -36Q0 -42 9 -36L11 -13Q0 -8 -11 -13Z', IRON[0]) + f('M3 -40Q7 -39 9 -36L11 -13Q8 -11 4 -10Z', IRON[1]) + l('M-10 -20Q0 -16 10 -20M-10 -26Q0 -23 10 -26', IRON[2], 1.1) + dot(-10, -35, 4.6, IRON[1]) + dot(10, -35, 4.6, IRON[2]) + l('M-10 -33L-13 -20M10 -33L14 -20', IRON[1], 4) + at(0, -40, 1, f('M-7 1V-8Q-7 -15 0 -15Q7 -15 7 -8V1Q0 4 -7 1Z', IRON[0]) + f('M2 -15Q7 -14 7 -8V1L3 2.4Z', IRON[1]) + f('M-6 -8H6V-5H-6Z', '#0d0f12') + [f('M-1 -15V-24H1V-15Z', OCHRE[0]), l('M-6 -11Q-14 -14 -12 -22M6 -11Q14 -14 12 -22', LINEN[0], 2.6), f('M0 -15Q-2 -30 -12 -28Q-6 -22 -4 -14Z', WINE[0]), f('M-7 -12H7L5 -20L2 -15L0 -22L-2 -15L-5 -20Z', OCHRE[0]), f('M-8 -11Q0 -30 8 -11Z', IRON[1]) + dot(0, -22, 2.4, OCHRE[0]), f('M-10 -11H10V-14H-10Z', IRON[2]), l('M0 -15Q6 -26 14 -20', WINE[0], 3), f('M-3 -14L0 -27L3 -14Z', IRON[2]) + l('M-7 -14Q0 -18 7 -14', OCHRE[0], 1.6)][i % 8], ` rotate(${tilt})`) + (flag ? l('M14 -20V-70', CLAY[3], 2) : ''));
const steppe = (w, h, seed = 3, sky = SKY) => bands(w, h, sky, seed) + hill(w, h, h * 0.6, 12, GRASS[0], seed) + hill(w, h, h * 0.74, 9, GRASS[1], seed + 4) + scatter(0, h * 0.64, w, h * 0.34, Math.round(w / 9), seed, () => l('M-4 0Q-4 -6 -8 -9M0 0Q0 -8 -3 -13M3 0Q4 -6 1 -10', GRASS[2], 1.1), { turn: 10 });
const bolt = (x, y, s, c = '#fff3d0') => at(x, y, s, l('M0 0L-7 22L3 26L-9 54L0 58L-12 92M-9 54L-22 68M3 26L15 40', c, 2.4) + l('M0 0L-7 22L3 26L-9 54L0 58L-12 92', c, 7, 0.22));
const room = (w, h, seed = 5) => bands(w, h, ['#5a4032', '#7b5a43', '#96704f'], seed) + scatter(6, 12, w - 12, h - 30, Math.round(w / 15), seed, () => l('M-9 0H9M-9 0V5M9 0V5', CLAY[3], 1.1, 0.5), { turn: 0 });
const dark = (w, h, seed = 5) => bands(w, h, ['#231c1c', '#362a27', '#4d3a30'], seed);

/** Ninefold: a castle inside a castle inside a castle. k = 0 (the smallest one) … 1 (all nine). */
function ninefold(k = 1, lit = false) {
  const n = k > 0.8 ? 9 : k > 0.55 ? 7 : k > 0.25 ? 4 : 1; let o = '<ellipse cx="0" cy="6" rx="110" ry="7" fill="#33281f" opacity=".35"/>'; const C = [['#8f6b4d', '#6b4e39'], ['#a57c57', '#7f5e42'], ['#b98e66', '#93704f']];
  for (let i = n; i >= 1; i--) { const w = 12 + i * 10.2, t = 34 + (9 - i) * 12.6 - (9 - n) * 6, y = 3 - (n - i) * 0.6, c = C[i % 3], g = lit && i % 2 ? GLOW : '#3a2a20', cr = []; for (let x = -w; x < w - 3; x += 9) cr.push(`M${x.toFixed(1)} ${-t}V${-t - 5}H${(x + 5).toFixed(1)}V${-t}Z`); o = o + ''; o += `<!--${i}-->` + f(`M${-w} ${y}V${-t}H${w}V${y}Z`, c[0]) + f(`M${w * 0.55} ${y}V${-t}H${w}V${y}Z`, c[1]) + f(cr.join(''), c[0]) + f(`M${-w - 3} ${y}V${-t - 8}H${-w + 7}V${y}ZM${w - 7} ${y}V${-t - 8}H${w + 3}V${y}Z`, c[1]) + f(`M${-w - 4} ${-t - 8}H${-w + 8}L${-w + 2} ${-t - 19}ZM${w - 8} ${-t - 8}H${w + 4}L${w - 2} ${-t - 19}Z`, i % 2 ? WINE[0] : OCHRE[1]) + f(`M${-w * 0.7} ${-t + 14}v-7h3v7ZM${w * 0.7} ${-t + 14}v-7h-3v7Z`, g); }
  // the outer ones stand in front, so they are drawn again as low walls with a gate cut in each
  if (n > 1) for (const i of [Math.ceil(n * 0.55), n]) { const w = 12 + i * 10.2, t = i === n ? 22 : 34, y = i === n ? 6 : 4, c = C[i % 3], cr = []; for (let x = -w; x < w - 3; x += 10) cr.push(`M${x.toFixed(1)} ${-t}V${-t - 5}H${(x + 6).toFixed(1)}V${-t}Z`); o += f(`M${-w} ${y}V${-t}H${w}V${y}Z`, c[0]) + f(`M${w * 0.5} ${y}V${-t}H${w}V${y}Z`, c[1]) + f(cr.join(''), c[0]) + l(`M${-w} ${-t + 8}H${w}M${-w} ${-t + 16}H${w}`, '#503a2c', 0.9, 0.5); }
  o += at(0, n > 1 ? 6 : 4, n > 1 ? 1 : 0.8, nest(0, 0, 24, 30, 4, [214, 176, 134], [70, 50, 40], lit ? GLOW : '#1d1512'));
  if (k > 0.25) o += l(`M0 ${-34 - 8 * 12.6 + (9 - n) * 6 - 4}v-24`, CLAY[3], 2) + at(0, -34 - 8 * 12.6 + (9 - n) * 6 - 28, 1, f('M0 0Q12 -4 25 0V15Q12 11 0 15Z', LINEN[0]) + rings(12.5, 7, 0.19, WINE[0]));
  return at(0, 0, 0.88, o);
}

const REACH = (panel) => {
  const W = 360, H = 200, h2 = 172, wide = (...p) => panel(W, ...p), half = (...p) => panel(h2, ...p);
  const bedroom = (w, seed, late) => bands(w, H, late ? ['#8c6a4c', '#b58c60', '#d7ae78'] : ['#4a3630', '#614639', '#7a5a45'], seed);
  return [
    { id: '19-open', at: 18001, title: 'Hallan\'s Reach', opening: true, page: [
      { cap: 'There was thunder, but it had forgotten to bring the rain. Under it was a castle, and Bram knocked, and somebody let him in, and there was a castle.', draw: () => wide(steppe(W, H, 3), bolt(66, -4, 0.9), at(224, 144, 0.92, ninefold(1)), king(74, 176, 1.15)) },
      { half: 1, cap: 'He went through that one too.', draw: () => half(room(h2, H, 4), nest(86, 204, 168, 196, 9, [201, 162, 122], [70, 50, 40], '#1d1512'), king(86, 196, 0.8)) },
      { half: 1, cap: 'By the sixth he\'d taken his coat off.', draw: () => half(room(h2, H, 5), nest(86, 204, 210, 236, 5, [165, 124, 87], [60, 44, 36], '#1d1512'), king(86, 192, 1.8), l('M112 128Q124 134 128 124', '#4a5f7a', 9)) },
      { half: 1, say: 'His Majesty will see you at eleven minutes past. He always has.', who: 'Munce, the steward', draw: () => half(room(h2, H, 6), face(MUNCE, 8, 32, 156)) },
      { half: 1, cap: 'It was seven minutes past. They stood and looked at the clock together.', draw: () => half(room(h2, H, 7), box(56, 34, 60, 166, CLAY[3]) + box(62, 40, 48, 154, CLAY[2]) + dot(86, 68, 21, LINEN[0]) + l('M86 68V54M86 68L97 60', K, 2.6) + Array.from({ length: 12 }, (_, i) => dot(86 + Math.cos(i * 0.5236) * 17, 68 + Math.sin(i * 0.5236) * 17, 1.2, K)).join('') + box(72, 100, 28, 82, '#33281f') + l('M86 102L80 158', OCHRE[0], 2) + dot(80, 162, 8, OCHRE[0]), king(28, 192, 1.5), man(146, 192, 1.6, { skin: '#6b4430', c: IRON.slice(1), hair: null, beard: '#e8e6e0' })) }] },
    { id: '19-day', at: 18200, title: 'The same day', page: [
      { half: 1, say: 'Up at six. Walk the walls. Porridge at ten past seven. I shout about a goat at eight.', who: 'King Hallan', draw: () => half(room(h2, H, 11), face(HALLAN, 8, 32, 156)) },
      { half: 1, say: 'What did the goat do?', who: 'Bram', draw: () => half(room(h2, H, 12), bust(11, 'think', 8, 30, 156)) },
      { half: 1, say: 'It ate a hat. It was two hundred and sixty years ago.', who: 'King Hallan', draw: () => half(room(h2, H, 13), face({ ...HALLAN, brow: 'sly' }, 8, 32, 156, 1)) },
      { cap: 'The first Hallan had written nothing down. So his son had copied him, to be on the safe side. And his son had copied that. By now it included the sneeze.', draw: () => wide(room(W, H, 14), box(0, 172, W, 32, CLAY[3]), NINE.map((_, i) => at(26 + i * 38.5, 184, 1, box(-16, -112, 32, 54, OCHRE[1]) + box(-13, -109, 26, 48, ['#5b4a44', '#4b5049', '#54494f'][i % 3]) + `<svg x="-13" y="-109" width="26" height="48" viewBox="-13 -60 26 30" preserveAspectRatio="xMidYMid slice">${man(0, 0, 1, { skin: ['#e6bd9c', '#d9a882'][i % 2], c: i === 8 ? WINE : [IRON[1], IRON[2]], hair: '#4a3528', beard: '#4a3528', hat: f('M-7 -52L-8 -59L-3 -55L0 -61L3 -55L8 -59L7 -52Z', OCHRE[0]) })}</svg>` + serif(String(i + 1), 0, -46, 10, LINEN[0]))).join(''), l('M20 160Q180 152 340 160', LINEN[1], 1, 0.4)) },
      { half: 1, cap: 'He did it at four o\'clock exactly. Munce had the handkerchief ready.', draw: () => half(room(h2, H, 15), man(98, 190, 2, { skin: '#e6bd9c', c: WINE, hair: '#4a3528', beard: '#4a3528', shut: 1, hat: f('M-7 -52L-8 -59L-3 -55L0 -61L3 -55L8 -59L7 -52Z', OCHRE[0]) }), scatter(56, 90, 26, 20, 12, 4, () => l('M0 0h-6', '#fff', 1.6)), man(38, 192, 1.7, { skin: '#6b4430', c: IRON.slice(1), hair: null, beard: '#e8e6e0', arm: [16, -38] }), f('M58 116l16 -5l3 18l-15 5Z', '#fff')) }] },
    { id: '19-eight', at: 18400, title: 'The Eight', page: [
      { cap: 'His army was eight suits of armour, on poles. Each one had belonged to a Hallan. There wasn\'t anybody in them, and people had been running away from them for two hundred years.', draw: () => wide(steppe(W, H, 21, ['#4f4d5e', '#7a6c70', '#ab8f78']), bolt(316, -8, 0.8), Array.from({ length: 8 }, (_, i) => l(`M${34 + i * 41.5} ${168 + (i % 2) * 8}V${60 + (i % 2) * 8}`, CLAY[3], 3) + suit(34 + i * 41.5, 172 + (i % 2) * 8, 1.75, i, { tilt: [0, -6, 4, 0, 8, -4, 0, 6][i] })).join('')) },
      { half: 1, say: 'They\'re very light, once you get used to it. That\'s my great-grandfather\'s left leg. Mind your head on my uncle.', who: 'King Hallan', draw: () => half(steppe(h2, H, 22), suit(142, 190, 2.4, 2, { tilt: 10 }), face(HALLAN, -8, 40, 148)) },
      { half: 1, cap: 'There was a ninth pole. It was oiled, and it had his name on it.', draw: () => half(dark(h2, H, 23), glow(86, 90, 80), l('M86 192V46M58 66H114', CLAY[1], 6), l('M86 192V46', CLAY[0], 2), f('M58 160H114V180H58Z', OCHRE[1]), serif('HALLAN IX', 86, 174, 11, LINEN[0])) },
      { cap: 'The wind blew through them at night. It knocked their elbows together. He\'d listened to that since he was four, and he\'d always thought that it was them, tutting.', draw: () => wide(dark(W, H, 24), f('M218 30H330V130H218Z', '#1a1a24') + dot(300, 52, 9, '#e6dcc0') + [0, 1, 2].map((i) => suit(240 + i * 32, 130, 1.3, i + 3, { tilt: i * 6 - 6, hang: 1 })).join('') + l('M218 30H330V130H218ZM274 30V130', CLAY[3], 5), at(100, 176, 2.3, f('M-40 0V-30H-36V-14H36V-24H40V0H36V-6H-36V0Z', CLAY[3]) + f('M-36 -20Q-26 -26 -16 -20V-14H-36Z', LINEN[0]) + dot(-25, -26, 6.5, '#e6bd9c') + f('M-31 -26Q-31 -34 -25 -34Q-18 -33 -19 -27Q-24 -31 -31 -26Z', '#4a3528') + dot(-27, -26, 0.9, K) + dot(-22.500, -26, 0.9, K) + f('M-19 -14V-24Q10 -30 36 -18V-10H-19Z', WINE[0]))) }] },
    { id: '19-chest', at: 18600, title: 'What the first one wrote', page: [
      { half: 1, say: 'I\'ve got every one of his things. I dust them on Fridays. I\'ve never opened that. He never did either.', who: 'King Hallan', draw: () => half(dark(h2, H, 31), glow(86, 90, 90), face(HALLAN, 8, 32, 156)) },
      { half: 1, cap: 'It was a box, about so big. The key was in it. It had been in it for three hundred years.', draw: () => half(dark(h2, H, 32), glow(86, 116, 80), f('M30 100Q30 74 86 74Q142 74 142 100V112H30Z', CLAY[1]) + f('M30 112H142V164H30Z', CLAY[2]) + f('M112 112H142V164H112Z', CLAY[3]) + l('M30 112H142M52 77V164M120 77V164', IRON[1], 5) + f('M76 104H96V128H76Z', OCHRE[0]) + dot(86, 113, 3.4, K) + l('M86 113L92 138', IRON[0], 3) + `<circle cx="94" cy="144" r="6.500" fill="none" stroke="${IRON[0]}" stroke-width="3"/>`) },
      { half: 1, say: 'You could just turn it.', who: 'Bram', draw: () => half(dark(h2, H, 33), glow(86, 90, 90), bust(11, 'idle', 8, 30, 156)) },
      { half: 1, say: 'On a Tuesday?', who: 'King Hallan', draw: () => half(dark(h2, H, 34), glow(86, 90, 90), face({ ...HALLAN, eyes: 'wide' }, 8, 32, 156, 1)) },
      { cap: 'It was a diary. It had one page with writing on it, and after that somebody had got bored.', draw: () => wide(dark(W, H, 35), glow(180, 100, 130), at(180, 104, 1, f('M-126 -66Q-62 -78 0 -64Q62 -78 126 -66V70Q62 58 0 72Q-62 58 -126 70Z', CLAY[3]) + f('M-120 -68Q-60 -80 0 -66V66Q-60 52 -120 64Z', LINEN[0]) + f('M120 -68Q60 -80 0 -66V66Q60 52 120 64Z', '#f7f0de') + f('M0 -66Q14 -70 24 -72V58Q12 60 0 66Z', LINEN[1], 0.7) + ['For whoever is next.', 'I have no idea what', 'I\'m doing. I shouted', 'at a goat today.', 'Do as you like,', 'my boy.'].map((t, i) => serif(t, -60, -42 + i * 18, 13, INK, ' font-style="italic"')).join('') + at(74, 10, 1, l('M-14 10Q-16 -6 0 -6H14Q22 -6 24 4V22M-12 10V22M-4 4V22M16 6V22M-14 -2Q-24 -4 -26 6L-18 10M-22 -4Q-28 -14 -20 -16', INK, 1.6)))) }] },
    { id: '19-morning', at: 18800, title: 'Six o\'clock', page: [
      { half: 1, cap: 'At six the next day the bell went. Munce opened the door with the boots in his hand, the way he had every morning for thirty years.', draw: () => half(bedroom(h2, 41), f('M50 30H124V204H50Z', '#d9b780') + man(87, 192, 2.2, { skin: '#6b4430', c: IRON.slice(1), hair: null, beard: '#e8e6e0', arm: [16, -26] }) + f('M116 132h7v16h10v6h-17Z', INK) + l('M50 30H124V204', CLAY[3], 5)) },
      { half: 1, cap: 'There was a hill in the bed. It was breathing. It had one foot out.', draw: () => half(bedroom(h2, 42), f('M-4 116Q40 60 96 82Q150 72 176 120V204H-4Z', WINE[0]) + f('M96 82Q150 72 176 120V204H120Q140 130 96 82Z', WINE[1]) + f('M-4 150Q80 130 176 152V168Q80 146 -4 166Z', LINEN[0]) + f('M112 168Q110 150 122 150L142 156Q150 160 146 168Q130 176 112 168Z', '#e6bd9c') + [0, 1, 2, 3].map((i) => dot(145 - i * 1.5, 158 + i * 3.6, 2.6, '#e6bd9c')).join('')) },
      { cap: 'Munce stood there for a while. Then he put the boots down very quietly, and he went out, and he stopped the clock.', draw: () => wide(room(W, H, 43), glow(214, 78, 70), box(178, 20, 72, 184, CLAY[3]) + box(185, 27, 58, 170, CLAY[2]) + dot(214, 62, 25, LINEN[0]) + l('M214 62V82M214 62V46', K, 3) + box(198, 100, 32, 88, '#33281f') + l('M214 102V160', OCHRE[0], 2.4) + dot(214, 166, 9.5, OCHRE[0]), man(146, 194, 2.1, { skin: '#6b4430', c: IRON.slice(1), hair: null, beard: '#e8e6e0', arm: [30, -30] })) }] },
    { id: '19-noon', at: 19000, title: 'Half past twelve', page: [
      { cap: 'He came down at half past twelve, in his socks. Nobody knew what to do. There wasn\'t anything written down for it. The cook cried, and then she made pancakes.', draw: () => wide(bedroom(W, 51, 1), box(0, 170, W, 34, CLAY[2]), man(176, 178, 1.9, { skin: '#e6bd9c', c: [LINEN[0], LINEN[1]], hair: '#4a3528', beard: '#4a3528', legs: '#d9c9a0', arm: [15, -44] }), man(262, 184, 1.7, { skin: '#c79068', c: OCHRE, dress: 1, hair: '#2f2620', arm2: [-15, -32] }), at(236, 130, 1, `<ellipse cx="0" cy="0" rx="15" ry="4.500" fill="${LINEN[1]}"/>` + [0, 1, 2, 3].map((i) => `<ellipse cx="0" cy="${-3 - i * 4}" rx="11" ry="3.600" fill="${i % 2 ? '#d49a50' : '#b97a38'}"/>`).join('')), man(92, 184, 1.7, { skin: '#6b4430', c: IRON.slice(1), hair: null, beard: '#e8e6e0' }), king(44, 184, 1.5)) },
      { half: 1, say: 'Is it always this light?', who: 'King Hallan', draw: () => half(bedroom(h2, 52, 1), face({ ...HALLAN, eyes: undefined, hair: 'wild' }, 8, 32, 156)) },
      { half: 1, say: 'You\'ve missed the goat.', who: 'Bram', draw: () => half(bedroom(h2, 53, 1), bust(11, 'cool', 8, 30, 156)) },
      { half: 1, say: 'I went and found the goat\'s great-great-something-granddaughter. I said sorry. She ate my other sock.', who: 'King Hallan', draw: () => half(steppe(h2, H, 54, ['#a9b5b6', '#d0cdb8', '#ead9b0']), at(66, 176, 2.1, f('M-22 -8Q-24 -26 -8 -26H12Q20 -26 22 -32L20 -40Q26 -48 34 -42L40 -34L34 -30L28 -30Q26 -14 20 -8V6H15V-6H-12V6H-17V-6Z', LINEN[0]) + f('M12 -26Q20 -26 22 -32L24 -36Q28 -24 20 -8V6H15V-6Q18 -18 12 -26Z', LINEN[1]) + l('M24 -44Q18 -54 10 -52M28 -45Q26 -54 19 -56', CLAY[1], 2.6) + dot(30, -39, 1.2, K) + f('M36 -31l3 10l-7 3l-2 -5l3 -1l-1 -6Z', WINE[0]) + l('M33 -30v5', LINEN[1], 2))) },
      { half: 1, cap: 'In the hall there was still an empty pole. He\'d hung his dressing gown on it.', draw: () => half(room(h2, H, 55), l('M86 192V46M58 66H114', CLAY[1], 6), f('M56 62Q86 54 116 62L126 130L112 132L118 178H54L60 132L46 130Z', WINE[0]) + f('M92 58Q106 58 116 62L126 130L112 132L118 178H96Z', WINE[1]) + l('M86 60V178M62 122H110', OCHRE[0], 3) + l('M96 122Q104 140 98 150', OCHRE[0], 3), f('M58 180H114V196H58Z', OCHRE[1])) },
      { move: 1, say: 'It was sewn in the back of the diary. The horse comes round to the outside. It isn\'t in any of the books, that. I think somebody just felt like it.', who: 'King Hallan', draw: () => wide(bedroom(W, 56, 1), face({ ...HALLAN, eyes: undefined, brow: 'sly' }, 6, 26, 142), sheet(262, 102, 168, 112, [], { r: -2, c: LINEN }), at(262, 102, 1, rings(0, 0, 1.5, OCHRE[1], 9).replace(/<g /, '<g opacity=".22" ') + serif('9... Nf5', 0, 12, 38, INK, ' font-weight="700"'), ' rotate(-2)')) }] },
  ];
};

const WORLDS = lights('ninefold', [['#957a4d', '#5f4c30'], ['#2e2624', '#1b1716']], [
  ['six', false, [84, 142, 18, '#ffd9a0'], ['#6f7288', '#b59a90', '#ecc793'], ['#a8875f', '#876849'], ['#c3a267', '#9e7f4e', '#75593a', '#523d29']],
  ['thunder', false, [250, 70, 13, '#f7e7bd'], ['#4c4c5e', '#756b72', '#b0957b'], ['#8d7256', '#705944'], ['#a68c5c', '#836b45', '#614d33', '#433424']],
  ['goat', false, [150, 50, 14, '#fff4d2'], ['#8396a0', '#b8bfb4', '#e8d9ae'], ['#bfa478', '#9d835b'], ['#cfb476', '#ab8f58', '#806941', '#5a482e']],
  ['ember', false, [322, 128, 22, '#ffb26b'], ['#573f4e', '#a5614c', '#e6a05e'], ['#8f5c42', '#704433'], ['#b57f4c', '#8f5f3a', '#68432b', '#472e1f']],
  ['tutting', true, [92, 58, 15, '#efe2c4'], ['#15131b', '#2c2630', '#574540'], ['#3a2e2c', '#2a2120'], ['#5a4733', '#443526', '#30251c', '#201813']],
]);
const pole = (hat, c) => `<path d="M0 0V-34M-9 -28H9" stroke="#503a2c" stroke-width="2.600"/><path d="M-9 -12L-8 -28Q0 -32 8 -28L9 -12Q0 -8 -9 -12Z" fill="#a7adb0"/><path d="M3 -30L8 -28L9 -12L4 -10Z" fill="#747c82"/><path d="M-8 -18Q0 -15 8 -18" stroke="#474e55" fill="none"/><path d="M-6 -31V-38Q-6 -44 0 -44Q6 -44 6 -38V-31Q0 -29 -6 -31Z" fill="#a7adb0"/><path d="M2 -44Q6 -43 6 -38V-31L3 -30Z" fill="#747c82"/><path d="M-5 -38H5V-35.500H-5Z" fill="#0d0f12"/><path d="${hat}" fill="${c}"/>`;
const tuft = `<path d="M-7 0Q-6 -9 -12 -14M-3 0Q-3 -13 -7 -20M1 0Q2 -14 0 -23M5 0Q6 -10 9 -17M8 0Q10 -7 15 -10" stroke="#8d7345" stroke-width="2" fill="none" stroke-linecap="round"/><path d="M-1 -23L1 -30L2 -23ZM8 -17L12 -23L10 -16Z" fill="#c9a765"/>`;
const door = `<path d="M-17 0V-24Q-17 -40 0 -40Q17 -40 17 -24V0Z" fill="#a57c57"/><path d="M6 -39Q17 -36 17 -24V0H11V-24Q11 -34 6 -39Z" fill="#78573e"/><path d="M-11 0V-22Q-11 -33 0 -33Q11 -33 11 -22V0Z" fill="#78573e"/><path d="M-7 0V-19Q-7 -26 0 -26Q7 -26 7 -19V0Z" fill="#503a2c"/><path d="M-3.500 0V-15Q-3.500 -19 0 -19Q3.500 -19 3.500 -15V0Z" fill="#2a1f19"/>`;
const stone9 = `<path d="M-15 0Q-18 -10 -8 -13L6 -14Q17 -9 14 0Z" fill="#a57c57"/><path d="M6 -14Q17 -9 14 0H5Q10 -7 6 -14Z" fill="#78573e"/><g fill="none" stroke="#503a2c" stroke-width=".9"><circle cx="-3" cy="-6" r="1.500"/><circle cx="-3" cy="-6" r="3.200"/><circle cx="-3" cy="-6" r="5"/></g>`;
const goat = `<path d="M-15 0V-5Q-17 -17 -6 -17H8Q13 -17 15 -21L14 -27Q18 -32 23 -28L27 -23L23 -20L19 -20Q18 -9 14 -5V0H11V-4H-8V0H-12V-4Z" fill="#efe6d2"/><path d="M8 -17Q13 -17 15 -21L17 -24Q19 -16 14 -5V0H11V-4Q13 -12 8 -17Z" fill="#c9bc9f"/><path d="M17 -29Q13 -36 7 -35M19 -30Q18 -36 13 -38" stroke="#78573e" stroke-width="1.700" fill="none"/>`;
const PROPS = [[prop(11, tuft, 1), 15, 30, 14], [prop(15, stone9), 18, 16, 6], [prop(18, door), 19, 42, 4], [prop(10, pole('M-1 -44V-52H1V-44Z', '#d6a24a')), 12, 54, 2], [prop(10, pole('M0 -44Q-2 -56 -11 -54Q-6 -49 -4 -43Z', '#7c3a37')), 13, 58, 2], [prop(18, goat, 1), 28, 40, 1]];
const HORIZON = 'M-10 230V148L40 140L92 146L128 118L176 112L190 130L246 136L300 126L352 134L410 128V240H-10Z';
const beyond = (a, b) => `<path d="M-10 178Q100 152 210 170T410 160V204H-10Z" fill="${b}" opacity=".55"/><g fill="none" stroke="${a}" opacity=".4" stroke-width="2.200"><path d="M96 148Q200 96 304 148"/><path d="M112 152Q200 108 288 152"/><path d="M128 156Q200 120 272 156"/></g><path d="M50 6L42 34L52 38L40 74" stroke="#fff3d0" stroke-width="1.800" fill="none" opacity=".35"/>`;
const PLACES = places(`
Outer Gate | That's one.
The Second Outer Gate | That's two. Don't get cocky.
Dry Thunder | It's all talk.
A Knock | It's the right door. It's just not the last one.
Porridge | It's ten past seven.
The Goat, Shouted At | It's eight o'clock. She's used to it.
Two Hundred and Sixty Years | It was quite a nice hat.
Munce's Stool | He sits down for one minute, at three.
Handkerchief Drawer | It's ironed.
The Sneeze | It's four o'clock. Bless him.
Wall Walk | There's a dip in the stones on the left. They've all got the same bad knee.
Third Gate | There's a mat.
The Fourth Gate | There's a mat, and it says "nearly".
Nine Portraits | It's the same chin.
Ditto | It's carved over the door. It's very small.
Oiled Hinge | They do them on Mondays.
First Hallan's Arm | It's waving. It's the wind.
The Second's Horns | He couldn't get into bed with them on.
The Third's Feather | They've put a new one in. It's the same feather.
Fourth, Who Was Short | They've put him on a box.
The Fifth's Bobble | Nobody's to laugh.
Sixth, With the Brim | He didn't like the sun, and he didn't like much else.
Seventh, Leaning | He was always leaning.
The Eighth | That's Dad.
The Ninth Pole | It's been ready since he was born.
Tutting | It's only elbows.
A Boy Awake | He's four. He's counting them.
Fifth Gate | You could've had your dinner by now.
The Sixth | He took his coat off about here.
Friday Dust | There isn't any. That's why it's Friday.
The Box | The key's in it.
On a Tuesday | It's never been done.
One Page | After that he'd got bored.
Whoever Is Next | That's you, then.
No Idea | It's the truest thing in the building.
Seventh Gate | It's on a latch.
Sheep Fold | They're in a square, inside a square. They don't know why either.
Six O'Clock | There goes the bell.
A Hill, Breathing | Shh.
One Foot Out | It's nice and cool out there.
Stopped Clock | He's holding the pendulum. He's got a very straight face.
Gate Number Eight | It's propped open with a boot.
Socks | They don't match. It's marvellous.
Pancakes | There's nothing in the book against them.
Sorry, Goat | She's thought about it, and she'd like the other sock.
The Smallest Gate | Mind your head. They were all shorter.
A Dressing Gown | It suits the pole.
What Shall We Do Tomorrow | Nobody's got the faintest.
Ninth Gate | It's just a door. There's a kitchen behind it.
Ninefold | You've come all the way in. Now you know how he felt.`);

const suit19 = (hat) => l('M-10 -78V-150', CLAY[3], 3) + f('M-17 -34L-14 -80Q0 -90 14 -80L18 -34Q0 -26 -17 -34Z', IRON[0]) + f('M4 -86Q11 -84 14 -80L18 -34Q13 -30 7 -29Z', IRON[1]) + l('M-16 -48Q0 -42 17 -48M-15 -60Q0 -55 15 -60', IRON[2], 2) + dot(-15, -78, 8, IRON[1]) + dot(15, -78, 8, IRON[2]) + l('M-16 -74L-22 -48', IRON[1], 7) + l('M16 -74L30 -52', IRON[2], 7) + f('M-11 -86V-103Q-11 -115 1 -115Q13 -115 13 -103V-86Q1 -81 -11 -86Z', IRON[0]) + f('M5 -115Q13 -113 13 -103V-86L7 -84Z', IRON[1]) + f('M-7 -104H13V-98H-7Z', '#0d0f12') + hat + l('M31 -20V-124', CLAY[2], 3) + f('M31 -140L37 -124H25Z', IRON[0]);
const HATS = [f('M-1 -115V-130H3V-115Z', OCHRE[0]), f('M1 -115Q-3 -138 -20 -134Q-9 -126 -6 -112Z', WINE[0]), f('M-11 -112H13L10 -126L5 -117L1 -130L-3 -117L-8 -126Z', OCHRE[0])];
const WAR = {
  army: {
    foot: { gait: 'march', body: suit19(HATS[1]), legs: [[-6, -32, 32, 9, IRON[2]], [7, -32, 32, 9, IRON[3]]] },
    second: { gait: 'march', body: suit19(HATS[2]), legs: [[-6, -32, 32, 9, IRON[2]], [7, -32, 32, 9, IRON[3]]] },
    flag: (s) => l('M0 0V-150', CLAY[3], 3.4) + f(`M0 -150Q24 ${-157 - s * 4} 52 ${-149 + s * 3}V${-105 + s * 3}Q24 ${-113 - s * 3} 0 -106Z`, LINEN[0]) + rings(25, -131 - s, 0.55, WINE[0]), dust: '#cbb184' },
  stone: ({ part, drum, ring, M, V, pole, ball, spear }) => [drum(0.2, 0.33, 0.1, M(0, 0.05, 0), 0), drum(0.035, 0.035, 0.5, M(0, 0.33, 0), 2), part(0.27, M(0, 0.62, 0, 0, 0, 0, 1, 1.05, 0.9), 0, 0, Math.PI * 2, 0.35, 2.05), ring(0.235, 0.025, M(0, 0.52, 0, Math.PI / 2, 0, 0), 1), part(0.12, M(0, 0.8, 0.24), 1), part(0.12, M(0, 0.8, -0.24), 1), drum(0.13, 0.15, 0.24, M(0, 1.03, 0), 0, true), part(0.13, M(0, 1.14, 0), 0, 0, Math.PI * 2, 0, 1.6), ring(0.142, 0.018, M(0.0, 1.05, 0, Math.PI / 2, 0, 0), 3), ring(0.155, 0.018, M(0, 0.92, 0, Math.PI / 2, 0, 0), 1), drum(0.012, 0.05, 0.22, M(0, 1.37, 0), 1), ball(0.05, 0.02, 0.62, 0.33, 1), ...spear(0.12, 0.36, 1.45, 0.05)],
  mat: [[0.05, 0.048, 0.05], [0.2, 0.185, 0.17], [1, 0.66, 0.28], [0.055, 0.045, 0.038], 0.42], best: 'rpk',
  lines: ['There\'s eight of them. There\'s nobody in them. One of them waved.', 'I hit mine and it rang.', 'It\'s been thundering since dawn. I\'ve got my hat on for nothing.', 'They\'ve stopped. It\'s ten past seven. I think it\'s porridge.', 'We got through the wall. There\'s a wall.', 'I shouted "Who goes there?" down the neck of one. It said it back.', 'Venn\'s got inside one, to have a look. Now they\'ve got nine.', 'They fight the same way every time. You\'d think that would help.', 'There was a break at eight, so that the king could shout at a goat.', 'We\'ve got into the fourth castle. Somebody\'s left us a map. It\'s nine circles.', 'One lost its head, and it carried on. It\'s made us all think a bit.', 'There\'s a man oiling them between charges. He\'s very polite.', 'They always come from the left. They\'ve always come from the left.', 'It was four o\'clock, and somebody sneezed, and everybody on their side said "bless you".', 'Our lads have started having their porridge at ten past seven.', 'I looked in the visor. I could see right out of the back, and it was a nice evening.', 'We\'re inside the seventh one. It\'s cosy.', 'They were late this morning. None of them knew what to do with their hands.', 'There\'s one gate left. It\'s about as high as my belt.', 'He\'s come out to meet us in his socks.'],
};
const AIR = { n: 20, tones: ['#d9c08c', '#c4a870', '#efe0b8'], born(p, w, h, first, rnd) { p.x = first ? rnd(0, 1) * w : -8; p.y = rnd(0.45, 1) * h; p.v = rnd(24, 62); p.a = rnd(0, 6); p.life = 12; }, move(p, dt, wind, u) { p.x += (p.v + wind * 70) * u * dt; p.y += Math.sin(p.t * 3 + p.a) * 9 * u * dt; p.a += dt * (2 + wind * 5); }, draw(g, p, u) { g.save(); g.translate(p.x, p.y); g.rotate(p.a); g.globalAlpha = 0.6; g.lineWidth = 0.8 * u; g.beginPath(); g.moveTo(-3.5 * u * p.z, 0); g.quadraticCurveTo(0, -1.6 * u, 3.5 * u * p.z, 0.6 * u); g.stroke(); g.restore(); } }; // chaff
const call = (tone, k) => { const knock = (d, q, v) => { tone({ freq: q, dur: 0.22, type: 'triangle', gain: 0.012 * v, delay: d }); tone({ freq: q * 2.43, dur: 0.12, type: 'sine', gain: 0.008 * v, delay: d }); tone({ freq: q * 0.5, dur: 0.05, noise: true, gain: 0.006 * v, delay: d }); }; [0, 0.13, 0.52, 0.6, 1.02].forEach((d, i) => knock(d, [410, 365, 440, 388, 330][i], 1 - i * 0.12)); if (k > 0.5) tone({ freq: 62, dur: 1.4, noise: true, gain: 0.02, delay: 0.8, slide: 0.5 }); }; // elbows, knocking; sometimes thunder, a long way off
const LAND = { name: 'Hallan\'s Reach', queen: 'King Hallan the Ninth', worlds: WORLDS, places: PLACES, seat: ninefold, seatW: 116, home: 'Ninefold', kind: 'ninefold', props: PROPS, horizon: HORIZON, beyond, war: WAR, air: AIR, call };

return { LAND, STORY: REACH };
})();

export const LAND20 = (() => {
// The twentieth land: Frostholt, where the whole country goes to bed in October. Queen Thyra, who's asleep, and who would like a word.

const ICE = ['#e9f1f6', '#c3d6e3', '#8caac0', '#5a7791'], NIGHT = ['#121a30', '#1f2c4a', '#34486b'], FUR = ['#a88a6c', '#7b6049', '#553f30'], PINE = ['#3f5a5c', '#2a4145'], WOOD = ['#6b4a38', '#4a3328', '#33231d'], ROSE = ['#b0687a', '#7c4456'], GOLD = '#f2c67c', INK = '#26304a';
const THYRA = { skin: 1, hair: 'braid', tint: 'fair', eyes: 'closed', soft: 1, chest: ['robe', ROSE, FUR] };
const GRETE = { skin: 1, hair: 'bun', tint: 'grey', old: 1, brow: 'hard', chest: ['coat', PINE, FUR] };
const ODD = { skin: 0, hair: 'curly', tint: 'fair', eyes: 'closed', young: 1, round: 1, chest: ['coat', FUR, PINE] };

const flake = (s = 1) => l(`M0 ${-3 * s}V${3 * s}M${-2.6 * s} ${-1.5 * s}L${2.6 * s} ${1.5 * s}M${-2.6 * s} ${1.5 * s}L${2.6 * s} ${-1.5 * s}`, '#fff', 0.9);
const snow = (w, h, n, seed = 5) => scatter(0, 0, w, h, n, seed, (R) => (R() > 0.7 ? flake(1.1) : dot(0, 0, 1.5, '#fff', 0.85)));
const peaks = (w, h, seed = 3, sky = NIGHT) => { const R = rng(seed); let o = bands(w, h, sky, seed); for (let i = 0; i < 4; i++) { const x = (i + 0.2 + R() * 0.6) * w / 4, t = h * (0.42 + R() * 0.28), b = w * 0.24, y = h * 0.78; o += f(`M${x - b} ${y}L${x} ${y - t}L${x + b} ${y}Z`, '#5a7191') + f(`M${x} ${y - t}L${x + b} ${y}H${x + b * 0.2}L${x + b * 0.1} ${y - t * 0.5}Z`, '#43587a') + f(`M${x - b * 0.42} ${y - t * 0.58}L${x} ${y - t}L${x + b * 0.4} ${y - t * 0.6}L${x + b * 0.2} ${y - t * 0.52}L${x + b * 0.04} ${y - t * 0.64}L${x - b * 0.16} ${y - t * 0.48}Z`, ICE[0]); } return o + hill(w, h, h * 0.8, 14, ICE[1], seed) + hill(w, h, h * 0.9, 8, ICE[0], seed + 2); };
const hall = (w, h, seed = 4) => bands(w, h, ['#1d1a22', '#33272a', '#4e3a34'], seed) + Array.from({ length: Math.ceil(w / 86) + 1 }, (_, i) => l(`M${i * 86 - 20} ${h}V40L${i * 86 + 23} -8M${i * 86 - 20} 40L${i * 86 - 63} -8`, WOOD[2], 8)).join('');
/** Somebody under furs. big = how much of a hill they make. */
const sleeper = (x, y, s, { skin = '#e6bd9c', hair = '#d9b877', beard, c = FUR, hat } = {}) => at(x, y, s, f('M-34 0Q-36 -8 -28 -9H-14V0Z', ICE[0]) + dot(-22, -11, 6.4, skin) + f('M-28.500 -11Q-30 -20 -22 -19.500Q-15 -19 -16 -12Q-20 -16 -28.500 -11Z', hair) + l('M-25.500 -10h3M-20.500 -10h2.600', K, 1) + (beard ? f('M-28 -9Q-27 -2 -20 -2Q-15 -4 -16 -9Q-22 -5 -28 -9Z', beard) : '') + (hat || '') + f('M-17 0Q-18 -14 -6 -16Q14 -22 34 -9Q40 -4 38 0Z', c[0]) + f('M12 -18Q26 -16 34 -9Q40 -4 38 0H18Q24 -10 12 -18Z', c[1]) + l('M-10 -10l3 4M0 -13l3 5M8 -9l3 4M20 -10l3 5M-4 -5l2 3M28 -6l2 3', c[2] || c[1], 1.3));
/** One of the guard: fur to the knees, candle in the hand, eyes shut. */
const walker = (x, y, s, o = {}) => man(x, y, s, { skin: '#e6bd9c', c: FUR, hair: '#c9a56b', shut: 1, arm: [18, -31], arm2: [-15, -31], legs: '#4a5a72', hat: f('M-9 -47Q-11 -58 0 -59Q12 -58 9 -47Q0 -52 -9 -47Z', FUR[1]) + f('M7 -56Q18 -58 19 -46L15 -48Q12 -52 7 -52Z', ROSE[0]) + dot(18, -45, 2.6, ICE[0]), ...o }) + at(x, y, s, l('M-8 -14l2 4M-2 -12l2 4M4 -14l2 4', FUR[2], 1.2) + f('M16.500 -34H20V-43H16.500Z', ICE[0]) + f('M18.200 -44Q15.500 -48 18.200 -53Q21 -48 18.200 -44Z', GOLD));
const zed = (x, y, n = 3, c = ICE[1]) => Array.from({ length: n }, (_, i) => serif('z', x + i * 12 + (i % 2) * 4, y - i * 17, 13 + i * 6, c, ' opacity=".8"')).join('');

/** The Long Hall: one very long roof, under snow. k = 0 (a door in a drift) … 1. */
function longhall(k = 1, lit = false) {
  const g = lit ? GOLD : '#2b2230', half = 26 + k * 74, ribs = Math.max(1, Math.round(k * 5)); let o = `<ellipse cx="0" cy="6" rx="${half + 14}" ry="7" fill="#1f2c4a" opacity=".3"/>`;
  if (k > 0.3) { o += f(`M${-half} 4V-30H${half}V4Z`, WOOD[0]) + l(Array.from({ length: Math.floor(half / 6) }, (_, i) => `M${-half + 6 + i * 12} 4V-30`).join(''), WOOD[2], 1.2, 0.6) + f(`M${-half - 9} -26Q${-half + 2} -78 ${-half + 16} -84H${half - 16}Q${half - 2} -78 ${half + 9} -26Z`, WOOD[1]) + f(`M${-half - 12} -22Q${-half - 2} -80 ${-half + 14} -90Q0 -98 ${half - 14} -90Q${half + 2} -80 ${half + 12} -22Q${half + 4} -26 ${half - 6} -36Q${half * 0.6} -28 ${half * 0.4} -40T0 -38T${-half * 0.5} -34T${-half + 4} -34Q${-half - 4} -26 ${-half - 12} -22Z`, ICE[0]) + f(`M${half * 0.3} -93L${half - 14} -90Q${half + 2} -80 ${half + 12} -22Q${half + 4} -26 ${half - 6} -36Q${half * 0.8} -32 ${half * 0.6} -34Q${half * 0.6} -70 ${half * 0.3} -93Z`, ICE[1]); for (let i = 0; i < ribs; i++) for (const s of [-1, 1]) { const x = s * (32 + i * 15); if (Math.abs(x) < half - 6) o += f(`M${x - 3} -8V-18Q${x} -22 ${x + 3} -18V-8Z`, g); } }
  if (k > 0.55) for (const s of [-1, 1]) o += at(s * (half - 14), -90, 1, l(`M0 4L${s * 12} -18Q${s * 16} -28 ${s * 25} -24`, WOOD[1], 5) + dot(s * 25, -24, 3.4, WOOD[1])) + at(s * half * 0.55, -92, 1, box(-5, -14, 10, 18, '#7d8794') + box(-6, -17, 12, 5, ICE[0]) + l(`M0 -22Q-5 -30 2 -36T0 -50`, '#fff', 5, 0.3));
  // the front of the hall, with its great door
  const w = k > 0.3 ? 34 : 22, t = k > 0.3 ? 118 : 52; o += f(`M${-w} 5V${-t * 0.36}L0 ${-t}L${w} ${-t * 0.36}V5Z`, WOOD[0]) + f(`M0 ${-t}L${w} ${-t * 0.36}V5H${w * 0.5}V${-t * 0.5}Z`, WOOD[1]) + f(`M${-w - 9} ${-t * 0.26}L0 ${-t - 11}L${w + 9} ${-t * 0.26}L${w + 3} ${-t * 0.24}L0 ${-t + 5}L${-w - 3} ${-t * 0.24}Z`, ICE[0]) + f(`M0 ${-t - 11}L${w + 9} ${-t * 0.26}L${w + 3} ${-t * 0.24}L0 ${-t + 5}Z`, ICE[1]) + l(`M0 ${-t - 8}L${-9} ${-t - 20}M0 ${-t - 8}L9 ${-t - 20}`, WOOD[1], 3.4) + f('M-11 5V-20Q0 -34 11 -20V5Z', WOOD[2]) + f('M-8 5V-19Q0 -29 8 -19V5Z', g);
  if (k > 0.3) o += at(0, -60, 0.62, EYE);
  if (k > 0.8) o += at(-half - 24, 4, 0.6, l('M0 0V-150', WOOD[2], 3.6) + f('M0 -150Q24 -156 48 -149V-110Q24 -116 0 -110Z', ICE[1]) + at(24, -131, 0.7, EYE));
  return at(0, 0, 0.9, o + f(`M${-half - 18} 9Q${-half} -4 ${-half + 22} 3T-20 6L-12 9ZM12 9Q40 0 ${half - 14} 4T${half + 20} 9Z`, ICE[0]));
}
const EYE = l('M-20 -2Q0 13 20 -2', INK, 3.2) + l('M-14 4L-19 11M-5 8L-7 16M5 8L7 16M14 4L19 11', INK, 2.4);

const FROSTHOLT = (panel) => {
  const W = 360, H = 200, h2 = 172, wide = (...p) => panel(W, ...p), half = (...p) => panel(h2, ...p);
  const dream = (w, seed) => bands(w, H, ['#3a2f55', '#7a5676', '#d79a86', '#f2cf9d'], seed);
  return [
    { id: '20-open', at: 19001, title: 'Frostholt', opening: true, page: [
      { cap: 'It snowed the way that a cat sits down. It didn\'t hurry, and then it had done it. There was a long roof with no footprints, and a noise coming out of it like the sea.', draw: () => wide(peaks(W, H, 3), moon(60, 40, 13), at(224, 164, 0.9, longhall(1)), pines(70, 176, 5, PINE[1], { x0: 2 }), king(92, 184, 1.1), snow(W, H, 60)) },
      { half: 1, say: 'Boots. Off. Whisper.', who: 'Grete, who\'s awake', draw: () => half(hall(h2, H, 5), glow(86, 90, 90), face(GRETE, 8, 32, 156)) },
      { half: 1, say: 'What\'s that noise?', who: 'Bram, whispering', draw: () => half(hall(h2, H, 6), glow(86, 90, 90), bust(11, 'wow', 8, 30, 156)) },
      { cap: 'It was a hundred and forty people, breathing. They\'d all gone to bed in October.', draw: () => wide(hall(W, H, 7), glow(180, 60, 110), [104, 134, 166, 198].map((y, r) => Array.from({ length: 5 }, (_, i) => sleeper(34 + i * 74 + (r % 2) * 20, y, 0.86 + r * 0.07, { skin: ['#e6bd9c', '#c79068', '#efcdb4', '#84543a'][(i + r) % 4], hair: ['#d9b877', '#4a3528', '#a9552f', '#26201e', '#e8e6e0'][(i * 2 + r) % 5], beard: (i + r) % 3 ? null : ['#d9b877', '#e8e6e0'][r % 2], c: [FUR, PINE, ROSE, ['#8a93a6', '#646d82', '#464e61']][(i + r * 3) % 4] })).join('')).join(''), zed(290, 74)) }] },
    { id: '20-guard', at: 19200, title: 'The night guard', page: [
      { half: 1, say: 'We sleep the winter. We\'re not daft. Have you been outside?', who: 'Grete', draw: () => half(hall(h2, H, 11), glow(86, 90, 90), face({ ...GRETE, brow: 'sly' }, 8, 32, 156)) },
      { half: 1, cap: 'She was the one who stayed up. There was always one. She\'d a chair, and a shovel, and all the books.', draw: () => half(hall(h2, H, 12), glow(110, 90, 80), at(118, 190, 1, box(-30, -12, 60, 12, ROSE[1]) + box(-26, -23, 50, 11, PINE[0]) + box(-28, -35, 54, 12, FUR[0]) + box(-22, -45, 46, 10, '#5f6f8a') + box(-26, -56, 50, 11, ROSE[0]) + at(0, -56, 0.8, candle(1))), l('M34 190V96', WOOD[0], 5) + f('M20 190H48L46 160H22Z', '#7d8794') + l('M26 96H42', WOOD[0], 5)) },
      { cap: 'Then the army got up. Its eyes were shut. It lined up quite nicely in its fur coats, and it walked out into the snow, and it knocked down his front rank, and it said "sorry, love" and "is it the bins?"', draw: () => wide(peaks(W, H, 13), snow(W, H, 40, 6), Array.from({ length: 6 }, (_, i) => walker(110 + i * 44, 172 + (i % 2) * 14, 1.4, { skin: ['#e6bd9c', '#c79068', '#efcdb4'][i % 3], hair: ['#c9a56b', '#4a3528', '#a9552f'][i % 3] })).join(''), at(46, 184, 1.5, f('M-24 0Q-20 -8 0 -9H20V0Z', '#9c3b34') + dot(-24, -6, 6, '#d9a98a') + f('M-31 -7Q-30 -14 -23 -13V-7Z', '#a7b0b8'))) },
      { half: 1, say: 'Mum? It\'s cold. There\'s a man here with a crown on.', who: 'Odd, second rank, asleep', draw: () => half(peaks(h2, H, 14), face(ODD, 8, 32, 156), snow(h2, H, 26, 7)) },
      { half: 1, cap: 'You can\'t argue with somebody who\'s asleep. They\'re always so sure.', draw: () => half(peaks(h2, H, 15), king(58, 178, 1.9, { flip: 1, arm: [18, -34] }), walker(118, 180, 1.9, { flip: 1, arm: [-6, -24] }), snow(h2, H, 26, 8)) }] },
    { id: '20-late', at: 19400, title: 'Overdue', page: [
      { half: 1, say: 'It\'s April, by rights. It ought to be drains and lambing by now. She was meant to ring the bell in March.', who: 'Grete', draw: () => half(hall(h2, H, 21), glow(86, 90, 90), face(GRETE, 8, 32, 156, 1)) },
      { half: 1, cap: 'There was a bell. There was a very good rope. The queen had it wound round her hand, and she wouldn\'t let go.', draw: () => half(hall(h2, H, 22), glow(86, 60, 70), f('M56 62Q58 14 86 12Q114 14 116 62L124 70H48Z', '#b58a4c') + f('M94 13Q114 20 116 62L124 70H104Q108 30 94 13Z', '#85622f') + dot(86, 73, 6, '#85622f'), l('M86 78V150Q84 164 96 166', '#d9c9a0', 3.6), f('M66 204Q64 170 84 160Q104 156 110 172L116 204Z', '#e6bd9c') + l('M78 168Q94 160 106 172M76 178Q94 170 108 182M76 189Q94 181 111 192', '#b98a6c', 2) + l('M80 164Q96 158 106 168M78 174Q95 168 108 178', '#d9c9a0', 3)) },
      { cap: 'She slept on the big chair at the end, with a dog on her feet. She was frowning, like you do when somebody\'s explaining something, and they\'ve got it wrong.', draw: () => wide(hall(W, H, 23), glow(180, 90, 120), f('M130 200V60Q180 6 230 60V200Z', WOOD[1]) + f('M142 200V68Q180 26 218 68V200Z', WOOD[0]) + at(180, 52, 0.8, EYE), at(180, 208, 1, f('M-46 0Q-50 -70 -24 -84Q0 -92 24 -84Q50 -70 46 0Z', FUR[0]) + f('M10 -88Q50 -80 46 0H20Q34 -50 10 -88Z', FUR[1]) + f('M-16 -84Q0 -76 16 -84L10 -60H-10Z', ROSE[0]) + dot(3, -98, 17, '#e6bd9c') + f('M-15 -98Q-18 -120 4 -119Q24 -118 20 -96Q16 -110 2 -108Q-10 -108 -15 -98Z', '#d9b877') + l('M-13 -100Q-24 -78 -16 -52', '#d9b877', 8) + l('M-6 -97q4 3 8 0M8 -97q4 3 8 0', K, 1.8) + l('M-6 -104l8 2.500M17 -104l-8 2.500', '#a98a50', 2) + l('M1 -88h7', '#9a5a4a', 1.8) + f('M-14 -114L-15 -127L-7 -121L3 -130L12 -121L20 -126L18 -113Q2 -120 -14 -114Z', GOLD)), at(222, 198, 1.2, f('M-34 0Q-36 -18 -14 -20Q8 -24 22 -10L24 0Z', '#5f6674') + f('M10 0Q8 -14 20 -15L34 -8Q38 -3 34 0Z', '#7d8594') + f('M14 -14Q10 -4 17 -4Q22 -8 20 -15Z', '#464e5b') + l('M24 -9h4', K, 1.2) + dot(36, -5, 1.8, K))) }] },
    { id: '20-talk', at: 19600, title: 'Talking in her sleep', page: [
      { half: 1, say: 'Go away. I\'m keeping them in.', who: 'Queen Thyra', draw: () => half(hall(h2, H, 31), glow(86, 90, 90), face({ ...THYRA, brow: 'hard' }, 8, 32, 156)) },
      { half: 1, say: 'In from what?', who: 'Bram', draw: () => half(hall(h2, H, 32), glow(86, 90, 90), bust(11, 'think', 8, 30, 156)) },
      { half: 1, say: 'Summer. I\'ve seen it. It\'s got a table in it.', who: 'Queen Thyra', draw: () => half(hall(h2, H, 33), glow(86, 90, 90), face(THYRA, 8, 32, 156, 1)) },
      { half: 1, say: 'She\'ll take your hand in a minute. Don\'t pull. You\'ll have her out of the chair.', who: 'Grete', draw: () => half(hall(h2, H, 34), glow(86, 90, 90), face(GRETE, 8, 32, 156)) },
      { cap: 'She did. It was warm, and it had rope marks on it. And then he was standing in some grass.', draw: () => wide(dream(W, 35), f('M-4 142Q90 126 180 140T364 134V204H-4Z', '#8d9a5e') + f('M-4 164Q100 152 200 164T364 158V204H-4Z', '#6f7f4a') + scatter(0, 150, W, 46, 40, 5, (R) => l('M0 0Q1 -8 -1 -14', '#55663a', 1.4) + dot(-1, -15, 2, ['#f2cf9d', '#fff', '#d9849a'][(R() * 3) | 0])), man(188, 176, 1.8, { skin: '#e6bd9c', c: ROSE, dress: 1, hair: '#d9b877', shut: 1, arm2: [-20, -26] }), king(140, 178, 1.7, { arm: [20, -28] })) }] },
    { id: '20-dream', at: 19800, title: 'The table', page: [
      { cap: 'It was a hot day. There was a table. There was a queen on one side of it, and she was sitting very straight. On the other side there was somebody in a straw hat, with mud on his knees.', draw: () => wide(dream(W, 41), f('M-4 150Q90 138 180 148T364 142V204H-4Z', '#a99b5c'), at(180, 146, 1, box(-54, 0, 108, 6, '#5b4330') + l('M-44 6L-50 52M44 6L50 52', '#3b2b20', 6) + board(92, 16, 3, [[1, 1, 'P'], [3, 2, 'N'], [5, 1, 'K'], [2, 5, 'p'], [4, 5, 'q'], [6, 6, 'k']])), at(98, 196, 1.9, man(0, 0, 1, { sit: 1, skin: '#e6bd9c', c: ['#3d3a63', '#292747'], hair: '#8c3f2c', hat: f('M-7 -52L-8 -62L-3 -57L0 -64L3 -57L8 -62L7 -52Z', GOLD) })), at(262, 196, 1.9, man(0, 0, 1, { sit: 1, flip: 1, skin: '#c98f66', c: ['#a98a5e', '#7f6542'], hair: '#5a4030', hat: f('M-13 -50Q0 -55 13 -50Q8 -53 6 -58Q0 -62 -6 -58Q-8 -53 -13 -50Z', '#e0bd72') }))) },
      { half: 1, cap: 'She was looking at the board. All the colour had gone out of her knuckles.', draw: () => half(dream(h2, 42), f('M-4 130H176V204H-4Z', '#5b4330') + f('M-4 130H176V138H-4Z', '#7a5a42'), f('M-4 112L58 104Q84 100 96 112L104 126Q100 138 84 138L62 134L-4 148Z', '#f1d9c6') + l('M70 106L92 122M60 106L84 130M78 106Q92 108 100 120', '#c9a58c', 2) + f('M-4 104L30 100L36 146L-4 156Z', '#3d3a63') + f('M28 98L40 97L46 144L36 147Z', GOLD), at(136, 148, 2.2, f('M-6 0H6L4 -5L5 -18Q0 -23 -5 -18L-4 -5ZM-1.200 -29H1.200V-26H4V-23.600H1.200V-20H-1.200V-23.600H-4V-26H-1.200Z', '#efe3c6'))) },
      { half: 1, cap: 'He was looking at the hills behind her, and he was smiling. It was only small. You would\'ve had to be asleep to see it.', draw: () => half(dream(h2, 43), at(86, 214, 1, f('M-70 0Q-66 -56 -30 -64H30Q66 -56 70 0Z', '#a98a5e') + f('M20 -64H30Q66 -56 70 0H44Q48 -44 20 -64Z', '#7f6542') + f('M-14 -84H14V-60Q0 -50 -14 -60Z', '#b47c56') + f('M-32 -130Q-32 -78 0 -74Q32 -78 32 -130Z', '#c98f66') + f('M10 -76Q32 -84 32 -130H20Q24 -92 10 -76Z', '#b47c56') + l('M-10 -90Q2 -84 14 -92', '#7a4632', 2.6) + f('M-62 -126Q0 -146 62 -126Q40 -112 0 -112T-62 -126Z', '#e0bd72') + f('M-30 -128Q-28 -160 0 -162Q28 -160 30 -128Q0 -138 -30 -128Z', '#e9ca86') + f('M-46 -122Q0 -108 46 -122Q30 -104 0 -104T-46 -122Z', '#5a3f30', 0.55))) },
      { cap: 'Between them, where there ought to have been a prize, there was a little heap of soil, and a river, and a road. There were some sheep on it.', draw: () => wide(bands(W, H, ['#6b5038', '#5b4330', '#4b3627'], 44), glow(180, 100, 130), at(180, 116, 1.7, f('M-62 10Q-66 -14 -36 -18Q-20 -34 6 -28Q36 -36 50 -14Q70 -4 58 14Q30 26 0 24Q-40 28 -62 10Z', '#6d5236') + f('M-58 4Q-60 -16 -34 -20Q-18 -36 8 -30Q36 -38 48 -16Q66 -6 54 8Q26 18 0 16Q-38 20 -58 4Z', '#8d9a5e') + f('M8 -30Q36 -38 48 -16Q30 -10 18 -18Q8 -22 8 -30Z', ICE[0]) + l('M22 -18Q6 -8 4 0T-14 16', '#7fa9c2', 4) + l('M-52 4Q-36 -4 -24 2T0 4T30 0T50 4', '#d9c08c', 2.6) + [[-36, -8], [-28, -12], [-22, -6], [30, 6], [38, 4]].map(([x, y]) => dot(x, y, 2.6, '#f4efe2') + dot(x + 2.6, y - 0.6, 1.2, K)).join('') + f('M-46 -8V-15L-41 -19L-36 -15V-8Z', '#b0687a')))},
      { half: 1, say: 'That\'s us, look. That\'s the lot of us. They were playing for the whole country.', who: 'Queen Thyra', draw: () => half(dream(h2, 45), face({ ...THYRA, brow: 'hard' }, 8, 32, 156)) },
      { half: 1, say: 'Who won?', who: 'Bram', draw: () => half(dream(h2, 46), bust(11, 'wow', 8, 30, 156)) }] },
    { id: '20-bell', at: 20000, title: 'October', page: [
      { half: 1, say: 'I always wake up. Every time. That\'s why I\'ve gone on trying.', who: 'Queen Thyra', draw: () => half(hall(h2, H, 51), glow(86, 90, 90), face(THYRA, 8, 32, 156)) },
      { half: 1, say: 'You\'ve got a hundred and forty people who\'d like their breakfast. I\'ll go and find out who won. It\'s what I\'m for.', who: 'Bram', draw: () => half(hall(h2, H, 52), glow(86, 90, 90), bust(11, 'idle', 8, 30, 156)) },
      { half: 1, cap: 'She thought about it for a while. Then she sighed, and she let go of the rope, and it was him who had to ring it.', draw: () => half(hall(h2, H, 53), glow(86, 70, 90, '#ffd58a', 0.24), at(86, 66, 1, f('M-34 6Q-30 -46 0 -48Q30 -46 34 6L42 14H-42Z', '#d9a85c') + f('M10 -46Q30 -40 34 6L42 14H20Q24 -30 10 -46Z', '#b58a4c') + dot(10, 18, 7, '#85622f'), ' rotate(16)') + l('M80 90V150', '#d9c9a0', 3.6), king(74, 194, 1.7, { arm: [8, -56] }), l('M34 40Q20 60 30 82M22 32Q4 60 18 92M138 40Q152 60 142 82M150 32Q168 60 154 92', GOLD, 3, 0.8)) },
      { cap: 'Somebody said "is it the bins?", and then they all sat up at once, and there was a queue for the pump. By dinner time the roof was off and the windows were open, and it was May.', draw: () => wide(bands(W, H, ['#8fb8cf', '#c5dde0', '#f3ead0'], 54), hill(W, H, 120, 26, '#9fb37a', 3) + hill(W, H, 150, 16, '#7f965d', 6), pines(60, 150, 4, PINE[0], { x0: 4 }), at(262, 146, 0.62, longhall(1).replace(/#e9f1f6/g, '#8a6a4c').replace(/#c3d6e3/g, '#6b4a38')), [[52, 180], [92, 188], [134, 180], [176, 190], [214, 182], [318, 188]].map(([x, y], i) => man(x, y, 1.45, { skin: ['#e6bd9c', '#c79068', '#efcdb4', '#84543a'][i % 4], c: [FUR, PINE, ROSE, ['#8a93a6', '#646d82']][i % 4], hair: ['#d9b877', '#4a3528', '#a9552f'][i % 3], arm: i % 2 ? [14, -56] : null, arm2: i % 2 ? [-14, -56] : [-15, -24] })).join(''), dot(318, 34, 15, '#fff3cf')) },
      { half: 1, cap: 'Thyra had her eyes open. They were grey, and she couldn\'t see a thing without her glasses.', draw: () => half(bands(h2, H, ['#8fb8cf', '#c5dde0', '#f3ead0'], 55), face({ ...THYRA, eyes: undefined, specs: 1 }, 8, 32, 156)) },
      { half: 1, say: 'Do you mind? I\'ve been up since October.', who: 'Grete, who\'s going to bed', draw: () => half(hall(h2, H, 56), sleeper(92, 178, 2, { skin: '#e6bd9c', hair: '#8c8b88', c: PINE.concat('#1c2f33') }), zed(70, 120)) },
      { move: 1, say: 'It was in my hand when I woke up. It\'s got grass on it. The horse comes into the middle, where everybody can see it. So somebody was feeling brave.', who: 'Queen Thyra', draw: () => wide(bands(W, H, ['#8fb8cf', '#c5dde0', '#f3ead0'], 57), face({ ...THYRA, eyes: undefined, specs: 1 }, 6, 26, 142), sheet(262, 102, 166, 112, [], { r: 4 }), at(262, 102, 1, serif('10. Ne4', 0, 8, 38, INK, ' font-weight="700"') + l('M-60 44Q-58 34 -64 26M-54 46Q-52 32 -46 28M48 46Q50 34 44 30M56 45Q56 36 62 30', '#7f965d', 2.2) + dot(-46, 27, 2.6, ROSE[0]), ' rotate(4)')) }] },
  ];
};

const WORLDS = lights('slumber', [['#c3d6e3', '#7f9db5'], ['#2a3a5a', '#18233c']], [
  ['hush', false, [96, 54, 15, '#ffffff'], ['#7f9bb4', '#aebfcd', '#dfe6e8'], ['#a4bacb', '#86a1b7'], ['#eef4f7', '#d3e1ea', '#b0c6d6', '#8aa6bc']],
  ['blue', false, [292, 74, 13, '#eaf4ff'], ['#4a6488', '#7d98b4', '#b5c9d6'], ['#7f9ab4', '#66829f'], ['#cfdfeb', '#abc3d6', '#86a4bd', '#64839f']],
  ['rose', false, [120, 124, 20, '#ffe1c9'], ['#6f6f96', '#bb8f9f', '#efc0aa'], ['#9a8ba6', '#7d7291'], ['#e8d5da', '#c9b4c4', '#a392ab', '#7d7090']],
  ['snoring', true, [304, 52, 16, '#f4f0dc'], ['#0e1529', '#1c2947', '#3b4f73'], ['#2f4263', '#22324f'], ['#7e95b3', '#5b7394', '#405777', '#2b3d5a']],
  ['nearly', false, [226, 112, 18, '#fff0c4'], ['#8fb2c6', '#c9d9d4', '#f5ebc8'], ['#a9bcae', '#8aa292'], ['#e9f0e4', '#c9dac9', '#a2bba6', '#7a9780']],
]);
const drift = `<path d="M-26 0Q-22 -13 -4 -14Q18 -15 27 0Z" fill="#e9f1f6"/><path d="M6 -14Q20 -12 27 0H12Q16 -8 6 -14Z" fill="#8caac0" opacity=".7"/>`;
const boots = `<path d="M-15 0V-16H-6V-6L1 -4V0Z" fill="#7b6049"/><path d="M-17 -20H-4V-14H-17Z" fill="#e9f1f6"/><path d="M4 0V-15H13V-6L20 -4V0Z" fill="#553f30"/><path d="M2 -19H15V-13H2Z" fill="#c3d6e3"/>`;
const pine20 = `<path d="M-2 0V-8H3V0Z" fill="#33231d"/><path d="M-16 -6L-8 -18H-12L-5 -30H-8L0 -46L8 -30H5L12 -18H8L16 -6Z" fill="#3f5a5c"/><path d="M0 -46L8 -30H5L12 -18H8L16 -6H4Q8 -24 0 -46Z" fill="#2a4145"/><path d="M0 -46L5 -36Q0 -32 -5 -36ZM-5 -30Q2 -24 8 -30L10 -26Q2 -20 -7 -26ZM-8 -18Q2 -11 12 -18L14 -12Q2 -5 -12 -12Z" fill="#e9f1f6"/>`;
const quilt = `<path d="M-25 0Q-26 -7 -19 -8H-10V0Z" fill="#e9f1f6"/><circle cx="-15" cy="-10" r="5.500" fill="#e6bd9c"/><path d="M-21 -10Q-22 -18 -15 -17Q-9 -17 -10 -11Q-14 -14 -21 -10Z" fill="#a9552f"/><path d="M-11 0Q-12 -12 -3 -13Q14 -17 26 -6L28 0Z" fill="#b0687a"/><path d="M8 -15Q20 -12 26 -6L28 0H14Q18 -8 8 -15Z" fill="#7c4456"/><path d="M-5 -8H22M0 -13V0M9 -15V0M18 -11V0" stroke="#e9f1f6" stroke-width=".9" opacity=".5"/>`;
const lantern = `<path d="M0 0V-30H11" stroke="#4a3328" stroke-width="2.600" fill="none"/><path d="M6 -26H16L18 -13H4Z" fill="#f2c67c"/><path d="M11 -26H16L18 -13H11Z" fill="#d49a50"/><path d="M5 -29H17V-26H5ZM3 -13H19V-10H3Z" fill="#33231d"/><circle cx="11" cy="-19" r="13" fill="#f2c67c" opacity=".2"/><path d="M-5 0Q0 -5 5 0Z" fill="#e9f1f6"/>`;
const sled = `<path d="M-24 -6H18Q26 -6 26 -14" stroke="#6b4a38" stroke-width="2.600" fill="none"/><path d="M-20 -14H16V-10H-20Z" fill="#6b4a38"/><path d="M-14 -10V-6M10 -10V-6" stroke="#4a3328" stroke-width="2.400"/><path d="M-16 -14Q-18 -24 -8 -25H4Q14 -24 12 -14Z" fill="#a88a6c"/><path d="M2 -25H4Q14 -24 12 -14H5Q9 -21 2 -25Z" fill="#7b6049"/><path d="M-3 -25V-14" stroke="#d9c9a0" stroke-width="1.600"/>`;
const PROPS = [[prop(15, pine20), 17, 48, 12], [prop(26, drift), 28, 16, 8], [prop(8, lantern), 18, 32, 4], [prop(26, quilt), 28, 20, 3], [prop(18, boots), 20, 22, 2], [prop(24, sled), 27, 28, 2]];
const HORIZON = 'M-10 230V122L34 64L62 96L104 24L148 92L176 70L216 118L262 44L304 100L334 78L372 116L410 92V240H-10Z';
const beyond = (a, b) => `<path d="M104 24L122 52L108 48L98 60L88 50ZM262 44L280 68L266 66L256 78L246 66ZM34 64L46 78L34 80L24 78Z" fill="#fff" opacity=".6"/><path d="M-10 172Q90 148 190 164T410 152V200H-10Z" fill="${b}" opacity=".5"/><path d="M20 166l8 -20l8 20ZM36 168l7 -17l7 17ZM330 160l8 -21l8 21ZM350 162l6 -16l6 16Z" fill="${a}" opacity=".7"/>`;
const PLACES = places(`
Whisper Here | You're doing it now, aren't you?
Boots Off | They're all in a line. Yours are the wet ones.
The First Snore | That's Uncle Per. You'll know him again.
Long Roof | You could walk along it, if you were a very quiet cat.
A Hundred and Forty | Grete counts them at night. It doesn't help her sleep.
October Pantry | It's empty. That's how you know that it's not October.
Is It the Bins? | It isn't the bins.
Sleepwalk Lane | They go down here at two, and come back at ten past.
Odd's Mitten | He'll want that in the morning. Whenever it is.
Sorry, Love | He'd got you by the collar, but he did mean it.
The Fur Heap | There's a dog in it. There may be two.
Grete's Chair | It's got a shape in it. The shape's cross.
The Shovel | She's on her fourth.
All the Books | She's read them. She's started writing in the ends.
Snow on Snow | It doesn't make a sound. It's very pleased with itself.
Somebody's Foot | Cover it up. There.
Unrung Bell | It's got a blanket over it, in case.
March, Missed | It went past, and nobody waved.
April, by Rights | There ought to be lambs.
Rope Marks | They go right round her hand.
The Frown | Somebody's getting it wrong, wherever she is.
Dog on the Feet | He doesn't know it's winter. He's just like that.
Hot Brick | It's yours, if you're quick.
Don't Pull | You'd have her out of the chair.
Warm Grass | It's under the snow. It's always been under the snow.
Hot Day | You can take your hat off.
Two Chairs in the Grass | There's two chairs, and nobody has got up.
Straight Back | She hasn't moved for an hour.
Straw Hat | It's had a mouse in it.
White Knuckles | You'd have to be asleep to see it.
A Small Smile | You'd nearly miss it.
The Prize | It's got sheep on it.
Us, Look | That's your house, there. By the bent tree.
Wake Up Here | Everybody does. It's always just before the end.
Try Again | She shut her eyes tighter.
Late Moon | It's been waiting to be told to go home.
Icicle Clock | It drips once. Then it thinks about it.
The Soft Drift | Go on. Fall over backwards.
Two Blankets | He takes hers. She takes his. It's been going on for months.
Dream of Herring | That's all it was. He was very happy.
Frozen Pump | It'll want a talking-to.
A Sigh | That was her.
She Let Go | It took her a minute to open her fingers.
Bong | There.
Everybody Up | There's a queue already.
Pillow Hair | They look like a field after sheep.
Off With the Snow | Mind out below!
Windows | You'd forgotten that they had them.
Glasses | Oh. That's what he looks like.
The Long Hall | They're having breakfast. Grete's gone to bed.`);

const walk20 = f('M-17 -24L-14 -80Q0 -90 14 -80L18 -24Q0 -17 -17 -24Z', FUR[0]) + f('M4 -86Q11 -84 14 -80L18 -24Q12 -20 7 -20Z', FUR[1]) + l('M-12 -34l3 6M-3 -32l3 6M6 -35l3 6M-10 -52l3 6M-1 -50l3 6M8 -54l3 6M-8 -70l3 6M3 -69l3 6', FUR[2], 1.8) + dot(1, -95, 10, '#e6bd9c') + f('M-11 -94Q-14 -112 1 -113Q15 -112 13 -95Q2 -103 -11 -94Z', FUR[1]) + f('M-6 -111Q-20 -116 -24 -98L-17 -101Q-13 -106 -8 -105Z', ROSE[0]) + dot(-23, -96, 4, ICE[0]) + l('M2 -94h4M9 -94h3', K, 1.7) + l('M12 -74L36 -72', FUR[1], 7) + l('M10 -68L34 -62', FUR[0], 7) + f('M33 -76H39V-92H33Z', ICE[0]) + f('M36 -93Q31 -100 36 -109Q41 -100 36 -93Z', GOLD) + dot(36, -100, 16, GOLD, 0.16);
const WAR = {
  army: {
    foot: { gait: 'march', body: walk20, legs: [[-6, -26, 26, 8, '#4a5a72'], [8, -26, 26, 8, '#36435a']] },
    flag: (s) => l('M0 0V-150', WOOD[1], 3.2) + f(`M0 -150Q24 ${-155 - s * 3} 50 ${-148 + s * 2}V${-108 + s * 2}Q24 ${-114 - s * 2} 0 -108Z`, ICE[1]) + at(25, -130 - s, 0.8, EYE), dust: '#ffffff' },
  stone: ({ pawn, part, drum, ring, M, V, pole, ball }) => [pawn(), part(0.28, M(0, 0.3, 0, 0, 0, 0, 1, 1.5, 1), 0, 0, Math.PI * 2, 0, 1.75), ...Array.from({ length: 9 }, (_, i) => ball(0.055, Math.cos(i * 0.698) * 0.27, 0.26, Math.sin(i * 0.698) * 0.27, 1)), ring(0.16, 0.035, M(0, 0.62, 0, Math.PI / 2, 0, 0), 1), part(0.185, M(-0.01, 0.82, 0), 1, 0, Math.PI * 2, 0, 1.35), drum(0.01, 0.13, 0.34, M(-0.16, 0.95, 0, 0, 0, 1.0), 1), ball(0.05, -0.31, 0.86, 0, 0), ball(0.06, 0.3, 0.5, 0.16, 0), ball(0.06, 0.32, 0.5, -0.1, 0), pole(V(0.31, 0.5, 0.16), V(0.31, 0.68, 0.16), 0.035), drum(0.002, 0.03, 0.09, M(0.31, 0.73, 0.16), 3)],
  mat: [[0.045, 0.055, 0.075], [0.19, 0.215, 0.255], [1, 0.76, 0.42], [0.05, 0.062, 0.085], 0.7], best: 'pbn',
  lines: ['They\'ve come out with their eyes shut. It isn\'t a trick. One\'s got one slipper.', 'I hit him, and he said, "Five more minutes."', 'It\'s snowed on us since breakfast. We\'ve lost the tent. We\'re in it, but we\'ve lost it.', 'They go round you, if you stand still. Then they go through you.', 'We\'ve been told not to wake them. It\'s bad luck, and also they\'re bigger than us.', 'Theirs said to ours, "Have you let the cat out?" Ours went to look.', 'Corporal Venn\'s nodded off. He\'s gone over to their side.', 'You can hear them breathing from here. It\'s all in time. It\'s lovely, really.', 'I\'ve been hugged, by the enemy, for an hour.', 'We attacked at two, when they were out. They came back at ten past.', 'I asked him to surrender, and he told me a very long story about a herring.', 'We\'re all yawning.', 'Their captain drew his sword. It was a spoon. He still won.', 'It\'s hard to be scared of someone who\'s holding a blanket. I\'m managing it.', 'One of them tucked me in.', 'They\'re marching round the hall in a circle. We\'ve joined the end.', 'The candles have gone out. It hasn\'t made any difference to them.', 'We\'re at the door. There\'s an old lady with a shovel. We\'ve all taken our boots off.', 'She\'s got the bell rope in her fist. A hundred and forty people have just turned over.', 'Somebody in there is dreaming about us. I hope we\'re all right.'],
};
const AIR = { n: 46, tones: ['#ffffff', '#eef5fa', '#d8e6ef'], born(p, w, h, first, rnd) { p.x = rnd(-0.05, 1.05) * w; p.y = first ? rnd(0, 1) * h : -10; p.v = rnd(9, 19); p.r = rnd(1.4, 3.4); p.a = rnd(0, 6); }, move(p, dt, wind, u) { p.y += p.v * p.z * u * dt; p.x += (Math.sin(p.t * 0.5 + p.a) * 5 + wind * 18) * u * dt; }, draw(g, p, u) { const r = p.r * u * (0.6 + p.z * 0.6); g.globalAlpha = 0.8; g.beginPath(); g.arc(p.x, p.y, r, 0, 6.3); g.arc(p.x + r * 0.9, p.y + r * 0.3, r * 0.7, 0, 6.3); g.arc(p.x - r * 0.7, p.y + r * 0.5, r * 0.6, 0, 6.3); g.fill(); } }; // big, wet, slow lumps of it
const call = (tone, k) => { for (let i = 0; i < 2; i++) { tone({ freq: 520, dur: 1.7, noise: true, gain: 0.02, delay: i * 3.4, slide: 1.5 }); tone({ freq: 640, dur: 1.5, noise: true, gain: 0.016, delay: i * 3.4 + 1.75, slide: 0.45 }); if (k > 0.4) tone({ freq: 68, dur: 1.2, type: 'sawtooth', gain: 0.006, delay: i * 3.4 + 0.25, slide: 1.15 }); } if (k > 0.85) tone({ freq: 196, dur: 2.4, type: 'sine', gain: 0.014, delay: 2.2 }); }; // a whole hall, breathing in, and out; and Uncle Per
const LAND = { name: 'Frostholt', queen: 'Queen Thyra Vann, the Sleeper', worlds: WORLDS, places: PLACES, seat: longhall, seatW: 128, home: 'the Long Hall', kind: 'slumber', props: PROPS, horizon: HORIZON, beyond, war: WAR, air: AIR, call };

return { LAND, STORY: FROSTHOLT };
})();

export const LAND21 = (() => {
// The twenty-first land: Wyndle, a workshop with a country round it. King Corbin, who makes soldiers so that nobody has to be one, and Number Forty, who writes home.

const OAK = ['#d3a870', '#a97c48', '#7a5530', '#523820'], RED = ['#b4453a', '#7d2d29'], BLUE = ['#46688a', '#2f4763'], BRASS = ['#e0b458', '#a77d33'], TEAL = ['#5d8a80', '#3e625b'], CREAM = ['#f2e7cf', '#cdbd98'], DARK = ['#2e2620', '#443528', '#5f4a37'], SKY = ['#9db7bd', '#c6d2c8', '#eadfc2'], GLOW = '#ffd486', INK = '#33291f';
const CORBIN = { skin: 3, hair: 'fringe', tint: 'brown', beard: 'goatee', specs: 1, eyes: 'tired', chest: ['apron', OAK.slice(1), BRASS] };
const WREN = { skin: 1, hair: 'updo', tint: 'grey', old: 1, soft: 1, chest: ['shirt', TEAL, CREAM] };
const DOT = { skin: 4, hair: 'afro', tint: 'black', soft: 1, chest: ['jerkin', TEAL, BRASS] };

const cog = (x, y, r, c = BRASS, n = 10, turn = 0) => { let d = ''; for (let i = 0; i < n; i++) for (const [q, k] of [[0, 1], [0.28, 1], [0.38, 0.8], [0.88, 0.8]]) { const a = ((i + q) / n) * 6.283 + turn; d += `${d ? 'L' : 'M'}${(x + Math.cos(a) * r * k).toFixed(1)} ${(y + Math.sin(a) * r * k).toFixed(1)}`; } return f(`${d}Z`, c[0]) + dot(x, y, r * 0.58, c[1]) + dot(x, y, r * 0.46, c[0]) + dot(x, y, r * 0.16, c[1]); };
const key = (x, y, s, r = 0, c = BRASS) => at(x, y, s, l('M0 0H16', c[1], 3.4) + `<circle cx="22" cy="-5" r="5" fill="none" stroke="${c[0]}" stroke-width="3.400"/><circle cx="22" cy="5" r="5" fill="none" stroke="${c[0]}" stroke-width="3.400"/>`, ` rotate(${r})`);
/** A wooden soldier, life size, as tall as a man. */
const wood = (x, y, s, { arm, arm2, flip, hold = '', tilt = 0, sit, no, still } = {}) => at(x, y, s, (sit ? l('M-3 -11L10 -12L11 0', BLUE[1], 5.6) + f('M7 -3H15V1H7Z', INK) : f('M-7 -14H-1.500V-1H-7ZM1.500 -14H7V-1H1.500Z', BLUE[0]) + f('M-8 -3H-1V1H-8ZM1 -3H8V1H1Z', INK)) + f('M-9 -13V-37H9V-13Z', RED[0]) + f('M4 -37H9V-13H4Z', RED[1]) + l('M-9 -36L9 -15M9 -36L-9 -15', CREAM[0], 1.8) + dot(0, -25.500, 2, BRASS[0]) + f('M-6 -51H6V-38H-6Z', OAK[0]) + f('M2.500 -51H6V-38H2.500Z', OAK[1]) + dot(-2.8, -46, 1, K) + dot(1.8, -46, 1, K) + dot(-4.200, -42.600, 1.4, '#d98a6a') + dot(4, -42.600, 1.4, '#c2765a') + l('M-2.400 -41h4', INK, 0.9) + l('M-3.4 -38.500h6.400', OAK[2], 0.8) + f('M-6.500 -50V-63H6.500V-50Z', K) + f('M-7.500 -52H7.500V-50H-7.500Z', BRASS[0]) + dot(0, -57, 1.8, BRASS[0]) + (no ? serif(no, 0, -18, 5, CREAM[0]) : '') + [arm || [12, -15], arm2 || [-12, -15]].map((a) => l(`M${a[0] < 0 ? -10 : 10} -35L${a[0]} ${a[1]}`, a[0] < 0 ? RED[0] : RED[1], 4.6) + dot(a[0], a[1], 2.6, OAK[0])).join('') + (still ? '' : key(-9, -26, 0.34, 180)) + (hold ? at((arm || [12, -15])[0], (arm || [12, -15])[1], 1, hold) : ''), `${flip ? ' scale(-1 1)' : ''} rotate(${tilt})`);
const chips = (w, h, n, seed = 5) => scatter(0, 0, w, h, n, seed, (R) => l(R() > 0.5 ? 'M-4 0Q-3 -4 0 -3T3 1' : 'M-3 1Q0 -5 3 -1Q4 3 1 2', R() > 0.4 ? CREAM[0] : OAK[0], 1.6), { turn: 180 });
const shop = (w, h, seed = 5) => bands(w, h, ['#4d3b2c', '#6b5139', '#8b6a48'], seed) + cog(w * 0.14, 26, 30, ['#5f4a37', '#443528'], 12) + cog(w * 0.14 + 46, 10, 19, ['#5f4a37', '#443528'], 9, 0.3) + (w > 200 ? cog(w * 0.86, 30, 38, ['#5f4a37', '#443528'], 14) + cog(w * 0.7, 8, 22, ['#5f4a37', '#443528'], 10, 0.2) : '');
const valley = (w, h, seed = 3, sky = SKY) => bands(w, h, sky, seed) + hill(w, h, h * 0.56, 40, '#7f9c92', seed) + pines(w, h * 0.7, Math.round(w / 16), '#4f7269', { seed, min: 16, max: 34 }) + hill(w, h, h * 0.72, 16, '#a9b58c', seed + 3) + pines(w, h * 0.84, Math.round(w / 34), '#3a5a53', { seed: seed + 5, min: 22, max: 44 }) + hill(w, h, h * 0.86, 10, '#c3bd90', seed + 1);
const night = (w, h, seed) => bands(w, h, ['#1f2430', '#33302f', '#4d4034'], seed);

/** The Works: gears, shutters and a clockwork chimney. k = 0 (one shed) … 1. lit = night: it folds its shutters. */
function works(k = 1, lit = false) {
  const g = lit ? GLOW : '#35506a', wn = (x, y, w = 9, h = 11) => box(x - w / 2, y - h, w, h, g) + l(`M${x} ${y - h}V${y}M${x - w / 2} ${y - h / 2}H${x + w / 2}`, OAK[3], 1) + (lit ? f(`M${x - w / 2 - 1} ${y - h}h${w * 0.36}v${h}h${-w * 0.36}Z`, TEAL[1]) : f(`M${x - w / 2 - 5} ${y - h - 1}h4.500v${h + 2}h-4.500ZM${x + w / 2 + 0.5} ${y - h - 1}h4.500v${h + 2}h-4.500Z`, TEAL[0]));
  let o = '<ellipse cx="0" cy="6" rx="112" ry="7" fill="#33291f" opacity=".32"/>';
  if (k > 0.55) o += f('M46 4V-58H104V4Z', OAK[0]) + f('M88 -58H104V4H88Z', OAK[1]) + f('M40 -56L58 -84L72 -62L86 -88L110 -56Z', RED[0]) + f('M86 -88L110 -56H92Z', RED[1]) + l('M46 -30H104M60 -58V4M88 -58V4', OAK[2], 2) + wn(74, -38) + wn(96, -38, 7) + wn(74, -8) + wn(96, -8, 7);
  if (k > 0.25) o += f('M-98 4V-48H-40V4Z', OAK[1]) + f('M-98 4V-48H-86V4Z', OAK[0]) + f('M-104 -46L-70 -80L-34 -46Z', TEAL[0]) + f('M-70 -80L-34 -46H-56Z', TEAL[1]) + l('M-98 -22H-40M-70 -48V4', OAK[2], 2) + wn(-84, -28) + wn(-54, -28) + wn(-84, -4, 9, 10) + cog(-54, -4, 11, BRASS, 9);
  o += f('M-34 4V-70H34V4Z', OAK[0]) + f('M14 -70H34V4H14Z', OAK[1]) + l('M-34 -36H34M-34 -70L-12 -36M34 -70L12 -36', OAK[2], 2.2) + f('M-42 -68L-28 -98H28L42 -68Z', RED[0]) + f('M8 -98H28L42 -68H16Z', RED[1]) + f('M-15 4V-24Q0 -32 15 -24V4Z', OAK[3]) + (lit ? f('M-12 4V-22Q0 -28 12 -22V4Z', '#6b4c30') + l('M-6 4V-24M0 4V-26M6 4V-24', OAK[3], 1.2) : f('M-12 4V-22Q0 -28 12 -22V4Z', '#241a12') + wood(0, 4, 0.42, { still: 1 })) + cog(-24, -50, 9, BRASS, 8, 0.2) + cog(24, -52, 11, BRASS, 9) + cog(0, -54, 14, BRASS, 11, 0.1);
  if (k > 0.4) o += f('M-14 -96V-132H14V-96Z', OAK[0]) + f('M6 -132H14V-96H6Z', OAK[1]) + f('M-20 -130L0 -156L20 -130Z', TEAL[0]) + f('M0 -156L20 -130H8Z', TEAL[1]) + dot(0, -114, 11, CREAM[0]) + l('M0 -114V-122M0 -114L6 -111', INK, 1.8) + key(0, -156, 0.6, -90) + key(-14, -112, 0.7, 180);
  if (k > 0.75) o += box(56, -112, 11, 36, OAK[2]) + box(53, -115, 17, 5, BRASS[1]) + scatter(56, -150, 40, 34, 8, 6, () => l('M-3 0Q0 -4 3 1', CREAM[0], 1.6), { turn: 120 }) + l('M-70 -80V-108', OAK[3], 2) + f('M-70 -108Q-56 -113 -42 -107V-88Q-56 -94 -70 -88Z', CREAM[0]) + key(-65, -98, 0.55) + l('M34 -44H46M-34 -40H-40', BRASS[1], 4) + cog(40, -40, 10, BRASS, 8);
  return at(0, 0, 0.84, o);
}

const WYNDLE = (panel) => {
  const W = 360, H = 200, h2 = 172, wide = (...p) => panel(W, ...p), half = (...p) => panel(h2, ...p);
  const letter = (lines, x, y, w, r) => sheet(x, y, w, 26 + lines.length * 15, lines, { r, size: 12, gap: 15, ink: INK });
  return [
    { id: '21-open', at: 20001, title: 'Wyndle', opening: true, page: [
      { cap: 'It looked like snow, but it was shavings. It smelled of glue and pine trees. All of the shutters opened at once, and something in the roof went cuckoo.', draw: () => wide(valley(W, H, 3), at(224, 158, 0.86, works(1)), king(84, 184, 1.2), chips(W, H, 34)) },
      { cap: 'The army came out in twos. They were very smart. It took him a minute to see what was the matter with them. They didn\'t blink.', draw: () => wide(valley(W, H, 5), [0, 1, 2, 3, 4, 5].map((i) => wood(60 + i * 48, 158 + (i % 2) * 18, 1.6, { arm: i % 2 ? [15, -40] : null })).join(''), chips(W, H, 20, 6)) },
      { half: 1, say: 'Good morning, sir. I\'m to run you through. I\'m sorry. It\'s just that it\'s on the list.', who: 'Number Forty', draw: () => half(valley(h2, H, 6), wood(86, 270, 4.2, { no: '40' })) },
      { half: 1, say: 'Can we do it after lunch?', who: 'Bram', draw: () => half(valley(h2, H, 7), bust(11, 'think', 8, 30, 156)) }] },
    { id: '21-why', at: 20200, title: 'What they\'re for', page: [
      { half: 1, say: 'Mind the glue. Mind that. That\'s a knee.', who: 'King Corbin', draw: () => half(shop(h2, H, 11), face(CORBIN, 8, 32, 156)) },
      { cap: 'There were rows and rows of them, hanging up by their collars. Some of them hadn\'t got faces yet. He was painting the eyelashes on. He used one hair.', draw: () => wide(shop(W, H, 12), l('M0 40H360', OAK[3], 5), [30, 74, 118, 162].map((x, i) => l(`M${x} 40V58`, INK, 1.6) + wood(x, 158, 1.55, { still: 1, tilt: i % 2 ? 2 : -2 })).join(''), box(214, 150, 146, 54, OAK[2]) + box(210, 146, 154, 7, OAK[1]), man(298, 170, 2, { flip: 1, skin: '#c98f66', c: OAK.slice(1), hair: '#5a4030', beard: '#5a4030', arm: [18, -40], hold: l('M0 0L9 -3', BRASS[1], 1.6) }), f('M232 146V96H258V146Z', OAK[0]) + f('M250 96H258V146H250Z', OAK[1]) + dot(240, 114, 2, K) + dot(250, 114, 2, K) + l('M240 128h9', INK, 1.4) + box(268, 134, 9, 12, RED[0]) + box(280, 136, 9, 10, BLUE[0])) },
      { half: 1, say: 'We lost six hundred lads at the ford. I was twelve. I\'d made them all a whistle.', who: 'King Corbin', draw: () => half(shop(h2, H, 13), face(CORBIN, 8, 32, 156, 1)) },
      { half: 1, cap: 'There was a shelf of whistles. They\'d been sent back.', draw: () => half(night(h2, H, 14), glow(86, 70, 90), [70, 116, 162].map((y, r) => box(8, y, 156, 5, OAK[2]) + Array.from({ length: 8 }, (_, i) => at(20 + i * 19, y - 3, 0.9, f('M-7 0V-5H8V-9H11V0Z', [OAK[0], OAK[1], CREAM[1]][(i + r) % 3]) + box(-3, -5, 4, 2, K), ` rotate(${(i * 7 + r * 5) % 11 - 5})`)).join('')).join('')) },
      { half: 1, say: 'So now they can break as many as they like, and I\'ve got a drawer full of arms. Nobody gets a knock on the door.', who: 'King Corbin', draw: () => half(shop(h2, H, 15), face({ ...CORBIN, brow: 'hard' }, 8, 32, 156)) }] },
    { id: '21-no', at: 20400, title: 'A small problem', page: [
      { cap: 'That afternoon he told them to charge. They all leaned forward. Then they all leaned back again. There was a sort of cough, but it was only a hinge.', draw: () => wide(valley(W, H, 21), [0, 1, 2, 3, 4].map((i) => wood(150 + i * 44, 176 + (i % 2) * 10, 1.6, { tilt: -9, flip: 1 })).join(''), man(60, 180, 1.7, { skin: '#c98f66', c: OAK.slice(1), hair: '#5a4030', beard: '#5a4030', arm: [20, -46] }), chips(W, H, 16, 9)) },
      { half: 1, say: 'We\'ve had a talk, sir. We\'d rather not. It isn\'t the falling down. It\'s that he\'s got a nice face.', who: 'Number Forty', draw: () => half(shop(h2, H, 22), wood(86, 270, 4.2, { no: '40', tilt: 3 })) },
      { half: 1, say: 'They can\'t rather. I didn\'t put a rather in.', who: 'King Corbin', draw: () => half(shop(h2, H, 23), face({ ...CORBIN, eyes: 'wide' }, 8, 32, 156)) },
      { half: 1, say: 'It started in the spring. Forty asked me how you spell "dear".', who: 'Dot, who does hinges', draw: () => half(shop(h2, H, 24), face(DOT, 8, 32, 156)) },
      { half: 1, cap: 'She took them to where he slept. It was a cupboard. He\'d put a curtain up.', draw: () => half(night(h2, H, 25), f('M40 22H132V192H40Z', OAK[1]) + box(48, 30, 76, 156, '#2a1f16') + glow(86, 80, 40), f('M48 30Q66 36 62 90Q60 140 66 186H48Z', '#8c6b7a') + l('M48 32H124', BRASS[1], 3) + `<path d="M88 124h34v4h-34z" fill="${OAK[2]}"/>` + at(104, 124, 0.5, candle(1)) + sheet(100, 156, 32, 20, [], { r: -6 }) + serif('40', 86, 20, 13, CREAM[0])) }] },
    { id: '21-post', at: 20600, title: 'Letters home', page: [
      { cap: 'There was a bundle, tied up with string. He\'d kept a copy of every one.', draw: () => wide(bands(W, H, ['#6b5139', '#5b4430', '#4b3828'], 31), glow(180, 100, 130), letter(['Dear Mum,', 'I am well. I have been', 'oiled. Today a man hit me', 'with a stick, and we both', 'said sorry. It is pine here.'], 108, 86, 170, -4), letter(['Dear Mum,', 'I dont know if I have', 'one of you. I thought', 'I would ask.', 'Yours, 40'], 262, 112, 146, 5)) },
      { half: 1, say: 'He just puts "Mum, Wyndle" on the front.', who: 'Dot', draw: () => half(shop(h2, H, 32), face(DOT, 8, 32, 156, 1)) },
      { half: 1, say: 'So where do they go?', who: 'Bram', draw: () => half(shop(h2, H, 33), bust(11, 'think', 8, 30, 156)) },
      { half: 1, cap: 'She pulled the bundle over. There was another one underneath it. It wasn\'t the same handwriting.', draw: () => half(bands(h2, H, ['#6b5139', '#5b4430', '#4b3828'], 34), glow(86, 100, 90), at(76, 76, 0.95, envelope(RED[0]), ' rotate(-8)'), at(96, 130, 0.95, envelope(TEAL[1]), ' rotate(6)')) },
      { half: 1, cap: '"My dear Forty. Thank you for yours. I\'m glad they\'re oiling you. It\'s got cold here, so do up your collar. I\'ve got a pie on."', draw: () => half(bands(h2, H, ['#6b5139', '#5b4430', '#4b3828'], 35), sheet(86, 98, 140, 160, [], { r: 2 }), at(86, 98, 1, l(Array.from({ length: 8 }, (_, i) => `M-56 ${-50 + i * 14}q6 -5 12 0t12 0t12 0t12 0t12 0${i % 3 === 1 ? '' : 't12 0t12 0'}${i === 7 ? '' : 't12 0'}`).join(''), INK, 1.3, 0.75) + serif('My dear Forty,', -14, -62, 14, INK, ' font-style="italic"'), ' rotate(2)')) }] },
    { id: '21-wren', at: 20800, title: 'Mrs Wren', page: [
      { cap: 'It was the last house up the valley. There was a coat behind the door that hadn\'t been moved in forty years.', draw: () => wide(valley(W, H, 41, ['#6f6d80', '#b0929a', '#e8bf9a']), f('M206 176V108H296V176Z', CREAM[0]) + f('M272 108H296V176H272Z', CREAM[1]) + f('M196 112L250 68L306 112Z', RED[1]) + box(226, 134, 18, 42, OAK[3]) + box(256, 128, 18, 16, GLOW) + l('M265 128V144M256 136H274', OAK[2], 1.4) + box(278, 66, 10, 24, OAK[2]) + l('M283 62Q276 50 286 42T284 20', '#fff', 6, 0.4), king(150, 182, 1.4), man(108, 186, 1.5, { skin: '#c98f66', c: OAK.slice(1), hair: '#5a4030', beard: '#5a4030' })) },
      { half: 1, say: 'The postman didn\'t know what to do with it. And I\'m a mum. So he gave it to me.', who: 'Mrs Wren', draw: () => half(night(h2, H, 42), glow(86, 90, 90), face(WREN, 8, 32, 156)) },
      { half: 1, cap: 'There was a whistle on the shelf. It was the only one that hadn\'t been sent back.', draw: () => half(night(h2, H, 43), glow(86, 96, 80), box(16, 122, 140, 7, OAK[2]), at(86, 118, 3.4, f('M-10 0V-7H9V-12H13V0Z', OAK[0]) + f('M-10 -2.500H13V0H-10Z', OAK[1]) + box(-4, -7, 5, 3, K) + l('M-10 -3.500Q-18 2 -14 8', RED[0], 1)), serif('TOM', 80, 114, 9, OAK[3], ' font-weight="700"')) },
      { half: 1, cap: 'The king looked at that for a long time. He\'d carved the name on it himself. He hadn\'t been very good at M.', draw: () => half(night(h2, H, 44), glow(86, 90, 90), face({ ...CORBIN, eyes: 'tired' }, 8, 32, 156)) },
      { half: 1, say: 'I know that he\'s made of wood, love. I\'m not silly. He writes every week. My own never did.', who: 'Mrs Wren', draw: () => half(night(h2, H, 45), glow(86, 90, 90), face(WREN, 8, 32, 156, 1)) }] },
    { id: '21-tea', at: 21000, title: 'Leave', page: [
      { cap: 'He gave them all the Sunday off. They didn\'t know what you did with one, so they stood in a field and faced different ways. They said that it was very good.', draw: () => wide(valley(W, H, 51), [[60, 176, 0], [112, 160, 1], [164, 184, 0], [214, 164, 1], [262, 182, 1], [312, 162, 0]].map(([x, y, v], i) => wood(x, y, 1.5, { flip: v, tilt: i === 2 ? 0 : 0, sit: i === 4, arm: i === 1 ? [16, -44] : null, hold: i === 1 ? l('M0 2V-8', '#5c7a4a', 1.4) + dot(0, -10, 3, '#e8c86a') : '' })).join('')) },
      { cap: 'Forty went up the valley in a clean collar. He couldn\'t eat the pie, but he held it. He said that it was warm.', draw: () => wide(night(W, H, 52), glow(180, 90, 130), at(196, 146, 1, table(150, 0, [OAK[1], OAK[2]])), wood(118, 190, 1.9, { sit: 1, arm: [22, -30], no: '40' }), at(166, 130, 1, f('M-22 0Q0 10 22 0L18 -8H-18Z', OAK[2]) + f('M-20 -7Q0 -22 20 -7Z', '#e0b070') + l('M-8 -11l4 3M2 -13l3 4M10 -10l3 2', OAK[2], 1.4) + l('M-6 -20q4 -6 0 -12M6 -20q4 -6 0 -12', '#fff', 1.8, 0.6)), man(276, 192, 1.9, { sit: 1, flip: 1, skin: '#e6bd9c', c: TEAL, hair: '#a9a59c', arm: [16, -32] }), at(196, 146, 0.9, candle(1)), f('M318 60H346V130H318Z', '#5a5f6e') + f('M336 60H346V130H336Z', '#444857') + l('M314 58H350', OAK[1], 4)) },
      { half: 1, say: 'I shan\'t put it right, whatever it is. I think that it might have been the best thing I ever did, and I did it by leaving something out.', who: 'King Corbin', draw: () => half(shop(h2, H, 53), face({ ...CORBIN, eyes: undefined }, 8, 32, 156)) },
      { half: 1, cap: 'He was making a whistle. It had 40 on it.', draw: () => half(shop(h2, H, 54), f('M-4 204L8 146Q30 126 60 128L84 134L88 150L60 158L44 204Z', '#c98f66') + f('M176 204L168 150Q150 128 126 132L112 142L122 156L140 162L146 204Z', '#c98f66'), at(94, 142, 2.6, f('M-10 0V-7H9V-12H13V0Z', OAK[0]) + f('M-10 -2.500H13V0H-10Z', OAK[1]) + box(-4, -7, 5, 3, K)), serif('40', 90, 136, 10, OAK[3], ' font-weight="700"'), l('M124 138L112 118', '#a7adb0', 4) + scatter(60, 150, 60, 30, 6, 4, () => l('M-3 0Q0 -4 3 1', CREAM[0], 1.6), { turn: 120 })) },
      { move: 1, say: 'It was in the box with my first knife. The little one steps out, and has a go at the middle. I\'ve always liked that. There\'s nothing that small that\'s only wood.', who: 'King Corbin', draw: () => wide(shop(W, H, 55), face({ ...CORBIN, eyes: undefined }, 6, 26, 142), sheet(262, 104, 168, 114, [], { r: -4 }), at(262, 104, 1, serif('10... c5', 0, 10, 38, INK, ' font-weight="700"') + cog(-58, -36, 9, [CREAM[1], CREAM[0]], 9) + cog(62, 38, 13, [CREAM[1], CREAM[0]], 10), ' rotate(-4)')) }] },
  ];
};

const WORLDS = lights('gears', [['#b98f5a', '#7a5a35'], ['#3a3028', '#231d1a']], [
  ['wound', false, [92, 60, 15, '#fff3cf'], ['#8fb0b8', '#c0d2c6', '#efe4c0'], ['#86a598', '#6b8a7e'], ['#cdbf86', '#a9a06a', '#7d7c50', '#5a5b3c']],
  ['shavings', false, [260, 48, 15, '#ffffff'], ['#a5b7b8', '#cfd6cb', '#ece6d0'], ['#9db0a4', '#7f968a'], ['#dcc99c', '#bca676', '#8f7d56', '#685a3e']],
  ['varnish', false, [310, 122, 20, '#ffca7a'], ['#8a7a72', '#d09a68', '#f2c986'], ['#94805c', '#786648'], ['#d9a860', '#b38344', '#865f32', '#5f4425']],
  ['letters', false, [70, 134, 20, '#ffd9b0'], ['#5f5c74', '#a78490', '#e6b896'], ['#7d7a78', '#625f62'], ['#ab9272', '#8a7259', '#665343', '#483b31']],
  ['folded', true, [230, 56, 14, '#f2e6c8'], ['#161a24', '#2b2c33', '#4a4038'], ['#2f3b3a', '#232c2c'], ['#57493a', '#43382e', '#302823', '#211c19']],
]);
const pine21 = `<path d="M-2.500 0V-10H3V0Z" fill="#523820"/><path d="M-13 -8L0 -34L13 -8Z" fill="#5d8a80"/><path d="M0 -34L13 -8H3Q6 -20 0 -34Z" fill="#3e625b"/><path d="M-10 -22L0 -46L10 -22Z" fill="#5d8a80"/><path d="M0 -46L10 -22H3Z" fill="#3e625b"/>`;
const crate = `<path d="M-16 0V-20H16V0Z" fill="#a97c48"/><path d="M8 -20H16V0H8Z" fill="#7a5530"/><path d="M-16 -14H16M-16 -6H16" stroke="#523820" stroke-width="1.400"/><path d="M-9 -20Q-10 -34 -3 -34Q2 -34 0 -20ZM3 -20L6 -36L12 -34L9 -20Z" fill="#b4453a"/><circle cx="-4" cy="-36" r="3" fill="#d3a870"/><circle cx="9.500" cy="-37" r="3" fill="#d3a870"/>`;
const gear21 = `<path d="M-18 0Q-20 -12 -12 -19L-13 -24L-8 -26L-5 -22Q0 -23 5 -22L8 -26L13 -24L12 -19Q20 -12 18 0Z" fill="#e0b458"/><path d="M5 -22L8 -26L13 -24L12 -19Q20 -12 18 0H9Q12 -14 5 -22Z" fill="#a77d33"/><path d="M-7 0Q-7 -9 0 -9Q7 -9 7 0Z" fill="#523820"/>`;
const keyprop = `<path d="M-2 0V-22H3V0Z" fill="#a77d33"/><g fill="none" stroke="#e0b458" stroke-width="4.500"><circle cx="-7" cy="-29" r="6.500"/><circle cx="8" cy="-29" r="6.500"/></g>`;
const post = `<path d="M-2 0V-22H2V0Z" fill="#523820"/><path d="M-11 -22V-34Q-11 -40 0 -40Q11 -40 11 -34V-22Z" fill="#b4453a"/><path d="M5 -39Q11 -39 11 -34V-22H5Z" fill="#7d2d29"/><path d="M-7 -32H7V-29.500H-7Z" fill="#33291f"/><path d="M-3 -34L8 -37L10 -30L-1 -28Z" fill="#f2e7cf"/>`;
const guard = `<path d="M-6 -11H-1V0H-6ZM1 -11H6V0H1Z" fill="#46688a"/><path d="M-8 -10V-30H8V-10Z" fill="#b4453a"/><path d="M3 -30H8V-10H3Z" fill="#7d2d29"/><path d="M-8 -29L8 -12M8 -29L-8 -12" stroke="#f2e7cf" stroke-width="1.600"/><path d="M-5 -42H5V-30H-5Z" fill="#d3a870"/><path d="M-6 -41V-53H6V-41Z" fill="#17191e"/><path d="M-6.500 -43H6.500V-41H-6.500Z" fill="#e0b458"/><circle cx="-2" cy="-37" r=".9" fill="#17191e"/><circle cx="2.500" cy="-37" r=".9" fill="#17191e"/><path d="M-10 -28V-14M10 -28V-14" stroke="#7d2d29" stroke-width="3.600" stroke-linecap="round"/>`;
const PROPS = [[prop(13, pine21), 14, 48, 13], [prop(17, crate), 18, 40, 4], [prop(17, gear21), 19, 28, 4], [prop(11, guard), 13, 54, 3], [prop(11, keyprop), 15, 38, 2], [prop(11, post), 13, 42, 2]];
const HORIZON = 'M-10 230V96L30 60L70 104L112 50L146 100L178 142L210 146L240 108L276 40L318 96L350 62L410 110V240H-10Z';
const beyond = (a, b) => `<path d="M-10 170Q90 140 190 160T410 150V200H-10Z" fill="${b}" opacity=".5"/><g fill="${a}" opacity=".8">${[14, 34, 52, 78, 98, 122, 252, 274, 300, 322, 346, 372].map((x, i) => `<path d="M${x - 8} ${152 + (i % 3) * 5}L${x} ${122 + (i % 4) * 5}L${x + 8} ${152 + (i % 3) * 5}Z"/>`).join('')}</g><g fill="none" stroke="${a}" stroke-width="5" opacity=".35"><circle cx="276" cy="92" r="20" stroke-dasharray="7 4"/><circle cx="238" cy="118" r="13" stroke-dasharray="6 4"/></g>`;
const PLACES = places(`
Shutter Street | They all open at six. It's like being clapped.
Curl of Pine | It's got a whole day wound up in it.
Mind the Glue | You've stood in it, haven't you?
Left Knees | There's a drawer for right knees. It's lost.
The Cuckoo | It's a bit early. It's always a bit early.
Twenty Turns | He does it himself, every morning. It takes until ten.
In Twos | They hold hands if there isn't an officer about.
No Blinking | It's nothing personal.
The List | You're on it, just under "sweep up".
One Hair | It's for the eyelashes.
Faceless Row | Pick a nice one for them.
Red Paint | There's more of it on the floor than on the army.
Brass Buttons | Forty to a tin.
The Long Bench | Every king of Wyndle has cut his thumb here.
Whistle Shelf | You could blow one, but nobody does.
The Ford | It's only up to your ankles. It was, that day, too.
Six Hundred | He knows all of the names.
A Drawer Full of Arms | One of them's waving.
The Creak | That was somebody thinking.
Dot's Oilcan | She says it's for hinges. She does chins.
We'd Rather Not | It was ever so politely put.
The Lean | They got about that far.
A Nice Face | It's what did it.
Spelling Lesson | D, E, A, R.
Number Forty's Cupboard | Wipe your feet. He does.
A Curtain | It's got ducks on.
Dear Mum | He crossed it out twice before that.
Bundle and String | He's kept the string as well.
Posted | He waited by the box, in case.
The Postman's Trouble | He walked up and down with it for an hour.
The Second Handwriting | It leans a bit. It's kind.
Do Up Your Collar | He has. Look.
Up the Valley | It's the last house.
Coat Behind the Door | It still fits the hook.
Tom's Whistle | You can blow this one. She doesn't mind.
A Bad M | He was twelve.
Every Week | She reads them to the cat.
Sunday Off | What do you do with your hands?
Different Ways | That one's found a cow.
A Field Full of Soldiers | There's nobody winning. It's lovely.
The Daisy | He asked it first.
Clean Collar | Dot starched it.
It's Warm | He held it until it went cold, and then he held it for a bit more.
Wound Down | He's only asleep. She put a blanket on him.
Her Key | It's on her mantelpiece now.
Leaving Something Out | He's still looking for what it was.
The Little Whistle | It's got a number on, and it's a good one.
Music Box Gate | It's flat on the fourth note. They like it like that.
The Shutters Close | One, two, three, and there goes the kitchen.
The Works | It ticks a bit when it's pleased to see you.`);

const toy = f('M-15 -34V-80H16V-34Z', RED[0]) + f('M7 -80H16V-34H7Z', RED[1]) + l('M-15 -78L16 -38M16 -78L-15 -38', CREAM[0], 3.4) + dot(0.5, -58, 4, BRASS[0]) + l('M-15 -36H16', CREAM[0], 3) + f('M-9 -103H11V-81H-9Z', OAK[0]) + f('M5 -103H11V-81H5Z', OAK[1]) + dot(5, -95, 1.7, K) + dot(1, -88, 2.4, '#d98a6a') + l('M5 -86h5', INK, 1.5) + f('M-11 -101V-124H13V-101Z', K) + f('M-12 -104H14V-100H-12Z', BRASS[0]) + dot(6, -113, 3, BRASS[0]) + f('M-1 -124Q-4 -136 1 -140Q6 -136 3 -124Z', RED[0]) + l('M-13 -76L-10 -48', RED[1], 7) + l('M14 -76L26 -60', RED[1], 7) + dot(27, -58, 4.4, OAK[0]) + l('M28 -34V-120', OAK[2], 3.4) + f('M28 -138L33 -120H23Z', '#c9ced0') + key(-15, -58, 0.8, 180);
const WAR = {
  army: {
    foot: { gait: 'march', body: toy, legs: [[-6, -34, 34, 9, BLUE[0]], [8, -34, 34, 9, BLUE[1]]] },
    flag: (s) => l('M0 0V-150', OAK[2], 3.4) + f(`M0 -150Q24 ${-157 - s * 4} 52 ${-149 + s * 3}V${-107 + s * 3}Q24 ${-115 - s * 3} 0 -108Z`, CREAM[0]) + key(9, -130 - s, 1.15), dust: '#e6d3a4' },
  stone: ({ box, drum, ring, M, V, pole, ball, part }) => [drum(0.25, 0.29, 0.07, M(0, 0.035, 0), 0), drum(0.07, 0.075, 0.4, M(0, 0.26, 0.09), 0), drum(0.07, 0.075, 0.4, M(0, 0.26, -0.09), 0), drum(0.17, 0.2, 0.42, M(0, 0.66, 0), 1), ring(0.195, 0.02, M(0, 0.52, 0, Math.PI / 2, 0, 0), 0), box(0.02, 0.5, 0.045, M(0.175, 0.67, 0, 0.62, 0, 0), 0), box(0.02, 0.5, 0.045, M(0.175, 0.67, 0, -0.62, 0, 0), 0), part(0.075, M(0, 0.83, 0.2), 1), part(0.075, M(0, 0.83, -0.2), 1), drum(0.05, 0.045, 0.32, M(0, 0.67, -0.23), 1), drum(0.05, 0.045, 0.3, M(0.09, 0.7, 0.23, 0, 0, 0.7), 1), drum(0.105, 0.105, 0.19, M(0, 0.98, 0), 0), drum(0.135, 0.12, 0.26, M(0, 1.2, 0), 2), ring(0.125, 0.018, M(0, 1.09, 0, Math.PI / 2, 0, 0), 1), ball(0.045, 0, 1.37, 0, 1), pole(V(0.21, 0.05, 0.24), V(0.21, 1.4, 0.24), 0.018), drum(0.001, 0.045, 0.18, M(0.21, 1.48, 0.24), 0), pole(V(-0.18, 0.7, 0), V(-0.34, 0.7, 0), 0.02), ring(0.055, 0.02, M(-0.38, 0.76, 0), 1), ring(0.055, 0.02, M(-0.38, 0.64, 0), 1)],
  mat: [[0.07, 0.042, 0.022], [0.235, 0.15, 0.082], [1, 0.76, 0.36], [0.058, 0.044, 0.03], 0.5], best: 'rnp',
  lines: ['They come out in twos. You can hear them ticking.', 'I knocked an arm off, and he picked it up, and he thanked me.', 'It\'s snowing sawdust. We\'re all sneezing. They aren\'t.', 'One of them has run down in the middle of the field. Our lads have wound him up. Force of habit.', 'They salute before they hit you.', 'I looked him right in the eye. It wanted another coat.', 'Venn has lost a tooth. They\'ve made him a new one, out of pear.', 'They don\'t get tired, but they do get stiff when it rains.', 'We\'ve taken a prisoner. He\'s sweeping up.', 'Their front rank asked our front rank if it had a mum.', 'We hid behind some trees. They were very interested in the trees.', 'I had him on the ground, and he said, "That\'s quite all right."', 'Somebody\'s changed their tune over. It\'s a waltz. The charge was very graceful.', 'They stopped at noon. All of them. The king was having his dinner, and he\'d got the key.', 'There\'s one who won\'t hit anybody. He\'s holding everybody\'s coats.', 'They\'ve sent us a letter. It says "Dear Enemy", and then it\'s mostly about pine.', 'The shutters came down when we got to the door. Then a small one opened, and it was the cuckoo.', 'We\'ve got in. There\'s about four thousand of them, and they all turned round, and one of them waved.', 'They\'re at the stairs, and they\'re leaning. I think they\'re making up their minds.', 'He\'s in front of them with his arms out. He\'s telling us to hit him instead.'],
};
const AIR = { n: 26, tones: ['#f0dcae', '#d9b273', '#fff3d6'], birds: true, born(p, w, h, first, rnd) { p.x = rnd(-0.05, 1.05) * w; p.y = first ? rnd(0, 1) * h : -10; p.v = rnd(12, 24); p.a = rnd(0, 6); p.s = rnd(-1.6, 1.6); }, move(p, dt, wind, u) { p.y += p.v * p.z * u * dt; p.x += (Math.sin(p.t * 1.1 + p.a) * 16 + wind * 34) * u * dt; p.a += p.s * dt; }, draw(g, p, u) { g.save(); g.translate(p.x, p.y); g.rotate(p.a); g.globalAlpha = 0.8; g.lineWidth = 1.3 * u; g.beginPath(); const r = 2.6 * u * p.z; g.arc(0, 0, r, 0, 4.4); g.arc(r * 0.35, 0, r * 0.5, 4.4, 7.4); g.stroke(); g.restore(); } }; // curls of pine
const call = (tone, k) => { const tune = [659, 784, 880, 1010, 880, 784, 659, 523]; tune.forEach((q, i) => { const d = i * 0.24 + (i === 3 ? 0.03 : 0); tone({ freq: q, dur: 0.7, type: 'sine', gain: 0.014, delay: d }); tone({ freq: q * 4.02, dur: 0.12, type: 'sine', gain: 0.004, delay: d }); }); for (let i = 0; i < 6; i++) tone({ freq: i % 2 ? 2100 : 2700, dur: 0.015, type: 'square', gain: 0.004, delay: i * 0.36 }); if (k > 0.75) { tone({ freq: 740, dur: 0.2, type: 'sine', gain: 0.018, delay: 2.3 }); tone({ freq: 587, dur: 0.3, type: 'sine', gain: 0.018, delay: 2.56 }); } }; // a music box, flat on the fourth note; ticking; and now and then the cuckoo
const LAND = { name: 'Wyndle', queen: 'King Corbin Lathe, the Toymaker', worlds: WORLDS, places: PLACES, seat: works, seatW: 116, home: 'the Works', kind: 'gears', props: PROPS, horizon: HORIZON, beyond, war: WAR, air: AIR, call };

return { LAND, STORY: WYNDLE };
})();

export const LAND22 = (() => {
// The twenty-second land: Eddermark, which floats, and where nobody has come back from their day out. Queen Bertil, an empty raft, and a very badly kept secret.

const TEAL = ['#4f8a8b', '#35676b', '#22474e', '#142c34'], LOG = ['#a98560', '#7e5f43', '#5a4330', '#3b2c21'], ROPE = ['#d8c08e', '#a28755'], MOSS = ['#7f9466', '#566a49'], RUST = ['#b8653f', '#81432b'], CREAM = ['#efe5cc', '#c8b993'], SKY = ['#5e737a', '#87999a', '#b6bfb4'], GLOW = '#ffd88f', INK = '#1f3036';
const BERTIL = { skin: 1, hair: 'braid', tint: 'red', round: 1, brow: 'hard', chest: ['jerkin', TEAL, ROPE] };
const SVEN = { skin: 3, hair: 'short', tint: 'grey', beard: 'full', old: 1, head: ['straw', ROPE, LOG], chest: ['shirt', RUST, ROPE] };
const MILO = { skin: 1, hair: 'curly', tint: 'fair', young: 1, eyes: 'wide', chest: ['patched', TEAL, RUST] };

const ringlet = (x, y, r, o = 0.55) => `<ellipse cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" rx="${r.toFixed(1)}" ry="${(r * 0.3).toFixed(1)}" fill="none" stroke="#cfe3df" stroke-width="1.100" opacity="${o}"/>`;
const rings = (x, y, w, h, n, seed = 4) => { const R = rng(seed); return Array.from({ length: n }, () => { const X = x + R() * w, Y = y + R() * h, r = 5 + R() * 12; return ringlet(X, Y, r) + (R() > 0.4 ? ringlet(X, Y, r * 0.5, 0.75) : ''); }).join(''); };
/** Black water up to its knees in pine trees. */
const flood = (w, h, seed = 3, sky = SKY, top = 0.56) => bands(w, h, sky, seed) + pines(w, h * (top + 0.02), Math.round(w / 13), '#4b6663', { seed, min: 26, max: 62 }) + f(`M-4 ${h * top}H${w + 4}V${h + 4}H-4Z`, TEAL[2]) + f(`M-4 ${h * (top + 0.1)}Q${w * 0.3} ${h * (top + 0.07)} ${w * 0.6} ${h * (top + 0.11)}T${w + 4} ${h * (top + 0.09)}V${h + 4}H-4Z`, TEAL[3]) + pines(w, h * (top + 0.14), Math.round(w / 60) + 1, '#27413f', { seed: seed + 6, min: 60, max: 96 }) + rings(0, h * (top + 0.1), w, h * (0.86 - top), Math.round(w / 16), seed);
/** A raft: n logs seen from the side and a bit above. */
const raft = (x, y, s, n = 7) => at(x, y, s, `<ellipse cx="0" cy="8" rx="${n * 8 + 6}" ry="6" fill="#0b1b21" opacity=".5"/>` + f(`M${-n * 7} -7H${n * 7}L${n * 8} 2H${-n * 8}Z`, LOG[0]) + l(Array.from({ length: n - 1 }, (_, i) => `M${-n * 7 + (i + 1) * 14} -7L${(-n * 8 + (i + 1) * 16)} 2`).join(''), LOG[2], 1.1) + Array.from({ length: n }, (_, i) => dot(-n * 8 + 8 + i * 16, 4, 7.6, LOG[1]) + dot(-n * 8 + 8 + i * 16, 4, 5.2, LOG[0]) + dot(-n * 8 + 8 + i * 16, 4, 2.2, LOG[2])).join('') + l(`M${-n * 7 + 9} -8L${-n * 8 + 13} 10M${n * 7 - 9} -8L${n * 8 - 13} 10`, ROPE[0], 3));
const knot = (x, y, s, c = ROPE) => at(x, y, s, l('M-30 8Q-16 8 -8 0T8 -10Q20 -12 18 0T4 10Q-6 10 -8 0T0 -14', c[1], 8) + l('M30 -8Q16 -8 8 0T-8 10Q-20 12 -18 0T-4 -10Q6 -10 8 0T0 14', c[1], 8) + l('M-30 8Q-16 8 -8 0T8 -10Q20 -12 18 0T4 10Q-6 10 -8 0T0 -14', c[0], 5) + l('M30 -8Q16 -8 8 0T-8 10Q-20 12 -18 0T-4 -10Q6 -10 8 0T0 14', c[0], 5));
const poleman = (x, y, s, o = {}) => at(x, y, s, at(0, 3, 1, `<ellipse cx="0" cy="3" rx="22" ry="3.500" fill="#0b1b21" opacity=".5"/>` + f('M-20 -3H20Q23 0 20 4H-20Q-23 0 -20 -3Z', LOG[1]) + f('M-20 -3H20Q22 -2 22 0H-22Q-22 -2 -20 -3Z', LOG[0]) + dot(20, 0.5, 3.4, LOG[0]) + dot(20, 0.5, 1.4, LOG[2]))) + man(x, y, s, { skin: '#c79068', c: RUST, hair: null, hat: f('M-15 -49Q0 -56 15 -49Q6 -51 5 -58Q0 -62 -5 -58Q-6 -51 -15 -49Z', ROPE[0]) + f('M1 -61Q4 -60 5 -58Q6 -51 15 -49Q8 -52 1 -52.500Z', ROPE[1]), arm: [15, -30], arm2: [-5, -24], hold: l('M9 -42L-12 32', LOG[1], 2.6), ...o });
const cabin = (x, y, s, { c = RUST, lit, wash } = {}) => at(x, y, s, f('M-24 0V-28H24V0Z', LOG[1]) + f('M10 -28H24V0H10Z', LOG[2]) + l('M-24 -7H24M-24 -14H24M-24 -21H24', LOG[3], 1, 0.6) + f('M-31 -26L-14 -46H18L31 -26Z', c[0]) + f('M6 -46H18L31 -26H14Z', c[1]) + f('M-18 0V-19H-7V0Z', LOG[3]) + box(3, -19, 11, 9, lit ? GLOW : TEAL[3]) + l('M8.500 -19V-10', LOG[3], 1.2) + (wash ? l('M31 -30Q46 -24 62 -32', ROPE[1], 1) + f('M36 -28h9v13h-9ZM49 -28h8v10h-8Z', CREAM[0]) : ''));
const below = (w, seed) => bands(w, 200, ['#1a2c31', '#29413f', '#4a4a39'], seed);

/** Eddermark's castle: rafts, tied together. k = 0 (one raft, one hut) … 1. */
function rafts(k = 1, lit = false) {
  const n = k > 0.8 ? 7 : k > 0.55 ? 5 : k > 0.25 ? 3 : 1, C = [RUST, TEAL, MOSS, ['#c89a4c', '#8f6a30']]; let o = `<ellipse cx="0" cy="8" rx="${30 + k * 80}" ry="9" fill="#142c34" opacity=".7"/>` + ringlet(-20, 14, 34 + k * 60, 0.3);
  if (n > 5) o += raft(-68, -26, 0.62) + cabin(-68, -30, 0.74, { c: C[2], lit }) + raft(66, -28, 0.62) + cabin(66, -32, 0.78, { c: C[1], lit });
  if (n > 3) o += raft(-34, -20, 0.7) + cabin(-36, -24, 0.9, { c: C[3], lit }) + raft(36, -20, 0.7) + cabin(38, -24, 0.86, { c: C[0], lit });
  if (n > 1) o += raft(-58, -2, 0.78) + cabin(-60, -6, 1, { c: C[1], lit, wash: 0 }) + raft(60, -2, 0.78) + cabin(60, -6, 1, { c: C[2], lit });
  o += raft(0, 2, 1, 5);
  if (n > 1) o += f('M-22 -4L-15 -86H15L22 -4H14L10 -78H-10L-14 -4Z', LOG[1]) + f('M10 -86H15L22 -4H14Z', LOG[2]) + l('M-18 -28L16 -52M18 -28L-16 -52M-15 -54L13 -78M15 -54L-13 -78', LOG[2], 2.4) + cabin(0, -82, 0.86, { lit }) + (k > 0.55 ? f('M-20 -118L0 -140L20 -118Z', TEAL[0]) + f('M0 -140L20 -118H6Z', TEAL[1]) + box(-6, -120, 12, 8, LOG[1]) : '');
  o += n > 1 ? cabin(0, -4, 0.9, { c: C[3], lit }) : cabin(0, -4, 1.1, { lit });
  if (k > 0.25) o += l('M-14 -92Q-46 -70 -58 -50M14 -92Q46 -70 60 -50', ROPE[1], 1.4) + f([-24, -36, -47].map((x, i) => `M${x} ${-82 + i * 9}l7 -2l-1 9Z`).join('') + [22, 34, 46].map((x, i) => `M${x} ${-84 + i * 9}l7 3l-6 7Z`).join(''), CREAM[0]);
  const t = k > 0.55 ? -140 : n > 1 ? -121 : -54; o += l(`M0 ${t}V${t - 26}`, LOG[2], 2) + f(`M0 ${t - 26}Q14 ${t - 30} 29 ${t - 25}V${t - 7}Q14 ${t - 11} 0 ${t - 8}Z`, TEAL[0]) + knot(14, t - 17, 0.36);
  return at(0, 0, n > 5 ? 0.9 : 0.96, o + l('M-30 9L-44 5M30 9L44 5', ROPE[0], 2.4));
}

const EDDERMARK = (panel) => {
  const W = 360, H = 200, h2 = 172, wide = (...p) => panel(W, ...p), half = (...p) => panel(h2, ...p);
  const cake = (x, y, s, tiers = 4) => at(x, y, s, Array.from({ length: tiers }, (_, i) => { const w = 44 - i * 9, b = -i * 17; return f(`M${-w} ${b}V${b - 17}H${w}V${b}Z`, i % 2 ? '#e3b7a6' : CREAM[0]) + f(`M${w * 0.5} ${b}V${b - 17}H${w}V${b}Z`, i % 2 ? '#c08d7c' : CREAM[1]) + l(Array.from({ length: Math.floor(w / 5) }, (_, j) => `${j ? '' : `M${-w} ${b - 17}`}q5 7 10 0`).join(''), '#b8653f', 2.6); }).join('') + [-7, 0, 7].map((q) => box(q - 1, -17 * tiers - 9, 2, 9, TEAL[0]) + f(`M${q} ${-17 * tiers - 9}q-3 -4 0 -8q3 4 0 8Z`, GLOW)).join(''));
  return [
    { id: '22-open', at: 21001, title: 'Eddermark', opening: true, page: [
      { cap: 'The road went into the water, and it didn\'t come out again. It was raining, but quietly. Somewhere in the trees there was an accordion, and it only knew the one tune.', draw: () => wide(flood(W, H, 3), at(250, 142, 0.72, rafts(1)), f('M-4 204L44 150L78 146L96 204Z', LOG[0]) + f('M44 150L78 146L84 168L30 170Z', LOG[1]), king(62, 172, 1.2), rain(W, H, 50)) },
      { half: 1, cap: 'He\'d left the castle on his right. When he looked again it was on his left.', draw: () => half(flood(h2, H, 5), at(44, 138, 0.42, rafts(0.6)), king(112, 188, 1.9, { flip: 1 }), rain(h2, H, 30)) },
      { half: 1, say: 'Halt! Who goes there? Is it you lot? It isn\'t. Oh. Well, halt anyway.', who: 'Queen Bertil', draw: () => half(flood(h2, H, 6), face(BERTIL, 8, 32, 156), rain(h2, H, 26, '#dfe8ea', 5)) },
      { cap: 'It was a big raft. It had four hundred hooks for hats. There was one hat.', draw: () => wide(bands(W, H, ['#3a2f26', '#54432f', '#6e583d'], 7), [40, 92, 144].map((y, r) => box(0, y - 8, W, 6, LOG[2]) + Array.from({ length: 17 }, (_, i) => l(`M${14 + i * 21} ${y - 4}v7q0 5 5 4`, LOG[3], 2.4)).join('')).join(''), at(203, 107, 1, f('M-19 3Q0 -6 19 3Q8 1 7 -9Q0 -15 -7 -9Q-8 1 -19 3Z', ROPE[0]) + f('M1 -13Q5 -12 7 -9Q8 1 19 3Q10 -1 1 -1.500Z', ROPE[1])), box(0, 170, W, 34, LOG[1]), l('M0 170H360M60 170V204M130 170V204M200 170V204M270 170V204M330 170V204', LOG[3], 1.4), king(68, 190, 1.5)) }] },
    { id: '22-day', at: 21200, title: 'The day out', page: [
      { half: 1, say: 'Everyone\'s got to leave. One day a year. Pack a sandwich and go. It\'s the law.', who: 'Queen Bertil', draw: () => half(below(h2, 11), glow(86, 90, 90), face(BERTIL, 8, 32, 156)) },
      { half: 1, say: 'Why?', who: 'Bram', draw: () => half(below(h2, 12), glow(86, 90, 90), bust(11, 'think', 8, 30, 156)) },
      { half: 1, say: 'So they know why they came back.', who: 'Queen Bertil', draw: () => half(below(h2, 13), glow(86, 90, 90), face({ ...BERTIL, brow: undefined, soft: 1 }, 8, 32, 156, 1)) },
      { half: 1, cap: 'It was a good law. It had worked for ninety years. They always came back by teatime, and they always said that the world was very nice, and that it didn\'t half stay still.', draw: () => half(flood(h2, H, 14), [[30, 150, 0.8], [74, 164, 0.95], [126, 180, 1.1]].map(([x, y, s], i) => poleman(x, y, s, { c: [RUST, TEAL, MOSS][i], flip: 1 })).join('')) },
      { cap: 'That was eleven days ago. She\'d laid the tables. She\'d laid them again every morning.', draw: () => wide(below(W, 15), glow(180, 90, 130), l('M0 24Q180 44 360 24', ROPE[1], 1.4), [40, 110, 180, 250, 320].map((x, i) => at(x, 34 + Math.sin((x / 360) * 3.14) * 9, 0.9, f('M-7 0H7L5 14H-5Z', i % 2 ? RUST[0] : TEAL[0]) + dot(0, 7, 9, GLOW, 0.14))).join(''), at(180, 128, 1, box(-160, 0, 320, 8, LOG[0]) + box(-160, 8, 320, 5, LOG[2]) + box(-140, 13, 10, 60, LOG[1]) + box(130, 13, 10, 60, LOG[1])), Array.from({ length: 9 }, (_, i) => `<ellipse cx="${36 + i * 36}" cy="126" rx="13" ry="3.600" fill="${CREAM[0]}"/>` + box(33 + i * 36, 112, 7, 11, CREAM[1])).join(''), man(180, 194, 1.8, { skin: '#e6bd9c', c: TEAL, hair: '#a9552f', arm: [14, -40] })) }] },
    { id: '22-pole', at: 21400, title: 'She\'s got a pole', page: [
      { cap: 'She\'d still got an army. It was seven old men who\'d been excused the day out because of their knees. They came across the water standing on one log each, and they didn\'t get their feet wet.', draw: () => wide(flood(W, H, 21), [[52, 142, 0.8], [104, 150, 0.95], [158, 142, 0.8], [206, 158, 1.05], [256, 146, 0.85], [310, 156, 1]].map(([x, y, s], i) => poleman(x, y + 14, s * 1.1, { beard: '#e8e6e0', c: [RUST, TEAL, MOSS][i % 3], skin: ['#c79068', '#e6bd9c', '#84543a'][i % 3], flip: i % 2 })).join(''), rain(W, H, 44)) },
      { half: 1, say: 'Have you looked for them?', who: 'Bram', draw: () => half(flood(h2, H, 22), bust(11, 'idle', 8, 30, 156), rain(h2, H, 26)) },
      { half: 1, say: 'I\'m not going to go and look. You can\'t go and look. If you go and look, then it isn\'t them coming back.', who: 'Queen Bertil', draw: () => half(flood(h2, H, 23), face(BERTIL, 8, 32, 156), rain(h2, H, 26, '#dfe8ea', 5)) },
      { half: 1, cap: 'She turned round to do something to a rope. It didn\'t need it.', draw: () => half(below(h2, 24), glow(86, 100, 80), knot(86, 96, 2.1), f('M-4 204L10 140Q26 116 48 116L58 126L48 140L36 146L34 204Z', '#e6bd9c') + f('M176 204L164 140Q148 116 126 114L114 124L124 138L138 146L142 204Z', '#e6bd9c')) },
      { half: 1, say: 'She asked everyone if they were happy, on the last night. She\'d never asked before. It was a bit of a shock.', who: 'Old Sven, who was excused', draw: () => half(below(h2, 25), glow(86, 90, 90), face(SVEN, 8, 32, 156)) }] },
    { id: '22-bend', at: 21600, title: 'One bend down', page: [
      { half: 1, say: 'Come here. Not a word. Get on that log. Bend your knees, and think of something heavy.', who: 'Old Sven', draw: () => half(flood(h2, H, 31, ['#2b3b42', '#3f5358', '#5d6d69']), face({ ...SVEN, brow: 'sly' }, 8, 32, 156)) },
      { cap: 'It took him three goes. They went round the corner, and round another one, very slowly, and there was a light behind the reeds.', draw: () => wide(flood(W, H, 32, ['#1a262c', '#283a40', '#40524f']), glow(306, 104, 70, GLOW, 0.24), at(306, 112, 0.34, rafts(0.7, true)), poleman(172, 162, 1.3, { beard: '#e8e6e0' }), at(104, 168, 1.3, f('M-20 -1H20Q23 2 20 6H-20Q-23 2 -20 -1Z', LOG[1]) + dot(20, 2, 3.4, LOG[0])), king(104, 168, 1.35, { arm: [22, -40] }), Array.from({ length: 16 }, (_, i) => at(232 + i * 5 + (i % 3) * 3, 200, 1, l(`M0 0Q2 ${-30 - (i % 4) * 9} ${4 + (i % 3)} ${-52 - (i % 5) * 8}`, '#1f3431', 2.4) + (i % 3 ? '' : f(`M${3 + (i % 3)} ${-48 - (i % 5) * 8}h3v-14h-3Z`, LOG[2])))).join('')) },
      { cap: 'It was all of them. All four hundred. They\'d got lanterns, and a band, and somebody was up a ladder, and somebody was crying. And in the middle there was a cake, and it was as big as a shed.', draw: () => wide(below(W, 33), glow(190, 80, 130, GLOW, 0.2), l('M0 16Q90 40 180 20T360 18', ROPE[1], 1.4), [24, 70, 120, 168, 226, 280, 332].map((x, i) => at(x, 24 + (i % 2) * 6, 0.8, f('M-7 0H7L5 14H-5Z', [RUST[0], TEAL[0], '#c89a4c'][i % 3]) + dot(0, 7, 11, GLOW, 0.2))).join(''), box(0, 168, W, 36, LOG[1]), cake(190, 168, 1.35, 5), l('M268 170L282 44M286 170L294 44M271 144H287M274 116H289M277 88H291M279 64H293', LOG[0], 3), man(284, 92, 1, { skin: '#84543a', c: MOSS, hair: '#26201e', arm2: [-20, -36] }), [[22, 176], [54, 186], [88, 176], [116, 190], [252, 190], [312, 184], [342, 176]].map(([x, y], i) => man(x, y, 1.35, { skin: ['#e6bd9c', '#c79068', '#84543a', '#efcdb4'][i % 4], c: [RUST, TEAL, MOSS, ['#c89a4c', '#8f6a30']][(i * 3) % 4], hair: ['#4a3528', '#d9b877', '#a9552f', '#8c8b88'][i % 4], dress: i % 3 === 1, arm: i % 2 ? [14, -50] : null })).join(''), dot(43, 143, 3, TEAL[0])) }] },
    { id: '22-cake', at: 21800, title: 'It\'s got out of hand', page: [
      { half: 1, say: 'It\'s her birthday. She\'s fifty. It was only going to be a little one, and then the third layer fell in the river.', who: 'Milo, who holds the string', draw: () => half(below(h2, 41), glow(86, 90, 90), face(MILO, 8, 32, 156)) },
      { half: 1, say: 'You\'ve been hiding behind a bush for eleven days?', who: 'Bram', draw: () => half(below(h2, 42), glow(86, 90, 90), bust(11, 'wow', 8, 30, 156)) },
      { half: 1, say: 'We couldn\'t go home without a cake. We\'d said there was going to be a cake. We\'d said it to each other, I mean. It seemed like the important thing.', who: 'Milo', draw: () => half(below(h2, 43), glow(86, 90, 90), face({ ...MILO, eyes: undefined }, 8, 32, 156, 1)) },
      { half: 1, cap: 'There was a list. Everything was crossed out except "tell her".', draw: () => half(bands(h2, H, ['#6e583d', '#54432f', '#3a2f26'], 44), at(86, 100, 1, f('M-50 -78H50V78H-50Z', CREAM[0]) + ['Flour', 'Eggs (90)', 'More flour', 'Band', 'Another cake', 'Dry the band'].map((t, i) => serif(t, -4, -54 + i * 20, 13, INK) + l(`M-42 ${-58 + i * 20}L36 ${-60 + i * 20}`, RUST[0], 2)).join('') + serif('Tell her', -4, 68, 15, INK, ' font-weight="700"'), ' rotate(-3)')) },
      { cap: 'Bram thought about the tables. He told them how many plates there were, and that she\'d polished them. Nobody said anything. Then a very large man put down his accordion, and started to untie the ropes.', draw: () => wide(below(W, 45), glow(180, 90, 120), box(0, 172, W, 32, LOG[1]), [[40, 184], [82, 176], [126, 188]].map(([x, y], i) => man(x, y, 1.5, { skin: ['#e6bd9c', '#84543a', '#efcdb4'][i], c: [TEAL, MOSS, RUST][i], hair: ['#4a3528', '#26201e', '#d9b877'][i] })).join(''), king(184, 184, 1.5), at(292, 190, 1, man(0, 0, 2.3, { skin: '#c79068', c: ['#c89a4c', '#8f6a30'], hair: '#2f2620', beard: '#2f2620', arm2: [-18, -14] })), at(230, 176, 1, f('M-16 0V-20H-7V0ZM7 0V-20H16V0Z', RUST[0]) + f('M-7 -2V-18L-3.500 -15L0 -18L3.500 -15L7 -18V-2L3.500 -5L0 -2L-3.500 -5Z', CREAM[0]) + l('M-3.500 -15V-5M0 -18V-2M3.500 -15V-5', CREAM[1], 1)), l('M250 158Q246 172 234 176', ROPE[0], 3)) }] },
    { id: '22-back', at: 22000, title: 'Teatime', page: [
      { cap: 'She was laying the forks. She heard the accordion. She didn\'t turn round straight away, because she wanted to have it for a bit longer, in case it was only the rain.', draw: () => wide(flood(W, H, 51, ['#8a8f8c', '#c2ad92', '#ecd0a2']), glow(286, 120, 60, GLOW, 0.24), at(286, 134, 0.56, rafts(1, true)), box(-4, 160, 176, 44, LOG[1]), l('M-4 160H172', LOG[0], 4) + l('M30 162V204M76 162V204M124 162V204', LOG[3], 1.2), at(48, 160, 0.72, table(96, -28, [LOG[0], LOG[2]])), man(116, 180, 1.9, { skin: '#e6bd9c', c: TEAL, hair: '#a9552f', flip: 1, arm: [14, -34], hold: l('M0 0V-9M-2 -9V-13M2 -9V-13', '#a7adb0', 1.4) })) },
      { half: 1, say: 'You\'re late.', who: 'Queen Bertil', draw: () => half(flood(h2, H, 52, ['#8a8f8c', '#c2ad92', '#ecd0a2']), face({ ...BERTIL, eyes: 'tired' }, 8, 32, 156)) },
      { half: 1, say: 'We brought cake.', who: 'Four hundred people', draw: () => half(flood(h2, H, 53, ['#8a8f8c', '#c2ad92', '#ecd0a2']), raft(86, 184, 1.3, 7), cake(86, 176, 0.98, 4), [[18, 176], [150, 178]].map(([x, y], i) => man(x, y, 1.4, { skin: ['#c79068', '#e6bd9c'][i], c: [RUST, MOSS][i], hair: ['#2f2620', '#d9b877'][i] })).join('')) },
      { half: 1, cap: 'She went on being cross for about as long as it takes to say it. Then she couldn\'t do that any more, and she had to hold on to somebody.', draw: () => half(below(h2, 54), glow(86, 90, 90), man(100, 192, 2.4, { skin: '#c79068', c: ['#c89a4c', '#8f6a30'], hair: '#2f2620', beard: '#2f2620' }), man(66, 192, 2.1, { skin: '#e6bd9c', c: TEAL, hair: '#a9552f', shut: 1, arm: [18, -36] }), l('M104 118Q82 126 58 122', '#c89a4c', 9)) },
      { half: 1, cap: 'There was a corner for Bram. It had a candle on it, and it was slightly wet.', draw: () => half(below(h2, 55), glow(86, 90, 90), `<ellipse cx="86" cy="150" rx="62" ry="18" fill="${CREAM[1]}"/><ellipse cx="86" cy="146" rx="60" ry="17" fill="${CREAM[0]}"/>`, f('M52 142L104 124L128 138L78 158Z', '#f7ecd6') + f('M52 142V106L104 88L128 100L128 138L104 124Z', '#e3b7a6') + f('M52 106L104 88L128 100L78 122Z', '#f7ecd6') + f('M52 106L78 122V158L52 142Z', CREAM[0]) + f('M78 122L128 100V138L78 158Z', '#d9a390') + l('M52 124L78 140L128 119', '#b8653f', 3), at(92, 106, 0.7, box(-1.6, -16, 3.2, 16, TEAL[0]) + f('M0 -16q-5 -7 0 -14q5 7 0 14Z', GLOW)), ringlet(120, 156, 14, 0.8)) },
      { move: 1, say: 'It was always kept in the bread bin, so it\'d stay dry. It\'s a little one, and it only goes up one step. My mum said that it\'s holding the door for somebody.', who: 'Queen Bertil', draw: () => wide(below(W, 56), glow(90, 90, 120), face({ ...BERTIL, brow: undefined, soft: 1 }, 6, 26, 142), sheet(262, 102, 168, 112, [], { r: 3 }), at(262, 102, 1, serif('11. c3', 0, 6, 38, INK, ' font-weight="700"') + knot(0, 32, 0.6, ['#8fb0ac', '#6f928f']), ' rotate(3)')) }] },
  ];
};

const WORLDS = lights('rafts', [['#7e6a4c', '#4b3f2e'], ['#1d2f33', '#101d22']], [
  ['drizzle', false, [110, 54, 14, '#f3f3e4'], ['#6d8386', '#9aaaa5', '#c9cdbb'], ['#6f8b85', '#54706c'], ['#5b8b89', '#3f6e70', '#2b5157', '#1b3840']],
  ['teatime', false, [300, 118, 20, '#ffd898'], ['#7f8788', '#c4ab8c', '#efcf9c'], ['#8a8a70', '#6d6f5b'], ['#6f8f80', '#507468', '#365650', '#223c3b']],
  ['lanterns', true, [80, 52, 13, '#ecebd4'], ['#111d23', '#213339', '#3e4f4d'], ['#28403f', '#1d3031'], ['#24494f', '#1a383f', '#122a31', '#0b1c22']],
  ['reeds', false, [214, 46, 14, '#fffbe6'], ['#88a09a', '#b3c0a8', '#dcdcb6'], ['#8ba083', '#6d8469'], ['#7a9a76', '#5a7f66', '#3f6354', '#294641']],
  ['birthday', false, [60, 128, 20, '#ffcfb0'], ['#5f6a80', '#b08c93', '#eebd9f'], ['#7d7a82', '#625f69'], ['#66858c', '#4c6a74', '#354f5a', '#233842']],
]);
const drowned = `<ellipse cx="0" cy="1" rx="17" ry="4" fill="none" stroke="#cfe3df" stroke-width="1" opacity=".5"/><path d="M-2 0V-14H3V0Z" fill="#3b2c21"/><path d="M-13 -10L-5 -24H-9L0 -52L9 -24H5L13 -10Z" fill="#3f6660"/><path d="M0 -52L9 -24H5L13 -10H4Q7 -26 0 -52Z" fill="#294844"/>`;
const reeds = `<path d="M-9 0Q-8 -16 -12 -27M-4 0Q-4 -20 -5 -34M1 0Q2 -18 1 -30M6 0Q7 -20 11 -32M10 0Q12 -12 18 -20" stroke="#7f9466" stroke-width="1.900" fill="none" stroke-linecap="round"/><path d="M-7 -33H-3V-44H-7ZM9 -31L13 -32L15 -43L11 -42Z" fill="#81432b"/>`;
const logs = `<path d="M-22 -4H18V6H-22Z" fill="#7e5f43"/><path d="M-22 -4H18V0H-22Z" fill="#a98560"/><circle cx="18" cy="1" r="5.500" fill="#a98560"/><circle cx="18" cy="1" r="2.400" fill="#5a4330"/><path d="M-16 -13H14V-4H-16Z" fill="#5a4330"/><path d="M-16 -13H14V-9H-16Z" fill="#a98560"/><circle cx="14" cy="-8.500" r="5" fill="#a98560"/><circle cx="14" cy="-8.500" r="2" fill="#5a4330"/><path d="M-8 -14V6" stroke="#d8c08e" stroke-width="2.400"/>`;
const bollard = `<path d="M-6 0V-22H6V0Z" fill="#7e5f43"/><path d="M1 -22H6V0H1Z" fill="#5a4330"/><path d="M-8 -26H8V-21H-8Z" fill="#a98560"/><path d="M-8 -14Q0 -9 8 -14M-8 -11Q0 -6 8 -11M7 -11Q16 -4 26 -6" stroke="#d8c08e" stroke-width="2.600" fill="none" stroke-linecap="round"/>`;
const hut22 = `<path d="M-24 3H24L20 -4H-20Z" fill="#a98560"/><path d="M-24 3H24V7H-24Z" fill="#5a4330"/><path d="M-13 -4V-20H13V-4Z" fill="#7e5f43"/><path d="M5 -20H13V-4H5Z" fill="#5a4330"/><path d="M-18 -18L-8 -31H10L18 -18Z" fill="#b8653f"/><path d="M4 -31H10L18 -18H9Z" fill="#81432b"/><path d="M-7 -4V-14H-1V-4Z" fill="#3b2c21"/><path d="M2 -14H8V-9H2Z" fill="#ffd88f"/>`;
const lamp22 = `<path d="M0 0V-38Q0 -44 9 -43" stroke="#5a4330" stroke-width="2.600" fill="none"/><path d="M4 -40H14L12 -26H6Z" fill="#ffd88f"/><path d="M9 -40H14L12 -26H9Z" fill="#c89a4c"/><path d="M3 -42H15V-39.500H3Z" fill="#3b2c21"/><circle cx="9" cy="-33" r="13" fill="#ffd88f" opacity=".16"/>`;
const PROPS = [[prop(15, drowned), 16, 54, 11], [prop(14, reeds, 1), 17, 44, 8], [prop(22, logs), 24, 18, 4], [prop(10, bollard), 16, 30, 3], [prop(22, hut22), 25, 34, 2], [prop(9, lamp22), 15, 46, 3]];
const HORIZON = 'M-10 230V120L14 88L30 122L54 70L74 124L96 96L116 130L150 78L172 126L190 108L214 130L236 90L258 128L282 66L304 124L330 92L350 126L376 74L410 118V240H-10Z';
const beyond = (a, b) => `<path d="M-10 158H410V200H-10Z" fill="${b}" opacity=".45"/><g fill="none" stroke="#dff0ea" opacity=".35" stroke-width="1.300"><ellipse cx="70" cy="168" rx="22" ry="5"/><ellipse cx="70" cy="168" rx="11" ry="2.500"/><ellipse cx="318" cy="174" rx="26" ry="6"/><ellipse cx="318" cy="174" rx="13" ry="3"/><ellipse cx="262" cy="164" rx="12" ry="3"/><ellipse cx="136" cy="176" rx="14" ry="3.500"/></g><path d="M20 158V130M30 158V122M342 158V126M356 158V134" stroke="${a}" stroke-width="3" opacity=".6"/>`;
const PLACES = places(`
Road's End | It goes on. It's just gone on underneath.
One Tune | He's nearly got the middle bit.
Wet Sock Bank | You needn't have bothered wringing them out.
A Pine Up to Its Knees | It doesn't seem to mind.
Who Goes There | It's only you. Sorry.
Rain Rings | They never bump into each other. Watch.
Hat Hooks | They're waiting ever so patiently.
One Hat | It was hers.
Slack Rope | Pull it, and somebody's kitchen comes nearer.
On Your Left | It was on your right a minute ago.
Ninety Years | They'd always been back by teatime.
Packed Sandwich | It's cheese. It's always cheese.
The World, Very Nice | It didn't half stay still, though.
Laid for Four Hundred | Mind the forks.
The Eleventh Morning | She's done the napkins like swans.
Seven Old Men | They've got one good knee between two.
A Log Each | You don't look at your feet. That's the trick.
Pole Shed | The long ones are for deep. The longest is for show.
Her Second-Best Knot | It'd hold a church.
Not Looking | She isn't. She just happens to be facing that way.
The Law | It fits on one plank.
Are You Happy? | She'd only asked it the once.
Sven's Log | He's had it longer than he had his wife.
Something Heavy | You fell in. You weren't thinking heavily enough.
Third Go | There. You're a natural.
The First Bend | There's nothing here. Keep going.
Second Bend | There's nothing here either. But it giggled.
A Light in the Reeds | Shh! Get down!
Lantern Row | They've been lit since the second night.
Band Practice | They've had to dry the drummer.
The Fallen Layer | The fish have never been so well.
Ninety Eggs | They asked the hens very nicely.
Up a Ladder | She's putting the icing on with a paddle.
Milo's String | If he lets go of it, something drops. He's forgotten what.
Another Cake | You can't have too many. You can, it turns out.
Tell Her | It's the only one that isn't crossed out.
How Many Plates | It went very quiet, when he said that.
Untying | It's quicker than tying. It always is.
The Accordion, Put Down | He could've cried. He did, a bit.
Coming Round the Bend | Everybody's stopped rowing, to get the tune right.
The Forks | She'd got as far as sixty-one.
Only the Rain | It wasn't.
You're Late | She said it to all of them. It took a while.
Four Hundred Hats | There isn't a hook free.
A Wet Corner | It's got your name on it. The name's run.
Fifty Candles | They put them out with a bucket.
Dancing on a Raft | You all have to go the same way.
Tied Up | That's every rope. You can hear them creak.
Somebody's Asleep | It's the accordion player. It's still playing.
The Rafts | It's a different place every day. It's got the same people in it.`);

const pole22 = f('M-34 0H36Q41 5 36 11H-34Q-39 5 -34 0Z', LOG[1]) + f('M-34 0H36Q39 2 39 5H-37Q-37 2 -34 0Z', LOG[0]) + dot(35, 5.5, 5.4, LOG[0]) + dot(35, 5.5, 2.3, LOG[2]) + l('M-8 -34L-11 0M9 -34L14 0', LOG[3], 8) + f('M-14 -30L-12 -78Q0 -87 13 -78L15 -30Z', RUST[0]) + f('M4 -83Q10 -82 13 -78L15 -30H7Z', RUST[1]) + f('M-13 -40H15V-35H-13Z', ROPE[0]) + dot(1, -92, 9.5, '#c79068') + f('M-8 -91Q-7 -78 2 -78Q11 -79 11 -90Q2 -85 -8 -91Z', '#e8e6e0') + dot(5, -93, 1.3, K) + f('M-20 -98Q0 -108 23 -98Q11 -101 9 -112Q1 -118 -6 -112Q-7 -101 -20 -98Z', ROPE[0]) + f('M3 -115Q7 -114 9 -112Q11 -101 23 -98Q12 -102 3 -103Z', ROPE[1]) + l('M40 -132L18 16', LOG[0], 3.4) + l('M11 -72L33 -84', RUST[1], 7) + l('M-8 -70L26 -46', RUST[0], 7) + dot(33, -85, 4, '#c79068') + dot(27, -46, 4, '#c79068');
const WAR = {
  army: {
    foot: { gait: 'march', body: pole22, legs: [[0, 4, 4, 2, LOG[2]], [2, 4, 4, 2, LOG[2]]] },
    flag: (s) => l('M0 0V-150', LOG[2], 3.4) + f(`M0 -150Q24 ${-157 - s * 4} 52 ${-149 + s * 3}V${-109 + s * 3}Q24 ${-117 - s * 3} 0 -110Z`, TEAL[0]) + knot(26, -131 - s, 0.62), dust: '#cfe3df' },
  stone: ({ pawn, drum, ring, part, M, V, pole }) => [...[-0.22, 0, 0.22].map((z) => drum(0.1, 0.1, 0.95, M(0, 0.1, z, 0, 0, Math.PI / 2), 2)), ring(0.105, 0.02, M(0.28, 0.1, -0.22, 0, Math.PI / 2, 0), 1), ring(0.105, 0.02, M(0.28, 0.1, 0.22, 0, Math.PI / 2, 0), 1), ring(0.105, 0.02, M(-0.28, 0.1, 0, 0, Math.PI / 2, 0), 1), (([g, m, k]) => [g, M(0, 0.18, 0).multiply(m), k])(pawn()), drum(0.05, 0.3, 0.09, M(0, 1.06, 0), 1), part(0.12, M(0, 1.09, 0), 1, 0, Math.PI * 2, 0, 1.5), ring(0.17, 0.02, M(0, 0.62, 0, Math.PI / 2, 0, 0), 1), pole(V(0.42, 0.02, 0.3), V(0.12, 1.72, 0.2), 0.02), pole(V(0, 0.8, 0.1), V(0.25, 0.95, 0.25), 0.035), pole(V(0, 0.72, 0.1), V(0.3, 0.68, 0.27), 0.035)],
  mat: [[0.028, 0.05, 0.055], [0.13, 0.19, 0.185], [1, 0.76, 0.4], [0.03, 0.046, 0.05], 0.34], best: 'nbp',
  lines: ['Their castle\'s moved. It\'s waved at us.', 'They come across the water on logs. We tried it. We\'re drying off.', 'There\'s seven of them, and they\'re all about eighty. We\'re losing.', 'He poled round me twice, and then he pushed me in, and then he fished me out.', 'It\'s been raining for so long that Corporal Venn has started a small pond.', 'Somebody\'s playing the accordion. It\'s the same tune. I\'ve got it in my knees.', 'We tied up their boats at night. In the morning they\'d tied up us.', 'The enemy says that we can borrow a towel.', 'We chased them round a bend, and there was another bend.', 'She\'s shouting at us from the roof. She sounds as though she\'s enjoying the company.', 'My boots have got a fish in. I\'ve called it Keith.', 'They keep looking downriver. I don\'t think it\'s us that they\'re worried about.', 'We\'ve worked out how to stand on a log. We haven\'t worked out how to stop.', 'I found a paper hat in the reeds.', 'Somebody behind the trees shouted "Surprise!" and then a lot of people went "Shhh!"', 'The lads can smell baking.', 'They\'ve pulled the last bridge in. Nicely. They coiled it.', 'We\'ve got a rope on their gate. It\'s a very good knot. We\'re all just looking at it.', 'There\'s seven old men on seven logs, and they\'ve linked arms.', 'She\'s on the front step with a pole. Behind her there\'s a table, and it\'s laid for four hundred.'],
};
const AIR = { n: 30, tones: ['#d6ebe6', '#bcd6d2'], born(p, w, h, first, rnd) { p.x = rnd(0, 1) * w; p.y = rnd(0.5, 0.98) * h; p.drop = first ? rnd(0, 1.4) : 0; p.fall = rnd(0.5, 1); p.r = rnd(7, 17); p.life = 5; }, move(p, dt) { p.drop += dt; if (p.drop > 2.3) { p.drop = 0; p.x += (Math.random() - 0.5) * 80; } }, draw(g, p, u) { const T = p.drop - 0.34 * p.fall; if (T < 0) { g.globalAlpha = 0.4; g.lineWidth = 0.9 * u; g.beginPath(); g.moveTo(p.x, p.y + T * 620 * u - 12 * u); g.lineTo(p.x, p.y + T * 620 * u); g.stroke(); return; } const k = Math.min(1, T / 1.6); g.lineWidth = 1.1 * u; for (const q of [k, k * 0.55]) { g.globalAlpha = 0.5 * (1 - k); g.beginPath(); g.ellipse(p.x, p.y, p.r * q * 1.6 * u, p.r * q * 0.5 * u, 0, 0, 6.3); g.stroke(); } } }; // each drop, and its ring
const call = (tone, k) => { const T = [[392, 0, 0.5], [494, 0.5, 0.25], [587, 0.75, 0.5], [494, 1.25, 0.25], [440, 1.5, 0.5], [523, 2, 0.25], [392, 2.25, 0.9]]; T.forEach(([q, d, n]) => { tone({ freq: q, dur: n * 1.05, type: 'sawtooth', gain: 0.0055, delay: d }); tone({ freq: q * 1.006, dur: n * 1.05, type: 'square', gain: 0.003, delay: d }); }); if (k > 0.3) [0, 0.75, 1.5, 2.25].forEach((d, i) => tone({ freq: [98, 98, 110, 98][i], dur: 0.3, type: 'triangle', gain: 0.012, delay: d })); }; // the one tune
const LAND = { name: 'Eddermark', queen: 'Queen Bertil Edder, the Ferry Queen', worlds: WORLDS, places: PLACES, seat: rafts, seatW: 112, home: 'the Rafts', kind: 'rafts', props: PROPS, horizon: HORIZON, beyond, war: WAR, air: AIR, call };

return { LAND, STORY: EDDERMARK };
})();

export const LAND23 = (() => {
// The twenty-third land: Norring, three hundred bells on a black coast. King Aldous, who once shouted for help, and has been getting ready to do it again.

const BRONZE = ['#d19a55', '#a06f35', '#6f4a24', '#46301b'], VERD = ['#7fb3a0', '#52836f'], BASALT = ['#5b6168', '#3e444b', '#282d34', '#171b21'], SEA = ['#5d7684', '#3f5866', '#28404d'], FELT = ['#8f8375', '#665c50', '#433c35'], FIRE = ['#ff9b45', '#ffd27a'], FOAM = '#dfe7e6', SKY = ['#4d5a68', '#74808a', '#a3a8a5'], INK = '#23282e';
const ALDOUS = { skin: 2, hair: 'fringe', tint: 'grey', beard: 'full', brow: 'hard', chest: ['apron', BRONZE.slice(1), FELT] };
const TILDA = { skin: 4, hair: 'short', tint: 'black', soft: 1, head: ['felt', FELT, BRONZE], chest: ['coat', FELT, BRONZE] };

/** A bell, hung from its crown at 0, 0. r = how wide the mouth is. */
const bell = (x, y, r, { c = BRONZE, turn = 0, crack, tongue = 1 } = {}) => at(x, y, r / 20, l('M-4 0V-5H4V0', c[2], 2.4) + (tongue ? l('M0 20V37', c[3] || c[1], 2) + dot(0, 38, 3.6, c[3] || c[1]) : '') + f('M-5 0H5Q12 2 12 12Q12 26 20 33L18 37H-18L-20 33Q-12 26 -12 12Q-12 2 -5 0Z', c[0]) + f('M2 0H5Q12 2 12 12Q12 26 20 33L18 37H7Q10 14 2 0Z', c[1]) + l('M-12 13Q0 17 12 13M-13 18Q0 22 13 18M-18 32Q0 37 18 32', c[2] || c[1], 1.1) + f('M-8 4Q-10 14 -10 24L-7 24Q-7 12 -5 3Z', '#fff', 0.28) + (crack ? l('M9 37L6 30L10 25L5 18L7 12', c[3] || INK, 1.7) : ''), ` rotate(${turn})`);
const waves = (x, y, n, c = FOAM, step = 10, o = 0.55) => Array.from({ length: n }, (_, i) => l(`M${x - 14 - i * step} ${y - 12 - i * step * 0.7}Q${x - 24 - i * step * 1.4} ${y} ${x - 14 - i * step} ${y + 12 + i * step * 0.7}M${x + 14 + i * step} ${y - 12 - i * step * 0.7}Q${x + 24 + i * step * 1.4} ${y} ${x + 14 + i * step} ${y + 12 + i * step * 0.7}`, c, 2, (o * (1 - i / (n + 1))).toFixed(2))).join('');
const columns = (x, y, w, h, seed = 3, c = BASALT) => { const R = rng(seed), n = Math.round(w / 11); let o = ''; for (let i = 0; i < n; i++) { const X = x + i * (w / n), t = h * (0.55 + R() * 0.45), b = w / n + 0.6; o += f(`M${X.toFixed(1)} ${y}V${(y - t).toFixed(1)}l${(b / 2).toFixed(1)} -3l${(b / 2).toFixed(1)} 3V${y}Z`, c[i % 2]) + f(`M${(X + b * 0.62).toFixed(1)} ${y}V${(y - t - 1.8).toFixed(1)}l${(b * 0.38).toFixed(1)} 1.800V${y}Z`, c[2]); } return o; };
const sleet = (w, h, n = 40, seed = 6) => { const R = rng(seed); return Array.from({ length: n }, () => { const x = R() * (w + 40), y = R() * h, t = 5 + R() * 10; return l(`M${x.toFixed(0)} ${y.toFixed(0)}l${(-t * 1.5).toFixed(1)} ${t.toFixed(1)}`, '#fff', 1.3, 0.6); }).join(''); };
const coast = (w, h, seed = 3, sky = SKY) => bands(w, h, sky, seed) + f(`M-4 ${h * 0.56}H${w + 4}V${h + 4}H-4Z`, SEA[0]) + f(`M-4 ${h * 0.64}Q${w * 0.3} ${h * 0.61} ${w * 0.6} ${h * 0.65}T${w + 4} ${h * 0.63}V${h + 4}H-4Z`, SEA[1]) + l(`M${w * 0.1} ${h * 0.6}h${w * 0.12}M${w * 0.5} ${h * 0.59}h${w * 0.18}M${w * 0.3} ${h * 0.7}h${w * 0.2}M${w * 0.72} ${h * 0.68}h${w * 0.14}`, FOAM, 1.4, 0.5) + columns(w * 0.74, h * 0.8, w * 0.3, h * 0.44, seed + 2) + f(`M-4 ${h * 0.8}Q${w * 0.2} ${h * 0.76} ${w * 0.5} ${h * 0.8}T${w + 4} ${h * 0.78}V${h + 4}H-4Z`, BASALT[2]) + l(`M-4 ${h * 0.8}Q${w * 0.2} ${h * 0.76} ${w * 0.5} ${h * 0.8}T${w + 4} ${h * 0.78}`, FOAM, 2.6, 0.75);
const foundry = (w, h, seed = 5, hot) => bands(w, h, hot ? ['#2c211f', '#54332a', '#8c4f30'] : ['#1d2026', '#33353a', '#4c4a48'], seed) + l(`M${w * 0.2} -4V26M${w * 0.55} -4V14M${w * 0.84} -4V34`, INK, 2);
const ringer = (x, y, s, o = {}) => man(x, y, s, { skin: '#d9a882', c: FELT, hair: null, hat: f('M-10 -43Q-13 -62 0 -62Q13 -62 10 -43L6 -46V-50H-6V-46Z', FELT[0]) + f('M2 -62Q13 -61 10 -43L6 -46V-50H4Q8 -57 2 -62Z', FELT[1]) + dot(-10, -46, 3.4, FELT[1]) + dot(10, -46, 3.4, FELT[2]), ...o });

/** The Carillon: arches, with bells in. k = 0 (one arch, one bell) … 1 (as near three hundred as you can draw). */
function carillon(k = 1, lit = false) {
  const g = lit ? '#ffcf82' : INK, w0 = lit ? FIRE[1] : BASALT[3]; let o = '<ellipse cx="0" cy="6" rx="112" ry="7" fill="#171b21" opacity=".4"/>';
  const arch = (x, y, w, h, c = 0, big) => f(`M${x - w / 2} ${y}V${y - h}H${x + w / 2}V${y}Z`, BASALT[c]) + f(`M${x + w * 0.24} ${y - h}H${x + w / 2}V${y}H${x + w * 0.24}Z`, BASALT[c + 1]) + f(`M${x - w * 0.33} ${y - 2}V${y - h * 0.6}Q${x - w * 0.33} ${y - h * 0.9} ${x} ${y - h * 0.9}Q${x + w * 0.33} ${y - h * 0.9} ${x + w * 0.33} ${y - h * 0.6}V${y - 2}Z`, big ? w0 : lit ? '#6d5236' : BASALT[3]) + bell(x, y - h * 0.86, w * 0.2, { c: (x + y) % 3 ? BRONZE : VERD.concat('#3a6153', '#28463b') });
  const row = (y, n, w, h, c) => { let s = ''; for (let i = 0; i < n; i++) s += arch((i - (n - 1) / 2) * w, y, w - 0.4, h, c); return s + box((-n / 2) * w - 3, y - h - 3, n * w + 6, 4.5, BASALT[c]) + box((-n / 2) * w - 3, y - h + 1.5, n * w + 6, 1.5, BASALT[3], 0.5); };
  if (k > 0.55) o += row(4, 9, 22, 32, 0); else if (k > 0.2) o += row(4, 5, 24, 34, 0);
  if (k > 0.2) o += row(-31, k > 0.55 ? 7 : 3, 22, 28, 0);
  if (k > 0.55) o += row(-62, 3, 24, 28, 0);
  if (k > 0.8) o += [-1, 1].map((s) => f(`M${s * 88 - 11} -31V-66H${s * 88 + 11}V-31Z`, BASALT[1]) + f(`M${s * 88 - 14} -65L${s * 88} -92L${s * 88 + 14} -65Z`, VERD[1]) + f(`M${s * 88} -92L${s * 88 + 14} -65H${s * 88 + 4}Z`, '#3a6153') + bell(s * 88, -58, 5.5) + box(s * 88 - 2, -34, 4, 0, g)).join('');
  if (k > 0.2) { const y = k > 0.55 ? -93 : -62, t = k > 0.55 ? 44 : 34; o += arch(0, y, 40, t, 0, 1) + f(`M-26 ${y - t}Q-20 ${y - t - 18} 0 ${y - t - 26}Q20 ${y - t - 18} 26 ${y - t}Z`, VERD[0]) + f(`M0 ${y - t - 26}Q20 ${y - t - 18} 26 ${y - t}H12Q10 ${y - t - 16} 0 ${y - t - 26}Z`, VERD[1]) + l(`M0 ${y - t - 26}v-14`, BRONZE[2], 2.2) + f(`M0 ${y - t - 40}q12 -4 24 1v14q-12 -5 -24 -1Z`, FOAM) + bell(12, y - t - 37, 3.6, { crack: 1, tongue: 0 }); } else o += arch(0, 4, 40, 58, 0, 1) + f('M-26 -54L0 -74L26 -54Z', VERD[0]) + f('M0 -74L26 -54H10Z', VERD[1]);
  return at(0, 0, 0.82, o + columns(-108, 8, 30, 14, 5) + columns(78, 8, 30, 14, 8));
}

const NORRING = (panel) => {
  const W = 360, H = 200, h2 = 172, wide = (...p) => panel(W, ...p), half = (...p) => panel(h2, ...p);
  const GREAT = (x, y, r, o) => bell(x, y, r, { c: BRONZE, ...o });
  return [
    { id: '23-open', at: 22001, title: 'Norring', opening: true, page: [
      { cap: 'The sleet came in off the sea, sideways. There was a bell somewhere in front of him. There was one behind it. By the time he\'d got to the top of the hill it was all bells, and he couldn\'t hear his own feet.', draw: () => wide(coast(W, H, 3), at(246, 166, 0.9, carillon(1)), king(72, 176, 1.25), waves(246, 74, 4, FOAM, 13, 0.4), sleet(W, H, 46)) },
      { half: 1, say: 'WHAT?', who: 'Bram', draw: () => half(coast(h2, H, 4), bust(11, 'wow', 8, 30, 156), sleet(h2, H, 26)) },
      { half: 1, say: 'I SAID, MIND THE STEP.', who: 'Tilda, who rings', draw: () => half(coast(h2, H, 5), face(TILDA, 8, 32, 156), sleet(h2, H, 26, 8)) },
      { cap: 'They had felt hats on, right down over their ears. They got in a line, and each of them had got a bell, and they all took a breath. Bram\'s front rank sat down. It wasn\'t that it hurt. It was that their knees had started to hum.', draw: () => wide(coast(W, H, 6), [0, 1, 2, 3, 4].map((i) => ringer(176 + i * 40, 178 + (i % 2) * 8, 1.6, { flip: 1, arm: [17, -48], skin: ['#d9a882', '#84543a', '#e6bd9c', '#c79068', '#efcdb4'][i] }) + bell(176 + i * 40 - 27, 178 + (i % 2) * 8 - 80, 10, { turn: 24 }) + waves(150 + i * 40, 112, 2, FOAM, 9)).join(''), [[34, 184], [76, 190], [116, 182]].map(([x, y]) => man(x, y, 1.4, { sit: 1, skin: '#d9a98a', c: ['#9c3b34', '#6d2723'], hair: null, hat: f('M-7 -47Q-7 -56 0 -57Q7 -56 7 -47Z', '#a7b0b8'), arm: [9, -45], arm2: [-9, -45] })).join('')) }] },
    { id: '23-big', at: 22200, title: 'The big one', page: [
      { half: 1, say: 'You\'ve got a good clear face. You\'ll do. Hold this. It\'s hot.', who: 'King Aldous', draw: () => half(foundry(h2, H, 11, 1), glow(130, 170, 90, FIRE[0], 0.2), face(ALDOUS, 8, 32, 156)) },
      { half: 1, cap: 'It was hot.', draw: () => half(foundry(h2, H, 12, 1), glow(94, 104, 80, FIRE[0], 0.25), f('M-4 204L12 146Q26 122 46 118L74 112L80 122L58 138L48 204Z', '#d9a98a') + l('M50 124L74 116M52 132L76 122', '#b98a6c', 2), f('M70 106L128 78L140 92L84 124Z', BASALT[1]) + f('M112 84L140 70L152 86L126 100Z', FIRE[0]) + f('M118 84L140 74L146 82L126 92Z', FIRE[1]), l('M96 70q-5 -8 1 -14t0 -16M116 62q-5 -8 1 -14t0 -16', '#fff', 2.4, 0.5)) },
      { cap: 'It was hanging over a pit, in the dark, on nine chains. You could\'ve kept a cow in it. It was so still that you found you\'d stopped talking.', draw: () => wide(foundry(W, H, 13), glow(180, 110, 130, BRONZE[0], 0.12), l([-60, -40, -20, 0, 20, 40, 60].map((q) => `M${180 + q} -4L${180 + q * 0.2} 22`).join(''), BASALT[0], 3), GREAT(180, 24, 78, { tongue: 0 }), box(0, 176, W, 28, BASALT[3]), f('M96 176H264L250 204H110Z', '#0a0c0f'), king(46, 178, 1.2), ringer(312, 178, 1.2)) },
      { half: 1, say: 'Eleven years. They\'ll hear it in the hills. They\'ll hear it on the ice. There won\'t be anybody, anywhere, who can say that they didn\'t hear.', who: 'King Aldous', draw: () => half(foundry(h2, H, 14, 1), face({ ...ALDOUS, brow: undefined }, 8, 32, 156, 1)) },
      { half: 1, say: 'And what does it sound like?', who: 'Bram', draw: () => half(foundry(h2, H, 15, 1), bust(11, 'idle', 8, 30, 156)) },
      { half: 1, cap: 'He looked at his boots. He said that it wanted a bit more polishing.', draw: () => half(foundry(h2, H, 16), f('M30 30H142V204H30Z', FELT[2]), l('M58 120V176M112 120V176', FELT[1], 34) + f('M34 172H78Q82 190 78 196H26Q26 180 34 172ZM96 172H138Q148 180 148 196H96Z', BASALT[3]) + f('M34 172H78L79 178H31ZM96 172H138L142 178H96Z', BASALT[1]) + dot(66, 186, 4, FIRE[0], 0.7), f('M36 30H136L140 110H32Z', BRONZE[2]) + f('M100 30H136L140 110H106Z', BRONZE[3])) }] },
    { id: '23-night', at: 22400, title: 'The other winter', page: [
      { half: 1, say: 'It\'s been finished since last March. He goes and stands next to it. He\'s got the rope in his hand, and then he goes and has his supper.', who: 'Tilda', draw: () => half(foundry(h2, H, 21), glow(86, 90, 90, FIRE[1]), face(TILDA, 8, 32, 156)) },
      { half: 1, say: 'I\'d just been crowned. I was nineteen. It was January, and the harbour had caught fire.', who: 'King Aldous', draw: () => half(foundry(h2, H, 22), glow(86, 90, 90, FIRE[1]), face({ ...ALDOUS, eyes: 'tired', brow: undefined }, 8, 32, 156)) },
      { cap: 'There\'d been one small bell. He\'d rung it all night. He\'d rung it until the rope broke, and then he\'d gone on with a hammer, and then he\'d shouted.', draw: () => wide(bands(W, H, ['#15171f', '#3a2526', '#8c4327'], 23), f('M-4 120H364V204H-4Z', '#2b2426') + glow(108, 116, 110, FIRE[0], 0.26), [[36, 40], [70, 58], [104, 44], [140, 64], [176, 42], [210, 50]].map(([x, t], i) => f(`M${x - 16} 124V${124 - t * 0.6}L${x} ${124 - t}L${x + 16} ${124 - t * 0.6}V124Z`, '#17151a') + f(`M${x - 12} ${122 - t * 0.6}Q${x - 18} ${96 - t} ${x - 4} ${70 - t * 0.5}Q${x - 6} ${88 - t * 0.6} ${x + 4} ${92 - t * 0.6}Q${x + 14} ${80 - t * 0.5} ${x + 8} ${64 - t * 0.4}Q${x + 24} ${96 - t} ${x + 12} ${122 - t * 0.6}Z`, FIRE[i % 2])).join(''), l('M20 150h40M90 160h60M170 148h40', FIRE[0], 2, 0.6), f('M246 204L262 128H346L364 204Z', '#17151a') + l('M276 128V56M334 128V56M270 56H340', '#17151a', 6), bell(305, 62, 14, { turn: 16 }), man(292, 130, 1.5, { skin: '#e0a878', c: ['#4a3b3a', '#2f2627'], hair: '#5a4030', arm: [10, -52] }), waves(305, 84, 3, FIRE[1], 10)) },
      { half: 1, say: 'And who came?', who: 'Bram', draw: () => half(foundry(h2, H, 24), glow(86, 90, 90, FIRE[1]), bust(11, 'idle', 8, 30, 156)) },
      { half: 1, cap: 'He didn\'t say anything. He\'d gone back to looking at his boots.', draw: () => half(bands(h2, H, ['#8f9aa0', '#aab0ae', '#c5c6bd'], 25), f('M-4 124H176V204H-4Z', '#e6e8e4') + [[22, 26], [58, 14], [96, 30], [136, 18]].map(([x, t]) => f(`M${x - 12} 128V${128 - t}L${x - 5} ${122 - t}L${x + 2} ${130 - t}L${x + 11} ${124 - t}V128Z`, '#2b2a2d')).join('') + l('M40 100q-4 -14 2 -24t0 -26M112 92q-4 -14 2 -24t0 -26', '#5c5f63', 4, 0.4), man(86, 178, 1.5, { skin: '#e0a878', c: ['#4a3b3a', '#2f2627'], hair: '#5a4030' }), l('M4 140H60M100 146H166', '#c9cfcd', 2)) }] },
    { id: '23-three', at: 22600, title: 'Three hundred', page: [
      { half: 1, say: 'So I thought that it can\'t have been loud enough.', who: 'King Aldous', draw: () => half(foundry(h2, H, 31), face({ ...ALDOUS, brow: undefined }, 8, 32, 156)) },
      { cap: 'He\'d made one that winter, and it wasn\'t loud enough. He\'d made another. He\'d been doing it for forty years. They were all very good bells. You could hear the same thing in every one of them, if you\'d ever lost a sheep on a hill, in the dark.', draw: () => wide(foundry(W, H, 32), Array.from({ length: 27 }, (_, i) => { const r = Math.floor(i / 9), x = 22 + (i % 9) * 39.5 + (r % 2) * 8; return l(`M${x} -4V${14 + r * 56}`, BASALT[0], 1.2) + bell(x, 16 + r * 56, 10 + ((i * 7) % 5), { c: i % 4 === 1 ? VERD.concat('#3a6153', '#28463b') : BRONZE, turn: ((i * 13) % 9) - 4 }); }).join(''), man(180, 194, 1.7, { skin: '#d9a882', c: [BRONZE[2], BRONZE[3]], hair: '#8c8b88', beard: '#8c8b88' })) },
      { half: 1, say: 'And if you ring it, and nobody comes, then it wasn\'t the bell.', who: 'Bram', draw: () => half(foundry(h2, H, 33), bust(11, 'think', 8, 30, 156)) },
      { half: 1, cap: 'All three hundred of them stopped at once. That was just luck. It was five to six.', draw: () => half(foundry(h2, H, 34), glow(86, 90, 90, FIRE[1]), face({ ...ALDOUS, eyes: 'wide', brow: undefined }, 8, 32, 156)) }] },
    { id: '23-rope', at: 22800, title: 'The rope', page: [
      { half: 1, cap: 'It took eight people to get it going. Bram took hold of the end. After a bit he felt somebody take hold of it behind him.', draw: () => half(foundry(h2, H, 41), l('M86 -4V152', '#d8c08e', 8) + l('M83 4l6 5M83 20l6 5M83 36l6 5M83 52l6 5M83 68l6 5', '#a28755', 1.6), f('M52 118Q52 104 70 102H100Q112 104 112 116Q112 128 100 130H66Q52 130 52 118Z', '#d9a98a') + l('M56 112H108M56 121H108', '#b98a6c', 2) + f('M60 150Q60 136 76 134H104Q118 136 118 148Q118 160 104 162H74Q60 162 60 150Z', '#c08a62') + l('M64 144H114M64 153H114', '#8a5a3a', 2) + f('M-4 100L54 106V128L-4 134Z', '#4a5f7a') + f('M176 134L116 138V160L176 168Z', BRONZE[2])) },
      { cap: 'You didn\'t hear it. You sort of found out that you were in it. All of the gulls went up. It went out over the sea, and over the trees, and it went on going.', draw: () => wide(bands(W, H, ['#6d6a6c', '#a88a6a', '#dfb878'], 42), Array.from({ length: 8 }, (_, i) => `<circle cx="180" cy="96" r="${46 + i * 26}" fill="none" stroke="#fff" stroke-width="${3.4 - i * 0.3}" opacity="${(0.6 - i * 0.065).toFixed(2)}"/>`).join(''), GREAT(180, 34, 52, { turn: -14 }), scatter(6, 4, 348, 60, 16, 7, () => l('M-6 0Q-3 -4 0 0Q3 -4 6 0', INK, 1.7)), f('M-4 182Q90 172 180 180T364 176V204H-4Z', BASALT[2])) },
      { half: 1, cap: 'Then it stopped. The two of them sat down on the wall. The road was empty as far as you could see, and it was getting dark.', draw: () => half(coast(h2, H, 43, ['#3b4452', '#6b6a72', '#a08a78']), f('M-4 158H176V204H-4Z', BASALT[1]) + l('M-4 172H176M-4 188H176M30 158V172M80 158V172M130 158V172M56 172V188M106 172V188M152 172V188', BASALT[2], 1.4), king(66, 166, 1.5), man(112, 164, 1.5, { sit: 1, skin: '#d9a882', c: [BRONZE[2], BRONZE[3]], hair: '#8c8b88', beard: '#8c8b88' })) },
      { half: 1, say: 'Give it a minute. It\'s uphill.', who: 'Bram', draw: () => half(coast(h2, H, 44, ['#3b4452', '#6b6a72', '#a08a78']), bust(11, 'idle', 8, 30, 156)) }] },
    { id: '23-came', at: 23000, title: 'Uphill', page: [
      { half: 1, cap: 'The first one was a man with a bucket. He\'d run all the way. He said, "Where is it?"', draw: () => half(bands(h2, H, ['#2f3745', '#5b5e6a', '#96846f'], 51), f('M-4 160Q80 140 176 156V204H-4Z', BASALT[2]), man(88, 178, 2.1, { skin: '#c79068', c: ['#6d8a5f', '#4c6443'], hair: '#4a3528', arm: [18, -22] }), f('M118 128H138L134 150H122Z', '#a7adb0') + l('M118 128Q128 112 138 128', '#6e757c', 2), l('M50 100l-14 -3M46 116l-14 0M50 132l-12 4', '#fff', 2, 0.6)) },
      { half: 1, cap: 'Behind him there was somebody with a ladder. Behind her there was a light, and there was another one behind that.', draw: () => half(bands(h2, H, ['#232a38', '#454b5a', '#7a6e66'], 52), f('M-4 90Q80 70 176 84V204H-4Z', BASALT[1]) + f('M70 88Q110 100 84 124T100 164T40 204H140Q160 170 140 146T118 112T96 86Z', '#8a7f70'), Array.from({ length: 13 }, (_, i) => { const t = i / 12, y = 92 + t * 100, x = 92 + Math.sin(t * 8) * 22; return dot(x, y, 5 + t * 5, FIRE[1], 0.16) + dot(x, y, 1.6 + t * 1.6, FIRE[1]); }).join(''), man(62, 192, 1.5, { skin: '#84543a', c: ['#7b6aa0', '#54486f'], hair: '#26201e' }), l('M24 154L112 138M26 164L114 148M40 152V161M58 148V158M76 145V154M94 142V151', BRONZE[0], 2.6)) },
      { cap: 'They were still coming at midnight. There were some nurses, with a stretcher. There was a very large man with an accordion. There were sixty drummers, and they were all asking where the fire was. Nobody seemed to mind that there wasn\'t one.', draw: () => wide(bands(W, H, ['#1d2230', '#333947', '#5b544e'], 53), scatter(0, 0, W, 60, 24, 5, () => dot(0, 0, 1.1, '#fff')), f('M-4 140Q180 118 364 138V204H-4Z', BASALT[2]), glow(180, 120, 150, FIRE[1], 0.1), Array.from({ length: 24 }, (_, i) => at(12 + i * 15, 148 + (i % 3) * 7, 0.8, f('M-9 6L-7 -20Q0 -26 7 -20L9 6Z', ['#6d4458', '#7f8f75', '#46688a', '#35676b', '#7c3a37', '#a08a62'][i % 6]) + dot(0, -28, 6, ['#e6bd9c', '#c79068', '#84543a', '#efcdb4'][(i * 5) % 4]))).join(''), [[40, 188, '#6d4458'], [84, 194, '#ece7da'], [128, 186, '#c89a4c'], [226, 188, '#a97c48'], [276, 194, '#4f8a8b'], [324, 186, '#7b6049']].map(([x, y, c], i) => man(x, y, 1.55, { skin: ['#c79068', '#d9a882', '#c79068', '#c98f66', '#e6bd9c', '#e6bd9c'][i], c: [c, FELT[2]], hair: ['#8c8b88', '#5a4030', '#2f2620', '#5a4030', '#a9552f', '#d9b877'][i], beard: [null, null, '#2f2620', '#5a4030', null, null][i] })).join(''), man(180, 196, 1.75, { skin: '#d9a882', c: [BRONZE[1], BRONZE[2]], hair: '#8c8b88', beard: '#8c8b88' })) },
      { half: 1, say: 'We did hear you. That other time. It was the middle of January, and there was a wood in the way. I got as far as the river. I\'ve never known what to say about it.', who: 'The man with the bucket', draw: () => half(foundry(h2, H, 54), glow(86, 90, 90, FIRE[1]), face({ skin: 3, hair: 'short', tint: 'grey', beard: 'stubble', old: 1, soft: 1, chest: ['jerkin', ['#6d8a5f', '#4c6443'], FELT] }, 8, 32, 156)) },
      { half: 1, say: 'You could stop for some soup.', who: 'King Aldous', draw: () => half(foundry(h2, H, 55), glow(86, 90, 90, FIRE[1]), face({ ...ALDOUS, brow: undefined, soft: 1 }, 8, 32, 156, 1)) },
      { move: 1, say: 'It was cast into the small bell, on the inside, where you\'d never look. Black takes the pawn. They\'ve both been standing there being polite about it. Somebody had to go first.', who: 'King Aldous', draw: () => wide(foundry(W, H, 56), glow(90, 100, 110, FIRE[1]), face({ ...ALDOUS, brow: undefined, soft: 1 }, 6, 26, 142), sheet(262, 102, 172, 112, [], { r: -2 }), at(262, 102, 1, bell(0, -47, 38, { c: ['#e6d7b4', '#d9c79e', '#c4b083', '#c4b083'], tongue: 0, crack: 1 }) + serif('11... cxd4', 0, 12, 34, INK, ' font-weight="700"'), ' rotate(-2)')) }] },
  ];
};

const WORLDS = lights('carillon', [['#4b5057', '#2a2e34'], ['#1e222a', '#12151b']], [
  ['sleet', false, [280, 58, 14, '#eef1ee'], ['#56636f', '#808b92', '#aeb2ac'], ['#5e6b75', '#4b5862'], ['#6b7276', '#525a60', '#3b4249', '#282d34']],
  ['bronze', false, [92, 124, 20, '#ffcf8a'], ['#5f5d68', '#a68468', '#e0b57c'], ['#75695f', '#5d534d'], ['#7f7368', '#61584f', '#463f3a', '#302b28']],
  ['gulls', false, [170, 46, 14, '#ffffff'], ['#7992a0', '#a9bbbf', '#d3d6cb'], ['#7b8d95', '#647781'], ['#7f8787', '#626b6d', '#485155', '#31393d']],
  ['foundry', true, [310, 60, 13, '#e6e0d0'], ['#141820', '#262b35', '#4a3f3c'], ['#2a3038', '#1f242b'], ['#3d3f43', '#2d3035', '#202329', '#15181c']],
  ['uphill', false, [60, 136, 20, '#ffb98a'], ['#3d4458', '#7d6874', '#cf9b84'], ['#565867', '#434552'], ['#64616a', '#4d4b55', '#383841', '#26262e']],
]);
const basalt = `<path d="M-16 0V-14L-12 -17L-8 -14V-27L-4 -30L0 -27V-38L5 -41L9 -38V-20L13 -22L17 -20V0Z" fill="#5b6168"/><path d="M-10 -15.500L-8 -14V0H-10ZM-2 -28.500L0 -27V0H-2ZM7 -39.500L9 -38V0H7ZM15 -21L17 -20V0H15Z" fill="#282d34"/><path d="M-8 -14V0M0 -27V0M9 -20V0" stroke="#282d34" stroke-width="1.200"/>`;
const belly = (c) => `<path d="M-3 -34V-38H3V-34" stroke="#46301b" stroke-width="2" fill="none"/><path d="M-4 -34H4Q11 -32 11 -22Q11 -9 18 -3L16 0H-16L-18 -3Q-11 -9 -11 -22Q-11 -32 -4 -34Z" fill="${c[0]}"/><path d="M2 -34H4Q11 -32 11 -22Q11 -9 18 -3L16 0H7Q9 -20 2 -34Z" fill="${c[1]}"/><path d="M-11 -21Q0 -17 11 -21M-16 -4Q0 1 16 -4" stroke="${c[2]}" fill="none"/>`;
const frame23 = `<path d="M-20 0L-13 -40M20 0L13 -40M-18 -40H18" stroke="#665c50" stroke-width="4" stroke-linecap="round"/><path d="M-3 -38H3Q8 -36 8 -28Q8 -19 13 -14H-13Q-8 -19 -8 -28Q-8 -36 -3 -38Z" fill="#d19a55"/><path d="M2 -38H3Q8 -36 8 -28Q8 -19 13 -14H5Q7 -27 2 -38Z" fill="#a06f35"/><circle cx="0" cy="-11" r="2.600" fill="#46301b"/>`;
const wrack = `<path d="M-12 0Q-16 -8 -10 -14M-6 0Q-5 -12 -10 -20M0 0Q2 -14 -2 -24M6 0Q8 -11 14 -17M11 0Q15 -5 20 -7" stroke="#52836f" stroke-width="2.600" fill="none" stroke-linecap="round"/>`;
const ladle = `<path d="M-13 0Q-16 -16 -12 -18H10Q14 -16 11 0Z" fill="#3e444b"/><path d="M4 -18H10Q14 -16 11 0H4Z" fill="#282d34"/><ellipse cx="-1" cy="-18" rx="12" ry="3.600" fill="#ff9b45"/><ellipse cx="-2" cy="-18.500" rx="7.500" ry="2" fill="#ffd27a"/><path d="M11 -14L30 -24" stroke="#665c50" stroke-width="3" stroke-linecap="round"/><circle cx="-1" cy="-20" r="16" fill="#ff9b45" opacity=".14"/>`;
const gull = `<path d="M-5 0V-30H5V0Z" fill="#665c50"/><path d="M1 -30H5V0H1Z" fill="#433c35"/><path d="M-13 -34Q-8 -42 2 -41Q6 -47 11 -44L16 -42L11 -40Q10 -31 0 -31Q-8 -31 -13 -34Z" fill="#dfe7e6"/><path d="M-14 -34Q-6 -39 4 -36Q0 -31 -6 -32Z" fill="#8b979c"/><circle cx="9" cy="-43" r=".9" fill="#23282e"/>`;
const PROPS = [[prop(17, basalt), 18, 42, 12], [prop(16, belly(BRONZE)), 18, 38, 4], [prop(15, belly(['#7fb3a0', '#52836f', '#3a6153'])), 17, 38, 3], [prop(19, frame23), 21, 42, 3], [prop(14, wrack, 1), 18, 26, 6], [prop(13, ladle), 20, 26, 2], [prop(8, gull), 15, 46, 2]];
const HORIZON = 'M-10 230V150H20V132H36V108H52V120H66V146H110V158H190V152H230V136H248V104H264V82H282V96H298V122H316V142H352V128H370V148H410V240H-10Z';
const beyond = (a, b) => `<path d="M-10 156H410V204H-10Z" fill="${b}" opacity=".6"/><path d="M0 164h40M70 172h60M150 162h50M210 176h70M300 166h44M20 182h50M330 184h60" stroke="#fff" stroke-width="1.600" opacity=".28"/><path d="M36 108V150M52 120V150M264 82V150M282 96V150M298 122V150" stroke="${a}" stroke-width="2.200" opacity=".5"/>`;
const PLACES = places(`
Sideways Sleet | It isn't falling. It's visiting.
The First Bell | It's a D. It's a bit chilly for a D.
What? | I said it's a D.
Mind the Step | She did tell you.
Felt Hats | They're nice and warm. You can't hear a word, but it's nice and warm.
Humming Knees | It wears off by Thursday.
A Long Breath | They all take it at once. Hold on to something.
Salt Rope | Your hands'll smell of it for a week.
The Tenor | She sulks if she isn't rung first.
Black Pillars | The sea made them, and it's ever so proud.
Fog Bell | They've kept it in. It hasn't anything to do now.
Gull Post | He's got a favourite bell. He'd rather not say.
Green Bell | It's been out in the weather. Haven't we all?
Hot | You'd been told.
The Pit | There's straw at the bottom, in case.
Nine Chains | Four would do it. He counted again in the night.
You Could Keep a Cow In It | They tried it. She liked the acoustics.
Eleven Years | He did the lettering with his eyes shut.
A Bit More Polishing | You can see your face in it. You can see his, too.
Supper, Instead | It's stew.
The Harbour | They built it back. They used stone.
One Small Bell | It's got a dent in the lip, from the hammer.
January | It goes very quiet, along here.
Snapped Rope | He's got the end of it in a drawer.
A Hoarse Voice | He never quite got it back.
Number Two | It wasn't loud enough.
Number Forty-Six | Nor was that.
Number Two Hundred | It's lovely, that one. It wasn't loud enough.
A Lost Sheep | You've heard that noise before, haven't you?
Five to Six | That's the only bit of quiet that there is. They have their tea in it.
Tilda's Tower | Two hundred and six steps. She does them in her slippers.
Last March | It's been ready since then.
Beeswax | There's four hundredweight of it.
The Loose End | Somebody's got to pick it up.
Eight to Pull | You're one. That's seven.
Behind You | He took hold of it as well.
In It | It's not a sound. It's a sort of place.
All the Gulls | They'd only just sat down.
Over the Sea | They heard it on the island. They put their boots on.
Over the Trees | A clock stopped to listen.
The Wall | You can see the whole road from here.
Nobody Yet | It's uphill.
Give It a Minute | It's a long one.
A Bucket | He'd run eleven miles. There was still some water in it.
The Ladder | It's hers. She doesn't go anywhere without it.
All Those Lights | Count them, if you like.
Where's the Fire? | There isn't one. Come in.
As Far as the River | It had been frozen, and then it hadn't.
Soup for Six Hundred | They're using a bell.
The Carillon | They can hear you coming. They've put the light on.`);

const ring23 = f('M-15 -32L-13 -78Q0 -87 13 -78L16 -32Z', FELT[0]) + f('M4 -83Q10 -82 13 -78L16 -32H7Z', FELT[1]) + l('M-15 -42H16', BRONZE[1], 4) + dot(1, -92, 9.5, '#d9a882') + f('M-13 -84Q-17 -114 1 -115Q18 -114 14 -86L8 -90V-98H-7V-88Z', FELT[1]) + f('M4 -115Q18 -113 14 -86L8 -90V-98H6Q12 -108 4 -115Z', FELT[2]) + dot(-3, -90, 5, FELT[0]) + dot(6, -92, 1.3, K) + l('M12 -72L30 -100', FELT[1], 7) + l('M-9 -70L22 -58', FELT[0], 7) + dot(31, -102, 4, '#d9a882') + bell(33, -104, 14, { turn: -28 }) + l('M52 -92Q60 -84 60 -74M58 -100Q70 -90 70 -74', FOAM, 2, 0.6);
const WAR = {
  army: {
    foot: { gait: 'march', body: ring23, legs: [[-6, -33, 33, 8, BASALT[1]], [8, -33, 33, 8, BASALT[2]]] },
    flag: (s) => l('M0 0V-150', FELT[2], 3.4) + f(`M0 -150Q24 ${-157 - s * 4} 52 ${-149 + s * 3}V${-105 + s * 3}Q24 ${-113 - s * 3} 0 -106Z`, SEA[1]) + bell(26, -148 - s, 16, { crack: 1, tongue: 0 }), dust: '#cfd6d6' },
  stone: ({ pawn, drum, ring, part, ball, M, V, pole }) => { const b = (x, y, z, r, tilt = 0) => { const T = M(x, y, z, 0, 0, tilt); return [[drum(r * 0.55, r * 0.62, r * 0.8, M(0, 0, 0), 1)], [drum(r * 0.62, r, r * 0.75, M(0, -r * 0.77, 0), 1)], [ring(r, r * 0.09, M(0, -r * 1.12, 0, Math.PI / 2, 0, 0), 1)], [part(r * 0.55, M(0, r * 0.38, 0), 1, 0, Math.PI * 2, 0, 1.57)], [ball(r * 0.22, 0, -r * 1.3, 0, 2)]].map(([[g, m, k]]) => [g, T.clone().multiply(m), k]); }; return [pawn(), part(0.185, M(0, 0.83, 0), 2, 0, Math.PI * 2, 0, 1.7), ball(0.06, 0, 0.76, 0.17, 2), ball(0.06, 0, 0.76, -0.17, 2), ring(0.155, 0.018, M(0, 0.6, 0, Math.PI / 2, 0, 0), 1), pole(V(0.05, 0.62, 0.12), V(0.3, 0.98, 0.16), 0.035), ...b(0.34, 1.02, 0.16, 0.15, -0.5), ...b(0.24, 0.42, -0.22, 0.09)]; },
  mat: [[0.05, 0.036, 0.024], [0.2, 0.145, 0.09], [1, 0.62, 0.26], [0.036, 0.042, 0.05], 0.36], best: 'bqr',
  lines: ['I can\'t hear you. I\'ve written it down.', 'They rang one bell, and the whole left wing sat down.', 'It\'s sleeting sideways. It\'s only got the one half of me.', 'We\'ve put wool in our ears. Now nobody knows when to charge.', 'Venn thinks that it\'s dinner time. He\'s thought so nine times.', 'My helmet\'s an F sharp. They\'ve found that out.', 'They all breathed in, and we all ran.', 'They stopped for five minutes at five to six. We didn\'t know what to do with ourselves.', 'We\'ve got one of their bells. We rang it by accident. We\'ve given it back.', 'It isn\'t the big ones. It\'s the little one, at the back. It sounds like my gran calling the hens in.', 'I\'ve seen one of them crying under his hat. He says that it\'s the wind.', 'The cook\'s soup had rings in it.', 'They can knock a man over from sixty yards with a G.', 'We crept up. They\'d hung very small bells on the grass.', 'We\'ve started to hum. It helps.', 'There\'s one up there that they never ring. They go round it on tiptoe.', 'We\'re at the bottom of the tower. It\'s two hundred and six steps. We\'ve sent Venn.', 'You can feel it in the walls. It\'s as if the place has got a pulse.', 'They\'ve only got the ropes left, and they\'re all holding one.', 'He\'s got his back to the big bell, with his arms out, like you\'d stand in front of a child.'],
};
const AIR = { n: 48, tones: ['#ffffff', '#dbe4e8'], born(p, w, h, first, rnd) { p.x = rnd(0, 1.3) * w; p.y = first ? rnd(0, 1) * h : -12; p.v = rnd(210, 330); p.ice = Math.random() > 0.45; }, move(p, dt, wind, u) { const gust = 1 + 0.35 * Math.sin(p.t * 0.9); p.x -= p.v * 1.15 * gust * u * dt; p.y += p.v * 0.62 * u * dt; if (p.x < -20 * u) { p.x += 1.3 * 500 * u; } }, draw(g, p, u) { g.globalAlpha = p.ice ? 0.75 : 0.35; g.lineWidth = (p.ice ? 1.8 : 0.9) * u; const t = (p.ice ? 4 : 13) * u * p.z; g.beginPath(); g.moveTo(p.x, p.y); g.lineTo(p.x + t, p.y - t * 0.54); g.stroke(); } }; // half rain and half ice, and in a hurry
const call = (tone, k) => { const b = (q, d, v) => { [[0.5, 1, 3.4], [1, 0.8, 2.6], [1.19, 0.55, 2], [1.5, 0.35, 1.5], [2, 0.5, 1.2], [2.74, 0.22, 0.7]].forEach(([m, a, n]) => tone({ freq: q * m, dur: n, type: 'sine', gain: 0.012 * v * a, delay: d })); tone({ freq: q * 5.2, dur: 0.05, type: 'triangle', gain: 0.006 * v, delay: d }); }; b(294, 0, 1); b(392, 0.8, 0.6); b(330, 1.5, 0.45); if (k > 0.5) b(247, 2.6, 0.3); if (k > 0.85) b(98, 0.2, 1.2); }; // near, and far, and once in a while the big one
const LAND = { name: 'Norring', queen: 'King Aldous Norr, the Bellfounder', worlds: WORLDS, places: PLACES, seat: carillon, seatW: 104, home: 'the Carillon', kind: 'carillon', props: PROPS, horizon: HORIZON, beyond, war: WAR, air: AIR, call };

return { LAND, STORY: NORRING };
})();

export const LAND24 = (() => {
// The twenty-fourth land: the Isle of Harn, where every king in the west sends the people he can't stand. Queen Sigrun, the worst of them, by a show of hands.

const TAR = ['#6a5546', '#4a3a31', '#2f2520'], WOODS = [['#8c6f55', '#65503d'], ['#6f7f80', '#4d5b5e'], ['#9a5a45', '#6d3d2f'], ['#77794f', '#545638']], SAND = ['#d9c8a0', '#b7a37a', '#8a7a5b'], SEA = ['#3a6a78', '#284e5d', '#193642'], SAIL = ['#e9dfc8', '#bfb193'], PLUM = ['#6b3f5b', '#472a3d'], AUR = ['#7fe0b0', '#5fb8c9', '#a78bd0'], IRON = ['#8b9298', '#5b6268'], NIGHT = ['#121a2c', '#1d2c42', '#304a5c'], GLOW = '#ffd28a', FOAM = '#dce9e6', INK = '#232430';
const SIGRUN = { skin: 1, hair: 'wild', tint: 'black', brow: 'sly', scar: 1, chest: ['coat', PLUM, IRON] };
const GAMBLE = { skin: 5, hair: 'none', beard: 'goatee', tint: 'black', patch: 1, brow: 'sly', chest: ['doublet', ['#8d3b35', '#5f2624'], SAIL] };
const PETRA = { skin: 1, hair: 'bun', tint: 'fair', specs: 1, round: 1, chest: ['shirt', SAIL, PLUM] };

/** The lights in the north: hanging cloth, made of nothing. */
const aurora = (w, h, seed = 3) => { const R = rng(seed); let o = ''; for (let b = 0; b < 3; b++) { let x = -20, d = ''; const y0 = h * (0.12 + b * 0.09); const pts = []; for (; x < w + 40; x += 24) pts.push([x, y0 + Math.sin(x / 46 + b * 2 + seed) * 13 + R() * 5]); for (let i = 0; i < pts.length - 1; i++) { const [a, p] = pts[i], [c, q] = pts[i + 1], t = 34 + R() * 34; d += `M${a.toFixed(0)} ${p.toFixed(0)}L${c.toFixed(0)} ${q.toFixed(0)}L${(c + 4).toFixed(0)} ${(q + t).toFixed(0)}L${(a + 4).toFixed(0)} ${(p + t * 0.7).toFixed(0)}Z`; } o += f(d, AUR[b], 0.26) + l(`M${pts.map((p) => p.map((v) => v.toFixed(0)).join(' ')).join('L')}`, AUR[b], 2.4, 0.6); } return o; };
const stars = (w, h, n, seed = 4) => scatter(0, 0, w, h, n, seed, () => dot(0, 0, 1.1, '#fff', 0.8));
const shore = (w, h, seed = 3, { sky = NIGHT, lights: on = 1 } = {}) => bands(w, h, sky, seed) + stars(w, h * 0.5, Math.round(w / 12), seed) + (on ? aurora(w, h, seed) : '') + f(`M-4 ${h * 0.58}H${w + 4}V${h + 4}H-4Z`, SEA[1]) + f(`M-4 ${h * 0.67}Q${w * 0.3} ${h * 0.64} ${w * 0.6} ${h * 0.68}T${w + 4} ${h * 0.66}V${h + 4}H-4Z`, SEA[2]) + l(`M${w * 0.06} ${h * 0.63}h${w * 0.16}M${w * 0.42} ${h * 0.62}h${w * 0.2}M${w * 0.7} ${h * 0.71}h${w * 0.18}M${w * 0.2} ${h * 0.73}h${w * 0.14}`, on ? AUR[0] : FOAM, 1.5, 0.45) + f(`M-4 ${h * 0.82}Q${w * 0.25} ${h * 0.77} ${w * 0.55} ${h * 0.81}T${w + 4} ${h * 0.79}V${h + 4}H-4Z`, SAND[1]) + l(`M-4 ${h * 0.82}Q${w * 0.25} ${h * 0.77} ${w * 0.55} ${h * 0.81}T${w + 4} ${h * 0.79}`, FOAM, 3, 0.8) + f(`M-4 ${h * 0.93}Q${w * 0.4} ${h * 0.88} ${w + 4} ${h * 0.92}V${h + 4}H-4Z`, SAND[2]);
const inn = (w, h, seed = 7) => bands(w, h, ['#241d1d', '#3a2c27', '#554034'], seed) + l(Array.from({ length: 5 }, (_, i) => `M-4 ${22 + i * 34 + (i % 2) * 4}Q${w / 2} ${14 + i * 34} ${w + 4} ${24 + i * 34}`).join(''), TAR[2], 2, 0.7);
const chain = (x, y, s, c = IRON) => at(x, y, s, [[-24, 0], [-13, 0]].map(([a, b], i) => i ? `<rect x="${a - 7}" y="-2" width="14" height="4" rx="2" fill="${c[1]}"/>` : `<ellipse cx="${a}" cy="${b}" rx="8" ry="5.500" fill="none" stroke="${c[0]}" stroke-width="3.600"/>`).join('') + l('M-1 -5Q-10 -6 -10 0T-1 5', c[0], 3.6) + l('M6 -7Q14 -9 17 -4M7 6Q15 8 17 2', c[0], 3.6) + `<rect x="13" y="-2" width="14" height="4" rx="2" fill="${c[1]}"/><ellipse cx="30" cy="0" rx="8" ry="5.500" fill="none" stroke="${c[0]}" stroke-width="3.600"/>` + l('M1 -12l-3 -7M7 -13l3 -7M4 12l0 7', c[0], 1.6));
const ROGUES = [['#8d3b35', '#5f2624', '#84543a', '#26201e'], ['#46688a', '#2f4763', '#e6bd9c', '#a9552f'], ['#7f8f75', '#56654f', '#c79068', '#4a3528'], ['#c89a4c', '#8f6a30', '#efcdb4', '#d9b877'], ['#6b3f5b', '#472a3d', '#a97350', '#8c8b88'], ['#5b6268', '#3b4146', '#e6bd9c', '#e8e6e0']];
const rogue = (x, y, s, i = 0, o = {}) => { const [a, b, skin, hair] = ROGUES[i % 6], h = [f('M-13 -50Q0 -60 13 -50Q0 -54 -13 -50Z', INK) + f('M-7 -51Q0 -64 7 -51Z', INK), f('M-8 -50Q-9 -60 0 -59Q9 -59 8 -50Z', '#b4453a') + f('M8 -52l8 3l-6 3Z', '#b4453a'), '', f('M-5 -53V-66H7V-53H11V-51H-9V-53Z', TAR[2]), l('M-7 -50H7', '#b4453a', 2.4), f('M-9 -46Q-10 -60 0 -60Q10 -60 9 -46L5 -50H-5Z', PLUM[0])][i % 6]; return man(x, y, s, { skin, c: [a, b], hair, hat: h, beard: i % 3 === 0 ? hair : null, ...o }); };

/** Drift: a castle of ship's timbers, every beam from a different wreck. k = 0 (half a boat, upside down) … 1. */
function drift(k = 1, lit = false) {
  const g = lit ? GLOW : '#1b1f28', port = (x, y, r = 3.4) => dot(x, y, r + 1.4, IRON[1]) + dot(x, y, r, g); let o = '<ellipse cx="0" cy="6" rx="110" ry="7" fill="#193642" opacity=".4"/>';
  const hull = (x, y, s, i, flip) => at(x, y, s, f('M-34 0Q-36 -26 -14 -40Q0 -48 14 -40Q36 -26 34 0Z', WOODS[i][0]) + f('M6 -44Q12 -42 14 -40Q36 -26 34 0H20Q24 -26 6 -44Z', WOODS[i][1]) + l('M-33 -10Q0 -16 33 -10M-29 -21Q0 -28 29 -21M-20 -33Q0 -40 20 -33', TAR[2], 1.3, 0.8) + l('M0 -45V-3', TAR[2], 2), flip ? ' scale(-1 1)' : '');
  if (k > 0.55) { o += hull(-74, 4, 0.82, 1) + port(-84, -8) + port(-68, -9); o += f('M46 4V-64H98V4Z', WOODS[2][0]) + f('M82 -64H98V4H82Z', WOODS[2][1]) + l('M46 -14H98M46 -30H98M46 -46H98M62 -64V-46M76 -46V-30M58 -30V-14', TAR[2], 1.2, 0.8) + f('M40 -62L72 -82L104 -62Z', WOODS[1][1]) + port(60, -22) + port(80, -38) + port(62, -54); }
  if (k > 0.25) o += f('M-56 4L-50 -78H-14L-18 4Z', WOODS[3][0]) + f('M-26 -78H-14L-18 4H-32Z', WOODS[3][1]) + l('M-55 -12H-18M-53 -30H-17M-52 -48H-16M-51 -64H-15M-40 -64V-48M-30 -48V-30M-44 -30V-12', TAR[2], 1.2, 0.8) + f('M-56 -78Q-54 -92 -32 -98Q-10 -92 -8 -78Z', WOODS[0][1]) + port(-34, -40) + port(-36, -20);
  o += hull(0, 4, 1.12, 0) + f('M-10 4V-14Q0 -26 10 -14V4Z', TAR[2]) + f('M-7 4V-13Q0 -21 7 -13V4Z', g) + port(-20, -10) + port(20, -10) + at(0, -30, 0.3, chain(0, 0, 1));
  if (k > 0.25) o += f('M10 -44L14 -108H46L50 -44Z', WOODS[1][0]) + f('M34 -108H46L50 -44H38Z', WOODS[1][1]) + l('M11 -60H49M12 -76H48M13 -92H47M24 -92V-76M36 -76V-60', TAR[2], 1.2, 0.8) + f('M8 -106L30 -122L52 -106Z', WOODS[2][1]) + port(28, -68) + port(30, -99);
  if (k > 0.55) o += l('M-32 -98V-150M-32 -138H-8M-32 -138H-54', TAR[1], 3) + f('M-52 -136H-10Q-14 -118 -10 -104Q-31 -110 -52 -104Q-48 -120 -52 -136Z', SAIL[0]) + f('M-24 -136H-10Q-14 -118 -10 -104Q-17 -107 -24 -107Q-20 -120 -24 -136Z', SAIL[1]) + box(-24, -124, 8, 8, '#7a8f95') + f('M-39 -148H-25L-27 -154H-37Z', TAR[1]) + l('M-32 -142L30 -120M-32 -142L-74 -30', TAR[1], 0.9);
  if (k > 0.8) o += f('M86 -80Q92 -96 104 -98Q112 -98 110 -92Q104 -94 98 -82Z', '#c89a4c') + dot(108, -93, 2, '#d9a882') + l('M30 -122V-150', TAR[1], 2) + f('M30 -150Q46 -155 62 -149V-130Q46 -136 30 -131Z', PLUM[0]) + chain(46, -141, 0.36, SAIL) + l('M-96 4L-112 8M98 4L112 8', TAR[1], 3);
  return at(0, 0, 0.86, o);
}

const HARN = (panel) => {
  const W = 360, H = 200, h2 = 172, wide = (...p) => panel(W, ...p), half = (...p) => panel(h2, ...p);
  return [
    { id: '24-open', at: 23001, title: 'The Isle of Harn', opening: true, page: [
      { cap: 'You could only walk there at low tide, along a bit of sand. There was a notice in the middle of it. It had been signed by eleven different kings.', draw: () => wide(shore(W, H, 3), at(282, 134, 0.5, drift(1, true)), f('M-4 204L130 172Q180 150 262 142L268 146Q200 160 176 180L170 204Z', SAND[0]) + l('M20 200L132 172Q180 152 262 142', FOAM, 2, 0.7), l('M112 186V128', TAR[0], 5), f('M70 88H156V136H70Z', TAR[0]) + f('M140 88H156V136H140Z', TAR[1]) + serif('KEEP THEM', 110, 109, 13, SAIL[0], ' font-weight="700"') + serif('and don\'t write', 110, 125, 10, SAIL[0]), king(38, 188, 1.3)) },
      { half: 1, say: 'Name? Who threw you out? Was it for arson, or was it for being right?', who: 'Gamble, on the gate', draw: () => half(shore(h2, H, 4), face(GAMBLE, 8, 32, 156)) },
      { half: 1, say: 'Nobody\'s thrown me out. I\'m a king.', who: 'Bram', draw: () => half(shore(h2, H, 5), bust(11, 'idle', 8, 30, 156)) },
      { half: 1, say: 'We\'ve got four of those. They\'re doing the washing up.', who: 'Gamble', draw: () => half(shore(h2, H, 6), face(GAMBLE, 8, 32, 156, 1)) },
      { half: 1, cap: 'They were, too.', draw: () => half(inn(h2, H, 7), glow(86, 80, 90), box(0, 150, h2, 54, TAR[0]), box(0, 146, h2, 6, WOODS[0][0]), f('M30 146V124H140V146Z', IRON[1]) + scatter(34, 112, 100, 12, 24, 5, () => dot(0, 0, 4.4, '#fff', 0.85)), [30, 68, 106, 144].map((x, i) => at(x, 112, 1.35, dot(0, -14, 7, ['#e6bd9c', '#c79068', '#84543a', '#efcdb4'][i]) + dot(-2.500, -15, 1, K) + dot(2.500, -15, 1, K) + f('M-9 14L-8 -5Q0 -9 8 -5L9 14Z', ['#8d3b35', '#46688a', '#7f8f75', '#c89a4c'][i]) + f('M-7 -18L-8 -26L-3 -22L0 -28L3 -22L8 -26L7 -18Z', '#e2ad4b') + f('M-5 -1H5V14H-5Z', SAIL[0]))).join('')) }] },
    { id: '24-vote', at: 23200, title: 'A show of hands', page: [
      { half: 1, say: 'They all sent us here. Every king there is. Thieves, poets, a man who whistled. So we had a vote, and they picked the worst one.', who: 'Queen Sigrun', draw: () => half(inn(h2, H, 11), glow(86, 90, 90), face(SIGRUN, 8, 32, 156)) },
      { half: 1, say: 'And how\'s it gone?', who: 'Bram', draw: () => half(inn(h2, H, 12), glow(86, 90, 90), bust(11, 'think', 8, 30, 156)) },
      { half: 1, say: 'It\'s gone very well, actually. It\'s a bit embarrassing.', who: 'Queen Sigrun', draw: () => half(inn(h2, H, 13), glow(86, 90, 90), face({ ...SIGRUN, brow: undefined }, 8, 32, 156, 1)) },
      { cap: 'There was a library. The burglars had put the locks on. The poisoner did the teas. There was a man who\'d been banished for never doing as he was told, and nobody ever told him to do anything, and he was always early.', draw: () => wide(inn(W, H, 14), glow(180, 70, 120), [44, 84].map((y) => box(16, y, 170, 5, TAR[0]) + Array.from({ length: 17 }, (_, i) => box(20 + i * 9.6, y - 18 - (i * 5) % 7, 7.6, 18 + (i * 5) % 7, ['#8d3b35', '#46688a', '#7f8f75', '#c89a4c', '#6b3f5b'][(i * 3) % 5])).join('')).join(''), at(272, 138, 1, table(130, 0, [WOODS[0][0], TAR[1]])), at(248, 138, 1, f('M-13 0Q-18 -16 0 -18Q18 -16 13 0Z', IRON[0]) + l('M13 -10Q22 -12 22 -20M-13 -12Q-22 -10 -14 -3M0 -18v-4', IRON[0], 3)), [290, 312].map((x) => box(x - 5, 130, 10, 8, SAIL[0])).join(''), rogue(66, 188, 1.6, 1), rogue(120, 192, 1.6, 4), rogue(272, 134, 1.4, 5, { arm2: [-16, -20] }), rogue(196, 190, 1.6, 0)) }] },
    { id: '24-fight', at: 23400, title: 'Everyone, thrown out by everyone else', page: [
      { cap: 'They didn\'t fight like an army. They fought like a pub. Somebody picked his pocket, and somebody else gave it back. He got tripped up by a bishop.', draw: () => wide(shore(W, H, 21), rogue(40, 186, 1.6, 3, { arm: [16, -44] }), rogue(92, 192, 1.6, 1, { flip: 1, arm: [15, -26] }), king(140, 188, 1.6, { arm: [18, -40] }), rogue(196, 190, 1.6, 0, { arm: [16, -50], hold: l('M0 6L6 -20', IRON[0], 2.6) }), rogue(246, 184, 1.6, 2, { flip: 1, arm: [18, -36], hold: at(0, 0, 0.7, l('M0 8V-14', TAR[0], 3) + `<ellipse cx="0" cy="-20" rx="9" ry="7" fill="${IRON[1]}"/>`) }), man(302, 190, 1.7, { skin: '#e6bd9c', c: [INK, '#121319'], dress: 1, hair: null, hat: f('M-8 -51Q0 -76 8 -51Z', SAIL[0]) + l('M0 -66V-54M-4 -60H4', '#c89a4c', 1.6), arm2: [-16, -18] })) },
      { half: 1, say: 'I was thrown out for a joke. It took him till the Thursday to get it.', who: 'Gamble', draw: () => half(shore(h2, H, 22), face(GAMBLE, 8, 32, 156)) },
      { half: 1, say: 'I corrected his spelling. It was on a treaty. It was rather a big mistake.', who: 'Petra, a clerk', draw: () => half(shore(h2, H, 23), face(PETRA, 8, 32, 156)) },
      { half: 1, cap: 'It had said "piece". So there wasn\'t any.', draw: () => half(inn(h2, H, 24), sheet(86, 100, 136, 142, [], { r: -3, c: SAIL }), at(86, 100, 1, serif('We do hereby', 0, -40, 13, INK, ' font-style="italic"') + serif('declare', 0, -23, 13, INK, ' font-style="italic"') + serif('PIECE', 0, 10, 30, INK, ' font-weight="700"') + l('M-44 16q6 -5 11 0t11 0t11 0t11 0t11 0t11 0t11 0t11 0', '#b4453a', 2.4) + dot(38, 48, 13, '#8d3b35') + dot(38, 48, 9, '#a94a42') + l('M-54 50q8 -9 14 0t14 -2t18 0', INK, 1.4), ' rotate(-3)')) },
      { half: 1, say: 'And what did you do?', who: 'Bram', draw: () => half(shore(h2, H, 25), bust(11, 'idle', 8, 30, 156)) }] },
    { id: '24-back', at: 23600, title: 'The other thing', page: [
      { half: 1, say: 'I asked a question. Never mind. It was twenty years ago, and I wasn\'t even being clever.', who: 'Queen Sigrun', draw: () => half(shore(h2, H, 31), face({ ...SIGRUN, brow: 'hard' }, 8, 32, 156)) },
      { cap: 'There was a letter box at the end of the sand. It was a very smart one, and it was painted every spring. She went down to it every morning. She said that it was for the walk.', draw: () => wide(shore(W, H, 32, { sky: ['#5f7488', '#a28f96', '#e0b894'], lights: 0 }), f('M-4 204L120 170Q200 158 364 164V204Z', SAND[0]), at(212, 178, 1.5, box(-4, -22, 8, 22, TAR[1]) + f('M-15 -22V-46Q-15 -56 0 -56Q15 -56 15 -46V-22Z', '#a94a42') + f('M6 -55Q15 -54 15 -46V-22H6Z', '#7a312c') + box(-10, -44, 20, 4, INK)), man(160, 184, 1.8, { skin: '#e6bd9c', c: PLUM, hair: '#26222a', arm: [20, -40] }), scatter(20, 10, 320, 50, 7, 6, () => l('M-6 0Q-3 -4 0 0Q3 -4 6 0', INK, 1.6))) },
      { half: 1, say: 'We\'d just like to be asked back. All of us. That\'s all. Just the once.', who: 'Queen Sigrun', draw: () => half(shore(h2, H, 33, { sky: ['#5f7488', '#a28f96', '#e0b894'], lights: 0 }), face({ ...SIGRUN, brow: undefined, eyes: 'tired' }, 8, 32, 156)) },
      { half: 1, say: 'You\'d go?', who: 'Bram', draw: () => half(shore(h2, H, 34, { sky: ['#5f7488', '#a28f96', '#e0b894'], lights: 0 }), bust(11, 'think', 8, 30, 156)) },
      { half: 1, say: 'Good grief, no. We\'d say no. We\'ve practised it.', who: 'Queen Sigrun', draw: () => half(shore(h2, H, 35, { sky: ['#5f7488', '#a28f96', '#e0b894'], lights: 0 }), face({ ...SIGRUN, brow: 'sly' }, 8, 32, 156, 1)) }] },
    { id: '24-ask', at: 23800, title: 'Bram writes some letters', page: [
      { half: 1, cap: 'He\'d got a lot of crowns by then, and they all came with writing paper.', draw: () => half(inn(h2, H, 41), glow(60, 70, 80), box(0, 150, h2, 54, WOODS[0][0]) + box(0, 146, h2, 5, WOODS[0][1]), at(32, 146, 0.9, candle(1)), sheet(110, 158, 80, 40, [], { r: -8 }), l('M82 156q6 -4 11 0t11 -1t11 0t11 -1M84 164q6 -4 11 0t11 -1t11 0', INK, 1.3), f('M176 204L150 176Q138 164 124 166L116 172L124 180L140 184L156 204Z', '#d9a98a') + f('M118 172L150 110L156 108L154 118L124 174Z', SAIL[0]) + l('M118 173L152 112', SAIL[1], 1)) },
      { half: 1, cap: 'It took nine days. Then there was a boat, and there was a sack in it.', draw: () => half(shore(h2, H, 42, { sky: ['#5f7488', '#a28f96', '#e0b894'], lights: 0 }), at(80, 156, 1.5, f('M-40 -12Q-34 8 -20 8H22Q36 6 42 -14Q0 -4 -40 -12Z', WOODS[2][0]) + f('M10 -9Q30 -10 42 -14Q36 6 22 8H8Z', WOODS[2][1]) + f('M-14 -10Q-18 -32 -6 -34L-8 -40H6L4 -34Q18 -30 14 -9Z', SAND[0]) + f('M4 -34Q18 -30 14 -9H6Q10 -22 4 -34Z', SAND[2]) + l('M-8 -35H6', TAR[1], 2)), l('M4 176H60M96 180H166', FOAM, 2, 0.7)) },
      { cap: 'She read them out from the top step. "Dear Gamble. I have now thought about the joke. Please come home." "Dear Petra, it was a W." There were two hundred and twelve of them. You could\'ve heard a pin drop, except that somebody had stolen the pin.', draw: () => wide(shore(W, H, 43), at(60, 160, 0.62, drift(0.9, true)), f('M20 176H110V204H4Z', WOODS[0][1]), man(74, 178, 1.9, { skin: '#e6bd9c', c: PLUM, hair: '#26222a', arm: [16, -36], arm2: [2, -34], hold: at(-5, -4, 1, f('M-7 -8H9V9H-7Z', SAIL[0])) }), Array.from({ length: 11 }, (_, i) => rogue(138 + i * 20.5, 180 + (i % 3) * 7, 1.35, i * 5, { arm: null })).join('')) }] },
    { id: '24-no', at: 24000, title: 'No, thank you', page: [
      { cap: 'They\'d practised it for twenty years. They counted three, and they all said it. It was the best moment of most of their lives. Four of the kings cried into the washing up.', draw: () => wide(shore(W, H, 51), Array.from({ length: 9 }, (_, i) => rogue(22 + i * 40, 188 + (i % 2) * 8, 1.7, i, { arm: [14, -60], arm2: [-14, -60] })).join(''), serif('NO, THANK YOU', 180, 58, 30, SAIL[0], ' font-weight="700" letter-spacing="2"')) },
      { half: 1, cap: 'Then they went in and had their tea. Two of them did go home, in the end. One of them came back on the Friday.', draw: () => half(shore(h2, H, 52), at(60, 146, 0.5, drift(1, true)), f('M60 164Q120 160 176 176V204H20Z', SAND[0]), rogue(112, 190, 1.7, 3, { flip: 1 }), at(142, 190, 1, f('M-10 0V-14H12V0Z', TAR[0]) + l('M-4 -14V-19H6V-14', TAR[1], 2))) },
      { half: 1, say: 'Your one hasn\'t come.', who: 'Bram', draw: () => half(inn(h2, H, 53), glow(86, 90, 90), bust(11, 'idle', 8, 30, 156)) },
      { half: 1, say: 'No. Well, it wouldn\'t. He died, and I should think he was still frightened. I was nine. They\'d got that old picture up, with the two chairs. I put my hand up, and I said, "Who was playing white?"', who: 'Queen Sigrun', draw: () => half(inn(h2, H, 54), glow(86, 90, 90), face({ ...SIGRUN, brow: undefined }, 8, 32, 156)) },
      { half: 1, cap: 'Nobody had said a word. The whole court had just looked at the floor. That\'s how she\'d known that it was a good one.', draw: () => half(bands(h2, H, ['#3a2c3a', '#574152', '#75586a'], 55), f('M44 18H128V84H44Z', '#c89a4c') + box(50, 24, 72, 54, '#5d6a62') + at(66, 72, 0.42, f('M-14 0V-28H-17V-70Q0 -80 17 -70V-28H14V0H10V-24H-10V0Z', INK)) + at(106, 72, 0.42, f('M-14 0V-28H-17V-70Q0 -80 17 -70V-28H14V0H10V-24H-10V0Z', INK)) + box(76, 60, 20, 3, INK) + box(84, 62, 4, 12, INK), [16, 46, 126, 156].map((x, i) => man(x, 190, 1.7, { skin: ['#e6bd9c', '#c79068', '#84543a', '#efcdb4'][i], c: [['#8d3b35', '#5f2624'], ['#46688a', '#2f4763'], ['#7f8f75', '#56654f'], ['#c89a4c', '#8f6a30']][i], hair: ['#8c8b88', '#4a3528', '#26201e', '#d9b877'][i], shut: 1 })).join(''), man(86, 192, 1.15, { skin: '#e6bd9c', c: PLUM, dress: 1, hair: '#26222a', arm: [9, -64] })) },
      { half: 1, say: 'Nobody\'s ever asked me that. I don\'t know either. Come on, it\'s a very good question. I\'m going to go and find out.', who: 'Bram', draw: () => half(inn(h2, H, 56), glow(86, 90, 90), bust(11, 'think', 8, 30, 156)) },
      { move: 1, say: 'I stole this on the way out. White takes it back. So now I\'d like to know who. If you ever find out, you\'ve got to write and tell me. Don\'t come. Write. I\'ve got a letter box.', who: 'Queen Sigrun', draw: () => wide(shore(W, H, 57), face({ ...SIGRUN, brow: 'sly' }, 6, 26, 142), sheet(262, 104, 170, 112, [], { r: 5, c: SAIL }), at(262, 104, 1, serif('12. cxd4', 0, 4, 37, INK, ' font-weight="700"') + serif('?', 60, 44, 34, PLUM[0], ' font-weight="700"') + chain(-14, 32, 0.9, [SAIL[1], '#a89a7c']), ' rotate(5)')) }] },
  ];
};

const WORLDS = lights('driftwood', [['#a8946c', '#6d5f45'], ['#2a3140', '#181d28']], [
  ['lights', true, [330, 40, 10, '#eef5ee'], ['#101829', '#1c3044', '#2f5560'], ['#203542', '#182833'], ['#6d6a58', '#4c4c46', '#323638', '#1f242a']],
  ['lowtide', false, [90, 60, 14, '#fff3d6'], ['#6b8794', '#a3b3ae', '#ddd2b4'], ['#6e8a8c', '#567174'], ['#d3c199', '#b09d78', '#83765c', '#5a5245']],
  ['letters', false, [280, 120, 20, '#ffcf9f'], ['#5d6680', '#a4848e', '#e3b18e'], ['#77717c', '#5d5a66'], ['#c4a684', '#9c8268', '#705f50', '#4c4239']],
  ['green', true, [70, 52, 13, '#e7f2df'], ['#0f1c26', '#1c3b40', '#3a6b5e'], ['#24443f', '#1a3230'], ['#5f6a55', '#444f43', '#2d3732', '#1c2422']],
  ['notice', false, [210, 48, 13, '#ffffff'], ['#7c8b98', '#aeb7b8', '#d8d6c8'], ['#7f8e94', '#68777d'], ['#c0b291', '#9b8e73', '#726a59', '#4f4b43']],
]);
const rib = `<path d="M-20 0Q-24 -22 -12 -34M-6 0Q-8 -26 2 -40M9 0Q9 -22 18 -32" stroke="#6a5546" stroke-width="4.500" fill="none" stroke-linecap="round"/><path d="M-24 -3H22V2H-24Z" fill="#4a3a31"/><path d="M-20 -12Q-2 -16 16 -12" stroke="#4a3a31" stroke-width="2.600" fill="none"/>`;
const barrel = `<path d="M-11 0Q-15 -13 -11 -26H11Q15 -13 11 0Z" fill="#8c6f55"/><path d="M4 -26H11Q15 -13 11 0H4Q8 -13 4 -26Z" fill="#65503d"/><path d="M-12 -6H12M-12 -20H12" stroke="#5b6268" stroke-width="2.400"/><ellipse cx="0" cy="-26" rx="11" ry="3" fill="#4a3a31"/>`;
const pine24 = `<path d="M-2 0V-20H2V0Z" fill="#4a3a31"/><path d="M-14 -14Q-4 -18 -9 -24Q0 -26 -5 -34Q3 -36 2 -48Q8 -38 7 -32Q14 -30 9 -24Q18 -20 14 -14Z" fill="#3a5a54"/><path d="M2 -48Q8 -38 7 -32Q14 -30 9 -24Q18 -20 14 -14H3Q8 -30 2 -48Z" fill="#26403d"/>`;
const notice = `<path d="M-2 0V-24H2V0Z" fill="#4a3a31"/><path d="M-17 -40H17V-21H-17Z" fill="#8c6f55"/><path d="M10 -40H17V-21H10Z" fill="#65503d"/><path d="M-12 -35H8M-12 -30.500H11M-12 -26H4" stroke="#232430" stroke-width="1.500"/>`;
const anchor = `<path d="M0 -4V-34M-8 -28H8" stroke="#5b6268" stroke-width="3.600" stroke-linecap="round"/><circle cx="0" cy="-37" r="4" fill="none" stroke="#5b6268" stroke-width="2.600"/><path d="M-17 -14Q-14 -1 0 -1Q14 -1 17 -14L20 -8M-17 -14L-21 -9" stroke="#5b6268" stroke-width="3.600" fill="none" stroke-linecap="round"/>`;
const chest24 = `<path d="M-17 0V-14H17V0Z" fill="#6d3d2f"/><path d="M-17 -14Q-17 -25 0 -25Q17 -25 17 -14Z" fill="#9a5a45"/><path d="M7 -24Q17 -23 17 -14V0H8V-14Q10 -20 7 -24Z" fill="#4a2a20"/><path d="M-17 -14H17" stroke="#5b6268" stroke-width="2.600"/><path d="M-3 -17H3V-9H-3Z" fill="#c89a4c"/>`;
const PROPS = [[prop(14, pine24), 16, 50, 10], [prop(23, rib), 24, 42, 4], [prop(12, barrel), 15, 30, 5], [prop(16, notice), 18, 42, 3], [prop(17, anchor), 20, 42, 3], [prop(17, chest24), 18, 27, 2]];
const HORIZON = 'M-10 230V154Q40 146 80 152Q108 128 140 118L156 96L170 112L186 86L202 108L220 98L240 122Q276 134 300 152Q352 146 410 154V240H-10Z';
const beyond = (a, b) => `<path d="M-10 160H410V204H-10Z" fill="${b}" opacity=".6"/><g opacity=".5"><path d="M-10 34Q40 14 90 36T190 30T290 40T410 24V70Q350 84 290 78T190 72T90 80T-10 70Z" fill="#7fe0b0" opacity=".26"/><path d="M-10 58Q60 40 120 60T240 54T410 62V92Q330 108 240 92T120 98T-10 92Z" fill="#a78bd0" opacity=".22"/></g><path d="M10 168h50M90 174h70M210 168h60M300 176h70" stroke="#dce9e6" stroke-width="1.600" opacity=".3"/><path d="M146 118l5 -14l5 14ZM206 112l6 -15l6 15ZM226 118l5 -13l5 13Z" fill="${a}" opacity=".7"/>`;
const PLACES = places(`
Low Tide | You've got until four. After that, you live here.
Keep Them | There's eleven signatures. One's a cross.
Arson, or Being Right | You can tick both.
The Gate | It's off a church. The church is still asking.
Four Kings, Washing Up | That one's drying.
Every Beam | That's the Good Hope. That one's the Even Better Hope.
Hands Up | Some of them put up both. They're like that here.
Worst One | She won it by ninety votes, and she was furious.
The Library | You can take one out. You'll have taken it already, I expect.
Burglars' Locks | Nobody's ever got in. They've tried. It's their hobby.
The Poisoner's Teas | They're lovely. She makes a point of drinking first.
Never Told | He was here before you.
Bent Penny | It's in your pocket. It wasn't before.
A Bishop's Foot | He says it's a habit. He laughed for an hour.
The Whistler | He's allowed, here. He's not actually very good.
Thursday's Joke | It's about a duck.
Piece | There wasn't any.
Poets' Corner | It's a corner. They've been put in it.
Slow Drum | It's so that the boats can find it. Also so that they won't.
The Sandbar | It's a bit wet in the middle. So's everybody.
Curtains of Green | They come down out of the sky, and nobody's got to pay.
Dead Man's Barrel | He isn't. He's only having a sit-down.
Honest Ned's | He was thrown out for it.
A Very Smart Letter Box | She's touched it up again.
For the Walk | It's a mile there, and it's further back.
Nothing Today | It's only a leaf.
We've Practised It | One, two, three.
Upside-Down Boat | It's drier than it was the right way up.
Wreck Beach | You can have what you like. It's how the whole place was made.
A Forger's Cottage | It's a real cottage. He's very hurt that you asked.
Sealing Wax | Bram's got it on his cuff.
Watching the Water | They kept looking, without looking as if they were.
The Sack | It took two of them to lift it.
Dear Gamble | He'd thought about the joke.
It Was a W | She's framed it.
Top Step | Everybody could see her face. She hadn't thought about that.
The Pin | It's in your hat. You'd better give it back.
On Three | You could see them all breathing in.
No, Thank You | They heard it on the mainland.
Tea After | It was a bit quiet. Then it wasn't.
Back on the Friday | He'd forgotten how much they all agreed with each other.
Not Hers | She looked right down to the bottom of the sack.
Nine Years Old | She'd got new shoes on.
Two Chairs | It's only a picture. You'd have thought that somebody would know.
Hand Up | Nobody told her to put it down. That was the worst bit.
Looking at the Floor | It was a very nice floor.
Who Was Playing White? | Now you want to know as well, don't you?
Green Dawn | They never really go out. They just get shy.
High Water | Well, you've missed the road. You'll have to stay to supper.
Drift | It's all bits that didn't fit. Look how well it fits.`);

const rogue1 = (c, skin, hat) => f('M-15 -32L-13 -78Q0 -86 13 -78L16 -32Z', c[0]) + f('M4 -82Q10 -81 13 -78L16 -32H7Z', c[1]) + l('M-15 -44H16', TAR[2], 4) + dot(1, -92, 9.5, skin) + hat + dot(6, -93, 1.3, K) + l('M-8 -70L18 -52', c[0], 7);
const WAR = {
  army: {
    foot: { gait: 'run', body: rogue1(ROGUES[0], '#84543a', f('M-18 -97Q0 -112 20 -97Q0 -102 -18 -97Z', INK) + f('M-9 -99Q1 -118 11 -99Z', INK)) + l('M12 -72L28 -88', ROGUES[0][1], 7) + l('M22 -80L40 -122', IRON[0], 4) + dot(29, -89, 4, '#84543a'), legs: [[-6, -33, 33, 8, INK], [8, -33, 33, 8, '#17181f']] },
    second: { gait: 'run', body: rogue1(ROGUES[3], '#efcdb4', f('M-8 -98V-118H10V-98H16V-95H-13V-98Z', TAR[2])) + l('M12 -72L28 -66', ROGUES[3][1], 7) + l('M22 -40L34 -104', TAR[0], 4) + `<ellipse cx="37" cy="-114" rx="11" ry="13" fill="${IRON[1]}"/><ellipse cx="35" cy="-116" rx="7" ry="9" fill="${IRON[0]}"/>`, legs: [[-6, -33, 33, 8, '#46688a'], [8, -33, 33, 8, '#2f4763']] },
    flag: (s) => l('M0 0V-150', TAR[1], 3.6) + f(`M0 -150Q24 ${-157 - s * 4} 54 ${-149 + s * 3}V${-107 + s * 3}Q24 ${-115 - s * 3} 0 -108Z`, PLUM[0]) + chain(25, -130 - s, 0.62, SAIL), dust: '#e0cfa4' },
  stone: ({ pawn, drum, ring, part, box, ball, M, V, pole }) => [pawn(), drum(0.05, 0.27, 0.07, M(0, 0.98, 0, 0, 0, 0.12), 2), part(0.14, M(0.01, 0.98, 0, 0, 0, 0.12), 2, 0, Math.PI * 2, 0, 1.57), ring(0.19, 0.03, M(0, 0.44, 0, Math.PI / 2, 0.1, 0), 1), ...[0, 1, 2, 3].map((i) => ring(0.05, 0.016, M(0.2 + (i % 2) * 0.01, 0.42 - i * 0.075, 0.1 + (i % 2) * 0.02, i % 2 ? 0 : Math.PI / 2, i % 2 ? Math.PI / 2 : 0, 0), 1)), box(0.03, 0.62, 0.14, M(0.31, 0.62, -0.12, 0.2, 0, 0.1), 2), box(0.034, 0.1, 0.15, M(0.33, 0.52, -0.14, 0.2, 0, 0.1), 1), box(0.034, 0.1, 0.15, M(0.3, 0.8, -0.09, 0.2, 0, 0.1), 1), pole(V(0.1, 0.55, 0.24), V(0.34, 1.32, 0.3), 0.02), drum(0.03, 0.07, 0.16, M(0.37, 1.4, 0.31, 0, 0, -0.3), 1), ball(0.045, 0.24, 0.62, 0.22, 0)],
  mat: [[0.045, 0.04, 0.042], [0.175, 0.15, 0.135], [0.5, 1, 0.74], [0.034, 0.046, 0.054], 0.6], best: 'npq',
  lines: ['They\'re the people that everybody threw out. They\'re very pleased to meet us.', 'I\'ve been robbed. He left me a receipt.', 'They haven\'t got a front line. They\'ve got a sort of argument.', 'The sky\'s gone green. Venn has taken his hat off to it.', 'We surrounded them. Then they sold us our own tent.', 'A bishop\'s bitten me.', 'The tide came in while we were charging. We\'re charging a bit slower.', 'They\'ve got a man who only whistles. It\'s awful. It\'s the best thing they\'ve got.', 'I challenged one of them to a duel. He\'s changed his name twice since.', 'Somebody\'s picked the lock on the cannon. We didn\'t know it had one.', 'They\'ve voted to retreat. Now they\'re voting on which way.', 'She fights with an oar. I\'ve got its name on my back. It\'s off the Even Better Hope.', 'Two of our lads have asked if they can be banished.', 'They all want to be asked something. They won\'t say what.', 'I had one by the collar, and he told me a joke about a duck.', 'It\'s Saturday, and I\'ve got it. The duck\'s the captain!', 'We\'ve got to the door. It\'s got nineteen locks on it. They\'re very proud of them.', 'The burglars have come out to have a look at our ladders. They\'ve made some suggestions.', 'They\'re on the top step, all of them. They\'re counting to three.', 'She\'s at the end of the sand with her oar. She keeps looking at the letter box.'],
};
const AIR = { n: 9, tones: ['#7fe0b0', '#6fc4cf', '#a993d8', '#8fe6c0'], born(p, w, h, first, rnd) { p.x = rnd(-0.1, 1) * w; p.y = rnd(0.02, 0.22) * h; p.w = rnd(0.3, 0.6) * w; p.h = rnd(0.08, 0.17) * h; p.a = rnd(0, 6); p.life = rnd(9, 16); if (!first) p.t = 0; }, move(p, dt, wind) { p.a += dt * 0.35; p.x += wind * 6 * dt; }, draw(g, p) { const fade = Math.min(1, p.t / 3, (p.life - p.t) / 3); if (fade <= 0) return; const n = 16; for (let i = 0; i < n; i++) { const q = i / n, x = p.x + q * p.w, y = p.y + Math.sin(q * 5 + p.a) * p.h * 0.3, t = p.h * (0.75 + 0.35 * Math.sin(q * 13 + p.a * 2.3)); g.globalAlpha = 0.13 * fade * (0.55 + 0.45 * Math.sin(q * 9 - p.a * 1.7)) * Math.sin(q * 3.14); g.fillRect(x, y, p.w / n + 0.8, t); } } }; // the lights in the north, let down very slowly, and drawn up again
const call = (tone, k) => { tone({ freq: 700, dur: 2.2, noise: true, gain: 0.022, slide: 0.4 }); tone({ freq: 420, dur: 1.9, noise: true, gain: 0.018, delay: 2, slide: 1.7 }); [0.5, 2.3, 4.1].forEach((d, i) => { if (i === 2 && k < 0.4) return; tone({ freq: 74, dur: 0.6, type: 'sine', gain: 0.045, delay: d, slide: 0.55 }); tone({ freq: 160, dur: 0.06, noise: true, gain: 0.012, delay: d }); }); }; // a wave going out, a wave coming in; a slow drum, for the boats
const LAND = { name: 'The Isle of Harn', queen: 'Queen Sigrun Oar, the Exile', worlds: WORLDS, places: PLACES, seat: drift, seatW: 116, home: 'Drift', kind: 'driftwood', props: PROPS, horizon: HORIZON, beyond, war: WAR, air: AIR, call };

return { LAND, STORY: HARN };
})();

export const LAND25 = (() => {
// The twenty-fifth land: Farrowhelm, where the king goes hunting every winter for one white beast, and lets it go every spring. King Torvald, and a coat with somebody in it.

const SNOW = ['#f0f2ee', '#d3dadb', '#a7b4ba', '#74858f'], TUND = ['#a89a76', '#857857', '#5f573f'], HIDE = ['#a57a52', '#7a5637', '#523a26'], BONE = ['#ece2c8', '#c4b693', '#8f835f'], MOSS = ['#6f7a4e', '#4d5638'], BLOOD = ['#8f3f35', '#5f2925'], SKY = ['#8c9aa4', '#b5bdbb', '#dcd8c8'], GLOW = '#ffca7d', INK = '#2b2620';
const TORVALD = { skin: 1, hair: 'long', tint: 'grey', beard: 'full', brow: 'hard', scar: 1, chest: ['coat', HIDE, BONE] };
const ASTA = { skin: 1, hair: 'ponytail', tint: 'fair', brow: 'hard', chest: ['jerkin', MOSS, HIDE] };
const EIRIK = { skin: 1, hair: 'wild', tint: 'brown', beard: 'stubble', soft: 1, chest: ['coat', SNOW, SNOW.slice(1)] };

const drift = (w, h, n = 26, seed = 5, top = 0.78) => { const R = rng(seed); return Array.from({ length: n }, () => { const x = R() * w, y = h * (top + R() * (1 - top)), t = 16 + R() * 40; return l(`M${x.toFixed(0)} ${y.toFixed(0)}q${(t / 2).toFixed(0)} ${(-3 - R() * 3).toFixed(1)} ${t.toFixed(0)} ${(R() * 2 - 1).toFixed(1)}`, '#fff', 1.6, 0.8); }).join(''); };
const tundra = (w, h, seed = 3, sky = SKY) => { const R = rng(seed); return bands(w, h, sky, seed) + f(`M-4 ${h * 0.6}Q${w * 0.25} ${h * 0.55} ${w * 0.5} ${h * 0.59}T${w + 4} ${h * 0.56}V${h + 4}H-4Z`, SNOW[3]) + f(`M-4 ${h * 0.68}Q${w * 0.3} ${h * 0.63} ${w * 0.6} ${h * 0.68}T${w + 4} ${h * 0.65}V${h + 4}H-4Z`, SNOW[2]) + scatter(0, h * 0.7, w, h * 0.12, Math.round(w / 22), seed, () => f('M-12 3Q-4 -4 6 -2Q14 0 10 3Z', TUND[1]) + l('M-4 -2l-2 -6M2 -2l1 -7M6 -1l3 -5', TUND[0], 1.2), { turn: 6 }) + f(`M-4 ${h * 0.82}Q${w * 0.3} ${h * 0.78} ${w * 0.6} ${h * 0.82}T${w + 4} ${h * 0.8}V${h + 4}H-4Z`, SNOW[1]) + drift(w, h, Math.round(w / 9), seed); };
const antlers = (s = 1, c = BONE) => at(0, 0, s, l('M-4 0Q-20 -4 -26 -20Q-28 -32 -22 -42M-18 -8Q-28 -8 -34 -16M-25 -20Q-34 -22 -38 -32M-26 -30Q-20 -36 -14 -38M4 0Q20 -4 26 -20Q28 -32 22 -42M18 -8Q28 -8 34 -16M25 -20Q34 -22 38 -32M26 -30Q20 -36 14 -38', c[1], 5) + l('M-4 0Q-20 -4 -26 -20Q-28 -32 -22 -42M-18 -8Q-28 -8 -34 -16M-25 -20Q-34 -22 -38 -32M-26 -30Q-20 -36 -14 -38M4 0Q20 -4 26 -20Q28 -32 22 -42M18 -8Q28 -8 34 -16M25 -20Q34 -22 38 -32M26 -30Q20 -36 14 -38', c[0], 2.6));
/** The beast. It's white, and it's bigger than it was last year. */
const beast = (x, y, s, { flip, up, c = SNOW } = {}) => at(x, y, s, up ? f('M-13 0L-12 -26Q-20 -40 -14 -60Q-6 -74 8 -70Q22 -64 20 -44Q19 -34 14 -26L15 0H7L5 -20H-4L-5 0Z', c[0]) + f('M8 -70Q22 -64 20 -44Q19 -34 14 -26L15 0H9Q10 -40 8 -70Z', c[2]) + f('M-10 -62Q-16 -76 -4 -84Q8 -88 14 -78Q18 -70 12 -62Q0 -56 -10 -62Z', c[0]) + f('M6 -85Q12 -83 14 -78Q18 -70 12 -62Q9 -60 6 -60Q10 -72 6 -85Z', c[2]) + dot(-1, -74, 1.3, K) + dot(7, -74, 1.3, K) + f('M0 -69h6l-3 4Z', K) + at(3, -84, 0.52, antlers()) + l('M-14 -52Q-22 -40 -18 -30M18 -52Q26 -42 22 -30', c[1], 8) : f('M-34 0L-32 -24Q-42 -34 -34 -46Q-16 -58 8 -52Q20 -64 32 -62Q42 -60 44 -50Q50 -46 46 -42L36 -40Q32 -30 26 -24L28 0H21L18 -18Q-4 -12 -20 -18L-26 0Z', c[0]) + f('M-34 0L-32 -24Q-36 -28 -37 -34Q-10 -22 26 -24L28 0H21L18 -18Q-4 -12 -20 -18L-26 0Z', c[2]) + f('M-8 -6L-10 -18H-2L-1 0H-8ZM8 -4V-16H14V0H8Z', c[1]) + dot(38, -52, 1.4, K) + dot(46, -45, 1.8, K) + at(30, -60, 0.56, antlers()) + scatter(-34, -50, 60, 26, 14, 4, () => l('M0 0q-3 3 -6 2', c[1], 1.6)), flip ? ' scale(-1 1)' : '');
const tracker = (x, y, s, o = {}) => man(x, y, s, { skin: '#d9a882', c: HIDE, hair: null, hat: f('M-10 -42Q-14 -61 0 -61Q14 -61 10 -42L5 -38L6 -50H-6L-5 -38Z', BONE[1]) + f('M2 -61Q14 -60 10 -42L5 -38L6 -50Q8 -57 2 -61Z', BONE[2]) + l('M-6 -50H6', SNOW[0], 2.6), ...o });
const prints = (pts, s = 1) => pts.map(([x, y], i) => `<ellipse cx="${x}" cy="${y}" rx="${4.4 * s}" ry="${2.2 * s}" fill="${SNOW[3]}" opacity=".8"/>` + (i % 2 ? '' : '')).join('');
const plaque = (x, y, s, name) => at(x, y, s, f('M-16 -22Q0 -28 16 -22V6Q14 18 0 24Q-14 18 -16 6Z', HIDE[2]) + f('M-13 -19Q0 -24 13 -19V5Q11 15 0 20Q-11 15 -13 5Z', HIDE[1]) + box(-9, 4, 18, 6, '#c9a457') + (name ? serif(name, 0, 9, 5.4, INK) : ''));
const den = (w, h, seed = 7) => bands(w, h, ['#2a2019', '#453224', '#614733'], seed) + l(`M${w * 0.1} -4V${h + 4}M${w * 0.9} -4V${h + 4}`, HIDE[2], 9);

/** Antler Hall: bones, hide and smoke, with its back to the wind. k = 0 … 1. */
function antlerhall(k = 1, lit = false) {
  const g = lit ? GLOW : '#1e1812'; let o = '<ellipse cx="0" cy="6" rx="110" ry="7" fill="#5f573f" opacity=".35"/>';
  const tent = (x, y, w, h, i = 0) => at(x, y, 1, f(`M${-w} 0Q${-w * 0.5} ${-h * 0.5} 0 ${-h}Q${w * 0.5} ${-h * 0.5} ${w} 0Z`, i ? TUND[0] : HIDE[0]) + f(`M0 ${-h}Q${w * 0.5} ${-h * 0.5} ${w} 0H${w * 0.36}Q${w * 0.2} ${-h * 0.5} 0 ${-h}Z`, i ? TUND[1] : HIDE[1]) + l(`M${-w * 0.7} ${-h * 0.22}l8 -3M${-w * 0.3} ${-h * 0.5}l7 3M${w * 0.1} ${-h * 0.3}l7 -3M${-w * 0.4} ${-h * 0.14}l8 2`, i ? TUND[2] : HIDE[2], 1.4) + l(`M-5 ${-h - 14}L3 ${-h + 6}M6 ${-h - 13}L-3 ${-h + 6}`, HIDE[2], 2.4) + f('M-6 0Q-4 -16 0 -19Q4 -16 6 0Z', g));
  if (k > 0.55) o += tent(-80, 2, 27, 50, 1) + tent(82, 2, 26, 46);
  if (k > 0.25) { o += f('M-62 4V-44H62V4Z', '#8f8671') + f('M34 -44H62V4H34Z', '#6b634f') + scatter(-60, -40, 118, 40, 34, 6, () => f('M-6 3Q-7 -4 0 -4Q7 -3 6 3Z', '#a39a82') , { turn: 10 }) + f('M-74 -38Q-50 -92 0 -104Q50 -92 74 -38Q40 -48 0 -48T-74 -38Z', HIDE[0]) + f('M10 -102Q50 -90 74 -38Q52 -46 34 -47Q34 -80 10 -102Z', HIDE[1]) + l('M-60 -52l10 -4M-40 -72l9 3M-20 -60l10 -3M12 -76l9 3M34 -62l8 -3M-6 -88l8 3M50 -52l8 2', HIDE[2], 1.8) + f('M-74 -38Q-50 -92 0 -104Q-34 -84 -50 -44Q-64 -42 -74 -38Z', '#fff', 0.35); if (k > 0.55) o += at(0, -100, 1.05, antlers()) + at(-52, -58, 0.5, antlers()) + at(52, -58, 0.5, antlers()); o += plaque(-32, -22, 0.62) + plaque(32, -22, 0.62); }
  o += f('M-24 4V-40Q-20 -62 0 -66Q20 -62 24 -40V4Z', HIDE[0]) + f('M8 -65Q20 -60 24 -40V4H12V-40Q12 -56 8 -65Z', HIDE[1]) + f('M-13 4V-24Q0 -42 13 -24V4Z', INK) + f('M-10 4V-23Q0 -36 10 -23V4Z', g) + at(0, -44, k > 0.25 ? 0.6 : 0.8, antlers());
  if (k > 0.8) o += l('M-48 4V-26M48 4V-26', HIDE[2], 3) + [-48, 48].map((x) => f(`M${x - 6} -26H${x + 6}L${x + 4} -20H${x - 4}Z`, '#4b4a46') + f(`M${x} -44Q${x - 8} -34 ${x - 4} -27H${x + 4}Q${x + 8} -34 ${x} -44Z`, GLOW)).join('') + l('M22 -104V-146', HIDE[2], 2) + f('M22 -146Q38 -151 56 -145V-122Q38 -128 22 -124Z', MOSS[0]) + plaque(39, -134, 0.36);
  if (k > 0.25) o += l('M-14 -104Q-22 -116 -12 -124T-16 -144', '#fff', 6, 0.35);
  return at(0, 0, 0.86, o + f('M-104 9Q-80 0 -56 5T-14 7L-10 11ZM14 9Q50 2 80 6T108 10Z', SNOW[0]));
}

const FARROWHELM = (panel) => {
  const W = 360, H = 200, h2 = 172, wide = (...p) => panel(W, ...p), half = (...p) => panel(h2, ...p);
  return [
    { id: '25-open', at: 24001, title: 'Farrowhelm', opening: true, page: [
      { cap: 'It was all sky, and what there was of the ground kept moving. The snow went past at about the height of your ankles, as if it had somewhere to be. You couldn\'t see your feet. You had to trust them.', draw: () => wide(tundra(W, H, 3), at(268, 142, 0.7, antlerhall(1)), king(82, 184, 1.5), drift(W, H, 34, 8, 0.88)) },
      { half: 1, cap: 'There was one line of footprints. It was just the one man, by the look of it.', draw: () => half(tundra(h2, H, 5), prints([[22, 196], [40, 186], [52, 178], [68, 171], [80, 165], [92, 160], [102, 156], [112, 152]], 1.3)) },
      { half: 1, cap: 'It was a hundred and six men. They\'d all stepped in the same ones.', draw: () => half(tundra(h2, H, 6), [[36, 150, 0.8], [52, 154, 0.95], [70, 160, 1.1], [92, 168, 1.35], [120, 180, 1.7]].map(([x, y, s], i) => tracker(x, y, s, { skin: ['#e6bd9c', '#c79068', '#d9a882', '#84543a', '#e6bd9c'][i], arm: i === 4 ? [15, -30] : null, hold: i === 4 ? l('M0 30V-34', HIDE[2], 2.6) + f('M0 -44L4 -33H-4Z', SNOW[2]) : '' })).join(''), drift(h2, H, 22, 9, 0.86)) },
      { half: 1, say: 'Shh! You\'re walking like a cow. Get down. He\'s upwind.', who: 'King Torvald', draw: () => half(tundra(h2, H, 7), face(TORVALD, 8, 32, 156)) },
      { half: 1, say: 'Who is?', who: 'Bram, lying in it', draw: () => half(tundra(h2, H, 8), bust(11, 'wow', 8, 30, 156)) }] },
    { id: '25-beast', at: 24200, title: 'The beast', page: [
      { cap: 'It stood on the ridge for as long as you\'d take to count six. It was as white as a plate. It had antlers on it like a tree in January. It looked right at them, and it went.', draw: () => wide(tundra(W, H, 11, ['#6f7f8f', '#a3a5a9', '#dcc9ae']), f('M150 126Q240 92 364 108V170H120Z', SNOW[2]) + f('M150 126Q240 92 364 108V116Q240 102 160 132Z', SNOW[0]), beast(262, 106, 1), tracker(48, 186, 1.2, { flip: 1 }), king(88, 190, 1.2)) },
      { half: 1, say: 'Every winter for fifteen years. I\'ve never got a spear within a yard of him. He\'s the cleverest thing alive.', who: 'King Torvald', draw: () => half(den(h2, H, 12), glow(86, 90, 90), face({ ...TORVALD, brow: undefined }, 8, 32, 156)) },
      { half: 1, say: 'And then what do you do?', who: 'Bram', draw: () => half(den(h2, H, 13), glow(86, 90, 90), bust(11, 'think', 8, 30, 156)) },
      { half: 1, say: 'In the spring? We let him go. You\'ve got to. Or what would I do in the winter?', who: 'King Torvald', draw: () => half(den(h2, H, 14), glow(86, 90, 90), face({ ...TORVALD, brow: 'sly' }, 8, 32, 156, 1)) },
      { half: 1, cap: 'There were sixty plaques in the hall, for the trophies. He\'d never put anything on them. He said that he hadn\'t met anything yet that didn\'t need its own head.', draw: () => half(den(h2, H, 15), [0, 1, 2].map((r) => [0, 1, 2].map((c) => plaque(38 + c * 48, 40 + r * 56, 1)).join('')).join('')) }] },
    { id: '25-old', at: 24400, title: 'Getting on', page: [
      { half: 1, say: 'He\'s slower than he was. He slipped, on Wednesday. I didn\'t like that at all.', who: 'King Torvald', draw: () => half(den(h2, H, 21), glow(86, 90, 90), face({ ...TORVALD, brow: undefined, eyes: 'tired' }, 8, 32, 156)) },
      { half: 1, cap: 'He was putting a new edge on the spear. He\'d been putting an edge on it since supper, and there wasn\'t a lot of it left.', draw: () => half(den(h2, H, 22), glow(86, 100, 90), l('M20 170L128 62', HIDE[1], 7), f('M124 58L150 34L134 72L122 70Z', SNOW[1]) + f('M150 34L134 72L128 66Z', SNOW[3]), f('M-4 204L10 158Q24 136 44 142L56 152L46 166L34 172L30 204Z', '#e0a878'), f('M176 190L150 116Q138 98 122 100L112 108L122 120L132 126L146 204Z', '#e0a878') + f('M104 86L126 78L132 90L110 98Z', '#6e7377')) },
      { cap: 'The next day the king went after it on his own. Bram went after the king. It\'s hard to follow somebody who\'s walking in somebody else\'s footprints. After a bit he saw that the prints weren\'t hooves. They were size nine.', draw: () => wide(tundra(W, H, 23), Array.from({ length: 11 }, (_, i) => at(24 + i * 31, 186 - i * 4 - (i % 2) * 9, 1.15 - i * 0.04, f('M-9 0Q-10 -5 -3 -5Q4 -6 8 -3Q11 0 8 3Q3 5 -3 4Q-10 5 -9 0Z', SNOW[3]) + l('M-2 -4V3', SNOW[1], 1.6), ' rotate(-10)')).join(''), king(150, 176, 1.5, { flip: 1, arm: [14, -10] })) },
      { half: 1, say: 'You\'re a king who can count sheep, aren\'t you? So go on. Count to one, and then keep your mouth shut.', who: 'Asta, the head tracker', draw: () => half(tundra(h2, H, 24), face(ASTA, 8, 32, 156)) }] },
    { id: '25-coat', at: 24600, title: 'Out of the wind', page: [
      { cap: 'It was in a dip, out of the wind, with a small fire going. It had taken its head off. It was making some soup.', draw: () => wide(tundra(W, H, 31, ['#3d4858', '#6a6c76', '#a5948a']), f('M-4 120Q80 150 180 164T364 118V204H-4Z', SNOW[1]) + glow(196, 156, 74, GLOW, 0.22), at(196, 176, 1, l('M-14 0L14 -5M-14 -5L14 0', HIDE[2], 4) + f('M0 -32Q-14 -16 -7 -4H7Q14 -16 0 -32Z', '#ff9b45') + f('M0 -22Q-7 -12 -3 -4H3Q7 -12 0 -22Z', GLOW) + l('M-24 2L-16 -44M24 2L16 -44M-18 -42H18', HIDE[2], 2.4) + f('M-9 -40H9L7 -28H-7Z', '#4b4a46')), man(146, 184, 1.9, { sit: 1, skin: '#e6bd9c', c: [SNOW[0], SNOW[2]], hair: '#5a4030', beard: '#7a5a44', legs: '#c3ccce', arm: [18, -32] }), at(250, 182, 1, f('M-22 4Q-26 -20 -4 -26Q22 -26 24 -4L22 4Z', SNOW[0]) + f('M6 -25Q22 -22 24 -4L22 4H10Q14 -12 6 -25Z', SNOW[2]) + dot(-6, -12, 2, K) + dot(6, -12, 2, K) + at(0, -24, 0.7, antlers())), scatter(8, 6, 344, 70, 16, 5, () => dot(0, 0, 1, '#fff'))) },
      { half: 1, say: 'Oh, no. You\'re not going to tell him, are you?', who: 'Eirik', draw: () => half(tundra(h2, H, 32, ['#3d4858', '#6a6c76', '#a5948a']), glow(86, 150, 90, GLOW, 0.2), face(EIRIK, 8, 32, 156)) },
      { half: 1, say: 'I\'m his son. I was no good at it. Hunting. I was seventeen, and I couldn\'t find my own horse. He never said anything. He just stopped asking me.', who: 'Eirik', draw: () => half(tundra(h2, H, 33, ['#3d4858', '#6a6c76', '#a5948a']), glow(86, 150, 90, GLOW, 0.2), face({ ...EIRIK, eyes: 'tired' }, 8, 32, 156, 1)) },
      { half: 1, say: 'So you got a coat.', who: 'Bram', draw: () => half(tundra(h2, H, 34, ['#3d4858', '#6a6c76', '#a5948a']), glow(86, 150, 90, GLOW, 0.2), bust(11, 'idle', 8, 30, 156)) },
      { half: 1, say: 'It was only for the one afternoon. And he came home, and he talked to me about it until two in the morning.', who: 'Eirik', draw: () => half(tundra(h2, H, 35, ['#3d4858', '#6a6c76', '#a5948a']), glow(86, 150, 90, GLOW, 0.2), face(EIRIK, 8, 32, 156)) }] },
    { id: '25-knees', at: 24800, title: 'Knees', page: [
      { half: 1, say: 'I\'m thirty-two. My knees have gone. I can\'t keep it up. And if I stop, then he\'s killed it, or it\'s died, and I can\'t work out which one would be worse.', who: 'Eirik', draw: () => half(tundra(h2, H, 41, ['#3d4858', '#6a6c76', '#a5948a']), glow(86, 150, 90, GLOW, 0.2), face({ ...EIRIK, eyes: 'tired' }, 8, 32, 156)) },
      { half: 1, cap: 'They had the soup. It was turnip. Bram thought about it, and he said there might be a third thing.', draw: () => half(tundra(h2, H, 42, ['#3d4858', '#6a6c76', '#a5948a']), glow(86, 150, 90, GLOW, 0.24), man(48, 188, 1.8, { sit: 1, skin: '#e6bd9c', c: [SNOW[0], SNOW[2]], hair: '#5a4030', beard: '#7a5a44', legs: '#c3ccce' }), king(124, 190, 1.7, { flip: 1, arm: [14, -26] }), at(100, 146, 0.8, f('M-10 0Q0 9 10 0L9 -5H-9Z', HIDE[1])), at(68, 146, 0.8, f('M-10 0Q0 9 10 0L9 -5H-9Z', HIDE[1]))) },
      { cap: 'The last day of winter was a blue one. The king came over the ridge with the spear, and it was only just standing there, on its back legs. It didn\'t run. He\'d never been that close.', draw: () => wide(tundra(W, H, 43, ['#5f8fb4', '#9fc0cf', '#e4e6d8']), beast(236, 178, 1.5, { up: 1 }), man(110, 182, 1.9, { skin: '#e0a878', c: HIDE, hair: '#8c8b88', beard: '#8c8b88', arm: [18, -36], hold: l('M-26 8L30 -10', HIDE[2], 3) + f('M28 -14L44 -14L30 -5Z', SNOW[2]) }), drift(W, H, 24, 12, 0.88)) },
      { half: 1, cap: 'He put the spear down first. He was cross about it. He told it that it ought to look where it was going. He said that anybody could have walked up to it, and then where would he have been?', draw: () => half(tundra(h2, H, 44, ['#5f8fb4', '#9fc0cf', '#e4e6d8']), face({ ...TORVALD, brow: undefined, eyes: 'tired' }, 8, 32, 156)) }] },
    { id: '25-spring', at: 25000, title: 'Spring', page: [
      { half: 1, say: 'Dad.', who: 'The beast', draw: () => half(tundra(h2, H, 51, ['#5f8fb4', '#9fc0cf', '#e4e6d8']), beast(86, 236, 2.7, { up: 1 })) },
      { cap: 'It got stuck, coming off. It took the two of them to pull. There was a lot of straw.', draw: () => wide(tundra(W, H, 52, ['#5f8fb4', '#9fc0cf', '#e4e6d8']), man(214, 184, 2, { skin: '#e6bd9c', c: [SNOW[0], SNOW[2]], hair: '#5a4030', beard: '#7a5a44', legs: '#c3ccce', arm2: [-18, -44] }), man(120, 184, 2, { skin: '#e0a878', c: HIDE, hair: '#8c8b88', beard: '#8c8b88', arm: [20, -44] }), at(168, 100, 1.15, f('M-22 4Q-26 -20 -4 -26Q22 -26 24 -4L22 4Z', SNOW[0]) + f('M6 -25Q22 -22 24 -4L22 4H10Q14 -12 6 -25Z', SNOW[2]) + dot(-6, -12, 2, K) + dot(6, -12, 2, K) + at(0, -24, 0.7, antlers()), ' rotate(-12)'), scatter(140, 96, 60, 60, 16, 5, () => l('M-5 0L5 -1', '#d9b45c', 1.8), { turn: 180 })) },
      { half: 1, say: 'Fifteen years. You had me in that bog. You had me up a tree.', who: 'King Torvald', draw: () => half(tundra(h2, H, 53, ['#5f8fb4', '#9fc0cf', '#e4e6d8']), face(TORVALD, 8, 32, 156)) },
      { half: 1, say: 'You always looked so pleased.', who: 'Eirik', draw: () => half(tundra(h2, H, 54, ['#5f8fb4', '#9fc0cf', '#e4e6d8']), face(EIRIK, 8, 32, 156, 1)) },
      { half: 1, cap: 'The king didn\'t say anything for some time. Then he said it was the best hunting that there\'d ever been, anywhere, by anyone. He said that it was the best he\'d ever seen. He said that twice.', draw: () => half(den(h2, H, 55), glow(86, 90, 90), man(64, 190, 2.1, { skin: '#e0a878', c: HIDE, hair: '#8c8b88', beard: '#8c8b88', arm: [22, -34] }), man(116, 190, 2.1, { skin: '#e6bd9c', c: [SNOW[0], SNOW[2]], hair: '#5a4030', beard: '#7a5a44', legs: '#c3ccce' })) },
      { half: 1, cap: 'There\'s one plaque with a name on it now. It hasn\'t got a head on it. It\'s got a pair of knees, in brass.', draw: () => half(den(h2, H, 56), glow(86, 90, 90), plaque(86, 104, 3.5, 'EIRIK'), at(86, 78, 1.5, f('M-16 -8Q-10 -16 -4 -8L-5 10H-15ZM4 -8Q10 -16 16 -8L15 10H5Z', '#d8b15c') + f('M-8 -12Q-5 -11 -4 -8L-5 10H-9Q-6 0 -8 -12ZM12 -12Q15 -11 16 -8L15 10H11Q14 0 12 -12Z', '#9a7633'))) },
      { move: 1, say: 'It was tied to the first arrow my father gave me. Black\'s horse gets chased, and it nips back round behind. It isn\'t scared. You don\'t want to catch a horse like that. You only want to see where it goes.', who: 'King Torvald', draw: () => wide(den(W, H, 57), glow(90, 100, 110), face({ ...TORVALD, brow: undefined }, 6, 26, 142), sheet(262, 104, 170, 112, [], { r: -4, c: BONE }), at(262, 104, 1, at(0, 44, 1.5, antlers(1, [BONE[1], BONE[1]])) + serif('12... Nb6', 0, 6, 36, INK, ' font-weight="700"'), ' rotate(-4)')) }] },
  ];
};

const WORLDS = lights('trophy', [['#c3cbc9', '#7f8d93'], ['#39434f', '#222a34']], [
  ['ankles', false, [120, 50, 13, '#ffffff'], ['#8b9aa6', '#b6bfbf', '#dedbcd'], ['#97a2a6', '#7d8a90'], ['#dfe3df', '#c0c9ca', '#9aa8ae', '#74848d']],
  ['ridge', false, [290, 118, 19, '#ffdcae'], ['#737f90', '#b2a3a0', '#e6cba6'], ['#8f8b8b', '#757376'], ['#e2d6c8', '#c0b3ac', '#978d8d', '#6e6a70']],
  ['bog', false, [210, 60, 14, '#f7f3df'], ['#7d8a86', '#abb29f', '#d6d1b2'], ['#878c74', '#6d735e'], ['#b7ac84', '#978e6b', '#736d54', '#524f3f']],
  ['soup', true, [80, 54, 13, '#efeadb'], ['#151b26', '#2a3340', '#4d5359'], ['#333c47', '#262e38'], ['#7d8a94', '#5b6873', '#404b57', '#2a333e']],
  ['blue', false, [60, 46, 15, '#fffbe8'], ['#5b8fb8', '#9cc2d4', '#e1ead9'], ['#8fb0bd', '#7296a7'], ['#eef3f1', '#cfdfe4', '#a3bdc9', '#7699ab']],
]);
const tussock = `<path d="M-15 0Q-17 -8 -6 -9Q8 -10 15 0Z" fill="#857857"/><path d="M4 -9Q12 -7 15 0H6Q8 -5 4 -9Z" fill="#5f573f"/><path d="M-8 -8Q-9 -16 -14 -20M-3 -9Q-2 -19 -5 -25M3 -9Q4 -18 8 -23M8 -7Q11 -13 16 -16" stroke="#a89a76" stroke-width="1.900" fill="none" stroke-linecap="round"/>`;
const erratic = `<path d="M-20 0Q-25 -16 -11 -23L8 -26Q22 -18 20 0Z" fill="#8c9296"/><path d="M8 -26Q22 -18 20 0H7Q13 -14 8 -26Z" fill="#62696e"/><path d="M-20 -13Q-17 -21 -11 -23L8 -26Q14 -23 17 -17Q6 -22 -4 -17T-20 -13Z" fill="#f0f2ee"/><path d="M-10 -6q5 -4 10 0" stroke="#6f7a4e" stroke-width="2.400" fill="none"/>`;
const shed25 = `<path d="M-2 0Q-14 -4 -18 -17Q-19 -26 -14 -33M-11 -6Q-20 -7 -24 -13M-18 -18Q-25 -19 -28 -26M2 0Q14 -4 18 -17Q19 -26 14 -33M11 -6Q20 -7 24 -13M18 -18Q25 -19 28 -26" stroke="#ece2c8" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M-5 1Q0 -7 5 1Z" fill="#c4b693"/>`;
const post25 = `<path d="M-2 0V-32H2V0Z" fill="#523a26"/><path d="M-11 -44Q0 -48 11 -44V-28Q10 -21 0 -17Q-10 -21 -11 -28Z" fill="#7a5637"/><path d="M4 -46Q8 -45 11 -44V-28Q10 -21 0 -17Q6 -30 4 -46Z" fill="#523a26"/><path d="M-6 -27H6V-23H-6Z" fill="#c9a457"/>`;
const lavvu = `<path d="M-19 0Q-9 -16 0 -34Q9 -16 19 0Z" fill="#a57a52"/><path d="M0 -34Q9 -16 19 0H7Q5 -18 0 -34Z" fill="#7a5637"/><path d="M-4 -42L2 -31M4 -42L-2 -31" stroke="#523a26" stroke-width="2"/><path d="M-5 0Q-3 -12 0 -14Q3 -12 5 0Z" fill="#2b2620"/><path d="M-12 -7l5 -2M9 -10l-4 -2" stroke="#523a26" stroke-width="1.200"/>`;
const birch = `<path d="M-1 0Q-3 -14 2 -24T-2 -46M1 -20Q8 -26 15 -25M0 -30Q-8 -36 -14 -34M-1 -38Q5 -44 9 -43" stroke="#e4dfd0" stroke-width="2.600" fill="none" stroke-linecap="round"/><path d="M-1 -8h3M0 -18h3M0 -34h2" stroke="#2b2620" stroke-width="1.300"/>`;
const PROPS = [[prop(15, tussock, 1), 17, 27, 13], [prop(20, erratic), 22, 28, 6], [prop(9, birch, 1), 17, 48, 5], [prop(18, shed25), 28, 35, 3], [prop(11, post25), 13, 48, 3], [prop(18, lavvu), 20, 44, 2]];
const HORIZON = 'M-10 230V146Q50 138 110 142Q170 146 220 134Q290 120 340 132Q380 138 410 136V240H-10Z';
const beyond = (a, b) => `<path d="M-10 164Q90 154 200 160T410 154V204H-10Z" fill="${b}" opacity=".5"/><g transform="translate(296 129) scale(.34)" opacity=".75">${beast(0, 0, 1, { c: ['#ffffff', '#f0f2ee', '#c9d2d4'] }).replace(/#12141a/g, a)}</g><path d="M-10 160q30 -5 60 0t70 1M150 168q40 -6 80 0M250 172q50 -6 100 0" stroke="#fff" stroke-width="1.800" fill="none" opacity=".45"/>`;
const PLACES = places(`
All Sky | There's a bit of ground as well, if you look down.
Trust Your Feet | They're under there somewhere.
One Man | It's a hundred and six.
Same Boots | They had to agree on a size.
Upwind | That's you he can smell.
Walking Like a Cow | You were. The cow's offended.
The Horn | It isn't anybody. It's just the wind, having a go.
Count to Six | One. Two. He's gone.
White on White | You're looking right at him.
The Ridge | He likes to be seen from here. He'd never admit it.
Sixty Plaques | They do dust them.
Its Own Head | It's where it ought to be. It's on the rest of it.
The Bog | He was in there up to his hat.
Up a Tree | It's the only tree. He was up it until Friday.
Cold Camp | The ashes are still warm. No, that was a fib.
Reindeer Moss | It's nicer than it looks. It'd have to be.
Broken Bow | He fell on it. He says that he was charged.
Slipped Here | You can see the place. He went back and kicked some snow over it.
Wednesday | He didn't sleep.
A Very Sharp Spear | There's about a foot of it left.
Whose Prints? | Hang on.
Size Nine | That's not a hoof.
Asta's Rock | She's known for eight years. She's very good.
Count to One | You can stop there.
The Dip | It's out of the wind. Somebody has put a log to sit on.
Spare Antlers | There's a crate of them. They're off a coat stand.
Turnip | It's better with salt. He hasn't got any salt.
Couldn't Find His Horse | It was behind him.
Stopped Asking | That was worse than shouting.
A Sheet, First | The first one was only a sheet, with a hole in it.
Until Two in the Morning | He did all of the voices.
Bigger Every Year | He'd learned to sew.
Two Good Knees | You'd want them back too.
Which Would Be Worse | He's been round and round it.
A Third Thing | There generally is one.
Bootlace Bend | Tie yours. He'd be ashamed of you.
Last Snow | It's going out with its coat on.
A Blue Day | You could see him for miles. That was the idea.
On His Back Legs | It isn't easy, in that hat.
Spear, Put Down | He put it down very gently.
Where Would I Have Been? | He really wanted to know.
Dad | It's a short word. It took fifteen years.
Stuck | Breathe in!
Straw | He'll be finding it for a month.
The Best There's Ever Been | He said it twice.
A Name on a Plaque | They spelled it right, and everything.
Spare Coat | It's in a box. You never know.
Two in One Set | The old man's stepping in the young one's prints.
The Thaw | You can see your feet. They're just where you left them.
Antler Hall | It smells of dog, and soup. There's a light on for the late ones.`);

const trk = f('M-16 -30L-14 -78Q0 -87 14 -78L18 -30Q0 -24 -16 -30Z', HIDE[0]) + f('M4 -84Q11 -82 14 -78L18 -30Q12 -27 7 -27Z', HIDE[1]) + l('M-16 -31Q0 -25 18 -31', SNOW[0], 6) + l('M-15 -52H16', INK, 3.4) + f('M-15 -88Q-18 -112 1 -114Q19 -112 16 -88L10 -80Q0 -76 -9 -80Z', BONE[1]) + f('M4 -114Q19 -112 16 -88L10 -80L6 -79Q14 -96 4 -114Z', BONE[2]) + dot(3, -95, 9, '#d9a882') + dot(8, -96, 1.3, K) + l('M-6 -102Q2 -108 11 -102', SNOW[0], 4) + l('M34 -4V-134', HIDE[2], 3.4) + f('M34 -152L39 -132H29Z', SNOW[2]) + l('M-8 -72L30 -56', HIDE[0], 8) + l('M12 -72L32 -82', HIDE[1], 7) + dot(32, -56, 4, INK) + dot(34, -83, 4, INK);
const WAR = {
  army: {
    foot: { gait: 'march', body: trk, legs: [[-6, -32, 32, 9, HIDE[2]], [8, -32, 32, 9, '#3a2a1c']] },
    flag: (s) => l('M0 0V-150', HIDE[2], 3.4) + f(`M0 -150Q24 ${-157 - s * 4} 52 ${-149 + s * 3}V${-103 + s * 3}Q24 ${-111 - s * 3} 0 -104Z`, MOSS[0]) + plaque(26, -128 - s, 0.78), dust: '#ffffff' },
  stone: ({ pawn, part, drum, ring, ball, M, V, pole, spear }) => { const a = []; for (const s of [-1, 1]) { const P = [V(0, 1.02, s * 0.06), V(-0.02, 1.14, s * 0.2), V(-0.02, 1.3, s * 0.25), V(-0.01, 1.42, s * 0.2)]; for (let i = 0; i < 3; i++) a.push(pole(P[i], P[i + 1], 0.02 - i * 0.003, 0.018 - i * 0.003)); a.push(pole(P[1], V(0.02, 1.2, s * 0.33), 0.014, 0.006), pole(P[2], V(0.0, 1.38, s * 0.36), 0.013, 0.005), pole(P[2], V(0.08, 1.4, s * 0.22), 0.012, 0.005)); } return [pawn(), part(0.2, M(-0.02, 0.8, 0, 0, 0, 0.1), 2, 0, Math.PI * 2, 0, 1.75), part(0.25, M(-0.02, 0.52, 0, 0, 0, 0, 1, 0.75, 1.1), 2, 0, Math.PI * 2, 0, 1.6), ring(0.2, 0.035, M(0, 0.55, 0, Math.PI / 2, 0, 0), 0), ...a.map(([g, m, k]) => [g, m, 0]), ...spear(0.16, 0.34, 1.5, 0.04), ball(0.045, 0.17, 0.62, 0.33, 2)]; },
  mat: [[0.052, 0.046, 0.04], [0.21, 0.19, 0.165], [1, 0.72, 0.4], [0.056, 0.06, 0.064], 0.78], best: 'pnk',
  lines: ['There\'s one of them. No. There\'s one behind him. Oh dear.', 'We followed the footprints. They went right round behind us.', 'I can\'t see my feet. I think someone\'s standing on them.', 'They don\'t say anything. They only point, and then you\'re lying down.', 'Venn walks like a cow. We\'ve all been told now.', 'They\'ve been hunting us since Tuesday. They won\'t catch us. They keep letting us go.', 'I was upwind. I\'m sorry. It was the cheese.', 'A hundred and six of them came out of one bootprint.', 'We hid behind the only tree. There was a king up it.', 'They\'re very keen on our tracks. They\'ve given Harris\'s left foot a name.', 'There was something white up on the ridge. Everybody stopped fighting to look.', 'It bowed.', 'They\'ve set a trap for us. It\'s got a nice blanket in it.', 'I threw a spear at one, and he told me what I\'d done wrong, and he gave it back.', 'It\'s blowing like a horn. The cook\'s joined in on a pan.', 'The old man\'s limping. He says that he\'s just being quiet.', 'We went in single file, in each other\'s prints. We frightened the life out of the postman.', 'We\'re up against the hall. There\'s sixty empty plaques, and they\'re all looking at us.', 'They\'re down to the last eight. They\'re very proud. They\'ve wiped their boots.', 'He\'s in the doorway with a spear about as long as a spoon.'],
};
const AIR = { n: 44, tones: ['#ffffff', '#eaf0f1', '#d6e0e3'], born(p, w, h, first, rnd) { p.x = first ? rnd(0, 1) * w : -40; p.y = (0.6 + 0.4 * Math.sqrt(Math.random())) * h; p.v = rnd(110, 230); p.t2 = rnd(14, 46); p.a = rnd(0, 6); p.w = w; p.h = h; }, move(p, dt, wind, u) { p.x += p.v * (0.8 + wind * 0.8) * u * dt; p.y += Math.sin(p.t * 2.4 + p.a) * 5 * u * dt; if (p.x > p.w + 50 * u) p.x = -50 * u; }, draw(g, p, u) { g.globalAlpha = 0.4; g.lineWidth = 1.5 * u * p.z; g.beginPath(); g.moveTo(p.x, p.y); g.quadraticCurveTo(p.x + p.t2 * 0.5 * u, p.y - 3 * u, p.x + p.t2 * u, p.y + Math.sin(p.a) * 2 * u); g.stroke(); } }; // snow, along the ground, at the height of your ankles
const call = (tone, k) => { tone({ freq: 116, dur: 2.6, type: 'triangle', gain: 0.02, slide: 1.5 }); tone({ freq: 117.4, dur: 2.6, type: 'sine', gain: 0.02, slide: 1.5 }); tone({ freq: 380, dur: 2.8, noise: true, gain: 0.014, slide: 1.8 }); if (k > 0.4) { tone({ freq: 174, dur: 1.9, type: 'triangle', gain: 0.012, delay: 2.4, slide: 0.66 }); tone({ freq: 600, dur: 2, noise: true, gain: 0.009, delay: 2.3, slide: 0.5 }); } }; // the wind, having a go on a horn
const LAND = { name: 'Farrowhelm', queen: 'King Torvald Sorn, the Hunter', worlds: WORLDS, places: PLACES, seat: antlerhall, seatW: 114, home: 'Antler Hall', kind: 'trophy', props: PROPS, horizon: HORIZON, beyond, war: WAR, air: AIR, call };

return { LAND, STORY: FARROWHELM };
})();

export const LAND26 = (() => {
// The twenty-sixth land: Amberley, where it's against the law to tell a lie. Queen Tansy, a house with no inside walls, and one violin.

const GOLD = ['#e8b84a', '#c08a2c', '#7d5519'], LEAF = ['#8fae58', '#688a43', '#44612f'], PANE = ['#e6efe4', '#bfd3cb', '#8fb0ab'], IRON = ['#7c8a7c', '#4e5b51', '#2f3831'], WALNUT = ['#8a5a36', '#5f3b22', '#3b2415'], WARM = ['#e2c98d', '#efdcae', '#f6ecce'], EVE = ['#54485a', '#a06c5a', '#dda066'], INK = '#302a20';
const TANSY = { skin: 0, hair: 'curly', tint: 'red', brow: 'hard', chest: ['royal', GOLD, LEAF] };
const PIP = { skin: 3, hair: 'short', tint: 'black', young: 1, chest: ['tabard', GOLD, GOLD.slice(1)] };
const JUDGE = { skin: 1, hair: 'short', tint: 'white', old: 1, specs: 1, chest: ['robe', IRON, IRON.slice(1)] };

const flowers = (w, h, n, seed, top = 0.72) => scatter(0, h * top, w, h * (1 - top), n, seed, (R) => { const c = ['#f3d25e', '#f6efe0', '#d98a3a', '#e8b84a'][Math.floor(R() * 4)]; return l('M0 0V9', LEAF[2], 1.2) + dot(-2.4, -1, 2.3, c) + dot(2.4, -1, 2.3, c) + dot(0, -3.6, 2.3, c) + dot(0, -1, 1.5, '#8a5a1c'); }, { turn: 10 });
const meadow = (w, h, seed = 3, sky = WARM) => { const R = rng(seed); return bands(w, h, sky, seed) + f(`M-4 ${h * 0.55}L${w * 0.12} ${h * 0.36}L${w * 0.24} ${h * 0.47}L${w * 0.4} ${h * 0.3}L${w * 0.58} ${h * 0.46}L${w * 0.76} ${h * 0.33}L${w + 4} ${h * 0.5}V${h}H-4Z`, '#c9d3cf') + f(`M${w * 0.4} ${h * 0.3}L${w * 0.58} ${h * 0.46}L${w * 0.5} ${h * 0.5}ZM${w * 0.12} ${h * 0.36}L${w * 0.24} ${h * 0.47}L${w * 0.17} ${h * 0.5}ZM${w * 0.76} ${h * 0.33}L${w + 4} ${h * 0.5}L${w * 0.86} ${h * 0.53}Z`, '#a3b4b4') + f(`M-4 ${h * 0.6}Q${w * 0.3} ${h * 0.48} ${w * 0.55} ${h * 0.57}T${w + 4} ${h * 0.53}V${h + 4}H-4Z`, LEAF[2]) + scatter(0, h * 0.54, w, 8, Math.round(w / 18), seed, () => f('M-9 5Q-11 -7 0 -9Q11 -7 9 5Z', LEAF[1]), { turn: 8 }) + f(`M-4 ${h * 0.68}Q${w * 0.35} ${h * 0.58} ${w * 0.65} ${h * 0.67}T${w + 4} ${h * 0.64}V${h + 4}H-4Z`, LEAF[1]) + f(`M-4 ${h * 0.82}Q${w * 0.4} ${h * 0.74} ${w * 0.7} ${h * 0.81}T${w + 4} ${h * 0.78}V${h + 4}H-4Z`, LEAF[0]) + flowers(w, h, Math.round(w / 8), Math.round(seed + R() * 9)); };
/** Indoors, if you can call it that: iron ribs, panes, and the garden looking in. */
const inside = (w, h, seed = 5, sky = WARM) => { let o = meadow(w, h * 0.86, seed, sky) + box(0, 0, w, h, PANE[0], 0.34); const n = Math.round(w / 43); let d = ''; for (let i = 0; i <= n; i++) d += `M${((i / n) * w).toFixed(0)} -4V${h * 0.84}`; o += l(`${d}M-4 ${h * 0.22}H${w + 4}M-4 ${h * 0.53}H${w + 4}`, IRON[0], 2.2) + l(`M${w * 0.06} ${h * 0.16}l14 -16M${w * 0.4} ${h * 0.48}l20 -22M${w * 0.78} ${h * 0.4}l16 -18`, '#fff', 3, 0.7) + box(-4, h * 0.84, w + 8, h * 0.2, '#b79a6b') + box(-4, h * 0.84, w + 8, 3, WALNUT[1]); return o; };
const tub = (x, y, s) => at(x, y, s, f('M-34 -26H34Q36 -4 20 0H-20Q-36 -4 -34 -26Z', '#f1ece0') + f('M18 -26H34Q36 -4 20 0H8Q22 -8 18 -26Z', '#bdb6a5') + box(-37, -29, 74, 5, '#d8d2c2') + l('M-20 0L-25 7M20 0L25 7', GOLD[1], 4));
const fiddle = (s = 1, bow) => at(0, 0, s, f('M-9 22Q-19 14 -12 3Q-7 0 -12 -6Q-14 -18 0 -19Q14 -18 12 -6Q7 0 12 3Q19 14 9 22Q0 27 -9 22Z', WALNUT[0]) + f('M4 -19Q14 -17 12 -6Q7 0 12 3Q19 14 9 22Q5 25 0 25Q10 10 4 -19Z', WALNUT[1]) + f('M-2 -52H2L3 2H-3Z', K) + l('M-5 -50H5M-5 -46H5', WALNUT[2], 2) + l('M-1 -46V17M1 -46V17', '#e8dfc8', 0.6) + l('M-7 4q3 4 0 9M7 4q-3 4 0 9', K, 1.3) + box(-4, 15, 8, 2, '#e4d6ae') + (bow ? l('M-34 -8L38 10', WALNUT[2], 2) + l('M-33 -4L37 13', '#efe8d6', 1) : ''));
const sign = (x, y, s, t, c = GOLD) => at(x, y, s, box(-2, -4, 4, 40, WALNUT[1]) + f('M-34 -26H28L38 -14L28 -2H-34Z', c[1]) + f('M-32 -24H27L35 -14L27 -4H-32Z', c[0]) + serif(t, -1, -10, 10.5, INK, ' font-weight="700"'));
const guard = (x, y, s, o = {}) => man(x, y, s, { skin: '#c79068', c: GOLD, legs: LEAF[2], hair: null, hat: f('M-16 -47Q0 -56 16 -47Q0 -42 -16 -47Z', '#e2cf9a') + f('M-8 -49Q-7 -58 0 -58Q7 -58 8 -49Z', '#cdb478') + l('M-8 -50H8', LEAF[2], 1.8), ...o });

/** The Glasshouse. You can see straight in. That's the point of it. k = 0 … 1. */
function glasshouse(k = 1, lit = false) {
  const g = lit ? '#ffdf94' : PANE[0], g2 = lit ? '#e8b05a' : PANE[1], fr = IRON[1]; let o = '<ellipse cx="0" cy="5" rx="104" ry="7" fill="#44612f" opacity=".45"/>';
  const wing = (x, w, h) => f(`M${x} 2V${-h}Q${x + w / 2} ${-h - 22} ${x + w} ${-h}V2Z`, g) + f(`M${x + w * 0.62} 2V${-h - 10}Q${x + w * 0.85} ${-h - 7} ${x + w} ${-h}V2Z`, g2, 0.8) + l(`M${x} 2V${-h}Q${x + w / 2} ${-h - 22} ${x + w} ${-h}V2M${x} ${-h}H${x + w}M${x} ${-h * 0.5}H${x + w}M${x + w * 0.33} 2V${-h - 9}M${x + w * 0.66} 2V${-h - 9}`, fr, 1.7);
  if (k > 0.55) o += wing(-96, 40, 30) + wing(56, 40, 30) + at(-76, 0, 0.34, tub(0, 0, 1)) + f('M66 0V-8H88V0H85V-4H69V0Z', WALNUT[0]) + box(67, -11, 20, 4, '#f3ead4') + f('M-92 0q2 -12 6 0ZM90 0q2 -12 4 0Z', LEAF[1]);
  if (k > 0.25) o += wing(-56, 34, 46) + wing(22, 34, 46) + box(-50, -26, 22, 2, WALNUT[1]) + l('M-46 -24V0M-32 -24V0', WALNUT[1], 1.8) + f('M-42 -26q3 -9 6 0Z', GOLD[0]) + f('M30 0Q28 -18 38 -24Q48 -18 46 0Z', LEAF[1]) + dot(35, -12, 2, '#d98a3a') + dot(41, -16, 2, '#d98a3a');
  o += f('M-22 2V-58Q-20 -86 0 -92Q20 -86 22 -58V2Z', g) + f('M7 -90Q20 -84 22 -58V2H10V-58Q12 -76 7 -90Z', g2, 0.85) + l('M-22 2V-58Q-20 -86 0 -92Q20 -86 22 -58V2M-22 -58H22M-22 -28H22M0 -92V-58M-8 -89Q-12 -74 -12 -58V2M8 -89Q12 -74 12 -58V2', fr, 1.8);
  o += f('M-8 2V-24H8V2Z', lit ? '#fff3cf' : '#f8f2e0') + f('M8 2V-24L17 -20V7Z', GOLD[0]) + l('M8 2V-24L17 -20V7ZM-8 2V-24H8', GOLD[2], 1.5) + dot(15, -7, 1.1, INK);
  if (k > 0.25) o += f('M-5 -28V-46L0 -50L5 -46V-28Z', WALNUT[0]) + box(-9, -40, 18, 2, WALNUT[1]);
  if (k > 0.8) o += f('M-9 -91H9L5 -99H-5Z', fr) + dot(0, -103, 4.5, GOLD[0]) + l('M0 -106V-140', IRON[2], 2) + f('M0 -140Q14 -145 30 -139V-117Q14 -123 0 -118Z', GOLD[0]) + box(9, -136, 11, 15, '#f8f2e0') + f('M20 -136L26 -133V-119L20 -121Z', WALNUT[0]) + l('M-90 -31Q-76 -47 -62 -31M62 -31Q76 -47 90 -31', '#fff', 1, 0.8);
  if (k > 0.25) o += l('M-50 -10l7 -9M-16 -40l9 -11M40 -34l6 -8', '#fff', 2.6, 0.85);
  return at(0, 0, 0.92, o + scatter(-98, 2, 196, 7, 30, 6, (R) => dot(0, 0, 1.8, ['#f3d25e', '#f6efe0', '#d98a3a'][Math.floor(R() * 3)])));
}

const AMBERLEY = (panel) => {
  const W = 360, H = 200, h2 = 172, wide = (...p) => panel(W, ...p), half = (...p) => panel(h2, ...p);
  return [
    { id: '26-open', at: 25001, title: 'Amberley', opening: true, page: [
      { cap: 'He came over the last of the ice and there was grass. There were bees. He stood in it with his hat on and his scarf on, and his face began to hurt, and he worked out after a while that it was warm.', draw: () => wide(meadow(W, H, 3), at(262, 128, 0.66, glasshouse(1)), king(92, 186, 1.6), scatter(120, 90, 200, 60, 9, 4, () => dot(-1.4, 0, 1.6, INK) + dot(1.2, 0, 1.6, GOLD[0]) + l('M0 -1l2 -3', '#fff', 1.4))) },
      { half: 1, say: 'That\'s far enough. We\'re going to hit you on the left, by the oak, at ten past three. Then we\'ll do the bridge.', who: 'A very young sergeant', draw: () => half(meadow(h2, H, 5), face(PIP, 8, 32, 156)) },
      { half: 1, say: 'And I suppose that you\'d like me to believe that.', who: 'Bram', draw: () => half(meadow(h2, H, 6), bust(11, 'think', 8, 30, 156)) },
      { cap: 'He put everybody on the right. At ten past three they came in on the left, by the oak. Then they did the bridge.', draw: () => wide(meadow(W, H, 7), at(76, 150, 1, f('M-8 0Q-3 -24 -7 -44H8Q4 -22 10 0Z', WALNUT[1]) + f('M-40 -40Q-48 -66 -22 -74Q-8 -96 14 -84Q42 -82 40 -58Q46 -38 20 -38Q-4 -30 -40 -40Z', LEAF[2]) + f('M-30 -56Q-26 -74 -4 -78Q14 -82 22 -68Q8 -56 -30 -56Z', LEAF[1])), sign(122, 142, 0.95, 'HERE'), guard(170, 180, 1.4, { arm: [18, -26] }), guard(206, 172, 1.2, { arm: [18, -26] }), guard(238, 182, 1.45, { arm: [18, -26] }), king(330, 188, 1.35, { flip: 1, arm: [-6, -42] })) }] },
    { id: '26-boots', at: 25200, title: 'How do you do', page: [
      { half: 1, say: 'You\'ll win. I\'ve done the sums. I\'m going to hate you for it, for about a year. And your boots smell.', who: 'Queen Tansy', draw: () => half(inside(h2, H, 11), face(TANSY, 8, 32, 156)) },
      { half: 1, cap: 'He looked at his boots. It was the nicest thing that anybody had said to him since the coast. At least he knew where he was with it.', draw: () => half(inside(h2, H, 12), at(86, 168, 2.4, f('M-26 0V-34H-12V-14Q2 -12 2 0ZM4 2V-34H18V-14Q32 -12 32 2Z', WALNUT[1]) + f('M-26 0H2V4H-26ZM4 2H32V6H4Z', K) + l('M-24 -28H-14M6 -28H16', GOLD[1], 1.6)), l('M52 76q-8 -10 0 -18t0 -18M88 70q-8 -10 0 -18t0 -18M122 78q-8 -10 0 -18t0 -18', LEAF[2], 3, 0.7)) },
      { cap: 'There weren\'t any inside walls. There was a bed, and a bath, and a kitchen, and a throne, and you could see all of it from all of it. A minister was having the bath. He waved.', draw: () => wide(inside(W, H, 13), tub(62, 182, 1.05), man(62, 162, 1.5, { skin: '#e6bd9c', c: ['#e6bd9c', '#c39271'], hair: '#8c8b88', sit: 1, arm: [18, -44] }), box(24, 150, 78, 6, '#d8d2c2'), f('M28 156H98Q98 176 82 181H44Q28 176 28 156Z', '#f1ece0') + f('M82 156H98Q98 176 82 181H70Q86 172 82 156Z', '#bdb6a5'), at(152, 184, 1, f('M-22 0V-20H26V0H22V-8H-18V0Z', WALNUT[0]) + box(-20, -26, 46, 10, '#f3ead4') + box(-20, -31, 14, 7, '#fff')), at(222, 184, 1, box(-20, -30, 40, 30, IRON[1]) + box(-14, -20, 28, 14, '#e58a3c') + box(-23, -34, 46, 5, IRON[2]) + f('M-8 -34Q-10 -46 0 -46Q10 -46 8 -34Z', '#c9774a')), at(302, 184, 1.15, f('M-15 0V-46L0 -60L15 -46V0Z', GOLD[1]) + box(-10, -24, 20, 6, LEAF[1]) + f('M-10 -26V-42L0 -52L10 -42V-26Z', GOLD[0])), king(258, 190, 1.35, { flip: 1 })) },
      { half: 1, say: 'Good morning. I don\'t like this inn. The bed\'s lumpy, and that\'s because I can\'t be bothered. Breakfast is very good.', who: 'The innkeeper', draw: () => half(inside(h2, H, 14), face({ skin: 2, hair: 'bun', tint: 'grey', round: 1, chest: ['apron', ['#f3ead4', '#cbbd9a'], LEAF] }, 8, 32, 156)) },
      { half: 1, cap: 'Breakfast was very good. He hadn\'t slept so well in his life. You don\'t, if you\'ve been told about the lump.', draw: () => half(inside(h2, H, 15), at(86, 0, 1, table(150, 140, WALNUT)), at(86, 138, 1.5, f('M-28 0Q0 7 28 0Q20 -4 0 -4T-28 0Z', '#fff') + dot(-8, -5, 7, '#fbf4e2') + dot(-8, -6, 3.4, '#eab13c') + f('M4 -3Q8 -11 20 -8L22 -3Z', '#b0603f')), at(140, 140, 1, f('M-9 0V-18H9V0Z', '#d98a3a') + l('M9 -14q8 2 0 9', '#d98a3a', 3))) }] },
    { id: '26-court', at: 25400, title: 'Fine', page: [
      { half: 1, say: 'The prisoner was asked how he was. He said that he was fine. He wasn\'t, was he? His dog had died.', who: 'The magistrate', draw: () => half(inside(h2, H, 21), face(JUDGE, 8, 32, 156)) },
      { half: 1, cap: 'He got two days. They weren\'t in a cell. He had to sit down with somebody and tell them all about the dog.', draw: () => half(inside(h2, H, 22), man(58, 186, 1.9, { sit: 1, skin: '#d9a882', c: ['#7a8494', '#525c6b'], hair: '#8c8b88' }), guard(118, 186, 1.8, { sit: 1, flip: 1, arm: [12, -28] }), at(88, 90, 0.9, f('M-26 -14H26V12H-26Z', '#fff') + f('M-16 6V-2Q-16 -7 -8 -7H4L8 -11L12 -7V-1H8V6H5V1H-9V6Z', WALNUT[0]) + f('M-6 12L0 22L6 12Z', '#fff'))) },
      { cap: 'Then the magistrate looked at him over his glasses. Visitors had to answer one question, he said. It was only the one, and it wasn\'t a hard one. Was he a good king?', draw: () => wide(inside(W, H, 23), at(76, 190, 1.2, box(-34, -58, 68, 58, WALNUT[0]) + box(-38, -62, 76, 7, WALNUT[1]) + box(-26, -48, 52, 40, WALNUT[1])), man(76, 126, 1.6, { skin: '#d9a882', c: IRON, hair: '#dedbd2', arm: [20, -36] }), at(148, 190, 1, l('M-14 0V-40H14V0M-14 -40H14', WALNUT[1], 4)), king(214, 188, 1.9), [270, 300, 330].map((x, i) => guard(x, 188 - (i % 2) * 6, 1.4, { flip: 1, skin: ['#84543a', '#e6bd9c', '#c79068'][i] })).join('')) },
      { half: 1, cap: 'It was quiet for a good while. You could hear the bees. You could hear a man, a long way off, getting out of the bath.', draw: () => half(inside(h2, H, 24), bust(11, 'idle', 8, 30, 156)) },
      { half: 1, say: 'I don\'t know. I\'ve been trying to find out. I count the sheep, mostly.', who: 'Bram', draw: () => half(inside(h2, H, 25), bust(11, 'think', 8, 30, 156, { flip: 1 })) },
      { cap: 'The magistrate wrote it down. He read it through. Then he stamped it, and he shook Bram\'s hand, and said he\'d been asking that question for thirty years, and that was the first one that he\'d been able to stamp.', draw: () => wide(inside(W, H, 26), sheet(180, 98, 210, 130, ['Is he a good king?', '', 'He doesn\'t know.', 'He\'s been trying', 'to find out.'], { r: -3, size: 14, gap: 19 }), at(262, 130, 1, dot(0, 0, 26, 'none') + `<circle r="24" fill="none" stroke="#a5472f" stroke-width="3.5"/><circle r="18" fill="none" stroke="#a5472f" stroke-width="1.5"/>` + serif('TRUE', 0, 5, 13, '#a5472f', ' font-weight="700"'), ' rotate(-14)')) }] },
    { id: '26-violin', at: 25600, title: 'The violin', page: [
      { cap: 'Every evening at seven, everybody stopped what they were doing. They came and they sat down. The queen came out with a violin.', draw: () => wide(inside(W, H, 31, EVE), glow(236, 96, 100), man(236, 172, 2, { dress: 1, skin: '#e6bd9c', c: GOLD, hair: '#a3522c', arm: [18, -38], arm2: [-16, -36] }), at(226, 88, 0.52, fiddle(1, 1), ' rotate(76)'), [18, 52, 88, 124, 160, 300, 338].map((x, i) => at(x, 204 + (i % 2) * 7, 1.15, f('M-22 0L-17 -26Q0 -36 17 -26L22 0Z', K) + dot(0, -42, 11, K))).join('')) },
      { half: 1, cap: 'It was like a gate. It was like a gate that had been shut on a goose. It went on for forty minutes.', draw: () => half(inside(h2, H, 32, EVE), at(86, 104, 2.4, fiddle(1, 1), ' rotate(20)'), l('M20 60l10 -12l4 14l10 -16l4 16M120 40l10 -14l5 16l11 -14l3 15M118 168l10 -13l5 15l10 -14', '#fff', 2.6, 0.85)) },
      { half: 1, say: 'Lovely.', who: 'Everybody', draw: () => half(inside(h2, H, 33, EVE), [[40, 116, '#e6bd9c', '#8c8b88'], [90, 98, '#84543a', '#1a1718'], [138, 118, '#c79068', '#5d3f2a'], [62, 176, '#d9a882', '#dedbd2'], [116, 178, '#66412e', '#2c2829']].map(([x, y, s, q]) => at(x, y, 1.35, f('M-24 34Q-20 14 0 13Q20 14 24 34Z', GOLD[1]) + dot(0, 0, 15, s) + f('M-15 -2Q-16 -18 0 -18Q16 -18 15 -2Q8 -11 0 -11T-15 -2Z', q) + l('M-8 -1q3 -3 5 0M4 -1q3 -3 5 0M-6 6Q0 10 6 6', K, 1.6))).join('')) },
      { half: 1, say: 'But that\'s a lie! Isn\'t that against the law?', who: 'Bram, too loudly', draw: () => half(inside(h2, H, 34, EVE), bust(11, 'wow', 8, 30, 156)) },
      { half: 1, cap: 'Nobody would look at him. The magistrate was looking for something in his hat.', draw: () => half(inside(h2, H, 35, EVE), man(86, 196, 2.9, { skin: '#d9a882', c: IRON, hair: '#dedbd2', arm: [14, -30], arm2: [-10, -26] }), at(92, 116, 1.6, f('M-22 0Q0 9 22 0Q14 -5 0 -5T-22 0Z', '#e2cf9a') + f('M-11 2Q-10 16 0 16Q10 16 11 2Z', '#cdb478'))) }] },
    { id: '26-kind', at: 25800, title: 'What it\'s for', page: [
      { half: 1, say: 'It\'s horrible, isn\'t it? You needn\'t pull a face, I\'ve got ears. I\'ve had lessons, too. They made it worse.', who: 'Queen Tansy', draw: () => half(inside(h2, H, 41, EVE), glow(86, 80, 90), face({ ...TANSY, brow: 'sly' }, 8, 32, 156)) },
      { half: 1, say: 'Then why do you play it?', who: 'Bram', draw: () => half(inside(h2, H, 42, EVE), glow(86, 80, 90), bust(11, 'think', 8, 30, 156)) },
      { cap: 'She said that telling the truth was easy. You only had to open your mouth. Her people had got so good at it that they\'d stopped noticing if it landed on anybody. So she\'d gone and bought the worst violin in the shop.', draw: () => wide(inside(W, H, 43, EVE), box(24, 60, 150, 110, WALNUT[1]) + box(30, 66, 138, 98, WALNUT[2]), [56, 98, 140].map((x, i) => at(x, 122, 0.86, fiddle(1), ` rotate(${[0, 4, -3][i]})`)).join(''), sheet(140, 162, 40, 17, ['no refunds'], { size: 8, gap: 9 }), man(236, 186, 2, { dress: 1, skin: '#e6bd9c', c: GOLD, hair: '#a3522c', arm2: [-24, -44] }), man(304, 186, 1.8, { flip: 1, skin: '#c79068', c: LEAF, hair: '#8c8b88', arm: [4, -52] })) },
      { half: 1, say: 'So once a day they\'ve got to look at somebody who\'s trying her best, and think of something kind. It hurts them. You can see it. They\'re getting a lot better.', who: 'Queen Tansy', draw: () => half(inside(h2, H, 44, EVE), glow(86, 80, 90), face({ ...TANSY, brow: undefined }, 8, 32, 156, 1)) },
      { half: 1, cap: 'He thought about that. He thought of a few things he\'d said to people, that had been perfectly true.', draw: () => half(meadow(h2, H, 45, EVE), king(86, 190, 2.4), glow(140, 40, 26, '#ffe2a0', 0.3)) }] },
    { id: '26-lovely', at: 26000, title: 'Seven o\'clock', page: [
      { cap: 'He won. She told him it was a good clean fight and that she hated him, and she looked at the clock. It was nearly seven. She said that he didn\'t have to stay.', draw: () => wide(inside(W, H, 51, EVE), glow(190, 90, 100), man(140, 184, 2.1, { dress: 1, skin: '#e6bd9c', c: GOLD, hair: '#a3522c' }), king(214, 188, 2, { flip: 1 }), at(300, 64, 1, dot(0, 0, 24, WALNUT[1]) + dot(0, 0, 20, '#fbf4e2') + l('M0 0L-9 10M0 0L-2 -16', K, 2.4)), at(100, 184, 0.7, fiddle(1), ' rotate(-24)')) },
      { half: 1, cap: 'He stayed. He had a seat at the front. It was worse at the front. She\'d learned a new one, for the occasion. It had a high bit in it.', draw: () => half(inside(h2, H, 52, EVE), bust(11, 'wow', 8, 30, 156), l('M14 46l9 -12l5 14l10 -15M122 38l10 -13l4 14l12 -13', '#fff', 2.4, 0.8)) },
      { half: 1, say: 'It was lovely.', who: 'Bram', draw: () => half(inside(h2, H, 53, EVE), glow(86, 90, 90), bust(11, 'cool', 8, 30, 156)) },
      { half: 1, cap: 'She went pink. It turned out he\'d nearly meant it. She put down that she\'d only hate him until March.', draw: () => half(inside(h2, H, 54, EVE), glow(86, 90, 90), dot(58, 118, 9, '#e58a7c', 0.6), face({ ...TANSY, brow: undefined, eyes: 'closed' }, 8, 32, 156), dot(66, 120, 8, '#e0766a', 0.4), dot(106, 120, 8, '#e0766a', 0.4)) },
      { half: 1, say: 'The boots are staying outside, though.', who: 'Queen Tansy', draw: () => half(inside(h2, H, 55, EVE), box(38, 26, 96, 158, '#f8f2e0'), f('M134 26L166 40V198L134 184Z', GOLD[0]) + l('M38 184V26H134V184M134 26L166 40V198L134 184', GOLD[2], 3), dot(156, 116, 4, INK), at(86, 180, 1.3, f('M-26 0V-34H-12V-14Q2 -12 2 0ZM4 2V-34H18V-14Q32 -12 32 2Z', WALNUT[1]) + f('M-26 0H2V4H-26ZM4 2H32V6H4Z', K))) },
      { move: 1, say: 'It\'s been in the kitchen, up on a hook. You can read it from the road. White\'s queen moves up behind her bishop, and they both look at the king\'s corner. She isn\'t hiding a thing. She\'s telling him where she\'s going to hit him.', who: 'Queen Tansy', draw: () => wide(inside(W, H, 57), face({ ...TANSY, brow: undefined }, 6, 26, 142), sheet(262, 104, 170, 112, [], { r: 3 }), at(262, 104, 1, box(-70, -42, 26, 36, '#fffaf0') + f('M-44 -42L-32 -36V0L-44 -6Z', GOLD[0]) + l('M-70 -6V-42H-44V-6', GOLD[2], 1.8) + serif('13. Qd2', 10, 24, 38, INK, ' font-weight="700"'), ' rotate(3)'), l('M262 44V22', IRON[2], 3), dot(262, 46, 3.5, IRON[2])) }] },
  ];
};

const WORLDS = lights('glasshouse', [['#c5b98c', '#8b8154'], ['#4b4a52', '#2e2d36']], [
  ['grass', false, [90, 48, 17, '#fff4cf'], ['#d8c48c', '#ead9aa', '#f5eccb'], ['#b7c4b0', '#8fa587'], ['#a8bd68', '#83a04f', '#5e7e3d', '#41592c']],
  ['oak', false, [280, 44, 15, '#fff8dc'], ['#a9c4bd', '#cfdcc4', '#eee8c8'], ['#a3b795', '#7f9a72'], ['#9db35c', '#789246', '#557036', '#3a5027']],
  ['honey', false, [220, 96, 22, '#ffd98a'], ['#cf9f62', '#e6bf7d', '#f4dea6'], ['#b89a5e', '#957b47'], ['#cfae52', '#a98a3c', '#7d682e', '#574a22']],
  ['seven', true, [70, 60, 14, '#ffe6b8'], ['#2e2a40', '#54445a', '#96695a'], ['#4c4552', '#383544'], ['#6f7a4c', '#51603c', '#39482f', '#263222']],
  ['march', false, [160, 40, 14, '#ffffff'], ['#b9cdc6', '#dbe4d2', '#f3efdc'], ['#bcccc0', '#93ab9c'], ['#b9c983', '#90a963', '#68854a', '#486136']],
]);
const hive = `<path d="M-12 0V-5H12V0Z" fill="#5f3b22"/><path d="M-13 -5Q-15 -24 0 -29Q15 -24 13 -5Z" fill="#e0b65a"/><path d="M3 -28Q15 -24 13 -5H5Q9 -18 3 -28Z" fill="#b98a35"/><path d="M-13 -11H13M-12 -17H12M-9 -23H9" stroke="#8d6424" stroke-width="1.300"/><path d="M-3 -5Q-3 -11 0 -11Q3 -11 3 -5Z" fill="#302a20"/>`;
const sunny = `<path d="M0 0Q-2 -14 1 -30M0 -9Q-9 -11 -13 -17M0 -15Q8 -16 12 -22" stroke="#44612f" stroke-width="2.200" fill="none" stroke-linecap="round"/><circle cx="1" cy="-34" r="9" fill="#e8b84a"/><circle cx="1" cy="-34" r="4.200" fill="#6b4318"/><path d="M-13 -17q-4 -4 -2 -8q6 2 5 8ZM12 -22q0 -6 5 -8q3 6 -1 9Z" fill="#688a43"/>`;
const cloche = `<path d="M-12 0V-13Q-11 -25 0 -26Q11 -25 12 -13V0Z" fill="#dbe9e0" opacity=".75"/><path d="M-6 0Q-8 -9 -2 -14Q0 -8 -1 0ZM1 0Q0 -9 7 -11Q8 -4 4 0Z" fill="#688a43"/><path d="M-12 0V-13Q-11 -25 0 -26Q11 -25 12 -13V0Z" fill="none" stroke="#7c8a7c" stroke-width="1.500"/><circle cx="0" cy="-28" r="2.200" fill="#7c8a7c"/><path d="M-8 -9Q-8 -18 -3 -20" stroke="#fff" stroke-width="1.800" fill="none"/>`;
const post26 = `<path d="M-2 0V-42H2V0Z" fill="#5f3b22"/><path d="M-15 -41H11L17 -35L11 -29H-15Z" fill="#e8b84a"/><path d="M-10 -35H8" stroke="#302a20" stroke-width="2"/><path d="M14 -26H-9L-14 -21L-9 -16H14Z" fill="#c08a2c"/><path d="M-6 -21H9" stroke="#302a20" stroke-width="1.700"/>`;
const plum = `<path d="M-3 0Q-1 -14 -3 -24H4Q2 -12 5 0Z" fill="#5f3b22"/><path d="M-18 -22Q-24 -36 -11 -41Q-6 -54 7 -50Q21 -46 18 -34Q23 -22 9 -20Q-6 -15 -18 -22Z" fill="#688a43"/><path d="M7 -50Q21 -46 18 -34Q23 -22 9 -20Q14 -34 7 -50Z" fill="#44612f"/><circle cx="-9" cy="-28" r="2.500" fill="#e8b84a"/><circle cx="2" cy="-38" r="2.500" fill="#e8b84a"/><circle cx="6" cy="-26" r="2.500" fill="#d98a3a"/>`;
const chairOut = `<path d="M-8 0V-14M8 0V-14M-8 -14V-32M8 -14V-32" stroke="#5f3b22" stroke-width="2.600"/><path d="M-10 -16H10V-12H-10ZM-8 -32H8V-28H-8ZM-8 -25H8V-22H-8Z" fill="#8a5a36"/>`;
const PROPS = [[prop(10, sunny, 1), 14, 43, 11], [prop(17, plum, 1), 21, 52, 6], [prop(13, hive), 15, 30, 4], [prop(12, cloche), 13, 31, 4], [prop(13, post26), 18, 43, 3], [prop(9, chairOut), 11, 33, 2]];
const HORIZON = 'M-10 230V146L36 116L78 138L130 98L186 136L236 106L296 142L346 112L410 140V240H-10Z';
const beyond = (a, b) => `<path d="M-10 164Q70 146 160 156T410 150V204H-10Z" fill="${b}" opacity=".55"/><path d="M120 109L130 98L144 108L136 112ZM228 111L236 106L246 112ZM30 120L36 116L44 120Z" fill="#fff" opacity=".7"/><g transform="translate(312 150)" opacity=".8"><path d="M-22 4V-9Q-14 -16 -7 -9V-19Q0 -28 7 -19V-9Q14 -16 22 -9V4Z" fill="${a}"/><path d="M-22 -3H22M-14 4V-12M0 4V-24M14 4V-12" stroke="#fff6da" stroke-width="1" opacity=".7"/></g>`;
const PLACES = places(`
Warm | Take your scarf off. Nobody's going to pinch it. They'd have to tell you.
First Bee | He hasn't got anything to say to you.
Ten Past Three | They were on time, too.
By the Oak | They did say.
The Honest Inn | The bed's lumpy.
The Lump | It's exactly where they told you.
Good Breakfast | It is, you know.
Mind the Boots | They've put them on the line. It hasn't helped.
A House for Looking Into | Everybody can see you, so stand up straight.
Whose Bath? | It's the Minister for Roads. He's in there until noon.
Not Fine | Two days, and a biscuit.
A Dog Called Button | He'd like to tell you about him. Go on. Sit down.
Plain Talk | The bread's stale at this end. It's better at the other.
The Second Best Pie | There's a better one over the road.
Somebody's Aunt | She preferred your brother, and you haven't got one.
A Haircut | They told him.
The Only Question | It's all right not to know.
Stamped | It's the one thing he's kept in his good pocket.
Forty Years Married | They've heard everything.
No, It Doesn't Suit You | The other one did, though.
Glass Door | Mind out! You'll leave a nose on it.
Bee Orchard | It hums. It's a good deal more in tune than some.
Actual Size | The fish was four inches long. He'll show you.
Garden Peas, Early | They're not that early. It says so on the sign.
Seven O'Clock | You had better sit down.
Like a Gate | It wants oiling.
And a Goose | You can hear just where it was shut in.
The High Bit | The dogs have gone home.
Forty Minutes | There's an encore.
Everybody Said So | They looked at their shoes, and they said so.
The Worst One in the Shop | He'd been trying to get rid of it since spring.
No Refunds | He'd heard her try it out.
Lessons | Her teacher moved to the coast. He told her why.
Open Your Mouth | That's all there is to it. It's the shutting that takes years.
Where It Lands | She used to be a very good singer, until somebody mentioned it.
True Things You Said | You can go back and say another one.
A Clean Fight | They told us where all of the holes were.
The Bridge | They did the bridge afterwards. It was in the letter.
Paint, Wet | It is, though.
Old Quarrel | It's been settled. She was right.
A Weather Forecast | They don't know. They've written "We don't know."
Pollen | Gesundheit.
Blunt Knives | They're sold as blunt knives. They sell very well.
A Compliment | It's hanging up in the square. There's only been the one.
Front Row | It's louder.
Nearly Meant It | It's how it starts.
Pink | It's only the light. No. It isn't.
Until March | She's put it on the calendar.
Boots Outside | They've got a little roof of their own.
The Glasshouse | She can see you coming. She says you look tired. You are.`);

const grd = f('M-16 -30L-14 -78Q0 -87 14 -78L18 -30Q0 -24 -16 -30Z', GOLD[0]) + f('M4 -84Q11 -82 14 -78L18 -30Q12 -27 7 -27Z', GOLD[1]) + box(-8, -70, 12, 21, '#f8f2e0') + f('M4 -70L10 -66V-46L4 -49Z', WALNUT[0]) + l('M-15 -40H16', LEAF[2], 3.4) + dot(2, -95, 11, '#c79068') + dot(8, -96, 1.4, K) + l('M6 -89h5', K, 1.4) + f('M-20 -101Q2 -115 26 -101Q2 -93 -20 -101Z', '#e2cf9a') + f('M-9 -104Q-8 -118 3 -118Q14 -118 14 -104Z', '#cdb478') + l('M-9 -105H14', LEAF[2], 3) + l('M32 -4V-140', WALNUT[1], 3.6) + f('M8 -160H48L60 -148L48 -136H8Z', GOLD[1]) + f('M10 -158H47L57 -148L47 -138H10Z', '#f6ecce') + serif('HERE', -30, -143, 14, INK, ' font-weight="700" transform="scale(-1 1)"') + l('M-8 -72L31 -58', GOLD[0], 8) + l('M12 -72L33 -84', GOLD[1], 7) + dot(32, -58, 4, '#c79068') + dot(34, -84, 4, '#c79068');
const WAR = {
  army: {
    foot: { gait: 'march', body: grd, legs: [[-6, -32, 32, 9, LEAF[2]], [8, -32, 32, 9, '#2c4220']] },
    flag: (s) => l('M0 0V-150', WALNUT[1], 3.4) + f(`M0 -150Q24 ${-157 - s * 4} 52 ${-149 + s * 3}V${-103 + s * 3}Q24 ${-111 - s * 3} 0 -104Z`, GOLD[0]) + box(15, -145 - s, 16, 32, '#f8f2e0') + f(`M31 ${-145 - s}L43 ${-140 - s}V${-107 - s}L31 ${-113 - s}Z`, WALNUT[0]) + dot(40, -125 - s, 1.4, GOLD[0]), dust: '#e8d79a' },
  stone: ({ pawn, part, drum, ring, ball, box, cut, M, V, pole }) => [pawn(), drum(0.29, 0.31, 0.025, M(-0.01, 1.03, 0, 0, 0, 0.08), 1), part(0.15, M(-0.01, 1.04, 0, 0, 0, 0.08), 1, 0, Math.PI * 2, 0, 1.57), ring(0.152, 0.018, M(-0.01, 1.06, 0, Math.PI / 2, -0.08, 0), 2), box(0.03, 0.26, 0.15, M(0.2, 0.5, 0, 0, 0, 0.2), 3), box(0.03, 0.28, 0.13, M(0.25, 0.5, 0.13, 0, 0.7, 0.2), 2), pole(V(0.16, 0.02, 0.33), V(0.16, 1.42, 0.33), 0.024), cut([[-0.3, 0], [0.2, 0], [0.34, 0.12], [0.2, 0.24], [-0.3, 0.24]], 0.03, M(0.17, 1.36, 0.35), 1), box(0.3, 0.03, 0.02, M(0.13, 1.48, 0.38), 2), ball(0.05, 0.17, 0.6, 0.32, 2)],
  mat: [[0.105, 0.082, 0.036], [0.36, 0.29, 0.14], [1, 0.78, 0.36], [0.085, 0.078, 0.052], 0.66], best: 'qrn',
  lines: ['They\'ve sent a letter with where, and when, and which boots.', 'We didn\'t believe the letter. We do now.', 'Their scout came over and asked if he could count us. He got two hundred and eleven. He\'s right.', 'One of them told me that my left side was my weak side, and then he hit it.', 'I said that I wasn\'t frightened, and I got arrested.', 'They say they\'ve got forty more behind the barn. We looked. It\'s forty.', 'Harris is winning an argument with one. No. He\'s crying.', 'They\'ve put up a sign that says "Trap". It\'s a very good trap.', 'I tried a feint, sir. Eleven of them told me it was beneath me.', 'The bees aren\'t with them. The bees asked us to make that clear.', 'It\'s nearly seven. They\'ve all sat down in rows. Nobody will say why.', 'We heard it. We want to go home, sir.', 'They said that the middle was undefended. It was undefended. We felt terrible.', 'I asked one how it was going, and it took him an hour.', 'They\'ve told Venn that he\'s good with children. He\'s had to sit down.', 'They\'re falling back to the plum trees. It was on the timetable.', 'We took the kitchen garden. They\'ve told us which plums are ripe.', 'You can see them all in there. They can see all of us. It\'s very awkward.', 'Their captain says that they\'re about to lose. He\'s ever so cross.', 'The front door\'s open. It says on it that it\'s the front door.'],
};
const AIR = { n: 34, tones: ['#fff3c4', '#f6d978', '#ffffff'], born(p, w, h, first, rnd) { p.x = rnd(-0.1, 1) * w; p.y = rnd(0.15, 0.95) * h; p.r = rnd(0.8, 2.3); p.a = rnd(0, 6); p.life = rnd(7, 13); p.bee = Math.random() < 0.13; p.cx = p.x; p.cy = p.y; p.w = w; if (!first) p.t = 0; }, move(p, dt, wind, u) { if (p.bee) { p.cx += (14 + wind * 8) * u * dt; p.x = p.cx + Math.sin(p.t * 2.1 + p.a) * 24 * u + Math.sin(p.t * 7) * 3 * u; p.y = p.cy + Math.sin(p.t * 3.3 + p.a) * 13 * u; } else { p.x += (7 + wind * 16) * u * dt; p.y += Math.sin(p.t * 0.8 + p.a) * 6 * u * dt - 2 * u * dt; } }, draw(g, p, u) { const fade = Math.min(1, p.t, (p.life - p.t) / 1.5); if (fade <= 0) return; if (p.bee) { g.globalAlpha = 0.85 * fade; g.fillStyle = '#3a2c14'; g.beginPath(); g.ellipse(p.x, p.y, 2.6 * u, 1.8 * u, 0, 0, 6.3); g.fill(); g.fillStyle = '#e8b84a'; g.fillRect(p.x - 0.6 * u, p.y - 1.7 * u, 1.2 * u, 3.4 * u); g.globalAlpha = 0.5 * fade; g.fillStyle = '#ffffff'; g.beginPath(); g.ellipse(p.x, p.y - 2.6 * u, 2 * u, 1.2 * u * (0.6 + 0.4 * Math.sin(p.t * 60)), 0, 0, 6.3); g.fill(); return; } g.globalAlpha = 0.6 * fade * p.z; g.beginPath(); g.arc(p.x, p.y, p.r * u, 0, 6.3); g.fill(); } }; // pollen in the sun, and a bee or two with somewhere to be
const call = (tone, k) => { tone({ freq: 212, dur: 1.5, type: 'sawtooth', gain: 0.0035, slide: 1.12 }); tone({ freq: 219, dur: 1.4, type: 'sawtooth', gain: 0.003, delay: 0.3, slide: 0.9 }); if (k > 0.45) [[587, 0, 0.6, 1.03], [659, 0.6, 0.5, 0.95], [722, 1.1, 0.8, 1.06], [560, 1.95, 1.1, 0.9]].forEach(([q, d, n, s]) => { tone({ freq: q, dur: n, type: 'sawtooth', gain: 0.0048, delay: 1.7 + d, slide: s }); tone({ freq: q * 1.013, dur: n, type: 'sawtooth', gain: 0.003, delay: 1.7 + d, slide: s }); }); }; // a bee going past, and somebody, over there, trying her best
const LAND = { name: 'Amberley', queen: 'Queen Tansy Merriweld, the Honest', worlds: WORLDS, places: PLACES, seat: glasshouse, seatW: 106, home: 'The Glasshouse', kind: 'glasshouse', props: PROPS, horizon: HORIZON, beyond, war: WAR, air: AIR, call };

return { LAND, STORY: AMBERLEY };
})();

export const LAND27 = (() => {
// The twenty-seventh land: Hvitland, which is one hut on top of the ice. King Orm, twelve dogs, and a second cup that nobody has ever used.

const ICE = ['#e3ebf2', '#b4c5d8', '#7d95b3', '#4a6186'], NIGHT = ['#101a30', '#1c2a47', '#33466a'], TAR = ['#5a4a44', '#3c302d', '#241d1c'], RED = ['#b0483c', '#7c2f2a'], FUR = [['#8d8f96', '#5d6069', '#e8eaec'], ['#4b4a50', '#2f2e35', '#dfe1e4'], ['#b98f62', '#86633f', '#f3e8d6'], ['#d9dade', '#a7abb5', '#ffffff']], GREEN = '#8fe0b4', LAMP = '#ffcf87', INK = '#1d2130';
const ORM = { skin: 0, hair: 'none', tint: 'white', beard: 'full', old: 1, head: ['cap', RED, ['#e8eaec', '#b4c5d8']], chest: ['coat', ['#5b6d8c', '#3c4b66', '#8ba0c0'], ICE] };

const stars = (w, h, n, seed) => scatter(0, 0, w, h * 0.55, n, seed, () => dot(0, 0, 0.9, '#eef4ff', 0.8));
/** The lights: tall thin pleats, standing on their hems. */
const pleats = (w, h, seed, c = GREEN) => { const R = rng(seed); let o = ''; for (let i = 0; i < w / 7; i++) { const x = i * 7, y = h * (0.3 + 0.09 * Math.sin(i * 0.23 + seed) + 0.04 * Math.sin(i * 0.61)), t = 30 + R() * 46; o += f(`M${x} ${y.toFixed(0)}L${x + 2} ${(y - t).toFixed(0)}H${x + 6}L${x + 7} ${(y + 1).toFixed(0)}Z`, c, (0.12 + R() * 0.22).toFixed(2)); } return o + l(Array.from({ length: Math.ceil(w / 7) + 1 }, (_, i) => `${i ? 'L' : 'M'}${i * 7} ${(h * (0.3 + 0.09 * Math.sin(i * 0.23 + seed) + 0.04 * Math.sin(i * 0.61))).toFixed(0)}`).join(''), '#e4fff0', 1.4, 0.5); };
const cap = (w, h, seed = 3, lightsOn = 1) => box(0, 0, w, h, NIGHT[1]) + box(0, 0, w, h * 0.24, NIGHT[0]) + box(0, h * 0.52, w, h * 0.2, NIGHT[2]) + stars(w, h, Math.round(w / 7), seed) + (lightsOn ? pleats(w, h, seed) : '') + f(`M-4 ${h * 0.68}Q${w * 0.5} ${h * 0.63} ${w + 4} ${h * 0.67}V${h + 4}H-4Z`, ICE[3]) + f(`M-4 ${h * 0.75}Q${w * 0.4} ${h * 0.7} ${w + 4} ${h * 0.76}V${h + 4}H-4Z`, ICE[2]) + f(`M-4 ${h * 0.86}Q${w * 0.6} ${h * 0.8} ${w + 4} ${h * 0.85}V${h + 4}H-4Z`, ICE[1]) + scatter(0, h * 0.74, w, h * 0.24, Math.round(w / 16), seed + 2, () => l('M-9 0Q0 -3 9 0', '#fff', 1.5, 0.6), { turn: 6 });
/** A dog. c: which coat, m: sit, lie or stand. */
const dog = (x, y, s, { c = 0, pose = 'sit', flip, shut } = {}) => { const [a, b, w] = FUR[c], head = f('M-10 -4L-11 -19L-4 -13H5L11 -20L12 -4Q14 4 20 6Q21 11 15 12L4 13Q-8 12 -10 -4Z', a) + f('M-3 -1Q2 -7 7 -2Q13 5 20 6Q21 11 15 12L4 13Q-3 10 -3 -1Z', w) + f('M-10 -17L-7 -12L-10 -7ZM9 -17L6 -12L10 -8Z', b) + dot(19, 6.6, 2.1, K) + (shut ? l('M2 0q2 2 4 0', K, 1.5) : dot(4, 0, 1.6, K)); return at(x, y, s, (pose === 'lie' ? f('M-30 0Q-34 -20 -12 -20Q12 -22 20 -8L30 -6L31 0Z', a) + f('M-30 0Q-26 -10 -10 -8Q6 -8 12 0Z', b) + f('M-30 -2Q-44 -4 -40 -16Q-30 -24 -24 -14Q-32 -10 -26 -2Z', w) + at(20, -15, 0.92, head) : pose === 'stand' ? f('M-26 -34Q0 -40 18 -36L20 0H13L11 -18Q-6 -14 -16 -19L-18 0H-25L-23 -18Q-30 -26 -26 -34Z', a) + f('M-22 -20Q0 -12 16 -20L20 0H13L11 -18Q-6 -14 -16 -19L-18 0H-25Z', b) + f('M-24 -32Q-40 -34 -38 -48Q-30 -58 -20 -50Q-30 -46 -22 -36Z', w) + at(20, -40, 0.95, head) : f('M-18 0Q-24 -18 -10 -30Q-2 -42 10 -38Q18 -26 14 -14L17 0Z', a) + f('M4 -34Q17 -30 14 -14L17 0H9Q7 -18 4 -34Z', w) + f('M-18 0Q-20 -14 -6 -14Q2 -12 1 0Z', b) + f('M-17 -1Q-32 0 -32 -12Q-25 -18 -20 -8Z', w) + at(4, -44, 0.98, head)), flip ? ' scale(-1 1)' : ''); };
const chair27 = (x, y, s) => at(x, y, s, l('M-11 0V-46M11 0V-22M-11 -22H11M-11 -44H-3', TAR[1], 4) + box(-13, -25, 26, 5, TAR[0]) + l('M-11 -38H-4M-11 -32H-4', TAR[0], 3));
const cup = (x, y, s, c = RED) => at(x, y, s, f('M-9 0L-10 -17H10L9 0Q0 3 -9 0Z', c[0]) + f('M4 1L5 -17H10L9 0Q7 1 4 1Z', c[1]) + l('M10 -14q8 1 -1 10', c[0], 2.6) + f('M-10 -17Q0 -20 10 -17Q0 -14 -10 -17Z', '#4a2c1c'));
const paw = (x, y, s, c = INK) => at(x, y, s, f('M-9 6Q-9 -2 0 -3Q9 -2 9 6Q6 11 0 8Q-6 11 -9 6Z', c) + dot(-10, -6, 3.6, c) + dot(-3.6, -11, 3.8, c) + dot(3.6, -11, 3.8, c) + dot(10, -6, 3.6, c));
const snug = (w, h, seed = 4) => { const R = rng(seed); let o = box(0, 0, w, h, TAR[0]); for (let y = 0; y < h; y += 22) o += box(0, y + 19, w, 3, TAR[2]) + l(`M${(R() * w).toFixed(0)} ${y + 8}h${(14 + R() * 24).toFixed(0)}M${(R() * w).toFixed(0)} ${y + 13}h${(10 + R() * 20).toFixed(0)}`, TAR[1], 1.6); return o + box(0, 0, w, h * 0.2, TAR[2], 0.4) + glow(w * 0.5, h * 0.52, h * 0.55, LAMP, 0.16); };

/** One hut. There are twelve smaller ones, but they're spoken for. k = 0 … 1. */
function thehut(k = 1, lit = false) {
  const g = lit ? LAMP : '#2a2526'; let o = '<ellipse cx="0" cy="6" rx="106" ry="7" fill="#4a6186" opacity=".4"/>';
  const kennel = (x, y, s, c) => at(x, y, s, f('M-11 0V-10L0 -18L11 -10V0Z', TAR[0]) + f('M5 -14L11 -10V0H5Z', TAR[1]) + f('M-14 -8L0 -20L14 -8L12 -12L0 -23L-12 -12Z', ICE[0]) + f('M-5 0V-6Q0 -11 5 -6V0Z', K) + (c === undefined ? '' : f('M-4 0Q-4 -5 0 -5Q4 -5 4 0Z', FUR[c][0])));
  if (k > 0.55) for (let i = 0; i < 6; i++) o += kennel(-98 + i * 11.5, 2 - (i % 2) * 5, 0.62, i % 4) + kennel(98 - i * 11.5, 2 - (i % 2) * 5, 0.62, (i + 2) % 4);
  if (k > 0.25) o += f('M-36 3V-22H-20V3Z', TAR[1]) + f('M-39 -20L-20 -32V-22Z', ICE[1]) + box(27, -10, 26, 12, '#8a6a4c') + l('M27 -6H53M27 -2H53M34 -10V2M44 -10V2', TAR[1], 1.4) + f('M25 -10Q38 -17 55 -10Z', ICE[0]);
  o += f('M-24 3V-34H24V3Z', TAR[0]) + f('M12 3V-34H24V3Z', TAR[1]) + l('M-24 -26H24M-24 -18H24M-24 -10H24M-24 -2H24', TAR[2], 1.4) + f('M-33 -30L0 -62L33 -30L30 -26L0 -52L-30 -26Z', ICE[0]) + f('M0 -62L33 -30L30 -26L0 -52Z', ICE[1]) + f('M-22 -34L0 -53L22 -34Z', TAR[0]) + f('M0 -53L22 -34H8Z', TAR[1]) + box(-15, 3 - 27, 12, 27, RED[0]) + dot(-6, -10, 1, LAMP) + box(4, -23, 13, 12, g) + l('M4 -17H17M10.500 -23V-11M3 -24H18V-10H3Z', ICE[0], 1.4);
  if (k > 0.25) o += box(10, -66, 7, 20, TAR[2]) + f('M8 -66H19V-70H8Z', ICE[0]) + f('M12 -72Q4 -84 14 -94Q24 -106 16 -120Q30 -108 22 -92Q12 -82 17 -72Z', '#c9d4e4', 0.55);
  if (k > 0.55) o += l('M-30 -32q3 9 0 10M-20 -24l0 5M30 -30l0 9M24 -26l0 6', '#dff1ff', 2.2);
  if (k > 0.8) o += l('M-46 4V-104', TAR[2], 2.6) + f('M-46 -104H-12V-80H-46Z', '#f4f6f8') + f('M-20 -104H-12V-80H-20Z', ICE[1]) + paw(-30, -91, 0.62) + chair27(62, 3, 0.52) + kennel(0, 8, 0, 0) + at(-60, 4, 0.36, dog(0, 0, 1, { c: 0 }));
  return at(0, 0, 0.98, o + f('M-104 8Q-70 -1 -40 4T0 6T50 4T106 9L60 13H-60Z', ICE[0]));
}

const HVITLAND = (panel) => {
  const W = 360, H = 200, h2 = 172, wide = (...p) => panel(W, ...p), half = (...p) => panel(h2, ...p);
  return [
    { id: '27-open', at: 26001, title: 'Hvitland', opening: true, page: [
      { cap: 'There was nothing on it. It was the top of the ice, and it was flat, and it was so quiet that he could hear his own hat. They walked for four days, and on the fourth there was a light.', draw: () => wide(cap(W, H, 3), at(296, 146, 0.4, thehut(1, true)), glow(297, 138, 26, LAMP, 0.24), king(74, 186, 1.7), l('M80 190Q180 168 288 150', '#fff', 1.6, 0.35)) },
      { half: 1, cap: 'He\'d brought four thousand men. He got them to stand in a line, to look their best. The door opened.', draw: () => half(cap(h2, H, 5), at(86, 158, 1.45, thehut(0.4, true)), f('M64 162V123H82V162Z', LAMP), l('M64 162L38 198M82 162L98 198', LAMP, 2, 0.5)) },
      { half: 1, say: 'Oh, thank goodness! Come in, come in. Wipe your feet. How many are you? Oh. Well, there\'s one chair.', who: 'King Orm', draw: () => half(snug(h2, H, 6), face(ORM, 8, 32, 156)) },
      { cap: 'He had one hut, and one flag, and one chair. He said that he\'d got an army as well. He whistled for it.', draw: () => wide(cap(W, H, 7), [[34, 176, 0], [62, 172, 1], [90, 178, 2], [118, 172, 3], [146, 178, 1], [174, 172, 0], [202, 178, 3], [230, 172, 2], [258, 178, 0], [286, 172, 1], [314, 178, 2], [340, 172, 3]].map(([x, y, c], i) => dog(x, y + 6, 0.62, { c, flip: i > 5 })).join('')) }] },
    { id: '27-months', at: 26200, title: 'Twelve', page: [
      { half: 1, say: 'That\'s January. That\'s February, she\'s small. That\'s March, don\'t give him your hand. I lost count of the date one winter, so I had them line up.', who: 'King Orm', draw: () => half(cap(h2, H, 11, 0), face(ORM, 8, 32, 156)) },
      { half: 1, cap: 'August was asleep. She\'d been asleep since they got there.', draw: () => half(cap(h2, H, 12), dog(82, 172, 2.1, { c: 2, pose: 'lie', shut: 1 }), serif('z', 140, 104, 18, '#dfe9f5'), serif('z', 152, 88, 13, '#dfe9f5')) },
      { cap: 'It was the shortest battle they ever lost. The four thousand of them went in at noon. At a quarter past, the dogs came back, and they sat down, and every one had somebody\'s left boot.', draw: () => wide(cap(W, H, 13, 0), [[44, 0], [98, 1], [152, 3], [206, 2], [260, 0], [314, 1]].map(([x, c], i) => dog(x, 184 + (i % 2) * 6, 1.05, { c }) + at(x + 24, 144 + (i % 2) * 6, 0.62, f('M-9 -12H3V4Q15 6 16 14H-9Z', TAR[1]) + f('M-9 14H16V17H-9Z', K))).join('')) },
      { half: 1, say: 'You did that very nicely. Did you see September go round the back? Have you eaten? Shall we do it again?', who: 'King Orm', draw: () => half(snug(h2, H, 14), face({ ...ORM, eyes: 'wide' }, 8, 32, 156, 1)) },
      { half: 1, say: 'Who else have you beaten?', who: 'Bram, in one boot', draw: () => half(snug(h2, H, 15), bust(11, 'think', 8, 30, 156)) }] },
    { id: '27-winter', at: 26400, title: 'Nothing on', page: [
      { half: 1, say: 'Nobody. I\'ve never lost, though. You could put that down. Nobody\'s come.', who: 'King Orm', draw: () => half(snug(h2, H, 21), face({ ...ORM, eyes: 'tired' }, 8, 32, 156)) },
      { half: 1, cap: 'There was a visitors\' book, by the door. It was a good one, with a ribbon. He\'d ruled all the lines himself.', draw: () => half(snug(h2, H, 22), at(86, 118, 1, f('M-68 -42Q-34 -52 0 -42Q34 -52 68 -42V42Q34 32 0 42Q-34 32 -68 42Z', '#f3ecd8') + f('M0 -42Q34 -52 68 -42V42Q34 32 0 42Z', '#ddd2b4') + l([-26, -12, 2, 16].map((y) => `M-58 ${y}Q-32 ${y - 6} -8 ${y}M8 ${y}Q34 ${y - 6} 58 ${y}`).join(''), '#9aa5b5', 1.2) + l('M0 -42V42', '#a99c7c', 2) + f('M30 -46H38V-6L34 -12L30 -6Z', RED[0])), serif('Visitors', 52, 88, 10, INK)) },
      { cap: 'It\'s dark there for half of the year, so he plays himself. He keeps the board on a barrel. He plays white, and then he gets up and goes round and sits on the floor and plays black. He\'s done it every night for thirty-one years. He\'s got rather good.', draw: () => wide(snug(W, H, 23), at(180, 188, 1, f('M-34 0Q-42 -26 -34 -52H34Q42 -26 34 0Z', '#8a6a4c') + f('M16 0Q26 -26 18 -52H34Q42 -26 34 0Z', '#65492f') + l('M-37 -14H37M-37 -38H37', '#2f3138', 4) + box(-44, -59, 88, 7, '#cdb98c') + box(-44, -54, 88, 3, TAR[2])), [[-34, 0], [-20, 1], [-6, 0], [8, 1], [22, 0], [34, 1]].map(([x, d]) => at(180 + x, 128, 0.95, f('M-5 0H5L2 -9H-2Z', d ? INK : '#f3ecd8') + dot(0, -12, 4, d ? INK : '#f3ecd8'))).join(''), chair27(98, 190, 1.35), man(104, 192, 1.85, { sit: 1, skin: '#e6bd9c', c: ['#5b6d8c', '#3c4b66'], beard: '#dedbd2', hair: null, hat: f('M-9 -45Q-9 -60 0 -60Q9 -60 9 -45Z', RED[0]) + l('M-9 -46H9', '#fff', 4), arm: [26, -34] }), dog(276, 192, 1.25, { c: 0, flip: 1 }), at(318, 192, 1, candle(1.3))) },
      { half: 1, say: 'Who wins?', who: 'Bram', draw: () => half(snug(h2, H, 24), bust(11, 'think', 8, 30, 156)) },
      { half: 1, say: 'The one on the floor. He\'s got nothing to lose.', who: 'King Orm', draw: () => half(snug(h2, H, 25), face({ ...ORM, brow: 'sly' }, 8, 32, 156)) }] },
    { id: '27-cup', at: 26600, title: 'The second cup', page: [
      { half: 1, cap: 'He made them some tea. He had two cups. One of them was brown all the way down, and it had no handle.', draw: () => half(snug(h2, H, 31), box(-4, 150, 180, 8, TAR[1]), box(-4, 158, 180, 46, TAR[2]), at(56, 150, 2.1, f('M-9 0L-10 -17H10L9 0Q0 3 -9 0Z', '#8a6a4c') + f('M4 1L5 -17H10L9 0Q7 1 4 1Z', '#65492f') + f('M-10 -17Q0 -20 10 -17Q0 -14 -10 -17Z', '#3a2418') + l('M-4 -15l2 6l-2 4', TAR[2], 1)), cup(122, 150, 2.1), l('M56 104q-7 -9 0 -17t0 -16', '#fff', 2.4, 0.5)) },
      { half: 1, cap: 'The other one still had the price on.', draw: () => half(snug(h2, H, 32), cup(80, 170, 5.2), at(128, 146, 1.7, f('M-14 -7L-6 -12H15V10H-6L-14 5Z', '#f3ecd8') + dot(-8, -1, 1.8, TAR[1]) + serif('2p', 5, 4, 12, INK)), l('M112 118Q104 126 113 141', '#c9b88f', 1.6)) },
      { cap: 'He\'d walked to the coast for it, the year that he moved in. It\'s nine days, each way. He thought that he ought to have one ready. Bram drank out of it very carefully.', draw: () => wide(cap(W, H, 33), man(118, 186, 1.7, { skin: '#e6bd9c', c: ['#5b6d8c', '#3c4b66'], beard: '#8c6a45', hair: null, hat: f('M-9 -45Q-9 -60 0 -60Q9 -60 9 -45Z', RED[0]) + l('M-9 -46H9', '#fff', 4), arm: [18, -30], hold: at(0, 6, 0.75, cup(0, 0, 1)) }), dog(62, 190, 0.7, { c: 3, pose: 'stand' }), Array.from({ length: 11 }, (_, i) => `<ellipse cx="${150 + i * 19}" cy="${(188 - i * 4.6).toFixed(0)}" rx="${(4.4 - i * 0.28).toFixed(1)}" ry="${(1.9 - i * 0.12).toFixed(1)}" fill="${ICE[3]}"/>`).join('')) },
      { half: 1, say: 'It\'s a very good cup.', who: 'Bram', draw: () => half(snug(h2, H, 34), bust(11, 'cool', 8, 30, 156), cup(36, 190, 1.7)) },
      { half: 1, cap: 'He went outside, to look at the dogs for a bit. All twelve of them came out and looked at him.', draw: () => half(cap(h2, H, 35), man(86, 178, 1.9, { skin: '#e6bd9c', c: ['#3c4b66', '#2b374e'], hair: null, hat: f('M-9 -36Q-10 -60 0 -60Q10 -60 9 -36Z', RED[0]) + l('M-9 -46H9', '#fff', 4) }), dog(30, 184, 0.95, { c: 1 }), dog(142, 184, 0.95, { c: 2, flip: 1 })) }] },
    { id: '27-day', at: 26800, title: 'All day', page: [
      { cap: 'It took nine tries. The last one took all day. Neither of them noticed that it had stopped being day, and then that it had started again. Somebody put more wood on. Somebody else had to go and take April off the general.', draw: () => wide(cap(W, H, 41), at(176, 170, 0.72, thehut(0.6, true)), glow(182, 150, 60, LAMP, 0.18), king(70, 188, 1.5), man(292, 188, 1.5, { flip: 1, skin: '#e6bd9c', c: ['#5b6d8c', '#3c4b66'], beard: '#dedbd2', hair: null, hat: f('M-9 -45Q-9 -60 0 -60Q9 -60 9 -45Z', RED[0]) + l('M-9 -46H9', '#fff', 4) }), dog(116, 192, 0.7, { c: 0, pose: 'stand' }), dog(248, 192, 0.7, { c: 2, pose: 'stand', flip: 1 })) },
      { half: 1, cap: 'And then it was over, and the old man had lost. It went very quiet. The ice ticked. He looked at the snow where his army was sitting.', draw: () => half(cap(h2, H, 42, 0), face({ ...ORM, eyes: 'tired' }, 8, 32, 156)) },
      { half: 1, say: 'So that\'s what it feels like! Well, well. It\'s awful, isn\'t it? You\'d want to have another go straight away.', who: 'King Orm', draw: () => half(cap(h2, H, 43), face({ ...ORM, eyes: 'wide' }, 8, 32, 156)) },
      { half: 1, say: 'I\'ve got to go north. There are a lot more of them.', who: 'Bram', draw: () => half(cap(h2, H, 44), bust(11, 'idle', 8, 30, 156)) },
      { half: 1, say: 'Of course you do. No, of course. I was only thinking. I\'m generally in on Thursdays.', who: 'King Orm', draw: () => half(cap(h2, H, 45), face(ORM, 8, 32, 156, 1)) }] },
    { id: '27-thursday', at: 27000, title: 'Thursday', page: [
      { cap: 'They stopped another night. In the morning there was a noise of sawing, and it was Bram. He\'d never been a joiner. It had come out with five legs, and he couldn\'t see where.', draw: () => wide(cap(W, H, 51, 0), king(118, 186, 1.9, { arm: [22, -20] }), at(196, 186, 1.5, l('M-13 0L-11 -46M13 0V-22M-11 -22H13M-4 0V-20M6 2V-20M18 -1L12 -20M-11 -44H0', '#a07a50', 4) + box(-14, -26, 30, 5, '#c39a68') + l('M-10 -37H-2M-10 -31H1', '#c39a68', 3)), scatter(140, 180, 120, 14, 18, 5, () => l('M-3 0q3 -4 6 0', '#d9b98a', 1.6)), dog(286, 190, 1.1, { c: 3, flip: 1 }), dog(328, 188, 0.9, { c: 0, flip: 1 })) },
      { half: 1, cap: 'So now there are two chairs. He sat in it. It held. He got up and sat in the other one, and he looked across.', draw: () => half(snug(h2, H, 52), chair27(44, 184, 1.5), at(128, 184, 1.5, ' ' + l('M13 0L11 -46M-13 0V-22M11 -22H-13M4 0V-20M-6 2V-20M-18 -1L-12 -20M11 -44H0', '#a07a50', 4) + box(-16, -26, 30, 5, '#c39a68')), at(86, 184, 1, f('M-16 0Q-20 -20 -16 -40H16Q20 -20 16 0Z', '#8a6a4c') + box(-22, -46, 44, 6, '#cdb98c')), cup(78, 138, 0.62), cup(96, 138, 0.62, ['#8a6a4c', '#65492f'])) },
      { half: 1, cap: 'And he\'s got somebody in the book.', draw: () => half(snug(h2, H, 53), at(86, 112, 1, f('M-74 -52H74V52H-74Z', '#f3ecd8') + l('M-62 -22H62M-62 4H62M-62 30H62', '#9aa5b5', 1.2) + serif('Bram, Ashlar.', 0, -27, 17, INK, ' font-style="italic"') + serif('Very good cup.', 0, -1, 17, INK, ' font-style="italic"') + serif('Thursday.', 0, 25, 17, INK, ' font-style="italic"') + paw(52, 42, 0.62, ICE[3]))) },
      { half: 1, say: 'You will win one of these days, you know. He gets careless, the one in the chair.', who: 'King Orm', draw: () => half(snug(h2, H, 54), face({ ...ORM, brow: 'sly' }, 8, 32, 156)) },
      { half: 1, cap: 'It\'s forty-one days there and back, and he has an empire to see to. He\'s only missed two.', draw: () => half(cap(h2, H, 55), king(56, 184, 1.5, { arm: [-10, -36] }), at(128, 158, 0.52, thehut(1, true)), glow(128, 148, 34, LAMP, 0.24), dog(92, 184, 0.62, { c: 1, pose: 'stand', flip: 1 })) },
      { move: 1, say: 'It\'s been under the pot. It\'s got a ring on it, I\'m afraid. Black\'s pawn takes the white one in the middle. It\'s the first time that they\'ve really touched each other in a good while. It must\'ve been nice, to have the company.', who: 'King Orm', draw: () => wide(snug(W, H, 57), face(ORM, 6, 26, 142), sheet(262, 104, 170, 112, [], { r: 4 }), `<circle cx="224" cy="86" r="26" fill="none" stroke="#a47a4c" stroke-width="4" opacity=".5"/><circle cx="224" cy="86" r="21" fill="none" stroke="#a47a4c" stroke-width="1.5" opacity=".4"/>`, at(262, 104, 1, serif('13... dxe5', 2, 16, 32, INK, ' font-weight="700"') + paw(60, -30, 0.7, ICE[2]), ' rotate(4)')) }] },
  ];
};

const WORLDS = lights('thursday', [['#aebfd6', '#6d83a4'], ['#3d5170', '#202c44']], [
  ['fourdays', true, [80, 52, 12, '#f4f8ff'], ['#0f1830', '#1d2d4d', '#3c5277'], ['#2f4263', '#22314d'], ['#8fa8c4', '#6681a3', '#43597c', '#2a3a57']],
  ['noon', false, [180, 118, 16, '#ffdcc0'], ['#6b80a8', '#b7a9b8', '#efcdb4'], ['#8b93b1', '#6d7899'], ['#d6dfea', '#aebdd2', '#8297b5', '#5f7596']],
  ['greenlit', true, [270, 44, 9, '#dff5ea'], ['#0c1c2c', '#17393f', '#2b6259'], ['#24504e', '#1a3a3d'], ['#86b5b0', '#5a8b8c', '#396367', '#234045']],
  ['violet', true, [120, 60, 11, '#f7ecff'], ['#1a1636', '#352c5c', '#685488'], ['#42396a', '#2f294e'], ['#a29cc6', '#7871a3', '#51507e', '#353557']],
  ['bluehour', false, [300, 104, 13, '#fff3dc'], ['#46689c', '#7d9fc4', '#cfdbe0'], ['#7f9bbc', '#64809f'], ['#e4edf4', '#bccfe0', '#8eaac6', '#6585a8']],
]);
const sastrugi = `<path d="M-20 0Q-14 -10 2 -9Q14 -9 21 -14Q18 -4 22 0Z" fill="#e3ebf2"/><path d="M2 -9Q14 -9 21 -14Q18 -4 22 0H8Q12 -6 2 -9Z" fill="#9db1cb"/><path d="M-14 -4q8 -3 16 -2" stroke="#fff" stroke-width="1.600" fill="none"/>`;
const cairn27 = `<path d="M-11 0Q-13 -8 0 -9Q12 -8 11 0Z" fill="#6a7690"/><path d="M-8 -8Q-9 -16 1 -16Q9 -15 8 -8Z" fill="#7f8ba5"/><path d="M-6 -15Q-6 -22 1 -22Q6 -21 6 -15Z" fill="#6a7690"/><path d="M-6 -20Q0 -26 6 -20Q0 -22 -6 -20ZM-8 -13Q-4 -17 2 -16Q-4 -15 -8 -13Z" fill="#fff"/>`;
const bootlone = `<path d="M-9 -25H4V-9Q17 -7 18 0H-9Z" fill="#3c302d"/><path d="M-9 -2H18V1H-9Z" fill="#12141a"/><path d="M-9 -22H4" stroke="#b0483c" stroke-width="2"/><path d="M-9 -26Q-3 -30 4 -26V-24H-9Z" fill="#fff"/>`;
const kennelp = `<path d="M-14 0V-15L0 -26L14 -15V0Z" fill="#5a4a44"/><path d="M5 -22L14 -15V0H7Z" fill="#3c302d"/><path d="M-18 -13L0 -29L18 -13L16 -18L0 -33L-16 -18Z" fill="#e3ebf2"/><path d="M-6 0V-9Q0 -15 6 -9V0Z" fill="#12141a"/><path d="M-4 0Q-5 -6 0 -7Q5 -6 4 0Z" fill="#8d8f96"/><circle cx="1.500" cy="-3.500" r=".9" fill="#12141a"/>`;
const flagp = `<path d="M-1 0V-38H1V0Z" fill="#241d1c"/><path d="M1 -38L17 -33L1 -27Z" fill="#b0483c"/>`;
const sled = `<path d="M-20 -3Q-25 -3 -24 -9M-20 -3H18Q24 -4 23 -9M-14 -3V-10M12 -3V-10" stroke="#3c302d" stroke-width="2.600" fill="none"/><path d="M-18 -13H17V-9H-18Z" fill="#8a6a4c"/><path d="M-12 -13Q-13 -25 0 -25Q12 -24 11 -13Z" fill="#5b6d8c"/><path d="M-12 -18H11M-2 -25V-13" stroke="#e3ebf2" stroke-width="1.300"/>`;
const PROPS = [[prop(20, sastrugi), 23, 15, 12], [prop(11, cairn27), 13, 27, 5], [prop(3, flagp), 10, 40, 4], [prop(14, bootlone), 16, 30, 3], [prop(16, kennelp), 19, 34, 3], [prop(21, sled), 25, 27, 2]];
const HORIZON = 'M-10 230V152Q200 137 410 152V240H-10Z';
const beyond = (a, b) => `<path d="M-10 158Q200 146 410 160V204H-10Z" fill="${b}" opacity=".45"/>${[...Array(26)].map((_, i) => `<path d="M${i * 16} ${(120 + 10 * Math.sin(i * 0.5)).toFixed(0)}l2 ${(-34 - 16 * Math.sin(i * 1.7)).toFixed(0)}h9l3 ${(34 + 16 * Math.sin(i * 1.7)).toFixed(0)}Z" fill="#8fe0b4" opacity=".${10 + (i * 7) % 12}"/>`).join('')}<path d="M306 150v-5l4 -4l4 4v5Z" fill="${a}"/><circle cx="310" cy="147" r="1.300" fill="#ffcf87"/>`;
const PLACES = places(`
Flat | It carries on.
Still Flat | You didn't miss anything.
Your Own Hat | That's what that was.
Day Two | It's the same as day one, but you've got less cheese.
A Light | It isn't a star. Stars don't have curtains.
One Hut | You've found it. Well done.
One Flag | He puts it up in the morning in case somebody's looking.
One Chair | After you.
January, in Charge | Shake hands. He goes first.
February | She's small, but she's quick.
March, Don't Touch | He did say.
April | He'll be all right once he's had his run.
May | She'd like you to throw it.
June | He won't give it back.
July | He's under the sled.
August, Asleep | Mind your feet.
September | He's gone round the back. He's behind you now.
October | She's got her nose in your bag.
November | He likes to be left alone, by the stove.
December | He's the last, always. He's worth waiting for.
Somebody's Left Boot | It's the four thousandth. It's yours.
A Quarter Past | It wasn't even lunchtime.
Did Very Nicely | He meant it. He watched the whole thing.
Woodpile | It came from the coast, a bit at a time.
Ruled Lines | He used a plank.
Nobody's Page | It has got a nice ribbon.
The Barrel | It was herring. It's still a bit herring.
White to Play | He's gone round to the other side to have a think.
From the Floor | You can see things from down there.
Thirty-One Winters | He's kept the score. It's close.
The Brown Cup | He says that it's the flavour.
Tuppence | He left it on, so you'd know that it was new.
Nine Days Out | It's downhill. You'd never know.
Nine Days Back | He carried it in his hat.
Tick | It's only the ice.
Breath | It just hangs there. You can walk round it.
The Pole | It isn't really. He just likes the sound of it.
Pleats | They go all the way up. Nobody knows who irons them.
A Practice Hello | He's been saying it to a post.
Kettle's On | You can have another go after.
The Ninth Go | They'd both forgotten to have supper.
Is It Tomorrow? | It has been for some time.
What It Feels Like | He'd always wondered.
Sawdust | There's a bit of royal thumb in it as well.
Five Legs | One's a spare.
The Other Chair | It leans a bit. So does he.
Generally In | It's any time after breakfast.
Thursday | It's a long way to come for a cup of tea.
Missed Two | He sent a note. He sent a biscuit for each of the months.
The Hut | The door opens before you've knocked.`);

const hound = f('M-30 -44Q0 -54 24 -48Q32 -38 28 -26Q0 -18 -28 -24Q-38 -34 -30 -44Z', '#8d8f96') + f('M-28 -28Q0 -20 28 -30Q30 -26 28 -24Q0 -14 -28 -21Z', '#e8eaec') + f('M-29 -42Q-50 -44 -48 -62Q-38 -76 -25 -66Q-38 -58 -26 -46Z', '#e8eaec') + f('M16 -52Q14 -70 22 -84L25 -74L33 -75L38 -85L40 -68Q43 -62 53 -59Q55 -52 48 -50L36 -46Q24 -42 16 -52Z', '#8d8f96') + f('M28 -60Q36 -66 40 -62Q46 -60 53 -59Q55 -52 48 -50L36 -46Q28 -50 28 -60Z', '#e8eaec') + dot(52, -58, 2.4, K) + dot(35, -65, 1.8, K) + f('M12 -52Q22 -42 32 -44L30 -38Q18 -36 9 -48Z', '#b0483c');
const WAR = {
  army: {
    foot: { gait: 'run', body: hound, legs: [[-24, -28, 28, 7, '#5d6069'], [-15, -28, 28, 7, '#8d8f96'], [16, -28, 28, 7, '#5d6069'], [24, -28, 28, 7, '#8d8f96']] },
    flag: (s) => l('M0 0V-150', TAR[2], 3.4) + f(`M0 -150Q24 ${-152 - s} 52 ${-150 + s}V${-104 + s}Q24 ${-106 - s} 0 -104Z`, '#f4f6f8') + paw(26, -125 - s * 0.6, 1.15), dust: '#ffffff' },
  stone: ({ part, drum, ring, ball, box, cut, M, V, pole }) => { const leg = (x, z) => [drum(0.05, 0.042, 0.4, M(x, 0.22, z), 0), ball(0.06, x + 0.03, 0.05, z)]; return [drum(0.36, 0.4, 0.05, M(0, 0.02, 0), 1), part(0.21, M(0.16, 0.56, 0, 0, 0, 0, 1.05, 1.05, 0.88), 0), part(0.17, M(-0.2, 0.53, 0, 0, 0, 0, 1.15, 0.95, 0.85), 0), ...leg(0.25, 0.11), ...leg(0.23, -0.11), ...leg(-0.27, 0.1), ...leg(-0.25, -0.1), drum(0.1, 0.14, 0.28, M(0.31, 0.74, 0, 0, 0, -0.6), 0), part(0.13, M(0.42, 0.9, 0), 0), drum(0.05, 0.085, 0.2, M(0.56, 0.86, 0, 0, 0, -1.75), 1), ball(0.032, 0.66, 0.87, 0, 2), drum(0.004, 0.05, 0.16, M(0.37, 1.06, 0.075, 0.1, 0, 0.1), 0), drum(0.004, 0.05, 0.16, M(0.37, 1.06, -0.075, -0.1, 0, 0.1), 0), ball(0.018, 0.53, 0.94, 0.065, 3), ball(0.018, 0.53, 0.94, -0.065, 3), ring(0.135, 0.03, M(0.33, 0.77, 0, Math.PI / 2, 0.5, 0), 1), ring(0.13, 0.055, M(-0.4, 0.74, 0, 0, 0, 0.9), 0, Math.PI * 1.35)]; },
  mat: [[0.045, 0.056, 0.082], [0.19, 0.23, 0.31], [0.5, 1, 0.74], [0.04, 0.052, 0.082], 0.7], best: 'nkn',
  lines: ['There\'s twelve of them. It doesn\'t sound a lot, does it?', 'They all sat down when he told them to. Ours never have.', 'We\'ve lost sight of September. Oh no.', 'He\'s come out to ask if we\'re warm enough.', 'I put my hand out. It was March.', 'They\'ve got our boots. They\'ve put them in a row. They\'re all left ones.', 'It\'s so quiet that you can hear them being pleased.', 'He\'s waving from the door. He\'s been waving for an hour.', 'We went in with four thousand. I wouldn\'t like to say.', 'Harris threw a stick. We\'ve got ten seconds, sir. Go, go, go!', 'One of them has shaken hands with the colonel. The colonel\'s given up.', 'August still hasn\'t woken up. That\'s the only thing going our way.', 'He says it\'s two hundred and six games to none, but not to be put off.', 'They came out of the green light with all of their eyes shining. Then they wagged.', 'He\'s brought out soup, for both sides.', 'We had one surrounded. It rolled over. We\'ve lost another six men, tickling.', 'I looked round and there were only eleven. I didn\'t look round again.', 'We\'re at the hut. It\'s a very small castle. It\'s the best defended one yet.', 'He\'s just got the one piece left out there, and it\'s him. He\'s rolling his sleeves up.', 'December\'s got here. Better late than never, he says.'],
};
const AIR = { n: 40, tones: ['#ffffff', '#cfe6ff', '#c9ffe4'], born(p, w, h, first, rnd) { p.ray = Math.random() < 0.34; p.w = w; p.h = h; if (p.ray) { p.x = rnd(0, 1) * w; p.len = rnd(0.1, 0.2) * h; p.life = rnd(5, 9); p.wd = rnd(7, 18); } else { p.x = rnd(0, 1) * w; p.y = rnd(0.1, 1) * h; p.life = rnd(4, 8); p.a = rnd(0, 6); } if (!first) p.t = 0; }, move(p, dt, wind, u) { if (p.ray) p.x += 5 * u * dt; else p.y += 3 * u * dt; }, draw(g, p, u) { const fade = Math.min(1, p.t / 1.5, (p.life - p.t) / 1.5); if (fade <= 0) return; if (p.ray) { const y = p.h * (0.2 + 0.05 * Math.sin((p.x / p.w) * 7)); const c = g.createLinearGradient(0, y - p.len, 0, y); c.addColorStop(0, 'rgba(120,224,176,0)'); c.addColorStop(0.85, 'rgba(143,232,190,.34)'); c.addColorStop(1, 'rgba(220,255,236,.1)'); g.globalAlpha = fade * (0.7 + 0.3 * Math.sin(p.t * 2 + p.x)); g.fillStyle = c; g.fillRect(p.x, y - p.len, p.wd * u, p.len); return; } const s = Math.max(0, Math.sin(p.t * 2.2 + p.a)) ** 6; if (s < 0.03) return; g.globalAlpha = 0.9 * s * fade; g.lineWidth = 0.9 * u; const q = 3.4 * u * s * p.z; g.beginPath(); g.moveTo(p.x - q, p.y); g.lineTo(p.x + q, p.y); g.moveTo(p.x, p.y - q * 1.5); g.lineTo(p.x, p.y + q * 1.5); g.stroke(); } }; // frost hanging in the air, catching the light; tall pleats of green, and no wind at all
const call = (tone, k) => { const pant = (d) => { tone({ freq: 900, dur: 0.16, noise: true, gain: 0.011, delay: d, slide: 1.5 }); tone({ freq: 640, dur: 0.18, noise: true, gain: 0.008, delay: d + 0.2, slide: 0.7 }); }; for (let i = 0; i < 5; i++) pant(i * 0.42); tone({ freq: 2900, dur: 0.02, type: 'triangle', gain: 0.012, delay: 2.6 }); tone({ freq: 2350, dur: 0.025, type: 'triangle', gain: 0.009, delay: 3.15 }); if (k > 0.5) { tone({ freq: 210, dur: 0.11, type: 'sawtooth', gain: 0.012, delay: 3.6, slide: 0.7 }); tone({ freq: 500, dur: 0.08, noise: true, gain: 0.012, delay: 3.6 }); } }; // a dog, breathing; the ice, ticking; and one small wuff, because someone's coming
const LAND = { name: 'Hvitland', queen: 'King Orm Isbrand, the Last Man', worlds: WORLDS, places: PLACES, seat: thehut, seatW: 108, home: 'The Hut', kind: 'thursday', props: PROPS, horizon: HORIZON, beyond, war: WAR, air: AIR, call };

return { LAND, STORY: HVITLAND };
})();

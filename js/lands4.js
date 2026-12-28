// Made by tools/lands.py from the lands folder: change the files there, not this one.
import { K, at, bands, box, bust, dot, envelope, f, face, glow, hill, home, king, l, lights, man, places, prop, rng, scatter, serif, sheet, stonePawn } from './ink.js';

export const LAND41 = (() => {
// The forty-first land: Zerai, where everybody gets up at night and nobody can fight till it's dark. King Idris, a very big lens, and a star that went out.

const NIGHT = ['#0f1738', '#1e2c5c', '#3c3f7c'], DUSK = ['#2b2b62', '#6b4a86', '#c97f86'], NOON = ['#8fb6c4', '#c7d6c4', '#f1e6bf'], ROCK = ['#a98a86', '#7d6472', '#544659', '#332c42'], COPPER = ['#d98a5a', '#a65f3c', '#6e3d2e'], VERD = ['#7cc0a8', '#4a8f82', '#2c5f60'], STAR = '#ffeeb8', VIOLET = ['#5b4a9a', '#3d3170', '#272049'], CREAM = '#f2ead6', INK = '#12132a', BRASS = ['#e3b95f', '#a57d33'];
const IDRIS = { skin: 5, hair: 'none', tint: 'grey', old: 1, beard: 'full', eyes: 'tired', head: ['cap', VIOLET, BRASS], chest: ['robe', VIOLET, BRASS] };
const ALMA = { skin: 4, hair: 'afro', tint: 'black', specs: 1, round: 1, soft: 1, chest: ['jerkin', COPPER, VIOLET] };

const NINE = [[-46, 10], [-30, -14], [-10, -28], [10, -12], [32, -24], [50, -4], [34, 18], [8, 24], [-22, 30]];
/** The Nine. on: which of them is out. */
const nine = (x, y, s, o = 0) => at(x, y, s, l(NINE.map(([a, b], i) => `${i ? 'L' : 'M'}${a} ${b}`).join('') + 'Z', STAR, 0.9, 0.4) + NINE.map(([a, b], i) => i === 4 && o < 1 ? `<circle cx="${a}" cy="${b}" r="4" fill="none" stroke="${STAR}" stroke-width="1" stroke-dasharray="2 2"/>` : f(`M${a} ${b - 5.5}L${a + 1.4} ${b - 1.4}L${a + 5.5} ${b}L${a + 1.4} ${b + 1.4}L${a} ${b + 5.5}L${a - 1.4} ${b + 1.4}L${a - 5.5} ${b}L${a - 1.4} ${b - 1.4}Z`, STAR)).join(''));
const heaven = (w, h, seed = 3, sky = NIGHT) => bands(w, h, sky, seed) + scatter(0, 0, w, h * 0.75, Math.round(w / 3.4), seed, () => dot(0, 0, 0.8, STAR, 0.8)) + scatter(0, 0, w, h * 0.6, Math.round(w / 26), seed + 1, () => dot(0, 0, 1.6, '#fff'));
const mesa = (w, h, night = 1) => { const c = night ? [ROCK[2], ROCK[3], '#221f35'] : [ROCK[0], ROCK[1], ROCK[2]]; return f(`M-4 ${h * 0.66}H${w * 0.12}L${w * 0.17} ${h * 0.5}H${w * 0.34}L${w * 0.4} ${h * 0.68}H${w * 0.72}L${w * 0.77} ${h * 0.56}H${w * 0.94}L${w + 4} ${h * 0.66}V${h + 4}H-4Z`, c[0]) + f(`M-4 ${h * 0.78}Q${w * 0.3} ${h * 0.7} ${w * 0.6} ${h * 0.79}T${w + 4} ${h * 0.75}V${h + 4}H-4Z`, c[1]) + f(`M-4 ${h * 0.92}Q${w * 0.5} ${h * 0.85} ${w + 4} ${h * 0.92}V${h + 4}H-4Z`, c[2]); };
/** Under the Dome: ribs, a slot of sky, and the works. */
const dome = (w, seed = 4, sky = 1) => { let o = box(0, 0, w, 204, VIOLET[2]); const c = w / 2; o += f(`M${c - 30} -4Q${c - 40} 90 ${c - 42} 150H${c + 42}Q${c + 40} 90 ${c + 30} -4Z`, sky ? NIGHT[1] : NOON[1]); if (sky) o += scatter(c - 34, 4, 68, 130, 34, seed, () => dot(0, 0, 0.9, STAR, 0.9)); const n = w > 200 ? [40, 84, 130, 178] : [40, 66, 92]; o += n.flatMap((d) => [-1, 1].map((q) => l(`M${c + q * d * 0.55} -4Q${c + q * d} 60 ${c + q * d * 1.06} 152`, VIOLET[0], 3))).join('') + [30, 74, 116].map((y) => [-1, 1].map((q) => l(`M${c + q * 42} ${y}Q${c + q * w * 0.4} ${y - 8} ${c + q * w} ${y + 8}`, VIOLET[1], 2.4)).join('')).join(''); return o + box(0, 148, w, 8, BRASS[1]) + Array.from({ length: Math.ceil(w / 15) }, (_, i) => box(i * 15 + 3, 144, 7, 6, BRASS[0])).join('') + box(0, 156, w, 48, ROCK[3]) + box(0, 156, w, 3, VIOLET[0]); };
const scope = (x, y, s, r = -38) => at(x, y, s, f('M-16 0L-5 -30H5L16 0Z', BRASS[1]) + `<g transform="translate(0 -32) rotate(${r})">${box(-26, -9, 66, 18, COPPER[0])}${box(-26, 2, 66, 7, COPPER[1])}${box(36, -13, 16, 26, BRASS[0])}${box(36, 4, 16, 9, BRASS[1])}${box(-40, -5, 15, 10, COPPER[2])}${box(-4, -11, 6, 22, BRASS[1])}<ellipse cx="52" cy="0" rx="4" ry="13" fill="#bfe6ea"/></g>` + dot(0, -32, 6, COPPER[2]));
const scout = (x, y, s, o = {}) => man(x, y, s, { skin: '#66412e', c: VIOLET, legs: INK, hair: null, hat: f('M-13 -28Q-16 -60 0 -63Q16 -60 13 -28Q8 -24 0 -25Q-9 -24 -13 -28Z', VIOLET[1]) + f('M3 -63Q16 -60 13 -28Q9 -25 6 -25Z', VIOLET[2]) + f('M-8 -48Q0 -53 8 -48V-36Q0 -31 -8 -36Z', '#66412e') + dot(-3.6, -41, 2.1, CREAM) + dot(3.6, -41, 2.1, CREAM) + dot(-3.6, -41, 1.1, INK) + dot(3.6, -41, 1.1, INK) + dot(0, -57, 1.8, STAR), ...o });

/** The Dome. It goes round. k = 0 … 1. */
function thedome(k = 1, lit = false) {
  const g = lit ? STAR : '#2b2748', R = 15 + k * 31, Y = -12 - k * 13; let o = f(`M${-R - 24 - k * 24} 3L${-R - 10 - k * 16} ${Y * 0.42}H${R + 10 + k * 16}L${R + 24 + k * 24} 3Z`, ROCK[2]) + f(`M${R * 0.2} ${Y * 0.42}H${R + 10 + k * 16}L${R + 24 + k * 24} 3H${R * 0.4}Z`, ROCK[3]);
  const small = (x, y, r, t) => box(x - r, y - r * 0.9, r * 2, r * 0.9, ROCK[0]) + box(x + r * 0.3, y - r * 0.9, r * 0.7, r * 0.9, ROCK[1]) + f(`M${x - r - 1} ${y - r * 0.9}A${r + 1} ${r + 1} 0 0 1 ${x + r + 1} ${y - r * 0.9}Z`, VERD[0]) + f(`M${x + r * 0.3} ${y - r * 1.85}A${r + 1} ${r + 1} 0 0 1 ${x + r + 1} ${y - r * 0.9}H${x + r * 0.4}Z`, VERD[1]) + f(`M${x - 2} ${y - r * 0.9}L${x - 1.5} ${y - r * 1.9}h4l-.5 ${r}Z`, INK) + (t ? dot(x, y - r * 1.3, 1.3, STAR) : '') + f(`M${x - r * 0.6} ${y}v-5q2 -3 4 0v5Z`, g);
  if (k > 0.55) o += small(-R - 15 - k * 4, Y * 0.42, 11, 1) + small(R + 15 + k * 4, Y * 0.42, 11, 1);
  if (k > 0.8) o += small(-R - 31, 1, 9, 0) + small(R + 31, 1, 9, 0);
  o += box(-R, Y * 0.42 - 14 - k * 9, R * 2, 14 + k * 9, ROCK[0]) + box(R * 0.36, Y * 0.42 - 14 - k * 9, R * 0.64, 14 + k * 9, ROCK[1]);
  const b = Y * 0.42 - 14 - k * 9, n = 2 + Math.round(k * 5);
  for (let i = 0; i < n; i++) { const x = -R + (i + 0.5) * ((R * 2) / n); if (Math.abs(x) > 5) o += f(`M${x - 2.6} ${b + 13 + k * 4}v-7q2.600 -4 5.200 0v7Z`, g); }
  o += f(`M-6 ${Y * 0.42}v-11q6 -7 12 0v11Z`, COPPER[2]) + f(`M-3.500 ${Y * 0.42}v-9q3.500 -4 7 0v9Z`, g) + box(-R - 4, b - 4, R * 2 + 8, 5, BRASS[1]) + Array.from({ length: Math.round(R / 3.4) }, (_, i) => box(-R - 2 + i * 6.8, b - 6.500, 3.4, 3, BRASS[0])).join('');
  o += f(`M${-R - 1} ${b - 4}A${R + 1} ${R + 1} 0 0 1 ${R + 1} ${b - 4}Z`, VERD[0]) + f(`M${R * 0.26} ${b - 4 - R * 0.97}A${R + 1} ${R + 1} 0 0 1 ${R + 1} ${b - 4}H${R * 0.46}Q${R * 0.44} ${b - R * 0.6} ${R * 0.26} ${b - 4 - R * 0.97}Z`, VERD[1]) + l([-0.72, -0.42].map((q) => `M${q * R} ${b - 4}Q${q * R * 0.92} ${b - 4 - R * 0.66} ${q * R * 0.3} ${b - 4 - R * 0.95}`).join('') + `M${-R * 0.86} ${b - 4 - R * 0.46}Q0 ${b - 4 - R * 0.36} ${R * 0.86} ${b - 4 - R * 0.46}`, VERD[2], 1.4, 0.8);
  o += f(`M${-R * 0.1} ${b - 4}L${-R * 0.06} ${b - 3 - R}Q${R * 0.12} ${b - 8 - R} ${R * 0.3} ${b - R * 0.98}L${R * 0.36} ${b - 4}Z`, INK) + dot(R * 0.06, b - R * 0.75, 0.9, STAR) + dot(R * 0.2, b - R * 0.52, 0.8, STAR);
  o += `<g transform="translate(${R * 0.13} ${b - 4 - R * 0.28}) rotate(${-52}) scale(${0.32 + k * 0.42})">${box(-12, -8, 66, 16, COPPER[0])}${box(-12, 2, 66, 6, COPPER[1])}${box(48, -12, 14, 24, BRASS[0])}${box(48, 4, 14, 8, BRASS[1])}${box(16, -10, 5, 20, BRASS[1])}<ellipse cx="62" cy="0" rx="3.600" ry="12" fill="#c9f0f2"/></g>`;
  if (lit) o += `<path d="M${R * 0.13 + (0.32 + k * 0.42) * 40} ${b - 4 - R * 0.28 - (0.32 + k * 0.42) * 48}l${34 + k * 26} ${-54 - k * 12}l${-20 - k * 10} ${-6}Z" fill="${STAR}" opacity=".13"/>`;
  if (k > 0.8) o += l(`M${-R + 3} ${b - 5}V${b - R - 34}`, COPPER[2], 1.8) + f(`M${-R + 3} ${b - R - 34}q-15 -5 -30 1v21q15 -6 30 0Z`, VIOLET[0]) + at(-R - 12, b - R - 23, 0.23, nine(0, 0, 1, 0));
  return at(0, 0, 0.98, o);
}

const ZERAI = (panel) => {
  const W = 360, H = 200, h2 = 172, wide = (...p) => panel(W, ...p), half = (...p) => panel(h2, ...p);
  const idris = (x, y, s, o = {}) => man(x, y, s, { skin: '#4d3022', c: VIOLET, dress: 1, hair: null, beard: '#a8a7a2', hat: f('M-11 -44Q-12 -60 0 -60Q12 -60 11 -44Q0 -48 -11 -44Z', VIOLET[0]) + l('M-10 -46Q0 -50 10 -46', BRASS[0], 2.4), ...o });
  const chart = (x, y, s, r = 0, on = 0) => at(x, y, s, box(-70, -48, 140, 96, NIGHT[1]) + box(-66, -44, 132, 88, NIGHT[0]) + nine(0, 0, 1, on) + l('M-60 38h30', STAR, 1, 0.6), r ? ` rotate(${r})` : '');
  return [
    { id: '41-open', at: 40001, title: 'Zerai', opening: true, page: [
      { cap: 'They got there at noon, and it was a massacre. There were nine thousand of the night scouts of Zerai, all in black, all over a very white hill. They\'d got their hands over their eyes. One of them fell in a bucket.', draw: () => wide(bands(W, H, NOON, 3), dot(290, 34, 20, '#fffbe6'), mesa(W, H, 0), at(230, 140, 0.8, thedome(1)), [30, 78, 128, 300, 342].map((x, i) => scout(x, 190 - (i % 2) * 6, 1.35, { flip: i % 2, arm: [6, -42], arm2: [-6, -42] })).join('')) },
      { half: 1, say: 'Would you mind awfully coming back at nine?', who: 'A night scout, to a tree', draw: () => half(bands(h2, H, NOON, 4), mesa(h2, H, 0), scout(56, 188, 2.2, { arm: [22, -30] }), at(132, 188, 1.6, l('M0 0V-40M0 -22L-16 -40M0 -30L14 -50', ROCK[3], 5))) },
      { half: 1, cap: 'So they came back at nine. It was a different thing altogether. You couldn\'t see them. You couldn\'t hear them, either. You just found that you were lying down.', draw: () => half(heaven(h2, H, 5), mesa(h2, H), [[34, 120], [70, 108], [112, 124], [146, 104], [90, 142]].map(([x, y]) => dot(x - 4, y, 2.2, CREAM) + dot(x + 4, y, 2.2, CREAM)).join(''), at(128, 184, 1.7, man(0, 0, 1, { skin: '#d9a882', c: ['#a8453a', '#7b2d2a'], shut: 1 }), ' rotate(-90)')) },
      { half: 1, say: 'He\'ll see you now. Mind the step. Well, you\'ve found the step.', who: 'Alma, who oils the Dome', draw: () => half(heaven(h2, H, 6), mesa(h2, H), face(ALMA, 8, 32, 156)) }] },
    { id: '41-missing', at: 40200, title: 'Nine', page: [
      { cap: 'It was the biggest lens in the world. The whole roof went round on a brass rail, to follow it, and it made a noise like a very old cat getting comfortable. There was a king underneath, on a ladder. He didn\'t look round.', draw: () => wide(dome(W, 11), scope(214, 164, 2.1, -58), l('M96 172L128 88M110 172L142 88M100 160h14M105 146h14M110 132h14M116 118h14M121 104h14', BRASS[1], 3), idris(136, 128, 1.25, { arm: [18, -28] })) },
      { half: 1, say: 'Count them for me. Just there, over the hill. It won\'t take you a moment.', who: 'King Idris', draw: () => half(dome(h2, 12), face(IDRIS, 8, 32, 156)) },
      { half: 1, cap: 'Bram put his eye to it. It was cold, and it was full of stars. There was a ring of them, bent, like a crown that somebody\'s sat on.', draw: () => half(box(0, 0, h2, H, INK), `<circle cx="86" cy="100" r="78" fill="${NIGHT[0]}"/>`, `<circle cx="86" cy="100" r="78" fill="none" stroke="${BRASS[1]}" stroke-width="5"/>`, nine(86, 100, 1.05, 0), [[40, 60], [120, 50], [58, 150], [130, 140], [96, 40], [30, 104], [146, 104]].map(([x, y]) => dot(x, y, 0.9, '#fff', 0.7)).join('')) },
      { half: 1, say: 'Eight.', who: 'Bram', draw: () => half(dome(h2, 14), bust(11, 'think', 8, 30, 156)) },
      { half: 1, say: 'There are nine on the old charts. There were nine for years and years, and then one night there were eight. I\'ve been at this for forty-four years. I\'ve got a bad neck.', who: 'King Idris', draw: () => half(dome(h2, 15), face(IDRIS, 8, 32, 156, 1)) }] },
    { id: '41-moves', at: 40400, title: 'It had moved', page: [
      { half: 1, say: 'They don\'t just go out, you know. It takes them millions of years, and they make a dreadful fuss. This one was there at supper.', who: 'King Idris', draw: () => half(dome(h2, 21), face(IDRIS, 8, 32, 156)) },
      { cap: 'He got out the old charts. They were three hundred years old, and somebody had put a cup on one. All the other stars went round, a little bit every night, as they\'re supposed to. The ninth one didn\'t. It just stayed where it was.', draw: () => wide(box(0, 0, W, H, COPPER[2]), l('M0 70H360M0 140H360', '#53301f', 2), chart(92, 72, 0.98, -8, 1), chart(262, 78, 0.98, 5, 1), chart(178, 142, 0.98, -2, 1), `<circle cx="300" cy="158" r="15" fill="none" stroke="#8a4f2a" stroke-width="2.600" opacity=".7"/>`) },
      { half: 1, say: 'Stars don\'t stay put.', who: 'King Idris', draw: () => half(dome(h2, 23), face({ ...IDRIS, eyes: 'wide' }, 8, 32, 156, 1)) },
      { half: 1, say: 'No. Lamps do.', who: 'Bram', draw: () => half(dome(h2, 24), bust(11, 'idle', 8, 30, 156)) }] },
    { id: '41-lamp', at: 40600, title: 'A lamp', page: [
      { cap: 'It took all of them to get the lens down. It hadn\'t been pointed at the ground in its life. There was a good deal of oil, and some language. It went past the hills, and it went past the sea. It stopped at the edge, where there was a mountain, and it was on fire.', draw: () => wide(heaven(W, H, 31, DUSK), f('M150 204L262 58L276 70L290 54L372 204Z', VIOLET[2]), f('M262 58L276 70L290 54L300 72Q286 84 280 76Q270 86 256 66Z', '#e5703a'), glow(276, 52, 50, '#ff9a4a', 0.3), [0, 1, 2].map((i) => dot(280 + i * 9, 38 - i * 13, 7 + i * 3, '#4a3c5c', 0.7)).join(''), mesa(W, H), at(74, 176, 1.5, scope(0, 0, 1, -14)), idris(30, 188, 1.4, { arm: [18, -34] }), man(124, 190, 1.3, { skin: '#7a4c34', c: COPPER, hair: '#1a1718', legs: INK, flip: 1, arm: [18, -30] })) },
      { half: 1, cap: 'There was a post at the very top. It was iron, and it leaned. There was a hook on it, and there was half of a lantern on the hook. It was swinging.', draw: () => half(box(0, 0, h2, H, INK), `<svg x="0" y="0" width="${h2}" height="${H}"><clipPath id="eye41"><circle cx="86" cy="100" r="78"/></clipPath><g clip-path="url(#eye41)">${bands(h2, H, ['#5a2f4a', '#a8503f', '#e58a4a'], 32)}${f('M-4 204L50 140L96 150L176 120V204Z', VIOLET[2])}${l('M74 150L88 58H116', INK, 6)}${l('M116 58V72', INK, 2.4)}${f('M104 76H128L124 106H108Z', INK)}${f('M109 80H117L114 96L110 102Z', '#e58a4a')}${f('M102 76L116 66L130 76Z', INK)}</g></svg>`, `<circle cx="86" cy="100" r="78" fill="none" stroke="${BRASS[1]}" stroke-width="5"/>`) },
      { half: 1, say: 'My granny used to put a lamp out, if we had company. So that nobody\'d come barging in.', who: 'Bram', draw: () => half(dome(h2, 33), bust(11, 'idle', 8, 30, 156)) },
      { half: 1, say: 'You think that somebody had company?', who: 'King Idris', draw: () => half(dome(h2, 34), face({ ...IDRIS, eyes: 'wide' }, 8, 32, 156)) },
      { half: 1, say: 'I think it said that there was a game on.', who: 'Bram', draw: () => half(dome(h2, 35), bust(11, 'think', 8, 30, 156)) }] },
    { id: '41-crown', at: 40800, title: 'Forty-four years', page: [
      { half: 1, cap: 'He sat down on the floor. He was quiet for some time. The Dome went round a bit, by itself, and it stopped.', draw: () => half(dome(h2, 41), man(86, 186, 2.3, { sit: 1, skin: '#4d3022', c: VIOLET, hair: null, beard: '#a8a7a2', legs: INK, shut: 1, hat: f('M-11 -44Q-12 -60 0 -60Q12 -60 11 -44Q0 -48 -11 -44Z', VIOLET[0]) + l('M-10 -46Q0 -50 10 -46', BRASS[0], 2.4) })) },
      { half: 1, say: 'I\'ve named it after my wife. I\'ve written to it. I told it that I\'d find it.', who: 'King Idris', draw: () => half(dome(h2, 42), face(IDRIS, 8, 32, 156, 1)) },
      { half: 1, say: 'Well. You did.', who: 'Bram', draw: () => half(dome(h2, 43), bust(11, 'idle', 8, 30, 156)) },
      { cap: 'He started to laugh. He\'d been wrong about it every single night for forty-four years, and it was the best thing that he\'d ever found. It was better than a star. Somebody had lit it. You could go there, if you\'d got the boots.', draw: () => wide(heaven(W, H, 44), mesa(W, H), at(268, 154, 0.8, thedome(1, true)), nine(96, 52, 1, 0), idris(132, 190, 1.8, { arm: [16, -48], arm2: [-16, -48] }), king(190, 190, 1.65)) }] },
    { id: '41-light', at: 41000, title: 'Nine again', page: [
      { cap: 'They fought on the Friday, from nine until about three. It was the quietest battle that there\'s ever been. It was mostly "Sorry," and "Is that you?" A lot of stars came down in the middle of it, and both sides stopped, and pointed.', draw: () => wide(heaven(W, H, 51), l('M70 30l44 26M170 16l54 32M280 40l40 24M230 78l30 18', '#fff', 2.2, 0.9), dot(114, 56, 2.6, STAR), dot(224, 48, 2.8, STAR), dot(320, 64, 2.4, STAR), dot(260, 96, 2.2, STAR), mesa(W, H), [40, 82, 124].map((x) => man(x, 190, 1.4, { skin: '#d9a882', c: ['#a8453a', '#7b2d2a'], arm: [14, -46] })).join(''), king(168, 192, 1.45), [222, 264, 306].map((x) => scout(x, 190, 1.4, { arm: [10, -48] })).join('')) },
      { half: 1, cap: 'Then he went out on the roof with a lamp. It was only an ordinary one. He went up the ladder with it, and he hung it on the end of the great lens.', draw: () => half(heaven(h2, H, 52), f('M-4 204V150Q60 96 130 128L176 152V204Z', VERD[1]), at(40, 178, 1.5, `<g transform="rotate(-42)">${box(-10, -9, 80, 18, COPPER[0])}${box(-10, 3, 80, 6, COPPER[1])}${box(66, -13, 16, 26, BRASS[0])}</g>`), at(134, 92, 1, glow(0, 10, 44, STAR, 0.4) + l('M-6 -14L0 0', INK, 2) + f('M-8 0H8L6 20H-6Z', STAR) + f('M-10 0L0 -8L10 0Z', INK) + box(-8, 20, 16, 3, INK)), idris(118, 176, 1.35, { arm: [10, -44] })) },
      { half: 1, say: 'If you stand on the hill, and shut one eye, then it\'s just about in the right place.', who: 'King Idris', draw: () => half(heaven(h2, H, 53), mesa(h2, H), face({ ...IDRIS, eyes: undefined }, 8, 32, 156)) },
      { half: 1, say: 'Nine.', who: 'Bram', draw: () => half(heaven(h2, H, 54), nine(86, 34, 0.72, 1), bust(11, 'wow', 8, 46, 142)) },
      { half: 1, say: 'And I\'d like it to be known that we\'re in. Anybody can come barging. We\'re up all night.', who: 'King Idris', draw: () => half(heaven(h2, H, 55), mesa(h2, H), face({ ...IDRIS, eyes: undefined }, 8, 32, 156, 1)) },
      { move: 1, say: 'It was on the back of a chart. The other end\'s little pawn takes a step. He\'s in no hurry. You\'ve got to watch the small ones. They look as if they\'re standing still. It takes you forty-four years, and then you notice.', who: 'King Idris', draw: () => wide(dome(W, 57), face({ ...IDRIS, eyes: undefined }, 6, 26, 142), sheet(262, 104, 170, 112, [], { r: -2, c: [CREAM, '#a9a2b8'] }), at(262, 104, 1, serif('20... a4', 0, -8, 37, INK, ' font-weight="700"') + `<g transform="translate(0 30) scale(.6)">${l(NINE.map(([a, b], i) => `${i ? 'L' : 'M'}${a} ${b * 0.8}`).join('') + 'Z', VIOLET[0], 1.4)}${NINE.map(([a, b]) => dot(a, b * 0.8, 3.6, VIOLET[0])).join('')}</g>`, ' rotate(-2)')) }] },
  ];
};

const WORLDS = lights('zerai', [['#7a6a98', '#443a66'], ['#4a4480', '#262350']], [
  ['noon', false, [200, 40, 24, '#fffdf0'], ['#7fb0c6', '#c0d6cc', '#f4eac8'], ['#b9a29a', '#9b8488'], ['#d3bda6', '#b39a94', '#8a7482', '#5f5066']],
  ['nine', true, [310, 40, 10, '#f4ecd8'], ['#0c1330', '#1b2a5a', '#434a8a'], ['#2f2f5e', '#22224a'], ['#5c4f6a', '#443b58', '#2f2a46', '#1c1a33']],
  ['charts', true, [80, 46, 14, '#fff0d0'], ['#1b1a46', '#4b3a7a', '#a0688c'], ['#3f3464', '#2d274e'], ['#6e566c', '#503f5c', '#372e4b', '#211d37']],
  ['ember', true, [330, 110, 13, '#ff9a55'], ['#161234', '#3f2752', '#a0504c'], ['#3a264a', '#291c3a'], ['#5f4456', '#45334a', '#30263d', '#1d182b']],
  ['shower', true, [150, 44, 17, '#fffbe8'], ['#081028', '#12285a', '#2f5f8e'], ['#1f3862', '#16284c'], ['#4c5670', '#38405c', '#272c47', '#171a31']],
]);
const rockq = `<path d="M-19 0L-14 -13H-2L3 -21H13L19 0Z" fill="#7d6472"/><path d="M5 -21H13L19 0H8Z" fill="#544659"/><path d="M-14 -13H-2L-5 -6H-17Z" fill="#a98a86"/>`;
const scopp = `<path d="M-9 0L0 -17L9 0M0 -17V0" stroke="#a57d33" stroke-width="2.200" fill="none"/><g transform="translate(0 -18) rotate(-40)"><path d="M-14 -4H14V4H-14Z" fill="#d98a5a"/><path d="M-14 1H14V4H-14Z" fill="#a65f3c"/><path d="M13 -6H20V6H13Z" fill="#e3b95f"/><path d="M-20 -2.500H-14V2.500H-20Z" fill="#6e3d2e"/></g>`;
const domep = `<path d="M-13 0V-10H13V0Z" fill="#a98a86"/><path d="M5 0V-10H13V0Z" fill="#7d6472"/><path d="M-15 -10A15 15 0 0 1 15 -10Z" fill="#7cc0a8"/><path d="M5 -24A15 15 0 0 1 15 -10H7Z" fill="#4a8f82"/><path d="M-3 -10L-2 -25H3L4 -10Z" fill="#12132a"/><path d="M-9 -2V-7H-5V-2Z" fill="#ffeeb8"/>`;
const agav = `<path d="M0 0Q-14 -8 -19 -20Q-6 -14 0 0ZM0 0Q14 -8 19 -20Q6 -14 0 0ZM0 0Q-9 -16 -8 -28Q0 -16 0 0ZM0 0Q9 -16 8 -28Q0 -16 0 0Z" fill="#4a8f82"/><path d="M0 0Q-4 -20 0 -34Q4 -20 0 0ZM0 0Q-14 -2 -21 -7Q-10 -8 0 0ZM0 0Q14 -2 21 -7Q10 -8 0 0Z" fill="#7cc0a8"/>`;
const lampq = `<path d="M-1.300 0V-30Q-1.300 -34 4 -34H8V-31" stroke="#6e3d2e" stroke-width="2.600" fill="none"/><path d="M4 -29H12L11 -20H5Z" fill="#ffeeb8"/><path d="M3 -29L8 -33L13 -29ZM4 -20H12V-18H4Z" fill="#6e3d2e"/>`;
const orrp = `<path d="M-8 0H8L4 -5H-4ZM-1.500 -5V-22H1.500V-5Z" fill="#a57d33"/><ellipse cx="0" cy="-22" rx="18" ry="5" fill="none" stroke="#e3b95f" stroke-width="1.700"/><circle cx="0" cy="-24" r="5" fill="#ffeeb8"/><circle cx="-17" cy="-21" r="3.200" fill="#d98a5a"/><circle cx="13" cy="-26" r="2.400" fill="#7cc0a8"/><circle cx="9" cy="-18" r="1.700" fill="#f2ead6"/>`;
const PROPS = [[prop(18, rockq), 22, 22, 9], [prop(19, agav, 1), 23, 36, 8], [prop(11, scopp), 21, 36, 5], [prop(9, lampq), 14, 36, 5], [prop(15, domep), 18, 28, 3], [prop(14, orrp), 20, 32, 2]];
const HORIZON = 'M-10 230V140H30L42 118H92L106 146H160L170 134H212L224 148H270L284 112H340L352 138H410V240H-10Z';
const beyond = (a, b) => `<path d="M340 150L374 92L379 97L384 90L410 134V150Z" fill="${b}"/><path d="M374 92L379 97L384 90L388 98Q382 104 379 100Q375 105 370 99Z" fill="#ff8a4a"/><circle cx="381" cy="82" r="4" fill="${b}" opacity=".8"/><circle cx="386" cy="73" r="6" fill="${b}" opacity=".55"/><path d="M58 118V110H76V118ZM56 110A11 11 0 0 1 78 110Z" fill="${b}"/><path d="M66 110L67 98.500H70L71 110Z" fill="${a}"/><path d="M302 112V106H314V112ZM300 106A8 8 0 0 1 316 106Z" fill="${b}"/><path d="M184 134v-10M181 124h6l-1 6h-4Z" stroke="${b}" stroke-width="1.500" fill="#ffeeb8"/><path d="M-10 160Q100 150 210 158T410 154V204H-10Z" fill="${b}" opacity=".35"/>`;
const PLACES = places(`
Noon | Shh! They're asleep.
In a Bucket | He's in it. It's all right. He can't see it either.
Come Back at Nine | They'd like it a good deal better.
A Shady Tree | There are forty of them behind it.
Nine O'Clock | Good evening.
You're Lying Down | It's quite all right. It's how they say hello.
Breakfast | It's half past ten at night. It's eggs.
The Step | You found it.
Night Market | It's the best melons, and nobody knows what colour they are.
Whispering Corner | Pass it on.
Feel the Railing | It says where you are, in bumps. It says that you're here.
Bat School | They're ever so good at listening.
A Brass Rail | It's forty tons, and you can push it with a finger.
Oil | She does it every evening. It purrs.
A Bad Neck | It's forty-four years of looking up.
Eyepiece | He's only just cleaned it.
Eight | He counts them again. Eight.
A Crown That's Been Sat On | You can see it, if you squint.
Forty Smudges | Every one of them's a million miles across. One's a thumb.
Little Dipper | It's the soup spoon. It lives by the pot.
There at Supper | It wasn't there at pudding.
A Dreadful Fuss | It's what they do, when they go. This one never did.
Old Charts | Mind. They're all that there is of 1130.
Cup Ring | He's put it in the index as a nebula.
Stayed Put | They all go round. That one didn't.
Falling Star | It's the third one tonight.
Moth Hill | They've come about the lamp.
Pointed at the Ground | It's never been so embarrassed.
A Post, Leaning | It's a long way off. You can see the rust on it.
Half a Lantern | It's still swinging. There's a wind up there.
Company | You put it out, so that nobody'd come barging.
A Game On | It's a good thing to have a lamp for.
Letters to a Star | He's kept the copies.
Halima | It was after his wife. She said that it was a bit far.
On the Floor | He's all right. He's just having a think.
Wrong, Every Night | He's thrilled.
Good Boots | You could walk there. Nobody's ever walked to a star.
Is That You? | It is. Is that you?
Quiet Charge | On tiptoe.
Both Sides, Pointing | There! No, THERE.
Owl | He's never been up so early.
Navigator's Bench | It's cold on this side. That'll be north.
Ladder on the Roof | He's got a lamp in his teeth.
Shut One Eye | A bit to the left.
Nine, If You Stand Here | They've put a brass footprint on it.
A Star with a Wick | It wants trimming on Thursdays.
Door on the Latch | Barge.
Cocoa | It's four in the morning. They've got the big pan out.
Bedtime Is Sunrise | They've drawn the curtains. Good night. Good morning.
The Dome | It's going round to have a look at you.`);

const nsc = (c) => f('M-16 -30L-15 -80Q0 -90 15 -80L19 -30Q0 -24 -16 -30Z', c[1]) + f('M4 -87Q12 -84 15 -80L19 -30Q13 -26 7 -27Z', c[2]) + f('M-12 -80Q-15 -110 2 -114Q20 -110 17 -80Q10 -74 2 -74Q-6 -74 -12 -80Z', c[1]) + f('M5 -114Q20 -110 17 -80Q12 -75 8 -75Z', c[2]) + f('M-6 -100Q5 -104 15 -99V-88Q5 -83 -6 -88Z', '#4d3022') + dot(3, -94, 2.6, CREAM) + dot(11, -94, 2.6, CREAM) + dot(3.8, -94, 1.2, INK) + dot(11.8, -94, 1.2, INK) + dot(2, -108, 2, STAR) + l('M-14 -52H17', c[0], 3) + [[-8, -70], [-2, -62], [8, -66], [12, -56], [2, -42], [-9, -42], [12, -40]].map(([x, y]) => dot(x, y, 1.1, STAR, 0.8)).join('');
const WAR = {
  army: {
    foot: { gait: 'run', body: nsc(VIOLET) + l('M12 -72L34 -66', VIOLET[2], 7) + dot(36, -66, 4, '#4d3022') + f('M35 -62Q48 -74 46 -92Q60 -76 39 -58Z', '#d6dcea') + l('M32 -62L42 -60', BRASS[0], 3.4), legs: [[-6, -32, 32, 8, '#1b1838'], [8, -32, 32, 8, INK]] },
    second: { gait: 'march', body: nsc([VERD[0], VERD[1], VERD[2]]) + l('M12 -72L30 -78', VERD[2], 7) + dot(32, -78, 4, '#4d3022') + `<g transform="translate(34 -80) rotate(-24)">${box(-14, -5, 44, 10, COPPER[0])}${box(-14, 1, 44, 4, COPPER[1])}${box(28, -7, 9, 14, BRASS[0])}</g>` + l('M-10 -74L-22 -36', BRASS[1], 4), legs: [[-6, -32, 32, 8, '#1b1838'], [8, -32, 32, 8, INK]] },
    flag: (s) => l('M0 0V-150', COPPER[2], 3.4) + f(`M0 -150Q26 ${-157 - s * 4} 62 ${-149 + s * 3}V${-101 + s * 3}Q26 ${-109 - s * 3} 0 -102Z`, NIGHT[1]) + at(31, -127 - s, 0.46, nine(0, 0, 1, 0)), dust: '#8d7fae' },
  stone: ({ pawn, ring, ball, box, part, drum, cut, M, V, pole }) => { const o = [pawn(), part(0.185, M(-0.03, 1.0, 0, 0, 0, 0.12), 1, 0, Math.PI * 2, 0, 1.8), drum(0.18, 0.25, 0.16, M(-0.03, 0.86, 0), 1, 1), ring(0.19, 0.02, M(0, 0.5, 0, Math.PI / 2, 0, 0), 2), cut([[0, 0], [0.1, 0.06], [0.16, 0.2], [0.13, 0.36], [0.09, 0.2], [0.03, 0.09]], 0.026, M(0.18, 0.62, 0.3, 0, -0.5, -0.3), 0), drum(0.02, 0.02, 0.14, M(0.17, 0.57, 0.3, 0, 0, 0.4), 2), pole(V(0.02, 0.4, -0.36), V(0.12, 1.02, -0.34), 0.022), drum(0.05, 0.06, 0.34, M(0.16, 1.07, -0.34, 0, 0, -1.15), 2, 0), ring(0.066, 0.016, M(0.3, 1.13, -0.34, 0, Math.PI / 2, -1.15 + Math.PI / 2), 1), drum(0.05, 0.05, 0.012, M(0.318, 1.138, -0.34, 0, 0, -1.15), 3)]; NINE.forEach(([a, b], i) => { const an = (a / 60) * 1.15, y = 0.72 - b * 0.0042, r = 0.205 + (0.9 - y) * 0.05; if (i !== 4) o.push(ball(0.017, Math.cos(an) * r, y, Math.sin(an) * r, 3)); }); return o; },
  mat: [[0.036, 0.034, 0.068], [0.155, 0.145, 0.27], [1, 0.91, 0.62], [0.034, 0.038, 0.08], 0.38], best: 'nqp',
  lines: ['We\'ve won, sir. It\'s noon. They\'re walking into each other.', 'We\'ve lost, sir. It\'s ten past nine.', 'I can\'t see them. I\'m fairly sure that one\'s got my hat.', 'Something tapped me on the shoulder. I said "Venn?" and it said "No."', 'They fight in their socks.', 'I\'ve got a prisoner. I\'ve got hold of a sleeve. It\'s my sleeve.', 'We lit a torch. They all went "Ooh", and put their hands over their eyes. It lasted a second, but it was lovely.', 'Harris fell over a dome.', 'There were nine of us on watch, and now there are eight. It\'s that sort of place.', 'They left us a note. It\'s in bumps.', 'We\'ve all got the hang of owls now. That\'s an owl. That isn\'t.', 'There was a star fell down, and everybody stopped. I wished for my tea.', 'They\'ve moved our tent. We were in it.', 'It\'s nearly dawn. Hold on for ten minutes, and they\'ll need helping home.', 'I helped one of them home. He\'s got a cat, and four telescopes.', 'You ought to see the sky, sir. Never mind the flank.', 'The roof\'s going round. It\'s looking for us.', 'It\'s the Dome. It\'s got a slot in the top, and there\'s an eye in it, and it\'s forty foot across.', 'They\'re the ones who do the late shift. I didn\'t know that there was a later shift.', 'He\'s at the eyepiece. He says he saw us coming on Tuesday.'],
};
const AIR = { n: 58, tones: ['#ffeeb8', '#ffffff', '#cfe0ff'], born(p, w, h, first, rnd) { p.w = w; p.h = h; p.fall = rnd(0, 1) < 0.17; p.x = rnd(0, 1) * w; p.y = rnd(0, 0.46) * h; p.a = rnd(0, 6); p.b = rnd(0.6, 2.2); p.wait = rnd(0, 11); p.sp = rnd(300, 520); p.go = 0; p.life = 1e9; }, move(p, dt, wind, u) { p.a += dt * p.b; if (!p.fall) return; if (p.wait > 0) { p.wait -= dt; return; } if (!p.go) { p.go = 0.0001; p.x = (Math.random() * 0.8 - 0.05) * p.w; p.y = Math.random() * 0.24 * p.h; } p.go += dt; p.x += p.sp * u * dt; p.y += p.sp * 0.52 * u * dt; if (p.go > 0.75) { p.go = 0; p.wait = 3 + Math.random() * 10; } }, draw(g, p, u) { if (!p.fall) { g.globalAlpha = 0.25 + 0.5 * (0.5 + 0.5 * Math.sin(p.a * 2)); g.beginPath(); g.arc(p.x, p.y * 0.8, 0.85 * u * p.z, 0, 6.3); g.fill(); return; } if (!p.go) return; const q = Math.sin(Math.min(1, p.go / 0.75) * Math.PI); g.lineCap = 'round'; for (let i = 0; i < 4; i++) { g.globalAlpha = q * (0.72 - i * 0.17); g.lineWidth = (2.2 - i * 0.4) * u; g.beginPath(); g.moveTo(p.x - i * 12 * u, p.y - i * 6.2 * u); g.lineTo(p.x - (i + 1) * 12 * u, p.y - (i + 1) * 6.2 * u); g.stroke(); } g.globalAlpha = q; g.beginPath(); g.arc(p.x, p.y, 1.9 * u, 0, 6.3); g.fill(); } }; // they come down about every ten seconds, and both sides stop and point
const call = (tone, k) => { tone({ freq: 58, dur: 3.2, type: 'sawtooth', gain: 0.014, slide: 1.12 }); tone({ freq: 118, dur: 3, type: 'triangle', gain: 0.012, delay: 0.1, slide: 1.06 }); [0.5, 1.1, 1.7, 2.3, 2.9].forEach((d) => tone({ freq: 1500, dur: 0.04, noise: true, gain: 0.014, delay: d })); tone({ freq: 150, dur: 0.24, type: 'triangle', gain: 0.03, delay: 3.4, slide: 0.6 }); if (k > 0.35) [[0, 392, 0.4], [0.55, 349, 1]].forEach(([d, q, n]) => tone({ freq: q, dur: n, type: 'sine', gain: 0.016, delay: 4.2 + d, slide: 0.94 })); if (k > 0.65) [1175, 1568, 1976, 2349].forEach((q, i) => tone({ freq: q, dur: 1.8, type: 'sine', gain: 0.006, delay: 5.6 + i * 0.16, slide: 0.99 })); }; // a roof going round on a rail; an owl; and one star, coming down
const LAND = { name: 'Zerai', queen: 'King Idris Zerai, the Astronomer', worlds: WORLDS, places: PLACES, seat: thedome, seatW: 116, home: 'The Dome', kind: 'zerai', props: PROPS, horizon: HORIZON, beyond, war: WAR, air: AIR, call };

return { LAND, STORY: ZERAI };
})();

export const LAND42 = (() => {
// The forty-second land: Copperline, a city on pistons that goes up and down four times a day. Queen Juno, a very good plan, and the people it's got no room for.

const COP = ['#dd8a55', '#ad5f39', '#77402c', '#4a2a24'], IRON = ['#7c8992', '#56626c', '#394450', '#222a35'], VER = ['#6fb7a0', '#418675', '#2a5a55'], SEA = ['#3f8a92', '#29626f'], STEAM = '#f4efe6', HOT = ['#ffe19a', '#ffab4d', '#e4622f'], SKY = ['#6f8b98', '#b4b9ac', '#ecd2a6'], CREAM = '#f3e9d2', INK = '#171b23', BRASS = ['#e8bb58', '#aa7c2e'], BLUE = ['#33618f', '#24466b'];
const JUNO = { skin: 3, hair: 'bob', tint: 'red', specs: 1, brow: 'hard', chest: ['apron', COP.slice(1), IRON] };
const GAUGE = { skin: 1, hair: 'short', tint: 'grey', beard: 'moustache', thin: 1, brow: 'hard', head: ['cap', IRON.slice(1), BRASS], chest: ['doublet', IRON.slice(1), BRASS] };
const WICK = { skin: 2, hair: 'wild', tint: 'grey', old: 1, soft: 1, beard: 'stubble', chest: ['shirt', VER, IRON] };

const cog = (x, y, r, n = 10, c = COP, a = 0) => at(x, y, 1, `<g transform="rotate(${a})">` + Array.from({ length: n }, (_, i) => `<g transform="rotate(${(i * 360) / n})">${box(-r * 0.16, -r * 1.2, r * 0.32, r * 0.32, c[0])}</g>`).join('') + '</g>' + dot(0, 0, r, c[0]) + f(`M${r * 0.3} ${-r * 0.95}A${r} ${r} 0 0 1 ${r * 0.3} ${r * 0.95}Q${r * 0.7} 0 ${r * 0.3} ${-r * 0.95}Z`, c[1]) + dot(0, 0, r * 0.62, c[2]) + l([0, 60, 120].map((d) => { const q = ((d + a) * Math.PI) / 180; return `M${Math.cos(q) * r * 0.7} ${Math.sin(q) * r * 0.7}L${-Math.cos(q) * r * 0.7} ${-Math.sin(q) * r * 0.7}`; }).join(''), c[0], r * 0.17) + dot(0, 0, r * 0.22, c[1]));
const puff = (x, y, s, o = 0.75) => at(x, y, s, [[0, 0, 7], [9, -7, 9], [-8, -10, 8], [3, -19, 11], [14, -27, 9], [-6, -30, 8]].map(([a, b, r], i) => dot(a, b, r, STEAM, o * (1 - i * 0.11))).join(''));
const pipe = (d, w = 9) => l(d, COP[2], w + 2) + l(d, COP[0], w - 1) + l(d, '#f0b080', w * 0.2, 0.7);
const gauge = (x, y, r, q = 0.7) => { const a = Math.PI * (1 + q); return dot(x, y, r, BRASS[1]) + dot(x, y, r * 0.82, CREAM) + l(Array.from({ length: 7 }, (_, i) => { const t = Math.PI * (1 + i / 6); return `M${x + Math.cos(t) * r * 0.7} ${y + Math.sin(t) * r * 0.7}L${x + Math.cos(t) * r * 0.56} ${y + Math.sin(t) * r * 0.56}`; }).join(''), INK, r * 0.07) + l(`M${x} ${y}L${x + Math.cos(a) * r * 0.62} ${y + Math.sin(a) * r * 0.62}`, HOT[2], r * 0.11) + dot(x, y, r * 0.12, INK); };
/** Down in the works. */
const works = (w, seed = 4, hot) => { let o = box(0, 0, w, 204, IRON[2]) + Array.from({ length: Math.ceil(w / 60) }, (_, i) => box(i * 60 + 2, 4, 56, 78, IRON[1], 0.55) + box(i * 60 + 2, 86, 56, 78, IRON[1], 0.4) + [[6, 8], [54, 8], [6, 78], [54, 78], [6, 90], [54, 90]].map(([a, b]) => dot(i * 60 + a, b, 1.8, IRON[0])).join('')).join(''); o += pipe(`M-6 28H${w * 0.4}Q${w * 0.46} 28 ${w * 0.46} 40V60Q${w * 0.46} 70 ${w * 0.54} 70H${w + 6}`) + pipe(`M${w * 0.86} -6V120Q${w * 0.86} 132 ${w + 8} 132`, 7); o += gauge(w > 200 ? w * 0.14 : w * 0.17, 74, w > 200 ? 19 : 15, 0.3 + (seed % 5) * 0.14); if (hot) o += glow(w / 2, 170, 100, HOT[1], 0.24); return o + box(0, 164, w, 40, COP[3]) + box(0, 164, w, 4, COP[1]); };
const bay = (w, h, seed = 3, sky = SKY, sea = 0.6) => bands(w, h * 0.7, sky, seed) + puff(w * 0.12, h * 0.34, 1.5, 0.4) + puff(w * 0.86, h * 0.26, 1.8, 0.35) + box(-4, h * sea, w + 8, h * (1.02 - sea), SEA[1]) + l([0.07, 0.15, 0.24, 0.33].map((q, i) => Array.from({ length: Math.ceil(w / 46) }, (_, j) => `M${j * 46 + i * 17} ${h * (sea + q)}q8 -5 16 0t16 0`).join('')).join(''), SEA[0], 2);
const hand = (x, y, s, i = 0, o = {}) => man(x, y, s, { skin: ['#c99068', '#a5704c', '#dcae88', '#7a4c34'][i % 4], c: [COP.slice(1), BLUE, IRON.slice(1), VER.slice(1)][i % 4], legs: IRON[3], hair: null, hat: f('M-11 -44Q-12 -57 0 -57Q12 -57 11 -44Q0 -48 -11 -44Z', [IRON[2], COP[2], BLUE[1], IRON[3]][i % 4]) + f('M4 -47L17 -44L12 -41Z', [IRON[3], COP[3], BLUE[1], INK][i % 4]), ...o });
const spanner = l('M0 10V-18', IRON[0], 4) + f('M-6 -18Q-9 -28 -3 -31V-24H3V-31Q9 -28 6 -18Z', IRON[0]);

/** The Lift. When it's all built, it goes up. k = 0 … 1. */
function thelift(k = 1, lit = false) {
  const g = lit ? HOT[0] : '#2c3039', W = 34 + k * 62, up = k > 0.55 ? 13 + (k - 0.55) * 26 : 7; let o = `<ellipse cx="0" cy="2" rx="${W + 8}" ry="8" fill="${SEA[1]}" opacity=".9"/>` + l(`M${-W - 4} 0q7 -4 14 0t14 0M${W - 30} 1q7 -4 14 0t14 0`, SEA[0], 1.8);
  const n = 2 + Math.round(k * 3);
  for (let i = 0; i < n; i++) { const x = -W * 0.8 + i * ((W * 1.6) / (n - 1)); o += box(x - 6, -4, 12, 6, IRON[2]) + box(x - 3.4, -up - 3, 6.8, up + 3, IRON[0]) + box(x + 0.8, -up - 3, 2.6, up + 3, IRON[1]) + box(x - 5.4, -up * 0.5, 10.8, up * 0.5, COP[1]) + box(x + 1.5, -up * 0.5, 3.9, up * 0.5, COP[2]); }
  const D = -up - 3; o += box(-W, D - 7, W * 2, 8, COP[1]) + box(-W, D - 7, W * 2, 2.4, BRASS[0]) + Array.from({ length: Math.round(W / 6) }, (_, i) => dot(-W + 4 + i * 12, D - 2, 1.2, COP[3])).join('');
  const Y = D - 7;
  const house = (x, w, h, c, roof) => box(x - w, Y - h, w * 2, h, c[0]) + box(x + w * 0.35, Y - h, w * 0.65, h, c[1]) + (roof ? f(`M${x - w - 2} ${Y - h}L${x} ${Y - h - w * 0.9}L${x + w + 2} ${Y - h}Z`, IRON[2]) + f(`M${x} ${Y - h - w * 0.9}L${x + w + 2} ${Y - h}H${x + w * 0.35}Z`, IRON[3]) : f(`M${x - w} ${Y - h}Q${x - w} ${Y - h - w} ${x} ${Y - h - w}Q${x + w} ${Y - h - w} ${x + w} ${Y - h}Z`, VER[0]) + f(`M${x} ${Y - h - w}Q${x + w} ${Y - h - w} ${x + w} ${Y - h}H${x + w * 0.35}Q${x + w * 0.4} ${Y - h - w * 0.8} ${x} ${Y - h - w}Z`, VER[1])) + Array.from({ length: Math.max(1, Math.round(h / 11)) }, (_, r) => [-0.5, 0.1].map((q) => box(x + q * w - 1.4, Y - h + 4 + r * 10, 4.4, 5.6, g)).join('')).join('');
  const stack = (x, h, s) => box(x - 3.4, Y - h, 6.8, h, IRON[1]) + box(x + 0.8, Y - h, 2.6, h, IRON[2]) + box(x - 4.6, Y - h - 2, 9.2, 4, COP[0]) + puff(x + 2, Y - h - 8, s, lit ? 0.75 : 0.5);
  if (k > 0.55) o += stack(-W * 0.72, 54, 0.62) + stack(W * 0.74, 60, 0.7) + house(-W * 0.86, 9, 20, IRON.slice(1), 1) + house(W * 0.88, 9, 22, BLUE, 1);
  if (k > 0.25) o += stack(-W * 0.3, 46 + k * 12, 0.5) + house(-W * 0.55, 11, 26 + k * 8, COP, 1) + house(W * 0.55, 11, 28 + k * 10, COP, 0);
  if (k > 0.8) o += house(-W * 0.3, 8, 42, VER, 1) + house(W * 0.3, 8, 46, IRON, 1) + pipe(`M${-W * 0.72} ${Y - 17}H${-W * 0.36}M${W * 0.36} ${Y - 14}H${W * 0.7}`, 4);
  const h = 22 + k * 32, w = 11 + k * 7; o += house(0, w, h, [COP[0], COP[1]], 0) + (k > 0.25 ? cog(0, Y - h - 1, 6 + k * 5, 10, [BRASS[0], BRASS[1], COP[3]], 9) + l(`M0 ${Y - h - 1}V${Y - h - 6 - k * 3}M0 ${Y - h - 1}L${3 + k * 2} ${Y - h}`, CREAM, 1.6) : '') + f(`M-4 ${Y}v-8q4 -5 8 0v8Z`, IRON[3]);
  if (k > 0.4) o += cog(-W + 3, D - 1, 7 + k * 3, 9, [IRON[0], IRON[1], IRON[2]], 5) + cog(W - 3, D - 1, 7 + k * 3, 9, [IRON[0], IRON[1], IRON[2]], 14);
  if (k > 0.8) o += l(`M0 ${Y - h - w - 1}v-28`, IRON[3], 2) + f(`M0 ${Y - h - w - 29}q15 -5 30 1v20q-15 -6 -30 0Z`, BLUE[0]) + cog(15, Y - h - w - 20, 5, 8, [BRASS[0], BRASS[1], BLUE[1]], 0) + l(`M4 ${Y - h - w - 11}q5.500 -4 11 0t11 0`, STEAM, 1.8) + puff(-W - 8, -6, 0.6) + puff(W + 6, -5, 0.55);
  return at(0, 0, 0.96, o);
}

const COPPERLINE = (panel) => {
  const W = 360, H = 200, h2 = 172, wide = (...p) => panel(W, ...p), half = (...p) => panel(h2, ...p);
  const clock = (x, y, r, a = -30, b = 70, c = [CREAM, BRASS[0], BRASS[1]]) => at(x, y, 1, dot(0, 0, r * 1.12, c[2]) + dot(0, 0, r, c[0]) + Array.from({ length: 12 }, (_, i) => `<g transform="rotate(${i * 30})">${box(-r * 0.025, -r * 0.92, r * 0.05, r * (i % 3 ? 0.12 : 0.22), INK)}</g>`).join('') + `<g transform="rotate(${a})">${f(`M${-r * 0.05} ${r * 0.14}L0 ${-r * 0.54}L${r * 0.05} ${r * 0.14}Z`, INK)}</g><g transform="rotate(${b})">${f(`M${-r * 0.035} ${r * 0.14}L0 ${-r * 0.82}L${r * 0.035} ${r * 0.14}Z`, INK)}</g>` + dot(0, 0, r * 0.07, c[1]));
  const plan = (x, y, s, r = 0) => at(x, y, s, box(-84, -52, 168, 104, BLUE[0]) + l(Array.from({ length: 11 }, (_, i) => `M${-80 + i * 16} -48V48`).join('') + Array.from({ length: 7 }, (_, i) => `M-80 ${-48 + i * 16}H80`).join(''), '#4d7ba8', 0.8) + `<g fill="none" stroke="${CREAM}" stroke-width="1.700"><circle cx="-40" cy="-8" r="20"/><circle cx="-40" cy="-8" r="6"/><circle cx="-6" cy="14" r="13"/><path d="M14 -34H66V-6H14ZM22 -34V-6M44 -34V-6M10 34H70M-70 34H-20M34 -6V34"/></g>` + l('M-72 -40h22M-72 -34h14M46 8h26M46 14h18', CREAM, 1.3), r ? ` rotate(${r})` : '');
  return [
    { id: '42-open', at: 41001, title: 'Copperline', opening: true, page: [
      { cap: 'It was on the edge of the sea, and it was all copper. There was a good deal of steam. They\'d got about half of the way across the bridge when a whistle went, and the entire city stood up. It went up forty feet. The tide came in underneath. Then it sat down again.', draw: () => wide(bay(W, H, 3), at(220, 134, 0.92, thelift(1, true)), f('M-4 152H84L112 144V152L88 160H-4Z', IRON[1]) + l('M10 158V190M46 158V186M82 158V182', IRON[2], 5), king(56, 153, 1.35)) },
      { half: 1, say: 'You are four minutes late. We have moved your invasion to twenty past.', who: 'The Inspector of Gauges', draw: () => half(works(h2, 4), face(GAUGE, 8, 32, 156)) },
      { half: 1, say: 'I haven\'t told anybody that I was going to invade.', who: 'Bram', draw: () => half(works(h2, 5), bust(11, 'think', 8, 30, 156)) },
      { half: 1, say: 'No. It\'s on the plan. You brought twelve hundred horse. You\'ll want more hay.', who: 'The Inspector of Gauges', draw: () => half(works(h2, 6), face(GAUGE, 8, 32, 156, 1)) }] },
    { id: '42-plan', at: 41200, title: 'The plan', page: [
      { cap: 'It was on the wall, in a room as big as a church. It was the whole continent. Every river went straight, and every road met another road in the middle. Every clock said the same time. She\'d been at it for twelve years. And the awful thing was, thought Bram, that it was good.', draw: () => wide(works(W, 11), plan(212, 78, 1.42), man(92, 190, 1.75, { skin: '#b57d55', c: COP.slice(1), hair: '#a5452f', dress: 1, arm: [24, -44], hold: l('M-4 6L22 -14', BRASS[0], 2.6) }), king(330, 190, 1.55)) },
      { half: 1, say: 'Nobody\'s hungry on it. Nobody\'s ever late for anything. There aren\'t any wars, because I\'ve looked, and there isn\'t a reason for them. It\'s only bad plumbing.', who: 'Queen Juno', draw: () => half(works(h2, 12), face(JUNO, 8, 32, 156)) },
      { half: 1, cap: 'He looked for something wrong with it. He looked for quite a while. He found Ashlar. It was a square, and it had got a very sensible drain.', draw: () => half(box(0, 0, h2, H, BLUE[0]), l(Array.from({ length: 9 }, (_, i) => `M${i * 22} 0V200M0 ${i * 26}H172`).join(''), '#4d7ba8', 1), l('M40 46H132V138H40ZM40 92H132M86 46V138M86 138V204M-4 92H40M132 92H176', CREAM, 2.6) + dot(86, 92, 6, CREAM) + serif('ASHLAR', 86, 32, 15, CREAM) + l('M96 160h30M96 168h20', CREAM, 1.8)) },
      { half: 1, say: 'It\'s very good.', who: 'Bram', draw: () => half(works(h2, 14), bust(11, 'idle', 8, 30, 156)) },
      { half: 1, say: 'I know. It doesn\'t work.', who: 'Queen Juno', draw: () => half(works(h2, 15), face({ ...JUNO, brow: undefined }, 8, 32, 156, 1)) }] },
    { id: '42-wick', at: 41400, title: 'Below', page: [
      { cap: 'There was somebody living in the wall. There were quite a lot of them. They\'d got a kettle on one of the big pipes, and they\'d put in a shelf. One of them had taken a handle off something, because it was just the right handle for a cat.', draw: () => wide(works(W, 21, 1), pipe('M-6 128H366', 15), at(110, 118, 1, f('M-15 0Q-19 -21 0 -23Q19 -21 15 0Z', IRON[0]) + l('M14 -14L25 -20M-9 -22Q0 -36 9 -22', IRON[0], 3.6) + dot(0, -25, 2.6, INK)), puff(142, 88, 0.55), [44, 188, 236, 316].map((x, i) => hand(x, 192, 1.5, i, { sit: i % 2, arm: i === 0 ? [20, -44] : undefined })).join(''), at(276, 192, 1, f('M-14 0Q-18 -20 -6 -24L-8 -34L-2 -29H4L10 -34L9 -22Q18 -14 13 0Z', INK) + dot(-1, -24, 1.4, HOT[0]) + dot(5, -24, 1.4, HOT[0]) + l('M13 -3Q26 -4 24 -18', INK, 4)), box(180, 92, 70, 5, COP[0]) + [190, 206, 224, 238].map((x, i) => box(x, 80 - (i % 2) * 5, 9, 12 + (i % 2) * 5, [CREAM, VER[0], BRASS[0], HOT[2]][i])).join('')) },
      { half: 1, say: 'We\'re not on the plan. She\'s looked. We come out as a rounding error.', who: 'Wick, who mends things', draw: () => half(works(h2, 22, 1), face(WICK, 8, 32, 156)) },
      { half: 1, say: 'Couldn\'t you go somewhere that isn\'t broken?', who: 'Bram', draw: () => half(works(h2, 23, 1), bust(11, 'think', 8, 30, 156)) },
      { half: 1, say: 'Ooh, no. I had a room upstairs. It was perfect. I lay there. There was nothing dripping. I thought, well, what am I for?', who: 'Wick', draw: () => half(works(h2, 24, 1), face(WICK, 8, 32, 156, 1)) }] },
    { id: '42-clock', at: 41600, title: 'The first clock', page: [
      { half: 1, say: 'I got it from a clock. I was eleven, and I found some drawings of it. It was the best thing that I\'d ever seen. It had got two faces, one for each end of a table, and when you\'d had your go, you hit it.', who: 'Queen Juno', draw: () => half(works(h2, 31), face(JUNO, 8, 32, 156)) },
      { cap: 'It was the great clock in the hall on the mountain. All of the clocks in the world are set by the one that was set by the one that was set by that. She\'d got the drawings on her wall, in a frame. She\'d built one exactly like it. There was just one thing that she couldn\'t make out.', draw: () => wide(box(0, 0, W, H, IRON[3]), glow(180, 100, 130, HOT[0], 0.1), at(180, 190, 1, f('M-128 0L-118 -122Q0 -152 118 -122L128 0Z', COP[2]) + f('M40 -138Q90 -134 118 -122L128 0H52Z', COP[3]) + box(-134, -4, 268, 10, BRASS[1])), clock(118, 122, 40, -58, 24), clock(242, 122, 40, 40, -96), at(118, 58, 1, box(-13, -10, 26, 10, BRASS[0]) + box(-5, 0, 10, 10, BRASS[1])), at(242, 50, 1, box(-13, -10, 26, 10, BRASS[0]) + box(-5, 0, 10, 16, BRASS[1])), cog(180, 158, 13, 10, [BRASS[0], BRASS[1], COP[3]], 6)) },
      { half: 1, say: 'It goes backwards.', who: 'Queen Juno', draw: () => half(works(h2, 33), face({ ...JUNO, brow: undefined, eyes: 'wide' }, 8, 32, 156, 1)) },
      { half: 1, say: 'Backwards?', who: 'Bram', draw: () => half(works(h2, 34), bust(11, 'wow', 8, 30, 156)) },
      { half: 1, say: 'It wasn\'t made that way. There\'s an extra wheel, and it\'s been put in later. I\'ve checked it four hundred times. Who\'d want a clock to give you time back?', who: 'Queen Juno', draw: () => half(works(h2, 35), face(JUNO, 8, 32, 156)) }] },
    { id: '42-wheel', at: 41800, title: 'The extra wheel', page: [
      { cap: 'Bram looked at the drawing. He thought about a queen with her chin on her hand. She didn\'t need a better move. She needed a bit longer. And there was only one person in that room who could send for a clockmaker.', draw: () => wide(box(0, 0, W, H, BLUE[1]), l(Array.from({ length: 19 }, (_, i) => `M${i * 20} 0V200`).join('') + Array.from({ length: 11 }, (_, i) => `M0 ${i * 20}H360`).join(''), BLUE[0], 1), cog(96, 104, 46, 14, [CREAM, '#c9bfa6', BLUE[1]], 0), cog(180, 72, 28, 10, [CREAM, '#c9bfa6', BLUE[1]], 9), cog(238, 118, 34, 12, [CREAM, '#c9bfa6', BLUE[1]], 4), cog(174, 140, 17, 8, [HOT[1], HOT[2], BLUE[1]], 10), `<circle cx="174" cy="140" r="30" fill="none" stroke="${HOT[0]}" stroke-width="2.600" stroke-dasharray="7 5"/>` + l('M200 158L276 176M300 170h40M300 178h26', HOT[0], 2)) },
      { half: 1, say: 'There\'s your drip.', who: 'Bram', draw: () => half(works(h2, 42), bust(11, 'idle', 8, 30, 156)) },
      { half: 1, say: 'I beg your pardon?', who: 'Queen Juno', draw: () => half(works(h2, 43), face(JUNO, 8, 32, 156)) },
      { half: 1, say: 'You built the whole thing on something that somebody had already broken. And it\'s been working. It\'s been going for three hundred years. It\'s just that it\'s got Wick in it.', who: 'Bram', draw: () => half(works(h2, 44), bust(11, 'think', 8, 30, 156)) },
      { half: 1, cap: 'Upstairs, a whistle went. It was the wrong whistle. For the first time in twelve years, the city stood up on one side.', draw: () => half(bay(h2, H, 45), at(86, 140, 0.74, thelift(1, true), ' rotate(-11)'), puff(24, 120, 0.9), puff(146, 100, 0.8), l('M36 40l-12 -14M60 28l-4 -16M116 26l6 -16', HOT[1], 3)) }] },
    { id: '42-room', at: 42000, title: 'Room for it', page: [
      { cap: 'They had the battle on a slope. It wasn\'t on the plan, and she\'d got no idea what to do about it, and she rather came into her own. The tea slid off the table. In the middle of it all there was somebody down below, with a hammer, singing.', draw: () => wide(at(0, 0, 1, bay(W + 80, H + 60, 51), ' translate(-40 -30)'), `<g transform="rotate(7 180 150)">${box(-20, 158, 400, 70, COP[1])}${box(-20, 158, 400, 5, BRASS[0])}${[30, 72, 114].map((x) => man(x, 160, 1.4, { skin: '#d9a882', c: ['#a8453a', '#7b2d2a'], arm: [18, -40], hold: l('M-4 4L18 -12', '#cfd6d6', 3) })).join('')}${king(160, 160, 1.45)}${[222, 262, 302, 338].map((x, i) => hand(x, 160, 1.4, i, { flip: 1, arm: [16, -40], hold: spanner })).join('')}</g>`, puff(60, 40, 1), puff(310, 60, 1.2)) },
      { half: 1, cap: 'When she\'d lost, she went and got a pencil. She rubbed something out. It was right in the middle, and it was about as big as your hand. She wrote on it, "Leave this. Wick."', draw: () => half(box(0, 0, h2, H, BLUE[0]), l(Array.from({ length: 9 }, (_, i) => `M${i * 22} 0V200M0 ${i * 26}H172`).join(''), '#4d7ba8', 1), l('M-4 30H60M112 30H176M30 -4V60M140 -4V60M30 150V204M140 150V204M-4 176H60', CREAM, 2.4), f('M28 74Q50 50 90 56Q142 54 146 96Q148 142 96 146Q38 150 28 118Z', CREAM), serif('Leave this.', 87, 98, 19, INK, ' font-style="italic"') + serif('Wick.', 87, 122, 19, INK, ' font-style="italic"')) },
      { half: 1, say: 'What\'s in it?', who: 'Wick', draw: () => half(works(h2, 53, 1), face(WICK, 8, 32, 156)) },
      { half: 1, say: 'Nothing. I don\'t know. It drips. I think that it might be holding up the rest.', who: 'Queen Juno', draw: () => half(works(h2, 54, 1), face({ ...JUNO, brow: undefined }, 8, 32, 156, 1)) },
      { half: 1, say: 'Oh, that\'s LOVELY.', who: 'Wick', draw: () => half(works(h2, 55, 1), face({ ...WICK, eyes: 'wide' }, 8, 32, 156, 1)) },
      { move: 1, say: 'It was scratched on the back of that extra wheel. White\'s pawn goes two squares, out on the wing. It\'s somebody buying a bit of time. I ought to know. I\'ve got four minutes of it in a jar.', who: 'Queen Juno', draw: () => wide(works(W, 57), face({ ...JUNO, brow: undefined }, 6, 26, 142), sheet(262, 104, 170, 112, [], { r: 3 }), at(262, 104, 1, serif('21. g4', 0, -2, 38, INK, ' font-weight="700"') + cog(-14, 34, 9, 9, [COP[0], COP[1], CREAM], 0) + cog(9, 34, 9, 9, [COP[0], COP[1], CREAM], 20) + l('M24 38q6 -5 12 0t12 0', BLUE[0], 2), ' rotate(3)')) }] },
  ];
};

const WORLDS = lights('copperline', [['#c98a5e', '#7d4c36'], ['#5a5866', '#2f303e']], [
  ['hightide', false, [90, 46, 16, '#fff0cf'], ['#5f8494', '#a9b9b0', '#efd9ae'], ['#5a7a80', '#456168'], ['#a58f72', '#7f7664', '#565b58', '#353e43']],
  ['works', false, [260, 50, 12, '#f0d9b4'], ['#5f5a60', '#977e72', '#d3a878'], ['#5b5a60', '#44454e'], ['#8f7460', '#6d5b52', '#4b4447', '#2d2d34']],
  ['whistle', false, [180, 116, 24, '#ffc985'], ['#4a5270', '#a8737a', '#f1ae76'], ['#4f5468', '#3b4054'], ['#8a6656', '#66504c', '#443c42', '#282932']],
  ['nightshift', true, [310, 44, 11, '#f3e8cf'], ['#121a2c', '#26344c', '#5d5862'], ['#26303f', '#1b232f'], ['#4c4548', '#383740', '#262a34', '#161a22']],
  ['lowtide', false, [140, 40, 18, '#fffbe6'], ['#5fa0ad', '#b0d2c4', '#f3e9c6'], ['#568a88', '#3f6c6e'], ['#b99b6e', '#8b8766', '#5b6a5b', '#364a49']],
]);
const cogp = (r, a, b, c) => { let o = ''; for (let i = 0; i < 9; i++) o += `<path d="M${-r * 0.17} ${-r * 1.24}H${r * 0.17}V${-r * 0.8}H${-r * 0.17}Z" transform="translate(0 ${-r}) rotate(${i * 40})" fill="${a}"/>`; return `${o}<circle cx="0" cy="${-r}" r="${r}" fill="${a}"/><path d="M${r * 0.3} ${-r * 1.95}A${r} ${r} 0 0 1 ${r * 0.3} ${-r * 0.05}Q${r * 0.7} ${-r} ${r * 0.3} ${-r * 1.95}Z" fill="${b}"/><circle cx="0" cy="${-r}" r="${r * 0.36}" fill="${c}"/>`; };
const heap = `${cogp(9, '#dd8a55', '#ad5f39', '#4a2a24')}<g transform="translate(12 1) scale(.7)">${cogp(8, '#7c8992', '#56626c', '#222a35')}</g><g transform="translate(-13 1) scale(.6)">${cogp(8, '#e8bb58', '#aa7c2e', '#4a2a24')}</g>`;
const valve = `<path d="M-4 0V-16H4V0Z" fill="#ad5f39"/><path d="M1 0V-16H4V0Z" fill="#77402c"/><path d="M-9 0V-4H9V0Z" fill="#56626c"/><circle cx="0" cy="-23" r="8" fill="none" stroke="#e4622f" stroke-width="3"/><path d="M-8 -23H8M0 -31V-15" stroke="#e4622f" stroke-width="2.200"/>`;
const steamv = `<path d="M-10 0L-7 -7H7L10 0Z" fill="#56626c"/><path d="M-6 -5H6" stroke="#222a35" stroke-width="2"/><circle cx="0" cy="-15" r="6" fill="#f4efe6" opacity=".75"/><circle cx="7" cy="-22" r="8" fill="#f4efe6" opacity=".6"/><circle cx="-4" cy="-29" r="8" fill="#f4efe6" opacity=".45"/><circle cx="5" cy="-39" r="9" fill="#f4efe6" opacity=".3"/>`;
const lampr = `<path d="M-1.500 0V-34H1.500V0Z" fill="#394450"/><path d="M-6 0H6V-3H-6Z" fill="#394450"/><circle cx="0" cy="-39" r="6" fill="#ffe19a"/><path d="M-6 -39H6M0 -45V-33" stroke="#aa7c2e" stroke-width="1.400"/><path d="M-4 -46H4L2 -50H-2Z" fill="#aa7c2e"/>`;
const stackp = `<path d="M-6 0L-4 -44H4L6 0Z" fill="#7c8992"/><path d="M1 -44H4L6 0H1Z" fill="#394450"/><path d="M-6 -47H6V-42H-6ZM-6 -20H6V-16H-6Z" fill="#dd8a55"/><circle cx="3" cy="-54" r="5" fill="#f4efe6" opacity=".6"/><circle cx="9" cy="-62" r="7" fill="#f4efe6" opacity=".4"/>`;
const weed = `<path d="M-6 0Q-12 -12 -6 -20Q-2 -28 -8 -34M0 0Q5 -12 0 -20Q-4 -28 2 -38M7 0Q13 -10 8 -18Q5 -24 10 -30" stroke="#418675" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M-13 0Q-8 -7 0 -5Q9 -8 14 0Z" fill="#394450"/>`;
const PROPS = [[prop(20, heap), 23, 21, 8], [prop(12, weed, 1), 18, 37, 7], [prop(12, steamv), 18, 46, 6], [prop(10, valve), 15, 32, 5], [prop(8, lampr), 13, 48, 4], [prop(10, stackp), 15, 66, 3]];
const HORIZON = 'M-10 230V150H62V126H76V108H86V128H104V116H126V96H134V88H142V118H160V130H184V110H206V124H222V100H232V126H252V136H276V112H288V130H318V150H410V240H-10Z';
const beyond = (a, b) => `<path d="M62 150V158M104 150V158M150 150V158M196 150V158M240 150V158M288 150V158M314 150V158" stroke="${b}" stroke-width="7"/><path d="M-10 157H410V204H-10Z" fill="#29626f" opacity=".6"/><path d="M8 163q8 -4 16 0t16 0M120 167q8 -4 16 0t16 0M250 164q8 -4 16 0t16 0M340 168q8 -4 16 0t16 0" stroke="#dfeae6" stroke-width="1.500" fill="none" opacity=".55"/><circle cx="195" cy="117" r="6" fill="${b}"/><circle cx="195" cy="117" r="3.500" fill="#ffe19a" opacity=".8"/><path d="M68 134h5v5h-5ZM112 124h5v5h-5ZM148 126h5v5h-5ZM214 132h4v5h-4ZM260 142h5v4h-5ZM280 122h4v5h-4ZM300 138h5v4h-5Z" fill="#ffe19a" opacity=".7"/>${[[82, 100, 5], [89, 90, 7], [139, 80, 5], [147, 70, 8], [228, 92, 5], [236, 82, 7], [283, 104, 5], [291, 95, 6]].map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${a}" opacity=".5"/>`).join('')}`;
const PLACES = places(`
Going Up | Hold on to your cup.
Sitting Down | And your stomach.
Twenty Past | It's your invasion. You're right on time.
Bridge, Half | The other half's upstairs.
Four Minutes Late | They've made a note of it. It's in a drawer.
Hay for Twelve Hundred | It's been here since Tuesday.
A Straight River | It's so bored.
All the Clocks | Tick. They only need the one tick.
The Plan | You're on it. You're that dot.
Your Dot | It's a bit ahead of you. Hurry up.
Bad Plumbing | She's traced four wars to it, and a divorce.
A Very Sensible Drain | It's Ashlar's. It doesn't know yet.
Not a Reason for Them | She'd looked.
Lunch, Exactly | Chew.
Whistle | It's the one for whistles.
A Different Whistle | It's to say that the first one worked.
Red Wheel | It says not to. It's red.
Blue Wheel | You can. It isn't joined to anything. It's for visitors.
Gauge | It's happy.
Another Gauge | It's a little bit cross.
Kettle on the Main | It's drawing off the whole of the east side. It's good tea.
Somebody's Shelf | It's holding up a jug, and the west wing.
Just the Right Handle | The cat's got a door now.
A Rounding Error | He's quite proud of it. He's had it put on a mug.
Nothing Dripping | He couldn't sleep a wink.
What Am I For? | Drip. Oh, thank goodness.
That's Maud | It's number eleven. It's their favourite.
Somebody's Boot, in the Gears | It's doing a job. Leave it.
Two Faces | It's one for each end of the table.
You Hit It | It's when you've had your go.
Tide Gate | It's twice a day. The sea's never late, either.
Whale | It scratches its back on the east piston.
Four Hundred Times | It still goes backwards.
Extra Wheel | It's better made than the rest of it. That's how you can tell.
Time Back | Who'd want that?
Clockmaker's Bench | He was paid in towns.
Wrong Whistle | Oh, dear. Oh, that's good!
Standing Up on One Side | Mind the piano.
A Slope | Nobody's ever seen where a marble goes.
Marble | It goes there.
Uphill Charge | It was downhill when they started.
The Tea's Gone | It went past just now. It was going quite fast.
Singing, Below | He's only got the one song. He's got a lot of hammer.
Rubbed Out | You can see where it was.
As Big as Your Hand | It's the best bit on the plan.
A Jar, with Four Minutes In | She's saving them.
Level, Nearly | It isn't, quite. You get to like it.
Late | They were late! They ran in, laughing.
Maud's Bucket | There's a rota for it.
The Lift | It stops halfway now, on a Sunday. You can see both.`);

const eng = (c) => f('M-17 -30L-15 -78Q0 -88 15 -78L19 -30Q0 -24 -17 -30Z', c[0]) + f('M4 -85Q12 -82 15 -78L19 -30Q13 -27 7 -27Z', c[1]) + f('M-6 -74H14V-34Q4 -30 -6 -34Z', COP[2]) + gauge(4, -58, 7, 0.75) + dot(3, -95, 11, '#c99068') + dot(9, -96, 1.5, INK) + f('M-10 -98Q-12 -114 3 -115Q17 -113 15 -98Q2 -104 -10 -98Z', IRON[2]) + l('M-9 -101H16', COP[1], 2.6) + dot(4, -102, 4.6, BRASS[0]) + dot(13, -102, 4, BRASS[1]) + dot(4, -102, 2.8, '#a9dcd8') + dot(13, -102, 2.4, '#a9dcd8') + l('M2 -88Q8 -85 14 -89', IRON[0], 2.8);
const WAR = {
  army: {
    foot: { gait: 'march', body: eng(BLUE) + l('M12 -70L30 -60', BLUE[1], 7) + dot(32, -60, 4.4, '#c99068') + l('M32 -34V-112', IRON[2], 4) + f('M22 -112Q18 -132 28 -138V-124H37V-138Q47 -132 42 -112Z', IRON[0]) + f('M34 -124H37V-138Q47 -132 42 -112H34Z', IRON[1]), legs: [[-6, -32, 32, 9, IRON[3]], [8, -32, 32, 9, INK]] },
    second: { gait: 'march', body: box(-34, -44, 76, 30, COP[0]) + box(-34, -26, 76, 12, COP[1]) + l('M-34 -44H42M-14 -44V-14M22 -44V-14', BRASS[0], 2.6) + box(-28, -92, 34, 50, IRON[1]) + box(-8, -92, 14, 50, IRON[2]) + box(-31, -96, 40, 6, COP[1]) + box(-23, -86, 12, 14, HOT[0]) + dot(-17, -78, 5, '#a5704c') + box(16, -76, 10, 34, IRON[2]) + box(13, -80, 16, 5, COP[0]) + dot(23, -90, 6, STEAM, 0.75) + dot(16, -102, 8, STEAM, 0.55) + dot(24, -115, 9, STEAM, 0.35) + box(42, -40, 22, 12, IRON[0]) + f('M62 -52L82 -46V-24L62 -18Z', IRON[2]) + f('M62 -52L82 -46V-38L62 -42Z', IRON[0]) + gauge(32, -30, 7, 0.9), legs: [[-20, -14, 14, 19, IRON[3]], [24, -14, 14, 19, IRON[3]]] },
    flag: (s) => l('M0 0V-150', IRON[2], 3.4) + f(`M0 -150Q24 ${-157 - s * 4} 56 ${-149 + s * 3}V${-101 + s * 3}Q24 ${-109 - s * 3} 0 -102Z`, BLUE[0]) + cog(28, -133 - s, 9, 9, [BRASS[0], BRASS[1], BLUE[1]], s * 20) + l(`M8 ${-113 - s}q5 -5 10 0t10 0t10 0t10 0`, STEAM, 3), dust: '#e8e2d6' },
  stone: ({ pawn, ring, ball, box, part, drum, M, V, pole }) => { const tooth = (x, y, z, r, n, g) => [drum(r, r, 0.05, M(x, y, z, 0, 0, Math.PI / 2), g), ...Array.from({ length: n }, (_, i) => { const a = (i / n) * 6.283; return box(0.045, r * 0.36, r * 0.34, M(x, y + Math.cos(a) * r * 1.06, z + Math.sin(a) * r * 1.06, a, 0, 0), g); }), drum(r * 0.34, r * 0.34, 0.07, M(x, y, z, 0, 0, Math.PI / 2), 3)]; return [pawn(), part(0.17, M(-0.01, 1.06, 0, 0, 0, 0.08), 1, 0, Math.PI * 2, 0, 1.45), ...[-1, 1].map((q) => drum(0.052, 0.052, 0.06, M(0.15, 1.13, q * 0.066, 0, q * -0.2, Math.PI / 2 + 0.12), 2)), ...[-1, 1].map((q) => drum(0.036, 0.036, 0.02, M(0.182, 1.134, q * 0.07, 0, q * -0.2, Math.PI / 2 + 0.12), 3)), ...tooth(0.21, 0.74, 0, 0.13, 9, 1), drum(0.045, 0.055, 0.5, M(-0.24, 0.86, 0.13), 2), drum(0.045, 0.055, 0.4, M(-0.24, 0.81, -0.13), 2), ring(0.052, 0.016, M(-0.24, 1.1, 0.13, Math.PI / 2, 0, 0), 1), ring(0.052, 0.016, M(-0.24, 1.0, -0.13, Math.PI / 2, 0, 0), 1), ball(0.036, -0.24, 1.12, 0.13, 3), ring(0.2, 0.026, M(0, 0.48, 0, Math.PI / 2, 0, 0), 2), pole(V(0.12, 0.2, 0.36), V(0.19, 1.2, 0.36), 0.03), drum(0.075, 0.05, 0.1, M(0.198, 1.23, 0.36), 1), box(0.05, 0.16, 0.045, M(0.2, 1.33, 0.415), 1), box(0.05, 0.16, 0.045, M(0.2, 1.33, 0.305), 1), pole(V(-0.2, 0.62, 0.2), V(0.08, 0.86, 0.24), 0.018)]; },
  mat: [[0.07, 0.042, 0.032], [0.29, 0.17, 0.115], [1, 0.66, 0.26], [0.066, 0.064, 0.07], 0.42], best: 'rkn',
  lines: ['They\'ve sent us a timetable, sir. We\'re beaten at a quarter to.', 'The ground\'s gone up. I was on it.', 'Every one of them\'s in step. It gets into your teeth.', 'They stopped for lunch. They all stopped with the same foot in the air.', 'We blew up the bridge. They had a spare. It was on the plan.', 'It\'s ten to, and Harris has been captured. He was down for ten to.', 'We tried doing nothing. That had them worried.', 'They\'ve got a machine for charging. It says "Choo".', 'I turned a red wheel. I\'m sorry. I\'m ever so sorry.', 'We\'re under a city, sir. It\'s about to sit down.', 'There\'s a man in the wall. He\'s mending our cannon. We didn\'t ask.', 'They can\'t manage anything that\'s a surprise. Venn just walked in backwards.', 'The left flank\'s dripping.', 'We\'ve got a gauge now. It says that we\'re nervous.', 'We were late, and so we missed them, and so we won.', 'It\'s tilting. The guns have all rolled down to one end. So have I.', 'They\'re putting it down as "weather".', 'It\'s the big one, sir. It\'s got its own legs.', 'It\'s steam. You can\'t hit it. You can hit what\'s in it, only it hits you first.', 'She\'s up top, with a pencil behind her ear. She says that there\'s nothing on the plan after this.'],
};
const AIR = { n: 46, tones: ['#f4efe6', '#ffab4d', '#ffe19a'], born(p, w, h, first, rnd) { p.w = w; p.h = h; p.hot = rnd(0, 1) < 0.5; p.x = rnd(0, 1) * w; p.y = (p.hot ? rnd(0.35, 0.95) : rnd(0.3, 1.02)) * h; p.t = first ? rnd(0, 4) : 0; p.life = p.hot ? rnd(0.7, 1.6) : rnd(3.5, 6.5); p.vx = p.hot ? rnd(-70, 70) : rnd(-4, 8); p.vy = p.hot ? rnd(-120, -40) : rnd(-26, -13); p.r = rnd(4, 9); }, move(p, dt, wind, u) { if (p.hot) p.vy += 190 * dt; p.x += (p.vx + (p.hot ? 0 : wind * 7)) * u * dt; p.y += p.vy * u * dt; }, draw(g, p, u) { const q = p.t / p.life; if (q >= 1) return; if (p.hot) { g.fillStyle = q < 0.5 ? '#ffe19a' : '#ffab4d'; g.strokeStyle = g.fillStyle; g.globalAlpha = (1 - q) * 0.9; g.lineWidth = 1.4 * u; g.beginPath(); g.moveTo(p.x, p.y); g.lineTo(p.x - p.vx * 0.045 * u, p.y - p.vy * 0.045 * u); g.stroke(); } else { g.fillStyle = '#f4efe6'; g.globalAlpha = 0.2 * Math.sin(q * Math.PI) * p.z; g.beginPath(); g.arc(p.x, p.y, (p.r + q * 13) * u, 0, 6.3); g.arc(p.x + 7 * u, p.y - 5 * u, (p.r * 0.7 + q * 9) * u, 0, 6.3); g.fill(); } } }; // steam, where it's meant to be; and sparks, where it isn't
const call = (tone, k) => { [0, 0.5, 1, 1.5, 2, 2.5].forEach((d, i) => { tone({ freq: i % 2 ? 66 : 82, dur: 0.2, type: 'triangle', gain: 0.042, delay: d, slide: 0.7 }); tone({ freq: 1700, dur: 0.24, noise: true, gain: 0.014, delay: d + 0.14, slide: 0.5 }); }); if (k > 0.3) [587, 740, 880].forEach((q) => tone({ freq: q, dur: 1.1, type: 'triangle', gain: 0.009, delay: 3.1, slide: 1.02 })); if (k > 0.6) { tone({ freq: 48, dur: 2.6, type: 'sawtooth', gain: 0.018, delay: 3.6, slide: 1.7 }); tone({ freq: 2600, dur: 2, noise: true, gain: 0.012, delay: 3.8, slide: 0.6 }); } if (k > 0.8) { [587, 698, 830].forEach((q) => tone({ freq: q, dur: 0.8, type: 'triangle', gain: 0.008, delay: 6.4, slide: 0.86 })); [7.4, 8.1].forEach((d) => tone({ freq: 1250, dur: 0.07, type: 'sine', gain: 0.02, delay: d, slide: 1.8 })); } }; // six strokes and the whistle; up she goes; then the wrong whistle; and a drip
const LAND = { name: 'Copperline', queen: 'Queen Juno Marsh, the Engineer', worlds: WORLDS, places: PLACES, seat: thelift, seatW: 116, home: 'The Lift', kind: 'copperline', props: PROPS, horizon: HORIZON, beyond, war: WAR, air: AIR, call };

return { LAND, STORY: COPPERLINE };
})();

export const LAND43 = (() => {
// The forty-third land: Salt Meriden, where the sea went out and they're waiting for it. King Yusuf, a very good fleet, and a plan that he isn't proud of.

const SALT = ['#f7f1e4', '#e3d8c6', '#c2b3a4', '#8f8080'], HULL = [['#2f7fa6', '#205a7c', '#153d57'], ['#d4604a', '#9c4035', '#692b29'], ['#e2b04a', '#a97a2c', '#74521f']], SKY = ['#6fb6cf', '#b5dbd9', '#f4ecd4'], DUSK = ['#6a5a8c', '#d58a86', '#f6cf9c'], WOOD = ['#a98768', '#7a5c48', '#503b32'], NET = '#7f9a94', CREAM = '#f7eed8', INK = '#1a1f2a', NAVY = ['#2b4a73', '#1c3353'];
const YUSUF = { skin: 4, hair: 'short', tint: 'white', old: 1, beard: 'short', head: ['cap', NAVY, HULL[2]], chest: ['shirt', [CREAM, SALT[2]], NAVY] };
const LAYLA = { skin: 3, hair: 'braid', tint: 'black', young: 1, soft: 1, head: ['straw', HULL[2], HULL[1]], chest: ['shirt', HULL[0], SALT] };
const GRAN43 = { skin: 4, hair: 'bun', tint: 'white', old: 1, soft: 1, chest: ['shirt', HULL[1], SALT] };

const cracks = (w, y, h, seed = 3) => { const R = rng(seed + 60); R(); let d = ''; for (let r = 0; r < 5; r++) { const yy = y + (h * r * r) / 18 + 5; d += `M-4 ${yy}`; for (let x = 10; x < w + 30; x += 26 + r * 7) d += `L${x + R() * 12} ${yy + (R() - 0.5) * (3 + r * 2.5)}`; if (r < 4) for (let x = 10 + R() * 20; x < w; x += 30 + r * 10) d += `M${x} ${yy}L${x + (x - w / 2) * 0.06 + (R() - 0.5) * 9} ${y + (h * (r + 1) * (r + 1)) / 18 + 5}`; } return l(d, SALT[2], 1.5, 0.8); };
const flat43 = (w, h, seed = 3, sky = SKY, y = 0.6) => bands(w, h * y + 8, sky, seed) + f(`M-4 ${h * y}H${w + 4}V${h + 4}H-4Z`, SALT[1]) + l(`M-4 ${h * y}H${w + 4}`, '#fff', 2.4, 0.8) + f(`M-4 ${h * (y + 0.13)}H${w + 4}V${h + 4}H-4Z`, SALT[0], 0.75) + cracks(w, h * y + 2, h * (1 - y), seed);
/** One boat, on two runners, on dry land. */
const boat = (x, y, s, i = 0, o = {}) => { const c = HULL[i % 3]; return at(x, y, s, l('M-34 0H40M-24 -2V-9M26 -2V-9', WOOD[2], 3) + f('M-42 -26Q-34 -14 0 -14Q30 -14 46 -30L36 -9Q0 -4 -32 -9Z', c[0]) + f('M-38 -18Q0 -8 41 -20L36 -9Q0 -4 -32 -9Z', c[1]) + l('M-42 -26Q-34 -16 0 -16Q30 -16 46 -30', CREAM, 2.4) + dot(37, -21, 2.6, CREAM) + dot(37.6, -21, 1.2, INK) + l('M2 -16V-76', WOOD[1], 3) + (o.furl ? l('M2 -72L30 -34', WOOD[2], 3) + f('M4 -70L32 -34L27 -32L3 -64Z', CREAM) : f('M5 -74Q36 -52 34 -24H5Z', o.sail || CREAM) + f('M5 -40Q24 -40 35 -38L34 -24H5Z', c[0], 0.85) + f('M-1 -70Q-26 -46 -24 -24H-1Z', SALT[1])) + f('M2 -76L16 -81L2 -86Z', c[1]), ` rotate(${o.r || 0})${o.flip ? ' scale(-1 1)' : ''}`); };
const net = (x, y, w, h) => { const n = Math.round(w / 12), m = Math.round(h / 11); let d = ''; for (let i = 0; i <= n; i++) d += `M${x + i * (w / n)} ${y}Q${x + i * (w / n) + 5} ${y + h / 2} ${x + i * (w / n)} ${y + h + Math.sin((i / n) * Math.PI) * 9}`; for (let j = 0; j <= m; j++) d += `M${x} ${y + j * (h / m)}Q${x + w / 2} ${y + j * (h / m) + 11} ${x + w} ${y + j * (h / m)}`; return l(d, NET, 1.2); };
const cabin43 = (w, seed = 4, night) => box(0, 0, w, 204, WOOD[1]) + l([26, 52, 78, 104, 130, 156].map((y) => `M0 ${y}H${w}`).join(''), WOOD[2], 1.6) + Array.from({ length: Math.max(1, Math.round(w / 150)) }, (_, i, a) => { const x = (i + 0.5) * (w / Math.max(1, Math.round(w / 150))) + (w < 200 ? 42 : 0); return dot(x, 62, 26, HULL[2][0]) + dot(x, 62, 20.5, night ? '#20304f' : SKY[1]) + `<path d="M${x - 19.500} ${68}A20.500 20.500 0 0 0 ${x + 19.500} 68Z" fill="${night ? '#5e6480' : SALT[0]}"/>`; }).join('') + net(-4, -4, w * 0.36, 44) + dot(w * 0.1, 42, 4, HULL[1][0]) + dot(w * 0.26, 45, 4, HULL[2][0]) + box(0, 168, w, 36, WOOD[2]) + (night ? glow(w * 0.3, 100, 80, '#ffd98a', 0.14) : '');
const crew = (x, y, s, i = 0, o = {}) => man(x, y, s, { skin: ['#7a4c34', '#a5704c', '#66412e', '#b57d55'][i % 4], c: [HULL[0], HULL[1], [CREAM, SALT[2]], NAVY][i % 4], legs: [NAVY[1], WOOD[2], NAVY[0], WOOD[1]][i % 4], hair: INK, hat: i % 2 ? undefined : f('M-19 -46Q0 -52 19 -46Q12 -49 9 -56Q0 -61 -9 -56Q-12 -49 -19 -46Z', HULL[2][0]) + l('M-9 -52Q0 -55 9 -52', HULL[1][0], 2.2), ...o });
const fishb = (x, y, s, c = CREAM) => at(x, y, s, l('M-20 0H20M-12 -7V7M-5 -9V9M2 -9V9M9 -7V7', c, 2.6) + f('M16 0L30 -10V10Z', c) + f('M-16 -9Q-30 -8 -34 0Q-30 8 -16 9Z', c) + dot(-25, -2, 1.9, INK));

/** The Fleet, laid up in a ring, with gangplanks. That's the palace. k = 0 … 1. */
function fleet(k = 1, lit = false) {
  const g = lit ? '#ffd98a' : '#2b3340', W = 26 + k * 70; let o = `<ellipse cx="0" cy="2" rx="${W + 12}" ry="8" fill="${SALT[0]}"/>` + l(`M${-W} 4L${-W * 0.5} 1L${-W * 0.2} 6L${W * 0.3} 1L${W * 0.7} 6L${W} 2`, SALT[2], 1.2);
  const ship = (x, y, s, i, big) => { const c = HULL[i % 3]; return at(x, y, s, l('M-30 0L-24 -13M30 0L24 -13M-14 1V-9M14 1V-9', WOOD[2], 3) + l(`M-13 -22V-${big ? 96 : 66}`, WOOD[1], 3) + (big ? l('M14 -22V-84', WOOD[1], 3) : '') + f(`M-10 -${big ? 92 : 62}Q${big ? 12 : 16} -${big ? 72 : 46} ${big ? 12 : 16} -34H-10Z`, CREAM) + f(`M-10 -${big ? 52 : 44}H${big ? 12 : 15}L${big ? 12 : 16} -34H-10Z`, c[0]) + (big ? f('M17 -80Q40 -60 40 -36H17Z', CREAM) + f('M17 -50Q30 -50 39 -47L40 -36H17Z', c[0]) : '') + f('M-42 -34Q-30 -24 0 -24Q28 -24 46 -38L38 -12Q0 -4 -32 -12Z', c[0]) + f('M-37 -22Q0 -12 42 -26L38 -12Q0 -4 -32 -12Z', c[1]) + l('M-42 -34Q-30 -26 0 -26Q28 -26 46 -38', CREAM, 2.4) + [-20, -6, 8, 22].map((q) => dot(q, -18, 3, HULL[2][0]) + dot(q, -18, 2, g)).join('') + dot(38, -29, 2.4, CREAM) + dot(38.6, -29, 1.1, INK) + (big ? box(-36, -46, 16, 14, WOOD[0]) + box(-36, -49, 16, 4, c[1]) + box(-31, -43, 6, 6, g) : '')); };
  if (k > 0.8) o += ship(-W * 0.88, -7, 0.44, 2) + ship(W * 0.88, -7, 0.44, 1);
  if (k > 0.55) o += ship(-W * 0.5, -8, 0.58, 1) + ship(W * 0.52, -8, 0.58, 2);
  o += ship(0, -5, 0.52 + k * 0.5, 0, 1);
  const T = 0.52 + k * 0.5, ty = -5 - 96 * T;
  o += l(`M${-13 * T} ${ty}v-6`, WOOD[1], 2) + (k > 0.55 ? f(`M${-13 * T} ${ty - 6}q-15 -5 -30 1v20q15 -6 30 0Z`, NAVY[0]) + fishb(-13 * T - 15, ty + 4, 0.38) : f(`M${-13 * T} ${ty - 6}l12 4l-12 4Z`, HULL[1][0]));
  if (k > 0.25) o += ship(-W * 0.62, 3, 0.4 + k * 0.1, 2) + ship(W * 0.6, 3, 0.4 + k * 0.1, 1);
  if (k > 0.4) o += l(`M${-W * 0.5} -8L${-30 * T} -13M${W * 0.5} -8L${32 * T} -13`, WOOD[0], 3) + l(`M${-13 * T} ${ty + 6}L${-W * 0.66} -28M${14 * T} ${-5 - 82 * T}L${W * 0.66} -26`, WOOD[2], 0.9) + [0.25, 0.45, 0.65, 0.85].map((q, i) => { const mix = (a, b) => a + (b - a) * q; return f(`M${mix(-13 * T, -W * 0.66)} ${mix(ty + 6, -28) + 1}l-5 1l3 8Z`, HULL[i % 3][0]) + f(`M${mix(14 * T, W * 0.66)} ${mix(-5 - 82 * T, -26) + 1}l5 1l-3 8Z`, HULL[(i + 1) % 3][0]); }).join('');
  o += l(`M-4 6L${6} ${-12 * T}`, WOOD[0], 4) + l('M-3 4l5 -1M-1 1l5 -1M1 -2l5 -1', WOOD[2], 1.2);
  return at(0, 0, 0.97, o);
}

const MERIDEN = (panel) => {
  const W = 360, H = 200, h2 = 172, wide = (...p) => panel(W, ...p), half = (...p) => panel(h2, ...p);
  const yusuf = (x, y, s, o = {}) => man(x, y, s, { skin: '#7a4c34', c: [CREAM, SALT[2]], legs: NAVY[1], hair: '#e8e4da', beard: '#e8e4da', hat: f('M-12 -45Q-12 -58 0 -58Q12 -58 12 -45Q0 -49 -12 -45Z', NAVY[0]) + f('M6 -48L19 -45L12 -42Z', NAVY[1]), ...o });
  const DAWN = ['#7f9fc4', '#e6b9a8', '#fbe9c4'];
  return [
    { id: '43-open', at: 42001, title: 'Salt Meriden', opening: true, page: [
      { cap: 'It was the flattest place that he\'d ever seen. It was white, and it was cracked all over like an old plate. There was a fishing fleet on it. There were two hundred boats, with all of their sails up, and the nets out over the side. There wasn\'t a drop of water in any direction.', draw: () => wide(flat43(W, H, 3), boat(66, 132, 0.42, 1), boat(118, 130, 0.36, 2), boat(330, 134, 0.46, 1), at(222, 146, 0.86, fleet(1)), net(24, 150, 60, 30), king(136, 192, 1.55)) },
      { half: 1, say: 'Morning. Mind the waves.', who: 'King Yusuf', draw: () => half(flat43(h2, H, 4), face(YUSUF, 8, 32, 156)) },
      { half: 1, say: 'Are they biting?', who: 'Bram, after a moment', draw: () => half(flat43(h2, H, 5), bust(11, 'think', 8, 30, 156)) },
      { half: 1, say: 'Not today.', who: 'King Yusuf', draw: () => half(flat43(h2, H, 6), face(YUSUF, 8, 32, 156, 1)) }] },
    { id: '43-out', at: 42200, title: 'Every morning', page: [
      { cap: 'They went out every morning at five. They cast off, and they rowed, and somebody blew the horn in case of fog. They let down the nets. They hauled them in. They looked at what was in them, very carefully, and they wrote it down in a book. Then they had a sandwich.', draw: () => wide(flat43(W, H, 11, DAWN), boat(74, 174, 1.35, 0), boat(190, 158, 0.95, 1), boat(290, 178, 1.4, 2, { flip: 1 }), crew(58, 158, 0.95, 0, { legs: 'none', arm: [18, -30], hold: l('M-10 -14L20 34', WOOD[0], 3) }), crew(300, 160, 0.95, 1, { legs: 'none', flip: 1, arm: [18, -36] }), net(246, 150, 30, 34)) },
      { half: 1, cap: 'The page said, "Nothing." The one before it said, "Nothing." There were six hundred books, two for every year. Somebody, in about the second one, had put, "One boot. Threw it back."', draw: () => half(box(0, 0, h2, H, WOOD[0]), at(86, 100, 1, box(-66, -78, 132, 156, WOOD[2]) + box(-60, -72, 120, 146, CREAM) + ['Mon.  Nothing.', 'Tues.  Nothing.', 'Weds.  One boot.', '     Threw it back.', 'Thurs.  Nothing.', 'Fri.  Nothing. Hot.'].map((t, i) => `<text x="-50" y="${-46 + i * 22}" font-size="13" fill="${INK}" font-family="Georgia, serif" font-style="italic">${t}</text>`).join(''), ' rotate(-3)')) },
      { half: 1, say: 'How long has it been gone?', who: 'Bram', draw: () => half(flat43(h2, H, 13, DAWN), bust(11, 'think', 8, 30, 156)) },
      { half: 1, say: 'Three hundred years, come April. It went out in the evening. It was only the usual sort of going out. We thought nothing of it.', who: 'King Yusuf', draw: () => half(flat43(h2, H, 14, DAWN), face(YUSUF, 8, 32, 156)) }] },
    { id: '43-why', at: 42400, title: 'Boats', page: [
      { half: 1, say: 'My great-aunt says there isn\'t going to be a sea. She\'s still got to tar the boat, though. It\'s Tuesday.', who: 'Layla, bosun, fourteen', draw: () => half(flat43(h2, H, 21), face(LAYLA, 8, 32, 156)) },
      { cap: 'It shone, about noon. You\'d have sworn that it was there. It was blue, and it had got a sparkle on it, and it was just over that rise. Nobody ran. Bram noticed that they\'d all stopped what they were doing, and that they were all looking at their feet.', draw: () => wide(bands(W, 130, ['#8fc6d6', '#cfe6dc', '#f6eeda'], 22), box(-4, 104, 370, 20, '#5fb0c8') + l('M10 110h34M80 115h44M170 109h40M250 116h46M320 110h30', '#eafaf6', 2.4) + at(250, 106, 0.5, `<g opacity=".55">${boat(0, 0, 1, 0)}</g><g opacity=".3" transform="translate(0 2) scale(1 -.6)">${boat(0, 0, 1, 0)}</g>`), f('M-4 122H364V204H-4Z', SALT[1]) + cracks(W, 124, 80, 22), [44, 92, 140, 208, 262, 314].map((x, i) => crew(x, 190 - (i % 2) * 6, 1.45, i, { shut: 1, hold: i === 2 ? l('M0 20V-16', WOOD[1], 3) : undefined, arm: i === 2 ? [14, -22] : undefined })).join('')) },
      { half: 1, say: 'If it\'s not coming back, then why do you go out?', who: 'Bram', draw: () => half(flat43(h2, H, 23), bust(11, 'idle', 8, 30, 156)) },
      { half: 1, say: 'Somebody\'s got to tell it that we\'re still here.', who: 'King Yusuf', draw: () => half(flat43(h2, H, 24), face(YUSUF, 8, 32, 156, 1)) }] },
    { id: '43-second', at: 42600, title: 'The second plan', page: [
      { half: 1, cap: 'He asked Bram up for supper. It was a tin of fish. It had come from Tamarisk, and they had it on the good plates. The king kept on getting up, and shutting a drawer that was shut.', draw: () => half(cabin43(h2, 31, 1), box(-4, 132, 180, 8, WOOD[0]), yusuf(60, 134, 1.6, { legs: 'none' }), `<ellipse cx="112" cy="130" rx="26" ry="5" fill="${CREAM}"/>` + fishb(110, 126, 0.55, HULL[0][0]), box(0, 140, h2, 60, WOOD[2])) },
      { half: 1, say: 'What\'s in the drawer?', who: 'Bram', draw: () => half(cabin43(h2, 32, 1), bust(11, 'think', 8, 30, 156)) },
      { half: 1, say: 'I am. It\'s a thing that I did. Nobody knows. They\'d be so ashamed.', who: 'King Yusuf', draw: () => half(cabin43(h2, 33, 1), face({ ...YUSUF, eyes: 'tired' }, 8, 32, 156)) },
      { cap: 'It was a drawing, and it had been folded up very small. It was the same boats. But they hadn\'t got a keel, and the nets had been cut up, and there was a row of little green lines. It was all in pencil. At the bottom, he\'d put, "If it doesn\'t. Barley? Sheds."', draw: () => wide(box(0, 0, W, H, WOOD[2]), at(180, 100, 1, box(-140, -84, 280, 168, CREAM) + l('M-70 -84V84M0 -84V84M70 -84V84M-140 0H140', SALT[1], 2) + `<g fill="none" stroke="#6b6470" stroke-width="2.200" stroke-linecap="round" stroke-linejoin="round"><path d="M-120 20V-16Q-86 -50 -52 -16V20ZM-98 20V0H-76V20M-30 20V-16Q4 -50 38 -16V20ZM-8 20V0H14V20M60 20V-16Q94 -50 128 -16V20ZM82 20V0H104V20M4 -34V-58M94 -34V-58"/></g>` + l(Array.from({ length: 26 }, (_, i) => `M${-124 + i * 9.6} 52v-9m0 3l-3 -3m3 3l3 -3`).join(''), '#6f9a5c', 1.6) + serif('If it doesn\u2019t. Barley? Sheds.', 0, 74, 15, '#6b6470', ' font-style="italic"'), ' rotate(-2)')) }] },
    { id: '43-drawer', at: 42800, title: 'Everybody\'s drawer', page: [
      { half: 1, say: 'If I show it to them, then it\'s over. It\'s me saying that it\'s not coming.', who: 'King Yusuf', draw: () => half(cabin43(h2, 41, 1), face({ ...YUSUF, eyes: 'tired' }, 8, 32, 156, 1)) },
      { half: 1, cap: 'There was a cough. It was his great-aunt. She\'d come about the plates. She\'d got a piece of paper out of her apron, and it had been folded up very small.', draw: () => half(cabin43(h2, 42, 1), face(GRAN43, 8, 32, 156), at(34, 166, 1, box(-20, -16, 40, 32, CREAM) + l('M-7 -16V16M7 -16V16M-20 0H20', SALT[2], 1.4), ' rotate(-12)')) },
      { cap: 'It went round the fleet before it was light. The bosun had got one. The cook had got three. They\'d all done them in pencil, and they\'d all put them in a drawer, and every last one of them had thought that they were the only one. There were goats, in the cook\'s.', draw: () => wide(flat43(W, H, 43, ['#26345c', '#5b5480', '#b98a94']), [28, 80, 132, 228, 280, 332].map((x, i) => crew(x, 192, 1.5, i, { arm: [14, -34], hold: at(6, -8, 1, box(-10, -13, 20, 24, CREAM) + l(['M-6 -6h12M-6 -1h9M-6 4h11', 'M-7 5V-3L0 -9L7 -3V5Z', 'M-6 4v-8m5 8v-8m5 8v-8'][i % 3], ['#6b6470', HULL[0][1], '#6f9a5c'][i % 3], 1.5)) })).join(''), yusuf(180, 194, 1.65, { arm: [16, -30], arm2: [-16, -30] })) },
      { half: 1, say: 'Goats?', who: 'King Yusuf', draw: () => half(flat43(h2, H, 44, DAWN), face({ ...YUSUF, eyes: 'wide' }, 8, 32, 156)) },
      { half: 1, say: 'They\'re very hardy, sir.', who: 'Layla', draw: () => half(flat43(h2, H, 45, DAWN), face(LAYLA, 8, 32, 156, 1)) }] },
    { id: '43-morning', at: 43000, title: 'Both', page: [
      { cap: 'They fought him under sail. They came down on him with the wind behind them, two hundred boats, going like anything, with the nets out. They\'d been practising for three hundred years. They caught eleven hundred men, a horse, and a boot, and it was much the best day that they\'d ever had.', draw: () => wide(flat43(W, H, 51), boat(70, 178, 1.3, 1, { r: -5 }), boat(170, 160, 0.95, 2, { r: -4 }), boat(296, 184, 1.45, 0, { r: -6 }), crew(280, 164, 0.95, 0, { legs: 'none', arm: [16, -44] }), at(212, 192, 1, [[-20, 0], [-4, 3], [12, -1]].map(([x, y]) => man(x, y, 0.72, { skin: '#d9a882', c: ['#a8453a', '#7b2d2a'], arm: [10, -44], arm2: [-10, -44] })).join('') + net(-38, -40, 68, 40)), l('M6 190h40M10 182h22M120 172h22M124 180h30M230 196h22', SALT[2], 2)) },
      { half: 1, say: 'And you wrote it down?', who: 'Bram', draw: () => half(flat43(h2, H, 52), bust(11, 'idle', 8, 30, 156)) },
      { half: 1, say: '"Eleven hundred. Threw them back."', who: 'King Yusuf', draw: () => half(flat43(h2, H, 53), face(YUSUF, 8, 32, 156)) },
      { cap: 'They put the barley in, on the north side, where there\'d used to be a river. They didn\'t cut up the boats. In the mornings half of them went out with the nets, and half of them went out with the hoes, and it didn\'t turn out to be two different things after all.', draw: () => wide(flat43(W, H, 54, DAWN), Array.from({ length: 3 }, (_, r) => Array.from({ length: 9 + r }, (_, i) => at(14 + i * (17 - r) + r * 2, 152 + r * 18, 0.7 + r * 0.22, l('M0 0V-14M0 -4L-5 -10M0 -4L5 -10M0 -9L-4 -14M0 -9L4 -14', '#6f9a5c', 2.2))).join('')).join(''), boat(270, 170, 1.15, 0), boat(334, 154, 0.7, 1), yusuf(186, 192, 1.6, { arm: [14, -20], hold: l('M-4 26L8 -30M4 -30h10', WOOD[1], 3) }), crew(114, 196, 1.45, 1, { arm: [14, -20], hold: l('M-4 26L8 -30', WOOD[1], 3) })) },
      { half: 1, cap: 'It was about a week after that when the bosun came up with something in her hand. It had been under the barley. It was only a bit of damp. She\'d brought it up in a teacup, and they all stood round it.', draw: () => half(box(0, 0, h2, H, SALT[0]), cracks(h2, 10, 190, 55), at(86, 104, 2.1, f('M-26 -12H20V4Q20 20 -3 20Q-26 20 -26 4Z', HULL[0][0]) + f('M8 -12H20V4Q20 20 -3 20Q10 12 8 -12Z', HULL[0][1]) + l('M20 -7q14 0 11 11q-4 6 -13 5', HULL[0][0], 3.6) + `<ellipse cx="-3" cy="-12" rx="23" ry="5" fill="${WOOD[1]}"/><ellipse cx="-1" cy="-11" rx="13" ry="2.600" fill="#8fd0dc"/>`), [[20, 20], [150, 16], [14, 184], [156, 188]].map(([x, y]) => f(`M${x - 16} ${y - 9}Q${x} ${y - 15} ${x + 16} ${y - 9}V${y + 9}Q${x} ${y + 14} ${x - 16} ${y + 9}Z`, WOOD[2])).join('')) },
      { move: 1, say: 'It was in the back of the first book, under the boot. The black pawn takes the pawn. He\'s left the side of the board, and he\'s got one step nearer to the end of it. You don\'t get to the sea by waiting, that\'s what he\'d say. You also want to keep the boat nice.', who: 'King Yusuf', draw: () => wide(flat43(W, H, 57), face(YUSUF, 6, 26, 142), sheet(262, 104, 170, 112, [], { r: -3 }), at(262, 104, 1, serif('21... axb3', 0, -6, 35, INK, ' font-weight="700"') + fishb(0, 28, 1, NAVY[0]), ' rotate(-3)')) }] },
  ];
};

const WORLDS = lights('meriden', [['#cdbca8', '#8f7f78'], ['#5b5c78', '#30344e']], [
  ['fiveoclock', false, [90, 116, 20, '#ffe7bd'], ['#7f9fc4', '#e2b6aa', '#fae6c4'], ['#b7a4a4', '#988a92'], ['#efe4d6', '#d6c7ba', '#b3a39d', '#81767a']],
  ['shine', false, [200, 38, 22, '#fffdf0'], ['#62b0cd', '#b0dade', '#f2eedc'], ['#bfbdb2', '#a19f9b'], ['#faf4e8', '#e6dccb', '#c6b8a9', '#968889']],
  ['supper', true, [300, 48, 13, '#fbf3dd'], ['#1b2546', '#444776', '#96788f'], ['#4b4a6c', '#373856'], ['#94899a', '#706880', '#4d4a65', '#2e2f47']],
  ['drawers', false, [260, 114, 26, '#ffc987'], ['#5d5488', '#cb8086', '#f6c78f'], ['#8d7288', '#6b5a74'], ['#e6c9b6', '#c5a69e', '#98828a', '#665c6e']],
  ['barley', false, [130, 42, 18, '#fffbe4'], ['#5ba7cb', '#a9d8d3', '#f6f0d2'], ['#9eb096', '#7f957f'], ['#eee8cc', '#c9cda4', '#97a680', '#66755f']],
]);
const slab = `<path d="M-17 0L-13 -7L2 -9L15 -5L18 0Z" fill="#f7f1e4"/><path d="M2 -9L15 -5L18 0H5Z" fill="#c2b3a4"/><path d="M-6 -8L-3 0" stroke="#c2b3a4" stroke-width="1.300"/>`;
const saltc = `<path d="M-13 0L-9 -15L-3 -7L1 -24L7 -9L11 -14L14 0Z" fill="#f7f1e4"/><path d="M1 -24L7 -9L11 -14L14 0H4Z" fill="#c2b3a4"/>`;
const boatp = `<path d="M-19 0H22M-13 -1V-5M14 -1V-5" stroke="#503b32" stroke-width="2"/><path d="M-24 -15Q-18 -8 0 -8Q17 -8 26 -17L20 -5Q0 -2 -18 -5Z" fill="#2f7fa6"/><path d="M-21 -10Q0 -5 23 -11L20 -5Q0 -2 -18 -5Z" fill="#205a7c"/><path d="M0 -9V-46" stroke="#7a5c48" stroke-width="2"/><path d="M2 -45Q21 -31 20 -14H2Z" fill="#f7eed8"/><path d="M2 -23Q14 -23 20 -21V-14H2Z" fill="#d4604a"/><path d="M-1 -41Q-15 -28 -14 -14H-1Z" fill="#e3d8c6"/>`;
const buoy = `<path d="M-9 0Q-10 -7 0 -8Q10 -7 9 0Z" fill="#d4604a"/><path d="M-5 -7L-2 -25H2L5 -7Z" fill="#f7eed8"/><path d="M-4 -13H4L3.300 -18H-3.300Z" fill="#d4604a"/><path d="M0 -25V-31" stroke="#503b32" stroke-width="1.600"/><circle cx="0" cy="-32" r="2.600" fill="#e2b04a"/><path d="M4 -8Q10 -7 9 0H4Z" fill="#9c4035"/>`;
const bones = `<path d="M-20 0Q-12 -10 6 -5M-13 -3L-16 -12M-7 -5L-9 -16M-1 -6L-2 -16M5 -5L6 -13" stroke="#f7f1e4" stroke-width="2.400" fill="none" stroke-linecap="round"/><path d="M6 0Q4 -11 13 -11Q23 -9 24 0Z" fill="#f7f1e4"/><path d="M15 -11Q23 -9 24 0H18Q19 -7 15 -11Z" fill="#c2b3a4"/><circle cx="14" cy="-6" r="2" fill="#503b32"/>`;
const barleyp = `<path d="M-8 0V-20M0 0V-26M8 0V-19" stroke="#8f9a58" stroke-width="1.800"/><path d="M-8 -28L-11 -21L-8 -15L-5 -21ZM0 -35L-3.500 -27L0 -20L3.500 -27ZM8 -27L5 -20L8 -14L11 -20Z" fill="#e2b04a"/><path d="M-8 -6l-5 -5M0 -8l5 -6M8 -5l5 -4" stroke="#8f9a58" stroke-width="1.500"/>`;
const PROPS = [[prop(18, slab), 20, 10, 11], [prop(14, saltc), 17, 26, 8], [prop(24, boatp), 28, 48, 5], [prop(10, buoy), 13, 36, 4], [prop(12, barleyp, 1), 15, 36, 3], [prop(22, bones), 24, 18, 3]];
const HORIZON = 'M-10 230V149H410V240H-10Z';
const beyond = (a, b) => `<path d="M-10 143H410V150H-10Z" fill="#5fb0c8" opacity=".55"/><path d="M20 146h30M90 148h42M180 145h36M260 148h44M350 146h34" stroke="#f2fffb" stroke-width="1.700" opacity=".7"/>${[[58, 1], [128, 0.7], [196, 0.55], [288, 0.85], [352, 0.6]].map(([x, s]) => `<g transform="translate(${x} 143) scale(${s})"><path d="M-18 -8Q0 -3 20 -9L15 0H-14Z" fill="${b}"/><path d="M0 -6V-34M2 -33Q17 -22 16 -9H2ZM-2 -30Q-13 -20 -12 -9H-2Z" fill="${b}" stroke="${b}" stroke-width="1.200"/></g><g transform="translate(${x} 151) scale(${s} ${-s * 0.6})" opacity=".35"><path d="M-18 -8Q0 -3 20 -9L15 0H-14Z" fill="${b}"/><path d="M2 -33Q17 -22 16 -9H2ZM-2 -30Q-13 -20 -12 -9H-2Z" fill="${b}"/></g>`).join('')}<path d="M-10 172L40 170L62 184L120 176L170 188L230 174L290 186L340 176L410 184M62 184L54 204M170 188L176 204M290 186L298 204M40 170L52 154M120 176L128 158M230 174L224 156M340 176L334 158" stroke="${b}" stroke-width="1.300" fill="none" opacity=".4"/>`;
const PLACES = places(`
Old Plate | Don't drop it.
Mind the Waves | Whoops.
Are They Biting? | It's polite to ask.
Two Hundred Sail | They keep them ever so nice.
Five in the Morning | It's sea air. It's what there is of it.
Cast Off | You've got to untie it. It's the done thing.
The Morning Horn | It's in case of fog.
Fog | It's only somebody shaking out a flour sack.
Row | You get very good arms.
Net Mender | There's never been a hole in it. She likes to look.
Lunch at the Rail | Not over the side! You'll have the gulls.
Gull | He's come four hundred miles. He's furious.
Book Six Hundred and Two | "Nothing. Bit breezy."
Boot | They'd thrown it back.
Lobster Pot | There's a man in it. He's having a think.
Come April | They do a cake.
The Usual Sort of Going Out | It took its hat, somebody said.
Low Tide Mark | It's this line.
High Tide Mark | It's up there. It's on the church.
Drowned Bell | It's quite dry. It still rings as if it's under something.
Mermaid | She's off a bow. She's got very good at crosswords.
Lighthouse | He lights it. You would.
Tuesday Is Tar | Mind your sleeve.
About Noon | Don't look at it.
Just Over That Rise | It never has been yet.
Looking at Their Feet | It'll be gone in an hour. It's easier.
We're Still Here | They say it at the end of the day, quite loudly.
Swimming Lesson | She's on the bench. She's doing the arms.
A Tin of Fish | It's from Tamarisk. It's for best.
A Drawer That's Shut | He's just checking.
Very Small | It's been folded eleven times.
Barley? | It's got a question mark on it.
The Cook's Got Three | There's one with a windmill.
You As Well? | They'd been sitting next to each other since school.
Goats | They're very hardy.
Pencil | It's the same pencil. They'd all borrowed it.
Out Before It's Light | Nobody wanted to be the last to say.
With the Wind Behind You | Hold tight. HOLD TIGHT.
Eleven Hundred and a Horse | It's a record.
Threw Them Back | They'd been under size.
Where the River Was | It remembers. The barley's come up in a bend.
Hoe | It's an oar. It goes in the same.
Scarecrow | It's an admiral.
Half and Half | They swap round on a Sunday.
A Bit of Damp | It's only a bit.
Teacup | Come and look. Don't jog it.
Two Teacups | They've had to get the saucer out.
Mussel | It's shut. There's somebody in.
Our Puddle | Nobody walked in it. They walked round it, the whole lot, in a line.
The Fleet | It's a bit wet round the keel. Nobody's said anything. They're all smiling.`);

const fsh = (skin, c) => f('M-16 -32L-14 -78Q0 -86 14 -78L18 -32Q0 -26 -16 -32Z', c[0]) + f('M4 -83Q11 -81 14 -78L18 -32Q12 -28 7 -29Z', c[1]) + l('M-15 -42Q0 -36 18 -42', WOOD[1], 4) + dot(2, -94, 11, skin) + dot(8, -95, 1.5, INK) + f('M-9 -96Q-10 -106 2 -107Q14 -106 13 -96Q2 -101 -9 -96Z', INK) + f('M-20 -100Q2 -109 24 -100Q15 -103 12 -112Q2 -118 -8 -112Q-11 -103 -20 -100Z', HULL[2][0]) + f('M12 -112Q15 -103 24 -100Q12 -105 4 -105Q8 -112 5 -116Q9 -115 12 -112Z', HULL[2][1]) + l('M-8 -106Q2 -110 12 -106', HULL[1][0], 3);
const WAR = {
  army: {
    foot: { gait: 'march', body: fsh('#7a4c34', HULL[0]) + l('M12 -70L34 -84', HULL[0][1], 7) + dot(36, -85, 4.4, '#7a4c34') + l('M36 -86Q52 -112 78 -96M36 -86Q60 -92 84 -70M36 -86Q56 -72 76 -46M78 -96Q90 -84 84 -70Q86 -56 76 -46M52 -101Q66 -84 56 -66M64 -103Q80 -82 66 -56M44 -96Q52 -86 47 -76', SALT[3], 1.8) + [[78, -96], [84, -70], [76, -46], [86, -84], [82, -57]].map(([x, y]) => dot(x, y, 2.8, HULL[1][0])).join('') + l('M-12 -70L-24 -50', HULL[0][1], 7) + l('M-25 -12V-96', WOOD[1], 3) + l('M-31 -96V-106M-25 -96V-110M-19 -96V-106M-31 -96H-19', '#cfd6d6', 2.6), legs: [[-6, -34, 34, 9, NAVY[1]], [8, -34, 34, 9, INK]] },
    second: { gait: 'run', body: boat(0, -2, 1.12, 1, { flip: 0 }) + at(-20, -20, 0.62, fsh('#a5704c', HULL[2])), legs: [] },
    flag: (s) => l('M0 0V-150', WOOD[2], 3.4) + f(`M0 -150Q24 ${-157 - s * 4} 58 ${-149 + s * 3}V${-101 + s * 3}Q24 ${-109 - s * 3} 0 -102Z`, NAVY[0]) + fishb(30, -127 - s, 0.72), dust: '#f7f1e4' },
  stone: ({ pawn, ring, ball, box, part, drum, M, V, pole }) => { const o = [pawn(), drum(0.28, 0.3, 0.022, M(-0.01, 1.13, 0, 0, 0, 0.1), 2), drum(0.13, 0.19, 0.12, M(-0.02, 1.2, 0, 0, 0, 0.1), 2, 0), ring(0.185, 0.018, M(-0.01, 1.155, 0, Math.PI / 2, 0.1, 0), 1), ring(0.2, 0.028, M(0, 0.48, 0, Math.PI / 2, 0, 0), 2), pole(V(0.1, 0.1, 0.36), V(0.19, 1.36, 0.36), 0.024)]; [-0.075, 0, 0.075].forEach((z) => o.push(pole(V(0.19, 1.36, 0.36 + z), V(0.21, 1.6, 0.36 + z), 0.013), drum(0.001, 0.024, 0.06, M(0.213, 1.62, 0.36 + z, 0, 0, -0.08), 3))); o.push(pole(V(0.19, 1.36, 0.28), V(0.19, 1.36, 0.44), 0.016)); const P = (i, j) => { const a = -1.15 + i * 0.36, r = 0.23 + j * 0.055; return V(Math.cos(a) * r + 0.02, 0.92 - j * 0.15, Math.sin(a) * r - 0.02); }; for (let i = 0; i < 6; i++) for (let j = 0; j < 4; j++) { if (j < 3) o.push(pole(P(i, j), P(i, j + 1), 0.011)); if (i < 5) o.push(pole(P(i, j), P(i + 1, j), 0.011)); } for (let i = 0; i < 6; i++) { const q = P(i, 3); o.push(ball(0.03, q.x, q.y, q.z, 3)); } return o; },
  mat: [[0.07, 0.068, 0.074], [0.29, 0.275, 0.285], [0.5, 0.86, 1], [0.088, 0.086, 0.094], 0.78], best: 'bpk',
  lines: ['There\'s a fleet coming, sir. No. No, there\'s no water. It\'s just coming.', 'We\'ve been rammed. In a field.', 'They shouted "Man overboard", and six of them jumped in after him.', 'I\'ve been caught, sir. They measured me, and they threw me back.', 'It\'s the sea! It\'s over there! Oh. No.', 'Don\'t tell them it\'s dry. We did, and they went ever so quiet.', 'We\'ve got sunburn under our chins.', 'Harris is on a boat. He\'s being seasick.', 'You can\'t hide here. I tried lying down, and somebody dropped an anchor on me.', 'They\'ve all stopped to write something in a book.', 'Venn fell in. I threw him a rope. I don\'t know why I did that.', 'There\'s one of them up the mast, with a glass, looking for land.', 'They\'re doing thirty knots. I didn\'t know that you could, on a potato field.', 'Every one of them\'s got a bit of paper in his pocket. They\'re showing each other.', 'We\'ve taken two boats. We\'ve been told to wipe our feet.', 'Something splashed. Everyone\'s stopped. Nobody\'s moving. It was my canteen.', 'They cried over it, sir. I gave them the rest.', 'It\'s the whole fleet, in a ring. It\'s all planks. If you fall off one then you\'ve got to swim.', 'They\'re the old crew. They\'ve been on the same boat for fifty years. They know which bit you\'ll trip on.', 'He\'s on the bridge. He\'s got his good jumper on. He says that it\'s a lovely day for it.'],
};
const AIR = { n: 54, tones: ['#ffffff', '#cdeef4'], born(p, w, h, first, rnd) { p.w = w; p.h = h; p.shim = rnd(0, 1) < 0.5; p.x = rnd(0, 1) * w; p.y = (p.shim ? rnd(0.235, 0.3) : rnd(0.34, 1)) * h; p.a = rnd(0, 6); p.len = rnd(16, 54); p.sp = rnd(0.5, 1.4); p.v = rnd(5, 17); p.life = 1e9; }, move(p, dt, wind, u) { p.a += dt * p.sp; p.x += (p.shim ? 2 : p.v + wind * 14) * u * dt; if (p.x > p.w + 40) p.x = -30; }, draw(g, p, u) { const q = 0.5 + 0.5 * Math.sin(p.a * 2); if (p.shim) { g.globalAlpha = 0.1 + 0.36 * q; g.lineWidth = 1.5 * u; g.beginPath(); g.moveTo(p.x - p.len * 0.5 * u * q, p.y + Math.sin(p.a) * 1.5 * u); g.lineTo(p.x + p.len * 0.5 * u * q, p.y + Math.sin(p.a) * 1.5 * u); g.stroke(); } else { g.globalAlpha = 0.5 * q * p.z; g.beginPath(); g.arc(p.x, p.y + Math.sin(p.a * 1.7) * 3 * u, 0.9 * u * p.z, 0, 6.3); g.fill(); } } }; // a sea that isn't there, about noon; and salt
const call = (tone, k) => { [[0, 0.5], [0.8, 0.7], [1.7, 0.4], [2.3, 0.6]].forEach(([d, n], i) => { tone({ freq: 210 + i * 24, dur: n, type: 'sawtooth', gain: 0.006, delay: d, slide: 1.25 }); tone({ freq: 860 + i * 60, dur: n * 0.8, noise: true, gain: 0.004, delay: d }); }); [0.3, 0.55, 1.4, 1.62, 2.6].forEach((d, i) => tone({ freq: 1760 + (i % 3) * 180, dur: 0.12, type: 'sine', gain: 0.008, delay: d })); if (k > 0.35) { tone({ freq: 98, dur: 1.9, type: 'sawtooth', gain: 0.016, delay: 3.2 }); tone({ freq: 147, dur: 1.9, type: 'triangle', gain: 0.012, delay: 3.2 }); } if (k > 0.8) { tone({ freq: 420, dur: 2.6, noise: true, gain: 0.01, delay: 5.8, slide: 0.5 }); tone({ freq: 700, dur: 0.1, type: 'sine', gain: 0.024, delay: 5.5, slide: 1.8 }); } }; // rigging, and a horn in case of fog; and, a very long way off, it might be nothing
const LAND = { name: 'Salt Meriden', queen: 'King Yusuf Meriden, Fisher of Nothing', worlds: WORLDS, places: PLACES, seat: fleet, seatW: 114, home: 'The Fleet', kind: 'meriden', props: PROPS, horizon: HORIZON, beyond, war: WAR, air: AIR, call };

return { LAND, STORY: MERIDEN };
})();

export const LAND44 = (() => {
// The forty-fourth land: Isle Calabas, a very good hotel for everybody's enemies. Queen Pilar, a guest book that goes back a long way, and somebody who paid with a chess move.

const PINK = ['#ee9a8b', '#cf6f6c', '#974854'], AWN = ['#f7ecd4', '#ddcba8'], LEAF = ['#5fae7d', '#328263', '#1f5b50', '#153c3c'], SEA = ['#3fb1b0', '#218089'], SKY = ['#4c5f8a', '#a77894', '#f0ad8f'], GOLD = ['#ecc062', '#b0822f'], INK = '#1c1a26', NIGHT = ['#1f2547', '#4a3c68', '#a3617a'], LAMP = '#ffe2a0', LIV = ['#2c6a63', '#1c4a4a'], WOOD = ['#a3694a', '#744634', '#4b2e29'], CREAM = '#fbf2dc';
const PILAR = { skin: 3, hair: 'updo', tint: 'black', brow: 'sly', chest: ['doublet', PINK, GOLD] };
const AUGUST = { skin: 1, hair: 'bald', tint: 'white', old: 1, beard: 'moustache', thin: 1, brow: 'hard', chest: ['doublet', LIV, GOLD] };
const LODGER = { skin: 2, hair: 'long', tint: 'fair', eyes: 'tired', head: ['coronet', GOLD, PINK], chest: ['shirt', ['#5e6470', '#434853'], AWN] };

const palm44 = (x, y, s, c = LEAF[2], t = WOOD[1], r = 0) => at(x, y, s, f('M-4 0Q8 -34 2 -74L6 -75Q14 -34 5 0Z', t) + [-168, -138, -105, -72, -40, -10].map((a, i) => `<g transform="translate(4 -75) rotate(${a})">${f('M0 0Q20 -13 44 3Q22 -2 0 0Z', i % 2 ? c : LEAF[1])}</g>`).join('') + dot(1, -71, 3.4, WOOD[0]) + dot(8, -70, 3.4, WOOD[2]), r ? ` rotate(${r})` : '');
const rain44 = (w, h, n, seed = 5) => { const R = rng(seed); R(); return l(Array.from({ length: n }, () => `M${(R() * w).toFixed(0)} ${(R() * h).toFixed(0)}v${(9 + R() * 8).toFixed(0)}`).join(''), '#fbe6d6', 1.3, 0.5); };
const shore = (w, h, seed = 3, sky = SKY, wet = 1) => bands(w, h * 0.62, sky, seed) + box(-4, h * 0.56, w + 8, h * 0.2, SEA[1]) + l([0.6, 0.66].map((q, i) => Array.from({ length: Math.ceil(w / 50) }, (_, j) => `M${j * 50 + i * 20} ${h * q}q7 -4 14 0t14 0`).join('')).join(''), SEA[0], 1.8) + f(`M-4 ${h * 0.72}Q${w * 0.3} ${h * 0.66} ${w * 0.6} ${h * 0.73}T${w + 4} ${h * 0.69}V${h + 4}H-4Z`, LEAF[1]) + f(`M-4 ${h * 0.84}Q${w * 0.4} ${h * 0.77} ${w + 4} ${h * 0.85}V${h + 4}H-4Z`, LEAF[2]) + (wet ? rain44(w, h, Math.round(w / 7), seed) : '');
/** The lobby: palms, keys, a fan that goes round. */
const lobby = (w, seed = 4, late) => { const c = late ? ['#6a4760', '#543850'] : [PINK[0], PINK[1]]; let o = box(0, 0, w, 204, c[0]); for (let x = 0; x < w; x += 24) o += box(x, 0, 12, 122, late ? '#744e68' : '#f3a899'); const n = Math.max(1, Math.round(w / 130)); for (let i = 0; i < n; i++) { const x = (i + 0.5) * (w / n) + (w < 200 ? -34 : 0); o += f(`M${x - 24} 122V44Q${x} 18 ${x + 24} 44V122Z`, AWN[0]) + f(`M${x - 20} 122V46Q${x} 24 ${x + 20} 46V122Z`, late ? NIGHT[0] : SEA[0]) + f(`M${x - 20} 122V92Q${x} 86 ${x + 20} 92V122Z`, late ? NIGHT[1] : LEAF[0]) + l(`M${x} 32V122`, AWN[0], 2.4); } return o + box(0, 122, w, 8, AWN[0]) + box(0, 130, w, 74, WOOD[1]) + Array.from({ length: Math.ceil(w / 34) }, (_, i) => box(i * 34 + 4, 138, 26, 54, WOOD[2], 0.55)).join('') + l(`M${w / 2} 0V10M${w / 2 - 42} 12H${w / 2 + 42}`, WOOD[2], 4) + (late ? glow(w / 2, 84, 90, LAMP, 0.16) : ''); };
const waiter = (x, y, s, o = {}) => at(x, y, s, man(0, 0, 1, { skin: ['#a5704c', '#c99068', '#7a4c34'][(o.i || 0) % 3], c: [CREAM, '#d8ccb4'], legs: INK, hair: INK, arm: [18, -44], ...o }) + f('M-5 -36L0 -33L5 -36V-30L0 -33L-5 -30Z', PINK[1]) + box(-8, -24, 16, 14, LIV[0]) + (o.flip ? at(-20, -46, 1, tray(o.i)) : at(20, -46, 1, tray(o.i))));
const tray = (i = 0) => `<ellipse cx="0" cy="0" rx="13" ry="3" fill="#d5dadb"/>` + ([f('M-5 -1V-13H4L2 -1Z', '#ffd98a') + f('M4 -13l3 -6M-5 -13h9', 'none') + dot(-1, -14, 2.4, PINK[1]), f('M-8 -1Q-8 -11 0 -12Q8 -11 8 -1Z', '#aab3b6') + dot(0, -13, 1.6, '#aab3b6'), l('M0 -1V-7', '#fff', 1.5) + f('M-6 -14H6L0 -6Z', '#a9e0d8')][(i || 0) % 3]);
const pine = (x, y, s) => at(x, y, s, f('M-10 0Q-13 -18 0 -24Q13 -18 10 0Q0 6 -10 0Z', GOLD[0]) + f('M3 -23Q13 -18 10 0Q6 3 2 3Q9 -10 3 -23Z', GOLD[1]) + l('M-9 -14L6 1M-4 -21L10 -7M9 -14L-6 1M4 -21L-10 -7', GOLD[1], 1.3) + f('M0 -22L-9 -34L-3 -31L-3 -41L1 -33L6 -40L5 -31L11 -33Z', LEAF[1]));
const key44 = (x, y, s, r = 0, c = GOLD) => at(x, y, s, `<circle cx="0" cy="0" r="8" fill="none" stroke="${c[0]}" stroke-width="4"/>` + l('M8 0H34M28 0V8M34 0V9', c[0], 4) + l('M9 2H34', c[1], 1.2), ` rotate(${r})`);
const book44 = (x, y, s, rows, r = 0) => at(x, y, s, f('M-84 -58Q-42 -68 0 -58Q42 -68 84 -58V58Q42 48 0 58Q-42 48 -84 58Z', PINK[2]) + f('M-79 -55Q-40 -64 0 -54V54Q-40 45 -79 54Z', CREAM) + f('M0 -54Q40 -64 79 -55V54Q40 45 0 54Z', AWN[0]) + l('M0 -54V54', AWN[1], 2) + rows, r ? ` rotate(${r})` : '');
const ink44 = (t, x, y, z = 9, c = INK) => `<text x="${x}" y="${y}" font-size="${z}" fill="${c}" font-family="Georgia, serif" font-style="italic">${t}</text>`;

/** The Open House. It's got a room for whoever you can't stand. k = 0 … 1. */
function openhouse(k = 1, lit = false) {
  const g = lit ? LAMP : '#3f4a63', fl = 1 + Math.round(k * 3), W = 20 + k * 46, F = 15; let o = `<ellipse cx="0" cy="3" rx="${W + 18}" ry="7" fill="${INK}" opacity=".28"/>`;
  const block = (x, w, n, c, y = 0) => { let b = box(x - w, y - n * F, w * 2, n * F, c[0]) + box(x + w * 0.5, y - n * F, w * 0.5, n * F, c[1]); const m = Math.max(2, Math.round(w / 6.4)); for (let r = 0; r < n; r++) { for (let i = 0; i < m; i++) { const q = x - w + (i + 0.5) * ((w * 2) / m); b += f(`M${q - 2.7} ${y - r * F - 2.5}v-7q2.700 -4 5.400 0v7Z`, (i * 3 + r * 5) % 7 === 2 ? '#3f4a63' : g) + (r && k > 0.4 ? box(q - 4.4, y - r * F - 2.5, 8.8, 1.5, AWN[0]) + l(`M${q - 4} ${y - r * F - 2.500}v-3M${q} ${y - r * F - 2.500}v-3M${q + 4} ${y - r * F - 2.500}v-3M${q - 4.300} ${y - r * F - 5.500}h8.600`, AWN[0], 0.7) : ''); } b += box(x - w - 1, y - (r + 1) * F - 0.6, w * 2 + 2, 1.8, AWN[0]); } return b; };
  if (k > 0.8) o += block(-W - 14, 13, 2, [AWN[0], AWN[1]]) + block(W + 14, 13, 2, [AWN[0], AWN[1]]) + [-1, 1].map((q) => f(`M${q * (W + 14) - 15} ${-2 * F}L${q * (W + 14)} ${-2 * F - 11}L${q * (W + 14) + 15} ${-2 * F}Z`, LEAF[1])).join('');
  o += block(0, W, fl, PINK);
  const Y = -fl * F;
  if (k > 0.25) o += [-1, 1].map((q) => block(q * (W - 9), 9, fl + 1, PINK) + f(`M${q * (W - 9) - 11} ${Y - F}Q${q * (W - 9) - 10} ${Y - F - 13} ${q * (W - 9)} ${Y - F - 16}Q${q * (W - 9) + 10} ${Y - F - 13} ${q * (W - 9) + 11} ${Y - F}Z`, LEAF[1]) + f(`M${q * (W - 9)} ${Y - F - 16}Q${q * (W - 9) + 10} ${Y - F - 13} ${q * (W - 9) + 11} ${Y - F}H${q * (W - 9) + 4}Q${q * (W - 9) + 4} ${Y - F - 11} ${q * (W - 9)} ${Y - F - 16}Z`, LEAF[2]) + l(`M${q * (W - 9)} ${Y - F - 16}v-5`, GOLD[0], 1.8)).join('');
  if (k > 0.55) { const w = W * 0.42; o += f(`M${-w} ${Y}Q${-w} ${Y - 17} 0 ${Y - 20}Q${w} ${Y - 17} ${w} ${Y}Z`, AWN[0]) + f(`M0 ${Y - 20}Q${w} ${Y - 17} ${w} ${Y}H${w * 0.4}Q${w * 0.3} ${Y - 14} 0 ${Y - 20}Z`, AWN[1]) + serif('OPEN', 0, Y - 4.5, 9.5, PINK[2], ' font-weight="700" letter-spacing="1.5"') + pine(0, Y - 20, 0.42); } else o += pine(0, Y - 1, 0.26 + k * 0.2);
  const w = 12 + k * 14; o += box(-w, -13, w * 2, 13, LIV[0]) + Array.from({ length: 6 }, (_, i) => f(`M${-w - 3 + i * ((w * 2 + 6) / 6)} -16h${(w * 2 + 6) / 6}l0 6q${-(w * 2 + 6) / 12} 4 ${-(w * 2 + 6) / 6} 0Z`, i % 2 ? AWN[0] : PINK[1])).join('') + box(-4, -9, 8, 9, g) + (k > 0.4 ? [-1, 1].map((q) => box(q * (w - 5) - 2.500, -9, 5, 9, g)).join('') : '');
  o += [0, 1, 2].map((i) => box(-w * 0.5 - 2 - i * 3, i * 2, w + 4 + i * 6, 2.2, i % 2 ? AWN[1] : AWN[0])).join('');
  if (k > 0.8) o += l(`M${-W + 9} ${Y - F - 21}v-22`, WOOD[2], 1.8) + f(`M${-W + 9} ${Y - F - 43}q-15 -5 -29 1v20q14 -6 29 0Z`, LIV[0]) + key44(-W - 12, Y - F - 33, 0.36, 0) + pine(-W + 1.500, Y - F - 27, 0.27);
  o += palm44(-W - (k > 0.8 ? 32 : 13), 5, 0.42 + k * 0.26) + palm44(W + (k > 0.8 ? 32 : 12), 6, 0.48 + k * 0.3, LEAF[2], WOOD[1], 0);
  return at(0, 0, 0.98, o);
}

const CALABAS = (panel) => {
  const W = 360, H = 200, h2 = 172, wide = (...p) => panel(W, ...p), half = (...p) => panel(h2, ...p);
  const pilar = (x, y, s, o = {}) => man(x, y, s, { skin: '#b57d55', c: PINK.slice(1), hair: INK, dress: 1, ...o });
  return [
    { id: '44-open', at: 43001, title: 'Isle Calabas', opening: true, page: [
      { cap: 'They landed in the rain, at night, with mud on their faces. It was warm rain. It was like being breathed on. They got up the beach on their stomachs, without a sound, and there was a man at the top of it with a tray.', draw: () => wide(shore(W, H, 3), at(236, 148, 0.92, openhouse(1, true)), palm44(20, 184, 1.1, LEAF[3], WOOD[2]), waiter(124, 186, 1.35, { i: 0 }), [36, 74].map((x) => at(x, 196, 1.2, f('M-20 0Q-16 -12 4 -12L8 0Z', '#7b2d2a') + dot(12, -9, 7, '#d9a882') + f('M5 -11Q12 -20 19 -11Z', '#6d747a'))).join('')) },
      { half: 1, say: 'Welcome to the Open House, sir. How many is it? I see. And will the horses want a bath?', who: 'August, head waiter', draw: () => half(shore(h2, H, 4), face(AUGUST, 8, 32, 156)) },
      { half: 1, say: 'This is an attack.', who: 'Bram, from the ground', draw: () => half(shore(h2, H, 5), bust(11, 'think', 8, 30, 156)) },
      { half: 1, say: 'Very good, sir. The attacks are on the first floor. You get the sea.', who: 'August', draw: () => half(shore(h2, H, 6), face(AUGUST, 8, 32, 156, 1)) }] },
    { id: '44-house', at: 43200, title: 'House rules', page: [
      { cap: 'It was an hotel for enemies. You came with yours, and they put you in rooms next door to one another, with a very thin wall. By the Wednesday you\'d heard him cough. By the Friday you\'d sent him round something for it. She\'d had whole wars leave by the front door, arm in arm.', draw: () => wide(box(0, 0, W, H, PINK[1]), [[12, 14], [128, 14], [244, 14], [12, 108], [128, 108], [244, 108]].map(([x, y], i) => box(x, y, 104, 80, i % 2 ? '#f3a899' : LIV[0]) + box(x, y + 74, 104, 6, AWN[0])).join(''), box(30, 60, 52, 14, AWN[0]) + box(30, 54, 16, 8, CREAM) + dot(42, 52, 6, '#c99068'), box(146, 60, 52, 14, AWN[0]) + dot(186, 52, 6, '#7a4c34') + box(180, 54, 16, 8, CREAM), l('M96 38l10 0M98 46l10 4M98 30l10 -4', CREAM, 2), waiter(296, 88, 1, { i: 1 }), man(44, 182, 1.05, { skin: '#c99068', c: LIV, hair: '#8c8b88', arm: [16, -30], hold: f('M-4 2h7v-9h-7Z', CREAM) }), man(156, 182, 1.05, { skin: '#7a4c34', c: ['#6a4760', '#543850'], hair: INK, flip: 1, arm: [14, -30] }), man(282, 182, 1.05, { skin: '#c99068', c: LIV, hair: '#8c8b88', arm: [16, -34] }), man(312, 182, 1.05, { skin: '#7a4c34', c: ['#6a4760', '#543850'], hair: INK, flip: 1, arm: [16, -34] })) },
      { half: 1, say: 'It\'s very hard to hate a person when you know what he has for breakfast. I\'ve known it done, mind you. But it was kippers.', who: 'Queen Pilar', draw: () => half(lobby(h2, 12), face(PILAR, 8, 32, 156)) },
      { half: 1, say: 'I haven\'t brought an enemy.', who: 'Bram', draw: () => half(lobby(h2, 13), bust(11, 'think', 8, 30, 156)) },
      { half: 1, say: 'No? Well, we\'ve got you a room. It\'s been booked for some time.', who: 'Queen Pilar', draw: () => half(lobby(h2, 14), face(PILAR, 8, 32, 156, 1)) }] },
    { id: '44-book', at: 43400, title: 'The guest book', page: [
      { cap: 'It was on the desk. It had got everybody in it. She turned back the pages. She went back a good long way, until they were brown. It said, "Bram, of Ashlar, King. One night. Sea view. Will want an early call." It was three hundred years old.', draw: () => wide(box(0, 0, W, H, WOOD[1]), l('M0 60H360M0 140H360', WOOD[2], 2), book44(180, 102, 1.62, ink44('The Duke of Hum. Two wks.', -72, -36, 6.4) + ink44('His brother. Room next door.', -72, -20, 6.4) + ink44('Both. Left together.', -72, -4, 6.4) + ink44('Bram, of Ashlar, King.', 7, -34, 6.9, PINK[2]) + ink44('One night. Sea view.', 7, -18, 6.9, PINK[2]) + ink44('Will want an early call.', 7, -2, 6.9, PINK[2]) + l('M10 14h50M10 24h40M-72 14h56M-72 24h48', AWN[1], 1.5), -2), key44(40, 168, 1.2, -20)) },
      { half: 1, say: 'I\'m only forty-one.', who: 'Bram', draw: () => half(lobby(h2, 22), bust(11, 'wow', 8, 30, 156)) },
      { half: 1, say: 'We do get people who book ahead. Somebody wrote it in. She\'d been here a week, and she said that he\'d be along. She said that somebody would be, sooner or later, and she might as well put him down as Bram. It was a name that she\'d heard in a kitchen.', who: 'Queen Pilar', draw: () => half(lobby(h2, 23), face(PILAR, 8, 32, 156)) },
      { half: 1, say: 'Who was she?', who: 'Bram', draw: () => half(lobby(h2, 24), bust(11, 'think', 8, 30, 156)) }] },
    { id: '44-ashlar', at: 43600, title: 'Room nine', page: [
      { half: 1, say: 'Well, she signed herself "Ashlar". But she wasn\'t. You can always tell. She\'d never carried her own bag.', who: 'Queen Pilar', draw: () => half(lobby(h2, 31, 1), face(PILAR, 8, 32, 156, 1)) },
      { cap: 'There was a picture in the back. Somebody had done it on a menu. It was a woman at a table by the window, by herself. She\'d got a crown on. She had a chessboard in front of her, and she was looking at the other chair.', draw: () => wide(box(0, 0, W, H, LIV[1]), at(180, 101, 1, box(-142, -90, 284, 180, CREAM) + box(-134, -82, 268, 164, AWN[0]) + box(-110, -74, 92, 88, '#cfe2d8') + l('M-64 -74V14M-110 -30H-18', '#8a7f74', 2) + l('M-100 6q8 -5 16 0t16 0M-56 6q8 -5 16 0', '#8a7f74', 1.6) + f('M-40 74V22H44V74H36V32H-32V74Z', '#8a7f74') + box(-24, 14, 52, 6, '#6b625a') + [-18, -6, 8, 20].map((x, i) => f(`M${x - 3.500} 14h7l-2 -8h-3Z`, i % 2 ? '#6b625a' : '#b8ab98') + dot(x, 4, 3, i % 2 ? '#6b625a' : '#b8ab98')).join('') + f('M58 74V-6Q60 -28 78 -30Q96 -28 98 -6V74Z', '#a4988a') + f('M80 -30Q96 -28 98 -6V74H86Q92 20 80 -30Z', '#857a6e') + dot(77, -42, 13, '#d9c3ae') + f('M63 -42Q62 -56 77 -57Q92 -56 91 -26Q84 -50 63 -42Z', '#9c8e7c') + f('M65 -54L62 -68L70 -61L77 -72L84 -61L92 -68L89 -54Z', GOLD[1]) + l('M60 6L36 16', '#a4988a', 7) + f('M-104 74V28H-68V74H-74V46H-98V74ZM-104 28V-6Q-86 -16 -68 -6V28Z', '#8a7f74'), ' rotate(-1.500)')) },
      { half: 1, say: 'That\'s a woman\'s crown.', who: 'Bram', draw: () => half(lobby(h2, 33, 1), bust(11, 'idle', 8, 30, 156)) },
      { half: 1, say: 'It\'s a High Queen\'s. We were never told. We didn\'t have the bad manners to notice.', who: 'Queen Pilar', draw: () => half(lobby(h2, 34, 1), face({ ...PILAR, brow: undefined }, 8, 32, 156)) }] },
    { id: '44-stopped', at: 43800, title: 'What she said', page: [
      { cap: 'She\'d laid the table for two, every night. On the last one she had some wine. She told the night porter that she used to win at everything. She said that there was a game, once, and that it wasn\'t going very well, and so she\'d stopped it. She\'d just said, stop, and everybody stopped. That was the worst thing about being her.', draw: () => wide(lobby(W, 41, 1), at(178, 192, 1.5, f('M-46 -34Q0 -40 46 -34L52 0H-52Z', CREAM) + f('M20 -36L46 -34L52 0H26Z', AWN[1]) + box(-3, -52, 6, 14, CREAM) + f('M0 -54Q-5 -60 0 -70Q5 -60 0 -54Z', '#ffbf57') + dot(0, -60, 14, LAMP, 0.25) + l('M-20 -36v-8M24 -36v-8', '#fff', 1.6) + f('M-26 -52h12l-6 9ZM18 -52h12l-6 9Z', PINK[1])), man(94, 194, 1.7, { sit: 1, skin: '#e6bd9c', c: ['#5e6470', '#434853'], legs: '#434853', hair: '#c99b52', hat: f('M-10 -53L-11 -63L-5 -58L0 -66L5 -58L11 -63L10 -53Z', GOLD[1]) }), waiter(302, 194, 1.6, { i: 2, flip: 1 }), at(258, 194, 1.5, l('M-10 0V-22H10V0M10 -22V-50', WOOD[0], 4))) },
      { half: 1, say: '"I sent everyone away, and I gave them each a kingdom, so that they wouldn\'t say. I thought it was only until I\'d worked it out."', who: 'The guest in room nine', draw: () => half(lobby(h2, 42, 1), face(LODGER, 8, 32, 156)) },
      { half: 1, say: '"He said to take my time. He was very nice about it. I do wish that he hadn\'t been."', who: 'The guest in room nine', draw: () => half(lobby(h2, 43, 1), face({ ...LODGER, eyes: 'tired' }, 8, 32, 156, 1)) },
      { half: 1, cap: 'So it was that. It wasn\'t a treaty, and it wasn\'t the snow. She had been going to lose, and she\'d never done it before, and she hadn\'t known how. Fifty-two countries. Bram put his cup down rather carefully.', draw: () => half(lobby(h2, 44, 1), bust(11, 'wow', 8, 30, 156)) }] },
    { id: '44-bill', at: 44000, title: 'The bill', page: [
      { half: 1, say: 'She hadn\'t any money on her. They don\'t. She paid us with a move. She made my family swear not to tell. I\'ve kept that for three hundred years, and I\'ve just this minute broken it.', who: 'Queen Pilar', draw: () => half(lobby(h2, 51), face({ ...PILAR, brow: undefined }, 8, 32, 156)) },
      { half: 1, say: 'Why?', who: 'Bram', draw: () => half(lobby(h2, 52), bust(11, 'idle', 8, 30, 156)) },
      { half: 1, say: 'You carried your own bag.', who: 'Queen Pilar', draw: () => half(lobby(h2, 53), face(PILAR, 8, 32, 156, 1)) },
      { cap: 'They had the battle after breakfast. It would have been a pity to waste the lawn. The waiters came out in a line, in white gloves, and not one of them spilt a drop. They took his whole left wing with a dessert trolley. When it was done they asked if everything had been all right.', draw: () => wide(shore(W, H, 54, ['#6fb9c9', '#c9dcc8', '#fbe2bb'], 0), at(280, 146, 0.66, openhouse(1)), [38, 80, 122].map((x) => man(x, 190, 1.4, { skin: '#d9a882', c: ['#a8453a', '#7b2d2a'], arm: [18, -36], hold: l('M-4 4L18 -8', '#cfd6d6', 3) })).join(''), [198, 246, 294].map((x, i) => waiter(x, 192, 1.4, { i, flip: 1 })).join(''), at(334, 192, 1.1, box(-24, -26, 40, 4, GOLD[0]) + box(-24, -12, 40, 4, GOLD[0]) + l('M-22 -26V-3M14 -26V-3', GOLD[1], 2.4) + dot(-20, -2, 4, INK) + dot(12, -2, 4, INK) + f('M-18 -26Q-18 -40 -8 -42Q2 -40 2 -26Z', PINK[0]) + dot(-8, -43, 2.6, '#c23a44') + pine(9, -26, 0.4))) },
      { half: 1, cap: 'He had his room. He slept very well. In the morning there was a knock, and there was tea. It was an early call. It had been in the book.', draw: () => half(box(0, 0, h2, H, LIV[0]), box(0, 168, h2, 36, WOOD[1]), box(104, 28, 52, 74, AWN[0]) + box(109, 33, 42, 64, '#fbd9a6') + dot(130, 82, 11, '#fff3c9') + box(109, 80, 42, 17, SEA[0]) + l('M130 33V97', AWN[0], 3), at(66, 170, 1, box(-60, -30, 118, 22, PINK[1]) + box(-60, -42, 34, 16, CREAM) + l('M-60 0V-54M58 0V-30', WOOD[2], 6)), f('M10 132L6 118L15 124L20 113L26 124L35 118L31 132Z', GOLD[0]), dot(22, 138, 10, '#e0b08c'), at(134, 168, 1, box(-16, -22, 32, 3, GOLD[0]) + l('M0 -20V0', GOLD[1], 3) + f('M-9 -36H7V-28Q7 -23 -1 -23Q-9 -23 -9 -28Z', CREAM) + l('M7 -34q6 0 4 6h-4M-4 -40q-3 -5 0 -8M3 -40q-3 -5 0 -8', CREAM, 1.7))) },
      { move: 1, say: 'It\'s written on the back of the bill. White\'s castle comes up in front of its king, and it looks the black queen in the face. It\'s a good move. It\'s frightened, though. She sat over there and she told August\'s great-great-grandfather that she\'d never been so pleased with anything. Then she cried.', who: 'Queen Pilar', draw: () => wide(lobby(W, 57), face({ ...PILAR, brow: undefined }, 6, 26, 142), sheet(262, 104, 170, 112, [], { r: 3 }), at(262, 104, 1, serif('22. Rd3', 0, -4, 38, INK, ' font-weight="700"') + ink44('Room nine. One week. Paid.', -58, 22, 10, PINK[2]) + key44(-14, 38, 0.5, 0), ' rotate(3)')) }] },
  ];
};

const WORLDS = lights('calabas', [['#e6ae90', '#a86c5e'], ['#64507a', '#33294c']], [
  ['landing', true, [280, 48, 12, '#fff0cc'], ['#1f2748', '#573f6c', '#c07882'], ['#2f3b58', '#232c46'], ['#2f6a5c', '#214e4a', '#17383b', '#0f2329']],
  ['breakfast', false, [90, 44, 20, '#fff7d8'], ['#54b4c8', '#a6dcd2', '#fbe8c2'], ['#4aa09a', '#348081'], ['#7fbf7d', '#4c9a70', '#2f735c', '#1d4b47']],
  ['shower', false, [210, 50, 13, '#ffe9d2'], ['#6f7f9c', '#b39aa8', '#f0bfa2'], ['#5b7f88', '#43626e'], ['#5b9a78', '#3d7763', '#275550', '#19393c']],
  ['roomnine', true, [140, 46, 15, '#fbe9cc'], ['#1a1c3c', '#3f345f', '#8f5674'], ['#312f54', '#242342'], ['#345a5a', '#264448', '#1a2f37', '#101d26']],
  ['sundown', false, [170, 116, 28, '#ffd08f'], ['#5a4f86', '#d4748a', '#fbb27e'], ['#6a6080', '#4e4668'], ['#6f8f66', '#4c7059', '#33514b', '#20363a']],
]);
const palmr = `<path d="M-3 0Q5 -24 1 -50L4 -51Q11 -24 4 0Z" fill="#744634"/><path d="M3 -51Q-14 -62 -27 -45Q-13 -51 3 -51ZM3 -51Q20 -62 32 -46Q18 -51 3 -51ZM3 -51Q-6 -70 -20 -66Q-7 -60 3 -51Z" fill="#328263"/><path d="M3 -51Q10 -70 24 -67Q11 -60 3 -51ZM3 -51Q-14 -46 -18 -31Q-8 -42 3 -51ZM3 -51Q20 -46 23 -32Q14 -42 3 -51Z" fill="#5fae7d"/><circle cx="1" cy="-47" r="2.700" fill="#a3694a"/><circle cx="6" cy="-46" r="2.700" fill="#4b2e29"/>`;
const hibis = `<path d="M-16 0Q-21 -13 -9 -17Q0 -26 9 -17Q21 -13 16 0Z" fill="#328263"/><path d="M5 -21Q21 -14 16 0H6Q12 -11 5 -21Z" fill="#1f5b50"/><circle cx="-7" cy="-10" r="4.200" fill="#ee9a8b"/><circle cx="-7" cy="-10" r="1.500" fill="#ecc062"/><circle cx="5" cy="-15" r="4.200" fill="#cf6f6c"/><circle cx="5" cy="-15" r="1.500" fill="#ecc062"/><circle cx="9" cy="-5" r="3.400" fill="#ee9a8b"/>`;
const tablep = `<path d="M0 0V-46" stroke="#744634" stroke-width="2.200"/><path d="M-20 -38Q-14 -52 0 -53Q14 -52 20 -38Q15 -41 10 -38Q5 -41 0 -38Q-5 -41 -10 -38Q-15 -41 -20 -38Z" fill="#cf6f6c"/><path d="M-10 -38Q-8 -50 0 -53Q8 -50 10 -38Q5 -41 0 -38Q-5 -41 -10 -38Z" fill="#f7ecd4"/><ellipse cx="0" cy="-15" rx="13" ry="3.500" fill="#f7ecd4"/><path d="M-9 -16l1 -6h4l1 6ZM5 -16v-3m-3 -5h6l-3 5Z" fill="#ecc062" stroke="#ecc062" stroke-width=".8"/>`;
const bagsp = `<path d="M-15 0V-13H5V0Z" fill="#a3694a"/><path d="M-15 -9H5M-9 -13V0M-1 -13V0" stroke="#4b2e29" stroke-width="1.300"/><path d="M-8 -13v-3h6v3" stroke="#4b2e29" stroke-width="1.600" fill="none"/><path d="M-12 -14H2V-23H-12Z" fill="#2c6a63" transform="translate(1 0)"/><path d="M7 0V-19H17V0Z" fill="#cf6f6c"/><path d="M9 -15h6M9 -10h6" stroke="#fbf2dc" stroke-width="1.600"/>`;
const pinep = `<path d="M-14 0Q-10 -14 0 -14Q10 -14 14 0Z" fill="#1f5b50"/><path d="M-6 -11Q-8 -22 0 -25Q8 -22 6 -11Q0 -8 -6 -11Z" fill="#ecc062"/><path d="M2 -25Q8 -22 6 -11Q4 -10 2 -9.500Q5 -18 2 -25Z" fill="#b0822f"/><path d="M0 -24L-6 -32L-2 -30L-1 -37L2 -31L6 -34L5 -28Z" fill="#5fae7d"/><path d="M-14 0Q-13 -10 -18 -15Q-8 -11 -4 0ZM14 0Q13 -10 18 -15Q8 -11 4 0Z" fill="#328263"/>`;
const signr = `<path d="M-1.500 0V-34H1.500V0Z" fill="#744634"/><path d="M-15 -34H15V-21H-15Z" fill="#2c6a63"/><path d="M-15 -34H15V-21H-15Z" fill="none" stroke="#ecc062" stroke-width="1.700"/><circle cx="-6" cy="-27.500" r="2.500" fill="none" stroke="#ecc062" stroke-width="1.700"/><path d="M-3 -27.500H9M6 -27.500v3M9 -27.500v3" stroke="#ecc062" stroke-width="1.700"/>`;
const PROPS = [[prop(17, hibis, 1), 21, 26, 10], [prop(20, palmr, 1), 32, 70, 8], [prop(14, pinep, 1), 18, 37, 6], [prop(18, tablep), 20, 53, 5], [prop(16, bagsp), 18, 24, 3], [prop(13, signr), 16, 35, 3]];
const HORIZON = 'M-10 230V150H88Q120 146 138 128Q160 104 186 112Q204 92 224 108Q252 112 264 132Q280 146 306 150H410V240H-10Z';
const beyond = (a, b) => `<path d="M-10 150H410V204H-10Z" fill="#218089" opacity=".55"/><path d="M14 158q9 -4 18 0t18 0M100 164q9 -4 18 0t18 0M236 159q9 -4 18 0t18 0M330 165q9 -4 18 0t18 0" stroke="#fbe6d6" stroke-width="1.500" fill="none" opacity=".6"/><path d="M176 126V104H214V126ZM170 104L195 92L220 104Z" fill="${b}"/>${[[180, 109], [189, 109], [198, 109], [207, 109], [180, 117], [189, 117], [198, 117], [207, 117]].map(([x, y]) => `<path d="M${x} ${y}h4v5h-4Z" fill="#ffe2a0" opacity=".85"/>`).join('')}<path d="M154 128Q158 110 152 100M152 100q-12 -5 -16 5M152 100q-10 -9 -17 -4M152 100q2 -11 -6 -14M152 100q9 -10 16 -4M152 100q12 -2 14 8M240 126Q243 108 238 100M238 100q-11 -4 -15 5M238 100q-7 -10 -15 -7M238 100q4 -10 12 -9M238 100q11 -3 15 6" stroke="${b}" stroke-width="2.500" fill="none"/><path d="M40 149Q52 153 68 147L65 153H44ZM53 148V134Q64 140 65 147Z" fill="${b}"/><path d="M346 149Q356 152 370 148L367 153H350ZM358 148V138Q366 142 367 147Z" fill="${b}"/>`;
const PLACES = places(`
Up the Beach on Your Stomach | Towel, sir?
Tray | It's got a drink on it, and a small umbrella. It's for you.
Sea View | It's all sea view.
First Floor for Attacks | Second for sieges. Third is grudges, and it's fully booked.
Horses' Bath | They've got their own robes.
Do Not Disturb | It's on a cannon.
Thin Wall | He coughs. You cough. That's how it begins.
Something for It | It's honey, and a bit of lemon. It was left on the mat.
Arm in Arm | They'd come with an army each.
Kippers | They're for the east wing.
Left Luggage | It's mainly swords. They never come back for them.
Bathwater, Falling | It's just had a bath, and it wants you to have one.
Stand for Umbrellas | It's the only thing that they'll let you draw.
Room Seven | It's a duke. He's very sorry.
Room Eight | It's the other duke. He's writing him a note.
Early Call | It's down for six. It's been down for six for three hundred years.
Brown Page | Mind. They go to bits.
Booked Ahead | They'd put flowers in.
Forty-One | He'd like it to be noted.
In a Kitchen | They'd got a lad called that. He did the pots.
Pineapple | It means that you're welcome. It also means pudding.
Ice | It's come six hundred miles, and it's got a cherry in it.
Piano | He only plays when somebody's cross. It's usually him.
Third Hammock | It's got a general in it. Don't tip.
Conga Line | It's the peace talks.
Room Nine | They don't let it.
Never Carried Her Own Bag | She put it down in the doorway, and she waited.
Menu, with a Drawing On | It's by the window. There's an empty chair.
Laid for Two | Every night.
On the Last One | It was the red.
Going to Lose | She'd never done it. Nobody'd ever told her how.
Stop | And everybody stopped.
Until I'd Worked It Out | It's still ticking over, that.
Very Nice about It | It's a dreadful thing to do to a person.
Fifty-Two Countries | All that, so as not to say "Oh, bother."
Rather Carefully | Clink.
Three Hundred Years | She'd kept it, and kept it, and out it came.
Own Bag | It's only got a jumper in.
Lawn | Please do walk on it. Please don't charge.
Not a Drop | They can do it on stairs.
Dessert Trolley | It's got your whole left wing.
Was Everything All Right? | They do want to know.
Card for the Duke | They've all signed it.
Turned Down | There's a mint on the pillow. There's one on the cannon.
A Sundial in the Bar | It says that there's no hurry.
Forwarding Address | "The mountain." It's all that she put.
Tip | You leave it under the plate. It's a good one: be kind to the porter.
The Bill | It's been settled.
Come Again | Bring somebody you can't stand.
The Open House | They've started letting room nine. It's got two chairs in it.`);

const wtr = (skin, hair) => f('M-15 -32L-13 -78Q0 -86 13 -78L17 -32Q0 -26 -15 -32Z', CREAM) + f('M4 -83Q11 -81 13 -78L17 -32Q12 -28 7 -29Z', '#d5c8ad') + f('M-13 -72L-3 -80L2 -52L9 -80L15 -72L17 -40H-14Z', LIV[0]) + f('M9 -80L15 -72L17 -40H8Z', LIV[1]) + f('M-5 -83L2 -79L9 -83V-74L2 -78L-5 -74Z', PINK[1]) + dot(4, -62, 1.5, GOLD[0]) + dot(4, -53, 1.5, GOLD[0]) + dot(2, -95, 11, skin) + dot(8, -96, 1.5, INK) + f('M-9 -96Q-11 -109 2 -109Q14 -108 13 -100Q4 -104 -3 -101Q-5 -94 -9 -96Z', hair) + l('M4 -89q5 3 9 -1', INK, 1.5) + f('M-16 -36H18L20 -14H-18Z', CREAM);
const WAR = {
  army: {
    foot: { gait: 'march', body: wtr('#a5704c', INK) + l('M12 -72L30 -94', CREAM, 7) + dot(32, -97, 4.6, '#ffffff') + `<ellipse cx="34" cy="-103" rx="24" ry="5" fill="#d5dadb"/><ellipse cx="34" cy="-104" rx="20" ry="3.500" fill="#aab3b6"/>` + f('M18 -105V-119H28L26 -105Z', '#ffd98a') + dot(23, -120, 3, '#c23a44') + l('M42 -105V-113', '#fff', 1.8) + f('M34 -124H50L42 -112Z', '#a9e0d8') + l('M44 -118L52 -130', PINK[1], 1.6) + l('M-10 -70L-22 -50L-8 -46', CREAM, 6) + f('M-26 -54H-10V-34Q-18 -30 -26 -34Z', '#fff'), legs: [[-6, -20, 20, 8, INK], [8, -20, 20, 8, '#0f0e16']] },
    second: { gait: 'march', body: at(28, 0, 1, box(-26, -52, 58, 5, GOLD[0]) + box(-26, -26, 58, 5, GOLD[0]) + l('M-23 -52V-6M29 -52V-6', GOLD[1], 3.4) + dot(-20, -5, 6.500, INK) + dot(26, -5, 6.500, INK) + dot(-20, -5, 2.600, GOLD[0]) + dot(26, -5, 2.600, GOLD[0]) + f('M-20 -52Q-20 -74 -5 -76Q10 -74 10 -52Z', PINK[0]) + f('M-2 -76Q10 -74 10 -52H2Q4 -66 -2 -76Z', PINK[1]) + dot(-5, -78, 4, '#c23a44') + pine(21, -53, 0.62) + f('M-18 -27Q-17 -40 -4 -41Q9 -40 10 -27Z', '#aab3b6') + dot(-4, -42, 2.4, '#aab3b6')) + at(-20, 0, 0.94, wtr('#7a4c34', INK) + l('M12 -70L30 -56', CREAM, 7) + dot(32, -55, 4.4, '#fff')), legs: [[-26, -20, 20, 8, INK], [-12, -20, 20, 8, '#0f0e16']] },
    flag: (s) => l('M0 0V-150', WOOD[2], 3.4) + f(`M0 -150Q24 ${-157 - s * 4} 58 ${-149 + s * 3}V${-101 + s * 3}Q24 ${-109 - s * 3} 0 -102Z`, LIV[0]) + key44(14, -136 - s, 0.62, 90) + pine(39, -112 - s, 0.74), dust: '#f3c4b2' },
  stone: ({ pawn, ring, ball, box, part, drum, M, V, pole }) => { const o = [pawn(), drum(0.13, 0.145, 0.09, M(-0.01, 1.24, 0, 0, 0, 0.1), 1), drum(0.16, 0.15, 0.03, M(-0.02, 1.295, 0, 0, 0, 0.1), 1), ...[-1, 1].map((q) => drum(0.052, 0.012, 0.09, M(0.19, 0.93, q * 0.05, q * Math.PI / 2, 0, 0), 3)), ball(0.024, 0.2, 0.93, 0, 1), ...[0.8, 0.7, 0.6].map((y, i) => ball(0.018, 0.2 + i * 0.014, y, 0.03, 3)), box(0.02, 0.3, 0.3, M(0.245, 0.34, 0, 0, 0, 0.14), 0), ring(0.2, 0.022, M(0, 0.49, 0, Math.PI / 2, 0, 0), 1), pole(V(0.08, 0.6, 0.26), V(0.2, 1.24, 0.38), 0.045, 0.034), ball(0.05, 0.2, 1.26, 0.38, 0), drum(0.21, 0.19, 0.022, M(0.22, 1.32, 0.4), 1), ring(0.21, 0.013, M(0.22, 1.332, 0.4, Math.PI / 2, 0, 0), 2), part(0.1, M(0.26, 1.335, 0.32), 1, 0, Math.PI * 2, 0, Math.PI / 2), ball(0.02, 0.26, 1.445, 0.32, 3), drum(0.04, 0.03, 0.14, M(0.2, 1.405, 0.5), 3), drum(0.06, 0.004, 0.07, M(0.13, 1.44, 0.4), 3), pole(V(0.13, 1.33, 0.4), V(0.13, 1.42, 0.4), 0.007)]; o.push(box(0.03, 0.26, 0.13, M(0.12, 0.6, -0.3, 0, 0.3, 0), 0), pole(V(0.02, 0.66, -0.26), V(0.16, 0.74, -0.3), 0.036)); return o; },
  mat: [[0.082, 0.047, 0.048], [0.33, 0.185, 0.18], [1, 0.8, 0.42], [0.072, 0.058, 0.082], 0.34], best: 'bqr',
  lines: ['We\'ve been made very welcome, sir. I don\'t like it.', 'They\'ve taken my coat. They took it off me in the middle of a charge.', 'There\'s a mint on my rifle.', 'It isn\'t a trap. It\'s a buffet.', 'We stormed the first floor. We\'ve got a balcony.', 'I threw a plate at one. He caught it. He asked if I\'d finished.', 'It\'s raining, and it\'s warm. I feel like soup.', 'They\'ve put me in with a fellow from the other side. He snores in the same key.', 'He takes two sugars. I can\'t shoot him now, sir. He takes two sugars.', 'Harris has asked for late checkout.', 'The trolley! Mind the TROLLEY!', 'They came at us with forks. We did all right till the fish course.', 'Venn\'s surrendered to a hammock.', 'There\'s a man at the piano. It\'s so sad that both sides stopped.', 'We\'ve been asked if we\'d recommend it.', 'It\'s a very polite battle. They say "Behind you," and they are.', 'They won\'t let us use the front steps in our boots.', 'It\'s the hotel. It\'s got four floors, and a waiter for every stair.', 'It\'s the head waiters. There are nine of them, and they\'ve got their good gloves on.', 'She\'s in the lobby. She\'s got your key. She says that you\'ll want the early call.'],
};
const AIR = { n: 84, tones: ['#fbe6d6', '#f6cfc0'], born(p, w, h, first, rnd) { p.w = w; p.h = h; p.x = rnd(0, 1) * w; p.v = rnd(120, 190); p.len = rnd(8, 17); p.end = rnd(0.34, 1) * h; p.y = first ? rnd(0, 1) * p.end : -p.len; p.hit = 0; p.life = 1e9; }, move(p, dt, wind, u) { if (p.hit > 0) { p.hit += dt; if (p.hit > 0.55) { p.hit = 0; p.x = Math.random() * p.w; p.y = -p.len * u; p.end = (0.34 + Math.random() * 0.66) * p.h; } return; } p.y += p.v * u * dt; if (p.y > p.end) { p.y = p.end; p.hit = 0.001; } }, draw(g, p, u) { if (p.hit) { const q = p.hit / 0.55; g.globalAlpha = 0.5 * (1 - q) * p.z; g.lineWidth = u; g.beginPath(); g.ellipse(p.x, p.end, (2 + q * 8) * u, (0.7 + q * 2.6) * u, 0, 0, 6.3); g.stroke(); g.beginPath(); g.arc(p.x - 3 * u * (0.4 + q), p.end - Math.sin(q * 3.1) * 5 * u, 0.8 * u, 0, 6.3); g.arc(p.x + 3 * u * (0.4 + q), p.end - Math.sin(q * 3.1) * 4 * u, 0.8 * u, 0, 6.3); g.fill(); } else { g.globalAlpha = 0.36 * p.z; g.lineWidth = 1.3 * u; g.beginPath(); g.moveTo(p.x, p.y); g.lineTo(p.x, p.y - p.len * u); g.stroke(); } } }; // straight down, and warm, and in no hurry, and every drop of it lands somewhere
const call = (tone, k) => { [[0, 330], [0.3, 415], [0.6, 494], [0.9, 622], [1.5, 554], [1.8, 494], [2.1, 415], [2.7, 370]].forEach(([d, q], i) => { tone({ freq: q, dur: 0.75, type: 'triangle', gain: 0.018, delay: d }); tone({ freq: q * 2, dur: 0.3, type: 'sine', gain: 0.006, delay: d }); if (i % 4 === 0) tone({ freq: i ? 123 : 165, dur: 1.4, type: 'triangle', gain: 0.016, delay: d }); }); if (k > 0.3) [3.3, 3.42, 3.6].forEach((d, i) => tone({ freq: 2500 + i * 420, dur: 0.12, type: 'sine', gain: 0.012, delay: d })); if (k > 0.55) { tone({ freq: 1568, dur: 0.9, type: 'sine', gain: 0.018, delay: 4.2 }); tone({ freq: 3136, dur: 0.5, type: 'sine', gain: 0.006, delay: 4.2 }); } if (k > 0.8) [[4.9, 330], [5.2, 415], [5.5, 494], [6, 659]].forEach(([d, q]) => tone({ freq: q, dur: d > 5.9 ? 1.6 : 0.5, type: 'triangle', gain: 0.016, delay: d })); }; // a piano, late; ice; and the bell on the desk
const LAND = { name: 'Isle Calabas', queen: 'Queen Pilar Calabas, the Guest', worlds: WORLDS, places: PLACES, seat: openhouse, seatW: 114, home: 'The Open House', kind: 'calabas', props: PROPS, horizon: HORIZON, beyond, war: WAR, air: AIR, call };

return { LAND, STORY: CALABAS };
})();

export const LAND45 = (() => {
// The forty-fifth land: Gravenholt, a mile of pictures of one man. King Leopold, forty years of sitting still, and the question of when exactly it happened.

const WALL = ['#6b3340', '#4f2433', '#371a28'], GILT = ['#efc66b', '#bd8b38', '#7d5627'], LIGHT = '#ffe3a0', HILL = ['#b58a5a', '#86654c', '#5b4843', '#382f36'], STONE = ['#ddd0b8', '#b7a68f', '#85786d', '#554e50'], SKY = ['#5c7391', '#c79f86', '#f6cf8c'], CREAM = '#f7ecd3', INK = '#1d161d', OLIVE = ['#6f7447', '#4b5034'], BLUE = ['#4c6a86', '#33495f'];
const LEOPOLD = { skin: 1, hair: 'short', tint: 'grey', old: 1, beard: 'goatee', brow: 'hard', chest: ['royal', WALL, GILT] };
const YOUNG = { skin: 1, hair: 'short', tint: 'brown', young: 1, chest: ['royal', WALL, GILT] };
const ODETTE = { skin: 3, hair: 'bun', tint: 'grey', old: 1, specs: 1, chest: ['apron', BLUE, [CREAM, STONE[1]]] };
const HIGHQ = { skin: 1, hair: 'long', tint: 'fair', young: 1, head: ['coronet', GILT, BLUE], chest: ['robe', BLUE, GILT] };

const beam45 = (w, h, xs) => xs.map((x) => f(`M${x} -4H${x + 44}L${x + 44 - h * 0.62} ${h + 4}H${x - 24 - h * 0.62}Z`, LIGHT, 0.17)).join('');
const motes = (w, h, n, seed = 5) => { const R = rng(seed); R(); return Array.from({ length: n }, () => dot(R() * w, R() * h, 0.7 + R() * 1.1, LIGHT, 0.35 + R() * 0.5)).join(''); };
const frame = (x, y, w, h, g = '', bg = '#5a4a40') => at(x, y, 1, box(-w / 2 - 6, -h / 2 - 6, w + 12, h + 12, GILT[1]) + f(`M${-w / 2 - 6} ${-h / 2 - 6}H${w / 2 + 6}L${w / 2 + 2} ${-h / 2 - 2}H${-w / 2 - 2}V${h / 2 + 2}L${-w / 2 - 6} ${h / 2 + 6}Z`, GILT[0]) + box(-w / 2, -h / 2, w, h, bg)) + (g ? `<svg x="${x - w / 2}" y="${y - h / 2}" width="${w}" height="${h}" viewBox="${x - w / 2} ${y - h / 2} ${w} ${h}">${g}</svg>` : '');
/** One of him. a: how long ago, 0 … 1. */
const him = (x, y, s, a = 1, o = {}) => at(x, y, s, f('M-24 40Q-24 10 -8 7H8Q24 10 24 40Z', WALL[0]) + f('M6 7H8Q24 10 24 40H12Q14 18 6 7Z', WALL[1]) + f('M-9 8L0 18L9 8L5 5H-5Z', CREAM) + `<ellipse cx="0" cy="-8" rx="11" ry="14" fill="#e6bd9c"/>` + f('M3 -21Q11 -18 11 -8Q11 2 4 5.500Q8 -8 3 -21Z', '#cf9f7e') + f('M-12 -9Q-14 -26 0 -26Q14 -26 12 -9Q9 -18 0 -18T-12 -9Z', a < 0.4 ? '#6b4a32' : a < 0.75 ? '#8b7a6c' : '#a7a39c') + dot(-4 + (o.look || 0), -9, 1.4, INK) + dot(4 + (o.look || 0), -9, 1.4, INK) + (a > 0.5 ? l('M-7.500 -13L-2 -11.500M7.500 -13L2 -11.500', INK, 1.4) + l('M-3.500 -1Q0 -2.500 3.500 -1', INK, 1.2) + f('M-4 1Q0 0 4 1L0 9Z', a < 0.75 ? '#8b7a6c' : '#a7a39c') : l('M-7 -12.500Q-4 -14 -2 -12.500M7 -12.500Q4 -14 2 -12.500', INK, 1.1) + l('M-3.500 -2Q0 1 3.500 -2', INK, 1.2)) + f('M-8 -23L-9 -32L-4 -28L0 -34L4 -28L9 -32L8 -23Z', GILT[0]));
const hall45 = (w, seed = 4, plain) => box(0, 0, w, 204, WALL[0]) + Array.from({ length: Math.ceil(w / 22) }, (_, i) => box(i * 22, 0, 9, 150, WALL[1], 0.4)).join('') + box(0, 0, w, 9, GILT[1]) + (plain ? '' : (w > 200 ? [44, 118, 242, 316] : [30, 142]).map((x, i) => frame(x, 62, 46, 58, him(x, 68, 0.95, ((seed * 3 + i * 5) % 10) / 10))).join('')) + box(0, 150, w, 6, GILT[1]) + box(0, 156, w, 48, HILL[3]) + l(`M0 178H${w}M${w * 0.2} 156L${w * 0.12} 204M${w * 0.5} 156V204M${w * 0.8} 156L${w * 0.88} 204`, WALL[2], 1.8) + beam45(w, 200, w > 200 ? [130, 250, 370] : [90, 200]) + motes(w, 190, Math.round(w / 8), seed);
const statue = (x, y, s, o = {}) => at(x, y, s, box(-15, -7, 30, 7, STONE[2]) + box(-12, -11, 24, 5, STONE[1]) + man(0, -11, 1, { skin: STONE[0], c: [STONE[0], STONE[1]], legs: STONE[1], hair: null, hat: f('M-12 -42Q-13 -58 0 -58Q13 -58 12 -42Q0 -47 -12 -42Z', STONE[0]) + f('M3 -58Q13 -58 12 -42Q8 -45 4 -45.500Z', STONE[1]) + f('M-3 -57Q0 -70 12 -66Q4 -62 3 -56Z', STONE[1]), arm: [15, -30], hold: l('M0 28V-44', STONE[1], 3) + f('M0 -56L5 -42H-5Z', STONE[0]), ...o }));
const hills45 = (w, h, seed = 3, sky = SKY) => bands(w, h * 0.7, sky, seed) + f(`M-4 ${h * 0.66}L${w * 0.14} ${h * 0.46}L${w * 0.25} ${h * 0.55}L${w * 0.42} ${h * 0.38}L${w * 0.6} ${h * 0.58}L${w * 0.8} ${h * 0.44}L${w + 4} ${h * 0.6}V${h + 4}H-4Z`, HILL[1]) + f(`M${w * 0.42} ${h * 0.38}L${w * 0.6} ${h * 0.58}L${w * 0.55} ${h * 0.74}L${w * 0.46} ${h * 0.6}ZM${w * 0.8} ${h * 0.44}L${w + 4} ${h * 0.6}V${h * 0.74}L${w * 0.86} ${h * 0.6}Z`, HILL[2]) + f(`M-4 ${h * 0.74}Q${w * 0.3} ${h * 0.64} ${w * 0.6} ${h * 0.76}T${w + 4} ${h * 0.72}V${h + 4}H-4Z`, HILL[0]) + f(`M-4 ${h * 0.9}Q${w * 0.5} ${h * 0.82} ${w + 4} ${h * 0.91}V${h + 4}H-4Z`, HILL[1]) + beam45(w, h, w > 200 ? [120, 260, 400] : [80, 190]);

/** The Gallery. It's a mile long, and it's only one room wide. k = 0 … 1. */
function gallery(k = 1, lit = false) {
  const g = lit ? LIGHT : '#4a3a44', W = 24 + k * 78, H = 22 + k * 14; let o = `<ellipse cx="0" cy="2" rx="${W + 10}" ry="6" fill="${INK}" opacity=".25"/>`;
  const n = 3 + Math.round(k * 8), bw = (W * 2) / n;
  if (k > 0.55) o += [-0.62, 0.62].map((q) => box(q * W - 11, -H - 22, 22, 24, STONE[1]) + box(q * W + 4, -H - 22, 7, 24, STONE[2]) + f(`M${q * W - 13} -${H + 22}L${q * W} -${H + 40}L${q * W + 13} -${H + 22}Z`, WALL[0]) + f(`M${q * W} -${H + 40}L${q * W + 13} -${H + 22}H${q * W + 4}Z`, WALL[1]) + f(`M${q * W - 4} -${H + 6}v-8q4 -5 8 0v8Z`, g)).join('');
  o += box(-W, -H, W * 2, H, STONE[0]) + f(`M${-W - 3} ${-H}L${-W + 6} ${-H - 9 - k * 3}H${W - 6}L${W + 3} ${-H}Z`, WALL[0]) + l(Array.from({ length: n }, (_, i) => `M${-W + (i + 0.5) * bw} ${-H - 1}l0 ${-7 - k * 3}`).join(''), LIGHT, 2.4, lit ? 0.8 : 0.35);
  for (let i = 0; i < n; i++) { const x = -W + (i + 0.5) * bw; if (Math.abs(x) < 9 + k * 6) continue; const r = bw * 0.3; o += f(`M${x - r} -5V${-H * 0.6}Q${x} ${-H * 0.98} ${x + r} ${-H * 0.6}V-5Z`, STONE[2]) + f(`M${x - r + 1.4} -5V${-H * 0.6}Q${x} ${-H * 0.9} ${x + r - 1.4} ${-H * 0.6}V-5Z`, g) + l(`M${x} -5V${-H * 0.8}M${x - r} ${-H * 0.44}H${x + r}`, STONE[2], 0.9) + (i < n - 1 ? box(x + bw / 2 - 1.8, -H + 2, 3.600, H - 4, STONE[1]) : ''); }
  const w = 10 + k * 11, h = H + 12 + k * 24; o += box(-w, -h, w * 2, h, STONE[0]) + box(w * 0.4, -h, w * 0.6, h, STONE[1]) + box(-w - 2, -h - 3, w * 2 + 4, 4, GILT[1]) + (k > 0.25 ? f(`M${-w} ${-h - 3}Q${-w - 1} ${-h - w - 8} 0 ${-h - w - 12}Q${w + 1} ${-h - w - 8} ${w} ${-h - 3}Z`, WALL[0]) + f(`M0 ${-h - w - 12}Q${w + 1} ${-h - w - 8} ${w} ${-h - 3}H${w * 0.4}Q${w * 0.4} ${-h - w - 5} 0 ${-h - w - 12}Z`, WALL[1]) + l(`M0 ${-h - w - 12}v-6`, GILT[0], 2) + dot(0, -h - w - 20, 2.4, GILT[0]) : f(`M${-w - 1} ${-h - 3}L0 ${-h - 13}L${w + 1} ${-h - 3}Z`, WALL[0]));
  const fw = 5 + k * 6, fy = -h + 5 + k * 3; o += box(-fw, fy, fw * 2, fw * 2.3, GILT[0]) + box(fw * 0.5, fy, fw * 0.5, fw * 2.3, GILT[1]) + box(-fw + 2, fy + 2, fw * 2 - 4, fw * 2.3 - 4, g);
  o += f(`M${-3 - k * 2} 0v${-7 - k * 5}q${3 + k * 2} -5 ${6 + k * 4} 0v${7 + k * 5}Z`, WALL[2]) + [0, 1, 2].map((i) => box(-w - 1 - i * 3, i * 1.8, w * 2 + 2 + i * 6, 2, STONE[i % 2 + 1])).join('');
  if (k > 0.4) [-1, 1].forEach((q) => { o += at(q * (w + 7), 3, 0.32 + k * 0.1, statue(0, 0, 1)); });
  if (k > 0.8) o += [-1, 1].map((q) => at(q * (W * 0.62), -H - 9, 0.001, '') + at(q * (W - 4), 4, 0.36, statue(0, 0, 1))).join('') + l(`M${-W * 0.62} ${-H - 40}v-22`, INK, 1.6) + f(`M${-W * 0.62} ${-H - 62}q-13 -5 -26 1v19q13 -6 26 0Z`, OLIVE[0]) + box(-W * 0.62 - 19, -H - 58, 12, 12, GILT[0]) + box(-W * 0.62 - 17, -H - 56, 8, 8, OLIVE[0]);
  return at(0, 0, 0.96, o);
}

const GRAVENHOLT = (panel) => {
  const W = 360, H = 200, h2 = 172, wide = (...p) => panel(W, ...p), half = (...p) => panel(h2, ...p);
  const leo = (x, y, s, o = {}) => man(x, y, s, { skin: '#e6bd9c', c: WALL, hair: '#a7a39c', beard: '#a7a39c', dress: 1, hat: f('M-10 -53L-11 -63L-5 -58L0 -66L5 -58L11 -63L10 -53Z', GILT[0]), ...o });
  const od = (x, y, s, o = {}) => man(x, y, s, { skin: '#b57d55', c: BLUE, hair: '#9b9892', dress: 1, ...o });
  const easel = (x, y, s, g = '', w = 60, h = 72) => at(x, y, s, l(`M-26 0L-6 -104M26 0L6 -104M0 -2V-104M-30 -28H30`, '#8a6244', 4.4) + box(-w / 2, -30 - h, w, h, CREAM) + `<svg x="${-w / 2}" y="${-30 - h}" width="${w}" height="${h}" viewBox="${-w / 2} ${-30 - h} ${w} ${h}">${g}</svg>`);
  const chess = (x, y, s, o = 1) => at(x, y, s, `<g opacity="${o}">` + Array.from({ length: 36 }, (_, i) => box(-36 + (i % 6) * 12, -24 + Math.floor(i / 6) * 8, 12, 8, (i % 6 + Math.floor(i / 6)) % 2 ? '#7a5a3f' : '#e5d3ab')).join('') + '</g>');
  return [
    { id: '45-open', at: 44001, title: 'Gravenholt', opening: true, page: [
      { cap: 'It was a very long building, and it was a very thin one. The light came down on it sideways, all gold, with dust in. There was a row of stone soldiers by the steps. Bram hung his hat on one while he looked for the bell.', draw: () => wide(hills45(W, H, 3), at(206, 150, 0.94, gallery(1, true)), statue(48, 194, 1.55), at(48, 91, 1.4, f('M-11 0L-12 -11L-5 -6L0 -14L5 -6L12 -11L11 0Z', '#e2ad43')), man(104, 194, 1.55, { skin: '#e0b08c', c: BLUE, hair: '#7a4a2c', beard: '#7a4a2c', arm: [-20, -44], dress: 1 }), motes(W, H, 40)) },
      { half: 1, say: 'Two hours and ten minutes.', who: 'One of the stone soldiers', draw: () => half(hills45(h2, H, 4), at(86, 214, 2.7, statue(0, 0, 1)), motes(h2, H, 20)) },
      { half: 1, say: 'I beg your pardon?', who: 'Bram', draw: () => half(hills45(h2, H, 5), bust(11, 'wow', 8, 30, 156)) },
      { half: 1, say: 'I\'d been going for two hours and ten minutes, sir. I was on for my best. It\'s all right. It was a very good hat.', who: 'The stone soldier', draw: () => half(hills45(h2, H, 6), face({ skin: 6, hair: 'none', tint: 'grey', brow: 'hard', head: ['helm', STONE, STONE], chest: ['plate', STONE, STONE] }, 8, 32, 156)) }] },
    { id: '45-mile', at: 44200, title: 'A mile of him', page: [
      { cap: 'It was all the same man. He was about twenty in the first of them. He got older as you walked. There was one for every day. There were fourteen thousand, six hundred and ten, and he was sitting at the end of the row, with his chin up, having the next.', draw: () => wide(hall45(W, 11, 1), [0, 1, 2, 3, 4, 5, 6].map((i) => { const s = 0.42 + i * 0.1, x = 20 + i * 31 + i * i * 2.1; return frame(x, 72, 44 * s, 58 * s, him(x, 75, 0.96 * s, i / 6)); }).join(''), leo(326, 194, 1.65, { flip: 1 }), easel(262, 196, 0.86, him(0, -62, 1.05, 1)), od(224, 196, 1.45, { arm: [16, -36], hold: l('M-2 2L16 -6', '#8a6244', 2) })) },
      { half: 1, say: 'I wasn\'t always like this. It\'s generally agreed. I used to be rather nice. I\'ve had it done daily, so that I could catch it.', who: 'King Leopold', draw: () => half(hall45(h2, 12), face(LEOPOLD, 8, 32, 156)) },
      { half: 1, say: 'Catch what?', who: 'Bram', draw: () => half(hall45(h2, 13), bust(11, 'think', 8, 30, 156)) },
      { half: 1, say: 'The day that I went bad. I\'d like to have a word with it.', who: 'King Leopold', draw: () => half(hall45(h2, 14), face(LEOPOLD, 8, 32, 156, 1)) }] },
    { id: '45-second', at: 44400, title: 'A second opinion', page: [
      { half: 1, say: 'It\'s this one. It\'s five thousand, one hundred and thirteen. You see the mouth? I\'d put a tax on windows. But one does like to be sure. I should be glad of a second opinion.', who: 'King Leopold', draw: () => half(hall45(h2, 21, 1), frame(86, 78, 96, 116, him(86, 92, 2, 0.6)), box(66, 146, 40, 9, GILT[0]) + serif('5113', 86, 151, 8, INK)) },
      { cap: 'It took Bram two days. He walked up it, and he walked down it again. He looked at the mouth. He looked at the chin. By the second evening he wasn\'t looking at the king at all. There was something that was in all the early ones, and it wasn\'t in the late ones, and he couldn\'t think what it was.', draw: () => wide(hall45(W, 22, 1), [38, 104, 170, 236, 302].map((x, i) => frame(x, 62, 44, 56, him(x, 66, 0.95, i / 4, { look: i < 2 ? -1.6 : 0 }))).join(''), king(140, 194, 1.6), at(196, 194, 1, box(-11, -26, 22, 3, '#8a6244') + l('M-8 0V-24M8 0V-24', '#8a6244', 3) + f('M-6 -26h9v-8h-9Z', CREAM))) },
      { half: 1, cap: 'In the early ones he was looking at you.', draw: () => half(hall45(h2, 23, 1), frame(86, 88, 116, 144, box(0, 0, h2, H, '#7d6a50') + at(0, 0, 1, face({ ...YOUNG, soft: 1 }, 24, 28, 124)))) },
      { half: 1, cap: 'In the late ones, he was looking at something just behind you. Bram turned round to see. It was a mirror.', draw: () => half(hall45(h2, 24, 1), frame(86, 88, 116, 144, box(0, 0, h2, H, '#4a3f3f') + at(0, 0, 1, face({ ...LEOPOLD, eyes: 'tired' }, 24, 28, 124, 1)))) }] },
    { id: '45-odette', at: 44600, title: 'Who painted it', page: [
      { half: 1, say: 'It isn\'t the mouth. It\'s about nine hundred before that. It\'s when you stopped looking at whoever was painting you.', who: 'Bram', draw: () => half(hall45(h2, 31), bust(11, 'idle', 8, 30, 156)) },
      { half: 1, say: 'It was the same person. It\'s always been the same person. It\'s, er.', who: 'King Leopold', draw: () => half(hall45(h2, 32), face({ ...LEOPOLD, brow: undefined, eyes: 'wide' }, 8, 32, 156)) },
      { cap: 'There was a small woman there with a brush. She\'d come every morning for forty years. She\'d had two children, and she\'d buried a husband, and she\'d gone grey. She had painted him with a broken wrist. She waited to see if he\'d get it.', draw: () => wide(hall45(W, 33, 1), easel(112, 196, 1.2, him(0, -62, 1.05, 1)), od(186, 196, 2, { arm: [-16, -26], hold: l('M0 6V-14', '#8a6244', 2.4) + f('M-2 -14L0 -22L2 -14Z', WALL[0]) }), leo(296, 196, 1.75, { flip: 1 }), box(222, 158, 20, 4, '#8a6244') + l('M226 196V162M238 196V162', '#8a6244', 3) + [225, 231, 237].map((x, i) => box(x - 2.4, 150, 5, 8, [BLUE[0], GILT[0], WALL[0]][i])).join('')) },
      { half: 1, say: 'It\'s Odette, sir.', who: 'Odette', draw: () => half(hall45(h2, 34), face(ODETTE, 8, 32, 156)) },
      { half: 1, say: 'I think that\'s it. I think that\'s the most dreadful thing I\'ve ever heard.', who: 'King Leopold', draw: () => half(hall45(h2, 35), face({ ...LEOPOLD, brow: undefined, eyes: 'tired' }, 8, 32, 156, 1)) }] },
    { id: '45-queen', at: 44800, title: 'One that isn\'t him', page: [
      { half: 1, say: 'There\'s one that isn\'t you, sir. It\'s behind the door. I\'ve always wanted to give it a clean. Somebody\'s been at the eyes.', who: 'Odette', draw: () => half(hall45(h2, 41), face(ODETTE, 8, 32, 156, 1)) },
      { cap: 'It was a young woman in a crown. She was smiling, in a painted-on sort of way, and there was a curtain behind her. Odette got out a rag and a small bottle. The curtain came off first. It wasn\'t a curtain. It was a chessboard, and it had got a game on it.', draw: () => wide(hall45(W, 42, 1), frame(208, 92, 172, 158, box(0, 0, W, H, '#5b7d74') + l([140, 160, 180].map((x) => `M${x} 0Q${x + 6} 90 ${x} 200`).join(''), '#456359', 5) + f('M206 4Q196 60 214 96Q226 130 214 190H310V0Z', '#a88a62') + `<svg x="206" y="8" width="92" height="164" viewBox="206 8 92 164">${Array.from({ length: 40 }, (_, i) => box(210 + (i % 5) * 19, 14 + Math.floor(i / 5) * 19, 19, 19, (i % 5 + Math.floor(i / 5)) % 2 ? '#7a5a3f' : '#e5d3ab')).join('')}${[[258, 44, 0], [277, 82, 0], [239, 63, 1], [277, 25, 1]].map(([x, y, c]) => f(`M${x - 5} ${y + 7}h10l-2.500 -8h-5Z`, c ? INK : CREAM) + dot(x, y - 3, 4, c ? INK : CREAM)).join('')}</svg>` + face(HIGHQ, 128, 42, 132)), od(72, 194, 1.75, { arm: [24, -44], hold: f('M-6 -4q8 -9 17 -2q4 8 -4 11q-10 1 -13 -9Z', CREAM) })) },
      { half: 1, cap: 'Then she did the eyes. Whoever it was had put in a pair of kind ones, over the top. They\'d done it to every single picture of her in the country. The real ones were underneath.', draw: () => half(box(0, 0, h2, H, '#5b7d74'), face({ ...HIGHQ, eyes: 'wide', young: undefined }, 8, 32, 156), l('M120 60l18 -14M132 84l20 -6', CREAM, 2.4, 0.5)) },
      { half: 1, say: 'She isn\'t cruel.', who: 'King Leopold', draw: () => half(hall45(h2, 44), face({ ...LEOPOLD, brow: undefined }, 8, 32, 156)) },
      { half: 1, say: 'No. She\'s scared stiff.', who: 'Bram', draw: () => half(hall45(h2, 45), bust(11, 'think', 8, 30, 156)) }] },
    { id: '45-frame', at: 45000, title: 'The empty frame', page: [
      { cap: 'The battle was hard to follow. You\'d be fighting a man, and he\'d stop, and then you couldn\'t find him. Bram\'s side went round and tickled everything that was made of stone. It took until dusk. One of them turned out to be an actual statue, and he was very good.', draw: () => wide(hills45(W, H, 51), statue(214, 194, 1.5), statue(268, 192, 1.5, { arm: [15, -44] }), statue(322, 194, 1.5), [46, 98, 158].map((x, i) => man(x, 194, 1.45, { skin: '#d9a882', c: ['#a8453a', '#7b2d2a'], arm: i === 2 ? [20, -36] : [10, -40], hold: i === 2 ? l('M0 0q8 -8 14 -4q4 6 10 2', CREAM, 2.4) : l('M-4 4L16 -12', '#cfd6d6', 3) })).join(''), motes(W, H, 40, 9)) },
      { half: 1, cap: 'The next morning she came in with her box, and he was standing up. He\'d put a chair out. He\'d got the brush in his hand, the wrong way round.', draw: () => half(hall45(h2, 52, 1), leo(50, 194, 1.75, { arm: [18, -40], hold: l('M0 6V-14', '#8a6244', 2.4) }), at(122, 194, 1.2, l('M-12 0V-24H12V0M12 -24V-54', '#8a6244', 4) + box(-13, -27, 26, 5, WALL[0]))) },
      { half: 1, say: 'If you\'d sit there. I shall want to look at you. I ought to warn you that I\'m going to be very bad at it.', who: 'King Leopold', draw: () => half(hall45(h2, 53, 1), face({ ...LEOPOLD, brow: undefined }, 8, 32, 156)) },
      { cap: 'It had got one ear. It looked like a potato that\'s had some news. They hung it at the end of the mile, in the frame off the flag, and the guards came to see it. Nobody moved a muscle. One of them had to go outside.', draw: () => wide(hall45(W, 54, 1), frame(180, 78, 92, 108, box(0, 0, W, H, '#d9c79c') + f('M150 128Q148 100 166 100Q160 62 186 60Q212 64 200 100Q216 104 214 134Z', '#c98d5c') + f('M156 134V112Q180 102 210 114V134Z', BLUE[0]) + dot(176, 80, 3.4, INK) + dot(192, 76, 2.2, INK) + l('M174 92q9 4 17 -3', INK, 2.2) + f('M163 74q-9 0 -6 9q3 5 8 2Z', '#c98d5c') + l('M170 63q10 -12 24 0', '#8c8b88', 5)), od(96, 196, 1.65), leo(262, 196, 1.65, { flip: 1 }), statue(32, 198, 1.3), statue(330, 198, 1.3)) },
      { move: 1, say: 'It was on the back of her, in pencil. The black queen\'s taken the castle. She\'s come all that way, and she\'s sitting right in the middle of the other side. I\'d always thought that Black must be the brute. You\'ve got to look at who\'s doing the painting.', who: 'King Leopold', draw: () => wide(hall45(W, 57, 1), face({ ...LEOPOLD, brow: undefined }, 6, 26, 142), sheet(262, 104, 170, 112, [], { r: -2 }), at(262, 104, 1, serif('22... Qxd3', 0, -8, 34, INK, ' font-weight="700"') + box(-15, 12, 30, 34, GILT[1]) + box(-11, 16, 22, 26, CREAM), ' rotate(-2)')) }] },
  ];
};

const WORLDS = lights('gravenholt', [['#d3a865', '#8c6440'], ['#6a4a5a', '#382838']], [
  ['slant', false, [70, 60, 20, '#fff0c0'], ['#6c829c', '#d2b08e', '#f9d894'], ['#a5835f', '#82664f'], ['#c79f62', '#a07c50', '#725a47', '#483b3c']],
  ['varnish', false, [280, 108, 26, '#ffd07a'], ['#7a5a5c', '#c98a5a', '#f4bd68'], ['#8c6650', '#6a4c44'], ['#b88a4e', '#8f6b42', '#64503f', '#3d3236']],
  ['dusk', true, [180, 48, 13, '#fbe6bc'], ['#2a2440', '#634357', '#b57862'], ['#574050', '#3f2f40'], ['#7a5f4e', '#5a4845', '#40343c', '#27202b']],
  ['clean', false, [120, 44, 18, '#fffbe6'], ['#5f94ad', '#b8cfbf', '#f6e4b4'], ['#93876c', '#74694f'], ['#c9b170', '#9a935a', '#6a6f4c', '#414a3e']],
  ['sitting', false, [310, 56, 17, '#ffe9ae'], ['#8a6f86', '#dca083', '#fbd38a'], ['#9b7564', '#775653'], ['#d0a05c', '#a87a50', '#775848', '#49383f']],
]);
const frp = `<path d="M-13 0L-9 -36H12L9 0Z" fill="#bd8b38"/><path d="M-13 0L-9 -36H12L11 -33H-6L-9 -3H9L9 0Z" fill="#efc66b"/><path d="M-9 -4L-6 -32H8L6 -4Z" fill="#6b3340"/><path d="M-4 -5Q-4 -15 1 -16Q6 -15 5 -5Z" fill="#e6bd9c"/><circle cx="1" cy="-20" r="4.500" fill="#e6bd9c"/><path d="M-4 -22Q-3 -27 1.500 -27Q6 -26 6 -21Q2 -24 -4 -22Z" fill="#8b7a6c"/>`;
const stp = `<path d="M-10 0V-5H10V0ZM-7 -5V-8H7V-5Z" fill="#85786d"/><path d="M-5 -8V-17H-1V-8ZM1 -8V-17H5V-8Z" fill="#b7a68f"/><path d="M-8 -16L-7 -33Q0 -37 7 -33L8 -16Z" fill="#ddd0b8"/><path d="M2 -35Q5 -35 7 -33L8 -16H3Z" fill="#b7a68f"/><circle cx="0" cy="-41" r="6" fill="#ddd0b8"/><path d="M-6.500 -41Q-7 -49 0 -49Q7 -49 6.500 -41Z" fill="#b7a68f"/><path d="M11 0V-46M9 -46L11 -53L13 -46Z" stroke="#85786d" stroke-width="1.600" fill="#85786d"/>`;
const cyp = `<path d="M-1.500 0H1.500V-6H-1.500Z" fill="#382f36"/><path d="M0 -58Q-11 -28 -7 -5Q0 -1 7 -5Q11 -28 0 -58Z" fill="#6f7447"/><path d="M0 -58Q11 -28 7 -5Q4 -3 2 -3Q6 -28 0 -58Z" fill="#4b5034"/>`;
const easp = `<path d="M-13 0L-3 -40M13 0L3 -40M0 0V-40M-13 -11H13" stroke="#86654c" stroke-width="2.400"/><path d="M-11 -34H11V-12H-11Z" fill="#f7ecd3"/><path d="M-7 -14Q-6 -22 0 -22Q6 -22 7 -14Z" fill="#6b3340"/><circle cx="0" cy="-26" r="4" fill="#e6bd9c"/>`;
const rockg = `<path d="M-20 0L-14 -14L-4 -11L4 -21L14 -9L20 0Z" fill="#b58a5a"/><path d="M4 -21L14 -9L20 0H7Z" fill="#5b4843"/><path d="M-14 -14L-4 -11L-7 0H-12Z" fill="#86654c"/>`;
const gorse = `<path d="M-15 0Q-20 -11 -9 -15Q-2 -23 7 -15Q19 -12 15 0Z" fill="#4b5034"/><circle cx="-8" cy="-9" r="2.200" fill="#efc66b"/><circle cx="-1" cy="-15" r="2.200" fill="#efc66b"/><circle cx="7" cy="-11" r="2.200" fill="#efc66b"/><circle cx="2" cy="-6" r="2" fill="#efc66b"/><circle cx="-12" cy="-4" r="1.800" fill="#efc66b"/><circle cx="11" cy="-4" r="1.900" fill="#efc66b"/>`;
const PROPS = [[prop(17, gorse, 1), 20, 23, 9], [prop(9, cyp, 1), 14, 60, 8], [prop(18, rockg), 22, 22, 7], [prop(12, stp), 15, 53, 5], [prop(12, frp), 15, 37, 4], [prop(13, easp), 16, 41, 3]];
const HORIZON = 'M-10 230V142L24 118L46 130L88 96L118 122L146 112L176 138H270L300 120L328 132L360 102L392 124L410 116V240H-10Z';
const beyond = (a, b) => `<path d="M88 96L118 122L112 140L98 120ZM360 102L392 124L384 142L370 122ZM300 120L328 132L322 146L308 134Z" fill="${b}" opacity=".65"/><path d="M150 138V126H296V138ZM148 126L154 119H292L298 126ZM214 126V108H232V126ZM212 108L223 98L234 108Z" fill="${b}"/>${Array.from({ length: 13 }, (_, i) => `<path d="M${157 + i * 10.4} 137v-6q2 -3 4 0v6Z" fill="#ffe3a0" opacity=".8"/>`).join('')}<path d="M-10 152H410V204H-10Z" fill="${a}" opacity=".2"/><path d="M40 -10L-30 210H40L120 -10ZM190 -10L110 210H190L262 -10ZM330 -10L250 210H310L380 -10Z" fill="#ffe3a0" opacity=".09"/>`;
const PLACES = places(`
Sideways Light | It's got to come in somehow. There's only the one window tax.
Hat Stand | It blinked.
Two Hours and Ten | It's the house record. It was a wasp that did for it.
The First of Him | He's twenty. He's trying not to laugh.
The Second Morning | He'd got a cold.
Day One Hundred | Somebody's told him about his chin.
A Birthday | You can see a bit of cake.
Velvet Rope | Don't lean. It's a guard.
Boy Holding Something | It was a paint pot. He's a bishop now.
A Seat Halfway | It's for looking from.
Window Tax | It's dark in all the cottages. Well, it was.
Five Thousand and Something | You see the mouth?
Second Opinion | He's gone up it again.
Varnish | It wants eight days to dry. The king's still tacky.
Fly | It's painted on. No, it isn't.
Looking at You | He's quite pleased to see you.
Looking at You Still | He'd just asked how she was.
Just Behind You | Don't turn round. It's only him again.
Mirror | There was one in every room by then.
A Broken Wrist | She did that one left-handed. It's rather better.
It's, Er | He's had forty years.
Odette's Peg | It's got no name on it. It's got one now.
A Pale Square | There was a picture here.
Behind the Door | They'd hung a coat on her.
A Rag and a Small Bottle | It's mostly spit. Don't tell him.
Not a Curtain | It's got squares.
Every Picture of Her | They'd sent a man round with a pot of blue.
Kind Eyes | They're ever so well done. They're on all of them.
The Ones Underneath | Oh, love.
What's in the Light | It's dust. It's ninety per cent king.
Cypress | It isn't one of ours. We asked.
Tickle | Nothing. This one's good.
An Actual Statue | He's a duke. He's been dead since the spring.
Pins and Needles | He got the whole left leg, sir. He never said a word.
The Wrong Way Round | The hairy end, sir.
Chair, Put Out | She didn't know what to do with her hands.
Rather Bad at It | He's got the tongue out. That always helps.
One Ear | It was going so well.
Potato That's Had Some News | It's a speaking likeness.
Had to Go Outside | You could hear him from here.
Wet Red | It's only paint. He's sat in it.
Portrait of Bram | It's from memory. It's mostly hat.
Portrait of a Guard | He's asked for it not to move.
Drawing Class | It's Thursdays. It's everybody. It's awful.
One of Her Children | He's got her nose. The king did it twice.
Clock | You can hear it all the way down. It's a mile of tick.
Windows, Back | They've knocked them all out again.
Fourteen Thousand Hooks | They're giving the pictures back. Nobody wants one.
The End of the Mile | It's her, with one ear. People come from all over.
The Gallery | Most of it's empty now. They fly kites in it.`);

const grd = f('M-16 -34L-14 -78Q0 -88 14 -78L18 -34Q0 -28 -16 -34Z', STONE[0]) + f('M4 -85Q11 -82 14 -78L18 -34Q12 -30 7 -30Z', STONE[1]) + l('M-14 -70L16 -46M-15 -48H17M-6 -62L-8 -34M6 -66L9 -34', STONE[2], 1.5) + dot(2, -95, 11, STONE[0]) + f('M6 -106Q13 -102 13 -95Q13 -87 7 -84Q10 -95 6 -106Z', STONE[1]) + f('M-11 -96Q-13 -114 2 -115Q17 -114 15 -96Q2 -103 -11 -96Z', STONE[1]) + f('M5 -115Q17 -114 15 -96Q11 -99 7 -100Z', STONE[2]) + f('M-6 -113Q-2 -132 16 -124Q4 -120 4 -112Z', STONE[2]) + dot(9, -95, 1.3, STONE[3]) + l('M12 -72L30 -64', STONE[1], 7);
const WAR = {
  army: {
    foot: { gait: 'march', body: grd + dot(32, -64, 4.4, STONE[0]) + l('M32 -2V-138', STONE[2], 3.6) + f('M32 -158L39 -136H25Z', STONE[0]) + f('M32 -158L39 -136H33Z', STONE[2]) + f('M12 -62Q24 -68 34 -60Q35 -36 23 -26Q11 -36 12 -62Z', STONE[1]) + f('M23 -65Q30 -64 34 -60Q35 -36 23 -26Z', STONE[2]) + box(18, -54, 10, 12, GILT[0]) + box(20, -52, 6, 8, STONE[2]), legs: [[-6, -36, 36, 9, STONE[1]], [8, -36, 36, 9, STONE[2]]] },
    second: { gait: 'march', body: grd + dot(32, -64, 4.4, STONE[0]) + l('M34 -62L48 -112', STONE[0], 5) + f('M44 -110L50 -128L55 -108Z', STONE[0]) + l('M28 -64L42 -58', GILT[1], 4) + box(-34, -86, 26, 44, GILT[0]) + box(-31, -83, 20, 38, WALL[0]) + at(-21, -56, 0.5, him(0, 0, 1, 0.9)), legs: [[-6, -36, 36, 9, STONE[1]], [8, -36, 36, 9, STONE[2]]] },
    flag: (s) => l('M0 0V-150', HILL[3], 3.4) + f(`M0 -150Q24 ${-157 - s * 4} 56 ${-149 + s * 3}V${-101 + s * 3}Q24 ${-109 - s * 3} 0 -102Z`, OLIVE[0]) + box(16, -145 - s, 25, 34, GILT[0]) + box(34, -145 - s, 7, 34, GILT[1]) + box(20, -141 - s, 17, 26, OLIVE[0]), dust: '#e6c98c' },
  stone: ({ pawn, ring, ball, box, part, drum, cut, M, V, pole, spear }) => { const o = [pawn(), part(0.178, M(-0.02, 1.02, 0, 0, 0, 0.1), 0, 0, Math.PI * 2, 0, 1.6), drum(0.18, 0.2, 0.05, M(-0.02, 1.0, 0, 0, 0, 0.1), 1, 1), box(0.03, 0.12, 0.03, M(0.17, 1.03, 0, 0, 0, 0.1), 1)]; for (let i = 0; i < 6; i++) o.push(drum(0.028, 0.04, 0.12, M(0.1 - i * 0.05, 1.24 - Math.pow((i - 2) / 3, 2) * 0.05, 0, 0, 0, (i - 2) * 0.35), 0)); const F = (x, y, z, w, h, g) => [box(0.035, 0.045, w, M(x, y + h / 2, z), g), box(0.035, 0.045, w, M(x, y - h / 2, z), g), box(0.035, h + 0.045, 0.045, M(x, y, z + w / 2), g), box(0.035, h + 0.045, 0.045, M(x, y, z - w / 2), g)]; o.push(...F(0.27, 0.62, -0.04, 0.34, 0.42, 1), box(0.012, 0.38, 0.3, M(0.255, 0.62, -0.04), 3), box(0.02, 0.38, 0.3, M(0.24, 0.62, -0.04), 0), ring(0.2, 0.024, M(0, 0.48, 0, Math.PI / 2, 0, 0), 1), drum(0.32, 0.34, 0.05, M(0, 0.025, 0), 0), box(0.02, 0.06, 0.2, M(0.33, 0.04, 0), 1), ...spear(0.06, 0.36, 1.75, 0.06)); return o; },
  mat: [[0.082, 0.074, 0.064], [0.34, 0.305, 0.26], [1, 0.8, 0.4], [0.084, 0.062, 0.05], 0.82], best: 'nkb',
  lines: ['There\'s nobody here but statues, sir. There\'s one more than there was.', 'I leaned on one. He said "Excuse me."', 'Nobody\'s moved for three hours. Harris has gone cross-eyed.', 'I\'ve put my coat on the enemy.', 'There\'s a pigeon on their captain. He\'s letting it. He\'s magnificent.', 'We blinked. They\'re over there now.', 'It\'s him again, sir. It\'s him in a blue one.', 'We captured a gallery. It\'s all of Tuesday.', 'They\'re holding a pose. It\'s "Charge".', 'I threw a stone at him. He caught it. He is it.', 'The dust\'s lovely, sir. It\'s all gold. Somebody ought to paint it.', 'Venn tried it on them. He stood dead still. They\'ve dusted him.', 'You\'ve got to tickle them. It\'s in the ribs, sir. No, HIS ribs.', 'They\'ve dropped the frames over us. We\'re worth a fortune.', 'I looked at the picture, and it looked behind me. So I turned round. That\'s how they got the flank.', 'That one sneezed. All the others looked at him, without moving. It was horrible.', 'We\'ve had our portraits done. It\'s only the outlines. In arrows.', 'It\'s the front steps. There are two of them on every step, and I couldn\'t tell you which are which.', 'They\'re the oldest guards. There\'s ivy on one.', 'He\'s at the far end. It\'s a mile. He\'s sitting very still, and he wants to know if we\'ve wiped our feet.'],
};
const AIR = { n: 90, tones: ['#ffe9b0', '#fff6da', '#f3c877'], born(p, w, h, first, rnd) { p.w = w; p.h = h; p.x = rnd(-0.05, 1.05) * w; p.y = rnd(0, 1) * h; p.a = rnd(0, 6); p.b = rnd(0.3, 1); p.v = rnd(3, 9); p.r = rnd(0.7, 1.9); p.life = 1e9; }, move(p, dt, wind, u) { p.a += dt * p.b; p.x += (Math.sin(p.a) * 5 + wind * 4 + 2) * u * dt; p.y += (Math.cos(p.a * 0.7) * 4 + p.v * 0.5) * u * dt; if (p.y > p.h + 5) p.y = -4; if (p.x > p.w * 1.06) p.x = -5; }, draw(g, p, u) { const s = (p.x + p.y * 0.42) / (150 * u), q = s - Math.floor(s), in1 = q < 0.42 ? Math.sin((q / 0.42) * Math.PI) : 0; g.globalAlpha = (0.07 + 0.72 * in1) * (0.65 + 0.35 * Math.sin(p.a * 3)); g.beginPath(); g.arc(p.x, p.y, p.r * u * p.z, 0, 6.3); g.fill(); if (in1 > 0.6 && p.r > 1.5) { g.globalAlpha = 0.12 * in1; g.beginPath(); g.arc(p.x, p.y, p.r * 3.4 * u * p.z, 0, 6.3); g.fill(); } } }; // dust; and it's only there while it's in the light
const call = (tone, k) => { [0, 1, 2, 3, 4].forEach((d, i) => { tone({ freq: i % 2 ? 1050 : 1340, dur: 0.035, type: 'square', gain: 0.012, delay: d }); tone({ freq: i % 2 ? 210 : 260, dur: 0.05, type: 'triangle', gain: 0.022, delay: d }); }); [[0.35, 0.34], [0.8, 0.26], [1.4, 0.4], [2.3, 0.2], [2.6, 0.2], [2.9, 0.5]].forEach(([d, n], i) => tone({ freq: 3100 + (i % 2) * 900, dur: n, noise: true, gain: 0.007, delay: d, slide: i % 2 ? 1.3 : 0.75 })); if (k > 0.45) [[5, 196], [5.6, 247], [6.2, 294], [6.8, 233]].forEach(([d, q]) => { tone({ freq: q, dur: 1.4, type: 'triangle', gain: 0.013, delay: d }); tone({ freq: q * 1.5, dur: 1.2, type: 'sine', gain: 0.005, delay: d + 0.08 }); }); if (k > 0.85) tone({ freq: 640, dur: 0.16, noise: true, gain: 0.022, delay: 8, slide: 2.2 }); }; // a mile of tick; a brush on canvas; and, right at the end, a guard trying not to
const LAND = { name: 'Gravenholt', queen: 'King Leopold Graven, the Portrait', worlds: WORLDS, places: PLACES, seat: gallery, seatW: 114, home: 'The Gallery', kind: 'gravenholt', props: PROPS, horizon: HORIZON, beyond, war: WAR, air: AIR, call };

return { LAND, STORY: GRAVENHOLT };
})();

export const LAND46 = (() => {
// The forty-sixth land: Emberwatch, next door to the mountain. Queen Runa, who'll burn your tents to save a village, and a fire that nobody started.

const SMOKE = ['#4a3f4a', '#8f6157', '#dd8a4e'], GRASS = ['#e0a94f', '#b3763a', '#7c4c33', '#48302f'], BURNT = ['#4a4147', '#332c34', '#221d26', '#16131b'], FIRE = ['#ffe9a6', '#ffb545', '#ee6a2b', '#b13a26'], IRON = ['#8b9299', '#5d656e', '#363c46'], HIDE = ['#9a6c48', '#6d4a36', '#452f28'], TEAL = ['#4d8f92', '#2f666d', '#1d434d'], CREAM = '#f3e4c8', INK = '#15111a', BRASS = ['#dfae55', '#a07730'];
const RUNA = { skin: 1, hair: 'braid', tint: 'red', brow: 'hard', scar: 1, chest: ['jerkin', HIDE, TEAL] };
const SOOT = { skin: 3, hair: 'wild', tint: 'black', young: 1, eyes: 'wide', head: ['cap', TEAL, BRASS], chest: ['jerkin', TEAL, HIDE] };

const flame46 = (x, y, s, i = 0) => at(x, y, s, f(['M0 0Q-15 -3 -12 -19Q-10 -28 -4 -32Q-5 -24 -1 -23Q-4 -38 6 -50Q4 -36 10 -29Q17 -18 12 -6Q8 0 0 0Z', 'M0 0Q-17 -4 -13 -22Q-9 -34 -10 -44Q-1 -36 1 -26Q6 -32 5 -40Q16 -24 13 -9Q9 0 0 0Z', 'M0 0Q-13 -2 -12 -14Q-11 -24 -3 -31Q-2 -46 4 -56Q7 -42 5 -32Q14 -28 13 -13Q11 0 0 0Z'][i % 3], FIRE[2]) + f('M0 0Q-9 -3 -7 -13Q-5 -20 0 -24Q0 -31 4 -36Q4 -25 7 -19Q11 -8 0 0Z', FIRE[1]) + f('M0 0Q-5 -3 -3 -9Q0 -13 2 -18Q7 -8 0 0Z', FIRE[0]));
const line46 = (x0, x1, y, s, seed = 4) => { const R = rng(seed + 20); R(); const n = Math.round((x1 - x0) / (17 * s)); return Array.from({ length: n }, (_, i) => flame46(x0 + (i + 0.5) * ((x1 - x0) / n) + (R() - 0.5) * 6, y + (R() - 0.5) * 5, s * (0.55 + R() * 0.7), i)).join(''); };
const ash = (w, h, n, seed = 5) => { const R = rng(seed); R(); return Array.from({ length: n }, () => at(R() * w, R() * h, 0.6 + R() * 0.8, f('M-3 0L0 -2L3 0L1 2Z', R() > 0.25 ? '#d8cabc' : FIRE[1]), ` rotate(${Math.round(R() * 180)})`)).join(''); };
const mount = (x, y, s, on = 1) => at(x, y, s, f('M-120 0L-34 -96L-20 -88L-4 -100L14 -90L30 -98L122 0Z', BURNT[1]) + f('M30 -98L122 0H40L20 -50L36 -70Z', BURNT[2]) + (on ? f('M-34 -96L-20 -88L-4 -100L14 -90L30 -98L24 -82Q12 -76 4 -84Q-8 -72 -26 -80Z', FIRE[2]) + f('M-20 -88L-4 -100L14 -90L8 -84Q-4 -78 -20 -88Z', FIRE[1]) + glow(-2, -100, 40, FIRE[1], 0.22) : '') + [[-4, -118, 13], [10, -138, 18], [-8, -160, 22]].map(([a, b, r], i) => dot(a, b, r, '#4a3f4a', 0.75 - i * 0.16)).join(''));
const veld = (w, h, seed = 3, sky = SMOKE, mx) => bands(w, h * 0.7, sky, seed) + (mx === undefined ? '' : mount(mx, h * 0.62, 0.72)) + f(`M-4 ${h * 0.6}Q${w * 0.3} ${h * 0.54} ${w * 0.6} ${h * 0.61}T${w + 4} ${h * 0.58}V${h + 4}H-4Z`, GRASS[2]) + f(`M-4 ${h * 0.74}Q${w * 0.4} ${h * 0.67} ${w + 4} ${h * 0.75}V${h + 4}H-4Z`, GRASS[1]) + scatter(0, h * 0.72, w, h * 0.3, Math.round(w / 7), seed, (R, i) => l('M-3 4l-4 -13M0 4l0 -16M3 4l5 -12', i % 3 ? GRASS[0] : GRASS[2], 1.7), { turn: 14 }) + ash(w, h, Math.round(w / 9), seed);
/** Inside the Break: thick walls, hooks, a slit with the mountain in it. */
const keep = (w, seed = 4) => box(0, 0, w, 204, IRON[2]) + Array.from({ length: Math.ceil(w / 38) * 5 }, (_, i) => { const c = Math.ceil(w / 38), r = Math.floor(i / c); return box((i % c) * 38 - (r % 2) * 19 + 2, r * 31 + 2, 34, 27, i % 4 === seed % 4 ? '#454c57' : '#3e444f'); }).join('') + (w > 200 ? [w * 0.5] : [w * 0.78]).map((x) => box(x - 30, 30, 60, 26, INK) + `<svg x="${x - 27}" y="33" width="54" height="20" viewBox="${x - 27} 33 54 20">${bands(w, 60, SMOKE, 3)}${mount(x, 56, 0.2)}</svg>`).join('') + l(`M0 92H${w}`, HIDE[2], 5) + Array.from({ length: Math.floor(w / 44) }, (_, i) => at(i * 44 + 16, 94, 0.62, i % 2 ? bucket() : l('M0 0V44', HIDE[0], 5) + f('M-14 44H14L10 60H-10Z', IRON[1]))).join('') + box(0, 160, w, 44, BURNT[2]) + box(0, 160, w, 4, HIDE[1]);
function bucket(c = IRON) { return f('M-13 12H13L9 40H-9Z', c[0]) + f('M5 12H13L9 40H4Z', c[1]) + `<ellipse cx="0" cy="12" rx="13" ry="3.500" fill="${c[2]}"/>` + l('M-12 12Q0 -14 12 12', c[1], 2.4); }
const hand46 = (x, y, s, i = 0, o = {}) => man(x, y, s, { skin: ['#d9a882', '#a5704c', '#7a4c34', '#c99068'][i % 4], c: i % 2 ? TEAL : HIDE, legs: BURNT[1], hair: null, hat: f('M-12 -44Q-13 -59 0 -59Q13 -59 12 -44Z', IRON[0]) + f('M4 -59Q13 -58 12 -44H6Q8 -53 4 -59Z', IRON[1]) + f('M-17 -44H16L12 -41H-14Z', IRON[2]) + f('M-9 -37Q0 -33 9 -37V-29Q0 -25 -9 -29Z', TEAL[0]), ...o });
const swat = l('M0 26V-34', HIDE[1], 3.4) + f('M-11 -34H11L13 -58Q0 -64 -13 -58Z', HIDE[0]) + l('M-6 -36v-22M0 -36v-24M6 -36v-22', HIDE[2], 1.6);

/** The Break. There isn't a tree, or a blade, or a splinter, for a hundred yards. k = 0 … 1. */
function thebreak(k = 1, lit = false) {
  const g = lit ? FIRE[1] : '#3a2c2c', W = 24 + k * 48; let o = `<ellipse cx="0" cy="3" rx="${W + 34 + k * 14}" ry="${9 + k * 7}" fill="${GRASS[0]}"/><ellipse cx="0" cy="3" rx="${W + 28 + k * 12}" ry="${7 + k * 6}" fill="${BURNT[1]}"/><ellipse cx="0" cy="2" rx="${W + 16 + k * 6}" ry="${4.500 + k * 4}" fill="${BURNT[0]}"/>`;
  const tower = (x, w, h, t) => f(`M${x - w - 3} 0L${x - w} ${-h}H${x + w}L${x + w + 3} 0Z`, IRON[0]) + f(`M${x + w * 0.2} ${-h}H${x + w}L${x + w + 3} 0H${x + w * 0.4}Z`, IRON[1]) + box(x - w - 3, -h - 5, w * 2 + 6, 6, IRON[1]) + [-1, 0, 1].map((q) => box(x + q * w - 2.4, -h - 9, 4.8, 5, IRON[0])).join('') + l(`M${x - w - 1} ${-h * 0.36}H${x + w + 1}M${x - w - 0.5} ${-h * 0.68}H${x + w + 0.5}`, IRON[2], 1.1) + f(`M${x - 1.8} ${-h * 0.76}v-7q1.800 -3 3.600 0v7Z`, g) + (t ? `<g transform="translate(${x} ${-h - 9})">${box(-1.2, -9, 2.4, 9, IRON[2])}${f('M-7 -9H7L5 -5H-5Z', IRON[2])}${lit ? `<g transform="scale(.3)">${flame46(0, -30, 1, Math.abs(Math.round(x)))}</g>` : ''}</g>` : '');
  if (k > 0.55) o += tower(-W * 0.62, 8, 40, 0) + tower(W * 0.62, 8, 40, 0);
  const H = 17 + k * 15; o += f(`M${-W - 5} 0L${-W} ${-H}H${W}L${W + 5} 0Z`, IRON[0]) + f(`M${W * 0.4} ${-H}H${W}L${W + 5} 0H${W * 0.46}Z`, IRON[1]) + l(`M${-W - 2} ${-H * 0.38}H${W + 2}M${-W - 1} ${-H * 0.7}H${W + 1}`, IRON[2], 1.1) + Array.from({ length: Math.round(W / 4.6) }, (_, i) => box(-W + 1 + i * 9.4, -H - 5, 5.4, 6, IRON[i % 3 ? 0 : 1])).join('') + Array.from({ length: Math.round(W / 8) }, (_, i) => f(`M${-W + 9 + i * 16} ${-H * 0.44}v-6q1.500 -3 3 0v6Z`, g)).join('');
  o += tower(-W, 7 + k * 3, H + 12 + k * 10, 1) + tower(W, 7 + k * 3, H + 12 + k * 10, 1);
  const w = 9 + k * 8, h = H + 18 + k * 34; o += tower(0, w, h, k > 0.25) + f(`M-6 0v-10q6 -7 12 0v10Z`, IRON[2]) + l('M-3 0v-12M0 0v-13M3 0v-12', IRON[0], 1);
  if (k > 0.4) o += box(-w - 5, -h * 0.62, w * 2 + 10, 3, HIDE[1]) + [-1, -0.4, 0.4, 1].map((q) => l(`M${q * (w + 1)} ${-h * 0.62 + 3}v3`, HIDE[2], 1) + `<g transform="translate(${q * (w + 1)} ${-h * 0.62 + 5}) scale(.19)">${bucket(BRASS.concat(HIDE[2]))}</g>`).join('');
  if (k > 0.8) o += l(`M${w - 2} ${-h - 9}v-27`, IRON[2], 1.8) + f(`M${w - 2} ${-h - 36}q15 -5 30 1v20q-15 -6 -30 0Z`, FIRE[2]) + `<g transform="translate(${w + 13} ${-h - 34}) scale(.38)">${bucket([CREAM, '#cbb795', HIDE[2]])}</g>` + [-0.36, 0.36].map((q) => l(`M${q * W} ${-H - 4}l${q > 0 ? 9 : -9} 12`, HIDE[0], 2)).join('');
  if (lit) o += line46(-W - 40, -W - 20, 1, 0.24, 3) + line46(W + 22, W + 42, 1, 0.24, 6);
  return at(0, 0, 0.95, o);
}

const EMBERWATCH = (panel) => {
  const W = 360, H = 200, h2 = 172, wide = (...p) => panel(W, ...p), half = (...p) => panel(h2, ...p);
  const NIGHTS = ['#1b1626', '#3e2430', '#8f3d2a'];
  const runa = (x, y, s, o = {}) => man(x, y, s, { skin: '#e0b08c', c: HIDE, legs: BURNT[1], hair: '#a5452f', ...o });
  const tent = (x, y, s, burnt) => at(x, y, s, f('M-26 0L0 -36L26 0Z', burnt ? BURNT[1] : CREAM) + f('M0 -36L26 0H8Z', burnt ? BURNT[2] : '#cbb795') + f('M-5 0L0 -20L5 0Z', INK) + (burnt ? '' : l('M0 -36v-6', HIDE[2], 2)));
  return [
    { id: '46-open', at: 45001, title: 'Emberwatch', opening: true, page: [
      { cap: 'You could smell it a day before you got there. The sky was orange at the bottom. The grass was burning in long lines, quite neatly, as if somebody had ruled it. They put the tents up in a nice flat place by a stream, and had their supper, and went to bed.', draw: () => wide(veld(W, H, 3, SMOKE, 270), line46(-4, 110, 128, 0.5, 3), line46(270, 364, 132, 0.6, 5), at(196, 138, 0.62, thebreak(1, true)), tent(52, 184, 1), tent(112, 190, 1.15), tent(172, 184, 0.95), king(238, 194, 1.45)) },
      { half: 1, say: 'Up! Everybody up! You\'ve got four minutes. Bring your boots.', who: 'A woman with a torch', draw: () => half(veld(h2, H, 4, NIGHTS), glow(150, 60, 90, FIRE[1], 0.25), face(RUNA, 8, 32, 156)) },
      { half: 1, cap: 'They stood on the bank in their nightshirts, and they watched her set light to the camp. She did it very thoroughly. She did the washing.', draw: () => half(veld(h2, H, 5, NIGHTS), tent(40, 172, 1.05, 1), tent(120, 176, 1.15, 1), line46(6, 168, 176, 1.05, 7), glow(86, 130, 90, FIRE[1], 0.2), [24, 60, 100, 140].map((x) => at(x, 210, 1.05, f('M-19 0L-15 -25Q0 -35 15 -25L19 0Z', INK) + dot(0, -40, 10, INK))).join('')) },
      { half: 1, say: 'That\'s six tents, some bacon, and four and six for the matches. I\'ll send you the bill.', who: 'Queen Runa', draw: () => half(veld(h2, H, 6, NIGHTS), glow(30, 80, 80, FIRE[1], 0.25), face(RUNA, 8, 32, 156, 1)) }] },
    { id: '46-village', at: 45200, title: 'The other side of it', page: [
      { cap: 'It came down off the hill at about five. It was as tall as a church, and it was making a noise like a river. It got to where the camp had been, and there was nothing there for it to eat. It stood about. It went out. There was a village just behind them. Nobody in it had so much as woken up.', draw: () => wide(bands(W, H * 0.7, ['#241a28', '#6a2f2a', '#d8622c'], 11), f('M-4 116Q90 96 180 112T364 104V204H-4Z', BURNT[2]), line46(-6, 226, 122, 1.35, 8), glow(90, 90, 110, FIRE[1], 0.25), f('M-4 140Q120 128 240 142T364 136V204H-4Z', BURNT[1]), [[276, 0], [314, 1], [346, 0]].map(([x, i]) => at(x, 156 - i * 9, 0.85, box(-15, -18, 30, 18, CREAM) + f('M-20 -17L0 -36L20 -17Z', HIDE[1]) + box(-4, -11, 8, 11, HIDE[2]))).join(''), [120, 158, 196].map((x, i) => hand46(x, 196, 1.25, i, { hold: swat, arm: [16, -30] })).join(''), runa(238, 198, 1.4)) },
      { half: 1, say: 'You might have said.', who: 'Bram', draw: () => half(veld(h2, H, 12), bust(11, 'think', 8, 30, 156)) },
      { half: 1, say: 'I did say. I said "Up".', who: 'Queen Runa', draw: () => half(veld(h2, H, 13), face(RUNA, 8, 32, 156)) },
      { half: 1, cap: 'She\'d got a list, on the back of a door. It was everything that she\'d ever set fire to, so as to save something else. There were barns on it. There was a library. The one at the top said, "Ours. June. Mum\'s chair."', draw: () => half(keep(h2, 14), box(26, 8, 120, 156, HIDE[0]), box(32, 14, 108, 144, HIDE[1]), dot(132, 90, 4, BRASS[0]), ['Ours. June. Mum\u2019s chair.', 'Hodge\u2019s barn.', 'Hodge\u2019s other barn.', 'The library.', 'A bridge. Sorry.', '6 tents. Bacon.'].map((t, i) => `<text x="38" y="${36 + i * 22}" font-size="${i ? 11 : 9.4}" fill="${CREAM}" font-family="Georgia, serif" font-style="italic">${t}</text>`).join('')) }] },
    { id: '46-night', at: 45400, title: 'How you do it', page: [
      { cap: 'He went out with them, after that. You don\'t throw water at it. There isn\'t any. You get round in front, and you light another one, a small one, and you walk it backwards till they meet. You\'ve got to know what you can do without. She was never wrong about it, and it cost her something every time.', draw: () => wide(veld(W, H, 21, NIGHTS, 80), line46(-4, 130, 142, 0.95, 9), line46(190, 330, 176, 0.5, 11), glow(60, 110, 90, FIRE[1], 0.2), hand46(214, 172, 1.1, 0, { arm: [16, -14], hold: l('M0 0L14 16', IRON[2], 3) + dot(16, 18, 4, FIRE[1]) }), hand46(262, 176, 1.15, 1, { arm: [16, -14], hold: l('M0 0L14 16', IRON[2], 3) + dot(16, 18, 4, FIRE[1]) }), king(318, 196, 1.5), runa(166, 196, 1.5, { arm: [18, -42] })) },
      { half: 1, say: 'Why does anybody live here?', who: 'Bram', draw: () => half(veld(h2, H, 22, NIGHTS), bust(11, 'idle', 8, 30, 156)) },
      { half: 1, say: 'Someone\'s got to be next to it. If it isn\'t me, then it\'s the next lot along. And they\'ve got a school.', who: 'Queen Runa', draw: () => half(veld(h2, H, 23, NIGHTS), face(RUNA, 8, 32, 156, 1)) }] },
    { id: '46-mountain', at: 45600, title: 'It isn\'t a proper one', page: [
      { cap: 'You could see it from the wall. It was right there. It filled up all of the west. It didn\'t throw anything, and it didn\'t pour. It just burned at the top, very evenly, day and night, at exactly the same height.', draw: () => wide(bands(W, H, ['#1b1626', '#4a2632', '#a8472c'], 31), mount(196, 178, 1.42), box(-4, 166, 368, 40, IRON[2]), [0, 1, 2, 3, 4, 5, 6, 7].map((i) => box(-4 + i * 48, 152, 28, 16, IRON[2])).join(''), at(60, 170, 1.4, runa(0, 0, 1)), at(306, 170, 1.4, king(0, 0, 1)), ash(W, H, 40, 9)) },
      { half: 1, say: 'It isn\'t a proper one. I\'ve been up a proper one. It\'s got no roots to it. It isn\'t on the old maps. There was a hill there, with a big house on. There was skating.', who: 'Queen Runa', draw: () => half(keep(h2, 32), face(RUNA, 8, 32, 156)) },
      { cap: 'It was in the first log. It was three hundred years old, and it was in pencil, and the writing was all over the place. "Quarter past nine. Snowing. Light in the big house went out. Then the hill lit. Nobody went near. Nobody lit it. It was as if it had thought of something."', draw: () => wide(box(0, 0, W, H, BURNT[1]), at(180, 100, 1, box(-140, -86, 280, 172, '#d9c39a') + f('M-140 86V60Q-120 66 -118 86ZM140 -86V-52Q118 -56 110 -86Z', BURNT[1]) + ['Quarter past nine. Snowing.', 'Light in the big house went out.', 'Then the hill lit. Nobody went near.', 'Nobody lit it.', 'It was as if it had thought of something.'].map((t, i) => `<text x="${-116 + (i % 2) * 8}" y="${-48 + i * 27}" font-size="${i === 4 ? 12.5 : 14}" fill="#4b3a34" font-family="Georgia, serif" font-style="italic" transform="rotate(${[-1, 1, -2, 1, -1][i]})">${t}</text>`).join(''), ' rotate(-2)'), dot(326, 172, 8, BURNT[3], 0.6), dot(338, 160, 4, BURNT[3], 0.6)) },
      { half: 1, say: 'That\'s the night that the game stopped.', who: 'Bram', draw: () => half(keep(h2, 34), bust(11, 'wow', 8, 30, 156)) },
      { half: 1, say: 'I think that it\'s angry. I\'ve always thought so. I only wish that I knew who with. I\'d go round and make them say sorry.', who: 'Queen Runa', draw: () => half(keep(h2, 35), face({ ...RUNA, brow: undefined }, 8, 32, 156, 1)) }] },
    { id: '46-kettle', at: 45800, title: 'Left on', page: [
      { half: 1, cap: 'He looked at it for a good while. He\'d had an uncle and an aunt who had got a row that they\'d never finished. They were very polite. You couldn\'t touch the door handles.', draw: () => half(keep(h2, 41), bust(11, 'think', 8, 30, 156)) },
      { half: 1, say: 'It isn\'t angry. It\'s been left on.', who: 'Bram', draw: () => half(keep(h2, 42), bust(11, 'idle', 8, 30, 156)) },
      { half: 1, say: 'Left on?', who: 'Queen Runa', draw: () => half(keep(h2, 43), face({ ...RUNA, brow: undefined }, 8, 32, 156)) },
      { cap: 'It was like a kettle. Everybody had gone home, and nobody had gone back in to see to it. It would have been somebody\'s job. They\'d all been given a kingdom, and they\'d all thought that it was one of the others. It had been up there for three hundred years, wondering if it was all right to stop.', draw: () => wide(bands(W, H, ['#120f1c', '#241a28', '#4a2632'], 44), mount(180, 206, 1.5, 0), at(178, 66, 1.05, f('M-24 0Q-29 -30 0 -32Q29 -30 24 0Z', IRON[0]) + f('M8 -31Q29 -28 24 0H12Q18 -16 8 -31Z', IRON[1]) + l('M22 -18L38 -28', IRON[0], 5) + l('M-15 -30Q0 -52 15 -30', IRON[1], 4.4) + dot(0, -34, 3.6, INK)), [[222, 30], [234, 16], [226, 2]].map(([x, y], i) => dot(x, y, 6 + i * 3, CREAM, 0.4 - i * 0.1)).join(''), line46(148, 210, 68, 0.36, 4), glow(178, 60, 70, FIRE[1], 0.14)) }] },
    { id: '46-bucket', at: 46000, title: 'A bucket', page: [
      { cap: 'They did the battle in a high wind, and she gave it up halfway through because there was a spark in Hodge\'s hedge. Both sides went. There were nine hundred of them in a line, with wet sacks, and nobody could tell who was who for the soot. When it was out they shook hands, and started again from the beginning.', draw: () => wide(veld(W, H, 51, SMOKE), line46(180, 366, 134, 0.95, 12), [30, 74, 118, 162].map((x, i) => i % 2 ? man(x, 194, 1.4, { skin: '#d9a882', c: ['#a8453a', '#7b2d2a'], arm: [18, -34], hold: at(4, 0, 0.5, bucket()) }) : hand46(x, 194, 1.4, i, { arm: [18, -34], hold: at(4, 0, 0.5, bucket()) })).join(''), king(214, 196, 1.45), runa(260, 196, 1.5, { arm: [18, -40], hold: swat }), hand46(306, 194, 1.4, 1, { hold: swat, arm: [16, -40] })) },
      { half: 1, cap: 'She crossed off the tents. She\'d put the bacon down to wear and tear. Then she went and got something off a hook.', draw: () => half(keep(h2, 52), runa(66, 194, 2, { arm: [22, -40], hold: at(8, -8, 0.9, bucket(BRASS.concat(HIDE[2]))) })) },
      { half: 1, say: 'You\'ll be going up there. Take this. It was my mother\'s. It\'s never been used. She was saving it.', who: 'Queen Runa', draw: () => half(keep(h2, 53), face({ ...RUNA, brow: undefined }, 8, 32, 156)) },
      { half: 1, say: 'There\'s nothing in it.', who: 'Bram', draw: () => half(keep(h2, 54), bust(11, 'think', 8, 30, 156)) },
      { half: 1, say: 'No. You fill it when you get there. Otherwise it\'s just heavy.', who: 'Queen Runa', draw: () => half(keep(h2, 55), face({ ...RUNA, brow: undefined }, 8, 32, 156, 1)) },
      { move: 1, say: 'It\'s in the log. The white queen takes a pawn, right next to their king, and shouts check. They can take her for nothing. She knows it. She\'s set light to the best thing that she\'s got, to stop what\'s coming down the hill. I\'ve got a list like that.', who: 'Queen Runa', draw: () => wide(keep(W, 57), face({ ...RUNA, brow: undefined }, 6, 26, 142), sheet(262, 104, 170, 112, [], { r: 2, c: ['#ecd9b0', '#9a7c5a'] }), at(262, 104, 1, serif('23. Qxg6+', 0, -6, 35, INK, ' font-weight="700"') + flame46(0, 46, 0.72), ' rotate(2)')) }] },
  ];
};

const WORLDS = lights('emberwatch', [['#a2694a', '#5e3c38'], ['#5a4048', '#2c2028']], [
  ['haze', false, [100, 60, 20, '#ff9e5a'], ['#6a5560', '#b27a62', '#ecb070'], ['#7a5450', '#5c4046'], ['#cf9a4c', '#a26c3a', '#6b4435', '#41302f']],
  ['front', true, [290, 50, 13, '#ffb07a'], ['#1d1626', '#4b2932', '#b04a2a'], ['#4a2830', '#341e29'], ['#83553a', '#5f3c33', '#402b2d', '#261c22']],
  ['burnt', false, [200, 110, 26, '#ff8f4a'], ['#4c4048', '#a0624f', '#f09a54'], ['#6a4644', '#4c353c'], ['#7d6256', '#5a474a', '#3d343b', '#26212a']],
  ['watch', true, [70, 44, 11, '#ffc79a'], ['#14121f', '#352338', '#7f3a34'], ['#3a2632', '#281c28'], ['#644639', '#483431', '#30262b', '#1c181f']],
  ['green', false, [140, 44, 18, '#fff0c8'], ['#5a7f94', '#b7b99c', '#f3d199'], ['#7c6c5c', '#5f5450'], ['#a9b05a', '#7d8a4c', '#565f44', '#363d38']],
]);
const grs = `<path d="M-9 0Q-12 -13 -17 -19M-5 0Q-6 -17 -9 -26M0 0Q0 -18 2 -29M5 0Q7 -15 11 -23M9 0Q13 -10 18 -16" stroke="#e0a94f" stroke-width="2.400" fill="none" stroke-linecap="round"/><path d="M-3 0Q-3 -12 -1 -19M7 0Q8 -9 7 -15" stroke="#b3763a" stroke-width="2.200" fill="none" stroke-linecap="round"/>`;
const stmp = `<path d="M-11 0Q-8 -8 -8 -20L-4 -16L0 -23L4 -17L8 -21Q8 -8 12 0Z" fill="#332c34"/><path d="M4 -17L8 -21Q8 -8 12 0H5Z" fill="#16131b"/><path d="M-5 -14Q-6 -7 -8 -1M1 -17Q0 -8 0 -1" stroke="#ee6a2b" stroke-width="1.500" fill="none"/>`;
const flmp = `<path d="M0 0Q-15 -3 -12 -18Q-9 -28 -10 -35Q-2 -30 0 -21Q5 -28 4 -37Q15 -22 12 -8Q9 0 0 0Z" fill="#ee6a2b"/><path d="M0 0Q-8 -3 -6 -12Q-3 -18 0 -20Q3 -20 4 -25Q11 -8 0 0Z" fill="#ffb545"/><path d="M0 0Q-4 -3 -2 -8Q1 -11 2 -14Q6 -6 0 0Z" fill="#ffe9a6"/>`;
const deadt = `<path d="M-4 0Q-1 -16 -3 -27L-15 -40L-13 -42L-2 -32L-1 -50H2L2 -33L12 -46L15 -44L4 -26Q2 -14 5 0Z" fill="#332c34"/><path d="M1 0Q3 -16 1 -30L2 -50L2 -33L12 -46L15 -44L4 -26Q2 -14 5 0Z" fill="#16131b"/><path d="M8 -35L19 -37M-8 -34L-19 -33" stroke="#332c34" stroke-width="2"/>`;
const bckp = `<path d="M-10 -17H10L7 0H-7Z" fill="#8b9299"/><path d="M4 -17H10L7 0H3Z" fill="#5d656e"/><ellipse cx="0" cy="-17" rx="10" ry="2.800" fill="#4d8f92"/><path d="M-9 -17Q0 -36 9 -17" stroke="#5d656e" stroke-width="2" fill="none"/>`;
const shut = `<path d="M-15 0V-17H15V0Z" fill="#8b9299"/><path d="M5 0V-17H15V0Z" fill="#5d656e"/><path d="M-19 -16L0 -30L19 -16Z" fill="#363c46"/><path d="M-4 0V-11H4V0Z" fill="#15111a"/><path d="M8 -13h4v5h-4Z" fill="#ffb545"/><path d="M-17 -2v-14" stroke="#9a6c48" stroke-width="2.200"/>`;
const PROPS = [[prop(17, grs, 1), 20, 31, 11], [prop(12, stmp), 15, 25, 7], [prop(16, deadt), 21, 52, 6], [prop(12, flmp), 15, 38, 5], [prop(10, bckp), 13, 28, 3], [prop(17, shut), 20, 32, 3]];
const HORIZON = 'M-10 230V148H60L170 46L188 56L206 42L226 54L246 44L352 148H410V240H-10Z';
const beyond = (a, b) => `<path d="M246 44L352 148H262L236 92L252 72Z" fill="${b}" opacity=".7"/><path d="M170 46L188 56L206 42L226 54L246 44L240 62Q226 72 212 60Q198 74 178 64Z" fill="#ee6a2b"/><path d="M188 56L206 42L226 54L218 62Q204 68 188 56Z" fill="#ffb545"/><circle cx="208" cy="44" r="34" fill="#ffb545" opacity=".13"/><circle cx="206" cy="22" r="13" fill="${b}" opacity=".7"/><circle cx="218" cy="4" r="17" fill="${b}" opacity=".5"/><circle cx="202" cy="-16" r="20" fill="${b}" opacity=".35"/><path d="M20 150Q24 142 23 136Q30 142 28 150ZM40 151Q43 145 43 139Q49 146 46 151ZM62 150Q64 140 63 134Q72 142 69 150ZM344 151Q347 143 346 137Q353 144 351 151ZM366 150Q369 141 368 134Q376 143 373 150Z" fill="#ee6a2b"/><path d="M-10 151H410V204H-10Z" fill="${a}" opacity=".25"/>`;
const PLACES = places(`
A Day Away | You can smell it already.
A Nice Flat Place | It's by a stream. What could be nicer?
Four Minutes | Boots!
The Washing | It was nearly dry, anyway.
Four and Six | It's for the matches.
As Tall as a Church | It's looking for something to eat.
It Went Out | It just stood there, and then it felt silly.
Nobody Woke Up | There's a cat on the wall. He knows.
That Door of Hers | It's the only thing that she's never burnt.
Mum's Chair | It was June.
Hodge's Barn | It's a new one.
Hodge's Other Barn | He's stopped putting the doors on.
The Old Library | She read what she could first. She read fast.
Wet Sack | Flap. Flap. Flap.
Get Round in Front | It doesn't look where it's going.
A Small One | You walk it backwards.
One Fire, Meeting Another | They both went "Oh."
Bacon | You can still smell it. It's a tragedy.
Spark | Whose hedge is that?
Hare, Running | He's got a singed ear. He's not stopping to talk about it.
Black Ground | It's the safest place there is. It's already happened.
Beetle | It only lays its eggs where it's burnt. It takes all sorts.
Seed Pod | It won't open until it's hot. It went pop.
Ash on the Butter | You get used to it.
Shouting Post | You say it, and the next one says it.
The Next Post | HE SAYS TO SAY IT.
Watch Hut | There's one bunk. It's never been cold.
Someone's Got to Be | It might as well be someone who's good at it.
They've Got a School | You can hear the bell from here.
All of the West | You can read by it at midnight.
Not a Proper One | It's got no roots.
Old Skating Pond | There's a skate in it.
Quarter Past Nine | It was snowing.
The Light Went Out | And then the hill lit.
As If It Had Thought of Something | It hasn't stopped thinking since.
Door Handle | Ow.
Very Polite | You could have cooked an egg on them.
Left On | Did you see to it? I thought that you'd seen to it.
Somebody's Job | It was one of the others.
Wondering If It Was All Right to Stop | Nobody's said.
Hedge | It's Hodge's. Get the sacks.
Nine Hundred in a Line | You're all soot. So am I.
From the Beginning | Where were we? You were hitting me.
Wear and Tear | She's let you off the bacon.
On a Hook | It's a bucket. It was her mother's.
Saving It | She'd say, "Not yet. This isn't it."
Otherwise It's Just Heavy | That goes for quite a lot of things.
Green | It's one blade. She's put a little fence round it.
A Lot of Green | She's had to get a bigger fence.
The Break | There's a pot of something by the door. It's a geranium. It's on trial.`);

const frc = (skin, c) => f('M-17 -30L-15 -78Q0 -88 15 -78L19 -30Q0 -23 -17 -30Z', c[0]) + f('M4 -85Q12 -82 15 -78L19 -30Q13 -26 7 -27Z', c[1]) + l('M-15 -48H17', INK, 4) + box(-2, -51, 7, 6, BRASS[0]) + dot(2, -95, 11, skin) + dot(8, -97, 1.5, INK) + f('M-9 -93Q3 -89 13 -93V-81Q3 -76 -9 -81Z', TEAL[0]) + f('M-11 -99Q-12 -116 2 -117Q17 -116 15 -99Z', IRON[0]) + f('M6 -117Q17 -115 15 -99H9Q11 -109 6 -117Z', IRON[1]) + f('M-22 -99H18L14 -95H-15Z', IRON[2]) + l('M2 -117Q-8 -116 -11 -100', BRASS[0], 2);
const WAR = {
  army: {
    foot: { gait: 'march', body: frc('#d9a882', HIDE) + l('M12 -70L32 -66', HIDE[1], 7) + dot(34, -66, 4.4, '#d9a882') + l('M22 -34L42 -104', HIDE[2], 3.6) + f('M32 -102L52 -96L60 -122Q48 -134 38 -128Z', HIDE[0]) + l('M38 -101L46 -128M45 -99L54 -125', HIDE[2], 1.8) + l('M36 -90q-3 6 0 9M46 -88q-2 6 1 9', TEAL[0], 2), legs: [[-6, -32, 32, 9, BURNT[1]], [8, -32, 32, 9, BURNT[2]]] },
    second: { gait: 'march', body: frc('#7a4c34', TEAL) + l('M12 -70L32 -54', TEAL[1], 7) + dot(34, -52, 4.4, '#7a4c34') + l('M34 -52L52 -26', IRON[2], 4) + flame46(56, -14, 0.72, 1) + `<g transform="translate(-24 -66) scale(.8)">${bucket()}</g>`, legs: [[-6, -32, 32, 9, BURNT[1]], [8, -32, 32, 9, BURNT[2]]] },
    flag: (s) => l('M0 0V-150', HIDE[2], 3.4) + f(`M0 -150Q24 ${-157 - s * 4} 56 ${-149 + s * 3}V${-101 + s * 3}Q24 ${-109 - s * 3} 0 -102Z`, FIRE[2]) + `<g transform="translate(28 ${-150 - s}) scale(.86)">${bucket([CREAM, '#cbb795', HIDE[2]])}</g>`, dust: '#5f5458' },
  stone: ({ pawn, ring, ball, box, part, drum, M, V, pole }) => [pawn(), part(0.178, M(-0.02, 1.05, 0, 0, 0, 0.1), 1, 0, Math.PI * 2, 0, 1.5), drum(0.25, 0.26, 0.022, M(-0.02, 1.04, 0, 0, 0, 0.14), 1), box(0.3, 0.03, 0.03, M(-0.02, 1.22, 0, 0, 0, 0.1), 3), drum(0.17, 0.2, 0.11, M(0, 0.9, 0), 2, 1), ring(0.2, 0.03, M(0, 0.5, 0, Math.PI / 2, 0, 0), 2), box(0.03, 0.07, 0.08, M(0.21, 0.5, 0), 3), pole(V(0.1, 0.1, 0.36), V(0.18, 1.2, 0.36), 0.026), box(0.035, 0.32, 0.24, M(0.2, 1.37, 0.36, 0, 0, -0.07), 2), ...[-0.07, 0, 0.07].map((z) => box(0.012, 0.3, 0.012, M(0.222, 1.37, 0.36 + z, 0, 0, -0.07), 3)), pole(V(0.02, 0.76, -0.24), V(0.16, 0.66, -0.36), 0.045, 0.036), drum(0.1, 0.07, 0.17, M(0.18, 0.44, -0.37), 1, 1), ring(0.1, 0.013, M(0.18, 0.525, -0.37, Math.PI / 2, 0, 0), 0), drum(0.085, 0.085, 0.01, M(0.18, 0.505, -0.37), 3), ring(0.1, 0.01, M(0.18, 0.54, -0.37, 0, Math.PI / 2, 0), 0), ...[0, 1, 2, 3, 4].map((i) => ball(0.014, Math.cos(i * 1.26) * 0.3, 0.06, Math.sin(i * 1.26) * 0.3, 3))],
  mat: [[0.05, 0.044, 0.05], [0.2, 0.17, 0.18], [1, 0.46, 0.13], [0.092, 0.05, 0.04], 0.76], best: 'krp',
  lines: ['They\'ve set fire to us, sir. They were very sorry about it.', 'It\'s snowing. It\'s warm. It\'s not snow.', 'She\'s burnt our supplies. She\'s left us a receipt.', 'They stop fighting whenever they smell something.', 'I\'ve got no eyebrows. Harris has got one.', 'Don\'t throw water at them. They catch it in a bucket, and they thank you.', 'Somebody shouted, and somebody else shouted it, and by the time it got here it was "Send three and fourpence".', 'We dug in. It was still hot.', 'The wind\'s changed. Everybody\'s changed ends.', 'They beat at us with wet sacks. It\'s refreshing, the first time.', 'You can\'t burn their castle. It\'s got nothing to burn. I\'ve checked. It\'s got iron pillows.', 'I\'ve been fighting shoulder to shoulder with this fellow for an hour. He\'s one of theirs.', 'Venn\'s put a fire out. He\'s insufferable.', 'They let it get right up to them, and then they just step to one side.', 'My boots have melted. I\'m a foot lower than I was.', 'You can see the mountain from here, sir. It\'s looking at us.', 'They\'ve lent us their masks. They said that it was only fair.', 'It\'s a hundred yards of bare earth. There\'s nothing to hide behind. That\'s rather the idea.', 'It\'s the front crew. They go IN. Nobody goes in, sir.', 'She\'s on the wall. She\'s licked her finger, and she\'s holding it up. She says "Four minutes."'],
};
const AIR = { n: 74, tones: ['#cfc0b4', '#8f8288', '#ffb545'], born(p, w, h, first, rnd) { p.w = w; p.h = h; p.hot = rnd(0, 1) < 0.2; p.x = rnd(-0.05, 1.05) * w; p.y = (first ? rnd(0, 1) : p.hot ? 1.03 : -0.03) * h; p.a = rnd(0, 6); p.s = rnd(-2, 2); p.v = p.hot ? rnd(-46, -24) : rnd(12, 26); p.r = rnd(1.6, 3.8); p.life = 1e9; }, move(p, dt, wind, u) { p.a += p.s * dt; p.x += (Math.sin(p.a * 1.2 + p.r) * 15 + wind * 13 + 7) * u * dt; p.y += p.v * u * dt; if (p.x > p.w * 1.07) p.x = -8; if (p.hot ? p.y < p.h * 0.2 : p.y > p.h + 8) { p.y = p.hot ? p.h * 1.03 : -8; p.x = Math.random() * p.w; } }, draw(g, p, u) { if (p.hot) { g.fillStyle = '#ffb545'; g.globalAlpha = (0.45 + 0.5 * Math.sin(p.a * 7)) * Math.min(1, (p.y / p.h - 0.2) * 3); if (g.globalAlpha <= 0) return; g.beginPath(); g.arc(p.x, p.y, 1.1 * u * p.z, 0, 6.3); g.fill(); return; } g.fillStyle = p.r > 2.7 ? '#cfc0b4' : '#8f8288'; g.globalAlpha = 0.62 * p.z; const r = p.r * u * p.z, c = Math.cos(p.a), s = Math.sin(p.a), q = 0.3 + 0.7 * Math.abs(Math.sin(p.a * 1.6)); g.beginPath(); g.moveTo(p.x + c * r, p.y + s * r); g.lineTo(p.x - s * r * 0.6 * q, p.y + c * r * 0.6 * q); g.lineTo(p.x - c * r * 0.8, p.y - s * r * 0.8); g.lineTo(p.x + s * r * 0.5 * q, p.y - c * r * 0.5 * q); g.fill(); } }; // ash coming down, and now and then a spark going up
const call = (tone, k) => { const R = rng(17); R(); for (let i = 0; i < 26; i++) tone({ freq: 900 + R() * 3200, dur: 0.015 + R() * 0.03, noise: true, gain: 0.012 + R() * 0.022, delay: R() * 3.6 }); tone({ freq: 160, dur: 3.6, noise: true, gain: 0.02, slide: 1.3 }); if (k > 0.35) [[3.7, 330, 0.02], [4.15, 440, 0.02], [5.1, 325, 0.009], [5.55, 433, 0.009], [6.4, 320, 0.004], [6.8, 426, 0.004]].forEach(([d, q, g]) => { tone({ freq: q, dur: 0.4, type: 'sawtooth', gain: g * 0.5, delay: d, slide: 0.93 }); tone({ freq: q * 2.4, dur: 0.36, type: 'triangle', gain: g * 0.5, delay: d, slide: 0.95 }); }); if (k > 0.8) { tone({ freq: 41, dur: 4, type: 'sawtooth', gain: 0.02, delay: 4.6, slide: 1.1 }); tone({ freq: 1900, dur: 1.3, type: 'sine', gain: 0.004, delay: 7.4, slide: 1.25 }); } }; // crackling; somebody shouting it, and the next one shouting it; and, right underneath, something that's been left on
const LAND = { name: 'Emberwatch', queen: 'Queen Runa Ashby, the Fire Warden', worlds: WORLDS, places: PLACES, seat: thebreak, seatW: 116, home: 'The Break', kind: 'emberwatch', props: PROPS, horizon: HORIZON, beyond, war: WAR, air: AIR, call };

return { LAND, STORY: EMBERWATCH };
})();

export const LAND47 = (() => {
// The forty-seventh land: Eastings, where the sun comes up because somebody gets up first. King Florian, fifty years without a lie-in, and everybody who knows.

const DARK = ['#1d2650', '#4b4478', '#8d6286'], ROSE = ['#5b6ba0', '#d9909a', '#ffcf9a'], GOLDEN = ['#7fb3d3', '#ffd9ac', '#fff1c4'], CHALK = ['#fffaf0', '#e9dccb', '#bfaea9', '#887c8b'], TURF = ['#a7bf72', '#74995f', '#4a7259', '#2f4f52'], SUN = ['#fff6d0', '#ffd45e', '#f6a13c'], SEA = ['#8cc3cf', '#4d8ba6'], ROBE = [['#f6a13c', '#cc7328'], ['#d46a78', '#a34559'], ['#5b76a8', '#3b5282']], CREAM = '#fff4dc', INK = '#1e1c30', WOOD = ['#a87a55', '#7b5540', '#523830'];
const FLORIAN = { skin: 1, hair: 'curly', tint: 'white', old: 1, soft: 1, eyes: 'tired', beard: 'short', head: ['circlet', SUN, ROBE[1]], chest: ['robe', ROBE[0], [CREAM, CHALK[1]]] };
const BAKER = { skin: 4, hair: 'bun', tint: 'grey', old: 1, chest: ['apron', ROBE[2], [CREAM, CHALK[1]]] };
const RIDER = { skin: 2, hair: 'short', tint: 'red', young: 1, chest: ['mail', CHALK.slice(1), ROBE[1]] };

const sun47 = (x, y, r, rays = 1) => (rays ? Array.from({ length: 11 }, (_, i) => `<g transform="translate(${x} ${y}) rotate(${-100 + i * 20})">${f(`M${-r * 0.13} ${-r * 1.2}L0 ${-r * (i % 2 ? 1.9 : 2.3)}L${r * 0.13} ${-r * 1.2}Z`, SUN[1], 0.75)}</g>`).join('') : '') + dot(x, y, r * 1.25, SUN[0], 0.25) + dot(x, y, r, SUN[1]) + dot(x, y, r * 0.78, SUN[0]);
const cape47 = (w, h, seed = 3, sky = ROSE, up = 0.5) => bands(w, h * 0.62, sky, seed) + (up === null ? '' : `<svg x="0" y="0" width="${w}" height="${h * 0.58}">${sun47(w * 0.7, h * (0.62 - up * 0.3), h * 0.13)}</svg>`) + box(-4, h * 0.57, w + 8, h * 0.36, SEA[1]) + (up === null ? '' : l([0.595, 0.63, 0.665].map((q, i) => `M${w * 0.7 - 34 + i * 6} ${h * q}h${68 - i * 14}`).join(''), SUN[0], 2.6, 0.8)) + f(`M-4 ${h * 0.6}L${w * 0.2} ${h * 0.57}L${w * 0.32} ${h * 0.6}L${w * 0.36} ${h * 0.78}H-4Z`, CHALK[0]) + f(`M${w * 0.24} ${h * 0.58}L${w * 0.32} ${h * 0.6}L${w * 0.36} ${h * 0.78}H${w * 0.27}Z`, CHALK[2]) + f(`M-4 ${h * 0.6}Q${w * 0.1} ${h * 0.55} ${w * 0.32} ${h * 0.6}Q${w * 0.1} ${h * 0.62} -4 ${h * 0.66}Z`, TURF[0]) + f(`M-4 ${h * 0.76}Q${w * 0.3} ${h * 0.69} ${w * 0.6} ${h * 0.77}T${w + 4} ${h * 0.73}V${h + 4}H-4Z`, TURF[1]) + f(`M-4 ${h * 0.89}Q${w * 0.5} ${h * 0.82} ${w + 4} ${h * 0.89}V${h + 4}H-4Z`, TURF[2]);
/** His room: white, round, one window, facing the right way. */
const tower47 = (w, seed = 4, up = 0) => { const x = w > 200 ? w * 0.5 : w * 0.76, c = up ? CHALK : ['#6b6b8e', '#5a5a7e', '#4a4a6d']; return box(0, 0, w, 204, c[0]) + Array.from({ length: 6 }, (_, r) => l(`M0 ${r * 30 + 12}Q${w / 2} ${r * 30 + 20} ${w} ${r * 30 + 12}`, c[1], 1.8)).join('') + f(`M${x - 30} 118V52Q${x} 18 ${x + 30} 52V118Z`, c[2]) + `<svg x="${x - 25}" y="24" width="50" height="94" viewBox="${x - 25} 24 50 94">${bands(w, 130, up ? GOLDEN : DARK, seed)}${up ? sun47(x, 104 - up * 46, 14) : [[x - 12, 40], [x + 10, 52], [x - 4, 70], [x + 16, 84]].map(([a, b]) => dot(a, b, 1.1, CREAM)).join('')}${box(x - 40, 104, 80, 20, SEA[1])}</svg>` + (up ? f(`M${x - 25} 118H${x + 25}L${x - 10} 204H${x - 120}Z`, SUN[1], 0.3) : '') + box(0, 168, w, 36, up ? WOOD[0] : WOOD[2]) + box(0, 168, w, 4, up ? CHALK[1] : '#4a4a6d'); };
const folk = (x, y, s, i = 0, o = {}) => man(x, y, s, { skin: ['#e0b08c', '#a5704c', '#7a4c34', '#c99068'][i % 4], c: [ROBE[2], [CREAM, CHALK[2]], ROBE[1], TURF.slice(1)][i % 4], hair: [INK, '#8c8b88', '#7a4a2c', '#c9a052'][(i * 3) % 4], dress: i % 3 === 1, legs: WOOD[2], ...o });
const lantern = l('M0 -4V4', INK, 1.6) + f('M-6 4H6L5 18H-5Z', SUN[1]) + f('M-7 4L0 -2L7 4Z', INK) + box(-6, 18, 12, 2.6, INK) + dot(0, 11, 16, SUN[1], 0.22);
const flo = (x, y, s, o = {}) => man(x, y, s, { skin: '#e6bd9c', c: ROBE[0], hair: '#f0ebe0', beard: '#f0ebe0', dress: 1, hat: l('M-11 -47Q0 -52 11 -47', SUN[1], 3.4) + f('M-4 -50L0 -58L4 -50Z', SUN[1]), ...o });

/** Daybreak. It rings in the morning for everybody. k = 0 … 1. */
function daybreak(k = 1, lit = false) {
  const g = lit ? SUN[1] : '#5b6488', H = 28 + k * 66, w = 7 + k * 6; let o = `<ellipse cx="0" cy="2" rx="${28 + k * 62}" ry="${4 + k * 4}" fill="${TURF[2]}" opacity=".5"/>`;
  const cot = (x, y, s, i) => at(x, y, s, box(-13, -14, 26, 14, CHALK[0]) + box(4, -14, 9, 14, CHALK[1]) + f('M-16 -13Q0 -27 16 -13Z', [ROBE[1], ROBE[2], ROBE[0]][i % 3][0]) + f('M0 -20Q9 -19 16 -13H5Q4 -17 0 -20Z', [ROBE[1], ROBE[2], ROBE[0]][i % 3][1]) + f('M-3 0v-7q3 -4 6 0v7Z', WOOD[1]) + box(6, -10, 4, 5, g) + box(-10, -10, 4, 5, g));
  if (k > 0.8) o += cot(-84, -1, 0.72, 0) + cot(86, -1, 0.74, 1) + cot(-64, -5, 0.6, 2) + cot(66, -5, 0.6, 0);
  if (k > 0.55) { o += [-1, 1].map((q) => { const x = q * 44; return box(x - 7, -36, 14, 36, CHALK[0]) + box(x + 1.5, -36, 5.5, 36, CHALK[1]) + f(`M${x - 10} -36Q${x - 8} -48 ${x} -51Q${x + 8} -48 ${x + 10} -36Z`, ROBE[1][0]) + f(`M${x} -51Q${x + 8} -48 ${x + 10} -36H${x + 3}Q${x + 4} -46 ${x} -51Z`, ROBE[1][1]) + f(`M${x - 2} -20v-8q2 -3 4 0v8Z`, g) + dot(x, -52, 1.8, SUN[1]); }).join('') + box(-44, -15, 88, 15, CHALK[0]) + box(14, -15, 30, 15, CHALK[1]) + Array.from({ length: 11 }, (_, i) => box(-43 + i * 8, -19, 5, 5, CHALK[i > 6 ? 1 : 0])).join('') + [-33, -23, 23, 33].map((x) => f(`M${x - 3.500} 0v-7q3.500 -5 7 0v7Z`, CHALK[2])).join(''); }
  if (k > 0.25) o += cot(-24 - k * 7, 1, 0.66, 1) + cot(25 + k * 7, 1, 0.68, 0);
  o += f(`M${-w - 4} 0Q${-w} ${-H * 0.4} ${-w + 1} ${-H}H${w - 1}Q${w} ${-H * 0.4} ${w + 4} 0Z`, CHALK[0]) + f(`M${w * 0.22} ${-H}H${w - 1}Q${w} ${-H * 0.4} ${w + 4} 0H${w * 0.4}Z`, CHALK[1]) + l(`M${-w - 1} ${-H * 0.28}Q0 ${-H * 0.24} ${w + 1} ${-H * 0.28}M${-w + 0.5} ${-H * 0.62}Q0 ${-H * 0.58} ${w - 0.5} ${-H * 0.62}`, SUN[2], 1.8);
  for (let i = 0; i < 2 + Math.round(k * 2); i++) o += f(`M${(i % 2 ? 1 : -1) * w * 0.3 - 1.6} ${-H * (0.36 + i * 0.13)}v-5q1.600 -3 3.200 0v5Z`, g);
  o += f(`M-4 0v-9q4 -5 8 0v9Z`, WOOD[1]) + box(-w - 4, -H - 3, w * 2 + 8, 4, SUN[2]) + [-1, -0.34, 0.34, 1].map((q) => box(q * (w - 0.5) - 1.1, -H - 13 - k * 5, 2.2, 11 + k * 5, CHALK[1])).join('');
  const bY = -H - 13 - k * 5; o += f(`M${-w * 0.5} -${H + 4}q0 ${-6 - k * 4} ${w * 0.5} ${-7 - k * 4}q${w * 0.5} 1 ${w * 0.5} ${7 + k * 4}Z`, SUN[2]) + dot(0, -H - 3, 1.6, WOOD[2]) + f(`M${-w - 3} ${bY}Q${-w} ${bY - 8 - k * 5} 0 ${bY - 11 - k * 7}Q${w} ${bY - 8 - k * 5} ${w + 3} ${bY}Z`, ROBE[0][0]) + f(`M0 ${bY - 11 - k * 7}Q${w} ${bY - 8 - k * 5} ${w + 3} ${bY}H${w * 0.4}Q${w * 0.3} ${bY - 9 - k * 4} 0 ${bY - 11 - k * 7}Z`, ROBE[0][1]);
  const tY = bY - 11 - k * 7; o += `<g transform="translate(0 ${tY}) scale(${0.3 + k * 0.32})">${[-75, -50, -25, 0, 25, 50, 75].map((a, i) => `<g transform="rotate(${a})">${f(`M-1.800 -9L0 ${i % 2 ? -18 : -23}L1.800 -9Z`, SUN[2])}</g>`).join('')}${f('M-9 0a9 9 0 0 1 18 0Z', SUN[1])}</g>` + (lit ? dot(0, tY - 2, 15 + k * 6, SUN[1], 0.18) : '');
  if (k > 0.8) o += l('M44 -52V-76', WOOD[2], 1.7) + f('M44 -76q15 -5 29 1v19q-14 -6 -29 0Z', ROBE[2][0]) + f('M52 -61a6.500 6.500 0 0 1 13 0Z', SUN[1]) + l('M49 -60.500h19M58.500 -70v-3M52 -67l-2 -2M65 -67l2 -2', SUN[1], 1.3);
  return at(0, 0, 0.98, o);
}

const EASTINGS = (panel) => {
  const W = 360, H = 200, h2 = 172, wide = (...p) => panel(W, ...p), half = (...p) => panel(h2, ...p);
  const rider = (x, y, s, o = {}) => at(x, y, s, l('M-20 0L-18 -18M-8 0L-9 -18M12 0L11 -18M22 -2L18 -18', CHALK[2], 5) + f('M-26 -20Q-30 -38 -12 -38H8Q18 -38 22 -52L34 -62L36 -56L46 -48L42 -42L32 -44Q30 -24 18 -18Q-8 -14 -26 -20Z', CHALK[0]) + f('M-26 -20Q-6 -24 18 -26Q28 -30 32 -44Q30 -24 18 -18Q-8 -14 -26 -20Z', CHALK[1]) + l('M20 -52Q10 -44 8 -36M-26 -30Q-38 -24 -36 -8', ROBE[0][0], 5) + dot(35, -53, 1.4, INK) + at(-4, -30, 0.86, man(0, 0, 1, { sit: 1, skin: '#c99068', c: CHALK.slice(1), legs: ROBE[1][0], hair: INK, hat: f('M-11 -43Q-12 -58 0 -58Q12 -58 11 -43Z', SUN[2]) + f('M-3 -57Q-12 -72 -20 -60Q-10 -62 -3 -54Z', ROBE[1][0]), arm: [18, -30], hold: l('M-20 10L34 -20', WOOD[1], 3) + f('M34 -20L46 -30L36 -14Z', CHALK[0]) })), o.flip ? ' scale(-1 1)' : '');
  return [
    { id: '47-open', at: 46001, title: 'Eastings', opening: true, page: [
      { cap: 'It was still dark. There was a white tower, right on the end of the land, and there were a lot of people standing round it with mugs. Nobody spoke. Somebody blew one long note on a horn. Then the sun came up. They clapped. It wasn\'t loud. It was the way you\'d clap for somebody\'s nephew.', draw: () => wide(cape47(W, H, 3, DARK, 0.25), at(116, 150, 0.98, daybreak(1, true)), [196, 226, 256, 288, 320].map((x, i) => folk(x, 192, 1.15, i, { arm: [10, -30], hold: f('M-4 -8H4V0Q4 3 0 3Q-4 3 -4 0Z', CREAM) })).join(''), king(30, 194, 1.45)) },
      { half: 1, say: 'Lovely one. He\'s done us a lovely one.', who: 'Everybody', draw: () => half(cape47(h2, H, 4, ROSE, 0.7), face(BAKER, 8, 32, 156)) },
      { half: 1, say: 'Who has?', who: 'Bram', draw: () => half(cape47(h2, H, 5, ROSE, 0.7), bust(11, 'think', 8, 30, 156)) },
      { half: 1, cap: 'There was a small king at the top, holding on to the rail. He had a dressing gown on. He waved.', draw: () => half(bands(h2, H, GOLDEN, 6), sun47(40, 60, 24), at(100, 206, 1, box(-34, -96, 68, 100, CHALK[0]) + box(10, -96, 24, 100, CHALK[1]) + flo(0, -92, 1.5, { arm: [16, -48] }) + box(-44, -100, 88, 6, SUN[2]) + [-38, -19, 0, 19, 38].map((x) => box(x - 2, -120, 4, 22, CHALK[1])).join('') + box(-44, -124, 88, 5, SUN[2]))) }] },
    { id: '47-hour', at: 46200, title: 'The first hour', page: [
      { half: 1, say: 'You\'ve got to have it over by six, if you don\'t mind. We only fight in the first hour. After that there\'s the milking.', who: 'A dawn rider', draw: () => half(cape47(h2, H, 11, ROSE, 0.4), face(RIDER, 8, 32, 156)) },
      { cap: 'They came straight out of it. You couldn\'t look. There was only a lot of gold, and then there were hooves. And at six o\'clock exactly, a bell went, and they pulled up, and they thanked everybody for coming.', draw: () => wide(bands(W, H * 0.72, GOLDEN, 12), sun47(196, 116, 44), f('M-4 126Q160 112 364 128V204H-4Z', TURF[1]), f('M-4 168Q160 156 364 170V204H-4Z', TURF[2]), rider(120, 178, 1.2, { flip: 1 }), rider(200, 164, 0.98, { flip: 1 }), rider(280, 180, 1.25, { flip: 1 }), at(28, 194, 1.3, man(0, 0, 1, { skin: '#d9a882', c: ['#a8453a', '#7b2d2a'], arm: [10, -44], arm2: [-10, -44] }))) },
      { half: 1, say: 'It doesn\'t come up on its own, you know. I\'ve got to go first. I get up at four, and then it thinks, oh well, if HE\'S up.', who: 'King Florian', draw: () => half(tower47(h2, 13, 0.6), face(FLORIAN, 8, 32, 156)) },
      { half: 1, say: 'Every day?', who: 'Bram', draw: () => half(tower47(h2, 14, 0.6), bust(11, 'think', 8, 30, 156)) },
      { half: 1, say: 'Fifty years. I did oversleep, once. I was nine. There was an eclipse.', who: 'King Florian', draw: () => half(tower47(h2, 15, 0.6), face(FLORIAN, 8, 32, 156, 1)) }] },
    { id: '47-soup', at: 46400, title: 'Rather tired', page: [
      { cap: 'He fell asleep in the soup. Nobody made any fuss. A man who seemed to be there for it put a hand under his chin, and somebody else took the bowl away. They\'d all lowered their voices without stopping what they were saying.', draw: () => wide(tower47(W, 21, 0.9), box(30, 140, 300, 8, WOOD[1]) + box(30, 148, 300, 40, CREAM), at(180, 142, 1.5, flo(0, 0, 1, { shut: 1, legs: 'none' }), ' rotate(9)'), at(224, 138, 1, f('M-18 -10H18Q16 4 0 4Q-16 4 -18 -10Z', ROBE[2][0]) + `<ellipse cx="0" cy="-10" rx="18" ry="4" fill="#e5a14a"/>`), folk(120, 142, 1.45, 0, { legs: 'none', arm: [26, -34] }), folk(276, 142, 1.45, 3, { legs: 'none', flip: 1, arm: [24, -14] }), king(54, 142, 1.35)) },
      { half: 1, say: 'Couldn\'t somebody else do it for a bit?', who: 'Bram', draw: () => half(tower47(h2, 22, 0.9), bust(11, 'idle', 8, 30, 156)) },
      { half: 1, say: 'Oh, I couldn\'t ask. It\'s everybody\'s day, you see. There are people with hay out.', who: 'King Florian', draw: () => half(tower47(h2, 23, 0.9), face(FLORIAN, 8, 32, 156)) },
      { half: 1, cap: 'He\'d got a chart, by his bed. It had fifty years of ticks on it. He\'d put "Sorry" next to all of the ones when it had rained.', draw: () => half(tower47(h2, 24, 0), at(74, 90, 1, box(-54, -62, 108, 130, CREAM) + Array.from({ length: 30 }, (_, i) => { const x = -42 + (i % 6) * 17, y = -46 + Math.floor(i / 6) * 23; return i === 9 || i === 22 || i === 23 ? `<text x="${x - 5}" y="${y + 6}" font-size="7" fill="${ROBE[1][1]}" font-family="Georgia, serif" font-style="italic">sorry</text>` : l(`M${x - 4} ${y + 2}l3.500 4l6 -10`, ROBE[0][1], 2.2); }).join(''), ' rotate(-2)')) }] },
    { id: '47-stairs', at: 46600, title: 'On the stairs', page: [
      { cap: 'It was about three in the morning, and Bram couldn\'t sleep. He went out for some water. There were eleven people sitting on the king\'s stairs, in the dark, with a lamp. One had some knitting. They all put a finger to their lips.', draw: () => wide(box(0, 0, W, H, '#3b3c60'), Array.from({ length: 9 }, (_, i) => box(60 + i * 36, 184 - i * 17, 330, 20 + i * 17, i % 2 ? '#565780' : '#4d4e76')).join(''), glow(200, 96, 100, SUN[1], 0.2), [[96, 184, 0], [138, 166, 1], [176, 150, 2], [214, 132, 3], [254, 114, 0], [292, 98, 2]].map(([x, y, i]) => folk(x, y, 1.15, i, { sit: 1, dress: 0, arm: i === 2 ? undefined : [6, -36] })).join(''), at(196, 100, 1.1, lantern), box(330, 0, 34, 72, WOOD[1]), dot(336, 40, 2.6, SUN[1]), king(30, 192, 1.5)) },
      { half: 1, say: 'We know, dear. It comes up by itself. We sent a boy to Palmyre to check, and it comes up there, and they\'re all in bed.', who: 'The baker', draw: () => half(box(0, 0, h2, H, '#3b3c60'), glow(30, 60, 90, SUN[1], 0.25), face(BAKER, 8, 32, 156)) },
      { half: 1, say: 'Then why don\'t you tell him?', who: 'Bram', draw: () => half(box(0, 0, h2, H, '#3b3c60'), glow(150, 60, 90, SUN[1], 0.25), bust(11, 'think', 8, 30, 156)) },
      { half: 1, say: 'He\'s been getting up for us for fifty years. It doesn\'t matter if it works. We take it in turns. He\'s never once been the only one awake.', who: 'The baker', draw: () => half(box(0, 0, h2, H, '#3b3c60'), glow(30, 60, 90, SUN[1], 0.25), face({ ...BAKER, soft: 1 }, 8, 32, 156, 1)) }] },
    { id: '47-late', at: 46800, title: 'Ten past four', page: [
      { cap: 'Then one night, four o\'clock went, and he didn\'t get up. They could hear him snoring. Nobody liked to go in. By five there was hardly room to stand on the wall. They all knew that it came up by itself. It was very dark, and nobody was saying so.', draw: () => wide(cape47(W, H, 41, ['#0f1433', '#1f2752', '#3f3d6c'], null), scatter(0, 0, W, 90, 60, 41, () => dot(0, 0, 0.9, CREAM)), at(88, 150, 0.86, daybreak(1)), box(150, 164, 220, 42, CHALK[3]), Array.from({ length: 6 }, (_, i) => box(150 + i * 38, 154, 24, 12, CHALK[3])).join(''), [172, 204, 236, 268, 300, 334].map((x, i) => folk(x, 168, 1.05, i, { legs: 'none' })).join(''), at(220, 118, 0.9, lantern)) },
      { half: 1, say: 'What if it was him, though?', who: 'Somebody', draw: () => half(cape47(h2, H, 42, ['#0f1433', '#1f2752', '#3f3d6c'], null), face({ ...RIDER, eyes: 'wide' }, 8, 32, 156)) },
      { half: 1, cap: 'It came up. It was two minutes late. There was some talk about that, afterwards.', draw: () => half(bands(h2, 140, ROSE, 43), `<svg x="0" y="0" width="${h2}" height="134">${sun47(86, 140, 40)}</svg>`, box(0, 134, h2, 70, SEA[1]), l('M40 146h92M54 158h64M64 170h44M74 182h24', SUN[0], 3.4, 0.85)) },
      { cap: 'He woke up at nine, with it all over his face. He came down the stairs so fast that he lost a slipper. He was as white as paper. They were all still there. He said, "Who did it? Who got up?"', draw: () => wide(tower47(W, 44, 1), flo(180, 192, 1.8, { arm: [22, -44], arm2: [-22, -44] }), [28, 72, 116].map((x, i) => folk(x, 194, 1.35, i)).join(''), [246, 290, 334].map((x, i) => folk(x, 194, 1.35, i + 1, { flip: 1 })).join('')) },
      { half: 1, say: 'We did, sir. All of us. We thought that you could do with the rest.', who: 'The baker', draw: () => half(tower47(h2, 45, 1), face({ ...BAKER, soft: 1 }, 8, 32, 156)) }] },
    { id: '47-first', at: 47000, title: 'Who got up', page: [
      { cap: 'There\'s a rota now, on the door. He does Mondays and Thursdays. He fought like anything, once he\'d had some sleep. They had to extend it until half past. When it was over he took Bram up to the rail, and showed him the mountain. You could see it from there, on a good one.', draw: () => wide(bands(W, H, GOLDEN, 51), sun47(284, 82, 26), at(70, 128, 0.5, f('M-120 0L-30 -90L-4 -96L26 -92L122 0Z', '#8d7f98') + f('M-30 -90L-4 -96L26 -92L10 -80Z', SUN[2])), f('M-4 128Q180 114 364 128V204H-4Z', SEA[0]), box(-4, 158, 368, 50, CHALK[1]), box(-4, 154, 368, 6, SUN[2]), flo(150, 158, 1.6, { arm: [-24, -44] }), king(208, 158, 1.6), box(-4, 126, 368, 5, SUN[2]) + Array.from({ length: 13 }, (_, i) => box(4 + i * 30, 130, 4, 26, CHALK[0])).join('')) },
      { half: 1, say: 'My family got the last move but four. We were nearly the last ones out. And the old boy looked back, from the door. They were both still sitting there. The clock had been stopped, and it was all over, and neither of them would be the first to get up.', who: 'King Florian', draw: () => half(bands(h2, H, GOLDEN, 52), face({ ...FLORIAN, eyes: undefined }, 8, 32, 156)) },
      { half: 1, cap: 'He\'d been so upset about it that he\'d never stayed in bed again. He\'d told his son, and his son had told his. Somebody\'s got to get up first. That was all it had ever been about.', draw: () => half(box(0, 0, h2, H, INK), glow(86, 100, 90, SUN[1], 0.15), at(86, 172, 1.4, f('M-22 -26H22V-22H-22ZM-3 -22H3V0H-3Z', WOOD[0]) + [-14, -4, 6, 15].map((x, i) => f(`M${x - 3} -26h6l-2 -7h-2Z`, i % 2 ? CREAM : '#5b5470')).join('') + l('M-46 0V-24H-32V0M-46 -24V-56M46 0V-24H32V0M46 -24V-56', '#6b5a68', 4) + f('M-44 -22Q-46 -46 -38 -48Q-30 -46 -28 -22Z', '#8f89a8') + dot(-37, -54, 6.500, '#e0c0a4') + f('M44 -22Q46 -46 38 -48Q30 -46 28 -22Z', '#6d5a50') + dot(37, -54, 6.500, '#c99a78'))) },
      { half: 1, say: 'And what about the other one? What was he like?', who: 'Bram', draw: () => half(bands(h2, H, GOLDEN, 54), bust(11, 'think', 8, 30, 156)) },
      { half: 1, say: 'The old boy said that he was offering her half his cheese.', who: 'King Florian', draw: () => half(bands(h2, H, GOLDEN, 55), face({ ...FLORIAN, eyes: undefined }, 8, 32, 156, 1)) },
      { move: 1, say: 'It\'s in with the ticks. A little black pawn takes the queen. The QUEEN! He\'d been stood there since the start, and nobody\'d looked at him twice. He just got up and did it. I do like that. Good morning, I say, to him.', who: 'King Florian', draw: () => wide(tower47(W, 57, 1), face({ ...FLORIAN, eyes: undefined }, 6, 26, 142), sheet(262, 104, 170, 112, [], { r: -2 }), at(262, 104, 1, serif('23... fxg6', 0, -8, 35, INK, ' font-weight="700"') + `<svg x="-34" y="4" width="68" height="36" viewBox="-34 4 68 36">${sun47(0, 40, 13)}</svg>` + l('M-40 40H40', ROBE[0][1], 2.4), ' rotate(-2)')) }] },
  ];
};

const WORLDS = lights('eastings', [['#ead2b4', '#a98f88'], ['#7a7aa2', '#474a74']], [
  ['four', true, [70, 44, 9, '#f7f0e0'], ['#121836', '#2b3264', '#6a5784'], ['#343a68', '#262b52'], ['#4d6566', '#384e57', '#293c4a', '#1b2938']],
  ['horn', false, [285, 142, 26, '#ffd36a'], ['#3b4a84', '#b0748f', '#ffbf8f'], ['#6d6894', '#50507a'], ['#7f966c', '#5b7861', '#405d58', '#2a4148']],
  ['hooves', false, [270, 118, 30, '#ffe07a'], ['#6f86b8', '#eba6a0', '#ffdca0'], ['#8f94b0', '#6d7596'], ['#a4b973', '#769661', '#517660', '#355654']],
  ['six', false, [250, 82, 26, '#fff0ae'], ['#78b0d6', '#ffd8b0', '#fff0c6'], ['#8fb3bf', '#6b93a6'], ['#bccd80', '#8bad69', '#5f8a62', '#3e6659']],
  ['nine', false, [220, 46, 24, '#fffbe0'], ['#5cb4e0', '#b2e0e6', '#fdf3cf'], ['#74b0b8', '#4f8e9e'], ['#c3d884', '#8fbf6c', '#5c9a64', '#3a7059']],
]);
const daisy = `<path d="M-15 0Q-10 -7 0 -6Q10 -7 15 0Z" fill="#74995f"/>${[[-9, -9], [0, -14], [9, -8], [4, -6]].map(([x, y]) => `<path d="M${x} 0V${y}" stroke="#4a7259" stroke-width="1.400"/><circle cx="${x}" cy="${y}" r="4" fill="#fffaf0"/><circle cx="${x}" cy="${y}" r="1.600" fill="#ffd45e"/>`).join('')}`;
const hayp = `<path d="M-15 0Q-19 -17 0 -31Q19 -17 15 0Z" fill="#ffd45e"/><path d="M0 -31Q19 -17 15 0H5Q9 -15 0 -31Z" fill="#cc9a3a"/><path d="M-10 -9Q0 -5 11 -10M-8 -18Q0 -14 8 -19" stroke="#cc9a3a" stroke-width="1.600" fill="none"/>`;
const cotp = `<path d="M-14 0V-13H14V0Z" fill="#fffaf0"/><path d="M5 0V-13H14V0Z" fill="#e9dccb"/><path d="M-17 -12Q0 -29 17 -12Z" fill="#d46a78"/><path d="M0 -20.500Q10 -20 17 -12H6Q5 -17 0 -20.500Z" fill="#a34559"/><path d="M-3 0V-8H3V0Z" fill="#7b5540"/><path d="M7 -9h4v4.500h-4ZM-11 -9h4v4.500h-4Z" fill="#ffd45e"/>`;
const cockp = `<path d="M-1.500 0V-16H1.500V0Z" fill="#7b5540"/><path d="M-9 -18Q-14 -28 -10 -33Q-4 -30 -2 -25Q1 -34 6 -35Q11 -33 10 -27L14 -25L10 -23Q9 -15 0 -15Q-6 -15 -9 -18Z" fill="#fffaf0"/><path d="M-9 -18Q-14 -28 -10 -33Q-7 -31 -5 -27Q-8 -22 -3 -17Q-7 -16 -9 -18Z" fill="#5b76a8"/><path d="M4 -35Q4 -40 7 -38Q9 -41 10 -37Q13 -38 11 -33Z" fill="#d46a78"/><path d="M10 -27L14 -25L10 -23Z" fill="#f6a13c"/><circle cx="8" cy="-29" r="1.200" fill="#1e1c30"/>`;
const bellp = `<path d="M-13 0V-33M13 0V-33M-16 -33H16" stroke="#7b5540" stroke-width="3"/><path d="M-9 -10Q-7 -14 -7 -20Q-6 -29 0 -29Q6 -29 7 -20Q7 -14 9 -10Z" fill="#f6a13c"/><path d="M2 -29Q6 -28 7 -20Q7 -14 9 -10H4Q5 -20 2 -29Z" fill="#cc7328"/><circle cx="0" cy="-8" r="2.600" fill="#523830"/>`;
const chalkp = `<path d="M-19 0L-15 -13L-4 -10L3 -18L14 -11L19 0Z" fill="#fffaf0"/><path d="M3 -18L14 -11L19 0H6Z" fill="#bfaea9"/><path d="M-16 -12Q-8 -18 -4 -10Q0 -20 6 -17Q12 -16 14 -11Q8 -13 3 -13Q-6 -8 -16 -12Z" fill="#a7bf72"/>`;
const PROPS = [[prop(15, daisy, 1), 18, 19, 11], [prop(16, hayp), 20, 32, 6], [prop(19, chalkp), 22, 20, 6], [prop(16, cotp), 19, 26, 5], [prop(12, cockp), 14, 41, 4], [prop(15, bellp), 18, 35, 3]];
const HORIZON = 'M-10 230V134L24 130L58 136L92 132L104 150H410V240H-10Z';
const beyond = (a, b) => `<path d="M104 150H410V204H-10V150Z" fill="#4d8ba6" opacity=".5"/><path d="M60 136L92 132L106 152L70 152Z" fill="#fffaf0" opacity=".6"/><path d="M34 130V92H44V130ZM30 92H48V88H30ZM33 88Q34 80 39 78Q44 80 45 88Z" fill="${b}"/><path d="M34 74a5 5 0 0 1 10 0Z" fill="#ffd45e"/><path d="M39 67v-4M33 70l-3 -3M45 70l3 -3" stroke="#ffd45e" stroke-width="1.300"/><path d="M214 155h144M228 161h118M244 167h84M258 173h54" stroke="#fff6d0" stroke-width="2.200" opacity=".55"/><path d="M150 158h30M170 166h26M370 160h30" stroke="#fff6d0" stroke-width="1.400" opacity=".35"/><path d="M150 150Q160 154 174 148L171 153H154ZM161 149V135Q171 141 172 147Z" fill="${b}"/>`;
const PLACES = places(`
Still Dark | It's nearly on.
Mugs | They bring their own. It's been known to run late.
One Long Note | He's been saving it up all night.
A Round of Applause | He does like to know.
For Somebody's Nephew | He tried ever so hard.
The King's Dressing Gown | It's velvet. It's got egg on.
Straight Out of the Sun | You can't look. That's the point of it.
Six Sharp | Thank you all for coming.
Milking | She's been waiting. She's not pleased.
Lark | It goes up like a thing on a string.
Another Lark | It thinks that it was him.
Cockerel | He's never been consulted.
Four, Again | There's nothing quite like it. That's a good thing.
If He's Up | It feels that it ought to.
He Was Nine | It went dark at noon. He's never got over it.
In the Soup | It's leek. He's all right.
Man Who's There for It | He's very good. You'd hardly know that he'd done it.
Whisper Street | He's got the bedroom on this side.
Hay Out | It's everybody's day.
Fifty Years of Ticks | He's on his ninth pencil.
Sorry | It rained on the fête.
Three in the Morning | Mind the knitting.
The King's Stairs | It's her, the vicar, and the twins tonight.
Finger to the Lips | It's this one. It's that sort of place.
We Know, Dear | They've always known.
Boy Back from Palmyre | "It does it there as well, and they were ALL in bed."
It Doesn't Matter If It Works | She said that. She was buttering something.
Never the Only One | He's never found out. He said that the house creaks.
Ten Past | Somebody ought to knock. You knock.
Holding Hands on the Wall | It's only because it's cold.
What If It Was Him? | You're not to say that.
Two Minutes Late | It'll have been the traffic.
On His Face | It's warm. What's it doing being warm?
One Slipper | The other one's on the fourth stair.
Who Got Up? | We did.
A Lie-In | He's having it now. Go round.
Rota | It's Mrs Finch on Wednesday. She does a very pink one.
Mondays and Thursdays | He gets up for the rest of them as well. He just stays in his slippers.
Extended Till Half Past | He's a different man on eight hours.
The Good Rail | You can see it from here, on a clear one.
From the Door | He looked back. He wished that he hadn't.
Neither of Them | It gets very hard, after the first minute.
Half His Cheese | It was a decent bit, too.
Somebody's Got To | It's only standing up. You put your hands on your knees.
Sunday | Nobody's down for it. It came up. They all pretended not to notice.
Proper Bacon | It's allowed here. Nobody's burnt it.
Sleeping Dog | It's done its shift.
Curtains | He's got some now. They've got clouds on.
Midday | He'd never seen it. He'd always been asleep in something.
Daybreak | It rings at four, and it rings again at eight, for anybody who'd rather.`);

const drd = (skin, c) => f('M-15 -28L-13 -72Q0 -81 13 -72L17 -28Q0 -22 -15 -28Z', c[0]) + f('M4 -78Q11 -76 13 -72L17 -28Q12 -24 7 -25Z', c[1]) + f('M-9 -44a11 11 0 0 1 22 0Z', SUN[1]) + l('M2 -58v-6M-6 -55l-4 -4M10 -55l4 -4', SUN[1], 2) + dot(2, -89, 10.5, skin) + dot(8, -90, 1.5, INK) + f('M-10 -91Q-12 -107 2 -108Q16 -107 14 -91Q2 -97 -10 -91Z', SUN[2]) + f('M5 -108Q16 -107 14 -91Q11 -94 7 -94Z', ROBE[0][1]) + f('M0 -106Q-14 -124 -26 -106Q-14 -108 -4 -100Z', ROBE[1][0]);
const WAR = {
  army: {
    foot: { gait: 'run', body: l('M-34 -34Q-52 -30 -50 -4', ROBE[0][0], 7) + f('M-36 -26Q-42 -50 -18 -52H14Q30 -52 36 -72L50 -86L53 -78L66 -66L61 -58L48 -61Q46 -32 28 -24Q-8 -18 -36 -26Z', CHALK[0]) + f('M-36 -26Q-8 -32 26 -34Q42 -40 48 -61Q46 -32 28 -24Q-8 -18 -36 -26Z', CHALK[1]) + l('M34 -73Q20 -62 18 -50', ROBE[0][0], 7) + dot(51, -74, 1.8, INK) + l('M46 -66L40 -48', ROBE[1][0], 2.4) + f('M-14 -52H12L14 -30H-16Z', ROBE[1][0]) + at(0, -20, 0.8, drd('#c99068', CHALK.slice(1)) + l('M12 -64L32 -58', CHALK[2], 7) + dot(34, -57, 4.4, '#c99068') + l('M-14 -36L88 -82', WOOD[1], 3.6) + f('M86 -87L108 -92L90 -76Z', CHALK[0])), legs: [[-26, -28, 28, 8, CHALK[1]], [-14, -28, 28, 8, CHALK[2]], [16, -28, 28, 8, CHALK[1]], [27, -28, 28, 8, CHALK[2]]] },
    flag: (s) => l('M0 0V-150', WOOD[1], 3.4) + f(`M0 -150Q24 ${-157 - s * 4} 56 ${-149 + s * 3}V${-101 + s * 3}Q24 ${-109 - s * 3} 0 -102Z`, ROBE[2][0]) + f(`M15 ${-117 - s}a13 13 0 0 1 26 0Z`, SUN[1]) + l(`M9 ${-116 - s}h38M28 ${-135 - s}v-7M15 ${-129 - s}l-5 -5M41 ${-129 - s}l5 -5`, SUN[1], 2.6), dust: '#ffe7b8' },
  stone: ({ pawn, ring, ball, box, part, drum, M, V, pole, spear }) => { const o = [pawn(), part(0.176, M(-0.02, 1.03, 0, 0, 0, 0.1), 1, 0, Math.PI * 2, 0, 1.6), drum(0.1, 0.02, 0.09, M(-0.02, 1.22, 0, 0, 0, 0.1), 1)]; for (let i = 0; i < 7; i++) { const a = -1.35 + i * 0.45; o.push(drum(0.001, 0.02, i % 2 ? 0.15 : 0.21, M(0.0, 1.2 + Math.cos(a) * 0.13, Math.sin(a) * 0.2, a, 0, 0), 3)); } o.push(part(0.13, M(0.2, 0.66, 0, 0, 0, 0.12, 0.35, 1, 1), 1, 0, Math.PI * 2, 0, Math.PI / 2), box(0.03, 0.022, 0.36, M(0.225, 0.655, 0, 0, 0, 0.12), 1)); for (let i = 0; i < 5; i++) { const a = -1.1 + i * 0.55; o.push(box(0.022, 0.075, 0.018, M(0.225 - Math.cos(a) * 0.02, 0.665 + Math.cos(a) * 0.185, Math.sin(a) * 0.185, a, 0, 0.12), 3)); } o.push(ring(0.2, 0.024, M(0, 0.48, 0, Math.PI / 2, 0, 0), 1), ...spear(0.12, 0.35, 1.85, 0.16), pole(V(-0.16, 0.7, 0.18), V(-0.2, 1.02, 0.25), 0.02, 0.03), pole(V(-0.2, 1.02, 0.25), V(-0.16, 1.2, 0.32), 0.03, 0.055), ring(0.056, 0.012, M(-0.155, 1.215, 0.325, 1.2, 0, 0), 3)); return o; },
  mat: [[0.09, 0.084, 0.082], [0.37, 0.34, 0.325], [1, 0.8, 0.32], [0.115, 0.078, 0.08], 0.6], best: 'nbp',
  lines: ['They\'re coming out of the sun, sir. I think. I can\'t see a thing. It\'s lovely.', 'It\'s four in the morning, and they\'re CHEERFUL.', 'It\'s gone six. They\'ve all stopped. One of them\'s holding my coat for me.', 'They say that we can have another go tomorrow.', 'Everybody\'s whispering. The king\'s dropped off.', 'We tried it at teatime. There was nobody in. They\'d gone to bed.', 'I\'ve got a sun in both eyes. It\'s still there when I shut them.', 'They clapped, sir. I\'d only got up.', 'Harris is on the rota. He\'s down for the ninth. He\'s terribly nervous.', 'It\'s all hooves and gold, and then you\'re in a hedge.', 'There\'s a bird stuck on the one note. It keeps on going up.', 'We attacked at dawn. So did they. It\'s got a bit crowded.', 'They won\'t charge till the horn\'s gone. He\'s got a cold. We\'re all just standing here.', 'Venn fell asleep on watch. So did the fellow who was creeping up on him.', 'We\'ve been on nights, and they\'ve been on mornings. I\'ve met a very nice milkman.', 'It came up pink, and nobody hit anybody for a good minute.', 'He\'s had his eight hours. Look OUT, sir!', 'It\'s all stairs. There are people sitting on them. You can\'t very well push past.', 'It\'s the first riders. They get up at two, to be sure of it.', 'He\'s at the rail. He\'s waving. He\'s got odd slippers on, and he looks marvellous.'],
};
const AIR = { n: 40, tones: ['#fff1b8', '#ffd98a', '#3a3558'], born(p, w, h, first, rnd) { p.w = w; p.h = h; p.lark = rnd(0, 1) < 0.16; p.x = rnd(0, 1) * w; p.a = rnd(0, 6); p.b = rnd(0.5, 1.5); if (p.lark) { p.y = first ? rnd(0.05, 0.6) * h : 0.62 * h; p.v = rnd(14, 26); p.sz = rnd(3.2, 5); } else { p.y = first ? rnd(0.2, 1) * h : 1.03 * h; p.v = rnd(5, 15); p.sz = rnd(0.8, 2.2); } p.life = 1e9; }, move(p, dt, wind, u) { p.a += dt * p.b; p.y -= p.v * u * dt * (p.lark ? 0.7 + 0.6 * Math.sin(p.a * 2) : 1); p.x += (Math.sin(p.a * 0.9) * (p.lark ? 5 : 9) + wind * 4) * u * dt; if (p.y < -10) { p.y = p.h * (p.lark ? 0.62 : 1.03); p.x = Math.random() * p.w; } }, draw(g, p, u) { if (p.lark) { const b = Math.sin(p.a * 26) * 0.7, s = p.sz * u; g.globalAlpha = 0.72 * Math.min(1, (0.62 - p.y / p.h) * 8, p.y / (0.05 * p.h)); if (g.globalAlpha <= 0) return; g.strokeStyle = '#3a3558'; g.lineWidth = 1.3 * u; g.beginPath(); g.moveTo(p.x - s, p.y - b * s); g.quadraticCurveTo(p.x - s * 0.4, p.y - s * 0.3 * b, p.x, p.y); g.quadraticCurveTo(p.x + s * 0.4, p.y - s * 0.3 * b, p.x + s, p.y - b * s); g.stroke(); return; } g.fillStyle = p.sz > 1.5 ? '#fff1b8' : '#ffd98a'; g.globalAlpha = (0.35 + 0.35 * Math.sin(p.a * 2)) * p.z; g.beginPath(); g.arc(p.x, p.y, p.sz * u * p.z, 0, 6.3); g.fill(); } }; // larks going up on strings, and little bits of morning
const call = (tone, k) => { const R = rng(47); R(); for (let i = 0; i < 22; i++) { const q = 2400 + R() * 1500; tone({ freq: q, dur: 0.05 + R() * 0.05, type: 'sine', gain: 0.007 + R() * 0.006, delay: i * 0.12 + R() * 0.05, slide: 0.8 + R() * 0.5 }); } if (k > 0.2) { tone({ freq: 196, dur: 3.2, type: 'sawtooth', gain: 0.012, delay: 1.4, slide: 1.01 }); tone({ freq: 294, dur: 3, type: 'triangle', gain: 0.014, delay: 1.6 }); tone({ freq: 392, dur: 2.6, type: 'sine', gain: 0.008, delay: 2 }); } if (k > 0.6) { [523, 659, 784].forEach((q, i) => tone({ freq: q, dur: 1.9, type: 'sine', gain: 0.012, delay: 4.7 + i * 0.32 })); [5.8, 5.92, 6.05, 6.16, 6.3, 6.42, 6.55, 6.7, 6.9].forEach((d) => tone({ freq: 1500 + R() * 700, dur: 0.03, noise: true, gain: 0.018, delay: d })); } }; // a lark; one long horn; the bell; and everybody clapping, the way you would for somebody's nephew
const LAND = { name: 'Eastings', queen: 'King Florian Easting, the First Light', worlds: WORLDS, places: PLACES, seat: daybreak, seatW: 112, home: 'Daybreak', kind: 'eastings', props: PROPS, horizon: HORIZON, beyond, war: WAR, air: AIR, call };

return { LAND, STORY: EASTINGS };
})();

export const LAND48 = (() => {
// The forty-eighth land: Morrowmere, where the paper comes out a day early. Queen Margit, who is always right, and everybody who sees to it.

const SKY = ['#5a5f66', '#878b8d', '#b9b7af'], NIGHT = ['#14161c', '#262a33', '#3f444d'], NEWS = ['#efe8d6', '#d8cfb9', '#b0a792'], INK = '#17181d', SLATE = ['#565b66', '#3c404b', '#262932'], RED = ['#c23b2e', '#8c2420'], SAND = ['#a09a8c', '#7f7a70', '#5e5b56', '#403f3f'], BRICK = ['#77605a', '#54433f', '#382d2c'], BRASS = ['#d9b35c', '#9a7430'], LAMP = '#ffdf96';
const MARGIT = { skin: 0, hair: 'bob', tint: 'grey', thin: 1, specs: 1, old: 1, head: ['circlet', BRASS, SLATE], chest: ['apron', SLATE, NEWS] };
const NEWSBOY = { skin: 5, hair: 'short', tint: 'black', old: 1, beard: 'stubble', soft: 1, head: ['felt', SLATE.slice(1), RED], chest: ['jerkin', SAND.slice(1), NEWS] };
const READER = { skin: 1, hair: 'fringe', tint: 'brown', young: 1, head: ['felt', NEWS, [INK, INK]], chest: ['tunic', SLATE, RED] };

const col48 = (x, y, w, n, seed = 2, c = '#7d776a') => { const R = rng(seed); R(); return Array.from({ length: n }, (_, i) => box(x, y + i * 5, w * (i === n - 1 ? 0.55 : 0.88 + R() * 0.12), 1.8, c)).join(''); };
/** A newspaper. head = one or two lines, big; everything else is about sheep. */
const paper48 = (x, y, w, h, head, o = {}) => { const q = w / 100, big = o.big || 13; return at(x, y, 1, box(-w / 2 + 3, -h / 2 + 4, w, h, K) + box(-w / 2, -h / 2, w, h, NEWS[0]) + serif('THE MORROW', 0, -h / 2 + 11 * q, 8.5 * q, INK, ' font-weight="700" letter-spacing="1.500"') + box(-w / 2 + 6 * q, -h / 2 + 14.500 * q, w - 12 * q, 0.9 * q, INK) + head.map((t, i) => serif(t, 0, -h / 2 + (29 + i * (big + 1)) * q, big * q, o.red ? RED[0] : INK, ' font-weight="700"')).join('') + [0, 1, 2].map((i) => col48(-w / 2 + (6 + i * 30.5) * q, -h / 2 + (37 + (head.length - 1) * (big + 1)) * q, 27 * q, Math.max(1, Math.floor((h - (42 + (head.length - 1) * (big + 1)) * q) / 5)), i + 2)).join(''), o.r ? ` rotate(${o.r})` : ''); };
const shore48 = (w, h, seed = 3, sky = SKY) => bands(w, h * 0.55, sky, seed) + box(-4, h * 0.5, w + 8, h * 0.4, SLATE[0]) + l([0.54, 0.585, 0.64].map((q, i) => `M${w * (0.1 + i * 0.24)} ${h * q}q12 -5 24 0t24 0t24 0`).join(''), SKY[2], 1.6, 0.6) + f(`M-4 ${h * 0.7}Q${w * 0.3} ${h * 0.63} ${w * 0.62} ${h * 0.7}T${w + 4} ${h * 0.66}V${h + 4}H-4Z`, SAND[0]) + f(`M-4 ${h * 0.84}Q${w * 0.5} ${h * 0.77} ${w + 4} ${h * 0.85}V${h + 4}H-4Z`, SAND[1]) + scatter(0, 0, w, h, Math.round(w / 9), seed + 8, (R, i) => (i % 3 ? l('M0 0L-5 13', '#e4e8ea', 1.3, 0.75) : dot(0, 0, 1.4, '#3c3c3f', 0.7)));
/** The press room: brick, brass and one very big wheel. */
const press48 = (x, y, s) => at(x, y, s, box(-46, -74, 92, 74, SLATE[1]) + box(20, -74, 26, 74, SLATE[2]) + dot(-24, -38, 27, BRASS[1]) + dot(-24, -38, 21, SLATE[1]) + l('M-24 -62V-14M-48 -38H0M-41 -55L-7 -21M-41 -21L-7 -55', BRASS[1], 3.4) + dot(-24, -38, 6, BRASS[0]) + box(-46, -80, 92, 8, SLATE[0]) + [[16, -56], [32, -56], [24, -38]].map(([a, b]) => dot(a, b, 8, SLATE[0]) + dot(a, b, 3, BRASS[0])).join('') + f('M24 -30H70V-24H24Z', NEWS[0]) + f('M46 -24H72V-18H46Z', NEWS[1]) + box(50, -18, 4, 18, SLATE[2]) + box(66, -18, 4, 18, SLATE[2]));
const room48 = (w, seed = 4, day = 1) => box(0, 0, w, 204, day ? BRICK[0] : BRICK[2]) + scatter(4, 4, w, 150, Math.round(w / 6), seed, () => box(0, 0, 16, 5, day ? BRICK[1] : '#2c2424')) + l(`M0 22Q${w / 2} 40 ${w} 20`, INK, 1.4) + Array.from({ length: Math.round(w / 48) }, (_, i) => { const px = 14 + i * 48, q = px / w; return at(px, 21 + 36 * q * (1 - q) + 2, 1, box(0, 0, 26, 33, NEWS[day ? 0 : 2]) + box(4, 4, 18, 5, INK) + col48(4, 13, 18, 4, i + 3), ` rotate(${i % 2 ? 3 : -2})`); }).join('') + box(0, 170, w, 34, BRICK[2]) + box(0, 168, w, 3, INK);
const folk = (x, y, s, i = 0, o = {}) => man(x, y, s, { skin: ['#dcb08c', '#7a4c34', '#c08a64', '#a5704c'][i % 4], c: [SLATE, SAND.slice(1), RED, BRICK][i % 4], hair: [INK, '#9a948a', '#5e4028'][i % 3], dress: i % 3 === 2, legs: SLATE[2], ...o });
const mar = (x, y, s, o = {}) => man(x, y, s, { skin: '#e8c8ae', c: SLATE, hair: '#a3a19c', dress: 1, hat: l('M-11 -47Q0 -52 11 -47', BRASS[0], 3.2), ...o });
const small48 = (red) => f('M-11 -9L9 -11L12 9L-8 12Z', NEWS[0]) + f('M-8 -6L7 -7.500L7.500 -4L-7.500 -2Z', red ? RED[0] : INK) + l('M-7 1L8 -0.500M-6 4.500L9 3M-6 8L5 7', '#7d776a', 1.2);

/** The Tomorrow Room. The lights are on; they're doing Thursday. k = 0 … 1. */
function tomorrow(k = 1, lit = false) {
  const g = lit ? LAMP : '#474c58', w = 15 + k * 27, H = 14 + k * 38; let o = `<ellipse cx="0" cy="2" rx="${28 + k * 62}" ry="${4 + k * 3}" fill="${SAND[2]}" opacity=".5"/>`;
  if (k > 0.8) o += [-78, 76].map((x, i) => box(x - 17, -26, 34, 26, BRICK[1]) + box(x + 5, -26, 12, 26, BRICK[2]) + f(`M${x - 19} -26L${x - 8} -37V-26L${x + 4} -37V-26L${x + 17} -37V-26Z`, SLATE[i]) + box(x - 11, -18, 8, 8, g) + box(x + 5, -18, 8, 8, g)).join('');
  if (k > 0.55) o += box(w * 0.52, -H - 46, 13, 50, BRICK[1]) + box(w * 0.52 + 7, -H - 46, 6, 50, BRICK[2]) + box(w * 0.52 - 2.5, -H - 49, 18, 5, SLATE[1]) + f(`M${w * 0.52 + 5} ${-H - 50}q-6 -10 4 -16q12 -6 7 -17q18 8 7 21q-9 5 -7 12Z`, SLATE[0], 0.5);
  o += box(-w, -H, w * 2, H, BRICK[0]) + box(w * 0.36, -H, w * 0.64, H, BRICK[1]);
  const teeth = 2 + Math.round(k * 3), tw = (w * 2) / teeth; for (let i = 0; i < teeth; i++) o += f(`M${-w + i * tw} ${-H}L${-w + (i + 1) * tw} ${-H - tw * 0.62}V${-H}Z`, SLATE[1]) + f(`M${-w + (i + 1) * tw - tw * 0.24} ${-H}V${-H - tw * 0.34}L${-w + (i + 1) * tw} ${-H - tw * 0.52}V${-H}Z`, g);
  o += box(-w - 2, -H - 2, w * 2 + 4, 4, SLATE[2]);
  const cols = 2 + Math.round(k * 4), rows = k > 0.55 ? 2 : 1, cw = (w * 2 - 8) / cols; for (let r = 0; r < rows; r++) for (let i = 0; i < cols; i++) { const x = -w + 4 + i * cw, y = -H + 7 + r * (H * 0.42); if (r === rows - 1 && Math.abs(x + cw * 0.36) < 8) continue; o += box(x, y, cw * 0.72, H * (rows === 2 ? 0.24 : 0.36), g) + l(`M${x + cw * 0.36} ${y}v${H * (rows === 2 ? 0.24 : 0.36)}`, BRICK[2], 1.2); }
  o += box(-5 - k * 3, -9 - k * 6, 10 + k * 6, 9 + k * 6, INK) + (lit ? box(-1, -9 - k * 6, 2, 9 + k * 6, LAMP) : '');
  if (k > 0.25) { o += [-1, 1].map((q) => at(q * (w + 8), 0, 0.42 + k * 0.4, dot(0, -9, 9, NEWS[0]) + dot(0, -9, 5.5, NEWS[1]) + dot(0, -9, 1.8, INK) + (q < 0 ? dot(-14, -7, 7, NEWS[1]) + dot(-14, -7, 1.6, INK) : dot(16, -8, 8, NEWS[1]) + dot(16, -8, 1.6, INK)))).join(''); }
  // the date, a day out, up where everybody can see it
  const s = 0.42 + k * 0.6, y = -H - 6 - k * 14; o += at(0, y, s, l('M-15 14V-4M15 14V-4', SLATE[2], 3) + box(-24, -34, 48, 34, INK) + box(-21, -31, 42, 28, NEWS[0]) + box(-21, -31, 42, 7, RED[0]) + serif('THU', 0, -8, 15, INK, ' font-weight="700"') + l('M-21 -17H21', NEWS[2], 1) + (lit ? dot(0, -18, 34, LAMP, 0.14) : ''));
  if (k > 0.8) { o += l(`M${-w} ${-H - 10}V${-H - 44}`, SLATE[2], 1.8) + f(`M${-w} ${-H - 44}q-13 -5 -27 1v19q14 -5 27 1Z`, NEWS[0]) + f(`M${-w - 3} ${-H - 41}h-21v4h21Z`, RED[0]) + serif('19', -w - 13.5, -H - 25, 10, INK, ' font-weight="700"') + l(`M${w} ${-H + 4}Q${w + 14} -34 60 -30`, INK, 1) + [0.3, 0.6].map((q) => at(w + (60 - w) * q, -H + 4 + (H - 34) * q + 2, 0.5, box(-6, 0, 12, 14, NEWS[0]) + box(-4, 2, 8, 2.500, INK))).join(''); }
  return at(0, 0, 1, o);
}

const MORROWMERE = (panel) => {
  const W = 360, H = 200, h2 = 172, wide = (...p) => panel(W, ...p), half = (...p) => panel(h2, ...p);
  return [
    { id: '48-open', at: 47001, title: 'Morrowmere', opening: true, page: [
      { cap: 'It was sleeting, and there was ash in it. A man on the beach was selling papers to nobody. Bram gave him a penny. It had a picture of him on the front, giving the man a penny.', draw: () => wide(shore48(W, H, 3), at(94, 146, 0.86, tomorrow(1, true)), man(212, 188, 1.5, { skin: '#7a4c34', c: SAND.slice(1), hat: f('M-14 -46Q0 -51 14 -46L9 -49Q8 -58 0 -58Q-8 -58 -9 -49Z', SLATE[1]), arm: [22, -32], hold: small48(), legs: SLATE[2] }), box(166, 170, 30, 18, NEWS[1]) + box(166, 176, 30, 2, INK) + box(168, 160, 28, 10, NEWS[0]), king(292, 190, 1.6, { flip: 1, arm: [18, -26] })) },
      { half: 1, cap: 'He looked at the date. He looked at it for some time.', draw: () => half(bands(h2, H, SKY, 4), paper48(86, 104, 150, 178, ['KING ARRIVES,', 'DAMP'], { r: -3, big: 11.5 }), at(128, 184, 1, f('M-26 -8H26V8H-26Z', RED[0]) + serif('THU 19', 0, 4.500, 12, NEWS[0], ' font-weight="700"'), ' rotate(-3)')) },
      { half: 1, say: 'But it\'s only Wednesday.', who: 'Bram', draw: () => half(shore48(h2, H, 5), bust(11, 'think', 8, 30, 156)) },
      { half: 1, say: 'Ah, you\'ll be wanting page two, sir. "But it\'s only Wednesday," he said.', who: 'The paper man', draw: () => half(shore48(h2, H, 6), face(NEWSBOY, 8, 32, 156)) }] },
    { id: '48-cushion', at: 47200, title: 'They\'d all read it', page: [
      { cap: 'Her soldiers were waiting on the sand. They\'d each got a paper. They knew who fell over, and when. One had brought a cushion. He put it down, looked up at the clock, waited, and fell on it.', draw: () => wide(shore48(W, H, 11), [40, 84, 128].map((x, i) => folk(x, 186, 1.35, i ? 1 : 0, { dress: 0, c: SLATE, hat: f('M-9 -48L0 -66L9 -48Z', NEWS[1]) + f('M-18 -56Q0 -46 18 -56L12 -42Q0 -45 -12 -42Z', NEWS[0]), arm: [18, -30], hold: small48() })).join(''), at(238, 186, 1, f('M-42 0Q-48 -9 -42 -17Q0 -23 44 -17Q50 -9 44 0Q0 5 -42 0Z', RED[0]) + f('M-42 0Q0 -6 44 0Q0 5 -42 0Z', RED[1])), at(268, 168, 1.35, man(0, 0, 1, { c: SLATE, skin: '#dcb08c', shut: 1, legs: SLATE[2], hat: f('M-9 -48L0 -66L9 -48Z', NEWS[1]) + f('M-18 -56Q0 -46 18 -56L12 -42Q0 -45 -12 -42Z', NEWS[0]) }), ' rotate(-84)'), king(336, 190, 1.4, { flip: 1 })) },
      { half: 1, say: 'I\'m on page six. "He was very brave about his knee." So that\'s nice. I\'ve sent one to my mum.', who: 'A soldier', draw: () => half(shore48(h2, H, 12), face(READER, 8, 32, 156)) },
      { half: 1, say: 'Doesn\'t it ever get it wrong?', who: 'Bram', draw: () => half(shore48(h2, H, 13), bust(11, 'idle', 8, 30, 156)) },
      { half: 1, say: 'How could it? It\'s in the PAPER.', who: 'The soldier', draw: () => half(shore48(h2, H, 14), face({ ...READER, eyes: 'wide' }, 8, 32, 156)) }] },
    { id: '48-turnips', at: 47400, title: 'How it\'s done', page: [
      { cap: 'Bram sat in the square and watched them do Thursday. A man read that he\'d be proposing to Mrs Pell. He went a bit pink. Then he went and got his good hat. She\'d already put hers on.', draw: () => wide(shore48(W, H, 21), box(0, 60, 120, 120, BRICK[0]), box(120, 84, 86, 96, BRICK[1]), box(20, 84, 30, 34, LAMP), box(72, 84, 30, 34, SLATE[1]), box(146, 106, 30, 74, INK), f('M-4 60H126L112 42H10Z', SLATE[1]), f('M118 84H212L198 68H130Z', SLATE[2]), box(0, 178, W, 26, SAND[2]), man(228, 190, 1.55, { skin: '#dcb08c', c: SLATE, hair: '#9a948a', beard: '#9a948a', hat: f('M-15 -46H15V-50H9V-66H-9V-50H-15Z', INK) + box(-9, -54, 18, 3, RED[0]), arm: [22, -34], hold: dot(0, -4, 5, RED[0]) + dot(5, -8, 4, RED[1]) + l('M0 0L-3 10', '#5d6b4c', 2), legs: SLATE[2] }), man(292, 190, 1.5, { flip: 1, skin: '#c08a64', c: RED, dress: 1, hair: '#5e4028', hat: f('M-19 -46Q0 -53 19 -46Q10 -48 8 -56Q0 -61 -8 -56Q-10 -48 -19 -46Z', NEWS[1]) + dot(8, -54, 4, RED[0]) }), king(338, 194, 1.2, { flip: 1 })) },
      { half: 1, say: 'I was nineteen. It should have said "wet", and I\'d put "fine". So out they all went, in their shirts. It poured. They sat on the beach in it, and they had a picnic. And they said it was fine.', who: 'Queen Margit', draw: () => half(room48(h2, 22), face(MARGIT, 8, 32, 156)) },
      { half: 1, say: 'So it isn\'t that you know.', who: 'Bram', draw: () => half(room48(h2, 23), bust(11, 'think', 8, 30, 156)) },
      { half: 1, say: 'No. I put down whatever I think they can bear. And then I lie awake.', who: 'Queen Margit', draw: () => half(room48(h2, 24, 0), glow(140, 60, 80, LAMP, 0.2), face(MARGIT, 8, 32, 156, 1)) }] },
    { id: '48-loses', at: 47600, title: 'ASHLAR LOSES', page: [
      { cap: 'It was on everybody\'s breakfast. It was on his men\'s, too. By nine they\'d packed. They were very nice about it. Harris had written "Never mind" on a card, and they\'d all signed it.', draw: () => wide(shore48(W, H, 31), paper48(70, 98, 124, 160, ['ASHLAR', 'LOSES'], { r: -4, big: 18, red: 1 }), [172, 212, 252].map((x, i) => man(x, 190, 1.4, { skin: ['#dcb08c', '#7a4c34', '#c08a64'][i], c: RED, hat: f('M-11 -44Q-12 -59 0 -59Q12 -59 11 -44Z', '#a9b0b8'), arm: i === 2 ? [22, -34] : undefined, hold: i === 2 ? f('M-10 -8H10V8H-10Z', NEWS[0]) + f('M0 4L-5 -1Q-5 -5 0 -3Q5 -5 5 -1Z', RED[0]) : '', legs: SLATE[2] }) + box(x - 26, 176, 15, 14, BRICK[1])).join(''), king(318, 192, 1.7, { flip: 1 })) },
      { half: 1, say: 'We haven\'t had it yet!', who: 'Bram', draw: () => half(shore48(h2, H, 32), bust(11, 'shock', 8, 30, 156)) },
      { half: 1, say: 'No, sir. Two o\'clock, sir. You\'re very dignified.', who: 'Harris', draw: () => half(shore48(h2, H, 33), face({ skin: 1, hair: 'short', tint: 'brown', soft: 1, young: 1, chest: ['tabard', RED, NEWS], head: ['helm', ['#a9b0b8', '#757c86'], NEWS] }, 8, 32, 156)) },
      { half: 1, cap: 'He bought all of the ones that were left. He had chips out of them.', draw: () => half(bands(h2, H, SKY, 34), at(86, 128, 1.3, f('M-44 -30L44 -36L18 54H-14Z', NEWS[0]) + f('M12 -34L44 -36L18 54H4Z', NEWS[1]) + serif('LOSES', -6, 4, 15, RED[0], ' font-weight="700" transform="rotate(-4)"') + col48(-22, 14, 34, 6, 5) + [[-32, -34, -20], [-20, -40, 8], [-8, -36, -8], [4, -44, 14], [16, -38, -6], [28, -40, 18], [-26, -48, 6], [-2, -54, -16], [14, -54, 4]].map(([x, y, r]) => at(x, y, 1, box(-4, -16, 8, 34, '#e3b45a') + box(1, -16, 3, 34, '#bd8a38'), ` rotate(${r})`)).join('') + f('M-44 -30L44 -36L41 -22L-41 -18Z', NEWS[0]))) }] },
    { id: '48-want', at: 47800, title: 'Six lines at the bottom', page: [
      { cap: 'She was on her own in there, that night. Friday\'s was all done but for a gap in the corner. She asked him what he\'d put. He said, "What do YOU want in it?" She took off her glasses. It turned out that in forty years nobody had asked.', draw: () => wide(room48(W, 41, 0), glow(170, 84, 110, LAMP, 0.22), press48(276, 170, 1.15), box(96, 124, 96, 6, BRICK[0]) + box(104, 130, 5, 40, BRICK[1]) + box(180, 130, 5, 40, BRICK[1]), box(112, 108, 56, 16, SLATE[0]), Array.from({ length: 7 }, (_, i) => box(115 + i * 7.5, 111, 5, i === 6 ? 0 : 10, NEWS[i % 2 ? 1 : 2])).join(''), at(182, 124, 0.9, box(-2, -28, 4, 28, BRASS[1]) + f('M-13 -26L-7 -40H7L13 -26Z', RED[0])), mar(66, 184, 1.65, { arm: [22, -28], hold: l('M-6 0a4 4 0 1 0 8 0a4 4 0 1 0 -8 0M4 0a4 4 0 1 0 8 0a4 4 0 1 0 -8 0', BRASS[0], 1.6) }), king(216, 188, 1.55, { flip: 1 })) },
      { half: 1, say: 'I\'d like there to be a letter. For me. It needn\'t be a long one.', who: 'Queen Margit', draw: () => half(room48(h2, 42, 0), glow(140, 60, 90, LAMP, 0.24), face({ ...MARGIT, specs: undefined, soft: 1 }, 8, 32, 156)) },
      { half: 1, cap: 'So she put that.', draw: () => half(box(0, 0, h2, H, INK), glow(86, 100, 90, LAMP, 0.2), at(86, 102, 1, box(-62, -46, 124, 92, NEWS[0]) + box(-62, -46, 124, 4, INK) + serif('POST', 0, -23, 17, INK, ' font-weight="700"') + serif('The Queen has', 0, 0, 14, INK) + serif('had a letter.', 0, 19, 14, INK) + box(-20, 32, 40, 1.4, INK), ' rotate(-2)')) },
      { cap: 'There were four hundred by lunch. There was one from Mrs Pell, who isn\'t Mrs Pell now. There was a very long one, from a queen a good way off, who\'d been hoping for somebody to write to as well.', draw: () => wide(room48(W, 44), Array.from({ length: 34 }, (_, i) => { const R = rng(i + 5); R(); const x = 60 + R() * 220, y = 184 - Math.max(0, 1 - Math.abs(x - 170) / 120) * 92 * R(); return at(x, y, 0.9 + R() * 0.4, box(-15, -10, 30, 20, NEWS[i % 3 === 2 ? 1 : 0]) + l('M-15 -10L0 2L15 -10', NEWS[2], 1.6) + dot(0, 1, 3, i % 4 ? RED[0] : BRASS[0]), ` rotate(${Math.round(R() * 50 - 25)})`); }).join(''), mar(172, 118, 1.7, { arm: [18, -34], hold: small48(), arm2: [-20, -20], legs: 'none' }), [34, 322].map((x, i) => folk(x, 192, 1.4, i + 1, { flip: i, arm: [20, -30], hold: box(-8, -6, 16, 12, NEWS[0]) })).join('')) }] },
    { id: '48-blank', at: 48000, title: 'The one after', page: [
      { cap: 'ASHLAR LOSES, it had said, in red, right across. There was some more, over the page, that nobody had bothered with. It said "HAT". And it had blown off, too, at two o\'clock, and gone out to sea. He\'d won by then.', draw: () => wide(bands(W, 120, SKY, 51), box(-4, 96, W + 8, 110, SLATE[0]), l('M10 124q14 -7 28 0t28 0t28 0M210 118q12 -6 24 0t24 0t24 0M60 172q16 -8 32 0t32 0t32 0', SKY[2], 2.4, 0.7), at(258, 146, 1.3, f('M-34 6Q0 -4 34 6Q0 14 -34 6Z', RED[1]) + f('M-19 4Q-20 -22 -2 -20Q18 -24 19 4Q0 -2 -19 4Z', RED[0]) + f('M-19 -2Q0 -8 19 -2V4Q0 -2 -19 4Z', INK) + f('M14 -4Q34 -30 30 -44Q14 -34 8 -8Z', NEWS[0]), ' rotate(-9)'), f('M-4 206V166Q70 150 150 206Z', SAND[0]), king(46, 186, 1.6, { arm: [22, -42] }), scatter(0, 0, W, H, 40, 51, (R, i) => (i % 3 ? l('M0 0L-5 13', '#e4e8ea', 1.3, 0.7) : dot(0, 0, 1.4, '#3c3c3f', 0.7)))) },
      { half: 1, say: 'We printed HIGH QUEEN WINS. Four thousand copies. One has to get ahead. And then they stopped, and nobody had won, and it was gone midnight. But it had been in the paper, you see. So everybody said that she had.', who: 'Queen Margit', draw: () => half(room48(h2, 52), face(MARGIT, 8, 32, 156)) },
      { half: 1, cap: 'It was in a drawer. It had gone the colour of tea. It was three hundred years old, and it was the first mistake that they\'d ever made.', draw: () => half(box(0, 0, h2, H, BRICK[1]), box(8, 14, 156, 176, INK), at(86, 102, 1, box(-62, -78, 124, 156, '#cbb07c') + f('M-62 -78H-20L-62 -40Z', '#a98d5a') + serif('THE MORROW', 0, -60, 11, '#4a3826', ' font-weight="700" letter-spacing="1.500"') + box(-54, -54, 108, 1.4, '#4a3826') + serif('HIGH', 0, -26, 26, '#4a3826', ' font-weight="700"') + serif('QUEEN', 0, 0, 26, '#4a3826', ' font-weight="700"') + serif('WINS', 0, 26, 26, '#4a3826', ' font-weight="700"') + col48(-54, 38, 50, 7, 3, '#8d7348') + col48(4, 38, 50, 7, 5, '#8d7348'), ' rotate(2)')) },
      { move: 1, say: 'This is what was really going on. She\'s got her king in the corner, and she\'s just shuffling it. There\'s no way out of there, at all. I\'d have put "QUIET NIGHT".', who: 'Queen Margit', draw: () => wide(room48(W, 54), face(MARGIT, 6, 26, 142), sheet(262, 104, 170, 112, [], { r: 2 }), at(262, 104, 1, serif('24. Kb2', 0, 2, 40, INK, ' font-weight="700"') + box(-60, 16, 120, 1.600, INK) + serif('QUIET NIGHT', 0, 36, 13, RED[0], ' font-weight="700" letter-spacing="2"'), ' rotate(2)')) },
      { cap: 'Then she showed him something. She does tomorrow. She can generally do the day after. But for a while now, she can\'t do the one after that. She sets the type, and she inks it, and she pulls it. And it comes out white.', draw: () => wide(room48(W, 55, 0), glow(200, 90, 120, LAMP, 0.24), press48(76, 176, 1.25), at(206, 104, 1, box(-44, -56, 94, 118, K) + box(-48, -60, 96, 120, '#fbf8ef'), ' rotate(2)'), mar(284, 192, 1.6, { flip: 1, arm: [26, -44] }), king(334, 194, 1.45, { flip: 1 })) },
      { half: 1, say: 'When did it start?', who: 'Bram', draw: () => half(room48(h2, 56, 0), glow(20, 70, 90, LAMP, 0.24), bust(11, 'think', 8, 30, 156)) },
      { half: 1, say: 'When you mended your roof. I should think that it\'s because nobody\'s decided. Isn\'t it marvellous? Do wrap up.', who: 'Queen Margit', draw: () => half(room48(h2, 57, 0), glow(150, 70, 90, LAMP, 0.24), face({ ...MARGIT, soft: 1 }, 8, 32, 156)) }] },
  ];
};

const WORLDS = lights('morrowmere', [['#b9b2a2', '#77726a'], ['#5d626c', '#363a43']], [
  ['sleet', false, [90, 60, 12, '#e8e6de'], ['#565c64', '#83888b', '#b5b3ab'], ['#777b7f', '#5e6268'], ['#99948a', '#7f7b73', '#64625d', '#47474a']],
  ['ash', false, [290, 74, 18, '#d97a55'], ['#3f3d42', '#74686a', '#ab8a7c'], ['#625b60', '#4c474d'], ['#847c76', '#6b6562', '#524f50', '#39393d']],
  ['edition', false, [180, 52, 13, '#fff8e0'], ['#6d7883', '#a3a9a9', '#d8d3c2'], ['#8b9193', '#6f7579'], ['#b3ac9a', '#979183', '#76726a', '#53524f']],
  ['ink', true, [300, 46, 10, '#dfe0dc'], ['#101218', '#22262f', '#434852'], ['#2c3039', '#21242c'], ['#4f4f50', '#3f4043', '#303238', '#21232a']],
  ['blank', false, [180, 70, 28, '#ffffff'], ['#b9bdbe', '#d9d9d3', '#f3f0e6'], ['#bfc0bc', '#a5a8a6'], ['#d0cabb', '#b5b0a3', '#918e86', '#696965']],
]);
const bundle = `<path d="M-15 0V-17H15V0Z" fill="#efe8d6"/><path d="M6 0V-17H15V0Z" fill="#b0a792"/><path d="M-15 -4.500H15M-15 -8.500H15M-15 -12.500H15" stroke="#b0a792" stroke-width="1.200"/><path d="M-13 -17L-9 -22H17L15 -17Z" fill="#fbf8ef"/><path d="M-4 -20H9" stroke="#c23b2e" stroke-width="2"/><path d="M-1 0V-17L3 -22" stroke="#7b5540" stroke-width="1.700" fill="none"/>`;
const boatp = `<path d="M-15 -2Q0 6 15 -2L10 3H-10Z" fill="#565b66" opacity=".6"/><path d="M-16 -10L-10 0H10L16 -10L6 -7L0 -20L-6 -7Z" fill="#efe8d6"/><path d="M0 -20L6 -7L16 -10L10 0H2Z" fill="#b0a792"/><path d="M-10 -5H-2M-9 -3H-3" stroke="#17181d" stroke-width="1"/>`;
const typep = `<path d="M-10 0V-22L-4 -27H14V-5L8 0Z" fill="#565b66"/><path d="M8 0V-22L14 -27V-5Z" fill="#262932"/><path d="M-10 -22L-4 -27H14L8 -22Z" fill="#8a8f98"/><path d="M-6 -4V-18H-3L1 -10L4 -18H5V-4H2.500V-11L-0.500 -5H-1.500L-4 -11V-4Z" fill="#d9b35c"/>`;
const marram = `<path d="M-2 0Q-6 -14 -15 -19M0 0Q-2 -18 -7 -29M1 0Q2 -18 6 -31M3 0Q7 -13 16 -18M2 0Q9 -8 17 -8" stroke="#8c886c" stroke-width="2" fill="none" stroke-linecap="round"/><path d="M0 0Q0 -12 -3 -20M2 0Q5 -12 11 -22" stroke="#605d4a" stroke-width="1.600" fill="none"/>`;
const wreck = `<path d="M-19 0Q-17 -12 -8 -14L16 -7Q20 -3 19 0Z" fill="#382d2c"/><path d="M-13 -11Q-19 -22 -15 -30M-5 -13Q-9 -25 -5 -33M4 -11Q2 -22 6 -28M12 -8Q12 -16 16 -20" stroke="#54433f" stroke-width="3" fill="none"/><path d="M-8 -14L16 -7" stroke="#77605a" stroke-width="2"/>`;
const postp = `<path d="M-8 0V-28Q-8 -37 0 -37Q8 -37 8 -28V0Z" fill="#c23b2e"/><path d="M2 -36.500Q8 -35 8 -28V0H2Z" fill="#8c2420"/><path d="M-9.500 -28H9.500V-31H-9.500Z" fill="#8c2420"/><path d="M-5 -25H5V-23H-5Z" fill="#17181d"/><path d="M-4 -20H4V-13H-4Z" fill="#efe8d6"/><path d="M-4 -25L-2 -30L7 -28L5 -25Z" fill="#fbf8ef"/><path d="M-9.500 0H9.500V-3H-9.500Z" fill="#17181d"/>`;
const PROPS = [[prop(17, marram, 1), 20, 27, 12], [prop(16, bundle), 19, 24, 6], [prop(16, boatp), 19, 20, 5], [prop(13, typep), 16, 29, 4], [prop(19, wreck), 23, 34, 4], [prop(10, postp), 12, 39, 3]];
const HORIZON = 'M-10 230V156L60 154L130 157L210 150L262 118L290 104L302 108L318 102L350 126L410 150V240H-10Z';
const beyond = (a, b) => `<path d="M-10 156H214L200 176Q90 184 -10 178Z" fill="#565b66" opacity=".7"/><path d="M290 104L302 108L318 102L312 116L300 120L292 114Z" fill="#d97a55" opacity=".75"/><path d="M304 102Q292 84 310 70Q330 58 318 36Q352 52 336 76Q318 86 316 102Z" fill="${b}" opacity=".38"/><path d="M20 164q8 -4 16 0t16 0M88 160q8 -4 16 0t16 0M130 168q8 -4 16 0t16 0" stroke="#d9d9d3" stroke-width="1.500" fill="none" opacity=".6"/><path d="M54 158Q66 163 84 157L80 162H60ZM67 157V136M67 137Q80 143 79 154H67Z" fill="${b}" stroke="${b}" stroke-width="1.200"/><path d="M232 146V122H256V146ZM230 122L238 114V122L247 114V122L256 114V122ZM250 112V98H254V112Z" fill="${b}"/><path d="M236 128h5v6h-5ZM246 128h5v6h-5Z" fill="#ffdf96"/>`;
const PLACES = places(`
Thursday the Nineteenth | It's Wednesday.
Page Two | He said that it was only Wednesday.
King Arrives, Damp | You did, and you were.
A Penny for It | It says here that you'll want change.
Selling to Nobody | He sold one. He'd read that he would.
Sleet with Bits In | It's ash. It comes over from the mountain.
The Cushion | It's his own. He's got it embroidered.
Ten Past Two | He falls over at quarter past.
Page Six | He's very brave about his knee.
One for His Mum | She's cut it out.
It's in the Paper | So.
Good Hat | He's only got it for this.
Mrs Pell's Step | She's been stood there since the first edition.
A Bit Pink | So's she.
She Put "Fine" | It was not fine.
Wet Picnic | They had a lovely time. They'd been told to.
What They Can Bear | It's a short list. She keeps it by the bed.
Lost Dog Column | They've all been found. It doesn't come out till they are.
Cartoon | Nobody gets it. They laugh at quarter to nine.
Births | He's not due till Friday. He's got a mind of his own.
Crossword | They've done it. It's the answers that they're waiting for.
In Red, Right Across | It's rather a big typeface.
Harris Has Packed | He's folded yours as well.
Never Mind | They've all signed it. Somebody's drawn a horse.
Very Dignified | You weren't told about the wind.
Chips | They're better out of the sports pages.
Vinegar | You can still read "LOSES".
Two O'Clock | It's time you were off.
The Other Half of It | It's over the page.
Out to Sea | It's floating. It looks quite smart.
Friday's | There's a gap in the corner.
Without Her Glasses | She looks about nineteen.
Forty Years | Nobody had asked.
It Needn't Be Long | It was eleven pages.
By Lunch | They've sent out for a second sack.
Not Mrs Pell Now | She's Mrs Pell-Hardcastle.
A Queen a Good Way Off | She's asked for a photograph. Nobody knows what one is.
The Sticky Drawer | It sticks. It's been a while.
Four Thousand Copies | One has to get ahead.
Gone Midnight | It had already gone to press.
First Mistake | They've framed the second.
The Colour of Tea | Some of it's tea.
QUIET NIGHT | It'd never have sold.
Compositor | He can read upside down and backwards. He's hopeless at menus.
Weather, Page Nine | It says "you'll see".
She Pulled It Again | White.
The Day After the Day After | There's nothing in it yet. Go carefully.
Stop Press | So they did.
Under the Clock | It's the only thing here that's got the right day.
The Tomorrow Room | The lights are on. They're doing the horoscopes. She's stuck on yours.`);

const hat48 = f('M-9 -92L2 -112L13 -92Z', NEWS[1]) + f('M-19 -101Q2 -89 23 -101L15 -85Q2 -89 -11 -85Z', NEWS[0]) + l('M-7 -90L10 -90', INK, 1.6);
const sld = (skin, c) => f('M-15 -28L-13 -72Q0 -81 13 -72L17 -28Q0 -22 -15 -28Z', c[0]) + f('M4 -78Q11 -76 13 -72L17 -28Q12 -24 7 -25Z', c[1]) + box(-15, -46, 31, 4, INK) + box(-9, -66, 16, 13, NEWS[0]) + box(-7, -64, 12, 3, RED[0]) + l('M-7 -58H5M-7 -55.500H2', INK, 0.9) + dot(2, -87, 10.5, skin) + dot(8, -88, 1.5, INK) + hat48;
const WAR = {
  army: {
    foot: { gait: 'march', body: l('M-13 -14L-6 -116', SLATE[2], 3.4) + f('M-9 -114L-4 -140L-1 -114L-5 -106Z', BRASS[0]) + l('M-4.500 -130V-114', INK, 1.4) + sld('#dcb08c', SLATE) + l('M12 -64L25 -52', SLATE[1], 7) + dot(26, -51, 4.2, '#dcb08c') + f('M14 -68L42 -72L46 -38L18 -34Z', NEWS[0]) + f('M18 -64L39 -67L39.500 -60L19 -57Z', INK) + l('M20 -51L41 -54M20.500 -46L41.500 -49M21 -41L36 -43', '#7d776a', 1.8), legs: [[-9, -30, 30, 8, SLATE[2]], [6, -30, 30, 8, INK]] },
    second: { gait: 'march', body: sld('#7a4c34', SAND.slice(1)) + at(0, -34, 1, f('M-30 -14H34V12H-30Z', NEWS[1]) + f('M-30 -14H34L38 -20H-24Z', NEWS[0]) + l('M-30 -8H34M-30 -2H34M-30 4H34', NEWS[2], 1.2) + l('M-12 12V-14L-7 -20M18 12V-14L23 -20', BRICK[1], 2)) + l('M-10 -64L-20 -42M12 -64L24 -42', SAND[2], 7), legs: [[-9, -30, 30, 8, INK], [6, -30, 30, 8, SLATE[2]]] },
    flag: (s) => l('M0 0V-150', SLATE[2], 3.4) + f(`M0 -150Q24 ${-157 - s * 4} 48 ${-149 + s * 3}V${-91 + s * 3}Q24 ${-99 - s * 3} 0 -92Z`, NEWS[0]) + f(`M0 -150Q24 ${-157 - s * 4} 48 ${-149 + s * 3}V${-137 + s * 3}Q24 ${-145 - s * 3} 0 -138Z`, RED[0]) + serif('19', 24, -106 - s, 26, INK, ' font-weight="700"'), dust: '#8d8a84' },
  stone: ({ pawn, box, part, drum, cut, ring, M, V, pole, spear }) => { const hat = [[-0.3, 0], [0, 0.31], [0.3, 0], [0.15, 0.05], [0, 0.065], [-0.15, 0.05]], o = [pawn(), cut(hat, 0.2, M(-0.1, 1.05, 0, 0, Math.PI / 2, 0), 1), box(0.03, 0.44, 0.32, M(0.27, 0.68, 0.02, 0, 0, -0.16), 1), box(0.012, 0.075, 0.25, M(0.302, 0.8, 0.02, 0, 0, -0.16), 3)]; for (let i = 0; i < 4; i++) o.push(box(0.012, 0.02, i === 3 ? 0.15 : 0.25, M(0.289 - i * 0.0085, 0.71 - i * 0.055, i === 3 ? -0.03 : 0.02, 0, 0, -0.16), 0)); [-0.06, 0.06].forEach((z, i) => o.push(pole(V(-0.21, 0.5 + i * 0.05, z), V(-0.25, 0.98 + i * 0.05, z), 0.05, 0.05, 1), ring(0.052, 0.012, M(-0.23, 0.75 + i * 0.05, z, Math.PI / 2, 0, 0), 3))); o.push(drum(0.19, 0.2, 0.05, M(0, 0.5, 0), 2), part(0.16, M(-0.01, 0.95, 0, 0, 0, 0.1), 1, 0, Math.PI * 2, 0, 1.2), ...spear(0.08, -0.32, 1.7, 0.05)); return o; },
  mat: [[0.062, 0.065, 0.074], [0.3, 0.3, 0.3], [1, 0.32, 0.2], [0.07, 0.074, 0.084], 0.72], best: 'rbk',
  lines: ['They know what we\'re going to do, sir. I don\'t know what we\'re going to do.', 'It says here that I say this.', 'He\'s got a cushion. That\'s not in the spirit of it.', 'They all fell back at ten to three. It was ten to three.', 'Harris is on page four. He gets a paper cut. He\'s wearing gloves.', 'I\'ve read to the end, sir. I shan\'t spoil it.', 'It\'s sleet AND ash. You can\'t brush it off, and you can\'t leave it.', 'We went left. They\'d got a picture of us going left.', 'They\'re very polite. They\'ve said well done already.', 'Somebody\'s used our battle plan for a hat.', 'We tried doing nothing. "ASHLAR DOES NOTHING." Page one.', 'I did a little dance, sir, just to see. It was in the late edition.', 'Venn\'s been buying them up. He\'s built a wall. It\'s a good read.', 'One of ours asked to be left out. They\'ve put "and others".', 'The press is going again. You can feel it in your teeth.', 'There\'s a misprint. It says that we\'ve got wings. They\'re all looking up.', 'It\'s stopped saying what happens, sir. They\'ve gone ever so quiet.', 'They\'ve turned it over. They\'ve turned it back. There\'s nothing on it.', 'It\'s a man with a blank sheet, sir. He says, "What do we do NOW?" I said, "Well, duck."', 'She\'s at the window. She\'s got ink on her nose. She\'s watching to see what happens.'],
};
const AIR = { n: 72, tones: ['#e6ebee', '#46454a', '#8c8a88'], born(p, w, h, first, rnd) { p.w = w; p.h = h; p.ice = rnd(0, 1) < 0.62; p.x = rnd(-0.05, 1.15) * w; p.y = first ? rnd(0, 1) * h : -10; p.a = rnd(0, 6); p.b = rnd(0.7, 1.6); p.v = p.ice ? rnd(190, 300) : rnd(14, 28); p.sz = p.ice ? rnd(5, 10) : rnd(1, 2.4); p.life = 1e9; }, move(p, dt, wind, u) { p.a += dt * p.b; p.y += p.v * u * dt; p.x += (p.ice ? -p.v * 0.34 + wind * 16 : Math.sin(p.a) * 13 + wind * 9) * u * dt; if (p.y > p.h + 10) { p.y = -10; p.x = Math.random() * p.w * 1.2; } if (p.x < -14) p.x += p.w + 24; if (p.x > p.w * 1.2) p.x -= p.w; }, draw(g, p, u) { if (p.ice) { g.strokeStyle = '#e6ebee'; g.globalAlpha = 0.36 * p.z; g.lineWidth = 1.1 * u; g.beginPath(); g.moveTo(p.x, p.y); g.lineTo(p.x - p.sz * 0.34 * u, p.y + p.sz * u); g.stroke(); return; } g.save(); g.translate(p.x, p.y); g.rotate(p.a); g.globalAlpha = 0.6 * p.z; g.fillStyle = p.b > 1.1 ? '#46454a' : '#8c8a88'; g.beginPath(); g.moveTo(-p.sz * u, -p.sz * 0.3 * u); g.lineTo(p.sz * 0.4 * u, -p.sz * 0.8 * u); g.lineTo(p.sz * u, p.sz * 0.4 * u); g.lineTo(-p.sz * 0.3 * u, p.sz * 0.7 * u); g.fill(); g.restore(); } }; // sleet coming down in a hurry, and ash that's got all day
const call = (tone, k) => { const R = rng(48); R(); for (let i = 0; i < 2; i++) tone({ freq: 240, dur: 2.4, noise: true, gain: 0.02, delay: i * 3.1, slide: 0.55 }); for (let i = 0; i < 9; i++) { const d = 0.7 + i * 0.52 - i * i * 0.008; tone({ freq: 86, dur: 0.13, type: 'square', gain: 0.02 + k * 0.01, delay: d, slide: 0.6 }); tone({ freq: 1900, dur: 0.04, noise: true, gain: 0.03, delay: d + 0.02 }); tone({ freq: 170, dur: 0.08, type: 'triangle', gain: 0.028, delay: d + 0.21, slide: 0.8 }); tone({ freq: 3800, dur: 0.1, noise: true, gain: 0.009, delay: d + 0.31, slide: 1.4 }); } if (k > 0.5) tone({ freq: 1568, dur: 1.2, type: 'sine', gain: 0.018, delay: 5.6 }); }; // the sea, twice; the press getting into its stride; and the little bell that means it's done
const LAND = { name: 'Morrowmere', queen: 'Queen Margit Strand, the Prophet', worlds: WORLDS, places: PLACES, seat: tomorrow, seatW: 116, home: 'The Tomorrow Room', kind: 'morrowmere', props: PROPS, horizon: HORIZON, beyond, war: WAR, air: AIR, call };

return { LAND, STORY: MORROWMERE };
})();

export const LAND49 = (() => {
// The forty-ninth land: Skaldrift, where nobody has said a word for three hundred years. King Harald, and the one he's been practising.

const DAY = ['#aebdca', '#cfd9df', '#eceff0'], NIGHT = ['#0f1f30', '#1f3a4e', '#466878'], DUSK = ['#5d6f8c', '#a3a5b8', '#e2cfc6'], SNOW = ['#fbfcfc', '#dde7ee', '#b4c7d5', '#8299ad'], INK = '#1a2430', PLUM = ['#7d4a63', '#5a3249', '#3d2233'], MOSS = ['#7a8b5e', '#56683f'], OCHRE = ['#d1a04c', '#9b7030'], WOOL = ['#eee3cf', '#cdbda2', '#9d8c74'], PINE = ['#3d6560', '#264743'], CHALKB = ['#33404a', '#222c35'], LAMP = '#ffd68c';
const HARALD = { skin: 0, hair: 'long', tint: 'fair', beard: 'full', old: 1, soft: 1, head: ['coronet', ['#d5dde2', '#93a3af'], PLUM], chest: ['coat', PLUM, WOOL] };
const WRAPPER = { skin: 4, hair: 'short', tint: 'grey', old: 1, soft: 1, beard: 'short', head: ['cap', MOSS, WOOL], chest: ['coat', MOSS, WOOL] };
const CHILD = { skin: 2, hair: 'braid', tint: 'red', young: 1, round: 1, eyes: 'wide', head: ['cap', OCHRE, WOOL], chest: ['coat', OCHRE, WOOL] };

const flakes = (w, h, seed, n = 40) => scatter(0, 0, w, h, n, seed, (R) => dot(0, 0, 1 + R() * 1.6, '#ffffff', 0.9));
const pine49 = (x, y, s) => at(x, y, s, box(-3, -10, 6, 10, '#4b3a34') + f('M-24 -8L0 -38L24 -8ZM-18 -28L0 -56L18 -28ZM-12 -46L0 -70L12 -46Z', PINE[0]) + f('M0 -70L12 -46L4 -46L18 -28H6L24 -8H4Z', PINE[1]) + f('M-22 -10Q-10 -20 0 -38L6 -30Q-4 -16 -22 -10ZM-16 -30Q-8 -40 0 -56L5 -48Q-2 -34 -16 -30ZM-10 -48Q-5 -58 0 -70L4 -62Q-1 -50 -10 -48Z', SNOW[0]));
const snow49 = (w, h, seed = 3, sky = DAY) => bands(w, h * 0.62, sky, seed) + f(`M-4 ${h * 0.6}L${w * 0.14} ${h * 0.43}L${w * 0.24} ${h * 0.52}L${w * 0.42} ${h * 0.34}L${w * 0.6} ${h * 0.55}L${w * 0.78} ${h * 0.42}L${w + 4} ${h * 0.58}V${h * 0.8}H-4Z`, sky === NIGHT ? '#2f4d61' : SNOW[2]) + f(`M${w * 0.42} ${h * 0.34}L${w * 0.6} ${h * 0.55}L${w * 0.47} ${h * 0.5}ZM${w * 0.78} ${h * 0.42}L${w + 4} ${h * 0.58}L${w * 0.84} ${h * 0.54}Z`, SNOW[3], 0.6) + f(`M-4 ${h * 0.66}Q${w * 0.3} ${h * 0.56} ${w * 0.62} ${h * 0.65}T${w + 4} ${h * 0.61}V${h + 4}H-4Z`, sky === NIGHT ? SNOW[3] : SNOW[1]) + f(`M-4 ${h * 0.82}Q${w * 0.5} ${h * 0.73} ${w + 4} ${h * 0.83}V${h + 4}H-4Z`, sky === NIGHT ? SNOW[2] : SNOW[0]);
/** Felt, on everything. Quilted, so that it stays up. */
const quilt = (x, y, w, h, c = PLUM, g = 24) => { let d = ''; for (let i = -Math.ceil(h / g); i * g < w; i++) { const a = x + i * g; const c1 = Math.max(x, a), y1 = y + (c1 - a), c2 = Math.min(x + w, a + h), y2 = y + (c2 - a); if (c2 > c1) d += `M${c1} ${y1}L${c2} ${y2}M${c1} ${y + h - (y1 - y)}L${c2} ${y + h - (y2 - y)}`; } return box(x, y, w, h, c[0]) + l(d, c[1], 1.8); };
const hall49 = (w, seed = 3, c = PLUM) => quilt(0, 0, w, 168, c) + box(0, 0, w, 14, c[2] || c[1]) + box(0, 164, w, 40, WOOL[1]) + scatter(0, 170, w, 28, Math.round(w / 12), seed, () => l('M-6 0Q0 -4 6 0', WOOL[2], 1.6)) + box(0, 164, w, 3, c[1]);
const slate49 = (x, y, w, h, lines, o = {}) => at(x, y, 1, box(-w / 2 - 6, -h / 2 - 6, w + 12, h + 12, '#8a6547') + box(-w / 2 - 6, h / 2 + 1, w + 12, 5, '#5f4431') + box(-w / 2, -h / 2, w, h, CHALKB[0]) + f(`M${-w / 2} ${h / 2}L${w * 0.1} ${-h / 2}H${w * 0.3}L${-w * 0.2} ${h / 2}Z`, '#ffffff', 0.05) + lines.map((t, i) => serif(t, 0, (i - (lines.length - 1) / 2) * (o.gap || 22) + (o.size || 18) * 0.34, o.size || 18, '#f2f1ea', ' font-style="italic"')).join(''), ` rotate(${o.r || 0})`);
const folk = (x, y, s, i = 0, o = {}) => man(x, y, s, { skin: ['#e6bd9c', '#7a4c34', '#d1a07a', '#a5704c'][i % 4], c: [MOSS, OCHRE, WOOL.slice(1), PLUM][i % 4], hair: ['#d8c08a', INK, '#7a3f24'][i % 3], dress: i % 3 === 1, legs: WOOL[2], hat: f('M-12 -44Q-13 -60 0 -61Q13 -60 12 -44Z', [OCHRE, PLUM, MOSS, WOOL][i % 4][0]) + box(-13, -48, 26, 6, WOOL[0]) + dot(0, -62, 4, WOOL[0]), ...o });
const har = (x, y, s, o = {}) => man(x, y, s, { skin: '#eec6a8', c: PLUM, hair: '#dcc48e', beard: '#dcc48e', dress: 1, hat: f('M-10 -47L-10 -56L-5 -51L0 -59L5 -51L10 -56V-47Z', '#d5dde2'), ...o });
const bobble = (c, x, y, k = 1) => f(`M${x - 11 * k} ${y}Q${x - 12 * k} ${y - 14 * k} ${x} ${y - 15 * k}Q${x + 12 * k} ${y - 14 * k} ${x + 11 * k} ${y}Z`, c[0]) + f(`M${x + 2 * k} ${y - 15 * k}Q${x + 12 * k} ${y - 14 * k} ${x + 11 * k} ${y}H${x + 5 * k}Q${x + 8 * k} ${y - 9 * k} ${x + 2 * k} ${y - 15 * k}Z`, c[1]) + box(x - 12 * k, y - 3 * k, 24 * k, 6 * k, WOOL[0]) + dot(x, y - 17 * k, 4.4 * k, WOOL[0]);
const hushman = (x, y, s, o = {}) => at(x, y, s, l('M-7 0V-16M7 0V-16', WOOL[2], 7) + f('M-15 -10L-11 -36Q0 -42 11 -36L15 -10Q0 -5 -15 -10Z', SNOW[0]) + f('M4 -39Q9 -38 11 -36L15 -10Q10 -7 5 -7Z', SNOW[2]) + box(-13, -24, 26, 4, PLUM[0]) + dot(0, -46, 9, o.skin || '#e6bd9c') + dot(-2, -45, 1.1, INK) + dot(4, -45, 1.1, INK) + bobble(o.c || PLUM, 0, -49, 0.92) + (o.arm === 0 ? '' : l('M11 -30L16 -20L4 -36', SNOW[1], 5) + dot(3, -38, 3, WOOL[1])));

/** The Hush. You can't hear the door. k = 0 … 1. */
function hush(k = 1, lit = false) {
  const g = lit ? LAMP : '#50606e', w = 20 + k * 22, H = 12 + k * 20, R = 20 + k * 46; let o = `<ellipse cx="0" cy="2" rx="${30 + k * 62}" ry="${5 + k * 4}" fill="${SNOW[1]}" opacity=".8"/>`;
  const hut = (x, y, s, c) => at(x, y, s, box(-15, -13, 30, 13, c[0]) + l('M-15 -13L-2 0M-5 -13L8 0M5 -13L15 -3M15 -13L2 0M5 -13L-8 0M-5 -13L-15 -3', c[1], 1.2) + f('M-20 -11Q-14 -28 0 -31Q14 -28 20 -11Q10 -15 0 -14Q-10 -15 -20 -11Z', SNOW[0]) + f('M0 -31Q14 -28 20 -11Q12 -15 5 -14Q8 -24 0 -31Z', SNOW[1]) + f('M-4 0V-8Q0 -12 4 -8V0Z', INK) + dot(-9, -7, 2, g) + dot(9, -7, 2, g));
  if (k > 0.8) o += hut(-80, 1, 0.84, MOSS) + hut(80, 1, 0.86, OCHRE);
  if (k > 0.25) o += hut(-w - 15 - k * 3, 2, 0.62 + k * 0.16, OCHRE) + hut(w + 15 + k * 3, 2, 0.62 + k * 0.16, MOSS);
  o += quilt(-w, -H, w * 2, H, PLUM, 8 + k * 3) + f(`M${w * 0.4} ${-H}H${w}V0H${w * 0.4}Z`, PLUM[2], 0.35);
  // the roof, like an upturned boat with a very thick blanket on
  const roof = (y, a, r) => f(`M${-a} ${y}Q${-a * 0.72} ${y - r * 0.7} 0 ${y - r}Q${a * 0.72} ${y - r * 0.7} ${a} ${y}Q${a * 0.5} ${y - 5} 0 ${y - 3}Q${-a * 0.5} ${y - 5} ${-a} ${y}Z`, SNOW[0]) + f(`M0 ${y - r}Q${a * 0.72} ${y - r * 0.7} ${a} ${y}Q${a * 0.66} ${y - 4} ${a * 0.3} ${y - 4}Q${a * 0.42} ${y - r * 0.6} 0 ${y - r}Z`, SNOW[1]) + l(`M${-a * 0.8} ${y - 1}Q${-a * 0.4} ${y - 5} 0 ${y - 3.500}Q${a * 0.4} ${y - 5} ${a * 0.8} ${y - 1}`, SNOW[2], 1.6);
  o += roof(-H + 2, w + 9, R * 0.56);
  if (k > 0.55) { const y2 = -H - R * 0.36; o += quilt(-w * 0.44, y2 - 8, w * 0.88, 16, MOSS, 8) + roof(y2 - 6, w * 0.62, R * 0.5); }
  const top = k > 0.55 ? -H - R * 0.36 - 6 - R * 0.5 : -H + 2 - R * 0.56; o += l(`M0 ${top + 2}V${top - 12 - k * 9}M${-5 - k * 3} ${top - 8 - k * 7}H${5 + k * 3}`, '#5f4431', 2.4) + `<g transform="translate(0 ${top - 6 - k * 6}) scale(${0.5 + k * 0.4})">${f('M-9 4Q-7 0 -7 -5Q-6 -13 0 -13Q6 -13 7 -5Q7 0 9 4Z', WOOL[0]) + l('M-8 1H8M-7 -4H7M-5 -9H5', WOOL[2], 1.4) + dot(0, 6, 3.4, WOOL[1])}</g>`;
  o += f(`M${-5 - k * 5} 0V${-7 - k * 6}Q0 ${-13 - k * 9} ${5 + k * 5} ${-7 - k * 6}V0Z`, INK) + (lit ? f(`M-2 0V${-8 - k * 6}Q0 ${-11 - k * 7} 2 ${-8 - k * 6}V0Z`, LAMP) : '') + [-0.72, 0.72].map((q) => dot(q * w, -H * 0.48, 2.4 + k * 1.6, WOOL[1]) + dot(q * w, -H * 0.48, 1.6 + k * 1.1, g)).join('');
  if (k > 0.8) o += l(`M${-w - 5} 0V-68`, '#5f4431', 1.9) + f(`M${-w - 5} -68q-14 -4 -28 1v22q14 -5 28 -1Z`, SNOW[3]) + f(`M${-w - 21} -47v-12q2 -3 4 0v12Z`, WOOL[0]) + l(`M${-w - 26} -55q7 -4 14 0M${-w - 26} -54q7 4 14 0`, PLUM[1], 1.700);
  return at(0, 0, 0.98, o);
}

const SKALDRIFT = (panel) => {
  const W = 360, H = 200, h2 = 172, wide = (...p) => panel(W, ...p), half = (...p) => panel(h2, ...p);
  const finger = (x, y, s) => at(x, y, s, f('M-8 26V-14Q-8 -24 0 -24Q8 -24 8 -14V26Z', '#8f5b3e') + f('M3 -23Q8 -22 8 -14V26H3Z', '#6d4029') + f('M-4 -21Q0 -25 4 -21V-14H-4Z', '#cf9f86') + f('M-14 20Q0 12 16 20V60H-14Z', WOOL[0]) + f('M6 16Q12 17 16 20V60H6Z', WOOL[1]));
  return [
    { id: '49-open', at: 48001, title: 'Skaldrift', opening: true, page: [
      { cap: 'It was snowing, and it made no noise. That\'s usual. But then the horse made no noise either.', draw: () => wide(snow49(W, H, 3), at(110, 142, 0.9, hush(1, true)), pine49(330, 168, 0.9), pine49(24, 176, 0.76), at(252, 184, 1, l('M-22 0V-20M-10 0V-20M14 0V-20M24 0V-20', '#d9d2c5', 5.500) + [-22, -10, 14, 24].map((x) => `<ellipse cx="${x}" cy="-3" rx="6" ry="5" fill="${PLUM[0]}"/>`).join('') + f('M-28 -20Q-32 -42 -12 -42H12Q24 -42 28 -58L40 -68L43 -61L54 -52L49 -46L38 -49Q36 -24 22 -19Q-8 -14 -28 -20Z', '#f3efe6') + l('M27 -58Q17 -48 15 -40M-28 -34Q-40 -28 -37 -10', '#c7bba6', 5) + dot(42, -58, 1.5, INK)), at(250, 154, 1, king(0, 0, 1.1)), flakes(W, H, 3)) },
      { half: 1, cap: 'A man had put socks on it. He\'d done all four feet before Bram noticed.', draw: () => half(snow49(h2, H, 4), at(66, 60, 1, l('M-22 -70V60M34 -70V60', '#f3efe6', 26) + l('M-13 -70V60M43 -70V60', '#d9d2c5', 8) + [-22, 34].map((x, i) => f(`M${x - 17} 34Q${x} 26 ${x + 17} 34L${x + 20} 78Q${x} 88 ${x - 20} 78Z`, [PLUM, OCHRE][i][0]) + l(`M${x - 18} 48Q${x} 42 ${x + 18} 48M${x - 19} 60Q${x} 54 ${x + 19} 60`, WOOL[0], 3)).join('')), man(142, 186, 1.5, { flip: 1, sit: 1, skin: '#7a4c34', c: MOSS, hair: '#a3a19c', beard: '#a3a19c', arm: [22, -22], legs: WOOL[2], hat: f('M-12 -44Q-13 -60 0 -61Q13 -60 12 -44Z', MOSS[0]) + box(-13, -48, 26, 6, WOOL[0]) }), flakes(h2, H, 5, 18)) },
      { half: 1, cap: 'Bram said, "Good morning." Four people fainted.', draw: () => half(snow49(h2, H, 6), [[34, 178, -86], [80, 160, 84], [118, 186, -84], [146, 158, 88]].map(([x, y, r], i) => at(x, y, 1.05, folk(0, 0, 1, i, { dress: 0, shut: 1 }), ` rotate(${r})`)).join(''), flakes(h2, H, 7, 18)) },
      { half: 1, cap: 'The man put a finger to his lips. He didn\'t say "Shh." You\'d have heard that.', draw: () => half(snow49(h2, H, 8), face(WRAPPER, 8, 32, 156), finger(90, 166, 1.05)) }] },
    { id: '49-socks', at: 48200, title: 'In their socks', page: [
      { cap: 'They fight in white, in the snow, with their boots off. You don\'t hear them. You feel a sort of draught. There\'d been twenty of his men in a line, and they looked round, and there were nine.', draw: () => wide(snow49(W, H, 11), [150, 186, 222, 258].map((x) => man(x, 150, 0.95, { c: ['#b8483c', '#86302c'], skin: '#d9a882', hat: f('M-11 -44Q-12 -59 0 -59Q12 -59 11 -44Z', '#9aa5ae'), legs: INK })).join(''), [30, 78, 306].map((x, i) => hushman(x, 190 - (i % 2) * 6, 1.35, { c: [PLUM, OCHRE, MOSS][i], skin: ['#e6bd9c', '#7a4c34', '#d1a07a'][i] })).join(''), at(182, 196, 1, f('M-60 6Q-40 -20 0 -18Q44 -20 60 6Z', SNOW[1]) + [-34, -12, 12, 34].map((x, i) => at(x, -6, 1, l('M0 0V-14', INK, 6) + f('M-4 -12H10V-17Q4 -22 -4 -19Z', '#54433c'), ` rotate(${i * 12 - 16})`)).join('')), flakes(W, H, 11)) },
      { half: 1, cap: 'Nobody said "ow". It would only have made things worse.', draw: () => half(snow49(h2, H, 12), man(86, 186, 2.1, { c: ['#b8483c', '#86302c'], skin: '#d9a882', arm: [6, -40], arm2: [-6, -40], hat: f('M-11 -46Q-12 -59 0 -59Q12 -59 11 -46Z', '#9aa5ae') + dot(4, -64, 6, SNOW[0]), legs: INK }), flakes(h2, H, 12, 18)) },
      { half: 1, say: 'A SPOON WAS DROPPED HERE', who: 'A plaque', draw: () => half(quilt(0, 0, h2, H, MOSS), at(86, 96, 1, f('M-66 -40H66V40H-66Z', OCHRE[1]) + f('M-62 -36H62V36H-62Z', OCHRE[0]) + [[-55, -29], [55, -29], [-55, 29], [55, 29]].map(([x, y]) => dot(x, y, 2.6, OCHRE[1])).join('') + `<ellipse cx="0" cy="-18" rx="9" ry="12" fill="${OCHRE[1]}"/>` + l('M0 -8V20', OCHRE[1], 4) + serif('in my grandfather\'s day', 0, 32, 9.5, PLUM[2], ' font-style="italic"'))) },
      { half: 1, cap: 'There was a wreath under it.', draw: () => half(quilt(0, 0, h2, 140, MOSS), box(0, 136, h2, 70, SNOW[0]), at(86, 130, 1, `<circle r="34" fill="none" stroke="${PINE[1]}" stroke-width="17"/><circle r="36" fill="none" stroke="${PINE[0]}" stroke-width="8" stroke-dasharray="7 5"/>` + [0, 72, 144, 216, 288].map((a) => `<g transform="rotate(${a})">${dot(0, -34, 4, '#b8483c') + dot(7, -31, 3, '#b8483c')}</g>`).join('') + f('M-6 28L-16 56L-4 50L0 58L4 50L16 56L6 28Z', PLUM[0]))) }] },
    { id: '49-slate', at: 48400, title: 'The king\'s slate', page: [
      { cap: 'King Harald met him in the hall. He was enormous, and he took great care about where he put his feet. There was felt on the walls, and on the chairs, and on the cat. He\'d got a slate. He\'d written it out beforehand, and he\'d checked the spelling.', draw: () => wide(hall49(W, 21), at(42, 166, 1, f('M-26 0V-54Q-24 -66 0 -66Q24 -66 26 -54V0Z', MOSS[0]) + l('M-26 -40H26M-26 -20H26M-9 -66V0M9 -66V0', MOSS[1], 1.8)), har(130, 188, 2.35, { arm: [24, -26], arm2: [22, -14] }), slate49(206, 126, 76, 44, ['HOW DO', 'YOU DO'], { size: 15, gap: 18, r: 3 }), at(268, 188, 1, f('M-20 0Q-24 -18 -6 -20Q10 -22 14 -10Q20 -2 10 0Z', OCHRE[0]) + f('M8 -10Q4 -26 10 -30L13 -25H19L22 -30Q27 -20 22 -12Q15 -6 8 -10Z', OCHRE[0]) + l('M-18 -8L12 -4M-10 -18L4 0M-19 -2Q-32 -4 -30 -16', OCHRE[1], 1.8) + dot(14, -18, 1.2, INK) + dot(19, -18, 1.2, INK)), king(326, 190, 1.55, { flip: 1 })) },
      { half: 1, cap: 'It\'s in their law book. It\'s a very quiet one. When the fog came, they\'d all stopped talking, because of what had been lost. It was only meant to be for a week.', draw: () => half(hall49(h2, 22, MOSS), at(86, 108, 1, f('M-66 -46Q-32 -58 0 -46Q32 -58 66 -46V46Q32 34 0 46Q-32 34 -66 46Z', PLUM[1]) + f('M-60 -48Q-30 -58 0 -46V40Q-30 30 -60 40Z', WOOL[0]) + f('M60 -48Q30 -58 0 -46V40Q30 30 60 40Z', '#f6eedf') + serif('Hush,', -30, -18, 14, INK, ' font-style="italic"') + serif('for one', -30, 0, 13, INK, ' font-style="italic"') + serif('week.', -30, 17, 13, INK, ' font-style="italic"') + Array.from({ length: 6 }, (_, i) => l(`M12 ${-32 + i * 11}q18 -6 38 ${-1}`, WOOL[1], 1.2)).join(''))) },
      { half: 1, say: 'Nobody knew how to be the first.', who: 'The slate', draw: () => half(hall49(h2, 23), slate49(86, 96, 132, 96, ['Nobody', 'knew how to', 'be the first.'], { size: 21, gap: 27, r: -2 })) },
      { half: 1, cap: 'Bram thought about it, all through dinner. Dinner was soup. Naturally.', draw: () => half(hall49(h2, 24), bust(11, 'think', 8, 30, 156)) }] },
    { id: '49-ice', at: 48600, title: 'Out on the ice', page: [
      { cap: 'He followed the king\'s footprints, that night. They went a long way. There he was, right out in the middle of the lake, where nobody could possibly hear him. He\'d taken his crown off.', draw: () => wide(bands(W, 130, NIGHT, 31), f('M-4 108L60 74L104 96L170 58L240 104L300 78L364 106V130H-4Z', '#2f4d61'), f('M170 58L240 104L196 92ZM300 78L364 106L322 98Z', SNOW[2], 0.6), box(-4, 122, W + 8, 84, SNOW[3]), f('M-4 206V188Q160 172 364 192V206Z', SNOW[1]), `<ellipse cx="206" cy="152" rx="120" ry="16" fill="#a7c0cf"/>`, l('M120 150l40 6l22 -5M230 160l34 -7l40 6', SNOW[0], 1.4, 0.7), Array.from({ length: 12 }, (_, i) => `<ellipse cx="${46 + i * 13.5}" cy="${188 - i * 2.9}" rx="${3.4 - i * 0.14}" ry="${1.7 - i * 0.07}" fill="${SNOW[3]}"/>`).join(''), har(212, 154, 0.98, { hat: '', arm2: [-10, -6] }), king(34, 194, 1.35), flakes(W, H, 31, 30)) },
      { half: 1, cap: 'He opened his mouth. He\'d got it all ready. He\'d been out here every night for eleven years.', draw: () => half(bands(h2, H, NIGHT, 32), face({ ...HARALD, head: undefined, eyes: 'wide', brow: undefined }, 8, 32, 156), flakes(h2, H, 32, 22)) },
      { half: 1, cap: 'All that came out was a breath. It hung about in front of him for a bit, and then it went.', draw: () => half(bands(h2, H, NIGHT, 33), f('M30 128Q16 102 44 94Q46 66 80 72Q104 52 126 78Q152 82 144 108Q148 132 116 130Q74 146 30 128Z', SNOW[1], 0.5), f('M50 122Q42 104 64 100Q70 82 94 88Q118 84 120 106Q126 122 104 122Q76 130 50 122Z', SNOW[0], 0.55), flakes(h2, H, 34, 22)) },
      { half: 1, cap: 'Bram went back the way he\'d come, and he put his feet in the same holes. He knew what it was to have something in the roof, and not be able to say so.', draw: () => half(bands(h2, H, NIGHT, 35), bust(11, 'idle', 8, 30, 156), flakes(h2, H, 36, 22)) }] },
    { id: '49-laugh', at: 48800, title: 'On his behind', page: [
      { cap: 'What happened was that Bram slipped. It was a very good one. Both feet went up. His crown went one way, and his dinner went the other. And somebody laughed.', draw: () => wide(snow49(W, H, 41), at(176, 160, 1.7, man(0, 0, 1, { skin: '#d9a882', c: ['#4d6b8f', '#35506e'], hair: '#5a3d29', beard: '#5a3d29', arm: [20, -44], arm2: [-20, -44], legs: '#3b2f35' }), ' rotate(-62)'), at(270, 60, 1.5, f('M-11 6L-13 -8L-6 -1L0 -11L6 -1L13 -8L11 6Z', '#e4bd62'), ' rotate(28)'), at(74, 74, 1.3, f('M-13 -4H13Q11 8 0 8Q-11 8 -13 -4Z', OCHRE[0]), ' rotate(-30)') + dot(96, 58, 4, '#c98a4c') + dot(106, 72, 3, '#c98a4c') + dot(92, 44, 2.500, '#c98a4c'), l('M118 186Q160 180 216 188', SNOW[2], 4), folk(318, 192, 1.05, 2, { c: OCHRE, hair: '#a8492a', flip: 1, arm: [14, -40] }), [28, 62].map((x, i) => folk(x, 192, 1.4, i)).join(''), flakes(W, H, 41, 26)) },
      { half: 1, say: 'HA!', who: 'A small girl', draw: () => half(snow49(h2, H, 42), face(CHILD, 8, 32, 156), flakes(h2, H, 43, 16)) },
      { half: 1, cap: 'It went right down the street. It came back off the hill. Everybody stood completely still, and listened to it.', draw: () => half(bands(h2, H, DAY, 44), at(86, 196, 0.94, hush(1, true)), l('M30 40Q86 6 142 40M44 58Q86 32 128 58M58 74Q86 56 114 74', OCHRE[0], 3, 0.8), flakes(h2, H, 45, 16)) },
      { cap: 'Her mother had gone as white as a sheet. The king came down the steps. He got down on one knee, in the snow, which took a while. He looked at the girl. He wrote something, and he turned it round.', draw: () => wide(snow49(W, H, 46), har(118, 188, 2.1, { sit: 1, dress: 0, legs: PLUM[2], arm: [22, -18] }), slate49(184, 132, 62, 40, ['AGAIN,', 'PLEASE'], { size: 13, gap: 16, r: 4 }), folk(256, 190, 1.15, 2, { c: OCHRE, hair: '#a8492a', flip: 1 }), folk(306, 192, 1.65, 1, { flip: 1, arm: [2, -38], arm2: [-2, -38] }), flakes(W, H, 47, 26)) },
      { half: 1, cap: 'So Bram had to go and fall over again. He did it nine times. He was black and blue.', draw: () => half(snow49(h2, H, 48), bust(11, 'cool', 8, 30, 156), flakes(h2, H, 49, 16)) }] },
    { id: '49-sorry', at: 49000, title: 'One word', page: [
      { cap: 'They fought it out on the ice, in the end, with their breath going up. When it was done the king put down his slate. He looked round at everybody. He took a very deep breath.', draw: () => wide(bands(W, 124, DUSK, 51), f('M-4 112L70 72L120 98L190 56L250 100L310 76L364 104V130H-4Z', SNOW[2]), f('M190 56L250 100L212 90ZM310 76L364 104L330 96Z', SNOW[3], 0.6), box(-4, 122, W + 8, 84, SNOW[1]), [20, 52, 84, 276, 308, 340].map((x, i) => folk(x, 148 + (i % 2) * 5, 0.92, i, { flip: i > 2 })).join(''), har(180, 192, 2.2), slate49(122, 188, 40, 24, [], { r: -14 }), king(248, 192, 1.6, { flip: 1 }), flakes(W, H, 51, 24)) },
      { say: 'Sorry.', who: 'King Harald', draw: () => wide(bands(W, H, DUSK, 52), face({ ...HARALD, head: undefined }, 96, 26, 160), flakes(W, H, 53, 34)) },
      { half: 1, cap: 'And all of the snow came down off all of the roofs, at once.', draw: () => half(bands(h2, H, DUSK, 54), at(86, 150, 0.84, hush(0.7, true)), f('M-4 206V160Q20 134 44 152Q66 126 90 150Q118 128 136 150Q160 136 176 158V206Z', SNOW[0]), scatter(0, 84, h2, 70, 34, 55, (R) => dot(0, 0, 2 + R() * 4, SNOW[0]))) },
      { half: 1, cap: 'It turned out that he could talk perfectly well. His voice was a bit rusty. It was very kind.', draw: () => half(hall49(h2, 56), glow(30, 60, 80, LAMP, 0.25), face(HARALD, 8, 32, 156)) },
      { cap: '"That\'s when the horse went in. We could all see it. She was done for. It only needed somebody to say so. Just to go over and say, well, that\'s that, then, and you both played awfully well, and who\'d like some tea? There were fifty-one of us in that room. And we all looked at our feet."', draw: () => wide(box(0, 0, W, H, INK), glow(180, 118, 110, LAMP, 0.18), Array.from({ length: 13 }, (_, i) => { const x = 16 + i * 27.3, y = 96 - Math.abs(i - 6) * 1.2; return f(`M${x - 15} ${y + 50}V${y + 8}Q${x} ${y - 6} ${x + 15} ${y + 8}V${y + 50}Z`, i % 2 ? '#2f3b49' : '#273240') + dot(x, y - 2, 10, ['#6f625c', '#54433c', '#7d6d62'][i % 3]) + f(`M${x - 10} ${y - 3}Q${x} ${y - 16} ${x + 10} ${y - 3}Z`, '#3b4756'); }).join(''), at(180, 184, 1.25, f('M-26 -26H26V-22H-26ZM-3 -22H3V0H-3Z', '#8a6547') + [-16, -8, 8, 17].map((x, i) => f(`M${x - 3} -26h6l-2 -7h-2Z`, i % 2 ? WOOL[0] : '#7b7288')).join('') + f('M-3 -26H7L5 -31Q8 -36 4 -40L-2 -42L-1 -39L-5 -35L-3 -33L0 -34Q-1 -30 -3 -26Z', '#7b7288') + f('M-52 0V-14Q-54 -40 -44 -43Q-34 -40 -36 -14V0Z', '#8f89a8') + dot(-44, -50, 7, '#e0c0a4') + f('M52 0V-14Q54 -40 44 -43Q34 -40 36 -14V0Z', '#6d5a50') + dot(44, -50, 7, '#c99a78'))) },
      { move: 1, say: 'Mine\'s the horse. He wrote it down, and he rubbed out what he\'d been going to say. You can see where. I\'ve said it now, though.', who: 'King Harald', draw: () => wide(hall49(W, 58), glow(40, 60, 100, LAMP, 0.22), face(HARALD, 6, 26, 142), sheet(262, 104, 170, 112, [], { r: -2 }), at(262, 104, 1, serif('24... Na4+', 0, 0, 36, INK, ' font-weight="700"') + serif('Sorry', 0, 32, 17, '#b9b09c', ' font-style="italic"') + l('M-34 24Q0 36 36 24M-30 32Q2 22 34 32', '#d8cfba', 4, 0.8), ' rotate(-2)')) },
      { cap: 'Nobody else knew what to say, either. It had been three hundred years. It got quite awkward. Then somebody at the back said, "Olaf, you\'ve had my ladder since March." And that was it. They were all still at it at four in the morning.', draw: () => wide(hall49(W, 59), glow(180, 70, 130, LAMP, 0.24), [26, 72, 118, 166, 214, 262, 304, 340].map((x, i) => folk(x, i % 2 ? 196 : 182, 1.36, i, { flip: i % 2, arm: [[18, -40], [22, -30], [12, -46], [24, -36]][i % 4] })).join(''), [[52, 56, 1], [142, 42, -1], [238, 54, 1], [322, 44, -1]].map(([x, y, q], i) => at(x, y, 1, f(`M-24 -13Q-26 -20 -16 -20H18Q27 -20 25 -11V2Q26 10 17 10H${q * 6 + 5}L${q * 13} 22L${q * 6 - 6} 10H-17Q-26 10 -24 2Z`, WOOL[0]) + [0, 1, 2].map((j) => l(`M-16 ${-12 + j * 7}H${[14, 9, 16][(i + j) % 3]}`, INK, 2)).join(''))).join('')) }] },
  ];
};

const WORLDS = lights('skaldrift', [['#e7edf0', '#9db1c1'], ['#6f889c', '#3f576b']], [
  ['felt', false, [90, 62, 13, '#ffffff'], ['#a9b9c7', '#cbd6dd', '#edf0f1'], ['#b7c8d4', '#94aabb'], ['#eef3f5', '#d6e1e8', '#b8cad6', '#8ea5b7']],
  ['hush', true, [296, 50, 13, '#eff4f4'], ['#0c1a2a', '#1b3448', '#416374'], ['#2b4659', '#203749'], ['#7690a3', '#5c778c', '#445e73', '#2c4357']],
  ['breath', false, [280, 116, 20, '#ffd9c0'], ['#586b8a', '#a19fb4', '#e6cdc2'], ['#8e97ac', '#717c94'], ['#dcdbe3', '#bfc4d3', '#9ca6bb', '#717f98']],
  ['aurora', true, [70, 60, 10, '#dff5e8'], ['#0b1c2c', '#1d4a53', '#4e8b7c'], ['#24454f', '#1a3540'], ['#6d929a', '#527880', '#3b5f69', '#25424e']],
  ['thaw', false, [180, 50, 22, '#fff5d4'], ['#7fb0cf', '#bcd8e2', '#f6efdc'], ['#a5bfca', '#7f9fae'], ['#ffffff', '#e2ecf0', '#bfd2db', '#8eabba']],
]);
const firp = `<path d="M-3 0V-9H3V0Z" fill="#4b3a34"/><path d="M-20 -7L0 -32L20 -7ZM-15 -24L0 -47L15 -24ZM-10 -39L0 -59L10 -39Z" fill="#3d6560"/><path d="M0 -59L10 -39H4L15 -24H5L20 -7H4Z" fill="#264743"/><path d="M-19 -8Q-9 -16 0 -32L5 -25Q-4 -12 -19 -8ZM-14 -25Q-7 -33 0 -47L4 -40Q-2 -28 -14 -25ZM-9 -40Q-4 -48 0 -59L4 -52Q-1 -42 -9 -40Z" fill="#fbfcfc"/>`;
const shushman = `<path d="M-13 0Q-18 -18 0 -20Q18 -18 13 0Z" fill="#fbfcfc"/><path d="M4 -20Q18 -16 13 0H5Q10 -10 4 -20Z" fill="#b4c7d5"/><circle cx="0" cy="-26" r="9.500" fill="#fbfcfc"/><path d="M4 -35Q10 -31 9 -23Q7 -17 2 -17Q8 -24 4 -35Z" fill="#dde7ee"/><circle cx="-3.500" cy="-28" r="1.300" fill="#1a2430"/><circle cx="3" cy="-28" r="1.300" fill="#1a2430"/><path d="M14 -12L4 -18L0 -23" stroke="#4b3a34" stroke-width="2.200" fill="none" stroke-linecap="round"/><path d="M-9 -34Q0 -46 9 -34Z" fill="#7d4a63"/><path d="M-10 -35H10V-31.500H-10Z" fill="#eee3cf"/>`;
const bootsp = `<path d="M-14 0V-20H-4V-9Q3 -8 3 0Z" fill="#7d4a63"/><path d="M-15 -23H-3V-17H-15Z" fill="#eee3cf"/><path d="M2 1V-18H12V-8Q19 -7 19 1Z" fill="#d1a04c"/><path d="M1 -21H13V-15H1Z" fill="#eee3cf"/><path d="M-14 0H3V-2.500H-14ZM2 1H19V-1.500H2Z" fill="#3d2233"/>`;
const sledge = `<path d="M-20 -2Q-22 -10 -14 -9H18M-16 0H16" stroke="#5f4431" stroke-width="2.600" fill="none"/><path d="M-10 -9V0M8 -9V0" stroke="#5f4431" stroke-width="2"/><path d="M-12 -9Q-16 -22 -4 -23Q0 -29 7 -24Q18 -23 15 -9Z" fill="#eee3cf"/><path d="M7 -24Q18 -23 15 -9H6Q12 -16 7 -24Z" fill="#cdbda2"/><path d="M-9 -15Q0 -11 12 -16" stroke="#7d4a63" stroke-width="2.200" fill="none"/>`;
const hare = `<path d="M-12 0Q-16 -12 -4 -14Q6 -16 9 -8L10 0Z" fill="#fbfcfc"/><path d="M2 -14.500Q8 -13 9 -8L10 0H4Q7 -8 2 -14.500Z" fill="#dde7ee"/><circle cx="9" cy="-15" r="5.500" fill="#fbfcfc"/><path d="M6 -19Q1 -32 5 -34Q9 -30 9 -20ZM10 -20Q9 -33 13 -34Q16 -29 12 -19Z" fill="#fbfcfc"/><path d="M5 -33.500L6 -29M13 -33.500L13 -29" stroke="#1a2430" stroke-width="2"/><circle cx="11" cy="-16" r="1.100" fill="#1a2430"/><circle cx="-12" cy="-4" r="3" fill="#dde7ee"/>`;
const bellw = `<path d="M-13 0V-33M13 0V-33M-16 -33H16" stroke="#5f4431" stroke-width="3"/><path d="M-10 -8Q-8 -12 -8 -19Q-7 -29 0 -29Q7 -29 8 -19Q8 -12 10 -8Z" fill="#eee3cf"/><path d="M-9 -12H9M-8 -17H8M-7 -22H7" stroke="#7d4a63" stroke-width="2"/><circle cx="0" cy="-5" r="4" fill="#cdbda2"/><path d="M-17 -33Q0 -40 17 -33Z" fill="#fbfcfc"/>`;
const PROPS = [[prop(20, firp), 23, 62, 11], [prop(17, shushman), 18, 42, 4], [prop(17, bootsp), 19, 24, 4], [prop(20, sledge), 23, 29, 3], [prop(12, hare, 1), 15, 36, 5], [prop(15, bellw), 18, 39, 2]];
const HORIZON = 'M-10 230V150L34 112L62 128L112 84L150 116L186 100L232 134L286 92L330 122L366 104L410 140V240H-10Z';
const beyond = (a, b) => `<path d="M34 112L62 128L50 130L42 124L30 130L18 126ZM112 84L150 116L136 114L122 122L110 110L98 118L90 102ZM286 92L330 122L314 120L300 126L288 112L272 120L264 108ZM366 104L396 128L380 126L366 120L352 124L346 114Z" fill="#fbfcfc" opacity=".75"/><path d="M206 156Q208 134 236 130Q264 134 266 156Z" fill="#fbfcfc" opacity=".8"/><path d="M214 156V148H258V156Z" fill="${b}"/><path d="M232 156V149Q236 145 240 149V156Z" fill="#ffd68c"/><path d="M58 158Q60 142 78 139Q96 142 98 158Z" fill="#fbfcfc" opacity=".7"/><path d="M64 158V152H92V158Z" fill="${b}"/><circle cx="78" cy="155" r="2" fill="#ffd68c"/>${[14, 130, 152, 300, 322, 352, 384].map((x, i) => `<path d="M${x - 8} 162L${x} ${140 - (i % 3) * 5}L${x + 8} 162Z" fill="${b}" opacity=".7"/><path d="M${x - 3} ${150 - (i % 3) * 3}L${x} ${140 - (i % 3) * 5}L${x + 3} ${150 - (i % 3) * 3}Z" fill="#fbfcfc" opacity=".8"/>`).join('')}`;
const PLACES = places(`
Four Socks | It's got used to them. It's asked for a hat.
Where He Said Good Morning | They've all come round. They're in bed.
Finger on the Lips | He's got a cold finger.
Snow | It's very good at it.
More Snow | You didn't hear it arrive.
Socks Only | It's cold, but it's only fair.
A Sort of Draught | That was eleven people.
There Were Nine | You'd better count again.
Ow | It was a thought.
Where the Spoon Landed | It landed on the handle. It bounced.
Wreath | It's changed on Fridays.
Felt | It's on the inside, too.
Cat in a Cosy | It never made any noise. It's insulted.
How Do You Do | He'd got "Hello" on the back, in case.
Checked the Spelling | He'd had to look up "do".
For One Week | It's been a long one.
How to Be the First | There isn't a chapter on it.
More Soup | They tried toast. Once.
Squeaky Stair | It's been taken away. There's a gap. You jump.
Choir Practice | They all stand in a row and think of it.
Knock Knock | You wave at the window.
A Silent Row | They're both facing the wall.
Town Crier | He runs in and he makes a face.
Joke | He's drawn it. It's a duck.
Cradle | They're let off till they're two. Everybody comes to listen.
Footprints | They're all pointing the same way.
Middle of the Lake | You could shout it out here. He's tried.
His Path | He's worn a path.
One Breath | That's still it, over there.
Same Holes | He's got enormous feet.
Both Feet Up | It was beautifully done.
Still Going Round | It's that laugh. It's over here now.
Off the Hill | It came back a bit deeper.
Again, Please | Take your time.
Nine Times | He sat on a cushion till Saturday.
The Small Girl | She's thought of another one.
Humming | It's coming from under that hat.
One Knee | He'll need a hand back up.
He Put Down the Slate | It's just there. Mind.
That Word | It's not a long one. It's the start that's hard.
All the Roofs | You'd better have stood back.
A Bit Rusty | He's had honey.
Fifty-One Pairs of Feet | They were very interesting, it turned out.
What He'd Rubbed Out | You can see it if you tip it to the light.
Who'd Like Some Tea? | It would have done it.
Olaf's Ladder | It's snapped. He hadn't liked to mention it.
Still At It | There's three hundred years of weather to get through.
The Whistling Kettle | They let it whistle. They all just sat there.
Goodnight | GOODNIGHT. Sorry. Goodnight.
All the Felt | They've still got the felt. It's lovely and warm. You just have to speak up.`);

const hsh = (skin, c) => f('M-16 -26L-14 -72Q0 -80 14 -72L18 -26Q0 -20 -16 -26Z', SNOW[0]) + f('M5 -77Q12 -75 14 -72L18 -26Q12 -22 7 -23Z', SNOW[2]) + box(-15, -50, 32, 5, PLUM[0]) + f('M-13 -76Q0 -70 14 -76L13 -68Q0 -63 -12 -68Z', c[0]) + dot(2, -86, 10, skin) + dot(8, -86, 1.5, INK) + bobble(c, 2, -91, 1.05);
const WAR = {
  army: {
    foot: { gait: 'run', body: hsh('#e6bd9c', OCHRE) + l('M-6 -16L56 -92', '#5f4431', 4) + f('M50 -104Q66 -116 74 -100Q80 -88 66 -80Q50 -78 46 -90Z', WOOL[0]) + l('M50 -100L70 -84M58 -108L76 -92M48 -90L62 -106', WOOL[2], 1.8) + l('M10 -58L26 -56', SNOW[1], 8) + dot(27, -56, 4.6, OCHRE[0]), legs: [[-9, -28, 28, 10, WOOL[1]], [7, -28, 28, 10, WOOL[2]]] },
    second: { gait: 'march', body: hsh('#7a4c34', MOSS) + l('M14 -56L20 -72L10 -80', SNOW[1], 7) + dot(9, -80, 4.4, PLUM[0]) + f('M-34 -78Q-14 -84 2 -74V-36Q-14 -22 -34 -34Z', PLUM[0]) + l('M-34 -64L-8 -28M-26 -80L2 -46M2 -70L-30 -32M-14 -80L-34 -56', PLUM[1], 2), legs: [[-9, -28, 28, 10, WOOL[2]], [7, -28, 28, 10, WOOL[1]]] },
    flag: (s) => l('M0 0V-150', '#5f4431', 3.4) + f(`M0 -150Q24 ${-157 - s * 4} 50 ${-149 + s * 3}V${-95 + s * 3}Q24 ${-103 - s * 3} 0 -96Z`, SNOW[3]) + f(`M20 ${-101 - s}V${-132 - s}Q25 ${-140 - s} 30 ${-132 - s}V${-101 - s}Z`, WOOL[0]) + l(`M9 ${-121 - s}Q25 ${-130 - s} 41 ${-121 - s}M9 ${-119 - s}Q25 ${-108 - s} 41 ${-119 - s}`, PLUM[1], 3), dust: '#ffffff' },
  stone: ({ pawn, part, drum, ball, ring, box, M, V, pole }) => { const o = [pawn(), part(0.185, M(-0.01, 1.03, 0, 0, 0, 0.08), 1, 0, Math.PI * 2, 0, 1.6), ring(0.18, 0.036, M(-0.005, 1.04, 0, Math.PI / 2, 0, 0), 0), ball(0.075, -0.03, 1.26, 0, 0), ring(0.17, 0.045, M(0.02, 0.86, 0, Math.PI / 2, 0, 0), 1), drum(0.2, 0.31, 0.44, M(-0.02, 0.62, 0), 1, false, 14)]; for (let i = 0; i < 7; i++) { const a = -1.5 + i * 0.5; o.push(pole(V(Math.cos(a) * 0.21 - 0.02, 0.83, Math.sin(a) * 0.21), V(Math.cos(a + 0.42) * 0.315 - 0.02, 0.42, Math.sin(a + 0.42) * 0.315), 0.011), pole(V(Math.cos(a) * 0.21 - 0.02, 0.83, Math.sin(a) * 0.21), V(Math.cos(a - 0.42) * 0.315 - 0.02, 0.42, Math.sin(a - 0.42) * 0.315), 0.011)); } for (let i = 0; i < 5; i++) { const a = -0.8 + i * 0.4; o.push(ball(0.02, Math.cos(a) * 0.29 - 0.02, 0.6, Math.sin(a) * 0.29, 3)); } o.push(pole(V(0.1, 0.36, 0.34), V(-0.02, 1.4, 0.4), 0.022, 0.02), drum(0.12, 0.12, 0.27, M(-0.04, 1.44, 0.4, Math.PI / 2, 0, 0), 1, false, 12), ring(0.122, 0.018, M(-0.04, 1.44, 0.32, 0, 0, 0), 0), ring(0.122, 0.018, M(-0.04, 1.44, 0.48, 0, 0, 0), 0), ring(0.123, 0.013, M(-0.04, 1.44, 0.4, 0, 0, 0), 3), box(0.03, 0.2, 0.05, M(0.2, 0.93, 0.0, 0, 0, 0.2), 1)); return o; },
  mat: [[0.08, 0.094, 0.108], [0.33, 0.375, 0.41], [0.72, 0.9, 1], [0.083, 0.094, 0.115], 0.84], best: 'nkr',
  lines: ['(He\'s pointing at the trees, sir. He\'s doing a bear. It might be Harris.)', '(He\'s holding up nine fingers. He\'s holding up ten. He\'s dropped his hat.)', '(It\'s a note. It says "they\'re behind you". It\'s dated yesterday.)', '(He\'s nodding. No. He\'s shivering.)', '(He\'s drawn it in the snow. It\'s us. We\'ve got crosses on.)', '(He opened his mouth to report, and eleven of them looked at him.)', '(He\'s taken his boots off. He\'s going to try it their way.)', '(They\'ve borrowed Venn. They\'ve left a receipt.)', '(It\'s a whole charge, sir. It\'s going past now. Feel that?)', '(He\'s crying. It\'s all right. He\'s stubbed his toe.)', '(Somebody\'s stomach went. Both sides have stopped to see who.)', '(He\'s miming a ladder. He\'s miming it very angrily.)', '(She\'s knitted us all a pair. We feel awful.)', '(He\'s got hiccups. He\'s asked to be sent home.)', '(They\'ve built a snowman of you. It\'s got a better chin.)', '(He\'s writing it down. He\'s snapped the chalk. That was LOUD.)', '(It\'s so quiet that you can hear the flag.)', '(Sixty of them went by in step. Nobody\'s hoofs, nobody\'s boots. There was one sniff.)', '(He\'s put his finger on his own lips. He means us. We weren\'t doing anything.)', '(It\'s the king, sir. He\'s looking at you as if there was something he\'d like to say.)'],
};
const AIR = { n: 64, tones: ['#ffffff', '#e4edf2', '#c9d8e2'], born(p, w, h, first, rnd) { p.w = w; p.h = h; p.x = rnd(0, 1) * w; p.y = first ? rnd(0, 1) * h : -8; p.a = rnd(0, 6); p.b = rnd(0.25, 0.6); p.sz = rnd(1, 3.6); p.v = 9 + p.sz * 4.2; p.life = 1e9; }, move(p, dt, wind, u) { p.a += dt * p.b; p.y += p.v * u * dt; p.x += (Math.sin(p.a) * 3 + wind * 3) * u * dt; if (p.y > p.h + 8) { p.y = -8; p.x = Math.random() * p.w; } }, draw(g, p, u) { const r = p.sz * u * p.z; g.fillStyle = p.sz > 2.6 ? '#ffffff' : '#e4edf2'; g.globalAlpha = p.sz > 2.6 ? 0.5 : 0.85; g.beginPath(); g.arc(p.x, p.y, r, 0, 6.3); g.fill(); if (p.sz > 2.6) { g.globalAlpha = 0.9; g.beginPath(); g.arc(p.x - r * 0.2, p.y - r * 0.2, r * 0.55, 0, 6.3); g.fill(); } } }; // big flakes, straight down, taking their time
const call = (tone, k) => { tone({ freq: 620, dur: 0.9, noise: true, gain: 0.02 + k * 0.012, delay: 2.6, slide: 1.35 }); tone({ freq: 480, dur: 1.5, noise: true, gain: 0.024 + k * 0.014, delay: 3.7, slide: 0.5 }); }; // nothing. Then one breath, in and out
const LAND = { name: 'Skaldrift', queen: 'King Harald Ost, the Silent', worlds: WORLDS, places: PLACES, seat: hush, seatW: 116, home: 'The Hush', kind: 'skaldrift', props: PROPS, horizon: HORIZON, beyond, war: WAR, air: AIR, call };

return { LAND, STORY: SKALDRIFT };
})();

export const LAND50 = (() => {
// The fiftieth land: Farhaven, in the margin. Queen Astrid, who draws everybody's map, and the one thing wrong with yours.

const MID = ['#5f86a0', '#c9909a', '#ffc48a'], COOL = ['#7fb0c4', '#b4d2d6', '#efe6cc'], PAPER = ['#f1e4c4', '#dcc99e', '#b89f70', '#86714d'], ICE = ['#f4fbfb', '#c5e2e8', '#8fbfcd', '#5b92a8'], SEA = ['#3f8195', '#2a6078', '#1b4459'], INK = '#1c3140', CORAL = ['#e5744f', '#b04e36', '#7a3428'], TEAL = ['#2f7077', '#1f4f58', '#15373f'], WOOD = ['#a07a57', '#76563f', '#4c3730'], BRASS = ['#dcb562', '#9e7634'], LAMP = '#ffe09a', GINGER = '#b5562c';
const ASTRID = { skin: 1, hair: 'ponytail', tint: 'red', old: 1, brow: 'hard', head: ['circlet', BRASS, TEAL], chest: ['jerkin', TEAL, PAPER] };
const SAILOR = { skin: 5, hair: 'short', tint: 'grey', beard: 'full', eyes: 'wide', head: ['cap', CORAL, PAPER], chest: ['doublet', CORAL, PAPER] };
const MATE = { skin: 3, hair: 'braid', tint: 'black', head: ['cap', TEAL, PAPER], chest: ['doublet', CORAL, PAPER] };

const berg = (x, y, s, i = 0) => at(x, y, s, i % 2 ? f('M-40 0L-30 -34L-14 -46L-4 -30L10 -62L28 -40L42 0Z', ICE[0]) + f('M10 -62L28 -40L42 0H12L4 -26Z', ICE[1]) + f('M-14 -46L-4 -30L-10 0H-26Z', ICE[1], 0.7) + f('M42 0H12L20 -20Z', ICE[2], 0.7) : f('M-48 0L-44 -26L-10 -34L20 -28L46 -20L50 0Z', ICE[0]) + f('M20 -28L46 -20L50 0H16Z', ICE[1]) + f('M-10 -34L20 -28L16 0H-6Z', ICE[1], 0.5));
const sea50 = (w, h, seed = 3, sky = MID, o = {}) => bands(w, h * 0.56, sky, seed) + (o.sun === 0 ? '' : dot(w * 0.24, h * 0.42, h * 0.13, LAMP, 0.3) + dot(w * 0.24, h * 0.42, h * 0.085, '#fff3cd')) + box(-4, h * 0.52, w + 8, h * 0.5 + 6, SEA[0]) + box(-4, h * 0.72, w + 8, h * 0.3 + 6, SEA[1]) + l([0.55, 0.59, 0.63].map((q, i) => `M${w * 0.24 - 32 + i * 8} ${h * q}h${64 - i * 16}`).join(''), LAMP, 2.4, o.sun === 0 ? 0 : 0.7) + (w > 200 ? berg(w * 0.56, h * 0.56, 0.62, 1) + berg(w * 0.86, h * 0.6, 0.8, 0) : berg(w * 0.82, h * 0.56, 0.6, seed)) + l([[0.1, 0.8], [0.46, 0.86], [0.72, 0.79]].map(([a, b]) => `M${w * a} ${h * b}q9 -5 18 0t18 0t18 0`).join(''), ICE[2], 1.7, 0.7);
/** Where the map stops: ruled margin, degrees, and then only paper. x = where the sea ends. */
const margin = (x, w, h) => f(`M${x} -4L${x + 5} 30L${x - 3} 66L${x + 6} 108L${x - 2} 150L${x + 4} ${h + 4}H${w + 4}V-4Z`, PAPER[0]) + l(`M${x} -4L${x + 5} 30L${x - 3} 66L${x + 6} 108L${x - 2} 150L${x + 4} ${h + 4}`, PAPER[2], 2) + box(x + 14, -4, 2, h + 8, INK) + box(x + 26, -4, 1, h + 8, INK) + Array.from({ length: 9 }, (_, i) => (i % 2 ? box(x + 16, i * 24 - 6, 10, 24, INK) : '')).join('');
const room50 = (w, seed = 3) => { const m = (x, y, a, b, r, i) => at(x, y, 1, box(-a / 2, -b / 2, a, b, PAPER[i % 2]) + f([`M${-a * 0.3} ${-b * 0.1}Q${-a * 0.1} ${-b * 0.4} ${a * 0.2} ${-b * 0.26}Q${a * 0.4} 0 ${a * 0.16} ${b * 0.24}Q${-a * 0.1} ${b * 0.36} ${-a * 0.24} ${b * 0.18}Z`, `M${-a * 0.34} ${b * 0.2}Q${-a * 0.2} ${-b * 0.36} 0 ${-b * 0.12}Q${a * 0.3} ${-b * 0.34} ${a * 0.34} ${b * 0.08}Q${a * 0.1} ${b * 0.4} ${-a * 0.34} ${b * 0.2}Z`][i % 2], [TEAL[0], CORAL[0], BRASS[1]][i % 3], 0.5) + l(`M${-a * 0.2} ${b * 0.02}q${a * 0.1} ${-b * 0.1} ${a * 0.2} 0t${a * 0.18} ${-b * 0.04}`, INK, 1) + dot(0, -b / 2 + 3, 1.8, CORAL[0]), ` rotate(${r})`); let o = box(0, 0, w, 204, WOOD[1]) + Array.from({ length: Math.ceil(w / 30) }, (_, i) => box(i * 30, 0, 1.6, 168, WOOD[2])).join(''); for (let i = 0; i < w / 58; i++) o += m(32 + i * 58, 34 + (i % 2) * 12, 46, 38, (i % 3) * 3 - 3, i + seed) + m(24 + i * 58, 92 + (i % 3) * 8, 40, 32, 3 - (i % 3) * 3, i + seed + 1); return o + box(0, 166, w, 38, WOOD[2]) + box(0, 164, w, 3, WOOD[0]); };
const oil = f('M-11 -47Q-11 -59 0 -59Q11 -59 11 -47L17 -43Q2 -47 -19 -39Z', CORAL[0]) + f('M3 -59Q11 -58 11 -47L17 -43Q12 -45 5 -46Z', CORAL[1]);
const jack = (x, y, s, i = 0, o = {}) => man(x, y, s, { skin: ['#7a4c34', '#e0b490', '#a5704c', '#c99068'][i % 4], c: i % 3 === 2 ? TEAL : CORAL, hair: [INK, '#a9a59b', GINGER][i % 3], beard: i % 2 ? undefined : ['#a9a59b', '#5e4028'][(i >> 1) % 2], legs: INK, hat: oil, ...o });
const ast = (x, y, s, o = {}) => man(x, y, s, { skin: '#eec3a2', c: TEAL, hair: GINGER, hat: l('M-11 -47Q0 -52 11 -47', BRASS[0], 3.2), legs: WOOD[2], ...o });
/** A rose with all its points and no needle. */
const rose = (r, c = INK, d = BRASS[0]) => `<circle r="${r}" fill="none" stroke="${c}" stroke-width="${r * 0.07}"/><circle r="${r * 0.86}" fill="none" stroke="${c}" stroke-width="${r * 0.03}"/>` + [0, 90, 180, 270].map((a) => `<g transform="rotate(${a})">${f(`M0 ${-r * 0.8}L${r * 0.12} ${-r * 0.36}H${-r * 0.12}Z`, d)}</g>`).join('') + [45, 135, 225, 315].map((a) => `<g transform="rotate(${a})">${f(`M0 ${-r * 0.64}L${r * 0.08} ${-r * 0.36}H${-r * 0.08}Z`, c)}</g>`).join('') + dot(0, 0, r * 0.07, c);
/** The whole country, as she first drew it. cut = with the joins showing. */
const country = (o = {}) => f('M-70 -8Q-76 -36 -44 -42Q-30 -62 -4 -54Q22 -66 44 -48Q74 -44 70 -14Q84 10 62 26Q56 50 26 46Q4 62 -18 50Q-50 54 -56 28Q-78 14 -70 -8Z', o.c || PAPER[1]) + l('M-70 -8Q-76 -36 -44 -42Q-30 -62 -4 -54Q22 -66 44 -48Q74 -44 70 -14Q84 10 62 26Q56 50 26 46Q4 62 -18 50Q-50 54 -56 28Q-78 14 -70 -8Z', INK, 2) + (o.cut ? l('M-44 -42L-34 -14L-70 -8M-34 -14L-6 -20L-4 -54M-6 -20L22 -26L44 -48M22 -26L34 -4L70 -14M34 -4L30 18L62 26M30 18L2 14L-6 -20M2 14L-2 32L26 46M-2 32L-18 50M2 14L-28 10L-34 -14M-28 10L-56 28', CORAL[1], 1.7) + l('M-42 -30l7 -3M-20 -13l2 -8M-9 -36l8 0M8 -20l-2 -8M31 -32l5 6M50 -5l-2 -8M29 7l8 2M46 26l3 -7M14 12l1 8M0 26l-3 -1M-16 16l2 -8M-42 24l-3 -8M10 42l5 -7M-12 40l6 5', INK, 1.4) : l('M-52 -20l6 -9l6 9M-20 -34l6 -9l6 9M20 -40l6 -9l6 9M46 -20l5 -8l5 8M-40 20l5 -8l5 8M8 -4q8 10 -2 20t2 24', PAPER[3], 1.5));

/** The Edge. Half of it's on the map. k = 0 … 1. */
function edge(k = 1, lit = false) {
  const g = lit ? LAMP : '#4a6673'; let o = '';
  const W = 26 + k * 60, D = 6 + k * 5; o += f(`M${-W} 3L${-W * 0.9} ${-D * 0.4}L${-W * 0.4} ${-D}L${W * 0.3} ${-D}L${W * 0.62} ${-D * 0.6}L${W * 0.66} 4Q0 9 ${-W} 3Z`, ICE[0]) + f(`M${W * 0.05} ${-D}H${W * 0.3}L${W * 0.62} ${-D * 0.6}L${W * 0.66} 4Q${W * 0.3} 7 ${W * 0.1} 6Z`, ICE[1]) + l(`M${-W * 0.8} 3Q${-W * 0.2} 7 ${W * 0.5} 4`, ICE[2], 1.8);
  // a scroll for a roof: it was what she had
  const scroll = (x, y, w, r) => box(x - w / 2, y - r, w, r * 1.7, PAPER[0]) + box(x - w / 2, y + r * 0.1, w, r * 0.6, PAPER[1]) + l(`M${x - w * 0.36} ${y - r * 0.45}q${w * 0.12} ${-r * 0.4} ${w * 0.24} 0t${w * 0.24} 0t${w * 0.2} 0`, TEAL[0], 1.1) + [-1, 1].map((q) => dot(x + (q * w) / 2, y - r * 0.15, r * 0.88, PAPER[1]) + dot(x + (q * w) / 2, y - r * 0.15, r * 0.5, PAPER[2]) + dot(x + (q * w) / 2, y - r * 0.15, r * 0.2, INK)).join('');
  const hut = (x, y, w, h, c, r, lean = 0) => at(x, y, 1, box(-w / 2, -h, w, h, c[0]) + box(w * 0.14, -h, w * 0.36, h, c[1]) + l(Array.from({ length: Math.max(1, Math.floor(h / 7)) }, (_, i) => `M${-w / 2} ${-h + 6 + i * 7}H${w / 2}`).join(''), c[2], 0.9, 0.6) + scroll(0, -h - r * 0.4, w + 5, r), lean ? ` rotate(${lean})` : '');
  const win = (x, y, s = 1) => dot(x, y, 3.8 * s, WOOD[2]) + dot(x, y, 2.7 * s, g) + l(`M${x} ${y - 2.7 * s}v${5.4 * s}M${x - 2.7 * s} ${y}h${5.4 * s}`, WOOD[2], 0.7);
  const stilt = (x, y, w, h) => l(`M${x - w * 0.4} ${y}L${x - w * 0.5} ${h}M${x} ${y}V${h}M${x + w * 0.4} ${y}L${x + w * 0.5} ${h}M${x - w * 0.45} ${h * 0.6 + y * 0.4}L${x + w * 0.45} ${y * 0.7 + h * 0.3}`, WOOD[2], 1.900);
  const bw = 17 + k * 13, bh = 12 + k * 15; o += hut(0, -D + 1, bw, bh, TEAL, 4 + k * 3.4);
  if (k > 0.25) o += stilt(bw * 0.5 + 9 + k * 5, -D - 5, 12 + k * 8, 7) + hut(bw * 0.5 + 9 + k * 5, -D - 5, 13 + k * 9, 9 + k * 8, CORAL, 3 + k * 2.4) + win(bw * 0.5 + 9 + k * 5, -D - 10 - k * 4, 0.9);
  if (k > 0.55) { const y = -D - bh - 13; o += hut(-4, y + 1, 20 + k * 3, 17 + k * 3, CORAL, 5) + win(-9, y - 9) + win(2, y - 9) + at(-32, -D + 3, 1, hut(0, 0, 17, 15, TEAL, 4) + win(0, -8, 0.8)) + l(`M9 ${y - 9}L30 ${y - 23}`, BRASS[1], 4.4) + l(`M20 ${y - 16}L33 ${y - 25}`, BRASS[0], 6) + l(`M15 ${y - 12}L12 ${y + 2}M15 ${y - 12}L20 ${y + 1}`, WOOD[2], 1.5); }
  if (k > 0.8) { const y = -D - bh - 41; o += hut(-6, y, 14, 14, TEAL, 4, -3) + win(-6, y - 8, 0.8) + stilt(63, -D - 1, 15, 7) + hut(63, -D - 1, 17, 13, TEAL, 3.600) + win(63, -D - 8, 0.8) + l(`M43 ${-D - 8}Q52 ${-D - 3} 57 ${-D - 6}`, WOOD[0], 1.6) + at(-62, -D * 0.3, 1, hut(0, 0, 15, 11, CORAL, 3.600)) + l(`M-6 ${y - 21}V${y - 27}`, WOOD[2], 1.700) + dot(-6, y - 35, 8, TEAL[0]) + f(`M-11 ${y - 38}q4 -4 8 -1q1 5 -3 6q-5 1 -5 -5ZM-3 ${y - 33}q3 -2 4 1q-1 4 -4 3Z`, BRASS[0]) + `<ellipse cx="-6" cy="${y - 35}" rx="11" ry="3.2" fill="none" stroke="${BRASS[0]}" stroke-width="1.500" transform="rotate(-22 -6 ${y - 35})"/>` + l(`M-32 ${-D - 17}V${-D - 52}`, WOOD[2], 1.8) + f(`M-32 ${-D - 52}q-13 -4 -26 1v19q13 -5 26 -1Z`, PAPER[0]) + `<g transform="translate(-45 ${-D - 42})">${rose(7, INK, CORAL[0])}</g>`; }
  o += win(-bw * 0.24, -D - bh * 0.55, 0.8 + k * 0.3) + f(`M${bw * 0.02} ${-D + 1}v${-6 - k * 4}q${2 + k} ${-2 - k} ${4 + k * 3} 0v${6 + k * 4}Z`, WOOD[2]);
  return at(0, 0, 1, o);
}

const FARHAVEN = (panel) => {
  const W = 360, H = 200, h2 = 172, wide = (...p) => panel(W, ...p), half = (...p) => panel(h2, ...p);
  const white = (w) => box(0, 0, w, H, '#f8f0dc') + scatter(0, 0, w, H, Math.round(w / 5), 9, () => l('M-3 0h6', PAPER[1], 1, 0.7));
  return [
    { id: '50-open', at: 49001, title: 'Farhaven', opening: true, page: [
      { cap: 'The sea went on until it got to the edge of the map. Then there was a black line, and some numbers. Then there was a bit of margin. Somebody was living in it.', draw: () => wide(sea50(W, H, 3), margin(232, W, H), at(292, 150, 0.98, edge(1, true)), at(96, 158, 1.1, f('M-44 -8H40L28 10H-30Z', WOOD[1]) + f('M-44 -8H40L37 -3H-41Z', WOOD[0]) + l('M0 -8V-72', WOOD[2], 3) + f('M3 -70Q38 -52 34 -16H3Z', PAPER[0]) + f('M-3 -64Q-26 -42 -26 -16H-3Z', CORAL[0]) + at(-20, -8, 0.8, king(0, 0, 1)))) },
      { half: 1, say: 'Mind the fold. There was a ship went down it in the spring.', who: 'Queen Astrid', draw: () => half(sea50(h2, H, 4), face(ASTRID, 8, 32, 156)) },
      { half: 1, say: 'Where does it go after this?', who: 'Bram', draw: () => half(sea50(h2, H, 5), bust(11, 'think', 8, 30, 156)) },
      { half: 1, say: 'It doesn\'t. I haven\'t drawn it.', who: 'Queen Astrid', draw: () => half(white(h2), face(ASTRID, 8, 32, 156, 1)) }] },
    { id: '50-off', at: 49200, title: 'People who\'ve been off it', page: [
      { cap: 'Her sailors had all been over the side of the page, and come back. They fought very well, with ropes. They\'d stop every so often to pat something. It was a rock, usually. They just liked to know that it was there.', draw: () => wide(sea50(W, H, 11), f('M-4 206V164Q90 146 190 160T364 158V206Z', ICE[0]), f('M-4 206V188Q160 172 364 186V206Z', ICE[1]), jack(70, 182, 1.5, 0, { arm: [26, -36], hold: l('M0 0Q30 -26 58 -2Q80 16 100 -4', PAPER[2], 3.4) }), man(196, 184, 1.45, { flip: 1, c: ['#b8483c', '#86302c'], skin: '#d9a882', arm: [18, -48], hat: f('M-11 -44Q-12 -59 0 -59Q12 -59 11 -44Z', '#a9b0b8'), legs: INK }), at(286, 188, 1, f('M-30 0Q-34 -26 -10 -30Q22 -34 30 -10L32 0Z', SEA[1]) + f('M4 -32Q24 -30 30 -10L32 0H8Z', SEA[2])), jack(254, 186, 1.4, 1, { arm: [22, -18] }), jack(322, 188, 1.4, 2, { flip: 1, arm: [22, -20] })) },
      { half: 1, say: 'What\'s out there?', who: 'Bram', draw: () => half(sea50(h2, H, 12), bust(11, 'idle', 8, 30, 156)) },
      { half: 1, say: 'Paper. It goes on and on. There\'s a coffee ring that you could sail round. And if you get right underneath, there\'s writing on the back.', who: 'A sailor', draw: () => half(white(h2), at(120, 70, 1, `<circle r="44" fill="none" stroke="${WOOD[0]}" stroke-width="7" opacity=".35"/><circle r="38" fill="none" stroke="${WOOD[1]}" stroke-width="1.500" opacity=".4"/>`), face(SAILOR, 8, 32, 156)) },
      { half: 1, say: 'What\'s it say?', who: 'Bram', draw: () => half(sea50(h2, H, 14), bust(11, 'think', 8, 30, 156)) },
      { half: 1, say: '"Eggs."', who: 'The sailor', draw: () => half(white(h2), face(SAILOR, 8, 32, 156, 1)) }] },
    { id: '50-wrong', at: 49400, title: 'One thing wrong', page: [
      { cap: 'Every map that there is comes out of that room. She puts one mistake in each of them, on purpose, so that if somebody\'s selling copies she knows whose it was. There\'s a king down south who has built a bridge over one. It\'s a lovely bridge. He\'s still waiting for the river.', draw: () => wide(bands(W, 128, COOL, 21), f('M-4 116Q120 92 220 108T364 98V206H-4Z', '#a9bd78'), f('M-4 150Q150 134 364 150V206H-4Z', '#82a062'), l('M40 160Q180 44 320 160', PAPER[2], 13), l('M40 160Q180 44 320 160', PAPER[3], 2), l('M88 160V128M134 160V108M180 160V102M226 160V108M272 160V128', PAPER[2], 8), l('M42 153Q180 38 318 153', PAPER[0], 3), at(180, 96, 1.1, man(0, 0, 1, { skin: '#a5704c', c: ['#8a5a86', '#5f3b60'], dress: 1, hat: f('M-10 -47L-11 -57L-5 -51L0 -60L5 -51L11 -57L10 -47Z', BRASS[0]), arm: [14, -46], beard: '#4a3a34' })), [[64, 176], [150, 182], [212, 174], [296, 184]].map(([x, y]) => at(x, y, 1, l('M-5 0Q-6 -8 -8 -11M0 0V-13M5 0Q6 -8 9 -10', '#5d7a48', 1.8) + dot(0, -14, 2.4, '#fbf3dc'))).join(''), at(262, 182, 0.7, f('M-18 0V-14Q-18 -22 0 -22H12Q22 -22 24 -14L26 -8L20 -6V0Z', '#fbf3dc') + l('M-14 0V8M-6 0V8M8 0V8M16 0V8', INK, 3) + dot(20, -15, 1.5, INK))) },
      { half: 1, say: 'Let\'s have a look at yours, then. Oh, dear. It\'s one of THOSE.', who: 'Queen Astrid', draw: () => half(room50(h2, 22), face(ASTRID, 8, 32, 156)) },
      { half: 1, say: 'What\'s wrong with it?', who: 'Bram', draw: () => half(room50(h2, 23), bust(11, 'wow', 8, 30, 156)) },
      { half: 1, say: 'Your house. It\'s the wrong size.', who: 'Queen Astrid', draw: () => half(box(0, 0, h2, H, WOOD[1]), at(86, 100, 1.02, box(-78, -74, 156, 148, PAPER[0]) + country() + dot(-20, 12, 6.500, CORAL[0]) + `<circle cx="-20" cy="12" r="14" fill="none" stroke="${CORAL[1]}" stroke-width="2.600"/>` + serif('Ashlar', -20, 42, 11, INK, ' font-style="italic"') + l('M-14 23L40 78', WOOD[0], 6), ' rotate(-3)')) }] },
    { id: '50-night', at: 49600, title: 'No night', page: [
      { cap: 'It doesn\'t get dark there, in the summer. The sun comes down for a look, and it goes back up again. Nobody could sleep. So about midnight Bram got up, and he walked to the edge, and he put one foot over.', draw: () => wide(sea50(W, H, 31), margin(196, W, H), f('M-4 206V172Q90 158 190 172L198 206Z', ICE[0]), at(192, 178, 1.95, man(0, 0, 1, { skin: '#d9a882', c: ['#4d6b8f', '#35506e'], hair: '#5a3d29', beard: '#5a3d29', legs: '#3b2f35', hat: f('M-11 -46L-13 -58L-6 -52L0 -61L6 -52L13 -58L11 -46Z', '#e4bd62'), arm: [18, -34], arm2: [-20, -36] })), l('M206 180L236 176L246 176', '#3b2f35', 9), at(268, 170, 1, serif('?', 26, -40, 40, PAPER[1], ' font-weight="700"'))) },
      { half: 1, cap: 'It was like stepping on to a stair that isn\'t there. And then it was there. It was just some grass.', draw: () => half(white(h2), at(86, 134, 1.3, f('M-50 14Q-44 -6 0 -8Q44 -6 50 14Q0 24 -50 14Z', '#a9bd78') + f('M-50 14Q0 6 50 14Q0 24 -50 14Z', '#82a062') + l('M-34 0Q-36 -10 -40 -13M-30 -2V-15M34 0Q36 -9 41 -12M28 -2V-13', '#5d7a48', 2) + l('M-4 -4V-92', '#3b2f35', 24) + f('M-18 -14H10Q30 -14 30 0H-18Z', WOOD[2]) + f('M-18 -2H30V3H-18Z', INK))) },
      { half: 1, say: 'Everybody thinks I draw it and then it\'s there. It\'s the other way about. Somebody\'s got to go and stand on it first.', who: 'Queen Astrid', draw: () => half(sea50(h2, H, 33), face(ASTRID, 8, 32, 156)) },
      { half: 1, cap: 'She\'d come out in her nightie, with a pencil. She looked at the grass. She put it in. It was the size of a doormat. She wrote "Bram" on it.', draw: () => half(white(h2), at(92, 100, 1, f('M-34 4Q-30 -20 2 -22Q36 -18 34 4Q28 22 -4 20Q-32 20 -34 4Z', 'none') + l('M-34 4Q-30 -20 2 -22Q36 -18 34 4Q28 22 -4 20Q-32 20 -34 4Z', INK, 2.4) + serif('Bram', 0, 6, 19, INK, ' font-style="italic"')), at(140, 124, 1, f('M-12 -8L34 38L42 30L-4 -16Z', CORAL[0]) + f('M-4 -16L42 30L38 34L-8 -12Z', CORAL[1]) + f('M-12 -8L-4 -16L-20 -24Z', PAPER[1]) + f('M-20 -24L-13.500 -21L-17 -17.500Z', INK))) }] },
    { id: '50-under', at: 49800, title: 'What\'s been rubbed out', page: [
      { cap: 'There was one in the bottom drawer that she didn\'t show to people. It was the first one. Somebody had taken the scissors to it, once, and somebody else had sat up and sewn it all back together. There were fifty-one pieces, and a small one.', draw: () => wide(room50(W, 41), box(60, 58, 240, 140, WOOD[0]), at(180, 128, 1.24, box(-88, -62, 176, 122, PAPER[0]) + country({ cut: 1 })), ast(34, 196, 1.7, { arm: [24, -36] }), king(326, 196, 1.65, { flip: 1, arm: [20, -30] })) },
      { half: 1, say: 'Hold it up to the window. Go on. No, further back. You\'re much too close. Everybody is.', who: 'Queen Astrid', draw: () => half(room50(h2, 42), face(ASTRID, 8, 32, 156)) },
      { half: 1, cap: 'He\'d thought that it was mountains. There were marks all over it, a long way apart. You\'d never notice, if you only had the one piece.', draw: () => half(box(0, 0, h2, H, WOOD[2]), box(12, 10, 148, 180, '#ffe6b0'), at(86, 102, 0.98, box(-88, -70, 176, 140, PAPER[0]) + country({ cut: 1, c: '#f6dfa6' }) + l('M-60 14L-50 -14L-40 14', '#8d6a43', 4, 0.55) + l('M58 14V-12H66Q73 -4 60 0L74 14', '#8d6a43', 4, 0.55), ' rotate(-3)')) },
      { cap: 'It said ASHLAR. It didn\'t say it in the corner. It said it right across the whole thing, from one sea to the other, in letters two hundred miles high.', draw: () => wide(box(0, 0, W, H, '#ffe6b0'), at(180, 102, 1.62, country({ cut: 1, c: '#f6dfa6' }) + ['A', 'S', 'H', 'L', 'A', 'R'].map((c, i) => serif(c, -56 + i * 22.6, 13 - Math.sin((i / 5) * Math.PI) * 8, 32, INK, ' font-weight="700" opacity=".82"')).join(''))) },
      { half: 1, say: 'There was only ever the one name. Then there was that game. And they each wanted a bit. I had to rub it out to get the others in.', who: 'Queen Astrid', draw: () => half(room50(h2, 45), face(ASTRID, 8, 32, 156, 1)) },
      { half: 1, say: 'Every one of them told me that there was no such country.', who: 'Bram', draw: () => half(room50(h2, 46), bust(11, 'shock', 8, 30, 156)) }] },
    { id: '50-corner', at: 50000, title: 'The corner', page: [
      { cap: 'It was a good, clean fight, and it went right off the edge, and on for about a mile. When they\'d finished there was a mile more of it. The sailors walked up and down on it, patting things. They\'d got a beach.', draw: () => wide(bands(W, 104, MID, 51), dot(70, 74, 17, '#fff3cd'), dot(70, 74, 26, LAMP, 0.3), box(-4, 98, W + 8, 40, SEA[0]), f('M-4 130Q100 112 232 124T364 132V206H-4Z', '#ecd9a6'), f('M-4 206V168Q120 150 244 164T364 172V206Z', '#a9bd78'), f('M284 -4L290 40L282 84L292 128L284 206H364V-4Z', PAPER[0]), l('M284 -4L290 40L282 84L292 128L284 206', PAPER[2], 2), [60, 120, 186, 246].map((x, i) => jack(x, 180 + (i % 2) * 8, 1.3, i, { flip: i % 2, arm: [22, [-12, -44, -16, -40][i]] })).join(''), ast(318, 188, 1.6, { flip: 1, arm: [24, -26], hold: l('M0 0L-10 12', CORAL[0], 4) })) },
      { half: 1, cap: 'She let him see the back of it, before he went. It was in brown ink. It was a shopping list. It said: Eggs. Candles. Cheese, and then "enough for two".', draw: () => half(box(0, 0, h2, H, WOOD[1]), at(86, 100, 1, box(-62, -80, 124, 160, PAPER[1]) + l('M-20 -80L-14 -20L-24 30L-16 80M-62 -24L-18 -18L62 -30M-20 34L62 22', PAPER[2], 1.6) + ['Eggs', 'Candles', 'Cheese'].map((t, i) => serif(t, -8, -40 + i * 34, 25, '#6b4a2c', ' font-style="italic"')).join('') + serif('(enough for two)', 2, 54, 13.5, '#6b4a2c', ' font-style="italic"'), ' rotate(3)')) },
      { half: 1, say: 'Somebody had brought it along to draw on. It was the only paper that he\'d got. He said that he\'d wanted to show her where he lived.', who: 'Queen Astrid', draw: () => half(room50(h2, 53), face({ ...ASTRID, soft: 1, brow: undefined }, 8, 32, 156)) },
      { move: 1, say: 'It\'s the corner. She went and stood in the corner. I know that corner. It\'s where you go when you\'ve run out of map, and you won\'t say so.', who: 'Queen Astrid', draw: () => wide(room50(W, 54), face(ASTRID, 6, 26, 142), sheet(262, 104, 170, 112, [], { r: 2 }), at(262, 104, 1, serif('25. Ka1', 0, 0, 39, INK, ' font-weight="700"') + l('M-66 42V14M-66 42H-30', CORAL[0], 3) + dot(-60, 36, 3, INK) + l('M-20 42h6M-4 42h6M12 42h6M28 42h6M44 42h6', PAPER[2], 2), ' rotate(2)')) },
      { half: 1, say: 'You\'ve drawn my house again.', who: 'Bram', draw: () => half(room50(h2, 55), bust(11, 'wow', 8, 30, 156)) },
      { half: 1, say: 'I\'ve put it right. I had to stick on some more paper.', who: 'Queen Astrid', draw: () => half(room50(h2, 56), face({ ...ASTRID, soft: 1, brow: undefined }, 8, 32, 156, 1)) }] },
  ];
};

const WORLDS = lights('farhaven', [['#efe2c2', '#a68f66'], ['#d8c3a6', '#7f6d5e']], [
  ['margin', false, [80, 90, 20, '#fff1c6'], ['#6f9fb4', '#a9cbd0', '#efe3c4'], ['#8fb9c5', '#6d9dae'], ['#e5f1ef', '#c3dfe2', '#93c0c9', '#5f96a6']],
  ['midnight', false, [286, 134, 26, '#ffd79a'], ['#4f7592', '#bb8494', '#ffb97f'], ['#8a8ba4', '#68708e'], ['#e3cfca', '#bba9b3', '#85859a', '#525f7b']],
  ['paper', false, [180, 58, 18, '#ffffff'], ['#d3dbcf', '#e9e3cb', '#f8efd8'], ['#d5cba9', '#bbad86'], ['#f3e8cb', '#e0d0a5', '#c3ae7d', '#947f58']],
  ['lowsun', false, [66, 138, 24, '#ffcf8e'], ['#3c5c7c', '#96708a', '#f0a07a'], ['#6e7391', '#525a7a'], ['#c9b7bd', '#9c93a6', '#6c7089', '#424e6b']],
  ['drawn', false, [226, 44, 20, '#fff8dc'], ['#74bcd4', '#b8e0de', '#fdf0cc'], ['#a4c78f', '#7fa877'], ['#d6dfa0', '#a9bd78', '#7a9c64', '#4c7658']],
]);
const bergp = `<path d="M-21 0L-17 -18L-8 -25L-2 -16L6 -35L16 -21L22 0Z" fill="#f4fbfb"/><path d="M6 -35L16 -21L22 0H7L2 -13Z" fill="#c5e2e8"/><path d="M-8 -25L-2 -16L-5 0H-14Z" fill="#c5e2e8" opacity=".7"/><path d="M22 0H7L12 -11Z" fill="#8fbfcd"/><path d="M-24 0Q0 5 25 0" stroke="#8fbfcd" stroke-width="1.800" fill="none"/>`;
const hillmark = `<path d="M-18 0L-8 -17L0 -4M-3 -8L7 -25L20 0" fill="none" stroke="#1c3140" stroke-width="2.200" stroke-linejoin="round" stroke-linecap="round"/><path d="M8 -20L13 -2M10 -13L16 -1M-7 -12L-4 -2" stroke="#1c3140" stroke-width="1.200" fill="none"/>`;
const serpent = `<path d="M-21 0Q-21 -14 -14 -14Q-7 -14 -7 0M-3 0Q-3 -18 4 -18Q10 -18 10 0" fill="none" stroke="#2f7077" stroke-width="5"/><path d="M12 0Q10 -20 15 -30Q17 -37 24 -34L28 -29L21 -28Q17 -20 18 0Z" fill="#2f7077"/><circle cx="21" cy="-31.500" r="1.300" fill="#f1e4c4"/><path d="M14 -30L10 -34L15 -34ZM12.500 -22L8 -24L13 -26Z" fill="#e5744f"/><path d="M-25 0Q-18 3 -11 0T3 0T17 0T27 0" stroke="#8fbfcd" stroke-width="1.700" fill="none"/>`;
const seal = `<path d="M-18 0Q-23 -5 -20 -8Q-14 -6 -10 -9Q2 -16 8 -22Q13 -26 17 -20Q19 -15 13 -10Q12 -3 14 0Z" fill="#5b7480"/><path d="M8 -22Q13 -26 17 -20Q19 -15 13 -10Q12 -3 14 0H6Q9 -10 11 -15Z" fill="#40565f"/><circle cx="14" cy="-20" r="1.200" fill="#1c3140"/><path d="M17 -18h5M17 -17l4 2" stroke="#f1e4c4" stroke-width=".8"/>`;
const signb = `<path d="M-1.800 0V-34H1.800V0Z" fill="#76563f"/><path d="M-17 -33H11L18 -27.500L11 -22H-17Z" fill="#f1e4c4"/><path d="M-17 -25H14.500L11 -22H-17Z" fill="#dcc99e"/><path d="M-9 -4Q0 -8 9 -3L11 0H-11Z" fill="#f4fbfb"/>`;
const rosep = `<path d="M-14 0H14L10 -5H-10Z" fill="#76563f"/><circle cx="0" cy="-19" r="14.500" fill="#dcb562"/><circle cx="0" cy="-19" r="12" fill="#f1e4c4"/><path d="M0 -30L1.800 -23.500H-1.800ZM0 -8L1.800 -14.500H-1.800ZM-11 -19L-4.500 -20.800V-17.200ZM11 -19L4.500 -20.800V-17.200Z" fill="#e5744f"/><circle cx="0" cy="-19" r="1.300" fill="#1c3140"/><path d="M5 -30Q12 -25 12 -19Q12 -10 4 -7.600Q11 -17 5 -30Z" fill="#dcc99e" opacity=".8"/>`;
const PROPS = [[prop(22, bergp), 24, 37, 9], [prop(18, hillmark), 21, 27, 8], [prop(24, serpent, 1), 27, 38, 3], [prop(19, seal), 21, 26, 6], [prop(14, signb), 18, 36, 4], [prop(14, rosep), 17, 36, 3]];
const HORIZON = 'M-10 230V152L26 152L34 126L50 116L60 132L76 100L96 128L104 152H410V240H-10Z';
const beyond = (a, b) => `<path d="M104 152H410V204H-10V152Z" fill="#3f8195" opacity=".6"/><path d="M34 126L50 116L60 132L76 100L96 128L104 152H26Z" fill="#f4fbfb" opacity=".85"/><path d="M76 100L96 128L104 152H82L70 122Z" fill="#c5e2e8"/><path d="M150 153L154 138L190 134L206 140L210 153Z" fill="#f4fbfb" opacity=".7"/><path d="M190 134L206 140L210 153H188Z" fill="#c5e2e8" opacity=".8"/><path d="M292 -4L297 50L289 100L298 150L292 206H410V-4Z" fill="#f1e4c4" opacity=".92"/><path d="M292 -4L297 50L289 100L298 150L292 206" stroke="#b89f70" stroke-width="1.800" fill="none"/><path d="M306 -4V206M316 -4V206" stroke="#1c3140" stroke-width="1.400"/>${[0, 1, 2, 3, 4].map((i) => `<path d="M306 ${i * 40}h10v20h-10Z" fill="#1c3140"/>`).join('')}<path d="M330 74h22M330 124h16" stroke="#dcc99e" stroke-width="2"/><path d="M226 156Q238 160 256 154L252 161H232ZM240 155V136Q254 142 254 152Z" fill="${b}"/>`;
const PLACES = places(`
The Black Line | You'll want to step over it.
Some Numbers | It's how far up you are. It's rather a lot.
In the Margin | It's quiet, and it's cheap.
The Fold | It's taken a ship and a vicar.
She Hasn't Drawn It | It's no use asking.
Patting a Rock | It was there. So that's one.
Coffee Ring | There's a harbour on the inside.
Underneath | It says "Eggs".
A Rope with an End | He's checked. He checks every night.
No Needle | It's pointing wherever you are.
North | This is it. You can stop.
Further North | Well, it isn't.
Here Be Dragons | It's just the one, and it's shy.
Bridge over Nothing | He comes on Sundays, with sandwiches.
Lake She Made Up | There are eleven boats on it.
The Copyist | He got everything right. He got that wrong as well.
One of Those | She's sucking her pencil. That's bad.
Wrong Size | It's only you that would have noticed.
Midnight | You'll need a hat.
Curtains, Two Pairs | It comes in round the sides.
Sun Having a Look | It's gone back up. It wasn't impressed.
Counting Sheep | They can't sleep either. They're counting you.
One Foot Over | Go on.
A Doormat of Grass | It's yours. It's got a name on it.
In Her Nightie | It's got pockets. It's for the pencils.
Somebody's Got to Stand on It | It's cold on the feet.
Bottom Drawer | It's under the tablecloths.
Scissors | They've been kept. They're not very sharp. It took all night.
Very Small Stitches | She'd got good light. She'd got four months of it.
And a Small One | It'd been left on the floor.
Further Back | A bit more. Mind the step.
Two Hundred Miles High | You live on the crossbar of the H.
Not Mountains | You've climbed that. It was an L.
Rubbing Out | There's still some down the back of the sofa.
From One Sea to the Other | It was a perfectly good name.
Iceberg | It's coming in for the washing.
Another Iceberg | You should see what it's got under there.
Seal | It's got its own chair.
Off the Edge | It's gone on for a mile, and nobody's fallen.
New Beach | It's got no footprints on. It's got yours.
Brown Ink | It's gone a bit, at the corners.
Candles | It was going to be a long one.
Enough for Two | He must have thought that she'd be hungry.
Where He Lived | He drew it quite small. He was being polite.
Run Out of Map | You turn round and you put your back to it.
Won't Say So | She held on to the edge.
More Paper | It's stuck on with jam.
Pencil Sharpenings | They go out in the boat. It's how you find your way back.
To Scale | It's bigger than you thought. It generally is.
The Edge | It's in the middle, now. She'll have to have it painted.`);

const slr = (skin, c, h) => f('M-15 -28L-13 -72Q0 -81 13 -72L17 -28Q0 -22 -15 -28Z', c[0]) + f('M4 -78Q11 -76 13 -72L17 -28Q12 -24 7 -25Z', c[1]) + l('M1 -74V-28', c[2], 1.6) + [-62, -50, -38].map((y) => dot(-3, y, 1.8, BRASS[0])).join('') + dot(2, -87, 10.5, skin) + dot(8, -88, 1.5, INK) + (h ? f('M-6 -85Q-6 -70 5 -70Q14 -72 13 -84Q6 -79 -6 -85Z', h) : '') + f('M-9 -91Q-9 -105 3 -105Q14 -105 14 -92L22 -88Q4 -92 -19 -80Z', c[0]) + f('M6 -105Q14 -103 14 -92L22 -88Q14 -90 7 -91Z', c[1]);
const WAR = {
  army: {
    foot: { gait: 'march', body: l('M-6 -16L50 -112', WOOD[1], 3.6) + f('M46 -106L58 -128L54 -112L66 -112Q64 -100 52 -104Z', '#9fb4bb') + slr('#7a4c34', CORAL, '#a9a59b') + l('M12 -62L24 -52', CORAL[1], 7) + dot(25, -51, 4.2, '#7a4c34') + at(30, -48, 1, dot(0, 0, 16, BRASS[1]) + dot(-1, 0, 14, PAPER[0]) + rose(12.5, INK, TEAL[0])), legs: [[-9, -30, 30, 8, INK], [6, -30, 30, 8, TEAL[2]]] },
    second: { gait: 'march', body: slr('#e0b490', TEAL, GINGER) + at(-4, -50, 1, box(-40, -9, 92, 15, PAPER[0]) + box(-40, 0, 92, 6, PAPER[1]) + dot(52, -1.5, 7.500, PAPER[1]) + dot(52, -1.5, 4, PAPER[2]) + dot(-40, -1.5, 7.500, PAPER[2]) + box(-14, -9, 4, 15, CORAL[0]) + box(24, -9, 4, 15, CORAL[0]), ' rotate(-14)') + l('M10 -64L22 -50', TEAL[1], 7) + dot(23, -49, 4.2, '#e0b490'), legs: [[-9, -30, 30, 8, TEAL[2]], [6, -30, 30, 8, INK]] },
    flag: (s) => l('M0 0V-150', WOOD[1], 3.4) + f(`M0 -150Q24 ${-157 - s * 4} 52 ${-149 + s * 3}V${-97 + s * 3}Q24 ${-105 - s * 3} 0 -98Z`, PAPER[0]) + `<g transform="translate(26 ${-126 - s})">${rose(18, INK, CORAL[0])}</g>`, dust: '#e2f1f1' },
  stone: ({ pawn, part, drum, ball, ring, box, M, V, pole }) => { const o = [pawn(), part(0.17, M(-0.01, 1.05, 0, 0, 0, 0.06), 1, 0, Math.PI * 2, 0, 1.55), drum(0.17, 0.27, 0.05, M(-0.05, 1.04, 0, 0, 0, 0.26), 1, true)]; for (let i = 0; i < 4; i++) o.push(ring(0.19 + i * 0.004, 0.026, M(0.02 - i * 0.012, 0.72 - i * 0.045, -0.01, 1.1, 0.5, 0), 1)); o.push(ring(0.2, 0.026, M(0.27, 0.6, 0.02, 0, Math.PI / 2, 0), 1), drum(0.19, 0.19, 0.025, M(0.265, 0.6, 0.02, 0, 0, Math.PI / 2), 0)); for (let i = 0; i < 8; i++) { const a = (i * Math.PI) / 4, r = i % 2 ? 0.125 : 0.115; o.push(box(0.016, i % 2 ? 0.045 : 0.1, 0.02, M(0.288, 0.6 + Math.cos(a) * r, 0.02 + Math.sin(a) * r, a, 0, 0), i % 2 ? 1 : 3)); } o.push(ball(0.018, 0.29, 0.6, 0.02, 3), pole(V(0.1, 0.1, 0.36), V(0.04, 1.72, 0.4), 0.02, 0.02), drum(0.001, 0.036, 0.2, M(0.035, 1.84, 0.402, 0, 0, 0.03), 1), part(0.085, M(0.13, 1.62, 0.4, Math.PI / 2, 0, 0.4, 1, 0.3, 1), 1, 0, 3.6, 1.2, 0.75)); return o; },
  mat: [[0.05, 0.08, 0.095], [0.24, 0.34, 0.375], [1, 0.62, 0.36], [0.066, 0.09, 0.105], 0.66], best: 'bnq',
  lines: ['I can see right to the edge, sir. There\'s a bit of my thumb there.', 'It\'s midnight. I\'ve caught the sun.', 'They\'ve gone off the side. They\'re coming back on at the bottom.', 'It isn\'t on the map, so we\'ve walked into it.', 'My compass hasn\'t got a needle in. I feel that explains a lot.', 'They threw us a rope, sir. We said thank you. That was the mistake.', 'He stopped in the middle of it to pat a rock. I patted one too. It\'s very steadying.', 'That iceberg\'s moved. So have I. I don\'t know which of us started it.', 'We\'re in the fold! Don\'t let anybody close it!', 'It\'s Harris. He\'s sat on a seal. They\'ve both been very decent about it.', 'I asked how far it was. He held up a ruler.', 'We\'ve got nine hours of daylight left, sir, and then we\'ve got the rest of it.', 'They\'ve rolled up the field. We\'re in a tube.', 'She\'s rubbed out the bridge. Venn\'s still on it. He hasn\'t looked down.', 'There\'s something in the sea with humps. It waved.', 'It says "you are here", and it isn\'t very flattering.', 'They\'ve got a boat on their heads. It might be for the rain.', 'We\'ve run off the edge, sir, and it\'s got DAISIES on.', 'That\'s us in the margin. If anybody asks, we\'re a note.', 'She\'s licked her pencil. Everybody get back!'],
};
const AIR = { n: 34, tones: ['#ffffff', '#1c3140', '#ffe7b4'], born(p, w, h, first, rnd) { p.w = w; p.h = h; p.gull = rnd(0, 1) < 0.24; p.a = rnd(0, 6); p.b = rnd(0.5, 1.2); p.x = first ? rnd(0, 1) * w : -20; p.y = rnd(0.04, p.gull ? 0.42 : 0.98) * h; p.y0 = p.y; p.v = p.gull ? rnd(20, 38) : rnd(2, 6); p.sz = p.gull ? rnd(5, 10) : rnd(1, 2.4); p.life = 1e9; }, move(p, dt, wind, u) { p.a += dt * p.b; p.x += (p.v + wind * 12) * u * dt; p.y = p.y0 + Math.sin(p.a * 0.8) * (p.gull ? 12 : 4) * u; if (p.x > p.w + 20) { p.x = -20; p.y0 = Math.random() * p.h * (p.gull ? 0.42 : 0.98); } }, draw(g, p, u) { const s = p.sz * u; if (p.gull) { const b = 0.35 + 0.45 * Math.max(0, Math.sin(p.a * 1.4)) * Math.sin(p.a * 9); g.globalAlpha = 0.85; g.strokeStyle = '#ffffff'; g.lineWidth = 1.9 * u; g.lineCap = 'round'; g.beginPath(); g.moveTo(p.x - s, p.y - s * b); g.quadraticCurveTo(p.x - s * 0.45, p.y - s * (b + 0.25), p.x, p.y); g.quadraticCurveTo(p.x + s * 0.45, p.y - s * (b + 0.25), p.x + s, p.y - s * b); g.stroke(); g.strokeStyle = '#1c3140'; g.lineWidth = 1.7 * u; g.globalAlpha = 0.7; g.beginPath(); g.moveTo(p.x - s, p.y - s * b); g.lineTo(p.x - s * 0.8, p.y - s * (b + 0.08)); g.moveTo(p.x + s, p.y - s * b); g.lineTo(p.x + s * 0.8, p.y - s * (b + 0.08)); g.stroke(); return; } const q = Math.max(0, Math.sin(p.a * 2.4)); if (q < 0.05) return; g.globalAlpha = q * 0.85; g.fillStyle = p.b > 0.9 ? '#ffe7b4' : '#ffffff'; g.beginPath(); g.moveTo(p.x, p.y - s * 2); g.lineTo(p.x + s * 0.5, p.y); g.lineTo(p.x, p.y + s * 2); g.lineTo(p.x - s * 0.5, p.y); g.fill(); } }; // white gulls with ink on their wingtips, and light coming off the ice
const call = (tone, k) => { const R = rng(50); R(); tone({ freq: 92, dur: 1.9, type: 'sawtooth', gain: 0.012 + k * 0.008, slide: 0.62 }); tone({ freq: 1300, dur: 0.22, noise: true, gain: 0.03, delay: 0.9, slide: 0.4 }); [0, 0.9, 1.9].forEach((d, i) => { tone({ freq: 320 + i * 26, dur: 0.42, type: 'triangle', gain: 0.012, delay: 1.7 + d, slide: 1.45 }); tone({ freq: 700, dur: 0.24, noise: true, gain: 0.008, delay: 1.8 + d }); }); for (let i = 0; i < 16; i++) tone({ freq: 4200 + R() * 1500, dur: 0.06 + R() * 0.1, noise: true, gain: 0.011 + R() * 0.008, delay: 4.3 + i * 0.17 + (i > 8 ? 0.5 : 0), slide: 0.75 + R() * 0.6 }); }; // ice shifting about; a rope taking the strain; and then a pencil
const LAND = { name: 'Farhaven', queen: 'Queen Astrid Lund, the Mapmaker', worlds: WORLDS, places: PLACES, seat: edge, seatW: 120, home: 'The Edge', kind: 'farhaven', props: PROPS, horizon: HORIZON, beyond, war: WAR, air: AIR, call };

return { LAND, STORY: FARHAVEN };
})();

export const LAND51 = (() => {
// The fifty-first land: Saint Verity, one bench and one curtain. King Lucan, who's been told everything, and the first thing that anybody ever told him.

const WET = ['#3d5f63', '#6b8f8b', '#a5bfae'], NIGHT = ['#0d1f26', '#17343a', '#2b5150'], PEARL = ['#8fa8a4', '#c1cfc2', '#eee8d2'], LEAF = ['#5fa36a', '#35785a', '#1d5148', '#113639'], LIME = '#a9c86b', TEAK = ['#a9764f', '#7b5139', '#4d3329', '#2d2121'], LINEN = ['#f3ead6', '#d6c8ac', '#a99a80'], ROSE = ['#e06a74', '#a8414f'], SHELL = ['#f8dfcb', '#e6b09c', '#b97a72'], INK = '#13262a', RAIN = '#d8ece8', LAMP = '#ffd993';
const LUCAN = { skin: 5, hair: 'bald', tint: 'white', beard: 'short', old: 1, soft: 1, round: 1, chest: ['robe', LINEN, [LEAF[1], LEAF[2]]] };
const FERRY = { skin: 4, hair: 'curly', tint: 'black', soft: 1, head: ['straw', [LINEN[1], LINEN[2]], ROSE], chest: ['shirt', [LEAF[0], LEAF[1]], LINEN] };
const PORTER = { skin: 2, hair: 'bun', tint: 'black', soft: 1, young: 1, chest: ['tunic', LINEN, LEAF.slice(1)] };

const drops = (w, h, seed, n = 40, o = 0.55) => scatter(0, 0, w, h, n, seed, (R) => l(`M0 0V${9 + R() * 9}`, RAIN, 1.3, o));
const rings = (w, y0, y1, n, seed) => scatter(0, y0, w, y1 - y0, n, seed, (R) => `<ellipse rx="${5 + R() * 8}" ry="${1.6 + R() * 2.2}" fill="none" stroke="${RAIN}" stroke-width="1.200" opacity=".55"/>`);
/** One very big leaf. It's got a rib, and it's got an opinion about the wind. */
const leaf = (x, y, r, L, c = 0) => at(x, y, 1, f(`M0 0Q${-L * 0.26} ${-L * 0.4} ${-L * 0.06} ${-L}Q${L * 0.28} ${-L * 0.52} 0 0Z`, LEAF[c]) + f(`M0 0Q${L * 0.04} ${-L * 0.5} ${-L * 0.06} ${-L}Q${L * 0.28} ${-L * 0.52} 0 0Z`, LEAF[c + 1]) + l([0.28, 0.42, 0.56, 0.7].map((q) => `M${-L * 0.03 * q} ${-L * q}L${-L * 0.13 * (1.2 - q)} ${-L * (q + 0.1)}M${L * 0.01} ${-L * q}L${L * 0.14 * (1.2 - q)} ${-L * (q + 0.1)}`).join(''), LEAF[c + 2] || INK, 1.1, 0.6), ` rotate(${r})`);
const clump = (x, y, s, n = 5, c = 0) => at(x, y, s, Array.from({ length: n }, (_, i) => leaf(0, 0, -72 + (144 / (n - 1)) * i, 54 + (i % 2) * 14, c)).join(''));
const isle = (w, h, seed = 3, sky = WET, o = {}) => bands(w, h * 0.6, sky, seed) + f(`M-4 ${h * 0.62}Q${w * 0.12} ${h * 0.3} ${w * 0.3} ${h * 0.4}Q${w * 0.46} ${h * 0.2} ${w * 0.62} ${h * 0.42}Q${w * 0.8} ${h * 0.3} ${w + 4} ${h * 0.52}V${h * 0.8}H-4Z`, sky === NIGHT ? LEAF[3] : LEAF[2]) + scatter(0, h * 0.44, w, h * 0.2, Math.round(w / 11), seed + 4, (R, i) => f('M-15 8Q-12 -9 0 -10Q13 -9 16 8Z', LEAF[sky === NIGHT ? 3 : 1 + (i % 2)])) + f(`M-4 ${h * 0.68}Q${w * 0.4} ${h * 0.6} ${w + 4} ${h * 0.69}V${h + 4}H-4Z`, sky === NIGHT ? LEAF[2] : LEAF[0]) + f(`M-4 ${h * 0.85}Q${w * 0.5} ${h * 0.77} ${w + 4} ${h * 0.86}V${h + 4}H-4Z`, sky === NIGHT ? LEAF[3] : LEAF[1]) + (o.dry ? '' : rings(w, h * 0.72, h * 0.98, Math.round(w / 18), seed + 9) + drops(w, h, seed, Math.round(w / 7)));
/** A shell. Somebody's told it something. */
const conch = (x, y, s, o = {}) => at(x, y, s, f('M-12 4Q-16 -8 -4 -12Q8 -15 13 -5L20 -2L13 3Q10 12 -2 11Q-10 10 -12 4Z', o.c || SHELL[0]) + f('M-4 -12Q8 -15 13 -5L20 -2L13 3Q10 12 -2 11Q8 4 4 -3Q0 -9 -4 -12Z', SHELL[1]) + f('M-10 4Q-8 -3 0 -2Q6 0 4 5Q-2 10 -10 4Z', SHELL[2]) + l('M-6 -11Q2 -8 6 0M2 -13Q9 -9 11 -2', SHELL[2], 1, 0.7), ` rotate(${o.r || 0})`);
const house51 = (w, seed = 3, o = {}) => box(0, 0, w, 204, o.night ? TEAK[3] : TEAK[1]) + Array.from({ length: Math.ceil(w / 26) }, (_, i) => box(i * 26, 0, 1.6, 168, o.night ? '#1d1516' : TEAK[2])).join('') + (o.shells === 0 ? '' : [34, 72, 110].map((y, r) => box(0, y + 11, w, 4, o.night ? TEAK[2] : TEAK[0]) + Array.from({ length: Math.round(w / 34) }, (_, i) => conch(18 + i * 34 + (r % 2) * 8, y, 0.82 + ((i * 7 + r) % 3) * 0.08, { r: ((i * 5 + r * 3 + seed) % 5) * 5 - 10, c: [SHELL[0], LINEN[0], '#f0cdb8'][(i + r + seed) % 3] })).join('')).join('')) + box(0, 166, w, 38, o.night ? '#1d1516' : TEAK[2]) + box(0, 164, w, 3, o.night ? TEAK[2] : TEAK[0]);
const curtain = (x, w, h = 166, c = LEAF) => box(x, 0, w, h, c[1]) + Array.from({ length: Math.round(w / 15) }, (_, i) => f(`M${x + i * 15 + 3} 0h6Q${x + i * 15 + 11} ${h / 2} ${x + i * 15 + 8} ${h}h-7Q${x + i * 15 + 6} ${h / 2} ${x + i * 15 + 3} 0Z`, c[0])).join('') + box(x - 5, 0, w + 10, 6, TEAK[3]);
const folk = (x, y, s, i = 0, o = {}) => man(x, y, s, { skin: ['#7a4c34', '#c99068', '#8d5a3e', '#dcae8a'][i % 4], c: [LINEN, [LEAF[0], LEAF[1]], ROSE, LINEN][i % 4], hair: [INK, '#2d2121', '#b9b2a4'][i % 3], dress: i % 2, legs: TEAK[2], ...o });
const luc = (x, y, s, o = {}) => man(x, y, s, { skin: '#6f4530', c: LINEN, hair: '#6f4530', beard: '#efeae0', dress: 1, hat: l('M-6 -16L10 -36', LEAF[1], 4), ...o });
const leafbrolly = l('M0 4V-40', LEAF[2], 2.4) + f('M-34 -36Q-20 -62 4 -62Q30 -58 38 -34Q20 -44 2 -42Q-16 -44 -34 -36Z', LEAF[0]) + f('M4 -62Q30 -58 38 -34Q20 -44 2 -42Z', LEAF[1]) + l('M2 -42L4 -62M2 -42L-20 -52M2 -42L26 -50', LEAF[2], 1.3);

/** The Listening House. It's mostly ears. k = 0 … 1. */
function listening(k = 1, lit = false) {
  const g = lit ? LAMP : '#3d5450'; let o = `<ellipse cx="0" cy="3" rx="${26 + k * 62}" ry="${4 + k * 4}" fill="${LEAF[2]}" opacity=".6"/>`;
  // a roof of leaves, laid like slates
  const roof = (x, y, w, h) => { let q = f(`M${x - w} ${y}Q${x - w * 0.6} ${y - h * 0.35} ${x - w * 0.18} ${y - h}H${x + w * 0.18}Q${x + w * 0.6} ${y - h * 0.35} ${x + w} ${y}Z`, LEAF[1]); const rows = 3; for (let r = 0; r < rows; r++) { const t = r / rows, ww = w * (0.24 + 0.76 * (1 - t) ** 1.1), n = Math.max(3, Math.round(ww / 5)); for (let i = 0; i < n; i++) { const cx = x - ww + ((i + 0.5) * 2 * ww) / n; q += f(`M${cx - ww / n} ${y - h * t * 0.9 - h * 0.24}Q${cx - ww / n} ${y - h * t * 0.9 + 1} ${cx} ${y - h * t * 0.9 + 3}Q${cx + ww / n} ${y - h * t * 0.9 + 1} ${cx + ww / n} ${y - h * t * 0.9 - h * 0.24}Z`, cx < x + w * 0.1 ? (i % 2 ? LEAF[0] : '#4c8c60') : LEAF[i % 2 ? 1 : 2]); } } return q; };
  const horn = (x, y, s, a) => `<g transform="translate(${x} ${y}) rotate(${a}) scale(${s})">${f('M-3 0Q-2 -16 -15 -27H15Q2 -16 3 0Z', SHELL[1]) + f('M0 0Q2 -16 15 -27H3Q2 -14 0 0Z', SHELL[2]) + '<ellipse cx="0" cy="-27" rx="15" ry="5" fill="' + SHELL[0] + '"/><ellipse cx="0" cy="-26.500" rx="9.500" ry="2.800" fill="' + SHELL[2] + '"/>'}</g>`;
  const pav = (x, y, w, h) => { let q = ''; const n = Math.max(2, Math.round(w / 11)); for (let i = 0; i <= n; i++) q += box(x - w + (i * 2 * w) / n - 1.1, y - 1, 2.2, 7, TEAK[3]); q += box(x - w - 2, y - 3, w * 2 + 4, 3.4, TEAK[0]) + box(x - w + 1, y - h, w * 2 - 2, h - 3, TEAK[1]) + box(x + w * 0.35, y - h, w * 0.65 - 1, h - 3, TEAK[2]); for (let i = 0; i < n; i++) { const cx = x - w + ((i + 0.5) * 2 * w) / n; q += i % 2 === 0 ? f(`M${cx - w / n + 2} ${y - h + 1}h${(2 * w) / n - 4}v${h * 0.72}q${-w / n + 2} -3 ${(-2 * w) / n + 4} 0Z`, LINEN[i < n * 0.6 ? 0 : 1]) : box(cx - w / n + 2.500, y - h * 0.78, (2 * w) / n - 5, h * 0.48, g); } return q; };
  if (k > 0.8) o += pav(-70, 0, 19, 15) + roof(-70, -13, 25, 16) + pav(71, 0, 19, 15) + roof(71, -13, 25, 16) + horn(-70, -28, 0.62, -14) + horn(71, -28, 0.62, 14) + l('M-51 -3Q-46 0 -40 -3M52 -3Q46 0 40 -3', TEAK[0], 2.6);
  const w = 17 + k * 21, h = 13 + k * 11, rh = 12 + k * 17; o += pav(0, 0, w, h);
  if (k > 0.25) o += horn(-w - 2, -h - rh * 0.3, 0.4 + k * 0.46, -52) + horn(w + 2, -h - rh * 0.3, 0.4 + k * 0.46, 52);
  o += roof(0, -h + 2, w + 8, rh); let top = -h + 2 - rh;
  if (k > 0.55) { const w2 = w * 0.44; o += pav(0, top + 4, w2, 14) + horn(-w2 - 3, top - 8, 0.58, -38) + horn(w2 + 3, top - 8, 0.58, 38) + roof(0, top - 8, w2 + 7, 15); top -= 23; }
  o += horn(0, top + 2, 0.42 + k * 0.62, 0);
  if (k > 0.8) o += l(`M-44 3V-66`, TEAK[3], 1.8) + f(`M-44 -66q-14 -4 -28 1v22q14 -5 28 -1Z`, LEAF[2]) + `<circle cx="-58" cy="-54" r="8" fill="none" stroke="${LINEN[0]}" stroke-width="1.500"/>` + l('M-60 -50Q-58 -49 -57.500 -51.500Q-54.500 -53 -55 -56Q-56 -59.500 -59 -59Q-62 -58 -61.500 -55M-59.500 -54.500Q-58 -57 -57 -55.500Q-57 -54 -58.500 -53', LINEN[0], 1.2) + l([-34, -22, 22, 34].map((x) => `M${x} ${-h + 6}v9`).join(''), RAIN, 1, 0.6);
  return at(0, 0, 0.98, o);
}

const VERITY = (panel) => {
  const W = 360, H = 200, h2 = 172, wide = (...p) => panel(W, ...p), half = (...p) => panel(h2, ...p);
  const HER = { skin: 1, hair: 'long', tint: 'fair', head: ['coronet', ['#e4bd62', '#a57a2c'], ['#3f6ea5', '#2a4d7a']], chest: ['robe', ['#3f5f92', '#2a4268'], ['#e4bd62', '#a57a2c']] };
  return [
    { id: '51-open', at: 50001, title: 'Saint Verity', opening: true, page: [
      { cap: 'It thundered, a long way off. It went on for a bit, as though it was working up to something, and then it seemed to think better of it. It does that all day. The rain comes straight down, and it\'s warm, and everything\'s got leaves on.', draw: () => wide(isle(W, H, 3), at(210, 146, 0.92, listening(1, true)), box(-4, 176, 130, 6, TEAK[0]), l('M10 182v24M50 182v24M92 182v24', TEAK[2], 5), clump(338, 206, 1.05, 5), clump(300, 210, 0.7, 5, 1), king(60, 176, 1.55), folk(108, 176, 1.4, 1, { flip: 1, arm: [18, -26], hold: leafbrolly })) },
      { half: 1, say: 'You look tired.', who: 'The ferrywoman', draw: () => half(isle(h2, H, 4), face(FERRY, 8, 32, 156)) },
      { half: 1, say: 'I\'m all right.', who: 'Bram', draw: () => half(isle(h2, H, 5), bust(11, 'idle', 8, 30, 156)) },
      { half: 1, say: '"I\'m all right."', who: 'The ferrywoman', cap: 'She\'d said it exactly as he had. He\'d never heard what it sounded like before.', draw: () => half(isle(h2, H, 6), face(FERRY, 8, 32, 156, 1)) }] },
    { id: '51-said', at: 50200, title: 'What they do instead', page: [
      { cap: 'They hadn\'t got any swords. They hadn\'t got anything. They stood in a row, in the rain, and they waited till his men had stopped shouting. Then they said it back.', draw: () => wide(isle(W, H, 11), [176, 216, 256, 296, 336].map((x, i) => folk(x, 188 - (i % 2) * 6, 1.4, i, { flip: 1, arm: [10, -42] })).join(''), [30, 72].map((x, i) => man(x, 190, 1.45, { c: ['#b8483c', '#86302c'], skin: ['#d9a882', '#7a4c34'][i], hat: f('M-11 -44Q-12 -59 0 -59Q12 -59 11 -44Z', '#a9b0b8'), arm: [20, -40], hold: l('M0 0L14 -26', '#cfd6da', 3.4), legs: INK })).join('')) },
      { half: 1, say: '"You had the last biscuit, and you said that it was Venn."', who: 'One of the listeners', draw: () => half(isle(h2, H, 12), face(PORTER, 8, 32, 156)) },
      { half: 1, cap: 'Harris had to sit down. He\'d been carrying that since Vessamer.', draw: () => half(isle(h2, H, 13), man(72, 184, 2, { sit: 1, c: ['#b8483c', '#86302c'], skin: '#d9a882', hat: f('M-11 -46Q-12 -59 0 -59Q12 -59 11 -46Z', '#a9b0b8'), arm: [8, -38], legs: INK }), man(130, 190, 1.7, { flip: 1, c: ['#b8483c', '#86302c'], skin: '#7a4c34', arm: [26, -34], hat: f('M-11 -46Q-12 -59 0 -59Q12 -59 11 -46Z', '#a9b0b8'), legs: INK })) },
      { cap: 'It was all over in ten minutes. Two hundred men had said that they were sorry to two hundred other men. There was a queue. Somebody had owned up to the horse. Venn said that he\'d always known about the biscuit.', draw: () => wide(isle(W, H, 14, PEARL), [28, 66, 118, 154, 208, 246, 296, 332].map((x, i) => man(x, 178 + (i % 4 > 1 ? 14 : 0), 1.35, { flip: i % 2, c: ['#b8483c', '#86302c'], skin: ['#d9a882', '#7a4c34', '#a5704c', '#e6bd9c'][(i * 3) % 4], hat: f('M-11 -44Q-12 -59 0 -59Q12 -59 11 -44Z', '#a9b0b8'), arm: [19, -30], legs: INK })).join('')) }] },
    { id: '51-bench', at: 50400, title: 'One bench', page: [
      { cap: 'There was a bench, and there was a curtain. You sat on one side of it. The rain was coming down on the roof. Nobody asked you anything.', draw: () => wide(house51(W, 21), curtain(176, 70), box(60, 142, 106, 9, TEAK[0]), box(70, 151, 7, 30, TEAK[3]), box(150, 151, 7, 30, TEAK[3]), at(112, 144, 1, king(0, 0, 1.7)), box(262, 142, 74, 9, TEAK[0]), box(268, 151, 6, 30, TEAK[3]), box(324, 151, 6, 30, TEAK[3]), luc(300, 146, 1.75, { flip: 1, dress: 0, sit: 1, legs: LINEN[1] })) },
      { half: 1, say: 'I don\'t think I\'ve got anything, really.', who: 'Bram', draw: () => half(house51(h2, 22), bust(11, 'think', 8, 30, 156)) },
      { half: 1, cap: 'It rained.', draw: () => half(box(0, 0, h2, H, LEAF[3]), scatter(0, 0, h2, 150, 40, 23, (R) => l(`M0 0V${14 + R() * 16}`, RAIN, 1.6, 0.6)), box(0, 150, h2, 54, LEAF[2]), rings(h2, 154, 198, 16, 24)) },
      { half: 1, cap: 'He told it about the mice. He\'d said that there were mice in the roof, once, to a man with a lot of gold. There had never been any mice.', draw: () => half(house51(h2, 25, { night: 1 }), glow(86, 90, 90, LAMP, 0.16), bust(11, 'idle', 8, 30, 156)) },
      { half: 1, cap: 'Then he was there till supper.', draw: () => half(house51(h2, 26, { night: 1 }), curtain(96, 80, 166, [LEAF[1], LEAF[2]]), glow(48, 90, 70, LAMP, 0.2), box(10, 142, 80, 8, TEAK[1]), at(50, 144, 1, king(0, 0, 1.7, { arm: [18, -46] }))) }] },
    { id: '51-shells', at: 50600, title: 'Where it goes', page: [
      { cap: 'King Lucan doesn\'t write any of it down. He says it into a shell, and he puts the shell on a shelf. He showed Bram round. Everybody was in there. There was a king who\'d only ever wanted a lie-in. There was a queen who\'d put "fine". There were three hundred years of them, and they were all whispering.', draw: () => wide(house51(W, 31, { night: 1 }), glow(170, 80, 120, LAMP, 0.18), luc(150, 192, 2, { arm: [22, -48], hold: conch(0, -4, 0.7) }), king(228, 192, 1.65, { flip: 1 }), at(196, 150, 1, l('M0 0V26', TEAK[0], 3) + dot(0, -6, 7, LAMP) + dot(0, -6, 14, LAMP, 0.25))) },
      { half: 1, say: 'They go off so much lighter. You can see it from the window. They skip, some of them.', who: 'King Lucan', draw: () => half(house51(h2, 32), face(LUCAN, 8, 32, 156)) },
      { half: 1, say: 'And who listens to you?', who: 'Bram', draw: () => half(house51(h2, 33), bust(11, 'think', 8, 30, 156)) },
      { half: 1, cap: 'He opened his mouth. He\'d got a very good face for listening. You could see that nobody had ever tried it the other way round.', draw: () => half(house51(h2, 34), face({ ...LUCAN, eyes: 'wide' }, 8, 32, 156, 1)) },
      { half: 1, cap: 'So Bram went and sat on the other side of the curtain.', draw: () => half(house51(h2, 35), curtain(0, 74), box(84, 142, 80, 8, TEAK[0]), at(126, 144, 1, king(0, 0, 1.7, { flip: 1, arm: [8, -44] }))) },
      { half: 1, say: 'I don\'t actually like rain.', who: 'King Lucan', draw: () => half(house51(h2, 36, { night: 1 }), glow(40, 60, 80, LAMP, 0.2), face(LUCAN, 8, 32, 156)) }] },
    { id: '51-given', at: 50800, title: 'Something to lose', page: [
      { cap: 'He came out with a bit of folded paper, and he just held it out. There wasn\'t going to be a fight. It was Bram\'s, he said. It always had been. He could have it now.', draw: () => wide(isle(W, H, 41), box(-4, 176, W + 8, 30, TEAK[1]), box(-4, 174, W + 8, 4, TEAK[0]), luc(140, 178, 2.1, { arm: [26, -30], hold: f('M-3 -8H17V8H-3Z', LINEN[0]) + l('M-3 -8L7 1L17 -8', LINEN[2], 1.3) }), king(238, 178, 1.75, { flip: 1, arm: [16, -28] }), clump(20, 208, 1, 5), clump(340, 208, 1, 5, 1)) },
      { half: 1, say: 'Don\'t you want me to win it?', who: 'Bram', draw: () => half(isle(h2, H, 42), bust(11, 'wow', 8, 30, 156)) },
      { half: 1, say: 'I\'ve got forty thousand of them in there. People give me things. I\'ve never once lost one. I don\'t know how you do it. I can\'t put anything DOWN.', who: 'King Lucan', draw: () => half(house51(h2, 43), face(LUCAN, 8, 32, 156)) },
      { half: 1, say: 'Would you play me anyway? I think I need to lose something.', who: 'King Lucan', draw: () => half(house51(h2, 44), face({ ...LUCAN, eyes: 'wide' }, 8, 32, 156, 1)) },
      { half: 1, cap: 'Bram put the paper in his hat, and he didn\'t look at it. He got out the board. He said, "I\'ll be as horrible as I can."', draw: () => half(house51(h2, 45), bust(11, 'cool', 8, 30, 156)) }] },
    { id: '51-first', at: 51000, title: 'The first shell', page: [
      { cap: 'He lost. He lost all of it. He lost his bishops, and he lost his temper, and he knocked over a vase. He\'d never had such a good time. He sat on the floor afterwards, and he laughed till he had to be helped up. Then he got down the oldest one, from the top shelf, and he blew the dust off.', draw: () => wide(house51(W, 51), at(66, 192, 1, f('M-28 -26H28V-21H-28ZM-3 -21H3V0H-3Z', TEAK[0]) + [-18, 4, 16].map((x, i) => f(`M${x - 4} -26h8l-2 -9h-4Z`, i % 2 ? LINEN[0] : TEAK[3])).join('')), luc(152, 200, 2.1, { sit: 1, dress: 0, legs: LINEN[1], arm: [20, -46], arm2: [-22, -40], shut: 1 }), king(238, 196, 1.75, { flip: 1, arm: [18, -30] }), at(304, 190, 1, f('M-18 0Q-26 -12 -14 -20L-4 -14L4 -22L10 -10L22 -14Q24 -4 14 0Z', ROSE[0]) + f('M10 -10L22 -14Q24 -4 14 0H4Z', ROSE[1]) + f('M30 0l6 -9l5 9ZM-34 1l4 -7l6 7Z', ROSE[0]))) },
      { half: 1, say: '"I lost. That\'s it. That\'s the whole of it. I lost, and I couldn\'t say so."', who: 'The shell', draw: () => half(box(0, 0, h2, H, INK), glow(86, 100, 92, SHELL[1], 0.22), conch(82, 106, 3.4, { r: -8 })) },
      { half: 1, say: '"He\'d got mud up to his knees. He\'s called Wat Ashlar. He mends roofs."', who: 'The High Queen Aldith', draw: () => half(bands(h2, H, ['#141c30', '#2a3552', '#56607c'], 52), scatter(0, 0, h2, H, 30, 53, (R) => dot(0, 0, 1 + R(), '#ffffff', 0.8)), face(HER, 8, 32, 156)) },
      { cap: '"He\'d seen it. He\'d got it in his hand. And then he looked at me, and he looked at everybody, all along the wall. And he put it back down. He said, \'It\'s late. Shall I write it on a bit of paper, and we\'ll do it in the morning?\' He\'d seen my hands."', draw: () => wide(box(0, 0, W, H, INK), glow(180, 96, 130, LAMP, 0.2), at(180, 190, 2.3, f('M-30 -26H30V-22H-30ZM-3 -22H3V0H-3Z', TEAK[0]) + [[-18, 0], [-9, 1], [2, 0], [20, 1]].map(([x, i]) => f(`M${x - 3} -26h6l-2 -7h-2Z`, i ? LINEN[0] : '#4c4a58')).join('')), man(78, 192, 2.35, { sit: 1, skin: '#eec6a8', c: ['#3f5f92', '#2a4268'], hair: '#dcc07c', legs: '#2a4268', hat: f('M-10 -48L-11 -57L-5 -52L0 -59L5 -52L11 -57L10 -48Z', '#e4bd62'), arm: [16, -16], arm2: [14, -12] }), man(284, 192, 2.35, { sit: 1, flip: 1, skin: '#c99a78', c: ['#7d6a50', '#594a38'], hair: '#5a3d29', legs: '#4d3329', hat: f('M-13 -46Q-10 -58 0 -58Q11 -58 13 -46Z', '#6b5a45'), arm: [24, -26], hold: f('M-4 6H4L2 -3Q5 -7 0 -11Q-5 -7 -2 -3Z', '#4c4a58') })) },
      { half: 1, say: '"And I said yes. And he went home. And I didn\'t send for him in the morning. I sent for the witnesses. And I blew out the light."', who: 'The High Queen Aldith', draw: () => half(bands(h2, H, ['#141c30', '#2a3552', '#56607c'], 54), scatter(0, 0, h2, H, 30, 55, (R) => dot(0, 0, 1 + R(), '#ffffff', 0.8)), face({ ...HER, soft: 1, eyes: 'closed' }, 8, 32, 156, 1)) },
      { half: 1, say: 'He mended roofs.', who: 'Bram', cap: 'He said it twice. He\'d gone a funny colour.', draw: () => half(house51(h2, 56, { night: 1 }), glow(86, 80, 90, LAMP, 0.16), bust(11, 'shock', 8, 30, 156)) },
      { move: 1, say: 'It\'s a little one. He\'d walked it all the way down, and nobody had stopped him. That\'s check. He\'s one step off the end. There\'s her move, after mine, and then there\'s his. Nobody\'s got that one. I think that you know who has.', who: 'King Lucan', draw: () => wide(house51(W, 57), face(LUCAN, 6, 26, 142), sheet(262, 104, 170, 112, [], { r: -2 }), at(262, 104, 1, serif('25... b2+', 0, 0, 37, INK, ' font-weight="700"') + l('M-52 32H52', LINEN[2], 1.6) + [-40, -20, 0, 20].map((x) => dot(x, 32, 2.4, LINEN[2])).join('') + f('M27 32H37L34.500 23Q38 18 32 14Q26 18 29.500 23Z', INK) + l('M50 22V42', ROSE[0], 2.6), ' rotate(-2)')) },
      { cap: 'They stood out on the step. The rain had stopped. It had gone very quiet, right up. And then it did arrive, all of it, one great clap, straight overhead, after three hundred years. Every shell in the house jumped. King Lucan said, "Oh, THAT\'S better."', draw: () => wide(bands(W, H, ['#41506a', '#9a8f9c', '#f4dcae'], 58), f('M196 -4L168 62L190 60L160 128L222 52L198 54L226 -4Z', '#fff6d2'), f('M196 -4L168 62L190 60L160 128L186 56L166 58L188 -4Z', LAMP), f('M-4 126Q60 70 130 104Q200 60 262 108Q320 80 364 112V206H-4Z', LEAF[2]), f('M-4 160Q160 138 364 160V206H-4Z', LEAF[0]), at(278, 160, 0.86, listening(1, true)), luc(64, 192, 1.75, { arm: [20, -46], arm2: [-20, -46] }), king(118, 192, 1.6), clump(20, 210, 0.9, 5, 1)) }] },
  ];
};

const WORLDS = lights('verity', [['#c9bfa2', '#7c7359'], ['#4e6b64', '#223f3f']], [
  ['rain', false, [280, 52, 14, '#dfe6d8'], ['#46686a', '#779893', '#aec4b2'], ['#4f7f72', '#38665f'], ['#5e9a6c', '#3f7b5c', '#2a5e50', '#1a4242']],
  ['lamps', true, [76, 54, 9, '#dfe8dc'], ['#0c1d25', '#163238', '#2b5250'], ['#1f4644', '#173636'], ['#2f6350', '#214b43', '#183938', '#0f282b']],
  ['steam', false, [90, 80, 22, '#fff0c9'], ['#8eaaa5', '#c7d2c0', '#f3ead0'], ['#8fb295', '#6d977f'], ['#9dbd78', '#6c9c6a', '#467a5b', '#2c594b']],
  ['green', false, [230, 60, 14, '#eef2c0'], ['#37655a', '#6a9a72', '#b3c98a'], ['#3f7458', '#2d5a4c'], ['#7fae5c', '#4f8a54', '#306a4d', '#1d4a40']],
  ['clap', false, [180, 46, 22, '#fff4cf'], ['#4c5b78', '#a896a2', '#f5dcb0'], ['#6b8580', '#4d6a68'], ['#86b56c', '#55915e', '#346f53', '#204d45']],
]);
const banana = `<path d="M-3 0Q-4 -18 -1 -30H3Q3 -16 4 0Z" fill="#7b8a4c"/><path d="M1 -30H3Q3 -16 4 0H1Z" fill="#56683f"/><path d="M0 -28Q-20 -46 -31 -26Q-16 -30 0 -28ZM1 -29Q-13 -58 -25 -53Q-10 -46 1 -29ZM1 -30Q0 -62 12 -64Q10 -48 1 -30Z" fill="#5fa36a"/><path d="M1 -29Q20 -52 31 -34Q16 -34 1 -29ZM1 -28Q18 -30 26 -14Q12 -24 1 -28Z" fill="#35785a"/><path d="M4 -27Q11 -23 9 -15Q5 -17 4 -27Z" fill="#e06a74"/>`;
const elephant = `<path d="M-1 0Q-6 -10 -11 -13M1 0Q3 -14 9 -21M0 0Q-1 -16 -3 -26" stroke="#35785a" stroke-width="2" fill="none"/><path d="M-11 -8Q-26 -12 -22 -26Q-8 -25 -11 -8Z" fill="#5fa36a"/><path d="M9 -15Q26 -18 23 -33Q7 -33 9 -15Z" fill="#35785a"/><path d="M-3 -20Q-17 -28 -7 -41Q8 -34 -3 -20Z" fill="#a9c86b"/><path d="M-11 -8Q-14 -16 -22 -26M9 -15Q13 -23 23 -33M-3 -20Q-5 -30 -7 -41" stroke="#1d5148" stroke-width="1" fill="none"/>`;
const torch = `<path d="M-1 0V-27" stroke="#35785a" stroke-width="2.600"/><path d="M-9 -26Q-13 -34 -7 -38Q0 -33 0 -26ZM9 -26Q13 -34 7 -38Q0 -33 0 -26Z" fill="#a8414f"/><path d="M-6 -27Q-8 -40 0 -47Q8 -40 6 -27Q0 -22 -6 -27Z" fill="#e06a74"/><path d="M0 -47Q8 -40 6 -27Q3 -24.500 1 -24.500Q4 -36 0 -47Z" fill="#a8414f"/><path d="M-1 -4Q-14 -8 -17 -19Q-4 -16 -1 -4ZM0 -7Q10 -10 14 -20Q3 -18 0 -7Z" fill="#5fa36a"/>`;
const conchp = `<path d="M-14 -4Q-18 -17 -5 -21Q8 -25 14 -14L21 -10L14 -5Q10 1 -4 1Q-12 1 -14 -4Z" fill="#f8dfcb"/><path d="M-5 -21Q8 -25 14 -14L21 -10L14 -5Q10 1 -4 1Q8 -3 4 -11Q0 -18 -5 -21Z" fill="#e6b09c"/><path d="M-12 -4Q-9 -12 0 -10Q7 -8 4 -3Q-3 2 -12 -4Z" fill="#b97a72"/>`;
const rjar = `<path d="M-13 0Q-20 -13 -9 -24H9Q20 -13 13 0Z" fill="#a9764f"/><path d="M3 -24H9Q20 -13 13 0H5Q12 -12 3 -24Z" fill="#7b5139"/><ellipse cx="0" cy="-24.500" rx="10" ry="3.400" fill="#4d3329"/><ellipse cx="0" cy="-24" rx="7.500" ry="2.200" fill="#8fb8b2"/><path d="M-14 -14Q0 -9 15 -14" stroke="#4d3329" stroke-width="1.500" fill="none"/><path d="M0 -27V-39" stroke="#d8ece8" stroke-width="1.500"/>`;
const frogp = `<path d="M-15 0Q-18 -7 -10 -10Q-6 -20 4 -19Q14 -18 14 -9Q17 -4 14 0Z" fill="#a9c86b"/><path d="M4 -19Q14 -18 14 -9Q17 -4 14 0H4Q12 -9 4 -19Z" fill="#5fa36a"/><circle cx="3" cy="-19" r="4" fill="#a9c86b"/><circle cx="11" cy="-18" r="3.600" fill="#5fa36a"/><circle cx="4" cy="-19.500" r="1.700" fill="#13262a"/><circle cx="12" cy="-18.500" r="1.600" fill="#13262a"/><path d="M4 -10Q10 -8 14 -11" stroke="#1d5148" stroke-width="1.200" fill="none"/>`;
const PROPS = [[prop(20, banana, 1), 28, 66, 9], [prop(17, elephant, 1), 25, 43, 9], [prop(12, torch), 17, 49, 5], [prop(17, conchp), 21, 25, 4], [prop(14, rjar), 17, 40, 4], [prop(14, frogp), 17, 24, 4]];
const HORIZON = 'M-10 230V146Q24 92 62 122Q90 76 128 118Q170 102 196 138Q232 94 274 126Q306 74 344 118Q380 98 410 134V240H-10Z';
const beyond = (a, b) => `<path d="M60 122Q90 76 128 118Q100 104 86 140Q78 120 60 122ZM274 126Q306 74 344 118Q318 100 304 142Q296 124 274 126Z" fill="${b}" opacity=".45"/>${[[22, 128], [52, 132], [104, 124], [146, 128], [184, 142], [222, 128], [258, 130], [292, 122], [332, 124], [372, 124]].map(([x, y], i) => `<path d="M${x} ${y + 26}Q${x + 2} ${y + 8} ${x} ${y}" stroke="${b}" stroke-width="2.400" fill="none"/><path d="M${x} ${y}Q${x - 14} ${y - 9} ${x - 18} ${y + 4}Q${x - 9} ${y - 2} ${x} ${y}ZM${x} ${y}Q${x + 14} ${y - 9} ${x + 18} ${y + 4}Q${x + 9} ${y - 2} ${x} ${y}ZM${x} ${y}Q${x - 6} ${y - 15} ${x - 13} ${y - 11}Q${x - 5} ${y - 6} ${x} ${y}ZM${x} ${y}Q${x + 6} ${y - 15} ${x + 13} ${y - 11}Q${x + 5} ${y - 6} ${x} ${y}Z" fill="${b}"/>`).join('')}<path d="M196 164V130" stroke="#d8ece8" stroke-width="6" opacity=".6"/><path d="M193 164V131M199 164V133" stroke="#f3ead6" stroke-width="1.300" opacity=".8"/><path d="M182 166Q196 158 212 166Z" fill="#d8ece8" opacity=".5"/>`;
const PLACES = places(`
Thunder | It's just clearing its throat.
Working Up to It | Any minute now.
Jetty | It says it back when you walk on it.
"I'm All Right" | You're not, you know.
Brolly Tree | You just snap one off.
The Row of Listeners | They haven't got anything. That's what's so worrying.
Last Biscuit | It was a ginger one.
Since Vessamer | He's been carrying it for forty-nine countries.
The Queue | It's to say sorry. It goes round twice.
The Horse | Somebody's owned up. The horse has been very good about it.
Venn Knew | He'd counted them.
Straight Down | It's got no side to it at all.
Warm Puddle | There's a frog in it with nothing to hide.
One Bench Only | It's got a dip in the middle.
Green Curtain | It's only a curtain. It makes all the difference.
Nobody Asked | So you tell them.
The Mice | There weren't any.
Till Supper | It was fish. He told that something as well.
Handkerchiefs | They're under the bench. Take two.
First Shelf | Those are all about aunts.
Second Shelf | Aunts, their side of it.
Shelf of Kings | They've mostly got the same one.
"Fine" | That's hers. It's got a bit of sleet in.
The One from Eastings | It snores.
Whispering | You can't make it out. It isn't yours.
Skipping | He came in here on two sticks.
A Good Face for It | It's the ears.
The Other Side | It's just the same bench. It feels quite different.
He Doesn't Like Rain | He's lived here for sixty-one years.
Forty Thousand | He knows where every one of them is.
Folded Paper | It's in your hat. Don't sit on it.
He Can't Put Anything Down | He's still got a cup from Tuesday.
As Horrible as You Can | You stuck your tongue out. It was a start.
Bishops | They went first. He clapped.
Temper | It's under the table, somewhere.
Vase | He'd never liked it.
Down Here | It's cooler down here. You can see why people do it.
The Very Top One | You'll want the steps.
Blow the Dust Off | It's three hundred years' worth. Bless you.
Mud up to His Knees | He'd walked. It was a long way.
He Mends Roofs | Say it again.
He'd Seen Her Hands | They were under the table.
In the Morning | He was there. He'd brought his own chair.
Nobody Sent for Him | He waited till the snow had covered his boots.
A Bit of Paper | He'd have put it somewhere dry.
Somewhere Dry | You'd know it if you saw it. You've had your head in it.
One Step off the End | He's only little.
You Know Who Has | It's under your mattress. No. It's in your coat.
It Arrived | They heard it in Palmyre. They all sat up.
The Listening House | It's gone quiet. They're all asleep on their shelves. He's gone for a paddle.`);

const lst = (skin, c, h) => f('M-15 -28L-13 -72Q0 -81 13 -72L18 -22Q0 -16 -17 -22Z', c[0]) + f('M4 -78Q11 -76 13 -72L18 -22Q12 -18 7 -18Z', c[1]) + l('M-12 -70L15 -40', LEAF[1], 5) + dot(2, -88, 10.5, skin) + dot(8, -89, 1.5, INK) + f('M-9 -88Q-12 -101 2 -101Q14 -101 12 -92Q2 -98 -4 -90L-6 -82Z', h);
const WAR = {
  army: {
    foot: { gait: 'march', body: l('M-10 -56L-8 -130', LEAF[2], 3.4) + f('M-52 -120Q-34 -152 0 -152Q36 -148 46 -116Q24 -130 -4 -128Q-32 -130 -52 -120Z', LEAF[0]) + f('M0 -152Q36 -148 46 -116Q24 -130 -4 -128Z', LEAF[1]) + l('M-4 -128L0 -152M-4 -128L-32 -140M-4 -128L28 -138', LEAF[2], 1.6) + lst('#7a4c34', LINEN, INK) + l('M12 -64L24 -74L15 -84', LINEN[1], 7) + dot(14, -86, 4.4, '#7a4c34') + l('M-10 -66L-10 -54', LINEN[1], 7), legs: [[-9, -26, 26, 7, '#7a4c34'], [6, -26, 26, 7, '#5d3826']] },
    second: { gait: 'march', body: lst('#c99068', [LEAF[0], LEAF[1]], '#2d2121') + l('M12 -62L28 -54', LEAF[1], 7) + dot(29, -53, 4.4, '#c99068') + conch(34, -62, 1.3, { r: -14 }), legs: [[-9, -26, 26, 7, '#c99068'], [6, -26, 26, 7, '#a06c4a']] },
    flag: (s) => l('M0 0V-150', TEAK[2], 3.4) + f(`M0 -150Q24 ${-157 - s * 4} 50 ${-149 + s * 3}V${-97 + s * 3}Q24 ${-105 - s * 3} 0 -98Z`, LEAF[2]) + `<g transform="translate(25 ${-126 - s})"><circle r="18" fill="none" stroke="${LINEN[0]}" stroke-width="2.600"/>${l('M-4 9Q0 12 1.500 6Q8 2 7 -4Q5 -12 -2 -11Q-8 -9 -7 -2M-3 -1Q0 -7 2 -3Q2 0 -1 2', LINEN[0], 2.6)}</g>`, dust: '#cfe3da' },
  stone: ({ pawn, part, drum, ball, ring, box, M, V, pole }) => { const o = [pawn(), ring(0.25, 0.022, M(-0.12, 1.16, 0, 0, Math.PI / 2, 0), 1), ring(0.2, 0.01, M(-0.12, 1.16, 0, 0, Math.PI / 2, 0), 3), drum(0.17, 0.33, 0.6, M(-0.01, 0.52, 0), 0, false, 16)]; for (let i = 0; i < 9; i++) { const a = -1.7 + i * 0.425; o.push(box(0.02, 0.54, 0.022, M(Math.cos(a) * 0.245, 0.52, Math.sin(a) * 0.245, Math.sin(a) * 0.26, 0, Math.cos(a) * 0.26), 1)); } o.push(pole(V(0.12, 0.8, -0.2), V(0.24, 0.52, 0.22), 0.045, 0.045, 1)); [[0, 0.115], [0.09, 0.088], [0.16, 0.062], [0.215, 0.036]].forEach(([q, r]) => o.push(ball(r, 0.2 + q * 0.7, 0.86 + q, 0.26 + q * 0.3, 1))); o.push(drum(0.05, 0.13, 0.13, M(0.23, 0.77, 0.24, 0.5, 0, -1.0), 1, true), part(0.055, M(0.255, 0.755, 0.245, 0, 0, 0), 3), part(0.09, M(0.0, 1.12, 0.17, 0, 0, 0, 0.7, 1, 0.28), 1), pole(V(-0.1, 0.4, -0.3), V(-0.12, 1.5, -0.32), 0.02, 0.018), part(0.36, M(-0.1, 1.38, -0.28, 0, 0, 0.12, 1, 0.5, 0.7), 2, 0, Math.PI * 2, 0, 1.15)); return o; },
  mat: [[0.046, 0.07, 0.064], [0.22, 0.31, 0.27], [1, 0.72, 0.6], [0.05, 0.08, 0.073], 0.5], best: 'bkn',
  lines: ['They haven\'t got anything, sir. They\'ve just got their sleeves rolled up.', 'I shouted "Charge!" and he said "Charge?" and it did sound a bit silly.', 'It\'s going to thunder. It isn\'t. It\'s going to. No.', 'He told me what I said to my sister in the bath. I was SIX.', 'We\'ve all got leaves up. It\'s like being attacked by a salad.', 'Harris is crying. Venn\'s crying. I\'ve started, and I don\'t even know what it\'s about.', 'I\'ve been wet since Tuesday. It\'s quite nice, once you\'ve given in.', 'He\'s holding a shell up to me. I can hear my mum.', 'They won\'t hit back, sir. I\'ve had to apologise to him.', 'Whatever you do, don\'t mention the horse. Oh, NOW look.', 'That leaf\'s bigger than my house.', 'He\'s just nodding, sir. I\'ve told him the plan.', 'I\'ve told him the other plan as well.', 'Somebody\'s left a hanky on my spear. It\'s ironed.', 'There\'s a frog sitting on the map. It\'s got a very kind face.', 'I feel ever so much better. I\'ve no idea where my sword is.', 'We tried whispering. They all leaned in.', 'He\'s asked who listens to HIM, sir. Nobody\'s moved. You could hear the rain think.', 'He\'s lost a bishop, and he\'s thrilled. He\'s showing everybody the gap.', 'It\'s stopped raining. Nobody knows what to do with their hands.'],
};
const AIR = { n: 70, tones: ['#d8ece8', '#eefaf6', '#a9c86b'], born(p, w, h, first, rnd) { p.w = w; p.h = h; p.t = rnd(0, 1); p.x = rnd(0, 1) * w; p.land = rnd(0.3, 1.02) * h; p.v = rnd(260, 380); p.ring = first && rnd(0, 1) < 0.5 ? rnd(0, 1) : 0; p.y = first ? rnd(0, 1) * p.land : -20; p.sz = rnd(4, 9); p.leaf = rnd(0, 1) < 0.06; p.a = rnd(0, 6); p.life = 1e9; }, move(p, dt, wind, u) { p.a += dt; if (p.leaf) { p.y += 24 * u * dt; p.x += Math.sin(p.a * 1.7) * 26 * u * dt; if (p.y > p.h + 12) { p.y = -14; p.x = Math.random() * p.w; } return; } if (p.ring > 0) { p.ring += dt * 1.5; if (p.ring > 1) { p.ring = 0; p.y = -20 - Math.random() * p.h * 0.4; p.x = Math.random() * p.w; p.land = (0.3 + Math.random() * 0.72) * p.h; } return; } p.y += p.v * u * dt; if (p.y > p.land) { p.y = p.land; p.ring = 0.02; } }, draw(g, p, u) { if (p.leaf) { g.save(); g.translate(p.x, p.y); g.rotate(Math.sin(p.a * 1.7) * 0.9); g.globalAlpha = 0.75; g.fillStyle = '#a9c86b'; g.beginPath(); g.moveTo(-6 * u, 0); g.quadraticCurveTo(0, -4 * u, 6 * u, 0); g.quadraticCurveTo(0, 4 * u, -6 * u, 0); g.fill(); g.restore(); return; } if (p.ring > 0) { const r = p.sz * p.ring * 1.7 * u * (0.5 + p.land / p.h); g.strokeStyle = '#eefaf6'; g.globalAlpha = (1 - p.ring) * 0.6; g.lineWidth = 1.2 * u; g.beginPath(); g.ellipse(p.x, p.land, r, r * 0.34, 0, 0, 6.3); g.stroke(); return; } g.strokeStyle = '#d8ece8'; g.globalAlpha = 0.34; g.lineWidth = 1.1 * u; g.beginPath(); g.moveTo(p.x, p.y - p.sz * 1.8 * u); g.lineTo(p.x, p.y); g.stroke(); } }; // rain that comes straight down, and the ring it leaves; now and then a leaf
const call = (tone, k) => { const R = rng(51); R(); for (let i = 0; i < 46; i++) { const d = i * 0.13 + R() * 0.12; tone({ freq: 420 + R() * 620, dur: 0.035 + R() * 0.03, type: 'triangle', gain: 0.009 + R() * 0.013, delay: d, slide: 0.7 }); if (i % 3 === 0) tone({ freq: 2100 + R() * 1200, dur: 0.05, noise: true, gain: 0.008, delay: d }); } [1.1, 1.5, 2.0, 2.7].forEach((d, i) => tone({ freq: 74 - i * 5, dur: 1.5, noise: true, gain: 0.05 - i * 0.008, delay: d, slide: 0.8 })); if (k > 0.8) { tone({ freq: 130, dur: 1.4, noise: true, gain: 0.09, delay: 6.3, slide: 0.35 }); tone({ freq: 48, dur: 2, type: 'sine', gain: 0.06, delay: 6.32, slide: 0.6 }); } }; // rain on a wooden roof, and thunder that thinks better of it; right at the end it doesn't
const LAND = { name: 'Saint Verity', queen: 'King Lucan Verity, the Confessor', worlds: WORLDS, places: PLACES, seat: listening, seatW: 118, home: 'The Listening House', kind: 'verity', props: PROPS, horizon: HORIZON, beyond, war: WAR, air: AIR, call };

return { LAND, STORY: VERITY };
})();

export const LAND52 = (() => {
// The fifty-second land: the Seat. Queen Aldith the Eleventh, who sits in it, two chairs, one board, and what was in the roof.

const ASH = ['#ece7e2', '#cbc4c1', '#9d969a', '#6b656f'], COAL = ['#4a4553', '#34303d', '#221f2b', '#14121b'], EMBER = ['#ffd38a', '#f58a3c', '#c8472b', '#7c2a2b'], DUSK = ['#2a2436', '#5a3a46', '#b5603f'], NIGHT = ['#0e0c16', '#1f1a2a', '#43293a'], MORN = ['#8dbfd6', '#f3d3b0', '#fff0cc'], BONE = ['#f6f0e4', '#d9cfbd', '#a89c8a'], INK = '#15131c', GOLD = ['#e4bd62', '#a57a2c'], BLUE = ['#5f7fae', '#3f5a86'], WOOD = ['#8a6547', '#5f4431', '#3d2c25'], RED = ['#b8483c', '#86302c'], LEAF = ['#9dbb72', '#6f9863', '#497355'];
const ALDITH = { skin: 1, hair: 'long', tint: 'fair', young: 1, eyes: 'tired', head: ['coronet', GOLD, BLUE], chest: ['robe', [BONE[0], BONE[1]], [COAL[1], COAL[2]]] };
const OUT = { skin: 1, hair: 'long', tint: 'fair', young: 1, soft: 1, head: ['straw', ['#e3cd92', '#b3965c'], BLUE], chest: ['shirt', [BLUE[0], BLUE[1]], BONE] };
const USHER = { skin: 3, hair: 'tonsure', tint: 'white', old: 1, thin: 1, brow: 'sly', chest: ['tabard', [COAL[1], COAL[2]], BONE] };
/** Everybody he's met: the ruler of land n is ALL[n - 2]. The last one's Hesper, from his own village. */
const ALL = [
  { skin: 4, hair: 'updo', tint: 'black', soft: 1, brow: 'sly', chest: ['doublet', ['#2f5a48', '#1f3f34'], ['#e9dff0', '#b993c4']] },
  { skin: 1, hair: 'tonsure', tint: 'grey', beard: 'short', brow: 'hard', chest: ['tunic', ['#a2694c', '#7c4a35'], ['#d9c29a', '#a98d63']] },
  { skin: 3, hair: 'braid', tint: 'white', soft: 1, old: 1, eyes: 'tired', chest: ['coat', ['#7c3a26', '#54261b'], ['#e2cfa2', '#a98d5c']] },
  { skin: 0, hair: 'long', tint: 'white', beard: 'full', old: 1, eyes: 'closed', chest: ['coat', ['#3d5a68', '#263c47'], ['#dfe3e2', '#a9b2b3']] },
  { skin: 2, hair: 'updo', tint: 'red', soft: 1, chest: ['coat', ['#3f6236', '#263f27'], ['#f3efdf', '#b9b498']] },
  { skin: 1, hair: 'wild', tint: 'grey', beard: 'short', old: 1, eyes: 'tired', chest: ['coat', ['#33343d', '#1d1e25'], ['#c98a3c', '#8a5a24']] },
  { skin: 4, hair: 'afro', tint: 'grey', soft: 1, old: 1, chest: ['coat', ['#4a3352', '#2f2036'], ['#d9b45a', '#93732f']] },
  { skin: 0, hair: 'fringe', tint: 'grey', beard: 'moustache', old: 1, brow: 'hard', chest: ['coat', ['#2f5d6b', '#1e404b'], ['#f2c14e', '#c98f2c']] },
  { skin: 1, hair: 'long', tint: 'black', soft: 1, eyes: 'tired', head: ['circlet', ['#c6ced0', '#8e999e'], ['#d5dee0', '#9aa7ab']], chest: ['robe', ['#45404b', '#2a2730'], ['#eef0ea', '#c3cac6']] },
  { skin: 0, hair: 'long', tint: 'red', beard: 'full', brow: 'hard', head: ['circlet', ['#6f777b', '#474e52'], ['#f28a34', '#b8431f']], chest: ['coat', ['#3a3536', '#242122', '#151315'], ['#c9793a', '#8a4a22']] },
  { skin: 1, hair: 'wild', tint: 'white', soft: 1, old: 1, brow: 'sly', chest: ['robe', ['#5a3f66', '#3b2946'], ['#d9b45a', '#93732f']] },
  { skin: 2, hair: 'curly', tint: 'fair', beard: 'moustache', brow: 'sly', chest: ['motley', ['#a8433a', '#742c2c'], ['#dcae48', '#a0762c']] },
  { skin: 3, hair: 'updo', tint: 'grey', soft: 1, old: 1, brow: 'hard', chest: ['doublet', ['#3a4d70', '#25344f', '#172136'], ['#cfa74e', '#8f6e30']] },
  { skin: 2, hair: 'bald', tint: 'grey', beard: 'full', old: 1, chest: ['jerkin', ['#4f5862', '#363d46'], ['#ffc865', '#e0913a']] },
  { skin: 0, hair: 'bob', tint: 'white', soft: 1, brow: 'hard', chest: ['coat', ['#33425e', '#212c42'], ['#cfa95a', '#8d6d34']] },
  { skin: 2, hair: 'wild', tint: 'grey', eyes: 'tired', beard: 'short', chest: ['coat', ['#6d4458', '#4a2d3d'], ['#e6d6b4', '#b9a27a']] },
  { skin: 1, hair: 'updo', tint: 'white', specs: 1, thin: 1, chest: ['coat', ['#a9b59a', '#7f8f75', '#56654f'], ['#ece7da', '#cfc8b6', '#9f9886']] },
  { skin: 1, hair: 'short', tint: 'brown', beard: 'full', eyes: 'tired', round: 1, chest: ['robe', ['#7c3a37', '#552626'], ['#d6a24a', '#99702f']] },
  { skin: 1, hair: 'braid', tint: 'fair', eyes: 'closed', soft: 1, chest: ['robe', ['#b0687a', '#7c4456'], ['#a88a6c', '#7b6049', '#553f30']] },
  { skin: 3, hair: 'fringe', tint: 'brown', beard: 'goatee', specs: 1, eyes: 'tired', chest: ['apron', ['#a97c48', '#7a5530', '#523820'], ['#e0b458', '#a77d33']] },
  { skin: 1, hair: 'braid', tint: 'red', round: 1, brow: 'hard', chest: ['jerkin', ['#4f8a8b', '#35676b', '#22474e', '#142c34'], ['#d8c08e', '#a28755']] },
  { skin: 2, hair: 'fringe', tint: 'grey', beard: 'full', brow: 'hard', chest: ['apron', ['#a06f35', '#6f4a24', '#46301b'], ['#8f8375', '#665c50', '#433c35']] },
  { skin: 1, hair: 'wild', tint: 'black', brow: 'sly', scar: 1, chest: ['coat', ['#6b3f5b', '#472a3d'], ['#8b9298', '#5b6268']] },
  { skin: 1, hair: 'long', tint: 'grey', beard: 'full', brow: 'hard', scar: 1, chest: ['coat', ['#a57a52', '#7a5637', '#523a26'], ['#ece2c8', '#c4b693', '#8f835f']] },
  { skin: 0, hair: 'curly', tint: 'red', brow: 'hard', chest: ['royal', ['#e8b84a', '#c08a2c', '#7d5519'], ['#8fae58', '#688a43', '#44612f']] },
  { skin: 0, hair: 'none', tint: 'white', beard: 'full', old: 1, head: ['cap', ['#b0483c', '#7c2f2a'], ['#e8eaec', '#b4c5d8']], chest: ['coat', ['#5b6d8c', '#3c4b66', '#8ba0c0'], ['#e3ebf2', '#b4c5d8', '#7d95b3', '#4a6186']] },
  { skin: 2, hair: 'braid', tint: 'grey', brow: 'hard', old: 1, chest: ['coat', ['#6f7258', '#505440', '#363a2d'], ['#b5bbb9', '#7d8583', '#d6cdb4']] },
  { skin: 3, hair: 'short', tint: 'black', beard: 'goatee', brow: 'sly', head: ['tricorn', ['#8c2f3a', '#642029', '#3f141c'], ['#d9b05a', '#a57c34', '#6b4d1f']], chest: ['doublet', ['#8c2f3a', '#642029', '#3f141c'], ['#d9b05a', '#a57c34', '#6b4d1f']] },
  { skin: 1, hair: 'bun', tint: 'brown', brow: 'hard', chest: ['apron', ['#cfc8b6', '#a49d8c'], ['#8c5f3c', '#633f26']] },
  { skin: 2, hair: 'long', tint: 'black', beard: 'stubble', brow: 'sly', chest: ['motley', ['#5e6f78', '#414f57', '#2b363d'], ['#b4532f', '#f3e6cb']] },
  { skin: 4, hair: 'braid', tint: 'black', brow: 'hard', soft: 1, chest: ['tunic', ['#6d4a78', '#4d3258', '#33203d'], ['#e3cf9c', '#b99e63', '#7a6538']] },
  { skin: 0, hair: 'wild', tint: 'red', young: 1, soft: 1, eyes: 'wide', head: ['coronet', ['#d8ab52', '#a27a30'], ['#c25a45', '#8f3b30']], chest: ['shirt', ['#5b83a8', '#3f6080'], ['#d8ab52', '#a27a30']] },
  { skin: 5, hair: 'updo', tint: 'black', brow: 'hard', chest: ['robe', ['#3f5488', '#2c3b66', '#1c2646'], ['#d08a4a', '#96592b']] },
  { skin: 4, hair: 'afro', tint: 'grey', beard: 'full', old: 1, chest: ['robe', ['#d9653b', '#a34426'], ['#f6e7c6', '#cdb88c']] },
  { skin: 2, hair: 'long', tint: 'black', chest: ['robe', ['#efeae0', '#c6c4bc', '#87908f'], ['#d77fb0', '#a84f86', '#6e305c']] },
  { skin: 2, hair: 'long', tint: 'white', beard: 'full', old: 1, scar: 1, head: ['tricorn', ['#a8453a', '#7b2d2a'], ['#e2b652', '#a97c2c']], chest: ['doublet', ['#a8453a', '#7b2d2a'], ['#e2b652', '#a97c2c']] },
  { skin: 3, hair: 'updo', tint: 'black', brow: 'hard', head: ['circlet', ['#e3a13c', '#ad6f24'], ['#3f4f86', '#2b3761']], chest: ['robe', ['#3f4f86', '#2b3761'], ['#e3a13c', '#ad6f24']] },
  { skin: 4, hair: 'long', tint: 'white', old: 1, specs: 1, brow: 'hard', chest: ['robe', ['#6d3a56', '#47243a', '#2c1626'], ['#f6ecd6', '#cbb891']] },
  { skin: 3, hair: 'braid', tint: 'black', head: ['coronet', ['#e6b955', '#a9782c'], ['#3d9a94', '#25686b', '#174549']], chest: ['robe', ['#3d9a94', '#25686b', '#174549'], ['#e6b955', '#a9782c']] },
  { skin: 5, hair: 'none', tint: 'grey', old: 1, beard: 'full', eyes: 'tired', head: ['cap', ['#5b4a9a', '#3d3170', '#272049'], ['#e3b95f', '#a57d33']], chest: ['robe', ['#5b4a9a', '#3d3170', '#272049'], ['#e3b95f', '#a57d33']] },
  { skin: 3, hair: 'bob', tint: 'red', specs: 1, brow: 'hard', chest: ['apron', ['#ad5f39', '#77402c', '#4a2a24'], ['#7c8992', '#56626c', '#394450', '#222a35']] },
  { skin: 4, hair: 'short', tint: 'white', old: 1, beard: 'short', head: ['cap', ['#2b4a73', '#1c3353'], ['#e2b04a', '#a97a2c', '#74521f']], chest: ['shirt', ['#f7eed8', '#c2b3a4'], ['#2b4a73', '#1c3353']] },
  { skin: 3, hair: 'updo', tint: 'black', brow: 'sly', chest: ['doublet', ['#ee9a8b', '#cf6f6c', '#974854'], ['#ecc062', '#b0822f']] },
  { skin: 1, hair: 'short', tint: 'grey', old: 1, beard: 'goatee', brow: 'hard', chest: ['royal', ['#6b3340', '#4f2433', '#371a28'], ['#efc66b', '#bd8b38', '#7d5627']] },
  { skin: 1, hair: 'braid', tint: 'red', brow: 'hard', scar: 1, chest: ['jerkin', ['#9a6c48', '#6d4a36', '#452f28'], ['#4d8f92', '#2f666d', '#1d434d']] },
  { skin: 1, hair: 'curly', tint: 'white', old: 1, soft: 1, eyes: 'tired', beard: 'short', head: ['circlet', ['#fff6d0', '#ffd45e', '#f6a13c'], ['#d46a78', '#a34559']], chest: ['robe', ['#f6a13c', '#cc7328'], ['#fff4dc', '#e9dccb']] },
  { skin: 0, hair: 'bob', tint: 'grey', thin: 1, specs: 1, old: 1, head: ['circlet', ['#d9b35c', '#9a7430'], ['#565b66', '#3c404b', '#262932']], chest: ['apron', ['#565b66', '#3c404b', '#262932'], ['#efe8d6', '#d8cfb9', '#b0a792']] },
  { skin: 0, hair: 'long', tint: 'fair', beard: 'full', old: 1, soft: 1, head: ['coronet', ['#d5dde2', '#93a3af'], ['#7d4a63', '#5a3249', '#3d2233']], chest: ['coat', ['#7d4a63', '#5a3249', '#3d2233'], ['#eee3cf', '#cdbda2', '#9d8c74']] },
  { skin: 1, hair: 'ponytail', tint: 'red', old: 1, brow: 'hard', head: ['circlet', ['#dcb562', '#9e7634'], ['#2f7077', '#1f4f58', '#15373f']], chest: ['jerkin', ['#2f7077', '#1f4f58', '#15373f'], ['#f1e4c4', '#dcc99e', '#b89f70', '#86714d']] },
  { skin: 5, hair: 'bald', tint: 'white', beard: 'short', old: 1, soft: 1, round: 1, chest: ['robe', ['#f3ead6', '#d6c8ac', '#a99a80'], ['#35785a', '#1d5148']] },
  { skin: 1, hair: 'bun', tint: 'white', soft: 1, old: 1, eyes: 'wide', chest: ['shirt', ['#59624f', '#3f4738'], ['#8f6d4a', '#5e4530']] },
];
const who = (n) => ALL[n - 2], SKIN = ['#f0cdb0', '#e6bd9c', '#d1a07a', '#b8845a', '#8d5a3e', '#6b4430', '#9aa59a'], HAIR = { black: '#231f26', brown: '#5a3d29', red: '#a8492a', fair: '#dcc07c', grey: '#9a9a96', white: '#efeae0' };
const crown = (c = GOLD) => f('M-10 -46L-11 -57L-5 -51L0 -60L5 -51L11 -57L10 -46Z', c[0]) + f('M2 -46V-56L5 -51L11 -57L10 -46Z', c[1]);
/** One of the Fifty-One, small. */
const champ = (i, x, y, s, o = {}) => { const q = ALL[((i % 51) + 51) % 51], c = Array.isArray(q.chest[1]) ? q.chest[1] : COAL; return man(x, y, s, { skin: SKIN[q.skin], c, hair: q.hair === 'bald' || q.hair === 'none' ? SKIN[q.skin] : HAIR[q.tint], beard: q.beard && q.beard !== 'stubble' ? HAIR[q.tint] : undefined, dress: ['robe', 'royal', 'apron'].includes(q.chest[0]) ? 1 : 0, legs: INK, hat: i % 51 === 50 ? '' : crown(q.head && Array.isArray(q.head[1]) ? q.head[1] : GOLD), ...o }); };
const embers = (w, h, seed, n = 30, o = 0.9) => scatter(0, 0, w, h, n, seed, (R) => dot(0, 0, 0.8 + R() * 1.7, EMBER[R() < 0.4 ? 0 : 1], o));
/** The mountain, with the light on in it. */
const mount = (w, h, seed = 3, sky = DUSK, lit = 1) => bands(w, h * 0.84, sky, seed) + (lit ? dot(w * 0.62, h * 0.18, h * 0.42, EMBER[1], 0.14) + dot(w * 0.62, h * 0.18, h * 0.24, EMBER[0], 0.18) : '') + f(`M-4 ${h * 0.74}L${w * 0.2} ${h * 0.56}L${w * 0.42} ${h * 0.32}L${w * 0.54} ${h * 0.17}L${w * 0.6} ${h * 0.21}L${w * 0.66} ${h * 0.19}L${w * 0.71} ${h * 0.16}L${w * 0.84} ${h * 0.38}L${w + 4} ${h * 0.58}V${h * 0.9}H-4Z`, lit ? COAL[1] : '#7c7487') + f(`M${w * 0.66} ${h * 0.19}L${w * 0.71} ${h * 0.16}L${w * 0.84} ${h * 0.38}L${w + 4} ${h * 0.58}V${h * 0.9}H${w * 0.8}L${w * 0.74} ${h * 0.5}Z`, lit ? COAL[2] : '#645c72') + (lit ? f(`M${w * 0.54} ${h * 0.17}L${w * 0.6} ${h * 0.21}L${w * 0.66} ${h * 0.19}L${w * 0.71} ${h * 0.16}L${w * 0.69} ${h * 0.24}L${w * 0.61} ${h * 0.27}Z`, EMBER[1]) + l(`M${w * 0.61} ${h * 0.26}L${w * 0.58} ${h * 0.4}L${w * 0.63} ${h * 0.5}L${w * 0.6} ${h * 0.68}M${w * 0.58} ${h * 0.4}L${w * 0.5} ${h * 0.52}L${w * 0.48} ${h * 0.66}M${w * 0.63} ${h * 0.5}L${w * 0.72} ${h * 0.64}`, EMBER[2], 2.6) : '') + f(`M-4 ${h * 0.76}Q${w * 0.4} ${h * 0.66} ${w + 4} ${h * 0.76}V${h + 4}H-4Z`, lit ? ASH[2] : LEAF[0]) + f(`M-4 ${h * 0.88}Q${w * 0.5} ${h * 0.8} ${w + 4} ${h * 0.89}V${h + 4}H-4Z`, lit ? ASH[1] : LEAF[1]);
/** A chair for sitting in for a very long time. */
const seat52 = (x, y, s, o = {}) => at(x, y, s, box(-17, -72, 6, 72, o.c || WOOD[1]) + box(-17, -72, 6, 42, WOOD[0]) + f('M-20 -70Q-14 -82 -8 -70Z', GOLD[0]) + box(-17, -30, 34, 6, WOOD[0]) + box(11, -30, 6, 30, WOOD[1]) + box(-11, -44, 24, 4, WOOD[1]) + box(11, -44, 4, 16, WOOD[1]) + box(-17, -26, 34, 3, WOOD[2]), o.flip ? ' scale(-1 1)' : '');
const clock = (x, y, r, tick = 0) => at(x, y, 1, dot(0, 0, r * 1.16, GOLD[1]) + dot(0, 0, r, BONE[0]) + Array.from({ length: 12 }, (_, i) => `<g transform="rotate(${i * 30})">${box(-r * 0.035, -r * 0.92, r * 0.07, r * (i % 3 ? 0.1 : 0.2), INK)}</g>`).join('') + `<g transform="rotate(277.5)">${f(`M${-r * 0.06} ${r * 0.14}L0 ${-r * 0.56}L${r * 0.06} ${r * 0.14}Z`, INK)}</g><g transform="rotate(90)">${f(`M${-r * 0.045} ${r * 0.14}L0 ${-r * 0.8}L${r * 0.045} ${r * 0.14}Z`, INK)}</g>` + (tick ? `<g transform="rotate(${tick * 6})">${l(`M0 ${r * 0.2}V${-r * 0.84}`, EMBER[2], r * 0.035)}</g>` : '') + dot(0, 0, r * 0.07, EMBER[2]));
/** The Chair: chequers on the floor, pillars, and a hole in the roof for the embers to go out of. */
const hall52 = (w, seed = 3, o = {}) => { const day = o.day; let q = box(0, 0, w, 204, day ? '#8d8494' : COAL[2]); for (let i = 0; i < w / 60 + 1; i++) q += box(i * 60 - 14 + (w < 200 ? 6 : 0), 0, 24, 150, day ? '#a69dac' : COAL[1]) + box(i * 60 + 4 + (w < 200 ? 6 : 0), 0, 6, 150, day ? '#7d7486' : COAL[3]); q += f(`M${w * 0.36} -4H${w * 0.64}L${w * 0.86} 204H${w * 0.14}Z`, day ? '#fff0cc' : EMBER[1], day ? 0.4 : 0.1); const n = Math.round(w / 24), t = w / n; for (let r = 0; r < 3; r++) for (let i = 0; i < n; i++) q += box(i * t, 148 + r * 19, t + 0.5, 19.5, (i + r) % 2 ? (day ? '#6f6779' : COAL[3]) : ASH[day ? 0 : 2]); return q + (o.fire === 0 ? '' : embers(w, 150, seed, Math.round(w / 12), 0.8)); };
/** Their table, where they left it. */
const table52 = (x, y, s, o = {}) => at(x, y, s, f('M-34 -34H34V-29H-34Z', WOOD[0]) + f('M-5 -29H5V-4L14 0H-14L-5 -4Z', WOOD[1]) + box(-27, -37, 54, 3, INK) + [[-22, 0, 6], [-14, 1, 8], [-5, 0, 6], [3, 1, 10], [11, 0, 6], [20, 1, 8]].map(([a, d, t]) => f(`M${a - 3} -37h6l-1.500 ${-t}h-3Z`, d ? COAL[0] : BONE[0]) + dot(a, -37 - t, 2, d ? COAL[0] : BONE[0])).join('') + (o.candle === 0 ? '' : box(-1.500, -50, 3, 13, BONE[1]) + f('M0 -60Q4 -53 0 -50Q-4 -53 0 -60Z', EMBER[0])));
const ald = (x, y, s, o = {}) => man(x, y, s, { skin: '#eec6a8', c: [BONE[0], BONE[1]], hair: '#dcc07c', dress: 1, hat: crown(), legs: BONE[1], ...o });
const plain = (x, y, s, o = {}) => man(x, y, s, { skin: '#d9a882', c: ['#8a7455', '#665339'], hair: '#5a3d29', beard: '#5a3d29', legs: '#3b2f35', ...o });
const free = (x, y, s, o = {}) => man(x, y, s, { skin: '#eec6a8', c: BLUE, hair: '#dcc07c', dress: 1, hat: f('M-19 -46Q0 -53 19 -46Q10 -48 8 -56Q0 -61 -8 -56Q-10 -48 -19 -46Z', '#e3cd92'), ...o });
/** The corner of the board where it happened, close to. queen = after. */
const corner = (w, queen) => { const t = w / 4, fs = 'abcd', men = queen ? { a2: 'K', b1: 'q', a4: 'n', d3: 'q' } : { a2: 'K', b2: 'p', a4: 'n', d3: 'q' }; let o = box(0, 0, w, 204, WOOD[1]) + box(0, 4, w, w + 4, GOLD[1]); for (let r = 4; r >= 1; r--) for (let c = 0; c < 4; c++) { const x = c * t, y = 6 + (4 - r) * t, m = men[fs[c] + r]; o += box(x, y, t + 0.5, t + 0.5, (c + r) % 2 ? '#857b90' : BONE[1]); if (queen && ((fs[c] + r) === 'b1' || (fs[c] + r) === 'b2')) o += box(x, y, t, t, EMBER[1], 0.34); if (m) { const d = m !== 'K', a = d ? INK : BONE[0], b = d ? COAL[1] : '#c9bda6', e = d ? EMBER[2] : INK; o += at(x + t / 2, y + t * 0.9, t / 44, f('M-12 0H12L9 -6H-9Z', a) + (m === 'p' ? f('M-7 -6H7Q2 -14 4 -20H-4Q-2 -14 -7 -6Z', a) + dot(0, -25, 6.500, a) + f('M1 -31a6.500 6.500 0 0 1 0 12.500Q5 -25 1 -31Z', b) : m === 'n' ? f('M-8 -6H9Q12 -22 2 -33L0 -37L-3 -32Q-13 -26 -12 -19L-9 -17L-3 -21Q-2 -14 -8 -6Z', a) + dot(-4, -27, 1.4, e) : f('M-8 -6H8L6 -22H-6Z', a) + f('M1 -6H8L6 -22H2Z', b) + (m === 'q' ? f('M-11 -36L-7 -21H7L11 -36L5.500 -28L4 -38L0 -28L-4 -38L-5.500 -28Z', a) + dot(-11, -37, 1.9, e) + dot(11, -37, 1.9, e) + dot(0, -31, 1.700, e) : f('M-8 -22Q-13 -32 -5 -33Q0 -32 0 -26Q0 -32 5 -33Q13 -32 8 -22Z', a) + l('M0 -33V-41M-3.500 -38H3.500', a, 2.6) + l('M-7 -22H7', e, 1.4)))); } } return o; };
const stoneText = (lines) => box(0, 0, 172, 204, '#868e8a') + scatter(0, 0, 172, 200, 26, 5, () => l('M-7 0L6 2', '#6d7471', 1.4, 0.6)) + lines.map(([t, y, z]) => serif(t, 87, y + 1.5, z, '#c6ccc6', ' font-weight="700" letter-spacing="1.500"') + serif(t, 86, y, z, '#3f4643', ' font-weight="700" letter-spacing="1.500"')).join('') + f('M0 168Q50 156 90 170T172 164V204H0Z', LEAF[1]);
const barrow = (x, y, s) => at(x, y, s, l('M-52 -34L30 -14', WOOD[1], 5) + f('M-34 -40H40L26 -12H-20Z', WOOD[0]) + f('M12 -40H40L26 -12H6Z', WOOD[1]) + dot(30, -8, 10, WOOD[2]) + dot(30, -8, 4, WOOD[0]) + l('M-16 -12L-20 2', WOOD[2], 4));
const pile = (x, y, n, seed, s = 1) => { const R = rng(seed); R(); return Array.from({ length: n }, (_, i) => { const a = (R() - 0.5) * 62 * (1 - i / n / 1.5), b = -(i / n) * 38; return at(x + a * s, y + b * s, (0.8 + R() * 0.3) * s, f('M-11 0L-13 -13L-6 -6L0 -16L6 -6L13 -13L11 0Z', [GOLD[0], '#c6ced0', '#d98a4a', '#e8d28a'][i % 4]) + f('M2 0V-12L6 -6L13 -13L11 0Z', [GOLD[1], '#8e999e', '#a5562c', '#b3965c'][i % 4]) + dot(0, -3, 1.8, [RED[0], BLUE[0], LEAF[1], '#8a5a86'][(i * 3) % 4]), ` rotate(${Math.round(R() * 70 - 35)})`); }).join(''); };

/** The Chair. It's two of them. k = 0 … 1. */
function theChair(k = 1, lit = false) {
  const g = lit ? EMBER[0] : '#6b4a44'; let o = `<ellipse cx="0" cy="3" rx="${26 + k * 66}" ry="${4 + k * 4}" fill="${COAL[2]}" opacity=".5"/>`;
  const big = (x, s, q, c) => at(x, 0, s, f('M-15 0V-88L-12 -92H-4L-3 0Z', c[0]) + f('M-8 0V-92H-4L-3 0Z', c[1]) + f('M-18 -88Q-14 -104 -9 -106Q-3 -104 1 -88Z', c[0]) + f('M-9 -106Q-3 -104 1 -88H-6Q-5 -98 -9 -106Z', c[1]) + dot(-8.500, -109, 3, GOLD[0]) + f('M-5 -34H22V-25H-5Z', c[0]) + f('M8 -34H22V-25H8Z', c[1]) + f('M14 -25H22V0H14Z', c[1]) + f('M-5 -52H20V-47H-5Z', c[0]) + f('M15 -47H20V-34H15Z', c[1]) + [-80, -68, -56, -40, -16].map((y) => box(-12, y, 3.500, 6.500, g)).join('') + [2, 9].map((x2) => box(x2, -31, 3, 4, g)).join('') + f('M-12 0V-8Q-9 -12 -6 -8V0Z', INK), q ? ' scale(-1 1)' : '');
  if (k > 0.8) o += [-74, 74].map((x) => box(x - 9, -30, 18, 30, COAL[1]) + box(x + 2, -30, 7, 30, COAL[2]) + f(`M${x - 12} -30H${x + 12}V-35H${x + 7}V-32H${x + 2.5}V-35H${x - 2.5}V-32H${x - 7}V-35H${x - 12}Z`, COAL[0]) + box(x - 5, -22, 3.500, 7, g) + box(x + 2, -22, 3.500, 7, g)).join('');
  if (k > 0.55) { o += box(-30, -26, 60, 26, COAL[1]) + box(12, -26, 18, 26, COAL[2]) + Array.from({ length: 10 }, (_, i) => box(-30 + i * 6, -31, 6, 5, i % 2 ? COAL[3] : ASH[0])).join('') + f('M-9 0V-12Q0 -24 9 -12V0Z', INK) + (lit ? f('M-5 0V-11Q0 -18 5 -11V0Z', EMBER[1]) : '') + [-22, -15, 15, 22].map((x) => box(x - 1.5, -20, 3, 9, g)).join(''); }
  o += big(-20 - k * 24, 0.32 + k * 0.72, 0, [COAL[0], COAL[2]]);
  if (k > 0.25) o += big(20 + k * 24, 0.32 + k * 0.72, 1, [ASH[0], ASH[2]]); else o += box(8, -5, 12, 5, COAL[1]) + box(12, -9, 5, 4, ASH[1]);
  if (k > 0.55) o += l(`M-31 -52Q0 -70 31 -52`, COAL[0], 5) + l('M-31 -52Q0 -70 31 -52', COAL[2], 1.5) + l('M0 -62V-54', GOLD[1], 2) + clock(0, -44, 9.5);
  if (k > 0.8) o += l('M-52 -112V-134M52 -112V-134', COAL[2], 1.8) + box(-52, -134, 11, 11, COAL[3]) + box(-41, -134, 11, 11, BONE[0]) + box(52, -134, 11, 11, BONE[0]) + box(63, -134, 11, 11, COAL[3]);
  return at(0, 0, 0.94, o);
}

const RISE = (w, h, n = 24, seed = 9) => embers(w, h, seed, n, 0.85);
const THESEAT = (panel) => {
  const W = 360, H = 200, h2 = 172, wide = (...p) => panel(W, ...p), half = (...p) => panel(h2, ...p);
  const row = (from, n, y, s, x0 = 14, x1 = 346, o = {}) => Array.from({ length: n }, (_, i) => champ(from + i, x0 + ((x1 - x0) * i) / (n - 1), y + (i % 2) * 3, s, o)).join('');
  return [
    { id: '52-open', at: 51001, title: 'The Seat', opening: true, page: [
      { cap: 'The embers there fall upwards. They come up out of the ground, quite slowly, and they go out somewhere over your head. There was a path, and a gate, and a queue. He knew everybody in it.', draw: () => wide(mount(W, H, 3), at(216, 146, 0.72, theChair(1, true)), RISE(W, 170, 34), row(36, 9, 178, 0.98, 96, 344), row(12, 7, 194, 1.2, 120, 336), king(44, 192, 1.6)) },
      { half: 1, say: 'We got up early.', who: 'King Florian', draw: () => half(mount(h2, H, 4), RISE(h2, 200, 14), face(who(47), 8, 32, 156)) },
      { half: 1, say: 'Whose side are you on?', who: 'Bram', draw: () => half(mount(h2, H, 5), RISE(h2, 200, 14, 4), bust(11, 'think', 8, 30, 156)) },
      { say: 'We were rather hoping that you\'d say.', who: 'All of them', draw: () => wide(mount(W, H, 6), [5, 13, 26, 40, 21, 44].map((n, i) => face(who(n), -6 + i * 60, 22, 74)).join(''), [48, 36, 49, 33, 42, 51, 46].map((n, i) => face(who(n), -14 + i * 50, 78, 88)).join(''), RISE(W, 200, 20)) }] },
    { id: '52-champions', at: 51200, title: 'The Fifty-One', page: [
      { cap: 'It\'s the law of the place. If somebody comes for the Seat, then every crown has to send a champion to stop him. So they had. They stopped him as hard as they could for two hours, and then they all had lunch.', draw: () => wide(mount(W, H, 11), row(0, 8, 172, 0.98, 150, 346, { flip: 1, arm: [18, -44], hold: l('M0 6L6 -26', '#cfd6da', 2.6) }), row(26, 6, 190, 1.3, 170, 338, { flip: 1, arm: [20, -38], hold: l('M0 8L10 -28', '#cfd6da', 3) }), [30, 74, 118].map((x, i) => man(x, 190 - (i % 2) * 8, 1.35, { c: RED, skin: ['#d9a882', '#7a4c34', '#c08a64'][i], hat: f('M-11 -44Q-12 -59 0 -59Q12 -59 11 -44Z', '#a9b0b8'), arm: [20, -34], hold: l('M0 6L12 -28', '#cfd6da', 3), legs: INK })).join(''), RISE(W, 190, 22)) },
      { half: 1, say: 'You\'re dropping your left. I\'m not supposed to tell you that.', who: 'Queen Runa', draw: () => half(mount(h2, H, 12), RISE(h2, 200, 12), face(who(46), 8, 32, 156)) },
      { half: 1, say: 'I got him in the KNEE.', who: 'King Rowan, aged nine', draw: () => half(mount(h2, H, 13), RISE(h2, 200, 12, 3), face(who(33), 8, 32, 156)) },
      { half: 1, say: 'I shall be telling it as a draw.', who: 'King Tendaji', draw: () => half(mount(h2, H, 14), RISE(h2, 200, 12, 6), face(who(35), 8, 32, 156)) },
      { half: 1, say: 'Same time tomorrow, then?', who: 'Bram', draw: () => half(mount(h2, H, 15), RISE(h2, 200, 12, 7), bust(11, 'cool', 8, 30, 156)) }] },
    { id: '52-chair', at: 51400, title: 'Two chairs', page: [
      { cap: 'It\'s only a room. There are two chairs in it, and a board, and a clock on the wall that says quarter past nine. One of the chairs was empty. There was somebody in the other one, sitting up very straight. She didn\'t turn round.', draw: () => wide(hall52(W, 21), clock(180, 44, 22), seat52(94, 176, 1.25), ald(98, 142, 1.55, { sit: 1, dress: 0, arm: [16, -14] }), table52(180, 178, 1.15), seat52(266, 176, 1.25, { flip: 1 }), king(336, 192, 1.4, { flip: 1 })) },
      { half: 1, say: 'Don\'t touch the table.', who: 'Queen Aldith the Eleventh', draw: () => half(hall52(h2, 22), face(ALDITH, 8, 32, 156)) },
      { half: 1, say: 'I wasn\'t going to.', who: 'Bram', draw: () => half(hall52(h2, 23), bust(11, 'idle', 8, 30, 156)) },
      { half: 1, say: 'Nobody\'s ever got this far. There\'s a thing that I\'m meant to say, and I\'ve forgotten it.', who: 'Queen Aldith', draw: () => half(hall52(h2, 24), face({ ...ALDITH, eyes: 'wide' }, 8, 32, 156)) },
      { half: 1, say: 'Who\'s winning?', who: 'Bram', draw: () => half(hall52(h2, 25), bust(11, 'think', 8, 30, 156)) },
      { half: 1, say: 'I don\'t know. I\'m not allowed to look at it. I\'ve just got to sit in it.', who: 'Queen Aldith', draw: () => half(hall52(h2, 26), face(ALDITH, 8, 32, 156, 1)) }] },
    { id: '52-lunch', at: 51600, title: 'Half his lunch', page: [
      { cap: 'He went every evening, after that, when the fighting was done. He took his lunch in with him, and he gave her half of the cheese. She ate it without moving anything above the elbow. They\'re trained to.', draw: () => wide(hall52(W, 31), clock(180, 44, 22), seat52(94, 176, 1.25), ald(98, 142, 1.55, { sit: 1, dress: 0, arm: [20, -24], hold: f('M-2 2L12 -2V-9L-2 -5Z', EMBER[0]) }), table52(180, 178, 1.15), at(248, 176, 1, f('M-20 0V-22H20V0Z', WOOD[1]) + king(0, -18, 1.45, { flip: 1, arm: [18, -20] })), at(300, 184, 1, f('M-22 0Q0 -8 22 0L16 6H-16Z', RED[0]) + f('M-10 -3L10 -8V-16L-10 -10Z', EMBER[0]) + f('M-10 -10L10 -16L4 -19L-12 -13Z', '#fff0c4'))) },
      { half: 1, say: 'We start when we\'re six. My mother did forty-one years. Then she said, "Your turn," and she went and had a lie-down.', who: 'Queen Aldith', draw: () => half(hall52(h2, 32), face(ALDITH, 8, 32, 156)) },
      { half: 1, say: 'What\'s it like? Out?', who: 'Queen Aldith', draw: () => half(hall52(h2, 33), face({ ...ALDITH, eyes: 'wide' }, 8, 32, 156, 1)) },
      { half: 1, cap: 'He couldn\'t think where to start. So he told her about Tuesday. It had been his birthday. There\'d been a cake, and a dog had got it.', draw: () => half(bands(h2, H, MORN, 34), f('M-4 206V150Q80 138 176 150V206Z', LEAF[0]), at(100, 160, 1.5, f('M-24 0Q-30 -20 -12 -22H12Q18 -34 28 -30L36 -24L30 -18L22 -16Q20 -6 20 0Z', '#a5704c') + l('M-22 -16Q-34 -22 -32 -34', '#a5704c', 5) + f('M18 -30Q12 -40 20 -40L24 -30Z', WOOD[1]) + dot(27, -26, 1.6, INK) + l('M-18 0V8M-10 0V8M10 0V8M17 0V8', '#a5704c', 5) + f('M28 -20h18v12h-18Z', '#fbeccb') + f('M28 -20h18v4h-18Z', '#e06a74') + box(36, -28, 2, 8, BLUE[0])), dot(30, 178, 3, '#fbeccb'), dot(44, 186, 2, '#fbeccb')) },
      { half: 1, say: 'I\'m twenty-six. I\'d like to see a hill. I suppose I have. I\'m in one.', who: 'Queen Aldith', draw: () => half(hall52(h2, 35), face(ALDITH, 8, 32, 156)) }] },
    { id: '52-side', at: 51800, title: 'The other side', page: [
      { cap: 'So on the last evening he went to sit in the empty chair. It only seemed friendly. And an old man with a lot of keys came out of the wall, and he coughed.', draw: () => wide(hall52(W, 41), clock(180, 44, 22), seat52(70, 176, 1.25), ald(74, 142, 1.55, { sit: 1, dress: 0, arm: [16, -14] }), table52(150, 178, 1.15), seat52(224, 176, 1.25, { flip: 1 }), king(256, 192, 1.6, { flip: 1, arm: [20, -26] }), man(326, 192, 1.6, { flip: 1, skin: '#b8845a', c: [COAL[0], BONE[1]], dress: 1, hair: '#efeae0', arm: [8, -44], arm2: [-14, -16] }) + at(344, 164, 1, `<circle r="7" fill="none" stroke="${GOLD[0]}" stroke-width="2"/>` + l('M-3 7V20M3 7V17M0 7V22', GOLD[1], 2.4))) },
      { half: 1, say: 'Other side, sir.', who: 'The usher', draw: () => half(hall52(h2, 42), face(USHER, 8, 32, 156)) },
      { half: 1, say: 'What do you mean, other side?', who: 'Bram', draw: () => half(hall52(h2, 43), bust(11, 'wow', 8, 30, 156)) },
      { half: 1, say: 'You\'ve beaten all of them, sir. So you\'ve come into all of it. Every crown there is. That makes you the High King, and that\'s HER side of the table. This one\'s the other gentleman\'s.', who: 'The usher', draw: () => half(hall52(h2, 44), face(USHER, 8, 32, 156, 1)) },
      { half: 1, cap: 'He looked down at himself. He\'d got a robe on, with a train. There was a bit of mud, at the bottom, but you\'d have had to know where to look.', draw: () => half(hall52(h2, 45, { fire: 0 }), f('M22 -4Q10 120 -6 206H178Q160 120 148 -4Z', '#6e2434'), f('M100 -4Q104 120 112 206H178Q160 120 148 -4Z', '#4d1826'), f('M70 -4L62 206H112L100 -4Z', '#3f5f8a'), f('M-6 178Q86 160 178 178V206H-6Z', BONE[0]), scatter(4, 178, 164, 22, 13, 46, () => f('M-2 0L0 -6L2 0L0 3Z', INK)), f('M58 172Q76 162 88 172L92 200H54Z', WOOD[1]), f('M92 172Q104 162 118 172L122 200H88Z', WOOD[2]), scatter(56, 176, 64, 20, 16, 47, (R) => dot(0, 0, 1 + R() * 2, '#8a7455'))) },
      { move: 1, say: 'I do know ONE thing. My mother said it in my ear. It\'s where she\'d moved to, when they stopped. It\'s the only move I\'ve got. You can have it.', who: 'Queen Aldith', draw: () => wide(hall52(W, 48), face({ ...ALDITH, soft: 1 }, 6, 26, 142), sheet(262, 104, 170, 112, [], { r: 2 }), at(262, 104, 1, serif('26. Ka2', 0, 0, 39, INK, ' font-weight="700"') + serif('and then his, sealed', 0, 32, 14, EMBER[2], ' font-style="italic"'), ' rotate(2)')) },
      { half: 1, cap: 'He took out the envelope. He\'d carried it through fifty-one countries, and he\'d never once turned it over. There was a bit of straw stuck to it. He turned it over.', draw: () => half(hall52(h2, 49), at(86, 108, 1.14, envelope(), ' rotate(-4)'), l('M128 70L142 58M134 74L150 70', '#d9b45a', 2.4)) },
      { half: 1, say: '"For whoever does the roof."', who: 'The back of it', draw: () => half(hall52(h2, 50), at(86, 106, 1.14, box(-60, -38, 120, 76, '#d9c9a0') + f('M20 -38H60V38H34Z', '#c4b185', 0.6) + serif('For whoever', -2, -5, 19, '#4a3826', ' font-style="italic"') + serif('does the roof', -2, 19, 19, '#4a3826', ' font-style="italic"') + f('M-52 -30q8 5 4 13q-7 2 -6 -7Z', '#a98f5c', 0.55), ' rotate(3)')) }] },
    { id: '52-table', at: 52000, title: 'The table', choice: 1, page: [
      { cap: 'They all came in to watch. They stood along the walls. It was very quiet, and one or two of them were looking at their feet. King Harald said, "No. UP." So they looked up.', draw: () => wide(hall52(W, 51), row(0, 15, 118, 0.86, 8, 352), row(15, 14, 134, 0.98, 14, 346), clock(180, 34, 20), seat52(92, 190, 1.25), ald(96, 156, 1.55, { sit: 1, dress: 0, arm: [16, -14] }), table52(180, 192, 1.2), seat52(268, 190, 1.25, { flip: 1 }), king(222, 194, 1.45, { flip: 1, arm: [10, -26] })) },
      { half: 1, say: 'Can I look? I\'m going to look.', who: 'Queen Aldith', draw: () => half(hall52(h2, 52), face({ ...ALDITH, eyes: 'wide' }, 8, 32, 156)) },
      { half: 1, cap: 'She looked down. It was the first time that one of them had, in three hundred years. She looked for a long time.', draw: () => half(corner(h2)) },
      { half: 1, say: 'Oh. I\'m LOSING. Why didn\'t anybody say?', who: 'Queen Aldith', draw: () => half(hall52(h2, 54), face({ ...ALDITH, eyes: 'wide' }, 8, 32, 156, 1)) },
      { half: 1, say: 'It isn\'t over. He wrote it down, and nobody ever opened it.', who: 'Bram', draw: () => half(hall52(h2, 55), bust(11, 'idle', 8, 30, 156)) },
      { half: 1, say: 'If you do, then the peasant\'s won. That\'s the law, and I\'m sorry, I know it by heart. There won\'t be any more queens. There won\'t be any kings. You\'d be a man with a ladder.', who: 'King Bento, the Judge', draw: () => half(hall52(h2, 56), face(who(39), 8, 32, 156)) },
      { half: 1, say: 'And if you don\'t, then it\'s yours. All of it, just as it is. And she stays where she is.', who: 'King Bento, the Judge', draw: () => half(hall52(h2, 57), face(who(39), 8, 32, 156, 1)) },
      { half: 1, say: 'It\'s all right. I\'ve got the knack of it.', who: 'Queen Aldith', draw: () => half(hall52(h2, 58), face({ ...ALDITH, soft: 1 }, 8, 32, 156)) },
      { half: 1, cap: 'Bram looked at his hands. They were a roofer\'s hands. They\'d got rings on.', draw: () => half(hall52(h2, 59, { fire: 0 }), [1, -1].map((q) => at(86 + q * 40, 120, 1.25, f('M-20 60L-18 8Q-20 -8 -16 -24Q-12 -30 -9 -22L-8 -4L-6 -34Q-2 -40 1 -34L2 -6L5 -32Q9 -38 12 -30L11 -2L15 -20Q20 -24 21 -16L19 14L17 60Z', '#d9a882') + f('M11 -2L15 -20Q20 -24 21 -16L19 14L17 60H8Z', '#b98660') + box(-7, -16, 9, 5, GOLD[0]) + dot(-2.500, -13.500, 2.6, RED[0]) + box(4, -14, 8, 5, GOLD[0]) + dot(8, -11.500, 2.4, BLUE[0]) + box(-20, 46, 38, 18, '#6e2434') + box(-21, 42, 40, 7, BONE[0]), q < 0 ? ' scale(-1 1)' : '')).join('')) },
      { cap: 'It was quite a small envelope. He held it up to the candle, and he put it down again. Everybody waited. Nobody told him what to do.', draw: () => wide(box(0, 0, W, H, COAL[3]), glow(180, 70, 150, EMBER[0], 0.2), box(0, 150, W, 54, WOOD[1]), box(0, 148, W, 4, WOOD[0]), at(176, 122, 1.2, envelope(), ' rotate(-3)'), at(300, 150, 1.6, box(-5, -46, 10, 46, BONE[1]) + f('M0 -72Q10 -56 0 -46Q-10 -56 0 -72Z', EMBER[0]) + dot(0, -56, 26, EMBER[0], 0.2)), at(52, 158, 1.25, stonePawn()), RISE(W, 140, 14)) }] },
  ];
};

/** Both ends of it. He picks one himself, on the last page of the last road; the other one's always there. */
const ENDS = (panel) => {
  const W = 360, H = 200, h2 = 172, wide = (...p) => panel(W, ...p), half = (...p) => panel(h2, ...p);
  const downs = (w, h, seed = 3, sky = MORN) => bands(w, h * 0.6, sky, seed) + f(`M-4 ${h * 0.56}Q${w * 0.2} ${h * 0.4} ${w * 0.42} ${h * 0.52}T${w + 4} ${h * 0.46}V${h * 0.8}H-4Z`, '#a7c2a0') + f(`M-4 ${h * 0.7}Q${w * 0.3} ${h * 0.56} ${w * 0.6} ${h * 0.68}T${w + 4} ${h * 0.6}V${h + 4}H-4Z`, LEAF[0]) + f(`M-4 ${h * 0.86}Q${w * 0.5} ${h * 0.76} ${w + 4} ${h * 0.86}V${h + 4}H-4Z`, LEAF[1]);
  const white = (w, y, seed) => f(`M-4 ${y}Q${w * 0.2} ${y - 16} ${w * 0.4} ${y}T${w * 0.8} ${y - 4}T${w + 4} ${y}V206H-4Z`, '#eef0ee', 0.95) + f(`M-4 ${y + 18}Q${w * 0.3} ${y + 4} ${w * 0.6} ${y + 18}T${w + 4} ${y + 14}V206H-4Z`, '#ffffff', 0.9);
  return {
    open: [
      { id: '52-mate', title: 'The fifty-second move', page: [
        { cap: 'The wax was three hundred years old. It went like a biscuit.', draw: () => wide(box(0, 0, W, H, COAL[3]), glow(180, 80, 160, EMBER[0], 0.24), box(0, 158, W, 46, WOOD[1]), box(0, 156, W, 4, WOOD[0]), at(180, 118, 1.35, envelope('#1b1c22', 1), ' rotate(-2)'), at(180, 116, 1.2, f('M-14 -10Q-4 -18 2 -12L-2 -2L-8 8Q-20 6 -14 -10Z', '#1b1c22'), ' rotate(-24) translate(-9 4)'), at(186, 118, 1.2, f('M2 -14Q14 -14 16 -2Q18 10 6 14L2 6L6 -4Z', '#1b1c22'), ' rotate(18) translate(8 -2)'), scatter(130, 146, 110, 14, 14, 3, (R) => dot(0, 0, 0.8 + R() * 1.4, '#1b1c22'))) },
        { say: '"It\'s mate. I\'m sorry. You did play well. There\'s some cheese in the cloth, if you want it."', who: 'Wat Ashlar', draw: () => wide(box(0, 0, W, H, COAL[3]), glow(180, 90, 170, EMBER[0], 0.24), at(180, 102, 1, box(-118, -82, 240, 172, K) + box(-122, -86, 240, 172, '#e9dcb8') + l('M-122 -28H118M-40 -86V86', '#cdbb8c', 1.2) + serif('b1, and she\'s a queen', -2, -46, 21, '#4a3826', ' font-style="italic"') + ['It\'s mate. I\'m sorry.', 'You did play well.', 'There\'s some cheese in the', 'cloth, if you want it.'].map((t, i) => serif(t, -2, -10 + i * 21, 15.500, '#4a3826', ' font-style="italic"')).join('') + serif('Wat', 78, 76, 17, '#4a3826', ' font-style="italic"'), ' rotate(-2)')) },
        { half: 1, cap: 'It was the little one off the end. He\'d gone the whole length of the board, and nobody had taken any notice of him. There was one square left. Bram pushed him on to it.', draw: () => half(corner(h2, 1)) },
        { half: 1, say: 'If you get to the other side, you can be anybody. It\'s in the rules.', who: 'Bram', draw: () => half(hall52(h2, 63), bust(11, 'cool', 8, 30, 156)) },
        { half: 1, say: 'Tick.', who: 'The clock', draw: () => half(hall52(h2, 64, { fire: 0 }), clock(86, 88, 58, 1)) },
        { half: 1, say: 'I think that I\'d like to get up now.', who: 'Aldith', draw: () => half(hall52(h2, 65), face({ ...ALDITH, eyes: 'wide', soft: 1 }, 8, 32, 156)) },
        { cap: 'Both of her legs had gone to sleep. They\'d got three hundred years of it to get through. Bram took one arm, and Runa took the other. She went over that floor like a new foal. She got as far as the door, and she stopped. Everybody stopped behind her, and somebody trod on somebody.', draw: () => wide(hall52(W, 66, { day: 1, fire: 0 }), row52(0, 10, 150, 1, 20, 190), box(262, 26, 84, 144, '#fff6da'), box(254, 20, 100, 8, WOOD[0]), f('M262 170H346L300 206H150Z', '#fff6da', 0.5), king(196, 190, 1.55, { arm: [18, -30] }), ald(230, 190, 1.6, { arm: [16, -40], arm2: [-20, -28], hat: '' }), champ(44, 266, 190, 1.5, { flip: 1, arm: [18, -30] })) },
        { half: 1, say: 'Is it always this BIG?', who: 'Aldith', draw: () => half(downs(h2, H, 67), face({ ...ALDITH, eyes: 'wide', soft: 1, head: undefined }, 8, 32, 156)) },
        { half: 1, say: 'You get used to it.', who: 'Bram', draw: () => half(downs(h2, H, 68), bust(11, 'cool', 8, 30, 156)) },
        { cap: 'And then the fog went. It didn\'t blow away. It just went, off the hills, and off the sea, and out of all the corners, like somebody taking the sheet off a chair. It was only the one country. It had been, the whole time.', draw: () => wide(bands(W, 96, MORN, 69), dot(300, 48, 20, '#fff6da'), dot(300, 48, 32, EMBER[0], 0.25), box(-4, 80, W + 8, 30, '#7fb3c4'), f('M-4 98Q60 78 130 92T260 88T364 94V206H-4Z', '#a9c6a6'), f('M-4 122Q80 104 180 118T364 112V206H-4Z', LEAF[0]), f('M-4 152Q120 134 240 150T364 146V206H-4Z', LEAF[1]), f('M-4 182Q160 168 364 182V206H-4Z', LEAF[2]), l('M170 206Q210 182 168 164T214 132T190 112T226 96', '#ecdcae', 5), Array.from({ length: 26 }, (_, i) => { const R = rng(i + 3); R(); const y = 100 + R() * 80, s = 0.35 + ((y - 90) / 90) * 0.6; return at(8 + R() * 344, y, s, box(-8, -9, 16, 9, BONE[0]) + f('M-11 -8L0 -18L11 -8Z', [RED[0], EMBER[1], BLUE[0], '#8a5a86', WOOD[0]][i % 5]) + box(-2, -6, 4, 6, WOOD[2])); }).join('')) }] },
      { id: '52-home', title: 'What he did with the crowns', page: [
        { cap: 'They put them all in a wheelbarrow. The goose kept hers. Nobody felt that they could ask.', draw: () => wide(downs(W, H, 71), pile(128, 150, 24, 5, 1.15), barrow(130, 190, 1.35), row52(3, 4, 186, 1.3, 206, 300, { hat: '' }), king(48, 190, 1.55, { hat: '', arm: [22, -26] }), at(332, 190, 1.1, f('M-18 0Q-26 -18 -8 -20Q8 -20 10 -10L12 -34Q12 -42 19 -40L27 -36L19 -33L17 -4Q12 0 6 0Z', '#fbf7ec') + f('M19 -39L28 -36L19 -33Z', EMBER[1]) + dot(18, -37, 1.2, INK) + l('M-4 0V7M4 0V7', EMBER[1], 2.400) + f('M10 -41L9 -50L13 -46L16 -52L19 -46L23 -50L22 -41Z', GOLD[0]), ' scale(-1 1)')) },
        { half: 1, cap: 'Margit had it out by teatime. It said, underneath, "FINE".', draw: () => half(box(0, 0, h2, H, WOOD[1]), at(86, 100, 1, box(-62, -78, 130, 164, K) + box(-66, -82, 130, 164, '#efe8d6') + serif('THE MORROW', -1, -64, 11, INK, ' font-weight="700" letter-spacing="1.500"') + box(-58, -58, 114, 1.4, INK) + ['HIGH QUEEN', 'LOSES'].map((t, i) => serif(t, -1, -34 + i * 24, 18.500, INK, ' font-weight="700"')).join('') + serif('Correction, 300 years late', -1, 10, 9.5, INK, ' font-style="italic"') + Array.from({ length: 8 }, (_, i) => box(-58, 20 + i * 7, i === 7 ? 30 : 52, 2, '#9d9686') + box(4, 20 + i * 7, i === 7 ? 20 : 52, 2, '#9d9686')).join('') + serif('FINE', 40, 80, 12, RED[0], ' font-weight="700"'), ' rotate(-3)')) },
        { half: 1, cap: 'Florian slept until the Thursday. It came up without him, three times. He\'s having it framed.', draw: () => half(bands(h2, H, MORN, 73), face({ ...who(47), head: undefined, eyes: 'closed' }, 8, 32, 156), serif('z', 138, 60, 26, BLUE[1], ' font-style="italic"') + serif('z', 152, 40, 18, BLUE[1], ' font-style="italic"')) },
        { half: 1, say: 'And ANOTHER thing.', who: 'Harald', draw: () => half(downs(h2, H, 74), face({ ...who(49), head: undefined }, 8, 32, 156)) },
        { half: 1, cap: 'Lucan put all the shells back in the sea. It was very noisy. Then it was just the sea.', draw: () => half(bands(h2, 90, MORN, 75), box(0, 84, h2, 120, '#7fb3c4'), box(0, 120, h2, 84, '#5f97ad'), l('M10 104q10 -6 20 0t20 0M96 96q10 -6 20 0t20 0M50 138q10 -6 20 0t20 0', '#e8f3f2', 2), scatter(40, 104, 110, 40, 9, 76, (R, i) => f('M-9 2Q-11 -8 0 -9Q9 -8 14 0Q6 7 -4 6Z', i % 2 ? '#f8dfcb' : '#e6b09c')), man(34, 194, 1.7, { skin: '#6b4430', hair: '#6b4430', beard: '#efeae0', c: [BONE[0], BONE[1]], dress: 1, arm: [22, -42] })) },
        { cap: 'Bram walked home. It took him most of the summer. He\'d got a ladder on his shoulder, and nobody stopped him, and wherever he went, somebody gave him lunch.', draw: () => wide(bands(W, H, ['#6b5a86', '#d98a72', '#ffd9a0'], 77), dot(286, 92, 26, '#fff0c4'), dot(286, 92, 40, EMBER[0], 0.24), f('M-4 116Q90 88 200 108T364 100V206H-4Z', '#8c7a8c'), f('M-4 146Q120 122 240 142T364 134V206H-4Z', '#6d6a6e'), f('M-4 176Q160 158 364 174V206H-4Z', '#4d5552'), at(128, 178, 1.55, l('M-52 -46L46 -30M-52 -36L46 -20', WOOD[0], 3) + [0, 1, 2, 3, 4, 5].map((i) => l(`M${-44 + i * 16} ${-45 + i * 2.6}V${-35 + i * 2.6}`, WOOD[0], 2.4)).join('') + plain(0, 0, 1, { arm: [10, -36] })), at(226, 172, 0.7, f('M-24 0Q-30 -20 -12 -22H12Q18 -34 28 -30L36 -24L30 -18L22 -16Q20 -6 20 0Z', '#a5704c') + l('M-18 0V8M-10 0V8M10 0V8M17 0V8M-22 -16Q-34 -22 -32 -34', '#a5704c', 5))) },
        { half: 1, cap: 'The big stone pawn was still there, in the square. Somebody had tried to cut the words off it, once. He did it with a toothbrush. You could read it, if you knew.', draw: () => half(downs(h2, H, 78), at(100, 190, 3.6, stonePawn()), scatter(62, 178, 80, 14, 12, 79, (R, i) => dot(0, 0, 3, [RED[0], '#fff6da', EMBER[1], BLUE[0]][i % 4])), plain(40, 192, 1.45, { arm: [22, -22] })) },
        { half: 1, say: 'WAT ASHLAR. ROOFS. HE WON.', who: 'The stone', draw: () => half(stoneText([['WAT', 52, 26], ['ASHLAR', 82, 26], ['ROOFS', 114, 17], ['HE WON', 148, 24]])) },
        { half: 1, say: 'You took your time.', who: 'Hesper', draw: () => half(downs(h2, H, 80), face(ALL[50], 8, 32, 156)) },
        { half: 1, say: 'I went the long way round.', who: 'Bram', draw: () => half(downs(h2, H, 81), bust(0, 'cool', 8, 30, 156)) },
        { cap: 'It was a small house. It had a very good roof. He\'d been back for a week when somebody knocked.', draw: () => wide(bands(W, H, ['#4d6b86', '#a9c0b6', '#f3e3b0'], 82), hill(W, H, 122, 26, '#8fae86', 6), hill(W, H, 158, 12, LEAF[1], 9), home(3, 236, 178, 3.1), free(112, 190, 1.4, { arm: [18, -34] }), at(84, 190, 1, box(-12, -16, 24, 16, WOOD[0]) + l('M-5 -16V-21H5V-16', WOOD[1], 2.4)), seat52(58, 192, 0.66)) },
        { half: 1, say: 'I\'ve seen eleven hills. Do you play?', who: 'Aldith', draw: () => half(downs(h2, H, 83), face(OUT, 8, 32, 156)) },
        { half: 1, say: 'A bit.', who: 'Bram', draw: () => half(downs(h2, H, 84), bust(0, 'idle', 8, 30, 156)) },
        { cap: 'She\'d brought her own chair. They played until they couldn\'t see the board, and neither of them wrote any of it down. He always finishes his. She won.', draw: () => wide(bands(W, H, ['#3c3a60', '#b5667a', '#ffc58a'], 85), dot(180, 104, 28, '#fff0c4'), dot(180, 104, 44, EMBER[0], 0.2), f('M-4 126Q90 98 190 118T364 108V206H-4Z', '#7d5f7a'), f('M-4 164Q160 146 364 162V206H-4Z', '#4f4a5c'), home(3, 312, 160, 1.5), at(38, 168, 1.1, stonePawn()), seat52(116, 190, 1.1), free(120, 160, 1.4, { sit: 1, dress: 0, arm: [20, -22], legs: BLUE[1] }), table52(180, 192, 1.02, { candle: 0 }), seat52(244, 190, 1.1, { flip: 1 }), plain(240, 160, 1.4, { sit: 1, flip: 1, arm: [18, -18] })) }] },
    ],
    shut: [
      { id: '52-shut', title: 'Quarter past nine', page: [
        { cap: 'He put it back in his coat. Nobody said anything. Somebody breathed out, and somebody else didn\'t.', draw: () => wide(hall52(W, 91), row52(0, 13, 128, 0.94, 12, 348), clock(180, 34, 20), seat52(92, 190, 1.25), ald(96, 156, 1.55, { sit: 1, dress: 0, arm: [16, -14] }), table52(180, 192, 1.2), seat52(268, 190, 1.25, { flip: 1 }), king(226, 194, 1.5, { flip: 1, arm: [4, -26] })) },
        { half: 1, say: 'That\'s all right. Would you mind shutting the door? There\'s a draught.', who: 'Queen Aldith', draw: () => half(hall52(h2, 92), face(ALDITH, 8, 32, 156)) },
        { half: 1, cap: 'She turned her face to the front again. She sat up. You\'d hardly have known that she\'d looked.', draw: () => half(hall52(h2, 93), face({ ...ALDITH, eyes: 'closed' }, 8, 32, 156)) },
        { cap: 'He was a good king. Everybody says so. He did the roads, and he did the drains, and he remembered people\'s names. He had fifty-two crowns, and somebody to dust them. They hung his picture at the very end of the gallery, where there\'d been a gap.', draw: () => wide(box(0, 0, W, H, '#5a3340'), box(0, 160, W, 44, WOOD[2]), box(120, 14, 122, 142, GOLD[1]), box(126, 20, 110, 130, GOLD[0]), box(132, 26, 98, 118, '#2d3a4a'), `<svg x="132" y="26" width="98" height="118" viewBox="0 0 98 118">${bust(11, 'idle', 2, 12, 94)}</svg>`, [[20, 40, 66, 82], [274, 40, 66, 82]].map(([x, y, w, h], i) => box(x, y, w, h, GOLD[1]) + box(x + 5, y + 5, w - 10, h - 10, ['#3f5a4c', '#4a3d5c'][i]) + `<svg x="${x + 5}" y="${y + 5}" width="${w - 10}" height="${h - 10}" viewBox="0 0 56 72">${face(who([45, 40][i]), 0, 8, 56)}</svg>`).join('')) },
        { half: 1, say: 'Is it always this quiet?', who: 'High King Bram', draw: () => half(box(0, 0, h2, H, '#5a3340'), glow(130, 60, 80, GOLD[0], 0.14), bust(11, 'think', 8, 30, 156)) },
        { half: 1, say: 'I haven\'t rubbed it out. I thought that you\'d want to know.', who: 'Queen Astrid', draw: () => half(bands(h2, H, ['#5f7078', '#a5b1b0', '#dfe3de'], 95), white(h2, 150, 3), face(who(50), 8, 32, 156)) },
        { cap: 'It was in the autumn. There was a bit of the coast gone, up at the top. It was only a small bit. It was very white, where it had been, and you couldn\'t hear anything in it.', draw: () => wide(bands(W, H, ['#5f7078', '#a5b1b0', '#dfe3de'], 96), box(-4, 104, 200, 100, '#5f8b98'), f('M-4 206V150Q60 128 130 140L176 206Z', '#8a9a78'), f('M150 206L166 160L160 118L182 84L176 40L204 -4H364V206Z', '#eef0ee', 0.96), f('M190 206L206 150L198 100L226 60L222 20L240 -4H364V206Z', '#ffffff', 0.9), king(74, 176, 1.5), champ(48, 116, 178, 1.4, { arm: [22, -34] })) },
        { half: 1, cap: 'It leaked, that winter, just over the bed. He went up and did it himself, in the dark, so that nobody would see. He\'d forgotten how nice it was up there.', draw: () => half(bands(h2, H, ['#101a2c', '#22344c', '#46607a'], 97), dot(136, 40, 14, '#eff4f0'), f('M-4 206V132L86 84L176 132V206Z', '#8f713f'), f('M86 84L176 132V206H100Z', '#6b532e'), scatter(0, 130, h2, 70, 26, 98, () => l('M0 0L-3 14', '#b39257', 1.8, 0.7)), at(78, 92, 1, king(0, 4, 1.35, { sit: 1, arm: [18, -14] }))) },
        { half: 1, cap: 'It\'s still there. It\'s in the drawer by his bed. Some nights he gets it out, and holds it up to the candle, and he puts it back. It\'s got your name on it, if you like.', draw: () => half(box(0, 0, h2, H, COAL[3]), glow(130, 50, 80, EMBER[0], 0.24), box(10, 96, 152, 100, WOOD[1]), box(16, 118, 140, 62, WOOD[2]), at(84, 144, 0.86, envelope(), ' rotate(-5)'), box(10, 92, 152, 8, WOOD[0]), box(6, 176, 160, 28, WOOD[0]), dot(86, 190, 5, GOLD[0]), at(136, 92, 1.1, box(-4, -26, 8, 26, BONE[1]) + f('M0 -44Q7 -33 0 -26Q-7 -33 0 -44Z', EMBER[0]))) }] },
    ],
  };
};
const row52 = (from, n, y, s, x0, x1, o = {}) => Array.from({ length: n }, (_, i) => champ(from + i, x0 + ((x1 - x0) * i) / (n - 1), y + (i % 2) * 3, s, o)).join('');

const WORLDS = lights('theseat', [['#d9d2cc', '#6b656f'], ['#5a5362', '#2a2632']], [
  ['embers', false, [250, 126, 26, '#f58a3c'], ['#2a2436', '#6a3f48', '#c06a45'], ['#4a4250', '#38323f'], ['#b4acac', '#8f878c', '#6b646e', '#47414d']],
  ['coals', true, [84, 48, 11, '#efe4d8'], ['#0c0a14', '#1c1826', '#3f2836'], ['#2a2533', '#1f1b27'], ['#6d6670', '#544d59', '#3f3945', '#2a2630']],
  ['smoke', false, [180, 64, 18, '#f3dcc4'], ['#6f6a78', '#a79fa3', '#ddcdbd'], ['#8d8690', '#6f6873'], ['#dcd6d1', '#b9b1b1', '#918a91', '#635d69']],
  ['quarter', true, [292, 56, 13, '#fff0d4'], ['#141a30', '#2f3450', '#6b566a'], ['#3a3a52', '#2b2b40'], ['#8a8594', '#696476', '#4d495c', '#343142']],
  ['last', false, [180, 116, 34, '#ffd08a'], ['#3f3a5c', '#b06368', '#ffc083'], ['#6f5868', '#54445a'], ['#d8c4bd', '#ab969a', '#7d6d7c', '#4f465a']],
]);
const vent = `<path d="M-19 0Q-13 -13 -6 -17H6Q13 -13 19 0Z" fill="#34303d"/><path d="M6 -17Q13 -13 19 0H6Q8 -9 3 -17Z" fill="#221f2b"/><ellipse cx="0" cy="-17" rx="6.500" ry="2.200" fill="#f58a3c"/><path d="M-3 -16L-6 -8L-3 0" stroke="#c8472b" stroke-width="1.700" fill="none"/><circle cx="-2" cy="-24" r="1.500" fill="#ffd38a"/><circle cx="3" cy="-31" r="1.200" fill="#f58a3c"/><circle cx="-3" cy="-38" r=".9" fill="#ffd38a"/>`;
const squares = `<path d="M-16 -2L-2 -9L14 -4L0 4Z" fill="#14121b"/><path d="M-9 -5.500L-2 -9L6 -6.500L-1 -3Z" fill="#f6f0e4"/><path d="M-1 -3L7 0L0 4L-8 1Z" fill="#f6f0e4"/><path d="M-16 -2L0 4V7L-16 1ZM0 4L14 -4V-1L0 7Z" fill="#6b656f"/>`;
const pawnrock = `<path d="M-11 0H11L8 -5L5 -16H-5L-8 -5Z" fill="#cbc4c1"/><path d="M2 0H11L8 -5L5 -16H1Q3 -8 2 0Z" fill="#6b656f"/><circle cx="0" cy="-22" r="8" fill="#ece7e2"/><path d="M2 -29.700A8 8 0 0 1 2 -14.300Q6 -22 2 -29.700Z" fill="#9d969a"/><path d="M-7 -17H7V-14H-7Z" fill="#ece7e2"/><path d="M-5 -26L1 -20L-1 -15" stroke="#4a4553" stroke-width="1.100" fill="none"/>`;
const chairp = `<path d="M-10 0V-33H-6V-16H8V0H5V-12H-6V0Z" fill="#5f4431"/><path d="M-12 -32Q-8 -39 -4 -32Z" fill="#e4bd62"/><path d="M-6 -16H8V-12H-6Z" fill="#8a6547"/>`;
const column = `<path d="M-8 0V-34L-4 -38L2 -33L8 -36V0Z" fill="#4a4553"/><path d="M3 0V-33.500L8 -36V0Z" fill="#221f2b"/><path d="M-11 0H11V-4H-11Z" fill="#34303d"/><path d="M-4 -30V-6M0 -28V-6" stroke="#34303d" stroke-width="1.600"/>`;
const candp = `<path d="M-13 0Q-9 -5 -6 -4V-15H0V-9H5V-5Q11 -5 13 0Z" fill="#f6f0e4"/><path d="M-2 -15H0V-9H5V-5Q11 -5 13 0H2Q4 -6 -2 -9Z" fill="#d9cfbd"/><path d="M-3 -23Q1 -18 -3 -15Q-7 -18 -3 -23ZM2.500 -16Q5.500 -12 2.500 -9Q-.5 -12 2.500 -16Z" fill="#ffd38a"/>`;
const PROPS = [[prop(20, vent), 22, 40, 8], [prop(16, squares), 18, 12, 9], [prop(11, pawnrock), 14, 32, 6], [prop(11, column), 13, 40, 6], [prop(10, chairp), 13, 40, 4], [prop(13, candp, 1), 15, 25, 5]];
const HORIZON = 'M-10 230V170L46 158L96 132L142 92L166 58L182 66L198 63L212 54L240 96L286 134L344 156L410 168V240H-10Z';
const beyond = (a, b) => `<path d="M166 58L182 66L198 63L212 54L206 72L186 80Z" fill="#f58a3c"/><path d="M188 78L180 98L194 114L186 142M180 98L160 120L154 148M194 114L218 134L224 152" stroke="#c8472b" stroke-width="3" fill="none" opacity=".85"/><path d="M212 54L240 96L286 134L344 156L410 168V200H250L224 120Z" fill="#14121b" opacity=".25"/><path d="M174 58Q160 36 180 22Q200 8 190 -8Q222 6 210 26Q196 40 204 58Z" fill="${b}" opacity=".35"/>${[[176, 44], [196, 30], [186, 12], [206, 46], [168, 28], [214, 18], [192, 50]].map(([x, y], i) => `<circle cx="${x}" cy="${y}" r="${1 + (i % 3) * 0.5}" fill="#ffd38a"/>`).join('')}<path d="M30 164V148H40V164ZM352 166V148H364V166Z" fill="${b}"/><path d="M33 152h3v4h-3ZM356 152h3v4h-3Z" fill="#ffd38a"/>`;
const PLACES = places(`
Upwards | You keep wanting to look down.
A Queue You Know | They've saved you a place at the front. It's a bit late for that.
Early | He's been here since three. He brought a flask.
Whose Side? | They've had a vote. It was twenty-five all, and one for lunch.
Warm Stone | It's lovely. You mustn't sit on it for long.
Vent | It's just the mountain, breathing out.
First Champion | She sent a card beforehand.
Second Champion | He says that his mother says hello.
Your Left | You're still dropping it.
In the Knee | He's ever so proud. You limp a bit more when he's looking.
Lunch, for Fifty-Two | Somebody's brought an egg for everybody. Somebody's brought a pig.
A Draw | He's told it six times. You've got taller.
Sandwich with a Bite Out | It was like that.
The Usual Goose | She came on her own. She's got her own chair.
Black Square | It's cold.
White Square | It's warm. They swap.
The Last Gate | It's got two handles, and they both say "You first".
A Dent in the Cushion | It took forty-one years.
Your Turn | She'd been six for a week.
Don't Touch the Table | You weren't.
What She's Meant to Say | It's come back to her. It's "Go away".
The Empty Chair | There's a nail loose. You could just do it while you're here.
It Says Quarter Past | It was yesterday, as well.
The Side That It Doesn't Tick On | It doesn't tick on the other side, either.
Hole in the Roof | It wants a bit of lead round that.
Half the Cheese | She'd never had it warm.
Above the Elbow | That's cheating. She laughed.
Tuesday Again | She's asked to hear about the dog.
What Rain's Like | You did it on the table, with your fingers. She held out her hand.
Twenty-Six | She's never been late for anything.
One Whole Hill | You'd forgotten that people might want one.
Keys | They're for the other doors. There aren't any other doors.
"Other Side, Sir" | He's been waiting for sixty years to say it.
High King | It doesn't fit under the lintel.
Fifty-One Crowns | You've been using one for biscuits.
A Bit of Mud | It's from home.
In Her Ear | It was the only thing that she'd left her.
One Bit of Straw | It's off your own bed.
Turned Over | You'd had it for fifty-one countries. You might have looked.
Whoever Does the Roof | Well.
The Last Champion | They've sent all of them.
Not Looking at Their Feet | It's harder than it sounds.
Along the Wall | There were fifty-one of them the last time. They all went home.
First Time in Three Hundred Years | She's looking. Give her a minute.
Why Didn't Anybody Say? | Nobody'd asked them.
A Man with a Ladder | It's a good ladder.
Rings | You can't feel the straw with them on.
Held Up to the Candle | You can nearly read it.
Everybody Waiting | They're not going to tell you.
The Seat Itself | It's your move.`);

const grd = (skin) => f('M-15 -28L-13 -72Q0 -81 13 -72L17 -24Q0 -18 -16 -24Z', BONE[0]) + f('M1 -78Q11 -76 13 -72L17 -24Q8 -20 1 -20Z', COAL[2]) + dot(2, -88, 10.5, skin) + dot(8, -89, 1.5, INK) + f('M-9 -90Q-10 -104 2 -105Q14 -104 13 -90Q2 -96 -9 -90Z', COAL[1]) + f('M-7 -101L-9 -112L-3 -106L2 -115L7 -106L13 -112L11 -101Z', GOLD[0]);
const WAR = {
  army: {
    foot: { gait: 'march', body: l('M-8 -10L-2 -128', WOOD[1], 3.6) + f('M-7 -126H3V-140Q-2 -146 -7 -140Z', BONE[1]) + f('M-2 -156Q5 -146 -2 -141Q-9 -146 -2 -156Z', EMBER[0]) + grd('#d9a882') + l('M12 -64L25 -52', COAL[1], 7) + dot(26, -51, 4.2, '#d9a882') + f('M16 -66H44V-36H16Z', INK) + f('M16 -66H30V-51H16ZM30 -51H44V-36H30Z', BONE[0]), legs: [[-9, -26, 26, 8, BONE[2]], [6, -26, 26, 8, COAL[3]]] },
    flag: (s) => l('M0 0V-150', WOOD[2], 3.4) + f(`M0 -150Q14 ${-154 - s * 2} 28 ${-150 + s * 2}V${-100 + s * 2}Q14 ${-104 - s * 2} 0 -100Z`, COAL[3]) + f(`M28 ${-150 + s * 2}Q42 ${-146 + s * 4} 56 ${-150 + s * 4}V${-100 + s * 4}Q42 ${-96 + s * 4} 28 ${-100 + s * 2}Z`, BONE[0]), dust: '#cbc4c1' },
  guests: 1, // the ranks are everybody else's champions, eight lands at a time (warfield.js, battlefield.js)
  stone: ({ pawn, box, ball, M, V, pole }) => [pawn(), box(0.06, 0.95, 0.4, M(-0.24, 0.86, 0), 0), box(0.075, 0.08, 0.48, M(-0.24, 1.36, 0), 1), ball(0.05, -0.24, 1.44, 0, 3), box(0.4, 0.06, 0.42, M(-0.03, 0.42, 0), 1), ...[0.19, -0.19].flatMap((z) => [box(0.05, 0.42, 0.05, M(0.15, 0.21, z), 0), box(0.34, 0.04, 0.05, M(-0.06, 0.66, z), 1)]), pole(V(0.12, 0.1, 0.36), V(0.12, 1.5, 0.36), 0.02), pole(V(0.12, 1.5, 0.36), V(0.12, 1.68, 0.36), 0.045, 0.045, 1), ball(0.05, 0.12, 1.75, 0.36, 3, V(0.7, 1.5, 0.7))],
  mat: [[0.05, 0.046, 0.056], [0.25, 0.225, 0.25], [1, 0.42, 0.13], [0.086, 0.062, 0.072], 0.55], best: 'pqk',
  lines: ['It\'s everybody, sir. All of them. They\'ve brought sandwiches.', 'That\'s the one with the plums. That\'s the one with the goose. THAT\'S the goose.', 'They\'re letting us win. No, they\'re not. Ow.', 'Queen Valda\'s put them in order of height. King Pascoe\'s taking bets on it.', 'He said "Sorry," sir, and then he hit me with a pillow on a stick.', 'We can see them all perfectly. They\'re lit from underneath.', 'Harris has had his picture done. He\'s asked them to wait till it\'s dry.', 'There\'s a lad of nine on the left flank. The left flank\'s in trouble.', 'We\'ve met this lot. We\'ve met THAT lot. It\'s like a wedding.', 'I got an ember in my eye. It went in upwards.', 'Venn\'s surrendered to a lady from the Dales. He\'s done it twice.', 'They can\'t agree what to shout, sir. There are fifty-one different ones, and a honk.', 'They\'ve stopped to sing "Happy Birthday". It was TUESDAY. They\'re all very embarrassed.', 'It\'s the clever ones today. They\'ve got a chart. It\'s of us.', 'The floor\'s in squares. I\'ve been told that I can only go diagonally.', 'It\'s gone very quiet. King Harald\'s stopped talking.', 'They\'re not smiling, sir. I think that they\'d like you to be sure.', 'That\'s the last gate but one. There\'s somebody sitting in there. She\'s got her back to us.', 'They\'ve all come out. They\'ve got their crowns on straight. They look like a street party in the rain.', 'It\'s the room, sir. We\'ll wait out here. Take your time.'],
};
const AIR = { n: 56, tones: ['#ffd38a', '#f58a3c', '#cbc4c1'], born(p, w, h, first, rnd) { p.w = w; p.h = h; p.x = rnd(0, 1) * w; p.top = rnd(-0.05, 0.4) * h; p.from = rnd(0.55, 1.05) * h; p.y = first ? p.top + rnd(0, 1) * (p.from - p.top) : p.from; p.a = rnd(0, 6); p.b = rnd(0.8, 2); p.v = rnd(12, 34); p.ash = rnd(0, 1) < 0.2; p.sz = p.ash ? rnd(1.2, 2.6) : rnd(0.8, 2.3); p.life = 1e9; }, move(p, dt, wind, u) { p.a += dt * p.b; p.y -= p.v * u * dt; p.x += (Math.sin(p.a) * 9 + wind * 6) * u * dt; if (p.y < p.top) { p.y = p.from; p.x = Math.random() * p.w; } }, draw(g, p, u) { const q = (p.y - p.top) / Math.max(1, p.from - p.top), a = Math.min(1, q * 2.4, (1 - q) * 7); if (a <= 0.02) return; const r = p.sz * u * p.z; if (p.ash) { g.globalAlpha = a * 0.55; g.fillStyle = '#cbc4c1'; g.fillRect(p.x - r, p.y - r * 0.4, r * 2, r * 0.8); return; } g.globalAlpha = a * 0.2; g.fillStyle = '#f58a3c'; g.beginPath(); g.arc(p.x, p.y, r * 3.2, 0, 6.3); g.fill(); g.globalAlpha = a * (0.75 + 0.25 * Math.sin(p.a * 5)); g.fillStyle = q > 0.5 ? '#ffd38a' : '#f58a3c'; g.beginPath(); g.arc(p.x, p.y, r, 0, 6.3); g.fill(); } }; // embers, going the wrong way
const call = (tone, k) => { [0, 1.6].forEach((d) => tone({ freq: 46, dur: 2.6, type: 'sine', gain: 0.05, delay: d, slide: 0.8 })); tone({ freq: 110, dur: 2.8, noise: true, gain: 0.03, delay: 0.3, slide: 0.6 }); const R = rng(52); R(); for (let i = 0; i < 12; i++) tone({ freq: 2600 + R() * 2200, dur: 0.02 + R() * 0.03, noise: true, gain: 0.012 + R() * 0.014, delay: 0.6 + R() * 3 }); tone({ freq: 210, dur: 0.5, type: 'sawtooth', gain: 0.01, delay: 4.2, slide: 1.35 }); tone({ freq: 270, dur: 0.3, type: 'sawtooth', gain: 0.007, delay: 4.75, slide: 0.75 }); if (k > 0.95) tone({ freq: 1900, dur: 0.05, type: 'square', gain: 0.02, delay: 7 }); }; // the mountain, some embers, a chair creaking; and the place where a clock ought to be
const LAND = { name: 'The Seat', queen: 'Queen Aldith the Eleventh, the Player', worlds: WORLDS, places: PLACES, seat: theChair, seatW: 116, home: 'The Chair', kind: 'theseat', props: PROPS, horizon: HORIZON, beyond, war: WAR, air: AIR, call, ends: ENDS };

return { LAND, STORY: THESEAT };
})();

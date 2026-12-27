// Quest gear: shapes that only exist as rewards, the glow around them, and the picture of one item in its ring.
// Drawn in the same space as Bram's own clothes (hero.js), so everything fits over them.
import { HEADS, CHESTS, FEET, CAPES, WEAPONS, SHIELDS, setLight } from './hero.js';

const INK = '#17191e';
const f = (d, c, o) => `<path d="${d}" fill="${c}"${o ? ` opacity="${o}"` : ''}/>`;
const l = (d, c, w = 2, x = '') => `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" ${x}/>`;
const dot = (x, y, r, c, o) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"${o ? ` opacity="${o}"` : ''}/>`;
const both = (m) => `${m}<g transform="translate(160 0) scale(-1 1)">${m}</g>`;
const twin = (m) => `${m}<g transform="scale(-1 1)">${m}</g>`;
const live = (cls, m) => `<g class="g-${cls}">${m}</g>`;
const spin = (n, m, r0 = 0) => Array.from({ length: n }, (_, i) => `<g transform="rotate(${r0 + (i * 360) / n})">${m}</g>`).join('');

// a flame licking upward around x, y
const flame = (x, y, s, c) => f(`M${x} ${y}C${x - 13 * s} ${y - 6 * s} ${x - 11 * s} ${y - 20 * s} ${x - 3 * s} ${y - 28 * s}C${x - 3 * s} ${y - 20 * s} ${x + 2 * s} ${y - 20 * s} ${x + 1 * s} ${y - 40 * s}C${x + 11 * s} ${y - 28 * s} ${x + 15 * s} ${y - 8 * s} ${x} ${y}Z`, c);

Object.assign(HEADS, {
  veil: ([a, b], t) => f('M22 48 Q18 120 40 150 Q80 164 120 150 Q142 120 138 48Z', t[0], 0.42) + l('M34 60 Q32 110 46 146 M56 58 V150 M80 56 V154 M104 58 V150 M126 60 Q128 110 114 146 M26 84 Q80 96 134 84 M28 112 Q80 124 132 112', t[1], 1.1, 'opacity=".55"') + HEADS.straw([a, b]),
  sack: ([a, b], t) => f('M40 44 Q42 0 82 0 Q122 4 122 50 L126 118 Q104 142 78 140 Q46 140 34 116Z', a) + f('M86 0 Q122 4 122 50 L126 118 Q108 140 88 140 Q104 90 98 40 Q96 12 86 0Z', b) + f('M50 60 L70 68 L52 76ZM110 58 L90 68 L108 76Z', INK) + l('M56 100 Q80 114 106 98', INK, 3) + l('M62 96 l3 12 M74 100 l1 12 M88 100 l-1 12 M99 96 l-3 11', INK, 2) + f('M46 14 L30 -18 L58 -4 L66 -30 L80 -4 L102 -26 L104 0 L130 -10 L118 22 Q84 0 46 14Z', t[0]) + l('M34 118 Q80 142 126 118', t[1], 6),
  marsh: ([a, b], t) => HEADS.hood([a, b]) + live('wisp', dot(26, 14, 13, t[0], 0.3) + dot(26, 14, 6, t[0]) + dot(140, 34, 10, t[0], 0.3) + dot(140, 34, 4.5, t[0]) + dot(118, -12, 8, t[0], 0.3) + dot(118, -12, 3.6, t[0])) + l('M34 58 q-10 8 -4 20 M128 74 q10 8 2 22', t[1], 2.4),
  rebel: ([a, b], t) => HEADS.hood([a, b]) + f('M96 -2 Q120 -30 152 -20 Q138 -14 142 -2 Q126 -10 112 12Z', a) + l('M44 118 L56 128 L104 128 L116 118', t[0], 4),
  wolf: ([a, b], t) => f('M26 150 Q10 60 40 24 L34 -20 L60 2 Q80 -8 100 2 L126 -20 L120 24 Q150 60 134 150 L118 128 Q124 70 108 48 Q80 32 52 48 Q36 70 42 128Z', a) + f('M100 2 L126 -20 L120 24 Q150 60 134 150 L118 128 Q124 70 108 48 Q96 40 84 39 L82 -4Z', b) + f('M40 -6 L54 5 L44 14ZM120 -6 L106 5 L116 14Z', '#5b4a4a') + f('M62 20 Q80 6 98 20 L92 44 L80 54 L68 44Z', a) + f('M72 42 H88 L80 52Z', INK) + f('M52 20 L66 25 L56 29ZM108 20 L94 25 L104 29Z', t[0]) + f('M58 48 L62 62 L67 47ZM102 48 L98 62 L93 47Z', '#f4efe4') + l('M22 110 l-8 8 M24 130 l-9 8 M138 110 l8 8 M136 130 l9 8', b, 4),
  mask: ([a, b], t) => f('M46 66 Q44 34 80 32 Q116 34 114 66 L112 84 Q98 92 88 80 L80 74 L72 80 Q62 92 48 84Z', a) + f('M80 32 Q116 34 114 66 L112 84 Q98 92 88 80 L80 74Z', b) + f('M54 66 Q64 57 74 67 Q64 75 54 66ZM106 66 Q96 57 86 67 Q96 75 106 66Z', INK) + l('M50 48 Q64 40 76 50 M110 48 Q96 40 84 50', t[0], 2.6) + f('M80 34 L72 6 L80 -18 L88 6Z', t[0]) + f('M60 34 L46 10 L48 -8 L66 14ZM100 34 L114 10 L112 -8 L94 14Z', t[1]),
  antlers: ([a, b], t) => both(l('M52 20 Q34 -4 38 -40 Q40 -62 26 -82 M38 -36 Q18 -40 10 -64 M37 -14 Q16 -12 2 -30 M37 -58 Q50 -70 50 -92', b, 11) + l('M51 19 Q33 -4 37 -40 Q39 -62 25 -82 M37 -36 Q17 -40 9 -64 M36 -14 Q15 -12 1 -30 M36 -58 Q49 -70 49 -92', a, 6.5)) + HEADS.helm(['#6e5b40', '#4b3d2b'], [a, b]) + live('wisp', [[25, -86], [9, -68], [1, -34], [49, -96], [135, -86], [151, -68], [159, -34], [111, -96]].map(([x, y]) => dot(x, y, 9, t[0], 0.35) + dot(x, y, 4, t[0])).join('')) + f('M80 24 L88 38 L80 54 L72 38Z', t[0]) + f('M80 24 L80 54 L72 38Z', '#fff', 0.5) + l('M50 60 q-12 14 -8 34 M110 60 q12 14 8 34', '#6f9a55', 4) + f('M40 74 q-10 -2 -12 8 q10 2 12 -8ZM46 92 q-11 0 -11 10 q10 0 11 -10ZM120 74 q10 -2 12 8 q-10 2 -12 -8ZM114 92 q11 0 11 10 q-10 0 -11 -10Z', '#7fae62'),
  tricorn: ([a, b], t) => f('M46 36 Q50 2 80 0 Q110 2 114 36Z', b) + f('M8 26 Q30 30 48 14 Q80 34 112 14 Q130 30 152 26 Q134 54 80 48 Q26 54 8 26Z', a) + f('M112 14 Q130 30 152 26 Q134 54 84 48 Q104 38 112 14Z', b) + l('M10 27 Q30 31 48 15 Q80 35 112 15 Q130 31 150 27', t[0], 3) + dot(48, 24, 6, t[0]) + f('M50 20 Q40 -10 14 -20 Q18 6 44 26Z', '#e9e2d2'),
});

const base = (a, b, t) => CHESTS.tunic([a, b], t);
const scaleRow = (y, n, c) => Array.from({ length: n }, (_, i) => `M${80 + (i - (n - 1) / 2) * 15 - 8} ${y}q8 20 16 0Z`).join('');
Object.assign(CHESTS, {
  motley: ([a, b], t) => base(a, b, t) + f('M36 200 L58 160 L80 200 L58 240ZM80 200 L102 160 L124 200 L102 240Z', t[0]) + f('M58 160 L80 126 L102 160 L80 200Z', t[1]) + f('M102 160 L124 200 L102 240Z', INK, 0.18) + both(f('M50 122 L22 118 L8 146 L26 140 L30 158 L44 142 L54 156 L62 136Z', t[1]) + dot(8, 148, 5, '#e6bf6c') + dot(30, 160, 5, '#e6bf6c') + dot(54, 158, 5, '#e6bf6c')),
  apron: ([a, b], t) => CHESTS.shirt([a, b], ['#c9a45a', '#4a3526']) + f('M54 146 H106 L116 300 Q80 316 44 300Z', '#6a4632') + f('M90 146 H106 L116 300 Q104 306 90 308Z', '#4b3023') + l('M54 146 Q50 124 58 114 M106 146 Q110 124 102 114', '#4b3023', 5) + live('ember', [[60, 176], [94, 192], [70, 220], [102, 250], [58, 262], [82, 284]].map(([x, y]) => l(`M${x} ${y}l6 5l-3 7l7 5`, t[0], 3) + dot(x, y, 3, t[1])).join('')),
  rust: (c, t) => CHESTS.plate(c, t) + f('M46 160 q14 -8 20 6 q-6 16 -18 10ZM96 208 q18 -4 18 12 q-12 10 -20 0ZM14 138 q12 -6 14 6 q-8 8 -14 -6Z', '#a55b2e', 0.7) + f('M62 206 q10 -6 14 4 q-8 10 -14 -4ZM126 144 q10 -2 10 8 q-10 4 -10 -8Z', '#7d3f20', 0.7) + l('M98 150 L110 168 L104 172 L114 186', INK, 1.8),
  ribs: ([a, b], t) => CHESTS.plate([a, b], t) + live('wisp', f('M50 146 Q80 128 110 146 L104 226 Q80 240 56 226Z', t[0], 0.3)) + f('M77 138 H83 V232 H77Z', '#d9d6c4') + both([150, 168, 186, 204].map((y, i) => l(`M78 ${y} Q${54 + i * 2} ${y - 5} ${50 + i * 2} ${y + 14}`, '#d9d6c4', 5.5)).join('')) + dot(80, 146, 6, t[0]),
  scale: ([a, b], t) => CHESTS.tunic([b, b], t) + [146, 160, 174, 188, 202, 216, 230].map((y, i) => `<path d="${scaleRow(y, i % 2 ? 5 : 6)}" fill="${i % 2 ? a : b}" stroke="${INK}" stroke-width="1.2"/>`).join('') + both([[34, 134], [22, 148], [12, 164]].map(([x, y]) => f(`M${x - 12} ${y}q12 22 24 0Z`, a) + l(`M${x - 12} ${y}q12 22 24 0`, INK, 1.2)).join('')) + f('M54 116 Q80 132 106 116 L110 132 Q80 148 50 132Z', a) + l('M51 131 Q80 147 109 131', t[0], 3),
  wyrm: ([a, b], t) => CHESTS.scale([a, b], t) + both(f('M44 126 L18 92 L30 118 L2 104 L20 130 L-12 134 L12 146 L-8 166 L26 158Z', a) + f('M44 126 L18 92 L30 118ZM20 130 L-12 134 L12 146Z', b)) + live('ember', [[66, 156], [94, 170], [72, 186], [90, 200], [66, 216], [82, 228]].map(([x, y]) => f(`M${x - 7} ${y}q7 17 14 0Z`, t[0])).join('')) + both(f('M42 262 L30 330 L46 316 L52 340 L62 314 L74 330 L77 262Z', a) + l('M40 282 q8 10 16 0 q8 10 16 0 M38 300 q8 10 16 0 q8 10 16 0', INK, 1.2)) + f('M80 114 L92 134 L80 154 L68 134Z', t[0]) + f('M80 114 V154 L68 134Z', '#fff', 0.45),
  heart: ([a, b], t) => CHESTS.plate([a, b], ['#59606c', '#3a3f49']) + f('M52 150 Q80 138 108 150 L102 218 Q80 236 58 218Z', '#0b0d11') + live('heart', dot(80, 184, 30, t[0], 0.25) + f('M80 210 C56 192 58 168 70 166 Q78 166 80 175 Q82 166 90 166 C102 168 104 192 80 210Z', t[0]) + f('M80 210 C56 192 58 168 70 166 Q66 184 80 210Z', '#fff', 0.35)) + l('M52 150 L64 170 M108 150 L96 170 M58 218 L68 204 M102 218 L92 204 M80 142 V160 M80 212 V228', '#8c95a3', 5) + both(l('M36 160 Q22 190 14 252', t[0], 2.4, 'opacity=".8"') + l('M46 262 L42 306', t[0], 2.4, 'opacity=".8"')),
  mourning: ([a, b], t) => CHESTS.robe([a, b], [b, b]) + both(l('M44 150 q8 12 0 24 q-8 12 0 24 q8 12 0 24', t[0], 2)) + [150, 172, 194, 216].map((y) => dot(80, y, 3.4, t[0])).join('') + f('M50 118 L36 92 Q46 104 58 104 L80 128 L102 104 Q114 104 124 92 L110 118 L80 144Z', t[0]) + f('M80 128 L102 104 Q114 104 124 92 L110 118 L80 144Z', t[1]),
});

Object.assign(FEET, {
  waders: ([a, b], t) => FEET.boots([a, b], t) + both(f('M44 344 H78 L77 400 H45Z', t[0]) + l('M44 348 H78', t[1], 5) + l('M52 366 v60 M58 360 v50', '#fff', 1.8, 'opacity=".3"')),
  odd: ([a, b], t) => FEET.boots([a, b], t) + f('M86 330 H114 L111 400 H88Z', '#8a6a48') + l('M88 344 H113 M88 366 H112 M88 388 H111', '#3a2a1e', 3.4) + f('M94 400 H106 L103 466 H97Z', '#a98457') + f('M101 400 H106 L103 466 H101Z', '#6e5033'),
  cleats: ([a, b], t) => FEET.greaves([a, b], t) + both(f('M36 466 l4 12 4 -12ZM48 466 l4 12 4 -12ZM60 466 l4 12 4 -12Z', '#dcecf3') + l('M50 384 L58 398 L50 412 L60 428', '#fff', 2, 'opacity=".7"')),
  quiet: ([a, b], t) => FEET.boots([a, b], t) + both(f('M44 398 L18 380 L28 396 L8 394 L24 406 L10 414 L42 416Z', '#d8dde2') + f('M44 398 L28 396 L24 406 L42 416Z', '#a9b2bb') + l('M44 412 H77 M45 430 H77', t[1], 4)),
  tide: ([a, b], t) => FEET.boots([a, b], t) + live('wave', both(f('M40 402 Q24 392 26 372 Q34 384 44 382 Q38 362 50 350 Q50 368 62 372 Q62 356 74 350 Q70 370 80 388 L77 452 H44Z', t[0], 0.9) + l('M40 402 Q24 392 26 372 M44 382 Q38 362 50 350 M62 372 Q62 356 74 350', '#eafaff', 3))) + f('M22 466 Q50 448 80 464 Q110 448 138 466 Q110 480 80 472 Q50 480 22 466Z', t[0], 0.65),
  smallking: ([a, b], t) => FEET.greaves([a, b], t) + both(f('M46 366 L42 346 L52 356 L61 340 L70 356 L80 346 L77 366Z', t[0]) + f('M61 392 l7 10 -7 10 -7 -10Z', '#4f9fc4')),
  storm: ([a, b], t) => FEET.greaves([a, b], ['#39404f', '#1f2430']) + live('bolt', both(l('M52 372 L64 396 L52 402 L68 440', t[0], 5) + l('M52 372 L64 396 L52 402 L68 440', '#fff', 2) + l('M36 446 L22 434 L26 450 L8 444 M40 466 L24 474 L30 480 L14 488', t[0], 3.4))),
});

Object.assign(CAPES, {
  shawl: ([a, b], t) => CAPES.torn([a, b]) + l('M20 240 L44 236 M16 300 L40 298 M14 350 L36 346 M118 240 L142 246 M122 300 L146 304', t[0], 2.4, 'stroke-dasharray="6 5"'),
  fur: ([a, b], t) => f('M40 116 Q4 134 -8 260 L-22 420 L-10 410 L-4 434 L10 414 L22 440 L36 416 L52 444 L68 418 L84 446 L98 418 L114 440 L126 414 L142 434 L152 410 L166 430 L172 414 L166 260 Q154 134 120 116Z', b) + f('M40 116 Q4 134 -8 260 L-22 420 L-10 410 L-4 434 L10 414 L22 440 L30 240Z', a) + both(l('M6 210 l6 14 M0 260 l6 14 M-4 310 l6 14 M-8 360 l6 14', t[0], 3)),
  curtain: ([a, b], t) => CAPES.long([a, b], t) + both(l('M22 180 Q6 300 4 440 M36 210 Q24 330 24 446', b, 5)) + Array.from({ length: 13 }, (_, i) => l(`M${-8 + i * 14.6} ${450 + Math.sin((i / 12) * 3.14) * 14}v14`, t[0], 5)).join(''),
  map: ([a, b], t) => CAPES.long([a, b], t) + both(l('M24 190 Q2 240 14 290 Q26 340 0 400', t[1], 2.6, 'stroke-dasharray="7 6"') + l('M10 260 l8 -10 8 10 M4 330 l7 -9 7 9 M18 330 l7 -9 7 9', t[1], 2.4)) + l('M136 408 l12 12 M148 408 l-12 12', '#a33c37', 4.4),
  falcon: ([a, b], t) => [0, 1, 2, 3].map((r) => both(Array.from({ length: 4 }, (_, i) => { const x = 40 - i * 13 - r * 3, y = 380 - r * 78 + i * 5; return f(`M${x + 9} ${y - 70}Q${x - 11} ${y - 10} ${x - 5} ${y + 54}Q${x + 15} ${y} ${x + 9} ${y - 70}Z`, (i + r) % 2 ? a : b) + l(`M${x + 6} ${y - 50}L${x - 3} ${y + 40}`, t[0], 1.6); }).join('') + f(`M54 ${370 - r * 78}Q44 ${430 - r * 78} 62 ${440 - r * 78}L80 ${420 - r * 78}V${330 - r * 78}Z`, b))).join('') + f('M46 122 Q14 130 6 170 L154 170 Q146 130 114 122Z', a),
  ash: ([a, b], t) => CAPES.torn([a, b]) + live('ember', l('M10 380 L24 366 L32 392 L46 372 L62 396 L80 376 L96 400 L110 374 L124 390 L134 366 L150 384', t[0], 5) + l('M14 330 L24 300 M142 338 L134 306 M30 350 L36 322', t[1], 3) + [[0, 350], [160, 340], [-8, 300], [168, 290], [6, 260], [154, 246]].map(([x, y]) => dot(x, y, 3.4, t[0])).join('')),
  raven: ([a, b], t) => live('wings', both([0, 1, 2, 3, 4, 5, 6].map((i) => { const A = [[-128, -40], [-146, 14], [-146, 70], [-134, 126], [-112, 180], [-82, 230], [-46, 276]][i]; const dx = A[0] - 40, dy = A[1] - 140, L = Math.hypot(dx, dy), nx = (-dy / L) * 21, ny = (dx / L) * 21; return f(`M46 136Q${40 + dx * 0.55 + nx} ${140 + dy * 0.55 + ny} ${A[0]} ${A[1]}Q${40 + dx * 0.55 - nx} ${140 + dy * 0.55 - ny} 40 156Z`, i % 2 ? a : b) + l(`M44 144L${40 + dx * 0.86} ${140 + dy * 0.86}`, t[0], 1.8, 'opacity=".75"'); }).join('') + f('M56 118Q0 78 -96 -8Q-50 88 40 164Z', a) + l('M52 118Q0 80 -92 -4', t[0], 3.4))) + CAPES.torn([b, INK]),
});

Object.assign(WEAPONS, {
  peel: ([a, b]) => l('M0 176 V-110', b, 7) + l('M-1.5 176 V-110', a, 3.5) + f('M-26 -112 Q-30 -196 0 -200 Q30 -196 26 -112 Q0 -98 -26 -112Z', a) + f('M4 -200 Q30 -196 26 -112 Q14 -106 4 -105Z', b) + l('M-12 -176 Q0 -186 12 -176', '#5b3f2c', 2.4),
  clapper: ([a, b], t) => l('M0 70 V-90', b, 9) + l('M-2 70 V-90', a, 4) + f('M-26 -92 Q-30 -150 0 -168 Q30 -150 26 -92 L34 -82 H-34Z', t[0]) + f('M4 -168 Q30 -150 26 -92 L34 -82 H6Z', t[1]) + dot(0, -74, 9, t[1]) + l('M-24 -104 H24', t[1], 3),
  trident: ([a, b], t) => l('M0 178 V-130', b, 7) + l('M-1.5 178 V-130', a, 3.5) + l('M-24 -166 V-150 Q-24 -128 0 -128 Q24 -128 24 -150 V-166 M0 -128 V-184', t[1], 5.5) + f('M-24 -186 L-31 -162 H-17ZM24 -186 L17 -162 H31ZM0 -208 L-8 -178 H8Z', t[0]),
  sickle: ([a, b], t) => l('M0 40 V-46', b, 9) + l('M-2 40 V-46', a, 4) + f('M-4 -44 Q-10 -128 56 -132 Q92 -126 94 -84 Q76 -112 48 -108 Q14 -102 10 -44Z', t[0]) + l('M8 -46 Q12 -104 48 -109 Q74 -112 92 -88', t[1], 2.6),
  crook: ([a, b], t) => l('M0 176 V-130 Q0 -186 34 -186 Q62 -182 56 -152 Q48 -134 32 -146', b, 9) + l('M-2 176 V-130 Q-2 -188 33 -188', a, 4) + l('M0 -64 l14 10 M0 -56 l14 -10', t[0], 4) + dot(0, -60, 5, t[0]),
  lamppole: ([a, b], t) => l('M0 178 V-160 H26 V-148', b, 7) + l('M-1.5 178 V-160', a, 3.5) + live('wisp', dot(26, -112, 40, t[0], 0.24)) + f('M12 -146 H40 L46 -134 H6Z', INK) + f('M10 -134 H42 L38 -92 H14Z', t[0]) + f('M26 -100 C16 -106 22 -116 26 -128 C32 -116 36 -106 26 -100Z', '#fff') + l('M10 -134 L14 -92 H38 L42 -134 M26 -134 V-92', INK, 2.6),
  maul: ([a, b], t) => l('M0 130 V-116', b, 10) + l('M-2 130 V-116', a, 5) + f('M-46 -166 H46 L52 -156 V-114 L46 -104 H-46 L-52 -114 V-156Z', t[0]) + f('M10 -166 H46 L52 -156 V-114 L46 -104 H10Z', t[1]) + l('M-30 -166 V-104 M30 -166 V-104', INK, 2.4, 'opacity=".5"') + l('M-44 -150 L-36 -140 L-42 -126', INK, 2),
  rapier: ([a, b], t) => f('M-3 -18 L-2 -190 L0 -204 L2 -190 L3 -18Z', b) + f('M-3 -18 L-2 -190 L0 -204 V-18Z', a) + l('M-26 -16 H26', t[0], 5) + l('M20 -16 Q34 6 4 24 M-20 -16 Q-30 -34 0 -34 Q30 -34 20 -16', t[0], 3.6) + l('M0 -12 V20', '#5a1f20', 7) + dot(0, 27, 6.5, t[0]) + l('M0 -60 V-150', '#a5282e', 1.8),
  flail: ([a, b], t) => l('M0 90 V-70', b, 9) + l('M-2 90 V-70', a, 4) + l('M0 -70 Q8 -100 30 -112 Q50 -122 52 -100', t[1], 5, 'stroke-dasharray="3 8"') + f('M18 -98 H88 V-28 H18Z', '#5a2d2a') + f('M22 -98 H88 V-92 H24 V-36 H88 V-28 H18 V-98Z', '#e8ddc2') + f('M18 -98 H30 V-28 H18Z', '#3a1a19') + f('M34 -84 H80 V-44 H34Z', '#7a3a34') + f('M57 -80 L68 -64 L57 -48 L46 -64Z', t[0]) + dot(18, -98, 5, t[0]) + dot(88, -98, 5, t[0]) + dot(88, -28, 5, t[0]) + dot(18, -28, 5, t[0]) + l('M18 -64 L6 -64 M53 -98 L53 -112 M88 -64 L102 -64', t[1], 5),
  bow: ([a, b], t) => l('M-6 -150 Q58 -100 40 0 Q58 100 -6 150', b, 11) + l('M-8 -148 Q54 -98 36 0 Q54 98 -8 148', a, 5) + live('wisp', [-14, -7, 0, 7, 14].map((x, i) => l(`M-6 ${-146 + i * 8} L${x * 0.3 - 6} 0 L-6 ${146 - i * 8}`, i === 2 ? '#fff' : t[0], 1.6)).join('')) + l('M36 -18 V18', t[1], 12) + f('M-6 -150 Q-26 -168 -14 -182 Q-2 -178 -6 -150ZM-6 150 Q-26 168 -14 182 Q-2 178 -6 150Z', t[0]),
  wave: ([a, b], t) => f('M-12 -18 Q-26 -60 -10 -96 Q4 -126 -12 -164 Q-14 -196 14 -216 Q8 -190 20 -166 Q32 -130 16 -96 Q4 -62 14 -18Z', b) + f('M-12 -18 Q-26 -60 -10 -96 Q4 -126 -12 -164 Q-14 -196 14 -216 Q-4 -186 6 -160 Q14 -128 2 -94 Q-10 -60 0 -18Z', a) + live('wave', l('M-16 -50 Q-34 -60 -36 -84 Q-26 -74 -14 -78 M18 -104 Q38 -112 42 -136 Q32 -128 20 -132 M-6 -150 Q-26 -156 -30 -180 Q-20 -172 -10 -176', t[0], 6) + l('M4 -30 Q-8 -64 6 -98 Q18 -130 8 -168', '#fff', 2.6)) + f('M-38 -18 Q-46 -36 -30 -38 Q-20 -22 0 -24 Q20 -22 30 -38 Q46 -36 38 -18 Q20 -4 0 -6 Q-20 -4 -38 -18Z', '#dfe7ea') + l('M0 -8 V28', '#1f3a48', 10) + dot(0, 38, 10, t[0]) + dot(-3, 35, 4, '#fff'),
  candle: ([a, b], t) => live('flame', flame(0, -34, 2.2, t[1]) + flame(-7, -92, 2.4, t[1]) + flame(8, -118, 2.2, t[1]) + flame(0, -152, 2.3, t[1]) + flame(4, -50, 1.4, t[0]) + flame(-5, -106, 1.6, t[0]) + flame(2, -166, 1.5, t[0])) + f('M-8 -18 L-7 -172 L0 -198 L7 -172 L8 -18Z', '#ffe2a6') + f('M-3 -20 L-2.500 -176 L0 -186 L2.5 -176 L3 -20Z', '#fff') + f('M-34 -26 L-22 -34 Q0 -14 22 -34 L34 -26 Q16 -2 0 -4 Q-16 -2 -34 -26Z', a) + f('M0 -14 Q14 -22 22 -34 L34 -26 Q16 -2 0 -4Z', b) + l('M0 -4 V32', '#efe6d2', 11) + l('M-4 6 q4 6 -1 12 M4 -2 q5 6 0 14', '#cfc4ab', 2.4) + dot(0, 41, 9, a),
});

Object.assign(SHIELDS, {
  tin: ([a, b], t) => dot(0, 0, 44, t[1]) + dot(0, 0, 38, a) + f('M-30 -24 Q0 -46 30 -24 L-24 30 Q-44 4 -30 -24Z', '#fff', 0.45) + f('M8 36 L36 8 Q34 30 8 36Z', b) + spin(8, dot(0, -41, 2.6, t[0])),
  table: ([a, b], t) => f('M-44 -78 H44 V82 H-44Z', a) + f('M14 -78 H44 V82 H14Z', b) + l('M-15 -78 V82 M14 -78 V82', INK, 2.4) + f('M-44 -58 H44 V-46 H-44ZM-44 50 H44 V62 H-44Z', t[1]) + dot(-34, -52, 3, t[0]) + dot(34, -52, 3, t[0]) + dot(-34, 56, 3, t[0]) + dot(34, 56, 3, t[0]) + `<ellipse cx="-4" cy="-8" rx="17" ry="17" fill="none" stroke="${INK}" stroke-width="2.4" opacity=".35"/>` + l('M8 24 l14 6 M8 32 l10 4', INK, 2, 'opacity=".5"'),
  skillet: ([a, b], t) => l('M0 40 V104', b, 13) + l('M0 44 V100', a, 5) + dot(0, 0, 47, b) + dot(0, 0, 40, a) + f('M0 -40 A40 40 0 0 1 0 40 Q22 0 0 -40Z', b) + f('M-26 -18 Q-12 -32 6 -28 Q-14 -20 -20 -4Z', '#fff', 0.25) + dot(0, 96, 4, INK) + live('ember', dot(8, 6, 11, t[0], 0.9) + f('M-14 8 Q-18 -12 2 -14 Q26 -18 26 6 Q24 26 4 24 Q-12 24 -14 8Z', '#f4efe4') + dot(7, 5, 8, t[0])),
  lens: ([a, b], t) => live('rays', spin(12, f('M-6 -46 L0 -76 L6 -46Z', t[0], 0.85))) + dot(0, 0, 47, b) + dot(0, 0, 41, a) + [33, 25, 17, 9].map((r, i) => `<circle r="${r}" fill="${i % 2 ? '#fff3cf' : t[0]}" stroke="${t[1]}" stroke-width="2"/>`).join(''),
  clock: ([a, b], t) => dot(0, 0, 49, b) + dot(0, 0, 44, t[0]) + dot(0, 0, 37, '#efe8d6') + f('M0 -37 A37 37 0 0 1 0 37Z', '#d5cbb3') + spin(12, l('M0 -34 V-28', INK, 3)) + l('M0 0 L-3 -25', INK, 4.4) + l('M0 0 L-17 -9', INK, 5) + dot(0, 0, 5, t[1]) + l('M-8 -36 L4 -14 L-4 2 L14 34', INK, 1.8) + spin(14, f('M-5 -47 L-4 -55 H4 L5 -47Z', a)),
  gate: ([a, b], t) => f('M-48 90 V-40 Q-48 -92 0 -96 Q48 -92 48 -40 V90Z', b) + f('M-42 84 V-40 Q-40 -86 0 -89 V84Z', a) + l('M-26 -72 V84 M-9 -84 V84 M9 -84 V84 M26 -72 V84', INK, 6) + l('M-42 -34 H42 M-42 8 H42 M-42 50 H42', t[1], 8) + [-34, 8, 50].map((y) => [-26, -9, 9, 26].map((x) => f(`M${x - 6} ${y}L${x} ${y - 14}L${x + 6} ${y}L${x} ${y + 7}Z`, t[0])).join('')).join(''),
  stone: ([a, b], t) => f('M-40 -44 L-10 -62 L30 -54 L50 -18 L44 30 L14 60 L-28 54 L-50 16Z', b) + f('M-40 -44 L-10 -62 L30 -54 L16 -20 L-20 10 L-50 16Z', a) + f('M-20 10 L16 -20 L20 30 L-28 54 L-50 16Z', INK, 0.12) + live('wisp', `<path d="M0 -36 a34 34 0 1 1 -26 12 M0 -22 a20 20 0 1 1 -15 7 M0 -9 a7 7 0 1 1 -5 3" fill="none" stroke="${t[0]}" stroke-width="4.4" stroke-linecap="round"/>`),
  moon: ([a, b], t) => live('wisp', dot(0, 0, 62, t[0], 0.18)) + dot(0, 0, 52, '#141b2c') + spin(3, dot(18, -30, 1.8, '#fff') + dot(30, 14, 1.3, '#fff') + dot(6, -40, 1.2, '#fff')) + `<circle r="50" fill="none" stroke="${a}" stroke-width="6"/>` + spin(8, l('M0 -47 V-54', b, 6)) + f('M8 -42 A42 42 0 1 0 8 42 A34 34 0 1 1 8 -42Z', a) + f('M-14 -39 A42 42 0 1 0 8 42 Q-34 20 -14 -39Z', '#fff', 0.45) + dot(14, -4, 9, t[0]) + f('M10 0 H18 L22 24 H6Z', t[0]),
  blank: ([a, b], t) => SHIELDS.heater([a, b], t) + l('M-20 -20 L-8 4 M14 6 L24 -16 M-4 26 L6 40', INK, 2, 'opacity=".45"'),
});

export const SLOTS = { head: ['Helm', HEADS], chest: ['Armour', CHESTS], feet: ['Boots', FEET], cape: ['Cloak', CAPES], weapon: ['Weapon', WEAPONS], shield: ['Shield', SHIELDS] };
/** One colour per number of stars, for rings and labels. */
export const TIER = [null, '#b9c1c9', '#7db68b', '#69aedb', '#c48be0', '#f0a24a'];
/** Where each kind of thing sits in the drawing space: x, y, width, height. */

/** How big each drawing is ([x, y, width, height]), to fit it into its ring. Weapons lie across it. */
const FIT = {
  'cape.ash': [-11, 126, 183, 274],
  'cape.curtain': [-10, 122, 180, 356],
  'cape.falcon': [-14, 76, 189, 373],
  'cape.fur': [-22, 116, 194, 330],
  'cape.long': [-10, 122, 180, 337],
  'cape.map': [-10, 122, 180, 337],
  'cape.raven': [-146, -40, 452, 440],
  'cape.shawl': [10, 126, 140, 274],
  'chest.apron': [1, 114, 158, 194],
  'chest.coat': [1, 116, 158, 256],
  'chest.doublet': [1, 118, 158, 168],
  'chest.heart': [1, 116, 158, 196],
  'chest.motley': [1, 118, 158, 168],
  'chest.mourning': [1, 92, 158, 328],
  'chest.ribs': [1, 116, 158, 196],
  'chest.rust': [1, 116, 158, 196],
  'chest.scale': [0, 116, 160, 170],
  'chest.wyrm': [-12, 92, 184, 248],
  'feet.cleats': [33, 278, 94, 200],
  'feet.greaves': [33, 278, 94, 188],
  'feet.odd': [33, 278, 94, 188],
  'feet.quiet': [8, 278, 144, 188],
  'feet.smallking': [33, 278, 94, 188],
  'feet.storm': [8, 278, 144, 210],
  'feet.tide': [22, 278, 116, 197],
  'feet.waders': [33, 278, 94, 188],
  'head.antlers': [-8, -105, 176, 209],
  'head.coif': [32, 4, 95, 141],
  'head.feather': [38, -10, 114, 60],
  'head.marsh': [13, -20, 137, 152],
  'head.mask': [46, -18, 68, 105],
  'head.rebel': [28, -23, 124, 155],
  'head.sack': [30, -30, 100, 170],
  'head.tricorn': [8, -20, 144, 69],
  'head.veil': [18, 4, 124, 153],
  'head.wolf': [14, -20, 132, 170],
  'shield.blank': [-40, -48, 80, 114],
  'shield.clock': [-55, -55, 109, 110],
  'shield.gate': [-48, -96, 96, 186],
  'shield.lens': [-76, -76, 152, 152],
  'shield.moon': [-62, -62, 124, 124],
  'shield.skillet': [-47, -47, 94, 151],
  'shield.stone': [-50, -62, 100, 122],
  'shield.table': [-44, -78, 88, 160],
  'shield.tin': [-44, -44, 88, 88],
  'weapon.battleaxe': [-59, -166, 119, 286],
  'weapon.bow': [-18, -182, 62, 364],
  'weapon.candle': [-34, -244, 68, 294],
  'weapon.clapper': [-34, -168, 68, 238],
  'weapon.crook': [-5, -188, 62, 364],
  'weapon.flail': [-2, -115, 104, 205],
  'weapon.lamppole': [-14, -160, 80, 338],
  'weapon.maul': [-52, -166, 104, 296],
  'weapon.peel': [-26, -200, 53, 376],
  'weapon.rapier': [-26, -204, 52, 238],
  'weapon.sickle': [-4, -132, 99, 172],
  'weapon.sword': [-25, -150, 50, 182],
  'weapon.trident': [-31, -208, 62, 386],
  'weapon.wave': [-41, -216, 83, 264],
};
const draw = (slot, art) => SLOTS[slot][1][art[0]](art[1], art[2] || ['#e6bf6c', '#b58a3b']);
/** A thing with light around it: the same shape underneath, thick and see-through. */
export function glowing(slot, art, color, strength = 1) {
  if (!color) return draw(slot, art);
  if (slot === 'head') strength *= 0.55; // his face is under it
  const m = draw(slot, art), shade = m.replace(/(fill|stroke)="[^"]*"/g, '').replace(/stroke-(width|dasharray)="[^"]*"/g, '').replace(/opacity="[^"]*"/g, '').replace(/class="g-[^"]*"/g, '');
  return `<g class="aura" fill="none" stroke="${color}" stroke-linejoin="round" stroke-linecap="round" opacity="${0.55 + strength * 0.1}"><g stroke-width="${10 + strength * 5}" opacity=".22">${shade}</g><g stroke-width="${5 + strength * 1.6}" opacity=".5">${shade}</g></g>${m}`;
}
setLight(glowing);
/** One item in its ring: brighter and busier with every star. locked: only its shape. */
export function itemSvg(item, { shape = false } = {}) {
  const c = TIER[item.stars], arm = item.slot === 'weapon', b = FIT[`${item.slot}.${item.art[0]}`], k = Math.min(2.2, (arm ? 158 : 150) / Math.hypot(b[2] * (arm ? 0.55 : 1), b[3]));
  const place = `${arm ? 'rotate(38) ' : ''}translate(${-(b[0] + b[2] / 2) * k} ${-(b[1] + b[3] / 2) * k}) scale(${k})`;
  const ticks = item.stars >= 4 ? `<g class="ring-turn">${spin(item.stars === 5 ? 24 : 16, `<path d="M0 -93v${item.stars === 5 ? -9 : -6}" stroke="${c}" stroke-width="3" stroke-linecap="round"/>`)}</g>` : '';
  const rays = item.stars === 5 ? `<g class="ring-turn back">${spin(12, `<path d="M-9 -30L0 -84L9 -30Z" fill="${c}" opacity=".16"/>`)}</g>` : '';
  return `<svg class="item stars-${item.stars}" viewBox="-106 -106 212 212" aria-hidden="true"><circle r="86" fill="#161a21"/><circle r="86" fill="${c}" opacity="${0.05 + item.stars * 0.03}"/>${rays}<circle class="ring" r="86" fill="none" stroke="${c}" stroke-width="${2.5 + item.stars * 0.9}"/>${item.stars >= 3 ? `<circle r="78" fill="none" stroke="${c}" stroke-width="1.4" opacity=".6"/>` : ''}${ticks}<g transform="${place}"${shape ? ' class="unknown"' : ''}>${shape ? draw(item.slot, item.art) : glowing(item.slot, item.art, item.glow || c, item.stars)}</g></svg>`;
}
export const starsSvg = (n) => `<svg class="stars" viewBox="0 0 ${n * 22} 22" aria-hidden="true">${Array.from({ length: n }, (_, i) => `<path transform="translate(${11 + i * 22} 11.5)" d="M0 -9.500L2.8 -3.4L9.4 -2.8L4.4 1.6L5.9 8.1L0 4.7L-5.9 8.1L-4.4 1.6L-9.4 -2.8L-2.8 -3.400Z" fill="${TIER[n]}"/>`).join('')}</svg>`;
/** Skulls for how hard a quest is; the empty ones stay dark. */
export const skullsSvg = (n) => `<svg class="skulls s${n}" viewBox="0 0 130 26" aria-hidden="true">${Array.from({ length: 5 }, (_, i) => `<g class="${i < n ? 'on' : 'off'}" transform="translate(${13 + i * 26} 13)" style="animation-delay:${(i * 0.37) % 1.3}s"><path d="M0 -11C-8 -11 -11 -6 -11 -1C-11 3 -9 5 -7 6L-6.500 11H6.500L7 6C9 5 11 3 11 -1C11 -6 8 -11 0 -11Z" fill="${i < n ? (n === 5 ? '#e8674a' : '#e9e2d2') : '#39404a'}"/><circle cx="-4.300" cy="-1" r="2.900" fill="#14171c"/><circle cx="4.300" cy="-1" r="2.900" fill="#14171c"/><path d="M0 2.500L-1.600 5.500H1.600ZM-2.500 7.500V11M2.500 7.500V11M0 7.500V11" fill="#14171c" stroke="#14171c" stroke-width="1.100"/></g>`).join('')}</svg>`;

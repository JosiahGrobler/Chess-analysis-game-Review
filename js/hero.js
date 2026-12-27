// Bram, your hero: a peasant in rags who works his way up to king. One drawing for everything: the full figure,
// and the portrait beside the board (a crop of the same figure) whose face reacts to your moves.
// Markup here is made of constants only.

const SKIN = '#d6a27c', SKIN_D = '#ae7857', INK = '#17191e', LIP = '#94564a';
let uid = 0;
const f = (d, c, o) => `<path d="${d}" fill="${c}"${o ? ` opacity="${o}"` : ''}/>`;
const l = (d, c, w = 2) => `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
const dot = (x, y, r, c) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>`;
/** The same shape on both sides of him: drawn for the left, mirrored for the right. */
const both = (m) => `${m}<g transform="translate(160 0) scale(-1 1)">${m}</g>`;

// ---------- the face ----------
function eye(x, h, dx = 0, dy = 0) {
  if (h <= 0.6) return `<path d="M${x - 9} 67 Q${x} ${70 + h} ${x + 9} 67" fill="none" stroke="${INK}" stroke-width="2.6" stroke-linecap="round"/>`;
  const id = `ve${++uid}`;
  const d = `M${x - 9} 68 Q${x - 1} ${68 - h * 1.75} ${x + 9} 67 Q${x} ${68 + h * 1.15} ${x - 9} 68Z`;
  return `<clipPath id="${id}"><path d="${d}"/></clipPath><g class="vk-eye"><path d="${d}" fill="#f1ebe0"/><g clip-path="url(#${id})"><g class="vk-look"><circle cx="${x + dx}" cy="${67 + dy}" r="5" fill="#5d7348"/><circle cx="${x + dx}" cy="${67 + dy}" r="2.5" fill="${INK}"/><circle cx="${x + dx + 1.6}" cy="${65.4 + dy}" r="1.1" fill="#fff"/></g></g><path d="M${x - 9.5} 68 Q${x - 1} ${68 - h * 1.85} ${x + 9.5} 67" fill="none" stroke="${INK}" stroke-width="2.3" stroke-linecap="round"/></g>`;
}
const eyes = (a, b, dx, dy) => eye(65, a, dx, dy) + eye(95, b == null ? a : b, dx, dy);
const brow = (o, m, i, side) => { const X = side < 0 ? [53, 63, 74] : [107, 97, 86]; return `<path class="hb" d="M${X[0]} ${56 + o} Q${X[1]} ${51 + m} ${X[2]} ${56 + i}" fill="none" stroke="#50331f" stroke-width="4.2" stroke-linecap="round"/>`; };
const brows = (a, b = a) => brow(...a, -1) + brow(...b, 1);
const lips = (d) => l(d, LIP, 3.2);
const teeth = (d, inner = '') => `<path d="${d}" fill="#5a2a26"/>${inner}<path d="${d}" fill="none" stroke="${LIP}" stroke-width="2.3" stroke-linejoin="round"/>`;
const frown = l('M77 53 V59 M83 53 V59', SKIN_D, 1.8);
const forehead = l('M68 45 Q80 42 93 45 M70 49.5 Q80 47 91 49.5', SKIN_D, 1.5);
const smileLines = l('M61 88 Q57 95 61 102 M99 88 Q103 95 99 102', SKIN_D, 1.8);

const MOODS = {
  idle: { f: eyes(4.8) + brows([0, 0, 0]) + lips('M71 99 Q81 102 90 98') },
  think: { tilt: -4, f: eyes(4, 4.6, 3, -2.6) + brows([1, 2, 3], [-3, -7, -4]) + lips('M73 100 Q80 97 87 100') },
  wink: { tilt: 5, f: smileLines + eyes(4.8, 0) + brows([-1, -4, -1], [2, 3, 3]) + lips('M69 97 Q82 107 93 95') },
  happy: { tilt: 3, f: smileLines + eyes(3.4) + brows([0, -4, -1]) + teeth('M67 95 Q80 99 93 95 Q90 108 80 108 Q70 108 67 95Z', f('M69 96.5 Q80 100 91 96.5 L89.5 101 Q80 104 70.5 101Z', '#f3eee6')) },
  star: { tilt: -4, f: forehead + smileLines + eyes(5.4) + brows([-3, -9, -4]) + teeth('M63 92 Q80 97 97 92 Q94 111 80 111 Q66 111 63 92Z', f('M65.5 94 Q80 98.5 94.5 94 L92 100.5 Q80 104 68 100.500Z', '#f3eee6')) },
  cool: { tilt: 5, f: eyes(3.2, 3.8) + brows([1, 1, 2], [-3, -8, -3]) + lips('M70 100 Q84 104 94 93') },
  oops: { tilt: 6, f: frown + eyes(2.2, 1.8) + brows([-1, 1, 4]) + teeth('M67 95 Q80 92 93 95 L92 103 Q80 106 68 103Z', f('M68.5 96 Q80 93.5 91.5 96 L91 102 Q80 104.5 69 102Z', '#f3eee6') + l('M74 94.5 V103 M80 94 V104 M86 94.5 V103 M68 99 H92', '#b9aea2', 1)) },
  shock: { f: forehead + eyes(8.6, 8.6, 0, 0) + brows([-5, -12, -6]) + '<ellipse cx="80" cy="101" rx="7" ry="8.5" fill="#4a201e" stroke="' + LIP + '" stroke-width="2.3"/>' },
  sad: { tilt: 3, drop: 5, f: frown + eyes(0) + brows([4, 1, -3]) + lips('M70 103 Q80 95 90 103') },
  sleep: { tilt: 9, drop: 4, f: eyes(0) + brows([2, 2, 2]) + '<ellipse cx="81" cy="101" rx="4" ry="3" fill="#4a201e"/>' },
};
export const MOOD_NAMES = Object.keys(MOODS);

const HAIR = ['#5d3c26', '#40281a', '#7a5136'];
const hairs = {
  /** uncombed, cut with a knife */
  wild: f('M41 80 Q30 58 36 42 L30 40 L40 30 L38 20 L52 20 L58 8 L70 14 L82 4 L92 13 L106 8 L108 20 L122 24 L117 34 L128 42 L120 50 Q124 66 119 82 L112 66 Q113 54 107 44 L98 50 L92 40 L80 49 L72 39 L62 50 L56 43 Q48 54 48 68Z', HAIR[0]) + f('M92 13 L106 8 L108 20 L122 24 L117 34 L128 42 L120 50 Q124 66 119 82 L112 66 Q113 54 107 44 Q108 28 92 13Z', HAIR[1]) + l('M56 24 Q66 18 74 22 M84 18 Q92 18 100 26', HAIR[2], 2.2),
  short: f('M43 70 Q36 26 72 14 Q112 6 118 42 Q120 56 116 70 L112 70 Q112 54 106 42 Q88 50 66 38 Q52 46 48 70Z', HAIR[0]) + f('M96 14 Q116 20 118 42 Q120 56 116 70 L112 70 Q112 54 106 42 Q104 26 96 14Z', HAIR[1]) + l('M56 28 Q74 16 96 22', HAIR[2], 2.4),
  long: f('M42 112 Q30 60 44 32 Q58 10 84 12 Q114 14 119 44 Q126 82 118 112 L110 104 Q116 66 105 42 Q86 46 68 36 Q52 48 50 104Z', HAIR[0]) + f('M100 17 Q117 26 119 44 Q126 82 118 112 L110 104 Q116 66 105 42Z', HAIR[1]) + l('M54 32 Q72 18 96 22 M47 56 Q44 80 48 98', HAIR[2], 2.4),
  under: f('M44 74 Q42 58 48 46 L52 74ZM116 74 Q118 58 112 46 L108 74Z', HAIR[0]),
};
const beards = {
  stubble: f('M47 80 Q52 90 60 92 Q68 88 80 90 Q92 88 100 92 Q108 90 113 80 L112 90 Q108 112 80 121 Q52 112 48 90Z', '#6b4a35', 0.34),
  short: f('M47 74 Q51 88 59 92 Q68 86 80 88 Q92 86 101 92 Q109 88 113 74 L112 92 Q108 116 80 125 Q52 116 48 92Z', HAIR[0]) + f('M101 92 Q109 88 113 74 L112 92 Q108 116 80 125 Q98 110 101 92Z', HAIR[1]),
  full: f('M46 70 Q50 88 58 91 Q68 85 80 87.5 Q92 85 102 91 Q110 88 114 70 L113 94 Q110 122 80 134 Q50 122 47 94Z', HAIR[0]) + f('M102 91 Q110 88 114 70 L113 94 Q110 122 80 134 Q100 114 102 91Z', HAIR[1]) + l('M68 116 Q72 124 78 127 M90 114 Q88 122 84 127', HAIR[2], 2),
};
const dirt = f('M96 84 Q104 79 108 86 Q104 94 97 91ZM55 47 Q61 43 65 48 Q60 52 55 47Z', '#5b3f2c', 0.4) + l('M57 80 l6 3 M58 84 l5 2', '#5b3f2c', 1.6);

// ---------- what he wears ----------
const GOLD = ['#e6bf6c', '#b58a3b'], STEEL = ['#c3cbd3', '#8d97a3'], WHITE = ['#eee9dd', '#c9c2b2'];
const gem = (x, y, r, c) => `<path d="M${x} ${y - r}L${x + r * 0.8} ${y}L${x} ${y + r}L${x - r * 0.8} ${y}Z" fill="${c}"/><path d="M${x} ${y - r}L${x} ${y}L${x - r * 0.8} ${y}Z" fill="#fff" opacity=".45"/>`;
/** Things for the head. c = [lit, shaded], t = trim. hides: which hair still shows. */
export const HEADS = {
  none: () => '',
  hood: ([a, b]) => f('M30 132 Q18 12 80 2 Q142 12 130 132 L112 118 Q122 56 104 40 Q80 24 56 40 Q38 56 48 118Z', a) + f('M80 2 Q142 12 130 132 L112 118 Q122 56 104 40 Q94 30 80 30Z', b) + l('M40 40 l8 6 M118 30 l-7 5 M36 84 l9 -2', INK, 1.4) + f('M122 60 l7 4 -4 7 -6 -3Z', INK, 0.55),
  straw: ([a, b]) => f('M50 42 Q50 4 80 4 Q110 4 110 42Z', a) + f('M84 4 Q110 5 110 42 H92 Q96 18 84 4Z', b) + f('M18 46 Q50 30 80 31 Q112 30 142 46 Q112 54 80 48 Q46 54 18 46Z', a) + l('M26 45 Q80 33 134 45 M50 34 Q80 28 110 34', b, 2),
  cap: ([a, b]) => f('M42 48 Q34 12 76 6 Q126 4 120 46 Q80 32 42 48Z', a) + f('M92 6 Q126 8 120 46 Q110 41 98 39 Q104 20 92 6Z', b) + f('M42 48 Q80 30 120 46 L119 38 Q80 24 41 40Z', b),
  felt: ([a, b], t) => f('M48 40 Q46 4 78 8 Q90 14 98 6 Q116 8 112 40Z', a) + f('M98 6 Q116 8 112 40 H98 Q102 20 98 6Z', b) + f('M24 40 Q40 48 80 40 Q120 48 136 40 Q124 56 80 48 Q36 56 24 40Z', b) + f('M48 40 Q80 30 112 40 L112 34 Q80 24 48 34Z', t[0]),
  feather: ([a, b], t) => f('M40 48 Q34 10 78 6 Q128 6 122 46 Q80 32 40 48Z', a) + f('M94 7 Q128 10 122 46 Q110 41 98 39 Q106 20 94 7Z', b) + f('M38 50 Q80 30 124 48 L122 39 Q80 22 39 41Z', t[1]) + f('M112 36 Q118 0 152 -10 Q146 22 118 40Z', WHITE[0]) + l('M114 38 Q126 12 150 -8', WHITE[1], 2) + dot(112, 38, 5, t[0]),
  coif: ([a, b]) => `<path fill-rule="evenodd" d="M34 138 Q24 6 80 4 Q136 6 126 138 Q80 152 34 138ZM80 42 Q49 42 48 78 Q49 112 80 122 Q111 112 112 78 Q111 42 80 42Z" fill="${a}"/><path d="M80 4 Q136 6 126 138 Q114 142 102 143 L104 112 Q112 98 112 78 Q111 42 80 42Z" fill="${b}"/>` + l('M44 34 Q80 18 116 34 M40 50 Q42 46 46 44 M36 74 h8 M36 90 h9 M37 106 h10 M38 122 h16 M124 74 h-8 M124 90 h-9 M123 106 h-10 M122 122 h-16', INK, 1.1).replace('/>', ' stroke-dasharray="1.5 2.5" opacity=".6"/>'),
  helm: ([a, b], t) => f('M42 76 Q34 4 80 2 Q126 4 118 76 L108 72 L106 48 Q80 38 54 48 L52 72Z', a) + f('M84 2 Q126 6 118 76 L108 72 L106 48 Q98 44 90 43 Q100 20 84 2Z', b) + f('M42 72 L53 68 L57 104 L47 96ZM118 72 L107 68 L103 104 L113 96Z', b) + f('M76 3 H84 L83 66 L80 72 L77 66Z', t[0]) + l('M52 50 Q80 40 108 50', t[1], 3),
  greathelm: ([a, b], t) => f('M40 84 Q34 0 80 -4 Q126 0 120 84 L108 104 L104 74 Q80 80 56 74 L52 104Z', a) + f('M80 -4 Q126 0 120 84 L108 104 L104 74 Q92 78 80 78Z', b) + f('M48 58 Q80 48 112 58 L110 73 Q80 80 50 73Z', INK) + `<g class="hv">${dot(65, 66, 3.4, t[0])}${dot(95, 66, 3.4, t[0])}</g>` + f('M76 -4 H84 L82 60 H78Z', t[0]) + f('M40 34 Q24 20 20 -8 Q40 0 48 22ZM120 34 Q136 20 140 -8 Q120 0 112 22Z', t[1]),
  horned: ([a, b], t) => f('M42 24 Q14 20 8 -12 Q26 4 52 10ZM118 24 Q146 20 152 -12 Q134 4 108 10Z', WHITE[0]) + f('M42 24 Q22 20 8 -12 Q18 16 46 26ZM118 24 Q138 20 152 -12 Q142 16 114 26Z', WHITE[1]) + HEADS.helm([a, b], t),
  winged: ([a, b], t) => f('M44 40 Q18 26 16 -14 Q28 -4 34 4 Q34 -4 38 -8 Q46 14 56 24ZM116 40 Q142 26 144 -14 Q132 -4 126 4 Q126 -4 122 -8 Q114 14 104 24Z', t[0]) + HEADS.helm([a, b], t),
  circlet: ([a, b], t) => f('M45 50 Q80 34 115 50 L115 43 Q80 27 45 43Z', a) + f('M92 38 Q106 41 115 50 L115 43 Q106 36 92 32Z', b) + gem(80, 35, 7, t[0]),
  coronet: ([a, b], t) => f('M44 50 L42 26 L54 36 L62 20 L71 32 L80 14 L89 32 L98 20 L106 36 L118 26 L116 50 Q80 34 44 50Z', a) + f('M89 32 L98 20 L106 36 L118 26 L116 50 Q104 43 92 41Z', b) + dot(42, 25, 3.2, a) + dot(62, 19, 3.2, a) + dot(80, 12, 3.8, a) + dot(98, 19, 3.2, b) + dot(118, 25, 3.2, b) + gem(80, 36, 5, t[0]),
  crown: ([a, b], t) => f('M46 34 Q46 -2 80 -4 Q114 -2 114 34 Q80 22 46 34Z', t[0]) + f('M86 -4 Q114 0 114 34 Q104 30 94 28 Q98 8 86 -4Z', t[1]) + f('M42 52 L36 12 L50 26 L56 4 L69 24 L80 -8 L91 24 L104 4 L110 26 L124 12 L118 52 Q80 34 42 52Z', a) + f('M91 24 L104 4 L110 26 L124 12 L118 52 Q106 45 92 42Z', b) + l('M44 46 Q80 29 116 46', b, 2) + dot(36, 11, 4, a) + dot(56, 3, 4, a) + dot(80, -10, 5, a) + dot(104, 3, 4, b) + dot(124, 11, 4, b) + gem(80, 30, 6.5, '#c8433f') + gem(58, 34, 4.5, '#4f9fc4') + gem(102, 34, 4.5, '#4f9fc4'),
};
const HIDES_HAIR = new Set(['hood', 'coif', 'helm', 'greathelm', 'horned', 'winged', 'sack', 'marsh', 'rebel', 'wolf', 'antlers']);

/** The trunk and sleeves. */
const ARM = 'M40 128 Q10 132 5 166 L1 262 Q0 274 14 275 Q27 275 28 264 L38 182Z';
const TRUNK = 'M50 122 Q34 126 30 140 L36 200 L40 286 H120 L124 200 L130 140 Q126 126 110 122 Q80 138 50 122Z';
const TRUNK_D = 'M110 122 Q126 126 130 140 L124 200 L120 286 H88 Q98 200 94 131 Q104 128 110 122Z';
const trunk = (a, b) => f(TRUNK, a) + f(TRUNK_D, b);
const arms = (a, b) => f(ARM, a) + `<g transform="translate(160 0) scale(-1 1)">${f(ARM, b)}</g>` + l('M36 178 L28 262', INK, 1.4).replace('/>', ' opacity=".35"/>') + l('M124 178 L132 262', INK, 1.4).replace('/>', ' opacity=".35"/>');
const belt = (c, g) => f('M38 244 H122 L121.5 258 H38.500Z', c) + f('M72 241 h16 v20 h-16Z', g) + f('M76 246 h8 v10 h-8Z', c);
const plates = ([a, b], t) => arms(a, b) + both(l('M6 200 Q16 206 34 200 M3 230 Q14 236 31 230', INK, 1.4).replace('/>', ' opacity=".4"/>')) + trunk(a, b) + f('M80 132 L78 232 L80 240 L84 232Z', b) + l('M44 176 Q62 196 79 188 M116 176 Q98 196 81 188', b, 2.6) + l('M42 214 H118 M41 232 H119', b, 2.2)
  + both(f('M50 122 Q14 118 2 160 Q18 172 44 158 Q50 140 50 122Z', a) + f('M2 160 Q18 172 44 158 L45 150 Q20 162 4 152Z', t[0]) + l('M10 144 Q26 150 46 140', b, 2)) + f('M56 116 Q80 132 104 116 L108 130 Q80 146 52 130Z', a) + l('M53 129 Q80 145 107 129', t[0], 3);
export const CHESTS = {
  rags: ([a, b]) => f('M40 128 Q12 132 6 166 L4 212 L12 206 L16 218 L26 208 L34 214 L38 182Z', a) + `<g transform="translate(160 0) scale(-1 1)">${f('M40 128 Q12 132 6 166 L6 190 L14 184 L20 196 L30 186 L36 192Z', b)}</g>` + both(f('M9 200 L30 200 L27 264 Q26 272 14 272 Q4 272 4 262Z', SKIN_D)) + f('M50 122 Q34 126 30 140 L36 200 L38 292 L48 280 L56 296 L66 282 L78 298 L90 282 L100 294 L108 280 L122 290 L124 200 L130 140 Q126 126 110 122 L92 128 L80 152 L70 130Z', a) + f('M110 122 Q126 126 130 140 L124 200 L122 290 L108 280 L100 294 L94 286 Q100 200 96 128Z', b) + f('M70 130 L80 152 L92 128 Q80 134 70 130Z', SKIN_D) + f('M50 188 l16 -3 3 17 -17 3Z', '#7f7350') + l('M50 188 l16 -3 3 17 -17 3Z M54 184 l1 5 M61 183 l1 5 M52 206 l1 -5 M66 204 l-1 -5', INK, 1.2) + f('M98 214 l12 3 -3 14 -7 -6Z', INK, 0.55) + l('M38 250 Q80 262 122 248', '#8f7a50', 5) + l('M84 256 l-4 22 M86 256 l6 18', '#8f7a50', 3.4),
  patched: ([a, b]) => arms(a, b) + trunk(a, b) + f('M70 129 L80 150 L92 129 Q80 135 70 129Z', SKIN_D) + f('M94 180 l18 2 -2 18 -17 -2Z', '#8b6b4b') + l('M94 180 l18 2 -2 18 -17 -2Z', INK, 1.2) + f('M46 206 l15 -2 2 14 -16 2Z', '#6d7a66') + l('M38 250 Q80 260 122 248', '#7c6640', 5) + l('M82 255 l-3 20 M85 255 l6 16', '#7c6640', 3.2),
  shirt: ([a, b], t) => arms(...WHITE) + trunk(...WHITE) + f('M50 122 Q34 126 30 140 L36 200 L40 286 H66 L70 150 L62 126ZM110 122 Q126 126 130 140 L124 200 L120 286 H94 L90 150 L98 126Z', a) + f('M110 122 Q126 126 130 140 L124 200 L120 286 H104 L106 125Z', b) + l('M72 170 L88 178 M88 170 L72 178 M72 192 L88 200 M88 192 L72 200', t[1], 1.8) + belt(t[1], t[0]),
  tunic: ([a, b], t) => arms(a, b) + trunk(a, b) + f('M66 126 L80 158 L94 126 Q80 134 66 126Z', WHITE[1]) + both(f('M2 248 L30 250 L28 266 Q20 276 8 273 Q0 272 1 262Z', t[1])) + belt('#4a3526', t[0]) + l('M40 280 H120', t[0], 3),
  jerkin: ([a, b], t) => arms(...WHITE) + trunk(a, b) + both(f('M50 122 Q30 122 22 142 L34 166 L46 150Z', a)) + l('M80 138 V244', INK, 1.6) + [156, 176, 196, 216].map((y) => l(`M74 ${y}H86`, t[0], 2.6)).join('') + both(f('M2 232 L30 236 L27 268 Q14 276 3 268Z', b)) + belt('#33251b', t[0]) + both(l('M52 262 V284', INK, 1.4)),
  doublet: ([a, b], t) => arms(a, b) + both(f('M40 128 Q12 130 6 162 Q22 178 40 168Z', a) + l('M16 142 L14 166 M26 134 L25 170 M35 130 L34 170', t[0], 2.4)) + trunk(a, b) + l('M80 136 V244', t[0], 2.4) + [150, 168, 186, 204, 222].map((y) => dot(80, y, 2.6, t[0])).join('') + f('M58 118 Q80 134 102 118 L106 128 Q80 144 54 128Z', WHITE[0]) + l('M44 140 L116 236', '#3b2a1e', 7) + belt('#3b2a1e', t[0]),
  mail: ([a, b], t) => arms(...STEEL) + both(l('M8 180 h24 M6 196 h25 M5 212 h25 M4 228 h25 M3 244 h26', INK, 1.1).replace('/>', ' stroke-dasharray="1.5 2.5" opacity=".6"/>')) + trunk(a, b) + [58, 74, 90, 106].map((x) => l(`M${x} 138 L${x - (80 - x) * 0.06} 240`, b, 1.8)).join('') + both(f('M46 124 Q14 124 4 162 Q22 172 40 162Z', a) + l('M12 150 Q24 156 42 146', b, 2)) + belt('#33251b', t[0]) + l('M42 264 H118 M41 276 H119', b, 1.6),
  tabard: ([a, b], t) => arms(...STEEL) + trunk(...STEEL) + both(f('M50 122 Q16 118 4 158 Q20 170 44 156Z', STEEL[0]) + l('M8 146 Q24 154 46 140', STEEL[1], 2.4) + f('M1 226 L31 230 L28 268 Q14 278 2 268Z', STEEL[1])) + f('M54 126 Q80 142 106 126 L112 300 L80 314 L48 300Z', a) + f('M94 132 Q102 129 106 126 L112 300 L92 309Z', b) + `<g transform="translate(80 192)">${f('M-15 20 H15 L12 11 Q8 -2 4 -10 A8.5 8.5 0 1 0 -4 -10 Q-8 -2 -12 11Z', t[0])}</g>` + belt('#33251b', t[0]),
  coat: ([a, b], t) => arms(a, b) + trunk(a, b) + f('M40 262 L30 372 H76 L80 270 L84 372 H130 L120 262Z', a) + f('M84 372 H130 L120 262 H92Z', b) + l('M80 150 V372', t[0], 3) + both(f('M56 116 Q20 116 6 156 Q26 176 50 156 L72 190 L80 150Z', '#6e5a49') + l('M18 144 l5 8 M30 134 l5 9 M42 132 l4 10 M54 142 l4 9 M62 158 l3 8', '#94806c', 2.4)) + belt('#2c2018', t[0]) + both(f('M1 246 L30 248 L28 268 Q14 278 2 268Z', '#6e5a49')),
  robe: ([a, b], t) => arms(a, b) + trunk(a, b) + f('M40 262 L26 420 H134 L120 262Z', a) + f('M96 262 H120 L134 420 H100Z', b) + f('M68 130 L62 420 H98 L92 130 Q80 138 68 130Z', t[0]) + l('M66 132 L60 420 M94 132 L100 420', GOLD[0], 3) + belt('#2c2018', GOLD[0]) + l('M44 140 Q80 200 116 140', GOLD[0], 5) + dot(80, 172, 9, GOLD[1]) + gem(80, 172, 6, '#c8433f'),
  plate: (c, t) => plates(c, t) + belt('#33251b', t[0]) + both(f('M42 262 L38 306 L58 312 L74 300 L76 262Z', c[0]) + l('M40 284 Q58 290 75 282', c[1], 2)),
  royal: (c, t) => plates(c, t) + belt('#5a1f20', GOLD[0]) + both(f('M42 262 L36 312 L58 320 L75 306 L77 262Z', c[0]) + l('M38 300 Q58 310 75 296', GOLD[0], 3)) + `<g transform="translate(80 200) scale(.9)">${f('M-18 14 H18 L20 -10 L9 0 L0 -18 L-9 0 L-20 -10Z', GOLD[0])}${gem(0, 4, 5, '#c8433f')}</g>` + both(l('M4 150 Q22 162 44 148', GOLD[0], 3)),
};
/** Trousers and boots. */
const legs = (a, b, boot, bare) => both(f('M42 278 H80 L78 330 L74 440 H46Z', a)) + f('M80 278 H118 L114 440 H86 L82 330Z', b) + (bare ? both(f('M46 400 L44 392 L52 398 L58 388 L66 400 L76 390 L74 452 H48Z', SKIN_D) + f('M48 448 H75 L76 464 Q58 470 34 466 Q34 454 48 448Z', SKIN)) : both(f('M45 392 H77 L76 466 H34 Q32 452 46 446Z', boot[0]) + f('M34 466 H77 V459 H33Z', INK, 0.55) + l('M45 398 H77', boot[1], 4)));
export const FEET = {
  bare: ([a, b]) => legs(a, b, null, true),
  boots: ([a, b], t) => legs(a, b, t),
  greaves: ([a, b], t) => legs(a, b, t) + both(f('M44 372 Q60 362 78 372 L76 452 H47Z', t[0]) + l('M61 368 V448', t[1], 3) + f('M46 366 Q61 352 77 366 L74 382 Q61 390 48 382Z', t[0]) + l('M48 380 Q61 388 74 380', t[1], 2.4)),
};
export const CAPES = {
  none: () => '',
  torn: ([a, b]) => f('M46 126 Q20 140 14 250 L10 380 L24 366 L32 392 L46 372 L62 396 L80 376 L96 400 L110 374 L124 390 L134 366 L150 384 L146 250 Q140 140 114 126Z', b) + f('M46 126 Q20 140 14 250 L10 380 L24 366 L30 250Z', a),
  long: ([a, b], t) => f('M46 122 Q12 136 2 260 L-10 448 Q80 470 170 448 L158 260 Q148 136 114 122Z', b) + f('M46 122 Q12 136 2 260 L-10 448 Q6 454 22 456 L34 240Z', a) + l('M-10 446 Q80 468 170 446', t[0], 5),
  ermine: ([a, b]) => f('M46 122 Q8 136 -4 260 L-22 452 Q80 480 182 452 L164 260 Q152 136 114 122Z', b) + f('M46 122 Q8 136 -4 260 L-22 452 Q0 460 18 462 L32 240Z', a) + l('M-20 450 Q80 476 180 450', WHITE[0], 15) + [-6, 22, 52, 82, 112, 142, 168].map((x) => f(`M${x} ${462 - Math.abs(x - 80) * 0.11} l3 -8 3 8Z`, INK)).join(''),
};
const ermineCollar = f('M50 112 Q14 118 2 154 Q30 180 80 176 Q130 180 158 154 Q146 118 110 112 Q80 134 50 112Z', WHITE[0]) + f('M110 112 Q146 118 158 154 Q136 172 108 176 Q112 140 110 112Z', WHITE[1]) + [[22, 146], [42, 158], [40, 134], [64, 166], [66, 146], [98, 146], [96, 166], [120, 134], [120, 158], [140, 146]].map(([x, y]) => f(`M${x} ${y} l2.5 -8 2.5 8Z`, INK)).join('') + l('M56 122 Q80 142 104 122', GOLD[0], 4);
/** Weapons, drawn with the hand at (0, 0), pointing up. */
export const WEAPONS = {
  none: () => '',
  stick: ([a, b]) => l('M3 176 Q-3 60 2 0 Q-5 -80 3 -168', b, 8) + l('M1 176 Q-5 60 0 0 Q-7 -80 1 -168', a, 4) + l('M-1 -90 L-13 -108', b, 5),
  pitchfork: ([a, b], t) => l('M0 176 V-140', b, 7) + l('M-1.5 176 V-140', a, 3.5) + l('M-20 -186 V-154 Q-20 -138 0 -138 Q20 -138 20 -154 V-186 M0 -138 V-190', t[1], 5),
  scythe: ([a, b], t) => l('M4 176 Q-6 40 2 -178', b, 7) + l('M2 176 Q-8 40 0 -178', a, 3.5) + f('M2 -180 Q-52 -190 -84 -130 Q-46 -160 2 -162Z', t[0]) + l('M2 -164 Q-46 -160 -82 -132', t[1], 2.4),
  axe: ([a, b], t) => l('M0 96 V-120', b, 8) + l('M-1.5 96 V-120', a, 4) + f('M-4 -112 Q-34 -128 -48 -112 Q-54 -86 -40 -64 Q-26 -82 -4 -82Z', t[0]) + f('M-48 -112 Q-54 -86 -40 -64 L-36 -70 Q-46 -88 -42 -109Z', '#fff', 0.6) + l('M0 -124 V-134', t[1], 6),
  battleaxe: ([a, b], t) => l('M0 120 V-140', b, 8) + l('M-1.5 120 V-140', a, 4) + both2(f('M-4 -132 Q-40 -154 -58 -130 Q-64 -96 -46 -66 Q-30 -92 -4 -92Z', t[0]) + f('M-58 -130 Q-64 -96 -46 -66 L-41 -72 Q-54 -96 -50 -127Z', '#fff', 0.55)) + f('M-6 -138 L0 -166 L6 -138Z', t[1]),
  mace: ([a, b], t) => l('M0 60 V-90', b, 8) + l('M-1.5 60 V-90', a, 4) + dot(0, -106, 21, t[1]) + dot(-4, -110, 16, t[0]) + [0, 45, 90, 135, 180, 225, 270, 315].map((d) => `<path d="M-5 -124 L0 -140 L5 -124Z" fill="${t[1]}" transform="rotate(${d} 0 -106)"/>`).join(''),
  spear: ([a, b], t) => l('M0 178 V-160', b, 7) + l('M-1.5 178 V-160', a, 3.5) + f('M0 -210 L-12 -172 L0 -156 L12 -172Z', t[1]) + f('M0 -210 L-12 -172 L0 -156Z', t[0]) + l('M-6 -154 H6', '#8f3b34', 7),
  sword: ([a, b], t) => f('M-7 -16 L-6 -132 L0 -150 L6 -132 L7 -16Z', b) + f('M-7 -16 L-6 -132 L0 -150 V-16Z', a) + f('M-24 -20 Q0 -12 24 -20 L25 -11 Q0 -3 -25 -11Z', t[0]) + l('M0 -8 V18', '#3b2a1e', 8) + dot(0, 25, 7, t[0]),
  greatsword: ([a, b], t) => f('M-10 -18 L-9 -172 L0 -198 L9 -172 L10 -18Z', b) + f('M-10 -18 L-9 -172 L0 -198 V-18Z', a) + l('M0 -30 V-150', t[1], 2.4) + f('M-36 -24 L-30 -34 Q0 -16 30 -34 L36 -24 Q0 -2 -36 -24Z', t[0]) + l('M0 -8 V30', '#3b2a1e', 9) + dot(0, 38, 9, t[0]) + gem(0, -20, 7, '#c8433f'),
};
function both2(m) { return `${m}<g transform="scale(-1 1)">${m}</g>`; }
/** Shields, centred on the forearm. */
export const SHIELDS = {
  none: () => '',
  round: ([a, b], t) => dot(0, 0, 42, t[1]) + dot(0, 0, 37, a) + f('M0 -37 A37 37 0 0 1 0 37Z', b) + dot(0, 0, 11, t[1]) + dot(-2, -2, 8, t[0]),
  heater: ([a, b], t) => f('M-40 -48 H40 V-2 Q38 42 0 66 Q-38 42 -40 -2Z', t[0]) + f('M-34 -42 H34 V-2 Q32 37 0 58 Q-32 37 -34 -2Z', a) + f('M0 -42 H34 V-2 Q32 37 0 58Z', b),
  kite: ([a, b], t) => f('M0 -62 Q40 -58 40 -20 Q36 40 0 92 Q-36 40 -40 -20 Q-40 -58 0 -62Z', t[0]) + f('M0 -55 Q33 -52 33 -19 Q30 36 0 79 Q-30 36 -33 -19 Q-33 -52 0 -55Z', a) + f('M0 -55 Q33 -52 33 -19 Q30 36 0 79Z', b),
  tower: ([a, b], t) => f('M-38 -70 Q0 -84 38 -70 V70 Q0 84 -38 70Z', t[0]) + f('M-31 -63 Q0 -75 31 -63 V63 Q0 75 -31 63Z', a) + f('M0 -70 Q18 -69 31 -63 V63 Q18 69 0 70Z', b) + l('M-31 0 H31', t[0], 5),
};
const crest = f('M-15 20 H15 L12 11 Q8 -2 4 -10 A8.5 8.5 0 1 0 -4 -10 Q-8 -2 -12 11Z', GOLD[0]);

// ---------- his ranks, from hut to throne ----------
const WOOD = ['#8f6d4a', '#5e4530'];
/** One look per size of your home (realm.js homeStage), plus the crown at the very end. */
export const RANKS = [
  { name: 'Peasant', look: 'Rags, bare feet and a stick', beard: 'stubble', hair: 'wild', dirt: true, head: ['hood', ['#7d7052', '#5d523b']], chest: ['rags', ['#8a7c5c', '#675b41']], feet: ['bare', ['#5f5444', '#4a4135']], weapon: ['stick', WOOD] },
  { name: 'Labourer', look: 'A patched smock', beard: 'stubble', hair: 'wild', dirt: true, chest: ['patched', ['#8f8264', '#6c6148']], feet: ['bare', ['#5f5444', '#4a4135']], weapon: ['stick', WOOD] },
  { name: 'Cottager', look: 'A clean shirt and his first boots', beard: 'stubble', hair: 'wild', head: ['straw', ['#cdaa64', '#9d7d42']], chest: ['shirt', ['#6b5a44', '#4f4232'], WOOD], feet: ['boots', ['#5c5546', '#474136'], ['#5a4130', '#3d2c20']], weapon: ['pitchfork', WOOD, STEEL] },
  { name: 'Freeman', look: 'A wool tunic with a proper belt', beard: 'stubble', hair: 'short', head: ['cap', ['#5c6b55', '#434f3e']], chest: ['tunic', ['#5f7360', '#465646'], ['#b9995c', '#4a3526']], feet: ['boots', ['#574d40', '#423a30'], ['#5a4130', '#3d2c20']], weapon: ['axe', WOOD, STEEL] },
  { name: 'Farmer', look: 'A leather jerkin and a felt hat', beard: 'short', hair: 'short', head: ['felt', ['#6d5238', '#4d3926'], ['#a9483c', '#7c322a']], chest: ['jerkin', ['#7a573a', '#573d29'], ['#c9a45a', '#8f7038']], feet: ['boots', ['#5b5648', '#454137'], ['#4a3426', '#2f211a']], weapon: ['scythe', WOOD, STEEL] },
  { name: 'Squire', look: 'A blue doublet and a feather in his cap', beard: 'short', hair: 'short', head: ['feather', ['#3f5f7d', '#2c455c'], GOLD], chest: ['doublet', ['#446785', '#314c64'], GOLD], feet: ['boots', ['#4b4a50', '#38373d'], ['#4a3426', '#2f211a']], weapon: ['sword', STEEL, ['#a9804a', '#7a5a32']] },
  { name: 'Captain', look: 'A padded coat over chain mail', beard: 'short', hair: 'under', head: ['coif', STEEL], chest: ['mail', ['#8a4138', '#672f29'], GOLD], feet: ['boots', ['#4b4a50', '#38373d'], ['#4a3426', '#2f211a']], weapon: ['spear', WOOD, STEEL], shield: ['round', ['#8a4138', '#672f29'], STEEL] },
  { name: 'Knight', look: 'Steel, a surcoat and an open helm', beard: 'short', hair: 'under', head: ['helm', STEEL, GOLD], chest: ['tabard', ['#a33c37', '#7b2b29'], GOLD], feet: ['greaves', ['#56585f', '#404248'], STEEL], weapon: ['sword', STEEL, GOLD], shield: ['heater', ['#a33c37', '#7b2b29'], GOLD], crest: true },
  { name: 'Lord', look: 'A long coat with a fur collar', beard: 'full', hair: 'long', head: ['circlet', STEEL, ['#4f9fc4', '#35708c']], chest: ['coat', ['#3c5463', '#2a3c48'], GOLD], feet: ['boots', ['#3c3d44', '#2c2d33'], ['#3a2a20', '#251a14']], cape: ['long', ['#2f4552', '#22333d'], STEEL], weapon: ['sword', STEEL, GOLD] },
  { name: 'Duke', look: 'Robes, a gold chain and a coronet', beard: 'full', hair: 'long', head: ['coronet', GOLD, ['#4f9fc4', '#35708c']], chest: ['robe', ['#5b2f4c', '#432238'], ['#d9cfb8', '#b3a88f']], feet: ['boots', ['#3c3d44', '#2c2d33'], ['#3a2a20', '#251a14']], cape: ['long', ['#4a263e', '#351a2c'], GOLD], weapon: ['sword', STEEL, GOLD] },
  { name: 'Prince', look: 'Full plate and a winged helm', beard: 'full', hair: 'under', head: ['winged', STEEL, GOLD], chest: ['plate', ['#ccd4db', '#939eaa'], GOLD], feet: ['greaves', ['#5b606a', '#444952'], ['#ccd4db', '#939eaa']], cape: ['long', ['#8f2f30', '#6a2224'], GOLD], weapon: ['greatsword', ['#e2e9ee', '#aab5c0'], GOLD], shield: ['kite', ['#8f2f30', '#6a2224'], GOLD], crest: true },
  { name: 'King', look: 'Shining armour, ermine and the crown', beard: 'full', hair: 'long', head: ['crown', GOLD, ['#9d2f35', '#742228']], chest: ['royal', ['#e3e8ec', '#a5afba'], GOLD], feet: ['greaves', ['#666b75', '#4d525b'], ['#e3e8ec', '#a5afba']], cape: ['ermine', ['#a5282e', '#761c22']], weapon: ['greatsword', ['#f1f6f9', '#b9c6d1'], GOLD], shield: ['kite', ['#a5282e', '#761c22'], GOLD], crest: true, ermine: true },
];
const HOME_RANK = [0, 1, 4, 7, 10, 16, 22, 28, 34, 40, 46, 50];
/** His rank after n finished roads. */
export const rankAt = (n) => { let k = 0; HOME_RANK.forEach((x, i) => { if (n >= x) k = i; }); return k; };
export const nextRankAt = (rank) => HOME_RANK[rank + 1] ?? null;

let lit = (slot, art) => { const S = { head: HEADS, chest: CHESTS, feet: FEET, cape: CAPES, weapon: WEAPONS, shield: SHIELDS }[slot]; return S[art[0]] ? S[art[0]](art[1], art[2] || GOLD) : ''; };
/** gear.js teaches him how to wear things that glow. */
export const setLight = (fn) => { lit = fn; };
const part = (slot, p) => (p ? (p[3] ? lit(slot, p, p[3], p[4]) : { head: HEADS, chest: CHESTS, feet: FEET, cape: CAPES, weapon: WEAPONS, shield: SHIELDS }[slot][p[0]](p[1], p[2] || GOLD)) : '');
/** What he has on: his rank's clothes, with any gear on top. gear: { head, chest, feet, cape, weapon, shield } as [kind, colours, trim]. */
const outfit = (rank, gear = {}) => { const R = RANKS[Math.max(0, Math.min(RANKS.length - 1, rank))]; const o = { ...R }; for (const k of ['head', 'chest', 'feet', 'cape', 'weapon', 'shield']) if (gear[k]) { o[k] = gear[k]; if (k === 'chest') o.ermine = false; if (k === 'shield') o.crest = false; if (k === 'cape') o.ermine = false; } return o; };

function head(o, m) {
  const kind = o.head ? o.head[0] : 'none';
  const covered = HIDES_HAIR.has(kind);
  const hair = covered ? hairs.under : hairs[o.hair];
  const visor = kind === 'greathelm', faceless = kind === 'sack';
  return `<g class="vk-head"><g transform="translate(0 ${m.drop || 0}) rotate(${m.tilt || 0} 80 112)">
    ${covered ? '' : f('M47 64 Q38 60 40 72 Q42 84 50 84ZM113 64 Q122 60 120 72 Q118 84 110 84Z', SKIN_D)}
    ${f('M46 60 Q46 26 80 26 Q114 26 114 60 L112 86 Q108 110 80 121 Q52 110 48 86Z', SKIN)}
    ${f('M94 28 Q114 34 114 60 L112 86 Q108 110 80 121 Q100 104 101 82 Q104 62 94 28Z', SKIN_D, 0.5)}
    ${f('M80 62 Q79 72 74 80 Q80 85.5 88 81 Q84 72 84 62Z', SKIN_D, 0.75)}
    ${faceless ? '' : beards[o.beard]}${o.dirt ? dirt : ''}${faceless ? '' : m.f}${visor ? '' : hair}${part('head', o.head)}</g></g>`;
}

function body(o, m, face = head) {
  return `${part('cape', o.cape)}
  ${o.weapon ? `<g class="hero-weapon" transform="translate(13 282) rotate(-4)">${part('weapon', o.weapon)}</g>` : ''}
  ${part('feet', o.feet)}
  ${f('M56 106 H104 V134 Q80 148 56 134Z', SKIN_D)}
  ${part('chest', o.chest)}${o.ermine ? ermineCollar : ''}
  ${both(f('M2 274 Q0 262 14 262 Q28 262 27 276 Q27 292 14 293 Q2 292 2 274Z', SKIN) + l('M8 282 h12', SKIN_D, 1.6))}
  ${o.shield ? `<g transform="translate(148 246)">${part('shield', o.shield)}${o.crest ? crest : ''}</g>` : ''}
  ${face(o, m)}`;
}
/** For the other people in this country (folk.js): the same body with another head. */
export const kit = { eye, brow, body, part, HIDES_HAIR };
const tidy = (s) => s.replace(/(\.\d)00\b/g, '$1');

/** The portrait beside the board. */
export function portraitSvg(mood = 'idle', rank = 0, gear = {}) {
  const m = MOODS[mood] || MOODS.idle;
  return tidy(`<svg class="vk vk-${mood}" viewBox="14 -18 132 150" preserveAspectRatio="xMidYMin slice" aria-hidden="true">${body(outfit(rank, gear), m)}</svg>`);
}
/** The whole figure, head to toe. */
export function heroSvg(rank = 0, { mood = 'idle', gear = {} } = {}) {
  const m = MOODS[mood] || MOODS.idle;
  return tidy(`<svg class="vk vk-${mood} hero-full" viewBox="-60 -30 280 520" aria-hidden="true"><ellipse cx="80" cy="468" rx="92" ry="13" fill="#000" opacity=".3"/>${body(outfit(rank, gear), m)}</svg>`);
}

/** Live portrait: set an expression for a while, then settle back. */
export class Guide {
  constructor(root, { rest = 'idle' } = {}) {
    this.root = root; this.rest = rest; this.mood = null; this.timer = 0; this.nap = 0; this.rank = 0; this.gear = {};
    root.classList.add('viktor');
    this.set(rest);
  }

  /** Change his clothes. */
  dress(rank, gear = {}) {
    const key = rank + JSON.stringify(gear);
    if (key === this.key) return;
    this.key = key; this.rank = rank; this.gear = gear;
    this.set(this.mood || this.rest);
  }

  set(mood, ms = 0) {
    clearTimeout(this.timer);
    this.root.innerHTML = portraitSvg(mood, this.rank, this.gear); // constants only, never user data
    this.mood = mood;
    this.root.dataset.mood = mood;
    if (ms) this.timer = setTimeout(() => this.set(this.rest), ms);
    this.awake();
  }

  /** Dozes off after a long quiet spell; any tap or mood wakes him. */
  awake() {
    clearTimeout(this.nap);
    this.nap = setTimeout(() => { if (this.root.isConnected && this.mood === this.rest) this.set('sleep'); }, 90000);
  }

  /** Look toward a point on the screen. */
  look(x, y) {
    if (this.mood === 'sleep') this.set(this.rest);
    this.awake();
    const r = this.root.getBoundingClientRect();
    if (!r.width) return;
    const dx = x - (r.left + r.width / 2), dy = y - (r.top + r.height * 0.45);
    const d = Math.hypot(dx, dy) || 1, k = Math.min(1, d / 60);
    this.root.style.setProperty('--lx', `${(dx / d) * k * 3}px`);
    this.root.style.setProperty('--ly', `${(dy / d) * k * 1.8}px`);
  }

  stop() { clearTimeout(this.timer); clearTimeout(this.nap); }
}

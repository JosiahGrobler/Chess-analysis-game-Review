// The people on the road: faces built from the same kind of shapes as Bram's, but none of them his.
// Each look comes from questbook.js. Constants only, no user data.
import { kit } from './hero.js';
import './gear.js';

const INK = '#17191e';
const f = (d, c, o) => `<path d="${d}" fill="${c}"${o ? ` opacity="${o}"` : ''}/>`;
const l = (d, c, w = 2, o) => `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"${o ? ` opacity="${o}"` : ''}/>`;
/** Skin: [light, shade, lips]. The last one belongs to those who shouldn't be up. */
const SKIN = [['#e6bd9c', '#c39271', '#a86260'], ['#d9a882', '#b27e5c', '#99584f'], ['#c79068', '#9c6946', '#8a4c42'], ['#a97350', '#805236', '#74403a'], ['#84543a', '#613a27', '#5d302c'], ['#66412e', '#48291c', '#47231f'], ['#a8bcae', '#7a9184', '#5f7a72']];
const TINT = { black: ['#2c2829', '#1a1718', '#4b4546'], brown: ['#5d3f2a', '#40291a', '#7c5a40'], red: ['#a3522c', '#77381d', '#c67444'], fair: ['#cda863', '#a07d40', '#e6cb92'], grey: ['#8c8b88', '#65645f', '#b3b1ac'], white: ['#dedbd2', '#b1ada1', '#f3f1ea'] };

const HAIR = {
  none: () => '', bald: ([a]) => l('M48 72 Q46 66 47 60 M112 72 Q114 66 113 60', a, 3),
  short: ([a, b, c]) => f('M44 70 Q38 24 78 14 Q120 12 117 66 L112 70 Q112 52 104 40 Q84 46 62 36 Q50 48 49 70Z', a) + f('M98 17 Q120 24 117 66 L112 70 Q112 52 104 40 Q106 28 98 17Z', b) + l('M58 28 Q74 20 92 23', c, 2.2),
  wild: ([a, b, c]) => f('M42 86 L34 74 L40 66 L30 54 L40 46 L36 30 L50 30 L54 14 L68 20 L80 6 L90 18 L108 10 L108 28 L124 32 L117 46 L130 58 L118 66 L126 78 L116 88 L111 62 Q104 46 96 44 L86 50 L78 40 L64 50 L56 44 Q48 56 48 86Z', a) + f('M90 18 L108 10 L108 28 L124 32 L117 46 L130 58 L118 66 L126 78 L116 88 L111 62 Q104 40 90 18Z', b) + l('M60 28 Q72 20 84 26', c, 2.2),
  fringe: ([a, b, c]) => f('M45 54 Q34 60 38 84 L46 92 L50 62ZM115 54 Q126 60 122 84 L114 92 L110 62Z', a) + f('M115 54 Q126 60 122 84 L114 92 L112 70Z', b) + l('M41 66 q-3 8 1 16 M118 64 q4 8 0 18', c, 1.8),
  tonsure: ([a, b, c]) => f('M44 74 Q38 40 54 30 Q48 44 60 42 Q80 34 100 42 Q112 44 106 30 Q122 40 116 74 L111 72 Q111 58 104 50 Q80 42 56 50 Q49 58 49 72Z', a) + f('M106 30 Q122 40 116 74 L111 72 Q111 58 104 50 Q112 44 106 30Z', b) + l('M52 44 Q80 34 108 44', c, 1.6),
  long: ([a, b, c]) => f('M42 128 Q28 62 46 32 Q60 10 84 13 Q114 16 119 46 Q126 88 120 128 L108 120 Q117 70 104 42 Q84 48 66 38 Q50 52 52 118Z', a) + f('M100 18 Q117 28 119 46 Q126 88 120 128 L108 120 Q117 70 104 42Z', b) + l('M54 34 Q72 20 94 24 M46 62 Q42 90 48 116', c, 2.2),
  bob: ([a, b, c]) => f('M42 98 Q30 40 54 20 Q80 6 106 20 Q130 40 118 98 L106 96 Q114 62 104 44 L54 44 Q46 62 54 96Z', a) + f('M106 20 Q130 40 118 98 L106 96 Q114 62 104 44 L98 16Z', b) + l('M52 34 Q76 22 102 30', c, 2.2),
  curly: ([a, b, c]) => [[48, 62, 11], [44, 46, 12], [52, 30, 13], [68, 20, 13], [86, 17, 14], [104, 25, 13], [115, 40, 12], [116, 58, 11], [62, 36, 9], [80, 33, 9], [98, 38, 9]].map(([x, y, r], i) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${x > 95 ? b : a}"/>`).join('') + l('M50 26 q6 -6 12 0 M70 14 q8 -5 14 1 M44 44 q3 -7 9 -4', c, 2),
  afro: ([a, b, c]) => f('M44 82 Q14 66 28 34 Q40 -10 82 -8 Q126 -8 134 36 Q146 68 116 82 L112 62 Q104 40 80 40 Q56 40 48 62Z', a) + f('M94 -7 Q126 -4 134 36 Q146 68 116 82 L112 62 Q108 48 98 43 Q112 16 94 -7Z', b) + l('M40 30 q6 -8 12 -2 M58 8 q8 -6 14 1 M34 54 q4 -7 10 -3 M84 18 q7 -6 12 1', c, 2),
  bun: ([a, b, c]) => f('M80 -20 Q102 -20 102 0 Q102 16 80 16 Q58 16 58 0 Q58 -20 80 -20Z', a) + f('M86 -20 Q102 -18 102 0 Q102 14 88 16 Q98 0 86 -20Z', b) + f('M44 74 Q38 14 80 12 Q122 14 116 74 L111 68 Q110 48 98 38 Q80 30 62 38 Q50 48 49 68Z', a) + f('M94 14 Q122 20 116 74 L111 68 Q110 48 98 38Z', b) + l('M62 26 Q72 18 80 14 M98 26 Q90 18 80 14 M66 -4 Q80 -14 94 -4', c, 1.8),
  updo: ([a, b, c]) => f('M40 40 Q30 6 60 -10 Q92 -30 114 -8 Q136 12 118 50 L114 70 Q112 48 100 38 Q80 32 60 38 Q48 48 46 72 Q38 60 40 40Z', a) + f('M104 -14 Q136 4 118 50 L114 70 Q112 48 100 38 Q118 14 104 -14Z', b) + l('M52 18 Q70 -8 100 2 M48 32 Q72 8 108 18', c, 2.2) + l('M116 68 Q122 84 114 98', a, 3.4),
  braid: ([a, b, c]) => f('M44 76 Q36 14 80 12 Q124 14 116 76 L111 70 Q112 46 82 30 Q50 46 49 70Z', a) + f('M94 14 Q124 20 116 76 L111 70 Q112 46 82 30Z', b) + [0, 1, 2, 3, 4].map((i) => f(`M${113 + i * 2} ${76 + i * 17}q14 2 12 12 q-4 10 -14 8 q-10 -4 -8 -12 q2 -8 10 -8Z`, i % 2 ? b : a)).join('') + f('M117 160 l10 0 2 16 -8 6 -6 -8Z', a) + l('M58 28 Q70 18 82 17', c, 2),
  ponytail: ([a, b, c]) => f('M112 34 Q142 30 142 66 Q142 110 128 134 Q128 90 114 62Z', b) + f('M44 70 Q40 16 82 13 Q122 16 116 66 L111 66 Q110 46 98 36 Q78 32 60 38 Q50 48 49 70Z', a) + f('M96 15 Q122 22 116 66 L111 66 Q110 46 98 36Z', b) + l('M58 30 Q78 18 104 28', c, 2),
  under: ([a]) => f('M44 74 Q42 58 48 46 L52 74ZM116 74 Q118 58 112 46 L108 74Z', a),
};
const BEARD = {
  stubble: ([a]) => f('M47 80 Q52 90 60 92 Q80 86 100 92 Q108 90 113 80 L112 90 Q108 112 80 121 Q52 112 48 90Z', a, 0.3),
  short: ([a, b]) => f('M47 74 Q51 88 59 92 Q68 86 80 88 Q92 86 101 92 Q109 88 113 74 L112 92 Q108 116 80 125 Q52 116 48 92Z', a) + f('M101 92 Q109 88 113 74 L112 92 Q108 116 80 125 Q98 110 101 92Z', b),
  full: ([a, b, c]) => f('M46 70 Q50 88 58 91 Q68 85 80 87.5 Q92 85 102 91 Q110 88 114 70 L115 100 Q116 136 80 152 Q44 136 45 100Z', a) + f('M102 91 Q110 88 114 70 L115 100 Q116 136 80 152 Q104 124 102 91Z', b) + l('M64 114 Q68 128 74 136 M94 112 Q92 128 86 138', c, 2),
  goatee: ([a, b]) => f('M68 104 Q80 110 92 104 L89 122 L80 138 L71 122Z', a) + f('M80 107 Q86 107 92 104 L89 122 L80 138Z', b) + f('M62 95 Q70 86 80 91 Q90 86 98 95 Q88 95 80 94 Q72 95 62 95Z', a),
  moustache: ([a, b]) => f('M80 88 Q66 82 54 96 Q46 100 42 92 Q46 110 62 104 Q74 102 80 94Z', a) + f('M80 88 Q94 82 106 96 Q114 100 118 92 Q114 110 98 104 Q86 102 80 94Z', b),
};

function faceOf(o) {
  return () => {
    const [sk, sd, lip] = SKIN[o.skin], hair = TINT[o.tint || 'brown'], kind = o.head ? o.head[0] : 'none', covered = kit.HIDES_HAIR.has(kind);
    const eyeH = o.eyes === 'wide' ? 7.2 : o.eyes === 'closed' ? 0 : o.eyes === 'tired' ? 3.4 : o.young ? 5.8 : 4.6;
    const iris = o.eyes === 'gold' ? '#f0b93c' : o.skin === 6 ? '#dff5ea' : ['#5d7348', '#4f7394', '#6a4a30'][(o.skin + (o.old || 0) + (o.soft || 0)) % 3];
    let eyes = kit.eye(65, eyeH) + (o.patch ? '' : kit.eye(95, eyeH));
    eyes = eyes.split('#5d7348').join(iris);
    if (o.eyes === 'gold' || o.skin === 6) eyes = `<circle cx="65" cy="67" r="14" fill="${iris}" opacity=".2"/><circle cx="95" cy="67" r="14" fill="${iris}" opacity=".2"/>${eyes}`;
    const [bo, bm, bi] = o.brow === 'hard' ? [-2, 2, 5] : o.brow === 'sly' ? [-3, -5, 2] : o.eyes === 'tired' ? [3, 0, -2] : o.eyes === 'wide' ? [-4, -9, -5] : [0, -1, 0];
    const brows = (kit.brow(bo, bm, bi, -1) + kit.brow(o.brow === 'sly' ? 1 : bo, o.brow === 'sly' ? 1 : bm, bi, 1)).split('#50331f').join(hair[o.tint === 'white' || o.tint === 'fair' ? 1 : 0]).split('stroke-width="4.2"').join(`stroke-width="${o.soft ? 2.6 : 4.4}"`);
    const jaw = o.soft ? ['M46 60 Q46 26 80 26 Q114 26 114 60 L111 82 Q104 106 80 120 Q56 106 49 82Z', 'M94 28 Q114 34 114 60 L111 82 Q104 106 80 120 Q100 100 101 80 Q104 60 94 28Z'] : ['M46 60 Q46 26 80 26 Q114 26 114 60 L112 86 Q108 110 80 121 Q52 110 48 86Z', 'M94 28 Q114 34 114 60 L112 86 Q108 110 80 121 Q100 104 101 82 Q104 62 94 28Z'];
    const mouth = o.brow === 'sly' ? 'M70 101 Q84 105 93 95' : o.brow === 'hard' || o.eyes === 'tired' ? 'M70 100 Q80 97 90 100' : o.skin === 6 ? 'M70 99 Q80 103 90 99' : 'M70 98 Q80 104 91 97';
    return `<g class="vk-head">
      ${covered ? '' : f('M47 64 Q38 60 40 72 Q42 84 50 84ZM113 64 Q122 60 120 72 Q118 84 110 84Z', sd)}${f(jaw[0], sk)}${f(jaw[1], sd, 0.5)}
      ${f(o.soft ? 'M80 64 Q79 73 75 80 Q80 84 87 80 Q83 73 83 64Z' : 'M80 62 Q78 72 72 80 Q80 87 90 81 Q85 72 85 62Z', sd, 0.75)}
      ${o.old ? l('M64 44 Q80 40 97 44 M66 50 Q80 47 95 50 M60 88 Q55 96 60 104 M100 88 Q105 96 100 104 M52 74 l6 3 M108 74 l-6 3', sd, 1.7) : ''}
      ${o.eyes === 'tired' ? l('M57 76 Q65 81 73 76 M87 76 Q95 81 103 76', sd, 2) : ''}${o.young ? [[58, 82], [64, 85], [70, 82], [90, 82], [96, 85], [102, 82]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="1.5" fill="${sd}"/>`).join('') : ''}
      ${o.beard ? BEARD[o.beard](hair) : ''}${eyes}${o.soft ? l('M56 66 L51 62 M104 66 L109 62', INK, 2) : ''}${brows}${l(mouth, lip, o.soft ? 4.4 : 3.1)}
      ${o.scar ? l('M101 48 L92 84', '#f0d3c0', 2.2, 0.75) + l('M94 60 l7 3 M92 70 l7 3', '#f0d3c0', 1.6, 0.6) : ''}
      ${o.specs ? `<circle cx="65" cy="68" r="12.500" fill="#fff" fill-opacity=".1" stroke="${INK}" stroke-width="2.600"/><circle cx="95" cy="68" r="12.500" fill="#fff" fill-opacity=".1" stroke="${INK}" stroke-width="2.600"/>` + l('M77 66 Q80 63 83 66 M52 66 L46 63 M108 66 L114 63', INK, 2.4) : ''}
      ${o.patch ? f('M84 58 Q95 54 107 59 Q108 76 96 78 Q84 76 84 58Z', INK) + l('M84 59 L50 40 M107 59 L114 54', INK, 2.6) : ''}
      ${covered ? HAIR.under(hair) : (HAIR[o.hair] || HAIR.short)(hair)}${kit.part('head', o.head)}
      ${o.wet ? l('M54 122 v10 M70 140 v12 M92 146 v9 M108 124 v13', '#6fcfe4', 3.4) : ''}</g>`;
  };
}

const LEGS = ['boots', ['#4a453c', '#353129'], ['#46352a', '#2e221b']];
function person(look) {
  const o = { feet: LEGS, ...look };
  const [sk, sd] = SKIN[o.skin];
  const m = kit.body(o, {}, faceOf(o)).split('#d6a27c').join(sk).split('#ae7857').join(sd);
  const sx = o.thin ? 0.9 : o.round ? 1.13 : 1;
  return sx === 1 ? m : `<g transform="translate(${80 - 80 * sx} 0) scale(${sx} 1)">${m}</g>`;
}
/** Head and shoulders. */
export const folkFace = (look) => `<svg class="folk" viewBox="-4 -36 168 200" preserveAspectRatio="xMidYMin slice" aria-hidden="true">${person(look)}</svg>`;
/** Standing on the road. */
export const folkSvg = (look) => `<svg class="folk full" viewBox="-60 -60 280 550" aria-hidden="true"><ellipse cx="80" cy="468" rx="88" ry="13" fill="#000" opacity=".3"/>${person(look)}</svg>`;

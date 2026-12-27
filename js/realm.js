// Your home: one tiny hut that grows into a walled kingdom. Every finished road of 20 puzzles builds the
// next thing on the list, 50 in all. Everything is drawn here from numbers (no image files, no user text).

const f1 = (n) => Math.round(n * 10) / 10;
const P = (pts) => pts.map(([x, y], i) => `${i ? 'L' : 'M'}${f1(x)} ${f1(y)}`).join('') + 'Z';
const fill = (d, c, o) => `<path d="${d}" fill="${c}"${o ? ` opacity="${o}"` : ''}/>`;
const poly = (c, ...pts) => fill(P(pts), c);
const line = (c, w, ...pts) => `<path d="${pts.map(([x, y], i) => `${i ? 'L' : 'M'}${f1(x)} ${f1(y)}`).join('')}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
const ground = (x, y, w) => `<ellipse cx="${f1(x)}" cy="${f1(y)}" rx="${f1(w)}" ry="${f1(Math.max(1.2, w * 0.11))}" fill="#000" opacity=".22"/>`;

/** Building colours, lit side first. A kingdom can bring its own set. */
export const HOME_STYLE = {
  wood: ['#8a6a4c', '#5f4634'], daub: ['#d3c4a4', '#a8977a'], thatch: ['#b39257', '#85683c'], roof: ['#a0523f', '#743729'],
  stone: ['#a9aba5', '#767b7a'], slate: ['#4d6478', '#344758'], dark: '#241f1f', glow: '#ffd184', banner: ['#b8433a', '#8a2d2a'], gold: ['#e8c06a', '#b98d3c'], leaf: ['#6f8f5a', '#4b6a45'],
};

// ---------- building blocks ----------
/** A house seen from the corner: gable end on the left (lit), long side on the right. x = left edge, y = ground. */
function house(S, x, y, { f = 12, s = 14, h = 9, r = 9, wall = S.daub, roof = S.thatch, door = true, chim = false, wins = 1, beams = false } = {}) {
  const ax = x + f / 2, ay = y - h - r;
  let o = ground(x + (f + s) / 2, y, (f + s) * 0.62);
  if (chim) o += poly(S.stone[1], [ax + s * 0.6, ay + 3], [ax + s * 0.6, ay - r * 0.42], [ax + s * 0.6 + f * 0.24, ay - r * 0.42], [ax + s * 0.6 + f * 0.24, ay + 4]);
  o += poly(wall[1], [x + f, y], [x + f, y - h], [x + f + s, y - h], [x + f + s, y]);
  o += poly(wall[0], [x, y], [x, y - h], [ax, ay], [x + f, y - h], [x + f, y]);
  o += poly(roof[1], [ax - 0.4, ay - 1], [ax + s, ay - 1], [x + f + s + f * 0.12, y - h + r * 0.16], [x + f + f * 0.1, y - h + r * 0.16]);
  o += line(roof[0], Math.max(1.2, f * 0.13), [x - f * 0.1, y - h + r * 0.14], [ax, ay - 0.6], [x + f * 1.08, y - h + r * 0.14]);
  if (beams) o += line(S.wood[1], 0.8, [x + 0.5, y], [x + 0.5, y - h], [x + f - 0.5, y - h], [x + f - 0.5, y]) + line(S.wood[1], 0.7, [ax, ay + 2], [ax, y - h]) + line(S.wood[1], 0.7, [x + f + s * 0.5, y], [x + f + s * 0.5, y - h]);
  if (door) o += poly(S.dark, [ax - f * 0.14, y], [ax - f * 0.14, y - h * 0.62], [ax + f * 0.14, y - h * 0.62], [ax + f * 0.14, y]);
  for (let i = 0; i < wins; i++) { const wx = x + f + (s / (wins + 1)) * (i + 1); o += `<rect x="${f1(wx - f * 0.09)}" y="${f1(y - h * 0.72)}" width="${f1(f * 0.18)}" height="${f1(h * 0.32)}" fill="${S.glow}"/>`; }
  return o;
}
const slit = (S, x, y, w = 1.8, h = 5) => `<path d="M${f1(x - w / 2)} ${f1(y)}v${-f1(h - 1)}q${f1(w / 2)} -1.8 ${f1(w)} 0v${f1(h - 1)}Z" fill="${S.glow}"/>`;
const merlons = (x0, x1, y, m, n = Math.max(2, Math.round((x1 - x0) / (m * 2)))) => { const st = (x1 - x0) / (n * 2 - 1), a = []; for (let i = 0; i < n; i++) a.push([x0 + i * 2 * st, y], [x0 + i * 2 * st, y - m], [x0 + (i * 2 + 1) * st, y - m], [x0 + (i * 2 + 1) * st, y]); return a; };
/** A round or square tower. cap: 'cone', 'flat' (battlements). x = centre. */
function tower(S, x, y, w, h, { cap = 'flat', rh = w * 1.3, wall = S.stone, roof = S.slate, wins = 1, flag = false } = {}) {
  const l = x - w / 2, r = x + w / 2, t = y - h, m = w * 0.4;
  let o = poly(wall[1], [l, y], [l, t], [r, t], [r, y]) + poly(wall[0], [l, y], [l, t], [l + m, t], [l + m, y]);
  if (cap === 'cone') {
    if (flag) o += pennon(S, x, t - rh, w * 0.55);
    o += poly(roof[1], [l - w * 0.14, t], [x, t - rh], [r + w * 0.14, t]) + poly(roof[0], [l - w * 0.14, t], [x, t - rh], [x - w * 0.06, t]);
  } else {
    const e = w * 0.12;
    if (flag) o += pennon(S, x, t - w * 0.35, w * 0.6);
    const up = merlons(l - e, r + e, t - w * 0.2, w * 0.16, 3);
    o += poly(wall[1], [l - e, t + w * 0.06], ...up, [r + e, t + w * 0.06]);
    o += poly(wall[0], [l - e, t + w * 0.06], [l - e, t - w * 0.36], [l - e + w * 0.25, t - w * 0.36], [l - e + w * 0.25, t - w * 0.2], [l + m, t - w * 0.2], [l + m, t + w * 0.06]);
  }
  for (let i = 0; i < wins; i++) o += slit(S, x + w * 0.1, y - h * (0.42 + i * 0.27), Math.max(1.4, w * 0.14), Math.max(3.4, w * 0.4));
  return o;
}
/** A flag on a pole, tip at (x, y - ...). */
function pennon(S, x, y, size) {
  const s = Math.min(size, 9);
  return line(S.dark, 0.8, [x, y + 1], [x, y - s * 1.7]) + `<g class="flag" style="transform-origin:${f1(x)}px ${f1(y - s)}px">${poly(S.banner[0], [x, y - s * 1.7], [x + s * 1.25, y - s * 1.32], [x, y - s * 0.85])}</g>`;
}
function wall(S, x0, x1, y, h, mat = S.stone) {
  return poly(mat[1], [x0, y], [x0, y - h], ...merlons(x0, x1, y - h, h * 0.22), [x1, y]) + poly(mat[0], [x0, y - h * 0.8], [x0, y - h], [x1, y - h], [x1, y - h * 0.8]).replace('/>', ' opacity=".45"/>');
}
const banner = (S, x, y, w, h) => poly(S.banner[0], [x, y], [x + w, y], [x + w, y + h], [x + w / 2, y + h * 0.78], [x, y + h]) + poly(S.gold[0], [x + w * 0.5, y + h * 0.18], [x + w * 0.74, y + h * 0.36], [x + w * 0.5, y + h * 0.54], [x + w * 0.26, y + h * 0.36]);
const arch = (c, x, y, w, h) => fill(`M${f1(x - w / 2)} ${f1(y)}V${f1(y - h + w / 2)}A${f1(w / 2)} ${f1(w / 2)} 0 0 1 ${f1(x + w / 2)} ${f1(y - h + w / 2)}V${f1(y)}Z`, c);
const bush = (S, x, y, r) => `<circle cx="${f1(x)}" cy="${f1(y - r * 0.8)}" r="${f1(r)}" fill="${S.leaf[1]}"/><circle cx="${f1(x - r * 0.3)}" cy="${f1(y - r)}" r="${f1(r * 0.62)}" fill="${S.leaf[0]}"/>`;

// ---------- your own house, from hut to citadel (centre x = 0, ground y = 0) ----------
const HOMES = [
  // 0: a crooked shack with holes in the roof
  (S) => `${ground(2, 0, 13)}${poly(S.wood[1], [2, 0], [2.6, -7], [12, -6], [12, 0])}${poly(S.wood[0], [-9, 0], [-8.4, -7], [-3, -13], [2.6, -7], [2, 0])}${poly(S.thatch[1], [-3.4, -14], [6.4, -12.6], [14, -4.8], [3, -6])}${line(S.thatch[0], 1.7, [-10.4, -5], [-3, -13.6], [4, -5.6])}${poly(S.dark, [4.6, -10], [7.4, -10.4], [8.4, -8.2], [5.8, -8])}${poly(S.dark, [-5, 0], [-5, -5], [-1.8, -5.2], [-1.6, 0])}${line(S.wood[1], 1, [14.5, 0], [11.5, -6])}`,
  // 1: the same shack with a mended roof and a chimney
  (S) => house(S, -11, 0, { f: 10, s: 11, h: 7, r: 8, wall: S.wood, wins: 1 }) + `<path class="smoke" d="M5 -17q-3 -4 0 -7t1 -7" fill="none" stroke="#fff" stroke-opacity=".35" stroke-width="1.6" stroke-linecap="round"/>`,
  // 2: a proper cottage
  (S) => house(S, -15, 0, { f: 14, s: 16, h: 10, r: 11, wins: 2, chim: true, beams: true }),
  // 3: a stone cottage with a second room
  (S) => house(S, 4, 0, { f: 11, s: 11, h: 8, r: 8, wall: S.stone, roof: S.thatch, door: false }) + house(S, -18, 0, { f: 15, s: 16, h: 12, r: 12, wall: S.stone, roof: S.thatch, wins: 2, chim: true }),
  // 4: a farmhouse with a tiled roof
  (S) => house(S, 6, 0, { f: 13, s: 15, h: 10, r: 10, wall: S.daub, roof: S.roof, door: false, beams: true }) + house(S, -22, 0, { f: 18, s: 20, h: 16, r: 14, wall: S.daub, roof: S.roof, wins: 3, chim: true, beams: true }),
  // 5: a manor: two gables and an upper floor
  (S) => house(S, 8, 0, { f: 18, s: 14, h: 19, r: 14, wall: S.daub, roof: S.roof, beams: true, wins: 1, door: false }) + house(S, -28, 0, { f: 20, s: 22, h: 22, r: 16, wall: S.stone, roof: S.roof, wins: 3, chim: true }) + slit(S, -18, -17, 2.6, 6),
  // 6: a tower house
  (S) => house(S, 4, 0, { f: 18, s: 18, h: 20, r: 14, wall: S.stone, roof: S.roof, wins: 2, door: false }) + house(S, -32, 0, { f: 16, s: 18, h: 16, r: 12, wall: S.stone, roof: S.roof, wins: 2 }) + tower(S, -2, 0, 20, 46, { cap: 'flat', wins: 2, flag: true }),
  // 7: a keep
  (S) => tower(S, -27, 0, 14, 38, { cap: 'cone', roof: S.roof }) + tower(S, 27, 0, 14, 38, { cap: 'cone', roof: S.roof }) + wall(S, -27, 27, 0, 24) + tower(S, 0, 0, 30, 54, { cap: 'flat', wins: 2, flag: true }) + arch(S.dark, 0, 0, 9, 14),
  // 8: a castle
  (S) => tower(S, -16, 0, 15, 74, { cap: 'cone', wins: 2 }) + tower(S, 18, 0, 13, 62, { cap: 'cone', wins: 2 }) + tower(S, 1, 0, 32, 58, { cap: 'flat', wins: 2, flag: true }) + tower(S, -38, 0, 14, 44, { cap: 'cone' }) + tower(S, 38, 0, 14, 44, { cap: 'cone' }) + wall(S, -38, 38, 0, 28) + arch(S.dark, 0, 0, 11, 17) + banner(S, -15, -24, 6, 13) + banner(S, 9, -24, 6, 13),
  // 9: a great castle
  (S) => tower(S, -25, 0, 14, 84, { cap: 'cone', wins: 2, flag: true }) + tower(S, 27, 0, 14, 74, { cap: 'cone', wins: 2 }) + tower(S, 0, 0, 36, 76, { cap: 'flat', wins: 2 }) + tower(S, 0, -76, 17, 24, { cap: 'cone', flag: true }) + tower(S, -47, 0, 16, 54, { cap: 'cone', wins: 2 }) + tower(S, 47, 0, 16, 54, { cap: 'cone', wins: 2 }) + wall(S, -47, 47, 0, 34) + arch(S.dark, 0, 0, 13, 20) + banner(S, -25, -29, 7, 16) + banner(S, 18, -29, 7, 16) + slit(S, -36, -14) + slit(S, 36, -14),
  // 10: the citadel
  (S) => tower(S, -34, 0, 15, 98, { cap: 'cone', wins: 3, flag: true }) + tower(S, 36, 0, 15, 90, { cap: 'cone', wins: 3, flag: true }) + tower(S, -14, 0, 18, 104, { cap: 'cone', wins: 3 }) + tower(S, 17, 0, 18, 98, { cap: 'cone', wins: 3 }) + tower(S, 1, 0, 38, 84, { cap: 'flat', wins: 1 }) + tower(S, 1, -84, 20, 28, { cap: 'cone', flag: true }) + `<circle cx="1" cy="-60" r="8" fill="${S.dark}"/><circle cx="1" cy="-60" r="6.6" fill="${S.glow}"/><path d="M1 -66.6V-53.4M-5.6 -60H7.6M-3.6 -64.600L5.6 -55.400M5.6 -64.600L-3.6 -55.4" stroke="${S.dark}" stroke-width=".9"/>` + tower(S, -58, 0, 18, 62, { cap: 'cone', wins: 2 }) + tower(S, 60, 0, 18, 62, { cap: 'cone', wins: 2 }) + wall(S, -58, 60, 0, 38) + arch(S.dark, 1, 0, 15, 23) + banner(S, -30, -33, 8, 19) + banner(S, 24, -33, 8, 19) + slit(S, -45, -16) + slit(S, 47, -16),
];
/** Which of your houses stands after n finished roads, and how high its hill is. */
const HOME_AT = [0, 1, 4, 7, 10, 16, 22, 28, 34, 40, 46];
const homeStage = (n) => { let k = 0; HOME_AT.forEach((x, i) => { if (n >= x) k = i; }); return k; };

/** The 50 things you build: [name, what it says when it's done]. */
export const BUILDS = [
  ['The new roof', 'No more rain in your bed.'], ['The vegetable patch', 'Cabbages, onions, and nobody to share them with yet.'], ['The well', 'Clean water, ten steps from the door.'], ['The cottage', 'Straight walls, two windows, and a door that closes.'], ['The woodshed', 'Enough firewood for a long winter.'],
  ['The chicken coop', 'Eggs every morning, whether you\'re awake or not.'], ['The stone cottage', 'Thicker walls and a second room.'], ['The barn', 'Room for hay, tools and one stubborn cow.'], ['The neighbour\'s hut', 'Someone saw your smoke and decided to stay.'], ['The farmhouse', 'A tiled roof. People start asking your opinion.'],
  ['The wheat field', 'You can feed more than yourself now.'], ['The hamlet', 'More smoke from more chimneys. It isn\'t just a farm any more.'], ['The palisade', 'Sharp logs, all the way round. Sleep gets easier.'], ['The windmill', 'Your own flour, and a landmark for travellers.'], ['The smithy', 'Horseshoes by day. Blades by night.'],
  ['The manor', 'They call it the big house. They call you sir.'], ['The market', 'Traders now go out of their way to pass here.'], ['The watchtower', 'You\'ll see trouble an hour before it arrives.'], ['The long row of houses', 'Four families, one roof line, no spare beds.'], ['The chapel', 'Its bell sets the hours for the whole valley.'],
  ['The tavern', 'Every rumour in the land stops here for a drink.'], ['The tower house', 'Stone, four floors up. A home that can fight back.'], ['The west wall', 'The logs come down and the stone goes up.'], ['The east wall', 'The ring is closed.'], ['The gatehouse', 'Now you decide who comes in.'],
  ['The old town', 'Narrow streets and crooked roofs. Already too small.'], ['The stables', 'Twenty horses, and riders to match.'], ['The keep', 'Your first real stronghold.'], ['The west tower', 'Archers can cover the river road.'], ['The east tower', 'And now the forest road too.'],
  ['The granary', 'A siege of one winter no longer scares you.'], ['The banners', 'Your colours fly on the wall for the first time.'], ['The new town', 'Craftsmen, bakers and a clockmaker move in.'], ['The castle', 'Nobody calls you sir now. They say my lord.'], ['The bell tower', 'One bell for fire, two for war, three for a wedding.'],
  ['The moat', 'It took a whole summer to dig.'], ['The stone bridge', 'Wide enough for a cart and an army.'], ['The scholars\' hall', 'Maps, books, and a chess table in every room.'], ['The upper town', 'Houses climb the hill to be near you.'], ['The great castle', 'Kings send letters. You take your time to answer.'],
  ['The outer west wall', 'A second ring, twice as thick.'], ['The outer east wall', 'No army has ever crossed two walls.'], ['The outer towers', 'Four of them, each with its own captain.'], ['The cathedral', 'A hundred years of work, done in your lifetime.'], ['The royal garden', 'Roses, where the cabbages used to grow.'],
  ['The citadel', 'It can be seen from three days away.'], ['The statue', 'A peasant with a pawn in his hand. You asked for it.'], ['The lanterns', 'The city never goes dark again.'], ['The golden roofs', 'At sunrise the whole hill catches fire.'], ['The throne room', 'You had a hut with a hole in the roof. Now you have a kingdom.'],
];

/** The whole home after n finished roads (0 … 50). Origin: the end of the road, on the ground. */
export function homeSvg(n, S0 = HOME_STYLE) {
  const S = n >= 49 ? { ...S0, slate: S0.gold, roof: S0.gold } : S0;
  const T = { ...S0 }; // the town keeps its own roofs
  const st = homeStage(n), has = (k) => n >= k;
  const hill = [0, 0, 0, 0, 2, 5, 10, 16, 22, 26, 30][st];
  const W = has(43) ? 172 : has(41) ? 160 : has(23) ? 112 : 90;
  const back = [], mid = [], front = [];
  const put = (list, x, y, s, m) => list.push([y, `<g transform="translate(${f1(x)} ${f1(y)}) scale(${s})">${m}</g>`]);
  const sm = (o = {}) => house(T, -13, 0, { f: 12, s: 14, h: 10, r: 10, ...o });
  const tall = (o = {}) => house(T, -11, 0, { f: 12, s: 11, h: 17, r: 11, roof: T.roof, wins: 2, beams: true, ...o });
  const y = (x, k) => -k * hill * Math.max(0, 1 - Math.abs(x) / 150); // height of the hill at x, k = how far up

  // the land itself
  const g = S0.hill || ['#4c6b5f', '#3a564d'];
  let land = '';
  if (st >= 4) land += fill(`M${-W - 26} 6C${-W * 0.6} ${-hill * 0.4 - 2} -70 ${-hill - 4} 0 ${-hill - 5}S${W * 0.6} ${-hill * 0.4 - 2} ${W + 26} 6Z`, g[0]) + fill(`M0 ${-hill - 5}S${W * 0.6} ${-hill * 0.4 - 2} ${W + 26} 6H20Q26 ${-hill * 0.5} 0 ${-hill - 5}Z`, g[1], 0.55);

  // behind and beside the main house
  if (has(14)) put(back, has(41) ? -136 : -96, y(-96, 1) - 6, 0.95, `${ground(0, 0, 12)}${poly(T.stone[1], [-8, 0], [-5.5, -26], [5.5, -26], [8, 0])}${poly(T.stone[0], [-8, 0], [-5.5, -26], [-0.5, -26], [-1.5, 0])}${poly(T.roof[1], [-7.5, -26], [0, -36], [7.5, -26])}${poly(T.roof[0], [-7.5, -26], [0, -36], [-1, -26])}<g class="mill" style="transform-origin:0px -27px">${[0, 90, 180, 270].map((a) => `<g transform="rotate(${a + 20} 0 -27)">${line(T.wood[1], 1.3, [0, -27], [0, -49])}${poly(T.daub[0], [0.8, -31], [5.4, -31], [5.4, -48], [0.8, -48])}</g>`).join('')}</g>`);
  if (has(20)) put(back, has(44) ? -84 : -62, y(-62, 1) - 3, has(44) ? 1.1 : 0.9, has(44)
    ? `${ground(0, 0, 26)}${tower(S, -15, 0, 11, 50, { cap: 'cone', rh: 22, wins: 2 })}${tower(S, 5, 0, 11, 50, { cap: 'cone', rh: 22, wins: 2 })}${house(S, -13, 0, { f: 16, s: 24, h: 26, r: 14, wall: S.stone, roof: S.slate, wins: 3 })}<circle cx="-5" cy="-24" r="4" fill="${S.glow}"/>`
    : `${tower(S, -8, 0, 9, 25, { cap: 'cone', rh: 15 })}${house(S, -4, 0, { f: 11, s: 14, h: 11, r: 10, wall: S.stone, roof: S.slate, wins: 2 })}${line(S.gold[0], 1, [-8, -40], [-8, -46])}${line(S.gold[0], 1, [-10, -43.5], [-6, -43.5])}`);
  if (has(35)) put(back, 66, y(66, 1) - 3, 1, `${tower(S, 0, 0, 13, 48, { cap: 'flat', wins: 1 })}${arch(S.dark, 0, -36, 7, 9)}<circle cx="0" cy="-39" r="2.4" fill="${S.gold[0]}"/>${tower(S, 0, -50, 9, 5, { cap: 'cone', rh: 14, wins: 0 })}`);
  if (has(38)) put(back, 92, y(92, 1) - 2, 0.95, `${house(S, -16, 0, { f: 14, s: 24, h: 20, r: 12, wall: S.stone, roof: S.slate, wins: 3 })}${fill('M-3 -31a8 8 0 0116 0Z', S.slate[0])}${line(S.gold[0], 1, [5, -39], [5, -44])}`);
  if (has(39)) for (const [x, k, s] of [[-52, 0.95, 0.8], [-36, 0.62, 0.8], [40, 0.62, 0.8], [58, 0.8, 0.8]]) put(mid, x, y(x, k) - 2, s, tall({ wall: T.daub }));
  // your house
  const home = `<g class="home" transform="translate(0 ${f1(-hill - (st >= 4 ? 3 : 0))}) scale(${[1, 1, 1, 1, 1, 0.98, 0.95, 0.95, 0.95, 0.95, 0.95][st]})">${HOMES[st](S)}</g>`;

  // the village around it (left and right of the road)
  if (has(33)) for (const x of [-64, -44, 48, 70]) put(mid, x, y(x, 0.4) + 2, 0.92, tall({ roof: x % 4 ? T.slate : T.roof }));
  if (has(26)) for (const x of [-78, -58, 62]) put(mid, x, y(x, 0.2) + 5, 0.95, tall());
  if (has(19)) for (const x of [54, 72, 90]) put(mid, x - 6, y(x, 0.1) + 6, 0.85, sm({ roof: T.roof }));
  if (has(8) && !has(33)) put(mid, 44, y(44, 0.6) - 1, 1, house(T, -13, 0, { f: 16, s: 16, h: 12, r: 11, wall: [T.roof[0], T.roof[1]], roof: T.wood, wins: 0 }));
  if (has(9) && !has(41)) put(mid, -58, y(-58, 0.3) + 3, 0.85, sm());
  if (has(12) && !has(26)) put(mid, -80, y(-80, 0.2) + 5, 0.85, sm({ wall: T.wood }));
  if (has(15)) put(front, has(23) ? 86 : 70, 8, 0.9, `${house(T, -12, 0, { f: 13, s: 12, h: 9, r: 8, wall: T.stone, roof: T.slate, wins: 0, chim: true })}<path d="M7 0V-6h9v6Z" fill="${T.dark}"/><circle cx="11.5" cy="-2.5" r="2.3" fill="#ff9a4d"/>`);
  if (has(21)) put(front, -62, 9, 0.95, `${tall({ roof: T.roof, chim: true })}${line(T.dark, 0.9, [-11, -12], [-17, -12])}<rect x="-18.5" y="-11.5" width="5" height="5" fill="${T.gold[0]}"/>`);
  if (has(27)) put(front, 58, 10, 0.95, house(T, -13, 0, { f: 11, s: 26, h: 9, r: 8, wall: T.wood, roof: T.thatch, wins: 4, door: true }));
  if (has(31)) put(mid, 104, y(104, 0.3) + 3, 0.9, `${ground(0, 0, 12)}${poly(T.daub[1], [-9, 0], [-9, -17], [9, -17], [9, 0])}${poly(T.daub[0], [-9, 0], [-9, -17], [-2, -17], [-2, 0])}${poly(T.thatch[1], [-11, -17], [0, -27], [11, -17])}${poly(T.thatch[0], [-11, -17], [0, -27], [-1, -17])}`);
  if (has(18)) put(front, has(23) ? -96 : -84, 8, 0.95, `${line(T.wood[1], 1.8, [-6, 0], [-4, -26])}${line(T.wood[0], 1.8, [6, 0], [4, -26])}${line(T.wood[1], 1, [-5, -8], [5, -16])}${line(T.wood[1], 1, [5, -8], [-5, -16])}${poly(T.wood[0], [-8, -25], [-8, -33], [8, -33], [8, -25])}${poly(T.thatch[1], [-10, -36], [0, -44], [10, -36])}${line(T.wood[1], 1, [-6, -33], [-6, -36])}${line(T.wood[1], 1, [6, -33], [6, -36])}`);
  if (has(17)) put(front, -36, 10, 0.9, [0, 15].map((x) => `${line(T.wood[1], 1, [x - 5, 0], [x - 5, -8])}${line(T.wood[1], 1, [x + 5, 0], [x + 5, -8])}${poly(x ? T.gold[0] : T.banner[0], [x - 7, -7], [x - 4.5, -12], [x + 4.5, -12], [x + 7, -7])}<rect x="${x - 5}" y="-4" width="10" height="2" fill="${T.wood[0]}"/><circle cx="${x - 2}" cy="-5" r="1.2" fill="#c9693c"/><circle cx="${x + 1.5}" cy="-5" r="1.2" fill="#8fae5d"/>`).join(''));
  if (has(3) && !has(36)) put(front, -28, 7, 0.9, `${ground(0, 0, 6)}${poly(T.stone[1], [-5, 0], [-5, -5], [5, -5], [5, 0])}${poly(T.stone[0], [-5, 0], [-5, -5], [-1, -5], [-1, 0])}${line(T.wood[1], 1, [-4, -5], [-4, -12])}${line(T.wood[1], 1, [4, -5], [4, -12])}${poly(T.thatch[0], [-6.5, -11], [0, -16], [6.5, -11])}`);
  if (has(5) && !has(23)) put(front, 34, 5, 0.85, `${ground(0, 0, 9)}${poly(T.wood[1], [-8, 0], [-8, -7], [8, -9], [8, 0])}${poly(T.thatch[0], [-10, -6.5], [-8, -9], [10, -11.5], [10, -8.5])}${[-5, -1, 3].map((x) => `<circle cx="${x}" cy="-2" r="1.8" fill="${T.daub[1]}"/>`).join('')}`);
  if (has(6) && !has(27)) put(front, 56, 9, 0.8, `${house(T, -7, 0, { f: 7, s: 8, h: 5, r: 5, wall: T.wood, wins: 0 })}<path d="M-13 0q-1 -4 2 -4l1 -1.5 1 1.500q2 1 1 4Z" fill="#f1ece0"/><path d="M14 1q-1 -3 1.5 -3l1 -1.5 1 1.500q2 1 1 3Z" fill="#c98a55"/>`);
  if (has(2) && !has(45)) put(front, has(23) ? 26 : -52, has(23) ? 12 : 11, 0.9, [0, 1, 2].map((r) => `<path d="M${-12 + r * 2} ${-r * 3.6}h22" stroke="#4a3527" stroke-width="2.4" stroke-linecap="round"/>${[-9, -3, 3, 8].map((x) => `<circle cx="${x + r * 2}" cy="${-r * 3.6 - 1.2}" r="1.5" fill="${T.leaf[0]}"/>`).join('')}`).join(''));
  if (has(45)) put(front, 26, 12, 1, [-10, -3, 4, 11].map((x, i) => bush(T, x, 0, 3.4) + `<circle cx="${x}" cy="-4" r="1.1" fill="${i % 2 ? '#d8605a' : '#f0d9d2'}"/>`).join(''));
  if (has(11) && !has(41)) put(front, 104, has(23) ? -4 : 6, 1, [0, 1, 2].map((r) => `<path d="M${-17 + r * 3} ${-r * 4}h32" stroke="${T.gold[1]}" stroke-width="3" stroke-dasharray="1.4 1.2"/><path d="M${-17 + r * 3} ${-r * 4 - 2}h32" stroke="${T.gold[0]}" stroke-width="1.6" stroke-dasharray="1.4 1.2"/>`).join(''));
  if (has(47)) put(front, -20, 12, 1, `${poly(S.stone[1], [-5, 0], [-5, -4], [5, -4], [5, 0])}${poly(S.gold[1], [-2.6, -4], [-1.8, -11], [1.8, -11], [2.6, -4])}<circle cx="0" cy="-13" r="2.2" fill="${S.gold[0]}"/>${line(S.gold[0], 1.4, [1.6, -10], [5, -14])}`);
  if (has(48)) for (const x of [-52, -28, 28, 50, 76, -84]) put(front, x, 13, 0.9, `${line(T.dark, 0.9, [0, 0], [0, -10])}<circle cx="0" cy="-11" r="5" fill="${T.glow}" opacity=".25"/><circle cx="0" cy="-11" r="1.7" fill="${T.glow}"/>`);

  // the walls: logs first, then stone, then a second ring
  let ring = '', outer = '';
  if (has(13)) {
    const logs = (a, b) => { let o = ''; for (let x = a; x < b; x += 4) o += poly(((x - a) / 4) % 2 ? T.wood[0] : T.wood[1], [x, 18], [x, 8], [x + 2, 5], [x + 4, 8], [x + 4, 18]); return o; };
    if (!has(23)) ring += logs(-96, -18); else ring += wall(S, -112, has(25) ? -14 : -16, 19, 15);
    if (!has(24)) ring += logs(18, 98); else ring += wall(S, has(25) ? 14 : 16, 114, 19, 15);
    if (has(29)) ring += tower(S, -112, 21, 15, 30, { cap: has(41) ? 'cone' : 'flat', flag: has(32) });
    if (has(30)) ring += tower(S, 114, 21, 15, 30, { cap: has(41) ? 'cone' : 'flat', flag: has(32) });
    if (has(25)) ring += tower(S, -15, 21, 12, 28, { cap: 'cone', wins: 1 }) + tower(S, 15, 21, 12, 28, { cap: 'cone', wins: 1 }) + poly(S.stone[1], [-10, 6], ...merlons(-10, 10, -2, 3), [10, 6]);
    if (has(32)) for (const x of [-88, -62, -36, 30, 56, 82]) ring += banner(S, x, 7, 6, 10);
  }
  if (has(41)) outer += wall(S, -168, -112, 22, 18);
  if (has(42)) outer += wall(S, 114, 172, 22, 18);
  if (has(43)) outer += tower(S, -166, 24, 17, 36, { cap: 'cone', flag: true }) + tower(S, 170, 24, 17, 36, { cap: 'cone', flag: true });
  let moat = '';
  if (has(36)) moat += fill(`M${-W - 8} 22Q0 33 ${W + 10} 22L${W + 16} 29Q0 42 ${-W - 14} 29Z`, S0.water || '#4f7f92') + `<path d="M${-W * 0.7} 30h22M${-W * 0.3} 33.500h18M${W * 0.4} 32.500h20" stroke="#fff" stroke-opacity=".4" stroke-width="1.2" stroke-linecap="round"/>`;
  if (has(37)) moat += poly(S.stone[1], [-15, 21], [15, 21], [19, 41], [-19, 41]) + poly(S.stone[0], [-15, 21], [-11, 21], [-14, 41], [-19, 41]) + poly(S.stone[0], [11, 21], [15, 21], [19, 41], [14, 41]);
  let sky = '';
  if (has(50)) sky = [[-120, -128, '#f0c86e'], [118, -132, '#e58a72'], [78, -168, '#9fd4e6'], [-74, -166, '#f3e3b8']].map(([x, yy, c]) => `<g class="fw" style="transform-origin:${x}px ${yy}px">${Array.from({ length: 10 }, (_, i) => { const a = (i / 10) * 6.283; return line(c, 1.5, [x + Math.cos(a) * 6, yy + Math.sin(a) * 6], [x + Math.cos(a) * 15, yy + Math.sin(a) * 15]); }).join('')}</g>`).join('');
  const lay = (l) => l.sort((a, b) => a[0] - b[0]).map((q) => q[1]).join('');
  return `<g class="realm">${sky}${land}${lay(back)}${home}${lay(mid)}${lay(front)}${ring}${outer}${moat}</g>`;
}
/** The space it takes, so trees stay out of it: [left, top, right, bottom] from the end of the road. */
export function homeBox(n) {
  const st = homeStage(n);
  const w = n >= 43 ? 182 : n >= 41 ? 172 : n >= 23 ? 124 : n >= 13 ? 102 : n >= 9 ? 98 : n >= 6 ? 66 : n >= 2 ? 62 : 22;
  return [-w, -[20, 24, 30, 34, 42, 54, 70, 88, 112, 140, 160][st], Math.min(w, 190) + 6, n >= 36 ? 40 : 24];
}
export const HOME_NAMES = ['The hut', 'The hut', 'The cottage', 'The stone cottage', 'The farmhouse', 'The manor', 'The tower house', 'The keep', 'The castle', 'The great castle', 'The citadel'];
export { homeStage };

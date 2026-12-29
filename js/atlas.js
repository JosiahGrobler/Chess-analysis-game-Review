// The continent: 52 lands. Yours is in full colour; the rest is an old drawing in brown ink, until you get there. Every
// piece on your road colours a little more of the land you're in; a land you've won keeps your flag. The picture is data/map/land.webp, the borders are in atlasdata.js.
import { h } from './util.js';
import { LANDS } from './atlasdata.js';
import { icon } from './icons.js';
import { play, ambience } from './sound.js';
import { still } from './fx.js';
import { softWind } from './wind.js';
import { homeSvg, HOME_STYLE } from './realm.js';
import { roadOf, PER_WORLD, ROADS, AWAY } from './road.js';
import { flagSvg, onMast, blankSvg, setBram, stageAt } from './flags.js';
import { RUMOURS } from './rumours.js';

const canvas = (w, hgt = w) => { const c = document.createElement('canvas'); c.width = w; c.height = hgt; return c; };
const EDGE = 80; // sea around the picture
export const SIZE = 1024, PER_LAND = ROADS * PER_WORLD;
export const REALM = 'Ashlar'; // your own land; the others get their names when you reach them
const PAPER = '#2b5268';
const art = (markup, cls) => { const d = h('div', { class: cls }); d.innerHTML = markup; return d; }; // our own drawings only
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));

/** How far you are: lands won, and how much of the next one is clear (0 to 1). */
export function conquest(stats) {
  const n = roadOf(stats).q.length, won = Math.min(1 + AWAY.length, Math.floor(n / PER_LAND));
  return { pieces: n, won, now: Math.min(won, LANDS.length - 1), end: won > AWAY.length && AWAY.length + 1 === LANDS.length ? (stats.story && stats.story.end) || null : null, part: won > AWAY.length ? 0 : n / PER_LAND - won }; // the next land that isn't open yet stays brown
}
/** His banner shows how far he is: tell the flags, before anything draws one. */
export function raiseBram(stats) { const c = conquest(stats), at = stageAt(Math.min(ROADS, Math.floor(c.pieces / PER_WORLD)), c.won); setBram(at, c.won); return at; }
export function landText(i, c) {
  const L = i ? AWAY[i - 1] : null, sub = `Land ${i + 1} of ${LANDS.length}`, name = i ? L && L.name : REALM;
  if (i < c.won) return c.end === 'open' ? { title: name || sub, sub: 'Nobody\'s, and everybody\'s', text: 'There aren\'t any flags. You can just go and see them.' } : { title: name || sub, sub: 'Yours', text: c.end ? 'Your flag is up. It\'s gone a bit pale, out at the edge.' : 'Your flag is up, and it stays up.' };
  if (i === c.now && (!i || L)) return { title: name, sub: i ? sub : 'Your land', text: `${Math.round(c.part * PER_LAND).toLocaleString('en-US')} of ${PER_LAND.toLocaleString('en-US')} pieces. Every piece you add paints more of it in.`, bar: true };
  if (i === c.now) return { title: 'Unknown land', sub, text: `\u201c${RUMOURS[i]}\u201d This is where you go next. Its gates are still shut.` };
  return { title: 'Unknown land', sub, text: `\u201c${RUMOURS[i]}\u201d ${LANDS[i][5].some((k) => k <= c.now) ? 'It borders your land.' : 'No road leads there yet.'}` };
}

const PATHS = LANDS.map((l) => (typeof Path2D === 'undefined' ? null : new Path2D(l[6])));
let picture = null;
const loadPicture = () => (picture = picture || new Promise((done, no) => { const i = new Image(); i.onload = () => done(i); i.onerror = () => { picture = null; no(new Error('no map')); }; i.src = 'data/map/land.webp?m=1'; }));

/** What is still a drawing, as a small picture: white = brown ink. part(i): how much of land i is clear. */
const M = 256;
const INKED = [['color', '#b08d5c'], ['soft-light', 'rgba(255, 240, 205, .55)'], ['source-over', 'rgba(222, 199, 156, .34)']];
let LAND = null; // all land, soft at the edges
const near = new Map(); // land → distances of its ground from the seat, sorted
function reach(i, part) { // how far from the seat you've cleared when `part` of the land is clear
  if (!near.has(i)) {
    const c = canvas(M), x = c.getContext('2d', { willReadFrequently: true }); x.scale(M / SIZE, M / SIZE); x.fill(PATHS[i]);
    const d = x.getImageData(0, 0, M, M).data, out = [];
    for (let k = 0; k < M * M; k++) if (d[k * 4 + 3] > 127) out.push(Math.hypot(((k % M) + 0.5) * (SIZE / M) - LANDS[i][1], (Math.floor(k / M) + 0.5) * (SIZE / M) - LANDS[i][2]));
    near.set(i, out.sort((a, b) => a - b));
  }
  const list = near.get(i);
  return list[Math.min(list.length - 1, Math.floor(list.length * part))] || 0;
}
function soften(src, steps) { // a blur that every phone can do: down, and up again
  const a = canvas(Math.round(M / steps)), b = canvas(M);
  const x = a.getContext('2d'), y = b.getContext('2d'); x.imageSmoothingQuality = y.imageSmoothingQuality = 'high';
  x.drawImage(src, 0, 0, a.width, a.width); y.drawImage(a, 0, 0, M, M);
  return b;
}
function inkMask(c, part) {
  if (!LAND) { const l = canvas(M), x = l.getContext('2d'); x.scale(M / SIZE, M / SIZE); x.lineWidth = 26; x.lineJoin = 'round'; for (const p of PATHS) { x.fill(p); x.stroke(p); } LAND = soften(l, 5); }
  const clear = canvas(M), x = clear.getContext('2d'); x.scale(M / SIZE, M / SIZE); x.lineWidth = 12; x.lineJoin = 'round';
  for (let i = 0; i < c.won; i++) { x.fill(PATHS[i]); x.stroke(PATHS[i]); }
  if (part > 0 || c.now === 0) { x.save(); if (part < 1) x.clip(PATHS[c.now]); const r = Math.max(30, reach(c.now, part) + 6); x.beginPath(); for (let k = 0; k <= 48; k++) { const a = (k / 48) * Math.PI * 2, q = part >= 1 ? 2000 : r * (1 + 0.09 * Math.sin(a * 5 + 1) + 0.06 * Math.sin(a * 9)); x.lineTo(LANDS[c.now][1] + Math.cos(a) * q, LANDS[c.now][2] + Math.sin(a) * q); } x.fill(); x.restore(); }
  if (c.end === 'shut') { const g = x.createRadialGradient(SIZE / 2, SIZE / 2, SIZE * 0.3, SIZE / 2, SIZE / 2, SIZE * 0.5); g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(0.6, 'rgba(0,0,0,.75)'); g.addColorStop(1, '#000'); x.globalCompositeOperation = 'destination-out'; x.fillStyle = g; x.fillRect(0, 0, SIZE, SIZE); } // leave it shut, and it starts to go again, from the outside in
  const out = canvas(M), y = out.getContext('2d');
  y.drawImage(LAND, 0, 0); y.globalCompositeOperation = 'destination-out'; const soft = soften(clear, 8); y.drawImage(soft, 0, 0); y.drawImage(soft, 0, 0);
  return out;
}

const COMPASS = `<svg viewBox="-60 -60 120 120"><g fill="none" stroke="#cfe0e2" stroke-opacity=".55"><circle r="38" stroke-width="1.5"/><circle r="33" stroke-width="1"/></g>${[45, 135, 225, 315].map((a) => `<path transform="rotate(${a})" d="M0 -34L5 -6L0 0L-5 -6Z" fill="#a9c2c8" opacity=".7"/>`).join('')}${[0, 90, 180, 270].map((a) => `<g transform="rotate(${a})"><path d="M0 -52L8 -9L0 0Z" fill="#7f9aa3"/><path d="M0 -52L-8 -9L0 0Z" fill="#e4ecec"/></g>`).join('')}<path d="M0 -52L8 -9L0 0L-8 -9Z" fill="#c9574a"/><path d="M0 -52L-8 -9L0 0Z" fill="#e2796a"/></svg>`;

/** Open the map over the whole screen. onClose: the road again. */
export function openAtlas(stats, { onClose = () => {} } = {}) {
  document.querySelector('.atlas')?.remove();
  const c = conquest(stats), road = roadOf(stats), quiet = still();
  const cv = h('canvas', { class: 'atlas-pic', attrs: { role: 'img', 'aria-label': c.end === 'open' ? 'The continent. It is one country again: Ashlar.' : `The continent. ${c.won} of ${LANDS.length} lands are yours.` } }), pins = h('div', { class: 'atlas-pins' });
  const info = h('div', { class: 'atlas-info', attrs: { 'aria-live': 'polite' } });
  const zoomTo = (k) => { const w = el.clientWidth, t = el.clientHeight; ease(view.k * k, (w / 2 - view.x) / view.k, (t / 2 - view.y) / view.k, 260); };
  const round = (ic, label, fn, cls = '') => h('button', { class: `atlas-btn ${cls}`, attrs: { type: 'button', 'aria-label': label }, on: { click: fn } }, typeof ic === 'string' && ic.length > 1 ? icon(ic) : h('b', { text: ic }));
  const el = h('div', { class: 'atlas', attrs: { role: 'dialog', 'aria-modal': 'true', 'aria-label': 'Map of the continent' } }, cv, pins,
    h('div', { class: 'atlas-top' }, round('cross', 'Close the map', () => close(), 'atlas-close'), h('span', { class: 'atlas-count' }, h('b', { text: c.end === 'open' ? 'One' : String(c.won) }), h('span', { text: c.end === 'open' ? ' country' : ` of ${LANDS.length} lands` }))),
    h('div', { class: 'atlas-side' }, round('+', 'Closer', () => zoomTo(1.6)), round('−', 'Further away', () => zoomTo(1 / 1.6))), info);
  document.body.append(el);
  document.body.classList.add('has-atlas');

  // ---- things that stand on the map
  const put = [];
  const pin = (x, y, node, big) => { put.push({ x, y, node, big }); pins.append(node); return node; };
  const roads = Math.min(ROADS, Math.floor(road.q.length / PER_WORLD)), seat = LANDS[0];
  pin(148, 610, art(COMPASS, 'atlas-compass'), 1);
  pin(seat[1], seat[2] + 6, art(`<svg viewBox="-150 -190 300 220">${homeSvg(roads, HOME_STYLE)}</svg>`, 'atlas-home'), 1);
  pin(seat[1], seat[2] + 12, h('div', { class: `atlas-name${c.now ? '' : ' here'}`, text: REALM }));
  AWAY.slice(0, c.now).forEach((L, k) => { const s = LANDS[k + 1]; pin(s[1], s[2] + 6, art(`<svg viewBox="-150 -190 300 220">${L.seat(1)}</svg>`, 'atlas-home'), 1); pin(s[1], s[2] + 12, h('div', { class: `atlas-name${k + 1 === c.now ? ' here' : ''}`, text: L.name })); });
  for (let i = 0; i < (c.end === 'open' ? 0 : c.won); i++) { const f = pin(LANDS[i][1] + 16, LANDS[i][2] - 6, art(onMast(i + 1, true), 'atlas-flag')); if ((stats.flags || 0) <= i && !quiet) { f.classList.add('raise'); setTimeout(() => el.isConnected && play('drum'), 1700); } }
  if (c.now >= c.won && c.now) pin(LANDS[c.now][1] + 16, LANDS[c.now][2] - 6, art(onMast(c.now + 1, false), 'atlas-flag theirs')); // where you are: still theirs
  if (c.won > (stats.flags || 0)) stats.flags = c.won;

  // ---- the view: x, y of the map's corner on the screen, k screen pixels for one map unit
  const view = { x: 0, y: 0, k: 1 };
  let fit = 1, low = 110, max = 6, pic = null, W = 0, H = 0, dpr = 1, dirty = true, alive = true, move = 0, picked = 0, inkPart = clamp((road.mapSeen || 0) / PER_LAND - c.won, 0, c.part), mask = null, maskPart = -1;
  const hold = () => { // the map can't leave the screen
    view.k = clamp(view.k, fit, max); const s = SIZE * view.k, padT = low > 50 ? 30 : 5, padB = low > 50 ? Math.min(150, H * 0.22) : 5;
    view.x = s <= W ? (W - s) / 2 + (low > 50 ? 0 : Math.min(80, (W - s) / 2)) : clamp(view.x, W - s - 30, 30); view.y = s <= H - padB ? (H - padB - s) / 2 : clamp(view.y, H - padB - s, padT);
  };
  const lookAt = (k, x, y) => { view.k = k; view.x = W / 2 - x * k; view.y = (H - low) / 2 - y * k; hold(); dirty = true; };
  const middle = () => ({ k: view.k, x: (W / 2 - view.x) / view.k, y: ((H - low) / 2 - view.y) / view.k });
  function ease(k, x, y, ms, done) {
    const from = middle(), t0 = performance.now(), id = ++move; k = clamp(k, fit, max);
    if (quiet) { lookAt(k, x, y); if (done) done(); return; }
    const step = (t) => { if (!alive || id !== move) return; const u = Math.min(1, Math.max(0, (t - t0) / ms)), s = u < 0.5 ? 4 * u ** 3 : 1 - (2 - 2 * u) ** 3 / 2; lookAt(from.k * (k / from.k) ** s, from.x + (x - from.x) * s, from.y + (y - from.y) * s); if (u < 1) requestAnimationFrame(step); else if (done) done(); };
    requestAnimationFrame(step);
  }
  function size() {
    const w = el.clientWidth, t = el.clientHeight; if (!w || (w === W && t === H)) return;
    const was = W ? middle() : null; W = w; H = t; dpr = Math.min(2, window.devicePixelRatio || 1); cv.width = W * dpr; cv.height = H * dpr; low = W > H && H < 520 ? 10 : 110; fit = Math.min(W / (SIZE + 12), (H - low) / SIZE); max = Math.max(3.2, fit * 5);
    if (was) lookAt(was.k, was.x, was.y); else lookAt(Math.min(max, fit * 3.4), LANDS[c.now][1], LANDS[c.now][2]);
  }

  // ---- drawing
  const x = cv.getContext('2d', { alpha: false }), old = canvas(8), ox = old.getContext('2d');
  function paint() {
    x.setTransform(1, 0, 0, 1, 0, 0); x.fillStyle = PAPER; x.fillRect(0, 0, cv.width, cv.height);
    if (!pic) return;
    const K = view.k * dpr; x.setTransform(K, 0, 0, K, view.x * dpr, view.y * dpr); x.imageSmoothingQuality = 'high'; x.drawImage(pic, -EDGE, -EDGE, SIZE + EDGE * 2, SIZE + EDGE * 2);
    const line = (path, color, w, dash = []) => { x.strokeStyle = color; x.lineWidth = w / view.k; x.setLineDash(dash.map((q) => q / view.k)); x.lineJoin = 'round'; x.stroke(path); };
    if (c.end === 'open') { // one country, with its own name back
      x.setLineDash([]); x.font = '700 172px Georgia, serif'; x.textAlign = 'center'; x.lineJoin = 'round'; [...'ASHLAR'].forEach((a, i) => { const X = 172 + i * 136, Y = 590 - Math.sin((i / 5) * Math.PI) * 74; x.lineWidth = 9; x.strokeStyle = 'rgba(255, 244, 214, .5)'; x.strokeText(a, X, Y); x.fillStyle = 'rgba(48, 30, 18, .66)'; x.fillText(a, X, Y); });
    } else for (let i = 0; i < c.won; i++) { x.fillStyle = 'rgba(163, 60, 55, .16)'; x.fill(PATHS[i]); }
    if (c.end !== 'open') for (let i = 0; i <= c.now; i++) { line(PATHS[i], 'rgba(24, 20, 16, .55)', 4.6); line(PATHS[i], '#e6c27a', 2.2, i < c.won ? [] : [9, 6]); }
    // the lands you haven't been to: the same picture as a drawing in brown ink on old paper
    if (maskPart !== inkPart) { mask = inkMask(c, inkPart); maskPart = inkPart; }
    if (old.width !== cv.width || old.height !== cv.height) { old.width = cv.width; old.height = cv.height; }
    ox.setTransform(1, 0, 0, 1, 0, 0); ox.globalCompositeOperation = 'source-over'; ox.drawImage(cv, 0, 0);
    for (const [how, color] of INKED) { ox.globalCompositeOperation = how; ox.fillStyle = color; ox.fillRect(0, 0, old.width, old.height); }
    ox.globalCompositeOperation = 'destination-in'; ox.imageSmoothingQuality = 'high'; ox.setTransform(K, 0, 0, K, view.x * dpr, view.y * dpr); ox.drawImage(mask, 0, 0, SIZE, SIZE);
    x.setTransform(1, 0, 0, 1, 0, 0); x.drawImage(old, 0, 0);
    // borders you can only guess at
    pins.classList.toggle('far', view.k < fit * 1.9); // from far away only the land you're in says its name
    x.setTransform(K, 0, 0, K, view.x * dpr, view.y * dpr); for (let i = c.now + 1; i < LANDS.length; i++) line(PATHS[i], 'rgba(58, 38, 22, .62)', 1.3, [2, 4]);
    if (picked !== c.now || c.won) line(PATHS[picked], '#f7e3b4', 2.6);
    x.setLineDash([]);
    for (const p of put) { const z = p.big ? clamp(view.k / 0.62, 0.72, 3.2) : clamp(view.k, 0.85, 1.4); p.node.style.transform = `translate(${(view.x + p.x * view.k).toFixed(1)}px, ${(view.y + p.y * view.k).toFixed(1)}px) scale(${z.toFixed(3)})`; }
  }
  const loop = (t) => {
    if (!alive) return;
    size();
    if (dirty && !document.hidden) { dirty = false; paint(); }
    requestAnimationFrame(loop);
  };

  // ---- fingers, mouse and keys
  const down = new Map(); let start = null, moved = false;
  const at = (e) => { const r = el.getBoundingClientRect(); return { x: e.clientX - r.left, y: e.clientY - r.top }; };
  const grip = () => { const p = [...down.values()], a = p[0], b = p[1] || p[0]; return { x: (a.x + b.x) / 2, y: (a.y + b.y) / 2, d: Math.hypot(a.x - b.x, a.y - b.y) }; };
  const begin = () => { if (!down.size) { start = null; return; } const g = grip(); start = { ...g, vx: view.x, vy: view.y, k: view.k }; };
  cv.addEventListener('pointerdown', (e) => { move++; if (!down.size) moved = false; else moved = true; down.set(e.pointerId, at(e)); try { cv.setPointerCapture(e.pointerId); } catch { /* the finger is already gone */ } begin(); });
  cv.addEventListener('pointermove', (e) => {
    if (!down.has(e.pointerId) || !start) return;
    down.set(e.pointerId, at(e)); const g = grip(); if (Math.hypot(g.x - start.x, g.y - start.y) > 7) moved = true; if (!moved) return;
    const k = clamp(start.k * (start.d > 10 && g.d > 10 ? g.d / start.d : 1), fit, max); view.x = g.x - ((start.x - start.vx) / start.k) * k; view.y = g.y - ((start.y - start.vy) / start.k) * k; view.k = k; hold(); dirty = true;
  });
  const lift = (e) => { const was = down.get(e.pointerId); down.delete(e.pointerId); if (was && !down.size && !moved && e.type === 'pointerup') tap(was); begin(); };
  cv.addEventListener('pointerup', lift); cv.addEventListener('pointercancel', lift);
  cv.addEventListener('wheel', (e) => { e.preventDefault(); move++; const p = at(e), k = clamp(view.k * Math.exp(-e.deltaY * 0.0016), fit, max); view.x = p.x - ((p.x - view.x) / view.k) * k; view.y = p.y - ((p.y - view.y) / view.k) * k; view.k = k; hold(); dirty = true; }, { passive: false });
  const keys = (e) => { if (e.key === 'Escape') close(); else if (e.key === '+' || e.key === '=') zoomTo(1.6); else if (e.key === '-') zoomTo(1 / 1.6); };
  document.addEventListener('keydown', keys);
  const away = (e) => { if (e.target.closest && e.target.closest('.aw-note')) close(); }; // that opens the achievements
  document.addEventListener('click', away, true);
  const test = canvas(1).getContext('2d');
  function tap(p) { const mx = (p.x - view.x) / view.k, my = (p.y - view.y) / view.k; const i = PATHS.findIndex((q) => test.isPointInPath(q, mx, my)); if (i < 0) return; play('hop'); show(i); }
  function show(i) {
    picked = i; dirty = true; const T = landText(i, c); el.dataset.land = String(i);
    info.replaceChildren(...(c.end === 'open' ? [] : [art(i <= c.now && (!i || AWAY[i - 1]) ? flagSvg(i + 1) : blankSvg(i + 1), 'atlas-colours')]), h('div', { class: 'atlas-head' }, h('strong', { text: T.title }), h('span', { text: T.sub })), h('p', { text: T.text }), ...(T.bar ? [h('span', { class: 'aw-bar' }, h('i', { style: { width: `${Math.max(1, c.part * 100)}%` } }))] : []));
  }
  function close() { if (!alive) return; alive = false; document.removeEventListener('keydown', keys); document.removeEventListener('click', away, true); el.remove(); document.body.classList.remove('has-atlas'); onClose(); }

  // ---- opening: close to home, what you've won since last time gets its colours, then the whole continent
  show(c.now);
  ambience('spring'); play('whoosh'); softWind(el, { every: 6, cls: 'over-map' });
  requestAnimationFrame(loop);
  const ready = loadPicture().then(async (i) => {
    try { await i.decode(); } catch { /* drawn when it's there */ }
    pic = i; dirty = true; el.classList.add('ready'); road.mapSeen = c.pieces;
    if (quiet) { inkPart = c.part; lookAt(fit, SIZE / 2, SIZE / 2); return; }
    const a = inkPart, t0 = performance.now() + 500;
    await new Promise((r) => { const roll = (t) => { if (!alive) return r(); const u = clamp((t - t0) / (c.part > a ? 1300 : 1), 0, 1); inkPart = a + (c.part - a) * (1 - (1 - u) ** 3); dirty = true; if (u < 1) requestAnimationFrame(roll); else r(); return undefined; }; requestAnimationFrame(roll); });
    if (alive && !move) ease(fit, SIZE / 2, SIZE / 2, 2300);
  }).catch(() => { info.replaceChildren(h('p', { text: 'The map couldn\'t load. Check your connection and try again.' })); });
  el.querySelector('.atlas-close').focus({ preventScroll: true });
  return { el, close, ready, view, lookAt: (k, a, b) => { move++; lookAt(k, a, b); }, show };
}

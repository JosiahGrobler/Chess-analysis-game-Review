// Checkmate finishers: a short scene over the board, one for each kind of piece. The rarer the piece
// that gives mate, the bigger the scene: queen, rook, bishop, pawn, and the knight's last of all.
// The king is a wooden chess piece: he is cut, crushed or shattered, and that's all.
import { h, svg } from './util.js';
import { play } from './sound.js';

const INK = '#0b0e13', BONE = '#efe5cd', GOLD = '#d1ab67', GLOW = '#f6dfae';
const TAU = Math.PI * 2;
const rnd = (a, b) => a + Math.random() * (b - a);
const SNAP = 'cubic-bezier(.1,.8,.2,1)', FALL = 'cubic-bezier(.55,0,.9,.45)', SOFT = 'cubic-bezier(.4,0,.3,1)';
/** Kings mostly die on the edge of the board, so the scene moves him to where there's room. */
const room = ({ x, y }, top, bottom, side = 220) => ({ x: Math.max(side, Math.min(800 - side, x)), y: Math.max(top, Math.min(bottom, y)) });
/** How long each scene takes before the board is quiet again. */
export const LENGTH = { q: 1700, r: 2100, b: 2700, p: 3000, n: 3700 };

/** A scene over a board. All places are in board units: 0…800 both ways, a square is 100. */
class Scene {
  constructor(layer, king, kingSrc, size) {
    this.u = size / 800; this.k = king; this.src = kingSrc; this.timers = [];
    this.el = h('div', { class: 'fin' });
    layer.append(this.el);
  }

  at(ms, fn) { this.timers.push(setTimeout(fn, ms)); }
  stop() { this.timers.forEach(clearTimeout); this.el.remove(); }
  add(el, w, hgt, cls = '') { el.setAttribute('class', `fin-i ${cls}`); el.style.width = `${w * this.u}px`; el.style.height = `${hgt * this.u}px`; el.w = w; el.hh = hgt; this.el.append(el); return el; }
  img(src, w, cls) { return this.add(h('img', { attrs: { src, alt: '' } }), w, w, cls); }
  /** A drawing: kids are [tag, attributes] pairs, drawn around 0,0 in a box of w × hgt. */
  draw(w, hgt, kids, cls) { return this.add(svg('svg', { viewBox: `${-w / 2} ${-hgt / 2} ${w} ${hgt}` }, ...kids.map(([t, a, ...k]) => svg(t, a, ...k.map(([t2, a2]) => svg(t2, a2))))), w, hgt, cls); }
  /** Where something is: its middle at x, y, turned and scaled. */
  t(el, x, y, sc = 1, rot = 0, sy = sc) { return `translate(${((x - el.w / 2) * this.u).toFixed(1)}px, ${((y - el.hh / 2) * this.u).toFixed(1)}px) rotate(${rot}deg) scale(${sc}, ${sy})`; }
  /** Move it: steps are [ms, x, y, scale, turn, opacity, easing to the next step, scaleY]. */
  go(el, steps) {
    const t0 = steps[0][0], t1 = steps[steps.length - 1][0];
    return el.animate(steps.map(([t, x, y, sc = 1, rot = 0, o = 1, ease = 'linear', sy = sc]) => ({ offset: (t - t0) / (t1 - t0 || 1), transform: this.t(el, x, y, sc, rot, sy), opacity: o, easing: ease })), { delay: t0, duration: Math.max(1, t1 - t0), fill: 'both' });
  }

  /** Darken the board: steps [ms, how dark]. */
  shade(steps, color = INK) {
    const el = this.add(h('div', { style: { background: color } }), 800, 800, 'fin-shade');
    const t0 = steps[0][0], t1 = steps[steps.length - 1][0];
    el.animate(steps.map(([t, o]) => ({ offset: (t - t0) / (t1 - t0), opacity: o })), { delay: t0, duration: t1 - t0, fill: 'both' });
    return el;
  }

  flash(ms, color = BONE, dur = 110) { const el = this.add(h('div', { style: { background: color } }), 800, 800, 'fin-shade'); el.animate([{ opacity: 0 }, { opacity: 0.92, offset: 0.12 }, { opacity: 0 }], { delay: ms, duration: dur * 2, fill: 'both' }); }
  quake(ms, px = 9) { const b = this.el.closest('.board'), s = px * this.u * 2; b.animate([[0, 0], [0.4, 1], [-0.6, -0.7], [0.5, 0.4], [-0.25, -0.2], [0, 0]].map(([x, y]) => ({ transform: `translate(${x * s}px, ${y * s}px)` })), { delay: ms, duration: 420, easing: 'linear' }); }

  /** The king cut in two: head and body, as two pictures that fit together. slant: how far the cut leans. */
  halves(size, slant = 7) {
    const cut = 47, a = this.img(this.src, size, 'fin-top'), b = this.img(this.src, size, 'fin-body');
    a.style.clipPath = `polygon(0 0, 100% 0, 100% ${cut - slant}%, 0 ${cut + slant}%)`;
    b.style.clipPath = `polygon(0 ${cut + slant}%, 100% ${cut - slant}%, 100% 100%, 0 100%)`;
    return { head: a, body: b };
  }

  chips(ms, x, y, n, { tones = [GOLD, BONE], spread = 170, up = 60, size = 26, dur = 700 } = {}) {
    for (let i = 0; i < n; i++) {
      const s = rnd(0.35, 1) * size, a = rnd(0, TAU), el = this.draw(size, size, [['path', { d: `M${-s / 2} ${s * 0.3}L${s * 0.1} ${-s / 2}L${s / 2} ${s * 0.35}Z`, fill: tones[i % tones.length], stroke: INK, 'stroke-width': 2 }]]);
      const X = Math.cos(a) * spread * rnd(0.4, 1), Y = Math.sin(a) * spread * 0.5 * rnd(0.4, 1) - up, r = rnd(-320, 320);
      this.go(el, [[ms, x, y, 0.4, 0, 0], [ms + 1, x, y, 0.6, 0, 1, SNAP], [ms + dur * 0.5, x + X * 0.8, y + Y, 1, r * 0.6, 1, FALL], [ms + dur, x + X, y + Y + 150, 0.9, r, 0]]);
    }
  }

  dust(ms, x, y, n = 8, wide = 170) {
    for (let i = 0; i < n; i++) {
      const s = i % 2 ? 1 : -1, k = (i + 1) / n, el = this.draw(130, 90, [['path', { d: 'M-52 30a24 24 0 0 1 8-44a30 30 0 0 1 56-10a24 24 0 0 1 32 34a16 16 0 0 1-8 20Z', fill: i % 3 ? '#cfc4ae' : '#a2967f' }]]);
      this.go(el, [[ms, x + s * k * 30, y, 0.2, 0, 0, SNAP], [ms + 160, x + s * k * wide * 0.7, y - 8, 0.8, 0, 0.95], [ms + 900, x + s * k * wide * 1.2, y - 30 - k * 22, 1.3, s * 14, 0]]);
    }
  }

  crown(size = 90) { return this.draw(size, size, [['path', { d: 'M-36 24L-42 -16L-22 2L0 -30L22 2L42 -16L36 24Z', fill: GOLD, stroke: INK, 'stroke-width': 4, 'stroke-linejoin': 'round' }], ['path', { d: 'M0 -30L22 2L42 -16L36 24H8Z', fill: '#a9813f' }], ['path', { d: 'M-36 24H36V32H-36Z', fill: GLOW, stroke: INK, 'stroke-width': 4, 'stroke-linejoin': 'round' }]]); }

  /** One long stroke of a blade, through x, y. */
  slash(ms, x, y, rot, { len = 900, w = 26, color = '#fff', dur = 420 } = {}) {
    const el = this.draw(len, w * 2, [['path', { d: `M${-len / 2} 0Q0 ${-w} ${len / 2} 0Q0 ${w * 0.45} ${-len / 2} 0Z`, fill: color }]]);
    el.animate([{ transform: this.t(el, x, y, 0.02, rot, 1), opacity: 0 }, { transform: this.t(el, x, y, 0.02, rot, 1), opacity: 1, easing: SNAP, offset: 0.01 }, { transform: this.t(el, x, y, 1, rot, 1), opacity: 1, offset: 0.25 }, { transform: this.t(el, x, y, 1.05, rot, 0.02), opacity: 0.9 }], { delay: ms, duration: dur, fill: 'both' });
  }

  bang(ms, x, y, size = 260, fill = BONE) {
    let d = ''; for (let i = 0; i < 24; i++) { const a = (i / 24) * TAU, r = (i % 2 ? 0.25 : 0.49) * size * rnd(0.85, 1); d += `${i ? 'L' : 'M'}${(Math.cos(a) * r).toFixed(1)} ${(Math.sin(a) * r).toFixed(1)}`; }
    const el = this.draw(size, size, [['path', { d: `${d}Z`, fill, stroke: INK, 'stroke-width': 7, 'stroke-linejoin': 'round' }]]);
    this.go(el, [[ms, x, y, 0.3, 0, 0], [ms + 1, x, y, 0.3, 0, 1, SNAP], [ms + 110, x, y, 1.1, 8, 1], [ms + 260, x, y, 1.25, 12, 0]]);
  }

  ring(ms, x, y, size = 420, color = GLOW) { const el = this.draw(size, size, [['circle', { r: size * 0.46, fill: 'none', stroke: color, 'stroke-width': size * 0.03 }]]); this.go(el, [[ms, x, y, 0.1, 0, 0], [ms + 1, x, y, 0.1, 0, 1, SNAP], [ms + 620, x, y, 1, 0, 0]]); }
}

/** What's left on the square when it's over: the body on its side and the head beside it. */
function remains(s, ms, from = null) {
  const { x, y } = s.k, side = x > 400 ? -1 : 1, { head, body } = s.halves(100);
  s.go(body, [[ms, x, y, 1, 0, from ? 0 : 1], [ms + 1, x, y, 1, 0, 1, FALL], [ms + 260, x + side * 14, y + 14, 1, side * 82, 1], [ms + 340, x + side * 14, y + 14, 1, side * 74, 1], [ms + 430, x + side * 14, y + 14, 1, side * 80, 1]]);
  const f = from || { x, y: y - 6, r: 0 };
  s.go(head, [[ms, f.x, f.y, f.s || 1, f.r, from ? 0 : 1], [ms + 1, f.x, f.y, f.s || 1, f.r, 1, FALL], [ms + 240, x - side * 20, y + 34, 1, f.r - side * 120, 1, SNAP], [ms + 380, x - side * 30, y + 12, 1, f.r - side * 200, 1, FALL], [ms + 520, x - side * 40, y + 34, 1, f.r - side * 262, 1]]);
}

const SCENES = {
  /** Queen: one stroke. Nothing happens. Then the head slides off. */
  q(s, from) {
    const { x, y } = s.k, g = room(s.k, 270, 530), side = from.x <= x ? 1 : -1, Z = 2.7;
    s.shade([[0, 0], [200, 0.8], [1250, 0.8], [1600, 0]]);
    const { head, body } = s.halves(100, 7);
    s.go(body, [[0, x, y, 1, 0, 1, SOFT], [240, g.x, g.y, Z, 0, 1], [980, g.x, g.y, Z * 1.05, 0, 1, FALL], [1240, g.x + side * 70, g.y + 60, Z, side * 82, 1, SNAP], [1290, g.x + side * 70, g.y + 56, Z, side * 76, 1, SOFT], [1600, x + side * (x > 700 || x < 100 ? -14 : 14), y + 14, 1, side * 80, 1]]);
    s.go(head, [[0, x, y, 1, 0, 1, SOFT], [240, g.x, g.y, Z, 0, 1], [700, g.x, g.y, Z * 1.03, 0, 1, FALL], [900, g.x - side * 26, g.y + 5, Z, -side * 4, 1, FALL], [1100, g.x - side * 100, g.y + 60, Z, -side * 78, 1, SNAP], [1190, g.x - side * 126, g.y + 36, Z, -side * 120, 1, FALL], [1280, g.x - side * 146, g.y + 74, Z, -side * 168, 1, SOFT], [1600, x - side * 32, y + 32, 1, -side * 230, 1]]);
    for (const [d, o] of [[70, 0.18], [35, 0.35], [0, 1]]) { // she passes straight through him
      const queen = s.img(from.src, 100);
      s.go(queen, [[90 + d, from.x, from.y, 1, 0, 0], [130 + d, from.x, from.y, 1.2, 0, o, SOFT], [270 + d, g.x - side * 330, g.y - 10, Z, -side * 8, o, SNAP], [390 + d, g.x + side * 270, g.y + 10, Z, side * 8, o], [1000 + d, g.x + side * 300, g.y + 10, Z, side * 2, d ? 0 : o, SOFT], [1250 + d, g.x + side * 420, g.y, Z, 0, 0]]);
    }
    s.slash(320, g.x, g.y - 8, -side * 8, { len: 1000, w: 24, dur: 460 });
    s.at(320, () => play('blade')); s.chips(340, g.x, g.y - 8, 8, { spread: 260, size: 22 });
    s.at(1100, () => play('wood')); s.quake(1235, 4); s.dust(1230, g.x + side * 60, g.y + 120, 6, 150);
  },

  /** Rook: a tower out of the sky. */
  r(s) {
    const { x, y } = s.k, g = room(s.k, 540, 600), k = 1.75, base = g.y + 95;
    s.shade([[0, 0], [260, 0.74], [1550, 0.74], [1950, 0]]);
    const spot = s.draw(420, 130, [['ellipse', { rx: 200, ry: 56, fill: '#000' }]]);
    s.go(spot, [[200, g.x, base, 0.2, 0, 0], [760, g.x, base, 1, 0, 0.75], [1500, g.x, base, 1, 0, 0.75], [1700, g.x, base, 1, 0, 0]]);
    let d = ''; for (let i = 0; i < 10; i++) { let a = (i / 10) * TAU + rnd(-0.2, 0.2), px = g.x - 400, py = base - 400; d += `M${px.toFixed(0)} ${py.toFixed(0)}`; for (let j = 0; j < 5; j++) { a += rnd(-0.5, 0.5); const r = rnd(60, 110); px += Math.cos(a) * r; py += Math.sin(a) * r * 0.75; d += `L${px.toFixed(0)} ${py.toFixed(0)}`; } }
    const crack = s.draw(800, 800, [['path', { d, fill: 'none', stroke: INK, 'stroke-width': 11, 'stroke-linejoin': 'bevel' }], ['path', { d, fill: 'none', stroke: GLOW, 'stroke-width': 2.5, 'stroke-linejoin': 'bevel' }]]);
    s.go(crack, [[779, 400, 400, 1, 0, 0], [780, 400, 400, 1, 0, 1], [1550, 400, 400, 1, 0, 1], [1900, 400, 400, 1, 0, 0]]);
    const king = s.img(s.src, 100), Z = 2.3; // he looks up, and he has time to understand
    s.go(king, [[0, x, y, 1, 0, 1, SOFT], [260, g.x, g.y, Z, 0, 1], [470, g.x, g.y, Z, 0, 1], [530, g.x - 5, g.y, Z, -4, 1], [590, g.x + 5, g.y, Z, 4, 1], [650, g.x - 5, g.y, Z, -4, 1], [755, g.x, g.y, Z, 0, 1], [785, g.x, base - 8, 3.1, 0, 1, 'linear', 0.16], [790, g.x, base - 8, 3.1, 0, 0, 'linear', 0.16]]);
    const S = ['#9aa0a3', '#737a7f', '#4c5358'], brick = (bx, by, w = 26) => ['rect', { x: bx, y: by, width: w, height: 11, fill: S[1] }];
    const tower = s.draw(200, 320, [['path', { d: 'M-66 150V-70H-84V-150H-50V-122H-20V-150H20V-122H50V-150H84V-70H66V150Z', fill: S[0], stroke: INK, 'stroke-width': 6, 'stroke-linejoin': 'round' }], ['path', { d: 'M22 147V-119H53V-147H81V-73H63V147Z', fill: S[2] }], ['rect', { x: -81, y: -74, width: 162, height: 13, fill: S[2] }], brick(-54, -36), brick(-20, -50), brick(-6, -8), brick(-58, 36), brick(-26, 84), brick(-56, 112, 20), brick(26, 20), brick(34, 92, 20), ['path', { d: 'M-14 34V-2A14 14 0 0 1 14 -2V34Z', fill: INK }]]);
    s.go(tower, [[380, g.x, base - 1300, k, 0, 1, FALL], [780, g.x, base - 235, k, 0, 1, SNAP], [830, g.x, base - 215, k * 1.05, 0, 1, SOFT, k * 0.92], [930, g.x, base - 235, k, 0, 1], [1360, g.x, base - 235, k, 0, 1, FALL], [1660, g.x, base - 20, k * 1.05, 2, 0.9, 'linear', 0.25], [1720, g.x, base, k * 1.1, 2, 0, 'linear', 0.1]]);
    s.at(420, () => play('whoosh')); s.at(780, () => play('stone')); s.quake(780, 18); s.bang(776, g.x, base - 20, 620);
    s.dust(790, g.x, base - 10, 12, 330); s.chips(785, g.x, base - 40, 14, { tones: S, spread: 430, up: 190, size: 46, dur: 950 });
    const out = g.x > 400 ? -1 : 1, cr = s.crown(120);
    s.go(cr, [[784, g.x, base - 40, 0.8, 0, 0], [785, g.x, base - 40, 1, 0, 1, SNAP], [1120, g.x + out * 230, base - 330, 1.15, out * 230, 1, FALL], [1400, g.x + out * 270, base - 20, 1, out * 340, 1, SNAP], [1470, g.x + out * 285, base - 54, 1, out * 350, 1, FALL], [1540, g.x + out * 295, base - 20, 1, out * 360, 1], [1850, g.x + out * 300, base - 20, 1, out * 360, 0]]);
    s.at(1400, () => play('coin')); s.at(1400, () => play('build')); s.dust(1380, g.x, base - 10, 10, 280);
    remains(s, 1600, { x, y: y + 10, r: 90, s: 0.9 });
  },

  /** Bishop: light down the diagonal, a rose window, and a king of glass. */
  b(s, from) {
    const { x, y } = s.k, g = room(s.k, 300, 480, 280), a = (Math.atan2(y - from.y, x - from.x) * 180) / Math.PI, Z = 3;
    s.shade([[0, 0], [260, 0.9], [2000, 0.9], [2500, 0]]);
    const hue = ['#3f7f9c', '#b4553c', '#d1ab67', '#5c7f58', '#7d5a8a', '#c9853f'];
    const petals = []; for (let r = 0; r < 2; r++) for (let i = 0; i < 12; i++) petals.push(['path', { d: r ? 'M0 -96L24 -150Q0 -190 -24 -150Z' : 'M0 -34L20 -78Q0 -108 -20 -78Z', fill: hue[(i + r * 2) % 6], transform: `rotate(${i * 30 + r * 15})` }]);
    const rose = s.draw(400, 400, [['circle', { r: 194, fill: '#11151c', stroke: GOLD, 'stroke-width': 6 }], ...petals, ['circle', { r: 26, fill: GLOW }], ['circle', { r: 108, fill: 'none', stroke: GOLD, 'stroke-width': 4 }]]);
    s.go(rose, [[560, g.x, g.y, 0.3, -60, 0, SNAP], [900, g.x, g.y, 1.4, -18, 0.8], [1620, g.x, g.y, 1.46, 4, 0.8], [2050, g.x, g.y, 1.9, 20, 0]]);
    // the light starts at the bishop, runs down his diagonal, and then the scene goes in close
    const bishop = s.img(from.src, 100); s.go(bishop, [[60, from.x, from.y, 1, 0, 0], [160, from.x, from.y, 1.15, 0, 1], [900, from.x, from.y, 1.15, 0, 1], [1200, from.x, from.y, 1, 0, 0]]);
    s.ring(200, from.x, from.y, 260);
    const king = s.img(s.src, 100);
    s.go(king, [[0, x, y, 1, 0, 1], [480, x, y, 1, 0, 1, SOFT], [820, g.x, g.y, Z, 0, 1], [1600, g.x, g.y - 6, Z * 1.05, 0, 1], [1601, g.x, g.y - 6, Z * 1.05, 0, 0]]);
    const beam = s.draw(1300, 160, [['path', { d: 'M-650 -9L650 -66V66L-650 9Z', fill: GLOW, opacity: 0.35 }], ['path', { d: 'M-650 -4L650 -24V24L-650 4Z', fill: '#fff8e4' }]]);
    beam.style.transformOrigin = '0 50%';
    const bt = (sx, sy) => `translate(${from.x * s.u}px, ${(from.y - 80) * s.u}px) rotate(${a}deg) scale(${sx}, ${sy})`;
    beam.animate([{ transform: bt(0, 0.4), opacity: 0 }, { transform: bt(0, 0.4), opacity: 1, offset: 0.01, easing: SNAP }, { transform: bt(1, 0.8), opacity: 1, offset: 0.35 }, { transform: bt(1, 0.8), opacity: 1, offset: 0.7 }, { transform: bt(1, 0), opacity: 0 }], { delay: 240, duration: 800, fill: 'both' });
    s.at(240, () => play('choir'));
    // the cracks fill with light before he goes
    const n = 11, pts = []; let v = rnd(0, 0.3); for (let i = 0; i < n; i++) { pts.push(v); v += (TAU / n) * rnd(0.8, 1.2); } pts.push(pts[0] + TAU);
    const vein = s.draw(300, 300, [['path', { d: pts.slice(0, n).map((q) => { const j = q + rnd(-0.25, 0.25); return `M0 12L${(Math.cos(j) * 48).toFixed(0)} ${(12 + Math.sin(j) * 48).toFixed(0)}L${(Math.cos(q) * 96).toFixed(0)} ${(12 + Math.sin(q) * 96).toFixed(0)}`; }).join(''), fill: 'none', stroke: '#fff8e4', 'stroke-width': 4.5, 'stroke-linejoin': 'bevel' }]]);
    vein.style.clipPath = 'circle(0)'; vein.animate([{ clipPath: 'circle(0% at 50% 54%)', transform: s.t(vein, g.x, g.y, 1.25), opacity: 1 }, { clipPath: 'circle(52% at 50% 54%)', transform: s.t(vein, g.x, g.y, 1.25), opacity: 1 }], { delay: 1050, duration: 480, easing: 'steps(4)', fill: 'forwards' });
    s.at(1602, () => vein.remove()); s.at(1050, () => play('crack'));
    for (let i = 0; i < n; i++) { // slices of him, each a different colour of the window
      const a0 = pts[i], a1 = pts[i + 1], am = (a0 + a1) / 2, P = (q, r) => `${(50 + Math.cos(q) * r).toFixed(1)}% ${(54 + Math.sin(q) * r).toFixed(1)}%`;
      const sh = s.add(h('div', {}, h('img', { attrs: { src: s.src, alt: '' } }), h('i', { style: { background: hue[i % 6] } })), 100, 100, 'fin-shard');
      sh.style.clipPath = `polygon(50% 54%, ${P(a0, 62)}, ${P(am, 64)}, ${P(a1, 62)})`;
      const X = Math.cos(am) * rnd(150, 330), Y = Math.sin(am) * rnd(130, 270);
      s.go(sh, [[1599, g.x, g.y, Z, 0, 0], [1600, g.x, g.y, Z, 0, 1, SNAP], [1760, g.x + X * 0.55, g.y + Y * 0.55, Z, rnd(-16, 16), 1], [2200, g.x + X * 0.72, g.y - 16 + Y * 0.72, Z * 0.95, rnd(-40, 40), 1, FALL], [2620, g.x + X, g.y + 330 + Y, Z * 0.7, rnd(-160, 160), 0]]);
    }
    s.flash(1595); s.at(1595, () => play('glass')); s.ring(1600, g.x, g.y, 900); s.quake(1600, 8); s.chips(1600, g.x, g.y, 16, { tones: hue, spread: 460, up: 90, size: 30, dur: 1050 });
    const cr = s.crown(100); s.go(cr, [[1599, g.x, g.y - 110, 1.3, 0, 0], [1600, g.x, g.y - 110, 1.3, 0, 1, SNAP], [1950, g.x, g.y - 230, 1.3, 12, 1, SOFT], [2150, g.x, g.y - 210, 1.2, 0, 1, FALL], [2480, x, y + 26, 0.6, 0, 1, SNAP], [2560, x, y + 8, 0.6, 10, 1, FALL], [2640, x, y + 26, 0.6, 0, 1]]);
    s.at(2480, () => play('coin'));
  },

  /** Pawn: the people come for him, and the crown changes heads. */
  p(s, from) {
    const { x, y } = s.k, mx = Math.max(230, Math.min(570, x));
    s.shade([[0, 0], [260, 0.82], [2150, 0.82], [2650, 0]], '#160f12');
    const glow = s.draw(1000, 560, [['ellipse', { rx: 480, ry: 250, fill: '#b4502c', opacity: 0.28 }], ['ellipse', { rx: 330, ry: 160, fill: '#e08a3c', opacity: 0.3 }]]);
    s.go(glow, [[200, 400, 860, 0.6, 0, 0], [620, 400, 800, 1, 0, 1], [900, 400, 805, 1.04, 0, 0.8], [1200, 400, 800, 1, 0, 1], [1700, 400, 805, 1.05, 0, 0.85], [2150, 400, 800, 1, 0, 1], [2500, 400, 860, 0.8, 0, 0]]);
    const king = s.img(s.src, 100);
    s.go(king, [[0, x, y, 1, 0, 1, SOFT], [420, mx, 330, 2.1, 0, 1], [680, mx - 6, 330, 2.1, -4, 1], [860, mx + 6, 330, 2.1, 4, 1], [1010, mx, 330, 2.1, 0, 1, SNAP], [1420, mx + 10, 120, 2, 150, 1, SOFT], [1560, mx + 14, 112, 2, 205, 1, FALL], [2050, mx + 30, 760, 1.9, 430, 1], [2060, mx + 30, 900, 1.9, 430, 0]]);
    // the crowd: two rows of pawns, in front of the fire, with whatever was hanging in the barn
    const tool = [['M-3 0V-190H3V0Z', 'M0 -240L13 -186H-13Z'], ['M-3 0V-180H3V0Z', 'M-20 -226V-190Q-20 -174 0 -174Q20 -174 20 -190V-226H13V-190H4V-230H-4V-190H-13V-226Z'], ['M-3 0V-205H3V0Z', 'M-5 -208Q40 -238 66 -196Q32 -214 -5 -192Z'], ['M-4 0V-170H4V0Z', 'M-10 -170Q-22 -196 0 -226Q22 -196 10 -170Z']];
    for (let row = 0; row < 2; row++) for (let i = 0; i < 7 + row; i++) {
      const cx = 400 + (i - (6 + row) / 2) * (row ? 116 : 122), t = 400 + Math.abs(i - 3) * 30 + row * 90, base = row ? 745 : 672, k = tool[(i * 3 + row) % 4], fire = (i * 3 + row) % 4 === 3;
      const pole = s.draw(140, 520, [['path', { d: k[0], fill: row ? '#6b4a30' : '#3d2a20', transform: 'translate(0 40)' }], ['path', { d: k[1], fill: fire ? '#f0a03c' : row ? '#c3c8ca' : '#6f7579', stroke: INK, 'stroke-width': 3, transform: 'translate(0 40)' }]]);
      const up = (d) => base - 60 - d, lean = rnd(-7, 7);
      s.go(pole, [[t, cx + 34, 1060, 1, lean, 1, SNAP], [t + 300, cx + 34, up(0), 1, lean, 1], [980, cx + 34, up(-24), 1, lean, 1, SNAP], [1080, cx + 34, up(row ? 70 : 95), 1, lean, 1, SOFT], [1360, cx + 34, up(0), 1, -lean, 1], [1560, cx + 34, up(34), 1, lean, 1], [1760, cx + 34, up(0), 1, lean, 1], [1980, cx + 34, up(44), 1, -lean, 1], [2180, cx + 34, up(0), 1, lean, 1, FALL], [2520, cx + 34, 1060, 1, lean, 1]]);
      const man = s.img(from.src, 190, row ? 'fin-man' : 'fin-man far');
      s.go(man, [[t, cx, 960, 1, 0, 1, SNAP], [t + 300, cx, base, 1, 0, 1], [980, cx, base + 10, 1, 0, 1, SNAP], [1080, cx, base - 34, 1, 0, 1, FALL], [1300, cx, base, 1, 0, 1], [1560 + i * 14, cx, base - 20, 1, 0, 1], [1760, cx, base, 1, 0, 1], [1980 + i * 10, cx, base - 24, 1, 0, 1], [2180, cx, base, 1, 0, 1, FALL], [2560, cx, 960, 1, 0, 1]]);
    }
    s.at(430, () => play('march')); s.at(1020, () => play('crowd')); s.at(1060, () => play('blade')); s.bang(1050, mx, 400, 300); s.quake(1060, 9); s.chips(1060, mx, 400, 9, { spread: 260 });
    // the crown leaves him at the top and comes down on the pawn that did it
    const cr = s.crown(60);
    s.go(cr, [[1559, mx, 60, 1.6, -30, 0], [1560, mx, 60, 1.6, -30, 1, SOFT], [1850, (mx + from.x) / 2, 30, 1.7, 200, 1, SOFT], [2420, from.x, from.y - 34, 0.75, 360, 1, SNAP], [2480, from.x, from.y - 42, 0.75, 366, 1, FALL], [2540, from.x, from.y - 34, 0.75, 360, 1]]);
    s.at(2420, () => play('coin')); s.ring(2430, from.x, from.y - 30, 260); s.chips(2430, from.x, from.y - 40, 8, { spread: 110, size: 14 });
    s.at(2050, () => play('wood')); remains(s, 2200, { x, y: y - 40, r: 0 });
  },

  /** Knight: the whole board goes dark, the moon comes up, and he only needs one jump. */
  n(s, from) {
    const { x, y } = s.k, dir = from.x <= x ? 1 : -1, cx = 400;
    s.shade([[0, 0], [280, 1], [3050, 1], [3500, 0]], '#0a0d14');
    const moon = s.draw(620, 620, [['circle', { r: 300, fill: '#8d8a78', opacity: 0.16 }], ['circle', { r: 232, fill: '#eadfbf' }], ['path', { d: 'M150 -177A232 232 0 0 1 -60 224A250 250 0 0 0 150 -177Z', fill: '#cdbf98' }], ['circle', { cx: -70, cy: -60, r: 38, fill: '#d6c9a3' }], ['circle', { cx: 24, cy: 74, r: 24, fill: '#d6c9a3' }], ['circle', { cx: 60, cy: -110, r: 16, fill: '#d6c9a3' }]]);
    s.go(moon, [[180, cx, 620, 0.9, 0, 0, SOFT], [820, cx, 350, 1, 0, 1], [1690, cx, 340, 1.05, 0, 1, SNAP], [1800, cx, 340, 1.22, 0, 1], [3050, cx, 335, 1.3, 0, 1], [3400, cx, 335, 1.3, 0, 0]]);
    const cloud = (yy, w, t, v) => { const c = s.draw(w, 60, [['path', { d: `M${-w / 2} 8Q${-w * 0.3} -16 ${-w * 0.1} -8Q${w * 0.12} -26 ${w * 0.28} -6Q${w * 0.42} -10 ${w / 2} 8Q0 20 ${-w / 2} 8Z`, fill: '#1a2130' }]]); s.go(c, [[t, cx - v, yy, 1, 0, 0], [t + 400, cx - v * 0.5, yy, 1, 0, 1], [3050, cx + v * 1.5, yy, 1, 0, 1], [3400, cx + v * 1.6, yy, 1, 0, 0]]); };
    cloud(250, 520, 300, 70); cloud(430, 640, 420, -90);
    const hill = s.draw(900, 260, [['path', { d: 'M-450 130V10Q-250 -50 -90 -34Q110 -78 260 -20Q380 -44 450 0V130Z', fill: '#05070b' }]]);
    s.go(hill, [[180, cx, 960, 1, 0, 1, SNAP], [640, cx, 712, 1, 0, 1], [3050, cx, 712, 1, 0, 1, FALL], [3400, cx, 960, 1, 0, 1]]);
    // the king waits on the hill
    const K = 235, KY = 545, { head, body } = s.halves(K, 6);
    s.go(body, [[200, cx, 900, 1, 0, 0, SNAP], [680, cx, KY, 1, 0, 1], [1700, cx, KY, 1, 0, 1], [2620, cx, KY, 1, 0, 1, FALL], [2940, cx - dir * 96, KY + 58, 1, -dir * 84, 1, SNAP], [3000, cx - dir * 96, KY + 54, 1, -dir * 78, 1], [3060, cx - dir * 96, KY + 58, 1, -dir * 83, 1], [3300, cx - dir * 96, KY + 58, 1, -dir * 83, 0]]);
    // two glints of a blade in the dark, then the leap: up, over, and gone
    const lance = (big, t0, op) => { // the horse's head, and the long blade he carries low
      const blade = svg('svg', { viewBox: '0 0 330 330' }, svg('path', { d: 'M236 246L60 288L-88 292L58 268L228 228Z', fill: '#10141b', stroke: '#e8cf97', 'stroke-width': 3 }), svg('path', { d: 'M222 214L246 262M236 238L286 226', stroke: GOLD, 'stroke-width': 11, 'stroke-linecap': 'round' }));
      const horse = s.add(h('div', {}, blade, h('img', { attrs: { src: from.src, alt: '' } })), 330, 330, 'fin-horse');
      const F = -dir * big; // his picture looks left: turn it the way he jumps
      const at2 = (t, px, py, r, o, e) => [t, px, py, F, r, o, e, big];
      s.go(horse, [at2(t0, cx - dir * 560, 700, -dir * 24, 0), at2(t0 + 40, cx - dir * 520, 660, -dir * 24, op, SOFT), at2(t0 + 330, cx - dir * 230, 300, -dir * 16, op, SOFT), at2(t0 + 620, cx - dir * 20, 235, dir * 4, op, SOFT), at2(t0 + 830, cx + dir * 250, 400, dir * 26, op, FALL), at2(t0 + 1000, cx + dir * 620, 700, dir * 40, op)]);
      return horse;
    };
    [[60, 0.12], [32, 0.25]].forEach(([d, o]) => lance(1, 930 + d, o)); lance(1, 930, 1);
    s.at(300, () => play('drum')); s.at(620, () => play('drum')); s.at(940, () => play('gallop'));
    // the cut: one white frame, black shapes, a line from edge to edge
    s.flash(1690, '#f7efdc', 130); s.slash(1690, cx, KY - 12, -dir * 5, { len: 1300, w: 30, dur: 900 }); s.at(1690, () => play('blade')); s.quake(1700, 7);
    // slow motion: the head goes up turning, the crown leaves it
    s.go(head, [[200, cx, 900, 1, 0, 0, SNAP], [680, cx, KY, 1, 0, 1], [1840, cx, KY, 1, 0, 1, SNAP], [2250, cx + dir * 74, KY - 215, 1.15, dir * 150, 1, SOFT], [2520, cx + dir * 108, KY - 235, 1.18, dir * 250, 1, FALL], [2960, cx + dir * 175, KY + 74, 1, dir * 430, 1, SNAP], [3060, cx + dir * 205, KY + 50, 1, dir * 480, 1, FALL], [3140, cx + dir * 225, KY + 74, 1, dir * 520, 1], [3300, cx + dir * 240, KY + 74, 1, dir * 535, 0]]);
    const cr = s.crown(100); s.go(cr, [[2249, cx, KY - 200, 0.9, 0, 0], [2250, cx + dir * 70, KY - 240, 0.9, 0, 1, SNAP], [2600, cx - dir * 60, 130, 1.1, -dir * 170, 1, FALL], [3080, cx - dir * 40, KY + 92, 1, -dir * 372, 1, SNAP], [3170, cx - dir * 34, KY + 70, 1, -dir * 366, 1, FALL], [3240, cx - dir * 30, KY + 92, 1, -dir * 360, 1], [3420, cx - dir * 30, KY + 92, 1, -dir * 360, 0]]);
    s.chips(1850, cx, KY - 40, 12, { spread: 300, up: 110, size: 24, dur: 1500 });
    s.dust(2920, cx - dir * 90, KY + 110, 8, 200); s.at(2930, () => play('wood')); s.at(3080, () => play('coin'));
    // black bars above and below, like the cinema
    for (const top of [1, 0]) { const bar = s.add(h('div', { style: { background: '#000' } }), 800, 84, 'fin-shade'); s.go(bar, [[0, 400, top ? -44 : 844, 1, 0, 1, SNAP], [420, 400, top ? 42 : 758, 1, 0, 1], [3080, 400, top ? 42 : 758, 1, 0, 1], [3400, 400, top ? -44 : 844, 1, 0, 1]]); }
    remains(s, 3180, { x, y: y - 20, r: 0 });
    s.ring(3260, from.x, from.y, 300); s.chips(3260, from.x, from.y, 8, { spread: 120, size: 14 });
  },
};

/**
 * Play the finisher. king: { x, y } and its picture; from: the mating piece { x, y, src }, all in board units.
 * Returns { done: a promise, stop() }.
 */
export function finish(layer, type, king, kingSrc, from, size) {
  const kind = SCENES[type] ? type : 'q';
  const s = new Scene(layer, king, kingSrc, size);
  SCENES[kind](s, from);
  let end;
  const done = new Promise((r) => { end = r; });
  s.at(LENGTH[kind], () => end());
  return { done, stop() { s.stop(); end(); } };
}

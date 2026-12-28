// Effects: weather over the map, smoke, birds, and what happens on the board when pieces meet.
// Flat ink-and-paper shapes, short and heavy. Everything stops when the phone asks for less motion,
// when the switch in Settings is off, or when the picture isn't on the screen.
import { dozing } from './rest.js';
import { h, svg } from './util.js';
import { finish } from './finishers.js';

/** The 3D part (mate3d.js and three.js) is only fetched when you go and play. Without it, or on a phone that can't, the flat effects do the work. */
let deep = null, asked = null, stoneWar = null;
/** The battlefield in 3D (warfield.js), or null: then the painted one is used. */
export const warIn3D = () => (deep && !still() ? stoneWar : null);
export function loadDeep() { if (!enabled || still()) return null; asked = asked || import('./mate3d.js').then((m) => { if (m.canFilm()) { deep = m; m.warm(); return import('./warfield.js').then((w) => { stoneWar = w; }).catch(() => {}); } return null; }).catch(() => { asked = null; }); return asked; }

let enabled = true;
export function setEffects(v) { enabled = !!v; document.documentElement.dataset.fx = enabled ? 'on' : 'off'; }
/** True when nothing should move. */
export const still = () => !enabled || window.matchMedia('(prefers-reduced-motion: reduce)').matches;

const TAU = Math.PI * 2;
const rnd = (a, b) => a + Math.random() * (b - a);
const pick = (a) => a[Math.floor(Math.random() * a.length)];
const gone = (el, anim) => anim.finished.catch(() => {}).then(() => el.remove());

// ---------- weather: one canvas over a picture ----------
/** What drifts through each season. n: how many at once on a full-size map. */
const AIR = {
  spring: { kind: 'petal', n: 16, tones: ['#f0d9d2', '#e3b9b3', '#f7ece2'], birds: true },
  summer: { kind: 'mote', n: 18, tones: ['#fff3c9', '#f4dd98'], birds: true },
  harvest: { kind: 'leaf', n: 14, tones: ['#c88a3c', '#a9602f', '#ddb25a'], birds: true },
  ember: { kind: 'cinder', n: 24, tones: ['#ffb45e', '#f0803a', '#ffd999'] },
  night: { kind: 'firefly', n: 16, tones: ['#f3e08c', '#d9ec9a'], stars: true },
  delta: { kind: 'sunrain', n: 40, tones: ['#fffbe0', '#dff0d8', '#f0d9ea'], birds: true },
  even: { kind: 'shade', n: 5, tones: ['#10180f'], birds: true }, // the shadows of big slow clouds
  steppe: { kind: 'devil', n: 26, tones: ['#e8c89a', '#c99a68', '#f3dfbd'], birds: true }, // two columns of turning dust
  arches: { kind: 'glint', n: 22, tones: ['#ffffff', '#fff3cf', '#dcefee'], birds: true }, // the sun on slow water
  hedge: { kind: 'wing', n: 13, tones: ['#c9c06a', '#8fae58', '#e2c56c'], birds: true }, // winged seeds, spinning down
  wreck: { kind: 'spray', n: 30, tones: ['#ffffff', '#dfeceb', '#c9dcdc'], birds: true }, // salt water thrown up over the shore, in gusts
  stacks: { kind: 'beam', n: 34, tones: ['#fff0b8', '#f4dd98', '#fffbe0'], birds: true }, // dust in slanting light
  twain: { kind: 'halves', n: 44, tones: ['#fff3c9', '#f8e2a4', '#ffffff'], birds: true }, // sun on the left, a squall on the right
  vigil: { kind: 'drizzle', n: 46, tones: ['#eef0ea', '#d3dcda'], birds: true }, // thin, slow rain
  kilns: { kind: 'soot', n: 30, tones: ['#1c191a', '#2e2a2a', '#4a4442'], birds: true }, // soot coming down, and a spark now and then going up
  rookery: { kind: 'roost', n: 44, tones: ['#ffffff', '#e6eaf4'], birds: true }, // first snow, and rooks going round and round the tower
  fair: { kind: 'clock', n: 24, tones: ['#fffdf0', '#f5f2e2'], birds: true }, // dandelion seeds, going up as often as down
  ledger: { kind: 'scrap', n: 13, tones: ['#f3ecd8', '#fbf7ea', '#d8ccab'], birds: true }, // bits of paper that somebody's going to want back
  frost: { kind: 'snow', n: 46, tones: ['#ffffff', '#dfeaf1'] },
};

/** The later lands bring their own weather: { n, tones, birds, born(p, w, h, first, rnd), move(p, dt, wind, u, w, h), draw(g, p, u) } (lands/landN.js). */
const OWN = {};
export function addAir(kind, a) { if (!a) return; AIR[kind] = { kind, n: a.n, tones: a.tones, birds: a.birds, stars: a.stars }; OWN[kind] = a; }
function spawn(kind, w, hgt, tones, first) {
  const depth = rnd(0.45, 1);
  const p = { x: rnd(-0.1, 1) * w, y: first ? rnd(0, hgt) : -12, z: depth, a: rnd(0, TAU), s: rnd(0.6, 1.6), t: rnd(0, 9), c: pick(tones) };
  if (OWN[kind]) { OWN[kind].born?.(p, w, hgt, first, rnd); return p; }
  if (kind === 'cinder') { p.y = first ? rnd(0, hgt) : hgt + 8; p.life = rnd(4, 8); }
  if (kind === 'sunrain') p.petal = Math.random() < 0.16; // some of the rain is blossom
  if (kind === 'shade') { p.x = first ? rnd(-0.2, 1) * w : -0.14 * w; p.y = rnd(0.42, 0.98) * hgt; p.z = p.y / hgt; p.s = rnd(0.8, 1.3); }
  if (kind === 'devil') { p.home = Math.random() < 0.6 ? 0 : 1; p.k = rnd(0, 1); p.x = w / 2; p.y = hgt / 2; }
  if (kind === 'soot') { p.home = Math.random() < 0.2 ? 1 : 0; if (p.home) { p.y = first ? rnd(0, hgt) : hgt + 6; p.life = rnd(4, 8); } }
  if (kind === 'roost') { p.home = Math.random() < 0.36 ? 1 : 0; if (p.home) { p.k = rnd(0.35, 1); p.y = hgt * 0.2; p.x = w / 2; } }
  if (kind === 'halves') { p.home = Math.random() < 0.62 ? 1 : 0; if (p.home) { p.x = rnd(0.56, 1.02) * w; p.c = '#dfe8ea'; } else { p.x = rnd(0, 0.5) * w; if (!first) p.y = rnd(hgt * 0.4, hgt); } }
  if (kind === 'clock') { p.x = first ? rnd(0, w) : rnd(-0.1, 0.6) * w; p.y = first ? rnd(0, hgt) : hgt * rnd(0.5, 1); }
  if (kind === 'scrap' && !first) { p.x = -10; p.y = rnd(0.05, 0.85) * hgt; }
  if (kind === 'beam') { p.k = rnd(0, 1); p.home = Math.floor(rnd(0, 3)); p.y = rnd(hgt * 0.1, hgt); }
  if (kind === 'spray') { p.k = rnd(0, 1); p.home = Math.random() < 0.5 ? 0 : 1; p.s = rnd(0.5, 1.4); }
  if (kind === 'glint') { p.x = rnd(0, w); p.y = hgt * (0.34 + 0.64 * Math.random() ** 1.4); p.t = first ? rnd(0, 2.4) : 0; }
  if (kind === 'firefly') { p.x = rnd(0, w); p.y = rnd(hgt * 0.36, hgt * 0.95); }
  if (kind === 'mote') { p.x = rnd(0, w); p.y = first ? rnd(hgt * 0.25, hgt) : hgt + 4; }
  return p;
}

function drawBit(g, kind, p, u) {
  g.fillStyle = p.c;
  if (OWN[kind]) { g.save(); OWN[kind].draw(g, p, u); g.restore(); return; }
  if (kind === 'shade') { g.globalAlpha = 0.075; for (const [dx, dy, r] of [[-0.6, 0.05, 0.7], [0, -0.12, 1], [0.7, 0.08, 0.75]]) { g.beginPath(); g.ellipse(p.x + dx * 62 * p.s * u, p.y + dy * 60 * u, 62 * r * p.s * u, 17 * r * p.z * u, 0, 0, TAU); g.fill(); } g.globalAlpha = 1; return; }
  if (kind === 'wing') { const r = 7 * p.z * u, k = Math.cos(p.t * 9 + p.a); g.save(); g.translate(p.x, p.y); g.rotate(0.25 * Math.sin(p.t * 1.3)); g.globalAlpha = 0.45 + p.z * 0.45; g.beginPath(); g.moveTo(0, 0); g.quadraticCurveTo(r * k * 0.5, -r * 0.7, r * k * 1.5, -r * 0.35); g.quadraticCurveTo(r * k, r * 0.1, 0, 0); g.fill(); g.beginPath(); g.ellipse(0, r * 0.1, r * 0.24, r * 0.3, 0, 0, TAU); g.fillStyle = '#6b5a2c'; g.fill(); g.restore(); g.globalAlpha = 1; return; }
  if (kind === 'soot') { if (p.home) { g.globalAlpha = Math.max(0, Math.min(1, p.life)) * p.z; g.fillStyle = '#ffab58'; g.beginPath(); g.arc(p.x, p.y, 1.3 * p.z * u, 0, TAU); g.fill(); } else { const r = 2.1 * p.z * u, q = Math.cos(p.a); g.globalAlpha = 0.3 + p.z * 0.35; g.beginPath(); g.moveTo(p.x - r, p.y - r * q); g.lineTo(p.x + r * 0.4, p.y - r); g.lineTo(p.x + r, p.y + r * q); g.lineTo(p.x - r * 0.3, p.y + r * 0.8); g.fill(); } g.globalAlpha = 1; return; }
  if (kind === 'clock') { const r = 5 * p.z * u; g.save(); g.translate(p.x, p.y); g.rotate(Math.sin(p.t * 0.9 + p.a) * 0.4); g.globalAlpha = 0.4 + p.z * 0.5; g.strokeStyle = p.c; g.lineWidth = 0.8 * u; g.beginPath(); for (let i = -2; i <= 2; i++) { g.moveTo(0, 0); g.lineTo(Math.sin(i * 0.52) * r, -Math.cos(i * 0.52) * r * 0.85); } g.moveTo(0, 0); g.lineTo(0, r * 1.1); g.stroke(); g.fillStyle = '#6b5538'; g.beginPath(); g.ellipse(0, r * 1.25, 0.7 * u, 1.5 * u * p.z, 0, 0, TAU); g.fill(); g.restore(); g.globalAlpha = 1; return; }
  if (kind === 'scrap') { const r = 5.4 * p.z * u, q = Math.cos(p.t * 1.9 + p.a); g.save(); g.translate(p.x, p.y); g.rotate(p.a + Math.sin(p.t) * 0.5); g.scale(1, 0.18 + 0.82 * Math.abs(q)); g.globalAlpha = 0.55 + p.z * 0.4; if (q < 0) g.fillStyle = '#c9bc98'; g.beginPath(); g.moveTo(-r, -r * 0.62); g.quadraticCurveTo(0, -r * 0.9, r, -r * 0.62); g.lineTo(r * 0.9, r * 0.66); g.quadraticCurveTo(0, r * 0.4, -r * 0.94, r * 0.7); g.fill(); if (q > 0.3) { g.strokeStyle = 'rgba(37,52,79,.55)'; g.lineWidth = 0.7 * u; g.beginPath(); for (const y of [-0.3, 0, 0.3]) { g.moveTo(-r * 0.62, y * r); g.lineTo(r * (y ? 0.6 : 0.3), y * r); } g.stroke(); } g.restore(); g.globalAlpha = 1; return; }
  if (kind === 'roost' && p.home) { const s = (2.4 + 2.6 * p.z) * u, up = Math.sin(p.t * (7 + p.s * 2) + p.a) * s * 0.55; g.globalAlpha = 0.75; g.strokeStyle = '#14151f'; g.lineWidth = 1.3 * u; g.beginPath(); g.moveTo(p.x - s, p.y - up); g.quadraticCurveTo(p.x - s * 0.4, p.y - up - s * 0.3, p.x, p.y); g.quadraticCurveTo(p.x + s * 0.4, p.y - up - s * 0.3, p.x + s, p.y - up); g.stroke(); g.globalAlpha = 1; return; }
  if (kind === 'roost') { g.globalAlpha = 0.4 + p.z * 0.5; g.beginPath(); g.arc(p.x, p.y, 1.7 * p.z * u, 0, TAU); g.fill(); g.globalAlpha = 1; return; }
  if (kind === 'halves' && !p.home) { g.globalAlpha = 0.18 + 0.4 * Math.abs(Math.sin(p.t * 0.8 + p.a)); g.beginPath(); g.arc(p.x, p.y, 1.5 * p.z * u, 0, TAU); g.fill(); g.globalAlpha = 1; return; }
  if (kind === 'halves' || kind === 'drizzle') { const k = kind === 'drizzle' ? 6 : 12; g.globalAlpha = (kind === 'drizzle' ? 0.16 : 0.24) + p.z * 0.3; g.strokeStyle = p.c; g.lineWidth = (kind === 'drizzle' ? 0.9 : 1.2) * u; g.beginPath(); g.moveTo(p.x, p.y); g.lineTo(p.x - k * 0.32 * p.z * u, p.y - k * p.z * u); g.stroke(); g.globalAlpha = 1; return; }
  if (kind === 'beam') { const T = performance.now() / 1000; const on = 0.5 + 0.5 * Math.sin(T * 0.35 + p.home * 2.1); g.globalAlpha = (0.15 + 0.75 * on) * (0.5 + 0.5 * Math.sin(p.t * 1.1 + p.a)); g.beginPath(); g.arc(p.x, p.y, (0.8 + p.z) * u, 0, TAU); g.fill(); g.globalAlpha = 1; return; }
  if (kind === 'spray') { if (p.t < 0) return; g.globalAlpha = Math.max(0, 0.75 - p.t * 0.5); g.beginPath(); g.arc(p.x, p.y, (0.9 + 1.7 * p.k) * p.z * u, 0, TAU); g.fill(); g.globalAlpha = 1; return; }
  if (kind === 'glint') { const k = Math.sin(Math.min(1, p.t / 2.4) * Math.PI), r = (2.2 + 3 * p.z) * k * u; g.globalAlpha = k * 0.75; g.beginPath(); g.moveTo(p.x - r * 2, p.y); g.quadraticCurveTo(p.x, p.y, p.x, p.y - r); g.quadraticCurveTo(p.x, p.y, p.x + r * 2, p.y); g.quadraticCurveTo(p.x, p.y, p.x, p.y + r); g.quadraticCurveTo(p.x, p.y, p.x - r * 2, p.y); g.fill(); g.globalAlpha = 1; return; }
  if (kind === 'sunrain' && !p.petal) { g.globalAlpha = 0.22 + p.z * 0.4; g.strokeStyle = p.c; g.lineWidth = 1.1 * u; g.beginPath(); g.moveTo(p.x, p.y); g.lineTo(p.x - 1.6 * p.z * u, p.y - 11 * p.z * u); g.stroke(); g.globalAlpha = 1; return; }
  if (kind === 'petal' || kind === 'leaf' || kind === 'sunrain') { // a flat shape turning over as it falls
    const r = (kind === 'leaf' ? 5.2 : 3.6) * p.z * u;
    g.save(); g.translate(p.x, p.y); g.rotate(p.a); g.scale(1, 0.25 + 0.75 * Math.abs(Math.cos(p.t * 1.7)));
    g.globalAlpha = 0.5 + p.z * 0.45;
    g.beginPath(); g.moveTo(-r, 0); g.quadraticCurveTo(0, -r * 0.95, r, 0); g.quadraticCurveTo(0, r * 0.95, -r, 0); g.fill();
    if (kind === 'leaf') { g.strokeStyle = 'rgba(40,20,10,.45)'; g.lineWidth = 0.8 * u; g.beginPath(); g.moveTo(-r * 1.35, 0); g.lineTo(r * 0.6, 0); g.stroke(); }
    g.restore();
  } else if (kind === 'firefly') {
    const k = Math.max(0, Math.sin(p.t * 1.3)), r = 1.5 * p.z * u;
    g.globalAlpha = k * 0.2; g.beginPath(); g.arc(p.x, p.y, r * 4, 0, TAU); g.fill();
    g.globalAlpha = k; g.beginPath(); g.arc(p.x, p.y, r, 0, TAU); g.fill();
  } else {
    g.globalAlpha = kind === 'mote' ? 0.2 + 0.4 * Math.abs(Math.sin(p.t)) : kind === 'cinder' ? Math.max(0, Math.min(1, p.life)) * p.z : 0.35 + p.z * 0.55;
    g.beginPath(); g.arc(p.x, p.y, (kind === 'snow' ? 2.2 : 1.35) * p.z * u, 0, TAU); g.fill();
  }
  g.globalAlpha = 1;
}

function step(kind, p, dt, wind, u, W, H) {
  p.t += dt;
  if (OWN[kind]) { OWN[kind].move(p, dt, wind, u, W, H); return; }
  const v = 26 * p.z * u;
  if (kind === 'shade') { p.x += (7 + 5 * wind) * p.s * u * dt; return; }
  if (kind === 'devil') { const T = performance.now() / 1000, W = 400 * u, c = ((T * (p.home ? 9 : 14) + p.home * 260) % 520) - 60; p.k = (p.k + dt * 0.35) % 1; p.a += dt * (7 - p.k * 3); const r = (4 + p.k * 20) * (p.home ? 0.6 : 1) * u; p.x = (c / 400) * W + Math.sin(T * 1.3 + p.k * 5) * 6 * u + Math.cos(p.a) * r; p.y = (p.home ? 178 : 250) * u - p.k * (p.home ? 44 : 78) * u + Math.sin(p.a) * r * 0.25; return; }
  if (kind === 'soot') { if (p.home) { p.y -= v * 1.2 * dt; p.x += (6 + wind * 12 + Math.sin(p.t * 2 + p.a) * 9) * u * dt; p.life -= dt; if (p.life < 0) { p.y = 640 * u; p.life = rnd(4, 8); } } else { p.y += v * 0.6 * dt; p.x += (5 + wind * 12 + Math.sin(p.t * 0.9 + p.a) * 8) * u * dt; p.a += dt * p.s; } return; }
  if (kind === 'clock') { const lift = Math.sin(p.t * 0.32 + p.a); p.y += (lift * 15 - 3 - wind * 5) * p.z * u * dt; p.x += (9 + wind * 26 + Math.sin(p.t * 0.8 + p.a) * 6) * p.z * u * dt; if (p.y < -14 * u) p.x = 9e9; return; }
  if (kind === 'scrap') { p.x += (15 + wind * 48 + Math.sin(p.t * 0.7 + p.a) * 12) * p.z * u * dt; p.y += (Math.sin(p.t * 1.1 + p.s * 5) * 17 + 5 - wind * 10) * p.z * u * dt; p.a += dt * (0.3 + wind * 0.9) * p.s; return; }
  if (kind === 'roost') { if (p.home) { const a = p.a + p.t * (0.34 + 0.2 / p.k); p.x = (200 + Math.cos(a) * 118 * p.k) * u; p.y = (92 + Math.sin(a) * 40 * p.k + Math.sin(p.t * 0.6 + p.s * 9) * 6) * u; } else { p.y += v * 0.7 * dt; p.x += (4 + wind * 9 + Math.sin(p.t + p.a) * 7) * p.z * u * dt; } return; }
  if (kind === 'halves') { if (p.home) { p.y += 270 * p.z * u * dt; p.x += 86 * p.z * u * dt; } else { p.y -= v * 0.15 * dt; p.x += (3 + wind * 5 + Math.sin(p.t * 0.7 + p.a) * 5) * u * dt; if (p.x > 212 * u) p.x = -4; } return; }
  if (kind === 'drizzle') { p.y += 120 * p.z * u * dt; p.x += (38 + wind * 14) * p.z * u * dt; return; }
  if (kind === 'beam') { p.k = (p.k + dt * 0.012 * p.s) % 1; const W = 400 * u, top = [0.42, 0.72, 1.04][p.home]; p.y -= 3 * u * dt; if (p.y < 60 * u) p.y = 600 * u; p.x = W * (top + (p.k - 0.5) * 0.17) - p.y * 0.46 + Math.sin(p.t * 0.5 + p.a) * 5 * u; return; }
  if (kind === 'spray') { if (p.t > 1.6 || !p.vx) { p.t = -((p.home ? 2.6 : 0) + 5.2 - ((performance.now() / 1000 + (p.home ? 2.6 : 0)) % 5.2)) % 5.2 - p.k * 0.25; p.x = (p.home ? 0.93 : 0.06) * 400 * u; p.y = (p.home ? 210 : 330) * u; p.vx = (p.home ? -1 : 1) * rnd(8, 46) * p.s * u; p.vy = -rnd(46, 120) * p.s * u; } if (p.t < 0) return; p.x += (p.vx + wind * 12 * u) * dt; p.y += p.vy * dt; p.vy += 120 * u * dt; return; }
  if (kind === 'sunrain' && !p.petal) { p.y += 230 * p.z * u * dt; p.x += 30 * p.z * u * dt; }
  else if (kind === 'sunrain') { p.y += v * 0.6 * dt; p.x += (wind * 18 + Math.sin(p.t * 1.4) * 14) * p.z * u * dt; p.a += dt * p.s; }
  else if (kind === 'snow') { p.y += v * 0.85 * dt; p.x += (wind * 9 + Math.sin(p.t + p.a) * 7) * p.z * u * dt; }
  else if (kind === 'petal' || kind === 'leaf') { p.y += v * (kind === 'leaf' ? 0.95 : 0.7) * dt; p.x += (wind * 24 + Math.sin(p.t * 1.4) * 14) * p.z * u * dt; p.a += dt * p.s; }
  else if (kind === 'cinder') { p.y -= v * 1.1 * dt; p.x += (wind * 14 + Math.sin(p.t * 2 + p.a) * 10) * u * dt; p.life -= dt; }
  else if (kind === 'mote') { p.y -= v * 0.2 * dt; p.x += (wind * 6 + Math.sin(p.t * 0.7 + p.a) * 6) * u * dt; }
  else { p.x += Math.cos(p.t * 0.8 + p.a) * 11 * u * dt; p.y += Math.sin(p.t * 1.1 + p.a * 2) * 9 * u * dt; }
}

/**
 * Living air over a picture. season: a world id; smokeFrom(): the elements that smoke right now.
 * Returns { season(id), stop() }. It stops by itself when the picture leaves the page.
 */
export function weather(box, season, { smokeFrom = null, scale = 1, sky = 0.33 } = {}) {
  if (still()) return { season() {}, stop() {} };
  const cv = h('canvas', { class: 'air', attrs: { 'aria-hidden': 'true' } });
  box.append(cv);
  const g = cv.getContext('2d');
  let W = 0, H = 0, u = 1, air = AIR[season] || AIR.spring, bits = [], puffs = [], flock = null, star = null;
  let last = 0, raf = 0, dead = false, seen = true, vents = [], ventsAt = 0, nextFlock = rnd(1.5, 5), nextStar = rnd(3, 9), clock = 0;
  const size = () => {
    const r = box.getBoundingClientRect(), d = Math.min(r.width > 800 ? 1 : 1.5, window.devicePixelRatio || 1);
    if (!r.width) return;
    W = cv.width = Math.round(r.width * d); H = cv.height = Math.round(r.height * d); u = (W / 400) * scale;
  };
  const fill = () => { const n = Math.round(air.n * Math.min(1, scale + 0.1)); bits = W ? Array.from({ length: n }, () => spawn(air.kind, W, H, air.tones, true)) : []; };
  size(); fill();
  const ro = new ResizeObserver(() => { const had = W; size(); if (!had) fill(); });
  ro.observe(box);
  const io = new IntersectionObserver((e) => { seen = e[e.length - 1].isIntersecting; if (seen) wake(); });
  io.observe(box);
  const wake = () => { if (!raf && !dead) { last = 0; raf = requestAnimationFrame(frame); } };
  const onVis = () => { if (!document.hidden) wake(); };
  document.addEventListener('visibilitychange', onVis);
  const stop = () => { dead = true; cancelAnimationFrame(raf); ro.disconnect(); io.disconnect(); document.removeEventListener('visibilitychange', onVis); cv.remove(); };

  function birds(dt) {
    if (!flock) {
      if ((nextFlock -= dt) > 0) return;
      const dir = pick([-1, 1]);
      flock = { dir, x: dir > 0 ? -30 * u : W + 30 * u, y: rnd(0.05, sky * 0.55) * H, v: rnd(22, 32), n: Array.from({ length: 3 + Math.floor(Math.random() * 4) }, (_, i) => ({ dx: -i * rnd(11, 15), dy: (i % 2 ? 1 : -1) * i * rnd(3, 5), f: rnd(0, TAU), s: rnd(0.8, 1.15) })) };
    }
    flock.x += flock.dir * flock.v * u * dt;
    g.strokeStyle = 'rgba(20,24,30,.72)'; g.lineCap = 'round'; g.lineWidth = 1.3 * u;
    for (const b of flock.n) {
      const beat = Math.sin(clock * 8 + b.f) * (Math.sin(clock * 0.9 + b.f) > -0.3 ? 1 : 0.15); // flap, then glide
      const x = flock.x + b.dx * flock.dir * u, y = flock.y + b.dy * u + Math.sin(clock + b.f) * 2 * u, r = 5 * b.s * u, k = beat * 3 * u;
      g.beginPath(); g.moveTo(x - r, y - k); g.quadraticCurveTo(x - r * 0.4, y - r * 0.5 - k * 0.3, x, y); g.quadraticCurveTo(x + r * 0.4, y - r * 0.5 - k * 0.3, x + r, y - k); g.stroke();
    }
    if (flock.x < -110 * u || flock.x > W + 110 * u) { flock = null; nextFlock = rnd(9, 20); }
  }
  function shooting(dt) {
    if (!star) { if ((nextStar -= dt) > 0) return; star = { x: rnd(0.15, 0.7) * W, y: rnd(0.02, sky * 0.35) * H, t: 0 }; }
    star.t += dt;
    const k = star.t / 0.7;
    if (k >= 1) { star = null; nextStar = rnd(8, 20); return; }
    const L = 46 * u * Math.sin(k * Math.PI), x = star.x + 90 * u * k, y = star.y + 34 * u * k;
    const gr = g.createLinearGradient(x, y, x - L, y - L * 0.38); gr.addColorStop(0, 'rgba(255,255,255,.95)'); gr.addColorStop(1, 'rgba(255,255,255,0)');
    g.strokeStyle = gr; g.lineWidth = 1.7 * u; g.beginPath(); g.moveTo(x, y); g.lineTo(x - L, y - L * 0.38); g.stroke();
  }
  function smoke(dt) {
    if (!smokeFrom) return;
    if ((ventsAt -= dt) <= 0) { // where the chimneys are (the home changes when a road is finished)
      ventsAt = 2;
      const o = cv.getBoundingClientRect(), k = W / (o.width || 1);
      vents = smokeFrom().slice(0, 5).map((e) => { const r = e.getBoundingClientRect(); return { x: (r.left + r.width / 2 - o.left) * k, y: (r.bottom - o.top) * k, wait: rnd(0, 0.9) }; });
    }
    for (const v of vents) if ((v.wait -= dt) <= 0) { v.wait = rnd(0.55, 0.95); puffs.push({ x: v.x, y: v.y, t: 0, r: rnd(1.2, 1.9) }); }
    puffs = puffs.filter((p) => (p.t += dt) < 3.4);
    g.fillStyle = air.stars ? '#93a3b1' : '#eef0ee';
    for (const p of puffs) {
      const k = p.t / 3.4;
      p.y -= 9 * u * dt; p.x += (2 + wind * 9 * k) * u * dt;
      g.globalAlpha = 0.42 * Math.min(1, p.t * 4) * (1 - k); g.beginPath(); g.arc(p.x, p.y, (p.r + k * 4.6) * u, 0, TAU); g.fill();
    }
    g.globalAlpha = 1;
  }
  let wind = 0.5;
  function frame(now) {
    raf = 0;
    if (dead) return;
    if (!cv.isConnected) { stop(); return; }
    if (document.hidden || !seen) return; if (dozing()) { last = 0; raf = requestAnimationFrame(frame); return; }
    raf = requestAnimationFrame(frame);
    if (last && now - last < 30) return; // about 30 pictures a second is plenty, and easier on the battery
    const dt = last ? Math.min(0.08, (now - last) / 1000) : 0.033;
    last = now; clock += dt;
    if (!W) return;
    wind = 0.55 + Math.sin(clock * 0.35) * 0.45 + Math.max(0, Math.sin(clock * 0.21 + 2)) * 0.7; // gusts
    g.clearRect(0, 0, W, H);
    if (air.birds) birds(dt);
    if (air.stars) shooting(dt);
    smoke(dt);
    bits.forEach((p, i) => {
      step(air.kind, p, dt, wind, u, W, H);
      if (p.y > H + 14 || p.x > W + 30 || p.x < -0.15 * W || p.y < -20 || (p.life != null && p.life <= 0)) { bits[i] = spawn(air.kind, W, H, air.tones, false); return; }
      drawBit(g, air.kind, p, u);
    });
  }
  wake();
  return { season(id) { const a = AIR[id] || AIR.spring; if (a !== air) { air = a; flock = null; star = null; fill(); } puffs = []; ventsAt = 0; }, stop };
}

// ---------- on the board ----------
const INK = '#0d1014';
/** A jagged star, as path data around 0,0. */
function jag(n, r1, r2) {
  let d = '';
  for (let i = 0; i < n * 2; i++) { const a = (i / (n * 2)) * TAU, r = (i % 2 ? r2 : r1) * rnd(0.82, 1.12); d += `${i ? 'L' : 'M'}${(Math.cos(a) * r).toFixed(1)} ${(Math.sin(a) * r).toFixed(1)}`; }
  return `${d}Z`;
}
const WEIGHT = { p: 0.72, n: 0.95, b: 0.95, r: 1.1, q: 1.35, k: 1.4 };
const TONE = { w: ['#f4efe4', '#c9c1b0'], b: ['#4b4a50', '#26262b'] };

export class BoardFx {
  constructor(board) {
    this.board = board;
    this.layer = h('div', { class: 'fx-layer', attrs: { 'aria-hidden': 'true' } });
    board.el.append(this.layer);
    board.fx = this;
    this.lag = 130; // when a moving piece arrives, in ms
    this.scene = null; this.busy = Promise.resolve(); // busy: settles when a finisher is over
  }

  /** Middle of a square, in % of the board. */
  at(sq) { const c = this.board.gridOf(sq); return { left: `${c.x * 12.5 + 6.25}%`, top: `${c.y * 12.5 + 6.25}%` }; }
  put(sq, cls, kids, box = '-50 -50 100 100') {
    const el = h('div', { class: `fx ${cls}`, style: this.at(sq) }, svg('svg', { viewBox: box }, ...kids));
    this.layer.append(el);
    return el;
  }

  clear() { if (this.fallen) this.fallen.style.opacity = ''; this.fallen = null; this.rare = false; this.run = null; this.stamp = null; this.filming = this.ended = false; this.info = this.over = null; this.lag = 130; this.board.piecesEl.classList.remove('slow'); if (this.scene) this.scene.stop(); this.scene = null; this.layer.textContent = ''; }

  /** A piece has just been set down: a little dust on both sides. */
  land(sq, type) {
    if (still()) return;
    const w = WEIGHT[type] || 1;
    for (const d of [-1, 1]) {
      const el = this.put(sq, 'fx-dust', [svg('path', { d: 'M-15 6a8 8 0 0 1 9-11a10 10 0 0 1 17 1a7 7 0 0 1 5 10Z', fill: '#efe6d2' })]);
      gone(el, el.animate([{ transform: `translate(${-50 + d * 18}%, 8%) scale(${0.25 * w * d}, ${0.25 * w})`, opacity: 0.75 }, { transform: `translate(${-50 + d * 50}%, 0%) scale(${0.62 * w * d}, ${0.62 * w})`, opacity: 0 }], { duration: 330, delay: this.lag + 20, easing: 'cubic-bezier(.1,.7,.3,1)', fill: 'both' }));
    }
  }

  /** A capture: a hard flash, the piece cut in two, and chips. el: the captured piece's picture. */
  capture({ el, sq, from, color, type }) {
    if (still()) return false;
    const w = WEIGHT[type] || 1, c = this.board.gridOf(sq), f = from ? this.board.gridOf(from) : { x: c.x, y: c.y + 1 };
    const len = Math.hypot(c.x - f.x, c.y - f.y) || 1, dx = (c.x - f.x) / len, dy = (c.y - f.y) / len, turn = (Math.atan2(dy, dx) * 180) / Math.PI;
    const hit = this.lag;
    if (deep) {
      const by = from && this.board.pieceOn(sq), put = { box: this.layer, type, color, cx: c.x, cy: c.y, dx, dy, big: w, by: by && (by.getAttribute('src').match(/[wb]([KQRBNP])\.svg/) || [])[1]?.toLowerCase() };
      const token = this.stamp = {}; setTimeout(() => { el.remove(); if (this.stamp !== token || !this.layer.isConnected || !this.layer.offsetParent) return; if (!deep.smash(put)) this.chips(sq, TONE[color], 6, { dx, dy }); }, hit);
      this.nudge(dx * 4 * w, dy * 4 * w, hit); return true;
    }
    // two halves, cut along the way the attacker came
    const src = el.getAttribute('src');
    setTimeout(() => el.remove(), hit);
    const nx = -dy, ny = dx, far = 100;
    for (const s of [-1, 1]) {
      const pt = (a, b) => `${(50 + dx * a + nx * b).toFixed(1)}% ${(50 + dy * a + ny * b).toFixed(1)}%`;
      const half = h('img', { class: 'fx-half', attrs: { src, alt: '' }, style: { left: `${c.x * 12.5}%`, top: `${c.y * 12.5}%`, clipPath: `polygon(${pt(-far, 0)}, ${pt(-18, s * 5)}, ${pt(4, -s * 4)}, ${pt(far, 0)}, ${pt(far, s * far)}, ${pt(-far, s * far)})` } });
      this.layer.append(half);
      const X = dx * 60 + nx * s * 74, Y = dy * 60 + ny * s * 74;
      gone(half, half.animate([
        { transform: 'none', opacity: 0, offset: 0 }, { transform: 'none', opacity: 1, offset: 0.01 },
        { transform: `translate(${X * 0.7}%, ${Y * 0.7 - 14}%) rotate(${s * 30}deg)`, opacity: 1, offset: 0.45, easing: 'ease-in' },
        { transform: `translate(${X}%, ${Y + 46}%) rotate(${s * 78}deg)`, opacity: 0 },
      ], { duration: 560, delay: hit, easing: 'cubic-bezier(.1,.7,.3,1)', fill: 'forwards' }));
    }
    const flash = this.put(sq, 'fx-hit', [svg('path', { d: jag(9, 46, 21), fill: '#f6ead0', stroke: INK, 'stroke-width': '3.5', 'stroke-linejoin': 'round' }), svg('path', { d: jag(7, 25, 11), fill: '#d1ab67' })]);
    gone(flash, flash.animate([{ transform: `translate(-50%,-50%) scale(${0.35 * w})`, opacity: 1 }, { transform: `translate(-50%,-50%) scale(${1.12 * w}) rotate(9deg)`, opacity: 1, offset: 0.4 }, { transform: `translate(-50%,-50%) scale(${1.2 * w}) rotate(12deg)`, opacity: 0 }], { duration: 250, delay: hit, easing: 'cubic-bezier(.1,.8,.3,1)', fill: 'both' }));
    const cut = this.put(sq, 'fx-cut', [svg('path', { d: 'M-88 0Q0 -9 92 0Q0 4 -88 0Z', fill: '#fff' })], '-100 -20 200 40');
    gone(cut, cut.animate([{ transform: `translate(-50%,-50%) rotate(${turn}deg) scaleX(.1)`, opacity: 1 }, { transform: `translate(-50%,-50%) rotate(${turn}deg) scaleX(${1.1 * w})`, opacity: 1, offset: 0.35 }, { transform: `translate(-50%,-50%) rotate(${turn}deg) scale(${1.2 * w}, 0)`, opacity: 0 }], { duration: 270, delay: hit - 20, easing: 'cubic-bezier(.1,.8,.3,1)', fill: 'both' }));
    this.chips(sq, TONE[color], Math.round(7 * w), { dx, dy, delay: hit, spread: 105 * w });
    this.nudge(dx * 3 * w, dy * 3 * w, hit);
    return true;
  }

  chips(sq, tones, n, { dx = 0, dy = 0, delay = 0, spread = 90 } = {}) {
    for (let i = 0; i < n; i++) {
      const a = rnd(0, TAU), r = rnd(3.5, 8), el = this.put(sq, 'fx-chip', [svg('path', { d: jag(3, r * 5, r * 2.6), fill: tones[i % tones.length], stroke: INK, 'stroke-width': '5', 'stroke-linejoin': 'round' })]);
      const x = Math.cos(a) * spread * rnd(0.5, 1) + dx * 55, y = Math.sin(a) * spread * rnd(0.4, 0.9) + dy * 55;
      gone(el, el.animate([{ transform: 'translate(-50%,-50%) scale(.6)', opacity: 1 }, { transform: `translate(${x * 0.8 - 50}%, ${y * 0.8 - 85}%) rotate(${rnd(-200, 200)}deg)`, opacity: 1, offset: 0.55, easing: 'ease-in' }, { transform: `translate(${x - 50}%, ${y}%) rotate(${rnd(-380, 380)}deg)`, opacity: 0 }], { duration: rnd(420, 640), delay, easing: 'cubic-bezier(.1,.7,.3,1)', fill: 'both' }));
    }
  }

  /** The whole board takes the hit. */
  nudge(x, y, delay = 0) { this.board.el.animate([{ transform: 'none' }, { transform: `translate(${x}px, ${y}px)`, offset: 0.3 }, { transform: `translate(${-x * 0.4}px, ${-y * 0.4}px)`, offset: 0.65 }, { transform: 'none' }], { duration: 230, delay, easing: 'ease-out' }); }

  ring(sq, color, { size = 1, delay = 0, width = 7, ms = 520 } = {}) {
    const el = this.put(sq, 'fx-ring', [svg('circle', { r: '40', fill: 'none', stroke: color, 'stroke-width': String(width) })]);
    gone(el, el.animate([{ transform: 'translate(-50%,-50%) scale(.3)', opacity: 1 }, { transform: `translate(-50%,-50%) scale(${1.7 * size})`, opacity: 0 }], { duration: ms, delay, easing: 'cubic-bezier(.1,.7,.3,1)', fill: 'both' }));
  }

  /** Check: the king's square rings like a struck bell. */
  check(sq) { if (still()) return; this.ring(sq, '#d0593f', { delay: 170 }); this.ring(sq, '#d0593f', { delay: 300, width: 4 }); }

  /** Checkmate: a finisher for the piece that gives it (see finishers.js). by: { sq, type } */
  mate(sq, by) {
    const p = this.board.pieceOn(sq), m = this.board.pieceOn(by.sq);
    if (still() || !p || !m) return;
    this.info = this.over = null; this.ended = true;
    if (deep && by.type !== 'k') { this.film(sq, by); return; }
    const mid = (q) => { const c = this.board.gridOf(q); return { x: c.x * 100 + 50, y: c.y * 100 + 50 }; };
    const start = () => { if (!p.isConnected || !this.layer.isConnected) return Promise.resolve(); p.style.opacity = '0'; this.fallen = p; this.scene = finish(this.layer, by.type, mid(sq), p.getAttribute('src'), { ...mid(by.sq), src: m.getAttribute('src') }, this.board.el.clientWidth); return this.scene.done; };
    if (this.lag <= 130) { this.busy = start(); return; }
    const run = this.run = {}; // a slow move first: the scene starts when the piece has arrived
    this.busy = new Promise((r) => setTimeout(r, this.lag + 60)).then(() => (this.run === run ? start() : undefined));
  }

  /** The mate as a film over the whole screen. this.info() gives the words for the end; busy settles with 'next' or 'board'. */
  film(sq, by) {
    const b = this.board, at = (q) => b.gridOf(q), list = b.pieceEls.map((p) => ({ ...at(p.sq), color: p.color, type: p.type, sq: p.sq })), king = list.find((p) => p.sq === sq), from = list.find((p) => p.sq === by.sq), css = getComputedStyle(b.el), tone = (k, d) => css.getPropertyValue(k).trim() || d;
    const run = this.run = {}; this.layer.style.transform = ''; this.filming = true;
    const way = deep.choose(by.type, this.rare || Math.random() < 0.02); this.busy = Promise.all([way, new Promise((r) => setTimeout(r, this.lag + 420))]).then(([w]) => {
      if (this.run !== run || !b.el.isConnected || !b.el.offsetParent) return undefined;
      const mine = king.color === (b.orientation === 'white' ? 'w' : 'b');
      this.scene = deep.film({ type: by.type, king, from, pieces: list.filter((p) => p !== king && p !== from), rect: b.el.getBoundingClientRect(), light: tone('--light-sq', '#e9e3cf'), dark: tone('--dark-sq', '#6e8b6b'), onOver: () => { if (this.over) this.over(); }, info: () => (this.info ? this.info() : mine ? { sub: 'He got you this time.', next: 'Back to the board' } : {}) }, w);
      return this.scene.done;
    });
  }

  /** Not that one: the lights go down for a moment. */
  dim() {
    if (still()) return;
    const el = h('div', { class: 'fx-dim' });
    this.layer.append(el);
    gone(el, el.animate([{ opacity: 0 }, { opacity: 0.62, offset: 0.18 }, { opacity: 0.5, offset: 0.7 }, { opacity: 0 }], { duration: 900, fill: 'both' }));
  }

  /** The winning move of a hard puzzle, played slowly while the board leans in. Call before the move is drawn. */
  slow(sq) {
    if (still()) return;
    this.lag = 470;
    const b = this.board, c = b.gridOf(sq), at = `${c.x * 12.5 + 6.25}% ${c.y * 12.5 + 6.25}%`;
    b.piecesEl.classList.add('slow');
    for (const el of [b.squaresEl, b.piecesEl, b.overlay, this.layer]) { el.style.transformOrigin = at; el.animate([{ transform: 'none', easing: 'cubic-bezier(.3,0,.2,1)' }, { transform: 'scale(1.32)', offset: 0.42 }, { transform: 'scale(1.34)', offset: 0.55, easing: 'cubic-bezier(.4,0,.2,1)' }, { transform: 'none' }], { duration: 1100 }); }
    const v = h('div', { class: 'fx-vignette', style: { background: `radial-gradient(circle at ${at}, transparent 14%, rgba(8,10,14,.82) 52%)` } });
    this.layer.append(v);
    gone(v, v.animate([{ opacity: 0 }, { opacity: 1, offset: 0.35 }, { opacity: 1, offset: 0.55 }, { opacity: 0 }], { duration: 1100, fill: 'both' }));
  }

  /** What a piece leaves behind on its way: 'blade' (a long capture) or 'spark' (a hot streak). */
  trail(from, to, kind) {
    if (still()) return;
    const a = this.board.gridOf(from), b = this.board.gridOf(to), dx = b.x - a.x, dy = b.y - a.y, len = Math.hypot(dx, dy) * 100, rot = (Math.atan2(dy, dx) * 180) / Math.PI;
    if (kind === 'blade') {
      const el = h('div', { class: 'fx-trail', style: { left: `${a.x * 12.5 + 6.25}%`, top: `${a.y * 12.5 + 6.25}%`, width: `${len / 8}%` } }, svg('svg', { viewBox: `0 -30 ${len} 60`, preserveAspectRatio: 'none' }, svg('path', { d: `M0 0Q${len * 0.7} -26 ${len} -6L${len} 6Q${len * 0.7} 14 0 0Z`, fill: '#d1ab67' }), svg('path', { d: `M${len * 0.2} -2Q${len * 0.75} -15 ${len} -3L${len} 3Q${len * 0.75} 6 ${len * 0.2} -2Z`, fill: '#fff' })));
      this.layer.append(el);
      gone(el, el.animate([{ transform: `translateY(-50%) rotate(${rot}deg) scaleX(0)`, opacity: 1, easing: 'cubic-bezier(.1,.7,.3,1)' }, { transform: `translateY(-50%) rotate(${rot}deg) scaleX(1)`, opacity: 1, offset: 0.4 }, { transform: `translateY(-50%) rotate(${rot}deg) scale(1, 0)`, opacity: 0.6 }], { duration: Math.max(420, this.lag * 2), fill: 'both' }));
      return;
    }
    const n = Math.max(5, Math.round(len / 34));
    for (let i = 0; i < n; i++) {
      const k = (i + 0.5) / n, el = h('div', { class: 'fx fx-chip', style: { left: `${(a.x + dx * k) * 12.5 + 6.25}%`, top: `${(a.y + dy * k) * 12.5 + 6.25}%` } }, svg('svg', { viewBox: '-50 -50 100 100' }, svg('path', { d: 'M0 -48Q6 -6 30 0Q6 6 0 48Q-6 6 -30 0Q-6 -6 0 -48Z', fill: i % 3 ? '#f0a24a' : '#ffe2a6' })));
      this.layer.append(el);
      gone(el, el.animate([{ transform: `translate(${rnd(-90, 90) - 50}%, ${rnd(-60, 60) - 50}%) scale(${rnd(0.8, 1.7)})`, opacity: 1 }, { transform: `translate(${rnd(-160, 160) - 50}%, ${rnd(-330, -120)}%) scale(0) rotate(90deg)`, opacity: 1 }], { duration: rnd(460, 800), delay: k * this.lag, fill: 'both', easing: 'ease-out' }));
    }
  }

  /** A piece you gave up on purpose: it burns, and what it was goes up. src: its picture. */
  ghost(sq, src) {
    if (still()) return;
    const c = this.board.gridOf(sq), el = h('img', { class: 'fx-half fx-ghost', attrs: { src, alt: '' }, style: { left: `${c.x * 12.5}%`, top: `${c.y * 12.5}%` } });
    this.layer.append(el);
    const up = c.y > 1 ? -1 : 1;
    gone(el, el.animate([{ transform: 'none', opacity: 0 }, { transform: `translateY(${up * 22}%) scale(1.08)`, opacity: 0.95, offset: 0.2 }, { transform: `translate(9%, ${up * 80}%) scale(1.2)`, opacity: 0.7, offset: 0.6 }, { transform: `translate(-7%, ${up * 150}%) scale(1.35)`, opacity: 0 }], { duration: 1700, delay: this.lag + 120, fill: 'both', easing: 'ease-out' }));
    for (let i = 0; i < 12; i++) {
      const f = this.put(sq, 'fx-chip', [svg('path', { d: 'M0 48C-34 40 -36 6 -14 -14C-10 2 2 0 0 -50C30 -24 42 32 0 48Z', fill: ['#f0a24a', '#d8622f', '#ffe2a6'][i % 3] })]);
      const x = rnd(-190, 190);
      gone(f, f.animate([{ transform: `translate(${x - 50}%, 60%) scale(${rnd(0.9, 1.9)})`, opacity: 0 }, { transform: `translate(${x * 0.9 - 50}%, 0%) scale(${rnd(1, 2)})`, opacity: 1, offset: 0.25 }, { transform: `translate(${x * 0.6 - 50}%, ${rnd(-420, -220)}%) scale(0)`, opacity: 0.8 }], { duration: rnd(600, 1000), delay: this.lag + i * 45, fill: 'both' }));
    }
  }

  /** A pawn becomes something more: a column of light, and he steps out in armour. */
  promote(sq) {
    if (still()) return;
    const c = this.board.gridOf(sq), p = this.board.pieceOn(sq), d = this.lag;
    const el = h('div', { class: 'fx-column', style: { left: `${c.x * 12.5}%` } });
    this.layer.append(el);
    gone(el, el.animate([{ transform: 'scaleX(0)', opacity: 1, easing: 'cubic-bezier(.1,.8,.2,1)' }, { transform: 'scaleX(1.25)', opacity: 1, offset: 0.2 }, { transform: 'scaleX(1)', opacity: 1, offset: 0.6 }, { transform: 'scaleX(0)', opacity: 0.8 }], { duration: 900, delay: d, fill: 'both' }));
    if (p) p.animate([{ filter: 'brightness(4)' }, { filter: 'brightness(4)', offset: 0.35 }, { filter: 'none' }], { duration: 950, delay: d, fill: 'backwards' });
    this.ring(sq, '#f0cf94', { size: 1.5, delay: d + 60, width: 5 });
    this.chips(sq, ['#dfe6ea', '#9aa7b0', '#d1ab67'], 9, { delay: d + 60, spread: 170 });
  }

  /** A clean solve: light runs along the edges of the square and glints. */
  glint(sq, color = '#cdeefa') {
    if (still()) return;
    const star = 'M0 -48Q4 -4 48 0Q4 4 0 48Q-4 4 -48 0Q-4 -4 0 -48Z';
    [[26, -26, 0.62, 0], [-24, 18, 0.42, 110], [18, 28, 0.34, 210]].forEach(([x, y, s, d]) => {
      const el = this.put(sq, 'fx-glint', [svg('path', { d: star, fill: color })]);
      gone(el, el.animate([{ transform: `translate(${x - 50}%, ${y - 50}%) scale(0) rotate(-25deg)`, opacity: 1 }, { transform: `translate(${x - 50}%, ${y - 50}%) scale(${s})`, opacity: 1, offset: 0.4 }, { transform: `translate(${x - 50}%, ${y - 50}%) scale(0) rotate(30deg)`, opacity: 1 }], { duration: 560, delay: 160 + d, fill: 'both', easing: 'ease-out' }));
    });
  }
}

/** A quick star of light anywhere on the screen. */
export function gleam(x, y, size, color) {
  if (still()) return;
  const el = h('div', { class: 'gleam', style: { left: `${x}px`, top: `${y}px`, width: `${size}px` } }, svg('svg', { viewBox: '-50 -50 100 100' }, svg('path', { d: 'M0 -50Q3 -3 50 0Q3 3 0 50Q-3 3 -50 0Q-3 -3 0 -50Z', fill: color })));
  document.body.append(el);
  gone(el, el.animate([{ transform: 'translate(-50%,-50%) scale(0) rotate(-30deg)' }, { transform: 'translate(-50%,-50%) scale(1)', offset: 0.35 }, { transform: 'translate(-50%,-50%) scale(0) rotate(40deg)' }], { duration: 520, easing: 'ease-out', fill: 'both' }));
}

/** Coins and crowns thrown out of a box, falling past it: for a new rank. */
export function treasure(box, { delay = 0, n = 26 } = {}) {
  if (still()) return;
  const COIN = [svg('circle', { r: 44, fill: '#d1ab67', stroke: INK, 'stroke-width': 8 }), svg('circle', { r: 29, fill: 'none', stroke: '#8d6a30', 'stroke-width': 7 })];
  const CROWN = [svg('path', { d: 'M-36 30L-42 -16L-22 2L0 -34L22 2L42 -16L36 30Z', fill: '#e2bd74', stroke: INK, 'stroke-width': 7, 'stroke-linejoin': 'round' })];
  for (let i = 0; i < n; i++) {
    const big = i % 6 === 0, dir = i % 2 ? 1 : -1, x = dir * rnd(30, 250), up = rnd(90, 250), spin = rnd(1, 4) * 360 * dir;
    const el = h('div', { class: 'loot', style: { width: big ? '34px' : `${rnd(15, 22)}px` } }, svg('svg', { viewBox: '-50 -50 100 100' }, ...(big ? CROWN : COIN).map((q) => q.cloneNode(true))));
    box.append(el);
    const flat = (k) => (big ? '' : ` scaleX(${k})`); // coins turn over in the air
    gone(el, el.animate([
      { transform: `translate(-50%, 0) scale(.3)`, opacity: 0, easing: 'cubic-bezier(.1,.7,.4,1)' }, { transform: `translate(${x * 0.2}px, ${-up * 0.4}px) rotate(${spin * 0.1}deg)${flat(0.3)}`, opacity: 1, offset: 0.1 },
      { transform: `translate(${x * 0.65}px, ${-up}px) rotate(${spin * 0.4}deg)${flat(-1)}`, opacity: 1, offset: 0.4, easing: 'cubic-bezier(.5,0,.9,.6)' }, { transform: `translate(${x}px, 460px) rotate(${spin}deg)${flat(1)}`, opacity: 1 },
    ], { duration: rnd(1300, 2000), delay: delay + i * 22, fill: 'both' }));
  }
}

/** The new building rises out of a cloud of dust (over a picture; x and y in % of it). */
export function raiseDust(box, x, y, { delay = 0, wide = 40 } = {}) {
  if (still()) return;
  for (let i = 0; i < 12; i++) {
    const s = i % 2 ? 1 : -1, k = (i + 1) / 12;
    const el = h('div', { class: 'fx fx-cloud', style: { left: `${x}%`, top: `${y}%` } }, svg('svg', { viewBox: '-50 -50 100 100' }, svg('path', { d: 'M-40 22a20 20 0 0 1 6-36a26 26 0 0 1 48-8a20 20 0 0 1 26 28a14 14 0 0 1-6 16Z', fill: i % 3 ? '#cfc4ae' : '#a99d88' })));
    box.append(el);
    gone(el, el.animate([{ transform: `translate(${s * k * 22 - 50}%, -30%) scale(.2)`, opacity: 0 }, { transform: `translate(${s * k * wide * 2 - 50}%, ${-55 - rnd(0, 30)}%) scale(${rnd(0.8, 1.2)})`, opacity: 0.95, offset: 0.35 }, { transform: `translate(${s * k * wide * 3.4 - 50}%, ${-75 - rnd(0, 45)}%) scale(${rnd(1.2, 1.7)})`, opacity: 0 }], { duration: rnd(1100, 1600), delay: delay + i * 26, fill: 'both', easing: 'cubic-bezier(.1,.6,.4,1)' }));
  }
}

/** A storm answers when you win the hardest quests: two bolts and the light of them, over the whole screen. */
export function lightning() {
  if (still()) return;
  const box = h('div', { class: 'storm' });
  document.body.append(box);
  const bolt = (x, delay) => {
    let y = 0, px = x, d = `M${x} 0`, twigs = '';
    while (y < 100) {
      y += rnd(7, 14); px += rnd(-7, 7); d += `L${px.toFixed(1)} ${Math.min(100, y).toFixed(1)}`;
      if (Math.random() < 0.4) { const s = Math.random() < 0.5 ? -1 : 1; twigs += `M${px.toFixed(1)} ${y.toFixed(1)}l${(s * rnd(4, 9)).toFixed(1)} ${rnd(5, 10).toFixed(1)}l${(s * rnd(1, 6)).toFixed(1)} ${rnd(5, 9).toFixed(1)}`; }
    }
    const line = (path, color, w, o) => svg('path', { d: path, fill: 'none', stroke: color, 'stroke-width': w, 'stroke-opacity': o, 'stroke-linejoin': 'round', 'stroke-linecap': 'round', 'vector-effect': 'non-scaling-stroke' });
    const el = h('div', { class: 'bolt' }, svg('svg', { viewBox: '0 0 100 100', preserveAspectRatio: 'none' }, line(d, '#8fc0ff', 22, 0.22), line(twigs, '#a9d0ff', 3, 0.8), line(d, '#cfe4ff', 9, 0.6), line(d, '#ffffff', 4, 1)));
    const sky = h('div', { class: 'bolt-light' });
    box.append(sky, el);
    el.animate([{ opacity: 0 }, { opacity: 1, offset: 0.06 }, { opacity: 0.35, offset: 0.3 }, { opacity: 0.95, offset: 0.4 }, { opacity: 0 }], { duration: 620, delay, fill: 'both' });
    sky.animate([{ opacity: 0 }, { opacity: 0.5, offset: 0.08 }, { opacity: 0 }], { duration: 760, delay, fill: 'both', easing: 'ease-out' });
  };
  bolt(rnd(18, 40), 0); bolt(rnd(58, 84), 780);
  setTimeout(() => box.remove(), 1700);
}

/** Step through a door: the next screen opens out of the place you tapped. */
let tap = { x: 0, y: 0, t: -1e9 };
if (typeof document !== 'undefined') document.addEventListener('pointerdown', (e) => { tap = { x: e.clientX, y: e.clientY, t: performance.now() }; }, { passive: true, capture: true });
export function openFrom(el) {
  if (still() || performance.now() - tap.t > 900 || !el.animate) return;
  const r = el.getBoundingClientRect(), x = tap.x - r.left, y = Math.min(tap.y, window.innerHeight) - r.top;
  el.animate([{ clipPath: `circle(28px at ${x}px ${y}px)` }, { clipPath: `circle(${Math.hypot(window.innerWidth, window.innerHeight)}px at ${x}px ${y}px)` }], { duration: 420, easing: 'cubic-bezier(.5,0,.2,1)' });
}

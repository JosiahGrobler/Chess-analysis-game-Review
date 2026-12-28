// A soft wind off the sea: thin strokes of air that cross the picture from west to east, sometimes curling over.
// Drawn on its own see-through canvas, so whatever lies under it doesn't have to be painted again.
import { dozing } from './rest.js';
import { h } from './util.js';
import { still } from './fx.js';
import { gust as sigh } from './sound.js';

const TAU = Math.PI * 2, rnd = (a, b) => a + Math.random() * (b - a);

/** One stroke of air, as points from left to right. u: how big things are on this screen. */
function stroke(x, y, u, curl) {
  const pts = [], len = rnd(230, 380) * u, bend = rnd(9, 20) * u, ph = rnd(0, TAU), at = rnd(0.55, 0.75), n = 46;
  for (let i = 0; i <= n; i++) {
    const s = i / n;
    pts.push([x + s * len, y + Math.sin(ph + s * 4.4) * bend - s * 10 * u]);
    if (curl && s >= at) { // over itself once, and on
      curl = false; const [cx, cy] = pts[pts.length - 1], r = rnd(10, 17) * u;
      for (let k = 1; k <= 22; k++) { const a = Math.PI / 2 - (k / 22) * TAU, w = r * (1 - 0.25 * (k / 22)); pts.push([cx + Math.cos(a) * w + (k / 22) * r * 0.5, cy - r + Math.sin(a) * w]); }
      x += r * 0.5;
    }
  }
  return pts;
}

/** Wind over a box. every: seconds between gusts. Returns { stop() }; stops by itself when the box leaves the page. */
export function softWind(box, { every = 7, scale = 1, cls = '', loud = 1 } = {}) {
  if (still()) return { stop() {} };
  const cv = h('canvas', { class: `soft-wind ${cls}`, attrs: { 'aria-hidden': 'true' } }), g = cv.getContext('2d');
  box.append(cv);
  let W = 0, H = 0, u = 1, dead = false, last = 0, wait = 1.2, lines = [], was = false, seen = true, wet = false;
  const io = new IntersectionObserver((e) => { seen = e[e.length - 1].isIntersecting; }); io.observe(box);
  const size = () => { const w = box.clientWidth, t = box.clientHeight, d = Math.min(w > 800 ? 1 : 1.5, window.devicePixelRatio || 1); if (Math.round(w * d) !== cv.width || Math.round(t * d) !== cv.height) { cv.width = Math.round(w * d); cv.height = Math.round(t * d); } W = cv.width; H = cv.height; u = Math.max(0.8, Math.min(1.7, w / 400)) * d * scale; };
  const blow = () => {
    const y0 = rnd(0.16, 0.8) * H, x0 = rnd(-0.12, 0.45) * W, n = 3 + Math.floor(Math.random() * 3), one = Math.floor(rnd(0, n));
    for (let i = 0; i < n; i++) lines.push({ p: stroke(x0 + rnd(-70, 70) * u, y0 + (i - n / 2) * rnd(20, 32) * u, u, i === one), t: -i * rnd(0.12, 0.3), d: rnd(2.3, 3.2), w: rnd(1.4, 2.6) * u, a: rnd(0.45, 0.75) });
    sigh(loud);
  };
  const frame = (now) => {
    if (dead) return;
    if (!cv.isConnected && was) { stop(); return; } was = cv.isConnected;
    requestAnimationFrame(frame);
    if (dozing() || !seen || now - last < 30) return;
    const dt = last ? Math.min(0.08, (now - last) / 1000) : 0.03; last = now;
    if ((wait -= dt) <= 0) { wait = every * rnd(0.75, 1.3); size(); if (W) blow(); }
    if (!lines.length && !wet) return;
    g.clearRect(0, 0, W, H); wet = lines.length > 0; g.lineCap = 'round'; g.strokeStyle = '#fdfbf2';
    lines = lines.filter((l) => (l.t += dt) < l.d);
    for (const l of lines) {
      if (l.t <= 0) continue;
      const k = l.t / l.d, e = k * k * (3 - 2 * k), n = l.p.length - 1, head = Math.min(1, e * 1.45) * n, tail = Math.max(0, e * 1.45 - 0.45) * n;
      for (let i = Math.floor(tail); i < head; i++) { // thin at both ends
        const s = (i - tail) / Math.max(1, head - tail), f = Math.sin(Math.min(1, Math.max(0, s)) * Math.PI); if (f <= 0.02) continue;
        const a = l.p[i], b = l.p[Math.min(n, i + 1)];
        g.globalAlpha = l.a * f * Math.min(1, (1 - k) * 4); g.lineWidth = l.w * (0.35 + 0.65 * f); g.beginPath(); g.moveTo(a[0], a[1]); g.lineTo(b[0], b[1]); g.stroke();
      }
    }
    g.globalAlpha = 1;
  };
  function stop() { dead = true; io.disconnect(); cv.remove(); }
  size(); requestAnimationFrame(frame);
  return { stop, blow };
}

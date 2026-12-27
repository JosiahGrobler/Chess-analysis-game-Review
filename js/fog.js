// Fog: one drawn cloud pattern, used over the unknown lands on the map and over the road you haven't walked yet.
import { still } from './fx.js';
import { standAt, PER_WORLD, MAP_SIZE } from './road.js';

export const canvas = (w, hgt = w) => { const c = document.createElement('canvas'); c.width = w; c.height = hgt; return c; };
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));

/** Clouds that fit together at the edges, in a few flat tones like the rest of the drawings. */
let tile = null;
export function clouds() {
  if (tile) return tile;
  const N = 256, c = canvas(N), x = c.getContext('2d'), d = x.createImageData(N, N), f = new Float32Array(N * N);
  let seed = 11; const rnd = () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };
  let sum = 0;
  for (const [n, a] of [[4, 1], [8, 0.62], [16, 0.36], [32, 0.2], [64, 0.09]]) {
    const g = Array.from({ length: n * n }, rnd); sum += a;
    for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) {
      const u = (i / N) * n, v = (j / N) * n, i0 = Math.floor(u), j0 = Math.floor(v), s = (t) => t * t * (3 - 2 * t), p = s(u - i0), q = s(v - j0), i1 = (i0 + 1) % n, j1 = (j0 + 1) % n;
      f[j * N + i] += a * ((g[j0 * n + i0] * (1 - p) + g[j0 * n + i1] * p) * (1 - q) + (g[j1 * n + i0] * (1 - p) + g[j1 * n + i1] * p) * q);
    }
  }
  const TONES = [[134, 149, 160], [158, 172, 181], [183, 195, 201], [207, 216, 219], [226, 231, 232]];
  for (let k = 0; k < N * N; k++) {
    const v = clamp((f[k] / sum - 0.27) / 0.46, 0, 0.999) * (TONES.length - 1), t = Math.floor(v), m = clamp((v - t - 0.40) / 0.2, 0, 1), a = TONES[t], b = TONES[t + 1];
    for (let q = 0; q < 3; q++) d.data[k * 4 + q] = a[q] + (b[q] - a[q]) * m;
    d.data[k * 4 + 3] = 208 + v * 11;
  }
  x.putImageData(d, 0, 0);
  return (tile = c);
}

/** The clouds as an endless pattern: one tile is w × hgt, starting at dx, dy. */
export function cloudFill(x, dx, dy, w, hgt = w) { const p = x.createPattern(clouds(), 'repeat'); p.setTransform(new DOMMatrix([w / 256, 0, 0, hgt / 256, dx, dy])); return p; }

/** Fog on the road ahead of piece n. Each new piece pushes it back; what you're building stays in sight. */
export function roadFog(box, n) {
  const W = 160, H = Math.round((W * MAP_SIZE.h) / MAP_SIZE.w), cv = canvas(W, H), x = cv.getContext('2d'), soft = canvas(W, H), y = soft.getContext('2d');
  cv.className = 'road-fog'; cv.setAttribute('aria-hidden', 'true'); box.append(cv);
  const spots = []; for (let k = 0; k <= PER_WORLD; k++) { const s = standAt(k); spots.push({ x: (s.left / 100) * W, y: (s.top / 100) * H, r: clamp((s.w / 100) * W * 1.05, 14, 46) }); }
  let at = n, goal = n, alive = true, last = 0, was = 0;
  const draw = (t) => {
    y.clearRect(0, 0, W, H);
    for (let k = 0; k <= PER_WORLD; k++) {
      const a = clamp((k - at - 2) / 3, 0, 1) * clamp((PER_WORLD + 1.5 - k) / 3, 0.35, 1); if (!a) continue; // thinner again near the walls
      const s = spots[k]; for (const [dx, r] of [[0, 1], [s.x > W / 2 ? -1.5 : 1.5, 1.15]]) { const cx = s.x + dx * s.r, g = y.createRadialGradient(cx, s.y, 0, cx, s.y, s.r * r); g.addColorStop(0, `rgba(255,255,255,${a})`); g.addColorStop(0.45, `rgba(255,255,255,${a * 0.75})`); g.addColorStop(1, 'rgba(255,255,255,0)'); y.fillStyle = g; y.fillRect(0, 0, W, H); }
    }
    x.globalCompositeOperation = 'source-over'; x.globalAlpha = 1; x.clearRect(0, 0, W, H);
    const lay = (size, dx, dy, a) => { x.globalAlpha = a; x.fillStyle = cloudFill(x, dx, dy, size, size * 0.5); x.fillRect(0, 0, W, H); };
    lay(150, (t * 0.004) % 150, 0, 1); lay(90, 90 - ((t * 0.0025) % 90), 8, 0.35);
    x.globalAlpha = 1; x.globalCompositeOperation = 'destination-in'; x.drawImage(soft, 0, 0);
  };
  const loop = (t) => {
    if (!alive) return;
    if (!cv.isConnected && was) { alive = false; return; } was = cv.isConnected;
    if (t - last > 60 && !document.hidden) { at += (goal - at) * Math.min(1, (t - last) / 420); last = t; draw(t); }
    requestAnimationFrame(loop);
  };
  if (still()) draw(0); else requestAnimationFrame(loop);
  return { to(k) { goal = k; if (still()) { at = k; draw(0); } }, stop() { alive = false; cv.remove(); } };
}

// The tools the armourer works with: turned, bent, cut and modelled shapes. bodies.js makes the people out of them; warriors.js puts them on bones.
import { Matrix4, BufferGeometry, BufferAttribute, LatheGeometry, ExtrudeGeometry, SphereGeometry, CylinderGeometry, TorusGeometry, Shape, Vector2, Vector3, Quaternion, Euler } from '../vendor/three.js';
export const TAU = Math.PI * 2, V = (x = 0, y = 0, z = 0) => new Vector3(x, y, z), clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v)), mix = (a, b, u) => a + (b - a) * u, ease = (a, b, x) => { const u = clamp((x - a) / (b - a)); return u * u * (3 - 2 * u); };
/** Where something goes: place, turn, size. */
export const M = (x = 0, y = 0, z = 0, rx = 0, ry = 0, rz = 0, s = 1) => new Matrix4().compose(V(x, y, z), new Quaternion().setFromEuler(new Euler(rx, ry, rz)), typeof s === 'number' ? V(s, s, s) : s);
// what a part is made of: plate, gold, wood, cloth, the dark inside, light, blades, raw stone in a wound, skin, hair, mail, the second cloth, leather, fur
export const STONE = 0, TRIM = 1, WOOD = 2, CLOTH = 3, HOLLOW = 4, SEAM = 5, STEEL = 6, RAW = 7, SKIN = 8, HAIR = 9, MAIL = 10, LINEN = 11, LEATHER = 12, FUR = 13;
/** Edges sharper than a certain angle stay sharp, the rest is round. Also keeps a fully rounded normal. */
export function crease(g0, deg = 42) {
  const g = g0.index ? g0.toNonIndexed() : g0, p = g.attributes.position, n = p.count, face = new Float32Array(n), F = [], a = V(), b = V(), c = V(), at = new Map(), lim = Math.cos((deg * Math.PI) / 180), N = new Float32Array(n * 3), S = new Float32Array(n * 3), key = (i) => `${Math.round(p.getX(i) * 4000)},${Math.round(p.getY(i) * 4000)},${Math.round(p.getZ(i) * 4000)}`;
  for (let t = 0; t < n; t += 3) { a.fromBufferAttribute(p, t); b.fromBufferAttribute(p, t + 1); c.fromBufferAttribute(p, t + 2); const f = b.clone().sub(a).cross(c.clone().sub(a)), l = f.length(); F.push({ f: l > 1e-12 ? f.divideScalar(l) : V(), l }); for (let k = 0; k < 3; k++) { face[t + k] = t / 3; const q = key(t + k); if (!at.has(q)) at.set(q, []); at.get(q).push(t / 3); } }
  for (let i = 0; i < n; i++) { const me = F[face[i]].f, s = V(), w = V(); for (const j of at.get(key(i))) { const q = F[j]; w.addScaledVector(q.f, q.l); if (q.f.dot(me) > lim) s.addScaledVector(q.f, q.l); } if (s.lengthSq() < 1e-18) s.copy(me); if (w.lengthSq() < 1e-18) w.copy(me); s.normalize(); w.normalize(); N.set([s.x, s.y, s.z], i * 3); S.set([w.x, w.y, w.z], i * 3); }
  const o = new BufferGeometry(); o.setAttribute('position', p.clone()); o.setAttribute('normal', new BufferAttribute(N, 3)); o.setAttribute('soft', new BufferAttribute(S, 3)); return o;
}
let DETAIL = 1; export const detail = (k) => { DETAIL = k; }; const seg = (n, lo = 6) => Math.max(lo, Math.round(n * DETAIL));
export const turned = (pts, { n = 28, sx = 1, sz = 1, fold = 0, folds = 9, deg = 42 } = {}) => { if (pts[0][0] > 0.001 && pts[pts.length - 1][0] > 0.001) { const { top, low } = pts; pts = [...pts, pts[0]]; pts.top = top; pts.low = low; } const g = new LatheGeometry(pts.map(([r, y]) => new Vector2(r, y)), seg(n, fold ? 20 : 8)), p = g.attributes.position; for (let i = 0; i < p.count; i++) { let x = p.getX(i), z = p.getZ(i); if (fold) { const a = Math.atan2(z, x), r = Math.hypot(x, z), y = p.getY(i), k = 1 + fold * Math.cos(a * folds + Math.sin(a * 2) * 1.3) * clamp((pts.top - y) / (pts.top - pts.low || 1)); x = Math.cos(a) * r * k; z = Math.sin(a) * r * k; } p.setX(i, x * sx); p.setZ(i, z * sz); } return crease(g, deg); };
export const slab = (pts, d, b = 0.012, n = 2, deg = 42) => { const g = new ExtrudeGeometry(new Shape(pts.map(([x, y]) => new Vector2(x, y))), { depth: Math.max(0.001, d - 2 * b), bevelEnabled: b > 0, bevelSize: b, bevelThickness: b, bevelOffset: -b, bevelSegments: DETAIL < 0.7 ? 1 : n }); g.translate(0, 0, -Math.max(0.001, d - 2 * b) / 2); return crease(g, deg); };
export const block = (w, h, d, b = 0.014) => slab([[-w / 2, -h / 2], [w / 2, -h / 2], [w / 2, h / 2], [-w / 2, h / 2]], d, b);
export const ball = (r, n = 16) => crease(new SphereGeometry(r, seg(n, 8), seg(n * 0.7, 6)), 60);
export const rod = (r0, r1, h, n = 10) => crease(new CylinderGeometry(r1, r0, h, seg(n, 6)), 42);
export const hoop = (r, t, n = 26, arc = TAU) => crease(new TorusGeometry(r, t, seg(7, 5), seg(n, 10), arc), 70);
export const dome = (r, h, t = 0.03, n = 18) => { const a = []; for (let i = 0; i <= 5; i++) { const q = (i / 5) * Math.PI / 2; a.push([Math.sin(q) * r, Math.cos(q) * h]); } a.push([r + 0.006, -t * 0.5], [r - 0.012, -t], [0, -t * 0.8]); return turned(a.reverse(), { n }); };
/** A rod from a to b. */
export const beam = (a, b, r0, r1 = r0, n = 8) => { const d = b.clone().sub(a), L = d.length(); return [rod(r0, r1, L, n), new Matrix4().compose(a.clone().lerp(b, 0.5), new Quaternion().setFromUnitVectors(V(0, 1, 0), d.normalize()), V(1, 1, 1))]; };
export const blade = (L, w, t = 0.022) => slab([[0, -w / 2], [L * 0.86, -w * 0.4], [L, 0], [L * 0.86, w * 0.4], [0, w / 2]], t, t * 0.45, 1);

/** Triangles, turned the right way out. */
function solid(P, I, deg) {
  let v = 0; for (let t = 0; t < I.length; t += 3) { const a = I[t] * 3, b = I[t + 1] * 3, c = I[t + 2] * 3; v += P[a] * (P[b + 1] * P[c + 2] - P[b + 2] * P[c + 1]) - P[a + 1] * (P[b] * P[c + 2] - P[b + 2] * P[c]) + P[a + 2] * (P[b] * P[c + 1] - P[b + 1] * P[c]); }
  if (v < 0) for (let t = 0; t < I.length; t += 3) { const q = I[t + 1]; I[t + 1] = I[t + 2]; I[t + 2] = q; }
  const g = new BufferGeometry(); g.setAttribute('position', new BufferAttribute(new Float32Array(P), 3)); g.setIndex(I); return crease(g, deg);
}
/** Where a ring is at angle a (0 = in front). Ring: { y, x, z: its middle, f: how deep in front, b: behind, w: half as wide, p: 2 round .. 4 square }. */
export function onRing(r, a, k = 1) { const c = Math.cos(a), s = Math.sin(a), p = r.p || 2, q = (Math.abs(c) ** p + Math.abs(s) ** p) ** (-1 / p) * k; return [(r.x || 0) + q * c * (c > 0 ? r.f : r.b ?? r.f), r.y, (r.z || 0) + q * s * r.w]; }
/** A skin over a pile of rings. Closed: a solid body. With from/to (angles): an open plate, t thick. bump(a, v): pushes it in or out. */
export function loft(rings, { n = 28, from = null, to = null, t = 0.014, bump = null, deg = 42, sub = 1, lid = true } = {}) {
  let R = rings.map((r) => ({ x: 0, z: 0, p: 2, ...r, b: r.b ?? r.f })); if (sub > 1) { const o = []; for (let i = 0; i < R.length - 1; i++) { const a = R[Math.max(0, i - 1)], b = R[i], c = R[i + 1], d = R[Math.min(R.length - 1, i + 2)]; for (let j = 0; j < sub; j++) { const u = j / sub, q = {}; for (const k of ['x', 'y', 'z', 'f', 'b', 'w', 'p']) q[k] = 0.5 * (2 * b[k] + (c[k] - a[k]) * u + (2 * a[k] - 5 * b[k] + 4 * c[k] - d[k]) * u * u + (3 * b[k] - a[k] - 3 * c[k] + d[k]) * u * u * u); o.push(q); } } o.push(R[R.length - 1]); R = o; }
  const N = seg(n, 8), m = R.length, open = from !== null, P = [], I = [], cols = open ? N + 1 : N, at = (i, j) => { const a = open ? mix(from, to, j / N) : (j / N) * TAU; return [a, onRing(R[i], a, bump ? 1 + bump(a, i / (m - 1)) : 1)]; };
  for (let i = 0; i < m; i++) for (let j = 0; j < cols; j++) P.push(...at(i, j)[1]);
  const quad = (a, b, c, d) => I.push(a, b, c, a, c, d);
  if (!open) { for (let i = 0; i < m - 1; i++) for (let j = 0; j < N; j++) { const k = (j + 1) % N; quad(i * N + j, i * N + k, (i + 1) * N + k, (i + 1) * N + j); } if (lid) for (const i of [0, m - 1]) { const c = P.length / 3; P.push(R[i].x, R[i].y, R[i].z); for (let j = 0; j < N; j++) { const k = (j + 1) % N; if (i) I.push(c, i * N + j, i * N + k); else I.push(c, k, j); } } }
  else { const O = P.length / 3; for (let i = 0; i < m; i++) for (let j = 0; j < cols; j++) { const [a, q] = at(i, j), size = Math.max(0.02, Math.min(R[i].f, R[i].w)), k = 1 - t / size; void a; P.push(R[i].x + (q[0] - R[i].x) * k, q[1], R[i].z + (q[2] - R[i].z) * k); }
    for (let i = 0; i < m - 1; i++) for (let j = 0; j < N; j++) { const a = i * cols + j; quad(a, a + 1, a + cols + 1, a + cols); quad(O + a, O + a + cols, O + a + cols + 1, O + a + 1); } for (let j = 0; j < N; j++) { quad(j, O + j, O + j + 1, j + 1); const a = (m - 1) * cols + j; quad(a, a + 1, O + a + 1, O + a); } for (let i = 0; i < m - 1; i++) { const a = i * cols; quad(a, a + cols, O + a + cols, O + a); const b = a + N; quad(b, O + b, O + b + cols, b + cols); } }
  return solid(P, I, deg);
}
/** A round cord along a line of points; loop: end joined to beginning. r: thickness, or a list. */
export function tube(pts, r, { n = 6, loop = false, deg = 60 } = {}) {
  const N = seg(n, 5), P = [], I = [], L = pts.map((p) => (p.isVector3 ? p : V(...p))), m = L.length, up = V(0, 1, 0), nrm = V(), t = V(), b = V(); let last = null;
  for (let i = 0; i < m; i++) { const a = L[loop ? (i + m - 1) % m : Math.max(0, i - 1)], c = L[loop ? (i + 1) % m : Math.min(m - 1, i + 1)]; t.copy(c).sub(a).normalize(); if (!last) last = Math.abs(t.y) > 0.9 ? V(1, 0, 0) : up.clone(); nrm.copy(last).addScaledVector(t, -last.dot(t)).normalize(); last = nrm.clone(); b.crossVectors(t, nrm); const q = Array.isArray(r) ? r[Math.min(i, r.length - 1)] : r; for (let j = 0; j < N; j++) { const a2 = (j / N) * TAU; P.push(L[i].x + (nrm.x * Math.cos(a2) + b.x * Math.sin(a2)) * q, L[i].y + (nrm.y * Math.cos(a2) + b.y * Math.sin(a2)) * q, L[i].z + (nrm.z * Math.cos(a2) + b.z * Math.sin(a2)) * q); } }
  const end = loop ? m : m - 1; for (let i = 0; i < end; i++) for (let j = 0; j < N; j++) { const k = (j + 1) % N, a = i * N, c = ((i + 1) % m) * N; I.push(a + j, a + k, c + k, a + j, c + k, c + j); } if (!loop) for (const i of [0, m - 1]) { const c = P.length / 3; P.push(L[i].x, L[i].y, L[i].z); for (let j = 0; j < N; j++) { const k = (j + 1) % N; if (i) I.push(c, i * N + j, i * N + k); else I.push(c, k, j); } }
  return solid(P, I, deg);
}
/** A cord along a ring, or along a part of it. */
export const rimOf = (ring, t, { from = null, to = null, n = 30, out = 1, bump = null } = {}) => { const m = seg(n, 10), a = []; for (let i = 0; i < (from === null ? m : m + 1); i++) { const u = from === null ? (i / m) * TAU : mix(from, to, i / m); a.push(onRing(ring, u, out * (bump ? 1 + bump(u) : 1))); } return tube(a, t, { loop: from === null }); };

// ---------- modelled in clay: a shape is "how far am I from the surface" ----------
export const S = {
  ball: (x, y, z, a, b = a, c = a) => (X, Y, Z) => { const u = (X - x) / a, v = (Y - y) / b, w = (Z - z) / c, k = Math.sqrt(u * u + v * v + w * w); return (k - 1) * Math.min(a, b, c); },
  bar: (a, b, r0, r1 = r0) => { const dx = b[0] - a[0], dy = b[1] - a[1], dz = b[2] - a[2], L = dx * dx + dy * dy + dz * dz || 1e-9; return (X, Y, Z) => { const u = clamp(((X - a[0]) * dx + (Y - a[1]) * dy + (Z - a[2]) * dz) / L), x = X - a[0] - dx * u, y = Y - a[1] - dy * u, z = Z - a[2] - dz * u; return Math.sqrt(x * x + y * y + z * z) - (r0 + (r1 - r0) * u); }; },
  add: (k, ...f) => (X, Y, Z) => { let d = f[0](X, Y, Z); for (let i = 1; i < f.length; i++) { const e = f[i](X, Y, Z), h = clamp(0.5 + (0.5 * (e - d)) / k); d = e + (d - e) * h - k * h * (1 - h); } return d; },
  cut: (k, a, ...f) => (X, Y, Z) => { let d = a(X, Y, Z); for (const g of f) { const e = -g(X, Y, Z), h = clamp(0.5 - (0.5 * (e - d)) / k); d = e + (d - e) * h + k * h * (1 - h); } return d; },
  both: (...f) => (X, Y, Z) => { let d = -9; for (const g of f) d = Math.max(d, g(X, Y, Z)); return d; },
  fat: (f, r) => (X, Y, Z) => f(X, Y, Z) - r,
  twin: (f) => (X, Y, Z) => f(X, Y, Math.abs(Z)),
  half: (nx, ny, nz, d) => { const l = Math.hypot(nx, ny, nz); return (X, Y, Z) => (X * nx + Y * ny + Z * nz) / l - d; },
};
/** The skin of such a shape, between lo and hi, in steps of h. */
export function clay(f, lo, hi, h, deg = 50) {
  h /= DETAIL < 0.7 ? 0.6 : 1; const nx = Math.ceil((hi[0] - lo[0]) / h) + 1, ny = Math.ceil((hi[1] - lo[1]) / h) + 1, nz = Math.ceil((hi[2] - lo[2]) / h) + 1, D = new Float32Array(nx * ny * nz), id = (i, j, k) => i + nx * (j + ny * k); for (let k = 0; k < nz; k++) for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) D[id(i, j, k)] = f(lo[0] + i * h, lo[1] + j * h, lo[2] + k * h);
  const at = new Int32Array(nx * ny * nz).fill(-1), P = [], I = [], C = [[0, 0, 0], [1, 0, 0], [0, 1, 0], [1, 1, 0], [0, 0, 1], [1, 0, 1], [0, 1, 1], [1, 1, 1]], E = [[0, 1], [2, 3], [4, 5], [6, 7], [0, 2], [1, 3], [4, 6], [5, 7], [0, 4], [1, 5], [2, 6], [3, 7]];
  for (let k = 0; k < nz - 1; k++) for (let j = 0; j < ny - 1; j++) for (let i = 0; i < nx - 1; i++) { const d = C.map(([a, b, c]) => D[id(i + a, j + b, k + c)]); let x = 0, y = 0, z = 0, n = 0; for (const [a, b] of E) if (d[a] < 0 !== d[b] < 0) { const u = d[a] / (d[a] - d[b]); x += C[a][0] + (C[b][0] - C[a][0]) * u; y += C[a][1] + (C[b][1] - C[a][1]) * u; z += C[a][2] + (C[b][2] - C[a][2]) * u; n++; } if (n) { at[id(i, j, k)] = P.length / 3; P.push(lo[0] + (i + x / n) * h, lo[1] + (j + y / n) * h, lo[2] + (k + z / n) * h); } }
  for (let k = 1; k < nz - 1; k++) for (let j = 1; j < ny - 1; j++) for (let i = 1; i < nx - 1; i++) { const o = D[id(i, j, k)] < 0; for (const [a, b, c, q] of [[1, 0, 0, [[0, -1, -1], [0, 0, -1], [0, 0, 0], [0, -1, 0]]], [0, 1, 0, [[-1, 0, -1], [-1, 0, 0], [0, 0, 0], [0, 0, -1]]], [0, 0, 1, [[-1, -1, 0], [0, -1, 0], [0, 0, 0], [-1, 0, 0]]]]) { if (o === D[id(i + a, j + b, k + c)] < 0) continue; const v = q.map(([x, y, z]) => at[id(i + x, j + y, k + z)]); if (v.some((x) => x < 0)) continue; if (o) I.push(v[0], v[1], v[2], v[0], v[2], v[3]); else I.push(v[0], v[2], v[1], v[0], v[3], v[2]); } }
  return solid(P, I, deg);
}

// The living stone: six warriors, one for each kind of piece, carved out of rough ivory or charcoal slate, each on the heavy foot of his own chess piece.
// Built from nothing but turned, cut and bevelled shapes. This file makes the bodies and what they're made of; melee.js makes them fight.
import {
  Vector4, BufferGeometry, BufferAttribute, LatheGeometry, ExtrudeGeometry, SphereGeometry, CylinderGeometry, TorusGeometry, PlaneGeometry, Shape, Vector2, Vector3, Matrix4, Quaternion, Euler, Color,
  SkinnedMesh, Group, Skeleton, Bone, MeshLambertMaterial, MeshBasicMaterial, BackSide, DoubleSide, CanvasTexture,
} from '../vendor/three.js';
import { shatter } from './solid.js';

const TAU = Math.PI * 2, V = (x = 0, y = 0, z = 0) => new Vector3(x, y, z), clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));
/** Where something goes: place, turn, size. */
export const M = (x = 0, y = 0, z = 0, rx = 0, ry = 0, rz = 0, s = 1) => new Matrix4().compose(V(x, y, z), new Quaternion().setFromEuler(new Euler(rx, ry, rz)), typeof s === 'number' ? V(s, s, s) : s);
export const STONE = 0, TRIM = 1, WOOD = 2, CLOTH = 3, HOLLOW = 4, SEAM = 5, STEEL = 6, RAW = 7; // what a part is made of

// ---------- shapes ----------
/** Edges sharper than a certain angle stay sharp, the rest is round. Also keeps a fully rounded normal, for the ink line. */
export function crease(g0, deg = 42) {
  const g = g0.index ? g0.toNonIndexed() : g0, p = g.attributes.position, n = p.count, face = new Float32Array(n), F = [], a = V(), b = V(), c = V(), at = new Map(), lim = Math.cos((deg * Math.PI) / 180), N = new Float32Array(n * 3), S = new Float32Array(n * 3), key = (i) => `${Math.round(p.getX(i) * 4000)},${Math.round(p.getY(i) * 4000)},${Math.round(p.getZ(i) * 4000)}`;
  for (let t = 0; t < n; t += 3) { a.fromBufferAttribute(p, t); b.fromBufferAttribute(p, t + 1); c.fromBufferAttribute(p, t + 2); const f = b.clone().sub(a).cross(c.clone().sub(a)), l = f.length(); F.push({ f: l > 1e-12 ? f.divideScalar(l) : V(), l }); for (let k = 0; k < 3; k++) { face[t + k] = t / 3; const q = key(t + k); if (!at.has(q)) at.set(q, []); at.get(q).push(t / 3); } }
  for (let i = 0; i < n; i++) { const me = F[face[i]].f, s = V(), w = V(); for (const j of at.get(key(i))) { const q = F[j]; w.addScaledVector(q.f, q.l); if (q.f.dot(me) > lim) s.addScaledVector(q.f, q.l); } if (s.lengthSq() < 1e-18) s.copy(me); if (w.lengthSq() < 1e-18) w.copy(me); s.normalize(); w.normalize(); N.set([s.x, s.y, s.z], i * 3); S.set([w.x, w.y, w.z], i * 3); }
  const o = new BufferGeometry(); o.setAttribute('position', p.clone()); o.setAttribute('normal', new BufferAttribute(N, 3)); o.setAttribute('soft', new BufferAttribute(S, 3)); return o;
}
let DETAIL = 1; const seg = (n, lo = 6) => Math.max(lo, Math.round(n * DETAIL));
const turned = (pts, { n = 28, sx = 1, sz = 1, fold = 0, folds = 9, deg = 42 } = {}) => { if (pts[0][0] > 0.001 && pts[pts.length - 1][0] > 0.001) { const { top, low } = pts; pts = [...pts, pts[0]]; pts.top = top; pts.low = low; } const g = new LatheGeometry(pts.map(([r, y]) => new Vector2(r, y)), seg(n, fold ? 20 : 8)), p = g.attributes.position; for (let i = 0; i < p.count; i++) { let x = p.getX(i), z = p.getZ(i); if (fold) { const a = Math.atan2(z, x), r = Math.hypot(x, z), y = p.getY(i), k = 1 + fold * Math.cos(a * folds + Math.sin(a * 2) * 1.3) * clamp((pts.top - y) / (pts.top - pts.low || 1)); x = Math.cos(a) * r * k; z = Math.sin(a) * r * k; } p.setX(i, x * sx); p.setZ(i, z * sz); } return crease(g, deg); };
const slab = (pts, d, b = 0.012, n = 2, deg = 42) => { const g = new ExtrudeGeometry(new Shape(pts.map(([x, y]) => new Vector2(x, y))), { depth: Math.max(0.001, d - 2 * b), bevelEnabled: b > 0, bevelSize: b, bevelThickness: b, bevelOffset: -b, bevelSegments: DETAIL < 0.7 ? 1 : n }); g.translate(0, 0, -Math.max(0.001, d - 2 * b) / 2); return crease(g, deg); };
const block = (w, h, d, b = 0.014) => slab([[-w / 2, -h / 2], [w / 2, -h / 2], [w / 2, h / 2], [-w / 2, h / 2]], d, b);
const ball = (r, n = 16) => crease(new SphereGeometry(r, seg(n, 8), seg(n * 0.7, 6)), 60);
const rod = (r0, r1, h, n = 10) => crease(new CylinderGeometry(r1, r0, h, seg(n, 6)), 42);
const hoop = (r, t, n = 26, arc = TAU) => crease(new TorusGeometry(r, t, seg(7, 5), seg(n, 10), arc), 70);
const dome = (r, h, t = 0.03, n = 18) => { const a = []; for (let i = 0; i <= 5; i++) { const q = (i / 5) * Math.PI / 2; a.push([Math.sin(q) * r, Math.cos(q) * h]); } a.push([r + 0.006, -t * 0.5], [r - 0.012, -t], [0, -t * 0.8]); return turned(a.reverse(), { n }); };
/** A rod from a to b. */
const beam = (a, b, r0, r1 = r0, n = 8) => { const d = b.clone().sub(a), L = d.length(); return [rod(r0, r1, L, n), new Matrix4().compose(a.clone().lerp(b, 0.5), new Quaternion().setFromUnitVectors(V(0, 1, 0), d.normalize()), V(1, 1, 1))]; };

// ---------- the bones ----------
export const BONES = ['base', 'hip', 'spine', 'chest', 'head', 'shR', 'elR', 'haR', 'shL', 'elL', 'haL', 'cape1', 'cape2', 'cape3', 'plume'], B = Object.fromEntries(BONES.map((k, i) => [k, i]));
const PARENT = [-1, 0, 1, 2, 3, 3, 5, 6, 3, 8, 9, 3, 11, 12, 4];
/** The measures of each: R foot, hip/waist/chest/neck heights, shoulder height and half width, arm lengths, how thick. */
export const BUILD = {
  p: { R: 0.36, foot: 0.15, hip: 0.42, spine: 0.54, chest: 0.66, neck: 0.95, sh: 0.86, sw: 0.235, ua: 0.19, fa: 0.19, k: 0.86, top: 1.3 },
  r: { R: 0.5, foot: 0.2, hip: 0.5, spine: 0.68, chest: 0.86, neck: 1.3, sh: 1.2, sw: 0.44, ua: 0.31, fa: 0.33, k: 1.55, top: 1.78 },
  n: { R: 0.43, foot: 0.18, hip: 0.5, spine: 0.66, chest: 0.82, neck: 1.14, sh: 1.08, sw: 0.3, ua: 0.25, fa: 0.25, k: 1.1, top: 1.82 },
  b: { R: 0.41, foot: 0.17, hip: 0.56, spine: 0.74, chest: 0.92, neck: 1.26, sh: 1.17, sw: 0.24, ua: 0.26, fa: 0.27, k: 0.92, top: 1.88 },
  q: { R: 0.4, foot: 0.17, hip: 0.58, spine: 0.75, chest: 0.92, neck: 1.24, sh: 1.15, sw: 0.235, ua: 0.25, fa: 0.26, k: 0.84, top: 1.8 },
  k: { R: 0.48, foot: 0.2, hip: 0.6, spine: 0.8, chest: 1.0, neck: 1.42, sh: 1.31, sw: 0.36, ua: 0.31, fa: 0.31, k: 1.28, top: 2.12 },
};
function joints(q) { const s = q.sh, w = q.sw; return [V(), V(0, q.hip, 0), V(0, q.spine, 0), V(0, q.chest, 0), V(0.01, q.neck, 0), V(0, s, w), V(0, s - q.ua, w), V(0, s - q.ua - q.fa, w), V(0, s, -w), V(0, s - q.ua, -w), V(0, s - q.ua - q.fa, -w), V(-0.13 * q.k, s + 0.02, 0), V(-0.17 * q.k, s - 0.3 * q.k, 0), V(-0.2 * q.k, s - 0.6 * q.k, 0), V(-0.05, q.neck + 0.2, 0)]; }

// ---------- the bodies ----------
/** Everything a warrior is made of: [shape, where (in the body, arms hanging down), bone, material]. */
function parts(type, { gear = true } = {}) {
  const q = BUILD[type], J = joints(q), k = q.k, out = [], R = q.R, F = q.foot, add = (g, m, bone, mat = STONE, o = {}) => { out.push({ g, m: m || M(), bone: B[bone], mat, ...o }); }, bar = (a, b, r0, r1, bone, mat, n) => { const [g, m] = beam(a, b, r0, r1, n); add(g, m, bone, mat); };
  // the foot of the piece: heavy, stepped, with a metal band
  add(turned([[0, 0], [R - 0.012, 0], [R, 0.014], [R, F * 0.34], [R - 0.016, F * 0.42], [R - 0.05, F * 0.47], [R - 0.05, F * 0.58], [R - 0.064, F * 0.7], [R * 0.76, F * 0.86], [R * 0.72, F], [0, F]], { n: 34 }), null, 'base'); add(hoop(R - 0.042, 0.013, 34), M(0, F * 0.52, 0, Math.PI / 2), 'base', TRIM);
  for (let i = 0; i < 6; i++) { const a = (i / 6) * TAU + 0.3; add(ball(0.016 * k ** 0.5, 8), M(Math.cos(a) * (R - 0.002), F * 0.2, Math.sin(a) * (R - 0.002)), 'base', TRIM); }
  const robe = type === 'b' || type === 'q', wy = q.spine - 0.03, wr = 0.135 * k; // the waist
  // what he wears below the belt: a stone skirt, and plates over it
  const skirt = [[0, F - 0.02], [R * 0.7, F - 0.02], [R * 0.69, F + 0.03], [R * 0.58, F + (q.hip - F) * 0.45], [wr * 1.36, q.hip], [wr * 1.06, wy], [0, wy]]; skirt.top = wy; skirt.low = F; add(turned(skirt, { n: robe ? 54 : 30, fold: robe ? 0.085 : 0.03, folds: robe ? 11 : 7, sz: 1.08, deg: 50 }), null, 'hip', robe ? CLOTH : STONE);
  if (!robe) for (let i = 0; i < 7; i++) { const a = (i / 7) * TAU, hh = (q.hip - F) * (0.78 + 0.1 * (i % 2)), w = R * 0.36; add(slab([[-w / 2, 0], [w / 2, 0], [w * 0.58, -hh * 0.72], [0, -hh], [-w * 0.58, -hh * 0.72]], 0.035 * k ** 0.5, 0.011), M(Math.cos(a) * wr * 1.32, q.hip + 0.05 * k, Math.sin(a) * wr * 1.42, 0, 0, 0).multiply(M(0, 0, 0, 0, Math.PI / 2 - a, 0)).multiply(M(0, 0, 0, -0.42, 0, 0)), 'hip', i % 2 ? STONE : type === 'r' ? STONE : TRIM); }
  if (type === 'q') for (const s of [1, -1]) for (let i = 0; i < 3; i++) add(slab([[-0.075, 0.05], [0.075, 0.05], [0.09, -0.07], [0, -0.115], [-0.09, -0.07]], 0.026, 0.009), M(0.03, q.hip + 0.05 - i * 0.085, s * (wr * 1.3 + 0.012 + i * 0.026), s > 0 ? -0.28 : 0.28 + Math.PI, 0, 0), 'hip', i % 2 ? TRIM : STONE);
  if (type === 'b') { for (const y of [0.32, 0.62]) { const r = R * 0.73 * (1 - y) + wr * 1.36 * y; add(hoop(r + 0.012, 0.012, 40), M(0, F + (q.hip - F) * y, 0, Math.PI / 2, 0, 0, V(1, 1.08, 1)), 'hip', TRIM); } add(slab([[-0.055, 0], [0.055, 0], [0.062, -0.42], [0, -0.38], [-0.062, -0.42]], 0.022, 0.006), M(wr * 1.2, q.spine + 0.02, 0, 0, Math.PI / 2, 0).multiply(M(0, 0, 0, -0.36, 0, 0)), 'hip', TRIM); }
  add(hoop(wr * 1.12, 0.024 * k ** 0.6, 26), M(0, wy + 0.012, 0, Math.PI / 2, 0, 0, V(1, 1.08, 1)), 'hip', WOOD); add(block(0.05 * k, 0.06 * k, 0.03), M(wr * 1.18, wy + 0.012, 0, 0, Math.PI / 2, 0), 'hip', TRIM);
  // the belly in bands, so that it can bend
  const bh = q.chest - q.spine + 0.02; for (let i = 0; i < 3; i++) { const y = q.spine + (bh * i) / 3, r = wr * (1 + 0.1 * i); add(turned([[0, -0.006], [r * 1.02, 0], [r * 1.05, bh * 0.18], [r * 0.98, bh * 0.4], [0, bh * 0.42]], { n: 24, sz: 1.14 }), M(0, y, 0), 'spine', type === 'q' && i === 1 ? TRIM : STONE); }
  // the breastplate: narrow at the waist, deep in the chest
  const cy = q.chest, ch = q.neck - cy, cr = type === 'r' ? 0.3 : 0.188 * k, cz = q.sw * 0.92; if (type === 'r') {
    add(slab([[-0.27, 0], [0.24, 0], [0.33, 0.2], [0.3, 0.42], [-0.3, 0.42], [-0.34, 0.2]], 0.72, 0.045, 3), M(0, cy - 0.02, 0), 'chest'); for (const y of [0.1, 0.24, 0.37]) add(block(0.68, 0.022, 0.76, 0.006), M(0, cy + y - 0.02, 0), 'chest', HOLLOW); for (let i = 0; i < 5; i++) add(block(0.02, 0.1, 0.09, 0.004), M(0.325, cy + 0.15 + (i % 2) * 0.12, -0.24 + i * 0.12), 'chest', i % 2 ? SEAM : STONE); add(block(0.05, 0.26, 0.2, 0.012), M(0.32, cy + 0.2, 0), 'chest', TRIM); add(block(0.062, 0.17, 0.05, 0.006), M(0.325, cy + 0.2, 0), 'chest', SEAM);
  } else {
    add(turned([[0, -0.01], [wr * 1.16, 0], [wr * 1.24, ch * 0.12], [cr * 1.02, ch * 0.42], [cr * 1.05, ch * 0.62], [cr * 0.9, ch * 0.84], [cr * 0.5, ch * 1.02], [0, ch * 1.06]], { n: 30, sz: cz / cr }), M(0, cy - 0.01, 0), 'chest'); add(slab([[-0.012, 0.02], [0.03 * k, 0.02], [0.05 * k, ch * 0.5], [0.022 * k, ch * 0.86], [-0.012, ch * 0.86]], 0.05 * k, 0.012), M(cr * 0.92, cy, 0), 'chest', type === 'p' ? STONE : TRIM);
    add(turned([[cr * 0.42, 0], [cr * 0.64, 0.006], [cr * 0.6, 0.05 * k], [cr * 0.5, 0.075 * k], [cr * 0.4, 0.07 * k]], { n: 24, sz: 1.12 }), M(0.01, q.neck - 0.035 * k, 0), 'chest', TRIM); // the collar
  }
  if (type === 'k') { const fur = turned([[0.16, 0], [0.3, -0.02], [0.345, 0.03], [0.3, 0.1], [0.19, 0.12], [0.15, 0.07]], { n: 40, sz: 1.22 }), p = fur.attributes.position; for (let i = 0; i < p.count; i++) { const a = Math.atan2(p.getZ(i), p.getX(i)), w = 1 + 0.07 * Math.sin(a * 17) + 0.05 * Math.sin(a * 29 + p.getY(i) * 60); p.setX(i, p.getX(i) * w); p.setZ(i, p.getZ(i) * w); } add(crease(fur, 50), M(-0.02, q.sh + 0.03, 0, 0, 0, 0.08), 'chest', CLOTH); add(ball(0.04, 12), M(0.27, q.sh - 0.01, 0.13), 'chest', TRIM); add(ball(0.04, 12), M(0.27, q.sh - 0.01, -0.13), 'chest', TRIM); }

  // arms: shoulder plates in layers, a round elbow, a flared cuff and a fist
  for (const s of [1, -1]) {
    const S = s > 0 ? 'R' : 'L', a = J[B['sh' + S]], e = J[B['el' + S]], h = J[B['ha' + S]], t = 0.062 * k, turn = (y, r, hh, dz, tilt, mat) => add(dome(r, hh, 0.03 * k ** 0.5, 18), M(0, a.y + y, a.z + s * dz, s * tilt, 0, 0, V(1.08, 1, 1)), 'sh' + S, mat);
    if (type === 'r') { add(block(0.4, 0.26, 0.34, 0.035), M(0, a.y + 0.03, a.z + s * 0.05, s * 0.06), 'sh' + S); for (const [x, z] of [[-0.14, -0.1], [0, -0.1], [0.14, -0.1], [-0.14, 0.1], [0, 0.1], [0.14, 0.1]]) add(block(0.09, 0.09, 0.09, 0.014), M(x, a.y + 0.19, a.z + s * 0.05 + z, s * 0.06), 'sh' + S); add(block(0.42, 0.04, 0.36, 0.008), M(0, a.y - 0.05, a.z + s * 0.05, s * 0.06), 'sh' + S, TRIM); }
    else { turn(-0.075 * k, 0.105 * k, 0.07 * k, 0.05 * k, 0.75, STONE); turn(-0.03 * k, 0.118 * k, 0.085 * k, 0.034 * k, 0.6, type === 'p' ? STONE : TRIM); turn(0.012 * k, 0.125 * k, 0.1 * k, 0.012 * k, 0.42, STONE); if (type === 'q' || type === 'k') add(slab([[-0.09 * k, 0], [0.09 * k, 0], [0.05 * k, 0.1 * k], [-0.07 * k, 0.12 * k]], 0.024, 0.008), M(0, a.y + 0.06 * k, a.z + s * 0.005, s * 0.1), 'sh' + S, TRIM); }
    add(turned([[0, 0.02], [t * 0.95, 0], [t * 1.02, -q.ua * 0.4], [t * 0.8, -q.ua], [0, -q.ua - 0.01]].reverse(), { n: 14 }), M(0, a.y, a.z), 'sh' + S); add(ball(t * 1.08, 12), M(0, e.y, e.z), 'el' + S, TRIM); add(slab([[-t * 0.3, -t], [t * 0.7, -t * 1.1], [t * 1.3, 0], [t * 0.7, t * 1.1], [-t * 0.3, t]], t * 1.5, 0.012), M(-t * 0.7, e.y, e.z, 0, Math.PI, 0), 'el' + S);
    add(turned([[0, -q.fa * 0.9], [t * 0.78, -q.fa * 0.88], [t * 1.12, -q.fa * 0.3], [t * 1.3, -q.fa * 0.1], [t * 1.18, -q.fa * 0.02], [0, 0]], { n: 16 }), M(0, e.y, e.z), 'el' + S); add(hoop(t * 0.88, 0.009 * k ** 0.5, 16), M(0, e.y - q.fa * 0.78, e.z, Math.PI / 2), 'el' + S, TRIM);
    const f = t * 0.92; add(block(f * 1.5, f * 1.7, f * 1.35, 0.014), M(f * 0.1, h.y, h.z), 'ha' + S); for (let i = 0; i < 4; i++) add(block(f * 0.5, f * 0.36, f * 1.5, 0.006), M(f * 0.95, h.y + f * (0.6 - i * 0.4), h.z), 'ha' + S, i % 2 ? STONE : TRIM);
  }
  head(type, q, add, bar);
  if (type === 'q' || type === 'k') cape(q, type, add);
  if (gear) arms(type, q, J, add, bar);
  return out;
}
/** Under the helmet there's only the dark. */
function head(type, q, add, bar) {
  const y = q.neck, s = type === 'r' ? 1 : { p: 0.92, n: 1, b: 0.95, q: 0.92, k: 1.12 }[type]; add(rod(0.07 * s, 0.062 * s, 0.12, 12), M(0, y + 0.02, 0), 'head', HOLLOW);
  if (type === 'p') { // a barbute with a comb, and the round head of a pawn on top
    add(turned([[0, 0.02], [0.118, 0.02], [0.132, 0.05], [0.128, 0.13], [0.122, 0.2], [0.095, 0.262], [0.05, 0.296], [0, 0.305]], { n: 26, sz: 0.94 }), M(0.012, y, 0), 'head'); add(slab([[-0.006, 0.03], [0.012, 0.03], [0.012, 0.18], [-0.006, 0.18]], 0.03, 0.004), M(0.138, y, 0), 'head', HOLLOW); add(slab([[-0.012, 0.15], [0.012, 0.15], [0.012, 0.185], [-0.012, 0.185]], 0.168, 0.004), M(0.122, y, 0), 'head', HOLLOW);
    add(hoop(0.132, 0.011, 26), M(0.012, y + 0.035, 0, Math.PI / 2, 0, 0, V(1, 0.94, 1)), 'head', TRIM); add(slab([[0.13, 0.19], [0.155, 0.2], [0.11, 0.3], [0, 0.345], [-0.1, 0.29], [-0.125, 0.18], [-0.1, 0.18], [0, 0.29], [0.09, 0.26]], 0.022, 0.006), M(0.012, y, 0), 'head', TRIM); add(ball(0.044, 14), M(0.005, y + 0.36, 0), 'head');
  } else if (type === 'r') { // a tower for a head
    add(turned([[0, 0], [0.16, 0], [0.175, 0.04], [0.155, 0.09], [0.15, 0.22], [0.2, 0.27], [0.2, 0.33], [0, 0.33]], { n: 26 }), M(0, y, 0), 'head'); for (let i = 0; i < 8; i++) { const a = (i / 8) * TAU + TAU / 16; add(block(0.075, 0.105, 0.085, 0.012), M(Math.cos(a) * 0.165, y + 0.375, Math.sin(a) * 0.165, 0, -a, 0), 'head'); } add(hoop(0.19, 0.014, 28), M(0, y + 0.3, 0, Math.PI / 2), 'head', TRIM); add(block(0.05, 0.04, 0.17, 0.006), M(0.142, y + 0.16, 0), 'head', HOLLOW); add(block(0.05, 0.1, 0.028, 0.004), M(0.142, y + 0.1, 0), 'head', HOLLOW); add(block(0.02, 0.014, 0.12, 0.003), M(0.158, y + 0.16, 0), 'head', SEAM);
  } else if (type === 'n') { // the horse of the board, in armour
    const H = [[-0.15, -0.06], [0.1, -0.08], [0.115, 0.05], [0.13, 0.15], [0.2, 0.16], [0.315, 0.09], [0.365, 0.1], [0.385, 0.155], [0.355, 0.22], [0.25, 0.33], [0.17, 0.41], [0.1, 0.475], [0.03, 0.49], [-0.06, 0.45], [-0.13, 0.36], [-0.172, 0.22], [-0.175, 0.08]];
    add(slab(H, 0.215, 0.066, 3, 62), M(-0.02, y, 0), 'head'); for (const z of [0.06, -0.06]) add(slab([[-0.03, 0], [0.035, 0], [0.012, 0.125]], 0.042, 0.012), M(0.045, y + 0.455, z, z * 2, 0, 0.2), 'head'); add(slab([[0.345, 0.13], [0.36, 0.215], [0.245, 0.345], [0.135, 0.455], [0.085, 0.5], [0.075, 0.47], [0.15, 0.39], [0.235, 0.3], [0.31, 0.21]], 0.1, 0.013), M(-0.008, y, 0), 'head', TRIM); bar(V(0.17, y + 0.42, 0), V(0.26, y + 0.58, 0), 0.026, 0.004, 'head', TRIM);
    for (const z of [1, -1]) { add(ball(0.03, 10), M(0.135, y + 0.335, z * 0.1, 0, 0, -0.7, V(1.35, 0.7, 0.5)), 'head', HOLLOW); add(slab([[-0.045, 0.02], [0.06, 0.035], [0.05, 0.055], [-0.04, 0.045]], 0.014, 0.004), M(0.13, y + 0.33, z * 0.106, 0, 0, -0.55), 'head', TRIM); add(ball(0.014, 8), M(0.325, y + 0.165, z * 0.085), 'head', HOLLOW); for (let i = 0; i < 3; i++) add(slab([[-0.1, 0], [0.09, 0.02], [0.08, 0.075], [-0.1, 0.055]], 0.022, 0.007), M(-0.02, y + 0.02 + i * 0.085, z * (0.106 - i * 0.004), 0, 0, i * 0.12), 'head', i === 1 ? TRIM : STONE); }
    for (let i = 0; i < 8; i++) { const u = i / 7, x = -0.19 + 0.2 * u * u, yy = y + 0.02 + 0.47 * Math.sin(u * 1.45), g = slab([[0, -0.035], [0.05, 0.02], [0.02, 0.07], [-0.09 - 0.05 * Math.sin(u * 3), 0.02 - 0.03 * u], [-0.13 - 0.06 * Math.sin(u * 3), -0.07]], 0.05, 0.014); add(g, M(x, yy, (i % 2 ? 0.012 : -0.012), 0, 0, -0.75 * u), i > 3 ? 'plume' : 'head', CLOTH); } // the mane
  } else if (type === 'b') { // mitre and hood
    add(turned([[0, 0], [0.15, 0], [0.165, 0.05], [0.15, 0.16], [0.105, 0.24], [0, 0.27]], { n: 24, sz: 0.96 }), M(-0.012, y - 0.01, 0), 'head', CLOTH); add(ball(0.098, 16), M(0.062, y + 0.105, 0, 0, 0, 0, V(0.92, 1.15, 0.86)), 'head', HOLLOW); const X = [[-0.115, 0], [0.115, 0], [0.142, 0.12], [0.1, 0.27], [0, 0.42], [-0.1, 0.27], [-0.142, 0.12]];
    for (const d of [1, -1]) add(slab(X, 0.07, 0.024, 3), M(d * 0.05, y + 0.19, 0, 0, Math.PI / 2, 0).multiply(M(0, 0, 0, d * -0.13, 0, 0)), 'head'); add(hoop(0.128, 0.018, 26), M(0, y + 0.2, 0, Math.PI / 2), 'head', TRIM); add(slab([[-0.014, 0.02], [0.014, 0.02], [0.012, 0.35], [-0.012, 0.35]], 0.016, 0.005), M(0.096, y + 0.2, 0, 0, Math.PI / 2, 0).multiply(M(0, 0, 0, -0.13, 0, 0)), 'head', TRIM); add(slab([[-0.08, 0.13], [0.08, 0.13], [0.078, 0.158], [-0.078, 0.158]], 0.016, 0.005), M(0.098, y + 0.2, 0, 0, Math.PI / 2, 0).multiply(M(0, 0, 0, -0.13, 0, 0)), 'head', TRIM); add(ball(0.027, 12), M(0, y + 0.625, 0), 'head', TRIM);
  } else { // the crowned ones: a closed helmet, a slit, and the crown of the piece itself
    const K = type === 'k', r = K ? 0.14 : 0.112; add(turned([[0, 0], [r * 0.82, 0], [r * 0.98, 0.05], [r, 0.13], [r * 0.92, 0.21], [r * 0.6, 0.27], [0, 0.29]], { n: 26, sz: 0.94 }), M(0.01, y, 0), 'head'); add(slab([[-0.02, 0.0], [0.02, 0.012], [0.052, 0.12], [0.02, 0.135], [-0.02, 0.13]], r * 1.05, 0.016), M(r * 0.8, y, 0), 'head', K ? STONE : TRIM); add(block(0.03, 0.018, r * 1.5, 0.004), M(r * 0.93, y + 0.153, 0), 'head', HOLLOW); for (let i = 0; i < 3; i++) for (const z of [1, -1]) add(block(0.012, 0.007, 0.032, 0.002), M(r * 0.8 + 0.036, y + 0.045 + i * 0.022, z * 0.03, 0, -z * 0.4, 0), 'head', HOLLOW);
    const n = K ? 6 : 9, c0 = r * 1.04, c1 = K ? 0.21 : 0.185, cy = y + 0.195, ch = K ? 0.15 : 0.15; add(turned([[c0 * 0.9, 0], [c0 * 1.02, 0], [c0 * 1.06, 0.035], [c1 * 0.96, ch * 0.8], [c1 * 0.9, ch * 0.8], [c0 * 0.94, 0.03]], { n: 30 }), M(0, cy, 0), 'head', K ? STONE : TRIM); add(hoop(c0 * 1.05, 0.013, 28), M(0, cy + 0.02, 0, Math.PI / 2), 'head', TRIM);
    for (let i = 0; i < n; i++) { const a = (i / n) * TAU + TAU / n / 2, w = K ? 0.075 : 0.044, t = K ? 0.07 : 0.085; add(slab([[-w, -0.02], [w, -0.02], [w * (K ? 0.95 : 0.2), t * (K ? 0.6 : 1)], [0, t * (K ? 0.85 : 1.06)], [-w * (K ? 0.95 : 0.2), t * (K ? 0.6 : 1)]], 0.026, 0.007), M(Math.cos(a) * c1 * 0.945, cy + ch * 0.78, Math.sin(a) * c1 * 0.945, 0, Math.PI / 2 - a, 0).multiply(M(0, 0, 0, 0.32, 0, 0)), 'head', K ? STONE : TRIM); if (!K) add(ball(0.019, 8), M(Math.cos(a) * (c1 + 0.03), cy + ch * 0.8 + 0.095, Math.sin(a) * (c1 + 0.03)), 'head', STONE); }
    add(dome(c1 * 0.86, 0.1, 0.03, 20), M(0, cy + ch * 0.62, 0), 'head', K ? CLOTH : STONE); if (K) { const x = (a, b) => add(slab([[-a, -b], [a, -b], [a * 0.62, 0], [a, b], [-a, b], [-a * 0.62, 0]], 0.036, 0.009), M(0, cy + ch * 0.62 + 0.205, 0, 0, Math.PI / 2, 0), 'head', TRIM); x(0.03, 0.085); add(slab([[-0.075, -0.03], [0, -0.019], [0.075, -0.03], [0.075, 0.03], [0, 0.019], [-0.075, 0.03]], 0.036, 0.009), M(0, cy + ch * 0.62 + 0.215, 0, 0, Math.PI / 2, 0), 'head', TRIM); add(ball(0.035, 12), M(0, cy + ch * 0.62 + 0.105, 0), 'head', TRIM); } else add(ball(0.036, 12), M(0, cy + ch * 0.62 + 0.115, 0), 'head', TRIM);
  }
}
/** A cape of heavy cloth on three bones, ragged at the bottom. */
function cape(q, type, add) {
  const top = q.sh + 0.04, low = 0.16, nx = Math.max(10, seg(18)), ny = Math.max(6, seg(12)), g = new PlaneGeometry(1, 1, nx, ny), p = g.attributes.position, w0 = q.sw * 0.95, w1 = q.sw * 1.75, pos = [], idx = []; for (const d of [0, 1]) for (let i = 0; i < p.count; i++) { const u = p.getX(i), v = 0.5 - p.getY(i), rag = v > 0.97 ? 0.05 * Math.sin(u * 47) + 0.03 * Math.sin(u * 23 + 1) : 0, w = w0 + (w1 - w0) * v ** 0.8; pos.push(-0.12 * q.k - 0.16 * v * q.k - 0.026 * Math.sin(u * 21) * (0.25 + v) + 0.12 * (u * 2) ** 2 * (1 - 0.4 * v) - d * 0.014, top + (low - top) * v + rag, u * 2 * w); }
  const n = p.count, I = g.index.array; for (let t = 0; t < I.length; t += 3) { idx.push(I[t], I[t + 1], I[t + 2], I[t] + n, I[t + 2] + n, I[t + 1] + n); } const edge = (a, b) => idx.push(a, b, a + n, b, b + n, a + n), W = nx + 1; for (let i = 0; i < nx; i++) { edge(i, i + 1); edge(ny * W + i + 1, ny * W + i); } for (let j = 0; j < ny; j++) { edge((j + 1) * W, j * W); edge(j * W + nx, (j + 1) * W + nx); }
  const s = new BufferGeometry(); s.setAttribute('position', new BufferAttribute(new Float32Array(pos), 3)); s.setIndex(idx); const J = joints(q); add(crease(s, 60), null, 'cape1', CLOTH, { cape: [J[B.cape1].y, J[B.cape2].y, J[B.cape3].y] });
}
const blade = (L, w, t = 0.022) => slab([[0, -w / 2], [L * 0.9, -w * 0.36], [L, 0], [L * 0.9, w * 0.36], [0, w / 2]], t, t * 0.45, 1);
/** What he carries, as the fist holds it when the arm hangs: pointing forward (+x). */
function arms(type, q, J, add, bar) {
  const R = J[B.haR], L = J[B.haL], sword = (h, hand, len, w, k = 1) => { const m = (g, x, y = 0, z = 0, mat = TRIM, ...r) => add(g, M(h.x + x, h.y + y, h.z + z, ...r), hand, mat); m(blade(len, w), 0.075 * k, 0, 0, STEEL); m(slab([[0, -0.006], [len * 0.7, -0.004], [len * 0.7, 0.004], [0, 0.006]], 0.026, 0.002, 1), 0.08 * k, 0, 0, TRIM); m(block(0.03 * k, 0.17 * k, 0.034 * k, 0.008), 0.06 * k, 0, 0, STONE); m(rod(0.014 * k, 0.014 * k, 0.17 * k, 8), -0.03 * k, 0, 0, WOOD, 0, 0, Math.PI / 2); m(ball(0.025 * k, 10), -0.125 * k); };
  if (type === 'p') { sword(R, 'haR', 0.46, 0.062, 0.95); round(L, 0.17, 'haL', add); }
  if (type === 'n') { const y = R.y, z = R.z, pts = [[0, -0.5], [0.022, -0.5], [0.03, -0.3], [0.024, -0.06], [0.026, 0.05], [0.1, 0.075], [0.105, 0.1], [0.045, 0.14], [0.034, 0.3], [0.014, 1.22], [0, 1.3]]; add(turned(pts.slice(0, 5).concat([[0, 0.06]]), { n: 12 }), M(0, y, z, 0, 0, -Math.PI / 2), 'haR', WOOD); add(turned([[0, 0.05]].concat(pts.slice(5, 9), [[0, 0.3]]), { n: 18 }), M(0, y, z, 0, 0, -Math.PI / 2), 'haR', STONE); add(turned([[0, 0.29], ...pts.slice(8)], { n: 12 }), M(0, y, z, 0, 0, -Math.PI / 2), 'haR', TRIM); for (let i = 0; i < 3; i++) add(hoop(0.036 - i * 0.004, 0.006, 12), M(0.36 + i * 0.24, y, z, 0, Math.PI / 2, 0), 'haR', STONE); kite(L, 0.24, 'haL', add); }
  if (type === 'q') { sword(R, 'haR', 0.74, 0.036, 0.9); sword(L, 'haL', 0.62, 0.034, 0.85); for (const [h, n] of [[R, 'haR'], [L, 'haL']]) add(hoop(0.05, 0.007, 14, Math.PI * 1.1), M(h.x + 0.02, h.y, h.z, 0, 0, -Math.PI * 0.55), n, TRIM); }
  if (type === 'k') { sword(R, 'haR', 1.12, 0.105, 1.55); add(slab([[0, -0.12], [0.08, -0.06], [0.08, 0.06], [0, 0.12]], 0.04, 0.012), M(R.x + 0.1, R.y, R.z), 'haR', STONE); }
  if (type === 'r') { bar(V(R.x - 0.42, R.y, R.z), V(R.x + 0.78, R.y, R.z), 0.032, 0.034, 'haR', WOOD, 10); for (const x of [-0.42, 0.42, 0.55]) add(hoop(0.036, 0.011, 12), M(R.x + x, R.y, R.z, 0, Math.PI / 2, 0), 'haR', TRIM); add(slab([[-0.14, -0.25], [0.14, -0.25], [0.17, -0.17], [0.13, -0.09], [0.13, 0.09], [0.17, 0.17], [0.14, 0.25], [-0.14, 0.25], [-0.17, 0.17], [-0.13, 0.09], [-0.13, -0.09], [-0.17, -0.17]], 0.27, 0.03, 2), M(R.x + 0.78, R.y, R.z), 'haR'); add(block(0.31, 0.07, 0.3, 0.012), M(R.x + 0.78, R.y, R.z), 'haR', TRIM); add(slab([[0, -0.05], [0.13, 0], [0, 0.05]], 0.08, 0.012), M(R.x + 0.9, R.y, R.z), 'haR', TRIM); }
  if (type === 'b') { bar(V(R.x - 0.74, R.y, R.z), V(R.x + 0.74, R.y, R.z), 0.017, 0.02, 'haR', WOOD, 10); add(hoop(0.085, 0.017, 20, Math.PI * 1.5), M(R.x + 0.85, R.y, R.z, 0, 0, Math.PI * 1.02), 'haR', TRIM); for (const x of [0.5, 0.72, -0.72]) add(ball(0.03, 10), M(R.x + x, R.y, R.z), 'haR', TRIM); add(crease(new SphereGeometry(0.055, 5, 3), 5), M(R.x + 0.86, R.y, R.z, 0.3, 0, -Math.PI / 2, V(0.75, 1.35, 0.75)), 'haR', SEAM); }
}
function round(h, r, bone, add) { const x = h.x + 0.05, m = (g, dx, mat) => add(g, M(x + dx, h.y, h.z, 0, 0, -Math.PI / 2), bone, mat); m(turned([[0, 0], [r, 0], [r + 0.012, 0.014], [r * 0.98, 0.036], [r * 0.6, 0.056], [0, 0.066]], { n: 28 }), 0); m(hoop(r, 0.014, 28).rotateX(Math.PI / 2), 0.026, TRIM); m(dome(r * 0.3, 0.05, 0.02, 14), 0.055, TRIM); for (let i = 0; i < 6; i++) { const a = (i / 6) * TAU; add(ball(0.013, 8), M(x + 0.045, h.y + Math.cos(a) * r * 0.75, h.z + Math.sin(a) * r * 0.75), bone, TRIM); } }
function kite(h, r, bone, add) { const P = [[-0.72, 0.8], [0, 1], [0.72, 0.8], [0.66, 0], [0, -1.35], [-0.66, 0]].map(([x, y]) => [x * r, y * r]); add(slab(P, 0.05, 0.016), M(h.x + 0.07, h.y, h.z, 0, Math.PI / 2, 0), bone); add(slab(P.map(([x, y]) => [x * 0.74, y * 0.74]), 0.03, 0.01), M(h.x + 0.095, h.y, h.z, 0, Math.PI / 2, 0), bone, TRIM); add(slab(P.map(([x, y]) => [x * 0.62, y * 0.62]), 0.034, 0.008), M(h.x + 0.1, h.y, h.z, 0, Math.PI / 2, 0), bone); add(dome(r * 0.26, 0.05, 0.02, 12), M(h.x + 0.115, h.y + r * 0.1, h.z, 0, 0, -Math.PI / 2), bone, TRIM); }

// ---------- putting them together ----------
/** How much of a point is hidden by the other parts: dirt gathers there. Cheap: every part counts as a box. */
function occlude(list) {
  for (const a of list) { a.g.computeBoundingBox(); const b = a.g.boundingBox; a.c = b.getCenter(V()); a.h = b.getSize(V()).multiplyScalar(0.5).addScalar(0.012); a.inv = a.m.clone().invert(); a.wc = a.c.clone().applyMatrix4(a.m); a.r = a.h.length() * Math.cbrt(Math.abs(a.m.determinant())); }
  const p = V(), n = V(), w = V(), q = V(); for (const a of list) { const P = a.g.attributes.position, N = a.g.attributes.normal, o = new Float32Array(P.count), near = list.filter((b) => b !== a && b.wc.distanceTo(a.wc) < b.r + a.r + 0.1); for (let i = 0; i < P.count; i++) { p.fromBufferAttribute(P, i).applyMatrix4(a.m); n.fromBufferAttribute(N, i).transformDirection(a.m); let s = 0; for (const d of [0.035, 0.09]) for (const b of near) { w.copy(p).addScaledVector(n, d); if (w.distanceToSquared(b.wc) > b.r * b.r) continue; q.copy(w).applyMatrix4(b.inv).sub(b.c); const e = Math.max(Math.abs(q.x) / b.h.x, Math.abs(q.y) / b.h.y, Math.abs(q.z) / b.h.z); if (e < 1) s += (d < 0.05 ? 0.5 : 0.28) * Math.min(1, (1 - e) * 4); } if (p.y < 0.05) s += (0.05 - p.y) * 9; o[i] = Math.min(1, s); } a.occ = o; }
}
/** One geometry out of all parts, tied to the bones. */
function weld(list) {
  occlude(list); let n = 0; for (const a of list) n += a.g.attributes.position.count; const P = new Float32Array(n * 3), N = new Float32Array(n * 3), S = new Float32Array(n * 3), O = new Float32Array(n), MT = new Float32Array(n), SI = new Uint16Array(n * 4), SW = new Float32Array(n * 4), v = V(); let o = 0;
  for (const a of list) { const g = a.g, c = g.attributes.position.count, flip = a.m.determinant() < 0; for (let i = 0; i < c; i++) { const j = o + i; v.fromBufferAttribute(g.attributes.position, i).applyMatrix4(a.m); P.set([v.x, v.y, v.z], j * 3); if (a.cape) { const [y1, y2, y3] = a.cape, y = v.y, u = y > y2 ? clamp((y1 - y) / (y1 - y2)) : clamp((y2 - y) / (y2 - y3)), k = y > y2 ? 0 : 1; SI.set([B.cape1 + k, B.cape2 + k, 0, 0], j * 4); SW.set([1 - u, u, 0, 0], j * 4); } else { SI[j * 4] = a.bone; SW[j * 4] = 1; } v.fromBufferAttribute(g.attributes.normal, i).transformDirection(a.m); if (flip) v.negate(); N.set([v.x, v.y, v.z], j * 3); v.fromBufferAttribute(g.attributes.soft, i).transformDirection(a.m); S.set([v.x, v.y, v.z], j * 3); O[j] = a.occ[i]; MT[j] = a.mat; } o += c; }
  const g = new BufferGeometry(); g.setAttribute('position', new BufferAttribute(P, 3)); g.setAttribute('normal', new BufferAttribute(N, 3)); g.setAttribute('soft', new BufferAttribute(S, 3)); g.setAttribute('rest', new BufferAttribute(P.slice(), 3)); g.setAttribute('occ', new BufferAttribute(O, 1)); g.setAttribute('mat', new BufferAttribute(MT, 1)); g.setAttribute('skinIndex', new BufferAttribute(SI, 4)); g.setAttribute('skinWeight', new BufferAttribute(SW, 4)); g.computeBoundingSphere(); return g;
}
/** A skeleton of fresh bones for a type. */
function skeleton(type) { const J = joints(BUILD[type]), b = BONES.map((k) => { const x = new Bone(); x.name = k; return x; }); b.forEach((x, i) => { const p = PARENT[i]; if (p < 0) x.position.copy(J[i]); else { x.position.copy(J[i]).sub(J[p]); b[p].add(x); } }); return b; }

const made = new Map(), carved = new Map();
const LO = [-1.6, -0.2, -1.1], HI = [1.9, 2.4, 1.1];
const paks = new Map();
/** One of the packs in data/stone: { name: ArrayBuffer }. What Blender made (tools/sculpt), fetched when a fight is near. */
export function pak(name) {
  if (!paks.has(name)) paks.set(name, fetch(new URL(`../data/stone/${name}.pak?v=1`, import.meta.url)).then((r) => { if (!r.ok) throw new Error(`${name} ${r.status}`); return new Response(r.body.pipeThrough(new DecompressionStream('gzip'))).arrayBuffer(); }).then((b) => { const n = new Uint32Array(b, 0, 1)[0], h = JSON.parse(new TextDecoder().decode(new Uint8Array(b, 4, n))), o = {}; for (const k in h) o[k] = b.slice(4 + n + h[k][0], 4 + n + h[k][0] + h[k][1]); return o; }).catch((e) => { paks.delete(name); throw e; }));
  return paks.get(name);
}
const pics = new Map();
/** The painted cracks and bolts (tools/fx-textures.py). One picture for everybody. */
export function fxPic(name) { if (!pics.has(name)) { const c = document.createElement('canvas'); c.width = c.height = 1; const t = new CanvasTexture(c); t.wrapS = t.wrapT = 1000; // = repeat
  t.anisotropy = 2; pics.set(name, t); t.ready = new Promise((ok) => { const im = new Image(); im.onload = () => { t.dispose(); t.image = im; t.needsUpdate = true; ok(); }; im.onerror = () => ok(); im.src = new URL(`../data/fx/${name}.png?v=1`, import.meta.url).href; }); } return pics.get(name); }
const seen = (name) => Promise.race([fxPic(name).ready, new Promise((r) => setTimeout(r, 2500))]);
/** The carved bodies: all six, and the plainer ones for the ranks at the back. Without them the rough blocks do. */
/** What can climb inside a man: how wide it glows, how bright it is in the middle, and whether it forks (1) or cracks (0). */
export const INSIDE = { magma: [[1.25, 0.13, 0.012], [2.6, 1.35, 0.16], 0], storm: [[0.05, 0.34, 1.35], [1.5, 2.3, 2.9], 1], frost: [[0.10, 0.42, 0.62], [1.7, 2.4, 2.6], 0], gold: [[0.95, 0.42, 0.03], [2.7, 2.1, 0.8], 0], shade: [[0.30, 0.05, 0.75], [1.7, 1.0, 2.6], 0], wind: [[0.12, 0.42, 0.20], [1.5, 2.3, 1.4], 1] };
export function fill(u, el) { const q = INSIDE[el] || INSIDE.magma; u.fxA.value.setRGB(...q[0]); u.fxB.value.setRGB(...q[1]); u.volt.value = q[2]; }
export function quarry(low = true) { return Promise.all([seen('cracks'), seen('bolts'), ...[['bodies', true], ...(low ? [['ranks', false]] : [])].map(([n, fine]) => pak(n).then((o) => { for (const t in o) if (!carved.has(t + fine)) { carved.set(t + fine, 1); made.set(`${t}${fine}`, { g: uncrate(o[t]), type: t }); } }).catch(() => {}))]); }
function uncrate(b) {
  const [n, m] = new Uint32Array(b, 0, 2); let o = 8; const take = (A, c) => { const x = b.slice(o, o + c * A.BYTES_PER_ELEMENT); o += c * A.BYTES_PER_ELEMENT; return new A(x); }, q = take(Uint16Array, n * 3), idx = take(Uint16Array, m * 3), nor = take(Int8Array, n * 3), soft = take(Int8Array, n * 3), x = take(Uint8Array, n * 6), P = new Float32Array(n * 3), O = new Float32Array(n), W = new Float32Array(n), MT = new Float32Array(n), SI = new Uint8Array(n * 4), SW = new Float32Array(n * 4);
  for (let i = 0; i < n; i++) { for (let k = 0; k < 3; k++) P[i * 3 + k] = LO[k] + (q[i * 3 + k] / 65535) * (HI[k] - LO[k]); O[i] = x[i * 6] / 255; W[i] = (x[i * 6 + 1] - 127) / 127; MT[i] = x[i * 6 + 2]; SI[i * 4] = x[i * 6 + 3]; SI[i * 4 + 1] = x[i * 6 + 4]; const w = x[i * 6 + 5] / 255; SW[i * 4] = 1 - w; SW[i * 4 + 1] = w; }
  const g = new BufferGeometry(), at = (k, a, s, nz) => g.setAttribute(k, new BufferAttribute(a, s, nz)); at('position', P, 3); at('normal', nor, 3, true); at('soft', soft, 3, true); at('rest', P, 3); at('occ', O, 1); at('worn', W, 1); at('mat', MT, 1); at('skinIndex', SI, 4); at('skinWeight', SW, 4); g.setIndex(new BufferAttribute(idx, 1)); g.computeBoundingSphere(); return g;
}
/** The shape of a warrior. extra(type): what a land gives its own men: { parts, skip } (see dress). */
function shapeOf(key, type, fine, dress) {
  const id = `${key}${fine}`; if (made.has(id)) return made.get(id);  DETAIL = fine ? 1 : 0.5; const own = dress ? dress(type) : null, list = own && own.whole ? own.parts : parts(type, { gear: !own }).concat(own ? own.parts : []); DETAIL = 1; const r = { g: weld(list), list, type }; made.set(id, r); return r;
}
/** A warrior with bones: { root, bones, body, ink, type }. mats: from flesh(). */
export function warrior(type, mats, { key = type, dress = null, fine = true } = {}) {
  const s = shapeOf(key, type, fine, dress), bones = skeleton(type), body = new SkinnedMesh(s.g, mats.skin), ink = new SkinnedMesh(s.g, mats.ink), sk = new Skeleton(bones); body.add(bones[0]); body.updateMatrixWorld(true); body.bind(sk); ink.bind(sk, body.bindMatrix); body.add(ink); body.castShadow = body.receiveShadow = true; body.frustumCulled = ink.frustumCulled = false; ink.renderOrder = -1;
  return { root: body, bones: Object.fromEntries(BONES.map((k, i) => [k, bones[i]])), all: bones, body, ink, type, list: s.list, build: BUILD[type], home: bones.map((b) => b.position.clone()) };
}
const tie = (b) => { const o = new Group(); o.add(b); return o; };
/** Only his bones, to try a move on. */
export function puppet(type) { const b = skeleton(type); return { root: tie(b[0]), bones: Object.fromEntries(BONES.map((k, i) => [k, b[i]])), type, build: BUILD[type], home: b.map((x) => x.position.clone()) }; }
/** The plainer body, with his bones still in it. */
export const bodyOf = (type) => shapeOf(type, type, false).g;
/** The same man standing still in one piece, for the ranks at the back. pose(bones) sets him up first. */
export function statue(type, { key = type, tag = '', dress = null, pose = null } = {}) {
  const id = `${key}still${tag}`; if (made.has(id)) return made.get(id); const s = shapeOf(key, type, false, dress), bones = skeleton(type), J = joints(BUILD[type]); if (pose) pose(Object.fromEntries(BONES.map((k, i) => [k, bones[i]]))); bones[0].updateMatrixWorld(true);
  const m = bones.map((b, i) => b.matrixWorld.clone().multiply(new Matrix4().makeTranslation(-J[i].x, -J[i].y, -J[i].z))), g = s.g.clone(), p = g.attributes.position, n = g.attributes.normal, q = g.attributes.soft, I = g.attributes.skinIndex, W = g.attributes.skinWeight, v = V(), a = V(), b = V(); for (let i = 0; i < p.count; i++) { const w = W.getX(i), A = m[I.getX(i)], C = m[I.getY(i)]; v.fromBufferAttribute(p, i); a.copy(v).applyMatrix4(A); if (w < 0.999) a.multiplyScalar(w).add(b.copy(v).applyMatrix4(C).multiplyScalar(1 - w)); p.setXYZ(i, a.x, a.y, a.z); for (const t of [n, q]) { v.fromBufferAttribute(t, i).transformDirection(A); t.setXYZ(i, v.x, v.y, v.z); } } g.deleteAttribute('skinIndex'); g.deleteAttribute('skinWeight'); made.set(id, g); return g;
}
/** Any drawing in blocks, [geometry, where, what it's made of], as one solid thing in the same stone. bone: tied to one bone of a warrior. */
export function cast(list, bone = 0) { return weld(list.map(([g, m, mat = 0]) => ({ g: crease(g), m: m || M(), bone, mat }))); }
/** What he breaks into, bone by bone: big parts are split along faults, small ones stay whole. Worked out once. */
export function rubbleOf(w, key = w.type) {
  const id = `${key}rubble`; if (made.has(id)) return made.get(id); const out = [], J = joints(w.build); for (const a of w.list) { if (a.cape) continue; const g = a.g.clone(); g.applyMatrix4(a.m); const size = (g.computeBoundingBox(), g.boundingBox.getSize(V())), v = size.x * size.y * size.z; if (v < 0.00006) continue; const n = a.mat === STONE || a.mat === CLOTH ? (v > 0.03 ? 6 : v > 0.008 ? 4 : v > 0.002 ? 2 : 1) : 1, plain = new BufferGeometry(); plain.setAttribute('position', g.attributes.position); plain.setAttribute('normal', g.attributes.normal);
    for (const c of n > 1 ? shatter(plain, n) : [plain]) { c.computeBoundingBox(); const m = c.boundingBox.getCenter(V()), s = c.boundingBox.getSize(V()), r = c.attributes.position.clone(), k = c.attributes.position.count; c.setAttribute('rest', r); c.setAttribute('soft', c.attributes.normal); c.setAttribute('mat', new BufferAttribute(new Float32Array(k).fill(a.mat), 1)); c.setAttribute('occ', new BufferAttribute(new Float32Array(k), 1)); c.setAttribute('position', c.attributes.position.clone()); c.translate(-m.x, -m.y, -m.z); out.push({ g: c, at: m.sub(J[a.bone]), bone: BONES[a.bone], r: Math.max(0.012, Math.min(s.x, s.y, s.z) * 0.5), size: s.length() }); } }
  made.set(id, out); return out;
}

// ---------- what they're made of ----------
const lin = (h) => new Color(h), scale = (c, k) => c.clone().multiplyScalar(k);
/** Three tones for each material: lit, in the shade, and deep in a crevice. Nothing here shines. */
export const PALETTE = {
  w: { stone: ['#cfc6b4', '#9e9482', '#5c5346'], trim: ['#8c6d3f', '#5f4a2c', '#33281a'], wood: ['#5b4632', '#3e3024', '#231b15'], cloth: ['#5a322b', '#3d231f', '#211413'], steel: ['#b5afa2', '#7d786d', '#3f3b35'], hot: '#b98b4a', glow: 0.0, chip: '#e2dac8' },
  b: { stone: ['#3b3f47', '#23262d', '#0f1014'], trim: ['#666c77', '#414650', '#1e2026'], wood: ['#332a24', '#231d19', '#12100e'], cloth: ['#2a2426', '#1b1719', '#0e0c0d'], steel: ['#6d727c', '#444852', '#1f2127'], hot: '#b83b14', glow: 1, chip: '#5b606a' },
};
const NOISE = `
float wh(vec3 p){ p = fract(p * vec3(.1031, .1030, .0973)); p += dot(p, p.yxz + 33.33); return fract((p.x + p.y) * p.z); }
float wn(vec3 p){ vec3 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f); return mix(mix(mix(wh(i), wh(i + vec3(1,0,0)), f.x), mix(wh(i + vec3(0,1,0)), wh(i + vec3(1,1,0)), f.x), f.y), mix(mix(wh(i + vec3(0,0,1)), wh(i + vec3(1,0,1)), f.x), mix(wh(i + vec3(0,1,1)), wh(i + vec3(1,1,1)), f.x), f.y), f.z); }`;
/** The light on something, in three steps, like a drawing. L: how much light, A: how much dirt. */
const TONES = `
vec3 toned(vec3 a, vec3 b, vec3 c, float L){ return mix(mix(c, b, smoothstep(.10, .17, L)), a, smoothstep(.40, .52, L)) * (.86 + .26 * min(L, 1.4)); }`;
/** Skin and ink for one side. tone: a land's own stone { lo, hi, hot }. */
/** of: somebody of his own out of a whole side. The same stone, but the wounds, the lines and the heat are his alone. */
export function flesh(color, tone = null, of = null) {
  const P = PALETTE[color], c = (k) => P[k].map(lin), stone = c('stone'); if (tone) { const mid = tone.hi.clone().lerp(new Color(0.045, 0.047, 0.055), 0.45), l = Math.max(mid.r, mid.g, mid.b); mid.multiplyScalar(0.06 / Math.max(0.03, l)); stone[0] = mid.clone().multiplyScalar(0.95); stone[1] = mid.clone().multiplyScalar(0.38); stone[2] = mid.clone().multiplyScalar(0.11); }
  const hot = tone ? tone.hot.clone().multiplyScalar(0.55).lerp(lin(P.hot), 0.35) : lin(P.hot), u = { S: { value: stone }, T: { value: c('trim') }, W: { value: c('wood') }, C: { value: c('cloth') }, E: { value: c('steel') }, hot: { value: hot }, chipC: { value: lin(P.chip) }, glow: { value: P.glow }, crackAt: { value: V(0, 1, 0) }, crackR: { value: 0 }, heat: { value: 0 }, time: { value: 0 }, flash: { value: 0 },
    gash: { value: [new Vector4(), new Vector4(), new Vector4()] }, gashAt: { value: [new Vector4(), new Vector4(), new Vector4()] }, gashHot: { value: 0 }, vein: { value: -1 }, veinTop: { value: 2 }, veinK: { value: 0 }, volt: { value: 0 }, fxA: { value: new Color(1.25, 0.13, 0.012) }, fxB: { value: new Color(2.6, 1.35, 0.16) }, crk: { value: fxPic('cracks') }, blt: { value: fxPic('bolts') } };
  if (of) for (const k of ['S', 'T', 'W', 'C', 'E', 'hot', 'chipC', 'glow', 'time']) u[k] = of.u[k];
  const make = (slab) => { const skin = new MeshLambertMaterial({ color: '#ffffff', side: DoubleSide }); skin.onBeforeCompile = (s) => {
    Object.assign(s.uniforms, u); s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nattribute vec3 rest; attribute float occ, mat, worn; varying vec3 vR; varying float vO, vM, vW;').replace('#include <project_vertex>', '#include <project_vertex>\nvR = rest;\n#ifdef USE_INSTANCING\nvR += vec3(float(gl_InstanceID) * .73, 0., float(gl_InstanceID) * .41);\n#endif\nvO = occ; vM = mat; vW = worn;');
    s.fragmentShader = s.fragmentShader.replace('#include <common>', `#include <common>\nvarying vec3 vR; varying float vO, vM, vW; uniform vec3 S[3], T[3], W[3], C[3], E[3], hot, chipC, crackAt; uniform float glow, crackR, heat, time, flash, gashHot, vein, veinTop, veinK, volt; uniform sampler2D crk, blt; uniform vec3 fxA, fxB; uniform vec4 gash[3], gashAt[3]; float gEdge, gCrack, gChip, gGrain, gFault, gGash, gLip, gVein, gFront, gWide;\n${NOISE}\n${TONES}`)
      .replace('#include <normal_fragment_maps>', `#include <normal_fragment_maps>
        { vec3 q = vR; float a = wn(q * 11.), b = wn(q * 34. + 4.), c = wn(q * 95.); gGrain = a * .45 + b * .33 + c * .22; int mi = int(vM + .5); bool hard = mi < 2 || mi == 6;
          vec3 px = dFdx(-vViewPosition), py = dFdy(-vViewPosition), nx = dFdx(normal), ny = dFdy(normal); float cv = (dot(nx, px) + dot(ny, py)) / (dot(px, px) + dot(py, py) + 1e-7); // round outwards: an edge that wears. Round inwards: a groove that fills with dirt
          gEdge = clamp(cv * .004 + sign(vW) * max(0., abs(vW) - .22) * 1.5, -1., 1.); float cell = abs(wn(q * 7.3 + 9.) - .5 + (b - .5) * .14); gCrack = (mi == 0) ? smoothstep(.016, .004, cell) * smoothstep(.52, .66, wn(q * 3.1 + 2.)) : 0.; gChip = hard ? smoothstep(.70, .78, wn(q * 46. + 3.) * .55 + a * .45 + max(0., gEdge) * .10) : 0.;
          gFault = 0.; if (crackR > 0.) { float d = distance(q, crackAt), on = smoothstep(0., .12, crackR - d); float e1 = abs(wn(q * 6.1 + 21.) - .5 + (b - .5) * .1), e2 = abs(wn(q * 5.3 + 40.) - .5 + (a - .5) * .12); gFault = max(smoothstep(.03, .006, e1), smoothstep(.022, .004, e2)) * on; }
          gGash = gLip = 0.; for (int i = 0; i < 3; i++) if (gashAt[i].w > 0.) { float d = abs(dot(q, gash[i].xyz) - gash[i].w + (b - .5) * .012), on = smoothstep(0., .1, gashAt[i].w - distance(q, gashAt[i].xyz)); gGash = max(gGash, smoothstep(.0085, .0045, d) * on); gLip = max(gLip, smoothstep(.026, .010, d) * on * step(.35, a * .5 + b * .5)); } // where the blade went: a clean line, its lips chipped
          gVein = gFront = gWide = 0.; if (vein > -.5) { float y = q.y / veinTop, edge = vein + (a - .5) * .16 - y, on = smoothstep(0., .05, edge); // lines that climb from the foot to the crown
            vec3 fn = abs(normalize(cross(dFdx(q), dFdy(q)) + 1e-6)); fn = pow(fn, vec3(5.)); fn /= fn.x + fn.y + fn.z; // painted on from three sides
            if (volt > .5) { float t = floor(time * 13.), odd = mod(t, 2.); vec2 o = vec2(fract(t * .381), fract(floor(t * .5) * .617)); vec4 b1 = texture2D(blt, q.zy * .74 + o) * fn.x + texture2D(blt, q.xy * .74 + o) * fn.z + texture2D(blt, q.xz * .74 + o) * fn.y, b2 = texture2D(blt, q.zy * .74 + o, 3.) * fn.x + texture2D(blt, q.xy * .74 + o, 3.) * fn.z + texture2D(blt, q.xz * .74 + o, 3.) * fn.y;
              gVein = (odd > .5 ? b1.r : b1.b) * on; gWide = (odd > .5 ? b1.g : min(1., b2.b * 2.6)) * on; } // real bolts, that jump thirteen times a second
            else { vec4 c1 = texture2D(crk, q.zy * .82) * fn.x + texture2D(crk, q.xy * .82) * fn.z + texture2D(crk, q.xz * .82) * fn.y; float beat = .82 + .18 * sin(time * 5. + q.y * 7. + a * 6.); gVein = c1.g * on; gWide = c1.r * on * beat; } // dark crust, red-hot cracks, yellow where it's deepest
            gWide *= veinK;
            gFront = on * smoothstep(.17, 0., edge) + .0; gVein *= veinK; gFront *= veinK; }
          vec3 bump = vec3(wn(q * 34. + 14.) - b, wn(q * 34. + 24.) - b, wn(q * 34. + 34.) - b); if (mi != 4) normal = normalize(normal + bump * (hard ? .20 : .10) + vec3(gChip) * vec3(.12, -.16, 0.)); }`)
      .replace('#include <opaque_fragment>', `
        { int mi = int(vM + .5); vec3 lit = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse; float L = dot(lit, vec3(.34, .5, .16)); vec3 hue = mix(vec3(1.), lit / max(L, .02), .5);
          L *= 1. - .62 * vO; L += (gGrain - .5) * .16 - max(0., -gEdge) * .25; vec3 k = mi == 0 ? toned(S[0], S[1], S[2], L) : mi == 1 ? toned(T[0], T[1], T[2], L) : mi == 2 ? toned(W[0], W[1], W[2], L) : mi == 3 ? toned(C[0], C[1], C[2], L) : mi == 4 ? vec3(.0035, .0035, .004) + hot * (.035 + .75 * glow * smoothstep(.30, .75, gGrain)) * (.8 + .2 * sin(time * 1.9 + vR.x * 5.)) : mi == 6 ? toned(E[0], E[1], E[2], L) : mi == 7 ? toned(mix(S[0], chipC, .6), mix(S[1], chipC, .42), S[2], L * (.95 + .5 * gGrain)) + mix(hot, vec3(1.1, .42, .08), .5) * heat * smoothstep(.055, .008, abs(wn(vR * 9. + 5.) - .5 + (gGrain - .5) * .16)) : toned(hot * .8, hot * .5, hot * .3, L) + hot * (.25 + .9 * glow) * (.8 + .2 * sin(time * 2.3 + vR.y * 9.));
          k *= .80 + .40 * gGrain; if (mi < 2) { k = mix(k, chipC * (.35 + .65 * min(1., L * 1.7)), max(0., gEdge) * .5 * smoothstep(.35, .7, wn(vR * 17.))); k = mix(k, mi == 0 ? S[2] : T[2], gChip * .42); }
          if (mi != 4 && mi != 5 && mi != 7) { vec3 eyeV = normalize(vViewPosition); float graze = 1. - max(dot(normal, eyeV), 0.), lightK = smoothstep(.16, .5, L);
            #if NUM_DIR_LIGHTS > 1
            vec3 kd = directionalLights[0].direction, rd = directionalLights[1].direction; float sp = max(dot(normal, normalize(kd + eyeV)), 0.);
            if (mi == 1 || mi == 6) { vec3 metal = mi == 1 ? T[0] : E[0], rf = reflect(-eyeV, normal); float sky = smoothstep(.05, .30, rf.y) - .55 * smoothstep(.55, .72, rf.y), ground = smoothstep(-.15, -.45, rf.y); // it mirrors a bright sky over a dark floor
              k *= (mi == 6 ? .85 : .62) + .75 * sky + .12 * ground; k += (metal * 1.5 + .10) * (smoothstep(.30, .42, pow(sp, 26.)) * .55 + smoothstep(.45, .6, pow(sp, 90.)) * 1.1) * lightK * (.55 + .7 * gGrain); }
            else if (mi == 3) { float an = atan(vR.z, vR.x) * 7.; vec2 g = vec2(an + vR.y * 13., an - vR.y * 13.) * .5; float lat = min(abs(fract(g.x) - .5), abs(fract(g.y) - .5)), knot = length(fract(g + .5) - .5); k *= 1. + .42 * smoothstep(.055, .02, lat) * lightK - .0; k += C[0] * smoothstep(.13, .09, knot) * .55 * lightK; k += C[0] * pow(graze, 2.2) * .9; } // brocade: a woven lattice, and the nap that catches the light at the edges
            else if (mi == 0) { k += S[0] * smoothstep(.36, .5, pow(sp, 14.)) * lightK * mix(.10, .75, glow) * (.5 + gGrain); k += S[0] * vec3(.10, .055, .025) * smoothstep(.04, .13, L) * smoothstep(.24, .14, L) * (1. - glow); } // worn smooth where the light falls; ivory lets a little warmth through at the edge of the shadow
            float rim = smoothstep(.50, .66, graze) * smoothstep(-.15, .35, dot(normal, rd)); k += vec3(.115, .155, .235) * rim * mix(.55, 1., glow) * (1. - .6 * vO);
            #endif
          }
          k *= 1. - gCrack * .82; k += hot * gCrack * glow * (.22 + .5 * smoothstep(.55, .75, wn(vR * 2.2 + 7.))) * (.75 + .25 * sin(time * 1.7 + vR.x * 8.)); k = mix(k, vec3(.004), gFault * .9 * float(mi != 4)); k += hot * gFault * heat;
          k = mix(k, chipC * (.30 + .75 * min(1., L * 1.6)), gLip * .75 * float(mi != 4)); k = mix(k, vec3(.003), gGash); k += (hot * 1.6 + .10) * gGash * gashHot;
          if (veinK > 0.) { float done = smoothstep(0., .25, vein - vR.y / veinTop) * min(1., veinK);
            if (volt > .5) { k *= mix(vec3(1.), vec3(.42, .52, .86), done); k += fxA * gWide * .85 + fxB * gVein + (fxA + fxB * .2) * gFront * .5; }
            else { k *= mix(1., .30, done); k += fxA * gWide + fxB * gVein + (fxA + fxB * .1) * gFront * .45; } }
          outgoingLight = k * hue + flash * vec3(.35, .32, .27) * k; }
        #include <opaque_fragment>`);
    if (slab) s.fragmentShader = s.fragmentShader.replace('#include <normal_fragment_maps>', `
        vec3 cutQ = vec3(0.); float isCut = 0.;
        #if NUM_CLIPPING_PLANES > 0
        if (!gl_FrontFacing && abs(vM - 3.) > .5) { vec3 ray = -vClipPosition; float far = 0.; vec3 cn = vec3(0.); for (int i = 0; i < NUM_CLIPPING_PLANES; i++) { vec4 c = clippingPlanes[i]; float k = dot(ray, c.xyz); if (c.w < 0. && k > 1e-5) { float t = -c.w / k; if (t > far && t < 1.) { far = t; cn = -c.xyz; } } } if (far > 0.) { isCut = 1.; normal = normalize(cn); cutQ = ray * far; } } // we look into him: what we see is the face of the cut
        #endif
        #include <normal_fragment_maps>`).replace('gGrain = a * .45', 'if (isCut > .5) { q = (inverse(viewMatrix) * vec4(cutQ, 1.)).xyz - cutO; a = wn(q * 9.); b = wn(q * 30.); c = wn(q * 90.); } gGrain = a * .45').replace('int mi = int(vM + .5); vec3 lit', 'int mi = isCut > .5 ? 7 : int(vM + .5); if (isCut > .5) { gEdge = gCrack = gChip = gFault = gGash = gLip = gVein = gFront = gWide = 0.; } vec3 lit').replace('uniform vec4 gash[3]', 'uniform vec3 cutO; uniform vec4 gash[3]');
  }; skin.customProgramCacheKey = () => (slab ? 'living-stone-cut' : 'living-stone'); return skin; }; const skin = make(false);
  const px = of ? of.px : { value: 2.2 }, res = of ? of.res : { value: new Vector2(800, 800) }, line = () => { const ink = new MeshBasicMaterial({ color: '#0b0a09', side: BackSide }); ink.onBeforeCompile = (s) => {
    s.uniforms.px = px; s.uniforms.res = res; s.vertexShader = s.vertexShader.replace('#include <common>', `#include <common>\nattribute vec3 soft, rest; uniform float px; uniform vec2 res;\n${NOISE}`).replace('#include <project_vertex>', `#include <project_vertex>
      { vec3 on = soft;
      #ifdef USE_SKINNING
      mat4 sk = skinWeight.x * getBoneMatrix(skinIndex.x) + skinWeight.y * getBoneMatrix(skinIndex.y); on = mat3(sk) * on;
      #endif
      #ifdef USE_INSTANCING
      on = mat3(instanceMatrix) * on;
      #endif
      vec4 far = projectionMatrix * vec4(mvPosition.xyz + normalize(normalMatrix * on) * .01, 1.); vec2 d = (far.xy / far.w - gl_Position.xy / gl_Position.w) * res; float l = length(d); float wide = px * (.55 + .9 * wn(rest * 9.)); gl_Position.xy += (l > 1e-4 ? d / l : vec2(0.)) * min(1., l * 3.) * wide * 2. / res * gl_Position.w; gl_Position.z += .0004 * gl_Position.w; }`);
  }; ink.customProgramCacheKey = () => 'ink'; return ink; }; const ink = line(), more = [];
  return { skin, ink, u, px, res, color, tone,
    /** For one slab of him: only what lies on the right side of these planes is drawn. at: where the grain of the cut is counted from. */
    slab(planes, at) { const k = make(true), i = line(), was = k.onBeforeCompile; k.onBeforeCompile = (s) => { was(s); s.uniforms.cutO = at; }; for (const m of [k, i]) { m.clippingPlanes = planes; m.clipShadows = true; more.push(m); } return { skin: k, ink: i }; },
    /** For a whole crowd: the same stone and line, but moved by the graphics chip (crowd.js). */
    crowd(change) { return { skin: change(make(false), 'skin'), ink: change(line(), 'ink') }; },
    face(planes) { const k = make(false); k.clippingPlanes = planes; more.push(k); return k; }, own() { return flesh(color, tone, this); }, dispose() { for (const m of [skin, ink, ...more]) m.dispose(); } };
}
/** The rough blocks, before Blender carves them (tools/sculpt): every part in place, with its bone and what it's made of. */
export function blocks(type) { return parts(type).map((a) => { const g = a.g.clone(); g.applyMatrix4(a.m); return { p: Array.from(g.attributes.position.array, (x) => Math.round(x * 1e5) / 1e5), bone: a.bone, mat: a.mat, cape: a.cape || null, flip: a.m.determinant() < 0 }; }); }

// Solid chess pieces: the same half profiles as the flat set in pieces/ (see tools/pieces/draw.mjs), turned on a lathe.
// Also what's needed to break them: a cutter that closes the wound, and bodies that fall, bounce and roll.
import {
  LatheGeometry, ExtrudeGeometry, SphereGeometry, BoxGeometry, Shape, ShapeUtils, Vector2, Vector3, Quaternion, Matrix4,
  BufferGeometry, Float32BufferAttribute, MeshStandardMaterial, Mesh,
} from '../vendor/three.js';

export const U = 0.0118; // one drawing unit, in squares
const FLOOR = 90.5;
const BASE = (r) => `L${r - 3.5} 78.5 Q${r} 79.5 ${r} 83 L${r} 87.5 Q${r} 90.5 ${r - 3} 90.5 L0 90.5`;
const PROFILE = {
  p: `M0 22 C6.2 22 11 26.8 11 33 C11 37 9 40.5 6 42.5 L11.5 44 Q14.5 46.5 11.5 49 L7 49.8 C7.5 60 11 66 18.5 71.5 Q21 73.5 21.5 77 ${BASE(26)}`,
  b: `M0 8.5 C2.6 8.5 4.3 10.3 4.3 12.5 C4.3 14 3.7 15.2 2.7 16 C10 21 15 29 15 37.5 C15 43.5 12 47.5 8 50 L14 51.7 Q17 54.2 14 56.8 L8 57.6 C8.5 65 12 69.5 19.5 73.5 Q22 75 22.5 77.5 ${BASE(28)}`,
  r: `M0 23 L15 23 L15 18 L21 18 L21 33 Q21 35 19 36.3 L14.5 39.5 C14.5 52 15.5 62 18.5 69 L22 70.5 Q24.5 73 23.5 77 ${BASE(29)}`,
  q: `M0 27 L13 27 L21 21 L16 36 C15 44 12.5 49 10 53 L15 54.7 Q18 57.2 15 59.8 L10.5 60.6 C11 67 14 71 21 74 Q24 75.5 24.5 77.5 ${BASE(30)}`,
  k: `M0 27 C10 27 21 28 21 36 C21 44 15 49 12 53.5 L16.5 55 Q19.5 57.5 16.5 60 L11.5 60.8 C12 67 15 71 22 74 Q24.5 75.5 25 77.5 ${BASE(30.5)}`,
  n: `M0 67 L16 67 Q21.5 69 23.5 77.5 ${BASE(28.5)}`,
};
const CROSS = 'M47 7 L53 7 L53 12.5 L58.5 12.5 L58.5 18.5 L53 18.5 L53 29 L47 29 L47 18.5 L41.5 18.5 L41.5 12.5 L47 12.5Z';
const HORSE = 'M31.5 74 C30.5 62 36 55.5 43 49.5 C45 47.8 45.5 46 44.8 44.8 C41 48 37.5 48.3 34.5 50.8 C32.5 52.5 30.5 55.5 27.8 55 C24.5 54.3 21.5 51 21.7 47.5 C21.9 44 25.5 40.5 27.8 36 C29.5 32.7 29.3 29.5 32 26 C33.5 24 35.3 22.7 36.8 21.5 C36.3 17.5 36.8 13.5 38.5 10.5 C41.5 12 44 14.5 45.3 17.3 C62 16.5 75.5 29 76.5 50 C76.9 58.5 75 67 73.5 74Z';

/** A drawn path as points. */
function trace(d, n = 7) {
  const out = []; let p = [0, 0];
  for (const [, c, a] of d.matchAll(/([MLQC])([^MLQCZ]*)/g)) {
    const v = a.trim().split(/[\s,]+/).map(Number);
    if (c === 'M' || c === 'L') out.push([v[0], v[1]]);
    else for (let i = 1; i <= n; i++) {
      const t = i / n, s = 1 - t;
      out.push(c === 'Q' ? [0, 1].map((k) => s * s * p[k] + 2 * s * t * v[k] + t * t * v[2 + k]) : [0, 1].map((k) => s ** 3 * p[k] + 3 * s * s * t * v[k] + 3 * s * t * t * v[2 + k] + t ** 3 * v[4 + k]));
    }
    p = v.slice(-2);
  }
  return out;
}

/** Join geometries into one bag of triangles with normals. */
function join(list) {
  const pos = [], nor = [];
  for (const g0 of list) { const g = g0.index ? g0.toNonIndexed() : g0; for (const v of g.attributes.position.array) pos.push(v); for (const v of g.attributes.normal.array) nor.push(v); }
  return bag(pos, nor);
}
function bag(pos, nor) { const g = new BufferGeometry(); g.setAttribute('position', new Float32BufferAttribute(pos, 3)); g.setAttribute('normal', new Float32BufferAttribute(nor, 3)); return g; }

const made = new Map();
/** The body of a piece, standing on y = 0. tall: how much higher than its flat picture (1 = the same outline). */
export function pieceGeometry(type, tall = 1.45, round = 40) {
  const key = `${type}${tall}/${round}`; if (made.has(key)) return made.get(key);
  const Y = (y) => (FLOOR - y) * U * tall, parts = [];
  const points = type === 'q' && tall > 1.2; // the big queen gets the points of her crown, like on the board
  const lathe = new LatheGeometry(trace(points ? PROFILE.q.replace('M0 27 L13 27 L21 21 L16 36', 'M0 33 L13.5 33 L14.5 29 L17 29 L16.2 36') : PROFILE[type], round > 60 ? 12 : 7).map(([r, y]) => new Vector2(Math.max(0, r) * U, Y(y))).reverse(), round);
  parts.push(lathe);
  const flat = (d, deep, bevel, steps = 3, k = 0.7) => {
    const s = new Shape(trace(d, 9).map(([x, y]) => new Vector2((x - 50) * U, Y(y))));
    const g = new ExtrudeGeometry(s, { depth: deep * U, bevelEnabled: true, bevelThickness: bevel * U, bevelSize: bevel * U * k, bevelOffset: -bevel * U * k, bevelSegments: steps, curveSegments: 4 }); g.translate(0, 0, (-deep * U) / 2); return g;
  };
  if (type === 'k') parts.push(flat(CROSS, 3.4, 1.6));
  if (type === 'n') { const g = flat(HORSE, 11, 6.5, 6, 0.42); soften(g); parts.push(g); }
  if (type === 'q') for (let i = 0; i < 9; i++) { // pearls around the crown, and one in the middle
    const a = (i / 8) * Math.PI * 2, b = new SphereGeometry((i === 8 ? 5 : 3.4) * U, 14, 10); b.translate(i === 8 ? 0 : Math.cos(a) * 20 * U, Y(i === 8 ? 21 : 18.5), i === 8 ? 0 : Math.sin(a) * 20 * U); parts.push(b);
  }
  if (type === 'r') for (let i = 0; i < 6; i++) parts.push(ringPiece(i, Y));
  if (points) for (let i = 0; i < 8; i++) parts.push(spike((i / 8) * Math.PI * 2, Y));
  const g = join(parts); g.setAttribute('rest', g.attributes.position.clone()); made.set(key, g); return g; // rest: where each point was, for the stone in forge.js
}
/** One point of the queen's crown, under its pearl. */
function spike(a, Y) {
  const P = (b, r, y) => new Vector3(Math.cos(b) * r * U, Y(y), Math.sin(b) * r * U), w = 0.4, o = [P(a - w, 17, 30), P(a + w, 17, 30), P(a, 20.6, 17)], i = [P(a - w, 14, 30), P(a + w, 14, 30), P(a, 18.8, 17)], pos = [], nor = [];
  const tri = (x, y, z) => { const m = new Vector3().subVectors(y, x).cross(new Vector3().subVectors(z, x)).normalize(); for (const q of [x, y, z]) { pos.push(q.x, q.y, q.z); nor.push(m.x, m.y, m.z); } };
  tri(o[1], o[0], o[2]); tri(i[0], i[1], i[2]); tri(o[0], i[0], i[2]); tri(o[0], i[2], o[2]); tri(i[1], o[1], o[2]); tri(i[1], o[2], i[2]); return bag(pos, nor);
}
/** How wide the body is at n heights, from the floor to the very top (100% = the top of the king's cross). */
export function PROFILE_AT(type, n) {
  const t = trace(PROFILE[type]); return Array.from({ length: n }, (_, i) => { const y = FLOOR - (i / (n - 1)) * 83.5; let r = 0; for (let k = 1; k < t.length; k++) { const [r0, y0] = t[k - 1], [r1, y1] = t[k]; if ((y0 - y) * (y1 - y) <= 0 && y1 !== y0) r = Math.max(r, r0 + ((r1 - r0) * (y - y0)) / (y1 - y0)); } return Math.max(r, y < 30 ? 5 : 0) * U; });
}
/** One tooth of the tower's crown. */
function ringPiece(i, Y) {
  const a0 = (i / 6) * Math.PI * 2, a1 = a0 + 0.66, r0 = 15 * U, r1 = 21 * U, y0 = Y(19), y1 = Y(11.5), n = 5, pos = [], nor = [];
  const quad = (a, b, c, d) => { const u = new Vector3().subVectors(b, a), v = new Vector3().subVectors(c, a), m = u.cross(v).normalize(); for (const q of [a, b, c, a, c, d]) { pos.push(q.x, q.y, q.z); nor.push(m.x, m.y, m.z); } };
  const P = (a, r, y) => new Vector3(Math.cos(a) * r, y, Math.sin(a) * r);
  for (let k = 0; k < n; k++) {
    const a = a0 + ((a1 - a0) * k) / n, b = a0 + ((a1 - a0) * (k + 1)) / n;
    quad(P(b, r1, y0), P(a, r1, y0), P(a, r1, y1), P(b, r1, y1)); quad(P(a, r0, y0), P(b, r0, y0), P(b, r0, y1), P(a, r0, y1)); quad(P(b, r0, y1), P(b, r1, y1), P(a, r1, y1), P(a, r0, y1));
  }
  quad(P(a0, r1, y0), P(a0, r0, y0), P(a0, r0, y1), P(a0, r1, y1)); quad(P(a1, r0, y0), P(a1, r1, y0), P(a1, r1, y1), P(a1, r0, y1));
  return bag(pos, nor);
}
/** Round normals for the horse: neighbours share them, so light runs over him instead of breaking on every facet. */
function soften(g) {
  const p = g.attributes.position, n = g.attributes.normal, sum = new Map(), key = (i) => `${Math.round(p.getX(i) * 3000)},${Math.round(p.getY(i) * 3000)},${Math.round(p.getZ(i) * 3000)}`;
  for (let i = 0; i < p.count; i++) { const k = key(i), s = sum.get(k) || [0, 0, 0]; s[0] += n.getX(i); s[1] += n.getY(i); s[2] += n.getZ(i); sum.set(k, s); }
  for (let i = 0; i < p.count; i++) { const s = sum.get(key(i)), l = Math.hypot(...s) || 1; n.setXYZ(i, s[0] / l, s[1] / l, s[2] / l); }
}

// ---------- cutting ----------
/** Cut a geometry with the plane n·p = d. Returns [the side n points to, the other side]; each may be null. inside: triangles of the cut faces are marked. */
export function cut(g, n, d, low = false) {
  const P = g.attributes.position.array, N = g.attributes.normal.array, I = g.userData.inner || null, tri = P.length / 9;
  const side = [{ p: [], n: [], in: [] }, { p: [], n: [], in: [] }], seams = [];
  const put = (s, v, inner) => { if (low && s === side[0]) { if (!s.in.length) s.in.push(0); return; } for (const q of v) { s.p.push(q[0], q[1], q[2]); s.n.push(q[3], q[4], q[5]); } s.in.push(inner); };
  for (let t = 0; t < tri; t++) {
    const v = [0, 1, 2].map((k) => { const o = t * 9 + k * 3; return [P[o], P[o + 1], P[o + 2], N[o], N[o + 1], N[o + 2]]; }), h = v.map((q) => q[0] * n.x + q[1] * n.y + q[2] * n.z - d), inner = I ? I[t] : 0;
    if (h[0] >= 0 && h[1] >= 0 && h[2] >= 0) { put(side[0], v, inner); continue; } if (h[0] < 0 && h[1] < 0 && h[2] < 0) { put(side[1], v, inner); continue; }
    const A = [], B = [], C = [];
    for (let k = 0; k < 3; k++) { const a = v[k], b = v[(k + 1) % 3], x = h[k], y = h[(k + 1) % 3]; (x >= 0 ? A : B).push(a); if ((x >= 0) !== (y >= 0)) { const u = x / (x - y), m = a.map((q, j) => q + (b[j] - q) * u); A.push(m); B.push(m); C.push(m); } }
    for (const [s, q] of [[side[0], A], [side[1], B]]) for (let k = 1; k + 1 < q.length; k++) put(s, [q[0], q[k], q[k + 1]], inner);
    if (C.length === 2) seams.push(C);
  }
  if (!side[0].in.length || !side[1].in.length) return side.map((s) => (s.in.length ? g : null)); // it missed
  // close the wound: chain the seams into loops and fill each one
  const ax = new Vector3(Math.abs(n.x) < 0.8 ? 1 : 0, Math.abs(n.x) < 0.8 ? 0 : 1, 0).cross(n).normalize(), ay = new Vector3().crossVectors(n, ax), key = (q) => `${Math.round(q[0] * 2000)},${Math.round(q[1] * 2000)},${Math.round(q[2] * 2000)}`;
  const from = new Map(); seams.forEach((s, i) => { for (const q of s) { const k = key(q); if (!from.has(k)) from.set(k, []); from.get(k).push(i); } });
  const used = new Set();
  for (let i = 0; i < seams.length; i++) {
    if (used.has(i)) continue; used.add(i);
    const loop = [seams[i][0], seams[i][1]];
    for (let go = 0; go < 4000; go++) { const k = key(loop[loop.length - 1]), nx = (from.get(k) || []).find((j) => !used.has(j)); if (nx === undefined) break; used.add(nx); loop.push(key(seams[nx][0]) === k ? seams[nx][1] : seams[nx][0]); }
    if (loop.length < 4) continue;
    const flat = loop.map((q) => new Vector2(q[0] * ax.x + q[1] * ax.y + q[2] * ax.z, q[0] * ay.x + q[1] * ay.y + q[2] * ay.z)); if (flat[0].distanceTo(flat[flat.length - 1]) < 1e-3) { flat.pop(); loop.pop(); }
    if (loop.length < 3) continue;
    for (const [a, b, c] of ShapeUtils.triangulateShape(flat, [])) {
      const V = [loop[a], loop[b], loop[c]], turn = (flat[b].x - flat[a].x) * (flat[c].y - flat[a].y) - (flat[b].y - flat[a].y) * (flat[c].x - flat[a].x), W = turn > 0 ? V : [V[0], V[2], V[1]];
      put(side[1], W.map((q) => [q[0], q[1], q[2], n.x, n.y, n.z]), 1); put(side[0], [W[0], W[2], W[1]].map((q) => [q[0], q[1], q[2], -n.x, -n.y, -n.z]), 1);
    }
  }
  return side.map((s) => (low && s === side[0] ? null : finish(s)));
}
/** Outside first, then the cut faces, so each can have its own material. */
function finish(s) {
  const p = [], n = [], inn = []; let first = 0;
  for (const want of [0, 1]) { s.in.forEach((q, t) => { if (q !== want) return; for (let k = t * 9; k < t * 9 + 9; k++) { p.push(s.p[k]); n.push(s.n[k]); } inn.push(want); }); if (!want) first = inn.length; }
  const g = bag(p, n); g.userData.inner = inn; g.addGroup(0, first * 3, 0); g.addGroup(first * 3, (inn.length - first) * 3, 1); return g;
}
const rnd = (a, b) => a + Math.random() * (b - a);
/** Break it into about n pieces. */
export function shatter(g, n) {
  const list = [g];
  for (let go = 0; list.length < n && go < n * 3; go++) {
    let big = 0, best = -1; list.forEach((q, i) => { q.computeBoundingBox(); const s = q.boundingBox.getSize(new Vector3()), v = s.x * s.y * s.z; if (v > best) { best = v; big = i; } });
    const q = list[big], c = q.boundingBox.getCenter(new Vector3()), s = q.boundingBox.getSize(new Vector3()), nrm = new Vector3(rnd(-1, 1) * s.x, rnd(-1, 1) * s.y, rnd(-1, 1) * s.z).normalize();
    c.x += rnd(-0.12, 0.12) * s.x; c.y += rnd(-0.12, 0.12) * s.y; c.z += rnd(-0.12, 0.12) * s.z;
    const [a, b] = cut(q, nrm, nrm.dot(c)); if (a && b) list.splice(big, 1, a, b);
  }
  return list;
}

// ---------- materials ----------
/** Polished ivory or ebony outside, raw wood where it's broken. */
export function woods(color, { glow = 0 } = {}) {
  const grain = (m, size, deep) => { m.onBeforeCompile = (s) => {
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vWood;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvWood = position;');
    s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec3 vWood;\nfloat wh(vec3 p){return fract(sin(dot(p,vec3(12.9898,78.233,37.719)))*43758.5453);}\nfloat wn(vec3 p){vec3 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(mix(wh(i),wh(i+vec3(1,0,0)),f.x),mix(wh(i+vec3(0,1,0)),wh(i+vec3(1,1,0)),f.x),f.y),mix(mix(wh(i+vec3(0,0,1)),wh(i+vec3(1,0,1)),f.x),mix(wh(i+vec3(0,1,1)),wh(i+vec3(1,1,1)),f.x),f.y),f.z);}')
      .replace('#include <color_fragment>', `#include <color_fragment>\nfloat ring = length(vWood.xz * vec2(1., .82) + .14) * ${size.toFixed(1)} + wn(vWood * vec3(7., 2.2, 7.)) * 2.6; float g1 = smoothstep(.15, .95, fract(ring)); float fib = wn(vWood * vec3(150., 9., 150.)); diffuseColor.rgb *= mix(1., .62 + .5 * g1 * .6 + .28 * fib, ${deep.toFixed(2)});`);
  }; m.customProgramCacheKey = () => `wood${size}${deep}`; return m; };
  const out = color === 'w' ? new MeshStandardMaterial({ color: '#efe4cb', roughness: 0.34, metalness: 0, envMapIntensity: 0.9 }) : new MeshStandardMaterial({ color: '#27221f', roughness: 0.26, metalness: 0, envMapIntensity: 1.25 });
  const inn = new MeshStandardMaterial({ color: color === 'w' ? '#d2a468' : '#a5673a', roughness: 0.82, envMapIntensity: 0.55 });
  if (glow) for (const m of [out, inn]) { m.emissive.set('#ffcf7a'); m.emissiveIntensity = 0; }
  return [grain(out, color === 'w' ? 26 : 30, color === 'w' ? 0.22 : 0.4), grain(inn, 44, 1)];
}

// ---------- bodies ----------
const v1 = new Vector3(), v2 = new Vector3(), v3 = new Vector3(), q1 = new Quaternion();
/** A thing that falls: the mesh is moved so that it turns around its own middle. */
export class Body {
  constructor(geo, mats, { at = new Vector3(), bounce = 0.28, grip = 0.55 } = {}) {
    const p = geo.attributes.position, c = new Vector3(); let area = 0;
    for (let i = 0; i < p.count; i += 3) { v1.fromBufferAttribute(p, i); v2.fromBufferAttribute(p, i + 1); v3.fromBufferAttribute(p, i + 2); const m = v1.clone().add(v2).add(v3).divideScalar(3), a = v2.sub(v1).cross(v3.sub(v1)).length(); c.addScaledVector(m, a); area += a; }
    c.divideScalar(area || 1);
    const g = geo.clone(); g.userData = {}; g.translate(-c.x, -c.y, -c.z); g.groups = geo.groups.map((q) => ({ ...q }));
    this.mesh = new Mesh(g, g.groups.length ? mats : mats[0]); this.mesh.castShadow = this.mesh.receiveShadow = true; this.mesh.position.copy(c).add(at);
    // the points that can touch the ground: the furthest one in each of many directions
    const q = g.attributes.position, keep = new Set(), N = 46;
    for (let k = 0; k < N; k++) { const y = 1 - (2 * (k + 0.5)) / N, r = Math.sqrt(1 - y * y), a = k * 2.39996; let best = -1e9, bi = 0; for (let i = 0; i < q.count; i++) { const s = q.getX(i) * Math.cos(a) * r + q.getY(i) * y + q.getZ(i) * Math.sin(a) * r; if (s > best) { best = s; bi = i; } } keep.add(bi); }
    this.pts = [...keep].map((i) => new Vector3().fromBufferAttribute(q, i));
    this.k2 = Math.max(0.0015, this.pts.reduce((s, x) => s + x.lengthSq(), 0) / this.pts.length * 0.42);
    this.v = new Vector3(); this.w = new Vector3(); this.on = false; this.calm = 0; this.bounce = bounce; this.grip = grip; this.onHit = null; this.age = 0;
  }

  step(dt) {
    if (!this.on) return;
    this.age += dt; const m = this.mesh; this.v.y -= 9.8 * dt; m.position.addScaledVector(this.v, dt);
    const a = this.w.length(); if (a > 1e-5) m.quaternion.premultiply(q1.setFromAxisAngle(v1.copy(this.w).divideScalar(a), a * dt)).normalize();
    let deep = 0, hard = 0;
    for (const p of this.pts) {
      const r = v1.copy(p).applyQuaternion(m.quaternion), y = r.y + m.position.y; if (y > 0) continue; deep = Math.min(deep, y);
      const vel = v2.crossVectors(this.w, r).add(this.v); if (vel.y >= 0) continue;
      const rr = (r.x * r.x + r.z * r.z) / this.k2, e = vel.y < -0.55 ? this.bounce : 0, j = (-(1 + e) * vel.y) / (1 + rr); hard = Math.max(hard, -vel.y);
      const imp = v3.set(-vel.x, 0, -vel.z), sl = imp.length(); if (sl > 1e-6) imp.multiplyScalar(Math.min(sl / (1 + r.lengthSq() / this.k2), this.grip * j) / sl); imp.y = j;
      this.v.add(imp); this.w.add(r.clone().cross(imp).divideScalar(this.k2));
    }
    if (deep < 0) { m.position.y -= deep * 0.85; this.w.multiplyScalar(1 - 1.9 * dt); this.v.x *= 1 - 0.9 * dt; this.v.z *= 1 - 0.9 * dt; if (hard > 0.7 && this.onHit) this.onHit(hard, this); }
    if (deep < 0 && this.v.lengthSq() < 0.012 && this.w.lengthSq() < 0.09) { this.calm += dt; if (this.calm > 0.5) this.on = false; } else if (this.v.lengthSq() > 0.05) this.calm = 0;
  }
}
export { Vector3, Quaternion, Matrix4, BoxGeometry };

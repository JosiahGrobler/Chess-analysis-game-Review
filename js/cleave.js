// A blade that goes through. Where it went, he comes apart: one slab slides off the other along the very cut, tips over the edge and falls.
// Nothing is worked out beforehand. Every slab is the whole man, drawn only on his own side of the cuts, so the faces fit to the last grain.
import { Vector3, Quaternion, Matrix4, Plane, Group, Mesh, SkinnedMesh, BufferGeometry, BufferAttribute, Bone, Skeleton } from '../vendor/three.js';
import { BONES } from './warriors.js';
import { Body } from './solid.js';
import { dice } from './arena.js';

const V = (x = 0, y = 0, z = 0) => new Vector3(x, y, z), UP = V(0, 1, 0), clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v)), m = new Matrix4(), a = V(), b = V(), q = new Quaternion();
export const MOST = 3; // cuts in one man
const TORSO = new Set(['base', 'hip', 'spine', 'chest', 'head'].map((k) => BONES.indexOf(k))), RIM = 44;
/** Every point of him where it is at this moment, in the world. */
function stand(w) {
  const g = w.body.geometry, p = g.attributes.position.array, I = g.attributes.skinIndex.array, W = g.attributes.skinWeight.array, sk = w.body.skeleton, M = sk.bones.map((o, i) => new Matrix4().multiplyMatrices(o.matrixWorld, sk.boneInverses[i]).elements), n = p.length / 3, out = new Float32Array(p.length); // plain numbers: it happens in the middle of a blow
  for (let i = 0, j = 0, s = 0; i < n; i++, j += 3, s += 4) { const x = p[j], y = p[j + 1], z = p[j + 2], k = W[s], e = M[I[s]]; let X = e[0] * x + e[4] * y + e[8] * z + e[12], Y = e[1] * x + e[5] * y + e[9] * z + e[13], Z = e[2] * x + e[6] * y + e[10] * z + e[14]; if (k <= 0.999) { const f = M[I[s + 1]], l = 1 - k; X = X * k + (f[0] * x + f[4] * y + f[8] * z + f[12]) * l; Y = Y * k + (f[1] * x + f[5] * y + f[9] * z + f[13]) * l; Z = Z * k + (f[2] * x + f[6] * y + f[10] * z + f[14]) * l; } out[j] = X; out[j + 1] = Y; out[j + 2] = Z; } return out;
}
/** The face of a cut: the outline of his body where the plane goes through, filled with raw stone. */
function face(w, P, c) {
  const g = w.body.geometry, X = g.index ? g.index.array : null, n = X ? X.length : P.length / 3, I = g.attributes.skinIndex, ax = V(Math.abs(c.n.x) < 0.8 ? 1 : 0, Math.abs(c.n.x) < 0.8 ? 0 : 1, 0).cross(c.n).normalize(), ay = V().crossVectors(c.n, ax), pts = [];
  const J = I.array, nx = c.n.x, ny = c.n.y, nz = c.n.z, cd = c.d, tri = [0, 0, 0], far = [0, 0, 0];
  for (let t = 0; t < n; t += 3) { let up = 0; for (let k = 0; k < 3; k++) { const v = tri[k] = X ? X[t + k] : t + k, o = v * 3; if ((far[k] = P[o] * nx + P[o + 1] * ny + P[o + 2] * nz - cd) >= 0) up++; } if (up === 0 || up === 3 || !TORSO.has(J[tri[0] * 4])) continue; for (let k = 0; k < 3; k++) { const x = far[k], y = far[(k + 1) % 3]; if ((x >= 0) === (y >= 0)) continue; const u = x / (x - y), A = tri[k] * 3, B = tri[(k + 1) % 3] * 3; pts.push(V(P[A] + (P[B] - P[A]) * u, P[A + 1] + (P[B + 1] - P[A + 1]) * u, P[A + 2] + (P[B + 2] - P[A + 2]) * u)); } }
  if (pts.length < 8) return null;
  if (Math.abs(c.n.y) < 0.45) { // from top to bottom: row by row, so that neck and waist stay narrow
    const up = V(0, 1, 0).addScaledVector(c.n, -c.n.y).normalize(), sd = V().crossVectors(up, c.n), Q = pts.map((p) => [p.dot(up), p.dot(sd)]), y0 = Math.min(...Q.map((q) => q[0])), y1 = Math.max(...Q.map((q) => q[0])), H = 46, lo = Array(H).fill(9), hi = Array(H).fill(-9), pos = [], nor = [], idx = []; for (const [y, x] of Q) { const k = Math.min(H - 1, Math.floor(((y - y0) / (y1 - y0)) * H)); lo[k] = Math.min(lo[k], x); hi[k] = Math.max(hi[k], x); } for (let k = 1; k < H; k++) if (hi[k] < lo[k]) { lo[k] = lo[k - 1]; hi[k] = hi[k - 1]; }
    for (let k = 0; k < H; k++) { const y = y0 + ((k + 0.5) / H) * (y1 - y0); for (const x of [lo[k], hi[k]]) { pos.push(up.x * y + sd.x * x + c.n.x * c.d, up.y * y + sd.y * x + c.n.y * c.d, up.z * y + sd.z * x + c.n.z * c.d); nor.push(c.n.x, c.n.y, c.n.z); } if (k) { const i = k * 2; idx.push(i - 2, i - 1, i, i - 1, i + 1, i); } } return plate(pos, nor, idx);
  }
  let lx = 1e9, hx = -1e9, ly = 1e9, hy = -1e9; const flat = pts.map((p) => { const q = [p.dot(ax), p.dot(ay)]; lx = Math.min(lx, q[0]); hx = Math.max(hx, q[0]); ly = Math.min(ly, q[1]); hy = Math.max(hy, q[1]); return q; }), ox = (lx + hx) / 2, oy = (ly + hy) / 2, R = new Float32Array(RIM); for (const [x, y] of flat) { const r = Math.hypot(x - ox, y - oy), k = Math.floor(((Math.atan2(y - oy, x - ox) / 6.2832 + 1) % 1) * RIM) % RIM; R[k] = Math.max(R[k], r); }
  for (let k = 0; k < RIM; k++) if (!R[k]) { let i = 1, j = 1; while (i < RIM && !R[(k + i) % RIM]) i++; while (j < RIM && !R[(k - j + RIM) % RIM]) j++; R[k] = Math.min(R[(k + i) % RIM], R[(k - j + RIM) % RIM]); }
  const pos = [], nor = [], idx = [], at = (r, k) => { const t = ((k + 0.5) / RIM) * 6.2832, x = ox + Math.cos(t) * r, y = oy + Math.sin(t) * r; pos.push(ax.x * x + ay.x * y + c.n.x * c.d, ax.y * x + ay.y * y + c.n.y * c.d, ax.z * x + ay.z * y + c.n.z * c.d); nor.push(c.n.x, c.n.y, c.n.z); }; at(0, 0); for (let k = 0; k < RIM; k++) at(R[k] * 0.985, k); for (let k = 0; k < RIM; k++) idx.push(0, 1 + k, 1 + ((k + 1) % RIM));
  return plate(pos, nor, idx);
}
function plate(pos, nor, idx) { const g = new BufferGeometry(), n = pos.length / 3, f = (a) => new BufferAttribute(new Float32Array(a), 3), one = (v) => new BufferAttribute(new Float32Array(n).fill(v), 1); g.setAttribute('position', f(pos)); g.setAttribute('normal', f(nor)); g.setAttribute('rest', f(pos)); g.setAttribute('mat', one(7)); g.setAttribute('occ', one(0)); g.setAttribute('worn', one(0)); g.setIndex(idx); return g; }

/** The wounds a blade left in one man, kept in the breast that carries them: they turn and lean with him. */
export class Wounds {
  constructor(w, u) { this.w = w; this.u = u; this.list = []; this.home = null; }
  frame() { const c = this.w.bones.chest; c.updateWorldMatrix(true, false); if (!this.home) this.home = this.w.body.skeleton.boneInverses[BONES.indexOf('chest')].clone().invert(); return m.copy(c.matrixWorld).multiply(a4.copy(this.home).invert()); } // from where the stone was carved to where it is now
  /** at: where it bit; along: the way the blade lies; dir: the way it moves (all in the world). tilt: at least this steep, or nothing would ever slide off. high: how high up on him, 0..1. */
  add(at, along, dir, { tilt = 0.5, high = null, steep = false, turn = null, reach = 0.34, fall = null } = {}) {
    if (this.list.length >= MOST) return null; const top = this.w.build.top, n = turn ? turn.clone() : V().crossVectors(along, dir); if (n.lengthSq() < 1e-4) n.set(0, 1, 0); n.normalize(); if (n.y < 0) n.negate();
    if (!steep && !turn) { const flat = V(n.x, 0, n.z).multiplyScalar(fall ? 0.45 : 1); if (fall) flat.addScaledVector(fall, 1); if (flat.lengthSq() < 1e-3) flat.copy(dir).setY(0); if (flat.lengthSq() < 1e-3) flat.set(1, 0, 0); flat.normalize(); const s = clamp(Math.sqrt(1 - n.y * n.y), Math.sin(tilt), Math.sin(0.66)); n.copy(flat).multiplyScalar(s).setY(Math.sqrt(1 - s * s)); }
    const F = this.frame(), inv = m2.copy(F).invert(), p = at.clone().applyMatrix4(inv), N = n.clone().transformDirection(inv).normalize(); const R = Math.hypot(p.x, p.z), most = this.w.build.R * 0.62; if (R > most) { p.x *= most / R; p.z *= most / R; } // on his skin, not on the blade's
    let mid = high !== null && turn ? high * top : p.y; if (turn) { p.x *= 0.6; p.z *= 0.6; p.y = mid - (N.x * p.x + N.z * p.z) / (Math.abs(N.y) < 0.2 ? 1e9 : N.y); } if (!steep && !turn) { mid = high !== null ? high * top : clamp(p.y + (N.x * p.x + N.z * p.z) / N.y, top * 0.4, top * 0.74); for (let go = 0; go < 4; go++) for (const o of this.list) if (!o.steep && Math.abs(mid - o.mid) < 0.17 * top) mid = o.mid + (mid >= o.mid && o.mid < 0.6 * top ? 1 : -1) * 0.18 * top; p.y = mid - (N.x * p.x + N.z * p.z) / N.y; } // how high it goes through the middle of him; two cuts never fall on the same spot
    const i = this.list.length, c = { n: N, p, mid, d: N.dot(p), steep: Math.abs(N.y) < 0.45, way: turn ? n.clone() : null }; this.list.push(c); this.u.gash.value[i].set(N.x, N.y, N.z, c.d); this.u.gashAt.value[i].set(p.x, p.y, p.z, reach * top * 0.5); return c;
  }
  /** He has turned and bent since: set the cuts straight again, so that what's above them can slide. */
  settle() { const F = this.frame().clone(), inv = F.clone().invert(); this.list.forEach((c, i) => { if (c.way) { c.n.copy(c.way).transformDirection(inv).normalize(); c.d = c.n.y * c.mid; this.u.gash.value[i].set(c.n.x, c.n.y, c.n.z, c.d); return; } if (c.steep) return; const n = c.n.clone().transformDirection(F), h = V(n.x, 0, n.z), l = h.length(), s = clamp(l, Math.sin(0.5), Math.sin(0.66)); if (l < 0.05) h.set(1, 0, 0); else h.divideScalar(l); n.copy(h).multiplyScalar(s).setY(Math.sqrt(1 - s * s)); c.n.copy(n).transformDirection(inv).normalize(); const o = V(0, c.mid, 0); c.d = c.n.dot(o); this.u.gash.value[i].set(c.n.x, c.n.y, c.n.z, c.d); }); }
  /** The cuts run right round him: that's the moment he knows. */
  open(k) { this.list.forEach((c, i) => { this.u.gashAt.value[i].w = Math.max(this.u.gashAt.value[i].w, k * 2.6); }); }
  /** The same planes, where they are in the world now. */
  planes() { const F = this.frame().clone(); return this.list.map((c) => { const n = c.n.clone().transformDirection(F).normalize(), p = c.p.clone().applyMatrix4(F); return { n, d: n.dot(p), p, mid: c.mid, steep: Math.abs(n.y) < 0.45 }; }); }
  clear() { this.list = []; for (const g of this.u.gashAt.value) g.w = 0; }
}
const a4 = new Matrix4(), m2 = new Matrix4();

class Slab {
  constructor(set, mats) {
    this.at = { value: V() }; this.planes = Array.from({ length: MOST }, () => new Plane(V(0, 1, 0), 99)); const k = mats.slab(this.planes, this.at), g = set.w.body; this.set = set; this.root = new Group(); this.body = new SkinnedMesh(g.geometry, k.skin); this.ink = new SkinnedMesh(g.geometry, k.ink); for (const x of [this.body, this.ink]) { x.bindMode = 'detached'; x.bind(g.skeleton, new Matrix4()); x.frustumCulled = false; this.root.add(x); } this.body.castShadow = this.body.receiveShadow = true; this.ink.renderOrder = -1;
    this.faces = Array.from({ length: MOST }, () => { const planes = Array.from({ length: MOST }, () => new Plane(V(0, 1, 0), 99)), f = new Mesh(plate([0, -90, 0, 0, -90, 0.1, 0.1, -90, 0], [0, 1, 0, 0, 1, 0, 0, 1, 0], [0, 1, 2]), mats.face(planes)); f.planes = planes; f.frustumCulled = false; f.receiveShadow = true; this.root.add(f); return f; });
    this.body.onAfterRender = () => { set.seen = true; }; this.root.visible = false; this.mesh = { position: V(), quaternion: new Quaternion() };
  }
}
/** What's left of him: as many slabs as the cuts make. Made before the fight, so that nothing has to be built when it happens. */
export class Cleft {
  constructor(w, mats, { n = 6 } = {}) { this.w = w; this.mats = mats; this.root = new Group(); this.slabs = []; for (let i = 0; i < n; i++) { const s = new Slab(this, mats); this.slabs.push(s); this.root.add(s.root); } this.live = false; this.onLand = this.onSlide = null; this.warm(true); }
  /** For one picture they're there, far under the floor, so that the machine has seen them. */
  warm(on) { for (const s of this.slabs) { s.root.visible = on; s.root.position.y = on ? -60 : 0; if (on) for (const p of s.planes) { p.normal.set(0, 1, 0); p.constant = 99; } } this.warmed = on; }
  /** Apart. push: how much of the blow is still in him; dir: the way the blow went. */
  go(wounds, dir, { push = 1, wait = 0.14 } = {}) {
    if (this.warmed) this.warm(false); const w = this.w, P = wounds.planes(), pts = []; w.root.updateMatrixWorld(true); w.body.skeleton.update(); const all = stand(w), N = all.length / 3, step = Math.max(1, Math.floor(N / 900)), faces = P.map((c) => face(w, all, c)); this.cutFaces = faces;
    for (let i = 0; i < N; i += step) pts.push(V(all[i * 3], all[i * 3 + 1], all[i * 3 + 2])); // a handful of points stand for all of him
    const sides = new Map(); for (const p of pts) { let k = 0; P.forEach((c, i) => { if (c.n.dot(p) >= c.d) k |= 1 << i; }); if (!sides.has(k)) sides.set(k, []); sides.get(k).push(p); }
    const L = [...sides.entries()].sort((x, y) => y[1].length - x[1].length).slice(0, this.slabs.length).map(([k, list]) => { const c = V(); let lo = 9; for (const p of list) { c.add(p); lo = Math.min(lo, p.y); } return { k, list, c: c.divideScalar(list.length), lo }; }).sort((x, y) => y.c.y - x.c.y); this.used = []; this.t = 0; this.live = true; const split = P.every((c) => c.steep), R = w.build.R; this.stub = null;
    L.forEach((r, i) => {
      const s = this.slabs[i], share = r.list.length / pts.length; s.k = r.k; s.root.visible = true; s.at.value.copy(r.c); s.base = P.map((c, j) => { const on = r.k & (1 << j); return on ? new Plane(c.n.clone(), -c.d) : new Plane(c.n.clone().negate(), c.d); }); s.faces.forEach((f, j) => { f.visible = !!faces[j]; if (faces[j]) { f.geometry.dispose(); f.geometry = faces[j]; } }); s.c0 = r.c.clone(); s.mesh.position.copy(r.c); s.mesh.quaternion.identity();
      const ext = []; for (let k = 0; k < 40; k++) { const y = 1 - (2 * (k + 0.5)) / 40, h = Math.sqrt(1 - y * y), t = k * 2.39996; a.set(Math.cos(t) * h, y, Math.sin(t) * h); let best = -9, at = null; for (const p of r.list) { const v = a.dot(p); if (v > best) { best = v; at = p; } } if (at && !ext.includes(at)) ext.push(at); } s.pts = ext.map((p) => p.clone().sub(r.c)); s.k2 = Math.max(0.004, s.pts.reduce((x, p) => x + p.lengthSq(), 0) / s.pts.length * 0.42); s.v = V(); s.w = V(); s.on = false; s.calm = 0; s.bounce = 0.1; s.grip = 0.6; s.age = 0; s.share = share; s.landed = 0; s.i = i; s.size = Math.sqrt(s.k2) * 1.5;
      s.onHit = (hard) => { if (this.t - s.landed < 0.12 && s.landed) return; s.landed = this.t; if (this.onLand) this.onLand(a.copy(s.mesh.position).setY(0.03).clone(), hard * clamp(share * 2.4, 0.15, 1), s); };
      // what it rests on: the cut under it with the least room to spare
      let bed = null; P.forEach((c, j) => { if (r.k & (1 << j) && !c.steep && (!bed || c.mid > bed.mid)) bed = c; }); const foot = r.lo < 0.05 * w.build.top + w.root.position.y;
      if (split || (foot && P.some((c) => c.steep))) { // down through the middle: both halves go their own way
        const o = V(); P.forEach((c, j) => { if (c.steep) o.addScaledVector(c.n, r.k & (1 << j) ? 1 : -1); }); o.setY(0).normalize(); s.how = 'half'; s.out = o; s.wait = 0.05; }
      else if (foot || !bed) { s.how = 'stub'; this.stub = { x: r.c.x, z: r.c.z, top: r.list.reduce((x, p) => Math.max(x, p.y), 0), R: R * 0.8, s }; }
      else { const g = V(0, -1, 0).addScaledVector(bed.n, bed.n.y).normalize(); if (P.some((c) => c.steep)) { const o = V(); P.forEach((c, j) => { if (c.steep) o.addScaledVector(c.n, r.k & (1 << j) ? 1 : -1); }); g.addScaledVector(o.setY(0), 0.5).normalize(); } s.how = 'slide'; s.bed = bed; s.run = g; s.gone = 0; s.fast = 0.15 + 0.5 * push * Math.max(0, g.dot(dir)); s.far = 0.26 + 0.24 * R + 0.12 * r.list.reduce((x, p) => Math.max(x, a.copy(p).sub(r.c).dot(g)), 0); s.wait = wait * this.used.filter((x) => x.how === 'slide').length; }
      this.used.push(s); this.show(s);
    });
    w.root.visible = true; w.body.material.visible = false; w.ink.material.visible = false; // his bones stay where they are, the slabs hang on them
    this.crossed = P; return this.used.length;
  }
  show(s) { const M = m.compose(s.mesh.position, s.mesh.quaternion, one).multiply(m2.makeTranslation(-s.c0.x, -s.c0.y, -s.c0.z)); s.root.matrixAutoUpdate = false; s.root.matrix.copy(M); s.root.matrixWorldNeedsUpdate = true; for (let i = 0; i < MOST; i++) { if (s.base[i]) s.planes[i].copy(s.base[i]).applyMatrix4(M); else { s.planes[i].normal.set(0, 1, 0); s.planes[i].constant = 99; } } s.faces.forEach((f, j) => f.planes.forEach((p, i) => { if (i === j) { p.normal.set(0, 1, 0); p.constant = 99; } else p.copy(s.planes[i]); })); }
  step(dt) {
    if (this.warmed || !this.live) return; this.t += dt; let busy = false;
    for (const s of this.used) {
      if (s.how === 'stub') { if (this.leave !== undefined && this.t > this.leave && !s.on) { s.on = true; s.w.crossVectors(UP, this.tip || a.set(1, 0, 0)).multiplyScalar(0.9); s.how = 'free'; this.stub = null; } busy = busy || this.leave !== undefined; continue; } if (this.t < s.wait) { busy = true; continue; }
      if (s.how === 'half') { s.how = 'free'; s.on = true; const w = 1.7; s.w.crossVectors(UP, s.out).multiplyScalar(w); s.v.copy(s.out).multiplyScalar(w * s.c0.y * 0.95); }
      if (s.how === 'slide') { // heavy stone on stone: slow to start, and then nothing holds it
        busy = true; if (!s.gone && this.onSlide) this.onSlide(s); s.fast += 9.8 * Math.max(0.1, -s.run.y - 0.24) * dt; const d = s.fast * dt; s.gone += d; s.mesh.position.addScaledVector(s.run, d); const over = clamp((s.gone - s.far * 0.5) / (s.far * 0.5)); if (over > 0) s.mesh.quaternion.premultiply(q.setFromAxisAngle(a.crossVectors(UP, s.run).normalize(), over * 1.1 * dt));
        if (s.gone > s.far) { s.how = 'free'; s.on = true; const h = b.copy(s.run).setY(0).normalize(); s.v.copy(s.run).multiplyScalar(s.fast).addScaledVector(h, 0.55); s.w.crossVectors(UP, h).multiplyScalar(1.5 + 0.8 * dice()); s.w.y += (dice() - 0.5) * 0.8; } }
      else if (s.on) { busy = true; const n = Math.max(1, Math.ceil(dt / 0.009)); for (let i = 0; i < n; i++) { Body.prototype.step.call(s, dt / n); s.v.multiplyScalar(1 - 0.05 * dt); this.off(s, dt / n); } }
      this.show(s);
    }
    if (!busy) this.live = false;
  }
  /** Nobody falls through the half that's still standing. */
  off(s, dt) { const T = this.stub; if (!T || T.s === s) return; let deep = 0; for (const p of s.pts) { a.copy(p).applyQuaternion(s.mesh.quaternion).add(s.mesh.position); if (a.y > T.top * 0.94) continue; const d = Math.hypot(a.x - T.x, a.z - T.z); deep = Math.max(deep, T.R - d); } if (deep > 0) { b.set(s.mesh.position.x - T.x, 0, s.mesh.position.z - T.z); if (b.lengthSq() < 1e-4) b.copy(s.run || UP).setY(0); b.normalize(); s.mesh.position.addScaledVector(b, Math.min(deep, 1.4 * dt)); const v = s.v.dot(b); if (v < 0.35) s.v.addScaledVector(b, (0.35 - v) * Math.min(1, dt * 14)); } }
  sink(k) { this.root.position.y = -0.7 * k * k; for (const s of this.used || []) { this.show(s); for (const l of [s.planes, ...s.faces.map((f) => f.planes)]) for (const p of l) p.constant += 0.7 * k * k * p.normal.y; } }
  dispose() { this.root.removeFromParent(); for (const s of this.slabs) for (const f of s.faces) f.geometry.dispose(); }
}
const one = V(1, 1, 1);
/** What comes off with each part: the bones that belong to it. */
export const LIMB = { head: ['head', 'plume'], shR: ['shR', 'elR', 'haR'], shL: ['shL', 'elL', 'haL'], armR: ['elR', 'haR'], armL: ['elL', 'haL'], handR: ['haR'], handL: ['haL'] };
const cutOf = new Map();
/** The triangles of one part, out of the whole man: the same stone, only another list of corners. */
function partOf(g, part) {
  const id = g.uuid + part; if (cutOf.has(id)) return cutOf.get(id); const set = new Set(LIMB[part].map((k) => BONES.indexOf(k))), I = g.attributes.skinIndex, X = g.index ? g.index.array : null, n = X ? X.length : g.attributes.position.count, idx = [], use = new Set(); for (let t = 0; t < n; t += 3) { const a = X ? X[t] : t, b = X ? X[t + 1] : t + 1, c = X ? X[t + 2] : t + 2; if (set.has(I.getX(a)) && set.has(I.getX(b)) && set.has(I.getX(c))) { idx.push(a, b, c); use.add(a); } } const o = new BufferGeometry(); for (const k in g.attributes) o.setAttribute(k, g.attributes[k]); o.setIndex(idx); const r = { g: o, some: [...use] }; cutOf.set(id, r); return r;
}
/** A part that's been cut off: it flies, it tumbles, it lies there. Made beforehand, like the slabs. */
class Limb {
  constructor(set, mats) { this.root = new Group(); this.root.matrixAutoUpdate = false; this.bones = BONES.map(() => { const b = new Bone(); b.matrixAutoUpdate = b.matrixWorldAutoUpdate = false; return b; }); this.sk = new Skeleton(this.bones, set.w.body.skeleton.boneInverses); this.body = new SkinnedMesh(set.w.body.geometry, mats.skin); this.ink = new SkinnedMesh(set.w.body.geometry, mats.ink); for (const x of [this.body, this.ink]) { x.bindMode = 'detached'; x.bind(this.sk, new Matrix4()); x.frustumCulled = false; this.root.add(x); } this.body.castShadow = this.body.receiveShadow = true; this.ink.renderOrder = -1; this.root.visible = false; this.mesh = { position: V(), quaternion: new Quaternion() }; this.free = true; }
}
export class Limbs {
  constructor(w, mats, n = 3) { this.w = w; this.root = new Group(); this.l = Array.from({ length: n }, () => new Limb(this, mats)); for (const q of this.l) this.root.add(q.root); this.off = new Set(); this.out = []; this.onLand = null; }
  /** Off it comes. v: how fast and where to. Returns where it was cut, or null when it's gone already. */
  cut(part, v, spin = 6) {
    const names = LIMB[part]; if (!names || this.off.has(names[0])) return null; const q = this.l.find((x) => x.free); if (!q) return null; const w = this.w, at = V().setFromMatrixPosition(w.bones[names[0]].matrixWorld), { g, some } = partOf(w.body.geometry, part); if (some.length < 4) return null; q.free = false; w.root.updateMatrixWorld(true);
    w.all.forEach((b, i) => { q.bones[i].matrixWorld.copy(b.matrixWorld); }); q.sk.update(); const sk = q.sk, P = g.attributes.position, I = g.attributes.skinIndex, W = [], M = sk.bones.map((o, i) => new Matrix4().multiplyMatrices(o.matrixWorld, sk.boneInverses[i])), step = Math.max(1, Math.floor(some.length / 260)), gone = new Set([...this.off].map((k) => BONES.indexOf(k))); for (let i = 0; i < some.length; i += step) if (!gone.has(I.getX(some[i]))) W.push(V().fromBufferAttribute(P, some[i]).applyMatrix4(M[I.getX(some[i])])); if (W.length < 4) return null;
    const c = V(); for (const p of W) c.add(p); c.divideScalar(W.length); const ext = []; for (let k = 0; k < 26; k++) { const y = 1 - (2 * (k + 0.5)) / 26, h = Math.sqrt(1 - y * y), t = k * 2.39996; a.set(Math.cos(t) * h, y, Math.sin(t) * h); let best = -9, e = null; for (const p of W) { const d = a.dot(p); if (d > best) { best = d; e = p; } } if (e && !ext.includes(e)) ext.push(e); }
    q.body.geometry = q.ink.geometry = g; q.c0 = c; q.pts = ext.map((p) => p.clone().sub(c)); q.k2 = Math.max(0.003, (q.pts.reduce((x, p) => x + p.lengthSq(), 0) / q.pts.length) * 0.42); q.mesh.position.copy(c); q.mesh.quaternion.identity(); q.v = v.clone(); q.w = V((dice() - 0.5) * spin, (dice() - 0.5) * spin, (dice() - 0.5) * spin).addScaledVector(V().crossVectors(UP, v).normalize(), spin * 0.8); q.on = true; q.calm = 0; q.bounce = 0.16; q.grip = 0.55; q.age = 0; q.landed = -1; q.t = 0;
    q.onHit = (hard) => { if (q.t - q.landed < 0.14) return; q.landed = q.t; if (this.onLand) this.onLand(q.mesh.position.clone().setY(0.03), hard * 0.35); };
    for (const k of names) { this.off.add(k); for (const o of [...w.bones[k].children]) if (o.isMesh) { o.updateWorldMatrix(true, false); const M2 = o.matrixWorld.clone(); q.root.add(o); o.matrixAutoUpdate = false; o.matrix.copy(M2); } } w.bones[names[0]].scale.setScalar(0.001); this.show(q); q.root.visible = true; this.out.push(q); return at;
  }
  show(q) { q.root.matrix.copy(m.compose(q.mesh.position, q.mesh.quaternion, one)).multiply(m2.makeTranslation(-q.c0.x, -q.c0.y, -q.c0.z)); q.root.matrixWorldNeedsUpdate = true; }
  step(dt) { for (const q of this.out) { if (!q.on) continue; q.t += dt; const n = Math.max(1, Math.ceil(dt / 0.009)); for (let i = 0; i < n; i++) { Body.prototype.step.call(q, dt / n); q.v.multiplyScalar(1 - (0.05 * dt) / n); } this.show(q); } }
  sink(k) { this.root.position.y = -0.7 * k * k; }
  dispose() { this.root.removeFromParent(); for (const q of this.l) q.sk.dispose(); }
}

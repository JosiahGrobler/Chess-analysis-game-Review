// Stone that comes apart. Blender cut the bodies into shards and worked out how they fall (tools/sculpt/break.py); this plays it, live, wherever he stood.
import { BufferGeometry, BufferAttribute, SkinnedMesh, Skeleton, Bone, Group, Matrix4, Vector3, Quaternion } from '../vendor/three.js';
import { pak, BONES, puppet } from './warriors.js';
import { dice } from './arena.js';

const LO = [-1.6, -0.2, -1.1], HI = [1.9, 2.4, 1.1], done = new Map();
function open(b) {
  const [n, m, S, T] = new Uint32Array(b, 0, 4); let o = 16; const take = (A, c) => { const k = c * A.BYTES_PER_ELEMENT, x = new A(b.slice(o, o + k)); o += k; return x; }, even = () => { o += (4 - (o % 4)) % 4; }, un = (q) => { const P = new Float32Array(n * 3); for (let i = 0; i < n * 3; i++) P[i] = LO[i % 3] + (q[i] / 65535) * (HI[i % 3] - LO[i % 3]); return P; };
  const P = un(take(Uint16Array, n * 3)), R = un(take(Uint16Array, n * 3)), idx = take(Uint16Array, m * 3), nor = take(Int8Array, n * 3), soft = take(Int8Array, n * 3), x = take(Uint8Array, n * 2); even(); const at = take(Float32Array, S * 3), bone = take(Uint8Array, S); even(); const pos = take(Int16Array, T * S * 3), rot = take(Int16Array, T * S * 4);
  const MT = new Float32Array(n), SI = new Uint8Array(n * 4), SW = new Float32Array(n * 4); for (let i = 0; i < n; i++) { MT[i] = x[i * 2]; SI[i * 4] = x[i * 2 + 1]; SW[i * 4] = 1; } const g = new BufferGeometry(), set = (k, a, s, nz) => g.setAttribute(k, new BufferAttribute(a, s, nz)); set('position', P, 3); set('rest', R, 3); set('normal', nor, 3, true); set('soft', soft, 3, true); set('mat', MT, 1); set('occ', new Float32Array(n), 1); set('worn', new Float32Array(n), 1); set('skinIndex', SI, 4); set('skinWeight', SW, 4); g.setIndex(new BufferAttribute(idx, 1)); g.computeBoundingSphere();
  // how big each stone is
  const lo = new Float32Array(S * 3).fill(9), hi = new Float32Array(S * 3).fill(-9); for (let i = 0; i < n; i++) for (let k = 0; k < 3; k++) { const j = x[i * 2 + 1] * 3 + k, v = P[i * 3 + k]; lo[j] = Math.min(lo[j], v); hi[j] = Math.max(hi[j], v); } const size = Array.from({ length: S }, (_, i) => Math.hypot(hi[i * 3] - lo[i * 3], hi[i * 3 + 1] - lo[i * 3 + 1], hi[i * 3 + 2] - lo[i * 3 + 2]));
  const c = { g, S, T, at, bone, pos, rot, size }; c.hits = T ? landings(c) : []; return c;
}
/** When and where the stones land, so that every knock has its sound and its dust: [second, x, z, how heavy, is it the crown]. */
function landings({ S, T, pos, size, bone }) {
  const y = (f, i) => (pos[(f * S + i) * 3 + 1] / 32767) * 8, out = [], seen = new Map(); for (let i = 0; i < S; i++) for (let f = 2; f < T - 1; f++) { const a = (y(f, i) - y(f - 1, i)) * 30, b = (y(f + 1, i) - y(f, i)) * 30; if (a < -0.9 && b > a * 0.35 && f - (seen.get(i) || -9) > 3) { seen.set(i, f); const p = (f * S + i) * 3; out.push([f / 30, (pos[p] / 32767) * 8, (pos[p + 2] / 32767) * 8, Math.min(1.4, -a * size[i] * 0.45), 0, i]); } }
  // the crown's stones sit on top of each other: same middle, same moment
  const n = new Map(); for (let i = 0; i < S; i++) { const k = `${pos[i * 3]},${pos[i * 3 + 1]},${pos[i * 3 + 2]}`; n.set(k, (n.get(k) || 0) + 1); } const crown = new Set(); for (let i = 0; i < S; i++) if (n.get(`${pos[i * 3]},${pos[i * 3 + 1]},${pos[i * 3 + 2]}`) > 3) crown.add(i); const first = [...crown][0]; return out.filter((h) => !crown.has(h[5]) || h[5] === first).map((h) => { h[4] = crown.has(h[5]) ? 1 : 0; return h; }).sort((a, b) => a[0] - b[0]);
}
/** name: 'q1' (a king's fall) or 'k' (any body in shards). Resolves with what's needed to make Shards. */
export function shardsOf(name) { if (!done.has(name)) done.set(name, pak(name.length > 1 ? `fall-${name[0]}` : 'rubble').then((o) => open(o[name])).catch((e) => { done.delete(name); throw e; })); return done.get(name); }

const a = new Vector3(), q = new Quaternion(), q2 = new Quaternion(), m = new Matrix4(), home = new Map();
export class Shards {
  /** least: chips smaller than this are left out: a few clean stones say more than a cloud of crumbs. */
  constructor(c, mats, { least = 0 } = {}) {
    this.least = least;
    this.c = c; this.bones = Array.from({ length: c.S }, () => new Bone()); const inv = Array.from({ length: c.S }, (_, i) => new Matrix4().makeTranslation(-c.at[i * 3], -c.at[i * 3 + 1], -c.at[i * 3 + 2])); this.root = new Group(); this.body = new SkinnedMesh(c.g, mats.skin); this.ink = new SkinnedMesh(c.g, mats.ink); this.root.add(this.body, this.ink); this.sk = new Skeleton(this.bones, inv); for (const b of this.bones) this.root.add(b); this.body.bind(this.sk, new Matrix4()); this.ink.bind(this.sk, new Matrix4()); this.body.frustumCulled = this.ink.frustumCulled = false; this.body.castShadow = this.body.receiveShadow = true; this.bones.forEach((b, i) => b.position.set(c.at[i * 3], c.at[i * 3 + 1], c.at[i * 3 + 2]));
  }
  /** Blender's fall, t seconds in. */
  at(t) {
    const { S, T, pos, rot } = this.c, f = Math.max(0, Math.min(T - 1.001, t * 30)), i0 = Math.floor(f), u = f - i0, K = 8 / 32767; for (let i = 0; i < S; i++) { const j = (i0 * S + i) * 3, k = j + S * 3, b = this.bones[i]; b.position.set((pos[j] + (pos[k] - pos[j]) * u) * K, (pos[j + 1] + (pos[k + 1] - pos[j + 1]) * u) * K, (pos[j + 2] + (pos[k + 2] - pos[j + 2]) * u) * K); const r = (i0 * S + i) * 4, r2 = r + S * 4; q.set(rot[r], rot[r + 1], rot[r + 2], rot[r + 3]).normalize(); q2.set(rot[r2], rot[r2 + 1], rot[r2 + 2], rot[r2 + 3]).normalize(); b.quaternion.copy(q.slerp(q2, u)); }
  }
  /** In a battle: from the pose he had when it hit him, thrown along dir. The game does the falling. */
  /** from: where the hammer landed. Then every stone goes the way of the blow, the nearest ones the fastest. gone: bones he had already lost. */
  burst(w, dir, pow = 1, out = 0, { from = null, gone = null } = {}) {
    if (!home.has(w.type)) { const p = puppet(w.type); p.root.updateMatrixWorld(true); home.set(w.type, BONES.map((k) => p.bones[k].matrixWorld.clone().invert())); } const H = home.get(w.type), R = dice; this.v = []; this.live = true; this.t = 0; this.root.position.set(0, 0, 0); this.root.quaternion.identity();
    this.bones.forEach((b, i) => { const k = this.c.bone[i]; b.scale.setScalar(this.c.size[i] < this.least || (gone && gone.has(BONES[k])) ? 0 : 1); m.multiplyMatrices(w.bones[BONES[k]].matrixWorld, H[k]); a.set(this.c.at[i * 3], this.c.at[i * 3 + 1], this.c.at[i * 3 + 2]).applyMatrix4(m); b.position.copy(a); b.quaternion.setFromRotationMatrix(m); const o = a.clone().sub(w.root.position), up = Math.min(1, o.y); if (from) { const far = a.distanceTo(from), near = Math.exp(-far * 1.5), sp = pow * (1.0 + 4.6 * near) * (0.75 + 0.5 * R()) / Math.max(0.7, this.c.size[i] * 1.9), sx = (o.x + (R() - 0.5) * 0.25), sz = (o.z + (R() - 0.5) * 0.25), side = dir.y < -0.5 ? 3.2 * pow : 1.1; this.v.push({ v: new Vector3(dir.x * sp + sx * side, (dir.y < -0.5 ? -sp * 0.5 + 1.5 * R() * near : dir.y * sp * 1.15) + (0.35 + 0.9 * R()) * pow * (dir.y < -0.5 ? 0.5 : up), dir.z * sp + sz * side), w: new Vector3(R() - 0.5, R() - 0.5, R() - 0.5).multiplyScalar(6 + 12 * near), wait: far * 0.035, r: Math.max(0.025, this.c.size[i] * 0.2), still: 0 }); return; } if (out) { const h = Math.hypot(o.x, o.z) || 0.1, f = pow * (1.1 + 1.5 * R()) / Math.max(0.55, this.c.size[i] * 2.2); this.v.push({ v: new Vector3((o.x / h) * f + dir.x * 0.8, (0.9 + 2.3 * R()) * pow * (0.45 + 0.55 * up), (o.z / h) * f + dir.z * 0.8 + (R() - 0.5)), w: new Vector3(R() - 0.5, R() - 0.5, R() - 0.5).multiplyScalar(11), wait: 0, r: Math.max(0.025, this.c.size[i] * 0.2), still: 0 }); return; } this.v.push({ v: new Vector3(dir.x * (0.4 + 2.2 * R()) * pow * up + o.x * 1.6, (0.4 + 2.2 * R()) * pow * up, dir.z * (0.4 + 2.2 * R()) * pow * up + o.z * 1.6 + (R() - 0.5)), w: new Vector3(R() - 0.5, R() - 0.5, R() - 0.5).multiplyScalar(14 * pow), wait: 0.03 + (1 - up) * 0.09, r: Math.max(0.025, this.c.size[i] * 0.2), still: 0 }); });
  }
  step(dt) {
    if (!this.live) return; this.t += dt; let busy = false; this.bones.forEach((b, i) => { const p = this.v[i]; if (p.wait > this.t) { busy = true; return; } if (p.still > 0.4) return; busy = true; p.v.y -= 9.8 * dt; b.position.addScaledVector(p.v, dt); const l = p.w.length(); if (l > 0.02) b.quaternion.premultiply(q.setFromAxisAngle(a.copy(p.w).divideScalar(l), l * dt)); if (b.position.y < p.r && p.v.y < 0) { b.position.y = p.r; const hard = -p.v.y; p.v.y *= -0.24; p.v.x *= 0.62; p.v.z *= 0.62; p.w.multiplyScalar(0.5); if (hard > 1.4 && this.onLand) this.onLand(b.position, hard * p.r); if (hard < 0.5) { p.v.set(p.v.x * 0.5, 0, p.v.z * 0.5); p.still += dt * 4; } } }); if (!busy) this.live = false;
  }
  /** They sink into the floor when they've been looked at long enough. */
  sink(k) { this.root.position.y = -0.5 * k * k; }
  dispose() { this.sk.dispose(); }
}

// Stone is solid. A weapon, a shield and a body each have a place of their own: what is swung goes as far as the first thing in its way and no further,
// slides along it, or is thrown back. Every man and every weapon is a handful of rounded bars here; the pictures are made by others.
import { Vector3 } from '../vendor/three.js';

const V = (x = 0, y = 0, z = 0) => new Vector3(x, y, z), clamp = (v, a, b) => Math.max(a, Math.min(b, v));
/** The switch is only there to compare: with and without. */
export const touch = { on: true };
/** A body in bars: [bone, from, to, thickness at both ends, what it is]. Measured on the shapes in warriors.js. */
const bodies = new Map();
export function bars(type, q) {
  if (bodies.has(type)) return bodies.get(type); const k = q.k, wr = 0.135 * k, F = q.foot, R = q.R, cr = { r: 0.29, k: 0.235 }[type] || 0.188 * k, cz = type === 'r' ? 0.14 : Math.max(0.02, q.sw * 0.92 - cr * 0.75), ch = q.sh - q.chest, sh = type === 'r' ? 0.2 : 0.115 * k, H = { p: [[0, 0.12, 0, 0, 0.24, 0, 0.12, 0.11]], r: [[0, 0.1, 0, 0, 0.27, 0, 0.16, 0.19]], n: [[-0.02, 0.05, 0, 0, 0.33, 0, 0.13, 0.13], [0.05, 0.27, 0, 0.27, 0.17, 0, 0.11, 0.09]], b: [[0, 0.1, 0, 0, 0.45, 0, 0.14, 0.09]], q: [[0.01, 0.1, 0, 0, 0.31, 0, 0.11, 0.16]], k: [[0.01, 0.1, 0, 0, 0.32, 0, 0.14, 0.2]] }[type];
  const l = [['base', V(0, 0.06, 0), V(0, F, 0), R * 0.9, R * 0.6, 'foot'], ['hip', V(0, F + 0.08 - q.hip, 0), V(0, 0.02, 0), R * 0.66, wr * 1.62, 'body'], ['spine', V(0, -0.02, 0), V(0, q.chest - q.spine, 0), wr * 1.12, wr * 1.2, 'body'], ...(type === 'r' ? [[0.1, 0.13], [-0.1, 0.13], [0.1, 0.28], [-0.1, 0.28]].map(([x, y]) => ['chest', V(x, y, -0.2), V(x, y, 0.2), 0.25, 0.25, 'body']) : [['chest', V(0, ch * 0.62, -cz), V(0, ch * 0.62, cz), cr * 1.06, cr * 1.06, 'body'], ...(type === 'k' ? [['chest', V(0, q.sh + 0.03 - q.chest, -0.16), V(0, q.sh + 0.03 - q.chest, 0.16), 0.24, 0.24, 'body']] : [])]), ...H.map(([a, b, c, d, e, f, g, h]) => ['head', V(a, b, c), V(d, e, f), g, h, 'head'])];
  for (const S of ['R', 'L']) l.push([`sh${S}`, V(0, 0.01 * k, 0), V(0, -q.ua, 0), sh, 0.062 * k, `arm${S}`], [`el${S}`, V(0, 0, 0), V(0, -q.fa, 0), 0.066 * k, 0.062 * k, `arm${S}`]);
  bodies.set(type, l); return l;
}
/** What's in his hands, along the hand: [from, to, thickness, 1 = across it, like a hammer's head or a shield]. */
const ARMS = {
  p: { R: [[0.05, 0.53, 0.022], [-0.03, 0.03, 0.07]], L: [[0.09, 0.11, 0.09, 1]] }, n: { R: [[-0.48, 1.28, 0.035], [-0.03, 0.03, 0.08]], L: [[0.1, 0.17, 0.09, 1]] }, q: { R: [[0.05, 0.8, 0.018], [-0.03, 0.03, 0.065]], L: [[0.05, 0.68, 0.018], [-0.03, 0.03, 0.065]] },
  k: { R: [[-0.14, 1.22, 0.034], [-0.16, 0.03, 0.09]] }, b: { R: [[-0.74, 0.93, 0.04], [-0.4, 0.03, 0.075]] }, r: { R: [[-0.42, 0.9, 0.04], [0.78, 0.16, 0.135, 1], [-0.34, 0.03, 0.11]] },
};
const a0 = V(), a1 = V(), b0 = V(), d1 = V(), d2 = V(), rr = V(), pw = V(), po = V(), n = V(), P = V(), L = V(), Y = V(), S0 = V(), X0 = V(), Xw = V(), Hw = V();
let sW = 0, tO = 0;
/** The two points of two bars that are closest to each other. */
function closest(p1, q1, p2, q2) {
  d1.subVectors(q1, p1); d2.subVectors(q2, p2); rr.subVectors(p1, p2); const a = d1.lengthSq(), e = d2.lengthSq(), f = d2.dot(rr); let s, t; if (a < 1e-8) { s = 0; t = e < 1e-8 ? 0 : clamp(f / e, 0, 1); } else { const c = d1.dot(rr); if (e < 1e-8) { t = 0; s = clamp(-c / a, 0, 1); } else { const b = d1.dot(d2), D = a * e - b * b; s = D > 1e-7 ? clamp((b * f - c * e) / D, 0, 1) : 0.5; t = (b * s + f) / e; if (t < 0) { t = 0; s = clamp(-c / a, 0, 1); } else if (t > 1) { t = 1; s = clamp((b - c) / a, 0, 1); } } }
  pw.copy(p1).addScaledVector(d1, s); po.copy(p2).addScaledVector(d2, t); sW = s; tO = t; return pw.distanceTo(po);
}
const E = V(), W0 = V(), Z0 = V();
/** An elbow beside the ribs, not between them. sh: the shoulder, dir: from there to the hand, all as the chest sees it. Turns the pole until arm and forearm are clear. */
export function ribs(type, q, sh, to, dir, pole, A, ua, most) {
  if (Math.sin(A) < 0.12) return; const l = bars(type, q), k = q.k, thin = type === 'r' ? 0.8 : 1; Z0.copy(pole); for (let it = 0; it < 4; it++) { let any = false; E.copy(dir).multiplyScalar(Math.cos(A) * ua).addScaledVector(pole, Math.sin(A) * ua).add(sh); W0.copy(sh).add(to); for (const b of l) { if (b[0] !== 'chest') continue; const d = closest(E, W0, b[1], b[2]), pen = b[3] * thin + 0.055 * k - d; if (pen <= 1e-3 || sW > 0.96) continue; n.subVectors(pw, po); if (d > 1e-4) n.divideScalar(d); else n.set(0, 0, Math.sign(sh.z)); n.addScaledVector(dir, -n.dot(dir)); if (n.lengthSq() < 0.02) continue; pole.multiplyScalar(Math.max(0.05, Math.sin(A)) * ua).addScaledVector(n, Math.min(0.12, pen / Math.max(0.3, 1 - sW))); pole.addScaledVector(dir, -pole.dot(dir)).normalize(); any = true; } if (!any) break; }
  const turn = Math.atan2(E.crossVectors(Z0, pole).dot(dir), Z0.dot(pole)); if (Math.abs(turn) > most) pole.copy(Z0).applyAxisAngle(dir, Math.sign(turn) * most).normalize(); // no faster than an elbow can go
}
/** Everything one fighter takes up, in the world, worked out after he has moved. */
export class Solid {
  constructor(f) { this.f = f; this.body = bars(f.type, f.w.build).map(([bone, a, b, r, s, what]) => ({ bone, a, b, r, s, what, p: V(), q: V() })); this.arm = {}; for (const S of ['R', 'L']) { const l = ARMS[f.type][S]; if (l) this.arm[S] = { list: l.map((o) => ({ o, p: V(), q: V(), r: o[2], s: o[2], what: 'weapon' })), H: V(), X: V(), Y: V(), set: false, side: new Map() }; } this.push = V(); this.hits = 0; }
  /** Where his body is now. */
  lay() { const B = this.f.w.bones; for (const c of this.body) { const m = B[c.bone].matrixWorld; c.p.copy(c.a).applyMatrix4(m); c.q.copy(c.b).applyMatrix4(m); } }
  /** The bars of a weapon, for a hand at H that points it along X. */
  bar(o, H, X, Yv, p, q) { if (o[3]) { p.copy(H).addScaledVector(X, o[0]).addScaledVector(Yv, -o[1]); q.copy(H).addScaledVector(X, o[0]).addScaledVector(Yv, o[1]); } else { p.copy(H).addScaledVector(X, o[0]); q.copy(H).addScaledVector(X, o[1]); } }
  /** Keeps two bodies apart: he gives way, sideways or back, never up. */
  apart(dt) {
    const f = this.f, o = f.foe && f.foe.solid; this.push.multiplyScalar(Math.exp(-dt * 5)); if (!o || !o.laid || f.foe.gone || f.ghost) return this.push; let most = 0, x = 0, z = 0;
    for (const a of this.body) { if (a.what[0] === 'a') continue; for (const b of o.body) { if (b.what[0] === 'a') continue; if (a.p.distanceToSquared(b.p) > 2.2) continue; const d = closest(a.p, a.q, b.p, b.q), need = a.r + (a.s - a.r) * sW + b.r + (b.s - b.r) * tO, pen = need - d; if (pen <= 0) continue; n.subVectors(pw, po); const flat = Math.hypot(n.x, n.z); if (flat < 1e-3) { n.set(-Math.cos(f.yaw), 0, Math.sin(f.yaw)); } else { n.y = 0; n.divideScalar(flat); } const k = Math.min(0.3, Math.sqrt(Math.max(0, need * need - (pw.y - po.y) ** 2)) - flat); if (k > most) { most = k; x = n.x; z = n.z; } } }
    if (most > 0) { const k = most * 0.55; this.push.x += x * k; this.push.z += z * k; } return this.push;
  }
  /** One hand and what it holds. H, X: where the pose wants it. Gives back true when something was in the way, with where it ends up in arm.H and arm.X. */
  solve(S, H, X, Yv, shoulder, reach, dt) {
    const A = this.arm[S], f = this.f, foe = f.foe && f.foe.solid && f.foe.solid.laid && !f.foe.gone ? f.foe.solid : null, inv = f.w.root.matrixWorld, end = A.list[0].o[1]; let met = false; this.met = null;
    if (!A.set) { A.H.copy(H); A.X.copy(X); A.set = true; } else { A.H.applyMatrix4(inv); A.X.transformDirection(inv); } S0.copy(A.H); X0.copy(A.X);
    let far = Math.max(S0.distanceTo(H), Hw.copy(S0).addScaledVector(X0, end).distanceTo(b0.copy(H).addScaledVector(X, end))); const N = f.fluid ? 1 : clamp(Math.ceil(far / 0.05), 1, 14); Hw.copy(S0); Xw.copy(X0);
    for (let i = 1; i <= N; i++) { const u = 1 / (N - i + 1); Hw.lerp(H, u); if (Xw.dot(X) < -0.98) Xw.add(Yv.clone().multiplyScalar(0.2)); Xw.lerp(X, u).normalize(); if (this.clear(A, S, Hw, Xw, Yv, foe, shoulder, reach)) met = true; }
    A.H.copy(Hw); A.X.copy(Xw); for (const c of A.list) this.bar(c.o, Hw, Xw, Y.copy(Yv).addScaledVector(Xw, -Yv.dot(Xw)).normalize(), c.p, c.q); return met;
  }
  /** Is the other one close enough to matter? */
  near() { const o = this.f.foe; return touch.on && o && o.solid && o.solid.laid && !o.gone && this.f.w.root.position.distanceTo(o.w.root.position) < 3.2; }
  /** How deep it still is in something, by these bars: for the checks. */
  left(S, foe) { let m = 0, w = ''; const A = this.arm[S], f = this.f; for (const c of A.list) for (const b of foe ? foe.body : this.body) { if (!foe && (b.what === `arm${S}` || b.what === 'foot' || (b.what[0] === 'a' && f.two))) continue; const d = closest(c.p, c.q, b.p, b.q), pen = c.r + (b.r + (b.s - b.r) * tO) * 1 - d; if (pen > m) { m = pen; w = b.bone; } } return `${w} ${m.toFixed(2)}`; }
  /** Back into the man's own frame, so that it moves along with him until the next picture. */
  keep(S, back) { const A = this.arm[S]; A.H.applyMatrix4(back); A.X.transformDirection(back); }
  clear(A, S, H, X, Yv, foe, shoulder, reach) {
    const f = this.f, open = f.through || f.leaving > f.t; let met = false; for (let it = 0; it < 4; it++) { let any = false; Y.copy(Yv).addScaledVector(X, -Yv.dot(X)).normalize();
      for (const c of A.list) { const o = c.o; this.bar(o, H, X, Y, a0, a1); const r = o[2];
        for (const b of this.body) { if (b.what === `arm${S}` || b.what === 'foot' || (b.what[0] === 'a' && f.two)) continue; if (this.against(H, X, a0, a1, r, b, 1, 0, null)) { any = true; this.bar(o, H, X, Y, a0, a1); } }
        if (foe) { if (!open) for (const b of foe.body) { if (b.what[0] === 'a' && f.foe.free === 0 && b.what === 'armR') continue; if (this.against(H, X, a0, a1, r, b, 1, f.bite, null)) { any = true; if (b.what !== 'foot') { this.met = b.what; f.touched = f.t; f.touchAt.copy(po).addScaledVector(n, b.r); } this.bar(o, H, X, Y, a0, a1); } }
          if (!open && !f.strong) for (const Q of ['R', 'L']) { const W = foe.arm[Q]; if (!W || !W.set || (Q === 'R' && f.foe.free === 0)) continue; for (const b of W.list) if (this.against(H, X, a0, a1, r, b, 1, 0, A.side)) { any = true; f.crossed = f.t; f.crossAt.copy(po); this.bar(o, H, X, Y, a0, a1); } } }
        const low = Math.min(a0.y, a1.y) - f.at.y - Math.min(r, 0.03); if (low < 0) { const tip = a1.y < a0.y ? a1 : a0; P.set(0, -low, 0); pw.copy(tip); this.shift(H, X); any = true; this.bar(o, H, X, Y, a0, a1); } }
      const l = P.subVectors(H, shoulder).length(); if (l > reach) H.copy(shoulder).addScaledVector(P, reach / l); if (!any) break; met = true; }
    return met;
  }
  against(H, X, p, q, r, b, k, bite, side) {
    if (Math.abs((p.x + q.x - b.p.x - b.q.x) / 2) > 1.7) return false; let d = closest(p, q, b.p, b.q), pen = r + (b.r + (b.s - b.r) * tO) * k - bite - d; n.subVectors(pw, po); if (d > 1e-5) n.divideScalar(d); else n.copy(Y);
    if (side) { // two thin things: which side of it was I on? Otherwise a fast blade is through before anyone has noticed
      const inside = sW > 0.001 && sW < 0.999 && tO > 0.001 && tO < 0.999; if (d > 0.3 || !inside) side.delete(b); else { P.crossVectors(d1, d2); const c = P.length() / Math.sqrt(d1.lengthSq() * d2.lengthSq() || 1); if (c < 0.25) side.delete(b); else { const s = Math.sign(n.dot(P)) || 1, was = side.get(b); if (was === undefined) side.set(b, s); else if (was !== s && d < 0.24) { n.negate(); pen = r + b.r + d; } else if (was !== s) side.set(b, s); } } }
    if (pen <= 1e-4) return false; P.copy(n).multiplyScalar(Math.min(pen, 0.25)); this.shift(H, X); return true;
  }
  /** Something pushes the weapon at pw by P: near the hand the hand gives way, further out the weapon turns in it. */
  shift(H, X) { L.subVectors(pw, H); const s = L.dot(X), along = P.dot(X), a = 1 / (1 + (s / 0.32) ** 2); H.addScaledVector(X, along); P.addScaledVector(X, -along); H.addScaledVector(P, a); if (Math.abs(s) > 0.05) X.addScaledVector(P, (1 - a) / s).normalize(); }
}

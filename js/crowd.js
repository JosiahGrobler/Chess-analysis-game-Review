// A whole army that really moves: every soldier swings, blocks, staggers and falls by himself. The moves are the same ones the champions use
// (melee.js), written down once as a picture of numbers; the graphics chip reads them, so a hundred men cost no more than a handful.
import { BufferGeometry, InstancedMesh, Matrix4, Vector3, Quaternion, Euler, Skeleton, Bone, MeshBasicMaterial, DoubleSide, NearestFilter } from '../vendor/three.js';
import { BONES, BUILD, flesh, puppet, bodyOf } from './warriors.js';
import { Fighter, GUARD, HEFT, BLOWS } from './melee.js';
import { NEAR } from './duel.js';
import { dice } from './arena.js';

const V = (x = 0, y = 0, z = 0) => new Vector3(x, y, z), clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v)), FPS = 30, W = BONES.length * 3;
const over = (g, o) => ({ ...g, ...o });
/** How each of them runs at the enemy: weapon up, or the lance level. */
const CHARGE = {
  p: { h: [0.05, 0.62, 0.62], d: [-0.1, 1, 0.05] }, r: { h: [0.12, 0.1, 0.62], d: [-0.35, 0.95, 0.1] }, n: { h: [0.05, -0.3, 0.74], d: [0.62, 0.78, -0.04] },
  b: { h: [0.45, 0.05, 0.5], d: [0.62, 0.78, -0.1] }, q: { h: [-0.1, 0.45, 0.8], d: [-0.3, 0.95, 0.3], hl: [0.6, -0.1, -0.7], dl: [0.9, 0.4, -0.2] }, k: { h: [0.0, 0.45, 0.55], d: [-0.4, 0.92, 0.1] },
};
/** How they stand on their squares: weapons up, so that nobody pokes the man in front of him. */
const REST = { p: { h: [0.42, -0.42, 0.72], d: [0.16, 1, -0.08] }, r: { h: [0.55, -0.62, 0.74], d: [0.14, 1, -0.12] }, n: { h: [0.4, -0.34, 0.74], d: [0.1, 1, -0.02], hl: [0.6, -0.36, -0.42] }, b: { h: [0.6, -0.34, 0.55], d: [0.06, 1, -0.06] }, q: { h: [0.42, -0.4, 0.74], d: [0.2, 1, -0.06], hl: [0.42, -0.4, -0.74], dl: [0.2, 1, 0.06], hip: [0, -4, -2], head: [0, 8, 2] }, k: { h: [0.62, -0.5, 0.44], d: [0.18, 1, -0.1] } };
const HITS = { p: ['over', 'side', 'thrust', 'bash'], r: ['over', 'side', 'slam', 'rise'], n: ['thrust', 'poke', 'side', 'bash'], b: ['over', 'side', 'thrust', 'rise'], q: ['side', 'left', 'over', 'thrust'], k: ['over', 'side', 'rise', 'slam'] };
const books = new Map();
/** Every move of one kind of man: { tex, clips: { name: { from, n, hit, loop } } }. */
export function moveBook(type) {
  if (books.has(type)) return books.get(type); const w = puppet(type); w.root.updateMatrixWorld(true); const inv = BONES.map((k) => w.bones[k].matrixWorld.clone().invert()), rows = [], clips = {}, m = new Matrix4();
  const note = () => { const row = new Float32Array(W * 4); w.root.updateMatrixWorld(true); BONES.forEach((k, i) => { const e = m.multiplyMatrices(w.bones[k].matrixWorld, inv[i]).elements; row.set([e[0], e[4], e[8], e[12], e[1], e[5], e[9], e[13], e[2], e[6], e[10], e[14]], i * 12); }); rows.push(row); };
  const take = (name, sec, act, { loop = false, guard = null, warm = 0.6 } = {}) => {
    const f = new Fighter(w, { seed: 0.37 }); if (guard) { f.guard = guard; for (const j in f.now) f.now[j] = guard[j].slice(); f.want = null; } for (let t = 0; t < warm; t += 1 / 60) f.step(1 / 60); let hit = 0; if (name === 'run') { f.gait = 2.2; for (let t = 0; t < 1.2; t += 1 / 60) f.step(1 / 60); } if (act) hit = act(f) || 0; const from = rows.length, n = Math.round(sec * FPS); for (let i = 0; i < n; i++) { note(); f.step(1 / 60); f.step(1 / 60); }
    if (loop) { const c = Math.min(12, n >> 1), more = []; for (let i = 0; i < c; i++) { note(); more.push(rows.pop()); f.step(1 / 60); f.step(1 / 60); } more.forEach((r, i) => { const u = i / c, a = rows[from + i]; for (let k = 0; k < r.length; k++) a[k] = r[k] * (1 - u) + a[k] * u; }); } // it ends where it begins
    clips[name] = { from, n, hit, loop, sec: n / FPS };
  };
  const g = GUARD[type], k = HEFT[type]; take('idle', 2.6, null, { loop: true }); take('run', 1.2, null, { loop: true, guard: over(g, { ...CHARGE[type], hip: [0, -8, -13], spine: [0, -5, -7], chest: [0, -6, -5], head: [0, 18, 17] }) });
  HITS[type].forEach((b, i) => { const L = BLOWS[b](g), end = L.keys[L.keys.length - 1][0]; take(`hit${i}`, end * k * 0.92 + 0.15, (f) => f.strike(b)); });
  take('block', 0.62, (f) => f.block()); take('hurt0', 0.7 * (0.85 + 0.3 * k), (f) => f.hurt(0.8, 1)); take('hurt1', 0.7 * (0.85 + 0.3 * k), (f) => f.hurt(0.8, -1)); take('fall', 0.5, (f) => f.hurt(1.25, 1, 0.3)); take('cheer', 1.7, (f) => f.cheer(), { guard: over(g, REST[type]) }); take('stand', 2.6, null, { loop: true, guard: over(g, REST[type]) }); take('bow', 2.6, null, { loop: true, guard: over(g, { ...REST[type], hip: [0, 0, -13], spine: [0, 0, -8], chest: [0, 0, -9], head: [0, 0, -24] }) });
  const tall = rows.length, data = new Float32Array(W * 4 * tall); rows.forEach((r, i) => data.set(r, i * W * 4)); const sk = new Skeleton([new Bone()]); sk.computeBoneTexture(); const Data = sk.boneTexture.constructor; sk.dispose(); const tex = new Data(data, W, tall, 1023, 1015); tex.minFilter = tex.magFilter = NearestFilter; tex.needsUpdate = true; // the library's own number picture
  const book = { tex, clips, tall }; books.set(type, book); return book;
}
/** The six books, one at a time, so that nothing on the screen stands still for it. */
export async function readyBooks() { for (const t of 'pnrbqk') if (!books.has(t)) { moveBook(t); await new Promise((r) => setTimeout(r, 0)); } }

const READ = `
attribute vec4 skinIndex, skinWeight, clip; uniform highp sampler2D moves; vec4 br0, br1, br2;
void bone(float f, float b, float k){ int x = int(b + .5) * 3, y0 = int(f); float u = f - float(y0); br0 += k * mix(texelFetch(moves, ivec2(x, y0), 0), texelFetch(moves, ivec2(x, y0 + 1), 0), u); br1 += k * mix(texelFetch(moves, ivec2(x + 1, y0), 0), texelFetch(moves, ivec2(x + 1, y0 + 1), 0), u); br2 += k * mix(texelFetch(moves, ivec2(x + 2, y0), 0), texelFetch(moves, ivec2(x + 2, y0 + 1), 0), u); }
void soldier(){ br0 = br1 = br2 = vec4(0.); float a = 1. - clip.z; bone(clip.x, skinIndex.x, skinWeight.x * a); if (skinWeight.y > .004) bone(clip.x, skinIndex.y, skinWeight.y * a); if (clip.z > .004) { bone(clip.y, skinIndex.x, skinWeight.x * clip.z); if (skinWeight.y > .004) bone(clip.y, skinIndex.y, skinWeight.y * clip.z); } }
vec3 turnN(vec3 n){ return vec3(dot(br0.xyz, n), dot(br1.xyz, n), dot(br2.xyz, n)); }
vec3 moveP(vec3 p){ vec4 q = vec4(p, 1.); return vec3(dot(br0, q), dot(br1, q), dot(br2, q)); }`;
function soldierly(m, tex, key) {
  const was = m.onBeforeCompile; m.onBeforeCompile = (s, r) => { if (was) was.call(m, s, r); s.uniforms.moves = { value: tex }; s.vertexShader = s.vertexShader.replace('#include <common>', `#include <common>\n${READ}`).replace(/void main\(\)\s*\{/, 'void main() {\nsoldier();').replace('#include <beginnormal_vertex>', '#include <beginnormal_vertex>\nobjectNormal = turnN(objectNormal);').replace('#include <begin_vertex>', '#include <begin_vertex>\ntransformed = moveP(transformed);').replace('vec3 on = soft;', 'vec3 on = turnN(soft);'); }; m.customProgramCacheKey = () => key; return m;
}

/** The same body for another army, without a second copy of it. */
const lend = (src) => { const g = new BufferGeometry(); for (const k in src.attributes) g.setAttribute(k, src.attributes[k]); g.setIndex(src.index); return g; };

/** One man in the crowd. Everything he does comes out of step(). */
class Soldier {
  constructor(side, type, i) { this.side = side; this.type = type; this.i = i; this.at = V(); this.yaw = side > 0 ? 0 : Math.PI; this.ph = dice() * 9; this.pace = 0.88 + 0.24 * dice(); this.size = 0.965 + 0.07 * dice(); this.reset(); }
  reset() { this.on = true; this.dead = 0; this.clip = 'idle'; this.t = dice() * 2.5; this.was = 0; this.mix = 0; this.v = 0; this.foe = null; this.wait = dice() * 0.5; this.busy = 0; this.lift = 0; this.tip = 0; this.fallTo = 0; this.mode = null; this.hop = 0; this.cue = null; this.by = 0; this.goal = null; this.trip = null; this.home = null; this.sx = this.sz = 0; this.spar = null; }
  play(name, t = 0) { this.was = this.frame(); this.mix = 1; this.clip = name; this.t = t; }
  frame() { const c = moveBook(this.type).clips[this.clip], f = this.t * FPS; return c.from + (c.loop ? f % (c.n - 1) : Math.min(c.n - 1.02, f)); }
  get sec() { return moveBook(this.type).clips[this.clip].sec; }
}

/** Both armies. o: { mats: { 1: flesh, '-1': flesh }, most: how many of each kind there can be, mess, onKill(man, by, dir) } */
export class Crowd {
  constructor(scene, { mats, mess, most = { p: 26, n: 9, r: 7, b: 7, q: 2, k: 1 }, say = null, onKill = null }) {
    this.scene = scene; this.mess = mess; this.say = say || (() => {}); this.onKill = onKill; this.men = []; this.pools = []; this.mats = []; this.T = 0; this.eye = V(); this.push = 0; this.fury = { 1: 1, '-1': 1 }; this.keepOut = []; this.plain = false; this.movers = [];
    for (const side of [1, -1]) for (const type of 'pnrbqk') {
      const n = most[type]; if (!n) continue; const book = moveBook(type), g = lend(bodyOf(type)), own = mats[side].crowd((m, kind) => soldierly(m, book.tex, `soldier-${kind}`)), shade = soldierly(new MeshBasicMaterial({ side: DoubleSide }), book.tex, 'soldier-shade'), body = new InstancedMesh(g, own.skin, n), Attr = body.instanceMatrix.constructor, clip = new Attr(new Float32Array(n * 4), 4); clip.setUsage(35048); body.instanceMatrix.setUsage(35048); g.setAttribute('clip', clip); body.customDepthMaterial = shade; body.castShadow = body.receiveShadow = true; const ink = new InstancedMesh(g, own.ink, n); ink.instanceMatrix = body.instanceMatrix; body.frustumCulled = ink.frustumCulled = false; ink.renderOrder = -1; body.count = ink.count = 0; scene.add(body, ink); this.pools.push({ side, type, n, body, ink, clip, own, shade, g, used: 0 });
    }
  }
  clear() { this.men = []; for (const p of this.pools) p.used = 0; this.keepOut = []; this.movers = []; this.push = 0; this.fury = { 1: 1, '-1': 1 }; }
  /** One more man. Null when there are no more of his kind. */
  add(side, type, x, z, yaw = null) { const p = this.pools.find((q) => q.side === side && q.type === type); if (!p || p.used >= p.n) return null; const m = new Soldier(side, type, p.used++); m.pool = p; m.at.set(x, 0, z); if (yaw !== null) m.yaw = yaw; this.men.push(m); return m; }
  live(side) { return this.men.filter((m) => m.side === side && m.on && !m.dead); }
  /** What one side is told to do: hold, march, run, fight, cheer, flee. */
  order(side, mode, delay = 0) { for (const m of this.men) if (m.side === side && !m.dead) { m.mode = mode; m.wait = delay * dice(); m.foe = null; if (mode === 'cheer') m.wait = delay * dice() + 0.05; } }
  /** Somebody lying there since before. */
  lay(side, type, x, z) { const m = this.add(side, type, x, z, dice() * 6.28); if (!m) return null; m.dead = 9; m.tip = 1.5; m.fallTo = dice() * 6.28; m.clip = 'fall'; m.t = 0.3; m.sunk = 0.04 + 0.12 * dice(); return m; }
  kill(m, dir, by = null) {
    if (m.dead) return; m.dead = 0.0001; const d = dir.clone().setY(0); if (d.lengthSq() < 0.01) d.set(-m.side, 0, 0); d.normalize(); m.fallTo = Math.atan2(-d.z, d.x); m.play('fall'); m.vel = 1.1 + dice() * 0.7; m.foe = null; const c = m.side > 0 ? 'w' : 'b', p = m.at.clone().setY(0.75), far = p.distanceTo(this.eye); if (this.onKill && this.onKill(m, by, d, far)) { m.on = false; return; }
    if (far < 14) { this.mess.grit[c].burst(p, d, far < 7 ? 6 : 3, 2.6, 0.045); this.say('split', 0.32 * this.near(far)); }
  }
  near(d) { return clamp(1.15 - d / 13, 0.06, 1); }
  step(dt) {
    this.T += dt; const men = this.men; for (const m of men) {
      m.t += dt * (m.clip === 'run' || m.clip === 'idle' || m.clip === 'stand' || m.clip === 'bow' ? m.pace : 1); if (m.mix > 0) m.mix = Math.max(0, m.mix - dt / 0.13); if (!m.on) continue; if (m.dead) { this.down(m, dt); continue; } m.busy -= dt; m.wait -= dt; if (m.cue && (m.cue[0] -= dt) <= 0) { const f = m.cue[1]; m.cue = null; f(); } if (m.home) { this.square(m, dt); continue; }
      let want = 0, face = m.yaw; const mode = m.mode || 'hold', idle = () => { if (m.clip !== 'idle' && m.t > m.sec && m.busy <= 0) m.play('idle', dice()); };
      if (mode === 'fight') { [want, face] = this.fight(m, dt); }
      else if (mode === 'run' || mode === 'march') { if (m.wait <= 0) want = (mode === 'run' ? 3.5 : 1.25) * m.pace; if (mode === 'run' && m.wait <= 0 && m.clip !== 'run') m.play('run', dice()); if (mode === 'march') idle(); face = m.goal ?? (m.side > 0 ? 0 : Math.PI); }
      else if (mode === 'flee') { if (m.wait <= 0) { want = 3.1 * m.pace; face = m.side > 0 ? Math.PI : 0; face += 0.5 * Math.sin(m.ph * 7); if (m.clip !== 'idle') m.play('idle'); } }
      else if (mode === 'cheer') { if (m.wait <= 0 && (m.clip !== 'cheer' || m.t > m.sec)) { m.play('cheer', 0); m.wait = 0.05 + 0.4 * dice(); m.hop = 1; } } else idle();
      let k = face - m.yaw; k = Math.atan2(Math.sin(k), Math.cos(k)); m.yaw += k * Math.min(1, dt * 6); m.v += (want - m.v) * Math.min(1, dt * (want > m.v ? 3.2 : 7)); if (Math.abs(m.v) > 0.02) { m.at.x += Math.cos(m.yaw) * m.v * dt; m.at.z -= Math.sin(m.yaw) * m.v * dt; }
      const go = clamp(Math.abs(m.v) / 2.6), was = Math.floor(m.ph); m.ph += dt * (1.1 + 2.1 * go) * m.pace * (go > 0.03 ? 1 : 0); const h = Math.abs(Math.sin(m.ph * Math.PI)); m.lift = h * 0.13 * go; m.roll = Math.sin(m.ph * Math.PI) * 0.085 * go; m.lean = -0.09 * go; if (m.hop > 0) { m.hop -= dt; m.lift += 0.16 * Math.abs(Math.sin(m.hop * 6.2)); }
      if (go > 0.3 && Math.floor(m.ph) !== was) { const far = m.at.distanceTo(this.eye); if (far < 9 && dice() < 0.4) this.mess.dust.puff(V(m.at.x, 0.05, m.at.z), V(-Math.cos(m.yaw) * 0.5, 0.35, Math.sin(m.yaw) * 0.5), 0.16 + 0.2 * go, 0.9); if (far < 8 && dice() < 0.25) this.say('knock2', 0.16 * this.near(far)); }
    }
    this.apart(dt);
  }
  /** A man on a square of the board: he stands on it, he goes to the next one the way his kind may go, and he comes back to its middle when somebody has squeezed past. */
  square(m, dt) {
    const T = m.trip, base = m.mode === 'bow' ? 'bow' : 'stand', face = m.goal ?? (m.side > 0 ? 0 : Math.PI); let yaw = face, go = 0; m.lift = 0; m.lean = 0; m.roll = 0;
    if (T) { T.t += dt; if (T.t >= 0) { if (!T.on) { T.on = true; m.play('run', dice()); if (T.start) T.start(m); } const u = clamp(T.t / T.sec), e = u * u * (3 - 2 * u), x = T.to.x - T.from.x, z = T.to.z - T.from.z; m.home.set(T.from.x + x * e, 0, T.from.z + z * e); if (T.round) { const l = Math.hypot(x, z) || 1; m.home.x += (T.round * Math.sin(Math.PI * e) * -z) / l; m.home.z += (T.round * Math.sin(Math.PI * e) * x) / l; } yaw = Math.atan2(-z, x); go = Math.min(1, 4 * u * (1 - u) + 0.25); m.lift = T.high * 4 * e * (1 - e); if (T.high) m.lean = 0.34 * (0.5 - e) * 2 * Math.sin(Math.PI * u); if (u >= 1) { m.trip = null; m.play(base, dice()); const far = m.at.distanceTo(this.eye); if (T.high) { this.mess.dust.burst(m.home.clone().setY(0.05), V(0, 0.2, 0), 6, 0.24, 1.3); this.say('land', 0.6 * this.near(far)); } if (T.done) T.done(m); } } }
    if (!m.trip) { if (m.spar) this.trade(m); else if (m.mode === 'cheer') { if (m.wait <= 0 && (m.clip !== 'cheer' || m.t > m.sec)) { m.play('cheer', 0); m.wait = 0.05 + 0.4 * dice(); m.hop = 1; } } if (m.clip !== base && m.clip !== 'cheer' && m.t > m.sec && m.busy <= 0) m.play(base, dice()); if (m.clip === 'cheer' && m.mode !== 'cheer' && m.t > m.sec) m.play(base, dice()); if (m.spar) yaw = Math.atan2(-(m.spar.at.z - m.at.z), m.spar.at.x - m.at.x); }
    let x = 0, z = 0; for (const q of this.movers) { if (q.m === m || (q.m && !q.m.trip)) continue; const dx = m.home.x + m.sx - q.at.x, dz = m.home.z + m.sz - q.at.z, d = Math.hypot(dx, dz) || 0.01, r = BUILD[m.type].R + q.r + 0.05; if (d < r && !(q.at.y > 1.2) && !(q.m && q.m.lift > 1.2)) { x += (dx / d) * (r - d); z += (dz / d) * (r - d); } } // he makes room, but his foot stays on his own square
    if (!m.trip) { const k = Math.min(1, dt * 26), b = Math.min(1, dt * 3); if (x || z) { m.sx = clamp(m.sx + x * k, -0.34, 0.34); m.sz = clamp(m.sz + z * k, -0.34, 0.34); } else { m.sx -= m.sx * b; m.sz -= m.sz * b; } } else { m.sx *= 0.9; m.sz *= 0.9; }
    m.at.set(m.home.x + m.sx, 0, m.home.z + m.sz); let k = yaw - m.yaw; k = Math.atan2(Math.sin(k), Math.cos(k)); m.yaw += k * Math.min(1, dt * (m.trip ? 11 : 5)); if (m.hop > 0) { m.hop -= dt; m.lift += 0.13 * Math.abs(Math.sin(m.hop * 6.2)); }
    if (go) { const was = Math.floor(m.ph); m.ph += dt * 3.3 * go; if (!T.high) { m.lift += Math.abs(Math.sin(m.ph * Math.PI)) * 0.11 * go; m.roll = Math.sin(m.ph * Math.PI) * 0.08 * go; m.lean = -0.1 * go; if (Math.floor(m.ph) !== was) { this.mess.dust.puff(V(m.at.x, 0.05, m.at.z), V(-Math.cos(m.yaw) * 0.5, 0.35, Math.sin(m.yaw) * 0.5), 0.2 + 0.16 * go, 0.9); this.say('knock2', 0.3 * this.near(m.at.distanceTo(this.eye))); } } }
  }
  /** Sends him to another square. o: { sec, wait, high: how high he leaps, round: how far he goes round, start, done } */
  send(m, to, o) { m.spar = null; m.mode = 'stand'; m.trip = { from: m.home.clone(), to: to.clone(), t: -(o.wait || 0), sec: o.sec, high: o.high || 0, round: o.round || 0, start: o.start, done: o.done }; this.movers.push({ m, at: m.at, r: BUILD[m.type].R }); }
  /** Two who stand corner to corner and can reach each other: blow and guard, each from his own square. */
  trade(m) {
    const F = m.spar; if (F.dead || !F.on || F.trip) { m.spar = null; return; } if (m.busy > 0 || m.wait > 0 || F.busy > 0.2) return; const i = dice() < 0.5 ? 0 : 1, c = moveBook(m.type).clips[`hit${i}`]; m.play(`hit${i}`); m.busy = c.sec * 0.92; m.wait = m.busy + 0.5 + 1.3 * dice(); m.cue = [c.hit, () => { const p = V((m.at.x + F.at.x) / 2, 0.95, (m.at.z + F.at.z) / 2), far = p.distanceTo(this.eye); if (far < 14) this.mess.sparks.burst(p, V(0, 0.7, 0), far < 7 ? 8 : 4, 3.2); this.say(m.type === 'r' || m.type === 'b' ? 'clunk' : 'clang', 0.4 * this.near(far)); }]; F.cue = [Math.max(0.01, c.hit - 0.15), () => { if (!F.dead && !F.trip) { F.play('block'); F.busy = 0.5; F.wait = Math.max(F.wait, 0.7); } }];
  }
  /** Down he goes: over the edge of his own foot, and he lies where he falls. */
  down(m, dt) { if (m.dead > 3) return; m.dead += dt; if (m.tip < 1.5) { m.vel += dt * (2 + 9 * Math.sin(Math.min(1.5, m.tip + 0.15))); m.tip = Math.min(1.5, m.tip + m.vel * dt); if (m.tip >= 1.5 && !m.landed) { m.landed = true; m.sunk = 0.03 + 0.08 * dice(); const far = m.at.distanceTo(this.eye), p = V(m.at.x + Math.cos(m.fallTo) * 0.8, 0.06, m.at.z - Math.sin(m.fallTo) * 0.8); if (far < 14) { this.mess.dust.burst(p, V(0, 0.4, 0), far < 6 ? 4 : 2, 0.26, 1.1); this.say('land', 0.5 * this.near(far)); } } } }
  /** Nobody stands inside anybody else. */
  apart(dt) {
    const men = this.men, cell = new Map(), key = (x, z) => (Math.floor(x / 1.4) + 60) * 200 + Math.floor(z / 1.4) + 60; for (const m of men) if (m.on && !m.dead) { const k = key(m.at.x, m.at.z); if (!cell.has(k)) cell.set(k, []); cell.get(k).push(m); }
    for (const m of men) { if (!m.on || m.dead || m.home) continue; const cx = Math.floor(m.at.x / 1.4), cz = Math.floor(m.at.z / 1.4); for (let a = -1; a < 2; a++) for (let b = -1; b < 2; b++) for (const q of cell.get((cx + a + 60) * 200 + cz + b + 60) || []) { if (q === m || q.i + q.side * 1000 + q.type.charCodeAt(0) * 40 >= m.i + m.side * 1000 + m.type.charCodeAt(0) * 40) continue; const dx = m.at.x - q.at.x, dz = m.at.z - q.at.z, d = Math.hypot(dx, dz) || 0.01, r = (BUILD[m.type].R + BUILD[q.type].R) * (m.side === q.side ? 1.02 : 1.12); if (d < r) { const p = ((r - d) / d) * 0.5 * Math.min(1, dt * 14); m.at.x += dx * p; m.at.z += dz * p; q.at.x -= dx * p; q.at.z -= dz * p; } }
      for (const [c, r] of this.keepOut) { const dx = m.at.x - c.x, dz = m.at.z - c.z, d = Math.hypot(dx, dz) || 0.01; if (d < r) { const p = ((r - d) / d) * Math.min(1, dt * 9); m.at.x += dx * p; m.at.z += dz * p; } } }
  }
  fight(m, dt) {
    if (m.foe && (m.foe.dead || !m.foe.on)) m.foe = null; if (!m.foe && m.busy <= 0) { let best = null, far = 1e9; for (const q of this.men) { if (q.side === m.side || q.dead || !q.on) continue; const d = Math.hypot(q.at.x - m.at.x, (q.at.z - m.at.z) * 1.5) + (q.foe && q.foe !== m ? 1.6 : 0); if (d < far) { far = d; best = q; } } m.foe = best; if (best && !best.foe) best.foe = m; }
    const F = m.foe; if (!F) { if (m.clip !== 'idle' && m.t > m.sec && m.busy <= 0) m.play('idle', dice()); return [m.side * this.push > 0 && m.busy <= 0 ? 1.4 : 0, m.side > 0 ? 0 : Math.PI]; }
    const dx = F.at.x - m.at.x, dz = F.at.z - m.at.z, d = Math.hypot(dx, dz), face = Math.atan2(-dz, dx), need = Math.max(NEAR[m.type], NEAR[F.type]) * 0.88 + 0.06;
    if (d > need + 0.12 && m.busy <= 0) { if (d > 1.9 + need && m.clip !== 'run') m.play('run', dice()); else if (d <= 1.9 + need && m.clip !== 'idle' && m.t > m.sec) m.play('idle', dice()); return [Math.min(3.2, 0.9 + (d - need) * 1.7) * m.pace, face]; }
    if (m.busy > 0) return [0, face]; if (m.clip !== 'idle') m.play('idle', dice()); if (d < need - 0.35) return [-0.7, face]; if (m.wait > 0) return [0, face];
    const i = Math.floor(dice() * 4), c = moveBook(m.type).clips[`hit${i}`], up = this.fury[m.side]; m.play(`hit${i}`); m.busy = c.sec * 0.92; m.wait = c.sec * 0.92 + (0.1 + 0.45 * dice()) / up; const r = dice(), kill = r < 0.17 * up * (F.type === 'p' ? 1.25 : F.type === 'k' ? 0 : 0.7), hurt = !kill && r < 0.55; m.cue = [c.hit, () => this.land(m, F, kill, hurt)];
    if (!kill && !hurt && F.busy <= 0) { const at = Math.max(0.01, c.hit - 0.15); F.cue = F.cue || [at, () => { if (!F.dead && F.busy <= 0) { F.play('block'); F.busy = 0.5; } }]; } return [0, face];
  }
  land(m, F, kill, hurt) {
    if (F.dead || m.dead || !F.on) return; const d = V(F.at.x - m.at.x, 0, F.at.z - m.at.z); if (d.length() > 2.7) return; d.normalize(); const p = V(F.at.x, 0.85, F.at.z).addScaledVector(d, -0.3), far = p.distanceTo(this.eye), k = this.near(far), blunt = m.type === 'r' || m.type === 'b', M = this.mess;
    if (far < 11) { M.sparks.burst(p, V(-d.x * 0.3, 0.7, -d.z * 0.3), far < 6 ? 9 : 4, 3.4); if (kill || hurt) M.grit[F.side > 0 ? 'w' : 'b'].burst(p, d, far < 6 ? 4 : 2, 2.4, 0.03); if (far < 6) M.fx.hit(p, d, 0.42, 'steel', { ring: kill, lines: 3 }); }
    if (kill) { this.say(blunt ? 'crush' : 'cut', 0.6 * k); this.kill(F, d, m); } else if (hurt) { this.say(blunt ? 'crush' : 'stab', 0.45 * k); if (F.busy < 0.25) { F.play(dice() < 0.5 ? 'hurt0' : 'hurt1'); F.busy = 0.5; F.cue = null; F.at.addScaledVector(d, 0.12); } } else this.say(blunt ? 'clunk' : 'clang', 0.42 * k);
  }
  /** Everything to the graphics chip. */
  show(hide = null) {
    const m4 = this.m4 ||= new Matrix4(), q = this.q4 ||= new Quaternion(), e = this.e4 ||= new Euler(), s = this.s4 ||= V(), q2 = this.q5 ||= new Quaternion(), ax = this.a4 ||= V(), p = this.p4 ||= V(), o = this.o4 ||= V(); for (const P of this.pools) P.k = 0;
    for (const m of this.men) { if (!m.on || (hide && hide(m))) continue; const P = m.pool, i = P.k++, R = BUILD[m.type].R; e.set(m.roll || 0, m.yaw, m.lean || 0, 'YXZ'); q.setFromEuler(e); p.set(m.at.x, m.lift, m.at.z); if (m.tip) { const dx = Math.cos(m.fallTo), dz = -Math.sin(m.fallTo); ax.set(dz, 0, -dx).normalize(); q.premultiply(q2.setFromAxisAngle(ax, m.tip)); o.set(-dx * R, 0, -dz * R).applyAxisAngle(ax, m.tip); p.x += dx * R + o.x; p.z += dz * R + o.z; p.y += o.y - (m.sunk || 0) + 0.02; p.y += Math.max(0, (m.tip - 1.2) / 0.3) * 0.0; }
      P.body.setMatrixAt(i, m4.compose(p, q, s.setScalar(m.size))); P.clip.setXYZW(i, m.frame(), m.was, m.mix * m.mix * (3 - 2 * m.mix), 0); }
    for (const P of this.pools) { P.body.count = P.ink.count = P.k; P.body.visible = P.k > 0; P.ink.visible = P.k > 0 && !this.plain; if (P.k) { P.body.instanceMatrix.needsUpdate = true; P.clip.needsUpdate = true; } }
  }
  dispose() { for (const P of this.pools) { P.body.removeFromParent(); P.ink.removeFromParent(); P.g.dispose(); P.own.skin.dispose(); P.own.ink.dispose(); P.shade.dispose(); P.body.dispose(); } }
}

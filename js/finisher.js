// Checkmate, on the board it was given on. The flat board tips up into stone, the piece that gives mate goes for the king, and he breaks:
// every piece in its own ways, and one very rare way. Everything runs on one clock with its own dice, so a film can be wound back and is always the same.
import { Scene, PerspectiveCamera, InstancedMesh, Vector3, Vector4, Quaternion, Matrix4, Euler, Fog, Color, MeshLambertMaterial, NoToneMapping, SRGBColorSpace, PCFShadowMap } from '../vendor/three.js';
import { flesh, warrior, statue, quarry, BUILD } from './warriors.js';
import { Fighter } from './melee.js';
import { board, lamps, mist, Dust, Grit, Sparks, Smear, Rings, Kick, Beam, Eye, seed } from './arena.js';
import { Shards, shardsOf } from './breakage.js';
import { h } from './util.js';
import { sfx } from './sfx.js';

const SQ = 1.2, H = 1 / 60, V = (x = 0, y = 0, z = 0) => new Vector3(x, y, z), clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v)), mix = (a, b, u) => a + (b - a) * u, ease = (u) => u * u * (3 - 2 * u), UP = V(0, 1, 0);
const LIGHT = { w: '#ffdca6', b: '#ff6a2e' };

/** The ways to die, by the piece that does it. near = how far away he stands for the blow; lead = what comes before it: [seconds, what, how he takes it]. */
export const WAYS = {
  q1: { name: 'Three cuts', near: 1.5, lead: [[0, 'thrust', 'block', 1.5], [0.42, 'left', 'hurt', 1.5]], last: 'side', at: 0.95, speed: 1.1, spin: 1, cuts: 1 },
  q2: { name: 'Cross of blades', near: 1.5, lead: [[0, 'left', 'block', 1.5], [0.38, 'side', 'hurt', 1.6]], last: 'over', at: 0.85, speed: 1.0, cuts: 1 },
  q3: { name: 'The crown first', near: 1.55, lead: [[0, 'thrust', 'slip', 1.4]], last: 'side', at: 0.55, speed: 0.85, spin: 2, cuts: 1 },
  r1: { name: 'Hammerfall', near: 1.62, lead: [], last: 'end', at: 0.05, speed: 1.25, quake: 1 },
  r2: { name: 'The gate swings', near: 1.65, lead: [[0, 'bash', 'block', 1.7]], last: 'side', at: 0.75, speed: 1.15, quake: 1 },
  b1: { name: 'Light from within', near: 2.0, lead: [], last: 'cast', at: 0.15, speed: 0.95, beam: 1, core: 1 },
  b2: { name: 'Hourglass', near: 1.7, lead: [[0, 'side', 'block', 1.4]], last: 'cast', at: 0.75, speed: 0.95, pillar: 1, core: 0.8 },
  n1: { name: 'The lance', near: 1.95, lead: [], last: 'thrust', at: 0.35, speed: 0.95, charge: 1.5 },
  n2: { name: 'Ridden down', near: 1.3, lead: [], last: 'over', at: 0.2, speed: 0.95, leap: 1.15, charge: 1.2, quake: 1 },
  p1: { name: 'Timber', near: 1.35, lead: [[0, 'bash', 'block', 1.4]], last: 'poke', at: 0.55, speed: 0.9 },
  p2: { name: 'Split like a log', near: 1.35, lead: [[0, 'bash', 'hurt', 1.4], [0.42, 'side', 'block', 1.3]], last: 'over', at: 0.95, speed: 0.9, hop: 0.35, cuts: 1 },
  x1: { name: 'The long night', near: 1.7, lead: [[0, 'thrust', 'block', 1.4]], last: 'end', at: 0.6, speed: 1.0, pillar: 1, core: 1.5, rare: 1 },
};
const turn = {}; // which way was used last, so that they take turns
/** Which one now? rare: he earned the special one. */
export function wayFor(type, rare = false) { if (rare) return 'x1'; const all = Object.keys(WAYS).filter((k) => k[0] === type), last = turn[type] ?? Math.floor(Math.random() * all.length); turn[type] = (last + 1) % all.length; return all[turn[type]]; }
export const loadWay = (id) => Promise.all([quarry(), shardsOf(id)]);

const blocks = (p, E, T) => { const lx = T.x - E.x, lz = T.z - E.z, L = Math.hypot(lx, lz), x = p.x - E.x, z = p.z - E.z, a = (x * lx + z * lz) / L; return a > -0.8 && a < L - 0.45 && Math.abs(x * lz - z * lx) / L < 0.95; };
const kits = new WeakMap(); // what every film on this renderer shares
class Film {
  constructor(r, o, id, cut) {
    this.r = r; this.o = o; this.id = id; this.way = WAYS[id]; this.cut = cut; this.quiet = false; r.toneMapping = NoToneMapping; r.outputColorSpace = SRGBColorSpace; r.shadowMap.enabled = true; r.shadowMap.type = PCFShadowMap; if (!kits.has(r)) kits.set(r, new Eye(r)); this.eye = kits.get(r); this.shakeOn = o.shake !== false; this.start();
  }
  /** Everything in place, at second zero. */
  start() {
    seed(9871); const o = this.o, s = this.scene = new Scene(), kc = o.king.color, ac = o.from.color, at = (q) => V((q.x - 3.5) * SQ, 0, (q.y - 3.5) * SQ); this.T = this.real = 0; this.film = 0; this.over = 0; this.cues = []; this.done = []; this.slow = 1; this.hidden = new Map(); this.shots = []; this.sil = 0;
    s.fog = new Fog('#33373d', 9, 24); this.sky = mist(); this.lamps = lamps({ reach: 5.2, map: 1536 }); this.floor = board({ light: o.light, dark: o.dark, sq: SQ }); s.add(this.sky, this.lamps, this.floor); this.cam = new PerspectiveCamera(30, 1, 0.1, 90);
    this.K = at(o.king); this.A0 = at(o.from); const d = this.d = this.K.clone().sub(this.A0).setY(0), far = d.length(); d.normalize(); const near = this.way.near; this.A = this.K.clone().addScaledVector(d, -near); this.s = V(-d.z, 0, d.x); this.yaw = Math.atan2(-d.z, d.x);
    this.f = { w: flesh('w'), b: flesh('b') }; this.fk = flesh(kc); const kw = this.kw = warrior('k', this.fk), aw = warrior(o.from.type, this.f[ac]); s.add(kw.root, aw.root); this.king = new Fighter(kw, { x: this.K.x, z: this.K.z, yaw: this.yaw + Math.PI, seed: 1 }); this.att = new Fighter(aw, { x: this.A0.x, z: this.A0.z, yaw: this.yaw, seed: 3 }); this.king.foe = this.att; this.att.foe = this.king; this.near = Math.max(near, BUILD[o.from.type].R + BUILD.k.R + 0.2);
    this.sh = new Shards(this.cut, this.fk); this.sh.root.visible = false; s.add(this.sh.root); this.breakAt = null;
    this.dust = new Dust(110); this.grit = new Grit(new MeshLambertMaterial({ color: kc === 'w' ? '#b9af9b' : '#30333a' }), 150); this.sparks = new Sparks(90, kc === 'w' ? '#ffc070' : '#ff8a45'); this.rings = new Rings(5); this.smear = new Smear(ac === 'w' ? '#efe4cd' : '#8b919d'); this.beam = new Beam(LIGHT[ac]); this.pillar = new Beam(this.way.rare ? '#cfe0ff' : LIGHT[ac]); this.kick = new Kick(); for (const q of [this.dust, this.grit, this.sparks, this.rings, this.smear, this.beam, this.pillar]) s.add(q.obj);
    this.army(o.pieces || []); this.side = this.better(); this.s.multiplyScalar(this.side); this.stage(far); this.tick(0);
  }
  /** Everybody else on the board: they watch, and they take it badly or well. */
  army(list) {
    this.ranks = []; const lift = (B) => { B.shR.quaternion.setFromEuler(new Euler(0, 0, 2.75)); B.elR.quaternion.setFromEuler(new Euler(0, 0, 0.12)); B.haR.quaternion.setFromEuler(new Euler(0, 0, -1.2)); B.head.quaternion.setFromEuler(new Euler(0, 0, 0.16)); B.chest.quaternion.setFromEuler(new Euler(0, 0, 0.08)); }, wait = (B) => { B.shR.quaternion.setFromEuler(new Euler(-0.2, 0, 0.25)); B.elR.quaternion.setFromEuler(new Euler(0, 0, 1.2)); B.shL.quaternion.setFromEuler(new Euler(0.15, 0, 0.3)); B.elL.quaternion.setFromEuler(new Euler(0, 0, 1.0)); B.haL.quaternion.setFromEuler(new Euler(0, 0, -1.3)); };
    for (const c of 'wb') for (const t of 'prnbqk') { const mine = list.filter((p) => p.color === c && p.type === t); if (!mine.length) continue; const pair = [['', wait], ['up', lift]].map(([tag, pose]) => { const m = new InstancedMesh(statue(t, { tag, pose }), this.f[c].skin, mine.length), k = new InstancedMesh(m.geometry, this.f[c].ink, mine.length); k.instanceMatrix = m.instanceMatrix; m.castShadow = m.receiveShadow = true; m.frustumCulled = k.frustumCulled = false; k.renderOrder = -1; this.scene.add(m, k); return m; });
      this.ranks.push({ pair, won: c !== this.o.king.color, men: mine.map((p) => { const x = (p.x - 3.5) * SQ, z = (p.y - 3.5) * SQ, to = Math.atan2(-(this.K.z - z), this.K.x - x); return { x, z, yaw: to, far: Math.hypot(this.K.x - x, this.K.z - z), sunk: 0, r: 0.5 }; }) }); }
  }
  men() { return this.ranks.flatMap((q) => q.men); }
  /** The side with the better view: where fewer of them stand in the way. */
  better() { const n = (k) => this.men().filter((m) => { const x = m.x - this.K.x, z = m.z - this.K.z, a = (x * this.s.x + z * this.s.z) * k, b = Math.abs(x * this.d.x + z * this.d.z); return a > 0.3 && a < 6 && b < 1.6 + a * 0.3; }).length; const a = n(1), b = n(-1); if (a !== b) return a < b ? 1 : -1; return this.K.z * this.s.z <= 0.01 ? 1 : -1; }
  at(t, f) { this.cues.push([t, f]); }
  say(name, k) { if (!this.quiet) sfx(name, k); }
  // ---------- the camera ----------
  size(w, t) { this.w = w; this.t = t; const c = this.cam; c.aspect = w / t; c.updateProjectionMatrix(); const p = Math.min(this.eye.level > 1 ? 1 : 1.75, window.devicePixelRatio || 1); this.r.setPixelRatio(p); this.r.setSize(w, t, false); this.eye.size(w, t); for (const f of [this.f.w, this.f.b, this.fk]) { f.res.value.set(w * p, t * p); f.px.value = clamp((t / 520) * p, 1.1, 3.6); } }
  /** How far back to see this much, at this angle. */
  back(wide, tall, fov) { const t = Math.tan((fov * Math.PI) / 360); return Math.max(wide / 2 / (t * this.cam.aspect), tall / 2 / t); }
  shot(t, o) { this.shots.push({ t, roll: 0, fov: 34, ...o }); this.shots.sort((a, b) => a.t - b.t); }
  /** Straight above, so that the stone board lies exactly on the flat one. */
  above() { const r = this.o.rect || { left: this.w * 0.05, top: this.t * 0.5 - this.w * 0.45, width: this.w * 0.9, height: this.w * 0.9 }, fov = 26, u = (SQ * 8) / r.width, D = (this.t * u) / 2 / Math.tan((fov * Math.PI) / 360), x = -(r.left + r.width / 2 - this.w / 2) * u, z = -(r.top + r.height / 2 - this.t / 2) * u; return { eye: V(x, D, z), look: V(x, 0, z), up: V(0, 0, -1), fov }; }
  view(dt) {
    const T = this.film; let i = 0; while (i < this.shots.length - 1 && this.shots[i + 1].t <= T) i++; const q = this.shots[i], c = this.cam, u = T - q.t; if (this.shotNow !== q) { this.shotNow = q; this.fresh = true; } let { eye, look } = q.at(u); let fov = typeof q.fov === 'function' ? q.fov(u) : q.fov, roll = typeof q.roll === 'function' ? q.roll(u) : q.roll, up = UP;
    if (q.from) { const a = this.above(), k = ease(clamp(u / q.from)); if (k < 1) { const L = a.look.clone().lerp(look, ease(clamp(k * 1.5))); c.position.copy(a.eye).lerp(eye, k); c.position.addScaledVector(this.d, -Math.sin(k * Math.PI) * 2.2); c.up.copy(a.up).lerp(UP, ease(clamp(k * 1.2))).normalize(); if (c.up.lengthSq() < 0.1) c.up.copy(UP); c.lookAt(L); fov = mix(a.fov, fov, k); up = null; } }
    if (up && this.orbit) { eye = eye.clone().sub(look).applyAxisAngle(UP, this.orbit).add(look); } if (up) { c.position.copy(eye); c.up.copy(UP); c.lookAt(look); if (roll) c.rotateZ((roll * Math.PI) / 180); } const dist = eye.distanceTo(look), f = this.shakeOn ? this.kick.apply(c, dt, dist, this.t || 700) : 1; c.fov = fov * f; if (c.position.y < 0.12) c.position.y = 0.12; const hi = clamp((c.position.y - 3) / 3); this.scene.fog.near = mix(dist + 0.9, 60, hi); this.scene.fog.far = mix(dist + 10, 140, hi); c.updateProjectionMatrix(); c.updateMatrixWorld(); this.eye.focus = q.focus ? q.focus(u) : dist; this.eye.open = q.open ?? 0.75;
  }
  /** Who stands between the camera and the fight goes down out of sight. */
  clear(dt) {
    const E = this.cam.position, F = this.K.clone().lerp(this.att.w.root.position, 0.4), l = F.clone().sub(E).setY(0), L = l.length(); l.normalize(); const high = E.y > 4.2; const m = new Matrix4(), q = new Quaternion(), e = new Euler(), one = V(1, 1, 1), t = this.breakAt === null ? -1 : this.film - this.breakAt;
    for (const R of this.ranks) { R.men.forEach((p, i) => { const x = p.x - E.x, z = p.z - E.z, a = x * l.x + z * l.z, off = Math.abs(x * l.z - z * l.x), gone = !high && ((a > -0.8 && a < L - 0.35 && off < 0.75 + 0.12 * Math.max(0, L - a)) || (this.ring && Math.min(p.far, Math.hypot(p.x - this.mid.x, p.z - this.mid.z)) < 1.95) || blocks(p, E, this.K) || blocks(p, E, this.att.w.root.position) || Math.hypot(x, z) < 1.4 || Math.hypot(p.x - this.att.w.root.position.x, p.z - this.att.w.root.position.z) < 0.85) ? 1 : 0; if (this.fresh) p.held = 0; if (gone) p.held = 1; p.sunk = this.fresh ? gone : p.sunk + clamp((p.held || 0) - p.sunk, -dt * 9, dt * 9);
        const w = t - 0.04 * p.far - (i % 3) * 0.05, br = Math.sin(this.film * 2 + p.far * 3); let lean = br * 0.008, y = 0, up = 0; if (R.won) { up = w > 0.55 ? 1 : 0; if (w > 0.35) { const k = clamp((w - 0.35) / 0.4); y = Math.sin(k * Math.PI) * 0.12; lean -= 0.05 * Math.sin(k * Math.PI); } if (up) { const k = (w - 0.55) % 0.9; lean += 0.03 * Math.sin((k / 0.9) * 6.28); } } else if (w > 0) { const k = Math.min(1, w / 0.12); lean += 0.24 * k * Math.exp(-w * 1.1) + 0.05 * k + 0.02 * Math.sin(w * 22) * Math.exp(-w * 3); }
        e.set(0, p.yaw, lean, 'YXZ'); q.setFromEuler(e); const o = V(p.x - Math.cos(p.yaw) * lean * 0.4, y - p.sunk * 2.6, p.z + Math.sin(p.yaw) * lean * 0.4); for (const j of [0, 1]) { if (j === up) m.compose(o, q, one); else m.makeScale(0, 0, 0); R.pair[j].setMatrixAt(i, m); } }); R.pair.forEach((p) => { p.instanceMatrix.needsUpdate = true; }); }
    this.fresh = false;
  }
  // ---------- the story of one mate ----------
  stage(far) {
    const W = this.way, d = this.d, s = this.s, K = this.K, F = this.floor.u, att = this.att, king = this.king, type = this.o.from.type, small = type === 'p' ? 0.75 : 1, A = K.clone().addScaledVector(d, -this.near), top = BUILD[type].top;
    F.king.value.set(K.x, K.z, 0, 0); F.lane.value.set(this.A0.x, this.A0.z, K.x, K.z); F.flat.value = 1;
    const go = 0.34, trip = clamp(0.35 + this.A0.distanceTo(A) * 0.13, 0.4, 0.95), charge = W.charge ? K.clone().addScaledVector(d, -this.near - W.charge) : A, there = go + trip, open = there + 0.12; this.path = { from: this.A0.clone(), to: charge, t0: go, t1: there, knight: type === 'n' };
    // 1 the board tips up and we look past him at the king. 2 low, up at the one who does it. 3 the blow, tilted. 4 the fall. 5 round what's left
    const h0 = 1.75 * (0.6 + 0.4 * small);
    this.shot(0, { from: 0.85, fov: 40, at: (u) => { const k = clamp((u - 0.5) / (there + 0.2)), back = this.back(1.9, 2.4, 40) * (1 - 0.12 * k); const P = att.w.root.position; return { eye: P.clone().addScaledVector(d, -back * 0.62).addScaledVector(s, 0.85).setY(h0 + 0.55), look: K.clone().setY(0.95).lerp(P.clone().setY(1.1), 0.25) }; }, focus: () => this.cam.position.distanceTo(K) });
    const hero = open + (W.lead.length ? 0 : 0.0); this.shot(hero, { fov: (u) => 44 - 3.2 * clamp(u / 1.6), at: (u) => { const P = att.w.root.position, b = this.back(1.7, top + 0.55, 44) * (1 - 0.08 * clamp(u / 1.4)); return { eye: P.clone().addScaledVector(d, b * 0.6).addScaledVector(s, b * 0.72).setY(0.32), look: P.clone().addScaledVector(d, 0.35).setY(top * 0.60) }; }, open: 0.9 });
    // what comes before the last blow
    let end = 0; W.lead.forEach(([t, kind, take, speed], i) => { const t0 = open + 0.1 + t; this.at(t0, () => { const hit = att.strike(kind, { speed, onHit: () => this.clash(kind, take) }); this.at(this.film + Math.max(0.01, hit - 0.1), () => { if (take === 'slip') king.slip(this.side); else if (take === 'block') king.block(); }); }); this.at(t0 + 0.16, () => this.say('whoosh', 0.6)); end = Math.max(end, t0 - open + 0.35); });
    const t1 = open + 0.12 + W.at; this.lastAt = t1; this.at(t1, () => {
      const hit = att.strike(W.last, { speed: W.speed, onHit: () => this.blow() }); this.hitT = this.film + hit; if (W.charge) this.path = { from: charge, to: A, t0: this.hitT - 0.34, t1: this.hitT, rush: true, leap: W.leap || 0.22, knight: !!W.leap }; if (W.hop) this.path = { from: A, to: A, t0: this.hitT - 0.3, t1: this.hitT, leap: W.hop, knight: true }; this.whirl = W.spin ? [this.hitT - 0.26 * W.spin, this.hitT, W.spin] : null;
      this.at(this.film + 0.05, () => { this.dust.burst(att.w.root.position.clone().addScaledVector(d, -0.3).setY(0.04), d.clone().multiplyScalar(-1), 7, 0.22, 0.8); });
      const b3 = this.back(Math.min(3.5, this.near + 1.45), 2.6, 36), mid = this.mid = K.clone().addScaledVector(d, -this.near * 0.44); this.at(this.hitT - 0.27, () => { this.ring = true; }); this.shot(this.hitT - 0.27, { fov: (u) => 36 - (u > 0.27 ? 4.5 * Math.exp(-(u - 0.27) * 5) : 0), roll: (u) => 10 * this.side * clamp((u - 0.1) / 0.17) * (1 - 0.5 * clamp((u - 0.5) / 0.6)), at: (u) => { const k = clamp(u / 1.2); return { eye: mid.clone().addScaledVector(s, b3 * (0.9 + 0.12 * k)).addScaledVector(d, -b3 * 0.22).setY(0.95 + 0.25 * k), look: mid.clone().addScaledVector(d, 0.05 + 0.3 * k).setY(1.02) }; }, focus: () => b3 * 0.95 });
      this.at(this.hitT - 0.045, () => this.say('slash', W.cuts ? 0.9 : 0.35));
    });
  }
  /** Steel on stone, on the way to the last one. */
  clash(kind, take) {
    const p = this.king.mid(0.5).addScaledVector(this.d, -0.32).add(V(0, 0.1, 0)), d = this.d; if (take === 'slip') { this.say('whoosh', 0.7); return; } this.att.hold = 0.07; if (take === 'hurt') { this.king.hurt(0.5, this.side); this.king.hold = 0.05; } this.kick.hit(d, 0.55); this.sparks.burst(p, V(-d.x * 0.4, 0.6, -d.z * 0.4), 14, 4); this.grit.burst(p, V(-d.x * 0.3, 0.5, -d.z * 0.3), 6, 2, 0.022); this.say(take === 'block' ? 'hit2' : 'hit1', 0.7);
  }
  /** The one that counts. */
  blow() {
    const W = this.way, d = this.d, K = this.king, p = K.mid(0.5).addScaledVector(d, -0.25), type = this.o.from.type, big = W.quake ? 1.35 : 1; this.eye.stark = 1; this.sil = 0.034; this.eye.fringe = 1; this.att.hold = 0.13; K.hold = 0.034; this.K1 = K.w.root.position.clone();
    this.kick.hit(d.clone().setY(W.last === 'end' || W.last === 'over' ? -0.6 : 0.1), 1.5 * big); this.say('boom', 1); this.say('crack', 0.9); if (!this.quiet && this.o.buzz !== false && navigator.vibrate) { try { navigator.vibrate([35, 40, 90]); } catch { /* not allowed */ } }
    this.at(this.film + 0.034, () => { K.hurt(1, 1); K.hold = 0; }); const u = this.fk.u; u.crackAt.value.set(W.last === 'poke' ? 0.35 : 0.15, W.last === 'poke' ? 0.25 : W.last === 'end' || W.last === 'over' ? 1.6 : 1.1, 0); this.crack = 0; this.core = W.core || 0.42; this.floor.u.laneK.value = 0; this.laneOff = true;
    const back = V(-d.x * 0.5, 0.8, -d.z * 0.5); this.sparks.burst(p, back, 34, 6); this.grit.burst(p, V(d.x * 0.7, 0.7, d.z * 0.7), 26, 3.4, 0.04); this.dust.burst(p, d, 9, 0.24, 1.5); if (W.beam) { const a = this.att.tip(1); this.beam.go(a, K.mid(0.5), 0.42, 0.9); this.say('choir', 0.5); } if (W.pillar) { this.pillar.go(this.K1.clone().addScaledVector(d, 0.15).setY(7), this.K1.clone().addScaledVector(d, 0.15).setY(0), W.rare ? 1.1 : 0.7, W.rare ? 1.8 : 1.3); this.say('choir', 0.5); }
    if (W.quake) { this.rings.go(this.K, 2.6, 0.6); this.dust.burst(this.K.clone().setY(0.05), V(0, 0.4, 0), 14, 0.32, 2.2); } this.ramp = [this.real, 0.55]; this.at(this.film + 0.034 + 8 / 60, () => this.shatter()); void type;
  }
  shatter() {
    const K = this.king.w; this.breakAt = this.film; this.king.gone = true; K.root.visible = false; this.sh.root.position.copy(K.root.position); this.sh.root.rotation.y = this.king.yaw; this.sh.root.visible = true; this.sh.at(0); this.hitN = 0; this.say('shatter', 0.9); const s = this.s, d = this.d, KP = this.K, long = this.cut.T / 30, heavy = this.cut.hits.find((q) => q[3] > 0.35), slam = heavy ? heavy[0] : 0.4, cutAt = this.film + clamp(slam - 0.16, 0.36, 1.15);
    this.grit.burst(KP.clone().setY(1), d.clone().setY(0.5), 22, 2.6, 0.035); this.sway = 0;
    const mid = V(), { S, T: N, pos } = this.cut; for (let i = 0; i < S; i++) mid.add(V(pos[((N - 1) * S + i) * 3], 0, pos[((N - 1) * S + i) * 3 + 2])); mid.multiplyScalar(8 / 32767 / S).applyAxisAngle(UP, this.king.yaw).add(K.root.position); const tall = this.cam.aspect < 0.8 ? 1 : 0, w4 = this.back(3.9, 2.9, 38), c4 = KP.clone().lerp(mid, 0.45).addScaledVector(d, -0.3); this.heap = mid; this.shot(cutAt, { fov: 38, open: 0.6, at: (u) => { const k = ease(clamp(u / 1.1)), a = 0.55 + 0.045 * Math.max(0, u - 0.5), b = w4 * (0.80 + 0.2 * k), x = Math.sin(a), y = Math.cos(a); return { eye: c4.clone().addScaledVector(d, b * x * 0.92).addScaledVector(s, b * y * 0.92).setY(1.25 + 1.35 * k), look: c4.clone().setY(mix(0.75, tall ? -0.12 : 0.35, k)).addScaledVector(d, -0.3 * k) }; } }); this.waitT = this.breakAt + Math.min(long, slam + 1.15) + 0.25;
    this.at(this.breakAt + 0.75, () => { this.att.cheer(); }); this.ends = long;
  }
  step(real) {
    // slow motion: as the blow lands time runs at a quarter, for half a second, and then it lets go
    let k = this.o.speed ?? 1; if (this.ramp) { const u = this.real - this.ramp[0]; k *= u < this.ramp[1] ? 0.25 : u < this.ramp[1] + 0.25 ? mix(0.25, 1, (u - this.ramp[1]) / 0.25) : 1; } this.real += real; this.tick(real * k, real);
  }
  tick(dt, real = dt) {
    this.film += dt; this.T = this.film; for (let i = 0; i < this.cues.length; i++) { const q = this.cues[i]; if (!q[2] && q[0] <= this.film) { q[2] = 1; q[1](); } } const T = this.film, F = this.floor.u;
    // the square he can't leave, and the lane the check came down
    F.flat.value = 1 - ease(clamp((T - 0.08) / 0.5)); const lit = clamp((T - 0.35) / 0.3) * (this.breakAt === null ? 1 : Math.max(0, 1 - (T - this.breakAt) / 0.8)); F.king.value.z = lit * (0.8 + 0.2 * Math.sin(T * 7)); F.king.value.w = lit * (0.5 + 0.5 * Math.sin(T * 7 - 1.4)); F.laneK.value = this.laneOff ? Math.max(0, F.laneK.value - dt * 4) : clamp((T - 0.4) / 0.3) * 0.9; this.sky.material.uniforms.t.value += dt;
    // he comes: heavy, on his own foot, never floating; only the horse leaves the ground
    const p = this.path, a = this.att; if (p) { const u = clamp((T - p.t0) / (p.t1 - p.t0)), hops = p.knight ? 1 : p.rush ? 1 : Math.max(1, Math.round(p.from.distanceTo(p.to) / (this.o.from.type === 'p' ? 0.6 : 1.3))), e = p.rush ? u * u * (1.6 - 0.6 * u) : ease(u); a.at.lerpVectors(p.from, p.to, e); const high = p.leap ?? (p.knight ? 0.85 : this.o.from.type === 'p' ? 0.12 : 0.045); a.lift = u > 0 && u < 1 ? Math.abs(Math.sin(u * hops * Math.PI)) * high : 0; const foot = Math.floor(u * hops); if (foot !== p.foot && u > 0) { p.foot = foot; if (foot > 0) { this.dust.burst(a.at.clone().setY(0.04), V(0, 0.2, 0), p.knight ? 9 : 4, 0.2, 1.1); this.say(p.knight ? 'slam' : 'knock2', p.knight ? 0.5 : 0.35); if (p.knight) { this.rings.go(a.at, 1.3); this.kick.hit(V(0, -1, 0), 0.5); } } } if (u > 0 && u < 1 && p.rush && Math.floor(T * 40) % 2 === 0) this.dust.puff(a.at.clone().setY(0.06), this.d.clone().multiplyScalar(-0.7).setY(0.3), 0.26, 0.8); }
    if (this.whirl) { const [t0, t1, n] = this.whirl, u = clamp((T - t0) / (t1 - t0)); a.spin = u < 1 ? this.side * -n * 6.2832 * u * u : 0; }
    const sub = 4; for (let i = 0; i < sub; i++) { a.step(dt / sub); if (!this.king.gone) this.king.step(dt / sub); const on = a.keys && a.hitAt && a.kt > a.hitAt - 0.11 && a.kt < a.hitAt + 0.13 && a.kind !== 'win' && a.kind !== 'cast'; if (on) this.smear.push(a.tip(0.25, a.left), a.tip(1, a.left)); this.smear.step(dt / sub); }
    const u = this.fk.u; u.time.value = this.f.w.u.time.value = this.f.b.u.time.value = T; if (this.crack !== undefined) { this.crack += dt * 7; u.crackR.value = this.crack; const t = this.breakAt === null ? 0 : T - this.breakAt; u.heat.value = this.core * 1.7 * (this.breakAt === null ? clamp(this.crack) : Math.exp(-t * (this.way.core ? 0.9 : 1.8))); this.floor.u.wet.value.set(this.K.x, this.K.z, 1.9 * (1 - Math.exp(-t * 7)), this.way.quake ? 1 : 0.6); }
    if (this.breakAt !== null) { const t = T - this.breakAt; this.sh.at(t); const H0 = this.cut.hits; while (this.hitN < H0.length && H0[this.hitN][0] <= t) { const [, x, z, m, crown] = H0[this.hitN++], P = V(x, 0.03, z).applyAxisAngle(UP, this.king.yaw).add(this.sh.root.position); P.y = 0.03; if (crown) { this.say('ring', clamp(m * 1.6, 0.25, 0.8)); this.sparks.burst(P, V(0, 1, 0), 5, 1.6); } else if (m > 0.3) { this.say(m > 0.6 ? 'slam' : 'topple', clamp(m, 0.3, 0.9)); this.rings.go(P, 0.9 + m); this.dust.burst(P, V(0, 0.4, 0), 6, 0.26, 1.4); this.kick.hit(V(0, -1, 0), clamp(m, 0.3, 1) * 0.9); this.grit.burst(P, V(0, 0.8, 0), 5, 1.8, 0.02); } else if (m > 0.09) { if (this.hitN % 3 === 0) this.say(`knock${1 + (this.hitN % 3)}`, clamp(m * 1.6, 0.12, 0.4)); this.dust.puff(P, V(0, 0.25, 0), 0.14 + m * 0.3, 0.9); if (m > 0.15) this.grit.burst(P, V(0, 0.7, 0), 2, 1.4, 0.014); } } if (this.way.core && t < 1.2 && Math.random() < 0.3) this.sparks.burst(this.K.clone().setY(0.3 + t), V(0, 1, 0), 1, 1.5); }
    this.sil -= real; if (this.sil < 0) this.eye.stark = 0; this.eye.fringe = Math.max(0, this.eye.fringe - real * 3.4); this.eye.white = this.sil < 0 && this.sil > -0.035 && this.ramp ? 0.22 : 0; this.view(real); this.clear(dt); this.beam.step(dt, this.cam); this.pillar.step(dt, this.cam); this.dust.step(dt, this.cam); this.sparks.step(dt, this.cam); this.grit.step(dt); this.rings.step(dt);
  }
  draw() { this.eye.draw(this.scene, this.cam); }
  /** Too slow? Then without the soft focus, and if that's not enough without the lens. */
  watch(ms) { if (this.real < 0.3) return; this.late = ms > 40 ? (this.late || 0) + 1 : Math.max(0, (this.late || 0) - 0.4); if (this.late > 9 && this.eye.level < 2) { this.late = 0; this.eye.level++; this.size(this.w, this.t); } }
  /** To any moment, backwards too: the same film, frame for frame. */
  seek(t) { const q = this.quiet; this.quiet = true; if (t < this.real) { this.clean(); this.eye.stark = this.eye.fringe = this.eye.white = 0; this.crack = this.ring = this.ramp = this.whirl = this.path = this.laneOff = undefined; this.kick = new Kick(); this.start(); this.size(this.w, this.t); } while (this.real < t - 1e-6) this.step(H); this.quiet = q; }
  clean() { this.scene.traverse((x) => { if (x.isInstancedMesh) x.dispose(); if (x.isSkinnedMesh && x.skeleton) x.skeleton.dispose(); }); for (const f of [this.f.w, this.f.b, this.fk]) f.dispose(); this.lamps.key.shadow.map?.dispose(); this.floor.geometry.dispose(); this.floor.material.dispose(); for (const q of [this.dust, this.grit, this.sparks, this.smear, this.beam, this.pillar]) { q.obj.geometry.dispose(); q.obj.material.dispose(); } }
  end() { this.clean(); seed(0); }
}
export { Film, H };

/** Checkmate over the whole screen. o = { type, king, from, pieces, light, dark, rect, info, onOver, rare, way, hand, tools }. Resolves done with 'next' or 'board'. */
export function finisher(r, o, id, cut) {
  const F = new Film(r, o, id, cut), cv = r.domElement; let finish, alive = true, last = 0, raf = 0, rest = 0; cv.className = 'mate-pic'; cv.setAttribute('aria-hidden', 'true');
  const go = h('button', { class: 'btn primary mate-next', attrs: { type: 'button' }, text: 'Next', on: { click: (e) => { e.stopPropagation(); leave('next'); } } });
  const words = h('div', { class: 'mate-words', attrs: { 'aria-live': 'polite' } }), end = h('div', { class: 'mate-end' }, words, go, h('button', { class: 'mate-back', attrs: { type: 'button' }, text: 'Look at the board', on: { click: (e) => { e.stopPropagation(); leave('board'); } } })); end.inert = true;
  const el = h('div', { class: 'mate-film stone', attrs: { role: 'dialog', 'aria-modal': 'true', 'aria-label': 'Checkmate' }, on: { click: () => show() } }, cv, h('div', { class: 'mate-shade' }), end);
  document.body.append(el); document.body.classList.add('has-mate'); const size = () => F.size(el.clientWidth, el.clientHeight); size(); window.addEventListener('resize', size); const back = () => { if (alive) { stop(); finish('board'); } }; window.addEventListener('hashchange', back); window.addEventListener('popstate', back);
  function show() { if (F.over || F.real < 0.4) return; if (F.breakAt === null) F.seek(skipTo(F)); F.over = F.real; end.inert = false; const say = o.info ? o.info() : {}; go.textContent = say.next || 'Next'; words.replaceChildren(h('strong', { text: 'Checkmate' }), h('span', { text: say.sub || 'Well done.' }), ...(F.way.rare ? [h('small', { class: 'mate-rare', text: 'A rare finish: The long night' })] : []), ...(say.lines || []).filter(Boolean).map((t) => h('small', { text: t }))); el.classList.add('over'); if (o.onOver) o.onOver(); setTimeout(() => go.focus({ preventScroll: true }), 50); }
  const tick = (t) => {
    if (!alive) return; raf = requestAnimationFrame(tick); if (document.hidden) { last = 0; return; } const calm = F.over && F.real - F.over > 6; if (calm && t - last < 32) return; // it only drifts now: save the battery
    const dt = last ? Math.min(0.1, (t - last) / 1000) : H; if (last) F.watch(t - last); last = t; rest += dt; let n = 0; while (rest >= H * 0.75 && n++ < 6) { F.step(H); rest -= H; } if (n) F.draw(); if (F.waitT && F.film >= F.waitT) show();
  };
  function stop() { if (!alive) return; alive = false; cancelAnimationFrame(raf); window.removeEventListener('resize', size); window.removeEventListener('hashchange', back); window.removeEventListener('popstate', back); document.body.classList.remove('has-mate'); el.remove(); F.end(); }
  function leave(how) { if (!alive) return; el.classList.add('out'); setTimeout(() => { stop(); finish(how); }, 260); }
  const done = new Promise((res) => { finish = res; }); if (!o.hand) raf = requestAnimationFrame(tick);
  return { done, el, F, show, stop() { stop(); finish('board'); } };
}
/** A tap skips to where he lies. */
function skipTo(F) { const q = F.quiet; F.quiet = true; let n = 0; while ((F.breakAt === null || F.film < F.breakAt + 1.6) && n++ < 900) F.step(H); F.quiet = q; return F.real; }

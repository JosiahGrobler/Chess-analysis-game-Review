// Two of them against each other, on and on: every piece fights in its own way. They don't take turns. A guard goes up before the blow is there,
// the answer starts while the other one is still hauling his weapon back, and between the blows they shift, stamp and look for an opening.
import { Vector3, MeshLambertMaterial, Group } from '../vendor/three.js';
import { flesh, warrior, BUILD } from './warriors.js';
import { Fighter, HEFT, BLOWS } from './melee.js';
import { Dust, Grit, Sparks, Smear, Rings, Beam, Flare, dice } from './arena.js';
import { Shards } from './breakage.js';
import { Wounds, Cleft } from './cleave.js';

const V = (x = 0, y = 0, z = 0) => new Vector3(x, y, z), clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v)), pick = (l) => l[Math.floor(dice() * l.length)], ease = (u) => u * u * (3 - 2 * u);
/** How close each of them wants to be. */
export const NEAR = { p: 1.34, n: 1.78, b: 1.75, r: 1.62, q: 1.52, k: 1.56 };
/** What they do, as phrases: [seconds after the last contact, blow, speed, extras]. feint = he pulls it after six frames; hop, leap = how high; charge = how far he comes from; spin = whole turns; beam = light from the staff. */
export const PHRASES = {
  p: [ // short legs, big heart: he stamps, hops into range and leads with the shield
    [[0, 'bash', 1.35, { hop: 0.2 }], [0.16, 'poke', 1.5]], [[0, 'poke', 1.9], [0.1, 'side', 1.2, { feint: 1 }], [0, 'over', 1.05, { hop: 0.34 }]], [[0, 'bash', 1.5, { hop: 0.16 }], [0.12, 'bash', 1.5], [0.1, 'side', 1.25]], [[0, 'rise', 1.2, { hop: 0.12 }], [0.2, 'bash', 1.35, { hop: 0.2 }]],
  ],
  r: [ // a wall that walks. You see it coming, and it still comes
    [[0, 'slam', 1.05, { quake: 1 }]], [[0, 'bash', 1.2], [0.24, 'side', 1.05, { quake: 0.5 }]], [[0, 'side', 1.05], [0.3, 'slam', 1.1, { quake: 1 }]], [[0, 'over', 1.1, { feint: 1 }], [0, 'side', 1.1, { quake: 0.4 }]],
  ],
  n: [ // he rears, he leaps, he comes from far away
    [[0, 'over', 1.05, { leap: 0.75, charge: 1.1 }]], [[0, 'thrust', 1.1, { charge: 1.5, leap: 0.2 }], [0.2, 'bash', 1.3]], [[0, 'thrust', 1.6], [0.12, 'side', 1.2, { feint: 1 }], [0, 'over', 1.1, { leap: 0.5, charge: 0.4 }]], [[0, 'side', 1.2], [0.2, 'thrust', 1.25, { hop: 0.2 }]],
  ],
  b: [ // he keeps his distance and lets the light do it
    [[0, 'cast', 1.05, { beam: 1 }]], [[0, 'side', 1.25], [0.2, 'cast', 1.15, { beam: 1 }]], [[0, 'thrust', 1.45], [0.12, 'rise', 1.15]], [[0, 'over', 1.2, { feint: 1 }], [0, 'thrust', 1.35], [0.2, 'cast', 1.2, { beam: 1 }]],
  ],
  q: [ // two blades and never the same cut twice; she turns right round inside a blow
    [[0, 'left', 1.45], [0.08, 'side', 1.4], [0.12, 'over', 1.2]], [[0, 'thrust', 1.7], [0.08, 'left', 1.35, { feint: 1 }], [0, 'side', 1.1, { spin: 1 }]], [[0, 'side', 1.4], [0.06, 'left', 1.4], [0.1, 'side', 1.05, { spin: 2 }]], [[0, 'left', 1.5], [0.06, 'rise', 1.3], [0.12, 'left', 1.3], [0.1, 'thrust', 1.3]],
  ],
  k: [ // two hands on a long blade: wide cleaves with everything behind them
    [[0, 'side', 1.15], [0.18, 'rise', 1.15]], [[0, 'over', 1.05, { quake: 0.6 }]], [[0, 'thrust', 1.4], [0.12, 'over', 1.1, { feint: 1 }], [0, 'side', 1.05]], [[0, 'rise', 1.2], [0.18, 'over', 1.1, { quake: 0.6 }]],
  ],
};
const COUNTER = { p: ['bash', 1.6, { hop: 0.12 }], r: ['bash', 1.35, {}], n: ['thrust', 1.5, {}], b: ['thrust', 1.5, {}], q: ['left', 1.6, {}], k: ['rise', 1.35, {}] };
const LAST = { p: ['over', 0.95, { hop: 0.42 }], r: ['slam', 1.1, { quake: 1.3 }], n: ['over', 1.0, { leap: 1.05, charge: 1.2, quake: 0.8 }], b: ['cast', 1, { beam: 1.6 }], q: ['side', 1.0, { spin: 2 }], k: ['over', 0.95, { quake: 1 }] };
/** What it sounds like in the air, and how early that has to start for the fastest moment to fall on the blow. */
const AIR = { p: ['blade', 0.12], q: ['blade', 0.12], k: ['long', 0.14], n: ['lance', 0.1], b: ['staff', 0.12], r: ['heavy', 0.16] };
/** What it does when it lands: [on stone, on a guard]. A blade cuts, a point goes in, a hammer crushes, a shield shoves. */
export function lands(type, kind) { if (kind === 'cast') return ['bolt', 'bolt']; if (kind === 'bash') return ['bash', 'clunk']; if (type === 'r') return ['crush', 'clunk']; if (kind === 'thrust' || kind === 'poke') return type === 'b' ? ['bash', 'clunk'] : ['stab', 'clang']; return type === 'b' || type === 'n' ? ['crush', 'clunk'] : ['cut', 'clang']; }
export const swish = (type, kind) => (kind === 'cast' ? null : kind === 'bash' ? ['staff', 0.12] : AIR[type]);
export const BLADE = { p: 1, q: 1, k: 1 }; // these cut a man apart. The others fill him with fire or lightning until he bursts
export const FIRE = { lava: { volt: 0, tint: '#ff7a26', build: 1.12 }, volt: { volt: 1, tint: '#9db8ff', build: 0.98 } };

/** Everything that flies about, shared by all who fight in one scene. tone: a land's own stone. */
export class Mess {
  constructor(scene, { say = () => {}, kick = null, small = false, tone = null } = {}) {
    this.scene = scene; this.say = say; this.kick = kick; this.dust = new Dust(small ? 40 : 70); this.grit = { w: new Grit(new MeshLambertMaterial({ color: '#b9af9b' }), small ? 50 : 90), b: new Grit(new MeshLambertMaterial({ color: tone ? tone.hi.clone().multiplyScalar(1.4) : '#363a42' }), small ? 50 : 90) }; this.sparks = new Sparks(small ? 50 : 90, '#ffbd72'); this.rings = new Rings(small ? 3 : 5); this.arcs = new Sparks(small ? 30 : 60, '#a9c2ff'); this.flare = new Flare(small ? 2 : 4); this.beams = [new Beam('#ffdca6'), new Beam(tone ? tone.hot : '#ff7a38')]; this.all = [this.arcs, this.flare, this.dust, this.grit.w, this.grit.b, this.sparks, this.rings, ...this.beams]; for (const q of this.all) scene.add(q.obj);
  }
  step(dt, cam) { this.dust.step(dt, cam); this.sparks.step(dt, cam); this.arcs.step(dt, cam); this.flare.step(dt, cam); this.grit.w.step(dt); this.grit.b.step(dt); this.rings.step(dt); for (const b of this.beams) b.step(dt, cam); }
  dispose() { for (const q of this.flare.l) { q.m.geometry.dispose(); q.m.material.dispose(); } for (const q of [this.dust, this.grit.w, this.grit.b, this.sparks, this.arcs, ...this.beams]) { q.obj.geometry.dispose(); q.obj.material.dispose(); if (q.obj.dispose) q.obj.dispose(); } }
}

/** One man in a duel, with whatever he needs around him. */
class Man {
  constructor(duel, side, type, at, { fine = true, wear = null } = {}) {
    this.duel = duel; this.side = side; this.type = type; const mats = this.mats = duel.mats[side].own(); this.w = warrior(type, mats, { fine }); this.wounds = new Wounds(this.w, mats.u); mats.u.veinTop.value = BUILD[type].top; this.cleft = new Cleft(this.w, mats, { n: duel.loud > 0.8 ? 5 : 3 }); duel.root.add(this.cleft.root); this.was = null; if (wear) for (const [bone, o] of wear(type)) this.w.bones[bone].add(o); duel.root.add(this.w.root); this.f = new Fighter(this.w, { x: at.x, z: at.z, yaw: side > 0 ? 0 : Math.PI, seed: dice() * 9 }); this.smear = new Smear(side > 0 ? '#efe4cd' : '#8f96a3', 48); duel.root.add(this.smear.obj); this.walk = 0; this.speed = 0;
  }
  busy() { const f = this.f; return f.keys && f.kind !== 'block' && f.kind !== 'win'; }
  /** Still on the way to hitting somebody? */
  /** The way his weapon lies and the way it moves. */
  edge() { const f = this.f, b = f.tip(1, f.left), a = f.tip(0.15, f.left), w = this.was || a, v = b.clone().sub(w); return { along: b.clone().sub(a).normalize(), dir: v.lengthSq() > 1e-6 ? v.normalize() : V(0, -1, 0), at: f.tip(0.66, f.left) }; }
  swinging() { const f = this.f; return !!(f.keys && f.onHit && f.kt < f.hitAt); }
  gone() { if (this.left) return; this.cleft.dispose(); this.mats.dispose(); this.w.root.removeFromParent(); this.w.body.skeleton.dispose(); this.smear.obj.removeFromParent(); this.smear.obj.geometry.dispose(); this.smear.obj.material.dispose(); }
}

/** o: { a, b: types; mats: { 1: flesh, '-1': flesh }; mess, at: where, loud 0..1, fine, shards: { p: …, }, wear } */
export class Duel {
  constructor(scene, o) {
    this.o = o; this.root = new Group(); scene.add(this.root); this.mats = o.mats; this.mess = o.mess; this.c = o.at.clone(); this.angle = o.angle || 0; this.loud = o.loud ?? 1; this.T = 0; this.cues = []; this.next = o.wait ?? 0.3; this.turn = dice() < 0.5 ? 1 : -1; this.men = {}; this.flow = 0; this.remains = []; this.won = 0; this.calm = false; this.enter(1, o.a, o.gap); this.enter(-1, o.b, o.gap);
  }
  say(n, k) { if (this.loud > 0.05) this.mess.say(n, k * this.loud); }
  axis() { return V(Math.cos(this.angle), 0, Math.sin(this.angle)); }
  /** Somebody new steps in for this side. */
  enter(side, type, from = 0) { const x = this.axis(), at = this.c.clone().addScaledVector(x, -side * ((from || 0) + 0.85)), m = this.men[side] = new Man(this, side, type, at, { fine: this.o.fine !== false, wear: this.o.wear && side < 0 ? this.o.wear : null }), foe = this.men[-side]; if (foe) { m.f.foe = foe.f; foe.f.foe = m.f; } this.won = 0; return m; }
  at(t, f) { this.cues.push([this.T + t, f]); }
  gap() { const a = this.men[1], b = this.men[-1]; return Math.max(NEAR[a.type], NEAR[b.type], BUILD[a.type].R + BUILD[b.type].R + 0.3); }
  dir(side) { const d = this.men[-side].w.root.position.clone().sub(this.men[side].w.root.position).setY(0); return d.lengthSq() < 0.01 ? this.axis().multiplyScalar(side) : d.normalize(); }

  // ---------- one blow ----------
  /** reply: block, slip, hurt or fall. then(): at the moment of contact. */
  blow(side, kind, speed, x, reply, then) {
    const A = this.men[side], D = this.men[-side], a = A.f, d = D.f, dir = this.dir(side); if (A.dead || D.dead) return;
    if (x.charge) { const n = this.gap(), to = d.w.root.position.clone().addScaledVector(dir, -n), from = d.w.root.position.clone().addScaledVector(dir, -n - x.charge); A.path = { from: a.at.clone(), to: from, t0: this.T, t1: this.T + 0.3 * a.heft, up: 0.16 }; a.yaw = Math.atan2(-dir.z, dir.x); this.at(0.3 * a.heft, () => this.swing(side, kind, speed, x, reply, then, { from, to })); return; }
    this.swing(side, kind, speed, x, reply, then);
  }
  swing(side, kind, speed, x, reply, then, run = null) {
    const A = this.men[side], D = this.men[-side], a = A.f, d = D.f; if (A.dead || D.dead || !d) return; const hit = a.strike(kind, { speed, onHit: () => this.contact(side, kind, x, reply, then) }), up = x.leap || x.hop || 0;
    if (run) A.path = { ...run, t0: this.T + Math.max(0, hit - 0.36), t1: this.T + hit, up: up || 0.1, rush: true }; else if (up) A.path = { from: a.at.clone(), to: a.at.clone(), t0: this.T + Math.max(0, hit - 0.3), t1: this.T + hit, up }; if (x.spin) A.whirl = [this.T + Math.max(0.02, hit - 0.27 * x.spin), this.T + hit, x.spin];
    if (HEFT[A.type] > 1.2 || up > 0.3) this.at(0.05, () => this.mess.dust.burst(a.at.clone().setY(0.04), this.dir(side).multiplyScalar(-1), 2, 0.16, 0.7)); const air = swish(A.type, kind); if (air) this.at(Math.max(0, hit - air[1]), () => { if (!A.dead) this.say(air[0], 0.34 + 0.22 * (HEFT[A.type] - 0.7) + (reply === 'fall' ? 0.15 : 0)); });
    // he sees it coming: the guard is up before the blow is there
    if (!D.swinging()) this.at(Math.max(0, hit - (reply === 'block' ? 0.17 : 0.1)), () => { if (D.dead || D.swinging()) return; if (reply === 'block') d.block(); else if (reply === 'slip') d.slip(dice() < 0.5 ? 1 : -1); });
  }
  contact(side, kind, x, reply, then) {
    const A = this.men[side], D = this.men[-side], a = A.f, d = D.f, dir = this.dir(side), M = this.mess, p = d.mid(0.5).addScaledVector(dir, -0.3).add(V(0, 0.08, 0)), heavy = clamp((HEFT[A.type] - 0.6) * 1.1, 0.25, 1), main = this.loud > 0.8, gc = D.side > 0 ? 'w' : 'b', [open, shut] = lands(A.type, kind), cuts = BLADE[A.type] && open === 'cut';
    if (x.beam) { M.beams[side > 0 ? 0 : 1].go(a.tip(1), d.mid(0.5), 0.3 * x.beam, 0.5); M.arcs.burst(p, V(0, 0.6, 0), 10, 3.5); }
    if (x.quake) { const q = kind === 'slam' ? a.tip(1).setY(0.03) : d.at.clone().setY(0.03); M.rings.go(q, 1.2 + x.quake); M.dust.burst(q, V(0, 0.4, 0), Math.round(4 * x.quake), 0.2, 1.4); M.grit[gc].burst(q, V(0, 1, 0), 5, 2, 0.03); if (main && M.kick) M.kick.hit(V(0, -1, 0), 0.7 * x.quake); this.say('land', 0.5 * x.quake); }
    if (reply === 'slip' && kind !== 'cast') { a.hold = 0; } else if (reply === 'block') { a.hold = 0.045 + 0.05 * heavy; d.hold = 0.03 + 0.03 * heavy; M.sparks.burst(p, V(-dir.x * 0.4, 0.7, -dir.z * 0.4), main ? 14 : 6, 3.6); M.grit[gc].burst(p, V(-dir.x * 0.2, 0.5, -dir.z * 0.2), 2, 1.8, 0.018); this.say(shut, 0.5 + 0.3 * heavy); if (main && M.kick) M.kick.hit(dir, 0.35 + 0.4 * heavy); if (kind !== 'cast' && kind !== 'bash') this.at(0.05, () => { if (!A.dead && A.f.kind === kind) A.f.bounce(); }); }
    else if (reply === 'hurt') { a.hold = 0.05 + 0.05 * heavy; const s = dice() < 0.5 ? 1 : -1; d.hurt(0.45 + 0.5 * heavy, s); d.hold = 0.034 + 0.03 * heavy; M.sparks.burst(p, V(dir.x * 0.3, 0.7, dir.z * 0.3), main ? 12 : 6, 3.4); M.grit[gc].burst(p, V(dir.x * 0.6, 0.6, dir.z * 0.6), main ? 8 : 4, 2.6, 0.042); M.dust.burst(p, dir, main ? 2 : 1, 0.15, 1.2); if (main) M.flare.go(p, kind === 'cast' ? '#9db8ff' : '#ffb066', 0.2 + 0.16 * heavy, 0.15, 1); this.say(open, 0.7 + 0.28 * heavy); if (main) this.at(0.16, () => this.say('bits', 0.2)); if (cuts && D.wounds.list.length < 2) { const e = A.edge(); D.wounds.add(e.at.clone().lerp(p, 0.5).setY(e.at.y), e.along, e.dir, { reach: 0.42, fall: this.tilt(dir, D) }); } else if (!cuts) { const u = D.mats.u; u.crackAt.value.copy(p).sub(D.w.root.position).applyAxisAngle(V(0, 1, 0), -D.f.yaw); u.crackR.value = Math.max(u.crackR.value, 0.16 + 0.16 * heavy); } if (main && M.kick) M.kick.hit(dir, 0.6 + 0.6 * heavy); }
    if (then) then();
  }

  /** Which way he'll slide off this cut: always away from the blow, one to the left, the next to the right. */
  tilt(d, D) { const s = (D.leans = -(D.leans || (dice() < 0.5 ? 1 : -1))); return d.clone().setY(0).normalize().addScaledVector(V(-d.z, 0, d.x), 0.55 * s); }

  // ---------- a whole passage ----------
  passage(side, phrase, last, depth = 0) {
    let i = 0; const go = () => { const A = this.men[side], D = this.men[-side]; if (A.dead || D.dead || this.won) return; const [, kind, speed, x = {}] = phrase[i], end = i === phrase.length - 1, nx = phrase[i + 1];
      if (x.feint) { A.f.strike(kind, { speed: speed * 1.15 }); const t = 0.16 * A.f.heft + 0.1; this.at(t * 0.7, () => { if (!D.dead && !D.swinging()) D.f.block(); }); i++; this.at(t, go); return; } // he falls for it, and the real one comes from the other side
      const r = end ? last : dice() < 0.52 ? 'block' : dice() < 0.6 ? 'hurt' : 'slip'; this.blow(side, kind, speed, x, r, () => { i++; if (!end) { this.at(nx[0] + 0.04, go); return; }
        if (r !== 'hurt' && depth < 2 && dice() < 0.62) { const [k, s, e] = COUNTER[this.men[-side].type]; this.at(0.07 + 0.08 * dice(), () => this.passage(-side, [[0, k, s, e]], dice() < 0.5 ? 'hurt' : 'block', depth + 1)); } else this.next = this.T + 0.35 + 0.55 * dice(); }); };
    this.next = Infinity; go();
  }
  /** Loses by this blow. A blade: the cut runs round him, a breath, and he slides apart along it. Anything else: fire or lightning climbs in him from the foot to the crown, he shakes, and he bursts. on.hit() at the contact, on.break() when he comes apart. */
  finish(side, on = {}) {
    if (this.won) return; this.won = side; this.cues = []; this.next = Infinity; const A = this.men[side], D = this.men[-side]; D.f.onHit = null; const [k, s, x] = LAST[A.type], blade = BLADE[A.type], main = this.loud > 0.8, M = this.mess, cheer = () => this.at(0.45, () => { if (!A.dead) A.f.cheer(); });
    this.blow(side, k, s, x, 'fall', () => { const d = this.dir(side), p = D.f.mid(0.5).addScaledVector(d, -0.25), c = D.side > 0 ? 'w' : 'b'; A.f.hold = 0.1; if (M.kick && main) M.kick.hit(d.clone().setY(0.1), 1.5); M.sparks.burst(p, V(-d.x * 0.5, 0.8, -d.z * 0.5), 22, 5.5); M.flare.go(p, blade ? '#ffc58a' : A.type === 'b' ? '#9db8ff' : '#ff9a4a', main ? 0.6 : 0.35, 0.2, 1); this.say(lands(A.type, k)[0], 1); if (on.hit) on.hit(p);
      if (blade) { const e = A.edge(), W = D.wounds; W.add(e.at.clone().lerp(p, 0.5).setY(e.at.y), e.along, e.dir, {  reach: 0.6, fall: this.tilt(d, D) }); if (W.list.length < 2) W.add(p, V(0, 0, 1).applyAxisAngle(V(0, 1, 0), D.f.yaw), V(d.x, -0.5, d.z), { high: W.list[0].mid > 0.55 * BUILD[D.type].top ? 0.42 : 0.7, reach: 0.4, fall: this.tilt(d, D) });
        M.grit[c].burst(p, V(d.x * 0.7, 0.7, d.z * 0.7), 8, 3, 0.045); W.settle(); D.f.hold = 0.3; D.parting = this.T; this.at(0.24, () => { this.break(-side, d, 1); if (on.break) on.break(); cheer(); }); }
      else { const F = FIRE[A.type === 'b' ? 'volt' : A.type === 'n' && dice() < 0.5 ? 'volt' : 'lava']; D.f.hold = 0.034; M.grit[c].burst(p, V(d.x * 0.7, 0.7, d.z * 0.7), 10, 3, 0.045); this.at(0.034, () => D.f.hurt(0.8, 1)); this.at(0.2, () => { D.f.seize(); D.fire = { ...F, t0: this.T }; this.say(F.volt ? 'volt' : 'lava', 0.9); }); this.at(0.2 + F.build + 0.09, () => { if (M.kick && main) M.kick.tremor = 0; this.break(-side, d, 1.5, F); if (on.break) on.break(); cheer(); }); } });
  }
  /** What climbs in him, picture by picture. */
  burn(m, dt) {
    const F = m.fire, u = m.mats.u, k = clamp((this.T - F.t0) / F.build), up = F.volt ? k * 0.72 + 0.28 * Math.floor(k * 6) / 6 : k ** 1.5, main = this.loud > 0.8, M = this.mess; u.volt.value = F.volt; u.vein.value = up * 1.12; u.veinK.value = clamp(k * 5) * (0.75 + 0.55 * k * k) * (k >= 1 ? 1.7 : 1); m.f.tremble = 0.12 + 0.88 * k ** 3; if (M.kick && main) M.kick.tremor = k ** 2.4 * 0.9; u.flash.value = k >= 1 ? 1.4 : 0;
    const at = m.w.root.position; m.drip = (m.drip || 0) + dt * (main ? 1 : 0.4) * (10 + 40 * k); while (m.drip > 1) { m.drip -= 1; const top = BUILD[m.type].top, y = up * top, a = dice() * 6.28, p = V(at.x + Math.cos(a) * 0.2, y * (0.5 + 0.5 * dice()), at.z + Math.sin(a) * 0.2); if (F.volt) M.arcs.burst(p, V(Math.cos(a), 0.5, Math.sin(a)), 1, 3); else if (dice() < 0.5) M.sparks.burst(p, V(Math.cos(a) * 0.3, 1, Math.sin(a) * 0.3), 1, 1.8); if (k < 0.85) (F.volt ? M.arcs : M.sparks).draw(V(at.x, 0.3 + y * 0.6, at.z), 1, 0.95); }
  }
  break(side, dir, pow = 1.15, fire = null) {
    const D = this.men[side]; if (!D || D.dead) return; D.dead = true; const S = this.o.shards && this.o.shards[D.type], M = this.mess, c = side > 0 ? 'w' : 'b', at = D.w.root.position.clone(), main = this.loud > 0.8;
    if (!fire && D.wounds.list.length) { // along the cuts
      const C = D.cleft, n = {}; D.f.hold = 0; D.mats.u.gashHot.value = 0; C.go(D.wounds, dir, { push: 1 }); this.cap(D); this.say('split', 0.85); C.onSlide = (s) => { if (n[s.i]) return; n[s.i] = 1; this.say('slide', 0.5); M.grit[c].burst(s.mesh.position, V(s.run.x * 0.4, 0.2, s.run.z * 0.4), 3, 1.2, 0.022); }; C.onLand = (p, k, s) => { this.say('land', clamp(k * 0.55, 0.15, 0.9)); if (k > 0.35) { M.dust.burst(p, V(0, 0.3, 0), main ? 3 : 1, 0.2, 1.2); M.rings.go(p, 0.7 + s.size); M.grit[c].burst(p, V(0, 0.8, 0), 4, 1.8, 0.035); this.at(0.1, () => this.say('bits', 0.3)); if (M.kick && main) M.kick.hit(V(0, -1, 0), clamp(k, 0.2, 0.9)); } };
      D.left = true; D.w.body.castShadow = false; D.mats.u.heat.value = 0.8; this.remains.push({ s: C, t: 0, w: D }); D.smear.obj.visible = false; return; }
    this.say(fire ? 'burst' : 'split', fire ? 1 : 0.7); if (fire) { M.flare.go(at.clone().setY(BUILD[D.type].top * 0.52), fire.tint, main ? 1.75 : 1.1, 0.42, fire.volt); M.rings.go(at, 2.4, 0.55); (fire.volt ? M.arcs : M.sparks).burst(at.clone().setY(0.9), V(0, 0.7, 0), main ? 40 : 14, 7); if (M.kick && main) { M.kick.tremor = 0; M.kick.hit(V(0, 1, 0), 2.1); } }
    if (S) { const m = D.mats, s = new Shards(S, m, { least: 0.15 }); this.root.add(s.root); s.burst(D.w, dir, pow, fire ? 1 : 0); let n = 0, t0 = -1; s.onLand = (p, k) => { if (n++ > 16) return; if (k > 0.1) { if (n % 3 === 0) M.dust.puff(p.clone().setY(0.03), V(0, 0.25, 0), 0.14 + k * 0.3, 0.8); if (this.T - t0 > 0.07) { t0 = this.T; this.say(k > 0.25 ? 'land' : 'bits', clamp(k * 1.4, 0.12, 0.5)); } } }; m.u.vein.value = fire ? 2 : -1; this.remains.push({ s, t: 0, w: D, cool: fire }); D.left = true; }
    M.grit[c].burst(at.clone().setY(0.9), dir.clone().setY(0.5), fire ? 14 : 8, 3, 0.05); M.dust.burst(at.clone().setY(0.4), dir, 4, 0.26, 1.6); this.at(0.42, () => { M.dust.burst(at.clone().setY(0.05), V(0, 0.3, 0), 3, 0.24, 1.2); this.say('bits', 0.35); }); D.w.root.visible = false; D.cleft.root.visible = false; D.smear.obj.visible = false; if (!D.left) D.gone();
  }
  /** Whatever he wore goes with the part that wore it. */
  cap(D) { for (const b of Object.values(D.w.bones)) for (const o of [...b.children]) { if (!o.isMesh) continue; o.updateWorldMatrix(true, false); const p = V().setFromMatrixPosition(o.matrixWorld), P = D.cleft.crossed; let k = 0; P.forEach((c, i) => { if (c.n.dot(p) >= c.d) k |= 1 << i; }); let s = D.cleft.used[0]; for (const q of D.cleft.used) if (q.k === k) s = q; const M = o.matrixWorld.clone(); s.root.add(o); o.matrixAutoUpdate = false; o.matrix.copy(M); } }

  // ---------- every frame ----------
  step(dt) {
    this.T += dt; for (let i = 0; i < this.cues.length; i++) { const q = this.cues[i]; if (!q[2] && q[0] <= this.T) { q[2] = 1; q[1](); } } if (this.cues.length > 60) this.cues = this.cues.filter((q) => !q[2]);
    const L = this.men[1], R = this.men[-1], both = !L.dead && !R.dead; if (both && !this.won && !this.calm && this.T > this.next && !L.busy() && !R.busy() && L.f.at.distanceTo(R.f.at) < this.gap() + 0.55) { const s = this.turn; this.turn = dice() < 0.68 ? -s : s; const r = dice(); this.passage(s, pick(PHRASES[this.men[s].type]), this.favour && this.favour !== s ? 'block' : r < 0.42 ? 'hurt' : r < 0.82 ? 'block' : 'slip'); }
    if (this.o.circle && both && !this.won) { const k = L.busy() || R.busy() ? 0.05 : 0.34; this.flow += (k * (Math.sin(this.T * 0.31 + 1) > -0.35 ? 1 : -1) - this.flow) * Math.min(1, dt * 1.6); this.angle += this.flow * dt; } else this.flow *= 1 - Math.min(1, dt * 3);
    const g = this.gap() + (this.spread || 0) * 2, th = this.angle + 0.13 * Math.sin(this.T * 0.23 + this.c.z * 3), ax = V(Math.cos(th), 0, Math.sin(th));
    for (const s of [1, -1]) { const m = this.men[s]; if (m.dead) { m.smear.step(dt); continue; } this.move(m, both || !this.won ? this.c.clone().addScaledVector(ax, -s * g / 2) : null, dt, both); }
    for (const q of this.remains) { q.t += dt; q.s.step(dt); if (q.w && !q.cool) q.w.mats.u.heat.value *= Math.exp(-dt * 2.6); if (q.cool) { const u = q.w.mats.u; u.veinK.value = 1.5 * Math.exp(-q.t * 1.5); u.flash.value *= Math.exp(-dt * 12); } if (q.t > 5) q.s.sink((q.t - 5) / 2); } this.remains = this.remains.filter((q) => { if (q.t < 7) return true; this.away(q); return false; });
    for (const s of [1, -1]) { const m = this.men[s]; if (m.dead) continue; if (m.cleft.warmed && m.cleft.seen) m.cleft.warm(false); if (m.fire) this.burn(m, dt); if (m.parting !== undefined) { const k = clamp((this.T - m.parting) / 0.2); m.wounds.open(k); m.mats.u.gashHot.value = 0.9 * (1 - k); } }
  }
  away(q) { q.s.root.removeFromParent(); q.s.dispose(); if (q.w) { q.w.left = false; q.w.gone(); } }
  /** Feet: one heavy step after another, never sliding; and the big leaps. */
  move(m, want, dt, both) {
    const f = m.f, p = m.path, T = this.T, x0 = f.at.x, z0 = f.at.z; f.lift = 0; if (m.fire || m.parting !== undefined) want = null; if (p && T >= p.t0) { const u = clamp((T - p.t0) / (p.t1 - p.t0)), e = p.rush ? u * u * (1.6 - 0.6 * u) : ease(u); f.at.lerpVectors(p.from, p.to, e); f.lift = Math.sin(u * Math.PI) * p.up; if (p.rush && u < 1 && dice() < dt * 24) this.mess.dust.puff(f.at.clone().setY(0.05), this.dir(m.side).multiplyScalar(-0.6).setY(0.3), 0.2, 0.7); if (u >= 1) { m.path = null; if (p.up > 0.15) { this.mess.dust.burst(f.at.clone().setY(0.04), V(0, 0.2, 0), p.up > 0.4 ? 9 : 4, 0.2, 1.2); if (p.up > 0.4) this.mess.rings.go(f.at, 1.2); this.say(p.up > 0.4 ? 'land' : 'knock2', 0.4); } } }
    else if (want && !p) { const d = want.clone().sub(f.at).setY(0), L = d.length(), free = !m.busy(), top = free ? (m.type === 'n' || m.type === 'q' ? 1.5 : m.type === 'r' ? 0.85 : 1.15) * (L > 1.2 ? 1.5 : 1) : 0.25, v = L < 0.05 ? 0 : Math.min(top, L * 4); m.speed += (v - m.speed) * Math.min(1, dt * 7); const st = 3.1 / HEFT[m.type] ** 0.6; if (m.speed > 0.08) { const was = Math.floor(m.walk); m.walk += dt * st * (0.55 + 0.45 * Math.min(1, m.speed)); const u = m.walk % 1, h = Math.sin(u * Math.PI); f.lift = h * (m.type === 'p' ? 0.1 : m.type === 'n' ? 0.09 : 0.045) * Math.min(1, m.speed * 1.6); if (Math.floor(m.walk) !== was && L > 0.12) { this.mess.dust.puff(f.at.clone().setY(0.04), V(0, 0.12, 0), 0.13 + 0.06 * HEFT[m.type], 0.7); if (this.loud > 0.8) this.say('knock2', 0.07 + 0.04 * HEFT[m.type]); } d.divideScalar(L || 1); f.at.addScaledVector(d, Math.min(L, m.speed * dt * (0.45 + 1.1 * h))); } }
    { const c = Math.cos(f.yaw), s = -Math.sin(f.yaw), vx = (f.at.x - x0) / Math.max(dt, 1e-4), vz = (f.at.z - z0) / Math.max(dt, 1e-4); f.go = vx * c + vz * s; f.goSide = -vx * s + vz * c; }
    if (m.whirl) { const [t0, t1, n] = m.whirl, u = clamp((T - t0) / (t1 - t0)); f.spin = u < 1 ? -n * 6.2832 * u * u : 0; if (u >= 1) m.whirl = null; }
    if (both) { const d = this.men[-m.side].f.at.clone().sub(f.at), y = Math.atan2(-d.z, d.x); let k = y - f.yaw; k = Math.atan2(Math.sin(k), Math.cos(k)); f.yaw += k * Math.min(1, dt * (m.busy() ? 2.5 : 7)); }
    const n = f.keys && f.hitAt && Math.abs(f.kt - f.hitAt) < 0.16 && this.loud > 0.8 ? 6 : 2; for (let i = 0; i < n; i++) { m.was = f.tip(1, f.left); f.step(dt / n); const on = f.keys && BLOWS[f.kind] && f.kind !== 'cast' && f.hitAt && f.kt > f.hitAt - 0.11 && f.kt < f.hitAt + 0.13; if (on) m.smear.push(f.tip(0.25, f.left), f.tip(1, f.left)); m.smear.step(dt / n); }
  }
  where() { const a = this.men[1], b = this.men[-1]; return a.dead ? b.f.at.clone() : b.dead ? a.f.at.clone() : a.w.root.position.clone().lerp(b.w.root.position, 0.5); }
  dispose() { for (const s of [1, -1]) if (!this.men[s].dead) this.men[s].gone(); for (const q of this.remains) this.away(q); this.root.removeFromParent(); }
}
export { flesh };

// The fall of the king: five short films, one for each kind of piece that gives the mate. It is always the king who breaks.
// Queen: one stroke, and he slides apart. Rook: crushed from the crown down. Bishop: light through the heart. Pawn: felled at the foot, like a tree.
// Knight: three cuts in the dark, and then a moment in which nothing happens. The look is in forge.js; tap to skip; it ends on what's left of him.
import { asleep } from './rest.js';
import { Scene, PerspectiveCamera, Mesh, Group, InstancedMesh, CylinderGeometry, ExtrudeGeometry, Shape, Vector2, Vector3, Vector4, Matrix4, Quaternion, Color, SpotLight, PointLight, DirectionalLight, HemisphereLight, FogExp2, ShaderMaterial, AdditiveBlending, DoubleSide, NoToneMapping } from '../vendor/three.js';
import { pieceGeometry, Body } from './solid.js';
import { TAU, rnd, clamp, mix, V, FIRE, SEEDS, studio, wounds, stone, heart, fracture, glue, rested, floor, dark, Specks, Sparks, Splinters, flame, soul, sword, Trail, Lens } from './forge.js';
import { h } from './util.js';
import { sfx } from './sfx.js';

const TALL = 1.32, KEY = 27, smooth = (u) => u * u * (3 - 2 * u), line = (u) => u, out3 = (u) => 1 - (1 - u) ** 3, out5 = (u) => 1 - (1 - u) ** 5, in2 = (u) => u * u, in3 = (u) => u ** 3;
const plane = (n, at) => { n.normalize(); return new Vector4(n.x, n.y, n.z, n.dot(at)); };

/** Let the phone prepare the light and the stone in the background: otherwise the first film would begin with a hitch. */
const kept = [];
function ready(r, c) {
  if (!r.compileAsync) return; const F = new Film(r, { type: 'b', king: { x: 4, y: 0, color: c }, from: { x: 0, y: 0, color: c === 'w' ? 'b' : 'w' } }), t = r.toneMapping; F.blade(); kept.push(F); // kept, so that the work isn't thrown away
  F.size(64, 64); r.toneMapping = NoToneMapping; r.setRenderTarget(F.lens.full); r.compileAsync(F.scene, F.cam).catch(() => {}); r.setRenderTarget(null); r.toneMapping = t;
}

// ---------- how he breaks: worked out ahead of time, a chunk at a time ----------
/** The clean cuts of each film (a chunk never crosses one), and where the small chunks are. */
const CUTS = {
  q: { planes: [plane(V(0.5, 0.87, 0.06), V(0, 0.62, 0))], fine: V(-0.1, 0.66, 0.1) },
  r: { planes: [], fine: V(0, 0.8, 0) },
  b: { planes: [], fine: V(-0.05, 0.68, 0.08) },
  p: { planes: [plane(V(-0.12, 0.99, 0.05), V(0, 0.2, 0))], fine: V(0, 0.42, 0) },
  n: { planes: [plane(V(0.62, 0.78, 0.05), V(0, 0.72, 0)), plane(V(-0.6, 0.8, 0), V(0, 0.4, 0))], fine: V(0, 0.55, 0.1) },
};
const plans = new Map();
function plan(type) {
  if (plans.has(type)) return plans.get(type);
  const { planes, fine } = CUTS[type], prof = [[0.05, 0.33], [0.2, 0.27], [0.35, 0.17], [0.5, 0.15], [0.62, 0.19], [0.78, 0.24], [0.9, 0.2]], seeds = [V(0, 1.06, 0)]; // the first one is the cross with a piece of the crown
  for (let go = 0; seeds.length < SEEDS && go < 6000; go++) { const y = rnd(0.03, 0.96), i = Math.max(1, prof.findIndex((q) => q[0] > y)), [y0, r0] = prof[i - 1], [y1, r1] = prof[i], R = mix(r0, r1, clamp((y - y0) / (y1 - y0))), a = rnd(0, TAU), r = R * rnd(0.62, 1), p = V(Math.cos(a) * r, y, Math.sin(a) * r), room = 0.105 + 0.1 * clamp(p.distanceTo(fine) * 1.6) - go * 0.00002; if (seeds.every((q, k) => q.distanceTo(p) > (k ? room : 0.34))) seeds.push(p); }
  while (seeds.length < SEEDS) seeds.push(V(9 + seeds.length, 9, 9));
  const p = { seeds, planes, chunks: null, work: fracture(pieceGeometry('k', TALL, 44), seeds, planes), step() { const { value, done } = this.work.next(); if (done) { // the cross keeps most of the crown with it: you can see that this was a king
    const top = value.filter((q) => q.seed === 0).sort((a, b) => b.g.attributes.position.count - a.g.attributes.position.count)[0], c = (q) => { q.g.computeBoundingBox(); return q.g.boundingBox.getCenter(new Vector3()); }, mine = value.filter((q) => q === top || (q.half === top.half && q.seed && c(q).y > 0.76 && c(q).x - c(q).z * 0.35 > -0.09)); const rest = value.filter((q) => !mine.includes(q)); this.chunks = [{ ...top, g: glue(mine.map((q) => q.g)) }, ...rest]; this.chunks.halves = value.halves; } return done; }, all() { while (!this.chunks) this.step(); return this; } };
  plans.set(type, p); return p;
}
/** Small jobs for quiet moments, so that the film starts without a hitch. */
export function warmKing(r) { return [...['w', 'b'].map((c) => () => ready(r, c)), ...['q', 'r', 'b', 'p', 'n'].flatMap((t) => Array.from({ length: 12 }, () => () => { const p = plan(t), until = performance.now() + 10; while (!p.chunks && performance.now() < until) p.step(); }))]; }

let kit = null; // one lens and one mirrored hall per renderer
function kitOf(r) { if (!kit || kit.r !== r) kit = { r, lens: new Lens(r), env: studio(r), slow: 0 }; return kit; }

class Film {
  constructor(r, o) {
    this.o = o; this.r = r; this.kit = kitOf(r); this.lens = this.kit.lens; this.T = 0; this.real = 0; this.rate = 1; this.want = 1; this.cues = []; this.tweens = []; this.bodies = []; this.shake = 0; this.heavy = 0; this.slowFrames = 0;
    const s = this.scene = new Scene(); s.environment = this.kit.env; s.fog = new FogExp2('#070a10', 0.09); this.cam = new PerspectiveCamera(30, 1, 0.08, 60); this.eye = V(0, 0.9, 5); this.look = V(0, 0.6, 0); this.lens.flip = o.from.x > o.king.x;
    const K = this.kc = o.king.color, A = this.ac = o.from.color; this.fire = FIRE[K]; this.gold = FIRE[A]; this.hall = dark(); s.add(this.hall);
    // light: one cold lamp high in front, a hard edge from behind on the other side, almost nothing from below
    const key = this.key = new SpotLight('#dfe8ff', KEY, 0, 0.52, 0.7, 1.7); key.position.set(-4.2, 4.9, 2.9); key.target.position.set(0, 0.45, 0); key.castShadow = true; key.shadow.mapSize.set(1024, 1024); key.shadow.camera.near = 2; key.shadow.camera.far = 14; key.shadow.bias = -0.0004; key.shadow.normalBias = 0.02; key.shadow.radius = 4;
    this.rim = new DirectionalLight('#a9c6ff', 2.7); this.rim.position.set(4, 3.2, -4.5); this.side = new DirectionalLight('#7f9ad0', 0.7); this.side.position.set(-5, 1.6, -2.5); this.sky = new HemisphereLight('#66789c', '#0b0d12', 0.3); this.pop = new PointLight(this.fire.hot, 0, 7, 1.7); this.pop.position.set(0, 0.7, 0); this.glow = new PointLight(this.gold.hot, 0, 4, 1.8);
    s.add(key, key.target, this.rim, this.side, this.sky, this.pop, this.glow);
    this.floor = floor(this.lens.mir.texture); this.floor.u.hot.value = this.fire.hot; s.add(this.floor); this.calm = { w: stone('w', null, { alive: 0.0 }), b: stone('b', null, { alive: 0.05 }) }; this.victor = stone(A, null, { alive: 0.55, kind: { b: 2, n: 3 }[o.type] || 0 });
    this.hide = [this.hall]; this.crowd(); this.slabs();
    this.u = wounds(K); this.km = [stone(K, this.u, { kind: 1 }), heart(K, this.u)]; const p = this.plan = plan(o.type); this.u.seeds.value = p.seeds; p.planes.forEach((q, i) => { this.u.planes.value[i] = q; });
    this.king = this.put(pieceGeometry('k', TALL, 80), this.km[0]); this.chips = new Splinters(this.calm[K], 170); this.dust = new Specks(150, true); this.motes = new Specks(300, false); this.sparks = new Sparks(280); s.add(this.chips.obj, this.dust.obj, this.motes.obj, this.sparks.obj);
    this.soul = soul('k', K, TALL); this.flame = flame(K); this.flame.scale.set(1.15, 2.1, 1); this.flame.position.set(0, 0.05, 0); s.add(this.soul, this.flame); this.soul.visible = this.flame.visible = false; this.blades = []; this.parts = []; this.halves = [];
    for (let i = 0; i < 40; i++) this.motes.add({ p: V(rnd(-3, 3), rnd(0.1, 2.6), rnd(-3, 2.4)), v: V(rnd(-0.04, 0.04), rnd(-0.01, 0.03), 0), c: new Color('#b9cdf5'), s: rnd(0.006, 0.016), a: 0.35, life: 60, drag: 0, wink: rnd(0.6, 2) });
  }
  /** Both armies, standing far back where the lens doesn't reach. */
  crowd() {
    const rank = ['r', 'n', 'b', 'q', 'k', 'b', 'n', 'r'], spots = new Map(), m = new Matrix4(), q = new Quaternion(), up = V(0, 1, 0), one = V(1, 1, 1);
    const put = (c, t, x, z, a) => { const k = c + t; if (!spots.has(k)) spots.set(k, []); spots.get(k).push([x, z, a]); };
    for (let i = 0; i < 8; i++) { const z = i - 3.5; if (rank[i] !== 'k') put(this.kc, rank[i], 6, z, Math.PI / 2); if (i % 7 && i !== 3 && i !== 4) put(this.kc, 'p', 5, z, 0); put(this.ac, rank[i], -9.5, z, -Math.PI / 2); put(this.ac, 'p', -8.5, z, 0); }
    for (let i = 0; i < 9; i++) { const x = i - 4; put(x < 0 ? this.ac : this.kc, rank[(i * 3) % 8], x, -5, rnd(-0.4, 0.4)); if (i % 2) put(x < 0 ? this.ac : this.kc, 'p', x, -4, 0); }
    for (const [k, list] of spots) { const g = pieceGeometry(k[1], TALL, 22), im = new InstancedMesh(g, this.calm[k[0]], list.length); list.forEach(([x, z, a], i) => im.setMatrixAt(i, m.compose(V(x, 0, z), q.setFromAxisAngle(up, a), one))); im.receiveShadow = false; this.scene.add(im); im.frustumCulled = false; }
  }
  /** Old broken stone on the floor: others have fallen here. */
  slabs() {
    for (let i = 0; i < 9; i++) { const n = 5 + (i % 3), r = rnd(0.07, 0.2), s = new Shape(Array.from({ length: n }, (_, k) => { const a = (k / n) * TAU, q = r * rnd(0.6, 1.2); return new Vector2(Math.cos(a) * q, Math.sin(a) * q * 0.7); })), g = new ExtrudeGeometry(s, { depth: rnd(0.02, 0.05), bevelEnabled: true, bevelSize: 0.008, bevelThickness: 0.008, bevelSegments: 1 }); g.rotateX(-Math.PI / 2); rested(g); const a = rnd(0, TAU), d = rnd(0.95, 2.3), m = this.put(g, this.calm[this.kc], Math.cos(a) * d, 0.008, Math.sin(a) * d); m.rotation.set(rnd(-0.05, 0.05), rnd(0, 6), rnd(-0.05, 0.05)); }
  }
  put(g, m, x = 0, y = 0, z = 0, sc = 1) { const q = new Mesh(g, m); q.position.set(x, y, z); q.scale.setScalar(sc); q.castShadow = q.receiveShadow = true; this.scene.add(q); return q; }
  hero(x, z, sc = 1) { const t = this.o.type, m = this.put(pieceGeometry(t, TALL, 72), this.victor, x, 0, z, sc); if (t === 'n') m.rotation.y = Math.PI; this.winner = m; return m; } // the knight looks where he is going
  body(g, o) { const b = new Body(g, this.km, o); b.home = b.mesh.position.clone(); this.scene.add(b.mesh); this.bodies.push(b); b.onHit = (hard) => { if (this.real - (this.knocked || 0) > 0.06 && hard > 1) { this.knocked = this.real; sfx(b.big ? 'topple' : `knock${1 + Math.floor(rnd(0, 3))}`, clamp(hard / 5, 0.12, b.big ? 0.9 : 0.55)); } if (b.big && hard > 1.1) this.puff(b.mesh.position.x, b.mesh.position.z, 3, 0.35); if (b.land && hard > 0.9) { const f = b.land; b.land = null; f(b, hard); } }; return b; }
  at(t, fn) { this.cues.push([t, fn]); this.cues.sort((a, b) => a[0] - b[0]); }
  /** Between two moments of the scene: fn(0…1). now: in real seconds from the moment it's called, not slowed down with the rest. */
  tw(a, b, fn, ease = smooth) { this.tweens.push({ a, b, fn, ease, wall: false }); }
  now(sec, fn, ease = smooth) { this.tweens.push({ a: this.real, b: this.real + sec, fn, ease, wall: true }); }
  slow(k, jump = true) { this.want = k; if (jump) this.rate = k; }
  /** A new shot: from there to there, in real seconds. on: what is sharp. */
  cut(t, e0, l0, e1, l1, sec, { fov = 30, ease = out3, on = null, open = 1 } = {}) { this.at(t, () => { this.lens.open = open; this.cam.fov = fov; this.cam.updateProjectionMatrix(); this.on = on; const id = this.shotId = (this.shotId || 0) + 1; this.now(sec, (u) => { if (id !== this.shotId) return; this.eye.lerpVectors(e0, e1, u); this.look.lerpVectors(l0, l1, u); }, ease); this.eye.copy(e0); this.look.copy(l0); }); }
  puff(x, z, n, r, y = 0.05) { for (let i = 0; i < n; i++) { const a = rnd(0, TAU), v = rnd(0.5, 1.6) * r * 2; this.dust.add({ p: V(x + Math.cos(a) * r * 0.4, y + rnd(0, 0.1), z + Math.sin(a) * r * 0.4), v: V(Math.cos(a) * v, rnd(0.1, 0.5), Math.sin(a) * v), c: new Color(this.kc === 'w' ? '#8d99ad' : '#4a4644').multiplyScalar(rnd(0.12, 0.3)), s: rnd(0.25, 0.6) * (0.6 + r), a: 0.26, grow: 1.8, drag: 2.6, life: rnd(0.9, 2.1) }); } }
  /** Sparks from a blow. dir: which way; who: whose fire. */
  spray(p, n, dir, pow, who = this.gold, w = 0.006) { for (let i = 0; i < n; i++) this.sparks.add({ p: p.clone(), v: V(dir.x + rnd(-0.6, 0.6), dir.y + rnd(-0.45, 0.75), dir.z + rnd(-0.6, 0.6)).multiplyScalar(pow * rnd(0.25, 1)), c: who.hot.clone().lerp(new Color(1, 1, 1), rnd(0, 0.35)).multiplyScalar(1.5), w: w * rnd(0.5, 1.3), life: rnd(0.25, 0.9) }); }
  /** Splinters and glowing grit from a wound. */
  chip(p, n, dir, pow, size = 0.03) { for (let i = 0; i < n; i++) this.chips.add({ p: p.clone().add(V(rnd(-0.06, 0.06), rnd(-0.06, 0.06), rnd(-0.03, 0.06))), v: V(dir.x + rnd(-0.7, 0.7), dir.y + rnd(-0.3, 0.9), dir.z + rnd(-0.6, 0.6)).multiplyScalar(pow * rnd(0.25, 1)), s: size * rnd(0.3, 1.25) ** 1.4 }); for (let i = 0; i < n; i++) this.motes.add({ p: p.clone().add(V(rnd(-0.08, 0.08), rnd(-0.08, 0.08), rnd(-0.05, 0.08))), v: V(dir.x * 0.6 + rnd(-0.5, 0.5), dir.y + rnd(-0.1, 0.9), dir.z * 0.6 + rnd(-0.5, 0.5)).multiplyScalar(pow * 0.5 * rnd(0.2, 1)), c: this.fire.hot.clone(), s: rnd(0.008, 0.026), g: 0.5, drag: 1.6, life: rnd(0.6, 2.2), a: 1 }); }
  flash(sec, power, light = 30, at = null) { this.lens.fcol(this.fire.hot); if (at) this.pop.position.copy(at); this.now(sec, (u) => { this.lens.flash = power * 0.13 * (1 - u) ** 3; this.burst = light * 0.3 * (1 - u) ** 2; }, line); }
  /** A blade of light in the hand of nobody. path(u) puts it where it is at that moment of its swing. */
  blade(len = 1.5) { const m = sword(this.ac, len), t = new Trail(this.ac); m.visible = false; this.scene.add(m, t.obj); const b = { m, t, path: null, u: 0, prev: 0 }; this.blades.push(b); return b; }
  /** path(u, mesh) sets the pose for u 0…1. */
  swing(b, a, z, path, ease = line) { this.tw(a, z, (u) => { b.m.visible = true; const from = b.path === path ? b.prev : 0, n = clamp(Math.ceil((u - from) * 46), 1, 24); for (let i = 1; i <= n; i++) { path(mix(from, u, i / n), b.m); b.m.updateMatrixWorld(true); b.t.push(V(0, b.m.len * 0.12, 0).applyMatrix4(b.m.matrixWorld), V(0, b.m.len, 0).applyMatrix4(b.m.matrixWorld)); } b.path = path; b.prev = u; }, ease); }
  ignite(b, t, sec = 0.4) { this.at(t, () => { b.m.visible = true; sfx('draw', 0.9); }); this.tw(t, t + sec, (u) => { b.m.u.on.value = u; this.glow.intensity = 1.6 * u; b.m.getWorldPosition(this.glow.position); this.glow.position.y += 0.5; this.glow.position.z += 0.25; }); }
  sheathe(b, t, sec = 0.5) { this.tw(t, t + sec, (u) => { b.m.u.on.value = 1 - u; if (u >= 1) b.m.visible = false; }); }

  // ----- the king -----
  /** The cracks run: reach in squares, from the wound. */
  crack(at, from, to, reach, { heat = 1, burn = 0, core = null, ease = out3 } = {}) { const r0 = { v: null }; this.at(from, () => { this.u.hitAt.value.copy(at); }); this.tw(from, to, (u) => { if (r0.v === null) Object.assign(r0, { v: this.u.reach.value, h: this.u.heat.value, b: this.u.burn.value, c: this.u.core.value }); this.u.reach.value = mix(r0.v, reach, u); this.u.heat.value = mix(r0.h, heat, Math.min(1, u * 3)); this.u.burn.value = mix(r0.b, burn, u); if (core !== null) this.u.core.value = mix(r0.c, core, u); }, ease); }
  /** From now on he is separate chunks (or halves), still standing exactly as he stood. */
  open(cuts = false) {
    this.plan.all(); this.king.visible = false; const c = this.plan.chunks; if (cuts) { this.halves = c.halves.map((q) => Object.assign(this.body(q.g), { id: q.id, big: true })); this.u.slit.value = 1; }
    this.parts = c.map((q) => Object.assign(this.body(q.g), { half: q.half, seed: q.seed })); this.parts.forEach((b) => { b.mesh.visible = !cuts; }); this.head = this.parts.filter((b) => b.seed === 0).sort((a, b) => b.pts.length * b.k2 - a.pts.length * a.k2)[0]; this.head.big = true; if (!cuts) this.u.open.value = 1;
  }
  half(id) { return this.halves.find((q) => q.id === id); }
  /** A half breaks into its chunks, wherever it is by now. push(part): what the blow adds. */
  shatter(id, push) { const b = this.half(id); if (!b || !b.mesh.visible) return; b.mesh.visible = false; b.on = false; this.u.open.value = 1; const q = b.mesh.quaternion, p = new Vector3(); for (const c of this.parts) if (c.half === id) { p.copy(c.home).sub(b.home).applyQuaternion(q); c.mesh.visible = true; c.mesh.quaternion.copy(q); c.v.copy(b.v).add(new Vector3().crossVectors(b.w, p)); c.w.copy(b.w); c.mesh.position.copy(b.mesh.position).add(p); c.on = true; push(c, p); } }
  /** The light he was made of: it stands where he stood, and then it goes up. */
  release(t, { stay = 0.5, rise = 2.2, size = 1, core = true } = {}) {
    if (core) { this.at(t, () => { this.soul.visible = true; }); this.tw(t, t + 0.12, (u) => { this.soul.u.o.value = u; }); this.tw(t + stay * 0.5, t + stay + rise * 0.5, (u) => { this.soul.u.gone.value = u; if (u >= 1) this.soul.visible = false; }, line); }
    this.at(t, () => { this.flame.visible = true; this.flame.scale.set(1.15 * size, 2.0 * size, 1); }); this.tw(t, t + 0.35, (u) => { this.flame.u.o.value = u; }); this.tw(t + stay, t + stay + rise, (u) => { this.flame.u.grow.value = u; this.flame.position.y = 0.05 + 1.25 * u; this.flame.scale.set(mix(1.15, 1.7, u) * size, mix(2, 2.5, u) * size, 1); this.flame.u.o.value = 1 - u ** 2.4; if (u >= 1) this.flame.visible = false; }, line);
    this.tw(t, t + 0.2, (u) => { this.pulse = 16 * size * u; }); this.tw(t + stay, t + stay + rise, (u) => { this.pulse = 16 * size * (1 - u); });
  }
  cool(a, b, to = 0.4) { let h0 = null; this.tw(a, b, (u) => { if (h0 === null) h0 = this.u.heat.value; this.u.heat.value = mix(h0, to, u); }); }
  /** The last picture: what's left of him, close, and the winner somewhere behind. b: the body to look at. */
  rest(t, b, { side = 0.35, far = 2.5, high = 0.62, fov = 30 } = {}) {
    this.at(t, () => {
      const p = b.mesh.position, y = clamp(p.y, 0.05, 0.22), L = () => V(p.x, y + 0.05, p.z), l0 = L(), ax = V(0, 1, 0).applyQuaternion(b.mesh.quaternion); // look at him from the side, so that you see the cross
      const flat = Math.hypot(ax.x, ax.z), seg = new Vector3(), gap = (q, d) => { seg.copy(q).sub(p); seg.y = 0; const t = clamp(seg.dot(d), 0, far * 1.2); return t < 0.05 ? 9 : seg.addScaledVector(d, -t).length(); };
      let c = V(0, 0, 1), top = -1e9; for (let a = -1.15; a < 1.16; a += 0.115) { const d = V(Math.sin(a), 0, Math.cos(a)); let v = (flat > 0.3 ? 1.5 * (1 - Math.abs(ax.x * d.x + ax.z * d.z) / flat) : 0) - 0.3 * Math.abs(a - side * 0.6); if (this.winner && gap(this.winner.position, d) < 0.75) v -= 6; for (const q of this.parts) if (q !== b && q.mesh.visible && gap(q.mesh.position, d) < 0.24) v -= 0.5; if (v > top) { top = v; c = d; } }
      const e0 = l0.clone().addScaledVector(c, far * 1.15).add(V(side * 0.6 + 0.3, high * 0.6, 0)), e1 = c.clone().multiplyScalar(far).add(V(side * 0.3, high, 0)); this.cam.fov = fov; this.cam.updateProjectionMatrix(); this.on = p; const id = this.shotId = (this.shotId || 0) + 1; this.lift = 1; this.lens.open = 0.8; this.slow(1);
      this.now(2.6, (u) => { if (id !== this.shotId) return; const l = L(); this.look.copy(l); this.eye.copy(e0).lerp(l.clone().add(e1), u); }, out3); this.eye.copy(e0); this.look.copy(l0);
    });
  }

  step(dt) {
    this.real += dt; this.rate += (this.want - this.rate) * clamp(dt * 6); const d = dt * this.rate; this.T += d;
    while (this.cues.length && this.cues[0][0] <= this.T) this.cues.shift()[1]();
    this.tweens = this.tweens.filter((w) => { const t = w.wall ? this.real : this.T; if (t < w.a) return true; const u = clamp((t - w.a) / (w.b - w.a || 1e-6)); w.fn(w.ease(u)); return u < 1; });
    for (let left = d; left > 1e-6; left -= 1 / 200) for (const b of this.bodies) if (b.on) b.step(Math.min(left, 1 / 200));
    this.chips.step(d); this.shake *= Math.exp(-5.5 * dt); if (this.each) this.each(d, dt); this.u.t.value += d; this.hall.material.uniforms.t.value += dt; this.soul.u.t.value += d; this.flame.u.t.value += d * 0.85; for (const b of this.blades) { b.t.step(d); b.m.u.t.value += dt; }
    this.pop.intensity = 0.33 * (this.pulse || 0) * (0.86 + 0.14 * Math.sin(this.real * 31) * Math.sin(this.real * 17)) + (this.burst || 0); const H = this.lens.H || 800, k = H / (2 * Math.tan((this.cam.fov * Math.PI) / 360)); this.dust.step(d, k); this.motes.step(d, k);
    const sway = this.over ? Math.sin((this.real - this.over) * 0.2) * 0.1 : 0, dir = this.eye.clone().sub(this.look); if (sway) dir.applyAxisAngle(V(0, 1, 0), sway); const j = this.shake * 0.05, L = this.look.clone(), wide = this.cam.aspect > 1; if (this.lift && !wide) { L.y -= dir.length() * Math.tan((this.cam.fov * Math.PI) / 360) * 0.42; }
    const E = this.look.clone().add(dir); E.x += rnd(-j, j); E.y += rnd(-j, j); if (this.lift && wide) { const r = V(dir.z, 0, -dir.x).normalize().multiplyScalar((this.lens.flip ? -1 : 1) * dir.length() * 0.13); E.add(r); L.add(r); } E.y = Math.max(0.07, E.y); this.cam.position.copy(E); this.cam.lookAt(L); this.cam.rotateZ(rnd(-j, j) * 0.4); this.cam.updateMatrixWorld(); this.sparks.step(d, E);
    const f = this.on || this.look; this.lens.focus = Math.max(0.5, V(f.x, f.y, f.z).sub(E).dot(L.clone().sub(E).normalize()));
  }
  size(w, hgt) { const l = this.lens.level; this.w = w; this.hh = hgt; this.r.setPixelRatio(Math.min([w < 700 ? 1.6 : 1.4, 1.15, 0.9][l], window.devicePixelRatio || 1)); this.r.setSize(w, hgt, false); this.cam.aspect = w / hgt; this.cam.updateProjectionMatrix(); this.lens.size(w, hgt); }
  /** Too much for this phone? Then a little less of everything, rather than a film that stutters. */
  watch(ms) { if (this.lens.level > 1 || this.real < 0.35) return; this.slowFrames = ms > 34 ? this.slowFrames + 1 : Math.max(0, this.slowFrames - 0.5); if (this.slowFrames > 7) { this.slowFrames = 0; this.lens.level++; this.size(this.w, this.hh); } }
  draw() { const t = this.r.toneMapping; this.r.toneMapping = NoToneMapping; this.lens.draw(this.scene, this.cam, this.floor, this.hide); this.r.toneMapping = t; }
  end() { this.lens.flash = 0; this.key.shadow.map?.dispose(); this.scene.traverse((m) => { if (m.isInstancedMesh) m.dispose(); }); for (const b of this.bodies) b.mesh.geometry.dispose(); }
}

const away = (p, k = 1) => { const a = Math.atan2(p.z, p.x) + rnd(-0.35, 0.35); return V(Math.cos(a) * k, 0, Math.sin(a) * k); };
const spin = (k) => V(rnd(-k, k), rnd(-k, k), rnd(-k, k));

const SCENES = {
  /** One stroke. He stands. Then the line across him begins to shine. */
  q(F) {
    const P = F.plan.planes[0], n = V(P.x, P.y, P.z), mid = V(0, 0.62, 0), q = F.hero(-3.4, -0.55), b = F.blade(1.55); let slide = 0;
    F.cut(0, V(0.55, 0.42, 3.1), V(0, 0.78, 0), V(0.3, 0.5, 2.55), V(0, 0.84, 0), 1.1); F.at(0.05, () => sfx('drum', 0.6));
    F.cut(0.85, V(-2.2, 0.5, 2.7), V(-3.15, 0.75, -0.4), V(-2.45, 0.42, 2.25), V(-3.1, 0.82, -0.4), 0.9); b.m.position.set(-2.95, 0.42, 0.05); b.m.rotation.set(0, 0, 0.5); F.ignite(b, 0.95, 0.42);
    F.cut(1.6, V(0.9, 0.5, 4.3), V(-0.5, 0.66, 0), V(0.6, 0.55, 3.6), V(-0.1, 0.68, 0), 0.6, { fov: 32 });
    const go = (u) => V(mix(-3.4, 1.75, u), 0, mix(-0.55, 0.2, u) + Math.sin(u * Math.PI) * 0.62); F.tw(1.62, 1.95, (u) => { q.position.copy(go(u)); q.rotation.z = -Math.sin(u * Math.PI) * 0.34; }, line); F.at(1.66, () => sfx('whoosh', 0.7)); F.at(1.76, () => sfx('slash', 1));
    // the stroke lies in the plane of the cut
    const e1 = V(1, 0, 0).addScaledVector(n, -n.x).normalize(), e2 = new Vector3().crossVectors(e1, n), up = V(0, 1, 0); F.swing(b, 1.72, 1.96, (u, m) => { const a = mix(-2.5, 1.15, u), d = e1.clone().multiplyScalar(Math.sin(a)).addScaledVector(e2, Math.cos(a) * -1), root = go(clamp(0.3 + u * 0.7)).multiplyScalar(0.55).add(V(0, 0.6, 0.35)); root.addScaledVector(n, mid.clone().sub(root).dot(n)); m.position.copy(root); m.quaternion.setFromUnitVectors(up, d.normalize()); });
    F.at(1.86, () => { F.slow(0.09); F.shake = 0.7; F.flash(0.5, 0.35, 26, V(-0.2, 0.62, 0.7)); F.spray(V(-0.15, 0.66, 0.2), 70, V(1, 0.25, 0.5), 4.4); F.chip(V(-0.12, 0.68, 0.16), 34, V(0.4, 0.4, 0.5), 2.2, 0.034); F.crack(V(-0.12, 0.66, 0.14), 1.86, 1.94, 0.34, { heat: 1.2, burn: 0.09 }); F.open(true); F.u.open.value = 0; });
    F.at(1.93, () => { F.slow(0.55, false); }); F.sheathe(b, 2.0, 0.3);
    F.cut(2.0, V(-0.7, 0.6, 2.5), V(0, 0.76, 0), V(-0.5, 0.68, 2.05), V(0, 0.78, 0), 1.5, { ease: line }); F.at(2.02, () => sfx('crack', 0.8)); F.crack(V(-0.12, 0.66, 0.14), 2.02, 2.6, 0.72, { heat: 1.5, burn: 0.16, core: 0.25 }); F.at(2.35, () => sfx('crack', 0.6));
    const way = V(P.y, -P.x, 0).normalize(); F.tw(2.42, 2.98, (u) => { const top = F.half('+'); if (!top || top.on) return; slide = u; top.mesh.position.copy(top.home).addScaledVector(way, u * 0.26); top.mesh.rotation.z = -0.1 * u * u; F.pulse = 7 * u; if (Math.random() < 0.6) F.chip(V(rnd(-0.12, 0.15), 0.62, 0.1), 1, V(0.2, 0.3, 0.6), 0.9, 0.016); if (u >= 1) { top.on = true; top.v.copy(way).multiplyScalar(0.95); top.v.z = 0.32; top.w.set(0.35, 0.2, -2.6); top.land = () => { sfx('shatter', 1); F.shake = 0.7; F.puff(top.mesh.position.x, top.mesh.position.z, 9, 0.6); F.shatter('+', (c, p) => { c.v.multiplyScalar(0.45).add(away(p, rnd(0.3, 1.2))); c.v.y += rnd(0.5, 1.7); if (c === F.head) { c.v.set(0.3, 1.7, 1.5); c.w.set(3, 1, -2); } else c.w.add(spin(6)); }); F.chip(top.mesh.position.clone().setY(0.12), 40, V(0.2, 0.7, 0.2), 2.4, 0.03); }; } }, in3);
    F.at(2.98, () => { sfx('boom', 0.7); F.flash(0.7, 0.18, 24, V(0, 0.7, 0.4)); }); F.release(3.0, { stay: 0.55, rise: 1.9, core: false, size: 1.25 });
    // from behind her
    F.at(2.98, () => { q.position.set(-1.9, 0, 0.95); q.rotation.z = 0; }); F.cut(3.02, V(-6.0, 0.42, 1.9), V(-0.6, 0.94, 0.28), V(-5.5, 0.5, 1.75), V(-0.6, 0.92, 0.28), 2.2, { fov: 33, on: V(-1.2, 0.6, 0.3), open: 0.6 }); F.at(3.04, () => { F.want = 0.42; }); F.at(3.42, () => { F.want = 0.8; });
    F.at(3.25, () => { F.shatter('-', (c, p) => { c.v.add(away(p, rnd(0.3, 1.4))); c.v.y += rnd(1, 3.6) * clamp(c.home.y * 1.8); c.w.add(spin(5)); }); F.chip(V(0, 0.5, 0), 60, V(0, 1.2, 0), 3, 0.036); sfx('shatter', 0.7); F.spray(V(0, 0.5, 0), 50, V(0, 1, 0), 3.4, F.fire); });
    F.cool(3.6, 5.4); F.at(4.35, () => F.rest(4.35, F.head)); return 5.4;
  },

  /** The floor trembles. Then there is no more room above him. */
  r(F) {
    const k = 1.42, H = 1.03 * k, rk = F.hero(0, 0, k), hitAt = V(0, 1.02, 0.05); rk.position.y = 9; let low = 9; const done = new Set();
    F.cut(0, V(-0.7, 0.3, 2.9), V(0, 0.74, 0), V(-0.45, 0.24, 2.35), V(0, 0.86, 0), 1.2); F.at(0.05, () => sfx('drum', 0.7)); F.at(0.45, () => { sfx('drum', 0.9); F.shake = 0.35; }); F.at(0.8, () => { sfx('drum', 1); F.shake = 0.5; }); F.tw(0.4, 1.1, () => { if (Math.random() < 0.5) F.dust.add({ p: V(rnd(-0.5, 0.5), rnd(1.7, 2.2), rnd(-0.2, 0.4)), v: V(0, -0.8, 0), c: new Color('#55607a').multiplyScalar(0.4), s: rnd(0.05, 0.16), a: 0.4, life: 1.3 }); }); F.tw(0.5, 1.15, (u) => { F.key.intensity = KEY * (1 - 0.7 * u); F.king.position.x = Math.sin(u * 70) * 0.006 * u; });
    F.cut(1.1, V(0.75, 0.12, 2.1), V(0, 1.35, 0), V(0.7, 0.1, 2.0), V(0, 1.2, 0), 0.6, { fov: 46 }); F.at(1.12, () => sfx('whoosh', 1)); F.tw(1.12, 1.42, (u) => { rk.position.y = low = mix(6.5, 1.27, u); }, in2);
    F.at(1.42, () => {
      F.key.intensity = KEY; F.king.position.x = 0; sfx('slam', 1); sfx('crack', 0.9); F.slow(0.1); F.shake = 1.3; F.flash(0.6, 0.45, 40, V(0, 1.1, 0.7)); F.spray(V(0, 1.2, 0.15), 80, V(0, 0.2, 0.5), 5); F.chip(V(0, 1.15, 0.1), 40, V(0, 0.3, 0.5), 2.6, 0.032); F.open();
      const h0 = F.head; h0.on = true; h0.v.set(0.45, 2.3, 1.15); h0.w.set(4, 1.5, -3.2); done.add(h0);
    });
    F.crack(hitAt, 1.42, 1.62, 1.5, { heat: 1.6, burn: 0.22, core: 0.7 }); F.cut(1.47, V(-1.0, 0.5, 3.9), V(0, 0.92, 0), V(-0.8, 0.42, 3.5), V(0, 0.8, 0), 1.9, { ease: line }); F.at(1.5, () => { F.want = 0.32; F.soul.visible = true; F.soul.u.o.value = 0.9; });
    // he gives way from the crown down
    F.tw(1.46, 2.02, (u) => { rk.position.y = low = mix(1.27, 0, u); F.pulse = 16 * Math.sin(Math.min(1, u * 1.2) * Math.PI * 0.6); for (const c of F.parts) { if (done.has(c) || c.home.y < low - 0.06) continue; done.add(c); const o = away(c.home, 1); c.mesh.position.addScaledVector(o, 0.1); c.on = true; c.v.copy(o).multiplyScalar(rnd(1.1, 2.7)); c.v.y = rnd(0.4, 2.2); c.w.copy(spin(9)); if (Math.random() < 0.6) F.chip(c.home, 3, o, 2, 0.026); } }, (u) => 0.35 * u + 0.65 * u ** 2.2);
    F.at(1.7, () => sfx('crack', 0.9)); F.at(1.86, () => sfx('shatter', 1)); F.at(2.02, () => { F.soul.visible = false; rk.position.y = 0; sfx('slam', 1); sfx('boom', 0.8); F.slow(0.14); F.want = 0.5; F.shake = 1.8; F.flash(0.5, 0.3, 34, V(0, 0.2, 0.9)); F.puff(0, 0, 34, 1.2); F.spray(V(0, 0.08, 0.4), 60, V(0, 0.4, 0.3), 4.6, F.fire); });
    F.tw(2.02, 2.5, (u) => { F.floor.u.hit.value.set(0, 0, 2.3 * out5(u), 1.3); }, line); F.tw(2.5, 4.6, (u) => { F.floor.u.hit.value.w = 1.3 * (1 - u); });
    F.cut(2.08, V(1.9, 0.28, 4.3), V(0, 0.92, 0), V(1.6, 0.38, 3.9), V(0, 0.86, 0), 1.7, { fov: 32 }); F.release(2.02, { stay: 0.35, rise: 1.5, core: false, size: 1.15 }); F.at(2.02, () => { F.flame.position.set(0, 0.2, -0.45); }); F.at(2.5, () => { F.want = 0.9; });
    F.cool(2.6, 4.4); F.at(3.5, () => F.rest(3.5, F.head, { far: 2.7 })); return 4.6;
  },

  /** Light finds every crack in him, and then there is only light. */
  b(F) {
    const b = F.hero(-2.7, -0.35), from = V(-2.7, 1.02, -0.35), to = V(-0.05, 0.7, 0.05), far = from.clone().lerp(to, 2.2), L = from.distanceTo(far), u0 = { p: { value: 0 }, o: { value: 0 }, t: { value: 0 }, hot: { value: F.gold.hot } };
    const beam = new Mesh(new CylinderGeometry(0.02, 0.02, 1, 16, 1, true), new ShaderMaterial({ transparent: true, depthWrite: false, side: DoubleSide, blending: AdditiveBlending, uniforms: u0, vertexShader: 'varying vec2 v; void main(){ v = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }', fragmentShader: 'uniform float p, o, t; uniform vec3 hot; varying vec2 v; void main(){ if (v.y > p) discard; float s = .75 + .25 * sin(v.y * 90. - t * 60.); gl_FragColor = vec4((hot * 3. + 1.6) * s, o); }' })); beam.position.copy(from).lerp(far, 0.5); beam.scale.set(1, L, 1); beam.quaternion.setFromUnitVectors(V(0, 1, 0), far.clone().sub(from).normalize()); beam.frustumCulled = false; F.scene.add(beam);
    F.cut(0, V(-2.05, 0.55, 2.1), V(-2.65, 0.76, -0.3), V(-2.2, 0.5, 1.75), V(-2.66, 0.86, -0.3), 1.2); F.at(0.05, () => sfx('boom', 0.5)); F.at(0.2, () => sfx('choir', 1)); F.tw(0.15, 1.0, (u) => { F.victor.alive.value = 0.55 + 2.2 * u; F.glow.position.copy(from).add(V(0.15, 0, 0.5)); F.glow.intensity = 2.6 * u; if (Math.random() < 0.7) { const a = V(rnd(-1, 1), rnd(-1, 1), rnd(-1, 1)).normalize().multiplyScalar(0.5); F.motes.add({ p: from.clone().add(a), v: a.multiplyScalar(-2.2), c: F.gold.hot.clone(), s: rnd(0.012, 0.03), drag: 0, life: 0.42, a: 1 }); } });
    F.cut(1.02, V(0.75, 0.58, 3.4), V(-0.35, 0.72, 0), V(0.55, 0.6, 2.7), V(-0.1, 0.72, 0), 0.8); F.at(1.06, () => { sfx('slash', 0.8); u0.o.value = 1; }); F.tw(1.06, 1.14, (u) => { u0.p.value = u; }, line);
    F.at(1.11, () => { F.slow(0.1); F.shake = 0.6; F.flash(0.5, 0.35, 26, V(-0.2, 0.7, 0.6)); F.spray(V(0.17, 0.68, 0.05), 60, V(1, 0.1, 0.1), 4.6); F.chip(V(-0.15, 0.71, 0.08), 26, V(-0.8, 0.4, 0.5), 2, 0.028); F.chip(V(0.18, 0.67, 0.02), 30, V(1, 0.3, 0.2), 2.6, 0.034); }); F.at(1.16, () => { F.want = 0.75; });
    F.crack(V(-0.12, 0.7, 0.14), 1.11, 1.3, 0.3, { heat: 1.3, burn: 0.1 }); F.tw(1.3, 1.75, (u) => { u0.o.value = 1 - u; beam.scale.x = beam.scale.z = 1 - 0.8 * u; if (u >= 1) beam.visible = false; });
    F.cut(1.42, V(-0.62, 0.62, 1.62), V(0, 0.72, 0), V(-0.34, 0.72, 1.42), V(0, 0.74, 0), 1.9, { ease: line });
    [[1.45, 0.45, 1.1, 0.07, 0.05], [1.8, 0.68, 1.15, 0.09, 0.14], [2.15, 0.95, 1.2, 0.11, 0.28], [2.45, 1.5, 1.35, 0.13, 0.5]].forEach(([t, r, heat, burn, core], i) => { F.crack(V(-0.12, 0.7, 0.14), t, t + 0.22, r, { heat, burn, core }); F.at(t, () => { sfx('crack', 0.5 + i * 0.15); F.shake = 0.12 + 0.1 * i; F.chip(V(rnd(-0.15, 0.15), rnd(0.4, 0.95), 0.18), 5 + i * 3, V(0, 0.3, 1), 1.1, 0.02); }); }); F.tw(1.45, 2.75, (u) => { F.pulse = 8 * u; });
    // for a moment the pieces of him hang in the air around it
    F.at(2.5, () => { F.open(); F.soul.visible = true; }); F.cut(2.52, V(0.3, 0.44, 3.1), V(0, 0.74, 0), V(0.18, 0.46, 2.8), V(0, 0.76, 0), 1.2, { ease: line }); F.tw(2.5, 2.98, (u) => { F.soul.u.o.value = u; for (const c of F.parts) { if (c.on) continue; const d = V(c.home.x * 1.3, (c.home.y - 0.6) * 0.5, c.home.z * 1.3); c.mesh.position.copy(c.home).addScaledVector(d, 0.04 + 0.42 * u).add(spin(0.0025 * u)); c.mesh.rotation.set(d.z * u * 0.5, 0, -d.x * u * 0.5); } });
    F.at(3.0, () => { sfx('shatter', 1); sfx('drum', 0.9); sfx('boom', 0.9); F.slow(0.1); F.shake = 1.3; F.flash(0.9, 0.7, 60, V(0, 0.7, 0.3)); for (const c of F.parts) { const o = away(c.home, 1); c.on = true; c.v.copy(o).multiplyScalar(rnd(1.2, 3)); c.v.y = rnd(0.8, 3.2) * (0.4 + c.home.y); c.w.copy(spin(7)); } F.head.v.set(0.35, 2.9, 1.05); F.head.w.set(2.6, 0.8, -2.4); F.spray(V(0, 0.7, 0), 120, V(0, 0.25, 0.2), 5.5, F.fire, 0.007); F.chip(V(0, 0.7, 0), 60, V(0, 0.5, 0), 3.4, 0.036); F.puff(0, 0, 10, 0.8); });
    F.at(3.05, () => { F.want = 0.3; }); F.at(3.4, () => { F.want = 0.85; }); F.release(3.0, { stay: 0.3, rise: 1.9, size: 1.2 });
    F.cut(3.08, V(-6.6, 0.42, 1.5), V(-0.8, 0.98, 0.22), V(-6.1, 0.52, 1.4), V(-0.7, 0.96, 0.22), 2.1, { fov: 32, on: V(-1.6, 0.6, 0), open: 0.55 }); F.at(3.06, () => { b.position.set(-2.3, 0, 0.3); }); F.tw(3.1, 4, (u) => { F.victor.alive.value = 2.75 - 2.1 * u; });
    F.cool(3.6, 5.2); F.at(4.5, () => F.rest(4.5, F.head)); F.each = (d) => { u0.t.value += d; }; return 5.6;
  },

  /** The smallest of them, low, at the foot. He goes over like a tree. */
  p(F) {
    const P = F.plan.planes[0], p = F.hero(-2.6, 0.42), b = F.blade(0.95), foot = V(-0.24, 0.2, 0.1);
    F.cut(0, V(-1.1, 0.2, 4.0), V(-2.35, 0.5, 0.2), V(-0.6, 0.2, 3.7), V(-1.0, 0.62, 0.2), 1.2, { fov: 38, ease: smooth, on: V(-1.4, 0.4, 0.42) }); const hop = (t, x0, x1) => { F.tw(t, t + 0.26, (u) => { p.position.set(mix(x0, x1, u), Math.sin(u * Math.PI) * 0.2, 0.42); p.rotation.z = Math.sin(u * TAU) * -0.07; b.m.position.set(p.position.x + 0.3, 0.3 + p.position.y, 0.62); }, line); F.at(t + 0.25, () => { sfx('knock1', 0.9); sfx('drum', 0.5); F.shake = 0.12; F.puff(x1, 0.42, 2, 0.2); }); }; hop(0.1, -2.6, -2.1); hop(0.45, -2.1, -1.6); hop(0.8, -1.6, -1.15);
    b.m.position.set(-2.3, 0.3, 0.62); b.m.rotation.set(0, 0, 0.55); F.ignite(b, 1.12, 0.3); F.cut(1.1, V(-2.1, 0.62, 1.5), V(-0.45, 0.72, 0.1), V(-1.95, 0.5, 1.4), V(-0.4, 0.78, 0.1), 0.7, { fov: 40 });
    F.cut(1.62, V(0.35, 0.13, 1.75), V(-0.1, 0.3, 0.1), V(0.3, 0.13, 1.6), V(-0.05, 0.34, 0.1), 0.6, { fov: 36 }); F.at(1.66, () => { sfx('slash', 1); }); const n = V(P.x, P.y, P.z), e1 = V(1, 0, 0).addScaledVector(n, -n.x).normalize(), e2 = new Vector3().crossVectors(e1, n), up = V(0, 1, 0);
    F.tw(1.64, 1.92, (u) => { p.position.set(mix(-1.15, 0.95, u), 0, mix(0.42, -0.85, Math.min(1, u * 2.4))); }, line); F.swing(b, 1.66, 1.88, (u, m) => { const a = mix(-2.2, 1.3, u), d = e1.clone().multiplyScalar(Math.sin(a)).addScaledVector(e2, -Math.cos(a)), root = V(mix(-0.75, 0.35, u), 0.2, 0.62); root.addScaledVector(n, foot.clone().sub(root).dot(n)); m.position.copy(root); m.quaternion.setFromUnitVectors(up, d.normalize()); });
    F.at(1.76, () => { F.open(true); F.u.open.value = 0; F.slow(0.08); F.shake = 0.7; F.flash(0.45, 0.35, 24, V(-0.3, 0.25, 0.7)); F.spray(V(-0.2, 0.2, 0.25), 80, V(1, 0.3, 0.6), 4.2); F.chip(V(-0.2, 0.21, 0.22), 36, V(0.3, 0.6, 0.6), 2.1, 0.03); }); F.crack(foot, 1.76, 1.9, 0.5, { heat: 1.5, burn: 0.12, core: 0.15 }); F.at(1.83, () => { F.want = 0.6; }); F.sheathe(b, 1.95, 0.3);
    // he leans
    F.cut(1.98, V(-1.0, 0.5, 3.3), V(0.35, 0.62, 0), V(-0.8, 0.4, 3.1), V(0.65, 0.5, 0), 1.5, { fov: 36 }); F.crack(foot, 2.0, 2.7, 1.35, { heat: 1.7, burn: 0.16, core: 0.55 }); F.at(2.1, () => sfx('crack', 0.8)); F.at(2.4, () => sfx('crack', 1));
    const piv = V(0.27, 0.23, 0); F.tw(2.0, 2.72, (u) => { const t = F.half('+'); if (!t) return; const a = -1.36 * u, r = t.home.clone().sub(piv).applyAxisAngle(V(0.12, 0, 1).normalize(), a); t.mesh.position.copy(piv).add(r); t.mesh.quaternion.setFromAxisAngle(V(0.12, 0, 1).normalize(), a); F.pulse = 7 * u; F.want = 0.6 + 0.4 * u; }, (u) => 0.05 * u + 0.95 * u ** 3.4);
    F.at(2.6, () => sfx('whoosh', 0.7)); F.at(2.72, () => {
      sfx('slam', 1); sfx('shatter', 1); F.slow(0.09); F.shake = 1.5; F.flash(0.6, 0.4, 44, V(0.75, 0.25, 0.4)); F.puff(0.8, 0, 26, 0.9); F.chip(V(0.8, 0.12, 0), 60, V(0.3, 0.8, 0.1), 2.8, 0.034); F.spray(V(0.8, 0.1, 0.1), 70, V(0.4, 0.5, 0.3), 4.4, F.fire);
      F.shatter('+', (c, q) => { c.v.set(rnd(0, 1.3) + q.x * 1.6, rnd(0.6, 2.5), (c.mesh.position.z + rnd(-0.12, 0.12)) * 5 + rnd(-0.5, 0.5)); c.w.copy(spin(8)); }); F.head.v.set(1.1, 1.5, 0.95); F.head.w.set(2, 1, -3.5);
    }); F.at(2.78, () => { F.want = 0.35; }); F.at(3.1, () => { F.want = 0.85; }); F.tw(2.72, 3.1, (u) => { F.floor.u.hit.value.set(0.8, 0, 1.7 * out5(u), 1); }, line); F.tw(3.1, 5, (u) => { F.floor.u.hit.value.w = 1 - u; });
    F.release(2.72, { stay: 0.25, rise: 1.7, core: false, size: 0.95 }); F.at(2.72, () => { F.flame.position.set(0.75, 0.05, -0.1); });
    // the little one, in front of all that
    F.at(2.72, () => { p.position.set(-0.85, 0, 0.75); }); F.cut(2.78, V(-3.0, 0.22, 4.1), V(0.12, 0.8, 0.1), V(-2.7, 0.28, 3.8), V(0.18, 0.76, 0.1), 1.9, { fov: 36, on: V(-0.6, 0.4, 0.6), open: 0.6 }); F.cool(3.3, 5); F.at(4.05, () => F.rest(4.05, F.head, { side: -0.4 })); return 5.1;
  },

  /** Three cuts in the dark. He lands with his back to it. */
  n(F) {
    const k = F.hero(-3.5, 0.3), b = F.blade(1.6), [P, Q] = F.plan.planes, mid = V(0, 0.62, 0); F.key.intensity = 16; F.rim.intensity = 4.6;
    F.cut(0, V(-1.9, 0.26, 3.6), V(-3.6, 0.68, 0.3), V(-1.8, 0.24, 3.3), V(-2.55, 0.72, 0.3), 1.2, { ease: in3 }); F.at(0.05, () => sfx('boom', 0.6)); b.m.position.set(-3.1, 0.45, -0.2); b.m.rotation.set(0, 0, 0.6); F.ignite(b, 0.25, 0.45); [0.8, 0.95, 1.1].forEach((t, j) => { F.at(t, () => { sfx('knock2', 0.6 + j * 0.2); F.puff(k.position.x, 0.3, 3, 0.3); }); F.tw(t, t + 0.15, (u) => { k.position.x = mix(-3.5 + j * 0.42, -3.08 + j * 0.42, u); k.position.y = Math.sin(u * Math.PI) * 0.12; b.m.position.set(k.position.x + 0.4, 0.45 + k.position.y, -0.2); }, line); });
    // over him
    F.cut(1.22, V(0.7, 0.1, 3.6), V(-0.5, 1.15, 0), V(0.5, 0.1, 3.4), V(-0.15, 1.25, 0), 0.7, { fov: 46 }); F.at(1.24, () => sfx('whoosh', 1)); F.tw(1.23, 1.59, (u) => { k.position.set(mix(-1.8, 0.15, u), Math.sin(u * Math.PI * 0.62) * 1.5, 0.25); k.rotation.z = mix(0.55, -0.3, u); b.m.position.copy(k.position).add(V(0.35, 0.5, -0.4)); }, line); F.at(1.36, () => { F.want = 0.35; });
    const e = (R) => { const n = V(R.x, R.y, R.z), x = V(1, 0, 0).addScaledVector(n, -n.x).normalize(); return { n, x, y: new Vector3().crossVectors(x, n) }; }, stroke = (R, a0, a1, side) => { const E = e(R); return (u, m) => { const a = mix(a0, a1, u), d = E.x.clone().multiplyScalar(Math.sin(a) * side).addScaledVector(E.y, -Math.cos(a)), root = V(-0.75 * side, 0.62, 0.55); root.addScaledVector(E.n, R.w - root.dot(E.n)); m.position.copy(root); m.quaternion.setFromUnitVectors(V(0, 1, 0), d.normalize()); }; };
    const strikes = [[1.62, P, 1], [1.84, Q, -1], [2.06, plane(V(1, 0.08, 0.05), V(0, 0.6, 0)), 1]]; const eyes = [V(-0.5, 0.55, 2.3), V(0.6, 0.85, 2.1), V(0, 0.35, 2.2)];
    strikes.forEach(([t, R, side], i) => { F.at(t - 0.02, () => { F.slow(0.85); }); F.cut(t - 0.02, eyes[i], V(0, 0.7, 0), eyes[i].clone().multiplyScalar(0.94), V(0, 0.7, 0), 0.4, { fov: 38 }); F.tw(t - 0.01, t, () => { F.key.intensity = 4; F.rim.intensity = 5.5; k.position.set(3, 0, -0.6); k.rotation.z = 0; }); F.swing(b, t, t + 0.13, stroke(R, -1.9, 1.7, side)); F.at(t + 0.01, () => sfx('slash', 1)); F.at(t + 0.07, () => { F.shake = 0.7; F.flash(0.35, 0.3, 24, V(-0.2 * side, 0.7, 0.8)); F.spray(V(0, 0.6, 0.2), 46, V(side, 0.2, 0.5), 4.6); F.chip(V(0, 0.6, 0.18), 14, V(side * 0.6, 0.4, 0.6), 2, 0.024); }); });
    // nothing has happened
    F.at(2.28, () => { b.m.visible = false; F.open(true); F.u.open.value = 0; F.u.slit.value = 0; F.key.intensity = 14; F.rim.intensity = 4.6; k.position.set(0.5, 0, 1.6); F.slow(1); sfx('knock1', 0.9); F.puff(0.62, 1.6, 4, 0.4); }); F.cut(2.28, V(-0.8, 0.36, 7.4), V(0.2, 0.7, 0.8), V(-0.75, 0.36, 7.0), V(0.2, 0.71, 0.8), 1.5, { fov: 29, ease: line, on: V(0.62, 0.6, 1.6), open: 0.7 });
    F.cut(2.85, V(-0.5, 0.62, 2.5), V(0, 0.72, 0), V(-0.35, 0.66, 2.2), V(0, 0.74, 0), 1.1, { ease: line }); F.at(2.88, () => { sfx('ring', 0.6); F.u.hitAt.value.set(0, 0.62, 0.12); }); F.tw(2.88, 3.2, (u) => { F.u.slit.value = u; F.u.heat.value = 1.5 * u; F.u.core.value = 0.6; F.pulse = 4 * u; }); F.crack(V(0, 0.62, 0.12), 3.12, 3.42, 0.5, { heat: 1.5, burn: 0.0, core: 0.5 }); F.at(3.14, () => sfx('crack', 0.9));
    const ids = () => F.halves.map((q) => q.id); F.tw(3.2, 3.62, (u) => { for (const q of F.halves) { if (q.on) continue; const s = q.home.x >= 0 ? 1 : -1, top = q.home.y > 0.75 ? 1 : 0; q.mesh.position.copy(q.home).add(V((top ? 0.2 : 0.05 * s) * u, (top ? -0.13 : 0) * u, 0)); if (top) q.mesh.rotation.z = -0.12 * u; } }, in3);
    F.at(3.62, () => { sfx('shatter', 1); sfx('boom', 1); sfx('drum', 0.9); F.slow(0.1); F.shake = 1.3; F.flash(0.9, 0.6, 60, V(0, 0.7, 0.2)); for (const id of ids()) F.shatter(id, (c) => { const o = away(c.home, 1); c.v.copy(o).multiplyScalar(rnd(0.8, 2.4)); c.v.y = rnd(0.6, 3.6) * (0.35 + c.home.y); c.w.copy(spin(7)); }); F.head.v.set(-0.55, 3.1, 0.9); F.head.w.set(2.4, 0.6, 2.2); F.spray(V(0, 0.6, 0), 110, V(0, 0.4, 0), 5.4, F.fire, 0.007); F.chip(V(0, 0.6, 0), 60, V(0, 0.6, 0), 3.3, 0.035); F.puff(0, 0, 14, 0.9); });
    F.at(3.67, () => { F.want = 0.3; }); F.at(4.1, () => { F.want = 0.85; }); F.tw(3.62, 4.2, (u) => { F.floor.u.hit.value.set(0, 0, 2 * out5(u), 1.2); }, line); F.tw(4.2, 5.8, (u) => { F.floor.u.hit.value.w = 1.2 * (1 - u); }); F.release(3.62, { stay: 0.4, rise: 1.9, size: 1.3 }); F.tw(3.62, 4.6, (u) => { F.key.intensity = 14 + 26 * u; });
    F.cut(3.68, V(-0.95, 0.24, 7.2), V(0.18, 1.0, 0.4), V(-0.85, 0.3, 6.8), V(0.18, 0.97, 0.4), 2.2, { fov: 31, on: V(0.5, 0.6, 1.2), open: 0.7 }); F.cool(4.3, 6); F.at(5.15, () => F.rest(5.15, F.head, { side: -0.35 })); return 6.2;
  },
};

/**
 * Play it over the whole screen. o: { type, king: {x, y, color}, from: {x, y, color}, info: () => ({ sub, lines, next }), onOver }.
 * Returns { done, stop }: done settles with 'next' or 'board' when the person goes on.
 */
export function fall(r, o) {
  const F = new Film(r, o), wait = SCENES[o.type](F), cv = F.r.domElement; let finish, alive = true, last = 0, raf = 0;
  cv.className = 'mate-pic'; cv.setAttribute('aria-hidden', 'true');
  const go = h('button', { class: 'btn primary mate-next', attrs: { type: 'button' }, text: 'Next', on: { click: (e) => { e.stopPropagation(); leave('next'); } } });
  const words = h('div', { class: 'mate-words', attrs: { 'aria-live': 'polite' } }), end = h('div', { class: 'mate-end' }, words, go, h('button', { class: 'mate-back', attrs: { type: 'button' }, text: 'Look at the board', on: { click: (e) => { e.stopPropagation(); leave('board'); } } }));
  end.inert = true; const el = h('div', { class: 'mate-film', attrs: { role: 'dialog', 'aria-modal': 'true', 'aria-label': 'Checkmate' }, on: { click: () => show() } }, cv, h('div', { class: 'mate-shade' }), end);
  document.body.append(el); document.body.classList.add('has-mate'); const size = () => F.size(el.clientWidth, el.clientHeight); size(); window.addEventListener('resize', size); const back = () => { if (alive) { stop(); finish('board'); } }; window.addEventListener('hashchange', back); window.addEventListener('popstate', back);
  function show() { if (F.over || F.real < 0.4) return; F.over = F.real; end.inert = false; const say = o.info ? o.info() : {}; go.textContent = say.next || 'Next'; words.replaceChildren(h('strong', { text: 'Checkmate' }), h('span', { text: say.sub || 'Well done.' }), ...(say.lines || []).filter(Boolean).map((t) => h('small', { text: t }))); el.classList.add('over'); if (o.onOver) o.onOver(); setTimeout(() => go.focus({ preventScroll: true }), 50); }
  const tick = (t) => {
    if (!alive) return; raf = requestAnimationFrame(tick); if (asleep()) { last = 0; return; }
    if (F.over && F.real - F.over > 4 && t - last < 32) return; // it only drifts now: save the battery
    const dt = last ? Math.min(0.05, (t - last) / 1000) : 0.016; if (last) F.watch(t - last); last = t; F.step(dt); F.draw(); if (F.T >= wait) show();
  };
  function stop() { if (!alive) return; alive = false; cancelAnimationFrame(raf); window.removeEventListener('resize', size); window.removeEventListener('hashchange', back); window.removeEventListener('popstate', back); document.body.classList.remove('has-mate'); el.remove(); F.end(); }
  function leave(how) { if (!alive) return; el.classList.add('out'); setTimeout(() => { stop(); finish(how); }, 260); }
  const done = new Promise((r) => { finish = r; }); if (!o.hand) raf = requestAnimationFrame(tick);
  return { done, el, F, wait, show, stop() { stop(); finish('board'); } };
}

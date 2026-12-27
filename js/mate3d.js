// Checkmate, filmed: five short scenes in 3D on the board you just won on, one for each kind of piece that gives the mate.
// Queen: one stroke. Rook: a tower out of the sky. Bishop: light, until he breaks. Pawn: the crowd. Knight: one jump, against the moon.
// Each ends on the fallen king with "Checkmate" and a Next button, and stays there until you go on.
import {
  WebGLRenderer, Scene, PerspectiveCamera, Mesh, Group, Points, BufferGeometry, BufferAttribute, PlaneGeometry, SphereGeometry, CircleGeometry, CylinderGeometry, TorusGeometry,
  MeshStandardMaterial, MeshBasicMaterial, ShaderMaterial, CanvasTexture, Color, Vector3, SpotLight, PointLight, DirectionalLight, HemisphereLight, PMREMGenerator, Fog,
  AdditiveBlending, NormalBlending, DoubleSide, BackSide, PCFShadowMap, ACESFilmicToneMapping, SRGBColorSpace, DynamicDrawUsage,
} from '../vendor/three.js';
import { pieceGeometry, cut, shatter, woods, Body, U } from './solid.js';
import { h } from './util.js';
import { sfx } from './sfx.js';

const TAU = Math.PI * 2, rnd = (a, b) => a + Math.random() * (b - a), clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const smooth = (u) => u * u * (3 - 2 * u), out3 = (u) => 1 - (1 - u) ** 3, in3 = (u) => u ** 3, mix = (a, b, u) => a + (b - a) * u;
const NECK = (90.5 - 64.6) * U * 1.45, TOP = (90.5 - 7) * U * 1.45;

let gl = null; // one renderer for all scenes: phones only allow a few
function renderer() {
  if (gl) return gl;
  const r = new WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' });
  r.toneMapping = ACESFilmicToneMapping; r.toneMappingExposure = 1.12; r.outputColorSpace = SRGBColorSpace; r.shadowMap.enabled = true; r.shadowMap.type = PCFShadowMap;
  r.domElement.addEventListener('webglcontextlost', (e) => { e.preventDefault(); gl = null; });
  // what the polish reflects: a dark hall with a tall warm window, a cool one and a strip of lamps
  const s = new Scene(), wall = (w, t, c, k, x, y, z) => { const m = new Mesh(new PlaneGeometry(w, t), new MeshBasicMaterial({ color: new Color(c).multiplyScalar(k), side: DoubleSide })); m.position.set(x, y, z); m.lookAt(0, 0, 0); s.add(m); };
  s.add(new Mesh(new SphereGeometry(20, 16, 12), new MeshBasicMaterial({ color: '#0b0c10', side: BackSide })));
  wall(3.4, 7, '#ffd9a0', 9, -8, 4, 4); wall(2.2, 6, '#8fb4e8', 5, 8, 3, 1); wall(9, 0.7, '#ffe6c0', 7, 0, 8, -4); wall(12, 5, '#3a2a1c', 1, 0, -6, 0);
  const p = new PMREMGenerator(r); r.env = p.fromScene(s, 0.03).texture; p.dispose();
  return (gl = r);
}
/** Can this phone do it? Tried once. */
let able = null;
export function canFilm() { if (able === null) { try { renderer(); able = true; } catch { able = false; } } return able; }

const pic = (w, hgt, draw) => { const c = document.createElement('canvas'); c.width = w; c.height = hgt; draw(c.getContext('2d'), w, hgt); const t = new CanvasTexture(c); t.colorSpace = SRGBColorSpace; t.anisotropy = 8; return t; };

/** The board: your own colours, as lacquered wood. */
function boardPic(light, dark) {
  return pic(1024, 1024, (x) => {
    for (let r = 0; r < 8; r++) for (let c = 0; c < 8; c++) {
      x.save(); x.beginPath(); x.rect(c * 128, r * 128, 128, 128); x.clip(); x.fillStyle = (r + c) % 2 ? dark : light; x.fillRect(c * 128, r * 128, 128, 128);
      const flip = Math.random() < 0.5; for (let k = 0; k < 46; k++) { x.strokeStyle = `rgba(${(r + c) % 2 ? '10,8,4' : '70,46,20'},${rnd(0.03, 0.11)})`; x.lineWidth = rnd(0.6, 2.6); const a = rnd(0, 128), b = rnd(-9, 9); x.beginPath(); if (flip) { x.moveTo(c * 128 + a, r * 128); x.bezierCurveTo(c * 128 + a + b, r * 128 + 40, c * 128 + a - b, r * 128 + 90, c * 128 + a + b, r * 128 + 128); } else { x.moveTo(c * 128, r * 128 + a); x.bezierCurveTo(c * 128 + 40, r * 128 + a + b, c * 128 + 90, r * 128 + a - b, c * 128 + 128, r * 128 + a + b); } x.stroke(); }
      x.strokeStyle = 'rgba(0,0,0,.35)'; x.lineWidth = 2; x.strokeRect(c * 128, r * 128, 128, 128); x.restore();
    }
  });
}

// ---------- dust, sparks ----------
class Specks {
  constructor(n, soft) {
    this.n = n; this.list = []; const g = this.g = new BufferGeometry();
    for (const [k, s] of [['position', 3], ['tint', 4], ['size', 1]]) { const a = new BufferAttribute(new Float32Array(n * s), s); a.setUsage(DynamicDrawUsage); g.setAttribute(k, a); }
    this.obj = new Points(g, new ShaderMaterial({ transparent: true, depthWrite: false, blending: soft ? NormalBlending : AdditiveBlending, uniforms: { k: { value: 600 }, soft: { value: soft ? 1 : 0 } },
      vertexShader: 'attribute vec4 tint; attribute float size; uniform float k; varying vec4 c; void main(){ c = tint; vec4 p = modelViewMatrix * vec4(position, 1.); gl_Position = projectionMatrix * p; gl_PointSize = min(size * k / -p.z, 420.); }',
      fragmentShader: 'uniform float soft; varying vec4 c; float n(vec2 p){return fract(sin(dot(p,vec2(12.9,78.2)))*43758.5);} void main(){ vec2 q = gl_PointCoord * 2. - 1.; float d = length(q); if (d > 1.) discard; float a = soft > .5 ? smoothstep(1., 0., d) * (.72 + .28 * sin(q.x * 5. + c.a * 9.) * sin(q.y * 6.)) : pow(1. - d, 2.4) + smoothstep(.28, 0., d); gl_FragColor = vec4(c.rgb, c.a * a); }' }));
    this.obj.frustumCulled = false;
  }
  add(o) { if (this.list.length >= this.n) this.list.shift(); this.list.push({ t: 0, life: 1, drag: 1, g: 0, grow: 0, a: 1, ...o }); }
  step(dt, scale) {
    this.obj.material.uniforms.k.value = scale; const P = this.g.attributes.position.array, C = this.g.attributes.tint.array, S = this.g.attributes.size.array; let i = 0;
    this.list = this.list.filter((q) => (q.t += dt) < q.life);
    for (const q of this.list) {
      const e = Math.exp(-q.drag * dt); q.v.multiplyScalar(e); q.v.y -= q.g * dt; q.p.addScaledVector(q.v, dt); if (q.p.y < 0.01 && q.g) { q.p.y = 0.01; q.v.y *= -0.35; }
      const u = q.t / q.life, f = q.wink ? 0.5 + 0.5 * Math.sin(q.t * q.wink + q.p.x * 9) : 1; P.set([q.p.x, q.p.y, q.p.z], i * 3); C.set([q.c.r, q.c.g, q.c.b, q.a * f * Math.min(1, u * 12) * (1 - u) ** 1.3], i * 4); S[i] = q.s * (1 + q.grow * u); i++;
    }
    this.g.setDrawRange(0, i); for (const k of ['position', 'tint', 'size']) this.g.attributes[k].needsUpdate = true;
  }
}

/** The path of a blade: a curved sheet of light that is drawn from one end to the other. */
function blade(r, arc, wide, tint = '#ffd68c') {
  const n = 60, pos = new Float32Array((n + 1) * 6), uv = new Float32Array((n + 1) * 4), idx = [];
  for (let i = 0; i <= n; i++) { const a = -arc / 2 + (arc * i) / n, w = wide * Math.sin((i / n) * Math.PI) ** 0.8; for (const k of [0, 1]) { const q = r + (k ? w * 0.28 : -w); pos.set([Math.sin(a) * q, 0, Math.cos(a) * q], (i * 2 + k) * 3); uv.set([i / n, k], (i * 2 + k) * 2); } if (i < n) idx.push(i * 2, i * 2 + 1, i * 2 + 2, i * 2 + 1, i * 2 + 3, i * 2 + 2); }
  const g = new BufferGeometry(); g.setAttribute('position', new BufferAttribute(pos, 3)); g.setAttribute('uv', new BufferAttribute(uv, 2)); g.setIndex(idx);
  const m = new Mesh(g, new ShaderMaterial({ transparent: true, depthWrite: false, side: DoubleSide, blending: AdditiveBlending, uniforms: { p: { value: 0 }, o: { value: 1 }, c: { value: new Color(tint) } }, vertexShader: 'varying vec2 u; void main(){ u = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }',
    fragmentShader: 'uniform float p, o; uniform vec3 c; varying vec2 u; float h(float x){return fract(sin(x*91.7)*4375.5);} void main(){ float t = (p - u.x) / .62; if (t < 0. || t > 1.) discard; float edge = smoothstep(0., .8, u.y); float streak = .55 + .45 * h(floor(u.y * 26.)); float a = pow(1. - t, 1.6) * mix(.32 * streak, 1., pow(edge, 3.)); vec3 k = mix(c, vec3(1.), pow(edge, 5.) * (1. - t * .6)); gl_FragColor = vec4(k * 1.6, a * o * smoothstep(0., .06, u.x)); }' }));
  m.frustumCulled = false; return m;
}

class Film {
  constructor(o) {
    this.o = o; this.T = 0; this.real = 0; this.rate = 1; this.want = 1; this.cues = []; this.tweens = []; this.bodies = []; this.shake = 0; this.dead = false; this.trash = [];
    const s = this.scene = new Scene(); s.background = new Color('#0a0c11'); s.fog = new Fog('#1a1518', 7, 21); this.r = renderer(); s.environment = this.r.env;
    this.cam = new PerspectiveCamera(34, 1, 0.05, 60); this.eye = new Vector3(0, 0.9, 5); this.look = new Vector3(0, 0.6, 0);
    this.dust = new Specks(260, true); this.fire = new Specks(420, false); s.add(this.dust.obj, this.fire.obj);
    // light: one warm lamp high up on the left, a cold edge from behind, a breath from the front
    const key = this.key = new SpotLight('#ffdcae', 95, 0, 0.5, 0.55, 1.7); key.position.set(-3.4, 6.2, 3); key.target.position.set(0, 0.4, 0); key.castShadow = true; key.shadow.mapSize.set(1024, 1024); key.shadow.camera.near = 2; key.shadow.camera.far = 14; key.shadow.bias = -0.0004; key.shadow.normalBias = 0.02; key.shadow.radius = 4;
    const rim = this.rim = new DirectionalLight('#7fa6e6', 2.1); rim.position.set(3.5, 3, -5); this.sky = new HemisphereLight('#8a93a8', '#33241a', 0.5); this.pop = new PointLight('#ffcf86', 0, 9, 1.6); s.add(key, key.target, rim, this.sky, this.pop);
    // the board turned so that the attack comes from the side
    const k = o.king, f = o.from, d = Math.hypot(k.x - f.x, k.y - f.y) || 1, dx = (k.x - f.x) / d, dz = (k.y - f.y) / d; let th = Math.atan2(dz, dx); this.s = 1;
    const cz = -(3.5 - k.x) * Math.sin(th) + (3.5 - k.y) * Math.cos(th); if (cz > 0) { th += Math.PI; this.s = -1; }
    const G = this.board = new Group(); G.rotation.y = th; s.add(G);
    const top = new Mesh(new PlaneGeometry(8, 8), new MeshStandardMaterial({ map: this.keep(boardPic(o.light, o.dark)), roughness: 0.42, envMapIntensity: 0.5 })); top.rotation.x = -Math.PI / 2; top.position.set(3.5 - k.x, 0, 3.5 - k.y); top.receiveShadow = true;
    const frame = new Mesh(new PlaneGeometry(8.5, 8.5), new MeshStandardMaterial({ color: '#1d110a', roughness: 0.3, envMapIntensity: 0.8 })), brass = new Mesh(new PlaneGeometry(8.14, 8.14), new MeshStandardMaterial({ color: '#c99a4e', metalness: 1, roughness: 0.3 }));
    [[frame, -0.003], [brass, -0.0015]].forEach(([m, y]) => { m.rotation.x = -Math.PI / 2; m.position.set(3.5 - k.x, y, 3.5 - k.y); m.receiveShadow = true; }); G.add(top, frame, brass);
    // the hall around it: the board is set into a wide table, then the dark, and lamps a long way off
    const table = new Mesh(new CircleGeometry(16, 48), new MeshStandardMaterial({ color: '#4a2c1a', roughness: 0.38, envMapIntensity: 0.8, map: this.keep(pic(512, 512, (x) => { x.fillStyle = '#d8c0a8'; x.fillRect(0, 0, 512, 512); for (let i = 0; i < 260; i++) { x.strokeStyle = `rgba(${Math.random() < 0.5 ? '40,20,8' : '255,226,190'},${rnd(0.04, 0.16)})`; x.lineWidth = rnd(0.6, 3); const y = rnd(0, 512), b = rnd(-14, 14); x.beginPath(); x.moveTo(0, y); x.bezierCurveTo(170, y + b, 340, y - b, 512, y); x.stroke(); } })) })); table.rotation.x = -Math.PI / 2; table.position.y = -0.006; table.receiveShadow = true; s.add(table);
    const hall = this.hall = new Mesh(new SphereGeometry(30, 32, 16), new ShaderMaterial({ side: BackSide, depthWrite: false, fog: false, uniforms: { low: { value: new Color('#4a2a18') }, mid: { value: new Color('#1b1a26') }, top: { value: new Color('#07080d') } }, vertexShader: 'varying vec3 d; void main(){ d = normalize(position); gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }', fragmentShader: 'uniform vec3 low, mid, top; varying vec3 d; void main(){ float y = d.y + .04 * sin(d.x * 5.); vec3 c = mix(low, mid, smoothstep(-.04, .22, y)); c = mix(c, top, smoothstep(.16, .62, y)); c *= .55 + .75 * smoothstep(1.3, 0., abs(d.x) * 1.6 + (d.z > 0. ? 1. : 0.)); float g = fract(sin(dot(gl_FragCoord.xy, vec2(12.9898, 78.233))) * 43758.5453); gl_FragColor = vec4(c + (g - .5) * .012, 1.); }' })); hall.renderOrder = -2; s.add(hall);
    this.lamps = new Group(); for (let i = 0; i < 17; i++) { const m = new Mesh(new PlaneGeometry(1, 1), new MeshBasicMaterial({ map: this.spot || (this.spot = this.keep(pic(128, 128, (x) => { const g = x.createRadialGradient(64, 64, 0, 64, 64, 62); g.addColorStop(0, '#777'); g.addColorStop(0.7, '#999'); g.addColorStop(0.86, '#ddd'); g.addColorStop(1, '#000'); x.fillStyle = g; x.fillRect(0, 0, 128, 128); }))), color: ['#ffb765', '#ffd59a', '#f08f45', '#9fb6e8'][i % 4], transparent: true, opacity: rnd(0.08, 0.3), blending: AdditiveBlending, depthWrite: false, fog: false })); m.scale.setScalar(rnd(0.35, 1.1)); m.position.set(rnd(-9, 9), rnd(0.9, 5.5), rnd(-15, -11)); this.lamps.add(m); } s.add(this.lamps);
    this.mats = { w: woods('w'), b: woods('b') };
    for (const p of o.pieces) { // everyone else watches from where they stand, unless they'd be in the way
      const x = p.x - k.x, z = p.y - k.y, X = x * Math.cos(th) + z * Math.sin(th), Z = -x * Math.sin(th) + z * Math.cos(th); if (Z > -0.9 && !(Z < 0.6 && Math.abs(X) > 4.6)) continue;
      if (Math.hypot(X, Z) < 1.2) continue; const m = new Mesh(pieceGeometry(p.type, 1.45, 24), this.mats[p.color][0]); m.position.set(x, 0, z); m.rotation.y = -th + (p.type === 'n' ? rnd(-0.4, 0.4) : 0); m.castShadow = m.receiveShadow = true; G.add(m);
    }
    for (let i = 0; i < 46; i++) this.fire.add({ p: new Vector3(rnd(-3, 3), rnd(0.2, 3), rnd(-3, 2)), v: new Vector3(rnd(-0.05, 0.05), rnd(-0.02, 0.03), 0), c: new Color('#ffdba0'), s: rnd(0.012, 0.03), a: 0.5, life: 60, drag: 0, wink: rnd(0.6, 2) });
    this.kingGeo = pieceGeometry('k'); this.km = woods(o.king.color, { glow: 1 }); this.king = this.put(this.kingGeo, this.km[0]);
  }
  keep(x) { this.trash.push(x); return x; }
  put(g, m, x = 0, y = 0, z = 0, sc = 1) { const q = new Mesh(g, m); q.position.set(x, y, z); q.scale.setScalar(sc); q.castShadow = q.receiveShadow = true; this.scene.add(q); return q; }
  hero(x, z, type = this.o.type) { const m = this.put(pieceGeometry(type), this.mats[this.o.from.color][0], x, 0, z); if (type === 'n') m.rotation.y = this.s > 0 ? Math.PI : 0; return m; } // the horse is drawn looking left
  body(g, mats, o) { const b = new Body(g, mats, o); this.scene.add(b.mesh); this.bodies.push(b); this.trash.push(b.mesh.geometry); b.onHit = (v) => { if (v > 1 && b.age - (b.said || -1) > 0.12) { b.said = b.age; sfx(b.big ? 'topple' : `knock${1 + Math.floor(Math.random() * 3)}`, clamp(v / 5, 0.12, b.big ? 1 : 0.6)); if (b.big) { this.shake = Math.max(this.shake, clamp(v / 9, 0, 0.35)); this.puff(b.mesh.position.x, b.mesh.position.z, 7, 0.5); } } }; return b; }
  at(T, fn) { this.cues.push([T, fn]); this.cues.sort((a, b) => a[0] - b[0]); }
  /** Between two moments of the scene: fn(0…1). wall: in real seconds from the moment it's called, not slowed down with the rest. */
  tw(a, b, fn, ease = smooth) { this.tweens.push({ a, b, fn, ease, wall: false }); }
  now(sec, fn, ease = smooth) { this.tweens.push({ a: this.real, b: this.real + sec, fn, ease, wall: true }); }
  slow(k, jump = true) { this.want = k; if (jump) this.rate = k; }
  puff(x, z, n, r, y = 0.05) { for (let i = 0; i < n; i++) { const a = rnd(0, TAU), v = rnd(0.5, 1.6) * r * 2; this.dust.add({ p: new Vector3(x + Math.cos(a) * r * 0.4, y + rnd(0, 0.1), z + Math.sin(a) * r * 0.4), v: new Vector3(Math.cos(a) * v, rnd(0.1, 0.55), Math.sin(a) * v), c: new Color('#b7a288').multiplyScalar(rnd(0.35, 0.7)), s: rnd(0.25, 0.6) * (0.6 + r), a: 0.34, grow: 1.8, drag: 2.6, life: rnd(0.9, 2.1) }); } }
  sparks(x, y, z, n, dir, pow, c = '#ffc56b') { for (let i = 0; i < n; i++) this.fire.add({ p: new Vector3(x, y, z), v: new Vector3(dir.x * pow * rnd(0.2, 1) + rnd(-1, 1) * pow * 0.3, dir.y * pow * rnd(0.2, 1) + rnd(-0.4, 1) * pow * 0.3, dir.z * pow * rnd(0.2, 1) + rnd(-1, 1) * pow * 0.3), c: new Color(c).lerp(new Color('#fff3da'), Math.random() * 0.6), s: rnd(0.025, 0.07), g: 5, drag: 0.8, life: rnd(0.35, 1.2), a: 1 }); }
  flash(sec, power, color = '#ffe9c4', x = 0, y = 0.8, z = 0.8) { this.pop.color.set(color); this.pop.position.set(x, y, z); this.now(sec, (u) => { this.pop.intensity = power * (1 - u) ** 2; }, (u) => u); }
  /** Move the camera: from where it is to eye/look, between two moments. */
  shot(a, b, eye, look, ease = smooth) { let e0 = null, l0 = null; this.tw(a, b, (u) => { if (!e0) { e0 = this.eye.clone(); l0 = this.look.clone(); } this.eye.lerpVectors(e0, eye, u); this.look.lerpVectors(l0, look, u); }, ease); }
  split(n, d) { const [a, b] = cut(this.kingGeo, n, d); this.scene.remove(this.king); return [this.body(a, this.km), this.body(b, this.km)]; }

  step(dt) {
    this.real += dt; this.rate += (this.want - this.rate) * clamp(dt * 7); const d = dt * this.rate; this.T += d;
    while (this.cues.length && this.cues[0][0] <= this.T) this.cues.shift()[1]();
    this.tweens = this.tweens.filter((w) => { const t = w.wall ? this.real : this.T; if (t < w.a) return true; const u = clamp((t - w.a) / (w.b - w.a || 1e-6)); w.fn(w.ease(u)); return u < 1; });
    for (let left = d; left > 1e-6; left -= 1 / 240) for (const b of this.bodies) b.step(Math.min(left, 1 / 240));
    this.shake *= Math.exp(-5.5 * dt); if (this.each) this.each(d, dt);
    const H = this.r.domElement.height; this.dust.step(d, H * 1.6); this.fire.step(d, H * 1.6);
    const A = this.cam.aspect, far = A < 1 ? 1 + (1 - A) * 0.85 : 1, sway = this.over ? Math.sin((this.real - this.over) * 0.22) : 0, dir = this.eye.clone().sub(this.look).multiplyScalar(far); dir.applyAxisAngle(new Vector3(0, 1, 0), sway * 0.16);
    const k = this.shake * 0.16, L = this.look.clone(); if (this.lift) L.y -= this.lift * far; this.cam.position.copy(L).add(dir).add(new Vector3(rnd(-k, k), rnd(-k, k), rnd(-k, k) * 0.5)); this.cam.position.y = Math.max(0.12, this.cam.position.y); this.cam.lookAt(L); this.cam.rotateZ(rnd(-k, k) * 0.25);
  }
  size(w, hgt) { this.r.setPixelRatio(Math.min(w < 700 ? 1.75 : 1.5, window.devicePixelRatio || 1)); this.r.setSize(w, hgt, false); this.cam.aspect = w / hgt; this.cam.updateProjectionMatrix(); }
  draw() { this.r.render(this.scene, this.cam); }
  end() { this.dead = true; this.trash.forEach((x) => x.dispose()); this.dust.g.dispose(); this.fire.g.dispose(); this.key.shadow.map?.dispose(); }
}

const V = (x, y, z) => new Vector3(x, y, z);
/** The last picture: close to what's left of him. b: the body to look at. */
function rest(F, b, T, { side = 0.9, far = 3.1, high = 1.15, near = 0.8 } = {}) {
  let e0 = null, l0 = null; const s = F.s;
  F.tw(T, T + 1.5, (u) => { if (!e0) { e0 = F.eye.clone(); l0 = F.look.clone(); } const p = b.mesh.position, look = V(p.x * near, Math.min(0.42, p.y + 0.16), p.z * 0.7), eye = V(look.x - s * side, high, look.z + far); F.eye.lerpVectors(e0, eye, u); F.look.lerpVectors(l0, look, u); F.lift = 0.3 * u; });
}

const SCENES = {
  /** One stroke, a held breath, and then his head slides off. */
  q(F) {
    const s = F.s, q = F.hero(-3.7 * s, -1.5), tilt = 0.3, n = V(s * Math.sin(tilt), Math.cos(tilt), 0); F.eye.set(-0.7 * s, 0.72, 4.7); F.look.set(0, 0.8, 0);
    F.shot(0, 0.95, V(-0.35 * s, 0.7, 3.7), V(0, 0.82, 0)); F.at(0.05, () => sfx('drum', 0.5)); F.at(0.42, () => { sfx('draw', 0.8); F.sparks(q.position.x, 1.25, q.position.z + 0.3, 5, V(0, 1, 0), 0.4, '#ffffff'); });
    const ghosts = [1, 2, 3, 4].map((i) => { const m = new MeshBasicMaterial({ color: '#ffb457', transparent: true, opacity: 0, blending: AdditiveBlending, depthWrite: false }), g = F.put(pieceGeometry('q', 1.45, 24), m); g.castShadow = false; return { g, m, i }; });
    const path = (u) => V(mix(-3.7, 1.55, u) * s, Math.sin(u * Math.PI) * 0.16, mix(-1.5, -0.05, Math.min(1, u * 1.5)) + Math.sin(u * Math.PI) * 0.55 - Math.max(0, u - 0.7) * 1.9);
    F.tw(0.74, 1.04, (u) => { q.position.copy(path(u)); q.rotation.z = -s * Math.sin(u * Math.PI) * 0.42; for (const { g, m, i } of ghosts) { const k = clamp(u - i * 0.055); g.position.copy(path(k)); g.rotation.z = q.rotation.z; m.opacity = u < 1 && k > 0 ? 0.13 / i : 0; } }, (u) => u);
    F.at(0.8, () => sfx('slash', 1));
    F.at(0.9, () => {
      const [head, stump] = F.split(n, n.dot(V(0, NECK, 0))); F.slow(0.07); F.shake = 0.5; F.flash(0.45, 7, '#fff1d6', -0.9 * s, 0.9, 1.3);
      const b = blade(1.75, 2.9, 0.55); b.position.set(-0.1 * s, NECK + 0.02, -1.15); b.rotation.set(0.62, 0, -s * tilt); b.position.y += 0.96; b.scale.x = s; F.scene.add(b); F.now(0.5, (u) => { b.material.uniforms.p.value = u * 1.62; }, (u) => 1 - (1 - u) ** 1.5); F.now(0.7, (u) => { b.material.uniforms.o.value = u < 1 ? 1 : 0; b.visible = u < 1; });
      F.sparks(0, NECK, 0.15, 60, V(s, 0.1, 0.3), 4.4); for (let i = 0; i < 26; i++) F.dust.add({ p: V(0, NECK, 0.1), v: V(s * rnd(0.3, 2.4), rnd(-0.3, 0.8), rnd(-0.5, 0.9)), c: new Color('#caa06c'), s: rnd(0.03, 0.09), g: 3, drag: 0.9, life: rnd(0.5, 1.1), a: 0.9 });
      const base = head.mesh.position.clone(), way = V(s * Math.cos(tilt), -Math.sin(tilt), 0);
      F.at(0.945, () => F.slow(0.5, false)); // you see that nothing has happened yet
      F.tw(1.22, 1.62, (u) => { if (head.on) return; head.mesh.position.copy(base).addScaledVector(way, u * 0.2); head.mesh.rotation.z = -s * u * 0.12; if (u >= 1) { head.on = true; head.big = true; head.v.copy(way).multiplyScalar(0.85); head.v.z = 0.42; head.w.set(0.5, s * 0.5, -s * 2.5); stump.on = true; stump.w.set(0, 0, s * 0.35); F.want = 0.62; } }, in3);
      F.at(2.3, () => { F.want = 1; }); F.shot(1.05, 1.9, V(0.2 * s, 0.85, 3.9), V(0.25 * s, 0.55, 0)); rest(F, head, 2.0, { side: 0.8 });
    });
    return 4.2;
  },

  /** The light above him goes. He looks up. */
  r(F) {
    const s = F.s, k = 1.5, tower = F.put(pieceGeometry('r'), F.mats[F.o.from.color][0], 0, 9, 0, k); F.eye.set(-1.5 * s, 0.34, 4.1); F.look.set(0, 1.0, 0); F.at(0.05, () => sfx('drum', 0.7)); F.at(0.55, () => sfx('drum', 0.9));
    F.shot(0, 1.0, V(-1.0 * s, 0.26, 3.7), V(0, 1.25, 0)); F.tw(0.35, 1.0, (u) => { F.key.intensity = 95 * (1 - 0.72 * u); }); F.tw(0.5, 1.02, (u) => { F.king.position.x = Math.sin(u * 60) * 0.012 * u; F.king.rotation.z = Math.sin(u * 47) * 0.014 * u; }, (u) => u);
    F.tw(0.72, 1.06, (u) => { tower.position.y = 9 * (1 - u * u); }, (u) => u); F.at(0.76, () => sfx('whoosh', 0.9));
    F.at(1.055, () => {
      F.tw(1.055, 1.2, () => { tower.position.y = 0; }); tower.position.y = 0; F.scene.remove(F.king); sfx('slam', 1); sfx('crack', 0.8); F.slow(0.1); F.shake = 1.5; F.key.intensity = 95; F.flash(0.5, 15, '#ffd9a0', 0, 0.25, 1.5); F.at(1.09, () => F.slow(0.42, false)); F.at(1.6, () => { F.want = 1; });
      const [hg, sg] = cut(F.kingGeo, V(0, 1, 0), NECK), head = F.body(hg, F.km); head.on = head.big = true; head.mesh.position.set(s * 0.4, 0.35, 0.55); head.v.set(s * 0.32, 2.9, 0.62); head.w.set(rnd(3, 5), rnd(-2, 2), -s * 3);
      for (const g of shatter(sg, 13)) { const b = F.body(g, F.km), p = b.mesh.position, a = Math.atan2(p.z, p.x) + rnd(-0.4, 0.4); p.x += Math.cos(a) * 0.55; p.z += Math.sin(a) * 0.55; p.y = rnd(0.06, 0.3); b.on = true; b.v.set(Math.cos(a) * rnd(1.4, 3.6), rnd(0.8, 3.4), Math.sin(a) * rnd(1.2, 3)); b.w.set(rnd(-12, 12), rnd(-12, 12), rnd(-12, 12)); }
      F.puff(0, 0, 46, 1.25); F.puff(0, 0, 18, 0.7, 0.25); F.sparks(0, 0.1, 0.5, 40, V(0, 0.5, 0.4), 4.5);
      const crack = F.keep(pic(1024, 1024, (x) => { x.strokeStyle = 'rgba(8,5,3,.9)'; x.lineCap = 'round'; for (let i = 0; i < 13; i++) { let a = (i / 13) * TAU + rnd(-0.2, 0.2), px = 512, py = 512, w = rnd(7, 13); for (let j = 0; j < 9; j++) { const l = rnd(24, 66), nx = px + Math.cos(a) * l, ny = py + Math.sin(a) * l; x.lineWidth = w; x.beginPath(); x.moveTo(px, py); x.lineTo(nx, ny); x.stroke(); if (Math.random() < 0.45) { const b = a + rnd(0.5, 1) * (Math.random() < 0.5 ? 1 : -1); x.lineWidth = w * 0.5; x.beginPath(); x.moveTo(nx, ny); x.lineTo(nx + Math.cos(b) * l, ny + Math.sin(b) * l); x.stroke(); } px = nx; py = ny; a += rnd(-0.45, 0.45); w *= 0.76; } } }));
      const c = new Mesh(new PlaneGeometry(4.6, 4.6), new MeshStandardMaterial({ map: crack, transparent: true, roughness: 1, polygonOffset: true, polygonOffsetFactor: -2 })); c.rotation.x = -Math.PI / 2; c.position.y = 0.004; c.receiveShadow = true; F.scene.add(c);
      F.shot(1.06, 1.5, V(-0.7 * s, 0.6, 4.4), V(0.1 * s, 0.7, 0), out3); rest(F, head, 2.0, { side: 0.6, far: 3.7, high: 0.95 });
    });
    return 4.2;
  },

  /** Light finds every crack in him. */
  b(F) {
    const s = F.s, b = F.hero(-2.6 * s, -0.7), at = V(-2.6 * s, 1.35, -0.7), to = V(0, 0.75, 0); F.eye.set(0.6 * s, 0.8, 5.2); F.look.set(-0.5 * s, 0.75, 0); F.key.intensity = 60; F.sky.intensity = 0.3;
    F.shot(0, 1.7, V(0.35 * s, 0.75, 3.5), V(0, 0.75, 0)); F.at(0.1, () => sfx('boom', 0.45)); F.at(0.45, () => sfx('choir', 1));
    const L = at.distanceTo(to) + 1.2, cone = new Mesh(new CylinderGeometry(0.5, 0.05, L, 32, 1, true), new ShaderMaterial({ transparent: true, depthWrite: false, side: DoubleSide, blending: AdditiveBlending, uniforms: { p: { value: 0 }, t: { value: 0 } }, vertexShader: 'varying vec2 u; varying vec3 n, w; void main(){ u = uv; vec4 q = modelViewMatrix * vec4(position, 1.); n = normalize(normalMatrix * normal); w = normalize(-q.xyz); gl_Position = projectionMatrix * q; }', fragmentShader: 'uniform float p, t; varying vec2 u; varying vec3 n, w; void main(){ if (u.y > p) discard; float f = pow(abs(dot(n, w)), 1.7); float r = .7 + .3 * sin(u.x * 60. + t * 3.) * sin(u.x * 23. - t * 2.); gl_FragColor = vec4(1., .86, .6, f * r * .34 * smoothstep(1., .55, u.y)); }' }));
    cone.position.copy(at).lerp(to, 0.5 * (L / (L - 1.2))); cone.quaternion.setFromUnitVectors(V(0, 1, 0), to.clone().sub(at).normalize()); F.scene.add(cone);
    F.tw(0.45, 0.8, (u) => { cone.material.uniforms.p.value = u * 1.01; }); F.tw(0.45, 1.75, (u) => { F.pop.color.set('#ffd48a'); F.pop.position.set(-0.8 * s, 0.95, 0.7); F.pop.intensity = 9 * u; });
    const [hg, sg] = cut(F.kingGeo, V(0, 1, 0), NECK), parts = []; let head = null; F.at(0.02, () => { const list = [hg, ...shatter(sg, 12)]; list.forEach((g, i) => { const q = F.body(g, F.km); q.home = q.mesh.position.clone(); q.mesh.visible = false; if (!i) { head = q; q.big = true; } parts.push(q); }); });
    F.at(0.85, () => { F.scene.remove(F.king); parts.forEach((q) => { q.mesh.visible = true; }); sfx('crack', 0.7); }); F.at(1.2, () => { sfx('crack', 0.9); F.shake = 0.25; }); F.at(1.5, () => { sfx('crack', 1); F.shake = 0.4; });
    F.tw(0.85, 1.75, (u) => { F.km[1].emissiveIntensity = 3.4 * u; F.km[0].emissiveIntensity = 0.16 * u; for (const q of parts) { const d = V(q.home.x, (q.home.y - 0.6) * 0.5, q.home.z); q.mesh.position.copy(q.home).addScaledVector(d, 0.02 + 0.16 * u * u).add(V(rnd(-1, 1), rnd(-1, 1), rnd(-1, 1)).multiplyScalar(0.004 * u)); } if (Math.random() < 0.5) F.sparks(rnd(-0.2, 0.2), rnd(0.2, 1.2), 0.25, 1, V(0, 1, 0.3), 1); }, (u) => u);
    F.at(1.76, () => {
      sfx('shatter', 1); sfx('drum', 0.8); F.slow(0.07); F.shake = 0.9; F.flash(1.1, 70, '#ffe2a8', 0, 0.8, 0.4); F.at(1.83, () => F.slow(0.4, false)); F.at(2.5, () => { F.want = 1; });
      for (const q of parts) { const p = q.mesh.position, a = Math.atan2(p.z + 0.02, p.x + rnd(-0.05, 0.05)); q.on = true; q.v.set(Math.cos(a) * rnd(1, 2.8), rnd(1.2, 3.8), Math.sin(a) * rnd(0.8, 2) + 0.4); q.w.set(rnd(-7, 7), rnd(-7, 7), rnd(-7, 7)); } head.v.set(s * 0.55, 3.3, 0.75); head.w.set(1.6, 0.6, -s * 2.6);
      F.sparks(0, 0.7, 0.1, 150, V(0, 0.25, 0.2), 5, '#ffd27a'); F.puff(0, 0, 10, 0.6, 0.4); F.tw(1.76, 1.9, (u) => { cone.material.uniforms.p.value = 1.01 * (1 - u); }); F.tw(1.9, 3.4, (u) => { F.km[1].emissiveIntensity = 3.4 * (1 - u); F.km[0].emissiveIntensity = 0.16 * (1 - u); }); F.tw(1.9, 3, (u) => { F.key.intensity = 60 + 35 * u; F.sky.intensity = 0.3 + 0.2 * u; });
      F.shot(1.77, 2.2, V(0.3 * s, 0.85, 4.6), V(0, 0.8, 0), out3); rest(F, head, 2.7, { side: 0.9, far: 3.2 });
    });
    F.each = (d, dt) => { cone.material.uniforms.t.value += dt; }; return 5.2;
  },

  /** Small steps, from every side. */
  p(F) {
    const s = F.s, col = F.mats[F.o.from.color][0]; F.eye.set(1.6 * s, 0.6, 5.4); F.look.set(0, 0.6, 0); F.shot(0, 1.6, V(0.5 * s, 0.72, 4.3), V(0, 0.62, 0));
    const crowd = []; for (let i = 0; i < 11; i++) { const a = Math.PI * (1.06 + (i / 10) * 0.88), m = F.put(pieceGeometry('p', 1.45, 28), col); crowd.push({ m, a, r0: 4.4 + (i % 3) * 0.35, r1: 1.35 + (i % 2) * 0.45 }); }
    const lead = F.hero(-3.4 * s, 0.25); const hop = (m, x0, z0, x1, z1, hgt) => (u) => { m.position.set(mix(x0, x1, u), Math.sin(u * Math.PI) * hgt, mix(z0, z1, u)); m.rotation.z = Math.sin(u * Math.PI * 2) * 0.06; };
    for (const c of crowd) { const pos = (k) => { const r = mix(c.r0, c.r1, k); return [Math.cos(c.a) * r, Math.sin(c.a) * r * 0.9]; }; const [a, b] = pos(0); c.m.position.set(a, 0, b); for (let j = 0; j < 3; j++) { const t = 0.2 + j * 0.42 + (c.r0 % 0.35) * 0.2, [x0, z0] = pos(j / 3), [x1, z1] = pos((j + 1) / 3); F.tw(t, t + 0.3, hop(c.m, x0, z0, x1, z1, 0.32)); } }
    for (let j = 0; j < 3; j++) { F.tw(0.2 + j * 0.42, 0.5 + j * 0.42, hop(lead, (-3.4 + j * 0.65) * s, 0.25, (-3.4 + (j + 1) * 0.65) * s, 0.25, 0.32)); F.at(0.48 + j * 0.42, () => { sfx('knock1', 0.9); sfx('knock2', 0.7); sfx('drum', 0.5 + j * 0.2); F.shake = 0.12 + j * 0.08; for (const c of crowd) F.puff(c.m.position.x, c.m.position.z, 1, 0.25); }); }
    F.tw(1.3, 1.6, (u) => { F.king.rotation.y = Math.sin(u * 14) * 0.25 * (1 - u); });
    F.tw(1.62, 1.9, (u) => { lead.position.set(mix(-1.45, -0.42, u) * s, Math.sin(u * Math.PI * 0.62) * 0.75, 0.25 - 0.2 * u); lead.rotation.z = -s * u * 0.5; }, in3); F.at(1.7, () => sfx('whoosh', 0.8));
    F.at(1.9, () => {
      F.scene.remove(F.king); const k = F.body(F.kingGeo, F.km, { bounce: 0.22, grip: 0.7 }); k.on = k.big = true; k.v.set(s * 0.95, 0.75, 0.25); k.w.set(0.35, s * 0.3, -s * 3.1); sfx('hit3', 1); F.slow(0.1); F.shake = 0.7; F.flash(0.4, 7, '#ffdca8', -0.3 * s, 0.9, 1.4); F.sparks(-0.25 * s, 0.85, 0.2, 30, V(s, 0.4, 0.3), 3); F.at(1.93, () => F.slow(0.45, false)); F.at(2.5, () => { F.want = 1; });
      const x0 = lead.position.x, y0 = lead.position.y, z0 = lead.position.z; F.tw(1.92, 2.3, (u) => { lead.position.set(mix(x0, -0.55 * s, u), Math.max(0, mix(y0, 0, u * u) + Math.sin(u * Math.PI) * 0.12), mix(z0, -0.1, u)); lead.rotation.z = -s * 0.5 * (1 - u); });
      const gold = new MeshStandardMaterial({ color: '#e2ad4b', metalness: 1, roughness: 0.24, envMapIntensity: 1.5 }), cr = new Group(), band = new Mesh(new TorusGeometry(0.125, 0.02, 10, 32), gold); band.rotation.x = Math.PI / 2; cr.add(band); for (let i = 0; i < 6; i++) { const a = (i / 6) * TAU, t = new Mesh(new CylinderGeometry(0.004, 0.034, 0.13, 6), gold); t.position.set(Math.cos(a) * 0.13, 0.07, Math.sin(a) * 0.13); const q = new Mesh(new SphereGeometry(0.02, 10, 8), gold); q.position.set(Math.cos(a) * 0.13, 0.145, Math.sin(a) * 0.13); cr.add(t, q); } cr.traverse((m) => { m.castShadow = true; }); F.scene.add(cr); cr.visible = false;
      const head = (90.5 - 25) * U * 1.45; F.tw(1.92, 3.0, (u) => { cr.visible = true; cr.position.set(mix(0.1 * s, -0.55 * s, u), mix(1.35, head, u) + Math.sin(u * Math.PI) * 1.15, mix(0.1, -0.1, u)); cr.rotation.set(u * TAU * 2, u * 3, 0); if (u >= 1) cr.rotation.set(0, 0.4, 0.05); }, (u) => u); F.at(3.0, () => { sfx('ring', 0.9); F.sparks(-0.55 * s, head + 0.1, 0, 16, V(0, 1, 0.2), 1.1, '#ffe2a0'); });
      for (const [i, c] of crowd.entries()) for (let j = 0; j < 3; j++) { const t = 3.05 + j * 0.42 + (i % 4) * 0.06; F.tw(t, t + 0.34, (u) => { c.m.position.y = Math.sin(u * Math.PI) * 0.26; }); } F.at(3.25, () => sfx('knock1', 0.5)); F.at(3.7, () => sfx('knock2', 0.5));
      F.shot(1.9, 2.4, V(0.1 * s, 0.9, 4.5), V(0.2 * s, 0.6, 0)); rest(F, k, 2.6, { side: 0.25, far: 5.4, high: 1.3, near: 0.0 });
    });
    return 4.9;
  },

  /** The moon, one jump, and a line down the middle of him. */
  n(F) {
    const s = F.s, scene = F.scene; F.key.color.set('#aebfe6'); F.key.intensity = 26; F.rim.intensity = 4.6; F.rim.color.set('#a9c4f4'); F.rim.position.set(0.5, 3.4, -6); F.sky.intensity = 0.32; scene.fog.color.set('#0c1220'); F.lamps.visible = false; F.hall.material.uniforms.low.value.set('#22304f'); F.hall.material.uniforms.mid.value.set('#121a30'); F.hall.material.uniforms.top.value.set('#060912');
    const moon = new Mesh(new CircleGeometry(2.5, 64), new MeshBasicMaterial({ fog: false, map: F.keep(pic(512, 512, (x) => { const g = x.createRadialGradient(220, 210, 30, 256, 256, 260); g.addColorStop(0, '#fff8e2'); g.addColorStop(0.75, '#e6dcc0'); g.addColorStop(1, '#b9ae93'); x.fillStyle = g; x.fillRect(0, 0, 512, 512); for (let i = 0; i < 46; i++) { const r = rnd(5, 44), px = rnd(20, 492), py = rnd(20, 492), q = x.createRadialGradient(px, py, 0, px, py, r); q.addColorStop(0, `rgba(120,112,94,${rnd(0.12, 0.34)})`); q.addColorStop(0.8, 'rgba(120,112,94,.1)'); q.addColorStop(1, 'rgba(120,112,94,0)'); x.fillStyle = q; x.fillRect(0, 0, 512, 512); } })) })); moon.position.set(0, -1.5, -10); scene.add(moon);
    const halo = new Mesh(new PlaneGeometry(13, 13), new ShaderMaterial({ transparent: true, depthWrite: false, fog: false, blending: AdditiveBlending, vertexShader: 'varying vec2 u; void main(){ u = uv * 2. - 1.; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }', fragmentShader: 'varying vec2 u; void main(){ float d = length(u); gl_FragColor = vec4(.62, .72, .95, .42 * pow(max(0., 1. - d), 2.2)); }' })); moon.add(halo); halo.position.z = -0.1;
    F.eye.set(0.2 * s, 0.35, 5.6); F.look.set(0, 1.1, 0); F.shot(0, 1.25, V(0, 0.32, 4.4), V(0, 1.2, 0)); F.tw(0, 1.3, (u) => { moon.position.y = mix(-1.5, 3.1, u); }, out3);
    for (let i = 0; i < 60; i++) F.fire.add({ p: V(rnd(-9, 9), rnd(2, 9), -11.5), v: V(0, 0, 0), c: new Color('#cfdcff'), s: rnd(0.03, 0.08), a: 0.8, life: 60, drag: 0, wink: rnd(0.5, 3) });
    const k = F.hero(-4.3 * s, 0.12); F.at(0.1, () => sfx('boom', 0.6)); [0.72, 0.9, 1.08].forEach((t, j) => { F.at(t, () => { sfx('knock2', 0.6 + j * 0.2); F.puff(k.position.x, k.position.z, 4, 0.35); }); F.tw(t, t + 0.18, (u) => { k.position.x = mix(-4.3 + j * 0.72, -4.3 + (j + 1) * 0.72, u) * s; k.position.y = Math.sin(u * Math.PI) * 0.16; }, (u) => u); });
    F.at(1.24, () => sfx('whoosh', 1)); F.tw(1.26, 2.0, (u) => { k.position.x = mix(-2.14, 1.5, u) * s; k.position.y = Math.sin(u * Math.PI) * 1.62; k.position.z = mix(0.12, -0.45, u); k.rotation.z = s * mix(0.62, -0.5, u); }, (u) => u); F.at(1.46, () => { F.want = 0.3; });
    F.at(1.58, () => sfx('slash', 1));
    F.at(1.63, () => {
      const a = 0.03 * s, n = V(Math.cos(a), Math.sin(a), 0), [r, l] = F.split(n, n.dot(V(0.004, 0.75, 0))); F.slow(0.045); F.shake = 0.35; F.flash(0.6, 11, '#dfe9ff', 0, 0.9, 1.6);
      const b = blade(1.5, 2.7, 0.5, '#a9c8ff'); b.position.set(0, 0.85, 0.35); b.rotation.set(Math.PI / 2, 0, 0); b.rotation.order = 'ZXY'; b.rotation.set(0, Math.PI / 2, Math.PI / 2 + a); b.position.x = -1.1 * s; b.scale.z = s; F.scene.add(b); F.now(0.5, (u) => { b.material.uniforms.p.value = u * 1.62; }, out3); F.now(0.75, (u) => { b.visible = u < 1; });
      const line = new Mesh(new PlaneGeometry(0.02, 2.4), new MeshBasicMaterial({ color: '#f2f7ff', transparent: true, blending: AdditiveBlending, depthTest: false })); line.position.set(0, 0.75, 0.42); line.rotation.z = a; F.scene.add(line); F.now(0.7, (u) => { line.scale.set(1 - u, 0.4 + u * 1.2, 1); line.material.opacity = 1 - u; line.visible = u < 1; }, out3);
      F.sparks(0, 1.2, 0.2, 60, V(0, -0.7, 0.4), 3.6, '#bcd4ff'); F.at(1.675, () => F.slow(0.5, false));
      F.at(1.95, () => { for (const [q, d] of [[r, 1], [l, -1]]) { q.on = q.big = true; q.grip = 0.7; q.v.set(d * 0.3, 0.25, 0.05); q.w.set(rnd(-0.2, 0.2), d * 0.3, -d * 3.3); } }); F.at(2.0, () => { sfx('knock1', 1); F.puff(1.5 * s, -0.45, 14, 0.5); F.shake = 0.45; F.tw(2.0, 2.25, (u) => { k.position.y = 0; k.rotation.z = -s * 0.5 * (1 - u); }); }); F.at(2.5, () => { F.want = 1; });
      F.tw(2.1, 3.2, (u) => { F.key.intensity = 26 + 44 * u; }); F.shot(1.7, 2.6, V(-0.2 * s, 1.0, 4.4), V(0, 0.75, 0)); rest(F, l, 2.7, { side: 0.2, far: 6.2, high: 1.5, near: 0.02 });
    });
    return 5.2;
  },
};

/**
 * Play it over the whole screen. o: { type, king: {x, y, color}, from: {x, y, color}, pieces, light, dark, info: () => ({ sub, lines, next }) }.
 * Returns { done, stop }: done settles with 'next' or 'board' when the person goes on.
 */
export function film(o) {
  endBreaks();
  const F = new Film({ ...o, type: o.type }), wait = SCENES[o.type](F), cv = F.r.domElement; let finish, alive = true, last = 0, raf = 0;
  cv.className = 'mate-pic'; cv.setAttribute('aria-hidden', 'true');
  const go = h('button', { class: 'btn primary mate-next', attrs: { type: 'button' }, text: 'Next', on: { click: (e) => { e.stopPropagation(); leave('next'); } } });
  const words = h('div', { class: 'mate-words', attrs: { 'aria-live': 'polite' } }), end = h('div', { class: 'mate-end' }, words, go, h('button', { class: 'mate-back', attrs: { type: 'button' }, text: 'Look at the board', on: { click: (e) => { e.stopPropagation(); leave('board'); } } }));
  end.inert = true; const el = h('div', { class: 'mate-film', attrs: { role: 'dialog', 'aria-modal': 'true', 'aria-label': 'Checkmate' }, on: { click: () => show() } }, cv, h('div', { class: 'mate-shade' }), end);
  document.body.append(el); document.body.classList.add('has-mate'); const size = () => F.size(el.clientWidth, el.clientHeight); size(); window.addEventListener('resize', size); const back = () => { if (alive) { stop(); finish('board'); } }; window.addEventListener('hashchange', back); window.addEventListener('popstate', back);
  function show() { if (F.over || F.real < 0.4) return; F.over = F.real; end.inert = false; const say = o.info ? o.info() : {}; go.textContent = say.next || 'Next'; words.replaceChildren(h('strong', { text: 'Checkmate' }), h('span', { text: say.sub || 'Well done.' }), ...(say.lines || []).filter(Boolean).map((t) => h('small', { text: t }))); el.classList.add('over'); if (o.onOver) o.onOver(); setTimeout(() => go.focus({ preventScroll: true }), 50); }
  const tick = (t) => {
    if (!alive) return; raf = requestAnimationFrame(tick); if (document.hidden) { last = 0; return; }
    if (F.over && F.real - F.over > 4 && t - last < 32) return; // it only drifts now: save the battery
    const dt = last ? Math.min(0.05, (t - last) / 1000) : 0.016; last = t; F.step(dt); F.draw(); if (F.T >= wait) show();
  };
  function stop() { if (!alive) return; alive = false; cancelAnimationFrame(raf); window.removeEventListener('resize', size); window.removeEventListener('hashchange', back); window.removeEventListener('popstate', back); document.body.classList.remove('has-mate'); el.remove(); F.end(); }
  function leave(how) { if (!alive) return; el.classList.add('out'); setTimeout(() => { stop(); finish(how); }, 260); }
  const done = new Promise((r) => { finish = r; }); if (!o.hand) raf = requestAnimationFrame(tick);
  return { done, el, F, wait, show, stop() { stop(); finish('board'); } };
}

// ---------- a piece is taken: the same solid pieces, broken over the flat board ----------
const FLAT = 0.01 / U; // here a square is as wide as the picture of a piece
let table = null; const chunks = new Map();
/** Break a few of each kind ahead of time, a little at a time, so that the first capture doesn't stutter. */
function broken(type, slot) {
  const key = type + slot; if (!chunks.has(key)) chunks.set(key, shatter(pieceGeometry(type, 1, 22), type === 'p' ? 7 : type === 'q' ? 12 : 10).map((g) => { const b = new Body(g, [new MeshBasicMaterial(), new MeshBasicMaterial()]); return { g: b.mesh.geometry, at: b.mesh.position.clone() }; }));
  return chunks.get(key);
}
export function warm() {
  if (!canFilm()) return; const jobs = []; for (const slot of [0, 1]) for (const t of 'pnbrqk') if (t !== 'k') jobs.push(() => broken(t, slot)); jobs.push(() => { const b = breaks(); b.r.compile(b.scene, b.cam); });
  const run = () => { const j = jobs.shift(); if (!j) return; try { j(); } catch { able = false; return; } (window.requestIdleCallback || ((f) => setTimeout(f, 60)))(run, { timeout: 900 }); }; run();
}
function breaks() {
  if (table && table.r === gl) return table;
  const r = renderer(), scene = new Scene(), cam = new PerspectiveCamera(2 * Math.atan(4 / 20) * 180 / Math.PI, 1, 1, 40); cam.position.set(0, 0, 20); scene.environment = r.env;
  const key = new DirectionalLight('#fff0d8', 2.7); key.position.set(-4, 6, 7); const rim = new DirectionalLight('#a8c2f0', 1.2); rim.position.set(5, 2, -3); const pop = new PointLight('#ffd08a', 0, 6, 1.4); scene.add(key, rim, pop, new HemisphereLight('#ffffff', '#6a5a48', 0.7));
  const mats = { w: woods('w'), b: woods('b') }; mats.b[0].color.set('#3c3937'); if (mats.b[1]) mats.b[1].color.set('#b59a82'); const dust = new Specks(160, true), fire = new Specks(200, false); scene.add(dust.obj, fire.obj);
  return (table = { r, scene, cam, mats, dust, fire, pop, live: [], arcs: [], cv: null, last: 0, raf: 0, shine: 0 });
}
function endBreaks() { const b = table; if (!b) return; cancelAnimationFrame(b.raf); b.raf = 0; b.live.forEach((c) => b.scene.remove(c.m)); b.live = []; b.arcs.forEach((a) => { b.scene.remove(a.m); a.m.geometry.dispose(); a.m.material.dispose(); }); b.arcs = []; b.dust.list = []; b.fire.list = []; b.shine = b.pop.intensity = 0; if (b.box) b.r.domElement.remove(); b.box = null; }
/**
 * Break the piece on column cx, row cy (0…7). dx, dy: which way the blow goes; box: what to draw over; big: how hard (0.7…1.4).
 */
export function smash({ box, type, color, cx, cy, dx, dy, big, by }) {
  if (document.body.classList.contains('has-mate') || !canFilm()) return false;
  const b = breaks(), cv = b.r.domElement, w = box.clientWidth; if (!w) return false;
  if (cv.parentNode !== box) { cv.className = 'smash-pic'; box.append(cv); b.box = box; b.r.setPixelRatio(Math.min(2, window.devicePixelRatio || 1)); b.r.setSize(w, w, false); b.last = 0; }
  const X = cx - 3.5, Y = 3.5 - cy, floor = Y - 0.41, vx = dx, vy = -dy, mats = b.mats[color];
  for (const c of broken(type, Math.random() < 0.5 ? 0 : 1)) {
    const m = new Mesh(c.g, c.g.groups.length ? mats : mats[0]); m.scale.setScalar(FLAT); m.position.set(X + c.at.x * FLAT, floor + c.at.y * FLAT, 0.4 + c.at.z * FLAT); b.scene.add(m);
    const out = Math.atan2(c.at.y * FLAT - 0.3, c.at.x || 0.01), k = big * rnd(0.7, 1.35); b.live.push({ m, t: 0, life: rnd(0.62, 0.95), floor: floor + rnd(-0.16, 0.12), v: new Vector3(vx * 2.9 * k + Math.cos(out) * 1.5, vy * 1.7 * k + Math.sin(out) * 1.1 + rnd(1, 2.4), rnd(0, 3)), w: new Vector3(rnd(-13, 13), rnd(-13, 13), rnd(-13, 13)) });
  }
  const mid = new Vector3(X, Y - 0.05, 0.9); b.pop.position.set(X - vx * 0.3, Y - vy * 0.3, 1.5); b.shine = 7 * big;
  for (let i = 0; i < 22 * big; i++) b.fire.add({ p: mid.clone(), v: new Vector3(vx * rnd(0, 4.6) + rnd(-1.8, 1.8), vy * rnd(0, 4.6) + rnd(-1.4, 2.2), rnd(0, 2)), c: new Color('#ffc36a').lerp(new Color('#fff6e2'), Math.random()), s: rnd(0.05, 0.13), drag: 2.4, life: rnd(0.2, 0.55), a: 1 });
  for (let i = 0; i < 11 * big; i++) { const a = rnd(0, TAU); b.dust.add({ p: new Vector3(X + Math.cos(a) * 0.15, floor + 0.05 + rnd(0, 0.2), 0.2), v: new Vector3(Math.cos(a) * rnd(0.6, 2) + vx, rnd(0.1, 0.8) + vy * 0.4, 0), c: new Color('#cdbb9f').multiplyScalar(rnd(0.7, 1)), s: rnd(0.3, 0.6), a: 0.42, grow: 1.5, drag: 4, life: rnd(0.4, 0.8) }); }
  const arc = blade(0.95 + 0.2 * big, 2.1, 0.34 * big, color === 'w' ? '#ffd9a0' : '#ffe9c4'), turn = Math.atan2(vy, vx); arc.rotation.order = 'ZXY'; arc.rotation.set(Math.PI / 2 - 0.35, 0, turn - Math.PI / 2 - 1.15); const back = new Vector3(0, 0, 1).applyEuler(arc.rotation).multiplyScalar(-(0.95 + 0.2 * big)); arc.position.set(X + back.x, Y + back.y, 1.2 + back.z * 0.2); if (Math.random() < 0.5) arc.scale.x = -1; b.scene.add(arc); b.arcs.push({ m: arc, t: 0 });
  sfx(big > 1.05 || 'qr'.includes(by || '') ? 'hit3' : Math.random() < 0.5 ? 'hit1' : 'hit2', 0.55 + 0.3 * big);
  if (!b.raf) b.raf = requestAnimationFrame(crumble); return true;
}
function crumble(t) {
  const b = table; b.raf = 0; if (!b.box || !b.box.isConnected || document.hidden) { endBreaks(); return; }
  const real = b.last ? Math.min(0.04, (t - b.last) / 1000) : 0.016; b.last = t; const young = b.live.length && b.live[b.live.length - 1].t < 0.03, dt = real * (young ? 0.35 : 1); // the blow is held for an instant
  for (const c of b.live) {
    c.t += dt; c.v.y -= 11 * dt; c.m.position.addScaledVector(c.v, dt); if (c.m.position.y < c.floor && c.v.y < 0) { c.m.position.y = c.floor; c.v.y *= -0.34; c.v.x *= 0.6; c.w.multiplyScalar(0.55); }
    const a = c.w.length(); if (a > 0.01) c.m.rotateOnWorldAxis(c.w.clone().divideScalar(a), a * dt); c.m.scale.setScalar(FLAT * (1 - clamp((c.t / c.life - 0.72) / 0.28) ** 2));
  }
  b.live = b.live.filter((c) => { if (c.t < c.life) return true; b.scene.remove(c.m); return false; }); b.arcs = b.arcs.filter((a) => { a.t += real; a.m.material.uniforms.p.value = 0.2 + (a.t / 0.26) * 1.45; if (a.t < 0.27) return true; b.scene.remove(a.m); a.m.geometry.dispose(); a.m.material.dispose(); return false; });
  b.shine *= Math.exp(-13 * real); b.pop.intensity = b.shine; const H = b.r.domElement.height; b.dust.step(dt, H * 2.5); b.fire.step(dt, H * 2.5); b.r.render(b.scene, b.cam);
  if (b.live.length || b.arcs.length || b.dust.list.length || b.fire.list.length) b.raf = requestAnimationFrame(crumble); else endBreaks();
}

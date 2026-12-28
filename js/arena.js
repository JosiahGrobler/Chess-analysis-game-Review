// Where they fight: a worn, dull stone board in the dark, with dust, grit, shock rings and the smear a blade leaves behind.
import { NoToneMapping, WebGLRenderTarget, HalfFloatType, UnsignedByteType, UnsignedIntType, DepthTexture, LinearFilter, NearestFilter, OrthographicCamera, Scene, Vector2, Vector4, Mesh, Group, PlaneGeometry, BufferGeometry, BufferAttribute, InstancedMesh, BoxGeometry, ShaderMaterial, MeshLambertMaterial, MeshBasicMaterial, DirectionalLight, HemisphereLight, Color, Vector3, Matrix4, Quaternion, Euler, DoubleSide, AdditiveBlending, DynamicDrawUsage } from '../vendor/three.js';
const V = (x = 0, y = 0, z = 0) => new Vector3(x, y, z), rnd = (a, b) => a + dice() * (b - a);
let seedling = 0; export const dice = () => { if (!seedling) return Math.random(); seedling = (seedling * 1664525 + 1013904223) >>> 0 || 1; return seedling / 4294967296; };
/** The same dust and grit every time: for films that can be wound back. 0 = by chance again. */
export function seed(n) { seedling = n >>> 0; }
/** Something worked out once and kept: it mustn't use up any luck, or the first time round would go differently from the second. */
export function aside(f) { const was = seedling; try { return f(); } finally { seedling = was; } }
export const NOISE = 'float h2(vec2 p){ vec3 q = fract(vec3(p.xyx) * .1031); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y) * q.z); } float n2(vec2 p){ vec2 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f); return mix(mix(h2(i), h2(i + vec2(1,0)), f.x), mix(h2(i + vec2(0,1)), h2(i + vec2(1,1)), f.x), f.y); }';
/** The board they stand on. Big worn tiles, cracked, no shine at all; darker the further you look. */
export function ground({ lo = '#1b1a1a', hi = '#3b3732', size = 1.15, fade = '#3a3e45' } = {}) {
  const u = { lo: { value: new Color(lo) }, hi: { value: new Color(hi) }, size: { value: size }, fade: { value: new Color(fade) } }, m = new MeshLambertMaterial({ color: '#fff' }); m.onBeforeCompile = (s) => {
    Object.assign(s.uniforms, u); s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying vec2 vP;').replace('#include <project_vertex>', '#include <project_vertex>\nvP = vec2(position.x, -position.y);');
    s.fragmentShader = s.fragmentShader.replace('#include <common>', `#include <common>\nvarying vec2 vP; uniform vec3 lo, hi, fade; uniform float size;\n${NOISE}`).replace('#include <color_fragment>', `
      vec2 t = vP / size, id = floor(t), f = fract(t); float a = n2(vP * 4.), b = n2(vP * 17.), c = n2(vP * 60.), g = a * .5 + b * .3 + c * .2; vec3 k = mix(lo, hi, mod(id.x + id.y, 2.)); k *= .72 + .5 * g; k *= .85 + .3 * h2(id);
      float e = min(min(f.x, 1. - f.x), min(f.y, 1. - f.y)) + (b - .5) * .03; k *= smoothstep(.0, .035, e) * .75 + .25; k *= 1. + .35 * smoothstep(.06, .035, e) * smoothstep(.02, .035, e);
      float cr = abs(n2(vP * 1.7 + id * 7.) - .5 + (b - .5) * .09); k *= 1. - .78 * smoothstep(.014, .003, cr) * smoothstep(.45, .6, n2(vP * .9 + 5.)); k = mix(k, k * .55, smoothstep(.62, .74, n2(vP * 9. + 3.)) * .6); diffuseColor.rgb = mix(k, fade, smoothstep(3.4, 11., length(vP)));`);
  }; m.customProgramCacheKey = () => 'ground'; const o = new Mesh(new PlaneGeometry(40, 40), m); o.rotation.x = -Math.PI / 2; o.receiveShadow = true; o.u = u; return o;
}
/** Three-point light: warm key with hard shadows, cold rim behind, a little from everywhere. */
export function lamps({ key = '#ffe2bd', rim = '#8fa9d6', sky = '#7f8896', soil = '#3d3027', reach = 3.4, map = 1536 } = {}) {
  const g = new Group(), k = new DirectionalLight(key, 2.7), r = new DirectionalLight(rim, 3.0); k.position.set(3.2, 6, 4.4); k.castShadow = true; k.shadow.mapSize.set(map, map); Object.assign(k.shadow.camera, { left: -reach, right: reach, top: reach, bottom: -reach, near: 0.5, far: 18 }); k.shadow.normalBias = 0.018; r.position.set(-3.5, 4.2, -5); g.add(k, r, new HemisphereLight(sky, soil, 0.8)); g.key = k; g.rim = r; return g;
}
/** Dust: soft, dull puffs that catch the key light on one side. */
export class Dust {
  constructor(n = 90, tint = '#8d8274') { this.n = n; this.i = 0; this.p = Array.from({ length: n }, () => ({ t: 9, life: 1, at: V(), v: V(), s: 0, r: 0 })); const g = new BufferGeometry(), idx = []; for (let i = 0; i < n; i++) idx.push(i * 4, i * 4 + 1, i * 4 + 2, i * 4, i * 4 + 2, i * 4 + 3); g.setIndex(idx); for (const [k, s] of [['position', 3], ['uv', 2], ['a', 2]]) { const a = new BufferAttribute(new Float32Array(n * 4 * s), s); a.setUsage(DynamicDrawUsage); g.setAttribute(k, a); } this.g = g; this.u = { tint: { value: new Color(tint) } };
    this.obj = new Mesh(g, new ShaderMaterial({ transparent: true, depthWrite: false, uniforms: this.u, vertexShader: 'attribute vec2 a; varying vec2 v, w; void main(){ v = uv; w = a; gl_Position = projectionMatrix * viewMatrix * vec4(position, 1.); }', fragmentShader: `varying vec2 v, w; uniform vec3 tint; ${NOISE} void main(){ vec2 p = v * 2. - 1.; float d = length(p), n = n2(v * 3.4 + w.y) * .6 + n2(v * 8. + w.y) * .4, a = smoothstep(1., .25, d + (n - .5) * .75) * w.x; float l = smoothstep(-.5, .6, p.y * .6 + p.x * .5 + n - .5); gl_FragColor = vec4(tint * (.32 + .62 * floor(l * 3.) / 3.), a * .5);
#include <colorspace_fragment>
 }` })); this.obj.frustumCulled = false; }
  puff(at, v, s = 0.3, life = 1) { const q = this.p[this.i = (this.i + 1) % this.n]; q.at.copy(at); q.v.copy(v); q.s = s; q.life = life; q.t = 0; q.r = rnd(0, 40); }
  burst(at, dir, n = 10, s = 0.3, pow = 1.6) { for (let i = 0; i < n; i++) { const a = rnd(0, 6.28), v = V(Math.cos(a), rnd(0.1, 0.5), Math.sin(a)).multiplyScalar(rnd(0.3, 1) * pow).addScaledVector(dir, pow * 0.6); this.puff(at.clone().addScaledVector(v, 0.05), v, s * rnd(0.6, 1.4), rnd(0.5, 1.2)); } }
  step(dt, cam) { const P = this.g.attributes.position.array, U = this.g.attributes.uv.array, A = this.g.attributes.a.array, x = V().setFromMatrixColumn(cam.matrixWorld, 0), y = V().setFromMatrixColumn(cam.matrixWorld, 1); this.p.forEach((q, i) => { q.t += dt; const u = q.t / q.life, on = u < 1; q.v.multiplyScalar(Math.exp(-4.2 * dt)); q.v.y += 0.12 * dt; q.at.addScaledVector(q.v, dt); const s = on ? q.s * (0.35 + 1.1 * Math.sqrt(u)) : 0; [[-1, -1], [1, -1], [1, 1], [-1, 1]].forEach(([a, b], k) => { const j = i * 4 + k; P[j * 3] = q.at.x + (x.x * a + y.x * b) * s; P[j * 3 + 1] = q.at.y + (x.y * a + y.y * b) * s; P[j * 3 + 2] = q.at.z + (x.z * a + y.z * b) * s; U[j * 2] = (a + 1) / 2; U[j * 2 + 1] = (b + 1) / 2; A[j * 2] = on ? Math.min(1, u * 9) * (1 - u) ** 1.4 : 0; A[j * 2 + 1] = q.r; }); }); for (const k of ['position', 'uv', 'a']) this.g.attributes[k].needsUpdate = true; }
}
/** Chips of stone and short hot sparks, thrown along the blow. */
export class Grit {
  constructor(mat, n = 120) { this.n = n; this.i = 0; this.o = new InstancedMesh(new BoxGeometry(1, 0.6, 0.8), mat || new MeshLambertMaterial({ color: '#9e9482' }), n); this.o.frustumCulled = false; this.o.castShadow = true; this.p = Array.from({ length: n }, () => ({ t: 9, life: 0, at: V(0, -9, 0), v: V(), w: V(), e: new Euler(), s: 0 })); this.m = new Matrix4(); this.q = new Quaternion(); this.sc = V(); this.obj = this.o; for (let i = 0; i < n; i++) this.o.setMatrixAt(i, new Matrix4().makeScale(0, 0, 0)); }
  burst(at, dir, n = 14, pow = 3, s = 0.035, c = null) { for (let i = 0; i < n; i++) { const j = this.i = (this.i + 1) % this.n, q = this.p[j]; q.at.copy(at); q.v.copy(dir).multiplyScalar(pow * rnd(0.3, 1.1)).add(V(rnd(-1, 1), rnd(-0.2, 1.3), rnd(-1, 1)).multiplyScalar(pow * 0.42)); q.w.set(rnd(-14, 14), rnd(-14, 14), rnd(-14, 14)); q.s = s * rnd(0.35, 1.5); q.t = 0; q.life = rnd(1.4, 2.6); if (c) this.o.setColorAt(j, c); } if (c && this.o.instanceColor) this.o.instanceColor.needsUpdate = true; }
  step(dt) { this.p.forEach((q, i) => { q.t += dt; if (q.t > q.life) q.s *= 0.8; q.v.y -= 9.8 * dt; q.at.addScaledVector(q.v, dt); if (q.at.y < q.s * 0.4 && q.v.y < 0) { q.at.y = q.s * 0.4; q.v.y *= -0.32; q.v.x *= 0.6; q.v.z *= 0.6; q.w.multiplyScalar(0.5); } q.e.x += q.w.x * dt; q.e.y += q.w.y * dt; q.e.z += q.w.z * dt; this.o.setMatrixAt(i, this.m.compose(q.at, this.q.setFromEuler(q.e), this.sc.setScalar(q.s))); }); this.o.instanceMatrix.needsUpdate = true; }
}
export class Sparks {
  constructor(n = 70, tint = '#ffb35c') { this.n = n; this.i = 0; this.p = Array.from({ length: n }, () => ({ t: 9, life: 1, at: V(), v: V() })); const g = this.g = new BufferGeometry(), idx = []; for (let i = 0; i < n; i++) idx.push(i * 3, i * 3 + 1, i * 3 + 2); g.setIndex(idx); g.setAttribute('position', new BufferAttribute(new Float32Array(n * 9), 3)); g.setAttribute('a', new BufferAttribute(new Float32Array(n * 3), 1)); this.tint = new Color(tint); this.obj = new Mesh(g, new ShaderMaterial({ transparent: true, depthWrite: false, side: DoubleSide, blending: AdditiveBlending, uniforms: { tint: { value: new Color(tint) } }, vertexShader: 'attribute float a; varying float w; void main(){ w = a; gl_Position = projectionMatrix * viewMatrix * vec4(position, 1.); }', fragmentShader: `uniform vec3 tint; varying float w; void main(){ gl_FragColor = vec4(mix(tint, vec3(1.), w * .6) * w * 1.6, w);
#include <colorspace_fragment>
 }` })); this.obj.frustumCulled = false; }
  burst(at, dir, n = 18, pow = 5) { for (let i = 0; i < n; i++) { const q = this.p[this.i = (this.i + 1) % this.n]; q.at.copy(at); q.v.copy(dir).multiplyScalar(pow * rnd(0.3, 1.2)).add(V(rnd(-1, 1), rnd(-0.5, 1), rnd(-1, 1)).multiplyScalar(pow * 0.45)); q.t = 0; q.life = rnd(0.12, 0.4); } }
  /** Drawn in: from all around, into this. */
  draw(at, n = 2, far = 0.9) { for (let i = 0; i < n; i++) { const q = this.p[this.i = (this.i + 1) % this.n], a = rnd(0, 6.28), v = V(Math.cos(a), rnd(-0.6, 0.9), Math.sin(a)); q.at.copy(at).addScaledVector(v, far); q.life = rnd(0.2, 0.32); q.v.copy(v).multiplyScalar(-far * 1.5 / q.life); q.v.y += 0.8; q.t = 0; } }
  step(dt, cam) { const P = this.g.attributes.position.array, A = this.g.attributes.a.array, side = V(), look = V(); this.p.forEach((q, i) => { q.t += dt; const on = q.t < q.life, k = on ? 1 - q.t / q.life : 0; q.v.y -= 7 * dt; q.v.multiplyScalar(Math.exp(-2.4 * dt)); q.at.addScaledVector(q.v, dt); side.copy(q.v).cross(look.copy(cam.position).sub(q.at)).normalize().multiplyScalar(0.0065 * k); const b = q.at.clone().addScaledVector(q.v, -0.035 * k); P.set([q.at.x + side.x, q.at.y + side.y, q.at.z + side.z, q.at.x - side.x, q.at.y - side.y, q.at.z - side.z, b.x, b.y, b.z], i * 9); A.set([k, k, 0], i * 3); }); this.g.attributes.position.needsUpdate = this.g.attributes.a.needsUpdate = true; }
}
/** Something bursts: for two or three pictures it's white, then it has a colour, and then it's torn to shreds. */
export class Flare {
  constructor(n = 3) { this.obj = new Group(); this.i = 0; this.l = Array.from({ length: n }, () => { const m = new Mesh(new PlaneGeometry(2, 2), new ShaderMaterial({ transparent: true, depthWrite: false, blending: AdditiveBlending, uniforms: { t: { value: 0 }, tint: { value: new Color() }, k: { value: 0 }, spiky: { value: 0 } }, vertexShader: 'varying vec2 v; void main(){ v = uv * 2. - 1.; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }', fragmentShader: `varying vec2 v; uniform float t, k, spiky; uniform vec3 tint; ${NOISE} void main(){ float d = length(v), a = atan(v.y, v.x), n = n2(vec2(a * 3.2 + k * 9., d * 3. - t * 3.)) * .6 + n2(vec2(a * 9., d * 7. - t * 5.)) * .4, rays = pow(n2(vec2(a * 7. + k * 31., 2.)), 2.) * spiky;
        float r = .28 + .6 * (1. - pow(1. - t, 4.)) + rays * .5, body = smoothstep(r, r * .35, d + (n - .5) * .5), eat = smoothstep(t * 1.15 - .1, t * 1.15 + .22, n); float core = smoothstep(.34, .02, d) * smoothstep(.20, .0, t); vec3 c = mix(tint * .55, tint * 1.6, smoothstep(.5, .1, d)) * body * eat * (1. - t) + vec3(1.6, 1.55, 1.45) * core; gl_FragColor = vec4(c * smoothstep(1., .8, d), 1.);
#include <colorspace_fragment>
 }` })); m.visible = false; m.frustumCulled = false; this.obj.add(m); return { m, t: 9, d: 1 }; }); }
  go(at, tint = '#ff8a3c', size = 1, d = 0.34, spiky = 0) { const q = this.l[this.i = (this.i + 1) % this.l.length], u = q.m.material.uniforms; q.m.position.copy(at); q.m.scale.setScalar(size); q.t = 0; q.d = d; q.m.visible = true; u.tint.value.set(tint); u.k.value = dice(); u.spiky.value = spiky; u.t.value = 0; }
  step(dt, cam) { for (const q of this.l) { if (!q.m.visible) continue; q.t += dt; const u = q.t / q.d; q.m.visible = u < 1; q.m.quaternion.copy(cam.quaternion); q.m.material.uniforms.t.value = Math.min(1, u); } }
}
/** The smear of a fast weapon: a flat, dry brush stroke, not a glow. */
export class Smear {
  constructor(tint = '#e9dfc9', n = 64) { this.n = n; this.list = []; this.life = 0.11; const g = this.g = new BufferGeometry(), idx = []; for (let i = 0; i < n - 1; i++) idx.push(i * 2, i * 2 + 1, i * 2 + 2, i * 2 + 1, i * 2 + 3, i * 2 + 2); g.setIndex(idx); g.setAttribute('position', new BufferAttribute(new Float32Array(n * 6), 3)); g.setAttribute('uv', new BufferAttribute(new Float32Array(n * 4), 2)); this.obj = new Mesh(g, new ShaderMaterial({ transparent: true, depthWrite: false, side: DoubleSide, uniforms: { tint: { value: new Color(tint) } }, vertexShader: 'varying vec2 v; void main(){ v = uv; gl_Position = projectionMatrix * viewMatrix * vec4(position, 1.); }', fragmentShader: `uniform vec3 tint; varying vec2 v; ${NOISE} void main(){ float dry = n2(vec2(v.y * 34., v.x * 3.)), a = smoothstep(.05, .5, v.y - v.x * .55 + (dry - .5) * .5) * (1. - v.x) * step(v.x * .9, dry + .25); gl_FragColor = vec4(tint, a * .62);
#include <colorspace_fragment>
 }` })); this.obj.frustumCulled = false; this.obj.visible = false; }
  push(a, b) { const l = this.list[0]; if (l && l.b.distanceTo(b) < 0.02) return; this.list.unshift({ a, b, t: 0 }); if (this.list.length > this.n) this.list.pop(); }
  step(dt) { for (const q of this.list) q.t += dt; this.list = this.list.filter((q) => q.t < this.life); const P = this.g.attributes.position.array, U = this.g.attributes.uv.array; this.list.forEach((q, i) => { P.set([q.a.x, q.a.y, q.a.z, q.b.x, q.b.y, q.b.z], i * 6); U.set([q.t / this.life, 0, q.t / this.life, 1], i * 4); }); this.obj.visible = this.list.length > 1; this.g.setDrawRange(0, Math.max(0, this.list.length - 1) * 6); this.g.attributes.position.needsUpdate = this.g.attributes.uv.needsUpdate = true; }
}
/** A ring of disturbed dust that runs over the floor. */
export class Rings {
  constructor(n = 4, tint = '#a59a88') { this.obj = new Group(); this.l = Array.from({ length: n }, () => { const m = new Mesh(new PlaneGeometry(2, 2), new ShaderMaterial({ transparent: true, depthWrite: false, uniforms: { t: { value: 1 }, tint: { value: new Color(tint) } }, vertexShader: 'varying vec2 v; void main(){ v = uv * 2. - 1.; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }', fragmentShader: `varying vec2 v; uniform float t; uniform vec3 tint; ${NOISE} void main(){ float d = length(v), a = atan(v.y, v.x), n = n2(vec2(a * 5., t * 2.)) * .12, r = 1. - pow(1. - t, 3.); float k = smoothstep(.16 * (1. - t) + .02, 0., abs(d + n - r * .88)); gl_FragColor = vec4(tint, k * (1. - t) * .5);
#include <colorspace_fragment>
 }` })); m.rotation.x = -Math.PI / 2; m.position.y = 0.012; m.visible = false; this.obj.add(m); return { m, t: 9, d: 1 }; }); this.i = 0; }
  go(at, r = 1.4, d = 0.5) { const q = this.l[this.i = (this.i + 1) % this.l.length]; q.m.position.set(at.x, 0.012, at.z); q.m.scale.setScalar(r); q.t = 0; q.d = d; }
  step(dt) { for (const q of this.l) { q.t += dt; const u = q.t / q.d; q.m.visible = u < 1; q.m.material.uniforms.t.value = Math.min(1, u); } }
}
/** The camera takes the blow: pushed along it by a few pixels, gone in six frames, with one frame of closer lens. */
export class Kick {
  constructor() { this.v = V(); this.t = 9; this.k = 0; this.punch = 0; this.tremor = 0; this.T = 0; }
  hit(dir, k = 1) { this.v.copy(dir).normalize(); this.k = k; this.t = 0; this.punch = 2; }
  apply(cam, dt, dist, h) { this.t += dt; const u = this.t / 0.2; if (u < 1) { const px = 7 * this.k * (1 - u) * Math.cos(u * 9), world = (px / h) * 2 * Math.tan((cam.fov * Math.PI) / 360) * dist; cam.position.addScaledVector(this.v, world); } if (this.tremor > 0.01) { this.T += dt; const s = ((5.5 * this.tremor) / h) * 2 * Math.tan((cam.fov * Math.PI) / 360) * dist, T = this.T * 60; cam.position.x += s * Math.sin(T * 1.31) * Math.cos(T * 0.47); cam.position.y += s * 0.8 * Math.sin(T * 1.73 + 1); } const f = this.punch > 0 ? 0.965 : 1; if (this.punch > 0) this.punch--; return f; }
}
/** Cold mist far behind them, so that dark stone still has an outline. */
export function mist({ low = '#565e6a', high = '#14161a', warm = '#6a5542' } = {}) {
  const m = new Mesh(new PlaneGeometry(2, 2), new ShaderMaterial({ depthWrite: false, depthTest: false, uniforms: { low: { value: new Color(low) }, high: { value: new Color(high) }, warm: { value: new Color(warm) }, t: { value: 0 }, eye: { value: 0.5 } }, vertexShader: 'varying vec2 v; void main(){ v = uv; gl_Position = vec4(position.xy, 1., 1.); }', fragmentShader: `varying vec2 v; uniform vec3 low, high, warm; uniform float t, eye; ${NOISE} void main(){ float n = n2(v * vec2(3., 5.) + vec2(t * .03, 0.)) * .6 + n2(v * vec2(8., 13.) - vec2(t * .05, 0.)) * .4, y = v.y - eye, k = exp(-pow(y / .34, 2.)) * (.62 + .6 * n); vec3 c = mix(high, low, k * (1. - .75 * pow(abs(v.x - .5) * 2., 2.))); c = mix(c, warm, .35 * exp(-pow(y / .1, 2.)) * (.4 + n)); gl_FragColor = vec4(c, 1.);
#include <colorspace_fragment>
 }` })); m.frustumCulled = false; m.renderOrder = -10; return m;
}

/** The chessboard itself, in worn stone: the squares of the board you play on, darker and duller. Glows: the trapped square, the ring around it and the lane the check comes down. */
export function board({ light = '#e9e3cf', dark = '#6e8b6b', sq = 1.2, flip = false } = {}) {
  const dull = (h, k) => { const c = new Color(h), l = c.r * 0.3 + c.g * 0.59 + c.b * 0.11; return c.lerp(new Color(l, l, l * 0.94), 0.72).multiplyScalar(k); }, u = { hi: { value: dull(light, 0.27) }, lo: { value: dull(dark, 0.24) }, sq: { value: sq }, fade: { value: new Color('#33373d') }, king: { value: new Vector4(0, 0, 0, 0) }, lane: { value: new Vector4() }, laneK: { value: 0 }, wet: { value: new Vector4(0, 0, 0, 0) }, glow: { value: new Color('#d0502a') }, amber: { value: new Color('#d99a45') }, reach: { value: new Vector4(6.2, 13, 0, 0) }, flat: { value: 0 }, hiF: { value: new Color(light) }, loF: { value: new Color(dark) } }, m = new MeshLambertMaterial({ color: '#fff' }); m.onBeforeCompile = (s) => {
    Object.assign(s.uniforms, u); s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying vec2 vP;').replace('#include <project_vertex>', '#include <project_vertex>\nvP = vec2(position.x, -position.y);');
    s.fragmentShader = s.fragmentShader.replace('#include <common>', `#include <common>\nvarying vec2 vP; uniform vec3 lo, hi, fade, glow, amber, hiF, loF; uniform vec4 king, lane, wet, reach; uniform float sq, laneK, flat_; vec3 emit; float alb;\n${NOISE}`.replace('flat_', 'flatK')).replace('#include <color_fragment>', `
      vec2 t = vP / sq + 4., id = floor(t), f = fract(t); bool on = all(greaterThanEqual(t, vec2(0.))) && all(lessThan(t, vec2(8.))); float a = n2(vP * 4.), b = n2(vP * 17.), c = n2(vP * 60.), g = a * .5 + b * .3 + c * .2; float even = mod(id.x + id.y, 2.); vec3 k = on ? mix(hi, lo, even) : vec3(dot(lo, vec3(.33))) * vec3(.50, .48, .46); if (!on) { t = vP / (sq * 1.7); id = floor(t) + 40.; f = fract(t); }
      k *= .68 + .55 * g; k *= .84 + .32 * h2(id); float e = min(min(f.x, 1. - f.x), min(f.y, 1. - f.y)) + (b - .5) * .028; k *= smoothstep(.0, .03, e) * .78 + .22; k *= 1. + .4 * smoothstep(.055, .03, e) * smoothstep(.018, .03, e);
      float cr = abs(n2(vP * 1.7 + id * 7.) - .5 + (b - .5) * .09); k *= 1. - .78 * smoothstep(.014, .003, cr) * smoothstep(.45, .6, n2(vP * .9 + 5.)); k = mix(k, k * .55, smoothstep(.62, .74, n2(vP * 9. + 3.)) * .6);
      vec2 q = vP - wet.xy; float dw = length(q), an = atan(q.y, q.x), ray = abs(fract(an * 1.27 + n2(q * 3.) * .5) - .5); k *= 1. - .85 * wet.w * smoothstep(.05, .012, ray * dw * .55 + (b - .5) * .03) * smoothstep(wet.z, wet.z * .6, dw); // the cracks he leaves in the board
      emit = vec3(0.); alb = 1.; if (on) { vec2 kc = (vP - king.xy) / sq; float in0 = step(max(abs(kc.x), abs(kc.y)), .5), ringK = step(max(abs(kc.x), abs(kc.y)), 1.5) * (1. - in0), edge = smoothstep(.16, .0, e); emit += glow * in0 * king.z * (.22 + 1.1 * edge) * (.7 + .5 * g) + glow * ringK * king.w * (.05 + .55 * edge) * (.6 + .5 * g);
        vec2 l = lane.zw - lane.xy, w = vP - lane.xy; float len = max(.001, length(l)), along = dot(w, l) / len, off = abs(w.x * l.y - w.y * l.x) / len; emit += amber * laneK * smoothstep(.34 * sq, .1 * sq, off) * step(0., along) * step(along, len) * (.10 + .10 * g); }
      diffuseColor.rgb = mix(k, fade, smoothstep(reach.x, reach.y, length(vP - reach.zw)));`).replace('#include <opaque_fragment>', `outgoingLight += emit * .8; if (flatK > 0.) { vec2 z = vP / sq + 4.; vec3 plain = all(greaterThanEqual(z, vec2(0.))) && all(lessThan(z, vec2(8.))) ? mix(hiF, loF, mod(floor(z.x) + floor(z.y), 2.)) : vec3(.003, .0035, .005); outgoingLight = mix(outgoingLight, plain, flatK); }\n#include <opaque_fragment>`);
    s.uniforms.flatK = u.flat;
  }; m.customProgramCacheKey = () => 'chessboard'; const o = new Mesh(new PlaneGeometry(60, 60), m); o.rotation.x = -Math.PI / 2; o.receiveShadow = true; o.u = u; return o;
}
/** Light with a direction: from a staff to a chest, or straight down out of the dark. */
export class Beam {
  constructor(tint = '#ffd9a0') { this.u = { tint: { value: new Color(tint) }, k: { value: 0 }, t: { value: 0 } }; const g = new PlaneGeometry(1, 1); g.translate(0.5, 0, 0); this.obj = new Mesh(g, new ShaderMaterial({ transparent: true, depthWrite: false, side: DoubleSide, blending: AdditiveBlending, uniforms: this.u, vertexShader: 'varying vec2 v; void main(){ v = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }', fragmentShader: `uniform vec3 tint; uniform float k, t; varying vec2 v; ${NOISE} void main(){ float y = abs(v.y - .5) * 2., n = n2(vec2(v.x * 7. - t * 11., v.y * 3.)); float c = smoothstep(.34, .0, y + (n - .5) * .22), h = smoothstep(1., .1, y) * (.35 + .5 * n); gl_FragColor = vec4((tint * h * .55 + mix(tint, vec3(1.), .7) * c) * k * smoothstep(0., .04, v.x), 1.);\n#include <colorspace_fragment>\n }` })); this.obj.frustumCulled = false; this.obj.visible = false; this.life = 0; this.d = 1; }
  go(a, b, wide = 0.4, d = 0.5) { this.a = a.clone(); this.b = b.clone(); this.wide = wide; this.d = d; this.life = d; }
  step(dt, cam) { this.life -= dt; const on = this.life > 0; this.obj.visible = on; if (!on) return; this.u.t.value += dt; const u = 1 - this.life / this.d; this.u.k.value = Math.min(1, u * 14) * (1 - u) ** 0.8; const x = this.b.clone().sub(this.a), z = cam.position.clone().sub(this.a), y = z.cross(x).normalize().multiplyScalar(this.wide * (1 + 0.5 * u)), n = x.clone().cross(y).normalize(); this.obj.matrixAutoUpdate = false; this.obj.matrix.makeBasis(x, y, n).setPosition(this.a); }
}
/** The film is over: its shapes leave the graphics chip, except what the next one uses too. */
export const sweep = (scene, next = null) => { const stay = new Set(); if (next) next.traverse((x) => { if (x.geometry) stay.add(x.geometry); }); scene.traverse((x) => { if (x.geometry && !stay.has(x.geometry)) x.geometry.dispose(); }); };
/** How sharp the picture is, by what this phone can keep up with. Measured once ahead of time, corrected while fights run, and remembered. */
const SHARP = [1.75, 1.5, 1.25, 1.05, 0.85, 1], KEY = 'jcr.sharp'; let known = null;
try { const q = JSON.parse(localStorage.getItem(KEY) || 'null'), today = Math.floor(Date.now() / 864e5); if (q && q.i >= 0 && q.i < SHARP.length) known = q.day < today - 2 ? Math.max(0, q.i - 1) : q.i; } catch { /* no memory: measure again */ } // now and then it gets another chance at a better picture
export const sharp = {
  i: known ?? 1, known: known !== null, seen: [], was: 0, step: 0, fixed: false,
  /** Soft focus goes at 3, the lens only as the very last thing. */
  get level() { return this.i > 4 ? 2 : this.i > 2 ? 1 : 0; },
  ratio(top = 1.75) { return Math.min(top, SHARP[this.i], window.devicePixelRatio || 1); },
  set(i) { this.i = Math.max(0, Math.min(SHARP.length - 1, i)); this.known = true; try { localStorage.setItem(KEY, JSON.stringify({ i: this.i, day: Math.floor(Date.now() / 864e5) })); } catch { /* fine */ } },
  /** One picture took this long. True: it has just changed, set the sizes again. */
  note(ms) {
    if (this.fixed || ms > 400) return false; this.seen.push(ms); if (this.seen.length < 18) return false; const m = this.seen.sort((a, b) => a - b)[9]; this.seen = [];
    if (this.step) { const back = this.step; this.step = 0; if (m > this.was * 0.94) { this.fixed = true; this.set(this.i - back); return true; } } // it didn't help: this phone simply shows fewer pictures
    if (m < 22 || this.i >= SHARP.length - 1) return false; const from = this.i; this.was = m; this.set(from + (m > 36 ? 2 : 1)); this.step = this.i - from; return true;
  },
};
/** Built effects stay built: without this the graphics chip forgets them after every fight, and has to stop and build them again for the next. */
const keep = (r) => { for (const q of r.info.programs) if (!q.kept) { q.kept = true; q.usedTimes++; } };
/** The same for effects written by hand: the library counts who uses their text, and forgets them when nobody does. So one copy of each stays. */
const texts = new WeakMap();
function hold(r, x, m, cam, scene) { if (!m.isShaderMaterial) return; let had = texts.get(r); if (!had) texts.set(r, (had = new Map())); const id = m.vertexShader + m.fragmentShader; if (had.has(id)) return; const c = m.clone(), was = x.material; had.set(id, c); x.material = c; r.compile(x, cam, scene); x.material = was; }
const nap = (ms = 0) => new Promise((ok) => setTimeout(ok, ms));
/** The eye that watches: sharp on the fight, soft behind it, a colour fringe and one stark frame when it hits. level 0 all, 1 no soft focus, 2 straight to the screen. */
export class Eye {
  constructor(r) {
    this.r = r; this.level = 0; this.focus = 5; this.open = 0.8; this.fringe = 0; this.stark = 0; this.white = 0; this.dim = 0; this.hot = true; const x = r.getContext(), kind = x.getExtension('EXT_color_buffer_float') || x.getExtension('EXT_color_buffer_half_float') ? HalfFloatType : UnsignedByteType, rt = (o) => new WebGLRenderTarget(4, 4, { type: kind, minFilter: LinearFilter, magFilter: LinearFilter, depthBuffer: false, ...o });
    this.full = rt({ depthBuffer: true, samples: 4 }); const d = this.full.depthTexture = new DepthTexture(4, 4, UnsignedIntType); d.minFilter = d.magFilter = NearestFilter; this.a = rt(); this.b = rt(); this.g1 = rt(); this.g2 = rt(); this.cam = new OrthographicCamera(-1, 1, 1, -1, 0, 1); this.quad = new Mesh(new PlaneGeometry(2, 2)); this.quad.frustumCulled = false; this.sc = new Scene(); this.sc.add(this.quad);
    const Z = 'uniform sampler2D dep; uniform float near, far, focus, open; float zz(vec2 v){ float d = texture2D(dep, v).r; return near * far / (far - d * (far - near)); } float coc(float z){ return clamp(max((z - focus - 1.1) / (focus * .9), (focus * .55 - z) / (focus * .5)), 0., 1.) * open; }', u = this.u = { dep: { value: d }, near: { value: 0.1 }, far: { value: 60 }, focus: { value: 5 }, open: { value: 1 } }, mat = (f, o) => new ShaderMaterial({ vertexShader: 'varying vec2 v; void main(){ v = uv; gl_Position = vec4(position.xy, 0., 1.); }', fragmentShader: `varying vec2 v; ${Z} ${f}`, uniforms: { ...u, ...o }, depthTest: false, depthWrite: false });
    this.mDown = mat('uniform sampler2D t; void main(){ float k = coc(zz(v)); gl_FragColor = vec4(min(texture2D(t, v).rgb, vec3(4.)) * (k + .01), k + .01); }', { t: { value: this.full.texture } }); this.mBlur = mat('uniform sampler2D t; uniform vec2 px; void main(){ vec4 s = vec4(0.); float w = 0.; for (int i = -5; i <= 5; i++) { float g = exp(-float(i * i) / 11.); s += texture2D(t, v + px * float(i)) * g; w += g; } gl_FragColor = s / w; }', { t: { value: null }, px: { value: new Vector2() } });
    this.mGlow = mat('uniform sampler2D t; void main(){ vec3 c = min(texture2D(t, v).rgb, vec3(6.)); float m = max(c.r, max(c.g, c.b)); gl_FragColor = vec4(c * smoothstep(.95, 1.5, m), 1.); }', { t: { value: this.full.texture } }); // only what truly glows
    this.mLast = mat(`uniform sampler2D glowT; uniform float glowK; uniform sampler2D t, soft; uniform float deep, fringe, stark, white, dim, time, asp; vec3 see(vec2 q){ vec3 c = texture2D(t, q).rgb; if (deep > .5) { float k = smoothstep(.06, .5, coc(zz(q))); vec4 s = texture2D(soft, q); c = mix(c, s.rgb / max(s.a, .001), k); } return c; }
      void main(){ vec2 e = v - .5; vec3 c = see(v); if (fringe > .001) { vec2 o = e * dot(e, e) * fringe * .14 + e * fringe * .006; c = vec3(see(v + o).r, c.g, see(v - o).b); } if (glowK > 0.) c += texture2D(glowT, v).rgb * glowK; c *= 1. - dim; float l = dot(c, vec3(.3, .59, .11)); c = mix(c, c * vec3(.95, .985, 1.06), clamp(.7 - l * 2., 0., 1.)); c = mix(c, c * vec3(1.03, 1.005, .96), smoothstep(.2, .7, l));
        if (stark > .5) { float near_ = smoothstep(focus + 1.9, focus + 1.2, zz(v)); c = mix(vec3(.80, .77, .70), vec3(.006), near_); } c += white * vec3(1., .95, .86); vec2 q = e * vec2(min(1., asp * 1.3), 1.); c *= 1. - .72 * smoothstep(.26, .86, length(q)); c = max(c, 0.); c = mix(c * 12.92, 1.055 * pow(c, vec3(1. / 2.4)) - .055, step(.0031308, c)); c += (fract(sin(dot(gl_FragCoord.xy + time * 61., vec2(12.9898, 78.233))) * 43758.5453) - .5) * .022; gl_FragColor = vec4(c, 1.); }`, { glowT: { value: this.g1.texture }, glowK: { value: 0 }, t: { value: this.full.texture }, soft: { value: this.a.texture }, deep: { value: 1 }, fringe: { value: 0 }, stark: { value: 0 }, white: { value: 0 }, dim: { value: 0 }, time: { value: 0 }, asp: { value: 1 } });
  }
  size(w, h) { const p = this.r.getPixelRatio(), W = Math.max(8, Math.round(w * p)), H = Math.max(8, Math.round(h * p)), k = 3; this.W = W; this.H = H; this.full.samples = this.level > 1 ? 0 : 4; this.full.setSize(W, H); this.a.setSize(Math.ceil(W / k), Math.ceil(H / k)); this.b.setSize(Math.ceil(W / k), Math.ceil(H / k)); for (const g of [this.g1, this.g2]) g.setSize(Math.ceil(W / 6), Math.ceil(H / 6)); }
  /** Every material built before the first picture, the ones still hidden too: built halfway through a fight, they make it stutter. */
  ready(scene, cam) {
    const r = this.r, build = (sc, c, to) => { r.setRenderTarget(to); r.compile(sc, c); }; r.setRenderTarget(this.level > 1 ? null : this.full); scene.traverse((x) => { if (x.material && !Array.isArray(x.material)) hold(r, x, x.material, cam, scene); }); build(scene, cam, this.level > 1 ? null : this.full); if (this.level > 1) return;
    for (const [m, to] of [[this.mDown, this.a], [this.mBlur, this.b], [this.mGlow, this.g1], [this.mLast, null]]) { this.quad.material = m; build(this.sc, this.cam, to); }
  }
  /** The same a little at a time, ahead of the first picture, so that nothing on the screen stands still for it. */
  async prepare(scene, cam) {
    if (scene.userData.built) return; const r = this.r, jobs = [], had = new Set(), target = this.level > 1 ? null : this.full; scene.traverse((x) => { if (!x.material) return; for (const m of [x.material].flat()) if (!had.has(m.uuid)) { had.add(m.uuid); jobs.push([x, cam, scene, target]); break; } });
    if (this.level < 2) for (const [m, to] of [[this.mDown, this.a], [this.mBlur, this.b], [this.mGlow, this.g1], [this.mLast, null]]) jobs.push([m, this.cam, this.sc, to]);
    let t = performance.now(); for (const [x, c, sc, to] of jobs) { const tone = r.toneMapping, on = r.getRenderTarget(); r.toneMapping = NoToneMapping; r.setRenderTarget(to); if (x.isMaterial) { this.quad.material = x; r.compile(sc, c); } else { if (!Array.isArray(x.material)) hold(r, x, x.material, c, sc); r.compile(x, c, sc); } r.setRenderTarget(on); r.toneMapping = tone; if (performance.now() - t > 9) { await nap(); t = performance.now(); } }
    for (let i = 0; i < 400 && r.info.programs.some((q) => !q.isReady()); i++) await nap(12); keep(r); scene.userData.built = true;
  }
  pass(m, to) { this.quad.material = m; this.r.setRenderTarget(to); this.r.render(this.sc, this.cam); }
  draw(scene, cam) {
    if (!scene.userData.built) { scene.userData.built = true; this.ready(scene, cam); } if (this.r.info.programs.length !== this.kept) { keep(this.r); this.kept = this.r.info.programs.length; }
    const r = this.r; if (this.level > 1) { r.setRenderTarget(null); r.render(scene, cam); return; } const deep = this.level < 1 && this.open > 0.01; r.setRenderTarget(this.full); r.clear(); r.render(scene, cam); this.u.near.value = cam.near; this.u.far.value = cam.far; this.u.focus.value = this.focus; this.u.open.value = this.open;
    if (deep) { this.pass(this.mDown, this.a); const m = this.mBlur.uniforms; m.t.value = this.a.texture; m.px.value.set(1.15 / this.a.width, 0); this.pass(this.mBlur, this.b); m.t.value = this.b.texture; m.px.value.set(0, 1.15 / this.a.height); this.pass(this.mBlur, this.a); }
    if (this.hot) { this.pass(this.mGlow, this.g1); const m = this.mBlur.uniforms; for (const s of [1, 2.2]) { m.t.value = this.g1.texture; m.px.value.set(s / this.g1.width, 0); this.pass(this.mBlur, this.g2); m.t.value = this.g2.texture; m.px.value.set(0, s / this.g1.height); this.pass(this.mBlur, this.g1); } }
    const u = this.mLast.uniforms; u.glowK.value = this.hot ? 0.6 : 0; u.deep.value = deep ? 1 : 0; for (const k of ['fringe', 'stark', 'white', 'dim']) u[k].value = this[k]; u.asp.value = this.W / this.H; u.time.value = (u.time.value + 0.013) % 1; this.pass(this.mLast, null);
  }
}

/** One eye for each screen, whatever is being shown on it. */
const eyesOf = new WeakMap(); export const eyeFor = (r) => { if (!eyesOf.has(r)) eyesOf.set(r, new Eye(r)); return eyesOf.get(r); };

/** How often this screen shows a new picture: 60, 90, 120 times a second. A fight takes steps of exactly that length, so nothing judders. */
let beats = [], pace = 1 / 60;
export function beat(ms) { if (ms > 4 && ms < 40) { beats.push(ms); if (beats.length > 40) { const m = beats.slice().sort((a, b) => a - b)[14]; beats = []; pace = m < 7.6 ? 1 / 144 : m < 9.7 ? 1 / 120 : m < 13.4 ? 1 / 90 : 1 / 60; } } }
export const stride = () => pace;

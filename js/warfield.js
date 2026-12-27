// The battlefield in stone and light: two armies of carved pieces that march, strike and break. Same orders as the painted
// field in battlefield.js, which stays for phones that can't do this. Every land has its own stone, its own light and its own gear.
import { WebGLRenderer, Scene, PerspectiveCamera, Mesh, InstancedMesh, BufferGeometry, BufferAttribute, BoxGeometry, CylinderGeometry, SphereGeometry, TorusGeometry, PlaneGeometry, ExtrudeGeometry, Shape, Vector2, Vector3, Matrix4, Quaternion, Euler, Color, CanvasTexture, SpotLight, PointLight, DirectionalLight, HemisphereLight, FogExp2, MeshBasicMaterial, MeshStandardMaterial, NoToneMapping, SRGBColorSpace, PCFShadowMap, DoubleSide } from '../vendor/three.js';
import { pieceGeometry, shatter } from './solid.js';
import { rnd, clamp, mix, V, FIRE, studio, stone, rested, floor, dark, Specks, Sparks, Splinters, flame, ember, Lens } from './forge.js';
import { bannerSvg } from './battlefield.js';
import { vistaSvg } from './road.js';
import { sfx } from './sfx.js';

const T = 1.32, TAU = Math.PI * 2, C = (r, g, b) => new Color(r, g, b);

// ---------- the figures ----------
const M = (x = 0, y = 0, z = 0, rx = 0, ry = 0, rz = 0, s = 1) => new Matrix4().compose(V(x, y, z), new Quaternion().setFromEuler(new Euler(rx, ry, rz)), typeof s === 'number' ? V(s, s, s) : s);
/** One body out of many. Each part: [geometry, where, what it's made of: 0 stone, 1 metal, 2 wood, 3 light]. */
function build(parts) {
  const P = [], N = [], R = [], G = [], v = new Vector3();
  for (const [g0, m, gear = 0] of parts) { const g = g0.index ? g0.toNonIndexed() : g0, p = g.attributes.position, n = g.attributes.normal, r = g.attributes.rest || p, nm = m || M(); for (let i = 0; i < p.count; i++) { v.fromBufferAttribute(p, i).applyMatrix4(nm); P.push(v.x, v.y, v.z); v.fromBufferAttribute(n, i).transformDirection(nm); N.push(v.x, v.y, v.z); R.push(r.getX(i), r.getY(i), r.getZ(i)); G.push(gear); } }
  const g = new BufferGeometry(); for (const [k, a, s] of [['position', P, 3], ['normal', N, 3], ['rest', R, 3], ['gear', G, 1]]) g.setAttribute(k, new BufferAttribute(new Float32Array(a), s)); return g;
}
/** A pole from a to b. */
const pole = (a, b, r0, r1 = r0, gear = 2, n = 7) => { const d = b.clone().sub(a), L = d.length(); return [new CylinderGeometry(r1, r0, L, n), new Matrix4().compose(a.clone().lerp(b, 0.5), new Quaternion().setFromUnitVectors(V(0, 1, 0), d.normalize()), V(1, 1, 1)), gear]; };
const spear = (x, z, top, lean = 0) => { const a = V(x, 0.02, z), b = V(x + lean, top, z); return [pole(a, b, 0.014), pole(b, b.clone().add(b.clone().sub(a).normalize().multiplyScalar(0.17)), 0.034, 0.001, 3, 4)]; };
const pawn = (y = 0) => [pieceGeometry('p', T, 20), M(0, y)];
const horse = (s = 1) => [pieceGeometry('n', T, 20), M(0, 0, 0, 0, Math.PI, 0, s)];
const HOUND = [[-0.72, 0.5], [-0.58, 0.55], [-0.4, 0.46], [-0.1, 0.52], [0.1, 0.53], [0.25, 0.63], [0.3, 0.82], [0.38, 0.66], [0.48, 0.6], [0.6, 0.53], [0.52, 0.47], [0.36, 0.47], [0.24, 0.36], [0.2, 0.02], [0.1, 0.02], [0.08, 0.3], [-0.14, 0.32], [-0.3, 0.26], [-0.34, 0.02], [-0.44, 0.02], [-0.42, 0.32], [-0.46, 0.4]];
const FIGURES = {
  // yours: a kite shield and a spear with a cold light on it
  ashlar: () => [pawn(), ...spear(0.26, 0.3, 1.42), [new ExtrudeGeometry(new Shape([[-0.17, 0.2], [0, 0.25], [0.17, 0.2], [0.15, -0.05], [0, -0.3], [-0.15, -0.05]].map(([x, y]) => new Vector2(x, y))), { depth: 0.03, bevelEnabled: true, bevelSize: 0.02, bevelThickness: 0.015, bevelSegments: 2 }), M(0.3, 0.52, -0.06, 0, 1.2, 0), 0]],
  lead: () => [horse(1.22), pole(V(0.1, 0.75, 0.34), V(0.34, 0.8, 0.34), 0.02, 0.02, 1), pole(V(0.22, 0.72, 0.34), V(0.36, 1.95, 0.34), 0.045, 0.004, 3, 4)],
  delta: () => [pawn(0.72), pole(V(-0.13, 0, 0.1), V(-0.1, 0.8, 0.08), 0.022, 0.035), pole(V(0.13, 0, -0.1), V(0.1, 0.8, -0.08), 0.022, 0.035), [new TorusGeometry(0.46, 0.017, 6, 18, Math.PI * 0.86), M(0.12, 1.32, 0.3, 0, 0, -Math.PI * 0.43), 2], pole(V(0.02, 1.32, 0.3), V(0.7, 1.32, 0.3), 0.011, 0.011, 3), pole(V(0.13, 1.64, 0), V(0.4, 1.56, 0), 0.075, 0.012, 1)],
  even: () => [pawn(), [new BoxGeometry(0.34, 0.42, 0.46), M(-0.34, 0.55, 0), 2], [new BoxGeometry(0.36, 0.05, 0.48), M(-0.34, 0.62, 0), 1], ...spear(0.27, 0.28, 1.3), [new CylinderGeometry(0.13, 0.27, 0.12, 12), M(0, 1.05, 0), 1]],
  steppe: () => [horse(1.05), pole(V(-0.5, 0.62, 0.26), V(0.95, 1.2, 0.26), 0.017), pole(V(0.95, 1.2, 0.26), V(1.17, 1.29, 0.26), 0.045, 0.002, 3, 4)],
  arches: () => [pawn(), pole(V(-0.75, 0.42, 0.24), V(1.35, 0.98, 0.24), 0.015), pole(V(1.35, 0.98, 0.24), V(1.58, 1.04, 0.24), 0.04, 0.002, 3, 4), [new CylinderGeometry(0.14, 0.32, 0.13, 14), M(0.02, 1.03, 0), 1]],
  hedge: () => [pawn(), ...[[0.34, 0.2, 0.1, 0.2], [0.36, 0.5, -0.06, 0.21], [0.33, 0.8, 0.08, 0.18], [0.4, 0.34, -0.24, 0.17], [0.4, 0.68, 0.26, 0.16], [0.36, 0.2, 0.32, 0.16], [0.36, 0.86, -0.18, 0.14]].map(([x, y, z, r]) => [new SphereGeometry(r, 5, 4), M(x, y, z, rnd(0, 3), rnd(0, 3)), 0]), ...[[0.55, 0.55, 0.02], [0.53, 0.3, 0.2], [0.52, 0.8, 0.12], [0.55, 0.4, -0.2]].map(([x, y, z]) => [new SphereGeometry(0.03, 6, 5), M(x, y, z), 3])],
  wreck: () => [pawn(), pole(V(0.12, 0, 0.3), V(0.12, 1.5, 0.3), 0.016), [new TorusGeometry(0.13, 0.018, 6, 12, Math.PI * 1.15), M(0.25, 1.5, 0.3, 0, 0, 0), 1], [new CylinderGeometry(0.27, 0.27, 0.05, 18), M(0.32, 0.5, -0.04, 0, 0, Math.PI / 2), 2], [new SphereGeometry(0.07, 10, 8), M(0.37, 0.5, -0.04), 3]],
  // cut clean through the middle, with the light still in the cut; half a shield, and a sabre held up to say good morning
  twain: () => [pawn(), [pieceGeometry('p', T, 20), M(0.02, -0.004, 0, 0, 0, 0, V(0.07, 1.012, 1.06)), 3], pole(V(0.2, 0.62, 0.3), V(0.24, 1.46, 0.3), 0.026, 0.006, 1, 5), [new BoxGeometry(0.16, 0.03, 0.05), M(0.2, 0.62, 0.3), 1], [new ExtrudeGeometry(new Shape([[0, 0.3], [0.2, 0.26], [0.2, -0.02], [0, -0.32]].map(([x, y]) => new Vector2(x, y))), { depth: 0.04, bevelEnabled: true, bevelSize: 0.015, bevelThickness: 0.015, bevelSegments: 2 }), M(0.34, 0.56, 0.1, 0, 1.15, 0), 0], [new BoxGeometry(0.03, 0.58, 0.03), M(0.36, 0.55, 0.1), 3]],
  // twelve feet of whale rifle, a shawl, and a lamp on the hip
  vigil: () => [pawn(), pole(V(-0.62, 0.56, 0.27), V(0.3, 0.86, 0.27), 0.05, 0.034), pole(V(0.1, 0.83, 0.27), V(1.5, 1.27, 0.27), 0.026, 0.021, 1, 8), pole(V(1.5, 1.27, 0.27), V(1.72, 1.34, 0.27), 0.04, 0.002, 1, 4), [new CylinderGeometry(0.17, 0.33, 0.26, 14, 1, true), M(0, 0.72, 0), 2], [new BoxGeometry(0.12, 0.17, 0.12), M(0.12, 0.34, 0.34), 3], [new CylinderGeometry(0.02, 0.1, 0.07, 4), M(0.12, 0.46, 0.34, 0, 0.78, 0), 1], [new BoxGeometry(0.15, 0.025, 0.15), M(0.12, 0.245, 0.34), 1]],
  // a hood, a two-handed axe, and a pipe you can see before you see him
  kilns: () => [pawn(), [new SphereGeometry(0.235, 18, 12, 0, TAU, 0, Math.PI * 0.62), M(-0.035, 0.985, 0, 0, 0, 0.42, V(1, 1.12, 1)), 0], [new CylinderGeometry(0.2, 0.34, 0.24, 16, 1, true), M(-0.01, 0.76, 0), 0], pole(V(0.2, 0.18, 0.3), V(0.02, 1.52, 0.3), 0.026, 0.022), ...[1, -1].map((d) => [new ExtrudeGeometry(new Shape([[0, 0.07], [0.26, 0.2], [0.31, 0], [0.26, -0.2], [0, -0.07]].map(([x, y]) => new Vector2(x, y))), { depth: 0.02, bevelEnabled: true, bevelSize: 0.012, bevelThickness: 0.014, bevelSegments: 1 }), M(0.035, 1.4, 0.3 - d * 0.01, 0, d > 0 ? 0 : Math.PI, d * 0.13), 1]), pole(V(0.2, 0.9, 0.05), V(0.34, 0.87, 0.07), 0.014, 0.014, 2), [new CylinderGeometry(0.045, 0.034, 0.09, 10), M(0.37, 0.9, 0.075), 2], [new SphereGeometry(0.043, 10, 8), M(0.37, 0.95, 0.075), 3]],
  // a rook as tall as a pawn, with somebody's letter in his beak
  rookery: () => { const wing = [[-0.02, 0.24], [0.14, 0.12], [0.1, -0.12], [-0.16, -0.36], [-0.6, -0.52], [-0.46, -0.34], [-0.56, -0.32], [-0.38, -0.16], [-0.44, -0.12], [-0.24, 0.06]].map(([x, y]) => new Vector2(x, y)); return [[new SphereGeometry(0.3, 20, 16), M(-0.04, 0.6, 0, 0, 0, 0.62, V(1.18, 0.98, 0.84)), 0], [new SphereGeometry(0.175, 18, 14), M(0.2, 0.98, 0), 0], [new CylinderGeometry(0.14, 0.24, 0.26, 16), M(0.13, 0.83, 0, 0, 0, -0.42), 0], pole(V(0.3, 1, 0), V(0.66, 0.9, 0), 0.075, 0.008, 1, 8), ...[1, -1].map((d) => [new ExtrudeGeometry(new Shape(wing), { depth: 0.03, bevelEnabled: true, bevelSize: 0.02, bevelThickness: 0.02, bevelSegments: 2 }), M(-0.02, 0.72, d * 0.25 - 0.015, d * 0.16, 0, 0), 0]), [new BoxGeometry(0.3, 0.03, 0.2), M(-0.44, 0.32, 0, 0, 0, 0.7), 0], ...[0.1, -0.1].flatMap((z) => [pole(V(0, 0.36, z), V(0.03, 0.03, z), 0.022, 0.018, 1), pole(V(-0.08, 0.02, z), V(0.17, 0.02, z), 0.02, 0.01, 1)]), [new SphereGeometry(0.028, 8, 6), M(0.29, 1.04, 0.125), 3], [new SphereGeometry(0.028, 8, 6), M(0.29, 1.04, -0.125), 3], [new BoxGeometry(0.21, 0.15, 0.012), M(0.66, 0.85, 0.02, 0, 0.25, -0.16), 3]]; },
  stacks: () => { const g = new ExtrudeGeometry(new Shape(HOUND.map(([x, y]) => new Vector2(x, y))), { depth: 0.1, bevelEnabled: true, bevelSize: 0.045, bevelThickness: 0.07, bevelSegments: 3 }); g.translate(0, 0, -0.05); return [[g, M(0, 0.04, 0, 0, 0, 0, 1.12), 0], [new SphereGeometry(0.026, 8, 6), M(0.47, 0.68, 0.12), 3], [new SphereGeometry(0.026, 8, 6), M(0.47, 0.68, -0.12), 3], [new TorusGeometry(0.13, 0.02, 6, 14), M(0.27, 0.63, 0, Math.PI / 2, 0.7, 0), 1]]; },
};
/** Stone (dark and light grain), the light inside, the haze over their land. */
const LANDS = {
  delta: { lo: C(0.012, 0.045, 0.034), hi: C(0.05, 0.16, 0.115), hot: C(0.25, 1, 0.55), haze: C(0.018, 0.034, 0.032), rough: 0.22 },
  even: { lo: C(0.13, 0.042, 0.02), hi: C(0.3, 0.115, 0.055), hot: C(1, 0.55, 0.16), haze: C(0.036, 0.026, 0.022), rough: 0.6 },
  steppe: { lo: C(0.10, 0.03, 0.014), hi: C(0.21, 0.07, 0.03), hot: C(1, 0.24, 0.05), haze: C(0.04, 0.024, 0.018), rough: 0.42 },
  arches: { lo: C(0.022, 0.035, 0.055), hi: C(0.07, 0.10, 0.145), hot: C(1, 0.8, 0.36), haze: C(0.024, 0.03, 0.036), rough: 0.3 },
  hedge: { lo: C(0.016, 0.038, 0.01), hi: C(0.06, 0.115, 0.03), hot: C(0.72, 1, 0.12), haze: C(0.02, 0.03, 0.018), rough: 0.55 },
  wreck: { lo: C(0.008, 0.011, 0.014), hi: C(0.03, 0.042, 0.05), hot: C(1, 0.46, 0.07), haze: C(0.018, 0.028, 0.034), rough: 0.18 },
  twain: { lo: C(0.055, 0.05, 0.046), hi: C(0.15, 0.14, 0.13), hot: C(1, 0.3, 0.42), haze: C(0.03, 0.03, 0.036), rough: 0.5 },
  vigil: { lo: C(0.02, 0.022, 0.026), hi: C(0.075, 0.08, 0.09), hot: C(0.95, 0.9, 0.72), haze: C(0.028, 0.032, 0.034), rough: 0.26 },
  kilns: { lo: C(0.016, 0.014, 0.013), hi: C(0.075, 0.066, 0.062), hot: C(1, 0.13, 0.03), haze: C(0.036, 0.022, 0.018), rough: 0.72 },
  rookery: { lo: C(0.006, 0.006, 0.013), hi: C(0.026, 0.027, 0.05), hot: C(0.95, 0.03, 0.12), haze: C(0.028, 0.03, 0.046), rough: 0.15 },
  stacks: { lo: C(0.008, 0.007, 0.016), hi: C(0.034, 0.03, 0.06), hot: C(0.72, 0.4, 1), haze: C(0.024, 0.02, 0.034), rough: 0.16 },
};
export const hasStone = (kind) => !!LANDS[kind];
const built = new Map();
function figure(k) { if (!built.has(k)) built.set(k, build(FIGURES[k]())); return built.get(k); }
/** A tower of their castle, with a light in every window. */
function tower() { if (!built.has('tower')) built.set('tower', build([[pieceGeometry('r', T, 28), M()], ...[[0.3, 0.5], [2.1, 0.62], [3.6, 0.5], [5.1, 0.6], [0.9, 0.72], [4.4, 0.74]].map(([a, y]) => [new BoxGeometry(0.03, 0.075, 0.035), M(Math.cos(a) * 0.178, y, Math.sin(a) * 0.178, 0, -a, 0), 3])])); return built.get('tower'); }
/** The same soldier in pieces, for when he falls. */
function rubble(k) { const key = `~${k}`; if (!built.has(key)) { const body = k === 'rook' ? [[pieceGeometry('r', T, 24), M()]] : FIGURES[k]().filter((q) => !q[2]).slice(0, 1); built.set(key, [0, 1].map(() => shatter(build(body), k === 'rook' ? 14 : 8).map((g) => { g.computeBoundingBox(); const c = g.boundingBox.getCenter(V(0, 0, 0)); rested(g); g.translate(-c.x, -c.y, -c.z); return { g, c }; }))); } const s = built.get(key); return s[Math.floor(Math.random() * s.length)]; }

// ---------- one picture for all battles ----------
let gl = null, owner = null;
function hall() {
  if (gl) return gl;
  const r = new WebGLRenderer({ antialias: false, alpha: false, powerPreference: 'high-performance' }); r.toneMapping = NoToneMapping; r.outputColorSpace = SRGBColorSpace; r.shadowMap.enabled = true; r.shadowMap.type = PCFShadowMap;
  const lens = new Lens(r); lens.level = 1; r.domElement.addEventListener('webglcontextlost', (e) => { e.preventDefault(); gl = null; }); return (gl = { r, lens, env: studio(r) });
}
const picture = (markup, w, t, soft = 0) => new Promise((ok) => { const im = new Image(); im.onload = () => { const c = document.createElement('canvas'); c.width = w; c.height = t; const g = c.getContext('2d'); if (soft) { const q = document.createElement('canvas'); q.width = w / soft; q.height = t / soft; q.getContext('2d').drawImage(im, 0, 0, q.width, q.height); g.imageSmoothingQuality = 'high'; g.drawImage(q, 0, 0, w, t); const d = g.createLinearGradient(0, 0, 0, t); d.addColorStop(0, '#000'); d.addColorStop(0.3, 'rgba(0,0,0,.25)'); d.addColorStop(0.7, 'rgba(0,0,0,0)'); d.addColorStop(1, 'rgba(0,0,0,.7)'); g.fillStyle = d; g.fillRect(0, 0, w, t); } else g.drawImage(im, 0, 0, w, t); const x = new CanvasTexture(c); x.colorSpace = SRGBColorSpace; ok(x); }; im.onerror = () => ok(null); im.src = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(markup)}`; });
const svg = (body, box, w, t) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${box}" width="${w}" height="${t}" preserveAspectRatio="none">${body}</svg>`;

/** opts as in battlefield.js: road, foe, tall, rows, cols, apart. line: -1 (they're on top of you) … 1 (you've broken through). */
export class StoneField {
  constructor(box, { road, foe, tall = false, rows = 3, cols = 4, apart = false, siege = false }) {
    Object.assign(this, { box, foe, tall, rows, cols, line: 0, at: 0, t: 0, quake: 0, units: [], chunks: [], fires: [], order: 'hold', beat: 0, dead: false, last: 0, slowFrames: 0, apart: apart ? 1 : 0, trash: [] });
    const { r, lens, env } = this.kit = hall(); this.r = r; this.lens = lens; this.cv = r.domElement; this.cv.className = 'war-field'; this.cv.setAttribute('aria-hidden', 'true'); box.append(this.cv);
    const L = this.L = LANDS[foe], s = this.scene = new Scene(); s.environment = env; s.fog = new FogExp2(L.haze.clone().multiplyScalar(0.5), tall ? 0.07 : 0.06); this.cam = new PerspectiveCamera(30, 1, 0.1, 60); this.sky = dark(); this.sky.material.uniforms.haze.value.copy(L.haze).multiplyScalar(1.5); s.add(this.sky);
    const key = this.key = new SpotLight('#e6ecff', 21, 0, 0.62, 0.9, 1.6); key.position.set(-3.5, 6.5, 5); key.target.position.set(0.4, 0.3, 0); key.castShadow = true; key.shadow.mapSize.set(1024, 1024); key.shadow.camera.near = 2; key.shadow.camera.far = 20; key.shadow.bias = -0.0005; key.shadow.normalBias = 0.02;
    const rim = new DirectionalLight('#a9c6ff', 2.6); rim.position.set(3, 3.4, -5); this.pop = new PointLight('#ffffff', 0, 8, 1.6); s.add(key, key.target, rim, new HemisphereLight('#6f83aa', '#0b0d12', 0.22), this.pop);
    this.floor = floor(lens.mir.texture); this.floor.u.hot.value = L.hot; this.floor.u.dim.value = 0.42; s.add(this.floor);
    this.mats = { 1: stone('w', null, { alive: 0 }), '-1': stone('b', null, { alive: 0.5, tone: L }) }; this.inn = { 1: ember(FIRE.w.hot), '-1': ember(L.hot) };
    for (const side of [1, -1]) { const wide = side < 0 && (foe === 'steppe' || foe === 'stacks') ? 1.3 : 1, nc = Math.max(2, Math.round(cols / wide)); for (let q = 0; q < rows; q++) for (let c = 0; c < nc; c++) this.units.push({ side, row: q, col: c * wide + (q % 2) * 0.35 + rnd(-0.05, 0.05), x: null, ph: rnd(0, 0.12), on: true, lunge: 0, pace: rnd(0.9, 1.1), dz: rnd(-0.06, 0.06), turn: rnd(-0.08, 0.08) }); }
    this.lead = { side: 1, row: rows - 1.35, col: -0.85, x: null, ph: 0, on: true, lunge: 0, pace: 1, dz: 0, turn: 0, lead: true }; this.units.push(this.lead);
    for (const side of [1, -1]) this.units.filter((q) => q.side === side && !q.lead).forEach((q, i) => { q.slot = i; });
    const crowd = (k, m, n) => { const im = new InstancedMesh(figure(k), m, n); im.castShadow = im.receiveShadow = true; im.frustumCulled = false; s.add(im); return im; }; this.im = { 1: crowd('ashlar', this.mats[1], 30), '-1': crowd(foe, this.mats[-1], 30) }; this.boss = crowd('lead', this.mats[1], 1);
    this.dust = new Specks(120, true); this.motes = new Specks(160, false); this.sparks = new Sparks(220); this.chips = { 1: new Splinters(this.mats[1], 90), '-1': new Splinters(this.mats[-1], 90) }; s.add(this.dust.obj, this.motes.obj, this.sparks.obj, this.chips[1].obj, this.chips[-1].obj);
    for (let i = 0; i < 34; i++) this.motes.add({ p: V(rnd(-5, 5), rnd(0.1, 3), rnd(-4, 3)), v: V(rnd(-0.05, 0.05), rnd(-0.01, 0.04), 0), c: L.hot.clone().lerp(C(0.7, 0.8, 1), 0.5), s: rnd(0.012, 0.03), a: 0.4, life: 90, drag: 0, wink: rnd(0.6, 2) });
    this.towers = []; if (siege) for (const [x, z, k] of [[3.1, -3.3, 2.4], [1.2, -4.9, 2], [5.2, -5, 2.9]]) { const m = new Mesh(tower(), this.mats[-1]); m.position.set(x, 0, z); m.scale.setScalar(k); m.castShadow = true; s.add(m); this.towers.push({ m, k, on: true }); } // the castle itself
    this.flags = []; this.hide = [this.sky];
    this.pics = Promise.all([picture(svg(vistaSvg(road, false), '0 128 400 150', 1024, 384), 1024, 384, 5), ...['', foe].map((k) => picture(bannerSvg(k).replace('<svg ', '<svg xmlns="http://www.w3.org/2000/svg" width="232" height="304" '), 232, 304))]).then(([far, mine, theirs]) => {
      if (this.dead) return;
      if (far) { const g = new CylinderGeometry(16, 16, 10, 40, 1, true, Math.PI * 0.5, Math.PI); this.trash.push(far, g); const m = this.far = new Mesh(g, new MeshBasicMaterial({ map: far, color: L.haze.clone().multiplyScalar(2.6).lerp(C(0.05, 0.06, 0.085), 0.4), side: DoubleSide, fog: false })); m.position.set(0, 3.4, 0); m.scale.x = -1; s.add(m); this.hide.push(m); }
      for (const [side, map] of [[1, mine], [-1, theirs]]) if (map) for (const [row, col] of [[0, 1.2], [rows - 1, 2.4]]) { const g = new PlaneGeometry(0.78, 1.02, 8, 1); g.translate(0.36, 1.25, 0); const m = new Mesh(g, new MeshStandardMaterial({ map, transparent: true, alphaTest: 0.35, side: DoubleSide, roughness: 0.9, color: '#6c6c6c', emissive: '#ffffff', emissiveMap: map, emissiveIntensity: 0.02 })); m.castShadow = true; s.add(m); this.trash.push(map, g); this.flags.push({ m, side, row, col, base: g.attributes.position.array.slice() }); }
    }).catch(() => {}).then(() => { this.ready = true; });
    owner = this; this.go = (now) => this.frame(now); requestAnimationFrame(this.go);
  }

  size() {
    const w = this.box.clientWidth, t = this.box.clientHeight; if (!w || !t) return false;
    if (w !== this.w || t !== this.th || this.lv !== this.lens.level || this.mine !== owner) { this.w = w; this.th = t; this.lv = this.lens.level; this.mine = owner; this.r.setPixelRatio(Math.min(this.lens.level > 1 ? 1 : 1.5, window.devicePixelRatio || 1)); this.r.setSize(w, t, false); this.lens.size(w, t); const c = this.cam; c.aspect = w / t; const a = c.aspect; if (this.tall) { c.fov = a < 1 ? 29 : 25; } else c.fov = clamp(50 / a, 10, 26); c.updateProjectionMatrix(); }
    return true;
  }
  spot(q) { const gap = 0.62, z = (q.row - (this.rows - 1) / 2) * 0.92; return { z, x: this.at * 1.7 - q.side * (gap + q.col * 0.86 + this.apart * 2.5) }; }
  puff(x, z, n, r = 0.4) { for (let i = 0; i < n; i++) this.dust.add({ p: V(x + rnd(-0.2, 0.2), rnd(0.03, 0.12), z + rnd(-0.15, 0.15)), v: V(rnd(-0.5, 0.5), rnd(0.08, 0.4), rnd(-0.3, 0.3)), c: this.L.haze.clone().multiplyScalar(3).lerp(C(0.12, 0.13, 0.15), 0.6), s: rnd(0.3, 0.7) * (0.6 + r), a: 0.3, grow: 1.6, drag: 2, life: rnd(0.8, 1.8) }); }
  shake(k) { this.quake = Math.max(this.quake, k); }
  spray(p, side, n, pow) { const c = side > 0 ? FIRE.w.hot : this.L.hot; for (let i = 0; i < n; i++) this.sparks.add({ p: p.clone(), v: V(side * rnd(0, 1) + rnd(-0.5, 0.5), rnd(0, 1), rnd(-0.6, 0.7)).multiplyScalar(pow * rnd(0.3, 1)), c: c.clone().lerp(C(1, 1, 1), rnd(0, 0.3)).multiplyScalar(1.6), w: 0.012, len: 0.06, life: rnd(0.25, 0.8) }); }

  /** One of them breaks: stone on the floor, and the light goes out of him. */
  smash(q, push = 1) {
    if (!q.on || this.dead) return; q.on = false; const kind = q.side > 0 ? 'ashlar' : this.foe, lift = kind === 'delta' ? 0 : 0, z = this.spot(q).z + q.dz, turn = new Quaternion().setFromAxisAngle(V(0, 1, 0), (q.side > 0 ? 0 : Math.PI) + q.turn);
    for (const { g, c } of rubble(kind)) { const m = new Mesh(g, g.groups.length ? [this.mats[q.side], this.inn[q.side]] : this.mats[q.side]), o = c.clone().applyQuaternion(turn); m.position.set(q.x + o.x, q.y + o.y + lift, z + o.z); m.quaternion.copy(turn); m.castShadow = true; this.scene.add(m); this.chunks.push({ m, t: 0, life: rnd(2.2, 3.4), v: V(-q.side * rnd(0.6, 2.4) * push + o.x * 2.4, rnd(0.8, 2.6) * push * (0.5 + o.y * 0.6), o.z * 3 + rnd(-0.6, 0.6)), w: V(rnd(-8, 8), rnd(-8, 8), rnd(-8, 8)), r: 0.09 }); }
    const p = V(q.x, 0.7, z); this.spray(p, -q.side, 14, 3); for (let i = 0; i < 9; i++) this.chips[q.side].add({ p: p.clone(), v: V(-q.side * rnd(0, 2), rnd(0.5, 2.6), rnd(-1, 1.2)), s: rnd(0.02, 0.06) });
    const f = this.fires.find((x) => x.t >= 1) || (this.fires.length < 7 ? this.newFire() : null); if (f) { f.t = 0; f.m.material = f.kinds[q.side].material; f.m.position.set(q.x, 0.05, z); f.m.visible = true; } this.puff(q.x, z, 3);
  }
  /** A tower comes down: from the top, slowly, in big blocks. */
  topple(w) {
    if (!w.on || this.dead) return; w.on = false; w.m.visible = false; const at = w.m.position; for (const { g, c } of rubble('rook')) { const m = new Mesh(g, [this.mats[-1], this.inn[-1]]); m.scale.setScalar(w.k); m.position.set(at.x + c.x * w.k, c.y * w.k, at.z + c.z * w.k); m.castShadow = true; this.scene.add(m); this.chunks.push({ m, k: w.k, t: 0, life: 6, wait: Math.max(0, 0.5 - c.y * 0.42), v: V(-rnd(0.2, 1.3) * c.y, rnd(0, 0.8), rnd(0.1, 1.2) * c.y), w: V(rnd(-1.5, 1.5), rnd(-1, 1), rnd(-0.5, 2.4)), r: 0.12 * w.k }); }
    this.puff(at.x, at.z + 0.6, 12, 1.6); this.shake(1.6); sfx('slam', 0.9); sfx('crack', 0.8); for (let i = 0; i < 24; i++) this.chips[-1].add({ p: V(at.x + rnd(-0.6, 0.6), rnd(0.8, 3), at.z + 0.5), v: V(rnd(-1.6, 1), rnd(0, 2), rnd(0, 1.6)), s: rnd(0.04, 0.1) });
  }
  newFire() { const kinds = { 1: flame('w'), '-1': flame('b') }; kinds[-1].u.hot.value = this.L.hot; kinds[-1].u.deep.value = this.L.hot.clone().multiply(C(0.5, 0.3, 0.45)); for (const k of [1, -1]) kinds[k].material.uniforms = kinds[k].u; const m = kinds[1]; m.kinds = kinds; this.scene.add(m); const f = { m, kinds, t: 1 }; this.fires.push(f); return f; }
  fall(side, n) { const live = this.units.filter((q) => q.side === side && q.on && !q.lead).sort((a, b) => a.col - b.col + rnd(-0.6, 0.6)); live.slice(0, Math.min(n, live.length - 2)).forEach((q, i) => setTimeout(() => this.smash(q), i * 90 + rnd(0, 60))); }

  clash(side, line, n = 2) {
    this.line = line; const live = this.units.filter((q) => q.side === side && q.on); for (const q of live) q.lunge = 1 + rnd(0, 0.2) + q.col * 0.05; const far = side < 0 && this.foe === 'delta';
    if (far) live.forEach((q, i) => { if (i % 2) return; setTimeout(() => { if (this.dead || q.x == null) return; const a = V(q.x + 0.4 * -1, 1.3, this.spot(q).z); for (let k = 0; k < 3; k++) this.sparks.add({ p: a.clone(), v: V(-rnd(5.4, 7), rnd(1.2, 1.9), rnd(-0.2, 0.2)), g: 8, drag: 0.1, c: this.L.hot.clone().multiplyScalar(2), w: 0.02, len: 0.09, life: 0.6 }); }, i * 25); });
    setTimeout(() => { if (this.dead) return; this.shake(1); this.pop.color.copy(side > 0 ? FIRE.w.hot : this.L.hot); this.flash = 1; const x = this.at * 1.7; for (let i = 0; i < 4; i++) this.spray(V(x + rnd(-0.2, 0.2), rnd(0.5, 1), rnd(-1.2, 1.4)), side, 14, 4.2); this.puff(x, 0, 6); this.fall(-side, n); }, far ? 420 : 240);
    sfx('drum', 0.9); setTimeout(() => { sfx(Math.random() < 0.5 ? 'hit1' : 'hit2', 0.8); sfx('crack', 0.7); }, 240);
  }
  /** It's over: the line breaks from the front to the back, and who's left runs. */
  rout(loser) {
    this.loser = loser; this.order = 'broken'; this.line = -loser * 0.9; for (const q of this.units) if (q.side !== loser) q.lunge = 1.2; sfx('boom', 0.9); this.flash = 1.4; this.pop.color.copy(loser > 0 ? this.L.hot : FIRE.w.hot);
    const all = this.units.filter((q) => q.side === loser && q.on).sort((a, b) => a.col - b.col), n = Math.ceil(all.length * 0.62); all.forEach((q, i) => { if (i < n && !q.lead) setTimeout(() => this.smash(q, 1.25), 180 + i * 85); else q.flee = 1; }); if (loser < 0) this.towers.forEach((w, i) => setTimeout(() => this.topple(w), 700 + i * 420));
    this.floor.u.hot.value = loser > 0 ? this.L.hot : FIRE.w.hot; this.crack = 0; sfx('shatter', 0.9); [0, 0.28, 0.5].forEach((t, i) => setTimeout(() => { if (!this.dead) { sfx('drum', 1); this.shake(1.6 - i * 0.4); } }, t * 1000));
  }
  advance() { this.order = 'march'; }
  meet() { this.apart = 0; this.order = 'hold'; }

  frame(now) {
    if (this.dead) return; requestAnimationFrame(this.go); if (owner !== this) { if (owner && !owner.dead) return; owner = this; this.box.prepend(this.cv); this.w = 0; }
    if (!this.box.isConnected) { if (this.was) this.stop(); return; } this.was = true; if (document.hidden) { this.last = 0; return; } if (this.last && now - this.last < 24) return;
    const ms = now - this.last, dt = this.last ? Math.min(0.06, ms / 1000) : 0.016; if (this.last && this.ready && this.t > 0.6 && this.lens.level < 2) { this.slowFrames = ms > 48 ? this.slowFrames + 1 : Math.max(0, this.slowFrames - 0.5); if (this.slowFrames > 8) { this.slowFrames = 0; this.lens.level = 2; } } this.last = now;
    if (!this.ready || !this.size()) return; this.step(dt); this.draw();
  }
  step(dt) {
    this.t += dt; this.at += (this.line - this.at) * Math.min(1, dt * 2.6); this.quake *= Math.exp(-5 * dt); this.flash = (this.flash || 0) * Math.exp(-5 * dt); this.pop.intensity = 26 * this.flash; this.pop.position.set(this.at * 1.7, 1, 0.6);
    if (this.order === 'march') { this.apart = Math.max(0.1, this.apart - dt * 0.21); const b = Math.floor(this.t / 0.5); if (b !== this.beat && this.apart > 0.11) { this.beat = b; sfx('drum', b % 4 ? 0.55 : 1); this.shake(b % 4 ? 0.16 : 0.45); for (let i = 0; i < 2; i++) { const q = this.units[Math.floor(rnd(0, this.units.length))]; if (q.x != null) this.puff(q.x, this.spot(q).z, 1); } } }
    if (this.crack !== undefined && this.crack < 1) { this.crack = Math.min(1, this.crack + dt * 0.45); this.floor.u.hit.value.set(this.at * 1.7, 0, 3.4 * (1 - (1 - this.crack) ** 4), 1.4 * (1 - this.crack)); }
    const m = new Matrix4(), q0 = new Quaternion(), e = new Euler(), one = V(1, 1, 1); this.boss.count = 0;
    for (const q of this.units) {
      if (!q.on) { if (!q.lead) this.im[q.side].setMatrixAt(q.slot, m.makeScale(0, 0, 0)); continue; } if (q.lunge > 0) q.lunge -= dt * 1.7; const { x, z } = this.spot(q); let want = x + (q.lunge > 0 ? q.side * 0.75 * Math.sin(Math.min(1, q.lunge) * Math.PI) : 0); if (q.flee) want = -q.side * 9 + 0; else if (this.order === 'broken' && q.side !== this.loser) want += q.side * 0.9;
      if (q.x == null) q.x = want; const max = (q.flee ? 2.6 : q.lunge > 0 ? 5 : 1.7) * q.pace, v = clamp((want - q.x) * 5, -max, max); q.x += v * dt; const go = q.go = mix(q.go || 0, clamp(Math.abs(v) / 0.7), Math.min(1, dt * 8)); q.ph += dt * (q.flee || q.lunge > 0 ? 3.4 : 2) * (0.15 + go * 0.85); if (this.order === 'march') q.ph = this.t * 2 + (q.dz + 0.06) * 0.8;
      q.y = Math.abs(Math.sin(q.ph * Math.PI)) * 0.13 * go; const face = (q.side > 0 ? 0 : Math.PI) + (q.flee ? Math.PI : 0) + q.turn, lean = -(q.lunge > 0 ? 0.3 * Math.sin(Math.min(1, q.lunge) * Math.PI) : 0.05 * go) + Math.sin(q.ph * TAU) * 0.035 * go;
      e.set(0, face, lean, 'YXZ'); m.compose(V(q.x, q.y, z + q.dz), q0.setFromEuler(e), one); if (q.lead) { this.boss.setMatrixAt(0, m); this.boss.count = 1; } else { this.im[q.side].setMatrixAt(q.slot, m); }
    }
    for (const s of [1, -1]) { this.im[s].count = this.units.filter((q) => q.side === s && !q.lead).length; this.im[s].instanceMatrix.needsUpdate = true; } this.boss.instanceMatrix.needsUpdate = true;
    for (const f of this.flags) { const near = this.units.filter((q) => q.on && q.side === f.side && !q.lead); f.m.visible = near.length > 0; const x = this.at * 1.7 - f.side * (0.62 + f.col * 0.86 + this.apart * 2.5); f.x = f.x === undefined ? x : f.x + clamp((x - f.x) * 4, -1.8, 1.8) * dt; f.m.position.set(f.x, 0.62 + Math.abs(Math.sin(this.t * TAU)) * (this.order === 'march' ? 0.04 : 0), (f.row - (this.rows - 1) / 2) * 0.92 - 0.3); const p = f.m.geometry.attributes.position; for (let i = 0; i < p.count; i++) { const u = f.base[i * 3]; p.setZ(i, Math.sin(this.t * 4.2 + u * 6 + f.row) * 0.1 * u); } p.needsUpdate = true; }
    this.chunks = this.chunks.filter((c) => { c.t += dt; if (c.wait > c.t) return true; c.v.y -= 9.8 * dt; c.m.position.addScaledVector(c.v, dt); if (c.m.position.y < c.r && c.v.y < 0) { c.m.position.y = c.r; c.v.y *= -0.3; c.v.x *= 0.55; c.v.z *= 0.55; c.w.multiplyScalar(0.5); } const a = c.w.length(); if (a > 0.05) c.m.quaternion.premultiply(q0.setFromAxisAngle(V(c.w.x / a, c.w.y / a, c.w.z / a), a * dt)); c.m.scale.setScalar((c.k || 1) * (1 - clamp((c.t / c.life - 0.75) / 0.25) ** 2 * 0.99)); if (c.t < c.life) return true; this.scene.remove(c.m); return false; });
    for (const f of this.fires) { if (f.t >= 1) continue; f.t = Math.min(1, f.t + dt * 0.62); const u = f.t, k = f.kinds; for (const s of [1, -1]) { const w = k[s].u; w.t.value += dt; w.o.value = Math.min(1, u * 9) * (1 - u) ** 1.2; w.grow.value = u; } f.m.position.y = 0.05 + u * 0.8; f.m.scale.set(0.62 + 0.4 * u, 1.15 + 0.7 * u, 1); if (u >= 1) f.m.visible = false; }
    this.sky.material.uniforms.t.value += dt; this.chips[1].step(dt); this.chips[-1].step(dt);
    const c = this.cam, j = this.quake * 0.045, w = c.aspect; let E, L; if (this.tall) { if (w < 1) { const x = this.at * 1.7 + (this.won = mix(this.won || 0, this.order === 'broken' ? (this.loser < 0 ? 1.45 : -0.9) : 0, Math.min(1, dt * 2))); E = V(x - 3.1 - this.apart * 1.3 + Math.max(0, this.won) * 0.9, 1.7 - this.apart * 0.75 - Math.max(0, this.won) * 0.35, 7.7 + this.apart * 0.6 - Math.max(0, this.won) * 0.5); L = V(x + 0.12 + this.apart * 1.1, 0.78 + this.apart * 0.22, -0.15); } else { this.won = mix(this.won || 0, this.order === 'broken' ? 1 : 0, Math.min(1, dt * 1.8)); const x = this.at * 1.7 * this.won, win = this.loser < 0 ? this.won : 0; E = V(x - 2.4 - this.apart + win * 2.1, 1.5 - win * 0.3, 8.6 + this.apart * 1.5 - win * 1.1); L = V(x + 0.1 + win * 0.95, 0.62 + win * 0.12, 0); } E.x += Math.sin(this.t * 0.16) * 0.25; } else { const x = this.at * 1.25; E = V(x - 1.3 + Math.sin(this.t * 0.2) * 0.25, 1.35, 9.6); L = V(x, 0.68, 0); }
    E.x += rnd(-j, j); E.y += rnd(-j, j); c.position.copy(E); c.lookAt(L); c.updateMatrixWorld(); const H = this.lens.H || 400, k = H / (2 * Math.tan((c.fov * Math.PI) / 360)); this.dust.step(dt, k); this.motes.step(dt, k); this.sparks.step(dt, E); this.lens.focus = E.distanceTo(L); this.lens.open = this.tall ? 0.6 : 0;
  }
  draw() { if (owner !== this) return; this.lens.flash = 0; this.lens.flip = false; this.lens.draw(this.scene, this.cam, this.floor, this.hide); this.drawn = true; }
  stop() { if (this.dead) return; this.dead = true; if (owner === this) { owner = null; this.cv.remove(); } this.key.shadow.map?.dispose(); this.trash.forEach((x) => x.dispose()); for (const k of [1, -1]) { this.im[k].dispose(); this.mats[k].dispose(); this.inn[k].dispose(); } this.boss.dispose(); this.floor.material.dispose(); }
}

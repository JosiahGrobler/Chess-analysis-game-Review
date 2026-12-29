// The living warriors: six people, one for each kind of piece (their shapes are in bodies.js), in steel, gold, cloth and leather, painted by the light.
// This file puts them on their bones and says what they're made of; melee.js makes them fight.
import {
  Vector4, BufferGeometry, BufferAttribute, Vector2, Vector3, Matrix4, Color,
  SkinnedMesh, Group, Skeleton, Bone, MeshLambertMaterial, MeshBasicMaterial, BackSide, DoubleSide, CanvasTexture,
} from '../vendor/three.js';
import { shatter } from './solid.js';
import { V, M, crease, detail, clamp, STONE, CLOTH, LINEN, LEATHER, MAIL } from './shapes.js';
import { BONES, PARENT, BUILD, joints, parts, clothWeight } from './bodies.js';
export { M, crease, STONE, TRIM, WOOD, CLOTH, HOLLOW, SEAM, STEEL, RAW } from './shapes.js';
export { BONES, BUILD } from './bodies.js';

// ---------- putting them together ----------
/** How much of a point is hidden by the other parts: dirt gathers there. Cheap: every part counts as a box. */
function occlude(list) {
  for (const a of list) { a.g.computeBoundingBox(); const b = a.g.boundingBox; a.c = b.getCenter(V()); a.h = b.getSize(V()).multiplyScalar(0.5).addScalar(0.012); a.inv = a.m.clone().invert(); a.wc = a.c.clone().applyMatrix4(a.m); a.r = a.h.length() * Math.cbrt(Math.abs(a.m.determinant())); }
  const p = V(), n = V(), w = V(), q = V(); for (const a of list) { const P = a.g.attributes.position, N = a.g.attributes.normal, o = new Float32Array(P.count), near = list.filter((b) => b !== a && b.wc.distanceTo(a.wc) < b.r + a.r + 0.1); for (let i = 0; i < P.count; i++) { p.fromBufferAttribute(P, i).applyMatrix4(a.m); n.fromBufferAttribute(N, i).transformDirection(a.m); let s = 0; for (const d of [0.035, 0.09]) for (const b of near) { w.copy(p).addScaledVector(n, d); if (w.distanceToSquared(b.wc) > b.r * b.r) continue; q.copy(w).applyMatrix4(b.inv).sub(b.c); const e = Math.max(Math.abs(q.x) / b.h.x, Math.abs(q.y) / b.h.y, Math.abs(q.z) / b.h.z); if (e < 1) s += (d < 0.05 ? 0.5 : 0.28) * Math.min(1, (1 - e) * 4); } if (p.y < 0.05) s += (0.05 - p.y) * 9; o[i] = Math.min(1, s); } a.occ = o; }
}
/** One geometry out of all parts, tied to the bones. */
function weld(list) {
  occlude(list); let n = 0; for (const a of list) n += a.g.attributes.position.count; const P = new Float32Array(n * 3), N = new Float32Array(n * 3), S = new Float32Array(n * 3), O = new Float32Array(n), MT = new Float32Array(n), SI = new Uint16Array(n * 4), SW = new Float32Array(n * 4), v = V(); let o = 0;
  for (const a of list) { const g = a.g, c = g.attributes.position.count, flip = a.m.determinant() < 0; for (let i = 0; i < c; i++) { const j = o + i; v.fromBufferAttribute(g.attributes.position, i).applyMatrix4(a.m); P.set([v.x, v.y, v.z], j * 3); if (a.cape || a.leg) { const [b0, b1, u] = clothWeight(a, v); SI.set([b0, b1, 0, 0], j * 4); SW.set([1 - u, u, 0, 0], j * 4); } else { SI[j * 4] = a.bone; SW[j * 4] = 1; } v.fromBufferAttribute(g.attributes.normal, i).transformDirection(a.m); if (flip) v.negate(); N.set([v.x, v.y, v.z], j * 3); v.fromBufferAttribute(g.attributes.soft, i).transformDirection(a.m); S.set([v.x, v.y, v.z], j * 3); O[j] = a.occ[i]; MT[j] = a.mat; } o += c; }
  const g = new BufferGeometry(); g.setAttribute('position', new BufferAttribute(P, 3)); g.setAttribute('normal', new BufferAttribute(N, 3)); g.setAttribute('soft', new BufferAttribute(S, 3)); g.setAttribute('rest', new BufferAttribute(P.slice(), 3)); g.setAttribute('occ', new BufferAttribute(O, 1)); g.setAttribute('mat', new BufferAttribute(MT, 1)); g.setAttribute('skinIndex', new BufferAttribute(SI, 4)); g.setAttribute('skinWeight', new BufferAttribute(SW, 4)); g.computeBoundingSphere(); return g;
}
/** A skeleton of fresh bones for a type. */
function skeleton(type) { const J = joints(BUILD[type]), b = BONES.map((k) => { const x = new Bone(); x.name = k; return x; }); b.forEach((x, i) => { const p = PARENT[i]; if (p < 0) x.position.copy(J[i]); else { x.position.copy(J[i]).sub(J[p]); b[p].add(x); } }); return b; }

const made = new Map(), carved = new Map();
const LO = [-1.6, -0.2, -1.1], HI = [1.9, 2.4, 1.1];
const paks = new Map();
/** One of the packs in data/stone: { name: ArrayBuffer }. What Blender made (tools/sculpt), fetched when a fight is near. */
export function pak(name) {
  if (!paks.has(name)) paks.set(name, fetch(new URL(`../data/stone/${name}.pak?v=2`, import.meta.url)).then((r) => { if (!r.ok) throw new Error(`${name} ${r.status}`); return new Response(r.body.pipeThrough(new DecompressionStream('gzip'))).arrayBuffer(); }).then((b) => { const n = new Uint32Array(b, 0, 1)[0], h = JSON.parse(new TextDecoder().decode(new Uint8Array(b, 4, n))), o = {}; for (const k in h) o[k] = b.slice(4 + n + h[k][0], 4 + n + h[k][0] + h[k][1]); return o; }).catch((e) => { paks.delete(name); throw e; }));
  return paks.get(name);
}
const pics = new Map();
/** The painted cracks and bolts (tools/fx-textures.py). One picture for everybody. */
export function fxPic(name) { if (!pics.has(name)) { const c = document.createElement('canvas'); c.width = c.height = 1; const t = new CanvasTexture(c); t.wrapS = t.wrapT = 1000; // = repeat
  t.anisotropy = 2; pics.set(name, t); t.ready = new Promise((ok) => { const im = new Image(); im.onload = () => { t.dispose(); t.image = im; t.needsUpdate = true; ok(); }; im.onerror = () => ok(); im.src = new URL(`../data/fx/${name}.png?v=1`, import.meta.url).href; }); } return pics.get(name); }
const seen = (name) => Promise.race([fxPic(name).ready, new Promise((r) => setTimeout(r, 2500))]);
/** The carved bodies: all six, and the plainer ones for the ranks at the back. Without them the rough blocks do. */
/** What can climb inside a man: how wide it glows, how bright it is in the middle, and whether it forks (1) or cracks (0). */
export const INSIDE = { magma: [[1.25, 0.13, 0.012], [2.6, 1.35, 0.16], 0], storm: [[0.05, 0.34, 1.35], [1.5, 2.3, 2.9], 1], frost: [[0.10, 0.42, 0.62], [1.7, 2.4, 2.6], 0], gold: [[0.95, 0.42, 0.03], [2.7, 2.1, 0.8], 0], shade: [[0.30, 0.05, 0.75], [1.7, 1.0, 2.6], 0], wind: [[0.12, 0.42, 0.20], [1.5, 2.3, 1.4], 1] };
export function fill(u, el) { const q = INSIDE[el] || INSIDE.magma; u.fxA.value.setRGB(...q[0]); u.fxB.value.setRGB(...q[1]); u.volt.value = q[2]; }
export function quarry(low = true) { return Promise.all([seen('cracks'), seen('bolts'), ...[['bodies', true], ...(low ? [['ranks', false]] : [])].map(([n, fine]) => pak(n).then((o) => { for (const t in o) if (!carved.has(t + fine)) { carved.set(t + fine, 1); made.set(`${t}${fine}`, { g: uncrate(o[t]), type: t }); } }).catch(() => {}))]); }
function uncrate(b) {
  const [n, m] = new Uint32Array(b, 0, 2); let o = 8; const take = (A, c) => { const x = b.slice(o, o + c * A.BYTES_PER_ELEMENT); o += c * A.BYTES_PER_ELEMENT; return new A(x); }, q = take(Uint16Array, n * 3), idx = take(Uint16Array, m * 3), nor = take(Int8Array, n * 3), soft = take(Int8Array, n * 3), x = take(Uint8Array, n * 6), P = new Float32Array(n * 3), O = new Float32Array(n), W = new Float32Array(n), MT = new Float32Array(n), SI = new Uint8Array(n * 4), SW = new Float32Array(n * 4);
  for (let i = 0; i < n; i++) { for (let k = 0; k < 3; k++) P[i * 3 + k] = LO[k] + (q[i * 3 + k] / 65535) * (HI[k] - LO[k]); O[i] = x[i * 6] / 255; W[i] = (x[i * 6 + 1] - 127) / 127; MT[i] = x[i * 6 + 2]; SI[i * 4] = x[i * 6 + 3]; SI[i * 4 + 1] = x[i * 6 + 4]; const w = x[i * 6 + 5] / 255; SW[i * 4] = 1 - w; SW[i * 4 + 1] = w; }
  const g = new BufferGeometry(), at = (k, a, s, nz) => g.setAttribute(k, new BufferAttribute(a, s, nz)); at('position', P, 3); at('normal', nor, 3, true); at('soft', soft, 3, true); at('rest', P, 3); at('occ', O, 1); at('worn', W, 1); at('mat', MT, 1); at('skinIndex', SI, 4); at('skinWeight', SW, 4); g.setIndex(new BufferAttribute(idx, 1)); g.computeBoundingSphere(); return g;
}
/** The shape of a warrior. extra(type): what a land gives its own men: { parts, skip } (see dress). */
function shapeOf(key, type, fine, dress) {
  const id = `${key}${fine}`; if (made.has(id)) return made.get(id);  detail(fine ? 1 : 0.5); const own = dress ? dress(type) : null, list = own && own.whole ? own.parts : parts(type, { gear: !own }).concat(own ? own.parts : []); detail(1); const r = { g: weld(list), list, type }; made.set(id, r); return r;
}
/** A warrior with bones: { root, bones, body, ink, type }. mats: from flesh(). */
export function warrior(type, mats, { key = type, dress = null, fine = true } = {}) {
  const s = shapeOf(key, type, fine, dress), bones = skeleton(type), body = new SkinnedMesh(s.g, mats.skin), ink = new SkinnedMesh(s.g, mats.ink), sk = new Skeleton(bones); body.add(bones[0]); body.updateMatrixWorld(true); body.bind(sk); ink.bind(sk, body.bindMatrix); body.add(ink); body.castShadow = body.receiveShadow = true; body.frustumCulled = ink.frustumCulled = false; ink.renderOrder = -1;
  return { root: body, bones: Object.fromEntries(BONES.map((k, i) => [k, bones[i]])), all: bones, body, ink, type, list: s.list, build: BUILD[type], home: bones.map((b) => b.position.clone()) };
}
const tie = (b) => { const o = new Group(); o.add(b); return o; };
/** Only his bones, to try a move on. */
export function puppet(type) { const b = skeleton(type); return { root: tie(b[0]), bones: Object.fromEntries(BONES.map((k, i) => [k, b[i]])), type, build: BUILD[type], home: b.map((x) => x.position.clone()) }; }
/** The plainer body, with his bones still in it. */
export const bodyOf = (type) => shapeOf(type, type, false).g;
/** The same man standing still in one piece, for the ranks at the back. pose(bones) sets him up first. */
export function statue(type, { key = type, tag = '', dress = null, pose = null } = {}) {
  const id = `${key}still${tag}`; if (made.has(id)) return made.get(id); const s = shapeOf(key, type, false, dress), bones = skeleton(type), J = joints(BUILD[type]); if (pose) pose(Object.fromEntries(BONES.map((k, i) => [k, bones[i]]))); bones[0].updateMatrixWorld(true);
  const m = bones.map((b, i) => b.matrixWorld.clone().multiply(new Matrix4().makeTranslation(-J[i].x, -J[i].y, -J[i].z))), g = s.g.clone(), p = g.attributes.position, n = g.attributes.normal, q = g.attributes.soft, I = g.attributes.skinIndex, W = g.attributes.skinWeight, v = V(), a = V(), b = V(); for (let i = 0; i < p.count; i++) { const w = W.getX(i), A = m[I.getX(i)], C = m[I.getY(i)]; v.fromBufferAttribute(p, i); a.copy(v).applyMatrix4(A); if (w < 0.999) a.multiplyScalar(w).add(b.copy(v).applyMatrix4(C).multiplyScalar(1 - w)); p.setXYZ(i, a.x, a.y, a.z); for (const t of [n, q]) { v.fromBufferAttribute(t, i).transformDirection(A); t.setXYZ(i, v.x, v.y, v.z); } } g.deleteAttribute('skinIndex'); g.deleteAttribute('skinWeight'); made.set(id, g); return g;
}
/** Any drawing in blocks, [geometry, where, what it's made of], as one solid thing in the same stone. bone: tied to one bone of a warrior. */
export function cast(list, bone = 0) { return weld(list.map(([g, m, mat = 0]) => ({ g: crease(g), m: m || M(), bone, mat }))); }
/** Several finished shapes as one, for one drawing call. */
export function together(list) {
  const has = ['position', 'normal', 'soft', 'rest', 'occ', 'worn', 'mat'], size = { occ: 1, worn: 1, mat: 1 }, g = new BufferGeometry(); let n = 0, m = 0; for (const q of list) { n += q.attributes.position.count; m += q.index ? q.index.count : q.attributes.position.count; }
  for (const k of has) { const c = size[k] || 3, to = new Float32Array(n * c); let o = 0; for (const q of list) { const a = q.attributes[k], N = q.attributes.position.count; if (a) for (let i = 0; i < N; i++) for (let j = 0; j < c; j++) to[(o + i) * c + j] = a.getComponent(i, j); o += N; } g.setAttribute(k, new BufferAttribute(to, c)); }
  const idx = new Uint32Array(m); let o = 0, w = 0; for (const q of list) { const N = q.attributes.position.count; if (q.index) for (let i = 0; i < q.index.count; i++) idx[w++] = o + q.index.array[i]; else for (let i = 0; i < N; i++) idx[w++] = o + i; o += N; } g.setIndex(new BufferAttribute(idx, 1)); g.computeBoundingSphere(); return g;
}
/** What he breaks into, bone by bone: big parts are split along faults, small ones stay whole. Worked out once. */
export function rubbleOf(w, key = w.type) {
  const id = `${key}rubble`; if (made.has(id)) return made.get(id); const out = [], J = joints(w.build); for (const a of w.list) { if (a.cape) continue; const g = a.g.clone(); g.applyMatrix4(a.m); const size = (g.computeBoundingBox(), g.boundingBox.getSize(V())), v = size.x * size.y * size.z; if (v < 0.00006) continue; const n = a.mat === STONE || a.mat === CLOTH ? (v > 0.03 ? 6 : v > 0.008 ? 4 : v > 0.002 ? 2 : 1) : 1, plain = new BufferGeometry(); plain.setAttribute('position', g.attributes.position); plain.setAttribute('normal', g.attributes.normal);
    for (const c of n > 1 ? shatter(plain, n) : [plain]) { c.computeBoundingBox(); const m = c.boundingBox.getCenter(V()), s = c.boundingBox.getSize(V()), r = c.attributes.position.clone(), k = c.attributes.position.count; c.setAttribute('rest', r); c.setAttribute('soft', c.attributes.normal); c.setAttribute('mat', new BufferAttribute(new Float32Array(k).fill(a.mat), 1)); c.setAttribute('occ', new BufferAttribute(new Float32Array(k), 1)); c.setAttribute('position', c.attributes.position.clone()); c.translate(-m.x, -m.y, -m.z); out.push({ g: c, at: m.sub(J[a.bone]), bone: BONES[a.bone], r: Math.max(0.012, Math.min(s.x, s.y, s.z) * 0.5), size: s.length() }); } }
  made.set(id, out); return out;
}

// ---------- what they're made of ----------
const lin = (h) => new Color(h), scale = (c, k) => c.clone().multiplyScalar(k);
/** Three tones for each material: in the light, in the shade, and deep in a crevice. White is bright steel, gold, royal blue and cream; Black is burnt steel, bronze, crimson and charcoal. */
export const PALETTE = {
  w: { stone: ['#a9b2ba', '#535d6a', '#181d28'], trim: ['#bd8f45', '#6f4a21', '#2c1a0d'], wood: ['#76553a', '#483120', '#20150e'], cloth: ['#3c6388', '#213c5c', '#101c33'], steel: ['#c3cbd2', '#66717d', '#1f2631'], linen: ['#d8ccb2', '#93836e', '#473b35'], leather: ['#70492f', '#432a1b', '#1c120d'], mail: ['#8d959e', '#4a525d', '#191d25'], skin: ['#dba684', '#9f624a', '#4e2a27'], hair: ['#744a2b', '#412617', '#1a0f0b'], fur: ['#c4b498', '#7d6c59', '#372d28'], hot: '#4cc9ee', glow: 1, chip: '#eef0ea' },
  b: { stone: ['#4b515c', '#20242d', '#090a10'], trim: ['#96682f', '#553419', '#22130b'], wood: ['#4c372b', '#2b1e18', '#120c0a'], cloth: ['#7d2529', '#46131b', '#1d0a11'], steel: ['#7d8592', '#3a414d', '#11141c'], linen: ['#464049', '#27232d', '#100e15'], leather: ['#4a372d', '#291e1a', '#110c0b'], mail: ['#515864', '#272b36', '#0c0e14'], skin: ['#c0947d', '#7c5145', '#372024'], hair: ['#312a30', '#191519', '#09080b'], fur: ['#51474a', '#2a2427', '#110e11'], hot: '#ff5a1e', glow: 1, chip: '#939aa6' },
};
const NOISE = `
float wh(vec3 p){ p = fract(p * vec3(.1031, .1030, .0973)); p += dot(p, p.yxz + 33.33); return fract((p.x + p.y) * p.z); }
float wn(vec3 p){ vec3 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f); return mix(mix(mix(wh(i), wh(i + vec3(1,0,0)), f.x), mix(wh(i + vec3(0,1,0)), wh(i + vec3(1,1,0)), f.x), f.y), mix(mix(wh(i + vec3(0,0,1)), wh(i + vec3(1,0,1)), f.x), mix(wh(i + vec3(0,1,1)), wh(i + vec3(1,1,1)), f.x), f.y), f.z); }`;
/** The light on something, laid on in three tones that run into each other, the way a brush does it: what's lit turns warm, what's dark turns to blue and violet. L: how much light. */
const TONES = `
vec3 toned(vec3 a, vec3 b, vec3 c, float L){ vec3 k = mix(mix(c, b, smoothstep(.02, .24, L)), a, smoothstep(.24, .74, L)); k *= .82 + .30 * min(L, 1.5); float d = 1. - smoothstep(.0, .3, L); return k * mix(vec3(1.05, 1.0, .93), vec3(.84, .92, 1.22), d) + vec3(.0035, .0045, .010) * d; }
vec3 toned3(vec3 m[3], float L){ return toned(m[0], m[1], m[2], L); }`;
/** Skin and ink for one side. tone: a land's own stone { lo, hi, hot }. */
/** of: somebody of his own out of a whole side. The same stone, but the wounds, the lines and the heat are his alone. */
export function flesh(color, tone = null, of = null) {
  const P = PALETTE[color], c = (k) => P[k].map(lin), stone = c('stone'); if (tone) { const mid = tone.hi.clone().lerp(new Color(0.045, 0.047, 0.055), 0.45), l = Math.max(mid.r, mid.g, mid.b); mid.multiplyScalar(0.06 / Math.max(0.03, l)); stone[0] = mid.clone().multiplyScalar(0.95); stone[1] = mid.clone().multiplyScalar(0.38); stone[2] = mid.clone().multiplyScalar(0.11); for (let i = 0; i < 3; i++) stone[i].multiplyScalar(2.1); }
  const cloth = c('cloth'); if (tone) { const dye = tone.hi.clone().multiplyScalar(0.12 / Math.max(tone.hi.r, tone.hi.g, tone.hi.b, 1e-4)).lerp(tone.hot, 0.06), low = Math.min(dye.r, dye.g, dye.b) * 0.8; dye.setRGB(dye.r - low, dye.g - low, dye.b - low); const top = Math.max(dye.r, dye.g, dye.b, 1e-4); for (let i = 0; i < 3; i++) cloth[i].lerp(dye.clone().multiplyScalar([0.21, 0.066, 0.016][i] / top), 0.72); } // every land dyes its own cloth
  const hot = tone ? tone.hot.clone().multiplyScalar(0.55).lerp(lin(P.hot), 0.35) : lin(P.hot), u = { S: { value: stone }, T: { value: c('trim') }, W: { value: c('wood') }, C: { value: cloth }, E: { value: c('steel') }, Li: { value: c('linen') }, Le: { value: c('leather') }, Ma: { value: c('mail') }, Sk: { value: c('skin') }, Ha: { value: c('hair') }, Fu: { value: c('fur') }, hot: { value: hot }, chipC: { value: lin(P.chip) }, glow: { value: P.glow }, crackAt: { value: V(0, 1, 0) }, crackR: { value: 0 }, heat: { value: 0 }, time: { value: 0 }, flash: { value: 0 },
    gash: { value: [new Vector4(), new Vector4(), new Vector4()] }, gashAt: { value: [new Vector4(), new Vector4(), new Vector4()] }, gashHot: { value: 0 }, vein: { value: -1 }, veinTop: { value: 2 }, veinK: { value: 0 }, volt: { value: 0 }, fxA: { value: new Color(1.25, 0.13, 0.012) }, fxB: { value: new Color(2.6, 1.35, 0.16) }, crk: { value: fxPic('cracks') }, blt: { value: fxPic('bolts') } };
  if (of) for (const k of ['S', 'T', 'W', 'C', 'E', 'Li', 'Le', 'Ma', 'Sk', 'Ha', 'Fu', 'hot', 'chipC', 'glow', 'time']) u[k] = of.u[k];
  const make = (slab) => { const skin = new MeshLambertMaterial({ color: '#ffffff', side: DoubleSide }); skin.onBeforeCompile = (s) => {
    Object.assign(s.uniforms, u); s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nattribute vec3 rest; attribute float occ, mat, worn; varying vec3 vR; varying float vO, vM, vW;').replace('#include <project_vertex>', '#include <project_vertex>\nvR = rest;\n#ifdef USE_INSTANCING\nvR += vec3(float(gl_InstanceID) * .73, 0., float(gl_InstanceID) * .41);\n#endif\nvO = occ; vM = mat; vW = worn;');
    s.fragmentShader = s.fragmentShader.replace('#include <common>', `#include <common>\nvarying vec3 vR; varying float vO, vM, vW; uniform vec3 S[3], T[3], W[3], C[3], E[3], Li[3], Le[3], Ma[3], Sk[3], Ha[3], Fu[3], hot, chipC, crackAt; uniform float glow, crackR, heat, time, flash, gashHot, vein, veinTop, veinK, volt; uniform sampler2D crk, blt; uniform vec3 fxA, fxB; uniform vec4 gash[3], gashAt[3]; float gEdge, gCrack, gChip, gGrain, gFault, gGash, gLip, gVein, gFront, gWide;\n${NOISE}\n${TONES}`)
      .replace('#include <normal_fragment_maps>', `#include <normal_fragment_maps>
        { vec3 q = vR; float a = wn(q * 11.), b = wn(q * 34. + 4.), c = wn(q * 95.); gGrain = a * .45 + b * .33 + c * .22; int mi = int(vM + .5); bool hard = mi < 2 || mi == 6;
          vec3 px = dFdx(-vViewPosition), py = dFdy(-vViewPosition), nx = dFdx(normal), ny = dFdy(normal); float cv = (dot(nx, px) + dot(ny, py)) / (dot(px, px) + dot(py, py) + 1e-7); // round outwards: an edge that wears. Round inwards: a groove that fills with dirt
          gEdge = clamp(cv * .004 + sign(vW) * max(0., abs(vW) - .6) * .5, -1., 1.); float cell = abs(wn(q * 7.3 + 9.) - .5 + (b - .5) * .14); gCrack = 0.; gChip = hard ? smoothstep(.70, .80, wn(q * 40. + 3.) * .55 + a * .45) * .6 : 0.;
          gFault = 0.; if (crackR > 0.) { float d = distance(q, crackAt), on = smoothstep(0., .12, crackR - d); float e1 = abs(wn(q * 6.1 + 21.) - .5 + (b - .5) * .1), e2 = abs(wn(q * 5.3 + 40.) - .5 + (a - .5) * .12); gFault = max(smoothstep(.03, .006, e1), smoothstep(.022, .004, e2)) * on; }
          gGash = gLip = 0.; for (int i = 0; i < 3; i++) if (gashAt[i].w > 0.) { float d = abs(dot(q, gash[i].xyz) - gash[i].w + (b - .5) * .012), on = smoothstep(0., .1, gashAt[i].w - distance(q, gashAt[i].xyz)); gGash = max(gGash, smoothstep(.0085, .0045, d) * on); gLip = max(gLip, smoothstep(.026, .010, d) * on * step(.35, a * .5 + b * .5)); } // where the blade went: a clean line, its lips chipped
          gVein = gFront = gWide = 0.; if (vein > -.5) { float y = q.y / veinTop, edge = vein + (a - .5) * .16 - y, on = smoothstep(0., .05, edge); // lines that climb from the foot to the crown
            vec3 fn = abs(normalize(cross(dFdx(q), dFdy(q)) + 1e-6)); fn = pow(fn, vec3(5.)); fn /= fn.x + fn.y + fn.z; // painted on from three sides
            if (volt > .5) { float t = floor(time * 13.), odd = mod(t, 2.); vec2 o = vec2(fract(t * .381), fract(floor(t * .5) * .617)); vec4 b1 = texture2D(blt, q.zy * .74 + o) * fn.x + texture2D(blt, q.xy * .74 + o) * fn.z + texture2D(blt, q.xz * .74 + o) * fn.y, b2 = texture2D(blt, q.zy * .74 + o, 3.) * fn.x + texture2D(blt, q.xy * .74 + o, 3.) * fn.z + texture2D(blt, q.xz * .74 + o, 3.) * fn.y;
              gVein = (odd > .5 ? b1.r : b1.b) * on; gWide = (odd > .5 ? b1.g : min(1., b2.b * 2.6)) * on; } // real bolts, that jump thirteen times a second
            else { vec4 c1 = texture2D(crk, q.zy * .82) * fn.x + texture2D(crk, q.xy * .82) * fn.z + texture2D(crk, q.xz * .82) * fn.y; float beat = .82 + .18 * sin(time * 5. + q.y * 7. + a * 6.); gVein = c1.g * on; gWide = c1.r * on * beat; } // dark crust, red-hot cracks, yellow where it's deepest
            gWide *= veinK;
            gFront = on * smoothstep(.17, 0., edge) + .0; gVein *= veinK; gFront *= veinK; }
          vec3 bump = vec3(wn(q * 34. + 14.) - b, wn(q * 34. + 24.) - b, wn(q * 34. + 34.) - b); if (mi != 4) normal = normalize(normal + bump * (mi == 8 ? .02 : hard ? .07 : mi == 9 || mi == 13 ? .16 : .09)); }`)
      .replace('#include <opaque_fragment>', `
        { int mi = int(vM + .5); vec3 lit = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse; float L = dot(lit, vec3(.34, .5, .16)); vec3 hue = mix(vec3(1.), lit / max(L, .02), .5);
          float br = wn(vec3(vR.x * 15., vR.y * 5.5, vR.z * 15.)) * .6 + wn(vR * vec3(38., 15., 38.) + 7.) * .4; // the brush: long strokes, downwards
          L *= 1. - .74 * vO; L += (br - .5) * .20 - max(0., -gEdge) * .20; vec3 k;
          if (mi == 0) k = toned3(S, L); else if (mi == 1) k = toned3(T, L); else if (mi == 2) k = toned3(W, L); else if (mi == 3) k = toned3(C, L); else if (mi == 6) k = toned3(E, L); else if (mi == 8) k = toned3(Sk, L * 1.05 + .03); else if (mi == 9) k = toned3(Ha, L); else if (mi == 10) k = toned3(Ma, L); else if (mi == 11) k = toned3(Li, L); else if (mi == 12) k = toned3(Le, L); else if (mi == 13) k = toned3(Fu, L);
          else if (mi == 4) k = vec3(.0045, .0045, .007); else if (mi == 7) k = toned(mix(S[0], chipC, .5), mix(S[1], chipC, .3), S[2], L * (.95 + .5 * gGrain)) + mix(hot, vec3(1.1, .42, .08), .3) * heat * smoothstep(.055, .008, abs(wn(vR * 9. + 5.) - .5 + (gGrain - .5) * .16));
          else k = hot * (.55 + .5 * L) * (.85 + .15 * sin(time * 2.3 + vR.y * 9.)) + vec3(1.) * smoothstep(.35, .95, L) * .35;
          if (mi != 5 && mi != 4) k *= .86 + .28 * gGrain;
          if (mi != 4 && mi != 5 && mi != 7) { vec3 eyeV = normalize(vViewPosition); float graze = 1. - max(dot(normal, eyeV), 0.), lightK = smoothstep(.10, .5, L), low = smoothstep(.34, .0, vR.y);
            #if NUM_DIR_LIGHTS > 1
            vec3 kd = directionalLights[0].direction, rd = directionalLights[1].direction; float sp = max(dot(normal, normalize(kd + eyeV)), 0.);
            if (mi < 2 || mi == 6) { vec3 metal = mi == 0 ? S[0] : mi == 1 ? T[0] : E[0], rf = reflect(-eyeV, normal); float ry = rf.y + (br - .5) * .09, sky = smoothstep(-.02, .42, ry), hor = smoothstep(.16, .0, abs(ry + .10)), soil = smoothstep(-.22, -.62, ry); // it mirrors a pale sky over a dark horizon, and the warm ground below
              k *= .46 + .46 * sky - .17 * hor; k += metal * vec3(.60, .76, 1.05) * sky * .17 * (1. - .8 * vO); k += metal * vec3(.55, .36, .20) * soil * .30 * (1. - .6 * vO); k += (metal * .9 + .16) * (smoothstep(.22, .5, pow(sp, 22.)) * .50 + smoothstep(.35, .65, pow(sp, 110.)) * 1.15) * lightK * (.6 + .6 * br);
              k += metal * max(0., gEdge) * (.30 + .85 * min(1., L)) * smoothstep(.25, .62, wn(vR * 21.) + .12); k *= 1. - .10 * gChip; float sc = smoothstep(.74, .86, wn(vec3(vR.x * 9., vR.y * 62., vR.z * 9.) + 31.)); k = mix(k, k * 1.35 + metal * .03, sc * .5 * lightK); k = mix(k, k * vec3(.80, .66, .52), low * .45 * (.4 + br)); } // worn bright at the edges, scratched, muddy at the feet
            else if (mi == 3 || mi == 11) { vec3 dye = mi == 3 ? C[0] : Li[0]; k += dye * pow(graze, 2.6) * (.30 + .5 * lightK); k = mix(k, k * vec3(.62, .52, .44), low * .7 * smoothstep(.2, .8, br + low * .4)); k *= .93 + .14 * smoothstep(.3, .7, wn(vec3(vR.x * 6., vR.y * 2., vR.z * 6.) + 3.)); }
            else if (mi == 8) { k += vec3(.10, .026, .012) * smoothstep(.05, .25, L) * smoothstep(.55, .25, L); k += vec3(.10, .09, .08) * smoothstep(.3, .6, pow(sp, 18.)) * lightK; }
            else if (mi == 9 || mi == 13) { float st = wn(vec3(vR.x * 60., vR.y * 9., vR.z * 60.)); k *= .62 + .72 * st; k += (mi == 9 ? Ha[0] : Fu[0]) * smoothstep(.5, .85, st) * (pow(sp, 6.) * .9 + pow(graze, 2.) * .4) * (.3 + lightK); }
            else if (mi == 12 || mi == 2) { k += (mi == 12 ? Le[0] : W[0]) * smoothstep(.2, .6, pow(sp, 9.)) * .5 * lightK + Le[0] * max(0., gEdge) * .5 * lightK; }
            else if (mi == 10) { vec3 an = abs(normalize(vR * vec3(1., 0., 1.))); vec2 g = vec2(an.x > an.z ? vR.z : vR.x, vR.y) / .0125; g.x += .5 * mod(floor(g.y), 2.); vec2 f = fract(g) - .5; float aa = fwidth(g.y), ring = smoothstep(.20, .06, abs(length(f) - .32)) ; k *= mix(1., .42 + 1.15 * ring, smoothstep(.9, .3, aa)); k += Ma[0] * ring * smoothstep(.2, .6, pow(sp, 10.)) * .9 * lightK * smoothstep(1.1, .4, aa) + Ma[0] * smoothstep(.25, .6, pow(sp, 14.)) * .25 * lightK; }
            float rim = smoothstep(.50, .66, graze) * smoothstep(-.15, .35, dot(normal, rd)); k += rim * (1. - .75 * vO) * (vec3(.10, .15, .27) + .22 * k) * (mi == 8 ? .5 : 1.);
            #endif
          }
          k *= 1. - gCrack * .82; k += hot * gCrack * glow * (.22 + .5 * smoothstep(.55, .75, wn(vR * 2.2 + 7.))) * (.75 + .25 * sin(time * 1.7 + vR.x * 8.)); k = mix(k, vec3(.004), gFault * .9 * float(mi != 4)); k += hot * gFault * heat;
          k = mix(k, chipC * (.30 + .75 * min(1., L * 1.6)), gLip * .75 * float(mi != 4)); k = mix(k, vec3(.003), gGash); k += (hot * 1.6 + .10) * gGash * gashHot;
          if (veinK > 0.) { float done = smoothstep(0., .25, vein - vR.y / veinTop) * min(1., veinK);
            if (volt > .5) { k *= mix(vec3(1.), vec3(.42, .52, .86), done); k += fxA * gWide * .85 + fxB * gVein + (fxA + fxB * .2) * gFront * .5; }
            else { k *= mix(1., .30, done); k += fxA * gWide + fxB * gVein + (fxA + fxB * .1) * gFront * .45; } }
          outgoingLight = k * hue + flash * vec3(.35, .32, .27) * k; }
        #include <opaque_fragment>`);
    if (slab) s.fragmentShader = s.fragmentShader.replace('#include <normal_fragment_maps>', `
        vec3 cutQ = vec3(0.); float isCut = 0.;
        #if NUM_CLIPPING_PLANES > 0
        if (!gl_FrontFacing && abs(vM - 3.) > .5) { vec3 ray = -vClipPosition; float far = 0.; vec3 cn = vec3(0.); for (int i = 0; i < NUM_CLIPPING_PLANES; i++) { vec4 c = clippingPlanes[i]; float k = dot(ray, c.xyz); if (c.w < 0. && k > 1e-5) { float t = -c.w / k; if (t > far && t < 1.) { far = t; cn = -c.xyz; } } } if (far > 0.) { isCut = 1.; normal = normalize(cn); cutQ = ray * far; } } // we look into him: what we see is the face of the cut
        #endif
        #include <normal_fragment_maps>`).replace('gGrain = a * .45', 'if (isCut > .5) { q = (inverse(viewMatrix) * vec4(cutQ, 1.)).xyz - cutO; a = wn(q * 9.); b = wn(q * 30.); c = wn(q * 90.); } gGrain = a * .45').replace('int mi = int(vM + .5); vec3 lit', 'int mi = isCut > .5 ? 7 : int(vM + .5); if (isCut > .5) { gEdge = gCrack = gChip = gFault = gGash = gLip = gVein = gFront = gWide = 0.; } vec3 lit').replace('uniform vec4 gash[3]', 'uniform vec3 cutO; uniform vec4 gash[3]');
  }; skin.customProgramCacheKey = () => (slab ? 'painted-cut' : 'painted'); return skin; }; const skin = make(false);
  const px = of ? of.px : { value: 2.2 }, res = of ? of.res : { value: new Vector2(800, 800) }, line = () => { const ink = new MeshBasicMaterial({ color: '#0b0a09', side: BackSide, visible: false }); ink.onBeforeCompile = (s) => {
    s.uniforms.px = px; s.uniforms.res = res; s.vertexShader = s.vertexShader.replace('#include <common>', `#include <common>\nattribute vec3 soft, rest; uniform float px; uniform vec2 res;\n${NOISE}`).replace('#include <project_vertex>', `#include <project_vertex>
      { vec3 on = soft;
      #ifdef USE_SKINNING
      mat4 sk = skinWeight.x * getBoneMatrix(skinIndex.x) + skinWeight.y * getBoneMatrix(skinIndex.y); on = mat3(sk) * on;
      #endif
      #ifdef USE_INSTANCING
      on = mat3(instanceMatrix) * on;
      #endif
      vec4 far = projectionMatrix * vec4(mvPosition.xyz + normalize(normalMatrix * on) * .01, 1.); vec2 d = (far.xy / far.w - gl_Position.xy / gl_Position.w) * res; float l = length(d); float wide = px * (.55 + .9 * wn(rest * 9.)); gl_Position.xy += (l > 1e-4 ? d / l : vec2(0.)) * min(1., l * 3.) * wide * 2. / res * gl_Position.w; gl_Position.z += .0004 * gl_Position.w; }`);
  }; ink.customProgramCacheKey = () => 'ink'; return ink; }; const ink = line(), more = [];
  return { skin, ink, u, px, res, color, tone,
    /** For one slab of him: only what lies on the right side of these planes is drawn. at: where the grain of the cut is counted from. */
    slab(planes, at) { const k = make(true), i = line(), was = k.onBeforeCompile; k.onBeforeCompile = (s) => { was(s); s.uniforms.cutO = at; }; for (const m of [k, i]) { m.clippingPlanes = planes; m.clipShadows = true; more.push(m); } return { skin: k, ink: i }; },
    /** For a whole crowd: the same stone and line, but moved by the graphics chip (crowd.js). */
    crowd(change) { return { skin: change(make(false), 'skin'), ink: change(line(), 'ink') }; },
    face(planes) { const k = make(false); k.clippingPlanes = planes; more.push(k); return k; }, own() { return flesh(color, tone, this); }, dispose() { for (const m of [skin, ink, ...more]) m.dispose(); } };
}
/** The rough blocks, before Blender carves them (tools/sculpt): every part in place, with its bone and what it's made of. */
export function blocks(type) { return parts(type).map((a) => { const g = a.g.clone(); g.applyMatrix4(a.m); return { p: Array.from(g.attributes.position.array, (x) => Math.round(x * 1e5) / 1e5), bone: a.bone, mat: a.mat, cape: a.cape || null, leg: a.leg || null, flip: a.m.determinant() < 0 }; }); }

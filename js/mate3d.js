// The 3D side of the board: one renderer for everything, and pieces that break when they are taken.
// The fall of the king is in kingfall.js, its look in forge.js.
import {
  WebGLRenderer, Scene, PerspectiveCamera, Mesh, BufferGeometry, BufferAttribute, PlaneGeometry, SphereGeometry,
  MeshBasicMaterial, ShaderMaterial, Color, Vector3, PointLight, DirectionalLight, HemisphereLight, PMREMGenerator,
  AdditiveBlending, DoubleSide, BackSide, PCFShadowMap, ACESFilmicToneMapping, SRGBColorSpace,
} from '../vendor/three.js';
import { pieceGeometry, shatter, woods, Body, U } from './solid.js';
import { sfx, readyFight } from './sfx.js';
import { Specks } from './forge.js';
import { fall } from './kingfall.js';
import { finisher, wayFor, loadWay } from './finisher.js';
import { quarry } from './warriors.js';
import { shardsOf } from './breakage.js';
import { sharp, gauge } from './arena.js';
import { readyVows } from './victory.js';

const TAU = Math.PI * 2, rnd = (a, b) => a + Math.random() * (b - a), clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));

let gl = null; // one renderer for all scenes: phones only allow a few
function renderer() {
  if (gl) return gl;
  const r = new WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' }); gauge(r);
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


/** The path of a blade: a curved sheet of light that is drawn from one end to the other. */
function blade(r, arc, wide, tint = '#ffd68c') {
  const n = 60, pos = new Float32Array((n + 1) * 6), uv = new Float32Array((n + 1) * 4), idx = [];
  for (let i = 0; i <= n; i++) { const a = -arc / 2 + (arc * i) / n, w = wide * Math.sin((i / n) * Math.PI) ** 0.8; for (const k of [0, 1]) { const q = r + (k ? w * 0.28 : -w); pos.set([Math.sin(a) * q, 0, Math.cos(a) * q], (i * 2 + k) * 3); uv.set([i / n, k], (i * 2 + k) * 2); } if (i < n) idx.push(i * 2, i * 2 + 1, i * 2 + 2, i * 2 + 1, i * 2 + 3, i * 2 + 2); }
  const g = new BufferGeometry(); g.setAttribute('position', new BufferAttribute(pos, 3)); g.setAttribute('uv', new BufferAttribute(uv, 2)); g.setIndex(idx);
  const m = new Mesh(g, new ShaderMaterial({ transparent: true, depthWrite: false, side: DoubleSide, blending: AdditiveBlending, uniforms: { p: { value: 0 }, o: { value: 1 }, c: { value: new Color(tint) } }, vertexShader: 'varying vec2 u; void main(){ u = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }',
    fragmentShader: 'uniform float p, o; uniform vec3 c; varying vec2 u; float h(float x){return fract(sin(x*91.7)*4375.5);} void main(){ float t = (p - u.x) / .62; if (t < 0. || t > 1.) discard; float edge = smoothstep(0., .8, u.y); float streak = .55 + .45 * h(floor(u.y * 26.)); float a = pow(1. - t, 1.6) * mix(.32 * streak, 1., pow(edge, 3.)); vec3 k = mix(c, vec3(1.), pow(edge, 5.) * (1. - t * .6)); gl_FragColor = vec4(k * 1.6, a * o * smoothstep(0., .06, u.x)); }' }));
  m.frustumCulled = false; return m;
}

/** Which way he'll go, with everything for it fetched. Null when it doesn't come in time: then the older film plays (kingfall.js). */
export function choose(type, rare = false) { if (!'qrbnp'.includes(type)) type = 'q'; const id = wayFor(type, rare); return Promise.race([loadWay(id).then(([, cut]) => ({ id, cut })), new Promise((r) => setTimeout(r, 3500, null))]).catch(() => null); }
/** Checkmate, on the board (finisher.js). way: from choose(). */
export function film(o, way = null) {
  endBreaks(); const r = renderer(); if (way) { try { return finisher(r, o, way.id, way.cut); } catch (e) { console.warn('The older film instead:', e.message); document.querySelector('.mate-film')?.remove(); document.body.classList.remove('has-mate'); } }
  r.toneMapping = ACESFilmicToneMapping; return fall(r, o);
}
export const stage = renderer;

// ---------- a piece is taken: the same solid pieces, broken over the flat board ----------
const FLAT = 0.01 / U; // here a square is as wide as the picture of a piece
let table = null; const chunks = new Map();
/** Break a few of each kind ahead of time, a little at a time, so that the first capture doesn't stutter. */
function broken(type, slot) {
  const key = type + slot; if (!chunks.has(key)) chunks.set(key, shatter(pieceGeometry(type, 1, 22), type === 'p' ? 7 : type === 'q' ? 12 : 10).map((g) => { const b = new Body(g, [new MeshBasicMaterial(), new MeshBasicMaterial()]); return { g: b.mesh.geometry, at: b.mesh.position.clone() }; }));
  return chunks.get(key);
}
export function warm() {
  if (!canFilm()) return; quarry(); const jobs = []; for (const slot of [0, 1]) for (const t of 'pnbrqk') if (t !== 'k') jobs.push(() => broken(t, slot)); jobs.push(() => { const b = breaks(); b.r.compile(b.scene, b.cam); });
  jobs.push(() => { fights().catch(() => {}); });
  (async () => { while (jobs.length) { await free(); try { jobs.shift()(); } catch { able = false; return; } } })();
}
/** When somebody last did something. Work ahead of time only happens when the hands are still: never while you move the mouse, hold a piece or have just played. */
let touched = performance.now(); const CALM = 1800; for (const k of ['pointermove', 'pointerdown', 'pointerup', 'wheel', 'touchmove', 'keydown', 'scroll']) window.addEventListener(k, () => { touched = performance.now(); }, { passive: true, capture: true });
const nap = (ms) => new Promise((ok) => setTimeout(ok, ms)), slack = () => new Promise((ok) => (window.requestIdleCallback ? requestIdleCallback((d) => ok(d.timeRemaining() > 6), { timeout: 4000 }) : setTimeout(ok, 80, true)));
async function free() { for (;;) { const left = CALM - (performance.now() - touched); if (left > 0 || document.hidden) await nap(Math.max(left, 250)); else if (await slack()) return; else await nap(120); } }
let armed = null;
/** Everything a checkmate or a fight needs, while nobody is waiting for it: the stone, the sounds, the effects. And one look at how sharp this phone can show it. */
export function fights() {
  return (armed ||= (async () => {
    const r = renderer(), busy = () => document.body.classList.contains('has-mate') || !!table?.raf; await quarry(); readyFight(); readyVows(); const cuts = {}; for (const t of 'qrbnpk') { cuts[t] = await shardsOf(t); await free(); }
    if (sharp.soft) { await free(); await (await import('./pit.js')).ahead().catch(() => {}); return; } const { Skirmish } = await import('./pit.js'), way = wayFor('q', false), [, cut] = await loadWay(way), tone = r.toneMapping, back = () => { if (busy()) return; r.toneMapping = tone; r.setRenderTarget(null); };
    const each = [() => new Skirmish(r, { a: 'q', b: 'b', script: [[1, 12, 'kill']], shards: { q: cuts.q, b: cuts.b } }), () => finisher(r, { type: 'q', king: { x: 4, y: 0, color: 'b', type: 'k' }, from: { type: 'q', x: 4, y: 3, color: 'w' }, pieces: [{ type: 'p', x: 6, y: 6, color: 'w' }, { type: 'n', x: 6, y: 0, color: 'b' }], hand: true, dry: true }, way, cut)];
    for (const make of each) {
      await free(); while (busy()) await new Promise((ok) => setTimeout(ok, 1500)); const F = make(); F.quiet = true; back(); await F.eye.prepare(F.scene, F.cam); await free(); if (busy()) { F.end(); back(); continue; }
      const W = Math.min(1200, window.innerWidth || 390), T = Math.min(900, window.innerHeight || 780), dot = new Uint8Array(4), gl2 = r.getContext(), look = () => { const t = performance.now(); F.draw(); gl2.readPixels(0, 0, 1, 1, gl2.RGBA, gl2.UNSIGNED_BYTE, dot); return performance.now() - t; };
      r.toneMapping = 0; F.size(W, T); look(); // the shapes and pictures are on the chip from here on
      if (!sharp.known) { for (let i = sharp.i; i < 5; i++) { await free(); if (busy()) break; sharp.i = i; r.toneMapping = 0; F.size(W, T); look(); const ms = Math.min(look(), look()); if (ms < 7) break; } sharp.set(sharp.i); }
      for (let i = 0; i < 40 && !busy(); i++) { for (let k = 0; k < 5; k++) F.step(1 / 60); await free(); } // one fight nobody sees: the second time everything goes quicker
      F.end(); back();
    }
    const pit = await import('./pit.js'), next = async () => { await free(); while (busy()) await new Promise((ok) => setTimeout(ok, 1500)); await pit.ahead().catch(() => {}); }; pit.whenIdle(next); await next();
  })().catch((e) => { armed = null; throw e; }));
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

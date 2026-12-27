// The look of the great moments: marble and obsidian in a cold dark hall, a mirror for a floor, and light that breaks out of the stone.
// Nothing here knows about a scene. The fall of a king (kingfall.js) is built from it, and so can anything else be.
import {
  WebGLRenderTarget, HalfFloatType, UnsignedByteType, UnsignedIntType, DepthTexture, LinearFilter, LinearMipmapLinearFilter, NearestFilter,
  Scene, OrthographicCamera, PerspectiveCamera, Mesh, Points, BufferGeometry, BufferAttribute, PlaneGeometry, SphereGeometry, InstancedMesh, ExtrudeGeometry, Shape, Vector2,
  MeshStandardMaterial, MeshBasicMaterial, ShaderMaterial, Color, Vector3, Vector4, Matrix4, Quaternion, PMREMGenerator,
  AdditiveBlending, NormalBlending, DoubleSide, BackSide, DynamicDrawUsage,
} from '../vendor/three.js';
import { pieceGeometry, cut, PROFILE_AT } from './solid.js';

export const TAU = Math.PI * 2, rnd = (a, b) => a + Math.random() * (b - a), clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v)), mix = (a, b, u) => a + (b - a) * u, V = (x, y, z) => new Vector3(x, y, z);
/** What burns inside: cold light in the marble, molten gold in the obsidian. */
export const FIRE = { w: { hot: new Color(0.09, 0.70, 1), deep: new Color(0.015, 0.2, 0.85), spark: '#8feaff' }, b: { hot: new Color(1, 0.42, 0.04), deep: new Color(0.85, 0.13, 0.01), spark: '#ffb14a' } };

const NOISE = `
float fh(vec3 p){ p = fract(p * vec3(.1031, .1030, .0973)); p += dot(p, p.yxz + 33.33); return fract((p.x + p.y) * p.z); }
float fn(vec3 p){ vec3 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f); return mix(mix(mix(fh(i), fh(i + vec3(1,0,0)), f.x), mix(fh(i + vec3(0,1,0)), fh(i + vec3(1,1,0)), f.x), f.y), mix(mix(fh(i + vec3(0,0,1)), fh(i + vec3(1,0,1)), f.x), mix(fh(i + vec3(0,1,1)), fh(i + vec3(1,1,1)), f.x), f.y), f.z); }
float fbm(vec3 p){ return fn(p) * .55 + fn(p * 2.13 + 7.1) * .29 + fn(p * 4.41 + 3.7) * .16; }
`;

// ---------- the hall as the polish sees it ----------
export function studio(r) {
  const s = new Scene(), wall = (w, t, c, k, x, y, z) => { const m = new Mesh(new PlaneGeometry(w, t), new MeshBasicMaterial({ color: new Color(c).multiplyScalar(k), side: DoubleSide })); m.position.set(x, y, z); m.lookAt(0, 0, 0); s.add(m); };
  s.add(new Mesh(new SphereGeometry(20, 16, 12), new MeshBasicMaterial({ color: '#07090d', side: BackSide })));
  wall(2.6, 8, '#dfe9ff', 9, -8, 4, 3.5); wall(1.3, 8, '#bcd2ff', 13, 7.5, 3.5, -4.5); wall(6, 1, '#ffffff', 5, 0, 9, 1); wall(1, 5, '#8fb0ea', 4, 6, 2, 6); wall(14, 4, '#1a2130', 1, 0, -6, 0);
  const p = new PMREMGenerator(r), t = p.fromScene(s, 0.015).texture; p.dispose(); return t;
}

// ---------- stone ----------
export const SEEDS = 32;
/** What one piece of stone is going through. seeds: the middles of the chunks it will break into. */
export function wounds(color) {
  const f = FIRE[color]; return {
    seeds: { value: Array.from({ length: SEEDS }, (_, i) => new Vector3(9 + i, 9, 9)) }, hitAt: { value: V(0, 0.8, 0) }, reach: { value: 0 }, heat: { value: 0 }, burn: { value: 0 }, open: { value: 0 }, core: { value: 0 },
    hot: { value: f.hot }, deep: { value: f.deep }, prof: { value: PROFILE_AT('k', 24) }, tall: { value: 1.32 }, t: { value: 0 }, planes: { value: [new Vector4(0, 1, 0, 99), new Vector4(0, 1, 0, 99), new Vector4(0, 1, 0, 99)] }, slit: { value: 0 },
  };
}
const CRACKS = `
uniform vec3 seeds[${SEEDS}], hitAt, hot, deep; uniform float reach, heat, burn, open, core, slit, t; uniform vec4 planes[3];
float cEdge = 1., cLine = 0., cNear = 9., cOn = 0.; vec3 cDir = vec3(0.);
void crackle(vec3 p){
  cNear = distance(p, hitAt); float r = reach - cNear * (.82 + .36 * fn(p * 7.)); 
  if (r > 0. || open > 0.) {
    vec3 q = p + (vec3(fn(p * 21.), fn(p * 21. + 5.), fn(p * 21. + 9.)) - .5) * .012; float d0 = 1e3; int n0 = 0;
    for (int i = 0; i < ${SEEDS}; i++) { vec3 v = seeds[i] - q; float d = dot(v, v); if (d < d0) { d0 = d; n0 = i; } }
    vec3 a = seeds[n0]; for (int i = 0; i < ${SEEDS}; i++) { if (i == n0) continue; vec3 v = seeds[i] - a; float l = length(v), e = dot((a + seeds[i]) * .5 - q, v / l); if (e < cEdge) { cEdge = e; cDir = v / l; } }
    cOn = max(open, smoothstep(0., .1, r));
  }
  for (int i = 0; i < 3; i++) { float e = abs(dot(p, planes[i].xyz) - planes[i].w); if (e < cEdge && slit > 0.) { cEdge = e; cOn = max(cOn, slit); cDir = planes[i].xyz; } }
}`;

/** Put your own lines into the standard material. */
function patch(m, uniforms, key, { vert = '', vmain = '', head = '', color = '', rough = '', normal = '', glow = '', last = '' }) {
  m.onBeforeCompile = (s) => {
    Object.assign(s.uniforms, uniforms);
    s.vertexShader = s.vertexShader.replace('#include <common>', `#include <common>\n${vert}\nattribute vec3 rest; varying vec3 vRest, vWorld, vVein;`).replace('#include <project_vertex>', `#include <project_vertex>\n${vmain}\nvRest = rest; vVein = rest;\n#ifdef USE_INSTANCING\nvVein += vec3(float(gl_InstanceID) * .731, float(gl_InstanceID) * .377, 0.);\n#endif\nvec4 wq = vec4(transformed, 1.);\n#ifdef USE_INSTANCING\nwq = instanceMatrix * wq;\n#endif\nvWorld = (modelMatrix * wq).xyz;`);
    s.fragmentShader = s.fragmentShader.replace('#include <common>', `#include <common>\nvarying vec3 vRest, vWorld, vVein;\n${NOISE}\n${head}`)
      .replace('#include <color_fragment>', `#include <color_fragment>\n${color}`).replace('#include <roughnessmap_fragment>', `#include <roughnessmap_fragment>\n${rough}`)
      .replace('#include <normal_fragment_maps>', `#include <normal_fragment_maps>\n${normal}\n{ vec3 nx = dFdx(normal), ny = dFdy(normal); roughnessFactor = min(1., sqrt(roughnessFactor * roughnessFactor + min(.35, (dot(nx, nx) + dot(ny, ny)) * .6))); } // no glints smaller than a pixel`).replace('#include <emissivemap_fragment>', `#include <emissivemap_fragment>\n${glow}`).replace('#include <opaque_fragment>', `${last}\noutgoingLight = min(outgoingLight, totalEmissiveRadiance + mix(.7, 40., smoothstep(.02, .22, dot(normal, normalize(vViewPosition))))); // the very rim must not sparkle\nif (!(dot(outgoingLight, vec3(1.)) < 1e4)) outgoingLight = vec3(0.); // one bad point must not spread through the mirror\n#include <opaque_fragment>`);
  };
  m.customProgramCacheKey = () => key; return m;
}
const VEINS = {
  w: `vec3 vp = vVein + 3.; float w0 = fbm(vp * 2.6), w1 = fbm(vp * 7.); float ve = abs(sin(dot(vp, vec3(4.6, 3.7, 2.9)) + w0 * 3.6 + w1 * 1.9)), vf = abs(sin(dot(vp, vec3(-3.4, 6.6, 4.1)) + w0 * 4.2 + w1 * 2.4)); float mask = smoothstep(.42, .62, fn(vp * 3.1));
    float vein = smoothstep(.13, .0, ve) * (.35 + .65 * mask), thin = smoothstep(.06, .0, vf) * (1. - mask) * .6; float cloud = fbm(vVein * 4.2 + 9.), stain = smoothstep(.5, .0, ve) * .5;
    diffuseColor.rgb = mix(vec3(.60, .635, .71), vec3(.80, .825, .875), cloud); diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.42, .46, .55), stain * .5); diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.12, .14, .19), max(vein * .95, thin)); diffuseColor.rgb *= .93 + .14 * fn(vVein * 60.);`,
  b: `vec3 vp = vVein + 6.; float w0 = fbm(vp * 2.8), w1 = fbm(vp * 8.); float ve = abs(sin(dot(vp, vec3(5.2, 4.4, 5.8)) + w0 * 3.8 + w1 * 2.6)), vf = abs(sin(dot(vp, vec3(-6.1, 3.2, 4.9)) + w0 * 3. + w1 * 3.)); float mask = smoothstep(.4, .56, fn(vp * 2.9)); float vein = max(smoothstep(.034, .0, ve) * mask, smoothstep(.02, .0, vf) * smoothstep(.55, .66, fn(vp * 3.7 + 9.)) * .7); float cloud = fbm(vVein * 5.);
    diffuseColor.rgb = mix(toneA, toneB, cloud * cloud * 1.6);`,
};
/** The lines that are drawn on the flat pieces, carved into the stone. kind: 1 king, 2 bishop, 3 knight. */
const CARVE = `uniform float kind; float seg(vec2 p, float x0, float y0, float x1, float y1){ vec2 a = vec2(x0, y0), w = vec2(x1, y1) - a, q = p - a; return length(q - w * clamp(dot(q, w) / dot(w, w), 0., 1.)); }
float carve(vec3 p){ float d = abs(p.y - .118);
  if (kind > .5 && kind < 1.5 && p.y > .6 && p.y < .95 && length(p.xz) > .1) { float a = atan(p.x, p.z), f = mod(a + .7853982, 1.5707963) - .7853982, u = abs(f) / .7853982; float y = .752 + .105 * pow(sin(3.14159 * u) + 1e-4, .62); d = min(d, abs(p.y - y) * (u < .12 || u > .88 ? .5 : .85)); if (p.y < .76) d = min(d, abs(f) * length(p.xz) + max(0., .645 - p.y)); }
  if (kind > 2.5 && p.y > .3) { vec2 q = p.xy; d = min(d, min(min(seg(q, .11, 1.12, .215, .92), seg(q, .215, .92, .245, .70)), seg(q, .245, .70, .235, .36))); d = min(d, min(min(seg(q, .175, .99, .10, .91), seg(q, .225, .83, .14, .74)), min(seg(q, .24, .66, .155, .57), seg(q, .24, .50, .17, .42)))); d = min(d, min(length((q - vec2(-.272, .675)) * vec2(1., 1.5)) - .004, seg(q, -.20, .985, -.115, 1.0))); }
  if (kind > 1.5 && kind < 2.5 && p.z > 0. && p.y > .7) { vec2 a = vec2(-.01, .82), b = vec2(.1, 1.05), q = p.xy - a, w = b - a; d = min(d, length(q - w * clamp(dot(q, w) / dot(w, w), 0., 1.))); }
  return smoothstep(.0105, .003, d); }`;
/** The polished outside. u: its wounds, or nothing for a piece that nothing happens to. alive: how much the veins glow by themselves. */
export function stone(color, u = null, { alive = 0, kind = 0, tone = null } = {}) {
  const w = color === 'w', m = new MeshStandardMaterial({ color: '#ffffff', roughness: w ? 0.42 : 0.13, metalness: 0, envMapIntensity: w ? 0.3 : 1.25 });
  if (tone && tone.rough) { m.roughness = tone.rough; m.envMapIntensity = 0.6; }
  const al = { value: alive }, mine = { ...(u || { hot: { value: tone ? tone.hot : FIRE[color].hot } }), toneA: { value: tone ? tone.lo : new Color(0.007, 0.0075, 0.01) }, toneB: { value: tone ? tone.hi : new Color(0.022, 0.023, 0.03) } }; m.alive = al;
  return patch(m, { ...mine, alive: al, kind: { value: kind } }, `stone${color}${u ? 'c' : ''}`, {
    vert: 'attribute float gear; varying float vGear;', vmain: 'vGear = gear;', // what a figure carries: 1 = metal, 2 = wood, 3 = light
    head: `uniform float alive; uniform vec3 toneA, toneB; varying float vGear;\n${CARVE}\nfloat eye(vec3 p){ return kind < 2.5 ? 0. : smoothstep(.006, 0., max(length((p.xy - vec2(-.157, .93)) * vec2(1., 1.3)) - .027, p.y - .945 - p.x * .12 - .02)); }\nuniform mat3 normalMatrix;\n${u ? CRACKS : 'uniform vec3 hot;'}`,
    color: `${VEINS[color]}\nfloat cv = carve(vRest); diffuseColor.rgb *= 1. - ${w ? '.62' : '.3'} * cv; if (vGear > .5) { vein = 0.; diffuseColor.rgb = vGear > 2.5 ? hot : vGear > 1.5 ? vec3(.085, .055, .035) * (.6 + .8 * fbm(vRest * vec3(30., 3., 30.))) : vec3(.20, .215, .24); }\n${u ? `crackle(vRest); float aa = fwidth(cEdge) * .75 + .0004, wd = mix(.0016, .0052, smoothstep(.75, .05, cNear)) + open * .0015;
      cLine = (1. - smoothstep(wd, wd + aa, cEdge)) * cOn; float chip = smoothstep(.026 + .02 * fn(vRest * 40.), 0., cEdge) * open;
      float fine = smoothstep(.013, .0, abs(fbm(vRest * 9.) - .5)) * smoothstep(.0, .25, reach - cNear * 1.5) * .7;
      diffuseColor.rgb = mix(diffuseColor.rgb, ${w ? 'vec3(.93, .95, .98)' : 'vec3(.055, .055, .065)'}, chip * .8); diffuseColor.rgb *= 1. - max(cLine, fine) * .93;` : ''}`,
    rough: `roughnessFactor = clamp(roughnessFactor + ${w ? '.16 * cloud - .05' : '.12 * cloud - .03'}${u ? ' + chip * .4' : ''}, .05, 1.);`,
    normal: `{ vec3 dx = dFdx(vRest), dy = dFdy(vRest); float gx = carve(vRest + dx) - cv, gy = carve(vRest + dy) - cv; vec3 vx = dFdx(-vViewPosition), vy = dFdy(-vViewPosition), r1 = cross(vy, normal), r2 = cross(normal, vx); float dt = dot(vx, r1); vec3 gr = sign(dt) * (gx * r1 + gy * r2) * .006; normal = normalize((abs(dt) + 1e-7) * normal + gr); }${u ? ' normal = normalize(normal + normalize(normalMatrix * cDir + 1e-5) * chip * .75);' : ''}`,
    glow: `totalEmissiveRadiance += hot * (eye(vRest) * 3. + step(2.5, vGear) * 2.6);${w ? '' : 'totalEmissiveRadiance += hot * vein * (.35 + alive * 5.) * (.6 + .8 * cloud);'}${w ? 'totalEmissiveRadiance += hot * vein * alive * 2.2;' : ''}${u ? `
      float near = exp(-cNear * 4.6), hh = heat * mix(near, 1., core);
      float raw = cNear + (fbm(vRest * 8.) - .5) * .16; float melt = smoothstep(burn, burn - .09, raw) * step(.001, burn);
      totalEmissiveRadiance += hot * (cLine * 5. + exp(-cEdge * 70.) * cOn * .5 + fine * .9) * hh;
      totalEmissiveRadiance += mix(deep, hot, .45 + .55 * fbm(vRest * 11. + t * .4)) * melt * heat * (.75 + 1.3 * smoothstep(.05, .0, abs(raw - burn + .05)));` : ''}`,
  });
}
/** The broken inside: a crust of rough stone, and past the crust the light it was full of. */
export function heart(color, u) {
  const w = color === 'w';
  return patch(new MeshStandardMaterial({ color: '#ffffff', roughness: 0.72, metalness: 0, envMapIntensity: w ? 0.5 : 0.8 }), u, `heart${color}`, {
    head: `uniform vec3 hot, deep; uniform float heat, tall, t, slit; uniform float prof[24]; uniform mat3 normalMatrix;
      float skin(vec3 p){ float y = clamp(p.y / (.9853 * tall), 0., .999) * 23.; int i = int(y); float r = 0.; for (int k = 0; k < 23; k++) if (k == i) r = mix(prof[k], prof[k + 1], fract(y)); return r - length(p.xz); }`,
    color: `float dp = skin(vRest) + (fbm(vRest * 13.) - .5) * .045; float inn = smoothstep(.022, .062, dp); float gr = fbm(vRest * 17.);
      diffuseColor.rgb = mix(${w ? 'vec3(.80, .83, .89), vec3(.45, .52, .64)' : 'vec3(.045, .043, .047), vec3(.10, .062, .035)'}, inn) * (.72 + .5 * gr);`,
    normal: 'normal = normalize(normal + (vec3(fn(vRest * 26.), fn(vRest * 26. + 8.), fn(vRest * 26. + 17.)) - .5) * .85);',
    glow: `float rim = smoothstep(.012, .0, abs(dp - .035)); float body = fbm(vRest * 9. + vec3(0., -t * .35, 0.));
      totalEmissiveRadiance += heat * (mix(deep, hot, body * 1.25) * inn * (.22 + 1.25 * body * body) + hot * rim * 1.1);`,
  });
}
/** A simpler broken inside, for the many: rough stone with embers in it. */
export function ember(hot) {
  return patch(new MeshStandardMaterial({ color: '#ffffff', roughness: 0.8, metalness: 0, envMapIntensity: 0.4 }), { hot: { value: hot } }, 'ember', { head: 'uniform vec3 hot;', color: 'float gr = fbm(vRest * 9.); diffuseColor.rgb = mix(vec3(.03, .03, .035), vec3(.16, .16, .18), gr);', normal: 'normal = normalize(normal + (vec3(fn(vRest * 19.), fn(vRest * 19. + 8.), fn(vRest * 19. + 17.)) - .5) * .9);', glow: 'float em = smoothstep(.36, .72, fbm(vRest * 6.5 + 3.)); totalEmissiveRadiance += hot * (.10 + 1.5 * em * em);' });
}
/** Give a geometry what the stone needs: where each point was before anything happened to it. */
export function rested(g) { if (!g.attributes.rest) g.setAttribute('rest', g.attributes.position.clone()); return g; }

// ---------- breaking ----------
/** The chunks a body breaks into: one around each seed. Small steps, so the work can be spread over frames. planes: clean cuts that no chunk crosses. */
export function* fracture(g, seeds, planes = []) {
  const halves = planes.reduce((list, p) => list.flatMap(({ g: q, id }) => { const [a, b] = cut(q, p, p.w); return [a && { g: a, id: `${id}+` }, b && { g: b, id: `${id}-` }].filter(Boolean); }), [{ g, id: '' }]), out = [];
  for (const half of halves) for (let i = 0; i < seeds.length; i++) {
    const s = seeds[i], near = seeds.map((q, j) => [q.distanceTo(s), q, j]).filter((q) => q[2] !== i).sort((a, b) => a[0] - b[0]); let c = half.g;
    for (const [d, q] of near) { if (!c) break; c.computeBoundingBox(); const far = Math.hypot(...['x', 'y', 'z'].map((k) => Math.max(Math.abs(c.boundingBox.min[k] - s[k]), Math.abs(c.boundingBox.max[k] - s[k])))); if (d * 0.5 > far) break; const n = q.clone().sub(s).divideScalar(d); c = cut(c, n, n.dot(s) + d / 2, true)[1]; }
    if (c && c.attributes.position.count > 11) { rested(c); out.push({ g: c, seed: i, half: half.id }); }
    yield out;
  }
  for (const h of halves) rested(h.g); out.halves = halves; yield out; return out;
}

/** Several chunks as one: they stay together, cracks and all. */
export function glue(list) {
  const parts = [0, 1].map((k) => list.map((g) => ({ g, ...g.groups[k] })).filter((q) => q.count)), all = [...parts[0], ...parts[1]], n = all.reduce((s, q) => s + q.count, 0), out = new BufferGeometry();
  for (const k of ['position', 'normal', 'rest']) { const a = new Float32Array(n * 3); let o = 0; for (const q of all) { a.set(q.g.attributes[k].array.subarray(q.start * 3, (q.start + q.count) * 3), o); o += q.count * 3; } out.setAttribute(k, new BufferAttribute(a, 3)); }
  const first = parts[0].reduce((s, q) => s + q.count, 0); out.addGroup(0, first, 0); out.addGroup(first, n - first, 1); return out;
}

// ---------- the floor ----------
/** Polished squares that mirror what stands on them. hit: a blow on the floor (x, z, how far it has spread, how hot). */
export function floor(mirror) {
  const u = this_floor(mirror), m = new MeshStandardMaterial({ color: '#ffffff', roughness: 0.4, envMapIntensity: 0.28 });
  patch(m, u, 'floor', {
    vert: 'uniform mat4 mirMat; varying vec4 vMir;',
    head: `uniform sampler2D mir; uniform vec4 hit; uniform vec3 hot; uniform float mirOn, dim; varying vec4 vMir;
      float hx(vec2 p){ return fract(sin(dot(p, vec2(12.71, 31.17))) * 4375.85); }`,
    color: `vec2 tp = vWorld.xz + .5, id = floor(tp), f = fract(tp); float odd = mod(id.x + id.y, 2.); float dd = length(vViewPosition);
      vec3 q3 = vec3(vWorld.xz * 1.5 + id * 3.7, id.x * 1.3); float w1 = fbm(q3 * 1.3); float vv = abs(fbm(q3 + w1 * 2.) - .47); float vn = smoothstep(.024, .0, vv) * smoothstep(.4, .6, fn(q3 * 1.8 + 5.)); float cl = fbm(q3 * 2.4);
      vec3 wt = mix(vec3(.20, .215, .25), vec3(.40, .42, .48), cl); wt = mix(wt, vec3(.05, .058, .08), vn * .8); wt *= .8 + .4 * hx(id); vec3 bk = mix(vec3(.010, .011, .015), vec3(.024, .026, .034), cl); bk = mix(bk, vec3(.17, .19, .23), vn * .45);
      vec2 eg = min(f, 1. - f); float worn = fn(vec3(vWorld.xz * 9., 2.)); float ed = min(eg.x, eg.y), fw = min(.2, fwidth(tp.x) + fwidth(tp.y)), seam = smoothstep(.006 + .010 * worn * worn + fw * .8, .002, ed) / (1. + fw * 26.), lip = smoothstep(.022, .008, ed) * (1. - seam);
      diffuseColor.rgb = mix(bk, wt, odd); diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.004), seam * .9); diffuseColor.rgb += lip * .035; diffuseColor.rgb *= dim;
      float smear = fbm(vec3(vWorld.xz * vec2(2.2, 3.4), 7.));
      float cr = 0., crg = 0.; if (hit.w > .001 || hit.z > .001) { vec2 h = vWorld.xz - hit.xy; float hr = length(h) * (.8 + .45 * fn(vec3(h * 3., 1.))); if (hr < hit.z + .3) { vec2 g = h * 3.1, gi = floor(g), gf = fract(g), mr = vec2(0.), mg = vec2(0.); float md = 8.;
        for (int j = -1; j <= 1; j++) for (int i = -1; i <= 1; i++) { vec2 b = vec2(float(i), float(j)), r = b + vec2(hx(gi + b), hx(gi + b + 9.)) - gf; float d = dot(r, r); if (d < md) { md = d; mr = r; mg = b; } } md = 8.;
        for (int j = -2; j <= 2; j++) for (int i = -2; i <= 2; i++) { vec2 b = mg + vec2(float(i), float(j)), r = b + vec2(hx(gi + b), hx(gi + b + 9.)) - gf; if (dot(mr - r, mr - r) > 1e-4) md = min(md, dot(.5 * (mr + r), normalize(r - mr))); }
        float on = smoothstep(0., .3, hit.z - hr); cr = smoothstep(.045, .012, md) * on; crg = exp(-md * 9.) * on * exp(-hr * 1.3); } }
      diffuseColor.rgb *= 1. - cr * .85;`,
    rough: 'roughnessFactor = mix(.24, .42, odd) + .22 * smear + seam * .4;',
    glow: `totalEmissiveRadiance += hot * hit.w * (cr * 4. * exp(-length(vWorld.xz - hit.xy) * .9) + crg * .7);`,
    last: `if (mirOn > .5) { vec2 mu = vMir.xy / vMir.w + (vec2(cl, w1) - .5) * .012; float fr = pow(1. - clamp(dot(normalize(vViewPosition), normal), 0., 1.), 3.); float lod = 1.1 + 1.7 * smear + odd * .7; vec2 px = vec2(2.4) / vec2(textureSize(mir, 0)) * exp2(lod * .6);
      vec3 rf = (textureLod(mir, mu + px * vec2(.9, .4), lod).rgb + textureLod(mir, mu + px * vec2(-.4, .9), lod).rgb + textureLod(mir, mu + px * vec2(-.9, -.4), lod).rgb + textureLod(mir, mu + px * vec2(.4, -.9), lod).rgb) * .25;
      outgoingLight += min(rf, vec3(6.)) * mix(.34, .15, odd) * (.45 + 1.1 * fr) * (1. - seam) * (1. - cr) * (1.15 - .5 * smear); }`,
  });
  const base = m.onBeforeCompile; m.onBeforeCompile = (s) => { base(s); s.vertexShader = s.vertexShader.replace('vRest = rest;', 'vRest = rest; vMir = mirMat * modelMatrix * vec4(transformed, 1.);'); };
  const g = new PlaneGeometry(44, 44); g.rotateX(-Math.PI / 2); rested(g); const f = new Mesh(g, m); f.receiveShadow = true; f.u = u; return f;
}
function this_floor(mirror) { return { mir: { value: mirror }, mirMat: { value: new Matrix4() }, mirOn: { value: 1 }, dim: { value: 1 }, hit: { value: new Vector4(0, 0, 0, 0) }, hot: { value: FIRE.w.hot } }; }

/** The dark: a little cold haze low down, nothing above. */
export function dark() {
  const m = new Mesh(new SphereGeometry(40, 32, 16), new ShaderMaterial({ side: BackSide, depthWrite: false, uniforms: { haze: { value: new Color(0.021, 0.026, 0.038) }, t: { value: 0 } }, vertexShader: 'varying vec3 d; void main(){ d = normalize(position); gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }',
    fragmentShader: `uniform vec3 haze; uniform float t; varying vec3 d; ${NOISE} void main(){ float y = d.y, a = fbm(d * 3.2 + vec3(t * .02, 0., t * .013)); vec3 c = haze * (.18 + 1.25 * exp(-max(0., y) * 4.6) * (.5 + a)); gl_FragColor = vec4(c, 1.); }` })); m.renderOrder = -5; return m;
}

// ---------- small things that fly ----------
export class Specks {
  constructor(n, soft) {
    this.n = n; this.list = []; const g = this.g = new BufferGeometry();
    for (const [k, s] of [['position', 3], ['tint', 4], ['size', 1]]) { const a = new BufferAttribute(new Float32Array(n * s), s); a.setUsage(DynamicDrawUsage); g.setAttribute(k, a); }
    this.obj = new Points(g, new ShaderMaterial({ transparent: true, depthWrite: false, blending: soft ? NormalBlending : AdditiveBlending, uniforms: { k: { value: 600 }, soft: { value: soft ? 1 : 0 } },
      vertexShader: 'attribute vec4 tint; attribute float size; uniform float k; varying vec4 c; void main(){ c = tint; vec4 p = modelViewMatrix * vec4(position, 1.); gl_Position = projectionMatrix * p; gl_PointSize = min(size * k / -p.z, 420.); }',
      fragmentShader: 'uniform float soft; varying vec4 c; void main(){ vec2 q = gl_PointCoord * 2. - 1.; float d = length(q); if (d > 1.) discard; float a = soft > .5 ? smoothstep(1., 0., d) * (.72 + .28 * sin(q.x * 5. + c.a * 9.) * sin(q.y * 6.)) : pow(1. - d, 2.4) + smoothstep(.28, 0., d); gl_FragColor = vec4(c.rgb, c.a * a); }' }));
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
/** Sparks with a tail: each one is a thin sheet along its own path, turned to the camera. */
export class Sparks {
  constructor(n = 260) {
    this.n = n; this.list = []; const g = this.g = new BufferGeometry(), idx = []; for (let i = 0; i < n; i++) idx.push(i * 4, i * 4 + 1, i * 4 + 2, i * 4 + 2, i * 4 + 1, i * 4 + 3);
    g.setIndex(idx); const uv = new Float32Array(n * 8); for (let i = 0; i < n; i++) uv.set([0, 0, 1, 0, 0, 1, 1, 1], i * 8); g.setAttribute('uv', new BufferAttribute(uv, 2));
    for (const [k, s] of [['position', 3], ['tint', 4]]) { const a = new BufferAttribute(new Float32Array(n * 4 * s), s); a.setUsage(DynamicDrawUsage); g.setAttribute(k, a); }
    this.obj = new Mesh(g, new ShaderMaterial({ transparent: true, depthWrite: false, side: DoubleSide, blending: AdditiveBlending, vertexShader: 'attribute vec4 tint; varying vec4 c; varying vec2 u; void main(){ c = tint; u = uv; gl_Position = projectionMatrix * viewMatrix * vec4(position, 1.); }', fragmentShader: 'varying vec4 c; varying vec2 u; void main(){ float a = (1. - pow(abs(u.x * 2. - 1.), 2.)) * pow(1. - u.y, 1.5); gl_FragColor = vec4(c.rgb * (1. + 2. * (1. - u.y)), a * c.a); }' }));
    this.obj.frustumCulled = false;
  }
  add(o) { if (this.list.length >= this.n) this.list.shift(); this.list.push({ t: 0, life: 0.6, drag: 1.4, g: 5, w: 0.006, len: 0.05, ...o }); }
  step(dt, eye) {
    const P = this.g.attributes.position.array, C = this.g.attributes.tint.array, a = new Vector3(), b = new Vector3(), s = new Vector3(); let i = 0; this.list = this.list.filter((q) => (q.t += dt) < q.life);
    for (const q of this.list) {
      q.v.multiplyScalar(Math.exp(-q.drag * dt)); q.v.y -= q.g * dt; q.p.addScaledVector(q.v, dt); if (q.p.y < 0.01) { q.p.y = 0.01; q.v.y = Math.abs(q.v.y) * 0.4; }
      b.copy(q.p).addScaledVector(q.v, -Math.min(q.len, q.t)); s.copy(q.v).cross(a.copy(eye).sub(q.p)).normalize().multiplyScalar(Math.min(q.w, 0.0019 * a.length())); const k = (1 - q.t / q.life) ** 0.7;
      P.set([q.p.x - s.x, q.p.y - s.y, q.p.z - s.z, q.p.x + s.x, q.p.y + s.y, q.p.z + s.z, b.x - s.x, b.y - s.y, b.z - s.z, b.x + s.x, b.y + s.y, b.z + s.z], i * 12); for (let j = 0; j < 4; j++) C.set([q.c.r, q.c.g, q.c.b, k], i * 16 + j * 4); i++;
    }
    this.g.setDrawRange(0, i * 6); this.g.attributes.position.needsUpdate = this.g.attributes.tint.needsUpdate = true;
  }
}
/** Splinters of stone: many, small, sharp. */
export class Splinters {
  constructor(mat, n = 150) {
    const s = new Shape([[-0.5, -0.3], [0.15, -0.55], [0.6, 0], [0.2, 0.5], [-0.35, 0.42]].map(([x, y]) => new Vector2(x, y))), g = new ExtrudeGeometry(s, { depth: 0.24, bevelEnabled: true, bevelSize: 0.06, bevelThickness: 0.08, bevelSegments: 1 }); g.translate(0, 0, -0.12); rested(g);
    this.obj = new InstancedMesh(g, mat, n); this.obj.frustumCulled = false; this.obj.castShadow = true; this.obj.count = 0; this.n = n; this.list = []; this.m = new Matrix4(); this.q = new Quaternion(); this.s = new Vector3();
  }
  add(o) { if (this.list.length >= this.n) return; this.list.push({ q: new Quaternion().setFromAxisAngle(V(rnd(-1, 1), rnd(-1, 1), rnd(-1, 1)).normalize(), rnd(0, 6)), w: V(rnd(-1, 1), rnd(-1, 1), rnd(-1, 1)).multiplyScalar(14), s: 0.03, k: V(rnd(0.6, 1.4), rnd(0.5, 1.2), rnd(0.4, 1)), on: true, ...o }); }
  step(dt) {
    for (const [i, c] of this.list.entries()) {
      if (c.on) { c.v.y -= 9.8 * dt; c.p.addScaledVector(c.v, dt); const a = c.w.length(); if (a > 1e-3) c.q.premultiply(this.q.setFromAxisAngle(this.s.copy(c.w).divideScalar(a), a * dt)); const lo = c.s * 0.3; if (c.p.y < lo && c.v.y < 0) { c.p.y = lo; c.v.y *= -0.32; c.v.x *= 0.6; c.v.z *= 0.6; c.w.multiplyScalar(0.55); if (c.v.lengthSq() < 0.02) c.on = false; } }
      this.obj.setMatrixAt(i, this.m.compose(c.p, c.q, this.s.copy(c.k).multiplyScalar(c.s)));
    }
    this.obj.count = this.list.length; this.obj.instanceMatrix.needsUpdate = true;
  }
}
/** The light that leaves him: a slow tongue of cold (or golden) fire. */
export function flame(color) {
  const f = FIRE[color], u = { t: { value: rnd(0, 9) }, o: { value: 0 }, grow: { value: 0 }, hot: { value: f.hot }, deep: { value: f.deep } };
  const m = new Mesh(new PlaneGeometry(1, 1), new ShaderMaterial({ transparent: true, depthWrite: false, blending: AdditiveBlending, uniforms: u, vertexShader: 'varying vec2 v; void main(){ v = uv; vec4 c = modelViewMatrix * vec4(0., 0., 0., 1.); vec3 up = normalize((viewMatrix * vec4(0., 1., 0., 0.)).xyz); vec2 s = vec2(length(modelMatrix[0].xyz), length(modelMatrix[1].xyz)); vec3 rt = normalize(cross(up, vec3(0., 0., 1.))); c.xyz += rt * position.x * s.x + up * (position.y + .5) * s.y; gl_Position = projectionMatrix * c; }',
    fragmentShader: `uniform float t, o, grow; uniform vec3 hot, deep; varying vec2 v; ${NOISE} void main(){ vec2 p = v * 2. - 1.; vec3 q = vec3(p.x * 1.7, p.y * 2. - t * 1.1, t * .28); float a1 = fbm(q * 1.15), a2 = fbm(q * 2.3 + vec3(a1 * 2.2, -t * .8, 4.)); p.x += (a1 - .5) * .7 * (.3 + v.y); 
      float w = mix(.30, .62, smoothstep(0., .55, v.y)) * (1. - .42 * smoothstep(.5, 1., v.y)); float d = length(vec2(p.x / w, max(0., p.y + .35) / 1.12)); float base = smoothstep(0., .13, v.y);
      float a = clamp((1. - d) * 1.45 + (a2 - .56) * (1.1 + 1.5 * grow) - grow * .55 * v.y, 0., 1.) * base; a *= smoothstep(1., .8, abs(v.x * 2. - 1.)) * smoothstep(1., .82, v.y); vec3 c = mix(deep * .8, hot, smoothstep(.04, .5, a)); c = mix(c, vec3(1.), pow(a, 4.) * .22); gl_FragColor = vec4(c * (.6 + .75 * a), a * o * .85); }` }));
  m.frustumCulled = false; m.u = u; m.renderOrder = 4; return m;
}
/** What stands inside the shell when the shell goes: a body of light. */
export function soul(type, color, tall) {
  const f = FIRE[color], u = { t: { value: 0 }, o: { value: 0 }, gone: { value: 0 }, hot: { value: f.hot }, deep: { value: f.deep } };
  const m = new Mesh(pieceGeometry(type, tall, 64), new ShaderMaterial({ transparent: true, depthWrite: false, blending: AdditiveBlending, uniforms: u, vertexShader: 'varying vec3 p, n, e; void main(){ p = position; vec4 q = modelViewMatrix * vec4(position * vec3(.76, .97, .76), 1.); n = normalize(normalMatrix * normal); e = normalize(-q.xyz); gl_Position = projectionMatrix * q; }',
    fragmentShader: `uniform float t, o, gone; uniform vec3 hot, deep; varying vec3 p, n, e; ${NOISE} void main(){ float a = fbm(p * vec3(6., 3.4, 6.) - vec3(0., t * .9, 0.)); float k = smoothstep(gone * 1.5 - .3, gone * 1.5 + .05, a + .12 * p.y); if (k * o < .01) discard; float fr = pow(abs(dot(normalize(n), normalize(e))), .8); gl_FragColor = vec4(mix(deep, hot, a * 1.3) * (.55 + 1.5 * a * a + .55 * fr), k * o * (.35 + .65 * fr)); }` })); m.u = u; m.renderOrder = 3; return m;
}
/** A blade of light: the edge that cuts. Its hilt is at 0, its point at y = len. */
export function sword(color, len = 1.5) {
  const f = FIRE[color], g = new BufferGeometry(), pos = [], uv = [], n = 14, at = (i) => { const k = i / n, w = 0.044 * (1 - 0.35 * k) * (k > 0.84 ? 1 - (k - 0.84) / 0.16 : 1) + 0.008 * Math.sin(k * 21) * (k < 0.5 ? 1 : 0) * 0.4; return [k, w]; };
  for (let i = 0; i < n; i++) { const [a, wa] = at(i), [b, wb] = at(i + 1); for (const s of [-1, 1]) for (const z of [-1, 1]) { const T = 0.013, P = [[0, a, z * T * (1 - a * 0.5)], [s * wa, a, 0], [s * wb, b, 0], [0, b, z * T * (1 - b * 0.5)]], U = [[0, a], [1, a], [1, b], [0, b]]; for (const j of [0, 1, 2, 0, 2, 3]) { pos.push(P[j][0], P[j][1] * len, P[j][2]); uv.push(...U[j]); } } }
  g.setAttribute('position', new BufferAttribute(new Float32Array(pos), 3)); g.setAttribute('uv', new BufferAttribute(new Float32Array(uv), 2));
  const u = { on: { value: 0 }, t: { value: 0 }, hot: { value: f.hot }, deep: { value: f.deep } };
  const m = new Mesh(g, new ShaderMaterial({ side: DoubleSide, transparent: true, uniforms: u, vertexShader: 'varying vec2 v; void main(){ v = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }',
    fragmentShader: `uniform float on, t; uniform vec3 hot, deep; varying vec2 v; ${NOISE} void main(){ if (v.y > on * 1.02) discard; float e = smoothstep(.62, .98, v.x), mid = smoothstep(.13, .05, v.x); float r = fbm(vec3(v.x * 3., v.y * 17., 2.)); float rune = smoothstep(.05, .0, abs(r - .5)) * smoothstep(.8, .6, v.x) * smoothstep(.02, .1, v.y); float tip = smoothstep(.1, 0., on * 1.02 - v.y) * (1. - step(1., on)); vec3 c = mix(deep * .22, hot * .5, v.x * .6 + .4 * r) + hot * (e * 3. + mid * 1.1 + rune * 2.6) + vec3(1.) * (e * e * .8 + tip * 5.); gl_FragColor = vec4(c, 1.); }` })); m.frustumCulled = false; m.u = u; m.len = len; return m;
}
/** What the blade leaves in the air. */
export class Trail {
  constructor(color, n = 72) {
    this.n = n; this.list = []; const g = this.g = new BufferGeometry(), idx = []; for (let i = 0; i < n - 1; i++) idx.push(i * 2, i * 2 + 1, i * 2 + 2, i * 2 + 1, i * 2 + 3, i * 2 + 2); g.setIndex(idx);
    for (const [k, s] of [['position', 3], ['uv', 2]]) { const a = new BufferAttribute(new Float32Array(n * 2 * s), s); a.setUsage(DynamicDrawUsage); g.setAttribute(k, a); }
    this.obj = new Mesh(g, new ShaderMaterial({ transparent: true, depthWrite: false, side: DoubleSide, blending: AdditiveBlending, uniforms: { hot: { value: FIRE[color].hot }, deep: { value: FIRE[color].deep } }, vertexShader: 'varying vec2 v; void main(){ v = uv; gl_Position = projectionMatrix * viewMatrix * vec4(position, 1.); }',
      fragmentShader: 'uniform vec3 hot, deep; varying vec2 v; float h(float x){ return fract(sin(x * 91.7) * 4375.5); } void main(){ float a = pow(1. - v.x, 1.7), e = pow(v.y, 2.2), s = .55 + .45 * h(floor(v.y * 34.)); vec3 c = mix(deep, hot, e + a * .35) * (.5 * s + 2.4 * e) + vec3(1.) * pow(v.y, 14.) * a * 2.2; gl_FragColor = vec4(c, a * smoothstep(.3, .95, v.y)); }' })); this.obj.frustumCulled = false; this.life = 0.22;
  }
  push(a, b) { this.list.unshift({ a, b, t: 0 }); if (this.list.length > this.n) this.list.pop(); }
  step(dt) { for (const q of this.list) q.t += dt; this.list = this.list.filter((q) => q.t < this.life); const P = this.g.attributes.position.array, U = this.g.attributes.uv.array; this.list.forEach((q, i) => { P.set([q.a.x, q.a.y, q.a.z, q.b.x, q.b.y, q.b.z], i * 6); U.set([q.t / this.life, 0, q.t / this.life, 1], i * 4); }); this.g.setDrawRange(0, Math.max(0, this.list.length - 1) * 6); this.g.attributes.position.needsUpdate = this.g.attributes.uv.needsUpdate = true; }
}

// ---------- the lens ----------
const QUAD = 'varying vec2 vv; void main(){ vv = uv; gl_Position = vec4(position.xy, 0., 1.); }';
/** Mirror, depth of field, bloom and grade. level 0 = everything, 1 = softer, 2 = plain and quick, for slow phones. */
export class Lens {
  constructor(r) {
    this.r = r; this.level = 0; this.cam = new OrthographicCamera(-1, 1, 1, -1, 0, 1); this.quad = new Mesh(new PlaneGeometry(2, 2)); this.quad.frustumCulled = false; this.sc = new Scene(); this.sc.add(this.quad);
    const x = r.getContext(); this.kind = x.getExtension('EXT_color_buffer_float') || x.getExtension('EXT_color_buffer_half_float') ? HalfFloatType : UnsignedByteType;
    const rt = (o = {}) => new WebGLRenderTarget(4, 4, { type: this.kind, minFilter: LinearFilter, magFilter: LinearFilter, depthBuffer: false, ...o });
    this.full = rt({ depthBuffer: true, samples: 4 }); const d = this.full.depthTexture = new DepthTexture(4, 4, UnsignedIntType); d.minFilter = d.magFilter = NearestFilter;
    this.mir = rt({ depthBuffer: true, generateMipmaps: true, minFilter: LinearMipmapLinearFilter }); this.half = rt(); this.half2 = rt(); this.soft = rt(); this.b = [0, 1, 2].map(() => [rt(), rt()]); this.mcam = new PerspectiveCamera(); this.focus = 4; this.open = 1; this.flash = 0; this.flip = false;
    const mat = (fs, u) => new ShaderMaterial({ vertexShader: QUAD, fragmentShader: `varying vec2 vv; ${fs.includes('vec2 v =') ? '' : '\n#define v vv\n'}${fs}`, uniforms: u, depthTest: false, depthWrite: false });
    const COC = 'uniform float near, far, focus, open; float zz(float d){ return near * far / (far - d * (far - near)); } float coc(float z){ return (clamp((z - focus - .35) / (focus * .85), 0., 1.) - clamp((focus - .6 - z) / (focus * .45), 0., 1.)) * open; }';
    const lens = this.lens = { near: { value: 0.1 }, far: { value: 60 }, focus: { value: 4 }, open: { value: 1 } }, tx = () => ({ value: null });
    this.m = {
      down: mat(`uniform sampler2D a, dep; ${COC} void main(){ vec3 c = texture2D(a, v).rgb; c = min(c, vec3(9.)); gl_FragColor = vec4(c, .5 + .5 * coc(zz(texture2D(dep, v).r))); }`, { a: tx(), dep: tx(), ...lens }),
      bokeh: mat(`uniform sampler2D a; uniform vec2 px; void main(){ vec4 c0 = texture2D(a, v); c0.a = c0.a * 2. - 1.; float m0 = abs(c0.a); vec3 s = c0.rgb * (m0 + .02); float w = m0 + .02, wide = m0; float an = 0.; for (int i = 1; i <= 22; i++) { an += 2.39996; float r = sqrt(float(i) / 22.); vec4 c = texture2D(a, v + vec2(cos(an), sin(an)) * r * px); float g = c.a * 2. - 1., n = abs(g); float k = n * smoothstep(r - .3, r, n) + .0004; k *= 1. + min(1.5, dot(c.rgb, vec3(.35))); s += c.rgb * k; w += k; if (g < 0.) wide = max(wide, n * smoothstep(r - .3, r, n) * .9); } gl_FragColor = vec4(s / w, wide); }`, { a: tx(), px: { value: new Vector2() } }),
      tent: mat('uniform sampler2D a; uniform vec2 px; void main(){ gl_FragColor = (texture2D(a, v + px * vec2(1., .4)) + texture2D(a, v + px * vec2(-.4, 1.)) + texture2D(a, v - px * vec2(1., .4)) + texture2D(a, v - px * vec2(-.4, 1.))) * .1875 + texture2D(a, v) * .25; }', { a: tx(), px: { value: new Vector2() } }),
      bright: mat('uniform sampler2D a; void main(){ vec3 c = min(texture2D(a, v).rgb, vec3(14.)); float l = max(c.r, max(c.g, c.b)); gl_FragColor = vec4(c * smoothstep(.85, 2.2, l), 1.); }', { a: tx() }),
      blur: mat('uniform sampler2D a; uniform vec2 px; void main(){ vec3 c = texture2D(a, v).rgb * .1964; c += (texture2D(a, v + px * 1.4117).rgb + texture2D(a, v - px * 1.4117).rgb) * .2969; c += (texture2D(a, v + px * 3.2941).rgb + texture2D(a, v - px * 3.2941).rgb) * .0945; c += (texture2D(a, v + px * 5.1765).rgb + texture2D(a, v - px * 5.1765).rgb) * .0104; gl_FragColor = vec4(c, 1.); }', { a: tx(), px: { value: new Vector2() } }),
      last: mat(`uniform sampler2D a, dof, b0, b1, b2, dep; uniform float t, flash, deep, asp, flip; uniform vec3 fcol; ${COC} vec3 aces(vec3 x){ return clamp((x * (2.51 * x + .03)) / (x * (2.43 * x + .59) + .14), 0., 1.); }
        void main(){ vec2 v = vec2(flip > .5 ? 1. - vv.x : vv.x, vv.y); vec3 c = texture2D(a, v).rgb; if (deep > .5) { vec4 d = texture2D(dof, v); vec2 e = 1.2 / vec2(textureSize(a, 0)); float k0 = coc(zz(texture2D(dep, v).r)), k1 = min(min(coc(zz(texture2D(dep, v + vec2(e.x, 0.)).r)), coc(zz(texture2D(dep, v - vec2(e.x, 0.)).r))), min(coc(zz(texture2D(dep, v + vec2(0., e.y)).r)), coc(zz(texture2D(dep, v - vec2(0., e.y)).r)))); float k = k0 < 0. ? -k0 : max(0., min(k0, k1)); k = max(k, (d.a - max(0., k0)) * .9); float rim = k0 > 0. ? smoothstep(.02, .2, k0 - k) : 0.; c = mix(c, max(c, d.rgb), rim); c = mix(c, d.rgb, smoothstep(.04, .3, k)); }
        vec3 b = texture2D(b0, v).rgb * .5 + texture2D(b1, v).rgb * .55 + texture2D(b2, v).rgb * .75; c += b * .4; c += fcol * flash; c = aces(c * 1.06); c = pow(c, vec3(1. / 2.2)); float l = dot(c, vec3(.3, .59, .11)); c = mix(c, c * vec3(.93, .985, 1.09), .75 * (1. - l)); c = mix(vec3(l), c, 1.06);
        vec2 q = (v - .5) * vec2(min(1., asp) , 1.); c *= 1. - .85 * smoothstep(.22, .85, length(q)); c += (fract(sin(dot(gl_FragCoord.xy + t * 61., vec2(12.9898, 78.233))) * 43758.5453) - .5) * .026; gl_FragColor = vec4(c, 1.); }`, { a: tx(), dof: tx(), b0: tx(), b1: tx(), b2: tx(), dep: tx(), t: { value: 0 }, flash: { value: 0 }, fcol: { value: new Color(1, 1, 1) }, deep: { value: 1 }, asp: { value: 1 }, flip: { value: 0 }, ...lens }),
    };
  }
  size(w, h) {
    const p = this.r.getPixelRatio(), W = Math.max(8, Math.round(w * p)), H = Math.max(8, Math.round(h * p)), k = this.level ? 3 : 2; this.W = W; this.H = H; const s = (t, d) => t.setSize(Math.max(2, Math.ceil(W / d)), Math.max(2, Math.ceil(H / d)));
    this.full.samples = this.level > 1 ? 0 : 4; s(this.full, 1); s(this.mir, k); s(this.half, 2); s(this.half2, 2); s(this.soft, 2); this.b.forEach((t, i) => t.forEach((q) => s(q, 4 * 2 ** i)));
  }
  fcol(c) { this.m.last.uniforms.fcol.value.copy(c).lerp(new Color(1, 1, 1), 0.45); }
  pass(m, to) { this.quad.material = m; this.r.setRenderTarget(to); this.r.render(this.sc, this.cam); }
  /** hide: what the mirror mustn't show. */
  draw(scene, cam, floor, hide = []) {
    const r = this.r, m = this.m, auto = r.shadowMap.autoUpdate; const f = floor.u; f.mirOn.value = this.level > 1 ? 0 : 1;
    if (this.level < 2) {
      const c = this.mcam, p = cam.getWorldPosition(new Vector3()), dir = cam.getWorldDirection(new Vector3()), up = new Vector3(0, 1, 0).applyQuaternion(cam.quaternion); c.fov = cam.fov; c.aspect = cam.aspect; c.near = cam.near; c.far = cam.far; c.updateProjectionMatrix();
      c.position.set(p.x, -p.y, p.z); c.up.set(up.x, -up.y, up.z).negate(); c.lookAt(p.x + dir.x, -p.y - dir.y, p.z + dir.z); c.updateMatrixWorld(); f.mirMat.value.set(0.5, 0, 0, 0.5, 0, 0.5, 0, 0.5, 0, 0, 0.5, 0.5, 0, 0, 0, 1).multiply(c.projectionMatrix).multiply(c.matrixWorldInverse);
      const seen = hide.map((x) => x.visible); hide.forEach((x) => { x.visible = false; }); floor.visible = false; r.setRenderTarget(this.mir); r.clear(); r.render(scene, c); floor.visible = true; hide.forEach((x, i) => { x.visible = seen[i]; }); r.shadowMap.autoUpdate = false;
    }
    r.setRenderTarget(this.full); r.clear(); r.render(scene, cam); r.shadowMap.autoUpdate = auto;
    const L = this.lens; L.near.value = cam.near; L.far.value = cam.far; L.focus.value = this.focus; L.open.value = this.open; const deep = this.level < 2;
    if (deep) { m.down.uniforms.a.value = this.full.texture; m.down.uniforms.dep.value = this.full.depthTexture; this.pass(m.down, this.half); m.bokeh.uniforms.a.value = this.half.texture; const rad = this.H * 0.0125; m.bokeh.uniforms.px.value.set(rad / this.W, rad / this.H); this.pass(m.bokeh, this.half2); m.tent.uniforms.a.value = this.half2.texture; m.tent.uniforms.px.value.set(1.7 / this.soft.width, 1.7 / this.soft.height); this.pass(m.tent, this.soft); }
    let from = this.full; this.b.forEach(([a, b], i) => { if (!i) { m.bright.uniforms.a.value = from.texture; this.pass(m.bright, a); } else { m.blur.uniforms.a.value = from.texture; m.blur.uniforms.px.value.set(0.5 / a.width, 0); this.pass(m.blur, a); } for (const [s, t, x, y] of [[a, b, 1, 0], [b, a, 0, 1]]) { m.blur.uniforms.a.value = s.texture; m.blur.uniforms.px.value.set(x / a.width, y / a.height); this.pass(m.blur, t); } from = a; });
    const u = m.last.uniforms; u.a.value = this.full.texture; u.dof.value = this.soft.texture; u.dep.value = this.full.depthTexture; u.b0.value = this.b[0][0].texture; u.b1.value = this.b[1][0].texture; u.b2.value = this.b[2][0].texture; u.t.value = (u.t.value + 0.013) % 1; u.flash.value = this.flash; u.deep.value = deep ? 1 : 0; u.asp.value = this.W / this.H; u.flip.value = this.flip ? 1 : 0; this.pass(m.last, null);
  }
}

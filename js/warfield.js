// The battlefield in living stone: two armies on a worn board, and in front of them the best of both, who really fight (duel.js). Same orders as
// the painted field in battlefield.js, which stays for phones that can't do this. Every land has its own stone, its own light and its own gear.
import { asleep } from './rest.js';
import { WebGLRenderer, Scene, PerspectiveCamera, Mesh, InstancedMesh, BoxGeometry, CylinderGeometry, SphereGeometry, TorusGeometry, PlaneGeometry, ExtrudeGeometry, Shape, Vector2, Vector3, Matrix4, Quaternion, Euler, Color, CanvasTexture, Fog, MeshBasicMaterial, MeshLambertMaterial, NoToneMapping, SRGBColorSpace, PCFShadowMap, DoubleSide } from '../vendor/three.js';
import { pieceGeometry } from './solid.js';
import { flesh, statue, cast, together, puppet, quarry, BUILD, STONE, TRIM, WOOD, SEAM } from './warriors.js';
import { due, gauge, board, lamps, mist, sweep, Kick, Eye, sharp } from './arena.js';
import { Shards, shardsOf } from './breakage.js';
import { Duel, Mess } from './duel.js';
import { bannerSvg, guestsAt, landNo } from './battlefield.js';
import { AWAY } from './road.js';
import { sfx, readyFight } from './sfx.js';
import { vow } from './victory.js';
import { place } from './grounds.js';

const T = 1.32, TAU = Math.PI * 2, C = (r, g, b) => new Color(r, g, b), V = (x = 0, y = 0, z = 0) => new Vector3(x, y, z), rnd = (a, b) => a + Math.random() * (b - a), clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v)), mix = (a, b, u) => a + (b - a) * u, pick = (l) => l[Math.floor(Math.random() * l.length)];

// ---------- the figures ----------
const M = (x = 0, y = 0, z = 0, rx = 0, ry = 0, rz = 0, s = 1) => new Matrix4().compose(V(x, y, z), new Quaternion().setFromEuler(new Euler(rx, ry, rz)), typeof s === 'number' ? V(s, s, s) : s);
/** A pole from a to b. */
const pole = (a, b, r0, r1 = r0, gear = 2, n = 7) => { const d = b.clone().sub(a), L = d.length(); return [new CylinderGeometry(r1, r0, L, n), new Matrix4().compose(a.clone().lerp(b, 0.5), new Quaternion().setFromUnitVectors(V(0, 1, 0), d.normalize()), V(1, 1, 1)), gear]; };
const spear = (x, z, top, lean = 0) => { const a = V(x, 0.02, z), b = V(x + lean, top, z); return [pole(a, b, 0.014), pole(b, b.clone().add(b.clone().sub(a).normalize().multiplyScalar(0.17)), 0.034, 0.001, 3, 4)]; };
// the fourth word says: this is a man of flesh and steel, not a block (see figure). Until his body is here the plain piece stands in for him
const pawn = (y = 0, s = 1) => [pieceGeometry('p', T, 20), M(0, y, 0, 0, 0, 0, s), 0, 'p'];
const horse = (s = 1) => [pieceGeometry('n', T, 20), M(0, 0, 0, 0, Math.PI, 0, s), 0, 'n', s * 0.84];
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
  twain: () => [pawn(), pole(V(0.2, 0.62, 0.3), V(0.24, 1.46, 0.3), 0.026, 0.006, 1, 5), [new BoxGeometry(0.16, 0.03, 0.05), M(0.2, 0.62, 0.3), 1], [new ExtrudeGeometry(new Shape([[0, 0.3], [0.2, 0.26], [0.2, -0.02], [0, -0.32]].map(([x, y]) => new Vector2(x, y))), { depth: 0.04, bevelEnabled: true, bevelSize: 0.015, bevelThickness: 0.015, bevelSegments: 2 }), M(0.34, 0.56, 0.1, 0, 1.15, 0), 0], [new BoxGeometry(0.03, 0.58, 0.03), M(0.36, 0.55, 0.1), 3]],
  // twelve feet of whale rifle, a shawl, and a lamp on the hip
  vigil: () => [pawn(), pole(V(-0.62, 0.56, 0.27), V(0.3, 0.86, 0.27), 0.05, 0.034), pole(V(0.1, 0.83, 0.27), V(1.5, 1.27, 0.27), 0.026, 0.021, 1, 8), pole(V(1.5, 1.27, 0.27), V(1.72, 1.34, 0.27), 0.04, 0.002, 1, 4), [new CylinderGeometry(0.17, 0.33, 0.26, 14, 1, true), M(0, 0.72, 0), 2], [new BoxGeometry(0.12, 0.17, 0.12), M(0.12, 0.34, 0.34), 3], [new CylinderGeometry(0.02, 0.1, 0.07, 4), M(0.12, 0.46, 0.34, 0, 0.78, 0), 1], [new BoxGeometry(0.15, 0.025, 0.15), M(0.12, 0.245, 0.34), 1]],
  // a hood, a two-handed axe, and a pipe you can see before you see him
  kilns: () => [pawn(), [new SphereGeometry(0.235, 18, 12, 0, TAU, 0, Math.PI * 0.62), M(-0.035, 0.985, 0, 0, 0, 0.42, V(1, 1.12, 1)), 0], [new CylinderGeometry(0.2, 0.34, 0.24, 16, 1, true), M(-0.01, 0.76, 0), 0], pole(V(0.2, 0.18, 0.3), V(0.02, 1.52, 0.3), 0.026, 0.022), ...[1, -1].map((d) => [new ExtrudeGeometry(new Shape([[0, 0.07], [0.26, 0.2], [0.31, 0], [0.26, -0.2], [0, -0.07]].map(([x, y]) => new Vector2(x, y))), { depth: 0.02, bevelEnabled: true, bevelSize: 0.012, bevelThickness: 0.014, bevelSegments: 1 }), M(0.035, 1.4, 0.3 - d * 0.01, 0, d > 0 ? 0 : Math.PI, d * 0.13), 1]), pole(V(0.2, 0.9, 0.05), V(0.34, 0.87, 0.07), 0.014, 0.014, 2), [new CylinderGeometry(0.045, 0.034, 0.09, 10), M(0.37, 0.9, 0.075), 2], [new SphereGeometry(0.043, 10, 8), M(0.37, 0.95, 0.075), 3]],
  // a rook as tall as a pawn, with somebody's letter in his beak
  rookery: () => { const wing = [[-0.02, 0.24], [0.14, 0.12], [0.1, -0.12], [-0.16, -0.36], [-0.6, -0.52], [-0.46, -0.34], [-0.56, -0.32], [-0.38, -0.16], [-0.44, -0.12], [-0.24, 0.06]].map(([x, y]) => new Vector2(x, y)); return [[new SphereGeometry(0.3, 20, 16), M(-0.04, 0.6, 0, 0, 0, 0.62, V(1.18, 0.98, 0.84)), 0], [new SphereGeometry(0.175, 18, 14), M(0.2, 0.98, 0), 0], [new CylinderGeometry(0.14, 0.24, 0.26, 16), M(0.13, 0.83, 0, 0, 0, -0.42), 0], pole(V(0.3, 1, 0), V(0.66, 0.9, 0), 0.075, 0.008, 1, 8), ...[1, -1].map((d) => [new ExtrudeGeometry(new Shape(wing), { depth: 0.03, bevelEnabled: true, bevelSize: 0.02, bevelThickness: 0.02, bevelSegments: 2 }), M(-0.02, 0.72, d * 0.25 - 0.015, d * 0.16, 0, 0), 0]), [new BoxGeometry(0.3, 0.03, 0.2), M(-0.44, 0.32, 0, 0, 0, 0.7), 0], ...[0.1, -0.1].flatMap((z) => [pole(V(0, 0.36, z), V(0.03, 0.03, z), 0.022, 0.018, 1), pole(V(-0.08, 0.02, z), V(0.17, 0.02, z), 0.02, 0.01, 1)]), [new SphereGeometry(0.028, 8, 6), M(0.29, 1.04, 0.125), 3], [new SphereGeometry(0.028, 8, 6), M(0.29, 1.04, -0.125), 3], [new BoxGeometry(0.21, 0.15, 0.012), M(0.66, 0.85, 0.02, 0, 0.25, -0.16), 3]]; },
  // one on top of the other, a dumb-bell across the shoulders, and lights in the air
  fair: () => [pawn(0, 0.92), pawn(0.98, 0.5), pole(V(0.2, 0.6, -0.62), V(0.2, 0.6, 0.62), 0.024, 0.024, 1, 8), ...[0.64, -0.64].flatMap((z) => [[new SphereGeometry(0.15, 18, 14), M(0.2, 0.6, z), 1]]), ...[0.5, 1.03, 1.57, 2.11, 2.64].map((a) => [new SphereGeometry(0.042, 10, 8), M(Math.cos(a) * 0.36, 1.52 + Math.sin(a) * 0.3, 0.02), 3])],
  // the right half's in armour and the left half isn't; a quill as long as a lance, and the writ
  ledger: () => [pawn(), [new SphereGeometry(0.215, 18, 14, -Math.PI / 2, Math.PI, 0, Math.PI * 0.62), M(0, 0.98, 0.012), 1], [new CylinderGeometry(0.16, 0.31, 0.44, 18, 1, true, -Math.PI / 2, Math.PI), M(0, 0.58, 0.012), 1], pole(V(-0.02, 0.1, 0.36), V(0.05, 0.95, 0.36), 0.008, 0.022, 1, 6), [new ExtrudeGeometry(new Shape([[0, 0], [0.13, 0.16], [0.16, 0.4], [0.07, 0.78], [-0.04, 0.6], [-0.03, 0.52], [-0.1, 0.44], [-0.08, 0.2]].map(([x, y]) => new Vector2(x, y))), { depth: 0.015, bevelEnabled: true, bevelSize: 0.01, bevelThickness: 0.012, bevelSegments: 1 }), M(0.03, 0.72, 0.35, 0, 0, -0.08), 0], [new BoxGeometry(0.016, 0.42, 0.32), M(0.42, 0.62, -0.02, 0, 0.25, -0.1), 3], ...[0.12, 0.04, -0.04].map((y) => [new BoxGeometry(0.02, 0.022, 0.22), M(0.424 + y * 0.1, 0.62 + y, -0.02, 0, 0.25, -0.1), 1]), [new CylinderGeometry(0.05, 0.05, 0.03, 14), M(0.42, 0.49, -0.1, 0, 0.25, Math.PI / 2 - 0.1), 0]],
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
  fair: { lo: C(0.05, 0.009, 0.011), hi: C(0.17, 0.036, 0.034), hot: C(1, 0.66, 0.16), haze: C(0.038, 0.026, 0.02), rough: 0.24 },
  ledger: { lo: C(0.007, 0.013, 0.034), hi: C(0.028, 0.046, 0.105), hot: C(1, 0.24, 0.1), haze: C(0.026, 0.028, 0.036), rough: 0.34 },
  stacks: { lo: C(0.008, 0.007, 0.016), hi: C(0.034, 0.03, 0.06), hot: C(0.72, 0.4, 1), haze: C(0.024, 0.02, 0.034), rough: 0.16 },
};
/** What the later lands build their soldiers with (war.stone in lands/landN.js). */
const KIT = {
  M, V, C, TAU, pole, spear, pawn, horse, rnd, piece: (k, m = M(), gear = 0) => [pieceGeometry(k, T, 20), m, gear],
  ball: (r, x, y, z, gear = 0, s = 1) => [new SphereGeometry(r, r > 0.09 ? 20 : 10, r > 0.09 ? 14 : 8), M(x, y, z, 0, 0, 0, s), gear], box: (w, h, d, m, gear = 0) => [new BoxGeometry(w, h, d), m, gear], drum: (r0, r1, h, m, gear = 0, open = false, n = 20) => [new CylinderGeometry(r0, r1, h, n, 1, open), m, gear],
  ring: (r, t, m, gear = 1, arc = TAU) => [new TorusGeometry(r, t, 7, Math.max(8, Math.round(26 * arc / TAU)), arc), m, gear], part: (r, m, gear = 0, a0 = 0, a = TAU, b0 = 0, b = Math.PI) => [new SphereGeometry(r, 20, 14, a0, a, b0, b), m, gear],
  cut: (pts, d, m, gear = 0, b = 0.015) => { const g = new ExtrudeGeometry(new Shape(pts.map(([x, y]) => new Vector2(x, y))), { depth: d, bevelEnabled: b > 0, bevelSize: b, bevelThickness: b, bevelSegments: 2 }); g.translate(0, 0, -d / 2); return [g, m, gear]; },
};
for (const q of AWAY) if (q.war) { FIGURES[q.kind] = () => q.war.stone(KIT); const [lo, hi, hot, haze, rough] = q.war.mat; LANDS[q.kind] = { lo: C(...lo), hi: C(...hi), hot: C(...hot), haze: C(...haze), rough }; }
/** Which land these soldiers come from. */
export const hasStone = (kind) => !!LANDS[kind];
const built = new Map(), GEAR = [STONE, TRIM, WOOD, SEAM], stoned = (parts) => parts.map(([g, m, gear = 0]) => [g, m, GEAR[gear]]);
const READY = (B) => { B.shR.quaternion.setFromEuler(new Euler(-0.2, 0, 0.25)); B.elR.quaternion.setFromEuler(new Euler(0, 0, 1.2)); B.shL.quaternion.setFromEuler(new Euler(0.15, 0, 0.3)); B.elL.quaternion.setFromEuler(new Euler(0, 0, 1)); B.haL.quaternion.setFromEuler(new Euler(0, 0, -1.3)); };
/** A soldier of a land: a real man, and over him everything that land gives its own. What was made for the head sits on his helmet. */
function figure(k) {
  if (built.has(k)) return built.get(k); const all = FIGURES[k](), men = all.filter((q) => q[3]), rest = all.filter((q) => !q[3]), up = men.some((q) => q[3] === 'p'), out = [];
  for (const [, m, , type, s] of men) { const g = statue(type, { pose: READY }).clone(); g.applyMatrix4(type === 'n' ? M(0, 0, 0, 0, 0, 0, s) : m); out.push(g); }
  if (up) for (const q of rest) { q[0].computeBoundingBox(); const b = q[0].boundingBox.clone().applyMatrix4(q[1] || M()), c = b.getCenter(V()), z = b.getSize(V()); if (c.y > 0.9 && c.y < 1.4 && Math.hypot(c.x, c.z) < 0.24 && z.y < 0.5) q[1] = M(0.02, 0.13, 0).multiply(q[1] || M()); }
  if (rest.length) out.push(cast(stoned(rest))); const g = out.length > 1 ? together(out) : out[0]; built.set(k, g); return g;
}
/** A tower of their castle, with a light in every window. */
function tower() { if (!built.has('tower')) built.set('tower', cast(stoned([[pieceGeometry('r', T, 28), M()], ...[[0.3, 0.5], [2.1, 0.62], [3.6, 0.5], [5.1, 0.6], [0.9, 0.72], [4.4, 0.74]].map(([a, y]) => [new BoxGeometry(0.03, 0.075, 0.035), M(Math.cos(a) * 0.178, y, Math.sin(a) * 0.178, 0, -a, 0), 3])]))); return built.get('tower'); }
/** What their foot soldiers wear on their heads, for the ones who come forward to fight. Null when they wear nothing special. */
function hat(k) {
  const id = `${k}hat`; if (built.has(id)) return built.get(id); const own = FIGURES[k]().filter(([g, m, gear = 0], i) => { if (!i || !gear) return false; g.computeBoundingBox(); const b = g.boundingBox.clone().applyMatrix4(m || M()), s = b.getSize(V()), c = b.getCenter(V()); return c.y > 0.93 && c.y < 1.3 && Math.hypot(c.x, c.z) < 0.2 && Math.max(s.x, s.y, s.z) < 0.75; });
  const up = BUILD.p.neck, r = own.length ? cast(stoned(own).map(([g, m, mat]) => [g, M(0, -up + 0.03, 0).multiply(m || M()), mat])) : null; built.set(id, r); return r;
}
/** Who comes forward. Yours grow with the war; theirs are different in every land. */
const MINE = ['p', 'n', 'r', 'b', 'q', 'p', 'k'], THEIRS = { delta: 'bpq', even: 'prb', steppe: 'npn', arches: 'pnr', hedge: 'rpb', wreck: 'pbr', stacks: 'npq', twain: 'pqk', vigil: 'pbn', kilns: 'rpr', rookery: 'qbp', fair: 'qpr', ledger: 'pkb' };
for (const q of AWAY) if (q.war && !THEIRS[q.kind]) THEIRS[q.kind] = q.war.best || 'prnbq'.split('').sort((a, b) => ((a.charCodeAt(0) * q.kind.length * 7 + q.kind.charCodeAt(1)) % 11) - ((b.charCodeAt(0) * q.kind.length * 7 + q.kind.charCodeAt(1)) % 11)).join('').slice(0, 3);
let rubble = null; // everybody in shards, once it's here
const quarried = () => (rubble ? Promise.resolve(rubble) : Promise.all([...'prnbqk'].map((t) => shardsOf(t).then((c) => [t, c]))).then((l) => (rubble = Object.fromEntries(l))));

// ---------- one picture for all battles ----------
let gl = null, owner = null;
function hall() {
  if (gl) return gl;
  const r = new WebGLRenderer({ antialias: false, alpha: false, powerPreference: 'high-performance' }); r.toneMapping = NoToneMapping; r.localClippingEnabled = true; r.outputColorSpace = SRGBColorSpace; r.shadowMap.enabled = true; r.shadowMap.type = PCFShadowMap;
  gauge(r); const eye = new Eye(r); eye.level = 1; r.domElement.addEventListener('webglcontextlost', (e) => { e.preventDefault(); gl = null; }); return (gl = { r, eye });
}
export const picture = (markup, w, t, soft = 0) => new Promise((ok) => { const im = new Image(); im.onload = () => { const c = document.createElement('canvas'); c.width = w; c.height = t; const g = c.getContext('2d'); if (soft) { const q = document.createElement('canvas'); q.width = w / soft; q.height = t / soft; q.getContext('2d').drawImage(im, 0, 0, q.width, q.height); g.imageSmoothingQuality = 'high'; g.drawImage(q, 0, 0, w, t); const d = g.createLinearGradient(0, 0, 0, t); d.addColorStop(0, '#000'); d.addColorStop(0.3, 'rgba(0,0,0,.25)'); d.addColorStop(0.7, 'rgba(0,0,0,0)'); d.addColorStop(1, 'rgba(0,0,0,.7)'); g.fillStyle = d; g.fillRect(0, 0, w, t); } else g.drawImage(im, 0, 0, w, t); const x = new CanvasTexture(c); x.colorSpace = SRGBColorSpace; ok(x); }; im.onerror = () => ok(null); im.src = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(markup)}`; });
export const svg = (body, box, w, t) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${box}" width="${w}" height="${t}" preserveAspectRatio="none">${body}</svg>`;

/** opts as in battlefield.js: road, foe, tall, rows, cols, apart. line: -1 (they're on top of you) … 1 (you've broken through). */
export class StoneField {
  constructor(box, { road, foe, tall = false, rows = 3, cols = 4, apart = false, siege = false }) {
    Object.assign(this, { box, foe, tall, rows, cols, line: 0, at: 0, t: 0, units: [], broken: [], order: 'hold', beat: 0, dead: false, last: 0, slowFrames: 0, apart: apart ? 1 : 0, trash: [], loudTill: 0, real: 0, sil: 0, timers: [], fallen: { 1: 0, '-1': 0 } });
    readyFight(); const { r, eye } = this.kit = hall(); this.r = r; this.eye = this.lens = eye; this.cv = r.domElement; this.cv.className = 'war-field'; this.cv.setAttribute('aria-hidden', 'true'); box.append(this.cv);
    const L = this.L = LANDS[foe], s = this.scene = new Scene(), haze = this.haze = L.haze.clone().multiplyScalar(1.1).lerp(C(0.034, 0.038, 0.047), 0.6); s.fog = new Fog(haze, 7, 17); this.cam = new PerspectiveCamera(34, 1, 0.1, 60); this.sky = mist({ low: `#${haze.clone().multiplyScalar(2.3).getHexString()}`, warm: `#${L.hot.clone().multiplyScalar(0.16).getHexString()}` });
    this.lamps = lamps({ reach: tall ? 5.4 : 4.6, map: tall ? 1536 : 1024 }); this.lamps.key.intensity = 3.3; const dull = L.hi.clone(), top = Math.max(dull.r, dull.g, dull.b); dull.multiplyScalar(0.3 / top); this.floor = board({ light: '#c9c1ae', dark: `#${dull.getHexString()}`, sq: 1.2 }); this.floor.u.fade.value.copy(haze); s.add(this.sky, this.lamps, this.floor);
    this.f = { 1: flesh('w'), '-1': flesh('b', L) }; this.kick = new Kick(); this.mess = new Mess(s, { kick: this.kick, small: !tall, tone: L, say: (n, k) => { if (this.t < this.loudTill && !this.dead) sfx(n, k * (tall ? 0.8 : 0.6)); } });
    for (const side of [1, -1]) { const wide = side < 0 && (foe === 'steppe' || foe === 'stacks') ? 1.3 : 1, nc = Math.max(2, Math.round(cols / wide)); for (let q = 0; q < rows; q++) for (let c = 0; c < nc; c++) this.units.push({ side, row: q, col: c * wide + (q % 2) * 0.4 + rnd(-0.06, 0.06), x: null, y: 0, ph: rnd(0, 1), on: true, lunge: 0, pace: rnd(0.9, 1.1), dz: rnd(-0.08, 0.08), turn: rnd(-0.1, 0.1) }); }
    this.lead = { side: 1, row: rows - 0.6, col: 1.1, x: null, y: 0, ph: 0, on: true, lunge: 0, pace: 1, dz: 0, turn: 0, lead: true }; this.units.push(this.lead); for (const side of [1, -1]) this.units.filter((q) => q.side === side && !q.lead).forEach((q, i) => { q.slot = i; });
    this.towers = []; if (siege) for (const [x, z, k] of [[4.2, -6.3, 2.5], [2.1, -7.9, 2.1], [6.4, -8, 3]]) { const m = new Mesh(tower(), this.f[-1].skin); m.add(new Mesh(m.geometry, this.f[-1].ink)); m.position.set(x, 0, z); m.scale.setScalar(k); m.castShadow = true; s.add(m); this.towers.push({ m, k, on: true }); } // the castle itself
    this.flags = []; this.duels = []; this.guests = guestsAt(foe, road);
    this.pics = Promise.all([place(r, landNo(foe), { scene: s, lamps: this.lamps, floor: this.floor, cam: this.cam, wide: true, alive: () => !this.dead, hide: [this.sky] }).catch((e) => { console.warn('arena', e.message); return null; }), ...['', foe].map((k) => picture(bannerSvg(k).replace('<svg ', '<svg xmlns="http://www.w3.org/2000/svg" width="232" height="304" '), 232, 304)), quarry(), quarried().catch(() => null)]).then(([land, mine, theirs]) => {
      if (this.dead) { if (land) land.leave(); return; } this.land = land; this.people();
      for (const [side, map] of [[1, mine], [-1, theirs]]) if (map) for (const [row, col] of [[0.4, 1.3], [rows - 1, 2.4]]) { const g = new PlaneGeometry(0.86, 1.12, 8, 1); g.translate(0.4, 1.25, 0); const m = new Mesh(g, new MeshLambertMaterial({ map, transparent: true, alphaTest: 0.35, side: DoubleSide, color: '#9a948a' })); m.castShadow = true; s.add(m); this.trash.push(map, g); this.flags.push({ m, side, row, col, base: g.attributes.position.array.slice() }); }
    }).catch((e) => console.warn('battle', e.message)).then(async () => { this.scene.userData.built = false; if (!this.dead) await this.eye.prepare(this.scene, this.cam).catch(() => {}); this.ready = true; });
    owner = this; this.go = (now) => this.frame(now); requestAnimationFrame(this.go);
  }
  /** The ranks, and the ones who fight in front of them. */
  people() {
    const s = this.scene, crowd = (g, side, n) => { const im = new InstancedMesh(g, this.f[side].skin, n), k = new InstancedMesh(g, this.f[side].ink, n); k.instanceMatrix = im.instanceMatrix; im.castShadow = im.receiveShadow = true; im.frustumCulled = k.frustumCulled = false; k.renderOrder = -1; s.add(im, k); im.ink = k; return im; }, stand = (B) => { B.shR.quaternion.setFromEuler(new Euler(-0.2, 0, 0.25)); B.elR.quaternion.setFromEuler(new Euler(0, 0, 1.2)); B.shL.quaternion.setFromEuler(new Euler(0.15, 0, 0.3)); B.elL.quaternion.setFromEuler(new Euler(0, 0, 1)); B.haL.quaternion.setFromEuler(new Euler(0, 0, -1.3)); };
    const lift = (B) => { B.shR.quaternion.setFromEuler(new Euler(0, 0, 2.75)); B.elR.quaternion.setFromEuler(new Euler(0, 0, 0.12)); B.haR.quaternion.setFromEuler(new Euler(0, 0, -1.2)); B.chest.quaternion.setFromEuler(new Euler(0, 0, 0.08)); };
    this.im = { 1: crowd(statue('p', { pose: stand }), 1, 30), '-1': this.guests ? null : crowd(figure(this.foe), -1, 30) }; if (this.guests) { const G = this.guests, all = G.map((k) => crowd(figure(k), -1, 6)); this.im[-1] = { setMatrixAt: (i, m) => all[i % G.length].setMatrixAt(Math.floor(i / G.length), m), ink: {}, instanceMatrix: {}, dispose: () => all.forEach((q) => q.dispose()), all }; } this.up = crowd(statue('p', { tag: 'up', pose: lift }), 1, 30); this.boss = crowd(statue('n', { pose: stand }), 1, 1);
    const caps = (this.guests || [this.foe]).map(hat).filter(Boolean); let turn = 0; const wear = caps.length ? (t) => { const cap = caps[turn++ % caps.length]; if (t !== 'p') return []; const m = new Mesh(cap, this.f[-1].skin), k = new Mesh(cap, this.f[-1].ink); m.castShadow = true; m.add(k); return [['head', m]]; } : null, best = this.best = THEIRS[this.foe], spots = this.tall ? [[0, 0.1], [-0.35, -2.1], [0.6, -3.9]] : [[0, 0.5], [2.9, -0.9], [-2.9, -0.8]];
    this.duels = spots.map(([x, z], i) => { const d = new Duel(s, { a: MINE[i], b: best[i % best.length], mats: this.f, mess: this.mess, at: V(x, 0, z), wait: 0.2 + i * 0.35, gap: this.apart * 1.0, loud: i ? 0.35 : 1, fine: this.tall && !i, shards: rubble, wear }); d.home = V(x, 0, z); d.k = { 1: i, '-1': i }; return d; });
  }

  size() {
    const w = this.box.clientWidth, t = this.box.clientHeight; if (!w || !t) return false;
    if (w !== this.w || t !== this.th || this.lv !== this.eye.level || this.mine !== owner) { this.w = w; this.th = t; this.eye.level = Math.max(1, sharp.level); this.lv = this.eye.level; this.mine = owner; const p = sharp.ratio(1.6, w, t); this.r.setPixelRatio(p); this.r.setSize(w, t, false); this.eye.size(w, t); for (const k of [1, -1]) { this.f[k].res.value.set(w * p, t * p); this.f[k].px.value = clamp((t / 520) * p, this.tall ? 1.1 : 0.8, 3.4); } this.cam.aspect = w / t; this.cam.updateProjectionMatrix(); }
    return true;
  }
  later(s, f) { this.timers.push([this.t + s, f]); }
  loud(s) { this.loudTill = Math.max(this.loudTill, this.t + s); }
  spot(q) { return { z: -1.15 - (this.rows - 1 - q.row) * (this.tall ? 1.05 : 0.9), x: this.at * 0.9 - q.side * ((this.tall ? 1.35 : 1.5) + q.col * 0.86 + this.apart * 1.15) }; }
  dir(side) { return V(side, 0, 0); }

  /** One of the ranks breaks. */
  smash(q, push = 1) {
    if (!q.on || this.dead || q.x == null) return; q.on = false; const z = this.spot(q).z + q.dz, c = q.side > 0 ? 'w' : 'b', at = V(q.x, 0, z), d = V(-q.side, 0, rnd(-0.3, 0.5)); this.mess.dust.burst(at.clone().setY(0.35), d, 2, 0.2, 1.1); this.mess.grit[c].burst(at.clone().setY(0.7), d, 5, 2.6, 0.045); this.mess.say(['cut', 'crush', 'stab'][Math.floor(rnd(0, 3))], 0.24); this.later(0.07, () => this.mess.say('split', 0.24)); this.later(0.5, () => this.mess.say(Math.random() < 0.5 ? 'land' : 'bits', 0.22));
    if (rubble && this.broken.length < (this.eye.level > 1 ? 3 : 7)) { const p = puppet('p'); p.root.position.copy(at); p.root.rotation.y = q.side > 0 ? 0 : Math.PI; p.root.updateMatrixWorld(true); const s = new Shards(rubble.p, this.f[q.side], { least: 0.17 }); s.burst(p, d, push); this.scene.add(s.root); this.broken.push({ s, t: 0, life: 4.5 }); }
  }
  /** A tower comes down in big blocks. */
  topple(w) {
    if (!w.on || this.dead) return; w.on = false; w.m.visible = false; const at = w.m.position; if (rubble) for (const [dx, k] of [[0, w.k], [0.5, w.k * 0.72]]) { const p = puppet('r'); p.root.position.copy(at).multiplyScalar(1 / k).setX((at.x + dx) / k); p.root.updateMatrixWorld(true); const s = new Shards(rubble.r, this.f[-1]); s.root.scale.setScalar(k); s.burst(p, V(-0.4, 0, 0.7), 0.7); this.scene.add(s.root); this.broken.push({ s, t: 0, life: 7, slow: 1 / Math.sqrt(k) }); }
    this.mess.dust.burst(at.clone().setZ(at.z + 0.8).setY(0.4), V(0, 0.4, 0.6), 9, 0.9, 2.2); this.mess.grit.b.burst(at.clone().setY(w.k), V(-0.3, 0.3, 0.8), 24, 3, 0.09); this.kick.hit(V(0, -1, 0), 1.6); sfx('split', 0.9); sfx('burst', 0.7); this.later(0.45, () => sfx('land', 0.9)); this.later(0.75, () => sfx('land', 0.6)); this.later(1.0, () => sfx('bits', 0.5));
  }
  fall(side, n) { const live = this.units.filter((q) => q.side === side && q.on && !q.lead).sort((a, b) => a.col - b.col + rnd(-0.6, 0.6)); live.slice(0, Math.min(n, live.length - 2)).forEach((q, i) => this.later(0.05 + i * 0.13 + rnd(0, 0.06), () => this.smash(q))); }

  /** One of the best of them goes down, and the next one steps out of the ranks. */
  strike(d, side, slow = false) {
    if (d.won) return; const main = d === this.duels[0]; d.finish(side, { hit: () => { if (main && slow) { this.ramp = this.real; this.eye.stark = 1; this.eye.fringe = 1; this.sil = 0.034; } }, break: () => { this.floor.u.wet.value.set(d.where().x + side * 0.9, d.c.z, 1.5, 0.8); if (this.order !== 'broken') this.later(1.0, () => this.next(d, -side)); } });
  }
  next(d, side) { if (this.dead || this.order === 'broken' || !d.men[side].dead) return; const l = side > 0 ? MINE : this.best; d.k[side] += this.duels.length; d.enter(side, l[d.k[side] % l.length], 1.9); d.next = d.T + 1; }
  clash(side, line, n = 2) {
    this.line = line; if (!this.duels.length) return; this.loud(3.2); for (const q of this.units) if (q.side === side && q.on) q.lunge = 1 + rnd(0, 0.2) + q.col * 0.05; sfx('drum', 0.9); this.later(0.24, () => { this.mess.dust.burst(V(this.at * 0.9, 0.05, -1.6), V(0, 0.4, 0), 4, 0.35, 1.3); this.fall(-side, n); sfx('clang', 0.5); this.later(0.09, () => sfx('clunk', 0.5)); });
    const free = this.duels.filter((d) => !d.won); if (free.length) { this.strike(free[0], side); if (n > 2 && free[1]) this.later(0.35, () => this.strike(free[1], side)); }
  }
  /** It's over: the line breaks from the front to the back, and who's left runs. */
  rout(loser) {
    if (!this.ready) { this.later(0.2, () => this.rout(loser)); return; } this.loser = loser; this.order = 'broken'; if (loser < 0) vow('k', '').then((q) => { if (q && !this.dead) this.later(1.4, () => { if (!this.dead) q.say(); }); }); /* the king, when it's won */ this.line = -loser * 0.9; this.loud(8); for (const q of this.units) if (q.side !== loser) q.lunge = 1.2; sfx('drum', 1);
    this.duels.forEach((d, i) => { if (d.men[loser].dead) return; if (d.men[-loser].dead) { d.break(loser, V(-loser, 0, 0)); return; } d.won = 0; this.later(0.1 + i * 0.5, () => this.strike(d, -loser, true)); });
    const all = this.units.filter((q) => q.side === loser && q.on).sort((a, b) => a.col - b.col), n = Math.ceil(all.length * 0.62); all.forEach((q, i) => { if (i < n && !q.lead) this.later(0.9 + i * 0.1, () => this.smash(q, 1.25)); else this.later(1.1, () => { q.flee = 1; }); }); if (loser < 0) this.towers.forEach((w, i) => this.later(1.8 + i * 0.5, () => this.topple(w)));
    this.later(1.2, () => sfx('drum', 1)); this.later(1.5, () => sfx('drum', 1)); this.wonAt = this.t + 1.6;
  }
  advance() { this.order = 'march'; }
  meet() { this.apart = 0; this.order = 'hold'; }

  frame(now) {
    if (this.dead) return; requestAnimationFrame(this.go); if (owner !== this) { if (owner && !owner.dead) return; owner = this; this.box.prepend(this.cv); this.w = 0; }
    if (!this.box.isConnected) { if (this.was) this.stop(); return; } this.was = true; if (asleep()) { this.last = 0; return; } if (!due(now, this.last)) return;
    const ms = now - this.last, dt = this.last ? Math.min(0.06, ms / 1000) : 0.016; if (this.last && this.ready && this.t > 0.6) { if (sharp.note(ms)) this.w = 0; this.slowFrames = ms > 50 ? this.slowFrames + 1 : Math.max(0, this.slowFrames - 0.5); if (this.slowFrames > 24) { this.slowFrames = 0; if (this.duels.length > 1 && this.order !== 'broken') this.duels.pop().dispose(); } } this.last = now;
    if (!this.ready || !this.size()) return; for (let left = dt; left > 0.001; left -= 0.021) this.step(Math.min(left, 0.021)); this.draw(); // slower and it still lands its blows
  }
  step(real) {
    let k = 1; if (this.ramp) { const u = this.real - this.ramp; k = u < 0.5 ? 0.25 : u < 0.75 ? mix(0.25, 1, (u - 0.5) / 0.25) : 1; } this.real += real; const dt = real * k; this.t += dt; const T0 = this.t; for (const q of this.timers) if (!q[2] && q[0] <= T0) { q[2] = 1; q[1](); } if (this.timers.length > 40) this.timers = this.timers.filter((q) => !q[2]);
    this.at += (this.line - this.at) * Math.min(1, dt * 1.8); this.sil -= real; if (this.sil < 0) this.eye.stark = 0; this.eye.fringe = Math.max(0, this.eye.fringe - real * 3.4);
    if (this.order === 'march') { this.apart = Math.max(0, this.apart - dt * 0.24); const b = Math.floor(this.t / 0.5); if (b !== this.beat && this.apart > 0.03) { this.beat = b; sfx('drum', b % 4 ? 0.55 : 1); this.kick.hit(V(0, -1, 0), b % 4 ? 0.2 : 0.6); for (let i = 0; i < 3; i++) { const q = this.units[Math.floor(rnd(0, this.units.length))]; if (q.x != null) this.mess.dust.puff(V(q.x, 0.05, this.spot(q).z), V(0, 0.2, 0), 0.22, 0.9); } } }
    const near = this.apart > 0.04; for (const d of this.duels) { d.c.x = d.home.x * 1 + this.at * 0.9; d.c.z = d.home.z; d.spread = this.apart * 1.0; d.calm = near || (this.order === 'broken'); d.favour = Math.abs(this.line) > 0.15 && this.tall ? Math.sign(this.line) : 0; d.step(dt); }
    if (this.f) for (const s of [1, -1]) this.f[s].u.time.value = this.t; this.sky.material.uniforms.t.value += dt;
    const m = new Matrix4(), q0 = new Quaternion(), e = new Euler(), one = V(1, 1, 1), cheer = this.order === 'broken' && this.loser < 0 && this.t > this.wonAt;
    if (this.im) { for (const q of this.units) {
      if (!q.on) { if (!q.lead) { m.makeScale(0, 0, 0); this.im[q.side].setMatrixAt(q.slot, m); if (q.side > 0) this.up.setMatrixAt(q.slot, m); } else this.boss.setMatrixAt(0, m.makeScale(0, 0, 0)); continue; } if (q.lunge > 0) q.lunge -= dt * 1.5; const { x, z } = this.spot(q); let want = x + (q.lunge > 0 ? q.side * 0.6 * Math.sin(Math.min(1, q.lunge) * Math.PI) : 0); if (q.flee) want = -q.side * 11; else if (this.order === 'broken' && q.side !== this.loser) want += q.side * 0.7;
      if (q.x == null) q.x = want; const max = (q.flee ? 2.6 : q.lunge > 0 ? 3.4 : 1.6) * q.pace, v = clamp((want - q.x) * 5, -max, max); q.x += v * dt; const go = q.go = mix(q.go || 0, clamp(Math.abs(v) / 0.7), Math.min(1, dt * 8)); q.ph += dt * (q.flee || q.lunge > 0 ? 3.2 : 2) * (0.15 + go * 0.85); if (this.order === 'march' && near) q.ph = this.t * 2 + (q.dz + 0.06) * 0.8;
      const h = Math.abs(Math.sin(q.ph * Math.PI)); q.y = h * 0.12 * go + (cheer && q.side > 0 ? 0.12 * Math.abs(Math.sin(this.t * 5 + q.ph * 7)) : 0); const face = (q.side > 0 ? 0 : Math.PI) + (q.flee ? Math.PI : 0) + q.turn, lean = -(q.lunge > 0 ? 0.26 * Math.sin(Math.min(1, q.lunge) * Math.PI) : 0.05 * go) + Math.sin(q.ph * TAU) * 0.05 * go + Math.sin(this.t * 1.8 + q.slot) * 0.012;
      e.set(Math.sin(q.ph * Math.PI) * 0.05 * go, face, lean, 'YXZ'); m.compose(V(q.x, q.y, z + q.dz), q0.setFromEuler(e), one); if (q.lead) this.boss.setMatrixAt(0, m); else { const hi = q.side > 0 && cheer; if (q.side > 0) { this.up.setMatrixAt(q.slot, hi ? m : new Matrix4().makeScale(0, 0, 0)); if (hi) m.makeScale(0, 0, 0); } this.im[q.side].setMatrixAt(q.slot, m); }
    } for (const s of [1, -1]) { this.im[s].count = this.im[s].ink.count = this.units.filter((q) => q.side === s && !q.lead).length; this.im[s].instanceMatrix.needsUpdate = true; if (this.im[s].all) { const n = this.im[s].count, G = this.im[s].all.length; this.im[s].all.forEach((q, i) => { q.count = q.ink.count = Math.max(0, Math.ceil((n - i) / G)); q.instanceMatrix.needsUpdate = true; }); } } this.up.count = this.up.ink.count = this.im[1].count; this.up.instanceMatrix.needsUpdate = this.boss.instanceMatrix.needsUpdate = true; }
    for (const f of this.flags) { f.m.visible = this.units.some((q) => q.on && q.side === f.side && !q.lead && !q.flee); const { x, z } = this.spot(f); f.x = f.x === undefined ? x : f.x + clamp((x - f.x) * 4, -1.8, 1.8) * dt; f.m.position.set(f.x, 0.75 + Math.abs(Math.sin(this.t * TAU)) * (this.order === 'march' && near ? 0.04 : 0), z - 0.4); const p = f.m.geometry.attributes.position; for (let i = 0; i < p.count; i++) { const u = f.base[i * 3]; p.setZ(i, Math.sin(this.t * 4.2 + u * 6 + f.row) * 0.1 * u); } p.needsUpdate = true; }
    this.broken = this.broken.filter((q) => { q.t += dt; q.s.step(dt * (q.slow || 1)); if (q.t > q.life - 1.2) q.s.sink((q.t - q.life + 1.2) / 0.9); if (q.t < q.life) return true; this.scene.remove(q.s.root); q.s.dispose(); return false; });
    this.view(dt, real); if (this.land) this.land.step(dt, this.w, this.th); this.mess.step(dt, this.cam);
  }
  view(dt, real) {
    const c = this.cam, w = c.aspect, a = this.apart, D = this.duels[0], end = this.won = mix(this.won || 0, this.order === 'broken' ? 1 : 0, Math.min(1, real * 1.6)); let mid = V(this.at * 0.9, 0, 0); if (D) { const p = D.men[1].dead ? null : D.men[1].w.root.position, q = D.men[-1].dead ? null : D.men[-1].w.root.position; if (p && q) mid = p.clone().lerp(q, 0.5); else mid = (p || q || mid).clone().lerp(V(this.at * 0.9, 0, 0), 0.5); } this.look = this.look ? this.look.lerp(mid, Math.min(1, real * 3)) : mid; const x = this.look.x, drift = Math.sin(this.t * 0.16); let E, L, fov, roll = 0;
    if (this.tall) { const back = (wide, tall, f) => { const t = Math.tan((f * Math.PI) / 360); return Math.max(wide / 2 / (t * w), tall / 2 / t); }; fov = 38; const b = back(2.62 + a * 1.9, 2.75, fov) * (1 - 0.06 * end), ang = 0.24 + 0.07 * drift - 0.1 * end; E = V(x - Math.sin(ang) * b, 0.86 - 0.3 * end + a * 0.9, Math.cos(ang) * b + 0.1); L = V(x + 0.02, 0.98 + 0.12 * Math.max(0, 1 - w) - a * 0.25, -0.15); roll = 3.5 * end; }
    else { fov = 21; const b = 6.9; E = V(x * 0.8 - 1.5 + 0.3 * drift, 1.5, b); L = V(x * 0.8, 0.93, 0); }
    const dist = E.distanceTo(L); c.position.copy(E); c.up.set(0, 1, 0); c.lookAt(L); if (roll) c.rotateZ((roll * Math.PI) / 180); c.fov = fov * this.kick.apply(c, real, dist, this.th || 500); c.updateProjectionMatrix(); c.updateMatrixWorld(); this.scene.fog.near = dist + 0.6; this.scene.fog.far = dist + (this.land ? 26 : this.tall ? 10 : 11); this.eye.focus = dist; this.eye.open = this.tall ? (this.land ? 0.3 : 0.8) : 0;
  }
  draw() { if (owner !== this) return; this.eye.draw(this.scene, this.cam); this.drawn = true; }
  stop() { if (this.dead) return; this.dead = true; if (this.land) this.land.leave(); if (owner === this) { owner = null; this.cv.remove(); } this.lamps.key.shadow.map?.dispose(); this.trash.forEach((x) => x.dispose()); for (const d of this.duels) d.dispose(); for (const q of this.broken) q.s.dispose(); this.mess.dispose(); for (const k of [1, -1]) { if (this.im) this.im[k].dispose(); this.f[k].dispose(); } if (this.up) { this.up.dispose(); this.boss.dispose(); } this.floor.geometry.dispose(); this.floor.material.dispose(); sweep(this.scene); }
}
export const lands = Object.keys(LANDS);

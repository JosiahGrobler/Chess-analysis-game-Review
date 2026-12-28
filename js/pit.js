// The arena: watch every finisher and any fight you like, wind it back, slow it down, walk round it.
import { Scene, PerspectiveCamera, InstancedMesh, Vector3, Quaternion, Matrix4, Euler, Fog, NoToneMapping, SRGBColorSpace, PCFShadowMap } from '../vendor/three.js';
import { flesh, statue, quarry, BUILD } from './warriors.js';
import { board, lamps, mist, sweep, beat, stride, Kick, Eye, seed } from './arena.js';
import { shardsOf } from './breakage.js';
import { Duel, Mess } from './duel.js';
import { Film, WAYS, loadWay } from './finisher.js';
import { stage } from './mate3d.js';
import { h } from './util.js';
import { icon } from './icons.js';
import { sfx, readyFight } from './sfx.js';
import { play } from './sound.js';

const V = (x = 0, y = 0, z = 0) => new Vector3(x, y, z), clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v)), mix = (a, b, u) => a + (b - a) * u, UP = V(0, 1, 0), H = 1 / 60, SQ = 1.2;
let eyes = null, eyeOf = null;

/** One fight to the end between two pieces, filmed: a few passages, and then one of them breaks. The same number gives the same fight. */
export class Skirmish {
  constructor(r, { a, b, n = 1, win = 1, light, dark, shards, shake = true }) {
    this.r = r; this.p = { a, b, n, win, light, dark, shards }; this.shakeOn = shake; this.quiet = false; r.toneMapping = NoToneMapping; r.localClippingEnabled = true; r.outputColorSpace = SRGBColorSpace; r.shadowMap.enabled = true; r.shadowMap.type = PCFShadowMap; if (eyeOf !== r) { eyes = new Eye(r); eyeOf = r; } this.eye = eyes; this.start();
  }
  start() {
    const { a, b, n, light, dark, shards } = this.p; seed(4421 + n * 7919); const s = this.scene = new Scene(); s.fog = new Fog('#33373d', 8, 22); this.sky = mist(); this.lamps = lamps({ reach: 4.4, map: 1536 }); this.floor = board({ light, dark, sq: SQ }); this.cam = new PerspectiveCamera(34, 1, 0.1, 90); s.add(this.sky, this.lamps, this.floor);
    this.real = this.film = 0; this.over = 0; this.ramp = null; this.sil = 0; this.waitT = 0; this.endAt = 0; this.orbit = this.orbit || 0; this.kick = new Kick(); this.f = { 1: flesh('w'), '-1': flesh('b') }; this.mess = new Mess(s, { say: (q, k) => { if (!this.quiet) sfx(q, k); }, kick: this.kick }); this.duel = new Duel(s, { a, b, mats: this.f, mess: this.mess, at: V(0, 0, 0), gap: 1.5, wait: 0.9, shards, loud: 1, circle: true });
    this.crowd(); this.cuts = 0; this.shotT = 0; this.shot = 0; this.side = 1; this.lookAt = V(0, 0.95, 0); this.wide = 3.3; this.fresh = true; this.tick(0, 0);
  }
  /** Both armies look on. */
  crowd() {
    this.ranks = []; const pose = (B) => { B.shR.quaternion.setFromEuler(new Euler(-0.2, 0, 0.25)); B.elR.quaternion.setFromEuler(new Euler(0, 0, 1.2)); B.shL.quaternion.setFromEuler(new Euler(0.15, 0, 0.3)); B.elL.quaternion.setFromEuler(new Euler(0, 0, 1)); B.haL.quaternion.setFromEuler(new Euler(0, 0, -1.3)); }, up = (B) => { B.shR.quaternion.setFromEuler(new Euler(0, 0, 2.75)); B.elR.quaternion.setFromEuler(new Euler(0, 0, 0.12)); B.haR.quaternion.setFromEuler(new Euler(0, 0, -1.2)); B.chest.quaternion.setFromEuler(new Euler(0, 0, 0.08)); };
    const list = [['p', -3, -3], ['p', -4.2, -2.6], ['r', -4, -4.3], ['n', -2.4, -4.6], ['p', -3.9, 2.7], ['p', 3, -3], ['p', 4.2, -2.6], ['b', 4, -4.3], ['q', 2.4, -4.7], ['p', 3.9, 2.7]]; for (const c of [1, -1]) for (const t of 'prnbq') { const men = list.filter(([k, x]) => k === t && Math.sign(x) === -c); if (!men.length) continue; const pair = [['', pose], ['up', up]].map(([tag, q]) => { const m = new InstancedMesh(statue(t, { tag, pose: q }), this.f[c].skin, men.length), k = new InstancedMesh(m.geometry, this.f[c].ink, men.length); k.instanceMatrix = m.instanceMatrix; m.castShadow = m.receiveShadow = true; m.frustumCulled = k.frustumCulled = false; k.renderOrder = -1; this.scene.add(m, k); return m; }); this.ranks.push({ c, pair, men: men.map(([, x, z]) => ({ x, z, yaw: Math.atan2(z, -x) })) }); }
  }
  size(w, t) { this.w = w; this.t = t; this.cam.aspect = w / t; this.cam.updateProjectionMatrix(); const p = Math.min(this.eye.level > 1 ? 1 : 1.75, window.devicePixelRatio || 1); this.r.setPixelRatio(p); this.r.setSize(w, t, false); this.eye.size(w, t); for (const f of [this.f[1], this.f[-1]]) { f.res.value.set(w * p, t * p); f.px.value = clamp((t / 520) * p, 1.1, 3.6); } }
  step(real) { let k = 1; if (this.ramp) { const u = this.film ? this.real - this.ramp : 0; k = u < 0.55 ? 0.25 : u < 0.8 ? mix(0.25, 1, (u - 0.55) / 0.25) : 1; } this.real += real; this.tick(real * k, real); }
  tick(dt, real) {
    this.film += dt; const D = this.duel, T = this.film; D.step(dt); if (T > 6.2 && !D.won && !this.endAt && D.next < Infinity) { this.endAt = T; D.calm = true; D.at(0.35, () => D.finish(this.p.win, { hit: () => { this.ramp = this.real; this.eye.stark = 1; this.eye.fringe = 1; this.sil = 0.034; if (!this.quiet && navigator.vibrate) { try { navigator.vibrate([30, 40, 80]); } catch { /* not allowed */ } } }, break: () => { this.brokeAt = this.film; this.waitT = this.film + 2.6; } })); }
    if (D.won && this.brokeAt === undefined && !this.finalCut) { this.finalCut = true; this.cut(3); } for (const c of [1, -1]) this.f[c].u.time.value = T; this.sky.material.uniforms.t.value += dt;
    this.sil -= real; if (this.sil < 0) this.eye.stark = 0; this.eye.fringe = Math.max(0, this.eye.fringe - real * 3.4); this.view(dt, real); this.watchers(T); this.mess.step(dt, this.cam);
  }
  watchers(T) { const m = new Matrix4(), q = new Quaternion(), e = new Euler(), one = V(1, 1, 1), t = this.brokeAt === undefined ? -1 : T - this.brokeAt; for (const R of this.ranks) { const won = R.c === this.p.win, up = won && t > 0.6 ? 1 : 0; const E = this.cam.position, L = this.lookAt, lx = L.x - E.x, lz = L.z - E.z, far = Math.hypot(lx, lz) || 1; R.men.forEach((p, i) => { const px = p.x - E.x, pz = p.z - E.z, on = (px * lx + pz * lz) / far, off = Math.abs(px * lz - pz * lx) / far; const hide = on > -0.8 && on < far - 0.4 && off < 1.2 + on * 0.42 ? 1 : 0; p.sunk = this.film < 0.1 || (hide && this.film - this.shotT < 0.08) ? hide : (p.sunk || 0) + clamp(hide - (p.sunk || 0), -0.03, 0.09); let lean = Math.sin(T * 2 + p.x * 3) * 0.01; if (!won && t > 0) lean += 0.2 * Math.min(1, t / 0.12) * Math.exp(-t); e.set(0, p.yaw, lean, 'YXZ'); const y = up ? 0.09 * Math.abs(Math.sin((t - 0.6) * 5 + i)) * Math.exp(-(t - 0.6)) : 0; for (const j of [0, 1]) { if (j === up) m.compose(V(p.x, y - p.sunk * 2.7, p.z), q.setFromEuler(e), one); else m.makeScale(0, 0, 0); R.pair[j].setMatrixAt(i, m); } }); R.pair.forEach((x) => { x.instanceMatrix.needsUpdate = true; }); } }
  cut(n) { this.shot = n; this.shotT = this.film; this.fresh = true; }
  back(wide, tall, fov) { const t = Math.tan((fov * Math.PI) / 360); return Math.max(wide / 2 / (t * this.cam.aspect), tall / 2 / t); }
  view(dt, real) {
    const D = this.duel, c = this.cam, T = this.film, u = T - this.shotT; if (!D.won && u > 2.4 && D.next < Infinity && T > 0.5) this.cut((this.shot + 1) % 3); const A = D.men[1], B = D.men[-1], wp = A.w.root.position, wl = B.w.root.position, mid = wp.clone().lerp(wl, 0.5), wide = 3.0 + Math.max(0, wp.distanceTo(wl) - 1.75) * 1.05, x = D.axis(), s = V(-x.z, 0, x.x), top = Math.max(BUILD[A.type].top, BUILD[B.type].top); this.lookAt.lerp(mid.setY(top * 0.46), this.fresh ? 1 : Math.min(1, real * 8)); this.wide = this.fresh ? wide : mix(this.wide, wide, Math.min(1, real * 6)); this.fresh = false; const L = this.lookAt.clone(); let fov = 36, roll = 0, eye;
    if (this.shot === 0) { const b = this.back(this.wide, top + 0.9, 36) * (1 - 0.03 * Math.min(u, 3)); eye = L.clone().addScaledVector(s, b).addScaledVector(x, -b * 0.18).setY(1.25); } else if (this.shot === 1) { fov = 42; const b = this.back(this.wide, top + 0.9, 42); eye = L.clone().addScaledVector(s, b * 0.72).addScaledVector(x, -b * 0.66).setY(0.4); roll = 4; L.y += 0.08; } else if (this.shot === 2) { fov = 38; const b = this.back(this.wide + 0.1, top + 0.9, 38); eye = L.clone().addScaledVector(s, b * 0.8).addScaledVector(x, b * 0.55).setY(1.9); L.y -= 0.12; }
    else { fov = 36; const b = this.back(this.wide + (this.brokeAt === undefined ? 0 : 0.9 * clamp((T - this.brokeAt) / 0.8)), top + 0.9, 36), a = -0.3 + 0.1 * u; if (this.brokeAt !== undefined) L.y += 0.12; eye = L.clone().addScaledVector(s, Math.cos(a) * b).addScaledVector(x, Math.sin(a) * b * this.p.win).setY(this.brokeAt === undefined ? 0.8 : Math.min(2, 0.8 + (T - this.brokeAt) * 0.7)); roll = 8 * clamp(1 - (T - this.shotT) / 1.6); if (this.brokeAt !== undefined) L.y -= 0.25 * clamp((T - this.brokeAt) / 0.8); }
    if (this.orbit) eye.sub(L).applyAxisAngle(UP, this.orbit).add(L); c.position.copy(eye); c.up.copy(UP); c.lookAt(L); if (roll) c.rotateZ((roll * Math.PI) / 180); const dist = eye.distanceTo(L), f = this.shakeOn ? this.kick.apply(c, real, dist, this.t || 700) : 1; c.fov = fov * f; c.position.y = Math.max(0.12, c.position.y); this.scene.fog.near = dist + 0.8; this.scene.fog.far = dist + 10; c.updateProjectionMatrix(); c.updateMatrixWorld(); this.eye.focus = dist; this.eye.open = 0.75;
  }
  draw() { this.eye.draw(this.scene, this.cam); }
  watch(ms) { Film.prototype.watch.call(this, ms); }
  seek(t) { const q = this.quiet; this.quiet = true; if (t < this.real) { this.clean(); this.eye.stark = this.eye.fringe = 0; this.brokeAt = this.finalCut = undefined; this.start(); this.size(this.w, this.t); } while (this.real < t - 1e-6) this.step(H); this.quiet = q; }
  clean() { this.duel.dispose(); this.mess.dispose(); for (const R of this.ranks) for (const m of R.pair) m.dispose(); for (const k of [1, -1]) this.f[k].dispose(); this.lamps.key.shadow.map?.dispose(); this.floor.geometry.dispose(); this.floor.material.dispose(); sweep(this.scene); }
  end() { this.clean(); seed(0); }
}

const NAMES = { p: 'Pawn', n: 'Knight', b: 'Bishop', r: 'Rook', q: 'Queen', k: 'King' }, SPEEDS = [0.25, 0.5, 1];
// a real mate for each, so that the armies stand where they'd stand
const KING = { x: 4, y: 1 }, FROM = { q: { x: 4, y: 4 }, r: { x: 1, y: 1 }, b: { x: 1, y: 4 }, n: { x: 3, y: 3 }, p: { x: 3, y: 2 } };
const LOOKERS = [['p', 'x', 0, 1], ['p', 'x', 1, 0], ['p', 'x', 6, 1], ['r', 'x', 7, 0], ['n', 'x', 6, 0], ['b', 'x', 2, 0], ['p', 'o', 0, 6], ['p', 'o', 2, 6], ['p', 'o', 5, 6], ['p', 'o', 7, 6], ['r', 'o', 0, 7], ['b', 'o', 5, 7], ['n', 'o', 1, 7], ['k', 'o', 6, 7]];

/** The whole screen. */
export function openArena({ onClose = () => {} } = {}) {
  document.querySelector('.pit')?.remove(); const r = stage(), cv = r.domElement, css = getComputedStyle(document.documentElement), light = css.getPropertyValue('--light-sq').trim() || '#e9e3cf', dark = css.getPropertyValue('--dark-sq').trim() || '#6e8b6b';
  const S = { tab: 'fin', type: 'q', way: 'q1', color: 'w', a: 'q', b: 'r', n: 1, win: 1, speed: 1, on: true, shake: true, orbit: 0 }; let F = null, alive = true, raf = 0, last = 0, rest = 0, total = 6, load = 0, held = false;
  const pic = h('div', { class: 'pit-pic' }, cv), note = h('p', { class: 'pit-note', attrs: { 'aria-live': 'polite' } }), bar = h('input', { class: 'pit-bar', attrs: { type: 'range', min: '0', max: '1000', value: '0', step: '1', 'aria-label': 'Where in the film' } }), clock = h('span', { class: 'pit-clock', text: '0.0 s' });
  const tap = (text, fn, cls = '') => h('button', { class: `pit-btn ${cls}`, attrs: { type: 'button' }, text, on: { click: fn } });
  const go = h('button', { class: 'pit-round', attrs: { type: 'button' }, on: { click: () => { if (F && F.real >= total - 0.02) again(); else set({ on: !S.on }); } } }), slow = h('div', { class: 'pit-row', attrs: { role: 'group', 'aria-label': 'Speed' } }), menu = h('div', { class: 'pit-menu' }), tabs = h('div', { class: 'pit-tabs', attrs: { role: 'group', 'aria-label': 'What to watch' } });
  const el = h('div', { class: 'pit', attrs: { role: 'dialog', 'aria-modal': 'true', 'aria-label': 'The arena' } }, pic, note, h('button', { class: 'pz-round pit-close', attrs: { type: 'button', 'aria-label': 'Close the arena' }, on: { click: () => close() } }, icon('cross')),
    h('div', { class: 'pit-panel' }, h('div', { class: 'pit-time' }, go, bar, clock), h('div', { class: 'pit-line' }, slow, tap('From the start', () => again(), 'again')), tabs, menu));
  cv.className = 'mate-pic'; cv.setAttribute('aria-hidden', 'true'); document.body.append(el); document.body.classList.add('has-mate');
  function set(o) { Object.assign(S, o); if (F) { F.orbit = S.orbit; F.shakeOn = S.shake; } panel(); }
  const chip = (text, on, fn, cls = '') => h('button', { class: `pit-chip${on ? ' on' : ''} ${cls}`, attrs: { type: 'button', 'aria-pressed': String(!!on) }, text, on: { click: () => { play('hop'); fn(); } } }), row = (label, ...kids) => h('div', { class: 'pit-pick' }, h('span', { class: 'pit-label', text: label }), h('div', { class: 'pit-chips' }, ...kids));
  function panel() {
    go.replaceChildren(h('span', { class: S.on ? 'pit-pause' : 'pit-play' })); go.setAttribute('aria-label', S.on ? 'Pause' : 'Play'); slow.replaceChildren(...SPEEDS.map((k) => chip(k === 1 ? 'Full speed' : k === 0.5 ? 'Half' : 'Quarter', S.speed === k, () => set({ speed: k }))));
    tabs.replaceChildren(chip('King finishers', S.tab === 'fin', () => { set({ tab: 'fin' }); start(); }), chip('Skirmish', S.tab === 'duel', () => { set({ tab: 'duel' }); start(); }));
    const extra = h('div', { class: 'pit-line' }, chip('Camera shake', S.shake, () => set({ shake: !S.shake })), S.orbit ? chip('Camera back', false, () => set({ orbit: 0 })) : h('span', { class: 'pit-hint', text: 'Drag the picture to walk round it' }));
    if (S.tab === 'fin') { const ways = Object.entries(WAYS).filter(([k]) => k[0] === S.type); menu.replaceChildren(row('Mate by', ...['q', 'r', 'b', 'n', 'p', 'x'].map((t) => chip(t === 'x' ? 'Rare' : NAMES[t], S.type === t, () => { set({ type: t, way: `${t}1` }); start(); }))), ways.length > 1 ? row('Finisher', ...ways.map(([k, w]) => chip(w.name, S.way === k, () => { set({ way: k }); start(); }))) : null, row('Attacker', chip('White', S.color === 'w', () => { set({ color: 'w' }); start(); }), chip('Black', S.color === 'b', () => { set({ color: 'b' }); start(); })), extra); }
    else { const side = (k, label) => row(label, ...['p', 'n', 'b', 'r', 'q', 'k'].map((t) => chip(NAMES[t], S[k] === t, () => { set({ [k]: t }); start(); }))); menu.replaceChildren(side('a', 'White'), side('b', 'Black'), h('div', { class: 'pit-line' }, tap('New skirmish', () => { set({ n: S.n + 1, win: Math.random() < 0.5 ? 1 : -1 }); start(); }, 'gold')), extra); }
  }
  async function start() {
    readyFight();
    const id = ++load; note.textContent = ''; const slowly = setTimeout(() => { if (id === load) note.textContent = 'Getting the stone ready'; }, 400); let make;
    try {
      if (S.tab === 'fin') { const [, cut] = await loadWay(S.way); make = () => { const t = S.type === 'x' ? 'q' : S.type, foe = S.color === 'w' ? 'b' : 'w', up = (q) => (S.color === 'w' ? q : { ...q, y: 7 - q.y }), pieces = LOOKERS.map(([type, s, x, y]) => ({ type, color: s === 'x' ? foe : S.color, x, y })).filter((q) => q.x !== FROM[t].x || q.y !== FROM[t].y).map(up); const w = Math.min(pic.clientWidth, 520) - 24; return new Film(r, { type: t, king: { ...up(KING), color: foe, type: 'k' }, from: { ...up(FROM[t]), color: S.color, type: t }, pieces, light, dark, rect: { left: (pic.clientWidth - w) / 2, top: Math.max(8, (pic.clientHeight - w) / 2), width: w, height: w }, shake: S.shake, buzz: true }, S.way, cut); }; }
      else { const [, a, b] = await Promise.all([quarry(), shardsOf(S.a), shardsOf(S.b)]); make = () => new Skirmish(r, { a: S.a, b: S.b, n: S.n, win: S.win, light, dark, shards: { [S.a]: a, [S.b]: b }, shake: S.shake }); }
    } catch { clearTimeout(slowly); if (id === load && alive) note.textContent = 'Could not load this one. Check your connection and try again.'; return; }
    clearTimeout(slowly); if (id !== load || !alive) return; note.textContent = ''; if (F) F.end(); F = make(); F.orbit = S.orbit; F.size(pic.clientWidth, pic.clientHeight); total = S.tab === 'fin' ? 6 : 12; S.on = true; last = 0; rest = 0; F.draw(); panel(); show();
  }
  function again() { if (!F) return; F.seek(0); F.seek(0.001); S.on = true; last = 0; F.draw(); panel(); show(); }
  function show() { if (!F) return; if (F.waitT && F.film < F.waitT) total = Math.max(F.real + 0.1, F.real + (F.waitT - F.film) + 0.6); bar.value = String(Math.round((F.real / total) * 1000)); clock.textContent = `${F.real.toFixed(1)} s`; }
  const tick = (t) => { if (!alive) return; raf = requestAnimationFrame(tick); if (!F || document.hidden) { last = 0; return; } if (!S.on || held) { last = 0; if (!still(F)) F.draw(); return; } const dt = last ? Math.min(0.1, (t - last) / 1000) : H; if (last) { F.watch(t - last); beat(t - last); } last = t; rest += dt * S.speed; let n = 0; const one = stride() * Math.max(0.25, Math.min(1, S.speed)); while (rest >= one * 0.75 && n++ < 6) { F.step(one); rest -= one; } if (n) { F.draw(); show(); } if (F.waitT && F.real >= total) set({ on: false }); };
  // nothing changed since the last picture? then don't draw it again
  let seen = ''; const still = (f) => { const k = `${f.real}|${S.orbit}|${S.shake}`; if (k === seen) return true; seen = k; f.quiet = true; f.view(0, 0); f.quiet = false; return false; };
  let want = null; const wind = () => { if (want === null || !F) return; const t = want; want = null; F.seek(t); F.draw(); clock.textContent = `${F.real.toFixed(1)} s`; }; bar.addEventListener('input', () => { held = true; const first = want === null; want = (Number(bar.value) / 1000) * total; if (first) requestAnimationFrame(wind); }); bar.addEventListener('change', () => { held = false; S.on = false; panel(); });
  let from = null; pic.addEventListener('pointerdown', (e) => { from = [e.clientX, S.orbit]; pic.setPointerCapture(e.pointerId); }); pic.addEventListener('pointermove', (e) => { if (!from) return; S.orbit = from[1] - (e.clientX - from[0]) * 0.009; if (F) F.orbit = S.orbit; }); const up = () => { if (from) { from = null; panel(); } }; pic.addEventListener('pointerup', up); pic.addEventListener('pointercancel', up);
  const size = () => { if (F) { F.size(pic.clientWidth, pic.clientHeight); F.draw(); } }, keys = (e) => { if (e.key === 'Escape') close(); }, gone = () => close(); window.addEventListener('resize', size); document.addEventListener('keydown', keys); window.addEventListener('hashchange', gone); window.addEventListener('popstate', gone);
  function close() { if (!alive) return; alive = false; load++; cancelAnimationFrame(raf); if (F) F.end(); window.removeEventListener('resize', size); document.removeEventListener('keydown', keys); window.removeEventListener('hashchange', gone); window.removeEventListener('popstate', gone); document.body.classList.remove('has-mate'); el.remove(); onClose(); }
  panel(); start(); raf = requestAnimationFrame(tick); el.querySelector('.pit-close').focus({ preventScroll: true }); return { el, close, get F() { return F; }, S };
}


// The game side of Puzzles: the road map on the tab, Viktor's reactions, the piece that flies onto the
// road, streaks and celebrations. Chess logic stays in trainui.js; this file only draws and animates.
import { h } from './util.js';
import { icon } from './icons.js';
import { play } from './sound.js';
import { Guide, portraitSvg } from './viktor.js';
import { PER_WORLD, worldAt, worldSvg, stripSvg, stripSlot, stripFirst, standAt, loosePiece, MARKER, progressOf, worldQuality, roadOf } from './road.js';

const calm = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const pick = (a) => a[Math.floor(Math.random() * a.length)];
const wait = (ms) => new Promise((r) => setTimeout(r, ms));
const plural = (n, w) => `${n} ${w}${n === 1 ? '' : 's'}`;
/** Markup from our own drawing code (constants and numbers only, never user text). */
function art(markup, cls) { const d = h('div', { class: cls }); d.innerHTML = markup; return d; }

export const jigIcon = (clean = true) => art(loosePiece(clean), 'jig-icon');
const flame = () => art('<svg viewBox="0 0 24 24"><path d="M12.5 2.5C13.3 6.7 7.2 8.8 7.2 14.6C7.2 18 9.5 20.5 12.3 20.5C15.1 20.5 17.3 18.3 17.3 15.4C17.3 13.3 16.3 11.8 15.3 10.5C15 12 14.3 12.7 13.4 13.2C14 9.2 13.3 5.2 12.5 2.5Z" fill="currentColor"/></svg>', 'hud-ic');

// ---------- the road map on the Puzzles tab ----------

export function roadMap(stats, { onPlay }) {
  const pr = progressOf(stats);
  const road = roadOf(stats);
  let view = pr.world;
    const el = h('section', { class: 'road-map', attrs: { 'aria-label': 'Your puzzle road' } });
  const pic = h('div', { class: 'road-pic' });
  const hud = h('div', { class: 'road-hud' },
    h('span', { class: 'hud-chip', attrs: { title: 'Puzzle rating' } }, h('b', { text: stats.games ? String(stats.rating) : 'New' }), h('small', { text: 'rating' })),
    h('span', { class: 'hud-chip', attrs: { title: 'Solved in a row, first try' } }, h('b', { text: String(stats.streak || 0) }), h('small', { text: 'streak' })),
    h('span', { class: 'hud-chip', attrs: { title: 'Puzzle pieces on your road' } }, h('b', { class: 'road-total', text: String(pr.total) }), h('small', { text: pr.total === 1 ? 'piece' : 'pieces' })));
  const chapter = h('span', { class: 'road-chapter' });
  const name = h('strong', { class: 'road-name' });
  const sub = h('span', { class: 'road-sub' });
  const arrow = (ic, label, d) => h('button', { class: 'road-arrow', attrs: { type: 'button', 'aria-label': label }, on: { click: () => { play('hop'); view += d; show(); } } }, icon(ic));
  const prev = arrow('prev', 'Previous world', -1), next = arrow('next', 'Next world', 1);
  const foot = h('div', { class: 'road-foot' }, prev, h('div', { class: 'road-title' }, chapter, name, sub), next);
  const go = h('button', { class: 'play-btn', attrs: { type: 'button', 'data-tile': 'random' }, on: { click: () => onPlay() } }, h('span', { text: 'Play' }));
  el.append(pic, hud, foot, h('div', { class: 'play-row' }, go));

  function place(box, n, hop) {
    const s = standAt(n);
    Object.assign(box.style, { left: `${s.left}%`, top: `${s.top}%`, width: `${s.w}%` });
    if (hop) { box.classList.remove('hop'); void box.offsetWidth; box.classList.add('hop'); }
  }
  function show(quality = null) {
    const W = worldAt(view);
    const q = quality != null ? quality : worldQuality(stats, view);
    const locked = view > pr.world;
    el.style.setProperty('--g', W.ground[3]);
    el.classList.toggle('locked', locked);
    el.dataset.world = W.id;
    pic.innerHTML = worldSvg(view, q, { locked }); // drawing code output, no user data
    chapter.textContent = `Chapter ${view + 1}`;
    name.textContent = W.name;
    const left = PER_WORLD - q.length;
    sub.textContent = locked ? `Finish ${worldAt(view - 1).name} to unlock` : left ? `${plural(left, 'piece')} to the fortress` : 'Road complete';
    prev.disabled = view === 0;
    next.disabled = view >= pr.world + 1;
    if (locked) { pic.append(art('<svg viewBox="0 0 60 70"><path d="M18 32V21a12 12 0 0124 0v11" fill="none" stroke="#d1ab67" stroke-width="5"/><rect x="9" y="31" width="42" height="33" rx="4" fill="#d1ab67"/><path d="M30 43v10" stroke="#14171c" stroke-width="5" stroke-linecap="round"/></svg>', 'map-lock')); return; }
    const box = art(MARKER, 'map-marker');
    pic.append(box);
    place(box, q.length);
    const slot = pic.querySelector('.slot.next');
    if (slot) slot.addEventListener('click', () => onPlay());
  }

  // Pieces you earned since you last looked drop onto the road one by one, and your marker moves along: see catchUp.
  /** On short screens the Play button would cover the start of the road: scroll just enough to see your marker. */
  function reveal() {
    const box = pic.querySelector('.map-marker');
    if (!box || !el.isConnected) return;
    const over = box.getBoundingClientRect().bottom - go.getBoundingClientRect().top + 14;
    if (over > 0) window.scrollBy({ top: over, behavior: calm() ? 'auto' : 'smooth' });
  }
  async function catchUp() {
    const seen = Math.min(road.seen || 0, pr.total);
    const start = pr.world * PER_WORLD;
    const from = Math.max(0, seen - start);
    road.seen = pr.total;
    const fresh = pr.quality.length - from;
    if (seen >= pr.total || fresh <= 0 || calm()) { show(); return; }
    show(pr.quality.slice(0, from));
    const total = el.querySelector('.road-total');
    total.textContent = String(pr.total - fresh);
    await wait(500);
    for (let n = from + 1; n <= pr.quality.length; n++) {
      if (!el.isConnected || view !== pr.world) return;
      const box = pic.querySelector('.map-marker');
      const old = pic.querySelector('svg.world .pieces-layer');
      const tmp = art(worldSvg(view, pr.quality.slice(0, n)), '');
      old.replaceWith(tmp.querySelector('.pieces-layer'));
      const slot = pic.querySelector('.slot.next');
      if (slot) slot.addEventListener('click', () => onPlay());
      for (const x of pic.querySelectorAll(`[data-top="${n - 1}"], [data-side="${n - 1}"]`)) x.classList.add('land');
      play('snap');
      total.textContent = String(pr.total - pr.quality.length + n);
      place(box, n, true);
      await wait(fresh > 5 ? 260 : 460);
    }
    sub.textContent = `${plural(pr.left, 'piece')} to the fortress`;
  }
  show(pr.quality.slice(0, Math.max(0, Math.min(road.seen || 0, pr.total) - pr.world * PER_WORLD)));
  return { el, start: () => { setTimeout(reveal, 60); catchUp(); }, stop: () => {} };
}

/** The little scene on the home screen's Puzzles card. */
export function roadBanner(stats) {
  const pr = progressOf(stats);
  const box = art(stripSvg(pr.world, pr.quality), 'qb-scene');
  return box;
}

// ---------- the puzzle screen ----------
export class PuzzleStage {
  constructor({ faceEl, hudEl, stripEl, onExit, onSettings }) {
    this.face = new Guide(faceEl);
    this.hud = hudEl; this.strip = stripEl; this.onExit = onExit; this.onSettings = onSettings;
    document.addEventListener('pointerdown', (e) => { if (faceEl.offsetParent) this.face.look(e.clientX, e.clientY); }, { passive: true });
    document.addEventListener('pointermove', (e) => { if (faceEl.offsetParent && (e.buttons || e.pointerType === 'mouse')) this.face.look(e.clientX, e.clientY); }, { passive: true });
  }

  mood(m, ms = 0) { this.face.set(m, ms); }

  /** Dress the screen for the world you're in. */
  scene(stats) {
    const pr = progressOf(stats);
    const W = worldAt(pr.world);
        const s = document.body.style;
    s.setProperty('--sky1', W.sky[0]); s.setProperty('--sky2', W.sky[1]);
    document.body.dataset.world = W.id;
    this.strip.innerHTML = stripSvg(pr.world, pr.quality); // drawing code output, no user data
    this.strip.append(h('span', { class: 'strip-left', text: `${pr.left} to go` }));
  }

  /** Top bar: close, one little piece per puzzle in this set, streak, settings. results[k]: 'g' | 'b' | 'x' | undefined */
  bar(k, n, results, streak) {
    const dots = h('div', { class: 'pz-dots', attrs: { role: 'img', 'aria-label': `Puzzle ${k + 1} of ${n}` } });
    for (let i = 0; i < n; i++) dots.append(h('i', { class: `${results[i] ? `d-${results[i]}` : ''}${i === k ? ' now' : ''}` }));
    const st = h('span', { class: `pz-streak${streak >= 3 ? ' hot' : ''}`, attrs: { title: 'Solved in a row, first try' } }, flame(), h('b', { text: String(streak || 0) }));
    this.hud.textContent = '';
    this.hud.append(
      h('button', { class: 'pz-round', attrs: { type: 'button', id: 'pz-exit', 'aria-label': 'Back to the road' }, on: { click: this.onExit } }, icon('cross')),
      dots, st,
      h('button', { class: 'pz-round', attrs: { type: 'button', 'aria-label': 'Settings' }, on: { click: this.onSettings } }, icon('gear')));
  }

  /** The reward: a jigsaw piece pops out of the square you moved to and flies onto the road. */
  async award(stats, got, from) {
    const upto = roadOf(stats).q.slice(got.world * PER_WORLD, got.world * PER_WORLD + got.slot + 1);
    const first = stripFirst(got.slot);
    const land = () => {
      this.strip.innerHTML = stripSvg(got.world, upto, first); // drawing code output, no user data
      const left = PER_WORLD - got.slot - 1;
      this.strip.append(h('span', { class: 'strip-left', text: left ? `${left} to go` : 'Complete' }));
      const k = got.slot - first;
      for (const x of this.strip.querySelectorAll(`[data-top="${k}"], [data-side="${k}"]`)) x.classList.add('land');
    };
    if (calm() || !from || !this.strip.offsetParent) { land(); return; }
    const box = this.strip.getBoundingClientRect();
    const s = stripSlot(got.slot, first);
    // the strip picture is fitted with "slice": work out where the slot really is on the screen
    const k = Math.max(box.width / 400, box.height / 92);
    const tx = box.left + box.width / 2 + (s.x * 400 - 200) * k, ty = box.top + box.height / 2 + (s.y * 92 - 46) * k;
    const size = 64;
    const p = art(loosePiece(upto[got.slot] === 'g'), 'fly-piece');
    document.body.append(p);
    const at = (x, y, sc, rot) => `translate(${x - size / 2}px, ${y - size / 2}px) scale(${sc}) rotate(${rot}deg)`;
        const a = p.animate([
      { transform: at(from.x, from.y, 0.5, 0), opacity: 0, offset: 0, easing: 'cubic-bezier(.2,.8,.3,1)' },
      { transform: at(from.x, from.y - 14, 1.15, 0), opacity: 1, offset: 0.32, easing: 'ease-in-out' },
      { transform: at(from.x, from.y - 16, 1.15, 0), opacity: 1, offset: 0.5, easing: 'cubic-bezier(.6,0,.3,1)' },
      { transform: at(tx, ty, 0.6, 0), opacity: 1, offset: 1 },
    ], { duration: 950, fill: 'forwards' });
    setTimeout(() => play('whoosh'), 480);
    await a.finished.catch(() => {});
    p.remove();
    if (!this.strip.offsetParent) return;
    land();
    play('snap');
    burst(tx, ty, 10, 46);
  }
}

/** A few brass sparks around a point. */
export function burst(x, y, n = 10, spread = 60) {
  if (calm()) return;
  for (let i = 0; i < n; i++) {
    const a = (i / n) * Math.PI * 2 + Math.random() * 0.5, d = spread * (0.5 + Math.random() * 0.6);
    const b = h('i', { class: 'bit', style: { left: `${x}px`, top: `${y}px` } });
    document.body.append(b);
    b.animate([{ transform: `translate(-50%,-50%) rotate(${a}rad) translateX(6px) scaleX(.4)`, opacity: 1 }, { transform: `translate(-50%,-50%) rotate(${a}rad) translateX(${d}px) scaleX(1)`, opacity: 0 }], { duration: 480 + Math.random() * 180, easing: 'cubic-bezier(.1,.7,.3,1)', fill: 'forwards' }).finished.catch(() => {}).then(() => b.remove());
  }
}

export function closeParty() { document.querySelector('.party')?.remove(); }

function party({ kicker, title, text, mood = 'star', extra = null, buttons, scene = '' }) {
  closeParty();
  const card = h('div', { class: 'party-card' }, scene ? art(scene, 'party-scene') : null, art(portraitSvg(mood), 'party-face viktor'),
    kicker ? h('span', { class: 'party-kicker', text: kicker }) : null, h('h2', { text: title }), extra, h('p', { text }),
    h('div', { class: 'party-btns' }, ...buttons.map(([t, fn, cls]) => h('button', { class: `btn ${cls || ''}`, attrs: { type: 'button' }, text: t, on: { click: () => { closeParty(); fn(); } } }))));
  document.body.append(h('div', { class: 'party', attrs: { role: 'dialog', 'aria-modal': 'true', 'aria-label': title } }, card));
  play('tada');
  card.querySelector('.btn').focus({ preventScroll: true });
}

export function worldParty(world, quality, { onNext, onStay }) {
  const W = worldAt(world), N = worldAt(world + 1), clean = [...quality].filter((x) => x === 'g').length;
  party({ kicker: `Chapter ${world + 1}`, title: `${W.name} complete`, text: `The fortress is lit. ${clean} of ${PER_WORLD} pieces are brass, solved first try. Next: ${N.name}.`, scene: worldSvg(world, quality), buttons: [[`Continue to ${N.name}`, onNext, 'primary'], ['Keep solving', onStay]] });
}
export function setParty({ results, rating, title, onAgain, onRoad }) {
  const clean = results.filter((x) => x === 'g').length, placed = results.filter((x) => x === 'g' || x === 'b').length;
  const row = h('div', { class: 'party-row' }, ...results.map((r) => (r === 'g' || r === 'b' ? jigIcon(r === 'g') : h('span', { class: 'jig-miss' }))));
  party({ kicker: title, title: clean === results.length ? 'Flawless' : clean >= results.length * 0.7 ? 'Strong set' : placed ? 'Set complete' : 'Tough set', extra: row,
    text: `${clean} of ${results.length} solved without help, ${plural(placed, 'new piece')} on your road.${rating ? ` Your puzzle rating is ${rating}.` : ''}`,
    mood: clean === results.length ? 'star' : clean >= results.length * 0.7 ? 'happy' : placed ? 'cool' : 'think', buttons: [['See my road', onRoad, 'primary'], ['Another set', onAgain]] });
}

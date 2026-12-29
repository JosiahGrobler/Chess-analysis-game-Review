// The game side of Puzzles: the road map on the tab, Bram's reactions, the piece that flies onto the
// road, streaks and celebrations. Chess logic stays in trainui.js; this file only draws and animates.
import { h } from './util.js';
import { addAir, weather, raiseDust, gleam, treasure, still as calm, loadDeep } from './fx.js';
import { softWind } from './wind.js';
import { icon } from './icons.js';
import { play, ambience, addBed } from './sound.js';
import { HOME_NAMES, homeStage } from './realm.js';
import { Guide, portraitSvg, heroSvg, RANKS, rankAt } from './hero.js';
import { setBram, bramSvg, stageAt, STAGES } from './flags.js';
import { raiseBram } from './atlas.js';
import { waitingQuest, questMarker, questPanel, gearOf, skullsFor } from './quests.js';
import { skullsSvg } from './gear.js';
import { battleDue, toBattle, battle, warOf, battleMarker, BattleStrip } from './war.js';
import { PER_WORLD, worldAt, buildAt, placeName, landAt, ALL_ROADS, ROADS, AWAY, worldSvg, stripSvg, stripSlot, stripFirst, standAt, loosePiece, MEDALS, MEDAL_ORDER, pieceSource, progressOf, worldQuality, roadOf } from './road.js';

for (const L of AWAY) { addAir(L.kind, L.air); addBed(L.kind, L.call); } // the weather and the sound the later lands bring with them

const pick = (a) => a[Math.floor(Math.random() * a.length)];
const wait = (ms) => new Promise((r) => setTimeout(r, ms));
const plural = (n, w) => `${n} ${w}${n === 1 ? '' : 's'}`;
/** Markup from our own drawing code (constants and numbers only, never user text). */
function art(markup, cls) { const d = h('div', { class: cls }); d.innerHTML = markup; return d; }

export const jigIcon = (medal = 'D') => art(loosePiece(medal), 'jig-icon');
const cap = (s) => s.charAt(0).toUpperCase() + s.slice(1);
/** How many of each medal: a row of little pieces with numbers. */
function tally(q, cls = 'medal-row') {
  return h('div', { class: cls, attrs: { role: 'img', 'aria-label': [...MEDAL_ORDER].map((m) => `${[...q].filter((x) => x === m).length} ${MEDALS[m].name}`).join(', ') } },
    ...[...MEDAL_ORDER].map((m) => h('span', { class: 'medal' }, jigIcon(m), h('b', { text: String([...q].filter((x) => x === m).length) }))));
}
const flame = () => art('<svg viewBox="0 0 24 24"><path d="M12.5 2.5C13.3 6.7 7.2 8.8 7.2 14.6C7.2 18 9.5 20.5 12.3 20.5C15.1 20.5 17.3 18.3 17.3 15.4C17.3 13.3 16.3 11.8 15.3 10.5C15 12 14.3 12.7 13.4 13.2C14 9.2 13.3 5.2 12.5 2.5Z" fill="currentColor"/></svg>', 'hud-ic');

// ---------- the road map on the Puzzles tab ----------

/** onPlay(): new puzzles. onReplay(indexes, title): play these pieces of the road again. onQuest(): talk to who's on the road. onBag(): his armour. */
export function roadMap(stats, { onPlay, onReplay, onQuest, onBag, onMap, onBook, onArena, news = 0 }) {
  const pr = progressOf(stats);
  const road = roadOf(stats);
  let view = pr.world, air = null, wind = null;
  const el = h('section', { class: 'road-map', attrs: { 'aria-label': 'Your puzzle road' } });
  const pic = h('div', { class: 'road-pic' });
  const hud = h('div', { class: 'road-hud' },
    h('span', { class: 'hud-chip', attrs: { title: 'Puzzle rating' } }, h('b', { text: stats.games ? String(stats.rating) : 'New' }), h('small', { text: 'rating' })),
    h('span', { class: 'hud-chip', attrs: { title: 'Solved in a row, first try' } }, h('b', { text: String(stats.streak || 0) }), h('small', { text: 'streak' })),
    h('span', { class: 'hud-chip', attrs: { title: 'Puzzle pieces on your road' } }, h('b', { class: 'road-total', text: String(pr.total) }), h('small', { text: pr.total === 1 ? 'piece' : 'pieces' })),
    h('button', { class: 'hud-chip hud-bag', attrs: { type: 'button', 'aria-label': 'Armour and weapons' }, on: { click: () => { play('hop'); onBag(); } } }, art('<svg viewBox="0 0 24 24"><path d="M12 2.500L20 5.200V11.500C20 16.500 16.800 20 12 21.800C7.200 20 4 16.500 4 11.500V5.200Z" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/><path d="M12 6.500V17M7.500 10.500H16.500" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>', 'hud-ic'), h('b', { text: String((stats.bag || []).length) })));
  const chapter = h('span', { class: 'road-chapter' });
  const name = h('strong', { class: 'road-name' });
  const sub = h('span', { class: 'road-sub' });
  const arrow = (ic, label, d) => h('button', { class: 'road-arrow', attrs: { type: 'button', 'aria-label': label }, on: { click: () => { play('hop'); view += d; show(); } } }, icon(ic));
  const prev = arrow('prev', 'Previous world', -1), next = arrow('next', 'Next world', 1);
  const foot = h('div', { class: 'road-foot' }, prev, h('div', { class: 'road-title' }, chapter, name, sub), next);
  const go = h('button', { class: 'play-btn', attrs: { type: 'button', 'data-tile': 'random' }, on: { click: () => onPlay() } }, h('span', { text: 'Play' }), h('small', { class: 'play-sub' }));
  const fight = battleDue(stats); if (fight) loadDeep(); // the armies are ready when you are
  if (fight) go.firstChild.textContent = 'To battle';
  const goal = (left) => { go.querySelector('small').textContent = fight ? fight.name : pr.world < ALL_ROADS ? `${plural(left, 'piece')} to ${placeName(pr.world)}` : ''; };
  goal(pr.left);
  const again = h('div', { class: 'road-again' });
  const chart = h('button', { class: 'map-btn', attrs: { type: 'button', 'aria-label': 'Map of the continent' }, on: { click: () => { play('hop'); if (air) air.stop(); air = null; onMap(() => { if (el.isConnected) show(); }); } } }, art('<svg viewBox="0 0 48 48"><path d="M6 11L17 7L31 12L42 8V37L31 41L17 36L6 40Z" fill="#d8c08f"/><path d="M17 7L31 12V41L17 36Z" fill="#b99c66"/><path d="M10 30Q15 22 21 26T30 20T38 15" fill="none" stroke="#7d2f2b" stroke-width="2.600" stroke-dasharray="4 3" stroke-linecap="round"/><path d="M35 11l6 7M41 11l-6 7" stroke="#7d2f2b" stroke-width="2.800" stroke-linecap="round"/><path d="M6 11L17 7L31 12L42 8V37L31 41L17 36L6 40Z" fill="none" stroke="#2a2118" stroke-width="2" stroke-linejoin="round"/></svg>', 'map-ic'), h('span', { text: 'Map' }));
  hud.append(chart);
  const book = h('button', { class: `map-btn book-btn${news ? ' new' : ''}`, attrs: { type: 'button', 'aria-label': news ? 'The story, new pages' : 'The story' }, on: { click: () => { play('hop'); if (air) air.stop(); air = null; onBook(() => { if (el.isConnected) show(); }); } } }, art('<svg viewBox="0 0 48 48"><path d="M24 13Q14 7 5 11V38Q14 34 24 40Z" fill="#efe6cd"/><path d="M24 13Q34 7 43 11V38Q34 34 24 40Z" fill="#cdbd94"/><path d="M10 17Q15 16 19 19M10 23Q15 22 19 25M10 29Q15 28 19 31" stroke="#6d5c3c" stroke-width="2" fill="none" stroke-linecap="round"/><path d="M29 18H38V27H29Z" fill="#7d2f2b"/><path d="M24 13Q14 7 5 11V38Q14 34 24 40Q34 34 43 38V11Q34 7 24 13ZM24 13V40" fill="none" stroke="#2a2118" stroke-width="2" stroke-linejoin="round"/></svg>', 'map-ic'), h('span', { text: 'Story' }));
  hud.append(book);
  if (onArena) hud.append(h('button', { class: 'map-btn arena-btn', attrs: { type: 'button', 'aria-label': 'The arena: watch the fights and finishers' }, on: { click: () => { play('hop'); if (air) air.stop(); air = null; onArena(() => { if (el.isConnected) show(); }); } } }, art('<svg viewBox="0 0 48 48"><path d="M9 7L13 6L33 31L29 34Z" fill="#cdbd94"/><path d="M39 7L35 6L15 31L19 34Z" fill="#9d9078"/><path d="M27 37L36 29M21 37L12 29" stroke="#7d2f2b" stroke-width="4" stroke-linecap="round"/><path d="M33 34L39 41M15 34L9 41" stroke="#5b4632" stroke-width="5" stroke-linecap="round"/><path d="M9 7L13 6L33 31L29 34ZM39 7L35 6L15 31L19 34Z" fill="none" stroke="#2a2118" stroke-width="2" stroke-linejoin="round"/></svg>', 'map-ic'), h('span', { text: 'Arena' })));
  el.append(pic, hud, foot, again, h('div', { class: 'play-row' }, go));
  // tap a piece to play its puzzle again
  pic.addEventListener('click', (e) => {
    const g = e.target.closest && e.target.closest('[data-top]');
    if (!g && !el.classList.contains('locked') && e.target.closest && e.target.closest('.my-home')) { play('hop'); homeCard(view, worldQuality(stats, view)); return; }
    if (!g || el.classList.contains('locked')) return;
    const index = view * PER_WORLD + Number(g.dataset.top);
    if (index < pr.total) { play('hop'); pieceCard(stats, index, () => onReplay([index], `Piece ${(index % PER_WORLD) + 1}`)); }
  });
  /** Under the map: this road's medals, and a way to play the ones that aren't diamond yet. */
  function drawAgain(q, locked) {
    again.textContent = '';
    if (locked || !q) return;
    const rest = [...q].map((m, k) => (m === 'D' ? -1 : view * PER_WORLD + k)).filter((x) => x >= 0);
    again.append(tally(q));
    if (rest.length) again.append(h('button', { class: 'btn again-btn', attrs: { type: 'button' }, on: { click: () => onReplay(rest, buildAt(view).name) } }, icon('replay'), h('span', { text: rest.length === 1 ? 'Replay 1 piece for diamond' : `Replay ${rest.length} pieces for diamond` })));
    again.append(h('p', { class: 'again-tip', text: rest.length ? 'Or tap any piece on the road to play it again.' : 'All diamond. Tap any piece on the road to play it again.' }));
  }

  function place(box, n, hop) {
    const s = standAt(n), still = document.documentElement.dataset.fx === 'off' || matchMedia('(prefers-reduced-motion: reduce)').matches, old = hop && !still ? box.getBoundingClientRect() : null;
    Object.assign(box.style, { left: `${s.left}%`, top: `${s.top}%`, width: `${s.w}%` });
    if (old && old.width) { // he stands there at once and is only drawn from where he was: moving a drawing is smoother than laying out the page again
      box.getAnimations().forEach((a) => a.cancel()); const now = box.getBoundingClientRect(), x = old.left + old.width / 2 - now.left - now.width / 2, y = old.top + old.height * 0.91 - now.top - now.height * 0.91;
      box.style.transformOrigin = '50% 91%'; box.animate([{ transform: `translate(${x}px, ${y}px) translate(-50%, -91%) scale(${old.width / now.width})` }, { transform: 'translate(-50%, -91%)' }], { duration: 340, easing: 'ease-in-out' });
    }
    if (hop) { box.classList.remove('hop'); void box.offsetWidth; box.classList.add('hop'); }
  }
  function show(quality = null) {
    const W = worldAt(view);
    const q = quality != null ? quality : worldQuality(stats, view);
    const locked = view > pr.world;
    el.style.setProperty('--g', W.ground[3]);
    el.classList.toggle('locked', locked);
    el.dataset.world = W.id;
    if (air) air.stop();
    air = null;
    if (wind) wind.stop();
    wind = null;
    pic.innerHTML = worldSvg(view, q, { locked }); // drawing code output, no user data
    chapter.textContent = view >= ALL_ROADS ? `Beyond ${landAt(view).name}` : `${landAt(view) ? `${landAt(view).name}, road` : 'Road'} ${(view % ROADS) + 1} of ${ROADS}`;
    name.textContent = buildAt(view).name;
    const left = PER_WORLD - q.length;
    sub.textContent = locked ? 'Finish the road before it first' : left ? `${plural(left, 'piece')} to ${landAt(view) ? 'get there' : 'build it'}` : landAt(view) ? 'Behind you' : 'Built';
    prev.disabled = view === 0;
    next.disabled = view >= pr.world + 1 || view >= ALL_ROADS;
    drawAgain(q, locked);
    if (locked) { pic.append(art('<svg viewBox="0 0 60 70"><path d="M18 32V21a12 12 0 0124 0v11" fill="none" stroke="#d1ab67" stroke-width="5"/><rect x="9" y="31" width="42" height="33" rx="4" fill="#d1ab67"/><path d="M30 43v10" stroke="#14171c" stroke-width="5" stroke-linecap="round"/></svg>', 'map-lock')); return; }
    const box = art(heroSvg(rankAt(Math.min(ROADS, view + (q.length >= PER_WORLD ? 1 : 0))), { gear: gearOf(stats) }), 'map-marker viktor');
    pic.append(box);
    place(box, q.length);
    // someone waits a few steps further on
    const who = view === pr.world && waitingQuest(stats);
    const ahead = view === pr.world ? toBattle(stats) : null; // the next battle, if it's on this road
    if (ahead != null && battle(warOf(stats).won).road === view) { const m = battleMarker(battle(warOf(stats).won), () => (fight ? onPlay() : play('drum'))), s = standAt(Math.min(PER_WORLD, q.length + ahead + (ahead ? 0 : 1))); Object.assign(m.style, { left: `${Math.max(12, Math.min(88, s.left + (s.left > 50 ? 15 : -15)))}%`, top: `${s.top}%`, width: `${Math.max(13, s.w * 0.95)}%` }); pic.append(m); }
    if (who) { const m = questMarker(who, () => onQuest()), s = standAt(Math.min(PER_WORLD, q.length + 3)); Object.assign(m.style, { left: `${Math.max(11, Math.min(89, s.left + (s.left > 50 ? -15 : 15)))}%`, top: `${s.top}%`, width: `${Math.max(15, s.w * 1.05)}%` }); pic.append(m); }
    ambience(W.air || W.id);
    air = weather(pic, W.air || W.id, { smokeFrom: () => [...pic.querySelectorAll('.realm .smoke')] });
    wind = softWind(pic, { every: 8 });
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
    sub.textContent = `${plural(pr.left, 'piece')} to ${landAt(view) ? 'get there' : 'build it'}`;
    drawAgain(pr.quality, false);
  }
  show(pr.quality.slice(0, Math.max(0, Math.min(road.seen || 0, pr.total) - pr.world * PER_WORLD)));
  return { el, start: () => { setTimeout(reveal, 60); return catchUp(); }, stop: () => { if (air) air.stop(); air = null; if (wind) wind.stop(); wind = null; } };
}

/** The little scene on the home screen's Puzzles card. */
export function roadBanner(stats) {
  const pr = progressOf(stats);
  const box = art(stripSvg(pr.world, pr.quality), 'qb-scene');
  return box;
}

let rank = 0, gear = {}; // Bram's rank right now and what he has on, for the portraits in messages
// ---------- the puzzle screen ----------
export class PuzzleStage {
  constructor({ faceEl, hudEl, stripEl, onExit, onSettings }) {
    this.face = new Guide(faceEl);
    this.hud = hudEl; this.strip = stripEl; this.onExit = onExit; this.onSettings = onSettings;
    document.addEventListener('pointerdown', (e) => { if (faceEl.offsetParent) this.face.look(e.clientX, e.clientY); }, { passive: true });
    document.addEventListener('pointermove', (e) => { if (faceEl.offsetParent && (e.buttons || e.pointerType === 'mouse')) this.face.look(e.clientX, e.clientY); }, { passive: true });
  }

  mood(m, ms = 0) { this.face.set(m, ms); }

  /** The weather lies over the strip in a box of its own, so redrawing the road doesn't touch it. */
  airBox() {
    if (!this.sky) { this.sky = h('div', { class: 'strip-air' }); this.strip.after(this.sky); }
    return this.sky;
  }

  /** Dress the screen for the world you're in, or for the piece you're playing again (index). */
  scene(stats, index = -1) {
    const pr = progressOf(stats);
    const world = index >= 0 ? Math.floor(index / PER_WORLD) : pr.world, slot = index % PER_WORLD;
    const W = worldAt(world);
    const s = document.body.style;
    s.setProperty('--sky1', W.sky[0]); s.setProperty('--sky2', W.sky[1]);
    document.body.dataset.world = W.id;
    rank = rankAt(Math.min(ROADS, pr.world)); raiseBram(stats);
    gear = gearOf(stats);
    this.face.dress(rank, gear);
    document.body.dataset.quest = '';
    document.body.dataset.battle = '';
    if (this.war) { this.war.stop(); this.war = null; }
    this.sky && (this.sky.hidden = false);
    ambience(null); // no background sounds while you think
    if (this.air) this.air.stop();
    this.air = weather(this.airBox(), W.air || W.id, { scale: 0.7, sky: 0.4 });
    if (index >= 0) {
      const first = stripFirst(slot);
      this.strip.innerHTML = stripSvg(world, worldQuality(stats, world), first); // drawing code output, no user data
      const top = this.strip.querySelector(`[data-top="${slot - first}"]`);
      if (top) top.classList.add('again');
      this.strip.append(h('span', { class: 'strip-left', text: `Playing piece ${slot + 1} again` }));
      return;
    }
    this.strip.innerHTML = stripSvg(pr.world, pr.quality); // drawing code output, no user data
    this.strip.append(h('span', { class: 'strip-left', text: `${pr.left} to go` }));
  }

  /** The screen for a side quest: the person who asked is under the board instead of the road. */
  quest(stats, q, { onLeave }) {
    this.scene(stats);
    document.body.dataset.quest = String(q.skulls);
    this.sky.hidden = true;
    questPanel(this.strip, q);
    this.hud.replaceChildren(
      h('button', { class: 'pz-round', attrs: { type: 'button', id: 'pz-exit', 'aria-label': `Leave ${q.who}` }, on: { click: onLeave } }, icon('cross')),
      h('strong', { class: 'q-title', text: `${q.who}, ${q.trade}` }),
      h('button', { class: 'pz-round', attrs: { type: 'button', 'aria-label': 'Settings' }, on: { click: this.onSettings } }, icon('gear')));
  }

  /** The screen for a battle: both armies stand under the board. Returns the strip. */
  battle(stats, b, { onLeave }) {
    this.scene(stats);
    document.body.dataset.battle = '1';
    this.sky.hidden = true;
    if (this.air) this.air.stop();
    this.war = new BattleStrip(this.strip, b);
    this.hud.replaceChildren(
      h('button', { class: 'pz-round', attrs: { type: 'button', id: 'pz-exit', 'aria-label': 'Leave the battle' }, on: { click: onLeave } }, icon('cross')),
      h('strong', { class: 'q-title', text: b.name }),
      h('button', { class: 'pz-round', attrs: { type: 'button', 'aria-label': 'Settings' }, on: { click: this.onSettings } }, icon('gear')));
    return this.war;
  }

  /** How hard this puzzle is, in skulls, on the corner of the road strip. */
  skulls(rating) {
    this.strip.querySelector('.strip-skulls')?.remove();
    const n = skullsFor(rating), s = art(skullsSvg(n), 'strip-skulls');
    s.setAttribute('role', 'img'); s.setAttribute('aria-label', `Difficulty: ${n} of 5 skulls`);
    this.strip.append(s);
  }

  /** Top bar: close, one little piece per puzzle in this set, streak, settings. results[k]: a medal letter, 'x' (missed) or undefined */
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
    const upto = got.isNew ? roadOf(stats).q.slice(got.world * PER_WORLD, got.world * PER_WORLD + got.slot + 1) : worldQuality(stats, got.world);
    const first = stripFirst(got.slot);
    const land = () => {
      this.strip.innerHTML = stripSvg(got.world, upto, first); // drawing code output, no user data
      const left = PER_WORLD - got.slot - 1;
      this.strip.append(h('span', { class: 'strip-left', text: !got.isNew ? `Piece ${got.slot + 1}: ${MEDALS[got.medal].name}` : left ? `${left} to go` : 'Complete' }));
      const k = got.slot - first;
      for (const x of this.strip.querySelectorAll(`[data-top="${k}"], [data-side="${k}"]`)) x.classList.add('land');
    };
    if (!got.isNew && !got.better) { land(); return; }
    if (calm() || !from || !this.strip.offsetParent) { land(); return; }
    const box = this.strip.getBoundingClientRect();
    const s = stripSlot(got.slot, first);
    // the strip picture is fitted with "slice": work out where the slot really is on the screen
    const k = Math.max(box.width / 400, box.height / 92);
    const tx = box.left + box.width / 2 + (s.x * 400 - 200) * k, ty = box.top + box.height / 2 + (s.y * 92 - 46) * k;
    const size = 64;
    const p = art(loosePiece(got.medal), 'fly-piece');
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
    if (got.medal !== 'K') gleam(tx, ty - 6, got.medal === 'D' ? 96 : 60, got.medal === 'D' ? '#eafaff' : '#ffe9bd');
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

function party({ kicker, title, text, mood = 'star', extra = null, buttons, scene = '', pic = null, quiet = false }) {
  closeParty();
  const card = h('div', { class: 'party-card' }, scene ? art(scene, 'party-scene') : null, pic === false ? null : pic ? (pic.classList.contains('rankup') ? pic : h('div', { class: 'party-pic' }, pic)) : art(portraitSvg(mood, rank, gear), 'party-face viktor'),
    kicker ? h('span', { class: 'party-kicker', text: kicker }) : null, h('h2', { text: title }), extra, h('p', { text }),
    h('div', { class: 'party-btns' }, ...buttons.map(([t, fn, cls]) => h('button', { class: `btn ${cls || ''}`, attrs: { type: 'button' }, text: t, on: { click: () => { closeParty(); fn(); } } }))));
  document.body.append(h('div', { class: 'party', attrs: { role: 'dialog', 'aria-modal': 'true', 'aria-label': title } }, card));
  if (!quiet) play('tada');
  card.querySelector('.btn').focus({ preventScroll: true });
}

export function worldParty(world, quality, { onNext, onStay }) {
  const B = buildAt(world), N = buildAt(world + 1), last = world + 1 >= ALL_ROADS, home = world < ROADS, clean = [...quality].filter((x) => x === 'D').length;
  const was = rankAt(world), now = rankAt(world + 1), up = now > was && world < ROADS;
  rank = now; const flown = (w) => stageAt(Math.min(ROADS, w), Math.floor(w / ROADS)), flag = flown(world + 1), sewn = flag > flown(world); setBram(flag, Math.floor((world + 1) / ROADS));
  const looks = up ? h('div', { class: 'rankup' }, art(heroSvg(was, { mood: 'idle', gear }), 'rankup-pic was viktor'), art(heroSvg(now, { mood: 'star', gear }), 'rankup-pic viktor')) : null;
  const cloth = sewn ? h('div', { class: 'rankup-flag' }, art(bramSvg(), 'rankup-cloth'), h('span', { text: 'His new banner' }), h('b', { text: STAGES[flag] })) : null, show_ = looks ? (cloth && looks.append(cloth), looks) : cloth && h('div', { class: 'rankup' }, cloth);
  party({ kicker: `${home ? 'Road' : `${landAt(world).name}, road`} ${(world % ROADS) + 1} of ${ROADS}`, title: `You ${home ? 'built' : 'reached'} ${placeName(world)}`, pic: show_, extra: tally(quality), text: `${up ? `Bram is now a ${RANKS[now].name.toLowerCase()}. ` : ''}${B.text}${clean === PER_WORLD ? ' And every piece of this road is diamond.' : ''}${last ? '' : ` ${world + 1 === ROADS ? `Ashlar is finished. The road goes on into ${landAt(world + 1).name}.` : `Next: ${placeName(world + 1)}.`}`}`, scene: `<div class="was">${worldSvg(world, quality.slice(0, -1))}</div><div class="now">${worldSvg(world, quality)}</div>`, buttons: [[last ? 'See my road' : 'Start the next road', onNext, 'primary'], ['Keep solving', onStay]] });
  const scene = document.querySelector('.party-scene');
  if (scene) { raiseDust(scene, 50, 92, { delay: 520 }); if (!calm()) setTimeout(() => play('build'), 520); }
  const figure = document.querySelector('.rankup');
  if (figure) { treasure(figure, { delay: 1500 }); if (!calm()) [1500, 1720, 1900, 2060].forEach((t) => setTimeout(() => { if (figure.isConnected) play('coin'); }, t)); }
}
const low = (s) => s.charAt(0).toLowerCase() + s.slice(1);
/** Your home up close: what stands there, and what comes next. */
function homeCard(road, quality) {
  const L = landAt(road);
  if (L) { party({ kicker: `${L.name}, road ${(road % ROADS) + 1} of ${ROADS}`, title: L.home || 'The palace', scene: worldSvg(road, quality), pic: false, text: `${L.queen} lives here. ${(road % ROADS) < 25 ? 'It\'s still a long way off.' : 'You can see people in the windows now.'}`, buttons: [['Close', () => {}, 'primary']], quiet: true }); return; }
  const n = Math.min(ROADS, road + (quality.length >= PER_WORLD ? 1 : 0));
  party({ kicker: `${n} of ${ROADS} built`, title: HOME_NAMES[homeStage(n)], scene: worldSvg(road, quality), pic: false,
    text: `${n ? `Last built: ${low(buildAt(n - 1).name)}. ` : 'It has a hole in the roof, but it\'s yours. '}${n < ROADS ? `Next: ${low(buildAt(n).name)}. Finish the road of ${PER_WORLD} puzzles to build it.` : 'There is nothing left to build here.'}`,
    buttons: [['Close', () => {}, 'primary']], quiet: true });
}

/** One piece of the road up close, with a button to play it again. */
function pieceCard(stats, index, onAgain) {
  const m = roadOf(stats).q[index], M = MEDALS[m], src = pieceSource(stats, index);
  const next = MEDAL_ORDER.indexOf(m) ? ` ${m === 'G' ? 'Solve it with none for diamond.' : 'Fewer wrong moves gives you a better piece.'}` : ' It can\'t get any better.';
  const from = !src ? ' This piece is older than replays, so you\'ll get a new puzzle for its place.' : src.spot ? ` From your game vs ${src.spot.opp}.` : ` Puzzle rating ${src.rating}.`;
  party({ kicker: `Road ${(Math.floor(index / PER_WORLD) % ROADS) + 1}, piece ${(index % PER_WORLD) + 1}`, title: `${cap(M.name)} piece`, pic: jigIcon(m),
    text: `${cap(M.wrong)}.${from}${next}`, buttons: [['Play it again', onAgain, 'primary'], ['Close', () => {}]], quiet: true });
}

/** The end of a set. results: medal letters or 'x'; rest: how many could still become diamond. */
export function setParty({ results, rating, title, replay = false, placed = 0, improved = 0, rest = 0, onAgain, onRoad, onRest }) {
  const solved = results.filter((x) => x !== 'x').length, clean = results.filter((x) => x === 'D').length;
  const row = h('div', { class: 'party-row' }, ...results.map((r) => (r === 'x' ? h('span', { class: 'jig-miss' }) : jigIcon(r))));
  const news = replay ? (improved ? `${plural(improved, 'piece')} improved.` : 'No piece improved this time.') : `${plural(placed, 'new piece')} on your road.${improved ? ` ${plural(improved, 'older piece')} improved.` : ''}`;
  party({ kicker: title, title: clean === results.length ? 'Flawless' : clean >= results.length * 0.7 ? 'Strong set' : solved ? 'Set complete' : 'Tough set', extra: row,
    text: `${clean} of ${results.length} diamond. ${news}${rating && !replay ? ` Your puzzle rating is ${rating}.` : ''}`,
    mood: clean === results.length ? 'star' : clean >= results.length * 0.7 ? 'happy' : solved ? 'cool' : 'think',
    buttons: [['See my road', onRoad, 'primary'], rest ? [rest === 1 ? 'Replay 1 for diamond' : `Replay ${rest} for diamond`, onRest] : null, onAgain ? ['Another set', onAgain] : null].filter(Boolean) });
}

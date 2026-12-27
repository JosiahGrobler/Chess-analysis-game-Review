// Side quests: people Bram meets on the road. Each one turns up once, with a story, one position to solve and one thing
// to give away. Walk past or leave, and they're gone for good. This file keeps the rules, the bag and the pictures of it;
// playing the position is in trainui.js, the people and their words are in questbook.js.
import { h } from './util.js';
import { QUESTS } from './questbook.js';
import { QUEST_POS } from './questdata.js';
import { SLOTS, TIER, itemSvg, starsSvg, skullsSvg } from './gear.js';
import { folkFace, folkSvg } from './folk.js';
import { heroSvg, RANKS } from './hero.js';
import { roadOf, worldAt, PER_WORLD } from './road.js';
import { weather, treasure, lightning, still } from './fx.js';
import { play } from './sound.js';

const art = (markup, cls) => { const d = h('div', { class: cls }); d.innerHTML = markup; return d; }; // our own drawings only
const low = (s) => s.charAt(0).toLowerCase() + s.slice(1);
const byId = new Map(QUESTS.map((q) => [q.id, { ...q, item: { ...q.item, stars: q.skulls } }]));
export const questOf = (id) => byId.get(id) || null;
export const QUEST_COUNT = QUESTS.length;

// ---------- the rules ----------
/**
 * stats.quest = { next: the road piece after which someone turns up, now: { id, took, tries } or null, log: { id: 1 won, 2 gone } }
 * stats.bag = [quest ids whose reward you have], stats.gear = { slot: quest id }
 */
export function questsOf(stats) {
  const s = stats.quest || (stats.quest = { next: 0, now: null, log: {} });
  if (!s.log) s.log = {};
  if (!s.next) s.next = roadOf(stats).q.length + 2 + Math.floor(Math.random() * 3); // the first one comes soon
  return s;
}
/** Who is standing on the road right now, or null. */
export const waitingQuest = (stats) => { const n = questsOf(stats).now; return n ? questOf(n.id) : null; };

/** Anyone can turn up at any time, but the easier ones tend to come first, so the hard ones are left for later. */
function choose(stats, rnd) {
  const log = questsOf(stats).log, left = QUESTS.filter((q) => !log[q.id]).map((q) => [q.skulls + rnd(), q]).sort((a, b) => a[0] - b[0]);
  return left.length ? left[Math.floor(rnd() ** 1.6 * left.length)][1] : null;
}
/** A new piece is on the road: does someone turn up? */
export function meet(stats, rnd = Math.random) {
  const s = questsOf(stats);
  if (s.now || roadOf(stats).q.length < s.next) return null;
  const q = choose(stats, rnd);
  if (!q) return null;
  s.now = { id: q.id, took: false, tries: 0 };
  return questOf(q.id);
}
/** They're gone, or you've won: the next one is somewhere in the next 7 to 24 pieces. */
function over(stats, how, rnd = Math.random) {
  const s = questsOf(stats);
  if (!s.now) return;
  s.log[s.now.id] = how;
  s.now = null;
  s.next = roadOf(stats).q.length + 7 + Math.floor(rnd() * 18);
}
export const loseQuest = (stats) => over(stats, 2);
export function winQuest(stats) {
  const id = questsOf(stats).now?.id;
  if (!id) return;
  over(stats, 1);
  stats.bag = stats.bag || [];
  if (!stats.bag.includes(id)) stats.bag.push(id);
}
export function questPuzzle(q) { const [id, fen, moves, rating] = QUEST_POS[q.id]; return { id, fen, moves: moves.split(' '), rating, themes: [], opening: null, deep: q.skulls >= 3 }; }
/** The same five steps for any puzzle, by its rating. */
export const skullsFor = (rating) => (rating < 1330 ? 1 : rating < 1660 ? 2 : rating < 2000 ? 3 : rating < 2350 ? 4 : 5);

/** What has to happen on the board. */
export function goalText(q) {
  const n = Math.floor(QUEST_POS[q.id][2].split(' ').length / 2), mate = q.skulls === 5 ? 'Find the checkmate' : `Checkmate in ${n} moves`;
  return {
    rook: 'Win the rook without losing a piece', queen: 'Win the queen without losing a piece', fork: 'Find the fork and win a piece without losing one',
    skewer: 'Attack one piece to win the one behind it', discover: 'Move one piece aside and let another one strike', pin: 'Use the pin to win a piece',
    mate, knightmate: `${mate}, and the knight gives it`, pawnmate: `${mate}, and a pawn gives it`, promote: 'Turn the pawn into a queen and win',
    endgame: 'Win the endgame without a wrong step', queensac: `Give up your queen. ${mate}`, queenback: 'Give up your queen and win back more', quiet: 'Find the quiet move that wins',
    defend: 'Survive the attack and come out on top',
  }[q.goal];
}

// ---------- what he's wearing ----------
const SLOT_ORDER = ['head', 'chest', 'cape', 'weapon', 'shield', 'feet'];
/** For heroSvg and the portraits: the things he has on, over his rank's clothes. */
export function gearOf(stats) {
  const out = {};
  for (const [slot, id] of Object.entries(stats.gear || {})) { const q = questOf(id); if (q) out[slot] = [q.item.art[0], q.item.art[1], q.item.art[2] || null, q.item.glow || TIER[q.skulls], q.skulls]; }
  return out;
}
export const wears = (stats, q) => (stats.gear || {})[q.item.slot] === q.id;
export function putOn(stats, q) { (stats.gear = stats.gear || {})[q.item.slot] = q.id; }
export function takeOff(stats, q) { if (wears(stats, q)) delete stats.gear[q.item.slot]; }

// ---------- asking Bram ----------
export const askLabel = (rank) => `Ask the ${RANKS[rank].name.toLowerCase()}`;
const VOICE = ['I only ever played in barns, but', 'Between two loads of hay I noticed something:', 'I thought about this while mending the fence:', 'I answer to nobody now, so I\'ll just say it:', 'A field teaches you to look twice, and', 'My knight says I talk too much, but', 'We drilled for something like this once:', 'I\'ve stood in positions like this one, and', 'A lord should know when to keep quiet, but', 'I\'ve seen dukes lose to less than this:', 'My father showed me this at the high table:', 'I started barefoot, and I still see it the same way:'];
/** His help: first what kind of move it is, then which piece. Never the move itself. */
export function advice(rank, chess, uci, level) {
  const names = { p: 'pawn', n: 'knight', b: 'bishop', r: 'rook', q: 'queen', k: 'king' };
  const m = chess.moves({ verbose: true }).find((x) => x.from + x.to + (x.promotion || '') === uci || (!uci[4] && x.from + x.to === uci));
  if (!m) return '';
  if (level >= 2) return `Look at the ${names[m.piece]} on ${m.from}. That's the one that moves. I won't tell you where, or it's my quest and not yours.`;
  const check = /[+#]/.test(m.san), kind = m.promotion ? 'a pawn wants to become something here' : check && m.captured ? 'it starts by taking something, with check' : check ? 'it starts with a check, but not every check is the right one' : m.captured ? 'something wants taking, even if it looks wrong' : 'don\'t look for a check or a capture. It\'s a quiet move';
  return `${VOICE[rank]} ${kind}.`;
}

// ---------- pictures ----------
const shut = () => document.querySelector('.party')?.remove();
function dialog(label, cls, ...kids) {
  shut();
  const card = h('div', { class: `party-card ${cls}` }, ...kids);
  document.body.append(h('div', { class: 'party', attrs: { role: 'dialog', 'aria-modal': 'true', 'aria-label': label } }, card));
  return card;
}
const btn = (text, fn, cls = '') => h('button', { class: `btn ${cls}`, attrs: { type: 'button' }, text, on: { click: fn } });
const slotName = (q) => low(SLOTS[q.item.slot][0]);
const reward = (q) => art(itemSvg(q.item, { shape: true }), 'q-ring');

/** Someone on the road, for the map: the person, with their skulls overhead. */
export function questMarker(q, onTap) {
  const b = h('button', { class: `q-marker s${q.skulls}`, attrs: { type: 'button', 'aria-label': `${q.who} wants to talk to you` }, on: { click: onTap } });
  b.innerHTML = `${skullsSvg(q.skulls)}${folkSvg(q.look)}`; // our own drawings only
  return b;
}

/** They tell you what they need. onTake, or onGone when you walk past. */
export function questOffer(stats, q, { onTake, onGone }) {
  const W = worldAt(Math.floor(roadOf(stats).q.length / PER_WORLD));
  const scene = h('div', { class: 'q-scene' });
  for (const [k, c] of Object.entries({ a: W.sky[0], b: W.sky[1], g: W.ground[3], g2: W.ground[1] })) scene.style.setProperty(`--${k}`, c);
  scene.append(art(folkSvg(q.look), 'q-person'), reward(q));
  const btns = h('div', { class: 'party-btns' });
  const story = h('p', { class: 'q-story', text: q.ask });
  const goal = h('p', { class: 'q-goal' }, h('b', { text: 'Goal' }), h('span', { text: goalText(q) }));
  const prize = h('p', { class: 'q-goal' }, h('b', { text: 'Reward' }), h('span', { text: `${q.item.slot === 'chest' ? 'Body' : q.item.slot === 'feet' ? 'A pair of' : 'A'} ${slotName(q)} with ${q.skulls} ${q.skulls === 1 ? 'star' : 'stars'}` }));
  const first = () => { story.textContent = q.ask; goal.hidden = prize.hidden = false; btns.replaceChildren(btn('Take the quest', take, 'primary'), btn('Walk past', sure)); };
  const take = () => { shut(); questsOf(stats).now.took = true; onTake(); };
  const sure = () => {
    story.textContent = `If you walk past, ${q.who} won't be here when you come back, and neither will the ${slotName(q)}. You only get to meet people once.`;
    goal.hidden = prize.hidden = true;
    btns.replaceChildren(btn('Stay and listen', first, 'primary'), btn('Walk past for good', () => { shut(); loseQuest(stats); onGone(); }));
  };
  dialog(q.who, 'q-card', scene, h('div', { class: 'q-who' }, h('h2', { text: q.who }), h('span', { text: q.trade })), art(skullsSvg(q.skulls), 'q-skulls'), story, goal, prize, btns);
  first();
  weather(scene, W.air || W.id, { scale: 0.7, sky: 0.3 });
  play('hop');
  btns.querySelector('.btn').focus({ preventScroll: true });
}

/** Leaving the board: they won't wait. */
export function questLeave(stats, q, { onStay, onGone }) {
  const card = dialog('Leave the quest', 'q-card', art(folkFace(q.look), 'q-face'), h('h2', { text: `Leave ${q.who}?` }), h('p', { text: `They won't be here when you come back, and the ${slotName(q)} goes with them. You can try as often as you like, so there's no hurry.` }),
    h('div', { class: 'party-btns' }, btn('Keep trying', () => { shut(); onStay(); }, 'primary'), btn('Leave for good', () => { shut(); loseQuest(stats); onGone(); })));
  card.querySelector('.btn').focus({ preventScroll: true });
}

/** Under the board: who asked, what for, and what's in it for you. */
export function questPanel(box, q) {
  box.replaceChildren(h('div', { class: 'q-panel' }, art(folkFace(q.look), 'q-face'), h('div', { class: 'q-text' }, h('strong', { text: goalText(q) }), art(skullsSvg(q.skulls), 'q-skulls')), reward(q)));
}

// The chest: plainer or finer with the stars. [wood, dark wood, metal, dark metal]
const CHEST = [null, ['#80603f', '#5a4129', '#8d97a3', '#5c6570'], ['#5e6b48', '#424c32', '#b0a27c', '#75694a'], ['#3f5d78', '#2a4056', '#c3cbd3', '#7d8794'], ['#4c3a63', '#332644', '#d3c2ea', '#8b75ad'], ['#5a2320', '#3b1514', '#f0bd62', '#a8732a']];
function chestSvg(n) {
  const [a, b, m, d] = CHEST[n], p = (path, c, o) => `<path d="${path}" fill="${c}"${o ? ` opacity="${o}"` : ''}/>`;
  const strap = (x) => p(`M${x} 104h16v76h-16Z`, m) + p(`M${x + 10} 104h6v76h-6Z`, d), studs = (y) => [30, 70, 130, 170, 210].map((x) => `<circle cx="${x + 0}" cy="${y}" r="3.400" fill="${m}"/>`).join('');
  const corner = n >= 3 ? p('M12 180V150L42 180ZM228 180V150L198 180Z', m) : '', gem = n >= 4 ? p('M120 118L132 131L120 146L108 131Z', n === 5 ? '#ff7a3c' : '#b78cf0') + p('M120 118L132 131H108Z', '#fff', 0.35) : `<circle cx="120" cy="128" r="6" fill="#17191e"/>${p('M117 130h6l2 13h-10Z', '#17191e')}`;
  return `<svg class="chest" viewBox="0 -40 240 240" aria-hidden="true"><ellipse cx="120" cy="184" rx="124" ry="13" fill="#000" opacity=".45"/>
  <g class="lid-open">${p('M12 100L26 28Q28 18 40 18H200Q212 18 214 28L228 100Z', b)}${p('M28 94L39 34Q41 28 47 28H193Q199 28 201 34L212 94Z', '#14161b')}${p('M52 24h16l-6 76h-16ZM172 24h16l6 76h-16Z', d)}</g>
  <g class="chest-light">${p('M20 100L-60 -40H300L220 100Z', TIER[n], 0.28)}${p('M50 100L20 -40H220L190 100Z', '#fff3d0', 0.4)}</g>
  <g>${p('M12 100H228V180H12Z', a)}${p('M150 100H228V180H12V168H150Z', b)}<path d="M12 128H228M12 154H228" stroke="${b}" stroke-width="2.500"/>${strap(48)}${strap(176)}${corner}${n >= 2 ? studs(110) + studs(174) : ''}${p('M12 100H228V108H12Z', m)}${p('M12 105H228V108H12Z', d)}</g>
  <g class="lid">${p('M12 104V72Q14 34 60 32H180Q226 34 228 72V104Z', a)}${p('M168 32H180Q226 34 228 72V104H150Q176 74 168 32Z', b)}<path d="M14 74H226" stroke="${b}" stroke-width="2.500"/>${p('M48 104V52Q50 34 62 32H76Q64 38 64 56V104ZM176 104V56Q176 38 164 32H178Q190 34 192 52V104Z', m)}${p('M12 96H228V104H12Z', m)}${n === 5 ? p('M84 60Q120 34 156 60Q138 56 120 74Q102 56 84 60Z', m) : ''}</g>
  <g class="chest-lock">${p('M98 96H142V136Q142 152 120 156Q98 152 98 136Z', m)}${p('M126 96H142V136Q142 152 120 156Z', d)}${gem}</g></svg>`;
}

/** You did it: their thanks, the chest, the thing itself, and Bram wearing it. */
export function questWon(stats, q, { rank, onDone, onChange }) {
  const box = h('div', { class: `q-loot s${q.skulls}` }, art(chestSvg(q.skulls), 'q-chest'), art(itemSvg(q.item), 'q-item'));
  const title = h('h2', { text: q.who }), stars = h('div', { class: 'q-stars' }), text = h('p', { text: q.win }), btns = h('div', { class: 'party-btns' });
  dialog(`${q.who}'s reward`, 'q-card won', box, title, stars, text, btns);
  let step = 0;
  const open = () => {
    if (step) return;
    step = 1;
    btns.replaceChildren();
    play('creak');
    box.classList.add('open');
    setTimeout(() => {
      if (!box.isConnected) return;
      play(q.skulls >= 4 ? 'choir' : 'tada');
      treasure(box, { n: 6 + q.skulls * 6 });
      box.classList.add('out');
      title.textContent = q.item.name;
      stars.innerHTML = starsSvg(q.skulls); // our own drawing
      text.textContent = q.item.line;
      btns.replaceChildren(btn('Put it on', wear, 'primary'), btn('Keep it in the bag', done));
      btns.querySelector('.btn').focus({ preventScroll: true });
    }, still() ? 0 : 900);
  };
  const wear = () => {
    putOn(stats, q); onChange();
    play('equip');
    box.replaceChildren(art(heroSvg(rank, { mood: 'star', gear: gearOf(stats) }), 'q-hero flash'));
    text.textContent = `Bram the ${RANKS[rank].name.toLowerCase()}, wearing ${/^The /.test(q.item.name) ? low(q.item.name) : q.item.name}. You can change what he wears on the Achievements page.`;
    btns.replaceChildren(btn('Back to the road', done, 'primary'));
    btns.querySelector('.btn').focus({ preventScroll: true });
  };
  const done = () => { shut(); onDone(); };
  box.addEventListener('click', open);
  btns.append(btn('Open the chest', open, 'primary'));
  if (q.skulls === 5) { lightning(); if (!still()) { play('thunder'); setTimeout(() => play('thunder'), 780); } } else play('good');
  btns.querySelector('.btn').focus({ preventScroll: true });
}

// ---------- the bag, on the Achievements page ----------
export function bagSection(stats, { rank, onChange }) {
  const el = h('section', { class: 'bag', attrs: { id: 'bag', 'aria-label': 'Your bag' } });
  const have = (stats.bag || []).map(questOf).filter(Boolean), gone = Object.values(questsOf(stats).log).filter((x) => x === 2).length;
  el.append(h('div', { class: 'aw-head' }, h('h2', { text: 'Armour and weapons' }), h('span', { text: `${have.length} of ${QUEST_COUNT}` })));
  // the six places on his body
  const worn = h('div', { class: 'worn' });
  for (const slot of SLOT_ORDER) {
    const q = questOf((stats.gear || {})[slot]);
    worn.append(h('button', { class: `worn-slot${q ? '' : ' empty'}`, attrs: { type: 'button', 'data-slot': slot, 'aria-label': q ? `${SLOTS[slot][0]}: ${q.item.name}` : `${SLOTS[slot][0]}: nothing` }, on: { click: () => (q ? itemCard(stats, q, { rank, onChange }) : slotCard(slot, have)) } }, q ? art(itemSvg(q.item), 'worn-pic') : h('i', { class: 'worn-pic' }), h('span', { text: SLOTS[slot][0] })));
  }
  el.append(worn);
  if (!have.length) el.append(h('p', { class: 'fine', text: 'Nothing yet. People turn up on your road now and then, and the ones with a problem on the board pay in armour. More skulls means a harder problem and a better reward.' }));
  const grid = h('div', { class: 'bag-grid' });
  for (const q of have.slice().sort((a, b) => b.skulls - a.skulls)) grid.append(h('button', { class: `loot-tile${wears(stats, q) ? ' on' : ''}`, attrs: { type: 'button', 'data-item': q.id }, on: { click: () => itemCard(stats, q, { rank, onChange }) } }, art(itemSvg(q.item), 'loot-pic'), art(starsSvg(q.skulls), 'loot-stars'), h('strong', { text: q.item.name }), wears(stats, q) ? h('small', { text: 'Wearing it' }) : null));
  el.append(grid);
  if (gone) el.append(h('p', { class: 'fine', text: `${gone} ${gone === 1 ? 'person you walked away from is' : 'people you walked away from are'} gone, and so ${gone === 1 ? 'is their reward' : 'are their rewards'}.` }));
  return el;
}
function slotCard(slot, have) {
  const fits = have.some((q) => q.item.slot === slot), name = SLOTS[slot][0].toLowerCase();
  dialog(SLOTS[slot][0], 'q-card', h('h2', { text: `No ${name} on` }), h('p', { text: fits ? 'He\'s wearing his own. You have one in the bag: tap it below to put it on.' : 'He\'s wearing his own. Someone on the road may have a better one.' }), h('div', { class: 'party-btns' }, btn('Close', shut, 'primary')));
}
/** One thing up close. */
function itemCard(stats, q, { rank, onChange }) {
  const on = wears(stats, q), stage = h('div', { class: `q-loot s${q.skulls} show` }, art(itemSvg(q.item), 'q-item'));
  const change = () => {
    if (on) takeOff(stats, q); else putOn(stats, q);
    play(on ? 'wood' : 'equip');
    onChange();
    if (on) { shut(); return; }
    stage.replaceChildren(art(heroSvg(rank, { mood: 'star', gear: gearOf(stats) }), 'q-hero flash'));
    btns.replaceChildren(btn('Good', shut, 'primary'));
  };
  const btns = h('div', { class: 'party-btns' }, btn(on ? 'Take it off' : 'Put it on', change, 'primary'), btn('Close', shut));
  dialog(q.item.name, 'q-card', stage, h('h2', { text: q.item.name }), art(starsSvg(q.skulls), 'q-stars'), h('p', { text: q.item.line }), h('p', { class: 'q-from', text: `From ${q.who}, ${q.trade}.` }), btns);
}

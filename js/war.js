// The war: in somebody else's land every 50th piece is a battle. Twenty battles take you from the border to the castle.
// The first ones are easy; every one after it is harder. This file keeps the rules and the big screens before and after;
// playing the positions is in trainui.js, the armies are in battlefield.js.
import { h } from './util.js';
import { AWAY, PER_WORLD, ROADS, landAt, placeName, buildAt, roadOf } from './road.js';
import { Field, bannerSvg, figureSvg, hasArmy } from './battlefield.js';
import { still } from './fx.js';
import { play } from './sound.js';
import { sfx } from './sfx.js';

export const EVERY = 50; // pieces from one battle to the next
export const LAND_BATTLES = (PER_WORLD * ROADS) / EVERY; // 20
export const BANNERS = 3; // wrong moves you can afford
const HOME_PIECES = PER_WORLD * ROADS;
const art = (markup, cls) => { const d = h('div', { class: cls }); d.innerHTML = markup; return d; }; // our own drawings only

// ---------- the rules ----------
const at = (n) => HOME_PIECES + (n + 1) * EVERY - ((n + 1) % LAND_BATTLES ? 0 : 1); // the castle has to fall before the last piece of a land
const passed = (stats) => { const n = roadOf(stats).q.length; let k = 0; while (k < AWAY.length * LAND_BATTLES && at(k) <= n) k++; return k; };
/** stats.war = { won: battles won so far, now: { ids: the positions, wave, banners, lost } or null } */
export function warOf(stats) { return stats.war || (stats.war = { won: passed(stats), now: null }); } // whoever was already past a place before there were battles keeps it
/** The battle that stands in your way, or null. n counts from 0 over the whole war. */
export function battleDue(stats) { const w = warOf(stats); return passed(stats) > w.won ? battle(w.won) : null; }
/** Pieces until the next battle; null at home and past the last land. */
export function toBattle(stats) { const n = roadOf(stats).q.length, w = warOf(stats); if (n < HOME_PIECES || w.won >= AWAY.length * LAND_BATTLES) return null; return Math.max(0, at(w.won) - n); }
export function battle(n) {
  const L = AWAY[Math.floor(n / LAND_BATTLES)], k = n % LAND_BATTLES, road = ROADS * (Math.floor(n / LAND_BATTLES) + 1) + Math.floor(((k + 1) * EVERY - 1) / PER_WORLD), last = k === LAND_BATTLES - 1;
  return { n, k, road, land: L, last, waves: last ? 5 : k >= 12 ? 3 : k >= 5 ? 2 : 1, name: last ? `The siege of ${buildAt(road).name.replace(/^The /, 'the ')}` : `The battle for ${placeName(road)}`, line: (LINES[L.kind || 'delta'] || [])[k] || '' };
}
/** How hard: from well under your own level at the border to well over it at the castle, and a little more in every land. */
export function strength(b, wave, rating, lost = 0) { return Math.round(Math.max(500, Math.min(2700, rating - 250 + b.k * 30 + Math.floor(b.n / LAND_BATTLES) * 50 + wave * 45 - Math.min(160, lost * 40)))); }
export function winBattle(stats) { const w = warOf(stats); w.won++; w.now = null; }
export function loseBattle(stats) { const w = warOf(stats); w.now = { ids: null, wave: 0, banners: BANNERS, lost: ((w.now && w.now.lost) || 0) + 1 }; }
export const landsTaken = (stats) => Math.floor(warOf(stats).won / LAND_BATTLES);

/** What your scouts say before each battle. */
const LINES = {
  delta: ['Twelve of them, up to the knees in brown water. They haven\'t seen us yet. They\'ve smelled us, though.', 'They took the ladders in overnight. All two hundred of them.', 'The plum boats are gone. The archers are standing where the trees were.', 'They\'ve got a man on every roof, and every roof is a boat.', 'It\'s raining upwards, or it looks like it. Keep your bowstrings under your hat.', 'The market has packed up. When people here stop selling, it\'s serious.', 'They want us in the tunnel. That\'s a good reason not to go in the tunnel.', 'There\'s pepper on the wind. Tie something over your face before they come.', 'They hold the only hill in the kingdom. All eleven feet of it.', 'They broke four hundred bottles on the road. Mind the horses.', 'They\'ve learned to walk in step on stilts. I don\'t like it either.', 'They come at night, and they don\'t splash.', 'Everything here blooms at once tomorrow. We should have won by then.', 'The herons left an hour ago. Herons know.', 'They\'ve lit no lamps. They want us to do that for them.', 'Her own guard now. White masks. They don\'t shoot twice.', 'Every bridge is glass from here. They\'ve taken their boots off.', 'They\'ve flooded the lower gardens. It was that or us.', 'She\'s watching from the dome. Her archers know it.', 'This is the last water. Behind it there\'s only her.'],
  even: ['They counted us from the wall, and then sent out exactly as many.', 'They don\'t shout. It\'s worse.', 'Four rows of ten. When one falls, the rest move up. They\'ve practised it since school.', 'They\'ve levelled the field for us. It\'s only fair, they said.', 'You can\'t tell the captain from the cook. I think that\'s the idea.', 'They\'ve cut the hedges to chest height. Their chest, not ours.', 'They stop for lunch at twelve. So will we, I suppose.', 'They\'ve taken the bridge apart and stacked it by size.', 'Same shield, same step, same face. My eyes hurt.', 'They\'re behind the brick rows. The rows are very straight. Look for the one that isn\'t.', 'They\'ve got a windmill full of men. It\'s going round very slowly.', 'Two villages, one army. Neither will say which.', 'They\'ve carried their packs up the hill. All of it. For the exercise.', 'They sent our wounded back washed and bandaged. Then they formed up again.', 'They\'re turning the cows out. There\'s a bell in there somewhere.', 'The ninth row is the one to watch. The others keep looking back at it.', 'They\'ve run out of spears, so everybody has half of one.', 'The far hedge. They\'ve never let anybody touch it.', 'All of them are out now. The clerks too. They\'re holding the pens like knives.', 'Two hundred and twelve windows, and a man in every one of them.'],
  steppe: ['Dust, a long way off. It\'s coming at a gallop.', 'They rode round us three times in the night, for fun.', 'They only whistled, and the whole line turned. I\'d like one of those.', 'They\'ve sent the young ones. The young ones haven\'t learned to be tired.', 'If they run away, don\'t follow. That\'s when it starts.', 'They\'ve let the grass burn, and they\'re coming through the smoke.', 'There\'s no wall to climb and no gate to break. There\'s only them.', 'The ground\'s shaking and I can\'t see anyone.', 'They\'re riding with the sun behind them. They\'ve known about the sun for longer than we have.', 'Nobody\'s ever counted them but her. She says there are enough.', 'They\'ve taught the horses to lie down. That isn\'t a meadow.', 'It\'s a wedge. The girl at the front can\'t be more than sixteen.', 'The wolves are following them, for the leftovers. We\'re the leftovers.', 'They\'ve taken down their tents. They don\'t mean to sleep tonight.', 'Eleven fires, and now a twelfth. They\'re telling somebody about us.', 'The mares are in it now. The mares bite.', 'They left us the well. They want us slow.', 'She\'s riding with them. No helmet. You\'ll know her by the plait.', 'They\'ve closed up knee to knee. You couldn\'t get a letter through.', 'Nine gates, all of them open. I\'ve never seen anything less inviting.'],
  arches: ['Six of them and a table. They\'d like to see some papers first.', 'They charged us a penny each to line up.', 'The pikes are longer than the street. They had to come out one at a time.', 'They keep in step without a drum. There\'s somebody counting, very politely.', 'They\'ve closed the lower lock. The river\'s coming to look for us.', 'A captain rode over to ask if the hour suited us.', 'They\'re on the towpath, four deep, and there\'s nowhere to stand but the water.', 'They\'ve put the pikes down low. It looks like a comb, and we\'re the hair.', 'Not one of them has asked what it\'s for. I asked mine. He didn\'t know either.', 'They repaired the bridge we broke. Then they formed up on it.', 'There are boats behind the reeds. The heron flew off, and the heron never flies off.', 'They\'ve had orders from the king. They all looked at their boots when they said it.', 'They fight till six and then they lock up. We\'ve got till six.', 'Every pike\'s been polished. There\'s a man who does it, and a man who checks.', 'They\'ve been paid, fed and rested. I\'ve never been so worried.', 'The council\'s own guard. They won\'t meet anybody\'s eye.', 'They\'re holding all five arches. You can hear them breathing under the road.', 'They\'ve rung the bell. It\'s the one that nobody\'s allowed to explain.', 'There\'s a figure on the balcony, waving. He hasn\'t stopped since breakfast.', 'The gate\'s shut, the bridge is full, and somebody up there would very much like us to win.'],
  hedge: ['They haven\'t sent an army. They\'ve sent a hedge.', 'We marched round a corner, and we met ourselves coming the other way.', 'Six foresters and a wheelbarrow. The wheelbarrow\'s got bandages in it.', 'The lads have been told not to eat the berries. Three lads have eaten the berries.', 'It wasn\'t there last night. It\'s twelve feet high and it\'s got a nest in it.', 'They pulled Corporal Finch out of a ditch, brushed him off, and pushed him back at us.', 'If you hear branches and there\'s no wind, lie down.', 'They\'ve stuck little flags in the ground where we\'re going to trip.', 'The scouts went left. The scouts have come back from the right.', 'There are holly bushes on the ridge. There weren\'t any holly bushes on the ridge.', 'They\'ve asked us how many we\'ll be for supper. I said it depends.', 'That wood\'s closer than it was. I\'ve marked a stone. The stone\'s gone.', 'The brambles have got the drum. We\'ll have to clap.', 'They know the paths, because the paths tell them.', 'I sent a man up a tree to look. The tree\'s walked off with him.', 'They\'re not smiling today. This is somebody\'s garden.', 'Hold hands. I mean it. Everybody hold hands.', 'It\'s closing up behind us. That\'s the first time it\'s done that.', 'The queen\'s on the wall with a ladle. She says she\'s sorry about this.', 'It\'s all one plant, the towers and all. And it\'s awake.'],
};

// ---------- the big screens ----------
let shown = null;
function screen(b, cls, field, ...kids) {
  close();
  const pic = h('div', { class: 'war-pic' }), card = h('div', { class: 'war-card' }, ...kids), el = h('div', { class: `party war ${cls}`, attrs: { role: 'dialog', 'aria-modal': 'true', 'aria-label': b.name } }, pic, card);
  document.body.append(el); el.style.setProperty('--card', `${card.offsetHeight}px`); // the armies get the room above the words
  shown = { el, field: hasArmy(b.land.kind || 'delta') ? new Field(pic, { road: b.road, foe: b.land.kind || 'delta', tall: true, rows: 5, cols: 4, ...field }) : null };
  return { el, card, field: shown.field };
}
function close() { if (!shown) return; if (shown.field) shown.field.stop(); shown.el.remove(); shown = null; }
const btn = (text, fn, cls = '') => h('button', { class: `btn ${cls}`, attrs: { type: 'button' }, text, on: { click: fn } });
const plural = (n, w) => `${n} ${w}${n === 1 ? '' : 's'}`;

/** They come on over the hill. onFight, or onLater to go back to the road. */
export function battleIntro(stats, b, { onFight, onLater }) {
  const w = warOf(stats), back = w.now && w.now.ids; // you were here before and left
  const fight = btn(back ? 'Back to the battle' : 'Give the order', () => { if (!s.el.isConnected) return; play('horn'); close(); onFight(); }, 'primary');
  const s = screen(b, 'intro', { apart: !back }, h('span', { class: 'war-kicker', text: `${b.land.name}, battle ${b.k + 1} of ${LAND_BATTLES}` }), h('h2', { text: b.name }), h('p', { class: 'war-line', text: b.line }),
    h('p', { class: 'war-rule', text: `${b.waves === 1 ? 'One position to win.' : `${b.waves} positions to win, one after the other.`} You have ${BANNERS} banners, and a wrong move costs one.` }), h('div', { class: 'party-btns' }, fight, btn('Not now', () => { close(); onLater(); })));
  if (s.field) { if (still() || back) s.field.meet(); else { s.field.advance(); play('horn'); } }
  fight.focus({ preventScroll: true });
}
/** The field is yours, or theirs. */
export function battleEnd(stats, b, { won, onNext, onLater }) {
  const left = LAND_BATTLES - 1 - b.k, taken = won && b.last;
  const kids = won ? [h('span', { class: 'war-kicker', text: taken ? `${b.land.name} has fallen` : 'Victory' }), h('h2', { text: taken ? `You stand before ${buildAt(b.road).name.replace(/^The /, 'the ')}` : `You hold ${placeName(b.road)}` }), art(bannerSvg(b.land.kind || 'delta'), 'war-prize'), h('p', { class: 'war-line', text: taken ? 'The last of them lay down their arms. The doors are open. One more piece, and it\'s yours.' : `You bring home one of their banners. ${plural(left, 'battle')} left in ${b.land.name}, and they'll be harder.` })]
    : [h('span', { class: 'war-kicker', text: 'Beaten back' }), h('h2', { text: 'Your line broke' }), h('p', { class: 'war-line', text: 'Nobody won a kingdom without running once. Catch your breath and go again. The positions will be new ones.' })];
  const go = btn(won ? 'On with the road' : 'Fight again', () => { close(); onNext(); }, 'primary');
  const s = screen(b, won ? 'won' : 'lost', {}, ...kids, h('div', { class: 'party-btns' }, go, won ? null : btn('Not now', () => { close(); onLater(); })));
  if (s.field) setTimeout(() => { if (s.field.dead) return; s.field.rout(won ? -1 : 1); }, still() ? 0 : 650);
  play(won ? 'horn' : 'march'); if (won) { setTimeout(() => play('crowd'), 1500); if (taken) setTimeout(() => sfx('ring', 0.9), 2100); }
  go.focus({ preventScroll: true });
}

/** Leaving in the middle. */
export function battleLeave(b, { onStay, onGo }) {
  const el = h('div', { class: 'party', attrs: { role: 'dialog', 'aria-modal': 'true', 'aria-label': 'Leave the battle' } }), shut = () => el.remove();
  el.append(h('div', { class: 'party-card q-card truce' }, h('h2', { text: 'Call a truce?' }), h('p', { text: `Both armies wait where they are. The road doesn't go on until you've won ${b.name.replace(/^The/, 'the')}.` }), h('div', { class: 'party-btns' }, btn('Fight on', () => { shut(); onStay(); }, 'primary'), btn('Leave for now', () => { shut(); onGo(); }))));
  document.body.append(el); el.querySelector('.btn').focus({ preventScroll: true });
}

/** The strip under the board: both armies, your banners, and how far you are. */
export class BattleStrip {
  constructor(box, b) { this.box = box; this.b = b; box.replaceChildren(); this.field = hasArmy(b.land.kind || 'delta') ? new Field(box, { road: b.road, foe: b.land.kind || 'delta', rows: 3, cols: 4 }) : null; this.flags = h('div', { class: 'war-flags' }); this.waves = h('span', { class: 'war-waves' }); box.append(this.flags, this.waves); }
  show(banners, wave) {
    this.flags.innerHTML = Array.from({ length: BANNERS }, (_, i) => bannerSvg('', i >= banners)).join(''); this.flags.setAttribute('role', 'img'); this.flags.setAttribute('aria-label', `${banners} of ${BANNERS} banners left`);
    this.waves.textContent = this.b.waves > 1 ? `Charge ${Math.min(wave + 1, this.b.waves)} of ${this.b.waves}` : '';
  }
  stop() { if (this.field) this.field.stop(); }
}

/** On the road map: crossed banners where the next battle will be. */
export function battleMarker(b, onTap) {
  const m = h('button', { class: 'war-marker', attrs: { type: 'button', 'aria-label': b.name }, on: { click: onTap } }); m.append(art(figureSvg(b.land.kind || 'delta'), 'war-foe'), art(bannerSvg(b.land.kind || 'delta'), 'war-flag')); return m;
}

/** The banners you've taken, on the Achievements page. */
export function bannerSection(stats) {
  const w = warOf(stats); if (roadOf(stats).q.length < HOME_PIECES) return null;
  const el = h('section', { class: 'bag wars' }); el.append(h('div', { class: 'aw-head' }, h('h2', { text: 'Banners taken' }), h('span', { text: `${w.won} of ${AWAY.length * LAND_BATTLES}` })));
  AWAY.forEach((L, i) => { const got = Math.max(0, Math.min(LAND_BATTLES, w.won - i * LAND_BATTLES)); if (i && !got) return; el.append(h('p', { class: 'fine', text: `${L.name}, ${got} of ${LAND_BATTLES}` }), art(Array.from({ length: LAND_BATTLES }, (_, k) => `<i class="${k < got ? '' : 'no'}">${bannerSvg(L.kind || 'delta')}</i>`).join(''), 'war-row')); });
  return el;
}

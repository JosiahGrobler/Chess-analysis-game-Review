// Achievements: badges you earn on the puzzle road. Everything is worked out from your saved progress, so
// badges you had already earned before this page existed are there from the start.
// Pictures are drawn here from constants and numbers only.
import { h } from './util.js';
import { homeSvg, HOME_STYLE, BUILDS } from './realm.js';
import { heroSvg, RANKS, rankAt, nextRankAt } from './hero.js';
import { bagSection, gearOf, questsOf, questOf } from './quests.js';
import { AWAY, PER_WORLD, ROADS, roadOf, buildAt, loosePiece } from './road.js';
import { warOf, LAND_BATTLES } from './war.js';
import { conquest, raiseBram } from './atlas.js';
import { bramSvg, flagSvg, blankSvg, STAGES, nextStage } from './flags.js';

const f1 = (n) => Math.round(n * 10) / 10;
const count = (q, m) => { let n = 0; for (const x of q) if (x === m) n++; return n; };
const feats = (s) => s.feats || (s.feats = {});
export const roadsDone = (s) => Math.min(ROADS, Math.floor(roadOf(s).q.length / PER_WORLD));
export const heroRank = (s) => rankAt(roadsDone(s));
const roadMedals = (s, k) => roadOf(s).q.slice(k * PER_WORLD, (k + 1) * PER_WORLD);
const allDiamond = (s, k) => { const q = roadMedals(s, k); return q.length === PER_WORLD && count(q, 'D') === PER_WORLD; };
const diamondRoads = (s) => { let n = 0; for (let k = 0; k < roadsDone(s); k++) if (allDiamond(s, k)) n++; return n; };

// ---------- the list ----------
/** Home and rank badges: one for every time your home becomes something bigger. */
const HOMES = [[4, 'A door that closes', 'Build the cottage'], [7, 'Set in stone', 'Build the stone cottage'], [10, 'Salt of the earth', 'Build the farmhouse'], [16, 'The big house', 'Build the manor'], [22, 'Four floors up', 'Build the tower house'], [28, 'Stronghold', 'Build the keep'], [34, 'My lord', 'Build the castle'], [40, 'Letters from kings', 'Build the great castle'], [46, 'Three days away', 'Build the citadel'], [50, 'From rags to crown', 'Build the throne room']];
const F = (id, name, how, metal, art, get, need) => ({ id, name, how, metal, art, get, need, group: 'feats' });
const AWARDS = [
  ...HOMES.map(([n, name, how], i) => ({ id: `home${n}`, name, how, group: 'home', metal: i < 3 ? 'B' : i < 6 ? 'S' : i < 9 ? 'G' : 'D', home: n, get: roadsDone, need: n })),
  F('d1', 'First light', 'Earn a diamond piece', 'B', 'gem', (s) => count(roadOf(s).q, 'D'), 1),
  F('d100', 'A pocket of diamonds', 'Earn 100 diamond pieces', 'S', 'gems', (s) => count(roadOf(s).q, 'D'), 100),
  F('d500', 'The diamond road', 'Earn 500 diamond pieces', 'G', 'gems', (s) => count(roadOf(s).q, 'D'), 500),
  F('dr1', 'Flawless road', 'Turn a whole road of 20 into diamond', 'S', 'road', diamondRoads, 1),
  F('dr10', 'Ten perfect roads', 'Turn 10 roads into diamond', 'G', 'road', diamondRoads, 10),
  F('dr50', 'Nothing left to polish', 'Turn all 50 roads into diamond', 'D', 'road', diamondRoads, 50),
  F('st5', 'Warming up', 'Solve 5 in a row with no wrong move', 'B', 'flame', (s) => s.best || 0, 5),
  F('st10', 'On fire', 'Solve 10 in a row with no wrong move', 'S', 'flame', (s) => s.best || 0, 10),
  F('st25', 'Untouchable', 'Solve 25 in a row with no wrong move', 'G', 'flame', (s) => s.best || 0, 25),
  F('p10', 'First steps', 'Put 10 pieces on the road', 'B', 'boot', (s) => roadOf(s).q.length, 10),
  F('p250', 'Worn-out boots', 'Put 250 pieces on the road', 'S', 'boot', (s) => roadOf(s).q.length, 250),
  F('p1000', 'A thousand stones', 'Put 1,000 pieces on the road', 'G', 'boot', (s) => roadOf(s).q.length, 1000),
  F('fl1', 'Ten out of ten', 'Finish a set of 10, all diamond', 'S', 'target', (s) => feats(s).flawless || 0, 1),
  F('fl10', 'Cold precision', 'Finish 10 sets, all diamond', 'G', 'target', (s) => feats(s).flawless || 0, 10),
  F('re1', 'Second chance', 'Replay a piece and make it diamond', 'B', 'again', (s) => feats(s).polished || 0, 1),
  F('re50', 'The polisher', 'Make 50 pieces diamond by replaying', 'G', 'again', (s) => feats(s).polished || 0, 50),
  F('r1300', 'Climber', 'Reach a puzzle rating of 1300', 'B', 'peak', (s) => peak(s), 1300),
  F('r1500', 'Ridge walker', 'Reach a puzzle rating of 1500', 'S', 'peak', (s) => peak(s), 1500),
  F('r1800', 'Thin air', 'Reach a puzzle rating of 1800', 'G', 'peak', (s) => peak(s), 1800),
  F('r2100', 'The summit', 'Reach a puzzle rating of 2100', 'D', 'peak', (s) => peak(s), 2100),
  F('w1', 'Revenge', 'Win a game against Stockfish', 'S', 'swords', (s) => feats(s).wins || 0, 1),
  F('w10', 'Old scores settled', 'Win 10 games against Stockfish', 'G', 'swords', (s) => feats(s).wins || 0, 10),
  F('o1', 'By the book', 'Practise an opening to the end', 'B', 'book', (s) => Object.keys(feats(s).openings || {}).length, 1),
  F('o10', 'The scholar', 'Practise 10 different openings to the end', 'G', 'book', (s) => Object.keys(feats(s).openings || {}).length, 10),
  F('b1', 'First over the wall', 'Win a battle', 'B', 'banner', battles, 1),
  F('b10', 'They hear you coming', 'Win 10 battles', 'S', 'banner', battles, 10),
  F('b20', 'A second crown', 'Win all 20 battles of a land', 'G', 'banner', battles, 20),
  F('b60', 'The long war', 'Win 60 battles', 'D', 'banner', battles, 60),
  F('b3f', 'Not a banner lost', 'Win 5 battles without one wrong move', 'G', 'swords', (s) => feats(s).unbroken || 0, 5),
  F('q1', 'A favour done', 'Finish a side quest', 'B', 'chest', (s) => won(s).length, 1),
  F('q10', 'Known on the road', 'Finish 10 side quests', 'S', 'chest', (s) => won(s).length, 10),
  F('q30', 'They ask for you by name', 'Finish 30 side quests', 'G', 'chest', (s) => won(s).length, 30),
  F('qset', 'Dressed for trouble', 'Wear a reward in all six places', 'S', 'helm', (s) => Object.keys(s.gear || {}).length, 6),
  F('qs4', 'Four skulls', 'Finish a quest with 4 skulls', 'G', 'skull', (s) => won(s).filter((q) => q.skulls >= 4).length, 1),
  F('qs5', 'Lightning struck', 'Finish a quest with 5 skulls', 'D', 'skull', (s) => won(s).filter((q) => q.skulls === 5).length, 1),
  F('qs5all', 'They tell stories about you', 'Finish 5 quests with 5 skulls', 'D', 'skull', (s) => won(s).filter((q) => q.skulls === 5).length, 5),
];
function battles(s) { return (s.war && s.war.taken) || 0; } // only the ones you fought
const won = (s) => Object.entries(questsOf(s).log).filter(([, r]) => r === 1).map(([id]) => questOf(id)).filter(Boolean);
const peak = (s) => (s.games >= 10 ? Math.max(s.peak || 0, s.rating || 0) : 0);

/** Count something that happened: flawless sets, pieces made diamond by replaying, wins, openings (by name). */
export function addFeat(stats, what, key = null) {
  const f = feats(stats);
  if (key != null) { f[what] = f[what] || {}; f[what][key] = 1; } else f[what] = (f[what] || 0) + 1;
}

/** Badges earned since last time, best news last. The very first look returns nothing new but a count. */
export function newAwards(stats) {
  const firstLook = !stats.awards;
  const got = stats.awards || (stats.awards = {});
  if (peak(stats) > (stats.peak || 0)) stats.peak = peak(stats);
  const fresh = [];
  for (const a of AWARDS) if (!got[a.id] && a.get(stats) >= a.need) { got[a.id] = Date.now(); fresh.push(a); }
  for (let k = 0; k < roadsDone(stats); k++) {
    if (!got[`road${k}`]) { got[`road${k}`] = Date.now(); fresh.push(roadAward(stats, k)); }
    if (!got[`dia${k}`] && allDiamond(stats, k)) { got[`dia${k}`] = Date.now(); fresh.push({ ...roadAward(stats, k), name: `Road ${k + 1}, all diamond` }); }
  }
  return { fresh: firstLook ? [] : fresh, before: firstLook ? fresh.length : 0 };
}
const roadAward = (stats, k) => ({ id: `road${k}`, road: k, name: `Road ${k + 1}: ${low(buildAt(k).name)}`, group: 'roads', metal: allDiamond(stats, k) ? 'D' : 'G' });
const low = (s) => s.charAt(0).toLowerCase() + s.slice(1);

// ---------- drawing ----------
const METAL = { B: ['#c98552', '#8a5230', '#5a331d'], S: ['#d3dae0', '#97a2ad', '#59636e'], G: ['#efc873', '#bd8f3b', '#74541d'], D: ['#d3f1fa', '#7fc4dc', '#35748c'], X: ['#4a515c', '#363c46', '#22262d'] };
const FIELD = { gem: '#24465a', gems: '#24465a', road: '#2b4a43', flame: '#4d2820', boot: '#46382a', target: '#3c2230', again: '#2c3b57', peak: '#2b3f55', swords: '#4b2425', book: '#2f4632', chest: '#33402f', helm: '#3a3550', skull: '#3b1d1d', banner: '#2c3a2c' };
const star = (x, y, r, n = 5, k = 0.45) => { let d = ''; for (let i = 0; i < n * 2; i++) { const a = (i / (n * 2)) * Math.PI * 2 - Math.PI / 2, q = i % 2 ? r * k : r; d += `${i ? 'L' : 'M'}${f1(x + Math.cos(a) * q)} ${f1(y + Math.sin(a) * q)}`; } return d + 'Z'; };
const p = (d, c, o) => `<path d="${d}" fill="${c}"${o ? ` opacity="${o}"` : ''}/>`;
const cut = (x, y, r) => `<g transform="translate(${x} ${y}) scale(${r / 10})">${p('M-6 -7H6L10.5 -2L0 10L-10.5 -2Z', '#8fd3ea')}${p('M-6 -7H6L3.5 -2H-3.500ZM-10.5 -2H-3.500L0 10Z', '#dff6fd')}${p('M10.5 -2H3.500L0 10Z', '#4fa3c2')}</g>`;
const ART = {
  gem: () => cut(60, 56, 25),
  gems: () => cut(43, 48, 15) + cut(77, 48, 15) + cut(60, 70, 20),
  flame: () => p('M62 24C66 42 40 48 40 70C40 84 49 92 61 92C73 92 81 83 81 71C81 62 77 56 73 51C72 57 69 60 65 62C68 47 67 34 62 24Z', '#e8743b') + p('M62 58C63 68 51 70 51 80C51 87 55 91 61 91C67 91 71 87 71 80C71 75 69 72 67 70C66 73 64 74 62 75C64 69 64 63 62 58Z', '#ffd27a'),
  boot: () => p('M46 26H68L67 58Q70 66 84 68Q92 71 91 82H45Z', '#a8764a') + p('M58 26H68L67 58Q70 66 84 68Q92 71 91 82H66Q58 60 58 26Z', '#7b5233') + p('M43 80H93V89H43Z', '#35261c') + p('M44 24H70V33H44Z', '#d8b98a') + `<path d="M50 42h14M50 50h14M52 58h13" stroke="#e8d2ad" stroke-width="2.4" stroke-linecap="round"/>`,
  target: () => '<circle cx="60" cy="58" r="31" fill="#efe6d6"/><circle cx="60" cy="58" r="23" fill="#b8443c"/><circle cx="60" cy="58" r="15" fill="#efe6d6"/><circle cx="60" cy="58" r="7" fill="#b8443c"/><path d="M61 57L88 28" stroke="#2b2320" stroke-width="3.4" stroke-linecap="round"/>' + p('M86 20L87 29L96 30L103 21L95 21L94 13Z', '#e8c06a'),
  again: () => `<g transform="translate(29 27) scale(.62)">${loosePiece('D').replace(/<\/?svg[^>]*>/g, '')}</g><path d="M33 40A33 33 0 0 1 88 44M88 76A33 33 0 0 1 32 74" fill="none" stroke="#e8c06a" stroke-width="5" stroke-linecap="round"/>${p('M95 38L88 54L78 42Z', '#e8c06a')}${p('M25 80L32 64L42 76Z', '#e8c06a')}`,
  peak: () => p('M18 88L48 38L58 52L70 30L102 88Z', '#8ba1b3') + p('M70 30L102 88H66L74 60Z', '#5e7486') + p('M70 30L81 50L74 47L70 54L64 45L60 49Z', '#f2f6f8') + p('M48 38L56 50L50 52L46 48L41 51Z', '#f2f6f8') + `<path d="M70 32V14" stroke="#2b2320" stroke-width="2.4"/>` + p('M70 13L86 18L70 24Z', '#c24a41'),
  swords: () => ['', 'translate(120 0) scale(-1 1)'].map((t) => `<g transform="${t}"><g transform="rotate(45 60 58)">${p('M56 74V20L60 11L64 20V74Z', '#aab6c1')}${p('M56 74V20L60 11V74Z', '#e6edf2')}${p('M47 72H73V78H47Z', '#e8c06a')}${p('M57.5 78H62.500V92H57.500Z', '#5b4030')}<circle cx="60" cy="95" r="4" fill="#e8c06a"/></g></g>`).join(''),
  banner: () => `<path d="M40 100V20" stroke="#c9b48a" stroke-width="5" stroke-linecap="round"/>${p('M42 24Q58 16 72 24T98 24V62Q86 68 72 62T42 62Z', '#b8443c')}${p('M72 24T98 24V62Q86 68 72 62Z', '#8e2a2e')}${p('M57 52L54 36L62 42L69 32L76 42L84 36L81 52Z', '#f0cd84')}`,
  book: () => p('M22 34Q42 26 60 36V86Q42 77 22 84Z', '#efe6d6') + p('M98 34Q78 26 60 36V86Q78 77 98 84Z', '#d3c7b0') + `<path d="M30 43Q42 39 53 44M30 52Q42 48 53 53M30 61Q42 57 53 62" stroke="#8d7f69" stroke-width="2.4" fill="none" stroke-linecap="round"/>` + p('M79 43a6 6 0 0 1 4 10.500q4 5 5 11.500h-18q1 -6.5 5 -11.500a6 6 0 0 1 4 -10.500Z', '#35302a') + p('M18 34L22 34V84Q42 77 60 86Q78 77 98 84V34H102V92Q78 84 60 93Q42 84 18 92Z', '#7a3b34'),
  chest: () => p('M26 58V48Q28 30 46 30H74Q92 30 94 48V58Z', '#9a7148') + p('M74 30Q92 30 94 48V58H70Q78 44 74 30Z', '#6d4d30') + p('M26 60H94V90H26Z', '#8a643f') + p('M66 60H94V90H26V84H66Z', '#5e4229') + p('M26 55H94V62H26ZM38 30H47V90H38ZM73 30H82V90H73Z', '#e0b45e') + p('M53 54H67V68Q67 75 60 77Q53 75 53 68Z', '#f3d38e') + '<circle cx="60" cy="64" r="3.4" fill="#2b2320"/>',
  helm: () => p('M36 62Q34 26 60 22Q86 26 84 62L80 90L66 94V66H54V94L40 90Z', '#c3cbd3') + p('M62 22Q86 26 84 62L80 90L66 94V66H62Z', '#8792a0') + p('M34 54H86V63H34Z', '#e8c06a') + p('M57 20H63V54H57Z', '#e8c06a') + p('M60 20Q74 6 92 16Q80 18 76 28Q68 22 60 24Z', '#b5423d'),
  skull: () => p('M60 22C38 22 30 37 30 52C30 63 36 68 42 71L44 88H76L78 71C84 68 90 63 90 52C90 37 82 22 60 22Z', '#ece5d6') + p('M62 22C82 22 90 37 90 52C90 63 84 68 78 71L76 88H64Q78 58 62 22Z', '#b9b0a0') + p('M39 50Q47 42 55 50Q56 62 47 62Q38 61 39 50ZM81 50Q73 42 65 50Q64 62 73 62Q82 61 81 50Z', '#e8674a') + p('M60 60L55 70H65Z', '#2b1616') + '<path d="M52 76V88M60 76V88M68 76V88" stroke="#2b1616" stroke-width="2.6"/>',
  road: () => p('M46 92Q28 74 58 62Q86 52 62 40Q50 34 58 24L66 24Q62 33 74 39Q102 54 74 66Q52 76 74 92Z', '#8fd3ea') + `<path d="M59 92Q36 74 65 64Q92 54 68 40Q57 34 62 24" stroke="#fff" stroke-opacity=".75" stroke-width="2" stroke-dasharray="5 4" fill="none"/>` + cut(32, 42, 9) + cut(92, 80, 8),
};
let uid = 0;
/** One badge. on: earned or not. */
export function badgeSvg(a, on = true) {
  const id = `bd${++uid}`, M = METAL[on ? a.metal : 'X'];
  if (a.road != null) { // road plaques: a stone tablet with the road's number
    const dia = on && a.metal === 'D';
    return `<svg class="badge${on ? '' : ' off'}" viewBox="0 0 120 124" aria-hidden="true">${p('M12 116V52Q12 8 60 6Q108 8 108 52V116Z', M[2])}${p('M12 110V50Q12 6 60 4Q108 6 108 50V110Z', M[1])}${p('M12 110V50Q12 6 60 4V110Z', M[0])}${p('M21 102V52Q21 15 60 13Q99 15 99 52V102Z', dia ? '#24465a' : on ? '#353a3d' : '#1c2026')}<text x="60" y="${dia ? 84 : 78}" text-anchor="middle" class="bn" fill="${on ? M[0] : '#59616d'}">${a.road + 1}</text>${dia ? cut(60, 34, 11) : ''}</svg>`;
  }
  const inner = a.home != null
    ? `<rect width="120" height="120" fill="${on ? '#6f98a5' : '#30363f'}"/><circle cx="84" cy="34" r="8" fill="#ffe9b8" opacity="${on ? 1 : 0.2}"/><path d="M0 78Q60 66 120 78V120H0Z" fill="${on ? '#4c7059' : '#262b32'}"/><g transform="translate(60 ${a.home >= 28 ? 92 : 88}) scale(${[[46, 0.33], [34, 0.42], [22, 0.6], [16, 0.9], [10, 1.05], [0, 1.4]].find(([n]) => a.home >= n)[1]})"${on ? '' : ' opacity=".22"'}>${homeSvg(a.home, HOME_STYLE)}</g>`
    : `<rect width="120" height="120" fill="${on ? FIELD[a.art] : '#1c2026'}"/>${on ? p('M60 58L20 -10H100Z', '#fff', 0.05) : ''}<g${on ? '' : ' opacity=".16"'}>${ART[a.art]()}</g>`;
  const teeth = star(60, 58, 57, 24, 0.93);
  return `<svg class="badge${on ? '' : ' off'}" viewBox="0 0 120 ${on ? 138 : 120}" aria-hidden="true"><defs><clipPath id="${id}"><circle cx="60" cy="58" r="42"/></clipPath></defs>
  ${on ? p('M30 92L18 134L36 126L46 138L58 100Z', '#8f3230') + p('M90 92L102 134L84 126L74 138L62 100Z', '#b5423d') : ''}
  <path d="${teeth}" transform="translate(0 4)" fill="${M[2]}"/><path d="${teeth}" fill="${M[1]}"/><path d="M60 58L17 95A57 57 0 0 1 97 15Z" fill="${M[0]}" opacity=".55"/><circle cx="60" cy="58" r="48.5" fill="${M[0]}"/><circle cx="60" cy="58" r="44" fill="${M[2]}"/>
  <g clip-path="url(#${id})">${inner}${on ? p('M10 10Q60 -4 112 14Q70 26 18 66Z', '#fff', 0.1) : ''}</g></svg>`.replace(/(\.\d)00\b/g, '$1');
}
function art(markup, cls) { const d = h('div', { class: cls }); d.innerHTML = markup; return d; } // our own drawings only

// ---------- the page ----------
export function renderAwards(box, stats, { onReplay, onPlay, onChange = () => {} }) {
  newAwards(stats);
  queue = [];
  document.querySelector('.aw-note')?.remove();
  showing = false;
  box.textContent = '';
  const colours = raiseBram(stats), n = roadsDone(stats), rank = rankAt(n), R = RANKS[rank], next = nextRankAt(rank);
  const got = AWARDS.filter((a) => a.get(stats) >= a.need).length + n + diamondRoads(stats);
  box.append(h('section', { class: 'hero-card' },
    art(heroSvg(rank, { mood: 'cool', gear: gearOf(stats) }), 'hero-pic'),
    h('div', { class: 'hero-text' }, h('h2', { text: `Bram the ${R.name.toLowerCase()}` }), h('p', { text: `${R.look}.` }),
      next == null ? h('p', { class: 'hero-next', text: 'He started barefoot. Look at him now.' }) : h('p', { class: 'hero-next', text: `${RANKS[rank + 1].name} when you build ${low(buildAt(next - 1).name)}: ${next - n} more ${next - n === 1 ? 'road' : 'roads'}.` }),
      next == null ? null : bar(roadOf(stats).q.length - (rank ? lastAt(rank) * PER_WORLD : 0), (next - lastAt(rank)) * PER_WORLD))));
  const bag = () => bagSection(stats, { rank, onChange: () => { onChange(); box.querySelector('.hero-pic').innerHTML = heroSvg(rank, { mood: 'cool', gear: gearOf(stats) }); box.querySelector('#bag').replaceWith(bag()); } }); // our own drawings
  // every look he will have
  box.append(h('div', { class: 'ranks', attrs: { 'aria-label': 'His ranks' } }, ...RANKS.map((r, i) => h('div', { class: `rank${i > rank ? ' off' : ''}${i === rank ? ' now' : ''}` }, art(heroSvg(i), 'rank-pic'), h('span', { text: i > rank + 1 ? '?' : r.name })))));
  box.append(bag());
  box.append(flagSection(stats, colours));
  const total = AWARDS.length + ROADS * 2;
  box.append(h('div', { class: 'aw-head' }, h('h2', { text: 'Achievements' }), h('span', { text: `${got} of ${total}` })));
  const section = (title, list) => {
    const grid = h('div', { class: 'aw-grid' });
    for (const a of list) {
      const have = Math.min(a.need, a.get(stats)), on = have >= a.need;
      grid.append(h('button', { class: `aw${on ? '' : ' off'}`, attrs: { type: 'button', 'data-award': a.id }, on: { click: () => card(a, on, `${a.how}.`, on ? '' : `${fmt(have)} of ${fmt(a.need)}`) } }, art(badgeSvg(a, on), 'aw-pic'), h('strong', { text: a.name }), on ? null : bar(have, a.need)));
    }
    box.append(h('h3', { class: 'aw-title', text: title }), grid);
  };
  section('Your home', AWARDS.filter((a) => a.group === 'home'));
  section('Your play', AWARDS.filter((a) => a.group === 'feats'));
  // one plaque for every road; it turns to diamond when all 20 pieces are
  box.append(h('h3', { class: 'aw-title', text: 'Your roads' }), h('p', { class: 'fine', text: 'Finish a road for its plaque. Make all 20 pieces diamond and the plaque turns to diamond too.' }));
  const wall = h('div', { class: 'aw-wall' });
  for (let k = 0; k < ROADS; k++) {
    const on = k < n, q = roadMedals(stats, k), a = roadAward(stats, k), rest = [...q].map((m, i) => (m === 'D' ? -1 : k * PER_WORLD + i)).filter((x) => x >= 0);
    wall.append(h('button', { class: 'plaque', attrs: { type: 'button', 'data-road': String(k), 'aria-label': a.name }, on: { click: () => card(a, on, on ? BUILDS[k][1] : q.length ? `${q.length} of ${PER_WORLD} pieces so far.` : 'You haven\'t reached this road yet.', on ? (rest.length ? `${PER_WORLD - rest.length} of ${PER_WORLD} diamond` : 'All 20 pieces are diamond') : '', on && rest.length ? ['Replay for diamond', () => onReplay(rest, buildAt(k).name)] : k === n ? ['Play', onPlay] : null) } }, art(badgeSvg(a, on), 'aw-pic')));
  }
  box.append(wall);
}
/** Bram's banner in all its stages, and the flag of every kingdom he has seen. */
function flagSection(stats, rank) {
  const c = conquest(stats), w = warOf(stats), more = nextStage(roadsDone(stats), c.won), el = h('section', { class: 'bag flags' });
  el.append(h('div', { class: 'aw-head' }, h('h2', { text: 'Bram\'s banner' }), h('span', { text: `${rank + 1} of ${STAGES.length}` })), h('div', { class: 'my-flag' }, art(bramSvg({ rank, lands: c.won }), 'my-flag-pic'), h('div', {}, h('strong', { text: STAGES[rank] }), h('p', { class: 'fine', text: `${more ? `It grows with your kingdom. The next one comes after ${more}.` : 'There is no better one.'}${rank > 3 ? ' Every four kingdoms you take add a gold stud along the pole.' : ''}` }))));
  el.append(h('div', { class: 'stages', attrs: { 'aria-label': 'The stages of his banner' } }, ...STAGES.map((name, i) => h('div', { class: `stage${i === rank ? ' now' : ''}${i > rank ? ' off' : ''}` }, art(i > rank ? blankSvg(1) : bramSvg({ rank: i, lands: 0 }), 'stage-pic'), h('span', { text: i > rank ? '?' : name })))));
  const seen = c.end === 'open' ? 52 : c.now + 1, total = AWAY.length + 1;
  el.append(h('div', { class: 'aw-head' }, h('h2', { text: 'Flags of the kingdoms' }), h('span', { text: `${Math.min(c.won, total)} of ${total} yours` })), h('p', { class: 'fine', text: 'Every land has its own. You see it when you get there, and it\'s yours when the land is.' }));
  const grid = h('div', { class: 'flag-grid' }); for (let n = 1; n <= total; n++) { const L = AWAY[n - 2], on = n <= seen, won = n <= c.won, got = L ? Math.max(0, Math.min(LAND_BATTLES, w.won - (n - 2) * LAND_BATTLES)) : 0; grid.append(h('div', { class: `flag-tile${won ? ' won' : on ? ' now' : ' off'}` }, art(on ? flagSvg(n) : blankSvg(n), 'flag-pic'), h('span', { text: on ? (L ? L.name : 'Ashlar') : '?' }), on && L && !won ? h('small', { text: `${got} of ${LAND_BATTLES} battles` }) : null)); }
  el.append(grid); return el;
}
const lastAt = (rank) => { let n = 0; while (rankAt(n) < rank) n++; return n; };
const fmt = (n) => Number(n).toLocaleString('en-US');
const bar = (have, need) => h('span', { class: 'aw-bar' }, h('i', { style: { width: `${Math.round(Math.max(0, Math.min(1, have / need)) * 100)}%` } }));

/** A badge up close. */
function card(a, on, text, foot, action = null) {
  document.querySelector('.party')?.remove();
  const close = () => document.querySelector('.party')?.remove();
  const c = h('div', { class: 'party-card aw-card' }, art(badgeSvg(a, on), 'aw-big'), h('h2', { text: a.name }), h('p', { text }), foot ? h('p', { class: 'aw-foot', text: foot }) : null,
    h('div', { class: 'party-btns' }, action ? h('button', { class: 'btn primary', attrs: { type: 'button' }, text: action[0], on: { click: () => { close(); action[1](); } } }) : null, h('button', { class: `btn${action ? '' : ' primary'}`, attrs: { type: 'button' }, text: 'Close', on: { click: close } })));
  document.body.append(h('div', { class: 'party', attrs: { role: 'dialog', 'aria-modal': 'true', 'aria-label': a.name }, on: { click: (e) => { if (e.target.classList.contains('party')) close(); } } }, c));
}

// ---------- the note that drops in when you earn one ----------
let queue = [], showing = false;
export function announce(stats, { onOpen, sound }) {
  const { fresh, before } = newAwards(stats);
  if (before) queue.push({ title: before === 1 ? 'You already earned 1 achievement' : `You already earned ${before} achievements`, sub: 'See them on the Achievements tab', a: AWARDS[0] });
  for (const a of fresh) queue.push({ title: a.name, sub: 'Achievement earned', a });
  if (!showing) step(onOpen, sound);
}
function step(onOpen, sound) {
  const x = queue.shift();
  if (!x || document.body.dataset.screen === 'awards') { queue = []; showing = false; return; }
  showing = true;
  if (document.body.matches('.has-book, .has-mate')) { queue.unshift(x); setTimeout(() => step(onOpen, sound), 1200); return; } // not over the story
  const el = h('button', { class: 'aw-note', attrs: { type: 'button' }, on: { click: () => { queue = []; el.remove(); showing = false; onOpen(); } } }, art(badgeSvg(x.a, true), 'aw-pic'), h('span', {}, h('small', { text: x.sub }), h('strong', { text: x.title })));
  document.body.append(el);
  if (sound) sound();
  // The story opened under the note: put it away and show it again afterwards.
  const aside = () => { if (!el.isConnected) return; el.remove(); queue.unshift(x); setTimeout(() => step(onOpen, sound), 1200); };
  document.addEventListener('book-open', aside, { once: true });
  setTimeout(() => { document.removeEventListener('book-open', aside); if (!el.isConnected) return; el.classList.add('out'); setTimeout(() => { el.remove(); step(onOpen, sound); }, 300); }, 3200);
}
export { AWARDS };

// The Train and Coach screens: your plan from the 50-game check, puzzles, opening practice,
// replaying your losses against Stockfish, and a coach you can talk to (and argue with).
import { raiseBram } from './atlas.js';
import { Chess } from '../vendor/chess.js';
import { h } from './util.js';
import { freshen } from './fresh.js';
import * as db from './db.js';
import { Board } from './board.js';
import { icon } from './icons.js';
import { evalPosition, analyseGame, ANALYSIS_VERSION } from './analysis.js';
import { winPctFor, winPctWhite, barFill, evalText } from './winmath.js';
import { plainMove } from './coach.js';
import { describeMove } from './narrate.js';
import { uciLineToSan, parsePgn } from './pgn.js';
import { lineMaterial } from './why.js';
import { play, soundForMove, unlockAudio } from './sound.js';
import { THEME_INFO, buildPlan, loadPuzzles, loadIndex, findPuzzles, pickPuzzles, PuzzleRun, loadStats, saveStats, recordResult, waitingFor, keepWaiting, hash, chooseHumanMove, replayStart, weakThemes, topHabits, opponentStyle } from './train.js';
import { openingTable, topThree, bestForYou } from './openingstats.js';
import { safetyCheck, moveWarning, development, materialDiff, aggressionScore } from './safety.js';
import { OPENINGS } from './openings-practice.js';
import { argue, isArgument, trainingAdvice, explainPosition } from './coachbrain.js';
import { parseMoveText, namedMoveProblem, rewordMessages, checkReword } from './coachchat.js';
import { aiState, askAi } from './llm.js';
import { COACH_CHAT_ON } from './config.js';
import { openAtlas } from './atlas.js';
import { openBook, openChapters, unread, pagesOn } from './pages.js';
import { roadMap, PuzzleStage, burst, setParty, worldParty, closeParty } from './puzzlegame.js';
import { BoardFx, loadDeep, openFrom, still } from './fx.js';
import { curtain, readyArt } from './curtain.js';
import { readySounds } from './sfx.js';
import { bramSays, readyVoice, onBram } from './bramvoice.js';
import { battleDue, warOf, battleIntro, battleEnd, battleLeave, strength, winBattle, loseBattle, BANNERS } from './war.js';
import { sfx } from './sfx.js';
import { addFeat, announce, heroRank } from './awards.js';
import { meet, waitingQuest, questsOf, questOffer, questLeave, questWon, winQuest, questPuzzle, goalText, askLabel, advice } from './quests.js';
import { placePiece, pieceSource, worldQuality, medalFor, MEDALS, roadOf } from './road.js';
import { TAG_INFO, PHASE_NAMES } from './habits.js';

const $ = (id) => document.getElementById(id);
const cap = (s) => (s ? s[0].toUpperCase() + s.slice(1) : s);
const NAMES = { p: 'pawn', n: 'knight', b: 'bishop', r: 'rook', q: 'queen', k: 'king' };
const uciOf = (m) => m.from + m.to + (m.promotion || '');
const sanOf = (fen, uci) => { try { return new Chess(fen).move({ from: uci.slice(0, 2), to: uci.slice(2, 4), promotion: uci[4] || undefined }).san; } catch { return null; } };
const PMu = (fen, uci) => plainMove(sanOf(fen, uci) || '');

let api = null; // provided by app.js
let board = null;
const T = { mode: null, stats: null, report: null, plan: [], chat: [], busy: false, job: 0 };
export const _T = T; // for tests
export const _board = () => board;
/** For tests: show one position, then a move on it. */
export async function _fxTest(fen, uci) { T.run = null; draw({ fen, orientation: new Chess(fen).turn(), movable: false }); await new Promise((r) => setTimeout(r, 60)); const c = new Chess(fen), m = c.move({ from: uci.slice(0, 2), to: uci.slice(2, 4), promotion: uci[4] || undefined }); draw({ fen: c.fen(), lastMove: { from: m.from, to: m.to }, movable: false }); }
export function _boardMove(from, to, promotion) { return onMove(from, to, promotion); }

export function initTrain(a) {
  api = a;
  T.stats = loadStats(1200); raiseBram(T.stats);
  $('pz-chat-form').addEventListener('submit', (e) => { e.preventDefault(); const q = $('pz-chat-input').value; $('pz-chat-input').value = ''; askPz(q); });
  $('coach-form').addEventListener('submit', (e) => { e.preventDefault(); const q = $('coach-input').value; $('coach-input').value = ''; askCoachScreen(q); });
}

let stage = null; // Bram, the streak bar and the road strip on the puzzle screen
let map = null; // the road on the Puzzles tab
const QUIP = { good: ['Good.', 'Exactly.', 'Correct.', 'Strong move.', 'Well seen.'], bad: ['No.', 'Not quite.', 'Look deeper.', 'Not here.'] };
const quip = (k) => QUIP[k][Math.floor(Math.random() * QUIP[k].length)];
function ensureStage() {
  if (!stage) stage = new PuzzleStage({ faceEl: $('pz-face'), hudEl: $('pz-hud'), stripEl: $('pz-strip'), onExit: () => { api.stopOthers(); T.job++; T.run = null; T.gp = null; api.show('train'); }, onSettings: () => $('settings-btn').click() });
  return stage;
}

function ensureBoard() {
  if (!board) { board = new Board($('pz-board'), { onUserMove: onMove }); new BoardFx(board); }
  return board;
}

function settings() { return api.settings; }
function myRating() {
  const r = api.myRating();
  return r || (T.stats && T.stats.games >= 10 ? T.stats.rating : 1200);
}

// ---------- the Train screen ----------
export async function renderTrain(sub) {
  if (sub === undefined) { sub = T.returnSub || null; } // coming back from a puzzle: back to the list you came from
  T.returnSub = null;
  T.job++;
  T.mode = null;
  const box = $('train-body');
  box.textContent = '';
  const user = api.user();
  T.report = user ? (await db.get('kv', `report50:${user}`)) || null : null;
  if (T.report && !T.report.allTags) T.report = null; // made by an older version: needs a fresh check
  T.plan = T.report ? buildPlan(T.report) : [];
  T.sub = sub;
  if (map) { map.stop(); map = null; }
  document.body.dataset.sub = sub || '';
  if (sub) return renderSub(box, sub, user);
  const road = () => startPuzzles({ random: true, title: 'Random puzzles', why: 'Positions from titled players\' games, at your level.' });
  setTimeout(() => { if (map && !navigator.connection?.saveData) { readyArt(); loadDeep(); } }, 1200); // the Arena is one tap away from here: it gets ready while you look at the map
  map = roadMap(T.stats, { onPlay: () => { unlockAudio(); questFirst(road); }, onReplay: (list, title) => { unlockAudio(); replayPieces(list, title); }, onQuest: () => { unlockAudio(); questFirst(() => { T.returnSub = null; api.show('train'); }); }, onBag: () => api.show('awards', 'bag'), onMap: (back) => { unlockAudio(); const m = openAtlas(T.stats, { onClose: back }); m.ready.then(() => saveStats(T.stats)); }, onBook: (back) => { unlockAudio(); openBook(T.stats, { onRead: readPage, onClose: back }); }, news: unread(T.stats).length, onArena: (back) => { unlockAudio(); let gone = false; const sheet = curtain({ onClose: () => { gone = true; const x = document.querySelector('.pit > .pit-close'); if (x) x.click(); else { sheet.drop(); back(); } } }); import('./pit.js').then((m) => { if (!gone) m.openArena({ onClose: back, sheet }); }).catch((e) => { sheet.drop(); console.warn('No arena here:', e.message); back(); freshen().then((moving) => { if (!moving) api.toast('The Arena could not open. Refresh the page and try again.', 6000); }); }); } });
  box.append(map.el);
  const side = h('div', { class: 'train-side' });
  box.append(side);
  if (!user) side.append(linkCard());
  side.append(h('h2', { class: 'more-title', text: 'Training' }));
  const grid = h('div', { class: 'practice-grid' });
  const ART = { weak: 'wB', mygames: 'wN', winback: 'wK', openings: 'wP', middlegame: 'wR', endgame: 'wK', attacks: 'wQ', openstats: 'wB' };
  const tile = (id, ic, title, text, fn) => grid.append(h('button', { class: 'practice-tile', attrs: { type: 'button', 'data-tile': id }, on: { click: () => { unlockAudio(); fn(); } } },
    h('img', { class: 'pt-art', attrs: { src: `pieces/${ART[id]}.svg?s=2`, alt: '' } }), h('span', { class: 'pt-text' }, h('strong', { text: title }), h('small', { text }))));
  tile('weak', 'target', 'My weak spots', T.report ? `Picked for your mistakes: ${T.plan.slice(0, 2).map((p) => p.name.toLowerCase()).join(', ') || 'a mix'}.` : 'Check my last 50 games, then train what I get wrong.', () => (T.report ? startPuzzles({ mixed: true, title: 'My weak spots', why: 'A mix of the puzzle types that fix your most common mistakes.' }) : renderTrain('check')));
  tile('mygames', 'board', 'Puzzles from my games', hasSpots() ? `${T.report.spots.length} positions from your own games where you missed the best move.` : 'Positions from your own games where you missed something.', () => renderTrain(hasSpots() ? 'mygames' : 'check'));
  tile('winback', 'flag', 'Win back my lost games', 'Start inside a game you lost. Stockfish plays like that opponent.', () => renderTrain('winback'));
  tile('openings', 'book', 'Openings', 'Learn openings move by move, plus opening traps.', () => renderTrain('openings'));
  tile('middlegame', 'puzzle', 'Middlegame', 'Tactics with lots of pieces on the board.', () => renderTrain('middlegame'));
  tile('endgame', 'crown', 'Endgame', 'Few pieces left: finish the game.', () => renderTrain('endgame'));
  tile('attacks', 'bolt', 'Setting up attacks', 'Build an attack on the king and break through.', () => renderTrain('attacks'));
  tile('openstats', 'chart', 'My opening stats', 'What your opponents play, and what to play back.', () => renderTrain('openstats'));
  side.append(grid);
  side.append(planCard(user));
  side.append(themesCard());
  side.append(h('p', { class: 'fine', text: 'Puzzles come from the free Lichess puzzle database (CC0): real positions from games with titled players, picked with Stockfish so the answer isn\'t the first move you\'d think of. Mate in 1 and free pieces only come up when you choose them as a theme.' }));
  const road1 = map;
  map.start().then(() => { // a new page of the story opens by itself, once you're looking at the road and nobody else wants you
    const fresh = unread(T.stats);
    if (map === road1 && fresh.length && pagesOn() && document.body.dataset.screen === 'train' && !T.sub && !document.querySelector('.party, .atlas, .book')) openChapters(fresh, { stats: T.stats, onRead: readPage, onClose: () => { document.querySelector('.book-btn.new')?.classList.remove('new'); } });
  });
  cheer();
}

function readPage(id) { (T.stats.story || (T.stats.story = { read: {} })).read[id] = 1; saveStats(T.stats); }
function hasSpots() { return !!(T.report && T.report.version >= 3 && T.report.spots && T.report.spots.length); }

function linkCard() {
  const card = h('section', { class: 'card link-card' });
  card.append(h('div', { class: 'cta-head' }, h('span', { class: 'cta-icon' }, icon('user')), h('strong', { text: 'First, link your Chess.com profile' })));
  card.append(h('p', { class: 'cta-text', text: 'Then the puzzles match your rating, and I can use your own games.' }));
  const input = h('input', { attrs: { type: 'text', id: 'link-input', placeholder: 'Chess.com username', autocapitalize: 'none', autocomplete: 'off', spellcheck: 'false', maxlength: '30' } });
  const go = async () => { const v = input.value.trim(); if (!v) { input.focus(); return; } btnEl.disabled = true; btnEl.textContent = 'Linking…'; await api.linkUser(v); btnEl.disabled = false; btnEl.textContent = 'Link'; renderTrain(null); };
  const btnEl = h('button', { class: 'btn primary', attrs: { type: 'button', id: 'link-btn' }, text: 'Link', on: { click: go } });
  input.addEventListener('keydown', (e) => { if (e.key === 'Enter') go(); });
  card.append(h('div', { class: 'user-form' }, input, btnEl));
  return card;
}

const PHASES = {
  middlegame: { title: 'Middlegame', lead: 'Lots of pieces on the board: tactics, threats and plans.', tag: 'middlegame', phase: 1 },
  endgame: { title: 'Endgame', lead: 'Few pieces left: active king, passed pawns and clean finishing.', tag: 'endgame', phase: 2 },
  attacks: { title: 'Setting up attacks', lead: 'Bring pieces toward the king, open lines, then break through.', themes: ['kingsideAttack', 'attackingF2F7', 'exposedKing', 'sacrifice', 'attraction', 'discoveredAttack', 'doubleCheck', 'mateIn2', 'mateIn3', 'smotheredMate'], attack: true },
};

function subHead(box, title, lead) {
  box.append(h('button', { class: 'link-btn back-link', attrs: { type: 'button' }, text: '‹ All practice', on: { click: () => renderTrain(null) } }));
  box.append(h('div', { class: 'hero' }, h('h2', { class: 'hero-title', text: title }), lead ? h('p', { class: 'hero-lead', text: lead }) : null));
}

function choice(title, text, fn, primary = false, id = null) {
  return h('button', { class: 'practice-tile wide' + (primary ? ' primary' : ''), attrs: { type: 'button', ...(id ? { 'data-choice': id } : {}) }, on: { click: () => { unlockAudio(); fn(); } } },
    h('span', { class: 'pt-text' }, h('strong', { text: title }), h('small', { text })));
}

function needCheckCard(user) {
  const card = h('section', { class: 'card plan-card' });
  if (!user) { card.append(h('p', { class: 'cta-text', text: 'Link your Chess.com profile first (on the Practise page), then I can use your own games here.' })); return card; }
  const old = T.report && !hasSpots();
  card.append(h('p', { class: 'cta-text', text: old ? 'Your 50-game check was made by an older version. Run it once more: games already checked are quick.' : 'This needs your 50-game check first: I go through your last 50 games with Stockfish once. It takes a while the first time, so keep the screen on.' }));
  card.append(h('button', { class: 'btn primary', attrs: { type: 'button', id: 'plan-run' }, text: old ? 'Update my 50-game check' : 'Check my last 50 games', on: { click: () => { unlockAudio(); api.runReport(50, { onDone: () => { api.show('train'); renderTrain(T.sub && T.sub !== 'check' ? T.sub : null); } }); } } }));
  return card;
}

async function renderSub(box, sub, user) {
  if (sub === 'check') {
    subHead(box, 'Check my last 50 games', 'Stockfish goes through your games once, finds what you get wrong, and picks puzzles for it.');
    box.append(needCheckCard(user));
    return;
  }
  if (PHASES[sub]) {
    const P = PHASES[sub];
    subHead(box, P.title, P.lead);
    const weak = T.plan.slice(0, 4).map((p) => p.theme);
    const spots = mySpots({ phase: P.phase, attack: P.attack });
    const list = h('div', { class: 'practice-list' });
    list.append(choice(`${P.title} puzzles`, 'From titled players\' games, at your level.', () => startPuzzles({ phase: P.tag || null, themes: P.themes || null, title: `${P.title} puzzles`, why: P.lead, random: true }), true, 'all'));
    if (T.report && weak.length) list.append(choice(`${P.title}: my weak spots`, `${P.title} puzzles that also train ${T.plan.slice(0, 2).map((p) => p.name.toLowerCase()).join(' and ')}.`, () => startPuzzles({ phase: P.tag || null, themes: P.attack ? P.themes : weak, title: `${P.title}: my weak spots`, why: 'Picked from your 50-game check.', random: true }), false, 'weak'));
    list.append(choice(`From my games (${spots.length})`, spots.length ? `${P.title} positions from your own games where you missed the best move.` : hasSpots() ? 'No positions like this in your last games yet.' : 'Needs your 50-game check first.', () => (spots.length ? startGamePuzzles({ phase: P.phase, attack: P.attack, title: `${P.title}: from my games` }) : renderTrain('check')), false, 'mine'));
    box.append(list);
    if (!T.report) box.append(needCheckCard(user));
    return;
  }
  if (sub === 'openings') {
    subHead(box, 'Openings', 'Learn the first moves, the plans behind them, and the traps.');
    const list = h('div', { class: 'practice-list' });
    list.append(choice('My opening stats', 'What your opponents play most, how you score, and what to play back.', () => renderTrain('openstats'), true, 'stats'));
    list.append(choice('Survive aggressive players (as White)', 'Stockfish plays like a lower-rated attacker: early queen raids, grabbing anything loose. Get your pieces out safely.', () => startSurvive('w'), false, 'survive-w'));
    list.append(choice('Survive aggressive players (as Black)', 'The same, with Black. Learn to defend f7 and still finish your opening.', () => startSurvive('b'), false, 'survive-b'));
    list.append(choice('Opening trap puzzles', 'Tricks and traps from the first moves.', () => startPuzzles({ phase: 'opening', title: 'Opening puzzles', why: 'Tactics from the first moves of the game.', random: true }), false, 'puzzles'));
    const spots = mySpots({ phase: 0 });
    list.append(choice(`From my games (${spots.length})`, spots.length ? 'Opening positions from your own games where you went wrong.' : 'Needs your 50-game check first.', () => (spots.length ? startGamePuzzles({ phase: 0, title: 'Openings: from my games' }) : renderTrain('check')), false, 'mine'));
    box.append(list);
    box.append(openingsCard());
    return;
  }
  if (sub === 'mygames') {
    subHead(box, 'Puzzles from my games', `Real positions from your last ${T.report ? T.report.games : ''} games where you missed the best move. Positions you don't solve cleanly come back until you do.`);
    const all = mySpots();
    const st = T.stats.spots || {};
    const unsolved = all.filter((x) => st[`${x.id}:${x.i}`] === 2);
    const fresh = all.filter((x) => !st[`${x.id}:${x.i}`]);
    const solved = all.length - unsolved.length - fresh.length;
    box.append(h('p', { class: 'fine', text: `${all.length} positions: ${solved} solved, ${unsolved.length} to try again, ${fresh.length} not tried yet.` }));
    const list = h('div', { class: 'practice-list' });
    list.append(choice('Start', 'Ten positions: new ones first, then the ones you missed.', () => startGamePuzzles({ title: 'Puzzles from my games' }), true, 'start'));
    if (unsolved.length) list.append(choice(`Try my missed ones again (${unsolved.length})`, 'Only the positions you got wrong or needed help with.', () => startGamePuzzles({ unsolved: true, title: 'My missed positions' }), false, 'again'));
    const ph = [['Openings', 0], ['Middlegame', 1], ['Endgame', 2]];
    for (const [nm, p] of ph) { const n = mySpots({ phase: p }).length; if (n) list.append(choice(`${nm} (${n})`, `Only ${nm.toLowerCase()} positions.`, () => startGamePuzzles({ phase: p, title: `${nm}: from my games` }), false, 'ph' + p)); }
    const na = mySpots({ attack: true }).length;
    if (na) list.append(choice(`Attacks (${na})`, 'Positions where you missed an attack on the king or a winning combination.', () => startGamePuzzles({ attack: true, title: 'Attacks: from my games' }), false, 'att'));
    box.append(list);
    const more = h('section', { class: 'card plan-card' });
    more.append(h('p', { class: 'cta-text', text: `Want more? Check your last 100 games instead of ${T.report ? T.report.games : 50}. Games already checked are quick; new ones take about a minute each on a phone, so keep the screen on.` }));
    more.append(h('button', { class: 'btn', attrs: { type: 'button', id: 'more-games' }, text: 'Check my last 100 games', on: { click: () => { unlockAudio(); api.runReport(100, { onDone: () => { api.show('train'); renderTrain('mygames'); } }); } } }));
    box.append(more);
    return;
  }
  if (sub === 'openstats') return renderOpeningStats(box, user);
  if (sub === 'winback') return renderWinBack(box, user);
}

/** Positions from your own games (from the 50-game check). */
function mySpots({ phase = null, attack = false, tags = null } = {}) {
  if (!hasSpots()) return [];
  return T.report.spots.filter((s) => (phase == null || s.phase === phase) && (!attack || isAttackSpot(s)) && (!tags || s.tags.some((t) => tags.includes(t))));
}
function isAttackSpot(s) {
  if (s.tags.some((t) => ['missed_mate', 'missed_attack', 'missed_fork', 'missed_material', 'missed_win'].includes(t))) {
    // the best line gives check, or ends near their king
    try {
      const c = new Chess(s.fen);
      let mine = 0;
      for (const u of s.pv.slice(0, 5)) { const mv = c.move({ from: u.slice(0, 2), to: u.slice(2, 4), promotion: u[4] || undefined }); if (mv.color === s.color && (mv.san.includes('+') || mv.san.includes('#'))) return true; if (mv.color === s.color) mine++; }
    } catch { return false; }
  }
  return s.tags.includes('missed_mate');
}

// ----- opening stats -----
async function renderOpeningStats(box, user) {
  subHead(box, 'My opening stats', 'Counted from your own games in the 50-game check.');
  const gl = hasSpots() && T.report.gameList;
  if (!gl || !gl.length) { box.append(needCheckCard(user)); return; }
  const idx = await loadIndex().catch(() => null);
  const hasTag = (t) => !!(idx && t && idx.openings.includes(t));
  const table = openingTable(gl);
  const side = (c) => (c === 'w' ? 'You were White' : 'You were Black');
  // 1. the breakdown
  const card = h('section', { class: 'card' });
  card.append(h('h3', { class: 'card-title', text: `The openings in your last ${gl.length} games` }));
  const list = h('ol', { class: 'ostat-list' });
  for (const r of table.slice(0, 10)) {
    list.append(h('li', { class: 'ostat' },
      h('div', { class: 'ostat-top' }, h('strong', { text: r.family }), h('span', { class: 'pill', text: side(r.color) })),
      h('div', { class: 'ostat-bar' }, h('div', { class: 'ostat-fill', style: { width: `${Math.max(4, r.share)}%` } })),
      h('span', { class: 'fine', text: `${r.games} game${r.games === 1 ? '' : 's'} (${r.share}% of your games). Won ${r.win}, drew ${r.draw}, lost ${r.loss}: you score ${r.score}%.` })));
  }
  card.append(list);
  box.append(card);
  // 2. the top 3 and what to play against them
  const top = topThree(gl);
  const tc = h('section', { class: 'card' });
  tc.append(h('h3', { class: 'card-title', text: 'Your top 3, and what to play against them' }));
  top.forEach((t, k) => {
    const o = t.opening;
    tc.append(h('article', { class: 'top-opening', attrs: { 'data-top': String(k) } },
      h('div', { class: 'ostat-top' }, h('strong', { text: `${k + 1}. ${t.row.family}` }), h('span', { class: 'pill', text: `${t.row.games} games, ${t.row.score}%` })),
      h('p', { class: 'cta-text', text: `${side(t.row.color)}. Learn: ${o.name}. ${t.why}` }),
      h('div', { class: 'opening-btns' },
        h('button', { class: 'btn small primary', attrs: { type: 'button' }, text: `Practise the ${o.name}`, on: { click: () => startOpening(o) } }),
        hasTag(t.puzzleTag) ? h('button', { class: 'btn small', attrs: { type: 'button' }, text: `${t.row.family} puzzles`, on: { click: () => startPuzzles({ opening: t.puzzleTag, title: `${t.row.family} puzzles`, why: `Tactics that come up in the ${t.row.family}.`, random: true }) } })
          : hasTag(o.tag) ? h('button', { class: 'btn small', attrs: { type: 'button' }, text: `${o.name} puzzles`, on: { click: () => startPuzzles({ opening: o.tag, title: `${o.name} puzzles`, random: true }) } }) : null)));
  });
  if (!top.length) tc.append(h('p', { class: 'fine', text: 'No opening names found in these games yet.' }));
  box.append(tc);
  // 3. what works best for you
  const best = bestForYou(gl);
  if (best.length) {
    const bc = h('section', { class: 'card' });
    bc.append(h('h3', { class: 'card-title', text: 'What works best for you' }));
    const ul = h('ul', { class: 'best-list' });
    for (const r of best) ul.append(h('li', { text: `${r.family} (${r.color === 'w' ? 'as White' : 'as Black'}): you score ${r.score}% in ${r.games} games.` }));
    bc.append(ul);
    box.append(bc);
  }
}

// ----- win back my lost games -----
async function renderWinBack(box, user) {
  subHead(box, 'Win back my lost games', 'You start inside a game you lost, at a moment you were still fine. Stockfish plays your opponent\'s side at their rating and in their style. Try to win, and ask for hints whenever you like.');
  const losses = lostGames();
  if (!losses.length) {
    // no 50-game check yet: use your recent games (each one is checked when you open it)
    const recent = (api.games() || []).filter((g) => g.me && g.supported && g.outcome && g.outcome !== 'draw' && g.outcome !== g.me).slice(0, 15);
    if (!recent.length) {
      box.append(h('p', { class: 'fine', text: user ? 'No lost games in your recent games. Nice!' : 'Link your Chess.com profile first.' }));
      if (!T.report && user) box.append(needCheckCard(user));
      return;
    }
    const ul = h('ul', { class: 'loss-list' });
    for (const g of recent) {
      const opp = g.me === 'w' ? g.black : g.white;
      ul.append(h('li', {}, h('button', { class: 'loss-btn', attrs: { type: 'button', 'data-game': g.id }, on: { click: () => { unlockAudio(); startReplay(g); } } },
        h('strong', { text: `vs ${opp.name} (${opp.rating || '?'})` }), h('span', { text: `${g.timeClass || ''} · ${g.how || 'lost'}` }))));
    }
    box.append(h('section', { class: 'card' }, h('h3', { class: 'card-title', text: 'Your recent lost games' }), h('p', { class: 'fine', text: 'Pick one. It gets checked with Stockfish first (a minute or so), then you start where it went wrong. Run the 50-game check to get all your lost games here, with random starting points.' }), ul));
    return;
  }
  const list = h('div', { class: 'practice-list' });
  list.append(choice('Random lost game', `One of your ${losses.length} lost games, at a random moment.`, () => startWinBack(losses[Math.floor(Math.random() * losses.length)]), true, 'random'));
  box.append(list);
  const ul = h('ul', { class: 'loss-list' });
  for (const g of losses.slice(0, 25)) {
    ul.append(h('li', {}, h('button', { class: 'loss-btn', attrs: { type: 'button', 'data-game': g.id }, on: { click: () => { unlockAudio(); startWinBack(g); } } },
      h('strong', { text: `vs ${g.opp.name} (${g.opp.rating || '?'})` }), h('span', { text: `${g.family || 'Game'} · ${g.n ? Math.ceil(g.n / 2) + ' moves' : ''}` }))));
  }
  box.append(h('section', { class: 'card' }, h('h3', { class: 'card-title', text: 'Or pick a game' }), ul));
}

/** Lost games you can win back: from the 50-game check (or your recent games, if there's no check yet). */
function lostGames() {
  const gl = (hasSpots() && T.report.gameList) || [];
  const fromReport = gl.filter((g) => g.res === 'loss' && g.ucis && g.starts && g.starts.length);
  if (fromReport.length) return fromReport;
  return [];
}

export async function startWinBack(g) {
  const pickFrom = g.starts && g.starts.length ? g.starts : [];
  if (!pickFrom.length) return;
  const i = pickFrom[Math.floor(Math.random() * pickFrom.length)];
  const oppColor = g.color === 'w' ? 'b' : 'w';
  const style = opponentStyle(g.startFen, g.ucis, oppColor);
  const prefix = g.ucis.slice(0, i);
  let played = null;
  try { const c = new Chess(g.startFen); for (const u of prefix) c.move({ from: u.slice(0, 2), to: u.slice(2, 4), promotion: u[4] || undefined }); played = c.move({ from: g.ucis[i].slice(0, 2), to: g.ucis[i].slice(2, 4), promotion: g.ucis[i][4] || undefined }); } catch { played = null; }
  await startPlay({
    startFen: g.startFen, prefix, color: g.color, oppRating: g.opp.rating || myRating(), style,
    title: `Win it back vs ${g.opp.name}`,
    sub: `Move ${Math.floor(i / 2) + 1}. ${g.opp.name} (${g.opp.rating || '?'}) ${style.words}. Stockfish plays like them. Goal: win the game.`,
    replay: played ? { badUci: g.ucis[i], badSan: played.san, afterWin: null } : null, winBack: g,
  });
}

// ----- puzzles from your own games -----
export function startGamePuzzles({ phase = null, attack = false, tags = null, unsolved = false, title = 'Puzzles from my games', n = 10 } = {}) {
  const done = T.stats.spots || {};
  const key = (s) => `${s.id}:${s.i}`;
  const pool = mySpots({ phase, attack, tags }).filter((s) => !unsolved || done[key(s)] === 2);
  if (!pool.length) { renderTrain(hasSpots() ? 'mygames' : 'check'); return; }
  // new positions first, then the ones you missed, then ones you already solved
  const rank = (s) => (!done[key(s)] ? 0 : done[key(s)] === 2 ? 1 : 2);
  const use = pool.map((s) => ({ s, r: rank(s) + (hash(key(s)) % 1000) / 1100 })).sort((a, b) => a.r - b.r).slice(0, n).map((x) => x.s);
  openPz(title, 'Real positions from your own games. Find the move you missed.', true);
  T.mode = 'gp';
  T.gset = { list: use, idx: 0, title, solvedClean: 0, results: [], opts: { phase, attack, tags, unsolved, title, n } };
  loadGamePuzzle(0);
}

async function loadGamePuzzle(k, base = 0) {
  window.scrollTo({ top: 0 });
  const S = T.gset;
  S.idx = k;
  const s = S.list[k];
  const G = { s, fen: s.fen, color: s.color, step: 0, mistakes: 0, hints: 0, base, done: false, busy: true, moves: [], lines: null };
  T.gp = G;
  $('pz-count').textContent = `${k + 1} of ${S.list.length}`;
  showExplain('');
  stage.scene(T.stats, S.slots ? S.slots[k] : S.at && S.at[k] != null ? S.at[k] : -1);
  stage.mood('think');
  bar();
  const before = spotPrev(s);
  if (before) setPrev(before.fen, before.uci); else T.prev = null;
  draw({ fen: s.fen, orientation: s.color, lastMove: T.prev ? { from: T.prev.from, to: T.prev.to } : null, movable: false });
  setMsg(`Your game vs ${s.opp} (${s.oppRating || '?'}), move ${s.moveNo}. Stockfish is checking the position…`);
  setActions([]);
  await gpAnalyse(G);
  if (T.gp !== G) return;
  G.busy = false;
  draw({ fen: G.fen, orientation: s.color, lastMove: T.prev ? { from: T.prev.from, to: T.prev.to } : null, movable: true });
  stage.mood('idle');
  setMsg(`Your game vs ${s.opp}, move ${s.moveNo}.${T.prev && T.prev.captured ? ` They just took your ${NAMES[T.prev.captured]}.` : ''} ${s.color === 'w' ? 'White' : 'Black'} to move: find the best move.${G.lines[0] && G.lines[0].mate ? ' There\'s a checkmate!' : ''}`);
  gpActions();
}

/** The opponent's move just before this position (newer checks store it; older ones: look the game up). */
function spotPrev(s) {
  if (s.prev) return s.prev;
  if (!s.i) return null;
  try {
    const g = ((T.report && T.report.gameList) || []).find((x) => x.id === s.id && x.ucis);
    if (g) {
      const c = new Chess(g.startFen);
      for (const u of g.ucis.slice(0, s.i - 1)) c.move({ from: u.slice(0, 2), to: u.slice(2, 4), promotion: u[4] || undefined });
      return { fen: c.fen(), uci: g.ucis[s.i - 1] };
    }
    const sum = (api.games() || []).find((x) => x.id === s.id);
    const parsed = sum && parsePgn(sum.pgn);
    if (parsed && parsed.ok && parsed.plies[s.i - 1]) return { fen: parsed.plies[s.i - 1].before, uci: parsed.plies[s.i - 1].uci };
  } catch { /* no previous move to show */ }
  return null;
}

/** Stockfish's top moves here; any move within a few percent of the best counts as solved. */
async function gpAnalyse(G) {
  const r = await evalPosition(G.fen, [], G.fen, settings().level, { multipv: 3, spec: { depth: 16, movetime: 2500 } });
  G.lines = r.lines.filter((l) => l.pv[0]).map((l) => ({ uci: l.pv[0], pv: l.pv, win: winPctFor(l.ev, G.color), mate: l.ev.mate != null && l.ev.mate > 0 === (G.color === 'w') ? l.ev.mate : null, ev: l.ev }));
}

function gpActions() {
  const G = T.gp;
  if (!G) return;
  if (G.done) {
    const last = T.gset.idx >= T.gset.list.length - 1;
    setActions([[last ? 'Finish' : 'Next puzzle', () => questFirst(() => (last ? gpFinish() : loadGamePuzzle(T.gset.idx + 1))), 'primary go'], G.shown ? ['Try it now', () => loadGamePuzzle(T.gset.idx, 4)] : T.gset.results[T.gset.idx] === 'D' ? null : ['Replay', () => loadGamePuzzle(T.gset.idx)], ['Show the line', gpShowLine, '', 'eye']]);
    return;
  }
  setActions([[askLabel(heroRank(T.stats)), gpHint, 'ask', 'bulb'], prevAction(), ['Show answer', gpShowAnswer, 'ghost', 'eye'], ['Skip', () => gpNext(), 'ghost', 'skip']]);
}

async function onGamePuzzleMove(from, to, promotion) {
  const G = T.gp;
  if (!G || G.done || G.busy || !G.lines) return;
  const c = new Chess(G.fen);
  let mv;
  try { mv = c.move({ from, to, promotion: promotion || 'q' }); } catch { return; }
  const u = uciOf(mv);
  const best = G.lines[0];
  let win = (G.lines.find((l) => l.uci === u) || {}).win;
  G.busy = true;
  draw({ fen: c.fen(), lastMove: { from: mv.from, to: mv.to }, movable: false });
  play(soundForMove(mv));
  if (win == null) {
    if (c.isCheckmate()) win = 100;
    else {
      setMsg('Checking your move…');
      try { const r = await evalPosition(G.fen, [u], c.fen(), settings().level, { multipv: 1, spec: { depth: 14, movetime: 1500 } }); win = r.lines[0] ? winPctFor(r.lines[0].ev, G.color) : 0; G.reply = r.lines[0] ? r.lines[0].pv[0] : null; } catch { win = 0; }
    }
  }
  if (T.gp !== G) return;
  G.busy = false;
  const good = c.isCheckmate() || (best && win >= best.win - 4 && !(best.mate && !c.isCheckmate() && win < best.win - 1));
  if (!good) {
    G.mistakes++;
    play('bad');
    shake();
    stage.mood(G.mistakes >= 3 ? 'sad' : G.mistakes === 2 ? 'shock' : 'oops', 2400);
    const reply = (G.lines.find((l) => l.uci === u) || {}).pv;
    const rep = reply && reply[1] ? reply[1] : G.reply;
    const repText = rep ? ` They would answer ${PMu(c.fen(), rep)}.` : '';
    setMsg(`${cap(plainMove(mv.san))} isn't the best here.${repText} ${G.mistakes >= 2 ? `Try "${askLabel(heroRank(T.stats))}".` : 'Look again: checks, captures, threats.'}`, 'bad');
    setTimeout(() => { if (T.gp === G && !G.done) draw({ fen: G.fen, lastMove: T.prev && T.prev.after === G.fen ? { from: T.prev.from, to: T.prev.to } : null, movable: true }); }, 1100);
    return;
  }
  G.moves.push(u);
  if (c.isCheckmate()) return gpSolved(G, 'Checkmate! ');
  // carry on only while the line stays forcing (one clearly best move each time), up to 3 of your moves
  const pv = (G.lines.find((l) => l.uci === u) || best).pv;
  const reply = pv[1] || G.reply;
  if (G.step < 2 && reply && best.uci === u) {
    const c2 = new Chess(c.fen());
    let rm;
    try { rm = c2.move({ from: reply.slice(0, 2), to: reply.slice(2, 4), promotion: reply[4] || undefined }); } catch { rm = null; }
    if (rm && !c2.isGameOver()) {
      G.busy = true;
      stage.mood('happy', 1500);
      pop(mv.to);
      setMsg(`${quip('good')} ${cap(plainMove(mv.san))}. Their answer…`, 'good');
      const save = { fen: G.fen, lines: G.lines };
      G.fen = c2.fen();
      await gpAnalyse(G);
      if (T.gp !== G) return;
      G.busy = false;
      const L = G.lines;
      const clear = L[0] && (L[0].mate || !L[1] || L[0].win - L[1].win >= 12) && L[0].win >= 60;
      if (clear) {
        G.step++;
        play(soundForMove(rm));
        const pv2 = setPrev(c.fen(), reply);
        gpActions();
        draw({ fen: G.fen, lastMove: { from: rm.from, to: rm.to }, movable: true });
        setMsg(`${quip('good')} ${cap(plainMove(mv.san))}. ${theyDid(pv2, plainMove(rm.san), 'answer')}. Keep going: what now?`, 'good');
        return;
      }
      G.fen = save.fen; G.lines = save.lines;
    }
  }
  gpSolved(G, '');
}

function gpSolved(G, pre) {
  G.done = true;
  const s = G.s;
  T.stats.spots = T.stats.spots || {};
  T.stats.spots[`${s.id}:${s.i}`] = G.mistakes === 0 && G.hints === 0 ? 1 : 2;
  saveStats(T.stats);
  if (G.mistakes === 0 && G.hints === 0) T.gset.solvedClean++;
  chime('good');
  T.prev = null;
  const news = earnPiece({ spot: s }, medalFor(wrongMoves(G)), G.moves[G.moves.length - 1].slice(2, 4));
  const inGame = PMu(s.fen, s.played);
  setMsg(`${pre}Solved! ${news} In the game you played ${inGame}${s.afterWin != null ? `, which dropped your winning chances from ${s.bestWin}% to ${s.afterWin}%` : ''}.`, 'good');
  draw({ fen: (() => { const c = new Chess(G.fen); const u = G.moves[G.moves.length - 1]; try { c.move({ from: u.slice(0, 2), to: u.slice(2, 4), promotion: u[4] || undefined }); } catch { /* shown */ } return c.fen(); })(), movable: false });
  gpActions();
}

function gpHint() {
  const G = T.gp;
  if (!G || G.done || G.busy || !G.lines || !G.lines[0]) return;
  const { level } = hintLevel(G);
  G.hints = G.helps;
  stage.mood('wink', 2600);
  const u = G.lines[0].uci;
  const pc = new Chess(G.fen).get(u.slice(0, 2));
  if (level === 1) { draw({ fen: G.fen, lastMove: { from: u.slice(0, 2), to: u.slice(0, 2) }, movable: true }); setMsg(`Bram says: look at your ${NAMES[pc.type]} on ${u.slice(0, 2)}.${G.lines[0].mate ? ' It leads to checkmate.' : ''} ${cap(openMedal(G))} is now the best you can get.`); }
  else { draw({ fen: G.fen, arrows: [{ from: u.slice(0, 2), to: u.slice(2, 4), color: 'best' }], movable: true }); setMsg(`Play ${PMu(G.fen, u)} (the green arrow).`); }
}

function gpShowAnswer() {
  const G = T.gp;
  if (!G || G.done || G.busy || !G.lines || !G.lines[0]) return;
  G.hints = 3;
  G.done = true;
  T.prev = null;
  G.shown = true;
  if (!T.gset.results[T.gset.idx]) T.gset.results[T.gset.idx] = 'x';
  bar();
  stage.mood('think', 3000);
  const s = G.s;
  T.stats.spots = T.stats.spots || {};
  T.stats.spots[`${s.id}:${s.i}`] = 2;
  saveStats(T.stats);
  const line = uciLineToSan(G.fen, G.lines[0].pv, 6).map((x, k) => (k % 2 === 0 ? 'you play ' : 'they play ') + plainMove(x.san));
  draw({ fen: G.fen, arrows: [{ from: G.lines[0].uci.slice(0, 2), to: G.lines[0].uci.slice(2, 4), color: 'best' }], movable: false });
  setMsg(`The best move: ${PMu(G.fen, G.lines[0].uci)}. The line: ${line.join(', ')}.`);
  gpActions();
}

function gpShowLine() {
  const G = T.gp;
  if (!G || !G.lines || !G.lines[0]) return;
  const pv = G.lines[0].pv.slice(0, 6);
  const c = new Chess(G.fen);
  let k = 0;
  const tick = () => {
    if (T.gp !== G || k >= pv.length) return;
    let mv;
    try { mv = c.move({ from: pv[k].slice(0, 2), to: pv[k].slice(2, 4), promotion: pv[k][4] || undefined }); } catch { return; }
    play(soundForMove(mv));
    draw({ fen: c.fen(), lastMove: { from: mv.from, to: mv.to }, movable: false });
    setMsg(`${k % 2 === 0 ? 'You play' : 'They play'} ${plainMove(mv.san)}.`);
    k++;
    setTimeout(tick, 1100);
  };
  tick();
}

function gpNext() {
  const G = T.gp;
  if (G && !G.done) { T.stats.spots = T.stats.spots || {}; T.stats.spots[`${G.s.id}:${G.s.i}`] = 2; saveStats(T.stats); }
  if (G && !G.done && !T.gset.results[T.gset.idx]) T.gset.results[T.gset.idx] = 'x';
  if (T.gset.idx >= T.gset.list.length - 1) gpFinish(); else loadGamePuzzle(T.gset.idx + 1);
}

function gpFinish() {
  const S = T.gset;
  T.mode = 'done';
  setMsg(S.replay ? 'Replay finished.' : `Set finished: ${S.solvedClean} of ${S.list.length} solved without help.`, 'good');
  const again = S.opts ? () => startGamePuzzles(S.opts) : null;
  setActions([again ? ['Another set', again, 'primary go'] : null, ['Back to Puzzles', () => api.show('train')]]);
  finishParty(S, again, null);
}

function planCard(user) {
  const card = h('section', { class: 'card plan-card' });
  card.append(h('div', { class: 'cta-head' }, h('span', { class: 'cta-icon' }, icon('target')), h('strong', { text: 'Your training plan' })));
  if (!user) {
    card.append(h('p', { class: 'cta-text', text: 'Type your Chess.com username on the Games tab first. Then I can check your last 50 games and pick puzzles for your mistakes.' }));
    return card;
  }
  if (!T.report) {
    card.append(h('p', { class: 'cta-text', text: 'I\'ll check your last 50 games with Stockfish, find the kinds of mistakes you repeat, and pick puzzles that train exactly those. It takes a while the first time (games you\'ve already opened are quicker). Keep the screen on.' }));
    card.append(h('button', { class: 'btn primary', attrs: { type: 'button', id: 'plan-run' }, text: 'Check my last 50 games', on: { click: () => { unlockAudio(); api.runReport(50, { onDone: () => api.show('train') }); } } }));
    return card;
  }
  const r = T.report;
  card.append(h('p', { class: 'cta-text', text: `From your last ${r.games} games (${r.results.win} won, ${r.results.draw} drawn, ${r.results.loss} lost):` }));
  const list = h('ol', { class: 'plan-list' });
  T.plan.forEach((p, k) => {
    list.append(h('li', { class: 'plan-item' },
      h('div', { class: 'plan-main' }, h('strong', { text: p.name }), h('p', { class: 'plan-why', text: planReason(p, r) })),
      h('button', { class: 'btn small' + (k === 0 ? ' primary' : ''), attrs: { type: 'button', 'data-theme': p.theme }, text: 'Practise', on: { click: () => startPuzzles({ theme: p.theme, title: p.name, why: planReason(p, r) }) } })));
  });
  if (!T.plan.length) list.append(h('li', { text: 'No repeated mistakes stood out. Try mixed puzzles below to keep sharp.' }));
  card.append(list);
  card.append(h('div', { class: 'report-cta-row' },
    h('button', { class: 'btn ghost small', attrs: { type: 'button' }, text: 'Check again', on: { click: () => api.runReport(50, { onDone: () => api.show('train') }) } }),
    !COACH_CHAT_ON ? null : h('button', { class: 'btn ghost small', attrs: { type: 'button' }, text: 'Ask the coach about my plan', on: { click: () => { api.show('coachscreen'); askCoachScreen('What should I practise?'); } } })));
  return card;
}

/** One plain sentence: why this theme, from your own numbers. */
export function planReason(p, r) {
  const bits = [];
  for (const x of p.reasons.slice(0, 2)) {
    if (x.tag && TAG_INFO[x.tag]) bits.push(`${TAG_INFO[x.tag].title.toLowerCase()} (in ${x.games} of your ${r.games} games)`);
    else if (x.phase != null) bits.push(`your ${PHASE_NAMES[x.phase]}, your weakest part of the game (${Math.round(x.accuracy)}% accuracy)`);
  }
  return `${cap(p.what)} ${bits.length ? `Helps with ${bits.join(' and ')}.` : ''}`.trim();
}

function statsCard() {
  const s = T.stats;
  const card = h('section', { class: 'card stats-card' });
  card.append(h('div', { class: 'stats-row' },
    stat('Puzzle rating', s.games ? String(s.rating) : 'New'),
    stat('Solved', String(Object.values(s.done || {}).filter((x) => x === 1).length)),
    stat('Best streak', String(s.best || 0))));
  card.append(h('button', { class: 'btn primary wide', attrs: { type: 'button', id: 'mixed-btn' }, text: T.plan.length ? 'Start puzzles (picked for my mistakes)' : 'Start puzzles', on: { click: () => startPuzzles({ mixed: true, title: T.plan.length ? 'Daily mix' : 'Mixed puzzles' }) } }));
  return card;
}
function stat(label, value) { return h('div', { class: 'stat' }, h('span', { class: 'stat-val', text: value }), h('span', { class: 'stat-label', text: label })); }

function themesCard() {
  const card = h('section', { class: 'card' });
  card.append(h('h3', { class: 'card-title', text: 'Puzzles by theme' }));
  const grid = h('div', { class: 'theme-grid' });
  const order = ['hangingPiece', 'fork', 'pin', 'skewer', 'discoveredAttack', 'mateIn1', 'mateIn2', 'mateIn3', 'backRankMate', 'defensiveMove', 'trappedPiece', 'sacrifice', 'deflection', 'attraction', 'capturingDefender', 'intermezzo', 'quietMove', 'kingsideAttack', 'attackingF2F7', 'exposedKing', 'crushing', 'advancedPawn', 'promotion', 'endgame', 'rookEndgame', 'pawnEndgame', 'opening', 'zugzwang', 'smotheredMate', 'doubleCheck', 'xRayAttack', 'clearance', 'interference'];
  const SHOW = 8;
  order.forEach((th, k) => {
    const info = THEME_INFO[th];
    const st = T.stats.byTheme[th];
    grid.append(h('button', { class: 'theme-btn', attrs: { type: 'button', 'data-theme': th, title: info.what }, on: { click: () => startPuzzles({ theme: th, title: info.name, why: info.what }) } },
      h('strong', { text: info.name }), h('span', { text: st && st.n ? `${Math.round((st.ok / st.n) * 100)}% of ${st.n}` : info.what })));
    if (k >= SHOW) grid.lastChild.classList.add('more-theme');
  });
  card.append(grid);
  const more = h('button', { class: 'btn ghost small wide', attrs: { type: 'button', id: 'themes-more' }, text: `Show all ${order.length} themes`, on: { click: () => { card.classList.toggle('show-all'); more.textContent = card.classList.contains('show-all') ? 'Show fewer' : `Show all ${order.length} themes`; } } });
  card.append(more);
  return card;
}

function miniBoard(fen, orientation = 'w') {
  const c = new Chess(fen);
  const g = h('div', { class: 'mini-board', attrs: { role: 'img', 'aria-label': 'Opening position' } });
  for (let y = 0; y < 8; y++) for (let x = 0; x < 8; x++) {
    const file = orientation === 'w' ? x : 7 - x, rank = orientation === 'w' ? 7 - y : y;
    const sq = 'abcdefgh'[file] + (rank + 1);
    const cell = h('div', { class: 'mb-sq ' + ((file + rank) % 2 ? 'light' : 'dark') });
    const p = c.get(sq);
    if (p) cell.append(h('img', { attrs: { src: `pieces/${p.color}${p.type.toUpperCase()}.svg?s=2`, alt: '' } }));
    g.append(cell);
  }
  return g;
}

function openingsCard() {
  const card = h('section', { class: 'card' });
  card.append(h('h3', { class: 'card-title', text: 'Practise openings' }));
  const mine = new Set(((T.report && T.report.openings) || []).map((o) => o.name));
  const list = h('div', { class: 'opening-list' });
  const ranked = OPENINGS.slice().sort((a, b) => (b.family.some((f) => mine.has(f)) ? 1 : 0) - (a.family.some((f) => mine.has(f)) ? 1 : 0));
  for (const o of ranked) {
    const c = new Chess();
    for (const m of o.moves) c.move(m);
    const played = T.report && T.report.openings.find((x) => o.family.includes(x.name) && x.color === o.side);
    list.append(h('article', { class: 'opening-card', attrs: { 'data-opening': o.id } },
      miniBoard(c.fen(), o.side),
      h('div', { class: 'opening-info' },
        h('strong', { text: o.name }),
        h('span', { class: 'pill', text: o.side === 'w' ? 'You play White' : 'You play Black' }),
        played ? h('span', { class: 'fine', text: `You played this in ${played.games} of your last games (${Math.round((played.score / played.games) * 100)}% score).` }) : null,
        h('p', { class: 'opening-idea', text: o.idea }),
        h('div', { class: 'opening-btns' },
          h('button', { class: 'btn small primary', attrs: { type: 'button' }, text: 'Practise', on: { click: () => startOpening(o) } }),
          h('button', { class: 'btn small', attrs: { type: 'button' }, text: 'Its puzzles', on: { click: () => startPuzzles({ opening: o.tag, title: `${o.name} puzzles`, why: `Tactics that come up in the ${o.name}.` }) } })))));
  }
  card.append(list);
  return card;
}

async function lossesCard(user) {
  const card = h('section', { class: 'card' });
  card.append(h('h3', { class: 'card-title', text: 'Replay your losses' }));
  const games = (api.games() || []).filter((g) => g.me && g.outcome && g.outcome !== 'draw' && g.outcome !== g.me).slice(0, 10);
  if (!user || !games.length) { card.append(h('p', { class: 'fine', text: 'Your recent lost games will show up here. Start from your mistake and play on against Stockfish until you find a better way.' })); return card; }
  card.append(h('p', { class: 'fine', text: 'Start from the move where it went wrong. Stockfish plays your opponent\'s side, at about their rating. Ask for hints whenever you like.' }));
  const ul = h('ul', { class: 'loss-list' });
  for (const g of games) {
    const opp = g.me === 'w' ? g.black : g.white;
    ul.append(h('li', {}, h('button', { class: 'loss-btn', attrs: { type: 'button', 'data-game': g.id }, on: { click: () => startReplay(g) } },
      h('strong', { text: `vs ${opp.name} (${opp.rating || '?'})` }), h('span', { text: `${g.timeClass || ''} · ${g.endText || 'lost'}` }))));
  }
  card.append(ul);
  return card;
}

// ---------- the board screen (puzzles, openings, play on) ----------
function openPz(title, sub, game = false) {
  if (document.body.dataset.screen === 'train') T.returnSub = T.sub || null;
  api.stopOthers();
  const was = document.body.dataset.screen;
  api.show('pz');
  if (was !== 'pz') openFrom($('pz'));
  ensureBoard();
  loadDeep();
  readySounds(); readyVoice();
  closeParty();
  document.body.dataset.pz = game ? 'game' : 'board'; // the full game look for puzzles, a calmer one for openings and play
  T.prev = null;
  T.replay = 0;
  showExplain('');
  ensureStage().scene(T.stats);
  stage.mood('idle');
  $('pz-title').textContent = title;
  $('pz-sub').textContent = sub || '';
  $('pz-count').textContent = '';
  $('pz-evalbar').hidden = true;
  T.chat = [];
  $('pz-chat-log').textContent = '';
  renderChips();
}

function setMsg(text, cls = '') {
  const el = $('pz-msg');
  el.className = 'coach pz-msg ' + cls + (text.length > 150 ? ' tiny' : text.length > 95 ? ' smaller' : '');
  el.textContent = text;
}

/** A longer explanation, in its own card under the buttons. */
function showExplain(text) {
  const el = $('pz-explain');
  el.hidden = !text;
  el.textContent = text;
  if (text) el.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
}

// ----- "Previous move": watch their last move again, and see which piece they took -----
/** Remember the opponent's move: the position before it and the move itself. */
function setPrev(fen, uci) {
  T.prev = null;
  try {
    const c = new Chess(fen);
    const mv = c.move({ from: uci.slice(0, 2), to: uci.slice(2, 4), promotion: uci[4] || undefined });
    const at = mv.flags.includes('e') ? mv.to[0] + mv.from[1] : mv.to; // en passant: the pawn stands next to the square
    T.prev = { fen, after: c.fen(), from: mv.from, to: mv.to, san: mv.san, piece: mv.piece, captured: mv.captured || null, at, color: mv.color };
  } catch { /* nothing to show */ }
  return T.prev;
}
/** "They took your knight with their rook" or "They played rook to e1". */
const theyDid = (p, played, verb = 'played') => (p && p.captured ? `They ${verb === 'played' ? 'took' : 'take'} your ${NAMES[p.captured]} on ${p.at} with their ${NAMES[p.piece]}` : `They ${verb} ${played}`);
const tookText = (p) => (p && p.captured ? ` and took your ${NAMES[p.captured]}` : '');

async function showPrevious() {
  const p = T.prev;
  if (!p || !board || board.fen !== p.after) return; // only while their move is the last thing that happened
  draw({ fen: p.fen, movable: false, taken: p.captured ? p.at : null });
  const token = T.replay; // any other drawing on the board (a hint, the next puzzle) stops the replay
  stage.mood(p.captured ? 'shock' : 'think', 2600);
  setMsg(p.captured ? `Rewinding… watch your ${NAMES[p.captured]} on ${p.at}.` : 'Rewinding… this was the board before their move.');
  await new Promise((r) => setTimeout(r, p.captured ? 1300 : 950));
  if (T.prev !== p || T.replay !== token || document.body.dataset.screen !== 'pz') return;
  play(p.captured ? 'capture' : 'move');
  draw({ fen: p.after, lastMove: { from: p.from, to: p.to }, arrows: [{ from: p.from, to: p.to, color: 'threat' }], movable: true });
  setMsg(`They ${/^O-O/.test(p.san) ? 'castled' : `moved their ${NAMES[p.piece]} from ${p.from} to ${p.to}`}${tookText(p)}. Your move.`);
}
/** The button for it, with a picture of the piece they took. */
function prevAction() { return T.prev ? ['Previous move', showPrevious, 'ghost', 'replay', T.prev.captured ? `pieces/${T.prev.color === 'w' ? 'b' : 'w'}${T.prev.captured.toUpperCase()}.svg?s=2` : null] : null; }

function setActions(list) {
  const box = $('pz-actions');
  box.textContent = '';
  const shown = list.filter((x) => x && x[0]);
  box.classList.toggle('tools', shown.length >= 3 && shown.every((x) => x[3]));
  for (const [text, fn, cls, ic, img] of shown) box.append(h('button', { class: 'btn ' + (cls || ''), attrs: { type: 'button' }, on: { click: fn } }, ic ? icon(ic) : null, h('span', { text }), img ? h('img', { class: 'took', attrs: { src: img, alt: 'They took this piece' } }) : null));
}

function draw({ fen, lastMove = null, arrows = [], movable = true, orientation, taken = null, slow = false }) {
  const b = ensureBoard();
  if (orientation) b.setOrientation(orientation === 'w' ? 'white' : 'black');
  let check = null;
  try { const c = new Chess(fen); if (c.inCheck()) check = c.findPiece({ type: 'k', color: c.turn() })[0] || null; } catch { /* ignore */ }
  T.replay = (T.replay || 0) + 1;
  const before = b.fen, moved = b.fen && b.fen !== fen && lastMove && lastMove.from !== lastMove.to;
  if (b.fen !== fen) b.fx.clear();
  if (moved && slow) b.fx.slow(lastMove.to);
  b.set({ fen, lastMove, arrows, movable, check, taken });
  if (!moved) return;
  const on = b.pieceOn(lastMove.to) && new Chess(fen).get(lastMove.to);
  if (on) {
    b.fx.land(lastMove.to, on.type);
    const was = new Chess(before), piece = was.get(lastMove.from), long = Math.hypot(lastMove.from.charCodeAt(0) - lastMove.to.charCodeAt(0), lastMove.from[1] - lastMove.to[1]);
    if (piece && piece.type === 'p' && on.type !== 'p') b.fx.promote(lastMove.to);
    if (piece && was.get(lastMove.to) && long >= 4) b.fx.trail(lastMove.from, lastMove.to, 'blade');
    else if (piece && T.run && piece.color === T.run.color && T.mode === 'puzzle' && !T.set.replay && streakNow() >= 5) b.fx.trail(lastMove.from, lastMove.to, 'spark');
  }
  if (check) { if (new Chess(fen).isCheckmate()) { const r = b === board && T.run && T.run.p && ['puzzle', 'gp', 'battle'].includes(T.mode) ? T.run : null; if (r && !r.done && hardOne(r) && Math.random() < 0.3) b.fx.rare = true; b.fx.mate(check, matedBy(fen, check, lastMove.to)); } else b.fx.check(check); }
}

/** Which piece gives the mate: the one that moved, unless it only opened the way for another. */
function matedBy(fen, king, moved) {
  const c = new Chess(fen), by = c.attackers(king, c.turn() === 'w' ? 'b' : 'w');
  const sq = by.includes(moved) || !by.length ? moved : by[0];
  return { sq, type: c.get(sq).type };
}

/** The board answers back: a shake for a wrong move, a pop of colour on the square for a right one. */
function shake() { board.fx.dim(); const el = $('pz-board'); el.classList.remove('shake'); void el.offsetWidth; el.classList.add('shake'); }
function pop(sq, n = 8) { if (still()) return; const c = board.squareCentre(sq); burst(c.x, c.y, n, c.size * 1.1); }
const streakNow = () => T.stats.streak || 0;
const says = (kind) => bramSays(kind, heroRank(T.stats));
/** His old words, written under the picture for as long as they last. */
let sub = null, subT = 0; onBram((text, sec) => { clearTimeout(subT); if (!text) { sub?.classList.remove('on'); return; } if (!sub) { sub = document.createElement('p'); sub.className = 'bram-says'; } if (sub.parentNode !== document.body) document.body.append(sub); sub.textContent = text; void sub.offsetWidth; sub.classList.add('on'); subT = setTimeout(() => sub.classList.remove('on'), sec * 1000 + 500); });
/** The chime for a solve. A checkmate film has its own sounds, and his line comes at the end of it. */
function chime(name) { if (board.fx.filming) board.fx.over = () => says('w'); else { play(name); says(board.fx.ended ? 'w' : 'g'); } }
function bar() {
  const S = T.mode === 'gp' ? T.gset : T.set;
  if (S) stage.bar(S.idx, S.list.length, S.results, streakNow());
}
/** Every wrong move and every hint costs one medal step; after "Show answer" only black is left. */
const wrongMoves = (run) => run.mistakes + run.hints + (run.base || 0);
const openMedal = (run) => MEDALS[medalFor(wrongMoves(run))].name;
/**
 * A solved puzzle puts a jigsaw piece on the road (the 20th opens the next world), or improves the piece it
 * already has there. Returns what happened, in words.
 */
function earnPiece(source, medal, sq) {
  const S = T.mode === 'gp' ? T.gset : T.set;
  const clean = medal === 'D';
  const got = placePiece(T.stats, source, medal, S.slots ? S.slots[S.idx] : -1);
  S.results[S.idx] = got.medal;
  S.at = S.at || [];
  S.at[S.idx] = got.index;
  if (got.isNew) S.placed = (S.placed || 0) + 1; else if (got.better) { S.improved = (S.improved || 0) + 1; if (got.medal === 'D') addFeat(T.stats, 'polished'); }
  saveStats(T.stats);
  bar();
  if (clean) board.fx.glint(sq);
  stage.mood(clean ? 'star' : medal === 'K' ? 'think' : 'cool', 2600);
  const idx = S.idx;
  let how = null;
  board.fx.info = () => ({ lines: [`${cap(MEDALS[got.medal].name)} piece${streakNow() >= 3 ? `, ${streakNow()} in a row` : ''}`, S.said], next: S.idx >= S.list.length - 1 ? 'Finish' : 'Next puzzle' });
  board.fx.busy.then((h) => { how = h; return stage.award(T.stats, got, board.squareCentre(sq)); }).then(() => {
    cheer();
    if (document.body.dataset.screen !== 'pz' || (T.set !== S && T.gset !== S)) return;
    if (got.worldDone && S.idx === idx) worldParty(got.world, worldQuality(T.stats, got.world), { onNext: () => api.show('train'), onStay: () => { stage.scene(T.stats); } });
    else if (S.idx === idx && ((waitingQuest(T.stats) && !questsOf(T.stats).now.took) || battleDue(T.stats))) setTimeout(() => { if (S.idx === idx && ['puzzle', 'gp'].includes(T.mode) && document.body.dataset.screen === 'pz' && !document.querySelector('.party')) $('pz-actions').querySelector('.go')?.click(); }, 1100);
    else if (S.idx === idx && how === 'next' && !document.querySelector('.party')) $('pz-actions').querySelector('.go')?.click();
    else if (S.idx === idx && clean && streakNow() >= 3 && T.mode === 'puzzle') stage.mood('cool', 2500);
  });
  if (got.isNew && !got.worldDone && meet(T.stats)) saveStats(T.stats); // someone is waiting further on: see questFirst
  const name = MEDALS[got.medal].name;
  return got.isNew ? `${cap(name)} piece.` : got.better ? `Your piece went from ${MEDALS[got.old].name} to ${name}.` : got.medal === 'D' ? 'Still a diamond piece.' : `Your piece stays ${name}.`;
}

/** Tell you about any achievement you've just earned. */
function cheer() { announce(T.stats, { onOpen: () => api.show('awards'), sound: () => play('snap') }); saveStats(T.stats); }

/** Play pieces of the road again: the same puzzles, for a better medal. The puzzle rating stays as it is. */
export async function replayPieces(indexes, title) {
  const src = indexes.map((i) => pieceSource(T.stats, i));
  const own = indexes.filter((_, k) => src[k] && src[k].spot);
  if (own.length === indexes.length) { // positions from your own games
    openPz(title, '', true);
    T.mode = 'gp';
    const list = own.slice(0, 20);
    T.gset = { list: list.map((i) => pieceSource(T.stats, i).spot), slots: list, replay: true, idx: 0, title, solvedClean: 0, results: [], opts: null };
    loadGamePuzzle(0);
    return;
  }
  openPz(title, '', true);
  setMsg('Loading puzzles…');
  setActions([]);
  const job = ++T.job;
  const slots = indexes.filter((_, k) => !(src[k] && src[k].spot)).slice(0, 20);
  const refs = slots.map((i) => pieceSource(T.stats, i));
  let list;
  try {
    list = await findPuzzles(refs);
    if (list.some((p) => !p)) { // older pieces, or a puzzle we no longer ship: a new one takes the place
      const all = await loadPuzzles(myRating());
      const rating = T.stats.games >= 10 ? T.stats.rating : myRating();
      const spare = pickPuzzles(all, { rating, n: slots.length, done: T.stats.done, random: true, spread: 250 });
      list = list.map((p) => p || spare.pop());
    }
  } catch (e) { setMsg(e.message || 'Could not load the puzzles.', 'error'); return; }
  if (job !== T.job) return;
  const ok = list.map((p, k) => [p, slots[k]]).filter(([p]) => p);
  if (!ok.length) { setMsg('Could not find that puzzle.', 'error'); return; }
  T.mode = 'puzzle';
  T.set = { list: ok.map(([p]) => p), slots: ok.map(([, i]) => i), replay: true, counted: [], idx: 0, title, solvedClean: 0, results: [] };
  loadPuzzle(0);
}

function onMove(from, to, promotion) {
  unlockAudio();
  if (T.mode === 'puzzle') return onPuzzleMove(from, to, promotion);
  if (T.mode === 'opening') return onOpeningMove(from, to, promotion);
  if (T.mode === 'play') return onPlayMove(from, to, promotion);
  if (T.mode === 'gp') return onGamePuzzleMove(from, to, promotion);
  if (T.mode === 'quest') return onQuestMove(from, to, promotion);
  if (T.mode === 'battle') return onBattleMove(from, to, promotion);
  return undefined;
}

// ----- puzzles -----
export async function startPuzzles({ theme = null, themes = null, phase = null, opening = null, mixed = false, random = false, title = 'Puzzles', why = '', n = 10 } = {}) {
  openPz(title, why, true);
  setMsg('Loading puzzles…');
  setActions([]);
  const job = ++T.job;
  let all;
  try { all = await loadPuzzles(myRating()); } catch (e) { setMsg(e.message || 'Could not load the puzzles.', 'error'); return; }
  if (job !== T.job) return;
  if (!T.stats.games && api.myRating()) { T.stats.rating = api.myRating(); saveStats(T.stats); } // start at your real rating
  const rating = T.stats.games >= 10 ? T.stats.rating : myRating();
  // first the puzzles that are still waiting for you in this set, then new ones behind them
  const waiting = waitingFor(T.stats, title).filter((w) => !(w.id in T.stats.done));
  let kept;
  try { kept = (await findPuzzles(waiting)).filter(Boolean).slice(0, n); } catch { kept = []; }
  if (job !== T.job) return;
  let set = [];
  if (mixed && T.plan.length) {
    // a mix of your top plan themes: 4 + 3 + 2 + 1
    const counts = [4, 3, 2, 1];
    const seen = new Set();
    T.plan.slice(0, 4).forEach((p, k) => { for (const x of pickPuzzles(all, { theme: p.theme, rating, n: counts[k] + 3, done: T.stats.done })) if (!seen.has(x.id) && set.filter((y) => y._theme === p.theme).length < counts[k]) { seen.add(x.id); set.push({ ...x, _theme: p.theme }); } });
  } else set = pickPuzzles(all, { theme, themes, phase, opening, rating, n, done: T.stats.done, random, spread: random ? 250 : 150 });
  set = kept.concat(set.filter((p) => !kept.some((k) => k.id === p.id))).slice(0, n);
  if (!set.length) { setMsg('No puzzles found for that. Try another theme.', 'error'); return; }
  T.mode = 'puzzle';
  T.set = { list: set, idx: 0, title, theme, themes, phase, opening, random, why, solvedClean: 0, results: [], waiting: set.map((p) => waiting.find((w) => w.id === p.id) || { id: p.id, rating: p.rating, m: 0 }) };
  keepWaiting(T.stats, title, T.set.waiting);
  saveStats(T.stats);
  loadPuzzle(0);
}

/** base: medal steps already lost (4 when you've just seen the answer). */
function loadPuzzle(k, base = 0) {
  window.scrollTo({ top: 0 });
  const S = T.set;
  S.idx = k;
  const p = S.list[k];
  const run = new PuzzleRun(p), wait = S.waiting && S.waiting.find((w) => w.id === p.id);
  run.base = Math.max(base, wait ? wait.m : 0); // wrong moves from before you left still count
  T.run = run;
  T.hintArrow = [];
  T.prev = null;
  showExplain('');
  stage.scene(T.stats, S.slots ? S.slots[k] : S.at && S.at[k] != null ? S.at[k] : -1);
  stage.mood('idle');
  bar();
  stage.skulls(p.rating);
  $('pz-count').textContent = `${k + 1} of ${S.list.length}`;
  const start = new Chess(p.fen);
  const setup = { from: p.moves[0].slice(0, 2), to: p.moves[0].slice(2, 4) };
  // show the position before their move first, then play it, so you see what just happened
  draw({ fen: start.fen(), orientation: run.color, movable: false });
  const themeName = S.theme && THEME_INFO[S.theme] ? THEME_INFO[S.theme].name.toLowerCase() : null;
  setMsg(`${run.color === 'w' ? 'White' : 'Black'} to move. Puzzle rated ${p.rating}. ${themeName ? `Theme: ${themeName}.` : ''}`);
  setActions([]);
  setTimeout(() => {
    if (T.run !== run) return;
    draw({ fen: run.fen, lastMove: setup, movable: true });
    const pv = setPrev(p.fen, p.moves[0]);
    play(pv && pv.captured ? 'capture' : 'move');
    stage.mood(pv && pv.captured ? 'shock' : 'think', 1800);
    says('t');
    const opp = PMu(p.fen, p.moves[0]);
    setMsg(`${theyDid(pv, opp)}. Find the best move for ${run.color === 'w' ? 'White' : 'Black'}.${wait && wait.m && !base ? ` You have ${wait.m} wrong move${wait.m === 1 ? '' : 's'} here from before.` : ''}`);
    puzzleActions();
  }, 700);
}

function puzzleActions() {
  const run = T.run;
  if (!run) return;
  if (run.done) {
    const last = T.set.idx >= T.set.list.length - 1;
    setActions([[last ? 'Finish' : 'Next puzzle', () => questFirst(() => (last ? finishSet() : loadPuzzle(T.set.idx + 1))), 'primary go'], run.shown ? ['Try it now', () => loadPuzzle(T.set.idx, 4)] : T.set.results[T.set.idx] === 'D' ? null : ['Replay', () => loadPuzzle(T.set.idx)], ['Explain', explainSolution, '', 'bulb'], COACH_CHAT_ON ? ['Talk to coach', () => $('pz-chat-input').focus()] : null]);
    return;
  }
  setActions([[askLabel(heroRank(T.stats)), puzzleHint, 'ask', 'bulb'], prevAction(), ['Show answer', showAnswer, 'ghost', 'eye'], ['Skip', () => skipPuzzle(), 'ghost', 'skip']]);
}

function onPuzzleMove(from, to, promotion) {
  const run = T.run;
  if (!run || run.done) return;
  const fenBefore = run.fen;
  const res = run.tryMove(from, to, promotion || 'q');
  if (res.illegal) return;
  if (!res.ok) {
    noteRun(run);
    play('bad');
    says('x');
    shake();
    stage.mood(run.mistakes >= 3 ? 'sad' : run.mistakes === 2 ? 'shock' : 'oops', 2200);
    const mv = res.move;
    draw({ fen: mv.after, lastMove: { from: mv.from, to: mv.to }, movable: false });
    const tried = plainMove(mv.san);
    setMsg(`${quip('bad')} ${cap(tried)} isn't it. ${run.mistakes >= 2 ? `Try "${askLabel(heroRank(T.stats))}" if you\'re stuck.` : 'Look again: checks, captures, threats.'}`, 'bad');
    setTimeout(() => { if (T.run === run && !run.done) draw({ fen: fenBefore, lastMove: T.prev && T.prev.after === fenBefore ? { from: T.prev.from, to: T.prev.to } : null, movable: true }); }, 900);
    T.lastWrong = uciOf(mv);
    return;
  }
  play(soundForMove(res.move));
  if (res.solved) return puzzleSolved(res);
  draw({ fen: res.move.after, lastMove: { from: res.move.from, to: res.move.to }, movable: false });
  setMsg(`${quip('good')} ${cap(plainMove(res.move.san))}. Keep going…`, 'good');
  stage.mood('happy', 1500);
  pop(res.move.to);
  T.prev = null;
  setTimeout(() => {
    if (T.run !== run) return;
    if (res.reply) { draw({ fen: run.fen, lastMove: { from: res.reply.from, to: res.reply.to }, movable: true }); play(soundForMove(res.reply)); const pv = setPrev(res.move.after, uciOf(res.reply)); if (pv && pv.captured) stage.mood('shock', 1500); if (gaveUp(res)) board.fx.ghost(res.reply.to, `pieces/${res.move.color}${res.reply.captured.toUpperCase()}.svg?s=2`); setMsg(`${theyDid(pv, plainMove(res.reply.san), 'answer')}. What now?`); }
    puzzleActions();
  }, 650);
}

/** Remember the wrong moves on this puzzle, in case you leave; or that it's no longer waiting. */
function noteRun(run, over = false) {
  const S = T.set;
  if (!S || !S.waiting) return;
  const w = S.waiting.find((x) => x.id === run.p.id);
  if (!w) return;
  if (over) S.waiting = S.waiting.filter((x) => x !== w); else w.m = wrongMoves(run);
  keepWaiting(T.stats, S.title, S.waiting);
  saveStats(T.stats);
}

/** You let them take the piece you just moved, for less than it's worth, and it was the right move. */
function gaveUp(res) {
  const worth = { p: 1, n: 3, b: 3, r: 5, q: 9 }, r = res.reply;
  return !!(r && r.captured && r.to === res.move.to && worth[r.captured] - (worth[res.move.captured] || 0) >= 2);
}

function puzzleSolved(res) {
  const run = T.run;
  draw({ fen: run.fen, lastMove: { from: res.move.from, to: res.move.to }, movable: false, slow: hardOne(run) });
  const S = T.set;
  noteRun(run, true);
  const r = first(S) ? recordResult(T.stats, run.p, { solved: true, mistakes: run.mistakes + (run.base || 0), hints: run.hints }) : { change: 0, clean: false };
  if (r.clean) S.solvedClean++;
  chime('good');
  T.prev = null;
  const news = earnPiece({ puzzle: run.p }, medalFor(wrongMoves(run)), res.move.to);
  const msg = `${res.mate ? 'Checkmate! ' : ''}Solved${r.clean && streakNow() >= 3 ? `, ${streakNow()} in a row` : ''}. ${news} ${r.change ? `Puzzle rating ${T.stats.rating} (${r.change > 0 ? '+' : ''}${r.change}).` : ''}`;
  S.said = r.change ? `Rating ${T.stats.rating} (${r.change > 0 ? '+' : ''}${r.change})` : '';
  setMsg(msg, 'good');
  puzzleActions();
}
/** A puzzle worth a slow last move: a quick look misses the idea, or it's well above your rating. */
const hardOne = (run) => run.p.deep || run.p.rating >= T.stats.rating + 150;
/** Only the first go at a puzzle counts for your rating and streak. */
function first(S) {
  if (S.replay || (S.counted = S.counted || [])[S.idx]) return false;
  S.counted[S.idx] = true;
  return true;
}

/** First hint: which piece. Second: the move. Counted for each move you have to find; asking again for the same one is free. */
function hintLevel(run) {
  if (run.hintStep !== run.step) { run.hintStep = run.step; run.hintSeen = 0; }
  const fresh = run.hintSeen < 2;
  if (fresh) { run.hintSeen++; run.helps = (run.helps || 0) + 1; }
  return { level: run.hintSeen };
}

function puzzleHint() {
  const run = T.run;
  if (!run || run.done) return;
  const { level } = hintLevel(run);
  const h1 = run.hint(level);
  if (!h1) return;
  run.hints = run.helps;
  noteRun(run);
  stage.mood('wink', 2600);
  if (level === 1) {
    const th = (T.set && T.set.theme && run.p.themes.includes(T.set.theme) ? T.set.theme : null) || run.p.themes.find((t) => THEME_INFO[t] && !['middlegame', 'endgame', 'opening', 'short', 'long', 'crushing', 'advantage', 'equality'].includes(t));
    draw({ fen: run.fen, lastMove: { from: h1.from, to: h1.from }, movable: true });
    setMsg(`Bram says: look at your ${NAMES[h1.piece] || 'piece'} on ${h1.from}.${th ? ` Idea: ${THEME_INFO[th].name.toLowerCase()}.` : ''} ${cap(openMedal(run))} is now the best you can get.`);
  } else {
    draw({ fen: run.fen, arrows: [{ from: h1.from, to: h1.to, color: 'best' }], movable: true });
    setMsg(`Play ${PMu(run.fen, run.expected)} (the green arrow).`);
  }
}

function showAnswer() {
  const run = T.run;
  if (!run || run.done) return;
  run.hints = 3;
  run.shown = true;
  const steps = [];
  while (!run.done) {
    const exp = run.expected;
    const fen0 = run.fen;
    const r = run.tryMove(exp.slice(0, 2), exp.slice(2, 4), exp[4]);
    if (!r.ok) break;
    steps.push(plainMove(r.move.san) + (r.reply ? `, they play ${plainMove(r.reply.san)}` : ''));
    void fen0;
  }
  noteRun(run, true);
  if (first(T.set)) recordResult(T.stats, run.p, { solved: false });
  saveStats(T.stats);
  T.prev = null;
  if (!T.set.results[T.set.idx]) T.set.results[T.set.idx] = 'x';
  bar();
  stage.mood('think', 3000);
  draw({ fen: run.fen, movable: false });
  setMsg(`The answer: ${steps.join('; then ')}.`, '');
  puzzleActions();
}

function skipPuzzle() {
  const run = T.run;
  if (run && !run.done) { noteRun(run, true); if (first(T.set)) recordResult(T.stats, run.p, { solved: false }); saveStats(T.stats); if (!T.set.results[T.set.idx]) T.set.results[T.set.idx] = 'x'; }
  if (T.set.idx >= T.set.list.length - 1) finishSet(); else loadPuzzle(T.set.idx + 1);
}

function finishSet() {
  const S = T.set;
  T.mode = 'done';
  setMsg(S.replay ? 'Replay finished.' : `Set finished: ${S.solvedClean} of ${S.list.length} solved without help. Your puzzle rating is ${T.stats.rating}.`, 'good');
  const again = S.replay ? null : () => startPuzzles({ theme: S.theme, themes: S.themes, phase: S.phase, opening: S.opening, random: S.random, title: S.title, why: S.why });
  setActions([again ? ['Another set', again, 'primary go'] : null, ['Back to Puzzles', () => api.show('train')]]);
  finishParty(S, again, T.stats.rating);
}

function finishParty(S, again, rating) {
  if (!S.replay && !S.told && S.list.length >= 10 && S.results.length === S.list.length && S.results.every((x) => x === 'D')) addFeat(T.stats, 'flawless');
  S.told = true;
  cheer();
  const results = S.list.map((_, k) => S.results[k] || 'x');
  // pieces of this set that could still become diamond
  const rest = (S.at || []).filter((i) => i != null && roadOf(T.stats).q[i] !== 'D');
  setParty({ results, rating, title: S.title, replay: !!S.replay, placed: S.placed || 0, improved: S.improved || 0, rest: rest.length, onRest: () => replayPieces(rest, S.title), onAgain: again, onRoad: () => { T.returnSub = null; api.show('train'); } });
}

// ----- side quests -----
/** Someone on the road wants a word? Then that comes first; after it, next() carries on where you were. */
function questFirst(next) {
  const b = battleDue(T.stats);
  if (b) { document.querySelector('.party')?.remove(); return battleIntro(T.stats, b, { onFight: () => { startBattle(b, next); setTimeout(() => says('b'), 900); }, onLater: () => { T.returnSub = null; if (document.body.dataset.screen !== 'train') api.show('train'); } }); }
  const q = waitingQuest(T.stats);
  if (!q) return next();
  if (questsOf(T.stats).now.took) return startQuest(q, next);
  return questOffer(T.stats, q, { onTake: () => { saveStats(T.stats); startQuest(q, next); }, onGone: () => { saveStats(T.stats); next(); } });
}

function startQuest(q, next) {
  const from = { mode: T.mode, run: T.run, gp: T.gp };
  openPz(q.who, '', true);
  T.mode = 'quest';
  T.gp = null;
  T.quest = { q, p: questPuzzle(q), next: () => { T.quest = null; T.mode = from.mode; T.run = null; T.gp = null; if (from.mode) stage.scene(T.stats); next(); }, helps: {} };
  document.querySelector('.party')?.remove();
  stage.quest(T.stats, q, { onLeave: leaveQuest });
  resetQuest(true);
}

/** Back to the position as you were given it. Try as often as you like. */
function resetQuest(first = false) {
  const Q = T.quest, run = new PuzzleRun(Q.p), p = Q.p;
  T.run = run;
  T.prev = null;
  run.last = { from: p.moves[0].slice(0, 2), to: p.moves[0].slice(2, 4) };
  const side = run.color === 'w' ? 'White' : 'Black', tries = questsOf(T.stats).now.tries;
  const go = () => {
    if (T.run !== run) return;
    draw({ fen: run.fen, lastMove: run.last, movable: true });
    const pv = setPrev(p.fen, p.moves[0]);
    if (first) play(pv && pv.captured ? 'capture' : 'move');
    stage.mood('think', 1800);
    setMsg(`${theyDid(pv, PMu(p.fen, p.moves[0]))}. You play ${side}. ${tries && first ? `You've tried ${tries} ${tries === 1 ? 'time' : 'times'}.` : `${goalText(Q.q)}.`}`);
    questActions();
  };
  if (!first) return go();
  draw({ fen: p.fen, orientation: run.color, movable: false });
  setMsg(`${Q.q.who}: "It's all here, the way we left it."`);
  setActions([]);
  return setTimeout(go, 900);
}

function questActions() {
  const run = T.run;
  if (T.mode !== 'quest' || !run) return;
  if (run.lost) { setActions([['Start again', () => resetQuest(), 'primary go', 'replay'], [askLabel(heroRank(T.stats)), () => { resetQuest(); questHelp(); }, 'ask', 'bulb']]); return; }
  setActions([[askLabel(heroRank(T.stats)), questHelp, 'ask', 'bulb'], prevAction(), ['Reset', () => resetQuest(), 'ghost', 'replay'], ['Leave', leaveQuest, 'ghost', 'cross']]);
}

function leaveQuest() {
  const Q = T.quest;
  if (!Q || (T.run && T.run.done)) return;
  questLeave(T.stats, Q.q, { onStay: () => {}, onGone: () => { saveStats(T.stats); Q.next(); } });
}

/** Bram helps, but doesn't give the move away: first what kind of move, then which piece. */
function questHelp() {
  const Q = T.quest, run = T.run;
  if (!Q || !run || run.done || run.lost || run.wait) return;
  const n = Q.helps[run.step] = Math.min(2, (Q.helps[run.step] || 0) + 1);
  stage.mood('wink', 3200);
  const u = run.expected;
  if (n === 2) draw({ fen: run.fen, lastMove: { from: u.slice(0, 2), to: u.slice(0, 2) }, movable: true });
  setMsg(advice(heroRank(T.stats), run.chess, u, n));
}

async function onQuestMove(from, to, promotion) {
  const Q = T.quest, run = T.run;
  if (!Q || !run || run.done || run.lost) return;
  const fen0 = run.fen, res = run.tryMove(from, to, promotion || 'q');
  if (res.illegal) return;
  if (res.ok) {
    if (!res.solved) play(soundForMove(res.move));
    if (res.solved) { questSolved(res); return; }
    draw({ fen: res.move.after, lastMove: { from: res.move.from, to: res.move.to }, movable: false });
    setMsg(`${quip('good')} ${cap(plainMove(res.move.san))}.`, 'good');
    stage.mood('happy', 1500);
    pop(res.move.to);
    T.prev = null;
    run.wait = true;
    setTimeout(() => {
      if (T.run !== run) return;
      run.wait = false;
      run.last = { from: res.reply.from, to: res.reply.to };
      draw({ fen: run.fen, lastMove: run.last, movable: true });
      play(soundForMove(res.reply));
      const pv = setPrev(res.move.after, uciOf(res.reply));
      if (gaveUp(res)) board.fx.ghost(res.reply.to, `pieces/${res.move.color}${res.reply.captured.toUpperCase()}.svg?s=2`);
      setMsg(`${theyDid(pv, plainMove(res.reply.san), 'answer')}. What now?`);
      questActions();
    }, 750);
    return;
  }
  // a wrong move stays on the board, so you can see what's wrong with it
  run.lost = true;
  questsOf(T.stats).now.tries++;
  saveStats(T.stats);
  const mv = res.move, told = `${cap(plainMove(mv.san))} lets it slip.`;
  T.prev = null;
  draw({ fen: mv.after, lastMove: { from: mv.from, to: mv.to }, movable: false });
  play('bad');
  shake();
  stage.mood(questsOf(T.stats).now.tries % 4 === 0 ? 'sad' : 'oops', 2600);
  setMsg(`${told} Start again: ${Q.q.who} has time.`, 'bad');
  questActions();
  try {
    const r = await evalPosition(fen0, [uciOf(mv)], mv.after, settings().level, { multipv: 1, spec: { depth: 12, movetime: 900 } });
    const u = r.lines[0] && r.lines[0].pv[0];
    if (!u || T.run !== run || document.body.dataset.screen !== 'pz') return;
    draw({ fen: mv.after, lastMove: { from: mv.from, to: mv.to }, arrows: [{ from: u.slice(0, 2), to: u.slice(2, 4), color: 'threat' }], movable: false });
    setMsg(`${told} They answer ${PMu(mv.after, u)}. Start again: ${Q.q.who} has time.`, 'bad');
  } catch { /* without the answer it still says it was wrong */ }
}

function questSolved(res) {
  const Q = T.quest, run = T.run;
  draw({ fen: run.fen, lastMove: { from: res.move.from, to: res.move.to }, movable: false, slow: Q.q.skulls >= 3 });
  T.prev = null;
  setActions([]);
  setMsg(res.mate ? 'Checkmate. That\'s the quest done.' : 'That\'s it. The quest is done.', 'good');
  stage.mood('star', 4000);
  chime('good');
  board.fx.info = () => ({ lines: ['The quest is done.'], next: 'Take your reward' });
  board.fx.glint(res.move.to);
  winQuest(T.stats); // the reward is yours from here on, even if you close the app now
  saveStats(T.stats);
  board.fx.busy.then(() => new Promise((r) => setTimeout(r, 900))).then(() => {
    if (T.run !== run) return;
    if (document.body.dataset.screen !== 'pz') { T.quest = null; T.mode = null; return; }
    questWon(T.stats, Q.q, { rank: heroRank(T.stats), onChange: () => saveStats(T.stats), onDone: () => { Q.next(); cheer(); } });
  });
}

// ----- battles -----
/** The army is in front of you. Every position you win is a charge; a wrong move costs a banner. */
async function startBattle(b, next) {
  openPz(b.name, '', true);
  T.mode = 'battle'; T.gp = null; T.run = null; T.quest = null;
  const w = warOf(T.stats);
  if (!w.now) w.now = { ids: null, wave: 0, banners: BANNERS, lost: 0 };
  const strip = stage.battle(T.stats, b, { onLeave: leaveBattle }), B = T.battle = { b, next, strip, list: null, helps: {} };
  strip.show(w.now.banners, w.now.wave);
  setMsg('The scouts are coming back…'); setActions([]);
  const rating = T.stats.games >= 10 ? T.stats.rating : myRating();
  try {
    if (w.now.ids) { const got = await findPuzzles(w.now.ids); if (got.length === b.waves && got.every(Boolean)) B.list = got; }
    if (!B.list) {
      const list = [], done = { ...T.stats.done };
      for (let k = 0; k < b.waves; k++) { const r = strength(b, k, rating, w.now.lost), one = pickPuzzles(await loadPuzzles(r), { rating: r, n: 1, done, random: true, spread: 60 })[0]; if (one) { list.push(one); done[one.id] = 1; } }
      if (list.length < b.waves) throw new Error('Could not load the battle. Check your connection and try again.');
      B.list = list; w.now.ids = list.map((p) => ({ id: p.id, rating: p.rating })); w.now.wave = 0; w.now.banners = BANNERS;
    }
  } catch (e) { if (T.battle === B) { setMsg(e.message || 'Could not load the battle.', 'error'); setActions([['Try again', () => startBattle(b, next), 'primary go'], ['Back to the road', () => api.show('train')]]); } return; }
  saveStats(T.stats);
  if (T.battle !== B || T.mode !== 'battle' || document.body.dataset.screen !== 'pz') return;
  strip.show(w.now.banners, w.now.wave);
  wave();
}
function wave() {
  const B = T.battle, w = warOf(T.stats).now, p = B.list[w.wave], run = new PuzzleRun(p);
  T.run = run; T.prev = null; B.helps = {}; run.last = { from: p.moves[0].slice(0, 2), to: p.moves[0].slice(2, 4) };
  stage.mood('idle'); stage.skulls(p.rating);
  draw({ fen: p.fen, orientation: run.color, movable: false });
  setMsg(B.b.waves === 1 ? 'Here they come.' : w.wave === 0 ? `Here they come. ${B.b.waves} charges to win.` : w.wave === B.b.waves - 1 ? 'The last charge.' : `Charge ${w.wave + 1} of ${B.b.waves}.`); setActions([]);
  setTimeout(() => {
    if (T.run !== run) return;
    draw({ fen: run.fen, lastMove: run.last, movable: true });
    const pv = setPrev(p.fen, p.moves[0]); play(pv && pv.captured ? 'capture' : 'move'); stage.mood('think', 1800);
    setMsg(`${theyDid(pv, PMu(p.fen, p.moves[0]))}. Find the best move for ${run.color === 'w' ? 'White' : 'Black'}.`);
    battleActions();
  }, 1000);
}
function battleActions() { if (T.mode === 'battle' && T.run && !T.run.done) setActions([[askLabel(heroRank(T.stats)), battleHelp, 'ask', 'bulb'], prevAction(), ['Leave', leaveBattle, 'ghost', 'cross']]); }
function leaveBattle() { const B = T.battle; if (!B) return; battleLeave(B.b, { onStay: () => {}, onGo: () => { T.battle = null; T.mode = null; T.run = null; T.returnSub = null; api.show('train'); } }); }
function battleHelp() {
  const B = T.battle, run = T.run; if (!B || !run || run.done || run.wait) return;
  const n = B.helps[run.step] = Math.min(2, (B.helps[run.step] || 0) + 1), u = run.expected; stage.mood('wink', 3200);
  if (n === 2) draw({ fen: run.fen, lastMove: { from: u.slice(0, 2), to: u.slice(0, 2) }, movable: true });
  setMsg(advice(heroRank(T.stats), run.chess, u, n));
}
function onBattleMove(from, to, promotion) {
  const B = T.battle, run = T.run, w = warOf(T.stats).now; if (!B || !run || run.done || run.wait || !w) return;
  const before = run.fen, res = run.tryMove(from, to, promotion || 'q'); if (res.illegal) return;
  const F = B.strip.field, front = (w.wave / B.b.waves) * 0.8 - (BANNERS - w.banners) * 0.22, steps = Math.max(1, Math.ceil((run.p.moves.length - 1) / 2));
  if (!res.ok) {
    w.banners--; B.missed = true; saveStats(T.stats); play('bad'); shake(); says('x'); B.strip.show(w.banners, w.wave); if (F) F.clash(-1, Math.max(-0.9, front - 0.22), 2);
    stage.mood(w.banners ? 'oops' : 'sad', 2600); T.prev = null; draw({ fen: res.move.after, lastMove: { from: res.move.from, to: res.move.to }, movable: false });
    const tried = cap(plainMove(res.move.san));
    if (w.banners <= 0) { run.done = true; setMsg(`${tried} opens the line. That was the last banner.`, 'bad'); setActions([]); if (F) setTimeout(() => F.rout(1), 700); loseBattle(T.stats); saveStats(T.stats); setTimeout(() => { if (T.battle === B) battleEnd(T.stats, B.b, { won: false, onNext: () => startBattle(B.b, B.next), onLater: () => { T.battle = null; T.returnSub = null; api.show('train'); } }); }, 2100); return; }
    run.wait = true; setMsg(`${tried} costs you a banner. ${w.banners === 1 ? 'One left. Take your time.' : `${w.banners} left.`}`, 'bad');
    setTimeout(() => { if (T.run !== run) return; run.wait = false; draw({ fen: before, lastMove: run.last, movable: true }); battleActions(); }, 1100); return;
  }
  if (res.solved) { waveWon(res, front); return; }
  if (F) F.clash(1, Math.min(0.85, front + (run.step / 2 / steps) * 0.25 + 0.06), 1);
  play(soundForMove(res.move)); draw({ fen: res.move.after, lastMove: { from: res.move.from, to: res.move.to }, movable: false }); setMsg(`${quip('good')} ${cap(plainMove(res.move.san))}.`, 'good'); stage.mood('happy', 1500); pop(res.move.to); T.prev = null; run.wait = true;
  setTimeout(() => {
    if (T.run !== run) return; run.wait = false; run.last = { from: res.reply.from, to: res.reply.to };
    draw({ fen: run.fen, lastMove: run.last, movable: true }); play(soundForMove(res.reply)); const pv = setPrev(res.move.after, uciOf(res.reply));
    if (gaveUp(res)) board.fx.ghost(res.reply.to, `pieces/${res.move.color}${res.reply.captured.toUpperCase()}.svg?s=2`);
    setMsg(`${theyDid(pv, plainMove(res.reply.san), 'answer')}. What now?`); battleActions();
  }, 750);
}
function waveWon(res, front) {
  const B = T.battle, run = T.run, W = warOf(T.stats), w = W.now, last = w.wave >= B.b.waves - 1, F = B.strip.field;
  draw({ fen: run.fen, lastMove: { from: res.move.from, to: res.move.to }, movable: false, slow: hardOne(run) }); T.prev = null; setActions([]);
  T.stats.done[run.p.id] = 1; stage.mood('star', 4000); chime('good'); board.fx.info = () => ({ lines: [last ? 'Their line breaks.' : 'Their line gives way.'], next: 'Go on' }); board.fx.glint(res.move.to);
  if (last) { W.taken = (W.taken || 0) + 1; if (w.banners === BANNERS && !B.missed) addFeat(T.stats, 'unbroken'); winBattle(T.stats); } else w.wave++; // yours from here on, even if you close the app now
  saveStats(T.stats); setMsg(`${res.mate ? 'Checkmate. ' : ''}${last ? 'Their line breaks!' : 'They give way. Here comes the next one.'}`, 'good');
  board.fx.busy.then(() => {
    if (T.run !== run) return;
    if (document.body.dataset.screen !== 'pz') { T.battle = null; T.mode = null; return; }
    if (F) { if (last) F.rout(-1); else F.clash(1, Math.min(0.85, front + 0.8 / B.b.waves), 3); } if (last) sfx('ring', 0.6);
    setTimeout(() => {
      if (T.run !== run || document.body.dataset.screen !== 'pz') return;
      if (!last) { B.strip.show(w.banners, w.wave); wave(); return; }
      battleEnd(T.stats, B.b, { won: true, onNext: () => { T.battle = null; T.run = null; T.mode = null; B.next(); cheer(); } });
    }, last ? 2000 : 1500);
  });
}

/** Explain the puzzle's solution in words, straight from the Lichess solution (checked by Stockfish). */
export function solutionText(p) {
  const c = new Chess(p.fen);
  c.move({ from: p.moves[0].slice(0, 2), to: p.moves[0].slice(2, 4), promotion: p.moves[0][4] || undefined });
  const color = c.turn();
  const start = c.fen();
  const sol = p.moves.slice(1);
  const ws = uciLineToSan(start, sol, 12).map((x, k) => (k % 2 === 0 ? 'you play ' : 'they play ') + plainMove(x.san));
  const d = describeMove(start, sol[0], color);
  const net = (lineMaterial(start, sol, color, 12) || {}).net || 0;
  let end = '';
  try { const e = new Chess(start); for (const u of sol) e.move({ from: u.slice(0, 2), to: u.slice(2, 4), promotion: u[4] || undefined }); if (e.isCheckmate()) end = 'and it\'s checkmate.'; } catch { /* ignore */ }
  if (!end) end = net >= 9 ? 'and you win their queen.' : net >= 5 ? 'and you win a rook\'s worth of material.' : net >= 3 ? 'and you win a piece.' : net >= 1 ? 'and you come out ahead.' : 'and your position is much better.';
  const themes = p.themes.filter((t) => THEME_INFO[t] && !['middlegame', 'endgame', 'opening', 'crushing', 'advantage'].includes(t)).map((t) => THEME_INFO[t].name.toLowerCase());
  // the narrator's first sentence just repeats the move; keep what it adds (a fork, a check, bait)
  const dm = d ? /^You (?:move|take|castle)[^,.]*(?:, ([^.]*))?\.\s*(.*)$/.exec(d.text) : null;
  const first = dm ? `${dm[1] && dm[1] !== 'giving check' ? cap(dm[1]) + '. ' : ''}${dm[2] || ''}`.trim() : (d ? d.text : '');
  const rest = ws.slice(1);
  const mateEnd = end.startsWith('and it') && /checkmate$/.test(rest.length ? rest[rest.length - 1] : ws[0]);
  return `${cap(ws[0])}. ${first} ${rest.length ? `Then ${rest.join(', ')}${mateEnd ? '.' : `, ${end}`}` : mateEnd ? '' : cap(end.replace(/^and /, ''))}${themes.length ? ` The idea: ${themes.slice(0, 2).join(' and ')}.` : ''}`.replace(/\s+/g, ' ').trim();
}

function explainSolution() {
  if (!T.run) return;
  showExplain(solutionText(T.run.p));
  stage.mood('wink', 2500);
}

// ----- opening practice -----
export function startOpening(o) {
  openPz(o.name, o.idea);
  T.mode = 'opening';
  T.op = { o, idx: 0, chess: new Chess(), wrong: 0, last: null };
  draw({ fen: T.op.chess.fen(), orientation: o.side, movable: true });
  setMsg(`You play ${o.side === 'w' ? 'White' : 'Black'}. ${o.plans[0]}`);
  openingActions();
  if (o.side === 'b') setTimeout(() => openingAuto(), 600);
}

function openingActions() { setActions([['Hint', openingHint, '', 'bulb'], prevAction(), ['Restart', () => startOpening(T.op.o), 'ghost', 'flip']]); }

function openingAuto() {
  const O = T.op;
  if (!O || T.mode !== 'opening') return;
  const san = O.o.moves[O.idx];
  if (!san) return openingDone();
  const mv = O.chess.move(san);
  O.idx++;
  O.last = { from: mv.from, to: mv.to };
  setPrev(mv.before, uciOf(mv));
  if (mv.captured) stage.mood('shock', 1500);
  play(soundForMove(mv));
  draw({ fen: O.chess.fen(), lastMove: O.last, movable: true });
  openingActions();
  if (!O.o.moves[O.idx]) return openingDone();
  setMsg(`${theyDid(T.prev, plainMove(mv.san), 'play')}. Your move.`);
}

function onOpeningMove(from, to, promotion) {
  const O = T.op;
  const want = O.o.moves[O.idx];
  if (!want) return;
  const test = new Chess(O.chess.fen());
  let mv;
  try { mv = test.move({ from, to, promotion: promotion || 'q' }); } catch { return; }
  const wantMv = new Chess(O.chess.fen()).move(want);
  if (mv.san !== wantMv.san) {
    O.wrong++;
    play('bad');
    stage.mood('oops', 2000);
    draw({ fen: O.chess.fen(), lastMove: O.last, movable: true, arrows: O.wrong >= 2 ? [{ from: wantMv.from, to: wantMv.to, color: 'best' }] : [] });
    setMsg(`${cap(plainMove(mv.san))} is possible, but in the ${O.o.name} the main move here is ${O.wrong >= 2 ? `${plainMove(wantMv.san)} (green arrow)` : 'different'}. ${O.wrong >= 2 ? '' : 'Try again, or tap Hint.'}`.trim(), 'bad');
    return;
  }
  O.wrong = 0;
  T.prev = null;
  stage.mood('happy', 1500);
  O.chess.move(want);
  O.idx++;
  O.last = { from: mv.from, to: mv.to };
  play(soundForMove(mv));
  draw({ fen: O.chess.fen(), lastMove: O.last, movable: false });
  const d = describeMove(wantMv.before, uciOf(wantMv), O.o.side);
  O.lastWhy = { san: mv.san, before: wantMv.before, text: d ? d.text : '' };
  setMsg(goodText(mv.san, d ? d.text : ''), 'good');
  if (!O.o.moves[O.idx]) return openingDone();
  setTimeout(openingAuto, 800);
}

/** "Good: pawn to e4, claiming space in the centre." from the narrator's sentence. */
export function goodText(san, text) {
  const mvw = plainMove(san);
  const m = /^You (?:move|take|castle)[^,.]*, ([^.]*)\.\s*(.*)$/.exec(text || '');
  if (m) return `Good: ${mvw}, ${m[1]}. ${m[2]}`.trim();
  const m2 = /^You (?:move|take|castle)[^.]*\.\s*(.*)$/.exec(text || '');
  return `Good: ${mvw}. ${m2 ? m2[1] : text || ''}`.trim();
}

function openingHint() {
  const O = T.op;
  const want = O && O.o.moves[O.idx];
  if (!want) return;
  const mv = new Chess(O.chess.fen()).move(want);
  O.wrong = 2;
  draw({ fen: O.chess.fen(), lastMove: O.last, movable: true, arrows: [{ from: mv.from, to: mv.to, color: 'best' }] });
  setMsg(`Play ${plainMove(mv.san)} (green arrow).`);
}

function openingDone() {
  const O = T.op;
  T.mode = 'opening-done';
  T.prev = null;
  stage.mood('star', 4000);
  addFeat(T.stats, 'openings', O.o.id || O.o.name);
  cheer();
  draw({ fen: O.chess.fen(), lastMove: O.last, movable: false });
  setMsg(`You played the main line of the ${O.o.name}. Plans from here: ${O.o.plans.join(' ')} Watch out: ${O.o.trap[0].toLowerCase() + O.o.trap.slice(1)}`, 'good');
  const moves = []; const c = new Chess(); for (const m of O.o.moves) moves.push(uciOf(c.move(m)));
  setActions([['Play on against Stockfish', () => startPlay({ startFen: new Chess().fen(), prefix: moves, color: O.o.side, oppRating: myRating(), title: `${O.o.name}: play on`, sub: 'Stockfish plays at about your rating. Use what you learned.' }), 'primary'], ['Practise again', () => startOpening(O.o)], ['Its puzzles', () => startPuzzles({ opening: O.o.tag, title: `${O.o.name} puzzles` })]]);
}

// ----- play against Stockfish (replay a loss, or play on after an opening) -----
export async function startReplay(summary) {
  openPz('Win back a lost game', 'Getting the game ready…');
  setMsg('Checking this game with Stockfish (games you\'ve opened before are instant)…');
  setActions([]);
  const job = ++T.job;
  const parsed = parsePgn(summary.pgn);
  if (!parsed.ok) { setMsg('Could not read this game.', 'error'); return; }
  const game = { ...summary, ...parsed };
  const key = api.reviewKey(summary.id, summary.me);
  let review = await db.get('reviews', key);
  if (!(review && review.version === ANALYSIS_VERSION && review.moves.length === game.plies.length)) {
    try {
      review = await analyseGame(game, { level: settings().level, only: summary.me, thorough: false, isCancelled: () => job !== T.job, onProgress: (d, t) => setMsg(`Checking this game with Stockfish: position ${d} of ${t}…`) });
      db.put('reviews', key, review);
    } catch { if (job === T.job) setMsg('The check was stopped.', 'error'); return; }
  }
  if (job !== T.job) return;
  // a random moment where you were still fine and then went wrong (or your first real mistake)
  const ok = review.moves.map((m, k) => k).filter((k) => game.plies[k].color === summary.me && review.moves[k].bestWin >= 40 && ['mistake', 'blunder', 'miss', 'inaccuracy'].includes(review.moves[k].cls));
  const i = ok.length ? ok[Math.floor(Math.random() * ok.length)] : replayStart(game, review, summary.me);
  if (i < 0) { setMsg('No big mistake in this game: you lost on time or to a strong opponent. Try another one.', ''); setActions([['Back to Puzzles', () => api.show('train')]]); return; }
  const ply = game.plies[i];
  const m = review.moves[i];
  const opp = summary.me === 'w' ? game.black : game.white;
  const style = opponentStyle(game.startFen, game.plies.map((x) => x.uci), summary.me === 'w' ? 'b' : 'w');
  startPlay({
    startFen: game.startFen, prefix: game.plies.slice(0, i).map((x) => x.uci), color: summary.me, oppRating: opp.rating || myRating(), style,
    winBack: { opp: { name: opp.name, rating: opp.rating } },
    title: `Win it back vs ${opp.name}`, sub: `Move ${Math.floor(i / 2) + 1}. ${opp.name} (${opp.rating || '?'}) ${style.words}. Stockfish plays like them. Goal: win the game.`,
    replay: { badUci: ply.uci, badSan: ply.san, afterWin: m.afterWin, bestUci: m.bestUci },
  });
}

// ----- survive aggressive players: Stockfish plays like a piece-grabbing, queen-raiding low-rated opponent -----
export function startSurvive(color) {
  return startPlay({ startFen: new Chess().fen(), prefix: [], color, oppRating: 900, style: { aggression: 1 }, survive: true,
    title: 'Survive aggressive players', sub: 'Stockfish plays like a fast, aggressive lower-rated player: early queen attacks, grabbing anything loose. Get your pieces out without losing any.' });
}

/** Pick an aggressive but not suicidal move: from Stockfish's top lines plus the most aggressive legal moves. */
async function aggressiveMove(P, lines) {
  const c = P.chess;
  const fen = c.fen();
  const ply = P.moves.length;
  const seen = new Set(lines.map((l) => l.uci));
  const extra = c.moves({ verbose: true }).map((m) => uciOf(m)).filter((u) => !seen.has(u))
    .map((u) => ({ u, a: aggressionScore(fen, u, ply) })).filter((x) => x.a >= 2).sort((a, b) => b.a - a.a).slice(0, 3);
  const cands = lines.map((l) => ({ uci: l.uci, win: l.win }));
  for (const x of extra) {
    try {
      const d = new Chess(fen); d.move({ from: x.u.slice(0, 2), to: x.u.slice(2, 4), promotion: x.u[4] || undefined });
      const r = await evalPosition(P.startFen, P.moves.concat([x.u]), d.fen(), settings().level, { multipv: 1, spec: { depth: 8, movetime: 300 }, useCache: false });
      if (T.pl !== P) return null;
      cands.push({ uci: x.u, win: r.lines[0] ? 100 - winPctFor(r.lines[0].ev, d.turn()) : 0 });
    } catch { /* skip */ }
  }
  const best = Math.max(...cands.map((x) => x.win));
  const ok = cands.filter((x) => x.win >= best - 22).map((x) => ({ ...x, a: aggressionScore(fen, x.uci, ply) + Math.random() * 0.8 }));
  ok.sort((a, b) => b.a - a.a);
  return ok[0] && ok[0].a >= 1.5 ? ok[0].uci : null;
}

/** Through the opening? 12 moves each, or castled with all 4 minor pieces out, and not behind in material. */
function surviveDone() {
  const P = T.pl;
  const dv = development(P.chess.fen(), P.color);
  const mat = materialDiff(P.chess.fen(), P.color);
  const mine = Math.ceil(P.moves.length / 2);
  if (!((dv.castled && dv.out >= 4) || mine >= 12)) return false;
  P.survive.done = true;
  P.over = false;
  const good = mat >= 0;
  setMsg(good
    ? `You got through the opening: ${dv.out} of 4 pieces out${dv.castled ? ', castled' : ''}, and ${mat > 0 ? `you're ${mat} ahead in material` : 'material is even'}. That's exactly how to handle aggressive players.`
    : `Opening done, but you're ${-mat} behind in material. Take back a few moves and find where something was left unprotected.`, good ? 'good' : 'bad');
  if (good) play('good');
  setActions([['Again', () => startSurvive(P.color), 'primary'], ['Keep playing', () => { setMsg('Keep playing: Stockfish now plays normally at about 900.'); playActions(); engineMove(); }], ['Take back', takeBack, 'ghost'], ['Back to Puzzles', () => api.show('train'), 'ghost']]);
  return true;
}

export async function startPlay({ startFen, prefix = [], color, oppRating = 1300, title, sub, replay = null, style = null, winBack = null, survive = false }) {
  openPz(title, sub);
  T.mode = 'play';
  const c = new Chess(startFen);
  for (const u of prefix) c.move({ from: u.slice(0, 2), to: u.slice(2, 4), promotion: u[4] || undefined });
  T.pl = { startFen, moves: prefix.slice(), color, oppRating, replay, style, winBack, survive: survive ? { done: false } : null, chess: c, last: null, hints: 0, history: [], win: null, first: true, over: false };
  $('pz-evalbar').hidden = false;
  if (prefix.length && c.turn() === color) { const b = new Chess(startFen); for (const u of prefix.slice(0, -1)) b.move({ from: u.slice(0, 2), to: u.slice(2, 4), promotion: u[4] || undefined }); setPrev(b.fen(), prefix[prefix.length - 1]); }
  draw({ fen: c.fen(), orientation: color, lastMove: T.prev ? { from: T.prev.from, to: T.prev.to } : null, movable: c.turn() === color });
  if (survive) setMsg(color === 'w' ? 'Your move. Play your opening: get your knights and bishops out and castle. Before every move, check what they are attacking.' : 'They move first. Play your opening and keep everything protected.');
  else setMsg(replay ? `Your move. In the game you played ${plainMove(replay.badSan)} here. ${winBack ? 'Find something better and win this time.' : 'Try to find a better one.'}` : 'Your move.');
  playActions();
  const P = T.pl;
  const engineFirst = c.turn() !== color;
  P.busy = true;
  await updateEval();
  if (T.pl !== P) return;
  P.busy = false;
  if (engineFirst) engineMove();
}

function playActions() {
  setActions([['Hint', playHint, '', 'bulb'], prevAction(), ['Take back', takeBack, 'ghost', 'replay2'], ['Back to Puzzles', () => { T.job++; api.show('train'); }, 'ghost', 'puzzle']]);
}

async function updateEval() {
  const P = T.pl;
  if (!P) return null;
  const c = P.chess;
  let ev;
  if (c.isCheckmate()) ev = { mate: c.turn() === 'w' ? -0 : 0, cp: c.turn() === 'w' ? -10000 : 10000 };
  else if (c.isDraw()) ev = { cp: 0 };
  else {
    try { const r = await evalPosition(P.startFen, P.moves, c.fen(), settings().level, { multipv: 1, spec: { depth: 12, movetime: 900 } }); ev = r.lines[0] ? r.lines[0].ev : { cp: 0 }; P.bestPv = r.lines[0] ? r.lines[0].pv : []; } catch { return null; }
  }
  P.ev = ev;
  P.win = winPctFor(ev, P.color);
  const fill = barFill(ev);
  $('pz-evalbar-white').style.height = `${fill}%`;
  $('pz-evalbar-text').textContent = evalText(ev);
  return ev;
}

async function onPlayMove(from, to, promotion) {
  const P = T.pl;
  if (!P || P.over || P.busy || P.chess.turn() !== P.color) return;
  let mv;
  try { mv = P.chess.move({ from, to, promotion: promotion || 'q' }); } catch { return; }
  const before = P.win;
  const fenBefore = mv.before;
  T.prev = null;
  P.history.push(P.moves.length);
  P.moves.push(uciOf(mv));
  P.last = { from: mv.from, to: mv.to };
  play(soundForMove(mv));
  draw({ fen: P.chess.fen(), lastMove: P.last, movable: false });
  P.busy = true;
  setMsg('Checking…');
  await updateEval();
  P.busy = false;
  if (T.pl !== P) return;
  const drop = before != null && P.win != null ? before - P.win : 0;
  let note = '';
  if (P.first && P.replay) {
    P.first = false;
    if (uciOf(mv) === P.replay.badUci) note = 'That\'s the same move as in the game. Take it back and look for something better?';
    else if (P.replay.afterWin == null) note = drop >= 8 ? 'Hmm, that one isn\'t better than the game move. Take it back and try again?' : 'Good, a different path from the game. Now play it out.';
    else if (P.win != null && P.win >= P.replay.afterWin + 8) note = `Much better than the game! (${Math.round(P.win)}% winning chances, the game move left you ${Math.round(P.replay.afterWin)}%.) Now play it out.`;
    else if (P.win != null && P.win >= P.replay.afterWin - 2) note = 'About the same as the game move. There\'s something better: try "Take back" and "Hint".';
    else note = 'That\'s even worse than the game move. Take it back and try again?';
  }
  const warn = P.survive && !P.survive.done ? moveWarning(P.chess.fen(), P.color) : '';
  if (warn) note = `${warn} Take it back and look again?`;
  else if (note) { /* replay note above */ } else if (drop >= 15) note = `Careful: ${plainMove(mv.san)} lets them back in. Take it back and look again?`;
  else if (drop >= 8) note = `${cap(plainMove(mv.san))} is a bit loose.`;
  if (gameOver()) return;
  if (P.survive && !P.survive.done && surviveDone()) return;
  if (warn) {
    // stop here so you can fix it before they take anything
    stage.mood('shock', 3000);
    setMsg(note, 'bad');
    setActions([['Take back', takeBack, 'primary'], ['Keep my move', () => { playActions(); setMsg('Their move…'); engineMove(); }], ['Hint', playHint, 'ghost']]);
    return;
  }
  stage.mood(drop >= 15 ? 'oops' : drop >= 8 ? 'think' : 'happy', 1800);
  setMsg(note || 'Good. Their move…', drop >= 8 ? 'bad' : '');
  engineMove(note);
  void fenBefore;
}

async function engineMove(note = '') {
  const P = T.pl;
  if (!P || P.over || P.chess.turn() === P.color) return; // only ever on the opponent's turn
  P.busy = true;
  const c = P.chess;
  let lines = [];
  try {
    const r = await evalPosition(P.startFen, P.moves, c.fen(), settings().level, { multipv: 4, spec: { depth: 11, movetime: 800 }, useCache: false });
    lines = r.lines.filter((l) => l.pv[0]).map((l) => {
      let check = false, capture = false;
      try { const m = new Chess(c.fen()).move({ from: l.pv[0].slice(0, 2), to: l.pv[0].slice(2, 4), promotion: l.pv[0][4] || undefined }); check = m.san.includes('+'); capture = !!m.captured; } catch { /* engine line */ }
      return { uci: l.pv[0], win: winPctFor(l.ev, c.turn()), check, capture };
    });
  } catch { P.busy = false; return; }
  if (T.pl !== P) return;
  let u = chooseHumanMove(lines, P.oppRating, Math.random, P.style);
  if (P.survive && !P.survive.done && P.moves.length < 24) u = (await aggressiveMove(P, lines)) || u;
  if (T.pl !== P) return;
  if (!u) { P.busy = false; gameOver(); return; }
  await new Promise((r) => setTimeout(r, 450));
  if (T.pl !== P) return;
  let mv;
  try { mv = c.move({ from: u.slice(0, 2), to: u.slice(2, 4), promotion: u[4] || undefined }); } catch {
    console.warn('engineMove mismatch', JSON.stringify({ fen: c.fen(), moves: P.moves, lines }));
    P.busy = false; return;
  }
  P.moves.push(u);
  P.last = { from: mv.from, to: mv.to };
  if (setPrev(mv.before, u) && mv.captured) stage.mood('shock', 2200);
  play(soundForMove(mv));
  draw({ fen: c.fen(), lastMove: P.last, movable: true });
  await updateEval();
  P.busy = false;
  if (T.pl !== P) return;
  if (gameOver()) return;
  playActions();
  if (P.survive && !P.survive.done) {
    const safe = safetyCheck(c.fen(), P.color);
    const dv = development(c.fen(), P.color);
    setMsg(`${theyDid(T.prev, plainMove(mv.san), 'play')}. ${safe ? 'Safety check: ' + safe : 'Nothing of yours is in danger.'} Development: ${dv.out} of 4 knights and bishops out${dv.castled ? ', castled' : ', not castled yet'}.`, safe ? 'bad' : '');
    return;
  }
  setMsg(`${note ? note + ' ' : ''}They play ${plainMove(mv.san)}. Your move.`.trim(), note && /Careful|worse|loose/.test(note) ? 'bad' : '');
}

function gameOver() {
  const P = T.pl;
  const c = P.chess;
  if (!c.isGameOver()) return false;
  P.over = true;
  draw({ fen: c.fen(), lastMove: P.last, movable: false });
  const youWon = c.isCheckmate() && c.turn() !== P.color;
  const msg = c.isCheckmate() ? (youWon ? (P.winBack ? `Checkmate! You won it back against ${P.winBack.opp.name}.` : 'Checkmate! You won this time.') : 'Checkmated. Take back a few moves and try another way?') : 'It\'s a draw.';
  T.prev = null;
  setMsg(msg, youWon ? 'good' : '');
  stage.mood(youWon ? 'star' : c.isCheckmate() ? 'sad' : 'think', 6000);
  if (youWon) { chime('tada'); addFeat(T.stats, 'wins'); saveStats(T.stats); board.fx.info = () => ({ lines: [P.winBack ? `You won it back against ${P.winBack.opp.name}.` : ''], next: 'Go on' }); board.fx.busy.then(cheer); }
  setActions([['Take back', takeBack], P.winBack ? ['Another lost game', () => { const L = lostGames(); if (L.length) startWinBack(L[Math.floor(Math.random() * L.length)]); }] : null, ['Back to Puzzles', () => api.show('train'), 'primary']].filter(Boolean));
  return true;
}

function takeBack() {
  const P = T.pl;
  if (!P || P.busy || !P.history.length) return;
  const n = P.history.pop();
  while (P.moves.length > n) { P.moves.pop(); P.chess.undo(); }
  P.over = false;
  P.last = null;
  T.prev = null;
  draw({ fen: P.chess.fen(), movable: true });
  setMsg('Taken back. Your move.');
  playActions();
  updateEval();
}

async function playHint() {
  const P = T.pl;
  if (!P || P.over || P.busy || P.chess.turn() !== P.color) return;
  P.hints++;
  stage.mood('wink', 2500);
  const r = await evalPosition(P.startFen, P.moves, P.chess.fen(), settings().level, { multipv: 1, spec: { depth: 16, movetime: 2000 } });
  const u = r.lines[0] && r.lines[0].pv[0];
  if (!u || T.pl !== P) return;
  const pc = P.chess.get(u.slice(0, 2));
  const safe = P.survive && !P.survive.done ? safetyCheck(P.chess.fen(), P.color) : '';
  if (safe && P.hints % 2 === 1) { draw({ fen: P.chess.fen(), lastMove: { from: u.slice(0, 2), to: u.slice(0, 2) }, movable: true }); setMsg(`Safety check first: ${safe} Then look at your ${NAMES[pc.type]} on ${u.slice(0, 2)}.`); return; }
  if (P.hints % 2 === 1) { draw({ fen: P.chess.fen(), lastMove: { from: u.slice(0, 2), to: u.slice(0, 2) }, movable: true }); setMsg(`Hint: look at your ${NAMES[pc.type]} on ${u.slice(0, 2)}.`); }
  else { draw({ fen: P.chess.fen(), arrows: [{ from: u.slice(0, 2), to: u.slice(2, 4), color: 'best' }], movable: true }); setMsg(`Stockfish suggests ${PMu(P.chess.fen(), u)} (green arrow).`); }
}

// ---------- talking to the coach on the board screen ----------
function renderChips() {
  const box = $('pz-chat-chips');
  box.textContent = '';
  for (const q of ['Give me a hint', 'Why is that the answer?', 'I think another move works too', 'What should I practise?']) box.append(h('button', { class: 'chip-q', attrs: { type: 'button' }, text: q, on: { click: () => askPz(q) } }));
}

function coachSay(where, text, src = 'Coach · facts from Stockfish') {
  const log = $(where === 'pz' ? 'pz-chat-log' : 'coach-log');
  log.append(h('div', { class: 'msg coach' }, h('span', { class: 'mtext', text }), h('span', { class: 'src', text: src })));
  log.scrollTop = log.scrollHeight;
}
function meSay(where, text) {
  const log = $(where === 'pz' ? 'pz-chat-log' : 'coach-log');
  log.append(h('div', { class: 'msg me', text }));
  log.scrollTop = log.scrollHeight;
}

/** The position the board screen is about, for the coach. */
function currentPosition() {
  if (T.mode === 'puzzle' && T.run) {
    const run = T.run;
    return { kind: 'puzzle', startFen: run.fen, prefix: [], fen: run.fen, color: run.chess.turn(), suggested: run.done ? null : run.expected, run };
  }
  if ((T.mode === 'opening' || T.mode === 'opening-done') && T.op) {
    const O = T.op;
    const want = O.o.moves[O.idx];
    let sug = null; try { if (want) sug = uciOf(new Chess(O.chess.fen()).move(want)); } catch { /* ignore */ }
    return { kind: 'opening', startFen: O.chess.fen(), prefix: [], fen: O.chess.fen(), color: O.chess.turn(), suggested: sug };
  }
  if (T.mode === 'play' && T.pl) {
    const P = T.pl;
    return { kind: 'play', startFen: P.startFen, prefix: P.moves.slice(), fen: P.chess.fen(), color: P.chess.turn(), suggested: P.bestPv && P.bestPv[0] ? P.bestPv[0] : null };
  }
  return null;
}

export async function askPz(question) {
  const q = String(question || '').trim().slice(0, 300);
  if (!q || T.busy) return;
  T.busy = true;
  meSay('pz', q);
  try {
    const ans = await answerOnBoard(q, currentPosition());
    coachSay('pz', ans);
  } catch (e) {
    coachSay('pz', 'Sorry, I couldn\'t check that. Try again in a moment.');
  } finally { T.busy = false; }
}

/** The coach's answer about the position on the board. Stockfish stays the judge; it can concede. */
export async function answerOnBoard(q, pos) {
  const t = q.toLowerCase();
  const level = settings().level;
  if (/practi[cs]e|train|work on|weakness|play ?style|get better|improve/.test(t)) return trainingAdvice(T.report, T.plan, T.stats);
  if (!pos) return 'Open a puzzle, an opening or a game to replay, and I can check moves on the board with you.';
  if (/\bhint\b|stuck|help me|clue/.test(t)) {
    if (pos.kind === 'puzzle' && !pos.run.done) { puzzleHint(); return $('pz-msg').textContent; }
    if (pos.kind === 'play') { await playHint(); return $('pz-msg').textContent; }
    if (pos.kind === 'opening') { openingHint(); return $('pz-msg').textContent; }
  }
  if (pos.kind === 'puzzle' && pos.run.done && /why|explain|how/.test(t) && !isArgument(q)) return solutionText(pos.run.p);
  if (pos.kind === 'opening' && /why|explain|what does|idea|plan|main move/.test(t) && !parseMoveText(pos.fen, q)) {
    const O = T.op;
    const lw = O.lastWhy;
    return `${lw ? `${goodText(lw.san, lw.text).replace(/^Good: /, '').replace(/^./, (x) => x.toUpperCase())} ` : ''}The idea of the ${O.o.name}: ${O.o.idea[0].toLowerCase() + O.o.idea.slice(1)} ${O.o.plans[0]}`.replace(/\s+/g, ' ').trim();
  }
  // their own move or objection: check it properly
  const named = parseMoveText(pos.fen, q);
  if (isArgument(q) || named || /what about|what if|instead|why not|another move|works too|also works/.test(t)) {
    if (pos.kind === 'puzzle' && !pos.suggested) return solutionText(pos.run.p);
    if (!named && /another move|works too|also works|other move/.test(t)) return 'Which move? Tell me, for example "knight to f3 works too", and I\'ll check it properly with Stockfish.';
    const res = await argue(pos, q, { level, parseMoveText, namedMoveProblem });
    if (pos.kind === 'puzzle' && res.conceded && res.newBest && named) {
      return `${res.text} (The puzzle only accepts its own answer, so play ${PMu(pos.fen, pos.suggested)} to continue, but your idea counts.)`;
    }
    return res.text;
  }
  if (/why|explain|how does|what does/.test(t)) {
    if (pos.kind === 'puzzle') return `Think about what the position needs. ${pos.run.p.themes.some((x) => /mate/.test(x)) ? 'There\'s a checkmate: look at every check.' : 'Look for checks, captures and threats first.'} Tap "Hint" if you want the first step, or "Show answer" to see it all.`;
    return explainPosition(pos, { level, moveUci: pos.suggested });
  }
  return 'You can ask for a hint, ask why a move works, or tell me a move you prefer (for example "I think bishop to c4 is better") and I\'ll check it with Stockfish.';
}

// ---------- the Coach screen ----------
export async function renderCoachScreen() {
  const user = api.user();
  T.report = user ? (await db.get('kv', `report50:${user}`)) || (await db.get('kv', `report:${user}`)) || null : null;
  T.plan = T.report && T.report.allTags ? buildPlan(T.report) : T.report ? buildPlan(T.report) : [];
  const ctx = $('coach-context');
  ctx.textContent = '';
  if (T.report) {
    ctx.append(h('p', { text: `I know your last ${T.report.games} games${T.stats.games ? ` and your ${T.stats.games} puzzles (rating ${T.stats.rating})` : ''}. Your top habit: ${topHabits(T.report, TAG_INFO)[0] ? topHabits(T.report, TAG_INFO)[0].title.toLowerCase() : 'nothing big stands out'}.` }));
  } else ctx.append(h('p', { text: 'Tip: run "Check my last 50 games" in the Puzzles tab, then I can coach you on your own habits.' }));
  const chips = $('coach-chips');
  chips.textContent = '';
  for (const q of ['What should I practise?', 'Why do I keep losing?', 'What is my biggest weakness?', 'How do I get to the next level?']) chips.append(h('button', { class: 'chip-q', attrs: { type: 'button' }, text: q, on: { click: () => askCoachScreen(q) } }));
  if (!$('coach-log').childElementCount) coachSay('coach', T.report ? 'Hi Josiah. What would you like to work on today?' : 'Hi Josiah. Ask me anything about your chess.', 'Coach');
}

export async function askCoachScreen(question) {
  const q = String(question || '').trim().slice(0, 300);
  if (!q) return;
  meSay('coach', q);
  let answer = coachScreenAnswer(q), src = 'Coach · from your games and Stockfish';
  if (false && aiState() === 'ready') { // phone AI switched off: it made things up in testing
    try { const nice = checkReword(await askAi(rewordMessages(answer, q, myRating()), { maxTokens: 200 }), answer); if (nice) { answer = nice; src = 'AI coach · from your games'; } } catch { /* keep the checked answer */ }
  }
  coachSay('coach', answer, src);
}

function coachFacts() {
  const f = [];
  const r = T.report;
  if (r) {
    f.push(`Last ${r.games} games: ${r.results.win} won, ${r.results.draw} drawn, ${r.results.loss} lost. Accuracy ${Math.round(r.accuracy || 0)}%.`);
    for (const p of r.patterns || []) f.push(`Habit: ${p.title} in ${p.games} of ${r.games} games. Tip: ${p.tip}`);
    if (r.weakestPhase != null) f.push(`Weakest phase: ${r.phases[r.weakestPhase].name}.`);
  }
  for (const p of T.plan.slice(0, 3)) f.push(`Recommended puzzles: ${p.name} (${p.what})`);
  if (T.stats.games) f.push(`Puzzle rating ${T.stats.rating} after ${T.stats.games} puzzles.`);
  return f;
}

const TOPICS = [
  { re: /hang|unprotect|undefend|free piece|blunder(ing)? (a |my )?piece|leav(e|ing) (my )?pieces/, tags: ['hung_piece', 'missed_free_piece'], themes: ['hangingPiece', 'defensiveMove'] },
  { re: /fork/, tags: ['allowed_fork', 'missed_fork'], themes: ['fork'] },
  { re: /pin|skewer/, tags: ['allowed_pin'], themes: ['pin', 'skewer'] },
  { re: /mate|checkmat/, tags: ['allowed_mate', 'missed_mate'], themes: ['mateIn1', 'mateIn2', 'backRankMate'] },
  { re: /threat|attack(ed|s)? me|see what they/, tags: ['allowed_threat'], themes: ['defensiveMove', 'quietMove'] },
  { re: /combination|tactic|calculat/, tags: ['missed_material', 'lost_material'], themes: ['crushing', 'discoveredAttack', 'deflection'] },
  { re: /king safety|my king|castl/, tags: ['king_weakened', 'no_castle'], themes: ['kingsideAttack', 'exposedKing', 'defensiveMove'] },
  { re: /time|clock|flag/, tags: ['time_trouble'], themes: ['mateIn1', 'hangingPiece'] },
  { re: /pawn structure|doubled|isolated/, tags: ['pawn_damage'], themes: ['pawnEndgame', 'endgame'] },
];

function topicAnswer(t, r) {
  const tp = TOPICS.find((x) => x.re.test(t));
  if (!tp) return null;
  const seen = tp.tags.map((tag) => ({ tag, t: r && r.allTags && r.allTags[tag] })).filter((x) => x.t && x.t.games);
  const names = tp.themes.map((th) => THEME_INFO[th].name.toLowerCase());
  const st = tp.themes.map((th) => T.stats.byTheme[th]).filter(Boolean);
  const tried = st.reduce((a, x) => a + x.n, 0), good = st.reduce((a, x) => a + x.ok, 0);
  const tip = TAG_INFO[tp.tags[0]] ? TAG_INFO[tp.tags[0]].tip : '';
  return `${seen.length ? `In your last ${r.games} games: ${seen.map((x) => `${TAG_INFO[x.tag].title.toLowerCase()} in ${x.t.games}`).join(', ')}.` : r ? `That isn't one of your repeated problems in your last ${r.games} games, which is good.` : ''} The puzzles that train it: ${names.join(' and ')} (in the Puzzles tab under "Puzzles by theme").${tried ? ` So far you've solved ${good} of ${tried} of those cleanly.` : ''} ${tip}`.replace(/\s+/g, ' ').trim();
}

export function coachScreenAnswer(q) {
  const t = q.toLowerCase();
  const r = T.report;
  const habits = r ? topHabits(r, TAG_INFO) : [];
  if (/\bplan\b/.test(t) && isArgument(q)) {
    return `Fair enough. Your plan comes straight from your games: ${habits.slice(0, 2).map((p) => `${p.title.toLowerCase()} in ${p.games} of ${r.games}`).join(' and ') || 'no strong habits yet'}. If you'd rather work on something else, pick any theme under "Puzzles by theme" and I'll track it. Your puzzle results feed back into my advice, so the plan gets better as you go.`;
  }
  const topic = topicAnswer(t, r);
  if (topic && /puzzle|practi|train|help|stop|better at|improve|how/.test(t)) return topic;
  if (/opening|middlegame|middle game|endgame|end game/.test(t) && r) {
    const k = /opening/.test(t) ? 0 : /end ?game/.test(t) ? 2 : 1;
    const ph = r.phases[k];
    const best = r.phases.slice().filter((x) => x.accuracy != null).sort((a, b) => b.accuracy - a.accuracy)[0];
    const themes = k === 0 ? ['opening', 'attackingF2F7'] : k === 2 ? ['endgame', 'rookEndgame', 'pawnEndgame'] : ['middlegame', 'crushing'];
    const opText = k === 0 && r.openings && r.openings.length ? ` Your most played: ${r.openings.slice(0, 3).map((o) => `${o.name} as ${o.color === 'w' ? 'White' : 'Black'} (${o.games} games, ${Math.round((o.score / o.games) * 100)}% score)`).join(', ')}.` : '';
    return `Your ${ph.name} accuracy is ${ph.accuracy != null ? Math.round(ph.accuracy) + '%' : 'not known yet'}${best && best.name === ph.name ? ', your best part of the game' : r.weakestPhase === k ? ', your weakest part of the game' : ''}, with ${ph.errors} slips (inaccuracies or worse) across ${r.games} games.${opText} To train it: ${(() => { const ns = themes.map((th) => THEME_INFO[th].name.toLowerCase()); return ns.length > 1 ? `${ns.slice(0, -1).join(', ')} and ${ns[ns.length - 1]}` : ns[0]; })()} puzzles${k === 0 ? ', and the opening practice in the Puzzles tab' : ''}.`;
  }
  if (topic) return topic;
  if (/practi[cs]e|train|work on|puzzle/.test(t)) return trainingAdvice(r, T.plan, T.stats);
  if (!r) return 'Run "Check my last 50 games" in the Puzzles tab first. Then I can answer from your own games instead of guessing.';
  if (/los(e|ing)|why do i|keep losing/.test(t)) {
    const p = habits[0];
    const ph = r.weakestPhase != null ? r.phases[r.weakestPhase] : null;
    return `${p ? `The biggest reason in your games is ${p.title.toLowerCase()}: it happened in ${p.games} of your last ${r.games} games. ${p.why}` : 'No single habit stands out, which is good.'} ${habits[1] ? `Next comes ${habits[1].title.toLowerCase()} (${habits[1].games} games).` : ''} ${ph && ph.accuracy != null ? `You drop the most points in the ${ph.name} (${Math.round(ph.accuracy)}% accuracy).` : ''} ${p ? `The fix: ${p.tip}` : ''}`.replace(/\s+/g, ' ').trim();
  }
  if (/weak|worst|problem/.test(t)) {
    const list = habits.slice(0, 3).map((p) => `${p.title.toLowerCase()} (${p.games} of ${r.games} games)`);
    return list.length ? `Your biggest weaknesses: ${list.join(', ')}. ${T.plan[0] ? `Start with ${T.plan[0].name.toLowerCase()} puzzles in the Puzzles tab.` : ''}` : 'Nothing repeats often enough to call a habit. Keep doing mixed puzzles.';
  }
  if (/level|rating|next|elo|improve|better/.test(t)) return `${api.levelText()} ${trainingAdvice(r, T.plan, T.stats)}`.trim();
  if (isArgument(q) || parseMoveText(new Chess().fen(), q)) return 'To argue about a move, open it on a board: in a game review tap "Talk to coach", or in a puzzle use the chat under the board. Then I can check your idea with Stockfish.';
  return trainingAdvice(r, T.plan, T.stats);
}

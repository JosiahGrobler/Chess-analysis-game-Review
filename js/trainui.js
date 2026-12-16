// The Train and Coach screens: your plan from the 50-game check, puzzles, opening practice,
// replaying your losses against Stockfish, and a coach you can talk to (and argue with).
import { Chess } from '../vendor/chess.js';
import { h } from './util.js';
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
import { THEME_INFO, buildPlan, loadPuzzles, pickPuzzles, PuzzleRun, loadStats, saveStats, recordResult, chooseHumanMove, replayStart, weakThemes, topHabits } from './train.js';
import { OPENINGS } from './openings-practice.js';
import { argue, isArgument, trainingAdvice, explainPosition } from './coachbrain.js';
import { parseMoveText, namedMoveProblem, aiMessages, cleanAiAnswer } from './coachchat.js';
import { aiState, askAi } from './llm.js';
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
export function _boardMove(from, to, promotion) { return onMove(from, to, promotion); }

export function initTrain(a) {
  api = a;
  T.stats = loadStats(1200);
  $('pz-chat-form').addEventListener('submit', (e) => { e.preventDefault(); const q = $('pz-chat-input').value; $('pz-chat-input').value = ''; askPz(q); });
  $('coach-form').addEventListener('submit', (e) => { e.preventDefault(); const q = $('coach-input').value; $('coach-input').value = ''; askCoachScreen(q); });
}

function ensureBoard() {
  if (!board) board = new Board($('pz-board'), { onUserMove: onMove });
  return board;
}

function settings() { return api.settings; }
function myRating() {
  const r = api.myRating();
  return r || (T.stats && T.stats.games >= 10 ? T.stats.rating : 1200);
}
function say(text) { if (settings().coachVoice && api.canSpeak()) api.speak(text); }

// ---------- the Train screen ----------
export async function renderTrain() {
  T.job++;
  T.mode = null;
  const box = $('train-body');
  box.textContent = '';
  const user = api.user();
  T.report = user ? (await db.get('kv', `report50:${user}`)) || null : null;
  if (T.report && !T.report.allTags) T.report = null; // made by an older version: needs a fresh check
  T.plan = T.report ? buildPlan(T.report) : [];
  box.append(h('div', { class: 'hero' }, h('h2', { class: 'hero-title', text: 'Train' }), h('p', { class: 'hero-lead', text: 'Puzzles picked for the mistakes you actually make, opening practice, and a second chance at the games you lost.' })));
  box.append(planCard(user));
  box.append(statsCard());
  box.append(themesCard());
  box.append(openingsCard());
  box.append(await lossesCard(user));
  box.append(h('p', { class: 'fine', text: 'Puzzles come from the free Lichess puzzle database (CC0): real positions from real games, checked by Stockfish.' }));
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
    h('button', { class: 'btn ghost small', attrs: { type: 'button' }, text: 'Ask the coach about my plan', on: { click: () => { api.show('coachscreen'); askCoachScreen('What should I practise?'); } } })));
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
  card.append(h('button', { class: 'btn primary wide', attrs: { type: 'button', id: 'mixed-btn' }, text: T.plan.length ? 'Daily mix: my weak themes' : 'Mixed puzzles', on: { click: () => startPuzzles({ mixed: true, title: T.plan.length ? 'Daily mix' : 'Mixed puzzles' }) } }));
  return card;
}
function stat(label, value) { return h('div', { class: 'stat' }, h('span', { class: 'stat-val', text: value }), h('span', { class: 'stat-label', text: label })); }

function themesCard() {
  const card = h('section', { class: 'card' });
  card.append(h('h3', { class: 'card-title', text: 'Puzzles by theme' }));
  const grid = h('div', { class: 'theme-grid' });
  const order = ['hangingPiece', 'fork', 'pin', 'skewer', 'discoveredAttack', 'mateIn1', 'mateIn2', 'mateIn3', 'backRankMate', 'defensiveMove', 'trappedPiece', 'sacrifice', 'deflection', 'attraction', 'capturingDefender', 'intermezzo', 'quietMove', 'kingsideAttack', 'attackingF2F7', 'exposedKing', 'crushing', 'equality', 'advancedPawn', 'promotion', 'endgame', 'rookEndgame', 'pawnEndgame', 'opening', 'zugzwang', 'smotheredMate', 'doubleCheck', 'xRayAttack', 'clearance', 'interference'];
  for (const th of order) {
    const info = THEME_INFO[th];
    const st = T.stats.byTheme[th];
    grid.append(h('button', { class: 'theme-btn', attrs: { type: 'button', 'data-theme': th, title: info.what }, on: { click: () => startPuzzles({ theme: th, title: info.name, why: info.what }) } },
      h('strong', { text: info.name }), h('span', { text: st && st.n ? `${Math.round((st.ok / st.n) * 100)}% of ${st.n}` : info.what })));
  }
  card.append(grid);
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
    if (p) cell.append(h('img', { attrs: { src: `pieces/${p.color}${p.type.toUpperCase()}.svg`, alt: '' } }));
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
function openPz(title, sub) {
  api.stopOthers();
  api.show('pz');
  ensureBoard();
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
  el.className = 'coach pz-msg ' + cls;
  el.textContent = text;
}

function setActions(list) {
  const box = $('pz-actions');
  box.textContent = '';
  for (const [text, fn, cls] of list) if (text) box.append(h('button', { class: 'btn ' + (cls || ''), attrs: { type: 'button' }, text, on: { click: fn } }));
}

function draw({ fen, lastMove = null, arrows = [], movable = true, orientation }) {
  const b = ensureBoard();
  if (orientation) b.setOrientation(orientation === 'w' ? 'white' : 'black');
  let check = null;
  try { const c = new Chess(fen); if (c.inCheck()) check = c.findPiece({ type: 'k', color: c.turn() })[0] || null; } catch { /* ignore */ }
  b.set({ fen, lastMove, arrows, movable, check });
}

function onMove(from, to, promotion) {
  unlockAudio();
  if (T.mode === 'puzzle') return onPuzzleMove(from, to, promotion);
  if (T.mode === 'opening') return onOpeningMove(from, to, promotion);
  if (T.mode === 'play') return onPlayMove(from, to, promotion);
  return undefined;
}

// ----- puzzles -----
export async function startPuzzles({ theme = null, opening = null, mixed = false, title = 'Puzzles', why = '', n = 10 } = {}) {
  openPz(title, why);
  setMsg('Loading puzzles…');
  setActions([]);
  const job = ++T.job;
  let all;
  try { all = await loadPuzzles(myRating()); } catch (e) { setMsg(e.message || 'Could not load the puzzles.', 'error'); return; }
  if (job !== T.job) return;
  if (!T.stats.games && api.myRating()) { T.stats.rating = api.myRating(); saveStats(T.stats); } // start at your real rating
  const rating = T.stats.games >= 10 ? T.stats.rating : myRating();
  let set = [];
  if (mixed && T.plan.length) {
    // a mix of your top plan themes: 4 + 3 + 2 + 1
    const counts = [4, 3, 2, 1];
    const seen = new Set();
    T.plan.slice(0, 4).forEach((p, k) => { for (const x of pickPuzzles(all, { theme: p.theme, rating, n: counts[k] + 3, done: T.stats.done })) if (!seen.has(x.id) && set.filter((y) => y._theme === p.theme).length < counts[k]) { seen.add(x.id); set.push({ ...x, _theme: p.theme }); } });
  } else set = pickPuzzles(all, { theme, opening, rating, n, done: T.stats.done });
  if (!set.length) { setMsg('No puzzles found for that. Try another theme.', 'error'); return; }
  T.mode = 'puzzle';
  T.set = { list: set, idx: 0, title, theme, opening, solvedClean: 0 };
  loadPuzzle(0);
}

function loadPuzzle(k) {
  const S = T.set;
  S.idx = k;
  const p = S.list[k];
  const run = new PuzzleRun(p);
  T.run = run;
  T.hintArrow = [];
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
    play('move');
    const opp = PMu(p.fen, p.moves[0]);
    setMsg(`They played ${opp}. Find the best move for ${run.color === 'w' ? 'White' : 'Black'}.`);
    puzzleActions();
  }, 700);
}

function puzzleActions() {
  const run = T.run;
  if (!run) return;
  if (run.done) {
    const last = T.set.idx >= T.set.list.length - 1;
    setActions([[last ? 'Finish' : 'Next puzzle', () => (last ? finishSet() : loadPuzzle(T.set.idx + 1)), 'primary'], ['Explain', explainSolution], ['Talk to coach', () => $('pz-chat-input').focus()]]);
    return;
  }
  setActions([['Hint', puzzleHint], ['Show answer', showAnswer, 'ghost'], ['Skip', () => skipPuzzle(), 'ghost']]);
}

function onPuzzleMove(from, to, promotion) {
  const run = T.run;
  if (!run || run.done) return;
  const fenBefore = run.fen;
  const res = run.tryMove(from, to, promotion || 'q');
  if (res.illegal) return;
  if (!res.ok) {
    play('bad');
    const mv = res.move;
    draw({ fen: mv.after, lastMove: { from: mv.from, to: mv.to }, movable: false });
    const tried = plainMove(mv.san);
    setMsg(`${cap(tried)} isn't it. ${run.mistakes >= 2 ? 'Try "Hint" if you\'re stuck.' : 'Look again: checks, captures, threats.'}`, 'bad');
    setTimeout(() => { if (T.run === run && !run.done) draw({ fen: fenBefore, lastMove: null, movable: true }); }, 900);
    T.lastWrong = uciOf(mv);
    return;
  }
  play(soundForMove(res.move));
  if (res.solved) return puzzleSolved(res);
  draw({ fen: res.move.after, lastMove: { from: res.move.from, to: res.move.to }, movable: false });
  setMsg(`Yes! ${cap(plainMove(res.move.san))}. Keep going…`, 'good');
  setTimeout(() => {
    if (T.run !== run) return;
    if (res.reply) { draw({ fen: run.fen, lastMove: { from: res.reply.from, to: res.reply.to }, movable: true }); play(soundForMove(res.reply)); setMsg(`They answer ${plainMove(res.reply.san)}. What now?`); }
    puzzleActions();
  }, 650);
}

function puzzleSolved(res) {
  const run = T.run;
  draw({ fen: run.fen, lastMove: { from: res.move.from, to: res.move.to }, movable: false });
  const r = recordResult(T.stats, run.p, { solved: true, mistakes: run.mistakes, hints: run.hints });
  saveStats(T.stats);
  if (r.clean) T.set.solvedClean++;
  play('good');
  const how = r.clean ? '' : run.hints >= 1 ? ' with a hint' : ' after a wrong try';
  const msg = `${res.mate ? 'Checkmate! ' : ''}Solved${how}. ${r.change ? `Puzzle rating ${T.stats.rating} (${r.change > 0 ? '+' : ''}${r.change}).` : ''}`;
  setMsg(msg, 'good');
  say(r.clean ? 'Well done.' : 'Solved.');
  puzzleActions();
}

function puzzleHint() {
  const run = T.run;
  if (!run || run.done) return;
  const level = run.hints + 1;
  const h1 = run.hint(Math.min(2, level));
  if (!h1) return;
  if (level === 1) {
    const th = (T.set && T.set.theme && run.p.themes.includes(T.set.theme) ? T.set.theme : null) || run.p.themes.find((t) => THEME_INFO[t] && !['middlegame', 'endgame', 'opening', 'short', 'long', 'crushing', 'advantage', 'equality'].includes(t));
    draw({ fen: run.fen, lastMove: { from: h1.from, to: h1.from }, movable: true });
    setMsg(`Hint: look at your ${NAMES[h1.piece] || 'piece'} on ${h1.from}.${th ? ` Idea: ${THEME_INFO[th].name.toLowerCase()}.` : ''}`);
  } else {
    draw({ fen: run.fen, arrows: [{ from: h1.from, to: h1.to, color: 'best' }], movable: true });
    setMsg(`Play ${PMu(run.fen, run.expected)} (the green arrow).`);
  }
}

function showAnswer() {
  const run = T.run;
  if (!run || run.done) return;
  run.hints = 3;
  const steps = [];
  while (!run.done) {
    const exp = run.expected;
    const fen0 = run.fen;
    const r = run.tryMove(exp.slice(0, 2), exp.slice(2, 4), exp[4]);
    if (!r.ok) break;
    steps.push(plainMove(r.move.san) + (r.reply ? `, they play ${plainMove(r.reply.san)}` : ''));
    void fen0;
  }
  recordResult(T.stats, run.p, { solved: false });
  saveStats(T.stats);
  draw({ fen: run.fen, movable: false });
  setMsg(`The answer: ${steps.join('; then ')}.`, '');
  puzzleActions();
}

function skipPuzzle() {
  const run = T.run;
  if (run && !run.done) { recordResult(T.stats, run.p, { solved: false }); saveStats(T.stats); }
  if (T.set.idx >= T.set.list.length - 1) finishSet(); else loadPuzzle(T.set.idx + 1);
}

function finishSet() {
  const S = T.set;
  T.mode = 'done';
  setMsg(`Set finished: ${S.solvedClean} of ${S.list.length} solved without help. Your puzzle rating is ${T.stats.rating}.`, 'good');
  setActions([['Another set', () => startPuzzles({ theme: S.theme, opening: S.opening, title: S.title }), 'primary'], ['Back to Train', () => api.show('train')]]);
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
  const t = solutionText(T.run.p);
  coachSay('pz', t);
}

// ----- opening practice -----
export function startOpening(o) {
  openPz(o.name, o.idea);
  T.mode = 'opening';
  T.op = { o, idx: 0, chess: new Chess(), wrong: 0, last: null };
  draw({ fen: T.op.chess.fen(), orientation: o.side, movable: true });
  setMsg(`You play ${o.side === 'w' ? 'White' : 'Black'}. ${o.plans[0]}`);
  setActions([['Hint', openingHint], ['Restart', () => startOpening(o), 'ghost']]);
  if (o.side === 'b') setTimeout(() => openingAuto(), 600);
}

function openingAuto() {
  const O = T.op;
  if (!O || T.mode !== 'opening') return;
  const san = O.o.moves[O.idx];
  if (!san) return openingDone();
  const mv = O.chess.move(san);
  O.idx++;
  O.last = { from: mv.from, to: mv.to };
  play(soundForMove(mv));
  draw({ fen: O.chess.fen(), lastMove: O.last, movable: true });
  if (!O.o.moves[O.idx]) return openingDone();
  setMsg(`They play ${plainMove(mv.san)}. Your move.`);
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
    draw({ fen: O.chess.fen(), lastMove: O.last, movable: true, arrows: O.wrong >= 2 ? [{ from: wantMv.from, to: wantMv.to, color: 'best' }] : [] });
    setMsg(`${cap(plainMove(mv.san))} is possible, but in the ${O.o.name} the main move here is ${O.wrong >= 2 ? `${plainMove(wantMv.san)} (green arrow)` : 'different'}. ${O.wrong >= 2 ? '' : 'Try again, or tap Hint.'}`.trim(), 'bad');
    return;
  }
  O.wrong = 0;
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
  draw({ fen: O.chess.fen(), lastMove: O.last, movable: false });
  setMsg(`You played the main line of the ${O.o.name}. Plans from here: ${O.o.plans.join(' ')} Watch out: ${O.o.trap[0].toLowerCase() + O.o.trap.slice(1)}`, 'good');
  say(`Well done. You played the main line of the ${O.o.name}.`);
  const moves = []; const c = new Chess(); for (const m of O.o.moves) moves.push(uciOf(c.move(m)));
  setActions([['Play on against Stockfish', () => startPlay({ startFen: new Chess().fen(), prefix: moves, color: O.o.side, oppRating: myRating(), title: `${O.o.name}: play on`, sub: 'Stockfish plays at about your rating. Use what you learned.' }), 'primary'], ['Practise again', () => startOpening(O.o)], ['Its puzzles', () => startPuzzles({ opening: O.o.tag, title: `${O.o.name} puzzles` })]]);
}

// ----- play against Stockfish (replay a loss, or play on after an opening) -----
export async function startReplay(summary) {
  openPz('Replay your loss', 'Getting the game ready…');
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
  const i = replayStart(game, review, summary.me);
  if (i < 0) { setMsg('No big mistake in this game: you lost on time or to a strong opponent. Try another one.', ''); setActions([['Back to Train', () => api.show('train')]]); return; }
  const ply = game.plies[i];
  const m = review.moves[i];
  const opp = summary.me === 'w' ? game.black : game.white;
  startPlay({
    startFen: game.startFen, prefix: game.plies.slice(0, i).map((x) => x.uci), color: summary.me, oppRating: opp.rating || myRating(),
    title: `Replay vs ${opp.name}`, sub: `Move ${Math.floor(i / 2) + 1}: in the game you played ${plainMove(ply.san)} (${m.cls}). Find something better, then play it out against Stockfish.`,
    replay: { badUci: ply.uci, badSan: ply.san, afterWin: m.afterWin, bestUci: m.bestUci },
  });
}

export async function startPlay({ startFen, prefix = [], color, oppRating = 1300, title, sub, replay = null }) {
  openPz(title, sub);
  T.mode = 'play';
  const c = new Chess(startFen);
  for (const u of prefix) c.move({ from: u.slice(0, 2), to: u.slice(2, 4), promotion: u[4] || undefined });
  T.pl = { startFen, moves: prefix.slice(), color, oppRating, replay, chess: c, last: null, hints: 0, history: [], win: null, first: true, over: false };
  $('pz-evalbar').hidden = false;
  draw({ fen: c.fen(), orientation: color, movable: c.turn() === color });
  setMsg(replay ? `Your move. In the game you played ${plainMove(replay.badSan)} here. Try to find a better one.` : 'Your move.');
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
  setActions([['Hint', playHint], ['Take back', takeBack, 'ghost'], ['Back to Train', () => { T.job++; api.show('train'); }, 'ghost']]);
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
    else if (P.win != null && P.win >= P.replay.afterWin + 8) note = `Much better than the game! (${Math.round(P.win)}% winning chances, the game move left you ${Math.round(P.replay.afterWin)}%.) Now play it out.`;
    else if (P.win != null && P.win >= P.replay.afterWin - 2) note = 'About the same as the game move. There\'s something better: try "Take back" and "Hint".';
    else note = 'That\'s even worse than the game move. Take it back and try again?';
  } else if (drop >= 15) note = `Careful: ${plainMove(mv.san)} lets them back in. Take it back and look again?`;
  else if (drop >= 8) note = `${cap(plainMove(mv.san))} is a bit loose.`;
  if (gameOver()) return;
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
    lines = r.lines.filter((l) => l.pv[0]).map((l) => ({ uci: l.pv[0], win: winPctFor(l.ev, c.turn()) }));
  } catch { P.busy = false; return; }
  if (T.pl !== P) return;
  const u = chooseHumanMove(lines, P.oppRating);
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
  play(soundForMove(mv));
  draw({ fen: c.fen(), lastMove: P.last, movable: true });
  await updateEval();
  P.busy = false;
  if (T.pl !== P) return;
  if (gameOver()) return;
  setMsg(`${note ? note + ' ' : ''}They play ${plainMove(mv.san)}. Your move.`.trim(), note && /Careful|worse|loose/.test(note) ? 'bad' : '');
}

function gameOver() {
  const P = T.pl;
  const c = P.chess;
  if (!c.isGameOver()) return false;
  P.over = true;
  draw({ fen: c.fen(), lastMove: P.last, movable: false });
  const youWon = c.isCheckmate() && c.turn() !== P.color;
  const msg = c.isCheckmate() ? (youWon ? 'Checkmate! You won this time.' : 'Checkmated. Take back a few moves and try another way?') : 'It\'s a draw.';
  setMsg(msg, youWon ? 'good' : '');
  if (youWon) play('good');
  setActions([['Take back', takeBack], ['Back to Train', () => api.show('train'), 'primary']]);
  return true;
}

function takeBack() {
  const P = T.pl;
  if (!P || P.busy || !P.history.length) return;
  const n = P.history.pop();
  while (P.moves.length > n) { P.moves.pop(); P.chess.undo(); }
  P.over = false;
  P.last = null;
  draw({ fen: P.chess.fen(), movable: true });
  setMsg('Taken back. Your move.');
  playActions();
  updateEval();
}

async function playHint() {
  const P = T.pl;
  if (!P || P.over || P.busy || P.chess.turn() !== P.color) return;
  P.hints++;
  const r = await evalPosition(P.startFen, P.moves, P.chess.fen(), settings().level, { multipv: 1, spec: { depth: 16, movetime: 2000 } });
  const u = r.lines[0] && r.lines[0].pv[0];
  if (!u || T.pl !== P) return;
  const pc = P.chess.get(u.slice(0, 2));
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
  say(text);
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
  } else ctx.append(h('p', { text: 'Tip: run "Check my last 50 games" in the Train tab, then I can coach you on your own habits.' }));
  const chips = $('coach-chips');
  chips.textContent = '';
  for (const q of ['What should I practise?', 'Why do I keep losing?', 'What is my biggest weakness?', 'How do I get to the next level?']) chips.append(h('button', { class: 'chip-q', attrs: { type: 'button' }, text: q, on: { click: () => askCoachScreen(q) } }));
  if (!$('coach-log').childElementCount) coachSay('coach', T.report ? 'Hi Josiah. What would you like to work on today?' : 'Hi Josiah. Ask me anything about your chess.', 'Coach');
}

export async function askCoachScreen(question) {
  const q = String(question || '').trim().slice(0, 300);
  if (!q) return;
  meSay('coach', q);
  const facts = coachFacts();
  let answer = null, src = 'Coach · from your games and Stockfish';
  if (aiState() === 'ready') {
    try { answer = cleanAiAnswer(await askAi(aiMessages(q, facts, [], myRating())), facts); if (answer) src = 'AI coach · from your games'; } catch { answer = null; }
  }
  if (!answer) answer = coachScreenAnswer(q);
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
  return `${seen.length ? `In your last ${r.games} games: ${seen.map((x) => `${TAG_INFO[x.tag].title.toLowerCase()} in ${x.t.games}`).join(', ')}.` : r ? `That isn't one of your repeated problems in your last ${r.games} games, which is good.` : ''} The puzzles that train it: ${names.join(' and ')} (in the Train tab under "Puzzles by theme").${tried ? ` So far you've solved ${good} of ${tried} of those cleanly.` : ''} ${tip}`.replace(/\s+/g, ' ').trim();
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
    return `Your ${ph.name} accuracy is ${ph.accuracy != null ? Math.round(ph.accuracy) + '%' : 'not known yet'}${best && best.name === ph.name ? ', your best part of the game' : r.weakestPhase === k ? ', your weakest part of the game' : ''}, with ${ph.errors} slips (inaccuracies or worse) across ${r.games} games.${opText} To train it: ${(() => { const ns = themes.map((th) => THEME_INFO[th].name.toLowerCase()); return ns.length > 1 ? `${ns.slice(0, -1).join(', ')} and ${ns[ns.length - 1]}` : ns[0]; })()} puzzles${k === 0 ? ', and the opening practice in the Train tab' : ''}.`;
  }
  if (topic) return topic;
  if (/practi[cs]e|train|work on|puzzle/.test(t)) return trainingAdvice(r, T.plan, T.stats);
  if (!r) return 'Run "Check my last 50 games" in the Train tab first. Then I can answer from your own games instead of guessing.';
  if (/los(e|ing)|why do i|keep losing/.test(t)) {
    const p = habits[0];
    const ph = r.weakestPhase != null ? r.phases[r.weakestPhase] : null;
    return `${p ? `The biggest reason in your games is ${p.title.toLowerCase()}: it happened in ${p.games} of your last ${r.games} games. ${p.why}` : 'No single habit stands out, which is good.'} ${habits[1] ? `Next comes ${habits[1].title.toLowerCase()} (${habits[1].games} games).` : ''} ${ph && ph.accuracy != null ? `You drop the most points in the ${ph.name} (${Math.round(ph.accuracy)}% accuracy).` : ''} ${p ? `The fix: ${p.tip}` : ''}`.replace(/\s+/g, ' ').trim();
  }
  if (/weak|worst|problem/.test(t)) {
    const list = habits.slice(0, 3).map((p) => `${p.title.toLowerCase()} (${p.games} of ${r.games} games)`);
    return list.length ? `Your biggest weaknesses: ${list.join(', ')}. ${T.plan[0] ? `Start with ${T.plan[0].name.toLowerCase()} puzzles in the Train tab.` : ''}` : 'Nothing repeats often enough to call a habit. Keep doing mixed puzzles.';
  }
  if (/level|rating|next|elo|improve|better/.test(t)) return `${api.levelText()} ${trainingAdvice(r, T.plan, T.stats)}`.trim();
  if (isArgument(q) || parseMoveText(new Chess().fen(), q)) return 'To argue about a move, open it on a board: in a game review tap "Talk to coach", or in a puzzle use the chat under the board. Then I can check your idea with Stockfish.';
  return trainingAdvice(r, T.plan, T.stats);
}

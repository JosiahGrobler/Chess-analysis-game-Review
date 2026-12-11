// Josiah's Chess Analysis Game Review — main screen logic.
import { Chess } from '../vendor/chess.js';
import { h, fmtDate, fmtClock, CancelledError, epd } from './util.js';
import * as db from './db.js';
import { cleanUsername, isValidUsername, loadMonth, monthLabel, ChessComError } from './chesscom.js';
import { parsePgn, uciLineToSan, lineText } from './pgn.js';
import { Board, badgeIcon } from './board.js';
import { EvalGraph } from './graph.js';
import { engine } from './engine.js';
import { analyseGame, evalPosition, judgeRetry, ANALYSIS_VERSION, LEVELS } from './analysis.js';
import { loadBook } from './openings.js';
import { LABELS, LABEL_ORDER, evalText, barFill, winPctWhite, toWhiteEval } from './winmath.js';
import { explainMove, gameSummaryText } from './coach.js';
import { play, soundForMove, unlockAudio, setSoundEnabled } from './sound.js';
import { speak, stopSpeaking, speechSupported } from './speech.js';
import { isUnlocked, tryUnlock, lock } from './gate.js';

// ---------- settings ----------
const DEFAULT_SETTINGS = { theme: 'forest', sound: true, voice: false, arrows: true, level: 'balanced' };
function loadSettings() {
  try { return { ...DEFAULT_SETTINGS, ...JSON.parse(localStorage.getItem('jcr.settings') || '{}') }; } catch { return { ...DEFAULT_SETTINGS }; }
}
const settings = loadSettings();
function saveSettings() { try { localStorage.setItem('jcr.settings', JSON.stringify(settings)); } catch { /* ignore */ } applySettings(); }
function applySettings() {
  document.documentElement.dataset.theme = settings.theme;
  setSoundEnabled(settings.sound);
  if (!LEVELS[settings.level]) settings.level = 'balanced';
}

function savedUsers() { try { return JSON.parse(localStorage.getItem('jcr.users') || '[]').filter(isValidUsername); } catch { return []; } }
function rememberUser(u) {
  const list = [u, ...savedUsers().filter((x) => x !== u)].slice(0, 8);
  try { localStorage.setItem('jcr.users', JSON.stringify(list)); } catch { /* ignore */ }
}
function forgetUser(u) {
  try { localStorage.setItem('jcr.users', JSON.stringify(savedUsers().filter((x) => x !== u))); } catch { /* ignore */ }
}

// ---------- state ----------
const S = {
  user: null, games: [], monthIndex: null, monthUrl: null, hasOlder: false, loadingGames: false,
  game: null, review: null, partialWins: null, analysing: false, progress: 0, job: 0,
  ply: -1, perspective: null,
  mode: 'main', // main | line | retry | explore
  line: null, // { fen, moves:[{san,uci,from,to,after,...}], idx, title }
  retry: null, // { plyIndex, message, solved, tries }
  explore: null, // { baseFen, baseMoves:[uci], moves:[...] , idx }
  tab: 'summary',
  showBest: false,
  autoplay: null,
};

const $ = (id) => document.getElementById(id);
let board, graph;

// ---------- toast & errors ----------
function toast(msg, ms = 3500) {
  const t = $('toast');
  t.textContent = msg;
  t.hidden = false;
  clearTimeout(toast.timer);
  toast.timer = setTimeout(() => { t.hidden = true; }, ms);
}
window.addEventListener('error', (e) => { console.error(e.error || e.message); });
window.addEventListener('unhandledrejection', (e) => {
  if (e.reason instanceof CancelledError) { e.preventDefault(); return; }
  console.error(e.reason);
});

// ---------- password gate ----------
function showGate() {
  $('gate').hidden = false;
  $('app').hidden = true;
  const form = $('gate-form');
  form.onsubmit = async (e) => {
    e.preventDefault();
    unlockAudio();
    const pw = $('gate-input').value;
    $('gate-msg').textContent = '';
    try {
      if (await tryUnlock(pw)) { $('gate').hidden = true; startApp(); }
      else { $('gate-msg').textContent = 'That password is not right. Try again.'; $('gate-input').select(); }
    } catch (err) { $('gate-msg').textContent = err.message; }
  };
  setTimeout(() => $('gate-input').focus(), 50);
}

// ---------- home screen ----------
function renderUserChips() {
  const box = $('user-chips');
  box.textContent = '';
  for (const u of savedUsers()) {
    const chip = h('span', { class: 'chip' },
      h('button', { class: 'chip-main', text: u, attrs: { type: 'button' }, on: { click: () => { $('user-input').value = u; openUser(u); } } }),
      h('button', { class: 'chip-x', text: '×', attrs: { type: 'button', 'aria-label': `Remove ${u}` }, on: { click: () => { forgetUser(u); renderUserChips(); } } }));
    box.appendChild(chip);
  }
}

async function openUser(raw, { force = false } = {}) {
  const u = cleanUsername(raw);
  if (!isValidUsername(u)) { setHomeStatus('Type a Chess.com username (letters, numbers, - or _).', true); return; }
  S.user = u; S.games = []; S.monthIndex = null; S.hasOlder = false;
  $('game-list').textContent = '';
  setHomeStatus(`Loading ${u}'s games…`);
  await loadGames(null, force);
}

async function loadGames(monthIndex, force = false) {
  if (S.loadingGames) return;
  S.loadingGames = true;
  $('older-btn').hidden = true;
  try {
    const r = await loadMonth(S.user, monthIndex, { force });
    rememberUser(S.user);
    renderUserChips();
    S.monthIndex = r.monthIndex; S.monthUrl = r.monthUrl; S.hasOlder = r.hasOlder;
    S.games = S.games.concat(r.games);
    if (!S.games.length) setHomeStatus(`${S.user} has no games yet.`);
    else setHomeStatus(`${S.user}: ${S.games.length} game${S.games.length === 1 ? '' : 's'} (up to ${monthLabel(r.monthUrl) || 'now'}). Tap one to review it.`);
    await renderGameList();
    $('older-btn').hidden = !S.hasOlder;
  } catch (e) {
    setHomeStatus(e instanceof ChessComError ? e.message : 'Something went wrong loading games. Try again.', true);
  } finally {
    S.loadingGames = false;
  }
}

function setHomeStatus(msg, isError = false) {
  const el = $('home-status');
  el.textContent = msg;
  el.classList.toggle('error', isError);
}

function reviewKey(id, level) { return `${id}|${level}|v${ANALYSIS_VERSION}`; }

async function renderGameList() {
  const list = $('game-list');
  list.textContent = '';
  let lastMonth = '';
  for (const g of S.games) {
    const month = g.endTime ? new Date(g.endTime * 1000).toLocaleDateString(undefined, { month: 'long', year: 'numeric' }) : '';
    if (month !== lastMonth) { list.appendChild(h('li', { class: 'month-head', text: month })); lastMonth = month; }
    const me = g.me;
    const opp = me === 'w' ? g.black : me === 'b' ? g.white : null;
    const res = g.outcome === 'draw' ? 'D' : me ? (g.outcome === me ? 'W' : 'L') : (g.outcome === 'w' ? '1-0' : '0-1');
    const resClass = res === 'W' ? 'win' : res === 'L' ? 'loss' : 'draw';
    const title = opp ? `vs ${opp.name}` : `${g.white.name} vs ${g.black.name}`;
    const sub = [g.timeClass && g.timeClass[0].toUpperCase() + g.timeClass.slice(1), fmtDate(g.endTime), g.how].filter(Boolean).join(' · ');
    const reviewed = await db.get('reviews', reviewKey(g.id, settings.level));
    const item = h('li', { class: 'game' + (g.supported ? '' : ' unsupported') },
      h('button', { class: 'game-btn', attrs: { type: 'button', disabled: !g.supported }, on: { click: () => openGame(g) } },
        h('span', { class: `res ${resClass}`, text: res }),
        h('span', { class: 'game-main' },
          h('span', { class: 'game-title' }, title, opp && opp.rating ? h('span', { class: 'rating', text: ` (${opp.rating})` }) : null),
          h('span', { class: 'game-sub', text: sub })),
        g.supported
          ? (reviewed ? h('span', { class: 'tag done', text: 'Reviewed' }) : h('span', { class: 'chev', text: '›' }))
          : h('span', { class: 'tag', text: `${g.rules} — not supported` })));
    list.appendChild(item);
  }
}

function openPastePgn() {
  const dlg = $('pgn-dialog');
  $('pgn-input').value = '';
  $('pgn-msg').textContent = '';
  dlg.showModal();
}

function submitPastedPgn(e) {
  e.preventDefault();
  const text = $('pgn-input').value;
  const parsed = parsePgn(text);
  if (!parsed.ok) { $('pgn-msg').textContent = parsed.error; return; }
  if (!parsed.plies.length) { $('pgn-msg').textContent = 'That game has no moves.'; return; }
  const hd = parsed.headers;
  if (hd.Variant && !/standard/i.test(hd.Variant)) { $('pgn-msg').textContent = `${hd.Variant} games are not supported.`; return; }
  $('pgn-dialog').close();
  let hash = 0;
  for (const ch of text) hash = (hash * 31 + ch.charCodeAt(0)) | 0;
  openGame({
    id: 'pgn:' + (hash >>> 0).toString(36) + ':' + parsed.plies.length,
    pgn: text, supported: true, rules: 'chess', url: null, endTime: 0,
    white: { name: hd.White || 'White', rating: Number(hd.WhiteElo) || null, result: '' },
    black: { name: hd.Black || 'Black', rating: Number(hd.BlackElo) || null, result: '' },
    me: null, outcome: hd.Result === '1-0' ? 'w' : hd.Result === '0-1' ? 'b' : 'draw', how: '',
  });
}

// ---------- open & analyse a game ----------
let wakeLock = null;
async function keepAwake(on) {
  try {
    if (on && 'wakeLock' in navigator && !wakeLock) { wakeLock = await navigator.wakeLock.request('screen'); wakeLock.addEventListener('release', () => { wakeLock = null; }); }
    if (!on && wakeLock) { await wakeLock.release(); wakeLock = null; }
  } catch { wakeLock = null; }
}
document.addEventListener('visibilitychange', () => {
  if (document.visibilityState === 'visible' && S.analysing) {
    keepAwake(true);
    toast('Welcome back! Checking carries on. (It pauses while the app is in the background.)');
  }
});

function stopEverything() {
  S.job++;
  engine.cancelAll();
  stopAutoplay();
  stopSpeaking();
  stopLiveEngine();
  S.analysing = false;
  keepAwake(false);
}

async function openGame(summary) {
  stopEverything();
  const parsed = parsePgn(summary.pgn);
  if (!parsed.ok) { toast(parsed.error); return; }
  const game = { ...summary, ...parsed };
  if (!game.white.rating && Number(parsed.headers.WhiteElo)) game.white.rating = Number(parsed.headers.WhiteElo);
  if (!game.black.rating && Number(parsed.headers.BlackElo)) game.black.rating = Number(parsed.headers.BlackElo);
  S.game = game;
  S.review = null;
  S.partialWins = null;
  S.perspective = summary.me || null;
  S.mode = 'main'; S.line = null; S.retry = null; S.explore = null; S.showBest = false;
  S.ply = -1;
  board.setOrientation(S.perspective === 'b' ? 'black' : 'white');
  showScreen('review');
  setTab('summary');
  renderAll();
  window.scrollTo(0, 0);

  if (!game.plies.length) { setCoach('No moves', 'This game ended before any moves were played, so there is nothing to review.', null); return; }

  const key = reviewKey(game.id, settings.level);
  const cached = await db.get('reviews', key);
  if (cached && cached.version === ANALYSIS_VERSION && cached.moves && cached.moves.length === game.plies.length) {
    S.review = cached;
    renderAll();
    return;
  }
  runAnalysis(game, key);
}

async function runAnalysis(game, key) {
  const job = ++S.job;
  S.analysing = true;
  S.progress = 0;
  S.partialWins = [];
  keepAwake(true);
  renderAll();
  const t0 = performance.now();
  try {
    const review = await analyseGame(game, {
      level: settings.level,
      isCancelled: () => job !== S.job,
      onProgress: (done, total, partial) => {
        if (job !== S.job) return;
        S.progress = done / total;
        S.partialWins = partial.evals.map((e) => (e ? winPctWhite(e.ev) : null));
        renderProgress(done, total, performance.now() - t0);
        renderEvalBar();
        graph.setData(S.partialWins, []);
      },
    });
    if (job !== S.job) return;
    S.review = review;
    S.analysing = false;
    db.put('reviews', key, review);
    db.trim('reviews', 400);
    db.trim('evals', 60000);
    keepAwake(false);
    play('good');
    renderAll();
    if (settings.voice) speak(gameSummaryText(game, review, S.perspective));
  } catch (e) {
    if (job !== S.job) return;
    S.analysing = false;
    keepAwake(false);
    if (e instanceof CancelledError) return;
    console.error(e);
    setCoach('Something went wrong', (e && e.message ? e.message : 'The engine had a problem.') + ' Tap “Try again”.', null, [
      h('button', { class: 'btn', text: 'Try again', attrs: { type: 'button' }, on: { click: () => runAnalysis(game, key) } }),
    ]);
    $('progress').hidden = true;
  }
}

function renderProgress(done, total, elapsed) {
  const p = $('progress');
  p.hidden = !S.analysing;
  if (!S.analysing) return;
  $('progress-bar').style.width = `${Math.round((done / total) * 100)}%`;
  let eta = '';
  if (done > 3) {
    const left = ((elapsed / done) * (total - done)) / 1000;
    eta = left > 1 ? ` · about ${left < 60 ? Math.ceil(left) + ' s' : Math.ceil(left / 60) + ' min'} left` : '';
  }
  $('progress-text').textContent = `Checking position ${done} of ${total}${eta}. Keep this screen open.`;
}

// ---------- what is shown on the board ----------
function currentView() {
  const g = S.game;
  if (!g) return null;
  if (S.mode === 'line' && S.line) {
    const L = S.line;
    const mv = L.idx >= 0 ? L.moves[L.idx] : null;
    return { fen: mv ? mv.after : L.fen, lastMove: mv ? { from: mv.from, to: mv.to } : L.lastMove || null, san: mv ? mv.san : null, arrows: [], badge: null };
  }
  if (S.mode === 'explore' && S.explore) {
    const X = S.explore;
    const mv = X.idx >= 0 ? X.moves[X.idx] : null;
    return { fen: mv ? mv.after : X.baseFen, lastMove: mv ? { from: mv.from, to: mv.to } : X.baseLast, san: mv ? mv.san : null, arrows: [], badge: null, movable: true };
  }
  if (S.mode === 'retry' && S.retry) {
    const ply = g.plies[S.retry.plyIndex];
    const prev = g.plies[S.retry.plyIndex - 1];
    const fen = S.retry.fen || ply.before;
    return { fen, lastMove: S.retry.last || (prev ? { from: prev.from, to: prev.to } : null), san: null, arrows: S.retry.reveal ? bestArrow(S.retry.plyIndex) : [], badge: null, movable: !S.retry.solved && !S.retry.busy && !S.retry.fen };
  }
  const p = S.ply;
  const ply = p >= 0 ? g.plies[p] : null;
  const fen = ply ? ply.after : g.startFen;
  let arrows = [];
  let badge = null;
  const m = S.review && p >= 0 ? S.review.moves[p] : null;
  if (m) {
    badge = { square: ply.to, cls: m.cls };
    if (settings.arrows) {
      const bad = ['inaccuracy', 'mistake', 'blunder', 'miss'];
      if (S.showBest || bad.includes(m.cls) || m.cls === 'good' || m.cls === 'excellent') arrows = arrows.concat(bestArrow(p));
      if (bad.includes(m.cls) && m.replyPv[0]) arrows.push({ from: m.replyPv[0].slice(0, 2), to: m.replyPv[0].slice(2, 4), color: 'threat' });
    }
  }
  return { fen, lastMove: ply ? { from: ply.from, to: ply.to } : null, san: ply ? ply.san : null, arrows, badge };
}

function bestArrow(p) {
  const m = S.review && S.review.moves[p];
  if (!m || !m.bestUci) return [];
  return [{ from: m.bestUci.slice(0, 2), to: m.bestUci.slice(2, 4), color: 'best' }];
}

function checkSquare(fen, san) {
  if (!san || !/[+#]$/.test(san)) return null;
  try {
    const c = new Chess(fen);
    return c.findPiece({ type: 'k', color: c.turn() })[0] || null;
  } catch { return null; }
}

function renderBoard(animate = true) {
  const v = currentView();
  if (!v) return;
  board.set({ fen: v.fen, lastMove: v.lastMove, check: checkSquare(v.fen, v.san), arrows: v.arrows, badge: v.badge, movable: !!v.movable || (S.mode === 'main' && !!S.review && !S.analysing), animate });
}

function currentEval() {
  if (S.mode !== 'main') return S.liveEval || null;
  const p = S.ply + 1;
  if (S.review) return S.review.evals[p] ? S.review.evals[p].ev : null;
  return null;
}

function renderEvalBar() {
  let ev = currentEval();
  let fill;
  if (!ev && S.partialWins && S.partialWins[S.ply + 1] != null && S.mode === 'main') {
    fill = Math.max(3, Math.min(97, S.partialWins[S.ply + 1]));
    ev = null;
  } else fill = ev ? barFill(ev) : 50;
  const bar = $('evalbar');
  const flipped = board.orientation === 'black';
  bar.classList.toggle('flipped', flipped);
  $('evalbar-white').style.height = `${fill}%`;
  const txt = ev ? evalText(ev) : '';
  const label = $('evalbar-text');
  label.textContent = txt;
  const whiteAhead = fill >= 50;
  label.classList.toggle('on-white', whiteAhead);
  // keep the number at the end of the bar belonging to the side that's ahead
  label.classList.toggle('at-bottom', whiteAhead !== flipped);
}

function renderPlayers() {
  const g = S.game;
  const flipped = board.orientation === 'black';
  const top = flipped ? 'w' : 'b';
  const bottom = flipped ? 'b' : 'w';
  fillPlayer($('player-top'), top);
  fillPlayer($('player-bottom'), bottom);
  function fillPlayer(el, color) {
    el.textContent = '';
    const p = color === 'w' ? g.white : g.black;
    const atEnd = S.mode === 'main' && S.ply === g.plies.length - 1;
    let result = '';
    if (atEnd && g.plies.length) result = g.outcome === 'draw' ? '½' : g.outcome === color ? '1' : '0';
    // clock: time left after this colour's most recent move at the current point
    let clock = null;
    if (S.mode === 'main') for (let i = S.ply; i >= 0; i--) if (g.plies[i].color === color) { clock = g.plies[i].clock; break; }
    const acc = S.review && S.review.accuracy[color];
    const initial = (p.name || '?')[0].toUpperCase();
    el.append(...[
      h('span', { class: `avatar ${color === 'w' ? 'av-w' : 'av-b'}`, text: initial, attrs: { 'aria-hidden': 'true' } }),
      h('span', { class: 'pname', text: p.name }),
      p.rating ? h('span', { class: 'prating', text: `(${p.rating})` }) : null,
      acc != null ? h('span', { class: 'pacc', text: `${acc.toFixed(1)}%` }) : null,
      result ? h('span', { class: `presult ${result === '1' ? 'win' : result === '0' ? 'loss' : 'draw'}`, text: result }) : null,
      h('span', { class: 'spacer' }),
      clock != null ? h('span', { class: 'clock', text: fmtClock(clock) }) : null,
    ].filter(Boolean));
  }
}

// ---------- coach card ----------
function setCoach(title, text, cls, actions = []) {
  const card = $('coach');
  card.textContent = '';
  const head = h('div', { class: 'coach-head' });
  if (cls) head.appendChild(badgeIcon(cls));
  head.appendChild(h('strong', { class: `coach-title ${cls ? 'cls-text-' + cls : ''}`, text: title }));
  if (speechSupported() && text) {
    head.appendChild(h('button', { class: 'icon-btn speak', attrs: { type: 'button', 'aria-label': 'Read aloud', title: 'Read aloud' }, on: { click: () => { unlockAudio(); speak(text); } } }, speakerIcon()));
  }
  card.appendChild(head);
  if (text) card.appendChild(h('p', { class: 'coach-text', text }));
  if (actions.length) card.appendChild(h('div', { class: 'coach-actions' }, actions));
  card.dataset.text = text || '';
}

function speakerIcon() {
  const s = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
  s.setAttribute('viewBox', '0 0 24 24');
  s.innerHTML = '<path d="M4 9h4l5-4v14l-5-4H4z" fill="currentColor"/><path d="M16 8.5a5 5 0 0 1 0 7M18.5 6a8.5 8.5 0 0 1 0 12" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>';
  return s;
}

function btn(text, onClick, cls = 'btn') {
  return h('button', { class: cls, text, attrs: { type: 'button' }, on: { click: onClick } });
}

function renderCoach() {
  const g = S.game;
  if (!g) return;
  if (S.mode === 'line' && S.line) {
    const L = S.line;
    setCoach(L.title, `${L.text}${L.moves.length ? ' ' + lineText(L.fen, L.moves.map((m) => m.san)) : ''}`, null, [
      btn(L.playing ? 'Pause' : 'Play', () => toggleLinePlay()),
      btn('Back to game', () => exitSandbox(), 'btn primary'),
    ]);
    return;
  }
  if (S.mode === 'explore') {
    setCoach('Exploring', 'You are trying your own moves. The engine numbers update as you go. Tap “Back to game” to return.', null, [btn('Back to game', () => exitSandbox(), 'btn primary')]);
    return;
  }
  if (S.mode === 'retry' && S.retry) {
    const R = S.retry;
    const actions = [];
    if (!R.solved) actions.push(btn(R.reveal ? 'Hide answer' : 'Show answer', () => { R.reveal = !R.reveal; renderAll(); }));
    if (R.fen && !R.solved) actions.push(btn('Try again', () => { R.fen = null; R.last = null; R.message = 'Find a better move.'; renderAll(); }));
    actions.push(btn('Back to game', () => exitSandbox(), 'btn primary'));
    setCoach('Retry', R.message, R.solved ? 'best' : null, actions);
    return;
  }
  if (S.analysing) {
    setCoach('Checking your game…', 'Stockfish is looking at every move. You can already step through the moves while you wait.', null);
    return;
  }
  if (!S.review) {
    setCoach('Ready', 'Use the arrows below to step through the game.', null);
    return;
  }
  const p = S.ply;
  if (p < 0) {
    const text = gameSummaryText(g, S.review, S.perspective);
    const nextKey = nextKeyMoment(-1, 1);
    setCoach('Game review', text, null, [
      btn('Start review', () => goto(0), 'btn primary'),
      nextKey != null ? btn('Jump to key moment', () => goto(nextKey)) : null,
    ].filter(Boolean));
    return;
  }
  const ex = explainMove(g, S.review, p, S.perspective);
  const m = S.review.moves[p];
  const bad = ['inaccuracy', 'mistake', 'blunder', 'miss'].includes(m.cls);
  const actions = [];
  if (!['best', 'book', 'forced', 'brilliant', 'great'].includes(m.cls) && ex.bestSan) {
    actions.push(btn(S.showBest ? 'Hide best' : 'Best move', () => { S.showBest = !S.showBest; renderAll(false); }));
  }
  if (ex.bestLine.length > 1 && m.cls !== 'book') actions.push(btn('Show follow-up', () => startLine(g.plies[p].before, ex.bestLine, 'Best line', `Best play from here (${ex.bestSan}):`, p > 0 ? { from: g.plies[p - 1].from, to: g.plies[p - 1].to } : null)));
  if (bad && ex.replyLine.length) actions.push(btn('Why?', () => startLine(g.plies[p].after, ex.replyLine, 'What happens next', `After ${g.plies[p].san}, best play continues:`, { from: g.plies[p].from, to: g.plies[p].to })));
  if (bad) actions.push(btn('Retry', () => startRetry(p), 'btn primary'));
  const nk = nextKeyMoment(p, 1);
  if (nk != null) actions.push(btn('Next key move ›', () => goto(nk)));
  setCoach(ex.title, ex.text, ex.cls, actions);
}

function nextKeyMoment(from, dir) {
  if (!S.review) return null;
  const keys = ['brilliant', 'great', 'miss', 'mistake', 'blunder'];
  for (let i = from + dir; i >= 0 && i < S.review.moves.length; i += dir) {
    const mine = !S.perspective || S.game.plies[i].color === S.perspective;
    if (mine && keys.includes(S.review.moves[i].cls)) return i;
  }
  return null;
}

// ---------- follow-up lines, retry, explore ----------
function startLine(fen, moves, title, text, lastMove) {
  stopAutoplay();
  stopLiveEngine();
  S.mode = 'line';
  S.line = { fen, moves, idx: -1, title, text, playing: true, lastMove };
  renderAll();
  lineStep();
}

function lineStep() {
  const L = S.line;
  if (!L || S.mode !== 'line' || !L.playing) return;
  clearTimeout(L.timer);
  L.timer = setTimeout(() => {
    if (S.mode !== 'line' || S.line !== L || !L.playing) return;
    if (L.idx < L.moves.length - 1) {
      L.idx++;
      play(soundForMove(L.moves[L.idx]));
      renderAll();
      lineStep();
    } else { L.playing = false; renderCoach(); }
  }, L.idx < 0 ? 400 : 1000);
}

function toggleLinePlay() {
  const L = S.line;
  if (!L) return;
  L.playing = !L.playing;
  if (L.playing && L.idx >= L.moves.length - 1) L.idx = -1;
  renderAll();
  if (L.playing) lineStep();
}

function startRetry(p) {
  stopAutoplay();
  stopLiveEngine();
  S.mode = 'retry';
  const mover = S.game.plies[p].color === 'w' ? 'White' : 'Black';
  S.retry = { plyIndex: p, message: `Find a better move for ${mover}. Tap or drag a piece.`, solved: false, reveal: false, fen: null, last: null, busy: false };
  renderAll();
}

async function onRetryMove(from, to, promotion) {
  const R = S.retry;
  const g = S.game;
  const ply = g.plies[R.plyIndex];
  let mv;
  try { mv = new Chess(ply.before).move({ from, to, promotion }); } catch { return; }
  play(soundForMove(mv));
  R.fen = mv.after; R.last = { from, to }; R.busy = true;
  R.message = `Checking ${mv.san}…`;
  renderAll();
  const job = S.job;
  try {
    const verdict = await judgeRetry(g, R.plyIndex, from + to + (promotion || ''), settings.level, S.review);
    if (S.mode !== 'retry' || S.retry !== R || job !== S.job) return;
    R.busy = false;
    if (!verdict) { R.fen = null; R.message = 'That move is not possible. Try again.'; }
    else if (verdict.ok) {
      R.solved = true;
      R.message = verdict.best ? `Yes! ${verdict.san} is the best move.` : `Good find! ${verdict.san} works just as well as the engine's choice.`;
      play('good');
    } else {
      R.message = `${verdict.san} isn't the answer. Try again, or tap “Show answer”.`;
      play('bad');
    }
  } catch (e) {
    if (e instanceof CancelledError) return;
    R.busy = false; R.message = 'Could not check that move. Try again.';
  }
  renderAll();
}

function onExploreMove(from, to, promotion) {
  const v = currentView();
  let mv;
  try { mv = new Chess(v.fen).move({ from, to, promotion }); } catch { return; }
  if (S.mode !== 'explore') {
    const g = S.game;
    const baseFen = v.fen;
    const baseMoves = g.plies.slice(0, S.ply + 1).map((p) => p.uci);
    S.mode = 'explore';
    S.explore = { baseFen, baseMoves, baseLast: v.lastMove, moves: [], idx: -1, basePly: S.ply };
  }
  const X = S.explore;
  X.moves = X.moves.slice(0, X.idx + 1);
  X.moves.push({ san: mv.san, uci: mv.from + mv.to + (mv.promotion || ''), from: mv.from, to: mv.to, after: mv.after, captured: mv.captured, flags: mv.flags });
  X.idx = X.moves.length - 1;
  play(soundForMove(mv));
  if (S.tab !== 'engine') setTab('engine');
  renderAll();
}

function onBoardMove(from, to, promotion) {
  unlockAudio();
  if (S.mode === 'retry') return onRetryMove(from, to, promotion);
  return onExploreMove(from, to, promotion);
}

function exitSandbox() {
  if (S.line) clearTimeout(S.line.timer);
  S.mode = 'main'; S.line = null; S.retry = null; S.explore = null;
  S.liveEval = null;
  renderAll();
}

// ---------- navigation ----------
function goto(p, { sound = true } = {}) {
  const g = S.game;
  if (!g) return;
  if (S.mode !== 'main') exitSandbox();
  const n = g.plies.length;
  const np = Math.max(-1, Math.min(n - 1, p));
  const forwardOne = np === S.ply + 1;
  S.ply = np;
  S.showBest = false;
  stopSpeaking();
  if (sound && forwardOne && np >= 0) play(soundForMove(g.plies[np]));
  else if (sound && np !== -1) play('move');
  renderAll();
  if (settings.voice && S.review && np >= 0) speak($('coach').dataset.text);
}

function step(dir) {
  unlockAudio();
  if (S.mode === 'line' && S.line) {
    const L = S.line; L.playing = false; clearTimeout(L.timer);
    const ni = Math.max(-1, Math.min(L.moves.length - 1, L.idx + dir));
    if (ni > L.idx && ni >= 0) play(soundForMove(L.moves[ni]));
    L.idx = ni; renderAll(); return;
  }
  if (S.mode === 'explore' && S.explore) {
    const X = S.explore;
    if (dir < 0 && X.idx < 0) { exitSandbox(); return; }
    const ni = Math.max(-1, Math.min(X.moves.length - 1, X.idx + dir));
    if (ni > X.idx) play(soundForMove(X.moves[ni]));
    X.idx = ni; renderAll(); return;
  }
  if (S.mode === 'retry') exitSandbox();
  goto(S.ply + dir);
}

function toggleAutoplay() {
  unlockAudio();
  if (S.autoplay) { stopAutoplay(); return; }
  if (S.mode !== 'main') exitSandbox();
  if (S.ply >= S.game.plies.length - 1) goto(-1, { sound: false });
  S.autoplay = setInterval(() => {
    if (!S.game || S.ply >= S.game.plies.length - 1) { stopAutoplay(); return; }
    goto(S.ply + 1);
  }, 1200);
  renderNav();
}
function stopAutoplay() { if (S.autoplay) { clearInterval(S.autoplay); S.autoplay = null; renderNav(); } }

function renderNav() {
  const b = $('nav-play');
  if (b) { b.textContent = S.autoplay ? '❚❚' : '▶'; b.setAttribute('aria-label', S.autoplay ? 'Pause' : 'Auto-play'); }
}

// ---------- tabs ----------
function setTab(t) {
  S.tab = t;
  for (const b of document.querySelectorAll('.tab')) b.setAttribute('aria-selected', String(b.dataset.tab === t));
  for (const p of document.querySelectorAll('.tab-panel')) p.hidden = p.dataset.panel !== t;
  if (t === 'engine') startLiveEngine(); else stopLiveEngine();
  renderTab();
}

function renderTab() {
  if (S.tab === 'summary') renderSummary();
  else if (S.tab === 'moves') renderMoves();
  else if (S.tab === 'engine') renderEngineTab();
  else if (S.tab === 'share') renderShare();
}

function renderSummary() {
  const box = $('panel-summary');
  box.textContent = '';
  const g = S.game, r = S.review;
  if (!g) return;
  if (!r) { box.appendChild(h('p', { class: 'muted', text: S.analysing ? 'The summary appears when the check is finished.' : 'No review yet.' })); return; }
  const table = h('table', { class: 'summary' });
  const head = h('tr', {}, h('th', {}), h('th', { text: g.white.name }), h('th', { text: g.black.name }));
  table.appendChild(h('thead', {}, head));
  const body = h('tbody');
  const fmtAcc = (a) => (a == null ? '—' : `${a.toFixed(1)}%`);
  body.appendChild(h('tr', { class: 'big' }, h('td', { text: 'Accuracy' }), h('td', { text: fmtAcc(r.accuracy.w) }), h('td', { text: fmtAcc(r.accuracy.b) })));
  body.appendChild(h('tr', {}, h('td', { text: 'Game rating*' }), h('td', { text: r.rating.w ?? '—' }), h('td', { text: r.rating.b ?? '—' })));
  for (const cls of LABEL_ORDER) {
    const w = r.counts.w[cls] || 0, b = r.counts.b[cls] || 0;
    if (!w && !b && ['forced', 'miss'].includes(cls)) continue;
    const row = h('tr', { class: 'count-row', on: { click: () => { const i = r.moves.findIndex((m) => m.cls === cls); if (i >= 0) goto(i); } } },
      h('td', {}, h('span', { class: 'cls-cell' }, badgeIcon(cls), h('span', { text: LABELS[cls].name }))),
      h('td', { class: `n cls-text-${cls}`, text: w }), h('td', { class: `n cls-text-${cls}`, text: b }));
    body.appendChild(row);
  }
  const names = ['Opening', 'Middlegame', 'Endgame'];
  names.forEach((nm, i) => {
    const cell = (c) => {
      const ph = r.phaseSummary[c][i];
      if (!ph.grade) return h('td', { class: 'muted', text: '—' });
      return h('td', {}, h('span', { class: `phase phase-${ph.grade.key}`, text: ph.grade.text }));
    };
    body.appendChild(h('tr', {}, h('td', { text: nm }), cell('w'), cell('b')));
  });
  table.appendChild(body);
  box.appendChild(table);
  if (r.opening) box.appendChild(h('p', { class: 'opening', text: `Opening: ${r.opening}` }));
  box.appendChild(h('p', { class: 'fine', text: `*Game rating is our own rough estimate from accuracy. Grades come from Stockfish 19 (${LEVELS[r.level] ? LEVELS[r.level].label : ''} strength) on this phone and can differ a little from other sites.` }));
}

function renderMoves() {
  const box = $('panel-moves');
  box.textContent = '';
  const g = S.game;
  if (!g) return;
  const list = h('ol', { class: 'movelist' });
  const startNo = Number(g.startFen.split(' ')[5]) || 1;
  const firstBlack = g.plies[0] && g.plies[0].color === 'b';
  let row = null;
  g.plies.forEach((p, i) => {
    const no = startNo + Math.floor((i + (firstBlack ? 1 : 0)) / 2);
    if (p.color === 'w' || !row) {
      row = h('li', { class: 'mrow' }, h('span', { class: 'mno', text: `${no}.` }));
      if (p.color === 'b') row.appendChild(h('span', { class: 'mv empty', text: '…' }));
      list.appendChild(row);
    }
    const m = S.review && S.review.moves[i];
    const cell = h('button', { class: 'mv' + (i === S.ply && S.mode === 'main' ? ' active' : ''), attrs: { type: 'button', 'data-ply': i }, on: { click: () => goto(i) } },
      m ? badgeIcon(m.cls) : null, h('span', { text: p.san }));
    row.appendChild(cell);
  });
  box.appendChild(list);
  const active = box.querySelector('.mv.active');
  if (active) active.scrollIntoView({ block: 'nearest' });
}

// live engine (Engine tab)
let live = { job: 0, fen: null };
function stopLiveEngine() {
  if (live.running) { live.job++; engine.cancelAll(); live.running = false; }
}
async function startLiveEngine() {
  if (S.tab !== 'engine' || !S.game || S.analysing || S.mode === 'retry') { renderEngineTab(); return; }
  const v = currentView();
  if (!v) return;
  if (live.running && live.fen === v.fen) return;
  stopLiveEngine();
  const job = ++live.job;
  live.fen = v.fen; live.running = true; live.lines = []; live.depth = 0;
  renderEngineTab();
  let c;
  try { c = new Chess(v.fen); } catch { return; }
  if (c.isGameOver()) { live.running = false; live.over = c.isCheckmate() ? 'Checkmate.' : 'The game is drawn.'; renderEngineTab(); return; }
  live.over = null;
  try {
    const side = c.turn();
    await engine.analyse(v.fen, [], {
      depth: 20, movetime: 6000, multipv: 3,
      onInfo: (res) => {
        if (job !== live.job) return;
        live.depth = res.depth;
        live.lines = res.lines.map((l) => ({ ev: toWhiteEval(l, side), pv: l.pv }));
        if (S.mode !== 'main' && live.lines[0]) { S.liveEval = live.lines[0].ev; renderEvalBar(); }
        renderEngineTab();
      },
    });
  } catch { /* cancelled */ }
  if (job === live.job) { live.running = false; renderEngineTab(); }
}

function renderEngineTab() {
  const box = $('panel-engine');
  if (!box || S.tab !== 'engine') return;
  box.textContent = '';
  if (S.analysing) { box.appendChild(h('p', { class: 'muted', text: 'The engine is busy checking the game. Engine lines appear when it is finished.' })); return; }
  const v = currentView();
  if (live.over && live.fen === (v && v.fen)) { box.appendChild(h('p', { text: live.over })); return; }
  box.appendChild(h('p', { class: 'muted small', text: `Stockfish 19 · depth ${live.depth || 0}${live.running ? ' · thinking…' : ''}. Move pieces on the board to explore.` }));
  const fen = live.fen;
  for (const l of live.lines || []) {
    const sans = uciLineToSan(fen, l.pv, 8).map((x) => x.san);
    box.appendChild(h('div', { class: 'eline' }, h('span', { class: 'eval-chip' + (winPctWhite(l.ev) >= 50 ? ' w' : ' b'), text: evalText(l.ev) }), h('span', { class: 'eline-moves', text: lineText(fen, sans) })));
  }
}

function renderShare() {
  const box = $('panel-share');
  box.textContent = '';
  const g = S.game;
  if (!g) return;
  const v = currentView();
  const copy = async (text, what) => {
    try { await navigator.clipboard.writeText(text); toast(`${what} copied.`); }
    catch { toast('Copying is blocked here. Long-press the text instead.'); }
  };
  box.append(
    h('div', { class: 'share-row' },
      btn('Copy PGN', () => copy(g.pgn, 'PGN')),
      btn('Download PGN', () => {
        const blob = new Blob([g.pgn], { type: 'application/x-chess-pgn' });
        const a = h('a', { attrs: { href: URL.createObjectURL(blob), download: `${g.white.name}-vs-${g.black.name}.pgn`.replace(/[^\w.-]+/g, '_') } });
        document.body.appendChild(a); a.click(); setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 1000);
      }),
      btn('Copy position (FEN)', () => copy(v.fen, 'Position'))),
    h('label', { class: 'fen-label', text: 'Position (FEN)' }),
    h('input', { class: 'fen-box', attrs: { readonly: true, value: v.fen } }),
  );
  if (g.url) box.appendChild(h('p', {}, h('a', { text: 'Open this game on Chess.com', attrs: { href: g.url, target: '_blank', rel: 'noopener noreferrer' } })));
}

// ---------- render everything ----------
function renderAll(animate = true) {
  if (!S.game) return;
  renderBoard(animate);
  renderEvalBar();
  renderPlayers();
  renderCoach();
  renderProgress(Math.round(S.progress * (S.game.plies.length + 1)), S.game.plies.length + 1, 0);
  if (S.review) graph.setData(S.review.whiteWins, S.review.moves.map((m) => m.cls));
  else graph.setData(S.partialWins || [], []);
  graph.setCursor(S.mode === 'main' ? S.ply : null);
  $('graph-wrap').hidden = !S.review && !(S.partialWins && S.partialWins.length);
  renderTab();
  if (S.tab === 'engine') startLiveEngine();
  $('mode-banner').hidden = S.mode === 'main';
  $('mode-banner-text').textContent = S.mode === 'line' ? 'Showing a line' : S.mode === 'retry' ? 'Retry mode' : S.mode === 'explore' ? 'Exploring your own moves' : '';
}

// ---------- screens ----------
function showScreen(name) {
  $('home').hidden = name !== 'home';
  $('review').hidden = name !== 'review';
  $('back-btn').hidden = name === 'home';
  document.body.dataset.screen = name;
}

function goHome() {
  stopEverything();
  S.game = null; S.review = null;
  showScreen('home');
  if (S.games.length) renderGameList();
}

// ---------- settings dialog ----------
function openSettings() {
  const dlg = $('settings-dialog');
  $('set-theme').value = settings.theme;
  $('set-sound').checked = settings.sound;
  $('set-voice').checked = settings.voice;
  $('set-voice').disabled = !speechSupported();
  $('set-arrows').checked = settings.arrows;
  $('set-level').value = settings.level;
  dlg.showModal();
}

function bindSettings() {
  $('set-theme').addEventListener('change', (e) => { settings.theme = e.target.value; saveSettings(); });
  $('set-sound').addEventListener('change', (e) => { settings.sound = e.target.checked; saveSettings(); });
  $('set-voice').addEventListener('change', (e) => { settings.voice = e.target.checked; saveSettings(); if (settings.voice) speak('The coach will now read explanations aloud.'); });
  $('set-arrows').addEventListener('change', (e) => { settings.arrows = e.target.checked; saveSettings(); renderAll(false); });
  $('set-level').addEventListener('change', (e) => { settings.level = e.target.value; saveSettings(); toast('New strength is used for the next game you open.'); });
  $('set-clear').addEventListener('click', async () => {
    await db.clearStore('reviews'); await db.clearStore('evals'); await db.clearStore('kv');
    toast('Saved games and reviews cleared.');
  });
  $('set-lock').addEventListener('click', () => { lock(); location.reload(); });
  $('settings-close').addEventListener('click', () => $('settings-dialog').close());
}

// ---------- start ----------
function startApp() {
  $('app').hidden = false;
  applySettings();
  board = new Board($('board-root'), { onUserMove: onBoardMove });
  graph = new EvalGraph($('graph-wrap'), { onSelect: (p) => { stopAutoplay(); goto(p, { sound: false }); } });
  showScreen('home');
  renderUserChips();
  loadBook();
  // warm up the engine in the background so the first review starts quickly
  setTimeout(() => engine.start().catch(() => {}), 800);

  $('user-form').addEventListener('submit', (e) => { e.preventDefault(); unlockAudio(); openUser($('user-input').value); });
  $('refresh-btn').addEventListener('click', () => { if (S.user) openUser(S.user, { force: true }); });
  $('older-btn').addEventListener('click', () => { if (S.hasOlder) loadGames(S.monthIndex - 1); });
  $('paste-btn').addEventListener('click', openPastePgn);
  $('pgn-form').addEventListener('submit', submitPastedPgn);
  $('pgn-cancel').addEventListener('click', () => $('pgn-dialog').close());
  $('back-btn').addEventListener('click', goHome);
  $('settings-btn').addEventListener('click', openSettings);
  $('mode-banner-exit').addEventListener('click', exitSandbox);
  $('nav-first').addEventListener('click', () => { stopAutoplay(); if (S.mode !== 'main') exitSandbox(); goto(-1); });
  $('nav-prev').addEventListener('click', () => { stopAutoplay(); step(-1); });
  $('nav-next').addEventListener('click', () => { stopAutoplay(); step(1); });
  $('nav-last').addEventListener('click', () => { stopAutoplay(); if (S.mode !== 'main') exitSandbox(); goto(S.game.plies.length - 1); });
  $('nav-play').addEventListener('click', toggleAutoplay);
  $('nav-flip').addEventListener('click', () => { board.flip(); renderAll(false); });
  for (const t of document.querySelectorAll('.tab')) t.addEventListener('click', () => setTab(t.dataset.tab));
  bindSettings();
  document.addEventListener('pointerdown', unlockAudio, { once: true, capture: true });
  document.addEventListener('keydown', (e) => {
    if (!S.game || $('review').hidden || e.target.closest('input, textarea, select, dialog')) return;
    if (e.key === 'ArrowLeft') { e.preventDefault(); stopAutoplay(); step(-1); }
    else if (e.key === 'ArrowRight') { e.preventDefault(); stopAutoplay(); step(1); }
    else if (e.key === 'Home') { e.preventDefault(); goto(-1); }
    else if (e.key === 'End') { e.preventDefault(); goto(S.game.plies.length - 1); }
    else if (e.key === 'f') { board.flip(); renderAll(false); }
  });
  if (!db.isPersistent()) setTimeout(() => { if (!db.isPersistent()) toast('This browser is not saving data (private mode?). Reviews will be lost when you close it.', 6000); }, 1500);
  const u = new URLSearchParams(location.search).get('user');
  if (u) { $('user-input').value = u; openUser(u); }
}

if (isUnlocked()) startApp(); else showGate();

// for automated tests only
window.__jcr = { S, settings, engine, openGame, goto, epd };

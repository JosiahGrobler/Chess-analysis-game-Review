// The Practice tab: pick one of 25 opponents, a clock and a colour, and play. The bots' thinking is in bots.js.
import { Chess } from '../vendor/chess.js';
import { h, PIECE_VALUES } from './util.js';
import { Board } from './board.js';
import { BoardFx, loadDeep } from './fx.js';
import { icon } from './icons.js';
import { play, soundForMove, unlockAudio } from './sound.js';
import { evalPosition } from './analysis.js';
import { winPctFor } from './winmath.js';
import { plainMove } from './coach.js';
import { botMove, wakeBots, botsReady, botsProgress, onBotsProgress, loadBook, readPosition } from './bots.js';
import { thinkTime, BOTS, CLOCKS, botOf, nearest } from './botbrain.js';

const $ = (id) => document.getElementById(id), KEY = 'jcr.practice';
const other = (c) => (c === 'w' ? 'b' : 'w'), uciOf = (m) => m.from + m.to + (m.promotion || '');
let api = null, board = null, G = null, tick = 0;
const D = { pick: null, clock: 'free', color: 'random', rec: {}, games: [], open: null };
function load() { try { Object.assign(D, JSON.parse(localStorage.getItem(KEY) || '{}')); } catch { /* start clean */ } }
function save() { try { localStorage.setItem(KEY, JSON.stringify(D)); } catch { /* private mode */ } }
export const _P = { get G() { return G; }, D, get board() { return board; }, move: (f, t, p) => onMove(f, t, p) }; // for tests

export function initPractice(a) {
  api = a; load();
  document.addEventListener('visibilitychange', () => { if (document.hidden) keep(); });
  window.addEventListener('pagehide', keep);
}

// ---------- the opponents ----------
/** A bot's face, cut out of the one picture that holds them all. */
function face(b, cls = '') {
  const i = BOTS.indexOf(b);
  return h('span', { class: `bot-face ${cls}`, attrs: { 'aria-hidden': 'true' }, style: { backgroundImage: 'url("img/bots.webp?v=1")', backgroundPosition: `${(i % 5) * 25}% ${Math.floor(i / 5) * 25}%` } });
}
const record = (elo) => D.rec[elo] || { w: 0, d: 0, l: 0 };
const recText = (r) => (r.w + r.d + r.l ? `${r.w} won, ${r.d} drawn, ${r.l} lost` : 'Not played yet');

export function renderPractice() {
  const box = $('practice-body');
  if (!D.pick) D.pick = nearest(api.myRating() || 400).elo;
  const bot = botOf(D.pick), hero = h('section', { class: 'bot-hero card' }), grid = h('div', { class: 'bot-grid', attrs: { role: 'radiogroup', 'aria-label': 'Opponents' } });
  box.replaceChildren(h('div', { class: 'practice-head' }, h('h2', { text: 'Practice' }), h('p', { text: 'Every bot plays the openings, the good moves and the mistakes that real players of its rating make.' })));
  if (D.open) box.append(h('button', { class: 'bot-resume', attrs: { type: 'button', id: 'practice-resume' }, on: { click: resume } }, face(botOf(D.open.elo), 'small'), h('span', {}, h('strong', { text: 'Continue your game' }), h('small', { text: `${botOf(D.open.elo).name} (${D.open.elo}), move ${Math.floor(D.open.moves.length / 2) + 1}` })), icon('next')));
  box.append(h('div', { class: 'practice-cols' }, h('div', { class: 'practice-main' }, hero, setup()), h('div', { class: 'practice-list' }, h('h3', { text: 'Opponents' }), grid, history())));
  drawHero(hero, bot);
  for (const b of BOTS) {
    const r = record(b.elo);
    grid.append(h('button', { class: `bot-tile${r.w ? ' beaten' : ''}`, attrs: { type: 'button', role: 'radio', 'aria-checked': String(b.elo === D.pick), 'data-elo': b.elo, 'aria-label': `${b.name}, ${b.trade}, ${b.elo}${r.w ? ', beaten' : ''}` }, on: { click: () => choose(b, hero, grid) } },
      face(b), h('b', { text: String(b.elo) }), h('small', { text: b.name }), r.w ? h('span', { class: 'bot-tick' }, icon('check')) : null));
  }
  loadBook().then((k) => { if (k && hero.isConnected) drawHero(hero, botOf(D.pick)); });
}
function choose(b, hero, grid) {
  D.pick = b.elo; save(); drawHero(hero, b);
  for (const t of grid.children) t.setAttribute('aria-checked', String(Number(t.dataset.elo) === b.elo));
  if (hero.getBoundingClientRect().top < 0) hero.scrollIntoView({ block: 'start', behavior: 'smooth' });
}
const PIECE = { N: 'knight to ', B: 'bishop to ', Q: 'queen to ', R: 'rook to ' };
/** "e4 (64%), d4 (18%)", counted from real games. */
const starts = (list) => list.slice(0, 3).map(([m, pct]) => `${PIECE[m[0]] ? PIECE[m[0]] + m.slice(1) : m} ${pct}%`).join(', ');
const slips = (n) => (n >= 1.5 ? `about ${Math.round(n)} big ones in 40 moves` : n >= 0.9 ? 'about 1 big one in 40 moves' : 'less than 1 big one in 40 moves');
async function drawHero(hero, b) {
  const book = await loadBook(); if (D.pick !== b.elo) return;
  const likes = (book && book.likes && book.likes[b.elo]) || null, line = (k, v) => h('div', {}, h('dt', { text: k }), h('dd', { text: v }));
  hero.replaceChildren(face(b, 'big'), h('div', { class: 'bot-about' },
    h('p', { class: 'bot-elo', text: String(b.elo) }), h('h3', { text: b.name }), h('p', { class: 'bot-trade', text: b.trade }), h('p', { class: 'bot-says', text: `“${b.says}”` })),
    h('dl', { class: 'bot-facts' }, likes ? line('As White', starts(likes.first)) : null, likes ? line('As Black', `against e4: ${starts(likes.e4)}`) : null, likes && likes.slips ? line('Mistakes', slips(likes.slips)) : null, line('Your score', recText(record(b.elo)))));
}
function choices(label, list, now, set) {
  const row = h('div', { class: 'seg', attrs: { role: 'radiogroup', 'aria-label': label } });
  for (const [id, name, sub] of list) row.append(h('button', { attrs: { type: 'button', role: 'radio', 'aria-checked': String(id === now), 'data-set': id }, on: { click: (e) => { set(id); save(); for (const x of row.children) x.setAttribute('aria-checked', String(x === e.currentTarget)); } } }, h('b', { text: name }), sub ? h('small', { text: sub }) : null));
  return h('div', { class: 'seg-box' }, h('h3', { text: label }), row);
}
function setup() {
  const go = h('button', { class: 'play-btn', attrs: { type: 'button', id: 'practice-go' }, text: 'Play', on: { click: () => { unlockAudio(); begin(); } } });
  return h('div', { class: 'practice-setup' }, choices('Time', CLOCKS.map((c) => [c.id, c.name, c.sub]), D.clock, (v) => { D.clock = v; }), choices('You play', [['w', 'White'], ['random', 'Random'], ['b', 'Black']], D.color, (v) => { D.color = v; }), h('div', { class: 'play-row' }, go));
}
function history() {
  if (!D.games.length) return null;
  const ul = h('ul', { class: 'practice-games' });
  for (const g of D.games.slice(0, 12)) { const b = botOf(g.elo), res = g.result === 'draw' ? 'Draw' : g.result === g.color ? 'Won' : 'Lost'; ul.append(h('li', {}, h('button', { attrs: { type: 'button' }, on: { click: () => review(g) } }, h('b', { class: res.toLowerCase(), text: res }), h('span', { text: `${b.name} (${b.elo})` }), h('small', { text: 'Review' })))); }
  return h('section', {}, h('h3', { text: 'Your last games' }), ul);
}

// ---------- a game ----------
function begin(elo = D.pick, clock = D.clock, color = D.color) {
  const k = CLOCKS.find((c) => c.id === clock) || CLOCKS[0];
  open({ elo, clock: k.id, color: color === 'random' ? (Math.random() < 0.5 ? 'w' : 'b') : color, moves: [], times: [], left: k.base == null ? null : { w: k.base, b: k.base }, at: Date.now() });
}
function resume() { unlockAudio(); if (D.open) open(D.open); }

function open(g) {
  G = { ...g, moves: g.moves.slice(), times: (g.times || []).slice(), left: g.left ? { ...g.left } : null, chess: new Chess(), over: null, job: 0, thinking: false, mark: null, warned: false };
  for (const u of G.moves) G.chess.move({ from: u.slice(0, 2), to: u.slice(2, 4), promotion: u[4] || undefined });
  D.open = null; save();
  api.show('match'); loadDeep();
  if (!board) { board = new Board($('match-board'), { onUserMove: onMove }); new BoardFx(board); }
  board.fx.clear(); board.fen = null; for (const p of board.pieceEls) p.el.remove(); board.pieceEls = [];
  board.setOrientation(G.color === 'w' ? 'white' : 'black');
  $('match-end').hidden = true; $('match-end').replaceChildren();
  drawPlayers(); drawBoard(); drawMoves(); actions();
  const b = botOf(G.elo), me = G;
  say(G.moves.length ? 'Your game goes on.' : b.says);
  G.mark = null;
  const off = onBotsProgress((p, ok) => { if (G !== me || ok) { off(); return; } say(`${b.name} is on the way (${Math.round(p * 100)}%). This happens only once.`); });
  if (!botsReady()) say(botsProgress() ? `${b.name} is on the way…` : `${b.name} is taking a seat…`);
  wakeBots().then(() => { off(); if (G !== me || G.over) return; say(G.moves.length ? 'Your game goes on.' : b.says); G.ready = true; startClock(); turn(); }).catch(() => { off(); if (G === me) broken('The bot could not be loaded. Check your connection.'); });
}
const mine = () => G && !G.over && G.ready && G.chess.turn() === G.color;
function turn() {
  if (!G || G.over) return;
  drawBoard();
  if (G.chess.turn() !== G.color) botTurn();
}
function say(t, kind = '') { const el = $('match-say'); el.textContent = t; el.dataset.kind = kind; }
function broken(text) { say(text, 'bad'); $('match-actions').replaceChildren(btn('Try again', () => { const g = snapshot(); G = null; open(g); }, 'primary'), btn('Back', leave)); }

/** What Stockfish gives the side that plays this move, 0 to 100. Only the strong bots ask. */
async function look(fen, uci) {
  try {
    const c = new Chess(fen), side = c.turn(); c.move({ from: uci.slice(0, 2), to: uci.slice(2, 4), promotion: uci[4] || undefined });
    if (c.isCheckmate()) return 100; if (c.isDraw()) return 50;
    const r = await evalPosition(c.fen(), [], c.fen(), 'balanced', { multipv: 1, spec: { depth: 9, movetime: 250 }, useCache: false });
    return r.lines[0] ? winPctFor(r.lines[0].ev, side) : null;
  } catch { return null; }
}
async function botTurn() {
  const g = G, job = ++g.job, t0 = performance.now(), side = g.chess.turn(); if (g.thinking) return;
  g.thinking = true; $('match-top').classList.add('thinking');
  let m = null;
  try { m = await botMove(g.elo, copyOf(g), { look }); } catch { if (G === g && job === g.job) { g.thinking = false; pause(); broken('The bot stopped answering.'); } return; }
  if (G !== g || g.over || job !== g.job) { g.thinking = false; return; }
  const last = g.moves[g.moves.length - 1], back = last && m && last.slice(2, 4) === m.uci.slice(2, 4);
  const wait = thinkTime({ elo: g.elo, ply: g.moves.length, options: m ? m.options : 1, forced: back, left: g.left ? clockNow(side) : null, inc: incOf(g) }) * 1000 - (performance.now() - t0);
  if (wait > 0) await new Promise((r) => setTimeout(r, wait));
  g.thinking = false;
  if (G !== g || g.over || job !== g.job || !m) return;
  if (m.score != null) g.score = m.score;
  $('match-top').classList.remove('thinking');
  put(m.uci);
}
/** A copy to think on, so that the board's own game is never touched while the bot looks ahead. */
function copyOf(g) { const c = new Chess(); for (const u of g.moves) c.move({ from: u.slice(0, 2), to: u.slice(2, 4), promotion: u[4] || undefined }); return c; }
const incOf = (g) => (CLOCKS.find((c) => c.id === g.clock) || CLOCKS[0]).inc;

async function onMove(from, to, promotion) {
  if (!mine()) return;
  const g = G, n = g.moves.length; let p = promotion;
  if (p) { p = await askPiece(g.color, to); if (G !== g || g.over || g.moves.length !== n) return; if (!p) { drawBoard(true); return; } }
  say(''); put(from + to + (p || ''));
}
/** Which piece should the pawn become? */
function askPiece(color, sq) {
  return new Promise((ok) => {
    const at = board.gridOf(sq), done = (v) => { box.remove(); ok(v); }, box = h('div', { class: 'promo', on: { click: (e) => { if (e.target === box) done(null); } } });
    const col = h('div', { class: 'promo-col', style: { left: `${at.x * 12.5}%` } });
    for (const [t, name] of [['q', 'Queen'], ['n', 'Knight'], ['r', 'Rook'], ['b', 'Bishop']]) col.append(h('button', { attrs: { type: 'button', 'aria-label': name, 'data-piece': t }, on: { click: () => done(t) } }, h('img', { attrs: { src: `pieces/${color}${t.toUpperCase()}.svg?s=2`, alt: '' } })));
    box.addEventListener('pointerdown', (e) => e.stopPropagation()); box.append(col); board.el.append(box);
  });
}

function put(uci) {
  const g = G, side = g.chess.turn(); let mv;
  if (!settle(side)) return; // the flag fell at the last moment
  try { mv = g.chess.move({ from: uci.slice(0, 2), to: uci.slice(2, 4), promotion: uci[4] || undefined }); } catch { drawBoard(true); return; }
  if (g.left) { g.left[side] += incOf(g); g.times.push(Math.round(g.left[side] * 10) / 10); g.mark = performance.now(); }
  g.moves.push(uciOf(mv));
  g.last = { from: mv.from, to: mv.to };
  play(soundForMove(mv));
  const end = finished(g.chess);
  const c = g.chess, king = c.inCheck() ? c.findPiece({ type: 'k', color: c.turn() })[0] : null;
  board.fx.clear();
  drawBoard();
  board.fx.land(mv.to, mv.promotion || mv.piece); if (mv.promotion) board.fx.promote(mv.to);
  if (king) { if (c.isCheckmate()) { const by = c.attackers(king, other(c.turn())), sq = by.includes(mv.to) || !by.length ? mv.to : by[0]; board.fx.mate(king, { sq, type: c.get(sq).type }); } else board.fx.check(king); }
  drawMoves(); drawPlayers(); keep();
  if (end) { finish(end.result, end.how); return; }
  actions(); turn();
}
function finished(c) {
  if (c.isCheckmate()) return { result: other(c.turn()), how: 'by checkmate' };
  if (c.isStalemate()) return { result: 'draw', how: 'by stalemate' };
  if (c.isInsufficientMaterial()) return { result: 'draw', how: 'because neither side can give checkmate' };
  if (c.isThreefoldRepetition()) return { result: 'draw', how: 'by repetition' };
  if (c.isDrawByFiftyMoves()) return { result: 'draw', how: 'by the 50-move rule' };
  return null;
}

// ---------- the clock ----------
const clockNow = (side) => { if (!G.left) return null; const run = !G.over && G.mark != null && G.chess.turn() === side ? (performance.now() - G.mark) / 1000 : 0; return Math.max(0, G.left[side] - run); };
function settle(side) { if (!G.left || G.mark == null) return true; const t = clockNow(side); if (t <= 0) { flag(side); return false; } G.left[side] = t; G.mark = performance.now(); return true; }
/** The clocks start when White has made the first move, as over the board nobody loses time while sitting down. */
function startClock() { clearInterval(tick); if (!G.left) return; if (G.moves.length) G.mark = performance.now(); tick = setInterval(ticking, 100); ticking(); }
function pause() { clearInterval(tick); if (G && G.left && G.mark != null && !G.over) { G.left[G.chess.turn()] = clockNow(G.chess.turn()); G.mark = null; } }
function ticking() {
  if (!G || !G.left) { clearInterval(tick); return; }
  for (const s of ['w', 'b']) { const el = $(`match-clock-${s}`); if (!el) continue; const t = clockNow(s); el.textContent = clockText(t); el.classList.toggle('running', !G.over && G.mark != null && G.chess.turn() === s); el.classList.toggle('low', t < 20); }
  if (G.over || G.mark == null) return;
  const s = G.chess.turn(), t = clockNow(s);
  if (s === G.color && t < 20 && !G.warned) { G.warned = true; play('check'); }
  if (t <= 0) flag(s);
}
const clockText = (t) => (t < 20 ? (Math.floor(t * 10) / 10).toFixed(1) : `${Math.floor(Math.ceil(t) / 60)}:${String(Math.ceil(t) % 60).padStart(2, '0')}`);
function flag(side) { G.left[side] = 0; G.mark = null; const o = other(side); if (canMate(G.chess, o)) finish(o, 'on time'); else finish('draw', 'time ran out, but there was too little left to give checkmate'); }
/** Has this side enough to give checkmate at all? */
function canMate(c, side) { const p = c.board().flat().filter((x) => x && x.color === side && x.type !== 'k').map((x) => x.type); return p.some((t) => 'pqr'.includes(t)) || p.length > 1; }

// ---------- the end ----------
function finish(result, how) {
  const g = G; if (!g || g.over) return;
  if (g.left && g.mark != null) { g.left[g.chess.turn()] = clockNow(g.chess.turn()); g.mark = null; }
  g.over = { result, how }; g.job++; clearInterval(tick); if (g.left) ticking();
  $('match-top').classList.remove('thinking');
  const r = D.rec[g.elo] || (D.rec[g.elo] = { w: 0, d: 0, l: 0 }), first = result === g.color && !r.w; r[result === 'draw' ? 'd' : result === g.color ? 'w' : 'l']++;
  const kept = { id: `practice:${g.at}`, elo: g.elo, color: g.color, clock: g.clock, result, how, pgn: pgnOf(g), at: Date.now() };
  D.games = [kept, ...D.games.filter((x) => x.id !== kept.id)].slice(0, 30); D.open = null; save();
  drawBoard(); $('match-actions').replaceChildren();
  const b = botOf(g.elo), won = result === g.color, next = BOTS[BOTS.indexOf(b) + 1];
  const title = result === 'draw' ? 'A draw' : won ? 'You won' : `${b.name} won`;
  say(won ? `${b.name} gives you a nod.` : result === 'draw' ? 'An even fight.' : 'Look at where it turned, then try again.');
  const show = () => { if (G !== g) return; const box = $('match-end'); box.hidden = false; box.replaceChildren(h('h3', { text: title }), h('p', { text: `${how[0].toUpperCase()}${how.slice(1)}. ${first ? `First win against ${b.name}. ` : ''}Your score: ${recText(r)}.` }),
    h('div', { class: 'match-end-btns' }, g.moves.length > 1 ? btn('Review this game', () => review(kept), 'primary') : null, btn('Play again', () => begin(g.elo, g.clock, other(g.color))), won && next ? btn(`Next: ${next.name} (${next.elo})`, () => { D.pick = next.elo; save(); begin(next.elo, g.clock, D.color); }) : null, btn('All opponents', leave)));
    box.scrollIntoView({ block: 'nearest', behavior: 'smooth' }); };
  if (how === 'by checkmate') { board.fx.info = () => ({ lines: [won ? `You beat ${b.name} (${b.elo}).` : `${b.name} (${b.elo}) won this one.`], next: 'Go on' }); board.fx.busy.then(show, show); } else show();
}
function pgnOf(g) {
  const c = new Chess(), b = botOf(g.elo), bot = `${b.name} (bot)`, my = api.user() || 'You', mr = api.myRating(), d = new Date(g.at), w = g.color === 'w';
  const tags = { Event: 'Practice game', Site: 'Practice', Date: `${d.getFullYear()}.${String(d.getMonth() + 1).padStart(2, '0')}.${String(d.getDate()).padStart(2, '0')}`, White: w ? my : bot, Black: w ? bot : my, Result: g.over.result === 'draw' ? '1/2-1/2' : g.over.result === 'w' ? '1-0' : '0-1', WhiteElo: w ? mr : b.elo, BlackElo: w ? b.elo : mr, TimeControl: (CLOCKS.find((x) => x.id === g.clock) || CLOCKS[0]).tc };
  let s = Object.entries(tags).filter(([, v]) => v).map(([k, v]) => `[${k} "${String(v).replace(/["\\]/g, '')}"]`).join('\n') + '\n\n';
  g.moves.forEach((u, i) => { const m = c.move({ from: u.slice(0, 2), to: u.slice(2, 4), promotion: u[4] || undefined }), t = g.times[i]; s += `${i % 2 ? `${(i + 1) / 2}...` : `${i / 2 + 1}.`} ${m.san} ${t != null ? `{[%clk ${Math.floor(t / 3600)}:${String(Math.floor(t / 60) % 60).padStart(2, '0')}:${(t % 60).toFixed(1).padStart(4, '0')}]} ` : ''}`; });
  return s + tags.Result;
}
function review(k) {
  const b = botOf(k.elo), w = k.color === 'w', bot = { name: b.name, rating: b.elo, result: '' }, me = { name: api.user() || 'You', rating: api.myRating() || null, result: '' };
  api.openGame({ id: k.id, pgn: k.pgn, supported: true, rules: 'chess', url: null, endTime: Math.round(k.at / 1000), white: w ? me : bot, black: w ? bot : me, me: k.color, outcome: k.result, how: k.how });
}

// ---------- leaving and coming back ----------
function snapshot() { return { elo: G.elo, clock: G.clock, color: G.color, moves: G.moves.slice(), times: G.times.slice(), left: G.left ? { w: clockNow('w'), b: clockNow('b') } : null, at: G.at }; }
function keep() { if (!G || G.over || !G.moves.length) return; D.open = snapshot(); save(); }
/** The board is left: a game that isn't over waits on the Practice tab, its clock stops. */
export function leaveMatch() { if (!G) return; keep(); clearInterval(tick); board?.fx.clear(); G.job++; G = null; }
function leave() { leaveMatch(); api.show('practice'); }

// ---------- drawing ----------
const btn = (text, on, cls = '') => h('button', { class: `btn ${cls}`, attrs: { type: 'button' }, text, on: { click: () => { unlockAudio(); on(); } } });
function drawBoard(force = false) {
  if (!G) return; const c = G.chess, check = c.inCheck() ? c.findPiece({ type: 'k', color: c.turn() })[0] : null;
  if (force) board._placeAll(true);
  board.set({ fen: c.fen(), lastMove: G.last || null, check, movable: mine() });
}
function taken(side) {
  const n = { p: 8, n: 2, b: 2, r: 2, q: 1 }, left = { w: { p: 0, n: 0, b: 0, r: 0, q: 0, k: 0 }, b: { p: 0, n: 0, b: 0, r: 0, q: 0, k: 0 } };
  for (const p of G.chess.board().flat()) if (p) left[p.color][p.type]++;
  const pts = (s) => Object.entries(left[s]).reduce((a, [t, k]) => a + k * PIECE_VALUES[t], 0), o = other(side), out = h('span', { class: 'match-taken' });
  for (const t of ['p', 'n', 'b', 'r', 'q']) for (let i = left[o][t]; i < n[t]; i++) out.append(h('img', { attrs: { src: `pieces/${o}${t.toUpperCase()}.svg?s=2`, alt: '' } }));
  const up = pts(side) - pts(o); if (up > 0) out.append(h('b', { text: `+${up}` })); return out;
}
function drawPlayers() {
  const b = botOf(G.elo), row = (el, pic, name, rating, side) => el.replaceChildren(pic, h('div', { class: 'match-who' }, h('strong', { text: name }), rating ? h('span', { text: ` ${rating}` }) : null, taken(side)), G.left ? h('span', { class: 'match-clock', attrs: { id: `match-clock-${side}`, role: 'timer' }, text: clockText(clockNow(side)) }) : null);
  row($('match-top'), face(b, 'small'), b.name, b.elo, other(G.color));
  row($('match-bottom'), h('span', { class: 'bot-face small me' }, icon('user')), api.user() || 'You', api.myRating(), G.color);
}
function drawMoves() {
  const san = G.chess.history(), box = $('match-moves'); box.replaceChildren();
  san.forEach((s, i) => { if (i % 2 === 0) box.append(h('span', { class: 'mn', text: `${i / 2 + 1}.` })); box.append(h('span', { class: i === san.length - 1 ? 'now' : '', text: s })); });
  box.scrollLeft = box.scrollWidth;
}
function actions() {
  const free = !G.left;
  $('match-actions').replaceChildren(...[free ? btn('Hint', hint) : null, free ? btn('Take back', takeBack) : null, btn('Offer draw', offerDraw), btn('Resign', askResign)].filter(Boolean));
}
function askResign() {
  if (!G || G.over) return; if (G.moves.length < 2) { G.over = {}; G = null; clearInterval(tick); D.open = null; save(); api.show('practice'); return; }
  say('Give up this game?'); $('match-actions').replaceChildren(btn('Yes, resign', () => { if (G && !G.over) finish(other(G.color), 'you resigned'); }, 'danger'), btn('Keep playing', () => { say(''); actions(); }));
}
async function offerDraw() {
  const g = G, b = botOf(g.elo); if (!mine()) { say('Offer it when it is your move.'); return; }
  if (g.moves.length < 30) { say(`${b.name}: “Too early for that. Play.”`); return; }
  if (g.asked != null && g.moves.length - g.asked < 10) { say(`${b.name}: “I already answered.”`); return; }
  g.asked = g.moves.length;
  try { const r = await readPosition(g.chess.fen(), [], g.elo, g.elo); if (G !== g || g.over) return; if (1 - r.score <= 0.52) finish('draw', 'by agreement'); else say(`${b.name}: “No. I like my position.”`); } catch { say('No answer. Play on.'); }
}
function takeBack() {
  if (!mine() || G.moves.length < 2) return;
  for (let i = 0; i < 2; i++) { G.chess.undo(); G.moves.pop(); }
  const l = G.moves[G.moves.length - 1]; G.last = l ? { from: l.slice(0, 2), to: l.slice(2, 4) } : null;
  say('Taken back. Your move.'); board.fx.clear(); drawBoard(); drawMoves(); drawPlayers(); if (G.moves.length) keep(); else { D.open = null; save(); }
}
async function hint() {
  if (!mine()) return; const g = G, n = g.moves.length; say('Looking…');
  try {
    const r = await evalPosition(g.chess.fen(), [], g.chess.fen(), 'balanced', { multipv: 1, spec: { depth: 14, movetime: 1500 } }), u = r.lines[0] && r.lines[0].pv[0];
    if (G !== g || g.moves.length !== n || !u) return;
    board.setArrows([{ from: u.slice(0, 2), to: u.slice(2, 4), color: 'best' }]);
    say(`Stockfish would play ${plainMove(new Chess(g.chess.fen()).move({ from: u.slice(0, 2), to: u.slice(2, 4), promotion: u[4] || undefined }).san)}.`);
  } catch { if (G === g) say('No hint this time.'); }
}

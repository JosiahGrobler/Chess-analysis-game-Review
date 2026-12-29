// Gives a practice bot its next move: opens the network in its worker, reads the opening book, asks Stockfish where a bot needs it.
import { epd } from './util.js';
import { boardTokens, moveChances, expected, trim, draw, bookMove } from './botbrain.js';
const V = '1'; // raise it when a file in data/bots or vendor/ort-lite changes
let worker = null, book = null, bookAsked = null, ready = false, n = 0, part = 0;
const waiting = new Map(), watchers = new Set();
export const botsReady = () => ready;
export const botsProgress = () => part;
export const onBotsProgress = (f) => { watchers.add(f); return () => watchers.delete(f); };
const tell = () => { for (const f of watchers) f(part, ready); };

function start() {
  if (worker) return worker;
  worker = new Worker(new URL(`js/bot-worker.js?v=${V}`, document.baseURI), { type: 'module' });
  worker.onmessage = ({ data: m }) => {
    if (m.type === 'progress') { part = m.part; tell(); return; }
    const w = waiting.get(m.id); if (!w) return; waiting.delete(m.id); clearTimeout(w.timer);
    if (m.type === 'error') w.bad(new Error(m.message)); else w.ok(m);
  };
  worker.onerror = () => fail(new Error('The bots could not start in this browser.'));
  return worker;
}
function fail(err) { const all = [...waiting.values()]; waiting.clear(); try { worker && worker.terminate(); } catch { /* gone already */ } worker = null; ready = false; for (const w of all) { clearTimeout(w.timer); w.bad(err); } }
function ask(msg, ms) {
  return new Promise((ok, bad) => { const id = ++n, timer = setTimeout(() => fail(new Error('The bot took too long to answer.')), ms); waiting.set(id, { ok, bad, timer }); start().postMessage({ ...msg, id }); });
}

/** The opening moves and what each bot likes to play. Without the file the network plays the openings itself. */
export function loadBook() {
  if (!bookAsked) bookAsked = fetch(`data/bots/book.json?v=${V}`).then((r) => { if (!r.ok) throw new Error('no book'); return r.json(); }).then((b) => (book = b)).catch(() => { bookAsked = null; return null; });
  return bookAsked;
}
export async function wakeBots() { await Promise.all([loadBook(), ready ? null : ask({ type: 'load' }, 240000)]); ready = true; part = 1; tell(); }

/** What the network makes of a position: chances for each legal move and the expected score of the side to move. */
export async function readPosition(fen, moves, self, oppo) {
  const r = await ask({ type: 'run', tokens: boardTokens(fen), self, oppo }, 60000);
  return { list: moves.length ? (temp) => moveChances(r.moves, moves, fen.split(' ')[1] === 'b', temp) : () => [], score: expected(r.value) };
}

/**
 * The bot's move. chess: the game so far (chess.js), look(fen, uci) -> what Stockfish gives the side that plays uci, 0 to 100, or null.
 * Resolves to { uci, score, options, from } (score: how the bot thinks it stands, 0 to 1, null while in its opening book).
 */
export async function botMove(elo, chess, { look = null, rnd = Math.random, plain = false } = {}) {
  const fen = chess.fen(), legal = chess.moves({ verbose: true }).map((m) => m.lan); if (!legal.length) return null;
  const b = await loadBook(), set = (b && b.brains && b.brains[elo]) || { maia: elo, temp: 1, floor: 0.02, guard: 0 };
  if (!plain) { const u = bookMove(b, elo, epd(fen), legal, rnd); if (u) return { uci: u, score: null, options: legal.length, from: 'book' }; }
  const r = await readPosition(fen, legal, set.maia, set.maia);
  let list = trim(r.list(set.temp), set.floor);
  // ahead, a person doesn't repeat the position into a draw
  if (list.length > 1 && r.score > 0.6) { const ok = list.filter((x) => !repeats(chess, x.uci)); if (ok.length) list = ok; }
  let x = draw(list, rnd);
  if (set.guard && look && list.length > 1 && rnd() < set.guard) x = await better(fen, list, x, look, set.slack || 8) || x;
  return { uci: x.uci, score: r.score, options: legal.length, from: 'net' };
}
const go = (c, u) => c.move({ from: u.slice(0, 2), to: u.slice(2, 4), promotion: u[4] || undefined });
function repeats(chess, u) { go(chess, u); const bad = chess.isThreefoldRepetition() || chess.isStalemate(); chess.undo(); return bad; }
/** The second look of a strong player: is the move I want to play a mistake next to the other moves I'd think of? */
async function better(fen, list, want, look, slack) {
  const few = [want, ...list.filter((x) => x !== want).slice(0, 3)], got = [];
  for (const x of few) { const w = await look(fen, x.uci); if (w == null) return null; got.push({ x, w }); }
  const top = Math.max(...got.map((g) => g.w)); return got[0].w >= top - slack ? want : draw(got.filter((g) => g.w >= top - slack / 2).map((g) => g.x));
}

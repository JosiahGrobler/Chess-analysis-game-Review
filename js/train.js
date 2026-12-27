// Training: free Lichess puzzles (CC0), a training plan from your own games, puzzle checking and stats.
import { Chess } from '../vendor/chess.js';

/** Lichess puzzle themes we ship, in plain words. */
export const THEME_INFO = {
  hangingPiece: { name: 'Free pieces', what: 'Spot a piece that nobody protects and take it.' },
  fork: { name: 'Forks', what: 'One piece attacks two things at once, so one of them falls.' },
  pin: { name: 'Pins', what: 'A piece can\'t move because something more valuable is behind it.' },
  skewer: { name: 'Skewers', what: 'Attack a big piece; when it moves, take the piece behind it.' },
  discoveredAttack: { name: 'Discovered attacks', what: 'Move one piece out of the way to uncover an attack by another.' },
  doubleCheck: { name: 'Double checks', what: 'Two pieces give check at once, so the king must move.' },
  mateIn1: { name: 'Checkmate in 1', what: 'Find the move that ends the game.' },
  mateIn2: { name: 'Checkmate in 2', what: 'Force checkmate in two moves.' },
  mateIn3: { name: 'Checkmate in 3', what: 'Force checkmate in three moves.' },
  backRankMate: { name: 'Back-rank mates', what: 'The king is stuck behind its own pawns on the back row.' },
  smotheredMate: { name: 'Smothered mates', what: 'A knight mates a king boxed in by its own pieces.' },
  trappedPiece: { name: 'Trapped pieces', what: 'Catch a piece that has no safe square left.' },
  defensiveMove: { name: 'Defending', what: 'Find the one move that stops your opponent\'s threat.' },
  deflection: { name: 'Deflection', what: 'Pull a defender away from the piece or square it guards.' },
  attraction: { name: 'Attraction', what: 'Lure a piece (often the king) onto a bad square.' },
  sacrifice: { name: 'Sacrifices', what: 'Give up material now to win more a few moves later.' },
  kingsideAttack: { name: 'King attacks', what: 'Break through to the castled king.' },
  attackingF2F7: { name: 'Attacking f2 / f7', what: 'Hit the weakest square next to the king in the opening.' },
  advancedPawn: { name: 'Passed pawns', what: 'Push a far-advanced pawn toward promotion.' },
  promotion: { name: 'Promotion', what: 'Turn a pawn into a queen (or something better for the moment).' },
  endgame: { name: 'Endgames', what: 'Few pieces left: technique, king activity and pawns.' },
  rookEndgame: { name: 'Rook endgames', what: 'The most common endgame: rooks and pawns.' },
  pawnEndgame: { name: 'Pawn endgames', what: 'Only kings and pawns: every tempo counts.' },
  opening: { name: 'Opening tactics', what: 'Tricks and traps in the first moves.' },
  middlegame: { name: 'Middlegame tactics', what: 'Tactics with lots of pieces still on the board.' },
  quietMove: { name: 'Quiet moves', what: 'The best move isn\'t a check or a capture.' },
  intermezzo: { name: 'In-between moves', what: 'Before the obvious recapture, play a stronger move first.' },
  capturingDefender: { name: 'Removing the defender', what: 'Take the piece that protects something, then win it.' },
  exposedKing: { name: 'Exposed kings', what: 'Punish a king with no shelter.' },
  zugzwang: { name: 'Zugzwang', what: 'Every move makes things worse for your opponent.' },
  crushing: { name: 'Winning combinations', what: 'Short forcing lines that win big.' },
  equality: { name: 'Saving the game', what: 'You\'re worse: find the move that holds.' },
  xRayAttack: { name: 'X-ray attacks', what: 'A piece attacks through another piece on the same line.' },
  clearance: { name: 'Clearance', what: 'Clear a square or line for another piece.' },
  interference: { name: 'Interference', what: 'Put a piece between an enemy piece and what it defends.' },
};

/**
 * Which puzzles train which of your mistakes. Each of your habit tags points to themes, with a weight:
 * the main skill first. "Defending" puzzles train seeing the opponent's threats.
 */
export const TAG_THEMES = {
  hung_piece: [['hangingPiece', 1], ['defensiveMove', 1], ['trappedPiece', 0.4]],
  lost_material: [['defensiveMove', 1], ['crushing', 0.45], ['intermezzo', 0.3]],
  lost_pawn: [['defensiveMove', 0.6], ['hangingPiece', 0.4]],
  allowed_fork: [['fork', 1], ['defensiveMove', 0.7]],
  allowed_pin: [['pin', 1], ['skewer', 0.7], ['xRayAttack', 0.3]],
  allowed_mate: [['mateIn2', 1], ['backRankMate', 0.8], ['defensiveMove', 0.7], ['mateIn1', 0.5]],
  allowed_threat: [['defensiveMove', 1], ['quietMove', 0.4]],
  king_weakened: [['kingsideAttack', 1], ['exposedKing', 0.7], ['defensiveMove', 0.5]],
  missed_mate: [['mateIn1', 1], ['mateIn2', 1], ['mateIn3', 0.6], ['backRankMate', 0.4]],
  missed_free_piece: [['hangingPiece', 1]],
  missed_fork: [['fork', 1], ['doubleCheck', 0.3]],
  missed_material: [['crushing', 1], ['discoveredAttack', 0.7], ['capturingDefender', 0.6], ['deflection', 0.5], ['trappedPiece', 0.4]],
  missed_pawn: [['hangingPiece', 0.5], ['capturingDefender', 0.4]],
  missed_attack: [['quietMove', 0.6], ['crushing', 0.4], ['discoveredAttack', 0.3]],
  missed_checks: [['kingsideAttack', 1], ['attraction', 0.5], ['exposedKing', 0.5]],
  missed_win: [['crushing', 1], ['advancedPawn', 0.5], ['promotion', 0.4]],
  stalemate: [['endgame', 1], ['pawnEndgame', 0.6]],
  pawn_damage: [['pawnEndgame', 0.6], ['endgame', 0.5]],
  time_trouble: [['mateIn1', 0.6], ['hangingPiece', 0.6], ['fork', 0.4]],
  early_queen: [['opening', 1], ['attackingF2F7', 0.5]],
  no_castle: [['exposedKing', 1], ['opening', 0.5]],
};

/**
 * How much each habit should count. Concrete tactical losses count fully; the softer tags (which the
 * review adds to explain many small slips) count less, so they don't crowd out real tactical habits.
 */
export const TAG_WEIGHT = { allowed_threat: 0.55, missed_attack: 0.3, pawn_damage: 0.3, missed_pawn: 0.45, lost_pawn: 0.7, no_castle: 0.6, early_queen: 0.6, time_trouble: 0.5, missed_win: 0.8 };

export const PHASE_THEMES = [[['opening', 1], ['attackingF2F7', 0.6]], [['middlegame', 0.6], ['crushing', 0.4]], [['endgame', 1], ['rookEndgame', 0.8], ['pawnEndgame', 0.7]]];

let INDEX = null;
const BANDS_CACHE = new Map();
const PACK = '?p=40'; // change with the puzzle files, so phones don't keep the old ones

export async function loadIndex(base = 'data/puzzles/') {
  if (INDEX) return INDEX;
  const r = await fetch(`${base}index.json${PACK}`);
  if (!r.ok) throw new Error('Could not load the puzzles. Check your connection and try again.');
  INDEX = await r.json();
  return INDEX;
}

export function bandFor(rating, bands) {
  let b = bands[0];
  for (const x of bands) if (rating >= x) b = x;
  return b;
}

/** Load the pack for a rating (plus the neighbouring pack, so there's always enough). */
export async function loadPuzzles(rating, base = 'data/puzzles/') {
  const idx = await loadIndex(base);
  const k = idx.bands.indexOf(bandFor(rating, idx.bands));
  const want = [idx.bands[k], idx.bands[k + 1]].filter((x) => x != null);
  const out = [];
  for (const b of want) out.push(...await loadBand(b, idx, base));
  return out;
}

/** file 'band' is what you're given to solve; 'old' keeps puzzles from earlier versions, only for playing them again. */
async function loadBand(b, idx, base, file = 'band') {
  const key = file + b;
  if (!BANDS_CACHE.has(key)) {
    const r = await fetch(`${base}${file}-${b}.json${PACK}`);
    if (!r.ok) throw new Error('Could not load the puzzles. Check your connection and try again.');
    const j = await r.json();
    BANDS_CACHE.set(key, j.rows.map((row) => toPuzzle(row, idx)));
  }
  return BANDS_CACHE.get(key);
}

/** Find puzzles again by id. refs: [{ id, rating }] → the puzzles in the same order, null when one is no longer shipped. */
export async function findPuzzles(refs, base = 'data/puzzles/') {
  const idx = await loadIndex(base);
  const out = [];
  for (const ref of refs) {
    let p = null;
    for (const file of ['band', 'old']) if (ref && !p) p = (await loadBand(bandFor(ref.rating, idx.bands), idx, base, file)).find((x) => x.id === ref.id) || null;
    out.push(p);
  }
  return out;
}

export function toPuzzle(row, idx) {
  const [id, fen, moves, rating, themeIdx, openIdx, flag] = row;
  return { id, fen, moves: moves.split(' '), rating, themes: themeIdx.map((i) => idx.themes[i]), opening: openIdx >= 0 ? idx.openings[openIdx] : null, obvious: flag === 1, deep: flag === 2 };
}

/** The training plan: which puzzle themes match your mistakes, and why, in plain words. */
export function buildPlan(report, { maxThemes = 5 } = {}) {
  const n = Math.max(1, report.games || 1);
  const tags = report.allTags || Object.fromEntries([...(report.patterns || []), ...(report.watch || [])].map((p) => [p.tag, { games: p.games, count: p.count }]));
  const score = new Map();
  const why = new Map();
  const parts = new Map();
  const add = (theme, s, reason) => {
    if (!THEME_INFO[theme] || s <= 0) return;
    // the strongest reason counts fully, extra reasons only a little: a theme shouldn't win just
    // because it is a side-skill of many habits
    const list0 = parts.get(theme) || [];
    list0.push(s);
    parts.set(theme, list0);
    const mx = Math.max(...list0), sum = list0.reduce((a, b) => a + b, 0);
    score.set(theme, mx + 0.25 * (sum - mx));
    const list = why.get(theme) || [];
    if (reason && !list.some((x) => x.tag === reason.tag)) list.push(reason);
    why.set(theme, list);
  };
  for (const [tag, t] of Object.entries(tags)) {
    const map = TAG_THEMES[tag];
    if (!map || !t || !t.games) continue;
    const share = t.games / n; // how often it shows up in your games
    const tw = TAG_WEIGHT[tag] != null ? TAG_WEIGHT[tag] : 1;
    for (const [theme, w] of map) add(theme, share * w * tw * (1 + Math.min(1, t.count / n)), { tag, games: t.games, count: t.count, weight: w * tw });
  }
  // the weakest part of the game gets its own puzzles
  if (report.phases && report.weakestPhase != null) {
    const accs = report.phases.map((p) => p.accuracy).filter((a) => a != null);
    const avg = accs.reduce((a, b) => a + b, 0) / (accs.length || 1);
    const ph = report.phases[report.weakestPhase];
    const gap = ph && ph.accuracy != null ? avg - ph.accuracy : 0;
    if (gap >= 3) for (const [theme, w] of PHASE_THEMES[report.weakestPhase]) add(theme, (gap / 40) * w, { phase: report.weakestPhase, accuracy: ph.accuracy, gap, weight: w });
  }
  const ranked = [...score.entries()].sort((a, b) => b[1] - a[1]).slice(0, maxThemes);
  return ranked.map(([theme, s]) => ({ theme, score: Math.round(s * 100) / 100, ...THEME_INFO[theme], reasons: (why.get(theme) || []).sort((a, b) => (b.games || 0) * (b.weight || 0) - (a.games || 0) * (a.weight || 0)) }));
}

/** Your real habits, most important first: how often, weighted so soft tags don't crowd out real tactics. */
export function topHabits(report, infos) {
  const n = Math.max(1, report.games || 1);
  const tags = report.allTags || {};
  return Object.entries(tags)
    .filter(([tag, t]) => infos[tag] && t.games >= Math.max(2, Math.round(n / 10)))
    .map(([tag, t]) => ({ tag, games: t.games, count: t.count, score: (t.games / n) * (TAG_WEIGHT[tag] != null ? TAG_WEIGHT[tag] : 1), ...infos[tag] }))
    .sort((a, b) => b.score - a.score);
}

/**
 * Pick puzzles for a theme near a rating, the ones you haven't solved first. Easy ones (p.obvious: a mate in one,
 * a free piece) are only used when you ask for a theme that has too few others.
 */
export function pickPuzzles(all, { theme = null, themes = null, phase = null, opening = null, rating = 1200, n = 10, done = {}, spread = 150, random = false } = {}) {
  const fit = all.filter((p) => (!theme || p.themes.includes(theme)) && (!themes || themes.some((t) => p.themes.includes(t)))
    && (!phase || p.themes.includes(phase)) && (!opening || p.opening === opening));
  const fresh = fit.filter((p) => !(p.id in done));
  const close = (list) => list.filter((p) => Math.abs(p.rating - rating) <= spread);
  const real = fresh.filter((p) => !p.obvious);
  const pool = close(real).length >= n ? real : fresh.length >= n ? fresh : fit;
  const near = close(pool);
  const use = near.length >= n ? near : pool.slice().sort((a, b) => Math.abs(a.rating - rating) - Math.abs(b.rating - rating)).slice(0, Math.max(n * 3, 30));
  // shuffle in a stable way per day, so a session feels fresh but a reload doesn't reshuffle mid-set
  const seed = Math.floor(Date.now() / 864e5);
  const keyed = use.map((p) => ({ p, k: random ? Math.random() : hash(p.id + seed) }));
  keyed.sort((a, b) => a.k - b.k);
  return keyed.slice(0, n).map((x) => x.p).sort((a, b) => a.rating - b.rating);
}

// ---------- the puzzles that wait for you ----------
/**
 * Every place on the road has its puzzle: once a puzzle is given out it stays there, with the wrong moves you made,
 * until you solve it, skip it or see the answer. stats.waiting = { set name: [{ id, rating, m: wrong moves so far }] }.
 */
export function waitingFor(stats, name) { return ((stats.waiting || {})[name] || []).slice(); }
export function keepWaiting(stats, name, list) {
  const w = stats.waiting = stats.waiting || {};
  delete w[name]; // the newest set goes last
  if (list.length) w[name] = list;
  for (const k of Object.keys(w).slice(0, -12)) if (k !== name && k !== ROAD_SET) delete w[k];
}
export const ROAD_SET = 'Random puzzles';

export function hash(s) { let x = 2166136261; for (let i = 0; i < s.length; i++) { x ^= s.charCodeAt(i); x = Math.imul(x, 16777619); } return x >>> 0; }

/**
 * A puzzle in play. Lichess puzzles start one move early: the first move is the opponent's,
 * then you find the rest. Any move that gives checkmate is accepted as well.
 */
export class PuzzleRun {
  constructor(p) {
    this.p = p;
    this.chess = new Chess(p.fen);
    this.step = 0; // index into p.moves of the next move
    this.mistakes = 0;
    this.hints = 0;
    this.done = false;
    this.playOpponent(); // the setup move
    this.color = this.chess.turn();
  }

  get fen() { return this.chess.fen(); }

  playOpponent() {
    const u = this.p.moves[this.step];
    if (!u) { this.done = true; return null; }
    const mv = this.chess.move({ from: u.slice(0, 2), to: u.slice(2, 4), promotion: u[4] || undefined });
    this.step++;
    if (this.step >= this.p.moves.length) this.done = true;
    return mv;
  }

  /** The move we want next, as UCI. */
  get expected() { return this.p.moves[this.step] || null; }

  /** Try a move. Returns { ok, mate, move, reply } and advances the puzzle on success. */
  tryMove(from, to, promotion) {
    if (this.done) return { ok: false };
    const exp = this.expected;
    const test = new Chess(this.fen);
    let mv;
    try { mv = test.move({ from, to, promotion: promotion || undefined }); } catch { return { ok: false, illegal: true }; }
    const uci = mv.from + mv.to + (mv.promotion || '');
    const mate = test.isCheckmate();
    const ok = uci === exp || (exp && uci.slice(0, 4) === exp.slice(0, 4) && !exp[4] && !mv.promotion) || mate;
    if (!ok) { this.mistakes++; return { ok: false, move: mv }; }
    this.chess.move({ from: mv.from, to: mv.to, promotion: mv.promotion });
    this.step++;
    if (mate || this.step >= this.p.moves.length) { this.done = true; return { ok: true, mate, move: mv, solved: true }; }
    const reply = this.playOpponent();
    return { ok: true, move: mv, reply, solved: this.done };
  }

  /** Hints, step by step: 1 = which piece, 2 = the move itself. */
  hint(level) {
    this.hints = Math.max(this.hints, level);
    const u = this.expected;
    if (!u) return null;
    const pc = this.chess.get(u.slice(0, 2));
    return { from: u.slice(0, 2), to: u.slice(2, 4), piece: pc ? pc.type : null, level };
  }
}

// ---------- your puzzle stats (kept on the phone) ----------
const STATS_KEY = 'jcr.puzzles';
export function loadStats(start = 1200) {
  try { const s = JSON.parse(localStorage.getItem(STATS_KEY)); if (s && s.rating) return s; } catch { /* ignore */ }
  return { rating: start, games: 0, done: {}, byTheme: {}, streak: 0, best: 0, history: [] };
}
export function saveStats(s) { try { localStorage.setItem(STATS_KEY, JSON.stringify(s)); } catch { /* ignore */ } }

/** Record a result: solved clean (no mistakes, no move shown) counts as a win for your puzzle rating. */
export function recordResult(stats, puzzle, { solved, mistakes = 0, hints = 0 }) {
  const clean = solved && mistakes === 0 && hints === 0;
  const score = clean ? 1 : solved && hints < 2 ? 0.5 : 0;
  const exp = 1 / (1 + 10 ** ((puzzle.rating - stats.rating) / 400));
  const k = stats.games < 20 ? 40 : 20;
  const before = stats.rating;
  stats.rating = Math.round(Math.max(400, Math.min(3000, stats.rating + k * (score - exp))));
  stats.games++;
  stats.done[puzzle.id] = clean ? 1 : 0;
  for (const th of puzzle.themes) {
    const t = stats.byTheme[th] || { ok: 0, n: 0 };
    t.n++; if (clean) t.ok++;
    stats.byTheme[th] = t;
  }
  stats.streak = clean ? stats.streak + 1 : 0;
  stats.best = Math.max(stats.best || 0, stats.streak);
  stats.history = (stats.history || []).concat([{ id: puzzle.id, r: puzzle.rating, s: score, t: Date.now() }]).slice(-300);
  return { change: stats.rating - before, clean };
}

/** Themes you get wrong most (at least 4 tries), for the coach. */
export function weakThemes(stats, min = 4) {
  return Object.entries(stats.byTheme || {}).filter(([, t]) => t.n >= min).map(([th, t]) => ({ theme: th, rate: t.ok / t.n, n: t.n })).sort((a, b) => a.rate - b.rate);
}

// ---------- playing against Stockfish like your opponent would ----------
/**
 * Choose the engine's move from its top lines so it plays roughly at a given rating: a strong player
 * almost always picks the best move; a weaker one sometimes picks the 2nd or 3rd. Never a move that
 * throws away more than the rating allows. lines: [{ uci, win }] for the side to move, best first.
 */
export function chooseHumanMove(lines, rating = 1300, rnd = Math.random, style = null) {
  if (!lines.length) return null;
  const bestWin = lines[0].win;
  const maxDrop = rating >= 2200 ? 2 : rating >= 1800 ? 5 : rating >= 1400 ? 9 : rating >= 1000 ? 14 : 20;
  const temp = rating >= 2200 ? 1 : rating >= 1800 ? 2.2 : rating >= 1400 ? 3.5 : rating >= 1000 ? 5 : 7;
  const ok = lines.filter((l) => bestWin - l.win <= maxDrop);
  // style: an attacking opponent prefers checks and captures, a solid one prefers quiet moves (among moves of similar strength)
  const lean = (l) => {
    if (!style) return 1;
    const sharp = l.check || l.capture;
    return style.aggression >= 0.6 ? (sharp ? 2 : 1) : style.aggression <= 0.35 ? (sharp ? 0.6 : 1) : 1;
  };
  const weights = ok.map((l) => Math.exp(-(bestWin - l.win) / temp) * lean(l));
  const sum = weights.reduce((a, b) => a + b, 0);
  let r = rnd() * sum;
  for (let i = 0; i < ok.length; i++) { r -= weights[i]; if (r <= 0) return ok[i].uci; }
  return ok[0].uci;
}

/** Where to start "replay this loss": the position before your first serious mistake. */
export function replayStart(game, review, color) {
  for (let i = 0; i < review.moves.length; i++) {
    const m = review.moves[i];
    if (game.plies[i].color !== color) continue;
    if (['blunder', 'mistake', 'miss'].includes(m.cls)) return i;
  }
  return -1;
}

/**
 * How an opponent played in a game: share of checks and captures, early queen moves, pawn pushes.
 * aggression 0..1 (about 0.45 is normal). Returns plain words too.
 */
export function opponentStyle(startFen, ucis, oppColor) {
  const c = new Chess(startFen);
  let n = 0, sharp = 0, checks = 0, caps = 0, queenEarly = 0;
  ucis.forEach((u, i) => {
    let mv;
    try { mv = c.move({ from: u.slice(0, 2), to: u.slice(2, 4), promotion: u[4] || undefined }); } catch { return; }
    if (mv.color !== oppColor) return;
    n++;
    if (/[+#]/.test(mv.san)) checks++;
    if (mv.captured) caps++;
    if (/[+#]/.test(mv.san) || mv.captured) sharp++;
    if (mv.piece === 'q' && i < 20) queenEarly++;
  });
  const share = n ? sharp / n : 0;
  // most club games have checks or captures on roughly a quarter to a third of moves
  const aggression = Math.max(0, Math.min(1, 0.45 + (share - 0.25) * 2 + (queenEarly >= 2 ? 0.15 : 0)));
  const words = aggression >= 0.6 ? 'likes to attack: lots of checks and captures' : aggression <= 0.35 ? 'plays it safe and quiet' : 'plays a normal, balanced game';
  return { aggression: Math.round(aggression * 100) / 100, words, checks, captures: caps, moves: n, queenEarly };
}

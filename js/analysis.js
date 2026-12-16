// The game review pipeline: evaluate every position once, then grade every move.
// Each position is analysed ONCE: the "after" of move N is the "before" of move N+1.
import { Chess } from '../vendor/chess.js';
import { engine } from './engine.js';
import * as db from './db.js';
import { epd, CancelledError, PIECE_VALUES } from './util.js';
import { toWhiteEval, winPctWhite, winPctFor, classifyMove, gameAccuracy, estimateRating, phaseGrade, mean } from './winmath.js';
import { inBook, nameAt, loadBook } from './openings.js';
import { isSacrifice, isSimpleCapture } from './tactics.js';
import { humanize } from './human.js';
import { moveTags, gameTags } from './motifs.js';
import { worryCaptures, lineMaterial } from './why.js';

export const ANALYSIS_VERSION = 10;

export const LEVELS = {
  quick: { depth: 11, movetime: 600, label: 'Quick' },
  balanced: { depth: 14, movetime: 1500, label: 'Normal' },
  deep: { depth: 18, movetime: 4000, label: 'Deep' },
};

/** Second, deeper look at the moves that matter (errors, great/brilliant candidates, close calls). */
// Pass 3: every move still graded as an error is checked again, deeper, before it gets its label.
export const VERIFY = {
  quick: { depth: 18, movetime: 2500, maxMoves: 8 },
  balanced: { depth: 20, movetime: 3500, maxMoves: 10 },
  deep: { depth: 22, movetime: 6000, maxMoves: 20 },
};
// Pass 4: the obvious worry about the better move ("but then they take my bishop?") is checked too.
const WORRY = { depth: 16, movetime: 1500 };
const ERRORS = ['inaccuracy', 'mistake', 'blunder', 'miss'];

export const RECHECK = {
  quick: { depth: 15, movetime: 1000, maxPositions: 14 },
  balanced: { depth: 18, movetime: 2000, maxPositions: 24 },
  deep: { depth: 21, movetime: 5000, maxPositions: 40 },
};

/** How the game ended on the board (only for the final position). */
export function terminalState(chess) {
  if (chess.isCheckmate()) return 'checkmate';
  if (chess.isStalemate() || chess.isInsufficientMaterial() || chess.isThreefoldRepetition() || chess.isDrawByFiftyMoves()) return 'draw';
  return null;
}

/** Evaluate one position (from cache when possible). Evals come back in White's view. */
export async function evalPosition(startFen, uciMoves, fen, level, { useCache = true, multipv = 2, onInfo, spec } = {}) {
  const L = spec || LEVELS[level] || LEVELS.balanced;
  const key = `${epd(fen)}|${spec ? 'd' + spec.depth + 't' + spec.movetime : level}|${multipv}`;
  if (useCache) {
    const hit = await db.get('evals', key);
    if (hit && hit.lines && hit.lines.length) return hit;
  }
  const side = fen.split(' ')[1];
  const raw = await engine.analyse(startFen, uciMoves, { depth: L.depth, movetime: L.movetime, multipv, onInfo });
  const lines = raw.lines.slice(0, multipv).map((l) => ({ ev: toWhiteEval(l, side), pv: l.pv.slice(0, 10), depth: l.depth }));
  const res = { lines, depth: raw.depth };
  if (useCache && lines.length) db.put('evals', key, res);
  return res;
}

function minorMajorCount(chess) {
  let n = 0;
  for (const row of chess.board()) for (const p of row) if (p && 'nbrq'.includes(p.type)) n++;
  return n;
}

function backRankSparse(chess) {
  const b = chess.board();
  const count = (rowIdx, color) => b[rowIdx].filter((p) => p && p.color === color).length;
  return count(7, 'w') < 4 || count(0, 'b') < 4;
}

/**
 * Review a parsed game. game = { id, startFen, plies, white, black }.
 * onProgress(done, total, partialResult). isCancelled() → stop early.
 */
/**
 * only: 'w' | 'b' | null. With a colour, only that player's moves are graded in depth
 * (the opponent's positions still get one quick look, because judging your move needs them).
 */
export async function analyseGame(game, { level = 'balanced', onProgress, isCancelled = () => false, only = null, thorough = true } = {}) {
  await loadBook();
  const { startFen, plies } = game;
  const n = plies.length;
  const fens = [startFen, ...plies.map((p) => p.after)];
  const uciAll = plies.map((p) => p.uci);

  // Final position: is it checkmate / a draw on the board? Never send those to the engine.
  const finalChess = new Chess(startFen);
  for (const p of plies) finalChess.move({ from: p.from, to: p.to, promotion: p.promotion || undefined });
  const finalTerminal = terminalState(finalChess);

  const evals = new Array(n + 1);
  const seen = new Map();
  for (let i = 0; i <= n; i++) {
    if (isCancelled()) throw new CancelledError();
    const fen = fens[i];
    const k = epd(fen);
    const repeated = seen.has(k);
    seen.set(k, (seen.get(k) || 0) + 1);
    if (i === n && finalTerminal) {
      const stm = fen.split(' ')[1];
      evals[i] = finalTerminal === 'checkmate'
        ? { lines: [], ev: { mate: 0, mateSign: stm === 'w' ? -1 : 1 }, terminal: 'checkmate' }
        : { lines: [], ev: { cp: 0 }, terminal: 'draw' };
    } else {
      // Repeated positions are not cached: the engine's answer there depends on the move history.
      // Positions where the opponent is to move only need the score, not a second-best line.
      const stm = fen.split(' ')[1];
      const r = await evalPosition(startFen, uciAll.slice(0, i), fen, level, { useCache: !repeated, multipv: only && stm !== only ? 1 : 2 });
      if (!r.lines.length) {
        evals[i] = { lines: [], ev: { cp: 0 }, terminal: null };
      } else {
        evals[i] = { lines: r.lines, ev: r.lines[0].ev, terminal: null };
      }
    }
    if (onProgress) onProgress(i + 1, n + 1, { evals, stage: 1 });
  }

  // Pass 2: look again, deeper, at every move whose grade could change.
  const first = buildReview(game, evals, finalTerminal, level, only);
  const R = RECHECK[level] || RECHECK.balanced;
  const prio = { blunder: 6, miss: 6, mistake: 5, brilliant: 4, great: 4, inaccuracy: 4, good: 3, best: 2 };
  const cands = [];
  first.moves.forEach((m, i) => {
    if (only && plies[i].color !== only) return; // the opponent's moves are not graded in depth
    let p = prio[m.cls] || 0;
    if (!p) return;
    if (m.cls === 'best' && !(m.bestWin - m.afterWin > 3 || (m.secondWin != null && m.bestWin - m.secondWin > 10))) return;
    cands.push({ i, p: p + Math.min(1, Math.abs(m.bestWin - m.afterWin) / 50) });
  });
  cands.sort((a, b) => b.p - a.p);
  const positions = [];
  for (const c of cands) {
    for (const idx of [c.i, c.i + 1]) {
      if (positions.includes(idx) || evals[idx].terminal) continue;
      if (positions.length >= R.maxPositions) break;
      positions.push(idx);
    }
    if (positions.length >= R.maxPositions) break;
  }
  positions.sort((a, b) => a - b);
  const total = n + 1 + positions.length;
  for (let k = 0; k < positions.length; k++) {
    if (isCancelled()) throw new CancelledError();
    const idx = positions[k];
    const fen = fens[idx];
    const repeated = (seen.get(epd(fen)) || 0) > 1;
    const r = await evalPosition(startFen, uciAll.slice(0, idx), fen, level, { useCache: !repeated, multipv: 3, spec: R });
    if (r.lines.length) evals[idx] = { lines: r.lines, ev: r.lines[0].ev, terminal: null, deep: true };
    if (onProgress) onProgress(n + 1 + k + 1, total, { evals, stage: 2 });
  }
  let review = buildReview(game, evals, finalTerminal, level, only);
  // The multi-game weakness report skips passes 3 and 4 (they cost seconds per mistake);
  // a game opened on its own is finished properly the first time it is looked at.
  if (!thorough) { review.thorough = false; review.rechecked = positions.length; return review; }

  // Pass 3: verify every error at a deeper level, so labels and "better moves" are right.
  const VF = VERIFY[level] || VERIFY.balanced;
  const sev = { blunder: 4, miss: 4, mistake: 3, inaccuracy: 2 };
  const errs = review.moves.map((m, i) => ({ m, i }))
    .filter(({ m, i }) => (!only || plies[i].color === only) && (ERRORS.includes(m.cls) || ERRORS.includes(m.engineCls)))
    .sort((a, b) => (sev[b.m.cls] || 1) - (sev[a.m.cls] || 1)).slice(0, VF.maxMoves);
  const vpos = [];
  for (const { i } of errs) for (const idx of [i, i + 1]) if (!vpos.includes(idx) && !evals[idx].terminal) vpos.push(idx);
  vpos.sort((a, b) => a - b);
  const total3 = total + vpos.length + errs.length;
  for (let k = 0; k < vpos.length; k++) {
    if (isCancelled()) throw new CancelledError();
    const idx = vpos[k];
    const fen = fens[idx];
    const repeated = (seen.get(epd(fen)) || 0) > 1;
    const stm = fen.split(' ')[1];
    const r = await evalPosition(startFen, uciAll.slice(0, idx), fen, level, { useCache: !repeated, multipv: only && stm !== only ? 1 : 3, spec: VF });
    if (r.lines.length) evals[idx] = { lines: r.lines, ev: r.lines[0].ev, terminal: null, deep: true, verified: true };
    if (onProgress) onProgress(total + k + 1, total3, { evals, stage: 3 });
  }
  if (vpos.length) review = buildReview(game, evals, finalTerminal, level, only);

  // Pass 4: answer the obvious worry about the better move with a real engine line.
  let done4 = 0;
  for (let i = 0; i < n; i++) {
    const m = review.moves[i];
    if (!ERRORS.includes(m.cls) || !m.bestUci || m.bestUci === plies[i].uci) continue;
    if (only && plies[i].color !== only) continue;
    if (done4 >= VF.maxMoves) break;
    if (isCancelled()) throw new CancelledError();
    const color = plies[i].color;
    const scary = worryCaptures(plies[i].before, m.bestUci, color)[0];
    if (!scary) continue;
    // the engine's own line already answers it when the capture is its main line
    const c = new Chess(plies[i].before);
    try { c.move({ from: m.bestUci.slice(0, 2), to: m.bestUci.slice(2, 4), promotion: m.bestUci[4] || undefined }); c.move({ from: scary.uci.slice(0, 2), to: scary.uci.slice(2, 4), promotion: scary.uci[4] || undefined }); } catch { continue; }
    done4++;
    let r;
    try { r = await evalPosition(startFen, uciAll.slice(0, i).concat([m.bestUci, scary.uci]), c.fen(), level, { multipv: 1, spec: WORRY }); } catch { continue; }
    if (!r.lines.length) continue;
    const win = winPctFor(r.lines[0].ev, color);
    if (win < m.bestWin - 8) continue; // the capture is a real problem; the engine's main line shows the way
    const net = lineNet(afterUci(plies[i].before, m.bestUci), [scary.uci, ...r.lines[0].pv.slice(0, 5)], color);
    m.worry = { capture: scary.uci, reply: r.lines[0].pv.slice(0, 4), win, result: net, kingOnly: !!scary.kingOnly };
    if (onProgress) onProgress(total3, total3, { evals, stage: 4 });
  }
  review.rechecked = positions.length + vpos.length;
  review.thorough = true;
  return review;
}

function afterUci(fen, uci) {
  const c = new Chess(fen);
  c.move({ from: uci.slice(0, 2), to: uci.slice(2, 4), promotion: uci[4] || undefined });
  return c.fen();
}
function lineNet(fen, ucis, color) {
  const r = lineMaterial(fen, ucis, color, 6);
  return r ? r.net : 0;
}

/** Grade all moves and build the summary from position evals. */
export function buildReview(game, evals, finalTerminal, level, only = null) {
  const { startFen, plies } = game;
  const n = plies.length;
  const whiteWins = evals.map((e) => winPctWhite(e.ev));
  const moves = [];
  let stillBook = true;
  let opening = null;

  for (let i = 0; i < n; i++) {
    const ply = plies[i];
    const mover = ply.color;
    const e0 = evals[i], e1 = evals[i + 1];
    const best = e0.lines[0] || null, second = e0.lines[1] || null;
    const bestWin = best ? winPctFor(best.ev, mover) : winPctFor(e0.ev, mover);
    const secondWin = second ? winPctFor(second.ev, mover) : null;
    const afterWin = winPctFor(e1.ev, mover);
    const playedIsBest = !!best && best.pv[0] === ply.uci;
    // any engine line (2nd or 3rd) that is just as good as the 1st counts as "best"
    const eqLine = e0.lines.slice(1).find((l) => l.pv[0] === ply.uci && Math.abs(winPctFor(l.ev, mover) - bestWin) < 0.5);
    const playedIsSecond = !!eqLine || (!!second && second.pv[0] === ply.uci);
    const terminal = i === n - 1 ? finalTerminal : null;
    let legalCount = 20;
    try { legalCount = new Chess(ply.before).moves().length; } catch { /* keep default */ }

    const bookHere = stillBook && inBook(ply.after);
    if (!bookHere) stillBook = false;
    if (bookHere) { const nm = nameAt(ply.after); if (nm) opening = nm; }

    const maybeTop = playedIsBest || playedIsSecond || terminal === 'checkmate';
    const sacrifice = maybeTop && !bookHere ? isSacrifice(ply.before, ply.after, ply) : false;
    const simpleCap = isSimpleCapture(plies[i - 1], ply, ply.after);

    const cls = classifyMove({
      isBook: bookHere, legalCount, terminal,
      bestWin, secondWin, afterWin, playedIsBest: playedIsBest || !!eqLine, playedIsSecond,
      sacrifice, isSimpleCapture: simpleCap,
    });

    moves.push({
      cls,
      bestWin, afterWin, secondWin,
      bestUci: best ? best.pv[0] : null,
      bestPv: best ? best.pv.slice(0, 10) : [],
      bestEv: best ? best.ev : null,
      secondUci: second ? second.pv[0] : null,
      replyPv: e1.lines[0] ? e1.lines[0].pv.slice(0, 10) : [],
      terminal,
      legalCount,
      sacrifice,
      deep: !!(e0.deep && e1.deep),
    });
  }

  // Accuracy: moves graded as top moves count as perfect (avoids penalising engine noise).
  const perfect = moves.map((m) => ['book', 'best', 'great', 'brilliant', 'forced'].includes(m.cls));
  const colors = plies.map((p) => p.color);
  const acc = gameAccuracy(whiteWins, colors, perfect);

  // Phases (opening / middlegame / endgame) from the position before each move.
  let phase = 0; // 0 opening, 1 middle, 2 end
  const phases = plies.map((p, i) => {
    let c;
    try { c = new Chess(p.before); } catch { return phase; }
    const mm = minorMajorCount(c);
    const fullmove = Number(p.before.split(' ')[5]) || 1;
    if (mm <= 6) phase = 2;
    else if (phase === 0 && (mm <= 10 || backRankSparse(c) || fullmove > 15) && moves[i].cls !== 'book') phase = 1;
    return phase;
  });
  const phaseSummary = {};
  for (const color of ['w', 'b']) {
    phaseSummary[color] = [0, 1, 2].map((ph) => {
      const xs = acc.perMove.filter((_, i) => plies[i].color === color && phases[i] === ph);
      const a = xs.length ? mean(xs) : null;
      return { accuracy: a, grade: phaseGrade(a), moves: xs.length };
    });
  }

  moves.forEach((m, i) => { m.tags = moveTags(game, i, m, evals[i + 1].ev, phases[i]); });
  // Grade like a human coach: no penalty for turning down an early queen trade or for tiny engine preferences.
  moves.forEach((m, i) => humanize(game, i, m, phases[i]));
  const habits = { w: gameTags(game, { moves }, 'w'), b: gameTags(game, { moves }, 'b') };

  const counts = { w: {}, b: {} };
  moves.forEach((m, i) => { const c = counts[plies[i].color]; c[m.cls] = (c[m.cls] || 0) + 1; });
  const movesBy = (color) => plies.filter((p, i) => p.color === color && moves[i].cls !== 'book').length;

  if (!opening) {
    const eco = game.headers && game.headers.ECOUrl;
    if (eco && /chess\.com\/openings\//.test(eco)) opening = decodeURIComponent(eco.split('/openings/')[1] || '').replace(/-/g, ' ').replace(/\.{3}.*$/, '').trim() || null;
  }

  return {
    version: ANALYSIS_VERSION,
    level,
    only,
    evals: evals.map((e) => ({ ev: e.ev, terminal: e.terminal || null, best: e.lines[0] ? e.lines[0].pv[0] : null })),
    moves,
    whiteWins,
    phases,
    accuracy: { w: acc.w, b: acc.b },
    perMoveAccuracy: acc.perMove,
    rating: {
      w: estimateRating(acc.w, movesBy('w'), game.black && game.black.rating, game.white && game.white.rating),
      b: estimateRating(acc.b, movesBy('b'), game.white && game.white.rating, game.black && game.black.rating),
    },
    counts,
    phaseSummary,
    opening,
    finalTerminal,
    habits,
  };
}

/** Quick verdict on a move tried in "Retry" mode: compares with the best move in that position. */
export async function judgeRetry(game, plyIndex, tryUci, level, review) {
  const ply = game.plies[plyIndex];
  const m = review.moves[plyIndex];
  const mover = ply.color;
  const c = new Chess(ply.before);
  let mv;
  try { mv = c.move({ from: tryUci.slice(0, 2), to: tryUci.slice(2, 4), promotion: tryUci[4] || 'q' }); } catch { return null; }
  if (m.bestUci && tryUci.slice(0, 4) === m.bestUci.slice(0, 4)) return { ok: true, best: true, san: mv.san };
  let afterWin;
  if (c.isCheckmate()) afterWin = 100;
  else if (c.isDraw()) afterWin = 50;
  else {
    const uciPrefix = game.plies.slice(0, plyIndex).map((p) => p.uci).concat([mv.from + mv.to + (mv.promotion || '')]);
    const r = await evalPosition(game.startFen, uciPrefix, c.fen(), level, { useCache: true, spec: m.deep ? (RECHECK[level] || RECHECK.balanced) : undefined });
    afterWin = r.lines[0] ? winPctFor(r.lines[0].ev, mover) : 50;
  }
  const loss = Math.max(0, m.bestWin - afterWin) / 100;
  // accept anything that would have been graded "Good" or better
  return { ok: loss <= 0.05, best: false, loss, san: mv.san, afterWin };
}

export { PIECE_VALUES };

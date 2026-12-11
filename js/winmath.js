// All the review maths: win chances, move grades, accuracy, game rating.
// Pure functions only (no page or engine access) so they can be tested on their own.
//
// An "eval" is always stored from WHITE's point of view: { cp: number } or { mate: number }.
// mate > 0 means White mates, mate < 0 means Black mates.

/** Win chance (0..100) for White. Uses the logistic curve from the plan; mate = 100 / 0. */
export function winPctWhite(ev) {
  if (!ev) return 50;
  if (ev.mate != null) return mateSign(ev) > 0 ? 100 : 0;
  const cp = Number(ev.cp);
  if (!isFinite(cp)) return 50;
  return 50 + 50 * (2 / (1 + Math.exp(-0.00368208 * cp)) - 1);
}

/** Win chance for a given side ('w' or 'b'). */
export function winPctFor(ev, color) {
  const w = winPctWhite(ev);
  return color === 'w' ? w : 100 - w;
}

/** Turn a raw engine score (side-to-move view) into White's view. Handles "mate 0". */
export function toWhiteEval(raw, sideToMove) {
  if (!raw) return null;
  const flip = sideToMove === 'w' ? 1 : -1;
  if (raw.mate != null) {
    // "mate 0" (or negative) means the side to move is (getting) mated.
    const stmSign = raw.mate > 0 ? 1 : -1;
    const sign = stmSign * flip;
    const dist = Math.abs(Math.round(raw.mate));
    return { mate: sign * dist, mateSign: sign };
  }
  return { cp: raw.cp * flip };
}

/** Normalised mate sign that survives mate 0 */
export function mateSign(ev) {
  if (!ev || ev.mate == null) return 0;
  if (ev.mateSign) return ev.mateSign;
  return ev.mate > 0 ? 1 : ev.mate < 0 ? -1 : Object.is(ev.mate, -0) ? -1 : 1;
}

/** Short text for the eval bar, e.g. "+1.3", "-0.4", "M3", "-M2". */
export function evalText(ev) {
  if (!ev) return '';
  if (ev.mate != null) {
    const s = mateSign(ev);
    const n = Math.abs(ev.mate);
    if (n === 0) return s > 0 ? '1-0' : '0-1';
    return (s > 0 ? 'M' : '-M') + n;
  }
  const p = ev.cp / 100;
  if (Math.abs(p) < 0.05) return '0.0';
  return (p > 0 ? '+' : '') + p.toFixed(Math.abs(p) >= 10 ? 0 : 1);
}

/** Fill of the eval bar for White, 0..100. Win chance curve keeps small edges visible. */
export function barFill(ev) {
  if (!ev) return 50;
  if (ev.mate != null) return mateSign(ev) > 0 ? 100 : 0;
  // keep a sliver for the losing side unless it's mate
  return Math.max(3, Math.min(97, winPctWhite(ev)));
}

/** Plain words for a position, from a side's point of view (used by the coach). */
export function describeWin(pctWhite) {
  if (pctWhite >= 92) return 'White is winning';
  if (pctWhite >= 70) return 'White is clearly better';
  if (pctWhite >= 58) return 'White is a little better';
  if (pctWhite > 42) return 'the game is about equal';
  if (pctWhite > 30) return 'Black is a little better';
  if (pctWhite > 8) return 'Black is clearly better';
  return 'Black is winning';
}

export const LABELS = {
  book: { name: 'Book', symbol: 'book', short: 'Book' },
  brilliant: { name: 'Brilliant', symbol: '!!', short: '!!' },
  great: { name: 'Great move', symbol: '!', short: '!' },
  best: { name: 'Best', symbol: '★', short: '★' },
  excellent: { name: 'Excellent', symbol: '✓', short: '✓' },
  good: { name: 'Good', symbol: '✓', short: '✓' },
  forced: { name: 'Only move', symbol: '→', short: '→' },
  inaccuracy: { name: 'Inaccuracy', symbol: '?!', short: '?!' },
  mistake: { name: 'Mistake', symbol: '?', short: '?' },
  miss: { name: 'Missed win', symbol: '✕', short: '✕' },
  blunder: { name: 'Blunder', symbol: '??', short: '??' },
};
export const LABEL_ORDER = ['brilliant', 'great', 'best', 'excellent', 'good', 'book', 'forced', 'inaccuracy', 'mistake', 'miss', 'blunder'];

/**
 * Grade one move. All percentages are 0..100 from the MOVER's point of view.
 * m = {
 *   isBook, legalCount, terminal: 'checkmate'|'draw'|null,
 *   bestWin, secondWin (null if no 2nd line), afterWin,
 *   playedIsBest, playedIsSecond,
 *   sacrifice (bool: real material left en prise after exchanges),
 *   isSimpleCapture (bool: recapture or wins material outright)
 * }
 */
export function classifyMove(m) {
  if (m.isBook) return 'book';
  if (m.legalCount === 1) return 'forced';

  let after = m.afterWin;
  if (m.terminal === 'checkmate') after = 100;
  if (m.terminal === 'draw') {
    after = 50;
    // Stalemating / drawing a won game is a blunder, whatever the engine said.
    if (m.bestWin > 70) return 'blunder';
  }
  const best = m.bestWin;
  const hasSecond = m.secondWin != null && isFinite(m.secondWin);
  const sameAsBest = m.playedIsBest || (m.playedIsSecond && hasSecond && Math.abs(best - m.secondWin) < 0.1);

  if (sameAsBest || m.terminal === 'checkmate') {
    const gap = hasSecond ? best - m.secondWin : 100; // no 2nd line => only one sensible move
    // Brilliant: a real sacrifice, not already won, still good afterwards, and clearly the right idea.
    if (m.sacrifice && best < 85 && after >= 50 && gap >= 5) return 'brilliant';
    if (m.terminal === 'checkmate') return 'best';
    // Great: the only move that holds or wins. Plain recaptures / grabbing free pieces don't count.
    if (hasSecond && gap >= 15 && best >= 45 && m.secondWin <= 60 && !m.isSimpleCapture) return 'great';
    return 'best';
  }

  const loss = Math.max(0, best - after) / 100;
  // Missed win: was clearly winning, now it's roughly level (a straight collapse to lost is a blunder).
  if (best >= 75 && after <= 55 && after >= 30 && loss > 0.1) return 'miss';
  if (loss <= 0.02) return 'excellent';
  if (loss <= 0.05) return 'good';
  if (loss <= 0.10) return 'inaccuracy';
  if (loss <= 0.20) return 'mistake';
  return 'blunder';
}

/** Accuracy of one move from win chances before/after (mover's view, 0..100). Lichess-style curve. */
export function moveAccuracy(before, after) {
  if (after >= before) return 100;
  const diff = before - after;
  const raw = 103.1668100711649 * Math.exp(-0.04354415386753951 * diff) - 3.166924740191411;
  return Math.max(0, Math.min(100, raw + 1));
}

function stdDev(xs) {
  const n = xs.length;
  if (!n) return 0;
  const mean = xs.reduce((a, b) => a + b, 0) / n;
  return Math.sqrt(xs.reduce((a, b) => a + (b - mean) ** 2, 0) / n);
}

/**
 * Game accuracy per side.
 * whiteWins: win % for White at every position, index 0 = start (length = plies + 1).
 * colors: colour that made ply i (length = plies).
 * Returns { w: number|null, b: number|null, perMove: number[] }. null = no moves (never NaN).
 */
export function gameAccuracy(whiteWins, colors, perfect = []) {
  const plies = colors.length;
  const perMove = [];
  if (plies === 0 || whiteWins.length < 2) return { w: null, b: null, perMove };
  const windowSize = Math.max(2, Math.min(8, Math.floor(whiteWins.length / 10)));
  const windows = [];
  const firstWindow = whiteWins.slice(0, windowSize);
  for (let i = 0; i < Math.min(windowSize, whiteWins.length) - 2; i++) windows.push(firstWindow);
  for (let i = 0; i + windowSize <= whiteWins.length; i++) windows.push(whiteWins.slice(i, i + windowSize));
  const weights = windows.map((xs) => Math.max(0.5, Math.min(12, stdDev(xs))));
  const acc = { w: [], b: [] };
  for (let i = 0; i < plies; i++) {
    const c = colors[i];
    const prev = c === 'w' ? whiteWins[i] : 100 - whiteWins[i];
    const next = c === 'w' ? whiteWins[i + 1] : 100 - whiteWins[i + 1];
    const a = perfect[i] ? 100 : moveAccuracy(prev, next);
    perMove.push(a);
    acc[c].push({ a, wt: weights[i] ?? weights[weights.length - 1] ?? 1 });
  }
  const combine = (xs) => {
    if (!xs.length) return null;
    const wsum = xs.reduce((s, x) => s + x.wt, 0);
    const weighted = wsum > 0 ? xs.reduce((s, x) => s + x.a * x.wt, 0) / wsum : 0;
    const harmonic = xs.length / xs.reduce((s, x) => s + 1 / Math.max(x.a, 0.5), 0);
    const v = (weighted + harmonic) / 2;
    return isFinite(v) ? Math.max(0, Math.min(100, v)) : null;
  };
  return { w: combine(acc.w), b: combine(acc.b), perMove };
}

const RATING_CURVE = [[0, 100], [30, 250], [40, 400], [50, 650], [60, 900], [70, 1250], [80, 1650], [85, 1900], [90, 2200], [95, 2550], [98, 2800], [100, 3000]];

/**
 * Rough single-game rating. Our own formula (Chess.com's is private).
 * Accuracy alone overrates games against weak opponents (they blunder, you just take), so the result
 * is anchored on the players' real ratings and may only move a limited distance away from them.
 * Returns null when there are too few moves to say anything.
 */
export function estimateRating(accuracy, movesPlayed, opponentRating, ownRating) {
  if (accuracy == null || !isFinite(accuracy) || movesPlayed < 8) return null;
  let base = RATING_CURVE[RATING_CURVE.length - 1][1];
  for (let i = 1; i < RATING_CURVE.length; i++) {
    const [x1, y1] = RATING_CURVE[i];
    if (accuracy <= x1) {
      const [x0, y0] = RATING_CURVE[i - 1];
      base = y0 + ((accuracy - x0) / (x1 - x0)) * (y1 - y0);
      break;
    }
  }
  const known = [Number(opponentRating), Number(ownRating)].filter((r) => isFinite(r) && r > 0);
  let est = base;
  if (known.length) {
    const anchor = known.reduce((a, b) => a + b, 0) / known.length;
    est = anchor + Math.max(-500, Math.min(600, 0.5 * (base - anchor)));
  }
  return Math.round(Math.max(100, Math.min(3200, est)) / 50) * 50;
}

/** Grade icon for a phase from the accuracy of that phase's moves. */
export function phaseGrade(acc) {
  if (acc == null) return null;
  if (acc >= 90) return { key: 'great', text: 'Excellent' };
  if (acc >= 75) return { key: 'good', text: 'Good' };
  if (acc >= 60) return { key: 'ok', text: 'OK' };
  return { key: 'poor', text: 'Needs work' };
}

export function mean(xs) {
  const v = xs.filter((x) => x != null && isFinite(x));
  return v.length ? v.reduce((a, b) => a + b, 0) / v.length : null;
}

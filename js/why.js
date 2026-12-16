// "Why was this worse?" Compares what happens after the move that was played with what happens after
// the better move, using the engine's own lines, and names the one difference that matters:
// material (down to a single pawn), king safety, pawn structure, a missed attack, a threat allowed,
// or (when nothing simple stands out) the two lines themselves in plain words.
// Everything here is checked on the board; nothing is guessed.
import { Chess } from '../vendor/chess.js';
import { PIECE_VALUES as V, PIECE_NAMES as N } from './util.js';
import { describeMove } from './narrate.js';
import { see } from './tactics.js';

const other = (c) => (c === 'w' ? 'b' : 'w');

function bal(c, color) {
  let s = 0;
  for (const row of c.board()) for (const p of row) if (p) s += (p.color === color ? 1 : -1) * V[p.type];
  return s;
}

/**
 * Play a line (uci list) from fen, up to max plies. If the window ends in the middle of a trade
 * (last move was a capture and a recapture follows in the line), one more ply is played.
 * Returns { c, moves, ok }.
 */
export function playLine(fen, ucis, max = 7) {
  let c;
  try { c = new Chess(fen); } catch { return { c: null, moves: [] }; }
  const moves = [];
  const list = ucis || [];
  for (let k = 0; k < list.length; k++) {
    const u = list[k];
    if (k >= max && !(moves.length && moves[moves.length - 1].captured && k === max)) break;
    let m;
    try { m = c.move({ from: u.slice(0, 2), to: u.slice(2, 4), promotion: u[4] || undefined }); } catch { break; }
    moves.push(m);
  }
  return { c, moves };
}

/** Material change for `color` along a line, and what each side took. */
export function lineMaterial(fen, ucis, color, max = 7) {
  let c0;
  try { c0 = new Chess(fen); } catch { return null; }
  const { c, moves } = playLine(fen, ucis, max);
  if (!c) return null;
  const took = { mine: [], theirs: [] };
  for (const m of moves) if (m.captured) (m.color === color ? took.mine : took.theirs).push({ type: m.captured, square: m.to, san: m.san });
  return { net: bal(c, color) - bal(c0, color), took, end: c, moves };
}

function kingSquare(c, color) { return c.findPiece({ type: 'k', color })[0] || null; }

/** Pawns standing right in front of the king (the 3 files around it, the 2 ranks ahead). */
function shield(c, color) {
  const k = kingSquare(c, color);
  if (!k) return 0;
  const f = k.charCodeAt(0) - 97, r = Number(k[1]);
  const dir = color === 'w' ? 1 : -1;
  let n = 0;
  for (let df = -1; df <= 1; df++) for (let dr = 1; dr <= 2; dr++) {
    const ff = f + df, rr = r + dir * dr;
    if (ff < 0 || ff > 7 || rr < 1 || rr > 8) continue;
    const p = c.get(String.fromCharCode(97 + ff) + rr);
    if (p && p.type === 'p' && p.color === color) n++;
  }
  return n;
}
const castled = (c, color) => { const k = kingSquare(c, color); return !!k && 'abcgh'.includes(k[0]); };

/** Doubled and isolated pawns of `color`: { doubled: [files], isolated: [files] }. */
function pawnFaults(c, color) {
  const files = new Array(8).fill(0);
  for (const row of c.board()) for (const p of row) if (p && p.type === 'p' && p.color === color) files[p.square.charCodeAt(0) - 97]++;
  const doubled = [], isolated = [];
  files.forEach((n, f) => {
    if (n >= 2) doubled.push(String.fromCharCode(97 + f));
    if (n >= 1 && !(files[f - 1] > 0) && !(files[f + 1] > 0)) isolated.push(String.fromCharCode(97 + f));
  });
  return { doubled, isolated };
}

const pawnWord = (d) => (d >= 9 ? 'a queen' : d >= 5 ? 'a rook' : d >= 3 ? 'a piece' : d >= 2 ? 'two pawns' : 'a pawn');

/**
 * The main comparison. Returns a list of findings, most important first:
 *  { kind, ...details }
 * kinds: lost_material, missed_material, lost_pawn, missed_pawn, king_weakened, pawn_damage,
 *        allowed_threat, missed_attack, missed_checks
 */
export function compareLines(beforeFen, playedUci, replyPv, bestPv, color) {
  const out = [];
  if (!bestPv || !bestPv.length || bestPv[0] === playedUci) return out;
  const played = lineMaterial(beforeFen, [playedUci, ...(replyPv || [])], color);
  const best = lineMaterial(beforeFen, bestPv, color);
  if (!played || !best) return out;
  const net = best.net - played.net;
  // 1. material, compared fairly: what the better line ends with minus what the played line ends with
  if (net >= 1) {
    // the first thing they take that the better line keeps, and the first extra thing the better line takes
    const theirTake = played.took.theirs.find((t) => !best.took.theirs.some((x) => x.square === t.square && x.type === t.type)) || played.took.theirs[0];
    const myExtra = best.took.mine.find((t) => !played.took.mine.some((x) => x.square === t.square && x.type === t.type));
    if (played.net <= -1 && theirTake) {
      out.push({ kind: net >= 2 ? 'lost_material' : 'lost_pawn', amount: net, what: pawnWord(net), piece: V[theirTake.type] <= net + 0.5 ? theirTake.type : null, square: theirTake.square, taken: theirTake.type, by: played.moves.find((m) => m.color !== color && m.captured) });
    } else {
      out.push({ kind: net >= 2 ? 'missed_material' : 'missed_pawn', amount: net, what: pawnWord(net), piece: myExtra && V[myExtra.type] <= net + 0.5 ? myExtra.type : null, square: myExtra ? myExtra.square : null, taken: myExtra ? myExtra.type : null });
    }
  }
  // 2. king safety: fewer pawns in front of the king, or castling thrown away
  const pc = played.end, bc = best.end;
  const shP = shield(pc, color), shB = shield(bc, color);
  if (castled(pc, color) && shB - shP >= 1 && shP <= 1) out.push({ kind: 'king_weakened', how: 'shield', by: played.moves.find((m) => m.color !== color && m.captured && Math.abs(m.to.charCodeAt(0) - kingSquare(pc, color).charCodeAt(0)) <= 1) || null });
  else {
    const rightsP = rights(pc, color), rightsB = rights(bc, color);
    const firstMove = played.moves[0];
    if (!castled(pc, color) && rightsB && !rightsP && firstMove && firstMove.piece === 'k') out.push({ kind: 'king_weakened', how: 'castling' });
  }
  // 3. pawn structure
  const fP = pawnFaults(pc, color), fB = pawnFaults(bc, color);
  const newDoubled = fP.doubled.filter((f) => !fB.doubled.includes(f));
  const newIsolated = fP.isolated.filter((f) => !fB.isolated.includes(f));
  if (newDoubled.length || newIsolated.length >= 1) out.push({ kind: 'pawn_damage', doubled: newDoubled, isolated: newIsolated });
  // 4. what the moves themselves do
  const r0 = replyPv && replyPv[0] ? describeMove(afterFen(beforeFen, playedUci), replyPv[0], color) : null;
  if (r0 && /attacks|fork|at the same time|discovered|double check/.test(r0.text)) out.push({ kind: 'allowed_threat', text: r0.text, uci: replyPv[0] });
  const b0 = describeMove(beforeFen, bestPv[0], color);
  if (b0 && /attacks|fork|at the same time|discovered|double check/.test(b0.text)) out.push({ kind: 'missed_attack', text: b0.text, uci: bestPv[0] });
  const checks = best.moves.slice(0, 5).filter((m) => m.color === color && /[+#]/.test(m.san)).length;
  if (checks >= 2) out.push({ kind: 'missed_checks', n: checks });
  return out;
}

function rights(c, color) {
  const r = c.fen().split(' ')[2];
  return color === 'w' ? /[KQ]/.test(r) : /[kq]/.test(r);
}

export function afterFen(fen, uci) {
  try { const c = new Chess(fen); c.move({ from: uci.slice(0, 2), to: uci.slice(2, 4), promotion: uci[4] || undefined }); return c.fen(); } catch { return null; }
}

/**
 * Scary-looking replies to the better move: opponent captures of our pieces worth 3 or more,
 * or of any unprotected piece. The analysis checks the most valuable one with the engine, so the
 * coach can say why it doesn't work ("you might worry about...").
 */
export function worryCaptures(beforeFen, bestUci, color) {
  const f = afterFen(beforeFen, bestUci);
  if (!f) return [];
  let c;
  try { c = new Chess(f); } catch { return []; }
  const opp = other(color);
  const out = [];
  for (const m of c.moves({ verbose: true })) {
    if (!m.captured || m.color !== opp) continue;
    let defended = true;
    try { defended = c.attackers(m.to, color).length > 0; } catch { /* keep */ }
    if (V[m.captured] < 3) continue;
    // only captures that look scary: they seem to win material, or we could only take back with the king
    let gain = 0, kingOnly = false;
    try {
      c.move(m);
      gain = V[m.captured] - see(c, m.to);
      const back = c.moves({ verbose: true }).filter((x) => x.to === m.to && x.captured);
      kingOnly = back.length > 0 && back.every((x) => x.piece === 'k');
      c.undo();
    } catch { continue; }
    if (gain >= 2 || (kingOnly && gain >= 0) || (!defended && gain >= 2)) out.push({ uci: m.from + m.to + (m.promotion || ''), san: m.san, captured: m.captured, square: m.to, value: V[m.captured], kingOnly });
  }
  return out.sort((a, b) => b.value - a.value);
}

export { pawnWord, shield, pawnFaults };

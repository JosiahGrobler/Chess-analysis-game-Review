// Board inspection used for "Brilliant" detection and the coach's explanations.
import { Chess } from '../vendor/chess.js';
import { PIECE_VALUES } from './util.js';

const V = PIECE_VALUES;

export function material(chess, color) {
  let s = 0;
  for (const row of chess.board()) for (const sq of row) if (sq && sq.color === color) s += V[sq.type];
  return s;
}

/** Material from `color`'s point of view (own minus opponent's). */
export function balance(chess, color) {
  const o = color === 'w' ? 'b' : 'w';
  return material(chess, color) - material(chess, o);
}

/**
 * Static exchange: how much the side to move wins by capturing on `square`
 * (both sides capture with their cheapest piece and may stop at any time). Uses real legal moves,
 * so pins and pieces behind pieces are handled.
 */
export function see(chess, square, depth = 0) {
  const target = chess.get(square);
  if (!target || depth > 12) return 0;
  let caps;
  try { caps = chess.moves({ verbose: true }).filter((m) => m.to === square && m.captured && !m.flags.includes('e')); } catch { return 0; }
  if (!caps.length) return 0;
  caps.sort((a, b) => V[a.piece] - V[b.piece] || (a.promotion ? 1 : 0) - (b.promotion ? 1 : 0));
  const m = caps[0];
  const value = target.type === 'k' ? 100 : V[target.type];
  chess.move(m);
  const reply = see(chess, square, depth + 1);
  chess.undo();
  return Math.max(0, value + (m.promotion ? V[m.promotion] - 1 : 0) - reply);
}

/**
 * Pieces of `color` that the opponent (who must be to move in `fen`) can win by capturing.
 * Returns [{square, type, loss}] sorted by loss, biggest first.
 */
export function hangingPieces(fen, color) {
  let c;
  try { c = new Chess(fen); } catch { return []; }
  if (c.turn() === color) return [];
  const out = [];
  for (const row of c.board()) for (const p of row) {
    if (!p || p.color !== color || p.type === 'k') continue;
    const loss = see(c, p.square);
    if (loss > 0) out.push({ square: p.square, type: p.type, loss });
  }
  return out.sort((a, b) => b.loss - a.loss);
}

/** Same position with the other side to move (for "was this already hanging?"). null if impossible. */
export function flipTurn(fen) {
  const p = fen.split(' ');
  p[1] = p[1] === 'w' ? 'b' : 'w';
  p[3] = '-';
  const f = p.join(' ');
  try {
    const c = new Chess(f);
    // the side that is NOT to move must not be in check
    const other = c.turn() === 'w' ? 'b' : 'w';
    const king = c.findPiece({ type: 'k', color: other })[0];
    if (king && c.isAttacked(king, c.turn())) return null;
    return f;
  } catch { return null; }
}

/**
 * Was the move a real sacrifice? The mover gives up at least 2 points of material even after
 * the capture they made (so trades and recaptures don't count), on a piece that wasn't already hanging.
 */
export function isSacrifice(beforeFen, afterFen, move) {
  const color = move.color;
  const gained = move.captured ? V[move.captured] : 0;
  const after = hangingPieces(afterFen, color);
  if (!after.length) return false;
  const flipped = flipTurn(beforeFen);
  const already = flipped ? hangingPieces(flipped, color) : [];
  for (const hp of after) {
    const wasHanging = already.find((x) => x.square === hp.square && x.loss >= hp.loss);
    const isMovedPiece = hp.square === move.to;
    if (wasHanging && !isMovedPiece) continue;
    const promoBonus = move.promotion ? V[move.promotion] - 1 : 0;
    const net = hp.loss - gained - promoBonus;
    // a whole piece (not just a pawn) given up for at most a pawn, or 2+ points of material
    if (net >= 2 || (net >= 1 && hp.type !== 'p')) return true;
  }
  return false;
}

/** A capture that simply takes back / grabs material (not a "Great" move). */
export function isSimpleCapture(prevPly, move, afterFen) {
  if (!move.captured) return false;
  if (prevPly && prevPly.captured && prevPly.to === move.to) return true; // recapture
  // grabbing a piece that can't be won back
  let c;
  try { c = new Chess(afterFen); } catch { return false; }
  const back = see(c, move.to);
  return V[move.captured] - back >= 1;
}

/** Pieces (value>=3 or king) of `victimColor` attacked by the piece standing on `square` in `fen`. */
export function forkTargets(fen, square) {
  let c;
  try { c = new Chess(fen); } catch { return []; }
  const attacker = c.get(square);
  if (!attacker) return [];
  const victim = attacker.color === 'w' ? 'b' : 'w';
  const out = [];
  for (const row of c.board()) for (const p of row) {
    if (!p || p.color !== victim) continue;
    if (p.type !== 'k' && V[p.type] < 3) continue;
    let atk;
    try { atk = c.attackers(p.square, attacker.color); } catch { atk = []; }
    if (atk.includes(square)) {
      // only counts if the target is worth more than the attacker or is undefended, or is the king
      const defended = (() => { try { return c.attackers(p.square, victim).length > 0; } catch { return true; } })();
      if (p.type === 'k' || V[p.type] > V[attacker.type] || !defended) out.push({ square: p.square, type: p.type });
    }
  }
  return out;
}

/** Material swing (for `color`) along a SAN/UCI line already converted by uciLineToSan. */
export function materialSwing(startFen, line, color, plies = 4) {
  let c;
  try { c = new Chess(startFen); } catch { return 0; }
  const start = balance(c, color);
  let end = start;
  for (const mv of line.slice(0, plies)) {
    try { c.move({ from: mv.from, to: mv.to, promotion: mv.promotion || undefined }); } catch { break; }
    end = balance(c, color);
  }
  return end - start;
}

const DIRS = { b: [[1, 1], [1, -1], [-1, 1], [-1, -1]], r: [[1, 0], [-1, 0], [0, 1], [0, -1]] };
DIRS.q = DIRS.b.concat(DIRS.r);

/**
 * Pins / skewers made by the long-range piece standing on `square`:
 * it attacks an enemy piece, and behind that piece (same line) stands the enemy king or a more valuable piece.
 * Returns [{front:{square,type}, back:{square,type}}].
 */
export function pinsBy(fen, square) {
  let c;
  try { c = new Chess(fen); } catch { return []; }
  const a = c.get(square);
  if (!a || !DIRS[a.type]) return [];
  const out = [];
  const f0 = square.charCodeAt(0) - 97, r0 = Number(square[1]) - 1;
  for (const [df, dr] of DIRS[a.type]) {
    let f = f0 + df, r = r0 + dr, front = null;
    while (f >= 0 && f < 8 && r >= 0 && r < 8) {
      const sq = String.fromCharCode(97 + f) + (r + 1);
      const p = c.get(sq);
      if (p) {
        if (p.color === a.color) break;
        if (!front) { if (p.type === 'k') break; front = { square: sq, type: p.type }; }
        else {
          // worth mentioning only if the piece behind is the king, queen or a rook worth more than the front piece
          const bigBack = p.type === 'k' || (('qr'.includes(p.type)) && V[p.type] > V[front.type]);
          if (bigBack && (front.type !== 'p' || p.type === 'k')) out.push({ front, back: { square: sq, type: p.type } });
          break;
        }
      }
      f += df; r += dr;
    }
  }
  return out;
}

/**
 * When along a line does `color` come out ahead by >= 2 points (and stay ahead to the end of the window)?
 * Returns null or { gain, plyIndex, movesLater, biggest } where biggest is the most valuable piece type won.
 */
export function gainAlongLine(startFen, line, color, maxPlies = 6) {
  let c;
  try { c = new Chess(startFen); } catch { return null; }
  const start = balance(c, color);
  const bal = [];
  let biggest = null;
  for (const mv of line.slice(0, maxPlies)) {
    let m;
    try { m = c.move({ from: mv.from, to: mv.to, promotion: mv.promotion || undefined }); } catch { break; }
    if (m.color === color && m.captured && (!biggest || V[m.captured] > V[biggest])) biggest = m.captured;
    bal.push(balance(c, color) - start);
  }
  if (!bal.length) return null;
  const final = bal[bal.length - 1];
  if (final < 2) return null;
  let k = bal.length - 1;
  while (k > 0 && bal[k - 1] >= 2) k--;
  // count the mover's own moves up to and including ply k
  const firstIsMover = new Chess(startFen).turn() === color;
  const moverMoves = Math.floor(k / 2) + (firstIsMover ? 1 : (k % 2));
  // name what is really won: a traded queen is not "winning the queen"
  if (biggest && V[biggest] > final + 1) biggest = final >= 9 ? 'q' : final >= 5 ? 'r' : null;
  return { gain: final, plyIndex: k, movesLater: Math.max(1, moverMoves), biggest };
}

/** Does the side to move have a capture on `square` that wins material outright (piece left unprotected)? */
export function freeCaptureValue(fenBefore, move) {
  if (!move || !move.captured) return 0;
  let c;
  try { c = new Chess(fenBefore); c.move({ from: move.from, to: move.to, promotion: move.promotion || undefined }); } catch { return 0; }
  return V[move.captured] - see(c, move.to);
}

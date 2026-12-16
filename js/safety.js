// The "safety check" a coach teaches: before every move, what is attacked, what is unprotected,
// and is there a checkmate threat? Everything is read straight from the board (no guessing).
import { Chess } from '../vendor/chess.js';

const V = { p: 1, n: 3, b: 3, r: 5, q: 9, k: 100 };
const NAME = { p: 'pawn', n: 'knight', b: 'bishop', r: 'rook', q: 'queen', k: 'king' };
const other = (c) => (c === 'w' ? 'b' : 'w');

function withTurn(fen, turn) {
  const p = fen.split(' ');
  p[1] = turn; p[3] = '-';
  return p.join(' ');
}

/**
 * Pieces of `color` that the other side can win right now: attacked and not defended,
 * or attacked by something cheaper. Biggest first.
 */
export function hangingPieces(fen, color) {
  let c;
  try { c = new Chess(fen); } catch { return []; }
  const opp = other(color);
  const out = [];
  for (const row of c.board()) for (const x of row) {
    if (!x || x.color !== color || x.type === 'k') continue;
    const att = c.attackers(x.square, opp);
    if (!att.length) continue;
    const def = c.attackers(x.square, color);
    const cheapest = Math.min(...att.map((s) => V[c.get(s).type]));
    if (!def.length || cheapest < V[x.type]) {
      const by = att.map((s) => ({ square: s, type: c.get(s).type })).sort((a, b) => V[a.type] - V[b.type])[0];
      out.push({ square: x.square, type: x.type, name: NAME[x.type], defended: def.length > 0, by: { ...by, name: NAME[by.type] } });
    }
  }
  return out.sort((a, b) => V[b.type] - V[a.type]);
}

/** Can `attacker` give checkmate in one move if it were their turn? Returns the move (verbose) or null. */
export function mateThreat(fen, attacker) {
  let c;
  try { c = new Chess(withTurn(fen, attacker)); } catch { return null; }
  if (c.inCheck && c.inCheck() && c.turn() === attacker) { /* the side to move is in check: fine */ }
  for (const m of c.moves({ verbose: true })) {
    c.move(m);
    const mate = c.isCheckmate();
    c.undo();
    if (mate) return m;
  }
  return null;
}

/**
 * One or two plain sentences for the player (`color`) to read before their move.
 * Returns '' when everything is safe.
 */
export function safetyCheck(fen, color) {
  const opp = other(color);
  const bits = [];
  try {
    const c = new Chess(fen);
    if (c.turn() === color && c.inCheck()) {
      const k = c.findPiece({ type: 'k', color })[0];
      const by = k ? c.attackers(k, opp).map((sq) => NAME[c.get(sq).type]) : [];
      return `You're in check${by.length ? ` from their ${by.join(' and ')}` : ''}. Get out of check first: move the king, block, or take the checking piece.`;
    }
  } catch { /* fine */ }
  const mt = mateThreat(fen, opp);
  if (mt) bits.push(`Checkmate threat! They want to play ${NAME[mt.piece]} to ${mt.to}. Stop it first: block it, defend ${mt.to}, or take the attacking piece.`);
  const hang = hangingPieces(fen, color).slice(0, 2);
  for (const h of hang) {
    bits.push(h.defended
      ? `Your ${h.name} on ${h.square} is attacked by a ${h.by.name}, which is worth less. Move it or make the trade worth it.`
      : `Your ${h.name} on ${h.square} is attacked and nothing protects it. Move it or protect it.`);
  }
  return bits.join(' ');
}

/** After the player's own move: did it leave something hanging (or allow mate)? One warning or ''. */
export function moveWarning(fenAfter, color) {
  const opp = other(color);
  const mt = mateThreat(fenAfter, opp);
  if (mt) return `Careful: now they have checkmate with ${NAME[mt.piece]} to ${mt.to}.`;
  const h = hangingPieces(fenAfter, color)[0];
  if (h && V[h.type] >= 3) return `Careful: that leaves your ${h.name} on ${h.square} ${h.defended ? `attacked by a cheaper ${h.by.name}` : 'unprotected, and their ' + h.by.name + ' can take it'}.`;
  return '';
}

/** How far your opening has got: knights and bishops out, castled. */
export function development(fen, color) {
  let c;
  try { c = new Chess(fen); } catch { return null; }
  const home = color === 'w' ? { n: ['b1', 'g1'], b: ['c1', 'f1'], k: 'e1', rank: '1' } : { n: ['b8', 'g8'], b: ['c8', 'f8'], k: 'e8', rank: '8' };
  let out = 0;
  for (const t of ['n', 'b']) for (const sq of home[t]) { const x = c.get(sq); if (!(x && x.type === t && x.color === color)) out++; }
  const k = c.findPiece({ type: 'k', color })[0];
  const castled = k && k[1] === home.rank && (k[0] === 'g' || k[0] === 'c' || k[0] === 'b');
  return { out: Math.min(4, out), castled };
}

/** Material for `color` minus the other side (pawns = 1). */
export function materialDiff(fen, color) {
  let c;
  try { c = new Chess(fen); } catch { return 0; }
  let d = 0;
  for (const row of c.board()) for (const x of row) if (x && x.type !== 'k') d += x.color === color ? V[x.type] : -V[x.type];
  return d;
}

/**
 * How "aggressive low-rated player" a move is: grabs material, checks, early queen raids,
 * hits f7/f2, attacks unprotected pieces. Higher = more aggressive.
 */
export function aggressionScore(fen, uci, ply) {
  let c;
  try { c = new Chess(fen); } catch { return 0; }
  let m;
  try { m = c.move({ from: uci.slice(0, 2), to: uci.slice(2, 4), promotion: uci[4] || undefined }); } catch { return -99; }
  let s = 0;
  if (m.captured) s += V[m.captured] * 1.5;
  if (/[+#]/.test(m.san)) s += 2.5;
  if (m.san.includes('#')) s += 50;
  if (m.piece === 'q' && ply < 16) s += 2.5;
  const target = m.color === 'w' ? 'f7' : 'f2';
  if (c.attackers(target, m.color).includes(m.to)) s += 2;
  // attacks something unprotected (the next-move threat)
  try {
    const after = new Chess(withTurn(c.fen(), m.color));
    for (const x of after.moves({ verbose: true })) if (x.from === m.to && x.captured && !after.attackers(x.to, other(m.color)).length) { s += 1.5; break; }
  } catch { /* the position can't be flipped (check): skip this bonus */ }
  return s;
}

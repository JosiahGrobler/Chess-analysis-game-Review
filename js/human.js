// "Grade like a human coach": two small corrections on top of Stockfish's grades.
// 1. Turning down an early queen trade is a fine human choice, not an inaccuracy.
// 2. A small engine preference (no material lost, nothing tactical missed, position still OK)
//    is called "good" instead of "inaccuracy". Real mistakes and blunders are never softened.
import { Chess } from '../vendor/chess.js';

// tags that mean something concrete went wrong (material, tactics, mate, a missed win)
const CONCRETE = ['hung_piece', 'allowed_fork', 'allowed_pin', 'allowed_mate', 'missed_mate', 'missed_free_piece', 'missed_fork', 'missed_material', 'lost_material', 'missed_win', 'stalemate'];

function queens(chess) {
  let w = 0, b = 0;
  for (const row of chess.board()) for (const p of row) if (p && p.type === 'q') { if (p.color === 'w') w++; else b++; }
  return { w, b };
}

/** Does this line (UCI moves from fen) swap queens within its first 3 moves? */
export function isQueenTrade(fen, pv) {
  if (!pv || !pv.length) return false;
  let c;
  try { c = new Chess(fen); } catch { return false; }
  const q0 = queens(c);
  if (!q0.w || !q0.b) return false;
  for (const u of pv.slice(0, 3)) {
    try { c.move({ from: u.slice(0, 2), to: u.slice(2, 4), promotion: u[4] || undefined }); } catch { return false; }
    const q = queens(c);
    if (q.w < q0.w && q.b < q0.b) return true;
  }
  return false;
}

/** Adjust one graded move in place. Sets m.human to the reason when it changes the grade. */
export function humanize(game, i, m, phase) {
  if (!m || !['inaccuracy', 'mistake'].includes(m.cls)) return;
  const ply = game.plies[i];
  const tags = (m.tags || []).map((t) => t.tag);
  const concrete = tags.some((t) => CONCRETE.includes(t));
  const loss = Math.max(0, m.bestWin - m.afterWin);
  const fullmove = Number(ply.before.split(' ')[5]) || 1;

  // 1. Early queen trade turned down: fine, as long as nothing concrete was lost.
  if (!concrete && loss <= 12 && (phase === 0 || fullmove <= 20) && m.afterWin >= 35
    && isQueenTrade(ply.before, m.bestPv) && !isQueenTrade(ply.before, [ply.uci, ...(m.replyPv || [])])) {
    m.engineCls = m.cls; m.cls = 'good'; m.human = 'kept_queens'; m.tags = [];
    return;
  }
  // 2. Small engine nitpick: an "inaccuracy" where nothing was lost and the position is still fine.
  if (m.cls === 'inaccuracy' && !concrete && m.afterWin >= 40 && loss <= 8) {
    m.engineCls = m.cls; m.cls = 'good'; m.human = 'nitpick'; m.tags = [];
  }
}

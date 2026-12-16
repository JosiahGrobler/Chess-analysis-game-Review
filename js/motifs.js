// Finds the "why" behind a move: hung pieces, forks, pins, missed captures, missed mates...
// Each finding is a tag. The coach turns tags into sentences, and the weakness report counts them across games.
import { Chess } from '../vendor/chess.js';
import { PIECE_VALUES as V } from './util.js';
import { mateSign } from './winmath.js';
import { uciLineToSan } from './pgn.js';
import { hangingPieces, forkTargets, pinsBy, freeCaptureValue } from './tactics.js';
import { compareLines } from './why.js';

export const ERROR_CLASSES = ['inaccuracy', 'mistake', 'blunder', 'miss'];

function mateFor(ev, color) {
  if (!ev || ev.mate == null) return null;
  const s = mateSign(ev);
  return { forMe: (s > 0 ? 'w' : 'b') === color, n: Math.abs(ev.mate) };
}

/** Starting clock in seconds from a TimeControl header like "600", "180+2"; null for daily games. */
export function baseTime(tc) {
  const m = /^(\d+)(?:\+\d+)?$/.exec(String(tc || ''));
  return m ? Number(m[1]) : null;
}

/**
 * Tags for ply i (only for errors; good moves get none).
 * Each tag: { tag, ...details }. Order = most important first.
 */
export function moveTags(game, i, m, evalAfter, phase) {
  if (!ERROR_CLASSES.includes(m.cls)) return [];
  const ply = game.plies[i];
  const mover = ply.color;
  const tags = [];
  const best = uciLineToSan(ply.before, m.bestPv, 8);
  const reply = uciLineToSan(ply.after, m.replyPv, 8);

  if (m.terminal === 'draw' && m.bestWin > 70) tags.push({ tag: 'stalemate' });
  const am = mateFor(evalAfter, mover);
  if (am && !am.forMe && am.n > 0) tags.push({ tag: 'allowed_mate', n: am.n, by: reply[0] ? reply[0].san : null });
  const bm = mateFor(m.bestEv, mover);
  if (bm && bm.forMe && bm.n > 0 && !(am && am.forMe)) tags.push({ tag: 'missed_mate', n: bm.n, move: best[0] ? best[0].san : null });

  // pieces left hanging that the opponent's best reply grabs
  const credit = (h) => (h.square === ply.to && ply.captured ? V[ply.captured] : 0);
  const hang = hangingPieces(ply.after, mover).find((h) => h.loss - credit(h) >= 2);
  if (hang && reply.slice(0, 3).some((r) => r.color !== mover && r.to === hang.square && r.captured)) {
    tags.push({ tag: 'hung_piece', piece: hang.type, square: hang.square, by: reply.find((r) => r.to === hang.square).san });
  }
  if (reply[0]) {
    const fork = forkTargets(reply[0].after, reply[0].to).filter((t) => t.square !== reply[0].to);
    if (fork.length >= 2) tags.push({ tag: 'allowed_fork', by: reply[0].san, targets: fork.slice(0, 2).map((t) => t.type) });
    const pins = pinsBy(reply[0].after, reply[0].to);
    if (pins.length) tags.push({ tag: 'allowed_pin', by: reply[0].san, front: pins[0].front.type, back: pins[0].back.type, square: pins[0].front.square });
  }
  if (best[0]) {
    const free = freeCaptureValue(ply.before, best[0]);
    const playedSame = ply.to === best[0].to && ply.captured;
    if (free >= 2 && !playedSame) tags.push({ tag: 'missed_free_piece', piece: best[0].captured, square: best[0].to, move: best[0].san });
    const fork = forkTargets(best[0].after, best[0].to).filter((t) => t.square !== best[0].to);
    if (fork.length >= 2 && !tags.some((t) => t.tag === 'missed_free_piece')) tags.push({ tag: 'missed_fork', move: best[0].san, targets: fork.slice(0, 2).map((t) => t.type) });
  }
  // Compare the line after the played move with the line after the better move, fairly:
  // material is counted at the end of both lines, so a recapture both moves make doesn't count as a "win".
  const has = (...names) => tags.some((t) => names.includes(t.tag));
  const cmp = compareLines(ply.before, ply.uci, m.replyPv, m.bestPv, mover);
  // a "free piece" only counts if the better line really ends up ahead of what was played
  const netGain = cmp.filter((f) => /material|pawn/.test(f.kind)).reduce((x, f) => Math.max(x, f.amount || 0), 0);
  if (has('missed_free_piece') && netGain < 2) tags.splice(tags.findIndex((t) => t.tag === 'missed_free_piece'), 1);
  // "left unprotected" / "walked into a fork" only when the played line really ends a piece down compared to the better line
  const netLoss = cmp.filter((f) => f.kind === 'lost_material').reduce((x, f) => Math.max(x, f.amount || 0), 0);
  for (const name of ['hung_piece', 'allowed_fork']) if (has(name) && netLoss < 2 && !has('allowed_mate')) tags.splice(tags.findIndex((t) => t.tag === name), 1);
  for (const f of cmp) {
    if (f.kind === 'lost_material' && !has('hung_piece', 'allowed_fork', 'allowed_mate')) tags.push({ tag: 'lost_material', by: f.by ? f.by.san : (reply[0] && reply[0].san), gain: f.amount, piece: f.piece, square: f.square });
    else if (f.kind === 'missed_material' && !has('missed_free_piece', 'missed_mate', 'missed_fork') && best[0]) tags.push({ tag: 'missed_material', move: best[0].san, gain: f.amount, piece: f.piece, square: f.square });
    else if (f.kind === 'lost_pawn' && !has('hung_piece', 'allowed_fork', 'allowed_mate', 'lost_material')) tags.push({ tag: 'lost_pawn', by: f.by ? f.by.san : null, square: f.taken === 'p' ? f.square : null });
    else if (f.kind === 'missed_pawn' && !has('missed_free_piece', 'missed_mate', 'missed_material', 'missed_fork') && best[0]) tags.push({ tag: 'missed_pawn', move: best[0].san, square: f.taken === 'p' ? f.square : null });
    else if (f.kind === 'king_weakened') tags.push({ tag: 'king_weakened', how: f.how, by: f.by ? f.by.san : null });
    else if (f.kind === 'pawn_damage') tags.push({ tag: 'pawn_damage', doubled: f.doubled, isolated: f.isolated });
    else if (f.kind === 'allowed_threat' && !has('allowed_fork', 'allowed_pin', 'hung_piece')) tags.push({ tag: 'allowed_threat', text: f.text, uci: f.uci });
    else if (f.kind === 'missed_attack' && !has('missed_fork', 'missed_free_piece')) tags.push({ tag: 'missed_attack', text: f.text, uci: f.uci });
    else if (f.kind === 'missed_checks' && !has('missed_mate')) tags.push({ tag: 'missed_checks', n: f.n });
  }
  if (m.cls === 'miss') tags.push({ tag: 'missed_win' });
  const base = baseTime(game.timeControl || (game.headers && game.headers.TimeControl));
  if (ply.clock != null && base && ply.clock < Math.max(20, base * 0.1)) tags.push({ tag: 'time_trouble', clock: ply.clock });
  if (!tags.length) tags.push({ tag: 'positional' });
  tags.forEach((t) => { t.phase = phase; });
  return tags;
}

/** Habits measured over a whole game for one colour. */
export function gameTags(game, review, color) {
  const tags = [];
  const mine = game.plies.map((p, i) => ({ p, i })).filter((x) => x.p.color === color);
  // queen out early: 2+ queen moves among your first 6 moves that weren't book moves
  const early = mine.slice(0, 6).filter((x) => x.p.piece === 'q' && review.moves[x.i].cls !== 'book');
  if (early.length >= 2) tags.push({ tag: 'early_queen', ply: early[1].i });
  // never castled while queens were still on the board after 12 moves
  if (mine.length >= 12 && !mine.some((x) => x.p.flags.includes('k') || x.p.flags.includes('q'))) {
    let queens = true;
    try {
      const c = new Chess(mine[11].p.after);
      queens = c.findPiece({ type: 'q', color: 'w' }).length > 0 && c.findPiece({ type: 'q', color: 'b' }).length > 0;
    } catch { /* ignore */ }
    const standardStart = game.startFen.startsWith('rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR');
    if (queens && standardStart) tags.push({ tag: 'no_castle', ply: mine[11].i });
  }
  return tags;
}

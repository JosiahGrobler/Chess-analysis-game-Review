// Turns chess moves into plain spoken English, one move at a time:
// what the move does, what it attacks, what it protects or blocks, and whether it's check or mate.
import { Chess } from '../vendor/chess.js';
import { PIECE_NAMES as N, PIECE_VALUES as V } from './util.js';
import { hangingPieces, flipTurn, see } from './tactics.js';

const side = (c) => (c === 'w' ? 'White' : 'Black');

/** Who is "you" in the sentence. perspective = the user's colour or null. */
function who(color, perspective) {
  if (!perspective) return { subj: side(color), poss: `${side(color)}'s`, obj: side(color) };
  return color === perspective ? { subj: 'You', poss: 'your', obj: 'you' } : { subj: 'Your opponent', poss: 'their', obj: 'your opponent' };
}

function attackedBy(c, square, color) {
  try { return c.attackers(square, color); } catch { return []; }
}

function piecesOf(c, color) {
  const out = [];
  for (const row of c.board()) for (const p of row) if (p && p.color === color) out.push(p);
  return out;
}

const listWords = (xs) => (xs.length <= 1 ? xs.join('') : xs.slice(0, -1).join(', ') + ' and ' + xs[xs.length - 1]);

/**
 * Describe one move. Returns { text, arrows } where arrows highlight the move and what it attacks.
 * beforeFen: position before the move. uci: the move. perspective: user's colour or null.
 */
export function describeMove(beforeFen, uci, perspective = null) {
  let c;
  try { c = new Chess(beforeFen); } catch { return null; }
  const color = c.turn();
  const opp = color === 'w' ? 'b' : 'w';
  const W = who(color, perspective);
  const O = who(opp, perspective);
  const wasInCheck = c.inCheck();
  // what was hanging before (for "protects" / "escapes")
  const flipped = flipTurn(beforeFen);
  const hangingBefore = flipped ? hangingPieces(flipped, color) : [];
  // what the opponent pieces were attacked before (to find NEW attacks)
  const oppBefore = piecesOf(c, opp).map((p) => ({ sq: p.square, type: p.type, attackers: attackedBy(c, p.square, color) }));

  let mv;
  try { mv = c.move({ from: uci.slice(0, 2), to: uci.slice(2, 4), promotion: uci[4] || undefined }); } catch { return null; }
  const piece = N[mv.piece];
  const arrows = [{ from: mv.from, to: mv.to, color: 'move' }];
  const parts = [];

  // 1. the move itself
  let main;
  if (mv.flags.includes('k') || mv.flags.includes('q')) {
    main = `${W.subj} castle${W.subj === 'You' ? '' : 's'}${mv.flags.includes('k') ? ' kingside' : ' queenside'}, tucking the king away safely`;
  } else if (mv.captured) {
    main = `${W.subj} take${W.subj === 'You' ? '' : 's'} ${O.poss} ${N[mv.captured]} on ${mv.to} with the ${piece}`;
  } else if (wasInCheck && mv.piece === 'k') {
    main = `${W.poss[0].toUpperCase() + W.poss.slice(1)} king steps out of check to ${mv.to}`;
  } else if (wasInCheck) {
    main = `${W.subj} block${W.subj === 'You' ? '' : 's'} the check with the ${piece} on ${mv.to}`;
  } else {
    main = `${W.subj} move${W.subj === 'You' ? '' : 's'} the ${piece} to ${mv.to}`;
    const homeRank = color === 'w' ? '1' : '8';
    if ('nb'.includes(mv.piece) && mv.from[1] === homeRank) main += ', bringing it into the game';
    else if (mv.piece === 'p' && 'de'.includes(mv.to[0]) && 'cdef'.includes(mv.from[0]) && ['3', '4', '5', '6'].includes(mv.to[1]) && Number(c.moveNumber()) <= 10) main += ', claiming space in the centre';
  }
  if (mv.promotion) main += `, and the pawn becomes a ${N[mv.promotion]}`;

  // 2. check / mate
  if (c.isCheckmate()) {
    parts.push(`${main}. That's checkmate! The king is attacked and has no way out.`);
    return { text: parts.join(' '), arrows, mate: true };
  }
  if (c.isStalemate()) {
    parts.push(`${main}. That's stalemate, so the game is a draw.`);
    return { text: parts.join(' '), arrows };
  }
  if (c.inCheck()) {
    const king = c.findPiece({ type: 'k', color: opp })[0];
    const checkers = attackedBy(c, king, color);
    const discovered = !checkers.includes(mv.to);
    if (checkers.length >= 2) main += `. That's double check: two pieces attack the king at once, so the king must move`;
    else if (discovered) {
      const p = c.get(checkers[0]);
      main += `. That's a discovered check: moving out of the way lets the ${N[p.type]} on ${checkers[0]} attack the king`;
      arrows.push({ from: checkers[0], to: king, color: 'threat' });
    } else {
      main += ', giving check';
      arrows.push({ from: mv.to, to: king, color: 'threat' });
    }
  }
  parts.push(main + '.');

  // 3. new attacks on valuable or unprotected enemy pieces
  const targets = [];
  for (const ob of oppBefore) {
    const p = c.get(ob.sq);
    if (!p || p.color !== opp || p.type === 'k') continue;
    const now = attackedBy(c, ob.sq, color);
    const newAttackers = now.filter((s) => !ob.attackers.includes(s));
    if (!newAttackers.length) continue;
    const defended = attackedBy(c, ob.sq, opp).length > 0;
    const attackerVal = Math.min(...newAttackers.map((s) => V[c.get(s).type] || 0));
    if (V[p.type] > attackerVal || !defended) {
      targets.push({ sq: ob.sq, type: p.type, from: newAttackers[0], undefended: !defended });
    }
  }
  if (targets.length && !c.inCheck()) {
    const names = targets.slice(0, 2).map((t) => `the ${N[t.type]} on ${t.sq}${t.undefended ? ' (which is unprotected)' : ''}`);
    parts.push(targets.length >= 2 ? `Now it attacks ${listWords(names)} at the same time, so one of them will be lost.` : `This attacks ${names[0]}.`);
    targets.slice(0, 2).forEach((t) => arrows.push({ from: t.from, to: t.sq, color: 'threat' }));
  } else if (targets.length && c.inCheck()) {
    const t = targets[0];
    parts.push(`That's a fork: while ${O.subj === 'You' ? 'you deal' : O.obj + ' deals'} with the check, the ${N[t.type]} on ${t.sq} can't be saved.`);
    arrows.push({ from: t.from, to: t.sq, color: 'threat' });
  }

  // 4. protecting / escaping
  const hangingAfter = hangingPieces(c.fen(), color);
  const saved = hangingBefore.filter((hb) => hb.loss >= 2 && !hangingAfter.some((ha) => ha.square === (hb.square === mv.from ? mv.to : hb.square)));
  if (saved.length && !mv.captured) {
    const s = saved[0];
    parts.push(s.square === mv.from ? `It moves the ${N[s.type]} out of danger.` : `It also protects the ${N[s.type]} on ${s.square}.`);
  }
  // 5. leaving its own piece en prise (a sacrifice in a good line)
  const offered = hangingAfter.find((h) => h.square === mv.to && h.loss >= 2 && !(mv.captured && V[mv.captured] >= h.loss));
  if (offered) parts.push(`The ${piece} can be taken here, so it's offered as bait.`);

  return { text: parts.join(' '), arrows };
}

/**
 * Narrate a whole line (list of uci moves) from a position.
 * Returns steps: [{ fen, lastMove, text, arrows, san }]
 */
export function narrateLine(fen, uciMoves, perspective, max = 6) {
  const steps = [];
  let c;
  try { c = new Chess(fen); } catch { return steps; }
  for (const u of uciMoves.slice(0, max)) {
    const before = c.fen();
    const d = describeMove(before, u, perspective);
    if (!d) break;
    let mv;
    try { mv = c.move({ from: u.slice(0, 2), to: u.slice(2, 4), promotion: u[4] || undefined }); } catch { break; }
    steps.push({ fen: c.fen(), lastMove: { from: mv.from, to: mv.to }, text: d.text, arrows: d.arrows, san: mv.san, uci: u, move: mv });
    if (d.mate || c.isGameOver()) break;
  }
  return steps;
}

/** One closing sentence: what the line achieved for `color` (material, mate, or just a better position). */
export function lineOutcome(fen, steps, color, perspective) {
  if (!steps.length) return '';
  const last = steps[steps.length - 1];
  const W = who(color, perspective);
  let c0, c1;
  try { c0 = new Chess(fen); c1 = new Chess(last.fen); } catch { return ''; }
  if (c1.isCheckmate()) {
    const mated = c1.turn();
    return mated === color ? `In the end ${W.subj === 'You' ? 'you get' : W.subj.replace(/^Your/, 'your') + ' gets'} checkmated.` : `In the end it's checkmate${W.subj === 'You' ? ' for you' : ''}.`;
  }
  const bal = (c) => { let s = 0; for (const row of c.board()) for (const p of row) if (p) s += (p.color === color ? 1 : -1) * V[p.type]; return s; };
  const diff = bal(c1) - bal(c0);
  const word = (d) => (d >= 9 ? 'a queen' : d >= 5 ? 'a rook' : d >= 3 ? 'a piece' : d >= 2 ? 'two pawns' : 'a pawn');
  if (diff >= 1) return `After these moves, ${W.subj === 'You' ? 'you are' : W.subj + ' is'} up ${word(diff)} compared to before.`;
  if (diff <= -1) return `After these moves, ${W.subj === 'You' ? 'you have' : W.subj + ' has'} lost ${word(-diff)}.`;
  return '';
}

export { see };

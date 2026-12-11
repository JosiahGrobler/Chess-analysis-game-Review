// The coach: plain-English explanations built from rules (no paid AI).
// Every sentence is built from facts we checked on the board or in the engine's lines.
import { Chess } from '../vendor/chess.js';
import { PIECE_NAMES, PIECE_VALUES } from './util.js';
import { LABELS, describeWin, winPctWhite, mateSign } from './winmath.js';
import { uciLineToSan, lineText } from './pgn.js';
import { hangingPieces, forkTargets, materialSwing } from './tactics.js';

const sideName = (c) => (c === 'w' ? 'White' : 'Black');
const pick = (arr, seed) => arr[Math.abs(seed) % arr.length];

function mateIn(ev, color) {
  if (!ev || ev.mate == null) return null;
  const s = mateSign(ev);
  const forColor = (s > 0 ? 'w' : 'b') === color;
  return { forMe: forColor, n: Math.abs(ev.mate) };
}

/**
 * Explain move `i`. Returns { title, text, cls, bestSan, bestLine, replyLine }.
 * perspective: the user's colour if known (so it can say "you"), else null.
 */
export function explainMove(game, review, i, perspective) {
  const ply = game.plies[i];
  const m = review.moves[i];
  const mover = ply.color;
  const you = perspective === mover;
  const subj = you ? 'You' : sideName(mover);
  const opp = sideName(mover === 'w' ? 'b' : 'w');
  const oppSubj = perspective && !you ? 'you' : opp;
  const label = LABELS[m.cls] || { name: m.cls };
  const best = uciLineToSan(ply.before, m.bestPv, 6);
  const reply = uciLineToSan(ply.after, m.replyPv, 6);
  const bestSan = best[0] ? best[0].san : null;
  const bestLineText = best.length ? lineText(ply.before, best.map((x) => x.san)) : '';
  const replyLineText = reply.length ? lineText(ply.after, reply.map((x) => x.san)) : '';
  const seed = i * 7 + ply.san.length;
  const parts = [];
  const wAfter = review.whiteWins[i + 1];

  const nameOf = (t) => PIECE_NAMES[t] || 'piece';

  switch (m.cls) {
    case 'book': {
      const nm = review.opening ? ` This is part of the ${review.opening.replace(/^[A-E]\d\d /, '')}.` : '';
      parts.push(`${ply.san} is a well-known opening move.${nm}`);
      break;
    }
    case 'forced':
      parts.push(`${ply.san} was the only legal move.`);
      break;
    case 'brilliant': {
      const hp = hangingPieces(ply.after, mover)[0];
      const what = hp ? `the ${nameOf(hp.type)} on ${hp.square}` : 'material';
      parts.push(pick([`Brilliant! ${ply.san} gives up ${what}, and it works.`, `What a find! ${ply.san} sacrifices ${what} for a strong attack.`], seed));
      if (replyLineText && hp && reply[0] && reply[0].to === hp.square) parts.push(`If ${oppSubj === 'you' ? 'you take' : opp + ' takes'}, the follow-up is strong: ${replyLineText}.`);
      else if (replyLineText) parts.push(`Best play continues: ${replyLineText}.`);
      break;
    }
    case 'great':
      parts.push(pick([`Great move! ${ply.san} was the only move that keeps things going well.`, `Great find. Every other move was clearly worse than ${ply.san}.`], seed));
      break;
    case 'best': {
      if (m.terminal === 'checkmate') { parts.push(`${ply.san} is checkmate! Game over.`); break; }
      parts.push(pick([`${ply.san} is the best move here.`, `${ply.san} is exactly what the engine wanted.`, `Spot on: ${ply.san} is the best move.`], seed));
      const mi = mateIn(review.evals[i + 1].ev, mover);
      if (mi && mi.forMe && mi.n > 0) { parts.push(`${subj === 'You' ? 'You have' : subj + ' has'} a forced checkmate in ${mi.n}.`); return finish(); }
      break;
    }
    case 'excellent':
      parts.push(`${ply.san} is an excellent move.` + (bestSan && bestSan !== ply.san ? ` ${bestSan} was just a tiny bit better.` : ''));
      break;
    case 'good':
      parts.push(`${ply.san} is a decent move.` + (bestSan ? ` ${bestSan} was a little stronger.` : ''));
      break;
    default: {
      const lead = {
        inaccuracy: `${ply.san} is an inaccuracy.`,
        mistake: `${ply.san} is a mistake.`,
        blunder: `${ply.san} is a blunder.`,
        miss: `${ply.san} misses a win.`,
      }[m.cls] || `${ply.san}.`;
      parts.push(lead);
      parts.push(...reasons(ply, m, review, i, { subj, opp, oppSubj, you, best, reply, bestSan, bestLineText, replyLineText, mover, nameOf }));
    }
  }

  // Plain summary of where the game stands now.
  if (!['book', 'forced'].includes(m.cls) && m.terminal !== 'checkmate') {
    if (m.terminal === 'draw') { if (!parts.join(' ').includes('draw')) parts.push('The game ends in a draw.'); }
    else parts.push(`Now ${describeWin(wAfter)}.`);
  }
  return finish();
  function finish() { return {
    title: label.name,
    text: parts.join(' '),
    cls: m.cls,
    bestSan,
    bestLine: best,
    bestLineText,
    replyLine: reply,
    replyLineText,
  }; }
}

function reasons(ply, m, review, i, ctx) {
  const { subj, opp, oppSubj, you, best, reply, bestSan, bestLineText, mover, nameOf } = ctx;
  const out = [];
  const evAfter = review.evals[i + 1].ev;
  const youHave = you ? 'you have' : `${subj} has`;
  const youLose = you ? 'you lose' : `${subj} loses`;

  // 1. stalemate / draw from a winning position
  if (m.terminal === 'draw') {
    out.push(`It ends the game in a draw${m.bestWin > 70 ? ' even though ' + youHave.replace('have', 'were').replace('has', 'was') + ' winning' : ''}.`);
    if (bestSan) out.push(`${bestSan} would have kept the win going.`);
    return out;
  }
  // 2. allows a forced mate
  const after = mateIn(evAfter, mover);
  if (after && !after.forMe && after.n > 0) {
    out.push(`It allows a forced checkmate in ${after.n}${reply[0] ? `, starting with ${reply[0].san}` : ''}.`);
    if (bestSan) out.push(`${bestSan} was needed.`);
    return out;
  }
  // 3. missed a forced mate
  const bestMate = mateIn(m.bestEv, mover);
  if (bestMate && bestMate.forMe && bestMate.n > 0) {
    out.push(`${you ? 'You' : subj} missed a forced checkmate in ${bestMate.n}: ${bestLineText}.`);
    return out;
  }
  // 4. leaves a piece hanging (and the engine's reply takes it)
  // (a piece that just captured something of equal value is a trade, not a hanging piece)
  const tradeCredit = (h) => (h.square === ply.to && ply.captured ? PIECE_VALUES[ply.captured] : 0);
  const hang = hangingPieces(ply.after, mover).find((h) => h.loss - tradeCredit(h) >= 2);
  if (hang && reply[0] && reply[0].to === hang.square) {
    out.push(`It leaves ${you ? 'your' : 'the'} ${nameOf(hang.type)} on ${hang.square} unprotected, and ${reply[0].san} wins it.`);
    if (bestSan) out.push(`Better was ${bestSan}.`);
    return out;
  }
  // 5. allows a fork
  if (reply[0]) {
    const targets = forkTargets(reply[0].after, reply[0].to).filter((t) => t.square !== reply[0].to);
    if (targets.length >= 2) {
      const names = targets.slice(0, 2).map((t) => `${you ? 'your ' : ''}${nameOf(t.type)}`);
      out.push(`It allows ${reply[0].san}, which attacks ${names[0]} and ${names[1]} at the same time (a fork).`);
      if (bestSan) out.push(`${bestSan} avoids that.`);
      return out;
    }
  }
  // 6. the best move would have won material
  if (best.length) {
    const gain = materialSwing(ply.before, best, mover, 4);
    if (gain >= 2) {
      const piece = gain >= 9 ? 'queen' : gain >= 5 ? 'rook' : gain >= 3 ? 'piece' : 'some material';
      out.push(`${bestSan} would have won ${piece === 'some material' ? piece : 'a ' + piece}: ${bestLineText}.`);
      return out;
    }
  }
  // 7. the opponent's best reply wins material
  if (reply.length) {
    const loss = -materialSwing(ply.after, reply, mover, 4);
    if (loss >= 2) {
      out.push(`After ${reply[0].san}, ${youLose} material (${ctx.replyLineText}).`);
      if (bestSan) out.push(`${bestSan} was better.`);
      return out;
    }
  }
  // 8. generic
  if (bestSan) out.push(`The best move was ${bestSan}${best.length > 1 ? ` (${bestLineText})` : ''}.`);
  if (reply[0]) out.push(`${oppSubj === 'you' ? 'Your' : opp + "'s"} best reply is ${reply[0].san}.`);
  return out;
}

/** Overall summary paragraph for the review start. */
export function gameSummaryText(game, review, perspective) {
  const acc = review.accuracy;
  const parts = [];
  const name = (c) => (c === 'w' ? game.white.name : game.black.name);
  if (perspective) {
    const a = acc[perspective];
    if (a != null) {
      parts.push(a >= 90 ? 'Fantastic game!' : a >= 80 ? 'Well played!' : a >= 65 ? 'A solid game with a few slips.' : 'A tough game. Let\'s look at what went wrong.');
      parts.push(`Your accuracy was ${a.toFixed(1)}%.`);
    }
  } else if (acc.w != null && acc.b != null) {
    parts.push(`${name('w')} played with ${acc.w.toFixed(1)}% accuracy and ${name('b')} with ${acc.b.toFixed(1)}%.`);
  }
  if (review.opening) parts.push(`Opening: ${review.opening.replace(/^[A-E]\d\d /, '')}.`);
  const keyIdx = review.moves.findIndex((m, i) => (!perspective || game.plies[i].color === perspective) && ['blunder', 'miss', 'mistake'].includes(m.cls));
  if (keyIdx >= 0) parts.push(`The first big turning point was move ${Math.floor(keyIdx / 2) + 1 + (Number(game.startFen.split(' ')[5]) - 1)}.`);
  return parts.join(' ');
}

// ---- Speaking chess moves aloud ----
const SPOKEN = { N: 'knight', B: 'bishop', R: 'rook', Q: 'queen', K: 'king' };

/** "Nxe5+" -> "knight takes e5, check" */
export function sanToSpeech(san) {
  if (!san) return '';
  if (/^O-O-O/.test(san) || /^0-0-0/.test(san)) return 'castles queenside' + (san.includes('#') ? ', checkmate' : san.includes('+') ? ', check' : '');
  if (/^O-O/.test(san) || /^0-0/.test(san)) return 'castles kingside' + (san.includes('#') ? ', checkmate' : san.includes('+') ? ', check' : '');
  const m = /^([NBRQK])?([a-h])?([1-8])?(x)?([a-h][1-8])(=([NBRQ]))?([+#])?/.exec(san);
  if (!m) return san;
  const words = [];
  if (m[1]) words.push(SPOKEN[m[1]]);
  else if (m[2] && m[4]) words.push(m[2]);
  if (m[1] && (m[2] || m[3])) words.push((m[2] || '') + (m[3] || ''));
  if (m[4]) words.push('takes');
  words.push(m[5]);
  if (m[7]) words.push('promotes to', SPOKEN[m[7]]);
  if (m[8] === '+') words.push(', check');
  if (m[8] === '#') words.push(', checkmate');
  return words.join(' ').replace(' ,', ',');
}

/** Convert coach text with chess notation into something a voice can read naturally. */
export function textToSpeech(text) {
  return text
    .replace(/\b\d+\.\.\.\s*/g, '')
    .replace(/\b\d+\.\s+/g, '')
    .replace(/(O-O-O|O-O|[NBRQK]?[a-h]?[1-8]?x?[a-h][1-8](?:=[NBRQ])?[+#]?)/g, (s) => sanToSpeech(s))
    .replace(/!!/g, '')
    .replace(/\s+/g, ' ')
    .trim();
}

export { Chess, winPctWhite, PIECE_VALUES };

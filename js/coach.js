// The coach: plain-English explanations built from rules (no paid AI).
// Every sentence is built from facts we checked on the board or in the engine's lines.
import { Chess } from '../vendor/chess.js';
import { PIECE_NAMES, PIECE_VALUES } from './util.js';
import { LABELS, describeWin, winPctWhite, mateSign } from './winmath.js';
import { uciLineToSan, lineText } from './pgn.js';
import { hangingPieces, forkTargets, materialSwing, gainAlongLine } from './tactics.js';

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
export function explainMove(game, review, i, perspective, report = null, { short = false } = {}) {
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
  // For good moves: say what they win, and how soon.
  function winsNote() {
    const prev = game.plies[i - 1];
    if (prev && prev.captured && prev.to === ply.to) return; // just taking back
    const line = [{ from: ply.from, to: ply.to, promotion: ply.promotion }, ...reply];
    const g = gainAlongLine(ply.before, line, mover, 6);
    if (g && g.biggest && g.biggest !== 'p') parts.push(`It wins ${mover === perspective || !perspective ? (perspective ? 'their' : 'the') : 'the'} ${nameOf(g.biggest)}${g.movesLater > 1 ? ` within ${g.movesLater} moves` : ''}${reply.length ? `: ${lineText(ply.before, [ply.san, ...reply.slice(0, 5).map((x) => x.san)])}` : ''}.`);
  }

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
      winsNote();
      break;
    case 'best': {
      if (m.terminal === 'checkmate') { parts.push(`${ply.san} is checkmate! Game over.`); break; }
      parts.push(pick([`${ply.san} is the best move here.`, `${ply.san} is exactly what the engine wanted.`, `Spot on: ${ply.san} is the best move.`], seed));
      winsNote();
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
      parts.push(...reasons(ply, m, review, i, { subj, opp, oppSubj, you, best, reply, bestSan, bestLineText: short ? '' : bestLineText, replyLineText: short ? '' : replyLineText, mover, nameOf }));
      if (report && you) {
        const hit = (report.patterns || []).find((p) => (m.tags || []).some((t) => t.tag === p.tag && t.tag !== 'positional'));
        if (hit) parts.push(`Careful, this is one of your habits: ${hit.title.toLowerCase()}, seen in ${hit.games} of your last ${report.games} games. Tip: ${hit.tip}`);
      }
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
  const { subj, opp, oppSubj, you, best, reply, bestSan, bestLineText, replyLineText, mover, nameOf } = ctx;
  const out = [];
  const tags = m.tags && m.tags.length ? m.tags : [];
  const your = you ? 'your' : `${subj}'s`;
  const yourP = you ? 'You' : subj;
  const theyName = oppSubj === 'you' ? 'you' : opp;
  const theirs = oppSubj === 'you' ? 'your' : 'their';
  const winWhat = (t) => (t.piece ? `${theirs === 'your' ? 'your' : 'their'} ${nameOf(t.piece)}` : t.gain >= 3 ? 'a piece' : 'material');
  // (gainAlongLine already names only what is really won, not pieces that were just traded)
  const laterText = (k) => (k <= 1 ? 'straight away' : `${k} moves later`);
  const used = new Set();
  const say = (tag) => {
    const t = tags.find((x) => x.tag === tag);
    if (!t || used.has(tag)) return false;
    used.add(tag);
    switch (tag) {
      case 'stalemate':
        out.push(`It's stalemate: the other king has no legal move but is not in check, and that counts as a draw, even though ${you ? 'you were' : subj + ' was'} winning.`);
        if (bestSan) out.push(`${bestSan} would have kept the win.`);
        break;
      case 'allowed_mate':
        out.push(`It lets ${theyName} force checkmate in ${t.n}${t.by ? `, starting with ${t.by}` : ''}. Why: after that, ${your} king has no safe square left.`);
        if (bestSan) out.push(`${bestSan} was needed to keep the king safe.`);
        break;
      case 'missed_mate':
        out.push(`${yourP} had a forced checkmate in ${t.n}${bestLineText ? ': ' + bestLineText : ''}${bestLineText ? '' : `, starting with ${t.move}`}. Whatever the other side does, the king runs out of squares.`);
        break;
      case 'hung_piece':
        out.push(`It leaves ${your} ${nameOf(t.piece)} on ${t.square} with no protection, so ${t.by} just takes it.`);
        if (bestSan) out.push(`${bestSan} was safer.`);
        break;
      case 'allowed_fork':
        out.push(`It allows ${t.by}, a fork: one piece attacks ${your} ${nameOf(t.targets[0])} and ${nameOf(t.targets[1])} at the same time, and only one can be saved.`);
        if (bestSan) out.push(`${bestSan} avoids that.`);
        break;
      case 'allowed_pin':
        out.push(`It allows ${t.by}, which pins ${your} ${nameOf(t.front)} to ${your} ${nameOf(t.back)}: the ${nameOf(t.front)} can't move away without exposing the ${nameOf(t.back)}, so it becomes a target.`);
        break;
      case 'missed_free_piece':
        out.push(`${theyName === 'you' ? 'Your' : opp + "'s"} ${nameOf(t.piece)} on ${t.square} was unprotected. ${yourP} could have taken it for free with ${t.move}.`);
        break;
      case 'missed_fork':
        out.push(`${t.move} was a fork, attacking ${theirs} ${nameOf(t.targets[0])} and ${nameOf(t.targets[1])} at once.${bestLineText ? ` (${bestLineText})` : ''}`);
        break;
      case 'missed_material':
        out.push(`Better was ${t.move}.${bestLineText ? ` After ${bestLineText},` : ' With it,'} ${you ? 'you' : subj} would win ${winWhat(t)} ${laterText(t.movesLater)}.`);
        break;
      case 'lost_material':
        out.push(`After ${t.by}, ${theyName} ${theyName === 'you' ? 'win' : 'wins'} ${t.piece ? `${your} ${nameOf(t.piece)}` : 'material'} ${laterText(t.movesLater)}${replyLineText ? ': ' + replyLineText : ''}.`);
        if (bestSan) out.push(`${bestSan} was better.`);
        break;
      case 'missed_win':
        out.push(`${you ? 'You were' : subj + ' was'} winning here, but this lets ${theyName} back into the game.${bestSan ? ` ${bestSan} keeps the advantage.` : ''}`);
        break;
      case 'positional':
        out.push(`No piece is lost right away, but ${bestSan ? `${bestSan} was stronger${bestLineText ? ` (${bestLineText})` : ''}` : 'there was a stronger move'}. This move hands ${theyName} the easier position.`);
        if (reply[0]) out.push(`${oppSubj === 'you' ? 'Your' : opp + "'s"} best reply is ${reply[0].san}.`);
        break;
      default: return false;
    }
    return true;
  };
  // what went wrong first, then what was missed
  for (const tag of ['stalemate', 'allowed_mate', 'hung_piece', 'allowed_fork', 'allowed_pin', 'lost_material']) if (say(tag)) break;
  const missedOrder = ['missed_mate', 'missed_free_piece', 'missed_fork', 'missed_material'];
  if (!used.has('stalemate') && !used.has('allowed_mate')) for (const tag of missedOrder) if (say(tag)) break;
  if (!out.length) say('missed_win');
  if (!out.length) say('positional');
  if (!out.length) {
    if (bestSan) out.push(`The best move was ${bestSan}${best.length > 1 && bestLineText ? ` (${bestLineText})` : ''}.`);
    if (reply[0]) out.push(`${oppSubj === 'you' ? 'Your' : opp + "'s"} best reply is ${reply[0].san}.`);
  }
  const tt = tags.find((x) => x.tag === 'time_trouble');
  if (tt) out.push(`${you ? 'You' : subj} had only ${Math.round(tt.clock)} seconds left, which makes slips like this much more likely.`);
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

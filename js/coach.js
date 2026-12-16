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
    if (g && g.biggest && g.biggest !== 'p') parts.push(`It wins ${mover === perspective || !perspective ? (perspective ? 'their' : 'the') : 'the'} ${nameOf(g.biggest)}${g.movesLater > 1 ? ` within ${g.movesLater} moves` : ''}.`);
  }

  const P = (san) => plainMove(san); // "knight to f3" instead of "Nf3"
  let why = [];
  const you2 = you || !perspective;     // talking to the player directly?
  const Your = you ? 'Your' : `${sideName(mover)}'s`;

  switch (m.cls) {
    case 'book': {
      const nm = review.opening ? ` It's part of the ${review.opening.replace(/^[A-E]\d\d /, '')}.` : '';
      parts.push(`${cap(P(ply.san))}: a normal opening move.${nm}`);
      break;
    }
    case 'forced':
      parts.push(`${cap(P(ply.san))} was the only legal move.`);
      break;
    case 'brilliant': {
      const hp = hangingPieces(ply.after, mover)[0];
      const what = hp ? `the ${nameOf(hp.type)}` : 'material';
      parts.push(pick([`Brilliant! ${cap(P(ply.san))} gives away ${what} on purpose, and it works.`, `What a find! ${cap(P(ply.san))} sacrifices ${what} for a winning attack.`], seed));
      if (reply[0]) parts.push(`Tap "Show follow-up" to see why taking it doesn't work for ${you ? 'them' : opp}.`);
      break;
    }
    case 'great':
      parts.push(pick([`Great move! ${cap(P(ply.san))} was the only move that keeps things going well.`, `Great find. Every other move was clearly worse than ${P(ply.san)}.`], seed));
      winsNote();
      break;
    case 'best': {
      if (m.terminal === 'checkmate') { parts.push(`${cap(P(ply.san))}. Checkmate! Game over.`); break; }
      parts.push(pick([`${cap(P(ply.san))}. That's the best move.`, `${cap(P(ply.san))}. Exactly what a strong player would play.`, `Spot on: ${P(ply.san)} is the best move.`], seed));
      winsNote();
      const mi = mateIn(review.evals[i + 1].ev, mover);
      if (mi && mi.forMe && mi.n > 0) { parts.push(`${you ? 'You have' : subj + ' has'} a forced checkmate in ${mi.n}.`); return finish(); }
      break;
    }
    case 'excellent':
      parts.push(`${cap(P(ply.san))}. A strong move.` + (bestSan && bestSan !== ply.san ? ` ${cap(P(bestSan))} was only a tiny bit better.` : ''));
      break;
    case 'good':
      if (m.human === 'kept_queens') parts.push(`${cap(P(ply.san))} is fine. The engine wanted to trade queens here, but keeping the queens on is a perfectly good human choice. It keeps the game rich and gives you more chances.`);
      else if (m.human === 'still_winning') parts.push(`${cap(P(ply.san))} is good. You stay clearly on top.${bestSan ? ` The engine likes ${P(bestSan)} a little more, but it doesn't change the game.` : ''}`);
      else if (m.human === 'still_losing') parts.push(`${cap(P(ply.san))} is OK. The position was already difficult and this doesn't make it worse in any real way.${bestSan ? ` The engine slightly prefers ${P(bestSan)}.` : ''}`);
      else if (m.human === 'nitpick') parts.push(`${cap(P(ply.san))} is a good, solid move. The engine slightly prefers ${P(bestSan || '')}, but nothing is lost here.`.replace(' prefers ,', ','));
      else parts.push(`${cap(P(ply.san))} is OK.` + (bestSan ? ` ${cap(P(bestSan))} was a bit stronger.` : ''));
      break;
    default: {
      const lead = {
        inaccuracy: (m.tags || []).some((t) => ['hung_piece', 'lost_material', 'lost_pawn', 'allowed_fork', 'allowed_pin', 'allowed_mate', 'king_weakened'].includes(t.tag))
          ? pick(['A small slip.', 'Careful here.'], seed)
          : pick(['Good idea, but there was something stronger.', 'Not bad, but there was a better move.'], seed),
        mistake: pick(['This one hurts.', 'This is a mistake.'], seed),
        blunder: pick(['Ouch, this is a blunder.', 'Careful, this is a big mistake.'], seed),
        miss: 'You had a winning chance here and let it go.',
      }[m.cls] || '';
      parts.push(`${cap(P(ply.san))}. ${m.cls === 'miss' && !you2 ? `${subj} had a winning chance here and let it go.` : lead}`);
      why = reasons(ply, m, review, i, { subj, opp, oppSubj, you, best, reply, bestSan, mover, nameOf, P });
      const w = worrySentence(m, ply, P, you);
      if (w) why.push(w);
      parts.push(...why);
      if (report && you) {
        const hit = (report.patterns || []).find((p) => (m.tags || []).some((t) => t.tag === p.tag && t.tag !== 'positional'));
        if (hit) {
          const note = `This is one of your habits: ${hit.title.toLowerCase()}, seen in ${hit.games} of your last ${report.games} games.`;
          parts.push(`${note} Tip: ${hit.tip}`);
          why.push(note);
        }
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
    text: parts.join(' ').replace(/\s+/g, ' ').trim(),
    why: why.join(' '),
    cls: m.cls,
    bestSan,
    bestLine: best,
    bestLineText,
    replyLine: reply,
    replyLineText,
  }; }
}

const cap = (s) => (s ? s[0].toUpperCase() + s.slice(1) : s);

/** "Nf3" -> "knight to f3", "exd5" -> "pawn takes d5", "O-O" -> "castling kingside". */
export function plainMove(san) {
  if (!san) return '';
  const tail = san.includes('#') ? ' for checkmate' : san.includes('+') ? ' with check' : '';
  if (/^(O-O-O|0-0-0)/.test(san)) return 'castling queenside' + tail;
  if (/^(O-O|0-0)/.test(san)) return 'castling kingside' + tail;
  const m = /^([NBRQK])?([a-h])?([1-8])?(x)?([a-h][1-8])(=([NBRQ]))?/.exec(san);
  if (!m) return san;
  const piece = m[1] ? SPOKEN[m[1]] : 'pawn';
  let s = `${piece} ${m[4] ? 'takes' : 'to'} ${m[5]}`;
  if (m[7]) s += `, becoming a ${SPOKEN[m[7]]}`;
  return s + tail;
}

function reasons(ply, m, review, i, ctx) {
  const { subj, opp, oppSubj, you, best, reply, bestSan, mover, nameOf, P } = ctx;
  const out = [];
  const tags = m.tags && m.tags.length ? m.tags : [];
  const your = you ? 'your' : `${subj}'s`;
  const they = oppSubj === 'you' ? 'you' : you ? 'they' : opp;
  const them = oppSubj === 'you' ? 'you' : you ? 'them' : opp;
  const theirs = oppSubj === 'you' ? 'your' : 'their';
  const amountWords = (g) => (g >= 9 ? 'a queen\'s worth of material' : g >= 5 ? 'a rook\'s worth of material' : g >= 3 ? 'a piece' : g >= 2 ? 'two pawns\' worth of material' : 'a pawn');
  const winWhat = (t) => (t.piece ? `${theirs} ${nameOf(t.piece)}` : amountWords(t.gain || 0));
  const laterText = (k) => (k <= 1 ? 'right away' : `${k} moves later`);
  const better = bestSan ? cap(P(bestSan)) : null;
  const used = new Set();
  const say = (tag) => {
    const t = tags.find((x) => x.tag === tag);
    if (!t || used.has(tag)) return false;
    used.add(tag);
    switch (tag) {
      case 'stalemate':
        out.push(`That's stalemate: their king can't move but isn't in check, so the game is a draw, even though ${you ? 'you were' : subj + ' was'} winning.`);
        if (better) out.push(`${better} would have kept the win. When you're way ahead, always leave the king a square to move to.`);
        break;
      case 'allowed_mate':
        out.push(`This lets ${them} force checkmate in ${t.n}. ${cap(your)} king has no safe square left.`);
        if (better) out.push(`${better} was needed to keep the king safe.`);
        break;
      case 'missed_mate':
        out.push(`${you ? 'You' : subj} had checkmate in ${t.n}, starting with ${P(t.move)}! Always look at every check first.`);
        break;
      case 'hung_piece':
        out.push(`${cap(your)} ${nameOf(t.piece)} on ${t.square} has no defender, so ${they} can just take it with ${P(t.by)}.`);
        if (better) out.push(`${better} was safer. Before every move, check: is everything still protected?`);
        break;
      case 'allowed_fork':
        out.push(`This allows ${P(t.by)}, a fork: one piece attacks ${your} ${nameOf(t.targets[0])} and ${nameOf(t.targets[1])} at the same time, and only one can be saved.`);
        if (better) out.push(`${better} avoids that.`);
        break;
      case 'allowed_pin':
        out.push(`This allows ${P(t.by)}, which pins ${your} ${nameOf(t.front)}: if it moves, ${your} ${nameOf(t.back)} behind it is exposed.`);
        if (better) out.push(`${better} was better.`);
        break;
      case 'missed_free_piece':
        out.push(`${cap(theirs)} ${nameOf(t.piece)} on ${t.square} was free. ${cap(P(t.move))} would simply have won it.`);
        break;
      case 'missed_fork':
        out.push(`${cap(P(t.move))} was a fork, attacking ${theirs} ${nameOf(t.targets[0])} and ${nameOf(t.targets[1])} at once.`);
        break;
      case 'missed_material':
        out.push(`${cap(P(t.move))} would have won ${winWhat(t)}${t.movesLater ? ' ' + laterText(t.movesLater) : ', compared to what happens after your move'}.`.replace('your move', you ? 'your move' : 'the move played'));
        break;
      case 'lost_material':
        out.push(`${t.by ? `After ${P(t.by)}, ` : ''}${they} win${they === 'they' || they === 'you' ? '' : 's'} ${t.piece ? `${your} ${nameOf(t.piece)}` : amountWords(t.gain || 0)}${t.movesLater ? ' ' + laterText(t.movesLater) : ''}.`.replace(/^./, (x) => x.toUpperCase()));
        if (better) out.push(`${better} was better.`);
        break;
      case 'missed_win':
        out.push(`${you ? 'You were' : subj + ' was'} winning, but this lets ${them} back into the game.${better ? ` ${better} keeps the advantage.` : ''}`);
        break;
      case 'lost_pawn':
        out.push(t.square ? `This costs ${you ? 'you' : subj} a pawn${t.by ? `: ${they} can play ${P(t.by)}` : ''} and win the pawn on ${t.square}.` : `This costs ${you ? 'you' : subj} a pawn${t.by ? `: after ${P(t.by)}, the trades leave ${you ? 'you' : subj} a pawn down` : ''}.`);
        if (better) out.push(`${better} keeps everything protected.`);
        break;
      case 'missed_pawn':
        {
          const dest = ((String(t.move || bestSan || '').match(/[a-h][1-8]/g) || []).pop()) || '';
          const now = t.square && dest === t.square;
          out.push(`${better || cap(P(t.move))} would have won a pawn${t.square ? ` (the one on ${t.square})` : ''}${now ? ' straight away' : t.square ? ' a few moves later' : ' once the trades are done'}.`);
        }
        break;
      case 'king_weakened':
        if (t.how === 'castling') out.push(`Moving the king here gives up castling, so ${your} king stays in the middle where it is easier to attack.${better ? ` ${better} keeps the king safe.` : ''}`);
        else out.push(`This weakens ${your} king: ${t.by ? `after ${P(t.by)}, ` : ''}the pawns that protect it get broken up, and ${they} can attack it more easily.${better ? ` ${better} keeps the king's shelter intact.` : ''}`);
        break;
      case 'pawn_damage': {
        const bits = [];
        const same = t.doubled && t.doubled.length && t.isolated && t.isolated.includes(t.doubled[0]);
        if (same) bits.push(`doubled pawns on the ${t.doubled[0]}-file with no pawns beside them to help`);
        else {
          if (t.doubled && t.doubled.length) bits.push(`doubled pawns on the ${t.doubled[0]}-file`);
          if (t.isolated && t.isolated.length) bits.push(`a lonely (isolated) pawn on the ${t.isolated[0]}-file`);
        }
        out.push(`This leaves ${you ? 'you' : subj} with ${bits.join(' and ')}, ${bits.length === 1 && !/doubled/.test(bits[0]) ? 'which is weak and hard to protect' : 'which are weak and hard to protect'} later.${better ? ` ${better} keeps the pawns healthy.` : ''}`);
        break;
      }
      case 'allowed_threat':
        out.push(`It gives ${them} a strong reply: ${String(t.text || '').replace(/^Your opponent (\w+?)s /, 'they $1 ').replace(/^Your opponent /, 'they ').replace(/^You /, 'you ').replace(/^(?!I\b)[A-Z](?=[a-z])/, (x) => x.toLowerCase())}`);
        if (better) out.push(`${better} doesn't allow that.`);
        break;
      case 'missed_attack': {
        const atk = (String(t.text || '').match(/(This attacks[^.]*\.|Now it attacks[^.]*\.|That's a fork[^.]*\.|That's a discovered[^.]*\.)/) || [])[0];
        if (!atk) break;
        if (/^That's/.test(atk)) { out.push(atk); break; }
        const clean = atk.replace(/^This attacks /, 'attacks ').replace(/^Now it attacks /, 'attacks ').replace(/ \(which is unprotected\)/g, ', which has no defender');
        out.push(out.length ? `It also ${clean}` : `${better || 'The better move'} ${clean}`);
        break;
      }
      case 'missed_checks':
        out.push(`${better || 'The better move'} started an attack on ${theirs} king, with ${t.n} checks in a row.`);
        break;
      case 'positional': {
        // nothing simple to name: show the two lines themselves, in words
        const mine = lineWords(ply.after, m.replyPv, 3);
        const good = lineWords(ply.before, m.bestPv, 3);
        const diff = pawnsBetter(m, review, i, mover);
        if (good) out.push(`${better ? `${better} was better` : 'There was a better move'}${diff ? `, about ${diff} better by Stockfish's count` : ''}. It would go ${good}.`);
        if (mine) out.push(`After ${you ? 'your' : `${subj}'s`} move, ${they} can play ${mine}, and ${they} get the easier game.`);
        break;
      }
      default: return false;
    }
    return true;
  };
  // what went wrong first, then what was missed
  for (const tag of ['stalemate', 'allowed_mate', 'hung_piece', 'allowed_fork', 'allowed_pin', 'lost_material', 'lost_pawn', 'king_weakened']) if (say(tag)) break;
  const missedOrder = ['missed_mate', 'missed_free_piece', 'missed_fork', 'missed_material', 'missed_pawn'];
  if (!used.has('stalemate') && !used.has('allowed_mate')) for (const tag of missedOrder) if (say(tag)) break;
  if (!out.length) say('missed_win');
  if (!out.length) {
    for (const tag of ['pawn_damage', 'allowed_threat', 'missed_checks', 'missed_attack']) if (say(tag)) break;
  } else if (out.length < 3) {
    say('missed_attack'); // the attack is often the real reason the better move works
  }
  // nothing simple to name: show the two lines themselves, in words
  if (!out.length) { tags.push({ tag: 'positional' }); say('positional'); }
  else if (['mistake', 'blunder', 'miss'].includes(m.cls) && !used.has('positional') && !tags.some((x) => /mate|stalemate/.test(x.tag) || (x.gain || x.amount || 0) >= 2 || ['hung_piece', 'allowed_fork', 'missed_free_piece', 'missed_fork', 'lost_material', 'missed_material'].includes(x.tag))) {
    // a big swing explained only by something small: show the lines too, so the size of the error makes sense
    const diff = pawnsBetter(m, review, i, mover);
    if (diff === 'two pawns' || diff === 'a piece') {
      const good = lineWords(ply.before, m.bestPv, 4);
      const mine = lineWords(ply.after, m.replyPv, 3);
      if (good || mine) out.push(`That's not the whole story: Stockfish counts the difference as about ${diff}.${mine ? ` After ${you ? 'your' : `${subj}'s`} move, ${they} can play ${mine}.` : ''}${good ? ` The better line goes ${good}.` : ''}`);
    } else if (m.bestWin != null && m.afterWin != null) {
      // a small-looking loss that changes the result: say so
      const zone = (w) => (w >= 70 ? 'winning' : w <= 30 ? 'losing' : 'about level');
      const a = zone(m.bestWin), b2 = zone(m.afterWin);
      const P2 = you ? 'you' : subj;
      if (a !== b2) out.push(`That matters more than it looks here: with ${better || 'the better move'} ${P2} would be ${a === 'about level' ? 'holding the balance' : a}, and now ${P2} ${you ? 'are' : 'is'} ${b2 === 'about level' ? 'only about level' : b2}.`);
    }
  }
  // say the better move once: "X was better. X would have won..." -> "X was better. It would have won..."
  if (better) {
    let seen = false;
    for (let k = 0; k < out.length; k++) {
      if (!out[k].includes(better)) continue;
      if (seen) out[k] = out[k].replace(new RegExp(`(^|\\. )${better.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')} (would|keeps|was|doesn't|avoids)`, 'g'), (x, a, v) => `${a}It ${v}`);
      seen = true;
    }
  }
  if (!out.length) {
    if (better) out.push(`${better} was the better move.`);
    if (reply[0]) out.push(`Watch out for ${P(reply[0].san)} next.`);
  }
  const tt = tags.find((x) => x.tag === 'time_trouble');
  if (tt) out.push(`${you ? 'You' : subj} had only ${Math.round(tt.clock)} seconds left, and that's when slips happen. Save time on the easy moves.`);
  return out;
}

/** A short line of moves in words: "bishop takes f3, queen takes f3 and queen takes f3". */
function lineWords(fen, pv, n = 3) {
  const sans = uciLineToSan(fen, pv || [], n).map((x) => plainMove(x.san));
  if (!sans.length) return '';
  return sans.length === 1 ? sans[0] : `${sans.slice(0, -1).join(', ')} and then ${sans[sans.length - 1]}`;
}

/** "a pawn", "half a pawn", "two pawns": the engine's difference between the best move and the move played. */
function pawnsBetter(m, review, i, mover) {
  const a = m.bestEv, b = review.evals[i + 1] && review.evals[i + 1].ev;
  if (!a || !b || a.cp == null || b.cp == null) return '';
  const d = Math.abs(((a.cp - b.cp) * (mover === 'w' ? 1 : -1)) / 100);
  if (d < 0.35) return '';
  if (d < 0.75) return 'half a pawn';
  if (d < 1.5) return 'a pawn';
  if (d < 2.5) return 'two pawns';
  return 'a piece';
}

/** The answer to the obvious worry about the better move, checked by the engine during the review. */
export function worrySentence(m, ply, P, you) {
  const w = m.worry;
  if (!w || !w.capture || !w.reply || !w.reply.length) return '';
  if (!(w.result >= 1)) return ''; // only when the answer visibly wins something back
  const fen = afterBest(ply.before, m.bestUci);
  if (!fen) return '';
  const c = new Chess(fen);
  let cap0;
  try { cap0 = c.move({ from: w.capture.slice(0, 2), to: w.capture.slice(2, 4), promotion: w.capture[4] || undefined }); } catch { return ''; }
  const raw = uciLineToSan(c.fen(), w.reply, 3);
  const answer = raw.map((x) => P(x.san));
  if (!answer.length) return '';
  const nm = PIECE_NAMES[cap0.captured] || 'piece';
  const bestSan = (uciLineToSan(ply.before, [m.bestUci], 1)[0] || {}).san || '';
  const result = w.result >= 3 ? ` and ${you ? 'you' : 'they'} come out ${w.result >= 5 ? 'a lot' : 'a piece'} ahead` : w.result >= 1 ? ` and ${you ? 'you' : 'they'} come out ahead` : '';
  const me = you ? 'you' : 'they';
  const retake = raw[0] && raw[0].to === cap0.to;
  const ans = retake ? `${me} simply take back with ${answer[0]}`
    : answer.length === 1 ? `${me} answer with ${answer[0]}`
    : answer.length === 2 ? `${me} play ${answer[0]}, and after ${answer[1]} the position is good for ${you ? 'you' : 'them'}`
    : `${me} play ${answer[0]} first. After ${answer[1]}, ${me} ${/x/.test(raw[2].san) ? 'take back with' : 'continue with'} ${answer[2]}`;
  return `${you ? 'You might worry' : 'It looks like'} that after ${P(bestSan)} they can take ${you ? 'your' : 'the'} ${nm} with ${P(cap0.san)}${w.kingOnly ? `, and ${you ? 'you' : 'they'}'d have to take back with the king` : ''}. That doesn't work for them: ${ans}${result}.`.replace('after  they', 'after that they');
}
function afterBest(fen, uci) {
  if (!uci) return null;
  try { const c = new Chess(fen); c.move({ from: uci.slice(0, 2), to: uci.slice(2, 4), promotion: uci[4] || undefined }); return c.fen(); } catch { return null; }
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
export function sanToSpeech(san) { return plainMove(san); }

/** Convert coach text with chess notation into something a voice can read naturally. */
export function textToSpeech(text) {
  return text
    .replace(/\b\d+\.\.\.\s*/g, '')
    .replace(/\b\d+\.\s+/g, '')
    .replace(/(O-O-O|O-O|[NBRQK]?[a-h]?[1-8]?x?[a-h][1-8](?:=[NBRQ])?[+#]?)/g, (s) => (/^[a-h][1-8]$/.test(s) ? s : sanToSpeech(s)))
    .replace(/!!/g, '')
    .replace(/\s+/g, ' ')
    .trim();
}

export { Chess, winPctWhite, PIECE_VALUES };

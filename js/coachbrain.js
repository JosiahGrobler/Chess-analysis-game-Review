// The coach's reasoning when you push back: it checks your idea with Stockfish (deeper than the review),
// then either admits you're right or shows, move by move, why its move still holds.
// Also: general coaching from your 50-game check and puzzle results.
import { Chess } from '../vendor/chess.js';
import { plainMove } from './coach.js';
import { describeMove } from './narrate.js';
import { winPctFor } from './winmath.js';
import { evalPosition } from './analysis.js';
import { uciLineToSan } from './pgn.js';
import { lineMaterial } from './why.js';
import { THEME_INFO, weakThemes, topHabits, TAG_THEMES } from './train.js';
import { TAG_INFO } from './habits.js';

const cap = (s) => (s ? s[0].toUpperCase() + s.slice(1) : s);
const NAMES = { n: 'knight', b: 'bishop', r: 'rook', q: 'queen', k: 'king', p: 'pawn' };
const WORD_PIECE = { knight: 'n', horse: 'n', night: 'n', bishop: 'b', rook: 'r', castle: 'r', tower: 'r', queen: 'q', king: 'k', pawn: 'p' };
export const DEEP = { depth: 16, movetime: 3000 };

/** Does the message push back on the coach? ("I disagree", "but that loses my bishop", "I think Nf3 is better") */
export function isArgument(q) {
  const t = String(q || '').toLowerCase();
  return /disagree|don'?t agree|do not agree|not (a )?good (move|idea|suggestion)|you'?re wrong|you are wrong|that'?s wrong|that is wrong|makes no sense|doesn'?t make sense|i think .*(better|good|wins|works)|i feel|i believe|wouldn'?t .* better|isn'?t .* better|why not just|but (then|what about|if|that|it|he|she|they)|that loses|that drops|it loses|it hangs|that hangs|no,? |nope|are you sure|really\?|i still think|\bif i (didn'?t|did not|don'?t|hadn'?t|had not)\b|otherwise|\bbecause\b|the reason|my idea|i wanted to|i was trying|i played (it|that)|my move (was|is) (fine|ok|good|better|right)|not (that|so) bad/.test(t);
}

/** Find a move in text, for the given position (same rules as the chat's move reader). */
export function findMove(fen, text, parseMoveText) {
  try { return parseMoveText(fen, text); } catch { return null; }
}

function san(fen, uci) { try { return new Chess(fen).move({ from: uci.slice(0, 2), to: uci.slice(2, 4), promotion: uci[4] || undefined }).san; } catch { return null; } }
function after(fen, uci) { try { const c = new Chess(fen); c.move({ from: uci.slice(0, 2), to: uci.slice(2, 4), promotion: uci[4] || undefined }); return c; } catch { return null; } }
function words(fen, pv, n = 4) { return uciLineToSan(fen, pv || [], n).map((x) => plainMove(x.san)); }
/** "they play bishop to c3, you play rook to c8, ..." so it's always clear whose move it is. */
function turnWords(fen, pv, n, color) {
  return uciLineToSan(fen, pv || [], n).map((x) => `${x.color === color ? 'you play' : 'they play'} ${plainMove(x.san)}`);
}
function lineText(ws) { return ws.length <= 1 ? (ws[0] || '') : `${ws.slice(0, -1).join(', ')} and then ${ws[ws.length - 1]}`; }
function pawns(d) { return d >= 9 ? 'a queen' : d >= 5 ? 'a rook' : d >= 3 ? 'a piece' : d >= 2 ? 'two pawns' : 'a pawn'; }

async function winAfter(startFen, prefix, fen, uci, color, level) {
  const c = after(fen, uci);
  if (!c) return null;
  if (c.isCheckmate()) return { win: 100, pv: [] };
  if (c.isDraw()) return { win: 50, pv: [] };
  const r = await evalPosition(startFen, prefix.concat([uci]), c.fen(), level, { multipv: 1, spec: DEEP });
  return r.lines[0] ? { win: winPctFor(r.lines[0].ev, color), pv: r.lines[0].pv } : null;
}

/**
 * Argue about a position. pos = { startFen, prefix (UCI moves from startFen), fen, color (side to move),
 * suggested (the coach's move, UCI) }. Works out what the person means:
 *  - another move for this position ("I think knight to f3 is better")
 *  - a reply the opponent could play after the coach's move ("but then they take my bishop")
 * and checks it deeply. Returns { text, facts, conceded, newBest }.
 */
export async function argue(pos, question, { level = 'balanced', parseMoveText, namedMoveProblem = null } = {}) {
  const { startFen, prefix = [], fen, color, suggested } = pos;
  const t = String(question || '').toLowerCase();
  const sugSan = suggested ? san(fen, suggested) : null;
  const sugWords = sugSan ? plainMove(sugSan) : null;
  // the honest, deeper look at the position first
  const top = await evalPosition(startFen, prefix, fen, level, { multipv: 3, spec: DEEP });
  const lines = top.lines.map((l) => ({ uci: l.pv[0], pv: l.pv, win: winPctFor(l.ev, color) })).filter((l) => l.uci);
  if (!lines.length) return { text: 'There are no moves to check in this position.', facts: [] };
  const bestWin = lines[0].win;
  let sug = suggested ? lines.find((l) => l.uci === suggested) : null;
  if (suggested && !sug) { const w = await winAfter(startFen, prefix, fen, suggested, color, level); if (w) sug = { uci: suggested, pv: [suggested, ...w.pv], win: w.win }; }

  // 1. their own move for this position
  if (namedMoveProblem) { const np = namedMoveProblem(fen, question); if (np) return { conceded: false, text: np, facts: [np] }; }
  let theirs = findMove(fen, question, parseMoveText);
  if (!theirs && pos.played && pos.played !== suggested && /\bmy move\b|what i played|my choice|mine (was|is)|i played|move i (made|played)/.test(t)) {
    try { theirs = new Chess(fen).move({ from: pos.played.slice(0, 2), to: pos.played.slice(2, 4), promotion: pos.played[4] || undefined }); } catch { theirs = null; }
  }
  if (theirs && (theirs.from + theirs.to + (theirs.promotion || '')) !== suggested) {
    const u = theirs.from + theirs.to + (theirs.promotion || '');
    const w = await winAfter(startFen, prefix, fen, u, color, level);
    if (!w) return { text: 'I couldn\'t check that move.', facts: [] };
    const ref = sug ? sug.win : bestWin;
    const diff = ref - w.win;
    const tw = plainMove(theirs.san);
    const reply = words(after(fen, u).fen(), w.pv, 4);
    const replyT = turnWords(after(fen, u).fen(), w.pv, 4, color);
    const mat = (lineMaterial(fen, [u, ...w.pv.slice(0, 6)], color, 7) || {}).net || 0;
    const sugMat = sug ? ((lineMaterial(fen, sug.pv.slice(0, 7), color, 7) || {}).net || 0) : 0;
    if (diff <= 3) {
      return {
        conceded: true, newBest: u, show: [{ label: `Show ${tw}`, fen, uci: [u, ...w.pv] }],
        text: `You're right. I checked ${tw} more deeply, and it's just as good as ${sugWords || 'my move'}${diff < -3 ? ' (actually a little better)' : ''}. Either move is fine here, so don't count this one against you.`,
        facts: [`Deep check: ${tw} is as good as ${sugWords}. The coach agrees with the player.`],
      };
    }
    if (diff <= 8) {
      return {
        conceded: false, show: [{ label: `Show ${tw}`, fen, uci: [u, ...w.pv] }, sug ? { label: `Show ${sugWords}`, fen, uci: sug.pv } : null].filter(Boolean),
        text: `Fair point: ${tw} is playable, only a little worse than ${sugWords || 'the engine\'s move'}. ${replyT.length ? `After it, ${lineText(replyT)}.` : ''} ${sugWords ? `${cap(sugWords)} is a bit more precise, but your idea isn't a mistake.` : ''}`.replace(/\s+/g, ' ').trim(),
        facts: [`Deep check: ${tw} is slightly worse (${Math.round(diff)} percent) than ${sugWords}.`],
      };
    }
    const why = mat - sugMat <= -1 ? ` In that line you end up ${pawns(sugMat - mat)} down compared to ${sugWords || 'the better move'}.`
      : ` Stockfish gives you about ${Math.round(w.win)}% winning chances there, against ${Math.round(ref)}% with ${sugWords || 'the better move'}.`;
    return {
      conceded: false, show: [{ label: `Show ${tw}`, fen, uci: [u, ...w.pv] }, sug ? { label: `Show ${sugWords}`, fen, uci: sug.pv } : null].filter(Boolean),
      text: `I checked ${tw} properly, and I still prefer ${sugWords || 'the engine\'s move'}. After ${tw}, ${replyT.length ? lineText(replyT) : 'they have a strong reply'}.${why} If you see something I'm missing, tell me the move you're worried about.`.replace(/\s+/g, ' ').trim(),
      facts: [`Deep check: ${tw} is clearly worse than ${sugWords}. Reply line: ${lineText(reply)}.`],
    };
  }

  // 2. a reply after the coach's move ("but then they can take my bishop")
  if (suggested && sug) {
    const B = after(fen, suggested);
    let reply = findMove(B.fen(), question, parseMoveText);
    const aboutCapture = /\b(take|takes|taking|capture|grab|lose|loses|losing|hang|hangs|drop|drops|win|wins|safe|attack|attacks)\b|\b(knight|horse|bishop|rook|castle|queen|pawn|king)\b/.test(t);
    if (!reply && aboutCapture) {
      const pm = t.match(/\b(knight|horse|bishop|rook|castle|queen|pawn|king)\b/);
      const want = pm ? WORD_PIECE[pm[1]] : null;
      const caps = B.moves({ verbose: true }).filter((x) => x.captured && (!want || x.captured === want));
      const V = { p: 1, n: 3, b: 3, r: 5, q: 9, k: 0 };
      reply = caps.sort((a, b) => V[b.captured] - V[a.captured])[0] || null;
      if (!reply && want) {
        return { conceded: false, show: [{ label: `Show ${sugWords}`, fen, uci: sug.pv }], text: `I checked: after ${sugWords}, nothing of theirs can take your ${NAMES[want]}, so it's safe.`, facts: [`After ${sugWords}, the ${NAMES[want]} can't be taken.`] };
      }
    }
    if (reply) {
      const ru = reply.from + reply.to + (reply.promotion || '');
      const rw = plainMove(reply.san);
      const C = after(B.fen(), ru);
      let win = null, pv = [];
      if (C.isCheckmate()) win = 0;
      else {
        const r = await evalPosition(startFen, prefix.concat([suggested, ru]), C.fen(), level, { multipv: 1, spec: DEEP });
        if (r.lines[0]) { win = winPctFor(r.lines[0].ev, color); pv = r.lines[0].pv; }
      }
      const ans = turnWords(C.fen(), pv, 3, color);
      const net = (lineMaterial(fen, [suggested, ru, ...pv.slice(0, 5)], color, 7) || {}).net || 0;
      if (win != null && win >= sug.win - 8) {
        const res = net >= 1 ? `, and you come out ${pawns(net)} ahead` : net <= -1 ? '. Even though you give back some material, your position stays good' : ', and material stays level';
        return {
          conceded: false, show: [{ label: `Show ${sugWords}, ${rw}`, fen, uci: [suggested, ru, ...pv] }],
          text: `Good thinking, but I checked ${rw} after ${sugWords}. It doesn't work for them: ${ans.length ? lineText(ans) : 'you have a good answer'}${res}. So I still think ${sugWords} is right here.`,
          facts: [`After ${sugWords} and ${rw}, the answer is ${lineText(ans)}. ${sugWords} still holds.`],
        };
      }
      // they found a real problem: admit it and give the better plan
      const alt = lines.find((l) => l.uci !== suggested);
      const altWords = alt ? plainMove(san(fen, alt.uci)) : null;
      return {
        conceded: true, newBest: alt ? alt.uci : null,
        show: [{ label: `Show ${rw}`, fen, uci: [suggested, ru, ...pv] }, alt ? { label: `Show ${altWords}`, fen, uci: alt.pv } : null].filter(Boolean),
        text: `You're right, I didn't see that. After ${sugWords}, ${rw} is a real problem${ans.length ? `: the best you have is ${lineText(ans)}` : ''}. Good catch.${altWords ? ` So the better plan here is ${altWords}${alt.pv.length > 2 ? `: ${lineText(turnWords(fen, alt.pv, 4, color))}` : ''}.` : ''}`,
        facts: [`The player found a real problem with ${sugWords}: ${rw}. Better: ${altWords}.`],
      };
    }
  }

  // 3. nothing concrete to check yet
  const bw = sug ? plainMove(san(fen, sug.uci)) : plainMove(san(fen, lines[0].uci));
  const bl = lineText(turnWords(fen, (sug || lines[0]).pv, 5, color));
  return {
    conceded: false, show: [{ label: `Show ${bw}`, fen, uci: (sug || lines[0]).pv }],
    text: `Let's check it together. Tell me the move you'd rather play, or the reply you're worried about, for example "what if they take my bishop?". Here's why I like ${bw}. The main line goes: ${bl}.`,
    facts: [`Main line: ${bl}.`],
  };
}

/** What to train, from the 50-game check and puzzle results, in plain words. */
export function trainingAdvice(report, plan, stats) {
  const out = [];
  if (!report) return 'Run "Check my last 50 games" in the Puzzles tab first. Then I can tell you exactly which kinds of mistakes you repeat and which puzzles fix them.';
  const top = plan[0];
  const habits = topHabits(report, TAG_INFO).slice(0, 3).map((p) => `${p.title.toLowerCase()} (in ${p.games} of ${report.games} games)`);
  if (habits.length) out.push(`From your last ${report.games} games, your biggest habits are ${habits.length > 1 ? habits.slice(0, -1).join(', ') + ' and ' + habits[habits.length - 1] : habits[0]}.`);
  if (top) out.push(`So start with ${top.name.toLowerCase()} puzzles: ${top.what.toLowerCase()}${top.reasons[0] && top.reasons[0].tag && TAG_INFO[top.reasons[0].tag] ? ` That directly trains "${TAG_INFO[top.reasons[0].tag].title.toLowerCase()}".` : ''}`);
  if (plan[1]) out.push(`After that: ${plan.slice(1, 3).map((p) => p.name.toLowerCase()).join(' and ')}.`);
  if (stats && stats.games >= 10) {
    const weak = weakThemes(stats).slice(0, 2).filter((w) => w.rate < 0.6);
    if (weak.length) out.push(`In your puzzles so far, you solve ${weak.map((w) => `${THEME_INFO[w.theme] ? THEME_INFO[w.theme].name.toLowerCase() : w.theme} ${w.rate === 0 ? `0 of ${w.n}` : `${Math.round(w.rate * w.n)} of ${w.n}`} times without help`).join(' and ')}. Keep at those.`);
    out.push(`Your puzzle rating is ${stats.rating}.`);
  }
  if (report.weakestPhase != null && report.phases[report.weakestPhase].accuracy != null) out.push(`Your weakest part of the game is the ${report.phases[report.weakestPhase].name} (${Math.round(report.phases[report.weakestPhase].accuracy)}% accuracy).`);
  out.push('Ten puzzles a day in your weak themes is worth more than fifty random ones.');
  return out.join(' ');
}

/** Explain the best move in a position (for a puzzle or a practice position). */
export async function explainPosition(pos, { level = 'balanced', moveUci = null } = {}) {
  const { startFen, prefix = [], fen, color } = pos;
  let uci = moveUci, pv = null;
  if (!uci) {
    const r = await evalPosition(startFen, prefix, fen, level, { multipv: 1, spec: DEEP });
    if (!r.lines[0]) return 'I couldn\'t find a move here.';
    uci = r.lines[0].pv[0]; pv = r.lines[0].pv;
  } else {
    const w = await winAfter(startFen, prefix, fen, uci, color, level);
    pv = [uci, ...((w && w.pv) || [])];
  }
  const d = describeMove(fen, uci, color);
  const ws = words(fen, pv, 1);
  const tw = turnWords(fen, pv, 5, color);
  const net = (lineMaterial(fen, pv.slice(0, 7), color, 7) || {}).net || 0;
  const res = net >= 9 ? 'You win a queen\'s worth of material.' : net >= 5 ? 'You win a rook\'s worth of material.' : net >= 3 ? 'You win a piece.' : net >= 1 ? 'You win material.' : '';
  return `${cap(ws[0] || plainMove(san(fen, uci)))}. ${d ? d.text.replace(/^You (move|take|castle)s? the \w+ to [a-h][1-8]\.\s*/, '') : ''} ${tw.length > 1 ? `The line goes: ${lineText(tw)}.` : ''} ${res}`.replace(/\s+/g, ' ').trim();
}

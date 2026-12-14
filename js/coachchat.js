// Talk to your coach: answers questions about a move.
// Stockfish and the board checks are the source of truth. The facts are gathered here, then either
//  - the AI coach (if downloaded) puts them into friendly words, or
//  - the built-in coach answers from the same facts with simple templates.
// The AI is told to use only these facts, so it can't make up chess moves.
import { Chess } from '../vendor/chess.js';
import { explainMove, plainMove } from './coach.js';
import { describeMove, narrateLine } from './narrate.js';
import { describeWin, winPctFor, LABELS } from './winmath.js';
import { evalPosition } from './analysis.js';
import { milestone } from './levels.js';
import { TAG_INFO } from './habits.js';

const cap = (s) => (s ? s[0].toUpperCase() + s.slice(1) : s);
const NAMES = { n: 'knight', b: 'bishop', r: 'rook', q: 'queen', k: 'king', p: 'pawn' };
const WORD_PIECE = { knight: 'n', horse: 'n', night: 'n', bishop: 'b', rook: 'r', castle: 'r', tower: 'r', queen: 'q', king: 'k', pawn: 'p' };

/**
 * Find a move the user typed or said, in a position. Understands "Nf3", "knight to f3", "knight f3",
 * "bishop takes c4", "pawn e4", "e4", "castle", "castle kingside/queenside". Returns a chess.js move or null.
 */
export function parseMoveText(fen, text) {
  let c;
  try { c = new Chess(fen); } catch { return null; }
  const legal = c.moves({ verbose: true });
  const t = String(text || '').toLowerCase();
  // 1. plain chess notation anywhere in the text
  const sanTokens = String(text || '').match(/\b(O-O-O|O-O|0-0-0|0-0|[NBRQK]?[a-h]?[1-8]?x?[a-h][1-8](?:=[NBRQ])?)[+#]?/g) || [];
  for (const tok of sanTokens) {
    if (/^[a-h][1-8][+#]?$/.test(tok)) continue; // a bare square: decide below, after piece words
    const clean = tok.replace(/0/g, 'O').replace(/[+#]$/, '');
    const m = legal.find((x) => x.san.replace(/[+#]$/, '') === clean);
    if (m) return m;
  }
  // 2. castling in words
  if (/castl/.test(t)) {
    const long = /queen ?side|long/.test(t);
    const m = legal.find((x) => x.flags.includes(long ? 'q' : 'k'));
    if (m) return m;
  }
  // 3. "<piece> (to|takes|on|x)? <square>"
  const words = t.replace(/[^a-z0-9 ]/g, ' ');
  const re = /\b(knight|horse|night|bishop|rook|tower|queen|king|pawn)\b[^a-h]*?\b([a-h][1-8])\b/g;
  let mm;
  while ((mm = re.exec(words))) {
    const piece = WORD_PIECE[mm[1]];
    const to = mm[2];
    const cands = legal.filter((x) => x.piece === piece && x.to === to);
    if (cands.length >= 1) return cands[0];
  }
  // 4. a bare square: the only piece that can go there (pawn first)
  const sq = words.match(/\b([a-h][1-8])\b/g) || [];
  for (const s of sq) {
    const cands = legal.filter((x) => x.to === s);
    const pawn = cands.find((x) => x.piece === 'p');
    if (pawn) return pawn;
    if (cands.length === 1) return cands[0];
  }
  return null;
}

/** What is the question about? */
export function intentOf(q) {
  const t = String(q || '').toLowerCase();
  if (/what (if|about)|instead of|could i (have )?play|can i play|should i (have )?play .+\?|is .+ (good|bad|ok)|how about/.test(t)) return 'whatif';
  if (/\bwhy\b|what('?s| is| was) wrong|bad move|explain|mistake|blunder|inaccura/.test(t)) return 'why';
  if (/better|best|should (i|have)|instead|right move|correct move/.test(t)) return 'better';
  if (/plan|idea|next|now what|what now|strateg|what do i do/.test(t)) return 'plan';
  if (/opening/.test(t)) return 'opening';
  if (/improve|get better|practi|train|rating|level|elo/.test(t)) return 'improve';
  return 'general';
}

/** Everything we know about move p, in plain words, for the coach to talk about. */
export function moveFacts(game, review, p, perspective, report) {
  const ply = game.plies[p];
  const m = review.moves[p];
  const ex = explainMove(game, review, p, perspective, report, { short: true });
  const facts = [];
  const mover = ply.color;
  const played = plainMove(ply.san);
  facts.push(`Move ${Math.floor(p / 2) + (Number(game.startFen.split(' ')[5]) || 1)}: the player played ${played}.`);
  facts.push(`Grade: ${LABELS[m.cls] ? LABELS[m.cls].name : m.cls}${m.human === 'kept_queens' ? ' (the engine wanted a queen trade, but keeping queens is a fine human choice)' : m.human === 'nitpick' ? ' (only a tiny engine preference, nothing lost)' : ''}.`);
  if (ex.why) facts.push(`Why: ${ex.why}`);
  if (m.bestUci && m.bestUci !== ply.uci) {
    const d = describeMove(ply.before, m.bestUci, perspective);
    facts.push(`Better move: ${ex.bestSan ? plainMove(ex.bestSan) : 'see the green arrow'}${d ? ` (${d.text.replace(/\.$/, '')})` : ''}.`);
    const line = narrateLine(ply.before, m.bestPv.slice(0, 4), perspective, 4);
    if (line.length > 1) facts.push(`Best line in words: ${line.map((s) => s.text).join(' ')}`);
  }
  if (m.replyPv && m.replyPv[0]) {
    const r = describeMove(ply.after, m.replyPv[0], perspective);
    if (r) facts.push(`Opponent's best answer now: ${r.text}`);
  }
  facts.push(`Before the move ${describeWin(review.whiteWins[p])}; after it ${describeWin(review.whiteWins[p + 1])}.`);
  for (const t of m.tags || []) { const info = TAG_INFO[t.tag]; if (info && info.tip) { facts.push(`Coaching tip: ${info.tip}`); break; } }
  if (review.opening) facts.push(`Opening: ${review.opening.replace(/^[A-E]\d\d /, '')}.`);
  const rating = mover === 'w' ? game.white.rating : game.black.rating;
  const ms = milestone(rating);
  if (ms) facts.push(`Player rating ${rating} (${ms.level.name}). Key focus for this level: ${ms.level.focus[0]}`);
  return { facts, ex, m, ply };
}

/** Check a move the user asks about with Stockfish, and describe the result. */
export async function checkMoveFacts(game, review, p, move, level, perspective) {
  const ply = game.plies[p];
  const m = review.moves[p];
  const mover = ply.color;
  const c = new Chess(ply.before);
  const mv = c.move({ from: move.from, to: move.to, promotion: move.promotion || undefined });
  let afterWin;
  if (c.isCheckmate()) afterWin = 100;
  else if (c.isDraw()) afterWin = 50;
  let reply = null;
  if (afterWin == null) {
    const prefix = game.plies.slice(0, p).map((x) => x.uci).concat([mv.from + mv.to + (mv.promotion || '')]);
    const r = await evalPosition(game.startFen, prefix, c.fen(), level, { multipv: 1 });
    afterWin = r.lines[0] ? winPctFor(r.lines[0].ev, mover) : 50;
    reply = r.lines[0] ? r.lines[0].pv : null;
  }
  const loss = Math.max(0, m.bestWin - afterWin);
  const verdict = mv.lan === m.bestUci || loss < 2 ? 'as good as the best move' : loss < 5 ? 'a good move' : loss < 10 ? 'playable, but a bit worse than the best move' : loss < 20 ? 'a mistake' : 'a big mistake';
  const d = describeMove(ply.before, mv.from + mv.to + (mv.promotion || ''), perspective);
  const what = d ? d.text.replace(/^You (move|take|castle)s? /, (x, v) => `It ${v}s `).replace(/^It castles/, 'It castles') : '';
  const whatUseful = what && !/^It moves the \w+ to [a-h][1-8]\.$/.test(what) ? what : '';
  let answerText = null;
  if (reply && reply[0]) { const rd = describeMove(c.fen(), reply[0], perspective); if (rd) answerText = rd.text.replace(/^Your opponent /, 'They ').replace(/^They (\w+)/, (x, v) => `They would ${v.replace(/s$/, '')}`); }
  const compare = afterWin > m.afterWin + 3 ? 'better than what you played' : afterWin < m.afterWin - 3 ? 'worse than what you played' : 'about the same as what you played';
  const facts = [`The player asks about ${plainMove(mv.san)} instead.`, `Stockfish says ${plainMove(mv.san)} is ${verdict}, ${compare}.`];
  if (d) facts.push(`What it does: ${d.text}`);
  if (answerText) facts.push(`The opponent's best answer to it: ${answerText}`);
  return { facts, verdict, compare, what: whatUseful, answerText, san: mv.san, loss };
}

/** The built-in coach's answer (no AI needed), straight from the facts. */
export function basicAnswer(intent, ctx) {
  const { ex, m, ply, check, ms, game, review } = ctx;
  const best = ex.bestSan ? plainMove(ex.bestSan) : null;
  switch (intent) {
    case 'whatif':
      if (!check) return ctx.unclear
        ? 'I can\'t find that move in this position. It may not be possible here. Try another one, for example "what about knight to f3?".'
        : 'Tell me the move, for example "what about knight to f3?", and I\'ll check it with Stockfish.';
      return [`${cap(plainMove(check.san))} is ${check.verdict}, ${check.compare}.`, check.what, check.answerText].filter(Boolean).join(' ');
    case 'why':
      return ex.why || ex.text;
    case 'better':
      if (!best || m.bestUci === ply.uci) return `${cap(plainMove(ply.san))} was already the best move here. Nice!`;
      return `${cap(best)} was the better move. ${ctx.bestDesc || ''} Tap "Explain it to me" to watch it on the board.`.replace(/\s+/g, ' ').trim();
    case 'plan':
      return `${cap(describeWin(review.whiteWins[ctx.p + 1]))}. ${best && m.bestUci !== ply.uci ? `The key idea was ${best}. ` : ''}${ms ? `For your level, the most important habit is: ${ms.level.focus[0]}` : 'Keep developing your pieces, keep your king safe, and check for your opponent\'s threats every move.'}`;
    case 'opening':
      return review.opening
        ? `This game was a ${review.opening.replace(/^[A-E]\d\d /, '')}. In any opening: get your knights and bishops out, control the centre, castle early, and don't move the queen out too soon.`
        : 'In the opening: get your knights and bishops out, control the centre, castle early, and don\'t bring the queen out too soon.';
    case 'improve':
      return ms ? `You're at ${ms.level.name} level. ${ms.next ? `To reach ${ms.next}: ` : ''}${ms.level.focus.join(' ')}` : 'Play longer games, review every loss, and before each move ask: what is my opponent threatening?';
    default:
      return `${ex.text} You can ask me "why?", "what was better?", "what's the plan?" or "what about knight to f3?".`;
  }
}

/** The messages for the AI coach. */
export function aiMessages(question, facts, history = [], level = null) {
  const system = [
    'You are a warm, encouraging chess coach talking to a young player' + (level ? ` rated about ${level}` : '') + '.',
    'Use ONLY the FACTS below. Never invent moves, squares, pieces or evaluations that are not in the FACTS.',
    'If the FACTS do not answer the question, say so simply and suggest asking "what about <move>?" so the engine can check it.',
    'Talk like a real coach: short (2 to 4 sentences), simple words, one clear idea and one practical tip.',
    'Write moves in words like "knight to f3", never in chess notation. No lists, no headings.',
  ].join(' ');
  return [
    { role: 'system', content: `${system}\n\nFACTS:\n- ${facts.join('\n- ')}` },
    ...history.slice(-4),
    { role: 'user', content: question },
  ];
}

/** Light safety check on what the AI wrote: no notation and no squares that aren't in the facts. */
export function cleanAiAnswer(text, facts) {
  let t = String(text || '').replace(/\*\*?|#+ /g, '').trim();
  const known = new Set((facts.join(' ').match(/\b[a-h][1-8]\b/g) || []));
  const squares = t.match(/\b[a-h][1-8]\b/g) || [];
  const invented = squares.filter((s) => !known.has(s));
  if (invented.length) return null; // the AI mentioned a square the engine never talked about: don't trust it
  t = t.replace(/\b(O-O-O|O-O|[NBRQK][a-h]?[1-8]?x?[a-h][1-8](?:=[NBRQ])?[+#]?)/g, (s) => plainMove(s));
  return t || null;
}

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
import { groundAnswer } from './ground.js';
import { uciLineToSan } from './pgn.js';
import { lineMaterial } from './why.js';
import { PIECE_VALUES as PV } from './util.js';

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
    const long = /queen ?side|long/.test(t), short = /king ?side|short/.test(t);
    const m = legal.find((x) => x.flags.includes(long ? 'q' : 'k')) || (!long && !short ? legal.find((x) => x.flags.includes('q')) : null);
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
  // a piece was named but it can't go to that square: don't guess another piece
  if (/\b(knight|horse|night|bishop|rook|tower|queen|king)\b[^a-h]*?\b[a-h][1-8]\b/.test(words)) return null;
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
  if (/\bmy (knight|horse|bishop|rook|castle|queen|pawn|king|piece)\b|\bhang|\bleave (it|my|the)\b|lose (my|the)\b|they (can )?(take|capture|grab)|(take|capture|grab)s? my|is (my|it|that) safe|unprotected|undefended|what if they|but then (they|he|she)|wouldn'?t (they|he|she)|then (they|he|she) (take|play|capture)/.test(t)) return 'worry';
  if (/\bwhy not\b|why (didn'?t|couldn'?t|can'?t|cant|shouldn'?t) i\b/.test(t)) return 'whatif';
  if (/\bwhy\b/.test(t)) return 'why';
  if (/what (if|about)|instead of|could i (have )?play|can i play|should i (have )?play .+\?|is .+ (good|bad|ok)|how about/.test(t)) return 'whatif';
  if (/\bwhy\b|what('?s| is| was) wrong|bad move|explain|mistake|blunder|inaccura/.test(t)) return 'why';
  if (/get better|improve (my|at)|how (do|can) i improve|practi[cs]e|train/.test(t)) return 'improve';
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
  facts.push(`Grade: ${LABELS[m.cls] ? LABELS[m.cls].name : m.cls}${m.human === 'kept_queens' ? ' (the engine wanted a queen trade, but keeping queens is a fine human choice)' : m.human === 'nitpick' ? ' (only a tiny engine preference, nothing lost)' : m.human === 'still_winning' ? ' (still clearly winning, the engine only slightly prefers another move)' : m.human === 'still_losing' ? ' (the position was already difficult; this changes nothing real)' : ''}.`);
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
  const what = d ? d.text.replace(/^You (move|take|castle)s? /, (x, v) => `It ${v}s `).replace(/^It castles/, 'It castles').replace(/^It moves the \w+ to [a-h][1-8]\.\s*/, '') : '';
  const whatUseful = what && !/^It moves the \w+ to [a-h][1-8]\.$/.test(what) ? what : '';
  let answerText = null;
  if (reply && reply[0]) { const rd = describeMove(c.fen(), reply[0], perspective); if (rd) answerText = rd.text.replace(/^Your opponent /, 'They ').replace(/^They (\w+)/, (x, v) => `They would ${v.replace(/s$/, '')}`); }
  const compare = afterWin > m.afterWin + 3 ? 'better than what you played' : afterWin < m.afterWin - 3 ? 'worse than what you played' : 'about the same as what you played';
  const facts = [`The player asks about ${plainMove(mv.san)} instead.`, `Stockfish says ${plainMove(mv.san)} is ${verdict}, ${compare}.`];
  if (d) facts.push(`What it does: ${d.text}`);
  if (answerText) facts.push(`The opponent's best answer to it: ${answerText}`);
  const uci = mv.from + mv.to + (mv.promotion || '');
  return { facts, verdict, compare, what: whatUseful, answerText, san: mv.san, loss, line: [uci, ...(reply || [])] };
}

/**
 * "But then they take my bishop?" Checks the worry with Stockfish in the position after the better move
 * (or after the played move, when that was already the best). Finds the reply they mean: a move they
 * name, or a capture of the piece they mention, or the most valuable capture available.
 */
export async function worryFacts(game, review, p, question, level, perspective) {
  const ply = game.plies[p];
  const m = review.moves[p];
  const color = ply.color;
  const useBest = m.bestUci && m.bestUci !== ply.uci;
  const firstUci = useBest ? m.bestUci : ply.uci;
  const c0 = new Chess(ply.before);
  let first;
  try { first = c0.move({ from: firstUci.slice(0, 2), to: firstUci.slice(2, 4), promotion: firstUci[4] || undefined }); } catch { return null; }
  const B = c0.fen();
  const t = String(question || '').toLowerCase();
  const legal = c0.moves({ verbose: true });
  // 1. a reply they named ("what if they play bishop takes e7?")
  let reply = parseMoveText(B, question);
  // 2. "my bishop": a capture of that piece
  const pm = t.match(/\bmy (knight|horse|bishop|rook|castle|queen|pawn|king)\b/);
  const want = pm ? WORD_PIECE[pm[1]] : null;
  if (!reply && want) reply = legal.filter((x) => x.captured === want).sort((a, b) => PV[b.captured] - PV[a.captured])[0] || null;
  // 3. any capture of something worth having
  if (!reply && !want) reply = legal.filter((x) => x.captured).sort((a, b) => PV[b.captured] - PV[a.captured])[0] || null;
  const firstWords = plainMove(first.san);
  const intro = useBest ? `after ${firstWords} (the better move)` : `after ${firstWords}`;
  if (!reply) {
    const pieceName = want ? NAMES[want] : 'piece';
    return { facts: [`The player worries about their ${pieceName} ${intro}.`, `Board check: ${intro}, nothing of theirs can take your ${pieceName}.`], answerText: `Good question. ${cap(intro)}, they can't take your ${pieceName} at all, so it's safe.` };
  }
  // the engine's answer to that reply
  let pv = [], win = null;
  const known = m.worry && m.worry.capture === reply.from + reply.to + (reply.promotion || '') && useBest;
  if (known) { pv = m.worry.reply; win = m.worry.win; }
  else {
    const c1 = new Chess(B);
    c1.move({ from: reply.from, to: reply.to, promotion: reply.promotion || undefined });
    if (!c1.isGameOver()) {
      const prefix = game.plies.slice(0, p).map((x) => x.uci).concat([firstUci, reply.from + reply.to + (reply.promotion || '')]);
      const r = await evalPosition(game.startFen, prefix, c1.fen(), level, { multipv: 1 });
      if (r.lines[0]) { pv = r.lines[0].pv.slice(0, 4); win = winPctFor(r.lines[0].ev, color); }
    }
  }
  const afterReply = new Chess(B);
  afterReply.move({ from: reply.from, to: reply.to, promotion: reply.promotion || undefined });
  const ans = uciLineToSan(afterReply.fen(), pv, 3).map((x) => plainMove(x.san));
  const net = (lineMaterial(ply.before, [firstUci, reply.from + reply.to + (reply.promotion || ''), ...pv.slice(0, 5)], color, 7) || {}).net || 0;
  const replyWords = plainMove(reply.san);
  const works = win != null && win < m.bestWin - 8;
  const line = ans.length >= 3 ? `you play ${ans[0]}, they play ${ans[1]}, and you play ${ans[2]}` : ans.length ? `you play ${ans.join(', then ')}` : '';
  const result = net >= 3 ? 'You come out a piece ahead.' : net >= 1 ? 'You come out ahead.' : net <= -3 ? 'You lose material in the end.' : net <= -1 ? 'You end up a pawn down.' : 'Material stays level.';
  const verdict = works ? `That reply is a real problem for you.`
    : net <= -1 ? `But Stockfish says your position stays good anyway, so it's not a real worry.`
    : `That doesn't work well for them.`;
  const text = `${cap(intro)}, if they play ${replyWords}, ${line || 'Stockfish has no good answer'}. ${result} ${verdict}`.replace(/\s+/g, ' ').trim();
  const facts = [`The player asks what happens if the opponent plays ${replyWords} ${intro}.`, `Stockfish's answer: ${line || 'none'}. ${result} ${verdict}`];
  return { facts, answerText: text };
}

/** "Your queen can't go to h5 here." when a named piece can't make the named move, else ''. */
export function namedMoveProblem(fen, text) {
  const words = String(text || '').toLowerCase().replace(/[^a-z0-9 ]/g, ' ');
  const m = /\b(knight|horse|night|bishop|rook|tower|queen|king|pawn)\b[^a-h]*?\b([a-h][1-8])\b/.exec(words);
  if (!m) return '';
  let c; try { c = new Chess(fen); } catch { return ''; }
  const piece = WORD_PIECE[m[1]];
  if (c.moves({ verbose: true }).some((x) => x.piece === piece && x.to === m[2])) return '';
  const name = NAMES[piece];
  const have = c.findPiece({ type: piece, color: c.turn() }).length;
  return have ? `Your ${name} can't go to ${m[2]} in this position. Which move did you mean?` : `You don't have a ${name} that could go to ${m[2]} here. Which move did you mean?`;
}

/**
 * Why castling isn't possible in a position, in plain words, or '' if it is (or the question isn't about castling).
 */
export function castleWhyNot(fen, text) {
  const t = String(text || '').toLowerCase();
  if (!/castl|o-o|0-0/.test(t)) return '';
  let c;
  try { c = new Chess(fen); } catch { return ''; }
  const color = c.turn();
  const long = /queen ?side|long|o-o-o|0-0-0/.test(t);
  const sides = /king ?side|short/.test(t) ? ['k'] : long ? ['q'] : ['k', 'q'];
  const legal = c.moves({ verbose: true });
  if (sides.some((f) => legal.some((x) => x.flags.includes(f)))) return '';
  const rights = (fen.split(' ')[2] || '-');
  const R = { k: color === 'w' ? 'K' : 'k', q: color === 'w' ? 'Q' : 'q' };
  const rank = color === 'w' ? '1' : '8';
  const opp = color === 'w' ? 'b' : 'w';
  const why = sides.map((f) => {
    const side = f === 'k' ? 'kingside' : 'queenside';
    if (!rights.includes(R[f])) {
      const kingHome = c.get('e' + rank);
      return kingHome && kingHome.type === 'k' && kingHome.color === color
        ? `castling ${side} isn't allowed any more because that rook has already moved (or was taken)`
        : `castling isn't allowed any more because the king has already moved`;
    }
    if (c.inCheck()) return `you can't castle while your king is in check`;
    const between = f === 'k' ? ['f', 'g'] : ['b', 'c', 'd'];
    const blocked = between.filter((x) => c.get(x + rank));
    if (blocked.length) return `castling ${side} isn't possible yet because there ${blocked.length > 1 ? 'are pieces' : 'is a piece'} in the way on ${blocked.map((x) => x + rank).join(' and ')}`;
    const path = f === 'k' ? ['f', 'g'] : ['d', 'c'];
    const hit = path.find((x) => c.isAttacked(x + rank, opp));
    if (hit) return `castling ${side} isn't allowed because the king would pass through or land on ${hit + rank}, which the other side attacks`;
    return `castling ${side} isn't possible here`;
  });
  const uniq = [...new Set(why)];
  return cap(uniq.join(', and ')) + '.';
}

/** The built-in coach's answer (no AI needed), straight from the facts. */
export function basicAnswer(intent, ctx) {
  const { ex, m, ply, check, ms, game, review } = ctx;
  const best = ex.bestSan ? plainMove(ex.bestSan) : null;
  switch (intent) {
    case 'worry':
      if (ctx.worry) return ctx.worry.answerText;
      return ex.why || ex.text;
    case 'whatif':
      if (!check && ctx.castle) return ctx.castle;
      if (!check && ctx.moveProblem) return ctx.moveProblem;
      if (!check) return ctx.unclear
        ? 'I can\'t find that move in this position. It may not be possible here. Try another one, for example "what about knight to f3?".'
        : 'Tell me the move, for example "what about knight to f3?", and I\'ll check it with Stockfish.';
      return [`${cap(plainMove(check.san))} is ${check.verdict}, ${check.compare}.`, check.what, check.answerText].filter(Boolean).join(' ');
    case 'why': {
      const named = (String(ctx.question || '').toLowerCase().match(/inaccura|mistake|blunder/) || [])[0];
      const real = { inaccuracy: 'inaccura', mistake: 'mistake', blunder: 'blunder', miss: 'mistake' }[m.cls];
      const gradeName = LABELS[m.cls] ? LABELS[m.cls].name.toLowerCase() : m.cls;
      const fix = named && real !== named ? (real ? `Small correction: this was graded ${/^[aeiou]/.test(gradeName) ? 'an' : 'a'} ${gradeName}, not ${named === 'inaccura' ? 'an inaccuracy' : `a ${named}`}. ` : `Actually, this move wasn't a mistake: it was graded ${gradeName}. `) : '';
      const bestIn = best && (ex.why || '').toLowerCase().includes(best.toLowerCase());
      return fix + [ex.why || ex.text, ctx.bestDesc && best && !bestIn && !/better|stronger/.test(ex.why || '') ? (/^It /.test(ctx.bestDesc) ? ctx.bestDesc.replace(/^It /, `${cap(best)} was better: it `) : `${cap(best)} was better. ${ctx.bestDesc}`) : ''].filter(Boolean).join(' ');
    }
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
    'The BOARD fact lists every piece and its square. Never say a piece is on a square unless the BOARD says so. Never repeat a sentence or idea.',
  ].join(' ');
  return [
    { role: 'system', content: `${system}\n\nFACTS:\n- ${facts.join('\n- ')}` },
    ...history.slice(-4),
    { role: 'user', content: question },
  ];
}

/**
 * Safety check on what the AI wrote: notation turned into words, then every piece, square and move it
 * names is checked against the real board (G from groundFrom), and repeated sentences are dropped.
 * Returns null when the answer can't be trusted (the built-in coach answers instead).
 */
export function cleanAiAnswer(text, facts, G = null) {
  let t = String(text || '').replace(/\*\*?|#+ /g, '').trim();
  t = t.replace(/\b(O-O-O|O-O|[NBRQK][a-h]?[1-8]?x?[a-h][1-8](?:=[NBRQ])?[+#]?)/g, (s) => plainMove(s));
  const knownSquares = new Set((facts.join(' ').match(/\b[a-h][1-8]\b/g) || []));
  const r = groundAnswer(t, G || { boards: [], color: null }, { knownSquares });
  return r.text;
}

/**
 * The AI coach only re-words an answer that was already checked with Stockfish and the board.
 * (A small phone-sized AI can't be trusted to reason about chess itself: it invents pieces.)
 */
export function rewordMessages(answer, question, level = null) {
  return [
    { role: 'system', content: [
      'You are a warm, encouraging chess coach' + (level ? ` for a player rated about ${level}` : '') + '.',
      'Rewrite the CHECKED ANSWER so it sounds friendly and natural, like a real coach talking. Keep its meaning exactly.',
      'Keep every move, piece and square exactly as written. Do not add any new moves, pieces, squares, numbers or chess ideas.',
      'Use 2 to 4 short sentences, simple words, no lists, no quotes, no chess notation. Speak to the player as "you" and call the other player "your opponent".',
    ].join(' ') },
    { role: 'user', content: `The player asked: ${question}\n\nCHECKED ANSWER: ${answer}\n\nRewrite it.` },
  ];
}

const SQS = (t) => new Set((String(t).toLowerCase().match(/\b[a-h][1-8]\b/g) || []));
const NUMS = (t) => new Set((String(t).match(/\b\d+\b/g) || []));
/** Accept the AI's rewording only if it keeps the facts and adds none. Returns the text or null. */
export function checkReword(rewritten, answer, G = null) {
  let t = String(rewritten || '').replace(/\*\*?|#+ |["“”]/g, '').replace(/^(here'?s|sure|okay)[^:]*:\s*/i, '').replace(/\s+/g, ' ').trim();
  t = t.replace(/\b(O-O-O|O-O|[NBRQK][a-h]?[1-8]?x?[a-h][1-8](?:=[NBRQ])?[+#]?)/g, (s) => plainMove(s));
  if (!t) return null;
  const a = SQS(answer), b = SQS(t);
  for (const sq of b) if (!a.has(sq)) return null; // a new square: invented
  if (a.size && [...a].filter((sq) => b.has(sq)).length < Math.ceil(a.size * 0.6)) return null; // dropped the facts
  for (const n of NUMS(t)) if (!NUMS(answer).has(n)) return null; // new numbers
  if (/\b[A-H][1-8]\b|'[^']{2,}'|\bagainst me\b|\bmy opponent\b|\bI said\b|\bour conversation\b|\bboard (wasn't|isn't|is not) shown\b/.test(t)) return null;
  if (t.length > answer.length * 1.6 + 60 || t.length < Math.min(40, answer.length * 0.4)) return null;
  // a move the answer didn't mention ("knight to d5") is a new idea
  const moves = (x) => new Set((x.toLowerCase().match(/\b(pawn|knight|bishop|rook|queen|king)s?\s+(?:to|takes)\s+[a-h][1-8]/g) || []).map((m) => m.replace(/s?\s+(to|takes)\s+/, ' ')));
  const am = moves(answer);
  for (const m of moves(t)) if (!am.has(m)) return null;
  const r = groundAnswer(t, G || { boards: [], color: null }, { knownSquares: a, maxSentences: 5 });
  if (!r.text || r.removed) return null;
  return r.text;
}

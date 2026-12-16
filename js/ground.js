// Keeps the AI coach honest: every piece, square and move it names is checked against the real board.
// A small AI can mix things up ("your strong pawn on e7" when e7 holds a queen). Sentences with a
// claim that isn't true on the board (or in the lines Stockfish gave) are removed, repeated sentences
// are dropped, and if too little is left the built-in coach answers instead.
import { Chess } from '../vendor/chess.js';

const PIECE = { pawn: 'p', pawns: 'p', knight: 'n', knights: 'n', horse: 'n', bishop: 'b', bishops: 'b', rook: 'r', rooks: 'r', castle: 'r', queen: 'q', queens: 'q', king: 'k', kings: 'k' };
const NAME = { p: 'pawn', n: 'knight', b: 'bishop', r: 'rook', q: 'queen', k: 'king' };
const SQ = /\b([a-h][1-8])\b/g;

/** All positions the coach could be talking about: before and after the move, and along the engine's lines. */
export function groundFrom(fen, lines = [], { color = null, extraFens = [] } = {}) {
  const fens = new Set([fen, ...extraFens]);
  for (const line of lines) {
    if (!line || !line.length) continue;
    let c; try { c = new Chess(line.fen || fen); } catch { continue; }
    for (const u of (line.uci || line).slice(0, 8)) {
      try { c.move({ from: u.slice(0, 2), to: u.slice(2, 4), promotion: u[4] || undefined }); } catch { break; }
      fens.add(c.fen());
    }
  }
  const boards = [...fens].map((f) => { try { return new Chess(f); } catch { return null; } }).filter(Boolean);
  return { boards, color };
}

/** The board in words, for the AI's facts: "White: king on g1, queen on d1, ...". */
export function pieceList(fen) {
  let c; try { c = new Chess(fen); } catch { return ''; }
  const side = { w: [], b: [] };
  const order = 'kqrbnp';
  const all = [];
  for (const row of c.board()) for (const x of row) if (x) all.push(x);
  all.sort((a, b) => order.indexOf(a.type) - order.indexOf(b.type));
  for (const x of all) side[x.color].push(`${NAME[x.type]} on ${x.square}`);
  return `White: ${side.w.join(', ')}. Black: ${side.b.join(', ')}.`;
}

function ownerColor(word, me) {
  if (!word) return null;
  const w = word.toLowerCase();
  if (w === 'white') return 'w';
  if (w === 'black') return 'b';
  if (!me) return null;
  const them = me === 'w' ? 'b' : 'w';
  if (/^(your|my|you)$/.test(w)) return me;
  if (/^(their|his|her|the opponent's|opponent's|enemy)$/.test(w)) return them;
  return null;
}

function hasPiece(G, type, sq, col) {
  return G.boards.some((b) => { const x = b.get(sq); return x && x.type === type && (!col || x.color === col); });
}

function canMove(G, type, sq) {
  return G.boards.some((b) => {
    // either side may be "to move" in the sentence: try both by flipping the turn
    for (const f of [b.fen(), flipTurn(b.fen())]) {
      let c; try { c = new Chess(f); } catch { continue; }
      if (c.moves({ verbose: true }).some((m) => m.piece === type && m.to === sq)) return true;
    }
    const x = b.get(sq); return x && x.type === type; // "the queen to e7" when it already stands there
  });
}
function flipTurn(fen) {
  const p = fen.split(' '); p[1] = p[1] === 'w' ? 'b' : 'w'; p[3] = '-';
  return p.join(' ');
}

const OWN = "(white|black|your|my|their|his|her|the opponent's|opponent's|enemy)";
const ADJ = '(?:(?:strong|weak|free|loose|extra|passed|isolated|doubled|backward|central|lonely|undefended|unprotected|defended|protected|important|dangerous|active|big|bad|good|light-squared|dark-squared)\\s+)*';
const PNAME = '(pawns?|knights?|horse|bishops?|rooks?|castle|queens?|kings?)';

/** Problems with one sentence: the false claims it makes about the board. */
export function sentenceProblems(sentence, G) {
  const s = sentence.toLowerCase();
  const bad = [];
  if (!G.boards.length) return bad; // no board to check against: only the known-squares check applies
  // "your strong pawn on e7", "the knight on f6", "black's queen at d8"
  const onRe = new RegExp(`(?:${OWN}(?:'s)?\\s+)?(?:the\\s+|a\\s+)?${ADJ}${PNAME}\\s+(?:on|at|from|sitting on|standing on)\\s+([a-h][1-8])`, 'g');
  for (const m of s.matchAll(onRe)) {
    const col = ownerColor(m[1], G.color), type = PIECE[m[2]];
    if (!hasPiece(G, type, m[3], col)) bad.push(`no ${col ? col + ' ' : ''}${NAME[type]} on ${m[3]}`);
  }
  // "the e4 pawn", "your d5 knight"
  const preRe = new RegExp(`(?:${OWN}(?:'s)?\\s+)?(?:the\\s+)?([a-h][1-8])[- ]${PNAME}`, 'g');
  for (const m of s.matchAll(preRe)) {
    const col = ownerColor(m[1], G.color), type = PIECE[m[3]];
    if (!hasPiece(G, type, m[2], col)) bad.push(`no ${NAME[type]} on ${m[2]}`);
  }
  // "knight to f6", "bishop takes c4", "pawn captures d5", "queen goes to h5"
  const mvRe = new RegExp(`${PNAME}\\s+(?:to|takes|captures|goes to|moves to|jumps to|comes to|lands on|could go to|can go to)\\s+(?:on\\s+)?([a-h][1-8])`, 'g');
  for (const m of s.matchAll(mvRe)) {
    const type = PIECE[m[1]];
    if (!canMove(G, type, m[2])) bad.push(`${NAME[type]} can't go to ${m[2]}`);
  }
  // "takes the pawn on e4" etc. are covered by onRe; "attacks e5" with nothing there and no move is fine
  return bad;
}

const norm = (x) => x.toLowerCase().replace(/[^a-z0-9 ]+/g, ' ').replace(/\s+/g, ' ').trim();
function similar(a, b) {
  const A = new Set(norm(a).split(' ')), B = new Set(norm(b).split(' '));
  if (!A.size || !B.size) return 0;
  let n = 0; for (const w of A) if (B.has(w)) n++;
  return n / Math.min(A.size, B.size);
}
/** One sentence that repeats a long phrase of itself ("…strong pawn on e7… strong pawn on e7") */
function selfRepeats(s) {
  const w = norm(s).split(' ');
  const seen = new Set();
  for (let i = 0; i + 5 <= w.length; i++) { const k = w.slice(i, i + 5).join(' '); if (seen.has(k)) return true; seen.add(k); }
  return false;
}

/**
 * Clean the AI's answer. Returns { text, removed, problems } — text is null when the answer can't be trusted.
 * knownSquares: squares that appear in the Stockfish facts (other bare squares are treated as invented).
 */
export function groundAnswer(raw, G, { knownSquares = null, maxSentences = 4 } = {}) {
  let t = String(raw || '').replace(/\*\*?|#+ |^\s*[-•]\s*/gm, '').replace(/\s+/g, ' ').trim();
  if (!t) return { text: null, removed: 0, problems: ['empty'] };
  const sentences = t.match(/[^.!?]+[.!?]+["')]*|[^.!?]+$/g) || [t];
  const kept = [], problems = [];
  let removed = 0;
  for (let s of sentences) {
    s = s.trim();
    if (!s) continue;
    const p = sentenceProblems(s, G);
    if (knownSquares) {
      for (const sq of s.toLowerCase().match(SQ) || []) {
        const occupied = G.boards.some((b) => b.get(sq));
        if (!knownSquares.has(sq) && !occupied) p.push(`unknown square ${sq}`);
      }
    }
    if (p.length) { problems.push(...p); removed++; continue; }
    if (selfRepeats(s) || kept.some((k) => similar(k, s) >= 0.7)) { removed++; continue; }
    if (s.split(' ').length < 3 && kept.length) continue;
    kept.push(s);
  }
  // half the answer was wrong or repeated: don't trust the rest either
  if (!kept.length || problems.length && removed * 2 >= sentences.length) return { text: null, removed, problems };
  // an unfinished last sentence (the AI ran out of words) is dropped
  if (kept.length > 1 && !/[.!?]["')]*$/.test(kept[kept.length - 1])) kept.pop();
  let out = kept.slice(0, maxSentences).join(' ');
  if (!/[.!?]["')]*$/.test(out)) out += '.';
  return { text: out, removed, problems };
}

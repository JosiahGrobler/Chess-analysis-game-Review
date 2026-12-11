// Reading a game's PGN into a simple list of half-moves (plies) with the position before/after each.
import { Chess } from '../vendor/chess.js';

/** Remove {comments}, (variations), NAGs and the result, then count SAN move tokens; also collect clocks. */
function extractClocks(movetext) {
  const clocks = [];
  let moveCount = 0;
  const re = /\{[^}]*\}|\([^()]*\)|[^\s{}()]+/g;
  let m;
  while ((m = re.exec(movetext))) {
    const tok = m[0];
    if (tok.startsWith('{')) {
      const c = /%clk\s+(\d+):(\d+):(\d+(?:\.\d+)?)/.exec(tok) || /%clk\s+(\d+):(\d+(?:\.\d+)?)()/.exec(tok);
      if (c && moveCount > 0) {
        const secs = c[3] !== '' && c[3] != null
          ? Number(c[1]) * 3600 + Number(c[2]) * 60 + Number(c[3])
          : Number(c[1]) * 60 + Number(c[2]);
        clocks[moveCount - 1] = secs;
      }
      continue;
    }
    if (tok.startsWith('(')) continue;
    if (/^\d+\.+$/.test(tok) || /^\$\d+$/.test(tok) || /^(1-0|0-1|1\/2-1\/2|\*)$/.test(tok)) continue;
    let t = tok.replace(/^\d+\.+/, ''); // "1.e4" style
    if (!t) continue;
    t = t.replace(/[!?]+$/, '');
    if (/^([NBRQK]?[a-h]?[1-8]?x?[a-h][1-8](=?[NBRQ])?|O-O(-O)?|0-0(-0)?)[+#]?$/.test(t)) moveCount++;
  }
  return { clocks, moveCount };
}

/**
 * Parse a PGN. Returns { ok, error, headers, startFen, plies, result }.
 * Each ply: { index, color, san, uci, from, to, piece, captured, promotion, flags, before, after, clock }
 */
export function parsePgn(pgn) {
  if (typeof pgn !== 'string' || !pgn.trim()) return { ok: false, error: 'This game has no moves to show.' };
  const chess = new Chess();
  try {
    chess.loadPgn(pgn, { strict: false });
  } catch (e) {
    // Second try: strip comments (non-greedy, one level at a time) and annotation glyphs.
    let cleaned = pgn;
    for (let i = 0; i < 5 && /\{[^{}]*\}/.test(cleaned); i++) cleaned = cleaned.replace(/\{[^{}]*\}/g, ' ');
    cleaned = cleaned.replace(/[{}]/g, ' ').replace(/\$\d+/g, ' ');
    try {
      chess.loadPgn(cleaned, { strict: false });
    } catch {
      return { ok: false, error: 'This game could not be read (' + String(e.message || e).slice(0, 120) + ').' };
    }
  }
  const headers = chess.getHeaders();
  const hist = chess.history({ verbose: true });
  const startFen = hist.length ? hist[0].before : chess.fen();
  const body = pgn.replace(/^\s*\[[^\]]*\]\s*$/gm, '');
  const { clocks, moveCount } = extractClocks(body);
  const useClocks = moveCount === hist.length;
  const plies = hist.map((mv, i) => ({
    index: i,
    color: mv.color,
    san: mv.san,
    uci: mv.from + mv.to + (mv.promotion || ''),
    from: mv.from,
    to: mv.to,
    piece: mv.piece,
    captured: mv.captured || null,
    promotion: mv.promotion || null,
    flags: mv.flags,
    before: mv.before,
    after: mv.after,
    clock: useClocks && clocks[i] != null ? clocks[i] : null,
  }));
  return { ok: true, headers, startFen, plies, result: headers.Result || '*' };
}

/** Rebuild a game in chess.js up to (and including) ply index `upto` (-1 = start). */
export function chessAt(startFen, plies, upto) {
  const c = new Chess(startFen);
  for (let i = 0; i <= upto && i < plies.length; i++) c.move({ from: plies[i].from, to: plies[i].to, promotion: plies[i].promotion || undefined });
  return c;
}

/** UCI move list -> SAN list from a FEN; stops at the first illegal move. */
export function uciLineToSan(fen, uciMoves, max = 12) {
  const out = [];
  let c;
  try { c = new Chess(fen); } catch { return out; }
  for (const u of (uciMoves || []).slice(0, max)) {
    try {
      const mv = c.move({ from: u.slice(0, 2), to: u.slice(2, 4), promotion: u[4] || undefined });
      out.push({ san: mv.san, uci: u, from: mv.from, to: mv.to, color: mv.color, captured: mv.captured || null, piece: mv.piece, after: mv.after, before: mv.before, promotion: mv.promotion || null });
    } catch { break; }
  }
  return out;
}

/** "1. e4 e5 2. Nf3" style text for a line starting at a FEN. */
export function lineText(fen, sanMoves) {
  const parts = fen.split(' ');
  let moveNo = Number(parts[5]) || 1;
  let turn = parts[1];
  const out = [];
  sanMoves.forEach((san, i) => {
    if (turn === 'w') out.push(`${moveNo}. ${san}`);
    else out.push(i === 0 ? `${moveNo}... ${san}` : san);
    if (turn === 'b') moveNo++;
    turn = turn === 'w' ? 'b' : 'w';
  });
  return out.join(' ');
}

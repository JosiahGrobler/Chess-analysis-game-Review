// The wars are real games of chess, move by move as they were played. White wins every one of them, by checkmate.
// The moves themselves belong to nobody; how they're fought is ours.
export const WARS = [
  { name: 'The Evergreen Game', where: 'Berlin, 1852', moves: 'e2e4 e7e5 g1f3 b8c6 f1c4 f8c5 b2b4 c5b4 c2c3 b4a5 d2d4 e5d4 e1g1 d4d3 d1b3 d8f6 e4e5 f6g6 f1e1 g8e7 c1a3 b7b5 b3b5 a8b8 b5a4 a5b6 b1d2 c8b7 d2e4 g6f5 c4d3 f5h5 e4f6 g7f6 e5f6 h8g8 a1d1 h5f3 e1e7 c6e7 a4d7 e8d7 d3f5 d7e8 f5d7 e8f8 a3e7' },
  { name: 'The Opera Game', where: 'Paris, 1858', moves: 'e2e4 e7e5 g1f3 d7d6 d2d4 c8g4 d4e5 g4f3 d1f3 d6e5 f1c4 g8f6 f3b3 d8e7 b1c3 c7c6 c1g5 b7b5 c3b5 c6b5 c4b5 b8d7 e1c1 a8d8 d1d7 d8d7 h1d1 e7e6 b5d7 f6d7 b3b8 d7b8 d1d8' },
  { name: 'The Immortal Game', where: 'London, 1851', moves: 'e2e4 e7e5 f2f4 e5f4 f1c4 d8h4 e1f1 b7b5 c4b5 g8f6 g1f3 h4h6 d2d3 f6h5 f3h4 h6g5 h4f5 c7c6 g2g4 h5f6 h1g1 c6b5 h2h4 g5g6 h4h5 g6g5 d1f3 f6g8 c1f4 g5f6 b1c3 f8c5 c3d5 f6b2 f4d6 c5g1 e4e5 b2a1 f1e2 b8a6 f5g7 e8d8 f3f6 g8f6 d6e7' },
];
const at = (s) => [s.charCodeAt(0) - 97, s.charCodeAt(1) - 49], id = (f, r) => f + r * 8;
/** Who stands where at the start: { square: { type, side } }. */
export function opening() { const B = new Map(); 'rnbqkbnr'.split('').forEach((t, f) => { B.set(id(f, 0), { type: t, side: 1 }); B.set(id(f, 1), { type: 'p', side: 1 }); B.set(id(f, 6), { type: 'p', side: -1 }); B.set(id(f, 7), { type: t, side: -1 }); }); return B; }
/** May this piece go there? Looks at the way it moves and at what stands in between, not at checks: the games are real, this is the watchman. */
export function legal(B, f0, r0, f1, r1) {
  const m = B.get(id(f0, r0)), to = B.get(id(f1, r1)); if (!m || (to && to.side === m.side)) return false; const x = f1 - f0, y = r1 - r0, a = Math.abs(x), b = Math.abs(y), free = () => { const n = Math.max(a, b), sx = Math.sign(x), sy = Math.sign(y); for (let i = 1; i < n; i++) if (B.has(id(f0 + sx * i, r0 + sy * i))) return false; return true; };
  if (m.type === 'n') return a * b === 2; if (m.type === 'b') return a === b && free(); if (m.type === 'r') return (!a || !b) && free(); if (m.type === 'q') return (a === b || !a || !b) && free(); if (m.type === 'k') return Math.max(a, b) === 1 || (b === 0 && a === 2 && r0 === (m.side > 0 ? 0 : 7) && f0 === 4 && B.get(id(x > 0 ? 7 : 0, r0))?.type === 'r' && free());
  return y * m.side > 0 && (to ? a === 1 && b === 1 : a === 0 && (b === 1 || (b === 2 && r0 === (m.side > 0 ? 1 : 6) && free())));
}
/** Every move of a game with what it does: { m: who, f0, r0, f1, r1, takes, castle, board: who stood where before it }. */
export function record(war) {
  const B = opening(), out = []; for (const u of war.moves.split(' ')) { const [f0, r0] = at(u), [f1, r1] = at(u.slice(2)); if (!legal(B, f0, r0, f1, r1)) throw new Error(`${war.name}: ${u}`); const m = B.get(id(f0, r0)), q = { m, f0, r0, f1, r1, takes: B.get(id(f1, r1)) || null, castle: null, board: new Map(B) }; B.delete(id(f0, r0)); B.set(id(f1, r1), m); if (m.type === 'k' && Math.abs(f1 - f0) === 2) { const a = f1 > f0 ? 7 : 0, b = f1 > f0 ? 5 : 3, k = B.get(id(a, r0)); B.delete(id(a, r0)); B.set(id(b, r0), k); q.castle = { m: k, f0: a, r0, f1: b, r1: r0 }; } out.push(q); }
  out.end = new Map(B); return out;
}
/** The squares a move runs over, without the one it starts from. A knight goes over everybody's head. */
export function way(q) { if (q.m.type === 'n') return [id(q.f1, q.r1)]; const x = q.f1 - q.f0, y = q.r1 - q.r0, n = Math.max(Math.abs(x), Math.abs(y)), l = []; for (let i = 1; i <= n; i++) l.push(id(q.f0 + Math.sign(x) * i, q.r0 + Math.sign(y) * i)); return l; }
/** The game cut into scenes: quiet moves together, every capture by itself. */
export function plan(rec) { const out = []; let quiet = []; const flush = () => { while (quiet.length) out.push({ kind: 'moves', list: quiet.splice(0, 8) }); }; for (const q of rec) { if (q.takes) { flush(); out.push({ kind: 'takes', q }); } else quiet.push(q); } flush(); return out; }
export const square = id;

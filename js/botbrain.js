// How a practice bot thinks. The moves come from three places:
// 1. the opening moves that real Chess.com players of its rating play (data/bots/book.json, counted from their public games),
// 2. Maia3, a small neural network that was trained on people's games and says how likely a player of a given rating is to play each move,
// 3. for the strong bots a look by Stockfish, so that they don't drop pieces more often than players of their rating do.
const CH = { p: 0, n: 1, b: 2, r: 3, q: 4, k: 5 };

/** The board as the network reads it: 64 squares x 12 kinds of piece, always seen from the side to move. */
export function boardTokens(fen) {
  const out = new Float32Array(768), [rows, turn] = fen.split(' '), black = turn === 'b';
  let r = 7, f = 0;
  for (const c of rows) {
    if (c === '/') { r--; f = 0; continue; }
    if (c >= '1' && c <= '8') { f += Number(c); continue; }
    const low = c.toLowerCase(), mine = (c !== low) !== black;
    out[((black ? 7 - r : r) * 8 + f) * 12 + CH[low] + (mine ? 0 : 6)] = 1;
    f++;
  }
  return out;
}

/** Where a move (UCI) stands in the network's list of 4,352 moves. */
export function moveIndex(uci, black) {
  const rank = (c) => (black ? 8 - Number(c) : Number(c) - 1), file = (c) => c.charCodeAt(0) - 97;
  const a = file(uci[0]), b = file(uci[2]);
  return uci[4] ? 4096 + (a * 8 + b) * 4 + 'qrbn'.indexOf(uci[4]) : (rank(uci[1]) * 8 + a) * 64 + rank(uci[3]) * 8 + b;
}

/** Chances for each legal move. temp < 1: steadier than the crowd, > 1: wilder. */
export function moveChances(logits, moves, black, temp = 1) {
  const raw = moves.map((u) => logits[moveIndex(u, black)] / temp), top = Math.max(...raw), e = raw.map((x) => Math.exp(x - top)), sum = e.reduce((a, b) => a + b, 0);
  return moves.map((uci, i) => ({ uci, p: e[i] / sum })).sort((a, b) => b.p - a.p);
}

/** The score the network expects for the side to move, 0 to 1. */
export function expected(value) {
  const top = Math.max(...value), [l, d, w] = Array.from(value, (x) => Math.exp(x - top));
  return (w + d / 2) / (l + d + w);
}

export function draw(list, rnd = Math.random) {
  let r = rnd() * list.reduce((a, b) => a + b.p, 0);
  for (const x of list) { r -= x.p; if (r <= 0) return x; }
  return list[0] || null;
}

/** Moves so unlikely that they are only noise are left out. */
export const trim = (list, floor) => { const ok = list.filter((x) => x.p >= floor * list[0].p); return ok.length ? ok : list.slice(0, 1); };

/** One of the real opening moves for this position, as often as people of this rating play it. Null when it's out of the book. */
export function bookMove(book, elo, key, legal, rnd = Math.random) {
  const at = book && book.bots && book.bots[elo] && book.bots[elo][key];
  if (!at) return null;
  const list = []; for (let i = 0; i < at.length; i += 2) if (legal.includes(at[i])) list.push({ uci: at[i], p: at[i + 1] });
  const x = list.length ? draw(list, rnd) : null;
  return x ? x.uci : null;
}

/** How long the bot seems to think, in seconds. left: its clock (null without a clock). */
export function thinkTime({ elo, ply, options, forced, left, inc = 0, rnd = Math.random }) {
  if (forced || options < 2) return 0.5 + rnd() * 0.5;
  const spread = Math.exp((rnd() + rnd() + rnd() - 1.5) * 1.1);
  if (left == null) return Math.min(4, (ply < 12 ? 0.8 : 1.4) * spread);
  if (left < 15) return Math.min(0.9, 0.25 + rnd() * 0.5 + inc * 0.1);
  const share = left / (ply < 12 ? 110 : 58) + inc * 0.45;
  return Math.max(0.6, Math.min(12, left / 8, share * spread * (0.75 + elo / 5000)));
}

// The 25 practice opponents, one for every 100 rating points. The names and faces are made up; how they play is not:
// maia = the rating given to the network (its own scale, from Lichess) that explains the moves of real Chess.com players of this rating best (tools/bots/fit.mjs).
// Their faces are in one picture, img/bots.webp: five rows of five, 100 to 2500 (tools/paint).
const B = (elo, name, trade, says) => ({ elo, name, trade, says });
export const BOTS = [
  B(100, 'Wilf', 'Stable hand', 'I know how the horse moves. Mostly.'),
  B(200, 'Edmer', 'Ferryman', 'I take what floats past. Same on the board.'),
  B(300, 'Marta', 'Baker', 'Quick game while the bread rises?'),
  B(400, 'Colm', 'Shepherd', 'I lose a sheep now and then. And a bishop.'),
  B(500, 'Greta', 'Innkeeper', 'Everyone who stops here plays me once.'),
  B(600, 'Tove', 'Poacher', 'Leave something lying about and it is mine.'),
  B(700, 'Berit', 'Miller', 'Slow and steady. Until I get bored.'),
  B(800, 'Dunstan', 'Blacksmith', 'Hit it hard, then hit it again.'),
  B(900, 'Lirien', 'Minstrel', 'I know a few pretty openings.'),
  B(1000, 'Rourke', 'Town guard', 'Nobody gets past my gate for free.'),
  B(1100, 'Katla', 'Merchant', 'Every trade has a price. Check yours.'),
  B(1200, 'Theodric', 'Monk', 'I have had long winters to study.'),
  B(1300, 'Sable', 'Smuggler', 'Watch the piece I am not looking at.'),
  B(1400, 'Rolf', 'Squire', 'I train every morning. You?'),
  B(1500, 'Yrsa', 'Huntress', 'I only need you to slip once.'),
  B(1600, 'Lothar', 'Mercenary', 'I am paid to win, not to be polite.'),
  B(1700, 'Ines', 'Duellist', 'Choose your line. I know it too.'),
  B(1800, 'Zoran', 'Spy', 'I saw your plan two moves ago.'),
  B(1900, 'Erasmus', 'Alchemist', 'Small advantages turn to gold.'),
  B(2000, 'Brynja', 'Shieldmaiden', 'Break on my wall, then we talk.'),
  B(2100, 'Casimir', 'Commander', 'You will run out of good moves first.'),
  B(2200, 'Morwenna', 'Oracle', 'I have seen how this one ends.'),
  B(2300, 'Valerian', 'General', 'One loose pawn is enough for me.'),
  B(2400, 'Seraphine', 'Regent', 'Be exact. I will be.'),
  B(2500, 'Aurel', 'The undefeated', 'Come and take it.'),
];
export const CLOCKS = [
  { id: 'free', name: 'No clock', sub: 'Take your time', base: null, inc: 0, tc: '-' },
  { id: '5', name: '5 min', sub: 'Blitz', base: 300, inc: 0, tc: '300' },
  { id: '10', name: '10 + 5', sub: 'Rapid', base: 600, inc: 5, tc: '600+5' },
];
export const botOf = (elo) => BOTS.find((b) => b.elo === elo) || BOTS[0];
/** The bot nearest to a rating, the first choice for somebody who has never played one. */
export const nearest = (rating) => BOTS.reduce((a, b) => (Math.abs(b.elo - rating) < Math.abs(a.elo - rating) ? b : a));

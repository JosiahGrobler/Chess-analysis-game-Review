// Rating levels ("milestones"): what usually holds players back at each Chess.com rating,
// and the few things to work on to break through to the next level.
// Plain coaching text written for this app (no outside service).

export const LEVELS = [
  {
    min: 0, max: 400, name: 'Getting started',
    style: 'Games at this level are decided by pieces left where they can be taken for free, and by missed free pieces.',
    focus: [
      'Before every move, ask: "Can they take anything of mine for free?"',
      'Then ask the same for them: look at every check, capture and threat you have.',
      'Practise checkmating with a queen and king, so winning positions turn into wins.',
    ],
    tags: ['hung_piece', 'missed_free_piece', 'missed_mate', 'stalemate'],
  },
  {
    min: 400, max: 600, name: 'Beginner',
    style: 'Players here still drop pieces in one move, bring the queen out too early and move the same piece again and again.',
    focus: [
      'Get your knights and bishops out and castle in the first 10 moves.',
      'Before taking, count: how many of my pieces attack it, and how many of theirs defend it?',
      'When you are winning, look for checkmate in 2 moves instead of grabbing pawns.',
    ],
    tags: ['hung_piece', 'early_queen', 'no_castle', 'missed_free_piece'],
  },
  {
    min: 600, max: 800, name: 'Improving',
    style: 'Forks and pins start deciding games. Players often see their own attack but not the trick waiting for them.',
    focus: [
      'Look for knight forks: a knight jump that attacks two big pieces at once.',
      'Watch for pins: a piece that cannot move because something bigger is behind it.',
      'When you are ahead in material, trade pieces. Fewer pieces means fewer tricks.',
    ],
    tags: ['allowed_fork', 'allowed_pin', 'missed_fork', 'hung_piece'],
  },
  {
    min: 800, max: 1000, name: 'Developing player',
    style: 'Two-move tricks win games here: a check first, then a free piece. Many games are lost by an unsafe king.',
    focus: [
      'Look one move deeper: "If I check, what can I win next?"',
      'Keep the pawns in front of your castled king where they are.',
      'After the opening, make a plan: which of your pieces is doing nothing? Improve it.',
    ],
    tags: ['missed_material', 'allowed_mate', 'lost_material', 'missed_fork'],
  },
  {
    min: 1000, max: 1200, name: 'Club player',
    style: 'Most pieces stay protected now. Games are lost to the opponent\'s best reply that nobody checked.',
    focus: [
      'Blunder check: before you press, ask "What is their best answer to this move?"',
      'Learn one opening as White and one answer each to 1.e4 and 1.d4 as Black.',
      'Learn simple king-and-pawn endgames, so you know when a pawn will promote.',
    ],
    tags: ['lost_material', 'allowed_fork', 'missed_win', 'positional'],
  },
  {
    min: 1200, max: 1400, name: 'Strong club player',
    style: 'Players know tactics. Games are won by whoever has the more active pieces and uses the clock better.',
    focus: [
      'Find your worst piece each move and make it better.',
      'Avoid weak pawns (doubled or alone) unless you get something for them.',
      'Use your clock wisely: think hardest in sharp moments and move faster in quiet ones.',
    ],
    tags: ['positional', 'time_trouble', 'missed_win', 'lost_material'],
  },
  {
    min: 1400, max: 1600, name: 'Advanced',
    style: 'Advantages are often wasted. Converting a better position and endgames separate players here.',
    focus: [
      'List 2 or 3 candidate moves before choosing one.',
      'Learn the basic rook endgames: most endgames are rook endgames.',
      'Plan pawn breaks: which pawn push opens lines for your pieces?',
    ],
    tags: ['missed_win', 'positional', 'time_trouble'],
  },
  {
    min: 1600, max: 1800, name: 'Expert in the making',
    style: 'Players calculate well. Stopping the opponent\'s plan before it starts becomes the key skill.',
    focus: [
      'Each move, ask what your opponent wants to do, and stop it if it is dangerous.',
      'Calculate forcing lines to the end before you start them.',
      'Understand the plans behind your openings, not just the moves.',
    ],
    tags: ['positional', 'missed_win', 'time_trouble'],
  },
  {
    min: 1800, max: 2000, name: 'Strong player',
    style: 'Deep preparation and endgame technique decide games between strong players.',
    focus: [
      'Study classic endgames (rook and pawn, minor pieces) until they feel automatic.',
      'Review your losses for the one moment the game turned.',
      'Build an opening repertoire you know a few moves deeper than your opponents.',
    ],
    tags: ['positional', 'missed_win'],
  },
  {
    min: 2000, max: 2200, name: 'Expert',
    style: 'Small edges matter. Every inaccuracy in a long game can cost the result.',
    focus: [
      'Look for small, lasting advantages: better pawn structure, a stronger bishop.',
      'Practise long, careful calculation in critical positions.',
      'Keep studying master games in your openings.',
    ],
    tags: ['positional', 'missed_win'],
  },
  {
    min: 2200, max: Infinity, name: 'Master level',
    style: 'You are among the best players on Chess.com. Keep sharpening every part of your game.',
    focus: [
      'Find the few positions where you go wrong most often, and study them.',
      'Keep your openings sharp and up to date.',
      'Keep your endgame technique precise.',
    ],
    tags: ['positional', 'missed_win'],
  },
];

/** The level for a rating (null for no rating). */
export function levelFor(rating) {
  const r = Number(rating);
  if (!isFinite(r) || r <= 0) return null;
  return LEVELS.find((l) => r >= l.min && r < l.max) || LEVELS[LEVELS.length - 1];
}

/** Progress inside the level: { level, next (milestone rating or null), toGo, pct 0..100 }. */
export function milestone(rating) {
  const r = Math.round(Number(rating));
  const level = levelFor(r);
  if (!level) return null;
  if (!isFinite(level.max)) return { level, next: null, toGo: 0, pct: 100 };
  const pct = Math.max(0, Math.min(100, ((r - level.min) / (level.max - level.min)) * 100));
  return { level, next: level.max, toGo: Math.max(0, level.max - r), pct: Math.round(pct) };
}

const TAG_WORDS = {
  hung_piece: 'left a piece where it could be taken',
  missed_free_piece: 'missed a free piece',
  missed_mate: 'missed a checkmate',
  stalemate: 'let a won game end in stalemate',
  early_queen: 'brought the queen out early',
  no_castle: 'did not castle',
  allowed_fork: 'walked into a fork',
  allowed_pin: 'walked into a pin',
  missed_fork: 'missed a fork',
  missed_material: 'missed a chance to win material',
  allowed_mate: 'allowed a checkmate threat',
  lost_material: 'lost material to a trick',
  missed_win: 'let a winning position slip',
  positional: 'made a quiet move that weakened the position',
  lost_pawn: 'dropped a pawn',
  missed_pawn: 'missed a free pawn',
  king_weakened: 'weakened their own king',
  pawn_damage: 'damaged their pawn structure',
  allowed_threat: 'missed the opponent\'s threat',
  missed_attack: 'played a passive move when an attacking one was there',
  missed_checks: 'missed an attack on the king',
  time_trouble: 'rushed a move when short on time',
};

/**
 * A short note linking this game to the player's level.
 * tagCounts: { tag: times } for the player's own moves in this game.
 */
export function levelNote(rating, tagCounts = {}) {
  const ms = milestone(rating);
  if (!ms) return null;
  const { level, next } = ms;
  const hits = level.tags.filter((t) => tagCounts[t]).map((t) => ({ tag: t, n: tagCounts[t] }));
  const goal = next ? `To reach ${next}` : 'To keep improving';
  let text;
  if (hits.length) {
    const h = hits[0];
    text = `In this game you ${TAG_WORDS[h.tag] || 'made a typical mistake'}${h.n > 1 ? ` ${h.n} times` : ''}. That is exactly what holds players back ${level.min === 0 ? `under ${level.max}` : isFinite(level.max) ? `between ${level.min} and ${level.max}` : `above ${level.min}`}. ${goal}: ${level.focus[0]}`;
  } else {
    text = `None of the typical mistakes for your level in this game. Nice work. ${goal}: ${level.focus[0]}`;
  }
  return { level, next, text, hits };
}

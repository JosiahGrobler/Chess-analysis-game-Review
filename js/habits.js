// The weakness report: looks at many games, counts repeated mistakes, and gives coaching tips.
import { mean } from './winmath.js';
import { ERROR_CLASSES } from './motifs.js';

const PIECE = { p: 'pawn', n: 'knight', b: 'bishop', r: 'rook', q: 'queen', k: 'king' };
export const PHASE_NAMES = ['opening', 'middlegame', 'endgame'];

/** Plain-language name, why it hurts, and what to do instead, for every habit we can spot. */
export const TAG_INFO = {
  hung_piece: {
    title: 'Leaving pieces unprotected',
    why: 'A piece that nobody defends can simply be taken. Losing a whole piece for nothing is the fastest way to lose a game.',
    tip: 'Before every move, ask two questions: "After I move, which of my pieces can be taken?" and "Is each of those pieces protected?" Do this blunder-check every move, even when you are in a hurry.',
  },
  allowed_fork: {
    title: 'Walking into forks',
    why: 'A fork is one enemy piece attacking two of yours at once. You can only save one, so you lose the other. Knights are the sneakiest forkers.',
    tip: 'Look at where the enemy knights (and queen) can jump next move. Avoid putting your king, queen and rooks on squares one knight jump apart, or on the same line as each other.',
  },
  allowed_pin: {
    title: 'Getting pinned or skewered',
    why: 'When your piece is stuck in front of your king or queen on a line, it cannot move without losing something bigger. The opponent then attacks the stuck piece.',
    tip: 'Watch the lines (files, ranks and diagonals) that point at your king and queen. Move your king or queen off the line early, or put a protected piece in between, before the bishop or rook arrives.',
  },
  allowed_mate: {
    title: 'Missing checkmate threats',
    why: 'Your king got trapped, often with no escape square behind its pawns, and the opponent could force checkmate.',
    tip: 'Every move, look at your opponent\'s checks first: "What checks can they give me?" Give your king an escape square (for example a pawn move like h3 or h6) once you have castled.',
  },
  missed_mate: {
    title: 'Missing a checkmate',
    why: 'You had a forced checkmate on the board and played something else, so the game went on (or slipped away).',
    tip: 'When the enemy king is short of squares, check every check you can give, from the most forcing one first. Checks, captures, then threats.',
  },
  missed_free_piece: {
    title: 'Not taking free pieces',
    why: 'Your opponent left a piece unprotected and you did not take it. Free material is the easiest way to win.',
    tip: 'After every opponent move, ask: "What did that move leave undefended? Can I take something for free?" Look at every capture you have before deciding.',
  },
  missed_fork: {
    title: 'Missing your own forks',
    why: 'You had a move that attacked two enemy pieces at once and did not play it.',
    tip: 'Look for squares where one of your pieces (especially a knight or queen) would hit two targets, such as the king and a rook. Checks that also attack something are gold.',
  },
  missed_material: {
    title: 'Missing winning combinations',
    why: 'There was a short sequence of moves (2 or 3 moves deep) that would have won material, and it was missed.',
    tip: 'When your opponent\'s pieces are loose or their king is open, slow down and calculate forcing moves: checks, captures and threats, and follow each one two or three moves ahead.',
  },
  lost_material: {
    title: 'Allowing combinations that lose material',
    why: 'Your move let the opponent start a forcing sequence that wins material a few moves later.',
    tip: 'Before you move, imagine you are your opponent: "What is their most forcing reply? A check? A capture?" Follow it one or two moves further.',
  },
  missed_win: {
    title: 'Letting winning positions slip',
    why: 'You were clearly winning, then a move let the opponent back into the game.',
    tip: 'When you are ahead, play safe and simple: trade pieces (not pawns), protect your king, and check for your opponent\'s tricks before attacking.',
  },
  stalemate: {
    title: 'Stalemating when winning',
    why: 'You left the losing king with no legal move while it was not in check. That is a draw instead of a win.',
    tip: 'When you have a big advantage and the enemy king is cornered, always check that your move still leaves the king at least one legal move (or gives checkmate).',
  },
  time_trouble: {
    title: 'Mistakes when the clock is low',
    why: 'Many of the errors happen with little time left, when there is no time to check moves.',
    tip: 'Spend less time on the early, familiar moves so you have time later. In very fast games, simple safe moves beat clever risky ones.',
  },
  early_queen: {
    title: 'Bringing the queen out too early',
    why: 'An early queen gets chased around by smaller pieces, and each chase gives your opponent free moves to develop.',
    tip: 'In the first 6–8 moves, develop knights and bishops first, castle, and connect your rooks. Bring the queen out after that.',
  },
  no_castle: {
    title: 'Not castling',
    why: 'A king left in the middle, with queens still on the board, is easy to attack once the centre opens.',
    tip: 'Aim to castle within your first 10 moves. Develop the knight and bishop on one side, then castle there.',
  },
  lost_pawn: {
    title: 'Dropping pawns',
    why: 'A pawn here and a pawn there adds up. One extra pawn is often enough to win the endgame.',
    tip: 'Before you move a piece away, check which pawns it was protecting. Count attackers and defenders on your loose pawns.',
  },
  missed_pawn: {
    title: 'Missing free pawns',
    why: 'Your opponent left a pawn that could be won, and the chance went by.',
    tip: 'After each opponent move, look for pawns they left unprotected, and for moves that attack two of their weak pawns at once.',
  },
  king_weakened: {
    title: 'Weakening your king',
    why: 'The pawns in front of your king are its shield. Once they are broken up or gone, attacks come quickly.',
    tip: 'Avoid pushing or swapping the pawns in front of your castled king unless you have a clear reason. Keep a knight or bishop near the king for defence.',
  },
  pawn_damage: {
    title: 'Damaging your pawn structure',
    why: 'Doubled and lonely (isolated) pawns are hard to protect and become targets later in the game.',
    tip: 'When you trade pieces, prefer to take back towards the centre, and think twice before allowing doubled pawns.',
  },
  allowed_threat: {
    title: 'Missing your opponent\'s threats',
    why: 'Your move let the opponent attack something with tempo, so they gained time or material.',
    tip: 'Before every move, ask: "What does my opponent want to do next?" Look at their checks, captures and attacks first.',
  },
  missed_attack: {
    title: 'Playing passively',
    why: 'There was an active move that attacked something, and a quieter move was played instead.',
    tip: 'When you have a choice, prefer moves that attack: a piece, a weak pawn or the king. Active pieces win games.',
  },
  missed_checks: {
    title: 'Missing attacks on the king',
    why: 'There was a chance to attack the enemy king with checks, and it was missed.',
    tip: 'Every move, look at all your checks first, even the ones that look silly. Checks are the most forcing moves in chess.',
  },
  positional: {
    title: 'Slow or aimless moves',
    why: 'No piece was lost straight away, but the move made the position worse: a weaker pawn structure, a worse piece, or lost time.',
    tip: 'Give every move a job: develop a piece, control the centre, protect the king, or attack a weakness. If a move has no job, look for one that does.',
  },
};

/**
 * Build the report from a list of { game, review, color } (color = the user's side).
 * Pattern = the same habit in at least `patternMin` different games (about 1 in 3 games).
 */
/** "Queen's Pawn Game: Accelerated London System" -> "London System"; "Caro-Kann Defense: Advance Variation" -> "Caro-Kann Defense". */
export function openingFamily(full) {
  if (!full) return null;
  const [fam, rest] = full.split(':').map((x) => x && x.trim());
  if (rest && /^(Queen's Pawn Game|King's Pawn Game|Indian Defense|Zukertort Opening|Van't Kruijs Opening)$/.test(fam)) {
    const v = rest.split(',')[0].replace(/^(Accelerated|Mason|Modern|Symmetrical) /, '').trim();
    if (/London/.test(v)) return 'London System';
  }
  return fam;
}

export function buildReport(user, entries) {
  const n = entries.length;
  const patternMin = Math.max(2, Math.round(n / 3));
  const byTag = new Map();
  const phaseAcc = [[], [], []];
  const phaseErr = [0, 0, 0];
  const pieceLost = {};
  const openings = new Map();
  const results = { win: 0, draw: 0, loss: 0 };
  const accs = [];
  const gameList = []; // every game: opening, result, opponent (for the opening stats and "win it back")
  const spots = []; // positions from your own games where you went wrong (for "puzzles from my games")

  for (const { game, review, color } of entries) {
    const acc = review.accuracy[color];
    if (acc != null) accs.push(acc);
    const res = game.outcome === 'draw' ? 'draw' : game.outcome === color ? 'win' : 'loss';
    results[res]++;
    review.phaseSummary[color].forEach((ph, k) => { if (ph.accuracy != null) phaseAcc[k].push(ph.accuracy); });
    const oName = (review.opening || 'Unknown opening').replace(/^[A-E]\d\d /, '').split(':')[0];
    const okey = `${color}|${oName}`;
    const o = openings.get(okey) || { name: oName, color, games: 0, score: 0, accs: [] };
    o.games++; o.score += res === 'win' ? 1 : res === 'draw' ? 0.5 : 0;
    if (review.phaseSummary[color][0].accuracy != null) o.accs.push(review.phaseSummary[color][0].accuracy);
    openings.set(okey, o);

    const opp = color === 'w' ? game.black : game.white;
    const full = (review.opening || '').replace(/^[A-E]\d\d /, '');
    const entry = { id: game.id, color, res, opening: full || null, family: openingFamily(full),
      first: game.plies.slice(0, 2).map((p) => p.san), opp: { name: opp.name, rating: opp.rating || null }, n: game.plies.length,
      endTime: game.endTime || null, timeClass: game.timeClass || null };
    if (res === 'loss') {
      entry.startFen = game.startFen;
      entry.ucis = game.plies.map((p) => p.uci);
      // places where you were still fine (40%+ winning chances) and then went wrong: "win it back" starts here
      entry.starts = review.moves.map((m, i) => i).filter((i) => game.plies[i].color === color && review.moves[i].bestWin >= 40 && ['mistake', 'blunder', 'miss', 'inaccuracy'].includes(review.moves[i].cls));
    }
    gameList.push(entry);
    review.moves.forEach((m, i) => {
      if (game.plies[i].color !== color || !['mistake', 'blunder', 'miss'].includes(m.cls) || !m.bestUci || m.bestUci === game.plies[i].uci) return;
      if (m.bestWin - m.afterWin < 8) return; // only clear chances
      spots.push({ id: game.id, i, fen: game.plies[i].before, prev: i ? { fen: game.plies[i - 1].before, uci: game.plies[i - 1].uci } : null, played: game.plies[i].uci, best: m.bestUci, pv: (m.bestPv || []).slice(0, 6),
        cls: m.cls, tags: (m.tags || []).map((t) => t.tag), phase: review.phases[i], bestWin: Math.round(m.bestWin), afterWin: Math.round(m.afterWin),
        color, opp: opp.name, oppRating: opp.rating || null, moveNo: Math.floor(i / 2) + 1, opening: entry.family });
    });

    const seenInGame = new Set();
    const add = (tag, ex) => {
      const t = byTag.get(tag) || { tag, games: 0, count: 0, examples: [], phases: [0, 0, 0] };
      t.count++;
      if (ex && ex.phase != null) t.phases[ex.phase]++;
      if (!seenInGame.has(tag)) { t.games++; seenInGame.add(tag); if (ex && t.examples.length < 3) t.examples.push(ex); }
      byTag.set(tag, t);
    };
    review.moves.forEach((m, i) => {
      if (game.plies[i].color !== color || !ERROR_CLASSES.includes(m.cls)) return;
      const phase = review.phases[i];
      phaseErr[phase]++;
      const serious = ['mistake', 'blunder', 'miss'].includes(m.cls);
      for (const t of m.tags || []) {
        if (t.tag === 'positional' && !serious) continue;
        if (t.tag === 'hung_piece') pieceLost[t.piece] = (pieceLost[t.piece] || 0) + 1;
        add(t.tag, { gameId: game.id, ply: i, san: game.plies[i].san, cls: m.cls, opp: color === 'w' ? game.black.name : game.white.name, phase, moveNo: Math.floor(i / 2) + 1 });
      }
    });
    for (const t of (review.habits && review.habits[color]) || []) {
      add(t.tag, { gameId: game.id, ply: t.ply, san: game.plies[t.ply] ? game.plies[t.ply].san : '', cls: null, opp: color === 'w' ? game.black.name : game.white.name, phase: 0 });
    }
  }

  const ranked = [...byTag.values()].sort((a, b) => b.games - a.games || b.count - a.count);
  const patterns = ranked.filter((t) => t.games >= patternMin && t.tag !== 'positional').slice(0, 6);
  const watch = ranked.filter((t) => t.games >= 2 && t.games < patternMin && t.tag !== 'positional').slice(0, 4);
  // still show the most common positional slips if that is all there is
  if (!patterns.length) {
    const pos = ranked.find((t) => t.tag === 'positional' && t.games >= patternMin);
    if (pos) patterns.push(pos);
  }
  const phaseAvg = phaseAcc.map((xs) => mean(xs));
  const valid = phaseAvg.map((a, k) => ({ a, k })).filter((x) => x.a != null);
  const weakest = valid.length ? valid.sort((x, y) => x.a - y.a)[0].k : null;
  const mostLostPiece = Object.entries(pieceLost).sort((a, b) => b[1] - a[1])[0];

  return {
    user, games: n, patternMin, createdAt: Date.now(), version: 3, gameList, spots,
    allTags: Object.fromEntries(ranked.map((t) => [t.tag, { games: t.games, count: t.count, phases: t.phases }])),
    accuracy: mean(accs),
    results,
    patterns: patterns.filter((p) => TAG_INFO[p.tag]).map((p) => ({ ...p, ...TAG_INFO[p.tag], mainPhase: p.phases.indexOf(Math.max(...p.phases)) })),
    watch: watch.filter((p) => TAG_INFO[p.tag]).map((p) => ({ ...p, ...TAG_INFO[p.tag] })),
    phases: phaseAvg.map((a, k) => ({ name: PHASE_NAMES[k], accuracy: a, errors: phaseErr[k] })),
    weakestPhase: weakest,
    mostLostPiece: mostLostPiece ? { piece: PIECE[mostLostPiece[0]], times: mostLostPiece[1] } : null,
    openings: [...openings.values()].map((o) => ({ ...o, accuracy: mean(o.accs), accs: undefined })).sort((a, b) => b.games - a.games).slice(0, 8),
  };
}

/** Short spoken/written summary of the report. */
export function reportSummaryText(r) {
  const parts = [];
  if (!r.games) return 'There were no games to look at.';
  parts.push(`I looked at your last ${r.games} games.`);
  if (r.accuracy != null) parts.push(`Your average accuracy was ${r.accuracy.toFixed(0)} percent.`);
  if (r.patterns.length) {
    parts.push(`The habit that costs you most is: ${r.patterns[0].title.toLowerCase()}. It happened in ${r.patterns[0].games} of ${r.games} games.`);
    parts.push(r.patterns[0].tip);
    if (r.patterns[1]) parts.push(`Next to work on: ${r.patterns[1].title.toLowerCase()}, in ${r.patterns[1].games} games.`);
  } else parts.push('No mistake repeated often enough to call it a habit. Nice!');
  if (r.weakestPhase != null) parts.push(`Your weakest part of the game is the ${PHASE_NAMES[r.weakestPhase]}.`);
  return parts.join(' ');
}

/** Which of this move's tags are known habits from the report? */
export function patternHits(report, tags) {
  if (!report || !tags) return [];
  return (report.patterns || []).filter((p) => tags.some((t) => t.tag === p.tag));
}

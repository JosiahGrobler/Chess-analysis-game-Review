// Opening statistics from your last games: which openings you meet most, how you score against them,
// and what to play against the top 3. Everything here is counted from your real games; the advice
// links to the opening drills and the Lichess puzzles from that opening.
import { OPENINGS } from './openings-practice.js';

const E4E5 = /Italian|Giuoco|Two Knights|Ruy Lopez|Scotch|Vienna|Four Knights|Bishop's Opening|King's Pawn|Center Game|Petrov|Philidor|Ponziani|King's Gambit|Three Knights|Danish|Elephant|Latvian/;

/** Group games by opening family and side. Returns rows sorted by how often you met them. */
export function openingTable(gameList = []) {
  const rows = new Map();
  for (const g of gameList) {
    const fam = g.family || 'Unknown opening';
    const key = `${g.color}|${fam}`;
    const r = rows.get(key) || { family: fam, color: g.color, games: 0, win: 0, draw: 0, loss: 0, first: g.first || [] };
    r.games++;
    r[g.res]++;
    rows.set(key, r);
  }
  const total = gameList.length || 1;
  return [...rows.values()].map((r) => ({ ...r, share: Math.round((r.games / total) * 100), score: Math.round(((r.win + r.draw / 2) / r.games) * 100) }))
    .sort((a, b) => b.games - a.games || b.score - a.score);
}

/** Your results by your own first move (White) and your answer to their first move (Black). */
export function myRepertoire(gameList = []) {
  const groups = new Map();
  for (const g of gameList) {
    if (!g.first || g.first.length < (g.color === 'w' ? 1 : 2)) continue;
    const key = g.color === 'w' ? `w|${g.first[0]}` : `b|${g.first[0]}|${g.first[1]}`;
    const r = groups.get(key) || { color: g.color, theirs: g.color === 'b' ? g.first[0] : null, mine: g.color === 'w' ? g.first[0] : g.first[1], games: 0, win: 0, draw: 0, loss: 0 };
    r.games++; r[g.res]++;
    groups.set(key, r);
  }
  return [...groups.values()].map((r) => ({ ...r, score: Math.round(((r.win + r.draw / 2) / r.games) * 100) })).sort((a, b) => b.games - a.games);
}

const byId = (id) => OPENINGS.find((o) => o.id === id);

/**
 * What to play against an opening you meet a lot. `row` is from openingTable.
 * Uses your own results when there are enough games, otherwise solid, well-known choices.
 */
export function replyFor(row, gameList = []) {
  const fam = row.family;
  if (row.color === 'b') {
    // they are White. What did they open with, and which of your answers scored best?
    const theirFirst = (row.first && row.first[0]) || (E4E5.test(fam) ? 'e4' : null);
    const mine = myRepertoire(gameList).filter((r) => r.color === 'b' && r.theirs === theirFirst && r.games >= 3).sort((a, b) => b.score - a.score);
    const best = mine[0];
    let id;
    if (theirFirst === 'e4') {
      if (E4E5.test(fam) && row.score >= 50) id = 'e5';
      else if (best && best.mine === 'e5' && best.score >= 50) id = 'e5';
      else if (best && best.mine === 'c6' && best.score >= 45) id = 'carokann';
      else if (best && best.mine === 'c5' && best.score >= 50) id = 'sicilian';
      else if (best && best.mine === 'e6' && best.score >= 50) id = 'french';
      else id = E4E5.test(fam) ? 'e5' : 'carokann';
    } else if (theirFirst === 'd4') id = /London/.test(fam) ? 'vslondon' : 'qgd';
    else id = 'qgd';
    const o = byId(id);
    const why = id === 'e5' && E4E5.test(fam)
      ? `You score ${row.score}% against it already. Learn the main moves of the ${fam} from Black's side so you know every trap.`
      : id === 'carokann' ? `The Caro-Kann is solid and has fewer traps to fall into. ${row.score < 50 ? `You only score ${row.score}% against the ${fam} right now.` : ''}`
        : id === 'vslondon' ? 'Hit the centre early with the pawn to c5 and trade off the London bishop.'
          : id === 'qgd' ? 'Answer with the Queen\'s Gambit Declined: hold the centre with pawns on d5 and e6. It works against almost any White setup.'
            : best ? `Your best result against it is with this reply: ${best.score}% in ${best.games} games.` : '';
    return { opening: o, why: why.trim(), puzzleTag: tagFor(fam) };
  }
  // you are White: they chose the defence
  let id = null;
  if (/Sicilian/.test(fam)) id = 'alapin';
  else if (/French/.test(fam)) id = 'advfrench';
  else if (/Caro-Kann/.test(fam)) id = 'advcaro';
  else if (/Scandinavian/.test(fam)) id = 'vsscandi';
  else if (/Ruy Lopez/.test(fam)) id = 'ruy';
  else if (/Scotch/.test(fam)) id = 'scotch';
  else if (/Vienna/.test(fam)) id = 'vienna';
  else if (E4E5.test(fam)) id = 'italian';
  else if (/Queen's Gambit|Slav|Indian|Dutch|Queen's Pawn|London|Benoni|Grünfeld|Grunfeld/.test(fam)) id = 'london';
  if (!id) {
    // something rarer: use the White opening you score best with
    const mine = myRepertoire(gameList).filter((r) => r.color === 'w' && r.games >= 3).sort((a, b) => b.score - a.score)[0];
    id = mine && mine.mine === 'd4' ? 'london' : 'italian';
  }
  const o = byId(id);
  const why = o.against ? `A simple, strong plan against the ${o.against}.` : id === 'london' ? 'The London System: one easy setup that works against every Black defence.' : `The main line here. You score ${row.score}% in these games.`;
  return { opening: o, why, puzzleTag: tagFor(fam) };
}

/** The Lichess puzzle tag for an opening family name ("Caro-Kann Defense" -> "Caro-Kann_Defense"). */
export function tagFor(family) {
  return family ? family.replace(/'/g, '').replace(/\s+/g, '_') : null;
}

/** The top 3 openings you meet, each with a reply to learn. */
export function topThree(gameList = []) {
  return openingTable(gameList).filter((r) => r.family !== 'Unknown opening').slice(0, 3).map((r) => ({ row: r, ...replyFor(r, gameList) }));
}

/** Which of your openings works best (at least 2 games), best first. */
export function bestForYou(gameList = []) {
  return openingTable(gameList).filter((r) => r.games >= 2 && r.family !== 'Unknown opening').sort((a, b) => b.score - a.score || b.games - a.games).slice(0, 5);
}

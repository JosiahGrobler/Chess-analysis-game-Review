// Fetching games from Chess.com's free public data service (api.chess.com/pub).
// Gentle by design: one request at a time, a pause between requests, one month at a time,
// and everything is saved on the phone so the same month is not downloaded twice.
import * as db from './db.js';
import { sleep } from './util.js';

const API = 'https://api.chess.com/pub';
const MIN_GAP_MS = 400;
const ARCHIVE_LIST_TTL = 10 * 60 * 1000; // list of months: refresh after 10 minutes
const CURRENT_MONTH_TTL = 3 * 60 * 1000; // this month's games: refresh after 3 minutes

let queue = Promise.resolve();
let lastRequest = 0;

export class ChessComError extends Error {
  constructor(message, kind) { super(message); this.kind = kind; }
}

export function cleanUsername(input) {
  return String(input || '').trim().toLowerCase().replace(/^@/, '');
}

export function isValidUsername(u) {
  return /^[a-z0-9_-]{2,30}$/.test(u);
}

/** One request at a time, spaced out, with a polite retry when Chess.com says "slow down". */
function fetchJson(url) {
  const run = async () => {
    for (let attempt = 0; attempt < 3; attempt++) {
      const wait = lastRequest + MIN_GAP_MS - Date.now();
      if (wait > 0) await sleep(wait);
      lastRequest = Date.now();
      let res;
      try {
        res = await fetch(url, { headers: { Accept: 'application/json' }, cache: 'no-cache' });
      } catch {
        if (attempt < 2) { await sleep(1000 * (attempt + 1)); continue; }
        throw new ChessComError("Couldn't reach Chess.com. Check your internet connection and try again.", 'network');
      }
      if (res.status === 429) { await sleep(2000 * (attempt + 1)); continue; }
      if (res.status === 404 || res.status === 410) throw new ChessComError('No Chess.com player with that username.', 'notfound');
      if (!res.ok) {
        if (attempt < 2 && res.status >= 500) { await sleep(1500); continue; }
        throw new ChessComError(`Chess.com didn't answer properly (error ${res.status}). Try again in a minute.`, 'http');
      }
      try { return await res.json(); } catch { throw new ChessComError('Chess.com sent something unreadable. Try again.', 'parse'); }
    }
    throw new ChessComError('Chess.com is busy right now. Wait a minute and try again.', 'ratelimit');
  };
  const p = queue.then(run, run);
  queue = p.catch(() => {});
  return p;
}

/** List of monthly archive URLs (oldest first). */
export async function getArchives(user, { force = false } = {}) {
  const key = `archives:${user}`;
  const cached = await db.get('kv', key);
  if (!force && cached && Date.now() - cached.t < ARCHIVE_LIST_TTL) return cached.archives;
  try {
    const data = await fetchJson(`${API}/player/${encodeURIComponent(user)}/games/archives`);
    const archives = Array.isArray(data && data.archives) ? data.archives.filter((u) => typeof u === 'string' && u.startsWith(API + '/player/')) : [];
    await db.put('kv', key, { t: Date.now(), archives });
    return archives;
  } catch (e) {
    if (cached && e.kind !== 'notfound') return cached.archives; // offline: use what we have
    throw e;
  }
}

function monthIsCurrent(url) {
  const m = /\/(\d{4})\/(\d{2})$/.exec(url);
  if (!m) return true;
  const now = new Date();
  // treat the last two months as "may still change" around month boundaries / time zones
  const y = Number(m[1]), mo = Number(m[2]);
  const idx = y * 12 + mo, cur = now.getUTCFullYear() * 12 + now.getUTCMonth() + 1;
  return cur - idx <= 0 || (cur - idx === 1 && now.getUTCDate() <= 1);
}

/** Games of one month (raw objects from Chess.com). */
export async function getMonth(url, { force = false } = {}) {
  const key = `month:${url.toLowerCase()}`;
  const cached = await db.get('kv', key);
  const current = monthIsCurrent(url);
  if (!force && cached && (!current || Date.now() - cached.t < CURRENT_MONTH_TTL)) return cached.games;
  try {
    const data = await fetchJson(url);
    const games = Array.isArray(data && data.games) ? data.games : [];
    await db.put('kv', key, { t: Date.now(), games });
    return games;
  } catch (e) {
    if (cached) return cached.games;
    throw e;
  }
}

export function monthLabel(url) {
  const m = /\/(\d{4})\/(\d{2})$/.exec(url);
  if (!m) return '';
  return new Date(Date.UTC(Number(m[1]), Number(m[2]) - 1, 15)).toLocaleDateString(undefined, { month: 'long', year: 'numeric' });
}

const RESULT_WORDS = {
  win: 'won', checkmated: 'checkmated', agreed: 'draw agreed', repetition: 'draw by repetition',
  timeout: 'lost on time', resigned: 'resigned', stalemate: 'stalemate', lose: 'lost',
  insufficient: 'insufficient material', '50move': 'draw by 50-move rule', abandoned: 'abandoned',
  kingofthehill: 'king reached the hill', threecheck: 'checked three times', timevsinsufficient: 'draw (time vs. insufficient material)',
  bughousepartnerlose: 'partner lost',
};

/** Turn a raw Chess.com game into the small summary the app uses. */
export function summarize(raw, user) {
  const w = raw.white || {}, b = raw.black || {};
  const me = user && String(w.username || '').toLowerCase() === user ? 'w' : user && String(b.username || '').toLowerCase() === user ? 'b' : null;
  const rules = raw.rules || 'chess';
  let outcome = 'draw';
  if (w.result === 'win') outcome = 'w'; else if (b.result === 'win') outcome = 'b';
  const loser = outcome === 'w' ? b : outcome === 'b' ? w : w;
  const how = RESULT_WORDS[loser.result] || loser.result || '';
  return {
    id: String(raw.uuid || raw.url || `${w.username}-${b.username}-${raw.end_time}`),
    url: typeof raw.url === 'string' && raw.url.startsWith('https://www.chess.com/') ? raw.url : null,
    pgn: typeof raw.pgn === 'string' ? raw.pgn : '',
    rules,
    supported: rules === 'chess',
    timeClass: raw.time_class || '',
    timeControl: raw.time_control || '',
    rated: !!raw.rated,
    endTime: raw.end_time || 0,
    white: { name: String(w.username || 'White'), rating: Number(w.rating) || null, result: w.result || '' },
    black: { name: String(b.username || 'Black'), rating: Number(b.rating) || null, result: b.result || '' },
    me,
    outcome,
    how,
  };
}

/**
 * Newest games for a user, one month at a time.
 * Returns { games, monthIndex, monthUrl, hasOlder } — call again with monthIndex-1 for older games.
 * Skips empty months (e.g. on the 1st of a month before anyone has played).
 */
export async function loadMonth(user, monthIndex = null, opts = {}) {
  const archives = await getArchives(user, opts);
  if (!archives.length) return { games: [], monthIndex: -1, monthUrl: null, hasOlder: false };
  let i = monthIndex == null ? archives.length - 1 : monthIndex;
  for (let tries = 0; i >= 0 && tries < 4; i--, tries++) {
    const raw = await getMonth(archives[i], opts);
    if (raw.length) {
      const games = raw.map((g) => summarize(g, user)).sort((a, b) => b.endTime - a.endTime);
      return { games, monthIndex: i, monthUrl: archives[i], hasOlder: i > 0 };
    }
  }
  return { games: [], monthIndex: i, monthUrl: null, hasOlder: i >= 0 };
}

const STATS_TTL = 15 * 60 * 1000;
const STAT_KEYS = { rapid: 'chess_rapid', blitz: 'chess_blitz', bullet: 'chess_bullet', daily: 'chess_daily' };

/**
 * A player's real Chess.com ratings (free public data, no key):
 * { rapid: { rating, best, games } | null, blitz, bullet, daily }.
 * Returns null if Chess.com has no stats for them (then the app uses the ratings stored in their games).
 */
export async function getStats(user, { force = false } = {}) {
  const key = `stats:${user}`;
  const cached = await db.get('kv', key);
  if (!force && cached && Date.now() - cached.t < STATS_TTL) return cached.stats;
  try {
    const data = await fetchJson(`${API}/player/${encodeURIComponent(user)}/stats`);
    const stats = {};
    for (const [k, src] of Object.entries(STAT_KEYS)) {
      const s = data && data[src];
      const rating = s && s.last && Number(s.last.rating);
      if (rating > 0) {
        const rec = s.record || {};
        stats[k] = {
          rating: Math.round(rating),
          best: s.best && Number(s.best.rating) > 0 ? Math.round(Number(s.best.rating)) : null,
          games: (Number(rec.win) || 0) + (Number(rec.loss) || 0) + (Number(rec.draw) || 0),
        };
      } else stats[k] = null;
    }
    await db.put('kv', key, { t: Date.now(), stats });
    return stats;
  } catch (e) {
    if (cached) return cached.stats;
    return null;
  }
}

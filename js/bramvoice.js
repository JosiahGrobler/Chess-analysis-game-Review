// Bram talks: a voice made for him, and lines written for him (see CREDITS.txt, and tools/voice for how). A frightened peasant at first,
// bolder as his kingdom grows. Every line gets its turn before any of them comes back, and that's remembered between visits.
import { audio } from './sound.js';
import { clip, clips, makeRoom } from './sfx.js';

// how many lines there are for: t = thinking at the start, g = a good move or a solve, x = a wrong move, w = checkmate, b = a battle begins
export const LINES = /*LINES*/[{ t: 18, g: 18, x: 16, w: 12, b: 5 }, { t: 18, g: 18, x: 16, w: 12, b: 5 }, { t: 18, g: 18, x: 16, w: 12, b: 5 }, { t: 18, g: 18, x: 16, w: 12, b: 5 }]/**/;
const CHANCE = { t: 1 / 4, g: 1 / 2.5, x: 1 / 2.5, w: 1, b: 1 };
const GAP = 8000, KEY = 'jcr.said'; // he isn't a chatterbox
export let lastLine = null;
let on = true, now = null, lastAt = 0, bags = null;

/** The next line of this kind: from a shuffled bag that's only filled again when it's empty, and never the same one across the seam. */
export function nextLine(key, n) {
  if (!bags) { try { bags = JSON.parse(localStorage.getItem(KEY)) || {}; } catch { bags = {}; } } let b = bags[key]; if (!b || !Array.isArray(b.left)) b = bags[key] = { left: [], last: -1 }; b.left = b.left.filter((i) => i < n);
  if (!b.left.length) { b.left = Array.from({ length: n }, (_, i) => i); for (let i = n - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [b.left[i], b.left[j]] = [b.left[j], b.left[i]]; } if (b.left[n - 1] === b.last && n > 1) b.left.unshift(b.left.pop()); }
  b.last = b.left.pop(); try { localStorage.setItem(KEY, JSON.stringify(bags)); } catch { /* private window */ } return b.last;
}

export function setBramVoice(v) { on = v; if (!v) hush(); }
export function hush() { if (now) { try { now.stop(); } catch { /* over already */ } now = null; } }
const tierOf = (rank) => Math.max(0, Math.min(3, Math.floor(rank / 3)));
/** Get his lines for this rank before he needs them. */
export function readyVoice(rank) { if (on) clips(`voice${tierOf(rank)}`); }
let desk = null; // a little louder and closer than everything else, and never harsh
function mic(ctx) { if (desk && desk.context === ctx) return desk; const g = ctx.createGain(), c = ctx.createDynamicsCompressor(); g.gain.value = 1.5; c.threshold.value = -14; c.knee.value = 8; c.ratio.value = 6; c.attack.value = 0.004; c.release.value = 0.16; g.connect(c); c.connect(ctx.destination); return (desk = g); }

/** rank: 0…11 (hero.js). Resolves with the name of the line, or null when he keeps quiet. */
export async function bramSays(kind, rank) {
  if (!on || document.hidden) return null;
  const ctx = audio(true); if (!ctx) return null;
  const t = Date.now(), must = CHANCE[kind] >= 1; if (!must && (t - lastAt < GAP || Math.random() > CHANCE[kind])) return null;
  const tier = tierOf(rank), key = tier + kind, name = key + nextLine(key, LINES[tier][kind]); lastAt = t;
  try {
    const buf = await clip(`voice${tier}`, name, ctx);
    if (!buf || !on || Date.now() - t > (must ? 6000 : 2500)) return null; // too late to make sense
    hush(); const s = ctx.createBufferSource(); s.buffer = buf; s.connect(mic(ctx)); s.onended = () => { if (now === s) now = null; }; makeRoom(buf.duration + 0.15); s.start(); now = s; lastLine = name;
    return name;
  } catch { return null; }
}

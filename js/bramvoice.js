// Bram speaks now and then, with a real person's voice: short lines from a public-domain audiobook reading (see
// CREDITS.txt). A frightened peasant at first, bolder as his kingdom grows. Never the same line twice running.
import { audio } from './sound.js';
import { clip } from './sfx.js';

// how many lines there are for: t = thinking at the start, g = a good move or a solve, x = a wrong move, w = checkmate
const LINES = [{ t: 4, x: 4, g: 3, w: 2 }, { t: 4, x: 2, g: 3, w: 2 }, { t: 2, x: 3, g: 2, w: 3 }, { t: 4, x: 3, g: 3, w: 2 }];
const CHANCE = { t: 1 / 6, g: 1 / 3, x: 1 / 3, w: 1 };
const GAP = 9000; // he isn't a chatterbox
export let lastLine = null;
let on = true, now = null, lastAt = 0;
const last = {};

export function setBramVoice(v) { on = v; if (!v) hush(); }
export function hush() { if (now) { try { now.stop(); } catch { /* over already */ } now = null; } }

/** rank: 0…11 (hero.js). Resolves with the name of the line, or null when he keeps quiet. */
export async function bramSays(kind, rank) {
  if (!on || document.hidden) return null;
  const ctx = audio(true); if (!ctx) return null;
  const t = Date.now(); if (kind !== 'w' && (t - lastAt < GAP || Math.random() > CHANCE[kind])) return null;
  const tier = Math.max(0, Math.min(3, Math.floor(rank / 3))), key = tier + kind, n = LINES[tier][kind];
  let i = Math.floor(Math.random() * n); if (i === last[key]) i = (i + 1) % n;
  last[key] = i; lastAt = t;
  const name = key + i;
  try {
    const buf = await clip('voice', name, ctx);
    if (!buf || !on || Date.now() - t > 2500) return null; // too late to make sense
    hush(); const s = ctx.createBufferSource(); s.buffer = buf; s.connect(ctx.destination); s.onended = () => { if (now === s) now = null; }; s.start(); now = s; lastLine = name;
    return name;
  } catch { return null; }
}

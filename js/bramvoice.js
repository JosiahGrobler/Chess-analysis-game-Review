// Bram talks: a real man reading real old words. The lines were spoken by Clive Catterall for LibriVox, in Conan Doyle's two novels about the Hundred Years'
// War, and given to the public domain (see CREDITS.txt, and tools/cast for how they were cut). data/bram.json lists them, data/bram0.bin … hold the sound;
// only the line that's needed is fetched. Every line gets its turn before any of them comes back, and that's remembered between visits.
import { audio } from './sound.js';
import { makeRoom } from './sfx.js';

// t = thinking at the start, g = a good move or a solve, x = a wrong move, w = checkmate, b = a battle begins
const CHANCE = { t: 1 / 3, g: 1 / 2.5, x: 1 / 2.5, w: 1, b: 1 }, V = '?v=1';
const GAP = 8000, KEY = 'jcr.bram'; // he isn't a chatterbox
export let lastLine = null;
let on = true, now = null, lastAt = 0, bags = null, book = null, hear = () => {}; const whole = {};
/** { t: [[which file, from, bytes, seconds, 'the words', 0 anybody / 1 humble / 2 bold], …], … } */
export const lines = () => (book ||= fetch(`data/bram.json${V}`).then((r) => (r.ok ? r.json() : Promise.reject(new Error('bram')))).catch((e) => { book = null; throw e; }));
async function bytes(file, from, n) {
  if (whole[file]) return whole[file].slice(from, from + n);
  const r = await fetch(`data/bram${file}.bin${V}`, { headers: { Range: `bytes=${from}-${from + n - 1}` } }); if (!r.ok) throw new Error('bram'); const b = await r.arrayBuffer(); if (r.status === 206) return b; whole[file] = b; return b.slice(from, from + n); // a server that only gives it whole
}

const shuffled = (l, dice) => { for (let i = l.length - 1; i > 0; i--) { const j = Math.floor(dice() * (i + 1)); [l[i], l[j]] = [l[j], l[i]]; } return l; };
/** The next line of this kind out of a shuffled bag. It's filled again when it's empty, and what was heard last goes to the bottom of the new one, so nothing comes back soon.
    rank 0…11: a frightened peasant keeps the bold ones for later, a king leaves the humble ones for the end. */
export function nextLine(kind, list, rank = 0, dice = Math.random) {
  if (!bags) { try { bags = JSON.parse(localStorage.getItem(KEY)) || {}; } catch { bags = {}; } } const n = list.length; let b = bags[kind]; if (!b || !Array.isArray(b.left)) b = bags[kind] = { left: null, n, late: [] };
  if (!b.left || b.n !== n) { b.n = n; b.late = []; b.left = shuffled(Array.from({ length: n }, (_, i) => i), dice); }
  if (!b.left.length) { const late = new Set(b.late); b.left = [...shuffled(b.late.slice(), dice), ...shuffled(Array.from({ length: n }, (_, i) => i).filter((i) => !late.has(i)), dice)]; b.late = []; } // taken from the end
  const no = rank < 4 ? 2 : rank > 7 ? 1 : 9; let at = -1; for (let i = b.left.length - 1; i >= 0 && at < 0; i--) if (list[b.left[i]][5] !== no) at = i; if (at < 0) at = b.left.length - 1;
  const [k] = b.left.splice(at, 1); b.late.push(k); if (b.late.length > n / 2) b.late.shift(); try { localStorage.setItem(KEY, JSON.stringify(bags)); } catch { /* private window */ } return k;
}

export function setBramVoice(v) { on = v; if (!v) hush(); }
export function hush() { if (now) { const { s, g, ctx } = now; now = null; try { g.gain.setTargetAtTime(0, ctx.currentTime, 0.04); s.stop(ctx.currentTime + 0.2); } catch { /* over already */ } hear('', 0); } }
/** Who writes down what he says: f(words, seconds). */
export function onBram(f) { hear = f; }
/** Get the list before he needs it. */
export function readyVoice() { if (on) lines().catch(() => {}); }
let desk = null; // a little louder and closer than everything else, and never harsh
function mic(ctx) { if (desk && desk.context === ctx) return desk; const g = ctx.createGain(), c = ctx.createDynamicsCompressor(); g.gain.value = 1.35; c.threshold.value = -12; c.knee.value = 8; c.ratio.value = 5; c.attack.value = 0.004; c.release.value = 0.16; g.connect(c); c.connect(ctx.destination); return (desk = g); }

/** rank: 0…11 (hero.js). Resolves with the name of the line, or null when he keeps quiet. */
export async function bramSays(kind, rank) {
  if (!on || document.hidden) return null;
  const ctx = audio(true); if (!ctx) return null;
  const t = Date.now(), must = CHANCE[kind] >= 1; if (!must && (t - lastAt < GAP || Math.random() > CHANCE[kind])) return null;
  lastAt = t;
  try {
    const list = (await lines())[kind], k = nextLine(kind, list, rank), [file, from, n, sec, text] = list[k], buf = await ctx.decodeAudioData(await bytes(file, from, n));
    if (!on || Date.now() - t > (must ? 6000 : 2500)) return null; // too late to make sense
    hush(); const s = ctx.createBufferSource(), g = ctx.createGain(), me = { s, g, ctx }; s.buffer = buf; s.connect(g); g.connect(mic(ctx)); s.onended = () => { if (now === me) now = null; }; makeRoom(buf.duration + 0.15); s.start(); now = me; lastLine = kind + k; hear(text, sec);
    return lastLine;
  } catch { return null; }
}

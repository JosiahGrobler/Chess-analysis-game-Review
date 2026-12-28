// The one who gives checkmate says something. Real actors, from public domain recordings of old plays (see CREDITS.txt; tools/cast for how):
// one voice for each kind of piece, and it keeps it. data/say.json lists the lines, data/say.bin holds the sound; only the line that's needed is fetched.
import { audio } from './sound.js';
import { makeRoom } from './sfx.js';

const V = '?v=1', KEY = 'jcr.vows', WHO = { k: 'King', q: 'Queen', r: 'Rook', b: 'Bishop', n: 'Knight', p: 'Pawn' };
let book = null, whole = null, on = true, now = null, till = 0, bags = null, desk = null;
/** { q: [[from, bytes, seconds, 'the words', 'fire'], …], … } The last one says what it needs: cut, crush, fire, or nothing at all. */
const index = () => (book ||= fetch(`data/say.json${V}`).then((r) => (r.ok ? r.json() : Promise.reject(new Error('say')))).catch((e) => { book = null; throw e; }));
async function bytes(from, n) {
  if (whole) return whole.slice(from, from + n);
  const r = await fetch(`data/say.bin${V}`, { headers: { Range: `bytes=${from}-${from + n - 1}` } }); if (!r.ok) throw new Error('say'); const b = await r.arrayBuffer(); if (r.status === 206) return b; whole = b; return b.slice(from, from + n); // a server that only gives it whole
}
/** Out of a shuffled bag: nothing comes back until all fifty have had their turn. fit: what happened to him. */
export function drawLine(type, list, fit, dice = Math.random) {
  if (!bags) { try { bags = JSON.parse(localStorage.getItem(KEY)) || {}; } catch { bags = {}; } } const n = list.length, ok = (i) => !list[i][4] || list[i][4] === fit; let b = bags[type]; if (!b || !Array.isArray(b.left)) b = bags[type] = { left: [], last: -1 }; b.left = b.left.filter((i) => i < n);
  let at = b.left.findIndex(ok); if (at < 0) { const more = Array.from({ length: n }, (_, i) => i).filter((i) => !b.left.includes(i)); for (let i = more.length - 1; i > 0; i--) { const j = Math.floor(dice() * (i + 1)); [more[i], more[j]] = [more[j], more[i]]; } b.left.push(...more); at = b.left.findIndex((i) => ok(i) && i !== b.last); if (at < 0) at = 0; }
  [b.last] = b.left.splice(at, 1); try { localStorage.setItem(KEY, JSON.stringify(bags)); } catch { /* private window */ } return b.last;
}
const spoken = (ctx, type, text, sec, buf) => {
  return { who: WHO[type], text, sec, say() { if (!on || document.hidden) return 0; quiet(); if (!desk || desk.context !== ctx) { desk = ctx.createGain(); desk.gain.value = 1.25; const c = ctx.createDynamicsCompressor(); c.threshold.value = -10; c.knee.value = 6; c.ratio.value = 5; c.attack.value = 0.004; c.release.value = 0.15; desk.connect(c); c.connect(ctx.destination); } const s = ctx.createBufferSource(), g = ctx.createGain(); s.buffer = buf; s.connect(g); g.connect(desk); s.onended = () => { if (now && now.s === s) now = null; }; makeRoom(buf.duration + 0.1); s.start(); now = { s, g, ctx }; till = Date.now() + buf.duration * 1000; return buf.duration; } };
};
/** A line for this piece, fetched while the fight is still going on. Resolves with { who, text, sec, say() }, or null. */
export async function vow(type, fit) {
  if (!on || !WHO[type]) return null; const ctx = audio(true); if (!ctx) return null;
  try {
    const list = (await index())[type]; if (!list || !list.length) return null; const [from, n, sec, text] = list[drawLine(type, list, fit)], buf = await ctx.decodeAudioData(await bytes(from, n));
    return spoken(ctx, type, text, sec, buf);
  } catch { return null; }
}
/** One certain line, by how it starts: for a scene that needs just this one. */
export async function speech(type, start) {
  if (!on) return null; const ctx = audio(true); if (!ctx) return null;
  try { const l = (await index())[type].find((q) => q[3].startsWith(start)); return l ? spoken(ctx, type, l[3], l[2], await ctx.decodeAudioData(await bytes(l[0], l[1]))) : null; } catch { return null; }
}
/** Seconds he still needs to finish what he's saying. */
export const speaking = () => (now ? Math.max(0, (till - Date.now()) / 1000) : 0);
/** Not a hard stop in the middle of a word: he fades. */
export function quiet() { if (!now) return; const { s, g, ctx } = now; now = null; try { g.gain.setTargetAtTime(0, ctx.currentTime, 0.05); s.stop(ctx.currentTime + 0.25); } catch { /* over already */ } }
export function setVows(v) { on = v; if (!v) quiet(); }
export const readyVows = () => { if (on) index().catch(() => {}); };

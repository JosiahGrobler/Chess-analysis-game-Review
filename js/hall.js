// The voice of the arena, for the finishers: a giant calls out the fight, the mate and the verdict. A real man, Mark Nelson, out of public domain
// LibriVox recordings, made deeper and set in a great hall (tools/announcer.py). data/hall.json: { name: ['the words', seconds, the sound], … }
import { audio } from './sound.js';
import { makeRoom } from './sfx.js';

let book = null, desk = null, now = null, last = ''; const got = new Map();
const words = () => (book ||= fetch('data/hall.json?v=1').then((r) => (r.ok ? r.json() : Promise.reject(new Error('hall')))).catch((e) => { book = null; throw e; }));
async function load(name) {
  if (got.has(name)) return; const ctx = audio(); if (!ctx) return;
  try { const [text, sec, raw] = (await words())[name]; got.set(name, { text, sec, buf: await ctx.decodeAudioData(Uint8Array.from(atob(raw), (c) => c.charCodeAt(0)).buffer) }); } catch { /* he keeps quiet */ }
}
/** What he shouts when it begins; never the same one twice running. */
export const DARES = ['fight', 'todeath', 'deathto', 'finish', 'youdie'];
export function dare() { const l = DARES.filter((d) => d !== last); return (last = l[Math.floor(Math.random() * l.length)]); }
/** Get his words for this finisher before they're needed. */
export const readyHall = (way) => Promise.all([...DARES, 'mate', way].map(load));
/** He says it. Gives { text, sec }, or null when there's no sound for it (sounds off, not loaded). */
export function shout(name) {
  const q = got.get(name), ctx = audio(true); if (!q || !ctx || document.hidden) return null; hushHall();
  if (!desk || desk.context !== ctx) { desk = ctx.createGain(); desk.gain.value = 1.3; const c = ctx.createDynamicsCompressor(); c.threshold.value = -8; c.knee.value = 6; c.ratio.value = 6; c.attack.value = 0.003; c.release.value = 0.2; desk.connect(c); c.connect(ctx.destination); }
  const s = ctx.createBufferSource(), g = ctx.createGain(), me = { s, g, ctx }; s.buffer = q.buf; s.connect(g); g.connect(desk); s.onended = () => { if (now === me) now = null; }; makeRoom(q.sec + 0.2); s.start(); now = me; return { text: q.text, sec: q.sec };
}
export function hushHall() { if (!now) return; const { s, g, ctx } = now; now = null; try { g.gain.setTargetAtTime(0, ctx.currentTime, 0.08); s.stop(ctx.currentTime + 0.4); } catch { /* over already */ } }

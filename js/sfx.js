// Recorded sounds (Kenney's packs and the SFX Kit by Wyzowl, all CC0; mixed for this app): blades, wood, glass, drums.
import { play, audio } from './sound.js';

const NAMES = ['slash', 'draw', 'slam', 'crack', 'shatter', 'knock1', 'knock2', 'knock3', 'topple', 'drum', 'boom', 'whoosh', 'ring', 'hit1', 'hit2', 'hit3'];
/** A pack is one JSON file with every clip in it, so there is only one file to fetch (and to upload). */
const packs = new Map();
export function clips(pack) {
  if (!packs.has(pack)) packs.set(pack, fetch(`data/${pack}.json?v=2`).then((r) => (r.ok ? r.json() : Promise.reject(new Error(pack)))).catch(() => { packs.delete(pack); return {}; }));
  return packs.get(pack);
}
/** One clip, ready to play, or null. */
export async function clip(pack, name, ctx) {
  const t = (await clips(pack))[name]; if (!t) return null;
  const raw = Uint8Array.from(atob(t), (c) => c.charCodeAt(0)).buffer;
  return new Promise((ok, no) => ctx.decodeAudioData(raw, ok, no)).catch(() => null);
}

let lowTill = 0;
/** Everything else steps back for this many seconds: somebody's talking. */
export function makeRoom(sec) { lowTill = Date.now() + sec * 1000; }
const got = new Map();
async function load(name) {
  if (got.has(name)) return got.get(name);
  const ctx = audio(); if (!ctx) return null;
  const p = clip('sfx', name, ctx); got.set(name, p);
  p.then((b) => { if (b) p.ready = b; else got.delete(name); }); return p;
}
/** Get them before they're needed, so that the blow and its sound land together. */
export function readySounds() { if (audio()) NAMES.forEach(load); }
export function sfx(name, gain = 1) {
  if (name === 'choir') { play('choir'); return; }
  const ctx = audio(true); if (!ctx) return; // sounds are off, or not allowed yet
  const p = got.get(name), b = p && p.ready; if (!b) { load(name); return; } // too late for this one
  const s = ctx.createBufferSource(), g = ctx.createGain(); s.buffer = b; s.playbackRate.value = 0.96 + Math.random() * 0.08; g.gain.value = gain * (Date.now() < lowTill ? 0.36 : 0.8); s.connect(g); g.connect(ctx.destination); s.start();
}

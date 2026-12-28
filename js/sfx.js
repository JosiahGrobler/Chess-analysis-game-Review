// Recorded sounds (Kenney's packs, the SFX Kit by Wyzowl and FSD50K's CC0 clips, mixed for this app): blades, hammers, stone, thunder, drums.
import { play, audio } from './sound.js';

const NAMES = ['slash', 'draw', 'slam', 'crack', 'shatter', 'knock1', 'knock2', 'knock3', 'topple', 'drum', 'boom', 'whoosh', 'ring', 'hit1', 'hit2', 'hit3'];
/** The sounds of a fight: each has several takes, and the same take never comes twice in a row. */
const TAKES = { blade: 4, long: 3, heavy: 3, lance: 2, staff: 3, cut: 5, crush: 4, stab: 3, clang: 5, clunk: 3, bash: 3, bolt: 3, split: 4, slide: 3, land: 4, bits: 4, lava: 0, volt: 0, burst: 3, blast: 4, chill: 3, gust: 2 }, last = {};
const take = (name) => { const n = TAKES[name]; if (!n) return name; let i = 1 + Math.floor(Math.random() * n); if (i === last[name]) i = 1 + (i % n); last[name] = i; return name + i; };
/** A pack is one JSON file with every clip in it, so there is only one file to fetch (and to upload). */
const packs = new Map();
export function clips(pack) {
  if (!packs.has(pack)) packs.set(pack, fetch(`data/${pack}.json?v=3`).then((r) => (r.ok ? r.json() : Promise.reject(new Error(pack)))).catch(() => { packs.delete(pack); return {}; }));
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
  const p = clip(name.replace(/\d$/, '') in TAKES ? 'fight' : 'sfx', name, ctx); got.set(name, p);
  p.then((b) => { if (b) p.ready = b; else got.delete(name); }); return p;
}
/** Get them before they're needed, so that the blow and its sound land together. */
export function readySounds() { if (audio()) NAMES.forEach(load); }
/** The same for a fight, just before one starts: these are only fetched by who fights. */
export function readyFight() { if (audio()) for (const [k, n] of Object.entries(TAKES)) for (let i = n ? 1 : 0; i <= n; i++) load(k + (i || '')); }
let desk = null;
/** Everything goes through one desk, which holds the loudest moments down so that a blow never crackles on a small speaker. */
function out(ctx) { if (!desk || desk.context !== ctx) { desk = ctx.createDynamicsCompressor(); desk.threshold.value = -9; desk.knee.value = 8; desk.ratio.value = 6; desk.attack.value = 0.002; desk.release.value = 0.16; desk.connect(ctx.destination); } return desk; }
let voices = 0;
export function sfx(name, gain = 1) {
  if (name === 'choir') { play('choir'); return; }
  const ctx = audio(true); if (!ctx) return; // sounds are off, or not allowed yet
  name = take(name); if (voices > 14 && gain < 0.3) return; // in the thick of it nobody hears a pebble
  const p = got.get(name), b = p && p.ready; if (!b) { load(name); return; } // too late for this one
  const s = ctx.createBufferSource(), g = ctx.createGain(); s.buffer = b; s.playbackRate.value = 0.94 + Math.random() * 0.12; g.gain.value = gain * (Date.now() < lowTill ? 0.36 : 0.8); s.connect(g); g.connect(out(ctx)); voices++; s.onended = () => { voices--; }; s.start();
}

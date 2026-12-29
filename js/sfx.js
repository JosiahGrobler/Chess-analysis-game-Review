// Recorded sounds (Kenney's packs, the SFX Kit by Wyzowl and FSD50K's CC0 clips, mixed for this app): blades, hammers, stone, thunder, drums.
import { play, audio } from './sound.js';

const NAMES = ['slash', 'draw', 'slam', 'crack', 'shatter', 'knock1', 'knock2', 'knock3', 'topple', 'drum', 'boom', 'whoosh', 'ring', 'hit1', 'hit2', 'hit3'];
/** The sounds of a fight: each has several takes, and the same take never comes twice in a row. */
const TAKES = { blade: 4, long: 3, heavy: 3, lance: 2, staff: 3, cut: 5, crush: 4, stab: 3, clang: 5, clunk: 3, bash: 3, bolt: 3, split: 4, slide: 3, land: 4, bits: 4, lava: 0, volt: 0, burst: 3, blast: 4, chill: 3, gust: 2, cry: 8, scream: 8, cheer: 2, hooves: 2 }, last = {}, WAR = new Set(['charge', 'cry', 'scream', 'cheer', 'triumph', 'hooves', 'neigh', 'din']);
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
  const kind = name.replace(/\d$/, ''), p = clip(WAR.has(kind) ? 'war' : kind in TAKES ? 'fight' : 'sfx', name, ctx); got.set(name, p);
  p.then((b) => { if (b) p.ready = b; else got.delete(name); }); return p;
}
/** Get them before they're needed, so that the blow and its sound land together. */
export function readySounds() { if (audio()) NAMES.forEach(load); }
/** The same for a fight, just before one starts: these are only fetched by who fights. */
export function readyFight() { if (audio()) for (const [k, n] of Object.entries(TAKES)) if (!WAR.has(k)) for (let i = n ? 1 : 0; i <= n; i++) load(k + (i || '')); }
/** And for a war. */
export function readyWar() { if (audio()) for (const [k, n] of [['charge', 2], ['cry', 8], ['scream', 8], ['cheer', 2], ['hooves', 2], ['triumph', 0], ['neigh', 0], ['din', 0]]) for (let i = n ? 1 : 0; i <= n; i++) load(k + (i || '')); }
let desk = null;
/** Everything goes through one desk, which holds the loudest moments down so that a blow never crackles on a small speaker. */
function out(ctx) { if (!desk || desk.context !== ctx) { desk = ctx.createDynamicsCompressor(); desk.threshold.value = -9; desk.knee.value = 8; desk.ratio.value = 6; desk.attack.value = 0.002; desk.release.value = 0.16; desk.connect(ctx.destination); } return desk; }
/** The voices of the armies have a way of their own to the desk: louder, and lifted where words and screams are clear, so that steel doesn't cover them. */
const LUNGS = new Set(['charge', 'cry', 'scream', 'cheer', 'triumph']); let throat = null;
function crowdDesk(ctx) { if (throat && throat.context === ctx) return throat; const g = ctx.createGain(), low = ctx.createBiquadFilter(), hi = ctx.createBiquadFilter(); g.gain.value = 1.75; low.type = 'highpass'; low.frequency.value = 160; hi.type = 'peaking'; hi.frequency.value = 2300; hi.Q.value = 0.7; hi.gain.value = 5; g.connect(low); low.connect(hi); hi.connect(out(ctx)); return (throat = g); }
let voices = 0;
export function sfx(name, gain = 1) {
  if (name === 'choir') { play('choir'); return; }
  const ctx = audio(true); if (!ctx) return; // sounds are off, or not allowed yet
  const men = LUNGS.has(name); name = take(name); if (voices > 14 && gain < 0.3) return; // in the thick of it nobody hears a pebble
  const p = got.get(name), b = p && p.ready; if (!b) { load(name); return; } // too late for this one
  const s = ctx.createBufferSource(), g = ctx.createGain(); s.buffer = b; s.playbackRate.value = 0.94 + Math.random() * 0.12; g.gain.value = gain * (Date.now() < lowTill ? (men ? 0.6 : 0.36) : 0.8); s.connect(g); g.connect(men ? crowdDesk(ctx) : out(ctx)); voices++; s.onended = () => { voices--; }; s.start();
}

/** What goes on underneath for as long as somebody keeps asking for it: the noise of a battle. Stop asking, and it fades away by itself. */
const under = { s: null, g: null, name: '', timer: 0 };
export function bed(name, gain) {
  const ctx = audio(true); if (!ctx) return; const p = got.get(name), b = p && p.ready; if (!b) { load(name); return; }
  if (!under.s || under.name !== name || under.g.context !== ctx) { still(); const s = ctx.createBufferSource(), g = ctx.createGain(); s.buffer = b; s.loop = true; g.gain.value = 0.0001; s.connect(g); g.connect(out(ctx)); s.start(0, Math.random() * b.duration); Object.assign(under, { s, g, name }); }
  under.g.gain.setTargetAtTime(gain * (Date.now() < lowTill ? 0.45 : 1), ctx.currentTime, 0.25); clearTimeout(under.timer); under.timer = setTimeout(still, 800);
}
export function still() { clearTimeout(under.timer); const { s, g } = under; under.s = null; if (!s) return; try { g.gain.setTargetAtTime(0.0001, g.context.currentTime, 0.12); s.stop(g.context.currentTime + 0.6); } catch { /* already gone */ } }

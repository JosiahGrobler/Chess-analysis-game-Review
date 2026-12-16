// Natural voice controller: talks to tts-worker.js and plays the audio it makes.
// Sentences are made one ahead, so the next one is ready while the current one plays.
// If anything goes wrong, speech.js falls back to the phone's own voice.

export const NATURAL_VOICES = [
  { id: 'af_heart', label: 'Heart (American, warm)' },
  { id: 'am_michael', label: 'Michael (American, calm)' },
  { id: 'am_fenrir', label: 'Fenrir (American, deep)' },
  { id: 'af_bella', label: 'Bella (American, bright)' },
  { id: 'bf_emma', label: 'Emma (British)' },
  { id: 'bm_george', label: 'George (British)' },
];

let worker = null;
let state = 'off'; // off | loading | ready | failed
let loadPromise = null;
let ctx = null;
let seq = 0;
let token = 0;
let current = null; // playing AudioBufferSourceNode
const waiting = new Map();
const listeners = new Set();
let progress = { loaded: 0, total: 0 };
let mode = null; // 'webgpu' | 'wasm'
const cache = new Map(); // voice|speed|text -> Promise<audio>
export function naturalMode() { return mode; }

export function naturalSupported() {
  return typeof Worker !== 'undefined' && typeof WebAssembly !== 'undefined' && !!(window.AudioContext || window.webkitAudioContext);
}
export function naturalState() { return state; }
export function naturalProgress() { return progress; }
export function onNaturalChange(fn) { listeners.add(fn); return () => listeners.delete(fn); }
function emit() { for (const fn of listeners) try { fn(state, progress); } catch { /* ignore */ } }

function ensureWorker() {
  if (worker) return worker;
  worker = new Worker(new URL('./tts-worker.js', import.meta.url), { type: 'module' });
  worker.onmessage = (e) => {
    const m = e.data || {};
    if (m.type === 'progress') { progress = { loaded: m.loaded, total: m.total }; emit(); }
    else if (m.type === 'ready') { state = 'ready'; mode = m.mode || null; emit(); }
    else if (m.type === 'audio' || m.type === 'error') {
      const w = waiting.get(m.id);
      if (m.id == null && m.type === 'error') { console.warn('voice: ' + m.message); state = 'failed'; emit(); }
      if (w) { waiting.delete(m.id); m.type === 'audio' ? w.resolve(m) : w.reject(new Error(m.message)); }
    }
  };
  worker.onerror = () => { state = 'failed'; emit(); for (const w of waiting.values()) w.reject(new Error('voice stopped')); waiting.clear(); };
  return worker;
}

/** Download (first time) and start the natural voice. Resolves true when ready. */
let wantGpu = null;
export function loadNatural({ gpu = false } = {}) {
  if (wantGpu !== null && wantGpu !== gpu && worker) {
    // switching between the small and the fast voice: start a fresh engine
    try { worker.terminate(); } catch { /* ignore */ }
    worker = null; loadPromise = null; state = 'off'; mode = null; cache.clear();
    for (const w of waiting.values()) w.reject(new Error('voice restarted'));
    waiting.clear();
  }
  wantGpu = gpu;
  if (state === 'ready') return Promise.resolve(true);
  if (loadPromise) return loadPromise;
  if (!naturalSupported()) { state = 'failed'; emit(); return Promise.resolve(false); }
  state = 'loading'; emit();
  loadPromise = new Promise((resolve) => {
    const w = ensureWorker();
    const done = (ok) => { off(); loadPromise = ok ? loadPromise : null; resolve(ok); };
    const off = onNaturalChange((s) => { if (s === 'ready') done(true); else if (s === 'failed') done(false); });
    w.postMessage({ type: 'load', gpu });
  });
  return loadPromise;
}

function audioCtx() {
  if (ctx) { if (ctx.state === 'suspended') ctx.resume().catch(() => {}); return ctx; }
  const AC = window.AudioContext || window.webkitAudioContext;
  ctx = new AC();
  return ctx;
}
/** Call from a tap so phones allow sound later. */
export function unlockNatural() { try { audioCtx(); } catch { /* ignore */ } }

function synth(text, voice, speed) {
  const key = `${voice}|${speed}|${text}`;
  if (cache.has(key)) return cache.get(key);
  const id = ++seq;
  const p = new Promise((resolve, reject) => {
    waiting.set(id, { resolve, reject });
    ensureWorker().postMessage({ type: 'say', id, text, voice, speed });
  });
  p.catch(() => cache.delete(key));
  cache.set(key, p);
  while (cache.size > 40) cache.delete(cache.keys().next().value);
  return p;
}

/** Start making audio for sentences that will be spoken soon (e.g. the next lesson step). */
export function prefetchNatural(sentences, { voice = 'af_heart', speed = 1 } = {}) {
  if (state !== 'ready') return;
  for (const s of sentences.filter((x) => x && x.trim()).slice(0, 3)) synth(s, voice, speed);
}

const live = new Set(); // every sound started, so "stop" really silences all of them
async function play(msg, my) {
  if (my !== token) return;
  const c = audioCtx();
  // If the phone has paused sound, try to wake it. If it stays paused, skip this sentence instead of
  // queueing it: queued audio would otherwise play later "out of nowhere".
  if (c.state !== 'running') {
    try { await Promise.race([c.resume(), new Promise((r) => setTimeout(r, 800))]); } catch { /* ignore */ }
    if (my !== token) return;
    if (c.state !== 'running') throw new Error('sound is paused'); // let the phone voice say it instead
  }
  return new Promise((resolve) => {
    if (my !== token) { resolve(); return; }
    const buf = c.createBuffer(1, msg.data.length, msg.rate);
    buf.copyToChannel(msg.data, 0);
    const src = c.createBufferSource();
    src.buffer = buf;
    src.connect(c.destination);
    current = src;
    live.add(src);
    let done = false;
    const finish = () => { if (done) return; done = true; clearTimeout(guard); live.delete(src); try { src.stop(); } catch { /* ignore */ } if (current === src) current = null; resolve(); };
    const guard = setTimeout(finish, buf.duration * 1000 + 1500);
    src.onended = finish;
    src.start();
  });
}

/** Speak sentences with the natural voice. Resolves when done or stopped; rejects if the voice fails. */
export async function speakNatural(sentences, { voice = 'af_heart', speed = 1 } = {}) {
  const my = ++token;
  stopAudio();
  if (state !== 'ready') throw new Error('natural voice not ready');
  const list = sentences.filter((s) => s && s.trim());
  if (!list.length) return;
  let next = synth(list[0], voice, speed);
  for (let k = 0; k < list.length; k++) {
    const msg = await next;
    if (my !== token) return;
    if (k + 1 < list.length) next = synth(list[k + 1], voice, speed);
    await play(msg, my);
    if (my !== token) return;
  }
}

function stopAudio() { for (const x of live) { try { x.stop(); } catch { /* ignore */ } } live.clear(); current = null; }
export function stopNatural() { token++; stopAudio(); }

// for automated tests only
export const _test = { get state() { return state; } };

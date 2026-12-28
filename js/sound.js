// Move sounds made on the fly with the Web Audio API (no sound files to download).
// Phones only allow sound after the first tap, so we unlock one shared AudioContext on that tap
// and reuse it; auto-play never triggers blocked-audio errors.
let ctx = null;
let enabled = true;

export function setSoundEnabled(v) { enabled = !!v; }

/** The shared context, for recorded sounds. now: only if it may make a sound at this moment. */
export const audio = (now = false) => (now && (!enabled || !ctx || ctx.state !== 'running') ? null : ctx);

export function unlockAudio() {
  if (ctx) { if (ctx.state === 'suspended') ctx.resume().then(() => wanted && ambience(wanted)).catch(() => {}); return; }
  const AC = window.AudioContext || window.webkitAudioContext;
  if (!AC) return;
  try { ctx = new AC(); ctx.resume().then(() => wanted && ambience(wanted)).catch(() => {}); } catch { ctx = null; }
}

function tone({ freq = 300, dur = 0.07, type = 'triangle', gain = 0.18, delay = 0, slide = 0, noise = false }) {
  if (!ctx || ctx.state !== 'running') return;
  const t0 = ctx.currentTime + delay;
  const g = ctx.createGain();
  g.gain.setValueAtTime(0.0001, t0);
  g.gain.exponentialRampToValueAtTime(gain, t0 + 0.005);
  g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
  g.connect(ctx.destination);
  if (noise) {
    const len = Math.floor(ctx.sampleRate * dur);
    const buf = ctx.createBuffer(1, len, ctx.sampleRate);
    const data = buf.getChannelData(0);
    for (let i = 0; i < len; i++) data[i] = (Math.random() * 2 - 1) * (1 - i / len);
    const src = ctx.createBufferSource();
    const f = ctx.createBiquadFilter();
    f.type = 'bandpass'; f.frequency.value = freq; f.Q.value = 1.2;
    src.buffer = buf; src.connect(f); f.connect(g); src.start(t0); src.stop(t0 + dur);
    return;
  }
  const o = ctx.createOscillator();
  o.type = type;
  o.frequency.setValueAtTime(freq, t0);
  if (slide) o.frequency.exponentialRampToValueAtTime(freq * slide, t0 + dur);
  o.connect(g); o.start(t0); o.stop(t0 + dur + 0.02);
}

/** kind: move | capture | check | castle | end | good | bad | whoosh | snap | hop | tada */
/** Plays even when move sounds are off (used by the Mon Dieu switch, which has its own setting). */
export function playAlways(kind) { const was = enabled; enabled = true; try { play(kind); } finally { enabled = was; } }

export function play(kind) {
  if (!enabled) return;
  switch (kind) {
    case 'capture': tone({ freq: 900, dur: 0.09, noise: true, gain: 0.5 }); tone({ freq: 180, dur: 0.08, gain: 0.15, delay: 0.01 }); break;
    case 'check': tone({ freq: 1100, dur: 0.08, noise: true, gain: 0.35 }); tone({ freq: 660, dur: 0.12, type: 'sine', gain: 0.12, delay: 0.04 }); break;
    case 'castle': tone({ freq: 1300, dur: 0.06, noise: true, gain: 0.35 }); tone({ freq: 1300, dur: 0.06, noise: true, gain: 0.35, delay: 0.09 }); break;
    case 'end': tone({ freq: 523, dur: 0.18, type: 'sine', gain: 0.12 }); tone({ freq: 392, dur: 0.3, type: 'sine', gain: 0.12, delay: 0.16 }); break;
    case 'good': tone({ freq: 660, dur: 0.12, type: 'sine', gain: 0.12 }); tone({ freq: 990, dur: 0.18, type: 'sine', gain: 0.12, delay: 0.1 }); break;
    case 'bad': tone({ freq: 300, dur: 0.22, type: 'sine', gain: 0.12, slide: 0.7 }); break;
    case 'whoosh': tone({ freq: 700, dur: 0.3, noise: true, gain: 0.16 }); break;
    case 'snap': // a metal piece set into stone
      tone({ freq: 1700, dur: 0.045, noise: true, gain: 0.5 }); tone({ freq: 170, dur: 0.12, type: 'sine', gain: 0.26 }); tone({ freq: 1318, dur: 0.5, type: 'sine', gain: 0.05, delay: 0.02 }); break;
    case 'build': // stones coming down into place
      [0, 0.13, 0.24, 0.42].forEach((d, i) => { tone({ freq: 420 - i * 60, dur: 0.16, noise: true, gain: 0.42, delay: d }); tone({ freq: 92 - i * 8, dur: 0.2, type: 'sine', gain: 0.2, delay: d }); }); break;
    case 'creak': // an old lid on dry hinges
      [0, 0.16, 0.3, 0.47].forEach((d, i) => tone({ freq: 150 + i * 34, dur: 0.17, type: 'sawtooth', gain: 0.035, delay: d, slide: 1.35 })); tone({ freq: 300, dur: 0.6, noise: true, gain: 0.07 }); break;
    case 'thunder': tone({ freq: 2400, dur: 0.12, noise: true, gain: 0.6 }); [0.05, 0.3, 0.62].forEach((d, i) => tone({ freq: 130 - i * 25, dur: 1.1 + i * 0.5, noise: true, gain: 1.1 - i * 0.2, delay: d })); tone({ freq: 52, dur: 1.6, type: 'sine', gain: 0.3, delay: 0.08, slide: 0.6 }); break;
    case 'equip': tone({ freq: 3200, dur: 0.07, noise: true, gain: 0.35 }); tone({ freq: 240, dur: 0.14, gain: 0.18 }); tone({ freq: 880, dur: 0.5, type: 'sine', gain: 0.06, delay: 0.08, slide: 1.5 }); break;
    case 'blade': tone({ freq: 5200, dur: 0.22, noise: true, gain: 0.35 }); tone({ freq: 2600, dur: 0.5, type: 'sine', gain: 0.05, slide: 1.25 }); tone({ freq: 3900, dur: 0.42, type: 'sine', gain: 0.03 }); break;
    case 'wood': tone({ freq: 640, dur: 0.07, noise: true, gain: 0.5 }); tone({ freq: 210, dur: 0.1, gain: 0.2 }); tone({ freq: 560, dur: 0.05, noise: true, gain: 0.28, delay: 0.13 }); break;
    case 'coin': [0, 0.11, 0.19, 0.245].forEach((d, i) => tone({ freq: 2350 + i * 60, dur: 0.24 - i * 0.04, type: 'sine', gain: 0.07 - i * 0.012, delay: d })); break;
    case 'stone': tone({ freq: 240, dur: 0.5, noise: true, gain: 0.95 }); tone({ freq: 74, dur: 0.6, type: 'sine', gain: 0.5, slide: 0.5 }); tone({ freq: 900, dur: 0.16, noise: true, gain: 0.4 }); break;
    case 'glass': for (let i = 0; i < 9; i++) tone({ freq: 2100 + Math.random() * 3600, dur: 0.12 + Math.random() * 0.3, type: 'sine', gain: 0.045, delay: i * 0.028 }); tone({ freq: 5200, dur: 0.3, noise: true, gain: 0.35 }); break;
    case 'crack': [0, 0.12, 0.2, 0.34, 0.41].forEach((d) => tone({ freq: 3000 + Math.random() * 2400, dur: 0.05, noise: true, gain: 0.4, delay: d })); break;
    case 'choir': [220, 277, 330, 440].forEach((f) => tone({ freq: f, dur: 1.2, gain: 0.05, delay: 0.02 })); break;
    case 'horn': // a war horn: a fifth, then up
      [[147, 0, 0.55], [220, 0.5, 1.25]].forEach(([q, d, n]) => [1, 1.004, 2, 0.5].forEach((m, i) => tone({ freq: q * m, dur: n, type: i === 3 ? 'sine' : 'sawtooth', gain: [0.05, 0.05, 0.014, 0.09][i], delay: d }))); break;
    case 'drum': tone({ freq: 88, dur: 0.42, type: 'sine', gain: 0.5, slide: 0.5 }); tone({ freq: 190, dur: 0.1, noise: true, gain: 0.3 }); break;
    case 'march': [0, 0.17, 0.34, 0.51].forEach((d) => tone({ freq: 170, dur: 0.11, noise: true, gain: 0.55, delay: d })); break;
    case 'gallop': [0, 0.09, 0.18, 0.42, 0.51, 0.6].forEach((d, i) => { tone({ freq: 330 + (i % 3) * 70, dur: 0.06, noise: true, gain: 0.5, delay: d }); tone({ freq: 105, dur: 0.08, type: 'sine', gain: 0.25, delay: d }); }); break;
    case 'crowd': [420, 560, 760, 940].forEach((f, i) => tone({ freq: f, dur: 0.7, noise: true, gain: 0.32, delay: i * 0.03 })); break;
    case 'page': tone({ freq: 3400, dur: 0.16, noise: true, gain: 0.2 }); tone({ freq: 1700, dur: 0.2, noise: true, gain: 0.16, delay: 0.08 }); break;
    case 'hop': tone({ freq: 1200, dur: 0.05, noise: true, gain: 0.3 }); break;
    case 'tada': [196, 294, 392, 494].forEach((f, i) => tone({ freq: f, dur: 1.3, type: 'sine', gain: 0.09, delay: i * 0.07 })); break;
    case 'drama': // "dun-dun-DUUUN" before Mon Dieu
      tone({ freq: 196, dur: 0.16, type: 'sawtooth', gain: 0.22 });
      tone({ freq: 185, dur: 0.16, type: 'sawtooth', gain: 0.22, delay: 0.2 });
      tone({ freq: 147, dur: 0.75, type: 'sawtooth', gain: 0.28, delay: 0.42, slide: 0.94 });
      tone({ freq: 73, dur: 0.75, type: 'square', gain: 0.14, delay: 0.42, slide: 0.94 });
      tone({ freq: 400, dur: 0.3, noise: true, gain: 0.45, delay: 0.42 });
      break;
    default: tone({ freq: 1500, dur: 0.06, noise: true, gain: 0.4 });
  }
}

// ---------- background sounds: birds, crickets, a fire ----------
let bedOn = true, bed = null, wanted = null;
export function setAmbience(v) { bedOn = !!v; if (!bedOn) quiet(); else if (wanted) ambience(wanted); }
function quiet() {
  if (!bed) return;
  const b = bed; bed = null;
  clearTimeout(b.timer);
}
/** What calls now and then in each season. The wind is separate, see gust: a constant one is annoying. */
const BEDS = { spring: { calls: 'bird' }, summer: { calls: 'bird' }, harvest: { calls: 'crow' }, ember: { calls: 'fire' }, night: { calls: 'cricket' }, frost: { calls: null }, delta: { calls: 'river' }, even: { calls: 'cowbell' }, steppe: { calls: 'riders' }, arches: { calls: 'toll' }, hedge: { calls: 'branches' }, wreck: { calls: 'buoy' }, stacks: { calls: 'pages' }, twain: { calls: 'choirs' }, vigil: { calls: 'foghorn' }, kilns: { calls: 'axes' }, rookery: { calls: 'rooks' }, fair: { calls: 'fairground' }, ledger: { calls: 'clerks' } };
/** Start the air of a season (null: silence), only on the road, never during a puzzle. Very quiet, under everything else. */
export function ambience(id) {
  wanted = id;
  if (bed && bed.id === id) return;
  quiet();
  const B = BEDS[id];
  if (!B || !bedOn || !ctx || ctx.state !== 'running') return;
  const me = bed = { id, timer: 0 };
  const call = () => {
    if (bed !== me) return;
    if (!document.hidden) CALLS[B.calls]();
    me.timer = setTimeout(call, B.calls === 'fire' ? 250 + Math.random() * 900 : B.calls === 'cricket' ? 1100 + Math.random() * 1500 : 5000 + Math.random() * 9000);
  };
  if (B.calls) me.timer = setTimeout(call, 1800);
}
/** One soft breath of wind from left to right, three seconds, then nothing. Only where you can see it blow. */
export function gust(k = 1) {
  if (!enabled || !bedOn || !ctx || ctx.state !== 'running' || document.hidden) return;
  const dur = 3.4, t0 = ctx.currentTime, len = Math.floor(ctx.sampleRate * dur), buf = ctx.createBuffer(1, len, ctx.sampleRate), d = buf.getChannelData(0);
  let last = 0; for (let i = 0; i < len; i++) { last = last * 0.97 + (Math.random() * 2 - 1) * 0.03; d[i] = last * 5; }
  const src = ctx.createBufferSource(), f = ctx.createBiquadFilter(), g = ctx.createGain(), pan = ctx.createStereoPanner ? ctx.createStereoPanner() : null;
  src.buffer = buf; f.type = 'lowpass'; f.frequency.setValueAtTime(260, t0); f.frequency.linearRampToValueAtTime(620, t0 + dur * 0.45); f.frequency.linearRampToValueAtTime(240, t0 + dur);
  g.gain.setValueAtTime(0.0001, t0); g.gain.linearRampToValueAtTime(0.028 * k, t0 + dur * 0.42); g.gain.linearRampToValueAtTime(0.0001, t0 + dur);
  src.connect(f); f.connect(g);
  if (pan) { pan.pan.setValueAtTime(-0.7, t0); pan.pan.linearRampToValueAtTime(0.7, t0 + dur); g.connect(pan); pan.connect(ctx.destination); } else g.connect(ctx.destination);
  src.start(t0); src.stop(t0 + dur);
}
const CALLS = {
  bird: () => { const f = 2300 + Math.random() * 1500, n = 2 + Math.floor(Math.random() * 4); for (let i = 0; i < n; i++) tone({ freq: f * (1 + (i % 2) * 0.12), dur: 0.09, type: 'sine', gain: 0.014, delay: i * 0.13, slide: 1.25 }); },
  // frogs answering each other, a drip into still water, and now and then somebody's flute a long way off
  river: () => { const r = Math.random(); if (r < 0.5) { const f = 150 + Math.random() * 60, n = 2 + Math.floor(Math.random() * 3); for (let i = 0; i < n; i++) tone({ freq: f * (i % 2 ? 1.5 : 1), dur: 0.13, type: 'sawtooth', gain: 0.012, delay: i * 0.3, slide: 1.35 }); } else if (r < 0.82) for (let i = 0; i < 3; i++) tone({ freq: 900 + Math.random() * 700, dur: 0.07, type: 'sine', gain: 0.02, delay: i * (0.2 + Math.random() * 0.3), slide: 1.7 }); else [0, 3, 5, 3, 7].forEach((s, i) => tone({ freq: 523 * 2 ** (s / 12), dur: 0.5, type: 'sine', gain: 0.008, delay: i * 0.42 })); },
  // one cow with a bell, somewhere in the long grass
  cowbell: () => { const n = 2 + Math.floor(Math.random() * 4); for (let i = 0; i < n; i++) { const d = i * (0.42 + Math.random() * 0.25), k = 0.5 + Math.random() * 0.5; tone({ freq: 587, dur: 0.34, gain: 0.012 * k, delay: d }); tone({ freq: 845, dur: 0.24, type: 'square', gain: 0.003 * k, delay: d }); } },
  // orders given by whistling, an answer from further off, and sometimes hooves
  riders: () => { if (Math.random() < 0.65) { const f = 1500 + Math.random() * 400; [[1, 0.2, 1.5], [1.5, 0.12, 0.8], [1.2, 0.34, 1.35]].forEach(([k, dur, slide], i) => { tone({ freq: f * k, dur, type: 'sine', gain: 0.013, delay: i * 0.26, slide }); tone({ freq: f * k * 0.94, dur, type: 'sine', gain: 0.005, delay: 1.7 + i * 0.26, slide }); }); } else for (let i = 0; i < 12; i++) tone({ freq: 120 + (i % 3) * 22, dur: 0.07, noise: true, gain: 0.05 * Math.sin(((i + 1) / 13) * Math.PI), delay: Math.floor(i / 3) * 0.42 + (i % 3) * 0.1 }); },
  // water slapping under an arch; now and then a coin rolls into a box and a bell answers
  toll: () => { if (Math.random() < 0.6) { const n = 3 + Math.floor(Math.random() * 3); for (let i = 0; i < n; i++) tone({ freq: 340 + Math.random() * 260, dur: 0.09, type: 'sine', gain: 0.013, delay: i * (0.2 + Math.random() * 0.25), slide: 1.6 }); } else { [0, 0.16, 0.27, 0.34, 0.39].forEach((d, i) => tone({ freq: 3100 + (i % 2) * 420, dur: 0.05, type: 'triangle', gain: 0.009, delay: d })); tone({ freq: 1318, dur: 0.9, type: 'sine', gain: 0.009, delay: 0.8 }); tone({ freq: 3480, dur: 0.4, type: 'sine', gain: 0.002, delay: 0.8 }); } },
  // a bough creaking as it turns over, leaves settling after it; sometimes a woodpecker
  branches: () => { if (Math.random() < 0.7) { const f = 85 + Math.random() * 45; tone({ freq: f, dur: 0.5, type: 'sawtooth', gain: 0.008, slide: 1.4 }); tone({ freq: f * 1.5, dur: 0.35, type: 'sawtooth', gain: 0.005, delay: 0.5, slide: 0.7 }); for (let i = 0; i < 5; i++) tone({ freq: 2600 + Math.random() * 1800, dur: 0.07, noise: true, gain: 0.02, delay: 0.7 + i * 0.11 }); } else for (let i = 0; i < 9; i++) tone({ freq: 760, dur: 0.03, type: 'square', gain: 0.007, delay: i * 0.055 }); },
  // a bell buoy leaning over and back, timber creaking, or a gull
  buoy: () => { const r = Math.random(); if (r < 0.5) [0, 1.1, 1.9].forEach((d, i) => { const k = 1 - i * 0.25; tone({ freq: 494, dur: 1.1, type: 'sine', gain: 0.012 * k, delay: d }); tone({ freq: 1187, dur: 0.6, type: 'sine', gain: 0.005 * k, delay: d }); }); else if (r < 0.75) { tone({ freq: 95, dur: 0.6, type: 'sawtooth', gain: 0.008, slide: 1.25 }); tone({ freq: 120, dur: 0.5, type: 'sawtooth', gain: 0.007, delay: 0.75, slide: 0.8 }); } else for (let i = 0; i < 3; i++) tone({ freq: 1250 - i * 90, dur: 0.24, type: 'sawtooth', gain: 0.005, delay: i * 0.34, slide: 0.7 }); },
  // a page turned, then another; somewhere above, an owl
  pages: () => { if (Math.random() < 0.62) { const n = 1 + Math.floor(Math.random() * 3); for (let i = 0; i < n; i++) { const d = i * (0.9 + Math.random() * 0.5); [0, 0.05, 0.1, 0.17].forEach((q, j) => tone({ freq: 1500 + j * 700, dur: 0.08, noise: true, gain: 0.035 - j * 0.006, delay: d + q })); } } else [[0, 0.3], [0.5, 0.14], [0.68, 0.14], [0.86, 0.6]].forEach(([d, t]) => tone({ freq: 392, dur: t, type: 'sine', gain: 0.013, delay: d, slide: 0.93 })); },
  // two choirs with the same hymn, half a line apart and not quite in tune with each other; or the gulls they're both blamed for
  choirs: () => { if (Math.random() < 0.55) { const up = [0, 2, 4, 7, 5, 4, 2], sing = (f, d0) => up.forEach((s, i) => { const f1 = f * 2 ** (s / 12); tone({ freq: f1, dur: 0.62, type: 'triangle', gain: 0.007, delay: d0 + i * 0.52 }); tone({ freq: f1 * 1.5, dur: 0.6, type: 'sine', gain: 0.003, delay: d0 + i * 0.52 }); }); sing(262, 0); sing(264, 1.82); } else for (let i = 0; i < 4; i++) tone({ freq: 1420 - i * 70, dur: 0.16 + (i % 2) * 0.12, type: 'sawtooth', gain: 0.004, delay: i * 0.27 + (i > 1 ? 0.5 : 0), slide: 0.72 }); },
  // the horn on the roof of Greywatch, a long way off; or the gutter
  foghorn: () => { if (Math.random() < 0.4) { tone({ freq: 98, dur: 2.2, type: 'sawtooth', gain: 0.009 }); tone({ freq: 147, dur: 2.1, type: 'sine', gain: 0.012, delay: 0.05 }); tone({ freq: 73, dur: 0.9, type: 'sawtooth', gain: 0.008, delay: 2.2, slide: 0.94 }); } else { const n = 3 + Math.floor(Math.random() * 3); for (let i = 0; i < n; i++) tone({ freq: 1150 + (i % 2) * 260, dur: 0.05, type: 'sine', gain: 0.012, delay: i * 0.62 + Math.random() * 0.08, slide: 1.5 }); } },
  // two axes taking turns on the same tree, then wood shifting in a fire; now and then a scrap of somebody's tune
  axes: () => { const r = Math.random(); if (r < 0.55) { const n = 6 + Math.floor(Math.random() * 3); for (let i = 0; i < n; i++) { const f = i % 2 ? 210 : 265; tone({ freq: f, dur: 0.07, type: 'triangle', gain: 0.022, delay: i * 0.46, slide: 0.7 }); tone({ freq: 1900, dur: 0.03, noise: true, gain: 0.035, delay: i * 0.46 }); } } else if (r < 0.85) for (let i = 0; i < 9; i++) tone({ freq: 900 + Math.random() * 2600, dur: 0.02 + Math.random() * 0.03, noise: true, gain: 0.05, delay: Math.random() * 2.4 }); else [0, 4, 7, 9, 7, 4, 5, 2, 0].forEach((s, i) => tone({ freq: 330 * 2 ** (s / 12), dur: 0.34, type: 'sine', gain: 0.009, delay: i * 0.36 })); },
  // ten thousand of them settling down for the night, and most of them want the same branch
  // tent pegs going in, a whole crew in turn; or a barrel organ two meadows away, and it runs out of handle
  fairground: () => { if (Math.random() < 0.5) { const n = 6 + Math.floor(Math.random() * 4); for (let i = 0; i < n; i++) { const d = i * 0.3 + Math.random() * 0.03; tone({ freq: 880 + (i % 3) * 90, dur: 0.05, type: 'triangle', gain: 0.011, delay: d }); tone({ freq: 210, dur: 0.06, noise: true, gain: 0.04, delay: d }); } } else [0, 4, 7, 4, 9, 7, 4, 2, 5, 9, 5, 7].forEach((s, i) => { const d = i * 0.21 + (i > 8 ? (i - 8) ** 2 * 0.05 : 0), f = 523 * 2 ** (s / 12) * (i > 9 ? 0.985 : 1); tone({ freq: f, dur: 0.17, type: 'square', gain: 0.0022, delay: d }); tone({ freq: f * 2, dur: 0.15, type: 'sine', gain: 0.004, delay: d }); if (i % 3 === 0) tone({ freq: 131, dur: 0.16, type: 'triangle', gain: 0.009, delay: d }); }); },
  // a pen scratching along to the end of its line; then the stamp, twice
  clerks: () => { const n = 5 + Math.floor(Math.random() * 6); for (let i = 0; i < n; i++) tone({ freq: 3200 + Math.random() * 1500, dur: 0.05 + Math.random() * 0.06, noise: true, gain: 0.013, delay: i * 0.13 + Math.random() * 0.05 }); if (Math.random() < 0.6) for (const d of [0.5, 0.92]) { tone({ freq: 105, dur: 0.11, type: 'sine', gain: 0.03, delay: n * 0.14 + d, slide: 0.7 }); tone({ freq: 420, dur: 0.05, noise: true, gain: 0.05, delay: n * 0.14 + d }); } },
  rooks: () => { const n = 9 + Math.floor(Math.random() * 7); for (let i = 0; i < n; i++) { const near = Math.random(), f = 420 + Math.random() * 260; tone({ freq: f, dur: 0.16 + Math.random() * 0.12, type: 'sawtooth', gain: 0.002 + near * near * 0.006, delay: Math.random() * 3.2, slide: 0.78 }); } if (Math.random() < 0.4) for (let i = 0; i < 5; i++) tone({ freq: 700, dur: 0.05, noise: true, gain: 0.03, delay: 3.4 + i * 0.13 }); },
  crow: () => { for (let i = 0; i < 2 + Math.floor(Math.random() * 2); i++) tone({ freq: 620, dur: 0.24, type: 'sawtooth', gain: 0.008, delay: i * 0.38, slide: 0.75 }); },
  cricket: () => { for (let i = 0; i < 6; i++) tone({ freq: 4300, dur: 0.035, type: 'sine', gain: 0.008, delay: i * 0.055 }); },
  fire: () => tone({ freq: 1500 + Math.random() * 2500, dur: 0.02 + Math.random() * 0.03, noise: true, gain: 0.06 }),
};
/** The later lands bring their own sound: call(tone, k) plays one, k = 0 … 1 by chance (lands/landN.js). */
export function addBed(kind, call) { if (!call) return; CALLS[kind] = () => call(tone, Math.random()); BEDS[kind] = { calls: kind }; }
if (typeof document !== 'undefined') document.addEventListener('visibilitychange', () => { if (document.hidden) { const w = wanted; quiet(); wanted = w; } else if (wanted) ambience(wanted); });

/** Pick the right sound for a ply (SAN + flags). */
export function soundForMove(ply) {
  if (!ply) return 'move';
  if (ply.san.includes('#')) return 'end';
  if (ply.san.includes('+')) return 'check';
  if (ply.flags && (ply.flags.includes('k') || ply.flags.includes('q'))) return 'castle';
  if (ply.captured) return 'capture';
  return 'move';
}

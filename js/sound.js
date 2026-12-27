// Move sounds made on the fly with the Web Audio API (no sound files to download).
// Phones only allow sound after the first tap, so we unlock one shared AudioContext on that tap
// and reuse it; auto-play never triggers blocked-audio errors.
let ctx = null;
let enabled = true;

export function setSoundEnabled(v) { enabled = !!v; }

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
    case 'drum': tone({ freq: 88, dur: 0.42, type: 'sine', gain: 0.5, slide: 0.5 }); tone({ freq: 190, dur: 0.1, noise: true, gain: 0.3 }); break;
    case 'march': [0, 0.17, 0.34, 0.51].forEach((d) => tone({ freq: 170, dur: 0.11, noise: true, gain: 0.55, delay: d })); break;
    case 'gallop': [0, 0.09, 0.18, 0.42, 0.51, 0.6].forEach((d, i) => { tone({ freq: 330 + (i % 3) * 70, dur: 0.06, noise: true, gain: 0.5, delay: d }); tone({ freq: 105, dur: 0.08, type: 'sine', gain: 0.25, delay: d }); }); break;
    case 'crowd': [420, 560, 760, 940].forEach((f, i) => tone({ freq: f, dur: 0.7, noise: true, gain: 0.32, delay: i * 0.03 })); break;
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

// ---------- background sounds: wind, birds, crickets, a fire ----------
let bedOn = true, bed = null, wanted = null;
export function setAmbience(v) { bedOn = !!v; if (!bedOn) quiet(); else if (wanted) ambience(wanted); }
function quiet() {
  if (!bed) return;
  const b = bed; bed = null;
  clearTimeout(b.timer);
  try { b.out.gain.cancelScheduledValues(ctx.currentTime); b.out.gain.setTargetAtTime(0.0001, ctx.currentTime, 0.25); b.src.stop(ctx.currentTime + 1.5); } catch { /* already stopped */ }
}
/** wind: how much and how high; calls: what sounds now and then. */
const BEDS = { spring: { wind: 0.05, freq: 420, calls: 'bird' }, summer: { wind: 0.035, freq: 520, calls: 'bird' }, harvest: { wind: 0.075, freq: 460, calls: 'crow' }, ember: { wind: 0.06, freq: 300, calls: 'fire' }, night: { wind: 0.03, freq: 260, calls: 'cricket' }, frost: { wind: 0.1, freq: 620, calls: null } };
/** Start the air of a season (null: silence). Very quiet, under everything else. */
export function ambience(id) {
  wanted = id;
  if (bed && bed.id === id) return;
  quiet();
  const B = BEDS[id];
  if (!B || !bedOn || !ctx || ctx.state !== 'running') return;
  const len = ctx.sampleRate * 4, buf = ctx.createBuffer(1, len, ctx.sampleRate), d = buf.getChannelData(0);
  let last = 0;
  for (let i = 0; i < len; i++) { last = last * 0.96 + (Math.random() * 2 - 1) * 0.04; d[i] = last * 5; }
  for (let i = 0; i < 4000; i++) d[i] = d[i] * (i / 4000) + d[len - 4000 + i] * (1 - i / 4000); // no click where it loops
  const src = ctx.createBufferSource(), f = ctx.createBiquadFilter(), out = ctx.createGain(), sway = ctx.createOscillator(), depth = ctx.createGain();
  src.buffer = buf; src.loop = true; src.loopEnd = (len - 4000) / ctx.sampleRate;
  f.type = 'lowpass'; f.frequency.value = B.freq; sway.frequency.value = 0.11; depth.gain.value = B.freq * 0.45;
  sway.connect(depth); depth.connect(f.frequency); src.connect(f); f.connect(out); out.connect(ctx.destination);
  out.gain.value = 0.0001; out.gain.setTargetAtTime(B.wind, ctx.currentTime, 1.2);
  src.start(); sway.start(); src.onended = () => { sway.stop(); out.disconnect(); };
  const me = bed = { id, src, out, timer: 0 };
  const call = () => {
    if (bed !== me) return;
    if (!document.hidden) CALLS[B.calls]();
    me.timer = setTimeout(call, B.calls === 'fire' ? 250 + Math.random() * 900 : B.calls === 'cricket' ? 1100 + Math.random() * 1500 : 5000 + Math.random() * 9000);
  };
  if (B.calls) me.timer = setTimeout(call, 1800);
}
const CALLS = {
  bird: () => { const f = 2300 + Math.random() * 1500, n = 2 + Math.floor(Math.random() * 4); for (let i = 0; i < n; i++) tone({ freq: f * (1 + (i % 2) * 0.12), dur: 0.09, type: 'sine', gain: 0.014, delay: i * 0.13, slide: 1.25 }); },
  crow: () => { for (let i = 0; i < 2 + Math.floor(Math.random() * 2); i++) tone({ freq: 620, dur: 0.24, type: 'sawtooth', gain: 0.008, delay: i * 0.38, slide: 0.75 }); },
  cricket: () => { for (let i = 0; i < 6; i++) tone({ freq: 4300, dur: 0.035, type: 'sine', gain: 0.008, delay: i * 0.055 }); },
  fire: () => tone({ freq: 1500 + Math.random() * 2500, dur: 0.02 + Math.random() * 0.03, noise: true, gain: 0.06 }),
};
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

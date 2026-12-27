// Move sounds made on the fly with the Web Audio API (no sound files to download).
// Phones only allow sound after the first tap, so we unlock one shared AudioContext on that tap
// and reuse it; auto-play never triggers blocked-audio errors.
let ctx = null;
let enabled = true;

export function setSoundEnabled(v) { enabled = !!v; }

export function unlockAudio() {
  if (ctx) { if (ctx.state === 'suspended') ctx.resume().catch(() => {}); return; }
  const AC = window.AudioContext || window.webkitAudioContext;
  if (!AC) return;
  try { ctx = new AC(); ctx.resume().catch(() => {}); } catch { ctx = null; }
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

/** Pick the right sound for a ply (SAN + flags). */
export function soundForMove(ply) {
  if (!ply) return 'move';
  if (ply.san.includes('#')) return 'end';
  if (ply.san.includes('+')) return 'check';
  if (ply.flags && (ply.flags.includes('k') || ply.flags.includes('q'))) return 'castle';
  if (ply.captured) return 'capture';
  return 'move';
}

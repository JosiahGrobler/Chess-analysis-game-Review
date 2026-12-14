// Natural voice (Kokoro, free and open source, Apache-2.0) running on the phone itself.
// The voice model (~90 MB) is downloaded once from Hugging Face and then kept by the browser.
// The speech engine files (onnxruntime) are served from this site, not from a CDN.
import { KokoroTTS, env } from '../vendor/kokoro.web.js';

const ORT = new URL('../vendor/ort/', import.meta.url).href;
env.wasmPaths = ORT;
// GitHub's upload page only takes files under 25 MB, so the 21 MB speech engine is stored in
// 3 pieces and joined back together here before it starts.
const ORT_PARTS = 3;
let ortReady = null;
function joinOrt() {
  if (!ortReady) ortReady = (async () => {
    const parts = await Promise.all(Array.from({ length: ORT_PARTS }, async (_, i) => {
      const r = await fetch(`${ORT}ort-wasm-simd-threaded.jsep.wasm.part${i}`);
      if (!r.ok) throw new Error('speech engine piece ' + i + ' missing');
      return new Uint8Array(await r.arrayBuffer());
    }));
    const all = new Uint8Array(parts.reduce((n, p) => n + p.length, 0));
    let o = 0; for (const p of parts) { all.set(p, o); o += p.length; }
    env.wasmBinary = all.buffer; // (small addition to vendor/kokoro.web.js: an env.wasmBinary setter)
  })().catch((e) => { ortReady = null; throw e; });
  return ortReady;
}
const MODEL = 'onnx-community/Kokoro-82M-v1.0-ONNX';
let tts = null;
let loading = null;
let mode = null;

async function hasGpu() {
  try { return !!(self.navigator && navigator.gpu && (await navigator.gpu.requestAdapter())); } catch { return false; }
}

// Phones with WebGPU use the graphics chip (bigger fp32 file, but much faster).
// Others use the small 8-bit file on the processor.
function load(preferGpu) {
  if (tts) return Promise.resolve(tts);
  if (!loading) loading = (async () => {
    await joinOrt();
    if (preferGpu && (await hasGpu())) {
      try { const t = await open('webgpu', 'fp32'); mode = 'webgpu'; return t; } catch { /* fall back below */ }
    }
    const t = await open('wasm', 'q8'); mode = 'wasm'; return t;
  })().then((t) => { tts = t; return t; }).catch((e) => { loading = null; throw e; });
  return loading;
}

function open(device, dtype) {
  {
    const files = {};
    return KokoroTTS.from_pretrained(MODEL, {
      dtype,
      device,
      progress_callback: (p) => {
        if (p && p.file && p.total) {
          files[p.file] = { loaded: p.loaded || 0, total: p.total };
          let loaded = 0, total = 0;
          for (const f of Object.values(files)) { loaded += f.loaded; total += f.total; }
          self.postMessage({ type: 'progress', loaded, total });
        }
      },
    });
  }
}

self.onmessage = async (e) => {
  const m = e.data || {};
  try {
    if (m.type === 'load') { await load(!!m.gpu); self.postMessage({ type: 'ready', mode }); return; }
    if (m.type === 'say') {
      const t = await load(false);
      const audio = await t.generate(String(m.text || '').slice(0, 600), { voice: m.voice || 'af_heart', speed: m.speed || 1 });
      const data = audio.audio; // Float32Array
      self.postMessage({ type: 'audio', id: m.id, rate: audio.sampling_rate, data }, [data.buffer]);
    }
  } catch (err) {
    self.postMessage({ type: 'error', id: m.id, message: String((err && err.message) || err) });
  }
};

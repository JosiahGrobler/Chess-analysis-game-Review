// The bots' network (Maia3) runs here, beside the page, so that the board never freezes. Everything comes from this site.
import * as ort from '../vendor/ort-lite/ort.js';
const V = new URL(self.location.href).searchParams.get('v') || '1', q = `?v=${V}`;
const at = (p) => new URL(p, import.meta.url).href + q;
ort.env.wasm.numThreads = 1; ort.env.wasm.proxy = false;
let session = null;
async function bring(url, onPart) {
  const r = await fetch(url); if (!r.ok) throw new Error('file missing: ' + url);
  if (!r.body) return new Uint8Array(await r.arrayBuffer());
  const rd = r.body.getReader(), parts = []; let n = 0;
  for (;;) { const { done, value } = await rd.read(); if (done) break; parts.push(value); n += value.length; onPart(n); }
  const all = new Uint8Array(n); let o = 0; for (const p of parts) { all.set(p, o); o += p.length; } return all;
}
function open() {
  if (!session) session = (async () => {
    const SIZE = 25.6e6; let a = 0, b = 0; const tell = () => postMessage({ type: 'progress', part: Math.min(0.99, (a + b) / SIZE) });
    const [wasm, model] = await Promise.all([bring(at('../vendor/ort-lite/ort.wasm'), (n) => { a = n; tell(); }), bring(at('../data/bots/maia3-5m.onnx'), (n) => { b = n; tell(); })]);
    ort.env.wasm.wasmBinary = wasm.buffer;
    return ort.InferenceSession.create(model, { executionProviders: ['wasm'], graphOptimizationLevel: 'basic' });
  })().catch((e) => { session = null; throw e; });
  return session;
}
self.onmessage = async ({ data: m }) => {
  try {
    const s = await open();
    if (m.type === 'load') { postMessage({ type: 'ready', id: m.id }); return; }
    const one = (x) => new ort.Tensor('float32', Float32Array.of(x), [1]);
    const r = await s.run({ tokens: new ort.Tensor('float32', m.tokens, [1, 64, 12]), elo_self: one(m.self), elo_oppo: one(m.oppo) });
    postMessage({ type: 'out', id: m.id, moves: r.logits_move.data, value: r.logits_value.data });
  } catch (e) { postMessage({ type: 'error', id: m.id, message: String((e && e.message) || e) }); }
};

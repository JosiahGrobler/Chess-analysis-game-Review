// The optional AI coach brain: a small free open-source model (Llama 3.2 1B, ~700 MB) that runs on the
// phone's graphics chip through WebLLM. It never decides chess moves: Stockfish and our board checks
// give it the facts, and it only puts them into friendly words and answers questions about them.
// Two builds of the same model: f16 for graphics chips that support half precision (most newer phones),
// f32 for the rest. Both are about 700 MB to download.
const MODELS = {
  f16: { id: 'Llama-3.2-1B-Instruct-q4f16_1-MLC', lib: 'Llama-3.2-1B-Instruct-q4f16_1_cs1k-webgpu.wasm', vram: 879 },
  f32: { id: 'Llama-3.2-1B-Instruct-q4f32_1-MLC', lib: 'Llama-3.2-1B-Instruct-q4f32_1_cs1k-webgpu.wasm', vram: 1129 },
};
export const AI_MODEL = MODELS.f16.id;

let engine = null;
let state = 'off'; // off | loading | ready | failed | unsupported
let progress = { pct: 0, text: '' };
let loading = null;
const listeners = new Set();
const emit = () => { for (const fn of listeners) try { fn(state, progress); } catch { /* ignore */ } };
export const aiState = () => (globalThis.__testAi ? 'ready' : state); // __testAi: the stress test plugs in the same model running on the test computer
export const aiProgress = () => progress;
export function onAiChange(fn) { listeners.add(fn); return () => listeners.delete(fn); }

/** Can this phone run the AI coach? (needs WebGPU with enough memory) */
export async function aiSupported() {
  try {
    if (!navigator.gpu) return false;
    const a = await navigator.gpu.requestAdapter();
    return !!a;
  } catch { return false; }
}
async function hasF16() {
  try { const a = await navigator.gpu.requestAdapter(); return !!(a && a.features && a.features.has('shader-f16')); } catch { return false; }
}

/** opts.record: a different model record (only used by the automated tests, with a tiny model). */
export async function loadAi(opts = {}) {
  if (state === 'ready') return true;
  if (loading) return loading;
  loading = (async () => {
    if (!(await aiSupported())) { state = 'unsupported'; emit(); return false; }
    state = 'loading'; progress = { pct: 0, text: 'Starting…' }; emit();
    try {
      const webllm = await import('../vendor/web-llm.js');
      const M = (await hasF16()) ? MODELS.f16 : MODELS.f32;
      const rec = opts.record || {
        model: `https://huggingface.co/mlc-ai/${M.id}`,
        model_id: M.id,
        model_lib: new URL(`../vendor/mlc/${M.lib}`, import.meta.url).href,
        vram_required_MB: M.vram,
        low_resource_required: true,
        overrides: { context_window_size: 2048 },
      };
      const appConfig = { model_list: [rec] };
      const worker = new Worker(new URL('./llm-worker.js', import.meta.url), { type: 'module' });
      engine = await webllm.CreateWebWorkerMLCEngine(worker, rec.model_id, {
        appConfig,
        initProgressCallback: (r) => { progress = { pct: Math.round((r.progress || 0) * 100), text: r.text || '' }; emit(); },
      });
      state = 'ready'; emit();
      return true;
    } catch (e) {
      console.warn('AI coach could not start:', e && e.message);
      state = 'failed'; progress = { pct: 0, text: String((e && e.message) || e) }; emit();
      loading = null;
      return false;
    }
  })();
  return loading;
}

/** Ask the model. messages = [{role, content}]. onToken(textSoFar) streams the answer. */
export async function askAi(messages, { onToken, maxTokens = 180 } = {}) {
  if (globalThis.__testAi) return String(await globalThis.__testAi(messages, { maxTokens })).trim();
  if (state !== 'ready' || !engine) throw new Error('AI coach not ready');
  const chunks = await engine.chat.completions.create({ messages, stream: true, temperature: 0.3, frequency_penalty: 0.5, presence_penalty: 0.3, repetition_penalty: 1.1, max_tokens: maxTokens });
  let text = '';
  for await (const c of chunks) {
    const d = c.choices && c.choices[0] && c.choices[0].delta && c.choices[0].delta.content;
    if (d) { text += d; if (onToken) onToken(text); }
  }
  return text.trim();
}

export async function stopAi() { try { if (engine) await engine.interruptGenerate(); } catch { /* ignore */ } }

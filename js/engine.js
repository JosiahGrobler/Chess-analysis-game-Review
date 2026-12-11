// Stockfish in a background worker (so the page never freezes).
// One search runs at a time. Every search waits for Stockfish's final "bestmove" line before the
// next one starts, and results of a cancelled search are thrown away, so an old game's answer can
// never land in a new game.
import { CancelledError } from './util.js';

const ENGINE_JS = 'engine/stockfish-19-lite-single.js';
const ENGINE_WASM = 'engine/stockfish-19-lite-single.wasm';

/** Parse one "info ..." line. Returns null for lines without a usable exact score. */
export function parseInfo(line) {
  if (!line.startsWith('info ') || line.includes(' lowerbound') || line.includes(' upperbound')) return null;
  const t = line.split(' ');
  const out = { multipv: 1, depth: 0, cp: null, mate: null, pv: [] };
  let hasScore = false;
  for (let i = 1; i < t.length; i++) {
    const k = t[i];
    if (k === 'depth') out.depth = Number(t[++i]);
    else if (k === 'multipv') out.multipv = Number(t[++i]);
    else if (k === 'score') {
      const kind = t[++i], val = Number(t[++i]);
      if (!isFinite(val)) return null;
      if (kind === 'cp') { out.cp = val; hasScore = true; }
      else if (kind === 'mate') { out.mate = val; hasScore = true; }
    } else if (k === 'nodes') out.nodes = Number(t[++i]);
    else if (k === 'nps') out.nps = Number(t[++i]);
    else if (k === 'pv') { out.pv = t.slice(i + 1).filter(Boolean); break; }
  }
  if (!hasScore || !out.pv.length) return null;
  return out;
}

export class Engine {
  constructor() {
    this.worker = null;
    this.ready = null;
    this.current = null; // { resolve, reject, lines: Map, cancelled, onInfo, timer }
    this.chain = Promise.resolve();
    this.generation = 0;
    this.multipv = 0;
    this.dead = false;
    this.listeners = new Set();
  }

  /** Start the worker and wait until Stockfish says it's ready. */
  start() {
    if (this.ready) return this.ready;
    this.dead = false;
    this.ready = new Promise((resolve, reject) => {
      let worker;
      try {
        const wasm = new URL(ENGINE_WASM, document.baseURI).href;
        worker = new Worker(new URL(ENGINE_JS, document.baseURI).href + '#' + encodeURIComponent(wasm));
      } catch (e) {
        reject(new Error('This browser could not start the chess engine.'));
        return;
      }
      this.worker = worker;
      let phase = 'uci';
      const failTimer = setTimeout(() => {
        if (phase !== 'done') { this._kill(); reject(new Error('The chess engine took too long to start. Check your connection and reload.')); }
      }, 45000);
      worker.onmessage = (e) => {
        const line = typeof e.data === 'string' ? e.data : '';
        if (!line) return;
        if (phase === 'uci' && line === 'uciok') {
          phase = 'ready';
          worker.postMessage('setoption name Hash value 16');
          worker.postMessage('setoption name Threads value 1');
          worker.postMessage('isready');
          return;
        }
        if (phase === 'ready' && line === 'readyok') {
          phase = 'done'; clearTimeout(failTimer); resolve(); return;
        }
        if (phase === 'done') this._onLine(line);
      };
      worker.onerror = (e) => {
        clearTimeout(failTimer);
        const err = new Error('The chess engine crashed' + (e && e.message ? ` (${e.message})` : '') + '. Reload the page to try again.');
        if (phase !== 'done') reject(err);
        this._fail(err);
      };
      worker.postMessage('uci');
    });
    this.ready.catch(() => { this.ready = null; });
    return this.ready;
  }

  _kill() {
    try { this.worker && this.worker.terminate(); } catch { /* ignore */ }
    this.worker = null;
    this.ready = null;
    this.multipv = 0;
  }

  _fail(err) {
    this.dead = true;
    const cur = this.current;
    this.current = null;
    this._kill();
    if (cur) { clearTimeout(cur.timer); cur.reject(err); }
  }

  _onLine(line) {
    const cur = this.current;
    if (!cur) return; // stray line (e.g. after a stop) — ignore
    if (line.startsWith('info ')) {
      const info = parseInfo(line);
      if (!info) return;
      const prev = cur.lines.get(info.multipv);
      if (!prev || info.depth >= prev.depth) cur.lines.set(info.multipv, info);
      if (!cur.cancelled && cur.onInfo) cur.onInfo(this._result(cur));
      return;
    }
    if (line.startsWith('bestmove')) {
      clearTimeout(cur.timer);
      this.current = null;
      const best = line.split(' ')[1];
      if (cur.cancelled) { cur.reject(new CancelledError()); return; }
      const res = this._result(cur);
      res.bestmove = best && best !== '(none)' ? best : null;
      // make sure line 1 starts with the move Stockfish finally chose
      if (res.bestmove && res.lines[0] && res.lines[0].pv[0] !== res.bestmove) {
        const alt = res.lines.find((l) => l.pv[0] === res.bestmove);
        if (alt) res.lines = [alt, ...res.lines.filter((l) => l !== alt)];
      }
      cur.resolve(res);
    }
  }

  _result(cur) {
    const lines = [...cur.lines.values()].sort((a, b) => a.multipv - b.multipv);
    return { lines, depth: lines[0] ? lines[0].depth : 0 };
  }

  /**
   * Analyse a position. fen = start position, moves = UCI moves played from it (so the engine
   * knows about repetitions). opts: { depth, movetime, multipv, onInfo }
   * Resolves to { lines: [{multipv, depth, cp|mate (side to move's view), pv}], bestmove }.
   */
  analyse(fen, moves, opts = {}) {
    const gen = this.generation;
    const task = async () => {
      if (gen !== this.generation) throw new CancelledError();
      await this.start();
      if (gen !== this.generation) throw new CancelledError();
      const multipv = opts.multipv || 1;
      return new Promise((resolve, reject) => {
        const cur = { resolve, reject, lines: new Map(), cancelled: false, onInfo: opts.onInfo, gen };
        this.current = cur;
        const w = this.worker;
        if (this.multipv !== multipv) { w.postMessage(`setoption name MultiPV value ${multipv}`); this.multipv = multipv; }
        w.postMessage(`position fen ${fen}${moves && moves.length ? ' moves ' + moves.join(' ') : ''}`);
        const parts = ['go'];
        if (opts.depth) parts.push('depth', String(opts.depth));
        if (opts.movetime) parts.push('movetime', String(opts.movetime));
        if (opts.infinite) parts.push('infinite');
        if (parts.length === 1) parts.push('depth', '12');
        w.postMessage(parts.join(' '));
        // Watchdog: if Stockfish goes silent, stop it; if it still doesn't answer, restart it.
        const limit = opts.infinite ? null : (opts.movetime || 5000) + 15000;
        if (limit) {
          cur.timer = setTimeout(() => {
            if (this.current !== cur) return;
            w.postMessage('stop');
            cur.timer = setTimeout(() => {
              if (this.current === cur) this._fail(new Error('The chess engine stopped responding. It will restart.'));
            }, 4000);
          }, limit);
        }
      });
    };
    const p = this.chain.then(task, task);
    this.chain = p.catch(() => {});
    return p;
  }

  /** Stop the running search (its result is discarded) and drop everything queued. */
  cancelAll() {
    this.generation++;
    const cur = this.current;
    if (cur && !cur.cancelled) {
      cur.cancelled = true;
      try { this.worker && this.worker.postMessage('stop'); } catch { /* ignore */ }
    }
  }

  /** Ask a running infinite search to finish (keeps its result). */
  stopSearch() {
    if (this.current) try { this.worker.postMessage('stop'); } catch { /* ignore */ }
  }

  get busy() { return !!this.current; }
}

export const engine = new Engine();

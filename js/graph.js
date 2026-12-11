// Advantage chart: White's winning chances across the game. Tap or drag on it to jump to a move.
import { svg } from './util.js';

const W = 600, H = 120;
const DOT_CLASSES = ['brilliant', 'great', 'miss', 'mistake', 'blunder'];

export class EvalGraph {
  constructor(root, { onSelect }) {
    this.root = root;
    this.onSelect = onSelect;
    this.el = svg('svg', { class: 'graph', viewBox: `0 0 ${W} ${H}`, preserveAspectRatio: 'none', role: 'img', 'aria-label': 'Advantage chart' });
    root.appendChild(this.el);
    this.data = null;
    let dragging = false;
    const pick = (e) => {
      if (!this.data) return;
      const r = this.el.getBoundingClientRect();
      const t = Math.max(0, Math.min(1, (e.clientX - r.left) / r.width));
      const n = this.data.wins.length - 1;
      const idx = Math.round(t * n);
      this.onSelect(idx - 1); // position idx = after ply idx-1
    };
    this.el.addEventListener('pointerdown', (e) => { dragging = true; try { this.el.setPointerCapture(e.pointerId); } catch { /* */ } pick(e); });
    this.el.addEventListener('pointermove', (e) => { if (dragging) pick(e); });
    this.el.addEventListener('pointerup', () => { dragging = false; });
    this.el.addEventListener('pointercancel', () => { dragging = false; });
  }

  /** wins: White win% per position (may contain undefined while analysing); classes per ply. */
  setData(wins, classes) {
    this.data = { wins, classes };
    this.render();
  }

  setCursor(ply) { this.cursor = ply; this.render(); }

  render() {
    const el = this.el;
    while (el.firstChild) el.firstChild.remove();
    el.appendChild(svg('rect', { x: 0, y: 0, width: W, height: H, class: 'g-bg' }));
    if (!this.data) return;
    const { wins, classes } = this.data;
    const n = Math.max(1, wins.length - 1);
    const X = (i) => (i / n) * W;
    const Y = (w) => H - (w / 100) * H;
    let d = `M0,${H}`;
    let last = 50;
    let lastI = 0;
    for (let i = 0; i < wins.length; i++) {
      if (wins[i] == null) break;
      last = wins[i]; lastI = i;
      d += ` L${X(i).toFixed(1)},${Y(last).toFixed(1)}`;
    }
    d += ` L${X(lastI).toFixed(1)},${H} Z`;
    el.appendChild(svg('path', { d, class: 'g-white' }));
    el.appendChild(svg('line', { x1: 0, y1: H / 2, x2: W, y2: H / 2, class: 'g-mid' }));
    if (this.cursor != null) {
      const cx = X(this.cursor + 1);
      el.appendChild(svg('line', { x1: cx, y1: 0, x2: cx, y2: H, class: 'g-cursor' }));
    }
    (classes || []).forEach((c, ply) => {
      if (!DOT_CLASSES.includes(c) || wins[ply + 1] == null) return;
      el.appendChild(svg('circle', { cx: X(ply + 1), cy: Y(wins[ply + 1]), r: 5, class: `g-dot cls-${c}` }));
    });
  }
}

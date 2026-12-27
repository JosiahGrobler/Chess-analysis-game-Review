// The chessboard: squares, pieces (animated), highlights, arrows, move badges, tap/drag to move.
// Coordinates always go through toXY(), which knows about the board being flipped, so arrows and
// badges stay on the right squares from Black's side too.
import { Chess } from '../vendor/chess.js';
import { h, svg } from './util.js';
import { LABELS } from './winmath.js';
import { icon } from './icons.js';

const FILES = 'abcdefgh';
const PIECE_SRC = (color, type) => `pieces/${color}${type.toUpperCase()}.svg?s=2`;

export function squareToFR(sq) { return { f: FILES.indexOf(sq[0]), r: Number(sq[1]) - 1 }; }

/** Board-relative column/row (0..7, top-left = 0,0) for a square, given orientation. */
export function toXY(sq, orientation) {
  const { f, r } = squareToFR(sq);
  return orientation === 'white' ? { x: f, y: 7 - r } : { x: 7 - f, y: r };
}

function fromXY(x, y, orientation) {
  const f = orientation === 'white' ? x : 7 - x;
  const r = orientation === 'white' ? 7 - y : y;
  if (f < 0 || f > 7 || r < 0 || r > 7) return null;
  return FILES[f] + (r + 1);
}

function parsePieces(fen) {
  const rows = fen.split(' ')[0].split('/');
  const out = [];
  rows.forEach((row, ri) => {
    let fi = 0;
    for (const ch of row) {
      if (/\d/.test(ch)) { fi += Number(ch); continue; }
      const color = ch === ch.toUpperCase() ? 'w' : 'b';
      out.push({ sq: FILES[fi] + (8 - ri), color, type: ch.toLowerCase() });
      fi++;
    }
  });
  return out;
}

export class Board {
  constructor(root, { onUserMove } = {}) {
    this.root = root;
    this.onUserMove = onUserMove;
    this.orientation = 'white';
    this.fen = null;
    this.pieceEls = []; // {el, sq, color, type}
    this.movable = false;
    this.selected = null;
    this.drag = null;

    this.el = h('div', { class: 'board', attrs: { role: 'img', 'aria-label': 'Chess board' } });
    this.squaresEl = h('div', { class: 'squares' });
    this.squareEls = {};
    for (let y = 0; y < 8; y++) for (let x = 0; x < 8; x++) {
      const s = h('div', { class: 'sq ' + ((x + y) % 2 ? 'dark' : 'light') });
      this.squaresEl.appendChild(s);
    }
    this.piecesEl = h('div', { class: 'pieces' });
    this.overlay = svg('svg', { class: 'arrows', viewBox: '0 0 800 800', 'aria-hidden': 'true' });
    this.badgeEl = h('div', { class: 'badge-layer', attrs: { 'aria-hidden': 'true' } });
    this.el.append(this.squaresEl, this.piecesEl, this.overlay, this.badgeEl);
    root.appendChild(this.el);

    this.state = { lastMove: null, check: null, arrows: [], badge: null };
    this._bindPointer();
    this._renderSquares();
  }

  setOrientation(o) {
    if (o === this.orientation) return;
    this.orientation = o;
    this._renderSquares();
    this._placeAll(false);
    this._renderOverlay();
  }

  flip() { this.setOrientation(this.orientation === 'white' ? 'black' : 'white'); }

  /** Update everything at once. */
  set({ fen, lastMove = null, check = null, arrows = [], badge = null, movable = false, animate = true, taken = null }) {
    this.state = { lastMove, check, arrows, badge, taken };
    this.movable = movable;
    this.selected = null;
    if (fen && fen !== this.fen) {
      this._setPieces(fen, animate);
      this.fen = fen;
    }
    this._renderSquares();
    this._renderOverlay();
  }

  setArrows(arrows) { this.state.arrows = arrows; this._renderOverlay(); }

  _renderSquares() {
    const o = this.orientation;
    const { lastMove, check, taken } = this.state;
    const sel = this.selected;
    let dests = [];
    if (sel && this.fen) {
      try { dests = new Chess(this.fen).moves({ square: sel, verbose: true }).map((m) => m.to); } catch { dests = []; }
    }
    const kids = this.squaresEl.children;
    for (let y = 0; y < 8; y++) for (let x = 0; x < 8; x++) {
      const el = kids[y * 8 + x];
      const sq = fromXY(x, y, o);
      el.dataset.sq = sq;
      el.classList.toggle('last', !!lastMove && (lastMove.from === sq || lastMove.to === sq));
      el.classList.toggle('check', check === sq);
      el.classList.toggle('taken', !!taken && taken === sq);
      el.classList.toggle('selected', sel === sq);
      el.classList.toggle('dest', dests.includes(sq));
      el.classList.toggle('dest-capture', dests.includes(sq) && this._pieceAt(sq) != null);
      // coordinates on the edge squares
      el.textContent = '';
      if (x === 0) el.appendChild(h('span', { class: 'coord rank', text: sq[1] }));
      if (y === 7) el.appendChild(h('span', { class: 'coord file', text: sq[0] }));
    }
  }

  _pieceAt(sq) { return this.pieceEls.find((p) => p.sq === sq) || null; }

  _place(p, animate) {
    const { x, y } = toXY(p.sq, this.orientation);
    p.el.style.transition = animate ? '' : 'none';
    p.el.style.transform = `translate(${x * 100}%, ${y * 100}%)`;
    if (!animate) { void p.el.offsetWidth; p.el.style.transition = ''; }
  }

  _placeAll(animate) { for (const p of this.pieceEls) this._place(p, animate); }

  /** Match old pieces to new squares so moves animate (handles captures, castling, promotion, jumps). */
  _setPieces(fen, animate) {
    const next = parsePieces(fen);
    const old = this.pieceEls.slice();
    const used = new Set();
    const result = [];
    const pending = [];
    // 1. pieces that didn't move
    for (const n of next) {
      const i = old.findIndex((p, k) => !used.has(k) && p.sq === n.sq && p.color === n.color && p.type === n.type);
      if (i >= 0) { used.add(i); result.push(old[i]); } else pending.push(n);
    }
    // 2. moved pieces: nearest unused old piece of the same kind
    const dist = (a, b) => { const A = squareToFR(a), B = squareToFR(b); return Math.abs(A.f - B.f) + Math.abs(A.r - B.r); };
    const created = [];
    for (const n of pending) {
      let bestI = -1, bestD = 99;
      old.forEach((p, k) => {
        if (used.has(k) || p.color !== n.color || p.type !== n.type) return;
        const d = dist(p.sq, n.sq);
        if (d < bestD) { bestD = d; bestI = k; }
      });
      if (bestI >= 0) { used.add(bestI); const p = old[bestI]; p.sq = n.sq; result.push(p); }
      else created.push(n);
    }
    // 3. removed pieces fade out
    old.forEach((p, k) => {
      if (used.has(k)) return;
      // a piece that was taken (someone else stands there now) gets the full treatment, if effects are on
      const by = animate && this.fx && next.find((n) => n.sq === p.sq && n.color !== p.color);
      if (by && this.fx.capture({ el: p.el, sq: p.sq, from: this.state.lastMove && this.state.lastMove.to === p.sq ? this.state.lastMove.from : null, color: p.color, type: p.type })) return;
      if (animate) { p.el.classList.add('gone'); setTimeout(() => p.el.remove(), 200); } else p.el.remove();
    });
    // 4. new pieces (promotions, first render)
    for (const n of created) {
      const el = h('img', { class: 'piece', attrs: { src: PIECE_SRC(n.color, n.type), alt: '', draggable: 'false' } });
      const p = { el, sq: n.sq, color: n.color, type: n.type };
      this.piecesEl.appendChild(el);
      this._place(p, false);
      result.push(p);
    }
    this.pieceEls = result;
    for (const p of result) if (!created.includes(p)) this._place(p, animate);
  }

  _renderOverlay() {
    const o = this.orientation;
    while (this.overlay.firstChild) this.overlay.firstChild.remove();
    this.badgeEl.textContent = '';
    const defs = svg('defs');
    const colors = new Set(this.state.arrows.map((a) => a.color || 'best'));
    for (const c of colors) {
      defs.appendChild(svg('marker', { id: `ah-${c}`, viewBox: '0 0 10 10', refX: '5', refY: '5', markerWidth: '3.2', markerHeight: '3.2', orient: 'auto' },
        svg('path', { d: 'M0,0 L10,5 L0,10 z', class: `ah ah-${c}` })));
    }
    this.overlay.appendChild(defs);
    for (const a of this.state.arrows) {
      if (!a.from || !a.to || a.from === a.to) continue;
      const A = toXY(a.from, o), B = toXY(a.to, o);
      const x1 = A.x * 100 + 50, y1 = A.y * 100 + 50, x2 = B.x * 100 + 50, y2 = B.y * 100 + 50;
      const len = Math.hypot(x2 - x1, y2 - y1);
      // stop the arrow short so the head doesn't cover the target piece's centre
      const shorten = 30;
      const ex = x2 - ((x2 - x1) / len) * shorten, ey = y2 - ((y2 - y1) / len) * shorten;
      const sx = x1 + ((x2 - x1) / len) * 12, sy = y1 + ((y2 - y1) / len) * 12;
      const c = a.color || 'best';
      this.overlay.appendChild(svg('line', { x1: sx, y1: sy, x2: ex, y2: ey, class: `arrow arrow-${c}`, 'marker-end': `url(#ah-${c})` }));
    }
    const b = this.state.badge;
    if (b && b.square && LABELS[b.cls]) {
      const { x, y } = toXY(b.square, o);
      // top-right corner of the square, nudged inward on the edge so it never gets cut off
      const left = Math.min((x + 1) * 12.5 - 3.6, 100 - 5.6);
      const top = Math.max(y * 12.5 - 1.8, 0.2);
      const el = h('div', { class: `move-badge cls-${b.cls}`, attrs: { title: LABELS[b.cls].name }, style: { left: `${left}%`, top: `${top}%` } });
      el.appendChild(badgeIcon(b.cls));
      this.badgeEl.appendChild(el);
    }
  }

  /** Column and row of a square as shown, and the picture of the piece on it (for effects). */
  gridOf(sq) { return toXY(sq, this.orientation); }
  pieceOn(sq) { const p = this._pieceAt(sq); return p ? p.el : null; }

  /** The middle of a square on the screen (for effects that start on the board). */
  squareCentre(sq) {
    const r = this.el.getBoundingClientRect();
    const { x, y } = toXY(sq, this.orientation);
    return { x: r.left + ((x + 0.5) * r.width) / 8, y: r.top + ((y + 0.5) * r.height) / 8, size: r.width / 8 };
  }

  // ---- touch / mouse ----
  _squareFromEvent(e) {
    const r = this.el.getBoundingClientRect();
    const x = Math.floor(((e.clientX - r.left) / r.width) * 8);
    const y = Math.floor(((e.clientY - r.top) / r.height) * 8);
    return fromXY(x, y, this.orientation);
  }

  _turn() { return this.fen ? this.fen.split(' ')[1] : 'w'; }

  _tryMove(from, to) {
    if (!this.onUserMove || from === to) return false;
    let promotion;
    const p = this._pieceAt(from);
    if (p && p.type === 'p' && (to[1] === '8' || to[1] === '1')) promotion = 'q';
    let legal = false;
    try { legal = new Chess(this.fen).moves({ square: from, verbose: true }).some((m) => m.to === to); } catch { legal = false; }
    if (!legal) return false;
    this.selected = null;
    this.onUserMove(from, to, promotion);
    return true;
  }

  _bindPointer() {
    this.el.addEventListener('pointerdown', (e) => {
      if (!this.movable || e.button > 0) return;
      const sq = this._squareFromEvent(e);
      if (!sq) return;
      const p = this._pieceAt(sq);
      if (this.selected && this.selected !== sq && (!p || p.color !== this._turn())) {
        if (this._tryMove(this.selected, sq)) return;
      }
      if (p && p.color === this._turn()) {
        this.selected = sq;
        this._renderSquares();
        const r = this.el.getBoundingClientRect();
        this.drag = { from: sq, piece: p, startX: e.clientX, startY: e.clientY, moved: false, size: r.width / 8, rect: r };
        try { this.el.setPointerCapture(e.pointerId); } catch { /* ignore */ }
        e.preventDefault();
      } else {
        this.selected = null;
        this._renderSquares();
      }
    });
    this.el.addEventListener('pointermove', (e) => {
      const d = this.drag;
      if (!d) return;
      const dx = e.clientX - d.startX, dy = e.clientY - d.startY;
      if (!d.moved && Math.hypot(dx, dy) < 6) return;
      d.moved = true;
      const px = e.clientX - d.rect.left - d.size / 2, py = e.clientY - d.rect.top - d.size / 2;
      d.piece.el.style.transition = 'none';
      d.piece.el.classList.add('dragging');
      d.piece.el.style.transform = `translate(${px}px, ${py}px)`;
    });
    const end = (e) => {
      const d = this.drag;
      if (!d) return;
      this.drag = null;
      d.piece.el.classList.remove('dragging');
      if (d.moved) {
        const to = this._squareFromEvent(e);
        if (!(to && this._tryMove(d.from, to))) this._place(d.piece, true);
        // the move was legal but the screen refused it (e.g. not the opening move): snap the piece back
        else requestAnimationFrame(() => { if (d.piece.el.isConnected && /px/.test(d.piece.el.style.transform)) this._place(d.piece, true); });
      }
    };
    this.el.addEventListener('pointerup', end);
    this.el.addEventListener('pointercancel', (e) => { const d = this.drag; this.drag = null; if (d) { d.piece.el.classList.remove('dragging'); this._place(d.piece, true); } });
  }
}

/** Small round icon for a move grade (also used in the move list). */
const GLYPH_ICON = { book: 'book', best: 'star', excellent: 'thumb', good: 'check', forced: 'arrow', miss: 'cross' };
export function badgeIcon(cls) {
  const wrap = h('span', { class: `badge-icon cls-${cls}`, attrs: { 'aria-hidden': 'true' } });
  if (GLYPH_ICON[cls]) wrap.appendChild(icon(GLYPH_ICON[cls], 'bi'));
  else wrap.appendChild(h('span', { class: 'bt', text: LABELS[cls] ? LABELS[cls].symbol : '' }));
  return wrap;
}

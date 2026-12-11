// Opening book: every position from ~3,900 named openings, keyed by position (so move orders that
// transpose still match). Source: lichess-org/chess-openings (public domain).
import { epd } from './util.js';

let book = null;
let loading = null;

export function loadBook() {
  if (book) return Promise.resolve(book);
  if (!loading) {
    loading = fetch('data/openings.json')
      .then((r) => (r.ok ? r.json() : null))
      .then((j) => { book = j && j.pos ? j : { names: [], pos: {} }; return book; })
      .catch(() => { book = { names: [], pos: {} }; return book; });
  }
  return loading;
}

/** Is this position (after a move) in the book? */
export function inBook(fen) {
  return !!book && Object.prototype.hasOwnProperty.call(book.pos, epd(fen));
}

/** Name of the opening for this exact position, or null. */
export function nameAt(fen) {
  if (!book) return null;
  const i = book.pos[epd(fen)];
  return i != null && i >= 0 ? book.names[i] : null;
}

// The book: story chapters as inked pages, one picture at a time. New chapters open by themselves when you come back to the road.
import { h } from './util.js';
import { icon } from './icons.js';
import { play } from './sound.js';
import { still } from './fx.js';
import { roadOf } from './road.js';
import { CHAPTERS, MOVES, ENDS, SEALED } from './story.js';

const AUTO = 'jcr.pages';
export const pagesOn = () => { try { return localStorage.getItem(AUTO) !== 'off'; } catch { return true; } };
const setPages = (v) => { try { localStorage.setItem(AUTO, v ? 'on' : 'off'); } catch { /* private window */ } };
const art = (markup, cls) => { const d = h('div', { class: cls }); d.innerHTML = markup; return d; }; // our own drawings only
const readOf = (stats) => stats.story || (stats.story = { read: {} });
/** Chapters you've earned, and the ones among them you haven't seen. */
export const earned = (stats) => CHAPTERS.filter((c) => c.at <= roadOf(stats).q.length);
export const unread = (stats) => earned(stats).filter((c) => !readOf(stats).read[c.id]);

const shell = (cls, label, onClose) => {
  document.querySelector('.book')?.remove();
  const el = h('div', { class: `book ${cls}`, attrs: { role: 'dialog', 'aria-modal': 'true', 'aria-label': label } });
  let open = true;
  const close = () => { if (!open) return; open = false; document.removeEventListener('keydown', keys); el.remove(); document.body.classList.remove('has-book'); onClose(); };
  const keys = (e) => { if (e.key === 'Escape') close(); };
  document.addEventListener('keydown', keys); document.body.classList.add('has-book'); document.dispatchEvent(new Event('book-open')); document.body.append(el);
  return { el, close };
};

/** How it ended: 'open', 'shut', or null while he hasn't decided. Once it's open it stays open. */
export const ending = (stats) => (stats.story && stats.story.end) || null;

/** Show chapters one after the other. onRead(id) after each one was opened. stats is only needed for the page with the choice on it. */
export function openChapters(list, { onRead = () => {}, onClose = () => {}, stats = null } = {}) {
  if (!list.length) return null; list = [...list];
  const { el, close } = shell('reading', list[0].title, onClose);
  let at = 0, shown = 0, panels = [], timer = 0;
  const reveal = (all) => {
    clearTimeout(timer);
    do { if (panels[shown]) panels[shown].classList.add('on'); shown++; } while (all && shown < panels.length);
    const p = panels[Math.min(shown, panels.length) - 1]; if (p && !all && p.getBoundingClientRect().bottom > window.innerHeight - 84) p.scrollIntoView({ block: 'end', behavior: still() ? 'auto' : 'smooth' });
    if (shown >= panels.length) { el.classList.add('done'); if (!still()) setTimeout(() => el.scrollTo({ top: el.scrollHeight, behavior: 'smooth' }), 500); } else timer = setTimeout(() => el.isConnected && reveal(), 2100 + 34 * (panels[shown - 1].textContent || '').length);
  };
  const show = () => {
    const c = list[at]; onRead(c.id); shown = 0; el.classList.remove('done');
    panels = c.page.map((p) => h('figure', { class: `ink-panel${p.half ? ' half' : ''}` }, art(p.draw(), 'ink-art'), p.cap ? h('figcaption', { class: 'ink-cap', text: p.cap }) : null,
      p.say ? h('div', { class: 'ink-says' }, ...p.say.split(' || ').map((t, i, a) => h('p', { class: `ink-say${a.length > 1 && !i ? ' other' : ''}`, attrs: { 'aria-label': `${a.length > 1 && !i ? '' : `${p.who}: `}${t}` }, text: t }))) : null));
    const last = at === list.length - 1, asks = c.choice && ENDS && stats;
    const sheet = h('div', { class: 'ink-page' }, h('h2', { text: c.title }), h('div', { class: 'ink-grid' }, ...panels));
    const next = h('button', { class: 'ink-next', attrs: { type: 'button' }, on: { click: () => { if (shown < panels.length) { reveal(); return; } play('hop'); if (last) close(); else { at++; show(); } } } }, h('span', { class: 'more', text: 'Next picture' }), h('span', { class: 'end', text: last ? 'Back to the road' : 'Next page' }));
    el.replaceChildren(sheet, h('div', { class: 'ink-bar' }, h('button', { class: 'ink-close', attrs: { type: 'button', 'aria-label': 'Close the book' }, on: { click: close } }, icon('cross')), h('span', { class: 'ink-count', text: list.length > 1 ? `Page ${at + 1} of ${list.length}` : '' }), next));
    if (asks) { const pick = (way) => () => { play(way === 'open' ? 'page' : 'knock'); readOf(stats).end = way; list.splice(at + 1, 99, ...ENDS[way]); at++; show(); }, was = ending(stats); el.querySelector('.ink-bar').append(h('div', { class: 'ink-choice' }, h('button', { class: 'ink-open', attrs: { type: 'button' }, text: 'Open it', on: { click: pick('open') } }), was === 'open' ? null : h('button', { class: 'ink-shut', attrs: { type: 'button' }, text: 'Leave it shut', on: { click: pick('shut') } }))); }
    el.classList.toggle('asks', !!asks); el.scrollTop = 0; play('page'); next.focus({ preventScroll: true });
    if (still()) reveal(true); else reveal();
  };
  el.addEventListener('click', (e) => { if (e.target.closest('.ink-page') && shown < panels.length) reveal(); });
  show();
  return { el, close };
}

/** The board you carry: every move you've been given so far, played out. */
function gameSoFar(n, over) {
  const men = {}; 'rnbqkbnr'.split('').forEach((m, i) => { men['abcdefgh'[i] + 8] = `b${m.toUpperCase()}`; men['abcdefgh'[i] + 7] = 'bP'; men['abcdefgh'[i] + 2] = 'wP'; men['abcdefgh'[i] + 1] = `w${m.toUpperCase()}`; });
  let last = null; for (const m of over ? [...MOVES, SEALED] : MOVES.slice(0, n)) { men[m.slice(2, 4)] = men[m.slice(0, 2)]; delete men[m.slice(0, 2)]; last = m; } if (over) men.b1 = 'bQ';
  const b = h('div', { class: 'given-board', attrs: { role: 'img', 'aria-label': over ? 'The whole game' : `The game after ${n} ${n === 1 ? 'move' : 'moves'}` } });
  for (let r = 8; r >= 1; r--) for (let f = 0; f < 8; f++) { const sq = 'abcdefgh'[f] + r; b.append(h('span', { class: `${(f + r) % 2 ? 'dk' : 'lt'}${last && last.includes(sq) ? ' hit' : ''}` }, men[sq] ? h('img', { attrs: { src: `pieces/${men[sq]}.svg?s=2`, alt: '' } }) : null)); }
  return b;
}
/** The table of contents: read any chapter again. */
export function openBook(stats, { onRead = () => {}, onClose = () => {} } = {}) {
  const have = earned(stats), left = CHAPTERS.find((c) => c.at > roadOf(stats).q.length), n = roadOf(stats).q.length, got = have.filter((c) => c.page.some((p) => p.move)).length;
  if (ending(stats) && ENDS) have.push(...ENDS[ending(stats)]); const table = have.find((c) => c.choice), asked = table && ENDS, over = ending(stats) === 'open';
  const { el, close } = shell('contents', 'The story so far', onClose);
  const auto = h('input', { attrs: { type: 'checkbox', checked: pagesOn() }, on: { change: (e) => setPages(e.target.checked) } });
  el.append(h('div', { class: 'book-in' }, h('div', { class: 'book-head' }, h('h2', { text: 'The story so far' }), h('button', { class: 'ink-close', attrs: { type: 'button', 'aria-label': 'Close the book' }, on: { click: close } }, icon('cross'))),
    h('div', { class: 'book-list' }, ...have.map((c) => h('button', { class: `book-row${readOf(stats).read[c.id] ? '' : ' new'}`, attrs: { type: 'button' }, on: { click: () => { play('hop'); openChapters([c], { stats, onRead, onClose: () => openBook(stats, { onRead, onClose }) }); } } }, art(c.page[0].draw(), 'book-pic'), h('span', {}, h('strong', { text: c.title }), readOf(stats).read[c.id] ? null : h('em', { text: 'New' }))))),
    left ? h('p', { class: 'book-next', text: `The next page opens in ${left.at - n} ${left.at - n === 1 ? 'piece' : 'pieces'}.` }) : asked ? h('p', { class: 'book-next', text: over ? 'That\'s the whole of it.' : ending(stats) ? 'It\'s still in the drawer.' : 'It\'s still on the table.' }) : h('p', { class: 'book-next', text: 'That\'s all that has been written so far. The next kingdom is on its way.' }),
    asked && !over ? h('button', { class: 'ink-next book-seal', attrs: { type: 'button' }, text: ending(stats) ? 'Open the envelope after all' : 'Pick up the envelope', on: { click: () => { play('hop'); openChapters([table], { stats, onRead, onClose: () => openBook(stats, { onRead, onClose }) }); } } }) : null,
    got ? h('div', { class: 'book-game' }, h('h3', { text: 'The game you were given' }), gameSoFar(got, over), h('p', { text: over ? 'Fifty-two moves. Finished.' : got === 1 ? 'One move, from one game.' : `${got} moves, from one game.` })) : null,
    h('label', { class: 'book-auto' }, auto, h('span', { text: 'Open new pages by themselves' }))));
  el.querySelector('.ink-close').focus({ preventScroll: true });
  return { el, close };
}

// The painted curtain in front of the Arena: a picture, light that drifts through it, and a sword that fills while the armies get ready.
// It needs nothing else, so it is there the moment somebody taps. Everything that moves here moves by itself (transform and opacity only): it goes on while the rest of the page is busy.
import { h } from './util.js';

const SMALL = { // the same pictures, twenty dots wide: something to see before the real one is here
  'war-tall': 'UklGRsgAAABXRUJQVlA4ILwAAACwBQCdASoUAB4APu1osFAppaSiqAqpMB2JagCdISGJ/ngAMLhIwueVMY/zks6bcclawRaO5HQA/NBYNw/6AfAZH/VZ/aQ3gC1ibIr+N2VmbrMG12ai6VR9OVBFd1oQMaJazvm2UZ6EV0UCkSdd2bp3VByXomwkltejMspd4ygE5xHU07szphEWQx5SyqKZXhuS1rHt7zdalb8MPmuTRMOgabcPnAvz4IwrinschBdNo74KmSTBB6PgbgAAAA==',
  'magic-tall': 'UklGRtQAAABXRUJQVlA4IMgAAABQBQCdASoUAB4APu1qqk8ppiOiMBgIATAdiWMAs4AKfCqDITTR2/nhGLVjqPq8a0tGXggA9grSi1ud6sxcMParHEphl/1XVokzeEMnVlsYgNlWHPNN9h1HoBFb1BGOg3c4hSbLqZR6CFarN3mN4A9Tc6JV14S2ZUWHhM6GeDHoyIi6/JNqOIXp5nnIOG4L9BxrCYVT2mS7AHMm8uVaL8H4XThb/Jq31lra21t79I+vEDG7gkBn3ym+EnmrSl4YmDpuhAeB+ngAAA==',
  'war-wide': 'UklGRrYAAABXRUJQVlA4IKoAAAAwBQCdASogABIAPu1iqU2ppaOiMAgBMB2JQBYdhDiG5CpSa7mMfKYpPQFV5ZFP0ZrKwAD81H0M+qciR31fgJpftlAWerUi42FxBxyhj1wjefq/szv/eZIZpvtqPy8mz2esU+NWq9x6FLOEKSdjs61C2aEYC1p6lG2ONlgBCcnXmEJ8PGjNK8ZIN52Zh3Z+YUx/TH114Bc5VKIhpZn7I4ZGQvewf8JsSsaAAA==',
  'magic-wide': 'UklGRrQAAABXRUJQVlA4IKgAAADQBACdASogABIAPu1mqk2ppaQiMAgBMB2JYwDE2BZtEIwaczQkEg/07OIMfv60WAD+IzBfw14pCeExcg2sFETRY367xneElM70WC8jdy1sG9uXhKyCwEgCOHqwR4TAMkchLdyZwlNvJPBUrjkD+mu64EdC329o36bL8MYQQc6TrLIahG1P8gws6DSr4nRokFjfLnf3AGl7gLqPgSupa6gy5bwBL/0YgAA=',
};
const TIPS = ['White fights with cold light. Black fights with embers.', 'There are 400 attacks, and no two are the same.', 'Drag the picture to walk round the fight.', 'Tap the picture to stop the fight. Tap it again to go on.', 'In the War, every piece keeps to the rules of chess.', 'The wars are real games. The oldest was played in 1851.', 'Every arena is a place on your map.', 'The rook carries the hammer. The bishop carries the magic.', 'A pawn has two feet, one sword, and somewhere to be.', 'You can pick the battlefield in the menu.', 'In the Finishers, every piece has its own way to end a king.', 'At a quarter of the speed you can see where the blade goes.'];
const tag = new URL(import.meta.url).search, src = (k) => new URL(`../pieces/art/${k}.webp${tag}`, import.meta.url).href, held = new Map(), KINDS = ['war', 'magic'];
const shape = (w, t) => (w > t * 1.1 ? 'wide' : 'tall');
let turn = Math.floor(Math.random() * KINDS.length), said = Math.floor(Math.random() * TIPS.length);
/** Fetches the pictures ahead of time, so that there's never a wait for the waiting. */
export function readyArt(way = shape(window.innerWidth, window.innerHeight)) { for (const k of KINDS) { const id = `${k}-${way}`; if (!held.has(id)) { const im = new Image(); im.decoding = 'async'; im.src = src(id); held.set(id, im); } } }

/** Up it goes. inside: where (the whole window when nothing is given); onClose: he has had enough of waiting. Gives back { to(0..1), lift(), el }. */
export function curtain({ inside = null, onClose = null } = {}) {
  const box = inside ? inside.getBoundingClientRect() : { width: window.innerWidth, height: window.innerHeight }, way = shape(box.width, box.height), id = `${KINDS[turn++ % KINDS.length]}-${way}`, t0 = performance.now(); readyArt(way);
  const im = held.get(id), pic = h('img', { class: 'veil-pic', attrs: { alt: '', src: im.src } }), blade = h('i', { class: 'veil-fill' }), motes = h('div', { class: 'veil-motes' }, ...Array.from({ length: 16 }, () => h('i')));
  [...motes.children].forEach((m, i) => { const r = (n) => ((Math.sin(i * 127.1 + n * 311.7) * 43758.5453) % 1 + 1) % 1; m.style.left = `${r(1) * 100}%`; m.style.setProperty('--s', `${2 + r(2) * 5}px`); m.style.animationDuration = `${5 + r(3) * 7}s`; m.style.animationDelay = `${-r(4) * 12}s`; });
  const el = h('div', { class: `veil ${inside ? 'inside' : ''}`, attrs: { role: 'status', 'aria-label': 'The arena is getting ready' } }, h('div', { class: 'veil-back' }, pic), h('div', { class: 'veil-shaft' }), motes, h('div', { class: 'veil-foot' }, h('p', { class: 'veil-name', text: 'The Arena' }), h('div', { class: 'veil-sword', attrs: { 'aria-hidden': 'true' } }, h('i', { class: 'veil-hilt' }), h('i', { class: 'veil-blade' }, blade)), h('p', { class: 'veil-tip', text: TIPS[said++ % TIPS.length] })), onClose ? h('button', { class: 'pz-round pit-close veil-close', attrs: { type: 'button', 'aria-label': 'Close the arena' }, text: '\u00d7', on: { click: () => onClose() } }) : null);
  el.firstChild.style.backgroundImage = `url(data:image/webp;base64,${SMALL[id]})`; if (im.complete) pic.classList.add('on'); else pic.addEventListener('load', () => pic.classList.add('on'), { once: true });
  (inside || document.body).append(el); let at = 0, done = false; const to = (k, sec = 0.5) => { if (done || k < at) return; at = k; blade.style.transitionDuration = `${sec}s`; blade.style.transform = `translateX(${(k - 1) * 100}%)`; };
  void el.offsetWidth; to(0.12, 0.25); // the first bit goes at once
  const me = { el, to, get up() { return !done; }, /** Down again. least: it has been there for at least so many ms, so that it's a picture and not a flicker. */ async lift(least = 0) { if (done) return; to(1, 0.18); done = true; const left = Math.max(120, least - (performance.now() - t0)); await new Promise((ok) => setTimeout(ok, left)); el.classList.add('gone'); setTimeout(() => el.remove(), 420); }, drop() { done = true; el.remove(); } }; return me;
}

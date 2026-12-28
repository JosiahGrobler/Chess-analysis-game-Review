// When you're busy in another window, the game rests: a picture that nobody looks at shouldn't take the computer's strength.
// And when nobody has touched anything for a while, the trees and the weather hold still too, until the next movement.
const LONG = 45000; let away = false, still = false, last = 0, timer = 0;
const show = () => { const c = document.documentElement.classList; c.toggle('resting', away); c.toggle('dozing', still); }, set = (v) => { if (away === v) return; away = v; show(); };
const nod = () => { const left = LONG - (performance.now() - last); if (left > 0) { timer = setTimeout(nod, left); return; } timer = 0; still = true; show(); }, stir = () => { last = performance.now(); if (still) { still = false; show(); } if (!timer) timer = setTimeout(nod, LONG); };
if (typeof window !== 'undefined') { window.addEventListener('blur', () => { if (document.activeElement?.tagName !== 'IFRAME') set(true); }); for (const k of ['focus', 'pointerdown', 'keydown']) window.addEventListener(k, () => set(false), { capture: true, passive: true }); for (const k of ['pointermove', 'pointerdown', 'keydown', 'scroll', 'wheel', 'focus']) window.addEventListener(k, stir, { capture: true, passive: true }); stir(); }
/** Is there nobody watching right now? */
export const asleep = () => document.hidden || away;
/** The same for what only moves for its looks: that also waits when nobody has touched anything for a while. */
export const dozing = () => asleep() || still;

// After an update, a browser may keep the old page for ten minutes and still fetch some of the new files: the two don't fit together.
// So the game asks the site itself which version is out, and moves to it.
const at = (text) => (/css\/app\.css\?v=([\d.]+)/.exec(text) || [])[1] || null;
const mine = () => at(document.querySelector('link[href*="css/app.css"]')?.getAttribute('href') || '');
const later = (a, b) => { const [x, y] = [a, b].map((v) => String(v || 0).split('.').map(Number)); return x[0] !== y[0] ? x[0] > y[0] : (x[1] || 0) > (y[1] || 0); }; // never back to an older one
/** The version that's out now, when it isn't this one. Fetched past the browser's memory, so that the next load gets the new page too. */
export async function newer() {
  try { const stop = new AbortController(), t = setTimeout(() => stop.abort(), 6000), r = await fetch(location.pathname, { cache: 'reload', signal: stop.signal }); clearTimeout(t); if (!r.ok) return null; const v = at(await r.text()); return v && later(v, mine()) ? v : null; } catch { return null; }
}
/** Moves to the new version, if there is one. Tried once for each version, so it can never go round in circles. ok: may it, at this moment? */
export async function freshen(ok = () => true) {
  const v = await newer(); if (!v || !ok()) return false;
  try { if (sessionStorage.getItem('jcr.fresh') === v) return false; sessionStorage.setItem('jcr.fresh', v); } catch { return false; }
  location.reload(); return true;
}
/** When the game opens: only as long as nobody has touched anything yet. */
export function freshStart() {
  let busy = false; const touched = () => { busy = true; }; for (const k of ['pointerdown', 'keydown']) window.addEventListener(k, touched, { once: true, capture: true });
  freshen(() => !busy);
}

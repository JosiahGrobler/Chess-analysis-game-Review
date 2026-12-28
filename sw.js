// Files whose address carries a version (js/x.js?v=6.0) never change: kept on the phone, they open at once the next time.
// The page itself and everything without a version always comes from the site, so an update is never missed.
const BOX = 'jcr-files';
const old = async (box, url) => { for (const q of await box.keys()) { const u = new URL(q.url); if (u.pathname === url.pathname && u.search !== url.search) await box.delete(q); } };
/** From the site, past the browser's own memory; kept when it's whole. */
async function bring(req, url, box, again = false) { const r = await fetch(new Request(req.url, { cache: 'no-cache', credentials: 'same-origin' })); if (r.status === 200 && r.type === 'basic') { if (!again) { await box.put(req.url, r.clone()); await old(box, url); } else if (await box.match(req.url)) await box.put(req.url, r.clone()); /* gone meanwhile: a newer one took its place */ } return r; }
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', (e) => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', (e) => {
  const q = e.request, url = new URL(q.url); if (q.method !== 'GET' || url.origin !== location.origin || !url.searchParams.has('v') || q.headers.has('range')) return;
  e.respondWith((async () => {
    let box, hit; try { box = await caches.open(BOX); hit = await box.match(q.url); } catch { return fetch(q); }
    if (!hit) { try { return await bring(q, url, box); } catch { return fetch(q); } }
    // looked at once more later on: had the site been halfway through an update, the right file is there next time
    e.waitUntil(new Promise((ok) => setTimeout(ok, 6000)).then(() => bring(q, url, box, true)).catch(() => {})); return hit;
  })());
});

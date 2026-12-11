// Saved data on the phone (IndexedDB). Falls back to memory if the browser blocks storage
// (e.g. some private-browsing modes), so the app still works, it just forgets on reload.
const DB_NAME = 'josiah-chess-review';
const DB_VERSION = 1;
const STORES = ['kv', 'reviews', 'evals'];

let dbPromise = null;
const memory = Object.fromEntries(STORES.map((s) => [s, new Map()]));
let useMemory = false;

function open() {
  if (dbPromise) return dbPromise;
  dbPromise = new Promise((resolve) => {
    if (typeof indexedDB === 'undefined') { useMemory = true; resolve(null); return; }
    let req;
    try { req = indexedDB.open(DB_NAME, DB_VERSION); } catch { useMemory = true; resolve(null); return; }
    req.onupgradeneeded = () => {
      const db = req.result;
      for (const s of STORES) if (!db.objectStoreNames.contains(s)) db.createObjectStore(s);
    };
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => { useMemory = true; resolve(null); };
    req.onblocked = () => { useMemory = true; resolve(null); };
  });
  return dbPromise;
}

function tx(db, store, mode, fn) {
  return new Promise((resolve, reject) => {
    let t;
    try { t = db.transaction(store, mode); } catch (e) { reject(e); return; }
    const s = t.objectStore(store);
    const req = fn(s);
    t.oncomplete = () => resolve(req ? req.result : undefined);
    t.onerror = () => reject(t.error);
    t.onabort = () => reject(t.error);
  });
}

export async function get(store, key) {
  const db = await open();
  if (!db || useMemory) return memory[store].get(key);
  try { return await tx(db, store, 'readonly', (s) => s.get(key)); } catch { return memory[store].get(key); }
}

export async function put(store, key, value) {
  const db = await open();
  memory[store].set(key, value);
  if (!db || useMemory) return;
  try { await tx(db, store, 'readwrite', (s) => s.put(value, key)); }
  catch (e) {
    // Storage full: clear the position cache (cheapest to rebuild) and try once more.
    if (e && e.name === 'QuotaExceededError') {
      try { await tx(db, 'evals', 'readwrite', (s) => s.clear()); await tx(db, store, 'readwrite', (s) => s.put(value, key)); } catch { /* keep memory copy */ }
    }
  }
}

export async function del(store, key) {
  const db = await open();
  memory[store].delete(key);
  if (!db || useMemory) return;
  try { await tx(db, store, 'readwrite', (s) => s.delete(key)); } catch { /* ignore */ }
}

export async function count(store) {
  const db = await open();
  if (!db || useMemory) return memory[store].size;
  try { return await tx(db, store, 'readonly', (s) => s.count()); } catch { return 0; }
}

export async function clearStore(store) {
  const db = await open();
  memory[store].clear();
  if (!db || useMemory) return;
  try { await tx(db, store, 'readwrite', (s) => s.clear()); } catch { /* ignore */ }
}

/** Keep stores from growing forever: drop everything in a store above `max` entries (oldest keys first). */
export async function trim(store, max) {
  const db = await open();
  if (!db || useMemory) return;
  const n = await count(store);
  if (n <= max) return;
  let toDelete = n - Math.floor(max * 0.8);
  await new Promise((resolve) => {
    const t = db.transaction(store, 'readwrite');
    const req = t.objectStore(store).openCursor();
    req.onsuccess = () => {
      const cur = req.result;
      if (!cur || toDelete <= 0) return;
      cur.delete(); toDelete--; cur.continue();
    };
    t.oncomplete = resolve; t.onerror = resolve; t.onabort = resolve;
  });
}

export function isPersistent() { return !useMemory; }

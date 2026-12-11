// Simple password screen. Keeps casual visitors and search engines out of the family site.
// (A static website can't hide its files from a determined expert, but nothing secret lives here:
// no keys, no accounts, no personal data. It just stops strangers from using it.)
import { PASSWORD_HASH, PASSWORD_SALT } from './config.js';

const KEY = 'jcr.unlocked';

async function sha256Hex(text) {
  const data = new TextEncoder().encode(text);
  const buf = await crypto.subtle.digest('SHA-256', data);
  return [...new Uint8Array(buf)].map((b) => b.toString(16).padStart(2, '0')).join('');
}

export function isUnlocked() {
  try { return localStorage.getItem(KEY) === PASSWORD_HASH; } catch { return false; }
}

export function lock() { try { localStorage.removeItem(KEY); } catch { /* ignore */ } }

export async function tryUnlock(password) {
  if (!window.crypto || !crypto.subtle) throw new Error('This page must be opened over https.');
  const hash = await sha256Hex(PASSWORD_SALT + String(password).trim().toLowerCase());
  if (hash !== PASSWORD_HASH) return false;
  try { localStorage.setItem(KEY, PASSWORD_HASH); } catch { /* still unlocked for this visit */ }
  return true;
}

// Read-aloud coach using the phone's own voices (Web Speech API): free, no account, no key.
// We pick the most natural-sounding English voice the phone has (Google / "Enhanced" / "Premium" /
// "Natural" voices first), and speak sentence by sentence (long single utterances get cut off on Android).
import { textToSpeech } from './coach.js';
import { naturalState, speakNatural, stopNatural, prefetchNatural } from './voice.js';

let engine = 'phone'; // phone | natural
let naturalVoice = 'af_heart';
/** Which voice speaks: the phone's own, or the downloaded natural voice (falls back to the phone if not ready). */
export function setVoiceEngine(kind, voiceId) { engine = kind === 'natural' || kind === 'natural-gpu' ? 'natural' : 'phone'; if (voiceId) naturalVoice = voiceId; }
function splitSentences(text) { const spoken = textToSpeech(text); return (spoken.match(/[^.!?]+[.!?]*\s*/g) || [spoken]).map((x) => x.trim()); }
/** Get the natural voice ready to say this text next (no sound yet). */
export function prepareSpeech(text) { if (text && usingNatural()) prefetchNatural(splitSentences(text), { voice: naturalVoice, speed: rate }); }
export function usingNatural() { return engine === 'natural' && naturalState() === 'ready'; }

let chosenURI = null;
let rate = 1;
let token = 0;

export function speechSupported() {
  return typeof window !== 'undefined' && 'speechSynthesis' in window && typeof SpeechSynthesisUtterance !== 'undefined';
}

/** Higher = sounds more human. */
export function voiceScore(v) {
  if (!/^en([-_]|$)/i.test(v.lang)) return -100;
  let s = 0;
  const n = v.name.toLowerCase();
  if (/natural|neural|premium|enhanced|wavenet|studio/.test(n)) s += 40;
  if (/^google/.test(n)) s += 30; // Android Chrome's Google voices
  if (/siri/.test(n)) s += 35;
  if (/samantha|daniel|karen|moira|serena|arthur|martha|catherine|gordon|ava|zoe|evan|nathan|tom|allison|susan/.test(n)) s += 15; // good Apple voices
  if (/compact|espeak|robot|novelty|bad news|bells|boing|bubbles|cellos|whisper|zarvox|trinoids|albert|jester|organ|superstar|wobble|grandma|grandpa|eddy|flo|reed|rocko|sandy|shelley/.test(n)) s -= 60;
  if (/en[-_](za|gb)/i.test(v.lang)) s += 6;
  else if (/en[-_](us|au|ie|in)/i.test(v.lang)) s += 4;
  if (v.default) s += 2;
  return s;
}

export function englishVoices() {
  if (!speechSupported()) return [];
  return (window.speechSynthesis.getVoices() || []).filter((v) => /^en([-_]|$)/i.test(v.lang)).sort((a, b) => voiceScore(b) - voiceScore(a));
}

function currentVoice() {
  const list = englishVoices();
  return (chosenURI && list.find((v) => v.voiceURI === chosenURI)) || list[0] || null;
}

export function setVoice(uri) { chosenURI = uri || null; }
export function setRate(r) { rate = Math.max(0.6, Math.min(1.4, Number(r) || 1)); }
export function onVoicesChanged(fn) {
  if (!speechSupported()) return;
  try { window.speechSynthesis.addEventListener('voiceschanged', fn); } catch { /* old Safari */ }
}

/** Speak text. Returns a promise that resolves when finished (or stopped). */
export function speak(text) {
  if (!text) return Promise.resolve();
  if (usingNatural()) {
    const my = ++token;
    if (speechSupported()) try { window.speechSynthesis.cancel(); } catch { /* ignore */ }
    const sentences = splitSentences(text);
    return speakNatural(sentences, { voice: naturalVoice, speed: rate }).catch(() => (my === token ? speakPhone(text) : undefined));
  }
  return speakPhone(text);
}

function speakPhone(text) {
  if (!speechSupported() || !text) return Promise.resolve();
  const my = ++token;
  const ss = window.speechSynthesis;
  // Android Chrome drops (or instantly "interrupts") a sentence that is started right after cancel().
  // So only cancel when something is actually talking, and give the phone a moment before speaking.
  let busy = false;
  try { busy = ss.speaking || ss.pending; if (busy) ss.cancel(); } catch { /* ignore */ }
  const spoken = textToSpeech(text);
  const sentences = spoken.match(/[^.!?]+[.!?]*\s*/g) || [spoken];
  const voice = currentVoice();
  return new Promise((resolve) => {
    let k = 0;
    const next = (retry = false) => {
      if (my !== token || k >= sentences.length) { resolve(); return; }
      const sentence = sentences[retry ? k - 1 : k++].trim();
      const u = new SpeechSynthesisUtterance(sentence);
      if (voice) { u.voice = voice; u.lang = voice.lang; } else u.lang = 'en-GB';
      u.rate = rate;
      u.pitch = 1;
      const est = 600 + (sentence.length * 75) / rate; // roughly how long the sentence takes to say
      const t0 = Date.now();
      // Safety net: some phones never report "finished"; never let the coach get stuck waiting.
      let done = false;
      const finish = () => { if (done) return; done = true; clearTimeout(guard); next(); };
      const guard = setTimeout(finish, 2500 + (sentence.length * 95) / rate);
      u.onend = () => {
        // Some phones report "finished" straight away without saying anything: then wait the
        // sentence's normal length, so the game never races ahead of the voice.
        const left = est * 0.6 - (Date.now() - t0);
        if (left > 0 && my === token) { clearTimeout(guard); setTimeout(() => { done = false; finish(); }, left); done = true; } else finish();
      };
      u.onerror = () => {
        if (done) return;
        if (my !== token) { done = true; clearTimeout(guard); resolve(); return; }
        // Still our turn to talk: a phone glitch, not a stop. Try the sentence once more, then move on
        // only after the time it would have taken.
        done = true; clearTimeout(guard);
        if (!retry && Date.now() - t0 < 500) { setTimeout(() => next(true), 250); return; }
        setTimeout(() => { if (my === token) next(); else resolve(); }, Math.max(0, est - (Date.now() - t0)));
      };
      try { ss.speak(u); } catch { done = true; clearTimeout(guard); resolve(); }
    };
    if (busy) setTimeout(() => next(), 200); else next();
  });
}

export function stopSpeaking() {
  token++;
  stopNatural();
  if (speechSupported()) try { window.speechSynthesis.cancel(); } catch { /* ignore */ }
}

// ---------- "Mon Dieu !" (just for fun) ----------
// Shouted in French when you throw away a piece. Phones can't truly shout, so we make it as loud
// and dramatic as the phone allows: full volume, the French voice (if the phone has one), a lower,
// disappointed pitch, plus a short "dun-dun-DUN" sting from sound.js just before it.
const MON_DIEU_LINES = ['Mon Dieu !', 'Mon Dieu !', 'Mon Dieu ! Non, non, non !', 'Mon Dieu ! Quelle horreur !', 'Mon Dieu ! Pourquoi ?'];

export function frenchVoice() {
  if (!speechSupported()) return null;
  const list = (window.speechSynthesis.getVoices() || []).filter((v) => /^fr([-_]|$)/i.test(v.lang));
  const score = (v) => {
    const n = v.name.toLowerCase(); let s = 0;
    if (/natural|neural|premium|enhanced|wavenet|studio/.test(n)) s += 40;
    if (/^google/.test(n)) s += 30;
    if (/thomas|amelie|audrey|aurelie|marie|daniel/.test(n)) s += 15;
    if (/compact|espeak|robot/.test(n)) s -= 60;
    if (/fr[-_]fr/i.test(v.lang)) s += 5;
    return s;
  };
  return list.sort((a, b) => score(b) - score(a))[0] || null;
}

/** Pick the line to shout. `pick` (0..1) is only for tests. */
export function monDieuLine(pick = Math.random()) {
  return MON_DIEU_LINES[Math.min(MON_DIEU_LINES.length - 1, Math.floor(pick * MON_DIEU_LINES.length))];
}

/** Shout it. Resolves when done (or stopped). Uses the same stop token as speak(). */
export function speakMonDieu(line = monDieuLine()) {
  if (!speechSupported()) return Promise.resolve();
  const my = ++token;
  stopNatural();
  try { window.speechSynthesis.cancel(); } catch { /* ignore */ }
  const fr = frenchVoice();
  // No French voice on this phone: spell it so an English voice says it the French way.
  const text = fr ? line : line.replace(/Mon Dieu/g, 'Mohn Dyuh').replace(/Non, non, non/g, 'Noh, noh, noh').replace(/Quelle horreur/g, 'Kell orr-ur').replace(/Pourquoi/g, 'Poor-kwah');
  return new Promise((resolve) => {
    if (my !== token) { resolve(); return; }
    const u = new SpeechSynthesisUtterance(text);
    if (fr) { u.voice = fr; u.lang = fr.lang; } else { const v = currentVoice(); if (v) { u.voice = v; u.lang = v.lang; } }
    u.volume = 1;      // as loud as the phone allows
    u.pitch = 0.75;    // lower = more disappointed and stern
    u.rate = 0.85;     // drawn out: "Mon... Dieu!"
    let done = false;
    const finish = () => { if (done) return; done = true; clearTimeout(guard); resolve(); };
    const guard = setTimeout(finish, 2500 + text.length * 110);
    u.onend = finish; u.onerror = finish;
    try { window.speechSynthesis.speak(u); } catch { finish(); }
  });
}

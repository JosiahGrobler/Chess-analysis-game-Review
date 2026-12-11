// Read-aloud coach using the phone's own voices (Web Speech API): free, no account, no key.
// We pick the most natural-sounding English voice the phone has (Google / "Enhanced" / "Premium" /
// "Natural" voices first), and speak sentence by sentence (long single utterances get cut off on Android).
import { textToSpeech } from './coach.js';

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
  if (!speechSupported() || !text) return Promise.resolve();
  const my = ++token;
  try { window.speechSynthesis.cancel(); } catch { /* ignore */ }
  const spoken = textToSpeech(text);
  const sentences = spoken.match(/[^.!?]+[.!?]*\s*/g) || [spoken];
  const voice = currentVoice();
  return new Promise((resolve) => {
    let k = 0;
    const next = () => {
      if (my !== token || k >= sentences.length) { resolve(); return; }
      const sentence = sentences[k++].trim();
      const u = new SpeechSynthesisUtterance(sentence);
      if (voice) { u.voice = voice; u.lang = voice.lang; } else u.lang = 'en-GB';
      u.rate = rate;
      u.pitch = 1;
      // Safety net: some phones never report "finished"; never let the coach get stuck waiting.
      let done = false;
      const finish = () => { if (done) return; done = true; clearTimeout(guard); next(); };
      const guard = setTimeout(finish, 2500 + (sentence.length * 95) / rate);
      u.onend = finish;
      u.onerror = () => { if (done) return; done = true; clearTimeout(guard); resolve(); };
      try { window.speechSynthesis.speak(u); } catch { done = true; clearTimeout(guard); resolve(); }
    };
    next();
  });
}

export function stopSpeaking() {
  token++;
  if (speechSupported()) try { window.speechSynthesis.cancel(); } catch { /* ignore */ }
}

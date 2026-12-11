// Read-aloud coach using the phone's own built-in voice (Web Speech API).
// Free, no account, no key, works offline on most phones.
import { textToSpeech } from './coach.js';

let voice = null;

export function speechSupported() {
  return typeof window !== 'undefined' && 'speechSynthesis' in window && typeof SpeechSynthesisUtterance !== 'undefined';
}

function chooseVoice() {
  if (!speechSupported()) return null;
  const voices = window.speechSynthesis.getVoices() || [];
  const en = voices.filter((v) => /^en(-|_|$)/i.test(v.lang));
  const prefer = ['en-ZA', 'en-GB', 'en-US', 'en-AU'];
  for (const lang of prefer) {
    const local = en.find((v) => v.lang.replace('_', '-') === lang && v.localService);
    if (local) return local;
  }
  return en.find((v) => v.localService) || en[0] || voices[0] || null;
}

if (speechSupported()) {
  voice = chooseVoice();
  try { window.speechSynthesis.addEventListener('voiceschanged', () => { voice = chooseVoice(); }); } catch { /* old Safari */ }
}

export function speak(text, { rate = 1 } = {}) {
  if (!speechSupported() || !text) return;
  try {
    window.speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(textToSpeech(text));
    if (!voice) voice = chooseVoice();
    if (voice) { u.voice = voice; u.lang = voice.lang; } else u.lang = 'en-GB';
    u.rate = rate;
    window.speechSynthesis.speak(u);
  } catch { /* ignore: speaking is a nice-to-have */ }
}

export function stopSpeaking() {
  if (speechSupported()) try { window.speechSynthesis.cancel(); } catch { /* ignore */ }
}

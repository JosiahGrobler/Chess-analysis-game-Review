// Talk to the coach: free speech-to-text from the browser (Chrome/Android and Safari have it built in, no key),
// then a chess clean-up so "night to F3", "bishop to see for" and "before" come out as knight to f3, bishop to c4, b4.
// The text is put in the box first, so you can check it before it's sent.

const SR = typeof window !== 'undefined' ? (window.SpeechRecognition || window.webkitSpeechRecognition) : null;
export const canListen = () => !!SR;

const PIECE = {
  knight: 'knight', knights: 'knight', night: 'knight', nights: 'knight', nite: 'knight', knite: 'knight', nyt: 'knight', horse: 'knight',
  bishop: 'bishop', bishops: 'bishop', bishup: 'bishop',
  rook: 'rook', rooks: 'rook', rock: 'rook', rocks: 'rook', brook: 'rook', ruck: 'rook', roof: 'rook', rookie: 'rook',
  queen: 'queen', queens: 'queen', quinn: 'queen', kween: 'queen',
  king: 'king', kings: 'king',
  pawn: 'pawn', pawns: 'pawn', porn: 'pawn', pond: 'pawn', paun: 'pawn', prawn: 'pawn', pon: 'pawn', pawned: 'pawn', paw: 'pawn',
  castle: 'castle', castles: 'castles', castling: 'castling', cassel: 'castle', castel: 'castle',
};
// letters only count as squares when a number follows
const LETTER = {
  a: 'a', ay: 'a', eh: 'a',
  b: 'b', be: 'b', bee: 'b', bea: 'b',
  c: 'c', see: 'c', sea: 'c', si: 'c', cee: 'c',
  d: 'd', dee: 'd', de: 'd',
  e: 'e', ee: 'e', ea: 'e',
  f: 'f', ef: 'f', eff: 'f', s: 'f',
  g: 'g', gee: 'g', ji: 'g', jee: 'g',
  h: 'h', age: 'h', aitch: 'h', each: 'h', edge: 'h', ach: 'h',
};
const NUMBER = {
  1: '1', one: '1', won: '1', first: '1',
  2: '2', two: '2', to: '2', too: '2', second: '2',
  3: '3', three: '3', tree: '3', free: '3', third: '3',
  4: '4', four: '4', for: '4', fore: '4', fourth: '4',
  5: '5', five: '5', fife: '5', fifth: '5',
  6: '6', six: '6', sicks: '6', sixth: '6',
  7: '7', seven: '7', seventh: '7',
  8: '8', eight: '8', ate: '8', eighth: '8',
};
// one-word squares speech engines like to produce
const WHOLE = { before: 'b4', beefour: 'b4', bfor: 'b4', seafour: 'c4', defour: 'd4' };
// words after which a letter+number pair is almost surely a square
const CONTEXT = new Set(['knight', 'bishop', 'rook', 'queen', 'king', 'pawn', 'to', 'on', 'takes', 'take', 'taking', 'captures', 'capture', 'at', 'square', 'from', 'x', 'about', 'play', 'played', 'playing', 'move', 'push', 'goes', 'go', 'attack', 'attacks', 'defend', 'defends', 'protect', 'protects', 'instead', 'onto', 'into', 'check', 'my', 'their', 'the', 'and', 'or', 'with', 'than', 'is', 'was']);
const PIECE_WORDS = new Set(['knight', 'bishop', 'rook', 'queen', 'king', 'pawn']);

/** Turn what the phone heard into chess words. */
export function chessify(text) {
  const raw = String(text || '').replace(/[“”"]/g, '').replace(/[-–]/g, ' ').trim();
  if (!raw) return '';
  const toks = raw.split(/\s+/);
  const out = [];
  for (let i = 0; i < toks.length; i++) {
    const t = toks[i];
    const m = /^([^A-Za-z0-9']*)([A-Za-z0-9']+?)('s)?([.,!?;:]*)$/.exec(t);
    if (!m) { out.push(t); continue; }
    const [, pre, core, poss, post] = m;
    const w = core.toLowerCase();
    // "e4" / "E4" / "f6" stay, lower-cased
    if (/^[a-h][1-8]$/.test(w)) { out.push(pre + w + (poss || '') + post); continue; }
    if (/^[s][1-8]$/.test(w)) { out.push(pre + 'f' + w[1] + post); continue; }
    if (WHOLE[w]) {
      const prev = out.length ? out[out.length - 1].toLowerCase().replace(/[^a-z0-9]/g, '') : '';
      if (PIECE_WORDS.has(prev) || ['to', 'on', 'takes', 'take', 'captures', 'at', 'about', 'push', 'play', 'square'].includes(prev)) { out.push(pre + WHOLE[w] + post); continue; }
    }
    if (PIECE[w]) { out.push(pre + PIECE[w] + (poss || '') + post); continue; }
    // letter + number spoken as two words ("see four", "e for")
    const nxt = toks[i + 1] ? toks[i + 1].toLowerCase().replace(/[.,!?;:]+$/, '') : null;
    if (LETTER[w] && nxt && NUMBER[nxt] && !post) {
      const prev = out.length ? out[out.length - 1].toLowerCase().replace(/[^a-z0-9]/g, '') : '';
      const plain = /^[a-h]$/.test(w) && /^[1-8]$/.test(nxt);
      if (plain || CONTEXT.has(prev) || PIECE_WORDS.has(prev) || i === 0) {
        const tail = toks[i + 1].match(/[.,!?;:]+$/);
        out.push(pre + LETTER[w] + NUMBER[nxt] + (tail ? tail[0] : ''));
        i++;
        continue;
      }
    }
    out.push(t);
  }
  return out.join(' ')
    .replace(/\bcastles? (king|queen) ?side\b/gi, (x, s) => `castle ${s.toLowerCase()}side`)
    .replace(/\b(king|queen) side\b/gi, (x, s) => `${s.toLowerCase()}side`);
}

/** How "chessy" a candidate is: used to pick the best of the phone's guesses. */
export function chessScore(text) {
  const t = chessify(text).toLowerCase();
  return (t.match(/\b[a-h][1-8]\b/g) || []).length * 2 + (t.match(/\b(knight|bishop|rook|queen|king|pawn|castle|castling|takes|check|checkmate)\b/g) || []).length;
}

/** Of the phone's guesses, the one that makes most sense in chess (the first one wins a tie). */
export function pickBest(alts) {
  let best = null, bs = -1;
  alts.forEach((a, k) => { const s = chessScore(a) - k * 0.5; if (s > bs) { bs = s; best = a; } });
  return chessify(best || '');
}

const HINTS = ['knight', 'bishop', 'rook', 'queen', 'king', 'pawn', 'castle', 'kingside', 'queenside', 'takes', 'check', 'checkmate', 'fork', 'pin', 'blunder', 'why', 'better',
  ...'abcdefgh'.split('').flatMap((f) => '12345678'.split('').map((r) => f + r))];

let active = null;
/**
 * Listen once. onText(text, final) is called as words come in; resolves with the final text ('' if nothing).
 * Errors (no permission, no internet) reject with a plain message.
 */
export function listenOnce({ onText = () => {} } = {}) {
  if (!SR) return Promise.reject(new Error('Talking needs Chrome or Safari. You can still type.'));
  if (active) { try { active.abort(); } catch { /* ignore */ } active = null; }
  return new Promise((resolve, reject) => {
    const start = (usePhrases) => {
      const r = new SR();
      active = r;
      const lang = (navigator.language || 'en-US');
      r.lang = /^en/i.test(lang) ? lang : 'en-US';
      r.interimResults = true;
      r.maxAlternatives = 5;
      r.continuous = false;
      // newer Chrome: tell it which words to expect
      if (usePhrases && 'phrases' in r && typeof window.SpeechRecognitionPhrase === 'function') {
        try { r.phrases = HINTS.map((p) => new window.SpeechRecognitionPhrase(p, 5)); } catch { /* not supported */ }
      }
      let finalText = '';
      let retried = false;
      r.onresult = (e) => {
        let interim = '';
        for (let i = e.resultIndex; i < e.results.length; i++) {
          const res = e.results[i];
          const alts = Array.from(res).map((a) => a.transcript);
          if (res.isFinal) finalText += (finalText ? ' ' : '') + pickBest(alts);
          else interim += alts[0];
        }
        onText(finalText || chessify(interim), !!finalText && !interim);
      };
      r.onerror = (e) => {
        if (e.error === 'phrases-not-supported' && !retried) { retried = true; try { r.abort(); } catch { /* ignore */ } start(false); return; }
        active = null;
        const msg = e.error === 'not-allowed' || e.error === 'service-not-allowed' ? 'Allow the microphone for this site to talk to the coach.'
          : e.error === 'no-speech' ? 'I didn\'t hear anything. Tap the microphone and try again.'
            : e.error === 'network' ? 'Talking needs an internet connection. You can still type.'
              : e.error === 'aborted' ? '' : 'Something went wrong with the microphone. You can still type.';
        if (msg) reject(new Error(msg)); else resolve(finalText.trim());
      };
      r.onend = () => { if (active === r) { active = null; resolve(finalText.trim()); } };
      try { r.start(); } catch (err) { active = null; reject(new Error('The microphone is busy. Try again.')); }
    };
    start(true);
  });
}

export function stopListening() { if (active) { try { active.stop(); } catch { /* ignore */ } } }

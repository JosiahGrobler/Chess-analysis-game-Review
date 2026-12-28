// Made by tools/lands.py from the lands folder: change the files there, not this one.
import { K, at, bands, box, bust, candle, dot, envelope, f, face, glow, king, l, lights, man, places, prop, rain, rng, scatter, serif, sheet, table } from './ink.js';

export const LAND28 = (() => {
// The twenty-eighth land: Ostermarch, a town of ten thousand tents that has been walking for two hundred years. General Valda, and an order nobody ever took back.

const STEP = ['#8f8f80', '#74766b', '#585b54', '#3c403d'], WET = ['#7c8890', '#939c9f', '#acb0ac'], TENT = ['#d6cdb4', '#aba287', '#7a7360'], DRAB = ['#6f7258', '#505440', '#363a2d'], TIN = ['#b5bbb9', '#7d8583', '#4c5453'], MUD = ['#6b5d4b', '#4b4136'], FIRE = '#ff9d4d', RUST = ['#a5532f', '#74381f'], INK = '#23262a';
const VALDA = { skin: 2, hair: 'braid', tint: 'grey', brow: 'hard', old: 1, chest: ['coat', DRAB, [TIN[0], TIN[1], TENT[0]]] };
const ADJ = { skin: 0, hair: 'short', tint: 'fair', thin: 1, specs: 1, chest: ['coat', DRAB, TENT] };

const steppe = (w, h, seed = 3, sky = WET) => { const R = rng(seed); return bands(w, h, sky, seed) + f(`M-4 ${h * 0.5}Q${w * 0.3} ${h * 0.46} ${w * 0.6} ${h * 0.5}T${w + 4} ${h * 0.47}V${h + 4}H-4Z`, STEP[1]) + f(`M-4 ${h * 0.64}Q${w * 0.4} ${h * 0.59} ${w * 0.7} ${h * 0.65}T${w + 4} ${h * 0.62}V${h + 4}H-4Z`, STEP[0]) + scatter(0, h * 0.66, w, h * 0.3, Math.round(w / 9), seed, () => l('M-3 0l-3 -8M0 0l0 -10M3 0l4 -7', STEP[2], 1.3), { turn: 8 }) + f(`M-4 ${h * 0.92}Q${w * 0.4} ${h * 0.88} ${w + 4} ${h * 0.92}V${h + 4}H-4Z`, STEP[2]) + l(Array.from({ length: 5 }, () => `M${(R() * w).toFixed(0)} ${(h * (0.72 + R() * 0.2)).toFixed(0)}h${(14 + R() * 26).toFixed(0)}`).join(''), '#cfd6d6', 1.6, 0.5); };
const tent = (x, y, s, lit, c = TENT) => at(x, y, s, f('M-24 0L-12 -26H8L22 0Z', c[0]) + f('M8 -26L22 0H-2Z', c[1]) + f('M-24 0L-12 -26L-4 0Z', c[1], 0.45) + f('M4 0L8 -20L14 0Z', lit ? '#ffc77e' : c[2]) + l('M-12 -26V-31M8 -26V-31M-24 0L-30 3M22 0L28 3', MUD[1], 1.3));
/** A great many tents, in lines you could rule a page with. */
const rows = (w, y0, y1, n, lit) => { let o = ''; for (let r = 0; r < n; r++) { const q = r / (n - 1), s = 0.12 + q * q * 0.62, y = y0 + (y1 - y0) * q * q, step = 58 * s; for (let x = (r % 2) * step * 0.5 - step; x < w + step; x += step) o += s < 0.2 ? f(`M${(x - 5 * s * 4).toFixed(1)} ${y.toFixed(1)}l${(5 * s * 4).toFixed(1)} ${(-6 * s * 4).toFixed(1)}l${(5 * s * 4).toFixed(1)} ${(6 * s * 4).toFixed(1)}Z`, TENT[(r + Math.round(x)) % 2 ? 1 : 0]) : tent(x, y, s, lit); } return o; };
const soldier = (x, y, s, o = {}) => man(x, y, s, { skin: '#d9a882', c: DRAB, legs: MUD[1], hair: null, hat: f('M-12 -46Q-12 -58 0 -58Q12 -58 12 -46L15 -44H-15Z', TIN[1]) + f('M2 -58Q12 -57 12 -46L15 -44H6Q8 -52 2 -58Z', TIN[2]), ...o });
const pike = (h = 96) => l(`M0 14V${-h}`, MUD[1], 2.4) + f(`M0 ${-h - 13}L4 ${-h}H-4Z`, TIN[0]);
const tentin = (w, h, seed = 4, lamp = 1) => box(0, 0, w, h, TENT[1]) + f(`M0 0H${w}V${h * 0.2}Q${w * 0.75} ${h * 0.34} ${w * 0.5} ${h * 0.1}Q${w * 0.25} ${h * 0.34} 0 ${h * 0.2}Z`, TENT[2]) + l(`M${w * 0.5} ${h * 0.1}L${w * 0.14} ${h}M${w * 0.5} ${h * 0.1}L${w * 0.86} ${h}M${w * 0.5} ${h * 0.1}L${w * 0.36} ${h}M${w * 0.5} ${h * 0.1}L${w * 0.66} ${h}`, TENT[2], 1.5, 0.6) + box(0, h * 0.88, w, h * 0.13, MUD[0]) + (lamp ? glow(w * 0.5, h * 0.42, h * 0.5, '#ffcf8c', 0.2) : '') + scatter(0, h * 0.24, w, h * 0.5, 6, seed, () => dot(0, 0, 3, TENT[2], 0.35));
const pot = (x, y, s) => at(x, y, s, l('M-22 2L-12 -48M22 2L12 -48M-16 -45H16M0 -45V-32', MUD[1], 2.4) + f('M-15 -32H15Q17 -12 8 -10H-8Q-17 -12 -15 -32Z', TIN[2]) + f('M-17 -34H17V-30H-17Z', TIN[1]) + f('M-10 2Q-14 -5 -6 -8Q0 -16 4 -7Q13 -6 10 2Z', FIRE));

/** The Camp. It's packed up every morning and it's put up every night, and it has never once been put up crooked. k = 0 … 1. */
function thecamp(k = 1, lit = false) {
  const g = lit ? '#ffc77e' : '#4c4a40'; let o = '<ellipse cx="0" cy="6" rx="110" ry="7" fill="#3c403d" opacity=".45"/>';
  const row = (y, s, n) => { let a = ''; const st = 34 * s; for (let i = 0; i < n; i++) a += tent((i - (n - 1) / 2) * st * 1.6, y, s, lit); return a; };
  const tower = (x, y, s) => at(x, y, s, l('M-9 0L-5 -44M9 0L5 -44M-8 -12L7 -26M8 -12L-7 -26M-6 -30L5 -44', MUD[1], 2) + box(-8, -52, 16, 9, MUD[0]) + f('M-11 -52L0 -63L11 -52Z', TENT[1]) + (lit ? dot(0, -48, 2.4, '#ffc77e') : ''));
  if (k > 0.8) o += row(-26, 0.24, 15) + row(-20, 0.3, 14);
  if (k > 0.55) o += row(-13, 0.38, 11) + tower(-92, 0, 0.9) + tower(92, 0, 0.9);
  if (k > 0.25) o += f('M-66 3V-24L-48 -42H-30L-22 -24V3Z', TENT[0]) + f('M-30 -42L-22 -24V3H-34V-24Z', TENT[1]) + f('M66 3V-24L48 -42H30L22 -24V3Z', TENT[1]) + f('M48 -42L66 -24V3H56V-24Z', TENT[2]) + f('M-50 3V-15H-41V3ZM41 3V-15H50V3Z', g);
  o += f('M-34 3V-30L-14 -62H14L34 -30V3Z', TENT[0]) + f('M14 -62L34 -30V3H16V-30Z', TENT[1]) + f('M-34 -30L-14 -62L-8 -30L-20 -26Z', TENT[1], 0.6) + l('M-34 -30H34', DRAB[1], 3) + f('M-34 -30l6 7l6 -7l6 7l6 -7l6 7l4 -7l4 7l6 -7l6 7l6 -7l6 7l6 -7Z', DRAB[0]) + f('M-9 3V-20Q0 -28 9 -20V3Z', g) + f('M-9 3V-20Q-5 -24 -2 -25L-6 3Z', TENT[2]) + l('M-14 -62V-70M14 -62V-70', MUD[1], 2);
  if (k > 0.55) o += l('M0 -62V-122', MUD[1], 2.4) + f('M0 -122Q16 -127 34 -121V-94Q16 -100 0 -95Z', '#c9c6b4') + l([4, 9, 14, 19, 24, 29].map((x) => `M${x} -100V-116`).join(''), INK, 1.4) + l([6, 12, 18, 24].map((x) => `M${x} -102V-109`).join(''), INK, 1);
  if (k > 0.25) o += at(-76, 5, 0.42, pot(0, 0, 1)) + at(76, 5, 0.42, pot(0, 0, 1)) + l('M-76 -18q5 -9 0 -17t2 -16M76 -18q5 -9 0 -17t2 -16', '#cfd3cf', 3, 0.4);
  if (k > 0.8) o += Array.from({ length: 24 }, (_, i) => { const x = (i - 11.5) * 8.7; return Math.abs(x) < 12 ? '' : l(`M${x.toFixed(1)} 8V-9`, MUD[1], 1.1) + f(`M${x.toFixed(1)} -14l1.6 5h-3.2Z`, TIN[0]); }).join('');
  return at(0, 0, 0.94, o);
}

const OSTERMARCH = (panel) => {
  const W = 360, H = 200, h2 = 172, wide = (...p) => panel(W, ...p), half = (...p) => panel(h2, ...p);
  return [
    { id: '28-open', at: 27001, title: 'Ostermarch', opening: true, page: [
      { cap: 'It wasn\'t on the map. It was a city. There were ten thousand roofs, and there were streets, and somebody was selling buns. Bram put the map away and went to find out what it was called. By the time he got there it had gone.', draw: () => wide(steppe(W, H, 3), rows(W, 96, 166, 8), at(300, 120, 0.44, thecamp(1)), rain(W, H, 40, '#e4eaea', 5), king(56, 194, 1.6)) },
      { half: 1, cap: 'There was a lot of flat grass. There was one tent peg. A lady with a list came back for it.', draw: () => half(steppe(h2, H, 5), rain(h2, H, 22, '#e4eaea', 6), scatter(6, 128, 160, 60, 16, 4, () => f('M-14 0Q0 -7 14 0Q0 6 -14 0Z', STEP[1])), soldier(112, 178, 1.7, { flip: 1, arm: [18, -10], hold: '' }), at(74, 176, 1.3, f('M-2 0L-3 -15H3L2 0Z', '#a98a5c') + f('M-3 -15H5V-12H-3Z', MUD[1]))) },
      { half: 1, say: 'We strike at six. We do four miles. We pitch at noon. You\'re standing in the bakery.', who: 'The adjutant', draw: () => half(steppe(h2, H, 6), face(ADJ, 8, 32, 156), rain(h2, H, 20, '#e4eaea', 7)) },
      { cap: 'It was all the way round the horizon when he caught up with it. He\'d never seen so many people do up their boots at the same time. It made one noise.', draw: () => wide(steppe(W, H, 7), Array.from({ length: 5 }, (_, r) => Array.from({ length: 22 - r * 3 }, (_, i) => { const q = r / 4, s = 0.34 + q * 0.92, x = (i + 0.5) * (W / (22 - r * 3)); return soldier(x, 106 + q * q * 84, s, { skin: ['#d9a882', '#84543a', '#c79068', '#e6bd9c', '#66412e'][(i * 3 + r) % 5], hold: '' }) + at(x + 9 * s, 106 + q * q * 84 - 18 * s, s, pike(62)); }).join('')).join(''), rain(W, H, 44, '#e4eaea', 8)) }] },
    { id: '28-relief', at: 27200, title: 'Relief', page: [
      { half: 1, say: 'You\'re late. You\'re two hundred years late. I don\'t suppose you\'re my relief?', who: 'General Valda', draw: () => half(tentin(h2, H, 11), face(VALDA, 8, 32, 156)) },
      { half: 1, say: 'I\'m Bram. I\'ve come to conquer you.', who: 'Bram', draw: () => half(tentin(h2, H, 12), bust(11, 'idle', 8, 30, 156)) },
      { half: 1, say: 'Oh. No, then. Mind the bucket. It\'s in the right place, it\'s you that isn\'t.', who: 'General Valda', draw: () => half(tentin(h2, H, 13), face(VALDA, 8, 32, 156, 1)) },
      { cap: 'There was one road to the burning mountain. They went round and round it. They\'d worn a ditch. Her mother had been the general, and hers had, and hers. She\'d been born on a Tuesday, somewhere between the cooking pots and the band. Nobody had stopped.', draw: () => wide(box(0, 0, W, H, '#d9d0b4'), scatter(0, 0, W, H, 30, 5, () => l('M-4 0l4 -5l4 5', '#a99f80', 1.2), { turn: 6 }), l('M176 190Q200 140 178 108T196 30', '#8c7a56', 5), f('M150 36L186 -8L206 -6L240 38Q196 48 150 36Z', '#5b4a42') + f('M186 -8L206 -6L200 10L192 4Z', FIRE), [[92, 34], [98, 38], [104, 42]].map(([a, b], i) => `<ellipse cx="186" cy="118" rx="${a}" ry="${b}" fill="none" stroke="#7a6a4c" stroke-width="${i === 1 ? 6 : 1.6}" opacity=".7"/>`).join(''), [0, 0.6, 1.2, 1.8, 2.4, 3, 3.6, 4.2, 4.8, 5.4].map((a) => tent(186 + Math.cos(a) * 98, 122 + Math.sin(a) * 38, 0.4)).join(''), at(312, 160, 1, `<circle r="20" fill="none" stroke="#7a6a4c" stroke-width="1.5"/>` + f('M0 -26L4 0L0 26L-4 0Z', '#7a6a4c') + serif('N', 0, -29, 10, '#5b4a42'))) },
      { half: 1, cap: 'Somebody coughed. It was the first untidy thing that he\'d heard all day. Ten thousand people turned and looked at a small man called Pym.', draw: () => half(steppe(h2, H, 15), [20, 48, 124, 152].map((x) => soldier(x, 176, 1.35, { flip: x > 80 })).join(''), soldier(86, 182, 1.5, { skin: '#e6bd9c', arm: [5, -44] }), rain(h2, H, 20, '#e4eaea', 9)) }] },
    { id: '28-bun', at: 27400, title: 'In step', page: [
      { cap: 'It was the biggest army on the map, and there wasn\'t a button missing. He tried it from the north. It had moved four miles. He tried it at night. They\'d put a lamp out for him, so he shouldn\'t trip on the ropes.', draw: () => wide(steppe(W, H, 21, ['#1f262e', '#313b44', '#4b565c']), box(0, 0, W, H, '#10161e', 0.42), rows(W, 104, 176, 7, 1), at(214, 196, 1.4, l('M0 0V-40M0 -40H10', MUD[1], 3) + f('M5 -36H16V-22H5Z', '#ffd798') + l('M5 -36H16V-22H5ZM10.500 -36V-40', TIN[2], 1.6)), glow(230, 156, 44, '#ffc77e', 0.26), king(160, 196, 1.5, { arm: [16, -40] })) },
      { half: 1, cap: 'He marched along with them for a week, to see if he could find the end of it. You can\'t fight people that you\'ve had porridge with. You can, but it feels different.', draw: () => half(steppe(h2, H, 22), pot(48, 184, 1.4), soldier(112, 186, 1.6, { sit: 1, flip: 1, arm: [14, -26] }), king(146, 190, 1.4, { flip: 1, arm: [10, -28] }), rain(h2, H, 14, '#e4eaea', 9)) },
      { half: 1, say: 'What happens when you get there?', who: 'Bram', draw: () => half(steppe(h2, H, 23), bust(11, 'think', 8, 30, 156), rain(h2, H, 18, '#e4eaea', 10)) },
      { half: 1, say: 'Where?', who: 'Private Pym', draw: () => half(steppe(h2, H, 24), face({ skin: 0, hair: 'none', tint: 'brown', soft: 1, thin: 1, eyes: 'wide', head: ['helm', TIN, DRAB], chest: ['coat', DRAB, TENT] }, 8, 32, 156), rain(h2, H, 18, '#e4eaea', 11)) }] },
    { id: '28-order', at: 27600, title: 'Standing orders', page: [
      { half: 1, cap: 'She had it in a tin, under her pillow. It had been folded and unfolded until it was mostly folds.', draw: () => half(tentin(h2, H, 31), box(-4, 152, 180, 52, MUD[1]), at(86, 150, 1.3, f('M-46 0V-30H46V0Z', TIN[1]) + f('M22 0V-30H46V0Z', TIN[2]) + f('M-46 -30L-34 -58H58L46 -30Z', TIN[0]) + l('M-46 -30H46', TIN[2], 2) + f('M-26 -30L-22 -40L24 -42L28 -30Z', '#efe6cc') + l('M-8 -31V-41M10 -31V-41', '#a99c7c', 1))) },
      { cap: 'It said to hold the road to the mountain. It said not to let anyone by. And there was another line at the bottom, that had been written harder than the rest.', draw: () => wide(tentin(W, H, 32), sheet(180, 102, 250, 150, [], { r: -2 }), at(180, 102, 1, l('M-62 -74V74M0 -74V74M62 -74V74M-124 -24H124M-124 26H124', '#c9bc98', 1.6) + serif('Hold the road to the mountain.', 0, -44, 15, INK, ' font-style="italic"') + serif('Let no one pass.', 0, -14, 15, INK, ' font-style="italic"') + serif('Let nobody finish it.', 0, 24, 21, '#111', ' font-style="italic" font-weight="700"') + l('M-94 32Q0 38 96 30', '#111', 2) + f('M60 62L56 46L66 54L74 42L82 54L92 46L88 62Z', '#7c2f2a'), ' rotate(-2)')) },
      { half: 1, say: 'It\'s from the High Queen. The last one. She was going to send somebody to say that we could stop.', who: 'General Valda', draw: () => half(tentin(h2, H, 33), face({ ...VALDA, brow: undefined }, 8, 32, 156)) },
      { half: 1, cap: 'He\'d gone very still. He got the board out, and the box with all the moves in it. He laid them down on the blanket, a white one, a black one, a white one.', draw: () => half(tentin(h2, H, 34), box(-4, 60, 180, 144, DRAB[0]), l('M-4 84H176M-4 178H176', DRAB[1], 3), [[36, 92, -8], [84, 86, 4], [134, 94, -3], [44, 132, 6], [92, 134, -5], [138, 138, 7], [70, 172, -4], [122, 174, 3]].map(([x, y, r], i) => at(x, y, 1, f('M-20 -13H20V13H-20Z', i % 2 ? '#cfc4a4' : '#f3ecd8') + (i % 2 ? serif('?', 0, 6, 15, '#6b5d4b') : l('M-13 -2q4 -8 8 0t8 0t8 -2M-10 6H11', INK, 1.5)), ` rotate(${r})`)).join('')) },
      { half: 1, say: 'The white ones. She\'s dotted her i\'s like that on every one of them. It\'s the same hand.', who: 'Bram', draw: () => half(tentin(h2, H, 35), bust(11, 'wow', 8, 30, 156)) }] },
    { id: '28-player', at: 27800, title: 'One of the chairs', page: [
      { cap: 'So that was one of them. He\'d thought of them as two hats, and two shadows. But it had been her. She\'d sat down in one of the chairs and played white, for the whole country, and one night she had stood up. And she\'d sent an army to see that nobody sat down again.', draw: () => wide(box(0, 0, W, H, '#1b1f26'), glow(180, 104, 96, '#d9c08c', 0.13), at(108, 184, 1.7, f('M-16 0V-32H-18V-78Q0 -96 18 -78V-32H16V0H11V-28H-11V0Z', '#3b3f49') + f('M-13 -36V-74Q0 -86 13 -74V-36Z', '#596070') + f('M-8 -90L-11 -104L-3 -98L0 -108L3 -98L11 -104L8 -90Z', '#d9b45c')), at(252, 184, 1.7, f('M-16 0V-32H-18V-78Q0 -96 18 -78V-32H16V0H11V-28H-11V0Z', '#2a2d35') + f('M-13 -36V-74Q0 -86 13 -74V-36Z', '#353943')), at(180, 178, 1, box(-36, -40, 72, 6, '#8a6a4c') + box(-4, -34, 8, 36, '#5b4330') + [[-26, 1], [-14, 1], [-3, 0], [10, 1], [22, 0], [30, 0]].map(([x, c]) => at(x, -40, 0.9, f('M-5 0H5L2 -9H-2Z', c ? '#f3ecd8' : '#0d0f13') + dot(0, -12, 4, c ? '#f3ecd8' : '#0d0f13'))).join('')), serif('?', 252, 74, 34, '#7a808c')) },
      { half: 1, say: 'Then she wasn\'t protecting it from anybody. We weren\'t keeping something in. We were keeping you out.', who: 'General Valda', draw: () => half(tentin(h2, H, 42), face({ ...VALDA, eyes: 'wide', brow: undefined }, 8, 32, 156)) },
      { half: 1, cap: 'She read it again. She\'d read it every night since she was nineteen. She said she\'d always thought that it sounded like a brave person. It didn\'t now. It sounded like somebody who\'d been up all night.', draw: () => half(tentin(h2, H, 43), man(86, 186, 2.4, { sit: 1, skin: '#c79068', c: DRAB, hair: '#8c8b88', legs: MUD[1], arm: [16, -36], hold: f('M-3 -12H16V8H-3Z', '#efe6cc') + l('M1 -7H12M1 -2H12M1 3H9', '#8c7a56', 1) })) },
      { half: 1, say: 'It was an order, though. I\'m sorry. I\'ve got to stop you. I\'ll do it properly.', who: 'General Valda', draw: () => half(tentin(h2, H, 44), face(VALDA, 8, 32, 156, 1)) }] },
    { id: '28-stop', at: 28000, title: 'Halt', page: [
      { half: 1, cap: 'She did it properly. It took him all that he had. When it was over there were ten thousand of them standing in the rain, in lines, and it was six o\'clock, and nobody knew what to do with their feet.', draw: () => half(steppe(h2, H, 51), [[30, 150, 0.8], [58, 150, 0.8], [86, 150, 0.8], [114, 150, 0.8], [142, 150, 0.8], [44, 182, 1.25], [86, 182, 1.25], [128, 182, 1.25]].map(([x, y, s], i) => soldier(x, y, s, { skin: ['#d9a882', '#84543a', '#c79068', '#e6bd9c'][i % 4] })).join(''), rain(h2, H, 30, '#e4eaea', 12)) },
      { half: 1, say: 'There\'s a form of words. My mother taught me it. I\'ve got my half. I never thought I\'d hear the other one.', who: 'General Valda', draw: () => half(steppe(h2, H, 52), face({ ...VALDA, brow: undefined }, 8, 32, 156), rain(h2, H, 20, '#e4eaea', 13)) },
      { cap: 'So she wrote the other half down for him, on the back of a menu. He stood up straight. He\'d taken his hat off. He read it out slowly, so that they could hear it at the back.', draw: () => wide(steppe(W, H, 53), [214, 238, 262, 286, 310, 334].map((x, i) => soldier(x, 164 + (i % 2) * 4, 0.95, { flip: 1 })).join(''), king(108, 188, 2, { arm: [18, -30] }), at(146, 124, 1, f('M-9 -13H11V13H-9Z', '#f3ecd8') + l('M-5 -7H7M-5 -2H7M-5 3H4', '#8c7a56', 1)), man(182, 188, 2, { flip: 1, skin: '#c79068', c: DRAB, hair: '#8c8b88', legs: MUD[1], arm: [12, -48] }), rain(W, H, 24, '#e4eaea', 14)) },
      { half: 1, say: 'General Oster. I relieve you.', who: 'Bram', draw: () => half(steppe(h2, H, 54, ['#8f9ba2', '#b4bcbb', '#dbd9c8']), bust(11, 'idle', 8, 30, 156)) },
      { half: 1, say: 'I stand relieved.', who: 'Valda', draw: () => half(steppe(h2, H, 55, ['#8f9ba2', '#b4bcbb', '#dbd9c8']), face({ ...VALDA, brow: undefined, eyes: 'closed' }, 8, 32, 156)) },
      { cap: 'Then she sat down on the grass. There was a very long pause. And then, a bit at a time, and not at all together, everybody else did.', draw: () => wide(steppe(W, H, 56, ['#8f9ba2', '#b4bcbb', '#e2dcc2']), Array.from({ length: 26 }, (_, i) => { const R = rng(i * 31 + 7), q0 = R() + R(), x = 14 + i * 13.4, y = 134 + R() * 34; return [y, soldier(x, y, 0.62 + (y - 130) / 60, { sit: R() > 0.22 ? 1 : 0, flip: R() > 0.5, skin: ['#d9a882', '#84543a', '#c79068', '#e6bd9c'][i % 4] })]; }).sort((a, b) => a[0] - b[0]).map((q) => q[1]).join(''), man(180, 192, 1.7, { sit: 1, skin: '#c79068', c: DRAB, hair: '#8c8b88', legs: MUD[1] })) },
      { move: 1, say: 'It\'s one of hers, then. White\'s pawn takes back. She\'s got it standing right in the middle, telling everyone where they can\'t go. That\'s us, isn\'t it? I hope that somebody lets him sit down after.', who: 'Valda', draw: () => wide(tentin(W, H, 57), face({ ...VALDA, brow: undefined }, 6, 26, 142), sheet(262, 104, 170, 112, [], { r: -3 }), at(262, 104, 1, serif('14. fxe5', 0, 8, 37, INK, ' font-weight="700" font-style="italic"') + l([-60, -48, -36, -24, -12, 0, 12, 24, 36, 48, 60].map((x) => `M${x} 44V28`).join(''), TIN[1], 1.6) + [-60, -48, -36, -24, -12, 0, 12, 24, 36, 48, 60].map((x) => f(`M${x} 22l2.400 6h-4.800Z`, TIN[2])).join(''), ' rotate(-3)')) }] },
  ];
};

const WORLDS = lights('camp', [['#8d8b78', '#5e5d50'], ['#363b40', '#1f2328']], [
  ['drizzle', false, [80, 50, 12, '#dfe3df'], ['#737f87', '#8f999c', '#b0b4ae'], ['#7f867f', '#687068'], ['#97977f', '#7a7c6a', '#5d6154', '#42473f']],
  ['sixoclock', false, [290, 110, 17, '#f3d6b0'], ['#6b707c', '#a0928e', '#cfb394'], ['#827a72', '#6a645e'], ['#a4947a', '#857862', '#645b4c', '#48423a']],
  ['fires', true, [200, 50, 9, '#dfe0d4'], ['#171c22', '#28313a', '#414b50'], ['#2c343a', '#20272c'], ['#5a5d50', '#444840', '#303530', '#1f2422']],
  ['downpour', false, [160, 40, 10, '#c9d0d2'], ['#4d5861', '#68747b', '#879092'], ['#5d686c', '#4b5559'], ['#76796a', '#5f6358', '#484d47', '#333834']],
  ['halt', false, [110, 46, 15, '#fff3d6'], ['#8fa0a8', '#b8c0bc', '#e4dcc0'], ['#a3a894', '#86907c'], ['#b3ab82', '#93906d', '#6f7056', '#505441']],
]);
const tentp = `<path d="M-19 0L-10 -23H7L18 0Z" fill="#d6cdb4"/><path d="M7 -23L18 0H-1Z" fill="#aba287"/><path d="M3 0L7 -17L12 0Z" fill="#4c4a40"/><path d="M-10 -23V-27M7 -23V-27M-19 0L-24 2M18 0L23 2" stroke="#4b4136" stroke-width="1.300"/>`;
const potp = `<path d="M-14 1L-8 -32M14 1L8 -32M-11 -30H11M0 -30V-21" stroke="#4b4136" stroke-width="2"/><path d="M-10 -21H10Q11 -8 5 -7H-5Q-11 -8 -10 -21Z" fill="#4c5453"/><path d="M-6 1Q-9 -3 -4 -5Q0 -11 3 -5Q9 -4 6 1Z" fill="#ff9d4d"/>`;
const pikes = `<path d="M-9 0L2 -46M0 0V-50M9 0L-2 -46" stroke="#6b5d4b" stroke-width="2"/><path d="M2 -46l3 -8l1 9ZM0 -50l-2 -9l4 0ZM-2 -46l-3 -8l-1 9Z" fill="#b5bbb9"/><path d="M-4 -26H4" stroke="#a5532f" stroke-width="2.600"/>`;
const grass28 = `<path d="M-8 0Q-10 -12 -15 -18M-4 0Q-4 -16 -7 -26M0 0Q1 -16 1 -29M4 0Q6 -14 10 -23M8 0Q11 -9 17 -13" stroke="#a5a48c" stroke-width="1.900" fill="none" stroke-linecap="round"/>`;
const peg = `<path d="M-3 0L-4 -14H4L2 0Z" fill="#a98a5c"/><path d="M-4 -14H7V-10H-4Z" fill="#6b5d4b"/><path d="M4 -10Q14 -8 22 -1" stroke="#d6cdb4" stroke-width="1.400" fill="none"/>`;
const wagon = `<path d="M-22 -10H20V-16H-22Z" fill="#6b5d4b"/><path d="M-21 -16Q-22 -36 0 -37Q20 -36 19 -16Z" fill="#d6cdb4"/><path d="M4 -37Q20 -35 19 -16H8Q11 -28 4 -37Z" fill="#aba287"/><circle cx="-13" cy="-6" r="6.500" fill="none" stroke="#4b4136" stroke-width="2.200"/><circle cx="11" cy="-6" r="6.500" fill="none" stroke="#4b4136" stroke-width="2.200"/><path d="M-13 -12V0M-19 -6H-7M11 -12V0M5 -6H17" stroke="#4b4136" stroke-width="1.200"/>`;
const PROPS = [[prop(12, grass28, 1), 17, 30, 12], [prop(19, tentp), 24, 28, 8], [prop(12, potp), 14, 33, 4], [prop(9, pikes), 10, 60, 4], [prop(5, peg), 14, 15, 3], [prop(20, wagon), 24, 38, 3]];
const HORIZON = 'M-10 230V148Q60 142 130 147Q230 152 300 145Q360 141 410 147V240H-10Z';
const beyond = (a, b) => `<path d="M-10 166Q120 156 250 162T410 158V204H-10Z" fill="${b}" opacity=".55"/><path d="M268 148Q300 116 312 100L326 101Q344 124 370 148Z" fill="${b}" opacity=".9"/><path d="M312 100L326 101L321 107L316 104Z" fill="#ff9d4d" opacity=".8"/><path d="M319 99Q312 84 324 72T320 44" stroke="${a}" stroke-width="8" fill="none" opacity=".35" stroke-linecap="round"/>${[...Array(18)].map((_, i) => `<path d="M${14 + i * 14} 157l3 -5l3 5Z" fill="#d6cdb4" opacity=".5"/>`).join('')}`;
const PLACES = places(`
Not on the Map | It was. It's moved.
Flat Grass | It's all bent the one way.
One Peg | She's come back for it.
Struck at Six | You can set your clock by them. People do.
Four Miles | It's the same four miles as in October.
Pitched at Noon | You're in the bakery again.
Bun Street | It's here on Mondays.
All the Buttons | They're counted at night, and they're kissed goodnight.
Boots, Ten Thousand Pair | It makes one noise.
Is That My Relief? | It's a goat, General.
Valda's Bucket | It's in the right place.
Born on a Tuesday | It was between the pots and the band.
The Worn Way | It's up to your knees. It was up to her grandmother's ankles.
The School | They do geography. It's always different.
Pym's Cough | He's sorry. He's very sorry. He's going to do it again.
Tent 6,114 | It's third on the left. It's always third on the left.
Third Watch | It's just you, and the rain, and a duck.
Rain on Canvas | You get so that you can't sleep without it.
The Band | They know the one march. They know it very well.
A Lamp, Left Out | It's so that you don't trip on the ropes, when you attack.
Breakfast, in Lines | It's porridge. It's level.
Which Way Is the Front? | It's all front.
Wedding, Marching | They had to throw the rice quite hard.
The Cook's Garden | It's on a cart. It's mostly parsley.
Eleven Generals | They've all got the same chin.
Lost Property | There's one glove. They've been carrying it since her grandmother.
A Straight Line | She'd like it straighter.
Where Are You Going? | He'd never been asked.
The Tin | It's had biscuits in it, and gunpowder, and that.
Mostly Folds | Don't breathe on it.
Written Harder | You can feel it, from the back.
The Dots on the I's | They're like little hooks.
A White One | And a black one, and a white one.
The Same Hand | It was her. It was her all along.
She Stood Up | You'd think that somebody would've asked her why.
Keeping You Out | They'd just never met you.
Read Every Night | It had always sounded brave.
Properly | She even sent a map.
What to Do With Your Feet | You could try crossing them.
A Form of Words | She's had her half ready since she was nineteen.
On the Back of a Menu | It was mutton.
Relieved | You could hear it go down the line, like a wind.
The First One to Sit | She's still got her hat on.
Everyone Else | It wasn't together. Nobody minded.
Grass Stains | There were ten thousand. They were rather proud of them.
Six O'Clock, Again | Nobody got up.
A Crooked Tent | Somebody did it on purpose. They've had visitors.
The Mountain | It's still there. It's still lit.
Somebody Planted Beans | You'd have to be stopping for a while, wouldn't you?
The Camp | It's going to need a name, if it's staying.`);

const trooper = f('M-15 -30L-14 -78Q0 -86 14 -78L16 -30Q0 -25 -15 -30Z', DRAB[0]) + f('M4 -83Q11 -81 14 -78L16 -30Q11 -28 6 -27Z', DRAB[1]) + l('M-14 -48H15M-12 -78L12 -48', TENT[1], 3) + f('M-22 -76H-13V-44H-22Z', MUD[0]) + f('M-23 -84H-12V-76H-23Z', TENT[0]) + dot(2, -95, 11, '#d9a882') + dot(8, -96, 1.4, K) + l('M5 -89H11', K, 1.5) + f('M-11 -98Q-11 -112 3 -112Q16 -112 15 -98L19 -95H-14Z', TIN[1]) + f('M6 -112Q16 -110 15 -98L19 -95H9Q12 -104 6 -112Z', TIN[2]) + l('M32 -4V-150', MUD[1], 3.2) + f('M32 -168L37 -148H27Z', TIN[0]) + l('M-8 -72L30 -58', DRAB[0], 8) + l('M12 -72L31 -84', DRAB[1], 7) + dot(31, -58, 4, '#d9a882') + dot(32, -84, 4, '#d9a882');
const WAR = {
  army: {
    foot: { gait: 'march', body: trooper, legs: [[-6, -32, 32, 9, MUD[1]], [8, -32, 32, 9, '#362e26']] },
    flag: (s) => l('M0 0V-150', MUD[1], 3.4) + f(`M0 -150Q24 ${-157 - s * 4} 52 ${-149 + s * 3}V${-103 + s * 3}Q24 ${-111 - s * 3} 0 -104Z`, '#c9c6b4') + l([6, 11, 16, 21, 26, 31, 36, 41, 46].map((x) => `M${x} ${-110 - s}V${-126 - s}M${x} ${-131 - s}V${-145 - s}`).join(''), INK, 1.4), dust: '#8c8370' },
  stone: ({ pawn, part, drum, ring, box, M, spear, piece }) => [pawn(), part(0.165, M(0, 0.98, 0), 1, 0, Math.PI * 2, 0, 1.6), drum(0.2, 0.225, 0.03, M(0, 0.97, 0), 1), box(0.03, 0.08, 0.05, M(0.17, 0.97, 0), 1), box(0.16, 0.3, 0.26, M(-0.26, 0.64, 0, 0, 0, 0.06), 2), drum(0.065, 0.065, 0.32, M(-0.26, 0.84, 0, Math.PI / 2, 0, 0), 1), ring(0.21, 0.02, M(0, 0.6, 0, 0.7, 0, 0), 1), ring(0.185, 0.022, M(0, 0.44, 0, Math.PI / 2, 0, 0), 1), ...spear(0.12, 0.33, 1.95, 0), ...spear(0.32, 0.12, 1.5, 0.42)],
  mat: [[0.052, 0.054, 0.046], [0.2, 0.205, 0.175], [1, 0.6, 0.3], [0.062, 0.068, 0.07], 0.6], best: 'rpr',
  lines: ['How many? Well, sir, how many have you got? It\'s more.', 'They\'re doing up their boots. All of them. You can feel it in the ground.', 'I counted the first row. I\'d like to go home now.', 'We crept up on the camp at dawn, and it left at six.', 'They\'ve stopped for lunch. Nobody\'s got a crumb on him.', 'We found one that was out of step. He\'s crying. So are they.', 'Their ropes are all the same length. I measured. I don\'t know why I measured.', 'It\'s been raining since we got here. They\'re wearing it like a uniform.', 'We held the hill. They marched round it. We\'re still holding it, sir, if anybody wants it.', 'They asked which of us was the relief. They looked so hopeful.', 'One of them coughed. We had them. And then they lent him a hanky.', 'We\'ve broken the line. There\'s another line. It\'s lines, sir, all the way down.', 'Venn has joined in with the marching. He says that he can\'t help it.', 'They\'ve sent our wounded back. They\'ve polished them.', 'The general\'s on that horse in the rain. She hasn\'t blinked since Thursday.', 'We captured a bakery. It wants to be back by noon.', 'Their drummer has a cold. The whole left side\'s gone jazzy.', 'It\'s the big tent, sir. They\'ve swept the grass in front of it.', 'They\'re not going to run. I don\'t think that anybody\'s shown them how.', 'She\'s the last one standing. She\'s asked if we\'d mind very much doing this properly.'],
};
const AIR = { n: 70, tones: ['#dfe6e8', '#b9c4c9'], born(p, w, h, first, rnd) { p.x = rnd(0, 1.15) * w; p.y = first ? rnd(0, 1) * h : -20; p.v = rnd(560, 820); p.t2 = rnd(12, 26); p.w = w; p.h = h; p.floor = rnd(0.45, 1) * h; p.hit = 0; }, move(p, dt, wind, u) { if (p.hit) { p.hit += dt; if (p.hit > 0.22) { p.hit = 0; p.y = -20; p.x = Math.random() * 1.15 * p.w; p.floor = (0.45 + Math.random() * 0.55) * p.h; } return; } p.x -= p.v * 0.12 * u * dt; p.y += p.v * u * dt; if (p.y > p.floor) { p.y = p.floor; p.hit = 0.001; } }, draw(g, p, u) { if (p.hit) { const q = p.hit / 0.22; g.globalAlpha = 0.5 * (1 - q); g.lineWidth = u; g.beginPath(); g.moveTo(p.x - 3 * u - q * 5 * u, p.y - q * 5 * u); g.lineTo(p.x, p.y); g.lineTo(p.x + 3 * u + q * 5 * u, p.y - q * 5 * u); g.stroke(); return; } g.globalAlpha = 0.3; g.lineWidth = 1.1 * u; g.beginPath(); g.moveTo(p.x, p.y); g.lineTo(p.x + p.t2 * 0.12 * u, p.y - p.t2 * u); g.stroke(); } }; // cold rain, straight down, by numbers
const call = (tone, k) => { for (let i = 0; i < 6; i++) { tone({ freq: 95, dur: 0.12, noise: true, gain: 0.05, delay: i * 0.56 }); tone({ freq: 240, dur: 0.07, noise: true, gain: 0.02, delay: i * 0.56 + 0.03 }); } if (k > 0.4) [0, 0.28, 0.56, 1.12, 1.4, 1.68, 1.82, 1.96].forEach((d) => tone({ freq: 1500, dur: 0.05, noise: true, gain: 0.007, delay: d })); if (k > 0.7) { tone({ freq: 340, dur: 0.12, noise: true, gain: 0.03, delay: 3.7, slide: 0.7 }); tone({ freq: 280, dur: 0.1, noise: true, gain: 0.022, delay: 3.9, slide: 0.7 }); } }; // ten thousand boots, making one noise; and then Pym
const LAND = { name: 'Ostermarch', queen: 'Queen Valda Oster, the General', worlds: WORLDS, places: PLACES, seat: thecamp, seatW: 112, home: 'The Camp', kind: 'camp', props: PROPS, horizon: HORIZON, beyond, war: WAR, air: AIR, call };

return { LAND, STORY: OSTERMARCH };
})();

export const LAND29 = (() => {
// The twenty-ninth land: Dunmere, where nobody decides anything if there's a pair of dice in the house. King Pascoe, who has lost it four times and won it five.

const STRAW = ['#dcbf74', '#b99a53', '#8a703a', '#5c4a28'], SALT = ['#f4ece4', '#e3cfc6', '#c2a5a2'], HEAT = ['#d9875a', '#e9b27b', '#f4d9a6'], WINE = ['#8c2f3a', '#642029', '#3f141c'], BAIZE = ['#2f6b52', '#225240', '#17392d'], BRASS = ['#d9b05a', '#a57c34', '#6b4d1f'], BONE = ['#f7f1e2', '#d9cdb2'], INK = '#241a1c';
const PASCOE = { skin: 3, hair: 'short', tint: 'black', beard: 'goatee', brow: 'sly', head: ['tricorn', WINE, BRASS], chest: ['doublet', WINE, BRASS] };
const DEAL = { skin: 4, hair: 'updo', tint: 'black', soft: 1, chest: ['tunic', BAIZE, BRASS] };
const COLL = { skin: 1, hair: 'short', tint: 'red', young: 1, chest: ['doublet', ['#d9cdb2', '#a89a7d'], WINE] };

const PIPS = { 1: [[0, 0]], 2: [[-1, -1], [1, 1]], 3: [[-1, -1], [0, 0], [1, 1]], 4: [[-1, -1], [1, 1], [-1, 1], [1, -1]], 5: [[-1, -1], [1, 1], [-1, 1], [1, -1], [0, 0]], 6: [[-1, -1], [1, 1], [-1, 1], [1, -1], [-1, 0], [1, 0]] };
/** A die, seen from a little above and to one side. */
const die = (x, y, s, n, r = 0, c = BONE) => at(x, y, s, f('M-10 -10H8V10H-10Z', c[0]) + f('M8 -10L15 -15V4L8 10Z', c[1]) + f('M-10 -10L-3 -15H15L8 -10Z', '#fff') + PIPS[n].map(([a, b]) => dot(-1 + a * 5.4, b * 5.6, 1.9, INK)).join('') + dot(11.5, -6, 1.2, INK) + dot(11.5, 0, 1.2, INK) + `<ellipse cx="2.500" cy="-12.500" rx="2.200" ry="1" fill="${INK}"/>`, r ? ` rotate(${r})` : '');
const dry = (w, h, seed = 3, sky = HEAT) => { const R = rng(seed + 40); R(); const y = h * 0.6; return bands(w, h, sky, seed) + f(`M-4 ${y - 8}Q${w * 0.2} ${y - 16} ${w * 0.4} ${y - 8}T${w + 4} ${y - 10}V${h + 4}H-4Z`, STRAW[2]) + f(`M-4 ${y}H${w + 4}V${h * 0.75}H-4Z`, SALT[1]) + f(`M-4 ${y + 3}Q${w * 0.3} ${y + 9} ${w * 0.6} ${y + 5}T${w + 4} ${y + 8}V${h * 0.72}H-4Z`, SALT[0]) + l(Array.from({ length: Math.round(w / 22) }, () => `M${(R() * w).toFixed(0)} ${(y + 6 + R() * h * 0.1).toFixed(0)}l${(8 + R() * 9).toFixed(0)} ${(R() * 5 - 2).toFixed(0)}l${(5 + R() * 8).toFixed(0)} ${(R() * 6 - 3).toFixed(0)}`).join(''), SALT[2], 1) + f(`M-4 ${h * 0.75}Q${w * 0.3} ${h * 0.7} ${w * 0.6} ${h * 0.75}T${w + 4} ${h * 0.73}V${h + 4}H-4Z`, STRAW[1]) + scatter(0, h * 0.77, w, h * 0.22, Math.round(w / 6), seed, () => l('M-4 3l-4 -11M-1 3l-1 -14M2 3l4 -12', STRAW[0], 1.5), { turn: 10 }); };
const hall = (w, h, seed = 4) => { let o = box(0, 0, w, h, WINE[1]); for (let x = 0; x < w; x += 24) o += box(x, 0, 12, h, WINE[0], 0.5); return o + box(0, h * 0.68, w, h * 0.34, '#4a2c22') + box(0, h * 0.66, w, 5, BRASS[1]) + scatter(12, 18, w - 24, h * 0.42, Math.round(w / 34), seed, () => f('M0 -5L4 0L0 5L-4 0Z', BRASS[1], 0.6), { turn: 0 }) + glow(w * 0.5, 0, h * 0.8, '#ffd58a', 0.13); };
const baize = (w, h, seed = 2) => box(0, 0, w, h, BAIZE[1]) + scatter(0, 0, w, h, Math.round((w * h) / 900), seed, () => l('M-2 0h4', BAIZE[0], 1), { turn: 180 }) + l(`M10 10H${w - 10}V${h - 10}H10Z`, BRASS[1], 1.6, 0.7);
const wheel = (r) => { let o = dot(0, 0, r, WINE[2]) + dot(0, 0, r * 0.94, BRASS[1]) + dot(0, 0, r * 0.88, INK); const n = 18; for (let i = 0; i < n; i++) { const a = (i / n) * 6.283, b = ((i + 1) / n) * 6.283, R = r * 0.86, q = r * 0.52; o += f(`M${(Math.cos(a) * R).toFixed(1)} ${(Math.sin(a) * R).toFixed(1)}A${R.toFixed(1)} ${R.toFixed(1)} 0 0 1 ${(Math.cos(b) * R).toFixed(1)} ${(Math.sin(b) * R).toFixed(1)}L${(Math.cos(b) * q).toFixed(1)} ${(Math.sin(b) * q).toFixed(1)}A${q.toFixed(1)} ${q.toFixed(1)} 0 0 0 ${(Math.cos(a) * q).toFixed(1)} ${(Math.sin(a) * q).toFixed(1)}Z`, i === 4 ? BAIZE[0] : i % 2 ? WINE[0] : '#2b2226'); } return o + dot(0, 0, r * 0.5, '#5b3a24') + dot(0, 0, r * 0.42, '#7a4f30') + l(`M${-r * 0.36} 0H${r * 0.36}M0 ${-r * 0.36}V${r * 0.36}`, BRASS[0], r * 0.05) + dot(0, 0, r * 0.12, BRASS[0]) + dot(r * 0.62, r * 0.3, r * 0.06, '#fff'); };
const card = (x, y, r, t, red, s = 1) => at(x, y, s, f('M-13 -19Q-13 -21 -11 -21H11Q13 -21 13 -19V19Q13 21 11 21H-11Q-13 21 -13 19Z', t ? BONE[0] : WINE[0]) + (t ? serif(t, 0, 7, 20, red ? '#a3323a' : INK, ' font-weight="700"') + dot(-8, -15, 1.6, red ? '#a3323a' : INK) + dot(8, 15, 1.6, red ? '#a3323a' : INK) : l('M-9 -17H9V17H-9ZM-9 -17L9 17M9 -17L-9 17', BRASS[0], 1.2)), ` rotate(${r})`);
const boxhead = (n) => f('M-11 -58H8V-37H-11Z', BONE[0]) + f('M8 -58L14 -62V-42L8 -37Z', BONE[1]) + f('M-11 -58L-5 -62H14L8 -58Z', '#fff') + PIPS[n].map(([a, b]) => dot(-1.5 + a * 5.6, -47.5 + b * 6, 1.8, INK)).join('');
const roller = (x, y, s, n, o = {}) => man(x, y, s, { skin: '#a97350', c: WINE, legs: '#3b2b22', hair: null, hat: boxhead(n), ...o });

/** The House. It always wins, and then it generally gets lost again. k = 0 … 1. */
function thehouse(k = 1, lit = false) {
  const g = lit ? '#ffdc8e' : '#3a1c20'; let o = '<ellipse cx="0" cy="6" rx="108" ry="7" fill="#5c4a28" opacity=".45"/>';
  const tower = (x, h, n, w = 20) => box(x - w / 2, 3 - h, w, h, BONE[0]) + box(x + w * 0.18, 3 - h, w * 0.32, h, BONE[1]) + f(`M${x - w / 2} ${3 - h}L${x - w / 2 + 5} ${-3 - h}H${x + w / 2 + 5}L${x + w / 2} ${3 - h}Z`, '#fff') + f(`M${x + w / 2} ${3 - h}l5 -6V-2L${x + w / 2} 3Z`, '#c2b493') + Array.from({ length: Math.floor((h - 4) / w) }, (_, j) => PIPS[((n + j * 2) % 6) + 1].map(([a, b]) => dot(x - 1 + a * w * 0.26, 3 - h + w * 0.52 + j * w + b * w * 0.27, w * 0.085, lit && (a + b) % 2 === 0 ? '#e58a2c' : INK)).join('')).join('');
  if (k > 0.55) o += tower(-88, 46, 2, 22) + tower(86, 68, 4, 22);
  if (k > 0.25) o += tower(-60, 74, 5, 24) + tower(58, 50, 1, 24);
  if (k > 0.8) o += [[-92, -62], [86, -84], [-58, -90]].map(([x, y]) => l(`M${x} ${y + 12}V${y - 6}`, BRASS[2], 1.8) + f(`M${x} ${y - 6}l13 4l-13 5Z`, WINE[0])).join('');
  o += box(-38, -42, 76, 45, WINE[0]) + box(14, -42, 24, 45, WINE[1]) + f('M-44 -42Q-40 -66 0 -72Q40 -66 44 -42Z', WINE[1]) + f('M12 -71Q40 -64 44 -42H22Q24 -60 12 -71Z', WINE[2]) + box(-46, -44, 92, 5, BRASS[0]) + l('M-32 -44Q-28 -60 -12 -67M0 -44V-71M32 -44Q28 -60 12 -67', BRASS[1], 1.4);
  o += [-30, -22, 22, 30].map((x) => box(x - 2, -38, 4, 41, BRASS[0]) + box(x + 0.7, -38, 1.3, 41, BRASS[2])).join('') + f('M-14 3V-20Q0 -36 14 -20V3Z', INK) + f('M-11 3V-19Q0 -31 11 -19V3Z', g) + l('M0 3V-27', INK, 1.6);
  if (k > 0.25) o += l('M0 -72V-80', BRASS[1], 3) + at(-1, -92, 1.05, die(0, 0, 1, 6));
  if (k > 0.55) o += Array.from({ length: 9 }, (_, i) => dot(-40 + i * 10, -41.5, 1.7, lit ? '#fff3c4' : BRASS[2])).join('') + f('M-20 3L-28 11H28L20 3Z', WINE[2]) + l('M-24 7H24', BRASS[1], 1.2);
  if (k > 0.8) o += [-1, 1].map((q) => l(`M${q * 41} 4V-16`, BRASS[1], 2) + dot(q * 41, -19, 4, lit ? '#ffe7a8' : BONE[0]) + dot(q * 41, -19, 8, '#ffd98a', lit ? 0.3 : 0.1)).join('');
  return at(0, 0, 0.96, o);
}

const DUNMERE = (panel) => {
  const W = 360, H = 200, h2 = 172, wide = (...p) => panel(W, ...p), half = (...p) => panel(h2, ...p);
  return [
    { id: '29-open', at: 28001, title: 'Dunmere', opening: true, page: [
      { cap: 'The rain stopped as if somebody had shut a door on it. It was grass here, dry as toast, and lakes that weren\'t lakes. They were salt. There was a big building a long way off, wobbling, and it was all lit up, at two in the afternoon.', draw: () => wide(dry(W, H, 3), at(262, 120, 0.72, thehouse(1, true)), l('M190 122q12 -4 24 0t24 0t24 0t24 0t24 0t24 0', '#fff3dc', 2, 0.5), king(74, 190, 1.6)) },
      { half: 1, say: 'Evening! It\'s the grey horse, or it\'s the brown one. Quick, now. I\'ve got nine crowns on the grey.', who: 'King Pascoe', draw: () => half(dry(h2, H, 5), face(PASCOE, 8, 32, 156)) },
      { half: 1, cap: 'They weren\'t racing. They were asleep. It was to be the first one who swished.', draw: () => half(dry(h2, H, 6), [[50, '#8f8f90', '#66676b'], [124, '#7a5637', '#523a26']].map(([x, a, b], i) => at(x, 180, 1.15, f('M-26 0L-25 -30Q-28 -46 -10 -46H14L22 -62Q28 -70 36 -64L44 -48L38 -42L30 -47Q28 -34 22 -28L23 0H16L14 -24H-14L-18 0Z', a) + f('M-26 0L-25 -30Q-10 -24 22 -28L23 0H16L14 -24H-14L-18 0Z', b) + l('M-26 -40Q-36 -34 -34 -14', b, 5) + l('M33 -56q3 2 5 0', K, 1.5), i ? '' : ' scale(-1 1)')).join('')) },
      { cap: 'His soldiers had a box each on their heads, with spots on it. One of them shook a cup. It was a five. All of the fives got up, and picked up their swords, and looked at Bram.', draw: () => wide(dry(W, H, 7), [[214, 172, 2], [242, 168, 4], [272, 172, 1], [302, 168, 3], [330, 172, 6]].map(([x, y, n]) => roller(x, y, 1.25, n, { sit: 1, flip: 1 })).join(''), roller(178, 186, 1.55, 5, { arm: [-20, -34], hold: l('M0 0L-10 -30', '#c9ccce', 3) }), roller(140, 190, 1.55, 5, { arm: [-20, -34], hold: l('M0 0L-10 -30', '#c9ccce', 3) }), king(48, 192, 1.4), die(100, 190, 1, 5, 12)) }] },
    { id: '29-fair', at: 28200, title: 'Perfectly fair', page: [
      { half: 1, cap: 'Bram had a look at the dice. He weighed them, and he rolled them, and he floated them in a glass of water. There was nothing the matter with them at all.', draw: () => half(baize(h2, H, 11), at(86, 132, 1.7, f('M-24 -46H24L20 26H-20Z', '#cfe3de', 0.35) + f('M-22 -30H22L19 24H-19Z', '#9fc6c4', 0.6) + l('M-24 -46L-20 26H20L24 -46', '#f0f7f4', 1.8) + die(-6, -30, 0.72, 3, 14) + die(9, -28, 0.72, 6, -10))) },
      { half: 1, say: 'Of course they\'re fair. That\'s the horror of it. If I cheated, you\'d know what I was going to do.', who: 'King Pascoe', draw: () => half(hall(h2, H, 12), face(PASCOE, 8, 32, 156)) },
      { cap: 'You couldn\'t plan for them. He put his best men in the middle, and it came up ones, and forty cooks ran at the left. The next day it was threes. He\'d never seen anyone fight like it. They looked as if they\'d been given a present.', draw: () => wide(dry(W, H, 13, ['#8a4a48', '#c9785a', '#eeb77e']), roller(150, 188, 1.7, 3, { arm: [20, -46], hold: l('M0 0L14 -28', '#c9ccce', 3.4) }), roller(104, 180, 1.4, 3, { arm: [20, -44], hold: l('M0 0L14 -28', '#c9ccce', 3.4) }), roller(64, 186, 1.5, 3, { arm: [20, -46], hold: l('M0 0L14 -28', '#c9ccce', 3.4) }), [[268, 186, 1.5], [304, 180, 1.35], [336, 188, 1.5]].map(([x, y, s]) => man(x, y, s, { flip: 1, skin: '#d9a882', c: ['#4a5f7a', '#38495f'], arm: [-14, -40], arm2: [14, -42] })).join(''), scatter(20, 170, 300, 24, 22, 5, () => dot(0, 0, 2.4, STRAW[0], 0.7))) },
      { half: 1, say: 'Double or nothing?', who: 'King Pascoe', draw: () => half(hall(h2, H, 14), face(PASCOE, 8, 32, 156, 1)) },
      { half: 1, say: 'Double what?', who: 'Bram', draw: () => half(hall(h2, H, 15), bust(11, 'think', 8, 30, 156)) }] },
    { id: '29-lost', at: 28400, title: 'Four times', page: [
      { cap: 'He\'d lost the kingdom at cards when he was twenty. He\'d lost it to a duke, and he\'d lost it to a dentist, and he\'d lost it in a raffle. Once it had been a goose. It was a very lucky goose. It had been quite a good year.', draw: () => wide(baize(W, H, 21), card(64, 62, -12, 'A', 0, 1.25), card(98, 60, -3, 'K', 1, 1.25), card(132, 64, 9, 'Q', 0, 1.25), at(284, 168, 1.3, f('M-34 0Q-42 -26 -14 -30Q14 -34 26 -14Q30 -2 20 0Z', '#f7f3ea') + f('M-34 0Q-36 -10 -20 -12Q6 -14 20 0Z', '#d5cfc0') + l('M18 -20Q30 -34 24 -58Q22 -66 30 -66', '#f7f3ea', 9) + dot(30, -66, 7, '#f7f3ea') + f('M35 -69L47 -64L36 -61Z', '#e0893a') + dot(32, -68, 1.4, K) + f('M22 -72L20 -84L27 -78L31 -88L35 -78L42 -82L38 -72Z', BRASS[0]) + l('M-10 0V8M4 0V8', '#e0893a', 3)), at(150, 158, 1, f('M-30 -14H30V14H-30Z', BONE[0]) + l('M-30 -14H30V14H-30ZM12 -14V14', WINE[0], 1.6) + serif('DUNMERE', -9, 1, 7, INK, ' font-weight="700"') + serif('No. 41', -9, 10, 7.5, INK) + serif('1', 21, 5, 13, WINE[0]), ' rotate(-7)')) },
      { half: 1, say: 'And he\'s won it back five times.', who: 'The dealer', draw: () => half(hall(h2, H, 22), face(DEAL, 8, 32, 156)) },
      { half: 1, cap: 'Bram did it on his fingers. He did it again. He had it down as four.', draw: () => half(hall(h2, H, 23), king(86, 192, 2.5, { arm: [16, -40] }), [0, 1, 2, 3].map((i) => l(`M${116 + i * 9} 56V34`, BONE[0], 4)).join(''), serif('?', 158, 54, 26, BRASS[0])) },
      { half: 1, say: 'You\'re not the first to count. It isn\'t a good idea to ask him. He\'ll bet you that you won\'t.', who: 'The dealer', draw: () => half(hall(h2, H, 24), face(DEAL, 8, 32, 156, 1)) }] },
    { id: '29-wheel', at: 28600, title: 'The wheel', page: [
      { cap: 'They did it all with dice. It was who should wash up, and who should marry whom, and how long a man went to prison for. There was a baby, and they\'d rolled for the name. It was called Four.', draw: () => wide(hall(W, H, 31), at(180, 120, 1, f('M-44 26Q-54 -14 -40 -16H40Q54 -14 44 26Q0 40 -44 26Z', '#7a4f30') + f('M-34 -14Q-30 -34 0 -34Q30 -34 34 -14Z', BONE[0]) + dot(0, -22, 15, '#c79068') + l('M-7 -22q3 3 5 0M3 -22q3 3 5 0M-3 -14q3 2 6 0', K, 1.5) + l('M-1 -37q-4 -6 1 -9', INK, 2) + l('M-48 34Q0 48 48 34', '#5b3a24', 5)), man(74, 186, 1.8, { dress: 1, skin: '#a97350', c: BAIZE, hair: '#2c2829', arm: [18, -36] }), man(290, 186, 1.8, { flip: 1, skin: '#c79068', c: ['#d9cdb2', '#a89a7d'], hair: '#5d3f2a', arm: [18, -36] }), at(180, 142, 1, f('M-15 -9H15V9H-15Z', BRASS[0]) + serif('4', 0, 6, 16, INK, ' font-weight="700"'))) },
      { half: 1, say: 'It\'s not that I like it, you know. I haven\'t enjoyed a game in years. It\'s only that I can\'t think how else you\'d make up your mind.', who: 'King Pascoe', draw: () => half(hall(h2, H, 32), face({ ...PASCOE, brow: undefined, eyes: 'tired' }, 8, 32, 156)) },
      { half: 1, cap: 'The big wheel had been going round when they came in. It was still going round. It went tick, and tick, and then it went on not ticking for a long time.', draw: () => half(box(0, 0, h2, H, WINE[2]), at(86, 104, 1, wheel(80))) },
      { half: 1, say: 'How many times have you lost it, though?', who: 'Bram', draw: () => half(hall(h2, H, 34), bust(11, 'think', 8, 30, 156)) },
      { half: 1, say: 'I\'ll bet you didn\'t ask me that.', who: 'King Pascoe', draw: () => half(hall(h2, H, 35), face({ ...PASCOE, brow: 'hard' }, 8, 32, 156, 1)) }] },
    { id: '29-fifth', at: 28800, title: 'The fifth time', page: [
      { half: 1, cap: 'It was four in the morning, when it finally came out. It generally is. There was one lamp on, and a storm over the salt with no rain in it.', draw: () => half(bands(h2, H, ['#2a1f33', '#43304a', '#6b4a55'], 41), l('M118 0L104 34L118 38L94 84L104 86L86 118', '#fff4d6', 3), l('M104 34L82 56M94 84L74 96', '#fff4d6', 1.6), box(0, 118, h2, 90, SALT[2]), f('M0 124Q86 116 172 126V206H0Z', SALT[1], 0.5), at(50, 150, 0.42, thehouse(1, true))) },
      { half: 1, say: 'I\'d won it back, off the goose. And I came home, and there was nobody here to play. So I dealt a hand for me, and I dealt a hand for me. For the lot.', who: 'King Pascoe', draw: () => half(hall(h2, H, 42), box(0, 0, h2, H, '#120a10', 0.4), glow(86, 90, 80), face({ ...PASCOE, brow: undefined, eyes: 'tired' }, 8, 32, 156)) },
      { cap: 'He\'d sat there and played it all night, with the kingdom in the middle of the table. And he\'d been losing. He\'d been losing to himself, and he\'d looked at the empty chair, and there was something about the way it sat there. So he\'d looked at its cards.', draw: () => wide(box(0, 0, W, H, '#1c1116'), glow(180, 96, 110, '#ffd58a', 0.18), f('M40 150Q180 116 320 150L352 204H8Z', BAIZE[1]) + f('M40 150Q180 116 320 150L324 157Q180 124 36 157Z', BRASS[1]), man(74, 178, 2, { skin: '#a97350', c: WINE, hair: '#2c2829', beard: '#2c2829', sit: 1, arm: [44, -30], hat: f('M-19 -51Q-12 -58 -8 -60Q0 -64 8 -60Q12 -58 19 -51Q0 -43 -19 -51Z', WINE[2]) + l('M-17 -51Q0 -45 17 -51', BRASS[0], 1.4) }), at(296, 172, 1.4, l('M-13 0V-56M13 0V-26M-13 -26H13M-13 -54H-2M-13 -42H-3', '#5b3a24', 5)), card(244, 146, 16, '7', 1, 0.8), card(262, 150, 30, 'J', 0, 0.8), card(228, 148, 2, '', 0, 0.8), at(178, 144, 0.8, f('M-16 0L-20 -20L-9 -11L0 -26L9 -11L20 -20L16 0Z', BRASS[0]) + f('M-16 0H16V5H-16Z', BRASS[1])), card(118, 152, -14, '9', 0, 0.8), card(134, 150, 0, '4', 1, 0.8)) },
      { half: 1, say: 'You cheated yourself?', who: 'Bram', draw: () => half(hall(h2, H, 44), box(0, 0, h2, H, '#120a10', 0.4), glow(86, 90, 80), bust(11, 'wow', 8, 30, 156)) },
      { half: 1, say: 'Only the once. I\'ve been so careful ever since. It\'s all been fair. It\'s been perfectly fair for thirty years, and I don\'t trust the man an inch.', who: 'King Pascoe', draw: () => half(hall(h2, H, 45), box(0, 0, h2, H, '#120a10', 0.4), glow(86, 90, 80), face({ ...PASCOE, brow: undefined, eyes: 'tired' }, 8, 32, 156, 1)) }] },
    { id: '29-nothing', at: 29000, title: 'Double or nothing', page: [
      { cap: 'Bram won. It was very close. It had come up sixes, and there\'d only been the one six left, and he was a man of seventy with a bad hip who\'d waited all his life for it. They let him have a good run. Then the king put his crown down on the baize.', draw: () => wide(dry(W, H, 51), roller(180, 190, 2.1, 6, { arm: [22, -46], hold: l('M0 0L16 -32', '#c9ccce', 3.6), legs: '#3b2b22' }), [[36, 178], [64, 172], [92, 178]].map(([x, y]) => man(x, y, 1.25, { skin: '#d9a882', c: ['#4a5f7a', '#38495f'], arm: [14, -44] })).join(''), [[272, 172, 2], [302, 178, 5], [332, 172, 1]].map(([x, y, n]) => roller(x, y, 1.25, n, { flip: 1, arm: [14, -46], arm2: [-14, -46] })).join('')) },
      { half: 1, say: 'Double or nothing. Go on. You\'ve never once said yes.', who: 'King Pascoe', draw: () => half(hall(h2, H, 52), face(PASCOE, 8, 32, 156)) },
      { half: 1, say: 'All right. Nothing.', who: 'Bram', draw: () => half(hall(h2, H, 53), bust(11, 'cool', 8, 30, 156)) },
      { half: 1, cap: 'The wheel stopped. You didn\'t notice the noise until it had gone. In thirty years, no one had ever picked the other one. He didn\'t know what you were supposed to pay out.', draw: () => half(box(0, 0, h2, H, WINE[2]), at(86, 104, 1, wheel(80), ' rotate(-116)'), f('M86 10L78 -4H94Z', BRASS[0])) },
      { half: 1, say: 'So what have I lost?', who: 'King Pascoe', draw: () => half(hall(h2, H, 55), face({ ...PASCOE, brow: undefined, eyes: 'wide' }, 8, 32, 156)) },
      { half: 1, say: 'Nothing. You can stop now. The man in the other chair won\'t mind.', who: 'Bram', draw: () => half(hall(h2, H, 56), bust(11, 'idle', 8, 30, 156)) },
      { move: 1, say: 'Somebody\'s left this on the table. I couldn\'t say who. Black\'s queen walks right out into the middle, with everyone looking, and puts herself down. It\'s the lot, on one square. Do you know, I don\'t think that she was guessing.', who: 'King Pascoe', draw: () => wide(baize(W, H, 57), face({ ...PASCOE, brow: undefined }, 6, 26, 142), sheet(262, 104, 170, 112, [], { r: -5 }), at(262, 104, 1, serif('14... Qd5', 0, 12, 36, INK, ' font-weight="700"'), ' rotate(-5)'), die(196, 166, 1.1, 1, -12), die(334, 48, 0.9, 6, 20)) }] },
  ];
};

const WORLDS = lights('sixpips', [['#d9b98c', '#97744b'], ['#4c3340', '#2a1b25']], [
  ['toast', false, [250, 44, 19, '#fff6df'], ['#d98f5c', '#ecb97f', '#f6dfae'], ['#c39a63', '#a07b48'], ['#e0c47a', '#bf9f58', '#927640', '#64512c']],
  ['salt', false, [120, 38, 16, '#ffffff'], ['#c9b1a8', '#e4cdbf', '#f6e8d9'], ['#c9ab9b', '#a88b7f'], ['#efe2d6', '#d7bfb0', '#ac9080', '#7a645a']],
  ['drylight', true, [60, 60, 12, '#ffeec8'], ['#251b30', '#46304b', '#84535a'], ['#4d3545', '#382634'], ['#8a6b4c', '#665039', '#45372b', '#2d2521']],
  ['fives', false, [200, 112, 24, '#ffb46e'], ['#8c4448', '#cf7a58', '#f2bd80'], ['#94584a', '#74443d'], ['#c98f52', '#9c6d3f', '#6f4d30', '#4a3423']],
  ['nothing', true, [290, 46, 13, '#fbf3e0'], ['#16202e', '#2c3a4c', '#5e6470'], ['#3a4350', '#2a323e'], ['#b8a88c', '#8b7d68', '#5f564a', '#3d3833']],
]);
const drygrass = `<path d="M-11 0Q-13 -9 -20 -13M-7 0Q-8 -16 -13 -25M-2 0Q-3 -20 -4 -33M3 0Q4 -18 8 -29M8 0Q10 -11 17 -18" stroke="#dcbf74" stroke-width="2" fill="none" stroke-linecap="round"/><path d="M-13 -25l-2 -5M-4 -33l0 -6M8 -29l2 -5" stroke="#a5803f" stroke-width="3" stroke-linecap="round"/>`;
const saltc = `<path d="M-19 0Q-14 -5 -9 -3L-6 -14L-1 -4L3 -19L8 -4L12 -9L19 0Z" fill="#f4ece4"/><path d="M3 -19L8 -4L12 -9L19 0H5ZM-6 -14L-1 -4L-3 0H-5Z" fill="#c2a5a2"/>`;
const dicep = `<path d="M-13 -18H6V1H-13Z" fill="#f7f1e2"/><path d="M6 -18L14 -24V-6L6 1Z" fill="#d9cdb2"/><path d="M-13 -18L-5 -24H14L6 -18Z" fill="#fff"/><circle cx="-8.500" cy="-13.500" r="2" fill="#241a1c"/><circle cx="1.500" cy="-3.500" r="2" fill="#241a1c"/><circle cx="-3.500" cy="-8.500" r="2" fill="#241a1c"/><circle cx="10" cy="-12" r="1.400" fill="#241a1c"/>`;
const thorn = `<path d="M-1 0Q1 -14 -4 -22M0 -12Q10 -18 14 -30M-4 -22Q-14 -26 -22 -25M-4 -22Q-2 -34 4 -40M14 -30Q20 -34 27 -33" stroke="#6b5230" stroke-width="2.400" fill="none" stroke-linecap="round"/><path d="M-30 -26Q-22 -34 -10 -29Q-18 -24 -30 -26ZM-6 -40Q4 -48 14 -42Q6 -37 -6 -40ZM16 -34Q26 -41 34 -34Q26 -30 16 -34Z" fill="#8a703a"/>`;
const lamp29 = `<path d="M-1.500 0V-36H1.500V0Z" fill="#6b4d1f"/><path d="M-10 -34Q0 -42 10 -34" stroke="#6b4d1f" stroke-width="2" fill="none"/><circle cx="-10" cy="-31" r="4" fill="#ffe2a0"/><circle cx="10" cy="-31" r="4" fill="#ffe2a0"/><circle cx="0" cy="-41" r="4.500" fill="#ffe2a0"/>`;
const cardtent = `<path d="M-14 0L-3 -29L3 -27L-8 2Z" fill="#8c2f3a"/><path d="M14 0L3 -29L-3 -27L8 2Z" fill="#f7f1e2"/><path d="M4 -14q-3 -5 -5 0q-1 4 4 7q6 -3 5 -7q-2 -5 -4 0Z" fill="#a3323a"/>`;
const PROPS = [[prop(17, drygrass, 1), 22, 40, 12], [prop(18, saltc), 20, 20, 7], [prop(24, thorn, 1), 34, 48, 5], [prop(13, dicep), 15, 25, 3], [prop(9, lamp29), 14, 46, 3], [prop(13, cardtent), 15, 30, 3]];
const HORIZON = 'M-10 230V150H40Q70 148 100 150T200 149Q260 146 300 149T410 150V240H-10Z';
const beyond = (a, b) => `<path d="M-10 157H410V168H-10Z" fill="#fff6ea" opacity=".4"/><path d="M-10 170Q200 160 410 170V204H-10Z" fill="${b}" opacity=".5"/><path d="M40 149v-11h9v-7h9v18ZM322 150v-15h9v6h9v9Z" fill="${a}"/><path d="M36 153q16 3 28 0M318 153q14 3 26 0" stroke="#fff3dc" stroke-width="2" opacity=".6" fill="none"/>`;
const PLACES = places(`
Dry as Toast | Don't strike a match. Somebody will bet on it.
Not a Lake | It's salt. You're the fourth today with a fishing rod.
Lit Up at Two | They don't like to turn it off. It might be on a streak.
Grey or Brown | He's got nine crowns on the grey.
Swish | It was the brown one. He's paid up.
A Cup and Two Dice | That's the general staff.
All the Fives | They've been waiting since Sunday.
Ones | It's the cooks!
Glass of Water | It floated level. That's the frightening part.
Heads | It was tails.
Crossroads | You roll for it.
Left, Then | It's a cliff, but it's a fair cliff.
Raffle Corner | First prize was a kingdom. The second was a ham.
The Dentist's Year | They all had lovely teeth.
The Duke's Week | He'd lost it again by Friday.
Long Live the Goose | There's a statue. It's very like her.
Bread and Lots of It | That was her only law. They've kept it.
Four | He's six now.
Best of Three | It's how they do divorces.
A Year or a Day | It depends what comes up.
The Washing-Up | It's always Terrence. He's the unluckiest man in Dunmere.
Mirage | It's a very good price, though.
Wobble | It isn't you. It's the air.
Empty Pockets | You can keep the pockets.
Lightning, No Rain | It only does it to be looked at.
Count Your Fingers | You'll get four.
He Did Say Five | Leave it.
Click | It's slowing down.
Click, Again | It isn't slowing down.
Red | It's black, and it always will be, the minute you say so.
Whom to Marry | It came up her. He's been thanking them ever since.
A Tip for the Three-Thirty | Don't.
Four in the Morning | It's when they turn the chairs round.
The Other Chair, Dunmere | Nobody will sit there. They say that it bluffs.
A Hand for Me | And a hand for me.
He Looked | It was only the once.
The Seven of Hearts | It's still on the floor. Nobody's to pick it up.
Thirty Years Fair | It's been a strain on everybody.
An Honest Man | He's had it checked.
The Last Six | He's got a bad hip, and he's got a sword, and he's coming.
A Good Run | They held the gate open for him.
Sat Out | It's allowed. There's a chair for it.
Nothing, Thank You | It's on the house.
The Wheel, Stopped | It was on twelve. No one had anything on it.
You Notice When It's Gone | You could hear someone in the kitchen, whistling.
What Do You Fancy? | He's having to think. It's hard work.
Soup, Not Salad | He decided it all by himself.
No Bets Today | They've gone for a walk. They just picked a direction.
The Goose's Pond | It's a real one. He had it dug.
The House | It's open. Come in, sit down, and put that away.`);

const dcr = f('M-16 -30L-14 -78Q0 -87 14 -78L18 -30Q0 -24 -16 -30Z', WINE[0]) + f('M4 -84Q11 -82 14 -78L18 -30Q12 -27 7 -27Z', WINE[1]) + l('M-1 -80V-30', BRASS[0], 2) + [-70, -60, -50, -40].map((y) => dot(5, y, 1.7, BRASS[0])).join('') + f('M-15 -112H10V-85H-15Z', BONE[0]) + f('M10 -112L18 -118V-91L10 -85Z', BONE[1]) + f('M-15 -112L-7 -118H18L10 -112Z', '#fff') + [[-9, -106], [4, -106], [-9, -98.5], [4, -98.5], [-9, -91], [4, -91]].map(([x, y]) => dot(x, y, 2.4, INK)).join('') + l('M-8 -72L30 -60', WINE[0], 8) + l('M12 -72L36 -92', WINE[1], 7) + dot(31, -60, 4, '#a97350') + dot(37, -93, 4, '#a97350') + l('M37 -93L58 -124', '#c9ccce', 4) + l('M31 -97L43 -88', BRASS[0], 3);
const WAR = {
  army: {
    foot: { gait: 'run', body: dcr, legs: [[-6, -32, 32, 9, '#3b2b22'], [8, -32, 32, 9, '#291d17']] },
    flag: (s) => l('M0 0V-150', BRASS[2], 3.4) + f(`M0 -150Q24 ${-157 - s * 4} 52 ${-149 + s * 3}V${-103 + s * 3}Q24 ${-111 - s * 3} 0 -104Z`, WINE[0]) + [[15, -141], [37, -141], [15, -128], [37, -128], [15, -115], [37, -115]].map(([x, y]) => dot(x, y - s, 3.6, BONE[0])).join(''), dust: '#ecd6a4' },
  stone: ({ pawn, ring, ball, box, M, V, pole }) => { const pip = (a, b) => [ball(0.022, 0.168, 1.03 + a * 0.085, b * 0.085, 3), ball(0.022, a * 0.085, 1.03 + b * 0.085, 0.168, 3), ball(0.022, a * 0.085, 1.03 + b * 0.085, -0.168, 3)]; return [pawn(), box(0.33, 0.33, 0.33, M(0, 1.03, 0), 1), ...pip(1, 1), ...pip(-1, -1), ...pip(1, -1), ...pip(-1, 1), ball(0.022, 0.168, 1.03, 0.085, 3), ball(0.022, 0.168, 1.03, -0.085, 3), ring(0.2, 0.02, M(0, 0.55, 0, Math.PI / 2, 0, 0), 1), pole(V(0.12, 0.62, 0.26), V(0.42, 1.18, 0.34), 0.024), box(0.05, 0.03, 0.2, M(0.22, 0.8, 0.29, 0, 0, 0.5), 1), ball(0.05, 0.12, 0.62, 0.26, 2), box(0.12, 0.12, 0.12, M(0.2, 0.09, -0.34, 0.2, 0.6, 0), 1)]; },
  mat: [[0.082, 0.05, 0.036], [0.3, 0.205, 0.145], [1, 0.7, 0.3], [0.09, 0.064, 0.05], 0.55], best: 'nqb',
  lines: ['They\'ve shaken the cup. It\'s threes. Which ones are the threes?', 'We had a plan, sir. They hadn\'t. It didn\'t seem fair.', 'It was the cooks again. I never want to see a ladle again.', 'We checked their dice. Then we checked them again. I don\'t like it at all.', 'Harris has lost his boots, on a pair of twos.', 'There\'s a man out there with a six on his head, stretching.', 'They\'ve asked us to call it. I said heads. I shouldn\'t have said heads.', 'We were winning, and it came up fours. There are a lot of fours.', 'The colonel\'s lost the left flank. No, I mean at cards.', 'They\'re giving us eleven to two. I\'ve put a bit on it.', 'I can\'t tell if they\'re there or if it\'s the heat. One of them\'s bitten Venn, so.', 'It\'s lightning, and there\'s no thunder and there\'s no rain. They\'re betting on that as well.', 'They all stopped, right in the middle of it. The wheel was slowing down.', 'We\'ve taken the salt. It\'s mostly in our sandwiches.', 'They\'re very polite when they lose. They\'re very polite when they win. I can\'t sleep.', 'Someone\'s put up a statue to a goose. We\'ve all saluted it, just in case.', 'The door opens on a six. We\'ve been here since lunch.', 'You can see every light on in the place. They\'re all watching. I think that there\'s a sweepstake.', 'It\'s the king\'s own table. They\'ve got a number for you, sir. It\'s a high one.', 'It\'s his last throw. He\'s blowing on it.'],
};
const AIR = { n: 16, tones: ['#fff1d2', '#ffe0ac', '#ffffff'], born(p, w, h, first, rnd) { p.bolt = Math.random() < 0.12; p.w = w; p.h = h; if (p.bolt) { p.x = rnd(0.08, 0.92) * w; p.life = rnd(4, 9); p.at = rnd(0.5, p.life - 1); p.s = []; let x = 0; for (let i = 0; i < 6; i++) { x += rnd(-9, 9); p.s.push(x); } } else { p.x = rnd(-0.2, 0.7) * w; p.y = rnd(0.2, 1) * h; p.len = rnd(0.25, 0.6) * w; p.a = rnd(0, 6); p.life = rnd(4, 8); } if (!first) p.t = 0; }, move(p, dt, wind, u) { if (!p.bolt) p.y -= 9 * u * dt; }, draw(g, p, u) { if (p.bolt) { const q = p.t - p.at; if (q < 0 || q > 0.42) return; g.globalAlpha = (q < 0.08 || (q > 0.14 && q < 0.2) ? 0.95 : 0.35) * (1 - q / 0.42); g.lineWidth = 2 * u; g.beginPath(); g.moveTo(p.x, 0); p.s.forEach((x, i) => g.lineTo(p.x + x * u, (i + 1) * p.h * 0.037)); g.stroke(); return; } const fade = Math.min(1, p.t / 1.4, (p.life - p.t) / 1.4); if (fade <= 0) return; g.globalAlpha = 0.17 * fade; g.lineWidth = 2.4 * u; g.beginPath(); for (let i = 0; i <= 14; i++) { const x = p.x + (i / 14) * p.len, y = p.y + Math.sin(i * 0.9 + p.a + p.t * 3) * 3.2 * u; if (i) g.lineTo(x, y); else g.moveTo(x, y); } g.stroke(); } }; // the air, wobbling; and lightning a long way off that doesn't mean it
const call = (tone, k) => { [0, 0.07, 0.13, 0.22, 0.29, 0.37, 0.45, 0.52].forEach((d, i) => tone({ freq: [2100, 1700, 2400, 1900, 2200, 1600, 2300, 1800][i], dur: 0.028, type: 'triangle', gain: 0.013, delay: d })); [0.95, 1.05, 1.24].forEach((d, i) => tone({ freq: 1200 - i * 170, dur: 0.045, type: 'triangle', gain: 0.02 - i * 0.004, delay: d })); if (k > 0.35) { let d = 1.8, s = 0.055; for (let i = 0; i < 17; i++) { tone({ freq: 3100, dur: 0.014, type: 'square', gain: 0.0045, delay: d }); d += s; s *= 1.17; } } }; // a cup, a table, two dice; then the wheel, tick, tick, and tick, and then not
const LAND = { name: 'Dunmere', queen: 'King Pascoe Dunn, the Gambler', worlds: WORLDS, places: PLACES, seat: thehouse, seatW: 108, home: 'The House', kind: 'sixpips', props: PROPS, horizon: HORIZON, beyond, war: WAR, air: AIR, call };

return { LAND, STORY: DUNMERE };
})();

export const LAND30 = (() => {
// The thirtieth land: Karrowmoor, where they've been building the one cathedral for four hundred years and it only wants a month. Queen Isbel, and a stone that nobody can find.

const STONE = ['#e4dfd2', '#bdb7a8', '#8d897e', '#5f5d57'], PEAK = ['#a4afbb', '#7b8898', '#566273'], HEATH = ['#8f7396', '#6d5677', '#4b3c56'], MOOR = ['#8a9069', '#697052', '#4a503d'], SKY = ['#9aabb8', '#bcc6c8', '#dcdcd0'], WOOD = ['#8a6a48', '#644a30', '#42301f'], LEATH = ['#8c5f3c', '#633f26'], INK = '#25282d', BOW = ['#c8605a', '#d99a52', '#dfc968', '#79ab74', '#5f8fbd', '#8571ab'];
const ISBEL = { skin: 1, hair: 'bun', tint: 'brown', brow: 'hard', chest: ['apron', ['#cfc8b6', '#a49d8c'], LEATH] };
const WILL = { skin: 4, hair: 'short', tint: 'grey', old: 1, beard: 'short', chest: ['shirt', STONE, LEATH] };
const CHOIR = { skin: 0, hair: 'bob', tint: 'red', young: 1, eyes: 'wide', chest: ['robe', ['#4f6d8c', '#385069'], ['#f1eee4', '#c9c4b5']] };

const bow = (x, y, r, w = 4, o = 0.5) => `<g fill="none" stroke-width="${w + 0.4}" opacity="${o}">${BOW.map((c, i) => `<path d="M${x - r + i * w} ${y}A${r - i * w} ${r - i * w} 0 0 1 ${x + r - i * w} ${y}" stroke="${c}"/>`).join('')}</g>`;
const heath = (w, h, seed = 3, arch = 1, sky = SKY) => { const R = rng(seed + 30); R(); return bands(w, h, sky, seed) + (arch ? bow(w * 0.42, h * 0.66, h * 0.58, 3.4, 0.45) : '') + f(`M-4 ${h * 0.62}L${w * 0.1} ${h * 0.4}L${w * 0.2} ${h * 0.5}L${w * 0.34} ${h * 0.28}L${w * 0.5} ${h * 0.52}L${w * 0.68} ${h * 0.34}L${w * 0.84} ${h * 0.5}L${w + 4} ${h * 0.38}V${h * 0.7}H-4Z`, PEAK[1]) + f(`M${w * 0.34} ${h * 0.28}L${w * 0.5} ${h * 0.52}L${w * 0.42} ${h * 0.56}L${w * 0.38} ${h * 0.44}ZM${w * 0.68} ${h * 0.34}L${w * 0.84} ${h * 0.5}L${w * 0.76} ${h * 0.56}ZM${w * 0.1} ${h * 0.4}L${w * 0.2} ${h * 0.5}L${w * 0.14} ${h * 0.56}Z`, PEAK[2]) + f(`M-4 ${h * 0.64}Q${w * 0.3} ${h * 0.55} ${w * 0.6} ${h * 0.63}T${w + 4} ${h * 0.59}V${h + 4}H-4Z`, HEATH[1]) + scatter(0, h * 0.63, w, h * 0.16, Math.round(w / 12), seed, () => f('M-9 3Q-10 -5 0 -6Q10 -5 9 3Z', HEATH[0]) + dot(-3, -3, 1.2, '#bda0c0') + dot(3, -2, 1.2, '#bda0c0'), { turn: 8 }) + f(`M-4 ${h * 0.82}Q${w * 0.4} ${h * 0.76} ${w + 4} ${h * 0.82}V${h + 4}H-4Z`, MOOR[1]) + scatter(0, h * 0.84, w, h * 0.15, Math.round(w / 14), seed + 5, () => l('M-3 0l-3 -7M0 0v-9M3 0l3 -7', MOOR[0], 1.4), { turn: 8 }); };
/** Cut stone, close up, every block with its own mark. */
const wall = (w, h, seed = 2, c = STONE) => { const R = rng(seed + 9); R(); let o = box(0, 0, w, h, c[1]); const rh = 32; for (let r = 0; r * rh < h; r++) for (let x = -(r % 2) * 30 - R() * 12; x < w;) { const q = 44 + R() * 30; o += box(x + 1, r * rh + 1, q - 2, rh - 2, R() > 0.6 ? c[0] : R() > 0.5 ? '#cfc9ba' : c[1]) + box(x + 1, r * rh + rh - 5, q - 2, 4, c[2], 0.45); if (R() > 0.72) o += at(x + q / 2, r * rh + 15, 0.8, l(['M-4 4L0 -5L4 4', 'M-4 -4H4M0 -4V5', 'M-4 -4L4 4M4 -4L-4 4', 'M-4 0H4M-2 -4V4M2 -4V4'][Math.floor(R() * 4)], c[2], 1.6)); x += q; } return o; };
const paper = f('M-11 -47L-9 -58H9L11 -47Z', '#f4f0e4') + f('M3 -58H9L11 -47H5Z', '#cfc9b8') + l('M-10 -51H10', '#b5ae9b', 1.2);
const mason = (x, y, s, o = {}) => man(x, y, s, { skin: '#d9a882', c: ['#d6d0c0', '#a9a393'], legs: LEATH[1], hair: null, hat: paper + f('M-7 -28H7L8 -8H-8Z', LEATH[0]), ...o });
const maul = l('M0 8V-30', WOOD[1], 3) + f('M-9 -42H9V-28H-9Z', STONE[2]) + f('M3 -42H9V-28H3Z', STONE[3]);
const angel = (x, y, s, r = 0, c = STONE) => at(x, y, s, f('M-6 -40Q-34 -58 -40 -34Q-38 -14 -10 -20ZM6 -40Q34 -58 40 -34Q38 -14 10 -20Z', c[1]) + l('M-34 -40Q-22 -34 -10 -28M-36 -30Q-24 -26 -10 -23M34 -40Q22 -34 10 -28M36 -30Q24 -26 10 -23', c[2], 1.6) + f('M-9 -42Q0 -46 9 -42L17 4H-17Z', c[0]) + f('M3 -44Q7 -43 9 -42L17 4H7Z', c[1]) + dot(0, -52, 9, c[0]) + f('M2 -61A9 9 0 0 1 2 -43Q8 -52 2 -61Z', c[1]) + l('M-5 -53q2 -2 4 0M1 -53q2 -2 4 0M-3 -47q3 2 6 0', c[3], 1.2) + f('M-6 -34L0 -27L6 -34L3 -22H-3Z', c[1]) + l('M-9 -62Q0 -67 9 -62', '#d8b863', 2.2), r ? ` rotate(${r})` : '');
const plumb = (h = 60) => l(`M0 0V${h}`, INK, 1.4) + f(`M-5 ${h}H5L4 ${h + 8}L0 ${h + 19}L-4 ${h + 8}Z`, '#c9a04c') + f(`M1 ${h}H5L4 ${h + 8}L0 ${h + 19}Z`, '#8f6c2a');
const keystone = (x, y, s, r = 0) => at(x, y, s, f('M-24 -26H24L17 26H-17Z', STONE[0]) + f('M14 -26H24L17 26H9Z', STONE[1]) + l('M-24 -26H24L17 26H-17Z', STONE[3], 1.6) + l('M-7 -12V12M7 -12L-6 1L8 12', STONE[2], 3.4), r ? ` rotate(${r})` : '');

/** The Unfinished. It wants a month. k = 0 … 1. */
function unfinished(k = 1, lit = false) {
  const g = lit ? '#ffd998' : '#5b6e86'; let o = '<ellipse cx="0" cy="6" rx="106" ry="7" fill="#4a503d" opacity=".5"/>';
  const lancet = (x, y, w, h) => f(`M${x - w} ${y}V${y - h * 0.6}Q${x - w} ${y - h * 0.86} ${x} ${y - h}Q${x + w} ${y - h * 0.86} ${x + w} ${y - h * 0.6}V${y}Z`, g) + l(`M${x} ${y}V${y - h}`, STONE[2], 1);
  if (k > 0.55) o += [-84, -66, 66, 84].map((x) => f(`M${x - 5} 3V${-30 + Math.abs(x) * 0.12}H${x + 5}V3Z`, x > 0 ? STONE[2] : STONE[1]) + l(`M${x} ${-24 + Math.abs(x) * 0.08}Q${x * 0.72} -58 ${x > 0 ? 44 : -44} -62`, STONE[2], 3.6) + f(`M${x - 5} ${-30 + Math.abs(x) * 0.12}L${x} ${-42 + Math.abs(x) * 0.12}L${x + 5} ${-30 + Math.abs(x) * 0.12}Z`, STONE[0])).join('');
  if (k > 0.25) o += f('M-46 3V-60H-14V3ZM14 3V-52L20 -56V-60H46V3Z', STONE[1]) + f('M34 3V-60H46V3Z', STONE[2]) + lancet(-36, -14, 4.5, 34) + lancet(-22, -14, 4.5, 34) + lancet(24, -14, 4.5, 32) + lancet(38, -14, 4.5, 34) + l('M-46 -62h5v-4h5v4h5v-4h5v4h5v-4h6v4', STONE[1], 2) + (k > 0.55 ? f('M14 -60H46V-68H40V-62H30V-72H24V-64H14Z', STONE[1]) : '');
  o += f('M-26 3V-44L0 -74L26 -44V3Z', STONE[0]) + f('M10 -62L26 -44V3H14V-46Z', STONE[1]) + dot(0, -46, 11.5, STONE[2]) + dot(0, -46, 9.8, g) + l('M0 -56V-36M-10 -46H10M-7 -53L7 -39M7 -53L-7 -39', STONE[1], 1.3) + f('M-11 3V-16Q-10 -26 0 -31Q10 -26 11 -16V3Z', STONE[2]) + f('M-8 3V-15Q-7 -22 0 -26Q7 -22 8 -15V3Z', lit ? '#ffe7b8' : INK) + l('M-26 -44L0 -74L26 -44', STONE[2], 2);
  if (k > 0.55) o += [-1, 1].map((q) => { const t = q < 0 ? 118 : 96; return f(`M${q * 32 - 11} 3V${-t}H${q * 32 + 11}V3Z`, STONE[0]) + f(`M${q * 32 + 4} 3V${-t}H${q * 32 + 11}V3Z`, STONE[1]) + lancet(q * 32, -t + 38, 4, 26) + lancet(q * 32, -t + 72, 4, 24) + l(`M${q * 32 - 12} ${-t + 8}H${q * 32 + 12}M${q * 32 - 12} ${-t + 44}H${q * 32 + 12}`, STONE[2], 2) + f(`M${q * 32 - 11} ${-t}V${-t - 6}H${q * 32 - 4}V${-t}H${q * 32 + 1}V${-t - 9}H${q * 32 + 6}V${-t}Z`, STONE[0]); }).join('');
  if (k > 0.25) o += l('M50 4V-74M62 4V-74M50 -14H62M50 -34H62M50 -54H62M50 -14L62 -34M50 -34L62 -54M-52 4V-66M-60 4V-66M-60 -20H-52M-60 -42H-52M-60 -64H-52', WOOD[1], 1.6) + box(46, -76, 20, 2.4, WOOD[0]) + box(-64, -67, 16, 2.4, WOOD[0]);
  if (k > 0.8) o += l('M32 -96V-132M20 -132H66M32 -120L42 -132M62 -132V-104', WOOD[1], 2.2) + at(62, -100, 0.2, keystone(0, 0, 1)).replace(/M-7 -12V12M7 -12L-6 1L8 12/, '') + l('M-32 -118V-140', INK, 1.6) + f('M-32 -140H-6V-122H-32Z', '#e9e4d6') + at(-19, -138, 0.2, plumb(40)) + at(-32, -124, 0.24, angel(0, 0, 1));
  return at(0, 0, 0.95, o + scatter(-96, 0, 60, 8, 6, 4, () => box(-4, -3, 8, 6, STONE[1])) + scatter(52, 1, 46, 8, 5, 7, () => box(-4, -3, 8, 6, STONE[2])));
}

const KARROWMOOR = (panel) => {
  const W = 360, H = 200, h2 = 172, wide = (...p) => panel(W, ...p), half = (...p) => panel(h2, ...p);
  const nave = (w, seed, light = '#c8d4dc') => box(0, 0, w, H, light) + f(`M0 0H${w * 0.2}V${H}H0ZM${w * 0.8} 0H${w}V${H}H${w * 0.8}Z`, STONE[1]) + f(`M${w * 0.14} 0H${w * 0.2}V${H}H${w * 0.14}ZM${w * 0.8} 0H${w * 0.86}V${H}H${w * 0.8}Z`, STONE[2]) + f(`M${w * 0.2} ${H * 0.44}Q${w * 0.24} ${H * 0.12} ${w * 0.4} ${H * 0.02}L${w * 0.43} ${H * 0.1}Q${w * 0.28} ${H * 0.2} ${w * 0.25} ${H * 0.44}ZM${w * 0.8} ${H * 0.44}Q${w * 0.76} ${H * 0.12} ${w * 0.6} ${H * 0.02}L${w * 0.57} ${H * 0.1}Q${w * 0.72} ${H * 0.2} ${w * 0.75} ${H * 0.44}Z`, STONE[0]) + box(0, H * 0.86, w, H * 0.16, STONE[2]) + box(0, H * 0.86, w, 3, STONE[0]) + rain(w, H, Math.round(w / 12), '#f4f8fa', seed, 2);
  return [
    { id: '30-open', at: 29001, title: 'Karrowmoor', opening: true, page: [
      { cap: 'It was drizzle, and then it was a rainbow, and then it was both. There was a noise like a thousand birds pecking at a plate. You could see it from two days off. It had towers, and windows as tall as ships, and it had no roof on.', draw: () => wide(heath(W, H, 3), at(256, 152, 1.02, unfinished(1)), rain(W, H, 26, '#f0f4f6', 5, 3), king(66, 190, 1.55)) },
      { half: 1, say: 'Don\'t touch that, it\'s wet. Don\'t touch that, either. That\'s not wet, it\'s a fifteenth of an inch out, and I\'m having it down.', who: 'Queen Isbel', draw: () => half(wall(h2, H, 5), face(ISBEL, 8, 32, 156)) },
      { half: 1, say: 'Isn\'t it meant to have a roof?', who: 'Bram', draw: () => half(heath(h2, H, 6, 0), bust(11, 'think', 8, 30, 156), rain(h2, H, 14, '#f0f4f6', 7, 3)) },
      { half: 1, say: 'One thing at a time!', who: 'Queen Isbel', draw: () => half(wall(h2, H, 8), face(ISBEL, 8, 32, 156, 1)) },
      { half: 1, cap: 'Then something went over his head, and it hit the general\'s tent. It was an angel. It was beautifully done. It had little toes.', draw: () => half(heath(h2, H, 9, 0), l('M-6 30Q60 26 104 104', '#fff', 2, 0.6), angel(108, 142, 1.35, 28), f('M20 196L60 146L132 196Z', '#8f3f3a') + f('M60 146L132 196H84Z', '#66292a')) }] },
    { id: '30-years', at: 29200, title: 'Four hundred years', page: [
      { cap: 'They fought with whatever they\'d been working on. It was hammers for the most part. If they got cross, then they got the big machine out and they threw saints. An old man came over after each one, to ask if they could have it back, and to see how it had looked from this side.', draw: () => wide(heath(W, H, 11, 0), at(78, 186, 1.2, l('M-34 0H34M-22 0L0 -46L22 0', WOOD[1], 5) + l('M-34 -18L46 -76', WOOD[0], 5) + f('M-44 -24L-28 -32L-22 -8L-38 0Z', STONE[2]) + dot(0, -46, 4, INK)), angel(196, 76, 0.95, 40), angel(262, 118, 0.7, 74), l('M130 90Q160 56 178 60M236 84Q250 92 254 100', '#fff', 1.8, 0.6), mason(150, 188, 1.35, { arm: [10, -46] }), king(318, 192, 1.4, { flip: 1, arm: [-10, -44] })) },
      { half: 1, say: 'My granddad did that nose. My dad did that ear. I\'ve been doing this eyebrow since I was sixty.', who: 'Will, a mason', draw: () => half(wall(h2, H, 13), face(WILL, 8, 32, 156)) },
      { half: 1, cap: 'It was a very good eyebrow. It was a hundred and eighty feet up, round at the back. Nobody would ever see it. He said that it would know.', draw: () => half(bands(h2, H, SKY, 14), f('M96 204V-4H176V204Z', STONE[1]) + l('M96 40H176M96 90H176M96 140H176M130 -4V40M118 40V90M144 90V140M112 140V204', STONE[2], 2), l('M20 -4L20 116M84 -4L84 116', WOOD[2], 1.6), box(14, 114, 78, 6, WOOD[0]), man(52, 114, 1.5, { skin: '#84543a', c: ['#d6d0c0', '#a9a393'], legs: LEATH[1], hair: '#8c8b88', sit: 1, arm: [28, -34], hold: l('M0 0L8 -5', STONE[3], 3) }), at(120, 74, 1.1, f('M-14 14Q-22 -4 -8 -16Q8 -22 14 -8V16Z', STONE[0]) + l('M-16 -6Q-10 -14 -2 -9', STONE[3], 3) + dot(-8, -1, 2, STONE[3]) + f('M-17 3L-26 9L-15 10Z', STONE[0]))) },
      { half: 1, cap: 'There was a choir, for the opening. There\'d been one ever since they laid the first stone. They\'d got the first verse perfect.', draw: () => half(nave(h2, 15), [[46, 178], [73, 172], [100, 172], [127, 178]].map(([x, y], i) => man(x, y, 1.4, { dress: 1, skin: ['#e6bd9c', '#84543a', '#c79068', '#d9a882'][i], c: ['#4f6d8c', '#385069'], hair: ['#a3522c', '#2c2829', '#5d3f2a', '#cda863'][i], arm: [6, -26], hold: f('M-7 -7H7V3H-7Z', '#f4f0e4') })).join('') + [[46, 116], [73, 110], [100, 110], [127, 116]].map(([x, y]) => dot(x, y + 3.6, 1.9, '#7c2f2a')).join('')) }] },
    { id: '30-stone', at: 29400, title: 'One short', page: [
      { half: 1, say: 'It only wants a month. It\'s wanted a month since my grandmother\'s day.', who: 'Queen Isbel', draw: () => half(nave(h2, 21), face({ ...ISBEL, brow: undefined }, 8, 32, 156)) },
      { half: 1, say: 'And then it\'s done?', who: 'Bram', draw: () => half(nave(h2, 22), bust(11, 'idle', 8, 30, 156)) },
      { cap: 'She showed him. The big arch came up from the left, and it came up from the right, and they didn\'t meet. There was a gap in the middle that you could have posted a cow through. Everything else was only waiting for that.', draw: () => wide(bands(W, H, SKY, 23), bow(180, 210, 150, 5, 0.35), f('M-4 204V40Q10 8 60 0H100Q134 6 160 22L156 62Q120 48 96 62Q70 82 66 204Z', STONE[0]) + f('M364 204V40Q350 8 300 0H260Q226 6 200 22L204 62Q240 48 264 62Q290 82 294 204Z', STONE[1]) + l('M20 12L52 58M72 0L84 54M112 2L116 50M4 60L62 96M0 110H66M0 156H66M340 12L308 58M288 0L276 54M248 2L244 50M356 60L298 96M360 110H294M360 156H294', STONE[2], 2), l('M160 22L156 62M200 22L204 62', STONE[3], 2.4), at(180, 0, 1, plumb(74)), box(120, 170, 120, 6, WOOD[0]), l('M130 176V204M230 176V204', WOOD[1], 5), mason(160, 170, 1.15, { arm: [8, -46] }), king(202, 170, 1.15)) },
      { half: 1, say: 'It was cut eighty years ago. It was all signed for. And then somebody lost it. A stone! We\'ve had the floor up. We\'ve had the floor up nine times.', who: 'Queen Isbel', draw: () => half(wall(h2, H, 24), face(ISBEL, 8, 32, 156)) },
      { half: 1, say: 'Couldn\'t you just cut another?', who: 'Bram', draw: () => half(wall(h2, H, 25), bust(11, 'think', 8, 30, 156)) },
      { half: 1, cap: 'All the hammers stopped. They all found that they had something to do with their chisels. Nobody had looked at anybody. He knew then that they\'d all thought of that.', draw: () => half(nave(h2, 26), [[30, 176, 1.3], [62, 180, 1.5], [112, 180, 1.5], [144, 176, 1.3]].map(([x, y, s], i) => mason(x, y, s, { flip: i > 1, skin: ['#d9a882', '#66412e', '#c79068', '#e6bd9c'][i], arm: [8, -18], hold: l('M0 4V-12', STONE[3], 3) })).join('')) }] },
    { id: '30-shin', at: 29600, title: 'Under the bed', page: [
      { half: 1, cap: 'They\'d put him up in a good room. It had been her grandmother\'s. In the middle of the night he got out of bed, and he found it with his shin.', draw: () => half(box(0, 0, h2, H, '#2b3444'), at(86, 178, 1.2, box(-62, -50, 124, 26, STONE[1]) + f('M-62 -50Q0 -66 62 -50V-34H-62Z', '#6d7f9b') + box(-66, -76, 8, 76, WOOD[1]) + box(58, -62, 8, 62, WOOD[1]) + box(-62, -28, 124, 5, WOOD[0])), at(74, 172, 0.72, keystone(0, 0, 1)), l('M112 150l10 -9M116 160l13 -2M108 144l3 -12', '#ffe19a', 2.6)) },
      { half: 1, say: 'Ow.', who: 'Bram', draw: () => half(box(0, 0, h2, H, '#2b3444'), bust(11, 'wow', 8, 30, 156)) },
      { cap: 'He lit the candle, and had a look. There was an old blanket round it. It was smaller at the bottom than it was at the top. There was a K cut in it. Somebody had been dusting it.', draw: () => wide(box(0, 0, W, H, '#232b38'), glow(236, 120, 110, '#ffd58a', 0.2), box(-4, -4, 368, 58, WOOD[1]) + box(-4, 50, 368, 6, WOOD[2]), f('M96 194Q98 140 150 132Q200 124 236 138Q258 160 250 194Z', '#6d7f9b') + f('M190 128Q214 128 236 138Q258 160 250 194H214Q222 150 190 128Z', '#51617b'), keystone(176, 134, 1.7), at(290, 196, 1.8, f('M-9 0H9L6 -4H-6Z', '#8a6a35') + f('M-4 -4H4V-22H-4Z', '#e9dfc4') + f('M0 -23Q-6 -30 0 -42Q6 -30 0 -23Z', '#f6b344'))) },
      { half: 1, say: 'Oh, that. I\'ve barked my shin on that every morning for thirty years.', who: 'Queen Isbel, in her nightcap', draw: () => half(box(0, 0, h2, H, '#2b3444'), glow(86, 96, 90, '#ffd58a', 0.2), face({ ...ISBEL, brow: undefined, hair: 'braid', chest: ['shirt', STONE, STONE] }, 8, 32, 156)) }] },
    { id: '30-then', at: 29800, title: 'But then what?', page: [
      { half: 1, say: 'You knew?', who: 'Bram', draw: () => half(box(0, 0, h2, H, '#2b3444'), glow(86, 96, 90, '#ffd58a', 0.2), bust(11, 'think', 8, 30, 156)) },
      { half: 1, say: 'Gran told me. She said, "It\'s heavy, and it\'s yours, and you\'re not to let them see it." She\'d had a good long look at everyone\'s faces, you see, on the day that it was done.', who: 'Queen Isbel', draw: () => half(box(0, 0, h2, H, '#2b3444'), glow(86, 96, 90, '#ffd58a', 0.2), face({ ...ISBEL, brow: undefined, eyes: 'tired', hair: 'braid', chest: ['shirt', STONE, STONE] }, 8, 32, 156, 1)) },
      { cap: 'There were eleven thousand people on that moor, and they were all masons, or they were married to one. They were buried under chisels. A child up there gets a hammer before it gets a name. If you finished it, she said, then on the Monday they\'d get up, and put their boots on, and stand there.', draw: () => wide(heath(W, H, 43, 0, ['#8693a6', '#b3aeb4', '#e0ccb4']), Array.from({ length: 9 }, (_, i) => at(30 + i * 37, 152 - (i % 3) * 5, 0.9, f('M-8 0V-18Q0 -26 8 -18V0Z', STONE[1]) + f('M3 -22Q7 -20 8 -18V0H4Z', STONE[2]) + l('M-3 -5L3 -15M3 -5L-3 -15', STONE[3], 1.4))).join(''), mason(120, 194, 1.7), man(170, 194, 1.6, { dress: 1, skin: '#c79068', c: HEATH, hair: '#5d3f2a' }), mason(212, 194, 0.95, { skin: '#c79068', arm: [12, -28], hold: at(0, 0, 0.6, maul) })) },
      { half: 1, say: 'What would I be for?', who: 'Queen Isbel', draw: () => half(box(0, 0, h2, H, '#2b3444'), glow(86, 96, 90, '#ffd58a', 0.2), face({ ...ISBEL, brow: undefined, eyes: 'tired', hair: 'braid', chest: ['shirt', STONE, STONE] }, 8, 32, 156)) },
      { half: 1, cap: 'He couldn\'t tell her. He\'d been wondering much the same about himself. So he asked if she\'d ever thought of asking them.', draw: () => half(box(0, 0, h2, H, '#2b3444'), glow(86, 130, 90, '#ffd58a', 0.2), man(56, 192, 2, { sit: 1, dress: 0, skin: '#d9a882', c: ['#e4dfd2', '#bdb7a8'], legs: '#d9a882', hair: '#5d3f2a' }), king(124, 194, 2, { flip: 1 }), at(90, 196, 0.62, keystone(0, -20, 1))) }] },
    { id: '30-roof', at: 30000, title: 'The last stone', page: [
      { cap: 'She\'d lost by then, so she said she might as well be hanged for a sheep. They carried it up in the morning, in the rain, the two of them, in the blanket. It took them until ten. It went in with a click. It had been cut by somebody who knew.', draw: () => wide(bands(W, H, SKY, 51), bow(180, 210, 150, 5, 0.5), f('M-4 204V40Q10 8 60 0H100Q134 6 160 22L156 62Q120 48 96 62Q70 82 66 204Z', STONE[0]) + f('M364 204V40Q350 8 300 0H260Q226 6 200 22L204 62Q240 48 264 62Q290 82 294 204Z', STONE[1]) + l('M20 12L52 58M72 0L84 54M112 2L116 50M4 60L62 96M0 110H66M0 156H66M340 12L308 58M288 0L276 54M248 2L244 50M356 60L298 96M360 110H294M360 156H294', STONE[2], 2), keystone(180, 40, 0.86), l('M150 12l-8 -8M210 12l8 -8M180 8V-4', '#fff', 2.6), box(120, 170, 120, 6, WOOD[0]), l('M130 176V204M230 176V204', WOOD[1], 5), man(156, 170, 1.3, { skin: '#d9a882', c: ['#cfc8b6', '#a49d8c'], hair: '#5d3f2a', arm: [16, -50] }), king(206, 170, 1.3, { flip: 1, arm: [14, -52] })) },
      { half: 1, cap: 'It was dead quiet. Eleven thousand people looked at it. The choir sang the first verse, and then they stopped, because they\'d never been told that there was a second one.', draw: () => half(nave(h2, 52), face(CHOIR, 8, 32, 156)) },
      { half: 1, cap: 'It was Will who took off his hat. He was only going to say a few words. A drop of rain went down the back of his neck.', draw: () => half(nave(h2, 53), man(86, 186, 2.4, { skin: '#84543a', c: ['#d6d0c0', '#a9a393'], legs: LEATH[1], hair: '#8c8b88', beard: '#8c8b88', arm: [20, -22], hold: at(0, 57, 1.1, paper) }), f('M100 58q-5 8 0 11q5 -3 0 -11Z', '#8fc0dc')) },
      { half: 1, say: 'Hang on. Who\'s doing the roof?', who: 'Will', draw: () => half(nave(h2, 54), face({ ...WILL, eyes: 'wide' }, 8, 32, 156)) },
      { half: 1, cap: 'They got the plans out. They went all through them, back to the first one, that\'s on goatskin. No one had put it in. They\'d each thought it was so big that somebody else must have mentioned it.', draw: () => half(wall(h2, H, 55), sheet(86, 100, 146, 160, [], { r: -3, c: ['#dfcfa4', '#a99766'] }), at(86, 112, 1, l('M-44 60V-10M44 60V-10M-20 60V-22M20 60V-22M-44 -10L-20 -22M44 -10L20 -22M-50 60H50M-32 60V20Q-32 10 -26 4M32 60V20Q32 10 26 4', '#5f4d2c', 2.2) + l('M-44 -16Q0 -84 44 -16', '#a3322e', 2, 0.9) + serif('?', 0, -34, 24, '#a3322e'), ' rotate(-3)')) },
      { half: 1, say: 'It\'d want to be lead. No, slate. Two hundred years? Call it four.', who: 'Queen Isbel', draw: () => half(nave(h2, 56), face({ ...ISBEL, brow: 'sly' }, 8, 32, 156)) },
      { move: 1, say: 'It was wrapped up in the blanket with it. White moves one little pawn. It goes one square, at the edge, and it stops there, and it tells the black horse to move along. It isn\'t much. That\'s how you do it. You only ever put in the one.', who: 'Queen Isbel', draw: () => wide(wall(W, H, 57), face({ ...ISBEL, brow: undefined }, 6, 26, 142), sheet(262, 104, 170, 112, [], { r: 2 }), at(262, 104, 1, serif('15. b3', 0, 14, 40, INK, ' font-weight="700"') + at(-66, -46, 0.55, plumb(70)) + l('M34 34L42 22L50 34', STONE[2], 2), ' rotate(2)')) }] },
  ];
};

const WORLDS = lights('scaffold', [['#b9b3a6', '#7f7a70'], ['#454b58', '#2a2f39']], [
  ['peckpeck', false, [90, 46, 13, '#f2f3ec'], ['#8fa0ae', '#b4bfc3', '#d8d9cd'], ['#93a0a8', '#76848e'], ['#8f8aa0', '#74708a', '#5b5a68', '#40434b']],
  ['bothatonce', false, [280, 54, 17, '#fff7dc'], ['#7f9cb3', '#aec4cb', '#e8e3c6'], ['#93a6a3', '#758a88'], ['#a08ba6', '#83708d', '#665873', '#483f54']],
  ['saints', false, [190, 108, 18, '#ffd8b0'], ['#79809a', '#b09fae', '#e8c6ac'], ['#8d889c', '#706c82'], ['#9a7f9b', '#7c647f', '#5f4d64', '#433849']],
  ['nightshift', true, [70, 58, 12, '#f0ecda'], ['#182030', '#2a3548', '#4b5769'], ['#363f50', '#282f3d'], ['#575168', '#443f55', '#333142', '#23232f']],
  ['tenoclock', false, [150, 38, 15, '#ffffff'], ['#a5b8c3', '#cbd5d2', '#ece8d8'], ['#a8b2b0', '#8a9694'], ['#a49cb0', '#878098', '#69657a', '#4c4b5a']],
]);
const heather = `<path d="M-14 0Q-17 -9 -8 -12Q0 -17 9 -12Q17 -8 14 0Z" fill="#6d5677"/><path d="M-9 -10l-2 -7M-3 -13l-1 -8M3 -13l2 -8M9 -10l4 -6" stroke="#a98bb0" stroke-width="3" stroke-linecap="round"/><path d="M5 -13Q17 -9 14 0H6Q10 -7 5 -13Z" fill="#4b3c56"/>`;
const block30 = `<path d="M-17 0V-17H12V0Z" fill="#cfc9ba"/><path d="M12 0V-17L19 -22V-6Z" fill="#8d897e"/><path d="M-17 -17L-9 -22H19L12 -17Z" fill="#e9e5da"/><path d="M-6 -4L-2 -13L2 -4" stroke="#8d897e" stroke-width="1.700" fill="none"/>`;
const head30 = `<path d="M-13 0Q-18 -16 -8 -25Q5 -31 13 -20Q17 -8 13 0Z" fill="#bdb7a8"/><path d="M5 -27Q14 -24 14 -14Q16 -6 13 0H5Q10 -12 5 -27Z" fill="#8d897e"/><path d="M-10 -15q3 -3 6 0M1 -15q3 -3 6 0M-5 -5q4 -2 8 0M-1 -14l-2 6h4" stroke="#5f5d57" stroke-width="1.600" fill="none"/><path d="M-13 -2Q-6 -6 0 -2T14 -2V0H-13Z" fill="#697052"/>`;
const scaff = `<path d="M-12 0V-42M12 0V-42M-12 -14H12M-12 -30H12M-12 -14L12 -30" stroke="#644a30" stroke-width="2.200"/><path d="M-16 -44H16V-40H-16Z" fill="#8a6a48"/><path d="M-6 -44V-52H4V-44Z" fill="#cfc9ba"/>`;
const ang30 = `<path d="M-5 -26Q-20 -38 -24 -22Q-22 -11 -6 -14ZM5 -26Q20 -38 24 -22Q22 -11 6 -14Z" fill="#bdb7a8"/><path d="M-6 -27Q0 -30 6 -27L11 0H-11Z" fill="#e4dfd2"/><path d="M2 -28L6 -27L11 0H4Z" fill="#bdb7a8"/><circle cx="0" cy="-34" r="6" fill="#e4dfd2"/><path d="M-6 -41Q0 -44 6 -41" stroke="#d8b863" stroke-width="1.600" fill="none"/>`;
const barrow = `<circle cx="-15" cy="-5" r="5" fill="none" stroke="#42301f" stroke-width="2.200"/><path d="M-13 -7L16 -12L24 -15M8 -11V0" stroke="#644a30" stroke-width="2.400" fill="none"/><path d="M-14 -20H12L6 -9H-9Z" fill="#8a6a48"/><path d="M-10 -20l3 -7h8l2 7ZM2 -20l2 -5h6l1 5Z" fill="#cfc9ba"/>`;
const PROPS = [[prop(15, heather, 1), 19, 24, 12], [prop(18, block30), 21, 24, 7], [prop(14, scaff), 18, 53, 4], [prop(14, head30), 18, 31, 4], [prop(13, ang30), 25, 46, 3], [prop(20, barrow), 26, 29, 3]];
const HORIZON = 'M-10 230V142L30 112L62 132L104 88L150 134L196 104L240 138L290 96L340 132L376 114L410 138V240H-10Z';
const beyond = (a, b) => `<path d="M104 88L150 134L128 138L112 116ZM290 96L340 132L316 138ZM196 104L240 138L216 138Z" fill="${b}" opacity=".6"/><g fill="none" stroke-width="3.400" opacity=".34">${BOW.map((c, i) => `<path d="M${60 + i * 3} 170A${132 - i * 3} ${124 - i * 3} 0 0 1 ${324 - i * 3} 170" stroke="${c}"/>`).join('')}</g><path d="M-10 164Q100 150 200 160T410 154V204H-10Z" fill="${b}" opacity=".55"/><path d="M330 152v-18h4v-7h3v7h9v-9h3v9h4v18Z" fill="${a}"/>`;
const PLACES = places(`
Peck, Peck | It isn't birds.
Both at Once | It's wet, and it's lovely.
No Roof | One thing at a time.
Low Saints | Mind your head. That was Saint Bartholomew.
Little Toes | There are ten. You can count them.
Can We Have It Back? | He'd like to know how it looked in the air.
Granddad's Nose | It's a good nose. It's been on four generations.
Will's Eyebrow | It's round the back. You need a ladder, and a head for heights.
It Would Know | That's what they're like.
A Fifteenth of an Inch | It's coming down.
The Dust | It's in the tea. It's in everything. They sweep the baby.
Paper Hats | It's yesterday's plans.
First Verse | It'd make you cry.
First Verse, Again | You'll have it by heart by Thursday.
The Quarry | They took a mountain out of it. They've put it over there.
A Hundred and Eighty Feet | Don't lean on that.
Saint Somebody | They've done the feet. The rest of him is under discussion.
Her Father's Wall | He took it down eleven times. It's a very good wall.
Pudding Stone | It's called that because it looks like one. There've been accidents.
Gargoyle, Early | It's more of a frog.
Gargoyle, Late | That's the tax man.
A Rainbow Ends Here | It's a bucket.
Hammer Before a Name | He's called Boy. He's done a lovely leaf.
Floor Up | It isn't here.
Floor Up, the Ninth Time | They found a very old sandwich.
A Cow Could Get Through | She did.
Signed For | It was in 'the usual place'.
Nobody Looked at Anybody | It's a skill.
A Good Room | It was her grandmother's.
Shin | There. Now you know.
Dusted | Somebody has been doing it on Fridays.
It's Heavy and It's Yours | That's a lot to say to a girl of nine.
Everyone's Faces | She couldn't do it to them.
On the Monday | They'd have got as far as their boots.
Buried under Chisels | It's so that they've got one with them.
What Would I Be For? | It's a draughty sort of question.
You Could Ask Them | She'd never thought of it.
Ten, and Raining | It's a lot of stairs.
It Went In | You could have heard it in Ashlar.
A Very Long Quiet | Somebody ought to say something.
Second Verse | They're making it up. It's coming on.
Down the Back of His Neck | It was the best drop of rain that ever fell on that moor.
Goatskin | It's the first plan. There's a chimney on it. Nobody knows why.
A Red Pencil | They've drawn it in, and they've put a question mark.
Lead or Slate? | There've been two fights already. It's wonderful.
Call It Four | She's had the first tile framed.
Two Views on Gutters | They've formed a society.
Wet Pews | Bring a hat. Bring one for the next four hundred years.
Boy's First Slate | It's on crooked. They're leaving it.
The Unfinished | They've kept the name.`);

const msn = f('M-16 -30L-14 -78Q0 -87 14 -78L18 -30Q0 -24 -16 -30Z', '#d6d0c0') + f('M4 -84Q11 -82 14 -78L18 -30Q12 -27 7 -27Z', '#a9a393') + f('M-10 -68H11L14 -24H-13Z', LEATH[0]) + f('M4 -68H11L14 -24H7Z', LEATH[1]) + l('M-10 -68L-5 -80M11 -68L8 -80', LEATH[1], 2) + dot(2, -95, 11, '#c79068') + dot(8, -96, 1.4, K) + f('M-8 -92Q2 -80 13 -92Q12 -82 3 -80Q-6 -82 -8 -92Z', '#65645f') + f('M-11 -99L-8 -117H12L15 -99Z', '#f4f0e4') + f('M5 -117H12L15 -99H7Z', '#cfc9b8') + l('M-10 -105H14', '#b5ae9b', 1.4) + l('M-8 -72L30 -56', '#d6d0c0', 8) + l('M12 -72L34 -86', '#a9a393', 7) + l('M27 -44L42 -128', WOOD[1], 4.4) + f('M26 -132L60 -126L57 -108L23 -114Z', STONE[2]) + f('M48 -128L60 -126L57 -108L45 -110Z', STONE[3]) + dot(31, -57, 4, '#c79068') + dot(35, -87, 4, '#c79068');
const WAR = {
  army: {
    foot: { gait: 'march', body: msn, legs: [[-6, -32, 32, 9, LEATH[1]], [8, -32, 32, 9, '#472d1b']] },
    flag: (s) => l('M0 0V-150', WOOD[2], 3.4) + f(`M0 -150Q24 ${-157 - s * 4} 52 ${-149 + s * 3}V${-103 + s * 3}Q24 ${-111 - s * 3} 0 -104Z`, '#e9e4d6') + at(26, -148 - s, 0.52, plumb(48)), dust: '#dcd6c8' },
  stone: ({ pawn, drum, ring, ball, box, cut, part, M, V, pole }) => [pawn(), drum(0.13, 0.165, 0.2, M(0, 1.1, 0, 0, 0, 0.04), 1, false, 4), ring(0.155, 0.014, M(0, 1.03, 0, Math.PI / 2, 0, 0), 0), box(0.035, 0.42, 0.3, M(0.19, 0.42, 0, 0, 0, 0.16), 2), ring(0.18, 0.02, M(0, 0.62, 0, Math.PI / 2, 0, 0), 2), pole(V(0.12, 0.36, 0.3), V(0.3, 1.36, 0.36), 0.026), box(0.36, 0.17, 0.17, M(0.31, 1.42, 0.365, 0, 0, -0.18), 0), box(0.03, 0.19, 0.19, M(0.14, 1.45, 0.365, 0, 0, -0.18), 1), ball(0.05, 0.16, 0.62, 0.31, 2), cut([[-0.1, -0.1], [0.1, -0.1], [0.14, 0.1], [-0.14, 0.1]], 0.12, M(-0.12, 0.13, -0.34, 0, 0.5, 0), 1), part(0.03, M(0.21, 0.52, -0.12), 3)],
  mat: [[0.062, 0.06, 0.066], [0.27, 0.265, 0.26], [0.8, 0.86, 1], [0.066, 0.07, 0.086], 0.72], best: 'rbr',
  lines: ['It isn\'t birds, sir. It\'s eleven thousand hammers.', 'Look out! It\'s a saint!', 'We\'ve been hit by an angel. Harris says that it was the most beautiful thing that\'s ever happened to him.', 'An old man\'s asked if we could move a bit to the left, so he can see the tower.', 'They\'re very strong. They\'ve been carrying mountains about.', 'It\'s stopped raining. No, it hasn\'t. There\'s a rainbow. Everybody\'s stopped to look.', 'They\'ve built a wall across the road. It took an hour. It\'s got windows in it.', 'We knocked the wall down. They thanked us. They weren\'t happy with it.', 'Venn\'s got a gargoyle of himself. It\'s very like. He isn\'t speaking to anyone.', 'We were creeping up on them, and the choir started. We were all in tears by the bridge.', 'They only fight until half past four.', 'One of them hit me, and then he asked if he could do it again, as it wasn\'t quite straight.', 'They\'ve dropped a line with a weight on it by the colonel. They say he leans.', 'The big machine\'s out. It\'s Saint Bartholomew again. Get down!', 'They\'ve carved our names over the ditch. It\'s ever so nicely done.', 'We\'ve taken the quarry. It\'s mostly a hole.', 'They\'re up on the scaffolding. They\'re not frightened of anything, except finishing.', 'We\'re in the big doorway. You have to take your hat off. You just do.', 'There aren\'t many of them left standing, but it\'s very well built, what\'s left.', 'She\'s come out with a mallet in one hand and a pencil in the other. I\'d watch the pencil.'],
};
const AIR = { n: 46, tones: ['#eef3f4', '#d2dce0'], born(p, w, h, first, rnd) { p.w = w; p.h = h; if (first && !AIR.arc) AIR.arc = p; p.arc = AIR.arc === p; if (p.arc) { p.x = w * 0.5; p.y = 0; p.life = 24; p.t = 0; return; } p.x = rnd(0, 1.05) * w; p.y = first ? rnd(0, 1) * h : -8; p.v = rnd(60, 105); p.a = rnd(0, 6); }, move(p, dt, wind, u) { if (p.arc) return; p.y += p.v * u * dt; p.x += (Math.sin(p.t * 1.3 + p.a) * 7 - 8 * wind) * u * dt; if (p.y > p.h + 8) p.y = -8; }, draw(g, p, u) { if (p.arc) { const q = Math.max(0, Math.sin((p.t / 24) * 6.283 - 0.6)); if (q < 0.02) return; const R = p.w * 0.62; g.lineWidth = 5.4 * u; BOW.forEach((c, i) => { g.strokeStyle = c; g.globalAlpha = 0.17 * q; g.beginPath(); g.arc(p.w * 0.56, p.h * 0.52, R - i * 5 * u, Math.PI, 6.283); g.stroke(); }); return; } g.globalAlpha = 0.42 * p.z; g.lineWidth = 0.9 * u; g.beginPath(); g.moveTo(p.x, p.y); g.lineTo(p.x + 0.8 * u, p.y - 5 * u); g.stroke(); } }; // drizzle, coming down as if it had all day; and every so often a rainbow, that comes up, and goes
const call = (tone, k) => { [0, 0.31, 0.52, 0.95, 1.12, 1.6, 1.85].forEach((d, i) => { tone({ freq: [2450, 2900, 2200, 3100, 2600, 2350, 2800][i], dur: 0.05, type: 'triangle', gain: 0.012, delay: d, slide: 0.94 }); tone({ freq: 1400, dur: 0.02, noise: true, gain: 0.007, delay: d }); }); if (k > 0.35) [[0, [262, 330, 392]], [0.9, [294, 349, 440]], [1.8, [330, 392, 494]], [2.7, [262, 330, 523]]].forEach(([d, ns]) => ns.forEach((q, j) => { tone({ freq: q, dur: 1.05, type: 'sine', gain: 0.008, delay: 2.1 + d }); tone({ freq: q * (1.004 + j * 0.002), dur: 1.05, type: 'triangle', gain: 0.0035, delay: 2.1 + d }); })); }; // chisels; and a choir, a long way in, doing the first verse
const LAND = { name: 'Karrowmoor', queen: 'Queen Isbel Karrow, the Stonewright', worlds: WORLDS, places: PLACES, seat: unfinished, seatW: 106, home: 'The Unfinished', kind: 'scaffold', props: PROPS, horizon: HORIZON, beyond, war: WAR, air: AIR, call };

return { LAND, STORY: KARROWMOOR };
})();

export const LAND31 = (() => {
// The thirty-first land: Redwater, where you arrive at the battle without your sword. King Dario, a town in a crack in the rock, and the one thing he's never been able to find.

const ROCK = ['#d9774c', '#b4532f', '#87391f', '#552214'], SKY = ['#e39a5e', '#efbb7b', '#f7dca6'], DUSK = ['#4a2438', '#8f3f3c', '#d9784a'], NIGHT = ['#2a1826', '#3f2230', '#5c2f30'], SCARF = ['#5e6f78', '#414f57', '#2b363d'], CREAM = ['#f3e6cb', '#d3bf98', '#a48e67'], SAGE = ['#8f9468', '#6a6f4a'], GOLD = '#e0b04c', LAMP = '#ffd38a', INK = '#2a1914';
const DARIO = { skin: 2, hair: 'long', tint: 'black', beard: 'stubble', brow: 'sly', chest: ['motley', SCARF, [ROCK[1], CREAM[0]]] };
const NAN = { skin: 1, hair: 'bun', tint: 'white', old: 1, specs: 1, round: 1, chest: ['tunic', ['#6f4f6b', '#50384e'], CREAM] };

const canyon = (w, h, seed = 3, sky = SKY) => { const R = rng(seed + 20); R(); const strata = (x0, x1, y0, c) => { let o = ''; for (let i = 1; i < 6; i++) { const y = y0 + i * h * 0.075; o += f(`M${x0} ${y}Q${(x0 + x1) / 2} ${y + 5 - R() * 9} ${x1} ${y + R() * 4}V${y + 5}Q${(x0 + x1) / 2} ${y + 8 - R() * 6} ${x0} ${y + 6}Z`, c, 0.6); } return o; }; return bands(w, h, sky, seed) + f(`M${w * 0.34} ${h * 0.62}V${h * 0.38}H${w * 0.38}V${h * 0.32}H${w * 0.5}V${h * 0.4}H${w * 0.54}V${h * 0.62}Z`, ROCK[0], 0.7) + f(`M-4 ${h * 0.7}V${h * 0.16}H${w * 0.12}L${w * 0.15} ${h * 0.24}H${w * 0.24}L${w * 0.28} ${h * 0.46}H${w * 0.33}L${w * 0.36} ${h * 0.7}Z`, ROCK[1]) + strata(-4, w * 0.24, h * 0.2, ROCK[2]) + f(`M${w * 0.6} ${h * 0.7}L${w * 0.64} ${h * 0.42}H${w * 0.7}L${w * 0.73} ${h * 0.2}H${w * 0.84}L${w * 0.86} ${h * 0.1}H${w + 4}V${h * 0.7}Z`, ROCK[1]) + strata(w * 0.75, w + 4, h * 0.18, ROCK[2]) + f(`M${w * 0.73} ${h * 0.2}L${w * 0.79} ${h * 0.24}L${w * 0.74} ${h * 0.7}H${w * 0.6}L${w * 0.64} ${h * 0.42}H${w * 0.7}Z`, ROCK[2], 0.55) + f(`M-4 ${h * 0.68}Q${w * 0.4} ${h * 0.63} ${w + 4} ${h * 0.68}V${h + 4}H-4Z`, ROCK[0]) + f(`M-4 ${h * 0.84}Q${w * 0.4} ${h * 0.79} ${w + 4} ${h * 0.85}V${h + 4}H-4Z`, '#c5653d') + scatter(0, h * 0.72, w, h * 0.26, Math.round(w / 26), seed, () => l('M-12 0h24', ROCK[2], 1.5, 0.5), { turn: 4 }) + scatter(0, h * 0.74, w, h * 0.22, Math.round(w / 50), seed + 3, () => l('M-4 0l-4 -7M0 0v-10M4 0l5 -6', SAGE[1], 1.8), { turn: 6 }); };
/** Inside: rock walls, somebody's curtains, somebody else's clock. */
const den = (w, h, seed = 4, lamp = 1) => { const R = rng(seed + 11); R(); let o = box(0, 0, w, h, ROCK[2]); for (let i = 0; i < 7; i++) o += f(`M-4 ${i * 30}Q${w * 0.5} ${i * 30 + 8 - R() * 16} ${w + 4} ${i * 30 + R() * 6}V${i * 30 + 12}Q${w * 0.5} ${i * 30 + 18 - R() * 10} -4 ${i * 30 + 13}Z`, i % 2 ? '#94452a' : '#7a321c'); const pics = Math.round(w / 60); for (let i = 0; i < pics; i++) { const x = (i + 0.5) * (w / pics) + (R() - 0.5) * 16, y = 26 + R() * 18, a = 12 + R() * 8, b = 10 + R() * 9, c = [['#5f8fbd', '#e8d9a6'], ['#6f8f58', '#cfe0ea'], ['#8571ab', '#f0c8a0'], ['#c9a04c', '#5b3a24']][(i + seed) % 4]; o += at(x, y, 1, box(-a - 3, -b - 3, a * 2 + 6, b * 2 + 6, [GOLD, '#4b3a2c', '#e8e2d2', '#7f8a86'][(i * 3 + seed) % 4]) + box(-a, -b, a * 2, b * 2, c[1]) + f(`M${-a} ${b}V${b * 0.3}Q${-a * 0.3} ${-b * 0.6} ${a * 0.2} ${b * 0.2}T${a} 0V${b}Z`, c[0]), ` rotate(${Math.round(R() * 10 - 5)})`); } return o + (lamp ? glow(w * 0.5, h * 0.5, h * 0.56, LAMP, 0.17) : ''); };
const pinch = (x, y, s, o = {}) => man(x, y, s, { skin: '#c79068', c: SCARF, legs: '#3a2a26', hair: '#2c2829', hat: f('M-10 -50Q-11 -61 0 -61Q11 -61 10 -50Q0 -54 -10 -50Z', ROCK[1]) + f('M-9 -38Q0 -33 9 -38L6 -30Q0 -27 -6 -30Z', ROCK[1]), ...o });
const sword = (x, y, s, r = 0) => at(x, y, s, f('M-2.500 0L-2 -44L0 -50L2 -44L2.500 0Z', '#dfe3e4') + f('M0 -50L2 -44L2.500 0H0Z', '#9aa4a8') + box(-9, 0, 18, 3.4, GOLD) + box(-1.8, 3, 3.6, 12, '#5a3a26') + dot(0, 17, 3, GOLD), ` rotate(${r})`);
const parcel = (x, y, s, r = 0, c = CREAM, rb = ROCK[1]) => at(x, y, s, f('M-26 -20H26V20H-26Z', c[0]) + f('M12 -20H26V20H12Z', c[1]) + l('M-4 -20V20M-26 0H26', rb, 4) + f('M-4 -20Q-20 -36 -18 -22ZM-4 -20Q12 -36 11 -22Z', rb), ` rotate(${r})`);
const hand = (c) => f('M-13 24Q-16 8 -22 0Q-27 -8 -21 -10Q-15 -10 -10 1L-11 -22Q-11 -28 -7 -28Q-3 -28 -3 -22L-2 -5V-29Q-2 -34 2 -34Q6 -34 6 -29V-5L9 -25Q10 -30 14 -29Q17 -28 17 -23L14 -3L19 -14Q22 -18 25 -16Q28 -14 25 -8L18 9L13 24Z', c);

/** Pocket. Every bit of it came from somewhere else. k = 0 … 1. */
function pocket(k = 1, lit = false) {
  const g = lit ? LAMP : '#3a1a14', R = rng(77); R(); let o = '<ellipse cx="0" cy="6" rx="108" ry="7" fill="#552214" opacity=".5"/>';
  const T = 40 + k * 88;
  o += f(`M-100 4L-92 ${-T * 0.5}L-78 ${-T * 0.62}L-70 ${-T * 0.9}L-44 ${-T}L-22 ${-T * 0.97}L-15 ${-T * 0.7}L-19 ${-T * 0.4}L-14 4Z`, ROCK[1]) + f(`M100 4L94 ${-T * 0.6}L80 ${-T * 0.7}L74 ${-T * 0.98}L48 ${-T * 1.04}L24 ${-T}L17 ${-T * 0.72}L22 ${-T * 0.42}L15 4Z`, ROCK[0]) + f(`M100 4L94 ${-T * 0.6}L80 ${-T * 0.7}L74 ${-T * 0.98}L60 ${-T}L66 4Z`, ROCK[1]) + f(`M-22 ${-T * 0.97}L-15 ${-T * 0.7}L-19 ${-T * 0.4}L-14 4H15L22 ${-T * 0.42}L17 ${-T * 0.72}L24 ${-T}Z`, lit ? '#6b2c1a' : '#3a1712');
  for (let i = 1; i < 5; i++) o += l(`M-94 ${-T * 0.2 * i + 2}q34 ${-4 + i} ${74 - i * 2} 0M22 ${-T * 0.2 * i - 2}q34 4 ${72 - i * 3} 0`, ROCK[2], 2.2, 0.6);
  const COL = ['#4f7394', '#6f8f58', '#8c2f3a', '#e0b04c', '#8571ab', '#5e6f78', '#d9cdb2'];
  const hole = (x, y, w, h, i) => { const c = COL[i % 7], arch = i % 3 === 0; return (arch ? f(`M${x - w - 1.6} ${y}V${y - h * 0.6}Q${x} ${y - h * 1.4} ${x + w + 1.6} ${y - h * 0.6}V${y}Z`, c) + f(`M${x - w} ${y}V${y - h * 0.58}Q${x} ${y - h * 1.2} ${x + w} ${y - h * 0.58}V${y}Z`, g) : box(x - w - 1.6, y - h - 1.6, w * 2 + 3.2, h + 1.6, c) + box(x - w, y - h, w * 2, h, g)) + (i % 2 ? box(x - w - 2.6, y, w * 2 + 5.2, 1.8, CREAM[1]) : ''); };
  const at2 = [[-34, 0.14, 0], [36, 0.16, 0], [-58, 0.12, 0.3], [60, 0.14, 0.3], [-40, 0.36, 0.3], [42, 0.4, 0.3], [-72, 0.32, 0.6], [74, 0.4, 0.6], [-34, 0.6, 0.6], [36, 0.64, 0.6], [-56, 0.56, 0.6], [58, 0.66, 0.6], [-42, 0.82, 0.85], [46, 0.86, 0.85], [-62, 0.76, 0.85], [68, 0.86, 0.85]];
  at2.forEach(([x, q, need], i) => { if (k >= need) o += hole(x, -T * q + 2, 4 + (i % 3), 9 + (i % 2) * 3, i + 2); });
  o += box(-9, -21, 18, 25, '#4f7394') + box(-7, -19, 14, 23, g) + f('M-7 -19H1V4H-7Z', '#6f8f58') + dot(-1, -7, 1, GOLD) + f('M-13 -21L0 -29L13 -21Z', '#d9cdb2');
  if (k > 0.25) o += l(`M-18 ${-T * 0.36}Q0 ${-T * 0.3} 20 ${-T * 0.38}`, INK, 1) + [[-10, '#f3e6cb'], [-3, '#8c2f3a'], [5, '#5f8fbd'], [12, '#e0b04c']].map(([x, c]) => f(`M${x - 3} ${-T * 0.33}h6v7l-3 -1.500l-3 1.500Z`, c)).join('') + l(`M-26 4L-28 ${-T * 0.3}M-22 4L-24 ${-T * 0.3}`, CREAM[2], 1.2) + l([1, 2, 3, 4, 5].map((i) => `M${-26 - i * 0.3} ${4 - i * T * 0.055}h4`).join(''), CREAM[2], 1.1);
  if (k > 0.55) o += l(`M-17 ${-T * 0.62}Q0 ${-T * 0.56} 18 ${-T * 0.64}M-16 ${-T * 0.78}H18`, INK, 1) + box(-16, -T * 0.78, 34, 2.6, CREAM[2]) + [-8, 0, 8].map((x) => dot(x, -T * 0.575, 2, lit ? LAMP : '#d9784a')).join('') + f(`M28 ${-T * 1.0}h9v-13h-9Z`, '#8d897e') + l(`M32 ${-T * 1.0 - 13}q5 -8 0 -14t3 -12`, '#f7dca6', 3.4, 0.4) + f(`M-62 ${-T * 0.95}q4 -11 9 0Z`, '#dfe3e4');
  if (k > 0.8) o += l(`M-36 ${-T}V${-T - 32}`, '#4b3a2c', 2) + f(`M-36 ${-T - 32}q15 -4 32 1v23q-16 -5 -32 0Z`, ROCK[1]) + at(-20, -T - 18, 0.3, hand(CREAM[0])) + f(`M54 ${-T * 1.03}v-10l8 -8l8 8v10Z`, '#cfe3de') + f(`M62 ${-T * 1.03 - 18}l8 8v10h-5v-10Z`, '#9fc6c4');
  return at(0, 0, 0.9, o + f('M-104 9Q-60 1 -16 5H18Q64 0 106 9Z', ROCK[2], 0.6));
}

const REDWATER = (panel) => {
  const W = 360, H = 200, h2 = 172, wide = (...p) => panel(W, ...p), half = (...p) => panel(h2, ...p);
  return [
    { id: '31-open', at: 30001, title: 'Redwater', opening: true, page: [
      { cap: 'It was red. The road was red and the walls were red, and the sun came in sideways along the bottom. He\'d got a hat on when he went in. He\'d got gloves on, and a sword, and a nice brown horse.', draw: () => wide(canyon(W, H, 3), at(272, 142, 0.68, pocket(1)), at(80, 168, 0.92, f('M-26 0L-25 -30Q-28 -46 -10 -46H14L22 -62Q28 -70 36 -64L44 -48L38 -42L30 -47Q28 -34 22 -28L23 0H16L14 -24H-14L-18 0Z', '#7a4a30') + f('M-26 0L-25 -30Q-10 -24 22 -28L23 0H16L14 -24H-14L-18 0Z', '#52301e') + l('M-26 -40Q-36 -34 -34 -14', '#52301e', 5)), at(80, 142, 1.02, king(0, 0, 1)), l('M60 172L4 188M90 172L30 192', ROCK[3], 5, 0.35)) },
      { half: 1, cap: 'There was nobody about. He heard somebody\'s foot, once. It was the sort of noise a cat makes when it\'s being polite.', draw: () => half(canyon(h2, H, 5, DUSK), f('M118 204V120Q118 104 130 104Q142 104 142 120V204Z', K, 0.55), dot(130, 94, 10, K, 0.55), f('M20 190Q30 180 44 186Q50 192 40 196H24Z', ROCK[3]), king(66, 190, 1.7)) },
      { half: 1, cap: 'When he got to the end of it he was on foot, and his ears were cold.', draw: () => half(canyon(h2, H, 6), at(86, 190, 2.3, f('M-9 0L-10 -26Q-8 -38 0 -38Q9 -38 10 -26L9 0Z', '#f1ece0') + f('M3 -37Q9 -36 10 -26L9 0H3Q7 -20 3 -37Z', '#c9c4b5') + dot(0, -44, 6.5, '#d9a98a') + f('M-6.500 -45Q-8 -53 0 -53Q8 -53 6.500 -45Q4 -49 0 -49T-6.500 -45Z', '#5d3f2a') + dot(-2.5, -44, 0.9, K) + dot(2.5, -44, 0.9, K) + l('M-6 -24Q-10 -16 -4 -13M7 -24Q10 -16 4 -13', '#d9a98a', 4))) },
      { half: 1, say: 'Where\'s my sword?', who: 'Bram, to four thousand men in their socks', draw: () => half(canyon(h2, H, 7), [[22, 128], [46, 122], [70, 128], [94, 122], [118, 128], [142, 122], [34, 176], [66, 180], [98, 180], [132, 176]].map(([x, y], i) => man(x, y, i < 6 ? 0.95 : 1.5, { skin: ['#d9a882', '#84543a', '#e6bd9c', '#c79068'][i % 4], c: ['#f1ece0', '#c9c4b5'], legs: i % 3 ? '#e8c9ae' : '#b9cbd4', arm: i % 4 === 1 ? [3, -40] : null })).join('')) }] },
    { id: '31-town', at: 30200, title: 'Pocket', page: [
      { cap: 'The town was up a crack in the rock. It had been furnished by somebody with very good taste, and it was other people\'s. There were two hundred doors, and none of them matched. One of them was off a church.', draw: () => wide(box(0, 0, W, H, ROCK[3]), f('M0 0H112Q96 60 118 110T96 204H0Z', ROCK[1]) + f('M360 0H250Q268 70 246 120T268 204H360Z', ROCK[0]), box(112, 0, 138, H, '#6b2c1a', 0.7), glow(180, 110, 90, LAMP, 0.16), [[28, 70, '#4f7394'], [68, 74, '#e0b04c'], [26, 142, '#6f8f58'], [70, 146, '#8c2f3a'], [290, 66, '#d9cdb2'], [332, 72, '#8571ab'], [292, 140, '#8c2f3a'], [334, 144, '#4f7394']].map(([x, y, c], i) => (i % 2 ? f(`M${x - 13} ${y}V${y - 26}Q${x} ${y - 44} ${x + 13} ${y - 26}V${y}Z`, c) : box(x - 12, y - 36, 24, 36, c)) + dot(x + 7, y - 15, 1.7, GOLD) + box(x - 17, y, 34, 4, CREAM[2])).join(''), l('M104 60Q180 84 258 56', INK, 1.4) + [[130, '#f3e6cb'], [152, '#8c2f3a'], [176, '#f3e6cb'], [200, '#5f8fbd'], [226, '#e0b04c']].map(([x, c]) => f(`M${x - 8} 70h16v20l-8 -5l-8 5Z`, c)).join(''), pinch(160, 196, 1.5, { arm: [16, -28], hold: at(0, 0, 0.5, sword(0, 0, 1, 40)) }), pinch(206, 192, 1.35, { flip: 1, skin: '#84543a', arm: [16, -30], hold: f('M-10 0L-12 -10L-5 -4L0 -13L5 -4L12 -10L10 0Z', GOLD) })) },
      { half: 1, say: 'You came! I\'d have sent a card. I\'ve got one of yours somewhere. Do you like the clock? It\'s your cousin\'s.', who: 'King Dario', draw: () => half(den(h2, H, 12), face(DARIO, 8, 32, 156)) },
      { half: 1, say: 'I haven\'t got a cousin.', who: 'Bram', draw: () => half(den(h2, H, 13), at(86, 0, 1, ''), bust(11, 'think', 8, 30, 156)) },
      { half: 1, say: 'Then somebody\'s going to be very glad to hear about you.', who: 'King Dario', draw: () => half(den(h2, H, 14), face(DARIO, 8, 32, 156, 1)) },
      { half: 1, cap: 'He was a good host. He gave Bram a drink. It was in one of Bram\'s own mugs, from home, with the chip in it.', draw: () => half(den(h2, H, 15), box(-4, 154, 180, 50, '#5b3a24'), box(-4, 150, 180, 6, '#7a4f30'), at(86, 150, 3, f('M-12 0V-22H11V0Z', '#8fa3aa') + f('M4 0V-22H11V0Z', '#6b7f88') + l('M11 -18q9 2 0 12', '#8fa3aa', 3) + f('M-6 -22L-3 -18L1 -22Z', ROCK[2]) + l('M-12 -14H11', CREAM[0], 1.6)), l('M80 74q-7 -9 0 -17t0 -16M96 78q-7 -9 0 -17t0 -16', '#fff', 2.4, 0.4)) }] },
    { id: '31-cards', at: 30400, title: 'Many happy returns', page: [
      { cap: 'He\'d got something from every king on the map. There was a violin, and nobody had reported it. There was a goose\'s crown, and a gargoyle\'s ear, and one left boot. Each thing had a label on it, with a date.', draw: () => wide(den(W, H, 21), box(14, 104, 332, 7, '#5b3a24'), box(14, 176, 332, 7, '#5b3a24'), at(52, 94, 0.92, f('M-9 22Q-19 14 -12 3Q-7 0 -12 -6Q-14 -18 0 -19Q14 -18 12 -6Q7 0 12 3Q19 14 9 22Q0 27 -9 22Z', '#8a5a36') + f('M-2 -46H2L3 2H-3Z', K) + l('M-1 -42V17M1 -42V17', '#e8dfc8', 0.6)), at(118, 104, 1, f('M-20 0L-24 -20L-11 -10L0 -27L11 -10L24 -20L20 0Z', GOLD) + f('M-20 0H20V-5H-20Z', '#a57c34')), at(182, 104, 1, f('M-14 0Q-20 -20 -6 -28Q12 -30 14 -12Q8 -8 10 0Z', '#bdb7a8') + l('M-4 -18Q6 -20 4 -8', '#8d897e', 3)), at(246, 104, 1, f('M-10 -34H6V-12Q24 -10 25 0H-10Z', '#4b3a2c') + f('M-10 -2H25V2H-10Z', K)), at(308, 104, 1, box(-15, -34, 30, 34, '#8c2f3a') + dot(0, -18, 11, '#fbf4e2') + l('M0 -18V-26M0 -18L6 -15', K, 1.8)), at(56, 176, 1, f('M-22 0Q-26 -24 0 -26Q26 -24 22 0Z', '#5f8fbd') + l('M-20 -8H20M-14 -26Q0 -40 14 -26', '#3f6485', 3)), at(126, 176, 1, box(-3, -40, 6, 40, GOLD) + box(-13, -4, 26, 4, GOLD) + f('M0 -42Q-6 -50 0 -58Q6 -50 0 -42Z', '#f6b344')), at(196, 176, 1, box(-20, -28, 40, 28, '#e8e2d2') + l('M-14 -20H14M-14 -14H14M-14 -8H6', '#8d897e', 1.6)), at(262, 176, 1, f('M-16 0L-10 -34H10L16 0Z', '#cfe3de') + l('M-10 -34H10', '#9fc6c4', 3)), at(320, 176, 1, dot(0, -13, 13, '#dfe3e4') + dot(-4, -17, 4, '#fff')), [[60, 114], [126, 114], [190, 114], [254, 114], [316, 114], [64, 186], [134, 186], [204, 186], [270, 186]].map(([x, y]) => l(`M${x - 4} ${y - 12}L${x} ${y - 4}`, CREAM[2], 1) + box(x - 6, y - 4, 13, 8, CREAM[0])).join('')) },
      { half: 1, say: 'It all goes back. You take something from a man that he\'s stopped looking at. He goes mad. He looks everywhere. And then on his birthday, there it is.', who: 'King Dario', draw: () => half(den(h2, H, 22), face(DARIO, 8, 32, 156)) },
      { half: 1, say: 'They weep, you know. Over a spoon. They\'d had it thirty years, and they\'d never been so pleased with it.', who: 'King Dario', draw: () => half(den(h2, H, 23), face({ ...DARIO, brow: undefined }, 8, 32, 156, 1)) },
      { half: 1, say: 'You could ask them if they minded.', who: 'Bram', draw: () => half(den(h2, H, 24), bust(11, 'idle', 8, 30, 156)) },
      { half: 1, cap: 'There was one hook with nothing on it. It had a label, though. The label only said "?"', draw: () => half(den(h2, H, 25, 0), glow(86, 100, 70, LAMP, 0.2), l('M86 62V80Q86 92 76 90Q70 87 73 80', '#4b4a46', 4), dot(86, 60, 5, '#4b4a46'), at(98, 126, 1.5, l('M-8 -22L-2 -10', CREAM[2], 1.4) + f('M-18 -10H14L20 0L14 12H-18Z', CREAM[0]) + serif('?', -2, 8, 18, INK))) }] },
    { id: '31-hook', at: 30600, title: 'The empty hook', page: [
      { half: 1, say: 'I\'ve been after it since I was twelve. It\'s the only thing in the world that nobody\'s ever missed. There were fifty-two of them, you see. Everyone says it was fifty-one.', who: 'King Dario', draw: () => half(den(h2, H, 31), face({ ...DARIO, brow: undefined }, 8, 32, 156)) },
      { cap: 'He\'d had a look at every one of the others. He\'d only borrowed them, for a night. He\'d held them up to a candle. There was something on the back that you couldn\'t see in the daytime. It said the same on all of them. It said that there was more to come.', draw: () => wide(box(0, 0, W, H, '#1f1012'), glow(120, 112, 100, '#ffb45c', 0.24), at(116, 190, 2.1, f('M-9 0H9L6 -4H-6Z', '#8a6a35') + f('M-4 -4H4V-24H-4Z', '#e9dfc4') + f('M0 -25Q-6 -32 0 -46Q6 -32 0 -25Z', '#f6b344')), sheet(196, 94, 178, 116, [], { r: -4, c: ['#f0c98a', '#b88a4e'] }), at(196, 94, 1, serif('To be continued', 0, 4, 21, '#8a5a24', ' font-style="italic" opacity=".75"') + l('M-60 26Q0 32 62 24', '#8a5a24', 1.4, 0.6), ' rotate(-4)'), at(322, 204, 1.6, f('M-26 0L-20 -26L-40 -52L-34 -58L-10 -38L-2 -40Q14 -36 16 -18V0Z', '#c79068'))) },
      { half: 1, say: 'All but the last. It wouldn\'t, would it? The last one would say how it ends.', who: 'King Dario', draw: () => half(den(h2, H, 33), face(DARIO, 8, 32, 156)) },
      { half: 1, cap: 'Bram didn\'t say anything. He put his hand to his coat, on the left. He did it without thinking. It was a very small thing to do in front of the best thief in the world.', draw: () => half(den(h2, H, 34), king(86, 190, 2.5, { arm: [2, -24] })) }] },
    { id: '31-back', at: 30800, title: 'Put back', page: [
      { half: 1, cap: 'He woke up at four in the morning. There was somebody sitting on the end of the bed.', draw: () => half(box(0, 0, h2, H, NIGHT[0]), f('M100 -4H150L176 60V204H70Z', '#5b6b8a', 0.18), f('M-4 204V156Q80 138 176 160V204Z', '#5e6f78'), man(118, 164, 2.1, { sit: 1, flip: 1, skin: '#a97350', c: SCARF, hair: '#1a1718' })) },
      { cap: 'It was lying on the blanket between them. The seal was black. It was older than the house. He\'d only ever seen it in a drawing, he said, and the drawing had been burned.', draw: () => wide(box(0, 0, W, H, NIGHT[1]), f('M200 -4H290L330 204H130Z', '#8fa3c0', 0.16), f('M-4 204V120Q180 92 364 122V204Z', '#5e6f78') + l('M-4 150Q180 124 364 152M-4 182Q180 158 364 184', '#414f57', 4), at(180, 124, 1.05, envelope(), ' rotate(-6)'), glow(180, 124, 60, '#ffe2b0', 0.1)) },
      { half: 1, say: 'It was in your coat! It\'s been in your coat! I had your trousers off you, and I never thought of your coat.', who: 'King Dario, whispering', draw: () => half(box(0, 0, h2, H, NIGHT[1]), f('M30 -4H110L140 204H0Z', '#8fa3c0', 0.14), face({ ...DARIO, brow: undefined, eyes: 'wide' }, 8, 32, 156)) },
      { half: 1, say: 'Are you going to take it?', who: 'Bram', draw: () => half(box(0, 0, h2, H, NIGHT[1]), f('M60 -4H140L170 204H30Z', '#8fa3c0', 0.14), bust(11, 'idle', 8, 30, 156)) },
      { half: 1, say: 'I did take it. I had it for an hour. I sat out on the step with it.', who: 'King Dario', draw: () => half(box(0, 0, h2, H, NIGHT[1]), f('M30 -4H110L140 204H0Z', '#8fa3c0', 0.14), face({ ...DARIO, brow: undefined, eyes: 'tired' }, 8, 32, 156, 1)) },
      { half: 1, say: 'If I open it, I\'ve nothing to look for. If I keep it, you\'d miss it. So it\'s no good to me, is it? Don\'t you ever do that thing with your hand again.', who: 'King Dario', draw: () => half(box(0, 0, h2, H, NIGHT[1]), f('M30 -4H110L140 204H0Z', '#8fa3c0', 0.14), face({ ...DARIO, brow: undefined }, 8, 32, 156)) }] },
    { id: '31-tuesday', at: 31000, title: 'Tuesday', page: [
      { cap: 'It\'s an odd sort of war if they\'ve got your sword. They fought with tent poles and a soup ladle. Dario\'s lot had never been hit with anything they hadn\'t already stolen. By Monday it was over, and he shook hands on it, and Bram counted his fingers.', draw: () => wide(canyon(W, H, 51, DUSK), man(84, 188, 1.7, { skin: '#d9a882', c: ['#f1ece0', '#c9c4b5'], legs: '#e8c9ae', arm: [20, -44], hold: l('M-6 14L24 -34', '#a98a5c', 4) }), man(128, 184, 1.5, { skin: '#84543a', c: ['#f1ece0', '#c9c4b5'], legs: '#b9cbd4', arm: [20, -42], hold: l('M0 6L12 -26', '#9aa4a8', 3) + f('M6 -26Q14 -40 22 -28Q18 -18 6 -26Z', '#9aa4a8') }), pinch(226, 188, 1.7, { flip: 1, arm: [14, -46], hold: l('M0 0L-22 -24', '#dfe3e4', 3.4) }), pinch(276, 184, 1.5, { flip: 1, skin: '#84543a', arm: [-14, -30], hold: f('M-9 -6H9L6 8H-6Z', '#9aa4a8') }), pinch(320, 188, 1.6, { flip: 1, skin: '#e6bd9c', arm: [14, -46], arm2: [-14, -46] })) },
      { half: 1, say: 'Don\'t go yet. It\'s Tuesday tomorrow. It\'s your birthday.', who: 'King Dario', draw: () => half(den(h2, H, 52), face(DARIO, 8, 32, 156)) },
      { half: 1, say: 'I haven\'t got one. Nobody ever wrote it down.', who: 'Bram', draw: () => half(den(h2, H, 53), bust(11, 'think', 8, 30, 156)) },
      { half: 1, cap: 'They had, though. It was in the parish book. Somebody had taken the parish book. It said Bram, and it said a boy, and it said that he\'d been very loud.', draw: () => half(den(h2, H, 54, 0), at(86, 112, 1.1, f('M-70 -50Q-34 -60 0 -50Q34 -60 70 -50V50Q34 40 0 50Q-34 40 -70 50Z', '#e9dab4') + f('M0 -50Q34 -60 70 -50V50Q34 40 0 50Z', '#cdb98a') + l('M0 -50V50', '#8c7a56', 2) + l('M-60 -32Q-34 -38 -10 -32M-60 -20Q-34 -26 -10 -20M-60 28Q-34 22 -10 28M10 -32Q34 -38 60 -32M10 28Q34 22 60 28', '#a08c5e', 1.4) + serif('Bram. A boy.', 35, -6, 9.5, INK, ' font-style="italic"') + serif('Tues. Very loud.', 35, 9, 8, INK, ' font-style="italic"'))) },
      { cap: 'They gave him a party. There was a guitar. There was a cake, and it was from Amberley, and it wasn\'t bad. Then everybody in Pocket got in a line, and one at a time they gave the whole army its trousers back, with a bow on.', draw: () => wide(den(W, H, 55), l('M10 22Q90 48 180 26T350 24', INK, 1.4), [[40, 33], [84, 39], [130, 35], [180, 26], [226, 24], [276, 28], [322, 26]].map(([x, y], i) => f(`M${x - 7} ${y}h14l-7 14Z`, [GOLD, '#5f8fbd', '#8c2f3a', '#6f8f58'][i % 4])).join(''), at(180, 176, 1, table(120, -30, ['#7a4f30', '#5b3a24']) + f('M-30 -30V-54Q0 -62 30 -54V-30Z', '#f6ecd6') + f('M-30 -54Q0 -46 30 -54Q0 -64 -30 -54Z', '#e58a7c') + f('M-30 -44Q-24 -36 -18 -44T-6 -44T6 -44T18 -44T30 -44V-49H-30Z', '#e58a7c') + l('M0 -60V-72', '#5f8fbd', 3) + f('M0 -73Q-4 -78 0 -86Q4 -78 0 -73Z', '#f6b344')), king(104, 190, 1.7, { arm: [18, -34] }), pinch(262, 188, 1.6, { flip: 1, arm: [18, -26], hold: parcel(0, 0, 0.5) }), pinch(304, 184, 1.45, { flip: 1, skin: '#84543a', arm: [18, -26], hold: parcel(0, 0, 0.42, 0, ['#8fb0c9', '#66879f'], GOLD) }), pinch(340, 188, 1.5, { flip: 1, skin: '#e6bd9c', arm: [18, -26], hold: parcel(0, 0, 0.42) }), man(40, 188, 1.6, { sit: 1, dress: 1, skin: '#d9a882', c: ['#6f4f6b', '#50384e'], hair: '#dedbd2', arm: [12, -24], hold: at(-4, 0, 1, f('M-12 8Q-18 0 -10 -4Q-4 -6 -2 -2Q4 -8 8 -2Q10 8 0 10Z', '#b9793f') + l('M6 -2L26 -16', '#5b3a24', 3.4) + dot(-2, 3, 2.4, INK)) })) },
      { half: 1, say: 'He\'s never put a thing back early before, dear. He must like you ever so much.', who: 'Dario\'s nan', draw: () => half(den(h2, H, 56), face(NAN, 8, 32, 156)) },
      { move: 1, say: 'This one\'s mine. I didn\'t take it, I was born to it. It\'s the only thing in the house that is. Black\'s horse takes the bishop, and it isn\'t even sorry. It knows that it\'ll get caught. It just couldn\'t leave it there.', who: 'King Dario', draw: () => wide(den(W, H, 57), face(DARIO, 6, 26, 142), sheet(262, 104, 170, 112, [], { r: 4 }), at(262, 104, 1, serif('15... Nxe3', 0, 4, 34, INK, ' font-weight="700"') + at(0, 38, 0.5, hand(ROCK[1])), ' rotate(4)'), l('M190 44Q196 34 204 48', INK, 1.4), at(192, 54, 0.8, f('M-14 -7H10L16 0L10 7H-14Z', CREAM[1]))) }] },
  ];
};

const WORLDS = lights('pocket', [['#e0a070', '#9c5a38'], ['#4a2a2e', '#2a171c']], [
  ['sideways', false, [40, 104, 20, '#fff0c4'], ['#e08a52', '#eeb374', '#f8dda4'], ['#c56a42', '#a04f30'], ['#d2744a', '#b05532', '#853d24', '#582717']],
  ['footsteps', true, [250, 52, 12, '#ffeccb'], ['#241527', '#4a2436', '#8a4540'], ['#5a2c30', '#402026'], ['#7a3d30', '#5c2d28', '#432122', '#2c181c']],
  ['socks', false, [170, 40, 16, '#fffaf0'], ['#b9a58f', '#dcc3a0', '#f3e0bb'], ['#c08a68', '#a06c4e'], ['#d68c62', '#b86b45', '#8f4e32', '#613322']],
  ['guitar', false, [290, 112, 24, '#ffb25e'], ['#6b2c3c', '#b84f3e', '#ef9a56'], ['#8f3f38', '#6d2f2f'], ['#b0502f', '#8a3b27', '#642b21', '#411d1a']],
  ['tuesday', true, [90, 44, 14, '#fff3d8'], ['#1f2238', '#4c3a52', '#a06250'], ['#5e3a44', '#452b36'], ['#94503a', '#703a30', '#502a29', '#341d20']],
]);
const butte = `<path d="M-19 0L-15 -20L-11 -22L-10 -38L8 -40L10 -24L15 -21L19 0Z" fill="#d9774c"/><path d="M8 -40L10 -24L15 -21L19 0H6L4 -24L1 -39Z" fill="#b4532f"/><path d="M-16 -13H16M-11 -28H9" stroke="#87391f" stroke-width="1.700" opacity=".7"/>`;
const sage31 = `<path d="M-14 0Q-18 -9 -9 -13Q0 -19 10 -13Q18 -8 14 0Z" fill="#8f9468"/><path d="M5 -15Q17 -9 14 0H5Q9 -8 5 -15Z" fill="#6a6f4a"/><path d="M-8 -5l-3 -7M-1 -4l0 -10M6 -4l4 -7" stroke="#aeb384" stroke-width="1.500"/>`;
const agave = `<path d="M0 0Q-12 -5 -20 -17Q-8 -13 -2 -5Q-9 -18 -10 -29Q0 -19 1 -5Q4 -18 12 -28Q13 -15 5 -4Q12 -12 22 -14Q13 -3 0 0Z" fill="#7f9a86"/><path d="M1 -5Q4 -18 12 -28Q13 -15 5 -4Q12 -12 22 -14Q13 -3 0 0Z" fill="#5c7565"/><path d="M0 -8V-46" stroke="#a48e67" stroke-width="2"/><path d="M-5 -40h10M-4 -45h8" stroke="#e0b04c" stroke-width="3" stroke-linecap="round"/>`;
const door31 = `<path d="M-10 0V-28Q0 -40 10 -28V0Z" fill="#4f7394"/><path d="M3 -35Q8 -32 10 -28V0H3Z" fill="#38546e"/><circle cx="5" cy="-13" r="1.500" fill="#e0b04c"/><path d="M-10 -20H10M-10 -8H10" stroke="#2f475c" stroke-width="1.200"/>`;
const parc = `<path d="M-13 0V-15H8V0Z" fill="#f3e6cb"/><path d="M8 0V-15L14 -19V-5Z" fill="#a48e67"/><path d="M-13 -15L-7 -19H14L8 -15Z" fill="#fff6e0"/><path d="M-3 0V-15L3 -19M-13 -8H8L14 -12" stroke="#b4532f" stroke-width="2.200" fill="none"/><path d="M0 -17Q-9 -26 -8 -18ZM0 -17Q9 -27 9 -19Z" fill="#b4532f"/>`;
const standl = `<path d="M-1.200 0V-34H1.200V0Z" fill="#e0b04c"/><path d="M-8 0Q0 -5 8 0Z" fill="#a57c34"/><path d="M-13 -32L-7 -50H7L13 -32Z" fill="#8c2f3a"/><path d="M3 -50H7L13 -32H6Z" fill="#642029"/><path d="M-13 -32Q0 -28 13 -32" stroke="#e0b04c" stroke-width="1.800" fill="none"/>`;
const PROPS = [[prop(15, sage31, 1), 19, 20, 11], [prop(19, butte), 21, 42, 7], [prop(15, agave, 1), 23, 49, 5], [prop(11, door31), 13, 38, 3], [prop(13, parc), 16, 28, 3], [prop(10, standl), 15, 52, 2]];
const HORIZON = 'M-10 230V118H28L34 132H58L64 148H140L146 124H188L194 148H236L242 110H262L266 98H330L336 116H356L362 136H410V240H-10Z';
const beyond = (a, b) => `<path d="M-10 128H30M-10 138H52M148 134H188M244 120H360M242 134H362" stroke="${b}" stroke-width="3" opacity=".6"/><path d="M78 150V128H84V120H96V112H112V122H118V150H108V138Q100 128 94 138V150Z" fill="${b}" opacity=".85"/><path d="M-10 166Q90 154 200 162T410 156V204H-10Z" fill="${b}" opacity=".5"/><circle cx="300" cy="128" r="1.500" fill="#ffd38a"/><circle cx="312" cy="138" r="1.500" fill="#ffd38a"/><circle cx="290" cy="142" r="1.500" fill="#ffd38a"/><path d="M296 150V104L302 98L306 104L304 150Z" fill="${a}" opacity=".6"/>`;
const PLACES = places(`
In Sideways | It gets in your eyes. That's when they do it.
Nobody About | There were nine of them.
A Polite Foot | He's sorry. There was a loose stone.
Where's My Hat? | It's having a lovely time.
Gloves, Too | He was wearing them!
On Foot | It was a very nice horse.
In Their Socks | They can keep the socks. They're not monsters.
Two Hundred Doors | Knock on that one. It's a cupboard. It used to be a bishop's.
The Church Door | They pray at a hole now. They say it's fresher.
Your Cousin's Clock | It's five minutes slow. He's early for everything these days.
One of Your Own Mugs | That's your chip.
Nan's Front Room | Wipe your feet. That rug's from a palace.
The School for Fingers | You've got to ring the bell without ringing it.
Hands, Please | Put them where I can see them. No, the other two.
Label Street | It's all got a date on.
Reported Missing | There were four hundred posters. They've hung them up. They're good.
Not Reported Missing | It's the violin. They've even had a thank-you letter.
Stopped Looking At | You've got something like that at home. Go and check.
Over a Spoon | He cried for an hour. It wasn't even silver.
Lookout | He's looking at you. He's got a watch now.
Left Hand | It doesn't know.
Right Hand | It's got your wallet.
A Loose Button | It's his way of saying hello.
Rope Ladder | It's from a pirate. He's seventy-five.
Slot Canyon | Breathe in. That was your belt.
The Empty Hook | They dust it.
Since He Was Twelve | It started with a gap in a list.
Fifty-One, Everyone Says | He can count, though.
Borrowed for a Night | They were back by breakfast.
Held Up to a Candle | Mind the corner.
More to Come | It's on the back of every one.
On the Left | He's going to have to stop doing that.
Four in the Morning, Redwater | There's somebody on the bed.
On the Step | He was an hour. He turned it over twice.
You'd Miss It | That's the whole of the rules, really.
Same Day | It's never been done before. They're talking about it at the pump.
Poles and a Ladle | You use what you've got left.
Count Your Rings | There were four. There are five. He's got muddled.
A Handshake | That's your watch.
The Parish Book | It was in the kitchen, propping the window.
Very Loud | It was underlined.
Tuesday, Redwater | It's a good day for it.
Cake from Amberley | It says "not bad" on it, in icing.
With a Bow On | There were four thousand pairs. They'd ironed them.
Somebody's Guitar | It's got somebody else's strings on.
Three Chords | He pinched the fourth, but it doesn't fit.
Red in Your Boots | You'll be tipping it out at Christmas.
Red Echo | It gives everything back.
A Bit Lighter | Check your pockets. No, there's something in there. It's a bun.
Pocket | It's all been leading up to this. Mind the step, it's from a lighthouse.`);

const pkt = f('M-15 -30L-13 -78Q0 -87 13 -78L16 -30Q0 -24 -15 -30Z', SCARF[0]) + f('M4 -84Q11 -82 13 -78L16 -30Q11 -27 7 -27Z', SCARF[1]) + l('M-14 -48H15', ROCK[1], 4) + dot(2, -95, 11, '#c79068') + dot(8, -97, 1.4, K) + f('M-9 -93Q3 -84 13 -92L12 -82Q2 -76 -8 -82Z', ROCK[1]) + f('M-9 -84L-26 -76L-22 -88Z', ROCK[1]) + f('M-10 -99Q-10 -109 2 -109Q13 -109 13 -99Q2 -104 -10 -99Z', '#2c2829') + f('M-22 -70Q-36 -66 -34 -50Q-28 -40 -16 -46Q-10 -58 -22 -70Z', CREAM[1]) + l('M-22 -70L-6 -82', CREAM[2], 2.6) + l('M12 -72L36 -78', SCARF[1], 7) + dot(38, -78, 4, '#c79068') + l('M-8 -72L26 -52', SCARF[0], 8) + dot(28, -51, 4, '#c79068');
const LOOT = [l('M28 -51L52 -84', '#dfe3e4', 4) + l('M26 -60L36 -52', GOLD, 3), f('M22 -52L18 -66L27 -60L33 -70L39 -60L47 -66L44 -52Z', GOLD)];
const WAR = {
  army: {
    foot: { gait: 'run', body: pkt + LOOT[0], legs: [[-6, -32, 32, 8, '#3a2a26'], [8, -32, 32, 8, '#281c1a']] },
    second: { gait: 'run', body: pkt + LOOT[1], legs: [[-6, -32, 32, 8, '#3a2a26'], [8, -32, 32, 8, '#281c1a']] },
    flag: (s) => l('M0 0V-150', '#4b3a2c', 3.4) + f(`M0 -150Q24 ${-157 - s * 4} 52 ${-149 + s * 3}V${-103 + s * 3}Q24 ${-111 - s * 3} 0 -104Z`, ROCK[1]) + at(25, -127 - s, 0.62, hand(CREAM[0])), dust: '#e9a06c' },
  stone: ({ pawn, drum, ring, ball, box, part, cut, M, V, pole }) => [pawn(), part(0.175, M(-0.02, 0.99, 0, 0, 0, 0.25), 2, 0, Math.PI * 2, 0, 1.75), drum(0.002, 0.09, 0.26, M(-0.16, 1.1, 0, 0, 0, 1.0), 2), ring(0.16, 0.035, M(0.01, 0.86, 0, Math.PI / 2, 0.1, 0), 1), part(0.2, M(-0.27, 0.68, -0.05, 0, 0, 0.2, 1, 1.15, 1), 2), drum(0.05, 0.02, 0.1, M(-0.2, 0.92, -0.04, 0, 0, 0.2), 1), pole(V(0.14, 0.68, 0.2), V(0.42, 0.84, 0.2), 0.035), ball(0.055, 0.44, 0.85, 0.2, 0), drum(0.07, 0.07, 0.05, M(0.47, 0.93, 0.2), 1), ...[0, 1, 2, 3, 4].map((i) => drum(0.001, 0.022, 0.08, M(0.47 + Math.cos(i * 1.257) * 0.06, 0.99, 0.2 + Math.sin(i * 1.257) * 0.06), 1)), pole(V(0.14, 0.7, -0.2), V(0.36, 0.6, -0.26), 0.035), ball(0.05, 0.38, 0.59, -0.26, 0), box(0.03, 0.62, 0.06, M(0.5, 0.82, -0.28, 0, 0, -0.5), 1), ball(0.018, -0.24, 0.72, 0.14, 3)],
  mat: [[0.088, 0.036, 0.022], [0.34, 0.15, 0.09], [1, 0.64, 0.3], [0.1, 0.05, 0.036], 0.66], best: 'nbq',
  lines: ['We\'re ready, sir! Has anyone seen the spears?', 'They\'ve had the drum. The drummer was playing it.', 'I put my hand on my sword, and it was a leek.', 'There\'s nobody there. My hat\'s gone. There\'s somebody there.', 'We\'ve set a guard on the baggage. We\'ve set another guard to look for the guard.', 'They came in the night. They took everything, and they did the washing-up.', 'Harris has caught one! No. It\'s got Harris.', 'You can\'t see their feet move. I\'ve been watching their feet. They\'ve got my glasses.', 'They\'re fighting us with our own swords, sir. They\'re cleaner than when we had them.', 'We\'ve had a birthday card. It\'s addressed to the sergeant. He\'s ever so moved.', 'I\'ve tied my boots on. I\'ve tied them to Venn. They\'ve got Venn.', 'It\'s the sun, sir. It comes in low, and they come in lower.', 'The left flank\'s holding. It\'s holding its trousers.', 'They\'ve given us the drum back. It\'s got better, it\'s been tuned.', 'Somebody\'s playing a guitar up there. It\'s very hard to charge at.', 'We have surrounded a man with a sack. It\'s got us in it. Our things, I mean. Mostly.', 'We sent them a white flag, so we could talk, and they kept it.', 'It\'s the crack in the rock. You\'ve got to go in one at a time. You come out in your vest.', 'It\'s two hundred doors, and they\'ve moved the numbers.', 'He\'s on the top step. He\'s waving. That\'s my glove he\'s waving.'],
};
const AIR = { n: 46, tones: ['#ffd9a0', '#f2a56a', '#fff0cf'], born(p, w, h, first, rnd) { p.w = w; p.h = h; p.shaft = Math.random() < 0.1; if (p.shaft) { p.y = rnd(0.2, 0.75) * h; p.x = -10; p.life = rnd(9, 16); p.th = rnd(0.05, 0.11) * h; } else { p.x = first ? rnd(0, 1) * w : -8; p.y = rnd(0.25, 1) * h; p.v = rnd(12, 40); p.r = rnd(0.7, 2); p.a = rnd(0, 6); } if (!first) p.t = 0; }, move(p, dt, wind, u) { if (p.shaft) return; p.x += p.v * (0.5 + wind) * u * dt; p.y += Math.sin(p.t * 1.1 + p.a) * 9 * u * dt; if (p.x > p.w + 8) p.x = -8; }, draw(g, p, u) { if (p.shaft) { const fade = Math.min(1, p.t / 3, (p.life - p.t) / 3); if (fade <= 0) return; const c = g.createLinearGradient(0, 0, p.w, 0); c.addColorStop(0, 'rgba(255,214,140,.2)'); c.addColorStop(1, 'rgba(255,190,110,0)'); g.globalAlpha = fade; g.fillStyle = c; g.beginPath(); g.moveTo(0, p.y); g.lineTo(p.w, p.y - p.h * 0.07); g.lineTo(p.w, p.y - p.h * 0.07 + p.th * 2.2); g.lineTo(0, p.y + p.th); g.closePath(); g.fill(); return; } g.globalAlpha = (0.25 + 0.4 * Math.max(0, Math.sin(p.t * 1.7 + p.a))) * p.z; g.beginPath(); g.arc(p.x, p.y, p.r * u, 0, 6.3); g.fill(); } }; // red dust, and the sun coming in underneath it
const call = (tone, k) => { [0, 0.36, 0.72].forEach((d, i) => tone({ freq: 300, dur: 0.09, noise: true, gain: 0.01 - i * 0.0025, delay: d })); const pl = (q, d, v = 1) => { tone({ freq: q, dur: 1.1, type: 'triangle', gain: 0.015 * v, delay: d }); tone({ freq: q * 2, dur: 0.5, type: 'sine', gain: 0.006 * v, delay: d }); tone({ freq: q * 5, dur: 0.03, type: 'square', gain: 0.0025 * v, delay: d }); }; [[165, 0], [247, 0.2], [330, 0.4], [392, 0.6], [330, 0.8], [247, 1]].forEach(([q, d]) => pl(q, 1.3 + d)); if (k > 0.45) [[156, 0], [247, 0.2], [311, 0.4], [370, 0.6], [311, 0.9]].forEach(([q, d]) => pl(q, 2.7 + d, 0.8)); }; // three soft steps, and then a guitar, up the crack in the rock
const LAND = { name: 'Redwater', queen: 'King Dario Vance, the Thief', worlds: WORLDS, places: PLACES, seat: pocket, seatW: 106, home: 'Pocket', kind: 'pocket', props: PROPS, horizon: HORIZON, beyond, war: WAR, air: AIR, call };

return { LAND, STORY: REDWATER };
})();

export const LAND32 = (() => {
// The thirty-second land: The Shelves, where you are whatever height you live at. Queen Amara, a castle on four chains, and what's underneath it.

const CLIFF = ['#efb59b', '#d98d76', '#a96459', '#6f4147'], AIRY = ['#5fb0bd', '#93cfcf', '#d6ebdc'], ROPE = ['#e3cf9c', '#b99e63', '#7a6538'], IRONS = ['#8b8f94', '#5c6067', '#383b43'], RUSTY = ['#b0623a', '#7e4027'], PLUM = ['#6d4a78', '#4d3258', '#33203d'], FERN = ['#8fbf6a', '#5f944b', '#3c6a38'], WHITE = '#f6f1e4', INK = '#2c2230', LAMP = '#ffd893';
const AMARA = { skin: 4, hair: 'braid', tint: 'black', brow: 'hard', soft: 1, chest: ['tunic', PLUM, ROPE] };
const FLOOR = { skin: 1, hair: 'short', tint: 'fair', round: 1, beard: 'moustache', chest: ['shirt', ['#c9b48a', '#9c875f'], RUSTY] };
const CLERK = { skin: 3, hair: 'bob', tint: 'black', specs: 1, thin: 1, chest: ['tunic', FERN, ROPE] };

const cliff = (w, h, seed = 3, { edge = 1, sky = AIRY } = {}) => { const R = rng(seed + 50); R(); let o = bands(w, h, sky, seed), x = w * (edge ? 0.36 : -0.1); o += scatter(0, 6, w, h * 0.5, 5, seed, () => l('M-5 -2Q-2 -4 0 0Q2 -4 5 -2', '#35606b', 1.3), { turn: 20 }); let d = `M${x} -4`; for (let y = 0; y <= h; y += h / 6) d += `L${(x + (R() - 0.5) * 16).toFixed(0)} ${y.toFixed(0)}`; o += f(`${d}V${h + 4}H${w + 4}V-4Z`, CLIFF[1]); for (let i = 0; i < Math.round(w / 26); i++) { const a = x + 8 + R() * (w - x), t = 10 + R() * 18, y = R() * h * 0.5; o += f(`M${a.toFixed(0)} ${y.toFixed(0)}l${t.toFixed(0)} ${(-8 * R()).toFixed(0)}l${(R() * 6).toFixed(0)} ${(h * (0.3 + R() * 0.5)).toFixed(0)}l${(-t).toFixed(0)} 6Z`, i % 2 ? CLIFF[0] : CLIFF[2], 0.55); } return o; };
/** A shelf, with a front garden on it. */
const shelf = (x, y, w, seed = 2) => { const R = rng(seed + 7); R(); return f(`M${x} ${y}H${x + w}L${x + w - 8} ${y + 9}Q${x + w * 0.5} ${y + 15} ${x + 9} ${y + 8}Z`, CLIFF[2]) + box(x, y - 2, w, 4, CLIFF[0]) + Array.from({ length: Math.max(2, Math.round(w / 22)) }, () => { const q = x + 6 + R() * (w - 12), t = 8 + R() * 18; return l(`M${q.toFixed(0)} ${y + 1}q${(R() * 5 - 2).toFixed(0)} ${(t / 2).toFixed(0)} 0 ${t.toFixed(0)}`, FERN[1], 2.2) + dot(q, y + t * 0.6, 2.4, FERN[0]) + dot(q + 1, y + t, 2.2, FERN[0]); }).join(''); };
const house = (x, y, s, c, lit) => at(x, y, s, box(-13, -22, 26, 22, WHITE) + box(5, -22, 8, 22, '#d5ccb8') + f('M-16 -21L0 -33L16 -21Z', c) + box(-4, -11, 7, 11, INK) + box(-10, -18, 5, 5, lit ? LAMP : '#5f8a94'));
const chain = (x, y0, y1, c = IRONS, r = 3.6) => { let o = ''; for (let y = y0, i = 0; y < y1; y += r * 1.6, i++) o += i % 2 ? l(`M${x} ${y - r}V${y + r}`, c[1], r * 0.6) : `<ellipse cx="${x}" cy="${y}" rx="${(r * 0.6).toFixed(1)}" ry="${r}" fill="none" stroke="${c[0]}" stroke-width="${(r * 0.42).toFixed(1)}"/>`; return o; };
const roper = (x, y, s, o = {}) => man(x, y, s, { skin: '#84543a', c: PLUM, legs: FERN[2], hair: '#2c2829', hat: f('M-10 -47Q-10 -58 0 -58Q10 -58 10 -47Z', ROPE[1]) + l('M-10 -48H10', ROPE[2], 2) + `<circle cx="1" cy="-20" r="9" fill="none" stroke="${ROPE[0]}" stroke-width="3"/>`, ...o });
const holder = (x, y, s, i) => at(x, y, s, l('M-5 0V-16M5 0V-16', '#5b4a3e', 5) + f('M-9 -13L-9 -32Q0 -38 9 -32L9 -13Z', ['#c9b48a', '#8f7a9a', '#7fa07a', '#c98a6a'][i % 4]) + f('M3 -35Q7 -34 9 -32V-13H4Z', K, 0.16) + l('M-8 -31L-11 -52M8 -31L11 -52', ['#d9a882', '#84543a', '#e6bd9c', '#66412e'][i % 4], 4.6) + dot(0, -40, 6, ['#d9a882', '#84543a', '#e6bd9c', '#66412e'][i % 4]) + f('M-6 -41Q-7 -48 0 -48Q7 -48 6 -41Q0 -45 -6 -41Z', ['#cda863', '#2c2829', '#8c8b88', '#1a1718'][i % 4]) + dot(-2, -40, 0.8, K) + dot(2.4, -40, 0.8, K));
const turf = (w, h, y, seed = 4) => box(0, y, w, h - y + 4, FERN[1]) + box(0, y + (h - y) * 0.45, w, h, FERN[2], 0.5) + scatter(0, y + 2, w, h - y - 4, Math.round(w / 5), seed, () => l('M-3 2l-3 -9M0 2v-12M3 2l4 -8', FERN[0], 1.6), { turn: 14 });

/** The hanging castle: a hook in the rock, four chains, and a great deal of confidence. k = 0 … 1. */
function hanging(k = 1, lit = false) {
  const g = lit ? LAMP : '#4d3258'; let o = '<ellipse cx="0" cy="6" rx="104" ry="7" fill="#6f4147" opacity=".4"/>'; const T = 58 + k * 74;
  o += f(`M58 5L62 ${-T * 0.5}L52 ${-T * 0.78}Q30 ${-T * 0.94} -34 ${-T * 0.92}L-46 ${-T}L20 ${-T * 1.1}L78 ${-T * 1.02}L98 ${-T * 0.6}L104 5Z`, CLIFF[1]) + f(`M78 5L84 ${-T * 0.5}L72 ${-T * 0.86}L78 ${-T * 1.02}L98 ${-T * 0.6}L104 5Z`, CLIFF[2]) + f(`M-46 ${-T}L20 ${-T * 1.1}L78 ${-T * 1.02}L50 ${-T * 0.98}Z`, CLIFF[0]) + l(`M64 ${-T * 0.3}l18 -4M60 ${-T * 0.62}l20 -5M70 ${-T * 0.12}l22 -3`, CLIFF[3], 1.8, 0.5);
  const y = -14 - k * 10, H = 20 + k * 22, top = -T * 0.93, ww = k > 0.55 ? 40 : k > 0.25 ? 30 : 17;
  const col = k > 0.8 ? [RUSTY[0], RUSTY[1]] : IRONS;
  o += [-1, 1].map((q) => chain(q * ww * 0.62 + 6, top + 2, y - H - 2, col, 2.6)).join('') + (k > 0.25 ? [-1, 1].map((q) => chain(q * ww * 0.96 + 6, top + 3, y - H * 0.6, col, 2.4)).join('') : '');
  const X = 6;
  o += f(`M${X - ww} ${y}L${X - ww + 8} ${y + 9}H${X + ww - 8}L${X + ww} ${y}Z`, PLUM[1]) + box(X - ww, y - 3, ww * 2, 4, ROPE[1]);
  o += box(X - 13, y - H, 26, H - 2, WHITE) + box(X + 4, y - H, 9, H - 2, '#d5ccb8') + f(`M${X - 17} ${y - H}L${X} ${y - H - 17}L${X + 17} ${y - H}Z`, PLUM[0]) + f(`M${X} ${y - H - 17}L${X + 17} ${y - H}H${X + 5}Z`, PLUM[1]) + f(`M${X - 4} ${y - 3}v-10q4 -5 8 0v10Z`, INK) + box(X - 8, y - H + 6, 5, 7, g) + box(X + 1, y - H + 6, 5, 7, g);
  if (k > 0.25) o += [-1, 1].map((q) => box(X + q * 22 - 7, y - H * 0.66, 14, H * 0.66 - 2, q < 0 ? WHITE : '#d5ccb8') + f(`M${X + q * 22 - 10} ${y - H * 0.66}L${X + q * 22} ${y - H * 0.66 - 12}L${X + q * 22 + 10} ${y - H * 0.66}Z`, q < 0 ? PLUM[0] : PLUM[1]) + box(X + q * 22 - 2.5, y - H * 0.5, 5, 7, g)).join('');
  if (k > 0.55) o += [-1, 1].map((q) => box(X + q * 35 - 4, y - H * 0.42, 8, H * 0.42 - 2, WHITE) + f(`M${X + q * 35 - 6} ${y - H * 0.42}l6 -9l6 9Z`, FERN[1])).join('') + [-30, -12, 8, 26].map((q, i) => l(`M${X + q} ${y + 8}q2 6 0 ${10 + (i % 2) * 5}`, FERN[1], 2)).join('') + l(`M${X - 28} ${y + 8}V4`, ROPE[1], 1.4) + l([1, 2].map((i) => `M${X - 31} ${y + 8 + i * 7}h6`).join(''), ROPE[1], 1.2);
  if (k > 0.8) o += Array.from({ length: 11 }, (_, i) => holder(X - 34 + i * 6.9, 5, 0.3, i)).join('') + l(`M${X} ${y - H - 17}V${y - H - 38}`, IRONS[2], 1.6) + f(`M${X} ${y - H - 38}q11 -3 22 1v15q-11 -4 -22 0Z`, ROPE[0]) + `<circle cx="${X + 11}" cy="${y - H - 32}" r="3.200" fill="none" stroke="${PLUM[0]}" stroke-width="1.600"/>` + l(`M${X + 11} ${y - H - 28.5}v4`, PLUM[0], 1.6);
  return at(0, 0, 0.94, o);
}

const SHELVES = (panel) => {
  const W = 360, H = 200, h2 = 172, wide = (...p) => panel(W, ...p), half = (...p) => panel(h2, ...p);
  const room = (w, seed) => box(0, 0, w, H, WHITE) + box(0, 0, w, H * 0.16, '#d5ccb8') + f(`M${w * 0.56} ${H * 0.2}Q${w * 0.77} ${H * 0.02} ${w * 0.94} ${H * 0.2}V${H * 0.72}H${w * 0.56}Z`, AIRY[1]) + f(`M${w * 0.56} ${H * 0.52}Q${w * 0.7} ${H * 0.44} ${w * 0.94} ${H * 0.54}V${H * 0.72}H${w * 0.56}Z`, AIRY[2]) + scatter(w * 0.6, H * 0.2, w * 0.3, H * 0.24, 3, seed, () => l('M-5 -2Q-2 -4 0 0Q2 -4 5 -2', '#35606b', 1.3)) + box(0, H * 0.86, w, H * 0.16, ROPE[1]) + box(0, H * 0.86, w, 3, ROPE[2]);
  return [
    { id: '32-open', at: 31001, title: 'The Shelves', opening: true, page: [
      { cap: 'The road got to the bottom of a cliff, and it stopped, and it went up. There were houses on it. There were gardens the size of a tray. There was washing out, all the way up to the clouds, and right at the top there was a castle that wasn\'t standing on anything.', draw: () => wide(cliff(W, H, 3), shelf(150, 186, 84, 3), shelf(236, 150, 70, 4), shelf(140, 122, 74, 5), shelf(292, 108, 70, 6), shelf(170, 74, 62, 8), house(178, 184, 0.9, RUSTY[0]), house(268, 148, 0.8, PLUM[0]), house(170, 120, 0.72, FERN[1]), house(326, 106, 0.66, RUSTY[0]), house(204, 72, 0.54, PLUM[0]), at(276, 62, 0.46, hanging(0.7)), l('M186 96Q230 108 292 92', INK, 1) + [[206, '#fff'], [226, '#c98a6a'], [246, '#8fb0c9'], [266, '#fff']].map(([x, c]) => f(`M${x - 5} 101h10v9h-10Z`, c)).join(''), king(60, 194, 1.6, { arm: [8, -44] })) },
      { half: 1, say: 'You\'ll have to speak up. I\'m on nineteen. What are you on?', who: 'A clerk, from above', draw: () => half(cliff(h2, H, 5, { edge: 0 }), face(CLERK, 8, 32, 156)) },
      { half: 1, say: 'I\'m the king.', who: 'Bram', draw: () => half(turf(h2, H, 150, 6), box(0, 0, h2, 150, CLIFF[1]), bust(11, 'idle', 8, 30, 156)) },
      { half: 1, say: 'No, dear. You\'re on the ground.', who: 'The clerk', draw: () => half(cliff(h2, H, 7, { edge: 0 }), face({ ...CLERK, brow: 'sly' }, 8, 32, 156, 1)) }] },
    { id: '32-number', at: 31200, title: 'What are you on?', page: [
      { half: 1, cap: 'They gave him a badge. It had a nought on it.', draw: () => half(cliff(h2, H, 11, { edge: 0 }), at(86, 102, 1, dot(3, 4, 58, K, 0.25) + dot(0, 0, 58, ROPE[1]) + dot(0, 0, 50, WHITE) + serif('0', 0, 24, 72, INK, ' font-weight="700"'))) },
      { cap: 'It went by height. If you lived on nine, then you took your hat off to anybody on ten. If you married up, then you had to move. They fought like that too. They let themselves down on ropes, quite quietly, and they landed on you, and it was a compliment.', draw: () => wide(cliff(W, H, 12, { edge: 0 }), [[96, 84], [160, 60], [222, 96]].map(([x, y], i) => l(`M${x} -4V${y - 40}`, ROPE[0], 2.4) + roper(x, y + 30, 1.5, { arm: [2, -56], arm2: [-16, -12], flip: i === 1 })).join(''), [[72, 194], [120, 198], [186, 194], [250, 198]].map(([x, y], i) => man(x, y, 1.25, { skin: ['#d9a882', '#c79068', '#66412e', '#e6bd9c'][i], c: ['#4a5f7a', '#38495f'], hat: f('M-10 -47Q-10 -57 0 -57Q10 -57 10 -47Z', IRONS[0]) })).join(''), king(316, 194, 1.4, { flip: 1 })) },
      { half: 1, cap: 'So he had to go up. There were ladders, and there were pegs, and there was one place where you had to ask a lady if you could go through her bath.', draw: () => half(cliff(h2, H, 13), l('M96 204L104 -4M118 204L124 -4', ROPE[1], 3) + l(Array.from({ length: 13 }, (_, i) => `M${96.4 + i * 0.6} ${194 - i * 15.6}h21`).join(''), ROPE[1], 2.6), king(110, 142, 1.7, { arm: [8, -50] }), shelf(116, 188, 60, 5)) },
      { half: 1, say: 'Forty? You\'ve done very well. I\'ve got a cousin on forty. We say that she\'s in trade.', who: 'A lady on sixty', draw: () => half(cliff(h2, H, 14, { edge: 0 }), face({ skin: 0, hair: 'updo', tint: 'grey', old: 1, brow: 'sly', chest: ['robe', RUSTY, ROPE] }, 8, 32, 156)) }] },
    { id: '32-grass', at: 31400, title: 'At the top', page: [
      { half: 1, say: 'Two hundred and one. There isn\'t a two hundred and two. Sit down. You\'ve gone grey.', who: 'Queen Amara', draw: () => half(room(h2, 21), face(AMARA, 8, 32, 156)) },
      { half: 1, cap: 'The floor moved. It was only a bit. It went to the left, and it thought about it, and it came back. Nobody else seemed to have noticed.', draw: () => half(at(-18, -14, 1.2, room(h2, 22), ' rotate(4)'), bust(11, 'wow', 8, 30, 156)) },
      { cap: 'She\'d been carried up when she was six. She\'d been good at it, and so she\'d been put up higher, and then higher. Every time, they\'d said how well she was doing. She hadn\'t touched the ground since. She had a window, and she\'d got a map of all the green bits.', draw: () => wide(room(W, 23), man(92, 178, 2.1, { dress: 1, skin: '#84543a', c: PLUM, hair: '#1a1718', arm: [30, -36] }), at(196, 118, 1, l('M-20 54L0 -20L20 54M0 -20V46', ROPE[2], 4) + box(-34, -46, 68, 44, '#e9dfc4') + f('M-28 -10Q-20 -36 -6 -22Q2 -10 -10 -6ZM8 -14Q16 -30 28 -18Q26 -8 12 -6Z', FERN[0]) + serif('grass?', 4, -36, 8, INK, ' font-style="italic"'))) },
      { half: 1, say: 'You\'ve been on it all your life. What does it feel like?', who: 'Queen Amara', draw: () => half(room(h2, 24), face({ ...AMARA, brow: undefined }, 8, 32, 156)) },
      { half: 1, say: 'I don\'t know. It\'s just there. It holds still.', who: 'Bram', draw: () => half(room(h2, 25), bust(11, 'think', 8, 30, 156)) },
      { half: 1, cap: 'She asked him to say that part again.', draw: () => half(room(h2, 26), face({ ...AMARA, brow: undefined, eyes: 'closed' }, 8, 32, 156, 1)) }] },
    { id: '32-under', at: 31600, title: 'Underneath', page: [
      { cap: 'He took a wrong turn going down. He came out under it. It was the first time that he\'d seen the chains from close up. There were four of them, as thick as a man. They came down out of the rock, and they were red all over, and they stopped.', draw: () => wide(box(0, 0, W, H, CLIFF[2]), f('M0 0H360V44Q180 70 0 40Z', CLIFF[3]), [[70, 78], [146, 88], [222, 72], [298, 82]].map(([x, y]) => chain(x, 40, y, RUSTY, 9) + dot(x - 5, y + 10, 2, RUSTY[0]) + dot(x + 3, y + 18, 1.6, RUSTY[1])).join(''), f('M10 204L26 164H334L350 204Z', PLUM[1]) + box(14, 158, 332, 8, ROPE[1]), [[70, 150], [146, 150], [222, 150], [298, 150]].map(([x, y]) => chain(x, y - 6, y + 10, RUSTY, 9)).join('')) },
      { half: 1, say: 'Then what\'s holding it up?', who: 'Bram', draw: () => half(box(0, 0, h2, H, CLIFF[3]), bust(11, 'wow', 8, 30, 156)) },
      { half: 1, say: 'We are. Mind your back. Is it raining out?', who: 'Mr Plinth, on nought', draw: () => half(box(0, 0, h2, H, CLIFF[3]), box(0, 0, h2, 30, PLUM[1]), l('M30 204V30M142 204V30', '#d9a882', 13), box(0, 26, h2, 6, ROPE[1]), face(FLOOR, 8, 40, 156)) },
      { cap: 'There were three hundred of them. They\'d got their hands up. They did it in four shifts, with a break for tea. It had gone in the night, he said, when his father was a boy. Everybody from the bottom shelf had just happened to be under it at the time.', draw: () => wide(box(0, 0, W, H, CLIFF[3]), box(0, 0, W, 62, PLUM[1]) + box(0, 58, W, 7, ROPE[1]), [0, 1].map((r) => Array.from({ length: 13 - r * 3 }, (_, i) => holder(18 + r * 18 + i * (28 + r * 8), 150 + r * 44, 1.62 + r * 0.42 - (r ? 0 : 0), i + r)).join('')).join('')) }] },
    { id: '32-mention', at: 31800, title: 'Not worth mentioning', page: [
      { half: 1, say: 'And you\'ve never told her?', who: 'Bram', draw: () => half(box(0, 0, h2, H, CLIFF[3]), bust(11, 'think', 8, 30, 156)) },
      { half: 1, say: 'She\'d only worry. She\'s got enough on, with all those stairs. She\'s no weight. It\'s the piano.', who: 'Mr Plinth', draw: () => half(box(0, 0, h2, H, CLIFF[3]), box(0, 0, h2, 30, PLUM[1]), l('M30 204V30M142 204V30', '#d9a882', 13), box(0, 26, h2, 6, ROPE[1]), face({ ...FLOOR, brow: 'sly' }, 8, 40, 156)) },
      { cap: 'He was no good for the battle after that. Each time he won a shelf he thought of the ones below it. When it was over she was on two hundred and one, and he was on two hundred, and she put her sword down on the step, and she said that there was nowhere left to go. He said that there was, as it happened.', draw: () => wide(cliff(W, H, 43), at(236, 116, 0.95, box(-70, 0, 140, 8, ROPE[1]) + f('M-70 8L-58 22H58L70 8Z', PLUM[1])), chain(182, -4, 116, RUSTY, 5), chain(292, -4, 116, RUSTY, 5), man(262, 116, 1.6, { dress: 1, flip: 1, skin: '#84543a', c: PLUM, hair: '#1a1718' }), king(212, 116, 1.6, { arm: [6, -8] }), l('M178 130V204', ROPE[0], 2.6) + l([144, 160, 176, 192].map((y) => `M172 ${y}h12`).join(''), ROPE[0], 2.2)) },
      { half: 1, say: 'Down? I don\'t know how you do down.', who: 'Queen Amara', draw: () => half(cliff(h2, H, 44), face({ ...AMARA, brow: undefined, eyes: 'wide' }, 8, 32, 156)) },
      { half: 1, cap: 'It\'s the same, he said, but you can see where you\'re putting your feet.', draw: () => half(cliff(h2, H, 45, { edge: 0 }), l('M60 204V-4M96 204V-4', ROPE[1], 3) + l(Array.from({ length: 13 }, (_, i) => `M60 ${190 - i * 16}h36`).join(''), ROPE[1], 2.6), man(78, 110, 1.6, { dress: 1, skin: '#84543a', c: PLUM, hair: '#1a1718', arm: [14, -42] }), king(78, 192, 1.6, { arm: [14, -44] })) }] },
    { id: '32-tickles', at: 32000, title: 'Nought', page: [
      { cap: 'It took them all day. People came out on their shelves to look. They didn\'t know if they ought to bow. They\'d only ever done it upwards. She stopped on nineteen, and she shook hands with the clerk.', draw: () => wide(cliff(W, H, 51, { edge: 0 }), shelf(12, 96, 96, 3), shelf(250, 88, 100, 5), shelf(120, 176, 130, 7), house(36, 94, 0.95, FERN[1]), house(320, 86, 0.95, RUSTY[0]), man(78, 94, 1.2, { skin: '#d9a882', c: ROPE, arm: [6, -38] }), man(276, 86, 1.2, { dress: 1, skin: '#e6bd9c', c: RUSTY, hair: '#8c8b88' }), man(166, 174, 1.75, { dress: 1, skin: '#84543a', c: PLUM, hair: '#1a1718', arm: [18, -26] }), man(214, 174, 1.65, { flip: 1, dress: 1, skin: '#a97350', c: FERN, hair: '#1a1718', arm: [16, -28] }), king(136, 174, 1.3)) },
      { half: 1, cap: 'She got to the bottom. She saw what was there. She saw all of the hands. For a good while she didn\'t say anything at all.', draw: () => half(box(0, 0, h2, H, CLIFF[3]), box(0, 0, h2, 44, PLUM[1]) + box(0, 40, h2, 6, ROPE[1]), [20, 58, 114, 152].map((x, i) => holder(x, 164, 2.2, i)).join(''), man(86, 200, 1.7, { dress: 1, skin: '#84543a', c: PLUM, hair: '#1a1718' })) },
      { half: 1, say: 'How long have you got left on your shift?', who: 'Queen Amara', draw: () => half(box(0, 0, h2, H, CLIFF[3]), box(0, 0, h2, 30, PLUM[1]) + box(0, 26, h2, 6, ROPE[1]), face({ ...AMARA, brow: undefined, eyes: 'tired' }, 8, 40, 156)) },
      { cap: 'She got in beside him, and she put her hands up. It was heavier than she\'d thought. It was the piano. Then she told everybody to bend their knees. They let it down an inch at a time, all three hundred and one of them, and it got to the ground, and it stopped moving.', draw: () => wide(bands(W, H, AIRY, 54), turf(W, H, 158, 5), at(180, 96, 2.05, box(-40, 0, 80, 5, ROPE[1]) + f('M-40 5L-32 14H32L40 5Z', PLUM[1]) + box(-13, -34, 26, 34, WHITE) + box(4, -34, 9, 34, '#d5ccb8') + f('M-17 -34L0 -50L17 -34Z', PLUM[0]) + box(-33, -22, 14, 22, WHITE) + box(19, -22, 14, 22, '#d5ccb8') + f('M-36 -22L-26 -33L-16 -22ZM16 -22L26 -33L36 -22Z', PLUM[0])), [100, 124, 148, 196, 220, 244, 268].map((x, i) => holder(x, 190, 1.22, i)).join(''), at(172, 190, 1.22, l('M-8 -31L-11 -52M8 -31L11 -52', PLUM[0], 5) + f('M-14 0L-9 -32Q0 -38 9 -32L14 0Z', PLUM[0]) + dot(0, -40, 6, '#84543a') + f('M-6 -41Q-7 -48 0 -48Q7 -48 6 -41Q0 -45 -6 -41Z', '#1a1718') + dot(-2, -40, 0.8, K) + dot(2.4, -40, 0.8, K))) },
      { half: 1, cap: 'She took off her shoes. She did one foot, and she waited, and then she did the other.', draw: () => half(turf(h2, H, 60, 8), box(0, 0, h2, 62, AIRY[1]), f('M56 -4H76L78 112Q92 122 88 130H54Q50 60 56 -4Z', '#84543a') + f('M98 -4H118L120 124Q134 134 130 142H96Q92 70 98 -4Z', '#84543a') + f('M44 -4H132L136 30H40Z', PLUM[0]), scatter(40, 122, 110, 26, 26, 4, () => l('M-3 2l-3 -13M0 2v-16M3 2l4 -12', FERN[0], 2), { turn: 12 }), at(30, 168, 1, f('M-14 0Q-14 -9 0 -8L14 -3V2H-14Z', PLUM[1]))) },
      { half: 1, say: 'It tickles! Nobody ever said.', who: 'Queen Amara', draw: () => half(bands(h2, H, AIRY, 56), turf(h2, H, 150, 9), face({ ...AMARA, brow: undefined, eyes: 'wide' }, 8, 32, 156)) },
      { move: 1, say: 'It was nailed up over the door, where nobody could reach it. White\'s queen takes the horse. She doesn\'t send anyone. She goes and does it herself. I\'ve read that a thousand times, and I only ever noticed how high up she was.', who: 'Queen Amara', draw: () => wide(bands(W, H, AIRY, 57), turf(W, H, 150, 10), face({ ...AMARA, brow: undefined }, 6, 26, 142), sheet(262, 104, 170, 112, [], { r: -3 }), at(262, 104, 1, serif('16. Qxe3', 0, 12, 37, INK, ' font-weight="700"') + `<circle cx="66" cy="-36" r="6" fill="none" stroke="${PLUM[0]}" stroke-width="2.6"/>` + l('M66 -30V-18', PLUM[0], 2.6), ' rotate(-3)')) }] },
  ];
};

const WORLDS = lights('shelves', [['#e6c3a8', '#a8786b'], ['#5a4660', '#33263d']], [
  ['updraught', false, [70, 46, 14, '#fffbe6'], ['#5fafbd', '#97d0cd', '#dbecd9'], ['#e3ae9b', '#c48577'], ['#dfa189', '#bd7b6b', '#8c5554', '#5b393f']],
  ['swifts', false, [280, 100, 18, '#fff0cf'], ['#7aa9c9', '#b8cfd0', '#f0dcbe'], ['#d69a8e', '#b0746f'], ['#e4b08f', '#c4866c', '#925d55', '#603e41']],
  ['lamps', true, [210, 52, 12, '#f2f0dc'], ['#1d2440', '#374466', '#7a6b86'], ['#5b4763', '#42334c'], ['#8b6170', '#684757', '#483342', '#2e222f']],
  ['plum', false, [130, 112, 22, '#ffc98e'], ['#5d4b7c', '#a96f86', '#f0b08c'], ['#96617a', '#724a62'], ['#c67f73', '#9a5c5d', '#6d424b', '#472c37']],
  ['turf', false, [180, 40, 15, '#ffffff'], ['#6fbdc4', '#a9dbd1', '#e6f0d8'], ['#c9a594', '#a88074'], ['#8fb968', '#6a954f', '#4c713e', '#33502f']],
]);
const spire = `<path d="M-11 0L-9 -26L-5 -30L-4 -50L3 -53L6 -32L10 -26L12 0Z" fill="#efb59b"/><path d="M3 -53L6 -32L10 -26L12 0H4L2 -28L0 -52Z" fill="#a96459"/><path d="M-9 -14H4M-6 -32H3" stroke="#d98d76" stroke-width="2"/><path d="M-9 -26q-3 6 -1 12M9 -26q4 5 2 11" stroke="#5f944b" stroke-width="2.200" fill="none"/>`;
const fernp = `<path d="M0 0Q-4 -14 -16 -20M0 0Q-1 -18 -7 -29M0 0Q3 -18 8 -29M0 0Q6 -13 18 -18" stroke="#5f944b" stroke-width="2.200" fill="none"/><path d="M-6 -10l-6 1M-10 -15l-6 2M-3 -14l-6 -1M-5 -21l-6 -1M3 -14l6 -1M5 -21l6 -2M7 -10l6 2M12 -14l6 3" stroke="#8fbf6a" stroke-width="2" stroke-linecap="round"/>`;
const coil = `<ellipse cx="0" cy="-5" rx="14" ry="5.500" fill="none" stroke="#b99e63" stroke-width="4"/><ellipse cx="0" cy="-9" rx="14" ry="5.500" fill="none" stroke="#e3cf9c" stroke-width="3.600"/><path d="M13 -8Q20 -4 24 1" stroke="#e3cf9c" stroke-width="2.800" fill="none"/><path d="M-3 -13V-26M-9 -22Q-9 -28 -3 -28Q3 -28 3 -22" stroke="#5c6067" stroke-width="2.400" fill="none"/>`;
const nest = `<path d="M-14 -3Q-16 -10 -9 -11H9Q16 -10 14 -3Q0 4 -14 -3Z" fill="#7a6538"/><path d="M-15 -7l28 -2M-12 -2l25 -4" stroke="#b99e63" stroke-width="1.400"/><circle cx="-5" cy="-12" r="4" fill="#d6ebdc"/><circle cx="3" cy="-13" r="4" fill="#f6f1e4"/>`;
const ladder = `<path d="M-9 0L-5 -46M7 0L6 -47" stroke="#b99e63" stroke-width="2.600"/><path d="M-8 -7H7M-8 -15H7M-7 -23H7M-6 -31H6M-6 -39H6" stroke="#e3cf9c" stroke-width="2.200"/>`;
const potted = `<path d="M-8 0L-10 -12H10L8 0Z" fill="#b0623a"/><path d="M4 0L5 -12H10L8 0Z" fill="#7e4027"/><path d="M0 -12Q-10 -18 -8 -28Q-1 -24 0 -14Q2 -26 10 -28Q10 -17 0 -12Z" fill="#5f944b"/><circle cx="-2" cy="-29" r="4" fill="#f0b08c"/>`;
const PROPS = [[prop(12, spire), 15, 55, 8], [prop(14, fernp, 1), 20, 31, 9], [prop(15, coil), 20, 30, 4], [prop(8, ladder), 10, 48, 3], [prop(14, nest), 16, 18, 3], [prop(9, potted, 1), 11, 34, 4]];
const HORIZON = 'M-10 230V94L18 90L26 120L34 146H120L128 118L150 112L158 146H252L262 108L276 74L300 70L330 64L410 58V240H-10Z';
const beyond = (a, b) => `<path d="M276 74L300 70L296 146H262L266 108ZM330 64L352 62L346 146H318ZM-10 94H6L10 146H-10Z" fill="${b}" opacity=".6"/><path d="M268 112h36M280 92h30M320 104h40M316 126h44M10 118h18M130 128h26" stroke="#f6f1e4" stroke-width="2.200" opacity=".7"/><path d="M276 112v-6h7v6M330 104v-6h7v6M344 126v-6h7v6M290 92v-6h6v6" fill="#f6f1e4" opacity=".8"/><path d="M-10 164Q100 154 210 162T410 156V204H-10Z" fill="${b}" opacity=".5"/><path d="M60 118q4 -4 7 0q4 -4 7 0M96 102q3 -3 6 0q3 -3 6 0M210 96q4 -4 7 0q4 -4 7 0" stroke="${a}" stroke-width="1.500" fill="none"/>`;
const PLACES = places(`
It Went Up | The road did. You'd better go after it.
A Garden the Size of a Tray | It's got a shed.
Washing Out | It's drying from both sides.
Nought | It's you.
Hat Off | He's on ten.
Hat Back On | He's on eight. He's taking his off.
What Are You On? | They mean the shelf.
Nineteen | She's done very well for herself.
Peg, Peg, Peg | Don't count them. Don't look at the next one, either.
Excuse Me, Madam | She's nearly finished in the bath.
In Trade | It's cheese. It's very good cheese.
Marrying Up | It was only the two floors. His mother still cries.
Landed On | He meant it nicely.
Pebble | It's nothing.
More Pebbles | It's still nothing, but I'd stand over here.
Feathers, Going Up | They've got it the right way round. It's everything else that's odd.
Swift | He's never sat down in his life.
A Lost Ball | It's gone to nought. They've got a room full of them.
The Post | It comes up in a bucket, and it goes down in one second.
Sixty | They have curtains here. They have them on both sides.
The Very Long Sunday Dinner | It's up a rope. They'd kept you some gravy.
A Hundred | There's a bench. Nobody has ever been seen to use it.
Thin Air | You'll feel clever, and then you'll feel sick.
Goat | She's on a hundred and fifty. Everyone has to take their hats off.
Two Hundred and One | There's no two.
It Went Left | It's come back. It always does.
A Map of the Green Bits | She's never been certain about that one. It's a pond.
Carried Up | She was six. She'd just wanted to see.
How Well You're Doing | They said it on every step.
Say That Again | It holds still.
Wrong Turn | You weren't meant to come this way.
As Thick as a Man | It's a lot of rust, that.
They Stopped | It's about there.
Happened to Be Under It | Three hundred of them just happened to be.
First Shift | They've got the good knees.
Tea Break | One hand at a time.
It's the Piano | She's not bad, you know. You can hear it through your arms.
She'd Only Worry | They've got a rota so that she won't.
The Ones Below It | You do start to look.
Nowhere Left to Go | There was, as it happened.
How You Do Down | It's one foot.
Bowing the Other Way | He's fallen off. He's all right. He had a rope on.
Shaking Hands with Nineteen | She's not washed it.
All of the Hands | There were six hundred.
Three Hundred and One | It's her shift till four.
Bend Your Knees | An inch. And an inch.
It's Stopped Moving | Half of them were sick.
One Foot | And then she waited.
Three Hundred Pairs of Arms | They don't know what to do with them. They've started waving.
The Hanging Castle | It isn't. They've kept the name. It's got a lawn.`);

const rpr = f('M-15 -30L-13 -78Q0 -87 13 -78L16 -30Q0 -24 -15 -30Z', PLUM[0]) + f('M4 -84Q11 -82 13 -78L16 -30Q11 -27 7 -27Z', PLUM[1]) + `<ellipse cx="0" cy="-58" rx="17" ry="20" fill="none" stroke="${ROPE[1]}" stroke-width="5" transform="rotate(28 0 -58)"/><ellipse cx="0" cy="-58" rx="17" ry="20" fill="none" stroke="${ROPE[0]}" stroke-width="2.200" transform="rotate(28 0 -58)"/>` + dot(2, -95, 11, '#84543a') + dot(8, -96, 1.4, K) + f('M-10 -98Q-11 -112 3 -112Q16 -112 14 -98Z', ROPE[1]) + f('M7 -111Q16 -109 14 -98H9Z', ROPE[2]) + l('M-10 -98H15', ROPE[2], 2.4) + l('M12 -72L30 -98', PLUM[1], 7) + dot(31, -100, 4, '#84543a') + l('M31 -190V-20', ROPE[0], 2.6) + l('M-8 -72L30 -58', PLUM[0], 8) + dot(31, -58, 4, '#84543a') + l('M31 -20Q22 -8 34 2', ROPE[0], 2.6) + l('M34 -60L54 -66M54 -78Q64 -66 54 -54', IRONS[0], 3.4);
const WAR = {
  army: {
    foot: { gait: 'march', body: rpr, legs: [[-6, -32, 32, 8, FERN[2]], [8, -32, 32, 8, '#2a4a28']] },
    flag: (s) => l('M0 0V-150', IRONS[2], 3.4) + f(`M0 -150Q24 ${-157 - s * 4} 52 ${-149 + s * 3}V${-103 + s * 3}Q24 ${-111 - s * 3} 0 -104Z`, ROPE[0]) + `<circle cx="26" cy="${-137 - s}" r="6.500" fill="none" stroke="${PLUM[0]}" stroke-width="3.400"/>` + l(`M20 ${-143 - s}L32 ${-131 - s}M26 ${-130 - s}V${-116 - s}`, PLUM[0], 3.2) + dot(26, -112 - s, 2.6, PLUM[0]), dust: '#e9b9a2' },
  stone: ({ pawn, drum, ring, ball, box, part, M, V, pole }) => [pawn(), part(0.155, M(0, 0.98, 0), 1, 0, Math.PI * 2, 0, 1.6), ring(0.155, 0.02, M(0, 0.98, 0, Math.PI / 2, 0, 0), 2), ring(0.215, 0.035, M(0.02, 0.66, 0, 1.0, 0, 0), 2), ring(0.205, 0.03, M(0.02, 0.71, 0, 1.0, 0, 0), 2), pole(V(0.26, 0.05, 0.24), V(0.26, 2.7, 0.24), 0.018), ...[0.5, 1.05, 1.6, 2.15].map((y) => ball(0.032, 0.26, y, 0.24, 2)), pole(V(0.1, 0.74, 0.2), V(0.25, 1.06, 0.24), 0.034), ball(0.05, 0.26, 1.08, 0.24, 0), pole(V(0.12, 0.6, -0.2), V(0.44, 0.7, -0.24), 0.02), ...[-0.7, 0, 0.7].map((a) => pole(V(0.44, 0.7, -0.24), V(0.5, 0.7 + Math.cos(a) * 0.02 + 0.1 * Math.sin(a), -0.24 + a * 0.12), 0.014)), ball(0.028, 0.1, 0.99, 0.115, 3), ball(0.028, 0.1, 0.99, -0.115, 3)],
  mat: [[0.07, 0.046, 0.062], [0.28, 0.2, 0.225], [0.6, 0.95, 1], [0.074, 0.076, 0.092], 0.6], best: 'npb',
  lines: ['We can\'t find them, sir. We\'ve looked all round. Oh.', 'Something\'s landed on Harris. It\'s being very civil to him.', 'They asked what we\'re on. I said grass. They laughed for about ten minutes.', 'It was a pebble. It was a lot of pebbles. It was a goat.', 'You can hear the ropes creak. That\'s when you want to move.', 'They won\'t fight the sergeant. He\'s on four. They say that it\'d be cruel.', 'We\'ve taken a shelf. There\'s only room for the one of us. We\'re going up in turns.', 'The feathers are going up. So\'s my hat.', 'Venn got to thirty, and he won\'t talk to us now.', 'They drop on you, and they do their hair, and they climb back up again.', 'We\'ve got a ladder. They\'ve got the other half of it.', 'There was a lady in a bath. We\'ve all said sorry. We\'ve got to go back through.', 'The colonel looked down.', 'We asked for reinforcements, and they\'ve sent them up in a bucket.', 'There\'s a goat on a hundred and fifty. We\'ve saluted it.', 'It\'s very clear up here. You can see all of the places where we lost.', 'They\'ve cut the rope. It\'s all right. It was one of theirs.', 'We\'re at the chains. They\'re a funny colour.', 'Go gently. No, I mean it. Nobody jump.', 'She\'s on the top step. There isn\'t another one. She keeps looking for it.'],
};
const AIR = { n: 26, tones: ['#ffffff', '#efe6d2', '#d9c8d8'], born(p, w, h, first, rnd) { p.x = rnd(0, 1) * w; p.y = first ? rnd(0, 1) * h : h + 14; p.v = rnd(24, 62); p.a = rnd(0, 6); p.s = rnd(0.7, 1.5); p.r = rnd(-1, 1); p.w = w; p.h = h; p.swift = Math.random() < 0.18; if (p.swift) { p.x = first ? p.x : -20; p.y = rnd(0.05, 0.4) * h; p.v = rnd(150, 260); } }, move(p, dt, wind, u) { if (p.swift) { p.x += p.v * u * dt; p.y += Math.sin(p.t * 2.6 + p.a) * 46 * u * dt; if (p.x > p.w + 30) { p.x = -30 - Math.random() * p.w; } return; } p.y -= p.v * u * dt; p.x += (Math.sin(p.t * 1.4 + p.a) * 26 + wind * 10) * u * dt; p.r += Math.cos(p.t * 1.4 + p.a) * dt; if (p.y < -16) { p.y = p.h + 14; p.x = Math.random() * p.w; } }, draw(g, p, u) { if (p.swift) { const k = 6.5 * u * p.s, q = Math.sin(p.t * 15 + p.a) * 2.4 * u; g.globalAlpha = 0.75; g.strokeStyle = '#2f3a4c'; g.lineWidth = 1.7 * u; g.beginPath(); g.moveTo(p.x - k, p.y - q); g.quadraticCurveTo(p.x - k * 0.2, p.y - 1.6 * u, p.x + k * 0.2, p.y); g.quadraticCurveTo(p.x - k * 0.2, p.y + 1 * u, p.x - k * 0.9, p.y + 3 * u + q); g.stroke(); return; } g.save(); g.translate(p.x, p.y); g.rotate(p.r); g.globalAlpha = 0.7 * p.z; g.beginPath(); g.moveTo(-7 * p.s * u, 0); g.quadraticCurveTo(0, -4 * p.s * u, 7 * p.s * u, -0.6 * u); g.quadraticCurveTo(0, 2.2 * p.s * u, -7 * p.s * u, 0); g.fill(); g.lineWidth = 0.6 * u; g.globalAlpha = 0.35; g.strokeStyle = '#8c7a6a'; g.beginPath(); g.moveTo(-9 * p.s * u, 0.6 * u); g.lineTo(6 * p.s * u, -0.5 * u); g.stroke(); g.restore(); } }; // feathers, going up; and swifts, that have never sat down
const call = (tone, k) => { [0, 0.18, 0.31, 0.62].forEach((d, i) => { tone({ freq: [420, 560, 380, 470][i], dur: 0.16, type: 'triangle', gain: 0.012, delay: d, slide: 0.92 }); tone({ freq: [1870, 2130, 1640, 1980][i], dur: 0.1, type: 'sine', gain: 0.005, delay: d }); }); [1.1, 1.28, 1.5].forEach((d, i) => tone({ freq: 4200 + i * 300, dur: 0.24, type: 'sawtooth', gain: 0.0026, delay: d, slide: 1.12 })); if (k > 0.35) { let d = 2, s = 0.34; for (let i = 0; i < 8; i++) { tone({ freq: 900 - i * 50, dur: 0.03, noise: true, gain: 0.02 - i * 0.002, delay: d }); tone({ freq: 1500 - i * 90, dur: 0.02, type: 'triangle', gain: 0.01 - i * 0.001, delay: d }); d += s; s *= 0.8; } } if (k > 0.8) tone({ freq: 118, dur: 1.5, type: 'sawtooth', gain: 0.007, delay: 0.4, slide: 1.2 }); }; // a chain, and swifts, and one pebble, on its way down
const LAND = { name: 'The Shelves', queen: 'Queen Amara Tuck, the Climber', worlds: WORLDS, places: PLACES, seat: hanging, seatW: 108, home: 'The Hanging Castle', kind: 'shelves', props: PROPS, horizon: HORIZON, beyond, war: WAR, air: AIR, call };

return { LAND, STORY: SHELVES };
})();

export const LAND33 = (() => {
// The thirty-third land: Thistledown, where six roads meet and the king goes to bed at eight. King Rowan is nine, and he's a good deal better at it than his uncles.

const HILL = ['#a9b763', '#84964a', '#5f7338', '#41512a'], SKY = ['#7fb2c4', '#b3d0c6', '#eee3bd'], EVE = ['#4d5a80', '#a07d8e', '#e8b48a'], BARK = ['#8a674a', '#634632', '#402d22'], OAK = ['#7f9e50', '#5d7f3f', '#3f5c33'], TIN = ['#c6ccca', '#8f9896', '#5d6666'], RED = ['#c25a45', '#8f3b30'], BLUE = ['#5b83a8', '#3f6080'], BRASS = ['#d8ab52', '#a27a30'], PAPER = '#f6efdc', CRAY = '#e08a2e', INK = '#2b2a28', LAMP = '#ffd892';
const ROWAN = { skin: 0, hair: 'wild', tint: 'red', young: 1, soft: 1, eyes: 'wide', head: ['coronet', BRASS, RED], chest: ['shirt', BLUE, BRASS] };
const GEN = { skin: 3, hair: 'bun', tint: 'grey', round: 1, chest: ['coat', RED, BRASS] };
const UNCLE = { skin: 0, hair: 'none', tint: 'brown', beard: 'moustache', thin: 1, brow: 'sly', head: ['felt', ['#4a4550', '#312d37'], RED], chest: ['coat', ['#4a4550', '#312d37'], TIN] };

const downs = (w, h, seed = 3, sky = SKY) => { const R = rng(seed + 60); R(); return bands(w, h, sky, seed) + f(`M-4 ${h * 0.56}Q${w * 0.2} ${h * 0.4} ${w * 0.42} ${h * 0.54}T${w * 0.8} ${h * 0.5}T${w + 4} ${h * 0.46}V${h + 4}H-4Z`, HILL[2]) + f(`M-4 ${h * 0.68}Q${w * 0.3} ${h * 0.52} ${w * 0.6} ${h * 0.66}T${w + 4} ${h * 0.6}V${h + 4}H-4Z`, HILL[1]) + l(`M${w * 0.56} ${h * 0.62}Q${w * 0.5} ${h * 0.74} ${w * 0.62} ${h * 0.86}T${w * 0.56} ${h + 4}`, '#e6d8a8', 7, 0.8) + f(`M-4 ${h * 0.84}Q${w * 0.3} ${h * 0.74} ${w * 0.6} ${h * 0.84}T${w + 4} ${h * 0.8}V${h + 4}H-4Z`, HILL[0]) + scatter(0, h * 0.82, w, h * 0.16, Math.round(w / 15), seed, () => l('M0 4V-6', HILL[2], 1.6) + f('M-3 -5Q-4 -10 0 -10Q4 -10 3 -5Z', '#6b8a4a') + l('M-3 -10l-1.500 -4M0 -10v-5M3 -10l1.500 -4', '#a874a8', 2), { turn: 12 }); };
const bubbles = (w, h, n = 9, seed = 4) => scatter(8, 8, w - 16, h * 0.7, n, seed, () => `<circle r="7" fill="#ffffff" opacity=".16"/><circle r="7" fill="none" stroke="#f4e8ff" stroke-width="1" opacity=".85"/><path d="M-4 -3Q-2 -6 1 -5.500" stroke="#fff" stroke-width="1.500" fill="none"/>`, { s: [0.5, 1.6], turn: 0 });
/** The lion. It was done in a hurry, with the orange one. */
const lion = (x, y, s, c = CRAY) => at(x, y, s, l('M-8 -14l-6 -7M-1 -17l0 -9M7 -15l5 -8M12 -9l9 -4M13 -1l9 2M10 6l7 6M2 10l1 9M-6 8l-5 8M-12 3l-9 4M-13 -5l-9 -3', c, 2.6) + l('M-10 -10Q0 -18 10 -9Q15 2 6 8Q-4 13 -11 5Q-16 -4 -10 -10Z', c, 2.4) + dot(-4, -4, 1.7, c) + dot(5, -4, 1.7, c) + l('M-3 3Q1 7 5 2M1 0v3', c, 1.8) + l('M13 9Q30 6 46 12M44 12L46 32M37 12L36 32M22 12L20 32M15 12L14 31M46 12Q60 4 56 -8M53 -9l6 -4M56 -10l1 -7', c, 2.5));
const pan = at(0, -4, 1, f('M-12 -46Q-12 -57 0 -57Q12 -57 12 -46Z', TIN[0]) + f('M4 -57Q12 -56 12 -46H7Q8 -52 4 -57Z', TIN[1]) + l('M12 -48L25 -51', TIN[2], 2.6) + l('M-13 -46H13', TIN[1], 2));
const grown = (x, y, s, o = {}) => man(x, y, s, { skin: '#d9a882', c: RED, legs: '#3d4a5a', hair: null, hat: pan, ...o });
const kid = (x, y, s, i = 0, o = {}) => man(x, y, s * 0.72, { skin: ['#e6bd9c', '#84543a', '#c79068', '#d9a882'][i % 4], c: [BLUE, HILL.slice(1), BRASS, ['#a874a8', '#7a5080']][i % 4], hair: ['#a3522c', '#2c2829', '#5d3f2a', '#cda863'][i % 4], legs: ['#e6bd9c', '#84543a', '#c79068', '#d9a882'][i % 4], ...o });
const rowan = (x, y, s, o = {}) => man(x, y, s * 0.76, { skin: '#e6bd9c', c: BLUE, hair: '#a3522c', legs: '#e6bd9c', hat: f('M-7 -49L-8 -58L-3 -54L0 -60L3 -54L8 -58L7 -49Z', BRASS[0]), ...o });
const planks = (w, h, seed = 3) => { const R = rng(seed + 5); R(); let o = box(0, 0, w, h, BARK[0]); for (let x = 0; x < w;) { const q = 20 + R() * 14; o += box(x, 0, q, h, R() > 0.5 ? '#967252' : '#7f5e43') + box(x + q - 1.5, 0, 2, h, BARK[2], 0.6) + dot(x + q / 2, 12 + R() * 20, 1.4, BARK[2]) + dot(x + q / 2, h * 0.7 + R() * 20, 1.4, BARK[2]); x += q; } return o + f(`M0 ${h * 0.86}H${w}V${h}H0Z`, BARK[1]) + l(`M0 ${h * 0.86}H${w}`, BARK[2], 2); };
const pinned = (x, y, r, g, a = 34, b = 28) => at(x, y, 1, box(-a / 2, -b / 2, a, b, PAPER) + g + dot(0, -b / 2 + 3, 1.6, RED[0]), ` rotate(${r})`);
const house33 = (w, h, seed) => planks(w, h, seed) + pinned(w * 0.18, 36, -6, lion(-4, 0, 0.36)) + (w > 200 ? pinned(w * 0.84, 40, 5, l('M-10 6L0 -8L10 6ZM-6 6v5h12v-5', BLUE[0], 2)) + pinned(w * 0.52, 30, -3, l('M-10 6q5 -14 10 0t10 -4', HILL[1], 2.2) + dot(8, -7, 3, CRAY)) : pinned(w * 0.86, 44, 7, l('M-9 6L0 -8L9 6Z', BLUE[0], 2)));
const cannon = (x, y, s, r = 0) => at(x, y, s, at(0, -9, 1, f('M-10 -6Q-14 0 -10 6L16 4.500V-4.500Z', '#4b4f55') + f('M-10 0Q-13 3 -10 6L16 4.500V0Z', '#2f3237') + box(15, -5.4, 3, 10.8, BRASS[0]) + dot(-13, 0, 2.2, BRASS[0]), ` rotate(${r})`) + dot(-3, -3.5, 5, BARK[1]) + dot(-3, -3.5, 1.6, BRASS[0]) + f('M-14 0L-9 -8H4L6 0Z', BARK[0], 0.5));

/** The Treehouse. The cannons are real. They've got a rule about the cannons. k = 0 … 1. */
function treehouse(k = 1, lit = false) {
  const g = lit ? LAMP : '#3a2f28', S = 0.62 + k * 0.38; let o = '';
  const hut = (x, y, w, h, c) => box(x - w / 2 - 4, y, w + 8, 3, BARK[2]) + box(x - w / 2, y - h, w, h, BARK[0]) + box(x + w * 0.2, y - h, w * 0.3, h, BARK[1]) + l(Array.from({ length: Math.floor(w / 5) }, (_, i) => `M${x - w / 2 + 4 + i * 5} ${y - h}V${y}`).join(''), BARK[2], 0.7, 0.6) + f(`M${x - w / 2 - 5} ${y - h + 1}L${x - w * 0.1} ${y - h - w * 0.42}L${x + w / 2 + 5} ${y - h + 1}Z`, c[0]) + f(`M${x - w * 0.1} ${y - h - w * 0.42}L${x + w / 2 + 5} ${y - h + 1}H${x + w * 0.16}Z`, c[1]) + box(x - w * 0.26, y - h * 0.72, w * 0.24, h * 0.36, g) + f(`M${x + w * 0.06} ${y}v${-h * 0.6}h${w * 0.24}v${h * 0.6}Z`, g);
  const leaf = (x, y, r, c = OAK) => f(`M${x - r} ${y}Q${x - r * 1.2} ${y - r * 0.8} ${x - r * 0.4} ${y - r * 0.9}Q${x} ${y - r * 1.5} ${x + r * 0.5} ${y - r * 0.9}Q${x + r * 1.3} ${y - r * 0.7} ${x + r} ${y}Q${x + r * 0.4} ${y + r * 0.6} ${x} ${y + r * 0.25}Q${x - r * 0.6} ${y + r * 0.6} ${x - r} ${y}Z`, c[1]) + f(`M${x - r * 0.8} ${y - r * 0.2}Q${x - r * 0.8} ${y - r * 0.8} ${x - r * 0.2} ${y - r * 0.8}Q${x + r * 0.2} ${y - r * 1.2} ${x + r * 0.5} ${y - r * 0.6}Q${x} ${y - r * 0.2} ${x - r * 0.8} ${y - r * 0.2}Z`, c[0]);
  o += leaf(-46, -88, 34, [OAK[1], OAK[2]]) + leaf(48, -92, 36, [OAK[1], OAK[2]]) + leaf(0, -116, 38, [OAK[1], OAK[2]]);
  o += f('M-26 5Q-14 -6 -13 -30Q-14 -50 -34 -66L-28 -72Q-10 -60 -5 -48L-4 -92H5L6 -50Q12 -64 30 -74L35 -67Q15 -50 14 -30Q14 -6 28 5Q12 0 4 6Q-8 0 -26 5Z', BARK[1]) + f('M5 -92L6 -50Q12 -64 30 -74L35 -67Q15 -50 14 -30Q14 -6 28 5Q16 1 8 4Q10 -30 2 -50Z', BARK[2]);
  o += leaf(-62, -76, 22) + leaf(66, -80, 22) + leaf(-24, -120, 24) + leaf(28, -122, 23);
  o += hut(1, -34, 28, 20, RED) + l('M-3 -31L-6 5M5 -31L4 5', '#c9b27c', 1.4) + l([0, 1, 2, 3, 4].map((i) => `M${-3.6 - i * 0.6} ${-26 + i * 7}H${4.8 - i * 0.2}`).join(''), '#c9b27c', 1.6);
  if (k > 0.25) o += hut(-44, -62, 24, 17, BLUE) + cannon(-64, -62, 0.62, 188) + box(-74, -62, 16, 3, BARK[2]) + l('M-58 -59L-30 -44', BARK[2], 2.2);
  if (k > 0.55) o += hut(46, -70, 26, 18, [HILL[0], HILL[2]]) + box(60, -70, 18, 3, BARK[2]) + cannon(69, -70, 0.66, -8) + l('M60 -67L30 -52', BARK[2], 2.2) + l('M-28 -64Q0 -52 30 -72M-28 -72Q0 -60 30 -80', '#c9b27c', 1.3) + l([-18, -8, 2, 12, 22].map((x) => `M${x} ${-59 - x * 0.18}v-9`).join(''), '#c9b27c', 1) + l('M-76 -60V-22', '#c9b27c', 1.4) + `<circle cx="-76" cy="-16" r="6" fill="none" stroke="${INK}" stroke-width="3"/>`;
  if (k > 0.8) o += hut(-2, -96, 22, 16, BRASS) + l('M-4 -122V-152', BARK[2], 2) + f('M-4 -152H30V-126H-4Z', PAPER) + lion(9, -138, 0.32) + cannon(12, -98, 0.5, -24) + [[-40, -52], [-14, -46], [16, -48], [42, -56]].map(([x, y]) => l(`M${x} ${y - 6}v5`, INK, 1) + dot(x, y + 1, 3, lit ? LAMP : RED[0])).join('');
  return '<ellipse cx="0" cy="6" rx="76" ry="7" fill="#41512a" opacity=".5"/>' + at(0, 0, S * 0.98, o);
}

const THISTLEDOWN = (panel) => {
  const W = 360, H = 200, h2 = 172, wide = (...p) => panel(W, ...p), half = (...p) => panel(h2, ...p);
  const attic = (w, seed) => box(0, 0, w, H, '#2e2a34') + f(`M0 0L${w / 2} -30L${w} 0V60L${w / 2} 14L0 60Z`, BARK[2]) + l(`M0 60L${w / 2} 14L${w} 60`, BARK[1], 5) + glow(w * 0.5, H * 0.56, H * 0.52, LAMP, 0.2) + scatter(6, 60, w - 12, 60, Math.round(w / 40), seed, () => dot(0, 0, 1.1, '#f5e8c4', 0.8));
  return [
    { id: '33-open', at: 32001, title: 'Thistledown', opening: true, page: [
      { cap: 'Six roads met on a hill, and there was a tree in the middle, and the tree had guns on it. It was raining, but it was the warm sort, and the sun was out as well. A bubble went by. Bram watched it, and it popped on his nose.', draw: () => wide(downs(W, H, 3), at(252, 152, 0.98, treehouse(1)), bubbles(W, H, 12, 5), l(scatterRain(W, H), '#fff', 1, 0.55), king(74, 190, 1.6)) },
      { half: 1, say: 'Halt! What\'s the password?', who: 'A sentry, aged six', draw: () => half(downs(h2, H, 5), kid(86, 190, 3.2, 1, { hat: at(0, 0, 1, pan), arm: [10, -50], hold: l('M0 14V-34', BARK[0], 3) + l('M-5 0H5', BARK[0], 2.6) }), bubbles(h2, H, 5, 6)) },
      { half: 1, say: 'I don\'t know it.', who: 'Bram', draw: () => half(downs(h2, H, 6), bust(11, 'think', 8, 30, 156)) },
      { half: 1, cap: 'She had a think. Then she whispered it in his ear, and she asked him again.', draw: () => half(downs(h2, H, 7), king(62, 176, 1.9), kid(108, 190, 1.9, 1, { flip: 1, hat: pan, arm: [14, -44] })) },
      { half: 1, say: 'You can come in now. Wipe your feet. Are you staying for tea? I\'m the king.', who: 'King Rowan, aged nine', draw: () => half(house33(h2, H, 8), face(ROWAN, 8, 32, 156)) }] },
    { id: '33-rules', at: 32200, title: 'The rules', page: [
      { cap: 'He\'d been king since he was six. He\'d written it all down. There were nine rules, and they were nailed to the trunk. A lawyer had been to look at them, from Quillon, to find the holes. He\'d gone away very quiet, and he\'d taken up gardening.', draw: () => wide(planks(W, H, 11), sheet(180, 102, 250, 172, [], { r: -1 }), at(180, 102, 1, [['1. Stop at four for tea.', -58], ['2. Nobody under ten fights.', -36], ['3. If you\'re out, lie down', -14], ['and count to twenty.', 4], ['4. No shouting at horses.', 26], ['5. Bed at eight. EVEN KINGS.', 48]].map(([t, y]) => serif(t, 0, y, 15.5, INK, ' font-weight="700"')).join('') + l('M-28 54H76', RED[0], 2.2) + lion(82, 68, 0.36), ' rotate(-1)')) },
      { half: 1, say: 'The big ones do the fighting. I tell them where. I\'m not allowed in it. I made that one up myself.', who: 'King Rowan', draw: () => half(house33(h2, H, 12), face(ROWAN, 8, 32, 156, 1)) },
      { half: 1, say: 'Best commander I\'ve ever had. He says "please". And he always wants to know why. You\'d be amazed what goes away, if somebody keeps asking you why.', who: 'His general, aged fifty-eight', draw: () => half(downs(h2, H, 13), face(GEN, 8, 32, 156)) },
      { cap: 'They had saucepans on. They came down the hill as fast as they could, with their knees up, and they were laughing, and there wasn\'t one of them under forty. Bram got hit with a wet sponge, and he had to lie down and count to twenty. He went back in, and it was four o\'clock.', draw: () => wide(downs(W, H, 14), grown(206, 176, 1.5, { flip: 1, arm: [22, -46], hold: f('M-7 -5Q0 -10 7 -5V5Q0 9 -7 5Z', '#e6c65a') }), grown(254, 184, 1.7, { flip: 1, skin: '#84543a', arm: [20, -44], hold: l('M4 8L-12 -26', BARK[0], 3.4) }), grown(306, 178, 1.5, { flip: 1, skin: '#e6bd9c', dress: 1, c: BLUE, arm: [20, -48], hold: f('M-7 -5Q0 -10 7 -5V5Q0 9 -7 5Z', '#e6c65a') }), at(92, 184, 1.5, king(0, 0, 1), ' rotate(-86)'), f('M96 142Q104 126 118 134Q124 146 108 150Q98 150 96 142Z', '#e6c65a') + l('M92 134l-8 -6M100 128l-2 -10M112 126l5 -9', '#cfe6f0', 2), bubbles(W, H, 8, 8)) }] },
    { id: '33-uncles', at: 32400, title: 'The uncles', page: [
      { cap: 'There were three uncles. They\'d all had a go at being king. One had been for a week, and one had been for a year, and one of them had only said that he was. They sat on a bench at the bottom of the tree, in their hats. They were waiting.', draw: () => wide(downs(W, H, 21), box(70, 150, 220, 7, BARK[0]) + box(70, 157, 220, 3, BARK[2]) + l('M86 160V192M274 160V192', BARK[1], 6), [[112, '#d9a882'], [180, '#e6bd9c'], [248, '#d9a882']].map(([x, s], i) => man(x, 172, 2, { sit: 1, skin: s, c: [['#4a4550', '#312d37'], ['#5a5246', '#3d372f'], ['#46525a', '#2e383f']][i], hair: null, beard: ['#5d3f2a', null, '#8c8b88'][i] || undefined, legs: '#2b2926', hat: f('M-11 -48Q-9 -64 0 -63Q9 -64 11 -48Z', '#312d37') + l('M-16 -48H16', '#312d37', 3) })).join('')) },
      { half: 1, say: 'He\'s bound to get it wrong sooner or later. They all do. One likes to be on hand.', who: 'Uncle Aubrey', draw: () => half(downs(h2, H, 22), face(UNCLE, 8, 32, 156)) },
      { half: 1, cap: 'They\'d been on hand for three years. Somebody took them out a sandwich every day. It was him. He cut the crusts off Aubrey\'s.', draw: () => half(downs(h2, H, 23), rowan(66, 188, 2.6, { arm: [22, -34], hold: `<ellipse cx="6" cy="2" rx="16" ry="4.5" fill="#fff"/>` + f('M-4 1L4 -11L14 1Z', '#f3e2b4') + f('M4 -11L14 1H9Z', '#d5b87c') }), man(146, 184, 2, { flip: 1, sit: 1, skin: '#d9a882', c: ['#4a4550', '#312d37'], hair: null, hat: f('M-11 -48Q-9 -64 0 -63Q9 -64 11 -48Z', '#312d37') + l('M-16 -48H16', '#312d37', 3), beard: '#5d3f2a' })) },
      { half: 1, say: 'Do they know that you know?', who: 'Bram', draw: () => half(house33(h2, H, 24), bust(11, 'think', 8, 30, 156)) },
      { half: 1, say: 'No. It\'d make them feel bad.', who: 'King Rowan', draw: () => half(house33(h2, H, 25), face({ ...ROWAN, eyes: undefined }, 8, 32, 156)) }] },
    { id: '33-question', at: 32600, title: 'One question', page: [
      { cap: 'It was ten to eight. He\'d got his nightshirt on, and he\'d still got his crown on. You could see the six roads from up there, going off into the dark, all with somebody on them. He\'d a lamp for each one. He lit them himself, so that people would know where the middle was.', draw: () => wide(bands(W, H, EVE, 31), f('M-4 130Q90 100 180 124T364 112V204H-4Z', HILL[3]), l('M180 150Q100 130 -4 142M180 150Q130 120 90 112M180 150Q190 120 214 108M180 150Q260 126 364 128M180 150Q240 170 330 204M180 150Q120 172 40 204', '#d9c48c', 3, 0.6), [[36, 140], [112, 118], [208, 112], [312, 130], [276, 180], [92, 184]].map(([x, y]) => glow(x, y, 12, LAMP, 0.3) + dot(x, y, 2.6, '#fff1c8')).join(''), box(-4, 168, 368, 7, BARK[0]) + box(-4, 175, 368, 30, BARK[1]), man(156, 170, 1.75, { dress: 1, skin: '#e6bd9c', c: ['#f1ece0', '#c9c4b5'], hair: '#a3522c', hat: f('M-7 -49L-8 -58L-3 -54L0 -60L3 -54L8 -58L7 -49Z', BRASS[0]) }), king(212, 170, 2.3)) },
      { half: 1, say: 'Can I ask you something? You\'ve been one longer than me. Do you get to stop?', who: 'King Rowan', draw: () => half(attic(h2, 32), face({ ...ROWAN, chest: ['shirt', ['#f1ece0', '#c9c4b5'], ['#f1ece0', '#c9c4b5']] }, 8, 32, 156)) },
      { half: 1, cap: 'Bram opened his mouth. He\'d fought thirty-two wars. He\'d been hit with an angel. Nobody had ever got through his guard as quickly as that.', draw: () => half(attic(h2, 33), bust(11, 'idle', 8, 30, 156)) },
      { half: 1, say: 'I don\'t know.', who: 'Bram', draw: () => half(attic(h2, 34), bust(11, 'think', 8, 30, 156, { flip: 1 })) },
      { half: 1, say: 'No. I thought you mightn\'t. It\'s eight o\'clock. You\'ve got to go as well, it says even kings.', who: 'King Rowan', draw: () => half(attic(h2, 35), face({ ...ROWAN, eyes: 'tired', chest: ['shirt', ['#f1ece0', '#c9c4b5'], ['#f1ece0', '#c9c4b5']] }, 8, 32, 156, 1)) }] },
    { id: '33-letters', at: 32800, title: 'When I\'m ten', page: [
      { half: 1, cap: 'They\'d put Bram in the top bunk. There was a biscuit tin on the shelf. He was only looking for a biscuit.', draw: () => half(attic(h2, 41), box(-4, 120, 180, 8, BARK[0]), at(86, 120, 1.5, box(-32, -30, 64, 30, RED[0]) + box(14, -30, 18, 30, RED[1]) + box(-35, -36, 70, 8, BRASS[0]) + lion(-12, -14, 0.36, PAPER))) },
      { cap: 'There were three letters in it. They were in pencil. One was to Uncle Aubrey, and one was to Uncle Crispin, and one was to Uncle Tad. It said on the front of all of them, not to be opened till I\'m ten.', draw: () => wide(planks(W, H, 42), [['Uncle Aubrey', 76, 84, -7], ['Uncle Crispin', 184, 110, 3], ['Uncle Tad', 288, 86, 8]].map(([t, x, y, r]) => at(x, y, 1, f('M-50 -32H54V36H-50Z', K, 0.22) + f('M-52 -34H52V34H-52Z', PAPER) + l('M-52 -34L0 2L52 -34', '#cdbf99', 1.6) + serif(t, 0, 14, 13, '#4a4a52', ' font-style="italic"') + serif('NOT TILL I\'M TEN', 0, 27, 7.6, RED[0], ' font-weight="700"'), ` rotate(${r})`)).join(''), at(330, 176, 1, l('M-40 0L20 -8', '#e0b04c', 5) + f('M20 -11L30 -9L20 -5Z', '#f3d9ae'))) },
      { half: 1, cap: 'Bram had been well brought up. He didn\'t open them. But Aubrey\'s had been stuck down with jam, and it had come undone by itself.', draw: () => half(attic(h2, 43), at(86, 110, 1.3, f('M-52 -34H52V34H-52Z', PAPER) + f('M-52 -34L0 -66L52 -34Z', '#dccfa9') + f('M-40 -40H40V6H-40Z', '#fffaf0') + l('M-32 -30H30M-32 -20H32M-32 -10H20', '#7f8791', 1.6) + f('M-52 -34L0 6L52 -34V34H-52Z', PAPER) + l('M-52 -34L0 6L52 -34', '#cdbf99', 1.6) + f('M-10 2Q-14 14 -2 13Q12 16 10 4Q2 -6 -10 2Z', '#9c2f3c')), glow(140, 170, 40, LAMP, 0.2)) },
      { cap: 'Dear Uncle Aubrey, I know you want me to get it wrong. It\'s all right. I would like you to have it when I am ten because I want to learn to swim. It isn\'t hard. You just ask people what is the matter. If you get scared at night the lamp is on the left. Love from Rowan (king).', draw: () => wide(attic(W, 44), sheet(180, 100, 210, 176, [], { r: 2 }), at(180, 100, 1, ['Dear Uncle Aubrey,', 'I know you want me', 'to get it wrong.', 'It\'s all right.'].map((t, i) => serif(t, 0, -52 + i * 26, 17, '#4a4a52', ' font-style="italic"')).join('') + l('M-60 50H50', '#4a4a52', 1.4, 0.4) + at(52, 62, 0.5, lion(0, 0, 0.8)), ' rotate(2)')) }] },
    { id: '33-swim', at: 33000, title: 'A quarter to four', page: [
      { cap: 'Bram won it on the Friday, at a quarter to four. Rowan had made him do it properly. He said it wasn\'t any good if you let people. He sat at the top of the ladder with his chin on his knees, and he looked at the crown for a while, and he held it out.', draw: () => wide(downs(W, H, 51), box(-4, 144, 200, 8, BARK[0]) + box(-4, 152, 200, 6, BARK[2]) + l('M160 158V204M182 158V204M160 172H182M160 188H182', '#c9b27c', 3), man(138, 146, 2.1, { sit: 1, skin: '#e6bd9c', c: BLUE, hair: '#a3522c', legs: '#e6bd9c', arm: [32, -28], hold: at(4, 2, 0.9, f('M-10 0L-12 -12L-5 -5L0 -14L5 -5L12 -12L10 0Z', BRASS[0])) }), king(250, 192, 2, { flip: 1, arm: [18, -40] }), bubbles(W, H, 8, 9)) },
      { half: 1, say: 'Uncle Aubrey\'s next, really.', who: 'King Rowan', draw: () => half(house33(h2, H, 52), face({ ...ROWAN, eyes: undefined }, 8, 32, 156)) },
      { half: 1, say: 'I could look after it. Just for the summer. I\'d hang it on a hook, and it\'d be there when you wanted it.', who: 'Bram', draw: () => half(house33(h2, H, 53), bust(11, 'idle', 8, 30, 156)) },
      { half: 1, say: 'Is that a real thing? Can you do that?', who: 'King Rowan', draw: () => half(house33(h2, H, 54), face(ROWAN, 8, 32, 156, 1)) },
      { half: 1, say: 'I\'m a king. I\'ve just made it up. Go on. You\'ve got till four.', who: 'Bram', draw: () => half(house33(h2, H, 55), bust(11, 'cool', 8, 30, 156)) },
      { cap: 'It was a good pond. It was the uncles who taught him. Aubrey had been a champion, it turned out, before all of this. Nobody had ever asked him. He held him up in the middle, with one hand, and he didn\'t tell him when he let go.', draw: () => wide(bands(W, H, SKY, 56), f('M-4 76Q90 54 180 74T364 66V204H-4Z', HILL[1]), f('M-4 108Q180 92 364 108V204H-4Z', '#6fa3ab') + f('M-4 150Q180 138 364 152V204H-4Z', '#578790') + l('M30 124h40M92 136h30M250 120h46M280 168h50M40 172h46M120 180h30', '#d8ecea', 2, 0.7), at(142, 150, 1.9, f('M-14 4L-12 -14Q0 -22 12 -14L14 4Z', ['#d9a882'][0]) + dot(0, -24, 7, '#d9a882') + f('M-8 -26Q-8 -36 0 -36Q8 -36 8 -26Z', '#312d37') + l('M-12 -27H12', '#312d37', 2.4) + f('M-6 -21Q0 -18 6 -21L4 -18Q0 -16 -4 -18Z', '#5d3f2a') + l('M10 -10L34 -2', '#d9a882', 5) + l('M-18 5Q0 0 20 5', '#d8ecea', 2)), at(228, 146, 1.6, f('M-26 0Q-10 -8 8 -4L10 4H-26Z', '#e6bd9c') + dot(14, -5, 7, '#e6bd9c') + f('M7 -8Q8 -16 16 -14Q23 -11 20 -4Q14 -11 7 -8Z', '#a3522c') + l('M8 0L26 6M8 -2L22 -16', '#e6bd9c', 4) + l('M-34 5Q-10 0 34 6', '#d8ecea', 2.4) + dot(-32, -8, 2, '#d8ecea') + dot(-28, -15, 1.6, '#d8ecea') + dot(-38, -13, 1.4, '#d8ecea')), man(38, 126, 1.2, { sit: 1, skin: '#e6bd9c', c: ['#5a5246', '#3d372f'], hair: '#5d3f2a' }), man(68, 124, 1.2, { sit: 1, skin: '#d9a882', c: ['#46525a', '#2e383f'], beard: '#8c8b88', hair: '#8c8b88', arm: [8, -42] })) },
      { move: 1, say: 'It was up on the wall with my drawings. Everybody\'s looking at the queens. But black\'s just gone and moved a little one, right at the side, two squares. Nobody\'s watching him. I\'d watch him.', who: 'Rowan', draw: () => wide(house33(W, H, 57), face({ ...ROWAN, head: undefined }, 6, 26, 142), sheet(262, 104, 170, 112, [], { r: 4 }), at(262, 104, 1, serif('16... a5', 0, 2, 38, INK, ' font-weight="700"') + lion(-14, 32, 0.5) + at(56, 44, 0.9, l('M-7 0H7M-4 0L-2 -10H2L4 0', BLUE[0], 2.2) + `<circle cx="0" cy="-14" r="4.6" fill="none" stroke="${BLUE[0]}" stroke-width="2.2"/>`), ' rotate(4)')) }] },
  ];
};
const scatterRain = (w, h) => { const R = rng(91); let d = ''; for (let i = 0; i < 26; i++) d += `M${(R() * w).toFixed(0)} ${(R() * h).toFixed(0)}l-1 9`; return d; };

const WORLDS = lights('thistle', [['#dcc790', '#9b8a55'], ['#4a4a58', '#2d2e39']], [
  ['sunrain', false, [80, 48, 18, '#fff7d2'], ['#86b6c4', '#b9d3c4', '#f0e6bd'], ['#9fb08a', '#7d946c'], ['#a9b763', '#86984c', '#61753a', '#43532c']],
  ['tea', false, [270, 60, 18, '#fff0c0'], ['#c6b68c', '#e2d09a', '#f6e9bd'], ['#b4a871', '#8f8a59'], ['#c1b45e', '#998f49', '#6f6c39', '#4c4c2b']],
  ['bedtime', false, [200, 112, 22, '#ffcf96'], ['#56628a', '#a8849a', '#efbb90'], ['#8a7a86', '#665b6e'], ['#8f9258', '#6d7348', '#4e563a', '#35402c']],
  ['sixlamps', true, [70, 50, 14, '#fbf0d2'], ['#1d2440', '#343f63', '#6b6b8c'], ['#44496a', '#31354f'], ['#576a47', '#41533a', '#2f3e30', '#212c26']],
  ['swim', false, [160, 38, 16, '#ffffff'], ['#6faec9', '#a7d0d3', '#e9ecca'], ['#93b295', '#719578'], ['#9ebe68', '#7a9f50', '#597c3f', '#3e5a30']],
]);
const thist = `<path d="M0 0Q-2 -14 0 -28M0 -8Q-10 -10 -15 -17M0 -14Q9 -15 14 -23" stroke="#5f7338" stroke-width="2.200" fill="none"/><path d="M-5 -28Q-6 -35 0 -35Q6 -35 5 -28Q0 -25 -5 -28ZM11 -23Q10 -28 14 -28Q19 -28 17 -23Q14 -21 11 -23Z" fill="#6b8a4a"/><path d="M-4 -34L-7 -42L-2 -38L0 -44L2 -38L7 -42L4 -34ZM12 -28L10 -33L14 -31L18 -33L16 -28Z" fill="#a874a8"/><path d="M-3 -6l-7 3M2 -4l7 2" stroke="#84964a" stroke-width="2.400"/>`;
const oakp = `<path d="M-4 0Q-1 -14 -3 -26H4Q2 -12 6 0Z" fill="#634632"/><path d="M-20 -24Q-28 -40 -13 -45Q-6 -58 8 -54Q23 -51 20 -38Q26 -24 10 -21Q-6 -16 -20 -24Z" fill="#5d7f3f"/><path d="M-15 -30Q-18 -40 -8 -42Q-2 -50 8 -47Q4 -34 -15 -30Z" fill="#7f9e50"/><path d="M8 -20V-9" stroke="#c9b27c" stroke-width="1.300"/><circle cx="8" cy="-5" r="4" fill="none" stroke="#2b2a28" stroke-width="2.400"/>`;
const kite = `<path d="M0 0L2 -20" stroke="#634632" stroke-width="2"/><path d="M2 -20Q12 -26 16 -36" stroke="#f6efdc" stroke-width="1" fill="none"/><path d="M8 -44L18 -52L27 -42L17 -31Z" fill="#c25a45"/><path d="M18 -52L27 -42L17 -31Z" fill="#8f3b30"/><path d="M8 -44L27 -42M18 -52L17 -31" stroke="#f6efdc" stroke-width="1"/>`;
const signp = `<path d="M-2 0V-40H2V0Z" fill="#634632"/><path d="M-17 -40H9L14 -36L9 -32H-17ZM16 -30H-9L-14 -26L-9 -22H16ZM-15 -20H8L13 -16L8 -12H-15Z" fill="#8a674a"/><path d="M-12 -36H4M-4 -26H11M-10 -16H3" stroke="#f6efdc" stroke-width="1.700"/>`;
const drum33 = `<path d="M-13 -3V-18H13V-3Q0 3 -13 -3Z" fill="#c25a45"/><path d="M5 0V-18H13V-3Q9 -1 5 0Z" fill="#8f3b30"/><ellipse cx="0" cy="-18" rx="13" ry="4" fill="#f6efdc"/><path d="M-13 -16L-6 -1L1 -15L7 0L13 -16" stroke="#d8ab52" stroke-width="1.500" fill="none"/><path d="M-4 -20L-14 -31M4 -20L12 -32" stroke="#634632" stroke-width="2"/>`;
const fort = `<path d="M-20 0Q-14 -26 -3 -27Q12 -28 20 0Z" fill="#5b83a8"/><path d="M4 -27Q13 -24 20 0H8Q10 -16 4 -27Z" fill="#3f6080"/><path d="M-6 0Q-5 -14 1 -15Q6 -12 6 0Z" fill="#2b2a28"/><path d="M-3 -27V-40" stroke="#634632" stroke-width="1.800"/><path d="M-3 -40L11 -36L-3 -31Z" fill="#e08a2e"/>`;
const PROPS = [[prop(12, thist, 1), 17, 45, 12], [prop(18, oakp, 1), 26, 57, 7], [prop(10, signp), 18, 43, 3], [prop(13, drum33), 16, 34, 3], [prop(19, fort), 22, 41, 3], [prop(9, kite), 20, 53, 2]];
const HORIZON = 'M-10 230V146Q40 118 90 138T190 128T290 134T410 122V240H-10Z';
const beyond = (a, b) => `<path d="M-10 164Q70 144 160 158T410 148V204H-10Z" fill="${b}" opacity=".55"/><path d="M90 139Q104 150 96 164M290 135Q276 148 284 162M190 129Q196 146 188 160" stroke="#f0e2b4" stroke-width="2.600" fill="none" opacity=".6"/><path d="M308 134q-12 -4 -6 -14q-2 -12 12 -11q13 -2 12 10q8 10 -4 15Z" fill="${b}"/><path d="M312 142v-12h5v12Z" fill="${a}"/><circle cx="60" cy="112" r="5" fill="none" stroke="#fff" stroke-width="1" opacity=".6"/><circle cx="238" cy="98" r="7" fill="none" stroke="#fff" stroke-width="1" opacity=".55"/><circle cx="152" cy="106" r="3.600" fill="none" stroke="#fff" stroke-width="1" opacity=".6"/>`;
const PLACES = places(`
Six Roads | They all said it was the other one's turn.
Warm Rain | It isn't worth putting your hood up.
Halt! | She's six.
The Password | It's "custard". She told you.
Shoes Off | They're in a row. There's a cannonball in one of them.
Rule One | It's gone four. Put him down.
Rule Four | It said sorry to the horse as well.
Rule Nine | It only says "be nice". It took him all morning.
The Lawyer's Garden | It's from a cutting. He writes to them.
Saucepan Hill | Mind out! They can't see where they're going.
Count to Twenty | And no skipping.
Eleven, Twelve, Fifteen | He's skipping.
A Wet Sponge | You're out.
You're Not Out | It has to be the front.
Yes, But Why? | They'd never had to say it out loud before.
But Why, Though? | He's gone away to think about it.
Uncle's Bench | They've worn it into three.
Uncle Crispin's Year | He'd put up the price of Tuesdays.
Uncle Tad's Kingdom | He only said that he was.
No Crusts | It's in the left-hand one.
The Tyre | You have to say "wheee". It's the law here.
Tin Drum | It's six in the morning, sir. He's seven.
Bubble | Don't. Oh.
Another Bubble | You can have that one.
A Real Cannon | There's a rule about it. It's a good rule.
Den | Grown-ups can come in if they bend.
Grown-Ups Only | It's a very boring shed.
A Lost Tooth | It's been sent to the Treasury.
Mostly Mud | It's a pie. You've got to say it's nice.
Conker Reserve | It's held in case of war.
Tax on "When You're Older" | It's sixpence. It has paid for the school.
Lamp for the North Road | Somebody's on it. You can tell.
Lamp for the Sea Road | He does that one last. He likes that one.
Ten to Eight | He's having a biscuit, very slowly.
Even Kings | It's underlined.
Do You Get to Stop? | He didn't know what to say.
The Top Bunk | You're on it. You're a guest.
The Biscuit Tin | There aren't any.
In Pencil | He'd rubbed bits out.
Jam | It isn't a very good glue.
What's the Matter? | You just ask them. That's all it is.
The Lamp's on the Left | It's there. He checked.
Not If You Let Them | He'd know.
A Quarter to Four | That's plenty of time.
Just for the Summer | It's a real thing. He's just made it up.
Champion, Under-Twelves | It's Aubrey. He's got a little cup.
One Hand | He's got you.
No Hands | He didn't tell him.
Still Going | He's nearly over at the other side. Don't shout.
The Treehouse | There's a hook by the door. There's a crown on it. It's the right height for ten.`);

const ppl = (skin, c) => f('M-16 -30L-14 -78Q0 -87 14 -78L18 -30Q0 -24 -16 -30Z', c[0]) + f('M4 -84Q11 -82 14 -78L18 -30Q12 -27 7 -27Z', c[1]) + l('M-15 -46H16', BRASS[0], 3) + dot(2, -95, 11, skin) + dot(8, -96, 1.4, K) + l('M4 -90Q8 -87 12 -91', K, 1.5) + f('M-11 -98Q-11 -114 3 -114Q17 -114 16 -98Z', TIN[0]) + f('M7 -113Q17 -112 16 -98H10Q12 -106 7 -113Z', TIN[1]) + l('M-12 -98H17', TIN[2], 2.4) + l('M-12 -100L-28 -105', TIN[2], 3.6) + l('M-8 -72L28 -60', c[0], 8) + l('M12 -72L34 -92', c[1], 7) + dot(30, -59, 4, skin) + dot(36, -94, 4, skin);
const WAR = {
  army: {
    foot: { gait: 'run', body: ppl('#d9a882', RED) + l('M36 -94L52 -130', BARK[0], 5) + l('M32 -102L46 -96', BARK[1], 4) + at(30, -58, 0.8, dot(0, 0, 12, '#8a674a') + dot(0, 0, 3, BRASS[0])), legs: [[-6, -32, 32, 9, '#3d4a5a'], [8, -32, 32, 9, '#2b3541']] },
    second: { gait: 'run', body: ppl('#84543a', BLUE) + f('M29 -104Q38 -112 48 -104V-92Q38 -86 29 -92Z', '#e6c65a') + dot(34, -99, 1.5, '#b8963a') + dot(42, -97, 1.5, '#b8963a') + l('M38 -86v7M44 -88v8', '#cfe6f0', 1.6), legs: [[-6, -32, 32, 9, '#4a4038'], [8, -32, 32, 9, '#332c26']] },
    flag: (s) => l('M0 0V-150', BARK[1], 3.4) + f(`M0 -150Q24 ${-157 - s * 4} 58 ${-149 + s * 3}V${-103 + s * 3}Q24 ${-111 - s * 3} 0 -104Z`, PAPER) + lion(17, -130 - s, 0.62), dust: '#dccf96' },
  stone: ({ pawn, drum, ring, ball, box, part, M, V, pole }) => [pawn(), drum(0.17, 0.155, 0.17, M(0, 1.05, 0, 0, 0, 0.1), 1), ring(0.17, 0.016, M(0.012, 0.97, 0, Math.PI / 2, -0.1, 0), 1), drum(0.017, 0.022, 0.26, M(-0.28, 1.08, 0, 0, 0, 1.45), 2), box(0.035, 0.64, 0.07, M(0.36, 0.86, 0.26, 0, 0, -0.32), 2), box(0.04, 0.05, 0.26, M(0.29, 0.66, 0.26, 0, 0, -0.32), 2), ball(0.05, 0.26, 0.58, 0.26, 0), pole(V(0.1, 0.66, 0.2), V(0.26, 0.58, 0.26), 0.035), drum(0.19, 0.19, 0.03, M(0.24, 0.62, -0.18, 0, 0, Math.PI / 2 - 0.1), 2, false, 24), ball(0.04, 0.265, 0.62, -0.18, 1), ring(0.185, 0.02, M(0, 0.46, 0, Math.PI / 2, 0, 0), 1), part(0.028, M(0.165, 1.08, 0.05), 3), part(0.028, M(0.165, 1.08, -0.05), 3)],
  mat: [[0.062, 0.062, 0.04], [0.25, 0.25, 0.165], [1, 0.68, 0.3], [0.07, 0.078, 0.066], 0.62], best: 'prq',
  lines: ['There\'s a little girl. She wants to know what the password is. I\'ve panicked, sir.', 'They\'re coming down the hill with pans on. They\'re all about fifty. They look so happy.', 'I\'m out. I\'ve got to count to twenty.', 'Harris says he isn\'t out. There\'s been a discussion. He\'s out.', 'It\'s four o\'clock. There\'s cake. It\'s for both sides.', 'We shouted at a horse, and we had to write a letter.', 'Their guns are real, sir. They\'re full of flour.', 'They want to know why we\'re here. I said orders. They said, yes, but why?', 'I\'ve had a long talk with a boy of five. I don\'t think I want to be a soldier.', 'It\'s the drum again.', 'There are three men in hats on a bench. They said to say that they\'re not with anyone.', 'We charged, and it turned out to be tig.', 'Venn\'s found a really good stick.', 'They had us tied to a tree. They forgot. They\'re very sorry.', 'The general\'s got a sponge in each hand, and she\'s laughing. Run!', 'There\'s a sign on the ladder. It says "no grown-ups". We\'ve sent for a smaller sergeant.', 'You can see him up there, with a lamp. He\'s counting us, to see if we\'re all in.', 'We\'ve got as far as the rope bridge. It says one at a time, and no jumping. Somebody jumped.', 'It\'s ten to eight. They\'ve started brushing their teeth.', 'He\'s come to the top of the ladder. He says well played, and he means it.'],
};
const AIR = { n: 34, tones: ['#ffffff', '#f4e6ff', '#e2f4ff'], born(p, w, h, first, rnd) { p.w = w; p.h = h; p.bub = Math.random() < 0.42; if (p.bub) { p.x = rnd(0, 1) * w; p.y = first ? rnd(0.1, 1) * h : h * rnd(0.6, 1); p.r = rnd(3, 11); p.v = rnd(8, 22); p.a = rnd(0, 6); p.life = rnd(6, 13); if (!first) p.t = 0; } else { p.x = rnd(0, 1.05) * w; p.y = first ? rnd(0, 1) * h : -10; p.v = rnd(230, 330); } }, move(p, dt, wind, u) { if (p.bub) { p.y -= p.v * u * dt; p.x += (Math.sin(p.t * 1.1 + p.a) * 12 + wind * 14) * u * dt; } else { p.y += p.v * u * dt; if (p.y > p.h + 10) { p.y = -10; p.x = Math.random() * p.w * 1.05; } } }, draw(g, p, u) { if (!p.bub) { g.globalAlpha = 0.34; g.lineWidth = 0.9 * u; g.beginPath(); g.moveTo(p.x, p.y); g.lineTo(p.x + 0.8 * u, p.y - 8 * u); g.stroke(); return; } const left = p.life - p.t, R = p.r * u * (1 + 0.04 * Math.sin(p.t * 5)); if (left < 0.22) { const q = 1 - left / 0.22; g.globalAlpha = 0.8 * (1 - q); g.lineWidth = u; for (let i = 0; i < 7; i++) { const a = i * 0.9; g.beginPath(); g.moveTo(p.x + Math.cos(a) * R * (1 + q * 0.4), p.y + Math.sin(a) * R * (1 + q * 0.4)); g.lineTo(p.x + Math.cos(a) * R * (1.2 + q * 0.6), p.y + Math.sin(a) * R * (1.2 + q * 0.6)); g.stroke(); } return; } const fade = Math.min(1, p.t); g.globalAlpha = 0.1 * fade; g.beginPath(); g.arc(p.x, p.y, R, 0, 6.3); g.fill(); g.lineWidth = u; ['#f7b9d4', '#b9e3f2', '#f3e7a8'].forEach((c, i) => { g.strokeStyle = c; g.globalAlpha = 0.62 * fade; g.beginPath(); g.arc(p.x, p.y, R, i * 2.1 + p.t * 0.4, i * 2.1 + 2.1 + p.t * 0.4); g.stroke(); }); g.strokeStyle = '#ffffff'; g.lineWidth = 1.4 * u; g.globalAlpha = 0.85 * fade; g.beginPath(); g.arc(p.x, p.y, R * 0.68, 3.5, 4.4); g.stroke(); } }; // warm rain with the sun out; and somebody up there has got the bubble pipe
const call = (tone, k) => { for (let i = 0; i < 9; i++) tone({ freq: 190 + (i % 2) * 60, dur: 0.05, noise: true, gain: 0.022 * (1 - i * 0.09), delay: i * 0.145 }); const T = [0, 0.2, 0.3, 0.4, 0.6, 0.8, 1, 1.1, 1.2, 1.4]; T.forEach((d, i) => { tone({ freq: 640, dur: 0.045, noise: true, gain: 0.026, delay: 1.7 + d }); tone({ freq: 880 + (i % 3) * 30, dur: 0.06, type: 'triangle', gain: 0.011, delay: 1.7 + d }); }); if (k > 0.5) tone({ freq: 1250, dur: 0.07, type: 'sine', gain: 0.018, delay: 3.6, slide: 1.8 }); }; // somebody running, a tin drum, and a bubble
const LAND = { name: 'Thistledown', queen: 'King Rowan Thistle, aged nine', worlds: WORLDS, places: PLACES, seat: treehouse, seatW: 92, home: 'The Treehouse', kind: 'thistle', props: PROPS, horizon: HORIZON, beyond, war: WAR, air: AIR, call };

return { LAND, STORY: THISTLEDOWN };
})();

export const LAND34 = (() => {
// The thirty-fourth land: Sunder, which is owed money by every crown on the map. Queen Zahra, three hundred steps, and a line in a book that everyone has been reading from the wrong end.

const GRASS = ['#e0b356', '#c28f3b', '#93672b', '#5e421f'], CLAY = ['#d9a273', '#b87a50', '#8a5537', '#573422'], IND = ['#3f5488', '#2c3b66', '#1c2646'], SKY = ['#5f9ea8', '#a9c7b4', '#f0dba4'], LOW = ['#6d3f56', '#c4694f', '#f0b063'], WHITE = '#f6ecd4', COPP = ['#d08a4a', '#96592b'], TREE = ['#8b9a4e', '#667338', '#434f2a'], INK = '#231c1e', LAMP = '#ffd38a', PAPER = ['#f3e6c4', '#bda574'];
const ZAHRA = { skin: 5, hair: 'updo', tint: 'black', brow: 'hard', chest: ['robe', IND, COPP] };
const CLERK = { skin: 4, hair: 'short', tint: 'grey', old: 1, specs: 1, chest: ['tunic', [WHITE, '#cfc0a0'], IND] };
const SPEAR = { skin: 5, hair: 'short', tint: 'black', brow: undefined, chest: ['tunic', IND, COPP] };

const acacia = (x, y, s) => at(x, y, s, f('M-3 0Q0 -16 -8 -34L-22 -48H-18L-4 -36L0 -50L4 -36L20 -50H24L6 -32Q2 -14 5 0Z', '#5a3b26') + f('M-46 -46Q-34 -62 -8 -60Q22 -66 46 -48Q24 -44 0 -46Q-24 -42 -46 -46Z', TREE[1]) + f('M-40 -49Q-26 -60 -6 -59Q14 -62 30 -56Q6 -52 -40 -49Z', TREE[0]));
const plain = (w, h, seed = 3, sky = SKY, river = 1) => { const R = rng(seed + 70); R(); return bands(w, h, sky, seed) + f(`M-4 ${h * 0.55}Q${w * 0.3} ${h * 0.5} ${w * 0.6} ${h * 0.54}T${w + 4} ${h * 0.5}V${h + 4}H-4Z`, GRASS[2]) + acacia(w * 0.2, h * 0.57, 0.36) + acacia(w * 0.82, h * 0.54, 0.28) + f(`M-4 ${h * 0.6}Q${w * 0.4} ${h * 0.56} ${w + 4} ${h * 0.6}V${h + 4}H-4Z`, GRASS[0]) + (river ? f(`M${w * 0.44} ${h * 0.58}L${w * 0.5} ${h * 0.66}L${w * 0.43} ${h * 0.75}L${w * 0.54} ${h * 0.86}L${w * 0.44} ${h + 4}H${w * 0.72}L${w * 0.68} ${h * 0.86}L${w * 0.55} ${h * 0.75}L${w * 0.57} ${h * 0.66}L${w * 0.47} ${h * 0.58}Z`, CLAY[2]) + f(`M${w * 0.47} ${h * 0.58}L${w * 0.57} ${h * 0.66}L${w * 0.55} ${h * 0.75}L${w * 0.68} ${h * 0.86}L${w * 0.72} ${h + 4}H${w * 0.62}L${w * 0.6} ${h * 0.86}L${w * 0.5} ${h * 0.75}L${w * 0.54} ${h * 0.66}Z`, CLAY[3]) : '') + scatter(0, h * 0.64, river ? w * 0.4 : w, h * 0.34, Math.round(w / 9), seed, () => l('M-3 3l-3 -10M0 3v-13M3 3l3 -10', GRASS[1], 1.5), { turn: 10 }) + (river ? scatter(w * 0.72, h * 0.64, w * 0.28, h * 0.34, Math.round(w / 14), seed + 3, () => l('M-3 3l-3 -10M0 3v-13M3 3l3 -10', GRASS[1], 1.5), { turn: 10 }) : '') + l(`M${w * 0.62} ${h * 0.16}q4 -4 8 0q4 -4 8 0M${w * 0.7} ${h * 0.24}q3 -3 6 0q3 -3 6 0`, INK, 1.5); };
/** Shelf after shelf of books. All of them are the same book. */
const books = (w, h, seed = 2, lamp = 1) => { const R = rng(seed + 8); R(); let o = box(0, 0, w, h, CLAY[3]); for (let y = 0; y < h * 0.84; y += 44) { for (let x = 3; x < w - 4;) { const q = 6 + R() * 8, t = 27 + R() * 9; o += box(x, y + 38 - t, q - 1, t, [IND[0], COPP[0], CLAY[1], '#8f3f35', TREE[1], WHITE][Math.floor(R() * 6)]) + box(x + 1, y + 38 - t * 0.7, q - 3, 2, WHITE, 0.5); x += q; } o += box(0, y + 38, w, 6, CLAY[2]); } return o + box(0, h * 0.86, w, h * 0.16, CLAY[1]) + box(0, h * 0.86, w, 3, CLAY[3]) + (lamp ? box(0, 0, w, h, '#2a1a18', 0.28) + glow(w * 0.5, h * 0.5, h * 0.55, LAMP, 0.2) : ''); };
const spearman = (x, y, s, o = {}) => man(x, y, s, { skin: '#66412e', c: IND, legs: '#66412e', hair: '#1a1718', hat: l('M-7 -50Q0 -46 7 -50', COPP[0], 2.4), ...o });
const shield = (x, y, s, n = 14) => at(x, y, s, f('M0 -30Q15 -18 13 2Q11 20 0 30Q-11 20 -13 2Q-15 -18 0 -30Z', WHITE) + f('M0 -30Q15 -18 13 2Q11 20 0 30Z', '#d3c4a2') + l([0, 1, 2].map((r) => { const y0 = -14 + r * 13; return n > r * 5 ? `M-7 ${y0 - 4}v8M-3.500 ${y0 - 4}v8M0 ${y0 - 4}v8M3.500 ${y0 - 4}v8M-9 ${y0 + 3}L6 ${y0 - 3}` : ''; }).join(''), IND[1], 1.6));
const balance = (x, y, s) => at(x, y, s, l('M0 24V-26M-24 -20L24 -28', COPP[1], 3) + f('M-10 26H10L6 20H-6Z', COPP[1]) + dot(0, -26, 3.4, COPP[0]) + l('M-24 -20L-32 0M-24 -20L-16 0', COPP[0], 1.3) + f('M-34 0H-14Q-16 9 -24 9Q-32 9 -34 0Z', COPP[0]) + l('M24 -28v7', COPP[0], 1.3));
const coin = (x, y, s = 1) => at(x, y, s, `<ellipse cx="0" cy="2.500" rx="9" ry="3.600" fill="${COPP[1]}"/><ellipse cx="0" cy="0" rx="9" ry="3.600" fill="#e8b84a"/><ellipse cx="0" cy="0" rx="5" ry="1.800" fill="none" stroke="#a9792a" stroke-width="1"/>`);

/** The Reckoning. There's a step for every year. k = 0 … 1. */
function reckoning(k = 1, lit = false) {
  const g = lit ? LAMP : CLAY[3], n = 3 + Math.round(k * 7), sh = 9.4, W0 = 44 + k * 56; let o = '<ellipse cx="0" cy="6" rx="108" ry="7" fill="#5e421f" opacity=".5"/>';
  for (let i = 0; i < n; i++) { const w = W0 - i * ((W0 - 16) / n), y = 4 - i * sh; o += box(-w, y - sh, w * 2, sh, i % 2 ? CLAY[0] : '#cf9465') + box(w * 0.42, y - sh, w * 0.58, sh, i % 2 ? CLAY[1] : '#ab6f47') + box(-w, y - sh, w * 2, 1.6, '#ecc497') + l(Array.from({ length: Math.floor((w * 2) / 11) }, (_, j) => { const x = -w + 6 + j * 11; return Math.abs(x) < 13 ? '' : i % 3 === 0 ? `M${x} ${y - 2.4}l2.500 -4l2.500 4` : i % 3 === 1 ? `M${x} ${y - 2.4}v-4` : `M${x} ${y - 4.4}h4`; }).join(''), i % 3 === 1 ? IND[1] : WHITE, 1.3, 0.85); if (i % 2 && i < n - 1) o += l([-1, 1].map((q) => `M${q * (w - 6)} ${y - sh + 1}v-4M${q * (w - 13)} ${y - sh + 1}v-4`).join(''), CLAY[3], 1.6); if (k > 0.55 && i % 3 === 2) o += [-0.62, 0.62].map((q) => f(`M${q * w - 3} ${y - 1}v-5q3 -3 6 0v5Z`, g)).join(''); }
  o += f(`M-15 4L-7 ${4 - n * sh}H7L15 4Z`, '#e6b487') + f(`M4 4L2 ${4 - n * sh}H7L15 4Z`, CLAY[0]) + l(Array.from({ length: n * 3 }, (_, i) => { const y = 4 - (i + 0.5) * (sh / 3), q = 15 - ((4 - y) / (n * sh)) * 8; return `M${-q} ${y.toFixed(1)}H${q}`; }).join(''), CLAY[2], 0.9, 0.8);
  const t = 4 - n * sh;
  o += box(-13, t - 17, 26, 17, WHITE) + box(4, t - 17, 9, 17, '#d3c4a2') + f(`M-5 ${t}V${t - 9}Q0 ${t - 15} 5 ${t - 9}V${t}Z`, g) + f(`M-16 ${t - 17}H16L13 ${t - 22}H-13Z`, CLAY[1]) + l(`M-10 ${t - 22}v-5M-3 ${t - 22}v-6M4 ${t - 22}v-6M11 ${t - 22}v-5`, CLAY[3], 1.6);
  if (k > 0.25) o += [-1, 1].map((q) => box(q * (W0 - 9) - 5, -30, 10, 27, CLAY[1]) + f(`M${q * (W0 - 9) - 6} -30Q${q * (W0 - 9)} -42 ${q * (W0 - 9) + 6} -30Z`, CLAY[0]) + l(`M${q * (W0 - 9) - 8} -14h16M${q * (W0 - 9) - 8} -22h16`, CLAY[3], 1.5)).join('');
  if (k > 0.8) o += [-1, 1].map((q) => l(`M${q * 24} ${t + 18}V${t + 2}`, CLAY[3], 1.5) + f(`M${q * 24 - 4} ${t + 2}h8l-2 4h-4Z`, COPP[1]) + f(`M${q * 24} ${t - 9}q-6 6 -3 11h6q3 -5 -3 -11Z`, '#f6b344')).join('') + l(`M0 ${t - 22}V${t - 52}`, CLAY[3], 2) + f(`M0 ${t - 52}Q14 ${t - 57} 30 ${t - 51}V${t - 29}Q14 ${t - 35} 0 ${t - 30}Z`, IND[0]) + balance(16, t - 41, 0.3);
  return at(0, 0, 0.96, o);
}

const SUNDER = (panel) => {
  const W = 360, H = 200, h2 = 172, wide = (...p) => panel(W, ...p), half = (...p) => panel(h2, ...p);
  const steps = (w, seed, up = 1) => { let o = bands(w, H, SKY, seed); for (let i = 0; i < 9; i++) { const y = 40 + i * 19; o += box(0, y, w, 20, i % 2 ? CLAY[0] : '#cf9465') + box(0, y, w, 3, '#ecc497') + box(0, y + 16, w, 4, CLAY[2], 0.35) + l(Array.from({ length: Math.ceil(w / 26) }, (_, j) => `M${j * 26 + 8 + (i % 2) * 13} ${y + 13}l4 -6l4 6`).join(''), IND[1], 1.4, 0.5); } return o; };
  return [
    { id: '34-open', at: 33001, title: 'Sunder', opening: true, page: [
      { cap: 'It was all gold. The grass came up to his belt, and it whispered. There\'d been a river down the middle of it once. It had gone off somewhere, and it had left the hole. A big bird went round and round over his head, as if it had been told to wait.', draw: () => wide(plain(W, H, 3), at(272, 122, 0.78, reckoning(1)), king(66, 190, 1.6)) },
      { half: 1, say: 'Four thousand, one hundred and six. Four thousand, one hundred and seven. Don\'t talk to me. Four thousand, one hundred and seven.', who: 'A spearman, walking', draw: () => half(plain(h2, H, 5, SKY, 0), face(SPEAR, 8, 32, 156)) },
      { half: 1, cap: 'They got paid by the step. There were ten thousand of them, and they walked everywhere. If you wanted to know how far off a thing was, they told you what it cost.', draw: () => half(plain(h2, H, 6, SKY, 0), [[34, 164, 1.1], [68, 172, 1.35], [106, 180, 1.6]].map(([x, y, s], i) => spearman(x, y, s, { arm: [14, -36], hold: l('M0 34V-40', CLAY[3], 2.4) + f('M0 -56L4 -38H-4Z', '#dfe3e4') }) + shield(x - 9 * s, y - 24 * s, 0.62 * s, 5 + i * 5)).join('')) },
      { cap: 'There was a woman at the top of all the steps. She\'d got a very big book open on her knees. She licked her thumb, and she turned over a page, and she looked at him over the top of it. It was how you\'d look at a man who\'d said the cheque was in the post.', draw: () => wide(steps(W, 7), man(232, 150, 2.1, { sit: 1, dress: 1, skin: '#66412e', c: IND, hair: '#1a1718', arm: [18, -24] }), at(262, 112, 1, f('M-26 -14Q-13 -20 0 -14Q13 -20 26 -14V12Q13 6 0 12Q-13 6 -26 12Z', PAPER[0]) + l('M0 -14V12', PAPER[1], 1.6) + l('M-21 -8Q-13 -11 -5 -8M-21 -2Q-13 -5 -5 -2M5 -8Q13 -11 21 -8M5 -2Q13 -5 21 -2', '#8c7a56', 1.2)), king(86, 194, 1.7)) }] },
    { id: '34-bill', at: 33200, title: 'The bill', page: [
      { half: 1, say: 'Bram, of Ashlar. You\'ve got thirty-three crowns. Then you\'ve got thirty-three debts. Do sit down.', who: 'Queen Zahra', draw: () => half(books(h2, H, 11), face(ZAHRA, 8, 32, 156)) },
      { cap: 'It was a long bill. It went down the steps, and across the yard. It was three hundred years of it, with interest, and then there was the ink. Right at the bottom it said that he owed for the chair.', draw: () => wide(steps(W, 12), f('M150 28H214L222 74L212 104L232 142L222 168L300 204H176L166 166L176 140L156 104L164 74Z', PAPER[0]) + f('M204 28H214L222 74L212 104L232 142L222 168L300 204H280L210 168L218 142L200 104L210 74Z', PAPER[1], 0.6) + l(Array.from({ length: 13 }, (_, i) => `M${166 + Math.sin(i * 0.9) * 4} ${38 + i * 11}h${26 + (i % 3) * 5}`).join(''), '#7a684a', 1.6), king(92, 190, 1.8, { arm: [20, -30] }), at(316, 194, 1, l('M-14 0V-34M14 0V-34', CLAY[3], 4) + box(-18, -38, 36, 6, IND[0]) + l('M-14 -38V-70M14 -38V-70M-14 -66H14M-14 -54H14', CLAY[3], 4) + f('M10 -34L30 -26L26 -14L6 -22Z', PAPER[0]))) },
      { half: 1, say: 'What\'s it for?', who: 'Bram', draw: () => half(books(h2, H, 13), bust(11, 'think', 8, 30, 156)) },
      { half: 1, say: 'I was hoping that you\'d be able to tell me.', who: 'Queen Zahra', draw: () => half(books(h2, H, 14), face({ ...ZAHRA, brow: undefined }, 8, 32, 156, 1)) }] },
    { id: '34-step', at: 33400, title: 'A step a year', page: [
      { cap: 'They built one more step every New Year. Her mother had sat on two hundred and seventy. She sat on three hundred. When everybody\'d paid, they were going to take it all down, and use the bricks for something nice.', draw: () => wide(plain(W, H, 21, LOW, 0), at(180, 176, 1.32, reckoning(1)), [[60, 188], [96, 194], [270, 192], [306, 186]].map(([x, y], i) => spearman(x, y, 1.1, { flip: i > 1, arm: [14, -18], hold: box(-6, -4, 13, 8, CLAY[1]) })).join('')) },
      { half: 1, say: 'Nobody\'s ever paid. Nobody\'s ever said that they don\'t owe it, either. They go red, and they ask after your mother. I\'ve had it off thirty kings. It\'s always the same shade of red.', who: 'Queen Zahra', draw: () => half(books(h2, H, 22), face(ZAHRA, 8, 32, 156)) },
      { half: 1, cap: 'He knew the one. He\'d seen it on the lot of them, when he asked about the page.', draw: () => half(books(h2, H, 23), bust(11, 'idle', 8, 30, 156)) },
      { half: 1, say: 'Could I see the first page?', who: 'Bram', draw: () => half(books(h2, H, 24), bust(11, 'think', 8, 30, 156, { flip: 1 })) },
      { half: 1, cap: 'There was a clerk, called Mr Tiku. He\'d been there for fifty years. He took off his glasses, and he wiped them, and he put them on again. He\'d been hoping somebody would ask, and he\'d been hoping that nobody would.', draw: () => half(books(h2, H, 25), face(CLERK, 8, 32, 156)) }] },
    { id: '34-line', at: 33600, title: 'One line', page: [
      { cap: 'It was in the cellar, in a box, in another box. It was a very thin book, for something that big had come out of it. There was a lot of white paper in it. There was one line.', draw: () => wide(box(0, 0, W, H, '#1f1517'), glow(180, 104, 116, LAMP, 0.18), at(180, 104, 1.18, f('M-120 -62Q-60 -74 0 -62Q60 -74 120 -62V62Q60 50 0 62Q-60 50 -120 62Z', PAPER[0]) + f('M0 -62Q14 -66 24 -67V54Q12 56 0 62Z', PAPER[1], 0.5) + l('M0 -62V62', PAPER[1], 2) + serif('For silence,', -62, -8, 17, INK, ' font-style="italic"') + serif('one kingdom.', -62, 14, 17, INK, ' font-style="italic"') + l('M-106 24Q-62 18 -20 24', '#8c7a56', 1.2))) },
      { half: 1, say: 'There\'s one in every kingdom. I\'ve written round. It\'s the same line, in the same place, on the same day. They all think that they\'re the only one.', who: 'Mr Tiku', draw: () => half(box(0, 0, h2, H, '#1f1517'), glow(86, 90, 90, LAMP, 0.2), face(CLERK, 8, 32, 156)) },
      { half: 1, say: 'Somebody wanted a silence, and they\'d pay a kingdom for it. And we were owed for it. That\'s what it says.', who: 'Queen Zahra', draw: () => half(box(0, 0, h2, H, '#1f1517'), glow(86, 90, 90, LAMP, 0.2), face(ZAHRA, 8, 32, 156)) },
      { half: 1, cap: 'Bram had a small farm, once. He\'d kept the accounts on the back of a door. He looked at it for a while. He put his finger on the page.', draw: () => half(box(0, 0, h2, H, '#1f1517'), glow(86, 100, 90, LAMP, 0.18), f('M-4 30Q80 20 176 34V204H-4Z', PAPER[0]) + l('M86 24V204', PAPER[1], 2) + l('M96 24V204', '#b5503c', 1.4) + l('M106 60H168M106 82H168M106 104H168', '#c9b88f', 1.2) + serif('For silence,', 45, 72, 12, INK, ' font-style="italic"'), at(18, 0, 1, f('M40 210Q38 160 46 132L44 92Q50 82 57 90L66 130Q90 130 96 150Q100 184 96 210Z', '#d9a98a') + l('M66 130Q62 140 56 142', '#b07c60', 2))) },
      { half: 1, say: 'That\'s the left-hand side. That\'s not what you\'re owed. That\'s what you got.', who: 'Bram', draw: () => half(box(0, 0, h2, H, '#1f1517'), glow(86, 90, 90, LAMP, 0.2), bust(11, 'idle', 8, 30, 156)) }] },
    { id: '34-wrong', at: 33800, title: 'The wrong end', page: [
      { cap: 'Nobody spoke. The beads on the big abacus were still swinging. They went click, and click, and then they\'d stopped.', draw: () => wide(books(W, H, 41), at(180, 100, 1, box(-120, -66, 240, 132, CLAY[3]) + box(-110, -56, 220, 112, '#3d2519') + [-42, -20, 2, 24, 46].map((y, r) => l(`M-110 ${y}H110`, COPP[1], 2) + Array.from({ length: 10 }, (_, i) => { const x = i < 3 + ((r * 3) % 6) ? -100 + i * 13 : 100 - (9 - i) * 13; return `<ellipse cx="${x}" cy="${y}" rx="5.5" ry="8.5" fill="${[COPP[0], IND[0], WHITE][(r + (i > 4 ? 1 : 0)) % 3]}"/>`; }).join('')).join(''))) },
      { half: 1, say: 'We were paid. This was it. The grass, and the river. All of it. This is the money.', who: 'Queen Zahra', draw: () => half(books(h2, H, 42), face({ ...ZAHRA, brow: undefined, eyes: 'wide' }, 8, 32, 156)) },
      { half: 1, say: 'I\'ve been sending them the bill. I\'ve been sending it for three hundred years.', who: 'Queen Zahra', draw: () => half(books(h2, H, 43), face({ ...ZAHRA, brow: undefined, eyes: 'closed' }, 8, 32, 156, 1)) },
      { half: 1, cap: 'She started to laugh. She had to hold on to Mr Tiku. She said, you should see what I\'ve put them down for in stamps.', draw: () => half(books(h2, H, 44), man(66, 190, 2.3, { dress: 1, skin: '#66412e', c: IND, hair: '#1a1718', arm: [22, -46] }), man(118, 190, 2.1, { flip: 1, skin: '#84543a', c: [WHITE, '#cfc0a0'], hair: '#8c8b88' })) },
      { half: 1, say: 'So what was it that you weren\'t to say?', who: 'Bram', draw: () => half(books(h2, H, 45), bust(11, 'think', 8, 30, 156)) },
      { half: 1, say: 'Well, that\'s just it. They did it properly. We never told anyone. We never even told us.', who: 'Queen Zahra', draw: () => half(books(h2, H, 46), face({ ...ZAHRA, brow: undefined }, 8, 32, 156)) }] },
    { id: '34-paid', at: 34000, title: 'Paid', page: [
      { cap: 'They had to have the battle anyhow. The spearmen had walked all that way. They fought it across the dead river, and it cost eleven thousand pounds, and at the end of it she came down the steps by herself. She counted them as she came. It was a long time since anybody had gone down.', draw: () => wide(steps(W, 51), man(192, 134, 2, { dress: 1, skin: '#66412e', c: IND, hair: '#1a1718', arm: [14, -14] }), king(78, 196, 1.7), spearman(280, 196, 1.6, { flip: 1, arm: [14, -36], hold: l('M0 34V-40', CLAY[3], 2.4) + f('M0 -56L4 -38H-4Z', '#dfe3e4') }), spearman(324, 194, 1.5, { flip: 1, skin: '#84543a' })) },
      { half: 1, say: 'If it was a payment, then I can give it back. I can\'t give back the river. But I could stop doing what they paid us for.', who: 'Queen Zahra', draw: () => half(plain(h2, H, 52, LOW, 0), face(ZAHRA, 8, 32, 156)) },
      { cap: 'So she stood on the bottom step, and she told them. She told the clerks, and the spearmen, and the man who sold melons. There\'d been a game, and it was for the whole country, and it hadn\'t been finished. Somebody had paid us not to mention it. It took her about a minute. It was three hundred years late.', draw: () => wide(plain(W, H, 53, LOW, 0), box(120, 150, 120, 12, CLAY[0]) + box(108, 162, 144, 12, '#cf9465') + box(96, 174, 168, 34, CLAY[1]), man(180, 150, 2.1, { dress: 1, skin: '#66412e', c: IND, hair: '#1a1718', arm: [22, -44], arm2: [-22, -44] }), [14, 46, 78, 282, 314, 346].map((x, i) => at(x, 206 + (i % 2) * 6, 1.25, f('M-20 0L-16 -26Q0 -36 16 -26L20 0Z', INK) + dot(0, -42, 11, INK))).join('')) },
      { half: 1, cap: 'Mr Tiku got his pen out, and he wrote PAID across the page. It was his first one. He\'d always wondered how it would feel. It felt like taking your boots off.', draw: () => half(books(h2, H, 54), at(86, 104, 1, box(-66, -58, 132, 116, PAPER[0]) + l('M-52 -34H52M-52 -16H52M-52 2H52M-52 20H52M-52 38H30', '#a9966c', 1.4) + serif('PAID', 0, 14, 48, '#a5472f', ' font-weight="700"'), ' rotate(-9)')) },
      { half: 1, say: 'You still owe me for the chair.', who: 'Queen Zahra', draw: () => half(plain(h2, H, 55, LOW, 0), face({ ...ZAHRA, brow: 'sly' }, 8, 32, 156)) },
      { move: 1, say: 'It was down as an asset. White\'s horse jumps right in among them, and it says check. That\'s a bill, that is. He can\'t put it in a drawer. He\'s got to get up and answer it, whatever else he\'d been going to do with his day.', who: 'Queen Zahra', draw: () => wide(books(W, H, 57), face({ ...ZAHRA, brow: undefined }, 6, 26, 142), sheet(262, 104, 170, 112, [], { r: -4 }), at(262, 104, 1, serif('17. Nf6+', 0, 6, 37, INK, ' font-weight="700"') + l('M-60 32v10M-55 32v10M-50 32v10M-45 32v10M-63 40L-42 34M-34 32v10M-29 32v10M-24 32v10', IND[0], 1.8) + balance(56, 34, 0.42), ' rotate(-4)')) }] },
  ];
};

const WORLDS = lights('sunder', [['#cf9a66', '#8a5a37'], ['#4b3334', '#291c20']], [
  ['whisper', false, [240, 40, 17, '#fffbe8'], ['#5c9fab', '#a6c8b6', '#f2dfa8'], ['#b9a25a', '#8f7c42'], ['#e2b557', '#c08d3a', '#92662a', '#5f431f']],
  ['kites', false, [110, 56, 21, '#fff2c9'], ['#c98f55', '#e5b872', '#f6dda0'], ['#b98a4c', '#946a38'], ['#d9a04a', '#b27c34', '#835725', '#54381b']],
  ['newyear', false, [180, 116, 26, '#ffc278'], ['#5c3450', '#bb5c4c', '#f2ac5e'], ['#8c4f42', '#6a3a35'], ['#c07b3c', '#94592f', '#683e26', '#43281c']],
  ['cellar', true, [280, 50, 12, '#fff0cc'], ['#171c33', '#2c3654', '#5f5468'], ['#443b45', '#302a35'], ['#7d6238', '#5c472c', '#403225', '#29211c']],
  ['paid', false, [70, 100, 20, '#ffe3b0'], ['#8fb3b6', '#d5cda6', '#f7d79a'], ['#a7a06a', '#817b4d'], ['#d7b863', '#ad9346', '#7d6b34', '#514524']],
]);
const tallg = `<path d="M-12 0Q-13 -14 -19 -26M-7 0Q-8 -20 -12 -36M-2 0Q-2 -22 -2 -41M3 0Q4 -20 8 -35M8 0Q10 -14 17 -24" stroke="#e0b356" stroke-width="2" fill="none" stroke-linecap="round"/><path d="M-19 -26l-2 -6M-12 -36l-1 -7M-2 -41v-8M8 -35l2 -7M17 -24l3 -5" stroke="#93672b" stroke-width="3" stroke-linecap="round"/>`;
const baob = `<path d="M-11 0Q-13 -20 -9 -32L-20 -44L-16 -46L-6 -37L-8 -52L-4 -53L0 -38L6 -52L10 -51L6 -36L18 -45L21 -42L10 -31Q13 -18 12 0Z" fill="#8a5537"/><path d="M0 -38L6 -52L10 -51L6 -36L18 -45L21 -42L10 -31Q13 -18 12 0H3Q6 -20 0 -38Z" fill="#573422"/><path d="M-28 -44Q-20 -54 -10 -48Q-18 -40 -28 -44ZM-12 -52Q-4 -62 4 -55Q-2 -48 -12 -52ZM4 -52Q14 -61 22 -52Q14 -46 4 -52ZM14 -43Q24 -50 30 -42Q24 -37 14 -43Z" fill="#8b9a4e"/>`;
const mound = `<path d="M-15 0Q-14 -10 -9 -13L-10 -24Q-6 -34 -2 -26L0 -38Q5 -45 7 -32L9 -17Q15 -12 16 0Z" fill="#b87a50"/><path d="M4 -42Q7 -40 7 -32L9 -17Q15 -12 16 0H6Q8 -20 4 -42Z" fill="#8a5537"/><circle cx="-4" cy="-14" r="1.600" fill="#573422"/><circle cx="2" cy="-24" r="1.600" fill="#573422"/>`;
const skull = `<path d="M-8 -4L-6 -17Q-18 -17 -24 -29Q-12 -23 -5 -23H5Q12 -23 24 -29Q18 -17 6 -17L8 -4L4 1H-4Z" fill="#f6ecd4"/><path d="M2 -23H5Q12 -23 24 -29Q18 -17 6 -17L8 -4L4 1H1Z" fill="#cbb98f"/><circle cx="-3.500" cy="-13" r="2" fill="#231c1e"/><circle cx="4" cy="-13" r="2" fill="#231c1e"/>`;
const mark34 = `<path d="M-9 0V-26Q0 -33 9 -26V0Z" fill="#d9a273"/><path d="M3 -29Q7 -28 9 -26V0H3Z" fill="#b87a50"/><path d="M-6 -8v-9M-3 -8v-9M0 -8v-9M3 -8v-9M-8 -10L5 -16" stroke="#2c3b66" stroke-width="1.600"/>`;
const pots34 = `<path d="M-15 0Q-21 -14 -11 -18V-23H-3V-18Q5 -14 0 0Z" fill="#b87a50"/><path d="M-6 -18Q3 -14 0 0H-7Q-3 -10 -6 -18Z" fill="#8a5537"/><path d="M-17 -9H1" stroke="#f6ecd4" stroke-width="1.600" stroke-dasharray="2 2"/><path d="M3 0Q-1 -10 6 -13V-16H13V-13Q19 -10 16 0Z" fill="#3f5488"/>`;
const PROPS = [[prop(14, tallg, 1), 21, 50, 13], [prop(20, baob, 1), 30, 63, 5], [prop(15, mound), 18, 47, 5], [prop(9, mark34), 11, 33, 4], [prop(14, skull), 25, 31, 2], [prop(16, pots34), 22, 26, 3]];
const HORIZON = 'M-10 230V148Q90 144 190 147T410 145V240H-10Z';
const beyond = (a, b) => { const tr = (x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-3 0Q0 -16 -8 -34L-22 -48H-18L-4 -36L0 -50L4 -36L20 -50H24L6 -32Q2 -14 5 0Z" fill="${b}"/><path d="M-46 -46Q-34 -62 -8 -60Q22 -66 46 -48Q24 -44 0 -46Q-24 -42 -46 -46Z" fill="${b}"/></g>`; return `${tr(66, 150, 0.7)}${tr(108, 150, 0.42)}${tr(312, 149, 0.62)}${tr(352, 149, 0.36)}<path d="M-10 164Q100 156 210 161T410 157V204H-10Z" fill="${b}" opacity=".5"/><path d="M214 148l5 6l-6 7l9 9l-6 12h16l-3 -12l-8 -9l1 -7l-4 -6Z" fill="${a}" opacity=".5"/>`; };
const PLACES = places(`
All Gold | It's only grass. Don't get excited. They've counted it.
Up to Your Belt | Something just moved. It's your belt.
Gone Off Somewhere | It left the bridge behind.
Dead River | Mind the edge. The fish did.
Waiting Bird | He's got all day.
Another One | They've started a queue.
Four Thousand and Seven | Don't talk to him!
By the Step | They've got very short legs, on Fridays.
The Long Way Round | It pays better.
Interest | It's gone up while you were reading this.
One Pan | They're still looking for the other.
Sit Down | It's ninepence.
The Bill, Page One | It's mostly your name.
The Bill, Page Forty | That's the ink.
Yard of Receipts | They're all from other people.
They Went Red | It's just here on the neck. You can set your watch by it.
Asked After Her Mother | She's very well. She's cross with you as well.
Step Nineteen | That was the bad winter. There's a lower one next to it.
Step Two Hundred and Seventy | There's a cushion on it. It was her mother's.
New Year's Brick | You get to put your thumb in it.
Something Nice | They'd thought of a swimming bath.
Melon Man | He takes cash.
Anthill | They're owed as well.
Cicada | He's been adding up since dawn. He's lost his place.
Elephant's Share | She came and took it.
Shade | It's a penny a yard. It's a halfpenny after four.
Mr Tiku's Bicycle | He's got the receipt for it.
Fifty Years a Clerk | He's never once been a penny out.
In a Box in a Box | There's another box.
The Thin Book | There's a lot of white in it.
For Silence | Not so loud.
The Same Line | They all thought that it was just them.
On the Back of a Door | It's two cows, less one cow.
Left-Hand Side | Look again.
Not Owed | Oh.
The Beads Stopped | You could hear a man in the yard, eating a melon.
This Is the Money | You're standing in it.
In Stamps | She's put them down for four hundred pounds.
The First Laugh in the Cellar | A lot of dust came down.
Never Even Told Us | It was very well kept, as secrets go.
Eleven Thousand Pounds | It was a cheap one, for a battle.
Going Down | She'd got to two hundred before she had to stop and look at the view.
About a Minute | It'd been waiting to be said for so long, it nearly said itself.
Paid | He's done it again, over here. He likes doing it.
Unlaced | Ahh.
Step One | It's worn right down. It was only ever one step up from the grass.
A Puddle in the Riverbed | It's raining somewhere. It hasn't told anyone yet.
A Bench Made of Steps | You can sit on her great-aunt. No charge.
For the Chair | It's ninepence. She isn't going to forget it.
The Reckoning | They're down to two hundred and ninety. It's going to be a swimming bath.`);

const spr = f('M-14 -34L-13 -78Q0 -86 13 -78L16 -34Q0 -28 -14 -34Z', IND[0]) + f('M4 -83Q10 -82 13 -78L16 -34Q11 -31 7 -31Z', IND[1]) + l('M-13 -58H14M-13 -42H15', COPP[0], 2.6) + l('M-10 -50l4 -4l4 4l4 -4l4 4l4 -4', WHITE, 1.4) + dot(2, -95, 11, '#66412e') + dot(8, -96, 1.4, '#f6ecd4') + dot(8.4, -96, 0.8, K) + f('M-9 -98Q-10 -108 2 -108Q13 -107 13 -98Q2 -103 -9 -98Z', '#1a1718') + l('M-9 -99Q2 -104 13 -99', COPP[0], 2.4) + l('M34 -4V-150', CLAY[3], 3) + f('M34 -176L40 -148H28Z', '#dfe3e4') + f('M34 -176L40 -148H34Z', '#a9b0b3') + l('M28 -144h12', COPP[0], 3) + l('M12 -72L33 -88', IND[1], 7) + dot(34, -89, 4, '#66412e') + shield(20, -52, 1.02, 14);
const WAR = {
  army: {
    foot: { gait: 'march', body: spr, legs: [[-6, -34, 34, 8, '#66412e'], [8, -34, 34, 8, '#48291c']] },
    flag: (s) => l('M0 0V-150', CLAY[3], 3.4) + f(`M0 -150Q24 ${-157 - s * 4} 56 ${-149 + s * 3}V${-103 + s * 3}Q24 ${-111 - s * 3} 0 -104Z`, IND[0]) + balance(30, -126 - s, 0.62), dust: '#e9c987' },
  stone: ({ pawn, ring, ball, box, part, cut, drum, M, V, pole, spear }) => [pawn(), ring(0.138, 0.018, M(0, 1.0, 0, Math.PI / 2, 0.1, 0), 1), ...[0, 1, 2, 3, 4].map((i) => drum(0.004, 0.018, 0.17 + 0.05 * (2 - Math.abs(i - 2)), M(-0.04 + 0.02 * Math.abs(i - 2), 1.15, (i - 2) * 0.05, (i - 2) * 0.2, 0, 0.16), 1)), part(0.27, M(0.13, 0.56, -0.06, 0, 0, 0.05, 0.4, 1.38, 0.92), 1, 0, Math.PI * 2, 0, Math.PI), ...[-0.11, -0.04, 0.03, 0.1].map((z) => box(0.02, 0.2, 0.016, M(0.246, 0.62, z - 0.06, 0, 0, 0.05), 3)), box(0.02, 0.016, 0.3, M(0.25, 0.62, -0.06, 0.4, 0, 0.05), 3), ...spear(0.12, 0.34, 1.9, 0.03), ring(0.03, 0.012, M(0.15, 1.72, 0.34, Math.PI / 2, 0, 0), 1), ball(0.05, 0.13, 0.7, 0.34, 0), ring(0.19, 0.02, M(0, 0.42, 0, Math.PI / 2, 0, 0), 1)],
  mat: [[0.086, 0.058, 0.03], [0.33, 0.225, 0.12], [1, 0.72, 0.32], [0.096, 0.072, 0.044], 0.64], best: 'pbq',
  lines: ['They\'re walking. They\'re not coming here. They\'re only walking.', 'I said good morning, and he lost count. He\'s had to go back to the beginning. He\'s furious.', 'We\'ve been charged, sir. No, I mean that there\'s an invoice.', 'There are five birds now. They\'ve brought a cloth.', 'They came by the long way round. It cost them nothing. It cost us everything.', 'Harris asked for change.', 'You can\'t see them in the grass. You can hear them adding up.', 'We fell in the river. It\'s all right, there isn\'t one. It isn\'t all right.', 'They\'ve fined us for the retreat.', 'We offered to pay. The whole army stopped, and they all went very quiet, and somebody fainted.', 'Their spears are all exactly the same length. They\'re deducting anything that\'s over.', 'It\'s hot. You\'ve got to pay for the shade. It\'s worth it.', 'I hit one, and he said "that\'s ten".', 'Venn owes them four hundred pounds. He\'s only been here since Tuesday.', 'We burned the books, sir. They know it by heart.', 'They\'ve turned round. It\'s the end of the month.', 'We\'ve got as far as the steps. There are three hundred. They want to know who\'s counting.', 'They go backwards up them. They don\'t even look. They live here.', 'One of them\'s sat down to do his boots, and he says that this bit\'s his own time.', 'She\'s shut the book. I\'ve never been so frightened of a noise.'],
};
const AIR = { n: 26, tones: ['#f6e2a8', '#e9c46a', '#ffffff'], born(p, w, h, first, rnd) { p.w = w; p.h = h; p.kite = Math.random() < 0.15; p.a = rnd(0, 6); if (p.kite) { p.cx = rnd(0.2, 0.8) * w; p.cy = rnd(0.09, 0.26) * h; p.R = rnd(26, 60); p.v = rnd(0.28, 0.5); p.x = p.cx; p.y = p.cy; } else { p.x = first ? rnd(0, 1) * w : -8; p.y = rnd(0.35, 1) * h; p.v = rnd(16, 44); p.r = rnd(1.6, 3.4); } }, move(p, dt, wind, u) { if (p.kite) { p.a += p.v * dt; p.x = p.cx + Math.cos(p.a) * p.R * u; p.y = p.cy + Math.sin(p.a) * p.R * 0.3 * u; return; } p.x += p.v * (0.6 + wind) * u * dt; p.y += Math.sin(p.t * 1.6 + p.a) * 13 * u * dt; if (p.x > p.w + 8) p.x = -8; }, draw(g, p, u) { if (p.kite) { const q = Math.sin(p.a), s = (6.5 + 2.4 * Math.sin(p.a)) * u, c = Math.cos(p.a + 1.57) >= 0 ? 1 : -1; g.globalAlpha = 0.78; g.fillStyle = '#4a2f22'; g.beginPath(); g.moveTo(p.x - s * 1.7, p.y - s * (0.32 + q * 0.12)); g.quadraticCurveTo(p.x - s * 0.7, p.y - s * 0.55, p.x, p.y - s * 0.1); g.quadraticCurveTo(p.x + s * 0.7, p.y - s * 0.55, p.x + s * 1.7, p.y - s * (0.32 - q * 0.12)); g.quadraticCurveTo(p.x + s * 0.7, p.y - s * 0.05, p.x + 0.2 * s, p.y + s * 0.22); g.lineTo(p.x - c * s * 0.55, p.y + s * 0.52); g.lineTo(p.x - 0.2 * s, p.y + s * 0.2); g.quadraticCurveTo(p.x - s * 0.7, p.y - s * 0.05, p.x - s * 1.7, p.y - s * (0.32 + q * 0.12)); g.fill(); return; } g.save(); g.translate(p.x, p.y); g.rotate(Math.sin(p.t * 1.3 + p.a) * 0.9); g.globalAlpha = 0.55 * p.z; g.lineWidth = 0.7 * u; g.beginPath(); for (let i = -2; i <= 2; i++) { g.moveTo(0, 0); g.lineTo(p.r * 1.5 * u, i * p.r * 0.55 * u); } g.stroke(); g.beginPath(); g.moveTo(0, 0); g.lineTo(-p.r * 1.1 * u, 0); g.lineWidth = 1.5 * u; g.stroke(); g.restore(); } }; // grass seed on the wind; and kites, going round, as if they'd been told to wait
const call = (tone, k) => { for (let i = 0; i < 3; i++) { const d = i * 0.62; for (let j = 0; j < 9; j++) tone({ freq: 4700 + (j % 2) * 260, dur: 0.028, type: 'square', gain: 0.0026, delay: d + j * 0.045 }); } [0, 0.12, 0.2, 0.55, 0.63, 0.71, 1.15].forEach((d, i) => { tone({ freq: [1480, 1620, 1390, 1550, 1700, 1440, 1180][i], dur: 0.035, type: 'triangle', gain: 0.022, delay: 2.2 + d }); tone({ freq: 700, dur: 0.02, noise: true, gain: 0.009, delay: 2.2 + d }); }); if (k > 0.5) tone({ freq: 2300, dur: 0.75, type: 'sine', gain: 0.007, delay: 1.1, slide: 0.62 }); }; // cicadas, and beads on a wire, and a kite
const LAND = { name: 'Sunder', queen: 'Queen Zahra Dhow, the Debt', worlds: WORLDS, places: PLACES, seat: reckoning, seatW: 110, home: 'The Reckoning', kind: 'sunder', props: PROPS, horizon: HORIZON, beyond, war: WAR, air: AIR, call };

return { LAND, STORY: SUNDER };
})();

export const LAND35 = (() => {
// The thirty-fifth land: Mbari Plain, where nobody will fight you until you've told them a better story. King Tendaji, nine fires, and the only tale he knows.

const DUSK = ['#3d3560', '#8a4f74', '#e08a5c'], DEEP = ['#141a34', '#252d50', '#4a4468'], TURF = ['#5f7a4c', '#43603f', '#2c4433', '#1d2f28'], FIRE = ['#ffdf9a', '#ffb04d', '#e5703a', '#a8402f'], WOOD = ['#8a5f3f', '#5f3f2b', '#3c271d'], CLOTH = [['#d9653b', '#a34426'], ['#3f8f86', '#2a655f'], ['#d8a63c', '#a17626'], ['#8c5fa3', '#654278']], CREAM = '#f6e7c6', INK = '#181522', PAPER = '#f1e2bd';
const TENDAJI = { skin: 4, hair: 'afro', tint: 'grey', beard: 'full', old: 1, chest: ['robe', CLOTH[0], [CREAM, '#cdb88c']] };
const GRAN = { skin: 4, hair: 'bun', tint: 'white', old: 1, chest: ['tunic', CLOTH[1], CLOTH[2]] };
const KEMI = { skin: 5, hair: 'braid', tint: 'black', young: 1, eyes: 'wide', chest: ['tunic', CLOTH[2], CLOTH[3]] };
const CAPT = { skin: 5, hair: 'bald', tint: 'black', brow: 'hard', beard: 'short', chest: ['jerkin', CLOTH[3], CLOTH[2]] };

const flat = (x, y, s, c) => at(x, y, s, f('M-3 0Q-1 -14 -10 -28L-22 -38L-18 -39L-3 -28L-2 -44H2L3 -28L18 -39L22 -38L8 -26Q2 -12 4 0Z', c) + f('M-44 -38Q-40 -46 -20 -45Q-8 -52 8 -48Q30 -50 44 -39Q20 -36 0 -37T-44 -38Z', c));
const plain = (w, h, seed = 3, sky = DUSK, night) => bands(w, h, sky, seed) + (night ? scatter(0, 0, w, h * 0.5, Math.round(w / 7), seed, () => dot(0, 0, 0.9, '#fff1cf', 0.8)) : dot(w * 0.24, h * 0.5, h * 0.13, '#ffd08a')) + f(`M-4 ${h * 0.6}H${w + 4}V${h + 4}H-4Z`, night ? TURF[3] : TURF[2]) + flat(w * 0.14, h * 0.62, 0.62, INK) + flat(w * 0.88, h * 0.62, 0.5, INK) + (w > 200 ? flat(w * 0.7, h * 0.61, 0.3, INK) : '') + f(`M-4 ${h * 0.72}Q${w * 0.4} ${h * 0.68} ${w + 4} ${h * 0.73}V${h + 4}H-4Z`, night ? TURF[2] : TURF[1]) + scatter(0, h * 0.74, w, h * 0.24, Math.round(w / 9), seed, () => l('M-3 3l-3 -8M0 3v-10M3 3l3 -8', night ? TURF[1] : TURF[0], 1.4), { turn: 10 });
const flame = (x, y, s, c = FIRE) => at(x, y, s, f('M0 0Q-17 -4 -13 -22Q-11 -30 -5 -34Q-6 -26 -2 -25Q-5 -40 5 -52Q4 -38 11 -31Q18 -20 13 -8Q10 0 0 0Z', c[2]) + f('M0 0Q-11 -3 -8 -16Q-6 -22 -2 -23Q0 -30 4 -36Q4 -26 8 -20Q12 -8 0 0Z', c[1]) + f('M0 0Q-6 -3 -4 -10Q0 -14 2 -20Q8 -10 0 0Z', c[0]) + l('M-16 2L14 -4M-14 -4L16 2', WOOD[1], 4.6));
const sparks = (x, y, n, seed, sp = 60, up = 90) => { const R = rng(seed + 3); R(); return Array.from({ length: n }, () => dot(x + (R() - 0.5) * sp, y - R() * up, 0.9 + R() * 1.3, FIRE[R() > 0.5 ? 0 : 1], 0.9)).join(''); };
const by = (w, seed = 4, x = 0.5) => box(0, 0, w, H0, DEEP[0]) + scatter(0, 0, w, 90, Math.round(w / 9), seed, () => dot(0, 0, 0.9, '#fff1cf', 0.75)) + glow(w * x, 214, 190, FIRE[2], 0.2) + sparks(w * x, 190, Math.round(w / 16), seed, w * 0.8, 170);
const H0 = 200;
const sitter = (x, y, s, i = 0, o = {}) => man(x, y, s, { sit: 1, skin: ['#66412e', '#84543a', '#a97350', '#4d3022'][i % 4], c: CLOTH[i % 4], hair: ['#1a1718', '#2c2829', '#8c8b88'][i % 3], legs: ['#66412e', '#84543a', '#a97350', '#4d3022'][i % 4], ...o });
/** The tale, in shadows on a cloth, with the fire behind it. */
const shadow = (w, g, seed = 3) => box(0, 0, w, H0, FIRE[2]) + glow(w * 0.5, 130, 150, FIRE[1], 0.75) + glow(w * 0.5, 140, 80, FIRE[0], 0.7) + g + l(Array.from({ length: 9 }, (_, i) => `M${(i + 0.5) * (w / 9)} 0q${(i % 3) * 3 - 3} 100 0 200`).join(''), FIRE[3], 1.2, 0.35) + box(0, 0, w, 9, WOOD[2]) + box(0, 191, w, 10, WOOD[2]);
const hare = (x, y, s) => at(x, y, s, f('M-16 0Q-22 -18 -6 -24Q0 -30 8 -28L6 -50Q9 -56 12 -50L13 -30L18 -50Q22 -54 23 -48L19 -27Q28 -22 25 -15Q20 -10 14 -12L14 0H6L4 -10Q-4 -6 -4 0Z', INK) + dot(-18, -7, 4, INK));
const drum = (x, y, s, i = 0) => at(x, y, s, f('M-12 -30H12L7 -12L10 0H-10L-7 -12Z', WOOD[0]) + f('M3 -30H12L7 -12L10 0H3L4 -12Z', WOOD[1]) + `<ellipse cx="0" cy="-30" rx="12" ry="4" fill="${CREAM}"/>` + l('M-12 -28L-7 -12L-2 -27L0 -12L4 -27L7 -12L12 -28', CLOTH[i % 4][0], 1.6) + l('M-7 -12H7', CLOTH[(i + 1) % 4][0], 2.6));

/** The Circle. Nine fires, and no roof, because they'd like to see. k = 0 … 1. */
function thecircle(k = 1, lit = false) {
  let o = `<ellipse cx="0" cy="2" rx="${54 + k * 52}" ry="${10 + k * 8}" fill="#1d2f28" opacity=".65"/><ellipse cx="0" cy="0" rx="${46 + k * 50}" ry="${7 + k * 7}" fill="${WOOD[1]}" opacity=".5"/>`;
  const n = 3 + Math.round(k * 6), rx = 38 + k * 56, ry = 7 + k * 7;
  const totem = (x, y, s, i) => at(x, y, s, box(-5, -52, 10, 52, WOOD[0]) + box(1, -52, 4, 52, WOOD[1]) + f('M-7 -52Q-9 -66 0 -68Q9 -66 7 -52Z', CLOTH[i % 4][0]) + f('M1 -68Q9 -66 7 -52H2Q4 -62 1 -68Z', CLOTH[i % 4][1]) + dot(-2.6, -59, 1.3, CREAM) + dot(3, -59, 1.3, CREAM) + l('M-5 -44H5M-5 -40l2.500 -3l2.500 3l2.500 -3l2.500 3M-5 -26H5M-5 -22H5', CREAM, 1.5) + f('M-5 -36h10v6h-10Z', CLOTH[(i + 1) % 4][0]) + f('M-5 -16h10v6h-10Z', CLOTH[(i + 2) % 4][0]));
  const back = [], front = []; const P = Array.from({ length: n }, (_, i) => { const a = (i / n) * 6.283 + 1.57; return [Math.cos(a) * rx, Math.sin(a) * ry]; });
  P.forEach(([x, y], i) => { (y < 0 ? back : front).push([y, flame(x, y, (lit ? 0.46 : 0.34) * (1 + y * 0.02)) + (lit ? glow(x, y - 8, 15, FIRE[1], 0.22) : '')]); });
  if (k > 0.25) [-0.74, 0.74].forEach((q, i) => back.push([-ry * 0.6, totem(q * rx, -ry * 0.5, 0.82, i)]));
  if (k > 0.55) [-0.36, 0.36].forEach((q, i) => back.push([-ry, totem(q * rx, -ry * 0.95, 1, i + 2)]));
  if (k > 0.8) [-1.06, 1.06].forEach((q, i) => back.push([0, totem(q * rx, 1, 0.74, i + 1)]));
  o += back.sort((a, b) => a[0] - b[0]).map((q) => q[1]).join('');
  const T = 0.72 + k * 0.5;
  o += glow(0, -22 * T, 44 * T, FIRE[1], lit ? 0.26 : 0.12) + flame(0, 1, T) + sparks(0, -46 * T, lit ? 14 : 8, 5, 34 * T, 40 + k * 34);
  if (k > 0.25) o += drum(-26 * T, 5, 0.46, 0) + drum(27 * T, 5, 0.46, 1) + (k > 0.55 ? drum(-37 * T, 7, 0.38, 2) + drum(38 * T, 7, 0.38, 3) : '');
  o += front.sort((a, b) => a[0] - b[0]).map((q) => q[1]).join('');
  if (k > 0.8) o += l('M-52 -6V-104', WOOD[1], 2) + f('M-52 -104Q-38 -109 -22 -103V-80Q-38 -86 -52 -81Z', '#3d3560') + at(-37, -83, 0.24, flame(0, 0, 1)) + [[-46, -98], [-41, -100], [-36, -101], [-31, -100], [-27, -97], [-47, -91], [-26, -91], [-44, -86], [-28, -85]].map(([x, y]) => dot(x, y, 0.9, FIRE[0])).join('');
  return at(0, 0, 0.98, o);
}

const MBARI = (panel) => {
  const W = 360, H = 200, h2 = 172, wide = (...p) => panel(W, ...p), half = (...p) => panel(h2, ...p);
  return [
    { id: '35-open', at: 34001, title: 'Mbari Plain', opening: true, page: [
      { cap: 'It was evening there, and it went on being evening. The trees were all flat on the top, as if the sky had been leaning on them. There were drums. There was a ring of fires, a long way off, and somebody was laughing, and a good way behind that there was a lion.', draw: () => wide(plain(W, H, 3), at(256, 148, 0.86, thecircle(1, true)), king(72, 190, 1.6), scatter(120, 90, 220, 80, 9, 5, () => dot(0, 0, 1.5, '#f2ff9a') + dot(0, 0, 4, '#f2ff9a', 0.2))) },
      { half: 1, say: 'Sit. You don\'t fight here until you\'ve told us one. If ours is better, then you go home. If yours is better, then we\'ll kill you with great respect.', who: 'The captain of the warriors', draw: () => half(by(h2, 5), face(CAPT, 8, 32, 156)) },
      { half: 1, say: 'One what?', who: 'Bram', draw: () => half(by(h2, 6), bust(11, 'think', 8, 30, 156)) },
      { cap: 'So he stood up in front of them. There were six thousand, sitting down, with their chins on their spears. He\'d never told a story in his life. He said there was a man that he knew who\'d had a sheep, and it had got out. They waited. He said that it had come back.', draw: () => wide(by(W, 7), flame(286, 196, 1.1), king(180, 150, 2.1), [16, 50, 86, 122, 158, 196, 232, 332].map((x, i) => at(x, 206 + (i % 2) * 5, 1.2, f('M-20 0L-16 -26Q0 -36 16 -26L20 0Z', INK) + dot(0, -42, 11, INK) + l('M17 0V-64', INK, 2.4) + f('M17 -76L21 -62H13Z', INK))).join('')) },
      { half: 1, say: 'And then what?', who: 'Kemi, in the front row', draw: () => half(by(h2, 8), face(KEMI, 8, 32, 156)) }] },
    { id: '35-roof', at: 34200, title: 'And then what?', page: [
      { half: 1, cap: 'They lost that one. They lost the one about the bridge, as well. The third night, he hadn\'t got anything left, so he told them about mending his roof.', draw: () => half(by(h2, 11), king(86, 190, 2.5, { arm: [16, -42] })) },
      { cap: 'He said that it was raining. He said that it was a small house, and he was cold, and he put his hand in under the oldest straw. It had gone quiet. He said there was a piece of paper in it, folded up, with a black seal. The drums had stopped. Even the lion had shut up.', draw: () => wide(shadow(W, f('M60 191V110L180 42L300 110V191Z', INK) + f('M84 191V122L180 68L276 122V191Z', FIRE[1]) + l('M60 112L180 44L300 112', INK, 9) + at(196, 191, 2.1, f('M-9 0L-10 -26Q-8 -38 0 -38Q9 -38 10 -26L9 0Z', INK) + dot(0, -44, 6.5, INK) + l('M6 -30L16 -50', INK, 4.6)) + f('M222 74L250 66L255 82L227 90Z', INK) + dot(240, 78, 3.6, FIRE[2]) + l('M60 20l-6 16M96 14l-6 16M136 18l-6 14M250 20l-6 16M306 24l-6 16M330 50l-6 16M30 60l-6 16', INK, 2))) },
      { half: 1, say: 'What was in it?', who: 'Six thousand people', draw: () => half(by(h2, 13), face(KEMI, 8, 32, 156, 1)) },
      { half: 1, say: 'I don\'t know. I\'ve never opened it.', who: 'Bram', draw: () => half(by(h2, 14), bust(11, 'idle', 8, 30, 156)) },
      { half: 1, cap: 'There was a kind of groan. An old man put his head in his hands. Then every one of them stood up, and they banged their spears on the ground. It was the best that they\'d had in years. They went off at once to fetch their shields.', draw: () => half(by(h2, 15), [[26, 172, 1.3], [58, 180, 1.55], [94, 174, 1.4], [132, 182, 1.6], [158, 172, 1.2]].map(([x, y, s], i) => sitter(x, y, s, i, { sit: 0, arm: [12, -48], hold: l('M0 44V-34', WOOD[1], 2.4) + f('M0 -48L4 -33H-4Z', '#e4d8c0') })).join('')) }] },
    { id: '35-four', at: 34400, title: 'Four nights', page: [
      { half: 1, say: 'I envy you, you know. You\'ve got one that isn\'t finished.', who: 'King Tendaji', draw: () => half(by(h2, 21), face(TENDAJI, 8, 32, 156)) },
      { cap: 'He told them a story, every night, at the big fire. He\'d done it for forty years. It was the one story. It had a hare in it, and a mountain, and two thrones in the snow. It was so long that there were people who had been born in the middle of it, and they\'d had to be told the beginning by their mothers.', draw: () => wide(shadow(W, f('M210 191L262 74L276 88L290 62L360 191Z', INK) + f('M276 60Q268 44 284 34T282 12', INK) + hare(84, 191, 1.6) + at(170, 191, 0.92, f('M-13 0V-26H-15V-62Q0 -76 15 -62V-26H13V0H9V-22H-9V0Z', INK)) + at(206, 191, 0.92, f('M-13 0V-26H-15V-62Q0 -76 15 -62V-26H13V0H9V-22H-9V0Z', INK)))) },
      { half: 1, say: 'I got it from my grandmother. It\'s the only one that I know. There are four nights left.', who: 'King Tendaji', draw: () => half(by(h2, 23), face({ ...TENDAJI, eyes: 'tired' }, 8, 32, 156, 1)) },
      { half: 1, say: 'And what happens after that?', who: 'Bram', draw: () => half(by(h2, 24), bust(11, 'think', 8, 30, 156)) },
      { half: 1, cap: 'That was what he\'d been asking himself. They were forty clans, and they\'d been at one another\'s throats for a thousand years. They had stopped, because they all wanted to know what happened to the hare.', draw: () => half(by(h2, 25), [[24, 178, 1.2, 0], [56, 184, 1.4, 1], [116, 184, 1.4, 2], [148, 178, 1.2, 3]].map(([x, y, s, i]) => sitter(x, y, s, i, { flip: i > 1 })).join(''), flame(86, 192, 0.85)) }] },
    { id: '35-hole', at: 34600, title: 'The hole in it', page: [
      { cap: 'He made it last. He put in a storm. He put in a long bit about a goat. He told them what everybody had on. It was still only three nights, and then it was two. He\'d begun to stop in the middle of a sentence and look at the fire.', draw: () => wide(by(W, 31, 0.66), flame(238, 194, 1.5), man(130, 186, 2.3, { skin: '#84543a', c: CLOTH[0], hair: '#8c8b88', beard: '#b3b1ac', dress: 1, arm: [26, -36] }), [306, 338].map((x, i) => at(x, 206, 1.2, f('M-20 0L-16 -26Q0 -36 16 -26L20 0Z', INK) + dot(0, -42, 11, INK))).join('')) },
      { half: 1, say: 'There\'s a place I always go round. It\'s in the middle. The two thrones. The queen sits down in one, and then I say, "and it began to snow." There\'s a bump there. They all feel it. They think that I\'m being clever.', who: 'King Tendaji', draw: () => half(by(h2, 32), face({ ...TENDAJI, brow: undefined }, 8, 32, 156)) },
      { half: 1, say: 'Who sits in the other one?', who: 'Bram', draw: () => half(by(h2, 33), bust(11, 'idle', 8, 30, 156)) },
      { half: 1, cap: 'He looked round, to see who was about. There was only the hare, and that was a shadow.', draw: () => half(shadow(h2, hare(86, 191, 2.2))) },
      { half: 1, say: 'My grandmother put somebody there. Once. I was six. He had mud up to his knees, and he\'d brought his own lunch. And my grandfather said, "Not that one, Abeni. Not in front of the boy."', who: 'King Tendaji', draw: () => half(by(h2, 35), face({ ...TENDAJI, eyes: 'wide' }, 8, 32, 156, 1)) }] },
    { id: '35-lunch', at: 34800, title: 'His own lunch', page: [
      { half: 1, cap: 'She never told it that way again. But he\'d seen her face. He\'d gone round that hole every year for forty years, and he\'d always slowed down.', draw: () => half(by(h2, 41), face(GRAN, 8, 32, 156)) },
      { cap: 'Mud up to his knees. Bram thought about it. You don\'t get that from sitting on a throne. You get that in a field, in about November. He found that he was looking at his own boots.', draw: () => wide(shadow(W, at(112, 191, 1.5, f('M-17 0V-26H-19V-66Q-4 -80 11 -66V-26H9V0H5V-22H-13V0Z', FIRE[3]) + f('M-7 -28Q-8 -50 0 -52Q9 -50 9 -28L20 -26V0H15V-20H-4Z', INK) + dot(1, -58, 6.5, INK) + f('M-6 -62L-8 -73L-2 -68L1 -75L4 -68L10 -73L8 -62Z', INK)) + at(254, 191, 1.5, f('M17 0V-26H19V-66Q4 -80 -11 -66V-26H-9V0H-5V-22H13V0Z', FIRE[3]) + f('M7 -28Q8 -50 0 -52Q-9 -50 -9 -28L-20 -26V0H-15V-20H4Z', INK) + dot(-1, -58, 6.5, INK) + f('M-12 -60Q-1 -72 10 -60Q0 -57 -12 -60Z', INK) + f('M-24 -9H-11V2H-27Z', INK)) + at(183, 191, 1.2, f('M-24 -34H24V-29H-24ZM-3 -29H3V0H-3Z', INK) + [-16, -5, 6, 17].map((x) => f(`M${x - 4} -34h8l-2.500 -7h-3Z`, INK) + dot(x, -43, 3.2, INK)).join('')) + f('M278 191l4 -11h15l4 11Z', INK) + l('M283 180q6 -10 13 0', INK, 2.4))) },
      { half: 1, say: 'Put him back.', who: 'Bram', draw: () => half(by(h2, 43), bust(11, 'idle', 8, 30, 156)) },
      { half: 1, say: 'They\'d kill me. No, they wouldn\'t. It isn\'t that. If I put him back in, then it isn\'t the end. It\'s a different story. I don\'t know it. I\'d have to make it up as I go along, like anybody.', who: 'King Tendaji', draw: () => half(by(h2, 44), face({ ...TENDAJI, eyes: 'wide', brow: undefined }, 8, 32, 156)) }] },
    { id: '35-night', at: 35000, title: 'The last night', page: [
      { cap: 'They fought in the morning, and it was a hard one, with a lot of singing in it. Bram won, and they carried him round. But nobody was thinking about that. It was the last night. There were people who\'d walked for a week. There wasn\'t a blade of grass that hadn\'t got somebody on it.', draw: () => wide(plain(W, H, 51, DEEP, 1), glow(180, 130, 90, FIRE[2], 0.24), Array.from({ length: 4 }, (_, r) => Array.from({ length: 24 - r * 5 }, (_, i) => { const q = r / 3, s = 0.34 + q * 0.75, x = (i + 0.5) * (W / (24 - r * 5)); return at(x, 142 + q * q * 66, s, f('M-20 0L-16 -26Q0 -36 16 -26L20 0Z', INK) + dot(0, -42, 11, INK)); }).join('')).join(''), flame(180, 132, 0.95)) },
      { half: 1, say: 'And the queen sat down in one of the thrones.', who: 'King Tendaji', draw: () => half(by(h2, 52), face(TENDAJI, 8, 32, 156)) },
      { half: 1, cap: 'He stopped. It was where the bump was. Six thousand of them leaned forward, to go over it.', draw: () => half(by(h2, 53), flame(86, 196, 2), [18, 52, 120, 154].map((x, i) => at(x, 208, 1.35, f('M-20 0L-16 -26Q0 -36 16 -26L20 0Z', INK) + dot(x < 86 ? 5 : -5, -40, 11, INK))).join('')) },
      { half: 1, say: 'And a man came in out of the snow, and he had mud up to his knees. He looked at the other one. He asked if anyone was sitting there.', who: 'King Tendaji', draw: () => half(by(h2, 54), face({ ...TENDAJI, eyes: 'wide', brow: undefined }, 8, 32, 156, 1)) },
      { half: 1, say: 'Who? WHO?', who: 'Kemi', draw: () => half(by(h2, 55), face(KEMI, 8, 32, 156)) },
      { half: 1, say: 'Come back tomorrow.', who: 'King Tendaji', draw: () => half(by(h2, 56), face({ ...TENDAJI, brow: 'sly' }, 8, 32, 156)) },
      { move: 1, say: 'It was in the bottom of her drum. Black\'s bishop takes the horse. He\'d only just jumped in, and he was very brave about it, and he\'s gone. That\'s how you can tell it\'s a true one. In the made-up ones they always get out.', who: 'King Tendaji', draw: () => wide(by(W, 57), face(TENDAJI, 6, 26, 142), sheet(262, 104, 170, 112, [], { r: 3, c: [PAPER, '#b59d6a'] }), at(262, 104, 1, serif('17... Bxf6', 0, 2, 35, INK, ' font-weight="700"') + at(0, 46, 0.46, flame(0, 0, 1)) + [[-50, 38], [-36, 30], [-22, 36], [22, 34], [36, 28], [50, 38]].map(([x, y]) => dot(x, y, 1.8, FIRE[2])).join(''), ' rotate(3)')) }] },
  ];
};

const WORLDS = lights('ninefires', [['#b9785a', '#6f4040'], ['#4a3a4c', '#29212f']], [
  ['evening', false, [80, 116, 30, '#ffd890'], ['#413764', '#94557a', '#ec9a62'], ['#5d3b57', '#432d47'], ['#56704a', '#3e5a40', '#2b4234', '#1c2d27']],
  ['drums', true, [270, 46, 13, '#fff0c9'], ['#12182f', '#26305a', '#5a4a72'], ['#2b2c49', '#1f2038'], ['#3d5846', '#2c443a', '#1f3230', '#152324']],
  ['lion', false, [230, 108, 34, '#ffc06a'], ['#6b2f4a', '#c95a45', '#f5b25c'], ['#70373c', '#522a32'], ['#7a6c3c', '#5a5434', '#3f3f2d', '#2a2c24']],
  ['last', true, [130, 60, 11, '#f9ecd0'], ['#191430', '#392c58', '#8c4f62'], ['#3a2c46', '#2a2035'], ['#4c4a40', '#383938', '#282b2f', '#1a1d23']],
  ['tomorrow', false, [180, 118, 26, '#ffe6b5'], ['#4d6b94', '#c79a9e', '#f8d79c'], ['#6d6a74', '#52535f'], ['#7d9a56', '#5f7f49', '#45633d', '#2f4731']],
]);
const flatp = `<path d="M-3 0Q-1 -14 -10 -28L-22 -38L-18 -39L-3 -28L-2 -44H2L3 -28L18 -39L22 -38L8 -26Q2 -12 4 0Z" fill="#3c271d"/><path d="M-36 -38Q-32 -47 -16 -46Q-6 -53 8 -49Q26 -51 36 -39Q18 -36 0 -37T-36 -38Z" fill="#43603f"/><path d="M-30 -41Q-24 -47 -14 -46Q-6 -52 6 -49Q-4 -44 -30 -41Z" fill="#6d8a55"/>`;
const drump = `<path d="M-13 -31H13L7 -12L11 0H-11L-7 -12Z" fill="#8a5f3f"/><path d="M3 -31H13L7 -12L11 0H3L4 -12Z" fill="#5f3f2b"/><ellipse cx="0" cy="-31" rx="13" ry="4.500" fill="#f6e7c6"/><path d="M-13 -29L-7 -13L-2 -28L0 -13L4 -28L7 -13L13 -29" stroke="#d9653b" stroke-width="1.700" fill="none"/><path d="M-7 -12H7" stroke="#3f8f86" stroke-width="2.800"/>`;
const camp35 = `<path d="M-13 1L11 -4M-11 -4L13 1" stroke="#3c271d" stroke-width="4" stroke-linecap="round"/><path d="M0 -2Q-12 -5 -9 -17Q-5 -22 -4 -18Q-5 -27 3 -34Q3 -25 8 -20Q12 -8 0 -2Z" fill="#e5703a"/><path d="M0 -2Q-6 -5 -4 -12Q0 -16 2 -20Q7 -10 0 -2Z" fill="#ffdf9a"/>`;
const totemp = `<path d="M-5 0V-40H5V0Z" fill="#8a5f3f"/><path d="M1 0V-40H5V0Z" fill="#5f3f2b"/><path d="M-7 -40Q-9 -53 0 -55Q9 -53 7 -40Z" fill="#8c5fa3"/><circle cx="-3" cy="-47" r="1.400" fill="#f6e7c6"/><circle cx="3" cy="-47" r="1.400" fill="#f6e7c6"/><path d="M-5 -32H5M-5 -27l2.500 -3l2.500 3l2.500 -3l2.500 3M-5 -12H5" stroke="#f6e7c6" stroke-width="1.500" fill="none"/><path d="M-5 -23h10v6h-10Z" fill="#d8a63c"/>`;
const stoolp = `<path d="M-13 -14Q0 -8 13 -14V-10Q0 -4 -13 -10Z" fill="#8a5f3f"/><path d="M-6 -8L-9 0H9L6 -8L3 -5V-2H-3V-5Z" fill="#5f3f2b"/><path d="M-10 -11Q0 -6 10 -11" stroke="#d8a63c" stroke-width="1.300" fill="none"/>`;
const bush35 = `<path d="M-15 0Q-20 -11 -9 -15Q0 -23 10 -15Q20 -10 15 0Z" fill="#43603f"/><path d="M5 -18Q20 -11 15 0H6Q10 -10 5 -18Z" fill="#2c4433"/><circle cx="-7" cy="-9" r="1.700" fill="#e08a5c"/><circle cx="2" cy="-14" r="1.700" fill="#e08a5c"/><circle cx="7" cy="-6" r="1.700" fill="#e08a5c"/>`;
const PROPS = [[prop(15, bush35, 1), 20, 22, 11], [prop(26, flatp, 1), 37, 54, 7], [prop(12, camp35), 15, 36, 5], [prop(12, drump), 14, 36, 4], [prop(7, totemp), 10, 56, 3], [prop(12, stoolp), 14, 17, 3]];
const HORIZON = 'M-10 230V148H70Q100 143 130 148H250Q290 142 330 148H410V240H-10Z';
const beyond = (a, b) => { const tr = (x, s) => `<g transform="translate(${x} 150) scale(${s})"><path d="M-3 0Q-1 -14 -10 -28L-22 -38L-18 -39L-3 -28L-2 -44H2L3 -28L18 -39L22 -38L8 -26Q2 -12 4 0Z" fill="${b}"/><path d="M-44 -38Q-40 -46 -20 -45Q-8 -52 8 -48Q30 -50 44 -39Q20 -36 0 -37T-44 -38Z" fill="${b}"/></g>`; return `${tr(48, 0.8)}${tr(96, 0.42)}${tr(272, 0.56)}${tr(338, 0.92)}<path d="M186 149q-3 -5 1 -7l1 -5q3 -5 7 -2q4 1 3 5l12 1q6 1 6 8h-3l-2 -4h-10l-1 4h-3l-1 -4h-4l-1 4Z" fill="${b}"/><path d="M214 143q6 -2 7 -9" stroke="${b}" stroke-width="1.600" fill="none"/><path d="M-10 164Q100 158 210 162T410 158V204H-10Z" fill="${a}" opacity=".25"/>`; };
const PLACES = places(`
Still Evening | It's been evening since lunch.
Leaned On | They don't mind. It's a very light sky.
Drums | It's only somebody practising.
A Long Way Behind That | It's a lion. He likes this bit.
Sit | You're blocking the view.
With Great Respect | It's how they do everything. It's a bit unnerving.
A Man Had a Sheep | It got out.
It Came Back | There was a silence. It was the wrong kind.
And Then What? | She's seven. She's their toughest critic.
The One About the Bridge | It was a good bridge.
The Good Seats | You've got to be under four feet, or have a cushion.
Nut Seller | He only does the quiet bits. He's got very soft bags.
The Black Seal | You could have heard a beetle.
Never Opened It | Oh, you can't leave it there!
Spears Down | That means that it's good.
The Hare's Tree | He isn't real. They water it, though.
Born in the Middle | She's asked what happened before. It's going to take a while.
Forty Clans | They sit where they like now.
An Old Quarrel's Grave | It was about a well. They've put a bench on it.
The Goat Bit | It goes on for an hour. She's a lovely goat, though.
What Everybody Had On | The hare had on a small blue hat.
A Storm, Put In | He was playing for time.
Three Nights | They've started bringing blankets.
Two | He isn't sleeping.
Firefly | He's got the one idea, and he keeps on having it.
Nine Fires | It's one for each month that it doesn't rain.
The Tenth Fire | It's somebody's supper.
He Slowed Down Here | They all did. They thought that it was art.
Two Thrones | It began to snow.
Abeni's Drum | Nobody plays it. It hums a bit when it's windy.
Not in Front of the Boy | He was behind the pot. He heard it all.
Mud | You don't get it on a throne.
In About November | You know the sort.
Brought His Own | It was cheese, she said. It was cheese and an onion.
Your Own Boots | They've got some on them, too.
Like Anybody | He's got no idea what's coming. He's never been so well.
Walked for a Week | They've saved you a place.
Not a Blade of Grass | Excuse me. Sorry. Is that your foot?
A Hard One, with Singing | They did the harmonies as they came at you.
Carried Round | Mind his head on the branch.
The Bump | Here it comes.
Out of the Snow | He wiped his feet. He would.
Is Anyone Sitting There? | He'd have asked.
WHO? | You could hear her in Sunder.
Tomorrow | He's gone to bed. He's grinning.
Nobody's Going Home | They've sent for the tents.
A Small Blue Hat | It was up a tree. Don't tell anybody.
The Lion, Nearer | He wants to know as well.
New Goat | He's got the hang of it now.
The Circle | There's no roof on it, so you can see how it's going.`);

const war35 = (skin, c, c2) => f('M-15 -32L-13 -78Q0 -87 13 -78L17 -32Q0 -26 -15 -32Z', c[0]) + f('M4 -84Q11 -82 13 -78L17 -32Q12 -29 7 -29Z', c[1]) + l('M-13 -64l4.500 -4l4.500 4l4.500 -4l4.500 4l4.500 -4l4 4M-14 -44H15', c2[0], 2.4) + dot(2, -95, 11, skin) + dot(8, -96, 1.5, CREAM) + dot(8.4, -96, 0.8, K) + l('M5 -89Q9 -86 12 -90', CREAM, 1.5) + f('M-9 -99Q-10 -109 2 -109Q13 -108 13 -99Q2 -104 -9 -99Z', '#1a1718') + [-14, -4, 6].map((x, i) => l(`M${x * 0.4 + 1} -106L${x + 1} ${-126 + Math.abs(x + 4) * 0.4}`, [c2[0], CREAM, c2[0]][i], 3.4)).join('') + l('M36 -4V-146', WOOD[1], 3) + f('M36 -166L41 -144H31Z', '#e4d8c0') + l('M36 -140q-6 4 -4 12M36 -140q6 4 4 12', c2[0], 2.4) + l('M12 -72L35 -90', c[1], 7) + dot(36, -91, 4, skin) + l('M-8 -72L20 -54', c[0], 8) + `<ellipse cx="22" cy="-52" rx="15" ry="19" fill="${CREAM}"/><path d="M24 -71A15 19 0 0 1 24 -33Q30 -52 24 -71Z" fill="#cdb88c"/>` + at(22, -40, 0.42, flame(0, 0, 1));
const WAR = {
  army: {
    foot: { gait: 'march', body: war35('#66412e', CLOTH[0], CLOTH[2]), legs: [[-6, -34, 34, 8, '#66412e'], [8, -34, 34, 8, '#48291c']] },
    second: { gait: 'march', body: war35('#84543a', CLOTH[1], CLOTH[0]), legs: [[-6, -34, 34, 8, '#84543a'], [8, -34, 34, 8, '#613a27']] },
    flag: (s) => l('M0 0V-150', WOOD[1], 3.4) + f(`M0 -150Q24 ${-157 - s * 4} 56 ${-149 + s * 3}V${-101 + s * 3}Q24 ${-109 - s * 3} 0 -102Z`, '#3d3560') + at(28, -108 - s, 0.5, flame(0, 0, 1)) + Array.from({ length: 9 }, (_, i) => dot(28 + Math.cos(3.1 + i * 0.4) * 19, -122 - s + Math.sin(3.1 + i * 0.4) * 19, 1.7, FIRE[0])).join(''), dust: '#c9a06a' },
  stone: ({ pawn, ring, ball, box, part, drum, M, V, pole, spear }) => [pawn(), ring(0.14, 0.02, M(0, 1.02, 0, Math.PI / 2, 0.1, 0), 1), ...[-0.5, -0.25, 0, 0.25, 0.5].map((a) => drum(0.012, 0.03, 0.34 - Math.abs(a) * 0.2, M(-0.02, 1.22 - Math.abs(a) * 0.1, Math.sin(a) * 0.26, a, 0, 0.12), 1)), part(0.27, M(0.14, 0.58, -0.07, 0, 0, 0.05, 0.3, 1.15, 1), 2, 0, Math.PI * 2, 0, Math.PI), ring(0.25, 0.022, M(0.155, 0.58, -0.07, 0, Math.PI / 2, 0, 1, 1.15, 1), 1), drum(0.001, 0.05, 0.2, M(0.235, 0.6, -0.07, 0, 0, 0.04), 3), drum(0.05, 0.02, 0.07, M(0.232, 0.47, -0.07, 0, 0, 0.04), 3), ...spear(0.1, 0.33, 1.7, 0.05), ...[0, 1, 2].map((i) => pole(V(0.13, 1.42, 0.33), V(0.13 + Math.cos(i * 2.1) * 0.06, 1.24, 0.33 + Math.sin(i * 2.1) * 0.06), 0.012)), ring(0.2, 0.022, M(0, 0.46, 0, Math.PI / 2, 0, 0), 1), drum(0.075, 0.05, 0.2, M(-0.26, 0.55, 0.05, 0, 0, 0.3), 2), drum(0.05, 0.075, 0.12, M(-0.22, 0.4, 0.05, 0, 0, 0.3), 2)],
  mat: [[0.072, 0.042, 0.05], [0.28, 0.17, 0.15], [1, 0.6, 0.24], [0.076, 0.05, 0.07], 0.62], best: 'qnp',
  lines: ['They want to hear a story first, sir. Does anybody know one?', 'Venn told them the one about the vicar. We\'ve got to start again.', 'They\'re sitting down. All of them. It\'s worse than when they\'re standing up.', 'There\'s a child of seven who says that our plan hasn\'t got a middle.', 'The drums have stopped. I\'d got quite used to them.', 'That\'s a lion. It\'s a long way off. It\'s a bit less of a long way off.', 'They sing while they do it. Harris was joining in when they got him.', 'We\'ve told them about the war so far. They cried at the bit with the goose.', 'They fight as if somebody\'s going to be telling people about it.', 'One of them let me get up again. He said it was better that way.', 'I counted nine fires. We walked round, and I counted nine fires. We\'re lost, sir.', 'They all went home at sunset. They didn\'t want to miss it. We went as well.', 'We only missed one night. We\'re completely lost. Who\'s the goat?', 'Their shields have got us on them. They\'re very good likenesses.', 'We took the hill, and they clapped.', 'We\'ve sent the colonel to negotiate. He\'s got to the part where he was a boy.', 'It\'s the last night. The guards have asked us to keep an eye on the gate for them.', 'There isn\'t a gate. There\'s no wall, either. You just feel rude going in.', 'It\'s the king\'s own spears. They bowed, and they did a bit of a dance, and then I don\'t remember.', 'He\'s by the big fire. He says to wait till he gets to the end of the sentence.'],
};
const AIR = { n: 40, tones: ['#f1ff9c', '#ffe08a', '#d8ff8f'], born(p, w, h, first, rnd) { p.x = rnd(0, 1) * w; p.y = rnd(0.3, 0.98) * h; p.a = rnd(0, 6); p.b = rnd(0, 6); p.v = rnd(8, 20); p.beat = rnd(1.7, 3.6); p.life = rnd(9, 18); p.w = w; if (!first) p.t = 0; }, move(p, dt, wind, u) { p.a += (Math.random() - 0.5) * 3 * dt; p.x += (Math.cos(p.a) * p.v + wind * 3) * u * dt; p.y += (Math.sin(p.a * 1.3 + p.b) * p.v * 0.7) * u * dt; }, draw(g, p, u) { const c = (p.t + p.b) % p.beat, on = c < 0.18 ? c / 0.18 : c < 1.1 ? 1 - (c - 0.18) / 0.92 : 0; const fade = Math.min(1, p.t, (p.life - p.t)); if (on <= 0.02 || fade <= 0) return; g.globalAlpha = 0.12 * on * fade; g.beginPath(); g.arc(p.x, p.y, 9 * u * p.z, 0, 6.3); g.fill(); g.globalAlpha = 0.3 * on * fade; g.beginPath(); g.arc(p.x, p.y, 4 * u * p.z, 0, 6.3); g.fill(); g.globalAlpha = on * fade; g.beginPath(); g.arc(p.x, p.y, 1.5 * u * p.z, 0, 6.3); g.fill(); } }; // fireflies, each with the one idea
const call = (tone, k) => { [[0, 1], [0.32, 0.6], [0.48, 0.6], [0.8, 1], [1.12, 0.7], [1.28, 0.5], [1.44, 0.7], [1.6, 1]].forEach(([d, v], i) => { tone({ freq: v === 1 ? 92 : 164 + (i % 3) * 22, dur: v === 1 ? 0.4 : 0.16, type: 'sine', gain: 0.05 * v, delay: d, slide: 0.66 }); tone({ freq: 500, dur: 0.03, noise: true, gain: 0.012 * v, delay: d }); }); if (k > 0.35) [0, 0.13, 0.26, 0.41].forEach((d, i) => tone({ freq: 330 - i * 26, dur: 0.1, type: 'triangle', gain: 0.012, delay: 2.1 + d, slide: 0.82 })); if (k > 0.6) { tone({ freq: 74, dur: 1.5, type: 'sawtooth', gain: 0.012, delay: 3, slide: 0.62 }); tone({ freq: 190, dur: 1.4, noise: true, gain: 0.014, delay: 3, slide: 0.55 }); } }; // drums, and somebody laughing, and a good way behind that, a lion
const LAND = { name: 'Mbari Plain', queen: 'King Tendaji Osei, the Storyteller', worlds: WORLDS, places: PLACES, seat: thecircle, seatW: 112, home: 'The Circle', kind: 'ninefires', props: PROPS, horizon: HORIZON, beyond, war: WAR, air: AIR, call };

return { LAND, STORY: MBARI };
})();

export const LAND36 = (() => {
// The thirty-sixth land: Orchis, where the water's so still that there are two of everything. Queen Liane, and the other Queen Liane, and half a rhyme each.

const WATER = ['#1d2c33', '#131e25', '#0a1117'], JADE = ['#5fa57e', '#37765c', '#1f4d42', '#123430'], MIST = ['#c4dccf', '#8fb9ab', '#4f8478'], ORCH = ['#d77fb0', '#a84f86', '#6e305c'], PEARL = ['#efeae0', '#c6c4bc', '#87908f'], LILY = ['#79ad6e', '#4a7f55'], INK = '#0f1519', LAMP = '#ffe0a6';
const LIANE = { skin: 2, hair: 'long', tint: 'black', brow: undefined, chest: ['robe', PEARL, ORCH] };
const ODILE = { ...LIANE, chest: ['robe', ORCH, PEARL] };
const FERRY = { skin: 3, hair: 'none', tint: 'white', old: 1, beard: 'goatee', thin: 1, head: ['straw', ['#b9a56a', '#84733f']], chest: ['shirt', JADE, PEARL] };

const H0 = 200;
/** Whatever's above the water, and then the same again underneath it. y: where the water starts. */
const twice = (w, y, g, o = 0.62) => g + box(-4, y, w + 8, H0 - y + 6, WATER[1]) + `<g transform="translate(0 ${2 * y}) scale(1 -1)" opacity="${o}">${g}</g>` + box(-4, y, w + 8, H0 - y + 6, WATER[1], 0.36) + l(`M-4 ${y}H${w + 4}`, MIST[1], 1, 0.5);
const jungle = (w, y, seed = 3, sky = MIST) => { const R = rng(seed + 80); R(); let o = bands(w, y, sky, seed); const tree = (x, s, c, d) => at(x, y, s, f('M-5 0Q-1 -40 -4 -110H5Q3 -40 7 0Z', d) + f('M-5 0Q-22 -8 -30 2ZM6 0Q20 -10 32 2Z', d) + l('M0 -70Q-26 -76 -34 -52M2 -88Q28 -96 38 -70', d, 2.4) + f('M-46 -96Q-40 -124 -10 -118Q16 -136 34 -114Q56 -104 44 -88Q14 -80 0 -90Q-26 -80 -46 -96Z', c) + l('M-30 -90q3 18 -1 34M-18 -86q2 12 0 26M20 -86q3 20 0 40M34 -88q-2 14 1 24', c, 1.7)); for (let i = 0; i < Math.round(w / 40); i++) o += tree((i + R()) * 40, 0.5 + R() * 0.3, JADE[2], '#2c5148'); for (let i = 0; i < Math.round(w / 110) + 1; i++) o += tree(i * (w / Math.max(1, Math.round(w / 110))) + (R() - 0.5) * 24, 1.1 + R() * 0.24, JADE[1], '#22382f'); return o + scatter(0, y - 7, w, 7, Math.round(w / 12), seed, () => l('M-3 4l-3 -9M0 4v-11M3 4l4 -8', JADE[0], 1.6), { turn: 8 }); };
const lily = (x, y, s, bloom) => at(x, y, s, `<ellipse cx="0" cy="0" rx="15" ry="4.500" fill="${LILY[1]}"/>` + f('M0 0L14 -2.500A15 4.500 0 1 0 14 2.500Z', LILY[0]) + (bloom ? f('M-7 -2Q-9 -10 -3 -8Q0 -17 3 -8Q9 -10 7 -2Q0 1 -7 -2Z', ORCH[0]) + f('M1 -13Q2 -12 3 -8Q9 -10 7 -2Q4 0 1 -1Z', ORCH[1]) : ''));
const orchid = (x, y, s, c = ORCH) => at(x, y, s, l('M0 0Q-3 -16 4 -30', LILY[1], 2) + f('M4 -34Q-8 -48 -10 -36Q-9 -29 4 -31Q17 -29 18 -36Q16 -48 4 -34Z', c[0]) + f('M4 -34Q-2 -50 4 -53Q10 -50 4 -34Z', c[0]) + f('M4 -34Q17 -29 18 -36Q16 -48 4 -34Z', c[1]) + f('M4 -33Q-1 -26 4 -22Q9 -26 4 -33Z', c[2]) + dot(4, -34, 1.8, '#f3d06a'));
const house36 = (lit = 0) => { const g = lit ? LAMP : '#3a4a50'; return box(-56, -7, 112, 7, '#6b5a48') + l('M-48 0V8M-16 0V8M16 0V8M48 0V8', '#4d3f34', 4) + box(-46, -38, 92, 32, PEARL[0]) + box(18, -38, 28, 32, PEARL[1]) + f('M-56 -36Q-30 -42 -24 -58H24Q30 -42 56 -36Z', ORCH[1]) + f('M8 -58H24Q30 -42 56 -36H22Q12 -46 8 -58Z', ORCH[2]) + box(-20, -74, 40, 17, PEARL[0]) + box(6, -74, 14, 17, PEARL[1]) + f('M-30 -72Q-12 -78 0 -96Q12 -78 30 -72Z', ORCH[1]) + f('M0 -96Q12 -78 30 -72H10Q6 -84 0 -96Z', ORCH[2]) + [-36, -21, 21, 36].map((x) => box(x - 4, -30, 8, 15, g)).join('') + f('M-7 -7V-24Q0 -32 7 -24V-7Z', g) + box(-10, -71, 7, 9, g) + box(3, -71, 7, 9, g); };
const both = (x, y, s, o = {}) => man(x, y, s, { dress: 1, skin: '#c79068', c: PEARL, hair: '#1a1718', ...o });
const room = (w, seed = 3, dark) => { const c = dark ? ['#23323a', '#1a262d'] : [PEARL[0], PEARL[1]]; let o = box(0, 0, w, H0, c[0]); const n = Math.round(w / 43); for (let i = 0; i < n; i++) o += box(i * (w / n) + 4, 24, w / n - 8, 118, dark ? '#33505a' : '#a9cfc4') + box(i * (w / n) + 4, 84, w / n - 8, 58, dark ? '#1f353d' : '#7eb0a4') + l(`M${i * (w / n) + 8} 60l10 -14`, '#fff', 2, 0.5); return o + box(0, 10, w, 6, ORCH[1]) + box(0, 142, w, 6, ORCH[1]) + box(0, 172, w, 30, dark ? '#101a20' : '#8c7a68') + (dark ? glow(w / 2, 96, 100, LAMP, 0.17) : ''); };
const mask = (x, y, s, r = 0) => at(x, y, s, f('M-12 -18Q0 -26 12 -18Q15 4 0 20Q-15 4 -12 -18Z', PEARL[0]) + f('M0 -22.500Q8 -22 12 -18Q15 4 0 20Z', PEARL[1]) + l('M-8 -5q3 -3 6 0M2 -5q3 -3 6 0M-4 9q4 3 8 0', INK, 1.6), r ? ` rotate(${r})` : '');

/** The Double House. They only built the one. k = 0 … 1. */
function doublehouse(k = 1, lit = false) {
  const g = lit ? LAMP : '#2f4148', Y = -30; let h = '';
  const roof = (x, y, w, t) => f(`M${x - w} ${y}Q${x - w * 0.5} ${y - t * 0.24} ${x} ${y - t}Q${x + w * 0.5} ${y - t * 0.24} ${x + w} ${y}Z`, ORCH[1]) + f(`M${x} ${y - t}Q${x + w * 0.5} ${y - t * 0.24} ${x + w} ${y}H${x + w * 0.32}Q${x + w * 0.16} ${y - t * 0.4} ${x} ${y - t}Z`, ORCH[2]);
  const hall = (x, w, t, y = Y) => box(x - w, y - t, w * 2, t, PEARL[0]) + box(x + w * 0.36, y - t, w * 0.64, t, PEARL[1]) + Array.from({ length: Math.max(1, Math.round(w / 6)) }, (_, i) => box(x - w + (i + 0.5) * ((w * 2) / Math.max(1, Math.round(w / 6))) - 2, y - t * 0.78, 4, t * 0.5, g)).join('');
  if (k > 0.55) h += [-1, 1].map((q) => hall(q * 76, 13, 18) + roof(q * 76, Y - 18, 19, 15) + l(`M${q * 63} ${Y - 7}H${q * 48}`, '#6b5a48', 2)).join('');
  if (k > 0.25) h += [-1, 1].map((q) => hall(q * 36, 14, 26) + roof(q * 36, Y - 26, 21, 17)).join('');
  h += hall(0, 19, 25) + roof(0, Y - 25, 28, 15) + f(`M-5 ${Y}v-11q5 -6 10 0v11Z`, g);
  if (k > 0.25) h += hall(0, 13, 14, Y - 34) + roof(0, Y - 48, 20, 14);
  if (k > 0.55) h += hall(0, 8, 11, Y - 57) + roof(0, Y - 68, 14, 17) + l(`M0 ${Y - 84}v-9`, ORCH[2], 2);
  if (k > 0.8) h += l(`M-36 ${Y - 42}V${Y - 76}`, '#4d3f34', 1.8) + f(`M-36 ${Y - 76}q13 -4 26 1v21q-13 -5 -26 0Z`, JADE[2]) + mask(-23, Y - 68.5, 0.32) + mask(-23, Y - 60.5, 0.3, 180) + [-86, -66, 66, 86].map((x) => l(`M${x} ${Y - 14}v5`, INK, 0.8) + dot(x, Y - 7, 2.6, lit ? LAMP : ORCH[0])).join('');
  const deck = box(-24 - k * 66, Y - 1, 48 + k * 132, 4, '#6b5a48') + Array.from({ length: 3 + Math.round(k * 8) }, (_, i) => box(-22 - k * 62 + i * ((44 + k * 124) / (2 + Math.round(k * 8))) - 1, Y, 2, 7, '#4d3f34')).join('');
  const rx = 40 + k * 66;
  return at(0, 0, 0.96, `<ellipse cx="0" cy="-9" rx="${rx}" ry="19" fill="${WATER[1]}"/><ellipse cx="0" cy="-9" rx="${rx}" ry="19" fill="none" stroke="${JADE[0]}" stroke-width="1.200" opacity=".5"/>` + `<g transform="translate(0 ${2 * -25 * 0.74 + 0}) scale(1 -.4)" opacity=".5">${at(0, 14, 1, h)}</g>` + h + deck + lily(-rx * 0.66, 2, 0.6, 1) + lily(rx * 0.58, 4, 0.7, 1) + lily(-rx * 0.2, 7, 0.5) + l(`M${-rx * 0.5} -5h14M${rx * 0.2} -2h18M${rx * 0.6} -9h10`, MIST[1], 1, 0.7));
}

const ORCHIS = (panel) => {
  const W = 360, H = 200, h2 = 172, wide = (...p) => panel(W, ...p), half = (...p) => panel(h2, ...p);
  const soldier = (x, y, s, o = {}) => man(x, y, s, { skin: '#a97350', c: JADE.slice(1), legs: '#22382f', hair: null, hat: f('M-13 -44Q-13 -58 0 -60Q13 -58 13 -44Q0 -49 -13 -44Z', ORCH[1]) + f('M3 -59Q13 -57 13 -44Q8 -47 3 -47Z', ORCH[2]), ...o });
  return [
    { id: '36-open', at: 35001, title: 'Orchis', opening: true, page: [
      { cap: 'The path went into the water, and it didn\'t come out. The trees stood about in it with their skirts up. It was black, and there wasn\'t a mark on it. There was a white house in the middle, and there was a white house under that. It was raining. He had a feeling that it was raining from the bottom.', draw: () => wide(twice(W, 104, jungle(W, 104, 3) + at(206, 104, 0.86, house36(1))), l(Array.from({ length: 30 }, (_, i) => { const R = rng(i * 77 + 5); R(); return `M${(R() * W).toFixed(0)} ${(R() * H).toFixed(0)}v-${(7 + R() * 8).toFixed(0)}`; }).join(''), '#dff0ea', 1.1, 0.55), box(26, 158, 78, 6, '#6b5a48'), king(64, 160, 1.55), lily(300, 178, 1.3, 1), lily(256, 190, 1)) },
      { half: 1, say: 'Two pennies. One\'s for you and one\'s for him.', who: 'The ferryman, pointing down', draw: () => half(twice(h2, 132, jungle(h2, 132, 5)), face(FERRY, 8, 32, 156)) },
      { half: 1, cap: 'Bram looked over the side. There was a king down there, with his mouth open. He shut it. They both did.', draw: () => half(box(0, 0, h2, H, WATER[1]), box(-4, -4, 180, 24, '#6b5a48'), at(0, 232, 1, `<g opacity=".62">${bust(11, 'wow', 8, 30, 156)}</g>`, ' scale(1 -1)'), l('M20 60h40M110 90h40M14 140h34M120 160h36', MIST[1], 1.4, 0.45), lily(30, 186, 1.1, 1), lily(146, 180, 0.9)) },
      { half: 1, cap: 'There were eight thousand of them, drawn up along the bank. He drew his own men up to match. It was only four.', draw: () => half(twice(h2, 112, jungle(h2, 112, 7) + [16, 44, 72, 100, 128, 156].map((x) => soldier(x, 112, 1.1, { arm: [8, -34], hold: l('M0 24V-34', '#6b5a48', 2) + f('M0 -46L3.500 -33H-3.500Z', '#dfe8e4') })).join(''), 0.8)) }] },
    { id: '36-half', at: 35200, title: 'Half of them', page: [
      { cap: 'They charged the front rank. It went straight through, and it was very wet. There was nobody there. There was only the shape of somebody, coming to bits. And the other four thousand, who were dry, came round the side.', draw: () => wide(twice(W, 108, jungle(W, 108, 11) + [262, 292, 322, 350].map((x, i) => soldier(x, 108, 1.2, { flip: 1, arm: [12, -34], hold: l('M0 24L-8 -34', '#6b5a48', 2) + f('M-10 -46L-4 -34L-12 -33Z', '#dfe8e4') })).join('')), [[80, 176], [128, 188], [176, 176]].map(([x, y], i) => f(`M${x - 18} ${y + 6}Q${x - 12} ${y - 18} ${x} ${y - 20}Q${x + 14} ${y - 16} ${x + 18} ${y + 6}Z`, '#4a5f7a') + dot(x, y - 26, 8, '#d9a882') + f(`M${x - 9} ${y - 28}Q${x} ${y - 42} ${x + 9} ${y - 28}Z`, '#8f9599') + l(`M${x - 12} ${y - 10}L${x - 26} ${y - 28}M${x + 12} ${y - 10}L${x + 26} ${y - 30}`, '#d9a882', 5) + `<ellipse cx="${x}" cy="${y + 7}" rx="34" ry="6" fill="none" stroke="${MIST[0]}" stroke-width="1.6" opacity=".7"/>` + l(`M${x - 24} ${y}l-8 -12M${x + 24} ${y}l8 -14`, MIST[0], 2)).join('')) },
      { half: 1, say: 'You\'ve come to conquer', who: 'Queen Liane', draw: () => half(room(h2, 12), face(LIANE, 8, 32, 156)) },
      { half: 1, say: 'us. How do you do? Do sit down on the', who: 'Queen Liane', draw: () => half(room(h2, 13), face(ODILE, 8, 32, 156, 1)) },
      { half: 1, say: 'chair.', who: 'Both of them', draw: () => half(room(h2, 14), both(56, 172, 2.2), both(116, 172, 2.2, { flip: 1, c: ORCH }), l('M86 24V142', ORCH[1], 2.4)) },
      { half: 1, say: 'Which of you is the queen?', who: 'Bram', draw: () => half(room(h2, 15), bust(11, 'think', 8, 30, 156)) },
      { half: 1, cap: 'They looked at one another. It went on for rather a long time.', draw: () => half(room(h2, 16), at(-24, 0, 1, face(LIANE, 0, 44, 112)), at(24, 0, 1, face(ODILE, 60, 44, 112, 1))) }] },
    { id: '36-which', at: 35400, title: 'Which', page: [
      { cap: 'It had been a good idea. There was a queen, and there was a girl from the laundry with the same face. The girl did the waving, and the queen got to stay at home and read. Then one summer they swapped, for a joke. They swapped back. They thought that they\'d swapped back.', draw: () => wide(twice(W, 124, bands(W, 124, ['#e2b9c4', '#efd4c4', '#f5e8d2'], 21) + f('M-4 124V96Q90 78 180 92T364 84V124Z', JADE[1]) + box(60, 116, 240, 8, '#6b5a48') + both(140, 117, 1.65, { arm: [20, -44] }) + both(220, 117, 1.65, { flip: 1, c: ORCH, arm: [20, -44] }))) },
      { half: 1, say: 'I remember the laundry. But then I would. I went to look at it.', who: 'Queen Liane', draw: () => half(room(h2, 22, 1), face(LIANE, 8, 32, 156)) },
      { half: 1, say: 'I remember my coronation. I was in the crowd. Or I was in the hat.', who: 'Queen Liane', draw: () => half(room(h2, 23, 1), face(ODILE, 8, 32, 156, 1)) },
      { half: 1, cap: 'They were both frightened of the same thing. Each one of them was afraid that it would turn out to be her.', draw: () => half(room(h2, 24, 1), both(66, 172, 2.2, { sit: 1, dress: 0, flip: 1, legs: '#c79068' }), both(106, 172, 2.2, { sit: 1, dress: 0, c: ORCH, legs: '#c79068' })) }] },
    { id: '36-rhyme', at: 35600, title: 'Half a rhyme', page: [
      { half: 1, say: 'There\'s something that we\'re taught when we\'re crowned. It\'s a rhyme. We\'re told never to say it to a soul.', who: 'Queen Liane', draw: () => half(room(h2, 31, 1), face(LIANE, 8, 32, 156)) },
      { half: 1, say: 'There\'s a rhyme I was taught, too. In the laundry. The old one made me swear.', who: 'Queen Liane', draw: () => half(room(h2, 32, 1), face(ODILE, 8, 32, 156, 1)) },
      { cap: 'There\'d been a double for every queen, right back to the first of them. Bram thought about it. If you had a thing that was too dangerous for one person to know, he said, you might cut it down the middle. He asked them if they\'d mind doing it at the same time.', draw: () => wide(room(W, 33, 1), sheet(130, 98, 104, 124, [], { r: -5 }), sheet(236, 100, 104, 124, [], { r: 6, c: ['#eed3e0', '#a9809a'] }), at(130, 98, 1, l([-36, -18, 0, 18, 36].map((y) => `M-36 ${y}H52`).join(''), '#8d897e', 1.8), ' rotate(-5)'), at(236, 100, 1, l([-36, -18, 0, 18, 36].map((y) => `M-52 ${y}H34`).join(''), '#8a5a78', 1.8), ' rotate(6)'), l('M184 24L176 44L188 62L176 84L188 106L176 128L186 148L178 172', '#ffe0a6', 2, 0.8)) },
      { half: 1, say: 'I\'ve never heard it out loud.', who: 'Queen Liane', draw: () => half(room(h2, 34, 1), face({ ...LIANE, eyes: 'wide' }, 8, 32, 156)) },
      { half: 1, say: 'No. Nor have I.', who: 'Queen Liane', draw: () => half(room(h2, 35, 1), face({ ...ODILE, eyes: 'wide' }, 8, 32, 156, 1)) }] },
    { id: '36-losing', at: 35800, title: 'Said together', page: [
      { cap: 'The queen who never lost a game / sat down to play till day. She took his horse, she took his men, / and still he wouldn\'t go away. She counted once, she counted twice, / the candles burning lower. And everybody saw her face. / She\'d lost. She\'d only to get slower.', draw: () => wide(box(0, 0, W, H, INK), glow(180, 118, 110, LAMP, 0.15), at(128, 190, 2, f('M-16 0V-32H-18V-72Q0 -88 18 -72V-32H16V0H11V-28H-11V0Z', '#2a3a42') + f('M-9 -30Q-10 -54 0 -56Q11 -54 11 -30L22 -28V0H17V-22H-6Z', PEARL[0]) + f('M4 -55Q11 -53 11 -30L22 -28V0H17V-22H6Q8 -40 4 -55Z', PEARL[1]) + dot(1, -62, 7, '#e6bd9c') + f('M-6 -66L-9 -78L-2 -72L1 -80L4 -72L11 -78L8 -66Z', '#d9b45c') + l('M10 -46L16 -58', PEARL[1], 4)), at(214, 188, 1.25, f('M-30 -34H30V-29H-30ZM-4 -29H4V0H-4Z', '#5b4330') + [[-22, 1], [-12, 1], [-1, 0], [8, 0], [17, 0], [25, 0]].map(([x, c]) => f(`M${x - 4} -34h8l-2.500 -8h-3Z`, c ? PEARL[0] : '#38424a') + dot(x, -44, 3.4, c ? PEARL[0] : '#38424a')).join('')), at(166, 146, 0.85, f('M-9 0H9L6 -4H-6Z', '#8a6a35') + f('M-4 -4H4V-9H-4Z', '#e9dfc4') + f('M0 -10Q-6 -16 0 -28Q6 -16 0 -10Z', '#f6b344')), f('M290 204V120Q300 96 322 98Q344 100 350 124V204Z', '#1c262c'), dot(322, 84, 16, '#1c262c')) },
      { half: 1, say: 'She was losing.', who: 'Bram', draw: () => half(room(h2, 42, 1), bust(11, 'wow', 8, 30, 156)) },
      { half: 1, say: 'The High Queen. The one who\'d never', who: 'Queen Liane', draw: () => half(room(h2, 43, 1), face({ ...LIANE, eyes: 'wide' }, 8, 32, 156)) },
      { half: 1, say: 'lost a game in her life.', who: 'Queen Liane', draw: () => half(room(h2, 44, 1), face({ ...ODILE, eyes: 'wide' }, 8, 32, 156, 1)) },
      { half: 1, cap: 'A drop fell off the roof, and it went into the water. You could hear the ring go out, all the way to the trees. So that was why you\'d stop a clock.', draw: () => half(box(0, 0, h2, H, WATER[1]), [[60, 11], [44, 8], [29, 5.4], [14, 2.8]].map(([a, b], i) => `<ellipse cx="86" cy="118" rx="${a * 1.2}" ry="${b * 1.7}" fill="none" stroke="${MIST[0]}" stroke-width="1.6" opacity="${0.35 + i * 0.16}"/>`).join(''), f('M86 60q-7 11 0 15q7 -4 0 -15Z', MIST[0]), lily(30, 176, 1.1, 1), lily(140, 60, 0.7), l('M10 30h40M116 170h44', MIST[1], 1.2, 0.4)) }] },
    { id: '36-laugh', at: 36000, title: 'The stone', page: [
      { cap: 'When it was all over, he sat on the end of the landing with his boots off. They sat one on each side of him. He said that he didn\'t see how it mattered. They\'d both done it. They\'d both turned up. But he could see that it did.', draw: () => wide(twice(W, 116, jungle(W, 116, 51, ['#d9b7c4', '#ecd2c0', '#f3e6cd']) + box(80, 108, 200, 8, '#6b5a48') + both(130, 112, 1.8, { sit: 1, dress: 0, legs: '#c79068' }) + king(182, 109, 1.7) + both(232, 112, 1.8, { sit: 1, dress: 0, flip: 1, c: ORCH, legs: '#c79068' }))) },
      { half: 1, cap: 'He\'d a stone in his boot. He got it out, and he threw it in.', draw: () => half(box(0, 0, h2, H, WATER[1]), f('M60 120Q40 90 52 66M112 120Q132 88 118 62M86 116V40M70 118Q58 100 62 84M102 118Q112 100 108 86', 'none'), l('M66 118Q46 92 54 64M106 118Q128 90 118 60M86 112V44M74 114Q62 100 68 84M98 114Q110 100 104 84', MIST[0], 4) + dot(54, 58, 3, MIST[0]) + dot(118, 54, 3, MIST[0]) + dot(86, 36, 3.6, MIST[0]) + `<ellipse cx="86" cy="124" rx="34" ry="9" fill="none" stroke="${MIST[0]}" stroke-width="3"/><ellipse cx="86" cy="126" rx="58" ry="17" fill="none" stroke="${MIST[1]}" stroke-width="2"/><ellipse cx="86" cy="128" rx="80" ry="26" fill="none" stroke="${MIST[1]}" stroke-width="1.4" opacity=".6"/>`) },
      { half: 1, cap: 'The whole house went to bits. The windows went one way, and the roof went another. His nose had gone somewhere by the lilies. They\'d never seen it move before. Nobody had liked to.', draw: () => half(box(0, 0, h2, H, WATER[1]), Array.from({ length: 9 }, (_, i) => `<g transform="translate(${86 + (i % 2 ? 9 : -9)} ${174}) scale(1 -1)"><svg x="-86" y="${i * 13}" width="172" height="10" viewBox="-86 ${-13 - i * 13} 172 10">${at(0, 0, 1.2, house36(1))}</svg></g>`).join(''), l('M10 40h50M110 66h50M6 100h40M120 128h46M20 160h50', MIST[0], 1.6, 0.6)) },
      { half: 1, say: 'HA!', who: 'Queen Liane', draw: () => half(twice(h2, 134, jungle(h2, 134, 54)), face({ ...LIANE, eyes: 'closed' }, 8, 32, 156)) },
      { half: 1, say: 'Hnk. Hnk. Hnk.', who: 'Queen Liane', draw: () => half(twice(h2, 134, jungle(h2, 134, 55)), face({ ...ODILE, eyes: 'closed', brow: 'sly' }, 8, 32, 156, 1)) },
      { cap: 'They stopped, and they stared at each other. One of them went off like a door, and the other one snorted. They\'d never laughed, either of them, in case it gave them away. So that was how you told. They still didn\'t know which of them was the queen. But neither of them was the other one, and that was what they\'d wanted to know.', draw: () => wide(room(W, 56), at(76, 0, 1, face({ ...LIANE, eyes: 'wide' }, 0, 44, 122)), at(166, 0, 1, face({ ...ODILE, eyes: 'wide', brow: 'sly' }, 0, 44, 122, 1))) },
      { move: 1, say: 'We\'d each got half. White\'s bishop goes to the middle, and it looks right at the black queen. She looks right back. It\'s a mirror, isn\'t it?', who: 'Queen Liane, and then Odile', cap: 'And one of them has got to blink.', draw: () => wide(room(W, 57), face(LIANE, -6, 48, 112), face(ODILE, 64, 48, 112, 1), sheet(262, 104, 170, 112, [], { r: -2 }), at(262, 104, 1, l('M0 -56L-5 -40L4 -26L-5 -8L5 10L-4 28L3 42L-2 56', '#a99c7c', 1.4) + serif('18. Be4', 0, -4, 38, INK, ' font-weight="700"') + `<g transform="scale(1 -1)" opacity=".22">${serif('18. Be4', 0, -6, 38, INK, ' font-weight="700"')}</g>`, ' rotate(-2)')) }] },
  ];
};

const WORLDS = lights('orchis', [['#8fae9e', '#4e6f64'], ['#2d454a', '#16252a']], [
  ['blackwater', false, [90, 50, 14, '#e6f3e8'], ['#6fa096', '#a3c8b7', '#d5e4cd'], ['#3f7364', '#2b5a50'], ['#2c4e48', '#1f3b39', '#152a2b', '#0d1a1d']],
  ['orchids', false, [270, 52, 17, '#fff0ea'], ['#b98aa6', '#dcb5b9', '#f0dcc8'], ['#5b7f72', '#446658'], ['#3a5a50', '#294540', '#1c3231', '#112122']],
  ['laundry', true, [180, 48, 13, '#eaf4ee'], ['#0d181e', '#17303a', '#2f5a5c'], ['#1b3a3c', '#122a2e'], ['#20393a', '#172b2e', '#0f1f23', '#091417']],
  ['rhyme', false, [210, 112, 20, '#ffd2b0'], ['#3f4a68', '#8f6a8a', '#e0a59a'], ['#3b5560', '#2a414c'], ['#314a4e', '#23383e', '#18292f', '#0f1b20']],
  ['ripple', false, [130, 40, 16, '#ffffff'], ['#8cbcb0', '#bddac6', '#ecefd5'], ['#5e9880', '#437c67'], ['#40695b', '#2f5048', '#203937', '#142627']],
]);
const lilyp = `<ellipse cx="0" cy="-2" rx="18" ry="5.500" fill="#4a7f55"/><path d="M0 -2L17 -5A18 5.500 0 1 0 17 1Z" fill="#79ad6e"/><path d="M-7 -4Q-10 -13 -3 -11Q0 -22 3 -11Q10 -13 7 -4Q0 0 -7 -4Z" fill="#d77fb0"/><path d="M1 -17Q2 -15 3 -11Q10 -13 7 -4Q4 -2 1 -3Z" fill="#a84f86"/>`;
const mangr = `<path d="M-2 -22Q-14 -14 -20 2M-1 -20Q-6 -8 -8 2M2 -20Q8 -8 10 2M3 -22Q14 -16 22 2M-1 -46Q2 -32 1 -20" stroke="#2f4a40" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M-22 -38Q-24 -52 -8 -52Q2 -62 14 -53Q27 -50 22 -38Q6 -32 -22 -38Z" fill="#37765c"/><path d="M8 -56Q27 -52 22 -38Q12 -34 2 -34Q12 -44 8 -56Z" fill="#1f4d42"/><path d="M-16 -36q2 8 0 14M14 -36q2 9 0 16" stroke="#37765c" stroke-width="1.600" fill="none"/>`;
const orchp = `<path d="M0 0Q-3 -18 5 -34M0 0Q-10 -5 -15 -1M0 0Q9 -6 15 -2" stroke="#4a7f55" stroke-width="2.600" fill="none" stroke-linecap="round"/><path d="M5 -38Q-7 -52 -9 -40Q-8 -33 5 -35Q18 -33 19 -40Q17 -52 5 -38Z" fill="#efeae0"/><path d="M5 -38Q-1 -54 5 -57Q11 -54 5 -38Z" fill="#efeae0"/><path d="M5 -38Q18 -33 19 -40Q17 -52 5 -38Z" fill="#c6c4bc"/><path d="M5 -37Q0 -30 5 -26Q10 -30 5 -37Z" fill="#a84f86"/>`;
const punt = `<path d="M-23 -9Q-12 -1 0 -2Q13 -1 24 -9L19 0Q0 4 -18 0Z" fill="#6b5a48"/><path d="M-23 -9Q0 -4 24 -9Q0 -1 -23 -9Z" fill="#3a2f28"/><path d="M8 -4L18 -42" stroke="#b9a56a" stroke-width="2"/><circle cx="-14" cy="-13" r="3" fill="#ffe0a6"/><path d="M-14 -16v-3" stroke="#3a2f28" stroke-width="1.300"/>`;
const lampp = `<path d="M-1.500 0V-34M-1.500 -34H9V-30" stroke="#4d3f34" stroke-width="2.600" fill="none"/><path d="M5 -30Q3 -22 5 -18H13Q15 -22 13 -30Z" fill="#d77fb0"/><path d="M7 -27H11V-20H7Z" fill="#ffe0a6"/>`;
const frogp = `<path d="M-10 0Q-15 -8 -7 -11Q-6 -17 -2 -14Q0 -13 2 -14Q6 -17 7 -11Q15 -8 10 0Z" fill="#79ad6e"/><path d="M2 -14Q6 -17 7 -11Q15 -8 10 0H3Q8 -7 2 -14Z" fill="#4a7f55"/><circle cx="-4" cy="-13" r="1.500" fill="#0f1519"/><circle cx="4" cy="-13" r="1.500" fill="#0f1519"/><path d="M-5 -7Q0 -4 5 -7" stroke="#1f4d42" stroke-width="1.300" fill="none"/>`;
const PROPS = [[prop(18, lilyp), 20, 23, 11], [prop(21, mangr, 1), 26, 62, 8], [prop(11, orchp, 1), 20, 58, 5], [prop(8, lampp), 16, 36, 3], [prop(10, frogp), 13, 18, 3], [prop(22, punt), 25, 43, 2]];
const HORIZON = 'M-10 230V120Q8 106 26 118Q40 98 62 112Q82 96 102 114Q124 104 142 118Q170 108 190 120Q214 100 238 114Q262 98 284 112Q304 102 324 116Q346 96 370 110Q392 102 410 114V240H-10Z';
const beyond = (a, b) => `<path d="M34 118V150M70 114V150M116 114V150M152 118V150M224 114V150M276 112V150M336 112V150M380 112V150" stroke="${b}" stroke-width="5" opacity=".8"/><path d="M-10 150H410V204H-10Z" fill="${b}" opacity=".65"/><path d="M-10 150H410" stroke="#dff0ea" stroke-width="1.200" opacity=".6"/><g opacity=".4"><path d="M34 150V170M70 150V172M116 150V170M152 150V168M224 150V170M276 150V172M336 150V172M380 150V170" stroke="${a}" stroke-width="5"/></g><path d="M50 158h30M130 162h40M246 158h34M320 163h40" stroke="#dff0ea" stroke-width="1.200" opacity=".5"/>`;
const PLACES = places(`
Into the Water | It doesn't come out. You'll have to see the man about a boat.
Two Pennies | One's for him.
Him | He looks tired. He's got your hat on.
Not a Mark on It | Don't breathe.
Upside Down Tree | It's the other one that's upside down.
Raining Up | It's only the drops. It's how you're looking.
Lily | It's a frog.
Frog | It's a lily.
Eight Thousand | It's four.
Straight Through | He was very good, though. He'd got your moustache.
Dry on This Side | That's how you can tell them.
The Landing | Somebody's always just left. No, that's you.
How Do | You do?
Finish Your | Sentence.
The Only Chair | There's only the one. They're both in it.
Left-Handed Wave | It was her on Tuesday, then. Or it wasn't.
Hall of Glasses | Bump.
Hall of Glasses, Again | It's a corridor this time.
The Laundry | There's one peg with nothing on it.
One Summer | It was only going to be till Friday.
In the Crowd | She'd a good view of the hat.
In the Hat | She'd a good view of the crowd.
The Old One | She did the ironing, and she never slept.
Fish? | It's a bird. It's high up. It's low down.
Twin Moons | You can touch one of them.
A Voice | It's got two halves.
Orchid | Don't pick it. There'd be two gone.
Still Wet | It's been drying since the spring.
Don't Look Down | He's looking up.
Say It Quietly | She's got the first half.
Say It Slowly | She's got the rest of it.
Cut Down the Middle | It's safer. It's no good to anyone, but it's safer.
At the Same Time | Ready? And.
Never Lost a Game | That's what it says on all the statues.
Candle Pool | They burned right down. She was still thinking.
She'd Only to Get Slower | It's an old trick. You do it with bedtime.
Why You'd Stop a Clock | It all goes quiet.
A Single Drop | It went all the way to the trees.
End of the Landing | Boots off. There's a stone in one of them.
Plop | Nobody had ever liked to.
Your Nose, by the Lilies | It'll be back in a minute.
Bits of a Window | They're going home.
Ha! | That's one of them.
Hnk | And that's the other.
A Second Chair | They sent out for it.
Two Cups of Tea | One takes sugar. She'd never said.
Odile's Boat | It's got her name on. She painted it herself, and then she cried.
A Queen on Mondays | They're doing it turn and turn about.
Skimming Stones | Seven! You can't do that on a mirror.
The Double House | They leave a window open now. The curtain moves, and it's only the one curtain.`);

const wdn = f('M-16 -30L-14 -78Q0 -87 14 -78L18 -30Q0 -24 -16 -30Z', JADE[1]) + f('M4 -84Q11 -82 14 -78L18 -30Q12 -27 7 -27Z', JADE[2]) + l('M-15 -46H16', ORCH[0], 3) + dot(2, -95, 11, '#a97350') + f('M-9 -103Q2 -108 13 -103V-88Q10 -82 2 -82Q-6 -82 -9 -88Z', PEARL[0]) + f('M4 -106Q9 -105 13 -103V-88Q10 -82 4 -82Z', PEARL[1]) + l('M-3 -96q3 -2 5 0M6 -96q3 -2 5 0', INK, 1.5) + f('M-14 -99Q-15 -117 2 -122Q19 -117 18 -99Q2 -106 -14 -99Z', ORCH[1]) + f('M6 -120Q19 -115 18 -99Q12 -102 7 -103Z', ORCH[2]) + dot(2, -123, 3, PEARL[0]) + l('M12 -72L34 -80', JADE[2], 7) + `<ellipse cx="30" cy="-60" rx="17" ry="25" fill="${ORCH[2]}"/><ellipse cx="30" cy="-60" rx="14" ry="22" fill="#bfe0da"/><path d="M20 -48L36 -80M27 -42L42 -70" stroke="#ffffff" stroke-width="3" opacity=".7"/>`;
const WAR = {
  army: {
    foot: { gait: 'march', body: wdn + `<g transform="translate(0 6) scale(1 -.34)" opacity=".28">${wdn}</g>`, legs: [[-6, -32, 32, 9, '#22382f'], [8, -32, 32, 9, '#16261f']] },
    flag: (s) => l('M0 0V-150', '#4d3f34', 3.4) + f(`M0 -150Q24 ${-157 - s * 4} 52 ${-149 + s * 3}V${-101 + s * 3}Q24 ${-109 - s * 3} 0 -102Z`, JADE[2]) + mask(25, -139 - s, 0.62) + `<g opacity=".6">${mask(25, -114 - s, 0.56, 180)}</g>` + l(`M8 ${-126 - s}H44`, MIST[0], 1.4), dust: '#9fc4b8' },
  stone: ({ pawn, ring, ball, box, part, drum, M, V, pole }) => { const one = (z, q) => [part(0.175, M(-0.02, 1.0, z, 0, 0, 0.1), 1, 0, Math.PI * 2, 0, 1.5), drum(0.003, 0.05, 0.14, M(-0.04, 1.23, z, 0, 0, 0.1), 1), part(0.28, M(0.18, 0.62, z + q * 0.1, 0, 0, 0.06, 0.14, 1.25, 0.85), 3, 0, Math.PI * 2, 0, Math.PI), ring(0.27, 0.03, M(0.18, 0.62, z + q * 0.1, 0, Math.PI / 2, 0, 0.85, 1.25, 1), 1), ring(0.19, 0.022, M(0, 0.46, z, Math.PI / 2, 0, 0), 1)]; return [pawn(), ...one(0, 1), pole(V(-0.05, 0.6, -0.2), V(0.2, 1.5, -0.26), 0.02), drum(0.001, 0.04, 0.18, M(0.225, 1.59, -0.265, 0, 0, -0.27), 3), drum(0.32, 0.34, 0.03, M(0, 0.015, 0), 1), ring(0.4, 0.012, M(0, 0.012, 0, Math.PI / 2, 0, 0), 3)]; },
  mat: [[0.03, 0.05, 0.05], [0.13, 0.215, 0.195], [0.86, 0.6, 0.92], [0.034, 0.056, 0.058], 0.36], best: 'qbq',
  lines: ['Eight thousand, sir. No. Hang on. Splash one of them.', 'We\'ve surrounded a puddle.', 'They do everything at the same time. It\'s like being invaded by a looking glass.', 'I waved to one, and he waved back with the wrong hand.', 'It\'s raining up my trousers.', 'We\'ve found out which are real. The real ones hit you.', 'Harris had a long talk with a very sensible fellow. It was Harris.', 'There\'s no sound at all. Then there\'s a drip. I can\'t stand the drip.', 'The general\'s been captured. He\'s also here. One of them wants his lunch.', 'They\'ve got half of the bridge. The other half\'s the reflection. We found that out.', 'We asked for the password, and we got the first half of it.', 'Nobody\'s moved for an hour. It\'s us, and them, and them, and us.', 'Something\'s looking at me from under the boat. It needs a shave.', 'We attacked the left. It was the right.', 'They finish each other\'s', 'charges, sir. It\'s horrible.', 'Venn dropped a biscuit in, and their whole left side went wobbly.', 'It\'s the house. There are two doors. Don\'t take the lower one.', 'There are ten of them left, or there are five and it\'s a nice evening.', 'They\'re both on the landing. I\'d bow to the middle.'],
};
const AIR = { n: 54, tones: ['#dff0ea', '#b9d9d0'], born(p, w, h, first, rnd) { p.w = w; p.h = h; p.x = rnd(0, 1) * w; p.base = rnd(0.5, 1.02) * h; p.y = first ? rnd(0, 1) * p.base : p.base; p.v = rnd(150, 240); p.len = rnd(7, 15); p.ring = first ? 9 : 0; }, move(p, dt, wind, u) { p.y -= p.v * u * dt; p.ring += dt; if (p.y < -16) { p.x = Math.random() * p.w; p.base = (0.5 + Math.random() * 0.52) * p.h; p.y = p.base; p.ring = 0; } }, draw(g, p, u) { g.globalAlpha = 0.42 * p.z; g.lineWidth = 1.1 * u; g.beginPath(); g.moveTo(p.x, p.y); g.lineTo(p.x, p.y + p.len * u); g.stroke(); g.globalAlpha = 0.6 * p.z; g.beginPath(); g.arc(p.x, p.y, 1.2 * u, 0, 6.3); g.fill(); if (p.ring < 0.8) { const q = p.ring / 0.8, r = (1 - q) * 13 * u; g.globalAlpha = 0.5 * q; g.lineWidth = u; g.beginPath(); g.ellipse(p.x, p.base, r, r * 0.3, 0, 0, 6.3); g.stroke(); } } }; // each ring closes up into a drop, and the drop goes up
const call = (tone, k) => { [[0, 880], [0.7, 660], [1.15, 990], [2.1, 740]].forEach(([d, q]) => { tone({ freq: q, dur: 0.09, type: 'sine', gain: 0.024, delay: d, slide: 1.7 }); tone({ freq: q * 0.5, dur: 0.7, type: 'sine', gain: 0.006, delay: d + 0.05 }); }); if (k > 0.3) { [[0, 330], [0.3, 392], [0.6, 440]].forEach(([d, q]) => tone({ freq: q, dur: 0.42, type: 'triangle', gain: 0.012, delay: 2.6 + d })); [[0, 440], [0.3, 392], [0.6, 330]].forEach(([d, q]) => tone({ freq: q * 1.003, dur: 0.46, type: 'sine', gain: 0.013, delay: 3.7 + d })); } }; // a drop, a drop; and one tune, in two halves, and the second goes back the way that it came
const LAND = { name: 'Orchis', queen: 'Queen Liane Morrow, the Mirror', worlds: WORLDS, places: PLACES, seat: doublehouse, seatW: 110, home: 'The Double House', kind: 'orchis', props: PROPS, horizon: HORIZON, beyond, war: WAR, air: AIR, call };

return { LAND, STORY: ORCHIS };
})();

export const LAND37 = (() => {
// The thirty-seventh land: Tamarisk Coast, where the pirates are all over seventy and have been hoping for a war. King Ruy, a whale that's run aground, and a map with an X on it.

const SEA = ['#3fa3a0', '#2a7f86', '#1c5c6b', '#123f50'], SAND = ['#efd9a5', '#d9b97d', '#b08d5a'], LEAF = ['#5f9a55', '#3e7446', '#285337', '#1a3a2b'], HULL = ['#a06a45', '#754a32', '#4c2f24'], COAT = [['#a8453a', '#7b2d2a'], ['#39587a', '#263c57'], ['#5c7049', '#404f33'], ['#7c5577', '#573a55']], CREAM = '#f3ead2', BRASS = ['#e2b652', '#a97c2c'], INK = '#1a1c22', SKY = ['#5fb4c9', '#a6d6d2', '#f0e6c0'];
const RUY = { skin: 2, hair: 'long', tint: 'white', beard: 'full', old: 1, scar: 1, head: ['tricorn', COAT[0], BRASS], chest: ['doublet', COAT[0], BRASS] };
const CONCHA = { skin: 3, hair: 'updo', tint: 'white', old: 1, soft: 1, patch: 1, chest: ['jerkin', COAT[1], [CREAM, '#cfc3a4']] };
const PIP = { skin: 4, hair: 'none', tint: 'white', old: 1, beard: 'moustache', thin: 1, specs: 1, brow: 'hard', chest: ['shirt', COAT[2], COAT[0]] };

const palm = (x, y, s, r = 0) => at(x, y, s, f('M-4 0Q2 -34 -4 -74L2 -76Q10 -34 6 0Z', HULL[0]) + f('M1 0Q8 -34 0 -75L2 -76Q10 -34 6 0Z', HULL[1]) + l('M-1 -12h6M1 -26h5M1 -40h5M0 -54h5', HULL[2], 1.4) + [-150, -100, -28, 24].map((a) => `<g transform="translate(-1 -76) rotate(${a})">${f('M0 0Q18 -16 42 -2Q34 -4 30 2Q25 -4 20 3Q15 -4 10 3Q5 -2 0 0Z', LEAF[1])}</g>`).join('') + [-172, -70, -8].map((a) => `<g transform="translate(-1 -76) rotate(${a})">${f('M0 0Q18 -16 42 -2Q34 -4 30 2Q25 -4 20 3Q15 -4 10 3Q5 -2 0 0Z', LEAF[0])}</g>`).join('') + dot(-5, -72, 4, HULL[1]) + dot(4, -71, 4, HULL[2]), r ? ` rotate(${r})` : '');
const cove = (w, h, seed = 3, sky = SKY) => bands(w, h * 0.54, sky, seed) + box(-4, h * 0.5, w + 8, h * 0.3, SEA[1]) + l([0.54, 0.6, 0.66].map((q, i) => Array.from({ length: Math.round(w / 60) }, (_, j) => `M${j * 60 + i * 22 + 6} ${h * q}q8 -4 16 0t16 0`).join('')).join(''), SEA[0], 1.8) + f(`M-4 ${h * 0.5}Q${w * 0.06} ${h * 0.32} ${w * 0.16} ${h * 0.36}Q${w * 0.24} ${h * 0.38} ${w * 0.27} ${h * 0.52}H-4Z`, LEAF[2]) + f(`M${w + 4} ${h * 0.52}H${w * 0.8}Q${w * 0.82} ${h * 0.36} ${w * 0.92} ${h * 0.34}L${w + 4} ${h * 0.3}Z`, LEAF[2]) + f(`M-4 ${h * 0.74}Q${w * 0.3} ${h * 0.68} ${w * 0.6} ${h * 0.75}T${w + 4} ${h * 0.7}V${h + 4}H-4Z`, CREAM) + f(`M-4 ${h * 0.77}Q${w * 0.3} ${h * 0.71} ${w * 0.6} ${h * 0.78}T${w + 4} ${h * 0.73}V${h + 4}H-4Z`, SAND[0]) + scatter(0, h * 0.82, w, h * 0.16, Math.round(w / 22), seed, () => f('M-4 0Q-4 -5 0 -5Q4 -5 4 0Z', SAND[1]), { turn: 20 });
/** Inside: ribs, lamps, a stern window with the sea in it. */
const cabin = (w, seed = 4) => box(0, 0, w, 200, HULL[1]) + l([24, 48, 72, 96, 120, 144].map((y) => `M0 ${y}H${w}`).join(''), HULL[2], 1.6) + Array.from({ length: Math.round(w / 86) + 1 }, (_, i) => box(i * 86 - 6, 0, 12, 168, HULL[2])).join('') + Array.from({ length: Math.round(w / 86) }, (_, i) => at(i * 86 + 43, 74, 1, f('M-24 26V-14Q0 -34 24 -14V26Z', BRASS[1]) + f('M-20 22V-11Q0 -29 20 -11V22Z', SKY[1]) + f('M-20 22V6Q0 1 20 6V22Z', SEA[1]) + l('M0 -20V22M-20 4H20', BRASS[1], 2.4))).join('') + box(0, 168, w, 34, HULL[2]) + box(0, 0, w, 12, HULL[2]);
const old = (x, y, s, i = 0, o = {}) => man(x, y, s, { skin: ['#cf9b74', '#a5704c', '#e0b08c', '#7a4c34'][i % 4], c: COAT[i % 4], hair: '#e4e0d6', beard: i % 2 ? undefined : '#e4e0d6', legs: '#3b3a42', hat: [f('M-19 -44Q0 -54 19 -44Q13 -58 0 -58Q-13 -58 -19 -44Z', INK), f('M-11 -44Q-11 -56 0 -57Q11 -56 11 -44Q0 -49 -11 -44ZM10 -46l9 4l-6 3Z', COAT[(i + 1) % 4][0]), null, f('M-11 -45Q-10 -58 0 -58Q10 -58 11 -45Q0 -50 -11 -45Z', COAT[(i + 1) % 4][1]) + dot(0, -59, 3.4, CREAM)][i % 4], ...o });
const stick = l('M0 -6V34M0 -6q-1 -7 -7 -6', HULL[0], 3);
const parrot = (x, y, s, flip) => at(x, y, s, f('M-3 0L-9 26L-1 24L6 27L6 0Z', '#2a7f86') + f('M-10 -6Q-13 -30 0 -36Q13 -34 12 -14Q10 4 0 6Q-7 4 -10 -6Z', '#c74a3a') + f('M-8 -10Q-3 -20 6 -14Q7 0 -1 6Q-8 0 -8 -10Z', BRASS[0]) + f('M-8 -4Q-3 -10 3 -7Q3 2 -1 6Q-7 2 -8 -4Z', '#39587a') + f('M9 -32Q20 -30 17 -20Q14 -24 9 -23Z', INK) + `<circle cx="5" cy="-27" r="5.400" fill="${CREAM}" stroke="${BRASS[1]}" stroke-width="1.500"/>` + dot(6, -27, 1.8, INK) + l('M-1 -28L-8 -31', BRASS[1], 1.5) + l('M-3 6v6M3 6v6', INK, 2), flip ? ' scale(-1 1)' : '');
const map37 = (x, y, s, r = 0) => at(x, y, s, f('M-60 -38L-20 -43L20 -36L60 -41V38L20 43L-20 36L-60 41Z', '#e3cd98') + f('M-20 -43L20 -36V43L-20 36Z', '#d3b97e') + f('M-46 10Q-50 -16 -28 -22Q0 -32 18 -18Q42 -22 46 0Q44 24 14 24Q-20 32 -46 10Z', '#c39f5f', 0.55) + l('M44 26Q30 30 24 18Q18 4 4 10Q-10 16 -16 4', '#7a3a2c', 2.4, 1) + l('M-24 -4l12 12M-12 -4l-12 12', '#b23a2e', 4) + at(-18, -14, 0.8, f('M-10 0V-9L0 -17L10 -9V0Z', '#7a5a38') + f('M-13 -8L0 -19L13 -8L10 -6L0 -14L-10 -6Z', '#5a3f28')) + l('M46 -30l5 5m0 -5l-5 5M48 -34v14M41 -27h14', '#7a5a38', 1.2), r ? ` rotate(${r})` : '');

/** The Beached Whale. She ran aground fifty years ago, and they liked it. k = 0 … 1. */
function whale(k = 1, lit = false) {
  const g = lit ? '#ffd98c' : '#3d3a3c', W = 52 + k * 44;
  let o = `<ellipse cx="0" cy="2" rx="${W + 14}" ry="9" fill="${SAND[2]}" opacity=".6"/>`;
  const mast = (x, h, w, t) => l(`M${x} -34V${-h}`, HULL[2], 4) + (t ? f(`M${x - w} ${-h + 10}H${x + w}Q${x + w + 7} ${-h + 24} ${x + w - 1} ${-h + 40}H${x - w + 1}Q${x - w + 7} ${-h + 24} ${x - w} ${-h + 10}Z`, CREAM) + f(`M${x + w * 0.4} ${-h + 10}H${x + w}Q${x + w + 7} ${-h + 24} ${x + w - 1} ${-h + 40}H${x + w * 0.4}Q${x + w * 0.4 + 7} ${-h + 24} ${x + w * 0.4} ${-h + 10}Z`, '#d3c8aa') + f(`M${x - w + 8} ${-h + 27}h8v8h-8Z`, COAT[0][0]) + f(`M${x + 3} ${-h + 15}h7v7h-7Z`, COAT[2][0]) + l(`M${x - w - 2} ${-h + 9}H${x + w + 2}`, HULL[2], 2.6) : l(`M${x - w} ${-h + 12}H${x + w}`, HULL[2], 2.6) + [0, 1, 2, 3].map((i) => f(`M${x - w + 3 + i * (w * 0.5)} ${-h + 12}h${w * 0.36}l-1 ${8 + (i % 2) * 4}h${-w * 0.3}Z`, [COAT[0][0], CREAM, COAT[1][0], COAT[2][0]][i])).join(''));
  if (k > 0.25) o += mast(-W * 0.44, 78 + k * 12, 15, k > 0.55);
  if (k > 0.4) o += mast(W * 0.06, 90 + k * 22, 20, k > 0.55);
  if (k > 0.8) o += mast(W * 0.5, 84, 13, 0) + l(`M${W * 0.06} -112V-126`, HULL[2], 2) + f(`M${W * 0.06} -126q15 -5 30 1v20q-15 -5 -30 0Z`, INK) + at(W * 0.06 + 15, -113, 1, `<ellipse cx="0" cy="-1" rx="6" ry="5.500" fill="${CREAM}"/>` + box(-3, 2, 6, 4, CREAM) + dot(-2.4, -1, 1.7, INK) + dot(2.4, -1, 1.7, INK) + `<circle cx="-2.400" cy="-1" r="2.700" fill="none" stroke="${BRASS[0]}" stroke-width=".9"/><circle cx="2.400" cy="-1" r="2.700" fill="none" stroke="${BRASS[0]}" stroke-width=".9"/>`);
  o += f(`M${-W - 6} -46Q${-W + 8} -34 0 -32Q${W * 0.6} -32 ${W} -52L${W + 4} -40Q${W - 4} -6 ${W - 18} 0H${-W + 20}Q${-W} -12 ${-W - 6} -46Z`, HULL[0]) + f(`M${-W + 1} -24Q0 -12 ${W + 1} -24Q${W - 6} -4 ${W - 18} 0H${-W + 20}Q${-W + 7} -8 ${-W + 1} -24Z`, HULL[1]) + l(`M${-W - 3} -38Q0 -22 ${W + 3} -38M${-W + 4} -16Q0 -5 ${W - 4} -16`, HULL[2], 1.8) + f(`M${-W - 6} -46L${-W - 24} -60L${-W - 22} -64L${-W} -48Z`, HULL[2]) + dot(-W + 7, -31, 3, CREAM) + dot(-W + 6.4, -31, 1.5, INK) + l(`M${-W + 1} -20q8 7 16 4`, CREAM, 2);
  const n = 3 + Math.round(k * 3);
  for (let i = 0; i < n; i++) { const x = -W * 0.52 + i * ((W * 1.1) / (n - 1)); o += box(x - 4.5, -27, 9, 8, g) + l(`M${x - 5.5} -27h11`, BRASS[0], 1.6) + (i % 2 ? box(x - 6, -19, 12, 3, HULL[2]) + dot(x - 3, -20, 2, '#d9653b') + dot(x + 1, -21, 2, '#d77fb0') + dot(x + 4, -20, 1.700, LEAF[0]) : ''); }
  if (k > 0.55) o += box(W * 0.62, -66, 24, 22, HULL[0]) + box(W * 0.62 + 15, -66, 9, 22, HULL[1]) + f(`M${W * 0.62 - 4} -66l6 -9h20l6 9Z`, COAT[1][0]) + box(W * 0.62 + 4, -61, 6, 8, g) + box(W * 0.62 + 14, -61, 6, 8, g) + l(`M${W * 0.62 + 19} -75v-10`, INK, 3.4) + (lit ? dot(W * 0.62 + 21, -91, 3, '#e8e2d2', 0.5) + dot(W * 0.62 + 25, -98, 4, '#e8e2d2', 0.3) : '');
  o += f(`M${W * 0.2} -4L${W * 0.2 + 26} 6h8L${W * 0.2 + 7} -5Z`, HULL[1]) + l(`M${W * 0.2 + 1} -12L${W * 0.2 + 30} -1`, HULL[2], 1.6);
  if (k > 0.8) o += [-34, -46].map((x) => l(`M${x} 6l3 -11h8M${x + 11} 6l-2 -8`, COAT[(x / 2) % 2 ? 0 : 1][0], 2.4)).join('') + palm(W + 6, 5, 0.7) + palm(-W - 2, 6, 0.52, -8);
  return at(0, 0, 0.94, o);
}

const TAMARISK = (panel) => {
  const W = 360, H = 200, h2 = 172, wide = (...p) => panel(W, ...p), half = (...p) => panel(h2, ...p);
  const rain = (w) => l(Array.from({ length: Math.round(w / 6) }, (_, i) => { const R = rng(i * 91 + 7); R(); return `M${(R() * w).toFixed(0)} ${(R() * 190).toFixed(0)}l-4 13`; }).join(''), '#e9f4f0', 1.6, 0.7);
  return [
    { id: '37-open', at: 36001, title: 'Tamarisk Coast', opening: true, page: [
      { cap: 'It had been a very fine ship. It was still a very fine ship, but it was a good way up the beach, and somebody had put geraniums in the gun ports. There was a squeezebox going. There were about forty people in deckchairs, and most of them were snoring.', draw: () => wide(cove(W, H, 3), at(214, 162, 0.92, whale(1)), [[36, 0], [70, 1], [104, 2], [306, 3], [338, 0]].map(([x, i]) => at(x, 194, 0.9, l('M-14 0L8 -22M-6 0L-16 -30M-16 -30L10 -8', COAT[i][0], 4) + f('M-14 -14Q-12 -22 0 -18L10 -10L6 -4Z', COAT[(i + 1) % 4][0]) + dot(-13, -25, 5.500, '#cf9b74') + f('M-20 -28Q-13 -36 -6 -27Z', CREAM))).join('')) },
      { half: 1, say: 'Is it a war? Say it\'s a war. Speak up, son.', who: 'Concha, first mate, 81', draw: () => half(cove(h2, H, 4), face(CONCHA, 8, 32, 156)) },
      { half: 1, say: 'It is a war, yes. I\'m sorry.', who: 'Bram', draw: () => half(cove(h2, H, 5), bust(11, 'think', 8, 30, 156)) },
      { cap: 'They woke each other up. They were laughing, and one of them was crying. Somebody had gone to look for their teeth. They\'d all got cutlasses, and they knew exactly where they were, in the umbrella stand.', draw: () => wide(cove(W, H, 6), [34, 82, 130, 180, 230, 280, 328].map((x, i) => old(x, 192, 1.55, i, { arm: [14, -46], hold: i === 3 ? stick : f('M-2 6L0 -30Q8 -26 5 6Z', '#cfd6d6') + l('M-5 6h12', BRASS[0], 3.4) })).join('')) }] },
    { id: '37-shots', at: 36200, title: 'Good shots', page: [
      { half: 1, cap: 'They couldn\'t run, so they didn\'t. They sat down. They\'d brought cushions. And then they shot the hat off every sergeant that he had, one after another, from the left.', draw: () => half(cove(h2, H, 11), [28, 70, 112, 150].map((x, i) => man(x, 192, 1.35, { skin: '#d9a882', c: ['#4a5f7a', '#33455c'], arm: [10, -44], arm2: [-10, -44] }) + at(x + (i % 2 ? 9 : -7), 78 - i * 7, 1.2, f('M-10 0Q0 -16 10 0Z', '#8f9599') + dot(3, -4, 2.2, INK), ` rotate(${i * 34 - 50})`)).join('')) },
      { cap: 'It rained, like somebody turning over a bucket. Then it was sunny again. It did that about four times an hour. They all put their umbrellas up at once, and it was just like a door shutting. You couldn\'t get at them.', draw: () => wide(cove(W, H, 12, ['#5a7f8e', '#7fa3a5', '#c6cdb5']), rain(W), [40, 96, 152, 208, 264, 320].map((x, i) => old(x, 206, 1.25, i, { sit: 1 }) + at(x + 4, 146, 1.25, l('M0 -6V34', INK, 2.4) + f('M-29 0Q-26 -30 0 -32Q26 -30 29 0Q22 -6 15 0Q7 -6 0 0Q-7 -6 -15 0Q-22 -6 -29 0Z', COAT[i % 4][0]) + f('M0 -32Q26 -30 29 0Q22 -6 15 0Q14 -20 0 -32Z', COAT[i % 4][1]))).join('')) },
      { half: 1, say: 'Fire! Port side! Biscuits!', who: 'The parrot', draw: () => half(cove(h2, H, 13), parrot(80, 124, 3), l('M-4 166H176', HULL[1], 9)) },
      { half: 1, say: 'He\'s eighty-four. He does all the orders. We can\'t remember them, and he can\'t see who he\'s giving them to.', who: 'King Ruy', draw: () => half(cove(h2, H, 14), face(RUY, 8, 32, 156)) }] },
    { id: '37-worst', at: 36400, title: 'The worst part', page: [
      { half: 1, say: 'You\'ll stay for lunch. It\'s soup. It\'s got to be soup.', who: 'King Ruy', draw: () => half(cabin(h2), face(RUY, 8, 32, 156)) },
      { cap: 'They\'d gone looking for treasure once, all of them, when they were young. They\'d sailed for forty years. They\'d sunk things, and they\'d been sunk. He passed round a tin of pictures. There was a good deal of hair in them.', draw: () => wide(cabin(W), [[70, -7, 0], [150, 4, 1], [232, -3, 2], [306, 8, 3]].map(([x, r, i]) => at(x, 108, 1, box(-34, -44, 68, 84, CREAM) + box(-29, -39, 58, 62, SKY[1]) + f('M-29 12Q0 6 29 12V23H-29Z', SEA[1]) + at(0, 24, 1.05, man(0, 0, 1, { skin: ['#cf9b74', '#a5704c', '#e0b08c', '#7a4c34'][i], c: COAT[i], hair: ['#2a2425', '#a0532f', '#2a2425', '#8a6a3c'][i], beard: i === 1 ? null : ['#2a2425', 0, '#2a2425', '#8a6a3c'][i], arm: [14, -44], hold: f('M-1 4L0 -22Q6 -18 4 4Z', '#e8ecec') })) + l('M-20 32h40', '#a99c7c', 1.6), ` rotate(${r})`)).join('')) },
      { half: 1, say: 'What was the worst part?', who: 'Bram', draw: () => half(cabin(h2), bust(11, 'idle', 8, 30, 156)) },
      { half: 1, say: 'Stopping.', who: 'King Ruy', draw: () => half(cabin(h2), face({ ...RUY, eyes: 'tired' }, 8, 32, 156, 1)) }] },
    { id: '37-map', at: 36600, title: 'The map', page: [
      { half: 1, say: 'We never found it, mind you. We\'ve still got the map.', who: 'Concha', draw: () => half(cabin(h2), face(CONCHA, 8, 32, 156, 1)) },
      { cap: 'It was in the soup tureen, for safety. They\'d been given it by a dying man, in a bar, and he\'d been a very good judge of a bar. There was a coast on it that none of them knew. There was a path, and at the end of it there was an X. It was on the top of a little house.', draw: () => wide(box(0, 0, W, H, HULL[0]), l('M0 40H360M0 92H360M0 148H360', HULL[1], 2.4), map37(180, 102, 2.05, -3), at(42, 170, 1.1, f('M-24 -10Q-24 14 0 16Q24 14 24 -10Z', CREAM) + `<ellipse cx="0" cy="-10" rx="24" ry="6" fill="#cfc3a4"/><ellipse cx="0" cy="-10" rx="19" ry="4" fill="#c9803a"/>`)) },
      { half: 1, say: 'We\'ve dug up nine islands. We never thought that it\'d be on a roof. You don\'t dig up a roof.', who: 'King Ruy', draw: () => half(cabin(h2), face(RUY, 8, 32, 156)) },
      { half: 1, cap: 'Bram turned it round. He turned it the other way. There was a well, and there was a leaning tree, and there was a bit where the wall had come down and nobody had ever seen to it.', draw: () => half(box(0, 0, h2, H, '#e3cd98'), l('M-4 176Q40 160 70 172T176 150', '#7a3a2c', 4), at(92, 142, 2.3, f('M-22 0V-18H22V0Z', '#b58c50') + f('M-28 -16L0 -42L28 -16L22 -12L0 -32L-22 -12Z', '#5a3f28') + box(-5, -13, 10, 13, '#5a3f28')), l('M78 52l26 26M104 52l-26 26', '#b23a2e', 8), at(30, 140, 1.3, l('M-9 0V-9H9V0M-9 -9V-22M9 -9V-22M-12 -22L0 -31L12 -22', '#7a5a38', 2.6)), at(150, 128, 1.3, l('M0 0Q6 -14 -6 -30', '#7a5a38', 3.6) + dot(-10, -34, 11, '#a88a50')), l('M124 152h16M146 153h6M158 149h12', '#7a5a38', 5)) },
      { half: 1, say: 'That\'s my wall.', who: 'Bram', draw: () => half(cabin(h2), bust(11, 'wow', 8, 30, 156)) }] },
    { id: '37-found', at: 36800, title: 'What it was', page: [
      { cap: 'Nobody said anything. The squeezebox had stopped, with a sort of a wheeze. They were all looking at him. They\'d got their spoons in the air.', draw: () => wide(cabin(W), box(-4, 158, 368, 46, HULL[0]), l('M-4 160H364', BRASS[1], 3), [30, 78, 126, 234, 282, 330].map((x, i) => old(x, 162, 1.5, i, { sit: 1, legs: 'none', arm: [14, -34], hold: l('M0 4V-12', '#cfd6d6', 2.4) + `<ellipse cx="0" cy="-15" rx="3.500" ry="5" fill="#cfd6d6"/>` })).join(''), king(180, 162, 1.6)) },
      { half: 1, say: 'Was it gold?', who: 'Pip, the gunner, 88', draw: () => half(cabin(h2), face(PIP, 8, 32, 156)) },
      { half: 1, cap: 'He thought of saying yes. They\'d have liked it. Instead he got it out of his coat, and put it down among the bowls. It was a bit of paper with a black seal on it.', draw: () => half(box(0, 0, h2, H, HULL[0]), l('M0 50H172M0 120H172', HULL[1], 2.4), at(86, 100, 1.5, f('M-40 -24H40V24H-40Z', '#efe3c4') + f('M-40 -24L0 8L40 -24Z', '#d9c99f') + l('M-40 24L-8 1M40 24L8 1', '#b9a67a', 1.6) + dot(0, 5, 11, INK) + dot(-3, 2, 3, '#3a3f4a')), [[24, 30], [150, 36], [22, 176], [152, 172]].map(([x, y]) => `<ellipse cx="${x}" cy="${y}" rx="24" ry="14" fill="${CREAM}"/><ellipse cx="${x}" cy="${y}" rx="18" ry="10" fill="#c9803a"/>`).join('')) },
      { half: 1, say: 'Forty years. And it was that?', who: 'King Ruy', draw: () => half(cabin(h2), face({ ...RUY, eyes: 'wide' }, 8, 32, 156, 1)) },
      { half: 1, say: 'I only wanted to stop the rain coming in.', who: 'Bram', draw: () => half(cabin(h2), bust(11, 'idle', 8, 30, 156)) },
      { half: 1, cap: 'There was a pause. Then Pip made a noise like a kettle. It went round the table. They laughed till they had to be thumped. Two of them had to go and lie down.', draw: () => half(cabin(h2), [34, 86, 138].map((x, i) => old(x + 0, 186, 1.9, i, { shut: 1, arm: i === 1 ? [20, -24] : [-14, -20] })).join('')) }] },
    { id: '37-tide', at: 37000, title: 'The tide', page: [
      { cap: 'He beat them at the end of the week. It took all day, with a stop at four. Nobody was sorry. They said that it was the best one since the Straits, and they went on about it until it was dark, and they\'d got it all wrong already.', draw: () => wide(cove(W, H, 51, ['#3b4a78', '#b5697a', '#f2b27a']), at(270, 160, 0.72, whale(1, true)), at(120, 190, 1.2, l('M-20 0L18 -8M-18 -8L20 0', HULL[2], 6) + f('M0 -3Q-15 -7 -11 -24Q-4 -34 2 -48Q12 -34 14 -20Q14 -6 0 -3Z', '#e5703a') + f('M1 -4Q-7 -8 -5 -18Q0 -26 3 -34Q10 -20 1 -4Z', '#ffd98c')), old(40, 194, 1.5, 0, { sit: 1 }), old(76, 198, 1.5, 1, { sit: 1, arm: [16, -44] }), king(172, 196, 1.4), old(208, 198, 1.5, 3, { sit: 1, flip: 1 })) },
      { half: 1, say: 'It stopped being about the treasure, you know. It was about nineteen years in. Nobody liked to say.', who: 'Concha', draw: () => half(cove(h2, H, 52, ['#3b4a78', '#b5697a', '#f2b27a']), face(CONCHA, 8, 32, 156)) },
      { half: 1, say: 'Who drew the map?', who: 'Bram', draw: () => half(cove(h2, H, 53, ['#3b4a78', '#b5697a', '#f2b27a']), bust(11, 'think', 8, 30, 156)) },
      { half: 1, say: 'That\'s the thing. The fellow in the bar said that his family had the job of putting it there. And it troubled them. They\'d been paid to hide it, and they went and drew a map. You wouldn\'t draw a map, would you? Not unless you were hoping.', who: 'King Ruy', draw: () => half(cove(h2, H, 54, ['#3b4a78', '#b5697a', '#f2b27a']), face(RUY, 8, 32, 156, 1)) },
      { half: 1, cap: 'There was a big tide that night. In the morning, the ship had moved. It was only about a foot. They\'d all come out to look at it, in their nightshirts, and nobody was saying a word, and every one of them had got their eyes shining.', draw: () => half(cove(h2, H, 55, ['#7fa9c9', '#f0c4a8', '#fbe6b8']), at(104, 158, 0.72, whale(1)), [18, 44, 70].map((x, i) => old(x, 194, 1.1, i + 2, { c: [CREAM, '#cfc3a4'], dress: 1 })).join('')) },
      { move: 1, say: 'It was on the back of the map. The black bishop comes up and looks the queen in the eye. Bang, on the nose, and there\'s nothing behind him but nerve. I like that bishop. He\'s one of ours.', who: 'King Ruy', draw: () => wide(cabin(W), face(RUY, 6, 26, 142), sheet(262, 104, 170, 112, [], { r: 4, c: ['#e3cd98', '#a88a50'] }), at(262, 104, 1, serif('18... Bg5', 0, -2, 36, INK, ' font-weight="700"') + l('M-60 34Q-40 22 -20 34T20 32', '#7a3a2c', 2.4) + l('M34 24l14 14M48 24l-14 14', '#b23a2e', 4.4), ' rotate(4)')) }] },
  ];
};

const WORLDS = lights('pensioners', [['#d9bb82', '#94754a'], ['#4f4f63', '#2c2d40']], [
  ['cove', false, [80, 46, 18, '#fff3c4'], ['#4fa9c4', '#94d1d3', '#eee7c2'], ['#4d8f86', '#366f6c'], ['#dcc48c', '#a7a567', '#5f8a54', '#355e43']],
  ['shower', false, [300, 40, 11, '#dfe9e2'], ['#4b6d7e', '#7c9c9f', '#bcc8b4'], ['#3f6e70', '#2d5559'], ['#b3a57b', '#7f8d62', '#4a7050', '#2a4a3a']],
  ['clear', false, [196, 40, 20, '#fff8d8'], ['#3b9cc0', '#7fcfd8', '#d9f0d6'], ['#45998f', '#317a77'], ['#e6cf96', '#93b066', '#4f8f56', '#2c6246']],
  ['squeezebox', false, [120, 114, 27, '#ffcf8a'], ['#3f4a7c', '#b8657c', '#f4b074'], ['#5a5470', '#433e5a'], ['#a98a68', '#74704f', '#48593f', '#2a3b33']],
  ['tide', true, [250, 48, 17, '#fbf3d8'], ['#10203c', '#1e4460', '#3f7f8a'], ['#1c4050', '#14303f'], ['#5a6a62', '#3f584e', '#294238', '#172c29']],
]);
const palmp = `<path d="M-3 0Q2 -26 -2 -46L2 -47Q8 -26 5 0Z" fill="#a06a45"/><path d="M1 0Q6 -26 1 -47H2Q8 -26 5 0Z" fill="#754a32"/><path d="M0 -47Q-14 -60 -27 -46Q-18 -48 -14 -42Q-8 -48 0 -47ZM0 -47Q14 -62 28 -48Q19 -49 15 -43Q8 -49 0 -47Z" fill="#3e7446"/><path d="M0 -47Q-10 -66 -22 -62Q-12 -58 0 -47ZM0 -47Q6 -66 20 -64Q10 -58 0 -47ZM0 -47Q-16 -46 -20 -30Q-10 -38 0 -47ZM0 -47Q14 -44 18 -30Q10 -40 0 -47Z" fill="#5f9a55"/>`;
const deckc = `<path d="M-14 1L8 -23M-5 1L-15 -29M8 -7L12 1" stroke="#a06a45" stroke-width="2.600" stroke-linecap="round"/><path d="M-15 -29Q-6 -18 -1 -11Q5 -8 9 -9L8 -5Q-2 -5 -8 -14Z" fill="#f3ead2"/><path d="M-12 -24Q-6 -16 -2 -11L-6 -11Q-10 -17 -12 -24Z" fill="#a8453a"/>`;
const chestp = `<path d="M-15 0V-13H15V0Z" fill="#754a32"/><path d="M-15 -13Q-14 -23 0 -23Q14 -23 15 -13Z" fill="#a06a45"/><path d="M6 0V-22Q14 -21 15 -13V0Z" fill="#4c2f24" opacity=".5"/><path d="M-15 -13H15M-9 0V-21M9 0V-21" stroke="#e2b652" stroke-width="2"/><path d="M-3 -15H3V-8H-3Z" fill="#e2b652"/>`;
const cannp = `<circle cx="-7" cy="-5" r="6" fill="#4c2f24"/><path d="M-15 -8L14 -20L17 -12L-11 0Z" fill="#3b4048"/><path d="M14 -21L18 -11" stroke="#262a30" stroke-width="3"/><circle cx="17" cy="-17" r="3" fill="#d77fb0"/><circle cx="20" cy="-21" r="3" fill="#e2b652"/><path d="M15 -19Q16 -25 21 -27" stroke="#5f9a55" stroke-width="2" fill="none"/>`;
const crabp = `<path d="M-10 -3L-16 1M-8 -1L-12 3M10 -3L16 1M8 -1L12 3" stroke="#a8453a" stroke-width="1.800"/><path d="M-10 -6Q0 -14 10 -6Q8 1 0 1Q-8 1 -10 -6Z" fill="#c9604a"/><path d="M-9 -8L-14 -15M9 -8L14 -15" stroke="#a8453a" stroke-width="2.200"/><circle cx="-15" cy="-16" r="3.300" fill="#c9604a"/><circle cx="15" cy="-16" r="3.300" fill="#c9604a"/><circle cx="-3" cy="-11" r="1.300" fill="#1a1c22"/><circle cx="3" cy="-11" r="1.300" fill="#1a1c22"/>`;
const bushp = `<path d="M-16 0Q-22 -14 -10 -18Q-4 -30 6 -21Q20 -18 16 0Z" fill="#3e7446"/><path d="M4 -23Q20 -18 16 0H6Q12 -12 4 -23Z" fill="#285337"/><circle cx="-7" cy="-11" r="2.600" fill="#d9653b"/><circle cx="3" cy="-16" r="2.600" fill="#d9653b"/><circle cx="8" cy="-7" r="2.600" fill="#e2b652"/>`;
const PROPS = [[prop(15, bushp, 1), 21, 28, 9], [prop(17, palmp, 1), 32, 64, 9], [prop(14, deckc), 17, 30, 5], [prop(14, chestp), 17, 25, 3], [prop(16, cannp), 20, 28, 3], [prop(14, crabp), 16, 19, 4]];
const HORIZON = 'M-10 230V148H40Q50 132 74 134Q96 122 112 136Q126 138 130 148H280Q288 128 314 124Q340 112 362 126Q392 122 410 132V240H-10Z';
const beyond = (a, b) => `<path d="M-10 148H410V204H-10Z" fill="#2a7f86" opacity=".55"/><path d="M12 156q9 -4 18 0t18 0M150 154q9 -4 18 0t18 0M206 162q9 -4 18 0t18 0M340 158q9 -4 18 0t18 0" stroke="#dff0ea" stroke-width="1.500" fill="none" opacity=".6"/><path d="M186 148Q198 153 218 146L214 152H192Z" fill="${b}"/><path d="M200 147V128M200 129Q212 134 210 144H201ZM199 131Q190 138 191 144H199Z" fill="${b}" stroke="${b}" stroke-width="1.300"/><path d="M322 126Q325 108 320 100M320 100q-12 -6 -17 4M320 100q12 -8 18 2M320 100q-3 -10 -12 -9M320 100q6 -9 13 -6M82 135Q86 118 82 110M82 110q-10 -5 -14 4M82 110q10 -7 15 2M82 110q-3 -8 -10 -7" stroke="${b}" stroke-width="2.600" fill="none"/>`;
const PLACES = places(`
Up the Beach | She's a very fine ship.
Geraniums | It's gun port six. They're loaded, mind.
Forty Deckchairs | One of them's awake. He's on guard.
Is It a War? | Say it's a war.
The Umbrella Stand | It's cutlasses, mostly.
Whose Teeth? | They've been passed round. Nobody will own up.
Cushion Battery | They fire sitting down.
Hat | It's got a hole in it. The sergeant's fine.
A Bucket, Turned Over | It's stopped.
Umbrellas | Don't poke.
Sun Again | You've got nine minutes.
Fire! Port Side! | He's telling a tree.
Parrot's Oculist | He came by sea. He was paid in biscuits.
Soup | It's got to be soup.
Nap Rock | It's just the shape for it.
A Tin of Pictures | That's him. He's the one with the hair.
The Straits | It's a puddle. They're showing somebody how it went.
Forty Years at Sea | He still can't sleep unless it moves.
Hammock, Swinging | There's a boy they pay to push.
Stopping | It was that.
In a Bar | He was a good judge of a bar.
Soup Tureen | It's the last place you'd look. They'd looked everywhere else first.
Isle the Third | There's a hole in it.
Isle the Fifth | There's a hole in it, and somebody's hat.
Isle the Ninth | They'd rather given up on the digging by now. They had a picnic.
X | It's a starfish.
You Don't Dig Up a Roof | He's still cross about it.
The Bit of Wall | Nobody ever saw to it.
A Leaning Tree | He used to fall out of that.
Spoons in the Air | It's going cold.
Was It Gold? | He's eighty-eight. He's been wondering.
Forty Years, for That | Mind the table. They're banging on it.
A Noise Like a Kettle | Give him a thump.
A Lie Down | It'll pass. It's only laughing.
Crab | He goes sideways at things. He gets there.
Stop at Four | It's in the rules of war. They wrote it in.
Best Since | It gets better every time they tell it.
Nineteen Years In | Nobody liked to say.
Paid to Hide It | And they went and drew a map.
Hoping | You wouldn't, would you? Not unless.
Tamarisk | It's a tree. It likes salt, and being left alone.
Low Water | You can see where she came in. It's a very long line.
High Water, Nearly | It's higher than yesterday.
About a Foot | She moved. She did. Look at the mark.
In Their Nightshirts | It's the whole crew. It's five in the morning.
Tar Barrel | It's fresh. Now, what do they want with that?
New Rope | He says it's for the washing.
Star Lesson | She's teaching the parrot. He can only see the big ones.
All Hands | It takes a while. There are some bad knees.
The Beached Whale | They've taken the geraniums out of gun port six.`);

const pir = (skin, c, c2, hat) => f('M-18 -26L-13 -74Q0 -83 13 -74L20 -26Q0 -18 -18 -26Z', c[0]) + f('M4 -80Q11 -78 13 -74L20 -26Q13 -22 8 -22Z', c[1]) + f('M-5 -77H6L8 -23Q0 -21 -5 -23Z', CREAM) + l('M-4 -66h9M-4 -56h9M-4 -46h10', c2[0], 2.4) + l('M-16 -40Q0 -34 19 -41', BRASS[1], 4) + dot(2, -90, 11, skin) + f('M-6 -90Q-7 -70 4 -66Q14 -72 13 -90Q8 -84 2 -85Q-3 -84 -6 -90Z', '#e8e4da') + dot(6, -93, 1.6, INK) + l('M-2 -95L13 -91', INK, 1.5) + dot(-1, -93, 3, INK) + hat + l('M-10 -66L-26 -46L-30 -2', c[1], 0) + l('M-12 -66L-24 -44', c[1], 7) + l('M-25 -46V0M-25 -46q-1 -8 -8 -6', HULL[0], 3.4) + l('M12 -66L30 -64', c[0], 7) + dot(32, -64, 4, skin);
const WAR = {
  army: {
    foot: { gait: 'march', body: pir('#cf9b74', COAT[0], COAT[1], f('M-18 -98Q2 -106 23 -98Q17 -115 2 -115Q-12 -115 -18 -98Z', INK) + l('M-15 -99Q2 -106 20 -99', BRASS[0], 1.8)) + f('M31 -60L37 -108Q48 -100 37 -60Z', '#cfd6d6') + l('M27 -62H41', BRASS[0], 4), legs: [[-6, -28, 28, 9, '#3b3a42'], [8, -28, 28, 9, '#29282f']] },
    second: { gait: 'march', body: pir('#a5704c', COAT[1], COAT[0], f('M-10 -96Q-9 -108 3 -108Q14 -107 14 -96Q2 -102 -10 -96ZM-9 -99l-10 5l8 4Z', COAT[2][0])) + l('M32 -58V-104', INK, 2.6) + f('M2 -106Q6 -136 32 -138Q58 -136 62 -106Q54 -112 47 -106Q40 -112 32 -106Q24 -112 17 -106Q10 -112 2 -106Z', COAT[3][0]) + f('M32 -138Q58 -136 62 -106Q54 -112 47 -106Q46 -126 32 -138Z', COAT[3][1]), legs: [[-6, -28, 28, 9, '#4a4436'], [8, -28, 28, 9, '#353025']] },
    flag: (s) => l('M0 0V-150', HULL[2], 3.4) + f(`M0 -150Q24 ${-157 - s * 4} 56 ${-149 + s * 3}V${-101 + s * 3}Q24 ${-109 - s * 3} 0 -102Z`, INK) + at(28, -127 - s, 1, `<ellipse cx="0" cy="-3" rx="13" ry="11.500" fill="${CREAM}"/>` + box(-6.5, 5, 13, 8, CREAM) + dot(-5, -3, 3.4, INK) + dot(5, -3, 3.4, INK) + l('M-3 6v6M0 6v6M3 6v6', INK, 1.2) + `<circle cx="-5" cy="-3" r="5.500" fill="none" stroke="${BRASS[0]}" stroke-width="1.700"/><circle cx="5" cy="-3" r="5.500" fill="none" stroke="${BRASS[0]}" stroke-width="1.700"/>`), dust: '#d9b97d' },
  stone: ({ pawn, ring, ball, box, cut, drum, M, V, pole }) => [pawn(), cut([[-0.3, 0], [0.3, 0], [0.22, 0.11], [0, 0.06], [-0.22, 0.11]], 0.2, M(0.06, 1.16, 0, 0, Math.PI / 2, 0), 2), cut([[-0.3, 0], [0.3, 0], [0.22, 0.11], [0, 0.06], [-0.22, 0.11]], 0.03, M(0.14, 1.155, 0, 0, Math.PI / 2, 0, 1.04, 1.1, 1), 1), ball(0.13, -0.02, 1.2, 0, 2), box(0.1, 0.17, 0.2, M(0.14, 0.86, 0, 0, 0, 0.12), 0), drum(0.05, 0.05, 0.025, M(0.17, 1.04, 0.075, 0, 0, Math.PI / 2), 2), ring(0.19, 0.03, M(0, 0.48, 0, Math.PI / 2, 0, 0), 1), box(0.03, 0.09, 0.1, M(0.2, 0.48, 0), 1), pole(V(0.2, 0.02, -0.3), V(0.17, 0.72, -0.26), 0.022, 0.026), ring(0.06, 0.02, M(0.17, 0.74, -0.2, 0, Math.PI / 2, 0), 2), cut([[0, 0], [0.05, 0], [0.14, 0.34], [0.12, 0.62], [0.03, 0.34]], 0.024, M(0.16, 0.6, 0.3, 0, -0.5, -0.3), 1), box(0.13, 0.025, 0.09, M(0.18, 0.6, 0.31, 0, -0.5, -0.3), 1), drum(0.035, 0.02, 0.16, M(0.16, 0.36, 0.16, 0, 0, 1.2), 3)],
  mat: [[0.062, 0.044, 0.04], [0.25, 0.185, 0.16], [1, 0.73, 0.3], [0.06, 0.075, 0.08], 0.5], best: 'rpb',
  lines: ['They\'ve asked us to come a bit closer, sir. They\'d like to see us.', 'They\'re old, sir. They\'re very old, and they\'re VERY good.', 'That\'s my hat. That\'s my other hat.', 'We tried charging. They tripped us up with their sticks.', 'It\'s raining. It isn\'t. It is.', 'There\'s a man of ninety on the left flank, and he hasn\'t missed since Tuesday.', 'We\'ve been ordered to fire by a parrot. We did it. It just sort of happened.', 'They stopped at four o\'clock, and they sent us over some cake.', 'Harris has been taken prisoner. He\'s reading to one of them.', 'You can\'t surprise them, sir. They get up at five.', 'They\'re singing. It\'s got ninety verses, and I wouldn\'t tell my mother one of them.', 'We crept up on one while he was asleep. He wasn\'t.', 'Venn helped an old lady over the wall. It was our wall.', 'They keep on telling us how they\'d have done it.', 'She knocked me down, and then she asked if I was eating properly.', 'They want to do the middle bit again.', 'The powder\'s wet. Theirs is in a biscuit tin.', 'It\'s only a ship, sir. It\'s got a lot of windows. Every one of them has got a gun in it, and a flower.', 'It\'s the captain\'s own watch. They\'ve got their good coats on.', 'He\'s on the deck. He\'s taken his glasses off. He says to make it fair.'],
};
const AIR = { n: 90, tones: ['#eaf6f2', '#c7e3e0'], born(p, w, h, first, rnd) { p.w = w; p.h = h; p.x = rnd(-0.05, 1.05) * w; p.y = rnd(0, 1) * h; p.v = rnd(430, 620); p.len = rnd(12, 20); p.spark = Math.random(); p.sx = rnd(0, 1) * w; p.sy = rnd(0.5, 0.98) * h; }, move(p, dt, wind, u) { p.on = (performance.now() / 1000) % 15 < 5.2; if (p.y > p.h) { if (!p.on) return; p.y = -20 * u; p.x = Math.random() * p.w; } p.y += p.v * u * dt; p.x -= p.v * 0.18 * u * dt; }, draw(g, p, u) { if (p.y < p.h) { g.globalAlpha = 0.42 * p.z; g.lineWidth = 1.2 * u; g.beginPath(); g.moveTo(p.x, p.y); g.lineTo(p.x + p.len * 0.18 * u, p.y - p.len * u); g.stroke(); } else if (!p.on && p.spark < 0.4) { const a = Math.sin(performance.now() / 420 + p.spark * 50); if (a > 0.3) { g.globalAlpha = (a - 0.3) * 0.9; const r = 4 * u * p.z; g.lineWidth = u; g.beginPath(); g.moveTo(p.sx - r, p.sy); g.lineTo(p.sx + r, p.sy); g.moveTo(p.sx, p.sy - r); g.lineTo(p.sx, p.sy + r); g.stroke(); } } } }; // a bucket, turned over; and then the sun on all of it; and then a bucket
const call = (tone, k) => { tone({ freq: 340, dur: 1.9, noise: true, gain: 0.02, slide: 0.45 }); [[0, 294], [0.24, 370], [0.48, 440], [0.96, 370], [1.2, 330], [1.44, 294]].forEach(([d, q]) => { tone({ freq: q, dur: 0.3, type: 'sawtooth', gain: 0.008, delay: 0.7 + d }); tone({ freq: q * 1.006, dur: 0.3, type: 'square', gain: 0.004, delay: 0.7 + d }); tone({ freq: 147, dur: 0.16, type: 'sawtooth', gain: 0.006, delay: 0.7 + d }); }); if (k > 0.4) { tone({ freq: 88, dur: 0.8, type: 'sawtooth', gain: 0.014, delay: 2.8, slide: 1.35 }); tone({ freq: 720, dur: 0.7, noise: true, gain: 0.006, delay: 3.7, slide: 0.6 }); } if (k > 0.7) tone({ freq: 340, dur: 1.9, noise: true, gain: 0.018, delay: 4.3, slide: 0.45 }); }; // surf, a squeezebox, somebody snoring, and surf
const LAND = { name: 'Tamarisk Coast', queen: 'King Ruy Salvater, the Pirate Pensioner', worlds: WORLDS, places: PLACES, seat: whale, seatW: 116, home: 'The Beached Whale', kind: 'pensioners', props: PROPS, horizon: HORIZON, beyond, war: WAR, air: AIR, call };

return { LAND, STORY: TAMARISK };
})();

export const LAND38 = (() => {
// The thirty-eighth land: Sirocco Gate, a wall across a pass with a whole kingdom inside it. Queen Nadira, a gate that isn't there, and the two people who built it.

const DUNE = ['#f0c987', '#dba45f', '#b87a43', '#86532f'], GREEN = ['#8aa07a', '#5d7a68', '#3d5a58', '#263f45'], BRICK = ['#d8a878', '#b57f56', '#8a5c40', '#5a3b2d'], INDIGO = ['#3f4f86', '#2b3761'], SAFF = ['#e3a13c', '#ad6f24'], CHALK = '#f3e8d0', INK = '#1d1a20', DRY = ['#e8a765', '#f2c784', '#f8e2ae'], WET = ['#4c6272', '#6f8690', '#9db0ae'];
const NADIRA = { skin: 3, hair: 'updo', tint: 'black', brow: 'hard', head: ['circlet', SAFF, INDIGO], chest: ['robe', INDIGO, SAFF] };
const WARDEN = { skin: 4, hair: 'short', tint: 'grey', old: 1, beard: 'short', head: ['hood', BRICK, INDIGO], chest: ['tabard', INDIGO, SAFF] };
const SAMI = { skin: 3, hair: 'curly', tint: 'black', young: 1, eyes: 'wide', soft: 1, chest: ['tunic', SAFF, INDIGO] };

const bricks = (x, y, w, h, seed = 1, c = BRICK, n = 1) => { let o = box(x, y, w, h, c[1]); const R = rng(seed + 9); R(); const rows = Math.max(1, Math.round(h / 12)); for (let r = 0; r < rows; r++) for (let i = 0; i < w / 26; i++) if (R() < 0.42 * n) { const bx = x + i * 26 + (r % 2 ? 0 : 12), bw = Math.min(23, x + w - bx); if (bw > 4) o += box(bx, y + r * (h / rows) + 1, bw, h / rows - 2, R() > 0.5 ? c[0] : c[2], 0.55); } return o; };
const rainy = (x, w, h, n, seed = 5) => { const R = rng(seed); R(); return l(Array.from({ length: n }, () => `M${(x + R() * w).toFixed(0)} ${(R() * h).toFixed(0)}l-3 11`).join(''), '#dbe8e8', 1.3, 0.6); };
/** The pass, with the wall end-on in the middle of it: sun and sand on the left, rain and grass on the right. */
const pass = (w, h, m = w / 2, t = 18, seed = 3) => `<svg x="0" y="0" width="${m}" height="${h}">${bands(w, h, DRY, seed)}${dot(m * 0.4, h * 0.26, 14, '#fff3cf')}${f(`M-4 ${h * 0.64}Q${m * 0.3} ${h * 0.5} ${m * 0.7} ${h * 0.62}T${w} ${h * 0.6}V${h + 4}H-4Z`, DUNE[1])}${f(`M-4 ${h * 0.8}Q${m * 0.4} ${h * 0.68} ${m} ${h * 0.82}T${w} ${h * 0.8}V${h + 4}H-4Z`, DUNE[0])}</svg><svg x="${m}" y="0" width="${w - m}" height="${h}" viewBox="${m} 0 ${w - m} ${h}">${bands(w, h, WET, seed + 1)}${f(`M-4 ${h * 0.62}Q${m * 1.3} ${h * 0.54} ${w + 4} ${h * 0.64}V${h + 4}H-4Z`, GREEN[2])}${f(`M-4 ${h * 0.78}Q${m * 1.5} ${h * 0.72} ${w + 4} ${h * 0.8}V${h + 4}H-4Z`, GREEN[1])}${rainy(m, w - m, h, Math.round((w - m) / 5))}</svg>` + (t ? bricks(m - t, h * 0.1, t * 2, h, seed) + box(m + t * 0.4, h * 0.1, t * 0.6, h, BRICK[3], 0.5) + [-1, -0.2, 0.6].map((q) => box(m + q * t, h * 0.1 - 8, t * 0.4, 9, BRICK[1])).join('') : '');
/** Inside the wall: a corridor nine foot wide and forty miles long. */
const inside = (w, seed = 4, dark) => bricks(0, 0, w, 206, seed, dark ? [BRICK[2], BRICK[3], '#3f2a22'] : [BRICK[1], BRICK[2], BRICK[3]]) + Array.from({ length: Math.ceil(w / 86) }, (_, i) => { const x = i * 86 + 43, dry = i % 2 === seed % 2; return f(`M${x - 5} 34h10v66h-10Z`, dry ? '#fbdf9f' : '#a9c4cc') + f(`M${x - 5} 34l-7 -5v76l7 -5Z`, BRICK[3]) + f(`M${x - 5} 100L${x - 30} 172H${x + 28}L${x + 5} 100Z`, dry ? '#fbdf9f' : '#a9c4cc', dark ? 0.12 : 0.2); }).join('') + box(0, 172, w, 34, BRICK[3]) + box(0, 172, w, 4, SAFF[1]) + box(0, 0, w, 14, BRICK[3]);
const guard = (x, y, s, o = {}) => man(x, y, s, { skin: '#a5704c', c: INDIGO, legs: '#3a3440', hair: null, hat: f('M-12 -26Q-15 -58 0 -61Q15 -58 12 -26L8 -28Q12 -50 0 -51Q-12 -50 -8 -28Z', SAFF[0]) + f('M2 -61Q15 -58 12 -26L8 -28Q11 -46 2 -51Z', SAFF[1]), ...o });
const gate = (x, y, s, w = 30, h = 52, c = CHALK, dash = '5 4') => at(x, y, s, `<path d="M${-w} 0V${-h * 0.6}Q${-w} ${-h} 0 ${-h - 6}Q${w} ${-h} ${w} ${-h * 0.6}V0M0 ${-h - 6}V0" fill="none" stroke="${c}" stroke-width="2.600" stroke-dasharray="${dash}" stroke-linecap="round"/>` + dot(-6, -h * 0.4, 2.4, c) + dot(6, -h * 0.4, 2.4, c));

/** The Wall. It isn't a wall with a palace behind it. k = 0 … 1. */
function wall(k = 1, lit = false) {
  const g = lit ? '#ffdf9a' : '#40302c', W = 34 + k * 68, H = 26 + k * 24; let o = `<ellipse cx="0" cy="1" rx="${W + 8}" ry="7" fill="${INK}" opacity=".22"/>`;
  const tower = (x, w, h, dome) => bricks(x - w, -h, w * 2, h, Math.abs(x) + 3) + box(x + w * 0.3, -h, w * 0.7, h, BRICK[3], 0.32) + box(x - w - 2, -h - 3, w * 2 + 4, 4, BRICK[2]) + (dome ? f(`M${x - w} ${-h - 3}Q${x - w - 3} ${-h - w - 6} ${x} ${-h - w * 1.7 - 5}Q${x + w + 3} ${-h - w - 6} ${x + w} ${-h - 3}Z`, INDIGO[0]) + f(`M${x} ${-h - w * 1.7 - 5}Q${x + w + 3} ${-h - w - 6} ${x + w} ${-h - 3}H${x + w * 0.3}Q${x + w * 0.5} ${-h - w - 4} ${x} ${-h - w * 1.7 - 5}Z`, INDIGO[1]) + l(`M${x} ${-h - w * 1.7 - 5}v-7`, SAFF[0], 2) + dot(x, -h - w * 1.7 - 13, 2, SAFF[0]) : [-1, 0, 1].map((q) => box(x + q * (w - 2.500) - 2.5, -h - 8, 5, 6, BRICK[1])).join('')) + [0.72, 0.4].map((q) => f(`M${x - 2.500} ${-h * q}v-7q2.500 -4 5 0v7Z`, g)).join('');
  o += bricks(-W, -H, W * 2, H, 7) + box(-W, -H, W * 2, 3, BRICK[2]) + Array.from({ length: Math.round(W / 5) }, (_, i) => box(-W + i * 10 + 1, -H - 6, 6, 7, BRICK[1])).join('');
  for (let i = 0; i < Math.round(W / 6.5); i++) { const x = -W + 8 + i * 13; if (Math.abs(x) > 15) o += f(`M${x - 2} ${-H * 0.52}v-8q2 -3 4 0v8Z`, g) + (k > 0.55 ? f(`M${x + 4.500} ${-H * 0.2}v-6q2 -3 4 0v6Z`, g) : ''); }
  if (k > 0.55) { o += [-0.62, -0.3, 0.34, 0.66].map((q, i) => l(`M${q * W} ${-H + 5}v${8 + i}M${q * W + 14} ${-H + 5}v${8 + i}M${q * W} ${-H + 8}q7 4 14 0`, BRICK[3], 1) + box(q * W + 3, -H + 9, 4, 6, [SAFF[0], CHALK, '#a8453a', INDIGO[0]][i]) + box(q * W + 8, -H + 9.500, 4, 5, [CHALK, INDIGO[0], CHALK, SAFF[0]][i])).join(''); }
  if (k > 0.25) o += tower(-W * 0.62, 8 + k * 3, H + 16 + k * 6, k > 0.55) + tower(W * 0.62, 8 + k * 3, H + 16 + k * 6, k > 0.55);
  if (k > 0.8) o += tower(-W - 2, 9, H + 6, 0) + tower(W + 2, 9, H + 6, 0);
  o += tower(0, 14 + k * 5, H + 8 + k * 20, k > 0.25) + gate(0, -1, 0.36 + k * 0.14, 24, 44, CHALK, '6 4');
  if (k > 0.8) o += l(`M-26 ${-H - 1}v-34`, INK, 1.8) + f(`M-26 ${-H - 35}q-14 -5 -28 1v19q14 -6 28 0Z`, INDIGO[0]) + at(-40, -H - 18, 0.3, gate(0, 0, 1, 24, 40, SAFF[0], 'none'));
  o += f(`M${-W - 8} 4Q${-W * 0.7} -13 ${-W * 0.34} 3Z`, DUNE[0]) + f(`M${-W * 0.6} 4Q${-W * 0.36} -8 -14 4Z`, DUNE[1]) + scatter(W * 0.3, -2, W * 0.75, 5, Math.round(5 + k * 9), 4, () => l('M-2 2l-2 -7M0 2v-9M2 2l2 -7', GREEN[1], 1.5), { turn: 8 });
  return at(0, 0, 0.98, o);
}

const SIROCCO = (panel) => {
  const W = 360, H = 200, h2 = 172, wide = (...p) => panel(W, ...p), half = (...p) => panel(h2, ...p);
  const plan = (x, y, r = 0) => at(x, y, 1, box(-58, -40, 116, 80, INDIGO[0]) + box(-54, -36, 108, 72, INDIGO[1]) + l('M-44 6H44M-44 -6H44M-44 -6v12M44 -6v12M-20 -6v12M4 -6v12M26 -6v12', CHALK, 1.5) + l('M-40 -24h30M-40 24h18M14 22h28', CHALK, 1.3, 0.7), r ? ` rotate(${r})` : '');
  return [
    { id: '38-open', at: 37001, title: 'Sirocco Gate', opening: true, page: [
      { cap: 'There was a wall across the pass. It went up one side of the hill and it came down the other. On this side there was sand, and it was very hot. On that side, it was raining. You could see it going on over the top, like something happening to the neighbours.', draw: () => wide(pass(W, H, 214, 24, 3), king(82, 186, 1.8), box(116, 184, 24, 3, DUNE[2], 0.5)) },
      { half: 1, say: 'You\'ll want the gate. It\'s along there. It isn\'t there any more.', who: 'The warden, through a slit', draw: () => half(bricks(0, 0, h2, H, 5), box(18, 18, 136, 160, INK), face(WARDEN, 8, 32, 156), bricks(0, 0, 26, H, 6), bricks(146, 0, 26, H, 8), bricks(0, 184, h2, 20, 9)) },
      { half: 1, say: 'Then how do you get in?', who: 'Bram', draw: () => half(bands(h2, H, DRY, 6), f('M-4 140Q60 110 176 146V204H-4Z', DUNE[0]), bust(11, 'think', 8, 30, 156)) },
      { half: 1, say: 'You\'re born.', who: 'The warden', draw: () => half(bricks(0, 0, h2, H, 7), box(46, 58, 80, 34, INK), at(0, 0, 1, `<svg x="46" y="58" width="80" height="34" viewBox="46 58 80 34">${face(WARDEN, 8, -21, 156)}</svg>`), l('M42 96H130', BRICK[3], 5)) }] },
    { id: '38-inside', at: 37200, title: 'In the wall', page: [
      { cap: 'They all lived in it. It was nine foot across, and it was forty miles long. If you wanted to get past anybody, then you\'d both got to breathe in. There were bedrooms, and there were schools, and a man who\'d been trying to turn a ladder round since the spring.', draw: () => wide(bricks(0, 0, W, H, 11, BRICK, 0.5), [[14, 22, 100], [128, 22, 104], [246, 22, 100], [14, 112, 132], [160, 112, 186]].map(([x, y, w], i) => box(x, y, w, 72, [BRICK[3], '#4a3a4a', BRICK[3], '#4a3a4a', BRICK[3]][i]) + glow(x + w / 2, y + 36, 30, '#ffdf9a', 0.22) + box(x, y + 68, w, 5, SAFF[1])).join(''), at(64, 90, 1, box(-34, -16, 68, 12, INDIGO[0]) + box(-34, -20, 16, 8, CHALK) + dot(-24, -23, 6, '#a5704c') + l('M-34 0V-18M34 0V-12', INK, 3)), [152, 176, 200].map((x, i) => guard(x, 90, 0.86, { c: [SAFF, INDIGO, ['#a8453a', '#7b2d2a']][i], hat: null, hair: INK })).join(''), at(296, 90, 1, guard(-22, 0, 1) + guard(20, 0, 1, { flip: 1 })), at(74, 180, 1, guard(-10, 0, 0.95, { arm: [14, -40] }) + l('M-54 -18L46 -58M-50 -10L50 -50M-44 -22l4 8M-28 -28l4 8M-12 -35l4 8M4 -41l4 8M20 -47l4 8M36 -54l4 8', DUNE[0], 2.4)), [184, 214, 244, 274, 304, 332].map((x, i) => at(x, 180, 0.9, box(-10, -14, 20, 14, BRICK[1]) + guard(0, -4, 0.8, { sit: 0, legs: 'none', hat: null, hair: INK, c: [INDIGO, SAFF][i % 2] }))).join('')) },
      { half: 1, cap: 'Nobody had been out for two hundred years. They looked out, that was all. There was one slit on the dry side and one slit on the wet side, and you had your turn.', draw: () => half(inside(h2, 12), guard(48, 186, 1.8, { flip: 1, hat: null, hair: INK }), guard(126, 186, 1.8, { hat: null, hair: '#8c8b88', c: SAFF })) },
      { half: 1, say: 'I\'ve seen a camel. Once. It was a Thursday.', who: 'Sami, aged nine', draw: () => half(inside(h2, 13), face(SAMI, 8, 32, 156)) },
      { half: 1, say: 'What does everybody do?', who: 'Bram', draw: () => half(inside(h2, 14), bust(11, 'idle', 8, 30, 156)) },
      { half: 1, say: 'We guard it.', who: 'Sami', draw: () => half(inside(h2, 15), face(SAMI, 8, 32, 156, 1)) }] },
    { id: '38-which', at: 37400, title: 'Which side', page: [
      { half: 1, say: 'The danger comes from out there. My people have watched for it for three hundred years.', who: 'Queen Nadira, pointing left', draw: () => half(inside(h2, 21), face(NADIRA, 8, 32, 156, 1)) },
      { half: 1, say: 'The scouts told me that it was over there.', who: 'Bram, pointing right', draw: () => half(inside(h2, 22), bust(11, 'think', 8, 30, 156)) },
      { cap: 'So she took him to see the plans. They were in a chest, in the middle, where the wall was thickest. There were two sets of them. She\'d always thought that was in case they lost one.', draw: () => wide(inside(W, 23), at(180, 178, 1.4, f('M-44 0V-34H44V0Z', DUNE[3]) + f('M-44 -34L-50 -66H38L44 -34Z', DUNE[2]) + l('M-24 0V-34M24 0V-34M-44 -17H44', SAFF[0], 2.6)), plan(130, 92, -8), plan(238, 90, 6)) },
      { half: 1, say: 'This one\'s got the arrow slits on the left. "For the wet people." And this one\'s got them on the right. "For the dry people."', who: 'Queen Nadira', draw: () => half(inside(h2, 24), face({ ...NADIRA, brow: undefined }, 8, 32, 156)) },
      { half: 1, say: 'It\'s not the same writing.', who: 'Bram', draw: () => half(inside(h2, 25), bust(11, 'wow', 8, 30, 156)) }] },
    { id: '38-two', at: 37600, title: 'Two builders', page: [
      { cap: 'There\'d been two of them. One was from the sand, and she was frightened of the rain people. One was from the rain, and he was frightened of the sand people. They\'d each set out, on the same morning, to build a wall. It was the only place to put one. They got there, and there was somebody there already, building a wall.', draw: () => wide(pass(W, H, 180, 0, 31), box(150, 140, 60, 40, BRICK[2]), bricks(152, 126, 56, 54, 31), man(104, 186, 2.1, { skin: '#a5704c', c: SAFF, hair: INK, dress: 1, arm: [24, -30], hold: box(-3, -12, 18, 10, BRICK[0]) }), man(258, 186, 2.1, { flip: 1, skin: '#d9a882', c: GREEN, hair: '#7a4a2c', beard: '#7a4a2c', arm: [24, -30], hold: box(-3, -12, 18, 10, BRICK[0]) })) },
      { half: 1, cap: 'They thought, well, there\'s a stroke of luck. Somebody else has seen the danger. They hadn\'t got a word in common. They shook hands on it.', draw: () => half(pass(h2, H, 86, 0, 32), l('M-4 120L62 108M176 120L110 108', SAFF[0], 0), f('M-4 98L54 92L58 122L-4 138Z', SAFF[0]) + f('M176 98L118 92L114 122L176 138Z', GREEN[1]), f('M54 92Q74 84 92 92L104 104Q104 118 92 122L70 124Q60 124 58 120Z', '#a5704c') + f('M118 92Q104 86 88 92L74 102Q76 110 86 106L96 104L112 118Z', '#d9a882') + l('M78 124l-4 -8M88 124l-3 -8M97 121l-3 -8', '#7a4c34', 1.8)) },
      { cap: 'It took them eleven years. They had their lunch together every day, on the top. He taught her the word for rain, and she taught him the word for apricot. They were very careful to warn each other. They pointed.', draw: () => wide(pass(W, H, 180, 0, 33), bricks(126, 92, 108, 112, 33) + box(202, 92, 32, 112, BRICK[3], 0.5), at(156, 94, 1.15, man(0, 0, 1, { sit: 1, flip: 1, skin: '#a5704c', c: SAFF, hair: INK, legs: '#a5704c' })), at(206, 94, 1.15, man(0, 0, 1, { sit: 1, skin: '#d9a882', c: GREEN, hair: '#7a4a2c', beard: '#7a4a2c', legs: '#5a4a3c' }))) },
      { half: 1, say: 'And each of them thought', who: 'Queen Nadira', draw: () => half(inside(h2, 34), face({ ...NADIRA, brow: undefined, eyes: 'wide' }, 8, 32, 156)) },
      { half: 1, say: 'that the other one was on their side.', who: 'Bram', draw: () => half(inside(h2, 35), bust(11, 'idle', 8, 30, 156)) }] },
    { id: '38-gate', at: 37800, title: 'The gate', page: [
      { half: 1, say: 'Well, they were. That\'s the wretched part. Did they ever find out?', who: 'Queen Nadira', draw: () => half(inside(h2, 41), face({ ...NADIRA, brow: undefined }, 8, 32, 156, 1)) },
      { cap: 'It was on the last sheet. It must have been in the twelfth year, when they\'d got enough words. There wasn\'t anything about danger on it. There was only a drawing of a gate. It was a big one, with both doors open. Somebody had done some flowers.', draw: () => wide(box(0, 0, W, H, DUNE[3]), at(180, 102, 1, box(-140, -86, 280, 172, INDIGO[0]) + box(-133, -79, 266, 158, INDIGO[1]) + l('M-120 60H120M-60 60V-10Q-60 -52 0 -60Q60 -52 60 -10V60', CHALK, 3) + l('M-60 60L-104 72V-4Q-100 -32 -60 -40M60 60L104 72V-4Q100 -32 60 -40', CHALK, 2.4) + dot(-94, 34, 3, CHALK) + dot(94, 34, 3, CHALK) + [-34, -22, 24, 36].map((x, i) => l(`M${x} 60v-14`, CHALK, 1.6) + dot(x, 42, 4, i % 2 ? SAFF[0] : '#d9785a')).join('') + l('M-14 60q-8 -14 4 -26t4 -24M14 60q8 -14 -2 -26t-2 -24', CHALK, 1.5, 0.7), ' rotate(-2)')) },
      { half: 1, say: 'It was never built. It says why. "Not today. There\'s a horseman coming. He\'s got a paper with a black seal on it, and he says to shut everything."', who: 'Queen Nadira', draw: () => half(inside(h2, 43, 1), face(NADIRA, 8, 32, 156)) },
      { half: 1, cap: 'The first stones for it were still there. They were in the cellar, in a neat pile, with a cloth on. Somebody had been dusting them. They didn\'t know what they were for. They\'d been told to keep them nice.', draw: () => half(inside(h2, 44, 1), [[34, 172], [62, 172], [90, 172], [118, 172], [48, 156], [76, 156], [104, 156], [62, 140], [90, 140]].map(([x, y]) => box(x - 13, y - 15, 26, 14, DUNE[0]) + box(x + 5, y - 15, 8, 14, DUNE[1])).join(''), f('M40 128Q76 116 112 128L122 150Q112 146 104 156Q96 144 84 152Q72 142 60 154Q50 144 32 150Z', CHALK, 0.94)) }] },
    { id: '38-hole', at: 38000, title: 'A hole', page: [
      { cap: 'They fought him for it all the same. You\'ve got to, she said, when it\'s your wall. It was a very narrow sort of battle. It went on for eleven miles, in single file. And when it was over, she went and got a hammer.', draw: () => wide(inside(W, 51), [22, 60, 98, 136].map((x) => man(x, 182, 1.5, { skin: '#d9a882', c: ['#a8453a', '#7b2d2a'], arm: [18, -36], hold: l('M-6 0L20 -4', '#cfd6d6', 3), hat: f('M-11 -42Q-13 -58 0 -58Q13 -58 11 -42L6 -45H-6Z', '#8f9599') + f('M2 -58Q13 -58 11 -42L6 -45Q8 -54 2 -58Z', '#6d747a') })).join(''), [224, 262, 300, 338].map((x) => guard(x, 182, 1.5, { flip: 1, arm: [18, -36], hold: l('M-6 0L20 -4', '#cfd6d6', 3) })).join(''), l('M176 116l-8 -12M182 114v-14M188 116l8 -12', SAFF[0], 3)) },
      { half: 1, say: 'Mind your heads.', who: 'Queen Nadira', draw: () => half(inside(h2, 52), man(82, 190, 2.6, { skin: '#b57d55', c: INDIGO, hair: INK, dress: 1, arm: [18, -40], hold: l('M-2 8L4 -14', DUNE[3], 4) + box(-7, -22, 22, 9, '#5b6168') })) },
      { cap: 'It took her all afternoon. There was a bit of sun came in, and then a bit of rain. They met in the middle, on the floor. Nobody had ever seen that before. It went a sort of gold colour, and it steamed.', draw: () => wide(bricks(0, 0, W, H, 53, [BRICK[2], BRICK[3], '#3f2a22']), `<svg x="0" y="0" width="${W}" height="${H}"><clipPath id="hole38"><path d="M112 204L104 150L122 118L112 84L142 58L168 40L206 48L238 72L244 108L258 140L250 204Z"/></clipPath><g clip-path="url(#hole38)">${pass(W, H, 180, 0, 53)}</g></svg>`, l('M112 204L104 150L122 118L112 84L142 58L168 40L206 48L238 72L244 108L258 140L250 204', BRICK[0], 4), at(150, 200, 1.15, man(0, 0, 1, { skin: '#b57d55', c: SAFF, hair: INK, arm: [14, -44] })), f('M160 40L206 48L300 200H70Z', '#ffe7a8', 0.16), [[94, 194], [272, 192], [288, 198], [76, 199]].map(([x, y]) => box(x - 11, y - 8, 22, 11, BRICK[1])).join('')) },
      { half: 1, say: 'It\'s wet! It\'s wet, and it\'s HOT, and there\'s a CAMEL!', who: 'Sami', draw: () => half(pass(h2, H, 86, 0, 54), face(SAMI, 8, 32, 156)) },
      { half: 1, say: 'What will you do now?', who: 'Bram', draw: () => half(pass(h2, H, 86, 0, 55), bust(11, 'idle', 8, 30, 156)) },
      { half: 1, say: 'I\'m going to plant some flowers. It\'s on the plan.', who: 'Queen Nadira', draw: () => half(pass(h2, H, 86, 0, 56), face({ ...NADIRA, brow: undefined }, 8, 32, 156)) },
      { move: 1, say: 'It was under the first stone. The white queen takes the bishop, bang through the middle, and she\'s a long way from home. But look what\'s standing open behind her. You always look at what\'s in front, don\'t you? We did, and we\'d got two fronts.', who: 'Queen Nadira', draw: () => wide(pass(W, H, 180, 0, 57), face({ ...NADIRA, brow: undefined }, 6, 26, 142), sheet(262, 104, 170, 112, [], { r: 2, c: [CHALK, '#b59d7a'] }), at(262, 104, 1, serif('19. Qxg5', 0, -4, 36, INK, ' font-weight="700"') + l('M-60 26H-18M18 26H60', BRICK[1], 6) + at(0, 40, 0.42, gate(0, 0, 1, 26, 44, BRICK[1], 'none')), ' rotate(2)')) }] },
  ];
};

const WORLDS = lights('sirocco', [['#d99c62', '#8a5638'], ['#54465a', '#2c2536']], [
  ['sandside', false, [70, 44, 20, '#fff4d2'], ['#dc9250', '#eebb78', '#f8e0a8'], ['#b9804f', '#99643e'], ['#e0b06e', '#c98d50', '#a56c40', '#74492f']],
  ['wind', false, [280, 58, 16, '#ffe9b8'], ['#a8694a', '#d59a63', '#f0cb90'], ['#8f5f49', '#724a3c'], ['#c4945f', '#a57a50', '#7d5e44', '#503f34']],
  ['both', false, [120, 60, 17, '#fff1cc'], ['#7a8794', '#b9b19a', '#eed39a'], ['#7b7768', '#5f6058'], ['#bfa66c', '#8f9468', '#617a5e', '#3b5650']],
  ['rainside', false, [240, 40, 9, '#d9e6e6'], ['#3f5464', '#647c87', '#9cb0ae'], ['#4d666a', '#3a5055'], ['#7c9478', '#567565', '#3a5855', '#243c43']],
  ['hole', true, [170, 56, 15, '#fff3d6'], ['#1d2140', '#4a3f66', '#a96a62'], ['#40385a', '#2d2947'], ['#8a7058', '#5f5a50', '#3e4a49', '#232f36']],
]);
const slitp = `<path d="M-15 0V-30H15V0Z" fill="#b57f56"/><path d="M6 0V-30H15V0Z" fill="#5a3b2d" opacity=".5"/><path d="M-15 -30v-6h7v6M-3 -30v-6h7v6M9 -30v-6h6v6" fill="#b57f56" stroke="#b57f56" stroke-width=".5"/><path d="M-3 -8v-13q3 -4 6 0v13Z" fill="#1d1a20"/><path d="M-13 -24h9M4 -14h8M-13 -4h9M-13 -14h6" stroke="#d8a878" stroke-width="1.500"/>`;
const camelp = `<path d="M-10 0L-9 -14M-4 0L-5 -13M7 0L6 -13M12 0L11 -14" stroke="#a5743f" stroke-width="2.600"/><path d="M-14 -13Q-16 -23 -8 -24Q-5 -33 0 -26Q4 -34 9 -25Q14 -22 17 -30L20 -38L27 -37Q29 -34 24 -33Q22 -18 14 -13Q0 -9 -14 -13Z" fill="#d9a35c"/><path d="M-14 -13Q0 -9 14 -13Q19 -18 21 -25Q14 -16 0 -17T-14 -13Z" fill="#a5743f"/><circle cx="23" cy="-36" r=".9" fill="#1d1a20"/>`;
const dunep = `<path d="M-22 0Q-8 -14 4 -8Q14 -4 22 0Z" fill="#f0c987"/><path d="M4 -8Q14 -4 22 0H2Q8 -4 4 -8Z" fill="#b87a43"/><path d="M-12 -3q6 -4 11 -3M-6 -1q5 -2 9 -1" stroke="#dba45f" stroke-width="1.400" fill="none"/>`;
const acacp = `<path d="M-2 0Q0 -12 -6 -22L-3 -23L1 -15L6 -25L9 -24Q3 -12 3 0Z" fill="#5a3b2d"/><path d="M-20 -22Q-20 -34 -6 -33Q4 -41 14 -34Q24 -32 21 -23Q0 -17 -20 -22Z" fill="#5d7a68"/><path d="M8 -37Q24 -33 21 -23Q12 -20 2 -20Q14 -26 8 -37Z" fill="#3d5a58"/>`;
const pilep = `<path d="M-14 0V-9H0V0ZM1 0V-9H14V0ZM-7 -10V-19H7V-10Z" fill="#f0c987"/><path d="M-5 0V-9H0V0ZM9 0V-9H14V0ZM2 -10V-19H7V-10Z" fill="#b87a43"/><path d="M-9 -20Q0 -26 9 -20L11 -13Q6 -16 3 -12Q0 -16 -4 -12Q-8 -16 -11 -13Z" fill="#f3e8d0"/>`;
const puddle = `<ellipse cx="0" cy="-2" rx="17" ry="5" fill="#6f8690"/><ellipse cx="-3" cy="-3" rx="10" ry="2.500" fill="#b7c8c8"/><path d="M12 0l-2 -9M15 0v-11M18 0l3 -8" stroke="#5d7a68" stroke-width="1.700"/>`;
const PROPS = [[prop(20, dunep), 24, 16, 8], [prop(20, acacp, 1), 28, 42, 7], [prop(15, slitp), 17, 36, 5], [prop(16, puddle), 19, 12, 5], [prop(13, pilep), 16, 26, 3], [prop(18, camelp), 22, 40, 1]];
const HORIZON = 'M-10 230V84Q24 70 50 92Q74 104 92 134Q104 148 120 150H282Q296 142 306 122Q330 82 356 76Q386 74 410 92V240H-10Z';
const beyond = (a, b) => `<path d="M-10 78L20 66L58 84L98 128L128 140H276L304 116L336 76L366 64L410 80V90L366 76L342 86L310 126L280 150H122L92 138L54 94L20 78L-10 88Z" fill="${b}"/><path d="${[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((i) => `M${134 + i * 13} 141v-6h7v6Z`).join('')}M22 67v-6h7v5ZM36 74v-7h7v9ZM352 70v-7h7v5ZM368 65v-6h7v8Z" fill="${b}"/><path d="M188 150V122H214V150ZM184 122h34v-5h-5v3h-5v-3h-5v3h-5v-3h-5v3h-5v-3h-4Z" fill="${b}"/><path d="M196 150v-12q5 -6 10 0v12Z" fill="${a}" opacity=".8"/><path d="M150 148v-7M170 148v-7M234 148v-7M254 148v-7" stroke="#ffdf9a" stroke-width="2" opacity=".7"/>`;
const PLACES = places(`
Across the Pass | It goes up one side, and then it comes down the other.
This Side | It's too hot.
That Side | It's coming down in stair rods.
This Way to the Gate | It's along there.
Where the Gate Was | It's very good at not being there.
A Slit with an Eye in It | Good morning.
You're Born | It's the only way in. He'd never thought it was odd.
Nine Foot Across | Breathe in.
Forty Miles Long | You'll want to start before breakfast.
Turning a Ladder | He's nearly got it. Mind the lamp.
Single-File School | It's one desk wide. They've all got to be good at the front.
The Long Dormitory | If somebody turns over, then everybody turns over.
A Turn at the Window | You get a minute. It's Sami's go.
Camel | It was a Thursday.
Camel Again | It's come back for another look at them.
We Guard It | What from? You just guard it.
Left | That's where the danger is.
Right | No, THAT'S where the danger is.
Wind in the Slits | It's a sort of a tune. They've put some words to it.
Sand under the Door | Sweep.
Damp on the Other Wall | Mop.
Two Sets of Plans | It's in case they lost one.
For the Wet People | They've got it in for us.
For the Dry People | And they've got it in for us.
Not the Same Writing | She'd never held them up together.
A Stroke of Luck | Somebody else has seen it, too!
Not a Word in Common | They managed. It's mostly pointing.
Lunch on the Top | They took it in turns to bring the cheese.
Rain | She said it over and over, all the way home.
Apricot | He'd never had one. He had to sit down.
They Pointed | Be careful, they were saying. It's over there.
On Their Side | Well, they were.
The Eleventh Year | It's finished. They kept on finding bits to do.
The Twelfth Year | They'd got enough words by then.
Both Doors Open | Somebody had done some flowers.
Not Today | There's a horseman.
Shut Everything | And they did. They'd been brought up to be polite.
Kept Nice | It's stones, under a cloth. She does them on Fridays.
Eleven Miles in Single File | After you. No, I insist.
A Hammer | It's for hanging pictures. It'll do.
First Brick | It came out with a sort of a sigh.
A Bit of Sun | It's got your shoes.
A Bit of Rain | It's got your hat.
Where They Met | It steams a little. It's gone gold.
Steps, Both Ways | They were out. They'd no idea what to do with their arms.
Walking Round Somebody | You don't have to breathe in. He still does.
Apricot Stone | It's taken. It likes the wet.
Umbrella Swap | One's for the sun. It's the same umbrella.
Flowers | They're the ones on the plan. She checked.
The Whole Wall | It's got a hole in it. They're ever so proud of it.`);

const wlk = f('M-16 -32L-13 -78Q0 -86 13 -78L17 -32Q0 -26 -16 -32Z', INDIGO[0]) + f('M4 -83Q11 -81 13 -78L17 -32Q12 -29 7 -29Z', INDIGO[1]) + l('M-15 -48H16', SAFF[0], 4) + dot(3, -93, 10, '#a5704c') + dot(8, -94, 1.5, INK) + f('M-10 -78Q-14 -106 2 -109Q17 -107 15 -80L10 -84Q14 -100 3 -101Q-6 -100 -5 -84Z', SAFF[0]) + f('M-6 -90H14V-80Q4 -76 -6 -82Z', SAFF[0]) + f('M3 -109Q17 -107 15 -80L10 -84Q14 -98 3 -101Z', SAFF[1]);
const WAR = {
  army: {
    foot: { gait: 'march', body: wlk + l('M12 -70L30 -58', INDIGO[1], 7) + box(16, -84, 26, 62, BRICK[1]) + box(33, -84, 9, 62, BRICK[3], 0.5) + box(16, -90, 7, 7, BRICK[1]) + box(26, -90, 7, 7, BRICK[1]) + box(36, -90, 6, 7, BRICK[2]) + f('M26 -44v-18q3 -5 6 0v18Z', INK) + l('M18 -72h10M31 -72h9M18 -34h8M30 -34h10', BRICK[0], 2) + l('M8 -60L50 -72', '#5a3b2d', 3) + f('M50 -78L64 -76L52 -66Z', '#dfe4e2'), legs: [[-6, -34, 34, 8, '#3a3440'], [8, -34, 34, 8, '#28232e']] },
    second: { gait: 'march', body: wlk + l('M12 -70L32 -76', INDIGO[1], 7) + dot(34, -76, 4, '#a5704c') + `<path d="M30 -112Q52 -76 30 -40" fill="none" stroke="#5a3b2d" stroke-width="4"/>` + l('M30 -112L16 -76L30 -40', CHALK, 1.3) + l('M14 -76H54', '#d9b97d', 2.4) + f('M52 -80L62 -76L52 -72Z', '#dfe4e2') + f('M-14 -78L-24 -96L-14 -102L-6 -82Z', DUNE[3]) + l('M-20 -98l-5 -10M-16 -101l-3 -11', CHALK, 2), legs: [[-6, -34, 34, 8, '#3a3440'], [8, -34, 34, 8, '#28232e']] },
    flag: (s) => l('M0 0V-150', '#5a3b2d', 3.4) + f(`M0 -150Q24 ${-157 - s * 4} 56 ${-149 + s * 3}V${-101 + s * 3}Q24 ${-109 - s * 3} 0 -102Z`, INDIGO[0]) + f(`M0 -114Q24 ${-121 - s * 3} 56 ${-113 + s * 3}V${-101 + s * 3}Q24 ${-109 - s * 3} 0 -102Z`, SAFF[0]) + at(28, -110 - s, 0.62, gate(0, 0, 1, 24, 42, CHALK, 'none')), dust: '#dba45f' },
  stone: ({ pawn, ring, ball, box, part, drum, M, V, pole, spear }) => { const o = [pawn(), part(0.19, M(-0.02, 1.0, 0, 0, 0, 0.08), 2, 0, Math.PI * 2, 0, 1.75), drum(0.17, 0.27, 0.2, M(-0.02, 0.88, 0), 2, 1), box(0.1, 0.72, 0.56, M(0.25, 0.44, 0), 0), box(0.02, 0.05, 0.6, M(0.305, 0.28, 0), 1), box(0.02, 0.05, 0.6, M(0.305, 0.66, 0), 1)]; for (let i = 0; i < 4; i++) o.push(box(0.11, 0.1, 0.085, M(0.25, 0.85, -0.23 + i * 0.154), 0)); [-0.15, 0.15].forEach((z) => o.push(box(0.03, 0.24, 0.045, M(0.3, 0.47, z), 3), drum(0.02, 0.02, 0.03, M(0.3, 0.6, z, 0, 0, Math.PI / 2), 3))); o.push(...spear(0.05, 0.36, 1.75, 0.1), pole(V(-0.26, 0.5, -0.16), V(-0.2, 1.24, -0.24), 0.05, 0.04), ...[0, 1, 2].map((i) => pole(V(-0.21, 1.2, -0.23), V(-0.2 + i * 0.03, 1.4, -0.28 + i * 0.04), 0.012))); return o; },
  mat: [[0.076, 0.052, 0.038], [0.32, 0.215, 0.145], [1, 0.76, 0.34], [0.088, 0.062, 0.05], 0.68], best: 'rnp',
  lines: ['It\'s a wall, sir.', 'It\'s still a wall.', 'We went round it. There\'s some more of it.', 'They want to know which side we\'re from. I said ours. They said that wasn\'t one.', 'I\'ve got sunburn on this half, and I\'m wet through on the other.', 'We knocked. Somebody said "Not today."', 'You can only fight one of them at a time. It\'s always the same one. He\'s called Farid.', 'There\'s sand in the soup, and then it rains in it, and then it\'s a wall.', 'They\'re all along the top. They\'re walking up and down. They\'ve worn a groove in it.', 'We sent a ladder up. A man took it, and he\'s trying to turn it round.', 'The bricks have got shields, sir. The shields are bricks.', 'There\'s a boy keeps on asking if we\'ve got a camel.', 'It\'s blowing. The whole wall\'s humming. It\'s "The Miller\'s Daughter", I think.', 'Harris leaned on it. That\'s it, sir. That\'s all that\'s happened.', 'We drove them back a yard. It\'s all they\'ve got.', 'Venn got in through a slit. He can\'t get out through a slit. He had lunch.', 'They were looking the other way. All of them. For the danger.', 'It\'s the thick bit in the middle. There\'s a gate on it, in chalk.', 'We ran at the chalk one. I don\'t want to talk about it.', 'She\'s in there. She says to come in, one at a time, and to wipe your feet.'],
};
const AIR = { n: 86, tones: ['#ffe2a6', '#dce9ea'], born(p, w, h, first, rnd) { p.w = w; p.h = h; p.x = rnd(-0.02, 1.02) * w; p.y = rnd(0, 1) * h; p.v = rnd(0.8, 1.25); p.a = rnd(0, 6); p.life = 1e9; }, move(p, dt, wind, u) { const dry = p.x < p.w * 0.5; p.a += dt * 3; if (dry) { p.x += (56 + wind * 24) * p.v * u * dt; p.y += Math.sin(p.a) * 12 * u * dt; if (p.x >= p.w * 0.5) p.x = -4 * u; } else { p.y += 330 * p.v * u * dt; p.x -= 40 * u * dt; if (p.x < p.w * 0.5) p.x = p.w * (0.52 + Math.random() * 0.5); } if (p.y > p.h + 8) { p.y = -14 * u; if (!dry) p.x = p.w * (0.52 + Math.random() * 0.5); } }, draw(g, p, u) { const dry = p.x < p.w * 0.5, q = Math.min(1, Math.abs(p.x - p.w * 0.5) / (p.w * 0.07)); g.lineWidth = (dry ? 1.5 : 1.1) * u * p.z; g.strokeStyle = dry ? '#ffe2a6' : '#dce9ea'; g.globalAlpha = (dry ? 0.42 : 0.44) * q * p.z; g.beginPath(); g.moveTo(p.x, p.y); if (dry) g.lineTo(p.x - 9 * u * p.v, p.y - Math.sin(p.a) * 1.5 * u); else g.lineTo(p.x + 1.7 * u, p.y - 13 * u); g.stroke(); } }; // sand on the one side, and rain on the other, and neither of them will come over
const call = (tone, k) => { [[0, 392, 1.5], [0.5, 523, 1.2], [1.1, 466, 1.4], [1.9, 349, 1.8]].forEach(([d, q, n]) => { tone({ freq: q, dur: n, type: 'sine', gain: 0.016, delay: d, slide: 1.03 }); tone({ freq: q * 2.01, dur: n * 0.8, type: 'sine', gain: 0.004, delay: d + 0.06, slide: 0.98 }); tone({ freq: q * 3, dur: n, noise: true, gain: 0.005, delay: d }); }); if (k > 0.4) [0, 0.5, 1, 1.5].forEach((d, i) => tone({ freq: i % 2 ? 120 : 104, dur: 0.09, noise: true, gain: 0.03, delay: 3.7 + d })); if (k > 0.75) { [0, 0.42].forEach((d) => { tone({ freq: 190, dur: 0.12, noise: true, gain: 0.05, delay: 6 + d }); tone({ freq: 92, dur: 0.16, type: 'triangle', gain: 0.03, delay: 6 + d, slide: 0.7 }); }); tone({ freq: 660, dur: 1.6, type: 'sine', gain: 0.01, delay: 6.8 }); } }; // the wind trying one slit after another; boots along the top; and then, in the end, a hammer
const LAND = { name: 'Sirocco Gate', queen: 'Queen Nadira Sahl, the Wall', worlds: WORLDS, places: PLACES, seat: wall, seatW: 114, home: 'The Wall', kind: 'sirocco', props: PROPS, horizon: HORIZON, beyond, war: WAR, air: AIR, call };

return { LAND, STORY: SIROCCO };
})();

export const LAND39 = (() => {
// The thirty-ninth land: Palmyre Point, the bottom right-hand corner, where a judge sits on a bench that's bigger than he is. King Bento, some parrots, and one mistake.

const STONE = ['#efe2c8', '#cbb891', '#95855f', '#5f573f'], LEAF = ['#6fa36a', '#437a52', '#2a5641', '#17382f'], PLUM = ['#6d3a56', '#47243a', '#2c1626'], GOLD = ['#e2b457', '#a87a2a'], WOOD = ['#9a5f3c', '#6e402a', '#46281d'], SKY = ['#4a4a72', '#8d6e8b', '#d9a08c'], SEA = ['#4f8c97', '#2f6675'], CREAM = '#f6ecd6', INK = '#191520', PAR = [['#cf4a3c', '#93302f'], ['#3f9a6b', '#28694c'], ['#e0a838', '#a87522']];
const BENTO = { skin: 4, hair: 'long', tint: 'white', old: 1, specs: 1, brow: 'hard', chest: ['robe', PLUM, [CREAM, STONE[1]]] };
const CLERK = { skin: 3, hair: 'bun', tint: 'black', thin: 1, eyes: 'tired', chest: ['shirt', STONE, PLUM] };
const TOMAS = { skin: 3, hair: 'short', tint: 'white', old: 1, soft: 1, beard: 'stubble', chest: ['shirt', LEAF, STONE] };
const PLAIN = { skin: 4, hair: 'long', tint: 'white', old: 1, chest: ['shirt', STONE, WOOD] };

const palm = (x, y, s, c = INK, d) => at(x, y, s, f('M-3 0Q3 -40 -1 -86L3 -87Q9 -40 5 0Z', d || c) + [-160, -125, -90, -55, -20].map((a) => `<g transform="translate(1 -86) rotate(${a})">${f('M0 0L36 -13L32 -6L41 -4L33 1L40 6L30 6L32 13Z', c)}</g>`).join(''));
const parrot = (x, y, s, i = 0, flip, open) => { const c = PAR[i % 3]; return at(x, y, s, f('M-2 -2L-7 18L2 14L5 -2Z', c[1]) + f('M-8 -8Q-10 -26 0 -31Q10 -30 10 -16Q9 1 0 4Q-7 2 -8 -8Z', c[0]) + f('M-6 -12Q0 -19 5 -12Q4 0 -3 4Q-7 -2 -6 -12Z', c[1]) + f(open ? 'M7 -28Q17 -28 16 -20Q12 -23 8 -22ZM8 -20Q12 -20 13 -15Q9 -14 7 -17Z' : 'M7 -28Q17 -26 14 -17Q11 -21 7 -20Z', INK) + dot(5, -24, 3, CREAM) + dot(5.6, -24, 1.4, INK), flip ? ' scale(-1 1)' : ''); };
const cape = (w, h, seed = 3, sky = SKY, flash) => bands(w, h * 0.6, sky, seed) + (flash ? f(`M${w * 0.5} ${h * 0.1}Q${w * 0.72} ${h * 0.02} ${w * 0.9} ${h * 0.14}Q${w * 0.96} ${h * 0.3} ${w * 0.7} ${h * 0.32}Q${w * 0.44} ${h * 0.3} ${w * 0.5} ${h * 0.1}Z`, '#fbeccc', 0.85) : '') + box(-4, h * 0.56, w + 8, h * 0.24, SEA[1]) + l([0.6, 0.66, 0.72].map((q, i) => Array.from({ length: Math.ceil(w / 54) }, (_, j) => `M${j * 54 + i * 18} ${h * q}q7 -4 14 0t14 0`).join('')).join(''), SEA[0], 1.8) + f(`M-4 ${h * 0.7}Q${w * 0.3} ${h * 0.62} ${w * 0.55} ${h * 0.74}T${w + 4} ${h * 0.72}V${h + 4}H-4Z`, LEAF[2]) + f(`M-4 ${h * 0.82}Q${w * 0.4} ${h * 0.76} ${w + 4} ${h * 0.84}V${h + 4}H-4Z`, LEAF[1]);
const court = (w, seed = 4, dark) => { const n = Math.max(2, Math.round(w / 86)), c = dark ? PLUM : WOOD; let o = box(0, 0, w, 204, dark ? '#3a2c3c' : STONE[1]); for (let i = 0; i < n; i++) { const x = (i + 0.5) * (w / n); o += f(`M${x - 25} 122V46Q${x} 12 ${x + 25} 46V122Z`, dark ? '#5c4a68' : SKY[2]) + f(`M${x - 25} 122V86Q${x} 80 ${x + 25} 86V122Z`, SEA[1]) + l(`M${x} 27V122M${x - 25} 70H${x + 25}`, STONE[3], 2); } for (let i = 0; i <= n; i++) o += box(i * (w / n) - 9, 0, 18, 126, dark ? '#5a4a56' : STONE[0]) + box(i * (w / n) + 2, 0, 7, 126, dark ? '#443642' : STONE[1]); return o + box(0, 122, w, 84, c[0]) + box(0, 122, w, 5, GOLD[1]) + Array.from({ length: Math.round(w / 43) }, (_, i) => box(i * 43 + 5, 134, 33, 60, c[1])).join(''); };
const scales = (x, y, s, tip = 0) => at(x, y, s, l('M0 0V-52M-13 0H13', GOLD[1], 4) + `<g transform="translate(0 -50) rotate(${tip})">${l('M-30 0H30', GOLD[0], 3.4)}</g>` + [[-1, 1], [1, -1]].map(([q, r]) => { const dy = Math.sin((tip * Math.PI) / 180) * 30 * q; return l(`M${q * 30} ${-50 + dy}l-10 24M${q * 30} ${-50 + dy}l10 24`, GOLD[1], 1.3) + f(`M${q * 30 - 13} ${-26 + dy}h26q-3 9 -13 9t-13 -9Z`, GOLD[0]); }).join('') + dot(0, -53, 4, GOLD[0]) + `<g transform="translate(-30 ${-27 - Math.sin((tip * Math.PI) / 180) * 30})">${f('M-9 0Q-3 -12 12 -15Q8 -2 -9 0Z', CREAM)}</g>` + `<g transform="translate(30 ${-26 + Math.sin((tip * Math.PI) / 180) * 30})">${f('M-8 0L-6 -9L3 -11L9 -5L8 0Z', STONE[3])}</g>`);
const gavel = (x, y, s, r = 0) => at(x, y, s, l('M0 0L30 0', WOOD[0], 6) + box(28, -17, 24, 34, WOOD[1]) + box(26, -19, 28, 6, GOLD[0]) + box(26, 13, 28, 6, GOLD[0]), ` rotate(${r})`);
const crowd = (w, y, s, seed = 5, n = 9) => { const R = rng(seed + 40); R(); return Array.from({ length: n }, (_, i) => { const x = (i + 0.5) * (w / n) + (R() - 0.5) * 8; return at(x, y + R() * 7, s, f('M-19 0L-15 -25Q0 -35 15 -25L19 0Z', [PLUM[1], LEAF[3], WOOD[2]][i % 3]) + dot(0, -40, 11, ['#7a4c34', '#a5704c', '#5a3626'][(i * 2) % 3]) + f('M-11 -41Q-12 -53 0 -53Q12 -53 11 -41Q0 -47 -11 -41Z', [INK, '#8c8b88', '#3a2620'][i % 3])); }).join(''); };

/** The Bench. The courthouse is only to keep the rain off it. k = 0 … 1. */
function bench(k = 1, lit = false) {
  const g = lit ? '#ffdf9a' : '#3b3140', W = 26 + k * 62, H = 28 + k * 20, n = 2 + Math.round(k * 5); let o = `<ellipse cx="0" cy="2" rx="${W + 16}" ry="8" fill="${INK}" opacity=".25"/>`;
  if (k > 0.55) [-1, 1].forEach((q) => { const x = q * (W - 4); o += box(x - 17, -30, 34, 24, STONE[1]) + box(x + 5, -30, 12, 24, STONE[2]) + f(`M${x - 20} -30L${x} -42L${x + 20} -30Z`, PLUM[0]) + f(`M${x} -42L${x + 20} -30H${x + 4}Z`, PLUM[1]) + [-9, 0, 9].map((d) => f(`M${x + d - 2.500} -12v-9q2.500 -4 5 0v9Z`, g)).join(''); });
  const w = k > 0.55 ? W - 24 : W;
  if (k > 0.8) o += box(-w * 0.52, -H - 34, w * 1.04, 22, STONE[1]) + box(w * 0.2, -H - 34, w * 0.32, 22, STONE[2]) + [-0.36, -0.12, 0.12, 0.36].map((q) => f(`M${q * w - 3} ${-H - 16}v-9q3 -4 6 0v9Z`, g)).join('');
  if (k > 0.25) { const ty = k > 0.8 ? -H - 34 : -H - 10, r = 12 + k * 16; o += f(`M${-r} ${ty}Q${-r} ${ty - r * 1.15} 0 ${ty - r * 1.2}Q${r} ${ty - r * 1.15} ${r} ${ty}Z`, LEAF[1]) + f(`M0 ${ty - r * 1.2}Q${r} ${ty - r * 1.15} ${r} ${ty}H${r * 0.35}Q${r * 0.5} ${ty - r} 0 ${ty - r * 1.2}Z`, LEAF[2]) + l(`M${-r * 0.5} ${ty}Q${-r * 0.45} ${ty - r * 0.9} 0 ${ty - r * 1.2}`, LEAF[0], 1.4) + l(`M0 ${ty - r * 1.2}v-8`, GOLD[0], 2.4) + (k > 0.55 ? at(0, ty - r * 1.2 - 5, 0.36, scales(0, 0, 1, lit ? 4 : -4)) : dot(0, ty - r * 1.2 - 9, 2.6, GOLD[0])); }
  o += f(`M${-w - 4} ${-H}L0 ${-H - 14 - k * 8}L${w + 4} ${-H}Z`, STONE[0]) + f(`M${-w + 9} ${-H - 2}L0 ${-H - 9 - k * 7}L${w - 9} ${-H - 2}Z`, PLUM[0]) + (k > 0.4 ? at(0, -H - 2.5, 0.19 + k * 0.05, scales(0, 0, 1, 0)) : '') + box(-w - 3, -H - 1, w * 2 + 6, 5, STONE[1]) + box(-w + 3, -H + 4, w * 2 - 6, H - 8, STONE[3]);
  o += box(-w * 0.4, -18, w * 0.8, 13, WOOD[0]) + box(-w * 0.4, -20, w * 0.8, 3, GOLD[0]) + (k > 0.25 ? f(`M-5 -20v-9q5 -5 10 0v9Z`, WOOD[1]) + dot(0, -28, 2.6, CREAM) : '');
  for (let i = 0; i <= n; i++) { const x = -w + 4 + i * ((w * 2 - 8) / n); o += box(x - 3.4, -H + 5, 6.8, H - 10, STONE[0]) + box(x + 0.8, -H + 5, 2.6, H - 10, STONE[1]) + box(x - 4.6, -H + 3, 9.2, 3, STONE[1]) + box(x - 4.6, -7, 9.2, 3, STONE[1]); }
  o += [0, 1, 2].map((i) => box(-w - 4 - i * 4, -5 + i * 3, w * 2 + 8 + i * 8, 3.4, STONE[i % 2])).join('');
  if (k > 0.8) o += l(`M${-w * 0.46} ${-H - 34}v-26`, WOOD[2], 1.8) + f(`M${-w * 0.46} ${-H - 60}q-13 -5 -26 1v18q13 -6 26 0Z`, PLUM[0]) + at(-w * 0.46 - 13, -H - 43, 0.26, scales(0, 0, 1, 0));
  const pr = Math.round(k * 5); for (let i = 0; i < pr; i++) { const q = -0.8 + i * (1.6 / Math.max(1, pr - 1)); o += parrot(q * w, -H - (1 - Math.abs(q)) * (14 + k * 8) + 1, 0.24, i, i % 2); }
  return at(0, 0, 0.96, (k > 0.4 ? palm(-W - 15, 4, 0.52, LEAF[1], WOOD[1]) + palm(W + 17, 5, 0.6, LEAF[1], WOOD[1]) : '') + o);
}

const PALMYRE = (panel) => {
  const W = 360, H = 200, h2 = 172, wide = (...p) => panel(W, ...p), half = (...p) => panel(h2, ...p);
  const desk = (x, y, s) => at(x, y, s, f('M-46 0L-40 -74H40L46 0Z', WOOD[0]) + f('M12 -74H40L46 0H14Z', WOOD[1]) + box(-46, -80, 92, 8, GOLD[0]) + box(-28, -60, 56, 46, WOOD[1]) + scales(0, -18, 0.6, 0));
  const kingBento = (x, y, s, o = {}) => man(x, y, s, { skin: '#7a4c34', c: PLUM, hair: '#e6e0d4', beard: 0, dress: 1, ...o });
  return [
    { id: '39-open', at: 38001, title: 'Palmyre Point', opening: true, page: [
      { cap: 'It was the bottom right-hand corner of everything. After that it was all water. There was a very large courthouse on the end of it, with parrots along the roof. The sky kept on lighting up at the back, without a sound. It was as if somebody was looking for something in a cupboard.', draw: () => wide(cape(W, H, 3, SKY, 1), palm(26, 170, 1.05, LEAF[3]), at(230, 164, 0.92, bench(1, true)), palm(344, 182, 0.9, LEAF[3]), king(86, 188, 1.5)) },
      { half: 1, say: 'Guilty!', who: 'A parrot', draw: () => half(cape(h2, H, 4), l('M-4 150H176', STONE[1], 10), parrot(80, 140, 3.2, 0, 0, 1)) },
      { half: 1, cap: 'A net came down on him. It was quite a good net. There were two men on the end of it, in white gloves, and they were very civil.', draw: () => half(cape(h2, H, 5), king(86, 188, 2.1), l(Array.from({ length: 7 }, (_, i) => `M${32 + i * 18} ${188}Q${50 + i * 12} 100 86 58M${40 - i * 2} ${182 - i * 18}Q86 ${198 - i * 19} ${132 + i * 2 - i * 4} ${182 - i * 18}`).join(''), CREAM, 1.7), l('M86 58Q86 30 60 -4', CREAM, 3)) },
      { half: 1, say: 'You are charged with ambition. Thirty-seven counts. Is this your crown?', who: 'The clerk', draw: () => half(court(h2, 6), face(CLERK, 8, 32, 156)) },
      { half: 1, say: 'Thirty-eight. I had one to start with.', who: 'Bram', draw: () => half(court(h2, 7), bust(11, 'think', 8, 30, 156)) }] },
    { id: '39-dock', at: 38200, title: 'In the dock', page: [
      { cap: 'There was a judge a long way up. All that you could see of him was the wig. Everybody who had ever had a crown had been up in front of it, sooner or later. He weighed them. He\'d got a feather and he\'d got a stone.', draw: () => wide(court(W, 11), desk(180, 196, 1.5), at(180, 78, 0.62, kingBento(0, 0, 1.5)), box(48, 150, 70, 50, WOOD[1]) + box(44, 146, 78, 6, GOLD[0]), king(83, 150, 1.15), at(300, 196, 1.35, man(0, 0, 1, { flip: 1, skin: '#a5704c', c: STONE, hair: INK, arm: [18, -40], hold: l('M0 30V-34', WOOD[2], 2.6) + `<circle cx="0" cy="-42" r="10" fill="none" stroke="${WOOD[2]}" stroke-width="2"/>` + l('M-8 -38Q-14 -20 0 -14Q12 -22 8 -38M-6 -30H7M-3 -20V-36M4 -20V-37', CREAM, 1.2) }))) },
      { half: 1, say: 'What did you want them for?', who: 'King Bento', draw: () => half(court(h2, 12), face(BENTO, 8, 32, 156)) },
      { half: 1, cap: 'Nobody had asked him that before. He\'d had a hut. He had wanted a door that shut. After that, it was one thing and then another thing.', draw: () => half(court(h2, 13), bust(11, 'idle', 8, 30, 156)) },
      { half: 1, say: 'I don\'t think I did want them. I wanted the next one.', who: 'Bram', draw: () => half(court(h2, 14), bust(11, 'think', 8, 30, 156)) },
      { half: 1, say: 'Ooh. Ooh, next one!', who: 'The parrots', draw: () => half(cape(h2, H, 15), l('M-4 150H176', STONE[1], 10), parrot(38, 144, 1.7, 0, 0, 1), parrot(86, 144, 1.7, 1, 0, 1), parrot(134, 144, 1.7, 2, 0, 1)) }] },
    { id: '39-saturday', at: 38400, title: 'Saturday', page: [
      { cap: 'The court rose for the weekend. Bram had been let out on trust, because he\'d been so honest about the thirty-eighth. He went for a walk along the sea wall. There was an old man there, mending it. He was putting the stones back, one at a time, and he wasn\'t any good at it.', draw: () => wide(cape(W, H, 21, ['#5d8fae', '#a9cbc6', '#f1e2bd']), [0, 1, 2].map((r) => Array.from({ length: 9 - r * 2 }, (_, i) => f(`M${196 + r * 22 + i * 20} ${184 - r * 15}l1 -13q9 -3 18 1l-1 13Z`, STONE[(i + r) % 3])).join('')).join(''), man(168, 188, 1.75, { skin: '#7a4c34', c: STONE, hair: '#e6e0d4', arm: [22, -22], hold: f('M-8 -2q0 -11 10 -11t11 9q-9 6 -21 2Z', STONE[1]) }), king(76, 188, 1.7), palm(18, 178, 0.9, LEAF[3])) },
      { half: 1, say: 'You\'re the judge.', who: 'Bram', draw: () => half(cape(h2, H, 22, ['#5d8fae', '#a9cbc6', '#f1e2bd']), bust(11, 'wow', 8, 30, 156)) },
      { half: 1, say: 'Not till Monday. Pass me that one, would you? The flat one.', who: 'King Bento', draw: () => half(cape(h2, H, 23, ['#5d8fae', '#a9cbc6', '#f1e2bd']), face(PLAIN, 8, 32, 156, 1)) },
      { half: 1, cap: 'His hands were cut about. There was a number sewn on his shirt. He\'d done it himself, and it was crooked.', draw: () => half(box(0, 0, h2, H, STONE[0]), f('M-4 -4H176V204H-4Z', STONE[0]) + l('M30 -4Q40 100 24 204M140 -4Q132 100 150 204', STONE[1], 4), at(88, 96, 1, box(-44, -24, 88, 48, CREAM) + serif('4417', 0, 9, 30, INK, ' font-weight="700"') + l('M-44 -24l8 3M-34 -26l8 4M-20 -25l7 3M-6 -26l8 4M10 -26l7 4M26 -25l8 3M40 -20l5 6M40 -4l6 4M41 12l5 5M-44 -10l-4 5M-44 6l-4 5M-40 22l7 4M-22 23l8 3M-2 22l7 4M18 23l8 3', PLUM[0], 2), ' rotate(-5)')) }] },
    { id: '39-tomas', at: 38600, title: 'The mistake', page: [
      { half: 1, say: 'There was a man called Tomas. He was up for stealing a boat. I was quite sure. I\'m very good at being sure, you know. It\'s mostly the wig.', who: 'King Bento', draw: () => half(cape(h2, H, 31, ['#5d8fae', '#a9cbc6', '#f1e2bd']), face(PLAIN, 8, 32, 156)) },
      { cap: 'He\'d given him seventeen years. And in the third of them, the boat had come back. It had only slipped its rope. It had gone all the way round the point by itself, and it was quite pleased to be home.', draw: () => wide(cape(W, H, 32, ['#3b4a72', '#a66d86', '#f0b48a']), l('M40 128V170', WOOD[2], 5), at(210, 146, 1.7, f('M-38 -13Q-20 2 0 2Q24 2 40 -15L32 6Q0 14 -30 6Z', WOOD[0]) + f('M-38 -13Q0 0 40 -15L38 -10Q0 5 -36 -8Z', GOLD[0]) + l('M4 -2V-44', WOOD[2], 3) + f('M7 -44Q30 -26 31 -10H7Z', CREAM) + l('M-38 -13Q-52 -4 -58 6', CREAM, 1.8)), l('M128 164q16 -5 32 0M250 166q16 -5 32 0M180 170q20 -4 40 0', SEA[0], 2)) },
      { half: 1, say: 'So I let him go, and I apologised. He said that it was quite all right. It wasn\'t. There were fourteen years left on it, and somebody had got to do them.', who: 'King Bento', draw: () => half(cape(h2, H, 33, ['#5d8fae', '#a9cbc6', '#f1e2bd']), face({ ...PLAIN, eyes: 'tired' }, 8, 32, 156)) },
      { half: 1, say: 'But it was only you who knew.', who: 'Bram', draw: () => half(cape(h2, H, 34, ['#5d8fae', '#a9cbc6', '#f1e2bd']), bust(11, 'think', 8, 30, 156)) },
      { half: 1, say: 'Yes. That\'s rather who I was up in front of.', who: 'King Bento', draw: () => half(cape(h2, H, 35, ['#5d8fae', '#a9cbc6', '#f1e2bd']), face(PLAIN, 8, 32, 156, 1)) }] },
    { id: '39-appeal', at: 38800, title: 'The appeal', page: [
      { cap: 'On Monday there was somebody else in court. He was a little man with a hat in his hands. He came every year, on the same day, and every year they told him that he wasn\'t on the list. The parrots had all gone quiet.', draw: () => wide(court(W, 41), man(180, 194, 1.9, { skin: '#a5704c', c: LEAF, hair: '#e6e0d4', arm: [10, -26], arm2: [-10, -26], hold: f('M-22 4Q-10 -8 6 4Z', '#b08d5a') }), crowd(120, 216, 0.95, 41, 4), at(240, 0, 1, crowd(120, 216, 0.95, 42, 4)), [40, 320].map((x, i) => l(`M${x - 24} 60h48`, GOLD[1], 4) + parrot(x - 9, 57, 0.8, i) + parrot(x + 11, 57, 0.8, i + 1, 1)).join('')) },
      { half: 1, say: 'It\'s about my sentence, my lord. I want it back.', who: 'Tomas', draw: () => half(court(h2, 42), face(TOMAS, 8, 32, 156)) },
      { half: 1, say: 'Can he do that?', who: 'Bram', draw: () => half(court(h2, 43), bust(11, 'wow', 8, 30, 156)) },
      { half: 1, say: 'It\'s got my name on it. It\'s mine. And I say that it\'s been done. I\'ve watched him do it, from up on the hill. He\'s hopeless. I can\'t stand it. He puts them in upside down.', who: 'Tomas', draw: () => half(court(h2, 44), face(TOMAS, 8, 32, 156, 1)) },
      { half: 1, cap: 'There was a sound from behind the desk. It went on for a bit. Nobody looked. The clerk found that she had something in her eye, and she had to borrow a parrot\'s perch to sit on.', draw: () => half(court(h2, 45), desk(86, 206, 1.5), at(86, 82, 1, f('M-22 4Q-27 -26 0 -28Q27 -26 22 4Z', '#e6e0d4') + l('M-16 -14q6 5 0 10M-4 -18q6 5 0 10M9 -15q6 5 0 10', STONE[2], 1.8) + f('M-34 6Q-30 -8 -20 -4L-14 6ZM34 6Q30 -8 20 -4L14 6Z', PLUM[0]))) }] },
    { id: '39-verdict', at: 39000, title: 'The verdict', page: [
      { cap: 'There was the matter of the war. It had been put down for the Thursday. They fought it on the lawn, with a break for objections, and when it was over he put his wig on again to hear the verdict. He thought that he\'d better read it out himself.', draw: () => wide(cape(W, H, 51, SKY, 1), at(270, 158, 0.72, bench(1, true)), kingBento(108, 190, 1.9, { arm: [20, -40], hold: box(-3, -26, 26, 32, CREAM) + l('M1 -20h16M1 -14h18M1 -8h12', STONE[2], 1.6) }), king(192, 190, 1.75)) },
      { half: 1, say: 'On the charge of ambition. Guilty.', who: 'King Bento', draw: () => half(court(h2, 52), face({ ...BENTO, brow: 'hard' }, 8, 32, 156)) },
      { half: 1, say: 'Guilty! Guilty! Ooh, guilty!', who: 'The parrots', draw: () => half(cape(h2, H, 53, SKY, 1), l('M-4 150H176', STONE[1], 10), parrot(38, 144, 1.7, 2, 0, 1), parrot(86, 144, 1.7, 0, 0, 1), parrot(134, 144, 1.7, 1, 0, 1)) },
      { half: 1, say: 'I sentence you to go and find out what it was that you wanted. It\'s a stiff one. I\'d get on with it.', who: 'King Bento', draw: () => half(court(h2, 54), face({ ...BENTO, brow: undefined }, 8, 32, 156, 1)) },
      { half: 1, cap: 'On Saturday he went to look at the wall. There were two of them on it. One was passing up the stones, and the other one was putting them in, and getting told.', draw: () => half(cape(h2, H, 55, ['#5d8fae', '#a9cbc6', '#f1e2bd']), [0, 1].map((r) => Array.from({ length: 5 - r }, (_, i) => f(`M${42 + r * 10 + i * 19} ${188 - r * 14}l1 -12q8 -3 17 1l-1 12Z`, STONE[(i + r) % 3])).join('')).join(''), man(26, 190, 1.6, { skin: '#7a4c34', c: STONE, hair: '#e6e0d4', arm: [22, -34] }), man(150, 190, 1.6, { flip: 1, skin: '#a5704c', c: LEAF, hair: '#e6e0d4', arm: [18, -44] })) },
      { move: 1, say: 'Exhibit A. The black queen takes the bishop. A piece for a piece. It\'s quite fair, and it\'s quite legal. And it\'s a mistake, I rather think. But you know, I\'ve gone off being sure.', who: 'King Bento', draw: () => wide(court(W, 57), face({ ...BENTO, brow: undefined }, 6, 26, 142), sheet(262, 104, 170, 112, [], { r: -3 }), at(262, 104, 1, serif('19... Qxe4', 0, -8, 34, INK, ' font-weight="700"') + at(0, 46, 0.68, scales(0, 0, 1, 7)), ' rotate(-3)')) }] },
  ];
};

const WORLDS = lights('palmyre', [['#dcc79c', '#94805a'], ['#5a4a5c', '#30263a']], [
  ['sessions', false, [90, 52, 17, '#fff0d0'], ['#5a7f9c', '#a6bdb6', '#f0dcb2'], ['#5f8a86', '#46706f'], ['#7ea368', '#578555', '#386348', '#1f4238']],
  ['sheet', true, [280, 44, 11, '#f0e4d0'], ['#2b2c50', '#5f4c74', '#b07c84'], ['#44425f', '#31304c'], ['#4d6a56', '#365046', '#243a38', '#152628']],
  ['saturday', false, [200, 40, 20, '#fffbe0'], ['#4c97b8', '#9cd0cd', '#f3ecc6'], ['#5a9a90', '#40797a'], ['#98b56e', '#679358', '#43704b', '#28503f']],
  ['recess', false, [120, 116, 26, '#ffc98f'], ['#4a3f6e', '#b0637a', '#f2a87c'], ['#67506a', '#4b3a56'], ['#827a58', '#5c6350', '#3f4c45', '#263336']],
  ['verdict', true, [180, 46, 14, '#fff0c8'], ['#1b1a38', '#493a66', '#a05f74'], ['#352f50', '#25223e'], ['#46584e', '#304240', '#213033', '#141f25']],
]);
const palmq = `<path d="M-3 0Q2 -20 -1 -42L2 -43Q7 -20 4 0Z" fill="#6e402a"/><path d="M0 -43L-20 -56L-16 -49L-25 -50L-17 -44L-25 -39L-15 -39L-17 -32Z" fill="#437a52"/><path d="M0 -43L20 -56L17 -49L26 -50L18 -44L26 -39L16 -39L17 -32Z" fill="#2a5641"/><path d="M0 -43L-8 -64L-1 -59L3 -67L6 -59L12 -62Z" fill="#6fa36a"/>`;
const colp = `<path d="M-8 0V-4H8V0ZM-6 -4V-34H6V-4ZM-9 -34H9V-38H-9Z" fill="#efe2c8"/><path d="M2 -4V-34H6V-4ZM3 -34H9V-38H3Z" fill="#cbb891"/><path d="M-3 -6V-32M0 -6V-32" stroke="#95855f" stroke-width="1"/><path d="M-3 -40Q-5 -53 1 -55Q8 -53 6 -43Q5 -38 1 -38Z" fill="#cf4a3c"/><path d="M5 -53Q11 -52 9 -46L5 -48Z" fill="#191520"/><circle cx="4" cy="-51" r="1.300" fill="#f6ecd6"/>`;
const benchp = `<path d="M-17 -8H17V-4H-17ZM-14 -4H-9V0H-14ZM9 -4H14V0H9Z" fill="#9a5f3c"/><path d="M-17 -20H17V-12H-17ZM-15 -12h3v4h-3ZM12 -12h3v4h-3Z" fill="#6e402a"/><path d="M-3 -19l6 6m0 -6l-6 6" stroke="#e2b457" stroke-width="1.300"/>`;
const signp = `<path d="M-1.500 0V-26H1.500V0Z" fill="#6e402a"/><path d="M-14 -34H14V-20H-14Z" fill="#f6ecd6"/><path d="M-14 -34H14V-20H-14Z" fill="none" stroke="#6d3a56" stroke-width="2"/><path d="M-9 -29H9M-9 -25H4" stroke="#6d3a56" stroke-width="1.600"/>`;
const wallp = `<path d="M-18 0l1 -9h11v9ZM-5 0v-9h11v9ZM7 0v-9l10 1l1 8ZM-12 -10v-8l11 -1v9ZM0 -10v-9l11 2v7Z" fill="#cbb891"/><path d="M1 0v-9h5v9ZM13 0v-8.500l4 .5l1 8ZM-5 -10v-8.500l4 -.5v9Z" fill="#95855f"/>`;
const ferns = `<path d="M0 0Q-4 -16 -18 -18Q-10 -8 0 0ZM0 0Q4 -18 19 -17Q12 -6 0 0ZM0 0Q-8 -20 -2 -28Q6 -20 0 0ZM0 0Q-16 -4 -21 -3Q-10 3 0 0ZM0 0Q14 -5 21 -3Q12 3 0 0Z" fill="#437a52"/><path d="M0 0Q-2 -14 -2 -26M0 0Q8 -10 16 -15M0 0Q-8 -10 -15 -15" stroke="#6fa36a" stroke-width="1.300" fill="none"/>`;
const PROPS = [[prop(18, ferns, 1), 21, 25, 10], [prop(20, palmq, 1), 28, 56, 7], [prop(10, colp), 14, 47, 4], [prop(16, benchp), 18, 20, 4], [prop(17, wallp), 19, 19, 4], [prop(13, signp), 15, 30, 3]];
const HORIZON = 'M-10 230V150H172Q190 140 214 140Q236 128 262 132Q288 120 318 130Q350 124 376 134Q396 132 410 140V240H-10Z';
const beyond = (a, b) => `<path d="M-10 150H410V204H-10Z" fill="#2f6675" opacity=".55"/><path d="M20 158q9 -4 18 0t18 0M96 164q9 -4 18 0t18 0M210 160q9 -4 18 0t18 0M300 166q9 -4 18 0t18 0" stroke="#dfeae4" stroke-width="1.500" fill="none" opacity=".55"/><path d="M296 128V108H336V128ZM292 108L316 97L340 108ZM307 100Q307 86 316 85Q325 86 325 100Z" fill="${b}"/><path d="M302 126V111M309 126V111M316 126V111M323 126V111M330 126V111" stroke="${a}" stroke-width="2.600"/><path d="M316 85V74M307 77H325M307 77l-3 6h6ZM325 77l-3 6h6Z" stroke="${b}" stroke-width="1.500" fill="${b}"/><path d="M272 132Q275 116 271 104M271 104l-13 -3m13 3l-9 -9m9 9l1 -12m-1 12l11 -7m-11 7l13 1M366 132Q369 118 365 108M365 108l-12 -3m12 3l-8 -8m8 8l1 -11m-1 11l10 -6m-10 6l12 1" stroke="${b}" stroke-width="2.600" fill="none"/><path d="M60 149Q72 153 88 147L85 153H64ZM73 148V134Q84 140 85 147Z" fill="${b}"/>`;
const PLACES = places(`
The Last Corner | It's the bottom right-hand one. After that it's water.
Looking in a Cupboard | It's only the sky. It can't find something.
Guilty! | He says that to everybody. He said it to a chair.
A Quite Good Net | They'll have it off you in a minute. Sorry about this.
White Gloves | They wash them on a Sunday.
Thirty-Seven Counts | They're ever so neatly written.
Exhibit B | It's your crown. You can have it back after.
Exhibit C | It's another one of your crowns.
The Judge's List | You're on it. Everybody is.
Next Case | It's a goat. It's pleading.
All Rise | It's got a wasp on it.
A Long Way Up | There's a man under it somewhere.
Feather | It's been a very good year for the feather.
Stone | Go on. Hold it. You'll put it down again quite quickly.
What For? | He's thinking.
A Door That Shut | He had wanted that.
The Next One | There's always one.
Hat Check | It's mainly crowns. They give you a ticket.
Usher | He ushes.
The Whole Truth | It's a big book. There's a small one as well, for Fridays.
Nothing But | It's the small one.
Court Dog | He's got a view, but nobody's asked.
Low Wall | It's the weekend. There's somebody working on it.
Upside Down Stone | He's got a gift for it.
4417 | He sewed it on himself.
Blister | He's never told anyone. He keeps it under the desk.
Quite Sure | It's mostly the wig.
Wig Stand | There's nobody in it. It still makes you stand up straight.
A Slipped Rope | It was a perfectly good knot. It just thought it'd go.
All the Way Round | It took it three years. It stopped to look at things.
Boat, Home Again | She's called the Verdict. That was after.
Quite All Right | That's what he told them.
Fourteen Years Left | You can't just leave them lying about.
Only You Knew | That's plenty.
Up on the Hill | There's a chair there, with a good view of the wall.
Not on the List | He's got a hat. He's holding on to it.
Same Day Every Year | He brings a sandwich.
I Want It Back | It's got his name on.
Perch, Borrowed | She'll be all right in a moment.
Under Fourteen Handkerchiefs | It's this one. It's got a B on.
Objection | It was a good shot, too.
Overruled | It's only somebody's hat.
Tea, on the Lawn | They stopped the war for it. It's in the rules.
Ooh | They've learnt a new one.
A Stiff One | You're to find out what it was.
Passing Up the Flat One | No. The FLAT one.
Getting Told | He's having a lovely time.
Three Courses High | It's hardly leaning at all.
Not Guilty? | He's trying it out. It's a funny shape in the beak.
The Bench | It says "What For?" over the door now. They had to do it in chalk.`);

const bai = (skin, c, c2) => f('M-15 -30L-13 -78Q0 -86 13 -78L17 -30Q0 -25 -15 -30Z', c[0]) + f('M4 -83Q11 -81 13 -78L17 -30Q12 -27 7 -28Z', c[1]) + f('M-6 -82L1 -58L9 -82Z', CREAM) + l('M-14 -48H16', GOLD[0], 3) + dot(2, -95, 11, skin) + dot(8, -96, 1.5, INK) + l('M4 -89h7', INK, 1.4) + f('M-12 -92Q-16 -112 2 -113Q18 -112 14 -98Q2 -104 -4 -100L-6 -84Q-13 -84 -12 -92Z', '#ece6da') + l('M-9 -90h5M-10 -96h6', STONE[2], 1.5) + f('M-15 -107L-12 -118L17 -118L20 -107Q2 -112 -15 -107Z', c2[0]);
const WAR = {
  army: {
    foot: { gait: 'march', body: bai('#7a4c34', PLUM, PLUM) + l('M12 -72L30 -66', PLUM[1], 7) + dot(32, -66, 4.4, CREAM) + l('M32 -30V-124', WOOD[1], 3) + `<ellipse cx="42" cy="-128" rx="15" ry="7" fill="none" stroke="${WOOD[2]}" stroke-width="3" transform="rotate(-16 42 -128)"/>` + f('M28 -124Q34 -92 48 -94Q58 -104 56 -131Q42 -120 28 -124Z', CREAM, 0.35) + l('M30 -118Q44 -112 56 -124M33 -108Q46 -102 55 -114M38 -98Q47 -94 53 -104M36 -122Q38 -104 45 -95M46 -122Q46 -106 48 -94M53 -126Q54 -110 50 -96', CREAM, 1.5), legs: [[-6, -32, 32, 8, '#efe6d2'], [8, -32, 32, 8, '#c9b996']] },
    second: { gait: 'march', body: bai('#a5704c', LEAF.slice(1), LEAF.slice(2)) + l('M12 -72L30 -74', LEAF[2], 7) + dot(32, -74, 4.4, CREAM) + l('M32 -66V-108', WOOD[0], 4) + box(20, -124, 26, 18, WOOD[1]) + box(17, -126, 6, 22, GOLD[0]) + box(43, -126, 6, 22, GOLD[0]), legs: [[-6, -32, 32, 8, '#efe6d2'], [8, -32, 32, 8, '#c9b996']] },
    flag: (s) => l('M0 0V-150', WOOD[2], 3.4) + f(`M0 -150Q24 ${-157 - s * 4} 58 ${-149 + s * 3}V${-101 + s * 3}Q24 ${-109 - s * 3} 0 -102Z`, PLUM[0]) + at(29, -107 - s, 0.66, scales(0, 0, 1, s * 4)), dust: '#cbb891' },
  stone: ({ pawn, ring, ball, box, part, drum, M, V, pole }) => { const o = [pawn(), part(0.185, M(-0.04, 1.02, 0, 0, 0, 0.12), 1, 0, Math.PI * 2, 0, 1.65)]; for (let j = 0; j < 3; j++) [-1, 1].forEach((q) => o.push(drum(0.035, 0.035, 0.1, M(-0.04 + j * 0.01, 1.0 - j * 0.085, q * 0.175, Math.PI / 2, 0, Math.PI / 2), 1))); o.push(box(0.03, 0.2, 0.13, M(0.2, 0.74, 0, 0, 0, 0.16), 1), ring(0.19, 0.022, M(0, 0.48, 0, Math.PI / 2, 0, 0), 1), pole(V(0.12, 0.1, 0.34), V(0.2, 1.4, 0.36), 0.024), ring(0.17, 0.022, M(0.26, 1.5, 0.36, Math.PI / 2 - 0.3, 0, 0), 2)); for (let i = 0; i < 5; i++) { const a = (i / 5) * 6.28; o.push(pole(V(0.26 + Math.cos(a) * 0.17, 1.5, 0.36 + Math.sin(a) * 0.17), V(0.3, 1.17, 0.36), 0.009)); } o.push(ring(0.12, 0.01, M(0.28, 1.37, 0.36, Math.PI / 2, 0, 0), 3), pole(V(0.1, 0.52, -0.34), V(0.2, 0.98, -0.32), 0.026), drum(0.085, 0.085, 0.24, M(0.21, 1.03, -0.32, 0, Math.PI / 2, Math.PI / 2), 2), ring(0.088, 0.016, M(0.21, 1.03, -0.22, 0, 0, 0), 3), ring(0.088, 0.016, M(0.21, 1.03, -0.42, 0, 0, 0), 3)); return o; },
  mat: [[0.062, 0.036, 0.05], [0.255, 0.15, 0.2], [1, 0.78, 0.42], [0.066, 0.056, 0.082], 0.4], best: 'kbr',
  lines: ['They\'ve served us with something, sir. It\'s a paper. It says we\'ve been served.', 'Six of our men are in nets. They say it\'s very fair.', 'You\'ve got to put your hand up before you charge.', 'I\'ve been let off with a caution. The caution was a hammer.', 'The parrots have found us guilty. We hadn\'t started.', 'It\'s lit up again. No bang. I keep on waiting for the bang.', 'We attacked at dawn. They\'d like to know who says it was dawn.', 'Harris is a witness now. He\'s got a room and an egg.', 'They\'re fining us. It\'s sixpence for each man on the grass.', 'Venn told the truth, sir. He told the whole of it. We were there all night.', 'They\'ve got a feather and a stone. We\'re about the same as a stone.', 'It\'s Saturday. They\'ve all gone home. There\'s only an old boy mending a wall.', 'We gave him a hand with the wall. He\'s got no idea, has he?', 'They charge in the most beautiful order. It\'s alphabetical.', 'I objected. It was sustained. I\'ve never been so happy.', 'We\'ve knocked the hats off the front row. They\'ve adjourned to find them.', 'They\'ve asked for a recess. I said yes. I didn\'t know what it was. It\'s cake.', 'It\'s the courthouse. The steps go up and up. You feel that you did it, by the top.', 'It\'s the bailiffs-in-chief. They\'ve got the big net.', 'He\'s up there. He\'s put his wig on. All of us stood up. We were on our stomachs, and we stood up.'],
};
const AIR = { n: 26, tones: ['#ffe9c0', '#f2cfd2'], born(p, w, h, first, rnd) { p.w = w; p.h = h; p.x = rnd(0, 1) * w; p.y = rnd(0.02, 0.24) * h; p.r = rnd(0.1, 0.3) * w; p.gap = rnd(5, 17); p.t0 = rnd(0, 17); p.k = Math.floor(rnd(0, 3)); }, move(p, dt) { p.t0 += dt; if (p.t0 > p.gap) { p.t0 = 0; p.x = Math.random() * p.w; p.gap = 6 + Math.random() * 14; } }, draw(g, p, u) { const c = p.t0; if (c > 0.9) return; const q = c < 0.07 ? c / 0.07 : c < 0.16 ? 1 - (c - 0.07) * 6 : c < 0.24 ? 0.46 + (c - 0.16) * 5 : Math.max(0, 0.86 * (1 - (c - 0.24) / 0.66)); g.globalAlpha = 0.055 * q; for (let i = 0; i < 4; i++) { g.beginPath(); g.ellipse(p.x + (i - 1.5) * p.r * 0.36, p.y + (i % 2) * p.r * 0.12, p.r * (1 - i * 0.16), p.r * (0.34 - i * 0.05), 0, 0, 6.3); g.fill(); } } }; // sheet lightning, and never a sound out of it
const call = (tone, k) => { [0, 0.34, 0.68].forEach((d) => { tone({ freq: 210, dur: 0.1, type: 'triangle', gain: 0.05, delay: d, slide: 0.6 }); tone({ freq: 1100, dur: 0.04, noise: true, gain: 0.03, delay: d }); }); tone({ freq: 300, dur: 1.9, noise: true, gain: 0.018, delay: 1.2, slide: 0.5 }); const squawk = (d, q) => { tone({ freq: 620 * q, dur: 0.13, type: 'sawtooth', gain: 0.01, delay: d, slide: 1.5 }); tone({ freq: 900 * q, dur: 0.2, type: 'sawtooth', gain: 0.009, delay: d + 0.15, slide: 0.55 }); }; if (k > 0.3) squawk(2.9, 1); if (k > 0.55) { squawk(3.5, 1.2); squawk(3.9, 0.88); } if (k > 0.8) { squawk(4.4, 1.08); tone({ freq: 210, dur: 0.12, type: 'triangle', gain: 0.05, delay: 5.1, slide: 0.6 }); } }; // three with the gavel; the sea; and the parrots, going over the verdict
const LAND = { name: 'Palmyre Point', queen: 'King Bento Laurel, the Judge', worlds: WORLDS, places: PLACES, seat: bench, seatW: 112, home: 'The Bench', kind: 'palmyre', props: PROPS, horizon: HORIZON, beyond, war: WAR, air: AIR, call };

return { LAND, STORY: PALMYRE };
})();

export const LAND40 = (() => {
// The fortieth land: Khar Amun, where the palace is under the sand and the only thing on top is the chimneys. Queen Safiya, an orchard on lamps, and a very long notebook.

const SAND = ['#f3d596', '#e3b469', '#c48a45', '#8f5c30'], DAY = ['#3f8fa6', '#8fc3b6', '#f0dfae'], EARTH = ['#5a3c33', '#442c2a', '#301f22', '#1f1519'], TEAL = ['#3d9a94', '#25686b', '#174549'], BRASS = ['#e6b955', '#a9782c'], LAMP = '#ffd98a', TILE = ['#efe0c0', '#c9b185'], GREEN = ['#7fae62', '#4c7f4d', '#2f5a40'], RED = ['#c25a3e', '#8a3a2c'], CREAM = '#f5e9cc', INK = '#17131a';
const SAFIYA = { skin: 3, hair: 'braid', tint: 'black', head: ['coronet', BRASS, TEAL], chest: ['robe', TEAL, BRASS] };
const DIGGER = { skin: 4, hair: 'none', tint: 'black', beard: 'short', head: ['hood', SAND.slice(1), TEAL], chest: ['jerkin', SAND.slice(2), RED] };
const NAT = { skin: 2, hair: 'none', tint: 'white', old: 1, soft: 1, beard: 'goatee', specs: 1, round: 1, chest: ['shirt', TILE, EARTH] };

const chimney = (x, y, s, i = 0, c = SAND) => at(x, y, s, f('M-7 0L-5 -30H5L7 0Z', [TILE, RED, TILE][i % 3][0]) + f('M1 -30H5L7 0H2Z', [TILE, RED, TILE][i % 3][1]) + box(-7, -33, 14, 4, BRASS[1]) + (i % 3 === 0 ? f('M-8 -33L0 -44L8 -33Z', TEAL[1]) + l('M-4 -34v-3M4 -34v-3', BRASS[1], 1.6) : i % 3 === 1 ? f('M-5 -33q-6 -9 1 -13t12 -6l1 6q-10 3 -4 13Z', BRASS[1]) : l('M-3 -33v-5M3 -33v-5', RED[1], 3)) + f('M-15 2Q-4 -7 6 -3T18 2Z', c[1]));
const smoke = (x, y, s) => at(x, y, s, [[0, 0, 4], [3, -9, 6], [-1, -21, 8], [6, -34, 10]].map(([a, b, r], i) => dot(a, b, r, CREAM, 0.5 - i * 0.1)).join(''));
const dunes = (w, h, seed = 3, sky = DAY, night) => bands(w, h * 0.7, sky, seed) + (night ? scatter(0, 0, w, h * 0.5, Math.round(w / 4), seed, () => dot(0, 0, 0.9, '#fff3d2', 0.9)) : dot(w * 0.8, h * 0.2, h * 0.09, '#fff6d6')) + [[0.6, 0], [0.72, 1], [0.86, 0]].map(([q, i], j) => { const a = night ? [SAND[3], '#6b4630', '#54382c'] : [SAND[2], SAND[1], SAND[0]]; return f(`M-4 ${h * (q + 0.05)}Q${w * (0.24 + j * 0.1)} ${h * (q - 0.12)} ${w * (0.44 + j * 0.07)} ${h * q}Q${w * (0.7 + j * 0.05)} ${h * (q + 0.08)} ${w + 4} ${h * (q - 0.04)}V${h + 4}H-4Z`, a[j]) + l(`M${w * (0.24 + j * 0.1)} ${h * (q - 0.035)}Q${w * (0.34 + j * 0.08)} ${h * (q - 0.03)} ${w * (0.44 + j * 0.07)} ${h * q}`, a[Math.max(0, j - 1)], 2.4, 0.7); }).join('');
const lampp = (x, y, s = 1) => at(x, y, s, glow(0, 9, 34, LAMP, 0.32) + l('M0 -14V0', INK, 1.5) + f('M-9 4Q-8 -2 0 -3Q8 -2 9 4Z', BRASS[1]) + f('M-7 4H7Q6 14 0 15Q-6 14 -7 4Z', LAMP));
/** Under it all: a tiled hall with a barrel roof, and its own lamps. */
const under = (w, seed = 4) => { let o = box(0, 0, w, 204, EARTH[2]) + scatter(0, 0, w, 30, Math.round(w / 14), seed, () => dot(0, 0, 2, EARTH[1])); o += f(`M-4 168V64Q${w * 0.5} ${w > 200 ? -10 : 0} ${w + 4} 64V168Z`, TILE[1]) + f(`M-4 168V84Q${w * 0.5} ${w > 200 ? 12 : 20} ${w + 4} 84V168Z`, TILE[0]); const n = Math.round(w / 29); o += Array.from({ length: n }, (_, i) => box(i * 29 + 2, 112, 25, 25, i % 2 ? TEAL[0] : TEAL[1]) + f(`M${i * 29 + 14.500} 115l9 9.500l-9 9.500l-9 -9.500Z`, i % 2 ? BRASS[0] : CREAM)).join('') + box(0, 108, w, 3, BRASS[1]) + box(0, 138, w, 3, BRASS[1]) + box(0, 168, w, 36, EARTH[0]) + box(0, 168, w, 4, BRASS[1]); return o + (w > 200 ? lampp(w * 0.2, 54) + lampp(w * 0.8, 54) : lampp(w * 0.16, 62, 0.8)); };
const tree = (x, y, s, i = 0) => at(x, y, s, box(-3, -22, 6, 22, EARTH[0]) + dot(-9, -30, 11, GREEN[1]) + dot(9, -31, 11, GREEN[2]) + dot(0, -39, 12, GREEN[0]) + dot(6, -36, 8, GREEN[1]) + [[-10, -30], [2, -42], [10, -28], [-1, -29], [6, -36]].map(([a, b]) => dot(a, b, 2.5, i % 2 ? '#e59a3c' : RED[0])).join(''));
const digger = (x, y, s, o = {}) => man(x, y, s, { skin: '#a5704c', c: SAND.slice(2), legs: EARTH[1], hair: null, hat: f('M-13 -30Q-15 -60 0 -62Q15 -60 13 -30Q8 -26 0 -27Q-9 -26 -13 -30Z', SAND[1]) + f('M3 -62Q15 -60 13 -30Q10 -27 6 -27Z', SAND[2]) + f('M-9 -50H9V-34H-9Z', '#a5704c') + l('M-12 -43H12', BRASS[1], 2.4) + dot(-4.6, -43, 5, BRASS[0]) + dot(4.6, -43, 5, BRASS[0]) + dot(-4.6, -43, 3.3, '#8fd6d2') + dot(4.6, -43, 3.3, '#8fd6d2') + f('M-10 -37Q0 -33 10 -37V-28Q0 -24 -10 -28Z', RED[0]), ...o });
const spade = l('M0 24V-30M-5 -31H5', EARTH[1], 3) + f('M-6 22H6V34Q0 42 -6 34Z', '#b9c2c0');

/** What there is to see of the palace. k = 0 … 1. The rest's the other way. */
function buried(k = 1, lit = false) {
  const g = lit ? LAMP : '#3a2c2c', W = 30 + k * 66; let o = f(`M${-W - 14} 4Q${-W * 0.6} ${-13 - k * 9} ${-W * 0.1} ${-12 - k * 5}T${W + 14} 4Z`, SAND[1]);
  const r = 10 + k * 21, Y = -9 - k * 4;
  if (k > 0.55) o += [-1, 1].map((q) => f(`M${q * W * 0.55 - 14} ${Y + 5}Q${q * W * 0.55 - 14} ${Y - 13} ${q * W * 0.55} ${Y - 15}Q${q * W * 0.55 + 14} ${Y - 13} ${q * W * 0.55 + 14} ${Y + 5}Z`, TILE[0]) + f(`M${q * W * 0.55} ${Y - 15}Q${q * W * 0.55 + 14} ${Y - 13} ${q * W * 0.55 + 14} ${Y + 5}H${q * W * 0.55 + 6}Q${q * W * 0.55 + 8} ${Y - 10} ${q * W * 0.55} ${Y - 15}Z`, TILE[1]) + l(`M${q * W * 0.55 - 13} ${Y - 3}h27`, TEAL[0], 3) + l(`M${q * W * 0.55} ${Y - 15}v-6`, BRASS[0], 2)).join('');
  o += f(`M${-r} ${Y + 7}Q${-r - 2} ${Y - r * 0.9} 0 ${Y - r * 1.2}Q${r + 2} ${Y - r * 0.9} ${r} ${Y + 7}Z`, TEAL[0]) + f(`M0 ${Y - r * 1.2}Q${r + 2} ${Y - r * 0.9} ${r} ${Y + 7}H${r * 0.4}Q${r * 0.55} ${Y - r} 0 ${Y - r * 1.2}Z`, TEAL[1]) + l(`M${-r * 0.55} ${Y + 6}Q${-r * 0.5} ${Y - r * 0.8} 0 ${Y - r * 1.2}M${-r} ${Y - 1}H${r}`, BRASS[0], 1.5) + (k > 0.25 ? [-0.6, -0.2, 0.2, 0.6].map((q) => dot(q * r, Y - r * 0.32, 1.6 + k * 1.3, g)).join('') : dot(0, Y - 5, 2.4, g)) + l(`M0 ${Y - r * 1.2}v-8`, BRASS[0], 2.2) + f(`M-6 ${Y - r * 1.2 - 8}a6 6 0 0 1 12 0Z`, BRASS[0]) + l(`M-9 ${Y - r * 1.2 - 8}h18`, BRASS[1], 1.6);
  const n = 2 + Math.round(k * 9), R = rng(31); R(); const spots = Array.from({ length: n }, (_, i) => { const q = -0.94 + (i + 0.5) * (1.88 / n); return [q * W, -2 - (1 - Math.abs(q)) * (6 + k * 5), 0.5 + R() * 0.24 + k * 0.32, i]; }).filter(([x]) => Math.abs(x) > r * 0.55 || k < 0.2);
  o += spots.map(([x, y, s, i]) => chimney(x, y, s, i) + (lit || i % 3 === 1 ? smoke(x + 2, y - 47 * s, s * 0.55) : '')).join('');
  if (k > 0.8) o += l(`M${-W * 0.24} -14V-92`, EARTH[1], 1.8) + f(`M${-W * 0.24} -92q-14 -5 -28 1v20q14 -6 28 0Z`, RED[0]) + at(-W * 0.24 - 14, -79, 1, f('M-6 0a6 6 0 0 1 12 0Z', LAMP) + l('M-9 0.500h18M0 -8v-2.500M-6 -6l-2 -2M6 -6l2 -2', CREAM, 1.3)) + l(`M${W * 0.36} -12v-16h11`, BRASS[1], 4) + dot(W * 0.36 + 13, -28, 4.6, BRASS[0]) + dot(W * 0.36 + 14, -28, 2.6, '#8fd6d2');
  o += f(`M${-W - 16} 5Q${-W * 0.5} ${-7 - k * 3} -8 1T${W * 0.5} -3T${W + 16} 5Z`, SAND[0]) + f(`M${-W * 0.2} 5Q${W * 0.3} -8 ${W + 16} 5Z`, SAND[1]) + f(`M-6 3v-11q6 -6 12 0v11Z`, EARTH[2]) + f(`M-4 3v-9q4 -4 8 0v9Z`, g) + l('M-9 4H9', BRASS[1], 2);
  return at(0, 0, 0.97, o);
}

const KHAR = (panel) => {
  const W = 360, H = 200, h2 = 172, wide = (...p) => panel(W, ...p), half = (...p) => panel(h2, ...p);
  const queen = (x, y, s, o = {}) => man(x, y, s, { skin: '#b57d55', c: TEAL, hair: INK, dress: 1, hat: f('M-10 -53L-11 -63L-5 -58L0 -66L5 -58L11 -63L10 -53Z', BRASS[0]), ...o });
  const book = (x, y, s, r = 0) => at(x, y, s, f('M-54 -32Q-28 -40 0 -32Q28 -40 54 -32V34Q28 26 0 34Q-28 26 -54 34Z', EARTH[0]) + f('M-50 -30Q-27 -38 0 -30V30Q-27 22 -50 30Z', CREAM) + f('M0 -30Q27 -38 50 -30V30Q27 22 0 30Z', TILE[0]) + l([-20, -13, -6, 1, 8, 15].map((d) => `M-44 ${d}q20 -5 38 0M6 ${d}q20 -5 ${d === 15 ? 18 : 38} 0`).join(''), '#7d6a55', 1.5), r ? ` rotate(${r})` : '');
  return [
    { id: '40-open', at: 39001, title: 'Khar Amun', opening: true, page: [
      { cap: 'There wasn\'t a kingdom. There was sand, and it went up and down, and that was the end of it. Except that there were chimneys. There were hundreds, sticking up out of the dunes, and they were smoking. You could smell somebody\'s bread.', draw: () => wide(dunes(W, H, 3), at(228, 146, 0.92, buried(1, true)), chimney(34, 158, 0.9, 1), smoke(38, 116, 0.6), chimney(326, 176, 1.1, 0), smoke(328, 124, 0.7), king(96, 190, 1.55)) },
      { half: 1, cap: 'He put his ear to one of them. There was a tram going by. Then he heard violins, a good many of them, and they weren\'t together.', draw: () => half(dunes(h2, H, 4), chimney(118, 176, 2.6, 2), king(58, 186, 2.1, { arm: [18, -36] })) },
      { half: 1, cap: 'Something got hold of his boot.', draw: () => half(dunes(h2, H, 5), f('M-4 150Q80 128 176 152V204H-4Z', SAND[0]), f('M58 -4H100L104 150H60Z', '#4a5f7a') + f('M56 96H106L108 146Q136 150 142 164H56Z', EARTH[1]) + f('M56 146H140L142 164H56Z', EARTH[2]), f('M20 178Q26 150 56 140Q70 136 74 144Q62 148 58 156Q72 152 76 160Q64 162 60 170Q48 186 34 186Z', '#a5704c') + f('M14 188Q18 168 32 164L46 184Q34 192 14 188Z', SAND[2])) },
      { half: 1, say: 'You\'re standing on the skylight.', who: 'A digger, up to the neck in it', draw: () => half(dunes(h2, H, 6), face(DIGGER, 8, 32, 156), f('M-4 186Q40 168 90 180T176 176V204H-4Z', SAND[0])) }] },
    { id: '40-under', at: 39200, title: 'Under it', page: [
      { cap: 'It went down nine floors. There were streets. There were orchards, with lamps where the sun would have been, and somebody went round and turned them down at bedtime. There were apricots. The trams had bells on, and they had all been given names.', draw: () => wide(box(0, 0, W, H, EARTH[2]), f('M-4 -4H364V12Q270 22 180 10T-4 18Z', SAND[1]), [[18, 62], [82, 124], [146, 188]].map(([a, b], i) => box(8, a + 6, 344, b - a - 10, i % 2 ? '#6e8f86' : '#7d9a7a') + box(8, b - 8, 344, 5, BRASS[1]) + box(8, a + 6, 344, 10, EARTH[1])).join(''), [30, 76, 122, 168, 214, 260, 306].map((x, i) => tree(x + 8, 54, 0.6, i) + (i % 2 ? '' : lampp(x + 30, 36, 0.42))).join(''), at(120, 116, 0.86, box(-44, -34, 88, 28, RED[0]) + box(-44, -16, 88, 10, RED[1]) + box(-48, -38, 96, 5, CREAM) + [-34, -17, 0, 17].map((x) => box(x, -30, 13, 12, LAMP) + dot(x + 6, -22, 4, '#7a4c34')).join('') + dot(-26, -4, 5, INK) + dot(26, -4, 5, INK) + l('M0 -38l-8 -10', INK, 1.8)), l('M8 116H352', INK, 1.4), [230, 258, 286, 318].map((x, i) => man(x, 116, 0.72, { skin: ['#a5704c', '#b57d55', '#7a4c34', '#c99068'][i], c: [TEAL, SAND.slice(2), RED, TEAL][i], hair: INK, dress: i % 2 })).join(''), [36, 66, 96, 126, 156, 186].map((x, i) => at(x, 180, 0.62, man(0, 0, 1, { skin: ['#a5704c', '#b57d55', '#7a4c34'][i % 3], c: [RED, TEAL, SAND.slice(2)][i % 3], hair: INK, arm: [14, -34] }) + at(15, -36, 1, f('M-8 5q-6 -8 2 -10q8 -4 14 2q-2 9 -16 8Z', '#a85a30') + l('M-14 -8L12 6', INK, 1.2)))).join(''), at(260, 180, 0.9, tree(-24, 0, 0.8, 1) + tree(4, 0, 0.8) + tree(32, 0, 0.8, 1)), l('M210 146V200M222 146V200' + [150, 158, 166, 174, 182].map((y) => `M210 ${y}h12`).join(''), BRASS[1], 2)) },
      { half: 1, say: 'We like it. It\'s never too hot, and nobody drops in.', who: 'Queen Safiya', draw: () => half(under(h2, 12), face(SAFIYA, 8, 32, 156)) },
      { half: 1, say: 'Why did you go down?', who: 'Bram', draw: () => half(under(h2, 13), bust(11, 'think', 8, 30, 156)) },
      { half: 1, say: 'We were told to look after something. My family got the whole desert for it. I must say that we thought it was a funny sort of present.', who: 'Queen Safiya', draw: () => half(under(h2, 14), face(SAFIYA, 8, 32, 156, 1)) }] },
    { id: '40-orchestra', at: 39400, title: 'The orchestra', page: [
      { half: 1, cap: 'There was a concert. It was the school. They played one tune, and they all began it at the same time, and after that it was every man for himself. She had tears in her eyes. It may have been the oboe.', draw: () => half(under(h2, 21), [30, 66, 104, 142].map((x, i) => man(x, 186 - (i % 2) * 5, 1.5, { skin: ['#a5704c', '#b57d55', '#7a4c34', '#c99068'][i], c: [RED, TEAL, SAND.slice(2), TEAL][i], hair: INK, arm: [12, -32], hold: i % 2 ? l('M0 8L10 -24', INK, 3.4) + dot(-1, 10, 3.500, BRASS[0]) : f('M-7 5q-6 -8 2 -10q8 -4 14 2q-2 9 -16 8Z', '#a85a30') + l('M-14 -9L14 7', INK, 1.3) })).join('')) },
      { half: 1, say: 'What\'s it called?', who: 'Bram', draw: () => half(under(h2, 22), bust(11, 'idle', 8, 30, 156)) },
      { cap: 'It was called the Lunch Song. It was very old, and nobody knew what the words meant. It went, "He\'s brought his own, he\'s brought his own, and she\'s only got a cake." You sang it to babies.', draw: () => wide(under(W, 23), at(180, 92, 1, box(-110, -44, 220, 84, CREAM) + l([-26, -19, -12, -5, 2].map((y) => `M-98 ${y}H98`).join(''), '#8d7a60', 1) + [[-80, -9], [-58, -13], [-38, -16], [-16, -9], [6, -5], [28, -13], [50, -19], [72, -9]].map(([x, y]) => `<ellipse cx="${x}" cy="${y}" rx="4.600" ry="3.400" fill="${INK}" transform="rotate(-18 ${x} ${y})"/>` + l(`M${x + 4} ${y}v-18`, INK, 1.5)).join('') + serif('he\u2019s brought his own', 0, 25, 17, EARTH[1], ' font-style="italic"')), queen(52, 188, 1.55), king(306, 188, 1.5)) },
      { half: 1, say: 'Who told you to look after something?', who: 'Bram', draw: () => half(under(h2, 24), bust(11, 'think', 8, 30, 156)) },
      { half: 1, say: 'It isn\'t a something. It\'s a someone. You\'d better come and meet him. He\'s been dead for three hundred years, but he\'s very good company.', who: 'Queen Safiya', draw: () => half(under(h2, 25), face(SAFIYA, 8, 32, 156)) }] },
    { id: '40-witness', at: 39600, title: 'The witness', page: [
      { cap: 'There was a little room, right at the bottom. It had a bed, and a desk, and a lamp that somebody kept filled. There was a sign on the desk to say that he\'d just stepped out. It had been a joke of his. They\'d left it up.', draw: () => wide(box(0, 0, W, H, EARTH[1]), glow(214, 84, 120, LAMP, 0.2), box(0, 168, W, 36, EARTH[2]), at(76, 170, 1, box(-52, -26, 104, 14, TEAL[1]) + box(-52, -34, 26, 12, CREAM) + l('M-50 0V-40M50 0V-26', EARTH[3], 5)), at(224, 170, 1, box(-56, -52, 112, 7, '#8a5f3f') + l('M-48 0V-46M48 0V-46', EARTH[3], 5) + box(-30, -72, 44, 20, CREAM) + serif('back soon', -8, -59, 9.5, INK) + f('M26 -52h20l-3 -7h-14Z', BRASS[1]) + f('M29 -59h14q2 -16 -7 -22q-9 6 -7 22Z', LAMP)), at(224, 170, 1.05, l('M-10 0V-26M14 0V-26M-14 -26H18M14 -26V-58', '#6b4a33', 4)), Array.from({ length: 8 }, (_, i) => box(296 + (i % 4) * 14, 60 + Math.floor(i / 4) * 40, 11, 32, [RED[1], TEAL[1], '#8a5f3f', TEAL[2]][i % 4])).join(''), box(288, 92, 66, 4, '#6b4a33'), box(288, 132, 66, 4, '#6b4a33')) },
      { half: 1, say: 'His name was Nathaniel. He was only there to do the candles. And he saw all of it, and then he heard that people were being given countries. So he ran for it. He came here, and he asked us to hide him. Nobody else had thought to ask.', who: 'Queen Safiya', draw: () => half(box(0, 0, h2, H, EARTH[1]), glow(86, 90, 100, LAMP, 0.2), face(SAFIYA, 8, 32, 156)) },
      { half: 1, cap: 'So they had hidden him. They\'d done it properly. They\'d put the whole kingdom on top.', draw: () => half(box(0, 0, h2, H, EARTH[2]), f('M-4 -4H176V24Q90 40 -4 26Z', SAND[1]), Array.from({ length: 5 }, (_, i) => box(20 + i * 6, 40 + i * 25, 132 - i * 12, 20, i === 4 ? LAMP : EARTH[0]) + (i < 4 ? Array.from({ length: 6 - i }, (_, j) => dot(34 + i * 6 + j * 20, 50 + i * 25, 3, LAMP, 0.7)).join('') : '')).join(''), man(86, 158, 0.42, { skin: '#d9a882', c: EARTH, hair: '#e6e0d4' })) },
      { half: 1, say: 'And did he tell you?', who: 'Bram', draw: () => half(box(0, 0, h2, H, EARTH[1]), glow(86, 90, 100, LAMP, 0.2), bust(11, 'wow', 8, 30, 156)) },
      { half: 1, say: 'We never asked. It would have been rude. But he wrote it down.', who: 'Queen Safiya', draw: () => half(box(0, 0, h2, H, EARTH[1]), glow(86, 90, 100, LAMP, 0.2), face(SAFIYA, 8, 32, 156, 1)) }] },
    { id: '40-notebook', at: 39800, title: 'The notebook', page: [
      { cap: 'He\'d put in every single move. He\'d put in the weather. He\'d put in what everybody ate, and which candle was smoking, and who had coughed. It said, "It is the longest night. It has been snowing since the soup. He has mud up to his knees, and he is not sorry about it."', draw: () => wide(box(0, 0, W, H, '#6b4a33'), l('M0 60H360M0 130H360', EARTH[0], 2), book(180, 100, 2.1, -3), at(330, 40, 1, f('M-13 12h26l-4 -9h-18Z', BRASS[1]) + f('M-9 3h18q3 -20 -9 -28q-12 8 -9 28Z', LAMP)), glow(330, 30, 60, LAMP, 0.25)) },
      { half: 1, say: '"She put her chin on her hand. I have never seen her do that. I do not think that she has ever had to."', who: 'Nathaniel\'s notebook', draw: () => half(box(0, 0, h2, H, INK), glow(86, 110, 90, LAMP, 0.18), face(NAT, 8, 32, 156)) },
      { half: 1, say: '"I took him some more tea. He said thank you. It is the first time that anyone has said it to me in that room."', who: 'Nathaniel\'s notebook', draw: () => half(box(0, 0, h2, H, INK), glow(86, 110, 90, LAMP, 0.18), at(86, 120, 2, f('M-22 -14H18V2Q18 18 -2 18Q-22 18 -22 2Z', CREAM) + f('M6 -14H18V2Q18 18 -2 18Q8 10 6 -14Z', TILE[1]) + l('M18 -8q14 0 10 12q-4 6 -12 4', CREAM, 3.4) + `<ellipse cx="-2" cy="-14" rx="20" ry="4" fill="#8a4f2a"/>` + `<ellipse cx="-2" cy="22" rx="30" ry="4.500" fill="${TILE[1]}"/>` + l('M-8 -22q-5 -8 0 -14t0 -13M6 -22q-5 -8 0 -14t0 -13', CREAM, 1.8, 0.5))) },
      { half: 1, say: 'He never says who it was.', who: 'Bram', draw: () => half(box(0, 0, h2, H, EARTH[1]), glow(86, 90, 100, LAMP, 0.2), bust(11, 'think', 8, 30, 156)) },
      { half: 1, say: 'He does. It\'s on the last page. Somebody\'s torn it out, and it was him. He put, "I think that he had better be the one to say."', who: 'Queen Safiya', draw: () => half(box(0, 0, h2, H, EARTH[1]), glow(86, 90, 100, LAMP, 0.2), face(SAFIYA, 8, 32, 156)) }] },
    { id: '40-stars', at: 40000, title: 'The roof', page: [
      { cap: 'They fought in the sandstorm, because she said that you couldn\'t see to be frightened. You just hit what you bumped into. When it blew over, it was night, and it was perfectly quiet, and they\'d all got a little dune on their heads.', draw: () => wide(dunes(W, H, 51, ['#141a38', '#28305c', '#5a4a72'], 1), [30, 70, 112].map((x) => man(x, 184, 1.45, { skin: '#d9a882', c: ['#a8453a', '#7b2d2a'], hat: f('M-11 -42Q-13 -58 0 -58Q13 -58 11 -42L6 -45H-6Z', '#8f9599') + f('M2 -58Q13 -58 11 -42L6 -45Q8 -54 2 -58Z', '#6d747a') + f('M-9 -55Q-4 -63 1 -62Q7 -62 9 -55Q0 -58 -9 -55Z', SAND[0]) })).join(''), king(166, 188, 1.55), f('M156 98Q166 86 176 98Z', SAND[0]), [216, 256, 296, 334].map((x) => digger(x, 184, 1.45, { flip: 1, hold: spade, arm: [16, -30] }) + f(`M${x - 13} 98Q${x} 80 ${x + 13} 98Z`, SAND[0])).join('')) },
      { half: 1, say: 'Turn your lamps off a minute. All of you. Look up.', who: 'Bram', draw: () => half(dunes(h2, H, 52, ['#141a38', '#28305c', '#5a4a72'], 1), bust(11, 'idle', 8, 30, 156)) },
      { half: 1, cap: 'They weren\'t used to it. It was very big, and it hadn\'t got a ceiling. Some of the little ones held on to the ground. Somebody asked who went round and turned them down at bedtime.', draw: () => half(bands(h2, H, ['#0e1430', '#1c2550', '#3a3a68'], 53), scatter(0, 0, h2, 130, 90, 53, () => dot(0, 0, 0.9, '#fff3d2')) + scatter(0, 0, h2, 110, 9, 54, () => dot(0, 0, 1.7, '#fff3d2')), f('M-4 168Q80 146 176 166V204H-4Z', '#54382c'), [30, 62, 94, 126, 152].map((x, i) => man(x, 184, 1.05 - (i % 2) * 0.3, { skin: ['#a5704c', '#b57d55', '#7a4c34'][i % 3], c: [RED, TEAL, SAND.slice(2)][i % 3], hair: INK })).join('')) },
      { half: 1, say: 'I think we might have one evening a week. Up here. I think he\'d have liked to be asked out.', who: 'Queen Safiya', draw: () => half(dunes(h2, H, 54, ['#141a38', '#28305c', '#5a4a72'], 1), face(SAFIYA, 8, 32, 156)) },
      { half: 1, cap: 'They took his chair up. They put his sign on it. The school played, and there was a wind to play against, and it sounded a good deal better.', draw: () => half(dunes(h2, H, 55, ['#141a38', '#28305c', '#5a4a72'], 1), at(86, 184, 1.5, l('M-14 0V-28M14 0V-28M-17 -28H17M14 -28V-64M-14 -28', '#a5744f', 5) + box(-15, -44, 30, 16, CREAM) + serif('back soon', 0, -33, 6.6, INK))) },
      { move: 1, say: 'It\'s in the notebook. White\'s little pawn goes up one square. He\'s put, "It is a small, quiet move. The fire has gone down. She did that thing with her chin again."', who: 'Queen Safiya', draw: () => wide(under(W, 57), face(SAFIYA, 6, 26, 142), sheet(262, 104, 170, 112, [], { r: 3 }), at(262, 104, 1, serif('20. a3', 0, 0, 38, INK, ' font-weight="700"') + l('M-62 24q30 -5 56 0t64 0M-62 34q26 -5 44 0', '#8d7a60', 1.5) + f('M34 38a11 11 0 0 1 22 0Z', BRASS[0]) + l('M28 39h34M45 24v-4M34 29l-3 -3M56 29l3 -3', BRASS[1], 1.6), ' rotate(3)')) }] },
  ];
};

const WORLDS = lights('kharamun', [['#e2b56e', '#9a6a38'], ['#5a4660', '#2e2440']], [
  ['chimneys', false, [100, 44, 20, '#fff8dc'], ['#3a8fae', '#8cc7bd', '#f2e2b0'], ['#d9a860', '#c08c48'], ['#f0d08c', '#dfae62', '#c18744', '#8c5a30']],
  ['bread', false, [250, 112, 24, '#ffe2a0'], ['#8a6a78', '#dba077', '#f7d796'], ['#c48a5a', '#a56e48'], ['#ecc07a', '#d39a55', '#ad7440', '#74492f']],
  ['blowing', false, [190, 60, 15, '#f6dca4'], ['#a8713f', '#cf9a57', '#e8c17c'], ['#b47c45', '#98643a'], ['#d9a75f', '#bd8447', '#976137', '#623f2a']],
  ['under', true, [70, 48, 12, '#f2ead8'], ['#0f1530', '#25305e', '#5d4c74'], ['#4a3f5c', '#352e4a'], ['#7f6150', '#624840', '#463335', '#2b2128']],
  ['evening', true, [290, 40, 18, '#fff4d4'], ['#0b1636', '#1f3a68', '#4f6f8c'], ['#3b4560', '#2a334c'], ['#8d7a66', '#6a5a54', '#4a4046', '#2a2733']],
]);
const dunq = `<path d="M-24 0Q-10 -15 2 -10Q14 -5 24 0Z" fill="#f3d596"/><path d="M2 -10Q14 -5 24 0H0Q7 -5 2 -10Z" fill="#c48a45"/><path d="M-14 -3q7 -5 12 -4" stroke="#e3b469" stroke-width="1.500" fill="none"/>`;
const chq = (a, b, top) => `<path d="M-7 0L-5 -28H5L7 0Z" fill="${a}"/><path d="M1 -28H5L7 0H2Z" fill="${b}"/><path d="M-7 -31H7V-27H-7Z" fill="#a9782c"/>${top}<path d="M-15 2Q-4 -7 6 -3T18 2Z" fill="#e3b469"/>`;
const cowl = chq('#efe0c0', '#c9b185', '<path d="M-8 -32L0 -43L8 -32Z" fill="#25686b"/><circle cx="3" cy="-50" r="4" fill="#f5e9cc" opacity=".6"/><circle cx="0" cy="-59" r="5.500" fill="#f5e9cc" opacity=".35"/>');
const pots = chq('#c25a3e', '#8a3a2c', '<path d="M-4 -31v-6M3 -31v-6" stroke="#8a3a2c" stroke-width="3.600"/><circle cx="5" cy="-44" r="3.600" fill="#f5e9cc" opacity=".6"/><circle cx="8" cy="-53" r="5" fill="#f5e9cc" opacity=".35"/>');
const sky40 = `<path d="M-13 0L-9 -8H11L15 0Z" fill="#a9782c"/><path d="M-10 -1L-7 -6.500H0V-1ZM2 -1V-6.500H9L12 -1Z" fill="#ffd98a"/><path d="M-20 2Q-12 -4 -6 1ZM8 2Q16 -4 22 2Z" fill="#e3b469"/>`;
const peri = `<path d="M-2.500 0V-24Q-2.500 -30 4 -30H9V-25H5Q3 -25 3 -23V0Z" fill="#a9782c"/><path d="M8 -32H12V-23H8Z" fill="#e6b955"/><path d="M12 -30.500V-24.500" stroke="#8fd6d2" stroke-width="2.200"/><path d="M-12 2Q-2 -6 12 2Z" fill="#e3b469"/>`;
const datep = `<path d="M-3 0Q2 -22 -2 -44H2Q6 -22 4 0Z" fill="#8f5c30"/><path d="M0 -45Q-12 -58 -24 -42Q-14 -46 -10 -40Q-6 -46 0 -45ZM0 -45Q12 -58 24 -42Q14 -46 10 -40Q6 -46 0 -45Z" fill="#4c7f4d"/><path d="M0 -45Q-10 -62 -20 -56Q-9 -54 0 -45ZM0 -45Q8 -62 19 -57Q9 -54 0 -45ZM0 -45Q-12 -40 -13 -28Q-5 -36 0 -45Z" fill="#7fae62"/><path d="M4 -40v8M7 -40v6" stroke="#c25a3e" stroke-width="2.600"/>`;
const PROPS = [[prop(22, dunq), 26, 16, 10], [prop(11, cowl), 15, 62, 7], [prop(11, pots), 15, 56, 6], [prop(18, datep, 1), 24, 58, 5], [prop(18, sky40), 21, 10, 3], [prop(10, peri), 13, 33, 2]];
const HORIZON = 'M-10 230V136Q40 112 78 130Q120 150 168 132Q214 112 252 130Q296 150 344 128Q380 114 410 124V240H-10Z';
const beyond = (a, b) => `<path d="M58 125Q70 132 66 150Q90 144 120 145Q98 140 78 130Q68 124 58 125ZM236 124Q250 132 244 150Q272 144 300 145Q276 142 252 130Q244 125 236 124Z" fill="${b}" opacity=".6"/>${[[28, 126], [104, 143], [150, 138], [190, 125], [216, 121], [286, 144], [318, 140], [356, 123], [388, 119]].map(([x, y], i) => `<path d="M${x - 3} ${y + 4}V${y - 9 - (i % 3) * 3}h6v${13 + (i % 3) * 3}Z" fill="${b}"/><path d="M${x - 4} ${y - 9 - (i % 3) * 3}h8v-2.500h-8Z" fill="${b}"/><circle cx="${x + 3}" cy="${y - 17 - (i % 3) * 3}" r="2.600" fill="${a}" opacity=".6"/><circle cx="${x + 7}" cy="${y - 24 - (i % 3) * 3}" r="3.800" fill="${a}" opacity=".4"/>`).join('')}`;
const PLACES = places(`
Up and Down | It's all like this.
Chimney | It's number nine, Orange Street. They're having bread.
Listen Here | It's a tram.
On the Skylight | You're in somebody's bath.
Hand | It lets go if you say sorry.
Up to the Neck | He's not stuck. He's on duty.
Periscope | Wave.
Nine Floors | Mind the first step. It's all of them.
Orange Street | They've each got a lamp and a tree.
Bedtime | There's a man goes round and turns the sun down.
Doris | She's the number two tram.
Horace | He's the number four. He's a bit slow on the bends.
Never Too Hot | It's never anything. You can get rather fond of that.
Nobody Drops In | You did.
A Funny Sort of Present | It's a desert. They sent a thank you letter.
Back Row of the Violins | They're a page behind. They're very happy.
The Oboe | He's trying his best. You can hear him trying.
The Lunch Song | You know the tune. Everybody does. You can't think why.
Only Got a Cake | She'd have swapped.
Grit | It's in the sandwiches. That's how they got the name.
A Glass Hill | It was lightning. You can see your face in it.
Somebody's Washing | It's got a hole dug specially.
Sand, Coming | It's that brown bit. You've got ten minutes.
Sand, Here | Shut your mouth.
Sand, Gone | It's put the hill somewhere else.
A Very Good Lid | It took them forty years.
At the Bottom | It's a little room. He's only stepped out.
Lamp, Filled | They do it on Sundays. They say good morning to him.
Did the Candles | Nobody looks at the man who does the candles.
He Ran for It | He'd got the wrong shoes on.
He Asked | Nobody else had thought to.
Rude to Pry | It's three hundred years, and they never did.
Who Coughed | It was the ambassador.
Since the Soup | It was leek.
Chin on Her Hand | She'd never had to.
More Tea | He said thank you.
A Torn Page | He did it himself. He was ever so neat.
Ink Stain | It's a very good shape. It's a duck.
Who's That? | Sorry. Are you one of mine?
A Little Dune on Your Head | It suits you.
Lamps Off | Just for a minute.
No Ceiling | Hold on to something.
Who Lights Them? | They're going to write and ask.
One Evening a Week | It's Wednesdays. Bring a rug.
His Chair | Nobody sits in it. There's a cat.
Something to Play Against | The oboe's come into its own.
Sand Angel | It was the queen. She looked round first.
Shooting Star | They all said sorry to it.
Breakfast Outdoors | They've got hats on. They're taking it very seriously.
The Palace | It goes down. They've cut a window in the top.`);

const dig = (c) => f('M-16 -32L-14 -74Q0 -84 14 -74L18 -32Q0 -26 -16 -32Z', c[0]) + f('M4 -81Q11 -79 14 -74L18 -32Q12 -28 7 -28Z', c[1]) + l('M-15 -46H17', EARTH[0], 5) + box(-2, -50, 8, 8, BRASS[0]) + f('M-13 -78Q-16 -108 2 -112Q20 -108 18 -78Q10 -72 2 -72Q-6 -72 -13 -78Z', SAND[1]) + f('M5 -112Q20 -108 18 -78Q13 -74 8 -73Z', SAND[2]) + f('M-7 -100H15V-84H-7Z', '#7a4c34') + l('M-12 -93H18', EARTH[0], 3) + dot(0, -93, 6.4, BRASS[0]) + dot(12, -93, 6.4, BRASS[1]) + dot(0, -93, 4.3, '#8fd6d2') + dot(12, -93, 4.3, '#8fd6d2') + dot(-1, -95, 1.3, '#fff') + dot(11, -95, 1.3, '#fff') + f('M-9 -87Q4 -81 17 -87V-76Q4 -70 -9 -76Z', RED[0]);
const WAR = {
  army: {
    foot: { gait: 'march', body: dig(SAND.slice(2)) + l('M12 -70L32 -62', SAND[3], 7) + dot(34, -61, 4.4, '#7a4c34') + l('M22 -40L46 -84', EARTH[1], 3.6) + f('M40 -84L52 -78L60 -96Q58 -106 50 -104Z', '#c3cccb') + f('M46 -81L52 -78L60 -96Q59 -102 56 -104Z', '#8a9595'), legs: [[-6, -34, 34, 9, EARTH[1]], [8, -34, 34, 9, EARTH[2]]] },
    second: { gait: 'march', body: dig(TEAL) + l('M12 -70L32 -80', TEAL[1], 7) + dot(34, -80, 4.4, '#7a4c34') + l('M34 -36V-112', EARTH[1], 3.6) + l('M16 -104Q34 -122 54 -104', '#c3cccb', 5) + f('M-22 -76H-10V-44H-22Z', RED[1]) + f('M-24 -82H-8V-76H-24Z', BRASS[1]), legs: [[-6, -34, 34, 9, EARTH[1]], [8, -34, 34, 9, EARTH[2]]] },
    flag: (s) => l('M0 0V-150', EARTH[1], 3.4) + f(`M0 -150Q24 ${-157 - s * 4} 56 ${-149 + s * 3}V${-101 + s * 3}Q24 ${-109 - s * 3} 0 -102Z`, RED[0]) + f(`M0 -119Q24 ${-126 - s * 3} 56 ${-118 + s * 3}V${-101 + s * 3}Q24 ${-109 - s * 3} 0 -102Z`, SAND[1]) + at(28, -121 - s, 1, f('M-12 0a12 12 0 0 1 24 0Z', LAMP) + l('M0 -17v-5M-12 -12l-4 -4M12 -12l4 -4', CREAM, 2)), dust: '#e3b469' },
  stone: ({ pawn, ring, ball, box, part, drum, M, V, pole }) => [pawn(), part(0.185, M(-0.02, 1.0, 0, 0, 0, 0.05), 2, 0, Math.PI * 2, 0, 1.9), drum(0.18, 0.23, 0.13, M(-0.02, 0.86, 0), 2, 1), ring(0.165, 0.016, M(0, 1.05, 0, Math.PI / 2, 0, 0), 1), ...[-1, 1].flatMap((q) => [drum(0.068, 0.068, 0.06, M(0.165, 1.05, q * 0.075, 0, q * -0.25, Math.PI / 2), 1), drum(0.05, 0.05, 0.03, M(0.195, 1.05, q * 0.083, 0, q * -0.25, Math.PI / 2), 3)]), box(0.09, 0.09, 0.2, M(0.14, 0.93, 0, 0, 0, -0.2), 0), ring(0.2, 0.03, M(0, 0.5, 0, Math.PI / 2, 0, 0), 2), pole(V(0.12, 0.2, 0.34), V(0.2, 1.12, 0.34), 0.024), drum(0.02, 0.11, 0.2, M(0.215, 1.26, 0.34, 0, 0, -0.08, 0.3, 1, 1), 1), box(0.03, 0.12, 0.2, M(0.208, 1.13, 0.34, 0, 0, -0.08), 1), drum(0.08, 0.08, 0.3, M(-0.25, 0.68, 0.1, 0, 0, 0.12), 2), drum(0.08, 0.08, 0.3, M(-0.25, 0.68, -0.1, 0, 0, 0.12), 2), ring(0.083, 0.014, M(-0.24, 0.78, 0.1, Math.PI / 2, 0.12, 0), 3), ring(0.083, 0.014, M(-0.24, 0.78, -0.1, Math.PI / 2, 0.12, 0), 3)],
  mat: [[0.074, 0.055, 0.034], [0.31, 0.225, 0.135], [0.62, 0.95, 0.9], [0.096, 0.07, 0.044], 0.72], best: 'pbr',
  lines: ['There\'s nobody here, sir. There\'s only the washing.', 'The ground\'s got periscopes.', 'They come up behind you. And in front of you. One came up in my tent, and he said sorry.', 'I\'ve got sand in places I didn\'t know that I\'d got.', 'We\'ve captured a chimney.', 'It says "Mind the skylight." It said, sir. We were standing on it.', 'We dug a trench. It was a kitchen.', 'You can hear them practising. It\'s the violins that get you.', 'They only come out after dark. They keep on looking up, and then they go in again.', 'Harris went down on the tram. He says that there are apricots.', 'It\'s coming. The brown thing. Hold on to somebody.', 'I\'ve been fighting this man for an hour. It\'s Venn.', 'The hill\'s moved, and it\'s taken our flag.', 'They\'ve dug right under us. The whole camp\'s gone down a yard. It\'s cosier.', 'They\'ve sent a basket up. It\'s got a string on, and there\'s a pie in it.', 'I\'ve got the lamp, and they\'ve got the goggles. We\'ve had a look at one another.', 'We shouted down the pipe for them to surrender. They said to try the next pipe.', 'It\'s only a lid, sir. The palace is under it. It\'s nine floors, and there\'s a door for each.', 'They\'re the queen\'s own. They dug her front steps. They\'re not going to let us walk on them.', 'She\'s come up. She\'s put a hand over her eyes. She says that it\'s very bright, and could we be quick?'],
};
const AIR = { n: 110, tones: ['#ffe6ae', '#e8bd74', '#fff6dc'], born(p, w, h, first, rnd) { p.w = w; p.h = h; p.x = rnd(-0.05, 1.05) * w; p.y = Math.pow(rnd(0, 1), 0.7) * h; p.v = rnd(90, 230); p.a = rnd(0, 6); p.len = rnd(5, 15); p.star = Math.random() < 0.34; p.sx = rnd(0, 1) * w; p.sy = rnd(0, 0.3) * h; }, move(p, dt, wind, u) { p.a += dt * 4; const t = (performance.now() / 1000) % 26; p.q = t < 9 ? Math.sin((t / 9) * Math.PI) : 0; p.s = t > 10 ? Math.min(1, (t - 10) / 3, (26 - t) / 3) : 0; p.x += (p.v * (0.3 + p.q) + wind * 20) * u * dt; p.y += Math.sin(p.a) * 14 * u * dt; if (p.x > p.w * 1.06) { p.x = -10 * u; p.y = Math.pow(Math.random(), 0.7) * p.h; } }, draw(g, p, u) { if (p.q > 0.02) { g.globalAlpha = 0.5 * p.q * p.z; g.lineWidth = 1.4 * u * p.z; g.beginPath(); g.moveTo(p.x, p.y); g.lineTo(p.x - p.len * u, p.y - Math.sin(p.a) * 2 * u); g.stroke(); } if (p.star && p.s > 0) { g.globalAlpha = p.s * (0.45 + 0.4 * Math.sin(p.a * 0.5)); g.beginPath(); g.arc(p.sx, p.sy, 0.9 * u * p.z, 0, 6.3); g.fill(); } } }; // it blows, and then it's over, and somebody's been round and lit the stars
const call = (tone, k) => { tone({ freq: 5200, dur: 2.6, noise: true, gain: 0.009, slide: 0.7 }); tone({ freq: 2600, dur: 1.4, noise: true, gain: 0.006, delay: 1.1, slide: 1.3 }); if (k > 0.3) { [0, 0.22].forEach((d) => tone({ freq: 1320, dur: 0.5, type: 'sine', gain: 0.012, delay: 2.4 + d })); tone({ freq: 86, dur: 1.5, type: 'sawtooth', gain: 0.008, delay: 2.5, slide: 1.2 }); } if (k > 0.5) [[0, 262], [0.32, 294], [0.64, 330], [0.96, 262], [1.6, 262], [1.92, 294], [2.24, 330], [2.56, 262], [3.2, 349], [3.6, 330], [4, 262]].forEach(([d, q], i) => { tone({ freq: q, dur: 0.34, type: 'triangle', gain: 0.011, delay: 4 + d }); tone({ freq: q * 1.012, dur: 0.36, type: 'sawtooth', gain: 0.0035, delay: 4.05 + d + (i % 3) * 0.05 }); if (k > 0.8) tone({ freq: q * 0.496, dur: 0.4, type: 'square', gain: 0.003, delay: 4.12 + d }); }); }; // sand on glass; a tram; and the school, all beginning at the same time
const LAND = { name: 'Khar Amun', queen: 'Queen Safiya Khar, the Buried', worlds: WORLDS, places: PLACES, seat: buried, seatW: 114, home: 'The Palace Under the Sand', kind: 'kharamun', props: PROPS, horizon: HORIZON, beyond, war: WAR, air: AIR, call };

return { LAND, STORY: KHAR };
})();

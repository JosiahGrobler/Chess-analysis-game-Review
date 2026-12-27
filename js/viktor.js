// Viktor, the man across the board: a drawn portrait whose face reacts to your moves.
// One pose, many expressions: brows, lids, gaze, mouth and head tilt. (Markup here is constants only.)

const SKIN = '#d3a07c', SKIN_D = '#ad7859', HAIR = '#262930', GREY = '#8d929b', BEARD = '#30333b', LIP = '#8f5346', INK = '#17191e';
let uid = 0;

/** One eye: h = how far the lids are open (0 = shut). */
function eye(x, h, dx = 0, dy = 0) {
  if (h <= 0.6) return `<path d="M${x - 9} 67 Q${x} ${70 + h} ${x + 9} 67" fill="none" stroke="${INK}" stroke-width="2.6" stroke-linecap="round"/>`;
  const id = `ve${++uid}`;
  const d = `M${x - 9} 68 Q${x - 1} ${68 - h * 1.75} ${x + 9} 67 Q${x} ${68 + h * 1.15} ${x - 9} 68Z`;
  return `<clipPath id="${id}"><path d="${d}"/></clipPath><g class="vk-eye"><path d="${d}" fill="#efeae2"/><g clip-path="url(#${id})"><g class="vk-look"><circle cx="${x + dx}" cy="${67 + dy}" r="4.9" fill="#4a6470"/><circle cx="${x + dx}" cy="${67 + dy}" r="2.5" fill="${INK}"/><circle cx="${x + dx + 1.6}" cy="${65.4 + dy}" r="1.1" fill="#fff"/></g></g><path d="M${x - 9.5} 68 Q${x - 1} ${68 - h * 1.85} ${x + 9.5} 67" fill="none" stroke="${INK}" stroke-width="2.4" stroke-linecap="round"/></g>`;
}
const eyes = (l, r, dx, dy) => eye(65, l, dx, dy) + eye(95, r == null ? l : r, dx, dy);
/** Brows from three heights each: outer, middle, inner (negative = higher). */
const brow = (o, m, i, side) => { const X = side < 0 ? [53, 63, 74] : [107, 97, 86]; return `<path d="M${X[0]} ${56 + o} Q${X[1]} ${51 + m} ${X[2]} ${56 + i}" fill="none" stroke="${HAIR}" stroke-width="4.8" stroke-linecap="round"/>`; };
const brows = (l, r = l) => brow(...l, -1) + brow(...r, 1);
const lips = (d) => `<path d="${d}" fill="none" stroke="${LIP}" stroke-width="3.4" stroke-linecap="round"/>`;
const teeth = (d, inner = '') => `<path d="${d}" fill="#5a2a26"/>${inner}<path d="${d}" fill="none" stroke="${LIP}" stroke-width="2.4" stroke-linejoin="round"/>`;
const frown = `<path d="M77 53 V59 M83 53 V59" stroke="${SKIN_D}" stroke-width="1.8" stroke-linecap="round"/>`;
const forehead = `<path d="M66 44 Q80 40 95 44 M69 49 Q80 46 92 49" fill="none" stroke="${SKIN_D}" stroke-width="1.6" stroke-linecap="round"/>`;

const MOODS = {
  idle: { f: eyes(4.6) + brows([0, 0, 0]) + lips('M70 100 Q80 102 90 100') },
  think: { tilt: -4, f: eyes(4, 4.4, 3, -2.6) + brows([1, 2, 3], [-3, -7, -4]) + lips('M72 101 Q80 98 88 100') },
  wink: { tilt: 4, f: eyes(4.6, 0) + brows([-1, -4, -1], [2, 3, 3]) + lips('M70 99 Q82 107 92 97') },
  happy: { tilt: 2, f: eyes(3.4) + brows([0, -3, -1]) + teeth('M68 97 Q80 101 92 97 Q89 108 80 108 Q71 108 68 97Z', '<path d="M70 98.5 Q80 102 90 98.5 L88.5 102 Q80 104.5 71.5 102Z" fill="#f1ece4"/>') },
  star: { tilt: -3, f: forehead + eyes(5.2) + brows([-3, -8, -4]) + teeth('M65 95 Q80 100 95 95 Q92 111 80 111 Q68 111 65 95Z', '<path d="M67.5 97 Q80 101.5 92.5 97 L90.5 102.5 Q80 105.5 69.5 102.5Z" fill="#f1ece4"/>') },
  cool: { tilt: 5, f: eyes(3, 3.4) + brows([1, 1, 2], [-3, -8, -3]) + lips('M70 101 Q84 105 93 95') },
  oops: { tilt: 5, f: frown + eyes(2.2, 1.8) + brows([-1, 1, 4]) + teeth('M67 97 Q80 94 93 97 L92 104 Q80 107 68 104Z', '<path d="M68.5 98 Q80 95.5 91.5 98 L91 103 Q80 105.5 69 103Z" fill="#f1ece4"/><path d="M74 96.5 V104 M80 96 V105 M86 96.5 V104 M68 100.5 H92" stroke="#b9aea2" stroke-width="1"/>') },
  shock: { f: forehead + eyes(8.2, 8.2, 0, 0) + brows([-5, -11, -6]) + '<ellipse cx="80" cy="102" rx="6.5" ry="7.5" fill="#4a201e" stroke="' + LIP + '" stroke-width="2.4"/>' },
  sad: { tilt: 3, drop: 5, f: frown + eyes(0) + brows([3, 1, -2]) + lips('M70 104 Q80 97 90 104') },
  sleep: { tilt: 8, drop: 4, f: eyes(0) + brows([2, 2, 2]) + lips('M73 101 Q80 102 87 101') },
};
export const MOOD_NAMES = Object.keys(MOODS);

/** The portrait as SVG markup. */
export function portraitSvg(mood = 'idle') {
  const m = MOODS[mood] || MOODS.idle;
  return `<svg class="vk vk-${mood}" viewBox="22 3 116 124" preserveAspectRatio="xMidYMin slice" aria-hidden="true">
  <path d="M4 164 Q8 132 50 122 H110 Q152 132 156 164Z" fill="#1f232b"/><path d="M110 122 Q152 132 156 164 H96Z" fill="#171a20"/>
  <path d="M56 108 H104 V134 Q80 148 56 134Z" fill="#474d59"/><path d="M86 108 H104 V134 Q95 139 84 141Z" fill="#383d47"/><path d="M56 121 Q80 132 104 121" fill="none" stroke="#5a616e" stroke-width="2"/>
  <path d="M50 122 L42 130 L66 164 H80Z" fill="#2c313b"/><path d="M110 122 L118 130 L94 164 H80Z" fill="#242832"/>
  <g class="vk-head"><g transform="translate(0 ${m.drop || 0}) rotate(${m.tilt || 0} 80 112)">
    <path d="M47 64 Q38 60 40 72 Q42 84 50 84ZM113 64 Q122 60 120 72 Q118 84 110 84Z" fill="${SKIN_D}"/>
    <path d="M46 60 Q46 26 80 26 Q114 26 114 60 L112 88 Q109 112 80 121 Q51 112 48 88Z" fill="${SKIN}"/>
    <path d="M94 28 Q114 34 114 60 L112 88 Q109 112 80 121 Q101 104 101 82 Q104 62 94 28Z" fill="${SKIN_D}" opacity=".55"/>
    <path d="M80 62 Q79 72 74.5 80 Q80 85 87 81 Q84 72 84 62Z" fill="${SKIN_D}" opacity=".75"/>
    <path d="M46.5 72 Q50 88 58 91 Q68 85 80 87.5 Q92 85 102 91 Q110 88 113.5 72 L112.5 92 Q109 118 80 128 Q51 118 47.5 92Z" fill="${BEARD}"/>
    <path d="M70 113 Q80 117 90 113 L87 124 Q80 127 73 124Z" fill="${GREY}" opacity=".55"/>
    <path d="M42 68 Q34 24 72 14 Q112 4 119 40 Q121 56 117 70 L113 72 Q113 52 106 41 Q88 45 66 36 Q50 44 47 72Z" fill="${HAIR}"/>
    <path d="M42 68 Q39 50 45 38 Q46 54 47 72ZM117 70 Q120 54 117 42 Q113 52 113 72Z" fill="${GREY}"/>
    <path d="M56 27 Q74 14 98 18 M66 32 Q84 24 108 31" fill="none" stroke="#3d424d" stroke-width="2.4" stroke-linecap="round"/>
    ${m.f}
  </g></g></svg>`.replace(/(\d\.\d)00/g, '$1');
}

/** Live portrait: set an expression for a while, then settle back. */
export class Guide {
  constructor(root, { rest = 'idle' } = {}) {
    this.root = root; this.rest = rest; this.mood = null; this.timer = 0; this.nap = 0;
    root.classList.add('viktor');
    this.set(rest);
  }

  set(mood, ms = 0) {
    clearTimeout(this.timer);
    this.root.innerHTML = portraitSvg(mood); // constants only, never user data
    this.mood = mood;
    this.root.dataset.mood = mood;
    if (ms) this.timer = setTimeout(() => this.set(this.rest), ms);
    this.awake();
  }

  /** Dozes off after a long quiet spell; any tap or mood wakes him. */
  awake() {
    clearTimeout(this.nap);
    this.nap = setTimeout(() => { if (this.root.isConnected && this.mood === this.rest) this.set('sleep'); }, 90000);
  }

  /** Look toward a point on the screen. */
  look(x, y) {
    if (this.mood === 'sleep') this.set(this.rest);
    this.awake();
    const r = this.root.getBoundingClientRect();
    if (!r.width) return;
    const dx = x - (r.left + r.width / 2), dy = y - (r.top + r.height * 0.45);
    const d = Math.hypot(dx, dy) || 1, k = Math.min(1, d / 60);
    this.root.style.setProperty('--lx', `${(dx / d) * k * 3}px`);
    this.root.style.setProperty('--ly', `${(dy / d) * k * 1.8}px`);
  }

  stop() { clearTimeout(this.timer); clearTimeout(this.nap); }
}

// The battlefield: two armies that march, charge, fall back and break, drawn on one canvas. Every figure is a painted
// body on legs that really step. Rules are in war.js. No blood: whoever falls goes down in the dust.
import { onPole, bram } from './flags.js';
import { asleep } from './rest.js';
import { h } from './util.js';
import { still } from './fx.js';
import { sfx } from './sfx.js';
import { vistaSvg, AWAY } from './road.js';

const TAU = Math.PI * 2, rnd = (a, b) => a + Math.random() * (b - a), clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v)), mix = (a, b, k) => a + (b - a) * k;
const f = (d, c, o) => `<path d="${d}" fill="${c}"${o ? ` opacity="${o}"` : ''}/>`, l = (d, c, w) => `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`, dot = (x, y, r, c) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>`;
const crown = (x, y, s, c = '#e6bf6c') => `<path transform="translate(${x} ${y}) scale(${s})" d="M-9 6L-11 -6L-5 -1L0 -9L5 -1L11 -6L9 6Z" fill="${c}"/>`;

// ---------- the armies ----------
// body: drawn facing right, feet at y = 0. legs: [hip x, hip y, how long, how thick, colour] for each leg; gait: how they move.
const ASHLAR = {
  foot: { gait: 'march', body: l('M17 -118V-8', '#6b4a2f', 3) + f('M17 -134L12 -117H22Z', '#dfe6ea') + f('M-13 -40Q-15 -74 -9 -82H10Q16 -72 13 -40Z', '#9b2f33') + f('M3 -82H10Q16 -72 13 -40H4Q8 -62 3 -82Z', '#6e1f26') + l('M-12 -54H13', '#d9ae4e', 3) + f('M-8 -92H9V-82H-8Z', '#8d99a5') + dot(1, -94, 9.5, '#d9a98a') + f('M-11 -96Q-10 -112 1 -112Q12 -112 13 -96L17 -94H-15Z', '#c6d0d8') + f('M4 -112Q12 -112 13 -96L17 -94H6Q8 -104 4 -112Z', '#8794a2') + l('M-6 -74L-2 -56L15 -60', '#7d2429', 6.5) + f('M-20 -80Q-6 -86 8 -80V-58Q6 -44 -6 -38Q-18 -44 -20 -58Z', '#e6bf6c') + f('M-17 -77Q-6 -82 5 -77V-58Q3 -47 -6 -42Q-15 -47 -17 -58Z', '#b8443c') + crown(-6, -62, 0.72), legs: [[-5, -42, 42, 7, '#3a3f49'], [6, -42, 42, 7, '#4b515d']] },
  lead: { gait: 'gallop', big: 1.12, body: f('M-20 -78Q-52 -70 -56 -34Q-40 -48 -16 -52Z', '#8e2a2e') + f('M-40 -34Q-48 -50 -38 -60Q-10 -66 18 -60L34 -84L38 -94L43 -84L58 -72L55 -65L42 -68L34 -48Q32 -38 26 -34Q-10 -26 -40 -34Z', '#efe9dc') + f('M-40 -34Q-10 -26 26 -34Q32 -38 34 -48Q10 -40 -44 -44Z', '#c3baa8') + f('M36 -88Q20 -84 12 -61L22 -58Q26 -74 38 -80Z', '#a89c86') + l('M54 -66L30 -56L6 -60', '#6b4a2f', 2.4) + f('M-14 -60H16L12 -52H-10Z', '#b8443c') + l('M2 -62L8 -40', '#3a3f49', 7) + f('M-12 -62Q-14 -88 -6 -96H8Q14 -86 10 -62Z', '#2f4a6b') + f('M2 -96H8Q14 -86 10 -62H3Z', '#213650') + dot(2, -106, 9, '#d9a98a') + f('M-6 -104Q2 -92 11 -104Q10 -92 2 -91Q-5 -92 -6 -104Z', '#5d3f2a') + crown(2, -117, 1) + l('M8 -84L26 -98', '#2f4a6b', 6.5) + f('M25 -96L30 -140L34 -146L36 -140L31 -95Z', '#e6edf2') + l('M22 -98L36 -94', '#e6bf6c', 3.4), legs: [[-32, -40, 40, 8, '#cfc6b4'], [-26, -40, 40, 8, '#efe9dc'], [20, -40, 40, 7.5, '#cfc6b4'], [26, -40, 40, 7.5, '#efe9dc']] },
  flag: (s) => l('M0 0V-150', '#6b4a2f', 3.4) + f(`M0 -150Q${16 + s * 4} ${-156 - s * 3} 32 -149T62 ${-148 + s * 3}V${-114 + s * 3}Q46 ${-118 + s * 4} 32 -114T0 -114Z`, '#b8443c') + crown(28, -131, 1.25),
  dust: '#cbb78e', shout: 'sfx',
};
const ARMIES = {
  delta: { // archers on stilts, in masks with a long filter
    foot: { gait: 'wade', shoots: '#d8cdb4', body: f('M-12 -74L-9 -118Q0 -126 10 -118L13 -74L4 -70L1 -90L-3 -70Z', '#2f5a48') + f('M2 -122Q8 -122 10 -118L13 -74L4 -70L2 -92Z', '#1d3f34') + l('M-9 -96L11 -92', '#c9a9cf', 3) + f('M-13 -122Q-17 -146 0 -148Q14 -147 13 -128Q2 -116 -13 -122Z', '#3f7752') + f('M2 -140L30 -127L3 -124Z', '#e2d8bd') + f('M2 -132L30 -127L3 -124Z', '#b3a684') + dot(5, -135, 3.2, '#8fd0ba') + l('M4 -108L32 -108', '#2f5a48', 5) + l('M28 -146Q54 -108 28 -70', '#7a5233', 3.4) + l('M28 -146L20 -108L28 -70', '#efe6d0', 1) + l('M-10 -126L-20 -100', '#7a5233', 5) + l('M-14 -130L-18 -124M-10 -132L-15 -126', '#f4ecf2', 2), legs: [[-5, -74, 74, 4, '#5b4030'], [6, -74, 74, 4, '#7a5a40']] },
    flag: (s) => l('M0 0V-150', '#5b4030', 3) + f(`M0 -150H40L${34 + s * 3} -132L40 -112H0Z`, '#1f4337') + [0, 72, 144, 216, 288].map((a) => `<path transform="translate(18 -131) rotate(${a})" d="M0 0Q-6 -6 0 -14Q6 -6 0 0Z" fill="#f4ecf2"/>`).join('') + dot(18, -131, 2.4, '#f2cf6a'), dust: '#9fc7b4' },
  even: { // everybody carries the same
    foot: { gait: 'march', step: true, body: f('M-34 -82H-10V-46H-34Z', '#a85a3c') + f('M-16 -82H-10V-46H-16Z', '#7c3f2b') + l('M-34 -70H-10M-34 -61H-10', '#f3e6cb', 3.6) + f('M-11 -40Q-14 -72 -8 -82H9Q15 -72 12 -40Z', '#d9c29a') + f('M3 -82H9Q15 -72 12 -40H4Z', '#a98d63') + l('M-9 -80L8 -56', '#6e3626', 3) + l('M-11 -52H12', '#6e3626', 3) + dot(1, -93, 9.5, '#c99a78') + f('M-10 -95H15L11 -106H-7Z', '#a85a3c') + f('M4 -106H11L15 -95H5Z', '#7c3f2b') + l('M22 -136V-6', '#5a4030', 3.4) + f('M18 -126L22 -146L26 -126L22 -120Z', '#c6d0d8') + l('M-2 -72L8 -58L22 -66', '#c0a67a', 6), legs: [[-5, -42, 42, 7, '#4a2f22'], [6, -42, 42, 7, '#6e4632']] },
    flag: () => l('M0 0V-150', '#5a4030', 3.4) + f('M0 -150H50V-112H0Z', '#f3e6cb') + f('M6 -142H44V-134H6ZM6 -128H44V-120H6Z', '#a85a3c'), dust: '#d2a27c' },
  steppe: { // no saddles, no reins
    foot: { gait: 'gallop', wide: 1.5, body: f('M-38 -34Q-46 -50 -34 -58Q-10 -62 16 -57L32 -80L36 -90L41 -80L56 -68L53 -61L40 -64L32 -46Q30 -36 24 -32Q-10 -24 -38 -34Z', '#7a4a2e') + f('M-38 -34Q-10 -24 24 -32Q30 -36 32 -46Q8 -36 -42 -42Z', '#54301f') + f('M34 -84Q20 -80 10 -57L20 -54Q24 -70 36 -76Z', '#2a1a14') + f('M-36 -56Q-58 -62 -70 -46Q-54 -50 -38 -44Z', '#2a1a14') + f('M-14 -56Q-22 -78 -10 -92Q4 -96 8 -80L6 -58L12 -40L6 -38L-4 -54Z', '#a34a2c') + f('M0 -94Q6 -92 8 -80L6 -58L12 -40L8 -39L0 -58Z', '#742f1e') + dot(1, -101, 9, '#9a6a4a') + f('M-9 -103Q-8 -114 3 -113Q12 -111 10 -102Q0 -108 -9 -103Z', '#1d1512') + f('M-7 -108Q-22 -106 -30 -90Q-18 -96 -6 -99Z', '#1d1512') + l('M4 -86L18 -92', '#a34a2c', 6) + l('M-6 -78L44 -112', '#6b4a33', 3) + f('M42 -114L56 -122L48 -107Z', '#dfe6ea'), legs: [[-30, -38, 38, 7.5, '#54301f'], [-24, -38, 38, 7.5, '#7a4a2e'], [18, -38, 38, 7, '#54301f'], [24, -38, 38, 7, '#7a4a2e']] },
    flag: (s) => l('M0 0V-150', '#5f412d', 3.4) + f(`M0 -150Q24 ${-156 - s * 4} 50 -147L42 -131L52 -113Q24 ${-120 + s * 4} 0 -112Z`, '#93452a') + '<g transform="translate(20 -131) scale(.62)">' + f('M-9 -20Q0 -26 9 -20L10 -8L5 10Q4 18 0 18Q-4 18 -5 10L-10 -8Z', '#efe6d0') + f('M-8 -11Q-4 -14 -3 -8Q-5 -4 -8 -7ZM8 -11Q4 -14 3 -8Q5 -4 8 -7Z', '#38261c') + '</g>', dust: '#dcb47e' },
  arches: { // the bridge guard: pikes twice as long as the men, and the front ones already lowered
    foot: { gait: 'march', step: true, wide: 1.15, body: l('M-34 -34L78 -96', '#6b5538', 3.2) + f('M76 -98L96 -106L82 -90Z', '#dfe6e6') + f('M-14 -36Q-17 -72 -9 -82H10Q17 -72 14 -36Z', '#4f6d7c') + f('M3 -82H10Q17 -72 14 -36H5Q9 -60 3 -82Z', '#344b58') + f('M-6 -78H6V-40L0 -34L-6 -40Z', '#dfe3e2') + l('M0 -70V-46M0 -64q5 -2 6 -6', '#4f6d7c', 2) + f('M-9 -36H13L14 -22H-13Z', '#2c414c') + dot(1, -92, 9.5, '#d9a98a') + f('M-18 -95Q-2 -118 21 -95Q10 -99 1 -98Q-8 -99 -18 -95Z', '#b4bfc1') + f('M4 -108Q14 -105 21 -95Q12 -98 6 -98Z', '#7f8c90') + l('M-6 -74L6 -58L24 -66', '#344b58', 6.5) + dot(25, -66, 3.6, '#d9a98a'), legs: [[-5, -34, 34, 7.5, '#2a343a'], [6, -34, 34, 7.5, '#3c4a52']] },
    flag: (s) => l('M0 0V-150', '#5a4a38', 3.4) + f(`M0 -150H46V${-108 + s * 2}L23 ${-118 + s * 3}L0 -108Z`, '#dfe3e2') + '<g transform="translate(20 -113) scale(.58)">' + f('M-15 -18Q-12 -30 2 -31Q5 -42 0 -47Q-2 -54 5 -55L21 -51L8 -50Q6 -46 8 -40Q10 -28 6 -20Q-2 -13 -15 -18Z', '#4f6d7c') + l('M1 -16V0', '#8a7a4c', 2) + '</g>', dust: '#c9cdb0' },
  hedge: { // foresters. Each pair of legs carries a piece of the hedge
    foot: { gait: 'march', wide: 1.1, body: f('M-15 -30Q-19 -74 -8 -84H8Q16 -74 13 -34Z', '#4f7236') + f('M2 -84H8Q16 -74 13 -34H5Q10 -60 2 -84Z', '#2f4a2b') + dot(1, -92, 9, '#c79068') + f('M-12 -90Q-13 -108 1 -113Q13 -108 12 -93Q5 -103 -3 -101Q-8 -98 -8 -84Z', '#3a5d2e') + f('M-1 -113Q-12 -122 -20 -116Q-12 -112 -6 -106Z', '#3a5d2e') + l('M-8 -132L-14 -30', '#7a5d44', 3.4) + f('M-8 -130Q-2 -142 6 -138Q8 -128 -4 -126Z', '#a9744a') + f('M4 -16Q-2 -30 4 -42Q-1 -56 8 -66Q8 -80 19 -80Q30 -84 33 -70Q41 -60 35 -48Q42 -34 35 -24Q32 -10 19 -13Q9 -8 4 -16Z', '#5f8a3f') + f('M22 -81Q31 -82 33 -70Q41 -60 35 -48Q42 -34 35 -24Q32 -10 19 -13Q32 -40 22 -81Z', '#34562c') + f('M10 -64q5 -6 10 0q-5 5 -10 0ZM8 -46q5 -6 10 0q-5 5 -10 0ZM12 -28q5 -6 10 0q-5 5 -10 0Z', '#a3c066') + dot(27, -58, 2, '#d9483b') + dot(29, -36, 2, '#d9483b') + dot(23, -22, 2, '#d9483b'), legs: [[-6, -36, 36, 7, '#3b2f25'], [5, -36, 36, 7, '#574536']] },
    flag: (s) => l('M0 0V-150', '#4f3b2c', 3.4) + f(`M0 -150Q24 ${-153 - s * 2} 48 ${-150 + s * 2}V${-112 + s * 2}Q24 ${-115 + s * 2} 0 -112Z`, '#f3efdf') + l('M8 -143H41V-119H14V-135H33V-127H22', '#4f7236', 3.6), dust: '#b9b878' },
  wreck: { // boat crews: oilskins, long hooks and tarred shields
    foot: { gait: 'march', body: l('M20 -2V-134Q20 -150 8 -148Q0 -146 2 -136', '#7a5a3c', 3.4) + f('M-14 -28Q-18 -72 -9 -84H9Q18 -72 14 -28Z', '#4f6a70') + f('M3 -84H9Q18 -72 14 -28H5Q10 -58 3 -84Z', '#32474d') + dot(1, -93, 9, '#c79068') + f('M-8 -90Q1 -78 10 -90Q10 -80 1 -78Q-7 -80 -8 -90Z', '#3a3230') + f('M-19 -92Q-12 -113 2 -113Q13 -112 15 -97L9 -99Q1 -103 -7 -99Z', '#c98a3c') + f('M4 -113Q13 -112 15 -97L9 -99Q9 -107 4 -113Z', '#8a5a24') + l('M-4 -74L8 -58L20 -68', '#32474d', 6.5) + '<ellipse cx="-7" cy="-56" rx="15" ry="19" fill="#1a1b21"/><ellipse cx="-8" cy="-57" rx="11.500" ry="15" fill="#2d2e36"/>' + l('M-18 -62Q-8 -58 3 -64M-18 -50Q-8 -47 3 -52', '#4a4a52', 1.6) + dot(-8, -57, 4, '#ffc766'), legs: [[-5, -34, 34, 9, '#26282f'], [6, -34, 34, 9, '#383a43']] },
    flag: (s) => l('M0 0V-150', '#6d533b', 3.4) + f(`M0 -150L54 ${-146 + s * 3}L42 ${-131 + s * 2}L54 ${-113 + s * 3}L0 -111Z`, '#1a1b21') + '<g transform="translate(21 -127) scale(1.150)">' + f('M-9 -9L0 -15L9 -9Z', '#c98a3c') + f('M-7 -9H7V7H-7Z', '#ffc766') + f('M0 5Q-6 0 0 -8Q6 0 0 5Z', '#fff4d2') + f('M-10 7H10V11H-10Z', '#c98a3c') + '</g>', dust: '#c9d6d4' },
  twain: { // half the shield each. They salute first, and they wait for you to salute back
    foot: { gait: 'march', step: true, body: l('M-10 -74L-26 -52', '#1e404b', 6.5) + f('M-13 -34Q-16 -70 -9 -82H9Q16 -70 13 -34Z', '#2f5d6b') + f('M3 -82H9Q16 -70 13 -34H5Q9 -58 3 -82Z', '#1e404b') + l('M-9 -80L11 -46', '#f1ead9', 4) + l('M-13 -46H13', '#c98f2c', 3) + dot(1, -92, 9.5, '#c79068') + f('M-10 -94Q-10 -110 1 -110Q12 -110 12 -94L6 -97H-4Z', '#a9b4b8') + f('M4 -110Q12 -108 12 -94L6 -97Q8 -104 4 -110Z', '#727e85') + f('M0 -110Q-6 -124 -18 -120Q-12 -110 -2 -108Z', '#e58ba5') + l('M8 -76L22 -84L14 -98', '#1e404b', 6.5) + dot(14, -98, 3.4, '#c79068') + l('M-26 -52L-32 -112', '#dfe6e6', 3.4) + l('M-30 -58L-21 -57', '#c98f2c', 3.4) + f('M20 -76V-22Q38 -34 38 -56V-72Q30 -78 20 -76Z', '#f2c14e') + f('M20 -76V-22Q24 -25 27 -29V-77Q23 -77 20 -76Z', '#f1ead9') + dot(32, -58, 3.4, '#c98f2c'), legs: [[-5, -36, 36, 7.5, '#22262c'], [6, -36, 36, 7.5, '#3c4148']] },
    flag: (s) => l('M0 0V-150', '#5a4a38', 3.4) + f(`M0 -150H44L${34 + s * 3} -131L44 -112H0Z`, '#f1ead9') + '<g transform="translate(18 -131) scale(1.02)">' + f('M-13 -14H-1V15Q-12 9 -13 -4Z', '#f2c14e') + f('M1 -14H13V-4Q12 9 1 15Z', '#4d6a80') + '</g>', dust: '#d9cfae' },
  vigil: { // the women of the watch, with rifles made for whales and a lamp for somebody else
    foot: { gait: 'march', wide: 1.15, body: l('M-46 -44L70 -86', '#5f4c3e', 5) + l('M-6 -60L82 -92', '#9aa5a9', 3.2) + f('M80 -95L98 -98L84 -87Z', '#dfe6e6') + f('M-22 -4Q-20 -34 -9 -48L-11 -78Q0 -86 11 -78L9 -48Q19 -34 21 -4Z', '#45404b') + f('M4 -82Q8 -81 11 -78L9 -48Q19 -34 21 -4H8Q11 -34 4 -82Z', '#2a2730') + f('M-12 -80Q0 -70 12 -80L13 -71Q0 -60 -13 -71Z', '#b04a3e') + dot(1, -92, 9, '#c79068') + f('M-10 -90Q-13 -106 1 -106Q13 -105 11 -93Q4 -100 -3 -98Q-6 -94 -6 -84Q-14 -80 -20 -84Q-12 -88 -10 -90Z', '#4a4246') + l('M8 -76L22 -64L34 -72', '#2a2730', 6.5) + dot(34, -72, 3.4, '#c79068') + l('M-8 -46L-14 -38', '#343b42', 2) + f('M-19 -38H-9L-10 -24H-18Z', '#f7d489') + dot(-14, -31, 11, '#f7d489', 0.22) + l('M-19 -38H-9M-18 -24H-10', '#343b42', 2.4), legs: [[-6, -12, 12, 7, '#1c1a20'], [7, -12, 12, 7, '#2f2c35']] },
    flag: (s) => l('M0 0V-150', '#4a5157', 3.4) + f(`M0 -150Q24 ${-155 - s * 3} 48 -150V-112Q24 ${-117 + s * 3} 0 -112Z`, '#9aa3a5') + '<circle cx="24" cy="-131" r="11" fill="none" stroke="#b39743" stroke-width="5"/><circle cx="23.500" cy="-131.500" r="11.500" fill="none" stroke="#e8d9a0" stroke-width="2.400"/>', dust: '#bcc6c4' },
  kilns: { // axemen in hoods, grey with ash. In the dark you only see the pipes
    foot: { gait: 'march', body: l('M26 -16L16 -132', '#6d5a45', 4) + f('M14 -132Q34 -148 40 -122Q30 -124 18 -112Z', '#a9b0b3') + f('M14 -132Q34 -148 40 -122Q37 -131 15 -124Z', '#dfe6e6') + f('M16 -128Q0 -136 -2 -118Q8 -120 17 -114Z', '#6f777b') + f('M-16 -30Q-20 -72 -10 -84H9Q18 -72 15 -30Z', '#6b6462') + f('M2 -84H9Q18 -72 15 -30H5Q11 -58 2 -84Z', '#4a4443') + l('M-15 -48H15', '#2e2a2a', 4) + f('M-15 -80Q-20 -112 0 -114Q17 -112 15 -80Q0 -72 -15 -80Z', '#77706c') + f('M6 -113Q17 -108 15 -80Q10 -77 6 -76Q12 -96 6 -113Z', '#4f4947') + f('M-3 -84Q-7 -103 5 -105Q15 -103 13 -86Q6 -80 -3 -84Z', '#c79068') + f('M-4 -92Q-4 -72 6 -68Q14 -72 13 -90Q6 -86 -4 -92Z', '#8c8b88') + dot(5, -96, 1.400, '#17191e') + dot(11, -96, 1.400, '#17191e') + l('M11 -86L22 -82', '#5d3b33', 2.400) + f('M20 -86H27L26 -78H21Z', '#5d3b33') + dot(23.500, -86, 3, '#f28a34') + dot(23.500, -86, 1.500, '#ffd27a') + l('M-6 -74L6 -58L22 -58', '#4a4443', 7) + dot(22, -58, 3.600, '#c79068'), legs: [[-6, -34, 34, 8.5, '#2a2526'], [6, -34, 34, 8.5, '#3d3636']] },
    flag: (s) => l('M0 0V-150', '#6d5a45', 3.4) + f(`M0 -150H48V${-114 + s * 2}L36 ${-121 + s * 2}L24 ${-110 + s * 2}L12 ${-121 + s * 2}L0 -112Z`, '#1c1819') + [[15, -130], [33, -130], [24, -141]].map(([x, y]) => `<path transform="translate(${x} ${y})" d="M0 -7Q7 -2 5 4Q0 9 -5 4Q-7 -2 0 -7Z" fill="#d9592a"/><path transform="translate(${x} ${y})" d="M0 -2Q4 0 3 4Q0 6 -3 4Q-4 0 0 -2Z" fill="#ffd27a"/>`).join(''), dust: '#8a7c72' },
  rookery: { // rooks, drilled in threes. They're after your orders, not your blood
    foot: { gait: 'wade', wide: 1.2, body: f('M-46 -30Q-34 -70 -6 -88Q-4 -112 16 -116Q34 -114 34 -96Q36 -52 10 -34Q-10 -24 -24 -32Z', '#2f3044') + f('M-46 -30Q-30 -66 -4 -74Q18 -66 10 -34Q-10 -24 -24 -32Z', '#191a26') + l('M-32 -42Q-14 -46 -2 -62M-26 -36Q-8 -38 4 -52M-18 -31Q-2 -32 9 -44', '#6e7396', 2) + f('M28 -112Q48 -108 64 -94Q44 -93 32 -94Z', '#8f8b98') + f('M32 -94Q44 -93 64 -94L46 -90Z', '#5f5c68') + dot(22, -103, 3.400, '#f3f4f8') + dot(23, -103, 1.700, '#12141a') + f('M52 -98H76V-80H52Z', '#f3f4f8') + l('M52 -98L64 -88L76 -98', '#8d93a8', 1.600) + dot(64, -88, 3, '#b8324a') + l('M-10 -78Q8 -70 28 -80', '#b8324a', 4) + f('M4 -76L0 -60L8 -66L12 -74Z', '#b8324a'), legs: [[-4, -32, 32, 4, '#8f8b98'], [8, -34, 34, 4, '#a9a5b2']] },
    flag: (s) => l('M0 0V-150', '#4b4958', 3.4) + f(`M0 -150H50Q${42 + s * 3} -141 50 -131T48 -112H0Z`, '#c9cbdc') + '<g transform="translate(18 -116) scale(.62)">' + f('M-26 -6Q-20 -26 -4 -34Q-2 -46 8 -48Q17 -48 18 -39Q18 -16 4 -8Q-8 -5 -14 -9Z', '#2f3044') + f('M15 -46Q26 -44 34 -37Q24 -37 17 -37Z', '#6f6b78') + '</g>' + '<circle cx="39" cy="-136" r="3.400" fill="none" stroke="#b8324a" stroke-width="2"/>' + l('M39 -132V-121H42.500', '#b8324a', 2), dust: '#e4e8f2' },
  fair: { // a strong man, a tumbler on his shoulders, and five things in the air
    foot: { gait: 'march', wide: 1.15, body: f('M-15 -34Q-22 -66 -14 -80H14Q22 -66 15 -34Z', '#a8433a') + f('M4 -80H14Q22 -66 15 -34H6Q14 -58 4 -80Z', '#742c2c') + l('M-17 -48H16M-18 -62H17', '#f0e2c0', 4) + l('M-13 -76L-26 -62L-38 -68M13 -76L26 -62L38 -68', '#c79068', 7.5) + l('M-54 -68H54', '#4b4a4f', 3.4) + dot(-56, -68, 11, '#4b4a4f') + dot(56, -68, 11, '#33333a') + dot(-59, -72, 3.2, '#85858c') + dot(53, -72, 3.2, '#85858c') + dot(0, -88, 9.5, '#c79068') + l('M-7 -84Q-2 -88 0 -84Q2 -88 7 -84', '#3b2a22', 3) + dot(-3, -90, 1.1, '#17191e') + dot(4, -90, 1.1, '#17191e') + l('M-7 -78L-4 -100M7 -78L4 -100', '#294846', 5) + f('M-8 -98L-7 -122Q0 -127 7 -122L8 -98Z', '#dcae48') + f('M1 -125Q5 -125 7 -122L8 -98H2Z', '#a0762c') + dot(0, -131, 6, '#e6bd9c') + f('M-6 -131Q-7 -139 0 -139Q7 -139 6 -131Q3 -135 0 -135Q-3 -135 -6 -131Z', '#a3522c') + l('M-6 -120L-18 -128M6 -120L18 -128', '#dcae48', 4) + [[-22, -140], [-13, -150], [0, -154], [13, -150], [22, -140]].map(([x, y], i) => dot(x, y, 3.2, ['#a8433a', '#f0e2c0', '#3f6b69', '#dcae48', '#f0e2c0'][i])).join(''), legs: [[-7, -36, 36, 9, '#9c6946'], [7, -36, 36, 9, '#c79068']] },
    flag: (s) => l('M0 0V-150', '#5f452f', 3.4) + f(`M0 -150H48L${40 + s * 3} -131L48 -112H0Z`, '#dcae48') + f('M8 -119V-128H34V-119Z', '#f0e2c0') + f('M6 -128Q18 -133 21 -146Q24 -133 36 -128Z', '#a8433a') + f('M14 -128Q19 -135 21 -146Q23 -135 28 -128Z', '#f0e2c0') + f('M18 -119Q18 -126 21 -127Q24 -126 24 -119Z', '#5f452f'), dust: '#d3cf86' },
  ledger: { // lawyers in half armour. They serve papers, and then they charge
    foot: { gait: 'march', step: true, body: f('M-14 -34Q-17 -72 -9 -84H9Q17 -72 14 -34Z', '#3a4d70') + f('M2 -84H9Q17 -72 14 -34H3Z', '#a9b3b8') + f('M9 -82Q17 -72 14 -34H9Q12 -60 9 -82Z', '#6c777e') + l('M3 -62H15M3 -49H15', '#6c777e', 1.6) + f('M-3 -84H3L1 -62L-1 -58Z', '#f3ecd8') + dot(1, -93, 9.5, '#c79068') + f('M-9 -94Q-10 -107 1 -107Q3 -107 3 -103Q-4 -103 -5 -94Z', '#2c2829') + f('M1 -109Q14 -109 13 -94L8 -97H2Z', '#a9b3b8') + f('M8 -107Q14 -104 13 -94L8 -97Z', '#6c777e') + dot(6, -92, 1.300, '#17191e') + l('M-12 -26L-22 -112', '#d8ccab', 2.8) + f('M-19 -86Q-34 -118 -22 -148Q-8 -120 -17 -84Z', '#f3ecd8') + f('M-19 -86L-22 -148Q-8 -120 -17 -84Z', '#d8ccab') + f('M-14 -28L-10 -28L-10 -10Z', '#cfa74e') + l('M-8 -74L-17 -60', '#25344f', 6.5) + dot(-17, -60, 3.6, '#c79068') + l('M9 -74L26 -66', '#a9b3b8', 7) + f('M24 -88L50 -92L53 -56L27 -52Z', '#f3ecd8') + l('M30 -81L46 -83.500M30.500 -75L46.500 -77.500M31 -69L41 -70.500', '#3a4d70', 1.800) + dot(46, -62, 4.200, '#a8352e'), legs: [[-5, -36, 36, 7.5, '#25344f'], [6, -36, 36, 7.5, '#8c979d']] },
    flag: (s) => l('M0 0V-150', '#443327', 3.4) + f(`M0 -150H46V${-113 + s * 2}L38 -118L30 ${-112 + s}L22 -118L14 ${-112 - s}L6 -118L0 -114Z`, '#f3ecd8') + f('M13 -136Q12 -145 21 -144Q28 -148 32 -140Q38 -133 31 -127Q25 -121 18 -125Q10 -127 13 -136Z', '#a8352e') + '<circle cx="23" cy="-134.500" r="5.600" fill="none" stroke="#6f2224" stroke-width="1.800"/>' + l('M20 -132L26 -137', '#6f2224', 2), dust: '#cfc79f' },
  stacks: { // hounds as black as ink. The keepers walk behind, in felt
    foot: { gait: 'gallop', wide: 1.6, body: f('M-40 -44Q-58 -58 -72 -50Q-58 -48 -44 -34Q-14 -24 16 -34L30 -52L54 -48Q58 -54 48 -59L38 -65L30 -80L25 -64Q14 -60 6 -52Q-20 -60 -40 -44Z', '#2a2b38') + f('M-44 -34Q-14 -24 16 -34L30 -52Q16 -42 -8 -40Q-28 -40 -40 -44Z', '#14151d') + f('M30 -80L25 -64L36 -62Z', '#14151d') + dot(41, -58, 2, '#ffd58a') + dot(55, -51, 2.400, '#0b0c10') + l('M18 -52Q26 -44 30 -50', '#d9b45a', 3) + dot(24, -43, 3, '#d9b45a') + l('M-44 -45Q-20 -60 6 -52Q14 -59 25 -63', '#7e84a6', 2.200) + l('M31 -76L38 -65L48 -59', '#7e84a6', 1.800), legs: [[-36, -38, 38, 6, '#14151d'], [-29, -38, 38, 6, '#2a2b38'], [12, -36, 36, 6, '#14151d'], [18, -36, 36, 6, '#2a2b38']] },
    flag: (s) => l('M0 0V-150', '#5e4636', 3.4) + f(`M0 -150H48V${-106 + s * 2}Q24 ${-117 + s * 3} 0 -106Z`, '#5f7040') + '<g transform="translate(24 -131) scale(1.200)">' + f('M-11 -10H11V8H-11Z', '#7a3b34') + f('M5 -10H11V8H5Z', '#532620') + f('M-11 5H11V8H-11Z', '#f1e8cf') + dot(0, -2, 3, '#d9b45a') + '</g>', dust: '#cfc58e' },
};
for (const L of AWAY) if (L.war) ARMIES[L.kind] = L.war.army; // the later lands bring their own (lands/landN.js)
export const hasArmy = (kind) => !!ARMIES[kind];
/** The last land has no army of its own: everybody you've met sends a champion. Eight lands at a time, so that twenty battles show them all. */
export function guestsAt(foe, road) { const L = AWAY.find((q) => q.kind === foe); if (!L || !L.war || !L.war.guests) return null; const all = AWAY.filter((q) => q !== L).map((q) => q.kind || 'delta').filter((k) => ARMIES[k]), n = Math.round((road % 50) / 2.5); return Array.from({ length: 8 }, (_, i) => all[(n * 8 + i) % all.length]); }
/** One figure as a small picture (for panels). */
export const figureSvg = (kind) => { const A = (ARMIES[kind] || ASHLAR).foot; return `<svg viewBox="-80 -158 160 166" aria-hidden="true">${A.legs.map(([x, y, n, w, c]) => l(`M${x} ${y}V${y + n - 2}`, c, w)).join('')}${A.body}</svg>`; };
export const landNo = (kind) => { const i = AWAY.findIndex((q) => (q.kind || 'delta') === kind); return i < 0 ? 1 : i + 2; };
/** A flag on its pole: a kingdom's own, or Bram's if you don't say whose. */
export const bannerSvg = (kind, down) => `<svg viewBox="-4 -162 58 76" class="${down ? 'down' : ''}" aria-hidden="true">${onPole(landNo(kind), down)}</svg>`;

const cache = new Map();
/** An SVG drawing as a picture for the canvas. */
function paint(key, markup, x, y, w, t, px) {
  if (!cache.has(key)) cache.set(key, new Promise((ok) => { const im = new Image(); im.onload = () => ok({ im, x, y, w, t }); im.onerror = () => ok(null); im.src = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="${w * px}" height="${t * px}" viewBox="${x} ${y} ${w} ${t}">${markup}</svg>`)}`; }));
  return cache.get(key);
}

/** Where a foot is, for a leg of length n at moment ph (0…1), in the way this army moves. Returns [knee, foot] relative to the hip. */
function step(gait, n, ph, k) {
  const a = ph * TAU;
  if (gait === 'gallop') { const s = Math.sin(a) * 0.72 * k, up = Math.max(0, Math.cos(a)) * 0.42 * k; return [[Math.sin(s) * n * 0.52, Math.cos(s) * n * 0.5], [Math.sin(s * 1.1) * n * 0.95 - up * n * 0.5, Math.cos(s) * n * (1 - up)]]; }
  const s = Math.sin(a) * (gait === 'wade' ? 0.26 : 0.46) * k, up = Math.max(0, Math.cos(a)) * (gait === 'wade' ? 0.12 : 0.24) * k;
  return [[Math.sin(s) * n * 0.5 + up * n * 0.55, Math.cos(s) * n * 0.5 - up * n * 0.1], [Math.sin(s) * n * 0.98 - up * n * 0.1, Math.cos(s) * n * (1 - up)]];
}

/**
 * A field in a box. opts: road (which road's land and light), foe (land kind), tall: the whole screen instead of the strip
 * under the board, rows, cols: how the armies stand. line: -1 (they're on top of you) … 1 (you've broken through).
 */
export class Field {
  constructor(box, { road, foe, tall = false, rows = 3, cols = 4, apart = false }) {
    Object.assign(this, { box, foe, tall, rows, cols, W: 0, H: 0, u: 1, line: 0, at: 0, t: 0, quake: 0, units: [], bits: [], shots: [], order: 'hold', beat: 0, dead: false, last: 0 });
    this.cv = h('canvas', { class: 'war-field', attrs: { 'aria-hidden': 'true' } }); box.append(this.cv); this.g = this.cv.getContext('2d');
    this.back = paint(`v${road}${tall}`, vistaSvg(road, tall), 0, tall ? 44 : 128, 400, tall ? 620 : 150, tall ? 2 : 2.4);
    this.apart = apart ? 1.5 : 0; // how far away the armies still are
    const A = { 1: ASHLAR, '-1': ARMIES[foe] }, guests = guestsAt(foe, road); let turn = 0;
    for (const side of [1, -1]) { const S = A[side], wide = S.foot.wide || 1, nc = Math.max(2, Math.round(cols / wide)); for (let r = 0; r < rows; r++) for (let c = 0; c < nc; c++) this.units.push({ side, S, kind: side < 0 && guests ? ARMIES[guests[turn++ % guests.length]].foot : S.foot, row: r, col: c * wide, jx: rnd(-0.1, 0.1), x: null, ph: S.foot.step ? 0 : rnd(0, 1), st: 'stand', t: 0, on: true, pace: rnd(0.92, 1.08), dy: rnd(-3, 3) }); }
    this.units.push({ side: 1, S: ASHLAR, kind: ASHLAR.lead, row: rows - 1.4, col: -0.95, jx: 0, x: null, ph: 0, st: 'stand', t: 0, on: true, pace: 1, dy: 0, lead: true });
    this.pics = Promise.all([['a', ASHLAR.foot], ['l', ASHLAR.lead], ...(guests || [foe]).map((k) => [k, ARMIES[k].foot])].map(async ([k, F]) => { F.pic = await paint(`u${k}`, F.body, -80, -158, 160, 160, 2); }).concat([['a', ASHLAR], [foe, ARMIES[foe]]].map(async ([k, S]) => { const no = k === 'a' ? 1 : landNo(k), me = bram(); S.flags = await Promise.all([0, 1, 0, -1].map((s) => paint(`f${k}${s}${no === 1 ? `${me.rank}.${me.lands}` : ''}`, `<path d="M0 0V-150" stroke="#5b412c" stroke-width="4" stroke-linecap="round"/><g transform="skewY(${s * 2.4})">${onPole(no)}</g>`, -8, -166, 84, 170, 2))); }))).then(async () => { this.sky = await this.back; this.ready = true; });
    this.go = (now) => this.frame(now); requestAnimationFrame(this.go);
  }

  size() {
    const w = this.box.clientWidth, t = this.box.clientHeight, d = Math.min(2, window.devicePixelRatio || 1); if (!w || !t) return false;
    if (this.cv.width !== Math.round(w * d) || this.cv.height !== Math.round(t * d)) { this.cv.width = Math.round(w * d); this.cv.height = Math.round(t * d); }
    this.W = w; this.H = t; this.d = d; this.E = this.tall ? Math.min(w, t * 1.9) : w; // E: how much of a wide screen they use
    this.k = this.tall ? clamp(Math.min(w / 400, t / 440), 0.5, 1.5) * 0.72 : t / 250; // size of a figure
    return true;
  }

  /** Where the feet of row r are, and how big things are there. */
  ground(r) { const q = this.rows > 1 ? r / (this.rows - 1) : 1; return this.tall ? { y: mix(this.H * 0.45, this.H * 0.8, q), s: this.k * mix(0.66, 1.1, q) } : { y: mix(this.H * 0.66, this.H * 0.95, q), s: this.k * mix(0.78, 1.08, q) }; }

  /** Where a unit belongs right now. */
  home(q) {
    const { s } = this.ground(q.row), gap = (this.tall ? 46 : 84) * s, dx = (this.tall ? 40 : 46) * s;
    let x = this.W / 2 + this.at * this.E * 0.2 - q.side * (gap + (q.col + q.jx + (q.row % 2) * 0.35) * dx + this.apart * this.E * 0.5);
    if (this.order === 'broken' && q.side === this.loser) x -= q.side * this.W * 1.3;
    if (this.order === 'broken' && q.side !== this.loser) x += q.side * this.W * 0.16;
    if (q.lunge > 0) x += q.side * 34 * s * Math.sin(Math.min(1, q.lunge) * Math.PI);
    return x;
  }

  puff(x, y, n, s, c) { for (let i = 0; i < n; i++) this.bits.push({ x: x + rnd(-10, 10) * s, y: y - rnd(0, 6) * s, vx: rnd(-26, 26) * s, vy: rnd(-24, -4) * s, r: rnd(5, 13) * s, t: 0, life: rnd(0.5, 1.2), c, a: 0.34 }); }
  spark(x, y, s) { for (let i = 0; i < 9; i++) { const a = rnd(0, TAU), v = rnd(60, 210) * s; this.bits.push({ x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v - 40 * s, r: rnd(1, 2.2) * s, t: 0, life: rnd(0.15, 0.4), c: Math.random() < 0.5 ? '#ffd98c' : '#fff6e0', a: 1, fall: 380 * s }); } }
  shake(k) { this.quake = Math.max(this.quake, k); }

  /** Some of one side go down. */
  fall(side, n) { const live = this.units.filter((q) => q.side === side && q.on && !q.lead && q.st !== 'fall').sort((a, b) => a.col - b.col + rnd(-0.7, 0.7)); live.slice(0, Math.min(n, live.length - 2)).forEach((q, i) => setTimeout(() => { q.st = 'fall'; q.t = 0; if (!this.dead && this.W) { const { y, s } = this.ground(q.row); this.puff(q.x, y, 7, s * 1.2, q.S.dust); } }, i * 90 + rnd(0, 60))); }

  /** One clash: side 1 (you) or -1 (them) drives the other back. */
  clash(side, line, n = 2) {
    this.line = line; const live = this.units.filter((q) => q.side === side && q.on);
    for (const q of live) q.lunge = 1 + rnd(0, 0.25) + q.col * 0.06;
    if (!still()) {
      const S = live.find((q) => !q.lead)?.kind; if (S && S.shoots) live.filter((q) => !q.lead).forEach((q, i) => { if (i % 2) return; const { y, s } = this.ground(q.row); this.shots.push({ x: q.x, y: y - 108 * s, to: this.W / 2 - side * -rnd(30, 150) * this.k, ty: y - 40 * s, side, t: -i * 0.03, d: 0.42, c: S.shoots, s }); });
      setTimeout(() => { if (this.dead) return; this.shake(this.tall ? 9 : 5); for (let i = 0; i < 3; i++) { const { y, s } = this.ground(rnd(0, this.rows - 1)); this.spark(this.W / 2 + this.at * this.E * 0.2 + rnd(-24, 24) * s, y - rnd(50, 90) * s, s); this.puff(this.W / 2 + this.at * this.E * 0.2, y, 4, s, ARMIES[this.foe].dust); } this.fall(-side, n); }, S && S.shoots ? 360 : 230);
    } else this.fall(-side, n);
    sfx('drum', 0.9); setTimeout(() => { sfx(Math.random() < 0.5 ? 'hit1' : 'hit2', 0.8); sfx('knock2', 0.6); }, 240);
  }
  /** It's over: one side runs. */
  rout(loser) { this.loser = loser; this.order = 'broken'; this.line = -loser; for (const q of this.units) if (q.side !== loser) q.lunge = 1.2; sfx('boom', 0.9); [0, 0.28, 0.5].forEach((t, i) => setTimeout(() => { if (!this.dead) { sfx('drum', 1); this.shake(8 - i * 2); } }, t * 1000)); }
  /** They come on, in step, to the drums. */
  advance() { this.order = 'march'; }
  meet() { this.apart = 0; this.order = 'hold'; }

  frame(now) {
    if (this.dead) return; if (!this.cv.isConnected && this.was) { this.stop(); return; } this.was = this.cv.isConnected; requestAnimationFrame(this.go);
    if (asleep()) { this.last = 0; return; } if (this.last && now - this.last < 24) return;
    const dt = this.last ? Math.min(0.06, (now - this.last) / 1000) : 0.016; this.last = now;
    if (!this.ready || !this.size()) return; if (still() && this.drawn && this.line === this.at && this.order !== 'broken') return; this.step(dt); this.draw(); this.drawn = true;
  }
  step(dt) {
    this.t += dt; const calm = still(); this.at = calm ? this.line : this.at + (this.line - this.at) * Math.min(1, dt * 2.6);
    if (this.order === 'march') { this.apart = Math.max(0.16, this.apart - dt * 0.27); const b = Math.floor(this.t / 0.5); if (b !== this.beat && this.apart > 0.17) { this.beat = b; sfx('drum', b % 4 ? 0.55 : 1); this.shake(b % 4 ? 1.6 : 4); } }
    for (const q of this.units) {
      if (!q.on) continue; q.t += dt; if (q.lunge > 0) q.lunge -= dt * 1.7;
      const { y, s } = this.ground(q.row); if (q.x == null || calm) { q.x = this.home(q); if (calm && q.st !== 'fall') { q.vx = 0; q.go = 0; q.y = y + q.dy * s; continue; } }
      if (q.st === 'fall') { if (q.t > 1.5 || calm) q.on = false; continue; }
      const want = this.home(q) - q.x, max = (this.order === 'broken' && q.side === this.loser ? 230 : q.lunge > 0 ? 260 : this.order === 'march' ? 95 : 130) * s * q.pace, v = clamp(want * 5, -max, max); q.x += v * dt; q.vx = v;
      const go = clamp(Math.abs(v) / (40 * s)); q.go = mix(q.go || 0, go, Math.min(1, dt * 8)); const rate = q.kind.gait === 'gallop' ? 2.3 : q.kind.gait === 'wade' ? 1.1 : 1; q.ph = q.kind.step && this.order === 'march' ? (this.t / 1) % 1 : (q.ph + dt * rate * (0.25 + go * (max > 150 * s ? 1.7 : 0.75))) % 1;
      q.y = y + q.dy * s; if (go > 0.6 && Math.random() < dt * 2.2) this.puff(q.x - Math.sign(v) * 12 * s, q.y, 1, s * 0.8, ARMIES[this.foe].dust);
    }
    this.bits = this.bits.filter((b) => { b.t += dt; b.x += b.vx * dt; b.y += b.vy * dt; if (b.fall) b.vy += b.fall * dt; else { b.vx *= 0.96; b.r += dt * 9 * this.k; } return b.t < b.life; });
    this.shots = this.shots.filter((a) => { a.t += dt; return a.t < a.d; }); this.quake *= Math.exp(-5.5 * dt);
  }
  draw() {
    const g = this.g, { W, H, d } = this; g.setTransform(d, 0, 0, d, 0, 0); g.clearRect(0, 0, W, H); const q = this.quake; g.translate(Math.sin(this.t * 71) * q * 0.7, Math.cos(this.t * 83) * q);
    if (this.sky) { const { im, w, t } = this.sky, s = Math.max((W + 24) / w, (H + 24) / t); g.drawImage(im, (W - w * s) / 2, this.tall ? (H - t * s) / 2 : H + 12 - t * s, w * s, t * s); }
    const list = this.units.filter((u) => u.on && u.x > -90 && u.x < W + 90).sort((a, b) => a.y - b.y), wave = Math.floor(this.t * 5) % 4;
    for (const row of [...new Set(list.map((u) => u.row))].sort((a, b) => a - b)) {
      const here = list.filter((u) => u.row === row); const back = here.filter((u) => u.st !== 'fall'); // a banner in the back of the first and last row
      if (row === 0) for (const side of [1, -1]) { const m = back.filter((u) => u.side === side && !u.lead).sort((a, b) => a.col - b.col)[1] || back.find((u) => u.side === side); if (m) { const P = m.S.flags[(wave + (side > 0 ? 0 : 2)) % 4], { s } = this.ground(row); if (P) { g.save(); g.translate(m.x - side * 6 * s, m.y); g.scale(s * 1.15, s * 1.15); g.drawImage(P.im, P.x, P.y, P.w, P.t); g.restore(); } } }
      for (const u of here) this.figure(g, u);
    }
    for (const a of this.shots) { if (a.t < 0) continue; const k = a.t / a.d, x = mix(a.x, a.to, k), y = mix(a.y, a.ty, k) - Math.sin(k * Math.PI) * 26 * a.s, r = Math.atan2(a.ty - a.y - Math.cos(k * Math.PI) * 82 * a.s, a.to - a.x); g.strokeStyle = a.c; g.lineWidth = 2 * a.s; g.beginPath(); g.moveTo(x, y); g.lineTo(x - Math.cos(r) * 26 * a.s, y - Math.sin(r) * 26 * a.s); g.stroke(); }
    for (const b of this.bits) { g.globalAlpha = b.a * (1 - b.t / b.life); g.fillStyle = b.c; g.beginPath(); g.arc(b.x, b.y, b.r, 0, TAU); g.fill(); } g.globalAlpha = 1;
  }
  figure(g, u) {
    const { s: z } = this.ground(u.row), s = z * (u.kind.big || 1), F = u.kind, run = this.order === 'broken' && u.side === this.loser, face = run ? -u.side : u.side, go = u.go || 0;
    g.save(); g.translate(u.x, u.y); let lift = 0;
    if (u.st === 'fall') { const k = clamp(u.t / 0.5); g.globalAlpha = 1 - clamp((u.t - 0.7) / 0.7); g.rotate(-u.side * k * k * 1.45); lift = 0; } else { g.globalAlpha = 1; g.fillStyle = 'rgba(0,0,0,.24)'; g.beginPath(); g.ellipse(0, 0, (F.gait === 'gallop' ? 38 : 17) * s, 4.5 * s, 0, 0, TAU); g.fill(); lift = F.gait === 'gallop' ? Math.abs(Math.sin(u.ph * TAU)) * 7 * go : Math.abs(Math.cos(u.ph * TAU)) * 3 * go + Math.sin(this.t * 1.7 + u.col * 2 + u.row) * 0.7; g.rotate(u.side * (u.lunge > 0 ? 0.12 : 0.03 * go)); }
    g.scale(face * s, s); g.translate(0, -lift); g.lineCap = 'round'; g.lineJoin = 'round';
    F.legs.forEach(([x, y, n, w, c], i) => { const ph = F.gait === 'gallop' ? u.ph + [0, 0.12, 0.45, 0.57][i] : u.ph + i * 0.5, [kn, ft] = step(F.gait, n, ph, go); g.strokeStyle = c; g.lineWidth = w; g.beginPath(); g.moveTo(x, y); g.lineTo(x + kn[0], y + kn[1]); g.lineTo(x + ft[0], y + ft[1] + (u.st === 'fall' ? 0 : lift * 0.6)); g.stroke(); if (F.gait === 'march') { g.lineWidth = w * 0.95; g.beginPath(); g.moveTo(x + ft[0], y + ft[1] - 2); g.lineTo(x + ft[0] + 6, y + ft[1] - 1.5); g.stroke(); } });
    if (F.pic) { if (F.gait === 'gallop' && go > 0.1) { g.translate(0, -36); g.rotate(Math.sin(u.ph * TAU) * 0.05 * go); g.translate(0, 36); } g.drawImage(F.pic.im, F.pic.x, F.pic.y, F.pic.w, F.pic.t); }
    g.restore();
  }
  stop() { if (this.dead) return; this.dead = true; this.cv.remove(); }
}

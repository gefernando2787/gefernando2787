// TERMS & CONDITIONS · Episode 5 (finale): SORRY ON REPEAT. 16:9 is the full YouTube episode, 9:16 is the Reels cut (RIDS), both from one voice recording.
import { drawScene, sin, ss, V } from './moves.js';
import { W, H, at, rect, ell, circ, poly, line, curve, INK, ui, MOVE } from './stage.js';
import { CAST } from './cast.js';
import { VAR } from './locations.js';
import { shot, A, words, scroll, button, glitch, LOOK, BF, speak, talkAt } from './trailer.js';
import { time, eptitle } from './ep1_cards.js';
import { mini } from './ep2_sets.js';
import { vigil } from './ep3_sets.js';
import { judge } from './ep4_sets.js';
import { mesa } from './ep5_sets.js';
import { VO } from './ep5_voice.js';
import { camera } from './ep5_cine.js';
import { grade2, tilt } from './ep1_cine.js';
import { nine } from './ep4_cards.js';
import { remote, supot, medalya, tawag, basa, kamay, poste, sanaw, listahan, pahina } from './ep5_cards.js';
export const SHORT = V && !/full/.test(location.search);   // the 4-minute Reels cut; ?full=1 gives the whole episode in 9:16, timed like the 16:9 one
// shots that only the long 9:16 version shows: stand further back so nobody is cut off at the sides
const ROOM = { '10s': .76, '11a': .8, '9r': .74 }; function roomy(id, c) { const k = V && !SHORT && ROOM[id]; return k ? [c[0], c[1], c[2], [c[3][0], c[3][1] * k], c[4]] : c; }
BF.pinto = [1080, .48]; BF.gabi = [1000, .5]; BF.van = [1080, .48]; BF.paupahan = [1080, .48]; BF.pasilyo = [1040, .48]; BF.hukom = [1080, .5];
Object.assign(LOOK, { pinto: { bl: 2.6, rim: ['#9fb8ff', 5, -4], sh: '40,36,50' }, gabi: { bl: 3, rim: ['#ffe0a0', 6, -4], sh: '18,20,48' }, van: { bl: 2.2, rim: ['#8fb0ff', -5, -4], sh: '20,22,44' }, paupahan: { bl: 2.6, rim: ['#ffd9a0', 0, -6], sh: '50,34,40' }, pasilyo: { bl: 2.6, rim: ['#fff0d0', -6, -3], sh: '50,46,56' }, hukom: { bl: 3, rim: ['#ffd9a0', 0, -6], sh: '30,24,40', top: [.92, 3.1] } });
const Z = { patawad: 3.7, pinto: 4, gabi: 5.2, van: 4, paupahan: 3.9, eskinita: 4.6, lobby: 6.7, pasilyo: 4.15, korte: 6.15, hukom: 3.8 };
const one = (x, h, s = [900, 720]) => [x, h, [.41, .41], s], X = [1140, 890];
const CAM = {
  patawad: { wide: [-.55, 1.1, [.5, .5], [330, 300]], two: [-.75, 1.12, [.45, .45], [560, 430]], cion: one(-1.35, 1.25), xcion: one(-1.35, 1.27, X), cionM: one(-.62, 1.25), xcionM: one(-.62, 1.27, X), mesaw: [-.62, 1.12, [.45, .45], [620, 470]], cionN: one(-1.1, 1.25), xcionN: one(-1.1, 1.27, X), vera: one(-.72, 1.45, [840, 680]), xvera: one(-.72, 1.47, [1080, 850]), rey: one(-.1, 1.42), xrey: one(-.1, 1.45, X), duo: [-.72, 1.26, [.44, .44], [620, 450]], holo: one(-.1, 1.06, [860, 700]), xholo: one(-.1, 1.08, [1120, 880]) },
  korte: { wide: [0, 1.75, [.52, .52], [150, 170]], xnena: [0, 1.12, [.43, .43], [1160, 900]], xvera: one(1.35, 1.47, X) }, hukom: { judge: [0, 1.62, [.42, .42], [820, 660]] },
  pinto: { wide: [0, 1.12, [.5, .5], [340, 310]], two: [-.35, 1.26, [.44, .44], [600, 460]], cion: one(-.9, 1.25), xcion: one(-.9, 1.27, X), door: one(.1, 1.42), xdoor: one(.1, 1.45, X), holo: one(0, 1.4, [820, 670]), xholo: one(0, 1.42, [1080, 850]), arvin: one(.1, 1.4), kneel: one(.1, 1.08, [860, 700]), xkneel: one(.1, 1.1, X), pair: [-.38, 1.14, [.45, .45], [680, 520]], nini: one(.75, .82) },
  gabi: { wide: [.4, 1.3, [.5, .5], [230, 220]], arvin: one(.1, 1.4, [760, 620]), xarvin: one(.1, 1.43, [1000, 800]), kneel: one(.1, 1.08, [760, 620]), empty: [.6, 1.2, [.5, .5], [260, 240]] },
  van: { arvin: one(-.62, 1.2, [820, 660]), xarvin: one(-.62, 1.22, [1080, 850]), wide: [-.1, 1.2, [.46, .46], [470, 420]] },
  paupahan: { wide: [.1, 1.02, [.5, .5], [430, 340]], kneel: one(-.4, 1.08, [820, 680]), xkneel: one(-.4, 1.1, X), nini: one(.35, .84), arvin: one(-.4, 1.4), xarvin: one(-.4, 1.43, X), two: [0, .95, [.46, .46], [620, 470]] },
  eskinita: { wide: [.1, 1.05, [.49, .49], [420, 340]], arvin: one(-.4, 1.4), kneel: one(-.4, 1.08, [820, 680]), nini: one(.2, .82), rey: one(.9, 1.42), xrey: one(.9, 1.45, X), two: [.25, 1.12, [.46, .46], [560, 430]] },
  lobby: { wide: [0, 1.15, [.55, .55], [175, 190]], two: [-.2, 1.2, [.44, .44], [470, 380]], cli: one(-.6, 1.28), xcli: one(-.6, 1.31, [1160, 900]), vera: one(.85, 1.45), xvera: one(.85, 1.47, [1160, 900]), cion: one(-1.5, 1.22), xcion: one(-1.5, 1.25, [1160, 900]), arvin: one(-.6, 1.4), xarvin: one(-.6, 1.43, [1160, 900]), old: [-1.05, 1.2, [.44, .44], [620, 470]] },
  pasilyo: { wide: [0, 1.15, [.52, .52], [270, 230]], all: [0, 1.2, [.48, .48], [340, 232]], two: [0, 1.06, [.45, .45], [620, 480]], nena: one(.5, 1.12), xnena: one(.5, 1.14, X), cion: one(-.5, 1.02), xcion: one(-.5, 1.04, X), cionS: one(-.5, 1.26), xcionS: one(-.5, 1.28, X), rey: one(-1.25, 1.42), lorna: one(-2, 1.3), grace: one(1.25, 1.3), mila: one(.5, 1.32), nenaS: one(0, 1.3), arvin: one(1.9, 1.4), xarvin: one(1.9, 1.42, X), atty: one(-1.35, 1.46), milaT: one(1.3, 1.32) } };
const POS = { patawad: { cion: [-1.35, 3.7], cionY: [-.62, 3.7], vera: [-.72, 4.05], rey: [-.1, 3.9], arvin: [-.1, 3.8] }, pinto: { cion: [-.9, 4], rey: [.1, 4], vera: [.1, 4.05], arvin: [.1, 4], nini: [.75, 3.9], lorna: [.1, 4.05] }, korte: { cion: [0, 6.15], vera: [1.35, 6.1], arvin: [0, 6.15] }, hukom: { hukom: [0, 3.8] }, gabi: { arvin: [.1, 5.2] }, van: { arvin: [-.62, 4] }, paupahan: { arvin: [-.4, 3.9], nini: [.35, 3.85] }, eskinita: { arvin: [-.4, 4.6], nini: [.2, 4.5], rey: [.9, 4.6] }, lobby: { cli: [-.6, 6.7], vera: [.85, 6.7], cion: [-1.5, 6.7], arvin: [-.6, 6.7] },
  pasilyo: { nena: [.5, 4.15], cion: [-.5, 4.15], mila: [1.3, 4.1], rey: [-1.25, 4.0], lorna: [-2, 4.0], grace: [1.25, 4.0], arvin: [1.9, 4.0], atty: [-1.35, 4.0] } };
const SIT = { van: { arvin: 1 } };
const LOOKTO = { cion: 1, cionY: 0, vera: -1, rey: -1, arvin: -1, nini: -1, cli: 1, nena: -1, mila: -1, grace: -1, lorna: 1, atty: 1, hukom: 0 }, IDLE = { hukom: 'rest', cion: 'clasp', cionY: 'clasp', vera: 'tablet', rey: 'rest', arvin: 'rest', nini: 'rest', cli: 'clasp', nena: 'clasp', mila: 'clasp', grace: 'clasp', lorna: 'clasp', atty: 'clasp' };
const TURN = { 'van:arvin': 0, 'gabi:arvin': 0, 'paupahan:arvin': 1 };
const wordsIn = (s) => s.replace(/\[[^\]]*\]/g, '').trim().split(/\s+/).filter(w => w !== '…').length;
export const SHOTS = [];
const GAP = .36, LEAD = (a) => a > .5 ? a * .8 : .16,   // pace: the picture cuts into the line and out right after it; only marked pauses breathe
  span = (id, ln) => VO[id] ? VO[id][0] : .25 + wordsIn(ln) / 2.75 + (/…/.test(ln) ? .35 : 0), hold = (d, a, l) => Math.max(d, +(a + l + .4).toFixed(1));
// the man in the projector: on his knees, or a boy standing at the door
const KN = (t, tk, h = {}) => { const j = (h.calm ? .15 : 1) * (sin(t * 23) + sin(t * 15)), b = sin(t * 2.6), exs = Array.isArray(h.ex) ? h.ex : [[-9, h.ex || 'sob']], ex = exs.filter(e => t >= e[0]).pop()[1], lk = Array.isArray(h.look) ? h.look.filter(e => t >= e[0]).pop()[1] : h.look ?? -.7; if (h.stand) { const wv = h.wave ? 1 : 0; return { ex, talk: talkAt(t, tk), look: lk, tilt: .03 * b, rig: { dy: .5 * b, breath: .5 + .4 * b, lean: .01 * b, hl: [-25, -68 + .5 * b], hr: wv ? [30, -112 + 2 * sin(t * 6)] : [25, -68 + .5 * b], hy: 0 } }; }
  return { ex, legs: 'kneel', talk: talkAt(t, tk), tilt: .1 + .03 * b + .01 * j, look: lk, rig: { dy: 36 + .7 * j, breath: .6 + .3 * j, lean: .05 + .02 * b, hl: [-4, -66 + b + .5 * j], hr: [4, -66 + b + .5 * j], hy: 3 + b } }; };
const F = (id, set, cam, sp, ln, act_, who, o = {}) => { const [x, h, q, s, xv] = roomy(id, Array.isArray(cam) ? cam : CAM[set][cam]), at0 = LEAD(o.at ?? .5), len = ln ? span(id, ln) : 0, d = o.d ? hold(+(o.d * (SHORT ? .72 : .8)).toFixed(1), ln ? at0 : 0, len) : ln ? +(at0 + len + (o.pad ?? 1.15) * (SHORT ? .34 : .76) + (SHORT ? 0 : .16)).toFixed(1) : SHORT ? 2.4 : 3;
  const list = Object.entries(who), z = o.z ?? Z[set], me = (sp || '').toLowerCase(), tk = sp && who[me] ? [at0, at0 + len] : null;
  SHOTS.push({ id, sp: sp || null, ln: ln || null, at: at0, len, act_, v: o.v || {}, over: o.over, post: o.post, fi: o.fi, fo: o.fo, st: o.st, holo: o.h ? (t) => KN(t, o.h.say === false ? null : [at0, at0 + len], o.h) : undefined, ...shot(set, z, { x, h, q, s, xv, push: o.push ?? 1.1 }, { d, act: (t) => (g) => { for (const [w, a] of list) { const draw = (g) => { const [px, pz] = POS[set][w] || [0, z], sit = SIT[set]?.[w]; A(g, w, a.px ?? px, a.pz ?? pz, t, { pose: IDLE[w], look: TURN[set + ':' + w] ?? LOOKTO[w], tab: w === 'vera', ...(sit ? { legs: 'sit' } : {}), ...(me === w ? { talk: tk } : {}), ...a }); }; draw(g); } for (const [k, x, y, dz] of o.prop || []) held(g, k, x, y, z - (dz ?? .16), t); } }) }); const S = SHOTS[SHOTS.length - 1]; S.i = SHOTS.length; camera(S, { x, h, q, s, xv, push: o.push ?? 1.1, name: Array.isArray(cam) ? 'two' : cam }, z, who[me] ? me : null, x); };
// an insert or a text card; a line here is heard over the picture
const C = (id, card, sp, ln, act_, o = {}) => { const at0 = LEAD(o.at ?? .5), len = ln ? span(id, ln) : 0; SHOTS.push({ id, sp: sp || null, ln: ln || null, at: at0, len, act_, d: o.d ? hold(+(o.d * .84).toFixed(1), ln ? at0 : 0, len) : +(at0 + len + .45).toFixed(1), card, over: o.over, post: o.post, fi: o.fi, fo: o.fo, st: o.st, voice: !!ln }); };
const held = (g, k, x, y, z, t) => at(g, x, y + .004 * sin(t * 2.1), z, () => {
  if (k === 'litrato') { rect(g, -15, -19, 30, 37, '#8a6230', INK, 2); rect(g, -11.5, -15.5, 23, 30, '#dfe8ee', INK, 1); g.save(); g.beginPath(); g.rect(-11.5, -15.5, 23, 30); g.clip(); ell(g, 0, 15, 11, 9, '#f4f4f0', INK, 1.2); mini(g, 0, -1, 7, { ...CAST.jia, hair: 'mop', hc: '#1d1a1c', lashes: false }); g.restore(); circ(g, 7, 12, 2.6, '#ffd24a', INK, .8); }
  if (k === 'medalya') { poly(g, [[-5, -26], [-1, -26], [3, -7], [-2, -7]], '#2f6fd6', INK, 1); poly(g, [[5, -26], [1, -26], [-3, -7], [2, -7]], '#4f8ff0', INK, 1); circ(g, 0, 0, 8, '#ffd257', INK, 1.6); circ(g, 0, 0, 5, null, '#a8741c', 1); }
  if (k === 'tai') { g.save(); g.shadowColor = '#ff8a3c'; g.shadowBlur = 14; circ(g, 0, 0, 5, '#fbfaf6', INK, 1.4); g.restore(); circ(g, 0, 0, 2.3, '#ff8a3c'); }
  if (k === 'cell') { rect(g, -5, -10, 10, 20, '#101216', INK, 1.6, 2.5); rect(g, -3.8, -8.6, 7.6, 15, '#bfe8c8'); }
  if (k === 'plato') { ell(g, 0, 0, 25, 8, '#fff', INK, 2); ell(g, 0, -1, 16, 4.6, '#eef2f4', 'rgba(0,0,0,.25)', 1); ell(g, 0, -5, 13, 6, '#fffdf4', INK, 1.1); }
  if (k === 'aparato') { ell(g, 0, 0, 22, 6, '#1c232a', INK, 2); ell(g, 0, -1.5, 17, 4, '#c8f2ff'); }
  if (k === 'tinapay') { g.save(); g.rotate(-.1); rect(g, -9, -16, 18, 24, '#d8b888', INK, 1.6, 2); for (const u of [-4, 3]) ell(g, u, -17, 5, 4, '#c88a4a', INK, 1.2); g.restore(); }
  if (k === 'unan') { rect(g, -34, -12, 68, 20, '#fff4f6', INK, 2.2, 9); for (const u of [-18, 0, 18]) circ(g, u, -2, 3, '#f29ab0'); }
  if (k === 'papel') { g.save(); g.rotate(.06); rect(g, -13, -17, 26, 34, '#fffdf4', INK, 1.6); for (let i = 0; i < 7; i++) line(g, -9, -12 + i * 4, 9 - i % 3 * 3, -12 + i * 4, '#8a98aa', 1); g.restore(); }
  if (k === 'libro') { rect(g, -20, -13, 40, 25, '#fffdf4', INK, 1.8, 2); line(g, 0, -13, 0, 12, INK, 1.4); for (const s of [-1, 1]) for (let i = 0; i < 5; i++) line(g, s * 4, -8 + i * 4, s * 16, -8 + i * 4, '#8a98aa', 1); } });
const cry = [[1, .4], [-1, 1.2], [1, 2.1], [-1, 3], [1, 3.9]], one2 = [[1, 1.2]], OFF = { noman: 1 }, NIL = { noman: 1, nopro: 1, notai: 1 }, NT = { noman: 1, notai: 1 }, RED = 4.6;
const M2 = (o) => ({ ...NIL, mesa: mesa(o) }), LIT = [['litrato', -1.35, .84, .2]];
const LOOKS = { n12: { ...CAST.arvin, benda: 1, band: '#4fb0ff' }, n40: { ...CAST.arvin, c1: '#3a4a5a', apron: 1, lid: .15, band: '#4fb0ff' }, n97: { ...CAST.arvin, wet: 1, benda: 0, c1: '#4a5058', band: '#4fb0ff' }, n150: { ...CAST.arvin, hat: 1, top: 'polo', c1: '#f0b848', band: '#4fb0ff' }, now: { ...CAST.arvin, sick: 1, lid: .15, band: '#4fb0ff' } };
const ntag = (s) => (g, t, d) => { const k = ss(t, .1, .4) * (1 - ss(t, d - .25, d)), z = V ? 44 : 36; g.save(); g.globalAlpha = k; g.font = `700 ${z}px MiSans`; const w = g.measureText(s).width + z * 1.8, x = V ? W / 2 - w / 2 : W - w - 84, y = V ? 210 : 74; rect(g, x, y, w, z * 1.9, '#0b1a24', '#7fdcff', 4, z); ui(g, s, x + w / 2, y + z * .98, z, '#bfeeff'); g.restore(); };
const zap = (t) => .5 * (1 - ss(t, .1, .4)), hum = (t) => .35 * ss(t, .5, .7) * (1 - ss(t, 1.1, 1.4));
export const SEQ = { 1: 'ULIT', 2: 'PAUWI NA', 3: 'LIBRE PO', 4: 'GABI-GABI', 5: 'MAY KUMATOK', 6: 'KANINO ITO?', 7: 'ANG ITINAGO NITO', 8: 'ANG MAS MAGANDANG ALOK', 9: 'ANG PANGALAN NIYA', 10: 'MAY SAKSI PO BA?', 11: 'PAHINA ISA' };

// ==== 1 · HOOK: night 214
C('1a', nine, null, null, 'Alas-nuwebe ng gabi. Orasan sa dingding.', { d: 1.8 });
F('1b', 'patawad', 'wide', 'ARVIN', '[sobbing, begging] Patawad po, Nanay. Kasalanan ko po.', 'Madilim na sala. Nakaluhod ang isang lalaking gawa sa ilaw. Pinapanood siya ng isang matandang babae.', { cion: { ex: 'neutral' } }, { h: {}, v: { hsp: LOOKS.now }, pad: .3 });
F('1c', 'patawad', 'xcion', 'CION', '[flat, bored] Ulit.', 'Hindi man lang siya kumurap.', { cion: { ex: 'firm', stare: 1 } }, { v: { hsp: LOOKS.now }, h: { say: false }, at: .3, pad: .1 });
F('1d', 'patawad', 'holo', 'ARVIN', '[sobbing, hoarse, the same words] Patawad po, Nanay. Kasalanan ko po.', 'Parehong salita. Parehong luha.', {}, { z: RED, h: {}, v: { hsp: LOOKS.now }, post: zap, pad: .1 });
F('1e', 'patawad', 'cion', 'CION', '[flat, tired] Ulit.', '', { cion: { ex: 'neutral' } }, { h: { say: false }, v: { hsp: LOOKS.now }, at: .2, pad: .1 });
F('1f', 'patawad', 'xholo', 'ARVIN', '[sobbing, then suddenly whispering, gentle, to a child] Patawad po, Nanay— … Nini, anak. Sa labas ka muna.', 'Lumingon siya sa isang taong wala roon. Wala ito sa script.', {}, { z: RED, h: { ex: [[-9, 'sob'], [2, 'worried']], look: [[-9, -.7], [2, 1]] }, v: { hsp: LOOKS.now }, post: zap, pad: .5 });
F('1g', 'patawad', 'xcion', 'CION', '[startled, slow] …Sino si Nini?', 'Sa unang pagkakataon, bumaba ang kamay niya mula sa remote.', { cion: { ex: 'stunned', stare: 1 } }, { h: { say: false, ex: 'shock', look: -.7, calm: 1 }, v: { hsp: LOOKS.now }, pad: .9, fo: .2 });
C('1h', words([['Isang sorry lang ang pinirmahan niya.', .3, [.44, .45], [68, 50]], ['Ika-6,412 na ito.', 1.5, [.55, .53], [68, 58], '#8fe4ff']]), null, null, 'Text card.', { d: 3.8 });
C('1i', scroll, null, null, 'Mabilis na dumadaan ang mga terms.', { d: 1.8 });
C('1j', button({ press: .7, hand: ['#c98f62', '#6f6a92'] }), null, null, 'Isang matandang daliri. I AGREE.', { d: 1.5 });
C('1k', eptitle(5, 'SORRY ON REPEAT', 'Huling episode'), null, null, 'Title card.', { d: 3 });

// ==== 2 · on his way home
C('2a', time('ANG GABING UMUULAN', '8:47 PM'), null, null, 'Text card.', { d: 2 });
F('2b', 'patawad', 'mesaw', 'TONTON', '[over the phone, bright, excited] Nay! Nagluto ka ba?', 'Ang parehong sala, maliwanag pa. Dalawang plato. Nasa tainga ni Aling Cion ang cellphone.', { cionY: { ex: 'smile', pose: 'ear' } }, { v: M2({ food: 1 }), prop: [['cell', -.4, 1.2, .1]], pad: .1 });
F('2c', 'patawad', 'cionM', 'CIONY', '[pretending to be annoyed, loving] Siyempre. Sinigang. Kumain ka na?', '', { cionY: { ex: 'smile', pose: 'ear' } }, { v: M2({ food: 1 }), at: .15, pad: .1 });
C('2d', tawag('Nanay ♥', 'cionY', 74), 'TONTON', '[over the phone, laughing] Hindi pa, Nay. Lagi naman, e.', 'Ito ang lagi niyang sagot. Tandaan.', { pad: .1 });
F('2e', 'patawad', 'xcionM', 'CIONY', '[suspicious, teasing] Ba’t ang saya mo? May girlfriend ka na?', '', { cionY: { ex: 'smirk', pose: 'ear' } }, { v: M2({ food: 1 }), at: .15, pad: .1 });
F('2f', 'patawad', 'mesaw', 'TONTON', '[over the phone, teasing] Mas maganda ro’n. Sorpresa, Nay.', '', { cionY: { ex: 'worried', pose: 'ear' } }, { v: M2({ food: 1 }), at: .15, pad: .1 });
F('2g', 'patawad', 'cionM', 'CIONY', '[scolding, amused] Ayoko ng sorpresa. Clue naman.', '', { cionY: { ex: 'firm', pose: 'ear' } }, { v: M2({ food: 1 }), at: .15, pad: .1 });
C('2h', tawag('Nanay ♥', 'cionY', 88), 'TONTON', '[over the phone, playful] Bilog. Makintab. Isinasabit.', '', { at: .15, pad: .1 });
F('2i', 'patawad', 'xcionM', 'CIONY', '[completely serious] …Kaldero?', 'Seryoso ang mukha niya.', { cionY: { ex: 'neutral', pose: 'ear', look: .6 } }, { v: M2({ food: 1 }), at: .4, pad: .3 });
C('2j', tawag('Nanay ♥', 'cionY', 96), 'TONTON', '[over the phone, laughing hard, then warm] Hindi, Nay! … Basta. Pauwi na ’ko.', '', { at: .15, pad: .2 });
F('2k', 'patawad', 'cionM', 'CIONY', '[fussing, loving] Mag-ingat ka. Umuulan. Alas-nuwebe, nandito ka na, ha?', '', { cionY: { ex: 'worried', pose: 'ear' } }, { v: M2({ food: 1 }), at: .15, pad: .1 });
F('2l', 'patawad', 'mesaw', 'TONTON', '[over the phone, sincere] Opo. Love you, Nay.', '', { cionY: { ex: 'soft', pose: 'ear' } }, { v: M2({ food: 1 }), at: .15, pad: .2 });
F('2m', 'patawad', 'cionM', 'CIONY', '[embarrassed, brushing it off] O, sige na, sige na. Madulas ang daan.', 'Nahiya siya. Ibinaba niya ang tawag.', { cionY: { ex: 'smile', pose: [[-9, 'ear'], [2, 'clasp']] } }, { v: M2({ food: 1 }), at: .15, pad: .5 });
F('2n', 'patawad', 'xcionM', 'CIONY', '[very soft, alone, smiling] …Love din, ’nak.', 'Tapos na ang tawag nang sabihin niya.', { cionY: { ex: 'soft', look: 0 } }, { v: M2({ food: 1 }), at: .6, pad: .9 });
C('2o', nine, null, null, 'Alas-nuwebe. Ulan lang ang maririnig.', { d: 2 });
F('2p', 'patawad', 'mesaw', null, null, 'Tinakpan niya ang ulam. Nakatingin siya sa pinto. Bakante ang pangalawang plato.', { cionY: { ex: 'worried', look: 1 } }, { v: M2({ cover: 1 }), d: 3 });
F('2p1', 'patawad', 'cionM', 'CIONY', '[leaving a voice message, trying to sound calm] Tonton? Alas-diyes na, ’nak. Lumalamig na ’yung sabaw.', 'Walang sumasagot.', { cionY: { ex: 'worried', pose: 'ear', look: 0 } }, { v: M2({ cover: 1 }), pad: .6 });
C('2q', supot, null, null, 'Ang supot mula sa presinto: medalya, basag na cellphone, at isang earpiece. Walang magtuturo sa earpiece.', { d: 3.8 });
F('2r', 'patawad', 'xcion', 'CION', '[barely a voice, broken] Medalya. … ’Yon pala ’yung bilog.', 'Hawak niya ang medalya. Walang hikbi. Mga luha lang.', { cion: { ex: 'cry', pose: 'heart', drip: cry } }, { v: NIL, prop: [['medalya', -1.35, .86, .2]], at: .7, pad: 1.2, fo: .3 });

// ==== 3 · free of charge
F('3a', 'pinto', 'two', 'VERA', '[warm, polished] Nahanap na po namin siya, Aling Cion.', 'Pagkatapos ng korte. Nasa pinto si Ms. Vera, may bitbit na maliit na projector.', { cion: { ex: 'firm' }, vera: { ex: 'smile' } }, { pad: .1 });
F('3b', 'pinto', 'xcion', 'CION', '[sharp, urgent] Nasaan? Bakit hindi n’yo dalhin sa pulis?', '', { cion: { ex: 'angry' } }, { at: .15, pad: .1 });
F('3c', 'pinto', 'door', 'VERA', '[gentle, reasonable] Wala na pong saksi. Sa korte, wala siyang kasalanan. Dito po, mayroon.', '', { vera: { ex: 'soft' } }, { pad: .3 });
F('3c1', 'pinto', 'xcion', 'CION', '[urgent] Sino siya?', '', { cion: { ex: 'worried' } }, { at: .15, pad: .1 });
F('3c2', 'pinto', 'xdoor', 'VERA', '[a small pause, choosing words] …Isang driver po. Nakapirma na po siya.', 'Hindi niya sinabi kung kanino nagmamaneho.', { vera: { ex: 'smile' } }, { at: .4, pad: .3 });
F('3d', 'pinto', 'cion', 'CION', '[wary] Magkano?', '', { cion: { ex: 'neutral' } }, { at: .2, pad: .1 });
F('3e', 'pinto', 'xdoor', 'VERA', '[bright] Libre po.', '', { vera: { ex: 'happy' } }, { at: .2, pad: .1 });
F('3f', 'pinto', 'cion', 'CION', '[dry, old and wise] Walang libre, hija.', '', { cion: { ex: 'firm' } }, { at: .3, pad: .1 });
F('3g', 'pinto', 'xdoor', 'VERA', '[same smile] Libre po. Basta pinipindot n’yo.', 'Tandaan ang linyang ito.', { vera: { ex: 'smile' } }, { pad: .3 });
C('3h', remote(0), 'VERA', '[light, explaining] Ito po, para umulit. Ito po, kapag tinatanggap n’yo na ang sorry niya.', 'Ang remote: ULIT, malaki at asul. TANGGAPIN, maliit at kulay-abo.', { pad: .1 });
F('3i', 'pinto', 'door', 'VERA', '[confiding, almost a joke] Wala pa pong nakakagamit no’ng pangalawa.', '', { vera: { ex: 'smirk' } }, { at: .2, pad: .4 });
C('3j', button({ press: .8, hand: ['#c98f62', '#6f6a92'] }), null, null, 'I AGREE.', { d: 1.6 });
F('3k', 'patawad', 'wide', null, null, 'Unang gabi. Umilaw ang projector. Lumitaw ang isang lalaki at dahan-dahang lumuhod.', { cion: { ex: 'stunned', stare: 1 } }, { h: { say: false, ex: 'cry' }, v: { notai: 0 }, post: hum, over: ntag('UNANG GABI'), d: 3 });
F('3l', 'patawad', 'holo', 'ARVIN', '[young, shaking, truly sorry] Nanay… ako po ’yung nagmamaneho. Patawad po. Kasalanan ko po.', 'Si Arvin.', {}, { z: RED, h: { ex: 'cry' }, pad: .3 });
F('3m', 'patawad', 'xcion', 'CION', '[exploding, crying, shouting] Bakit hindi ka huminto?! Bakit mo siya iniwan?!', '', { cion: { ex: 'shout', pose: 'fists', tremble: .6, drip: cry } }, { h: { say: false }, pad: .3 });
F('3n', 'patawad', 'xholo', null, null, 'Bumuka ang bibig niya. Walang lumabas. Umiling siya, at yumuko.', {}, { z: RED, h: { say: false, ex: [[-9, 'shock'], [1.2, 'sob']] }, d: 2.4 });
F('3o', 'patawad', 'vera', 'VERA', '[soft, careful wording] Hindi po siya puwedeng sumagot, Aling Cion.', 'Maingat ang piniling salita.', { vera: { ex: 'soft' } }, { h: { say: false }, pad: .1 });
F('3p', 'patawad', 'cion', 'CION', '[bitter, catching her breath] Ah. Recording lang pala.', '', { cion: { ex: 'sad' } }, { h: { say: false }, at: .3, pad: .1 });
F('3q', 'patawad', 'xvera', 'VERA', '[a tiny pause, pleasant] …Parang gano’n na nga po.', 'Kumurap siya. Bihira siyang kumurap.', { vera: { ex: [[-9, 'neutral'], [.6, 'smile']] } }, { h: { say: false }, at: .4, pad: .4 });
F('3r', 'patawad', 'xcion', 'CION', '[trembling, demanding] Ang pangalan ng anak ko. Sabihin mo ang pangalan niya.', '', { cion: { ex: 'cry', drip: one2 } }, { h: { say: false }, pad: .3 });
F('3s', 'patawad', 'vera', 'VERA', '[apologetic, sweet] Wala po ’yon sa script.', '', { vera: { ex: 'soft' } }, { h: { say: false }, at: .3, pad: .5 });
F('3t', 'patawad', 'xcion', 'CION', '[low, cold, deciding] …Ulit.', 'Ang unang beses.', { cion: { ex: 'firm', stare: 1 } }, { h: { say: false }, at: .8, pad: .6 });
F('3u', 'patawad', 'mesaw', 'CION', '[quiet, amazed, to herself] Unang gabing nakatulog ako.', 'Umaga. Isang plato ang malinis. Ang isa, nakahain pa rin para kay Tonton.', { cion: { ex: 'soft', px: -.62, look: 0 } }, { v: { ...OFF, mesa: mesa({ n: 2 }) }, pad: .5 });

// ==== 4 · every night
F('4a', 'patawad', 'holo', 'ARVIN', '[crying] Patawad po, Nanay.', 'Ika-labindalawang gabi. May benda ang kamay niya.', {}, { z: RED, h: {}, v: { hsp: LOOKS.n12 }, over: ntag('IKA-12 GABI'), pad: .1 });
F('4b', 'patawad', 'cion', 'CION', '[on the phone, suspicious] Ms. Vera. Ba’t may benda ang kamay nito? Wala ’to kagabi.', 'Tinawagan niya ang Terms & Co.', { cion: { ex: 'smirk', pose: 'ear' } }, { h: { say: false }, v: { hsp: LOOKS.n12 }, prop: [['cell', -1.12, 1.2, .1]], pad: .1 });
F('4c', 'lobby', 'xvera', 'VERA', '[over the phone, smooth, quick] Ina-update po namin linggo-linggo. Para hindi po kayo magsawa.', '', { vera: { ex: 'smile', pose: 'ear', tab: 0 } }, { at: .15, pad: .4 });
C('4d', remote(31, 47), null, null, 'ULIT. ULIT. ULIT.', { d: 2.2 });
F('4e', 'patawad', 'mesaw', 'CION', '[chatting while eating, grumbling] Ang alat ng sinigang ko. Ang ingay mo kasi, e. Natapon ko ang asin.', 'Ika-apatnapung gabi. Kumakain siya sa harap ng hologram. Kinakausap na niya ito.', { cion: { ex: 'neutral', px: -1.1, look: [[0, 0], [2, 1]] } }, { h: { say: false }, v: { hsp: LOOKS.n40, mesa: mesa({ x: -1.1, n: 2, food: 1 }) }, over: ntag('IKA-40 GABI'), pad: .1 });
F('4f', 'patawad', 'holo', 'ARVIN', '[crying, exhausted] Patawad po, Nanay.', 'Naka-apron siya. Halos hindi maimulat ang mata.', {}, { z: RED, h: {}, v: { hsp: LOOKS.n40 }, at: .15, pad: .1 });
F('4g', 'patawad', 'xcionN', 'CION', '[deadpan] Dapat lang.', 'Halos matawa siya. Tapos napansin niyang halos matawa siya.', { cion: { ex: [[-9, 'smirk'], [1.3, 'stunned']], px: -1.1 } }, { h: { say: false }, v: { hsp: LOOKS.n40 }, at: .3, pad: 1 });
F('4g1', 'patawad', 'mesaw', 'CION', '[fond, telling a story, chuckling] Takot sa ipis ’yon. Cum laude, takot sa ipis! Sumasampa sa mesa.', 'Ika-animnapu’t tatlong gabi. Nagkukuwento na siya tungkol kay Tonton.', { cion: { ex: 'happy', px: -1.1, look: [[0, 1], [3, 0], [4, 1]] } }, { h: { say: false, ex: 'cry', calm: 1 }, v: { mesa: mesa({ x: -1.1, n: 2, food: 1 }) }, over: ntag('IKA-63 GABI'), pad: .1 });
F('4g2', 'patawad', 'holo', 'ARVIN', '[crying, but listening, softer] Patawad po, Nanay.', 'Napatingin siya. Nakikinig ba siya?', {}, { z: RED, h: { ex: 'cry', look: -.8, calm: 1 }, at: .15, pad: .1 });
F('4g3', 'patawad', 'cionN', 'CION', '[amused, tender] Ayaw niya ng okra. Itinatago niya sa ilalim ng kanin. Akala niya, hindi ko nakikita.', '', { cion: { ex: 'smile', px: -1.1, look: [[0, 0], [3, 1]] } }, { h: { say: false, ex: 'cry', calm: 1 }, pad: .4 });
F('4g4', 'patawad', 'xcionN', 'CION', '[realizing, soft] …Sa ’yo ko lang ’to naikuwento.', '', { cion: { ex: [[-9, 'soft'], [1.6, 'sad']], px: -1.1 } }, { h: { say: false, ex: 'cry', calm: 1 }, at: .5, pad: .6 });
F('4h', 'patawad', 'xholo', 'ARVIN', '[shivering, teeth chattering, crying] P-patawad po, Nanay.', 'Ika-siyamnapu’t pitong gabi. Basang-basa siya. Malakas din ang ulan sa bubong ni Aling Cion.', {}, { z: RED, h: {}, v: { hsp: LOOKS.n97 }, over: ntag('IKA-97 GABI'), pad: .3 });
F('4i', 'patawad', 'cion', 'CION', '[absent, motherly] Basang-basa ka. Magpunas ka nga, sisipunin ka n’yan.', 'Kusa itong lumabas sa bibig niya.', { cion: { ex: 'worried', pose: 'offer' } }, { h: { say: false }, v: { hsp: LOOKS.n97 }, pad: .3 });
F('4j', 'patawad', 'xcion', 'CION', '[horrified at herself, then furious] …Ano’ng ginagawa ko? … Ulit. Ulit! Ulit!', 'Nagalit siya sa sarili niya. Ang iba ang sumalo.', { cion: { ex: [[-9, 'stunned'], [2, 'angry']], pose: [[-9, 'offer'], [1, 'fists']], tremble: .4 } }, { h: { say: false }, v: { hsp: LOOKS.n97 }, pad: .3 });
F('4j1', 'pinto', 'two', 'LORNA', '[worried neighbor, gentle] Aling Cion, apat na buwan na kayong hindi lumalabas. Kumusta po kayo?', 'Ika-isandaan at dalawampung gabi. Si Lorna, ang kapitbahay na dating nagbenta ng luha.', { cion: { ex: 'neutral' }, lorna: { ex: 'worried' } }, { v: { rain: 0 }, over: ntag('IKA-120 GABI'), pad: .1 });
F('4j2', 'pinto', 'xcion', 'CION', '[pleasant, distant] Okay lang ako. May bisita ako.', '', { cion: { ex: 'smile' } }, { v: { rain: 0 }, at: .3, pad: .1 });
F('4j3', 'pinto', 'xdoor', 'LORNA', '[confused, peeking inside] …Sino po?', 'Walang tao sa loob. May asul na ilaw lang.', { lorna: { ex: 'worried', look: -1 } }, { v: { rain: 0 }, at: .3, pad: .2 });
F('4j4', 'pinto', 'cion', 'CION', '[already closing the door] Alas-nuwebe na, hija. Hinihintay na niya ’ko.', '', { cion: { ex: 'smile', look: [[0, 1], [1.8, -1]] } }, { v: { rain: 0 }, pad: .5 });
F('4k', 'patawad', 'holo', null, null, 'Ika-isandaan at limampung gabi. Naka-party hat siya. May ngiti pa sa labi niya. Tapos unti-unting nawala.', {}, { z: RED, h: { say: false, ex: [[-9, 'happy'], [1.1, 'stunned'], [1.9, 'sob']] }, v: { hsp: LOOKS.n150 }, over: ntag('IKA-150 GABI'), d: 3.4, st: 1 });
F('4l', 'patawad', 'xcion', 'CION', '[quiet, dangerous, building] Masaya ka? … Nagsasaya ka?!', '', { cion: { ex: [[-9, 'firm'], [1.6, 'shout']], stare: 1, tremble: .5 } }, { h: { say: false }, v: { hsp: LOOKS.n150 }, pad: .1 });
F('4m', 'patawad', 'two', 'CION', '[screaming, crying] ’Yung anak ko, hindi na magbi-birthday! Kahit kailan!', '', { cion: { ex: 'shout', pose: 'point', drip: cry } }, { h: { say: false }, v: { hsp: LOOKS.n150 }, at: .15, pad: .2 });
C('4n', remote(3804, 3844), null, null, 'Apatnapung beses, sunod-sunod.', { d: 3.4 });
F('4n1', 'lobby', 'xvera', 'VERA', '[over the phone, cheerful customer service] Survey lang po. One to five, gaano po kayo ka-satisfied?', 'Tumawag ang Terms & Co.', { vera: { ex: 'happy', pose: 'ear', tab: 0 } }, { at: .15, pad: .1 });
F('4n2', 'patawad', 'cion', 'CION', '[empty, out of breath] …Kulang.', '', { cion: { ex: 'tired', pose: 'ear' } }, { v: OFF, prop: [['cell', -1.12, 1.2, .1]], at: .5, pad: .3 });
F('4n3', 'lobby', 'vera', 'VERA', '[over the phone, bright] Kulang po? Pindutin n’yo lang po ulit!', '', { vera: { ex: 'smile', pose: 'ear', tab: 0 } }, { at: .2, pad: .5 });
F('4o', 'patawad', 'wide', null, null, 'Madaling-araw. Mag-isa siya sa harap ng dalawang plato. Nanlalamig ang ulam.', { cion: { ex: 'tired', px: -.62, look: 0 } }, { v: { ...OFF, mesa: mesa({ n: 2, cover: 1 }) }, d: 2.6 });
F('4p', 'patawad', 'mesaw', 'CION', '[searching, small] Paano nga ulit tumawa si Tonton? …', 'Pumikit siya. Sinubukan niyang alalahanin.', { cion: { ex: [[-9, 'worried'], [2, 'closed']], px: -.62, look: .4 } }, { v: { ...OFF, mesa: mesa({ n: 2, cover: 1 }) }, prop: [['litrato', -.62, 1.0, .5]], pad: .8 });
F('4q', 'patawad', 'xcionM', 'CION', '[terrified, whispering] ’Yung iyak lang ng isa ang naririnig ko.', 'Mas kabisado na niya ang mukha ng pumatay kaysa sa mukha ng anak.', { cion: { ex: 'cry', px: -.62, look: 0, drip: one2 } }, { v: OFF, pad: 1.1, fo: .3 });

// ==== 5 · someone at the door
F('5a', 'patawad', 'two', 'CION', '[tense, slow] Lingon ka sa ’kin.', 'Balik sa ika-214 gabi. Lumapit siya sa hologram.', { cion: { ex: 'worried', px: -1.0 } }, { h: { say: false, ex: 'shock', look: 1, calm: 1 }, v: { hsp: LOOKS.now }, over: ntag('IKA-214 GABI'), pad: .4 });
F('5b', 'patawad', 'xholo', null, null, 'Dahan-dahang lumingon ang hologram. Tumingin siya nang diretso sa kaniya.', {}, { z: RED, h: { say: false, ex: [[-9, 'shock'], [1.3, 'cry']], look: [[-9, 1], [.7, .4], [1, -.2], [1.3, -.8]], calm: 1 }, v: { hsp: LOOKS.now }, d: 3 });
F('5c', 'patawad', 'xcion', 'CION', '[barely breathing] …Naririnig mo ’ko?', '', { cion: { ex: 'stunned', stare: 1 } }, { h: { say: false, ex: 'cry', calm: 1 }, v: { hsp: LOOKS.now }, at: .4, pad: .7 });
F('5d', 'patawad', 'wide', null, null, 'Namatay ang projector. Katahimikan. Tapos, tatlong katok sa pinto.', { cion: { ex: 'shock' } }, { v: OFF, post: zap, d: 2.6 });
F('5e', 'pinto', 'two', 'REY', '[out of breath, urgent, polite] Kayo po ba si Aling Cion? … Pakiusap po. Huwag n’yo na pong pindutin.', 'Isang lalaking basa sa ulan. Hindi niya kilala. Kilala natin.', { cion: { ex: 'worried' }, rey: { ex: 'worried' } }, { pad: .2 });
F('5f', 'pinto', 'xcion', 'CION', '[defensive] Sino ka? Recording lang ’yon.', '', { cion: { ex: 'firm' } }, { at: .15, pad: .1 });
F('5g', 'pinto', 'xdoor', 'REY', '[soft, certain] Hindi po, Nay. Kanina ko lang po siya nakita. Nasa kanto.', '', { rey: { ex: 'sad' } }, { pad: .7 });
F('5h', 'eskinita', 'two', 'NINI', '[chatting happily] Papa, dalawa po ’yung akin, ha? ’Yung may keso.', 'KANINA, 8:59 PM. Si Arvin, totoong tao. Kasama ang anak, may dalang tinapay.', { arvin: { ex: 'smile', pose: 'chest', look: 1 }, nini: { ex: 'happy', look: -1 } }, { v: { av: { band: '#4fb0ff', sick: 1 } }, over: ntag('KANINA · 8:59 PM'), prop: [['tinapay', -.33, 1.05, .15]], pad: .2 });
F('5i', 'eskinita', 'kneel', 'ARVIN', '[gasping in pain, then sobbing] Patawad po, Nanay. Kasalanan ko po.', 'Umilaw ang pulseras niya. Bumagsak siya sa tuhod sa gitna ng daan.', { arvin: { ex: 'sob', legs: 'kneel', dy: 36, hl: [18, 36], hr: [-18, 36], tremble: .8, drip: cry } }, { v: { av: { band: '#4fb0ff', sick: 1 } }, at: .5, pad: .2 });
F('5j', 'eskinita', 'nini', 'NINI', '[small, used to it] Papa, nakatingin po sila.', 'Sanay na siya. Iyon ang masakit.', { nini: { ex: 'sad' }, arvin: { ex: 'sob', legs: 'kneel', dy: 36, hl: [18, 36], hr: [-18, 36], tremble: .8 } }, { v: { av: { band: '#4fb0ff', sick: 1 } }, pad: .3 });
F('5k', 'eskinita', 'rey', 'REY', '[careful, crouching to listen] Kuya? Kanino ka humihingi ng tawad?', 'Lahat ay umiwas. Si Rey, huminto.', { rey: { ex: 'worried', pose: 'offerL' }, nini: { ex: 'worried', look: 1 } }, { pad: .1 });
F('5l', 'eskinita', 'nini', 'NINI', '[matter-of-fact, innocent] Bawal po siyang sumagot. Kay Nanay Cion po. Gabi-gabi po.', 'Ang bata ang nakapagsabi. Hindi siya pumirma ng kahit ano.', { nini: { ex: 'neutral', look: 1 }, arvin: { ex: 'sob', legs: 'kneel', dy: 36, hl: [18, 36], hr: [-18, 36], tremble: .8 } }, { v: { av: { band: '#4fb0ff', sick: 1 } }, pad: .5 });
F('5m', 'pinto', 'xcion', 'CION', '[shaking her head, refusing] Hindi. … Ina-update lang daw nila linggo-linggo.', '', { cion: { ex: 'stunned' } }, { pad: .3 });
F('5n', 'paupahan', 'kneel', 'ARVIN', '[sobbing] Patawad po, Nanay.', 'Ang ika-12 gabi, mula sa kabila: nabitawan niya ang kutsilyo sa kusina.', { arvin: { ex: 'sob', legs: 'kneel', dy: 36, hl: [18, 36], hr: [-18, 36], tremble: .6 } }, { v: { av: { band: '#4fb0ff', benda: 1 } }, over: ntag('IKA-12 GABI'), at: .1, pad: 0 });
F('5n1', 'lobby', 'old', 'ARVIN', '[exhausted, begging] Ma’am, itigil n’yo na po. Tinanggal na po ako sa trabaho.', 'Bumalik siya sa Terms & Co.', { arvin: { ex: 'worried', pose: 'beg', look: 1 }, vera: { ex: 'smile', px: -1.5, look: 1 } }, { v: { av: { band: '#4fb0ff', benda: 1 } }, pad: .1 });
F('5n2', 'lobby', [-1.5, 1.45, [.41, .41], [1000, 800]], 'VERA', '[sympathetic, reading] ‘Hanggang tanggapin po ng kabilang panig.’ Pinirmahan n’yo po, Sir.', '', { vera: { ex: 'soft', px: -1.5, look: 1 } }, { at: .2, pad: .1 });
F('5n3', 'lobby', 'xarvin', 'ARVIN', '[small, afraid] Paano po kung hindi niya tanggapin?', '', { arvin: { ex: 'worried', look: -1 } }, { v: { av: { band: '#4fb0ff', benda: 1 } }, at: .2, pad: .1 });
F('5n4', 'lobby', [-1.5, 1.47, [.41, .41], [1160, 900]], 'VERA', '[bright, as if it were good news] E ’di, libre po ulit bukas.', '', { vera: { ex: 'happy', px: -1.5, look: 1 } }, { at: .3, pad: .6 });
F('5o', 'gabi', 'kneel', 'ARVIN', '[sobbing, freezing] P-patawad po, Nanay.', 'Ang ika-97: sa gilid ng kalsada, sa ilalim ng ulan.', { arvin: { ex: 'sob', legs: 'kneel', dy: 36, hl: [18, 36], hr: [-18, 36], tremble: 1 } }, { v: { novan: 1, av: { band: '#4fb0ff', wet: 1 } }, over: ntag('IKA-97 GABI'), at: .1, pad: 0 });
F('5o1', 'paupahan', 'wide', 'NINI', '[helpful, practical, sweet] Papa, malapit na po mag-alas-nuwebe. Nilagay ko na po ’yung unan mo sa sahig.', 'Anim na taong gulang. Alam na niya ang iskedyul ng tuhod ng ama niya.', { arvin: { ex: 'sad' }, nini: { ex: 'smile', look: -1 } }, { v: { av: { band: '#4fb0ff' } }, over: ntag('IKA-130 GABI'), prop: [['unan', -.02, .14, .5]], pad: .5 });
F('5o2', 'paupahan', 'xarvin', 'ARVIN', '[holding back tears, smiling for her] …Salamat, ’nak. Ang galing mo.', '', { arvin: { ex: [[-9, 'cry'], [1, 'soft']], look: 1, pose: 'chest', drip: one2 } }, { v: { av: { band: '#4fb0ff' } }, at: .5, pad: .6 });
F('5o3', 'paupahan', 'nini', 'NINI', '[curious, innocent] Papa, sino po si Nanay Cion?', '', { nini: { ex: 'neutral', look: -1 } }, { at: .2, pad: .1 });
F('5o4', 'paupahan', 'arvin', 'ARVIN', '[careful, honest] …Nanay siya ng taong nasaktan ko.', '', { arvin: { ex: 'sad', look: [[0, 0], [1.4, 1]], pose: 'chest' } }, { v: { av: { band: '#4fb0ff' } }, at: .5, pad: .2 });
F('5o5', 'paupahan', 'nini', 'NINI', '[thinking hard] Nag-sorry na po kayo?', '', { nini: { ex: 'worried', look: -1 } }, { at: .2, pad: .1 });
F('5o6', 'paupahan', 'arvin', 'ARVIN', '[tired, soft] Oo, ’nak. Araw-araw.', '', { arvin: { ex: 'tired', look: 1, pose: 'chest' } }, { v: { av: { band: '#4fb0ff' } }, at: .3, pad: .1 });
F('5o7', 'paupahan', 'nini', 'NINI', '[genuinely confused] E… bakit po kailangan pang ulitin?', 'Walang naisagot si Arvin.', { nini: { ex: 'worried', look: -1 } }, { at: .3, pad: .8 });
F('5p', 'paupahan', 'two', 'NINI', '[singing softly, then confused] Happy birthday to… Papa? … ’Yung cake ko po.', 'Ang ika-150: kaarawan ni Nini. Nakaluhod si Arvin, naka-party hat. Nakasindi pa ang kandila.', { arvin: { ex: 'sob', legs: 'kneel', dy: 36, hl: [18, 36], hr: [-18, 36], tremble: .8, look: 0 }, nini: { ex: [[-9, 'happy'], [2, 'worried']], look: -1 } }, { v: { party: 1, av: { band: '#4fb0ff', hat: 1, top: 'polo', c1: '#f0b848' } }, over: ntag('IKA-150 GABI'), pad: .9 });
F('5q', 'pinto', 'xcion', 'CION', '[hollow, whispering] Birthday ng anak niya. … Apatnapung beses ko siyang pinindot.', '', { cion: { ex: 'cry', look: 0, drip: cry, tremble: .5 } }, { at: .8, pad: .9 });
F('5r', 'pinto', 'xdoor', 'REY', '[kind] Hindi n’yo po alam, Nay.', '', { rey: { ex: 'sad' } }, { at: .3, pad: .3 });
F('5s', 'pinto', 'xcion', 'CION', '[honest, no excuses] Nakita ko ’yung benda. Nakita ko ’yung ulan. … Alam ko, hijo. Ayoko lang magtanong.', 'Hindi siya nagtago sa dahilan.', { cion: { ex: 'cry', look: [[0, 0], [3.8, 1]], drip: one2 } }, { at: .6, pad: 1, fo: .3 });

// ==== 6 · whose is this
F('6a', 'patawad', 'duo', 'CION', '[numb, stubborn] Iniwan niya ang anak ko sa ulan. Tama lang ’yon sa kaniya.', 'Pinapasok niya si Rey.', { cion: { ex: 'firm', look: [[0, 0], [2.4, 1]] }, rey: { ex: 'sad' } }, { v: OFF, pad: .2 });
F('6b', 'patawad', 'xrey', 'REY', '[distracted, suddenly still] …Nay. Saan n’yo po nakuha ’yan?', 'May nakita siya sa mesa.', { rey: { ex: [[-9, 'sad'], [.4, 'stunned']], look: 1, stare: 1 } }, { v: OFF, at: .6, pad: .3 });
F('6c', 'patawad', [1.9, .72, [.44, .44], [820, 700]], null, null, 'Ang maliit na mesa. Sa tabi ng kape: isang earpiece na may ilaw na orange. Nandoon na ito mula pa noong simula.', {}, { z: 3.1, v: OFF, d: 2.8 });
F('6d', 'patawad', 'cion', 'CION', '[dismissive, tender] Kay Tonton ’yan. Kasama sa supot ng pulis.', '', { cion: { ex: 'sad' } }, { v: OFF, at: .2, pad: .1 });
F('6e', 'patawad', 'rey', 'REY', '[careful] Nagsusuot po ba siya ng gan’to?', 'Nasa palad na ni Rey ang earpiece.', { rey: { ex: 'worried', pose: 'chest' } }, { v: NT, prop: [['tai', -.03, 1.1, .2]], pad: .1 });
F('6f', 'patawad', 'xcion', 'CION', '[remembering, then slowing down] Ayaw no’n ng may nakasuksok sa tainga. Hindi raw niya ’ko— … maririnig.', '', { cion: { ex: [[-9, 'soft'], [2.6, 'stunned']] } }, { v: NT, pad: .5 });
F('6g', 'patawad', 'xcion', 'CION', '[dread] …Kanino ’yan?', '', { cion: { ex: 'worried', stare: 1 } }, { v: NT, at: .4, pad: .2 });
F('6h', 'patawad', 'xrey', 'REY', '[quiet] Sa nagmamaneho po.', '', { rey: { ex: 'sad' } }, { v: NT, at: .3, pad: .7 });
F('6i', 'patawad', 'rey', 'REY', '[honest, ashamed] Nagkaro’n din po ako n’yan. Pinapaganda niya ang lahat ng masakit. Sabi ng asawa ko, ‘May sakit ako.’ Ang dinig ko po, ‘Okay lang ako.’', 'Dalawang taon. Isang buong pag-aasawa sa ilang pangungusap.', { rey: { ex: 'cry', pose: [[-9, 'chest'], [3, 'heart']], look: [[0, -1], [3, 0], [7, -1]], drip: [[1, 5]] } }, { v: NT, pad: .3 });
F('6j', 'patawad', 'cion', 'CION', '[softly] Nasaan na siya?', '', { cion: { ex: 'soft' } }, { v: NT, at: .3, pad: .1 });
F('6k', 'patawad', 'xrey', 'REY', '[simple, no self-pity] Wala na po. … Pero hindi po ’to nagbubura, Nay. Nagtatago lang.', '', { rey: { ex: [[-9, 'sad'], [1.6, 'firm']] } }, { v: NT, pad: .4 });
F('6k1', 'patawad', 'cion', 'CION', '[hesitant] Pinakinggan mo ’yung sa ’yo?', '', { cion: { ex: 'worried' } }, { v: NT, at: .2, pad: .1 });
F('6k2', 'patawad', 'rey', 'REY', '[quiet, remembering] Opo. Lahat ng hindi ko narinig. Isang taon ko pong inubos.', '', { rey: { ex: 'cry', look: [[0, -1], [1, 0]] } }, { v: NT, pad: .2 });
F('6k3', 'patawad', 'xcion', 'CION', '[afraid of the answer] …Masakit?', '', { cion: { ex: 'worried' } }, { v: NT, at: .3, pad: .2 });
F('6k4', 'patawad', 'xrey', 'REY', '[a small smile through tears] Opo. … Pero siya po ’yon, e.', '', { rey: { ex: 'laughcry' } }, { v: NT, at: .5, pad: .7 });
F('6l', 'patawad', 'duo', 'CION', '[trembling, afraid] Nandiyan pa… ’yung gabing ’yon?', '', { cion: { ex: 'stunned' }, rey: { ex: 'sad', pose: 'offerL' } }, { v: NT, prop: [['tai', -.62, 1.1, .2]], pad: .3 });
C('6m', listahan, null, null, 'Sa cellphone ni Rey: ITINAGONG TUNOG. Busina. Kalabog. Sigaw. At labing-isang minutong boses.', { d: 3.4 });
F('6n', 'patawad', 'xrey', 'REY', '[gentle, passing on her words] Kung masakit po… pakinggan n’yo. Bilin ’yan ng asawa ko.', 'Linya ni Alma mula sa Episode 1.', { rey: { ex: 'cry' } }, { v: NT, pad: .3 });
F('6o', 'patawad', 'xcion', 'CION', '[bracing herself, a mother] Sige. … Iparinig mo sa ’kin.', 'Kinuha niya ang litrato ni Tonton at niyakap.', { cion: { ex: 'firm', look: 0 } }, { v: NT, prop: LIT, pad: .8, fo: .3 });

// ==== 7 · what it hid
C('7a', time('ANG NARINIG NIYA', '9:38 PM'), null, null, 'Text card. Una, ang bersyon ng device.', { d: 2 });
F('7b', 'van', 'wide', 'NINI', '[over the phone, sleepy, sweet] Papa, uwi ka na po?', 'Sa loob ng van ng Terms & Co. Mainit ang ilaw. May magandang kanta. Orange ang ilaw sa tainga ni Arvin.', { arvin: { ex: 'smile' } }, { v: { tawag: 1, av: { ear: '#ff8a3c' } }, pad: .1 });
F('7c', 'van', 'arvin', 'ARVIN', '[tired, warm, loving] Pauwi na ’ko, ’nak. Last delivery na ’to.', 'Parehong salita. Parehong gabi.', { arvin: { ex: 'happy' } }, { v: { tawag: 1, av: { ear: '#ff8a3c' } }, at: .2, pad: .4 });
F('7d', 'van', 'xarvin', 'VERA', '[recorded device voice, soothing, robotic] Calm mode po tayo. Para sa ligtas na biyahe.', 'Walang busina, walang ulan. Musika lang.', { arvin: { ex: 'soft' } }, { v: { av: { ear: '#ff8a3c' } }, pad: .3 });
F('7e', 'van', 'xarvin', 'VERA', '[recorded device voice, soothing, robotic] Lubak lang po.', 'Yumanig ang van. Nagulat siya. Kumurap ang ilaw na orange.', { arvin: { ex: 'shock', tremble: [[0, 1], [1.4, 0]] } }, { v: { tigil: 1, av: { ear: '#ff8a3c' } }, post: (t) => .5 * (1 - ss(t, .1, .5)), at: .9, pad: .3 });
F('7f', 'gabi', 'wide', 'ARVIN', '[calling out into the rain, worried] May tao ba r’yan? … Okay lang kayo?', 'HUMINTO ang van. Bumaba ang bintana ng takot sa mukha niya. Binuksan niya ang pinto.', { arvin: { ex: 'worried', pose: 'mouth', look: -1 } }, { v: { pintuan: 1, av: { ear: '#ff8a3c' } }, pad: .3 });
C('7g', basa({ wave: '#8fe4ff' }), 'DARIO', '[bright, cheerful, too perfect, robotic] Okay lang po kami! Salamat po! Ingat kayo!', 'Isang boses mula sa dilim. Malinaw, masaya. Masyadong malinis.', { pad: .3 });
F('7h', 'gabi', 'xarvin', 'ARVIN', '[a huge relieved breath, smiling] Haay. Salamat sa Diyos.', 'Ngumiti siya. Ito ang ngiting nakita ni Dario.', { arvin: { ex: [[-9, 'worried'], [.5, 'smile']], look: -1, pose: 'heart' } }, { v: { pintuan: 1, av: { ear: '#ff8a3c' } }, pad: .4 });
C('7i', basa({ far: 1 }), null, null, 'Pagsara ng pinto, nahulog ang earpiece sa basang kalsada. Umalis ang van. Nakikinig pa rin ang device.', { d: 3 });
F('7j', 'patawad', 'xcion', 'CION', '[stunned, everything shifting] …Huminto siya.', 'Sa sala. Pitong buwang galit, at isang salita.', { cion: { ex: 'stunned', look: 0, stare: 1 } }, { v: NT, prop: LIT, at: .8, pad: .7 });
F('7k', 'patawad', 'rey', 'REY', '[very soft] Opo. Nagtanong po siya.', '', { rey: { ex: 'cry' } }, { v: NT, at: .3, pad: .5 });
F('7l', 'patawad', 'xcion', 'CION', '[steady, terrified] Ngayon, ’yung totoo.', '', { cion: { ex: 'firm', drip: one2 } }, { v: NT, prop: LIT, at: .4, pad: .6 });
F('7m', 'gabi', 'empty', 'ARVIN', '[calling out into the rain, worried] May tao ba r’yan? … Okay lang kayo?', 'Parehong sandali. Wala nang musika. Totoong ulan. Bakanteng kalsada, dalawang headlight.', {}, { v: { pintuan: 1 }, over: ntag('ANG TOTOO'), at: .3, pad: .1 });
C('7n', basa({ wave: '#ff8a5a' }), 'DARIO', '[screaming, desperate, voice cracking] Hindi! Tulungan mo kami! Huwag kang umalis! Kuya!', 'Ang boses ni Dario, buong lakas.', { at: .15, pad: .2 });
C('7o', basa({ far: 1 }), null, null, 'Paalis na ang van. Lumalayo ang dalawang pulang ilaw. Katahimikan.', { d: 2.6 });
C('7p', kamay(), 'DARIO', '[panting, then steady and tender] Nandito ako, ’toy. Hawak kita. … Hindi ako aalis.', 'Ulan. Isang hindi kilalang tao na hindi umalis.', { pad: .6 });
F('7q', 'patawad', 'xcion', null, null, 'Tinakpan niya ang bibig niya.', { cion: { ex: 'sob', pose: 'mouth', drip: cry, tremble: .5 } }, { v: NT, d: 2 });
C('7r', basa({ wave: '#ffd27a' }), 'TONTON', '[weak, worried about small things] Kuya… ’yung medalya ko po?', '', { at: .4, pad: .1 });
C('7s', medalya, 'DARIO', '[crying, trying to sound cheerful] Nandito. Hawak mo. Ang kintab, o.', '', { at: .2, pad: .4 });
C('7s1', poste(), 'TONTON', '[weak, starting to laugh] Hinulaan ni Nanay kanina… kaldero raw po.', '', { at: .3, pad: .1 });
C('7s2', kamay(), 'DARIO', '[bursting out laughing while crying] Kaldero?!', '', { at: .1, pad: .1 });
C('7s3', sanaw(), 'TONTON', '[a real, bright, helpless laugh, weak but happy] Haha… opo! Kaldero!', 'Dalawang estranghero, tumatawa sa ulan.', { at: .1, pad: .4 });
F('7s4', 'patawad', 'xcion', 'CION', '[gasping, laughing and crying, recognizing it] ’Yon. … ’Yon ang tawa niya.', 'Ang tawang akala niya’y nakalimutan na niya.', { cion: { ex: 'laughcry', pose: 'heart', drip: cry } }, { v: NT, at: .5, pad: .9 });
C('7t', kamay(), 'TONTON', '[weak, smiling, peaceful] Pakisabi kay Nanay… pauwi na ’ko.', 'Narinig na niya ito noon, isinigaw ni Nena. Ngayon, sa sariling boses ng anak niya.', { at: .6, pad: .9 });
F('7u', 'patawad', 'duo', 'CION', '[crying, answering him] Oo, ’nak. … Oo.', '', { cion: { ex: 'sob', pose: 'clasp', drip: cry, tremble: .5 }, rey: { ex: 'cry', look: -1 } }, { v: NT, prop: LIT, at: .3, pad: .5 });
C('7v', poste(), 'TONTON', '[very faint, tender, half laughing] Tsaka… kumain na kamo siya. Huwag na niya ’kong hintayin.', 'Ang huling salita niya.', { at: .5, pad: 1.4 });
F('7w', 'patawad', 'xcion', 'CION', '[broken open, finally saying it] Love din, ’nak. … Love din.', 'Ang salitang nahiya siyang sabihin noon. Ngayon, malakas.', { cion: { ex: 'laughcry', pose: 'heart', look: 0, drip: cry } }, { v: NT, prop: LIT, at: 1, pad: 1.4 });
F('7x1', 'patawad', 'cion', 'CION', '[wiping her face, needing to know] ’Yung lalaki. Sino siya?', '', { cion: { ex: 'cry' } }, { v: NT, prop: LIT, at: .3, pad: .1 });
F('7x2', 'patawad', 'rey', 'REY', '[soft] Nasa dulo po. Tinanong siya ng ambulansiya.', '', { rey: { ex: 'soft', pose: 'chest' } }, { v: NT, prop: [['tai', -.03, 1.1, .2]], at: .2, pad: .2 });
C('7x3', basa({ wave: '#ffd27a' }), 'DARIO', '[out of breath, humble, over the rain] Dario po. Dario Ramos. … Hindi ko po siya kaano-ano. Ayoko lang po siyang mag-isa.', '', { pad: .5 });
F('7x4', 'patawad', 'xcion', 'CION', '[recognizing the name, stunned] Ramos. … Asawa ni Nena.', 'Ang babaeng nakatabi niya sa korte. Ang babaeng hindi na nakakaalala.', { cion: { ex: 'stunned', look: 0 } }, { v: NT, at: .6, pad: 1, fo: .4 });

// ==== 8 · the better offer
F('8a', 'pinto', 'door', 'VERA', '[pleasant, at the door, slightly out of breath] Magandang gabi po. May nagbukas po yata ng device namin.', 'Hindi pa sumisikat ang araw. Nasa pinto na si Ms. Vera.', { vera: { ex: 'smile' } }, { pad: .2 });
F('8b', 'pinto', 'xcion', 'CION', '[low, dangerous] Sa inyo siya nagmamaneho.', '', { cion: { ex: 'angry', stare: 1 } }, { at: .3, pad: .2 });
F('8c', 'pinto', 'xdoor', 'VERA', '[by the book, bright] Required po sa lahat ng driver. Bumaba po ang aksidente nang siyamnapung porsiyento.', '', { vera: { ex: 'happy' } }, { pad: .1 });
F('8d', 'pinto', [.95, 1.42, [.41, .41], [900, 720]], 'REY', '[quiet, cutting] Bumaba po ang aksidente? O ’yung nakarinig?', 'Hawak ni Rey ang papel.', { rey: { ex: 'firm', px: .95, pose: 'chest' }, vera: { ex: 'neutral' } }, { prop: [['papel', 1.0, 1.02, .15]], pad: .3 });
F('8e', 'pinto', 'xdoor', 'VERA', '[a beat, still smiling] …’Yung naitala po.', 'Hindi siya nagsinungaling. Kailanman.', { vera: { ex: [[-9, 'neutral'], [.8, 'smile']] } }, { at: .6, pad: .5 });
C('8f', pahina('SORRY ON REPEAT™ · PAHINA 88 NG 512', ['The Sincerity Band returns the original sound', 'to the Speaker, so that all tears are real.', 'Each replay renews the settlement', 'in favor of the Company.', 'Replays are free of charge.'], [2, 3]), 'REY', '[reading slowly, sickened] ‘Bawat ulit, bayad na ang Company.’ Kaya po libre.', 'Pahina 88. Bawat pindot ay pirma na wala nang kasalanan ang Company.', { pad: .3 });
F('8g', 'pinto', 'xcion', 'CION', '[realizing, sick] Anim na libong beses… kayo ang pinatawad ko.', '', { cion: { ex: 'stunned' } }, { at: .6, pad: .8 });
F('8h', 'pinto', 'door', 'VERA', '[warm, moving on] Isauli n’yo lang po ’yung earpiece. May kapalit po. Mas maganda.', 'Inilapag niya ang projector sa sahig.', { vera: { ex: 'smile' } }, { pad: .3 });
F('8h1', 'pinto', 'xcion', 'CION', '[bitter] Ano’ng mas maganda sa totoo?', '', { cion: { ex: 'firm' } }, { at: .2, pad: .1 });
F('8h2', 'pinto', 'xdoor', 'VERA', '[sincerely believing it] ’Yung masaya po.', '', { vera: { ex: 'soft' } }, { at: .3, pad: .4 });
F('8i', 'pinto', 'wide', 'TONTON', '[bright, home at last] Nay! Nandito na ’ko!', 'Sa pinto, sa ilaw, si Tonton. Nakauwi.', { cion: { ex: 'shock' } }, { v: { hol: 1 }, h: { stand: 1, wave: 1, ex: 'happy', look: -.7 }, post: hum, at: .9, pad: .5 });
F('8j', 'pinto', 'xcion', 'CION', '[a breath, a child’s voice] …Tonton?', '', { cion: { ex: [[-9, 'stunned'], [.8, 'cry']], drip: cry } }, { v: { hol: 1 }, h: { stand: 1, say: false, ex: 'happy' }, at: .5, pad: .5 });
F('8k', 'pinto', 'xdoor', 'VERA', '[tender, tempting] Gabi-gabi po. Alas-nuwebe. Uuwi po siya.', 'Ito ang alok na hindi matatanggihan ng kahit sinong ina.', { vera: { ex: 'soft', px: .1 } }, { pad: .3 });
F('8k1', 'pinto', 'xcion', 'CION', '[a tiny, longing voice] …Sabay kaming kakain?', '', { cion: { ex: 'hopeful', drip: one2 } }, { v: { hol: 1 }, h: { stand: 1, say: false, ex: 'happy' }, at: .5, pad: .2 });
F('8k2', 'pinto', 'door', 'VERA', '[softly closing the sale] Opo. Habambuhay po. Ibigay n’yo lang po ’yung isang gabi.', 'Ang gabing iyon lang ang ebidensiya.', { vera: { ex: 'smile' } }, { pad: .4 });
F('8l', 'pinto', [.95, 1.42, [.41, .41], [900, 720]], 'REY', '[honest, crying quietly] Hindi ko po kayo masisisi, Nay. … Pinindot ko rin po ’yung akin.', '', { rey: { ex: 'cry', px: .95 } }, { v: { hol: 1 }, h: { stand: 1, say: false, ex: 'happy' }, pad: .5 });
F('8m', 'pinto', [-.28, 1.24, [.44, .44], [760, 600]], null, null, 'Lumapit siya. Inayos niya ang kuwelyo ng anak na gawa sa ilaw.', { cion: { ex: 'soft', px: -.5, pose: 'offer' } }, { v: { hol: 1 }, h: { stand: 1, say: false, ex: 'smile', look: -.8 }, d: 3 });
F('8n', 'pinto', [-.28, 1.24, [.44, .44], [800, 620]], 'CION', '[tender, testing without meaning to] Kumain ka na, ’nak?', '', { cion: { ex: 'laughcry', px: -.5, pose: 'offer' } }, { v: { hol: 1 }, h: { stand: 1, say: false, ex: 'smile', look: -.8 }, at: .4, pad: .3 });
F('8o', 'pinto', 'xholo', 'TONTON', '[cheerful, perfect] Opo, Nay! Busog na busog po ako.', '', {}, { z: 4.4, v: { hol: 1 }, h: { stand: 1, ex: 'happy', look: -.6 }, at: .2, pad: .7 });
F('8p', 'pinto', 'xcion', 'CION', '[gently, heartbreak and clarity] …Ang anak ko, laging hindi pa kumakain.', 'Doon niya nalaman.', { cion: { ex: [[-9, 'stunned'], [1.4, 'sad']], drip: one2 } }, { v: { hol: 1 }, h: { stand: 1, say: false, ex: 'happy' }, at: 1, pad: .7 });
F('8q', 'pinto', 'xdoor', 'VERA', '[helpful, eager] Puwede po naming palitan ’yung sagot.', 'Ang pinakanakakatakot na linya, sabi nang may malasakit.', { vera: { ex: 'happy' } }, { at: .3, pad: .6 });
F('8r', 'pinto', 'cion', 'CION', '[calm, certain] Alam ko, hija. Kaya nga ayoko.', '', { cion: { ex: 'soft' } }, { v: { hol: 1 }, h: { stand: 1, say: false, ex: 'happy' }, at: .4, pad: .4 });
F('8s', 'pinto', 'xdoor', 'VERA', '[first crack, warning] Hindi na po ’yan mauulit, Aling Cion.', '', { vera: { ex: 'worried' } }, { at: .3, pad: .3 });
F('8t', 'pinto', 'xcion', 'CION', '[simple, at peace, crying] ’Yon nga ang totoo. … Isang beses lang.', '', { cion: { ex: 'cry', drip: one2 } }, { v: { hol: 1 }, h: { stand: 1, say: false, ex: 'smile' }, at: .5, pad: .7 });
F('8u', 'pinto', 'wide', null, null, 'Namatay ang ilaw. Pinto na lang, at ulan.', { cion: { ex: 'soft', look: 1 } }, { v: { hol: 0 }, post: zap, d: 2.6 });
F('8v', 'pinto', 'cion', 'CION', '[taking up the remote, firm] ’Yung pangalawang button. Gumagana ba ’yon?', '', { cion: { ex: 'firm' } }, { at: .3, pad: .2 });
F('8w', 'pinto', 'xdoor', 'VERA', '[losing her smile, fast] Kapag tinanggap n’yo po, mawawala ang settlement. Puwede na kaming— Aling Cion, sandali po—', 'Unang beses siyang hindi nakatapos ng pangungusap.', { vera: { ex: [[-9, 'neutral'], [2.2, 'shock']] } }, { at: .15, pad: 0 });
C('8x', remote(6412, 6412, { ok: 1 }), null, null, 'TANGGAPIN. Sa unang pagkakataon.', { d: 2.8 });
F('8x1', 'pinto', 'xdoor', 'VERA', '[small, lost] …Wala pa pong gumagawa n’yan.', '', { vera: { ex: 'stunned' } }, { at: .5, pad: .2 });
F('8x2', 'pinto', 'xcion', 'CION', '[gentle, tired] Baka wala lang nagsabi sa kanila… na puwede pala.', '', { cion: { ex: 'soft' } }, { at: .3, pad: .7 });
F('8y', 'paupahan', 'two', null, null, 'Sa kabilang dako: namatay ang ilaw ng pulseras. Natanggal ito sa kamay ni Arvin. Napatingin si Nini.', { arvin: { ex: [[-9, 'worried'], [1, 'stunned']], pose: 'chest', look: 0 }, nini: { ex: 'worried' } }, { v: { av: { sick: 1 } }, d: 3, fo: .4 });

// ==== 9 · his name
C('9a', nine, null, null, 'Kinabukasan. Alas-nuwebe.', { d: 1.8 });
F('9b', 'pinto', 'pair', null, null, 'Nasa pinto si Arvin, totoong tao. Tumunog ang orasan. Bumagsak siya sa tuhod, kusa.', { cion: { ex: 'worried', look: 1 }, arvin: { ex: 'sob', legs: 'kneel', dy: 36, hl: [18, 36], hr: [-18, 36], tremble: .5 } }, { v: { av: { sick: 1 } }, d: 3 });
F('9c', 'pinto', 'xcion', 'CION', '[quiet, shocked] Hindi ako pumindot.', '', { cion: { ex: 'stunned' } }, { at: .5, pad: .3 });
F('9d', 'pinto', 'xkneel', 'ARVIN', '[ashamed, hoarse, his own words for the first time] …Sanay na po ’yung tuhod ko.', 'Unang salita niyang hindi nakasulat.', { arvin: { ex: 'cry', legs: 'kneel', dy: 36, hl: [18, 36], hr: [-18, 36] } }, { v: { av: { sick: 1 } }, at: .6, pad: .8 });
F('9e', 'pinto', 'pair', 'CION', '[gruff, helping him up] Tumayo ka. … Tumayo ka, hijo.', 'Hinawakan niya ang mga siko nito.', { cion: { ex: 'sad', px: -.62, pose: 'offer' }, arvin: { ex: 'cry', legs: 'kneel', dy: [[0, 36], [1.8, 36], [2.6, 0]], hl: [18, 36], hr: [-18, 36] } }, { v: { av: { sick: 1 } }, pad: .3 });
F('9f', 'pinto', 'arvin', 'ARVIN', '[crying, plain] Nagtanong po ako no’n, Nay. Ang dinig ko po, ‘Okay lang po kami.’ … Kinabukasan ko na po nalaman.', '', { arvin: { ex: 'cry', pose: 'clasp', drip: cry } }, { v: { av: { sick: 1 } }, pad: .3 });
F('9g', 'pinto', 'cion', 'CION', '[needing to know] Bakit ka pumirma?', '', { cion: { ex: 'worried' } }, { at: .2, pad: .1 });
F('9h', 'lobby', 'old', 'ARVIN', '[eager, desperate to do right] Gusto ko po talagang mag-sorry. Kahit isang beses lang po.', 'ALAALA: ang lobby. Hindi siya napilit. Gusto niya.', { arvin: { ex: 'cry', pose: 'clasp', look: 1 }, vera: { ex: 'smile', px: -1.5, look: 1 } }, { over: ntag('PITONG BUWAN NA ANG NAKALIPAS'), pad: .3 });
F('9i', 'pinto', 'arvin', 'ARVIN', '[struggling to say it] Tuwing pumipindot po kayo… ibinabalik nila sa ’kin ’yung totoong tunog. ’Yung sigaw niya.', 'Kaya totoo ang luha gabi-gabi.', { arvin: { ex: 'cry', pose: 'chest', look: [[0, -1], [3, 0]] } }, { v: { av: { sick: 1 } }, pad: .5 });
F('9j', 'pinto', 'xcion', 'CION', '[horrified, whispering] Anim na libo… apat na raan…', 'Hindi niya natapos ang bilang.', { cion: { ex: 'sob', pose: 'mouth', drip: cry, tremble: .5 } }, { at: .6, pad: .8 });
F('9k', 'pinto', 'xdoor', 'ARVIN', '[soft, almost smiling through tears] Alam ko pong takot siya sa ipis. … Na itinatago niya ’yung okra sa ilalim ng kanin.', '', { arvin: { ex: 'laughcry', look: [[0, 0], [2.8, -1]] } }, { v: { av: { sick: 1 } }, pad: .4 });
F('9k1', 'pinto', 'xcion', 'CION', '[stunned] …Nakikinig ka?', '', { cion: { ex: 'stunned' } }, { at: .5, pad: .2 });
F('9k2', 'pinto', 'arvin', 'ARVIN', '[humble, afraid to ask] Gabi-gabi po. Pero hindi n’yo po nabanggit… Ano po ang pangalan niya?', 'Ang tanong na hinihintay ni Aling Cion nang 214 gabi.', { arvin: { ex: 'cry', pose: 'clasp', look: [[0, -1], [2, 0], [3.4, -1]] } }, { v: { av: { sick: 1 } }, pad: .9 });
F('9l', 'pinto', 'xcion', 'CION', '[proud, crying, each word a gift] Tonton. Antonio Reyes. Cum laude. … Laging gutom.', 'Isinuot niya ang medalya sa litrato.', { cion: { ex: [[-9, 'cry'], [2.6, 'laughcry']], drip: cry } }, { prop: [['litrato', -.9, .84, .2]], at: .9, pad: .7 });
F('9m', 'pinto', 'xdoor', 'ARVIN', '[slowly, to the photo, owning it] Tonton. … Huminto ako, pero hindi ako bumaba. Dapat bumaba ako. … Patawad.', 'Ang unang totoong sorry. Walang script. Isang beses lang.', { arvin: { ex: 'cry', pose: 'heart', drip: cry } }, { v: { av: { sick: 1 } }, at: .8, pad: 1.4 });
F('9n', 'pinto', 'cion', 'CION', '[honest, not unkind] Hindi pa kita kayang patawarin.', '', { cion: { ex: 'sad' } }, { at: .8, pad: .2 });
F('9o', 'pinto', 'arvin', 'ARVIN', '[nodding, accepting] Alam ko po.', '', { arvin: { ex: 'sad' } }, { v: { av: { sick: 1 } }, at: .3, pad: .4 });
F('9o1', 'pinto', 'cion', 'CION', '[offering it, gentle] Pero gusto kong malaman mo… hindi siya nag-isa no’n.', '', { cion: { ex: 'soft' } }, { at: .5, pad: .2 });
F('9o2', 'pinto', 'xdoor', 'ARVIN', '[breaking, disbelieving] …Po?', '', { arvin: { ex: 'stunned' } }, { v: { av: { sick: 1 } }, at: .3, pad: .2 });
F('9o3', 'pinto', 'xcion', 'CION', '[smiling, crying] May humawak sa kamay niya. Pinatawa pa siya.', '', { cion: { ex: 'laughcry', drip: one2 } }, { pad: .6 });
F('9p', 'pinto', 'xcion', 'CION', '[hard to say, looking at the child] …Patawad din. Sa birthday ng anak mo.', '', { cion: { ex: 'cry', look: [[0, 0], [1.4, 1]], drip: one2 } }, { at: .6, pad: .7 });
F('9q', 'pinto', 'nini', 'NINI', '[curious, shy] Papa, siya po ba si Nanay Cion?', 'Sumilip si Nini mula sa likod niya.', { nini: { ex: 'neutral', look: -1 } }, { at: .3, pad: .4 });
F('9r', 'pinto', 'two', 'CION', '[automatic, a mother’s question] Kumain na ba kayo?', '', { cion: { ex: 'soft' }, arvin: { ex: 'cry' }, nini: { ex: 'neutral' } }, { v: { av: { sick: 1 } }, at: .4, pad: .3 });
F('9s', 'pinto', 'xdoor', 'ARVIN', '[embarrassed, small] …Hindi pa po.', 'Ang sagot ni Tonton. Hindi niya alam.', { arvin: { ex: 'worried', look: 0 } }, { v: { av: { sick: 1 } }, at: .5, pad: .8 });
F('9t', 'pinto', 'xcion', null, null, 'Natigilan si Aling Cion. Tapos, unti-unti, ngumiti.', { cion: { ex: [[-9, 'stunned'], [1.4, 'laughcry']], drip: [[1, 1.8]] } }, { d: 3 });
F('9u', 'patawad', 'mesaw', 'NINI', '[mouth full, delighted] Ang asim po! … Ang sarap!', 'Sinigang. Nakaupo sina Arvin at Nini sa tabi ni Aling Cion. Ginamit niya ang plato ni Tonton.', { cion: { ex: 'smile', px: -1.35, look: 1 }, nini: { ex: 'happy', px: -.62, pz: 3.72, look: -1, y: 0, fig: { y: .22 } }, arvin: { ex: 'laughcry', px: .1, pz: 3.75 } }, { v: { ...NIL, av: { sick: 1 }, mesa: mesa({ food: 1 }) }, pad: .3 });
F('9u1', 'patawad', 'mesaw', null, null, 'Tumingin si Nini sa kaliwa. Sa kanan. Itinago niya ang okra sa ilalim ng kanin.', { cion: { ex: 'smile', px: -1.35, look: 0 }, nini: { ex: 'smirk', px: -.62, pz: 3.72, look: [[0, -1], [1, 1], [2, 0]], fig: { y: .22 } }, arvin: { ex: 'smile', px: .1, pz: 3.75, look: 1 } }, { v: { ...NIL, av: { sick: 1 }, mesa: mesa({ food: 1 }) }, d: 3 });
F('9u2', 'patawad', [-1.35, 1.25, [.42, .42], [1000, 800]], 'CION', '[deadpan, eyes shining] …Nakita ko ’yon.', 'Unang tunay na ngiti niya sa buong episode.', { cion: { ex: [[-9, 'smirk'], [1.4, 'laughcry']], look: 1 } }, { v: { ...NIL, av: { sick: 1 } }, at: .4, pad: 1.2, fo: .5 });

// ==== 10 · is there a witness
F('10a', 'pasilyo', 'wide', null, null, 'Ang parehong bangko sa korte. Numero 0216. Dumating si Nena, akay ni Mila.', { cion: { ex: 'neutral', legs: 'sit', pose: 'clasp' }, nena: { ex: 'neutral', legs: 'sit', pose: 'lap' }, mila: { ex: 'soft' } }, { v: { num: '0216' }, prop: [['litrato', -.5, .84, .2]], d: 2.8 });
F('10b', 'pasilyo', 'cion', 'CION', '[warm, careful] Hija. Naaalala mo ’ko?', '', { cion: { ex: 'soft', legs: 'sit', pose: 'lap' } }, { v: { num: '0216' }, pad: .1 });
F('10c', 'pasilyo', 'nena', 'NENA', '[friendly, a little unsure] Opo. Kayo po ’yung nag-ayos ng kuwelyo ko.', 'Bagong alaala. Kaniya ito.', { nena: { ex: 'smile', legs: 'sit', pose: 'lap' } }, { v: { num: '0216' }, pad: .2 });
F('10d', 'pasilyo', 'xcion', 'CION', '[gentle] May ipinangako ka sa ’kin no’n. Na ikukuwento mo sa ’kin ang lahat.', '', { cion: { ex: 'soft', legs: 'sit', pose: 'lap' } }, { v: { num: '0216' }, pad: .1 });
F('10e', 'pasilyo', 'nena', 'NENA', '[ashamed] Pasensiya na po, Nay. Wala na po talaga, e.', '', { nena: { ex: 'sad', legs: 'sit', pose: 'lap', look: 0 } }, { v: { num: '0216' }, pad: .3 });
F('10f', 'pasilyo', 'two', 'CION', '[taking her hand] Kaya ako na ang magkukuwento.', 'Inilagay niya sa palad ni Nena ang earpiece.', { cion: { ex: 'smile', legs: 'sit', pose: 'offer' }, nena: { ex: 'worried', legs: 'sit', pose: 'lap' } }, { v: { num: '0216' }, prop: [['tai', .05, 1.0, .2]], pad: .4 });
C('10g', kamay(), 'DARIO', '[steady, tender, over the rain] Nandito ako, ’toy. Hawak kita. … Hindi ako aalis.', 'Narinig ni Nena ang boses ng asawa niya.', { pad: .5 });
F('10h', 'pasilyo', 'xnena', 'NENA', '[crying without knowing why] Sino po ’yan? … Ba’t ako umiiyak?', '', { nena: { ex: [[-9, 'stunned'], [1.4, 'cry']], legs: 'sit', pose: 'heart', drip: cry, look: 0 } }, { v: { num: '0216' }, at: .7, pad: .3 });
F('10i', 'pasilyo', 'milaT', 'MILA', '[crying, smiling] Si Dario ’yan, Nena.', '', { mila: { ex: 'laughcry' } }, { v: { num: '0216' }, at: .4, pad: .5 });
F('10j', 'pasilyo', 'xnena', 'NENA', '[laughing through tears, in wonder] …Ang ingay niya.', 'Iyon din ang sabi niya noon, sa kusina.', { nena: { ex: 'laughcry', legs: 'sit', pose: 'heart', drip: cry } }, { v: { num: '0216' }, at: .8, pad: 1.1 });
F('10j1', 'pasilyo', 'xcion', 'CION', '[grateful, holding her hand] Hindi niya iniwan ang anak ko. … Kaya hindi ka rin namin iiwan.', '', { cion: { ex: 'cry', legs: 'sit', pose: 'offer', drip: one2 } }, { v: { num: '0216' }, pad: .8 });
F('10k', 'pasilyo', 'atty', 'ATTY', '[sheepish, sincere] Handa na po tayo, Nay. Libre po. … ’Yung totoong libre.', 'Ang abogado ng Episode 4. Nasa kabilang panig na siya ngayon.', { atty: { ex: 'soft' } }, { v: { num: '0216' }, pad: .3 });
F('10l', 'pasilyo', 'wide', 'HUKOM', '[calling from inside the courtroom, formal] Reyes, laban sa Terms and Company. … May saksi po ba?', 'Parehong tanong noon. Noon, mag-isa siya.', { cion: { ex: 'firm', look: 1 }, nena: { ex: 'worried', legs: 'sit', pose: 'lap', look: 1 }, mila: { ex: 'neutral', look: 1 } }, { v: { num: '0216' }, pad: .7 });
F('10m', 'pasilyo', 'xcionS', 'CION', '[standing tall, clear] Mayroon po.', '', { cion: { ex: 'firm', look: [[0, 0], [.6, 1]] } }, { v: { num: '0216' }, at: .8, pad: .5 });
F('10n', 'pasilyo', 'rey', 'REY', '[stepping forward] Ako po. Dalawang taon ko pong hindi narinig ang asawa ko.', '', { rey: { ex: 'firm', look: 1 } }, { v: { num: '0216' }, at: .2, pad: .1 });
F('10o', 'pasilyo', 'lorna', 'LORNA', '[steady, dignified] Ako po. Ipinagbili ko ang luha ko.', '', { lorna: { ex: 'firm' } }, { v: { num: '0216' }, at: .2, pad: .1 });
F('10p', 'pasilyo', 'grace', 'GRACE', '[firm, warm] Ako po. Isang libong gabi, hindi umabot ang boses ko.', '', { grace: { ex: 'firm' } }, { v: { num: '0216' }, at: .2, pad: .1 });
F('10q', 'pasilyo', 'arvin', 'ARVIN', '[scared, certain] Ako po ang nagmamaneho.', 'Kusang-loob. Alam niya ang kapalit.', { arvin: { ex: 'worried', pose: 'clasp' } }, { v: { num: '0216', av: { sick: 1 } }, at: .4, pad: .4 });
F('10r', 'pasilyo', 'nenaS', 'NENA', '[trembling, brave] Wala po akong maalala, Your Honor. … Pero nandito po ako.', '', { nena: { ex: 'firm', px: 0, look: [[0, 0], [2.6, 1]] } }, { v: { num: '0216' }, at: .5, pad: .7 });
F('10s', 'pasilyo', 'all', null, null, 'Lahat sila, magkakatabi. Dating mga extra sa kuwento ng isa’t isa. Bumukas ang pinto ng Sala 3.', { lorna: { ex: 'firm', px: -1.95, look: 1 }, rey: { ex: 'firm', px: -1.2, look: 1 }, cion: { ex: 'firm', px: -.5, look: 1, pz: 3.95 }, nena: { ex: 'firm', px: .2, look: 1, pz: 4 }, mila: { ex: 'firm', px: .85, look: 1, pz: 4 }, grace: { ex: 'firm', px: 1.45, look: 1 }, arvin: { ex: 'firm', px: 2.1, look: -1 } }, { v: { num: '0216', av: { sick: 1 } }, prop: [['litrato', -.5, .84, .3]], d: 3.6 });
F('10t', 'hukom', 'judge', 'HUKOM', '[stern] Pag-aari raw ng Company ang recording. Ano’ng sagot ng depensa?', 'Ang parehong hukom ng Episode 4.', { hukom: { fig: { y: .3 }, ex: 'firm' } }, { pad: .1 });
F('10u', 'korte', 'xvera', 'VERA', '[polished, a little too fast] Itinago lang po namin, Your Honor. Para hindi po sila masaktan.', '', { vera: { ex: 'smile' } }, { at: .2, pad: .3 });
F('10v', 'korte', [-.7, 1.22, [.42, .42], [1100, 860]], 'CION', '[simple, unshakable] Masakit po, Your Honor. … Pero akin po ’yon.', 'Siya na ang nakatayo sa gitna ng korte.', { cion: { ex: 'firm', px: -.7, look: 0, drip: one2 } }, { prop: [['litrato', -.7, .8, .2]], at: .6, pad: .9 });
F('10w', 'hukom', 'judge', 'HUKOM', '[a long breath, decided] Tinatanggap ng korte. … Iparinig n’yo. Lahat.', 'Pumukpok ang maso.', { hukom: { fig: { y: .3 }, ex: 'soft', pose: 'offer' } }, { at: .6, pad: .4 });
C('10x', basa({ wave: '#ff8a5a' }), 'DARIO', '[screaming, desperate, voice cracking] Tulungan mo kami! Huwag kang umalis!', 'Unang beses na narinig ng lahat.', { at: .1, pad: .2 });
F('10y', 'korte', [-.7, 1.36, [.42, .42], [1000, 800]], 'ARVIN', '[standing, no tears left, plain] Huminto po ako. Hindi po ako bumaba. … ’Yon po ang kasalanan ko.', 'Walang pulseras. Nakatayo siya.', { arvin: { ex: 'sad', px: -.7, look: [[0, 0], [3, -1]] } }, { v: { av: { sick: 1 } }, at: .8, pad: .9, fo: .5 });

// ==== 11 · page one
F('11a', 'lobby', 'two', 'VERA', '[warm, polished, as always] Masakit po ba, ma’am? Pirma lang po rito.', 'Ang lobby. May bagong kliyente. Hinihintay pa ang hatol, kaya bukas pa rin ang Terms & Co.', { cli: { ex: 'cry' }, vera: { ex: 'smile' } }, { pad: .2 });
C('11b', button({ hand: ['#dba274', '#8fa9b8'], press: 99 }), null, null, 'Nakabitin ang daliri sa I AGREE.', { d: 1.6 });
F('11c', 'lobby', 'old', 'CION', '[beside her, casual, kind] Binasa mo na ba, hija?', 'May tumabi sa kaniya.', { cli: { ex: 'worried', px: -.6, look: -1 }, cion: { ex: 'smile' } }, { at: .3, pad: .1 });
F('11d', 'lobby', 'xcli', 'CLI', '[sniffling, embarrassed] …Hindi pa po. Ang haba po, e.', '', { cli: { ex: 'cry', look: -1 } }, { at: .2, pad: .1 });
F('11e', 'lobby', 'cion', 'CION', '[settling in, cheerful] Halika. Wala naman akong lakad.', '', { cion: { ex: 'happy', pose: 'offer' } }, { at: .2, pad: .2 });
F('11f', 'lobby', 'vera', 'VERA', '[nervous laugh] Ma’am, limandaan at labindalawang pahina po ’yan.', '', { vera: { ex: 'worried' } }, { at: .2, pad: .1 });
F('11g', 'lobby', 'xcion', 'CION', '[dry, smiling] Anim na libong beses nga, nakaya ko.', '', { cion: { ex: 'smirk' } }, { at: .2, pad: .4 });
C('11h', pahina('TERMS & CONDITIONS · PAHINA 1 NG 512', ['YOU MAY SAY NO.'], [0], { z: 96, warm: 1 }), 'CION', '[reading slowly, then stopping] ‘Pahina isa. … Puwede kang tumanggi.’', 'Ang pinakaunang linya. Limang episode, walang nakabasa.', { at: .6, pad: 1 });
F('11i', 'lobby', 'xvera', 'VERA', '[small, real, no customer service voice] …Nakalagay po ’yan?', 'Sa unang pagkakataon, nawala ang ngiti.', { vera: { ex: 'stunned', stare: 1 } }, { at: .8, pad: .5 });
F('11j', 'lobby', 'xcion', 'CION', '[looking at her properly, soft] Ikaw rin ba, hija? … Pumirma ka rin?', '', { cion: { ex: 'worried' } }, { at: .4, pad: .4 });
F('11k', 'lobby', 'xvera', 'VERA', '[a whisper, eyes filling] …Hindi ko pa po nababasa ’yung akin.', 'Hinawakan niya ang asul na ilaw sa tainga niya.', { vera: { ex: [[-9, 'stunned'], [1.4, 'cry']], pose: 'ear', tab: 0, drip: [[1, 2.2]] } }, { at: .9, pad: .9 });
F('11k1', 'lobby', 'xcion', 'CION', '[making room, warm] O, umupo ka. Tatlo na tayo.', '', { cion: { ex: 'smile', pose: 'offer' } }, { at: .6, pad: .5 });
F('11k2', 'lobby', [-.75, 1.15, [.48, .48], [440, 330]], null, null, 'Tatlong babae sa isang tablet, nagbabasa. Sa likod nila, humaba ang pila. Lahat, nagbabasa.', { cion: { ex: 'smile', px: -1.5, look: 1 }, cli: { ex: 'soft', px: -.75, look: -1 }, vera: { ex: 'cry', px: 0, look: -1 } }, { d: 4, fo: .5 });
F('11l', 'patawad', 'mesaw', 'CION', '[quiet, content, to the photo] Kumain na ’ko, ’nak.', 'Alas-nuwebe. Wala nang projector. Isang plato. Nasa mesa ang litrato, nakasabit ang medalya.', { cion: { ex: 'soft', px: -.62, look: .5 } }, { v: M2({ n: 1, food: 1 }), prop: [['litrato', -.12, .98, .5], ['medalya', .1, .84, .54]], at: 1, pad: 1.4 });
F('11m', 'patawad', 'wide', null, null, 'Pinatay niya ang ilaw. Hindi na niya nilingon ang orasan.', { cion: { ex: 'smile', px: -.62, look: 0 } }, { v: M2({ n: 1 }), d: 3.4, fo: 1.2 });
C('11n', words([['May sorry na inuulit.', .4, [.42, .43], [70, 56]], ['May sorry na totoo.', 1.7, [.53, .51], [70, 60], '#ffd84a']]), null, null, 'Text card.', { d: 4.4 });
C('11o', words([['TERMS & CONDITIONS', .3, [.42, .43], [96, 74], '#ffcfa4', 'Cinzel'], ['W A K A S', 1.2, [.56, .52], [64, 54]]]), null, null, 'Wakas ng series.', { d: 4 });
C('11p', words([['Kung ikaw si Aling Cion,', .2, [.42, .43], [72, 60]], ['hanggang ilang ulit ka?', .9, [.53, .5], [72, 60], '#ffd84a']]), null, null, 'Tanong para sa comments.', { d: 3.8 });
C('11z', words([['Kung ikaw si Aling Cion,', .2, [.4, .41], [72, 60]], ['hanggang ilang ulit ka?', .9, [.5, .48], [72, 60], '#ffd84a'], ['Buong episode: YouTube', 1.9, [.64, .57], [56, 50], '#ff9a4a']]), null, null, 'REELS LANG: tanong at paanyaya sa buong episode.', { d: 4.4 }); SHOTS[SHOTS.length - 1].Ronly = 1;
const RIDS = '1b 1c 1d 1e 1f 1g 1k 2b 2c 2d 2l 2m 2n 2q 2r 3e 3g 3l 3m 3r 3s 3t 4e 4f 4g 4k 4l 4m 4n 5b 5c 5e 5h 5i 5l 5o1 5o5 5o6 5o7 5p 5q 6b 6c 6d 6f 6h 7c 7e 7f 7g 7h 7j 7n 7p 7s1 7s2 7s3 7s4 7t 7v 7w 8f 8g 8i 8n 8o 8p 8q 8r 8x 9c 9d 9e 9k 9l 9m 9n 9r 9s 9t 11h 11l 11z'.split(' ');

for (const s of SHOTS) s.R = RIDS.includes(s.id) ? 1 : 0; for (const k of RIDS) if (!SHOTS.find(s => s.id === k)) throw 'no ' + k;
export const CUT = SHOTS.filter(s => SHORT ? s.R : !s.Ronly); let acc = 0; for (const s of CUT) { s.t0 = acc; acc += s.d; } export const TOTAL = acc; export const BY = Object.fromEntries(SHOTS.map(s => [s.id, s]));
export function frame(g, id, i, fps = 60) { const s = BY[id], t = i / fps, T = (s.t0 || 0) + t; if (s.ln && VO[id]) { if (s.mouthAt !== s.at) { s.mouthAt = s.at; s.vo = [...Array(Math.round(s.at * 50)).fill(0), ...VO[id][1]]; } speak(id, s.vo); } else speak(null); for (const k in VAR) delete VAR[k]; Object.assign(VAR, s.v || {}); if (s.set === 'korte') VAR.judge = judge; CAST.mila.ear = null; CAST.rey.ear = null; { const a = CAST.arvin, u = VAR.av || {}; for (const k of ['ear', 'band', 'sick', 'wet', 'benda', 'hat', 'apron']) delete a[k]; Object.assign(a, { top: 'hoodie', c1: '#5a6068' }, u); } MOVE.mate = MOVE.earOn = false; VAR.soft = 1; g.setTransform(1, 0, 0, 1, 0, 0); g.globalAlpha = 1; g.filter = 'none'; g.globalCompositeOperation = 'source-over';
  if (s.card) { MOVE.x = MOVE.y = MOVE.hy = MOVE.cx = MOVE.z = null; MOVE.f = 1; s.card(g, t, s.d); } else { drawScene(g, s, t, T, Math.round(T * fps)); tilt(g, s.roll); grade2(g, s.pal); } if (s.over) s.over(g, t, s.d); if (s.post) glitch(g, T, s.post(t));
  const k = Math.max(s.fi ? 1 - ss(t, 0, s.fi) : 0, s.fo ? ss(t, s.d - s.fo, s.d) : 0); if (k > 0) { g.fillStyle = `rgba(3,5,8,${k})`; g.fillRect(0, 0, W, H); } }

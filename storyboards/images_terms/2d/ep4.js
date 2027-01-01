// TERMS & CONDITIONS · Episode 4: DELETE FOR EVERYONE. 16:9 is the full YouTube episode, 9:16 is the Reels cut (RIDS), both from one voice recording.
import { drawScene, sin, ss, V } from './moves.js';
import { W, H, at, rect, ell, circ, poly, line, curve, INK, ui, MOVE } from './stage.js';
import { CAST } from './cast.js';
import { VAR } from './locations.js';
import { shot, A, ghost, words, scroll, button, glitch, LOOK, BF, speak } from './trailer.js';
import { time, eptitle } from './ep1_cards.js';
import { mini } from './ep2_sets.js';
import { vigil } from './ep3_sets.js';
import { slip, MEM, judge } from './ep4_sets.js';
import { VO } from './ep4_voice.js';
import { camera } from './ep4_cine.js';
import { grade2, tilt } from './ep1_cine.js';
import { note, call, news, clause, count, orange, waiver, nine } from './ep4_cards.js';
export const SHORT = V && !/full/.test(location.search);   // the 4-minute Reels cut; ?full=1 gives the whole episode in 9:16, timed like the 16:9 one
// shots that only the long 9:16 version shows: stand further back so nobody is cut off at the sides
const ROOM = { '11a': .78, '11e': .78, '11w': .78 }; function roomy(id, c) { const k = V && !SHORT && ROOM[id]; return k ? [c[0], c[1], c[2], [c[3][0], c[3][1] * k], c[4]] : c; }
BF.tirahan = [1080, .47]; BF.pasilyo = [1040, .48]; BF.hukom = [1080, .5]; BF.bodega = [1040, .5];
Object.assign(LOOK, { tirahan: { bl: 2.6, rim: ['#ffd9a0', 0, -6], sh: '44,38,46' }, pasilyo: { bl: 2.6, rim: ['#fff0d0', -6, -3], sh: '50,46,56' }, hukom: { bl: 3, rim: ['#ffd9a0', 0, -6], sh: '30,24,40', top: [.92, 3.1] }, bodega: { bl: 2.4, rim: ['#ff9a4a', -6, -3], sh: '30,20,40' } });
const Z = { tirahan: 4, pasilyo: 4.15, hukom: 3.8, bodega: 4, korte: 6.15, lobby: 6.7, eskinita: 4.6, patawad: 3.7, archive: 3.9 };
// framings per place: [x, head height, [q 16:9, 9:16], [scale 16:9, 9:16], x in 9:16]
const one = (x, h, s = [900, 720]) => [x, h, [.41, .41], s], X = [1140, 890];
const CAM = {
  tirahan: { wide: [0, 1.15, [.5, .5], [330, 300]], two: [0, 1.26, [.44, .44], [600, 460]], nena: one(.5, 1.28), xnena: one(.5, 1.31, X), dario: one(-.55, 1.38), xdario: one(-.55, 1.41, X), mila: one(1.2, 1.32), xmila: one(1.2, 1.35, X), sink: [.3, 1.14, [.46, .46], [620, 480]], sinkx: one(.48, 1.28, [980, 780]), mem: [0, 1.24, [.44, .44], [640, 480]], memn: one(.5, 1.28), fam: [.15, 1.1, [.47, .47], [500, 370]], nena0: one(.2, 1.28), xnena0: one(.2, 1.31, X), two0: [.5, 1.28, [.44, .44], [680, 560]] },
  pasilyo: { wide: [0, 1.15, [.52, .52], [270, 260]], two: [0, 1.06, [.45, .45], [620, 480]], nena: one(.5, 1.12), xnena: one(.5, 1.14, X), cion: one(-.5, 1.02), xcion: one(-.5, 1.04, X), atty: one(-.6, 1.46), xatty: one(-.6, 1.48, X), vera: one(.75, 1.45), xvera: one(.75, 1.47, X) },
  hukom: { judge: [0, 1.62, [.42, .42], [820, 660]] }, bodega: { wide: [0, 1.15, [.52, .52], [320, 300]], dario: one(0, 1.12, [820, 660]), xdario: one(0, 1.15, [1080, 850]) },
  korte: { wide: [0, 1.75, [.52, .52], [150, 170]], nena: [0, 1.1, [.45, .45], [860, 700]], xnena: [0, 1.12, [.43, .43], [1160, 900]], vera: one(1.35, 1.44), xvera: one(1.35, 1.47, X), atty: one(-1.55, 1.46), xatty: one(-1.55, 1.48, X), cion: one(-4.6, 1.25), xcion: one(-4.6, 1.28, X) },
  lobby: { wide: [0, 1.15, [.55, .55], [175, 190]], two: [.12, 1.22, [.44, .44], [470, 380]], nena: one(-.6, 1.28), xnena: one(-.6, 1.31, [1160, 900]), vera: one(.85, 1.45), xvera: one(.85, 1.47, [1160, 900]) },
  eskinita: { fam: [.15, 1.1, [.47, .47], [560, 420]], lia: one(.2, .84), dario: one(-.45, 1.38), mem: [0, 1.12, [.46, .46], [520, 440]], memn: one(.5, 1.28), two: [-.05, 1.25, [.44, .44], [600, 460]], nenaA: one(-.5, 1.28), mila: one(.4, 1.3), xmila: one(.4, 1.33, X), xgrace: one(-.5, 1.31, X) },
  archive: { wide: [.1, 1.2, [.5, .5], [300, 280]], cion: one(-.45, 1.25), vera: one(.35, 1.45), xvera: one(.35, 1.47, X) },
  patawad: { cion: one(-1.35, 1.25), vera: one(-.2, 1.45, [840, 680]), xvera: one(-.2, 1.47, [1080, 850]) } };
const POS = { tirahan: { nena: [.5, 4], nenaY: [.5, 4], dario: [-.55, 4], darioY: [-.55, 4], darioW: [-.55, 4], mila: [1.2, 4], grace: [-.5, 4], lia: [1.4, 3.95], ino: [-1.1, 4] }, pasilyo: { nena: [.5, 4.15], cion: [-.5, 4.15], atty: [-.6, 4], vera: [.75, 4] }, hukom: { hukom: [0, 3.8] }, bodega: { darioW: [0, 4] }, korte: { nena: [0, 6.15], vera: [1.35, 6.1], atty: [-1.55, 6], cion: [-4.6, 6] }, lobby: { nena: [-.6, 6.7], vera: [.85, 6.7] }, eskinita: { dario: [-.45, 4.6], darioY: [-.6, 4.6], nenaY: [.55, 4.6], lia: [.2, 4.5], mila: [.4, 4.6], grace: [-.5, 4.6], nena: [-.5, 4.6] }, archive: { cion: [-.5, 3.9], vera: [.35, 3.95] }, patawad: { cion: [-1.35, 3.7], vera: [-.2, 4] } };
const SIT = { pasilyo: { nena: 1, cion: 1 }, korte: { nena: 1 }, bodega: { darioW: 1 } };
const LOOKTO = { nena: -1, nenaY: -1, dario: 1, darioY: 1, darioW: 1, mila: -1, grace: 1, lia: -1, ino: 1, vera: -1, atty: 1, cion: 1, hukom: 0 }, IDLE = { nena: 'clasp', nenaY: 'clasp', dario: 'rest', darioY: 'rest', darioW: 'rest', mila: 'clasp', grace: 'clasp', lia: 'rest', ino: 'rest', vera: 'tablet', atty: 'clasp', cion: 'clasp', hukom: 'clasp' };
const TURN = { 'korte:nena': 0, 'lobby:nena': 1 };
const wordsIn = (s) => s.replace(/\[[^\]]*\]/g, '').trim().split(/\s+/).filter(w => w !== '…').length;
export const SHOTS = [];
const GAP = .36, LEAD = (a) => a > .5 ? a * .8 : .16,   // pace: the picture cuts into the line and out right after it; only marked pauses breathe
  span = (id, ln) => VO[id] ? VO[id][0] : .25 + wordsIn(ln) / 2.75 + (/…/.test(ln) ? .35 : 0), hold = (d, a, l) => Math.max(d, +(a + l + .4).toFixed(1));   // recorded speed of Episode 2
const F = (id, set, cam, sp, ln, act_, who, o = {}) => { const [x, h, q, s, xv] = roomy(id, Array.isArray(cam) ? cam : CAM[set][cam]), at0 = LEAD(o.at ?? .5), len = ln ? span(id, ln) : 0, d = o.d ? hold(+(o.d * (SHORT ? .72 : .8)).toFixed(1), ln ? at0 : 0, len) : ln ? +(at0 + len + (o.pad ?? 1.15) * (SHORT ? .34 : .76) + (SHORT ? 0 : .16)).toFixed(1) : SHORT ? 2.4 : 3;
  const list = Object.entries(who), z = Z[set], me = (sp || '').toLowerCase(), tk = sp && who[me] ? [at0, at0 + len] : null;
  SHOTS.push({ id, sp: sp || null, ln: ln || null, at: at0, len, act_, v: o.v || {}, over: o.over, post: o.post, fi: o.fi, fo: o.fo, st: o.st, ...shot(set, z, { x, h, q, s, xv, push: o.push ?? 1.1 }, { d, act: (t) => (g) => { for (const [w, a] of list) { const draw = (g) => { const [px, pz] = POS[set][w] || [0, z], sit = SIT[set]?.[w]; A(g, w, a.px ?? px, a.pz ?? pz, t, { pose: IDLE[w], look: TURN[set + ':' + w] ?? LOOKTO[w], tab: w === 'vera', ...(sit ? { legs: 'sit' } : {}), ...(me === w ? { talk: tk } : {}), ...a }); }; if (a.gone) ghost(g, t, ss(t, ...a.gone), draw); else draw(g); } for (const [k, x, y, dz] of o.prop || []) held(g, k, x, y, z - (dz ?? .16), t); } }) }); const S = SHOTS[SHOTS.length - 1]; S.i = SHOTS.length; camera(S, { x, h, q, s, xv, push: o.push ?? 1.1, name: Array.isArray(cam) ? 'two' : cam }, z, who[me] ? me : null, x); };
// an insert or a text card; a line here is heard over the picture
const C = (id, card, sp, ln, act_, o = {}) => { const at0 = LEAD(o.at ?? .5), len = ln ? span(id, ln) : 0; SHOTS.push({ id, sp: sp || null, ln: ln || null, at: at0, len, act_, d: o.d ? hold(+(o.d * .84).toFixed(1), ln ? at0 : 0, len) : +(at0 + len + .45).toFixed(1), card, over: o.over, post: o.post, fi: o.fi, fo: o.fo, st: o.st, voice: !!ln }); };
const held = (g, k, x, y, z, t) => at(g, x, y + (k === 'kariton' ? 0 : .004 * sin(t * 2.1)), z, () => {
  if (k === 'tasa') { rect(g, -8, -11, 16, 13, '#fff', INK, 1.7, 2); circ(g, 10, -5, 4, null, INK, 1.8); ell(g, 0, 3, 14, 3.4, '#fff', INK, 1.5); ell(g, 0, -11, 8, 2.2, '#6a3f26', INK, 1); }
  if (k === 'susi') { circ(g, 0, 0, 5, null, '#d8a83c', 3); line(g, 0, 5, 0, 18, '#d8a83c', 3); line(g, 0, 17, 5, 17, '#d8a83c', 2.6); line(g, 0, 12, 4, 12, '#d8a83c', 2.6); rect(g, -13, -3, 8, 13, '#e0566a', INK, 1.2, 2); }
  if (k === 'plato') { ell(g, 0, 0, 25, 8, '#fff', INK, 2); ell(g, 0, -1, 16, 4.6, '#eef2f4', 'rgba(0,0,0,.25)', 1); }
  if (k === 'cell') { g.save(); g.rotate(.2); rect(g, -5, -10, 10, 20, '#101216', INK, 1.6, 2.5); circ(g, 0, 7, 1.2, '#9fe8b8'); g.restore(); }
  if (k === 'payong') { g.save(); g.rotate(.25); line(g, 0, -30, 0, 26, INK, 4); poly(g, [[-7, 20], [7, 20], [3, -26], [-3, -26]], '#c0392b', INK, 2); curve(g, [[0, -28], [0, -42], [9, -40]], '#8a5e3c', 4); g.restore(); }
  if (k === 'note') slip(g, 0, -12, 24, -.06);
  if (k === 'polo') { poly(g, [[-10, -20], [10, -20], [24, -8], [16, 0], [14, -2], [15, 24], [-15, 24], [-14, -2], [-16, 0], [-24, -8]], CAST.dario.c1, INK, 2); poly(g, [[-9, -21], [0, -10], [9, -21], [4, -25], [-4, -25]], '#93b070', INK, 1.4); for (let i = 0; i < 3; i++) circ(g, 0, -3 + i * 9, 1.3, '#f0ece4'); }
  if (k === 'bolpen') { g.save(); g.rotate(.5); rect(g, -2, -15, 4, 24, '#2a5fc0', INK, 1.2, 1); poly(g, [[-2, 9], [2, 9], [0, 14]], INK); g.restore(); }
  if (k === 'litrato') { rect(g, -15, -19, 30, 37, '#8a6230', INK, 2); rect(g, -11.5, -15.5, 23, 30, '#dfe8ee', INK, 1); g.save(); g.beginPath(); g.rect(-11.5, -15.5, 23, 30); g.clip(); ell(g, 0, 15, 11, 9, '#f4f4f0', INK, 1.2); mini(g, 0, -1, 7, { ...CAST.jia, hair: 'mop', hc: '#1d1a1c', lashes: false }); g.restore(); circ(g, 7, 12, 2.6, '#ffd24a', INK, .8); }
  if (k === 'kariton') { line(g, -44, -76, 44, -76, '#8a5e3c', 7); for (const u of [-33, 33]) { for (const v of [-6, 6]) line(g, u + v, -74, u + v, -48, '#6b452c', 2.4); rect(g, u - 17, -50, 34, 46, '#c8d0d6', INK, 2.4, 5); rect(g, u - 17, -38, 34, 5, '#9aa4ac'); ell(g, u, -50, 17, 5, '#e4e9ec', INK, 2); } ui(g, 'TAHO', -33, -22, 9, '#8a2f1c'); ell(g, 6, -2, 15, 3.4, '#fff8ea', INK, 1.4); circ(g, 12, -4, 2, '#8a4a20'); circ(g, 1, -4, 2, '#8a4a20'); } });
const cry = [[1, .4], [-1, 1.2], [1, 2.1], [-1, 3], [1, 3.9]], one2 = [[1, 1.2]], W1 = { wake: 1, bare: 1 }, R = { rain: 1 }, RO = { rain: 1, open: 1 }, SK = { sink: .5 }, CO = { cold: 1, bare: 1 }, N0 = { mem: 1 }, T1 = { mem: MEM.taho }, T9 = { mem: MEM.call }, LT = [['litrato', -.5, .84, .2]], LT8 = { late: 1, num: '0215' }, NM = { noman: 1 };
const zap = (t) => .4 * ss(t, .2, .6) * (1 - ss(t, 1.5, 2.2));
const mtag = (s) => (g, t, d) => { const k = ss(t, .1, .4) * (1 - ss(t, d - .25, d)), z = V ? 44 : 36, q = 'ALAALA · ' + s; g.save(); g.globalAlpha = k; g.font = `700 ${z}px MiSans`; const w = g.measureText(q).width + z * 1.8, x = V ? W / 2 - w / 2 : W - w - 84, y = V ? 210 : 74; rect(g, x, y, w, z * 1.9, '#0b1a24', '#7fdcff', 4, z); ui(g, q, x + w / 2, y + z * .98, z, '#bfeeff'); g.restore(); };
export const SEQ = { 1: 'SINO PO SIYA?', 2: 'BAHAY NG MGA PAALALA', 3: 'ANG NAKITA NIYA', 4: 'OVERTIME', 5: 'WALANG TAO SA LOOB', 6: 'SUSUNOD NA KASO', 7: 'OBJECTION', 8: 'ANG HULING TAWAG', 9: 'PANALO', 10: 'BAHAY NG IBA', 11: 'TSISMIS' };

// ==== 1 · HOOK: the wake
F('1a', 'tirahan', 'wide', null, null, 'Ika-apatnapung araw ng lamay. May kandila, bulaklak, at litrato ng isang lalaki. Isang babae ang nagsisilbi ng kape.', { nena: { ex: 'smile', px: .35, pose: 'offer' }, mila: { ex: 'sad', px: 1.25 } }, { d: 4.4, fi: .8, v: W1, prop: [['tasa', .84, 1.0, .1]] });
F('1b', 'tirahan', 'mila', 'MILA', '[quiet, grieving] Nena… nakikiramay kami.', 'Si Mila, ang kapitbahay.', { mila: { ex: 'sad', pose: 'heart' }, nena: {} }, { v: W1, pad: .4 });
F('1c', 'tirahan', 'nena', 'NENA', '[polite, cheerful] Salamat po. Kape, gusto n’yo?', 'Nakangiti si Nena. Masyadong magaan.', { nena: { ex: 'smile' }, mila: {} }, { v: W1, pad: .5 });
F('1d', 'tirahan', 'nena', 'NENA', '[whispering, embarrassed] Mila, may itatanong sana ’ko. Huwag kang matatawa, ha?', 'Lumapit siya at bumulong.', { nena: { ex: 'worried', pose: 'mouth', lean: .05 }, mila: {} }, { v: W1, pad: .4 });
F('1e', 'tirahan', 'xnena', 'NENA', '[sincere, curious] Sino ba ’yung namatay?', 'Tumingin siya sa litrato.', { nena: { ex: [[-9, 'worried'], [1.2, 'neutral']], look: [[0, 1], [.9, -1]] } }, { v: W1, pad: 1.4 });
F('1f', 'tirahan', 'xmila', 'MILA', '[stunned, very soft] …Nena. Asawa mo.', '', { mila: { ex: 'stunned', stare: 1 } }, { v: W1, pad: .8 });
F('1g', 'tirahan', 'xnena', 'NENA', '[small, kind laugh] Wala naman akong asawa.', 'Hindi siya nagbibiro.', { nena: { ex: 'smile', tilt: .06 } }, { v: W1, pad: 1.2 });
F('1h', 'tirahan', [-.78, 1.95, [.45, .45], [760, 620]], null, null, 'Ang camera: ang litrato ng patay, tapos ang litrato ng kasal sa itaas nito. Si Nena ang nobya.', {}, { d: 3, v: W1 });
C('1i', words([['Labing-isang taon silang mag-asawa.', .2, [.42, .43], [76, 54]], ['Tatlong oras lang silang binura.', 1.3, [.55, .52], [84, 58], '#ffd84a']]), null, null, 'Itim na screen.', { d: 3.6 });
C('1j', scroll, null, null, 'Opening ng series: bumubuhos ang terms.', { d: 2.2 });
C('1k', button({ press: 1.1, hand: ['#b97c50', '#f1ece2'] }), null, null, 'Pinindot ang I AGREE. Kamay ni Nena.', { d: 2 });
C('1l', eptitle(4, 'DELETE FOR EVERYONE'), null, null, 'Title card.', { d: 3.8 });

// ==== 2 · the house of reminders
C('2a', time('ANIM NA LINGGO BAGO NITO', 'Umaga'), null, null, 'Text card.', { d: 2.2 });
F('2b', 'tirahan', 'wide', 'NENA', '[panicking, late for work] Dario! Nasaan ’yung susi ko?', 'Umaga. May mga dilaw na papel sa buong bahay.', { nena: { ex: 'worried', px: .5, pose: 'open' }, dario: { ex: 'smile', px: -.6 } }, { v: { day: 1 }, at: .3, pad: .2 });
F('2c', 'tirahan', 'dario', 'DARIO', '[calm, amused] Basahin mo ’yung pinto.', 'Si Dario, nagkakape. Sanay na siya.', { dario: { ex: 'smile', pose: 'clasp' } }, { v: { day: 1 }, pad: .2 });
C('2d', note(['SUSI:', 'nasa bulsa mo']), null, null, 'Ang papel sa pinto, sulat-kamay ni Dario.', { d: 2 });
F('2e', 'tirahan', 'nena', 'NENA', '[caught, laughing at herself] …Nasa bulsa ko nga.', 'Dinukot niya ang susi.', { nena: { ex: [[-9, 'stunned'], [.7, 'happy']], pose: 'offer' } }, { v: { day: 1 }, prop: [['susi', 1.0, 1.0, .1]], pad: .4 });
F('2f', 'tirahan', 'two', 'DARIO', '[teasing] Makakalimutin ka talaga. Isang araw, ako na ang makakalimutan mo.', '', { dario: { ex: 'happy' }, nena: { ex: 'smile' } }, { v: { day: 1 }, pad: .3 });
F('2g', 'tirahan', 'nena', 'NENA', '[playful, loving] Ikaw? Ang hirap mong kalimutan. Ang ingay mo.', '', { nena: { ex: 'smile' }, dario: {} }, { v: { day: 1 }, pad: .8 });
F('2g1', 'tirahan', 'dario', 'DARIO', '[handing her an umbrella, fussing] Payong. Uulan mamaya. Oo, sigurado ako.', 'Iniabot niya ang payong bago pa ito hanapin.', { dario: { ex: 'smile', pose: 'offer' } }, { v: { day: 1 }, prop: [['payong', -.02, 1.06, .12]], pad: .2 });
F('2g2', 'tirahan', 'xnena', 'NENA', '[amused, fond] Paano ako mabubuhay nang wala ka?', '', { nena: { ex: 'smile', tilt: -.06 } }, { v: { day: 1 }, pad: .2 });
F('2g3', 'tirahan', 'xdario', 'DARIO', '[light, not thinking about it] Kaya nga ako nagsusulat.', '', { dario: { ex: 'happy' } }, { v: { day: 1 }, pad: 1 });
F('2h', 'tirahan', 'nena', null, null, 'Gabi. Dalawang nota ng sipol mula sa labas. Hindi lumingon si Nena. Kumuha lang siya ng pangalawang plato.', { nena: { ex: [[-9, 'neutral'], [1.1, 'smile']], pose: [[-9, 'clasp'], [1.2, 'offer']], look: [[0, 0], [1, -1]] } }, { d: 3.4, v: { set: 1, food: 0 }, prop: [['plato', 1.0, 1.0, .1]] });
F('2i', 'tirahan', 'dario', 'DARIO', '[bursting in, proud] Love! Ako ang magluluto ngayon.', 'Si Dario sa pinto, may dalang supot.', { dario: { ex: 'happy', pose: 'hi' } }, { v: { open: 1, food: 0 }, at: .3, pad: .3 });
F('2j', 'tirahan', 'nena', 'NENA', '[dreading it, under her breath] Diyos ko.', '', { nena: { ex: 'worried', look: 0 } }, { v: { food: 0 }, pad: .5 });
F('2k', 'tirahan', 'two', 'DARIO', '[eager] Adobo. Tikman mo. Totoo lang, ha?', 'Nasa mesa na ang adobo. Tinitigan niya si Nena habang ngumunguya.', { dario: { ex: 'hopeful', lean: .05 }, nena: { ex: 'neutral' } }, { pad: .5 });
F('2l', 'tirahan', 'xnena', 'NENA', '[chewing slowly, careful] …Love. Ilang asin ’to?', 'Pinipigilan niyang ngumiwi.', { nena: { ex: [[-9, 'stunned'], [1.4, 'smile']], pose: 'mouth' } }, { pad: .3 });
F('2m', 'tirahan', 'xdario', 'DARIO', '[genuinely surprised] Asin? Akala ko asukal ’yon.', '', { dario: { ex: 'stunned' } }, { at: .3, pad: .3 });
F('2n', 'tirahan', 'two', 'NENA', '[laughing hard] Ang alat, Dario! Ang alat-alat!', 'Tawa nang tawa si Nena. Pero sumubo ulit siya.', { nena: { ex: 'laughcry', pose: 'heart' }, dario: { ex: 'happy' } }, { at: .2, pad: .3 });
F('2o', 'tirahan', 'dario', 'DARIO', '[touched] E ba’t inuubos mo?', '', { dario: { ex: 'soft' }, nena: {} }, { pad: .2 });
F('2p', 'tirahan', 'xnena', 'NENA', '[simple, loving] E ikaw ang nagluto, e.', '', { nena: { ex: 'soft' } }, { pad: 1 });
F('2q', 'tirahan', 'two', 'DARIO', '[mock serious] Parang no’ng una tayong nagkita. Binangga mo ang kariton ng taho ko.', 'Ang away nilang hindi matapos-tapos.', { dario: { ex: 'smile', pose: 'point' }, nena: { ex: 'smile' } }, { v: { food: 0 }, pad: .1 });
F('2r', 'tirahan', 'nena', 'NENA', '[instantly, indignant] Ikaw kaya ang bumangga!', '', { nena: { ex: 'shout', pose: 'fists' } }, { v: { food: 0 }, at: .15, pad: .1 });
F('2s', 'tirahan', 'dario', 'DARIO', '[laughing] Labing-isang taon na, hindi ka pa rin umaamin!', '', { dario: { ex: 'happy', pose: 'open' } }, { v: { food: 0 }, at: .15, pad: .1 });
F('2t', 'tirahan', 'xnena', 'NENA', '[grinning, stubborn] Kasi ikaw!', '', { nena: { ex: 'happy' } }, { v: { food: 0 }, at: .15, pad: .7 });
F('2u', 'tirahan', 'dario', 'NENA', '[from across the room, suspicious] Ano na naman ’yang isinusulat mo?', 'Nakatalikod si Nena. May idinikit si Dario sa ilalim ng sarili niyang plato.', { dario: { ex: 'smile', pose: 'tablet', look: [[0, 0], [1.4, 1]] } }, { v: { food: 0 }, prop: [['note', -.52, .92, .16]], pad: .2 });
F('2v', 'tirahan', 'xdario', 'DARIO', '[secretive, playful] Paalala. Makikita mo rin ’yan. … Kapag ikaw na ang naghugas ng plato ko.', 'Ibinalik niya ang plato sa mesa.', { dario: { ex: 'happy' } }, { v: { food: 0 }, pad: .9 });
F('2w', 'eskinita', 'fam', 'DARIO', '[teaching, patient] Lia, ganito. Dila sa ngipin, tapos hihip.', 'Sa eskinita, tinuturuan ni Dario sumipol ang anak ng kapitbahay.', { dario: { ex: 'smile', px: -.45, look: 1 }, lia: { ex: 'hopeful', px: .2 }, mila: { ex: 'smile', px: .85 } }, { pad: .3 });
F('2x', 'eskinita', 'lia', 'LIA', '[trying hard, only air comes out] Hangin lang po, Tito!', '', { lia: { ex: 'happy', pose: 'mouth' } }, { pad: .2 });
F('2y', 'eskinita', 'dario', 'DARIO', '[warm] Okay lang ’yan. Balang-araw, may lalabas din.', 'Sumipol siya: dalawang nota. Ang tawag niya pauwi.', { dario: { ex: 'soft', px: -.45 } }, { pad: 1.6 });

// ==== 3 · what he saw
F('3a', 'tirahan', 'wide', null, null, 'Kinabukasan. Malakas ang ulan. Nakahain na. Walang sipol.', { nena: { ex: 'worried', pose: 'clasp', look: -1 } }, { d: 3.2, v: R });
F('3b', 'tirahan', [-1.35, 1.36, [.43, .43], [700, 560]], 'NENA', '[lightly, then stopping] Walang sipol ngayon? … Dario?', 'Nasa pinto si Dario. Basang-basa. Hindi gumagalaw.', { dario: { ex: 'stunned', stare: 1, look: 0, tremble: .5, px: -1.35 } }, { v: RO, pad: .5 });
F('3c', 'tirahan', [-1.35, 1.42, [.41, .41], [1080, 850]], 'DARIO', '[in shock, barely audible] May binata sa kalsada, Nena.', '', { dario: { ex: 'stunned', look: 0, stare: 1, px: -1.35 } }, { v: RO, pad: .7 });
F('3d', 'tirahan', 'nena', 'NENA', '[alarmed, gentle] Umupo ka. Ano’ng nangyari?', 'Hinawakan niya ang balikat ni Dario.', { nena: { ex: 'worried', pose: 'offerL' }, dario: {} }, { v: R, pad: .3 });
F('3e', 'tirahan', 'dario', 'DARIO', '[shaking] Nabangga siya ng van. Nando’n lang ako sa kabila. Sumisigaw ’yung bata. Sumisigaw din ako.', '', { dario: { ex: 'worried', pose: 'clasp', tremble: .6, look: [[0, 0], [2.5, 1]] } }, { v: R, pad: .5 });
F('3f', 'tirahan', 'xdario', 'DARIO', '[horrified, slow] Pero ’yung driver… nakangiti. Parang may pinapakinggan siyang magandang kanta.', '', { dario: { ex: 'stunned', stare: 1, look: 0 } }, { v: R, pad: .5 });
C('3g', orange, 'DARIO', '[whispering, remembering] May ilaw siya sa tainga. Kulay orange.', 'Sa ulan: isang tainga, at isang maliit na ilaw na orange. (Kilala na ng manonood ang ilaw na iyon.)', { pad: .6 });
F('3h', 'tirahan', 'nena', 'NENA', '[afraid to ask] ’Yung bata… buhay ba?', '', { nena: { ex: 'worried', pose: 'heart' } }, { v: R, pad: .8 });
F('3i', 'tirahan', 'xdario', 'DARIO', '[breaking] Hinawakan ko ’yung kamay niya. Hanggang sa dumating ’yung ambulansiya.', 'Umiling siya.', { dario: { ex: 'cry', look: 0, drip: one2 } }, { v: R, pad: .7 });
F('3j', 'tirahan', 'dario', 'DARIO', '[crying, repeating the boy’s words] May bilin siya. ‘Pakisabi kay Nanay… pauwi na ’ko.’', '', { dario: { ex: 'cry', pose: 'chest', drip: cry } }, { v: R, pad: 1.4 });
F('3k', 'tirahan', 'two', null, null, 'Niyakap ni Nena ang asawa. Ulan lang ang maririnig.', { dario: { ex: 'closedSad', px: -.14, look: 1, tilt: .1 }, nena: { ex: 'closedSad', px: .26, look: -1, pose: 'offerL', tilt: -.1 } }, { d: 3, v: R });
F('3l', 'tirahan', 'dario', 'DARIO', '[deciding] Pupunta ako sa pulis bukas. Pagkatapos ng shift. Sasabihin ko lahat.', '', { dario: { ex: 'firm' } }, { v: R, pad: .2 });
F('3m', 'tirahan', 'nena', 'NENA', '[firm, no hesitation] Sasama ako.', '', { nena: { ex: 'firm' } }, { v: R, at: .2, pad: .4 });
F('3n', 'tirahan', 'xdario', 'DARIO', '[half joking, half not] Kapag may nangyari sa ’kin, ikaw ang magsabi, ha? … Isulat mo. Makakalimutin ka, e.', '', { dario: { ex: [[-9, 'soft'], [2.6, 'smile']] } }, { v: R, pad: .3 });
F('3o', 'tirahan', 'xnena', 'NENA', '[holding his face, a vow] Hindi ko ’to makakalimutan. Pangako.', 'Tandaan ang pangakong ito.', { nena: { ex: 'cry', pose: 'offerL', drip: one2 } }, { v: R, pad: 1 });
F('3p', 'tirahan', [.55, 1.32, [.45, .45], [700, 560]], null, null, 'Nagsulat pa rin si Dario ng isang papel at idinikit sa ref.', { dario: { ex: 'firm', px: .0, pose: 'offer', look: 1 } }, { d: 2.6, v: { ...R, tanda: 1 } });

// ==== 4 · the call
C('4a', time('KINABUKASAN', '9:41 PM'), null, null, 'Text card.', { d: 1.9 });
F('4b', 'tirahan', 'sink', null, null, 'Naghuhugas ng pinggan si Nena. Tumunog ang cellphone sa tabi ng lababo.', { nena: { ex: 'neutral', px: .5, look: [[0, 0], [1.3, -1]] } }, { d: 2.6, v: SK });
F('4c', 'tirahan', 'sinkx', 'DARIO', '[over the phone, warm, a little breathless] Love. Overtime ako.', '', { nena: { ex: 'neutral', px: .5, look: -1 } }, { v: SK, pad: .1 });
F('4d', 'tirahan', 'sinkx', 'NENA', '[annoyed, scrubbing] Na naman? Akala ko pupunta tayo sa pulis.', '', { nena: { ex: 'angry', px: .5, look: 0 } }, { v: SK, at: .2, pad: .1 });
F('4e', 'tirahan', 'sink', 'DARIO', '[over the phone, gentle] Bukas na lang. … Kumain ka na ba?', '', { nena: { ex: 'neutral', px: .5, look: 0 } }, { v: SK, at: .2, pad: .1 });
F('4f', 'tirahan', 'sinkx', 'NENA', '[sulking] Hinihintay kita, e. Lumamig na ’yung sabaw.', '', { nena: { ex: 'sad', px: .5, look: 0 } }, { v: SK, at: .2, pad: .3 });
C('4g', call(312), 'DARIO', '[over the phone, softly] Huwag mo munang ibaba. Gusto ko lang marinig kang maghugas ng pinggan.', 'Ang cellphone sa lababo. Tuloy ang oras ng tawag.', { pad: .5 });
F('4h', 'tirahan', 'sinkx', 'NENA', '[laughing in spite of herself] Ang weird mo.', 'Pero iniwan niyang bukas ang tawag.', { nena: { ex: 'smile', px: .5, look: -1 } }, { v: SK, pad: 1 });
F('4i', 'tirahan', 'sink', 'NENA', '[relaxed, chatting while washing] Bukas, ikaw ang maghuhugas, ha?', '', { nena: { ex: 'smile', px: .5, look: 0 } }, { v: SK, pad: .2 });
C('4j', call(521), 'DARIO', '[over the phone, a small cough] Oo. Bukas, ako.', '', { pad: .3 });
F('4k', 'tirahan', 'sinkx', 'NENA', '[pausing] Ba’t ka inuubo?', 'Napahinto ang kamay niya.', { nena: { ex: 'worried', px: .5, look: -1 } }, { v: SK, at: .2, pad: .1 });
C('4l', call(538), 'DARIO', '[over the phone, too light] Alikabok lang. … Nena. Sino’ng bumangga kanino?', '', { pad: .1 });
F('4m', 'tirahan', 'sinkx', 'NENA', '[laughing, loud] Ikaw!', '', { nena: { ex: 'happy', px: .5, look: -1 } }, { v: SK, at: .15, pad: .4 });
C('4n', call(552), 'DARIO', '[over the phone, very tender, giving in] …Sige. Ako na.', 'Unang beses siyang umamin.', { pad: 1 });
F('4o', 'tirahan', 'sink', 'NENA', '[triumphant] Sa wakas! Labing-isang taon! … Love? … Love?', 'Nawala ang ngiti niya.', { nena: { ex: [[-9, 'happy'], [2.2, 'neutral'], [3.2, 'worried']], px: .5, look: [[0, 0], [2.2, -1]] } }, { v: SK, pad: .6 });
C('4p', call('10:02 PM', 1), null, null, 'Tapos na ang tawag. 10:02 PM.', { d: 3 });

// ==== 5 · nobody inside
C('5a', news, null, null, 'Balita: nasunog ang bodega ng Norte Storage. Walang tao sa loob, ayon sa may-ari.', { d: 3.6 });
F('5b', 'tirahan', 'xnena', 'NENA', '[whispering to the screen] Tumakas…? Dario, nasaan ka?', 'Umaga na. Nakatayo pa rin siya sa tabi ng dalawang plato.', { nena: { ex: 'stunned', look: 0, stare: 1 } }, { v: { cold: 1, day: 0 }, pad: .8 });
F('5b1', 'eskinita', 'mila', 'MILA', '[soft, steadying her] Nena, kumain ka na ba? Tatlong araw ka nang hindi natutulog.', 'Tatlong araw ang nakalipas.', { mila: { ex: 'worried', pose: 'offerL' } }, { pad: .2 });
F('5b2', 'eskinita', 'nenaA', 'NENA', '[numb, disbelieving] Sabi sa balita, si Dario raw ang nagsunog. Tumakas daw siya.', '', { nena: { ex: 'worried', px: -.5, look: 1 } }, { pad: .2 });
F('5b3', 'eskinita', 'xmila', 'MILA', '[indignant, gentle] Si Dario? Hindi nga makapatay ng ipis ’yon.', '', { mila: { ex: 'sad' } }, { pad: .4 });
F('5b4', 'eskinita', 'nenaA', 'NENA', '[breaking, certain] Hindi tatakas ang asawa ko, Mila. … Uuwi ’yon.', '', { nena: { ex: 'cry', px: -.5, look: 1, drip: one2 } }, { pad: .9 });
F('5c', 'pasilyo', 'atty', 'ATTY', '[smooth, regretful] Misis, wala pong tao sa loob. Tumakas po ang asawa n’yo. Siya ang hinahanap ng pulis.', 'Ang abogado ng Norte Storage. Si Dario ang sinisisi sa sunog.', { atty: { ex: 'smile', pose: 'clasp' } }, { pad: .2 });
F('5d', 'pasilyo', 'nena', 'NENA', '[trembling, firm] Tumawag po siya sa ’kin. Nando’n siya sa loob.', '', { nena: { ex: 'firm', legs: 0, pose: 'clasp', look: -1 } }, { pad: .2 });
F('5e', 'pasilyo', 'atty', 'ATTY', '[patient, reciting] Sarado po ang bodega nang alas-nuwebe. Naka-kandado sa labas.', '', { atty: { ex: 'neutral' } }, { pad: .3 });
F('5f', 'pasilyo', 'xnena', 'NENA', '[slowly, hearing it] …Naka-kandado?', '', { nena: { ex: [[-9, 'worried'], [.8, 'stunned']], legs: 0, look: -1, stare: 1 } }, { pad: 1 });
F('5g', 'pasilyo', 'xatty', 'ATTY', '[a beat, recovering] Ang ibig kong sabihin… walang tao sa loob.', 'Saglit na nawala ang ngiti niya.', { atty: { ex: [[-9, 'stunned'], [1, 'smile']] } }, { pad: .5 });
F('5h', 'lobby', 'wide', null, null, 'Terms & Co. Mag-isa si Nena sa malaking lobby.', { nena: { ex: 'worried' }, vera: { ex: 'smile' } }, { d: 2.8 });
F('5i', 'lobby', 'vera', 'VERA', '[soft, sympathetic] Condolence po, Ma’am Nena. Salita n’yo lang laban sa salita nila. Pero may paraan po.', '', { vera: { ex: 'soft' } }, { pad: .2 });
F('5j', 'lobby', 'xvera', 'VERA', '[warm, confident] Ang alaala n’yo po mismo ang ebidensiya. Makikita ng korte. Maririnig nila siya.', '', { vera: { ex: 'smile' } }, { pad: .3 });
F('5k', 'lobby', 'nena', 'NENA', '[hopeful, wary] Magkano po?', '', { nena: { ex: 'hopeful' } }, { at: .3, pad: .1 });
F('5l', 'lobby', 'vera', 'VERA', '[brightly] Libre po para sa mga saksi. May sponsor po kami.', 'Tandaan ang salitang sponsor.', { vera: { ex: 'happy' } }, { pad: .4 });
F('5m', 'lobby', 'two', 'VERA', '[lightly, as if it were nothing] Isa lang po. Orihinal ang isinusumite. Once makuha namin ang alaala… hindi na ’yon maibabalik.', '', { vera: { ex: 'smile', pose: 'tablet' }, nena: { ex: 'worried' } }, { pad: .4 });
F('5n', 'lobby', 'xnena', 'NENA', '[working it out] Makakalimutan ko?', '', { nena: { ex: 'worried' } }, { pad: .2 });
F('5o', 'lobby', 'xvera', 'VERA', '[same smile] Isang tawag lang po. Delete for everyone. Para walang makapeke.', '', { vera: { ex: 'smile' } }, { pad: .5 });
F('5p', 'lobby', 'nena', 'NENA', '[crying softly, then certain] ’Yon ang huli naming usapan. … Pero mas gusto ko nang ako ang makalimot… kaysa maalala siya ng lahat na masamang tao.', 'Ito ang dahilan niya: ang malinis na pangalan ni Dario.', { nena: { ex: 'cry', pose: 'heart', look: [[0, 0], [3.4, 1]], drip: one2 } }, { pad: .6 });
F('5q', 'lobby', 'xnena', 'NENA', '[deciding, quiet] Isang tawag lang, ha.', '', { nena: { ex: 'firm' } }, { pad: .4 });
C('5r', button({ press: .9, hand: ['#b97c50', '#f1ece2'] }), null, null, 'Pinindot niya ang I AGREE.', { d: 1.8 });
C('5s', clause(['The Witness submits the original memory.', 'No copies shall be made in any form.', 'The Company may also collect', 'any context the court requires.', 'Free of charge to witnesses.'], [2, 3], '61 NG 512'), null, null, 'Ang linyang hindi niya nabasa: pati ang KONTEKSTO.', { d: 3.4 });

// ==== 6 · the next case
F('6a', 'pasilyo', 'wide', null, null, 'Araw ng hearing. Sa bangko, dalawang babaeng naghihintay. May yakap na litrato ang matanda.', { nena: { ex: 'worried', pose: 'lap' }, cion: { ex: 'firm', pose: 'clasp' } }, { d: 3.2, prop: [['litrato', -.5, .84, .2]] });
F('6b', 'pasilyo', 'cion', 'CION', '[dry, tired] Ikaw ba ang susunod?', 'Si Aling Cion.', { cion: { ex: 'neutral', pose: 'clasp' } }, { prop: LT, pad: .1 });
F('6c', 'pasilyo', 'nena', 'NENA', '[nervous smile] Opo. Kayo po?', '', { nena: { ex: 'smile', pose: 'lap' } }, { at: .2, pad: .1 });
F('6d', 'pasilyo', 'cion', 'CION', '[matter-of-fact, then proud] Pagkatapos mo. … Anak ko. Cum laude ’yan.', 'Ipinakita niya ang litrato.', { cion: { ex: [[-9, 'neutral'], [1.7, 'smile']], pose: 'clasp' } }, { prop: LT, pad: .3 });
F('6e', 'pasilyo', 'nena', 'NENA', '[kindly] Ang guwapo po. Ano po ang nangyari?', '', { nena: { ex: 'soft', pose: 'lap' } }, { pad: .3 });
F('6e1', 'pasilyo', 'cion', 'CION', '[remembering, almost smiling] Pauwi siya no’n. May dalang medalya. Ayaw niyang sabihin sa ’kin sa telepono. Sorpresa raw.', '', { cion: { ex: 'soft', pose: 'clasp', look: [[0, 0], [3, 1]] } }, { prop: LT, pad: .6 });
F('6f', 'pasilyo', 'xcion', 'CION', '[flat, said too many times] Binangga ng van. Umuulan. Wala raw nakakita.', '', { cion: { ex: 'firm', look: 0 } }, { pad: .6 });
F('6g', 'pasilyo', 'xnena', 'NENA', '[going still] …Kailan po?', '', { nena: { ex: [[-9, 'soft'], [.3, 'stunned']], pose: 'lap', stare: 1 } }, { pad: .1 });
F('6h', 'pasilyo', 'cion', 'CION', '[tired] Bisperas ng sunog sa bodega.', '', { cion: { ex: 'sad', look: 0 } }, { prop: LT, pad: .9 });
F('6i', 'pasilyo', 'xnena', 'NENA', '[barely breathing] May nakakita po.', '', { nena: { ex: 'cry', pose: 'heart' } }, { pad: .7 });
F('6j', 'pasilyo', 'xcion', 'CION', '[not daring to hope] …Ano’ng sabi mo?', '', { cion: { ex: 'stunned', stare: 1 } }, { pad: .2 });
F('6k', 'pasilyo', 'two', 'NENA', '[crying, warm] ’Yung asawa ko po. Hinawakan niya ’yung kamay ng anak n’yo. Hindi po siya umalis.', 'Hinawakan ni Nena ang kamay ng matanda.', { nena: { ex: 'cry', pose: 'offerL', drip: cry }, cion: { ex: 'stunned', pose: 'clasp' } }, { pad: .6 });
F('6l', 'pasilyo', 'xcion', 'CION', '[voice cracking for the first time] Hindi… hindi siya nag-isa?', '', { cion: { ex: 'cry', drip: one2 } }, { pad: 1 });
F('6m', 'pasilyo', 'nena', 'NENA', '[gentle] Hindi po. At kilala ko kung paano makikilala ’yung driver. May bilin din po sa inyo ang—', '', { nena: { ex: 'hopeful', pose: 'offerL' } }, { pad: 0 });
F('6n', 'pasilyo', 'vera', 'VERA', '[bright, from the courtroom door] Ma’am Nena? Tayo na po.', 'Bumukas ang pinto ng Sala 3.', { vera: { ex: 'smile' } }, { at: .15, pad: .3 });
F('6o', 'pasilyo', 'two', 'NENA', '[holding her hands, a vow] Pagkatapos ko po rito, ikukuwento ko lahat. Pangako.', 'Ikalawang pangako.', { nena: { ex: 'firm', pose: 'offerL' }, cion: { ex: 'hopeful', pose: 'clasp' } }, { pad: .3 });
F('6p', 'pasilyo', 'cion', 'CION', '[small nod] Maghihintay ako, hija.', '', { cion: { ex: 'soft', pose: 'clasp' } }, { prop: LT, pad: .9 });

// ==== 7 · objection
F('7a', 'korte', 'wide', 'HUKOM', '[stern, clear] Pamilya Ramos laban sa Norte Storage. Ang saksi.', 'Ang korte. Isang upuan sa ilalim ng makina.', { nena: { ex: 'worried' }, vera: { ex: 'smile' }, atty: { ex: 'neutral' }, cion: { ex: 'hopeful' } }, { v: N0, pad: .3 });
F('7b', 'korte', 'vera', 'VERA', '[soothing] Isipin n’yo lang po ang tawag, ma’am. Kami na ang bahala.', '', { vera: { ex: 'smile' } }, { v: N0, pad: .2 });
F('7c', 'korte', 'atty', 'ATTY', '[pleasant, rising] Objection, Your Honor. Paano natin alam na asawa niya ang tumawag?', '', { atty: { ex: 'smile', pose: 'offer' } }, { v: N0, at: .2, pad: .2 });
F('7d', 'korte', 'nena', 'NENA', '[simply] Boses niya po.', '', { nena: { ex: 'firm' } }, { v: N0, at: .2, pad: .1 });
F('7e', 'hukom', 'judge', 'HUKOM', '[fair, by the book] Kailangang patunayan na kilala mo ang boses.', '', { hukom: { fig: { y: .3 }, ex: 'firm' } }, { pad: .2 });
F('7f', 'korte', 'vera', 'VERA', '[helpful] Ang unang beses n’yo pong narinig siya, ma’am.', '', { vera: { ex: 'smile', lean: -.04 } }, { v: N0, pad: .1 });
F('7g', 'korte', 'xnena', 'NENA', '[alarmed] Isang tawag lang po ang usapan.', '', { nena: { ex: 'worried', look: 1 } }, { v: N0, at: .2, pad: .1 });
F('7h', 'korte', 'xvera', 'VERA', '[same smile] Kasama po ang konteksto. Pahina sixty-one.', '', { vera: { ex: 'smile' } }, { v: N0, pad: .5 });
F('7i', 'korte', 'xnena', 'NENA', '[closing her eyes] …Sige po. Isa lang naman.', 'Umilaw ang makina.', { nena: { ex: [[-9, 'worried'], [1, 'closedSad']], look: 0 } }, { v: N0, pad: .5 });
F('7j', 'eskinita', 'mem', 'DARIO', '[younger, indignant] Aray! Miss! Kariton ’yan, hindi mo nakita?', 'ALAALA: labindalawang taon na ang nakalipas. Isang binatang nagtataho.', { darioY: { ex: 'shout', pose: 'open' }, nenaY: { ex: 'stunned' } }, { over: mtag('UNANG PAGKIKITA'), at: .3, pad: .1, prop: [['kariton', -.05, 0, .3]] });
F('7k', 'eskinita', 'memn', 'NENA', '[younger, flustered, wrong and loud] Ikaw kaya ang bumangga!', '', { nenaY: { ex: 'shout', pose: 'fists' }, darioY: {} }, { over: mtag('UNANG PAGKIKITA'), at: .15, pad: .3 });
F('7l', 'korte', 'xnena', 'NENA', '[laughing through tears] Ay… ako pala. Ako pala talaga ang bumangga.', 'Napanood niya mula sa labas. Pati ang mga tao sa korte, napangiti.', { nena: { ex: 'laughcry', look: 0, drip: one2 } }, { v: T1, pad: .5 });
F('7m', 'korte', 'xvera', 'VERA', '[tapping the tablet] Tinatanggap po.', '', { vera: { ex: 'smile' } }, { v: T1, at: .2, pad: .2 });
F('7n', 'eskinita', 'mem', null, null, 'Nabura si Dario sa alaala. Naiwan ang dalagang nakikipagtalo sa wala.', { darioY: { ex: 'happy', gone: [.3, 1.7] }, nenaY: { ex: [[-9, 'happy'], [1.8, 'neutral']] } }, { d: 2.8, post: zap });
F('7o', 'korte', 'xnena', 'NENA', '[the laugh fading, puzzled] …Ano ’yung nakakatawa?', 'Basa pa ng luha ang pisngi niya.', { nena: { ex: [[-9, 'smile'], [.9, 'neutral']], look: 1 } }, { v: N0, pad: 1 });
F('7p', 'korte', 'cion', null, null, 'Sa likod, napatayo si Aling Cion. Siya ang unang nakapansin.', { cion: { ex: 'worried', pose: 'clasp' } }, { d: 2, v: N0 });
F('7q', 'korte', 'atty', 'ATTY', '[enjoying the rhythm] Objection. Nasaan ang patunay na kasal sila?', '', { atty: { ex: 'smile' } }, { v: N0, at: .2, pad: .1 });
F('7r', 'tirahan', 'mem', 'DARIO', '[young, whispering in panic] Love. Nakalimutan ko ’yung singsing.', 'ALAALA: ang araw ng kasal, sa maliit nilang bahay.', { darioY: { ex: 'worried' }, nenaY: { ex: 'smile' } }, { v: { day: 1, bare: 1, past: 1 }, over: mtag('ARAW NG KASAL'), pad: .1 });
F('7s', 'tirahan', 'memn', 'NENA', '[young, giggling] Nasa bulsa mo.', 'Kabaligtaran ng susi.', { nenaY: { ex: 'happy' }, darioY: {} }, { v: { day: 1, bare: 1, past: 1 }, over: mtag('ARAW NG KASAL'), at: .2, pad: .5 });
F('7t', 'tirahan', 'mem', null, null, 'Nabura si Dario sa kasal.', { darioY: { ex: 'smile', gone: [.2, 1.5] }, nenaY: { ex: [[-9, 'happy'], [1.6, 'neutral']] } }, { d: 2.4, v: { day: 1, bare: 1, past: 1 }, post: zap });
F('7u', 'korte', 'xnena', 'NENA', '[looking at her own hand] Kanino po ’tong singsing?', '', { nena: { ex: 'worried', look: 0, pose: 'heart' } }, { v: N0, pad: .1 });
F('7v', 'korte', 'xvera', 'VERA', '[pleasantly] Sa inyo po, ma’am.', '', { vera: { ex: 'smile' } }, { v: N0, at: .2, pad: .6 });
F('7w', 'korte', 'atty', 'ATTY', '[quick, pleasant] Objection. Bantay siya ro’n. Baka may susi siya at nakalabas.', '', { atty: { ex: 'smile', pose: 'offer' } }, { v: N0, at: .15, pad: 0 });
F('7x', 'tirahan', 'mem', 'DARIO', '[thrilled, bursting] Love! Tanggap ako sa bodega! Wala raw akong susi, pero may SSS na tayo!', 'ALAALA: ang unang araw niya sa uniporme. Patunay na wala siyang susi.', { darioW: { ex: 'happy', pose: 'hi' }, nena: { ex: 'happy' } }, { v: { bare: 1, past: 1 }, over: mtag('UNANG TRABAHO'), at: .15, pad: .1 });
F('7y', 'korte', 'xatty', 'ATTY', '[quick, insinuating] Objection. Baka hindi sila masaya. Baka may dahilan siyang tumakas.', '', { atty: { ex: 'neutral' } }, { v: N0, at: .1, pad: 0 });
F('7y1', 'tirahan', 'mem', null, null, 'ALAALA: ang maalat na adobo. Patunay na masaya sila. Nabura rin ito.', { dario: { ex: 'happy', gone: [1, 2.2] }, nena: { ex: 'laughcry' } }, { d: 2.8, over: mtag('ANG ADOBO'), post: zap });
F('7y2', 'korte', 'xatty', 'ATTY', '[quick, pressing] Objection. Paano natin alam na hindi niya kayang iwan ang asawa niya?', '', { atty: { ex: 'smile' } }, { v: N0, at: .1, pad: 0 });
F('7y3', 'tirahan', 'mem', 'NENA', '[sick, hoarse, grumpy] Ayoko ng gamot. Mapait.', 'ALAALA: may lagnat si Nena. Tatlong gabi siyang binantayan ni Dario. Patunay na hindi siya mang-iiwan.', { dario: { ex: 'worried', pose: 'offer' }, nena: { ex: 'tired' } }, { v: { food: 0, past: 1 }, over: mtag('ANG LAGNAT'), at: .2, pad: 0 });
F('7y4', 'tirahan', 'mem', 'DARIO', '[tender, bossy] Huwag matigas ang ulo. Isusulat ko ’to sa dingding, sige ka.', 'Dito nagsimula ang mga dilaw na papel. Nabura rin ito.', { dario: { ex: 'soft', pose: 'offer', gone: [3, 4.4] }, nena: { ex: 'smile' } }, { v: { food: 0, past: 1 }, over: mtag('ANG UNANG PAPEL'), pad: .3 });
F('7y5', 'hukom', 'judge', 'HUKOM', '[quiet, moved, then formal] …Itala. Walang dahilan ang asawa para tumakas.', 'Kahit ang hukom, napahinto.', { hukom: { fig: { y: .3 }, ex: [[-9, 'soft'], [1.2, 'firm']] } }, { pad: .3 });
F('7y6', 'korte', 'xatty', 'ATTY', '[fast, losing patience] Objection. Objection, Your Honor.', '', { atty: { ex: 'angry' } }, { v: N0, at: .1, pad: 0 });
C('7z', count(4015, 402), null, null, 'Ang bilang ng mga alaala ni Dario: labing-isang taon, pababa nang pababa.', { d: 3.8 });
F('7z1', 'korte', 'xnena', 'NENA', '[ashamed, whispering] Ma’am… ano po ulit ang pangalan niya?', '', { nena: { ex: 'worried', look: 1 } }, { v: N0, pad: .6 });
F('7z2', 'korte', 'xvera', 'VERA', '[gently] Dario po.', '', { vera: { ex: 'soft' } }, { v: N0, at: .3, pad: .2 });
F('7z3', 'korte', 'nena', 'NENA', '[repeating so she won’t lose it] Dario. Dario. Dario. …', 'Kumuha siya ng bolpen at nagsulat sa palad.', { nena: { ex: 'cry', look: 0, pose: [[-9, 'lap'], [.8, 'clasp']] } }, { v: N0, prop: [['bolpen', .1, .86, .14]], pad: .2 });
F('7z4', 'korte', 'xvera', 'VERA', '[soft, final] Ay, ma’am. Bawal po ang kopya.', 'Pinunasan ni Ms. Vera ang palad niya.', { vera: { ex: 'smile', lean: -.05 } }, { v: N0, pad: 1.1 });
F('7z5', 'korte', 'xcion', 'CION', '[standing, shouting] Dario ang pangalan niya, hija! Dario!', '', { cion: { ex: 'shout', pose: 'fists' } }, { v: N0, at: .15, pad: .1 });
F('7z6', 'hukom', 'judge', 'HUKOM', '[banging the gavel] Tahimik sa korte!', '', { hukom: { fig: { y: .3 }, ex: 'shout', pose: 'offer' } }, { at: .15, pad: .7 });

// ==== 8 · the last call
F('8a', 'hukom', 'judge', 'HUKOM', '[tired, not unkind] Nasaan na ang tawag?', '', { hukom: { fig: { y: .3 }, ex: 'neutral' } }, { pad: .1 });
F('8b', 'korte', 'wide', 'VERA', '[formal] Handa na po, Your Honor.', 'Bumaba ang ilaw. Lumitaw ang huling tawag.', { nena: { ex: 'worried', look: 0 }, vera: { ex: 'smile' }, atty: { ex: 'neutral' }, cion: { ex: 'worried' } }, { v: T9, pad: .5 });
F('8b1', 'korte', 'vera', 'VERA', '[formal, calm] Labing-apat na tawag po muna, Your Honor. Sa guard. Sa may-ari. Sa bumbero.', 'Humingi muna siya ng saklolo.', { vera: { ex: 'neutral' } }, { v: N0, pad: .1 });
F('8b2', 'hukom', 'judge', 'HUKOM', '[leaning forward, quiet] May nagbukas ba ng pinto?', '', { hukom: { fig: { y: .3 }, ex: 'worried' } }, { at: .2, pad: .2 });
F('8b3', 'korte', 'xvera', 'VERA', '[soft] Hindi po sumagot ang may susi. … Ang huling tawag po, sa asawa niya.', '', { vera: { ex: 'soft' } }, { v: N0, pad: .7 });
F('8c', 'bodega', 'wide', 'DARIO', '[warm, a little breathless, hiding it] Love. Overtime ako.', 'Ngayon lang natin nakita ang kabilang dulo ng tawag: isang pintong naka-kandado, at usok.', { darioW: { ex: 'worried', pose: 'ear', look: 0 } }, { prop: [['cell', .32, 1.1, .1]], over: mtag('9:41 PM · KABILANG LINYA'), pad: .6 });
F('8d', 'korte', 'xnena', 'NENA', '[confused, uneasy] Ano po ’yung usok?', '', { nena: { ex: 'worried', look: 0 } }, { v: T9, at: .3, pad: .3 });
F('8e', 'bodega', 'dario', 'DARIO', '[tender, holding back a cough] Huwag mo munang ibaba. Gusto ko lang marinig kang maghugas ng pinggan.', 'Nakasandal siya. Nakangiti. May luha.', { darioW: { ex: 'laughcry', pose: 'ear', look: 0, drip: one2 } }, { prop: [['cell', .32, 1.1, .1]], pad: 1 });
F('8f', 'korte', 'xnena', 'NENA', '[realizing, horrified] Naka-kandado siya. … Alam niya. Alam niyang hindi na siya makakauwi. Hindi niya sinabi do’n sa babae.', 'Hindi na niya alam na siya ang babaeng iyon.', { nena: { ex: [[-9, 'stunned'], [2.4, 'cry']], look: 0, stare: 1, drip: cry } }, { v: T9, pad: 1.2 });
F('8g', 'bodega', 'xdario', 'DARIO', '[very soft, smiling] Nena. Sino’ng bumangga kanino?', '', { darioW: { ex: 'soft', pose: 'ear', look: 0 } }, { prop: [['cell', .32, 1.1, .1]], pad: .4 });
F('8h', 'korte', 'nena', 'NENA', '[lost, crying] Ano po ’yung tinatanong niya? Bakit siya nakangiti?', 'Nabura na ang alaalang iyon.', { nena: { ex: 'cry', look: 0, drip: one2 } }, { v: T9, pad: .5 });
F('8i', 'korte', 'xcion', 'CION', '[from the back, gently, against the rules] Ikaw ang bumangga, hija. … Sagutin mo siya.', 'Si Aling Cion na lang ang nakakaalala.', { cion: { ex: 'cry', drip: one2 } }, { v: T9, pad: .7 });
F('8j', 'korte', 'xnena', 'NENA', '[to the man in the light, a stranger] …Ako raw. Ako raw ang bumangga sa ’yo.', '', { nena: { ex: 'laughcry', look: 0, drip: cry } }, { v: T9, pad: .8 });
F('8k', 'bodega', 'xdario', 'DARIO', '[a last tender breath] …Sige. Ako na.', 'Dumilim ang bodega.', { darioW: { ex: [[-9, 'soft'], [1.6, 'closed']], pose: 'ear', look: 0 } }, { prop: [['cell', .32, 1.1, .1]], pad: 1.8, fo: 1 });
F('8k1', 'hukom', 'judge', 'HUKOM', '[low, controlled anger] Attorney. Sino ang nagkandado ng pinto?', '', { hukom: { fig: { y: .3 }, ex: 'angry' } }, { pad: .3 });
F('8k2', 'korte', 'xatty', 'ATTY', '[ashamed, quiet] Patakaran po ’yon gabi-gabi. Para walang magnakaw. … Walang nagbilang kung may tao pa.', 'Hindi sinadya. Wala lang nagbilang.', { atty: { ex: 'sad', look: 0 } }, { v: N0, pad: .5 });
F('8k3', 'korte', 'xatty', 'ATTY', '[barely audible] Lumang kable po ang sumabog. … Dalawang beses na kaming binalaan.', '', { atty: { ex: 'closedSad', look: 0 } }, { v: N0, pad: .8 });
F('8l', 'korte', 'atty', 'ATTY', '[quiet, forcing himself] Pero, Your Honor… may binanggit silang pulis. Baka may iba siyang tinatakasan. Kailangan pong… ng konteksto.', 'Kahit siya, hindi na makatingin.', { atty: { ex: 'sad', look: 0 } }, { v: N0, pad: .4 });
F('8m', 'korte', 'xnena', 'NENA', '[suddenly clear, afraid] ’Yung gabing umuulan? Hindi po puwede ’yon. May pinangakuan ako.', 'Ito na lang ang natitira sa kaniya.', { nena: { ex: 'firm', pose: 'heart', look: [[0, 1], [2.4, -1]] } }, { v: N0, pad: .2 });
F('8n', 'korte', 'vera', 'VERA', '[kindly laying it out] Kapag kulang po ang konteksto, hindi tatanggapin ang tawag. Uuwi po kayong walang kaso.', '', { vera: { ex: 'smile' } }, { v: N0, pad: .3 });
F('8o', 'korte', 'nena', 'NENA', '[begging] Kahit ’yung isa lang po. Kahit itira n’yo lang ’yung isa.', '', { nena: { ex: 'cry', pose: 'beg', look: 1, drip: cry } }, { v: N0, pad: .7 });
F('8p', 'korte', 'xcion', 'CION', '[a long breath, giving it away] Hija. … Unahin mo ang asawa mo.', 'Binitawan ni Aling Cion ang tanging saksi niya.', { cion: { ex: 'laughcry', pose: 'clasp', drip: cry } }, { v: N0, pad: 1.4 });
F('8q', 'korte', 'xnena', 'NENA', '[shouting across the courtroom as the light comes down] Nanay! May bilin po siya! ‘Pauwi na raw siya!’ … ‘Pakisabi kay Nanay, pauwi na ’ko!’', 'Isinigaw niya bago mawala. Umilaw ang makina.', { nena: { ex: 'shout', look: -1, pose: 'open' } }, { v: N0, at: .2, pad: .2 });
F('8r', 'korte', 'xcion', null, null, 'Narinig ni Aling Cion ang huling sinabi ng anak niya.', { cion: { ex: 'sob', pose: 'heart', drip: cry } }, { d: 3.2, v: N0 });
F('8s', 'tirahan', 'mem', null, null, 'ALAALA: ang gabing umuulan. Nabura si Dario sa mga bisig ni Nena.', { dario: { ex: 'closedSad', px: -.14, look: 1, tilt: .1, gone: [.6, 2.6] }, nena: { ex: [[-9, 'closedSad'], [2.8, 'neutral']], px: .26, pose: 'offerL', look: [[0, -1], [3, 0]] } }, { d: 4, v: R, post: zap });
C('8t', orange, null, null, 'Huling namatay ang ilaw na orange. Kasama nito, ang tanging ebidensiya ni Aling Cion.', { d: 2.6, fo: 1.2 });
F('8u', 'korte', 'xnena', null, null, 'Katahimikan. Walang laman ang mukha ni Nena. Tumutulo pa ang luha.', { nena: { ex: 'neutral', look: 0, stare: 1, drip: one2 } }, { d: 3.2, v: N0 });

// ==== 9 · she wins
F('9a', 'hukom', 'judge', 'HUKOM', '[clear, final] Ang Norte Storage… may sala.', 'Pumukpok ang maso.', { hukom: { fig: { y: .3 }, ex: 'firm', pose: 'offer' } }, { pad: .8 });
F('9a1', 'hukom', 'judge', 'HUKOM', '[warm, solemn] Hindi tumakas si Dario Ramos. Hindi siya ang nagsunog. Malinis ang pangalan niya.', 'Nakuha ni Nena ang ipinaglaban niya. Nagpalakpakan ang mga tao.', { hukom: { fig: { y: .3 }, ex: 'soft' } }, { pad: .5 });
F('9b', 'korte', 'nena', 'NENA', '[clapping politely, cheerful] Ay, ang galing naman! … Sino po ang nanalo?', 'Pumalakpak din siya.', { nena: { ex: 'happy', pose: 'clasp', look: 1 } }, { v: N0, pad: 1.5 });
F('9c', 'hukom', 'judge', 'HUKOM', '[reading] Danyos para sa naiwang asawa, dalawang milyong piso. … Nasaan ang asawa?', '', { hukom: { fig: { y: .3 }, ex: 'neutral', look: [[0, 0], [3.2, -1]] } }, { pad: .2 });
F('9d', 'korte', 'vera', 'VERA', '[helpful, careful wording] Ma’am Nena, para po sa rekord. May asawa po ba kayo?', '', { vera: { ex: 'smile', lean: -.05 } }, { v: N0, pad: .3 });
F('9e', 'korte', 'xnena', 'NENA', '[honest, a little shy] Ay, wala po. Dalaga po ako.', '', { nena: { ex: 'smile' } }, { v: N0, pad: .8 });
F('9f', 'korte', 'xcion', 'CION', '[furious] Asawa niya ’yon! Nakita n’yong lahat!', '', { cion: { ex: 'shout', pose: 'point' } }, { v: N0, at: .15, pad: .2 });
F('9g', 'hukom', 'judge', 'HUKOM', '[uncomfortable, bound by the rules] Ang saksi lang po ang makapagsasabi. … Kung walang naghahabol, walang babayaran.', 'Hindi rin siya makatingin.', { hukom: { fig: { y: .3 }, ex: 'sad', look: 0 } }, { pad: .3 });
C('9h', waiver, null, null, 'Pangalan ng asawa: WALA. Walang naghahabol.', { d: 3.4 });
F('9i', 'pasilyo', 'atty', 'ATTY', '[shaken, trying to joke] Talo kami sa kaso. … Magkano ang utang ko sa inyo?', 'Sa pasilyo, pagkatapos.', { atty: { ex: 'worried', look: 1 } }, { v: LT8, pad: .2 });
F('9j', 'pasilyo', 'vera', 'VERA', '[brightly] Wala na po, Attorney. Bayad na kayo. Kayo po ang sponsor.', '', { vera: { ex: 'happy', look: -1 } }, { v: LT8, pad: 1 });
F('9k', 'pasilyo', 'xvera', 'VERA', '[almost proud] Natalo po kayo. Pero wala nang naniningil.', '', { vera: { ex: 'smile', look: -1 } }, { v: LT8, pad: .6 });
C('9l', clause(['The Witness is thanked for the service.', 'When no one remembers the loss,', 'no loss has occurred.', 'The Sponsor owes nothing further.', 'Delete for everyone.'], [1, 2], '62 NG 512'), null, null, 'Pahina 62.', { d: 3.2 });
F('9m', 'pasilyo', 'two', 'CION', '[careful, hopeful] Hija. … ’Yung ikukuwento mo.', 'Naghintay si Aling Cion, gaya ng sinabi niya.', { cion: { ex: 'hopeful', legs: 'sit', pose: 'clasp' }, nena: { ex: 'smile', legs: 0 } }, { v: LT8, pad: .3 });
F('9n', 'pasilyo', 'nena', 'NENA', '[friendly, blank] Ano po ’yon?', '', { nena: { ex: 'smile', legs: 0 } }, { v: LT8, pad: 1 });
F('9o', 'pasilyo', 'xcion', 'CION', '[one last try] ’Yung driver. Sabi mo, alam mo kung paano siya makikilala.', '', { cion: { ex: 'worried' } }, { v: LT8, pad: .3 });
F('9p', 'pasilyo', 'xnena', 'NENA', '[truly sorry] Pasensiya na po, Nay. Baka ibang tao po ’yung kausap n’yo.', '', { nena: { ex: 'sad', legs: 0 } }, { v: LT8, pad: 1.2 });
F('9q', 'pasilyo', 'cion', 'CION', '[swallowing it, motherly] …Umuwi ka na, hija. Gabi na. Mag-ingat ka.', 'Inayos niya ang kuwelyo ni Nena.', { cion: { ex: 'soft', pose: 'offer' } }, { v: LT8, pad: .7 });
F('9r', 'pasilyo', 'wide', 'HUKOM', '[from inside, calling] Susunod na kaso. May saksi po ba?', 'Mag-isa na lang si Aling Cion sa mahabang bangko.', { cion: { ex: 'neutral', pose: 'clasp', look: 1 } }, { v: { late: 1, num: '0215' }, prop: [['litrato', -.5, .84, .2]], pad: .5 });
F('9s', 'pasilyo', 'xcion', 'CION', '[to no one] …Kanina, mayroon.', '', { cion: { ex: 'cry', look: 0, drip: one2 } }, { v: LT8, pad: 1.6, fo: .5 });
F('9t', 'archive', 'wide', null, null, 'Ang archive ng Terms & Co. Isang mahabang pasilyo ng mga drawer. May isang nakabukas pa.', { cion: { ex: 'firm' }, vera: { ex: 'smile' } }, { d: 3 });
F('9t1', 'archive', 'cion', 'CION', '[steady] Nand’yan ang mukha ng pumatay sa anak ko.', '', { cion: { ex: 'firm' } }, { pad: .2 });
F('9t2', 'archive', 'vera', 'VERA', '[agreeable] Nand’yan po ang lahat, Aling Cion. Pati po ang amoy ng ulan.', '', { vera: { ex: 'smile' } }, { pad: .2 });
F('9t3', 'archive', 'cion', 'CION', '[low] Buksan mo.', '', { cion: { ex: 'angry' } }, { at: .2, pad: .4 });
F('9t4', 'archive', 'xvera', 'VERA', '[apologetic, sweet] Tapos na po ang kaso. Pag-aari na po ng Company. … May mas maganda po akong maiaalok.', 'Sumara ang drawer.', { vera: { ex: [[-9, 'soft'], [3.4, 'smile']] } }, { pad: 1.2, fo: .5 });

// ==== 10 · somebody else's house
F('10a', 'tirahan', 'wide', 'NENA', '[searching her bag, muttering] Nasaan na naman ’yung susi ko…', 'Umuwi si Nena. Dilaw na papel ang bumati sa kaniya sa pinto.', { nena: { ex: 'worried', px: -1.05, pose: 'clasp', look: -1 } }, { v: { cold: 1, set: 0, food: 0 }, pad: .1 });
C('10b', note(['SUSI:', 'nasa bulsa mo'], { bg: '#4a5a78', bg2: '#0e1420' }), 'NENA', '[amazed, a little scared] …Nasa bulsa ko nga. Sino’ng nagsulat nito?', 'Parehong papel. Ibang babae na ang nagbabasa.', { pad: .5 });
C('10c', note(['GAMOT: 8 PM.', 'Huwag matigas', 'ang ulo.'], { bg: '#4a5a78', bg2: '#0e1420', z: 88 }), 'NENA', '[reading, half offended] ‘Huwag matigas ang ulo.’ … Aba.', '', { pad: .3 });
C('10d', note(['PAYONG.', 'Uulan mamaya.', 'Oo, sigurado ako.'], { bg: '#4a5a78', bg2: '#0e1420', z: 88 }), 'NENA', '[softening] ‘Oo, sigurado ako.’', '', { pad: .3 });
F('10e', 'tirahan', 'xnena', 'NENA', '[looking around, small voice] Ang daming nag-aalala sa nakatira rito.', 'Nasa gitna siya ng sariling bahay.', { nena: { ex: 'hopeful', look: [[0, -1], [2.4, 1]] } }, { v: CO, pad: .7 });
F('10e1', 'eskinita', 'fam', 'LIA', '[calling out, sweet] Tita Nena! Kailan po uuwi si Tito?', 'Kinabukasan, sa eskinita.', { lia: { ex: 'smile', px: .2, look: -1 }, nena: { ex: 'smile', px: -.45, look: 1 }, mila: { ex: 'stunned', px: .85 } }, { pad: .2 });
F('10e2', 'eskinita', 'nenaA', 'NENA', '[kindly, a little lost] Sinong Tito, Lia?', '', { nena: { ex: 'worried', px: -.5, look: 1 } }, { at: .3, pad: .8 });
F('10e3', 'eskinita', 'lia', null, null, 'Tumingin si Lia kay Mila. Hindi niya naintindihan. Unti-unting nawala ang ngiti niya.', { lia: { ex: [[-9, 'smile'], [1, 'sad']], look: [[0, -1], [.8, 1]] } }, { d: 2.4 });
F('10f', 'tirahan', [.5, 1.3, [.42, .42], [840, 680]], 'NENA', '[reading, puzzled] ‘Tandaan: orange ang ilaw sa tainga.’ … Anong orange?', 'Sa ref. Ang papel na isinulat ni Dario noong gabing umuulan. Ibinalik niya ito. Hindi niya alam kung ano ang hawak niya.', { nena: { ex: 'worried', px: .1, look: 1, pose: 'offer' } }, { v: { ...CO, tanda: 1 }, pad: .9 });
F('10g', 'tirahan', 'nena', null, null, 'May nakita siyang polong panlalaki sa upuan. Inamoy niya. Tumulo ang luha. Hindi niya alam kung bakit.', { nena: { ex: [[-9, 'neutral'], [1.5, 'closedSad'], [2.8, 'cry']], pose: 'heart', look: 0, drip: [[1, 2.9], [-1, 3.5]] } }, { d: 4.4, v: CO, prop: [['polo', .5, 1.02, .14]] });
F('10g1', 'tirahan', 'nena', 'NENA', '[on the phone, embarrassed] Hello? … Ma’am, may naiwan po yatang gamit ng dating nakatira rito. Damit po ng lalaki.', 'Tinawagan niya ang may-ari ng bahay.', { nena: { ex: 'worried', pose: 'ear', look: 0 } }, { prop: [['cell', 0.81, 1.29, .1]], v: CO, pad: .2 });
F('10g2', 'tirahan', 'xnena', 'NENA', '[listening, then slowly lowering the phone] …Ako po? Labing-isang taon na?', 'Siya pala ang nakatira. Labing-isang taon na.', { nena: { ex: [[-9, 'neutral'], [1, 'stunned']], pose: 'ear', look: 0 } }, { prop: [['cell', .81, 1.29, .1]], v: CO, pad: 1 });
F('10g3', 'tirahan', 'nena', 'NENA', '[to the empty room, trying to joke] Kung sino ka man… pakikuha na ’yung mga gamit mo.', '', { nena: { ex: 'smile', look: -1 } }, { v: CO, pad: .3 });
F('10g4', 'tirahan', 'xnena', 'NENA', '[quieter, she doesn’t know why] …Pero huwag muna ngayon.', '', { nena: { ex: 'sad', look: -1, pose: 'heart' } }, { v: CO, pad: 1.2 });
C('10h', time('IKA-APATNAPUNG ARAW', 'May mga taong may dalang kandila'), null, null, 'Text card. Balik tayo sa simula.', { d: 2.4 });
F('10i', 'tirahan', 'xmila', 'MILA', '[stunned, very soft] …Nena. Asawa mo.', 'Ang eksena sa simula, mula sa kabilang anggulo.', { mila: { ex: 'stunned', stare: 1 } }, { v: W1, at: .2, pad: .2 });
F('10j', 'tirahan', 'xnena', 'NENA', '[small, kind laugh] Wala naman akong asawa.', 'Ngayon, alam na natin kung bakit.', { nena: { ex: 'smile', tilt: .06 } }, { v: W1, pad: .9 });
F('10k', 'eskinita', 'two', 'GRACE', '[low, angry] Kinuha nila, ’no?', 'Sa labas, sina Mila at Grace. (Ang dalawang ina ng Episode 3.)', { grace: { ex: 'firm' }, mila: { ex: 'sad' } }, { v: { vig: 1 }, pad: .2 });
F('10l', 'eskinita', 'mila', 'MILA', '[helpless] Ano po ang gagawin natin? Bawal daw pong ibalik.', '', { mila: { ex: 'worried' } }, { v: { vig: 1 }, pad: .3 });
F('10m', 'eskinita', 'xgrace', 'GRACE', '[thinking of it] Ano’ng ginawa mo no’ng walang nagsasabi sa mga anak ko?', '', { grace: { ex: 'soft' } }, { v: { vig: 1 }, pad: .5 });
F('10n', 'eskinita', 'xmila', 'MILA', '[slowly, understanding] …Sinabi ko po.', '', { mila: { ex: [[-9, 'sad'], [.8, 'hopeful']] } }, { v: { vig: 1 }, pad: 1 });
F('10o', 'eskinita', 'xgrace', 'GRACE', '[half a smile] E ’di sabihin natin.', '', { grace: { ex: 'smile' } }, { v: { vig: 1 }, at: .3, pad: .7 });

// ==== 11 · tsismis
F('11a', 'tirahan', 'fam', 'MILA', '[leaning in, conspiratorial] Nena. May itsitsismis kami sa ’yo.', 'Kinagabihan. Dala nina Mila, Grace, Lia at Ino ang hapunan.', { nena: { ex: 'neutral', px: .2 }, mila: { ex: 'smile', px: .85, look: -1, lean: -.05 }, grace: { ex: 'smile', px: -.5, look: 1 }, lia: { ex: 'smile', px: 1.4 }, ino: { ex: 'neutral', px: -1.1 } }, { v: { set: 1 }, pad: .1 });
F('11b', 'tirahan', 'nena0', 'NENA', '[instantly interested] Sino?', 'Walang Pilipinong makakatanggi.', { nena: { ex: 'hopeful', px: .2, look: 1, lean: .05 } }, { v: { set: 1 }, at: .15, pad: .3 });
F('11c', 'tirahan', [.8, 1.34, [.42, .42], [780, 620]], 'VERA', '[over the phone, sweet] Ma’am Mila, paalala lang po. May multa ang pagbabalik ng alaala.', 'Tumunog ang cellphone ni Mila.', { mila: { ex: 'worried', px: .85, pose: 'ear', look: 0 } }, { prop: [['cell', 1.16, 1.31, .1]], v: { set: 1 }, pad: .2 });
F('11d', 'tirahan', [.8, 1.36, [.42, .42], [1000, 800]], 'MILA', '[polite, very calm] Hindi po ito alaala, ma’am. … Tsismis po.', 'Ibinaba niya ang tawag.', { mila: { ex: [[-9, 'neutral'], [2, 'smile']], px: .85, pose: 'ear', look: 0 } }, { prop: [['cell', 1.16, 1.31, .1]], v: { set: 1 }, pad: 1 });
F('11e', 'tirahan', 'fam', 'MILA', '[gossiping happily] May lalaki rito dati. Mabait. Pero diyos ko, ang pangit magluto.', '', { nena: { ex: 'smile', px: .2, look: 1 }, mila: { ex: 'happy', px: .85, look: -1, pose: 'open' }, grace: { ex: 'smile', px: -.5, look: 1 }, lia: { ex: 'happy', px: 1.4 }, ino: { ex: 'smile', px: -1.1 } }, { v: { set: 1 }, pad: .1 });
F('11f', 'tirahan', [-1.05, .98, [.43, .43], [900, 720]], 'INO', '[deadpan] Nagluto po siya ng pansit. Naging lugaw.', '', { ino: { ex: 'neutral', px: -1.1 } }, { v: { set: 1 }, at: .2, pad: .3 });
F('11g', 'tirahan', 'nena0', 'NENA', '[laughing] Guwapo ba?', '', { nena: { ex: 'happy', px: .2, look: 1 } }, { v: { set: 1 }, at: .2, pad: .3 });
F('11h', 'tirahan', [.8, 1.36, [.42, .42], [1000, 800]], 'MILA', '[choosing her words] …Mabait.', 'Tawanan.', { mila: { ex: [[-9, 'neutral'], [1, 'smile']], px: .85, look: -1 } }, { v: { set: 1 }, pad: .8 });
F('11i', 'tirahan', [-.5, 1.3, [.42, .42], [880, 700]], 'GRACE', '[quieter] No’ng umalis ako pa-abroad, siya ang nagbuhat ng maleta ko. Umiiyak siya. Hindi naman kami magkaano-ano.', '', { grace: { ex: 'soft', px: -.5, look: 1 } }, { v: { set: 1 }, pad: .4 });
F('11i1', 'tirahan', 'nena0', 'NENA', '[charmed, chin on her hands] Parang ang sarap niyang kasama.', '', { nena: { ex: 'soft', px: .2, look: 1 } }, { v: { set: 1 }, pad: .2 });
F('11i2', 'tirahan', [-1.05, .98, [.43, .43], [900, 720]], 'INO', '[serious, careful] No’ng wala pa si Mama, siya po ang nag-ayos ng bisikleta ko. Ang sabi niya, madali raw akong matutumba… pero madali rin daw akong babangon.', '', { ino: { ex: 'soft', px: -1.1 } }, { v: { set: 1 }, pad: .6 });
F('11i3', 'tirahan', [.8, 1.36, [.42, .42], [1000, 800]], 'MILA', '[laughing softly] Tapos ’yung misis niya, makakalimutin. Kaya puro papel ang bahay.', '', { mila: { ex: 'laughcry', px: .85, look: -1 } }, { v: { set: 1 }, pad: .5 });
F('11i4', 'tirahan', 'xnena0', null, null, 'Tumingin si Nena sa mga dilaw na papel sa dingding. Matagal.', { nena: { ex: [[-9, 'smile'], [1.2, 'hopeful']], px: .2, look: [[0, 1], [1, -1]] } }, { d: 3, v: { set: 1 } });
F('11j', 'tirahan', 'nena0', 'NENA', '[wistful, innocent] May asawa?', 'Natahimik ang lahat.', { nena: { ex: 'soft', px: .2, look: 1 } }, { v: { set: 1 }, pad: 1 });
F('11k', 'tirahan', [.8, 1.36, [.42, .42], [1000, 800]], 'MILA', '[holding back tears] Mayroon. … Mahal na mahal niya.', '', { mila: { ex: 'laughcry', px: .85, look: -1, drip: one2 } }, { v: { set: 1 }, pad: .6 });
F('11l', 'tirahan', 'xnena0', 'NENA', '[smiling, a little envious] Suwerte naman niya.', '', { nena: { ex: 'smile', px: .2, look: 0 } }, { v: { set: 1 }, pad: 1.6 });
F('11m', 'tirahan', [1.35, .88, [.44, .44], [900, 720]], 'LIA', '[excited] Tinuruan niya po ’kong sumipol! Hindi ko po nagagawa dati. Ganito po!', '', { lia: { ex: 'happy', px: 1.4, pose: 'hi' } }, { v: { set: 1 }, pad: .3 });
F('11n', 'tirahan', [1.35, .88, [.44, .44], [1100, 880]], null, null, 'Sumipol si Lia. Dalawang nota. Ang tawag ni Dario pauwi.', { lia: { ex: 'smile', px: 1.4, pose: 'mouth' } }, { d: 2.4, v: { set: 1 } });
F('11o', 'tirahan', 'nena0', null, null, 'Hindi nag-isip si Nena. Tumayo siya, kumuha ng pangalawang plato, at inilapag sa mesa.', { nena: { ex: 'neutral', px: .2, pose: [[-9, 'clasp'], [.6, 'offerL']], look: [[0, 0], [.5, -1]] } }, { d: 3.4, v: { set: 1 }, prop: [['plato', -.32, 1.02, .12]] });
F('11p', 'tirahan', 'xnena0', 'NENA', '[frightened by her own hands] …Bakit ako kumuha ng plato?', 'Tahimik ang lahat. Umiiyak na si Mila.', { nena: { ex: [[-9, 'neutral'], [1, 'worried']], px: .2, look: 0 } }, { v: { set: 1 }, pad: 1.2 });
F('11q', 'tirahan', 'xnena0', null, null, 'May nakapa siya sa ilalim ng plato. Itinaob niya ito.', { nena: { ex: [[-9, 'worried'], [1.4, 'stunned']], px: .2, look: 0, pose: 'tablet' } }, { d: 2.4, v: { set: 1 }, prop: [['plato', .22, .95, .16]] });
C('11r', note(['Sabi ko na nga ba,', 'ikaw rin ang', 'maghuhugas.', 'Kumain ka na, Nena.'], { plate: 1, z: 54 }), 'NENA', '[reading aloud, breaking on her own name] ‘Sabi ko na nga ba, ikaw rin ang maghuhugas. … Kumain ka na, Nena.’', 'Ang papel na idinikit ni Dario anim na linggo na ang nakalipas.', { pad: 1.6 });
F('11s', 'tirahan', 'xnena0', 'NENA', '[weeping, bewildered] Hindi ko siya maalala. … Pero kilala niya ’ko.', '', { nena: { ex: 'sob', px: .2, look: 0, pose: 'heart', drip: cry } }, { v: { set: 2 }, pad: 1.4 });
F('11t', 'tirahan', 'two0', 'NENA', '[wiping her face, asking like a child] Ikuwento n’yo pa. … Paano raw sila nagkakilala?', 'Hinawakan ni Mila ang kamay niya.', { nena: { ex: 'laughcry', px: .2, look: 1 }, mila: { ex: 'laughcry', px: .85, look: -1, pose: 'offerL' } }, { pad: .3 });
F('11u', 'tirahan', [.8, 1.36, [.42, .42], [1000, 800]], 'MILA', '[smiling, sniffling] Ang kuwento niya, nagtitinda raw siya ng taho. Tapos binangga mo ang kariton niya.', '', { mila: { ex: 'laughcry', px: .85, look: -1 } }, { pad: 0 });
F('11v', 'tirahan', 'xnena0', 'NENA', '[instantly, indignant, without thinking] Siya kaya ang bumangga!', '', { nena: { ex: 'shout', px: .2, look: 1, pose: 'fists' } }, { at: .1, pad: 1.8 });
F('11w', 'tirahan', 'fam', null, null, 'Walang gumalaw. Nagkatinginan silang lahat.', { nena: { ex: 'stunned', px: .2, look: 0, stare: 1 }, mila: { ex: 'stunned', px: .85, look: -1 }, grace: { ex: 'stunned', px: -.5, look: 1 }, lia: { ex: 'stunned', px: 1.4 }, ino: { ex: 'stunned', px: -1.1, look: 1 } }, { d: 2.8 });
F('11x', 'tirahan', 'xnena0', 'NENA', '[a whisper, a laugh, a sob, all at once] …Bakit ko alam ’yon?', 'Ang huling linya.', { nena: { ex: [[-9, 'stunned'], [1.2, 'laughcry']], px: .2, look: 0, pose: 'heart', drip: [[1, 1.6], [-1, 2.2], [1, 3]] } }, { pad: 2.2 });
F('11x1', 'tirahan', 'sink', null, null, 'Hatinggabi. Naghuhugas si Nena. Nakabukas ang cellphone sa tabi ng lababo, para bang may nakikinig.', { nena: { ex: 'soft', px: .5, look: [[0, 0], [2, -1]] } }, { d: 4.4, v: SK });
C('11y', note(['Ang alat ng', 'adobo mo.', 'Inubos ko.'], { by: 'N', c: '#ffd0d8' }), null, null, 'Bagong papel sa ref. Sulat-kamay na ni Nena.', { d: 3.4, fo: .5 });
C('11y1', nine, null, null, 'Sa ibang bahay. Alas-nuwebe ng gabi.', { d: 2 });
F('11y2', 'patawad', 'vera', 'VERA', '[sweetly] Hindi na po natin mapapatunayan, Aling Cion. Pero mapapahingi po namin siya ng tawad.', 'Sala ni Aling Cion. May bitbit na maliit na projector si Ms. Vera.', { vera: { ex: 'smile' } }, { v: NM, pad: .4 });
F('11y3', 'patawad', 'cion', 'CION', '[cold, hollow] Ilang beses?', '', { cion: { ex: 'firm' } }, { v: NM, pad: .4 });
F('11y4', 'patawad', 'xvera', 'VERA', '[warmly] Hanggang gusto n’yo po.', '', { vera: { ex: 'smile' } }, { v: NM, pad: .9, fo: .5 });
C('11y5', eptitle(5, 'SORRY ON REPEAT', 'Huling episode'), null, null, 'Pasilip sa huling episode.', { d: 4 });
C('11z', words([['Kung makalimutan mo ang lahat,', .2, [.4, .41], [72, 56]], ['sino ang magkukuwento sa ’yo?', .9, [.5, .48], [72, 56], '#ffd84a'], ['Buong episode: YouTube', 1.9, [.64, .57], [56, 50], '#ff9a4a']]), null, null, 'REELS LANG: tanong at paanyaya sa buong episode.', { d: 4.4 }); SHOTS[SHOTS.length - 1].Ronly = 1;

const RIDS = '1a 1b 1c 1d 1e 1f 1g 1h 1l 2b 2c 2d 2e 2h 2q 2r 2s 2t 2u 2v 4b 4c 4g 4h 4l 4m 4n 4o 4p 5a 5c 5m 5o 5p 5q 7c 7d 7f 7g 7h 7j 7k 7l 7n 7o 7q 7r 7s 7t 7u 7z 7z1 7z2 7z3 7z4 8c 8e 8f 9a 9a1 9b 9c 9d 9e 9h 9j 9k 11a 11b 11d 11e 11g 11h 11j 11k 11l 11m 11n 11o 11p 11r 11s 11u 11v 11x 11z'.split(' ');

for (const s of SHOTS) s.R = RIDS.includes(s.id) ? 1 : 0; for (const k of RIDS) if (!SHOTS.find(s => s.id === k)) throw 'no ' + k;
export const CUT = SHOTS.filter(s => SHORT ? s.R : !s.Ronly); let acc = 0; for (const s of CUT) { s.t0 = acc; acc += s.d; } export const TOTAL = acc; export const BY = Object.fromEntries(SHOTS.map(s => [s.id, s]));
export function frame(g, id, i, fps = 60) { const s = BY[id], t = i / fps, T = (s.t0 || 0) + t; if (s.ln && VO[id]) { if (s.mouthAt !== s.at) { s.mouthAt = s.at; s.vo = [...Array(Math.round(s.at * 50)).fill(0), ...VO[id][1]]; } speak(id, s.vo); } else speak(null); for (const k in VAR) delete VAR[k]; Object.assign(VAR, s.v || {}); if (VAR.vig) VAR.vigil = vigil; if (s.set === 'korte') VAR.judge = judge; [CAST.lia.h, CAST.ino.h] = [104, 122]; CAST.mila.ear = null; CAST.grace.hair = 'pixie'; MOVE.mate = MOVE.earOn = false; VAR.soft = 1; g.setTransform(1, 0, 0, 1, 0, 0); g.globalAlpha = 1; g.filter = 'none'; g.globalCompositeOperation = 'source-over';
  if (s.card) { MOVE.x = MOVE.y = MOVE.hy = MOVE.cx = MOVE.z = null; MOVE.f = 1; s.card(g, t, s.d); } else { drawScene(g, s, t, T, Math.round(T * fps)); tilt(g, s.roll); grade2(g, s.pal); } if (s.over) s.over(g, t, s.d); if (s.post) glitch(g, T, s.post(t));
  const k = Math.max(s.fi ? 1 - ss(t, 0, s.fi) : 0, s.fo ? ss(t, s.d - s.fo, s.d) : 0); if (k > 0) { g.fillStyle = `rgba(3,5,8,${k})`; g.fillRect(0, 0, W, H); } }

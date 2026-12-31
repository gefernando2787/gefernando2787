// TIME OF DEATH: TOMORROW · the series trailer. 16:9 and 9:16 have the same shots and the same length, from one voice recording.
import { drawScene, sin, ss, V, walk } from './moves.js';
import { W, H, at, box, rect, ell, circ, line, ui, INK, MOVE } from './stage.js';
import { VAR } from './locations.js';
import { shot, A, words, LOOK, BF, speak } from './trailer.js';
import { MID, papel } from './tod_sets.js';
import { VO } from './tod_voice.js';
import { camera } from './tod_cine.js';
import { grade2, tilt } from './ep1_cine.js';
import { sistema, sertipiko, lente, kamay, relo, singsing, telepono, siyete, pamagat, mukha } from './tod_cards.js';
Object.assign(BF, { munisipyo: [1060, .48], apartment: [1080, .47], tabi: [1000, .5], sementeryo: [1000, .47], talaan: [1020, .48], taguan: [1020, .5] });
Object.assign(LOOK, { munisipyo: { bl: 2.6, rim: ['#eafff0', 0, -6], sh: '30,60,60' }, apartment: { bl: 2.6, rim: ['#ffd090', 0, -6], sh: '20,24,60' }, tabi: { bl: 3, rim: ['#ffb490', -6, -4], sh: '40,30,70' }, sementeryo: { bl: 2.6, rim: ['#b8ccff', 5, -5], sh: '14,20,54' }, talaan: { bl: 3, rim: ['#ffdc98', 0, -6], sh: '16,24,44' }, taguan: { bl: 3, rim: ['#ffcc88', 0, -6], sh: '14,16,40' } });
const Z = { munisipyo: 5, apartment: 4.1, tabi: 5, sementeryo: 5, talaan: 4.6, taguan: 4.8 };
const one = (x, h, s = [860, 700]) => [x, h, [.42, .41], s], X = [1180, 920], G = (x, h, q, s, xv) => Object.assign([x, h, q, s, xv], { wide: 1 });
const CAM = {
  munisipyo: { wide: G(0, 1.35, [.5, .48], [205, 205], .1), two: G(.85, 1.3, [.45, .43], [500, 480]), ines: one(1.3, 1.4), xines: one(1.3, 1.44, X), celia: one(.15, 1.32), xcelia: one(.15, 1.34, X), full: G(.1, 1, [.5, .47], [330, 330]), klerk: one(1.3, 1.44), labas: one(.2, 1.4), xlabas: one(.2, 1.42, X), dizon: one(-1.6, 1.42) },
  apartment: { wide: G(0, 1.25, [.5, .47], [330, 300]), two: G(0, 1.08, [.45, .43], [600, 520]), ines: one(.62, 1.12), xines: one(.62, 1.14, X), celia: one(-.62, 1.08), xcelia: one(-.62, 1.1, X), silya: G(-.35, 1, [.45, .43], [560, 560]), pinto: G(-1.4, 1.2, [.45, .44], [480, 430]) },
  tabi: { wide: G(0, 1.3, [.52, .48], [205, 215]), ines: one(.45, 1.4), xines: one(.45, 1.43, X), pulis: one(1.35, 1.48), two: G(.9, 1.3, [.45, .43], [560, 470]) },
  sementeryo: { wide: G(0, 1.25, [.52, .5], [250, 290]), full: G(-.2, 1.05, [.48, .48], [360, 330]), ines: one(-.45, 1.4), xines: one(-.45, 1.43, X), isko: one(.6, 1.4), xisko: one(.6, 1.42, X), two: G(.1, 1.25, [.45, .43], [560, 500]), likod: G(-.6, 1.3, [.46, .45], [470, 420]) },
  talaan: { wide: G(0, 1.3, [.5, .48], [300, 330]), ines: one(-.4, 1.4), xines: one(-.4, 1.43, X), dizon: one(.55, 1.44), xdizon: one(.55, 1.47, X), two: G(.08, 1.3, [.45, .43], [560, 500]), board: G(0, 1.45, [.46, .44], [430, 470]), pulis: one(.6, 1.46), solo: G(0, 1.25, [.48, .46], [430, 430]) },
  taguan: { wide: G(0, 1.3, [.52, .5], [270, 330]), ines: one(0, 1.42), xines: one(0, 1.44, X) } };
const POS = { munisipyo: { ines: [1.3, 5.42], klerk: [1.3, 5.42], celia: [.15, 4.55], dizon: [-1.62, 5.7], pila1: [-1.5, 4.4], pila2: [-2.2, 4.2], pila3: [-2.9, 4.45], pulis: [2.6, 4.5] }, apartment: { ines: [.62, 4.1], celia: [-.62, 4.1] }, tabi: { ines: [.45, 5], pulis: [1.35, 5.1] }, sementeryo: { ines: [-.45, 5], isko: [.6, 5.1] }, talaan: { ines: [-.4, 4.6], dizon: [.55, 4.7], pulis: [.6, 4.7], isko: [.6, 4.7] }, taguan: { ines: [0, 4.8] } };
const SIT = { apartment: 1 }, LOOKTO = { ines: 0, celia: 1, dizon: -1, isko: -1, pulis: -1, klerk: -1, pila1: 1, pila2: 1, pila3: 1 }, IDLE = { ines: 'rest', celia: 'clasp', dizon: 'rest', isko: 'rest', pulis: 'tablet', klerk: 'rest', pila1: 'clasp', pila2: 'rest', pila3: 'clasp' };
const wordsIn = (s) => s.replace(/\[[^\]]*\]/g, '').trim().split(/\s+/).filter(w => w !== '…').length;
export const SHOTS = [];
const LEAD = (a) => a > .5 ? a : .3, span = (id, ln) => VO[id] ? VO[id][0] : .3 + wordsIn(ln) / 2.6 + (ln.match(/…/g) || []).length * .4, hold = (d, a, l) => Math.max(d, +(a + l + .4).toFixed(1));
const VOX = { INESV: null, BOSES: null, TATAY: null };
const F = (id, set, cam, sp, ln, act_, who, o = {}) => { const C0 = Array.isArray(cam) ? cam : CAM[set][cam], [x, h, q, s, xv] = C0, at0 = LEAD(o.at ?? .5), len = ln ? span(id, ln) : 0, d = o.d ? hold(+(o.d * (1)).toFixed(1), ln ? at0 : 0, len) : ln ? +(at0 + len + (o.pad ?? .7) * 1).toFixed(1) : 2.8;
  const list = Object.entries(who), z = o.z ?? Z[set], me = sp in VOX ? null : (sp || '').toLowerCase(), tk = sp && who[me] ? [at0, at0 + len] : null;
  SHOTS.push({ id, sp: sp || null, ln: ln || null, at: at0, len, act_, v: o.v && Object.getOwnPropertyDescriptor(o.v, 'sino')?.get ? Object.defineProperties({ act: 1 }, Object.getOwnPropertyDescriptors(o.v)) : { act: 1, ...o.v }, over: o.over, fi: o.fi, fo: o.fo, st: o.st, ...shot(set, z, { x, h, q, s, xv, push: o.push ?? 1.1 }, { d, act: (t) => (g) => { for (const [w, a] of list) { if (w === '_') { MID[set](g); continue; } if (typeof a === 'function') { a(g, t, z); continue; } const [px, pz] = POS[set][w], sit = SIT[set] && a.legs !== 'up', wk = a.walk ? walk(t, 1, 15, { face: a.walk }) : null, X0 = (a.px ?? px) + (a.walk ? a.walk * .5 * (t - d / 2) : 0), Z0 = a.pz ?? pz; if (sit) { box(g, X0, .42, Z0 + .3, .5, .62, .07, '#6a4630', 2.6); box(g, X0, 0, Z0 + .04, .46, .44, .3, '#7a5238', 2.6); } const L = { pose: IDLE[w], look: LOOKTO[w], ...(sit ? { legs: 'sit' } : {}), ...(me === w ? { talk: tk } : {}), ...a }; if (L.legs === 'up') delete L.legs; if (wk) L.rig = wk; delete L.walk; delete L.px; delete L.pz; A(g, w, X0, Z0, t, L); } } }) }); const S = SHOTS[SHOTS.length - 1]; S.i = SHOTS.length; camera(S, { x, h, q, s, xv, push: o.push ?? 1.1, wide: C0.wide }, z, who[me] ? me : null, x, o.c); };
const C = (id, card, sp, ln, act_, o = {}) => { const at0 = LEAD(o.at ?? .5), len = ln ? span(id, ln) : 0; SHOTS.push({ id, sp: sp || null, ln: ln || null, at: at0, len, act_, v: o.v || {}, d: o.d ? hold(+(o.d * 1).toFixed(1), ln ? at0 : 0, len) : +(at0 + len + .6).toFixed(1), card, over: o.over, fi: o.fi, fo: o.fo, st: o.st }); };
const held = (x, y, k, dz = .14) => (g, t, z) => at(g, x, y + .004 * sin(t * 2), z - dz, () => { if (k === 'papel') papel(g, 0, -14, 24, { pula: 1, lw: 3 }); if (k === 'cell') { rect(g, -5, -10, 10, 20, '#101216', INK, 1.6, 2.5); rect(g, -3.6, -8, 7.2, 15, '#a8c8ff'); } if (k === 'lente') { circ(g, 0, 0, 9, 'rgba(210,236,244,.7)', INK, 3); line(g, 6, 7, 14, 17, '#5a3a28', 5); } if (k === 'folder') { rect(g, -17, -12, 34, 24, '#e0b878', INK, 2, 2); rect(g, -17, -16, 14, 6, '#e0b878', INK, 1.6, 2); } if (k === 'pala') { line(g, 0, -60, 0, 60, INK, 8); line(g, 0, -60, 0, 60, '#9a6a40', 5); rect(g, -11, 56, 22, 28, '#8a949c', INK, 2.4, 5); } if (k === 'ilaw') { rect(g, -6, -4, 12, 20, '#3a4048', INK, 2, 2); ell(g, 0, -6, 9, 5, '#fff6c8', INK, 2); } if (k === 'singsing') { rect(g, -9, -8, 18, 22, 'rgba(220,232,240,.6)', INK, 1.8, 2); circ(g, 0, 4, 4, null, '#a8843a', 2.4); } });
const sil = (o) => (g, t, d) => words(o)(g, t, d);
const black = (g) => { g.fillStyle = '#000'; g.fillRect(0, 0, W, H); };
const N = { gabi: 1, oras: [6, 40] };

// ---- 1 · ANG BABAE SA WINDOW 3 (hook)
F('1a', 'munisipyo', 'wide', 'INES', '[calling out, tired, routine] Next. … Window 3.', 'Lumang munisipyo. Tatlong bintana, mahabang pila, mabagal na bentilador. Parang ordinaryong araw.', { ines: { pose: 'clasp' }, _: 1, pila3: { ex: 'tired' }, pila2: { ex: 'neutral' }, pila1: { ex: 'neutral' }, celia: { px: -.6, ex: 'soft', walk: 1 } }, { fi: .9, at: .9, st: 2 });
F('1b', 'munisipyo', 'two', 'CELIA', '[friendly, a little shy] Ma\'am, birth certificate po. Para sa trabaho.', 'Lumapit si Celia sa Window 3, may hawak na form.', { ines: { look: -.8 }, _: 1, celia: { ex: 'soft', pose: 'offer' }, h: held(.66, 1.02, 'folder', .5) });
F('1c', 'munisipyo', 'ines', 'INES', '[flat, not looking up] Full name?', 'Hindi pa siya tinitingnan ni Ines.', { ines: { ex: 'neutral', look: -.4, pose: 'clasp' }, _: 1 }, { pad: .3 });
F('1d', 'munisipyo', 'celia', 'CELIA', '[cheerful] Celia Manalo po.', 'Nakangiti si Celia.', { _: 1, celia: { ex: 'smile' } }, { pad: .3 });
C('1e', sistema, null, null, 'Lumang monitor. Lumabas ang pulang sagot: STATUS: DECEASED.', { d: 3.6, st: 3 });
F('1f', 'munisipyo', 'xines', 'INES', '[careful, confused] Ma\'am… may kapangalan po ba kayo?', 'Unang beses siyang tumingin kay Celia.', { ines: { ex: 'worried', look: -.8, pose: 'clasp' }, _: 1 });
F('1g', 'munisipyo', 'celia', 'CELIA', '[puzzled, light] Wala po. Bakit?', 'Nakangiti pa rin si Celia, pero nag-aalangan.', { _: 1, celia: { ex: 'neutral' } }, { pad: .4 });
F('1h', 'munisipyo', 'xines', 'INES', '[quiet, professional] Ayon po kasi sa papel… patay na po kayo.', 'Hawak ni Ines ang papel.', { ines: { ex: 'stunned', look: -.8, pose: 'heart' }, h: held(1.5, 1.2, 'papel', .1), _: 1 }, { pad: 1 });
F('1i', 'munisipyo', 'xcelia', 'CELIA', '[nervous laugh] Ha? E… nandito ako, o.', 'Tumawa siya. Walang ibang tumatawa.', { _: 1, celia: { ex: [[-9, 'smile'], [2, 'worried']], pose: 'chest' } });
F('1j', 'munisipyo', 'ines', 'INES', '[reading slowly] Sunog. … Time of death, nine fourteen PM.', 'Binabasa ni Ines ang bawat linya.', { ines: { ex: 'worried', look: -.1, pose: 'heart' }, h: held(1.5, 1.2, 'papel', .1), _: 1 }, { pad: .4 });
F('1k', 'munisipyo', 'xcelia', 'CELIA', '[small voice, trying to joke] Kailan daw po \'ko namatay?', 'Nawawala na ang ngiti niya.', { _: 1, celia: { ex: 'worried', pose: 'chest' } });
C('1l', sertipiko({ at: 'araw' }), null, null, 'Lapit sa papel. Sulat-kamay sa DATE OF DEATH: "BUKAS."', { d: 3.8, st: 3.2 });
F('1m', 'munisipyo', 'xines', 'INES', '[whisper] Bukas.', 'Huminto ang bentilador. Huminto ang orasan. Walang tunog.', { ines: { ex: 'shock', look: -.8, pose: 'heart' }, h: held(1.5, 1.2, 'papel', .1), _: 1 }, { at: .8, pad: 1.3 });
C('1n', pamagat(), null, null, 'PAMAGAT: TIME OF DEATH: TOMORROW. Isang malakas na tik ng orasan sa bawat salita.', { d: 4, st: 2.6 });

// ---- 2 · ANG KAMAY AY HINDI NAGSISINUNGALING
F('2a', 'talaan', 'wide', 'INESV', '[calm, dry] Ako si Ines Robles. Records examiner. Trabaho kong malaman kung totoo ang papel.', 'Silong ng munisipyo: mahahabang estante ng lumang record. Mag-isa si Ines sa ilalim ng bombilya.', { ines: { px: 0, pose: 'heart', look: .1 }, h: held(.1, 1.12, 'lente', .2), _: 1 }, { fi: .4 });
F('2b', 'talaan', 'ines', 'INES', '[confident, almost playful] Bigyan mo \'ko ng isang numero. Sasabihin ko kung sino\'ng sumulat.', 'Itinaas niya ang lente.', { ines: { ex: 'smirk', pose: 'hi', look: .5 }, h: held(.13, 1.36, 'lente', .06), _: 1 });
C('2c', lente('914'), 'INESV', '[precise, quick] Kaliwete. Nagmamadali. … At takot.', 'Lente sa ibabaw ng tinta: 9, 1, 4.', { st: 2.2 });
C('2d', kamay, 'TATAY', '[gentle, warm, close] \'Nak… nagsisinungaling ang tao. Ang kamay, hindi.', 'ALAALA, mainit ang kulay: malaking kamay ng ama sa ibabaw ng maliit na kamay ng anak. Sabay silang sumusulat.', { d: 5.4, st: 3.6 });
F('2e', 'talaan', 'xines', 'INESV', '[soft, controlled] Labindalawang taon na siyang patay.', 'Tumigil ang kamay ni Ines sa papel.', { ines: { ex: 'sad', pose: 'heart', look: .2 }, _: 1 }, { pad: .9 });
F('2f', 'talaan', 'two', 'INES', '[urgent, low] Sir, buhay \'yung babae. Kausap ko kanina.', 'Dumating si Dizon, ang hepe niya. Ipinakita ni Ines ang papel.', { ines: { ex: 'worried', pose: 'offer', look: .8 }, h: held(.02, 1.06, 'papel'), dizon: { ex: 'neutral' }, _: 1 });
F('2g', 'talaan', 'dizon', 'DIZON', '[kind, unhurried] Encoding error lang \'yan, hija. Umuwi ka na.', 'Mabait ang ngiti ni Dizon. May iniabot siyang folder.', { dizon: { ex: 'smile', pose: 'offerL' }, h: held(.03, 1.08, 'folder'), _: 1 });

F('2h', 'talaan', 'xdizon', 'DIZON', '[casual, on his way out] Pakitingnan na rin \'to bukas. Routine lang.', 'Naiwan sa mesa ang folder. Hindi ito pinansin ni Ines.', { dizon: { ex: 'soft', look: -.6 }, _: 1 }, { pad: .8 });

// ---- 3 · 9:14
F('3a', 'apartment', 'two', 'INES', '[firm, protective] Dito ka muna. Hanggang lumipas ang nine fourteen.', 'Gabi, malakas ang ulan. Magkatapat sa mesa sina Ines at Celia. Nasa gitna ang papel.', { celia: { ex: 'worried', pose: 'lap' }, ines: { ex: 'firm', look: -.8, pose: 'clasp' }, _: 1 }, { v: { oras: [8, 50] } });
F('3a1', 'apartment', 'celia', 'CELIA', '[moved, suspicious] Bakit mo \'ko tinutulungan?', 'Sa pagitan ng mga patak ng ulan.', { celia: { ex: 'soft', pose: 'lap' }, _: 1 }, { v: { oras: [8, 58] }, pad: .4 });
F('3a2', 'apartment', 'ines', 'INES', '[dry, warm underneath] Kasi ako ang naka-duty sa Window 3.', 'Unang ngiti ni Ines.', { ines: { ex: 'smirk', look: -.8, pose: 'clasp' }, _: 1 }, { v: { oras: [8, 59] } });
F('3b', 'apartment', 'celia', 'CELIA', '[afraid, quiet] Paano kung totoo?', 'Pinaiikot ni Celia ang singsing niya.', { celia: { ex: 'worried', pose: 'clasp' }, _: 1 }, { v: { oras: [9, 5] }, pad: .4 });
F('3c', 'apartment', 'ines', 'INES', '[steady, not quite sure] Papel lang \'yan.', 'Napatingin si Ines sa pinto.', { ines: { ex: 'firm', look: [[0, -.8], [1.2, -.8], [1.7, .9]], pose: 'clasp' }, _: 1 }, { v: { oras: [9, 9] } });
C('3d', relo({ from: 5 }), null, null, 'Ang orasan: 9:13… gumagalaw ang segundo… 9:14.', { d: 5.2, st: 3.6 });
F('3e', 'apartment', 'wide', null, null, 'Namatay ang ilaw. Kandila na lang. Walang gumagalaw sa kanila.', { celia: { ex: 'shock', pose: 'heart', look: 0 }, ines: { ex: 'stunned', pose: 'fists', look: 0 }, _: 1 }, { d: 3.2, v: { patay: 1, kandila: 1, oras: [9, 14] } });
F('3f', 'apartment', 'xcelia', 'CELIA', '[exhales, laughing and crying] Buhay pa \'ko.', '9:15 na. Hinawakan ni Celia ang sariling dibdib.', { celia: { ex: 'laughcry', pose: 'chest' }, _: 1 }, { v: { patay: 1, kandila: 1, oras: [9, 15] }, at: .9 });
F('3g', 'apartment', 'silya', 'INES', '[calling softly, uneasy] Celia?', 'KINAUMAGAHAN: walang tao sa silya. Umuusok pa ang kape niya.', { chair: (g) => { box(g, -.62, .42, 4.4, .5, .62, .07, '#6a4630', 2.6); box(g, -.62, 0, 4.14, .46, .44, .3, '#7a5238', 2.6); }, _: 1 }, { v: { umaga: 1, isa: 1, oras: [6, 20] }, at: 1.4, pad: .9 });
F('3h', 'tabi', 'wide', 'PULIS', '[tired, official] Celia Manalo. Namatay kagabi. Nasunog ang kotse.', 'Madaling-araw sa tabing-daan. Sunog na kotse, dilaw na tape, umiikot na ilaw ng pulis.', { ines: { ex: 'stunned', look: -.5 }, pulis: { ex: 'tired' } });
C('3i', singsing, null, null, 'Supot ng ebidensya: ang singsing na pinaiikot ni Celia kagabi, itim sa usok.', { d: 2.8 });
F('3j', 'tabi', 'ines', 'INES', '[dreading the answer] Anong oras?', 'Hindi makatingin si Ines sa kotse.', { ines: { ex: 'worried', look: .8, pose: 'heart' } }, { pad: .3 });
F('3k', 'tabi', 'pulis', 'PULIS', '[reading his notes] Nine fourteen.', 'Binasa ito ng pulis na parang wala lang.', { pulis: { ex: 'neutral' } }, { pad: 1 });
F('3l', 'tabi', 'xines', 'INES', '[breathless, insisting] Imposible. Nagkakape siya sa harap ko no\'n.', 'Umiikot ang pula at asul na ilaw sa mukha niya.', { ines: { ex: 'shock', look: .8, pose: 'open' } });
F('3m', 'tabi', 'two', 'PULIS', '[puzzled, suspicious] E, Ma\'am… bakit kayo ang nakapirmang testigo?', 'Iniabot ng pulis ang death certificate.', { ines: { ex: 'worried', look: .8, pose: 'chest' }, pulis: { ex: 'firm', pose: 'offerL' }, h: held(.84, 1.08, 'papel') });
C('3n', sertipiko({ at: 'lagda' }), null, null, 'Unti-unting lumitaw ang pirma sa WITNESS: "Ines Robles."', { d: 3.4, st: 2.9 });
F('3o', 'tabi', 'xines', 'INES', '[whisper, chilled] Hindi ako \'to. … Pero sulat ko \'to.', 'Titig siya sa sarili niyang pangalan.', { ines: { ex: 'stunned', look: 0, pose: 'heart' }, h: held(.66, 1.12, 'papel', .1) }, { pad: 1.2, fo: .4 });

// ---- 4 · LABING-ISANG KABAONG
F('4a', 'talaan', 'board', 'INESV', '[low, building] Hindi lang siya. May labing-isa pa. Iisang doktor ang pumirma.', 'Pader ng ebidensya: labindalawang death certificate at pulang sinulid.', { ines: { px: -.75, ex: 'firm', pose: 'hi', look: .8 } }, { v: { board: 1 }, fi: .3 });
F('4b', 'sementeryo', 'xisko', 'ISKO', '[old, matter-of-fact] \'Yung doktor? Ako pa\'ng naglibing do\'n. Matagal na.', 'Gabi sa sementeryo. Si Ka Isko, ang sepulturero, may hawak na pala.', { p: held(.94, .8, 'pala', .02), isko: { ex: 'neutral', pose: 'rest' } }, { v: { luwag: 1 } });
F('4c', 'sementeryo', 'full', 'ISKO', '[warning, quiet] Sigurado ka? \'Pag binuksan \'yan… hindi mo na maisasara.', 'Labing-isang kabaong sa hamog. Dalawang gasera.', { ines: { ex: 'firm', look: .6 }, isko: { ex: 'worried' }, p: held(.94, .8, 'pala', .02) }, { v: { ulan: 1 } });
F('4d', 'sementeryo', 'xines', 'INES', '[scared but certain] Buksan n\'yo po.', 'Itinaas ni Ines ang flashlight.', { ines: { ex: 'firm', look: .7, pose: 'hi' }, h: held(.08, 1.32, 'ilaw', .08) }, { v: { ulan: 1 }, pad: .8 });
F('4e', 'sementeryo', 'xisko', 'ISKO', '[hushed, horrified] Jusko… walang laman.', 'Bumukas ang una. Napaatras si Ka Isko.', { isko: { ex: 'shock', pose: 'mouth' } }, { v: { ulan: 1, bukas: 1 }, at: 1 });
F('4f', 'sementeryo', 'wide', 'INES', '[counting, faster, disbelieving] Wala. … Wala rin. … Lahat sila.', 'Sunod-sunod na bumukas ang mga takip. Puro bakante.', { ines: { ex: 'stunned', look: .3 }, isko: { ex: 'shock', pose: 'heart' } }, { v: { ulan: 1, bukas: 11 }, c: { a: [-1, .5], y: [1.4, 2.6], p: .92 }, pad: 1 });
F('4g', 'sementeryo', 'two', 'ISKO', '[terrified whisper] Ma\'am… hindi akin \'yang tumutunog.', 'Tumigil ang ulan. May RINGTONE, mahina, galing sa huling kabaong.', { ines: { ex: 'worried', look: .9 }, isko: { ex: 'worried', look: .8, pose: 'clasp' } }, { v: { bukas: 11, tawag: 1 }, at: 1.6 });
C('4h', telepono, null, null, 'Sa loob ng kabaong: cellphone na umiilaw. Ang nakasulat sa screen: INES.', { d: 3.4, st: 1.6 });
F('4i', 'sementeryo', 'xines', 'BOSES', '[woman, whispering through a phone] Tigilan mo ang paghahanap sa \'min.', 'Sinagot ni Ines ang tawag.', { ines: { ex: 'shock', look: .3, pose: 'ear' }, h: held(-.17, 1.32, 'cell', .06) }, { v: { bukas: 11 }, at: .9 });
F('4j', 'sementeryo', 'xines', 'INES', '[barely breathing] Sino \'to?', 'Mas malapit. Nanginginig ang kamay niya.', { ines: { ex: 'worried', look: 0, pose: 'ear', tremble: 1 }, h: held(-.17, 1.32, 'cell', .06) }, { v: { bukas: 11 }, pad: .4 });
F('4k', 'sementeryo', 'likod', 'BOSES', '[woman, urgent whisper through a phone] May sumusunod sa \'yo.', 'Sa likod ni Ines, sa pagitan ng mga nitso: may nakatayo.', { ines: { px: -.1, ex: [[-9, 'worried'], [1.9, 'shock']], look: 0, pose: 'ear' }, h: held(.18, 1.32, 'cell', .06) }, { v: { bukas: 11, sino: 1 }, pad: 1.6, c: { a: [.3, .1], y: 1.4, p: 1.2, bl: 1 } });

// ---- 5 · DALAWANG BESES NAMATAY
F('5a', 'talaan', 'two', 'INES', '[fired up, quiet] Walang bangkay, Sir. Ni isa.', 'Sa harap ng pader ng ebidensya, sina Ines at Dizon.', { ines: { ex: 'firm', look: .8, pose: 'open' }, dizon: { ex: 'worried' } }, { v: { board: 1 } });
F('5b', 'talaan', 'xdizon', 'DIZON', '[gentle, closing the matter] Kung walang bangkay, walang kaso. Magpahinga ka na.', 'Kalmado si Dizon. Laging kalmado.', { dizon: { ex: 'soft', pose: 'clasp' } }, { v: { board: 1 } });
F('5c', 'talaan', 'pulis', 'PULIS', '[shaken, lowering his voice] Ma\'am, may natagpuan po kami. Patay. Kaninang umaga.', 'Dumating ang pulis. Hindi na siya sigurado sa hawak niya.', { pulis: { ex: 'worried' } }, { v: { board: 1 } });
F('5d', 'talaan', 'two', 'PULIS', '[struggling to say it] Pero ayon sa record… two years na siyang patay.', 'Nagkatinginan sila ni Ines.', { ines: { ex: 'stunned', look: .8 }, pulis: { ex: 'worried' } }, { v: { board: 1 }, pad: 1 });
F('5e', 'talaan', 'board', 'INESV', '[slow, realizing] Paano mo hahanapin ang pumatay… sa taong matagal nang patay?', 'Lumalayo ang camera sa pader. Dumarami ang mga papel.', { ines: { px: 0, ex: 'stunned', look: 0 } }, { v: { board: 1 }, pad: .7 });
C('5f', words([['Walang maghahanap.', .2, [.36, .4], [72, 62]], ['Walang kaso.', 1.3, [.5, .48], [72, 62]], ['Walang krimen.', 2.5, [.64, .56], [84, 72], '#ff6a54']]), 'INESV', '[cold, measured] Walang maghahanap. … Walang kaso. … Walang krimen.', 'Itim. Tatlong pangungusap, isa-isang lumilitaw.', { d: 5, st: 4 });

F('5g', 'talaan', 'xines', 'INES', '[whisper, certain] May pumapatay… sa mga patay.', 'Humarap si Ines sa pader. Naintindihan na niya.', { ines: { ex: 'shock', look: 0, pose: 'chest' } }, { v: { board: 1 }, pad: 1.2, fo: .3 });

// ---- 6 · ANG 7 NA MAY GUHIT
C('6a', siyete, 'INESV', '[tense, precise] Labindalawang papel. Iisang kamay. At bawat siyete… may guhit.', 'Labindalawang papel. Isa-isang nabibilugan ng pula ang mga 7 na may guhit sa gitna.', { d: 5, st: 2.6 });
F('6b', 'talaan', 'solo', 'ISKO', '[careful] Kilala mo kung sino\'ng sumulat, \'no?', 'Napaupo si Ines. Bumagsak ang lente sa mesa.', { ines: { px: -.1, ex: 'shock', pose: 'mouth', look: .2 }, isko: { px: .75, ex: 'worried' }, _: 1 }, { v: { off: 1 } });
F('6c', 'talaan', [-.1, 1.43, [.42, .41], X], 'INES', '[broken whisper] Kilala ko ang kamay na \'to.', 'Isang luha. Hindi niya sinabi kung kanino.', { ines: { px: -.1, ex: 'cry', pose: 'heart', look: 0, drip: [[1, 1.4]] }, _: 1 }, { v: { off: 1 }, at: .9, pad: 1.4, fo: .5 });

// ---- 7 · MAY SUMUSUNOD (mabilis)
F('7a', 'munisipyo', 'full', null, null, 'Gabi. Saradong munisipyo. Kumukurap ang ilaw. Naglalakad si Ines, at may ibang yabag.', { _: 1, ines: { px: .4, pz: 4.5, ex: 'worried', walk: 1, look: -.8 } }, { d: 2.4, v: { ...N, kurap: 1 } });
F('7b', 'talaan', 'solo', null, null, 'Namamatay ang mga bombilya, isa-isa, papalapit. May nakatayo sa dulo.', { ines: { px: 0, ex: 'shock', look: -.3, pose: 'fists' } }, { d: 2.2, v: { off: 1, sino: 1, sinox: .95, sinoz: 8 }, c: { a: [.2, 0], y: 1.4, p: 1.2, bl: 1 } });
F('7c', 'apartment', 'pinto', 'BOSES', '[woman, urgent, through a door] Ines, huwag mong buksan ang pinto!', 'May kumakatok sa apartment. Nakatayo si Ines sa dilim.', { ines: { px: -1.4, pz: 4, legs: 'up', ex: 'shock', look: -.9, pose: 'chest' } }, { v: { patay: 1, isa: 1 }, pad: .3 });
F('7d', 'sementeryo', 'full', null, null, 'Tumatakbo sina Ines at Ka Isko sa pagitan ng mga bukas na kabaong.', { ines: { px: -.3, ex: 'shout', walk: 1, look: .5 }, isko: { px: -1.2, ex: 'shock', walk: 1, look: .5 } }, { d: 1.8, v: { bukas: 11, ulan: 1 }, c: { a: [-.6, .5], y: 1.1, r: -3, hh: 1.2 } });
F('7e', 'munisipyo', 'dizon', 'DIZON', '[soft, sincere] Para sa \'yo rin \'to, Ines.', 'Nasa dilim ng opisina si Dizon.', { dizon: { ex: 'sad', look: .6 }, _: 1 }, { v: { ...N }, pad: .3 });
F('7f', 'taguan', 'wide', null, null, 'Madilim na bulwagan. Isa-isang bumukas ang mga ilaw: LABING-ISANG taong nakaupo, nakatingin kay Ines. Walang mukha.', { ines: { ex: 'stunned', look: 0 } }, { d: 4, c: { a: [-.3, .2], y: [1.2, 2], p: .9, bl: .8 }, st: 2.6 });
F('7g', 'taguan', 'xines', 'INES', '[crying, demanding] Kung patay na kayong lahat… sino\'ng inilibing namin?', 'Umiiyak si Ines, pero hindi umaatras.', { ines: { ex: 'cry', look: 0, pose: 'fists', drip: [[-1, 1]] } }, { pad: 1 });
C('7h', kamay, 'TATAY', '[gentle, echoing, far away] Ang kamay, \'nak… hindi nagsisinungaling.', 'Balik sa alaala. Pero ngayon, malamig ang boses.', { d: 3.8, st: 1.6 });

// ---- 8 · BUKAS
F('8a', 'munisipyo', 'two', 'INES', '[calm, exhausted] Death certificate po.', 'Window 3 ulit. Pero nasa LABAS na ng bintana si Ines. Ibang klerk ang nasa loob.', { klerk: { ex: 'neutral', look: -.7, pose: 'clasp' }, _: 1, ines: { px: .15, pz: 4.55, ex: 'tired', look: .8 } }, { v: { oras: [4, 26] }, fi: .5, at: .9 });
F('8b', 'munisipyo', 'klerk', 'KLERK', '[bored, polite] Pangalan po ng namatay?', 'Hindi rin siya tinitingnan ng klerk.', { klerk: { ex: 'neutral', look: -.3, pose: 'clasp' }, _: 1 }, { pad: .4 });
F('8c', 'munisipyo', 'xlabas', 'INES', '[steady] Ines Robles.', 'Diretso ang tingin niya.', { _: 1, ines: { px: .2, pz: 4.55, ex: 'firm', look: .5 } }, { pad: .9 });
F('8d', 'munisipyo', 'klerk', 'KLERK', '[slowly looking up, pale] Ma\'am… ayon po sa papel…', 'Dahan-dahang tumingala ang klerk.', { klerk: { ex: [[-9, 'neutral'], [1, 'shock']], look: -.7, pose: 'heart' }, h: held(1.5, 1.2, 'papel', .1), _: 1 }, { pad: .8 });
F('8e', 'munisipyo', 'xlabas', 'INES', '[whisper, already knowing] Kailan?', 'Hindi siya nagulat. Iyon ang nakakatakot.', { _: 1, ines: { px: .2, pz: 4.55, ex: 'firm', look: .5 } }, { at: .7, pad: .8 });
C('8f', sertipiko({ at: 'araw', n: 'Ines Robles', sanhi: '(walang nakasulat)', gabi: 1 }), 'KLERK', '[frightened whisper] Bukas.', 'Ang death certificate ni INES ROBLES. DATE OF DEATH: BUKAS.', { at: 2.8, d: 5, st: 3.4 });
C('8g', pamagat('Limang episode · Malapit na · 2027'), null, null, 'PAMAGAT. "Limang episode. Malapit na. 2027."', { d: 5.4, st: 3.4 });
C('8h', relo({ stop: 1, c: '#5a2a28' }), null, null, 'Pahabol: huminto ang orasan sa 9:14. Tapos, tumunog ulit ang cellphone.', { d: 3, st: 1.5 });
C('8i', words([['Kung bukas ang nakasulat sa papel mo,', .2, [.42, .42], [58, 46]], ['sino ang una mong tatawagan?', 1.3, [.55, .49], [68, 58], '#ff6a54']]), null, null, 'KARD: tanong para sa comments. Susunod ang end screen.', { d: 4.6, st: 3 });
if (new URLSearchParams(location.search).get('test') === 'pio') { SHOTS.length = 0; F('p1', 'sementeryo', 'likod', null, null, 'Test ng boses.', { ines: { px: -.1, ex: [[-9, 'worried'], [3.6, 'shock']], look: [[0, .6], [1.1, .6], [1.6, -.6], [2.6, -.6], [3.1, 0]], pose: 'heart' } }, { d: 5.6, over: (g, t) => { const k = Math.max(0, 1 - Math.abs(t - 3.05) / .12) * .8 + Math.max(0, 1 - Math.abs(t - 3.3) / .09) * .45; if (k > 0) { g.fillStyle = `rgba(206,222,255,${k})`; g.fillRect(0, 0, W, H); } }, v: { bukas: 11, get sino() { return (MOVE.tt || 0) > 3.05 ? 1 : 0; } }, c: { a: [.35, 0], y: [1.42, 1.4], p: 1.3, bl: 1 } }); if (V) SHOTS[0].d = 5.6; }
if (new URLSearchParams(location.search).get('test') === 'cards') { SHOTS.length = 0; const F1 = 'Cinzel, serif';   // question cards of the fast trailer
  C('q1', words([['Sinong nagsulat ng araw', .02, [.43, .44], [112, 72], '#f2f5f8', F1], ['ng kamatayan mo?', .45, [.57, .52], [150, 92], '#ff5a46', F1]]), null, null, 'Tanong 1.', { d: 2.4 });
  C('q2', words([['LABINDALAWANG', .02, [.43, .44], [168, 108], '#f2f5f8', F1], ['PATAY.', .3, [.6, .53], [230, 190], '#ff5a46', F1]]), null, null, 'Hit 1.', { d: 1.9 });
  C('q3', words([['WALANG', .02, [.43, .44], [180, 140], '#f2f5f8', F1], ['BANGKAY.', .3, [.6, .53], [230, 164], '#ff5a46', F1]]), null, null, 'Hit 2.', { d: 1.9 });
  C('q4', words([['Kung patay na sila…', .02, [.43, .44], [116, 84], '#f2f5f8', F1], ['bakit sila tumatawag?', .7, [.57, .52], [134, 82], '#ff5a46', F1]]), null, null, 'Tanong 2.', { d: 2.6 }); }
export const CUT = SHOTS.slice(); let acc = 0; for (const s of CUT) { s.t0 = acc; acc += s.d; } export const TOTAL = acc; export const BY = Object.fromEntries(SHOTS.map(s => [s.id, s]));
export function frame(g, id, i, fps = 60) { const s = BY[id], t = i / fps, T = (s.t0 || 0) + t; if (s.ln && VO[id]) { if (s.mouthAt !== s.at) { s.mouthAt = s.at; s.vo = [...Array(Math.round(s.at * 50)).fill(0), ...VO[id][1]]; } speak(id, s.vo); } else speak(null); for (const k in VAR) delete VAR[k]; MOVE.tt = t; Object.assign(VAR, s.v || {}); MOVE.sec = T;
  g.setTransform(1, 0, 0, 1, 0, 0); g.globalAlpha = 1; g.filter = 'none'; g.globalCompositeOperation = 'source-over';
  if (s.card) { MOVE.x = MOVE.y = MOVE.hy = MOVE.cx = MOVE.z = null; MOVE.f = 1; s.card(g, t, s.d); } else { drawScene(g, s, t, T, Math.round(T * fps)); tilt(g, s.roll); grade2(g, s.pal); } if (s.over) s.over(g, t, s.d);
  const k = Math.max(s.fi ? 1 - ss(t, 0, s.fi) : 0, s.fo ? ss(t, s.d - s.fo, s.d) : 0); if (k > 0) { g.fillStyle = `rgba(3,5,8,${k})`; g.fillRect(0, 0, W, H); } }

// TERMS & CONDITIONS · Episode 3: MOM ON DUTY. 16:9 is the full YouTube episode, 9:16 is the Reels cut (RIDS), both from one voice recording.
import { drawScene, sin, ss, V } from './moves.js';
import { W, H, at, rect, ell, circ, poly, line, INK, ui, MOVE } from './stage.js';
import { CAST } from './cast.js';
import { VAR } from './locations.js';
import { shot, A, words, scroll, button, glitch, LOOK, BF, speak } from './trailer.js';
import { time, eptitle } from './ep1_cards.js';
import { mini } from './ep2_sets.js';
import { vigil } from './ep3_sets.js';
import { VO } from './ep3_voice.js';
import { camera } from './ep3_cine.js';
import { grade2, tilt } from './ep1_cine.js';
import { app, nosend, ear, stars, grow, book, system, pay, fine, clause, play } from './ep3_cards.js';
export const SHORT = V && !/full/.test(location.search);   // the 4-minute Reels cut; ?full=1 gives the whole episode in 9:16, timed like the 16:9 one
// shots that only the long 9:16 version shows: stand further back so nobody is cut off at the sides
const ROOM = { '11f0': .8, '3k': .86, '5g': .86 }; function roomy(id, c) { const k = V && !SHORT && ROOM[id]; return k ? [c[0], c[1], c[2], [c[3][0], c[3][1] * k], c[4]] : c; }
BF.tahanan = [1080, .47]; BF.silid = [1080, .47]; BF.bintana = [1080, .5]; BF.nursery = [1080, .47];
Object.assign(LOOK, { tahanan: { bl: 2.6, rim: ['#ffd9a0', 0, -6], sh: '50,36,40' }, silid: { bl: 2.6, rim: ['#ffcf90', 6, -3], sh: '28,34,72', top: [.5, 3.55] }, bintana: { bl: 2, rim: ['#ffb868', 6, -3], sh: '20,28,66' }, nursery: { bl: 2.6, rim: ['#ffe2b0', 6, -3], sh: '24,32,70', top: [.5, 3.6] } });
const Z = { bintana: 3.6, silid: 4, tahanan: 4, abroad: 3, nursery: 4.1, lobby: 6.7, eskinita: 4.6 };
// framings per place: [x, head height, [q 16:9, 9:16], [scale 16:9, 9:16], x in 9:16]
const CAM = {
  bintana: { wide: [.05, 1.3, [.46, .46], [360, 300]], grace: [-.62, 1.28, [.41, .41], [860, 690]], xgrace: [-.62, 1.31, [.41, .41], [1140, 880]] },
  silid: { wide: [0, 1.05, [.5, .5], [360, 320]], bed: [.05, .98, [.48, .48], [610, 460]], mila: [-.62, 1.04, [.42, .42], [900, 700]], xmila: [-.62, 1.06, [.42, .42], [1140, 880]], lia: [.12, .84, [.44, .44], [960, 760]], xlia: [.12, .86, [.44, .44], [1240, 960]], ino: [.8, .97, [.43, .43], [940, 740]], xino: [.8, .98, [.43, .43], [1200, 940]], grace: [-.62, 1.02, [.42, .42], [900, 700]], xgrace: [-.62, 1.04, [.42, .42], [1140, 880]], two: [-.25, .98, [.45, .45], [760, 580]] },
  tahanan: { wide: [0, 1.15, [.5, .5], [320, 280]], fam: [.1, 1.1, [.47, .47], [520, 400]], mila: [.55, 1.3, [.41, .41], [900, 720]], xmila: [.55, 1.33, [.41, .41], [1140, 890]], grace: [-.7, 1.28, [.41, .41], [900, 720]], xgrace: [-.7, 1.31, [.41, .41], [1140, 890]], lia: [0, .84, [.44, .44], [940, 740]], ino: [1.15, .98, [.43, .43], [920, 730]], two: [-.08, 1.26, [.44, .44], [580, 450]] },
  abroad: { wide: [.1, 1.05, [.5, .5], [380, 340]], grace: [0, 1.28, [.41, .41], [900, 720]], xgrace: [0, 1.31, [.41, .41], [1140, 890]] },
  nursery: { wide: [0, 1.1, [.5, .5], [330, 300]], two: [-.05, .98, [.46, .46], [640, 480]], grace: [-.55, 1.04, [.42, .42], [900, 710]], xgrace: [-.55, 1.06, [.42, .42], [1140, 880]], noah: [.4, .86, [.44, .44], [960, 760]] },
  lobby: { wide: [0, 1.15, [.55, .55], [175, 190]], two: [.12, 1.22, [.44, .44], [470, 380]], grace: [-.6, 1.28, [.41, .41], [900, 720]], xgrace: [-.6, 1.31, [.41, .41], [1160, 900]], vera: [.85, 1.45, [.41, .41], [900, 720]], xvera: [.85, 1.47, [.41, .41], [1160, 900]] },
  eskinita: { wide: [0, 1.1, [.52, .52], [300, 290]], fam: [0, 1.1, [.48, .48], [470, 380]], mila: [.4, 1.3, [.42, .42], [860, 690]], xmila: [.4, 1.33, [.41, .41], [1140, 890]], grace: [-.5, 1.28, [.42, .42], [860, 690]], xgrace: [-.5, 1.31, [.41, .41], [1140, 890]], two: [-.05, 1.2, [.45, .45], [560, 440]] } };
const POS = { bintana: { grace: [-.62, 3.6] }, silid: { mila: [-.62, 4], grace: [-.62, 4], lia: [.12, 3.95], ino: [.8, 4.05] }, tahanan: { mila: [.55, 4], grace: [-.7, 4], lia: [0, 3.9], ino: [1.15, 4.05] }, abroad: { grace: [0, 3] }, nursery: { grace: [-.55, 4.15], noah: [.4, 4.1] }, lobby: { grace: [-.6, 6.7], vera: [.85, 6.7] }, eskinita: { mila: [.4, 4.6], grace: [-.5, 4.6], lia: [-.02, 4.5], ino: [-.55, 4.65], nena: [1.15, 8.2], dario: [1.65, 8.3] } };
const SIT = { silid: { mila: 1, grace: 1 }, nursery: { grace: 1 } };
const LOOKTO = { mila: 1, grace: 1, lia: -1, ino: -1, vera: -1, noah: -1, nena: 1, dario: 1 }, IDLE = { mila: 'clasp', grace: 'clasp', lia: 'rest', ino: 'rest', vera: 'tablet', noah: 'rest', nena: 'rest', dario: 'rest' };
const TURN = { 'tahanan:mila': -1, 'eskinita:mila': -1, 'eskinita:lia': 1, 'eskinita:ino': 1, 'abroad:grace': 0 };
const wordsIn = (s) => s.replace(/\[[^\]]*\]/g, '').trim().split(/\s+/).filter(w => w !== '…').length;
export const SHOTS = [];
const GAP = .36, LEAD = (a) => a > .5 ? a * .8 : .16,   // pace: the picture cuts into the line and out right after it; only marked pauses breathe
  span = (id, ln) => VO[id] ? VO[id][0] : .25 + wordsIn(ln) / 2.6 + (/…/.test(ln) ? .35 : 0), hold = (d, a, l) => Math.max(d, +(a + l + .4).toFixed(1));   // recorded speed of Episode 2
const F = (id, set, cam, sp, ln, act_, who, o = {}) => { const [x, h, q, s, xv] = roomy(id, Array.isArray(cam) ? cam : CAM[set][cam]), at0 = LEAD(o.at ?? .5), len = ln ? span(id, ln) : 0, d = o.d ? hold(+(o.d * (SHORT ? .72 : .8)).toFixed(1), ln ? at0 : 0, len) : ln ? +(at0 + len + (o.pad ?? 1.15) * (SHORT ? .34 : .76) + (SHORT ? 0 : .16)).toFixed(1) : SHORT ? 2.4 : 3;
  const list = Object.entries(who), z = Z[set], me = (sp || '').toLowerCase(), tk = sp && who[me] ? [at0, at0 + len] : null;
  SHOTS.push({ id, sp: sp || null, ln: ln || null, at: at0, len, act_, v: o.v || {}, over: o.over, post: o.post, fi: o.fi, fo: o.fo, st: o.st, ...shot(set, z, { x, h, q, s, xv, push: o.push ?? 1.1 }, { d, act: (t) => (g) => { for (const [w, a] of list) { const [px, pz] = POS[set][w] || [0, z], sit = SIT[set]?.[w]; A(g, w, a.px ?? px, a.pz ?? pz, t, { pose: IDLE[w], look: TURN[set + ':' + w] ?? LOOKTO[w], tab: w === 'vera', ...(sit ? { legs: 'sit' } : {}), ...(me === w ? { talk: tk } : {}), ...a }); } for (const [k, x, y, dz] of o.prop || []) held(g, k, x, y, z - (dz ?? .16), t); } }) }); const S = SHOTS[SHOTS.length - 1]; S.i = SHOTS.length; camera(S, { x, h, q, s, xv, push: o.push ?? 1.1, name: Array.isArray(cam) ? 'two' : cam }, z, who[me] ? me : null, x); };
// an insert or a text card; a line here is heard over the picture
const C = (id, card, sp, ln, act_, o = {}) => { const at0 = LEAD(o.at ?? .5), len = ln ? span(id, ln) : 0; SHOTS.push({ id, sp: sp || null, ln: ln || null, at: at0, len, act_, d: o.d ? hold(+(o.d * .84).toFixed(1), ln ? at0 : 0, len) : +(at0 + len + .45).toFixed(1), card, over: o.over, post: o.post, fi: o.fi, fo: o.fo, st: o.st, voice: !!ln }); };
const flower = (g, x, y, r, c) => { for (let i = 0; i < 5; i++) circ(g, x + Math.cos(i * 1.257) * r, y + Math.sin(i * 1.257) * r, r * .62, c); circ(g, x, y, r * .5, '#ffe08a'); };
const held = (g, k, x, y, z, t) => at(g, x, y + (k === 'batya' || k === 'maleta' || k === 'hotdog' ? 0 : .004 * sin(t * 2.1)), z, () => {
  if (k === 'phone') { rect(g, -8, -14, 16, 28, '#101216', INK, 1.6, 3); rect(g, -6.4, -12, 12.8, 23, '#ffdfe5'); rect(g, -6.4, -12, 12.8, 5, '#d8486a'); }
  if (k === 'maleta') { rect(g, -24, -70, 48, 64, '#4f7fa0', INK, 2.6, 6); for (const u of [-10, 0, 10]) line(g, u, -64, u, -12, 'rgba(0,0,0,.25)', 2); rect(g, -9, -98, 18, 30, null, INK, 4); circ(g, -16, -4, 5, INK); circ(g, 16, -4, 5, INK); rect(g, 4, -50, 18, 11, '#fff', INK, 1.2); }
  if (k === 'batya') { for (const u of [-34, 34]) rect(g, u - 4, -4, 8, 48, '#6b452c', INK, 2); rect(g, -52, -4, 104, 7, '#8a5e3c', INK, 2.2); poly(g, [[-54, -38], [54, -38], [44, -2], [-44, -2]], '#3f7a86', INK, 2.6); ell(g, 0, -38, 54, 11, '#8fc4d0', INK, 2.4); for (let i = 0; i < 11; i++) circ(g, -42 + i * 8.4, -41 - Math.abs(sin(i * 2 + t * .8)) * 6, 6 + i % 3 * 2, 'rgba(255,255,255,.95)', 'rgba(120,160,180,.6)', 1); poly(g, [[8, -44], [34, -50], [44, -34], [18, -34]], '#d8574a', INK, 2); }
  if (k === 'ngipin') { poly(g, [[-6, -8], [6, -8], [7, 0], [4, 9], [1, 3], [-1, 3], [-4, 9], [-7, 0]], '#fff', INK, 1.8); }
  if (k === 'unan') { rect(g, -26, -20, 52, 40, '#f1ece2', INK, 2.2, 13); for (let i = 0; i < 3; i++) flower(g, -13 + i * 13, 0, 4, '#ffb0b8'); }
  if (k === 'ear') circ(g, 0, 0, 5, '#fbfaf6', INK, 1.6), circ(g, 0, 0, 2, '#4a4e58');
  if (k === 'book') { rect(g, -22, -16, 44, 32, '#8a3a4a', INK, 2.2, 2); rect(g, -17, -11, 34, 14, '#fffcf0', INK, 1.2); ui(g, 'LOGBOOK', 0, -4, 6.4, '#8a3a4a'); }
  if (k === 'hotdog') { ell(g, 0, 0, 26, 7, '#f7f4ee', INK, 1.8); rect(g, -17, -11, 34, 9, '#d8573c', INK, 1.8, 5); for (let i = -1; i < 2; i++) line(g, i * 9 - 3, -10, i * 9 + 2, -4, '#8a2f1c', 1.6); }
  if (k === 'bike') { for (const u of [-34, 34]) { circ(g, u, -20, 19, null, INK, 5); circ(g, u, -20, 19, null, '#8a929c', 1.6); circ(g, u, -20, 3, INK); for (let i = 0; i < 6; i++) line(g, u, -20, u + 18 * Math.cos(i + t * 5), -20 + 18 * Math.sin(i + t * 5), 'rgba(40,44,54,.6)', 1); } for (const [a, b, c, d] of [[-34, -20, -14, -46], [-14, -46, 22, -46], [22, -46, 34, -20], [-14, -46, 0, -20], [0, -20, 22, -46], [-34, -20, 0, -20]]) { line(g, a, b, c, d, INK, 6.6); line(g, a, b, c, d, '#d8483c', 3.8); } line(g, 22, -46, 18, -60, INK, 4); line(g, 9, -60, 27, -61, INK, 5); rect(g, -23, -53, 19, 6, '#23262c', INK, 1.4, 3); }
  if (k === 'papel') { rect(g, -15, -19, 30, 38, '#fffdf2', INK, 1.8, 1); for (let i = 0; i < 6; i++) line(g, -11, -12 + i * 5, 10 - (i % 3) * 4, -12 + i * 5, '#5a7aa8', 1.2); }
  if (k === 'damit') { poly(g, [[-8, -20], [8, -20], [15, -11], [10, -6], [9, -3], [17, 19], [-17, 19], [-9, -3], [-10, -6], [-15, -11]], '#f2c14a', INK, 2); for (let i = 0; i < 7; i++) circ(g, -9 + (i * 5.3) % 19, 1 + (i * 7) % 15, 1.4, '#fff'); }
  if (k === 'bag') { rect(g, -20, -10, 40, 36, '#7a5a8a', INK, 2.2, 5); g.beginPath(); g.arc(0, -10, 11, Math.PI, 0); g.strokeStyle = INK; g.lineWidth = 3; g.stroke(); } });
const cry = [[1, .4], [-1, 1.2], [1, 2.1], [-1, 3], [1, 3.9]], one = [[1, 1.2]], Y1 = { y: 1, on: 1 }, D3 = { day: 1 }, R = { rain: 1 }, NOW = { rain: 1, open: 0 }, LOG = { log: 1, rain: 1 };
const tagS = (s) => (g, t, d) => { const k = ss(t, .15, .5) * (1 - ss(t, d - .25, d)), z = V ? 46 : 38; g.save(); g.globalAlpha = k; g.font = `700 ${z}px MiSans`; const w = g.measureText(s).width + z * 1.8, x = V ? W / 2 - w / 2 : W - w - 84, y = V ? 210 : 74; rect(g, x, y, w, z * 1.9, '#ff8a9c', INK, 5, z); ui(g, s, x + w / 2, y + z * .98, z, '#2a060e'); g.restore(); };
export const SEQ = { 1: '8:02 PM', 2: 'UNANG GABI', 3: 'ISANG LIBONG GABI', 4: 'WALA NANG MAGSASABI', 5: 'SINO PO SILA?', 6: 'MALI PO', 7: 'TAPOS NA ANG DUTY', 8: 'PATAY NA ILAW', 9: 'ZERO DELIVERED', 10: 'SABI NI MAMA', 11: 'SABI NINO?' };

// ==== 1 · HOOK
F('1a', 'bintana', 'wide', null, null, 'Ulan. Isang babaeng may maleta ang nakatayo sa labas ng isang maliwanag na bintana.', { grace: { ex: 'soft' } }, { d: 4.6, fi: .8, v: { bag: -1.15 } });
F('1b', 'silid', 'bed', 'LIA', '[sleepy, playful] Mamila! Good night na ba, sabi ni Mama?', 'Sa loob: dalawang bata sa kama, at isang babaeng may earpiece.', { mila: { ex: 'smile' }, lia: { ex: 'smile' }, ino: { ex: 'neutral' } }, { v: R });
F('1c', 'silid', 'xmila', 'MILA', '[very tender, like a lullaby] Sabi ni Mama… mahal na mahal niya kayo. Higit pa sa lahat ng eroplano sa langit.', 'Humawak si Mila sa earpiece, parang nakikinig.', { mila: { ex: [[-9, 'soft'], [1.6, 'smile']], pose: [[-9, 'ear'], [2.4, 'heart']] }, lia: {} }, { v: R });
F('1d', 'bintana', 'grace', 'GRACE', '[whispering, longing] Ang laki na nila.', 'Si Grace, ang tunay na ina. Tatlong taon siyang wala.', { grace: { ex: 'hopeful', pose: 'chest', drip: one } }, { pad: .8 });
F('1e', 'silid', 'xlia', 'LIA', '[teasing, giggling] Sabi nino?', 'Laro nila ito gabi-gabi.', { lia: { ex: 'happy', pose: 'heart' }, mila: {} }, { v: R, pad: .6 });
F('1f', 'silid', 'mila', 'MILA', '[smiling, soft] Sabi ni Mama.', 'Hinalikan niya sila: noo, ilong, noo.', { mila: { ex: 'soft', lean: .06 }, lia: { ex: 'closed' } }, { v: R, pad: .8 });
F('1g', 'silid', 'xino', null, null, 'Si Ino, ang panganay. Nakatingin siya sa earpiece ni Mila. Hindi siya kumikibo.', { ino: { ex: 'worried', look: -1 }, lia: { ex: 'closed' } }, { d: 2.4, v: R });
F('1h', 'bintana', 'grace', 'GRACE', '[slowly, confused] Sabi ni Mama…?', 'Nawala ang ngiti ni Grace. Kinuha niya ang cellphone.', { grace: { ex: [[-9, 'hopeful'], [.9, 'worried']], pose: [[-9, 'chest'], [1, 'tablet']], look: [[0, 1], [1, 0]] } }, { prop: [['phone', -.62, .93, .2]], pad: .6 });
C('1i', nosend, null, null, 'Ang app. Mensahe ngayong gabi: WALA.', { d: 2.8 });
F('1k', 'bintana', 'xgrace', 'GRACE', '[chilled whisper] Wala akong sinabi. … Wala akong ipinadala ngayong gabi.', 'Tumingala siya sa bintana. Kumidlat.', { grace: { ex: [[-9, 'worried'], [1.4, 'stunned']], look: [[0, 0], [1.2, 1]], stare: 1 } }, { pad: 1.2 });
C('1l', words([['Kung hindi galing sa kaniya,', .2, [.42, .43], [84, 60]], ['kanino?', 1.2, [.55, .52], [110, 90], '#ffd84a']]), null, null, 'Itim na screen.', { d: 3.4 });
C('1m', scroll, null, null, 'Opening ng series: bumubuhos ang terms.', { d: 2.4 });
C('1n', button({ press: 1.1, hand: ['#c98c5c', '#7fb8dc'] }), null, null, 'Pinindot ang I AGREE. Kamay ni Grace.', { d: 2 });
C('1o', eptitle(3, 'MOM ON DUTY'), null, null, 'Title card.', { d: 3.8 });

// ==== 2 · THE FIRST NIGHT
C('2a', time('Tatlong taon bago nito', 'Ibang bansa'), null, null, 'Text card.', { d: 2.3 });
F('2b', 'abroad', 'wide', 'LIA', '[over the phone, crying] Mama, uwi ka na. Bukas ka na ba uuwi?', 'Maliit na kuwarto. Kausap ni Grace ang mga anak sa cellphone.', { grace: { ex: 'cry', pose: 'tablet' } }, { prop: [['phone', .02, .93, .2]], v: { scr: 1 } });
F('2c', 'abroad', 'grace', 'GRACE', '[forcing a cheerful voice] Malapit na, anak. … Malapit na.', 'Nakangiti ang boses. Umiiyak ang mukha.', { grace: { ex: 'cry', pose: 'tablet', drip: cry } }, { prop: [['phone', .02, .93, .2]], v: { scr: 1 } });
F('2d', 'silid', 'xino', 'INO', '[hurt, quiet] ’Yan din po ang sabi n’yo kahapon.', 'Si Ino, walong taon. Siya ang nagbaba ng tawag.', { ino: { ex: 'sad', look: 0 }, lia: { ex: 'cry' } }, { v: { y: 1 } });
F('2e', 'lobby', 'wide', 'VERA', '[warm, professional] Kapag tumatawag po kayo, umiiyak sila nang dalawang araw. Tama po ba, Ma’am Grace?', 'Terms & Co. Hologram lang si Grace sa lobby.', { grace: { ex: 'sad' }, vera: { ex: 'soft' } });
F('2f', 'lobby', 'grace', 'GRACE', '[ashamed] …Minsan po, tatlo.', 'Yumuko si Grace.', { grace: { ex: 'sad', look: [[0, 1], [1, 0]] }, vera: {} });
F('2g', 'lobby', 'xvera', 'VERA', '[bright, selling] Kayo ang magsasalita rito. Si Mila ang magsasalita roon. Parehong salita, parehong segundo. At mayroon siyang wala ang cellphone.', 'Ipinakita niya ang litrato ni Mila sa tablet.', { vera: { ex: 'smile', tilt: -.05 }, grace: {} });
F('2h', 'lobby', 'grace', 'GRACE', '[small voice] Ano po?', '', { grace: { ex: 'hopeful' }, vera: {} }, { pad: .5 });
F('2h1', 'lobby', 'vera', 'VERA', '[gently, the killer line] Dalawang braso.', 'Hinintay niyang tumama ito.', { vera: { ex: 'soft', pose: 'heart', tab: 0 }, grace: {} }, { pad: 1.4 });
F('2i', 'lobby', 'two', 'GRACE', '[afraid] Paano kung malimutan nila ’ko?', '', { grace: { ex: 'worried', pose: 'chest' }, vera: { ex: 'soft' } });
F('2j', 'lobby', 'xvera', 'VERA', '[reassuring] Kaya nga po may ganito. Isang bilin lang: huwag na po kayong tatawag nang diretso. Nakakalito sa bata.', 'Iniabot niya ang tablet. Umiilaw ang I AGREE.', { vera: { ex: 'smile', pose: 'offerL' }, grace: {} });
C('2k', ear(1), null, null, 'Umilaw ang earpiece. Kulay rosas. Tandaan ang ilaw na ito.', { d: 2 });
F('2l', 'silid', 'bed', 'INO', '[arms crossed, suspicious] Hindi ikaw si Mama.', 'Unang gabi ni Mila. Nasa dulo ng kama ang mga bata.', { mila: { ex: 'worried', pose: 'lap' }, lia: { ex: 'worried', px: .3 }, ino: { ex: 'firm', pose: 'fists' } }, { v: Y1, over: tagS('UNANG GABI') });
F('2m', 'silid', 'ino', 'INO', '[testing her] Sige nga. Ano’ng paborito kong ulam?', '', { ino: { ex: 'firm' }, lia: {} }, { v: Y1, pad: .6 });
F('2n', 'abroad', 'xgrace', 'GRACE', '[laughing through tears] Hotdog. Pero sinasabi mong sinigang…', 'Libu-libong milya ang layo. Naririnig niya ang lahat.', { grace: { ex: 'laughcry', pose: 'ear' } }, { v: { scr: 1 }, pad: .3 });
F('2o', 'silid', 'xmila', 'MILA', '[same smile, same words, picking up mid-sentence] …para matuwa ako.', 'Sa bibig ni Mila natapos ang pangungusap. Umiilaw ang rosas.', { mila: { ex: 'smile', pose: 'ear' }, lia: {} }, { v: Y1, at: .3 });
F('2p', 'silid', 'xino', 'INO', '[voice cracking] …Ma?', 'Natunaw ang mukha ni Ino.', { ino: { ex: [[-9, 'firm'], [.7, 'cry']], pose: [[-9, 'fists'], [1, 'rest']] } }, { v: Y1, pad: 1 });
F('2q', 'silid', 'two', 'LIA', '[bursting] Mama!', 'Tumakbo si Lia sa yakap ni Mila.', { mila: { ex: 'soft', pose: 'open' }, lia: { ex: 'happy', x: [[0, 0], [.7, -.34]], pose: 'open' }, ino: { ex: 'cry', x: [[0, 0], [1.4, -.3]] } }, { v: Y1, d: 2.8 });
F('2r', 'abroad', 'grace', 'GRACE', '[whispering into the pillow] Mahal na mahal ko kayo.', 'Yakap ni Grace ang unan, sa parehong segundo.', { grace: { ex: 'cry', pose: 'clasp', drip: cry, lean: .04 } }, { prop: [['unan', 0, 1.0, .18]], v: { scr: 1 }, pad: .5 });
F('2s', 'silid', 'mila', 'MILA', '[echoing, tender] Mahal na mahal ko kayo.', 'Lumabas sa bibig ni Mila ang mismong mga salita.', { mila: { ex: 'soft', pose: 'heart' }, lia: { ex: 'closed', px: -.2 } }, { v: Y1, pad: .5 });
F('2t', 'silid', 'xlia', 'LIA', '[curious, sleepy] Sabi nino?', 'Dito nagsimula ang laro.', { lia: { ex: 'soft' } }, { v: Y1, pad: .5 });
F('2u', 'silid', 'xmila', 'MILA', '[caught off guard, then warm] Sabi… ni Mama.', '', { mila: { ex: [[-9, 'neutral'], [1, 'smile']] }, lia: {} }, { v: Y1, pad: 1 });
C('2v', app(1, ['Mahal na mahal', 'ko kayo.']), null, null, 'Sa app: NAIPARATING ✓. Sa ilalim, napakaliit: “est.”', { d: 2.6 });
F('2w', 'abroad', 'grace', 'GRACE', '[coaching, excited] Ikalawang gabi: si Ino, kunwari tulog. Kilitiin mo ang talampakan.', 'Tinuturuan ni Grace si Mila kung paano maging nanay ng mga anak niya.', { grace: { ex: 'happy', pose: 'ear' } }, { v: { scr: 1 }, pad: .3 });
F('2x', 'silid', 'bed', 'INO', '[laughing hard, squirming] Ay! Si Mama nga ’to! Si Mama lang ang may alam niyan!', 'Tawanan sa kama.', { mila: { ex: 'happy', pose: 'offer' }, lia: { ex: 'happy' }, ino: { ex: 'happy', tremble: .6, pose: 'open' } }, { v: Y1, at: .3, pad: .5 });
F('2y', 'abroad', 'xgrace', 'GRACE', '[at peace, crying a little] Parang nando’n lang ako. … Salamat, Mila.', 'Unang beses siyang natulog nang nakangiti.', { grace: { ex: 'laughcry', pose: 'heart', drip: one } }, { v: { scr: 1 }, pad: 1 });

// ==== 3 · A THOUSAND NIGHTS
F('3b', 'nursery', 'wide', 'NOAH', '[little American boy, sleepy] Grace? Did my mommy say good night?', 'Ang trabaho ni Grace: ibang bata ang pinatutulog niya.', { grace: { ex: 'soft' }, noah: { ex: 'worried' } }, { over: tagS('UNANG TAON') });
F('3c', 'nursery', 'grace', 'GRACE', '[glancing at the silent phone, then warm] …She did, sweetheart. She said she loves you.', 'Walang mensahe sa cellphone niya.', { grace: { ex: [[-9, 'worried'], [1.1, 'smile']], look: [[0, 0], [1, 1]] }, noah: {} }, { prop: [['phone', -.55, .74, .24]] });
F('3d', 'nursery', 'noah', 'NOAH', '[hopeful] She really said that?', '', { noah: { ex: 'hopeful' }, grace: {} }, { pad: .5 });
F('3e', 'nursery', 'xgrace', 'GRACE', '[softly, lying with love] Really, really.', 'Nakatulog ang bata na nakangiti.', { grace: { ex: 'soft', lean: .06 }, noah: { ex: 'closed' } }, { pad: .9 });
F('3f', 'abroad', 'grace', 'GRACE', '[exhausted, recording a message] Ino, Lia… pagod si Mama ngayon. Matulog na kayo, ha?', 'Hatinggabi na. Nakasuot pa siya ng uniporme.', { grace: { ex: 'tired', pose: 'tablet' } }, { prop: [['phone', .02, .93, .2]] });
F('3g', 'silid', 'bed', 'MILA', '[playful, big voice] Sabi ni Mama, ang unang pumikit, may pancake bukas!', 'Sa bahay, ibang-iba ang dumating.', { mila: { ex: 'happy', pose: 'hi' }, lia: { ex: 'happy' }, ino: { ex: 'smile' } }, { v: { y: 2 }, pad: .4 });
F('3h', 'silid', 'lia', 'LIA', '[shouting, giggling] Ako! Nakapikit na ’ko!', '', { lia: { ex: 'closed', pose: 'hi' }, ino: {} }, { v: { y: 2 }, at: .2, pad: .2 });
F('3i', 'silid', 'ino', 'INO', '[deadpan] Nagsasalita ka pa, e.', '', { ino: { ex: 'neutral', look: -1 }, lia: { ex: 'closed' } }, { v: { y: 2 }, at: .2, pad: .8 });
F('3j', 'tahanan', 'lia', 'LIA', '[excited, lisping a little] Mamila! Natanggal na ang ngipin ko!', 'Umaga. Itinaas ni Lia ang ngipin.', { lia: { ex: 'happy', pose: 'hi', look: 1 }, mila: {} }, { v: { day: 1, y: 3, boxes: 1 }, prop: [['ngipin', .19, .83, .12]], over: tagS('IKALAWANG TAON') });
F('3k', 'tahanan', 'fam', 'MILA', '[delighted] Patingin! … Sabi ni Mama, ang ganda mo raw, kahit bungi.', 'Humawak siya sa earpiece.', { mila: { ex: 'happy', pose: [[-9, 'open'], [1, 'ear']] }, lia: { ex: 'happy', look: 1 }, ino: { ex: 'neutral' } }, { v: { day: 1, y: 3, boxes: 1 }, pad: .5 });
F('3l', 'tahanan', 'ino', 'INO', '[suspicious] Ang bilis sumagot ni Mama. Madaling-araw ro’n, ’di ba?', 'Nakatingin si Ino sa orasan, tapos sa earpiece.', { ino: { ex: 'worried', pose: 'clasp' }, mila: {} }, { v: { day: 1, y: 3, boxes: 1 }, pad: .5 });
F('3m', 'tahanan', 'mila', 'MILA', '[caught, covering it with a laugh] Ay… gising pa siya. Alam mo naman ’yon.', 'Napahinto si Mila.', { mila: { ex: [[-9, 'stunned'], [1, 'smile']] }, ino: {} }, { v: { day: 1, y: 3, boxes: 1 } });
F('3n', 'tahanan', 'ino', 'INO', '[gentle, noticing] Mamila, bakit laging kulubot ang kamay n’yo?', '', { ino: { ex: 'worried' }, mila: {} }, { v: { day: 1, y: 3 }, pad: .5 });
F('3o', 'tahanan', 'xmila', 'MILA', '[light, hiding her hands] Mahilig akong maglaba.', 'Itinago niya ang kamay sa likod.', { mila: { ex: 'smile', pose: [[-9, 'clasp'], [.6, 'rest']] } }, { v: { day: 1, y: 3 }, pad: .4 });
F('3p', 'tahanan', 'ino', 'INO', '[not fooled] Ng damit po ng iba?', '', { ino: { ex: 'neutral' }, mila: {} }, { v: { day: 1, y: 3 }, pad: 1 });
F('3p1', 'tahanan', 'lia', 'LIA', '[reading her homework aloud, proud] Ang Nanay Ko. Ang nanay ko po ay nasa malayo. Ang nanay ko po ay boses.', 'Takdang-aralin ni Lia.', { lia: { ex: 'smile', pose: 'tablet', look: 0 }, mila: {} }, { v: { day: 1, y: 3 }, prop: [['papel', .02, .6, .14]], pad: .3 });
F('3p2', 'tahanan', 'xmila', 'MILA', '[touched, careful] Maganda, ’nak. … Dagdagan mo. May mukha rin siya. Ayan, o.', 'Itinuro ni Mila ang litrato ni Grace sa dingding.', { mila: { ex: [[-9, 'sad'], [1.6, 'soft']], pose: [[-9, 'chest'], [2, 'offerL']] }, lia: {} }, { v: { day: 1, y: 3 } });
F('3p3', 'tahanan', 'lia', 'LIA', '[writing, innocent] Ang nanay ko po ay boses… at picture.', '', { lia: { ex: 'smile', pose: 'tablet', look: 0 } }, { v: { day: 1, y: 3 }, prop: [['papel', .02, .6, .14]], pad: 1 });
F('3p4', 'eskinita', 'fam', 'INO', '[wobbling, panicking] Mamila, huwag n’yo pong bibitawan!', 'Natututong magbisikleta si Ino.', { ino: { ex: 'worried', px: -.35, pose: 'open', look: 1 }, mila: { ex: 'happy', px: .55, pose: 'offerL' } }, { prop: [['bike', -.35, 0, .2]], at: .3, pad: .2 });
F('3p5', 'eskinita', 'mila', 'MILA', '[laughing, breathless] Kanina pa ’ko bumitaw, ’nak!', '', { mila: { ex: 'laughcry', pose: 'hi', look: -1 } }, { at: .2, pad: .6 });
F('3p6', 'eskinita', [-.35, 1.0, [.44, .44], [860, 690]], 'INO', '[proud, then looking at the empty roadside] Nakita po kaya ni Mama?', 'Tumingin siya sa gilid ng daan. Walang tao.', { ino: { ex: [[-9, 'happy'], [1.6, 'hopeful']], px: -.35, look: [[0, 1], [1.2, -1]] } }, { prop: [['bike', -.35, 0, .2]], pad: 1 });
F('3p7', 'eskinita', 'xmila', 'MILA', '[a beat too late] …Nakita niya.', '', { mila: { ex: [[-9, 'sad'], [.8, 'soft']] } }, { pad: 1 });
F('3p8', 'eskinita', [.1, 1.2, [.45, .45], [560, 440]], 'NENA', '[friendly neighbor, laughing] Mila! Ulam, o. Si Dario ang nagluto. Kinakabahan nga ’ko.', 'Ang kapitbahay. Nasa likod niya ang asawa, kumakaway.', { mila: { ex: 'smile', px: .5, look: -1 }, nena: { ex: 'happy', px: -.35, pz: 4.6, pose: 'offer', look: 1 }, dario: { ex: 'happy', px: -1.45, pz: 5.4, pose: 'hi', look: 1 } }, { prop: [['hotdog', .1, 1.05, .2]], pad: .3 });
F('3p9', 'eskinita', 'mila', 'MILA', '[a little envious, warm] Ang suwerte mo sa asawa mo, Nena.', '', { mila: { ex: 'soft' }, nena: { px: -.35, pz: 4.6 } }, { pad: .3 });
F('3p91', 'eskinita', [-.35, 1.28, [.42, .42], [860, 690]], 'NENA', '[glancing back at him, in love] Sampung taon na. Kahit kailan, hindi ko ’yan makakalimutan.', 'Tandaan ang linyang ito.', { nena: { ex: 'smile', px: -.35, pz: 4.6, look: [[0, 1], [1, -1]] }, dario: { ex: 'happy', px: -1.1, pz: 5.4 } }, { pad: 1 });
C('3q', stars, 'LIA', '[cheerful] Five stars ulit!', 'Gabi-gabi, tinatanong ng app kung naramdaman nila ang pagmamahal ni Mama.', { d: 3 });
C('3r', grow, null, null, 'Mga guhit sa dingding. Tumataas ang mga bata. Wala ang nanay sa kahit isang guhit.', { d: 3.4 });
F('3s', 'abroad', 'grace', 'GRACE', '[tired, sad smile] Ang saya na nila, ’no? … Parang hindi na nila ’ko hinihintay.', 'Pinapanood ni Grace ang video ng mga anak na tumatawa.', { grace: { ex: 'sad', pose: 'chest', look: [[0, 1], [3, 0]] } }, { over: tagS('IKATLONG TAON') });
F('3s1', 'abroad', 'xgrace', 'GRACE', '[recording, hopeful, tired] Mga anak, may ipon na si Mama. Limang daan at apatnapu’t anim na libo. Magtitindahan tayo. Hindi na ulit ako aalis.', 'Ipinadala niya ang mensahe. NAIPARATING ✓.', { grace: { ex: 'hopeful', pose: 'tablet', look: 0 } }, { prop: [['phone', .02, .93, .2]], pad: .6 });
C('3s2', app('1,071', ['Hindi na ulit', 'ako aalis.']), null, null, 'NAIPARATING ✓. est.', { d: 2.4 });
F('3s3', 'abroad', 'grace', 'GRACE', '[on the phone, timid] Ma’am Vera, puwede po ba akong tumawag sa kanila? Kahit isang beses lang. Birthday ni Lia.', '', { grace: { ex: 'hopeful', pose: 'ear', look: 0 } }, { pad: .3 });
F('3s4', 'lobby', 'xvera', 'VERA', '[sweetly] Puwede naman po. Pero ang saya nila ngayon, ma’am. Gusto n’yo po bang umiyak ulit sila?', '', { vera: { ex: 'smile', look: 0 } }, { v: { close: 1 }, pad: .4 });
F('3s5', 'abroad', 'xgrace', 'GRACE', '[defeated] …Hindi na po. Salamat.', 'Ibinaba niya ang cellphone.', { grace: { ex: 'cry', pose: 'chest', look: 0, drip: one } }, { pad: 1.2 });
F('3t', 'tahanan', 'fam', 'MILA', '[singing voice, happy] Wish na, bilis! Natutunaw ang kandila!', 'Ikawalong kaarawan ni Lia.', { mila: { ex: 'happy', pose: 'clasp' }, lia: { ex: 'happy', look: 0, px: -.55 }, ino: { ex: 'smile' } }, { v: { party: 8 }, pad: .4 });
F('3u', 'tahanan', [-.55, .84, [.44, .44], [900, 720]], 'LIA', '[eyes closed, sincere] Sana po… marinig ko si Mama. ’Yung totoong boses niya.', 'Tahimik ang lahat.', { lia: { ex: 'closed', look: 0, pose: 'beg', px: -.55 }, mila: { ex: 'sad' } }, { v: { party: 8 }, pad: 1.2 });
F('3v', 'tahanan', 'xmila', null, null, 'Si Mila. Nakangiti pa rin ang bibig. Ang mata, hindi na.', { mila: { ex: [[-9, 'smile'], [1.2, 'sad']], drip: [[1, 1.6]] } }, { d: 2.8, v: { party: 8 } });
F('3w', 'eskinita', 'fam', 'LIA', '[happy, skipping] Mamila, bukas ulit, ha?', 'Magkakahawak-kamay pauwi. Sa likod, may mag-asawang tumatawa sa pinto nila.', { mila: { ex: 'smile', px: .45 }, lia: { ex: 'happy' }, ino: { ex: 'smile' }, nena: { ex: 'smile' }, dario: { ex: 'happy' } }, { pad: 1.6 });

// ==== 4 · LEAVING NOAH
F('4b', 'nursery', 'two', 'GRACE', '[excited whisper, like a secret] I’m going home, Noah. To my own kids. It’s a surprise.', 'Huling gabi ni Grace sa trabaho.', { grace: { ex: 'happy', pose: 'heart' }, noah: { ex: 'neutral' } }, { over: tagS('KAHAPON') });
F('4c', 'nursery', 'noah', 'NOAH', '[small, worried] Then who’s going to tell me what Mommy says?', '', { noah: { ex: 'worried' }, grace: {} }, { pad: 1 });
F('4f', 'nursery', 'xgrace', 'GRACE', '[breaking, honest for the first time] …Ask her, okay? Ask Mommy to tell you herself.', 'Hinalikan niya ang noo ng bata.', { grace: { ex: [[-9, 'stunned'], [1.2, 'cry']], drip: one }, noah: { ex: 'sad' } }, { pad: 1.2 });

// ==== 5 · WHO ARE YOU
C('5a', time('Ngayong gabi', '8:09 PM'), null, null, 'Balik sa unang eksena.', { d: 2 });
F('5a1', 'bintana', 'grace', 'GRACE', '[rehearsing under her breath, nervous] Mga anak, nandito na si Mama. … Hindi. Lia, Ino, ako ’to. … Hindi.', 'Nagpapraktis siya sa harap ng pinto ng sarili niyang bahay.', { grace: { ex: [[-9, 'smile'], [2.2, 'worried'], [4, 'hopeful'], [5.4, 'sad']], look: [[0, -1], [3, 0], [4.2, -1]], pose: 'clasp' } }, { v: { empty: 1 }, pad: 1 });
F('5b', 'tahanan', 'lia', 'LIA', '[polite, to a stranger] Sino po sila?', 'Binuksan ni Lia ang pinto. Basang-basa ang babae.', { lia: { ex: 'neutral', px: -.1 }, grace: { ex: 'hopeful', px: -1.2 } }, { v: { rain: 1, open: 1 }, prop: [['maleta', -1.75, 0, .1]] });
F('5c', 'tahanan', 'grace', 'GRACE', '[trembling smile] Lia… anak. Si Mama ’to.', '', { grace: { ex: 'laughcry', pose: 'offer', drip: cry }, lia: {} }, { v: { rain: 1, open: 1 } });
F('5d', 'tahanan', 'lia', 'LIA', '[looking from the photo to her] Mahaba po ang buhok ni Mama.', 'Tumingin si Lia sa litrato sa dingding.', { lia: { ex: 'worried', look: [[0, -1], [.8, 1], [2, -1]] }, grace: {} }, { v: { rain: 1, open: 1 } });
F('5f', 'tahanan', 'xgrace', 'GRACE', '[touching her short hair] Pinagupitan ko na, anak. … Dalawang taon na.', 'Hinawakan niya ang maikli niyang buhok.', { grace: { ex: 'cry', pose: [[-9, 'rest'], [.5, 'ear']], drip: one } }, { v: { rain: 1, open: 1 } });
F('5g', 'tahanan', 'fam', 'LIA', '[scared, calling] Mamila!', 'Tumakbo si Lia sa likod ng palda ni Mila.', { grace: { ex: 'stunned', pose: 'offer' }, mila: { ex: 'stunned' }, lia: { ex: 'worried', x: [[0, 0], [.6, .34]] }, ino: { ex: 'stunned' } }, { v: { rain: 1, open: 1 }, d: 2.6 });
F('5h', 'tahanan', 'mila', 'MILA', '[gentle, trembling, to the child] Lia… siya ’yon. Siya ’yung laging nagsasabi.', 'Lumuhod ang boses ni Mila.', { mila: { ex: 'soft', pose: 'clasp' }, lia: { px: .3 } }, { v: { rain: 1, open: 1 } });
F('5i', 'tahanan', 'ino', 'INO', '[cold, holding back] Hindi man lang po kayo nagsabi.', '', { ino: { ex: 'firm', pose: 'fists' }, mila: {} }, { v: NOW, pad: .5 });
F('5j', 'tahanan', 'grace', 'GRACE', '[trying to be cheerful] Sorpresa, anak!', '', { grace: { ex: 'hopeful', pose: 'open' } }, { v: NOW, pad: .3 });
F('5k', 'tahanan', 'ino', 'INO', '[flat] Nagulat nga po kami.', '', { ino: { ex: 'neutral' } }, { v: NOW, pad: 1 });
F('5l', 'tahanan', 'two', 'GRACE', '[eager, holding out a plate] O, hotdog! Paborito mo, ’di ba?', 'Siya mismo ang nagluto. Iniabot niya kay Ino.', { grace: { ex: 'smile', pose: 'offer', px: -.35 }, ino: { ex: 'neutral', px: .5 } }, { v: { rain: 1 }, prop: [['hotdog', .0, 1.03, .2]], pad: .5 });
F('5m', 'tahanan', 'ino', 'INO', '[not cruel, just true] Hindi na po ako kumakain niyan. … Matagal na.', '', { ino: { ex: 'sad', look: 0 } }, { v: NOW, pad: 1.3 });
F('5n', 'tahanan', 'grace', 'GRACE', '[brave face] Lia, may damit ako para sa ’yo! Isukat mo, dali.', 'Mula sa maleta: isang maliit na bestidang dilaw.', { grace: { ex: 'smile', pose: 'offer', px: -.6 }, lia: {} }, { v: NOW, prop: [['damit', -.32, 1.0, .2]], pad: .4 });
F('5o', 'tahanan', 'lia', 'LIA', '[holding it against herself, sincere] Ang ganda po… Para po ba ’to sa manika?', 'Hanggang dibdib lang niya ang damit. Pang-limang taon ang sukat.', { lia: { ex: 'worried', pose: 'clasp', look: 0 }, grace: {} }, { v: NOW, prop: [['damit', 0, .56, .14]], pad: 1.4 });
F('5p', 'tahanan', 'xgrace', 'GRACE', '[barely holding on] Oo, anak. … Para sa manika.', '', { grace: { ex: [[-9, 'stunned'], [.8, 'laughcry']], drip: one } }, { v: NOW, pad: 1.5 });
F('5q', 'tahanan', 'lia', 'LIA', '[curious] Kailan po kayo babalik do’n?', '', { lia: { ex: 'neutral' }, grace: {} }, { v: NOW, pad: .5 });
F('5r', 'tahanan', 'grace', 'GRACE', '[kneeling, firm] Hindi na ako babalik, anak.', '', { grace: { ex: 'soft', pose: 'heart' }, lia: {} }, { v: NOW, pad: .4 });
F('5s', 'tahanan', 'lia', 'LIA', '[automatic, checking] Sabi nino?', '', { lia: { ex: 'neutral' } }, { v: NOW, pad: .5 });
F('5t', 'tahanan', 'xgrace', 'GRACE', '[not understanding the game] Sabi… ko.', 'Hindi naniwala si Lia. Hindi iyon ang tamang sagot.', { grace: { ex: 'worried' } }, { v: NOW, pad: 1.2 });
F('5u', 'tahanan', 'xmila', null, null, 'Si Mila, nakatayo sa tabi. Hawak pa rin niya ang earpiece.', { mila: { ex: 'sad', pose: 'ear', look: -1 } }, { d: 3, v: NOW });

// ==== 6 · WRONG
F('6a', 'silid', 'bed', 'GRACE', '[nervous, tender] Mahal na mahal ko kayo.', 'Unang gabi niyang patulugin sila. Nasa pinto si Mila.', { grace: { ex: 'hopeful', pose: 'lap' }, lia: { ex: 'neutral' }, ino: { ex: 'neutral' } }, { v: { rain: 1 }, pad: .9 });
F('6b', 'silid', 'xlia', 'LIA', '[matter-of-fact] Mali po.', '', { lia: { ex: 'neutral' }, grace: {} }, { v: R, pad: .9 });
F('6c', 'silid', 'lia', 'LIA', '[teaching her, patient] May ‘higit pa sa lahat ng eroplano sa langit.’ Tapos noo, ilong, noo.', 'Itinuro niya ang noo, ilong, noo.', { lia: { ex: 'soft', pose: [[-9, 'rest'], [2.4, 'mouth']] }, grace: {} }, { v: R });
F('6d', 'silid', 'grace', 'GRACE', '[lost] Sino’ng nagturo sa inyo niyan?', '', { grace: { ex: 'worried' }, lia: {} }, { v: R, pad: .6 });
F('6e', 'silid', 'xlia', 'LIA', '[simply] Kayo po.', '', { lia: { ex: 'soft' } }, { v: R, pad: 1.6 });
F('6h', 'silid', 'xgrace', 'GRACE', '[hollow whisper] Hindi ko ’yon sinabi. … Kahit kailan.', 'Lumingon siya sa pinto. Nakatayo roon si Mila.', { grace: { ex: [[-9, 'worried'], [1.8, 'stunned']], look: [[0, 1], [2, -1]], stare: 1 } }, { v: { rain: 1, dim: 1 }, pad: 1.2 });

// ==== 7 · DUTY IS OVER
F('7a', 'tahanan', 'wide', 'GRACE', '[low, controlled] Ano pa ang sinabi mo sa kanila na hindi ko sinabi?', 'Sala. Silang dalawa na lang.', { grace: { ex: 'firm', pose: 'fists' }, mila: { ex: 'worried' } }, { v: LOG });
F('7b', 'tahanan', 'mila', 'MILA', '[scared, honest] Dinagdagan ko lang po, ma’am. Kapag… kulang.', '', { mila: { ex: 'worried', pose: 'beg' }, grace: {} }, { v: LOG, pad: .3 });
F('7c', 'tahanan', 'grace', 'GRACE', '[pain turning to anger] Alam mo ba kung ilang birthday ang pinanood ko sa cellphone? Binilang ko ang bawat gabi, Mila. Bawat isa.', '', { grace: { ex: 'angry', pose: 'chest', drip: one }, mila: {} }, { v: LOG, pad: .3 });
F('7d', 'tahanan', 'mila', 'MILA', '[almost inaudible] Ako rin po, ma’am. Binilang ko rin po.', '', { mila: { ex: 'cry', look: 0 }, grace: {} }, { v: LOG, pad: .7 });
F('7e', 'tahanan', 'xgrace', 'GRACE', '[exploding, crying] Anak ko sila, Mila! Kinuha kita para maging boses ko. Hindi para palitan ako!', '', { grace: { ex: 'shout', pose: 'point', tremble: .7, drip: cry }, mila: {} }, { v: LOG, at: .2 });
F('7f', 'tahanan', 'xmila', 'MILA', '[quiet dignity] Kahit minsan po, hindi ko sinabing ako.', '', { mila: { ex: 'cry', pose: 'chest', drip: one } }, { v: LOG, pad: 1.2 });
F('7g', 'tahanan', 'grace', 'GRACE', '[cold, final] Umalis ka na. Tapos na ang duty mo.', '', { grace: { ex: 'firm', look: [[0, 1], [1.4, 0]] } }, { v: LOG });
F('7h', 'tahanan', 'mila', 'MILA', '[swallowing tears, practical] Nando’n po sa logbook ang lahat. … Kapag kumulog, huwag n’yo pong bubuksan ang ilaw. Hawakan n’yo lang po ang paa ni Lia.', 'Tinanggal niya ang earpiece at inilapag sa mesa.', { mila: { ex: 'sad', pose: [[-9, 'ear'], [1, 'offerL']] }, grace: {} }, { v: { log: 1, rain: 1, ear: 1 } });
F('7k', 'tahanan', 'fam', 'LIA', '[screaming, sobbing] Mamila! Huwag po!', 'Hinabol siya ni Lia. Pinigil ni Ino.', { mila: { ex: 'cry', px: -1.35, look: 1 }, lia: { ex: 'sob', px: .1, pose: 'offerL', drip: cry }, ino: { ex: 'cry', px: .6, pose: 'offerL' } }, { v: { rain: 1, open: 1 }, prop: [['bag', -1.12, .72, .2]], at: .2 });
F('7m', 'tahanan', [-1.2, 1.3, [.42, .42], [820, 660]], 'MILA', '[smiling through tears, one last time] Sabi ni Mama… magpakabait kayo, ha?', 'Hindi pa rin niya sinabing siya.', { mila: { ex: 'laughcry', px: -1.2, look: 1, pose: 'chest', drip: cry } }, { v: { rain: 1, open: 1 }, pad: 1.4 });
F('7m1', 'tahanan', 'lia', 'LIA', '[crying, accusing] Bakit n’yo po pinaalis si Mama?', 'Kay Mila niya ito sinabi. Hindi kay Grace.', { lia: { ex: 'sob', drip: cry }, grace: {} }, { v: NOW, pad: .8 });
F('7m2', 'tahanan', 'xgrace', 'GRACE', '[stabbed, pleading] Anak… ako ang mama mo.', '', { grace: { ex: 'cry', pose: 'chest', drip: cry } }, { v: NOW, pad: .5 });
F('7m3', 'tahanan', [0, .86, [.44, .44], [1180, 920]], 'LIA', '[small, final] Hindi po. Boses lang po kayo.', 'Tahimik. Ulan na lang.', { lia: { ex: 'cry', drip: one } }, { v: NOW, pad: 2 });

// ==== 8 · THE DEAD LIGHT
F('8a', 'silid', 'bed', 'LIA', '[terrified, sobbing] Mamila! Mamila!', 'Kumulog. Hindi alam ni Grace ang gagawin.', { grace: { ex: 'worried', pose: 'open' }, lia: { ex: 'sob', drip: cry, tremble: 1 }, ino: { ex: 'worried' } }, { v: { rain: 1, dim: 1 }, at: .2, over: tagS('2:14 AM') });
F('8b', 'silid', 'xgrace', 'GRACE', '[desperate, into the earpiece] Mila, naririnig mo ba ’ko? Ano’ng ginagawa mo kapag ganito?', 'Isinuot niya ang earpiece.', { grace: { ex: 'worried', pose: 'ear' } }, { v: { rain: 1, dim: 1 } });
F('8c', 'silid', 'ino', 'INO', '[quiet] Hindi po ’yan gagana.', 'Hawak na ni Ino ang paa ng kapatid. Tumahan si Lia.', { ino: { ex: 'neutral', look: -1 }, lia: { ex: 'closedSad' } }, { v: { rain: 1, dim: 1 }, pad: .5 });
C('8d', ear(0), 'INO', '[quiet, certain] Patay po ang ilaw niyan.', 'Ang earpiece. Walang rosas.', { d: 2.6 });
F('8e', 'silid', 'grace', 'GRACE', '[barely breathing] …Kailan pa?', '', { grace: { ex: 'stunned', stare: 1 } }, { v: { rain: 1, dim: 1 }, pad: .8 });
F('8f', 'silid', 'xino', 'INO', '[carefully] Mula po no’ng bagyo. Ika-apat na gabi.', '', { ino: { ex: 'sad', look: 0 } }, { v: { rain: 1, dim: 1 }, pad: 1 });
F('8g', 'silid', 'xgrace', 'GRACE', '[shaking] Ino… tatlong taon na ’yon.', '', { grace: { ex: 'cry', tremble: .5 } }, { v: { rain: 1, dim: 1 }, pad: .6 });
F('8h', 'silid', 'ino', 'INO', '[nodding] Opo. Alam ko po.', '', { ino: { ex: 'sad' } }, { v: { rain: 1, dim: 1 }, pad: 1.1 });
F('8j', 'silid', 'grace', 'GRACE', '[broken] Bakit hindi mo sinabi?', '', { grace: { ex: 'cry', drip: cry, pose: 'beg' } }, { v: { rain: 1, dim: 1 }, pad: .6 });
F('8l', 'silid', 'xino', 'INO', '[fighting tears] Kasi kapag sinabi ko po… wala nang magsasabi kay Lia na mahal n’yo siya.', '', { ino: { ex: 'cry', look: 0, drip: one } }, { v: { rain: 1, dim: 1 }, pad: 1 });
F('8m', 'silid', 'xino', 'INO', '[very small, a child again] Tsaka sa ’kin.', '', { ino: { ex: 'sob', look: [[0, 0], [1, -1]], drip: cry } }, { v: { rain: 1, dim: 1 }, pad: 2 });
F('8n', 'silid', 'two', null, null, 'Niyakap ni Grace si Ino. Unang yakap sa loob ng tatlong taon.', { grace: { ex: 'sob', pose: 'open', px: -.35, drip: cry }, ino: { ex: 'sob', px: .05, drip: cry } }, { d: 3.6, v: { rain: 1, dim: 1 } });
F('8n2', 'silid', 'bed', 'LIA', '[drowsy, honest] Malamig po ang kamay n’yo. Mainit po ’yung kay Mamila.', 'Hinawakan ni Grace ang paa ni Lia, gaya ng bilin.', { grace: { ex: 'sad', pose: 'offer' }, lia: { ex: 'closedSad' }, ino: { ex: 'soft' } }, { v: { rain: 1, dim: 1 }, pad: .5 });
F('8n3', 'silid', 'grace', 'GRACE', '[a promise] Iinit din ’yan, anak. … Hindi ko bibitawan.', '', { grace: { ex: 'soft', drip: one, pose: 'offer' }, lia: {} }, { v: { rain: 1, dim: 1 }, pad: 1.2 });
F('8n1', 'tahanan', 'grace', null, null, 'Madaling-araw. Binuksan ni Grace ang logbook.', { grace: { ex: 'tired', pose: 'lap', look: 1, tilt: .1 } }, { d: 2.6, v: LOG });
C('8o', book('Gabi 4', ['Nawala po ang signal.', 'Tinanong ni Lia kung ano’ng', 'sabi n’yo. Hindi ko po kayang', 'sabihing wala.']), 'MILA', '[writing voice, soft] Ika-apat na gabi. Nawala po ang signal. Tinanong ni Lia kung ano’ng sabi n’yo. … Hindi ko po kayang sabihing wala.', 'Sulat-kamay ni Mila.');
C('8o1', book('Gabi 245', ['Kapag tahimik si Ino, doon po', 'siya umiiyak. Huwag tanungin.', 'Tabihan lang.']), 'MILA', '[writing voice, instructing tenderly] Kapag tahimik si Ino, doon po siya umiiyak. Huwag n’yo pong tatanungin. Tabihan n’yo lang.', 'Hindi ito diary. Ito ay paturo.');
C('8p', book('Gabi 612', ['Natutong magbisikleta si Ino.', 'Hinahanap niya kayo sa gilid', 'ng daan. Ni-record ko po ang', 'tawa niya para sa inyo.']), 'MILA', '[writing voice, fond] Natutong magbisikleta si Ino. Hinahanap niya kayo sa gilid ng daan. Ni-record ko po ang tawa niya, para sa inyo.', 'Para kay Grace pala ang lahat ng isinulat niya.');
F('8p1', 'tahanan', 'grace', 'MILA', '[old tape recording, running, laughing] Ino, dahan-dahan! … Ma’am, naririnig n’yo po? ’Yan po ang tawa niya!', 'Mula sa kahong PARA KAY MAMA: mga tape. Pinindot niya ang isa.', { grace: { ex: [[-9, 'worried'], [1.4, 'laughcry']], pose: 'mouth', look: 1, drip: cry } }, { v: { log: 1, rain: 1, play: 1 }, pad: 1 });
C('8q', book('Gabi 1,000', ['Ma’am, sana po umuwi na kayo.', 'Nauubusan na po ako', 'ng sasabihin n’yo.'], { tear: 1 }), 'MILA', '[writing voice, tired, crying quietly] Ma’am… sana po umuwi na kayo. Nauubusan na po ako ng sasabihin n’yo.', 'May bakas ng luha sa papel.', { d: 6.6 });
F('8r', 'tahanan', 'xgrace', null, null, 'Umaga na. Niyakap ni Grace ang logbook.', { grace: { ex: 'sob', pose: 'clasp', look: 0, drip: cry } }, { d: 4, v: { log: 1 }, prop: [['book', -.7, 1.0, .18]] });

// ==== 9 · ZERO DELIVERED
F('9a', 'lobby', 'wide', 'GRACE', '[furious] Tatlong taon kaming walang signal!', 'Terms & Co. Totoong naroon na si Grace.', { grace: { ex: 'angry', pose: 'point' }, vera: { ex: 'soft' } }, { pad: .4 });
F('9b', 'lobby', 'xvera', 'VERA', '[pleasant, unbothered] Opo. Dahil po sa bagyo. Naka-schedule na po ang repair.', '', { vera: { ex: 'smile' }, grace: {} }, { pad: .4 });
F('9b1', 'tahanan', 'mila', 'MILA', '[on the phone, polite, exhausted] Ma’am Vera, tatlong taon na po ’yung ‘three to five business days.’', 'Alaala: tumatawag pala si Mila sa Terms & Co., taon-taon.', { mila: { ex: 'tired', pose: 'ear', look: 0 } }, { v: LOG, prop: [['phone', .79, 1.27, .1]], pad: .8, over: tagS('NOONG NAKARAANG BUWAN') });
F('9c', 'lobby', 'grace', 'GRACE', '[incredulous] Nakalagay sa app ko, naiparating!', '', { grace: { ex: 'angry', pose: 'tablet' }, vera: {} }, { prop: [['phone', -.58, .93, .2]], pad: .3 });
F('9d', 'lobby', 'vera', 'VERA', '[helpful] ‘Estimated’ po ang nakalagay, ma’am. Maliit lang po.', '', { vera: { ex: 'soft', tilt: -.06 }, grace: {} });
C('9e', system, null, null, 'Ang system. Tatlong mensahe lang ang narinig. 1,092 ang hindi.', { d: 5 });
F('9f', 'lobby', 'xgrace', 'GRACE', '[shaking] Bakit walang nagsabi sa ’kin?', '', { grace: { ex: 'cry', drip: one } }, { pad: .4 });
F('9g', 'lobby', 'xvera', 'VERA', '[logical, smiling] Five stars po gabi-gabi, ma’am. Bakit po namin aayusin ang walang nagrereklamo?', '', { vera: { ex: 'smile' }, grace: {} }, { pad: .9 });
F('9g1', 'lobby', 'vera', 'VERA', '[proud, sincere] Masaya ang mga bata. Panatag kayo. ’Yon po ang produkto, ma’am. Hindi po ’yung boses.', '', { vera: { ex: 'smile', pose: 'heart', tab: 0 }, grace: {} }, { pad: .8 });
F('9g2', 'lobby', 'grace', 'GRACE', '[grieving] Gabi-gabi akong nagsasalita. Akala ko, may nakikinig.', '', { grace: { ex: 'cry', drip: cry, look: 0 } }, { pad: 1 });
F('9h', 'lobby', 'grace', 'GRACE', '[dreading the answer] Si Mila? … Sinuwelduhan n’yo naman siya?', '', { grace: { ex: 'worried' }, vera: {} }, { pad: .5 });
C('9i', pay, 'VERA', '[cheerful] Per message delivered po ang bayad niya. Zero po ang delivered.', 'Payslip ni Mila: zero, zero, zero.', { d: 4.8 });
F('9k', 'eskinita', [.3, 1.0, [.46, .46], [560, 440]], null, null, 'Alaala: gabi-gabi, naglalaba si Mila ng damit ng iba. Kaya kulubot ang kamay niya.', { mila: { ex: 'tired', look: 0, pose: 'lap', lean: .1 } }, { d: 3.2, prop: [['batya', .4, .42, .5]] });
F('9l', 'lobby', 'vera', 'VERA', '[checking the tablet] May multa pa nga po siya. One thousand ninety-two counts… of unauthorized affection.', '', { vera: { ex: 'neutral', look: 0 }, grace: {} }, { pad: .4 });
C('9m', clause, 'VERA', '[reading, crisp] ‘In the absence of signal, the Proxy shall remain silent.’ Pahina eighty-eight po.', 'Ang linyang walang nagbasa.', { d: 5.4 });
F('9n', 'lobby', 'xvera', 'VERA', '[almost puzzled] Nagmahal po siya, ma’am. Nang walang pahintulot n’yo.', '', { vera: { ex: 'soft', tilt: .05 } }, { pad: 1.2 });
F('9o', 'lobby', 'grace', 'GRACE', '[quiet] Magkano?', '', { grace: { ex: 'firm' } }, { pad: .4 });
C('9p', fine, 'VERA', '[crisp] Five hundred forty-six thousand pesos po.', 'NOTICE OF VIOLATION.', { d: 4 });
F('9r', 'lobby', 'xgrace', 'GRACE', '[a long breath, certain] ’Yan ang buong ipon ko. … Kunin n’yo.', 'Tatlong taon ng pag-alis. Ibinigay niya nang hindi kumukurap.', { grace: { ex: [[-9, 'sad'], [2, 'firm']] } }, { pad: 1.3 });
F('9r1', 'lobby', 'xvera', 'VERA', '[handing over a small case, bright] Thank you po! Kasama na rito ang mga mensahe n’yo. One thousand ninety-two. Kumpleto po. Wala lang pong nakarinig.', '', { vera: { ex: 'smile', pose: 'offerL' }, grace: {} }, { pad: .8 });
F('9r2', 'lobby', 'vera', 'VERA', '[noticing something on the tablet] Ay, tatlong taon din po pala kayong nag-alaga ng bata. Five stars din. Hiring po kami, ma’am.', '', { vera: { ex: 'hopeful' }, grace: {} }, { pad: .8 });
F('9s', 'lobby', 'two', 'VERA', '[a gentle offer, chilling] Kung gusto n’yo po, may bago kami. Buburahin natin si Mila sa alaala ng mga bata. Parang walang nangyari.', '', { vera: { ex: 'smile', pose: 'offerL' }, grace: { ex: 'stunned' } }, { pad: .5 });
F('9t', 'lobby', 'grace', 'GRACE', '[dangerously calm] Subukan n’yo.', 'Umalis si Grace. Hindi na lumingon.', { grace: { ex: 'angry' }, vera: {} }, { pad: 1 });
F('9u', 'lobby', 'vera', 'VERA', '[calling after her, still polite] Reason for cancellation po, ma’am?', '', { vera: { ex: 'neutral' } }, { pad: .3 });
F('9v', 'lobby', [-1.5, 1.3, [.42, .42], [820, 660]], 'GRACE', '[without turning back] Nakauwi na ang nanay.', 'Lumakad siya palabas.', { grace: { ex: 'firm', px: -1.5, look: -1 } }, { v: { close: 1 }, pad: 1.4 });

// ==== 10 · MAMA SAID
F('10a', 'eskinita', 'wide', null, null, 'Eskinita. Naglalaba si Mila. Lumapit si Grace.', { mila: { ex: 'tired', look: 0, pose: 'lap', lean: .06 }, grace: { ex: 'sad', px: -1.0 } }, { d: 3, prop: [['batya', .4, .42, .5]] });
F('10a1', 'eskinita', 'mila', 'MILA', '[startled, wiping her hands] Ma’am? Si Lia po? Kumulog kagabi. Nakatulog po ba siya?', 'Ang mga bata pa rin ang una niyang tinanong.', { mila: { ex: 'worried', pose: 'clasp' }, grace: {} }, { pad: .4 });
F('10a2', 'eskinita', 'grace', 'GRACE', '[gently] Hinawakan ko ang paa niya. Gaya ng sabi mo.', '', { grace: { ex: 'soft' }, mila: {} }, { pad: .6 });
F('10b', 'eskinita', 'grace', 'GRACE', '[softly] Tatlong taon kang walang suweldo.', '', { grace: { ex: 'sad' }, mila: {} }, { pad: .4 });
F('10c', 'eskinita', 'mila', 'MILA', '[shy smile] May labada naman po.', '', { mila: { ex: 'smile', pose: 'clasp' }, grace: {} }, { pad: .7 });
F('10d', 'eskinita', 'xgrace', 'GRACE', '[needing to know] Bakit, Mila? … Puwede ka namang tumigil.', '', { grace: { ex: 'cry' }, mila: {} }, { pad: .6 });
F('10e', 'eskinita', 'mila', 'MILA', '[remembering, calm] Nag-abroad din po ang nanay ko. Labing-apat na taon. Tuwing tinatanong ko ang tita ko, ‘Ano’ng sabi ni Nanay?’…', '', { mila: { ex: 'sad', look: [[0, -1], [2, 0]] } }, { pad: .3 });
F('10f', 'eskinita', 'xmila', 'MILA', '[voice breaking] ang sagot po niya lagi: ‘Wala.’', '', { mila: { ex: 'cry', look: 0, drip: one } }, { pad: 1.6 });
F('10f1', 'eskinita', 'mila', 'MILA', '[steadying herself] No’ng namatay siya, may ipinadala silang kahon. Puro sulat. Para sa ’kin. … Wala lang siyang pambayad ng selyo.', '', { mila: { ex: 'sad', look: [[0, 0], [3, -1]] }, grace: {} }, { pad: .8 });
F('10f2', 'eskinita', 'xmila', 'MILA', '[a small broken smile] Mahal pala niya ’ko. Walang nagsabi.', '', { mila: { ex: 'laughcry', drip: cry, pose: 'chest' } }, { pad: 1.8 });
F('10g', 'eskinita', 'mila', 'MILA', '[wiping her face] Kaya no’ng si Lia na po ang nagtanong… hindi ko po kinaya.', '', { mila: { ex: 'laughcry', pose: 'mouth', drip: cry }, grace: {} });
F('10g1', 'silid', 'xmila', 'MILA', '[whispering urgently into the dead earpiece] Ma’am? … Ma’am Grace? Nand’yan pa po ba kayo?', 'Ang ika-apat na gabi. Kumulog. Namatay ang ilaw ng earpiece.', { mila: { ex: 'worried', pose: 'ear' } }, { v: { y: 1, rain: 1, dim: 1 }, over: tagS('GABI 4'), pad: .4 });
F('10g2', 'silid', 'xlia', 'LIA', '[five years old, waiting] Mamila? Ano’ng sabi ni Mama?', 'Naghihintay si Lia, yakap ang kumot.', { lia: { ex: 'hopeful', pose: 'beg' } }, { v: { y: 1, rain: 1, dim: 1 }, pad: 1.6 });
F('10g3', 'silid', 'xmila', 'MILA', '[a long pause, then choosing love] Sabi ni Mama… mahal na mahal niya kayo. Higit pa sa… lahat ng eroplano sa langit.', 'Tahimik ang earpiece. Dito siya nagpasya. Naroon si Ino, nakatingin.', { mila: { ex: [[-9, 'stunned'], [1.6, 'laughcry']], pose: [[-9, 'ear'], [2, 'heart']], drip: [[1, 3]] }, lia: {} }, { v: { y: 1, rain: 1, dim: 1 }, at: 1.6, pad: 1.4 });
F('10h', 'eskinita', 'grace', 'GRACE', '[confessing] May inaalagaan din akong bata ro’n. Gabi-gabi, sinasabi ko, mahal siya ng mommy niya. … Wala ring nag-utos sa ’kin.', 'Naintindihan niya si Mila, dahil siya rin pala.', { grace: { ex: 'cry', pose: 'chest', drip: cry }, mila: {} }, { pad: 1 });
F('10h1', 'eskinita', 'grace', 'GRACE', '[ashamed] Sinigawan kita. … Patawad, Mila.', '', { grace: { ex: 'sad', look: [[0, 0], [1.4, 1]] }, mila: {} }, { pad: .4 });
F('10h2', 'eskinita', 'mila', 'MILA', '[understanding] Nanay po kayo. Dapat lang po kayong magalit.', '', { mila: { ex: 'soft' }, grace: {} }, { pad: .8 });
F('10k', 'eskinita', 'two', 'GRACE', '[gently] Bakit laging ‘sabi ni Mama’? Puwede mo namang sabihing ikaw.', '', { grace: { ex: 'sad', px: -.4 }, mila: { ex: 'soft' } }, { pad: .8 });
F('10m', 'eskinita', 'xmila', 'MILA', '[simple, heartbreaking] Kapag sinabi ko pong ako… sino na lang po ang hihintayin nila?', '', { mila: { ex: 'cry', drip: cry, pose: 'heart' } }, { pad: 1.8 });
F('10p', 'eskinita', 'two', 'GRACE', '[crying, putting her hands in the wash water] Turuan mo ’ko.', 'Inilubog ni Grace ang kamay sa batya, katabi ng kay Mila.', { grace: { ex: 'laughcry', pose: 'lap', px: -.12, lean: .1, drip: cry }, mila: { ex: 'cry', pose: 'lap' } }, { prop: [['batya', .14, .42, .5]], pad: .5 });
F('10q', 'eskinita', 'mila', 'MILA', '[confused, soft] Ng ano po?', '', { mila: { ex: 'worried' }, grace: {} }, { pad: .5 });
F('10x', 'eskinita', 'xgrace', 'GRACE', '[small, honest laugh in tears] Kung paano ’ko maging si Mama.', '', { grace: { ex: 'laughcry', drip: cry }, mila: {} }, { pad: 1.8 });

const STAND = [-1.5, 1.32, [.41, .41], [900, 700]], XST = [-1.5, 1.34, [.41, .41], [1180, 900]];
// ==== 11 · WHO SAID SO
F('10y', 'tahanan', 'two', 'GRACE', '[shy, starting over] Ino… ano na ang paborito mong ulam ngayon?', 'Kinabukasan. Umaga sa sala.', { grace: { ex: 'hopeful', px: -.4 }, ino: { ex: 'neutral', px: .5 } }, { v: D3, pad: .5 });
F('10y1', 'tahanan', 'ino', 'INO', '[a small smile finally] Sinigang po. … Totoo na po ngayon.', '', { ino: { ex: [[-9, 'neutral'], [.8, 'smile']] }, grace: {} }, { v: D3, pad: 1 });
F('10y2', 'tahanan', 'fam', 'LIA', '[measuring] Mama, dito ka! Ikaw naman ang guguhitan namin!', 'Sa dingding ng mga guhit, may bagong linya: MAMA.', { grace: { ex: 'laughcry', px: .5, look: -1 }, lia: { ex: 'happy', px: 0, look: 1, pose: 'hi' }, ino: { ex: 'smile' } }, { v: { day: 1, mama: 1 }, pad: 1.2 });
F('11a', 'silid', 'bed', 'GRACE', '[careful, sweet] Noo… ilong… noo. Tama na ba?', 'Kinabukasan ng gabi. Hinalikan niya si Lia.', { grace: { ex: 'smile', lean: .06 }, lia: { ex: 'smile' }, ino: { ex: 'smile' } }, { over: tagS('8:02 PM'), pad: .3 });
F('11b', 'silid', 'lia', 'LIA', '[judging, pleased] Four stars po.', '', { lia: { ex: 'smile' }, grace: {} }, { pad: .8 });
C('11c', play(4), 'GRACE', '[old recording, younger and scared] Ino? Lia? … Naririnig n’yo ba si Mama?', 'Pinatugtog nila ang unang mensaheng hindi nakarating. Isa gabi-gabi, hanggang maubos ang 1,092.', { d: 5 });
F('11d', 'silid', 'xlia', 'LIA', '[whispering back to the recording] …Opo.', 'Sumagot si Lia, tatlong taon ang huli.', { lia: { ex: 'cry', look: -1, drip: one, pose: 'heart' } }, { at: 1.1, pad: 1.8 });
F('11e', 'silid', 'two', null, null, 'Isinandal ni Ino ang ulo sa balikat ng nanay niya.', { grace: { ex: 'cry', drip: cry, px: -.4 }, ino: { ex: 'closedSad', px: .02, tilt: -.16 } }, { d: 3.2 });
F('11f0', 'silid', 'wide', 'MILA', '[from the doorway, light] Sige po, ma’am. Tapos na po ang duty ko.', 'Nasa pinto si Mila, dala ang bag.', { mila: { ex: 'soft', px: -1.55, legs: 0, pz: 4.2 }, grace: { ex: 'soft', look: -1 }, lia: { ex: 'neutral' }, ino: {} }, { prop: [['bag', -1.38, .68, 0]], pad: .4 });
F('11f01', 'silid', 'xino', 'INO', '[confessing] Mamila… alam ko pong patay ang ilaw. Mula pa no’ng una.', '', { ino: { ex: 'worried', pose: 'clasp' } }, { pad: .4 });
F('11f02', 'silid', STAND, 'MILA', '[stunned] …Alam mo?', '', { mila: { ex: 'stunned', px: -1.5, legs: 0, pz: 4.2, look: 1 } }, { pad: .6 });
F('11f03', 'silid', 'ino', 'INO', '[voice trembling, grateful] Nakita ko pong namatay. Pero hindi po kayo tumigil.', 'Napatakip ng bibig si Mila.', { ino: { ex: 'laughcry', drip: cry } }, { pad: 1.5 });
F('11f1', 'silid', 'lia', 'LIA', '[bossy] Mamila! May nakalimutan ka.', '', { lia: { ex: 'firm', pose: 'point' } }, { pad: .6 });
F('11f2', 'silid', STAND, 'MILA', '[starting by habit, then stopping] Mahal na mahal kayo ni—', 'Napahinto siya. Tumingin siya kay Grace. Tumango si Grace.', { mila: { ex: [[-9, 'smile'], [1.4, 'stunned']], px: -1.5, legs: 0, pz: 4.2, look: 1 } }, { pad: 2 });
F('11f3', 'silid', 'xgrace', null, null, 'Tumango si Grace. “Sige na.”', { grace: { ex: 'laughcry', look: -1, hy: [[0, 0], [.7, 3], [1.1, 0], [1.5, 3], [1.9, 0]], drip: one } }, { d: 2.4 });
F('11f', 'silid', XST, 'MILA', '[trembling, for the first time as herself] Mahal na mahal ko kayo.', 'Unang beses niyang sinabi ito bilang siya.', { mila: { ex: 'cry', px: -1.5, legs: 0, pz: 4.2, look: 1, pose: 'heart', drip: cry } }, { pad: 1.4 });
F('11g', 'silid', 'xlia', 'LIA', '[smiling, the old game] Sabi nino?', '', { lia: { ex: 'smile' } }, { pad: .9 });
F('11g1', 'silid', XST, 'MILA', '[a long silence, then barely a whisper] Sabi… ni Mila.', 'Walang musika. Ang ulan lang.', { mila: { ex: [[-9, 'cry'], [1.6, 'laughcry']], px: -1.5, legs: 0, pz: 4.2, look: 1, pose: 'heart', drip: cry } }, { at: 1.8, pad: 2.6 });
F('11g2', 'silid', 'lia', 'LIA', '[proud verdict] Five stars.', '', { lia: { ex: 'happy', pose: 'hi' } }, { pad: 1 });
F('11g3', 'silid', 'xgrace', 'GRACE', '[warm, making room on the bed] Bukas, Mila. Alas-otso. Hindi duty. … Hapunan.', '', { grace: { ex: 'laughcry', look: -1 } }, { pad: .8 });
F('11g4', 'silid', 'xino', 'INO', '[guilty, then practical] Mama, nauna na po akong makinig. Paano na ’yung tindahan?', 'Pinakinggan na pala niya ang ibang mensahe, pati ang tungkol sa ipon.', { ino: { ex: 'worried' } }, { pad: .3 });
F('11g5', 'silid', 'grace', 'GRACE', '[playful] Magsisimula tayo sa labada. Magaling daw akong magkusot.', '', { grace: { ex: 'smile', look: -1 } }, { pad: .3 });
F('11g6', 'silid', STAND, 'MILA', '[gentle, brutally honest] Hindi po, ma’am.', 'Tawanan silang apat.', { mila: { ex: 'happy', px: -1.5, legs: 0, pz: 4.2, look: 1 } }, { pad: 1.6 });
F('11h', 'bintana', [.5, 1.35, [.47, .47], [420, 330]], null, null, 'Ang bintana, mula sa labas. Wala nang nakatayo sa ulan.', {}, { d: 4 });
F('11i', 'eskinita', 'fam', 'GRACE', '[lowering her voice] Sino’ng namatay?', 'Inihatid ni Grace si Mila. May kandila sa labas ng pinto ng kapitbahay.', { grace: { ex: 'worried', px: -.35 }, mila: { ex: 'worried', look: 1 } }, { v: { vig: 1 }, pad: .5 });
F('11j', 'eskinita', 'xmila', 'MILA', '[uneasy whisper] ’Yung asawa po ni Nena. … Pero sabi niya, wala naman daw siyang asawa.', '', { mila: { ex: [[-9, 'sad'], [2.6, 'worried']], look: [[0, 1], [2, -1]] }, grace: {} }, { v: { vig: 1 }, pad: 1.4, fo: .5 });
C('11k', eptitle(4, 'DELETE FOR EVERYONE', 'Susunod na episode'), null, null, 'Pasilip sa susunod.', { d: 4 });
C('11z', words([['Sino ang nagsabi ng “mahal kita”', .2, [.4, .41], [72, 56]], ['noong wala ang dapat magsabi?', .9, [.5, .48], [72, 56], '#ffd84a'], ['Buong episode: YouTube', 1.9, [.64, .57], [56, 50], '#ff9a4a']]), null, null, 'REELS LANG: tanong at paanyaya sa buong episode.', { d: 4.4 }); SHOTS[SHOTS.length - 1].Ronly = 1;

const RIDS = '1a 1b 1c 1e 1f 1g 1h 1i 1k 1o 2g 2h 2h1 2l 2m 2n 2o 2p 2q 3f 3g 3k 3l 3m 5b 5c 5d 5g 6a 6b 6c 6d 6e 6h 7e 7f 7g 7m 7m1 7m2 7m3 8b 8d 8e 8f 8g 8h 8j 8l 8m 8n 8q 9f 9g 9i 9l 9n 9o 9p 9r 10d 10e 10f 10k 10m 11c 11d 11f2 11f3 11f 11g 11g1 11z'.split(' ');
for (const s of SHOTS) s.R = RIDS.includes(s.id) ? 1 : 0; for (const k of RIDS) if (!SHOTS.find(s => s.id === k)) throw 'no ' + k;
export const CUT = SHOTS.filter(s => SHORT ? s.R : !s.Ronly); let acc = 0; for (const s of CUT) { s.t0 = acc; acc += s.d; } export const TOTAL = acc; export const BY = Object.fromEntries(SHOTS.map(s => [s.id, s]));
const KIDS = { 1: [92, 110], 2: [96, 114], 3: [100, 118], 4: [104, 122] }, live = (g) => { rect(g, 6, -41, 24, 5.4, '#0a0e14'); };
export function frame(g, id, i, fps = 60) { const s = BY[id], t = i / fps, T = (s.t0 || 0) + t; if (s.ln && VO[id]) { if (s.mouthAt !== s.at) { s.mouthAt = s.at; s.vo = [...Array(Math.round(s.at * 50)).fill(0), ...VO[id][1]]; } speak(id, s.vo); } else speak(null); for (const k in VAR) delete VAR[k]; Object.assign(VAR, s.v || {}); if (/^11[a-g]/.test(id)) VAR.door = 1; if (VAR.scr) VAR.scr = live; if (VAR.vig) VAR.vigil = vigil; [CAST.lia.h, CAST.ino.h] = KIDS[VAR.y || 4]; CAST.mila.ear = VAR.on ? '#ff5f7a' : /^(7[f-m]|9k|10|11)/.test(id) ? null : '#4a4e58'; CAST.grace.hair = VAR.y === 1 || /^2/.test(id) || /^3[b-e]$/.test(id) ? 'long' : 'pixie'; MOVE.mate = MOVE.earOn = false; VAR.soft = 1; g.setTransform(1, 0, 0, 1, 0, 0); g.globalAlpha = 1; g.filter = 'none'; g.globalCompositeOperation = 'source-over';
  if (s.card) { MOVE.x = MOVE.y = MOVE.hy = MOVE.cx = MOVE.z = null; MOVE.f = 1; s.card(g, t, s.d); } else { drawScene(g, s, t, T, Math.round(T * fps)); tilt(g, s.roll); grade2(g, s.pal); } if (s.over) s.over(g, t, s.d); if (s.post) glitch(g, T, s.post(t));
  const k = Math.max(s.fi ? 1 - ss(t, 0, s.fi) : 0, s.fo ? ss(t, s.d - s.fo, s.d) : 0); if (k > 0) { g.fillStyle = `rgba(3,5,8,${k})`; g.fillRect(0, 0, W, H); } }

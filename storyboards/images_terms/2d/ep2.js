// TERMS & CONDITIONS · Episode 2: CRY FOR ME. 16:9 is the full YouTube episode, 9:16 is the Reels cut (RIDS), both from one voice recording.
import { drawScene, sin, ss, V } from './moves.js';
import { W, H, at, rect, ell, circ, poly, INK, ui, MOVE } from './stage.js';
import { CAST } from './cast.js';
import { VAR } from './locations.js';
import { shot, A, words, scroll, button, glitch, LOOK, BF, speak } from './trailer.js';
import { time, eptitle } from './ep1_cards.js';
import { mini } from './ep2_sets.js';
import { meter, receipt, calls, text2, pic, shoebox, inside, tank, terms2, line340, count, diploma, ad3, hanky } from './ep2_cards.js';
export const VO = {};   // filled from the recording later: id -> [length, mouth opening 50 per second]
BF.bahay = [1080, .47]; BF.locker = [1080, .47];
LOOK.bahay = { bl: 2.6, rim: ['#ffd9a0', 0, -6], sh: '50,36,40' }; LOOK.locker = { bl: 2.8, rim: ['#d8ecff', 0, -6], sh: '24,38,62' };
const Z = { burol: 4.9, transfer: 4.3, lobby: 6.7, clinic: 4.7, bahay: 4.1, locker: 4.3, abroad: 3 };
// framings per place: [x, head height, [q 16:9, 9:16], [scale 16:9, 9:16], x in 9:16]
const CAM = {
  burol: { wide: [0, 1.5, [.5, .5], [190, 190]], two: [.05, 1.22, [.44, .44], [520, 420]], lorna: [0, 1.28, [.41, .41], [880, 700]], xlorna: [0, 1.33, [.41, .41], [1160, 900]], led: [.95, 1.3, [.41, .41], [900, 720]], rey: [-.95, 1.42, [.41, .41], [900, 720]], back: [-.5, 1.3, [.45, .45], [420, 340]] },
  transfer: { wide: [0, 1.25, [.52, .52], [236, 206]], cl: [-2.05, 1.12, [.43, .43], [860, 690]], xcl: [-2.08, 1.16, [.41, .41], [1120, 880]], lorna: [2.1, 1.08, [.43, .43], [860, 690]], xlorna: [2.1, 1.1, [.41, .41], [1120, 880]], vera: [-.85, 1.45, [.41, .41], [880, 700]], pair: [1.35, 1.18, [.46, .46], [500, 420], 1.6], cv: [-1.5, 1.25, [.45, .45], [520, 430]] },
  lobby: { wide: [0, 1.15, [.55, .55], [175, 190]], two: [.12, 1.22, [.44, .44], [470, 380]], lorna: [-.6, 1.28, [.41, .41], [900, 720]], xlorna: [-.6, 1.31, [.41, .41], [1160, 900]], vera: [.85, 1.45, [.41, .41], [900, 720]], xvera: [.85, 1.47, [.41, .41], [1160, 900]], rey: [-1.6, 1.42, [.41, .41], [900, 720]], three: [-.4, 1.2, [.46, .46], [360, 300]] },
  clinic: { wide: [-.35, .95, [.55, .55], [300, 330]], two: [-.3, 1.22, [.45, .45], [520, 430]], lorna: [-.7, 1.28, [.41, .41], [880, 710]], xlorna: [-.7, 1.31, [.41, .41], [1160, 900]], dok: [.15, 1.42, [.41, .41], [880, 710]] },
  bahay: { wide: [0, 1.22, [.48, .48], [330, 270]], two: [0, 1.26, [.44, .44], [600, 480]], lorna: [-.5, 1.28, [.41, .41], [900, 720]], xlorna: [-.5, 1.31, [.41, .41], [1160, 900]], jia: [.5, 1.3, [.41, .41], [900, 720]], xjia: [.5, 1.33, [.41, .41], [1160, 900]], vera: [.55, 1.43, [.41, .41], [900, 720]], rey: [.55, 1.42, [.41, .41], [900, 720]], boyet: [.55, 1.38, [.41, .41], [900, 720]], alt: [0, 1.12, [.48, .48], [700, 560]] },
  locker: { wide: [0, 1.4, [.5, .5], [310, 290]], two: [0, 1.26, [.44, .44], [560, 460]], lorna: [-.5, 1.28, [.41, .41], [900, 720]], xlorna: [-.5, 1.31, [.41, .41], [1160, 900]], boyet: [.55, 1.38, [.41, .41], [900, 720]], door: [.75, 1.62, [.45, .45], [620, 520]] },
  abroad: { wide: [.1, 1.05, [.5, .5], [380, 340]], grace: [.0, 1.28, [.41, .41], [900, 720]] } };
const POS = { burol: { lorna: [0, 4.9], led: [.95, 4.9], rey: [-.95, 4.9], vera: [1, 4.9], boyet: [-.8, 5] }, transfer: { led: [-2.05, 4.22], rey: [-2.05, 4.22], vera: [-.85, 4.55], lorna: [2.1, 4.22] }, lobby: { lorna: [-.6, 6.7], vera: [.85, 6.7], rey: [-1.6, 6.7], led: [-1.7, 6.6] }, clinic: { lorna: [-.7, 4.7], dok: [.15, 4.8] }, bahay: { lorna: [-.5, 4.1], jia: [.5, 4.1], vera: [.55, 4.1], rey: [.55, 4.1], boyet: [.55, 4.1] }, locker: { lorna: [-.5, 4.3], boyet: [.55, 4.3] }, abroad: { grace: [0, 3] } };
const SIT = { transfer: { led: 1, rey: 1, lorna: 1 } };
const LOOKTO = { lorna: 1, jia: -1, vera: -1, led: 1, rey: 1, boyet: -1, dok: -1, grace: 0 }, IDLE = { lorna: 'clasp', jia: 'clasp', vera: 'tablet', led: 'clasp', rey: 'rest', boyet: 'rest', dok: 'clasp', grace: 'tablet' };
const TURN = { 'lobby:rey': 1, 'bahay:rey': -1, 'burol:led': -1, 'burol:vera': -1, 'transfer:lorna': -1, 'transfer:vera': 1 };
const wordsIn = (s) => s.replace(/\[[^\]]*\]/g, '').trim().split(/\s+/).length;
export const SHOTS = [];
const GAP = 1.6, span = (id, ln) => VO[id] ? VO[id][0] : wordsIn(ln) / 2.35 + (/…/.test(ln) ? .5 : 0), hold = (d, a, l) => Math.max(d, +(a + l + .7).toFixed(1));
const F = (id, set, cam, sp, ln, act_, who, o = {}) => { const [x, h, q, s, xv] = Array.isArray(cam) ? cam : CAM[set][cam], at0 = o.at ?? .5, len = ln ? span(id, ln) : 0, d = o.d ? hold(+(o.d * (V && !ln ? .76 : 1)).toFixed(1), ln ? at0 : 0, len) : ln ? +(at0 + len + (o.pad ?? 1.15) * (V ? .5 : GAP) - (V ? .15 : 0)).toFixed(1) : V ? 2.8 : 3.6;
  const list = Object.entries(who), z = Z[set], me = { LEDESMA: 'led', DOKTOR: 'dok' }[sp] || (sp || '').toLowerCase(), tk = sp && who[me] ? [at0, at0 + len] : null;
  SHOTS.push({ id, sp: sp || null, ln: ln || null, at: at0, len, act_, v: o.v || {}, over: o.over, post: o.post, fi: o.fi, fo: o.fo, st: o.st, ...shot(set, z, { x, h, q, s, xv, push: o.push ?? 1.1 }, { d, ...(o.price ? { price: o.price } : {}), act: (t) => (g) => { for (const [w, a] of list) { const [px, pz] = POS[set][w] || [0, z], sit = SIT[set]?.[w]; A(g, w, a.px ?? px, a.pz ?? pz, t, { pose: IDLE[w], look: TURN[set + ':' + w] ?? LOOKTO[w], tab: w === 'vera' || w === 'grace', ...(sit ? { legs: 'sit' } : {}), ...(w === 'lorna' ? { hanky: true } : {}), ...(me === w ? { talk: tk } : {}), ...a }); } for (const [k, x, y, dz] of o.prop || []) held(g, k, x, y, z - (dz ?? .16), t); } }) }); };
// an insert or a text card; a line here is heard over the picture
const C = (id, card, sp, ln, act_, o = {}) => { const at0 = o.at ?? .5, len = ln ? span(id, ln) : 0; SHOTS.push({ id, sp: sp || null, ln: ln || null, at: at0, len, act_, d: o.d ? hold(+(o.d * (V && !ln ? .8 : 1)).toFixed(1), ln ? at0 : 0, len) : +(at0 + len + (V ? .5 : 1)).toFixed(1), card, over: o.over, post: o.post, fi: o.fi, fo: o.fo, st: o.st, voice: !!ln }); };
const PIC = { alma: CAST.alma, paolo: { skin: '#e3b084', hc: '#2a2422', c1: '#3a7a8a' } };
const held = (g, k, x, y, z, t) => at(g, x, y + .004 * sin(t * 2.1), z, () => { g.rotate(.05 * sin(t * 1.4) - .05); const th = (u, v) => circ(g, u, v, 4.6, '#c98c5c', INK, 1.6);
  if (PIC[k]) { rect(g, -13, -17, 26, 34, '#fffdf6', INK, 1.8, 1.5); rect(g, -10, -14, 20, 22, '#cfe0e6', INK, 1); g.save(); g.beginPath(); g.rect(-10, -14, 20, 22); g.clip(); mini(g, 0, -4, 6, PIC[k]); g.restore(); }
  if (k === 'panyo') { poly(g, [[-15, -10], [14, -13], [16, 11], [-13, 13]], '#fffdf8', INK, 1.8); g.setLineDash([2.4, 1.8]); g.strokeStyle = '#e06a5c'; g.lineWidth = 1.2; g.strokeRect(-10.5, -7.5, 21, 15.5); g.setLineDash([]); ui(g, 'MAMA', 0, .6, 6, '#c0392b'); }
  if (k === 'bag') { poly(g, [[-20, -4], [20, -4], [23, 30], [-23, 30]], '#3a7a8a', INK, 2.2); rect(g, -13, 8, 26, 14, '#2f6472', INK, 1.4, 2); g.beginPath(); g.arc(0, -4, 11, Math.PI, 0); g.strokeStyle = INK; g.lineWidth = 3; g.stroke(); circ(g, 17, 4, 4, '#ffc04a', INK, 1.2); }
  if (k === 'bote') { rect(g, -5, -10, 10, 17, '#7fd0ff', INK, 1.8, 2); rect(g, -2.6, -16, 5.2, 7, '#fff', INK, 1.5, 1); rect(g, -5, -4, 10, 5, '#fff', INK, 1); }
  if (k === 'kahon') { rect(g, -24, -14, 48, 26, '#c98a5a', INK, 2.2, 2); for (let i = 0; i < 9; i++) rect(g, -20 + i * 4.4, -24 - (i % 3) * 2, 4, 14, ['#fff', '#f4ead8', '#dfe8ee'][i % 3], INK, .9); rect(g, -25, -11, 50, 24, '#d79a68', INK, 2.2, 2); }
  if (k === 'phone') { rect(g, -7, -13, 14, 26, '#101216', INK, 1.6, 3); rect(g, -5.4, -11, 10.8, 21, '#7fd8ff'); } });
const cry = [[1, .4], [-1, 1.2], [1, 2.1], [-1, 3], [1, 3.9]], T39 = { fam: '39 / 40 FAMILIES' }, T38 = { fam: '38 / 40 FAMILIES' }, din = { pan: 1 }, dark = { dark: 1, one: 1 }, wk = { wake: 1 };
const tagS = (s) => (g, t, d) => { const k = ss(t, .15, .5) * (1 - ss(t, d - .25, d)), z = V ? 46 : 38; g.save(); g.globalAlpha = k; g.font = `700 ${z}px MiSans`; const w = g.measureText(s).width + z * 1.8, x = V ? W / 2 - w / 2 : 84, y = V ? 210 : 74; rect(g, x, y, w, z * 1.9, '#ff8a70', INK, 5, z); ui(g, s, x + w / 2, y + z * .98, z, '#2a0c06'); g.restore(); };
export const SEQ = { 1: 'MOURNER NO. 7', 2: 'TATLONG MINUTO', 3: 'BAWAL ANG CELLPHONE', 4: 'SINO SI PAOLO?', 5: 'PANG-APATNAPU', 6: '12 MISSED CALLS', 7: 'ALIN DITO ANG AKIN', 8: 'WALA AKONG MARAMDAMAN', 9: 'PAGBABALIK', 10: 'NOT FOR SALE' };

// ==== 1 · HOOK
F('1a', 'burol', 'wide', null, null, 'Lamay ng mayaman. Ang daming tao, pero iisa lang ang umiiyak.', { lorna: { ex: 'sob', pose: 'mouth', look: 0, tremble: .7, drip: cry }, led: { ex: 'neutral', look: 0 } }, { d: 4, fi: .8, push: 1.2 });
F('1b', 'burol', 'xlorna', 'LORNA', '[wailing, heartbroken] Anak… anak ko! Paolo!', 'Humahagulgol si Lorna.', { lorna: { ex: 'sob', pose: 'chest', look: 0, tremble: 1, drip: cry } }, { at: .3, pad: .9 });
C('1c', meter(9800, 13750), null, null, 'May metro ang iyak niya. Umaakyat ang piso sa bawat patak.', { d: 3.2 });
F('1d', 'burol', 'led', 'LEDESMA', '[calm, a little bored] Miss… tapos na yata ’yung oras.', 'Ang nanay ng namatay. Tuyo ang mata niya. Tumingin siya sa relo.', { led: { ex: [[-9, 'neutral'], [2.2, 'soft']], pose: 'clasp', look: -1 } }, { pad: .8 });
F('1e', 'burol', 'xlorna', 'LORNA', '[stops crying instantly, polite] Ay, opo. … Pirma na lang po rito, ma’am.', 'Tumigil siya na parang pinatay na gripo. Nagpunas ng mata.', { lorna: { ex: [[-9, 'sob'], [.5, 'neutral'], [1.6, 'soft']], pose: [[-9, 'mouth'], [1.2, 'offer']], look: [[0, 0], [.7, 1]], tremble: [[0, 1], [.5, 0]] } }, { pad: .9 });
C('1f', receipt, null, null, 'Resibo ng pagluluksa. Pumirma ang nanay.', { d: 3 });
F('1g', 'burol', 'two', 'LEDESMA', '[impressed, light] Ang galing mo. Parang kilala mo talaga siya.', 'Magaan ang ngiti ni Mrs. Ledesma.', { lorna: { ex: 'soft', look: 1 }, led: { ex: 'smile', look: -1, tilt: -.05 } });
F('1h', 'burol', 'lorna', 'LORNA', '[tired, matter-of-fact] Hindi po, ma’am. Kayo po ang nanay niya.', 'Napatingin si Lorna sa litrato. Kumurap ang huling luha.', { lorna: { ex: [[-9, 'soft'], [1.4, 'sad']], look: [[0, 1], [2.4, 0]], drip: [[1, 2.8]] } }, { pad: 1.5 });
C('1i', words([['Trabaho niyang umiyak', .3, [.42, .43], [86, 64]], ['para hindi na masaktan ang iba.', 1.5, [.54, .51], [82, 60], '#ffd84a']]), null, null, 'Itim na screen.', { d: 4.2 });
C('1j', scroll, null, null, 'Opening ng series: bumubuhos ang terms.', { d: 2.8 });
C('1k', button({ press: 1.2, hand: ['#ecc7a4', '#5b5470'] }), null, null, 'Pinindot ang I AGREE. Kamay ni Mrs. Ledesma.', { d: 2.2 });
C('1l', eptitle(2, 'CRY FOR ME'), null, null, 'Title card.', { d: 3.8 });

// ==== 2 · HOW IT WORKS
C('2a', time('Kahapon', 'Terms & Co., Transfer Room'), null, null, 'Text card.', { d: 2.4 });
F('2b', 'transfer', 'wide', null, null, 'Dalawang upuan, isang tangke. Malambot ang sa nagbabayad. Plastik ang sa iiyak.', { led: { ex: 'cry', pose: 'clasp', drip: cry }, vera: { ex: 'smile' }, lorna: { ex: 'soft', pose: 'lap' } }, { v: T38, d: 4.4, push: 1.16 });
F('2c', 'transfer', 'vera', 'VERA', '[bright, customer service voice] Good morning, ma’am! Three minutes lang po ’to. Pagbangon n’yo, wala na.', 'Nakangiti si Ms. Vera.', { vera: { ex: 'smile', look: -1 } }, { v: T38 });
F('2d', 'transfer', 'xcl', 'LEDESMA', '[crying, barely holding on] Nag-text pa siya sa ’kin. … ’Ma, pauwi na.’', 'Hawak niya ang litrato ng anak.', { led: { ex: 'cry', pose: 'heart', tremble: .5, drip: cry } }, { v: T38, pad: 1.4, prop: [['paolo', -2.05, .7]] });
F('2e', 'transfer', 'lorna', 'LORNA', '[gentle] Ma’am… ano po’ng pangalan niya?', 'Laging nagtatanong si Lorna.', { lorna: { ex: 'worried', pose: 'lap', look: -1 } }, { v: T38, pad: .7 });
F('2f', 'transfer', 'xcl', 'LEDESMA', '[breaking] Paolo. Twenty-two lang siya.', 'Unang beses niyang nasabi nang malakas.', { led: { ex: 'sob', pose: 'heart', tremble: .8, drip: cry } }, { v: T38, pad: 1.2, prop: [['paolo', -2.05, .7]] });
F('2g', 'transfer', 'vera', 'VERA', '[still smiling, a small warning] Number Seven, bawal pong magtanong. Mapupunta rin naman po sa ’yo.', 'Hindi nawala ang ngiti.', { vera: { ex: 'smile', look: 1.1, tilt: .06 } }, { v: T38 });
C('2h', terms2(false), 'LEDESMA', '[exhausted] Sige na. … Kunin n’yo na.', 'Mabilis na dumaan ang kontrata. May pinindot siya nang hindi binabasa.', { d: 3.6 });
C('2i', tank(1, 'MRS. LEDESMA', 'LORNA'), null, null, 'Umilaw ang tangke. Dumadaloy ang lungkot sa kabilang upuan.', { d: 4 });
F('2j', 'transfer', 'xlorna', 'LORNA', '[gasping, grief hits her all at once] Paolo… anak…', 'Tinamaan siya. Hindi niya anak, pero dama niya.', { lorna: { ex: [[-9, 'shock'], [1.1, 'sob']], pose: [[-9, 'lap'], [.8, 'heart']], look: 0, tremble: 1, lean: [[0, 0], [.6, .1]], drip: cry } }, { v: T39, at: .6, pad: 1 });
F('2k', 'transfer', 'cl', 'LEDESMA', '[sudden relief, almost cheerful] Oh. … Ang gaan. … Ma-traffic na kaya pa-Makati?', 'Nawala ang luha. Pati ang bigat ng mukha niya.', { led: { ex: [[-9, 'cry'], [.9, 'neutral'], [2, 'smile']], pose: [[-9, 'heart'], [1.6, 'clasp']], look: [[0, 0], [2.4, 1]] } }, { v: T39, pad: 1.2 });
F('2l', 'transfer', 'wide', null, null, 'Tumayo ang kliyente at umalis. Naiwan sa upuan ang litrato.', { vera: { ex: 'smile', look: -1 }, lorna: { ex: 'sob', pose: 'mouth', look: 0, tremble: .8, drip: cry } }, { v: T39, d: 3.4 });
F('2m', 'transfer', 'lorna', 'LORNA', '[crying, calling after her] Ma’am! Naiwan n’yo po… ’yung picture niya.', 'Umiiyak pa rin siya habang inaabot ito.', { lorna: { ex: 'cry', pose: 'offerL', look: -1, tremble: .4, drip: cry } }, { v: T39, pad: .8, prop: [['paolo', 1.57, .7]] });
F('2n', 'lobby', 'two', 'LEDESMA', '[pleasant, absent] Ah. … Sa ’yo na.', 'Hindi man lang tumigil sa paglakad ang nanay.', { led: { px: .75, ex: 'smile', look: -.4 }, lorna: { ex: 'cry', pose: 'offer', drip: cry } }, { pad: 1.6, prop: [['paolo', -.08, .98]] });
C('2o', pic('paolo', { tear: 1 }), null, null, 'Ang litrato ni Paolo. Pumatak dito ang luha ng taong hindi niya kilala.', { d: 3.4 });
F('2p', 'transfer', 'pair', 'VERA', '[proud, chirpy] Thirty-nine families na, Ate Lorna! Isa na lang, may bonus ka na.', 'May listahan si Ms. Vera.', { vera: { px: .95, ex: 'smile', look: 1 }, lorna: { ex: 'tired', pose: 'lap', look: -.6 } }, { v: T39 });
F('2q', 'transfer', 'xlorna', 'LORNA', '[drained, half joking] Ma’am… saan po ba napupunta ’to, pag puno na ako?', 'Biro lang dapat.', { lorna: { ex: [[-9, 'tired'], [2, 'soft']], pose: 'lap', look: -.8 } }, { v: T39, pad: .5 });
F('2r', 'transfer', 'vera', 'VERA', '[bright, too quick] Ay, wala pa pong napupuno! … Wala pa pong umaabot sa forty.', 'Kumurap siya nang isang beses, saka ngumiti ulit.', { vera: { ex: [[-9, 'smile'], [1.9, 'neutral'], [2.5, 'smile']], look: 1.1 } }, { v: T39, pad: 1.4 });

// ==== 3 · THE LOCKER ROOM
F('3a', 'locker', 'wide', null, null, 'Locker room ng mga tagaiyak. Puro itim ang sampayan. May paalala sa dingding.', { lorna: { ex: 'tired' }, boyet: { ex: 'happy', pose: 'open', el: -1, er: -1 } }, { d: 4, over: tagS('PAGKATAPOS NG LAMAY') });
F('3b', 'locker', 'boyet', 'BOYET', '[teasing, loud] Ate Lorna! Number one na naman sa board! Libre naman d’yan!', 'Si Boyet, Mourner Number 3.', { boyet: { ex: 'happy', pose: 'open', el: -1, er: -1 } }, { at: .3, pad: .7 });
F('3c', 'locker', 'lorna', 'LORNA', '[small laugh] Pancit canton lang ang kaya ko.', 'Natawa si Lorna. Namamaga pa ang mata.', { lorna: { ex: 'smile', pose: 'mouth' } }, { pad: .8 });
F('3d', 'locker', 'boyet', 'BOYET', '[complaining, comic] Buti ka pa. Ako kahapon, limang oras akong humagulgol. … Aso pala ’yung namatay.', 'Seryoso ang mukha niya.', { boyet: { ex: [[-9, 'worried'], [4.4, 'wacky']], pose: [[-9, 'open'], [4.2, 'heart']], el: -1, er: -1 } }, { pad: 1 });
F('3e', 'locker', 'two', 'LORNA', '[laughing, then sincere] E di mahal na mahal nila ’yung aso.', 'Nagtawanan sila.', { lorna: { ex: [[-9, 'happy'], [1.8, 'soft']], pose: 'mouth' }, boyet: { ex: 'happy', pose: 'heart' } }, { pad: .9 });
F('3f', 'locker', 'boyet', 'BOYET', '[curious, softer] Ate, ’di ka ba napapagod? Ang dami na n’yan sa loob mo.', 'Itinuro niya ang dibdib ni Lorna.', { boyet: { ex: 'worried', pose: 'offerL', el: -1 } }, { pad: .8 });
F('3g', 'locker', 'xlorna', 'LORNA', '[warm, proud] Isang taon na lang, ga-graduate na si Jia. ’Yun lang ang iniisip ko.', 'Lumiwanag ang mukha niya sa pangalang iyon.', { lorna: { ex: [[-9, 'tired'], [1.2, 'soft']], pose: 'heart', look: .4 } }, { pad: .8 });
F('3g2', 'locker', 'boyet', 'BOYET', '[offering, clumsy] O, eye drops. Pampaganda ng iyak. Sagot ko na.', 'Inabot niya ang maliit na bote mula sa salamin.', { boyet: { ex: 'smile', pose: 'offerL', el: -1 } }, { pad: .5, prop: [['bote', .02, 1.0]] });
F('3g3', 'locker', 'lorna', 'LORNA', '[chuckling] Sa ’yo na. Hindi pa ako nauubusan.', 'Babalikan ito ng kuwento.', { lorna: { ex: 'smile', pose: 'offer', er: -1 } }, { pad: 1 });
C('3h', text2([[0, 'Ma, uwi ka nang maaga', .4], [0, 'may sasabihin ako!!', 1], [1, 'Pauwi na, ’nak.', 2.1]]), null, null, 'Text ni Jia. Sumagot si Lorna.', { d: 3.8 });

// ==== 4 · HOME
F('4a', 'bahay', 'wide', null, null, 'Isang kuwarto, dalawang plato. Puno ng medalya at litrato ni Jia ang dingding.', { lorna: { ex: 'soft', pose: 'rest' }, jia: { ex: 'happy', pose: 'open', el: -1, er: -1 } }, { v: din, d: 4, push: 1.16 });
F('4b', 'bahay', 'jia', 'JIA', '[cheerful] Ma! Kain na! Nagluto ako. Huwag ka lang umasa.', 'Si Jia, labinsiyam na taon.', { jia: { ex: 'happy', pose: 'open', el: -1, er: -1 } }, { v: din, at: .3, pad: .7 });
F('4c', 'bahay', 'lorna', 'LORNA', '[sniffing, amused] Amoy sunog, a.', 'Umuusok pa ang kawali sa likod.', { lorna: { ex: 'gossip', pose: 'mouth' } }, { v: din, pad: .5 });
F('4d', 'bahay', 'xjia', 'JIA', '[mock offended] Caramelized ’yan, Ma!', 'Taas-noo siya.', { jia: { ex: 'smile', pose: 'heart', tilt: -.1 } }, { v: din, at: .3, pad: .8 });
F('4e', 'bahay', 'two', 'JIA', '[bursting with joy] Ma… candidate ako for cum laude!', 'Ito ang sasabihin niya.', { lorna: { ex: [[-9, 'soft'], [2.6, 'shock']], pose: [[-9, 'clasp'], [2.6, 'mouth']] }, jia: { ex: 'happy', pose: 'fists' } }, { v: din, pad: 1.2 });
F('4f', 'bahay', 'xlorna', 'LORNA', '[overwhelmed, laughing] Hala. … Ang talino ng anak ko! Kanino ka ba nagmana?', 'Gusto niyang umiyak sa tuwa. Walang lumabas.', { lorna: { ex: [[-9, 'shock'], [1, 'happy']], pose: [[-9, 'mouth'], [1.4, 'heart']] } }, { v: din, pad: .9 });
F('4g', 'bahay', 'lorna', 'LORNA', '[casually moving food] O, tinanggal ko na ’yung sibuyas mo.', 'Inililipat niya ang sibuyas mula sa plato ni Jia.', { lorna: { ex: 'soft', pose: 'offer', er: -1 } }, { v: din, pad: .8 });
F('4h', 'bahay', 'jia', 'JIA', '[confused] Ma… mahilig ako sa sibuyas.', 'Tumigil ang kutsara niya.', { jia: { ex: [[-9, 'smile'], [.6, 'worried']] } }, { v: din, pad: 1.1 });
F('4i', 'bahay', 'xlorna', 'LORNA', '[trying to brush it off] Ha? … Ay, oo nga. Pagod lang ako, Paolo.', 'Lumabas ito nang hindi niya namalayan.', { lorna: { ex: [[-9, 'worried'], [1.4, 'soft']], pose: 'ear', er: -1 } }, { v: din, pad: 1.7 });
F('4j', 'bahay', 'xjia', 'JIA', '[quiet, uneasy] Ma… sino si Paolo?', 'Nawala ang ngiti ni Jia.', { jia: { ex: 'worried', pose: 'heart' } }, { v: din, at: .7, pad: 1.8 });
F('4k', 'bahay', 'two', null, null, 'Madaling-araw. Umiiyak si Lorna nang mag-isa sa mesa, kaharap ang isang kahon ng sapatos.', { lorna: { ex: 'cry', pose: 'mouth', look: .4, tremble: .5, drip: cry } }, { v: { ...dark, box: 1 }, d: 4.4 });
F('4l', 'bahay', 'two', 'JIA', '[sleepy, soft] Ma… kanino ’yang iniiyakan mo?', 'Nagising si Jia.', { lorna: { ex: 'cry', pose: 'mouth', drip: cry }, jia: { ex: 'worried', pose: 'clasp', tilt: -.06 } }, { v: { ...dark, box: 1 }, pad: .9 });
F('4m', 'bahay', 'lorna', 'LORNA', '[wiping tears, trying to smile] Hindi ko kilala, ’nak. Pero bayad na ’yung tuition mo.', 'Pilit na ngiti.', { lorna: { ex: [[-9, 'cry'], [2, 'soft'], [3.7, 'cry']], drip: [[1, .3], [-1, 2.4]] } }, { v: { ...dark, box: 1 }, pad: 1 });
C('4n', shoebox({}), 'JIA', '[looking through the photos] Bakit mo tinatago ’tong mga ’to?', 'Isang kahon ng litrato. Lahat, iniwan ng mga kliyente.', { d: 4 });
F('4o', 'bahay', 'xlorna', 'LORNA', '[quiet, almost embarrassed] Walang kumukuha, e. … Kawawa naman.', 'Siya lang ang nakakatanda sa kanila.', { lorna: { ex: 'sad', pose: 'heart', look: .3 } }, { v: { ...dark, box: 1 }, pad: 1.3 });
F('4p', 'bahay', 'xjia', 'JIA', '[quiet, hurt] E, sino’ng iiyak para sa ’yo?', 'Hindi makasagot si Lorna.', { jia: { ex: [[-9, 'worried'], [1.6, 'sad']], pose: 'heart' } }, { v: { ...dark, box: 1 }, pad: 1.6 });
F('4q', 'bahay', 'two', 'LORNA', '[making a vow] Isa na lang, ’nak. Pang-forty. Tapos titigil na ’ko.', 'Hinawakan niya ang kamay ng anak.', { lorna: { ex: 'soft', pose: 'offer', er: -1 }, jia: { ex: 'worried', pose: 'offerL', el: -1 } }, { v: { ...dark, box: 1 }, pad: .8 });
F('4r', 'bahay', 'lorna', 'LORNA', '[tender, smiling] Sa graduation mo… sarili kong luha ’yung iiyak ko.', 'Ito ang pangako ng episode.', { lorna: { ex: 'soft', pose: 'heart', tilt: .06 } }, { v: { ...dark, box: 1 }, pad: 1 });
F('4s', 'bahay', 'xjia', 'JIA', '[teasing, eyes wet] Dapat ’yung pangit, ha. ’Yung may sipon.', 'Natawa silang dalawa.', { jia: { ex: [[-9, 'smile'], [1.6, 'laughcry']], pose: 'mouth' } }, { v: { ...dark, box: 1 }, pad: 1.4 });
F('4t', 'bahay', 'two', 'JIA', '[shy, handing her something] O. Panyo. Ako nagburda n’yan, kaya huwag kang tatawa.', 'Umaga. Papasok na si Jia. May inabot siyang panyo.', { lorna: { ex: 'soft', pose: 'offer', er: -1 }, jia: { ex: 'smile', pose: 'offerL', el: -1 } }, { v: { day: 1 }, pad: .6, prop: [['panyo', 0, .98]] });
C('4u', hanky(), 'JIA', '[explaining, warm] Hindi ’yan pang-trabaho, ha. Para lang ’yan sa sarili mong luha.', 'Puting panyo, baluktot ang burda: PARA KAY MAMA.', { d: 4.8 });
F('4v', 'bahay', 'xlorna', 'LORNA', '[touched, promising] Sige. … Itatabi ko muna.', 'Itinupi niya ito at inilagay sa bulsa sa dibdib.', { lorna: { ex: 'soft', pose: 'heart' } }, { v: { day: 1 }, pad: 1.1, prop: [['panyo', -.42, .97]] });
F('4w', 'bahay', 'xjia', 'JIA', '[rubbing her temple, brushing it off] Alis na ’ko, Ma. … Init, ’no? Kanina pa masakit ulo ko.', 'Hinawakan niya ang sentido. Ngumiti pa rin.', { jia: { ex: [[-9, 'smile'], [1.8, 'tired'], [4, 'smile']], pose: [[-9, 'rest'], [1.6, 'ear']], er: -1 } }, { v: { day: 1 }, pad: 1 });

// ==== 5 · NUMBER FORTY
C('5a', time('Ang ika-apatnapu', 'Isang linggo matapos'), null, null, 'Text card.', { d: 2.4 });
F('5b', 'locker', 'lorna', 'JIA', '[on the phone, light but weak] Ma, medyo masakit ulo ko. … Okay lang. Ingat ka.', 'Tumawag si Jia. Boses niya lang ang naririnig.', { lorna: { ex: 'worried', pose: 'ear', er: -1, look: .3 } }, { pad: .6 });
F('5c', 'locker', 'xlorna', 'LORNA', '[hurried, loving] Inom ka ng tubig, ’nak. Last na ’to. Uuwi ako agad.', 'Tumingin siya sa paalala sa dingding.', { lorna: { ex: [[-9, 'worried'], [1.2, 'soft']], pose: 'ear', er: -1 } }, { pad: .8 });
F('5d', 'locker', 'door', null, null, 'Isinara niya ang locker number 14. Nasa loob ang cellphone.', { lorna: { px: .2, ex: 'tired', pose: 'offer', look: 1 } }, { d: 3.2 });
F('5e', 'transfer', 'wide', null, null, 'Nasa malambot na upuan ang ika-apatnapu. Si Rey, mula sa Episode 1.', { rey: { ex: 'tired', pose: 'lap' }, vera: { ex: 'smile', look: -1 }, lorna: { ex: 'soft', pose: 'lap' } }, { v: T39, d: 3.8 });
F('5f', 'transfer', 'xcl', 'REY', '[hollow, exhausted] Gusto ko lang po… makatulog.', 'Hawak niya ang litrato ni Alma.', { rey: { ex: 'cry', pose: 'heart', drip: [[1, .8], [-1, 2.2]] } }, { v: T39, pad: 1, prop: [['alma', -2.05, .74]] });
F('5g', 'transfer', 'cv', 'VERA', '[friendly] Sir Rey, gusto n’yo po bang basahin ’yung terms this time?', 'Kilala na niya si Rey.', { vera: { ex: 'smile', look: -1 }, rey: { ex: 'tired', pose: 'lap', look: .6 } }, { v: T39, pad: .7 });
F('5h', 'transfer', 'xcl', 'REY', '[a long pause, giving up] … Hindi na.', 'Parehong sagot niya noong una.', { rey: { ex: [[-9, 'tired'], [1.4, 'closedSad']], pose: 'heart', look: 0 } }, { v: T39, at: 1, pad: 1.4, prop: [['alma', -2.05, .74]] });
F('5i', 'transfer', 'lorna', 'LORNA', '[recognizing the photo] Siya po ’yung… nasa clinic. Mag-isa siya.', 'Naalala niya ang babaeng inabutan niya ng tissue.', { lorna: { ex: [[-9, 'soft'], [.8, 'worried']], pose: 'lap', look: -1 } }, { v: T39, pad: .9 });
F('5j', 'transfer', 'xcl', 'REY', '[crushed] Opo. … Alma po ang pangalan niya.', 'Yumuko si Rey.', { rey: { ex: 'cry', pose: 'heart', look: 0, drip: cry } }, { v: T39, pad: 1.1, prop: [['alma', -2.05, .74]] });
C('5k', tank(1, 'REY', 'LORNA'), null, null, 'Umilaw ulit ang tangke.', { d: 3.4 });
F('5l', 'transfer', 'xlorna', 'LORNA', '[sobbing, words that are not hers] Sorry… sorry, love. Hindi ako nakinig…', 'Boses niya, pero kay Rey ang mga salita.', { lorna: { ex: 'sob', pose: 'heart', look: 0, tremble: 1, drip: cry } }, { pad: 1.1 });
F('5m', 'transfer', 'cl', 'REY', '[flat, empty, polite] … Salamat po.', 'Tuyo na ang mata ni Rey. Tiningnan niya ang litrato na parang resibo.', { rey: { ex: [[-9, 'cry'], [1, 'neutral']], pose: [[-9, 'heart'], [1.6, 'lap']], look: [[0, 0], [2, 1]] } }, { at: 1.1, pad: 1.3, prop: [['alma', -2.05, .62]] });
F('5n', 'burol', 'wide', null, null, 'Lamay ni Alma. Umiiyak si Lorna sa gitna. Sa likod, may babaeng nakatingin sa tablet.', { lorna: { ex: 'sob', pose: 'mouth', look: 0, tremble: .8, drip: cry }, rey: { ex: 'neutral', look: 0 } }, { d: 3.6, price: (t) => t / 4 });
F('5o', 'locker', 'door', null, null, 'Sa locker room, umiilaw ang number 14.', {}, { v: { ring: 1 }, d: 3 });
F('5o2', 'clinic', 'two', 'JIA', '[weak, still hopeful] Ma… sagot ka na, please.', 'Mag-isa si Jia sa pasilyo ng ospital, nakatapat ang cellphone sa tainga.', { jia: { px: -.3, ex: [[-9, 'tired'], [2.4, 'sad']], pose: 'ear', er: -1, look: .5, lean: .05 } }, { pad: 1.3, prop: [['phone', .04, 1.2]] });
F('5p', 'burol', 'xlorna', 'LORNA', '[wailing] Alma! Gumising ka… Alma!', 'Ibang pangalan ang isinisigaw niya.', { lorna: { ex: 'sob', pose: 'chest', look: 0, tremble: 1, drip: cry } }, { at: .3, pad: .7, price: (t) => t / 4 });
C('5q', calls(1, 7), null, null, 'Isa. Tatlo. Pitong tawag mula kay Jia.', { d: 3 });
F('5r', 'burol', 'two', 'VERA', '[clapping softly] Congratulations, Ate Lorna! Forty families!', 'Pumapalakpak si Ms. Vera.', { lorna: { ex: 'tired', look: .8 }, vera: { ex: 'happy', pose: 'heart' } }, { pad: .8 });

// ==== 6 · TWELVE
F('6a', 'locker', 'xlorna', null, null, 'Binuksan niya ang locker. Nakangiti pa siya. Tapos hindi na.', { lorna: { ex: [[-9, 'smile'], [1.5, 'shock']], pose: 'tablet', look: 0 } }, { v: { ring: 1 }, d: 3.4 });
C('6b', calls(12, 12, { still: 1 }), 'JIA', '[voice message, weak, trying to sound fine] Ma… nahihilo ako. Sunduin mo ’ko?', 'Labindalawang missed call. Isang voice message.', { d: 5 });
F('6c', 'locker', 'lorna', 'JIA', '[softly, letting her off] … Sige, okay lang. Alam kong nagtatrabaho ka.', 'Nakatayo lang si Lorna.', { lorna: { ex: 'shock', pose: 'ear', er: -1, look: 0, tremble: .5 } }, { pad: 1 });
F('6d', 'clinic', 'wide', null, null, 'Takbo sa pasilyo.', { lorna: { x: [[0, -.5], [2.2, .5]], ex: 'shock', pose: 'fists', lean: .12, tremble: 1 } }, { d: 2.8, push: 1.25 });
F('6e', 'clinic', 'lorna', 'LORNA', '[out of breath] Dok! ’Yung anak ko po. Jia po. Nasa’n siya?', 'Nakaitim pa siya. Akala ng lahat, galing sa lamay.', { lorna: { ex: 'worried', pose: 'heart', tremble: .8 } }, { at: .3, pad: .7 });
F('6f', 'clinic', 'dok', 'DOKTOR', '[slow, kind] Ma’am… biglaan po. … Ginawa po namin ang lahat.', 'Tinanggal niya ang salamin sa tingin niya, hindi sa mukha.', { dok: { ex: 'sad', pose: 'clasp' } }, { pad: 1.8 });
F('6g', 'clinic', 'xlorna', null, null, 'Walang nagbago sa mukha ni Lorna. Hinihintay niya ang luha.', { lorna: { ex: [[-9, 'shock'], [2.4, 'neutral']], look: 0, stare: 1, pose: [[-9, 'heart'], [2.6, 'mouth']] } }, { d: 5 });
F('6g2', 'clinic', 'two', 'DOKTOR', '[gently giving her a small bag] Gamit po niya. … Hawak niya po ’yung cellphone hanggang dulo.', 'Iniabot ng doktor ang bag ni Jia.', { lorna: { ex: 'neutral', pose: 'offer', stare: 1 }, dok: { ex: 'sad', pose: 'offerL', el: -1 } }, { pad: 1.2, prop: [['bag', -.3, .86]] });
C('6g3', text2([[0, 'Ma official na!!!', .4], [0, 'CUM LAUDE AKO', 1.2], [2, 'Hindi naipadala', 2.6]]), null, null, 'Ang huling text ni Jia. Hindi naipadala.', { d: 5 });
F('6h', 'clinic', 'xlorna', 'LORNA', '[lost, touching her dry cheek] Bakit… bakit walang lumalabas?', 'Tuyo ang pisngi niya.', { lorna: { ex: 'worried', pose: 'mouth', look: 0 } }, { at: .7, pad: 1.3 });
F('6i', 'clinic', 'two', 'LORNA', '[panicking, begging] Umiiyak po ako, Dok. Trabaho ko po ’yon. Bakit… bakit ngayon wala?', 'Hinawakan ng doktor ang balikat niya.', { lorna: { ex: 'worried', pose: 'beg', tremble: .9 }, dok: { ex: 'sad', pose: 'offerL', el: -1 } }, { pad: 2, fo: .6 });

// ==== 7 · WHICH ONE IS MINE
F('7a', 'bahay', 'alt', null, null, 'Lamay sa bahay. Litrato ni Jia, mga bulaklak, apat na kandila.', {}, { v: wk, d: 4.4, fi: .8, push: 1.18 });
F('7b', 'bahay', 'wide', null, null, 'Nakatayo si Lorna sa tabi ng litrato. Umiiyak ang mga kapitbahay. Siya, hindi.', { lorna: { px: -1.05, ex: 'neutral', look: .7, stare: 1 }, boyet: { px: 1.05, ex: 'cry', pose: 'mouth', drip: cry } }, { v: wk, d: 4 });
F('7c', 'bahay', [1.05, 1.38, [.41, .41], [900, 720]], 'BOYET', '[crying for real] Ate… ako na’ng iiyak. Libre na.', 'Unang beses niyang umiyak nang walang bayad.', { boyet: { px: 1.05, ex: 'cry', pose: 'heart', drip: cry } }, { v: wk, pad: .9 });
F('7c2', 'bahay', [1.05, 1.38, [.41, .41], [900, 720]], 'BOYET', '[helpless, taking out the bottle] Gusto mo ng… eye drops, Ate? Kahit para lang sa mga bisita.', 'Ang bote mula sa locker room. Hindi na ito nakakatawa.', { boyet: { px: 1.05, ex: 'cry', pose: 'offerL', el: -1, drip: cry } }, { v: wk, pad: 1, prop: [['bote', .52, 1.0]] });
F('7d', 'bahay', [-1.05, 1.31, [.41, .41], [1100, 880]], 'LORNA', '[firm, quiet] Huwag. … Akin ’yon.', 'Hindi siya tumingin.', { lorna: { px: -1.05, ex: 'sad', look: .9 } }, { v: wk, pad: 1.3 });
F('7e', 'bahay', [-1.05, 1.31, [.41, .41], [1100, 880]], 'LORNA', '[forcing herself to cry, failing] Anak ko… Paolo… hindi… Jia. Jia.', 'Mali ang pangalang lumabas.', { lorna: { px: -1.05, ex: [[-9, 'worried'], [2.4, 'shock'], [3.4, 'worried']], pose: 'chest', look: 0, tremble: .6 } }, { v: wk, pad: 1.3 });
C('7f', inside(), 'LORNA', '[helpless] Ang dami nila rito. Hindi ko alam… kung alin dito ang akin.', 'Sa loob niya: apatnapung patak, may kanya-kanyang pangalan. Malabo ang isa.', { d: 5.6 });
F('7g', 'bahay', 'two', null, null, 'Umalis na ang mga bisita. May kumatok. Si Ms. Vera, may dalang tablet.', { lorna: { px: -1.0, ex: 'neutral' }, vera: { px: .95, ex: 'smile' } }, { v: wk, d: 3.4 });
F('7h', 'bahay', [.95, 1.43, [.41, .41], [900, 720]], 'VERA', '[soft, rehearsed] Nakikiramay po ang buong Terms and Company. … May offer din po kami.', 'Kasabay ng pakikiramay ang tablet.', { vera: { px: .95, ex: 'smile' } }, { v: wk });
F('7i', 'bahay', [.95, 1.45, [.41, .41], [1120, 880]], 'VERA', '[almost admiring] ’Yung lungkot n’yo po kay Jia. ’Yun po ang pinakapuro na nasukat namin.', 'Kumikislap ang hikaw niya.', { vera: { px: .95, ex: 'smile', tilt: .05 } }, { v: wk, pad: .7 });
C('7j', meter(350, 5000000, { head: 'LUNGKOT NI LORNA', sub: 'Isang bayaran. Isang pirma.', quiet: 1 }), null, null, 'Mula ₱350 hanggang limang milyon.', { d: 3.8 });
F('7k', 'bahay', [-1.05, 1.31, [.41, .41], [1100, 880]], 'LORNA', '[empty] Para saan? … Bayad na ’yung tuition.', 'Nakatingin siya sa litrato.', { lorna: { px: -1.05, ex: 'tired', look: .7 } }, { v: wk, at: .9, pad: 2 });
F('7l', 'bahay', [.95, 1.45, [.41, .41], [1120, 880]], 'VERA', '[leaning in, gentle] Hindi n’yo pa po nararamdaman, ’di ba? Nasa ilalim lang ’yan. … Gusto n’yo pa po bang umabot sa inyo?', 'Ito ang totoong alok.', { vera: { px: .95, ex: [[-9, 'smile'], [4.6, 'soft']], lean: [[0, 0], [1.4, -.07]] } }, { v: wk, pad: 1.2 });
F('7m', 'bahay', 'alt', 'VERA', '[cheerful again] Hanggang bukas po. Take your time.', 'Iniwan niya ang tablet sa tabi ng kandila. Umiilaw ang I AGREE.', {}, { v: wk, pad: 1.4 });

// ==== 8 · REY COMES BACK
F('8a', 'bahay', [-1.05, 1.28, [.41, .41], [880, 700]], null, null, 'Hatinggabi. Nakabitin ang daliri ni Lorna sa tablet. May kumatok ulit.', { lorna: { px: -1.05, ex: [[-9, 'tired'], [2.4, 'worried']], pose: 'offer', look: [[0, .3], [2.4, 1.1]] } }, { v: wk, d: 4 });
F('8b', 'bahay', [.95, 1.42, [.41, .41], [900, 720]], 'REY', '[hesitant] Ate Lorna? … Ako po ’yung pang-forty.', 'Si Rey, hawak ang litrato ni Alma.', { rey: { px: .95, ex: 'worried', pose: 'heart' } }, { v: wk, pad: .9, prop: [['alma', .95, 1.0]] });
F('8c', 'bahay', [.95, 1.44, [.41, .41], [1120, 880]], 'REY', '[pleading] Ibalik n’yo po sa ’kin.', 'Tatlong salitang wala pang nagsabi sa kaniya.', { rey: { px: .95, ex: 'worried', pose: 'beg' } }, { v: wk, pad: 1.4 });
F('8d', 'bahay', [-1.05, 1.31, [.41, .41], [1100, 880]], 'LORNA', '[not understanding] Ang alin? … Hindi ka na nga nasasaktan.', 'Napatingin siya kay Rey.', { lorna: { px: -1.05, ex: 'worried', look: 1 } }, { v: wk, pad: .8 });
C('8e', pic('alma'), 'REY', '[searching, frightened] Asawa ko ’yan. Alam ko. Pero tinitingnan ko siya… parang litrato lang sa frame na bagong bili.', 'Ang litrato ni Alma. Walang nararamdaman ang may hawak.', { d: 6.6 });
F('8f', 'bahay', [.95, 1.44, [.41, .41], [1120, 880]], 'REY', '[voice shaking] May bilin siya sa ’kin. ’Kung masakit, pakinggan mo.’ … Hindi ko na po marinig.', 'Ito ang Recording 214, mula sa Episode 1.', { rey: { px: .95, ex: 'worried', pose: 'ear', er: -1, look: 0 } }, { v: wk, pad: 1.5 });
F('8g', 'bahay', [-1.05, 1.31, [.41, .41], [1100, 880]], null, null, 'May naalala si Lorna.', { lorna: { px: -1.05, ex: [[-9, 'worried'], [1.4, 'shock']], look: [[0, 1], [1.4, 0]] } }, { v: wk, d: 2.6 });
F('8h', 'lobby', 'two', null, null, 'FLASHBACK: "Sa ’yo na." Ang nanay na iniwan ang litrato ng anak.', { led: { px: .75, ex: 'smile', look: -.4 }, lorna: { ex: 'cry', pose: 'offer' } }, { d: 2.6, over: tagS('ANG INIWAN NIYA'), push: 1.2 });
C('8i', terms2(true), null, null, 'Hinanap ni Lorna sa tablet ang pahina 340.', { d: 4.2 });
C('8j', line340, null, null, 'ANG TWIST: ang linyang walang nagbasa.', { d: 5.4 });
F('8k', 'bahay', [-1.05, 1.31, [.41, .41], [1100, 880]], 'LORNA', '[realizing, horrified] Hindi lang pala lungkot… ’yung binibigay nila sa ’kin.', 'Napahawak siya sa dibdib.', { lorna: { px: -1.05, ex: 'shock', pose: 'heart', look: 0 } }, { v: wk, pad: 1.1 });
C('8l', shoebox({ t: 'WALANG KUMUHA', s: 'dahil wala nang nagmamahal' }), 'LORNA', '[whispering] Kaya pala… walang kumukuha.', 'Ang kahon ng mga litrato. Iba na ang ibig sabihin.', { d: 4.2 });
F('8m', 'bahay', 'wide', 'LORNA', '[standing up, deciding] Tara. … Ibabalik natin silang lahat.', 'Iniwan niyang nakasindi ang mga kandila.', { lorna: { px: -.95, ex: [[-9, 'sad'], [1, 'firm']], pose: 'fists' }, rey: { px: .95, ex: 'hopeful', pose: 'heart' } }, { v: wk, pad: 1.2 });
F('8n', 'bahay', [.95, 1.42, [.41, .41], [900, 720]], 'REY', '[worried for her] Paano po kayo? ’Pag naibalik n’yo na lahat… kayo naman po ang masasaktan.', 'Unang beses niyang nagtanong tungkol sa iba.', { rey: { px: .95, ex: 'worried', pose: 'clasp' } }, { v: wk, pad: .9, prop: [['alma', .95, .92]] });
F('8o', 'bahay', [-1.05, 1.31, [.41, .41], [1100, 880]], 'LORNA', '[looking at the photo, almost longing] ’Yun nga ang hinahanap ko.', 'Hinawakan niya ang gilid ng litrato ni Jia.', { lorna: { px: -1.05, ex: 'soft', pose: 'heart', look: .8 } }, { v: wk, pad: 1.8 });

// ==== 9 · GIVING IT BACK
F('9a', 'lobby', 'wide', null, null, 'Ang higanteng lobby. Dalawang tao at isang kahon ng sapatos.', { lorna: { ex: 'firm', pose: 'heart' }, rey: { ex: 'neutral' }, vera: { ex: 'smile' } }, { d: 3.6, prop: [['kahon', -.6, .92]] });
F('9a2', 'lobby', 'three', 'REY', '[quietly, to her] Ang daming nakatingin. … Hayaan n’yo sila.', 'Napahinto ang pila. Walang bumabalik dito, kahit kailan.', { rey: { ex: 'neutral' }, lorna: { ex: 'worried', pose: 'heart', look: -.6 } }, { pad: 1, prop: [['kahon', -.6, .92]] });
F('9b', 'lobby', 'vera', 'VERA', '[delighted] Ate Lorna! Pipirma na po kayo?', 'Handa na ang tablet.', { vera: { ex: 'smile' } }, { at: .3, pad: .6 });
F('9c', 'lobby', 'xlorna', 'LORNA', '[steady] Hindi. … Magbabalik.', 'Inilapag niya ang kahon.', { lorna: { ex: 'firm', pose: 'heart' } }, { pad: 1.1, prop: [['kahon', -.6, .9]] });
F('9d', 'lobby', 'xvera', 'VERA', '[the smile stays, the voice does not] Wala pa pong gumagawa n’yan.', 'Unang beses na nag-lag ang ngiti niya.', { vera: { ex: [[-9, 'smile'], [1, 'neutral'], [2.4, 'smile']] } }, { pad: .9, post: (t) => t > .9 && t < 1.1 ? .5 : 0 });
F('9e', 'lobby', 'lorna', 'LORNA', '[calm] May bawal ba?', 'Hindi siya umurong.', { lorna: { ex: 'firm', pose: 'clasp' } }, { pad: .6 });
F('9f', 'lobby', 'two', 'VERA', '[a beat] … Wala po. Pero masasaktan ulit silang lahat.', 'Totoo naman.', { lorna: { ex: 'sad' }, vera: { ex: 'neutral' } }, { at: 1, pad: .8 });
F('9g', 'lobby', 'xlorna', 'LORNA', '[gentle, sure] Oo. … Sa kanila ’yon, e.', 'Ito ang puso ng episode.', { lorna: { ex: 'soft', pose: 'heart' } }, { pad: 1.5 });
C('9h', tank(-1, 'REY', 'LORNA'), null, null, 'Pabalik ang daloy. Mainit na ang kulay.', { d: 3.6 });
F('9i', 'transfer', 'lorna', 'LORNA', '[telling him about his own wife] Hinihiwalay niya ’yung puti. Maalat ka raw magluto. … Mahal na mahal ka niya, Rey.', 'Isinasauli niya pati ang mga alaala.', { lorna: { ex: 'cry', pose: 'offerL', look: -1, drip: cry } }, { pad: 1 });
F('9j', 'transfer', 'xcl', 'REY', '[it hits him, crying and smiling at once] Alma… … Ayan. Ayan na siya.', 'Bumalik ang sakit. Bumalik din siya.', { rey: { ex: [[-9, 'neutral'], [.7, 'shock'], [1.6, 'laughcry']], pose: 'heart', look: 0, tremble: .7, drip: [[1, 1], [-1, 1.8], [1, 2.8], [-1, 3.6]] } }, { at: .8, pad: 1.7, prop: [['alma', -2.05, .74]] });
C('9k', count(39, 21, { back: 1 }), null, null, 'Isa-isa niyang isinauli.', { d: 3.4 });
F('9l', 'transfer', 'cv', null, null, 'Bumalik si Mrs. Ledesma. Naiinip, tumitingin sa relo.', { led: { ex: 'neutral', pose: 'clasp', look: 1 }, vera: { ex: 'neutral', look: -1 } }, { v: { fam: '21 / 40 FAMILIES' }, d: 2.8 });
F('9m', 'transfer', 'xcl', 'LEDESMA', '[remembering, collapsing] Paolo? … Paolo. … Diyos ko, ’yung anak ko.', 'Gumuho ang kalmadong mukha.', { led: { ex: [[-9, 'neutral'], [1.2, 'shock'], [2.6, 'sob']], pose: [[-9, 'clasp'], [2, 'heart']], look: 0, tremble: [[0, 0], [2, 1]], drip: [[1, 2.4], [-1, 3.2], [1, 4]] } }, { at: .8, pad: 1.1, v: { fam: '20 / 40 FAMILIES' } });
F('9n', 'transfer', 'xcl', 'LEDESMA', '[ashamed, sobbing] Iniwan ko ’yung picture niya. … Iniwan ko siya.', 'Naalala niya ang ginawa niya.', { led: { ex: 'sob', pose: 'mouth', look: 0, tremble: .9, drip: cry } }, { pad: .9, v: { fam: '20 / 40 FAMILIES' } });
F('9o', 'transfer', 'lorna', 'LORNA', '[handing over the photo] Hindi po. … Tinago ko po para sa inyo.', 'Inabot niya ang litrato mula sa kahon.', { lorna: { ex: 'soft', pose: 'offerL', look: -1, drip: [[1, 1.2]] } }, { pad: 1.5, v: { fam: '20 / 40 FAMILIES' }, prop: [['paolo', 1.57, .7]] });
F('9o2', 'transfer', 'cv', 'BOYET', '[barging in, sniffling] Ate! Isasauli ko rin ’yung akin! … Pati ’yung aso!', 'Dumating si Boyet, may dalang sariling kahon.', { boyet: { px: -1.5, pz: 4.4, ex: 'laughcry', pose: 'open', el: -1, er: -1, look: 1, drip: cry }, vera: { ex: 'shock', look: -1 } }, { at: .3, pad: .6, v: { fam: '20 / 40 FAMILIES' }, prop: [['kahon', -1.98, .98]] });
F('9o3', 'transfer', 'lorna', 'LORNA', '[laughing with wet eyes] Lalo na ’yung aso.', 'Sandaling gaan bago ang pinakamabigat.', { lorna: { ex: 'laughcry', pose: 'mouth', look: -1 } }, { pad: 1, v: { fam: '20 / 40 FAMILIES' } });
C('9o4', words([['Tumawag si Lorna sa tatlumpu’t siyam na pamilya.', .2, [.4, .4], [62, 40]], ['May mga hindi sumagot.', 1.6, [.5, .48], [62, 46]], ['Pero lahat sila, dumating.', 3, [.6, .56], [70, 50], '#ffd84a']]), null, null, 'Text card.', { d: 5.4 });
C('9p', count(19, 1, { back: 1, sub: 'Isa na lang ang natira.' }), null, null, 'Labinsiyam. Sampu. Apat. Isa.', { d: 4.6 });
F('9q', 'transfer', 'vera', 'VERA', '[lowering her voice] Ate… ’yung isang ’yan, hindi po galing sa client.', 'Isa na lang ang umiilaw sa screen.', { vera: { ex: 'neutral', look: 1.1 } }, { v: { fam: '1 / 40' }, pad: .8 });
F('9r', 'transfer', 'xlorna', 'LORNA', '[barely breathing] Alam ko.', 'Dahan-dahan niyang ipinikit ang mata.', { lorna: { ex: [[-9, 'sad'], [1.4, 'closedSad']], pose: 'heart', look: 0 } }, { v: { fam: '1 / 40' }, pad: 1.8 });
C('9s', inside({ fade: 1 }), null, null, 'Isa-isang naglaho ang ibang pangalan. Lumiwanag ang nag-iisang mapula.', { d: 5 });
F('9t', 'bahay', 'xjia', null, null, 'ALAALA: "Caramelized ’yan, Ma!"', { jia: { ex: 'happy', pose: 'heart', tilt: -.1 } }, { v: din, d: 2.4, fi: .3, over: tagS('SARILI NIYANG ALAALA') });
F('9u', 'bahay', 'two', null, null, 'ALAALA: ang balita tungkol sa cum laude.', { lorna: { ex: 'happy', pose: 'heart' }, jia: { ex: 'happy', pose: 'fists' } }, { v: din, d: 2.4 });
F('9v', 'bahay', 'xjia', 'JIA', '[from memory, teasing] Dapat ’yung pangit, ha. ’Yung may sipon.', 'ALAALA: ang bilin ni Jia.', { jia: { ex: 'laughcry', pose: 'mouth' } }, { v: { ...dark, box: 1 }, pad: .5 });
F('9w', 'transfer', 'xlorna', 'LORNA', '[the first real cry, ugly, unstoppable] Jia… Jia! … Anak ko!', 'Unang luhang sarili niya. Walang metro.', { lorna: { ex: [[-9, 'closedSad'], [.8, 'sob']], pose: [[-9, 'heart'], [1.6, 'chest']], look: 0, tremble: [[0, 0], [.8, 1.3]], lean: [[.8, 0], [2, .12]], drip: [[1, .8], [-1, 1.2], [1, 1.7], [-1, 2.2], [1, 2.8], [-1, 3.4], [1, 4], [-1, 4.6]] } }, { v: { fam: '1 / 40' }, at: .9, pad: 2 });
F('9x', 'transfer', 'xlorna', 'LORNA', '[laughing through sobs] ’Yan, ’nak… ’yung pangit. … ’Yung may sipon.', 'Tinupad niya ang pangako.', { lorna: { ex: 'laughcry', pose: 'mouth', look: 0, tremble: .9, drip: cry } }, { v: { fam: '1 / 40' }, pad: 2 });
C('9x2', hanky(1), null, null, 'Inilabas niya ang panyo ni Jia. Unang beses itong nabasa.', { d: 4 });
F('9y', 'transfer', 'vera', 'VERA', '[curious, for once not selling] Ano pong… pakiramdam?', 'Hinawakan ni Ms. Vera ang sarili niyang pisngi. Tuyo.', { vera: { ex: 'neutral', look: 1, pose: [[-9, 'clasp'], [2, 'mouth']] } }, { v: { fam: '1 / 40' }, at: 1, pad: 1.4 });
F('9z', 'transfer', 'xlorna', 'LORNA', '[through tears, almost proud] Masakit. … Pero akin.', 'Dalawang salita na hindi mabibili.', { lorna: { ex: [[-9, 'cry'], [1.6, 'soft']], pose: 'heart', look: -.8, drip: cry } }, { v: { fam: '1 / 40' }, pad: 2.2 });

// ==== 10 · NOT FOR SALE
F('10a', 'lobby', 'wide', null, null, 'Naglakad palabas si Lorna, umiiyak. Napatingin ang lahat ng nasa pila.', { lorna: { x: [[0, .3], [4, -.7]], ex: 'cry', look: -.6, drip: cry }, vera: { ex: 'smile' } }, { d: 4 });
C('10b', meter(5000000, 40000000, { head: 'LUNGKOT NI LORNA', sub: 'Tumataas habang umiiyak siya', quiet: 1 }), null, null, 'Umaakyat ang presyo sa malaking screen.', { d: 3.4 });
F('10c', 'lobby', 'vera', 'VERA', '[calling out, bright] Ate Lorna! Kahit magkano po!', 'Unang beses na siya ang humabol.', { vera: { ex: 'smile', pose: 'offerL', el: -1, tab: 0 } }, { at: .3, pad: .7 });
F('10d', 'lobby', 'xlorna', 'LORNA', '[turning back, crying, calm] Hindi po ito for sale.', 'Hindi niya pinunasan ang luha.', { lorna: { ex: 'cry', pose: 'heart', look: [[0, -1], [.6, 1]], drip: cry } }, { at: 1, pad: 2.2 });
F('10d2', 'lobby', 'wide', null, null, 'Lumabas siya. Sa pila, isang babae ang nagbaba ng ballpen at hindi na pumirma.', { led: { ex: 'worried', pose: 'heart', look: 1 }, vera: { ex: 'neutral' } }, { d: 4 });
F('10d3', 'locker', 'boyet', 'BOYET', '[quietly, to himself] Ako rin. Last day ko na ’to.', 'Isinabit niya ang itim na damit at kinuha ang cellphone niya.', { boyet: { px: .2, ex: 'soft', pose: 'offerL', el: -1 } }, { pad: 1.2, prop: [['phone', -.33, 1.0]] });
F('10d4', 'locker', 'door', 'VERA', '[off-screen, bright as ever] Number Eight? … Kayo na po ang susunod!', 'Sumara ang locker number 14. Tuloy ang negosyo.', {}, { pad: 1.6 });
C('10e', time('Araw ng graduation', ''), null, null, 'Text card.', { d: 2.4 });
C('10f', diploma, null, null, 'Diploma ni Jia, cum laude. May pumatak na luha.', { d: 3.8 });
F('10g', 'bahay', [0, 1.2, [.46, .46], [470, 380]], 'LORNA', '[smiling, crying freely] ’Nak… nandito na ’ko. … Sarili kong luha ’to.', 'Umaga. Nakatayo si Lorna sa tabi ng litrato at diploma. Maliwanag.', { lorna: { px: -1.0, ex: 'cry', pose: 'heart', look: .8, drip: cry } }, { v: { wake: 1, day: 1, dip: 1 }, pad: 2.2 });
F('10h', 'bahay', 'wide', 'LORNA', '[tasting, laughing and crying] Sunog pa rin. … Caramelized, ’nak.', 'Kumakain siya mag-isa ng niluto niya. May sibuyas ang plato ni Jia.', { lorna: { ex: 'laughcry', pose: 'mouth', look: .7, drip: cry } }, { v: { day: 1, pan: 1 }, pad: 2 });
F('10i', 'abroad', 'grace', 'VERA', '[bright, over the phone] Miss n’yo na po ba sila, Ma’am Grace? Good news. May yayakap po sa kanila.', 'Ibang bansa. Ang babaeng may tablet sa lamay: si Grace.', { grace: { ex: [[-9, 'cry'], [3.4, 'hopeful']], pose: 'tablet', tab: 1, look: 0 } }, { fi: .4, pad: .7 });
C('10j', ad3, null, null, 'MOM ON DUTY™.', { d: 3.4 });
C('10k', button({ hand: ['#d29a6c', '#9cc3d6'], press: V ? 3 : 3 }), null, null, 'Pumindot siya. Itim.', { d: 3.4, st: 2.6, fo: .15 });
C('10l', words([['Kung puwedeng ipasa ang sakit…', .2, [.4, .41], [78, 58]], ['pero kasama ang pagmamahal,', 1.2, [.5, .48], [78, 58], '#ffd84a'], ['papayag ka ba?', 2.2, [.6, .55], [78, 58], '#ffd84a']]), null, null, 'Tanong para sa comments.', { d: 5 });
C('10m', eptitle(3, 'MOM ON DUTY', 'Susunod na episode'), null, null, 'Pasilip sa susunod.', { d: 4 });
C('10n', words([['Kung kasama ang pagmamahal,', .2, [.4, .41], [78, 60]], ['ipapasa mo ba ang sakit?', .9, [.5, .48], [78, 60], '#ffd84a'], ['Buong episode: YouTube', 1.9, [.64, .57], [56, 50], '#ff9a4a']]), null, null, 'REELS LANG: tanong at paanyaya sa buong episode.', { d: 4.6 }); SHOTS[SHOTS.length - 1].Ronly = 1;

const RIDS = '1a 1b 1c 1d 1e 1i 1l 2d 2f 2h 2i 2j 2k 2m 2n 2p 4e 4i 4j 4m 4p 4q 4s 4u 5b 5c 5d 5f 5h 5k 5m 5o2 5p 5q 6a 6b 6c 6f 6h 6i 7e 7f 7h 7j 7k 8c 8e 8f 8j 8k 9c 9f 9g 9j 9m 9o 9p 9q 9r 9s 9w 9x2 9z 10b 10c 10d 10f 10g 10n'.split(' ');
for (const s of SHOTS) s.R = RIDS.includes(s.id) ? 1 : 0; for (const k of RIDS) if (!SHOTS.find(s => s.id === k)) throw 'no ' + k;
export const CUT = SHOTS.filter(s => V ? s.R : !s.Ronly); let acc = 0; for (const s of CUT) { s.t0 = acc; acc += s.d; } export const TOTAL = acc; export const BY = Object.fromEntries(SHOTS.map(s => [s.id, s]));
export function frame(g, id, i, fps = 60) { const s = BY[id], t = i / fps, T = (s.t0 || 0) + t; if (s.ln && VO[id]) { if (s.mouthAt !== s.at) { s.mouthAt = s.at; s.vo = [...Array(Math.round(s.at * 50)).fill(0), ...VO[id][1]]; } speak(id, s.vo); } else speak(null); for (const k in VAR) delete VAR[k]; Object.assign(VAR, s.v || {}); CAST.rey.ear = null; VAR.soft = 1; g.setTransform(1, 0, 0, 1, 0, 0); g.globalAlpha = 1; g.filter = 'none'; g.globalCompositeOperation = 'source-over';
  if (s.card) { MOVE.x = MOVE.y = null; MOVE.f = 1; s.card(g, t, s.d); } else drawScene(g, s, t, T, Math.round(T * fps)); if (s.over) s.over(g, t, s.d); if (s.post) glitch(g, T, s.post(t));
  const k = Math.max(s.fi ? 1 - ss(t, 0, s.fi) : 0, s.fo ? ss(t, s.d - s.fo, s.d) : 0); if (k > 0) { g.fillStyle = `rgba(3,5,8,${k})`; g.fillRect(0, 0, W, H); } }

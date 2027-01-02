// THE LAST TO KNOW · the film, shot by shot. First half: what Elias sees. After 7d every inside set carries real: 1.
import { drawScene, key, sin, ss, V, soft } from './moves.js';
import { W, H, rect, circ, ell, INK, MOVE, P, at, lingrad, ui, curve } from './stage.js';
import { CAST, figure } from './cast.js';
import { VAR, FRONT } from './locations.js';
import { feet, shoes, cheers, emptyChair, doorLight, shakers, swipe, feast, bag, headlight } from './inserts.js';
import { rift, arrive, swarm, punch, shieldUp, spirits, purge, eyesOn, reveal, foresee, left, littleOne, vanish, dash, faceOff, holdOn, charge, cord, whiteOut, aftermath, emptyArms, LENS } from './action.js';
import { FGD } from './props.js';
import { shot, A, glitch, LOOK, BF, HP } from './kit.js';
Object.assign(HP, { show: [[-30, -112], [24, -70]], reach: [[-25, -68], [52, -106]], reachL: [[-52, -106], [25, -68]], hips: [[-24, -76], [24, -76]], wave: [[-25, -68], [38, -138]] });
import { pov, cup, splash, title, clock, capsule, board, log, file, drive, vision, wrist, slippers, drawing, cape, eyes, lids } from './cards.js';
Object.assign(BF, { silid: [1080, .47], base: [1060, .46], pasilyo: [980, .47], opisina: [1080, .47], hardin: [1000, .47], kalye: [1000, .47] });
const cool = { bl: 3, rim: ['#a8dcff', -6, -4], sh: '14,26,56' }, warm = { bl: 2.4, rim: ['#ffd9a0', 5, -4], sh: '90,60,40' };
const Z = { silid: 4.3, base: 5.2, pasilyo: 4.7, opisina: 4.4, hardin: 5, kalye: 5 };
// a memory: colour drained, tinted (night blue or old-photo warm), pale edges
const MEM = (c) => (g) => { const w = g.canvas.width, h = g.canvas.height; g.save(); g.globalCompositeOperation = 'saturation'; g.globalAlpha = .5; g.fillStyle = '#808080'; g.fillRect(0, 0, w, h); g.globalAlpha = 1; g.globalCompositeOperation = 'multiply'; g.fillStyle = c; g.fillRect(0, 0, w, h); g.globalCompositeOperation = 'source-over'; const q = g.createRadialGradient(w / 2, h * .46, Math.min(w, h) * .42, w / 2, h / 2, Math.hypot(w, h) * .56); q.addColorStop(0, 'rgba(255,255,255,0)'); q.addColorStop(1, 'rgba(235,240,255,.5)'); g.fillStyle = q; g.fillRect(0, 0, w, h); g.restore(); };
const POS = { silid: { elias: [.4, 4.3], chayong: [-2.15, 4.3], mira: [-1.5, 4.25], tin: [-2.75, 4.5], dodong: [2.35, 4.4], paz: [-1.5, 4.2], reyes: [-1.55, 4.2] },
  base: { elias: [-1.5, 5.2], mira: [-.6, 5.2], dodong: [.3, 5.2], chayong: [1.2, 5.2], tin: [2.1, 5.2], paz: [-2.5, 5.0], reyes: [-2.6, 5.0], caloy: [-3.1, 5.2] },
  pasilyo: { elias: [-.35, 4.7], mira: [.25, 4.75], chayong: [.8, 4.7], tin: [-.95, 4.8], caloy: [.95, 5.6], dodong: [.45, 5.0], reyes: [.55, 4.9], paz: [1.1, 5.1] },
  opisina: { elias: [-.9, 4.4], reyes: [.85, 4.95], mira: [-1.6, 4.7] }, hardin: { elias: [-1.0, 5], dodong: [.75, 5.1], bea: [1.4, 5.15], obet: [2.1, 5.3], mira: [-1.7, 5.15], tin: [-2.35, 5.3], chayong: [-.35, 5.2], reyes: [.15, 5.5], paz: [2.75, 5.5] },
  kalye: { elias: [-.55, 5], bata: [.25, 4.9] } };
const WIDE = { silid: [-.1, 1.05, [.5, .5], [330, 300]], base: [.55, 1.05, [.5, .52], [215, 200]], pasilyo: [0, 1.15, [.5, .5], [300, 300]], opisina: [0, 1.1, [.47, .47], [360, 300]], hardin: [.1, 1.15, [.55, .55], [225, 220]], kalye: [0, 1.1, [.58, .56], [230, 230]] };
const sits = (set, w, o) => set === 'silid' ? w === 'elias' && !o.up : set === 'base' ? !['paz', 'reyes', 'caloy'].includes(w) && !(o.up || []).includes(w) : set === 'opisina' ? w === 'reyes' && !o.up : false;
const headY = (w, sit, bed) => .835 * CAST[w].h / 100 - (sit ? .153 * CAST[w].h / 100 : 0) + (bed ? .2 : 0);
const anim = (s, n) => { const p = s.split('>'); return p.length === 1 ? n ? +p[0] : p[0] : p.map((q, i) => { const [v, a] = q.split('@'); return [i ? +a : -9, n ? +v : v]; }); };
const wordsIn = (s) => s.replace(/\[[^\]]*\]/g, '').trim().split(/\s+/).filter(x => /[a-zñ]/i.test(x)).length, timing = (ln, at0) => ln ? wordsIn(ln) / 2.2 + ((ln.match(/…/g) || []).length * .35) : 0;
const blanket = (g, t) => at(g, .42, .62, 4.2, () => { g.beginPath(); g.moveTo(-88, 8); g.quadraticCurveTo(-84, -18, -30, -24); g.quadraticCurveTo(-4, -42, 34, -30); g.quadraticCurveTo(86, -26, 90, 8); g.closePath(); g.fillStyle = VAR.real ? '#9cc4b6' : '#4f6a88'; g.fill(); g.strokeStyle = INK; g.lineWidth = 2.6; g.stroke(); curve(g, [[-40, -24], [-2, -40], [44, -29]], '#f4f8f9', 6); });
const PROPS = { paz: ['cup', '2n 4o 9g'], chayong: ['photo', '2g 2h 5g 5G2 5G4 7x'], tin: ['card', '5h'], reyes: ['folder', '4p 6P3'], dodong: ['plate', '7e 7f'], obet: ['bread', '7e 7g'], mira: ['bag', '9m 9n 9N1'], caloy: ['torch', '6c 6e 6f'], elias: ['bag', '10a 10c 10d 10e 10g 10i 10j 10k'] }, PROP = (id, n) => id === '6q' && n === 'reyes' ? 'key' : n === 'paz' && id.startsWith('6A') ? 'torch' : PROPS[n] && PROPS[n][1].split(' ').includes(id) ? PROPS[n][0] : null;
export const SHOTS = []; let MODE = {};
const drops = { cry: [[1, .7], [-1, 1.6], [1, 2.7], [-1, 3.8]], sob: [[-1, .3], [1, .9], [-1, 1.7], [1, 2.5], [-1, 3.3]], laughcry: [[1, .8], [-1, 1.9], [1, 3]] };
const F = (id, set, cam, whoS, sp, ln, act_, o = {}) => { const who = whoS.split('|').filter(Boolean).map(q => { const [n, ex, pose, look, tilt] = q.split(':'); return { n, ex: anim(ex || 'neutral'), pose: pose ? anim(pose) : null, look: look ? anim(look, 1) : null, tilt: tilt ? +tilt : 0 }; }); const z = Z[set], v = { ...MODE, ...(o.v || {}) }, pos = (n) => (o.pos && o.pos[n]) || POS[set][n] || [0, z];
  let C; if (cam === 'wide') { C = WIDE[set]; if (V && who.length > 1) { const X = who.map(w => pos(w.n)[0]), a = Math.min(...X), b = Math.max(...X); C = [(a + b) / 2, C[1], C[2], [C[3][0], Math.min(C[3][1], 930 / (b - a + 1))]]; } } else { const x2 = cam.startsWith('@@'), N = cam.replace(/@/g, '').split('+'), xs = N.map(n => pos(n)[0]), hs = N.map(n => headY(n, sits(set, n, o), set === 'silid' && n === 'elias')), a = Math.min(...xs), b = Math.max(...xs), hh = (Math.max(...hs) + Math.min(...hs)) / 2; C = N.length === 1 ? [xs[0], hh - .05, [.43, .4], x2 ? [1180, 950] : [860, 740]] : [(a + b) / 2, hh - .16, [.44, .42], [Math.min(600, 1500 / (b - a + 1.2)), Math.min(480, 960 / (b - a + .6))]]; }
  const [x, h, q, s] = C, at0 = o.at ?? .4, len = timing(ln), d = o.d ?? (ln ? +(at0 + len + (o.pad != null ? o.pad + .15 : 1)).toFixed(1) : 3.2), tk = sp && who.find(w => w.n === sp.toLowerCase()) ? [at0, at0 + len] : null, lookk = v.real || ['hardin', 'kalye'].includes(set) ? warm : cool;
  SHOTS.push({ id, sp: sp || null, ln: ln || null, at: at0, len, act_, clue: o.clue, cam_: cam, v, over: o.over, post: o.post, fi: o.fi, fo: o.fo, st: o.st, moto: o.moto, ...(cam === 'wide' ? { fg: FGD(set, v.real, SHOTS.length) } : {}), ...(o.mem ? { fg: MEM(o.mem) } : {}), ...shot(set, z, { x, h, q, s, push: o.push ?? 1.1 }, { d, ...lookk, ...(v.alarm ? { rim: ['#ff8a7a', -6, -4], sh: '60,10,26' } : {}), act: (t) => (g) => { for (const w of who) { const [px, pz] = pos(w.n), sit = sits(set, w.n, o), bed = set === 'silid' && w.n === 'elias' && sit; if (bed) { g.save(); g.beginPath(); g.rect(0, 0, W, P(0, .66, 4.3)[1]); g.clip(); } const lastEx = Array.isArray(w.ex) ? w.ex : [[-9, w.ex]], dr = lastEx.flatMap(([a, e]) => (drops[e] || []).map(([s1, b]) => [s1, b + Math.max(0, a)]));
        A(g, w.n, px, pz, t, { pose: w.pose || (set === 'silid' && bed ? 'lap' : 'rest'), ex: w.ex, look: w.look ?? (cam === 'wide' || !cam.includes('+') ? 0 : px < x ? .8 : -.8), tilt: w.tilt, drip: dr, talk: tk && sp.toLowerCase() === w.n ? tk : null, ...(sit ? { legs: 'sit' } : {}), ...(bed ? { fig: { y: .2 } } : {}), ...(PROP(id, w.n) ? { rig: { prop: PROP(id, w.n) } } : {}), ...(o.more?.[w.n] || {}) }); if (bed) { g.restore(); blanket(g, t); } } if (FRONT[set]) FRONT[set](g); } }) }); };
const C = (id, card, sp, ln, act_, o = {}) => { const at0 = o.at ?? .4, len = timing(ln); SHOTS.push({ id, sp: sp || null, ln: ln || null, at: at0, len, act_, clue: o.clue, cam_: 'insert', d: o.d ?? +(at0 + len + (o.pad != null ? o.pad + .15 : 1)).toFixed(1), card, tk: (t) => t > at0 && t < at0 + len ? .5 + .5 * sin(t * 21) : null, over: o.over, post: o.post, fi: o.fi, fo: o.fo, st: o.st }); };
export const SEQ = { 1: 'GISING NA SIYA', 2: 'ANG TEAM', 3: 'ANG ERASER', 4: 'SINO ANG MAY ALAM?', 5: 'ANG PLANO', 6: 'ANG PAGTAKAS', 7: 'ANG HULING PINTO', 8: '6:06', 9: 'GISING NA SIYA', 10: 'TUMINGIN LANG AKO' };
const V4 = [['mira', 'worried'], ['tin', 'worried'], ['dodong', 'worried'], ['chayong', 'soft']], H4 = (a = 'worried', b = a, c = a, e = 'soft') => [['chayong', e], ['mira', a], ['tin', b], ['dodong', c]];
const cryH = { more: {} };

// ==== 1 · POV, he wakes up and already has it
C('1a', pov({ heads: H4(), open: [[0, 0], [1.1, 0], [1.5, .35], [1.9, 0], [2.7, 0], [3.2, .6], [3.6, .1], [4.2, .8], [4.4, .2], [4.8, 1]], blur: [[0, 34], [3, 26], [5.4, 7]] }), null, null, 'POV ni Elias. Itim. Dilat. Malabong ilaw. Pikit. Dilat ulit: apat na mukhang nakayuko sa kaniya.', { d: 5.6, st: 5 });
C('1b', pov({ heads: H4('soft'), sp: 'mira', open: [[0, 1], [1.5, 1], [1.62, 0], [1.8, 1]], blur: [[0, 7], [1.6, 2]] }), 'MIRA', '[whispering, relieved] Gising na siya.', 'Luminaw ang mukha ni Mira.', { pad: .4 });
C('1c', pov({ heads: H4('worried'), sp: 'dodong', blur: [[0, 2], [1, 0]] }), 'DODONG', "[gentle, deep voice] Boss? Okay ka lang? … Kilala mo pa ba kami?", 'Lumapit si Dodong. Masyado siyang nag-aalala para sa simpleng paggising.', { clue: 'Bakit "pa"?' });
F('1d', 'silid', '@@elias', 'elias:tired>stunned@.9:lap:0>-1@1', 'ELIAS', "[hoarse, just waking up] …'Yung baso.", 'Hindi niya sila sinagot. May tinitingnan siya.', { fi: .3 });
F('1e', 'silid', 'tin+mira', 'tin:worried:rest:.6|mira:worried:clasp:.8', 'TIN', '[confused, half a beat too quick] Ha? Anong baso?', 'Nagkatinginan sina Tin at Mira.', { at: .2, pad: .5, clue: 'Mas mabilis ang sagot ni Tin kaysa sa dapat' });
F('1f', 'silid', '@@elias', 'elias:stunned:lap:-1', 'ELIAS', '[quiet, certain] Mahuhulog.', 'Hindi siya kumukurap.', { pad: .6 });
C('1g', cup({ wobble: 1, fall: 3, elbow: 1 }), null, null, 'Close-up: orange na baso sa gilid ng mesa. Tatlong segundong katahimikan. May malabong braso sa gilid. Nahulog.', { d: 3.5, st: 2.7, clue: 'Ang braso ni Dodong, malabo sa gilid ng frame' });
C('1h', splash, null, null, 'Tumalsik ang tubig. Tumalbog ang baso. Hindi ito nabasag.', { d: 1.8, st: .6, clue: 'Tumalbog, hindi nabasag' });
F('1i', 'silid', 'wide', 'chayong:stunned:clasp:.5|tin:stunned:rest:.4|mira:stunned:mouth:.6|elias:neutral:lap:0|dodong:stunned:rest:-.6', null, null, 'Walang nagsalita. Lahat sila, nakatingin kay Elias.', { d: 2.6 });
F('1j', 'silid', '@chayong', 'chayong:stunned>smile@.5:heart:.8:.08', 'CHAYONG', '[proud, warm, a small laugh] Ayan. … Bumalik na ang powers niya.', 'Ngumiti si Lola Chayong. Parang tapos na ang kaba.', { pad: .8 });
F('1k', 'silid', '@@elias', 'elias:neutral>firm@1:lap:0', 'ELIAS', '[inner voice, calm] Ako si Elias. Nakikita ko ang mangyayari… bago pa ito mangyari.', 'Inalis niya ang kumot.', { over: null, pad: .4 });
C('1l', title, null, null, 'TITLE: THE LAST TO KNOW.', { d: 4, st: 2.2 });

// ==== 2 · meet the team: quick, funny, each power "proven"
F('2a', 'base', 'wide', 'mira:neutral|dodong:happy|chayong:smile:clasp|tin:smile', 'ELIAS', '[inner voice] Ito ang base. Walang nakakaalam na nandito kami.', 'Malamig na asul. Radar. Mission Board. Anim ang upuan sa mesa.', { push: 1.2, clue: 'Anim na upuan, lima sila' });
F('2b', 'base', '@elias', 'elias:neutral>shock@1.5:rest:.2>1.2@1.4', 'ELIAS', '[startled] Ay! … Mira! Kanina ka pa diyan?', 'Lumingon si Elias. Katabi na pala niya si Mira.', { at: 1.3, pad: .4 });
F('2c', 'base', 'elias+mira', 'elias:worried:chest:.9|mira:neutral:rest:-.4', 'MIRA', '[flat, dry] Kanina pa, boss. Nag-good morning pa nga ako.', 'Deadpan. Nakasuot ang hood niya.', { at: .2 });
F('2d', 'base', '@mira', 'mira:neutral>soft@1.4:clasp:-.6', 'ELIAS', '[inner voice] Si Mira. Invisible. Ako lang ang nakakakita sa kaniya.', 'Tumingin si Mira kay Elias. May maliit na ngiti.', { clue: 'Ngumiti siya sa "ako lang"' });
F('2e', 'base', 'dodong+chayong', 'dodong:shock>firm@.8:fists:0|chayong:worried:mouth:-.9', 'DODONG', "[teeth clenched, then cheerful] Okay lang ako! Okay lang.", 'BLAG. Tumama ang tuhod ni Dodong sa mesa. Pumikit si Lola para sa kaniya.', { up: ['dodong'], at: .7 });
F('2f', 'base', '@dodong', 'dodong:firm>smile@1:hips:0', 'ELIAS', "[inner voice, impressed] Si Dodong. Hindi nasasaktan. Kahit kailan, hindi ko pa siya narinig na umaray.", 'Nakangiti si Dodong. Namumula ang mata niya.', { up: ['dodong'], clue: '"Okay lang ako" ang lagi niyang sagot' });
F('2g', 'base', '@chayong', 'chayong:smile>gossip@1.8:show:.2', 'CHAYONG', "[chatting to a photo, casual] Oo nga, Ambo. Sinabi ko na sa kanila. … Magdala raw kayo ng payong.", 'Kinakausap ni Lola ang isang maliit na litrato.', { more: { chayong: { tab: 0 } } });
F('2h', 'base', 'elias+chayong', 'elias:soft:rest:.8|chayong:smile:heart:-.5', 'ELIAS', '[inner voice] Si Lola Chayong. Nakakausap ang patay. Asawa niya ang informant namin.', 'Tumango si Elias, seryoso. "Copy, Mang Ambo."');
F('2i', 'base', '@tin', 'tin:smile:ear:-.9', 'ELIAS', '[inner voice] At si Tin. Nababasa niya ang isip ko.', 'Malaking headphones. Nakapikit siya, parang nakikinig sa malayo.', { pad: .3 });
F('2j', 'base', 'elias+tin', 'elias:firm:rest:.9|tin:smile:clasp:-.9', 'ELIAS', '[serious leader voice] Team, may—', 'Tumayo si Elias.', { up: ['elias'], at: .3, pad: .05 });
F('2k', 'base', '@tin', 'tin:gossip:hips:-1', 'TIN', "[finishing the sentence, bored] —may mission tayo. Walang uuwi hangga't hindi tapos.", 'Sabay pa ang bibig ni Mira sa likod.', { at: .05, pad: .4, clue: 'Kabisado ni Tin, pati ang susunod na linya' });
F('2l', 'base', '@elias', 'elias:stunned>happy@.8:open:.9', 'ELIAS', '[amazed, delighted] Grabe. Nababasa mo na naman ako!', 'Bilib na bilib siya.', { up: ['elias'], at: .5 });
F('2m', 'base', 'mira+tin', 'mira:soft:mouth:.9|dodong:smile:rest:.6|chayong:gossip:clasp:.6|tin:happy:open:-.6', 'TIN', "[shrugging, playful] Ang galing ko, 'no?", 'Nagpigil ng tawa ang tatlo.', { at: .3, clue: 'Sila ang magkakaintindihan, hindi si Elias' });
F('2n', 'base', 'paz+elias', 'paz:smile:tablet:.8|elias:neutral:rest:-.8', 'PAZ', "[bright, playing along] Boss Elias! Energy capsule.", 'Dumating si Paz, ang handler nila. May tray ng maliliit na papel na baso.', { at: .3 });
C('2o', capsule(), 'ELIAS', '[inner voice] Para hindi maubos ang powers namin. Alas-otso ng umaga. Alas-otso ng gabi.', 'Kumikinang ang capsule sa papel na baso.', { clue: 'Papel na baso, eksaktong oras' });
F('2p', 'base', 'mira+tin', 'mira:closed:mouth|dodong:happy:mouth|chayong:closed:mouth|tin:wacky:mouth', 'DODONG', '[toasting] Cheers!', 'Sabay-sabay silang uminom, parang shot.', { at: .4, pad: .8 });
C('2p2', cheers, null, null, 'Close-up mula sa itaas: limang papel na baso, nagbanggaan.', { d: 1.6, st: .7 });
F('2q', 'base', '@dodong', 'dodong:happy>stunned@1.4:open:.9', 'ELIAS', "[sharp, off camera] Huwag diyan.", 'Uupo sana si Dodong sa ikaanim na upuan.', { up: ['dodong'], pos: { dodong: [2.75, 5.2] }, at: 1.1, pad: .6 });
C('2r', cape(0), null, null, 'Sa tapat ng ikaanim na upuan: nakatuping pulang tela. May pangalang nakatahi.', { d: 2.6, clue: 'May pangalan, natatakpan ng anino' });
F('2s', 'base', '@@elias', 'elias:firm>sad@1.6:rest:.9>0@2', 'ELIAS', "[low, not explaining] Walang uupo riyan.", 'Kahit siya, hindi niya alam kung bakit.', { up: ['elias'], at: .5, pad: 1 });
F('2t', 'base', 'mira+tin', 'mira:sad:clasp:.6|dodong:sad:rest:.4|chayong:closedSad:heart|tin:sad:rest:-.4', null, null, 'Tumahimik ang lahat. Sila, parang alam nila.', { d: 2.8, up: ['dodong'], clue: 'Alam nila kung kanino ang upuan' });
// quiet scene 1: Mira. "Nakatingin kasi ako" is the seed of the last scene
F('2A1', 'base', 'elias+mira', 'elias:soft:lap:.8|mira:sad:clasp:0', null, null, 'Gabi. Dalawa na lang sila sa mesa. Sina Dodong, nakatulog na.', { v: { night: 1 }, d: 3 });
F('2A2', 'base', '@mira', 'mira:sad:clasp:0>-.6@2', 'MIRA', "[quiet, testing him] Boss. Paano mo ako nakikita? … 'Yung iba, hindi naman.", 'Hindi siya tumitingin kapag nagtatanong.', { v: { night: 1 } });
F('2A3', 'base', '@elias', 'elias:neutral>soft@1.4:lap:.8', 'ELIAS', "[like it is obvious] Ewan ko. Nakatingin kasi ako.", 'Para sa kaniya, simple lang ang sagot.', { v: { night: 1 }, pad: 1, clue: 'Babalik ang linyang ito sa huling eksena' });
F('2A4', 'base', '@@mira', 'mira:sad>cry@1.4:mouth:-.6', null, null, 'Walang nakapagsabi sa kaniya nito, kahit kailan.', { v: { night: 1 }, d: 2.8 });
F('2A5', 'base', '@mira', 'mira:cry>soft@.8:rest:-.6', 'MIRA', "[clearing her throat, pretending] Copy, boss.", 'Itinaas niya ang hood niya para hindi mahalata.', { v: { night: 1 } });

// ==== 3 · the Eraser
F('3a', 'base', 'elias+dodong', 'elias:worried:chest:.9|mira:neutral:rest:-.5|dodong:neutral:rest:-.7', 'ELIAS', '[counting heads, slowly alarmed] Teka. … Nasaan si Obet?', 'Nagbilang siya. Kulang.', { up: ['elias'] });
C('3a2', emptyChair, null, null, 'Bakanteng upuan ni Obet. Naiwan ang apron niyang may harina, at isang supot ng tinapay.', { d: 2.4, clue: 'May harina: panadero siya, hindi sundalo' });
C('3b', board({ out: 1, now: .8 }), null, null, 'Mission Board. Dahan-dahang nagkaroon ng guhit ang pangalan ni OBET.', { d: 2.8, st: 2 });
F('3c', 'base', 'mira+dodong', 'mira:worried:clasp:.7>-.8@1|dodong:worried:rest:-.8', 'MIRA', "[careful, choosing words] Boss… kagabi. Umalis na siya.", 'Nagtinginan muna sila bago sumagot si Mira.');
F('3d', 'base', '@@elias', 'elias:firm>angry@1.4:fists', 'ELIAS', "[grave] Hindi siya umalis. … Kinuha siya. Ng Eraser.", 'Nagbago ang ilaw sa mukha niya.', { up: ['elias'] });
F('3e', 'pasilyo', 'wide', '', 'ELIAS', "[inner voice, storytelling] Nakaputi siya. Laging may hawak na listahan.", 'Mahabang pasilyo. Sa dulo, may aninong nakatayo.', { v: { erase: 1, night: 1 }, push: 1.35 });
F('3f', 'pasilyo', 'wide', '', 'ELIAS', "[inner voice, colder] Kapag tinawag niya ang pangalan mo… lalabas ka sa pintong 'yon. At hindi ka na babalik.", 'Bumukas ang dulong pinto. Nilamon ng puting ilaw ang anino.', { v: { erase: 1, open: 1, night: 1 }, push: 1.6, pad: 1 });
F('3g', 'base', 'chayong+tin', 'chayong:worried:heart:.6|tin:worried:ear:-.6', 'CHAYONG', "[soft, almost happy, then catching herself] Baka naman… mabuti ang pinuntahan niya, anak.", 'Muntik nang ngumiti si Lola.', { clue: 'Hindi siya natatakot sa Eraser' });
F('3h', 'base', '@elias', 'elias:angry:point:.9', 'ELIAS', "[frustrated] 'La, walang bumabalik! Paano naging mabuti 'yon?", 'Tumaas ang boses niya.', { up: ['elias'], at: .2, pad: .4 });
F('3i', 'base', '@@elias', 'elias:angry>shock@.7:fists>ear@.7', null, null, 'Biglang tumigil si Elias. Humawak sa ulo.', { d: 1.9, up: ['elias'], post: (t) => t > .7 ? .9 : 0 });
C('3j', vision, null, null, 'VISION. Pulang tela. Ulan. Dalawang ilaw. Kamay ng bata na inaabot niya. 6:06.', { d: 3.4, st: 1.45, post: (t) => .25 });
F('3k', 'base', '@@elias', 'elias:stunned>worried@1.2:chest:0', 'ELIAS', "[breathless] May batang masasaktan. … Six-oh-six. Hindi ko alam kung anong araw.", 'Pawis. Nanginginig ang kamay.', { up: ['elias'], more: { elias: { tremble: .5 } } });
F('3l', 'base', 'mira+tin', 'mira:cry:mouth|dodong:sad:clasp|chayong:closedSad:heart|tin:sad:clasp', null, null, 'Yumuko silang lahat. Hindi sila nagulat. Nasaktan sila.', { d: 2.8, clue: 'Hindi sila nagtanong kung sino ang bata' });
F('3m', 'base', '@elias', 'elias:worried>firm@1.6:fists', 'ELIAS', "[determined] Kailangan kong makalabas dito. Bago mahuli ang lahat.", 'May misyon na siya.', { up: ['elias'] });
C('3n', clock(), null, null, 'Ang orasan sa base. 6:06. Kumikibot ang kamay, pero hindi umaandar.', { d: 2.6, clue: 'Hindi umaandar' });
// quiet scene 2: Tin and the lights. Tin gives the counting back to him in 8
F('3A1', 'pasilyo', '@@tin', 'tin:shock:ear:0', null, null, 'Hatinggabi. Nakaupo si Tin sa pasilyo. Mahigpit ang kapit sa headphones.', { v: { night: 1 }, d: 2.8, post: (t) => .25 });
F('3A2', 'pasilyo', 'tin+elias', 'tin:cry:ear:0|elias:worried:rest:-.9', 'TIN', "[panicking, breathing fast] Kuya, ang ingay. Ang daming nag-uusap. Hindi ko mapatay.", 'Tahimik ang buong pasilyo.', { v: { night: 1 }, clue: 'Walang ibang tunog sa pasilyo' });
F('3A3', 'pasilyo', '@elias', 'elias:soft:heart:-.8', 'ELIAS', "[slow, steady] Ganito. Ilan ang ilaw sa kisame? Bilangin natin. Sabay.", 'Umupo siya sa tabi ni Tin.', { v: { night: 1 } });
F('3A4', 'pasilyo', 'tin+elias', 'tin:cry>worried@2:clasp:.4|elias:soft:clasp:-.6', 'TIN', "[shaky, slowing down] Isa. … Dalawa. … Tatlo.", 'Bumagal ang hininga ni Tin.', { v: { night: 1 }, push: 1.2 });
F('3A5', 'pasilyo', '@tin', 'tin:tired>soft@1:rest:.8', 'TIN', "[exhausted, grateful] Apat. … Humina na sila, Kuya.", 'Sumandal siya kay Elias.', { v: { night: 1 }, pad: 1 });
F('3A6', 'pasilyo', '@@elias', 'elias:soft>worried@1.6:clasp:-.6', 'ELIAS', "[inner voice] Lahat ng powers, may kapalit. Kaya kailangan namin ang isa't isa.", 'Binantayan niya si Tin hanggang umaga.', { v: { night: 1 } });

// ==== 4 · who knows? (mystery) 
F('4a', 'pasilyo', '@elias', 'elias:tired:rest:.6', 'ELIAS', '[inner voice] Gabi. Hindi ako makatulog. May mga boses sa dulo ng pasilyo.', 'Naglalakad siya nang nakatsinelas. Madilim.', { v: { night: 1 }, clue: 'Tsinelas din ang suot ng lahat' });
C('4a2', feet(1), null, null, 'Close-up: mga paa sa malamig na tiles. Mahinang yabag ng tsinelas.', { d: 1.9 });
F('4b', 'pasilyo', 'wide', 'elias:worried:chest:.7', 'PAZ', "[muffled, behind a door] Doc, naaawa na po ako. Hanggang kailan natin 'to gagawin?", 'Sumandal siya sa pinto. May ilaw sa ilalim.', { v: { night: 1 }, push: 1.3 });
C('4b2', doorLight, null, null, 'Close-up: ang ilaw sa ilalim ng pinto. Dalawang anino ng paa sa loob.', { d: 2 });
F('4c', 'pasilyo', '@@elias', 'elias:worried>stunned@1.4:ear:1', 'REYES', "[muffled, low male voice] Hanggang siya na mismo ang magtanong.", 'Hindi humihinga si Elias.', { v: { night: 1 }, at: .3 });
F('4d', 'pasilyo', '@@elias', 'elias:stunned:ear:1', 'PAZ', "[muffled, sad] Alam na po ng lahat, Doc. … Siya na lang ang hindi.", 'TITLE DROP. Dahan-dahang bumaba ang kamay niya.', { v: { night: 1 }, pad: 1.6, push: 1.25 });
F('4e', 'silid', 'wide', 'elias:worried:rest:.5', 'ELIAS', "[inner voice, racing] May traydor sa team. At alam nilang lahat.", 'Kinalkal niya ang gamit sa kuwarto.', { up: 1, pos: { elias: [-1.6, 4.2] }, v: { night: 1 } });
C('4f', log([['8:00   Kumain. Dalawang subo.', null, .2], ['8:06   “’Yung baso.”', '#b03a28', .8], ['8:10   “May mission tayo.”', null, 1.4], ['Gabi: hindi nakatulog.', null, 2.0], ['Tatlong beses na. Huwag muna.', '#b03a28', 2.7]]), null, null, 'Isang notebook sa ilalim ng mesa. Bawat galaw niya, nakasulat.', { d: 5, st: 4.4, clue: 'Iba-iba ang sulat-kamay. At ano ang "tatlong beses na"?' });
C('4g', log([['Araw 422 — “’Yung baso.”', null, .1], ['Araw 421 — “’Yung baso.”', null, .3], ['Araw 420 — “’Yung baso.”', null, .5], ['Araw 419 — “’Yung baso.”', null, .7], ['Araw 418 — “’Yung baso.”', null, .9], ['Araw 417 — “’Yung baso.”', null, 1.1]], { head: 'ELIAS' }), 'ELIAS', "[inner voice, whispering] Binabantayan nila ako. … Araw-araw.", 'Binuklat niya. Pare-pareho ang bawat pahina.', { at: 1.4, clue: 'Araw-araw nahuhulog ang baso' });
F('4h', 'base', 'wide', 'elias:angry:point:.8|mira:stunned:rest:-.6|dodong:worried:rest:-.6|chayong:worried:clasp:-.6|tin:stunned:rest:-.6', 'ELIAS', "[slamming the notebook down, hurt] Sino sa inyo?!", 'Umaga. Ibinagsak niya ang notebook sa mesa.', { up: ['elias'], at: .5, pad: .7 });
F('4i', 'base', 'mira+tin', 'mira:worried:clasp:-.7|dodong:sad:rest:-.7|chayong:sad:heart:-.7|tin:worried:mouth:-.7', null, null, 'Walang umamin. Pero walang nagulat sa notebook.', { d: 2.6 });
F('4j', 'base', '@mira', 'mira:worried:chest:-.9', 'MIRA', "[gentle, scared of breaking him] Boss, hindi ganyan 'yan. Matulog ka muna. Please.", 'Lumapit si Mira.');
F('4k', 'base', '@elias', 'elias:angry:rest:.8', 'ELIAS', "[bitter] Lahat kayo, may alam. Ako lang ang wala.", 'Umatras siya sa kanila.', { up: ['elias'], pad: 1 });
F('4l', 'base', '@tin', 'tin:sad>worried@1.2:clasp:-.9', 'TIN', "[about to confess] Kuya Elias, kasi—", 'Bubuka na ang bibig ni Tin.', { at: .4, pad: .1 });
F('4m', 'base', '@dodong', 'dodong:firm:rest:.8', 'DODONG', "[quiet warning] Tin.", 'Umiling si Dodong. Tumahimik si Tin.', { at: .2, pad: .8 });
C('4n', capsule(), 'ELIAS', "[inner voice, suspicious] Mula ngayon, wala na akong iinumin na galing sa kanila.", 'Alas-otso. Itinago niya ang capsule sa manggas.', { pad: .5 });
F('4o', 'base', 'paz+elias', 'paz:smile>worried@2:tablet:.8|elias:smile:mouth:-.8', 'PAZ', "[light, but watching his hand] Nainom mo na, boss?", 'Ngumiti si Elias. Masyadong mabilis.', { at: .5, pad: 1 });
// ---- the storm: the battle, as Elias saw it
F('4X1', 'base', 'wide', 'elias:worried:rest|mira:worried:clasp|dodong:neutral:rest|chayong:worried:clasp|tin:worried:rest', 'ELIAS', "[inner voice, tense] Unang gabi na walang capsule. Bumagyo.", 'Kumukulog. Sumasayaw ang ilaw. Magkakasama silang lima.', { v: { night: 1 }, pad: .5, post: (t) => t > 2.4 ? .25 : 0 });
F('4X2', 'base', '@tin', 'tin:shock:ear:-.6', 'TIN', "[scared, whispering] Kuya… ano 'yon?", 'NAMATAY ANG ILAW. May malakas na hampas mula sa bintana.', { v: { night: 1 }, at: .5, pad: .4 });
C('4X3', rift, null, null, 'Napunit ang kisame. Lila ang langit sa likod nito. Lumutang ang mga upuan.', { d: 2.2, st: 1.5 });
C('4X4', LENS.arrive, 'ELIAS', "[awed, afraid] Wala na tayo sa base.", 'KABILA. Orasan ang buwan. Pataas ang ulan. Lumulutang ang sahig na kinatatayuan nila.', { pad: 1 });
C('4X5', LENS.swarm, 'ELIAS', "[shouting a warning] Mga Burador! Huwag kayong magpapahawak!", 'Lumusob ang mga puting nilalang. Walang mukha, puro butas.', { at: .2, pad: .4 });
C('4X6', LENS.punch, 'DODONG', "[roaring] Sa likod ko kayong lahat!", 'Sinuntok ni Dodong ang una. Sumabog ito sa liwanag.', { at: .5, pad: .4 });
C('4X7', LENS.shieldUp, 'DODONG', "[straining, teeth clenched] Okay… lang… ako!", 'Apat na kuko ang bumagsak. Katawan niya ang isinangga.', { at: .3, pad: .6, clue: 'Hindi siya lumaban pabalik. Sumangga lang siya' });
C('4X8', LENS.spirits, 'CHAYONG', "[commanding, fierce] Ambo! Ngayon na!", 'Itinaas niya ang litrato. Lumitaw ang mga kaluluwang ginto.', { at: .3, pad: .8 });
C('4X9', LENS.purge, null, null, 'Kumalat ang ginintuang liwanag. Natunaw ang mga Burador.', { d: 1.9, st: .8 });
C('4X10', LENS.eyesOn, 'TIN', "[hands on his ears, terrified] Iisa lang ang iniisip niya, Kuya. … Ikaw.", 'Dilim. Tapos dalawang ilaw. Papalapit.', { at: 1, pad: .6, clue: 'Dalawang ilaw sa ulan' });
C('4X11', reveal, null, null, 'ANG WALANG MUKHA. Katawang bagyo, bibig na bakal. Umuungal na parang makina.', { d: 3, st: 1.9 });
C('4X12', LENS.foresee, 'ELIAS', "[screaming] Tin! Kaliwa!", 'Nakita niya ang susunod na segundo bago ito nangyari.', { at: .3, pad: .1 });
C('4X13', LENS.left, null, null, 'Tumalon si Tin pakaliwa. Bumaon ang kuko sa mismong kinatatayuan niya.', { d: 1.8, st: .95 });
C('4X14', LENS.littleOne, 'ELIAS', "[horrified] 'Yung bata!", 'Sa paanan ng halimaw: isang batang may pulang kapa.', { at: .5, pad: .5 });
C('4X15', LENS.vanish, 'MIRA', "[steady, pulling up her hood] Ako na. … Hindi naman niya ako makikita.", 'Unti-unti siyang naglaho.', { at: .3, pad: .6 });
C('4X16', LENS.dash, null, null, 'Tumakbo si Mira sa pagitan ng mga sinag. Walang nakapansin sa kaniya.', { d: 2.2 });
C('4X17', LENS.faceOff, 'ELIAS', "[frozen, barely breathing] Hindi ako… makagalaw.", 'Harap-harapan. Sa gitna ng dalawang ilaw, 6:06.', { at: .8, pad: 1 });
C('4X18', LENS.holdOn, 'DODONG', "[close to his ear] Boss! Nandito kami! Hindi ka namin bibitawan!", 'Kumapit sa kaniya sina Dodong, Tin at Lola.', { at: .2, pad: .4 });
C('4X19', charge, null, null, 'SLOW MOTION. Sumugod ang halimaw. Walang umatras.', { d: 2.6, st: 1.8 });
C('4X20', LENS.cord, 'MIRA', "[yelling] Pikit!", 'Narating ni Mira ang puso ng halimaw. Hinugot niya ito.', { at: .3, d: 1.7, st: .85 });
C('4X21', whiteOut, null, null, 'Pumutok ang dalawang ilaw. PUTI. Walang tunog.', { d: 1.3, st: .32 });
C('4X22', aftermath, 'ELIAS', "[panting, dazed] Panalo… tayo?", 'Ang base ulit. Madilim. Nakasalampak silang lahat. Ambon na lang.', { at: 1.2, pad: .8, clue: 'Mga kumot sa sahig' });
F('4X23', 'base', '@@dodong', 'dodong:tired>smile@1.4:chest:-.9', 'DODONG', "[out of breath, tender] Panalo tayo, boss.", 'Nakahawak siya sa balikat niya. Ayaw niyang ipakitang may pasa.', { v: { night: 1 }, at: .3, pad: .7 });
C('4X24', emptyArms, 'ELIAS', "[looking around] Nasaan 'yung bata?", 'Pulang tela na lang ang hawak niya.', { at: .8, pad: 1.4 });
F('4X25', 'base', '@@mira', 'mira:sad>soft@2:clasp:-.8', 'MIRA', "[after a long silence, very gently] Ligtas na siya, boss.", 'Hindi siya makatingin nang diretso.', { v: { night: 1 }, at: 1, pad: 1.4, clue: 'Ang tagal niyang sumagot' });
// quiet scene 3: Dodong and the letter, the night before he is called
F('4A1', 'base', '@dodong', 'dodong:sad:tablet:0', null, null, 'Hatinggabi. Mag-isa si Dodong. May binabasang sulat.', { v: { night: 1 }, d: 2.8, more: { dodong: { tab: 1 } } });
F('4A2', 'base', 'elias+dodong', 'elias:neutral:rest:.9|dodong:stunned>smile@.5:lap:-.8', 'DODONG', "[hiding the letter, too cheerful] O, boss! Okay lang ako!", 'Itinago niya ang sulat.', { v: { night: 1 }, up: ['elias'], at: .5 });
F('4A3', 'base', '@elias', 'elias:soft:rest:.9', 'ELIAS', "[gently] Hindi ko pa tinatanong.", 'Umupo siya sa tabi.', { v: { night: 1 }, at: .5, pad: 1 });
F('4A4', 'base', '@@dodong', 'dodong:smile>sad@1.6:clasp:-.8>0@2', 'DODONG', "[the smile slowly drops] May anak ako, boss. Si Bea. … Tatlong taon ko nang hindi sinasagot ang sulat niya.", 'Hindi na siya nakangiti.', { v: { night: 1 } });
F('4A5', 'base', '@elias', 'elias:soft:chest:.9', 'ELIAS', "[thinking, simple] Alam mo, kahit hindi ka nasasaktan… baka siya, oo.", 'Tumama ito nang hindi niya sinasadya.', { v: { night: 1 }, pad: 1 });
F('4A6', 'base', '@@dodong', 'dodong:sad>cry@1:mouth:0', null, null, 'Namula ang mata ni Dodong. Tumango siya nang matagal.', { v: { night: 1 }, d: 3.4, clue: 'Ito ang gabing nagsimula siyang gumaling' });

F('4p', 'pasilyo', 'reyes+dodong', 'reyes:neutral:tablet:-.6|dodong:stunned:clasp:.6', 'REYES', "[calm, kind; sounds ominous out of context] Dodong. … Handa ka na?", 'Araw ng ikatlong pagkawala. Tinawag ng Eraser ang pangalan ni Dodong.', { pos: { reyes: [.75, 4.9], dodong: [-.15, 4.8] } });
F('4q', 'pasilyo', 'elias+dodong', 'elias:shock:reach:.9|dodong:soft:rest:-.8', 'ELIAS', "[panicked] Dodong, huwag! Huwag kang sasama!", 'Tumakbo si Elias sa pasilyo.', { at: .2, pad: .4 });
F('4r', 'pasilyo', '@dodong', 'dodong:soft>cry@2:heart:-.9', 'DODONG', "[smiling, voice cracking] Okay lang ako, boss. … Hindi. Ang totoo, masakit.", 'Unang beses niyang sinabi ang salitang iyon.', { pad: 1.2, clue: 'Ito ang tanda na magaling na siya' });
F('4s', 'pasilyo', '@@dodong', 'dodong:laughcry:heart:-.9', 'DODONG', "[wonder, tears] Ang tagal kong hindi naramdaman 'to.", 'Niyakap niya si Elias nang mahigpit.', { pad: .8 });
F('4t', 'pasilyo', 'wide', 'elias:shock:reach:0', 'ELIAS', "[screaming] DODONG!", 'Bumukas ang dulong pinto. Puting ilaw. Wala na si Dodong.', { v: { open: 1, erase: 1 }, push: 1.4, at: .6, pad: 1.2, post: (t) => t > 1.6 ? .5 : 0 });

// ==== 5 · the plan
C('5a', board({ out: 2, now: .4 }), 'ELIAS', "[inner voice, tired] Dalawa na ang nawala. Tatlong araw na rin akong walang capsule. Lumalakas ang mga vision.", 'Nadagdagan ng guhit: DODONG.', { st: 1.6 });
F('5b', 'base', 'elias+tin', 'elias:firm:lap:.8|mira:worried:clasp:-.4|chayong:worried:clasp:-.6|tin:worried:rest:-.8', 'ELIAS', "[low, urgent] Ngayong gabi, tatakas tayo.", 'Apat na lang sila sa mesa. Bakante ang puwesto ni Dodong.', { v: { night: 1 } });
F('5c', 'base', '@tin', 'tin:worried>gossip@1.4:hips:-.9', 'TIN', "[trying to buy time] Ngayon na? Baka puwedeng… bukas? Adobo bukas, eh.", 'Tumingin si Tin kay Mira, humihingi ng tulong.', { v: { night: 1 } });
F('5d', 'base', '@elias', 'elias:firm:point:.8', 'ELIAS', "[dead serious] Bukas, wala nang tayo.", 'Tahimik.', { v: { night: 1 }, pad: .8 });
// the test: suspense and comedy
F('5A1', 'base', '@@elias', 'elias:firm:clasp:.9', 'ELIAS', "[narrowing his eyes, sudden test] Tin. … Ano'ng iniisip ko ngayon?", 'Biglang tumahimik ang mesa.', { v: { night: 1 }, pad: .7 });
F('5A2', 'base', '@@tin', 'tin:stunned>worried@.9:clasp:-.9', null, null, 'Wala ito sa script. Pinagpawisan si Tin.', { v: { night: 1 }, d: 3.4, push: 1.25, clue: 'Bagong tanong: hindi niya kabisado' });
F('5A3', 'base', 'mira+chayong', 'mira:worried:mouth:.7|chayong:gossip:mouth:.6', 'CHAYONG', "[fake cough, whispering a hint] Ehem! … Adobo.", 'Umubo si Lola.', { v: { night: 1 }, at: .5 });
F('5A4', 'base', '@tin', 'tin:worried:open:-.9', 'TIN', "[terrible bluff] Iniisip mo… kung masarap ang… adobo?", 'Nakapikit ang isang mata niya.', { v: { night: 1 } });
F('5A5', 'base', '@@elias', 'elias:firm>stunned@1.5:rest:.9', 'ELIAS', "[after a long stare, amazed] Grabe ka talaga.", 'Tatlong segundo. Tapos namangha siya.', { v: { night: 1 }, at: 2 });
F('5A6', 'base', 'mira+tin', 'mira:closed:heart|chayong:laughcry:mouth|tin:tired:heart', null, null, 'Sabay-sabay silang nakahinga.', { v: { night: 1 }, d: 2.4 });
F('5e', 'base', 'elias+mira', 'elias:firm:open:.8|mira:neutral:clasp:-.6', 'ELIAS', "[explaining with salt and pepper shakers] Ito ang guard. Ikaw, Mira, ang dadaan sa harap niya. Invisible ka naman.", 'Asin ang guard. Paminta si Mira.', { v: { night: 1 } });
C('5e2', shakers, null, null, 'Close-up: itinulak ni Elias ang paminta papunta sa asin.', { d: 2.4, st: 1.9 });
F('5f', 'base', '@mira', 'mira:stunned:chest:-.7', 'MIRA', "[deadpan] Sa harap niya. … Mismo.", 'Comedy beat.', { v: { night: 1 }, pad: .9 });
F('5g', 'base', '@chayong', 'chayong:gossip:heart:.6', 'CHAYONG', "[to the photo, whispering] Ambo, ipagdasal mo kami. May lakad kami mamaya.", 'Seryoso siya. Medyo.', { v: { night: 1 } });
F('5G1', 'base', 'elias+chayong', 'elias:firm:rest:.8|mira:neutral:rest|chayong:smile:heart:-.6', 'ELIAS', "[respectful] 'La, ano'ng sabi ni Mang Ambo? Uulan ba?", 'Seryosong intel.', { v: { night: 1 } });
F('5G2', 'base', '@chayong', 'chayong:soft>sad@3:show:0', 'CHAYONG', "[warm, then drifting] Uulan daw. … Kapag umuulan, sinusundo niya ako sa sakayan. Dala niya 'yung sirang payong.", 'Nakalimutan niya sandali ang laro.', { v: { night: 1 }, pad: 1 });
F('5G3', 'base', '@@elias', 'elias:soft>sad@1.2:heart:.8', 'ELIAS', "[quietly] Miss mo siya.", 'Hindi ito tanong.', { v: { night: 1 }, at: .7 });
F('5G4', 'base', '@@chayong', 'chayong:cry>smile@1.6:heart:-.8', 'CHAYONG', "[softly] Araw-araw, anak. Hindi naman 'yon sakit.", 'Tinapik niya ang kamay ni Elias.', { v: { night: 1 }, pad: 1.1 });
F('5h', 'base', '@tin', 'tin:smile:show:-.9', 'TIN', "[too casual] May keycard ako. Nabasa ko… sa isip ng guard.", 'Inilapag niya ang keycard sa mesa.', { v: { night: 1 }, pad: .5, clue: 'Hindi nababasa ang keycard sa isip' });
F('5i', 'base', '@@elias', 'elias:stunned>smile@.9:heart:.8', 'ELIAS', "[moved] Akala ko, nag-iisa na lang ako.", 'Lumambot ang mukha niya.', { v: { night: 1 }, pad: .8 });
F('5j', 'base', 'mira+paz', 'mira:sad:clasp:-1|paz:sad:tablet:.8', null, null, 'Sa likod ni Elias: tumingin si Mira kay Paz sa may pinto. Dahan-dahang tumango si Paz.', { v: { night: 1 }, up: ['mira'], pos: { mira: [-1.5, 5.2], paz: [-2.4, 5.0] }, d: 3, clue: 'Pinayagan sila ni Paz' });

// ==== 6 · the escape
C('6a', clock(), 'ELIAS', '[whispering] Go.', 'Alas-onse ng gabi. Pero 6:06 pa rin sa orasan.', { at: 1, pad: .3 });
F('6b', 'pasilyo', 'wide', 'elias:firm:rest:.4|mira:worried:rest:-.4|chayong:worried:clasp:-.4|tin:worried:rest:.4', null, null, 'Apat na anino sa madilim na pasilyo. Mahina ang ugong ng ilaw.', { v: { night: 1 }, d: 3.4, push: 1.25 });
C('6b2', feet(4), null, null, 'Close-up: apat na pares ng tsinelas, sabay-sabay na tumitingkayad.', { d: 1.8, clue: 'Pare-parehong tsinelas at pantalon' });
F('6c', 'pasilyo', '@caloy', 'caloy:tired:rest:-.6', 'ELIAS', "[whispering] May guard.", 'Si Mang Caloy, nakatayo sa dilim. Nakatingin sa direksiyon nila.', { v: { night: 1 }, at: .5 });
F('6d', 'pasilyo', 'elias+mira', 'elias:firm:offer:.9|mira:worried:chest:-.8', 'ELIAS', "[whispering, full trust] Kaya mo 'yan. Walang makakakita sa 'yo.", 'Huminga nang malalim si Mira.', { v: { night: 1 } });
F('6e', 'pasilyo', 'mira+caloy', 'mira:stunned:clasp:.6|caloy:neutral:rest:-.7', null, null, 'Naglakad si Mira. Isang hakbang. Dalawa. Tumingin ang guard. Diretso sa mata niya.', { v: { night: 1 }, d: 4, push: 1.3, pos: { mira: [.15, 4.9], caloy: [.95, 5.3] } });
F('6f', 'pasilyo', '@@caloy', 'caloy:neutral>soft@1.2:rest:-.8>.9@1.6', 'CALOY', "[muttering, turning his face away] Hay. Wala akong nakikita.", 'Dahan-dahan siyang tumalikod.', { v: { night: 1 }, at: 1.6, clue: 'Nakita niya. Pinalampas niya' });
F('6g', 'pasilyo', '@elias', 'elias:stunned>happy@.6:fists:.8', 'ELIAS', "[whisper-shouting] Sabi sa inyo! Invisible!", 'Napasuntok siya sa hangin.', { v: { night: 1 }, at: .5 });
F('6h', 'pasilyo', 'chayong+tin', 'tin:worried:mouth:.6|chayong:gossip:clasp:-.6', 'CHAYONG', "[whispering] Ang bait talaga ni Caloy.", 'Siniko siya ni Tin.', { v: { night: 1 }, pos: { tin: [-.1, 4.8] }, at: .3, clue: 'Kilala niya sa pangalan ang guard' });
F('6A1', 'pasilyo', 'wide', 'elias:shock:rest|mira:shock:rest|tin:shock:rest|chayong:stunned:clasp', null, null, 'May mga yabag. May flashlight sa likod nila. Hindi sila gumalaw.', { v: { night: 1 }, d: 2.8, push: 1.2, over: (g, t) => { const x = W * (.9 - .55 * ss(t, .2, 2.6)); g.save(); g.globalCompositeOperation = 'lighter'; g.fillStyle = (() => { const q = g.createRadialGradient(x, H * .45, 0, x, H * .45, 420); q.addColorStop(0, 'rgba(255,244,200,.5)'); q.addColorStop(1, 'rgba(255,244,200,0)'); return q; })(); g.fillRect(0, 0, W, H); g.restore(); } });
F('6A2', 'pasilyo', '@paz', 'paz:stunned>firm@1.2:tablet:-.9', 'PAZ', "[loud, to the empty hallway] Wala namang tao rito!", 'Si Paz. Dalawang metro ang layo sa kanila.', { v: { night: 1 }, at: 1.2, clue: 'Sinabi niya nang malakas, para marinig nila' });
F('6A3', 'pasilyo', '@@paz', 'paz:sad:clasp:-.9', 'PAZ', "[to herself, a prayer] Kaya mo 'yan, boss.", 'Pinatay niya ang flashlight.', { v: { night: 1 }, pad: 1, clue: 'Kakampi siya' });
F('6A4', 'pasilyo', 'elias+mira', 'elias:happy:fists:.8|mira:soft:clasp:-.7', 'ELIAS', "[whispering, thrilled] Pati kami, naging invisible! Nahawa kami sa 'yo!", 'Hindi alam ni Mira kung tatawa o iiyak.', { v: { night: 1 } });
C('6A5', swipe, null, null, 'Insert: ang keycard sa pinto. SARADO. Tapos BUKAS.', { d: 1.8, st: 1.3 });
F('6i', 'pasilyo', 'wide', 'elias:worried:rest|mira:worried:rest|tin:worried:rest|chayong:worried:clasp', 'ELIAS', "[uneasy] Ang dali. … Bakit ang dali?", 'Bumukas ang unang pinto. Walang alarma.', { v: { night: 1 }, pad: 1 });
F('6j', 'pasilyo', '@@elias', 'elias:shock:ear', null, null, 'Vision ulit. Mas malakas. Pumula ang buong pasilyo, sa paningin lang niya.', { v: { alarm: 1 }, d: 2.2, post: () => .8 });
F('6k', 'pasilyo', 'elias+mira', 'elias:angry:rest:-.9|mira:worried:reach:-.9', 'ELIAS', "[pulling away] Mauna na kayo. May kukunin lang ako… sa opisina niya.", 'Humiwalay siya sa team.', { v: { night: 1 } });
F('6l', 'opisina', 'wide', 'elias:worried:rest', null, null, 'Opisina ng Eraser. Isang lampara. Libo-libong folder.', { d: 3.2, push: 1.2 });
C('6m', file, 'ELIAS', "[inner voice, slowly] Elias. … Bakit may litrato ko rito? Hindi. Hindi ako 'to. Sino sila?", 'Isang folder na may pangalan niya. Litrato ng isang babae at isang batang may pulang kapa.', { at: 1 });
F('6n', 'opisina', '@@elias', 'elias:worried>cry@2:heart:0', 'ELIAS', "[confused by his own tears] Bakit… bakit ako umiiyak?", 'Naunang umiyak ang katawan niya kaysa sa alaala.', { at: 1.2, pad: .8 });
F('6o', 'opisina', '@reyes', 'reyes:neutral:clasp:-.6', 'REYES', "[from the dark, calm] Good evening, Elias.", 'Bumukas ang lampara. Kanina pa pala siya nakaupo roon.', { at: .7, pad: .6 });
F('6p', 'opisina', 'elias+reyes', 'elias:angry:fists:.9|reyes:neutral:clasp:-.8', 'ELIAS', "[shouting, shaking] Nasaan si Dodong?! Nasaan si Obet?!", 'Magkaharap na sila.', { at: .2, pad: .6 });
F('6P1', 'opisina', '@reyes', 'reyes:neutral:clasp:-.8', 'REYES', "[steady] Sasagutin ko 'yan. Pero may itatanong muna ako. Anong oras na, Elias?", 'Hindi siya tumayo.', {});
F('6P2', 'opisina', '@@elias', 'elias:angry>worried@1.2:fists:.9', 'ELIAS', "[automatic] Six-oh-six.", 'Lumabas ito nang hindi niya iniisip.', { at: .6 });
F('6P3', 'opisina', '@reyes', 'reyes:sad:tablet:-.8', 'REYES', "[soft] At kahapon? Anong oras?", 'May isinulat siya.', { at: .5 });
F('6P4', 'opisina', '@@elias', 'elias:worried:chest:0', 'ELIAS', "[his certainty cracking] Six… oh-six.", 'Ngayon lang niya narinig ang sarili niya.', { at: 1, pad: 1.2, push: 1.25 });
F('6q', 'opisina', '@reyes', 'reyes:soft:offerL:-.8', 'REYES', "[gentle] Gusto mo ba silang makita?", 'Tumayo siya. May hawak na susi.', { up: 1, pad: .8 });
F('6r', 'opisina', '@@elias', 'elias:angry>worried@1.2:fists:.9', 'ELIAS', "[scared, quieter] Buburahin mo rin ako.", 'Una niyang pag-amin ng takot.', { pad: .5 });
F('6s', 'opisina', '@@reyes', 'reyes:soft>sad@2:heart:-.8', 'REYES', "[sincere] Elias. Wala akong binura kahit isa.", 'Sa unang pagkakataon, nakita natin ang mukha niya nang buo. Pagod. Mabait.', { up: 1, pad: 1.1 });

// ==== 7 · the last door
F('7a', 'pasilyo', 'elias+reyes', 'elias:worried:fists:.9|reyes:neutral:rest:.4', null, null, 'Naglakad sila papunta sa dulong pinto. Nakasunod sina Mira, Tin, at Lola, malayo.', { d: 3.4, push: 1.2 });
F('7b', 'pasilyo', '@@elias', 'elias:worried:reach', 'ELIAS', "[inner voice] Dito sila nawala. Dito rin ako mawawala.", 'Nasa hawakan na ang kamay niya.', { pad: .5 });
C('7c', wrist(), null, null, 'Close-up: ang "tracker" sa pulso niya, habang binubuksan ang pinto.', { d: 2.2, clue: 'E-06' });
F('7d', 'pasilyo', 'wide', 'elias:stunned:chest', null, null, 'Bumukas ang pinto. Puting ilaw. NAWALA ANG UGONG na kanina pa pala natin naririnig.', { v: { open: 1 }, d: 3.6, push: 1.5 });
F('7e', 'hardin', 'wide', 'dodong:happy:mouth:.8|bea:happy:offerL:-.8|obet:smile:hips|paz:smile:clasp', null, null, 'Hardin. Araw. Mga ibon. Mga mesang may pansit. Banderitas.', { d: 4.2, push: 1.15 });
C('7e2', feast, null, null, 'Close-up: pansit na may itlog at kalamansi, pandesal, lumpia. Totoong handaan.', { d: 2.2, st: 1 });
F('7f', 'hardin', 'dodong+bea', 'dodong:happy>stunned@.6:mouth:-.9|bea:smile:clasp:-.6', 'DODONG', "[mouth full, overjoyed] Boss! … Boss, si Bea. Anak ko.", 'Kumakain siya ng pansit. Buo siya. Buhay.', { at: .8 });
F('7g', 'hardin', '@obet', 'obet:happy:wave:-.7', 'OBET', "[cheerful] Boss Elias! Dala ko 'yung pandesal! May bakery na 'ko!", 'Si Obet, ang unang "nabura." May harina pa sa damit.', { at: .3 });
F('7h', 'hardin', '@@elias', 'elias:stunned:rest:.8>-.6@1.6', 'ELIAS', "[barely a voice] Hindi sila… nabura.", 'Hindi siya makagalaw.', { at: 1, pad: 1 });
MODE = { real: 1, out: 2 };
F('7i', 'pasilyo', 'wide', '', null, null, 'Lumingon siya. Ang PAREHONG pasilyo. Pero dilaw ang dingding. May halaman. May mga painting. May araw.', { d: 4.4, push: 1.2 });
F('7j', 'base', 'wide', 'chayong:sad:clasp:-.4|tin:sad:rest:-.4|mira:sad:clasp', null, null, 'Ang PAREHONG base. Telebisyon ang radar. "Sino ang uuwi?" ang Mission Board.', { d: 4.4, push: 1.2, up: ['mira', 'tin', 'chayong'] });
C('7k', board({ real: 1, out: 2 }), null, null, 'Hindi pala guhit. Check. OBET: nakauwi. DODONG: nakauwi.', { d: 3, st: 1.6 });
C('7l', wrist({ real: 1 }), null, null, 'Hindi tracker. Wristband. ELIAS.', { d: 1.8 });
C('7m', slippers, null, null, 'Pare-pareho ang tsinelas nilang lima.', { d: 1.8 });
C('7n', capsule({ real: 1 }), null, null, 'Hindi energy capsule.', { d: 1.8 });
F('7o', 'hardin', 'elias+reyes', 'elias:worried:chest:.9|reyes:soft:rest:-.8', 'ELIAS', "[small, scared] Nasaan ako?", 'Bumalik tayo sa hardin.', { at: .6, pad: .8 });
F('7p', 'hardin', '@reyes', 'reyes:soft:heart:-.8', 'REYES', "[warm, steady] Nasa recovery center ka, Elias. Ako si Doctor Reyes. … Fourteen months na kitang kinukumusta.", 'Hindi siya kontrabida. Kahit kailan.');
F('7q', 'hardin', '@elias', 'elias:angry:open:.8', 'ELIAS', "[denial] Hindi. May powers ako. Nakita ko 'yung baso bago mahulog!", 'Lumingon siya sa team.', { at: .3, pad: .5 });
F('7r', 'hardin', '@mira', 'mira:cry:clasp:.8', 'MIRA', "[painfully gentle] Boss… plastic 'yung baso.", 'Ibinaba ni Mira ang hood niya. Unang beses.', { at: .8, pad: 1 });
C('7s', cup({ real: 1, fall: 1.7, elbow: 1 }), 'TIN', "[quiet] Araw-araw siyang nahuhulog. Nasasagi ni Kuya Dodong.", 'Parehong kuha ng baso. Malinaw na ngayon ang siko.', { st: 1.6, pad: .3 });
F('7t', 'hardin', '@dodong', 'dodong:sad:heart:-.9', 'DODONG', "[sheepish, tearful] Ang laki ko kasi, boss. Sorry.", 'Tawa na may luha.', { at: .3 });
F('7u', 'hardin', 'elias+tin', 'elias:worried:rest:-.9|mira:cry:clasp:.5|tin:sad:clasp:.8', 'ELIAS', "[begging it to be true] Tin. Nabasa mo ang isip ko.", 'Kumakapit pa siya.', { at: .4, pad: .4 });
F('7v', 'hardin', '@tin', 'tin:cry:heart:.8', 'TIN', "[crying] Kabisado ko lang, Kuya. Pareho lang po kasi ang sinasabi mo… tuwing umaga.", 'Tinanggal niya ang headphones.', { pad: 1 });
F('7w', 'hardin', '@@mira', 'mira:cry:chest:.8', 'MIRA', "[steadying herself] Hindi rin ako invisible. Tahimik lang ako. … Ikaw 'yung unang nakapansin sa 'kin.", 'Ito ang dahilan kung bakit siya nanatili.', { pad: 1 });
F('7x', 'hardin', '@chayong', 'chayong:laughcry:heart:.6', 'CHAYONG', "[soft laugh through tears] Ako naman, kinakausap ko lang talaga si Ambo. Nami-miss ko, eh.", 'Hinalikan niya ang litrato.', { pad: .7 });
F('7y', 'hardin', '@@elias', 'elias:cry:rest:.6', 'ELIAS', "[devastated] Alam n'yo? … Lahat kayo?", 'Ito na ang sagot sa title.', { pad: 1.2 });
F('7z', 'hardin', '@@dodong', 'dodong:cry:heart:-.9', 'DODONG', "[simple, loving] Boss… 'pag superhero ka kasi, kumakain ka.", 'Ang pinakamahalagang linya ng pelikula.', { at: .7, pad: 1.8 });

// ==== 8 · 6:06
F('8a', 'hardin', '@@elias', 'elias:cry>worried@1.4:ear:0', 'ELIAS', "[desperate] Pero 'yung bata… may batang masasaktan! Kailangan ko siyang iligtas!", 'Isa na lang ang hawak niya: ang vision.', { at: .3, pad: .5 });
F('8b', 'hardin', '@reyes', 'reyes:sad:clasp:-.8', 'REYES', "[very gentle] Elias. … Kailan mo siya nakita?", 'Lumuhod ang doktor para pumantay sa kaniya.', { pad: 1 });
C('8c', drive(), 'ANA', "[laughing] Luna, seatbelt! Superhero ka man, seatbelt pa rin.", 'ALAALA. Kotse. Ulan. Sa salamin: batang may pulang kapa. 6:06 sa dashboard.', { pad: .4 });
C('8d', drive({ ex: 'happy' }), 'LUNA', "[giddy little girl] Papa, bilisan mo! Lumilipad tayo!", 'Tumatawa si Luna.', { pad: .3 });
C('8e', drive({ ex: 'happy' }), 'ELIAS', "[laughing, a happy father] Hawak ka, Captain Luna! Lilipad si Papa!", 'Boses niya noon. Masaya.', { pad: .3 });
C('8f', drive({ ex: 'stunned', light: .6 }), null, null, 'Dalawang ilaw sa ulan. Palaki nang palaki. PUTI. Walang tunog. Walang ipinapakitang iba.', { d: 2.8, st: 1.9 });
F('8g', 'hardin', '@@elias', 'elias:stunned>cry@2.4:rest:0', 'ELIAS', "[hollow] Hindi pa nangyayari. … 'Di ba? Hindi pa.", 'Tumingin siya sa bawat isa. Walang makatingin pabalik.', { at: 1.6, pad: 1.4 });
F('8h', 'hardin', 'elias+mira', 'elias:cry:rest:-.6|mira:sob:mouth:.8', 'REYES', "[barely above a whisper] Nangyari na, Elias.", 'Hindi hinaharap ang nakikita niya. Nakaraan.', { at: .8, pad: 2 });
F('8i', 'hardin', '@@elias', 'elias:cry>sob@1.6:mouth:0', 'ELIAS', "[breaking] Kung may powers ako… naligtas ko sana sila.", 'Bumigay ang tuhod niya.', { at: 1, pad: 1, more: { elias: { tremble: .8, dy: [[0, 0], [1.5, 2], [2.6, 14]] } } });
F('8j', 'hardin', '@chayong', 'chayong:cry:reach:-.8', 'CHAYONG', "[motherly, certain] Anak. Walang taong may gano'ng powers.", 'Hinawakan niya ang mukha ni Elias.', { pad: 1 });
F('8j2', 'hardin', '@@reyes', 'reyes:sad>soft@4:heart:-.8', 'REYES', "[gentle, careful] Hindi mo nakita ang ilaw noong gabing 'yon. Walang makakakita no'n. … Kaya gumawa ang isip mo ng matang nakakakita, bago pa mangyari.", 'Ito ang totoong pinanggalingan ng power niya: ang isang bagay na hindi niya mapatawad sa sarili.', { pad: 1.2 });
F('8k', 'hardin', 'wide', 'elias:sob:mouth|mira:sob:reach:.8|tin:sob:reach:.8|chayong:cry:reachL:-.8|dodong:sob:reachL:-.8', null, null, 'Lumapit silang lahat. Yakap. Siya pala ang inililigtas nila.', { d: 5, pos: { mira: [-1.4, 5.15], tin: [-1.75, 5.3], chayong: [-.62, 5.1], dodong: [-.2, 5.3] }, push: 1.35 });
F('8A1', 'hardin', '@@elias', 'elias:sob:ear:0', 'ELIAS', "[hyperventilating] Hindi ko mapatay. … Hindi ko mapatay ang ilaw.", 'Bumabalik ang dalawang ilaw sa isip niya.', { at: .4, post: (t) => .3, more: { elias: { tremble: .8 } } });
F('8A2', 'hardin', 'tin+elias', 'tin:cry:reach:.8|elias:sob:clasp:-.6', 'TIN', "[slow, steady, his own words back] Kuya. Ganito. Ilan ang ulap? Bilangin natin. Sabay.", 'Ibinalik ni Tin ang itinuro sa kaniya ni Elias.', { pos: { tin: [-1.7, 5.1] } });
F('8A3', 'hardin', '@@elias', 'elias:sob>cry@2:clasp:0', 'ELIAS', "[shaking, looking up] Isa. … Dalawa.", 'Tumingala siya.', { at: 1 });
F('8A4', 'hardin', 'wide', 'elias:cry:clasp:0|mira:cry:clasp:.4|tin:cry:clasp:.4|chayong:cry:heart:-.2|dodong:cry:rest:-.4', 'DODONG', "[everyone joining in, softly] Tatlo. …", 'Sabay-sabay silang nagbilang.', { at: .8, pos: { mira: [-1.55, 5.15], tin: [-2.1, 5.3], chayong: [-.45, 5.1], dodong: [.2, 5.3] }, pad: 1.6, push: 1.2 });
F('8l', 'hardin', '@elias', 'elias:cry>angry@1.2:fists:.6', 'ELIAS', "[hurt, almost angry] Niloko n'yo ako. … Bakit hindi n'yo na lang sinabi?", 'Umatras siya sa kanila. May karapatan siyang magalit.', { at: .5, pad: .8 });
F('8l2', 'hardin', '@@mira', 'mira:cry:clasp:.8', 'MIRA', "[quiet, it still hurts] Sinabi namin, boss. … Tatlong beses.", 'Walang nagsalita pagkatapos nito.', { at: .6, pad: 1.4 });
C('8l3', log([['Araw 31 — Sinabi namin.', '#b03a28', .2], ['Araw 32 — “Nasaan si Luna?”', null, 1.1], ['Araw 63 — Sinabi namin ulit.', '#b03a28', 2.2], ['Araw 64 — “Nasaan si Luna?”', null, 3.1], ['Araw 98 — Pangatlo.', '#b03a28', 4.2], ['Siyam na araw, walang kain.', null, 5]], { real: 1, head: 'ELIAS' }), 'REYES', "[steady, but it costs him] Kinabukasan, hinahanap mo na naman sila. … Sa bawat sabi namin, noon mo lang ulit nalalaman.", 'Mga unang pahina ng notebook. Ito ang "tatlong beses na."', { st: 6.6 });
F('8l4', 'silid', '@elias', 'elias:sob:mouth:0', 'REYES', "[softly] Tatlong beses silang nawala sa 'yo. Sa pangatlo, siyam na araw kang hindi kumain.", 'ALAALA. Gabi. Mag-isa si Elias sa kama, yakap ang kumot.', { mem: '#7d92c4', at: .5, pad: 1 });
F('8L1', 'base', 'wide', 'elias:happy:show|mira:stunned:clasp|dodong:stunned:rest|chayong:laughcry:clasp|tin:stunned>smile@3:rest', 'TIN', "[smiling through tears] Tapos isang umaga, tinawag mo akong mind reader. May misyon daw tayo. … Tapos, humingi ka ng kanin.", 'ALAALA. Ang unang umaga ng "team." Nakatitig silang lahat kay Elias.', { v: { out: 0 }, mem: '#ffe6b8', at: .3, pad: .6 });
F('8L2', 'hardin', '@dodong', 'dodong:cry>smile@1.4:heart:-.9', 'DODONG', "[a wet laugh] Unang subo mo 'yon, boss. … Sino'ng kokontra?", 'Kaya pala sumakay sila. Hindi laro. Kaligtasan.', { pad: .8 });
F('8B1', 'hardin', '@@elias', 'elias:cry>worried@1:rest:.6', 'ELIAS', "[needing to understand] Pero kayo… bakit kayo pumayag? Araw-araw?", 'Hindi na siya galit. Gusto niyang maintindihan.', { at: .3, pad: .6 });
F('8B2', 'hardin', '@mira', 'mira:cry>soft@3:chest:.8', 'MIRA', "[honest, finding the words] Kasi 'pag tiningnan kami ng iba, sakit ang nakikita nila. … Ikaw, lakas ang nakita mo.", 'Ang tahimik, naging invisible. Ang nagtitiis, naging hindi nasasaktan.', { pad: 1 });
F('8B3', 'hardin', '@@chayong', 'chayong:cry:heart:-.8', 'CHAYONG', "[confessing gently] Hindi lang ikaw ang nagtago sa kuwento mo, anak. … Kami rin.", 'Hawak niya ang litrato ni Ambo. Ito ang pinakamahirap niyang inamin.', { pad: 1.4 });
F('8B4', 'pasilyo', '@dodong', 'dodong:sad:clasp:-.6', 'DODONG', "[heavy] Kaya ang hirap umuwi, boss. … Alam kong pag-alis ko, iisipin mong nabura ako.", 'ALAALA. Nakatayo si Dodong sa tapat ng pinto. Hindi siya makahakbang.', { mem: '#7d92c4', at: .4, pad: .9 });
F('8L3', 'hardin', '@@elias', 'elias:cry:heart:0', 'ELIAS', "[ashamed] Fourteen months. … Pinahirapan ko kayo.", 'Hindi siya makatingin sa kanila.', { at: .6, pad: .9 });
F('8L4', 'hardin', '@dodong', 'dodong:cry>soft@2:rest:-.9', 'DODONG', "[firm, gentle] Boss, gabi-gabi mo kaming binibilang. Tinatanong mo kung okay kami. … Walang ibang gumagawa no'n sa 'min.", 'Babalik ang bilangan ng ilaw, ang tanong kay Mira, ang sulat ni Bea.', { pad: .9 });
F('8B5', 'hardin', 'elias+reyes', 'elias:sad:rest:.9|reyes:soft:rest:-.8', 'ELIAS', "[quiet] Bakit ngayon?", 'Tumingin siya sa doktor.', { at: .5, pad: .5 });
F('8B6', 'pasilyo', 'wide', 'reyes:worried:clasp|paz:worried:clasp|caloy:worried:rest', 'REYES', "[plain, truthful] Tatlong araw ka nang walang gamot, at natakot kami. … Pero gusto mo nang lumabas. Kaya binuksan lang namin ang pinto. Ikaw ang naglakad.", 'ALAALA. Ang gabi ng pagtakas, mula sa kabila. Nakabantay sina Dr. Reyes, Paz at Caloy. Kaya pala ang dali.', { mem: '#7d92c4', pos: { reyes: [-.05, 5], paz: [-.85, 5.1], caloy: [.75, 5.1] }, at: .3, pad: .8, push: 1.2 });
F('8B7', 'hardin', '@@reyes', 'reyes:soft>cry@4:heart:-.8', 'REYES', "[moved] Kanina, tinanong mo kung nasaan ka. … Fourteen months naming hinintay ang tanong na 'yon.", 'Bumalik ang bilin niya sa pasilyo: hanggang siya na mismo ang magtanong.', { pad: 1.4 });
F('8L5', 'hardin', '@@mira', 'mira:cry>smile@1.4:heart:.8', 'MIRA', "[certain] Habang nagpapanggap kaming malakas para sa 'yo… lumakas kami. Totoo na.", 'Iyon ang totoong superpower sa pelikulang ito.', { pad: 1.3 });
C('8m', log([['Kumain siya ngayon! — Tin', '#2f7a5a', .3], ['Ngumiti sa akin. — Mira', '#6a4a9a', 1], ['Ako muna sa gabi. — Dodong', '#8a3a2a', 1.7], ['Ipinagdasal ko siya. — Chayong', '#b04a7a', 2.4], ['Kaunti na lang, boss.', '#2a3350', 3.1]], { real: 1, head: 'PARA KAY ELIAS' }), null, null, 'Ang parehong notebook. Hindi pala pagmamanman. Pag-aalaga.', { d: 5.6, st: 4.6 });
C('8n', cape(1), 'ELIAS', "[whispering her name, finally remembering] …Luna.", 'Ang pulang tela sa ikaanim na upuan. Nabasa na rin niya ang pangalan.', { at: 1.4, pad: 1.4, fo: .8 });

// ==== 9 · the same waking, the truth
C('9a', pov({ real: 1, heads: [['chayong', 'soft'], ['mira', 'soft'], ['tin', 'worried'], ['paz', 'smile']], open: [[0, 0], [.8, 0], [1.2, .4], [1.6, 0], [2.2, 0], [2.9, 1]], blur: [[0, 26], [3.2, 0]] }), null, null, 'Parehong POV. Parehong pagdilat. Pero bentilador na ang nasa kisame, at mainit ang ilaw.', { d: 4.2, st: 3.8 });
C('9b', pov({ real: 1, sp: 'mira', heads: [['chayong', 'worried'], ['mira', 'worried'], ['tin', 'worried'], ['paz', 'soft']] }), 'MIRA', '[whispering, nervous] Gising na siya.', 'Kinakabahan sila. Alin sa dalawang Elias ang nagising?', { pad: .6 });
F('9c', 'silid', '@@elias', 'elias:tired>neutral@1:lap:0>-1@1.2', 'ELIAS', "[hoarse, same as the opening] …'Yung baso.", 'Napapikit si Tin. Balik na naman sa simula?', { pad: 1.4 });
F('9d', 'silid', 'chayong+mira', 'chayong:closedSad:heart|tin:sad:mouth|mira:cry:clasp', null, null, 'Hindi sila humihinga.', { d: 2.2 });
F('9e', 'silid', '@elias', 'elias:neutral>smile@1:lap:-.9', 'ELIAS', "[a tired little smile] Huwag n'yo na kasing ilagay sa gilid.", 'Inusog niya ang baso sa gitna ng mesa.', { pad: .9 });
F('9f', 'silid', 'chayong+mira', 'chayong:laughcry:heart:.7|tin:laughcry:mouth:.5|mira:laughcry:mouth:.7', null, null, 'Sabay-sabay silang umiyak at tumawa.', { d: 3 });
F('9g', 'silid', 'paz+elias', 'paz:soft:tablet:.8|elias:soft:lap:-.8', 'PAZ', "[careful] Boss… energy capsule?", 'Inabot ni Paz ang papel na baso.', { at: .4 });
F('9h', 'silid', '@@elias', 'elias:soft>firm@1:chest:-.8', 'ELIAS', "[quiet, brave] Gamot. … Tawagin na natin sa totoong pangalan.", 'Ininom niya. Siya mismo.', { pad: 1 });
// recovery is not a straight line: one bad night, and this time he asks for help
F('9R1', 'silid', '@elias', 'elias:tired>worried@1.4:lap:0', null, null, 'Isang gabi, bumalik ang ugong. Bumalik ang dalawang ilaw.', { v: { night: 1, real: 0 }, d: 3.4, post: (t) => t > 1.4 ? .3 : 0 });
F('9R2', 'silid', '@@elias', 'elias:worried>closedSad@1.6:mouth:0', 'ELIAS', "[whispering to himself] Mas madali kasi… noong hero pa ako.", 'Tinutukso siya ng lumang mundo.', { v: { night: 1, real: 0 }, at: .6, pad: 1 });
F('9R3', 'silid', '@@elias', 'elias:worried>firm@.8:lap:.5>-1@1', 'ELIAS', "[calling out, voice shaking] Paz? … Hindi ako okay ngayon.", 'Hindi siya tumakas. Tumawag siya.', { v: { night: 1, real: 0 }, at: .8, pad: .9 });
F('9R4', 'silid', 'paz+elias', 'paz:soft:rest:.8|elias:cry:lap:-.8', 'PAZ', "[warm, already there] Nandito ako. Hindi mo kailangang mag-isa.", 'Bumukas ang ilaw. Bumalik ang init ng kuwarto. Nawala ang ugong.', { at: .6, pad: 1.4 });
F('9i', 'opisina', 'elias+reyes', 'elias:sad:clasp:.8|reyes:soft:clasp:-.8', 'REYES', "[warm] Anong gusto mong pag-usapan ngayon?", 'Parehong opisina. May araw na. Buwan ang lumipas.', { at: .4, pad: .5 });
F('9j', 'opisina', '@elias', 'elias:sad>soft@2:heart:.8', 'ELIAS', "[slowly, first time telling it] Si Luna. … Mahilig siya sa pusa. At ang kulit niya.", 'Hindi na 6:06 ang ikinukuwento niya. Si Luna na.', { pad: .9 });
F('9A1', 'opisina', '@reyes', 'reyes:soft:clasp:-.8', 'REYES', "[careful] At si Ana?", 'Naghintay siya. Hindi niya minadali.', { at: .6 });
F('9A2', 'opisina', '@@elias', 'elias:sad>laughcry@1.6:heart:0', 'ELIAS', "[laughing a little, tears] Sintunado. Pero kanta nang kanta… lalo na 'pag umuulan.", 'Unang beses siyang natawa sa alaala.', { at: .8, pad: 1.1 });
C('9k', drawing, 'LUNA', "[proud little voice, memory] Si Papa 'to. Superhero.", 'Drawing ni Luna. Nasa dingding pala ito mula sa simula.', { clue: 'Nakita na ito sa unang eksena, sa likod nila' });
C('9l', clock({ real: 1, go: 1.4 }), null, null, 'Pinalitan ni Elias ang baterya ng orasan. 6:07.', { d: 3.2, st: 2.4 });
F('9B1', 'base', 'elias+tin', 'elias:smile:clasp:.8|chayong:smile:heart:.4|tin:smile:hips:-.8', 'TIN', "[teasing] Kuya. Ano'ng iniisip ko ngayon?", 'Umaga sa common room. May araw.', { v: { go: 1, out: 2 }, at: .4 });
F('9B2', 'base', '@elias', 'elias:gossip>happy@1.4:chest:.8', 'ELIAS', "[pretending to concentrate] Adobo.", 'Nakapikit, nakahawak sa sentido.', { v: { go: 1, out: 2 }, at: .9 });
F('9B3', 'base', 'chayong+tin', 'chayong:happy:mouth:.7|tin:happy:open:-.7', 'CHAYONG', "[laughing] Ay, naku. Nahawa na!", 'Totoong tawanan. Kasama na siya sa biro.', { v: { go: 1, out: 2 }, at: .3 });
// ---- the same night, as it was
F('9X1', 'base', '@elias', 'elias:soft>worried@1.4:clasp:.8', 'ELIAS', "[after the laughter, quiet] 'Yung gabing may halimaw. … Ano ba talaga'ng nangyari?", 'Nawala ang ngiti ng lahat. Pero ngayon, kaya na niyang itanong.', { v: { go: 1, out: 2 }, at: .6, pad: .8 });
F('9X2', 'base', 'chayong+tin', 'chayong:soft:clasp:.7|tin:soft:clasp:-.7', 'TIN', "[gently] Bumagyo, Kuya. Nag-brownout.", 'Tumingin muna siya kay Lola. Tumango si Lola.', { v: { go: 1, out: 2 }, at: .7, pad: .5 });
C('9X3', swarm(1), 'CHAYONG', "[fond, half laughing] 'Yung mga halimaw mo… kumot. Nilipad galing sa labada.", 'ANG TOTOO. Parehong kuha ng Burador. Bukas ang bintana, lumilipad ang mga kumot.', { at: .5, pad: .6 });
C('9X4', eyesOn(1), 'TIN', "[softer] 'Yung mga mata niya… emergency light. Dalawa. Bigla silang umilaw.", 'ANG TOTOO. Parehong kuha ng dalawang mata. Dalawang ilaw sa dilim, gaya ng gabing iyon.', { at: .4, pad: .8 });
C('9X5', holdOn(1), 'MIRA', "[telling it carefully] Si Kuya Dodong, hindi lumaban. Niyakap ka lang niya. … Hanggang tumigil ang ulan.", 'ANG TOTOO. Hindi sila nakikipaglaban. Yakap nila si Elias.', { at: .4, pad: 1 });
C('9X6', cord(1), 'MIRA', "[small shrug] Ako 'yung bumunot ng saksakan.", 'ANG TOTOO. Ang "puso ng halimaw": isang plug sa dingding.', { at: .3, pad: .4, st: 1.7 });
F('9X7', 'base', '@@elias', 'elias:worried>cry@2:clasp:.8', 'ELIAS', "[he already knows] 'Yung bata…", 'Hindi niya tinapos ang tanong.', { v: { go: 1, out: 2 }, at: .6, pad: 1 });
F('9X8', 'base', '@@mira', 'mira:cry:heart:-.8', 'MIRA', "[very soft] Unan, boss. Binalot mo sa kapa ni Luna. … Hindi mo binitawan hanggang umaga.", 'Bumalik ang tingin niyang hindi diretso noong gabing iyon.', { v: { go: 1, out: 2 }, at: .4, pad: 1.6 });
F('9X9', 'base', '@elias', 'elias:cry:rest:.8', 'ELIAS', "[a small, tired breath] So… wala talagang totoo.", 'Tumango siya sa sarili.', { v: { go: 1, out: 2 }, at: .5, pad: .9 });
F('9X10', 'base', '@@tin', 'tin:cry>soft@1.4:heart:-.8', 'TIN', "[leaning in, certain] May isa, Kuya. … 'Yung 'kaliwa.'", 'Ito ang matagal na niyang gustong sabihin.', { v: { go: 1, out: 2 }, at: .5, pad: .7 });
C('9X11', left(1), 'TIN', "[remembering, voice shaking] Bumabagsak 'yung shelf sa 'kin. Walang nakakita. … Ikaw lang.", 'ANG TOTOO. Parehong kuha ng kuko. Shelf ang bumabagsak, at si Elias lang ang nakaturo.', { at: .5, pad: 1.2, st: .62 });
F('9X12', 'base', '@@elias', 'elias:stunned>laughcry@2:chest:.8', 'ELIAS', "[stunned] Walang powers 'yon?", 'Unang beses na may totoo sa kuwento niya.', { v: { go: 1, out: 2 }, at: .8, pad: .6 });
F('9X13', 'base', '@chayong', 'chayong:soft>smile@1.4:heart:-.8', 'CHAYONG', "[smiling, sure of it] Tingin ang tawag do'n, anak. … Marunong ka lang tumingin.", 'Babalik ang linyang ito sa kalsada.', { v: { go: 1, out: 2 }, at: .4, pad: 1.4 });
F('9m', 'base', 'elias+mira', 'elias:smile:clasp:.9|mira:laughcry:heart:-.9', 'MIRA', "[bag on her shoulder] Boss, uuwi na 'ko. … Nakita na rin ako ni Mama.", 'Si Mira ang sumunod na nagka-check.', { up: ['elias', 'mira'], v: { go: 1, out: 4 } });
F('9n', 'base', '@elias', 'elias:laughcry:open:.9', 'ELIAS', "[proud, crying] Ang hirap mo kayang hindi makita.", 'Yakap.', { up: ['elias'], v: { go: 1, out: 4 }, pad: .8 });
F('9N1', 'base', '@mira', 'mira:laughcry:heart:-.9', 'MIRA', "[hugging him, small voice] Salamat, ha. Sa pagtingin.", 'Dalawang salita lang ang kailangan niya.', { up: ['mira'], v: { go: 1, out: 4 }, pad: 1 });
C('9o', board({ real: 1, out: 6, now: 1 }), null, null, 'Lumipas ang mga buwan. Huling check: ELIAS.', { d: 3.2, st: 2.6 });
F('9p', 'base', 'wide', 'elias:soft:clasp:.9', null, null, 'Umupo si Elias sa tabi ng ikaanim na upuan. Sandali lang. Tapos kinuha niya ang pulang kapa.', { v: { go: 1, out: 6, clear: 1 }, pos: { elias: [2.1, 5.2] }, d: 4.6, push: 1.3 });
C('9p2', bag, null, null, 'Close-up: inilagay niya sa bag ang drawing at ang pulang kapa. Uuwi na siya.', { d: 2.8, st: 1.9 });
C('9q', pov({ real: 1, sp: 'elias', heads: [['paz', 'soft'], ['elias', 'soft'], ['reyes', 'soft']], open: [[0, 0], [.7, 0], [1.1, .4], [1.5, 0], [2.1, 1]], blur: [[0, 26], [2.6, 0]] }), 'ELIAS', "[gentle, to someone new] Gising ka na. … Hindi mo kailangang maging okay agad. Nandito lang kami.", 'POV ng BAGONG pasyente. Si Elias na ang nakayuko.', { at: 2.6, pad: 1 });

// ==== 10 · the street
MODE = { real: 1 };
F('10a', 'kalye', 'wide', 'elias:neutral:rest:.3|bata:smile:rest:.6', null, null, 'Takipsilim. Totoong kalsada. May bag si Elias. May batang nakapulang kapa sa tabi niya.', { d: 4, push: 1.12 });
F('10b', 'kalye', '@bata', 'bata:happy:fists:.9', null, null, 'Nakita ng bata ang nanay niya sa kabila. Handa na siyang tumakbo. Pula pa ang ilaw.', { d: 2.4 });
F('10c', 'kalye', '@@elias', 'elias:neutral>stunned@.8:rest:.4>-1@.8', null, null, 'Tumingin si Elias sa kaliwa. BUMALIK ANG UGONG.', { d: 1.9 });
C('10c2', headlight, null, null, 'Ang nakita niya: isang motor na hindi titigil.', { d: .9, st: .5 });
F('10d', 'kalye', 'elias+bata', 'elias:shock:reach:.9|bata:stunned:rest:.9', 'ELIAS', "[sharp, instant] Sandali!", 'Hinawakan niya ang balikat ng bata.', { at: .2, pad: .4 });
F('10e', 'kalye', 'wide', 'elias:shock:reach:.6|bata:shock:rest:.6', null, null, 'VROOM. Dumaan ang motor. Hangin lang ang tumama sa kanila.', { d: 1.9, st: .95, moto: (t) => 8 - 7.4 * t, v: { blur: 1 } });
F('10f', 'kalye', '@bata', 'bata:shock>stunned@1.2:heart:-.9', 'BATA', "[out of breath, amazed] Kuya… paano n'yo po nalaman?", 'Nakatingala ang bata.', { at: 1 });
F('10g', 'kalye', '@@elias', 'elias:stunned>soft@1.8:chest:.8', 'ELIAS', "[honest, surprised by his own answer] Hindi ko alam. … Tumingin lang ako.", 'Wala na ang ugong. Mga ibon at jeep lang.', { at: 1, pad: 1.2 });
F('10h', 'kalye', '@bata', 'bata:happy:open:-.9', 'BATA', "[whispering, thrilled] May powers po kayo?", 'Kumikinang ang mata niya.', { at: .3, pad: .5 });
F('10i', 'kalye', '@@elias', 'elias:soft>smile@1:heart:.8', 'ELIAS', "[warm, at peace] Wala. … Ordinaryo lang.", 'Unang beses niyang sinabi ito nang nakangiti.', { at: .8, pad: 1.2 });
F('10j', 'kalye', 'wide', 'elias:smile:offer:.6|bata:happy:rest:-.4', null, null, 'Green light. Sabay silang tumawid.', { d: 3.6, v: { go: 1 }, push: 1.1 });
C('10j2', shoes, null, null, 'Close-up: sapatos na ang suot niya, hindi na tsinelas. Unang hakbang sa tawiran.', { d: 2.2, st: 1.9 });
F('10k', 'kalye', '@@elias', 'elias:soft>closed@2.6:rest:0', 'ELIAS', "[inner voice, last line] Hindi ko sila nailigtas. Pero may mga taong nagligtas sa akin. … Ako lang ang huling nakaalam.", 'Tumingala siya. Pumikit.', { v: { go: 1 }, pad: 1 });
C('10l', eyes({}), null, null, 'Itim, kasabay ng pagpikit niya. Isang hinga.', { d: 1.2 });
C('10m', eyes({ s: 'May kilala ka bang tahimik na lumalaban?', s2: 'Samahan mo. Kahit hindi mo pa alam ang sasabihin.' }), null, null, 'Text card. Susunod ang NCMH hotline 1553 at ang end screen.', { d: 5, st: 2.5 });

export const CUT = SHOTS; let acc = 0; for (const s of CUT) { s.t0 = acc; acc += s.d; } export const TOTAL = acc; export const BY = Object.fromEntries(SHOTS.map(s => [s.id, s]));
// costumes follow the story: Dodong goes home in his own clothes, Mira's hood comes down, Tin takes the headphones off, Elias walks out without the wristband
const IX = Object.fromEntries(SHOTS.map((s, i) => [s.id, i])), k7 = (id) => IX[id], WARD = CAST.elias.c2, SLIP = CAST.elias.shoe, PH = CAST.tin.phones;
const FLASH = new Set(['8l4', '8L1', '8B4', '8B6', '9X3', '9X4', '9X5', '9X6', '9X11'].map((k) => IX[k]));
const dress = (i) => { if (FLASH.has(i)) i = 0; const D = CAST.dodong, E = CAST.elias, home = i >= IX['7e'], out = i >= IX['10a']; D.band = !home; D.c2 = home ? '#3a4660' : WARD; D.shoe = home ? '#5a3a28' : SLIP; CAST.mira.hair = i >= IX['7r'] ? 'lob' : 'hood'; CAST.tin.phones = i >= IX['7v'] ? null : PH; E.band = !out && i !== IX['9q']; E.c2 = out ? '#3a4660' : WARD; E.shoe = out ? '#5a3a28' : SLIP; };
export function frame(g, id, i, fps = 60) { const s = BY[id], t = i / fps, T = s.t0 + t; for (const k in VAR) delete VAR[k]; Object.assign(VAR, s.v || {}); dress(k7(id), id); if (s.moto) VAR.moto = s.moto(t); g.setTransform(1, 0, 0, 1, 0, 0); g.globalAlpha = 1; g.filter = 'none'; g.globalCompositeOperation = 'source-over';
  if (s.card) { MOVE.x = MOVE.y = null; MOVE.f = 1; MOVE.sec = T; s.card(g, t, s.d, s.tk); } else drawScene(g, s, t, T, Math.round(T * fps)); if (s.over) s.over(g, t, s.d); if (s.post) glitch(g, T, s.post(t));
  const k = Math.max(s.fi ? 1 - ss(t, 0, s.fi) : 0, s.fo ? ss(t, s.d - s.fo, s.d) : 0); if (k > 0) { g.fillStyle = `rgba(3,5,8,${k})`; g.fillRect(0, 0, W, H); } }

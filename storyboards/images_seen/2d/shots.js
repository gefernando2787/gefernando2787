// Shot list for "Seen Zone" (5:00, 9:16). Each shot: set + set options (o), camera
// {x, y, z}, characters (x, y = feet, s = height px), optional phone UI / overlays / extras.
import { W, H, INK, FONT, SCREENS, drawChar, circ, ell, rect, line, curve, text, glow, lingrad, poly } from './gfx.js';

// translucent memory of Ella (sepia ghost), world space
const ghost = (c) => (g) => { g.save(); g.filter = 'sepia(1) brightness(1.15)'; drawChar(g, { ...c, shadow: false, alpha: c.alpha ?? .33 }); g.restore(); };
// phone glow on a face (world space)
const phoneGlow = (x, y, r = 260) => (g) => glow(g, x, y, r, '#bcd8ff', .55);
// books dropped on the ground
const books = (x, y) => (g) => { [['#c0392b', -.3], ['#2f6fd6', .2], ['#f2c94c', -.05], ['#3f7f3a', .5]].forEach(([c, r], i) => { g.save(); g.translate(x + i * 70 - 100, y - (i % 2) * 10); g.rotate(r); rect(g, -45, -16, 90, 32, c, INK, 4, 3); line(g, -35, -6, 35, -6, 'rgba(255,255,255,.6)', 3); g.restore(); }); };
// plastic table with beer bottles and pulutan (inuman)
const inuman = (x, y) => (g) => { rect(g, x - 260, y - 230, 520, 30, '#e8e2d0', INK, 5, 8); for (const lx of [x - 230, x + 230]) line(g, lx, y - 200, lx, y, INK, 9);
  for (let i = 0; i < 5; i++) { const bx = x - 180 + i * 80; rect(g, bx - 16, y - 330, 32, 100, '#3f7a3a', INK, 4, 8); rect(g, bx - 8, y - 360, 16, 34, '#3f7a3a', INK, 3, 3); }
  ell(g, x + 170, y - 240, 70, 18, '#fbfbf7', INK, 4); for (let i = 0; i < 6; i++) circ(g, x + 130 + i * 15, y - 250, 9, '#b5651d', INK, 2); };
// tear drops on a phone screen (screen space)
const screenTears = (pts) => (g) => { for (const [x, y, r] of pts) { g.save(); g.globalAlpha = .75; ell(g, x, y, r, r * .8, 'rgba(180,220,255,.6)', 'rgba(255,255,255,.9)', 3); ell(g, x - r * .3, y - r * .3, r * .25, r * .18, 'rgba(255,255,255,.9)'); g.restore(); } };
// thumb at the bottom of a phone (screen space)
const thumb = (x, y) => (g) => { g.save(); g.translate(x, y); g.rotate(-.5); ell(g, 0, 0, 70, 150, '#f3e2d2', INK, 7); ell(g, 0, -95, 40, 36, 'rgba(255,255,255,.5)'); g.restore(); };
// pinky promise close-up (screen space)
const pinky = (g) => { for (const [s, c] of [[-1, '#c0392b'], [1, '#b39ddb']]) { g.save(); g.translate(540 + s * 170, 1180); g.scale(-s, 1); rect(g, 60, -90, 330, 180, c, INK, 8, 60); ell(g, 20, 0, 120, 100, '#f3e2d2', INK, 8); for (let i = 0; i < 3; i++) ell(g, -40 + i * 40, 70, 28, 34, '#f3e2d2', INK, 6); g.restore(); }
  curve(g, [[440, 1100], [540, 1020], [640, 1100]], '#f3e2d2', 46); curve(g, [[440, 1100], [540, 1020], [640, 1100]], INK, 6); text(g, '❤', 540, 900, 110, '#e05a7a'); };
// hospital blanket over a patient sitting up in bed (world space)
const blanket = (g) => { rect(g, -1230, -470, 1060, 200, '#a8c8d8', INK, 6, 30); for (let i = 0; i < 5; i++) line(g, -1150 + i * 200, -440, -1100 + i * 200, -300, 'rgba(0,0,0,.08)', 6); };
// flight booking screen
const booking = (g, w, h) => { rect(g, 0, 0, w, h, '#f5f7fb'); rect(g, 0, 0, w, h * .12, '#2f6fd6'); text(g, 'BOOKING CONFIRMED ✓', w / 2, h * .065, w * .06, '#fff', { w: 800 });
  text(g, 'MNL', w * .22, h * .25, w * .13, '#111', { w: 900 }); text(g, 'CEB', w * .78, h * .25, w * .13, '#111', { w: 900 }); text(g, '✈', w / 2, h * .25, w * .1, '#2f6fd6');
  text(g, 'Manila', w * .22, h * .31, w * .045, '#666', { w: 600 }); text(g, 'Cebu', w * .78, h * .31, w * .045, '#666', { w: 600 });
  rect(g, w * .08, h * .38, w * .84, h * .2, '#fff', '#dde', 3, w * .04); text(g, 'DEC 14 · 6:05 AM', w / 2, h * .44, w * .065, '#111', { w: 800 }); text(g, 'Passenger: MARK D.', w / 2, h * .51, w * .048, '#555', { w: 600 });
  text(g, '7th anniversary ❤', w / 2, h * .68, w * .06, '#e05a7a', { w: 800 }); };

const ANNIV = [{ meta: 'DEC 14 · 9:30 PM' }, { me: true, text: 'Happy 7th anniversary, mahal ko. Pitong taon na tayo. Kahit malayo ka, ikaw pa rin araw-araw. Mahal na mahal kita ❤' }, { seen: 'Seen 9:42 PM' }];
const SEENS = [{ meta: 'NOV 28' }, { me: true, text: 'Ella?' }, { seen: 'Seen' }, { me: true, text: 'Okay ka lang ba? Sagutin mo naman ako.' }, { seen: 'Seen' }, { me: true, text: 'Mahal, kahit "ok" lang.' }, { seen: 'Seen 2:13 AM' }];
const BREAK = [{ meta: 'DEC 15 · 1:47 AM' }, { me: true, text: "Kung ayaw mo na, sabihin mo na lang. Pagod na rin ako. Tapusin na natin 'to." }, { seen: 'Seen 1:47 AM' }];
const chat = (rows, o = {}) => SCREENS.msgr('Ella Reyes', rows, o);

export const SHOTS = {
  // ---------- SEQ 1 · HOOK ----------
  '1a': { set: 'bokeh', o: { seed: 4, cols: ['#7fa8ff', '#ff9f80', '#b39ddb'] }, cam: {}, ui: [{ x: 540, y: 960, w: 640, rot: -.03, screen: chat([...ANNIV.slice(0, 2), { seen: 'Seen 9:42 PM', red: true }], { sub: 'Active now' }) }],
    overlayAt: .45, overlay: (g) => { g.save(); g.strokeStyle = '#e74c3c'; g.lineWidth = 8; g.beginPath(); g.ellipse(728, 790, 120, 40, -.03, 0, Math.PI * 2); g.stroke(); g.restore(); } },
  '1b': { set: 'condo', o: { hh: 9, mm: 43 }, cam: { x: -560, y: -560, z: 2.3 }, chars: [
    { who: 'mark', x: -560, y: -120, s: 640, ex: 'sad', legs: 'sit', pose: 'phoneFace', hold: 'phone2', fx: ['tear1'] } ], lights: phoneGlow(-560, -520, 320) },
  '1c': { set: 'bokeh', o: { seed: 7, cols: ['#ff6a6a', '#7fa8ff', '#ff9f80'] }, cam: {}, ui: [{ x: 540, y: 960, w: 640, rot: .02, screen: SCREENS.dialog(chat(ANNIV), 'Block Ella Reyes?', "Hindi ka na niya mama-message o matatawagan sa Messenger.", 'Block', { press: true }) }],
    uiBefore: { at: .55, ui: [{ x: 540, y: 960, w: 640, rot: .02, screen: SCREENS.dialog(chat(ANNIV), 'Block Ella Reyes?', "Hindi ka na niya mama-message o matatawagan sa Messenger.", 'Block') }] } },

  // ---------- SEQ 2 · PITONG TAON (sepia) ----------
  '2a': { set: 'campus', o: {}, sepia: true, cam: { x: 0, y: -520, z: 1.15 }, dust: '#fff2c0', chars: [
    { who: 'markCollege', x: -230, y: 260, s: 640, ex: 'shock', pose: 'shrug', look: .6 }, { who: 'ellaCollege', x: 230, y: 280, s: 600, ex: 'happy', legs: 'kneel', pose: 'give', look: -1, flip: true } ],
    props: [{ y: 270, d: books(40, 300) }] },
  '2b': { set: 'street', o: { gate: false, trike: false }, sepia: true, rain: true, cam: { x: 0, y: -560, z: 1.45 }, chars: [
    { who: 'markCollege', x: -110, y: 200, s: 640, ex: 'smile', pose: 'holdUmb', hold: 'umbrella', look: .7 }, { who: 'ellaCollege', x: 140, y: 210, s: 600, ex: 'happy', pose: 'hold', look: -.8 } ] },
  '2c': { set: 'dagat', o: { sunX: 200, bangka: false }, sepia: true, cam: { x: 0, y: -520, z: 1.05 }, dust: '#fff2c0', chars: [
    { who: 'mark', x: -200, y: 300, s: 640, ex: 'soft', look: .8 }, { who: 'ellaG', x: 150, y: 310, s: 600, ex: 'happy', pose: 'point', look: .5 } ] },
  '2d': { set: 'sala', o: { bag: false, hh: 6, mm: 0 }, sepia: true, cam: { x: -60, y: -640, z: .95 }, dust: '#fff2c0', chars: [
    { who: 'nanayHome', x: 320, y: 300, s: 580, ex: 'happy', pose: 'reach', flip: true }, { who: 'mark', x: -40, y: 330, s: 600, ex: 'smile', legs: 'kneel', pose: 'reach', look: 1 },
    { who: 'ellaG', x: -420, y: 320, s: 580, ex: 'happy', pose: 'handChest' }, { who: 'bea', x: 640, y: 360, s: 520, ex: 'happy', pose: 'wave' } ] },
  '2e': { set: 'airport', o: { boarding: true }, sepia: true, cam: { x: -200, y: -700, z: .95 }, chars: [
    { who: 'mark', x: -280, y: 330, s: 640, ex: 'closedSad', pose: 'hug', look: 1 }, { who: 'ellaG', x: -120, y: 340, s: 600, ex: 'cry', pose: 'hug', flip: true }, { who: 'mourner1', x: 700, y: 200, s: 560, ex: 'neutral', pose: 'hold', hold: 'duffel' } ] },
  '2f': { set: 'airport', o: { boarding: true }, sepia: true, cam: { x: -200, y: -330, z: 1.75 }, chars: [
    { who: 'mark', x: -400, y: 300, s: 640, ex: 'soft', pose: 'reach', look: .8 }, { who: 'ellaG', x: 0, y: 310, s: 600, ex: 'soft', pose: 'reach', flip: true, fx: ['tear1'] } ],
    extra: (g) => { circ(g, -200, -150, 22, '#f3e2d2', INK, 5); text(g, '❤', -200, -300, 90, '#e05a7a'); } },

  // ---------- SEQ 3 · LONG DISTANCE ----------
  '3a': { split: ['3aTop', '3aBot'] },
  '3aTop': { set: 'condo', o: { hh: 9, mm: 5 }, cam: { x: -560, y: -560, z: 1.9 }, chars: [{ who: 'mark', x: -560, y: -120, s: 640, ex: 'happy', legs: 'sit', pose: 'phoneFace', hold: 'phone2' }], lights: phoneGlow(-560, -520, 300) },
  '3aBot': { set: 'kwarto', o: {}, cam: { x: -1000, y: -560, z: 1.9 }, chars: [{ who: 'ellaG', x: -1000, y: -120, s: 600, ex: 'happy', legs: 'sit', pose: 'phoneFace', hold: 'phone2' }], lights: phoneGlow(-1000, -500, 300) },
  '3b': { set: 'bokeh', o: { seed: 11, cols: ['#ffcf7a', '#ffb3c8', '#7fa8ff'] }, cam: {}, ui: [{ x: 540, y: 960, w: 640, rot: .02, screen: chat([{ meta: 'SEPT 12, 2024 · 7:02 AM' }, { text: 'Good morning, mahal! Kain ka na ha, wag puro kape 😘' }, { me: true, text: 'Good morning! Miss na kita' }, { text: 'Mas miss kita. Video call mamayang 9?' }, { me: true, text: 'Oo naman. 9 sharp ❤' }, { seen: 'Seen' }], { sub: 'Active now' }) }] },
  '3c': { set: 'office', o: { month: 'DISYEMBRE', marks: [14], markTxt: '❤' }, cam: { x: 0, y: -520, z: 1.25 }, chars: [
    { who: 'markWork', x: 0, y: 120, s: 640, ex: 'hopeful', legs: 'sit', pose: 'hold', hold: 'ringbox', look: .3 } ],
    ui: [{ x: 820, y: 1180, w: 300, rot: .06, screen: booking }] },
  '3d': { set: 'bokeh', o: { seed: 14 }, cam: {}, ui: [{ x: 540, y: 960, w: 640, rot: -.02, screen: chat([{ meta: 'NOV 20 · 10:31 PM' }, { text: "Mark, 'wag ka munang pumunta sa Dec. Busy ako sa school." }, { me: true, text: 'Ha? Bakit? Na-book ko na yung flight...' }, { me: true, text: 'Video call tayo? Please.' }, { seen: 'Seen 11:48 PM' }], { sub: 'Active 1h ago' }) }] },
  '3e': { set: 'kwarto', o: { meds: true, hair: true }, tint: '#8a86b0', cam: { x: -420, y: -520, z: 1.3 }, chars: [
    { who: 'ellaG', x: -620, y: -120, s: 600, ex: 'tired', legs: 'sit', pose: 'handMouth', look: .4 } ], lights: phoneGlow(-620, -420, 240) },
  '3f': { set: 'office', o: { month: 'NOBYEMBRE', marks: [] }, cam: { x: 100, y: -560, z: 1.3 }, chars: [
    { who: 'markWork', x: -60, y: 120, s: 640, ex: 'worried', legs: 'sit', pose: 'phoneFace', hold: 'phone2', look: .2 }, { who: 'jun', x: 330, y: 200, s: 640, ex: 'gossip', pose: 'pat', look: -1, flip: true } ] },
  '3g': { set: 'bokeh', o: { seed: 19, cols: ['#7fa8ff', '#9a8fd0', '#5a7bd0'] }, cam: {}, ui: [{ x: 540, y: 960, w: 640, rot: .03, screen: chat(SEENS, { sub: 'Active 5m ago' }) }] },

  // ---------- SEQ 4 · ANG ANIBERSARYO ----------
  '4a': { set: 'condo', o: { ring: true, ringOpen: true, hh: 9, mm: 30 }, cam: { x: 500, y: -540, z: 1.7 }, chars: [
    { who: 'mark', x: 380, y: 60, s: 640, ex: 'hopeful', legs: 'sit', pose: 'phoneFace', hold: 'phone2', look: -.3 } ], lights: phoneGlow(380, -440, 260) },
  '4b': { set: 'bokeh', o: { seed: 4, cols: ['#7fa8ff', '#ff9f80', '#b39ddb'] }, cam: {}, ui: [{ x: 540, y: 960, w: 640, rot: .02, screen: chat(ANNIV, { sub: 'Active now' }) }] },
  '4c': { set: 'condo', o: { ring: true, ringOpen: true, hh: 1, mm: 15 }, cam: { x: -480, y: -620, z: 1.7 }, chars: [
    { who: 'mark', x: -560, y: -120, s: 640, ex: 'hopeful', legs: 'sit', pose: 'phoneFace', hold: 'phone2' } ], lights: phoneGlow(-560, -520, 300),
    ui: [{ x: 800, y: 1250, w: 330, rot: .05, screen: chat(ANNIV, { typing: true, sub: 'Active now' }) }],
    uiBlink: { every: 1.3, ui: [{ x: 800, y: 1250, w: 330, rot: .05, screen: chat(ANNIV, { sub: 'Active now' }) }] } },
  '4d': { set: 'bokeh', o: { seed: 23, stops: [[0, '#140d1c'], [1, '#0a0810']], cols: ['#ffb3c8', '#b39ddb', '#7fa8ff'] }, cam: {}, ui: [{ x: 540, y: 900, w: 640, rot: -.02, screen: SCREENS.msgr('Mark ❤', ANNIV.map(r => r.me ? { text: r.text } : r.seen ? { meta: 'Nakita mo · 9:42 PM' } : r), { dark: true, av: '#c0392b', avTxt: 'M', sub: 'Active now', draft: 'Mark, may kailangan kang malam|' }) }],
    overlay: (g) => { screenTears([[420, 700, 30], [640, 980, 22], [360, 1240, 26]])(g); thumb(760, 1650)(g); } },
  '4e': { set: 'condo', o: { ring: true, hh: 1, mm: 30 }, cam: { x: -700, y: -700, z: 1.15 }, chars: [
    { who: 'mark', x: -700, y: 120, s: 660, ex: 'angry', pose: 'fists' } ] },

  // ---------- SEQ 5 · ANG PAGHIHIWALAY ----------
  '5a': { set: 'bokeh', o: { seed: 29, cols: ['#ff6a6a', '#7fa8ff', '#ff9f80'] }, cam: {}, ui: [{ x: 540, y: 960, w: 640, rot: .02, screen: chat(BREAK, { sub: 'Active now' }) }] },
  '5b': { set: 'bokeh', o: { seed: 31, stops: [[0, '#1a0b10'], [1, '#0b0b14']], cols: ['#ff6a6a', '#7f6aa8', '#ff9f80'] }, cam: {}, ui: [{ x: 540, y: 960, w: 640, rot: -.02, screen: chat(BREAK, { sub: '', blocked: 'Na-block mo si Ella Reyes.' }) }] },
  '5c': { set: 'condo', o: { photo: false, hh: 2, mm: 10 }, cam: { x: -560, y: -560, z: 1.6 }, chars: [
    { who: 'mark', x: -560, y: -120, s: 640, ex: 'closedSad', legs: 'sit', pose: 'hold', hold: 'ringbox' } ],
    ui: [{ x: 830, y: 1240, w: 320, rot: .06, screen: SCREENS.gallery('2,341', { sel: true, dialog: true }) }] },
  '5d': { set: 'street', o: { gate: false, trike: false }, cam: { x: -100, y: -560, z: 1.15 }, chars: [
    { who: 'neighbor1', x: -470, y: 120, s: 600, ex: 'happy', legs: 'sit', pose: 'cupR', hold: 'cup' }, { who: 'mark', x: -120, y: 160, s: 620, ex: 'soft', legs: 'sit', look: -.2 },
    { who: 'jun', x: 260, y: 150, s: 620, ex: 'smile', legs: 'sit', pose: 'pat', flip: true, look: -1 } ], props: [{ y: 330, d: inuman(-100, 330) }] },
  '5e': { set: 'condo', o: { photo: false, hh: 3, mm: 0 }, cam: { x: -800, y: -520, z: 1.5 }, chars: [
    { who: 'mark', x: -400, y: -440, s: 600, ex: 'sad', rot: -Math.PI / 2, pose: 'down', shadow: false } ],
    props: [{ y: -300, d: (g) => { rect(g, -760, -440, 560, 120, '#b8a8d0', INK, 6, 20); rect(g, -330, -362, 90, 34, '#151515', INK, 3, 8); } }] },

  // ---------- SEQ 6 · ANG TAWAG ----------
  '6a': { set: 'office', o: { month: 'ENERO', marks: [15] }, cam: { x: 150, y: -520, z: 1.2 }, chars: [
    { who: 'markWork', x: 0, y: 120, s: 640, ex: 'neutral', legs: 'sit', look: .6 } ],
    ui: [{ x: 850, y: 1180, w: 280, rot: .06, screen: SCREENS.call('+63 917 *** 4521', 'Cebu, Philippines') }] },
  '6b': { split: ['6bTop', '6bBot'] },
  '6bTop': { set: 'office', o: { month: 'ENERO' }, cam: { x: 0, y: -460, z: 2.0 }, chars: [{ who: 'markWork', x: 0, y: 120, s: 640, ex: 'worried', legs: 'sit', pose: 'phoneEar', hold: 'phone' }] },
  '6bBot': { set: 'hospital', o: { sign: 'ONCOLOGY WARD' }, cam: { x: -1100, y: -330, z: 1.9 }, chars: [{ who: 'bea', x: -1100, y: 100, s: 600, ex: 'cry', pose: 'phoneEar', hold: 'phone', flip: true }] },
  '6c': { set: 'hospital', o: { sign: 'ONCOLOGY WARD' }, cam: { x: -1100, y: -400, z: 2.2 }, chars: [
    { who: 'bea', x: -1100, y: 100, s: 600, ex: 'sob', pose: 'phoneEar', hold: 'phone', flip: true } ] },
  '6d': { set: 'office', o: { month: 'ENERO' }, cam: { x: 0, y: -480, z: 1.45 }, chars: [
    { who: 'cowork', x: 620, y: 60, s: 600, ex: 'worried', look: -1 }, { who: 'markWork', x: 0, y: 120, s: 640, ex: 'stunned', legs: 'sit', pose: 'dropCup' } ],
    props: [{ y: 400, d: (g) => { g.save(); g.translate(180, 380); g.rotate(.5); rect(g, -45, -22, 90, 44, '#151515', INK, 3, 8); g.restore(); } }] },
  '6e': { set: 'ward', o: { flowers: true }, cam: { x: -760, y: -600, z: 1.15 }, chars: [
    { who: 'bea', x: -480, y: 220, s: 560, ex: 'sad', legs: 'sit', look: -1, flip: true }, { who: 'ellaSick', x: -950, y: -330, s: 560, ex: 'soft', legs: 'sit', pose: 'phoneFace', hold: 'phone2', fx: ['tear1'] } ],
    props: [{ y: -290, d: (g) => blanket(g) }], lights: phoneGlow(-950, -700, 260),
    ui: [{ x: 560, y: 1450, w: 230, rot: .05, screen: SCREENS.msgr('Mark ❤', SEENS.map(r => r.me ? { text: r.text } : r.seen ? { meta: 'Nakita mo' } : r), { av: '#c0392b', avTxt: 'M', sub: 'Active now' }) }] },
  '6f': { set: 'ward', o: { night: true }, cam: { x: -950, y: -700, z: 2.0 }, chars: [
    { who: 'ellaSick', x: -950, y: -330, s: 560, ex: 'closedSad', legs: 'sit', pose: 'hug', hold: 'phone2', fx: ['tear1'] } ], props: [{ y: -290, d: (g) => blanket(g) }] },

  // ---------- SEQ 7 · CEBU ----------
  '7a': { set: 'airport', o: { boarding: true }, cam: { x: -60, y: -560, z: 1.2 }, chars: [
    { who: 'mourner3', x: 700, y: 160, s: 600, ex: 'neutral', pose: 'hold', hold: 'duffel' }, { who: 'mark', x: -120, y: 320, s: 640, ex: 'worried', legs: 'run', pose: 'reach', look: 1 } ] },
  '7b': { set: 'hospital', o: { sign: 'ONCOLOGY WARD' }, cam: { x: -600, y: -620, z: 1.1 }, chars: [
    { who: 'bea', x: -950, y: 100, s: 600, ex: 'sob', pose: 'handsMouth' }, { who: 'mark', x: -260, y: 220, s: 640, ex: 'worried', legs: 'run', pose: 'reach', flip: true } ] },
  '7c': { set: 'ward', o: { empty: true, flat: true }, cam: { x: -500, y: -700, z: .95 }, chars: [
    { who: 'mark', x: -120, y: 380, s: 660, ex: 'stunned', look: -1 } ] },
  '7d': { set: 'ward', o: { empty: true, phone: false }, cam: { x: -320, y: -560, z: 1.3 }, chars: [
    { who: 'bea', x: -560, y: 200, s: 580, ex: 'cry', pose: 'give', hold: 'phone' }, { who: 'mark', x: -60, y: 220, s: 640, ex: 'cry', pose: 'reach', flip: true, look: -1 } ] },
  '7e': { set: 'bokeh', o: { seed: 37, stops: [[0, '#2a2018'], [1, '#14100c']], cols: ['#ffcf7a', '#ffb070', '#ffe0a0'] }, cam: {}, ui: [{ x: 540, y: 960, w: 640, rot: -.02, screen: SCREENS.drafts([
    { t: 'Sorry kung hindi na ako makareply. Mahal na…', d: 'Ene 15 · 4:12 AM', hi: true }, { t: 'Mark, may kailangan kang malam', d: 'Dis 14' }, { t: 'Happy 7th, mahal. Sorry kung…', d: 'Dis 14' },
    { t: "Huwag mo akong kalimutan ha", d: 'Dis 2' }, { t: 'Sana kumain ka na', d: 'Nob 30' }, { t: 'Nanginginig na kamay ko, sorry', d: 'Nob 28' }, { t: 'Miss na miss na kita', d: 'Nob 21' }, { t: '… 214 pa', d: '' }]) }] },
  '7f': { set: 'bokeh', o: { seed: 41, stops: [[0, '#2a2018'], [1, '#14100c']], cols: ['#ffcf7a', '#ffb3c8', '#ffe0a0'] }, cam: {}, ui: [{ x: 540, y: 960, w: 640, rot: .02, screen: SCREENS.draft('Mark ❤', 'Sorry kung hindi na ako makareply.\n\nMahal na mahal kita.', { date: 'Enero 15 · 4:12 AM' }) }] },

  // ---------- SEQ 8 · ANG ARAL ----------
  '8a': { set: 'ward', o: { empty: true, phone: false }, cam: { x: -1000, y: -500, z: 1.3 }, chars: [
    { who: 'mark', x: -820, y: 200, s: 640, ex: 'sob', legs: 'kneel', pose: 'hug', hold: 'phone2' } ],
    props: [{ y: 150, d: ghost({ who: 'ellaG', x: -1180, y: 150, s: 620, ex: 'soft', pose: 'pat', alpha: .3 }) }] },
  '8b': { set: 'bokeh', o: { seed: 43, cols: ['#7fa8ff', '#ffcf7a', '#b39ddb'] }, cam: {}, ui: [{ x: 540, y: 960, w: 640, rot: -.02, screen: chat([...BREAK, { meta: 'Na-unblock mo si Ella Reyes · ENE 16' }, { me: true, text: 'Mahal din kita. Sorry kung hindi ako nagtanong.' }, { sent: 'Sent ✓' }], { sub: '' }) }] },
  '8c': { set: 'dagat', o: { sunX: 0, bangka: false }, cam: { x: 0, y: -700, z: .62 }, chars: [
    { who: 'mark', x: -60, y: 260, s: 560, ex: 'closedSad', legs: 'sit', pose: 'hold', hold: 'ringbox' } ],
    props: [{ y: -400, d: ghost({ who: 'ellaG', x: 260, y: -420, s: 900, ex: 'smile', pose: 'wave', alpha: .18 }) }] },
};

export const ORDER = ['1a', '1b', '1c', '2a', '2b', '2c', '2d', '2e', '2f', '3a', '3b', '3c', '3d', '3e', '3f', '3g', '4a', '4b', '4c', '4d', '4e', '5a', '5b', '5c', '5d', '5e', '6a', '6b', '6c', '6d', '6e', '6f', '7a', '7b', '7c', '7d', '7e', '7f', '8a', '8b', '8c'];

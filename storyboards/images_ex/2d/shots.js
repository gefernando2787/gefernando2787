// Shot list for "Ang Ex na Ikakasal" (≈3:00, 9:16). Each shot: set + set options (o), camera
// {x, y, z}, characters (x, y = feet, s = height px), optional phone UI / overlays / extras.
import { W, H, INK, FONT, SCREENS, drawChar, phoneUI, circ, ell, rect, line, curve, text, glow, lingrad, radgrad, poly, rng } from './gfx.js';

// ---------- helpers ----------
const notes = (pts) => (g) => { for (const [x, y, s, c] of pts) text(g, '♪', x, y, s, c || '#5a7bd0', { w: 900 }); };
const hearts = (pts) => (g) => { for (const [x, y, s] of pts) text(g, '❤', x, y, s, '#e86a8a'); };
const cupT = (x, y) => (g) => { rect(g, x - 26, y - 52, 52, 52, '#fbfbf7', INK, 4, 7); curve(g, [[x + 26, y - 42], [x + 44, y - 34], [x + 26, y - 16]], INK, 4); ell(g, x, y - 52, 26, 7, '#6a3a1a', INK, 3); };
// memory "ghost" of Jana (world space)
const ghost = (c) => (g) => { g.save(); g.filter = 'sepia(1) brightness(1.15)'; drawChar(g, { ...c, shadow: false, alpha: c.alpha ?? .3 }); g.restore(); };
// bench / chair seat under a sitting character with feet at (x, y), height s (world space)
const seat = (x, y, s, w = 260, col = '#8a5a2b') => (g) => { const top = y - s * .2; rect(g, x - w / 2, top, w, 30, col, INK, 5, 8); for (const dx of [-w / 2 + 25, w / 2 - 25]) line(g, x + dx, top + 30, x + dx, y, INK, 9); };
const towel = (x, y, w = 620) => (g) => { rect(g, x - w / 2, y - 30, w, 60, '#e86a8a', INK, 5, 10); for (let i = 1; i < 6; i++) line(g, x - w / 2 + i * w / 6, y - 30, x - w / 2 + i * w / 6, y + 30, 'rgba(255,255,255,.5)', 6); };
const phoneGlow = (x, y, r = 260) => (g) => glow(g, x, y, r, '#bcd8ff', .55);
const pen = (x, y, rot = 0, len = 120) => (g) => { g.save(); g.translate(x, y); g.rotate(rot); rect(g, -len / 2, -9, len, 18, '#2f6fd6', INK, 3, 8); rect(g, len / 2 - 4, -6, 16, 12, '#fbfbf7', INK, 2, 3); rect(g, -len / 2 + 14, -14, 40, 6, '#c9d6e6', INK, 2); g.restore(); };
const books = (x, y) => (g) => { [['#c0392b', 0], ['#2f6fd6', -36], ['#f2c94c', -72]].forEach(([c, dy], i) => rect(g, x - 90 + i * 8, y + dy - 36, 180 - i * 16, 36, c, INK, 4, 4)); };
// mortarboard on a head whose top is at (x, y)
const cap = (x, y, s = 1, tassel = '#f2c94c') => (g) => { g.save(); g.translate(x, y); g.scale(s, s); poly(g, [[-120, -10], [0, -55], [120, -10], [0, 35]], '#151a33', INK, 5); rect(g, -60, 5, 120, 40, '#151a33', INK, 4); line(g, 0, -10, 90, 20, tassel, 6); line(g, 90, 20, 90, 80, tassel, 8); g.restore(); };
// bridal veil behind a character (feet x, y, height s)
const veil = (x, y, s) => (g) => { g.save(); g.globalAlpha = .55; poly(g, [[x - s * .1, y - s * .97], [x + s * .1, y - s * .97], [x + s * .42, y - s * .02], [x - s * .42, y - s * .02]], '#ffffff', 'rgba(180,180,200,.9)', 4); g.restore(); circ(g, x, y - s * .985, s * .035, '#fbfbf7', INK, 3); };
const confetti = (seed, n = 40, y0 = -1400, y1 = -400) => (g) => { const r = rng(seed); for (let i = 0; i < n; i++) { g.save(); g.translate(-700 + r() * 1400, y0 + r() * (y1 - y0)); g.rotate(r() * 3); rect(g, -10, -5, 20, 10, ['#f2c94c', '#e86a8a', '#7fc8a8', '#7fa8ff'][i % 4]); g.restore(); } };
const tear = (x, y, s = 1) => (g) => { ell(g, x, y, 10 * s, 15 * s, '#9fd0ff', INK, 2); };
const box = (x, y) => (g) => { rect(g, x - 170, y - 160, 340, 160, '#c9a27a', INK, 5, 6); rect(g, x - 190, y - 190, 380, 40, '#b88f66', INK, 5, 6); text(g, 'ALAALA', x, y - 80, 34, '#6b4a2b', { w: 900 }); };

// ----- screen-space inserts (1080×1920) -----
const wood = (g) => { g.fillStyle = lingrad(g, 0, 0, 0, H, [[0, '#8a5a32'], [1, '#6b4226']]); g.fillRect(0, 0, W, H); for (let y = 40; y < H; y += 95) line(g, 0, y, W, y + 20, 'rgba(0,0,0,.12)', 4); const r = rng(5); for (let i = 0; i < 30; i++) ell(g, r() * W, r() * H, 40 + r() * 80, 6, 'rgba(0,0,0,.06)'); };
const lamp = (g, x = 300, y = 300) => glow(g, x, y, 900, '#ffd89a', .35);
const envelopeClosed = (g, x, y, rot) => { g.save(); g.translate(x, y); g.rotate(rot); g.shadowColor = 'rgba(0,0,0,.35)'; g.shadowBlur = 30; rect(g, -330, -220, 660, 440, '#fbf7ef', '#c9a033', 8, 10); g.shadowBlur = 0;
  line(g, -330, -220, 0, 40, '#c9a033', 5); line(g, 330, -220, 0, 40, '#c9a033', 5); circ(g, 0, 40, 60, '#b0303a', INK, 4); text(g, 'T&C', 0, 42, 40, '#f6d8a0', { w: 900 });
  text(g, 'Para kay JM', 0, 150, 40, '#8a6a2a', { w: 600 }); g.restore(); };
const invitationCard = (g, x, y, rot) => { g.save(); g.translate(x, y); g.rotate(rot); g.shadowColor = 'rgba(0,0,0,.35)'; g.shadowBlur = 30; rect(g, -360, -520, 720, 1040, '#fbf7ef', '#c9a033', 8, 12); g.shadowBlur = 0; rect(g, -320, -480, 640, 960, null, '#d8b860', 4, 8);
  text(g, '❦', 0, -400, 60, '#c9a033'); text(g, 'Kasama ang aming mga magulang,', 0, -300, 30, '#6a5a3a', { w: 500 }); text(g, 'inaanyayahan namin kayo', 0, -255, 30, '#6a5a3a', { w: 500 }); text(g, 'sa aming kasal', 0, -210, 30, '#6a5a3a', { w: 500 });
  text(g, 'Trish', 0, -90, 110, '#8a6a2a', { w: 800 }); text(g, '&', 0, 10, 60, '#c9a033', { w: 700 }); text(g, 'Carlo', 0, 110, 110, '#8a6a2a', { w: 800 });
  line(g, -200, 200, 200, 200, '#d8b860', 4); text(g, 'Sabado · Marso 28', 0, 260, 40, '#6a5a3a', { w: 700 }); text(g, '3:00 ng hapon', 0, 315, 34, '#6a5a3a', { w: 500 }); text(g, 'Parokya ng San Roque', 0, 380, 34, '#6a5a3a', { w: 600 }); text(g, '❦', 0, 440, 50, '#c9a033'); g.restore(); };
const stickyNote = (g, x, y, rot, lines) => { g.save(); g.translate(x, y); g.rotate(rot); g.shadowColor = 'rgba(0,0,0,.3)'; g.shadowBlur = 20; rect(g, -230, -170, 460, 340, '#fff3a8', null, 0, 4); g.shadowBlur = 0; lines.forEach((l, i) => text(g, l, 0, -90 + i * 75, 44, '#3a3a8a', { w: 600 })); g.restore(); };
const bigPen = (g, x, y, rot) => { g.save(); g.translate(x, y); g.rotate(rot); g.shadowColor = 'rgba(0,0,0,.35)'; g.shadowBlur = 16; rect(g, -260, -20, 520, 40, '#2f6fd6', INK, 4, 18); g.shadowBlur = 0; poly(g, [[260, -16], [320, 0], [260, 16]], '#fbfbf7', INK, 3); rect(g, -230, -32, 120, 12, '#c9d6e6', INK, 3, 4); text(g, 'Trish ❤', 40, 2, 24, '#fbfbf7', { w: 800 }); g.restore(); };
const notebook = (g, x, y, rot, closed = false) => { g.save(); g.translate(x, y); g.rotate(rot); g.shadowColor = 'rgba(0,0,0,.35)'; g.shadowBlur = 30;
  if (closed) { rect(g, -340, -440, 680, 880, '#c0603f', INK, 6, 14); g.shadowBlur = 0; rect(g, -150, -300, 300, 120, '#fbf7ef', INK, 4, 6); text(g, 'PLANO NATIN', 0, -240, 36, '#8a3a2a', { w: 900 }); g.restore(); return; }
  rect(g, -420, -560, 840, 1120, '#fbf8ef', INK, 6, 10); g.shadowBlur = 0; for (let i = 0; i < 16; i++) line(g, -400, -430 + i * 64, 400, -430 + i * 64, '#b8d0e8', 3); line(g, -300, -560, -300, 560, '#e8a0a0', 3);
  text(g, 'PLANO NATIN ❤', 30, -470, 58, '#8a3a2a', { w: 900 });
  [['1. Graduate — 2019 ✓', '#3a3a8a'], ['2. First job — 2020 ✓', '#3a3a8a'], ['3. Ipon para sa bahay', '#3a3a8a'], ['4. Aso! (si Mochi) 🐶', '#3a3a8a'], ['5. KASAL SA 30 💍', '#c0392b']].forEach(([t, c], i) => text(g, t, -260, -350 + i * 128, 46, c, { w: i === 4 ? 900 : 600, align: 'left' }));
  text(g, '— JM & Trish', 120, 360, 40, '#8a3a2a', { w: 600 }); text(g, '❤', 300, 440, 60, '#e86a8a'); g.restore(); };
// lock screen with the anniversary reminder
const lock = () => (g, w, h) => { g.fillStyle = lingrad(g, 0, 0, 0, h, [[0, '#f2b8a0'], [1, '#8a6aa8']]); g.fillRect(0, 0, w, h);
  g.save(); g.globalAlpha = .55; drawChar(g, { who: 'jm', x: w * .36, y: h * 1.05, s: h * .7, ex: 'happy', shadow: false }); drawChar(g, { who: 'trish', x: w * .68, y: h * 1.05, s: h * .66, ex: 'happy', shadow: false }); g.restore();
  text(g, 'Sabado, Marso 14', w / 2, h * .1, w * .05, '#fff', { w: 600 }); text(g, '7:02', w / 2, h * .2, w * .22, '#fff', { w: 700 });
  rect(g, w * .05, h * .32, w * .9, h * .1, 'rgba(255,255,255,.85)', null, 0, w * .05); text(g, '📅 CALENDAR · ngayon', w * .1, h * .345, w * .034, '#666', { w: 700, align: 'left' });
  text(g, 'Anniversary natin ❤ (7 years)', w * .1, h * .39, w * .05, '#111', { w: 800, align: 'left', maxW: w * .8 }); };
// Instagram-like story
const story = () => (g, w, h) => { g.fillStyle = lingrad(g, 0, 0, 0, h, [[0, '#fde2c8'], [1, '#f2a8b8']]); g.fillRect(0, 0, w, h);
  for (let i = 0; i < 3; i++) rect(g, w * (.03 + i * .32), h * .015, w * .3, h * .005, i < 2 ? '#fff' : 'rgba(255,255,255,.45)', null, 0, 3);
  circ(g, w * .1, h * .05, w * .045, '#7fc8a8', '#fff', 3); text(g, 'trish.santos', w * .18, h * .047, w * .04, '#fff', { w: 800, align: 'left' }); text(g, '2h', w * .48, h * .047, w * .035, 'rgba(255,255,255,.8)', { w: 600, align: 'left' });
  g.fillStyle = '#a8d8f0'; g.fillRect(w * .06, h * .14, w * .88, h * .62); g.save(); g.beginPath(); g.rect(w * .06, h * .14, w * .88, h * .62); g.clip(); circ(g, w * .5, h * .6, w * .9, '#f6c890');
  drawChar(g, { who: 'carlo', x: w * .36, y: h * .95, s: h * .7, ex: 'happy', shadow: false, look: .5 }); drawChar(g, { who: 'trish', x: w * .66, y: h * .95, s: h * .64, ex: 'happy', shadow: false, look: -.5 }); g.restore();
  rect(g, w * .2, h * .8, w * .6, h * .06, '#fff', null, 0, h * .03); text(g, 'my forever 🤍', w / 2, h * .83, w * .055, '#c0392b', { w: 800 }); text(g, '❤', w * .82, h * .2, w * .12, '#e86a8a');
  rect(g, w * .05, h * .92, w * .7, h * .05, null, 'rgba(255,255,255,.8)', 3, h * .025); text(g, 'Send message', w * .1, h * .945, w * .038, '#fff', { w: 500, align: 'left' }); };
const T = (rows, o = {}) => SCREENS.msgr('Trish 🌷', rows, { av: '#7fc8a8', avTxt: 'T', sub: 'Active now', ...o });
const MA = (rows, o = {}) => SCREENS.msgr('Mama ❤', rows, { av: '#e86a8a', avTxt: 'M', sub: 'Active now', ...o });
const NIGHT = { night: true, hh: 10, mm: 40 };

export const SHOTS = {
  // ---------- SEQ 1 · HOOK ----------
  '1a': { set: 'bokeh', o: {}, cam: {}, overlay: (g) => { wood(g); envelopeClosed(g, 380, 1300, -.12); phoneUI(g, 700, 700, 460, .1, lock(), { glow: false }); lamp(g); } },
  '1b': { set: 'unit', o: { calendar: true, hh: 7, mm: 5, sofa: false }, cam: { x: 200, y: -560, z: 1.7 }, chars: [
    { who: 'jmHome', x: 150, y: 80, s: 640, ex: 'stunned', pose: 'hold', hold: 'photo', look: 0 } ] },

  // ---------- SEQ 2 · ANG SIMULA ----------
  '2a': { set: 'campus', o: {}, cam: { x: 0, y: -520, z: 1.25 }, chars: [
    { who: 'jm', x: -200, y: 80, s: 620, ex: 'stunned', legs: 'sit', look: 1, pose: 'give' }, { who: 'trish', x: 190, y: 80, s: 580, ex: 'happy', legs: 'sit', look: -1, pose: 'reach', flip: true } ],
    props: [{ y: 79, d: seat(-200, 80, 620) }, { y: 79, d: seat(190, 80, 580) }, { y: 100, d: (g) => { rect(g, -460, -250, 900, 34, '#8a5a2b', INK, 5, 6); for (const x of [-430, 410]) line(g, x, -216, x, 90, INK, 10); books(-330, -250)(g); } }],
    extra: pen(0, -330, .2, 110) },
  '2b': { set: 'campus', o: {}, cam: { x: 30, y: -460, z: 2.3 }, props: [{ y: 79, d: seat(-150, 80, 620) }, { y: 79, d: seat(170, 80, 580) }], chars: [
    { who: 'jm', x: -150, y: 80, s: 620, ex: 'smile', legs: 'sit', look: 1 }, { who: 'trish', x: 170, y: 80, s: 580, ex: 'happy', legs: 'sit', look: -1, pose: 'handMouth' } ],
    extra: (g) => { hearts([[-60, -760, 50], [30, -830, 36]])(g); } },
  '2c': { set: 'kapihan', o: {}, cam: { x: 0, y: -500, z: 1.3 }, chars: [
    { who: 'jm', x: -120, y: 80, s: 620, ex: 'soft', legs: 'sit', look: 1 }, { who: 'trish', x: 150, y: 80, s: 580, ex: 'closed', legs: 'sit', look: -1, rot: -.22 } ],
    props: [{ y: 79, d: seat(-120, 80, 620, 220, '#7a5232') }, { y: 79, d: seat(150, 80, 580, 220, '#7a5232') }, { y: 60, d: (g) => { cupT(-200, -360)(g); books(150, -352)(g); } }],
    extra: (g) => text(g, 'z z', 330, -700, 44, '#6a5aa8', { w: 800 }) },
  '2d': { set: 'campus', o: {}, cam: { x: 0, y: -560, z: 1.3 }, chars: [
    { who: 'jmToga', x: -160, y: 80, s: 640, ex: 'happy', pose: 'waveBoth', look: .5 }, { who: 'trishToga', x: 170, y: 80, s: 600, ex: 'happy', pose: 'waveBoth', look: -.5 } ],
    props: [{ y: 81, d: cap(-160, -575, 1.05) }, { y: 81, d: cap(170, -535, 1) }], extra: confetti(3) },
  '2e': { set: 'bokeh', o: { seed: 7, stops: [[0, '#2a2e3a'], [1, '#121620']], cols: ['#7fc8a8', '#ffd6e8', '#f2c94c'] }, cam: {}, ui: [{ x: 540, y: 960, w: 640, rot: .02, screen: T([{ meta: 'LUN · 12:03 PM' }, { text: 'Kumain ka na? 🍱' }, { me: true, text: 'Oo na po, boss 😘' }, { text: 'Good. Love you, JM 🤍' }, { me: true, text: 'Love you more, Trish ❤' }]) }] },
  '2f': { set: 'bokeh', o: {}, cam: {}, overlay: (g) => { wood(g); notebook(g, 540, 900, -.04); bigPen(g, 640, 1600, -.35); lamp(g, 800, 300); } },

  // ---------- SEQ 3 · IKAW NA LANG MAG-SORRY ----------
  '3a': { set: 'unit', o: { ...NIGHT, table: true, tableX: -100, cold: true, candle: true, candleOut: true, sofa: false, doorOpen: true }, cam: { x: 380, y: -620, z: .92 }, chars: [
    { who: 'trishHome', x: 160, y: 100, s: 580, ex: 'angry', pose: 'hug', look: 1 }, { who: 'jmWork', x: 900, y: 60, s: 620, ex: 'tired', look: -1 } ] },
  '3b': { set: 'unit', o: { ...NIGHT, sofa: false }, cam: { x: 20, y: -560, z: 1.75 }, chars: [
    { who: 'jmWork', x: -200, y: 80, s: 640, ex: 'firm', pose: 'shrug', look: 1 }, { who: 'trishHome', x: 210, y: 80, s: 590, ex: 'angry', pose: 'fists', look: -1 } ] },
  '3c': { set: 'bokeh', o: { seed: 9, cols: ['#7fa8ff', '#9a8fd0', '#5a7bd0'] }, cam: {}, ui: [{ x: 540, y: 960, w: 640, rot: -.02, screen: T([
    { meta: 'ENE 12 · 11:48 PM' }, { text: 'Sorry na, ako na mali 🥺' }, { me: true, text: 'ok' }, { meta: 'PEB 3 · 1:15 AM' }, { text: 'Sorry na po. Bati na tayo? 🥺' }, { me: true, text: 'k' }, { meta: 'MAR 20 · 12:02 AM' }, { text: 'Sorry…' }, { text: 'Lagi na lang ako, JM.' }, { seen: 'Seen' }], { sub: 'Active 1h ago' }) }] },
  '3d': { set: 'unit', o: { ...NIGHT, sofaX: 0, pillow: true }, cam: { x: 0, y: -520, z: .98 }, chars: [
    { who: 'jmHome', x: -380, y: 60, s: 620, ex: 'firm', legs: 'sit', look: -1 }, { who: 'trishHome', x: 390, y: 60, s: 580, ex: 'sad', legs: 'sit', look: 1, hold: 'phone', pose: 'phoneFace' } ],
    extra: phoneGlow(390, -330, 200) },
  '3e': { set: 'unit', o: { ...NIGHT, sofaX: -500, bag: true, bagX: 720 }, cam: { x: 380, y: -580, z: 1.15 }, chars: [
    { who: 'jmHome', x: 60, y: 80, s: 640, ex: 'firm', pose: 'hug', look: 1 }, { who: 'trishHome', x: 500, y: 60, s: 590, ex: 'cry', look: -1 } ] },
  '3f': { set: 'unit', o: { ...NIGHT, hh: 2, mm: 15, sofaX: -100 }, cam: { x: -100, y: -500, z: 1.55 }, tint: '#2a3050', chars: [
    { who: 'jmHome', x: -100, y: 60, s: 620, ex: 'sad', legs: 'sit', pose: 'phoneFace', hold: 'phone' } ], extra: phoneGlow(-100, -330, 280) },

  // ---------- SEQ 4 · DALAWANG TAON ----------
  '4a': { set: 'office', o: { month: 'MARSO', marks: [14], markTxt: '❤', hh: 6, mm: 30 }, cam: { x: -700, y: -560, z: 1.45 }, tint: '#c8c0b0', chars: [
    { who: 'jmWorkSad', x: -700, y: 120, s: 620, ex: 'tired', look: 0 } ] },
  '4b': { set: 'bokeh', o: { seed: 13, cols: ['#f2a8b8', '#ffd6e8', '#f2c94c'] }, cam: {}, ui: [{ x: 540, y: 960, w: 640, rot: .02, screen: story() }] },
  '4c': { set: 'unit', o: { hh: 7, mm: 10, sofaX: -700, envelope: true, envX: 700, calendar: true }, cam: { x: 520, y: -540, z: 1.5 }, chars: [
    { who: 'jmHome', x: 380, y: 80, s: 640, ex: 'stunned', look: 1 } ] },
  '4d': { set: 'bokeh', o: {}, cam: {}, overlay: (g) => { wood(g); invitationCard(g, 470, 820, -.05); bigPen(g, 560, 1560, .25); stickyNote(g, 800, 1330, .12, ['Isinasauli ko na.', 'Sana makapunta ka.', '– T']); lamp(g); } },

  // ---------- SEQ 5 · ANG KASAL ----------
  '5a': { set: 'simbahan', o: { view: 'altar', pew: { x0: 100, x1: 1400, y: 300 } }, cam: { x: 200, y: -700, z: .95 }, chars: [
    { who: 'jmBarong', x: 560, y: 280, s: 620, ex: 'sad', legs: 'sit', look: -.5 } ] },
  '5b': { set: 'simbahan', o: { view: 'doors', pew: { x0: -1400, x1: -280, y: 200 } }, cam: { x: -100, y: -640, z: 1.0 }, chars: [
    { who: 'jmBarong', x: -500, y: 180, s: 600, ex: 'stunned', legs: 'sit', look: 1 }, { who: 'trishGown', x: 120, y: 100, s: 600, ex: 'smile', legs: 'walk', pose: 'hold', hold: 'flower' } ],
    props: [{ y: 99, d: veil(120, 100, 600) }] },
  '5c': { set: 'simbahan', o: { view: 'doors', pew: { x0: -1400, x1: 400, y: 200 } }, cam: { x: -120, y: -330, z: 2.1 }, chars: [
    { who: 'jmBarong', x: -200, y: 180, s: 620, ex: 'sad', legs: 'sit', look: .6 } ],
    extra: (g) => { tear(-150, -190)(g); ghost({ who: 'trish', x: 110, y: 160, s: 560, ex: 'happy', look: -1, pose: 'reach', flip: true, alpha: .32 })(g); } },
  '5d': { set: 'simbahan', o: { view: 'doors' }, cam: { x: 0, y: -400, z: 2.2 }, chars: [
    { who: 'trishGown', x: 0, y: 100, s: 620, ex: 'smile', look: -1, pose: 'hold', hold: 'flower' } ], props: [{ y: 99, d: veil(0, 100, 620) }] },
  '5e': { set: 'simbahan', o: { view: 'doors', pew: { x0: -1400, x1: 400, y: 200 } }, cam: { x: -200, y: -330, z: 2.4 }, chars: [
    { who: 'jmBarong', x: -200, y: 180, s: 620, ex: 'laughcry', legs: 'sit', look: .6 } ] },
  '5f': { set: 'simbahan', o: { view: 'altar', pew: { x0: -1600, x1: -200, y: 380 } }, cam: { x: -150, y: -700, z: .95 }, chars: [
    { who: 'carlo', x: 120, y: -380, s: 420, ex: 'happy', look: -1 }, { who: 'trishGown', x: -100, y: -370, s: 390, ex: 'happy', look: 1, pose: 'hold', hold: 'flower' },
    { who: 'jmBarong', x: -620, y: 360, s: 640, ex: 'soft', legs: 'sit', look: .5 } ], props: [{ y: -371, d: veil(-100, -370, 390) }] },

  // ---------- SEQ 6 · SALAMAT ----------
  '6a': { set: 'bokeh', o: { seed: 17, cols: ['#7fc8a8', '#ffd6e8', '#b39ddb'] }, cam: {}, ui: [{ x: 540, y: 960, w: 640, rot: -.02, screen: T([
    { meta: 'MAR 28 · 9:41 PM' }, { text: 'Salamat sa pagpunta, JM.' }, { text: 'Sana masaya ka rin. 🤍' }, { me: true, text: 'Congrats, Trish.' }, { me: true, text: 'Salamat sa pitong taon. 🙂' }, { sent: 'Sent' }]) }] },
  '6b': { set: 'unit', o: { ...NIGHT, hh: 10, mm: 5, sofaX: -150, photo: false }, cam: { x: -150, y: -520, z: 1.55 }, chars: [
    { who: 'jmBarong', x: -150, y: 60, s: 620, ex: 'soft', legs: 'sit', pose: 'hold' } ], extra: box(-150, 30) },

  // ---------- SEQ 7 · ANG ARAL ----------
  '7a': { set: 'dagat', o: { bangka: false, sunX: 0 }, cam: { x: 0, y: -520, z: 1.25 }, chars: [
    { who: 'jm', x: 0, y: 120, s: 640, ex: 'soft', look: 0 } ] },
  '7b': { set: 'bokeh', o: { seed: 23, stops: [[0, '#2a2030'], [1, '#120c1a']], cols: ['#f6b56a', '#ffd6e8', '#7fa8ff'] }, cam: {}, ui: [{ x: 540, y: 960, w: 640, rot: .02, screen: MA([
    { meta: 'NGAYON · 8:15 PM' }, { text: 'Ikaw na lang muna mag-sorry kay Papa, anak.' }, { me: true, text: 'Opo, Ma. Ako na po mauuna. ❤' }], { draft: 'Pa, sorry po kanina…|' }) }] },
};
export const ORDER = ['1a', '1b', '2a', '2b', '2c', '2d', '2e', '2f', '3a', '3b', '3c', '3d', '3e', '3f', '4a', '4b', '4c', '4d', '5a', '5b', '5c', '5d', '5e', '5f', '6a', '6b', '7a', '7b'];

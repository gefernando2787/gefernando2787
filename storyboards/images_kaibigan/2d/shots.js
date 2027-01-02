// Shot list for "Kaibigan" (≈3:00, 9:16). Each shot: set + set options (o), camera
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
// ----- phone screens -----
const L = (rows, o = {}) => SCREENS.msgr('Rica 🌻', rows, { av: '#f2a03c', avTxt: 'R', sub: 'Active now', ...o });
const JO = (rows, o = {}) => SCREENS.msgr('Ken', rows, { av: '#5fae6e', avTxt: 'K', sub: 'Active now', ...o });
// lock screen with one notification
const lockN = (time, date, from, msg) => (g, w, h) => { g.fillStyle = lingrad(g, 0, 0, 0, h, [[0, '#1b1a3a'], [1, '#3a2a5a']]); g.fillRect(0, 0, w, h);
  text(g, date, w / 2, h * .1, w * .05, '#fff', { w: 600 }); text(g, time, w / 2, h * .2, w * .22, '#fff', { w: 700 });
  rect(g, w * .05, h * .32, w * .9, h * .11, 'rgba(255,255,255,.88)', null, 0, w * .05); text(g, '💬 MESSENGER · ngayon', w * .1, h * .345, w * .034, '#666', { w: 700, align: 'left' });
  text(g, from, w * .1, h * .375, w * .045, '#111', { w: 800, align: 'left' }); text(g, msg, w * .1, h * .41, w * .04, '#222', { w: 500, align: 'left', maxW: w * .8 }); };
// missed calls list
const missed = (rows) => (g, w, h) => { rect(g, 0, 0, w, h, '#fff'); text(g, 'Recents', w * .06, h * .06, w * .08, '#111', { w: 800, align: 'left' }); line(g, 0, h * .1, w, h * .1, '#e4e6eb', 3);
  rows.forEach(([n, t], i) => { const y = h * .15 + i * h * .085; circ(g, w * .12, y, w * .055, '#f2a03c'); text(g, 'R', w * .12, y, w * .05, '#fff', { w: 800 }); text(g, n, w * .22, y - h * .012, w * .05, '#e0392b', { w: 800, align: 'left' });
    text(g, '✆ Missed call', w * .22, y + h * .022, w * .036, '#8a8d91', { w: 500, align: 'left' }); text(g, t, w * .94, y, w * .038, '#8a8d91', { w: 600, align: 'right' }); line(g, w * .22, y + h * .045, w, y + h * .045, '#eee', 2); }); };
// four photobooth frames
const strip = (g) => { g.save(); g.translate(540, 960); g.rotate(-.05); g.shadowColor = 'rgba(0,0,0,.35)'; g.shadowBlur = 30; rect(g, -260, -800, 520, 1600, '#fbfbf7', null, 0, 10); g.shadowBlur = 0;
  [['happy', 'happy', '#f6c6a8'], ['wacky', 'laughcry', '#a8d8f0'], ['smile', 'happy', '#f2e6a0'], ['happy', 'wacky', '#d8c8f0']].forEach(([a, b, c], i) => { const y = -770 + i * 370; rect(g, -230, y, 460, 340, c); g.save(); g.beginPath(); g.rect(-230, y, 460, 340); g.clip();
    drawChar(g, { who: 'mika', x: -90, y: y + 560, s: 520, ex: a, shadow: false, look: .4 }); drawChar(g, { who: 'lexa', x: 100, y: y + 560, s: 500, ex: b, shadow: false, look: -.4 }); g.restore(); });
  text(g, 'BEST FRIENDS ✌', 0, 735, 40, '#5a3a22', { w: 900 }); g.restore(); };
// helpline end card
const helpline = (g) => { g.fillStyle = lingrad(g, 0, 0, 0, H, [[0, '#1b2440'], [1, '#2e3a60']]); g.fillRect(0, 0, W, H); glow(g, 540, 700, 700, '#ffd89a', .25);
  text(g, '🤍', 540, 420, 140); text(g, 'Hindi ka nag-iisa.', 540, 620, 78, '#fff', { w: 800 }); text(g, 'Kung mabigat ang pinagdadaanan mo,', 540, 730, 44, '#d8e0f0', { w: 500 }); text(g, 'may handang makinig.', 540, 790, 44, '#d8e0f0', { w: 500 });
  rect(g, 120, 900, 840, 560, 'rgba(255,255,255,.1)', 'rgba(255,255,255,.5)', 4, 40); text(g, 'NCMH Crisis Hotline · 24/7', 540, 990, 46, '#ffd89a', { w: 800 });
  text(g, '1553', 540, 1130, 130, '#fff', { w: 900 }); text(g, 'Globe/TM: 0917-899-8727', 540, 1270, 44, '#fff', { w: 600 }); text(g, 'Smart/Sun/TNT: 0908-639-2672', 540, 1340, 44, '#fff', { w: 600 });
  text(g, 'Kausapin ang kaibigan, pamilya, o isang propesyonal.', 540, 1580, 36, '#b8c4d6', { w: 500 }); };
const NIGHT = { hair: false };

export const SHOTS = {
  // ---------- SEQ 1 · HOOK ----------
  '1a': { set: 'bokeh', o: { seed: 4, stops: [[0, '#0b0f24'], [1, '#1b1a3a']], cols: ['#7fa8ff', '#b39ddb', '#f2a03c'] }, cam: {}, ui: [{ x: 540, y: 960, w: 640, rot: -.03, screen: lockN('2:03', 'Martes, Setyembre 10', 'Rica 🌻', 'Best, gising ka pa ba? Need ko ng kausap ngayon.') }] },
  '1b': { set: 'kwarto', o: { ...NIGHT }, cam: { x: -1130, y: -480, z: 1.7 }, tint: '#7f88c0', chars: [
    { who: 'mikaHome', x: -820, y: -440, s: 540, ex: 'tired', rot: -Math.PI / 2, pose: 'phoneFace', hold: 'phone', shadow: false } ], extra: phoneGlow(-1180, -600, 260) },

  // ---------- SEQ 2 · SI RICA ----------
  '2a': { set: 'campus', o: {}, cam: { x: 1000, y: -480, z: 1.35 }, chars: [
    { who: 'mikaSchool', x: 860, y: -10, s: 600, ex: 'laughcry', legs: 'sit', look: 1 }, { who: 'lexaSchool', x: 1130, y: -10, s: 590, ex: 'laughcry', legs: 'sit', look: -1, pose: 'waveBoth' } ] },
  '2b': { set: 'kapihan', o: {}, cam: { x: 0, y: -500, z: 1.4 }, chars: [
    { who: 'mika', x: -170, y: 80, s: 600, ex: 'happy', legs: 'sit', look: 1, pose: 'handMouth' }, { who: 'lexa', x: 170, y: 80, s: 590, ex: 'wacky', legs: 'sit', look: -1, pose: 'touchUp' } ],
    props: [{ y: 79, d: seat(-170, 80, 600, 220, '#7a5232') }, { y: 79, d: seat(170, 80, 590, 220, '#7a5232') }, { y: 60, d: (g) => { cupT(-60, -360)(g); cupT(60, -360)(g); } }] },
  '2c': { set: 'bokeh', o: {}, cam: {}, overlay: (g) => { wood(g); strip(g); lamp(g, 800, 300); } },
  '2d': { set: 'campus', o: {}, cam: { x: 950, y: -460, z: 1.5 }, chars: [
    { who: 'lexaSchool', x: 1080, y: -10, s: 590, ex: 'sad', legs: 'sit', look: -.2 }, { who: 'mikaSchool', x: 640, y: 60, s: 600, ex: 'worried', look: 1 } ] },
  '2e': { set: 'bokeh', o: { seed: 7, stops: [[0, '#141a30'], [1, '#0b0f20']], cols: ['#7fa8ff', '#9a8fd0', '#f2a03c'] }, cam: {}, ui: [{ x: 540, y: 960, w: 640, rot: .02, screen: L([
    { meta: 'AGO 21 · 1:12 AM' }, { text: 'Best, ang bigat ng pakiramdam ko 😔' }, { me: true, text: 'huy bakit na naman' }, { meta: 'AGO 29 · 1:47 AM' }, { text: 'Sorry ha, ako na naman.' }, { text: 'Parang wala akong nagagawang tama.' }, { me: true, text: 'matulog ka na lang best' }, { meta: 'SEP 5 · 2:30 AM' }, { text: 'Gising ka pa? 🥺' }]) }] },
  '2f': { set: 'kwarto', o: { ...NIGHT }, cam: { x: -1130, y: -480, z: 1.5 }, tint: '#7f88c0', chars: [
    { who: 'mikaHome', x: -820, y: -440, s: 540, ex: 'tired', rot: -Math.PI / 2, pose: 'touchUp', shadow: false } ],
    extra: (g) => { rect(g, -1480, -600, 300, 120, '#fbfbf7', INK, 5, 50); books(-200, -470)(g); } },

  // ---------- SEQ 3 · ANG GABING 'YON ----------
  '3a': { set: 'bokeh', o: { seed: 9, stops: [[0, '#0b0f24'], [1, '#1b1a3a']], cols: ['#7fa8ff', '#9a8fd0'] }, cam: {}, ui: [{ x: 540, y: 960, w: 640, rot: -.02, screen: L([
    { meta: 'SEP 10 · 2:03 AM' }, { text: 'Best, gising ka pa ba? Need ko ng kausap ngayon.' }, { text: 'Nandiyan ka pa ba? Gusto ko lang mailabas lahat ng sama ng loob ko ngayon.' }], { typing: true }) }] },
  '3b': { set: 'kwarto', o: { ...NIGHT }, cam: { x: -1250, y: -480, z: 2.3 }, tint: '#7f88c0', chars: [
    { who: 'mikaHome', x: -820, y: -440, s: 540, ex: 'angry', rot: -Math.PI / 2, pose: 'phoneFace', hold: 'phone', shadow: false } ], extra: phoneGlow(-1180, -600, 220) },
  '3c': { set: 'bokeh', o: { seed: 9, stops: [[0, '#0b0f24'], [1, '#1b1a3a']], cols: ['#7fa8ff', '#9a8fd0'] }, cam: {}, ui: [{ x: 540, y: 960, w: 640, rot: .02, screen: L([
    { meta: 'SEP 10 · 2:03 AM' }, { text: 'Nandiyan ka pa ba? Gusto ko lang mailabas lahat ng sama ng loob ko ngayon.' },
    { me: true, text: 'Alas dos na ng umaga. Maawa ka naman sa’kin. May klase pa ako bukas. Tama na muna drama, okay? Itulog mo na lang ’yan.' }, { seen: 'Seen 2:06 AM' }]) }] },
  '3d': { set: 'bokeh', o: { seed: 11, stops: [[0, '#0b0f24'], [1, '#1b1a3a']], cols: ['#7fa8ff', '#9a8fd0'] }, cam: {}, ui: [{ x: 540, y: 960, w: 640, rot: -.02, screen: L([
    { me: true, text: 'Alas dos na ng umaga. Maawa ka naman sa’kin. May klase pa ako bukas. Tama na muna drama, okay? Itulog mo na lang ’yan.' }, { meta: '2:15 AM' }, { me: true, text: 'Good night, best! 😴' }, { text: 'Good night din, best. 🤍' }]) }] },
  '3e': { set: 'kwarto', o: { ...NIGHT }, cam: { x: -1000, y: -500, z: 1.3 }, tint: '#6a70a8', chars: [
    { who: 'mikaHome', x: -820, y: -440, s: 540, ex: 'closed', rot: -Math.PI / 2, shadow: false } ],
    extra: (g) => { rect(g, -760, -360, 110, 30, '#151515', INK, 3, 6); glow(g, -705, -350, 160, '#bcd8ff', .7); for (const s of [-1, 1]) { line(g, -705 + s * 80, -380, -705 + s * 110, -410, '#bcd8ff', 5); line(g, -705 + s * 85, -350, -705 + s * 120, -350, '#bcd8ff', 5); } } },

  // ---------- SEQ 4 · KINAUMAGAHAN ----------
  '4a': { set: 'classroom', o: { papers: true }, cam: { x: 300, y: -620, z: .85 }, chars: [
    { who: 'mikaSchool', x: 470, y: 260, s: 560, ex: 'worried', legs: 'sit', look: -.6 }, { who: 'jo', x: 350, y: 0, s: 540, ex: 'neutral', legs: 'sit', look: -.3 }, { who: 'carlo', x: 1000, y: 0, s: 540, ex: 'neutral', legs: 'sit', look: -.3 }, { who: 'bea', x: -180, y: 260, s: 540, ex: 'neutral', legs: 'sit', look: .3 } ] },
  '4b': { set: 'hallway', o: {}, cam: { x: 0, y: -540, z: 1.5 }, chars: [
    { who: 'mikaSchool', x: 0, y: 80, s: 620, ex: 'worried', pose: 'phoneEar', hold: 'phone', look: .3 } ] },
  '4c': { set: 'bokeh', o: { seed: 13, cols: ['#7fa8ff', '#f2a03c'] }, cam: {}, ui: [{ x: 540, y: 960, w: 640, rot: .02, screen: SCREENS.call('Rica 🌻', 'Calling…', { icon: '🌻' }) }] },
  '4d': { split: ['4dTop', '4dBot'] },
  '4dTop': { set: 'hallway', o: {}, cam: { x: 0, y: -380, z: 1.9 }, chars: [{ who: 'mikaSchool', x: 0, y: 80, s: 620, ex: 'worried', pose: 'phoneEar', hold: 'phone', look: .3 }] },
  '4dBot': { set: 'unit', o: { photo: false, sofaX: 0 }, cam: { x: 0, y: -380, z: 1.9 }, tint: '#9aa0b8', chars: [{ who: 'titaL', x: 0, y: 60, s: 600, ex: 'cry', legs: 'sit', pose: 'phoneEar', hold: 'phone', look: -.3 }] },
  '4e': { set: 'unit', o: { photo: false, sofaX: 0 }, cam: { x: 0, y: -380, z: 2.3 }, tint: '#8a90a8', chars: [{ who: 'titaL', x: 0, y: 60, s: 600, ex: 'sob', legs: 'sit', pose: 'phoneEar', hold: 'phone', look: 0 }] },

  // ---------- SEQ 5 · ANG MGA HINDI KO NAKITA ----------
  '5a': { set: 'hallway', o: {}, cam: { x: 0, y: -420, z: 2.4 }, tint: '#b0b4c0', chars: [
    { who: 'mikaSchool', x: 0, y: 80, s: 620, ex: 'stunned', pose: 'down', look: 0 } ], props: [{ y: 120, d: (g) => { g.save(); g.translate(160, 100); g.rotate(.4); rect(g, -45, -22, 90, 44, '#151515', INK, 3, 8); g.restore(); } }] },
  '5b': { set: 'hallway', o: {}, cam: { x: 0, y: -560, z: 1.0 }, tint: '#c0c4cc', chars: [
    { who: 'mikaSchool', x: -420, y: 260, s: 680, ex: 'stunned', look: 1 } ], extra: ghost({ who: 'lexaSchool', x: 380, y: -40, s: 470, ex: 'happy', look: -1, alpha: .35 }) },
  '5c': { set: 'bokeh', o: { seed: 15, stops: [[0, '#1a1420'], [1, '#0c0a12']], cols: ['#e0392b', '#7fa8ff'] }, cam: {}, ui: [{ x: 540, y: 960, w: 640, rot: -.02, screen: missed([['Rica 🌻', '2:21 AM'], ['Rica 🌻', '2:24 AM'], ['Rica 🌻', '2:30 AM'], ['Rica 🌻', '2:31 AM']]) }] },
  '5d': { set: 'bokeh', o: { seed: 17, stops: [[0, '#1a1420'], [1, '#0c0a12']], cols: ['#7fa8ff', '#9a8fd0'] }, cam: {}, ui: [{ x: 540, y: 960, w: 640, rot: .02, screen: L([
    { meta: '2:15 AM' }, { me: true, text: 'Good night, best! 😴' }, { text: 'Good night din, best. 🤍' }, { meta: '2:33 AM' }, { text: 'Hindi ko na kaya.', hi: true }], { sub: 'Active 9h ago' }) }], uiBefore: { at: .6, ui: [{ x: 540, y: 960, w: 640, rot: .02, screen: L([{ meta: '2:15 AM' }, { me: true, text: 'Good night, best! 😴' }, { text: 'Good night din, best. 🤍' }], { sub: 'Active 9h ago' }) }] } },
  '5e': { set: 'hallway', o: {}, cam: { x: 0, y: -380, z: 1.6 }, tint: '#9aa0b0', chars: [
    { who: 'mikaSchool', x: 0, y: 80, s: 600, ex: 'sob', legs: 'sit', pose: 'hug', look: 0 } ] },

  // ---------- SEQ 6 · PAGKATAPOS ----------
  '6a': { set: 'classroom', o: { flowers: 6, board: 'Rica 🌻', board2: 'Mahal ka namin.' }, cam: { x: -620, y: -600, z: 1.15 }, tint: '#d0ccc0', chars: [
    { who: 'mikaSchool', x: -380, y: 300, s: 560, ex: 'sad', pose: 'give', hold: 'flower', look: -1 } ] },
  '6b': { set: 'kwarto', o: { ...NIGHT }, cam: { x: -1130, y: -480, z: 1.6 }, tint: '#7f88c0', chars: [
    { who: 'mikaHome', x: -820, y: -440, s: 540, ex: 'soft', rot: -Math.PI / 2, pose: 'phoneFace', hold: 'phone', shadow: false } ], extra: phoneGlow(-1180, -600, 260) },
  '6c': { set: 'bokeh', o: { seed: 19, stops: [[0, '#141a30'], [1, '#0b0f20']], cols: ['#7fa8ff', '#5fae6e', '#ffd89a'] }, cam: {}, ui: [{ x: 540, y: 960, w: 640, rot: -.02, screen: JO([
    { meta: 'NOB 3 · 2:07 AM' }, { text: 'gising ka pa? ang bigat lang ng araw ko' }, { me: true, text: 'Gising pa ako. 🤍' }, { me: true, text: 'Kwentuhan tayo? Tawag ako?' }]) }] },

  // ---------- SEQ 7 · ANG ARAL ----------
  '7a': { set: 'campus', o: {}, cam: { x: 1000, y: -480, z: 1.35 }, chars: [
    { who: 'jo', x: 1130, y: -10, s: 590, ex: 'sad', legs: 'sit', look: -1 }, { who: 'mikaSchool', x: 860, y: -10, s: 600, ex: 'soft', legs: 'sit', look: 1, pose: 'pat' } ] },
  '7b': { set: 'bokeh', o: {}, cam: {}, overlay: helpline },
};
export const ORDER = ['1a', '1b', '2a', '2b', '2c', '2d', '2e', '2f', '3a', '3b', '3c', '3d', '3e', '4a', '4b', '4c', '4d', '4e', '5a', '5b', '5c', '5d', '5e', '6a', '6b', '6c', '7a', '7b'];

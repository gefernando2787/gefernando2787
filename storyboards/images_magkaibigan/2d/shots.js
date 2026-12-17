// Shot list for "Magkaibigan" (≈3:00, 9:16). Each shot: set + set options (o), camera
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
// ----- props -----
const bread = (x, y, s = 1) => (g) => { g.save(); g.translate(x, y); g.scale(s, s); ell(g, 0, 0, 46, 30, '#d9a35a', INK, 4); curve(g, [[-24, -10], [0, -18], [24, -10]], 'rgba(255,255,255,.4)', 4); g.restore(); };
const sunset = (g) => { g.save(); g.globalCompositeOperation = 'multiply'; g.fillStyle = 'rgba(255,170,110,.35)'; g.fillRect(0, 0, W, H); g.restore(); glow(g, 860, 520, 520, '#ffb36b', .55); };
const halalSign = (x, y, txt = 'Para kay Nico 🤍', sub = 'manok · walang baboy') => (g) => { rect(g, x - 150, y - 110, 300, 110, '#fffdf3', INK, 4, 10); text(g, txt, x, y - 70, 30, '#2f6f5a', { w: 800 }); text(g, sub, x, y - 30, 24, '#6b5a4a', { w: 600 }); };
const dodolTray = (x, y) => (g) => { ell(g, x, y, 170, 40, '#c9a27a', INK, 5); for (let i = 0; i < 7; i++) rect(g, x - 120 + (i % 4) * 62, y - 34 - Math.floor(i / 4) * 30, 54, 26, '#5a2e1a', INK, 3, 5); };
const dodolBox = (x, y, s = 1) => (g) => { g.save(); g.translate(x, y); g.scale(s, s); rect(g, -90, -80, 180, 80, '#f2c94c', INK, 5, 6); rect(g, -90, -80, 180, 22, '#2f6f5a', INK, 4, 6); text(g, 'DODOL', 0, -32, 30, '#5a2e1a', { w: 900 }); g.restore(); };
const bags = (x, y) => (g) => { rect(g, x - 70, y - 120, 140, 120, '#5a6b8a', INK, 5, 14); rect(g, x + 80, y - 90, 110, 90, '#8e3b5e', INK, 5, 12); rect(g, x - 220, y - 100, 130, 100, '#c9a27a', INK, 5, 8); };
const listPaper = (x, y) => (g) => { g.save(); g.translate(x, y); g.rotate(-.05); rect(g, -150, -200, 300, 200, '#fffdf3', INK, 4, 6); ['ENTOURAGE', 'Maid of honor: Bea ✓', 'Ninong/Ninang ✓', 'Best man: ?'].forEach((t, i) => text(g, t, -130, -170 + i * 44, i ? 22 : 24, i === 3 ? '#c0392b' : '#333', { w: i ? 600 : 900, align: 'left' })); g.restore(); };
// screen-space note from Inay inside the dodol box
const inayNote = (g) => { g.fillStyle = lingrad(g, 0, 0, 0, H, [[0, '#6b4226'], [1, '#4a2d18']]); g.fillRect(0, 0, W, H); glow(g, 300, 300, 900, '#ffd89a', .3);
  g.save(); g.translate(540, 1000); g.rotate(-.04); g.shadowColor = 'rgba(0,0,0,.35)'; g.shadowBlur = 30; rect(g, -330, -360, 660, 560, '#fffdf3'); g.shadowBlur = 0;
  ['Para kay Ben,', '', 'Ang anak kong', 'hindi ko iniluwal,', 'pero lagi kong', 'pinaglulutuan. 🤍', '', '— Inay'].forEach((t, i) => text(g, t, -270, -290 + i * 62, 44, '#2a2a2a', { w: i === 7 ? 800 : 500, align: 'left', f: 'Georgia, serif' }));
  g.restore(); dodolBox(540, 1560, 2.2)(g); };
// light community-group post
const groupPost = (g, w, h) => { rect(g, 0, 0, w, h, '#f0f2f5'); rect(g, 0, 0, w, h * .07, '#fff'); text(g, 'Mga Taga-Lanao 🤝', w * .5, h * .036, w * .045, '#111', { w: 800 });
  rect(g, w * .04, h * .1, w * .92, h * .7, '#fff', '#dcdad5', 2, 14); circ(g, w * .13, h * .14, w * .05, '#8e3b5e'); text(g, 'Dodol ni Inay', w * .22, h * .13, w * .04, '#111', { w: 800, align: 'left' }); text(g, '2h · Marawi', w * .22, h * .155, w * .03, '#666', { w: 500, align: 'left' });
  ['Bukas na ulit ang tindahan namin! 🤍', 'Salamat sa lahat ng tumulong', 'sa muling pagbangon.'].forEach((t, i) => text(g, t, w * .08, h * .2 + i * h * .03, w * .036, '#222', { w: 500, align: 'left' }));
  rect(g, w * .08, h * .3, w * .84, h * .42, '#f6e6c8', null, 0, 10); g.save(); g.beginPath(); g.rect(w * .08, h * .3, w * .84, h * .42); g.clip();
  rect(g, w * .08, h * .3, w * .84, h * .12, '#2f6f5a'); text(g, 'DODOL NI INAY', w * .5, h * .36, w * .06, '#f2c94c', { w: 900 });
  drawChar(g, { who: 'inay', x: w * .38, y: h * .78, s: w * .62, ex: 'happy', shadow: false, pose: 'waveBoth' }); drawChar(g, { who: 'nico', x: w * .68, y: h * .8, s: w * .62, ex: 'smile', shadow: false, look: -1 }); g.restore();
  text(g, '👍❤️ 312 · 48 comments', w * .08, h * .76, w * .032, '#666', { w: 500, align: 'left' }); };
const chatNico = (rows, o = {}) => SCREENS.msgr('Nico', rows, { av: '#2f6f5a', avTxt: 'N', sub: o.sub || 'Messenger', draft: o.draft });

const B = {
  // ---------- SEQ 1 · HOOK ----------
  '1a': { set: 'simbahan', o: { view: 'altar', pew: { x0: -1400, x1: 1400, y: 300 } }, cam: { x: 0, y: -600, z: 1.1 }, chars: [
    { who: 'benIBarong', x: -160, y: 100, s: 640, ex: 'worried', look: 1 }, { who: 'anaGown', x: 260, y: 120, s: 600, ex: 'soft', look: -1, pose: 'hold', hold: 'flower' } ], props: [{ y: 119, d: veil(260, 120, 600) }] },
  '1b': { set: 'bokeh', o: { seed: 3, cols: ['#2f6f5a', '#f2c94c', '#7fa8ff'] }, cam: {}, ui: [{ x: 540, y: 960, w: 640, rot: -.02, screen: chatNico([{ meta: 'Okt 2, 9:14 PM' }, { me: true, text: 'Pre… si Ben ’to.' }, { me: true, text: 'Ikakasal na ako. Ikaw lang ang naisip kong best man.' }, { seen: 'Seen 9:15 PM' }]) }] },

  // ---------- SEQ 2 · ILIGAN, 2003 ----------
  '2a': { set: 'classroom', o: { board: 'Grade 3 · 2003', papers: false }, cam: { x: 0, y: -480, z: 1.35 }, extra: bread(-150, -330), chars: [
    { who: 'benKidI', x: -260, y: 160, s: 500, ex: 'happy', pose: 'give', look: 1 }, { who: 'nicoKid', x: 230, y: 160, s: 500, ex: 'soft', look: -1, pose: 'handChest' } ] },
  '2b': { set: 'yard', o: {}, warm: true, cam: { x: 0, y: -420, z: 1.45 }, overlay: sunset, props: [{ y: 59, d: seat(0, 60, 480, 560) }], extra: (g) => { bread(-300, -150, .8)(g); bread(300, -150, .8)(g); }, chars: [
    { who: 'benKidI', x: -170, y: 60, s: 480, ex: 'happy', legs: 'sit', pose: 'hold', look: 1 }, { who: 'nicoKid', x: 170, y: 60, s: 480, ex: 'happy', legs: 'sit', pose: 'hold', look: -1 } ] },
  '2c': { set: 'salaFam', o: { year: 2004, era: 'old', rocker: false, tripod: false, wallPhotos: 0 }, cam: { x: 150, y: -560, z: 1.0 }, extra: halalSign(150, -60), chars: [
    { who: 'tatayB', x: -420, y: 40, s: 640, ex: 'happy', look: 1 }, { who: 'nanayB', x: -60, y: 60, s: 600, ex: 'happy', pose: 'give', look: 1 },
    { who: 'nicoKid', x: 360, y: 200, s: 460, ex: 'stunned', look: -1 }, { who: 'benKidI', x: 640, y: 220, s: 460, ex: 'happy', pose: 'waveBoth', look: -1 } ] },
  '2d': { set: 'kusina', o: { party: true }, cam: { x: 0, y: -520, z: 1.25 }, extra: dodolTray(-40, -200), chars: [
    { who: 'inayYoung', x: -320, y: 100, s: 620, ex: 'happy', pose: 'give', look: 1 }, { who: 'benKidI', x: 120, y: 180, s: 470, ex: 'laughcry', pose: 'handMouth', look: -1 }, { who: 'nicoKid', x: 420, y: 200, s: 470, ex: 'happy', look: -1 } ] },
  '2e': { set: 'campus', o: {}, cam: { x: 0, y: -520, z: 1.3 }, chars: [
    { who: 'benITeen', x: -200, y: 120, s: 600, ex: 'laughcry', pose: 'point', look: 1 }, { who: 'nicoTeen', x: 220, y: 120, s: 600, ex: 'happy', pose: 'pat', look: -1, flip: true } ] },

  '2f': { set: 'burol2', o: { chairs: false, name: 'ROMEO DELA CRUZ', years: '1958 – 2014' }, tint: '#b8b0c8', cam: { x: 0, y: -520, z: 1.35 }, props: [{ y: 59, d: seat(0, 60, 560, 640, '#6b5a4a') }], chars: [
    { who: 'benIBlack', x: -170, y: 60, s: 560, ex: 'sad', legs: 'sit', look: .5 }, { who: 'nicoBlack', x: 170, y: 60, s: 560, ex: 'soft', legs: 'sit', look: -1, pose: 'pat' } ] },

  // ---------- SEQ 3 · MAYO 2017 ----------
  '3a': { set: 'bokeh', o: { seed: 7, stops: [[0, '#141a30'], [1, '#0b0f20']], cols: ['#7fa8ff', '#5a6b8a'] }, cam: {}, ui: [{ x: 540, y: 960, w: 640, rot: .02, screen: chatNico([{ meta: 'Mayo 23, 2017 · 6:40 PM' },
    { text: 'Pre, aalis muna kami. Lilikas daw kami.' }, { text: 'Huwag kang mag-alala. Okay kami.' }, { me: true, text: 'Ingat kayo, pre. Text ka pagdating n’yo, ha?' }, { sent: 'Sent' }]) }] },
  '3b': { set: 'street', o: {}, tint: '#9aa0b8', cam: { x: 0, y: -520, z: 1.1 }, extra: bags(-520, 120), chars: [
    { who: 'inayYoung', x: -260, y: 80, s: 600, ex: 'worried', legs: 'walk', look: -1 }, { who: 'nico', x: 140, y: 100, s: 620, ex: 'sad', legs: 'walk', look: 1, pose: 'hold', hold: 'bag' } ] },
  '3c': { set: 'yard', o: {}, cam: { x: 0, y: -440, z: 1.35 }, overlay: sunset, props: [{ y: 59, d: seat(0, 60, 600, 640) }], extra: (g) => { bread(-330, -190)(g); bread(200, -110)(g); }, chars: [
    { who: 'benI', x: -180, y: 60, s: 600, ex: 'sad', legs: 'sit', pose: 'hold', look: 1 } ] },
  '3d': { set: 'bokeh', o: { seed: 13, stops: [[0, '#141a30'], [1, '#0b0f20']], cols: ['#7fa8ff', '#f2a03c'] }, cam: {}, ui: [{ x: 540, y: 960, w: 640, rot: -.02, screen: SCREENS.call('Nico', 'Hindi ma-contact', { icon: '👤' }) }] },
  '3e': { set: 'office', o: { hh: 6, mm: 40 }, tint: '#9aa0c0', cam: { x: 0, y: -520, z: 1.4 }, chars: [
    { who: 'benIWork', x: 0, y: 120, s: 620, ex: 'tired', pose: 'phoneFace', hold: 'phone', look: 0 } ] },

  '3f': { set: 'office', o: { hh: 12, mm: 5 }, cam: { x: 0, y: -520, z: 1.05 }, chars: [
    { who: 'cowork', x: -520, y: 120, s: 600, ex: 'laughcry', pose: 'hold', hold: 'cupR', look: 1 }, { who: 'benIWork', x: 0, y: 140, s: 620, ex: 'smile', pose: 'handChest', look: -1 }, { who: 'jun', x: 500, y: 160, s: 600, ex: 'gossip', pose: 'point', look: -1 } ] },

  // ---------- SEQ 4 · ANG HANAP ----------
  '4a': { set: 'unit', o: { sofaX: 0, photo: false }, cam: { x: 0, y: -460, z: 1.35 }, extra: listPaper(0, -200), chars: [
    { who: 'benI', x: -260, y: 60, s: 600, ex: 'worried', legs: 'sit', look: .5 }, { who: 'ana', x: 260, y: 60, s: 570, ex: 'soft', legs: 'sit', look: -1 } ] },
  '4b': { set: 'unit', o: { sofaX: 0, photo: false }, cam: { x: 0, y: -520, z: 1.6 }, chars: [
    { who: 'benI', x: -260, y: 60, s: 600, ex: 'sad', legs: 'sit', look: 1 }, { who: 'ana', x: 260, y: 60, s: 570, ex: 'smile', legs: 'sit', look: -1, pose: 'pat' } ] },
  '4c': { set: 'bokeh', o: { seed: 17, cols: ['#2f6f5a', '#f2c94c'] }, cam: {}, ui: [{ x: 540, y: 960, w: 660, rot: .02, screen: groupPost }] },
  '4d': { set: 'bokeh', o: { seed: 19, cols: ['#2f6f5a', '#f2c94c', '#ffd27a'] }, cam: {}, ui: [{ x: 540, y: 960, w: 640, rot: -.02, screen: chatNico([{ meta: 'Okt 2, 9:14 PM' }, { me: true, text: 'Pre… si Ben ’to.' }, { me: true, text: 'Ikakasal na ako. Ikaw lang ang naisip kong best man.' },
    { text: 'Pre. 🥹' }, { text: 'Siyam na taon. Akala ko nakalimutan mo na ako.' }, { text: 'Darating ako. Dadalhan kita ng dodol ni Inay. 🤍' }], { sub: 'Active now' }) }] },

  '4e': { set: 'bokeh', o: { seed: 23, cols: ['#ffd27a', '#2f6f5a'] }, cam: {}, ui: [{ x: 540, y: 960, w: 640, rot: .02, screen: SCREENS.video({ who: 'nico', ex: 'laughcry' }, { who: 'benI', ex: 'laughcry' }) }] },

  // ---------- SEQ 5 · ANG KASAL ----------
  '5a': { set: 'simbahan', o: { view: 'doors', pew: { x0: -1400, x1: 1400, y: 300 } }, cam: { x: 0, y: -600, z: 1.1 }, extra: dodolBox(-60, -250, 1), chars: [
    { who: 'nicoFormal', x: -60, y: 60, s: 640, ex: 'soft', legs: 'walk', pose: 'hold', look: 0 } ] },
  '5b': { set: 'simbahan', o: { view: 'altar', pew: { x0: -1400, x1: 1400, y: 300 } }, cam: { x: 0, y: -560, z: 1.7 }, extra: (g) => { tear(-200, -560)(g); tear(150, -560)(g); }, chars: [
    { who: 'benIBarong', x: -140, y: 100, s: 640, ex: 'laughcry', pose: 'hug', look: 1 }, { who: 'nicoFormal', x: 140, y: 100, s: 640, ex: 'laughcry', pose: 'hug', look: -1, flip: true } ] },
  '5e': { set: 'simbahan', o: { view: 'altar', pew: { x0: -1400, x1: 1400, y: 300 } }, cam: { x: 0, y: -600, z: 1.4 }, chars: [
    { who: 'benIBarong', x: -260, y: 100, s: 640, ex: 'laughcry', look: 1 }, { who: 'nicoFormal', x: 40, y: 80, s: 620, ex: 'worried', pose: 'give', hold: 'ringbox', look: -1 }, { who: 'anaGown', x: 330, y: 120, s: 600, ex: 'happy', look: -1 } ],
    props: [{ y: 119, d: veil(330, 120, 600) }], extra: notes([]) },
  '5c': { set: 'kusina', o: { party: true }, cam: { x: 0, y: -520, z: 1.3 }, extra: halalSign(0, -170, 'Para sa best man ko 🤍', 'HALAL'), chars: [
    { who: 'nicoFormal', x: -280, y: 120, s: 620, ex: 'stunned', look: 1 }, { who: 'benIBarong', x: 300, y: 120, s: 640, ex: 'smile', look: -1, pose: 'point' } ] },
  '5f': { set: 'kusina', o: { party: true }, cam: { x: 0, y: -520, z: 1.15 }, extra: confetti(5, 30, -1300, -700), chars: [
    { who: 'nicoFormal', x: -200, y: 120, s: 640, ex: 'happy', pose: 'holdHigh', hold: 'cupR', look: 1 }, { who: 'benIBarong', x: 220, y: 140, s: 640, ex: 'laughcry', look: -1 }, { who: 'anaGown', x: 520, y: 160, s: 600, ex: 'laughcry', pose: 'handMouth', look: -1 } ] },
  '5d': { set: 'bokeh', o: {}, cam: {}, overlay: inayNote },

  // ---------- SEQ 6 · ANG ARAL ----------
  '6a': { set: 'yard', o: {}, cam: { x: 0, y: -440, z: 1.2 }, overlay: sunset, props: [{ y: 59, d: seat(0, 60, 600, 720) }], extra: (g) => { bread(-60, -280)(g); bread(60, -280)(g);
      ghost({ who: 'benKidI', x: -560, y: 40, s: 420, ex: 'happy', legs: 'sit', alpha: .3 })(g); ghost({ who: 'nicoKid', x: 560, y: 40, s: 420, ex: 'happy', legs: 'sit', alpha: .3 })(g); }, chars: [
    { who: 'benIBarong', x: -200, y: 60, s: 600, ex: 'happy', legs: 'sit', pose: 'give', look: 1 }, { who: 'nicoFormal', x: 200, y: 60, s: 600, ex: 'happy', legs: 'sit', pose: 'give', look: -1 } ] },
  '6b': { set: 'yard', o: {}, cam: { x: 0, y: -900, z: .75 }, overlay: sunset, props: [{ y: 59, d: seat(0, 60, 600, 720) }], chars: [
    { who: 'benIBarong', x: -200, y: 60, s: 600, ex: 'happy', legs: 'sit', look: 1 }, { who: 'nicoFormal', x: 200, y: 60, s: 600, ex: 'happy', legs: 'sit', look: -1 } ] },
};

// ---- Re-cut (faster pacing): one shot per narration beat. v(base, changes) copies a base shot; ch(base, {i: changes}) edits its characters.
const v = (b, o = {}) => ({ ...B[b], ...o });
const CL = { board: 'Grade 3 · 2003', board2: 'Iligan City', noDesks: true };
const ch = (b, m) => B[b].chars.map((c, i) => m[i] ? { ...c, ...m[i] } : c);
const kidsBench = ch('2b', { 0: { hold: 'pandesalMid' }, 1: { hold: 'pandesalMid' } });
const ghosts = (g) => { ghost({ who: 'benKidI', x: -560, y: 40, s: 420, ex: 'happy', legs: 'sit', alpha: .3, pose: 'hold', hold: 'pandesalMid' })(g); ghost({ who: 'nicoKid', x: 560, y: 40, s: 420, ex: 'happy', legs: 'sit', alpha: .3, pose: 'hold', hold: 'pandesalMid' })(g); };
const chat3aEmpty = chatNico([{ meta: 'Mayo 23, 2017 · 6:40 PM' }, { text: 'Pre, aalis muna kami.' }]);
export const SHOTS = {
  // HOOK
  '1a': v('2b', { extra: null, chars: kidsBench, cam: { x: 0, y: -330, z: 1.75 } }),
  '1b': v('2c', { cam: { x: 100, y: -420, z: 1.3 } }),
  '1c': v('1a', { cam: { x: -60, y: -560, z: 1.35 } }),
  '1d': B['1b'],
  // ILIGAN 2003
  '2a': v('2a', { extra: null, o: { board: 'Grade 3 · 2003', board2: 'Iligan City' }, cam: { x: 0, y: -620, z: .85 }, chars: ch('2a', { 0: { pose: 'wave', ex: 'happy', y: 420, x: -240 }, 1: { pose: 'down', ex: 'soft', y: 420, x: 240 } }) }),
  '2b': v('2a', { extra: null, o: CL, cam: { x: 230, y: -270, z: 1.9 }, chars: ch('2a', { 0: { pose: 'down', ex: 'smile' }, 1: { pose: 'handChest', ex: 'soft' } }) }),
  '2c': v('2a', { extra: null, o: CL, cam: { x: -20, y: -280, z: 1.6 }, chars: ch('2a', { 0: { hold: 'pandesal', ex: 'happy' }, 1: { pose: 'down', ex: 'stunned' } }) }),
  '2d': v('2a', { extra: null, o: CL, cam: { x: 200, y: -270, z: 1.85 }, chars: ch('2a', { 0: { hold: 'pandesal', ex: 'smile' }, 1: { pose: 'handChest', ex: 'happy' } }) }),
  '2e': v('2a', { extra: null, o: CL, cam: { x: -260, y: -270, z: 1.85 }, chars: ch('2a', { 0: { pose: 'hold', hold: 'pandesalMid', ex: 'stunned' }, 1: { pose: 'down', ex: 'soft' } }) }),
  '2f': v('2b', { extra: null, chars: kidsBench, cam: { x: 0, y: -400, z: 1.3 } }),
  '2g': v('2a', { extra: null, o: { ...CL, board: 'Ramadan · 2004', board2: 'Recess' }, cam: { x: 0, y: -330, z: 1.5 }, chars: ch('2a', { 0: { pose: 'handChest', ex: 'smile' }, 1: { pose: 'down', ex: 'happy' } }) }),
  '2h': v('2c', { cam: { x: 150, y: -560, z: .95 } }),
  '2i': v('2c', { cam: { x: 60, y: -300, z: 1.7 } }),
  '2j': v('2d', { cam: { x: 0, y: -560, z: 1.0 } }),
  '2k': v('2d', { cam: { x: 40, y: -270, z: 1.75 } }),
  '2l': B['2e'],
  '2m': v('2e', { cam: { x: 0, y: -560, z: 1.4 }, chars: [{ who: 'benI', x: -200, y: 120, s: 640, ex: 'laughcry', pose: 'point', look: 1 }, { who: 'nico', x: 220, y: 120, s: 640, ex: 'happy', pose: 'pat', look: -1, flip: true }] }),
  '2n': v('2f', { cam: { x: 0, y: -640, z: 1.0 } }),
  '2o': v('2f', { cam: { x: 0, y: -460, z: 1.85 } }),
  // MAYO 2017
  '3a': v('3a', { uiBefore: { at: .42, ui: [{ x: 540, y: 960, w: 640, rot: .02, screen: chat3aEmpty }] } }),
  '3b': B['3b'],
  '3c': v('3c', { extra: bread(200, -110), chars: ch('3c', { 0: { hold: 'pandesalMid' } }) }),
  '3d': B['3d'],
  '3e': B['3e'],
  '3f': v('3f', { cam: { x: 0, y: -470, z: 1.6 }, chars: ch('3f', { 1: { pose: 'down', ex: 'soft' } }) }),
  '3g': B['3f'],
  // ANG HANAP
  '4a': B['4a'],
  '4b': B['4b'],
  '4c': B['4c'],
  '4d': v('4c', { ui: [{ x: 540, y: 980, w: 1000, rot: 0, screen: groupPost }] }),
  '4e': v('4d', { ui: [{ x: 540, y: 960, w: 640, rot: -.02, screen: chatNico([{ meta: 'Okt 2, 9:14 PM' }, { me: true, text: 'Pre… si Ben ’to.' }, { me: true, text: 'Ikakasal na ako. Ikaw lang ang naisip kong best man.' }, { seen: 'Seen 9:15 PM' }]) }] }),
  '4f': B['4d'],
  '4g': B['4e'],
  '4h': v('4e', { ui: [{ x: 540, y: 960, w: 640, rot: -.02, screen: SCREENS.video({ who: 'benI', ex: 'happy' }, { who: 'nico', ex: 'laughcry' }) }] }),
  '4i': { set: 'unit', o: { sofaX: 0, photo: false }, tint: '#8a90b8', cam: { x: 0, y: -460, z: 1.55 }, chars: [{ who: 'benI', x: 0, y: 60, s: 600, ex: 'laughcry', legs: 'sit', pose: 'phoneFace', hold: 'phone' }] },
  // ANG KASAL
  '5a': v('1a', { cam: { x: -160, y: -560, z: 1.8 }, chars: ch('1a', { 0: { ex: 'stunned' } }) }),
  '5b': B['5a'],
  '5c': B['5b'],
  '5d': B['5e'],
  '5e': v('5e', { cam: { x: 40, y: -470, z: 2.0 } }),
  '5f': v('5c', { cam: { x: 0, y: -560, z: 1.0 } }),
  '5g': v('5c', { cam: { x: 0, y: -280, z: 1.9 } }),
  '5h': v('2c', { sepia: true, cam: { x: -40, y: -320, z: 1.7 } }),
  '5i': v('5f', { cam: { x: -200, y: -480, z: 1.7 } }),
  '5j': v('5f', { cam: { x: 150, y: -480, z: 1.35 }, chars: ch('5f', { 0: { pose: 'point', hold: null }, 2: { ex: 'stunned' } }) }),
  '5k': v('5f', { cam: { x: 0, y: -560, z: 1.0 } }),
  '5l': v('5a', { cam: { x: -60, y: -300, z: 2.3 } }),
  '5m': B['5d'],
  // ANG ARAL
  '6a': v('6a', { extra: ghosts, chars: ch('6a', { 0: { hold: 'pandesal' }, 1: { hold: 'pandesal', flip: true } }) }),
  '6b': B['6b'],
};
export const ORDER = Object.keys(SHOTS);

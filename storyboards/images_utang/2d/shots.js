// Shot list for "Utang na Loob" (≈4:00, 9:16). Each shot: set + set options (o), camera
// {x, y, z}, characters (x, y = feet, s = height px), optional phone UI / overlays / extras.
import { W, H, INK, FONT, SCREENS, drawChar, phoneUI, circ, ell, rect, line, curve, text, glow, lingrad, radgrad, poly, rng } from './gfx.js';
import { backHead, monobloc } from './sets.js';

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
const smoke = (x, y) => (g) => { for (let i = 0; i < 7; i++) { g.save(); g.globalAlpha = .45 - i * .05; circ(g, x + Math.sin(i * 1.7) * 40, y - i * 70, 40 + i * 12, '#6b6b72'); g.restore(); } };
const bills = (g) => { g.fillStyle = lingrad(g, 0, 0, 0, H, [[0, '#6b4226'], [1, '#3e2414']]); g.fillRect(0, 0, W, H);
  const paper = (x, y, rot, t, lines, col) => { g.save(); g.translate(x, y); g.rotate(rot); g.shadowColor = 'rgba(0,0,0,.4)'; g.shadowBlur = 24; rect(g, -260, -170, 520, 340, '#fbf7ef', INK, 4, 8); g.shadowBlur = 0;
    text(g, t, 0, -110, 44, col, { w: 900 }); lines.forEach((l, i) => text(g, l, -220, -30 + i * 56, 34, '#333', { w: 600, align: 'left' })); g.restore(); };
  paper(560, 520, -.08, 'TUITION', ['2nd sem · BS Educ', 'Balance: ₱18,500', 'Due: Hunyo 15'], '#c0392b');
  paper(520, 980, .06, 'KURYENTE', ['Bill: ₱2,840', 'DISCONNECTION', 'NOTICE ⚠'], '#d35400');
  paper(560, 1430, -.04, 'LISTA', ['Gatas ni Kiko', 'Bigas · 25 kg', 'Gamot ni Papa'], '#2f6fd6'); };
const exclaim = (x, y) => (g) => { text(g, '!!', x, y, 120, '#e74c3c', { w: 900, stroke: '#fff', slw: 14 }); };
const tok = SCREENS.tok, prof = SCREENS.tokProfile;
const PH = (screen, o = {}) => ({ set: 'bokeh', o: { seed: o.seed || 5, cols: o.cols || ['#ff8a3d', '#ff3b5c', '#7fa8ff'] }, cam: {}, ui: [{ x: 540, y: 960, w: o.w || 660, rot: o.rot ?? -.02, screen }] });
const mamaDance = (ex = 'happy', pose = 'waveBoth', hold) => ({ who: 'mamaJApron', ex, pose, hold });
const F = { sepia: true };

// ---------- extra helpers for the detailed re-cut ----------
const all = (...fs) => (g, cam) => { for (const f of fs) if (f) f(g, cam); };
const BH = (x, y, s, col = '#2a1e1a') => (g) => backHead(g, x, y, s, col);           // out-of-focus head (over the shoulder)
const steam = (x, y) => (g) => { for (let i = 0; i < 5; i++) { g.save(); g.globalAlpha = .35 - i * .05; curve(g, [[x + i * 18 - 36, y], [x + i * 18 - 70, y - 90], [x + i * 18 - 20, y - 180], [x + i * 18 - 50, y - 260]], '#fbfbf7', 14); g.restore(); } };
const broom = (x, y, rot = -.25) => (g) => { g.save(); g.translate(x, y); g.rotate(rot); line(g, 0, -700, 0, -160, '#c9a46a', 16); line(g, 0, -700, 0, -160, INK, 3); poly(g, [[-30, -170], [30, -170], [120, 40], [-120, 40]], '#e8cf8a', INK, 4); for (let i = -5; i <= 5; i++) line(g, i * 6, -160, i * 22, 34, 'rgba(120,90,30,.5)', 3); rect(g, -34, -190, 68, 30, '#c0392b', INK, 3, 6); g.restore(); };
const tags = (pts) => (g) => { for (const [t, x, y, r] of pts) text(g, t, x, y, 46, '#2f6fd6', { w: 900, rot: r, stroke: '#fff', slw: 10 }); };
const tripodPhone = (x, y) => (g) => { line(g, x, y, x - 50, y + 140, INK, 6); line(g, x, y, x + 50, y + 140, INK, 6); line(g, x, y, x, y + 150, INK, 6); rect(g, x - 44, y - 160, 88, 160, '#141414', INK, 4, 12); rect(g, x - 36, y - 150, 72, 136, '#2a3a5a', null, 0, 8); circ(g, x + 22, y - 136, 8, '#e74c3c'); };
const stool = (x, y, h = 130, col = '#e74c3c') => (g) => { ell(g, x, y - h, 120, 26, col, INK, 4); for (const dx of [-90, -30, 30, 90]) line(g, x + dx * .9, y - h + 10, x + dx * 1.15, y, INK, 9); };
const bench = (x, y, w, h, col = '#fbfbf7') => (g) => { rect(g, x - w / 2, y - h, w, 30, col, INK, 4, 8); for (const dx of [-w / 2 + 30, w / 2 - 30]) line(g, x + dx, y - h + 30, x + dx, y, INK, 9); };
const bandage = (x, y) => (g) => { rect(g, x - 40, y - 26, 80, 52, '#fbfbf7', INK, 3, 10); line(g, x - 28, y, x + 28, y, '#e8a0a0', 4); };
const zzz = (x, y) => (g) => { text(g, 'z', x, y, 50, '#c8d0ff', { w: 900 }); text(g, 'Z', x + 40, y - 60, 70, '#c8d0ff', { w: 900 }); };
const sweat = (x, y) => (g) => { ell(g, x, y, 12, 20, '#9fd0ff', INK, 2); };
const motion = (x, y, n = 3) => (g) => { for (let i = 0; i < n; i++) curve(g, [[x, y + i * 40], [x + 40, y + i * 40 - 20], [x + 80, y + i * 40]], 'rgba(255,255,255,.85)', 6); };
const N = (pts) => notes(pts.map(p => [p[0], p[1], p[2] || 80, p[3] || '#ff6b3d']));
// screen-space inserts
const sobreTable = (g) => { wood(g); lamp(g, 760, 260); g.save(); g.translate(560, 880); g.rotate(-.06); g.shadowColor = 'rgba(0,0,0,.35)'; g.shadowBlur = 30; rect(g, -360, -240, 720, 480, '#f4e8c8', '#b89a5a', 6, 10); g.shadowBlur = 0; line(g, -360, -240, 0, 30, '#b89a5a', 5); line(g, 360, -240, 0, 30, '#b89a5a', 5);
  text(g, 'KONTRATA NG TRABAHO', 0, 120, 38, '#6a4a1a', { w: 900 }); text(g, 'Riyadh · 2 taon · Household', 0, 175, 30, '#6a4a1a', { w: 600 }); g.restore();
  g.save(); g.translate(330, 1420); g.rotate(.12); rect(g, -150, -200, 300, 400, '#7a1f2a', INK, 5, 14); circ(g, 0, -40, 60, null, '#e8c870', 6); text(g, 'PASAPORTE', 0, 90, 34, '#e8c870', { w: 900 }); g.restore();
  g.save(); g.translate(780, 1470); g.rotate(-.1); rect(g, -200, -90, 400, 180, '#fbfbf7', INK, 4, 10); rect(g, -200, -90, 400, 50, '#2f6fd6', null, 0, 10); text(g, '✈ MNL → RUH', 0, -64, 30, '#fff', { w: 900 }); text(g, 'ONE WAY', 0, 10, 40, '#333', { w: 900 }); text(g, 'Gate 7 · 10:40 PM', 0, 56, 26, '#666', { w: 600 }); g.restore(); };
const camOff = (g, w, h) => { g.fillStyle = '#10141e'; g.fillRect(0, 0, w, h); circ(g, w / 2, h * .38, w * .17, '#2a3248'); g.save(); g.beginPath(); g.arc(w / 2, h * .38, w * .16, 0, Math.PI * 2); g.clip(); drawChar(g, { who: 'mamaJSaudi', x: w / 2, y: h * .38 + w * .33, s: w * .48, ex: 'neutral', shadow: false }); g.restore();
  text(g, 'Mama 💃', w / 2, h * .53, w * .07, '#fff', { w: 800 }); text(g, '📷 Naka-off ang camera', w / 2, h * .59, w * .05, '#9aa4bc', { w: 600 }); text(g, 'Mahina ang signal…', w / 2, h * .64, w * .042, '#e8b13c', { w: 600 });
  circ(g, w / 2, h * .86, w * .09, '#e74c3c'); text(g, '✆', w / 2, h * .865, w * .08, '#fff', { w: 900 }); };
const shout = (g) => { text(g, '!!', 820, 520, 150, '#e74c3c', { w: 900, stroke: '#fff', slw: 16 }); text(g, '(sigaw ng amo)', 760, 640, 40, '#fff', { w: 700, stroke: INK, slw: 8 }); };
const dk = { tint: '#a9b0d8' };   // night tint for the kitchen
const day = {};
// standard sizes in the kitchen
const S = 760, SK = 500;


// ---------- Utang na Loob pieces ----------
const R = 'rica', RN = 'ricaNurse', M = 'mamaL', P = 'papaL';
const payslip = (g) => { wood(g); lamp(g, 760, 300);
  g.save(); g.translate(540, 760); g.rotate(-.05); g.shadowColor = 'rgba(0,0,0,.35)'; g.shadowBlur = 30; rect(g, -380, -470, 760, 940, '#fbfbf7', INK, 5, 10); g.shadowBlur = 0;
  rect(g, -380, -470, 760, 120, '#2f8a7a', null, 0, 10); text(g, 'PAYSLIP', 0, -405, 56, '#fff', { w: 900 }); text(g, 'Staff Nurse · Ward 3', 0, -290, 36, '#555', { w: 600 });
  [['Basic pay', '₱21,000'], ['Tax / SSS / PhilHealth', '− ₱3,000'], ['', '']].forEach(([a, b], i) => { text(g, a, -320, -170 + i * 80, 36, '#333', { w: 500, align: 'left' }); text(g, b, 320, -170 + i * 80, 36, '#333', { w: 600, align: 'right' }); });
  line(g, -320, 40, 320, 40, '#999', 3); text(g, 'NET PAY', -320, 130, 46, '#222', { w: 900, align: 'left' }); text(g, '₱18,000', 320, 130, 60, '#2f8a7a', { w: 900, align: 'right' }); text(g, 'Unang sweldo ❤', 0, 330, 44, '#c0392b', { w: 800, rot: -.05 }); g.restore();
  for (let i = 0; i < 4; i++) { g.save(); g.translate(330 + i * 60, 1480 + i * 18); g.rotate(-.2 + i * .12); rect(g, -230, -110, 460, 220, '#8fd0b0', '#2a6a4a', 5, 10); circ(g, 0, 0, 60, null, '#2a6a4a', 5); text(g, '1000', -150, -70, 34, '#2a6a4a', { w: 900 }); g.restore(); } };
const brokenPlate = (g) => { g.fillStyle = lingrad(g, 0, 0, 0, H, [[0, '#cdbfa6'], [1, '#a8987e']]); g.fillRect(0, 0, W, H);
  for (let y = 0; y < H; y += 270) for (let x = (y / 270 % 2) * -135; x < W; x += 270) rect(g, x + 4, y + 4, 262, 262, 'rgba(255,255,255,.12)', 'rgba(0,0,0,.12)', 3);
  g.fillStyle = 'rgba(0,0,0,.4)'; g.fillRect(0, 0, W, H); glow(g, 540, 900, 700, '#ffe9c0', .35);
  const sh = [[[0, 0], [160, -40], [120, 110]], [[0, 0], [120, 110], [-40, 160]], [[0, 0], [-40, 160], [-170, 60]], [[0, 0], [-170, 60], [-120, -110]], [[0, 0], [-120, -110], [60, -170]], [[0, 0], [60, -170], [160, -40]]];
  sh.forEach((p, i) => { const a = i * 1.05, d = 40 + (i % 3) * 60; g.save(); g.translate(540 + Math.cos(a) * d * 2.2, 960 + Math.sin(a) * d * 2.2); g.rotate(a * .7); g.scale(2.2, 2.2); poly(g, p, '#fbfbf7', INK, 2.5); curve(g, [p[1], p[2]], '#7fa8d8', 4); g.restore(); });
  for (let i = 0; i < 6; i++) { const r = rng(40 + i); ell(g, 240 + r() * 600, 1300 + r() * 300, 30, 18, '#e8c070', INK, 2); }
  text(g, 'CRASH!', 780, 420, 110, '#e74c3c', { w: 900, rot: .12, stroke: '#fff', slw: 14 }); };
const utangPage = (zoom) => (g) => { wood(g); lamp(g, 780, 260);
  g.save(); g.translate(540, 960); g.rotate(-.03); if (zoom) g.scale(1.35, 1.35); g.shadowColor = 'rgba(0,0,0,.35)'; g.shadowBlur = 30; rect(g, -420, -620, 840, 1240, '#f6efd8', INK, 6, 10); g.shadowBlur = 0;
  for (let i = 0; i < 17; i++) line(g, -400, -470 + i * 64, 400, -470 + i * 64, '#c8d4e0', 3); line(g, -300, -620, -300, 620, '#e8a0a0', 3);
  text(g, 'Ospital ni Papa.', 20, -560, 48, '#8a2a2a', { w: 900 }); text(g, 'Huwag sabihin kay Rica.', 20, -500, 44, '#8a2a2a', { w: 800 });
  text(g, 'LISTAHAN · 5-6 (Aling Cora)', -270, -420, 36, '#333', { w: 800, align: 'left' });
  const rows = [['Mar 2019', 'Utang ₱80,000', '#c0392b'], ['Hun 15', 'Hulog ₱9,000 ✓', '#2a4a8a'], ['Hun 30', 'Hulog ₱9,000 ✓', '#2a4a8a'], ['Hul 15', 'Hulog ₱9,000 ✓', '#2a4a8a'], ['Hul 30', 'Interes lang ₱6,000', '#c0392b'], ['…', '…', '#666'], ['2026', 'Natitira: ₱64,500', '#c0392b']];
  rows.forEach(([d, t, c], i) => { text(g, d, -380, -340 + i * 128, 34, '#555', { w: 600, align: 'left' }); text(g, t, -270, -340 + i * 128, 42, c, { w: 700, align: 'left' }); if (zoom && i > 0 && i < 4) text(g, '← padala ni Rica', 250, -340 + i * 128, 30, '#2f8a7a', { w: 800, align: 'left' }); });
  if (!zoom) ell(g, 20, -530, 300, 70, null, '#c0392b', 5);
  g.restore(); };
const coop = (g) => { wood(g); lamp(g, 700, 300);
  g.save(); g.translate(560, 720); g.rotate(.04); g.shadowColor = 'rgba(0,0,0,.35)'; g.shadowBlur = 30; rect(g, -380, -440, 760, 880, '#fbfbf7', INK, 5, 10); g.shadowBlur = 0;
  rect(g, -380, -440, 760, 130, '#2f6fd6', null, 0, 10); text(g, 'KOOPERATIBA', 0, -372, 54, '#fff', { w: 900 }); text(g, 'Loan Application', 0, -230, 42, '#333', { w: 800 });
  ['Pangalan: Rica S.', 'Halaga: ₱64,500', 'Hulog: ₱2,700 / buwan', 'Interes: 1% lang'].forEach((t, i) => text(g, t, -320, -120 + i * 80, 38, '#333', { w: 600, align: 'left' }));
  g.save(); g.translate(130, 300); g.rotate(-.2); rect(g, -230, -70, 460, 140, null, '#2ecc71', 10, 16); text(g, 'APPROVED ✓', 0, 6, 64, '#2ecc71', { w: 900 }); g.restore(); g.restore();
  g.save(); g.translate(480, 1500); g.rotate(-.08); rect(g, -330, -230, 660, 460, '#f6efd8', INK, 5, 8); text(g, 'LISTAHAN · 5-6', 0, -150, 40, '#333', { w: 800 }); for (let i = 0; i < 3; i++) line(g, -260, -70 + i * 70, 260, -70 + i * 70, '#999', 3);
  g.save(); g.rotate(-.25); rect(g, -260, -70, 520, 150, null, '#c0392b', 10, 14); text(g, 'BAYAD NA ✓', 0, 10, 72, '#c0392b', { w: 900 }); g.restore(); g.restore(); };
const shoe = (g) => { g.fillStyle = lingrad(g, 0, 0, 0, H, [[0, '#d6dde2'], [1, '#aab4bc']]); g.fillRect(0, 0, W, H); for (let y = 0; y < H; y += 240) line(g, 0, y, W, y, 'rgba(0,0,0,.08)', 4);
  g.save(); g.translate(540, 1080); g.rotate(-.08); g.shadowColor = 'rgba(0,0,0,.3)'; g.shadowBlur = 30;
  g.beginPath(); g.moveTo(-420, 60); g.quadraticCurveTo(-430, -170, -230, -200); g.lineTo(80, -230); g.quadraticCurveTo(200, -120, 380, -60); g.quadraticCurveTo(470, -20, 440, 80); g.closePath(); g.fillStyle = '#fbfbf7'; g.fill(); g.shadowBlur = 0; g.lineWidth = 8; g.strokeStyle = INK; g.stroke();
  rect(g, -440, 60, 900, 60, '#d8d8d0', INK, 6, 20); ell(g, 250, 20, 70, 42, '#e7aa80', INK, 5); curve(g, [[195, 0], [225, -15], [250, 0]], INK, 4);
  line(g, -100, -200, 40, -120, '#999', 4); line(g, -60, -215, 70, -140, '#999', 4); g.restore();
  text(g, 'Butas na… 🥲', 540, 640, 76, '#334', { w: 900, rot: -.04 }); };
const jar = (x, y) => (g) => { rect(g, x - 70, y - 190, 140, 190, 'rgba(220,240,255,.55)', INK, 5, 24); rect(g, x - 76, y - 214, 152, 34, '#c0392b', INK, 4, 8); for (let i = 0; i < 9; i++) ell(g, x - 45 + (i % 4) * 30, y - 20 - Math.floor(i / 4) * 16, 18, 8, '#e8c070', INK, 2); rect(g, x - 60, y - 140, 120, 46, '#fbfbf7', INK, 2, 4); text(g, 'IPON', x, y - 117, 26, '#c0392b', { w: 900 }); };
const coins = (x, y) => (g) => { for (let i = 0; i < 5; i++) ell(g, x - 40 + i * 20, y - (i % 2) * 10, 16, 8, '#e8c070', INK, 2); };
const smallBook = (x, y, rot = -.1) => (g) => { g.save(); g.translate(x, y); g.rotate(rot); rect(g, -70, -90, 140, 180, '#7a4a2a', INK, 4, 6); rect(g, -50, -50, 100, 40, '#f6efd8', INK, 2, 3); g.restore(); };
const calc = (x, y) => (g) => { rect(g, x - 60, y - 90, 120, 160, '#3a3f4a', INK, 4, 10); rect(g, x - 46, y - 76, 92, 36, '#c8e6c0', INK, 2, 4); for (let i = 0; i < 9; i++) rect(g, x - 44 + (i % 3) * 32, y - 26 + Math.floor(i / 3) * 30, 24, 22, '#e8e8e0', INK, 2, 4); };
const bilaoT = (x, y) => (g) => { ell(g, x, y, 170, 40, '#c9a46a', INK, 4); for (let i = 0; i < 6; i++) ell(g, x - 110 + i * 44, y - 14, 22, 14, ['#7fc8a8', '#e86a8a', '#f2c94c'][i % 3], INK, 2); };
const live = (x, y) => (g) => { rect(g, x - 60, y - 28, 120, 56, '#e74c3c', INK, 3, 12); text(g, '● LIVE', x, y + 2, 28, '#fff', { w: 900 }); };
const batya = (x, y) => (g) => { ell(g, x, y - 60, 220, 50, '#5f9fd0', INK, 5); rect(g, x - 210, y - 60, 420, 60, '#5f9fd0', INK, 5, 20); ell(g, x, y - 66, 190, 36, '#e8f4ff', INK, 3); for (let i = 0; i < 5; i++) circ(g, x - 120 + i * 60, y - 80 - (i % 2) * 14, 18, 'rgba(255,255,255,.95)', INK, 2); };
const msgM = (rows, o = {}) => SCREENS.msgr('Mama ❤', rows, { av: '#8e6bbf', avTxt: 'M', ...o });
const SR_ = 660;   // seated size

export const SHOTS = {
  // ================= SEQ 1 · HOOK: ANG SIGAWAN =================
  '1a': { set: 'kusinaJ', o: { night: true, hh: 9, mm: 40 }, ...dk, cam: { x: -60, y: -560, z: 1.2, r: -.07 }, extra: exclaim(-470, -1000), chars: [
    { who: R, x: -380, y: 180, s: 740, ex: 'shout', pose: 'pointAngry', look: 1 }, { who: M, x: 230, y: 170, s: S, ex: 'angry', pose: 'handChest', look: -1 } ] },
  '1b': { set: 'kusinaJ', o: { night: true }, ...dk, cam: { x: 230, y: -500, z: 2.4, r: .06 }, fore: BH(60, 1560, 3.8), foreBlur: 12, chars: [{ who: M, x: 230, y: 170, s: S, ex: 'shout', fx: ['tear1'], pose: 'pointAngry', look: -1 }] },
  '1c': { set: 'kusinaJ', o: { night: true }, ...dk, cam: { x: -380, y: -520, z: 2.8 }, chars: [{ who: R, x: -380, y: 180, s: 740, ex: 'cry', look: .4 }] },
  // ================= SEQ 2 · ANG PANGANAY =================
  '2a': { set: 'hospitalR', o: { sign: 'WARD 3' }, cam: { x: 0, y: -520, z: 1.25 }, chars: [{ who: 'nurse', x: -480, y: 150, s: 700, ex: 'smile', pose: 'hold', hold: 'phone2', look: 1 }, { who: RN, x: 80, y: 170, s: 740, ex: 'happy', pose: 'wave' }] },
  '2b': { set: 'bakuran', o: {}, ...F, cam: { x: -200, y: -560, z: 1.25 }, props: [{ y: 120, d: batya(-420, 160) }], chars: [
    { who: 'mamaLYoung', x: -420, y: 120, s: 640, ex: 'smile', legs: 'sit', pose: 'down', look: 1 }, { who: 'ricaKid', x: 160, y: 170, s: 440, ex: 'happy', pose: 'hold', hold: 'pandesal', look: -1 } ] },
  '2c': { set: 'campusJ', o: {}, cam: { x: 0, y: -600, z: 1.15 }, extra: confetti(7, 40, -1500, -700), chars: [
    { who: 'ricaGrad', x: -200, y: 180, s: 740, ex: 'laughcry', look: 1 }, { who: M, x: 190, y: 170, s: 740, ex: 'laughcry', pose: 'reach', look: -1 }, { who: P, x: 560, y: 180, s: 760, ex: 'happy', pose: 'hold', hold: 'crutch', look: -1 } ] },
  '2d': { set: 'bokeh', o: {}, cam: {}, overlay: payslip },
  '2e': { set: 'kusinaJ', o: { hh: 6, mm: 10 }, cam: { x: 0, y: -600, z: 1.15 }, chars: [
    { who: RN, x: -300, y: 180, s: 740, ex: 'happy', pose: 'give', hold: 'sobre', look: 1 }, { who: M, x: 260, y: 170, s: S, ex: 'happy', pose: 'reach', look: -1 } ] },
  '2f': { set: 'kusinaJ', o: {}, cam: { x: 260, y: -480, z: 2.5 }, fore: BH(40, 1580, 3.8), foreBlur: 12, chars: [{ who: M, x: 260, y: 170, s: S, ex: 'laughcry', pose: 'hold', hold: 'sobre', look: -.6 }] },
  '2g': { ...PH(msgM([{ meta: 'Hunyo 15' }, { text: 'Anak, padala 🙏' }, { meta: 'Hunyo 30' }, { text: 'Anak, padala 🙏' }, { meta: 'Hulyo 15' }, { text: 'Anak, padala 🙏' }, { text: 'Anak?? Kulang yata 😢', hi: true }], { sub: 'Active now' }), { cols: ['#8e6bbf', '#f2c94c', '#fff'], w: 720 }) },
  '2h': { set: 'lockerR', o: {}, cam: { x: 0, y: -480, z: 1.9 }, extra: phoneGlow(70, -470, 200), chars: [{ who: RN, x: 0, y: 170, s: 740, ex: 'tired', pose: 'phoneEar', hold: 'phone', look: .3 }] },
  '2i': { set: 'lockerR', o: {}, cam: { x: 0, y: -560, z: 1.1 }, chars: [
    { who: 'bea', x: -440, y: 160, s: 710, ex: 'happy', pose: 'wave', look: 1 }, { who: 'nurse', x: -120, y: 160, s: 700, ex: 'happy', pose: 'point', look: 1 }, { who: RN, x: 330, y: 180, s: 740, ex: 'soft', pose: 'shrug', look: -1 } ] },
  '2j': { set: 'bokeh', o: {}, cam: {}, overlay: shoe },
  '2k': { set: 'kwartoJ', o: { time: '11:20' }, cam: { x: 0, y: -470, z: 1.7 }, props: [{ y: -230, d: jar(250, -230) }], extra: phoneGlow(60, -460, 220), chars: [{ who: R, x: 0, y: 60, s: SR_, ex: 'sad', legs: 'sit', pose: 'phoneFace', hold: 'phone' }] },
  '2l': { set: 'lockerR', o: {}, cam: { x: -180, y: -500, z: 1.6 }, extra: coins(-130, -400), chars: [
    { who: RN, x: -180, y: 170, s: 740, ex: 'worried', pose: 'hold', look: .2 }, { who: 'bea', x: 400, y: 160, s: 710, ex: 'laughcry', pose: 'hold', hold: 'phone2', look: 1 }, { who: 'nurse', x: 700, y: 160, s: 700, ex: 'happy', look: -1 } ] },
  // ================= SEQ 3 · SI MIGUEL =================
  '3a': { set: 'kapihanR', o: {}, cam: { x: 0, y: -520, z: 1.25 }, extra: hearts([[-60, -1060, 60]]), chars: [
    { who: R, x: -260, y: 170, s: 720, ex: 'laughcry', pose: 'hold', hold: 'cup', look: 1 }, { who: 'miguel', x: 260, y: 180, s: 760, ex: 'happy', pose: 'hold', hold: 'cup', look: -1 } ] },
  '3b': { set: 'kapihanR', o: {}, cam: { x: 0, y: -460, z: 1.5 }, chars: [
    { who: R, x: -260, y: 170, s: 720, ex: 'shock', pose: 'handsMouth', look: 1 }, { who: 'miguel', x: 230, y: 330, s: 640, ex: 'hopeful', pose: 'give', hold: 'ringbox', look: -1 } ] },
  '3c': { set: 'kapihanR', o: {}, cam: { x: -260, y: -520, z: 2.7 }, extra: hearts([[-460, -900, 70], [-60, -960, 60]]), chars: [{ who: R, x: -260, y: 170, s: 720, ex: 'laughcry', pose: 'handsMouth', look: .5 }] },
  '3d': { set: 'kapihanR', o: {}, cam: { x: 0, y: -440, z: 1.6 }, props: [{ y: 59, d: seat(-230, 60, SR_, 300) }, { y: 59, d: seat(230, 60, SR_, 300) }], chars: [
    { who: R, x: -230, y: 60, s: SR_, ex: 'happy', legs: 'sit', pose: 'hold', hold: 'phone2', look: 1 }, { who: 'miguel', x: 230, y: 60, s: 690, ex: 'smile', legs: 'sit', pose: 'point', look: -1 } ] },
  '3e': { set: 'kwartoJ', o: { dark: true, time: '8:55' }, cam: { x: 0, y: -460, z: 2.0, r: .04 }, chars: [{ who: R, x: 0, y: 60, s: SR_, ex: 'worried', legs: 'sit', pose: 'handChest', look: -.8 }] },
  // ================= SEQ 4 · ANG AWAY =================
  '4a': { set: 'kusinaJ', o: { night: true, hh: 8, mm: 20, table: true }, ...dk, cam: { x: 0, y: -560, z: 1.05 }, props: [{ y: 59, d: bench(-420, 60, 340, 150) }, { y: 59, d: bench(80, 60, 340, 150) }, { y: 59, d: bench(560, 60, 340, 150) }], chars: [
    { who: R, x: -420, y: 60, s: SR_, ex: 'worried', legs: 'sit', look: 1 }, { who: M, x: 80, y: 60, s: 680, ex: 'neutral', legs: 'sit', look: -1 }, { who: P, x: 560, y: 60, s: 690, ex: 'worried', legs: 'sit', pose: 'hold', hold: 'crutch', look: -1 } ] },
  '4b': { set: 'kusinaJ', o: { night: true }, ...dk, cam: { x: 80, y: -440, z: 2.7 }, props: [{ y: 59, d: bench(80, 60, 340, 150) }], chars: [{ who: M, x: 80, y: 60, s: 680, ex: 'firm', legs: 'sit', look: -.7 }] },
  '4c': { set: 'kusinaJ', o: { night: true }, ...dk, cam: { x: -420, y: -440, z: 2.4 }, fore: BH(1100, 1600, 3.8, '#4a3a30'), foreBlur: 12, props: [{ y: 59, d: bench(-420, 60, 340, 150) }], chars: [{ who: R, x: -420, y: 60, s: SR_, ex: 'worried', legs: 'sit', pose: 'handChest', look: .7 }] },
  '4d': { set: 'kusinaJ', o: { night: true }, ...dk, cam: { x: 120, y: -520, z: 1.8, r: .08 }, extra: exclaim(420, -1000), chars: [{ who: M, x: 120, y: 170, s: S, ex: 'angry', pose: 'pointAngry', look: -1 }] },
  '4e': { set: 'kusinaJ', o: { night: true }, ...dk, cam: { x: -300, y: -300, z: 1.6, r: -.09 }, extra: exclaim(-620, -900), chars: [{ who: R, x: -300, y: 260, s: 880, ex: 'shout', pose: 'pointAngry', fx: ['tear1'], look: 1 }] },
  '4f': { set: 'kusinaJ', o: { night: true }, ...dk, cam: { x: 120, y: -480, z: 2.5, r: .05 }, chars: [{ who: M, x: 120, y: 170, s: S, ex: 'shout', fx: ['tear1'], pose: 'fists', look: -1 }] },
  '4g': { set: 'bokeh', o: {}, cam: {}, overlay: brokenPlate },
  '4h': { set: 'kusinaJ', o: { night: true }, ...dk, cam: { x: 200, y: -600, z: 1.05 }, chars: [
    { who: M, x: -560, y: 170, s: S, ex: 'sob', pose: 'handsMouth', flip: true, look: 1 }, { who: R, x: 300, y: 180, s: 740, ex: 'cry', legs: 'walk', hold: 'duffel', look: 1 }, { who: P, x: 860, y: 60, s: 690, ex: 'worried', legs: 'sit', pose: 'reach', look: -1 } ] },
  '4i': { set: 'dormR', o: { night: true }, cam: { x: -760, y: -560, z: 1.3 }, extra: phoneGlow(-700, -450, 220), chars: [{ who: RN, x: -760, y: 0, s: SR_, ex: 'sad', legs: 'sit', pose: 'phoneFace', hold: 'phone' }] },
  '4j': { ...PH(msgM([{ meta: 'Hulyo 30' }, { text: 'Anak, padala 🙏' }, { me: true, text: 'Ma, sinend ko na po.' }, { seen: 'Seen' }, { meta: '7 araw na ang nakalipas' }], { sub: 'Active 7d ago', draft: 'Ma, sorry…' }), { cols: ['#2b3a55', '#5a6b8a'], w: 720 }) },
  '4k': { set: 'dormR', o: { night: true }, cam: { x: -760, y: -470, z: 2.6 }, extra: phoneGlow(-700, -450, 220), chars: [{ who: RN, x: -760, y: 0, s: SR_, ex: 'tired', fx: ['tear1'], legs: 'sit', pose: 'phoneFace', hold: 'phone' }] },
  // ================= SEQ 5 · ANG NOTEBOOK =================
  '5a': { set: 'bakuran', o: {}, cam: { x: -200, y: -620, z: 1.0 }, chars: [
    { who: R, x: -620, y: 200, s: 700, ex: 'neutral', legs: 'walk', hold: 'bag', look: 1 }, { who: 'kolektor', x: 260, y: 130, s: 640, ex: 'angry', pose: 'pointAngry', look: 1 }, { who: 'kolektora', x: 520, y: 120, s: 620, ex: 'firm', look: 1 }, { who: M, x: 820, y: 120, s: 640, ex: 'worried', look: -1 } ] },
  '5b': { set: 'bakuran', o: {}, cam: { x: 450, y: -520, z: 1.7, r: -.04 }, chars: [
    { who: 'kolektor', x: 260, y: 130, s: 640, ex: 'angry', pose: 'pointAngry', look: 1 }, { who: 'kolektora', x: 520, y: 120, s: 620, ex: 'firm', pose: 'point', look: 1 }, { who: M, x: 820, y: 120, s: 640, ex: 'worried', pose: 'handChest', look: -1 } ] },
  '5c': { set: 'bakuran', o: {}, cam: { x: 760, y: -420, z: 2.6 }, extra: sweat(700, -560), chars: [{ who: M, x: 820, y: 120, s: 640, ex: 'worried', fx: ['tear1'], pose: 'give', hold: 'sobre', look: -1 }] },
  '5d': { set: 'bakuran', o: {}, cam: { x: -620, y: -520, z: 2.5 }, chars: [{ who: R, x: -620, y: 200, s: 700, ex: 'stunned', pose: 'handMouth', look: 1 }] },
  '5e': { set: 'bedroomR', o: {}, cam: { x: -460, y: -460, z: 1.5 }, extra: smallBook(-420, -230), chars: [{ who: R, x: -450, y: 80, s: 640, ex: 'stunned', legs: 'sit', pose: 'hold', look: .3 }] },
  '5f': { set: 'bokeh', o: {}, cam: {}, overlay: utangPage(false) },
  '5g': { set: 'bokeh', o: {}, cam: {}, overlay: utangPage(true) },
  '5h': { set: 'ward', o: {}, ...F, cam: { x: -620, y: -520, z: 1.4 }, chars: [
    { who: 'papaLSick', x: -760, y: 0, s: 640, ex: 'closed', legs: 'sit' }, { who: 'mamaL', x: -300, y: 170, s: 720, ex: 'sob', pose: 'reach', look: -1 } ] },
  '5i': { set: 'bakuran', o: {}, ...F, tint: '#9aa0c0', cam: { x: 500, y: -540, z: 1.5 }, chars: [
    { who: 'kolektora', x: 260, y: 120, s: 620, ex: 'smile', pose: 'give', hold: 'sobre', look: 1 }, { who: M, x: 640, y: 130, s: 640, ex: 'worried', pose: 'reach', look: -1 } ] },
  '5j': { set: 'bedroomR', o: {}, cam: { x: -450, y: -400, z: 2.6 }, extra: smallBook(-420, -210, -.2), chars: [{ who: R, x: -450, y: 80, s: 640, ex: 'sob', legs: 'sit', pose: 'hold', look: .2 }] },
  '5k': { set: 'bedroomR', o: {}, cam: { x: -100, y: -560, z: 1.15 }, extra: smallBook(-420, -230), chars: [
    { who: R, x: -450, y: 80, s: 640, ex: 'cry', legs: 'sit', pose: 'hold', look: 1 }, { who: P, x: 300, y: 190, s: 760, ex: 'soft', pose: 'hold', hold: 'crutch', look: -1 } ] },
  '5l': { set: 'bedroomR', o: {}, cam: { x: 300, y: -500, z: 2.3 }, fore: BH(60, 1600, 3.8), foreBlur: 12, chars: [{ who: P, x: 300, y: 190, s: 760, ex: 'sad', pose: 'hold', hold: 'crutch', look: -1 }] },
  '5m': { set: 'bedroomR', o: {}, cam: { x: -450, y: -430, z: 2.9 }, chars: [{ who: R, x: -450, y: 80, s: 640, ex: 'stunned', fx: ['tear1'], legs: 'sit', look: .4 }] },
  // ================= SEQ 6 · ANG TOTOO =================
  '6a': { set: 'bedroomR', o: {}, cam: { x: 0, y: -560, z: 1.05 }, extra: smallBook(-420, -230), chars: [
    { who: R, x: -450, y: 80, s: 640, ex: 'cry', legs: 'sit', pose: 'hold', look: 1 }, { who: M, x: 420, y: 170, s: 740, ex: 'stunned', pose: 'handMouth', look: -1 } ] },
  '6b': { set: 'bedroomR', o: {}, cam: { x: -280, y: -480, z: 1.45 }, chars: [
    { who: R, x: -560, y: 80, s: 640, ex: 'cry', legs: 'sit', look: 1 }, { who: M, x: -180, y: 80, s: 660, ex: 'sob', legs: 'sit', pose: 'handsMouth', look: -1 } ] },
  '6c': { set: 'bedroomR', o: {}, cam: { x: -180, y: -440, z: 2.6 }, chars: [{ who: M, x: -180, y: 80, s: 660, ex: 'sob', legs: 'sit', pose: 'handChest', look: -.6 }] },
  '6d': { set: 'bedroomR', o: {}, cam: { x: -180, y: -440, z: 2.3, r: .04 }, fore: BH(-160, 1600, 3.8), foreBlur: 12, chars: [{ who: M, x: -180, y: 80, s: 660, ex: 'cry', legs: 'sit', pose: 'reach', look: -.6 }] },
  '6e': { set: 'bedroomR', o: {}, cam: { x: -370, y: -470, z: 1.8 }, chars: [
    { who: R, x: -480, y: 80, s: 640, ex: 'sob', legs: 'sit', pose: 'hug', look: 1 }, { who: M, x: -250, y: 80, s: 660, ex: 'closedSad', legs: 'sit', pose: 'hug', look: -1 } ] },
  '6f': { set: 'bedroomR', o: {}, cam: { x: -480, y: -460, z: 2.9 }, chars: [{ who: M, x: -250, y: 80, s: 660, ex: 'closedSad', legs: 'sit', pose: 'hug', look: -1 }, { who: R, x: -480, y: 80, s: 640, ex: 'closedSad', fx: ['tear1'], legs: 'sit', pose: 'hug', look: 1 }] },
  // ================= SEQ 7 · ANG PAGBANGON =================
  '7a': { set: 'kusinaJ', o: { hh: 9, mm: 0, table: true }, cam: { x: 0, y: -560, z: 1.15 }, props: [{ y: -300, d: calc(-40, -300) }, { y: -300, d: smallBook(160, -300, .2) }], chars: [
    { who: R, x: -330, y: 180, s: 740, ex: 'firm', pose: 'point', look: 1 }, { who: M, x: 80, y: 60, s: 680, ex: 'hopeful', legs: 'sit', look: -1 }, { who: 'miguel', x: 470, y: 190, s: 770, ex: 'smile', pose: 'point', look: -1 } ] },
  '7b': { set: 'bokeh', o: {}, cam: {}, overlay: coop },
  '7c': { set: 'kusinaJ', o: {}, cam: { x: 0, y: -560, z: 1.1 }, props: [{ y: 30, d: tripodPhone(-620, -200) }, { y: -330, d: live(-620, -420) }, { y: -300, d: bilaoT(520, -300) }], chars: [
    { who: M, x: -160, y: 170, s: S, ex: 'happy', pose: 'holdHigh', hold: 'bilao', look: -1 }, { who: P, x: 520, y: 60, s: 690, ex: 'smile', legs: 'sit', pose: 'hold', look: -1 } ] },
  '7d': PH(tok({ who: M, ex: 'happy', pose: 'holdHigh', hold: 'bilao' }, ['Kakanin ni Linda 🍡 Order na po!', 'Libreng delivery sa barangay 🛵'], { user: '@kakanin_ni_linda', av: M, likes: '1.2K', liked: true, crew: [{ who: P, ex: 'happy', pose: 'waveBoth' }] }), { w: 760, cols: ['#f2c94c', '#7fc8a8', '#e86a8a'] }),
  '7e': { set: 'bedroomR', o: {}, cam: { x: -450, y: -440, z: 1.9 }, warm: true, extra: zzz(-260, -760), chars: [{ who: M, x: -450, y: 80, s: 660, ex: 'closed', legs: 'sit', pose: 'handChest' }] },
  '7f': { set: 'simbahan', o: { view: 'altar', pew: { x0: -1400, x1: 1400, y: 300 } }, cam: { x: 0, y: -620, z: 1.05 }, props: [{ y: 170, d: veil(-160, 170, 740) }], chars: [
    { who: 'ricaGown', x: -160, y: 170, s: 740, ex: 'laughcry', look: 1 }, { who: 'miguelWed', x: 200, y: 180, s: 770, ex: 'happy', look: -1 } ] },
  '7g': { set: 'simbahan', o: { view: 'altar', guests: false, pew: { x0: -1400, x1: 1400, y: 300 } }, cam: { x: 400, y: -560, z: 1.6 }, chars: [{ who: 'mamaLFormal', x: 420, y: 170, s: 740, ex: 'soft', fx: ['tear1'], pose: 'holdHigh', hold: 'cup', look: -1 }] },
  '7h': { set: 'simbahan', o: { view: 'altar', guests: false, pew: { x0: -1400, x1: 1400, y: 300 } }, cam: { x: 420, y: -480, z: 2.6 }, chars: [{ who: 'mamaLFormal', x: 420, y: 170, s: 740, ex: 'laughcry', pose: 'handChest', look: -1 }] },
  '7i': { set: 'simbahan', o: { view: 'altar', guests: false, pew: { x0: -1400, x1: 1400, y: 300 } }, cam: { x: -160, y: -500, z: 2.6 }, props: [{ y: 170, d: veil(-160, 170, 740) }], chars: [{ who: 'ricaGown', x: -160, y: 170, s: 740, ex: 'laughcry', pose: 'handsMouth', look: 1 }] },
  '7j': { set: 'simbahan', o: { view: 'altar', pew: { x0: -1400, x1: 1400, y: 300 } }, cam: { x: 200, y: -620, z: 1.0 }, extra: confetti(11, 50, -1500, -500), chars: [
    { who: 'miguelWed', x: -420, y: 180, s: 760, ex: 'laughcry', pose: 'waveBoth' }, { who: 'papaLFormal', x: 120, y: 180, s: 760, ex: 'laughcry', pose: 'waveBoth', hold: 'crutch' }, { who: 'mamaLFormal', x: 560, y: 170, s: 740, ex: 'laughcry', pose: 'waveBoth' } ] },
  '7k': { set: 'simbahan', o: { view: 'altar', pew: { x0: -1400, x1: 1400, y: 300 } }, cam: { x: 30, y: -540, z: 1.7 }, chars: [
    { who: 'ricaGown', x: -120, y: 170, s: 740, ex: 'closedSad', fx: ['tear1'], pose: 'hug', look: 1 }, { who: 'mamaLFormal', x: 170, y: 170, s: 740, ex: 'laughcry', pose: 'hug', look: -1 } ] },
  '7l': { set: 'kusinaJ', o: { night: true, hh: 7, mm: 30, table: true }, ...dk, cam: { x: 0, y: -560, z: 1.25 }, props: [{ y: 59, d: bench(-480, 60, 340, 150) }, { y: 59, d: bench(-160, 60, 340, 150) }, { y: 59, d: bench(180, 60, 340, 150) }, { y: 59, d: bench(520, 60, 340, 150) }], chars: [
    { who: R, x: -480, y: 60, s: SR_, ex: 'happy', legs: 'sit', look: 1 }, { who: M, x: -160, y: 60, s: 680, ex: 'laughcry', legs: 'sit', look: 1 }, { who: P, x: 180, y: 60, s: 690, ex: 'happy', legs: 'sit', look: -1 }, { who: 'miguel', x: 520, y: 60, s: 700, ex: 'happy', legs: 'sit', look: -1 } ] },
  '7m': { set: 'kusinaJ', o: { night: true, hh: 7, mm: 40, table: true }, ...dk, cam: { x: 0, y: -720, z: .8 }, props: [{ y: 59, d: bench(-480, 60, 340, 150) }, { y: 59, d: bench(-160, 60, 340, 150) }, { y: 59, d: bench(180, 60, 340, 150) }, { y: 59, d: bench(520, 60, 340, 150) }], chars: [
    { who: R, x: -480, y: 60, s: SR_, ex: 'laughcry', legs: 'sit', look: 1 }, { who: M, x: -160, y: 60, s: 680, ex: 'happy', legs: 'sit', pose: 'pat', look: -1 }, { who: P, x: 180, y: 60, s: 690, ex: 'laughcry', legs: 'sit', look: -1 }, { who: 'miguel', x: 520, y: 60, s: 700, ex: 'smile', legs: 'sit', look: -1 } ] },
};
export const ORDER = Object.keys(SHOTS);

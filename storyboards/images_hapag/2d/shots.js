// Shot list for "Ang Away sa Hapag" (≈4:00, 9:16). Each shot: set + set options (o), camera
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


// ---------- Ang Away sa Hapag pieces ----------
const J = 'jr', JK = 'jrKid', JT = 'jrTeen', PY = 'papaR', PW = 'papaRWork', PO = 'papaROld', MR = 'mamaR', A = 'ana', G = 'gab';
const KS = 470;   // kid size
// a tipped glass and a milk puddle on the table / floor (world space)
const milk = (x, y, big = 1) => (g) => { g.save(); g.translate(x, y); ell(g, 40 * big, 6, 150 * big, 26 * big, '#fbfbf7', 'rgba(0,0,0,.25)', 3); for (let i = 0; i < 4; i++) circ(g, -90 + i * 70 * big, 20 + (i % 2) * 10, 10, '#fbfbf7'); g.rotate(1.35); rect(g, -26, -70, 52, 74, 'rgba(230,240,250,.75)', INK, 4, 6); g.restore(); };
const chainFence = (x0, x1, y0, y1) => (g) => { g.save(); g.strokeStyle = 'rgba(80,80,80,.75)'; g.lineWidth = 4; for (let x = x0; x < x1 + 400; x += 60) { g.beginPath(); g.moveTo(x, y0); g.lineTo(x - 400, y1); g.stroke(); g.beginPath(); g.moveTo(x - 400, y0); g.lineTo(x, y1); g.stroke(); } line(g, x0, y0, x1, y0, '#6a6a6a', 12); g.restore(); };
const doorFrame = (x, y) => (g) => { rect(g, x - 150, y - 900, 300, 900, '#6b4a2b', INK, 6); rect(g, x - 130, y - 880, 260, 880, '#3a2a1e'); };
// screen-space inserts
const spilledMilk = (g) => { g.fillStyle = lingrad(g, 0, 0, 0, H, [[0, '#3a3240'], [1, '#1e1a24']]); g.fillRect(0, 0, W, H);
  rect(g, -40, 760, 1160, 1200, '#c9b08a'); for (let i = 0; i < 9; i++) rect(g, -40 + i * 140, 760, 130, 1200, i % 2 ? '#d6be98' : '#c9b08a'); glow(g, 540, 1000, 700, '#ffe9c0', .3);
  g.save(); g.translate(560, 1150); g.scale(1.6, 1.6); ell(g, 60, 40, 380, 120, '#fbfbf7', 'rgba(0,0,0,.25)', 4); for (let i = 0; i < 9; i++) { const r = rng(20 + i); circ(g, -300 + r() * 700, -60 + r() * 220, 10 + r() * 22, '#fbfbf7'); }
  g.rotate(1.3); rect(g, -80, -230, 160, 240, 'rgba(230,240,250,.8)', INK, 6, 14); rect(g, -66, -120, 132, 110, '#fbfbf7', null, 0, 8); g.restore();
 };
const memo = (g) => { wood(g); lamp(g, 760, 300);
  g.save(); g.translate(540, 860); g.rotate(-.04); g.shadowColor = 'rgba(0,0,0,.35)'; g.shadowBlur = 30; rect(g, -380, -560, 760, 1120, '#fbfbf7', INK, 5, 8); g.shadowBlur = 0;
  text(g, 'MEMORANDUM', 0, -470, 50, '#222', { w: 900 }); line(g, -320, -420, 320, -420, '#999', 3);
  ['Sa lahat ng empleyado:', 'Ikinalulungkot naming ipaalam', 'na magsasara ang kumpanya', 'simula sa katapusan ng buwan.'].forEach((t, i) => text(g, t, -320, -330 + i * 64, 36, '#333', { w: 500, align: 'left' }));
  g.save(); g.translate(40, 140); g.rotate(-.18); rect(g, -300, -80, 600, 160, null, '#c0392b', 10, 16); text(g, 'CLOSURE', 0, 10, 92, '#c0392b', { w: 900 }); g.restore(); g.restore();
  g.save(); g.translate(800, 1560); g.rotate(.1); rect(g, -150, -60, 300, 120, '#d8d2c0', INK, 4, 8); text(g, 'ID · JR', 0, 6, 40, '#333', { w: 900 }); g.restore(); };
const billsJR = (g) => { g.fillStyle = lingrad(g, 0, 0, 0, H, [[0, '#6b4226'], [1, '#3e2414']]); g.fillRect(0, 0, W, H);
  const paper = (x, y, rot, t, lines, col) => { g.save(); g.translate(x, y); g.rotate(rot); g.shadowColor = 'rgba(0,0,0,.4)'; g.shadowBlur = 24; rect(g, -260, -170, 520, 340, '#fbf7ef', INK, 4, 8); g.shadowBlur = 0;
    text(g, t, 0, -110, 44, col, { w: 900 }); lines.forEach((l, i) => text(g, l, -220, -30 + i * 56, 34, '#333', { w: 600, align: 'left' })); g.restore(); };
  paper(560, 480, -.08, 'UPA', ['Buwan: Hulyo', 'Balance: ₱12,000', 'OVERDUE ⚠'], '#c0392b');
  paper(500, 900, .06, 'KURYENTE', ['Bill: ₱3,120', 'DISCONNECTION', 'NOTICE ⚠'], '#d35400');
  paper(570, 1320, -.04, 'TUITION · GAB', ['Kinder · Prep', 'Balance: ₱8,500', 'Due: Hulyo 30'], '#2f6fd6');
  paper(460, 1700, .05, 'CREDIT CARD', ['Minimum due', '₱4,800'], '#8e44ad'); };
const boxInsert = (g) => { wood(g); lamp(g, 760, 280);
  g.save(); g.translate(540, 1300); rect(g, -440, -260, 880, 520, '#b88f66', INK, 6, 8); rect(g, -470, -300, 940, 70, '#a07a52', INK, 5, 8); g.restore();
  [[-.12, 330, 700, 'Grade 1 · 89'], [.08, 560, 640, 'Grade 3 · 91'], [-.05, 760, 760, 'Grade 6 · 89']].forEach(([r, x, y, t]) => { g.save(); g.translate(x, y); g.rotate(r); g.shadowColor = 'rgba(0,0,0,.3)'; g.shadowBlur = 18; rect(g, -170, -230, 340, 460, '#fbf7ef', INK, 4, 8); g.shadowBlur = 0; rect(g, -170, -230, 340, 60, '#2f6fd6', null, 0, 8); text(g, 'REPORT CARD', 0, -198, 30, '#fff', { w: 900 }); for (let i = 0; i < 6; i++) line(g, -130, -130 + i * 50, 130, -130 + i * 50, '#bbb', 3); text(g, t, 0, 190, 34, '#c0392b', { w: 900 }); g.restore(); });
  g.save(); g.translate(560, 1260); g.rotate(.06); g.shadowColor = 'rgba(0,0,0,.4)'; g.shadowBlur = 24; rect(g, -320, -220, 640, 440, '#fbfbf7', INK, 4, 6); g.shadowBlur = 0; g.filter = 'sepia(.8)';
  rect(g, -290, -190, 580, 330, '#c9a46a'); rect(g, -290, 40, 580, 100, '#a88a5a'); drawChar(g, { who: 'jrTeen', x: 0, y: 130, s: 300, ex: 'happy', pose: 'holdHigh', hold: 'ball', shadow: false });
  g.filter = 'none'; g.strokeStyle = 'rgba(60,60,60,.8)'; g.lineWidth = 4; for (let x = -290; x < 330; x += 40) { g.beginPath(); g.moveTo(x, -190); g.lineTo(x + 330, 140); g.stroke(); g.beginPath(); g.moveTo(x + 330, -190); g.lineTo(x, 140); g.stroke(); }
  text(g, 'Champion! · 2007', 0, 185, 34, '#6b4a2b', { w: 800 }); g.restore(); };
const callsP = (g, w, h) => SCREENS.callLog([{ name: 'Papa (3)', sub: '📞 Missed call', time: 'Okt 12', missed: true, av: '#c9a46a' }, { name: 'Ana ❤', sub: 'Outgoing', time: 'Okt 12', av: '#e86a8a' }, { name: 'Papa', sub: '📞 Missed call', time: 'Okt 12, 2024', missed: true, av: '#c9a46a' }, { name: 'Papa', sub: '📞 Missed call', time: 'Okt 12, 2023', missed: true, av: '#c9a46a' }, { name: 'Boss', sub: 'Incoming', time: 'Set 30', av: '#9ab' }], 0)(g, w, h);
const ghostP = ghost({ who: 'papaR', x: 400, y: 200, s: 800, ex: 'shout', pose: 'pointAngry', look: -1, alpha: .32 });
const tbl = (o = {}) => ({ night: true, table: true, ...o });
const seats3 = (xs) => xs.map(x => ({ y: 59, d: bench(x, 60, 300, 150) }));

export const SHOTS = {
  // ================= SEQ 1 · HOOK: ANG SIGAW =================
  '1a': { set: 'kusinaJ', o: tbl({ hh: 8, mm: 47 }), ...dk, cam: { x: 120, y: -470, z: 2.7, r: -.1 }, extra: exclaim(-120, -900), chars: [{ who: J, x: 120, y: 180, s: 780, ex: 'shout', pose: 'pointAngry', look: -1 }] },
  '1b': { set: 'bokeh', o: {}, cam: {}, overlay: spilledMilk },
  '1c': { set: 'kusinaJ', o: tbl(), ...dk, cam: { x: 120, y: -520, z: 1.7, r: .05 }, fore: BH(-260, 1500, 3.2, '#3a2a20'), foreBlur: 12, chars: [{ who: J, x: 200, y: 180, s: 780, ex: 'angry', pose: 'fists', look: -1 }] },
  '1d': { set: 'kusinaJ', o: tbl(), ...dk, cam: { x: -320, y: -300, z: 2.4 }, props: [{ y: 40, d: milk(-60, 30) }], chars: [{ who: G, x: -360, y: 170, s: KS, ex: 'sob', pose: 'handsMouth', look: 1 }] },
  // ================= SEQ 2 · ANG TATAY KO (1996) =================
  '2a': { set: 'kusinaJ', o: { hh: 6, mm: 30, table: true }, ...F, cam: { x: 0, y: -600, z: 1.05 }, props: [{ y: 59, d: bench(-300, 60, 300, 150) }], chars: [
    { who: JK, x: -300, y: 60, s: KS, ex: 'neutral', legs: 'sit', look: 1 }, { who: MR, x: 380, y: 170, s: 730, ex: 'soft', pose: 'hold', hold: 'ladle', look: -1 } ] },
  '2b': { set: 'kusinaJ', o: { hh: 7, mm: 10 }, ...F, cam: { x: 420, y: -380, z: 1.6, r: .04 }, chars: [{ who: PW, x: 460, y: 190, s: 800, ex: 'firm', look: -1 }] },
  '2c': { set: 'kusinaJ', o: { hh: 7, mm: 30, table: true }, ...F, cam: { x: 0, y: -560, z: 1.2 }, props: seats3([-420, 60, 480]), chars: [
    { who: JK, x: -420, y: 60, s: KS, ex: 'worried', legs: 'sit', look: 1 }, { who: MR, x: 60, y: 60, s: 680, ex: 'sad', legs: 'sit', look: -1 }, { who: PY, x: 480, y: 60, s: 720, ex: 'firm', legs: 'sit', look: -1 } ] },
  '2d': { set: 'kusinaJ', o: { table: true }, ...F, cam: { x: -380, y: -360, z: 2.3 }, props: [{ y: 59, d: bench(-420, 60, 300, 150) }, { y: 70, d: milk(-150, -230, .7) }], chars: [{ who: JK, x: -420, y: 60, s: KS, ex: 'shock', legs: 'sit', pose: 'dropCup', look: 1 }] },
  '2e': { set: 'kusinaJ', o: {}, ...F, cam: { x: 300, y: -470, z: 2.6, r: .09 }, extra: exclaim(80, -900), chars: [{ who: PY, x: 300, y: 190, s: 800, ex: 'shout', pose: 'pointAngry', look: -1 }] },
  '2f': { set: 'kusinaJ', o: {}, ...F, cam: { x: -620, y: -200, z: 2.2 }, chars: [{ who: JK, x: -640, y: 170, s: 380, ex: 'sob', legs: 'sit', pose: 'handsMouth', look: .6 }] },
  '2g': { set: 'kusinaJ', o: {}, ...F, cam: { x: 0, y: -520, z: 1.25 }, mv: 0, chars: [{ who: JK, x: -360, y: 170, s: KS, ex: 'sad', pose: 'reach', look: 1 }, { who: PY, x: 360, y: 190, s: 800, ex: 'firm', look: 1, flip: true }] },
  '2h': { set: 'kusinaJ', o: { table: true }, ...F, cam: { x: -300, y: -330, z: 2.0 }, chars: [{ who: JK, x: -300, y: 170, s: KS, ex: 'hopeful', pose: 'holdHigh', hold: 'report', look: 1 }] },
  '2i': { set: 'kusinaJ', o: {}, ...F, cam: { x: 300, y: -500, z: 2.7 }, fore: BH(-120, 1560, 3.2), foreBlur: 12, chars: [{ who: PY, x: 300, y: 190, s: 800, ex: 'firm', pose: 'hold', hold: 'report', look: -1 }] },
  '2j': { set: 'familyDay', o: {}, ...F, cam: { x: -100, y: -560, z: 1.15 }, chars: [{ who: JT, x: -300, y: 190, s: 760, ex: 'sad', pose: 'hold', hold: 'ball', look: 1 }] },
  '2k': { set: 'kusinaJ', o: { night: true }, ...F, cam: { x: 0, y: -520, z: 1.3, r: -.06 }, chars: [{ who: JT, x: -330, y: 190, s: 770, ex: 'angry', pose: 'fists', look: 1 }, { who: PY, x: 330, y: 190, s: 800, ex: 'angry', pose: 'pointAngry', look: -1 }] },
  '2l': { set: 'kusinaJ', o: { night: true }, ...F, cam: { x: -330, y: -480, z: 2.6, r: .08 }, chars: [{ who: JT, x: -330, y: 190, s: 770, ex: 'shout', pose: 'pointAngry', fx: ['tear1'], look: 1 }] },
  '2m': { set: 'bakuran', o: {}, ...F, cam: { x: -60, y: -600, z: .95 }, chars: [{ who: JT, x: -480, y: 190, s: 760, ex: 'sad', pose: 'hold', hold: 'bag', look: -1, legs: 'walk' }, { who: MR, x: 360, y: 180, s: 730, ex: 'cry', pose: 'handChest', look: -1 }] },
  // ================= SEQ 3 · ANG PANGAKO =================
  '3a': { set: 'simbahan', o: { view: 'altar', guests: false }, cam: { x: 0, y: -600, z: 1.15 }, extra: confetti(7, 40, -1500, -500), chars: [{ who: 'jrWed', x: -170, y: 170, s: 760, ex: 'happy', look: 1 }, { who: 'anaGown', x: 170, y: 170, s: 730, ex: 'happy', look: -1 }] },
  '3b': { set: 'hospitalR', o: {}, cam: { x: 0, y: -520, z: 1.4 }, chars: [{ who: J, x: 0, y: 180, s: 780, ex: 'laughcry', pose: 'hold', hold: 'baby' }] },
  '3c': { set: 'hospitalR', o: {}, cam: { x: 20, y: -420, z: 2.9 }, chars: [{ who: J, x: 0, y: 180, s: 780, ex: 'soft', pose: 'hold', hold: 'baby', fx: ['tear1'] }] },
  '3d': { ...PH(callsP, { cols: ['#2b3a55', '#7fa8ff'] }) },
  // ================= SEQ 4 · ANG GABING IYON =================
  '4a': { set: 'bokeh', o: {}, cam: {}, overlay: memo },
  '4b': { set: 'bokeh', o: {}, cam: {}, overlay: billsJR },
  '4c': { set: 'kusinaJ', o: tbl({ hh: 8, mm: 45 }), ...dk, cam: { x: 0, y: -560, z: 1.15 }, props: seats3([-420, 60, 480]), chars: [
    { who: G, x: -420, y: 60, s: KS, ex: 'shock', legs: 'sit', pose: 'dropCup', look: 1 }, { who: A, x: 60, y: 60, s: 680, ex: 'worried', legs: 'sit', look: -1 }, { who: J, x: 480, y: 60, s: 720, ex: 'tired', legs: 'sit', look: -1 } ] },
  '4d': { set: 'kusinaJ', o: tbl(), ...dk, cam: { x: 470, y: -400, z: 3.0 }, props: [{ y: 59, d: bench(480, 60, 300, 150) }], chars: [{ who: J, x: 480, y: 60, s: 720, ex: 'angry', legs: 'sit', look: -1 }] },
  '4e': { set: 'kusinaJ', o: tbl(), ...dk, cam: { x: 200, y: -330, z: 1.7, r: -.1 }, extra: exclaim(-60, -980), chars: [{ who: J, x: 200, y: 190, s: 800, ex: 'shout', pose: 'pointAngry', look: -1 }] },
  '4f': { set: 'kusinaJ', o: tbl(), ...dk, cam: { x: -250, y: -520, z: 1.4 }, chars: [{ who: A, x: -150, y: 180, s: 730, ex: 'shock', pose: 'hug', look: -1 }, { who: G, x: -380, y: 190, s: KS, ex: 'sob', pose: 'handsMouth', look: 1 }] },
  '4g': { set: 'kusinaJ', o: tbl(), ...dk, cam: { x: 170, y: -470, z: 2.0 }, extra: ghostP, chars: [{ who: J, x: -60, y: 190, s: 800, ex: 'stunned', look: 1 }] },
  '4h': { set: 'kusinaJ', o: tbl(), ...dk, cam: { x: -250, y: -470, z: 2.2 }, fore: BH(260, 1560, 3.2), foreBlur: 12, chars: [{ who: A, x: -250, y: 180, s: 730, ex: 'sad', pose: 'hug', fx: ['tear1'], look: 1 }, { who: G, x: -470, y: 190, s: KS, ex: 'cry', look: 1 }] },
  '4i': { set: 'kusinaJ', o: tbl(), ...dk, cam: { x: 200, y: -260, z: 1.6 }, props: [{ y: 200, d: milk(-80, 190, 1.2) }], chars: [{ who: J, x: 250, y: 180, s: 600, ex: 'sob', legs: 'sit', pose: 'handsMouth', look: -1 }] },
  // ================= SEQ 5 · ANG PAG-UWI =================
  '5a': { set: 'bakuran', o: {}, cam: { x: -200, y: -600, z: 1.0 }, chars: [{ who: J, x: -360, y: 190, s: 760, ex: 'worried', pose: 'hold', hold: 'bag', look: 1, legs: 'walk' }] },
  '5b': { set: 'bakuran', o: {}, cam: { x: 450, y: -480, z: 1.6 }, props: [{ y: 59, d: bench(460, 60, 340, 160) }], chars: [{ who: PO, x: 460, y: 60, s: 700, ex: 'tired', legs: 'sit', pose: 'hold', hold: 'radio', look: -1 }] },
  '5c': { set: 'bakuran', o: {}, cam: { x: 300, y: -520, z: 1.5 }, fore: BH(-150, 1600, 3.6), foreBlur: 12, props: [{ y: 59, d: bench(460, 60, 340, 160) }], chars: [{ who: PO, x: 460, y: 60, s: 640, ex: 'tired', legs: 'sit', pose: 'hold', hold: 'radio', look: -1 }] },
  '5d': { set: 'bakuran', o: {}, cam: { x: 460, y: -420, z: 2.8 }, props: [{ y: 59, d: bench(460, 60, 340, 160) }], chars: [{ who: PO, x: 460, y: 60, s: 700, ex: 'stunned', legs: 'sit', pose: 'hold', hold: 'radio', look: -1 }] },
  '5e': { set: 'bakuran', o: {}, cam: { x: 300, y: -520, z: 1.3 }, props: [{ y: 59, d: bench(300, 60, 680, 160) }], chars: [{ who: J, x: 130, y: 60, s: 690, ex: 'worried', legs: 'sit', look: 1 }, { who: PO, x: 470, y: 60, s: 700, ex: 'sad', legs: 'sit', look: -1 }] },
  '5f': { set: 'bakuran', o: {}, cam: { x: 130, y: -420, z: 2.7 }, fore: BH(960, 1600, 3.2, '#d8d4cc'), foreBlur: 12, props: [{ y: 59, d: bench(300, 60, 680, 160) }], chars: [{ who: J, x: 130, y: 60, s: 690, ex: 'cry', legs: 'sit', look: 1 }] },
  '5g': { set: 'bakuran', o: {}, cam: { x: 470, y: -420, z: 2.6 }, props: [{ y: 59, d: bench(300, 60, 680, 160) }], chars: [{ who: PO, x: 470, y: 60, s: 700, ex: 'sad', legs: 'sit', look: .2 }] },
  '5h': { set: 'bakuran', o: {}, cam: { x: 470, y: -430, z: 2.4 }, fore: BH(80, 1600, 3.2), foreBlur: 12, props: [{ y: 59, d: bench(300, 60, 680, 160) }], chars: [{ who: PO, x: 470, y: 60, s: 700, ex: 'sad', legs: 'sit', fx: ['tear1'], look: -1 }] },
  '5i': { set: 'kusinaJ', o: { night: true, table: true, hh: 2, mm: 10 }, ...F, cam: { x: 300, y: -460, z: 1.9 }, props: [{ y: 59, d: bench(300, 60, 300, 150) }], chars: [{ who: PY, x: 300, y: 60, s: 720, ex: 'cry', legs: 'sit', pose: 'handsMouth', look: -1 }] },
  '5j': { set: 'bakuran', o: {}, cam: { x: 470, y: -400, z: 3.0 }, props: [{ y: 59, d: bench(300, 60, 680, 160) }], chars: [{ who: PO, x: 470, y: 60, s: 700, ex: 'sob', legs: 'sit', fx: ['tear1'], look: -1 }] },
  '5k': { set: 'bedroomR', o: {}, cam: { x: -20, y: -540, z: 1.2 }, chars: [{ who: PO, x: -300, y: 190, s: 760, ex: 'soft', pose: 'hold', hold: 'oldbox', look: 1 }, { who: J, x: 260, y: 190, s: 780, ex: 'stunned', look: -1 }] },
  '5l': { set: 'bokeh', o: {}, cam: {}, overlay: boxInsert },
  '5m': { set: 'familyDay', o: {}, ...F, cam: { x: 300, y: -520, z: 1.6 }, props: [{ y: 400, d: chainFence(-800, 1400, -900, 260) }], chars: [{ who: PW, x: 360, y: 190, s: 780, ex: 'soft', look: -1 }] },
  // ================= SEQ 6 · ANG YAKAP =================
  '6a': { set: 'bedroomR', o: {}, cam: { x: 0, y: -520, z: 1.6 }, chars: [{ who: J, x: -110, y: 190, s: 780, ex: 'sob', pose: 'hug', look: 1 }, { who: PO, x: 110, y: 190, s: 740, ex: 'cry', pose: 'hug', look: -1 }] },
  '6b': { set: 'bedroomR', o: {}, cam: { x: 120, y: -460, z: 2.7 }, fore: BH(-220, 1580, 3.4), foreBlur: 12, chars: [{ who: PO, x: 110, y: 190, s: 740, ex: 'cry', pose: 'hug', fx: ['tear1'], look: -1 }] },
  // ================= SEQ 7 · ANG HULI =================
  '7a': { set: 'kusinaJ', o: { hh: 6, mm: 20 }, cam: { x: 0, y: -460, z: 1.5 }, chars: [{ who: J, x: 180, y: 190, s: 620, ex: 'cry', legs: 'sit', look: -1 }, { who: G, x: -220, y: 190, s: KS, ex: 'worried', look: 1 }] },
  '7b': { set: 'kusinaJ', o: {}, cam: { x: 180, y: -330, z: 2.8 }, chars: [{ who: J, x: 180, y: 190, s: 620, ex: 'cry', legs: 'sit', fx: ['tear1'], look: -1 }] },
  '7c': { set: 'kusinaJ', o: {}, cam: { x: 0, y: -380, z: 2.0 }, chars: [{ who: J, x: 90, y: 190, s: 620, ex: 'laughcry', legs: 'sit', pose: 'hug', look: -1 }, { who: G, x: -90, y: 190, s: KS, ex: 'cry', pose: 'hug', look: 1 }] },
  '7d': { set: 'kusinaJ', o: {}, cam: { x: -90, y: -260, z: 2.9 }, chars: [{ who: G, x: -90, y: 190, s: KS, ex: 'soft', pose: 'hug', fx: ['tear1'], look: 1 }] },
  '7e': { set: 'kusinaJ', o: { table: true }, cam: { x: 0, y: -520, z: 1.3 }, props: [{ y: 70, d: milk(-60, -230, .8) }], chars: [{ who: J, x: 220, y: 190, s: 780, ex: 'laughcry', pose: 'reach', look: -1 }, { who: G, x: -300, y: 190, s: KS, ex: 'happy', pose: 'reach', look: 1 }] },
  '7f': { set: 'kusinaJ', o: { table: true, hh: 12, mm: 15 }, cam: { x: 0, y: -560, z: 1.1 }, props: seats3([-520, -180, 170, 520]), chars: [
    { who: G, x: -520, y: 60, s: KS, ex: 'happy', legs: 'sit', look: 1 }, { who: A, x: -180, y: 60, s: 680, ex: 'smile', legs: 'sit', look: 1 }, { who: J, x: 170, y: 60, s: 720, ex: 'happy', legs: 'sit', look: -1 }, { who: PO, x: 520, y: 60, s: 700, ex: 'happy', legs: 'sit', look: -1 } ] },
  '7g': { set: 'kusinaJ', o: { table: true }, cam: { x: 420, y: -440, z: 2.0 }, props: [...seats3([170, 520]), { y: 70, d: milk(380, -230, .7) }], chars: [{ who: J, x: 170, y: 60, s: 720, ex: 'laughcry', legs: 'sit', look: 1 }, { who: PO, x: 520, y: 60, s: 700, ex: 'laughcry', legs: 'sit', pose: 'dropCup', look: -1 }] },
  '7h': { set: 'kusinaJ', o: { table: true }, cam: { x: 170, y: -420, z: 2.7 }, props: seats3([170]), chars: [{ who: J, x: 170, y: 60, s: 720, ex: 'soft', legs: 'sit', look: .3 }] },
  '7i': { set: 'kusinaJ', o: { table: true, hh: 12, mm: 30 }, cam: { x: 0, y: -520, z: 1.35 }, props: seats3([-520, -180, 170, 520]), chars: [
    { who: G, x: -520, y: 60, s: KS, ex: 'laughcry', legs: 'sit', look: 1 }, { who: A, x: -180, y: 60, s: 680, ex: 'happy', legs: 'sit', look: 1 }, { who: J, x: 170, y: 60, s: 720, ex: 'smile', legs: 'sit', look: 1 }, { who: PO, x: 520, y: 60, s: 700, ex: 'happy', legs: 'sit', look: -1 } ] },
  '7j': { set: 'kusinaJ', o: { table: true, hh: 12, mm: 40 }, cam: { x: 0, y: -720, z: .8 }, props: seats3([-520, -180, 170, 520]), chars: [
    { who: G, x: -520, y: 60, s: KS, ex: 'happy', legs: 'sit', look: 1 }, { who: A, x: -180, y: 60, s: 680, ex: 'happy', legs: 'sit', look: 1 }, { who: J, x: 170, y: 60, s: 720, ex: 'happy', legs: 'sit', look: -1 }, { who: PO, x: 520, y: 60, s: 700, ex: 'happy', legs: 'sit', look: -1 } ] },
};
export const ORDER = Object.keys(SHOTS);

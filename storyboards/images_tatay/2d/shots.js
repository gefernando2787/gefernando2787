// Shot list for "Hindi Kita Tatay" (≈4:00, 9:16). Each shot: set + set options (o), camera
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


// ---------- Hindi Kita Tatay pieces ----------
const PK = 'paoloK', PT = 'paoloT', PC = 'paoloC', PE = 'paoloE', PG = 'paoloG', R = 'ramon', RO = 'ramonOld', RP = 'ramonPolo', RB = 'ramonBarong', M = 'mamaP', MO = 'mamaPOld', B = 'bea';
const KS = 470;
const tbl = (o = {}) => ({ table: true, ...o });
const seats = (xs) => xs.map(x => ({ y: 59, d: bench(x, 60, 300, 150) }));
// a passenger jeepney, side view, wheels on y (world space). flip = facing left. sign = text on the side panel.
const jeep = (x, y, s = 1, o = {}) => (g) => {
  const body = o.body || '#c9ced6', acc = o.acc || '#e74c3c', acc2 = o.acc2 || '#2f6fd6';
  g.save(); g.translate(x, y); g.scale(o.flip ? -s : s, s);
  if (o.lower) { rect(g, -760, -440, 1520, 320, body, INK, 6, 10); rect(g, -760, -440, 1520, 40, acc2, INK, 4); rect(g, -760, -170, 1520, 30, acc, INK, 4); for (let i = 0; i < 12; i++) line(g, -740 + i * 125, -395, -740 + i * 125, -180, 'rgba(255,255,255,.35)', 4); rect(g, 760, -470, 300, 350, body, INK, 6, 14); rect(g, 1040, -400, 40, 240, '#8a8e96', INK, 4, 6); circ(g, 1050, -430, 26, '#fff7c0', INK, 4); for (const wx of [-470, 760]) { circ(g, wx, -100, 115, '#1e1e22', INK, 6); circ(g, wx, -100, 55, '#b8bcc4', INK, 5); circ(g, wx, -100, 14, '#555'); } g.restore(); if (o.sign) text(g, o.sign, x + (o.flip ? 0 : 0), y - 290 * s, (o.signSize || 110) * s, o.signCol || '#c0392b', { w: 900, stroke: '#fff', slw: 8 * s }); return; }
  ell(g, 100, 8, 1000, 40, 'rgba(0,0,0,.18)');
  rect(g, -760, -640, 1520, 40, acc, INK, 6, 10);                                    // roof edge
  rect(g, -720, -680, 1440, 44, '#e8e4dc', INK, 5, 12);                               // roof
  for (let i = 0; i < 7; i++) rect(g, -700 + i * 200, -600, 30, 170, body, INK, 4);   // pillars
  rect(g, -730, -600, 1460, 170, 'rgba(40,50,70,.55)', INK, 5, 6);                    // open windows
  for (let i = 0; i < 7; i++) rect(g, -700 + i * 200, -600, 30, 170, body, INK, 4);
  rect(g, -760, -440, 1520, 320, body, INK, 6, 10);                                   // stainless body
  rect(g, -760, -440, 1520, 40, acc2, INK, 4); rect(g, -760, -170, 1520, 30, acc, INK, 4);
  for (let i = 0; i < 12; i++) line(g, -740 + i * 125, -395, -740 + i * 125, -180, 'rgba(255,255,255,.35)', 4);
  rect(g, 760, -470, 300, 350, body, INK, 6, 14);                                    // hood + cab front
  poly(g, [[760, -600], [900, -600], [1000, -470], [760, -470]], 'rgba(120,170,220,.75)', INK, 5);  // windshield
  rect(g, 1040, -400, 40, 240, '#8a8e96', INK, 4, 6); for (let i = 0; i < 5; i++) line(g, 1046, -380 + i * 45, 1074, -380 + i * 45, INK, 3);
  circ(g, 1050, -430, 26, '#fff7c0', INK, 4);                                         // headlight
  g.save(); g.translate(960, -500); for (const dx of [-60, 0]) { poly(g, [[dx - 20, 0], [dx + 10, -70], [dx + 30, -60], [dx + 20, 0]], '#e8e4dc', INK, 3); } g.restore();  // hood horses
  rect(g, -800, -150, 60, 40, '#8a8e96', INK, 4, 4); rect(g, -790, -470, 30, 300, '#8a8e96', INK, 4, 4);   // rear step / handle
  for (const wx of [-470, 760]) { circ(g, wx, -100, 115, '#1e1e22', INK, 6); circ(g, wx, -100, 55, '#b8bcc4', INK, 5); circ(g, wx, -100, 14, '#555'); }
  g.restore();
  const tx = (dx, ty, t, size, col, w = 900) => text(g, t, x + (o.flip ? -dx : dx) * s, y + ty * s, size * s, col, { w, stroke: '#fff', slw: 8 * s });
  if (o.sign) tx(0, -290, o.sign, o.signSize || 110, o.signCol || '#c0392b');
  tx(100, -712, o.route || 'BAYAN · PALENGKE', 46, '#1e2a5a', 800);
};
// the wash basin (batya) with suds
const batya = (x, y) => (g) => { ell(g, x, y - 20, 230, 70, '#5aa0d8', INK, 6); rect(g, x - 230, y - 90, 460, 70, '#4a90c8', INK, 6, 6); ell(g, x, y - 90, 230, 60, '#dff2ff', INK, 5); for (let i = 0; i < 8; i++) circ(g, x - 150 + i * 42, y - 100 - (i % 3) * 12, 22, '#fbfbf7', INK, 2); };
const garage = (x, y) => (g) => { rect(g, x - 900, y - 1100, 1800, 1100, '#cfc6b4', INK, 6); rect(g, x - 840, y - 1040, 1680, 1040, '#8f8676'); for (let i = 0; i < 10; i++) line(g, x - 840, y - 1040 + i * 104, x + 840, y - 1040 + i * 104, 'rgba(0,0,0,.1)', 4); ell(g, x - 80, y - 20, 420, 50, 'rgba(30,30,30,.45)'); ell(g, x + 260, y - 30, 160, 26, 'rgba(30,30,30,.35)'); rect(g, x - 300, y - 1000, 600, 130, '#f2c94c', INK, 5, 8); text(g, 'GARAHE', x, y - 935, 70, '#5a3a1a', { w: 900 }); circ(g, x + 650, y - 110, 110, '#1e1e22', INK, 6); circ(g, x + 650, y - 110, 50, '#8f8676', INK, 4); };
const busStop = (x, y) => (g) => { line(g, x, y, x, y - 900, '#6a6a72', 16); rect(g, x - 220, y - 1000, 440, 140, '#2f6fd6', INK, 5, 10); text(g, 'BUS · PROBINSYA', x, y - 930, 46, '#fff', { w: 900 }); };
const bangketa = (x0, x1, y) => (g) => { rect(g, x0, y - 40, x1 - x0, 90, '#b8b2a6', INK, 5); for (let x = x0; x < x1; x += 160) line(g, x, y - 40, x, y + 50, 'rgba(0,0,0,.25)', 3); };
const fumes = (x, y) => (g) => { for (let i = 0; i < 6; i++) { g.save(); g.globalAlpha = .28 - i * .035; circ(g, x - i * 70, y - i * 40, 50 + i * 22, '#8a8a92'); g.restore(); } };
const ghostT = ghost({ who: 'paoloT', x: -380, y: 190, s: 760, ex: 'shout', pose: 'pointAngry', look: 1, alpha: .3 });
const exclaimW = (x, y) => (g) => { text(g, '!!', x, y, 120, '#e74c3c', { w: 900, stroke: '#fff', slw: 14 }); };
const clock2 = (x, y) => (g) => { circ(g, x, y, 90, '#fbfbf7', INK, 6); line(g, x, y, x, y - 60, INK, 7); line(g, x, y, x + 38, y + 22, INK, 7); circ(g, x, y, 8, INK); };
const coins = (x, y) => (g) => { for (let i = 0; i < 7; i++) ell(g, x - 60 + (i % 4) * 36, y - Math.floor(i / 4) * 16, 22, 9, '#d4ac0d', INK, 2); };
// ----- screen-space inserts -----
const receipts = (g) => { wood(g); lamp(g, 760, 260);
  g.save(); g.translate(560, 1480); g.rotate(.05); rect(g, -380, -260, 760, 520, '#d9c08a', '#a8884a', 6, 8); line(g, -380, -260, 0, 40, '#a8884a', 5); line(g, 380, -260, 0, 40, '#a8884a', 5); text(g, 'MGA RESIBO', 0, 160, 44, '#6b4a1a', { w: 900 }); g.restore();
  const rc = (x, y, rot, t, amt, hl) => { g.save(); g.translate(x, y); g.rotate(rot); g.shadowColor = 'rgba(0,0,0,.35)'; g.shadowBlur = 22; rect(g, -300, -190, 600, 380, '#fbf9f2', INK, 4, 6); g.shadowBlur = 0;
    text(g, 'OPISYAL NA RESIBO', 0, -140, 30, '#7a7a7a', { w: 900 }); text(g, t, 0, -80, 40, '#1e2a5a', { w: 900 }); text(g, amt, 0, -20, 52, '#333', { w: 900 });
    if (hl) rect(g, -250, 40, 500, 70, 'rgba(255,230,80,.75)', null, 0, 8); text(g, 'Bayad ni: RAMON DIZON', 0, 88, 36, '#c0392b', { w: 900 }); text(g, 'Para kay: Paolo', 0, 140, 28, '#555', { w: 600 }); g.restore(); };
  rc(420, 440, -.1, 'TUITION · 1st Sem', '₱28,500', false);
  rc(680, 760, .08, 'DORMITORYO', '₱4,500 / buwan', false);
  rc(470, 1090, -.04, 'TUITION · 4th Year', '₱31,200', true); };
const entourage = (updated) => (g) => { wood(g); lamp(g, 760, 260);
  g.save(); g.translate(540, 940); g.rotate(-.03); g.shadowColor = 'rgba(0,0,0,.35)'; g.shadowBlur = 30; rect(g, -400, -620, 800, 1240, '#fbfbf7', INK, 5, 8); g.shadowBlur = 0;
  text(g, 'ENTOURAGE', 0, -530, 60, '#8a6a2a', { w: 900 }); text(g, 'Paolo ❤ Bea', 0, -460, 40, '#c9a033', { w: 700 }); line(g, -320, -420, 320, -420, '#d8b860', 4);
  [['Principal Sponsors', 'Ninong Ben · Ninang Joy'], ['Best Man', 'Migs'], ['Maid of Honor', 'Trish']].forEach(([a, b], i) => { text(g, a, 0, -340 + i * 150, 34, '#8a8a8a', { w: 700 }); text(g, b, 0, -290 + i * 150, 42, '#333', { w: 700 }); });
  rect(g, -340, 150, 680, 260, updated ? 'rgba(255,230,120,.35)' : 'rgba(0,0,0,.03)', '#d8b860', 4, 12);
  text(g, 'Maghahatid sa altar:', 0, 210, 38, '#8a6a2a', { w: 800 }); text(g, 'Mama', updated ? -110 : 0, 300, 70, '#333', { w: 900 });
  if (updated) { text(g, 'at Papa ❤', 150, 310, 62, '#c0392b', { w: 900, rot: -.06 }); }
  else { text(g, '?', 260, 300, 70, '#c0c0c0', { w: 900 }); }
  g.restore();
  g.save(); g.translate(820, 1640); g.rotate(.4); rect(g, -200, -16, 400, 32, '#2f6fd6', INK, 4, 14); poly(g, [[200, -14], [250, 0], [200, 14]], '#fbfbf7', INK, 3); g.restore(); };
const nightSky = (g) => { g.save(); g.fillStyle = 'rgba(20,24,60,.35)'; g.fillRect(0, 0, W, H); g.restore(); };
const N0 = { tint: '#8f98d0' };   // night
const D0 = { tint: '#ffd9b0' };   // late afternoon

export const SHOTS = {
  // ================= SEQ 1 · HOOK =================
  '1a': { set: 'bakuran', o: {}, ...N0, cam: { x: -300, y: -470, z: 2.5, r: -.09 }, extra: exclaimW(-80, -960), chars: [{ who: PT, x: -320, y: 190, s: 770, ex: 'shout', pose: 'pointAngry', look: 1 }, { who: R, x: 420, y: 190, s: 800, ex: 'stunned', look: -1 }] },
  '1b': { set: 'bakuran', o: {}, ...N0, cam: { x: 420, y: -470, z: 2.7 }, fore: BH(-120, 1560, 3.2), foreBlur: 12, chars: [{ who: R, x: 420, y: 190, s: 800, ex: 'sad', look: -1 }] },
  '1c': { set: 'street', o: { gate: false, trike: false }, ...N0, cam: { x: 200, y: -420, z: 1.6 }, props: [{ y: 100, d: jeep(-300, 300, .95, { sign: 'BYAHENG RAMON' }) }], extra: coins(520, 100), chars: [{ who: R, x: 420, y: 300, s: 700, ex: 'tired', legs: 'sit', look: -1 }] },
  '1d': { set: 'bedroomR', o: {}, cam: { x: 0, y: -470, z: 2.4 }, chars: [{ who: PE, x: 0, y: 190, s: 780, ex: 'stunned', pose: 'hold', hold: 'sobre', fx: ['tear1'] }] },
  // ================= SEQ 2 · SI MANG RAMON (sepia) =================
  '2a': { set: 'bakuran', o: {}, ...F, ...N0, cam: { x: 0, y: -540, z: 1.2 }, chars: [{ who: PK, x: -300, y: 190, s: KS, ex: 'cry', pose: 'reach', look: 1 }, { who: 'tatayReal', x: 380, y: 190, s: 800, ex: 'neutral', pose: 'hold', hold: 'bag', look: 1, legs: 'walk', alpha: .85 }] },
  '2b': { set: 'bakuran', o: {}, ...F, cam: { x: 100, y: -440, z: 1.6 }, props: [{ y: 200, d: batya(220, 200) }], chars: [{ who: M, x: 220, y: 90, s: 620, ex: 'tired', legs: 'sit', fx: ['sweat'], look: -1 }, { who: PK, x: -300, y: 190, s: KS, ex: 'sad', look: 1 }] },
  '2c': { set: 'bakuran', o: {}, ...F, cam: { x: 0, y: -560, z: 1.0 }, props: [{ y: 80, d: jeep(-50, 80, .7, { sign: 'BYAHENG RAMON', signSize: 120 }) }], chars: [{ who: M, x: -60, y: 200, s: 760, ex: 'hopeful', look: 1 }, { who: R, x: 260, y: 200, s: 800, ex: 'soft', look: -1 }, { who: PK, x: -480, y: 200, s: KS, ex: 'worried', look: 1 }] },
  '2d': { set: 'bakuran', o: {}, ...F, cam: { x: 260, y: -500, z: 2.7 }, fore: BH(-160, 1600, 2.6), foreBlur: 12, chars: [{ who: R, x: 260, y: 200, s: 800, ex: 'happy', pose: 'wave', look: -1 }] },
  '2e': { set: 'simbahan', o: { view: 'altar', guests: false }, ...F, cam: { x: 0, y: -600, z: 1.15 }, extra: confetti(7, 40, -1500, -500), chars: [{ who: 'mamaPWed', x: -170, y: 170, s: 740, ex: 'happy', look: 1 }, { who: 'ramonWed', x: 150, y: 170, s: 790, ex: 'happy', look: -1 }, { who: PK, x: -470, y: 170, s: KS, ex: 'angry', pose: 'fists', look: 1 }] },
  '2f': { set: 'kalsada', o: {}, ...F, cam: { x: 330, y: -300, z: 1.1 }, props: [{ y: 40, d: jeep(0, 300, 0.9) }, { y: 900, d: jeep(0, 300, 0.9, { lower: true, sign: 'BYAHENG RAMON' }) }], extra: motion(-950, -300), chars: [{ who: PK, x: 120, y: 30, s: 450, ex: 'sad', legs: 'sit', look: -1 }, { who: R, x: 760, y: 10, s: 450, ex: 'happy', legs: 'sit', pose: 'wheel', look: 1 }] },
  '2g': { set: 'kalsada', o: { school: true }, ...F, cam: { x: -150, y: -330, z: 1.6 }, props: [{ y: 300, d: jeep(600, 300, .9, { sign: 'BYAHENG RAMON' }) }], chars: [{ who: PK, x: -420, y: 240, s: KS, ex: 'angry', pose: 'hold', hold: 'backpack', look: -1, legs: 'walk' }] },
  '2h': { set: 'kalsada', o: { school: true }, ...F, cam: { x: 100, y: -480, z: 2.0 }, chars: [{ who: R, x: 220, y: 240, s: 800, ex: 'hopeful', pose: 'give', hold: 'box', look: -1 }, { who: PK, x: -240, y: 240, s: KS, ex: 'firm', look: 1 }] },
  '2i': { set: 'kalsada', o: { school: true }, ...F, cam: { x: -240, y: -300, z: 2.4, r: .05 }, fore: BH(860, 1620, 2.6, '#1e1a1a'), foreBlur: 12, chars: [{ who: PK, x: -240, y: 240, s: KS, ex: 'firm', look: -1 }] },
  // ================= SEQ 3 · HINDI KITA TATAY =================
  '3a': { set: 'bakuran', o: {}, ...N0, cam: { x: 250, y: -520, z: 1.3 }, extra: clock2(-500, -1100), chars: [{ who: R, x: 380, y: 190, s: 800, ex: 'worried', look: -1 }, { who: PT, x: -420, y: 190, s: 770, ex: 'tired', look: 1, legs: 'walk' }] },
  '3b': { set: 'bakuran', o: {}, ...N0, cam: { x: 380, y: -470, z: 2.4 }, fore: BH(-150, 1600, 3.2), foreBlur: 12, chars: [{ who: R, x: 380, y: 190, s: 800, ex: 'firm', pose: 'point', look: -1 }] },
  '3c': { set: 'bakuran', o: {}, ...N0, cam: { x: -320, y: -470, z: 2.6, r: .1 }, extra: exclaimW(-120, -960), chars: [{ who: PT, x: -320, y: 190, s: 770, ex: 'shout', pose: 'pointAngry', fx: ['tear1'], look: 1 }] },
  '3d': { set: 'kalsada', o: {}, tint: '#ffd8b8', cam: { x: 450, y: -320, z: 1.15 }, props: [{ y: 40, d: jeep(150, 300, 0.9) }, { y: 900, d: jeep(150, 300, 0.9, { lower: true, sign: 'BYAHENG RAMON' }) }], extra: fumes(-640, -150), chars: [{ who: R, x: 910, y: 10, s: 450, ex: 'sad', legs: 'sit', pose: 'wheel', look: 1 }] },
  '3e': { set: 'kusinaJ', o: tbl(), cam: { x: 0, y: -560, z: 1.2 }, props: seats([-420, 60, 480]), chars: [{ who: PT, x: -420, y: 60, s: 700, ex: 'firm', legs: 'sit', look: -1 }, { who: M, x: 60, y: 60, s: 680, ex: 'worried', legs: 'sit', look: -1 }, { who: R, x: 480, y: 60, s: 720, ex: 'soft', legs: 'sit', look: -1 }] },
  // ================= SEQ 4 · ANG GRADUATION =================
  '4a': { set: 'campusJ', o: {}, cam: { x: 0, y: -560, z: 1.2 }, chars: [{ who: PC, x: 0, y: 190, s: 780, ex: 'happy', pose: 'hold', hold: 'backpack' }] },
  '4b': { set: 'campusJ', o: {}, cam: { x: 300, y: -500, z: 1.8 }, chars: [{ who: RP, x: 360, y: 190, s: 790, ex: 'happy', pose: 'hold', hold: 'flower', fx: ['tear1'], look: -1 }] },
  '4c': { set: 'campusJ', o: {}, cam: { x: -120, y: -560, z: 1.25 }, extra: cap(-330, -770, .9), chars: [{ who: 'paoloToga', x: -330, y: 190, s: 780, ex: 'happy', look: 1 }, { who: M, x: 0, y: 190, s: 740, ex: 'happy', pose: 'hug', look: -1 }, { who: RP, x: 300, y: 190, s: 790, ex: 'soft', pose: 'hold', hold: 'flower', look: -1 }] },
  '4d': { set: 'kalsada', o: {}, tint: '#ffcfa0', cam: { x: 150, y: -560, z: 1.1 }, props: [{ y: 300, d: busStop(560, 300) }], chars: [{ who: RP, x: 260, y: 240, s: 790, ex: 'soft', pose: 'hold', hold: 'flower', look: 1, legs: 'walk' }] },
  // ================= SEQ 5 · ANG MGA RESIBO =================
  '5a': { set: 'kapihanR', o: {}, cam: { x: 0, y: -520, z: 1.25 }, extra: hearts([[-60, -1060, 60]]), chars: [{ who: PE, x: -220, y: 190, s: 790, ex: 'happy', look: 1 }, { who: B, x: 220, y: 190, s: 740, ex: 'happy', look: -1 }] },
  '5b': { set: 'kapihanR', o: {}, cam: { x: 220, y: -470, z: 2.4 }, fore: BH(-260, 1600, 3.2), foreBlur: 12, chars: [{ who: B, x: 220, y: 190, s: 740, ex: 'soft', pose: 'hold', hold: 'phone', look: -1 }] },
  '5c': { set: 'bokeh', o: {}, cam: {}, overlay: entourage(false) },
  '5d': { set: 'bakuran', o: {}, cam: { x: -200, y: -600, z: 1.0 }, chars: [{ who: PE, x: -360, y: 190, s: 780, ex: 'happy', pose: 'hold', hold: 'bag', look: 1, legs: 'walk' }] },
  '5e': { set: 'bakuran', o: {}, cam: { x: 60, y: -560, z: 1.1 }, props: [{ y: 120, d: garage(420, 120) }], chars: [{ who: PE, x: -300, y: 190, s: 780, ex: 'worried', pose: 'shrug', look: 1 }] },
  '5f': { set: 'bakuran', o: {}, cam: { x: 300, y: -470, z: 2.3 }, fore: BH(-200, 1600, 3.2), foreBlur: 12, chars: [{ who: MO, x: 300, y: 190, s: 740, ex: 'sad', look: -1 }] },
  '5g': { set: 'bedroomR', o: {}, cam: { x: -100, y: -520, z: 1.4 }, chars: [{ who: PE, x: -100, y: 190, s: 780, ex: 'worried', pose: 'hold', hold: 'sobre', look: 1 }] },
  '5h': { set: 'bokeh', o: {}, cam: {}, overlay: receipts },
  '5i': { set: 'bedroomR', o: {}, cam: { x: 50, y: -540, z: 1.5 }, chars: [{ who: MO, x: 260, y: 190, s: 740, ex: 'cry', pose: 'handChest', fx: ['tear1'], look: -1 }, { who: PE, x: -260, y: 190, s: 780, ex: 'stunned', pose: 'hold', hold: 'sobre', look: 1 }] },
  '5j': { set: 'bedroomR', o: {}, cam: { x: 260, y: -420, z: 2.9 }, chars: [{ who: MO, x: 260, y: 190, s: 740, ex: 'sob', pose: 'handChest', fx: ['tear1'], look: -1 }] },
  '5k': { set: 'bedroomR', o: {}, cam: { x: 140, y: -470, z: 2.3 }, extra: ghostT, chars: [{ who: PE, x: 140, y: 190, s: 780, ex: 'sob', fx: ['tear1'], look: -1 }] },
  // ================= SEQ 6 · SA TERMINAL =================
  '6a': { set: 'kalsada', o: { terminal: true }, ...D0, cam: { x: 220, y: -330, z: 1.7 }, props: [{ y: 300, d: jeep(-500, 300, .8, { route: 'TERMINAL · BAYAN' }) }, { y: 320, d: jeep(900, 320, .8, { flip: true, body: '#d6c46a', route: 'PALENGKE · CENTRO' }) }, { y: 360, d: bangketa(-1400, 1400, 360) }], extra: fumes(-1100, -200), chars: [{ who: RO, x: 220, y: 330, s: 640, ex: 'tired', legs: 'sit', pose: 'hold', hold: 'pandesal', look: -1 }] },
  '6b': { set: 'kalsada', o: { terminal: true }, ...D0, cam: { x: 220, y: -300, z: 2.8 }, props: [{ y: 360, d: bangketa(-1400, 1400, 360) }], chars: [{ who: RO, x: 220, y: 330, s: 640, ex: 'shock', legs: 'sit', pose: 'hold', hold: 'pandesal', look: -1 }] },
  '6c': { set: 'kalsada', o: { terminal: true }, ...D0, cam: { x: -250, y: -470, z: 2.5 }, fore: BH(820, 1600, 2.8, '#d8d4cc'), foreBlur: 12, chars: [{ who: PE, x: -250, y: 330, s: 780, ex: 'sob', pose: 'handChest', fx: ['tear1'], look: 1 }] },
  '6d': { set: 'kalsada', o: { terminal: true }, ...D0, cam: { x: 220, y: -320, z: 2.4 }, fore: BH(-260, 1600, 3.0), foreBlur: 12, props: [{ y: 360, d: bangketa(-1400, 1400, 360) }], chars: [{ who: RO, x: 220, y: 330, s: 640, ex: 'soft', legs: 'sit', fx: ['tear1'], look: -1 }] },
  '6e': { set: 'kalsada', o: { terminal: true }, ...D0, cam: { x: 220, y: -300, z: 2.9 }, props: [{ y: 360, d: bangketa(-1400, 1400, 360) }], chars: [{ who: RO, x: 220, y: 330, s: 640, ex: 'laughcry', legs: 'sit', look: -1 }] },
  '6f': { set: 'kalsada', o: { terminal: true }, ...D0, cam: { x: 0, y: -520, z: 1.4 }, props: [{ y: 300, d: jeep(-700, 300, .8, { route: 'TERMINAL · BAYAN' }) }, { y: 360, d: bangketa(-1400, 1400, 360) }], extra: fumes(-900, -200), chars: [{ who: PE, x: -100, y: 330, s: 780, ex: 'sob', pose: 'hug', look: 1 }, { who: RO, x: 110, y: 330, s: 760, ex: 'cry', pose: 'hug', fx: ['tear1'], look: -1 }] },
  // ================= SEQ 7 · PARA SA PAPA KO =================
  '7a': { set: 'bokeh', o: {}, cam: {}, overlay: entourage(true) },
  '7b': { set: 'simbahan', o: { view: 'doors', pew: { x0: -1400, x1: -280, y: 200 } }, cam: { x: -100, y: -640, z: 1.0 }, chars: [{ who: 'mamaPFormal', x: -360, y: 170, s: 740, ex: 'happy', look: 1 }, { who: RB, x: 150, y: 170, s: 790, ex: 'soft', look: -1 }] },
  '7c': { set: 'simbahan', o: { view: 'doors', pew: { x0: -1400, x1: 400, y: 200 } }, cam: { x: -120, y: -400, z: 2.4 }, fore: BH(420, 1600, 3.0, '#bdb8b0'), foreBlur: 12, chars: [{ who: PG, x: -150, y: 170, s: 790, ex: 'laughcry', pose: 'reach', fx: ['tear1'], look: 1 }] },
  '7d': { set: 'simbahan', o: { view: 'doors', pew: { x0: -1400, x1: 400, y: 200 } }, cam: { x: 150, y: -390, z: 2.9 }, chars: [{ who: RB, x: 150, y: 170, s: 790, ex: 'sob', pose: 'handsMouth', fx: ['tear1'], look: -1 }] },
  '7e': { set: 'kapihanR', o: {}, cam: { x: 0, y: -560, z: 1.15 }, props: seats([-480, 480]), chars: [{ who: 'beaGown', x: -480, y: 60, s: 700, ex: 'happy', legs: 'sit', look: 1 }, { who: PG, x: 0, y: 190, s: 790, ex: 'soft', pose: 'holdHigh', hold: 'glass', look: 1 }, { who: RB, x: 480, y: 60, s: 720, ex: 'soft', legs: 'sit', look: -1 }] },
  '7f': { set: 'kapihanR', o: {}, cam: { x: 0, y: -420, z: 2.4 }, chars: [{ who: PG, x: 0, y: 190, s: 790, ex: 'cry', pose: 'holdHigh', hold: 'glass', fx: ['tear1'], look: 1 }] },
  '7g': { set: 'kapihanR', o: {}, cam: { x: 0, y: -380, z: 2.9 }, chars: [{ who: PG, x: 0, y: 190, s: 790, ex: 'laughcry', pose: 'holdHigh', hold: 'glass', fx: ['tear1'], look: 1 }] },
  '7h': { set: 'kapihanR', o: {}, cam: { x: 300, y: -500, z: 1.6 }, props: seats([480]), extra: confetti(9, 30, -1400, -500), chars: [{ who: 'mamaPFormal', x: 120, y: 190, s: 740, ex: 'laughcry', pose: 'waveBoth', look: 1 }, { who: RB, x: 480, y: 60, s: 720, ex: 'sob', legs: 'sit', pose: 'handsMouth', fx: ['tear1'], look: -1 }, { who: 'neighbor1', x: -260, y: 190, s: 740, ex: 'happy', pose: 'waveBoth', look: 1 }] },
  '7i': { set: 'bakuran', o: {}, cam: { x: 0, y: -560, z: 1.0 }, props: [{ y: 120, d: jeep(0, 120, .75, { sign: 'PAPA RAMON', signSize: 150, body: '#e9ecf0', acc: '#f2c94c', acc2: '#e74c3c' }) }], extra: confetti(11, 16, -1300, -900), chars: [{ who: RO, x: -360, y: 230, s: 760, ex: 'laughcry', pose: 'waveBoth', fx: ['tear1'], look: 1 }, { who: PE, x: 420, y: 230, s: 790, ex: 'happy', pose: 'hold', hold: 'keys', look: -1 }] },
  '7j': { set: 'bakuran', o: {}, tint: '#ffd8b8', cam: { x: 0, y: -520, z: 1.4 }, chars: [{ who: PE, x: -120, y: 190, s: 790, ex: 'happy', pose: 'hug', look: 1 }, { who: RO, x: 120, y: 190, s: 760, ex: 'laughcry', pose: 'hug', look: -1 }] },
  '7k': { set: 'bakuran', o: {}, tint: '#ffd0a8', cam: { x: 0, y: -460, z: 2.2 }, chars: [{ who: RO, x: 120, y: 190, s: 760, ex: 'happy', pose: 'hug', look: -1 }, { who: PE, x: -120, y: 190, s: 790, ex: 'soft', pose: 'hug', look: 1 }] },
  '7l': { set: 'bakuran', o: {}, tint: '#ffc898', cam: { x: 40, y: -470, z: .72 }, props: [{ y: 100, d: jeep(-480, 100, .55, { sign: 'PAPA RAMON', signSize: 150, body: '#e9ecf0', acc: '#f2c94c', acc2: '#e74c3c' }) }], chars: [{ who: MO, x: -60, y: 300, s: 600, ex: 'happy', pose: 'wave', look: 1 }, { who: RO, x: 160, y: 300, s: 630, ex: 'happy', pose: 'waveBoth', look: 1 }, { who: PE, x: 380, y: 300, s: 650, ex: 'happy', pose: 'waveBoth', look: -1 }, { who: B, x: 590, y: 300, s: 610, ex: 'happy', pose: 'wave', look: -1 }] },
};
export const ORDER = Object.keys(SHOTS);

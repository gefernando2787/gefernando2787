// Shot list for "Simbang Gabi" (≈4:00, 9:16). Each shot: set + set options (o), camera
// {x, y, z}, characters (x, y = feet, s = height px), optional phone UI / overlays / extras.
import { W, H, INK, FONT, SCREENS, drawChar, phoneUI, circ, ell, rect, line, curve, text, glow, lingrad, radgrad, poly, rng } from './gfx.js';
import { backHead, monobloc, parolW } from './sets.js';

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


// ---------- Simbang Gabi pieces ----------
const A = 'andrei', AK = 'andreiK', AJ = 'andreiJ', L = 'lolo', LM = 'loloMid', LS = 'loloShirt', P = 'pinsan';
const KS = 470;
const N0 = { tint: '#8f98d0' };   // night
const DK = { tint: '#7880b8' };   // deep night
// bed with pillow and blanket (world space, floor at y); a sleeper is drawn lying on it with rot
const bed = (x, y, w = 1300) => (g) => { rect(g, x - w / 2, y - 330, w, 70, '#7a4a2a', INK, 6, 8); rect(g, x - w / 2 - 40, y - 620, 70, 620, '#6b4226', INK, 6, 8); rect(g, x + w / 2 - 30, y - 420, 70, 420, '#6b4226', INK, 6, 8);
  rect(g, x - w / 2 + 20, y - 420, w - 40, 100, '#f4ecd8', INK, 5, 20); ell(g, x - w / 2 + 170, y - 440, 140, 55, '#fbfbf7', INK, 5); for (const lx of [-w / 2 + 40, w / 2 - 40]) line(g, x + lx, y - 260, x + lx, y, INK, 10); };
const blanket = (x, y, w = 900) => (g) => { g.save(); g.beginPath(); g.moveTo(x - w / 2, y - 330); g.quadraticCurveTo(x - w / 2 + 40, y - 560, x, y - 520); g.quadraticCurveTo(x + w / 2 - 40, y - 500, x + w / 2, y - 330); g.closePath(); g.fillStyle = '#5a7ab0'; g.fill(); g.strokeStyle = INK; g.lineWidth = 6; g.stroke();
  g.clip(); for (let i = 0; i < 9; i++) line(g, x - w / 2 + i * w / 8, y - 600, x - w / 2 + i * w / 8 - 60, y - 300, 'rgba(255,255,255,.18)', 14); g.restore(); };
// sleeper: head on the pillow (lying char, feet to the right)
const sleeper = (who, x, y, s, ex = 'closed') => (g) => drawChar(g, { who, x, y, s, ex, rot: -Math.PI / 2, shadow: false, pose: 'none' });
const clock3 = (x, y, r = 110) => (g) => { circ(g, x, y, r + 12, '#6b4a2b', INK, 6); circ(g, x, y, r, '#fbf7ef', INK, 4); for (let i = 0; i < 12; i++) { const a = i * Math.PI / 6; circ(g, x + Math.cos(a) * r * .82, y + Math.sin(a) * r * .82, r * .05, INK); }
  const ah = (3.5 / 12) * Math.PI * 2 - Math.PI / 2; line(g, x, y, x + Math.cos(ah) * r * .5, y + Math.sin(ah) * r * .5, INK, r * .1); line(g, x, y, x, y + r * .75, INK, r * .06); circ(g, x, y, r * .08, '#c0392b'); };
const zz = (x, y) => (g) => { text(g, 'z', x, y, 50, '#c8d0ff', { w: 900 }); text(g, 'Z', x + 40, y - 60, 70, '#c8d0ff', { w: 900 }); };
const doorLight = (x, y) => (g) => { g.save(); g.globalCompositeOperation = 'lighter'; g.fillStyle = 'rgba(255,220,150,.22)'; g.beginPath(); g.moveTo(x - 160, y - 1300); g.lineTo(x + 160, y - 1300); g.lineTo(x + 700, y + 200); g.lineTo(x - 300, y + 200); g.closePath(); g.fill(); g.restore(); rect(g, x - 170, y - 1310, 340, 1310, null, '#5a3a22', 22); };
// bamboo parol frame (unfinished), world
const parolFrame = (x, y, r = 200, paper = false) => (g) => { const st = []; for (let k = 0; k < 10; k++) { const a = -Math.PI / 2 + k * Math.PI / 5, d = k % 2 ? r * .42 : r; st.push([x + Math.cos(a) * d, y + Math.sin(a) * d]); }
  if (paper) poly(g, st, '#e8574a', INK, 4); for (let k = 0; k < 10; k++) line(g, st[k][0], st[k][1], st[(k + 1) % 10][0], st[(k + 1) % 10][1], '#c9a46a', 9); circ(g, x, y, r * .15, paper ? '#f2c94c' : null, '#c9a46a', 6); };
const table = (x, y, w = 800) => (g) => { rect(g, x - w / 2, y - 330, w, 36, '#8a5a32', INK, 5, 6); for (const dx of [-w / 2 + 40, w / 2 - 40]) line(g, x + dx, y - 294, x + dx, y, INK, 12); };
const sticks = (x, y) => (g) => { for (let i = 0; i < 6; i++) line(g, x - 160 + i * 10, y - 340 - i * 4, x + 140 + i * 10, y - 350 - i * 6, '#c9a46a', 8); for (const c of ['#e8574a', '#f2c94c', '#5fb0e8']) rect(g, x + 180 + ['#e8574a', '#f2c94c', '#5fb0e8'].indexOf(c) * 50, y - 370, 46, 30, c, INK, 2); };
const pew = (x0, x1, y, h = 230) => ({ y, d: (g) => { rect(g, x0, y - h - 60, x1 - x0, 80, '#7a4a26', INK, 6, 10); rect(g, x0, y - h + 20, x1 - x0, h - 20, '#8a5a32', INK, 6); } });
const pewSeat = (x0, x1, y) => ({ y: y - 400, d: (g) => { rect(g, x0, y - 600, x1 - x0, 70, '#7a4a26', INK, 6, 10); rect(g, x0, y - 260, x1 - x0, 50, '#8a5a32', INK, 5, 8); for (const x of [x0 + 30, x1 - 30]) line(g, x, y - 530, x, y, INK, 12); } });
const putoOn = (x, y) => (g) => { ell(g, x, y, 80, 22, '#3f8a4a', INK, 4); for (let i = 0; i < 2; i++) rect(g, x - 44 + i * 44, y - 40, 36, 44, '#6a3a8a', INK, 3, 10); ell(g, x + 40, y - 40, 24, 9, '#e8d8a0', INK, 2); };
const missalOn = (x, y) => (g) => { rect(g, x - 110, y - 40, 220, 40, '#7a1e2a', INK, 4, 6); g.save(); g.translate(x + 20, y - 46); g.rotate(-.12); rect(g, -60, -20, 140, 30, '#fffbe8', '#c9a033', 3, 3); g.restore(); };
const shoes = (x, y) => (g) => { for (const dx of [-40, 40]) ell(g, x + dx, y, 46, 18, '#3a2a1a', INK, 3); };
const sob = (x, y) => (g) => { for (let i = 0; i < 3; i++) curve(g, [[x + i * 30, y], [x + 20 + i * 30, y - 30], [x + i * 30, y - 60]], '#9fd0ff', 4); };
const NIGHT = (n) => (g) => { text(g, n, 960, 210, 70, '#fff2c0', { w: 900, stroke: '#1a1a2a', slw: 10 }); };
// ----- screen-space inserts -----
const letterClosed = (g) => { wood(g); lamp(g, 760, 260); g.save(); g.translate(540, 1000); g.rotate(-.04); g.shadowColor = 'rgba(0,0,0,.35)'; g.shadowBlur = 30; rect(g, -420, -300, 840, 600, '#7a1e2a', INK, 6, 10); g.shadowBlur = 0;
  rect(g, -390, -270, 780, 540, '#f4ecd8', INK, 4, 6); line(g, 0, -270, 0, 270, INK, 4); for (let i = 0; i < 9; i++) { line(g, -360, -210 + i * 50, -40, -210 + i * 50, '#c8bca8', 4); line(g, 40, -210 + i * 50, 360, -210 + i * 50, '#c8bca8', 4); }
  g.rotate(.1); rect(g, -160, -170, 360, 260, '#fffbe8', '#c9a033', 4, 4); text(g, 'Para kay Andrei', 20, -40, 44, '#3a4a8a', { w: 700, font: 'cursive' }); text(g, '— Lolo', 60, 30, 36, '#3a4a8a', { w: 700 }); g.restore(); };
const letterOpen = (g) => { wood(g); lamp(g, 540, 400); g.save(); g.translate(540, 980); g.rotate(.02); g.shadowColor = 'rgba(0,0,0,.35)'; g.shadowBlur = 30; rect(g, -440, -620, 880, 1240, '#fffbe8', '#c9a033', 5, 6); g.shadowBlur = 0;
  for (let i = 0; i < 18; i++) line(g, -400, -520 + i * 64, 400, -520 + i * 64, 'rgba(90,110,170,.25)', 3);
  const L2 = ['Hiling ko:', 'sana makumpleto ni', 'Andrei ang Simbang Gabi.', '', 'Hindi para sa akin…', 'para may gumising pa rin', 'sa kanya kapag wala na ako.', '', '— Lolo Islaw', 'Dis. 1, 2026'];
  L2.forEach((t, i) => text(g, t, i >= 8 ? 120 : 0, -470 + i * 98, i === 0 ? 62 : 52, '#2a3a7a', { w: 700, rot: -.01 }));
  ell(g, -260, 470, 60, 40, 'rgba(120,140,200,.18)'); g.restore(); };

export const SHOTS = {
  // ================= SEQ 1 · HOOK =================
  '1a': { set: 'bedroomR', o: { night: true }, ...DK, cam: { x: -330, y: -620, z: 1.5 }, props: [{ y: 100, d: bed(-450, 190, 900) }, { y: 120, d: sleeper(A, -60, -300, 640) }, { y: 130, d: blanket(-330, 190, 600) }], chars: [{ who: L, x: -190, y: 240, s: 760, ex: 'soft', pose: 'hold', hold: 'flashlightOn', look: -1 }] },
  '1b': { set: 'simbaExt', o: {}, cam: { x: 0, y: -900, z: .62 }, chars: [{ who: L, x: -120, y: 520, s: 520, ex: 'happy', legs: 'walk', pose: 'hold', hold: 'flashlightOn', look: 1, flip: true }, { who: A, x: 140, y: 540, s: 560, ex: 'tired', legs: 'walk', look: -1, flip: true }] },
  '1c': { set: 'salaFam', o: { era: 'old', rocker: true, dim: .45, tree: true }, ...DK, cam: { x: -60, y: -520, z: 1.5 }, props: [{ y: 20, d: shoes(-120, 10) }], chars: [{ who: L, x: -120, y: -40, s: 700, ex: 'closed', legs: 'sit', pose: 'hold', hold: 'flashlightOn', look: 1 }, { who: A, x: 560, y: 260, s: 800, ex: 'shock', pose: 'handsMouth', look: -1 }] },
  '1d': { set: 'simbahan', o: { view: 'altar', guests: false, rows: 3 }, ...N0, cam: { x: -430, y: -60, z: 4.2 }, props: [pew(-1100, 300, 240), { y: 250, d: missalOn(-430, 20) }] },
  // ================= SEQ 2 · SI LOLO ISLAW (alaala, sepia) =================
  '2a': { set: 'bakuran', o: {}, ...F, cam: { x: 0, y: -520, z: 1.25 }, chars: [{ who: LM, x: 220, y: 190, s: 780, ex: 'smile', pose: 'pat', look: -1 }, { who: AK, x: -140, y: 220, s: KS, ex: 'sad', pose: 'hold', hold: 'phone2', look: 1 }] },
  '2b': { set: 'bakuran', o: {}, ...F, cam: { x: 60, y: -480, z: 1.55 }, props: [{ y: 150, d: table(60, 190, 900) }, { y: 160, d: parolFrame(-40, -330, 230) }, { y: 170, d: sticks(200, 190) }], chars: [{ who: LM, x: 380, y: 190, s: 760, ex: 'happy', look: -1 }, { who: AK, x: -380, y: 220, s: KS, ex: 'happy', look: 1 }] },
  '2c': { set: 'simbaExt', o: { dawn: true }, ...F, cam: { x: 0, y: -720, z: .9 }, props: [{ y: 290, d: (g) => drawChar(g, { who: AK, x: 50, y: -330, s: 430, ex: 'closed', shadow: false }) }], chars: [{ who: LM, x: 40, y: 300, s: 760, ex: 'smile', legs: 'walk', pose: 'hold', hold: 'flashlightOn', look: 0 }] },
  '2d': { set: 'simbahan', o: { view: 'altar', rows: 3 }, ...F, cam: { x: 220, y: -500, z: 2.4 }, fore: BH(-160, 1620, 2.2), foreBlur: 12, chars: [{ who: LM, x: 230, y: 190, s: 780, ex: 'happy', pose: 'pat', look: -1 }] },
  '2e': { set: 'simbaExt', o: { stall: 300, dawn: true }, ...F, cam: { x: 120, y: -520, z: 1.5 }, chars: [{ who: LM, x: 320, y: 220, s: 760, ex: 'happy', pose: 'hold', hold: 'putoHalf', look: -1 }, { who: AK, x: -200, y: 240, s: KS, ex: 'happy', pose: 'hold', hold: 'puto', look: 1 }] },
  '2f': { set: 'simbaExt', o: { dawn: true }, ...F, cam: { x: 0, y: -700, z: .85 }, chars: [{ who: LM, x: -80, y: 380, s: 640, ex: 'happy', legs: 'walk', look: 1, flip: true }, { who: AK, x: 140, y: 400, s: 420, ex: 'happy', legs: 'walk', look: -1, flip: true }] },
  // ================= SEQ 3 · ANG UNANG MGA GABI =================
  '3a': { set: 'office', o: {}, ...N0, cam: { x: 0, y: -520, z: 1.6 }, chars: [{ who: A, x: 0, y: 190, s: 780, ex: 'tired', pose: 'phoneEar', look: 0 }] },
  '3b': { set: 'bakuran', o: {}, tint: '#ffe0c0', cam: { x: 0, y: -540, z: 1.15 }, chars: [{ who: A, x: -330, y: 190, s: 780, ex: 'tired', pose: 'hold', hold: 'phone', look: 0 }, { who: L, x: 340, y: 190, s: 760, ex: 'happy', pose: 'waveBoth', look: -1 }] },
  '3c': { set: 'bedroomR', o: { night: true }, ...DK, cam: { x: -560, y: -760, z: 1.45 }, props: [{ y: 100, d: bed(-450, 190, 900) }, { y: 120, d: sleeper(A, -60, -300, 640) }, { y: 130, d: blanket(-330, 190, 600) }], extra: all(clock3(-620, -1240, 120), zz(-760, -620)) },
  '3d': { set: 'bedroomR', o: { night: true }, ...DK, cam: { x: 300, y: -560, z: 2.4 }, extra: doorLight(760, 190), chars: [{ who: L, x: 330, y: 190, s: 790, ex: 'soft', pose: 'hold', hold: 'flashlightOn', look: -1 }] },
  '3e': { set: 'bedroomR', o: { night: true }, ...DK, cam: { x: -400, y: -560, z: 1.9 }, props: [{ y: 100, d: bed(-450, 190, 900) }, { y: 130, d: blanket(-200, 190, 500) }], chars: [{ who: A, x: -480, y: -120, s: 660, ex: 'tired', legs: 'sit', look: 1 }] },
  '3f': { set: 'simbahan', o: { view: 'altar', rows: 3 }, ...N0, cam: { x: 0, y: -430, z: 2.2 }, props: [pew(-900, 900, 330)], chars: [{ who: L, x: 130, y: 200, s: 700, ex: 'smile', legs: 'sit', look: -1 }, { who: A, x: -150, y: 210, s: 720, ex: 'closed', legs: 'sit', look: 1, rot: .18 }], extra: zz(-260, -900) },
  '3g': { set: 'simbaExt', o: { stall: 300 }, cam: { x: 120, y: -520, z: 1.5 }, chars: [{ who: L, x: 340, y: 220, s: 760, ex: 'happy', pose: 'hold', hold: 'putoHalf', look: -1 }, { who: A, x: -230, y: 220, s: 780, ex: 'smile', pose: 'hold', hold: 'puto', look: 1 }] },
  '3h': { set: 'bedroomR', o: { night: true }, ...DK, cam: { x: -200, y: -620, z: 1.2, r: -.06 }, props: [{ y: 100, d: bed(-500, 190, 900) }, { y: 130, d: blanket(-260, 190, 500) }], extra: doorLight(560, 190), chars: [{ who: A, x: -430, y: -120, s: 660, ex: 'angry', legs: 'sit', pose: 'fists', look: 1 }, { who: L, x: 90, y: 230, s: 740, ex: 'sad', pose: 'hold', hold: 'flashlight', look: -1 }] },
  '3i': { set: 'simbaExt', o: {}, ...DK, cam: { x: 0, y: -900, z: .6 }, chars: [{ who: L, x: 60, y: 600, s: 480, ex: 'sad', legs: 'walk', pose: 'hold', hold: 'flashlightOn', look: 0, flip: true }] },
  '3j': { set: 'salaFam', o: { era: 'old', rocker: true }, tint: '#ffe0c8', cam: { x: 100, y: -480, z: 1.9 }, props: [{ y: 150, d: table(100, 190, 700) }, { y: 160, d: putoOn(-20, -150) }], chars: [{ who: A, x: 420, y: 200, s: 780, ex: 'sad', pose: 'handChest', look: -1 }] },
  '3k': { set: 'bedroomR', o: { night: true }, ...N0, cam: { x: 200, y: -540, z: 1.4 }, extra: doorLight(560, 190), chars: [{ who: AJ, x: -120, y: 200, s: 780, ex: 'smile', pose: 'hold', hold: 'flashlight', look: 1 }, { who: L, x: 480, y: 190, s: 760, ex: 'laughcry', pose: 'handChest', look: -1 }] },
  // ================= SEQ 4 · ANG MGA GABI =================
  '4a': { set: 'simbaExt', o: {}, ...N0, cam: { x: 0, y: -560, z: 1.5 }, chars: [{ who: LS, x: 260, y: 220, s: 740, ex: 'smile', pose: 'reach', fx: ['sweat'], look: -1 }, { who: AJ, x: -220, y: 220, s: 780, ex: 'worried', look: 1 }] },
  '4b': { set: 'simbahan', o: { view: 'altar', rows: 3 }, ...N0, cam: { x: 0, y: -470, z: 1.9 }, props: [pew(-900, 900, 330)], extra: all(ghost({ who: 'loloY', x: -560, y: -300, s: 560, ex: 'happy', look: 1 }), ghost({ who: 'lolaY', x: 560, y: -300, s: 520, ex: 'smile', look: -1 })), chars: [{ who: L, x: 160, y: 200, s: 700, ex: 'happy', legs: 'sit', look: -1 }, { who: A, x: -160, y: 210, s: 720, ex: 'smile', legs: 'sit', look: 1 }] },
  '4c': { set: 'simbahan', o: { view: 'altar', rows: 3 }, ...N0, cam: { x: 160, y: -420, z: 2.8 }, chars: [{ who: L, x: 160, y: 200, s: 700, ex: 'laughcry', legs: 'sit', pose: 'handChest', look: -1 }] },
  '4d': { set: 'simbaExt', o: {}, ...N0, cam: { x: 0, y: -620, z: 1.1 }, chars: [{ who: L, x: 160, y: 320, s: 680, ex: 'tired', legs: 'walk', pose: 'handChest', fx: ['sweat'], look: -1 }, { who: A, x: -200, y: 330, s: 720, ex: 'worried', legs: 'walk', look: 1 }] },
  '4e': { set: 'simbaExt', o: {}, ...N0, cam: { x: 40, y: -560, z: 1.6 }, chars: [{ who: A, x: -150, y: 240, s: 760, ex: 'soft', pose: 'hold', hold: 'flashlightOn', look: 1 }, { who: L, x: 210, y: 240, s: 720, ex: 'smile', legs: 'walk', look: -1 }] },
  '4f': { set: 'simbahan', o: { view: 'altar', rows: 3 }, ...N0, cam: { x: -180, y: -440, z: 2.5 }, fore: BH(860, 1600, 2.6, '#e8e4dc'), foreBlur: 12, chars: [{ who: A, x: -180, y: 210, s: 720, ex: 'hopeful', legs: 'sit', look: 1 }] },
  '4g': { set: 'simbahan', o: { view: 'altar', rows: 3 }, ...N0, cam: { x: 160, y: -420, z: 2.7 }, chars: [{ who: L, x: 160, y: 200, s: 700, ex: 'wacky', legs: 'sit', pose: 'handMouth', look: -1 }] },
  '4h': { set: 'salaFam', o: { era: 'old', rocker: true, parol: false }, ...N0, cam: { x: 560, y: -900, z: 1.25 }, extra: (g) => parolW(g, 740, -1420, 150), chars: [{ who: L, x: 420, y: 160, s: 740, ex: 'happy', pose: 'reachUp', look: 1, fx: ['sweat'] }, { who: A, x: 880, y: 180, s: 780, ex: 'smile', pose: 'reachUp', look: -1 }] },
  '4i': { set: 'salaFam', o: { era: 'old', rocker: true }, ...N0, cam: { x: 450, y: -620, z: 2.0 }, chars: [{ who: L, x: 300, y: 190, s: 740, ex: 'happy', pose: 'pat', look: 1 }, { who: A, x: 680, y: 200, s: 780, ex: 'laughcry', look: -1 }] },
  // ================= SEQ 5 · ANG IKASIYAM NA GABI =================
  '5a': { set: 'bedroomR', o: { night: true }, ...DK, cam: { x: -560, y: -780, z: 1.5 }, props: [{ y: 100, d: bed(-450, 190, 900) }, { y: 120, d: sleeper(A, -60, -300, 640) }, { y: 130, d: blanket(-330, 190, 600) }], extra: clock3(-620, -1240, 120) },
  '5b': { set: 'bedroomR', o: { night: true }, ...DK, cam: { x: -350, y: -560, z: 1.8 }, props: [{ y: 100, d: bed(-450, 190, 900) }, { y: 130, d: blanket(-200, 190, 500) }], extra: doorLight(160, 190), chars: [{ who: A, x: -480, y: -120, s: 660, ex: 'worried', legs: 'sit', look: 1 }] },
  '5c': { set: 'salaFam', o: { era: 'old', rocker: true, dim: .35 }, ...DK, cam: { x: -100, y: -470, z: 1.6 }, fore: BH(820, 1620, 2.8), foreBlur: 12, props: [{ y: 20, d: shoes(-120, 10) }], chars: [{ who: L, x: -120, y: -40, s: 700, ex: 'closed', legs: 'sit', pose: 'hold', hold: 'flashlightOn', look: 1 }] },
  '5d': { set: 'salaFam', o: { era: 'old', rocker: true, dim: .35 }, ...DK, cam: { x: 60, y: -480, z: 2.2, r: .08 }, chars: [{ who: L, x: -120, y: -40, s: 700, ex: 'closed', legs: 'sit', look: 1 }, { who: A, x: 330, y: 200, s: 780, ex: 'sob', pose: 'reach', fx: ['tear1'], look: -1 }] },
  '5e': { set: 'salaFam', o: { era: 'old', rocker: true, dim: .4 }, ...DK, cam: { x: -120, y: -560, z: 3.0 }, chars: [{ who: L, x: -120, y: -40, s: 700, ex: 'closed', legs: 'sit', pose: 'hold', hold: 'flashlightOn', look: 1 }] },
  '5f': { set: 'hospitalR', o: {}, cam: { x: 0, y: -520, z: 1.4 }, chars: [{ who: 'doktor', x: 300, y: 190, s: 760, ex: 'sad', pose: 'handChest', look: -1 }, { who: A, x: -280, y: 200, s: 780, ex: 'sob', pose: 'handsMouth', fx: ['tear1'], look: 1 }] },
  '5g': { set: 'hospitalR', o: {}, cam: { x: -280, y: -560, z: 3.0 }, chars: [{ who: A, x: -280, y: 200, s: 780, ex: 'sob', pose: 'handsMouth', fx: ['tear1'], look: 1 }] },
  // ================= SEQ 6 · ANG PAPEL =================
  '6a': { set: 'simbaExt', o: {}, ...N0, cam: { x: 0, y: -900, z: .6 }, chars: [{ who: A, x: 0, y: 620, s: 480, ex: 'sad', legs: 'walk', pose: 'hold', hold: 'flashlight', look: 0, flip: true }] },
  '6b': { set: 'simbahan', o: { view: 'altar', rows: 3 }, ...N0, cam: { x: -200, y: -470, z: 2.0 }, props: [pew(-1000, 700, 330)], chars: [{ who: A, x: -260, y: 210, s: 760, ex: 'stunned', legs: 'sit', pose: 'hold', hold: 'missal', look: 1 }] },
  '6c': { set: 'bokeh', o: {}, cam: {}, overlay: letterClosed },
  '6d': { set: 'bokeh', o: {}, cam: {}, overlay: letterOpen },
  '6e': { set: 'simbahan', o: { view: 'altar', rows: 3 }, ...N0, cam: { x: -260, y: -560, z: 3.0 }, chars: [{ who: A, x: -260, y: 210, s: 760, ex: 'sob', legs: 'sit', pose: 'hold', hold: 'missal', fx: ['tear1'], look: 1 }] },
  '6f': { set: 'simbahan', o: { view: 'altar', rows: 3 }, ...N0, cam: { x: 0, y: -440, z: 1.9 }, props: [pew(-900, 900, 330), { y: 340, d: putoOn(260, -120) }], extra: ghost({ who: L, x: 260, y: 200, s: 700, ex: 'smile', legs: 'sit', look: -1, alpha: .18 }), chars: [{ who: A, x: -200, y: 210, s: 740, ex: 'laughcry', legs: 'sit', pose: 'hold', hold: 'putoHalf', look: 1 }] },
  // ================= SEQ 7 · GISING NA =================
  '7a': { set: 'bakuran', o: {}, tint: '#ffe6c8', cam: { x: 60, y: -480, z: 1.55 }, props: [{ y: 150, d: table(60, 190, 900) }, { y: 160, d: parolFrame(-60, -330, 230, true) }, { y: 170, d: sticks(220, 190) }], chars: [{ who: A, x: 420, y: 190, s: 780, ex: 'smile', look: -1 }] },
  '7b': { set: 'simbahan', o: { view: 'altar', rows: 3 }, ...N0, cam: { x: 0, y: -440, z: 1.9 }, props: [pew(-900, 900, 330)], extra: ghost({ who: L, x: 200, y: 200, s: 700, ex: 'smile', legs: 'sit', look: -1, alpha: .22 }), chars: [{ who: A, x: -160, y: 210, s: 740, ex: 'soft', legs: 'sit', look: 0 }] },
  '7c': { set: 'bedroomR', o: { night: true }, ...DK, cam: { x: -330, y: -620, z: 1.5 }, props: [{ y: 100, d: bed(-450, 190, 900) }, { y: 120, d: sleeper(P, -200, -300, 440) }, { y: 130, d: blanket(-380, 190, 500) }], chars: [{ who: A, x: -190, y: 240, s: 760, ex: 'soft', pose: 'hold', hold: 'flashlightOn', look: -1 }] },
  '7d': { set: 'bedroomR', o: { night: true }, ...DK, cam: { x: 420, y: -560, z: 2.6 }, chars: [{ who: A, x: 430, y: 190, s: 790, ex: 'smile', pose: 'hold', hold: 'flashlightOn', look: -1 }] },
  '7e': { set: 'simbaExt', o: { dawn: true }, cam: { x: 0, y: -800, z: .75 }, chars: [{ who: A, x: -100, y: 460, s: 600, ex: 'smile', legs: 'walk', pose: 'hold', hold: 'flashlightOn', look: 1, flip: true }, { who: P, x: 120, y: 480, s: 380, ex: 'tired', legs: 'walk', look: -1, flip: true }] },
  '7f': { set: 'simbaExt', o: { stall: 300, dawn: true }, cam: { x: 120, y: -520, z: 1.5 }, chars: [{ who: A, x: 300, y: 220, s: 780, ex: 'happy', pose: 'hold', hold: 'putoHalf', look: -1 }, { who: P, x: -200, y: 240, s: KS, ex: 'happy', pose: 'hold', hold: 'puto', look: 1 }] },
  '7g': { set: 'simbaExt', o: { dawn: true }, cam: { x: 0, y: -620, z: 1.2 }, extra: ghost({ who: L, x: 380, y: 300, s: 620, ex: 'smile', look: -1, alpha: .25 }), chars: [{ who: A, x: -140, y: 320, s: 680, ex: 'smile', pose: 'hold', hold: 'flashlight', look: 1 }, { who: P, x: 120, y: 340, s: 430, ex: 'happy', look: -1 }] },
};
export const ORDER = Object.keys(SHOTS);

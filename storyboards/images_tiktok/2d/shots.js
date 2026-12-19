// Shot list for "Si Mama at ang TikTok" (≈5:00, 9:16). Each shot: set + set options (o), camera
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

export const SHOTS = {
  // ================= SEQ 1 · HOOK =================
  '1a': { set: 'kwartoJ', o: { dark: true, time: '2:47' }, cam: { x: 0, y: -440, z: 2.4 }, extra: phoneGlow(60, -440, 300), props: [], chars: [{ who: 'jasmineHome', x: 0, y: 60, s: 660, ex: 'laughcry', legs: 'sit', pose: 'phoneFace', hold: 'phone' }] },
  '1b': { ...PH(tok(mamaDance('happy', 'reachUp', 'ladle'), ['Para sa anak kong maganda! 💃', '#sayawsakusina #adobo'], { likes: '2.3K' }), { w: 700 }), fore: BH(170, 1800, 4.2), foreBlur: 12 },
  // ================= SEQ 2 · ANG CRINGE NA NANAY =================
  '2a': { set: 'kusinaJ', o: {}, cam: { x: 0, y: -640, z: .95 }, extra: N([[-330, -980], [300, -1060], [420, -820, 60]]), chars: [{ who: 'mamaJApron', x: 0, y: 170, s: S, ex: 'happy', pose: 'reachUp', hold: 'ladle' }] },
  '2b': PH(prof(), { w: 720, rot: .02 }),
  '2c': { set: 'kusinaJ', o: {}, cam: { x: -900, y: -560, z: 1.55 }, extra: all(steam(-1160, -720), N([[-700, -1000, 70]])), chars: [{ who: 'mamaJApron', x: -700, y: 180, s: S, ex: 'wacky', pose: 'holdHigh', hold: 'ladle', look: -.6 }] },
  '2d': { set: 'bakuran', o: {}, cam: { x: -400, y: -700, z: 1.2 }, extra: N([[-200, -1100, 70], [-620, -1150, 60]]), chars: [{ who: 'mamaJ', x: -500, y: 180, s: S, ex: 'wacky', pose: 'reachUp', look: .6 }] },
  '2e': { set: 'kusinaJ', o: {}, cam: { x: 250, y: -560, z: 1.45 }, extra: tags([['#walisChallenge', 60, -1050, -.08], ['#nanaygoals', 470, -1150, .06]]), props: [{ y: 175, d: broom(470, 175, .2) }], chars: [{ who: 'mamaJApron', x: 240, y: 170, s: S, ex: 'happy', pose: 'waveBoth', look: .6 }] },
  '2f': PH(tok(mamaDance('laughcry', 'fists'), ['Para sa anak kong maganda! 💃 @jasmine'], { likes: '3.1K', liked: true }), { w: 820, rot: 0 }),
  '2g': { set: 'kwartoJ', o: { laptop: true, time: '9:12' }, cam: { x: 0, y: -440, z: 2.0, r: .07 }, chars: [{ who: 'jasmineHome', x: 0, y: 60, s: 660, ex: 'shock', legs: 'sit', pose: 'handsMouth' }] },
  '2h': { set: 'familyDay', o: { gap: 520 }, ...F, cam: { x: 120, y: -640, z: .95 }, fore: all(BH(130, 1830, 2.2), BH(560, 1900, 2.5, '#3a2a1a'), BH(980, 1860, 2.1)), foreBlur: 8,
    props: [{ y: 199, d: (g) => monobloc(g, 520, 200, 1.3, '#e74c3c') }], chars: [
    { who: 'jasmineKid', x: -150, y: -330, s: 420, ex: 'happy', pose: 'waveBoth' }, { who: 'kidBoy', x: 150, y: -330, s: 400, ex: 'smile', pose: 'wave' },
    { who: 'mamaJYoung', x: 520, y: 40, z: 210, s: 640, ex: 'laughcry', pose: 'waveBoth', look: -1 } ] },
  '2i': { set: 'familyDay', o: {}, ...F, cam: { x: -60, y: -720, z: 1.5 }, extra: N([[-380, -1100, 70, '#fff'], [260, -1160, 60, '#fff']]), chars: [
    { who: 'jasmineKid', x: -200, y: -330, s: 440, ex: 'happy', pose: 'reachUp' }, { who: 'mamaJYoung', x: 170, y: -220, s: 620, ex: 'wacky', pose: 'reachUp', look: -1 } ] },
  '2j': { set: 'campusJ', o: {}, cam: { x: 0, y: -600, z: 1.15 }, chars: [{ who: 'jasmine', x: 0, y: 180, s: 740, ex: 'neutral', legs: 'walk', pose: 'hold', hold: 'phone2', look: .3 }] },
  // ================= SEQ 3 · "NAKAKAHIYA KA NA" =================
  '3a': { set: 'campusJ', o: {}, cam: { x: 0, y: -600, z: 1.2 }, chars: [
    { who: 'bea', x: -360, y: 170, s: 720, ex: 'laughcry', pose: 'hold', hold: 'phone2', look: 1 }, { who: 'jasmine', x: 30, y: 190, s: 740, ex: 'smile', look: -.5 }, { who: 'kim', x: 400, y: 170, s: 710, ex: 'gossip', pose: 'point', look: -1 } ] },
  '3b': { ...PH(tok(mamaDance('wacky', 'reachUp', 'ladle'), ['😂😂😂 si tita ang galing!!', 'Uy Jas, Mama mo ’to ’di ba?'], { likes: '5.8K', liked: true, user: '@mama_weng' }), { w: 720, rot: .05, cols: ['#7fc8a8', '#f2c94c', '#fff'] }), fore: BH(990, 1760, 3.8, '#1e1a1a'), foreBlur: 14 },
  '3c': { set: 'campusJ', o: {}, cam: { x: 30, y: -520, z: 2.3 }, fore: all(BH(-60, 1350, 3.2), BH(1140, 1400, 3.2, '#3a2a1a')), foreBlur: 12, chars: [{ who: 'jasmine', x: 30, y: 190, s: 740, ex: 'smile', fx: ['tear1'] }] },
  '3d': { set: 'kusinaJ', o: { night: true }, ...dk, cam: { x: -100, y: -560, z: 1.25, r: -.08 }, extra: exclaim(-470, -980), chars: [
    { who: 'jasmine', x: -380, y: 180, s: 740, ex: 'shout', pose: 'pointAngry', look: 1 }, { who: 'mamaJApron', x: 230, y: 170, s: S, ex: 'stunned', look: -1 } ] },
  '3e': { set: 'kusinaJ', o: { night: true }, ...dk, cam: { x: 230, y: -500, z: 2.5 }, fore: BH(40, 1560, 3.8, '#2a1e1a'), foreBlur: 12, chars: [{ who: 'mamaJApron', x: 230, y: 170, s: S, ex: 'soft', look: -.6 }] },
  '3f': { set: 'kusinaJ', o: { night: true, hh: 11, mm: 40 }, ...dk, cam: { x: 0, y: -520, z: 1.55 }, extra: phoneGlow(30, -470, 240), props: [{ y: 59, d: bench(0, 60, 380, 150) }], chars: [{ who: 'mamaJApron', x: 0, y: 60, s: 680, ex: 'sad', legs: 'sit', pose: 'phoneFace', hold: 'phone' }] },
  // ================= SEQ 4 · ANG PAG-ALIS =================
  '4a': { set: 'kusinaJ', o: { night: true }, ...dk, cam: { x: 520, y: -620, z: 1.05 }, extra: bandage(780, -470), chars: [
    { who: 'papaJ', x: 800, y: 190, s: 780, ex: 'tired', pose: 'hold', hold: 'crutch', look: -1 }, { who: 'mamaJApron', x: 330, y: 170, s: S, ex: 'worried', pose: 'handChest', look: 1 }, { who: 'jasmine', x: 0, y: 150, s: 720, ex: 'worried', look: 1 } ] },
  '4b': { set: 'bokeh', o: {}, cam: {}, overlay: bills },
  '4c': { set: 'kusinaJ', o: { hh: 6, mm: 30 }, cam: { x: 0, y: -620, z: 1.0 }, props: [{ y: 59, d: bench(-260, 60, 360, 150) }], chars: [
    { who: 'mamaJ', x: -260, y: 60, s: 680, ex: 'soft', legs: 'sit', pose: 'hold', hold: 'sobre', look: 1 }, { who: 'jasmine', x: 780, y: 190, s: 740, ex: 'neutral', look: -1 } ] },
  '4d': { set: 'bokeh', o: {}, cam: {}, overlay: sobreTable },
  '4e': { set: 'kusinaJ', o: {}, cam: { x: -260, y: -470, z: 2.3 }, fore: BH(1110, 1640, 3.8, '#2a1e1a'), foreBlur: 12, props: [{ y: 59, d: bench(-260, 60, 360, 150) }], chars: [{ who: 'mamaJ', x: -260, y: 60, s: 680, ex: 'soft', legs: 'sit', pose: 'hold', hold: 'sobre', look: .6 }] },
  '4f': { set: 'kusinaJ', o: {}, cam: { x: 300, y: -520, z: 2.3 }, fore: BH(40, 1560, 3.8, '#3a2418'), foreBlur: 12, chars: [{ who: 'jasmine', x: 300, y: 180, s: 740, ex: 'stunned', look: -.6 }] },
  '4g': { set: 'kusinaJ', o: {}, cam: { x: -260, y: -450, z: 2.8 }, props: [{ y: 59, d: bench(-260, 60, 360, 150) }], chars: [{ who: 'mamaJ', x: -260, y: 60, s: 680, ex: 'hopeful', fx: ['tear1'], legs: 'sit', pose: 'handChest', look: .5 }] },
  '4h': { set: 'airportJ', o: { trolley: 620 }, cam: { x: 0, y: -620, z: 1.05 }, chars: [
    { who: 'mamaJ', x: -110, y: 170, s: 740, ex: 'closedSad', pose: 'hug', look: 1 }, { who: 'jasmine', x: 130, y: 180, s: 730, ex: 'neutral', look: -1 } ] },
  '4i': { set: 'airportJ', o: { trolley: 620 }, cam: { x: -150, y: -520, z: 2.1 }, fore: BH(1040, 1600, 3.8, '#2a1e1a'), foreBlur: 12, chars: [{ who: 'mamaJ', x: -150, y: 170, s: 740, ex: 'happy', fx: ['tear1'], pose: 'wave', hold: 'bag', look: 1 }] },
  '4j': { set: 'airportJ', o: {}, cam: { x: 150, y: -520, z: 2.0, r: .05 }, chars: [{ who: 'jasmine', x: 150, y: 180, s: 730, ex: 'firm', look: .8 }] },
  '4k': { set: 'airportJ', o: { planeX: -200, planeY: -900, planeR: -.18 }, cam: { x: 0, y: -900, z: .85 }, chars: [
    { who: 'jasmine', x: -80, y: 260, s: 620, ex: 'sad', look: -1 }, { who: 'papaJ', x: 260, y: 240, s: 650, ex: 'sad', pose: 'hold', hold: 'crutch' }, { who: 'kiko', x: 500, y: 260, s: 420, ex: 'cry', pose: 'wave' } ] },
  // ================= SEQ 5 · WALA SI MAMA =================
  '5a': { set: 'kusinaJ', o: { night: true, apron: true, table: true }, ...dk, cam: { x: -200, y: -900, z: 1.6 }, chars: [] },
  '5b': { set: 'kusinaJ', o: { night: true }, ...dk, cam: { x: -760, y: -580, z: 1.3, r: -.05 }, extra: all(smoke(-1160, -720), sweat(-500, -560)), chars: [
    { who: 'jasmineHome', x: -720, y: 180, s: 740, ex: 'worried', pose: 'hold', hold: 'ladle', look: -1 }, { who: 'kiko', x: -260, y: 220, s: SK, ex: 'cry', look: -1 } ] },
  '5c': { set: 'kusinaJ', o: { night: true }, ...dk, cam: { x: -260, y: -260, z: 2.6 }, chars: [{ who: 'kiko', x: -260, y: 220, s: SK, ex: 'sob', pose: 'pointAngry', look: -1 }] },
  '5d': PH(SCREENS.video({ who: 'mamaJSaudi', ex: 'tired' }, { who: 'jasmineHome', ex: 'neutral' }), { cols: ['#7fa8ff', '#5a6b8a'] }),
  '5e': { set: 'saudi', o: {}, cam: { x: 0, y: -460, z: 1.7 }, extra: phoneGlow(60, -460, 240), chars: [{ who: 'mamaJSaudi', x: 0, y: 60, s: 660, ex: 'happy', legs: 'sit', pose: 'phoneFace', hold: 'phone' }] },
  '5f': { set: 'kwartoJ', o: { laptop: true, time: '10:05' }, cam: { x: 0, y: -460, z: 1.6 }, extra: phoneGlow(60, -460, 220), chars: [{ who: 'jasmineHome', x: 0, y: 60, s: 660, ex: 'tired', legs: 'sit', pose: 'phoneFace', hold: 'phone' }] },
  '5g': { set: 'kwartoJ', o: { time: '10:06' }, cam: { x: 0, y: -680, z: 1.9 }, chars: [{ who: 'jasmineHome', x: 0, y: 60, s: 660, ex: 'sad', legs: 'sit', pose: 'hold', hold: 'phone2', look: -.3 }] },
  '5h': { set: 'saudi', o: {}, cam: { x: 0, y: -460, z: 1.7, r: .06 }, extra: exclaim(330, -760), chars: [{ who: 'mamaJSaudi', x: 0, y: 60, s: 660, ex: 'worried', legs: 'sit', pose: 'handChest', look: 1 }] },
  '5i': PH(camOff, { cols: ['#3a4a6a', '#1b2440'] }),
  '5j': PH(SCREENS.video({ who: 'mamaJSaudi', ex: 'smile' }, { who: 'jasmineHome', ex: 'sad' }), { cols: ['#7fa8ff', '#5a6b8a'] }),
  // ================= SEQ 6 · ANG MGA DRAFT =================
  '6a': { set: 'kwartoJ', o: { dark: true, time: '2:14' }, cam: { x: -500, y: -560, z: 1.4 }, extra: phoneGlow(-30, -450, 260), chars: [{ who: 'jasmineHome', x: 0, y: 60, s: 660, ex: 'tired', legs: 'sit', pose: 'phoneFace', hold: 'phone' }] },
  '6b': PH(prof({ empty: true }), { cols: ['#2b3a55', '#7fa8ff'] }),
  '6c': PH(prof({ drafts: true }), { cols: ['#2b3a55', '#7fa8ff'], w: 800, rot: 0 }),
  '6d': { set: 'kwartoJ', o: { dark: true, time: '2:16' }, cam: { x: 0, y: -470, z: 2.8 }, extra: phoneGlow(60, -460, 320), chars: [{ who: 'jasmineHome', x: 0, y: 60, s: 660, ex: 'stunned', legs: 'sit', pose: 'phoneFace', hold: 'phone' }] },
  '6e': { set: 'kwartoJ', o: { dark: true, time: '2:20' }, cam: { x: 280, y: -600, z: 1.05 }, extra: phoneGlow(-200, -460, 200), chars: [
    { who: 'jasmineHome', x: -220, y: 60, s: 660, ex: 'sad', legs: 'sit', pose: 'hold', hold: 'phone2', look: 1 }, { who: 'papaJ', x: 620, y: 200, s: 780, ex: 'soft', pose: 'hold', hold: 'crutch', look: -1 } ] },
  '6f': { set: 'kwartoJ', o: { dark: true }, cam: { x: 250, y: -470, z: 2.2 }, fore: BH(40, 1600, 3.8, '#2a1e1a'), foreBlur: 12, chars: [{ who: 'papaJ', x: 260, y: 60, s: 700, ex: 'soft', legs: 'sit', pose: 'hold', hold: 'crutch', look: -1 }] },
  '6g': { set: 'evac', o: {}, ...F, rain: true, cam: { x: 0, y: -640, z: 1.0 }, chars: [
    { who: 'jasmineKid', x: -300, y: 130, s: 440, ex: 'cry', legs: 'sit' }, { who: 'mamaJYoung', x: 180, y: 120, s: 660, ex: 'wacky', pose: 'waveBoth', look: -1 } ] },
  '6h': { set: 'evac', o: {}, ...F, rain: true, cam: { x: -300, y: -330, z: 2.4 }, chars: [{ who: 'jasmineKid', x: -300, y: 130, s: 440, ex: 'laughcry', legs: 'sit', look: 1 }] },
  '6i': { set: 'kwartoJ', o: { dark: true }, cam: { x: -220, y: -470, z: 2.5 }, extra: phoneGlow(-160, -460, 200), chars: [{ who: 'jasmineHome', x: -220, y: 60, s: 660, ex: 'cry', legs: 'sit', pose: 'hold', hold: 'phone2', look: .6 }] },
  '6j': PH(tok(mamaDance('happy', 'waveBoth'), ['Para sa unang araw mo sa college,', 'anak. Galingan mo! 📚💃'], { only: true, likes: '0' })),
  '6k': PH(tok({ who: 'mamaJ', ex: 'laughcry', pose: 'reachUp' }, ['Para sa birthday mo 🎂', 'Wala akong pambili ng cake. Sayaw muna!'], { only: true, likes: '0', scene: 'living', bg: ['#ffe9f0', '#f6b8c8'] }), { rot: .03 }),
  '6l': PH(tok({ who: 'mamaJApron', ex: 'laughcry', pose: 'holdHigh', hold: 'sobre' }, ['Scholar na ang anak ko!!! 🥹🎉', 'Ang galing-galing mo!'], { only: true, likes: '0' }), { rot: -.03 }),
  '6m': PH(tok({ who: 'mamaJ', ex: 'soft', pose: 'handChest', fx: ['tear1'] }, ['Okay lang, anak. Hindi na ako magpo-post.', 'Pero sasayaw pa rin ako… para sa\u2019yo.'], { only: true, likes: '0', bg: ['#3a4a6a', '#1b2440'] }), { w: 780, rot: 0 }),
  '6m0': { set: 'kwartoJ', o: { dark: true }, cam: { x: 160, y: -470, z: 2.3, r: .04 }, extra: phoneGlow(220, -460, 260), chars: [{ who: 'jasmineHome', x: 160, y: 60, s: 660, ex: 'cry', legs: 'sit', pose: 'phoneFace', hold: 'phone', look: -.5 }] },
  '6n': { set: 'kwartoJ', o: { dark: true }, cam: { x: 0, y: -470, z: 3.0 }, extra: phoneGlow(60, -460, 320), chars: [{ who: 'jasmineHome', x: 0, y: 60, s: 660, ex: 'sob', legs: 'sit', pose: 'phoneFace', hold: 'phone' }] },
  '6o': PH(tok({ who: 'mamaJ', ex: 'laughcry', pose: 'waveBoth', hold: 'bag' }, ['Anak, pag nami-miss mo \u2019ko…', 'sayawan mo lang \u2019to. 🤍'], { only: true, likes: '0', scene: 'airport', bg: ['#e8f0f8', '#c8d6e6'] }), { w: 800, rot: 0 }),
  '6p': { set: 'kwartoJ', o: { dark: true }, cam: { x: 0, y: -560, z: 1.3 }, chars: [{ who: 'jasmineHome', x: 0, y: 60, s: 660, ex: 'sob', legs: 'sit', pose: 'handChest', hold: 'phone2' }] },
  // ================= SEQ 7 · ANG SAYAW =================
  '7a': { set: 'kwartoJ', o: { dark: true }, cam: { x: 0, y: -300, z: 1.5 }, chars: [{ who: 'jasmineHome', x: 0, y: 260, s: 900, ex: 'firm', pose: 'fists' }] },
  '7b': { set: 'kusinaJ', o: { night: true }, ...dk, cam: { x: -880, y: -640, z: 1.8 }, chars: [{ who: 'jasmineHome', x: -820, y: 200, s: 760, ex: 'hopeful', fx: ['tear1'], pose: 'reachUp', hold: 'ladle', look: -1 }] },
  '7c': { set: 'kusinaJ', o: { night: true }, ...dk, cam: { x: 300, y: -620, z: 1.05 }, extra: zzz(-80, -700), chars: [
    { who: 'kiko', x: -100, y: 220, s: SK, ex: 'tired', look: 1 }, { who: 'jasmineHome', x: 280, y: 180, s: 740, ex: 'happy', pose: 'holdHigh', hold: 'ladle' }, { who: 'papaJ', x: 700, y: 190, s: 780, ex: 'smile', pose: 'hold', hold: 'crutch', look: -1 } ] },
  '7d': { set: 'kusinaJ', o: { night: true }, ...dk, cam: { x: 0, y: -640, z: .95, r: .04 }, extra: N([[-420, -1050], [0, -1120], [420, -1050]]), props: [{ y: 30, d: tripodPhone(0, -200) }], chars: [
    { who: 'kiko', x: -460, y: 230, s: SK, ex: 'laughcry', pose: 'waveBoth' }, { who: 'jasmineHome', x: -60, y: 190, s: 740, ex: 'laughcry', pose: 'reachUp', hold: 'ladle' }, { who: 'papaJ', x: 380, y: 200, s: 780, ex: 'shock', pose: 'waveBoth', rot: -.22, hold: 'crutch' } ] },
  '7e': PH(tok({ who: 'jasmineHome', ex: 'laughcry', pose: 'reachUp', hold: 'ladle' }, ['Para sa Mama kong maganda 💃🤍', '@mama_weng'], { pub: true, user: '@jas_mine', av: 'jasmine', likes: '24K', liked: true,
    crew: [{ who: 'kiko', kid: true, ex: 'laughcry', pose: 'waveBoth' }, { who: 'papaJ', ex: 'shock', pose: 'waveBoth', rot: -.15 }] }), { w: 800, rot: 0, cols: ['#ff8a3d', '#ff3b5c', '#ffd27a'] }),
  '7f': { set: 'saudi', o: { late: true }, cam: { x: 0, y: -640, z: 1.15 }, extra: all(phoneGlow(60, -460, 320), motion(150, -560)), chars: [{ who: 'mamaJSaudi', x: 0, y: 60, s: 660, ex: 'tired', legs: 'sit', pose: 'phoneFace', hold: 'phone' }] },
  '7g': { set: 'saudi', o: { late: true }, cam: { x: 0, y: -460, z: 2.6 }, extra: phoneGlow(60, -460, 320), chars: [{ who: 'mamaJSaudi', x: 0, y: 60, s: 660, ex: 'laughcry', legs: 'sit', pose: 'phoneFace', hold: 'phone' }] },
  '7h': PH(SCREENS.video({ who: 'mamaJSaudi', ex: 'laughcry' }, { who: 'jasmineHome', ex: 'laughcry' }), { cols: ['#ffd27a', '#ff8a3d'] }),
  '7i': { set: 'airportJ', o: { arrival: true, trolley: 360 }, cam: { x: 200, y: -620, z: 1.05 }, chars: [{ who: 'mamaJ', x: 120, y: 170, s: 740, ex: 'happy', legs: 'walk', hold: 'bag', look: -1 }] },
  '7j': { set: 'airportJ', o: { arrival: true }, cam: { x: -160, y: -620, z: 1.1 }, fore: all(BH(100, 1880, 2.8), BH(990, 1900, 3.0, '#3a2a1a')), foreBlur: 9, extra: N([[-400, -1100], [80, -1150]]), chars: [{ who: 'jasmine', x: -160, y: 190, s: 740, ex: 'laughcry', pose: 'waveBoth' }] },
  '7k': { set: 'airportJ', o: { arrival: true, trolley: 760 }, cam: { x: 120, y: -560, z: 1.45 }, extra: N([[-200, -1060], [420, -1100]]), chars: [
    { who: 'jasmine', x: -150, y: 190, s: 740, ex: 'laughcry', pose: 'reachUp', look: 1 }, { who: 'mamaJ', x: 330, y: 180, s: 740, ex: 'laughcry', pose: 'waveBoth', look: -1 } ] },
  '7l': { set: 'kusinaJ', o: { night: true, hh: 8, mm: 30 }, ...dk, cam: { x: 0, y: -660, z: .9 }, extra: N([[-460, -1080], [0, -1160], [460, -1080]]), props: [{ y: 30, d: tripodPhone(-640, -200) }], chars: [
    { who: 'kiko', x: -520, y: 240, s: SK, ex: 'laughcry', pose: 'waveBoth' }, { who: 'jasmineHome', x: -170, y: 190, s: 730, ex: 'laughcry', pose: 'reachUp' },
    { who: 'mamaJApron', x: 200, y: 180, s: S, ex: 'happy', pose: 'reachUp', hold: 'ladle' }, { who: 'papaJ', x: 560, y: 200, s: 780, ex: 'laughcry', pose: 'waveBoth' } ] },
  '7m': { set: 'campusJ', o: {}, cam: { x: 0, y: -600, z: 1.2 }, chars: [
    { who: 'bea', x: -380, y: 170, s: 720, ex: 'laughcry', pose: 'hold', hold: 'phone2', look: 1 }, { who: 'jasmine', x: 30, y: 190, s: 740, ex: 'happy', pose: 'shrug', look: -.5 }, { who: 'kim', x: 420, y: 170, s: 710, ex: 'laughcry', pose: 'point', look: -1 } ] },
  '7n': { set: 'kusinaJ', o: { night: true }, ...dk, cam: { x: 0, y: -520, z: 1.9 }, extra: N([[-300, -980, 60], [300, -1000, 60]]), chars: [
    { who: 'jasmineHome', x: -190, y: 190, s: 730, ex: 'laughcry', pose: 'waveBoth', look: 1 }, { who: 'mamaJApron', x: 200, y: 180, s: S, ex: 'happy', pose: 'reachUp', hold: 'ladle', look: -1 } ] },
  '7o': { set: 'kusinaJ', o: { night: true }, ...dk, cam: { x: 0, y: -700, z: .78 }, extra: N([[-460, -1120], [460, -1120]]), chars: [
    { who: 'kiko', x: -520, y: 240, s: SK, ex: 'happy', pose: 'waveBoth' }, { who: 'jasmineHome', x: -170, y: 190, s: 730, ex: 'happy', pose: 'reachUp' },
    { who: 'mamaJApron', x: 200, y: 180, s: S, ex: 'happy', pose: 'reachUp', hold: 'ladle' }, { who: 'papaJ', x: 560, y: 200, s: 780, ex: 'happy', pose: 'waveBoth' } ] },
};
export const ORDER = Object.keys(SHOTS);

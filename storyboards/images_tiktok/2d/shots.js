// Shot list for "Si Mama at ang TikTok" (≈5:00, 9:16). Each shot: set + set options (o), camera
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

export const SHOTS = {
  // ---------- SEQ 1 · HOOK ----------
  '1a': { set: 'bedroom', o: {}, cam: { x: 0, y: -460, z: 1.6 }, extra: phoneGlow(70, -470), chars: [{ who: 'jasmineHome', x: 0, y: 60, s: 600, ex: 'laughcry', legs: 'sit', pose: 'phoneFace', hold: 'phone' }], props: [{ y: 59, d: seat(0, 60, 600, 520, '#6b5a8a') }] },
  '1b': PH(tok(mamaDance('happy', 'reachUp', 'ladle'), ['Para sa anak kong maganda! 💃', '#sayawsakusina #adobo'], { likes: '2.3K' })),
  // ---------- SEQ 2 · ANG CRINGE NA NANAY ----------
  '2a': { set: 'kusina', o: { day: true }, tint: '#fff0dc', cam: { x: 0, y: -520, z: 1.3 }, extra: notes([[-300, -900, 80], [260, -1000, 70], [380, -760, 60]]), chars: [{ who: 'mamaJApron', x: 0, y: 120, s: 640, ex: 'happy', pose: 'reachUp', hold: 'ladle' }] },
  '2b': { set: 'yard', o: {}, cam: { x: 0, y: -520, z: 1.3 }, extra: notes([[-260, -900, 70], [300, -980, 70]]), chars: [{ who: 'mamaJ', x: 0, y: 120, s: 640, ex: 'wacky', pose: 'point' }] },
  '2c': PH(prof()),
  '2d': PH(tok(mamaDance('laughcry', 'fists'), ['Para sa anak kong maganda! 💃 @jasmine'], { likes: '3.1K', liked: true }), { w: 760, rot: 0 }),
  '2e': { set: 'ellaRoom', o: {}, cam: { x: 0, y: -520, z: 1.6 }, chars: [{ who: 'jasmine', x: 0, y: 120, s: 620, ex: 'shock', pose: 'handsMouth' }] },
  '2f': { set: 'classroom', o: { board: 'Family Day', board2: 'Grade 2 · 2012', noDesks: true }, ...F, cam: { x: 0, y: -560, z: 1.05 }, chars: [
    { who: 'jasmineKid', x: -120, y: 200, s: 460, ex: 'happy', pose: 'waveBoth' }, { who: 'kidBoy', x: 220, y: 200, s: 440, ex: 'smile', pose: 'wave' }, { who: 'mamaJYoung', x: 480, y: -40, s: 560, ex: 'laughcry', pose: 'waveBoth' } ] },
  '2g': { set: 'classroom', o: { board: 'Family Day', board2: 'Grade 2 · 2012', noDesks: true }, ...F, cam: { x: 420, y: -420, z: 1.8 }, extra: notes([[300, -820, 60], [620, -760, 60]]), chars: [{ who: 'mamaJYoung', x: 480, y: -40, s: 560, ex: 'wacky', pose: 'reachUp' }] },
  '2h': { set: 'campus', o: {}, cam: { x: 0, y: -520, z: 1.25 }, chars: [
    { who: 'bea', x: -330, y: 120, s: 590, ex: 'laughcry', pose: 'hold', hold: 'phone2', look: 1 }, { who: 'jasmine', x: 20, y: 140, s: 610, ex: 'smile', look: -.5 }, { who: 'kim', x: 360, y: 120, s: 580, ex: 'gossip', pose: 'point', look: -1 } ] },
  '2i': { set: 'kusina', o: {}, cam: { x: 0, y: -520, z: 1.3 }, chars: [
    { who: 'jasmine', x: -250, y: 120, s: 620, ex: 'shout', pose: 'pointAngry', look: 1 }, { who: 'mamaJApron', x: 260, y: 120, s: 630, ex: 'stunned', look: -1 } ] },
  '2j': { set: 'kusina', o: {}, cam: { x: 260, y: -470, z: 2.0 }, chars: [{ who: 'mamaJApron', x: 260, y: 120, s: 630, ex: 'soft', look: -.6 }] },
  '2k': { set: 'kusina', o: {}, tint: '#7a84b8', cam: { x: 0, y: -460, z: 1.5 }, extra: phoneGlow(60, -470, 220), props: [{ y: 59, d: seat(0, 60, 600, 300) }], chars: [{ who: 'mamaJ', x: 0, y: 60, s: 600, ex: 'sad', legs: 'sit', pose: 'phoneFace', hold: 'phone' }] },
  // ---------- SEQ 3 · ANG PAG-ALIS ----------
  '3a': { set: 'kusina', o: {}, cam: { x: 0, y: -520, z: 1.15 }, chars: [
    { who: 'papaJ', x: -300, y: 120, s: 640, ex: 'tired', pose: 'hold', hold: 'crutch' }, { who: 'mamaJApron', x: 60, y: 120, s: 620, ex: 'worried', pose: 'handChest', look: -1 }, { who: 'jasmine', x: 380, y: 140, s: 600, ex: 'worried', look: -1 } ] },
  '3b': { set: 'bokeh', o: {}, cam: {}, overlay: bills },
  '3c': { set: 'kusina', o: { day: true }, tint: '#fff0dc', cam: { x: 0, y: -480, z: 1.3 }, props: [{ y: 59, d: seat(-200, 60, 600, 300) }], chars: [
    { who: 'mamaJ', x: -200, y: 60, s: 600, ex: 'soft', legs: 'sit', pose: 'hold', hold: 'sobre', look: 1 }, { who: 'jasmine', x: 260, y: 120, s: 610, ex: 'neutral', look: -1 } ] },
  '3d': { set: 'kusina', o: { day: true }, tint: '#fff0dc', cam: { x: -200, y: -440, z: 2.0 }, props: [{ y: 59, d: seat(-200, 60, 600, 300) }], chars: [{ who: 'mamaJ', x: -200, y: 60, s: 600, ex: 'soft', legs: 'sit', pose: 'hold', hold: 'sobre', look: .6 }] },
  '3e': { set: 'kusina', o: { day: true }, tint: '#fff0dc', cam: { x: 260, y: -470, z: 2.0 }, chars: [{ who: 'jasmine', x: 260, y: 120, s: 610, ex: 'stunned', look: -.6 }] },
  '3f': { set: 'airport', o: {}, cam: { x: 0, y: -520, z: 1.35 }, chars: [
    { who: 'mamaJ', x: -110, y: 120, s: 620, ex: 'closedSad', pose: 'hug', look: 1 }, { who: 'jasmine', x: 110, y: 130, s: 610, ex: 'neutral', look: -1 } ] },
  '3g': { set: 'airport', o: {}, cam: { x: 0, y: -520, z: 1.1 }, chars: [
    { who: 'mamaJ', x: -380, y: 40, s: 560, ex: 'happy', pose: 'wave', hold: 'bag', look: 1 }, { who: 'jasmine', x: 140, y: 160, s: 610, ex: 'firm', look: -1 }, { who: 'papaJ', x: 420, y: 160, s: 630, ex: 'sad', pose: 'hold', hold: 'crutch' }, { who: 'kiko', x: 620, y: 200, s: 440, ex: 'cry', pose: 'wave', look: -1 } ] },
  '3h': { set: 'airport', o: {}, cam: { x: 140, y: -450, z: 2.0 }, chars: [{ who: 'jasmine', x: 140, y: 160, s: 610, ex: 'sad', look: -1 }] },
  // ---------- SEQ 4 · WALA SI MAMA ----------
  '4a': { set: 'kusina', o: {}, tint: '#7a84b8', cam: { x: 0, y: -560, z: 1.0 }, chars: [] },
  '4b': { set: 'kusina', o: {}, cam: { x: 0, y: -520, z: 1.25 }, extra: smoke(-260, -560), chars: [
    { who: 'jasmineHome', x: -150, y: 120, s: 610, ex: 'worried', pose: 'hold', hold: 'ladle', look: -1 }, { who: 'kiko', x: 300, y: 200, s: 460, ex: 'cry', look: -1 } ] },
  '4c': PH(SCREENS.video({ who: 'mamaJSaudi', ex: 'tired' }, { who: 'jasmineHome', ex: 'neutral' }), { cols: ['#7fa8ff', '#5a6b8a'] }),
  '4d': { set: 'cabin', o: {}, cam: { x: 0, y: -460, z: 1.5 }, extra: phoneGlow(70, -470, 220), props: [{ y: 59, d: seat(0, 60, 600, 420, '#5a4a3a') }], chars: [{ who: 'mamaJSaudi', x: 0, y: 60, s: 600, ex: 'tired', legs: 'sit', pose: 'phoneFace', hold: 'phone' }] },
  '4e': { set: 'bedroom', o: {}, cam: { x: 0, y: -460, z: 1.6 }, extra: phoneGlow(70, -470, 200), props: [{ y: 59, d: seat(0, 60, 600, 520, '#6b5a8a') }], chars: [{ who: 'jasmineHome', x: 0, y: 60, s: 600, ex: 'neutral', legs: 'sit', pose: 'phoneFace', hold: 'phone' }] },
  '4f': { set: 'cabin', o: {}, cam: { x: 0, y: -460, z: 1.5 }, extra: exclaim(260, -720), props: [{ y: 59, d: seat(0, 60, 600, 420, '#5a4a3a') }], chars: [{ who: 'mamaJSaudi', x: 0, y: 60, s: 600, ex: 'worried', legs: 'sit', pose: 'down', look: 1 }] },
  '4g': PH(SCREENS.video({ who: 'mamaJSaudi', ex: 'smile' }, { who: 'jasmineHome', ex: 'sad' }), { cols: ['#7fa8ff', '#5a6b8a'] }),
  // ---------- SEQ 5 · ANG MGA DRAFT ----------
  '5a': { set: 'bedroom', o: {}, cam: { x: 0, y: -460, z: 1.8 }, extra: phoneGlow(70, -470), props: [{ y: 59, d: seat(0, 60, 600, 520, '#6b5a8a') }], chars: [{ who: 'jasmineHome', x: 0, y: 60, s: 600, ex: 'tired', legs: 'sit', pose: 'phoneFace', hold: 'phone' }] },
  '5b': PH(prof({ empty: true }), { cols: ['#2b3a55', '#7fa8ff'] }),
  '5c': PH(prof({ drafts: true }), { cols: ['#2b3a55', '#7fa8ff'], w: 760, rot: 0 }),
  '5d': { set: 'bedroom', o: {}, cam: { x: 120, y: -500, z: 1.3 }, props: [{ y: 59, d: seat(-160, 60, 600, 520, '#6b5a8a') }], chars: [
    { who: 'jasmineHome', x: -160, y: 60, s: 600, ex: 'sad', legs: 'sit', pose: 'hold', hold: 'phone2', look: 1 }, { who: 'papaJ', x: 360, y: 140, s: 640, ex: 'soft', pose: 'hold', hold: 'crutch', look: -1 } ] },
  '5e': { set: 'classroom', o: { board: 'EVACUATION CENTER', board2: 'Brgy. Hall · 2009', noDesks: true }, ...F, rain: true, cam: { x: 0, y: -500, z: 1.4 }, chars: [
    { who: 'jasmineKid', x: -200, y: 200, s: 420, ex: 'cry', legs: 'sit' }, { who: 'mamaJYoung', x: 200, y: 160, s: 600, ex: 'wacky', pose: 'waveBoth', look: -1 } ] },
  '5f': PH(tok(mamaDance('happy', 'waveBoth'), ['Para sa unang araw mo sa college,', 'anak. Galingan mo! 📚💃'], { only: true, likes: '0' })),
  '5g': PH(tok({ who: 'mamaJ', ex: 'laughcry', pose: 'reachUp' }, ['Para sa birthday mo 🎂', 'Wala akong pambili ng cake. Sayaw muna!'], { only: true, likes: '0', scene: 'living', bg: ['#ffe9f0', '#f6b8c8'] })),
  '5h': PH(tok({ who: 'mamaJApron', ex: 'laughcry', pose: 'holdHigh', hold: 'sobre' }, ['Scholar na ang anak ko!!! 🥹🎉', 'Ang galing-galing mo!'], { only: true, likes: '0' })),
  '5i': PH(tok({ who: 'mamaJ', ex: 'soft', pose: 'handChest', fx: ['tear1'] }, ['Okay lang, anak. Hindi na ako magpo-post.', 'Pero sasayaw pa rin ako… para sa\u2019yo.'], { only: true, likes: '0', bg: ['#3a4a6a', '#1b2440'] })),
  '5j': { set: 'bedroom', o: {}, cam: { x: 0, y: -470, z: 2.1 }, extra: phoneGlow(70, -470), props: [{ y: 59, d: seat(0, 60, 600, 520, '#6b5a8a') }], chars: [{ who: 'jasmineHome', x: 0, y: 60, s: 600, ex: 'cry', legs: 'sit', pose: 'phoneFace', hold: 'phone' }] },
  '5k': PH(tok({ who: 'mamaJ', ex: 'laughcry', pose: 'waveBoth', hold: 'bag' }, ['Anak, pag nami-miss mo \u2019ko…', 'sayawan mo lang \u2019to. 🤍'], { only: true, likes: '0', scene: 'airport', bg: ['#e8f0f8', '#c8d6e6'] })),
  '5l': { set: 'bedroom', o: {}, cam: { x: 0, y: -460, z: 1.7 }, props: [{ y: 59, d: seat(0, 60, 600, 520, '#6b5a8a') }], chars: [{ who: 'jasmineHome', x: 0, y: 60, s: 600, ex: 'sob', legs: 'sit', pose: 'handChest', hold: 'phone2' }] },
  // ---------- SEQ 6 · ANG SAYAW ----------
  '6a': { set: 'bedroom', o: {}, cam: { x: 0, y: -520, z: 1.5 }, chars: [{ who: 'jasmineHome', x: 0, y: 120, s: 620, ex: 'firm', pose: 'fists' }] },
  '6b': { set: 'kusina', o: {}, cam: { x: 0, y: -520, z: 1.15 }, chars: [
    { who: 'kiko', x: -380, y: 200, s: 460, ex: 'tired', look: 1 }, { who: 'jasmineHome', x: 0, y: 130, s: 610, ex: 'happy', pose: 'reachUp', hold: 'ladle' }, { who: 'papaJ', x: 380, y: 130, s: 640, ex: 'smile', pose: 'hold', hold: 'crutch', look: -1 } ] },
  '6c': { set: 'kusina', o: {}, cam: { x: 0, y: -520, z: 1.15 }, extra: notes([[-300, -950, 80], [300, -1000, 80]]), chars: [
    { who: 'kiko', x: -380, y: 200, s: 460, ex: 'laughcry', pose: 'waveBoth' }, { who: 'jasmineHome', x: 0, y: 130, s: 610, ex: 'laughcry', pose: 'reachUp', hold: 'ladle' }, { who: 'papaJ', x: 380, y: 130, s: 640, ex: 'shock', pose: 'waveBoth', rot: -.2 } ] },
  '6d': PH(tok({ who: 'jasmineHome', ex: 'laughcry', pose: 'reachUp', hold: 'ladle' }, ['Para sa Mama kong maganda 💃🤍', '@mama_weng'], { pub: true, user: '@jas_mine', av: 'jasmine', likes: '24K', liked: true,
    crew: [{ who: 'kiko', kid: true, ex: 'laughcry', pose: 'waveBoth' }, { who: 'papaJ', ex: 'shock', pose: 'waveBoth', rot: -.15 }] }), { w: 760, rot: 0 }),
  '6e': { set: 'cabin', o: {}, cam: { x: 0, y: -460, z: 1.6 }, extra: phoneGlow(70, -470), props: [{ y: 59, d: seat(0, 60, 600, 420, '#5a4a3a') }], chars: [{ who: 'mamaJSaudi', x: 0, y: 60, s: 600, ex: 'laughcry', legs: 'sit', pose: 'phoneFace', hold: 'phone' }] },
  '6f': PH(SCREENS.video({ who: 'mamaJSaudi', ex: 'laughcry' }, { who: 'jasmineHome', ex: 'laughcry' }), { cols: ['#ffd27a', '#ff8a3d'] }),
  '6g': { set: 'airport', o: {}, cam: { x: 0, y: -520, z: 1.2 }, extra: notes([[-200, -980, 80], [240, -1000, 80]]), chars: [
    { who: 'mamaJ', x: -220, y: 130, s: 620, ex: 'laughcry', pose: 'handsMouth', hold: 'bag', look: 1 }, { who: 'jasmine', x: 160, y: 140, s: 610, ex: 'laughcry', pose: 'waveBoth', look: -1 },
    { who: 'bea', x: -620, y: 40, s: 520, ex: 'stunned', look: 1 }, { who: 'kim', x: 600, y: 40, s: 520, ex: 'smile', look: -1 } ] },
  '6h': { set: 'kusina', o: { day: true }, tint: '#fff0dc', cam: { x: 0, y: -560, z: .92 }, extra: notes([[-400, -1000, 80], [0, -1080, 80], [400, -1000, 80]]), chars: [
    { who: 'kiko', x: -500, y: 200, s: 450, ex: 'laughcry', pose: 'waveBoth' }, { who: 'jasmineHome', x: -170, y: 130, s: 600, ex: 'laughcry', pose: 'reachUp' },
    { who: 'mamaJApron', x: 170, y: 120, s: 620, ex: 'happy', pose: 'reachUp', hold: 'ladle' }, { who: 'papaJ', x: 500, y: 130, s: 640, ex: 'laughcry', pose: 'waveBoth' } ] },
  '6i': { set: 'campus', o: {}, cam: { x: 0, y: -520, z: 1.25 }, chars: [
    { who: 'bea', x: -330, y: 120, s: 590, ex: 'laughcry', pose: 'hold', hold: 'phone2', look: 1 }, { who: 'jasmine', x: 20, y: 140, s: 610, ex: 'happy', pose: 'shrug', look: -.5 }, { who: 'kim', x: 360, y: 120, s: 580, ex: 'laughcry', pose: 'point', look: -1 } ] },
  '6j': { set: 'kusina', o: { day: true }, tint: '#fff0dc', cam: { x: 0, y: -620, z: .85 }, extra: notes([[-400, -1100, 80], [400, -1100, 80]]), chars: [
    { who: 'kiko', x: -500, y: 200, s: 450, ex: 'happy', pose: 'waveBoth' }, { who: 'jasmineHome', x: -170, y: 130, s: 600, ex: 'happy', pose: 'reachUp' },
    { who: 'mamaJApron', x: 170, y: 120, s: 620, ex: 'happy', pose: 'reachUp', hold: 'ladle' }, { who: 'papaJ', x: 500, y: 130, s: 640, ex: 'happy', pose: 'waveBoth' } ] },
};
export const ORDER = Object.keys(SHOTS);

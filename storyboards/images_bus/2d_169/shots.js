// Shot list for "Ang Huling Bus Pauwi" (≈4:00, 9:16, Pasko). Each shot: set + options (o), camera {x, y, z},
// characters (x, y = feet, s = height px), props / extras / screen-space overlays. Wide full-body framing by default.
import { W, H, INK, drawChar, circ, ell, rect, line, curve, text, glow, lingrad, poly, rng } from './gfx.js';
import { backHead } from './sets.js';

// ---------- helpers ----------
const all = (...fs) => (g, cam) => { for (const f of fs) if (f) f(g, cam); };
const bench = (x0, x1, y) => ({ y: y - 1, d: (g) => { rect(g, x0, y - 170, x1 - x0, 36, '#7a4a26', INK, 6, 8); rect(g, x0, y - 330, x1 - x0, 30, '#7a4a26', INK, 5, 8); for (const x of [x0 + 40, x1 - 40]) { line(g, x, y - 134, x, y, INK, 12); line(g, x, y - 300, x, y - 170, INK, 10); } } });
const booth = (x, y) => ({ y: y - 400, d: (g) => { rect(g, x - 330, y - 1250, 660, 1250, '#d8c9a8', INK, 6, 8); rect(g, x - 360, y - 1330, 720, 110, '#c0392b', INK, 6, 8); text(g, 'TICKET', x, y - 1275, 64, '#fff6d8', { w: 900 });
  rect(g, x - 230, y - 1000, 460, 330, '#2a3a52', INK, 6, 30); glow(g, x, y - 840, 260, '#ffe6a0', .4); rect(g, x - 260, y - 680, 520, 40, '#9a7a4a', INK, 5, 6); text(g, 'BUKIDNON · ₱450', x, y - 520, 40, '#5a3a22', { w: 800 }); } });
const cupOn = (x, y) => ({ y: y + 1, d: (g) => { rect(g, x - 22, y - 50, 44, 54, '#c98a4a', INK, 4, 5); for (let i = 0; i < 2; i++) curve(g, [[x - 8 + i * 14, y - 60], [x - 16 + i * 14, y - 84], [x - 6 + i * 14, y - 104]], 'rgba(255,255,255,.6)', 4); } });
const giftBag = (x, y) => ({ y, d: (g) => { rect(g, x - 110, y - 200, 220, 200, '#c0392b', INK, 5, 10); curve(g, [[x - 50, y - 200], [x, y - 270], [x + 50, y - 200]], INK, 6); rect(g, x - 110, y - 120, 220, 26, '#f2c94c'); text(g, '🎁', x, y - 60, 60, '#fff', { w: 900 }); } });
const fireworks = (pts) => (g) => { for (const [x, y, r, col] of pts) { glow(g, x, y, r * 1.6, col, .35); for (let i = 0; i < 16; i++) { const a = i * Math.PI / 8; line(g, x + Math.cos(a) * r * .3, y + Math.sin(a) * r * .3, x + Math.cos(a) * r, y + Math.sin(a) * r, col, 6); circ(g, x + Math.cos(a) * r, y + Math.sin(a) * r, 8, '#fff8e0'); } } };
const headlights = (x, y) => (g) => { for (const dx of [-170, 170]) { glow(g, x + dx, y, 520, '#fff3c0', .7); glow(g, x + dx, y, 120, '#ffffff', 1); } };
const parol = (x, y, s = 1) => (g) => { g.save(); g.translate(x, y); g.scale(s, s); glow(g, 0, 0, 420, '#ffd27a', .55); line(g, 0, -260, 0, -2000, '#3a3a3a', 4);
  poly(g, Array.from({ length: 10 }, (_, i) => { const a = -Math.PI / 2 + i * Math.PI / 5, r = i % 2 ? 90 : 220; return [Math.cos(a) * r, Math.sin(a) * r]; }), '#e8574a', INK, 7); circ(g, 0, 0, 70, '#ffe6a0', INK, 5);
  for (const dx of [-60, 0, 60]) curve(g, [[dx, 190], [dx + 10, 330], [dx - 10, 450]], '#f2c94c', 8); g.restore(); };
const BH = (x, y, s, col = '#1e1a1a') => (g) => backHead(g, x, y, s, col);

// ----- screen-space inserts (1080×1920) -----
const wood = (g) => { g.fillStyle = lingrad(g, 0, 0, 0, H, [[0, '#8a5a32'], [1, '#5b3a20']]); g.fillRect(0, 0, W, H); for (let y = 40; y < H; y += 95) line(g, 0, y, W, y + 20, 'rgba(0,0,0,.12)', 4); glow(g, 300, 300, 900, '#ffd89a', .35); };
const board = (status, sub, red) => (g) => { g.fillStyle = '#0b0f1e'; g.fillRect(0, 0, W, H); glow(g, 540, 800, 800, '#3a4f8a', .5);
  g.save(); g.translate(540, 900); g.rotate(-.03); rect(g, -470, -420, 940, 840, '#121418', '#5a5e68', 14, 20); text(g, 'DEPARTURES', 0, -330, 58, '#f2c94c', { w: 900 });
  [['CDO', '8:00 PM', 'DEPARTED'], ['ILIGAN', '9:30 PM', 'DEPARTED'], ['BUKIDNON', '11:00 PM', status]].forEach(([d, t, st], i) => { const y = -200 + i * 150, last = i === 2;
    rect(g, -430, y - 60, 860, 120, last ? '#2a1a10' : '#1a1c22', null, 0, 10); text(g, d, -250, y, 50, last ? '#ffe6a0' : '#9aa4c0', { w: 800 }); text(g, t, 60, y, 44, '#9aa4c0', { w: 700 }); text(g, st, 300, y, 40, last && red ? '#ff5a4a' : last ? '#6fe08a' : '#6a7080', { w: 900 }); });
  text(g, sub, 0, 330, 56, red ? '#ff7a6a' : '#ffe6a0', { w: 900 }); g.restore(); text(g, 'DISYEMBRE 24 · 11:00 PM', 540, 1560, 52, '#f6f3ea', { w: 800 }); };
const envelope = (g) => { wood(g); g.save(); g.translate(540, 960); g.rotate(-.05); g.shadowColor = 'rgba(0,0,0,.4)'; g.shadowBlur = 30; rect(g, -400, -260, 800, 520, '#e8d8b0', '#a88a5a', 6, 10); g.shadowBlur = 0;
  poly(g, [[-400, -260], [0, 40], [400, -260]], '#d8c498', '#a88a5a', 5); text(g, 'PAUWI 🏠', 0, 140, 110, '#8a2a1a', { w: 900, font: 'cursive' });
  for (let i = 0; i < 4; i++) { rect(g, -300 + i * 40, -360 - i * 10, 440, 180, '#9fc89a', '#4a7a4a', 4, 6); text(g, '500', -80 + i * 40, -270 - i * 10, 60, '#2a5a2a', { w: 900 }); } g.restore();
  text(g, '11 buwan ng ipon', 540, 1500, 56, '#fff3d6', { w: 800 }); };
const phone = (g, draw, label, sub) => { g.fillStyle = '#10141f'; g.fillRect(0, 0, W, H); glow(g, 540, 900, 800, '#ffcf7a', .3); g.save(); g.translate(540, 960); g.rotate(-.03);
  rect(g, -320, -660, 640, 1320, '#151518', INK, 8, 70); g.save(); g.beginPath(); g.roundRect(-290, -620, 580, 1240, 50); g.clip(); draw(g); g.restore();
  rect(g, -290, -620, 580, 120, 'rgba(0,0,0,.45)', null, 0, 0); text(g, label, 0, -560, 44, '#fff', { w: 800 }); text(g, sub, 0, -515, 30, '#cfd6e6', { w: 600 }); g.restore(); };
const kidRoom = (who, ex, pose) => (g) => { g.fillStyle = lingrad(g, 0, -620, 0, 620, [[0, '#f6d9a8'], [1, '#e8b878']]); g.fillRect(-290, -620, 580, 1240); rect(g, -200, -420, 260, 200, '#fbf3e0', INK, 4, 4);
  poly(g, Array.from({ length: 10 }, (_, i) => { const a = -Math.PI / 2 + i * Math.PI / 5, r = i % 2 ? 30 : 70; return [130 + Math.cos(a) * r, -380 + Math.sin(a) * r]; }), '#e8574a', INK, 4);
  drawChar(g, { who, x: 0, y: 760, s: 1150, ex, pose, shadow: false }); };
const callMika = (g) => phone(g, kidRoom('mikaHome', 'happy', 'waveBoth'), 'Mika 💕', 'Video call · 7:42 PM');
const callMikaCry = (g) => phone(g, kidRoom('mikaHome', 'sob', 'handsMouth'), 'Mika 💕', 'Video call · 11:24 PM');
const coins = (g) => { wood(g); g.save(); g.translate(540, 1000); ell(g, 0, 120, 420, 200, '#c98a5c', INK, 7); for (const dx of [-330, -200, -70, 60]) ell(g, dx, -40, 60, 150, '#c98a5c', INK, 6);
  const r = rng(4); for (let i = 0; i < 14; i++) circ(g, -220 + r() * 440, 40 + r() * 160, 34 + r() * 10, ['#c9c2b2', '#f2d36b', '#d8a860'][i % 3], INK, 4);
  rect(g, -200, 160, 400, 120, '#9fc89a', '#4a7a4a', 4, 6); text(g, '20', 0, 222, 60, '#2a5a2a', { w: 900 }); g.restore(); text(g, '"Kulang ba, iha?"', 540, 500, 70, '#fff3d6', { w: 800, font: 'cursive' }); };
const bibingka = (g) => { wood(g); g.save(); g.translate(540, 1000); g.rotate(.04); g.shadowColor = 'rgba(0,0,0,.4)'; g.shadowBlur = 30; rect(g, -380, -260, 760, 520, '#f3e6c8', '#a88a5a', 6, 12); g.shadowBlur = 0;
  ell(g, 0, -40, 280, 150, '#5f8a3a', INK, 6); ell(g, 0, -50, 230, 120, '#e8b860', INK, 5); for (let i = 0; i < 6; i++) circ(g, -120 + i * 48, -60 + (i % 2) * 30, 14, '#b8702a');
  line(g, -380, 60, 380, 60, '#c0392b', 12); line(g, 0, -260, 0, 260, '#c0392b', 12); rect(g, -260, 120, 520, 110, '#fffbe8', INK, 4, 6); text(g, 'Para kay Baby Ella ❤', 0, 178, 46, '#2a3a7a', { w: 700, font: 'cursive' }); g.restore(); };
const ticketHands = (g) => { wood(g); g.save(); g.translate(540, 980); g.rotate(-.06); rect(g, -360, -170, 720, 340, '#fff6d8', '#c0392b', 8, 14); text(g, 'BUKIDNON EXPRESS', 0, -100, 50, '#c0392b', { w: 900 });
  text(g, 'SEAT 44 · 11:00 PM', 0, -10, 58, '#2a2a2a', { w: 900 }); text(g, 'HULING BIYAHE', 0, 80, 44, '#5a5a5a', { w: 800 }); g.restore(); };

// ---------- cast + looks ----------
const BEN = 'benC', BH2 = 'benCHome', LO = 'lolaP', KO = 'kond', DR = 'driver2', KA = 'kanor', MI = 'mikaHome', JJ = 'kidBoy', WF = 'benWife', EM = 'ellaMom';
const N0 = { tint: '#8f98d0' }, DK = { tint: '#7880b8' };
const T = { set: 'terminal', o: {} }, TD = { set: 'terminal', o: { day: true } };
const BOOTH = booth(-900, 380);

export const SHOTS = {
  // ================= SEQ 1 · HOOK =================
  '1a': { ...T, cam: { x: 0, y: -1000, z: .56, fit: false }, chars: [{ who: BEN, x: -560, y: 380, s: 600, ex: 'worried', legs: 'run', pose: 'hold', hold: 'bag', look: 1 }, { who: LO, x: 420, y: 380, s: 540, ex: 'worried', legs: 'walk', pose: 'hold', hold: 'box', look: -1 }] },
  '1b': { ...T, cam: { x: 1500, y: -640, z: 1.25, r: -.05 }, chars: [{ who: KO, x: 1400, y: 300, s: 760, ex: 'shout', pose: 'waveBoth', look: -1 }] },
  '1c': { ...T, overlay: board('1 SEAT LEFT', 'ISA NA LANG ANG UPUAN!', false) },
  '1d': { ...T, cam: { x: -760, y: -660, z: .95 }, props: [BOOTH], chars: [{ who: BEN, x: -1050, y: 400, s: 720, ex: 'shock', pose: 'reach', look: 1 }, { who: LO, x: -620, y: 400, s: 640, ex: 'shock', pose: 'reach', hold: 'box', look: -1 }] },
  '1e': { ...T, cam: { x: -1050, y: -60, z: 1.9, fit: false }, props: [BOOTH], chars: [{ who: BEN, x: -1050, y: 400, s: 720, ex: 'worried', pose: 'hold', hold: 'sobre', look: 1 }] },
  // ================= SEQ 2 · SI BEN =================
  '2a': { set: 'paupahan', o: {}, cam: { x: 0, y: -620, z: .85 }, chars: [{ who: BEN, x: 0, y: 340, s: 700, ex: 'tired', pose: 'hold', hold: 'box', fx: ['sweat'], look: 0 }] },
  '2b': { set: 'kwarto', o: {}, cam: { x: 0, y: -560, z: 1.0 }, chars: [{ who: BEN, x: 0, y: 260, s: 700, ex: 'sad', legs: 'sit', pose: 'hold', hold: 'photo', look: 0 }] },
  '2c': { set: 'kwarto', o: {}, overlay: envelope },
  '2d': { set: 'kwarto', o: {}, overlay: callMika },
  '2e': { set: 'kwarto', o: {}, warm: true, cam: { x: 0, y: -560, z: 1.05 }, chars: [{ who: BEN, x: 0, y: 260, s: 700, ex: 'happy', legs: 'sit', pose: 'phoneFace', look: 0 }] },
  '2f': { set: 'store', o: {}, cam: { x: 0, y: -640, z: .9 }, chars: [{ who: BEN, x: -120, y: 330, s: 700, ex: 'happy', pose: 'hold', hold: 'truck', look: 1 }] },
  '2g': { set: 'office', o: {}, ...N0, cam: { x: 0, y: -600, z: .95 }, chars: [{ who: BEN, x: -250, y: 260, s: 720, ex: 'worried', fx: ['sweat'], look: 1 }, { who: 'kolektor', x: 260, y: 260, s: 740, ex: 'neutral', pose: 'give', hold: 'sobre', look: -1 }] },
  '2h': { set: 'street', o: { trike: true }, cam: { x: -200, y: -680, z: 1.05 }, chars: [{ who: BEN, x: -200, y: 340, s: 700, ex: 'worried', legs: 'run', pose: 'hold', hold: 'bag', fx: ['sweat'], look: 1 }] },
  // ================= SEQ 3 · ANG LOLA =================
  '3a': { ...T, cam: { x: -300, y: -800, z: .7 }, chars: [{ who: BEN, x: -300, y: 400, s: 640, ex: 'tired', legs: 'run', pose: 'hold', hold: 'bag', fx: ['sweat'], look: 1 }] },
  '3b': { ...T, cam: { x: -820, y: -660, z: 1.0 }, props: [BOOTH], chars: [{ who: BEN, x: -1080, y: 400, s: 720, ex: 'stunned', pose: 'hold', hold: 'bag', look: 1 }, { who: LO, x: -620, y: 400, s: 640, ex: 'worried', pose: 'hold', hold: 'box', look: -1 }] },
  '3c': { ...T, overlay: coins },
  '3d': { ...T, cam: { x: -620, y: -560, z: 1.35 }, props: [BOOTH], chars: [{ who: LO, x: -620, y: 400, s: 640, ex: 'worried', pose: 'hold', hold: 'box', look: -1 }] },
  '3e': { ...T, overlay: bibingka },
  '3f': { ...T, cam: { x: -620, y: -540, z: 1.5 }, props: [BOOTH], chars: [{ who: LO, x: -620, y: 400, s: 640, ex: 'cry', pose: 'hold', hold: 'box', look: -1 }] },
  '3g': { ...T, overlay: ticketHands },
  '3h': { ...T, cam: { x: -1080, y: -560, z: 1.45 }, props: [BOOTH], chars: [{ who: BEN, x: -1080, y: 400, s: 720, ex: 'sad', pose: 'hold', hold: 'bag', look: 1 }] },
  '3i': { ...T, cam: { x: -840, y: -660, z: 1.05 }, props: [BOOTH], fore: BH(-1080, 980, 2.2), chars: [{ who: LO, x: -620, y: 400, s: 640, ex: 'tired', pose: 'hold', hold: 'box', look: -1 }] },
  // ================= SEQ 4 · ANG DESISYON =================
  '4a': { ...T, warm: true, cam: { x: -840, y: -640, z: 1.05 }, props: [BOOTH], chars: [{ who: BEN, x: -1060, y: 400, s: 720, ex: 'soft', pose: 'give', hold: 'sobre', look: 1 }, { who: LO, x: -620, y: 400, s: 640, ex: 'stunned', look: -1 }] },
  '4b': { ...T, cam: { x: -620, y: -560, z: 1.45 }, props: [BOOTH], chars: [{ who: LO, x: -620, y: 400, s: 640, ex: 'worried', pose: 'hold', hold: 'sobre', look: -1 }] },
  '4c': { ...T, warm: true, cam: { x: -1060, y: -560, z: 1.45 }, props: [BOOTH], chars: [{ who: BEN, x: -1060, y: 400, s: 720, ex: 'smile', look: 1 }] },
  '4d': { ...T, overlay: board('DEPARTED', 'WALA NANG SUSUNOD NA BIYAHE', true) },
  '4e': { set: 'busExt', o: {}, cam: { x: 0, y: -700, z: .55 } },
  '4f': { ...T, ...N0, cam: { x: 0, y: -900, z: .55, fit: false }, props: [bench(-260, 260, 400)], chars: [{ who: BEN, x: 0, y: 400, s: 640, ex: 'sad', legs: 'sit', look: 0 }] },
  '4g': { ...T, ...N0, cam: { x: 0, y: -640, z: 1.0 }, props: [bench(-260, 260, 400), giftBag(180, 400)], chars: [{ who: BEN, x: -60, y: 400, s: 680, ex: 'sad', legs: 'sit', pose: 'phoneEar', look: 0 }] },
  '4h': { ...T, ...N0, cam: { x: -60, y: -560, z: 1.35 }, props: [bench(-260, 260, 400), giftBag(180, 400)], chars: [{ who: BEN, x: -60, y: 400, s: 680, ex: 'cry', legs: 'sit', pose: 'phoneEar', look: 0 }] },
  '4i': { ...T, overlay: callMikaCry },
  '4j': { ...T, ...N0, cam: { x: -40, y: -80, z: 1.75, fit: false }, props: [bench(-260, 260, 400), giftBag(180, 400)], chars: [{ who: BEN, x: -60, y: 400, s: 680, ex: 'sob', legs: 'sit', pose: 'handsMouth', armsFront: true, look: 0 }] },
  // ================= SEQ 5 · NOCHE BUENA SA TERMINAL =================
  '5a': { ...T, ...N0, cam: { x: 0, y: -1150, z: .48, fit: false }, props: [bench(-260, 260, 400)], extra: fireworks([[-900, -1900, 260, '#ff6a6a'], [700, -2100, 220, '#7ad0ff'], [200, -1700, 180, '#ffd27a']]), chars: [{ who: BEN, x: 0, y: 400, s: 640, ex: 'sad', legs: 'sit', look: 0 }] },
  '5b': { ...T, ...N0, cam: { x: 0, y: -620, z: 1.05 }, props: [bench(-260, 260, 400), giftBag(200, 400), cupOn(-200, 232)], chars: [{ who: BEN, x: 0, y: 400, s: 680, ex: 'tired', legs: 'sit', pose: 'hold', hold: 'pandesal', look: 0 }] },
  '5c': { ...T, warm: true, cam: { x: 120, y: -640, z: .95 }, props: [bench(-260, 560, 400)], chars: [{ who: BEN, x: -80, y: 400, s: 680, ex: 'sad', legs: 'sit', pose: 'hold', hold: 'pandesal', look: 1 }, { who: KA, x: 330, y: 400, s: 680, ex: 'smile', legs: 'sit', pose: 'hold', hold: 'cup', look: -1 }] },
  '5d': { ...T, warm: true, cam: { x: 330, y: -560, z: 1.4 }, props: [bench(-260, 560, 400)], chars: [{ who: KA, x: 330, y: 400, s: 680, ex: 'happy', legs: 'sit', pose: 'give', hold: 'cup', look: -1 }] },
  '5e': { ...T, ...N0, cam: { x: -80, y: -560, z: 1.4 }, props: [bench(-260, 560, 400)], chars: [{ who: BEN, x: -80, y: 400, s: 680, ex: 'sad', legs: 'sit', pose: 'hold', hold: 'truck', look: 0 }] },
  // ================= SEQ 6 · BUMALIK ANG BUS =================
  '6a': { ...T, ...N0, cam: { x: 0, y: -700, z: .8 }, props: [bench(-260, 560, 400)], extra: headlights(1500, -300), chars: [{ who: BEN, x: -80, y: 400, s: 680, ex: 'stunned', look: 1 }] },
  '6b': { set: 'busExt', o: {}, cam: { x: 0, y: -650, z: .6 } },
  '6c': { ...T, cam: { x: 1450, y: -620, z: 1.3, r: .05 }, chars: [{ who: DR, x: 1450, y: 300, s: 760, ex: 'shout', pose: 'waveBoth', look: -1 }] },
  '6d': { ...T, warm: true, cam: { x: -80, y: -540, z: 1.5 }, chars: [{ who: BEN, x: -80, y: 400, s: 680, ex: 'laughcry', pose: 'handsMouth', armsFront: true, look: 1 }] },
  '6e': { set: 'busIn', o: { arm: true }, ...N0, warm: true, cam: { x: 0, y: -620, z: 1.05 }, chars: [{ who: BEN, x: -230, y: 150, s: 800, ex: 'stunned', legs: 'sit', look: 1 }, { who: KO, x: 300, y: 260, s: 860, ex: 'happy', pose: 'give', look: -1 }] },
  '6f': { set: 'busIn', o: { arm: true }, ...N0, warm: true, cam: { x: 300, y: -620, z: 1.15 }, chars: [{ who: KO, x: 300, y: 260, s: 860, ex: 'smile', pose: 'pat', look: -1 }] },
  '6g': { set: 'busIn', o: { arm: true, seatNo: '12A · 12B' }, ...N0, warm: true, cam: { x: 230, y: -560, z: 1.15 }, chars: [{ who: LO, x: 230, y: 150, s: 760, ex: 'happy', legs: 'sit', pose: 'hold', hold: 'box', look: -1 }] },
  '6h': { set: 'busIn', o: { arm: true, seatNo: '12A · 12B' }, ...N0, warm: true, cam: { x: 230, y: -540, z: 1.25 }, chars: [{ who: LO, x: 230, y: 150, s: 760, ex: 'laughcry', legs: 'sit', pose: 'hold', hold: 'box', look: -1 }] },
  '6i': { set: 'busIn', o: { arm: true }, ...N0, warm: true, cam: { x: 0, y: -640, z: .95 }, chars: [{ who: BEN, x: -230, y: 150, s: 800, ex: 'laughcry', legs: 'sit', pose: 'waveBoth', look: 1 }, { who: LO, x: 230, y: 150, s: 760, ex: 'happy', legs: 'sit', pose: 'waveBoth', look: -1 }] },
  // ================= SEQ 7 · PAG-UWI =================
  '7a': { set: 'busExt', o: {}, cam: { x: 0, y: -750, z: .5 } },
  '7b': { ...T, ...N0, warm: true, cam: { x: 300, y: -700, z: .9 }, chars: [{ who: LO, x: 80, y: 400, s: 640, ex: 'laughcry', legs: 'walk', pose: 'reach', look: 1 }, { who: EM, x: 520, y: 400, s: 700, ex: 'happy', pose: 'hold', hold: 'baby', look: -1 }] },
  '7c': { ...T, ...N0, warm: true, cam: { x: 300, y: -580, z: 1.4 }, chars: [{ who: LO, x: 160, y: 400, s: 640, ex: 'laughcry', pose: 'reach', look: 1 }, { who: EM, x: 470, y: 400, s: 700, ex: 'laughcry', pose: 'hold', hold: 'baby', look: -1 }] },
  '7d': { ...T, ...N0, warm: true, cam: { x: 300, y: -600, z: 1.2 }, chars: [{ who: LO, x: 160, y: 400, s: 640, ex: 'happy', pose: 'wave', look: -1 }, { who: EM, x: 470, y: 400, s: 700, ex: 'smile', pose: 'hold', hold: 'baby', look: -1 }] },
  '7e': { set: 'street', o: { trike: true }, cam: { x: 0, y: -680, z: 1.05 }, chars: [{ who: BEN, x: -260, y: 340, s: 700, ex: 'happy', legs: 'walk', pose: 'hold', hold: 'bag', look: 1 }] },
  '7f': { set: 'bakuran', o: {}, tint: '#c4c6e6', warm: true, cam: { x: -40, y: -720, z: 1.05 }, extra: parol(380, -1150, .8), chars: [{ who: MI, x: 260, y: 340, s: 520, ex: 'stunned', look: -1 }, { who: BEN, x: -330, y: 340, s: 700, ex: 'laughcry', pose: 'hold', hold: 'bag', look: 1 }] },
  '7g': { set: 'bakuran', o: {}, tint: '#c4c6e6', warm: true, cam: { x: 150, y: -600, z: 1.05 }, extra: parol(380, -1150, .8), chars: [{ who: MI, x: 150, y: 340, s: 520, ex: 'happy', legs: 'run', pose: 'waveBoth', look: -1 }] },
  '7h': { set: 'bakuran', o: {}, tint: '#c4c6e6', warm: true, cam: { x: 220, y: -650, z: .95 }, extra: parol(380, -1150, .8), chars: [{ who: BEN, x: -80, y: 340, s: 700, ex: 'laughcry', pose: 'hug', look: 1 }, { who: MI, x: 150, y: 340, s: 520, ex: 'laughcry', pose: 'hug', look: -1 }, { who: JJ, x: 380, y: 340, s: 460, ex: 'happy', pose: 'hold', hold: 'truck', look: -1 }, { who: WF, x: 560, y: 340, s: 660, ex: 'laughcry', pose: 'handsMouth', look: -1 }] },
  '7i': { set: 'kusinaJ', o: { night: true }, warm: true, cam: { x: 0, y: -600, z: .95 }, chars: [{ who: BH2, x: -380, y: 220, s: 720, ex: 'happy', look: 1 }, { who: MI, x: -100, y: 230, s: 500, ex: 'happy', pose: 'hold', hold: 'cake', look: 1 }, { who: JJ, x: 150, y: 230, s: 460, ex: 'happy', pose: 'hold', hold: 'truck', look: -1 }, { who: WF, x: 400, y: 220, s: 680, ex: 'smile', pose: 'hold', hold: 'ladle', look: -1 }] },
  // ================= SEQ 8 · ANG ARAL =================
  '8a': { set: 'busExt', o: {}, cam: { x: -200, y: -900, z: .45 } },
  '8b': { ...TD, cam: { x: 0, y: -900, z: .6 }, props: [bench(-260, 260, 400)] },
  '8c': { set: 'busIn', o: { arm: true }, ...N0, warm: true, cam: { x: 0, y: -640, z: .95 }, chars: [{ who: BEN, x: -230, y: 150, s: 800, ex: 'soft', legs: 'sit', look: 1 }, { who: LO, x: 230, y: 150, s: 760, ex: 'happy', legs: 'sit', pose: 'hold', hold: 'box', look: -1 }] },
  '8d': { ...TD, warm: true, cam: { x: 0, y: -700, z: .85 }, chars: [{ who: BEN, x: -220, y: 400, s: 700, ex: 'smile', pose: 'give', hold: 'bag', look: 1 }, { who: 'loloShirt', x: 220, y: 400, s: 620, ex: 'happy', look: -1 }] },
  '8e': { set: 'busExt', o: { dawn: true }, cam: { x: 0, y: -800, z: .42 } },
};
// wide full-body framing: put the lowest feet ~1740 px down the frame unless a shot opts out (fit: false, hook and heaviest-line close-ups)
for (const sh of Object.values(SHOTS)) if (sh.chars && sh.cam && sh.cam.z && sh.cam.fit !== false) { const feet = Math.max(...sh.chars.map(c => c.y)); sh.cam.y = feet - 780 / sh.cam.z; }
export const ORDER = Object.keys(SHOTS).filter(k => !k.startsWith('x'));

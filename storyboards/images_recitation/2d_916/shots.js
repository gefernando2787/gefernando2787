// Shot list for "Ang Recitation" (≈5:00, 16:9 · 1920×1080). Each shot: set + options (o), camera {x, y, z},
// characters (x, y = feet, s = height px), props / extras / screen-space overlays.
import { INK, SCREENS, CAST, drawChar, circ, ell, rect, line, curve, text, glow, lingrad, poly, rng } from './gfx.js';
import { backHead, monobloc } from './sets.js';

// ---------- helpers ----------
const all = (...fs) => (g, cam) => { for (const f of fs) if (f) f(g, cam); };
const BH = (x, y, s, col = '#1e1a1a') => (g) => backHead(g, x, y, s, col);
const ghost = (c) => (g) => { g.save(); g.filter = 'sepia(1) brightness(1.2)'; drawChar(g, { ...c, shadow: false, alpha: c.alpha ?? .3 }); g.restore(); };
const bed = (x, y, w = 1300) => (g) => { rect(g, x - w / 2, y - 330, w, 70, '#d8dde4', INK, 6, 8); rect(g, x - w / 2 - 40, y - 620, 70, 620, '#9aa4b0', INK, 6, 8); rect(g, x + w / 2 - 30, y - 420, 70, 420, '#9aa4b0', INK, 6, 8);
  rect(g, x - w / 2 + 20, y - 420, w - 40, 100, '#f4f4f0', INK, 5, 20); ell(g, x - w / 2 + 170, y - 440, 140, 55, '#fbfbf7', INK, 5); for (const lx of [-w / 2 + 40, w / 2 - 40]) line(g, x + lx, y - 260, x + lx, y, INK, 10); };
const blanket = (x, y, w = 900, col = '#e8eef4') => (g) => { g.save(); g.beginPath(); g.moveTo(x - w / 2, y - 330); g.quadraticCurveTo(x - w / 2 + 40, y - 560, x, y - 520); g.quadraticCurveTo(x + w / 2 - 40, y - 500, x + w / 2, y - 330); g.closePath(); g.fillStyle = col; g.fill(); g.strokeStyle = INK; g.lineWidth = 6; g.stroke(); g.restore(); };
const sleeper = (who, x, y, s, ex = 'closed') => (g) => drawChar(g, { who, x, y, s, ex, rot: -Math.PI / 2, shadow: false, pose: 'none' });
const ivPole = (x, y) => (g) => { line(g, x, y, x, y - 1300, '#9aa4b0', 10); line(g, x - 80, y - 1300, x + 80, y - 1300, '#9aa4b0', 8); rect(g, x + 20, y - 1290, 90, 160, 'rgba(220,240,255,.8)', INK, 4, 14); curve(g, [[x + 65, y - 1130], [x + 120, y - 900], [x - 300, y - 560]], '#cfe6ff', 4); };
const table = (x, y, w = 800, cloth = '#f6d8a0') => ({ y: y - 1, d: (g) => { rect(g, x - w / 2, y - 330, w, 40, cloth, INK, 5, 6); for (let i = 0; i < w; i += 60) circ(g, x - w / 2 + 30 + i, y - 300, 10, '#e07a5f'); for (const dx of [-w / 2 + 40, w / 2 - 40]) line(g, x + dx, y - 290, x + dx, y, INK, 12); } });
const bowlOn = (x, y, steam = true, dz = 400) => ({ y: dz, d: (g) => { ell(g, x, y - 20, 90, 24, '#e8c070', INK, 4); poly(g, [[x - 90, y - 20], [x + 90, y - 20], [x + 56, y + 36], [x - 56, y + 36]], '#f6f3ea', INK, 5); if (steam) for (let i = 0; i < 3; i++) curve(g, [[x - 26 + i * 26, y - 44], [x - 36 + i * 26, y - 84], [x - 22 + i * 26, y - 114]], 'rgba(255,255,255,.75)', 5); } });
const rain = { rain: true };
const notes = () => {};

// ----- cast -----
Object.assign(CAST, {
  benKidR: { kid: true, skin: '#d9a077', body: '#f4f4f0', collar: 'round', hair: 'short', hairCol: '#1e1a1a', tuft: true },
  junKid: { kid: true, skin: '#e0a676', body: '#f4f4f0', collar: 'round', hair: 'spiky', hairCol: '#1e1a1a' },
  uniB1: { kid: true, skin: '#c98f63', body: '#f4f4f0', collar: 'round', hair: 'short', hairCol: '#1e1a1a' },
  uniB2: { kid: true, skin: '#e8b48c', body: '#f4f4f0', collar: 'round', hair: 'short', hairCol: '#2a1e18', tuft: true },
  uniG1: { kid: true, skin: '#e0a676', body: '#f4f4f0', collar: 'round', hair: 'pony', hairCol: '#1e1a1a', tie: '#2f6fd6' },
  uniG2: { kid: true, skin: '#c98f63', body: '#f4f4f0', collar: 'round', hair: 'bob', hairCol: '#1e1a1a' },
  maamL: { skin: '#e0a676', body: '#c0605a', bottom: '#3a3a48', collar: 'v', hair: 'bun', hairCol: '#2a1e18', lashes: true, earrings: true },
  maamLOld: { skin: '#d9a077', body: '#9a6a8a', bottom: '#5a4a5a', pattern: 'floral', hair: 'perm', hairCol: '#c8c4bc', glasses: '#9a7b3c', earrings: true, lashes: true },
  mamaB: { skin: '#c98f63', body: '#6aa0c8', bottom: '#4a5a6a', collar: 'round', hair: 'bun', hairCol: '#2a1e18', lashes: true },
  benTeenR: { skin: '#d9a077', body: '#f4f4f0', bottom: '#2c2c36', collar: 'v', hair: 'short', hairCol: '#1e1a1a', tuft: true },
  benCasR: { skin: '#d9a077', body: '#4a7fc0', bottom: '#2c2c36', collar: 'v', hair: 'short', hairCol: '#1e1a1a', tuft: true },
  benR: { skin: '#d9a077', body: '#2a3a5a', bottom: '#2a3a5a', collar: 'blazer', inner: '#f4f4f0', hair: 'short', hairCol: '#1e1a1a', tuft: true },
});
const BK = 'benKidR', J = 'junKid', M = 'maamL', MO = 'maamLOld', MA = 'mamaB', BT = 'benTeenR', BC = 'benCasR', BR = 'benR';
const F = { sepia: true };

// ----- screen-space inserts, drawn on a 1920×1080 canvas (main.js fits them into 9:16) -----
const W = 1920, H = 1080;
const desk = (g) => { g.fillStyle = lingrad(g, 0, 0, 0, H, [[0, '#a8784a'], [1, '#6b4426']]); g.fillRect(0, 0, W, H); for (let y = 30; y < H; y += 80) line(g, 0, y, W, y + 14, 'rgba(0,0,0,.12)', 4); glow(g, 600, 260, 900, '#ffe0a8', .35); };
const notebookIns = (n) => (g) => { desk(g); g.save(); g.translate(W / 2, H / 2); g.rotate(-.03); g.shadowColor = 'rgba(0,0,0,.4)'; g.shadowBlur = 30; rect(g, -720, -430, 1440, 860, '#fbf8ee', '#2f6fd6', 10, 10); g.shadowBlur = 0;
  line(g, 0, -430, 0, 430, 'rgba(0,0,0,.25)', 6); for (let i = 0; i < 13; i++) { line(g, -680, -340 + i * 60, -40, -340 + i * 60, 'rgba(90,110,170,.25)', 3); line(g, 40, -340 + i * 60, 680, -340 + i * 60, 'rgba(90,110,170,.25)', 3); }
  text(g, 'Mga salitang kaya ko na', -360, -380, 46, '#c0392b', { w: 800, font: 'cursive' });
  const W1 = ['Maynila ✓', 'Magandang umaga ✓', 'Ma\'am ✓', 'Bayan ✓', 'Kabisera ✓', 'Kaibigan ✓', 'Pag-asa ✓', 'Salamat po ✓', 'Ben ✓', 'Kabataan ✓', 'Pilipinas ✓', 'Mahal ko kayo ✓'];
  W1.slice(0, n).forEach((w, i) => text(g, w, i < 6 ? -360 : 360, -290 + (i % 6) * 120, 50, '#2a3a7a', { w: 700, font: 'cursive' }));
  g.restore(); pencilFlat(g, 1560, 880, -.6); };
const pencilFlat = (g, x, y, r) => { g.save(); g.translate(x, y); g.rotate(r); g.shadowColor = 'rgba(0,0,0,.35)'; g.shadowBlur = 16; rect(g, -260, -22, 460, 44, '#f2c94c', INK, 4); g.shadowBlur = 0; poly(g, [[200, -22], [200, 22], [280, 0]], '#e8c9a0', INK, 4); circ(g, 276, 0, 7, INK); rect(g, -300, -22, 44, 44, '#e86a8a', INK, 4, 6); rect(g, -262, -22, 16, 44, '#c9c2b2', INK, 3); g.restore(); };
const pencilNote = (g) => { desk(g); pencilFlat(g, W / 2, 760, -.08); g.save(); g.translate(W / 2, 430); g.rotate(-.04); g.shadowColor = 'rgba(0,0,0,.35)'; g.shadowBlur = 24; rect(g, -520, -260, 1040, 520, '#fff3a8', null, 0, 6); g.shadowBlur = 0; rect(g, -110, -285, 220, 56, 'rgba(255,255,255,.6)');
  ['Ben,', 'Sa susunod mong entablado,', 'nandoon pa rin ako.', 'Hihintayin kita. 🙂', '— Ma\'am Lorna'].forEach((t, i) => text(g, t, 0, -170 + i * 90, i === 4 ? 46 : 58, '#2a3a7a', { w: 700, font: 'cursive' })); g.restore(); };
const tapIns = (g) => { desk(g); glow(g, W / 2, H / 2, 900, '#fff1c8', .4); g.save(); g.translate(W / 2 + 160, 620); g.rotate(-.35); rect(g, -18, -340, 36, 380, '#f2c94c', INK, 5); poly(g, [[-18, -340], [18, -340], [0, -400]], '#e8c9a0', INK, 4); rect(g, -18, 40, 36, 40, '#e86a8a', INK, 4); g.restore();
  for (const [x, y, s] of [[560, 380, 1], [820, 300, .8], [1360, 330, .9]]) text(g, 'TAK!', x, y, 110 * s, '#fff6d8', { w: 900, stroke: INK, slw: 12 }); ell(g, W / 2, 860, 160, 30, 'rgba(0,0,0,.25)'); };
const contestBoard = (g) => { g.fillStyle = '#2f5a46'; g.fillRect(0, 0, W, H); rect(g, 40, 40, W - 80, H - 80, null, '#8a6a40', 30); ['DECLAMATION CONTEST', 'Grade 5 · Pebrero 2006', '', '1. Ana R. — Section Rizal', '2. Kiko M. — Section Mabini', '3. Ben S. — Section Bonifacio  ✍', '4. Mika L. — Section Luna'].forEach((t, i) => text(g, t, W / 2, 200 + i * 110, i === 0 ? 96 : i === 1 ? 56 : 64, i === 5 ? '#f2c94c' : '#f2f2e6', { w: i < 2 ? 900 : 700 })); };
const rejectIns = (g) => { desk(g); for (let i = 0; i < 5; i++) { g.save(); g.translate(560 + i * 200, 540 + (i % 2) * 30); g.rotate(-.2 + i * .1); g.shadowColor = 'rgba(0,0,0,.35)'; g.shadowBlur = 20; rect(g, -260, -340, 520, 680, '#fbfbf7', '#c9c2b2', 4, 6); g.shadowBlur = 0;
  text(g, 'INTERVIEW RESULT', 0, -260, 36, '#333', { w: 900 }); for (let k = 0; k < 6; k++) line(g, -200, -170 + k * 50, 200, -170 + k * 50, 'rgba(0,0,0,.2)', 4); g.save(); g.rotate(-.2); rect(g, -200, 150, 400, 110, null, '#c0392b', 10, 10); text(g, 'NOT HIRED', 0, 205, 64, '#c0392b', { w: 900 }); g.restore(); g.restore(); } };
const ticketIns = (g) => { desk(g); g.save(); g.translate(W / 2, H / 2); g.rotate(-.05); g.shadowColor = 'rgba(0,0,0,.4)'; g.shadowBlur = 30; rect(g, -640, -260, 1280, 520, '#1d3f8a', null, 0, 26); g.shadowBlur = 0; rect(g, 300, -260, 340, 520, '#f2c94c', null, 0, 26);
  for (let y = -240; y < 260; y += 40) circ(g, 300, y, 8, '#6b4426'); text(g, 'YOUTH LEADERSHIP SUMMIT 2026', -170, -150, 52, '#fff6d8', { w: 900 }); text(g, 'Ang Boses na Hindi Sumuko', -170, -50, 60, '#f2c94c', { w: 800, font: 'cursive' }); text(g, 'Speaker: Ben Santos', -170, 50, 44, '#fff6d8', { w: 700 });
  text(g, 'VIP · ROW A · SEAT 1', -170, 150, 48, '#fff', { w: 900 }); text(g, 'Para kay', 470, -80, 40, '#1d3f8a', { w: 700 }); text(g, 'Ma\'am Lorna', 470, 0, 52, '#1d3f8a', { w: 900, font: 'cursive' }); text(g, '❤', 470, 90, 70, '#c0392b'); g.restore(); };
const endCard = (g) => { g.fillStyle = lingrad(g, 0, 0, 0, H, [[0, '#1a2a4a'], [1, '#3a1f3a']]); g.fillRect(0, 0, W, H); glow(g, W / 2, H / 2, 900, '#ffd89a', .35); pencilFlat(g, W / 2, 780, -.05);
  text(g, 'Sino ang Ma\'am o Sir na', W / 2, 330, 84, '#fff6d8', { w: 900 }); text(g, 'hindi mo makakalimutan?', W / 2, 450, 84, '#f2c94c', { w: 900 }); text(g, 'I-tag mo siya. 💛', W / 2, 600, 64, '#fff', { w: 800 }); };
const BHk = (x, y, s) => (g) => backHead(g, x * .62, y * 1.75, s);
const laughLines = (xs, y) => (g) => xs.forEach(([x, yy], i) => text(g, ['HAHAHA', 'HAHA', 'HA!'][i % 3], x, yy ?? y, 60, '#fff', { w: 900, stroke: INK, slw: 10, rot: (i % 2 ? .12 : -.1) }));

// classroom helpers: kids at the desks (front row y 260, back row y 0)
const kids = (ex = 'happy', pose = 'handMouth') => [
  { who: 'uniB1', x: -1480, y: 260, s: 620, legs: 'sit', ex, pose, look: 1 }, { who: 'uniG1', x: -830, y: 260, s: 620, legs: 'sit', ex, pose: 'handsMouth', look: 1 },
  { who: J, x: -180, y: 260, s: 620, legs: 'sit', ex, pose: 'point', look: 1 }, { who: 'uniG2', x: 470, y: 260, s: 620, legs: 'sit', ex, pose, look: -1 }, { who: 'uniB2', x: 1120, y: 260, s: 620, legs: 'sit', ex, pose: 'handsMouth', look: -1 },
  { who: 'uniG2', x: -1600, y: 0, s: 580, legs: 'sit', ex, pose, look: 1 }, { who: 'uniB2', x: -950, y: 0, s: 580, legs: 'sit', ex, pose, look: 1 }, { who: 'uniG1', x: -300, y: 0, s: 580, legs: 'sit', ex, pose: 'handsMouth', look: 1 }];
const CLASS = { set: 'classroom', o: { board: 'ARALING PANLIPUNAN', board2: 'Mga Kabisera · Grade 5 Bonifacio' } };
const COURT = { set: 'familyDay', o: { banner: 'DECLAMATION CONTEST 2006', sub: 'Ang Kabataan ang Pag-asa ng Bayan' } };
const HALL = { set: 'auditorium', o: { podium: 380 } };

export const SHOTS = {
  // ================= SEQ 1 · HOOK =================
  '1a': { ...HALL, cam: { x: 0, y: -560, z: 1.7 }, chars: [{ who: BR, x: 0, y: 0, s: 780, ex: 'worried', pose: 'hold', hold: 'mic' }] },
  '1b': { ...HALL, cam: { x: 0, y: -590, z: 2.4 }, chars: [{ who: BR, x: 0, y: 0, s: 780, ex: 'worried', pose: 'hold', hold: 'mic' }], extra: (g) => { g.save(); g.translate(64, -330); g.rotate(-.35); for (const d of [-1, 1]) { g.strokeStyle = 'rgba(255,255,255,.8)'; g.lineWidth = 5; g.beginPath(); g.arc(0, 0, 70, d < 0 ? 2.6 : -.5, d < 0 ? 3.6 : .5); g.stroke(); } g.restore(); } },
  '1c': { ...HALL, cam: { x: 0, y: -600, z: 3.2 }, chars: [{ who: BR, x: 0, y: 0, s: 780, ex: 'tired', pose: 'hold', hold: 'mic', fx: ['sweat'] }] },
  '1d': { ...CLASS, ...F, cam: {x: 1700, y: -340, z: 2.4, r: .05}, chars: [...kids('neutral', 'none'), { who: BK, x: 1700, y: 0, s: 580, legs: 'sit', ex: 'worried', pose: 'handChest', look: -1, fx: ['sweat'] }] },
  '1e': { ...CLASS, ...F, cam: {x: 100, y: -600, z: .7, r: -.04}, chars: [...kids(), { who: BK, x: 1700, y: 0, s: 580, legs: 'sit', ex: 'cry', pose: 'handChest', look: -1, fx: ['tear1'] }], extra: laughLines([[-1400, -620], [-700, -700], [100, -640], [700, -720]]) },
  '1f': { set: 'audience', o: { seats: [0] }, cam: { x: 0, y: -440, z: 2.4 }, chars: [{ who: MO, x: 0, y: 20, s: 600, legs: 'sit', ex: 'smile', pose: 'hold', hold: 'pencil' }] },
  // ================= SEQ 2 · SI BEN =================
  '2a': { set: 'bahay', o: {}, ...F, cam: { x: 0, y: -360, z: 1.6 }, chars: [{ who: BK, x: 0, y: 160, s: 480, ex: 'smile', pose: 'hold', hold: 'notebook' }] },
  '2b': { ...CLASS, ...F, cam: {x: 1700, y: -340, z: 2.6}, chars: [{ who: BK, x: 1700, y: 0, s: 580, legs: 'sit', ex: 'worried', pose: 'handMouth', look: -1 }] },
  '2c': { set: 'hallway', ...F, cam: { x: 0, y: -420, z: 1.3, r: .04 }, chars: [{ who: J, x: -300, y: 120, s: 500, ex: 'happy', pose: 'point', look: 1 }, { who: 'uniB1', x: -620, y: 60, s: 470, ex: 'happy', pose: 'handMouth', look: 1 }, { who: BK, x: 340, y: 160, s: 480, ex: 'sad', pose: 'hold', hold: 'notebook', look: -1 }] },
  '2d': { set: 'hallway', ...F, cam: { x: 340, y: -380, z: 2.6 }, chars: [{ who: BK, x: 340, y: 160, s: 480, ex: 'cry', pose: 'hold', hold: 'notebook', look: -1, fx: ['tear1'] }] },
  '2e': { ...CLASS, ...F, o: { ...CLASS.o, }, cam: {x: 400, y: -600, z: .7}, chars: [...kids('happy', 'reachUp').slice(0, 5), { who: BK, x: 1700, y: 0, s: 580, legs: 'sit', ex: 'sad', pose: 'none', look: -1 }] },
  '2f': { set: 'bakuran', o: {}, ...F, cam: { x: 0, y: -520, z: 1.2 }, chars: [{ who: MA, x: 260, y: 160, s: 760, ex: 'tired', pose: 'hold', hold: 'bigbag', look: -1 }, { who: BK, x: -220, y: 200, s: 480, ex: 'soft', look: 1 }] },
  '2g': { set: 'bahay', o: { night: true }, ...F, cam: {x: 100, y: -380, z: 1.5}, chars: [{ who: MA, x: 260, y: 160, s: 760, ex: 'soft', pose: 'pat', look: -1 }, { who: BK, x: -60, y: 200, s: 480, ex: 'sad', look: 1 }] },
  '2h': { ...CLASS, ...F, cam: {x: 1700, y: -360, z: 2.2}, chars: [{ who: BK, x: 1700, y: 0, s: 580, legs: 'sit', ex: 'sad', pose: 'none', look: -1 }] },
  // ================= SEQ 3 · ANG RECITATION =================
  '3a': { ...CLASS, ...F, cam: {x: 0, y: -600, z: .7}, chars: [{ who: M, x: 140, y: 150, s: 760, ex: 'happy', pose: 'wave', look: 0 }, ...kids('soft', 'none').slice(0, 5)] },
  '3b': { ...CLASS, ...F, cam: {x: 140, y: -420, z: 2.2}, chars: [{ who: M, x: 140, y: 150, s: 760, ex: 'happy', pose: 'waveBoth' }] },
  '3c': { ...CLASS, ...F, cam: {x: 0, y: -600, z: .7}, chars: [{ who: M, x: -500, y: 150, s: 760, ex: 'smile', pose: 'point', look: 1 }, ...kids('soft', 'none').slice(0, 5), { who: BK, x: 1700, y: 0, s: 580, legs: 'sit', ex: 'shock', pose: 'none', look: -1, fx: ['sweat'] }] },
  '3d': { ...CLASS, ...F, cam: {x: -500, y: -420, z: 2.2}, chars: [{ who: M, x: -500, y: 150, s: 760, ex: 'soft', pose: 'point', look: 1 }] },
  '3e': { ...CLASS, ...F, cam: {x: 1700, y: -380, z: 2.4}, chars: [{ who: BK, x: 1700, y: 0, s: 580, legs: 'stand', ex: 'worried', pose: 'handChest', look: -1, fx: ['sweat'] }] },
  '3f': { ...CLASS, ...F, cam: {x: 1700, y: -420, z: 3.2, r: .06}, chars: [{ who: BK, x: 1700, y: 0, s: 580, ex: 'shock', pose: 'handChest', look: -1, fx: ['sweat'] }] },
  '3g': { ...CLASS, ...F, cam: {x: -100, y: -600, z: .7, r: -.04}, chars: [...kids(), { who: BK, x: 1700, y: 0, s: 580, ex: 'cry', pose: 'handsMouth', look: -1, fx: ['tear1'] }], extra: laughLines([[-1400, -620], [-700, -700], [100, -640], [700, -720], [-1100, -800]]) },
  '3h': { set: 'hallway', ...F, cam: { x: 0, y: -400, z: 1.1 }, chars: [{ who: BK, x: 200, y: 160, s: 480, legs: 'run', ex: 'sob', pose: 'handsMouth', look: 1, fx: ['tear1'] }] },
  // ================= SEQ 4 · SA LIKOD NG CLASSROOM =================
  '4a': { set: 'hallway', ...F, cam: { x: 600, y: -260, z: 1.6 }, chars: [{ who: BK, x: 600, y: 120, s: 480, legs: 'kneel', ex: 'sob', pose: 'handsMouth', fx: ['tear1'] }] },
  '4b': { set: 'hallway', ...F, cam: { x: 450, y: -320, z: 1.5 }, chars: [{ who: BK, x: 600, y: 120, s: 480, legs: 'kneel', ex: 'cry', pose: 'none', look: -1, fx: ['tear1'] }, { who: M, x: 240, y: 120, s: 760, legs: 'kneel', ex: 'soft', pose: 'none', look: 1 }] },
  '4c': { set: 'hallway', ...F, cam: {x: 240, y: -380, z: 2.5}, chars: [{ who: M, x: 240, y: 120, s: 760, legs: 'kneel', ex: 'soft', pose: 'pat', look: 1 }], fore: BHk(1500, 900, 1.6) },
  '4d': { set: 'hallway', ...F, cam: { x: 600, y: -230, z: 3 }, chars: [{ who: BK, x: 600, y: 120, s: 480, legs: 'kneel', ex: 'sad', pose: 'none', look: -1, fx: ['tear1'] }] },
  '4e': { set: 'hallway', ...F, cam: { x: 420, y: -330, z: 2 }, chars: [{ who: M, x: 240, y: 120, s: 760, legs: 'kneel', ex: 'smile', pose: 'pat', look: 1 }, { who: BK, x: 600, y: 120, s: 480, legs: 'kneel', ex: 'stunned', pose: 'none', look: -1 }] },
  '4f': { set: 'hallway', ...F, cam: { x: 600, y: -240, z: 3.4 }, chars: [{ who: BK, x: 600, y: 120, s: 480, legs: 'kneel', ex: 'hopeful', pose: 'none', look: -1, fx: ['tear1'] }] },
  '4g': { ...CLASS, o: { ...CLASS.o, board: 'RECESS', board2: '🍞 · huminga · dahan-dahan' }, ...F, cam: {x: 0, y: -380, z: 1.35}, chars: [{ who: M, x: -300, y: 0, s: 760, legs: 'sit', ex: 'smile', pose: 'hold', hold: 'pencil', look: 1 }, { who: BK, x: 350, y: 0, s: 580, legs: 'sit', ex: 'soft', pose: 'hold', hold: 'notebook', look: -1 }] },
  '4h': { ...CLASS, o: { ...CLASS.o, board: '♪ Ma-ra-ming sa-la-mat ♪', board2: 'Huminga → Kumanta → Magsalita' }, ...F, cam: {x: 0, y: -420, z: 1.7}, chars: [{ who: M, x: -300, y: 0, s: 760, legs: 'sit', ex: 'happy', pose: 'waveBoth', look: 1 }, { who: BK, x: 350, y: 0, s: 580, legs: 'sit', ex: 'happy', pose: 'none', look: -1 }], extra: (g) => { for (const [x, y] of [[60, -560], [180, -640], [280, -560]]) text(g, '♪', x, y, 80, '#2a3a7a', { w: 900 }); } },
  '4i': { set: 'bokeh', o: {}, ...F, cam: {}, overlay: tapIns },
  '4j': { set: 'bokeh', o: {}, ...F, cam: {}, overlay: notebookIns(12) },
  // ================= SEQ 5 · ANG DECLAMATION =================
  '5a': { ...CLASS, o: { ...CLASS.o, board: 'PEBRERO', board2: 'Declamation Contest · Biyernes' }, ...F, cam: {x: 0, y: -600, z: .7}, chars: [{ who: M, x: 140, y: 150, s: 760, ex: 'smile', pose: 'point', look: 1 }, ...kids('soft', 'none').slice(0, 5)] },
  '5b': { set: 'bokeh', o: {}, ...F, cam: {}, overlay: contestBoard },
  '5c': { set: 'hallway', ...F, cam: { x: 150, y: -420, z: 1.7, r: .05 }, chars: [{ who: BK, x: 400, y: 120, s: 480, ex: 'shout', pose: 'fists', look: -1, fx: ['tear1'] }, { who: M, x: -60, y: 120, s: 760, ex: 'worried', pose: 'none', look: 1 }] },
  '5d': { set: 'hallway', ...F, cam: { x: -60, y: -560, z: 2.4 }, chars: [{ who: M, x: -60, y: 120, s: 760, ex: 'firm', pose: 'handChest', look: 1 }], fore: BHk(1500, 900, 1.6) },
  '5e': { ...COURT, ...F, cam: {x: 0, y: -330, z: .75}, chars: [{ who: MA, x: -900, y: 470, s: 660, legs: 'sit', ex: 'hopeful', pose: 'handChest', look: 1 }, { who: M, x: 500, y: 270, s: 660, legs: 'sit', ex: 'smile', pose: 'hold', hold: 'pencil', look: -1 }] },
  '5f': { ...COURT, ...F, cam: { x: 0, y: -620, z: 1.4 }, chars: [{ who: BK, x: 0, y: -330, s: 480, ex: 'worried', pose: 'none', fx: ['sweat'] }] },
  '5g': { ...COURT, ...F, cam: { x: 0, y: -650, z: 3, r: .05 }, chars: [{ who: BK, x: 0, y: -330, s: 480, ex: 'shock', pose: 'handChest', fx: ['sweat'] }] },
  '5h': { ...COURT, ...F, cam: {x: 600, y: 60, z: 1.3, r: -.05}, chars: [{ who: J, x: 900, y: 470, s: 470, legs: 'sit', ex: 'happy', pose: 'point', look: -1 }, { who: 'uniB1', x: 300, y: 470, s: 470, legs: 'sit', ex: 'happy', pose: 'handMouth', look: -1 }], extra: laughLines([[300, -120], [900, -160]]) },
  '5i': { ...COURT, ...F, cam: {x: 500, y: -130, z: 2.6}, chars: [{ who: M, x: 500, y: 270, s: 660, legs: 'sit', ex: 'smile', pose: 'hold', hold: 'pencil', look: 0 }], extra: (g) => { text(g, 'tak', 640, -400, 60, '#fff6d8', { w: 900, stroke: INK, slw: 8 }); text(g, 'tak', 720, -320, 50, '#fff6d8', { w: 900, stroke: INK, slw: 8 }); } },
  '5j': { ...COURT, ...F, cam: { x: 0, y: -680, z: 2.8 }, chars: [{ who: BK, x: 0, y: -330, s: 480, ex: 'closed', pose: 'handChest' }] },
  '5k': { ...COURT, ...F, cam: { x: 0, y: -640, z: 1.7 }, chars: [{ who: BK, x: 0, y: -330, s: 480, ex: 'hopeful', pose: 'reachUp' }] },
  '5l': { ...COURT, ...F, cam: {x: 0, y: -330, z: .8}, chars: [{ who: BK, x: 0, y: -330, s: 480, ex: 'stunned', pose: 'none' }, { who: MA, x: -900, y: 470, s: 660, legs: 'sit', ex: 'stunned', pose: 'handsMouth', look: 1 }, { who: M, x: 500, y: 270, s: 660, legs: 'sit', ex: 'stunned', pose: 'hold', hold: 'pencil', look: -1 }] },
  '5m': { ...COURT, ...F, cam: {x: 600, y: -20, z: 1.5}, chars: [{ who: J, x: 900, y: 470, s: 470, ex: 'happy', pose: 'reachUp', look: -1 }, { who: 'uniB1', x: 300, y: 470, s: 470, legs: 'sit', ex: 'shock', pose: 'none', look: 1 }], extra: (g) => text(g, '👏', 1080, -160, 110, '#fff') },
  '5n': { ...COURT, ...F, cam: { x: 0, y: -560, z: 2.2 }, chars: [{ who: BK, x: 0, y: -330, s: 480, ex: 'laughcry', pose: 'none', fx: ['tear1'] }] },
  // ================= SEQ 6 · ANG PAALAM AT ANG PAGLAKI =================
  '6a': { ...CLASS, o: { ...CLASS.o, board: 'PAALAM, MA\'AM LORNA!', board2: 'Salamat po ❤ — Grade 5 Bonifacio' }, ...F, cam: {x: 0, y: -600, z: .7}, chars: [{ who: M, x: 140, y: 150, s: 760, ex: 'sad', pose: 'hold', hold: 'flower' }, ...kids('sad', 'none').slice(0, 5)] },
  '6b': { set: 'hallway', ...F, cam: { x: 200, y: -460, z: 1.7 }, chars: [{ who: M, x: 0, y: 120, s: 760, ex: 'soft', pose: 'give', hold: 'pencil', look: 1 }, { who: BK, x: 420, y: 140, s: 480, ex: 'cry', pose: 'reach', look: -1, fx: ['tear1'] }] },
  '6c': { set: 'bokeh', o: {}, ...F, cam: {}, overlay: pencilNote },
  '6d': { ...CLASS, o: { board: 'DEBATE 2012', board2: 'High School · Semi-finals', noDesks: true }, cam: { x: 0, y: -560, z: 1.3 }, chars: [{ who: BT, x: 0, y: 0, s: 740, ex: 'firm', pose: 'point', look: 0 }] },
  '6e': { set: 'bokeh', o: {}, cam: {}, overlay: rejectIns },
  '6f': { set: 'condo', o: {}, cam: {x: 0, y: -320, z: 1.6}, chars: [{ who: BC, x: 0, y: 120, s: 760, legs: 'sit', ex: 'sad', pose: 'hold', hold: 'notebook' }] },
  '6g': { ...HALL, o: { podium: 380, screen: 'KAYA MO \'TO', sub: 'Ben Santos · School Tour 2025' }, cam: {x: 0, y: -950, z: .72}, chars: [{ who: BR, x: -150, y: 0, s: 780, ex: 'happy', pose: 'hold', hold: 'mic' }] },
  // ================= SEQ 7 · ANG ENTABLADO =================
  '7a': { set: 'bakuran', o: {}, cam: { x: 0, y: -520, z: 1.25 }, chars: [{ who: BC, x: -260, y: 160, s: 760, ex: 'hopeful', pose: 'none', look: 1 }, { who: MO, x: 260, y: 160, s: 720, ex: 'shock', pose: 'handsMouth', look: -1 }] },
  '7b': { set: 'bokeh', o: {}, cam: {}, overlay: ticketIns },
  '7c': { k916: .45, ...HALL, cam: { x: 0, y: -620, z: 1.2 }, chars: [{ who: BR, x: 0, y: 0, s: 780, ex: 'worried', pose: 'hold', hold: 'mic', fx: ['sweat'] }] },
  '7d': { ...HALL, cam: { x: 0, y: -650, z: 2.8, r: .05 }, chars: [{ who: BR, x: 0, y: 0, s: 780, ex: 'shock', pose: 'hold', hold: 'mic', fx: ['sweat'] }] },
  '7e': { set: 'audience', o: { seats: [0] }, cam: { x: 0, y: -800, z: .7 }, chars: [{ who: MO, x: 0, y: 20, s: 600, legs: 'sit', ex: 'worried', pose: 'hold', hold: 'pencil' }] },
  '7f': { set: 'audience', o: { seats: [0] }, cam: { x: 0, y: -380, z: 2.6 }, chars: [{ who: MO, x: 0, y: 20, s: 600, legs: 'sit', ex: 'smile', pose: 'hold', hold: 'pencil' }], extra: (g) => { text(g, 'tak', 150, -400, 54, '#fff6d8', { w: 900, stroke: INK, slw: 8 }); text(g, 'tak', 220, -320, 44, '#fff6d8', { w: 900, stroke: INK, slw: 8 }); } },
  '7g': { ...HALL, cam: { x: 0, y: -620, z: 2.4 }, chars: [{ who: BR, x: 0, y: 0, s: 780, ex: 'laughcry', pose: 'hold', hold: 'mic', fx: ['tear1'] }] },
  '7h': { ...HALL, o: { podium: 380, screen: 'GRADE 5 · 2006', sub: 'Ang batang nauutal' }, cam: {x: 0, y: -950, z: .72}, chars: [{ who: BR, x: -200, y: 0, s: 780, ex: 'soft', pose: 'hold', hold: 'mic' }] },
  '7i': { ...HALL, cam: { x: -100, y: -600, z: 1.7 }, chars: [{ who: BR, x: -100, y: 0, s: 780, ex: 'cry', pose: 'reach', look: 1, fx: ['tear1'] }] },
  '7j': { set: 'audience', o: { seats: [0], stand: true, warm: .35 }, cam: { x: 0, y: -800, z: .7 }, chars: [{ who: MO, x: 0, y: 20, s: 600, ex: 'cry', pose: 'handChest', fx: ['tear1'] }] },
  '7k': { ...HALL, o: { podium: 900, spot: -100 }, cam: { x: -100, y: -620, z: 2 }, chars: [{ who: MO, x: -260, y: 0, s: 720, ex: 'cry', pose: 'pat', look: 1, fx: ['tear1'] }, { who: BR, x: 100, y: 0, s: 780, ex: 'cry', pose: 'none', look: -1, fx: ['tear1'] }] },
  '7l': { ...HALL, o: { podium: 900, spot: -100, screen: 'SALAMAT PO, MA\'AM LORNA', sub: '❤' }, cam: {x: -100, y: -950, z: .75}, chars: [{ who: MO, x: -230, y: 0, s: 720, ex: 'laughcry', pose: 'hug', look: 1, fx: ['tear1'] }, { who: BR, x: 40, y: 0, s: 780, ex: 'laughcry', pose: 'hug', look: -1, fx: ['tear1'] }] },
  // ================= SEQ 8 · ANG ARAL =================
  '8a': { ...CLASS, o: { board: 'Salamat po, Ma\'am.', board2: '— Ben, Grade 5 Bonifacio' }, ...F, cam: {x: 0, y: -480, z: .9}, chars: [{ who: M, x: -300, y: 0, s: 760, legs: 'sit', ex: 'smile', pose: 'hold', hold: 'pencil', look: 1 }, { who: BK, x: 350, y: 0, s: 580, legs: 'sit', ex: 'happy', pose: 'hold', hold: 'notebook', look: -1 }] },
  '8b': { k916: .5, ...HALL, o: { podium: 900, spot: -100, screen: 'HIHINTAYIN KITA', sub: '' }, cam: { x: -100, y: -700, z: 1.5 }, chars: [{ who: MO, x: -260, y: 0, s: 720, ex: 'happy', pose: 'pat', look: 1 }, { who: BR, x: 100, y: 0, s: 780, ex: 'happy', pose: 'none', look: -1 }] },
  '8c': { set: 'bokeh', o: {}, cam: {}, overlay: endCard },
};
export const ORDER = Object.keys(SHOTS);

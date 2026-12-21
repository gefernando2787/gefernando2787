// Shot list for "Seatmate · Part 1: Pinagtagpo" (≈5:00, 9:16, BL series). Each shot: set + options (o), camera {x, y, z},
// characters (x, y = feet, s = height px), optional props / extras / screen-space overlays.
import { W, H, INK, drawChar, circ, ell, rect, line, curve, text, glow, lingrad, radgrad, poly, rng } from './gfx.js';
import { backHead, monobloc } from './sets.js';

// ---------- helpers ----------
const notes = (pts) => (g) => { for (const [x, y, s, c] of pts) text(g, '♪', x, y, s, c || '#ffe6a0', { w: 900 }); };
const all = (...fs) => (g, cam) => { for (const f of fs) if (f) f(g, cam); };
const BH = (x, y, s, col = '#1e1a1a') => (g) => backHead(g, x, y, s, col);
const zz = (x, y) => (g) => { text(g, 'z', x, y, 60, '#dfe8ff', { w: 900 }); text(g, 'z', x + 50, y - 60, 46, '#dfe8ff', { w: 900 }); text(g, 'z', x + 90, y - 110, 34, '#dfe8ff', { w: 900 }); };
// shared earphone cable between two seated heads (sitting chars at feet y with height s)
const headY = (y, s) => y - 342 * s / 525;
const ear = (x1, x2, y, s) => (g) => { const k = s / 525, hy = headY(y, s) + 30 * k, ex1 = x1 + 92 * k, ex2 = x2 - 92 * k, my = hy + 230 * k;
  curve(g, [[ex1, hy], [ex1 + 20, my], [(ex1 + ex2) / 2, my + 40]], '#f6f6f0', 7); curve(g, [[ex2, hy], [ex2 - 20, my], [(ex1 + ex2) / 2, my + 40]], '#f6f6f0', 7); line(g, (ex1 + ex2) / 2, my + 40, (ex1 + ex2) / 2, my + 200, '#f6f6f0', 7);
  ell(g, ex1, hy, 16, 20, '#fbfbf7', INK, 3); ell(g, ex2, hy, 16, 20, '#fbfbf7', INK, 3); };
const flash = (x, y) => (g) => { glow(g, x, y, 420, '#ffffff', .9); glow(g, x, y, 140, '#ffffff', 1); };
const bench = (x0, x1, y) => ({ y: y - 1, d: (g) => { rect(g, x0, y - 170, x1 - x0, 36, '#7a4a26', INK, 6, 8); for (const x of [x0 + 40, x1 - 40]) line(g, x, y - 134, x, y, INK, 12); } });
const cupOn = (x, y) => ({ y: y + 1, d: (g) => { rect(g, x - 22, y - 50, 44, 54, '#c98a4a', INK, 4, 5); for (let i = 0; i < 2; i++) curve(g, [[x - 8 + i * 14, y - 60], [x - 16 + i * 14, y - 84], [x - 6 + i * 14, y - 104]], 'rgba(255,255,255,.6)', 4); } });
const bagF = (x, y, col = '#3d4250') => ({ y, d: (g) => { rect(g, x - 120, y - 150, 240, 150, col, INK, 5, 18); rect(g, x - 60, y - 180, 120, 40, null, INK, 6, 14); } });

// ----- screen-space inserts (1080×1920) -----
const wood = (g) => { g.fillStyle = lingrad(g, 0, 0, 0, H, [[0, '#8a5a32'], [1, '#5b3a20']]); g.fillRect(0, 0, W, H); for (let y = 40; y < H; y += 95) line(g, 0, y, W, y + 20, 'rgba(0,0,0,.12)', 4); glow(g, 300, 300, 900, '#ffd89a', .35); };
const busNight = (g, x, y, w, h) => { g.save(); g.beginPath(); g.rect(x, y, w, h); g.clip(); g.fillStyle = lingrad(g, 0, y, 0, y + h, [[0, '#0c1430'], [1, '#2c3f6a']]); g.fillRect(x, y, w, h);
  circ(g, x + w * .78, y + h * .2, w * .07, '#fdf6df'); rect(g, x + w * .05, y + h * .08, w * .55, h * .5, '#1b2a4a', '#d8d2c4', 10, 14);
  drawChar(g, { who: 'migsS', x: x + w * .48, y: y + h * 1.32, s: h * 1.55, ex: 'closed', shadow: false, rot: -.22 }); g.restore(); };
const polaroidCard = (g, x, y, rot, back = false) => { g.save(); g.translate(x, y); g.rotate(rot); g.shadowColor = 'rgba(0,0,0,.4)'; g.shadowBlur = 30; rect(g, -330, -400, 660, 800, '#fbfbf7', '#d8d2c4', 4, 8); g.shadowBlur = 0;
  if (!back) busNight(g, -290, -360, 580, 580); else { text(g, 'Salamat sa', 0, -170, 66, '#2a3a7a', { w: 700, font: 'cursive' }); text(g, 'pitong oras.', 0, -80, 66, '#2a3a7a', { w: 700, font: 'cursive' }); text(g, '— J', 120, 60, 60, '#2a3a7a', { w: 700, font: 'cursive' }); text(g, 'CDO → Bukidnon', 0, 250, 38, '#8a8a9a', { w: 600 }); }
  g.restore(); };
const walletPolaroid = (g) => { wood(g); g.save(); g.translate(540, 1150); g.rotate(-.05); rect(g, -460, -300, 920, 640, '#5a3a22', INK, 8, 30); rect(g, -430, -270, 860, 580, '#6b4428', INK, 5, 24); for (let i = 0; i < 3; i++) rect(g, 40, -200 + i * 140, 360, 110, '#7a5232', INK, 4, 10); g.restore();
  polaroidCard(g, 400, 860, -.12); };
const lowBatt = (g) => { g.fillStyle = '#0b0f1e'; g.fillRect(0, 0, W, H); glow(g, 540, 900, 700, '#3a4f8a', .5); g.save(); g.translate(540, 960); g.rotate(.04); rect(g, -300, -620, 600, 1240, '#151518', INK, 8, 70); rect(g, -270, -580, 540, 1160, '#1c2333', null, 0, 50);
  text(g, '11:47', 0, -330, 130, '#f6f6f0', { w: 300 }); rect(g, -110, -40, 200, 100, null, '#e8574a', 10, 16); rect(g, 90, -10, 18, 40, '#e8574a', null, 0, 4); rect(g, -98, -28, 16, 76, '#e8574a', null, 0, 4);
  text(g, '1%', 0, 140, 90, '#e8574a', { w: 900 }); text(g, 'Low Battery', 0, 230, 44, '#f6f6f0', { w: 700 }); text(g, 'Mag-o-off na ang phone…', 0, 300, 34, '#9aa4c0', { w: 600 }); g.restore(); };
const oldPhoto = (g) => { g.fillStyle = '#141a2a'; g.fillRect(0, 0, W, H); glow(g, 540, 700, 900, '#ffcf7a', .45); g.save(); g.translate(540, 900); g.rotate(-.06); g.shadowColor = 'rgba(0,0,0,.5)'; g.shadowBlur = 40; rect(g, -400, -480, 800, 960, '#efe4cc', '#c9b896', 5, 6); g.shadowBlur = 0;
  g.save(); g.beginPath(); g.rect(-360, -440, 720, 760); g.clip(); g.filter = 'sepia(.9) contrast(1.05)'; g.fillStyle = lingrad(g, 0, -440, 0, 320, [[0, '#a8c8e0'], [1, '#e8d8b0']]); g.fillRect(-360, -440, 720, 760);
  for (const [cx, w2, col] of [[-200, 380, '#6a8a7a'], [180, 420, '#5a7a6a']]) poly(g, [[cx - w2, 60], [cx, -260], [cx + w2, 60]], col, INK, 4); rect(g, -360, 40, 720, 300, '#8aa860');
  drawChar(g, { who: 'papaJao', x: 0, y: 420, s: 620, ex: 'happy', pose: 'hold', hold: 'camera', shadow: false }); g.restore();
  text(g, 'Papa · Bukidnon, 1998', 0, 400, 40, '#5a4a3a', { w: 700, font: 'cursive' }); g.restore();
  g.save(); g.translate(130, 1600); g.rotate(.3); ell(g, 0, 0, 150, 90, '#c98a5c', INK, 5); g.restore(); };
const polaroidFront = (g) => { wood(g); polaroidCard(g, 540, 940, -.06); };
const polaroidBack = (g) => { wood(g); polaroidCard(g, 540, 940, .05, true); };
const itutuloy = (g) => { g.save(); g.fillStyle = 'rgba(10,12,30,.55)'; g.fillRect(0, 1560, W, 260); text(g, 'ITUTULOY…', 540, 1660, 84, '#ffe6a0', { w: 900 }); text(g, 'Part 2: Hinanap Kita', 540, 1750, 44, '#f6f6f0', { w: 700 }); g.restore(); };

// ---------- cast + looks ----------
const M = 'migsS', MW = 'migsSWork', MH = 'migsSHome', J = 'jao';
const N0 = { tint: '#8f98d0' };   // night
const DK = { tint: '#7880b8' };   // dim night
const DAWN = { tint: '#ffd8b8' };
const SM = -230, SJ = 230, SY = 150, SS = 800;         // seat positions in the bus
const busN = { set: 'busIn', o: { arm: true } };
const busD = { set: 'busIn', o: { dawn: true, arm: true } };
const sitM = (c) => ({ who: M, x: SM, y: SY, s: SS, legs: 'sit', look: 1, ...c });
const sitJ = (c) => ({ who: J, x: SJ, y: SY, s: SS, legs: 'sit', look: -1, ...c });

export const SHOTS = {
  // ================= SEQ 1 · HOOK =================
  '1a': { set: 'busExt', o: {}, cam: { x: 0, y: -700, z: .5 } },
  '1b': { ...busN, o: { arm: true, lamp: false }, ...DK, cam: { x: 0, y: -520, z: 1.45 }, chars: [sitM({ x: -150, ex: 'closed', rot: .3 }), sitJ({ ex: 'soft' })], extra: zz(-420, -780) },
  '1c': { set: 'busIn', o: {}, cam: {}, overlay: walletPolaroid },
  '1d': { ...busN, o: { arm: true, lamp: false }, ...DK, cam: { x: 120, y: -480, z: 1.9, r: -.05 }, chars: [sitM({ ex: 'closed', rot: -.2, look: -1 }), sitJ({ ex: 'smile', pose: 'hold', hold: 'camera' })] },
  // ================= SEQ 2 · BAGO ANG BIYAHE =================
  '2a': { set: 'office', o: {}, ...N0, cam: { x: 0, y: -520, z: 1.5 }, chars: [{ who: MW, x: 0, y: 190, s: 780, ex: 'tired', pose: 'hold', hold: 'phone', fx: ['sweat'], look: 0 }] },
  '2b': { set: 'office', o: {}, cam: { x: 60, y: -520, z: 1.35 }, chars: [{ who: MW, x: -260, y: 200, s: 780, ex: 'firm', pose: 'hold', hold: 'report', look: 1 }, { who: 'bossM2', x: 330, y: 190, s: 790, ex: 'shock', look: -1 }] },
  '2c': { set: 'condo', o: {}, ...DK, cam: { x: 0, y: -480, z: 1.7 }, chars: [{ who: MH, x: 0, y: 200, s: 780, ex: 'sad', legs: 'sit', pose: 'hold', hold: 'phone', look: 0 }] },
  '2d': { set: 'condo', o: {}, ...N0, cam: { x: -80, y: -520, z: 1.4 }, props: [bagF(260, 230, '#3d4250')], chars: [{ who: M, x: -160, y: 200, s: 780, ex: 'soft', pose: 'hold', hold: 'bigbag', look: 1 }] },
  '2e': { set: 'kusinaJ', o: {}, warm: true, cam: { x: 0, y: -540, z: 1.55 }, chars: [{ who: 'mamaM', x: 0, y: 190, s: 760, ex: 'happy', pose: 'phoneEar', look: 0 }] },
  '2f': { set: 'terminal', o: {}, rain: true, cam: { x: 200, y: -700, z: .8 }, chars: [{ who: M, x: 200, y: 360, s: 640, ex: 'tired', legs: 'walk', pose: 'hold', hold: 'bigbag', look: 1 }] },
  // ================= SEQ 3 · ANG SEATMATE =================
  '3a': { ...busN, ...N0, cam: { x: -120, y: -520, z: 1.5 }, chars: [sitM({ ex: 'closed', look: 0 })] },
  '3b': { ...busN, ...N0, cam: { x: 80, y: -620, z: 1.25 }, chars: [sitM({ ex: 'shock' }), { who: J, x: 360, y: 170, s: 900, ex: 'laughcry', pose: 'hold', hold: 'bigbag', fx: ['sweat'], look: -1 }] },
  '3c': { ...busN, ...N0, cam: { x: -230, y: -560, z: 2.4, r: .06 }, chars: [sitM({ ex: 'angry', pose: 'touchUp', fx: ['sweat'] })] },
  '3d': { ...busN, ...N0, cam: { x: 0, y: -380, z: 1.9 }, chars: [sitM({ ex: 'angry', pose: 'point' }), sitJ({ ex: 'gossip', pose: 'relaxed' })] },
  '3e': { ...busN, ...N0, cam: { x: 230, y: -560, z: 2.4 }, chars: [sitJ({ ex: 'happy', pose: 'wave' })] },
  '3f': { ...busN, ...N0, cam: { x: 0, y: -620, z: 1.3 }, chars: [sitM({ ex: 'tired', look: 1 }), sitJ({ ex: 'happy', pose: 'reachUp', look: 1 })] },
  '3g': { ...busN, ...N0, cam: { x: 200, y: -560, z: 2.0 }, chars: [sitJ({ ex: 'happy', pose: 'hold', hold: 'camera', look: 1 })], extra: flash(330, -760) },
  '3h': { ...busN, ...N0, cam: { x: -230, y: -560, z: 2.5 }, chars: [sitM({ ex: 'firm', look: -1 })] },
  '3i': { ...busN, ...N0, cam: { x: 230, y: -560, z: 2.5 }, chars: [sitJ({ ex: 'gossip' })] },
  // ================= SEQ 4 · ANG KANTA =================
  '4a': { set: 'busIn', o: {}, cam: {}, overlay: lowBatt },
  '4b': { ...busN, ...DK, cam: { x: 0, y: -600, z: 1.25 }, chars: [sitM({ ex: 'tired', look: 0 }), sitJ({ ex: 'neutral', look: 0 })] },
  '4c': { ...busN, ...N0, cam: { x: 40, y: -560, z: 1.6 }, chars: [sitM({ ex: 'stunned' }), sitJ({ ex: 'smile', pose: 'give' })] },
  '4d': { ...busN, ...N0, cam: { x: 0, y: -560, z: 1.5 }, chars: [sitM({ ex: 'soft' }), sitJ({ ex: 'smile' })], extra: all(ear(SM, SJ, SY, SS), notes([[-40, -980, 70], [80, -1060, 56], [-120, -1120, 48]])) },
  '4e': { ...busN, ...N0, cam: { x: -230, y: -560, z: 2.5 }, chars: [sitM({ ex: 'closed', look: 0 })], extra: all(ear(SM, SJ, SY, SS), notes([[-420, -900, 60], [-60, -980, 50]])) },
  '4f': { ...busN, ...N0, cam: { x: 200, y: -560, z: 2.0 }, fore: BH(130, 1520, 2.6), foreBlur: 12, chars: [sitJ({ ex: 'soft', look: 1 })], extra: ear(SM, SJ, SY, SS) },
  '4g': { ...busN, ...N0, cam: { x: -230, y: -560, z: 2.4 }, chars: [sitM({ ex: 'smile' })], extra: ear(SM, SJ, SY, SS) },
  '4h': { set: 'busExt', o: { busX: -300 }, cam: { x: 0, y: -600, z: .6 } },
  // ================= SEQ 5 · STOPOVER =================
  '5a': { set: 'stopover', o: {}, cam: { x: -300, y: -800, z: .55 }, chars: [{ who: M, x: -560, y: 380, s: 460, ex: 'tired', legs: 'walk', look: 1 }, { who: J, x: -300, y: 380, s: 470, ex: 'happy', legs: 'walk', look: 1 }] },
  '5b': { set: 'stopover', o: {}, cam: { x: 0, y: -560, z: 1.4 }, chars: [{ who: M, x: -300, y: 200, s: 780, ex: 'stunned', look: 1 }, { who: J, x: 280, y: 200, s: 800, ex: 'happy', pose: 'give', hold: 'cup', look: -1 }] },
  '5c': { set: 'stopover', o: {}, cam: { x: -280, y: -560, z: 2.2 }, chars: [{ who: M, x: -280, y: 200, s: 780, ex: 'happy', pose: 'hold', hold: 'cup', look: 1 }] },
  '5d': { set: 'stopover', o: {}, cam: { x: 640, y: -420, z: 1.45 }, props: [bench(200, 1100, 120)], chars: [{ who: M, x: 420, y: 120, s: 700, ex: 'neutral', legs: 'sit', pose: 'hold', hold: 'cup', look: 1 }, { who: J, x: 860, y: 120, s: 720, ex: 'worried', legs: 'sit', pose: 'hold', hold: 'cup', look: -1 }] },
  '5e': { set: 'stopover', o: {}, cam: { x: 420, y: -420, z: 2.4 }, props: [bench(200, 1100, 120)], chars: [{ who: M, x: 420, y: 120, s: 700, ex: 'sad', legs: 'sit', pose: 'hold', hold: 'cup', look: 1 }] },
  '5f': { set: 'stopover', o: {}, cam: { x: 860, y: -420, z: 2.4 }, props: [bench(200, 1100, 120)], chars: [{ who: J, x: 860, y: 120, s: 720, ex: 'soft', legs: 'sit', pose: 'hold', hold: 'photo', look: -1 }] },
  '5g': { set: 'busIn', o: {}, cam: {}, overlay: oldPhoto },
  '5h': { set: 'stopover', o: {}, cam: { x: 860, y: -420, z: 2.6 }, props: [bench(200, 1100, 120)], chars: [{ who: J, x: 860, y: 120, s: 720, ex: 'cry', legs: 'sit', pose: 'hold', hold: 'photo', fx: ['tear1'], look: -1 }] },
  '5i': { set: 'stopover', o: {}, cam: { x: 640, y: -420, z: 1.8 }, props: [bench(200, 1100, 120)], chars: [{ who: M, x: 460, y: 120, s: 700, ex: 'soft', legs: 'sit', pose: 'pat', look: 1 }, { who: J, x: 860, y: 120, s: 720, ex: 'cry', legs: 'sit', pose: 'hold', hold: 'photo', look: -1 }] },
  '5j': { set: 'stopover', o: {}, cam: { x: 860, y: -420, z: 2.5 }, props: [bench(200, 1100, 120)], chars: [{ who: J, x: 860, y: 120, s: 720, ex: 'laughcry', legs: 'sit', pose: 'hold', hold: 'photo', look: -1 }] },
  '5k': { set: 'stopover', o: {}, cam: { x: 640, y: -700, z: .95 }, props: [bench(200, 1100, 120), cupOn(1140, 120)], chars: [{ who: M, x: 420, y: 120, s: 700, ex: 'soft', legs: 'sit', look: 1 }, { who: J, x: 860, y: 120, s: 720, ex: 'soft', legs: 'sit', look: -1 }] },
  '5l': { set: 'stopover', o: {}, cam: { x: -900, y: -620, z: .9 }, chars: [{ who: M, x: -1300, y: 300, s: 620, ex: 'happy', legs: 'run', look: -1, flip: true }, { who: J, x: -950, y: 320, s: 640, ex: 'happy', legs: 'run', look: -1, flip: true }] },
  // ================= SEQ 6 · TULOG =================
  '6a': { ...busN, o: { arm: true, lamp: false }, ...DK, cam: { x: 0, y: -600, z: 1.3 }, chars: [sitM({ ex: 'tired', look: 0 }), sitJ({ ex: 'neutral', look: 0 })] },
  '6b': { ...busN, o: { arm: true, lamp: false }, ...DK, cam: { x: -120, y: -560, z: 1.7 }, chars: [sitM({ ex: 'closed', rot: .14 }), sitJ({ ex: 'neutral', look: 0 })], extra: zz(-430, -820) },
  '6c': { ...busN, o: { arm: true, lamp: false }, ...DK, cam: { x: 40, y: -560, z: 1.9 }, chars: [sitM({ x: -150, ex: 'closed', rot: .3 }), sitJ({ ex: 'stunned' })] },
  '6d': { ...busN, o: { arm: true, lamp: false }, ...DK, cam: { x: 0, y: -540, z: 1.55 }, chars: [sitM({ x: -150, ex: 'closed', rot: .3 }), sitJ({ ex: 'soft' })], extra: zz(-420, -780) },
  '6e': { ...busN, o: { arm: true, lamp: false }, ...DK, cam: { x: 80, y: -540, z: 1.7 }, chars: [sitM({ x: -150, ex: 'closed', rot: .3 }), sitJ({ ex: 'smile', pose: 'hold', hold: 'camera' })], extra: flash(140, -700) },
  '6f': { set: 'busExt', o: { dawn: true, busX: 200 }, cam: { x: 0, y: -700, z: .55 } },
  '6g': { ...busD, ...DAWN, cam: { x: 0, y: -540, z: 1.6 }, chars: [sitM({ x: -150, ex: 'closed', rot: .3 }), sitJ({ ex: 'soft' })] },
  '6h': { ...busD, ...DAWN, cam: { x: -100, y: -560, z: 1.8, r: -.04 }, chars: [sitM({ ex: 'shock', pose: 'handsMouth', fx: ['sweat'] }), sitJ({ ex: 'smile' })] },
  '6i': { ...busD, ...DAWN, cam: { x: 230, y: -560, z: 2.3 }, chars: [sitJ({ ex: 'happy' })] },
  // ================= SEQ 7 · ANG PAGBABA =================
  '7a': { set: 'terminal', o: { day: true }, cam: { x: 0, y: -700, z: .85 }, chars: [{ who: M, x: -180, y: 360, s: 620, ex: 'soft', legs: 'walk', pose: 'hold', hold: 'bigbag', look: 1 }, { who: J, x: 220, y: 360, s: 640, ex: 'smile', legs: 'walk', pose: 'hold', hold: 'camera', look: -1 }] },
  '7b': { set: 'terminal', o: { day: true }, cam: { x: 120, y: -560, z: 1.5 }, chars: [{ who: M, x: -260, y: 200, s: 780, ex: 'stunned', look: 1 }, { who: J, x: 300, y: 200, s: 800, ex: 'smile', pose: 'give', look: -1 }] },
  '7c': { set: 'terminal', o: { day: true }, cam: { x: -260, y: -560, z: 2.4 }, chars: [{ who: M, x: -260, y: 200, s: 780, ex: 'soft', pose: 'give', look: 1 }] },
  '7d': { set: 'terminal', o: { day: true }, cam: { x: -200, y: -560, z: 2.1 }, fore: BH(860, 1580, 2.6), foreBlur: 12, chars: [{ who: M, x: -260, y: 200, s: 780, ex: 'worried', pose: 'hold', hold: 'phone2', look: 1 }] },
  '7e': { set: 'terminal', o: { day: true }, cam: { x: 300, y: -560, z: 2.4 }, chars: [{ who: J, x: 300, y: 200, s: 800, ex: 'smile', pose: 'handChest', look: -1 }] },
  '7f': { set: 'terminal', o: { day: true }, cam: { x: 200, y: -800, z: .75 }, chars: [{ who: J, x: 700, y: 520, s: 420, ex: 'smile', legs: 'walk', pose: 'wave', look: -1 }] },
  '7g': { set: 'terminal', o: { day: true }, cam: { x: -260, y: -560, z: 2.6 }, chars: [{ who: M, x: -260, y: 200, s: 780, ex: 'sad', pose: 'hold', hold: 'phone2', look: 1 }] },
  // ================= SEQ 8 · ANG POLAROID =================
  '8a': { set: 'bakuran', o: {}, warm: true, cam: { x: 0, y: -540, z: 1.4 }, chars: [{ who: 'mamaM', x: 120, y: 200, s: 740, ex: 'laughcry', pose: 'hug', look: -1 }, { who: M, x: -140, y: 200, s: 780, ex: 'soft', pose: 'hug', look: 1 }] },
  '8b': { set: 'kusinaJ', o: {}, warm: true, cam: { x: 0, y: -540, z: 1.4 }, chars: [{ who: 'mamaM', x: 260, y: 190, s: 740, ex: 'happy', pose: 'hold', hold: 'ladle', look: -1 }, { who: M, x: -260, y: 200, s: 780, ex: 'smile', look: 1 }] },
  '8c': { set: 'bedroomR', o: {}, cam: { x: 0, y: -540, z: 1.7 }, props: [bagF(240, 220, '#3d4250')], chars: [{ who: MH, x: -120, y: 200, s: 780, ex: 'stunned', pose: 'hold', hold: 'phone', look: 1 }] },
  '8d': { set: 'busIn', o: {}, cam: {}, overlay: polaroidFront },
  '8e': { set: 'busIn', o: {}, cam: {}, overlay: polaroidBack },
  '8f': { set: 'bedroomR', o: {}, cam: { x: 0, y: -560, z: 1.9 }, chars: [{ who: MH, x: 0, y: 200, s: 780, ex: 'laughcry', pose: 'hold', hold: 'polaroid', fx: ['tear1'], look: 0 }] },
  '8g': { set: 'bedroomR', o: {}, warm: true, cam: { x: 0, y: -620, z: 1.3 }, chars: [{ who: MH, x: 0, y: 200, s: 780, ex: 'hopeful', pose: 'hold', hold: 'polaroid', look: 0 }], overlay: itutuloy },
};
export const ORDER = Object.keys(SHOTS);

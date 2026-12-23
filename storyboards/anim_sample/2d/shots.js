// Shot list for "Ang Lihim na Sulat ni Lola" (≈5:00, 9:16). Each shot: set + options (o), camera {x, y, z},
// characters (x, y = feet, s = height px), props / extras / screen-space overlays.
import { W, H, INK, SCREENS, drawChar, circ, ell, rect, line, curve, text, glow, lingrad, poly, rng } from './gfx.js';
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

// ----- screen-space inserts (1080×1920) -----
const wood = (g) => { g.fillStyle = lingrad(g, 0, 0, 0, H, [[0, '#8a5a32'], [1, '#5b3a20']]); g.fillRect(0, 0, W, H); for (let y = 40; y < H; y += 95) line(g, 0, y, W, y + 20, 'rgba(0,0,0,.12)', 4); glow(g, 300, 300, 900, '#ffd89a', .35); };
const tinBig = (g, x, y, open) => { g.save(); g.translate(x, y); g.shadowColor = 'rgba(0,0,0,.45)'; g.shadowBlur = 40; ell(g, 0, 170, 400, 120, '#1f4f8a', INK, 8); rect(g, -400, -60, 800, 230, '#2f6fb0', INK, 8); g.shadowBlur = 0;
  for (let i = 0; i < 9; i++) { circ(g, -340 + i * 85, 40, 26, '#f2d36b', INK, 3); } text(g, '❀', -260, 110, 60, '#f6f3ea'); text(g, '❀', 260, 110, 60, '#f6f3ea');
  if (!open) { ell(g, 0, -60, 400, 120, '#3f80c4', INK, 8); ell(g, 0, -60, 300, 82, null, '#f2d36b', 6); text(g, '✿', 0, -60, 90, '#f6f3ea'); }
  else { ell(g, 0, -60, 400, 120, '#2a3a52', INK, 8); } g.restore(); };
const note = (g, x, y, rot, lines, col = '#fff3a8') => { g.save(); g.translate(x, y); g.rotate(rot); g.shadowColor = 'rgba(0,0,0,.3)'; g.shadowBlur = 20; rect(g, -330, -150, 660, 300, col, null, 0, 4); g.shadowBlur = 0; rect(g, -80, -175, 160, 50, 'rgba(255,255,255,.6)');
  lines.forEach((l, i) => text(g, l, 0, -60 + i * 80, 52, '#2a3a7a', { w: 700, font: 'cursive' })); g.restore(); };
const tinNote = (g) => { wood(g); tinBig(g, 540, 1150, false); note(g, 540, 640, -.04, ['Buksan lang kapag', 'nag-aaway na kayo.', '— Nanay']); };
const tinSewing = (g) => { wood(g); tinBig(g, 540, 1150, true); g.save(); g.translate(540, 1090);
  const r = rng(3); for (let i = 0; i < 40; i++) circ(g, -300 + r() * 600, -60 + r() * 80, 18 + r() * 10, ['#f2d36b', '#c9c2b2', '#d8a860'][i % 3], INK, 3);
  for (const [x, c] of [[-200, '#c0392b'], [-60, '#2f6fd6'], [90, '#f6f3ea'], [220, '#5fae6e']]) { rect(g, x - 40, -150, 80, 110, c, INK, 4, 10); rect(g, x - 48, -160, 96, 20, '#c9a27a', INK, 3); }
  line(g, -300, -200, -120, -260, '#c9c2b2', 5); circ(g, -300, -200, 6, '#c9c2b2'); g.restore(); text(g, '"Para sa pag-uwi."', 540, 560, 70, '#fff3d6', { w: 700, font: 'cursive' }); };
const tinLetters = (g) => { wood(g); tinBig(g, 540, 1280, true);
  [['BEN', -270, -.12], ['LORNA', 0, .02], ['ROSA', 270, .1]].forEach(([n, dx, r]) => { g.save(); g.translate(540 + dx, 860); g.rotate(r); g.shadowColor = 'rgba(0,0,0,.35)'; g.shadowBlur = 22; rect(g, -150, -200, 300, 400, '#fbf7ef', '#c9a033', 5, 8); g.shadowBlur = 0; line(g, -150, -200, 0, -60, '#c9a033', 4); line(g, 150, -200, 0, -60, '#c9a033', 4); text(g, n, 0, 80, 62, '#2a3a7a', { w: 800, font: 'cursive' }); g.restore(); });
  g.save(); g.translate(540, 1460); g.rotate(-.05); rect(g, -150, -100, 300, 200, '#2e6b4a', INK, 5, 10); text(g, 'PASSBOOK', 0, -20, 40, '#f2d36b', { w: 900 }); text(g, 'P. REYES', 0, 40, 30, '#f6f3ea', { w: 700 }); g.restore(); };
const letter = (lines, sig) => (g) => { wood(g); g.save(); g.translate(540, 960); g.rotate(-.015); g.shadowColor = 'rgba(0,0,0,.35)'; g.shadowBlur = 30; rect(g, -450, -700, 900, 1400, '#fffbe8', '#c9a033', 5, 6); g.shadowBlur = 0;
  for (let i = 0; i < 20; i++) line(g, -410, -600 + i * 64, 410, -600 + i * 64, 'rgba(90,110,170,.25)', 3);
  lines.forEach((t, i) => text(g, t, 0, -560 + i * 92, 50, '#2a3a7a', { w: 700, font: 'cursive' })); if (sig) text(g, sig, 160, 560, 52, '#2a3a7a', { w: 700, font: 'cursive' });
  ell(g, -260, 420, 60, 40, 'rgba(120,140,200,.16)'); g.restore(); };
const L1 = letter(['Mga anak ko,', 'Kung binabasa n\'yo \'to,', 'siguradong nag-aaway', 'na naman kayo. 🙂', '', 'Ben — ang palayan, ako', 'ang nagbenta. Pambayad', 'sa ospital ng Tatay n\'yo.', 'Ayokong may sisihin kayo.'], '');
const L2 = letter(['Ang bahay, hindi para', 'sa isa. Para sa kung', 'sino man ang uuwi.', '', 'Kaya umuwi kayo…', 'nang sabay-sabay.', '', 'Gab, damihan mo', 'ang sampalok. ❤'], '— Nanay / Lola');
const phoneCall = (g) => { g.fillStyle = '#10141f'; g.fillRect(0, 0, W, H); glow(g, 540, 900, 800, '#ffcf7a', .35); g.save(); g.translate(540, 960); g.rotate(-.03); rect(g, -300, -620, 600, 1240, '#151518', INK, 8, 70); rect(g, -270, -580, 540, 1160, '#f6efe0', null, 0, 50);
  circ(g, 0, -320, 120, '#e8c0a0', INK, 4); drawChar(g, { who: 'lolaP', x: 0, y: -100, s: 300, ex: 'happy', shadow: false }); text(g, 'Lola ❤', 0, -120, 64, '#3a2a20', { w: 800 }); text(g, 'Tumatawag…', 0, -50, 38, '#8a7a6a', { w: 600 });
  circ(g, -150, 380, 70, '#e8574a', INK, 4); circ(g, 150, 380, 70, '#4caf50', INK, 4); text(g, '✕', -150, 382, 60, '#fff', { w: 900 }); text(g, '✆', 150, 384, 60, '#fff', { w: 900 }); text(g, '12 missed calls', 0, 220, 34, '#c0392b', { w: 800 }); g.restore(); };

// ---------- cast ----------
const G = 'gab', GB = 'gabBlack', GW = 'gabWork', GK = 'gabKid', LP = 'lolaP', LM = 'lolaPMid', LS = 'lolaPSick', B = 'benT', LO = 'lornaT', R = 'rosa';
const N0 = { tint: '#8f98d0' }, DK = { tint: '#7880b8' }, F = { sepia: true };
const WO = { name: 'PACITA "PACING" REYES', years: '1941 – 2026', photoWho: 'lolaP', flower: 'MAHAL KA NAMIN, LA' };
const WAKE = { set: 'burol2', o: WO };

export const SHOTS = {
  // ================= SEQ 1 · HOOK: ANG AWAY SA LAMAY =================
  '1a': { ...WAKE, cam: { x: 0, y: -700, z: 1.2, r: -.06 }, chars: [{ who: B, x: -260, y: 200, s: 800, ex: 'shout', pose: 'pointAngry', look: 1 }, { who: LO, x: 270, y: 200, s: 760, ex: 'angry', pose: 'fists', look: -1 }] },
  '1b': { ...WAKE, cam: { x: 270, y: -560, z: 2.4, r: .07 }, chars: [{ who: LO, x: 270, y: 200, s: 760, ex: 'shout', pose: 'pointAngry', look: -1 }] },
  '1c': { set: 'burolExt', o: WO, ...N0, cam: { x: 0, y: -620, z: 1.0 }, chars: [{ who: GB, x: 0, y: 260, s: 700, ex: 'sad', pose: 'hold', hold: 'tin', look: 0 }] },
  '1d': { set: 'burolExt', o: WO, ...N0, cam: { x: 0, y: -520, z: 2.4 }, chars: [{ who: GB, x: 0, y: 260, s: 700, ex: 'worried', pose: 'hold', hold: 'tin', look: 0 }] },
  '1e': { set: 'bokeh', o: {}, cam: {}, overlay: tinNote },
  // ================= SEQ 2 · SI LOLA PACING (alaala) =================
  '2a': { set: 'salaFam', o: { era: 'old', rocker: true }, ...F, cam: { x: 0, y: -520, z: 1.3 }, chars: [{ who: LM, x: 200, y: 190, s: 760, ex: 'smile', pose: 'pat', look: -1 }, { who: GK, x: -180, y: 210, s: 470, ex: 'happy', look: 1 }] },
  '2b': { set: 'airportJ', o: {}, ...F, cam: { x: 0, y: -520, z: 1.3 }, chars: [{ who: 'rosaYoung', x: 240, y: 200, s: 760, ex: 'cry', pose: 'hug', fx: ['tear1'], look: -1 }, { who: GK, x: -100, y: 210, s: 470, ex: 'cry', pose: 'reach', look: 1 }, { who: LM, x: -380, y: 190, s: 740, ex: 'sad', pose: 'pat', look: 1 }] },
  '2c': { set: 'airportJ', o: {}, ...F, cam: { x: 240, y: -560, z: 2.3 }, chars: [{ who: 'rosaYoung', x: 240, y: 200, s: 760, ex: 'sob', pose: 'handChest', fx: ['tear1'], look: -1 }] },
  '2d': { set: 'bakuran', o: {}, ...F, cam: { x: 0, y: -600, z: 1.0 }, chars: [{ who: LM, x: 120, y: 300, s: 680, ex: 'smile', legs: 'walk', pose: 'hold', hold: 'umbrella', look: -1 }, { who: GK, x: -120, y: 320, s: 430, ex: 'happy', legs: 'walk', pose: 'hold', hold: 'bag', look: 1 }] },
  '2e': { set: 'kusinaJ', o: { night: true }, ...F, ...rain, cam: { x: 0, y: -540, z: 1.4 }, chars: [{ who: LM, x: 220, y: 190, s: 760, ex: 'happy', pose: 'hold', hold: 'ladle', look: -1 }, { who: GK, x: -200, y: 210, s: 470, ex: 'happy', pose: 'hold', hold: 'bowl', look: 1 }] },
  '2f': { set: 'kusinaJ', o: { night: true }, ...F, cam: { x: 220, y: -560, z: 2.4 }, chars: [{ who: LM, x: 220, y: 190, s: 760, ex: 'soft', pose: 'hold', hold: 'ladle', look: -1 }] },
  '2g': { set: 'bokeh', o: {}, cam: {}, overlay: tinSewing },
  '2h': { set: 'store', o: {}, ...F, cam: { x: 0, y: -540, z: 1.4 }, chars: [{ who: LM, x: 60, y: 190, s: 760, ex: 'smile', pose: 'hold', hold: 'tin', look: 1 }, { who: GK, x: -300, y: 210, s: 470, ex: 'neutral', look: 1 }] },
  '2i': { set: 'salaFam', o: { era: 'old', rocker: true }, ...F, cam: { x: 0, y: -440, z: 1.6 }, chars: [{ who: GK, x: -200, y: 210, s: 470, ex: 'worried', look: 1 }], extra: ghost({ who: LM, x: 230, y: 190, s: 760, ex: 'soft', look: -1, alpha: .5 }) },
  // ================= SEQ 3 · NEXT YEAR NA LANG =================
  '3a': { set: 'office', o: {}, cam: { x: 0, y: -560, z: 1.2 }, chars: [{ who: GW, x: 0, y: 190, s: 780, ex: 'neutral', look: 0 }] },
  '3b': { set: 'condo', o: {}, ...N0, cam: { x: 0, y: -520, z: 1.6 }, chars: [{ who: G, x: 0, y: 200, s: 780, ex: 'tired', legs: 'sit', pose: 'hold', hold: 'phone', look: 0 }] },
  '3c': { set: 'bokeh', o: {}, cam: {}, overlay: phoneCall },
  '3d': { set: 'office', o: {}, ...N0, cam: { x: 0, y: -560, z: 2.2 }, chars: [{ who: GW, x: 0, y: 190, s: 780, ex: 'tired', pose: 'phoneEar', look: 0 }] },
  '3e': { set: 'kusinaJ', o: { night: true }, ...DK, cam: { x: 220, y: -560, z: 2.2 }, chars: [{ who: LP, x: 220, y: 190, s: 740, ex: 'sad', pose: 'phoneEar', look: -1 }] },
  '3f': { split: ['xBen', 'xLorna'] },
  'xBen': { set: 'bakuran', o: {}, cam: { x: 0, y: -560, z: 1.6 }, chars: [{ who: 'benT', x: 0, y: 200, s: 800, ex: 'firm', look: 1 }] },
  'xLorna': { set: 'condo', o: {}, cam: { x: 0, y: -560, z: 1.6 }, chars: [{ who: LO, x: 0, y: 200, s: 760, ex: 'angry', look: -1 }] },
  '3g': { set: 'saudi', o: {}, ...N0, cam: { x: 0, y: -540, z: 1.6 }, chars: [{ who: 'rosaDubai', x: 0, y: 200, s: 760, ex: 'tired', legs: 'sit', pose: 'hold', hold: 'phone', look: 0 }] },
  '3h': { set: 'condo', o: {}, ...N0, cam: { x: 0, y: -560, z: 2.2 }, chars: [{ who: G, x: 0, y: 200, s: 780, ex: 'soft', pose: 'phoneEar', look: 0 }] },
  '3i': { set: 'kusinaJ', o: { night: true }, warm: true, cam: { x: 220, y: -560, z: 2.4 }, chars: [{ who: LP, x: 220, y: 190, s: 740, ex: 'smile', pose: 'phoneEar', look: -1 }] },
  // ================= SEQ 4 · ANG OSPITAL =================
  '4a': { set: 'office', o: {}, cam: { x: 0, y: -560, z: 2.0, r: -.05 }, chars: [{ who: GW, x: 0, y: 190, s: 780, ex: 'shock', pose: 'phoneEar', fx: ['sweat'], look: 0 }] },
  '4b': { set: 'busExt', o: { dawn: true, busX: 0 }, cam: { x: 0, y: -700, z: .55 } },
  '4c': { set: 'hospitalR', o: {}, cam: { x: -450, y: -480, z: 1.2 }, props: [{ y: 100, d: bed(-450, 190, 900) }, { y: 110, d: ivPole(-1000, 190) }, { y: 120, d: sleeper(LS, -250, -300, 640, 'soft') }, { y: 130, d: blanket(-180, 190, 600) }], chars: [{ who: G, x: 10, y: 240, s: 700, ex: 'sad', look: -1 }] },
  '4d': { set: 'hospitalR', o: {}, cam: { x: 220, y: -560, z: 2.3 }, props: [{ y: 100, d: bed(-450, 190, 900) }], chars: [{ who: G, x: 230, y: 240, s: 760, ex: 'sob', pose: 'handsMouth', fx: ['tear1'], look: -1 }] },
  '4e': { set: 'hospitalR', o: {}, cam: { x: -620, y: -330, z: 2.4 }, props: [{ y: 100, d: bed(-450, 190, 900) }, { y: 120, d: sleeper(LS, -250, -300, 640, 'soft') }, { y: 130, d: blanket(-180, 190, 600) }] },
  '4f': { set: 'hospitalR', o: {}, ...N0, cam: { x: -470, y: -480, z: 1.3 }, props: [{ y: 100, d: bed(-450, 190, 900) }, { y: 120, d: sleeper(LS, -250, -300, 640, 'soft') }, { y: 130, d: blanket(-180, 190, 600) }], chars: [{ who: G, x: -40, y: 240, s: 700, ex: 'cry', pose: 'reach', fx: ['tear1'], look: -1 }] },
  '4g': { set: 'hospitalR', o: {}, ...DK, cam: { x: -500, y: -380, z: 1.8 }, props: [{ y: 100, d: bed(-450, 190, 900) }, { y: 120, d: sleeper(LS, -250, -300, 640, 'closed') }, { y: 130, d: blanket(-180, 190, 600) }], extra: (g) => glow(g, -500, -700, 500, '#fff0c0', .45) },
  // ================= SEQ 5 · ANG LAMAY =================
  '5a': { set: 'burolExt', o: WO, ...N0, cam: { x: 0, y: -760, z: .7 }, chars: [{ who: B, x: -420, y: 420, s: 560, ex: 'sad', legs: 'walk', look: 1 }, { who: LO, x: 380, y: 420, s: 540, ex: 'sad', legs: 'walk', look: -1 }, { who: R, x: 0, y: 460, s: 560, ex: 'cry', legs: 'walk', pose: 'hold', hold: 'bigbag', look: 0 }] },
  '5b': { ...WAKE, cam: { x: 0, y: -560, z: 1.1 }, chars: [{ who: B, x: -460, y: 220, s: 720, ex: 'sad', legs: 'sit', look: 1 }, { who: LO, x: 460, y: 220, s: 700, ex: 'sad', legs: 'sit', look: -1 }, { who: R, x: -140, y: 230, s: 720, ex: 'cry', legs: 'sit', look: 1 }, { who: GB, x: 160, y: 230, s: 740, ex: 'sad', legs: 'sit', look: -1 }] },
  '5c': { set: 'burolExt', o: WO, ...N0, cam: { x: 0, y: -560, z: 1.3 }, chars: [{ who: B, x: -260, y: 200, s: 800, ex: 'angry', pose: 'point', look: 1 }, { who: LO, x: 270, y: 200, s: 760, ex: 'angry', look: -1 }] },
  '5d': { set: 'burolExt', o: WO, ...N0, cam: { x: -260, y: -560, z: 2.4, r: -.07 }, chars: [{ who: B, x: -260, y: 200, s: 800, ex: 'shout', pose: 'fists', look: 1 }] },
  '5e': { set: 'burolExt', o: WO, ...N0, cam: { x: 270, y: -560, z: 2.4, r: .07 }, chars: [{ who: LO, x: 270, y: 200, s: 760, ex: 'shout', pose: 'pointAngry', look: -1 }] },
  '5f': { set: 'burolExt', o: WO, ...N0, cam: { x: 0, y: -540, z: 1.5 }, chars: [{ who: B, x: -380, y: 200, s: 800, ex: 'angry', look: 1 }, { who: R, x: 0, y: 210, s: 760, ex: 'sob', pose: 'reach', fx: ['tear1'], look: 0 }, { who: LO, x: 380, y: 200, s: 760, ex: 'angry', look: -1 }] },
  '5g': { set: 'burolExt', o: WO, ...N0, cam: { x: 0, y: -540, z: 2.3 }, chars: [{ who: GB, x: 0, y: 220, s: 760, ex: 'firm', pose: 'hold', hold: 'tin', look: 0 }] },
  // ================= SEQ 6 · ANG SULAT =================
  '6a': { set: 'burolExt', o: WO, ...N0, cam: { x: 0, y: -560, z: 1.4 }, fore: BH(220, 1640, 2.4, '#3a2a20'), foreBlur: 12, chars: [{ who: GB, x: 0, y: 220, s: 760, ex: 'worried', pose: 'hold', hold: 'tin', look: 0 }] },
  '6b': { set: 'bokeh', o: {}, cam: {}, overlay: tinLetters },
  '6c': { set: 'burolExt', o: WO, ...N0, cam: { x: 0, y: -560, z: 1.2 }, chars: [{ who: B, x: -460, y: 200, s: 780, ex: 'stunned', look: 1 }, { who: GB, x: -120, y: 220, s: 760, ex: 'soft', pose: 'hold', hold: 'letter', look: 0 }, { who: R, x: 180, y: 210, s: 740, ex: 'worried', look: -1 }, { who: LO, x: 470, y: 200, s: 740, ex: 'stunned', look: -1 }] },
  '6d': { set: 'bokeh', o: {}, cam: {}, overlay: L1 },
  '6e': { set: 'burolExt', o: WO, ...N0, cam: { x: -260, y: -560, z: 2.4 }, chars: [{ who: B, x: -260, y: 200, s: 800, ex: 'stunned', look: 1 }] },
  '6f': { set: 'burolExt', o: WO, ...N0, cam: { x: 270, y: -560, z: 2.3 }, chars: [{ who: LO, x: 270, y: 200, s: 760, ex: 'cry', pose: 'handsMouth', fx: ['tear1'], look: -1 }] },
  '6g': { set: 'burolExt', o: WO, ...N0, cam: { x: 0, y: -560, z: 2.3 }, chars: [{ who: R, x: 0, y: 210, s: 760, ex: 'sob', pose: 'hold', hold: 'passbook', fx: ['tear1'], look: 0 }] },
  '6h': { set: 'bokeh', o: {}, cam: {}, overlay: L2 },
  '6i': { set: 'burolExt', o: WO, ...N0, cam: { x: -60, y: -560, z: 2.0 }, chars: [{ who: GB, x: -120, y: 220, s: 760, ex: 'laughcry', pose: 'hold', hold: 'letter', fx: ['tear1'], look: 1 }], extra: ghost({ who: LP, x: 300, y: 200, s: 720, ex: 'happy', look: -1, alpha: .35 }) },
  // ================= SEQ 7 · ANG PATAWAD =================
  '7a': { set: 'burolExt', o: WO, ...N0, cam: { x: 0, y: -700, z: .85 }, chars: [{ who: B, x: -460, y: 300, s: 640, ex: 'sad', look: 1 }, { who: GB, x: -150, y: 310, s: 620, ex: 'soft', pose: 'hold', hold: 'letter', look: 0 }, { who: R, x: 150, y: 310, s: 600, ex: 'cry', look: -1 }, { who: LO, x: 460, y: 300, s: 600, ex: 'cry', look: -1 }] },
  '7b': { set: 'burolExt', o: WO, ...N0, cam: { x: 0, y: -560, z: 1.4 }, chars: [{ who: B, x: -220, y: 200, s: 800, ex: 'sob', legs: 'walk', fx: ['tear1'], look: 1 }, { who: LO, x: 300, y: 200, s: 760, ex: 'cry', look: -1 }] },
  '7c': { set: 'burolExt', o: WO, ...N0, cam: { x: -200, y: -560, z: 2.4 }, chars: [{ who: B, x: -200, y: 200, s: 800, ex: 'sob', pose: 'handChest', fx: ['tear1'], look: 1 }] },
  '7d': { set: 'burolExt', o: WO, ...N0, cam: { x: 0, y: -560, z: 1.7 }, chars: [{ who: B, x: -110, y: 200, s: 800, ex: 'sob', pose: 'hug', look: 1 }, { who: LO, x: 120, y: 200, s: 760, ex: 'laughcry', pose: 'hug', fx: ['tear1'], look: -1 }] },
  '7e': { set: 'burolExt', o: WO, ...N0, cam: { x: 0, y: -560, z: 1.7 }, chars: [{ who: R, x: -110, y: 210, s: 760, ex: 'sob', pose: 'hug', fx: ['tear1'], look: 1 }, { who: GB, x: 130, y: 220, s: 780, ex: 'cry', pose: 'hug', look: -1 }] },
  '7f': { set: 'burolExt', o: WO, ...N0, cam: { x: -110, y: -560, z: 2.5 }, chars: [{ who: R, x: -110, y: 210, s: 760, ex: 'laughcry', pose: 'hug', fx: ['tear1'], look: 1 }] },
  '7g': { set: 'kusinaJ', o: { night: true }, warm: true, cam: { x: -100, y: -540, z: 1.6 }, chars: [{ who: G, x: -100, y: 200, s: 780, ex: 'smile', pose: 'hold', hold: 'ladle', look: 1 }], extra: ghost({ who: LP, x: 300, y: 190, s: 720, ex: 'happy', look: -1, alpha: .25 }) },
  '7h': { set: 'salaFam', o: { era: 'old', rocker: true }, warm: true, cam: { x: 0, y: -520, z: 1.05 }, props: [table(0, 300, 1300), bowlOn(-400, -30), bowlOn(-130, -30), bowlOn(130, -30), bowlOn(400, -30)], chars: [{ who: B, x: -520, y: 200, s: 720, ex: 'happy', legs: 'sit', look: 1 }, { who: R, x: -200, y: 210, s: 700, ex: 'happy', legs: 'sit', look: 1 }, { who: G, x: 180, y: 220, s: 720, ex: 'laughcry', legs: 'sit', look: -1 }, { who: LO, x: 500, y: 200, s: 700, ex: 'happy', legs: 'sit', look: -1 }] },
  '7i': { set: 'salaFam', o: { era: 'old', rocker: true }, warm: true, cam: { x: 500, y: -480, z: 2.0 }, props: [table(300, 300, 900), bowlOn(560, -30)], extra: all((g) => monobloc(g, 620, 260, 1.5), ghost({ who: LP, x: 620, y: 220, s: 700, ex: 'happy', legs: 'sit', look: -1, alpha: .3 })) },
  // ================= SEQ 8 · ANG ARAL =================
  '8a': { set: 'bahay', o: {}, warm: true, cam: { x: 0, y: -700, z: .85 } },
  '8b': { set: 'bahay', o: {}, warm: true, cam: { x: 0, y: -600, z: 1.05 }, chars: [{ who: B, x: -480, y: 260, s: 700, ex: 'smile', look: 1 }, { who: R, x: -160, y: 270, s: 680, ex: 'happy', look: 0 }, { who: G, x: 160, y: 270, s: 700, ex: 'happy', look: 0 }, { who: LO, x: 480, y: 260, s: 680, ex: 'smile', look: -1 }] },
  '8c': { set: 'bahay', o: {}, warm: true, cam: { x: 0, y: -560, z: 2.2 }, chars: [{ who: G, x: 0, y: 220, s: 780, ex: 'soft', look: 0 }] },
  '8d': { set: 'bahay', o: {}, warm: true, cam: { x: 0, y: -560, z: 2.6 }, chars: [{ who: G, x: 0, y: 220, s: 780, ex: 'laughcry', pose: 'handChest', fx: ['tear1'], look: 0 }] },
  '8e': { set: 'bokeh', o: {}, cam: {}, overlay: phoneCall },
};
export const ORDER = Object.keys(SHOTS).filter(k => !k.startsWith('x'));

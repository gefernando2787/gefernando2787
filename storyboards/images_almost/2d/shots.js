// Shot list for "Almost Tayo" (≈3:00, 9:16). Each shot: set + set options (o), camera
// {x, y, z}, characters (x, y = feet, s = height px), optional phone UI / overlays / extras.
import { W, H, INK, FONT, SCREENS, drawChar, circ, ell, rect, line, curve, text, glow, lingrad, radgrad, poly, rng } from './gfx.js';

// ---------- helpers ----------
// hatchback seen from the side, hood to the right; (x, y) = ground under the middle (world space)
const car = (x, y, col = '#3f6fb0', lights = true) => (g) => { g.save(); g.translate(x, y);
  poly(g, [[-430, -90], [-430, -300], [-300, -330], [-200, -520], [140, -520], [250, -340], [640, -320], [660, -90]], col, INK, 7);
  poly(g, [[-180, -490], [-20, -490], [-20, -345], [-260, -345]], '#9fc3e0', INK, 5); poly(g, [[10, -490], [130, -490], [215, -345], [10, -345]], '#9fc3e0', INK, 5);
  rect(g, -430, -150, 1090, 40, '#2b2b30', INK, 4); rect(g, 600, -290, 60, 34, lights ? '#fff2b0' : '#ddd', INK, 4, 8); rect(g, -440, -290, 30, 40, '#e8574a', INK, 4, 6);
  for (const wx of [-260, 420]) { circ(g, wx, -70, 80, '#1e1e22', INK, 6); circ(g, wx, -70, 34, '#b8bcc4', INK, 4); }
  g.restore(); if (lights) glow(g, x + 670, y - 270, 260, '#fff2b0', .45); };
// earphone cable shared between two heads (world space)
const cable = (x1, y1, x2, y2) => (g) => { curve(g, [[x1, y1], [(x1 + x2) / 2, Math.max(y1, y2) + 160], [x2, y2]], '#fbfbf7', 7); circ(g, x1, y1, 12, '#fbfbf7', INK, 3); circ(g, x2, y2, 12, '#fbfbf7', INK, 3); };
const notes = (pts) => (g) => { for (const [x, y, s, c] of pts) text(g, '♪', x, y, s, c || '#5a7bd0', { w: 900 }); };
const hearts = (pts) => (g) => { for (const [x, y, s] of pts) text(g, '❤', x, y, s, '#e86a8a'); };
const cupT = (x, y) => (g) => { rect(g, x - 26, y - 52, 52, 52, '#fbfbf7', INK, 4, 7); curve(g, [[x + 26, y - 42], [x + 44, y - 34], [x + 26, y - 16]], INK, 4); ell(g, x, y - 52, 26, 7, '#6a3a1a', INK, 3); };
// memory "ghost" of Jana (world space)
const ghost = (c) => (g) => { g.save(); g.filter = 'sepia(1) brightness(1.15)'; drawChar(g, { ...c, shadow: false, alpha: c.alpha ?? .3 }); g.restore(); };
// bench / chair seat under a sitting character with feet at (x, y), height s (world space)
const seat = (x, y, s, w = 260, col = '#8a5a2b') => (g) => { const top = y - s * .2; rect(g, x - w / 2, top, w, 30, col, INK, 5, 8); for (const dx of [-w / 2 + 25, w / 2 - 25]) line(g, x + dx, top + 30, x + dx, y, INK, 9); };
const towel = (x, y, w = 620) => (g) => { rect(g, x - w / 2, y - 30, w, 60, '#e86a8a', INK, 5, 10); for (let i = 1; i < 6; i++) line(g, x - w / 2 + i * w / 6, y - 30, x - w / 2 + i * w / 6, y + 30, 'rgba(255,255,255,.5)', 6); };
const phoneGlow = (x, y, r = 260) => (g) => glow(g, x, y, r, '#bcd8ff', .55);
// Spotify-like playlist screen
const playlist = (o = {}) => (g, w, h) => { g.fillStyle = lingrad(g, 0, 0, 0, h, [[0, '#6a4fa0'], [.45, '#1b1424'], [1, '#121212']]); g.fillRect(0, 0, w, h);
  const s = w * .52; rect(g, (w - s) / 2, h * .07, s, s, '#f6c6a8', null, 0, 8); g.save(); g.beginPath(); g.rect((w - s) / 2, h * .07, s, s); g.clip();
  g.fillStyle = lingrad(g, 0, h * .07, 0, h * .07 + s, [[0, '#ffd6e8'], [1, '#b39ddb']]); g.fillRect((w - s) / 2, h * .07, s, s);
  drawChar(g, { who: 'migs', x: w * .42, y: h * .07 + s * 1.3, s: s * 1.1, ex: 'happy', shadow: false }); drawChar(g, { who: 'jana', x: w * .6, y: h * .07 + s * 1.3, s: s * 1.05, ex: 'happy', shadow: false }); g.restore();
  text(g, 'Panaginip', w * .07, h * .44, w * .085, '#fff', { w: 900, align: 'left' }); text(g, 'Migs & Jana · 24 kanta · 2019', w * .07, h * .48, w * .04, '#b3b3b3', { w: 500, align: 'left' });
  circ(g, w * .86, h * .46, w * .075, '#1ed760'); poly(g, [[w * .845, h * .44], [w * .845, h * .48], [w * .885, h * .46]], '#111');
  ['Kanta natin (unang kanta)', 'Midnight drive', 'Kape sa Biyernes', 'Jeep pauwi', 'Ulan sa España'].forEach((t, i) => { const y = h * .56 + i * h * .075; rect(g, w * .07, y - h * .025, w * .1, w * .1, ['#f6c6a8', '#9fc3e0', '#f2c94c', '#b3e0a0', '#d0b0e0'][i], null, 0, 4);
    text(g, t, w * .21, y - h * .006, w * .042, i === o.hi ? '#1ed760' : '#fff', { w: 600, align: 'left', maxW: w * .7 }); text(g, 'Jana ❤ Migs', w * .21, y + h * .022, w * .032, '#9a9a9a', { w: 500, align: 'left' }); });
  if (o.dialog) { rect(g, 0, 0, w, h, 'rgba(0,0,0,.6)'); rect(g, w * .08, h * .36, w * .84, h * .26, '#282828', null, 0, w * .05); text(g, 'Delete "Panaginip"?', w / 2, h * .41, w * .056, '#fff', { w: 800 });
    text(g, 'Hindi na ito maibabalik.', w / 2, h * .46, w * .04, '#b3b3b3', { w: 500 }); rect(g, w * .14, h * .51, w * .72, h * .06, o.press ? '#b02a2a' : '#e74c3c', null, 0, h * .03); text(g, 'DELETE', w / 2, h * .54, w * .045, '#fff', { w: 900 }); }
};
const J = (rows, o = {}) => SCREENS.msgr('Jana 🌻', rows, { av: '#f2c94c', avTxt: 'J', sub: 'Active now', ...o });

export const SHOTS = {
  // ---------- SEQ 1 · HOOK ----------
  '1a': { set: 'bokeh', o: { seed: 4, stops: [[0, '#1b1424'], [1, '#0c0a12']], cols: ['#b39ddb', '#7fa8ff', '#ff9fc0'] }, cam: {}, ui: [{ x: 540, y: 960, w: 640, rot: -.03, screen: playlist({ dialog: true }) }] },
  '1b': { set: 'street', o: { gate: false, trike: false, lampX: 600 }, cam: { x: 120, y: -460, z: 1.25 }, tint: '#6a78b0', chars: [
    { who: 'migs', x: 300, y: -140, s: 560, ex: 'sad', legs: 'sit', look: .4 } ],
    props: [{ y: -300, d: car(-100, 120) }] },

  // ---------- SEQ 2 · ANG SIMULA ----------
  '2a': { set: 'campus', o: {}, cam: { x: 0, y: -520, z: 1.25 }, chars: [
    { who: 'migs', x: -200, y: 80, s: 620, ex: 'stunned', legs: 'sit', look: 1 }, { who: 'jana', x: 170, y: 80, s: 580, ex: 'happy', legs: 'sit', look: -1, pose: 'give' } ],
    props: [{ y: 79, d: seat(-200, 80, 620) }, { y: 79, d: seat(170, 80, 580) }, { y: 100, d: (g) => { rect(g, -460, -250, 900, 34, '#8a5a2b', INK, 5, 6); for (const x of [-430, 410]) line(g, x, -216, x, 90, INK, 10); } }], extra: notes([[300, -800, 60], [380, -900, 44, '#e86a8a']]) },
  '2b': { set: 'campus', o: {}, cam: { x: -10, y: -440, z: 2.3 }, props: [{ y: 79, d: seat(-150, 80, 620) }, { y: 79, d: seat(140, 80, 580) }], chars: [
    { who: 'migs', x: -150, y: 80, s: 620, ex: 'smile', legs: 'sit', look: 1 }, { who: 'jana', x: 140, y: 80, s: 580, ex: 'happy', legs: 'sit', look: -1 } ],
    extra: (g) => { cable(-90, -470, 80, -440)(g); notes([[-10, -820, 54], [60, -880, 40, '#e86a8a']])(g); } },
  '2c': { set: 'kapihan', o: {}, cam: { x: 0, y: -500, z: 1.25 }, chars: [
    { who: 'migs', x: -330, y: 80, s: 620, ex: 'happy', legs: 'sit', look: 1 }, { who: 'jana', x: 320, y: 80, s: 580, ex: 'happy', legs: 'sit', look: -1, pose: 'handMouth' } ],
    props: [{ y: 79, d: seat(-330, 80, 620, 220, '#7a5232') }, { y: 79, d: seat(320, 80, 580, 220, '#7a5232') }, { y: 60, d: (g) => { cupT(-90, -360)(g); cupT(110, -360)(g); } }] },
  '2d': { set: 'street', o: { gate: false, trike: false, lampX: 600 }, cam: { x: 160, y: -500, z: 1.2 }, chars: [
    { who: 'migs', x: 250, y: -140, s: 560, ex: 'happy', legs: 'sit', look: 1 }, { who: 'jana', x: 450, y: -140, s: 530, ex: 'happy', legs: 'sit', look: -1, pose: 'waveBoth' } ],
    props: [{ y: -300, d: car(-100, 120) }], extra: notes([[300, -820, 54, '#fff2b0']]) },
  '2e': { set: 'bokeh', o: { seed: 7, stops: [[0, '#2a1e3a'], [1, '#120c1a']], cols: ['#b39ddb', '#ffd6e8', '#7fa8ff'] }, cam: {}, ui: [{ x: 540, y: 960, w: 640, rot: .02, screen: playlist({ hi: 0 }) }] },
  '2f': { split: ['2fTop', '2fBot'] },
  '2fTop': { set: 'kwarto', o: {}, cam: { x: 300, y: -420, z: 1.9 }, chars: [{ who: 'jana', x: 300, y: 80, s: 580, ex: 'cry', pose: 'phoneEar', hold: 'phone', legs: 'sit' }] },
  '2fBot': { set: 'condo', o: { photo: false, hh: 11, mm: 40 }, cam: { x: -560, y: -560, z: 1.9 }, chars: [{ who: 'migsHome', x: -560, y: -120, s: 620, ex: 'soft', legs: 'sit', pose: 'phoneEar', hold: 'phone' }], lights: phoneGlow(-520, -520, 260) },

  // ---------- SEQ 3 · BEST FRIENDS LANG ----------
  '3a': { set: 'dagat', o: { bangka: false, sunX: 260 }, cam: { x: 0, y: -520, z: 1.05 }, chars: [
    { who: 'jun', x: -380, y: 160, s: 620, ex: 'happy', pose: 'point', look: 1 }, { who: 'bea', x: -120, y: 120, s: 560, ex: 'happy', pose: 'handMouth', look: 1 },
    { who: 'jana', x: 170, y: 140, s: 570, ex: 'happy', pose: 'waveBoth', look: -1 }, { who: 'migs', x: 400, y: 160, s: 610, ex: 'smile', look: -1 } ] },
  '3b': { set: 'dagat', o: { bangka: false, sunX: 260 }, cam: { x: 400, y: -500, z: 2.3 }, chars: [
    { who: 'migs', x: 400, y: 160, s: 610, ex: 'soft', look: 1 } ] },
  '3c': { set: 'bokeh', o: { seed: 9, cols: ['#7fa8ff', '#9a8fd0', '#5a7bd0'] }, cam: {}, ui: [{ x: 540, y: 960, w: 640, rot: -.02, screen: J([{ meta: 'MAR 3 · 1:12 AM' }, { text: 'goodnight migs 🌙' }, { me: true, text: 'goodnight jana' }], { draft: 'Jana, gusto kita|' }) }] },
  '3d': { set: 'dagat', o: { bangka: false, sunX: 0 }, cam: { x: 0, y: -460, z: 1.25 }, props: [{ y: 150, d: towel(0, 170, 720) }, { y: 159, d: seat(-130, 160, 560, 520, '#9a7048') }], chars: [
    { who: 'migs', x: -150, y: 160, s: 560, ex: 'worried', legs: 'sit', look: 1 }, { who: 'jana', x: 130, y: 160, s: 530, ex: 'smile', legs: 'sit', look: -.3 } ] },
  '3e': { set: 'dagat', o: { bangka: false, sunX: 0 }, cam: { x: 0, y: -560, z: 1.7 }, props: [{ y: 150, d: towel(0, 170, 720) }, { y: 159, d: seat(-130, 160, 560, 520, '#9a7048') }], chars: [
    { who: 'migs', x: -110, y: 160, s: 560, ex: 'stunned', legs: 'sit', look: 1 }, { who: 'jana', x: 80, y: 160, s: 530, ex: 'happy', legs: 'sit', look: -1, pose: 'hug', rot: -.12 } ],
    extra: hearts([[40, -760, 44]]) },
  '3f': { set: 'dagat', o: { bangka: false, sunX: 0 }, cam: { x: -130, y: -420, z: 2.6 }, chars: [
    { who: 'migs', x: -110, y: 160, s: 560, ex: 'soft', legs: 'sit', look: -.4, fx: ['tear1'] } ] },

  // ---------- SEQ 4 · ANG MENSAHE ----------
  '4a': { set: 'bokeh', o: { seed: 13, cols: ['#7fa8ff', '#ffd6e8', '#b39ddb'] }, cam: {}, ui: [{ x: 540, y: 960, w: 640, rot: .02, screen: J([{ meta: 'NOV 18 · 10:47 PM' }, { text: 'Migs' }, { text: 'may sasabihin ako. importante 🥺' }], { typing: true }) }] },
  '4b': { set: 'condo', o: { photo: false, hh: 10, mm: 48 }, cam: { x: -560, y: -600, z: 1.9 }, chars: [
    { who: 'migsHome', x: -560, y: -120, s: 620, ex: 'happy', legs: 'sit', pose: 'touchUp' } ], extra: hearts([[-400, -760, 50], [-700, -820, 36]]) },
  '4c': { set: 'bokeh', o: { seed: 17, cols: ['#7fa8ff', '#ffd6e8', '#b39ddb'] }, cam: {}, ui: [{ x: 540, y: 960, w: 640, rot: -.02, screen: J([{ meta: 'NOV 18 · 10:47 PM' }, { text: 'may sasabihin ako. importante 🥺' }, { text: 'SINAGOT KO NA SI PAULO!!! 😭💖' }, { text: 'ikaw una kong sinabihan hehe' }], { draft: 'Ako rin|' }) }], uiBefore: { at: .51, ui: [{ x: 540, y: 960, w: 640, rot: -.02, screen: J([{ meta: 'NOV 18 · 10:47 PM' }, { text: 'may sasabihin ako. importante 🥺' }], { draft: 'Ako rin|' }) }] } },
  '4d': { set: 'condo', o: { photo: false, hh: 10, mm: 49 }, cam: { x: -560, y: -580, z: 2.4 }, tint: '#5a68a0', chars: [
    { who: 'migsHome', x: -560, y: -120, s: 620, ex: 'stunned', legs: 'sit', pose: 'phoneFace', hold: 'phone2' } ], lights: phoneGlow(-560, -520, 300) },
  '4e': { set: 'bokeh', o: { seed: 19, stops: [[0, '#101624'], [1, '#06080e']], cols: ['#5a7bd0', '#3a4a80'] }, cam: {}, ui: [{ x: 540, y: 960, w: 640, rot: .02, screen: J([{ text: 'SINAGOT KO NA SI PAULO!!! 😭💖' }, { text: 'ikaw una kong sinabihan hehe' }, { me: true, text: "Congrats. Deserve mo 'yan." }, { sent: 'Sent' }]) }] },
  '4f': { set: 'condo', o: { photo: false, hh: 11, mm: 2 }, cam: { x: -560, y: -560, z: 1.5 }, tint: '#2a3050', chars: [
    { who: 'migsHome', x: -560, y: -120, s: 620, ex: 'closedSad', legs: 'sit', pose: 'hug' } ], vignette: .8 },

  // ---------- SEQ 5 · WALA NA ----------
  '5a': { set: 'kapihan', o: {}, cam: { x: 0, y: -500, z: 1.25 }, tint: '#c0b0b0', chars: [
    { who: 'migs', x: -330, y: 80, s: 620, ex: 'sad', legs: 'sit', look: 1 } ],
    props: [{ y: 79, d: seat(-330, 80, 620, 220, '#7a5232') }, { y: 60, d: (g) => { cupT(-90, -360)(g); } }, { y: 70, d: (g) => { line(g, 330, -280, 330, 70, INK, 8); rect(g, 230, -300, 200, 30, '#7a5232', INK, 4, 6); rect(g, 400, -620, 30, 320, '#7a5232', INK, 4); } }] },
  '5b': { set: 'campus', o: {}, cam: { x: 100, y: -480, z: 1.05 }, chars: [
    { who: 'pauloJ', x: 260, y: 120, s: 640, ex: 'happy', look: -1 }, { who: 'jana', x: 30, y: 120, s: 580, ex: 'happy', look: 1, pose: 'reach' },
    { who: 'migs', x: -380, y: 40, s: 560, ex: 'sad', look: 1 } ], extra: hearts([[150, -820, 40]]) },
  '5c': { set: 'street', o: { gate: false, trike: false, lampX: 600 }, cam: { x: 160, y: -500, z: 1.2 }, tint: '#4a5890', chars: [
    { who: 'migs', x: 250, y: -140, s: 560, ex: 'sad', legs: 'sit', look: 1 } ],
    props: [{ y: -300, d: car(-100, 120, '#3f6fb0', false) }] },

  // ---------- SEQ 6 · ANG TAGAL MO ----------
  '6a': { set: 'kusina', o: { party: true, day: false }, cam: { x: 0, y: -520, z: 1.05 }, chars: [
    { who: 'jun', x: -420, y: 120, s: 620, ex: 'happy', pose: 'waveBoth' }, { who: 'bea', x: -170, y: 100, s: 560, ex: 'happy', look: 1 },
    { who: 'janaParty', x: 120, y: 120, s: 570, ex: 'happy', look: 1, pose: 'handMouth' }, { who: 'migs', x: 380, y: 120, s: 610, ex: 'happy', look: -1 } ] },
  '6b': { set: 'kusina', o: { party: true, day: false }, cam: { x: 250, y: -620, z: 1.9 }, chars: [
    { who: 'janaParty', x: 120, y: 120, s: 570, ex: 'soft', look: 1 }, { who: 'migs', x: 380, y: 120, s: 610, ex: 'stunned', look: -1 } ] },
  '6c': { set: 'kusina', o: { party: true, day: false }, cam: { x: 380, y: -560, z: 3.0 }, chars: [
    { who: 'migs', x: 380, y: 120, s: 610, ex: 'laughcry', look: -1 } ] },

  // ---------- SEQ 7 · DELETE ----------
  '7a': { set: 'condo', o: { photo: false, hh: 1, mm: 14 }, cam: { x: -560, y: -560, z: 1.8 }, tint: '#4a5890', chars: [
    { who: 'migsHome', x: -560, y: -120, s: 620, ex: 'sad', legs: 'sit', pose: 'phoneFace', hold: 'phone2', fx: ['tear1'] } ],
    lights: phoneGlow(-560, -520, 280), extra: (g) => { curve(g, [[-630, -560], [-640, -400], [-590, -330]], '#fbfbf7', 5); curve(g, [[-490, -560], [-480, -400], [-530, -330]], '#fbfbf7', 5); } },
  '7b': { set: 'bokeh', o: { seed: 23, stops: [[0, '#1b1424'], [1, '#0c0a12']], cols: ['#b39ddb', '#7fa8ff'] }, cam: {}, ui: [{ x: 540, y: 960, w: 640, rot: .02, screen: playlist({ dialog: true, press: true }) }] },
  '7c': { set: 'street', o: { gate: false, trike: false, lampX: 600 }, cam: { x: 160, y: -560, z: .95 }, tint: '#4a5890', chars: [
    { who: 'migs', x: 250, y: -140, s: 560, ex: 'soft', legs: 'sit', look: 1 } ],
    props: [{ y: -300, d: car(-100, 120, '#3f6fb0', false) }], extra: ghost({ who: 'jana', x: 450, y: -140, s: 530, ex: 'happy', legs: 'sit', look: -1, alpha: .3 }) },
};

export const ORDER = ['1a', '1b', '2a', '2b', '2c', '2d', '2e', '2f', '3a', '3b', '3c', '3d', '3e', '3f', '4a', '4b', '4c', '4d', '4e', '4f', '5a', '5b', '5c', '6a', '6b', '6c', '7a', '7b', '7c'];

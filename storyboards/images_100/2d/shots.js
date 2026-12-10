// Shot list for "Isang Daang Araw" (≈3:00, 9:16). Each shot: set + set options (o), camera
// {x, y, z}, characters (x, y = feet, s = height px), optional phone UI / overlays / extras.
import { W, H, INK, FONT, drawChar, circ, ell, rect, line, curve, text, glow, lingrad, radgrad, poly, rng } from './gfx.js';

// ---------- helpers ----------
// dream look (screen space): warm pink-gold bloom + floating sparkles
const dream = (seed = 1, a = 1) => (g) => {
  g.save(); g.globalCompositeOperation = 'lighter'; g.globalAlpha = .35 * a; g.fillStyle = radgrad(g, 540, 900, 1100, [[0, '#ffd6e8'], [.6, '#ffc89a44'], [1, '#00000000']]); g.fillRect(0, 0, W, H); g.restore();
  const r = rng(seed); for (let i = 0; i < 60; i++) { const x = r() * W, y = r() * H, s = 3 + r() * 9; g.save(); g.globalAlpha = (.35 + r() * .5) * a; g.fillStyle = r() < .5 ? '#fff6d8' : '#ffd0e6';
    g.beginPath(); g.moveTo(x, y - s * 2); g.lineTo(x + s * .5, y - s * .5); g.lineTo(x + s * 2, y); g.lineTo(x + s * .5, y + s * .5); g.lineTo(x, y + s * 2); g.lineTo(x - s * .5, y + s * .5); g.lineTo(x - s * 2, y); g.lineTo(x - s * .5, y - s * .5); g.closePath(); g.fill(); g.restore(); }
};
// music notes / hearts floating (world space)
const hearts = (pts) => (g) => { for (const [x, y, s] of pts) text(g, '❤', x, y, s, '#e86a8a'); };
// coffee cup on a table, optional spill across a sketchbook (world space)
const sketchbook = (x, y, spill) => (g) => { g.save(); g.translate(x, y); g.rotate(-.06); rect(g, -150, -26, 300, 52, '#fbf7ef', INK, 5, 4); line(g, 0, -26, 0, 26, 'rgba(0,0,0,.25)', 3);
  for (let i = 0; i < 3; i++) curve(g, [[-120, -10 + i * 10], [-70, -18 + i * 10], [-30, -6 + i * 10]], '#8a8f99', 3);
  if (spill) { ell(g, 60, 0, 90, 22, '#7a4a24'); ell(g, 140, 6, 30, 10, '#7a4a24'); for (const [dx, r] of [[180, 8], [200, 5]]) circ(g, dx, 10, r, '#7a4a24'); } g.restore(); };
const cup = (x, y, tip) => (g) => { g.save(); g.translate(x, y); g.rotate(tip ? 1.2 : 0); rect(g, -30, -60, 60, 60, '#fbfbf7', INK, 5, 8); curve(g, [[30, -48], [52, -40], [30, -18]], INK, 5); ell(g, 0, -60, 30, 8, '#6a3a1a', INK, 3); g.restore();
  if (!tip) for (let i = 0; i < 2; i++) curve(g, [[x - 10 + i * 18, y - 80], [x - 22 + i * 18, y - 110], [x - 6 + i * 18, y - 140]], 'rgba(255,255,255,.7)', 4); };
// frying pan on the stove with adobo (burnt = black smoke)
const pan = (x, y, burnt) => (g) => { line(g, x + 110, y - 10, x + 260, y - 30, '#2b2b2b', 16); ell(g, x, y, 130, 34, '#2b2b2b', INK, 5); ell(g, x, y - 6, 110, 24, burnt ? '#1e1410' : '#6a3a1a');
  if (!burnt) for (let i = 0; i < 6; i++) ell(g, x - 70 + i * 28, y - 10, 16, 9, '#8a4a22', INK, 2);
  for (let i = 0; i < 4; i++) { const c = burnt ? `rgba(60,60,60,${.55 - i * .1})` : 'rgba(255,255,255,.45)'; circ(g, x - 30 + i * 25 + Math.sin(i) * 20, y - 90 - i * 90, burnt ? 50 + i * 24 : 18 + i * 6, c); } };
// bills + calculator on a table (world space)
const bills = (x, y) => (g) => { for (const [dx, r, c] of [[-120, -.1, '#fbfbf7'], [0, .05, '#fff3c4'], [120, -.04, '#e8f0fb']]) { g.save(); g.translate(x + dx, y); g.rotate(r); rect(g, -60, -14, 120, 28, c, INK, 3, 3); g.restore(); }
  text(g, 'MERALCO', x - 120, y - 4, 16, '#e8742c', { w: 900 }); };
// potted plants (world space) + water arc from a can held at (cx, cy)
const plants = (x0, n = 4, bloom = 0) => (g) => { for (let i = 0; i < n; i++) { const x = x0 + i * 190; poly(g, [[x - 60, -120], [x + 60, -120], [x + 45, 0], [x - 45, 0]], '#c0603f', INK, 5);
  for (const a of [-.9, -.4, 0, .4, .9]) { g.save(); g.translate(x, -120); g.rotate(a); ell(g, 0, -80, 22, 70, '#4f8a4a', INK, 4); g.restore(); }
  if (i < bloom) for (const [dx, dy] of [[-30, -200], [30, -230], [0, -260]]) { circ(g, x + dx, dy, 22, ['#f2c94c', '#ff8fb0', '#fbfbf7'][i % 3], INK, 3); circ(g, x + dx, dy, 8, '#e8742c'); } } };
const can = (cx, cy, water = true) => (g) => { rect(g, cx - 60, cy - 60, 120, 100, '#5fae6e', INK, 5, 14); line(g, cx + 60, cy - 30, cx + 150, cy - 80, '#5fae6e', 16); line(g, cx + 60, cy - 30, cx + 150, cy - 80, INK, 4);
  if (water) for (let i = 0; i < 6; i++) curve(g, [[cx + 155, cy - 82], [cx + 220 + i * 8, cy - 60], [cx + 240 + i * 12, cy + 80]], 'rgba(140,200,255,.75)', 4); };
// blanket over someone sitting up in bed (world space)
const blanket = (x0, w, y = -470) => (g) => { rect(g, x0, y, w, 200, '#e8c7d8', INK, 6, 30); for (let i = 0; i < 5; i++) line(g, x0 + 80 + i * w / 5, y + 30, x0 + 130 + i * w / 5, y + 170, 'rgba(0,0,0,.08)', 6); };
// notebook page (screen space)
const notebook = (title, rows, o = {}) => (g) => { g.save(); g.translate(540, 980); g.rotate(o.rot ?? -.03);
  rect(g, -420, -640, 840, 1280, '#fbf7ea', INK, 8, 18); for (let y = -480; y < 600; y += 64) line(g, -380, y, 380, y, '#cfe0ef', 3); line(g, -300, -640, -300, 640, '#f0a8a8', 3);
  for (let i = 0; i < 10; i++) circ(g, -380, -560 + i * 120, 14, '#2b2b2b');
  if (title) text(g, title, 30, -560, 76, '#2b3a6a', { w: 800, font: 'Georgia, serif' });
  rows.forEach((r, i) => { text(g, r.d, -270, -400 + i * 128, 44, '#c0392b', { w: 800, align: 'left', font: 'Georgia, serif' }); text(g, r.t, -100, -400 + i * 128, 46, '#2b3a6a', { w: 600, align: 'left', font: 'Georgia, serif' }); if (r.done) text(g, '✓', 330, -400 + i * 128, 60, '#3f8a4a', { w: 900 }); });
  if (o.pen) { g.save(); g.translate(o.pen[0], o.pen[1]); g.rotate(.7); rect(g, -18, -260, 36, 260, '#2f6fd6', INK, 5, 8); poly(g, [[-18, 0], [18, 0], [0, 40]], '#f3e2d2', INK, 4); g.restore(); }
  if (o.tear) ell(g, o.tear[0], o.tear[1], 34, 26, 'rgba(120,160,210,.25)', 'rgba(120,160,210,.4)', 3);
  g.restore(); };
const ROWS = [{ d: 'Day 1', t: 'Magluto ng adobo' }, { d: 'Day 12', t: 'Magbayad ng kuryente' }, { d: 'Day 30', t: 'Diligan ang mga halaman' }, { d: 'Day 45', t: 'Matulog nang mag-isa' }, { d: 'Day 60', t: 'Mamalengke' }, { d: 'Day 87', t: '...' }];
// sticky "DAY n" tab in a corner (screen space)
const day = (n, col = '#f7d26a') => (g) => { g.save(); g.translate(150, 230); g.rotate(-.06); rect(g, -110, -60, 220, 120, col, INK, 6, 6); text(g, 'DAY', 0, -24, 34, '#6a5a30', { w: 800 }); text(g, String(n), 0, 22, 56, '#c0392b', { w: 900 }); g.restore(); };
// phone screens
const folder = (g, w, h) => { rect(g, 0, 0, w, h, '#f5f5f7'); text(g, '‹ Files', w * .1, h * .05, w * .045, '#2f6fd6', { w: 600, align: 'left' }); text(g, '📁 Kapag nagising ka na', w * .07, h * .11, w * .06, '#111', { w: 800, align: 'left', maxW: w * .86 });
  text(g, '100 videos · mula kay Carla ❤', w * .07, h * .155, w * .04, '#888', { w: 500, align: 'left' });
  const s = w / 3; for (let i = 0; i < 15; i++) { const x = (i % 3) * s, y = h * .19 + Math.floor(i / 3) * s * 1.05; rect(g, x + 4, y + 4, s - 8, s - 8, ['#f6d3c0', '#f2e2b8', '#e8cfe0'][i % 3]);
    g.save(); g.beginPath(); g.rect(x + 4, y + 4, s - 8, s - 8); g.clip(); drawChar(g, { who: 'carlaSick', x: x + s / 2, y: y + s * 1.35, s: s * 1.3, ex: i % 4 ? 'smile' : 'happy', shadow: false }); g.restore();
    rect(g, x + 10, y + s - 40, s * .5, 28, 'rgba(0,0,0,.55)', null, 0, 8); text(g, 'Day ' + (101 + i), x + 10 + s * .25, y + s - 26, w * .032, '#fff', { w: 700 }); }
};
const vmsg = (ex = 'smile', tear = true) => (g, w, h) => { g.fillStyle = lingrad(g, 0, 0, 0, h, [[0, '#f6d8b8'], [1, '#d9a878']]); g.fillRect(0, 0, w, h);
  g.save(); g.beginPath(); g.rect(0, 0, w, h); g.clip(); glow(g, w * .7, h * .2, w * .7, '#fff2c8', .6); drawChar(g, { who: 'carlaSick', x: w / 2, y: h * 1.05, s: h * .95, ex, fx: tear ? ['tear1'] : [], pose: 'wave', shadow: false }); g.restore();
  rect(g, 0, 0, w, h * .08, 'rgba(0,0,0,.35)'); text(g, 'Day 101.mp4', w / 2, h * .04, w * .045, '#fff', { w: 700 });
  rect(g, w * .08, h * .93, w * .84, 8, 'rgba(255,255,255,.4)', null, 0, 4); rect(g, w * .08, h * .93, w * .3, 8, '#fff', null, 0, 4); circ(g, w * .38, h * .93 + 4, 14, '#fff'); };
const lockscreen = (g, w, h) => { g.fillStyle = lingrad(g, 0, 0, 0, h, [[0, '#2b2440'], [1, '#14121c']]); g.fillRect(0, 0, w, h); text(g, '6:12', w / 2, h * .2, w * .22, '#fff', { w: 300 });
  rect(g, w * .06, h * .34, w * .88, h * .12, 'rgba(255,255,255,.16)', null, 0, w * .05); text(g, '📁 Files', w * .12, h * .37, w * .04, '#ddd', { w: 700, align: 'left' }); text(g, '"Kapag nagising ka na" · 100 videos', w * .12, h * .42, w * .042, '#fff', { w: 600, align: 'left', maxW: w * .78 }); };

export const SHOTS = {
  // ---------- SEQ 1 · HOOK: ANG PANAGINIP ----------
  '1a': { set: 'kusina', o: { hh: 11, mm: 0 }, cam: { x: 0, y: -560, z: 1.35 }, tint: '#c8b0e0', chars: [
    { who: 'paoHome', x: -110, y: 80, s: 640, ex: 'smile', pose: 'waveBoth', look: 1, rot: .06 }, { who: 'carlaHome', x: 110, y: 80, s: 590, ex: 'happy', pose: 'waveBoth', look: -1, rot: -.06 } ],
    extra: hearts([[-20, -760, 60], [90, -840, 44]]), overlay: dream(3) },
  '1b': { set: 'bedroom', o: {}, cam: { x: -560, y: -560, z: 1.4 }, warm: true, chars: [
    { who: 'paoHome', x: -300, y: -330, s: 560, ex: 'sad', legs: 'sit', look: -1 } ],
    props: [{ y: -290, d: blanket(-1460, 1100) }], lights: (g) => glow(g, 200, -1100, 700, '#fff2c8', .4) },

  // ---------- SEQ 2 · ANG SIMULA ----------
  '2a': { set: 'kapihan', o: {}, cam: { x: 0, y: -520, z: 1.25 }, chars: [
    { who: 'pao', x: -330, y: 120, s: 640, ex: 'shock', pose: 'dropCup', fx: ['sweat'] }, { who: 'carla', x: 320, y: 80, s: 580, ex: 'stunned', legs: 'sit', look: -1 } ],
    props: [{ y: 60, d: (g) => { sketchbook(40, -372, true)(g); cup(-200, -360, true)(g); } }] },
  '2b': { set: 'kapihan', o: {}, cam: { x: 300, y: -400, z: 2.3 }, chars: [
    { who: 'carla', x: 320, y: 80, s: 580, ex: 'happy', legs: 'sit', look: -1, pose: 'holdHigh' } ],
    extra: (g) => { g.save(); g.translate(320, -440); g.rotate(-.1); rect(g, -150, -30, 300, 60, '#fbf7ef', INK, 5, 4); ell(g, 40, 0, 90, 22, '#7a4a24'); circ(g, -60, -6, 18, '#7a4a24'); g.restore(); } },
  '2c': { set: 'street', o: { gate: false, trike: false }, rain: true, cam: { x: 0, y: -560, z: 1.45 }, chars: [
    { who: 'pao', x: -110, y: 60, s: 640, ex: 'happy', look: 1, pose: 'holdUmb', hold: 'umbrella' }, { who: 'carla', x: 120, y: 60, s: 580, ex: 'happy', look: -1 } ] },
  '2d': { set: 'kusina', o: { hh: 11, mm: 30 }, cam: { x: 0, y: -520, z: 1.15 }, chars: [
    { who: 'paoHome', x: -170, y: 80, s: 640, ex: 'happy', pose: 'waveBoth', look: 1 }, { who: 'carlaHome', x: 170, y: 80, s: 590, ex: 'happy', pose: 'waveBoth', look: -1 } ],
    extra: hearts([[0, -820, 50]]) },
  '2e': { set: 'yard', o: {}, cam: { x: -200, y: -520, z: 1.05 }, chars: [
    { who: 'paoWed', x: -330, y: 120, s: 640, ex: 'happy', look: 1, pose: 'hold' }, { who: 'carlaWed', x: -70, y: 120, s: 590, ex: 'happy', look: -1, pose: 'hold', hold: 'flower' } ],
    props: [{ y: 140, d: (g) => { for (const sx of [-1, 1]) line(g, -200 + sx * 360, 140, -200 + sx * 360, -900, '#7a5232', 18); curve(g, [[-560, -900], [-200, -1180], [160, -900]], '#7a5232', 18);
      const r = rng(9); for (let i = 0; i < 40; i++) { const a = Math.PI * (i / 39); const x = -200 - Math.cos(a) * 360 + (r() - .5) * 60, y = -900 - Math.sin(a) * 280 + (r() - .5) * 60; circ(g, x, y, 22 + r() * 14, ['#fbfbf7', '#ffc0d0', '#f7d26a'][i % 3], INK, 3); }
      for (let i = 0; i < 6; i++) circ(g, -900 + i * 90, 60 + (i % 2) * 30, 0); } }],
    extra: (g) => { for (let i = 0; i < 14; i++) { circ(g, -1100 + i * 160, -1260 + Math.sin(i) * 40, 12, '#fff4c8'); } } , lights: (g) => { for (let i = 0; i < 14; i++) glow(g, -1100 + i * 160, -1260 + Math.sin(i) * 40, 60, '#ffe7a8', .6); } },
  '2f': { set: 'bedroom', o: {}, cam: { x: -640, y: -640, z: 1.35 }, tint: '#7f88c0', chars: [
    { who: 'carlaHome', x: -480, y: -470, s: 540, ex: 'closedSad', rot: -Math.PI / 2, shadow: false }, { who: 'paoHome', x: -330, y: -330, s: 560, ex: 'soft', legs: 'sit', look: -1 } ],
    props: [{ y: -400, d: blanket(-860, 440, -540) }], lights: (g) => glow(g, -700, -900, 500, '#c8d4ff', .3) },

  // ---------- SEQ 3 · ANG BALITA ----------
  '3a': { set: 'hospital', o: { sign: 'ONCOLOGY' }, cam: { x: -60, y: -520, z: 1.25 }, chars: [
    { who: 'doktor', x: -260, y: 80, s: 640, ex: 'sad', look: 1, pose: 'pat' }, { who: 'carla', x: 170, y: 80, s: 580, ex: 'stunned', look: -1 } ] },
  '3b': { set: 'hospital', o: { sign: 'ONCOLOGY' }, cam: { x: -1100, y: -440, z: 1.7 }, chars: [
    { who: 'carla', x: -1100, y: 80, s: 580, ex: 'sob', legs: 'sit', pose: 'handsMouth' } ] },
  '3c': { set: 'bokeh', o: { seed: 12, stops: [[0, '#f2e6cf'], [1, '#d9c6a3']], cols: ['#fff2c8', '#ffd6b0', '#f8e8d0'] }, cam: {}, overlay: notebook('Isang Daang Araw', [], { pen: [280, 120] }) },
  '3d': { set: 'bokeh', o: { seed: 13, stops: [[0, '#f2e6cf'], [1, '#d9c6a3']], cols: ['#fff2c8', '#ffd6b0', '#f8e8d0'] }, cam: {}, overlay: notebook('Para kay Paolo ❤', ROWS, { rot: .02, tear: [120, 380] }) },

  // ---------- SEQ 4 · ARAW-ARAW ----------
  '4a': { set: 'kusina', o: { day: true }, cam: { x: -650, y: -560, z: 1.3 }, chars: [
    { who: 'paoHome', x: -820, y: 60, s: 640, ex: 'shock', pose: 'hold', hold: 'ladle', fx: ['sweat'] }, { who: 'carlaHome', x: -400, y: 80, s: 590, ex: 'happy', look: -1, pose: 'handMouth' } ],
    props: [{ y: -590, d: pan(-1000, -640, true) }], overlay: day(1) },
  '4b': { set: 'bahay', o: {}, cam: { x: -200, y: -480, z: 1.3 }, chars: [
    { who: 'paoHome', x: -400, y: 60, s: 640, ex: 'worried', legs: 'sit', pose: 'phoneFace', hold: 'phone2' }, { who: 'carlaHome', x: -60, y: 60, s: 590, ex: 'smile', look: -1, pose: 'point' } ],
    props: [{ y: 90, d: (g) => { rect(g, -560, -250, 440, 26, '#8a5a2b', INK, 4); for (const x of [-540, -140]) line(g, x, -224, x, 60, INK, 8); bills(-340, -270)(g); } }], overlay: day(12) },
  '4c': { set: 'yard', o: {}, cam: { x: 200, y: -460, z: 1.2 }, chars: [
    { who: 'paoHome', x: -60, y: 80, s: 640, ex: 'smile', pose: 'hold' }, { who: 'carlaHome', x: -380, y: 60, s: 590, ex: 'happy', look: 1, pose: 'point' } ],
    props: [{ y: 100, d: plants(240, 4, 0) }, { y: 120, d: can(70, -300) }], overlay: day(30) },
  '4d': { set: 'bedroom', o: {}, cam: { x: -520, y: -520, z: 1.2 }, tint: '#7f88c0', chars: [
    { who: 'paoHome', x: -780, y: -340, s: 540, ex: 'worried', legs: 'sit', look: 1 }, { who: 'carlaHome', x: -170, y: 80, s: 590, ex: 'soft', look: -1, pose: 'wave' } ],
    props: [{ y: -290, d: blanket(-1460, 1100) }], overlay: day(45) },
  '4e': { set: 'kusina', o: { day: true }, cam: { x: -300, y: -540, z: 1.3 }, chars: [
    { who: 'paoHome', x: -560, y: 60, s: 640, ex: 'happy', pose: 'hold', hold: 'bag' }, { who: 'carlaHome', x: -100, y: 100, s: 570, ex: 'tired', look: -1, pose: 'handChest' } ],
    overlay: day(60) },
  '4f': { set: 'bahay', o: { night: true }, cam: { x: -200, y: -560, z: 1.9 }, tint: '#6a70a8', chars: [
    { who: 'carlaSick', x: -200, y: 60, s: 560, ex: 'soft', legs: 'sit', pose: 'phoneFace', hold: 'phone2', fx: ['tear1'] } ],
    lights: (g) => glow(g, -200, -440, 300, '#bcd8ff', .6), extra: (g) => { circ(g, -150, -520, 10, '#e74c3c'); } },

  // ---------- SEQ 5 · ANG TOTOO ----------
  '5a': { set: 'bedroom', o: {}, cam: { x: -500, y: -500, z: 1.3 }, chars: [
    { who: 'carlaSick', x: -720, y: -340, s: 540, ex: 'soft', legs: 'sit', look: 1 }, { who: 'paoHome', x: -300, y: 120, s: 620, ex: 'cry', legs: 'kneel', look: -1, pose: 'reach', flip: true } ],
    props: [{ y: -290, d: blanket(-1460, 1100) }, { y: -400, d: (g) => { for (let i = 0; i < 3; i++) rect(g, 330 + i * 40, -640, 30, 60, ['#fbfbf7', '#f2c94c', '#e8806a'][i], INK, 3, 6); } }], overlay: day(87, '#f0b8a8') },
  '5b': { set: 'bedroom', o: {}, cam: { x: -720, y: -720, z: 2.4 }, chars: [
    { who: 'carlaSick', x: -720, y: -340, s: 540, ex: 'cry', legs: 'sit', look: 1, fx: ['tear1'] } ],
    props: [{ y: -290, d: blanket(-1460, 1100) }], lights: (g) => glow(g, -700, -800, 400, '#ffe2b0', .35) },
  '5c': { set: 'bokeh', o: { seed: 31, stops: [[0, '#1b2440'], [1, '#0c1020']], cols: ['#7fa8ff', '#b39ddb', '#9fc3e0'] }, cam: {}, rain: true,
    overlay: (g) => { // hands: his holds hers on the blanket
      rect(g, 0, 1150, W, 770, '#e8c7d8'); for (let i = 0; i < 6; i++) line(g, i * 200, 1200, i * 200 + 80, 1900, 'rgba(0,0,0,.06)', 10);
      g.save(); g.translate(560, 1360); g.rotate(-.2); rect(g, -500, -80, 420, 160, '#f2c2b0', INK, 8, 60); ell(g, -60, 0, 120, 90, '#f3e2d2', INK, 8); g.restore();
      g.save(); g.translate(600, 1300); g.rotate(.3); rect(g, 60, -90, 500, 180, '#3d4250', INK, 8, 60); ell(g, 10, 0, 140, 105, '#ecd2b8', INK, 8); for (let i = 0; i < 4; i++) ell(g, -90, -60 + i * 40, 40, 20, '#ecd2b8', INK, 6); g.restore();
      day(100, '#c8d4f0')(g); } },
  '5d': { set: 'street', o: { gate: false, trike: false }, rain: true, cam: { x: 0, y: -560, z: 1.2 }, tint: '#5a68a0', chars: [],
    props: [{ y: 80, d: (g) => { g.save(); g.translate(60, 40); g.rotate(.5); curve(g, [[-160, 0], [0, -90], [160, 0]], '#9fb7d0', 10); poly(g, [[-160, 0], [0, -90], [160, 0]], '#8fa8d0', INK, 5); line(g, 0, -90, 0, 120, INK, 6); g.restore(); } }] },

  // ---------- SEQ 6 · DAY 101 ----------
  '6a': { set: 'kusina', o: { day: true }, cam: { x: -650, y: -560, z: 1.3 }, chars: [
    { who: 'paoHome', x: -820, y: 60, s: 640, ex: 'sad', pose: 'hold', hold: 'ladle' } ],
    props: [{ y: -590, d: pan(-1000, -640, false) }], lights: (g) => glow(g, 560, -1100, 700, '#fff2c8', .5), overlay: day(101, '#cfe8c8') },
  '6b': { set: 'yard', o: {}, cam: { x: 200, y: -460, z: 1.2 }, chars: [
    { who: 'paoHome', x: -60, y: 80, s: 640, ex: 'soft', pose: 'hold' } ],
    props: [{ y: 100, d: plants(240, 4, 3) }, { y: 120, d: can(70, -300) }] },
  '6c': { set: 'bokeh', o: { seed: 41, stops: [[0, '#2a2018'], [1, '#14100c']], cols: ['#ffcf7a', '#ffb3c8', '#ffe0a0'] }, cam: {}, ui: [{ x: 540, y: 960, w: 640, rot: -.02, screen: folder }] },
  '6d': { set: 'bokeh', o: { seed: 44, stops: [[0, '#3a2a20'], [1, '#1a120c']], cols: ['#ffcf7a', '#ffb3c8', '#ffe0a0'] }, cam: {}, ui: [{ x: 540, y: 960, w: 640, rot: .02, screen: vmsg('smile') }] },
  '6e': { set: 'bahay', o: {}, cam: { x: -200, y: -420, z: 2.1 }, chars: [
    { who: 'paoHome', x: -200, y: 60, s: 640, ex: 'laughcry', legs: 'sit', pose: 'phoneFace', hold: 'phone2', fx: ['tear1'] } ],
    lights: (g) => glow(g, -200, -500, 300, '#ffe2b0', .55) },

  // ---------- SEQ 7 · PANAGINIP ----------
  '7a': { set: 'bedroom', o: {}, cam: { x: -760, y: -640, z: 1.6 }, tint: '#6a70a8', chars: [
    { who: 'paoHome', x: -480, y: -470, s: 560, ex: 'smile', rot: -Math.PI / 2, shadow: false, hold: 'phone2', pose: 'hug' } ],
    props: [{ y: -400, d: blanket(-860, 440, -540) }], lights: (g) => glow(g, -700, -560, 400, '#ffd0e6', .45), overlay: dream(7, .6) },
  '7b': { set: 'kusina', o: { hh: 11, mm: 0 }, cam: { x: 0, y: -700, z: .95 }, tint: '#c8b0e0', chars: [
    { who: 'paoHome', x: -150, y: 80, s: 640, ex: 'happy', pose: 'hug', look: 1 }, { who: 'carlaHome', x: 130, y: 80, s: 590, ex: 'happy', pose: 'hug', look: -1, flip: true } ],
    extra: hearts([[-20, -760, 60], [90, -840, 44], [-160, -900, 36]]), overlay: dream(9) },
  '7c': { set: 'dagat', o: { bangka: false, sunX: 0 }, cam: { x: 0, y: -620, z: .9 }, chars: [
    { who: 'paoHome', x: -120, y: 260, s: 560, ex: 'soft', look: .3 } ],
    extra: (g) => { g.save(); g.globalAlpha = .28; g.filter = 'sepia(.6) brightness(1.2)'; drawChar(g, { who: 'carlaHome', x: 150, y: 220, s: 520, ex: 'happy', look: -1, shadow: false }); g.restore(); }, overlay: dream(11, .5) },
};

export const ORDER = ['1a', '1b', '2a', '2b', '2c', '2d', '2e', '2f', '3a', '3b', '3c', '3d', '4a', '4b', '4c', '4d', '4e', '4f', '5a', '5b', '5c', '5d', '6a', '6b', '6c', '6d', '6e', '7a', '7b', '7c'];

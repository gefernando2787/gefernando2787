// Shot list for "Kumpleto" (≈3:00, 9:16). Each shot: set + set options (o), camera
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
// ----- family photo pieces -----
// framed portrait (head and shoulders) centred at (cx, cy), frame width w; works in screen or world space
const portrait = (g, cx, cy, w, who, ex = 'smile') => { const h = w * 1.25; g.save(); g.shadowColor = 'rgba(0,0,0,.3)'; g.shadowBlur = w * .08; rect(g, cx - w / 2, cy - h / 2, w, h, '#6b4426', INK, Math.max(2, w * .025), w * .03); g.shadowBlur = 0;
  const p = w * .09; rect(g, cx - w / 2 + p, cy - h / 2 + p, w - 2 * p, h - 2 * p, '#e8d6a8'); g.beginPath(); g.rect(cx - w / 2 + p, cy - h / 2 + p, w - 2 * p, h - 2 * p); g.clip();
  drawChar(g, { who, x: cx, y: cy + w * 1.55, s: w * 2.3, ex, shadow: false }); g.restore(); };
const YEARS = {
  1996: { stamp: "'96 12 24", fade: .28, ppl: [['tatayR', .19, 1.02, .84, 'laughcry', { pose: 'waveBoth' }], ['lolaI', .5, .95, .62, 'happy', { legs: 'sit' }], ['nanayL', .76, .95, .64, 'happy', { legs: 'sit' }],
    ['joyKid', .35, 1.1, .5, 'happy'], ['benKid', .57, 1.12, .48, 'wacky'], ['piaKid', .86, 1.12, .42, 'happy', { pose: 'waveBoth' }]] },
  1999: { stamp: "'99 12 24", fade: .24, ppl: [['tatayR', .19, 1.02, .84, 'happy'], ['lolaI', .5, .95, .62, 'smile', { legs: 'sit' }], ['nanayL', .76, .95, .64, 'happy', { legs: 'sit' }],
    ['joyKid', .35, 1.08, .58, 'happy'], ['benKid', .57, 1.1, .56, 'happy', { pose: 'waveBoth' }], ['piaKid', .86, 1.1, .5, 'wacky']] },
  2003: { stamp: "'03 12 24", fade: .2, ppl: [['tatayR', .17, 1.02, .84, 'happy', { pose: 'waveBoth' }], ['lolaI', .5, .95, .6, 'smile', { legs: 'sit' }], ['nanayL', .76, .95, .64, 'smile', { legs: 'sit' }],
    ['joy', .34, 1.12, .72, 'smile'], ['ben', .58, 1.14, .74, 'tired'], ['pia', .87, 1.14, .66, 'happy']] },
  2008: { stamp: "'08 12 24", fade: .14, ppl: [['tatayR2', .17, 1.02, .84, 'soft'], ['@lolaI', .5, .6, .16], ['nanayL2', .76, .95, .64, 'soft', { legs: 'sit' }],
    ['joy', .34, 1.12, .78, 'soft'], ['ben', .58, 1.14, .8, 'soft'], ['pia', .87, 1.14, .74, 'soft']] },
  2014: { stamp: "'14 12 24", fade: .1, ppl: [['tatayR2', .17, 1.02, .84, 'happy'], ['@lolaI', .5, .6, .16], ['nanayL2', .76, .95, .64, 'happy', { legs: 'sit' }],
    ['joy', .34, 1.12, .8, 'happy'], ['ben', .58, 1.14, .84, 'smile'], ['pia', .87, 1.14, .78, 'happy']] },
  2019: { stamp: "'19 12 24", fade: .06, ppl: [['@lolaI', .3, .6, .15], ['tatayR3', .52, .95, .62, 'soft', { legs: 'sit' }], ['@nanayL2', .76, .6, .15],
    ['joy', .22, 1.14, .8, 'sad'], ['ben', .5, 1.16, .84, 'soft'], ['pia', .8, 1.14, .78, 'sad']] },
  2026: { stamp: "'26 12 24", fade: 0, ppl: [['@lolaI', .28, .42, .13], ['@nanayL2', .5, .42, .13], ['@tatayR3', .72, .42, .13],
    ['joy', .25, .95, .64, 'soft', { legs: 'sit' }], ['ben', .5, .95, .66, 'soft', { legs: 'sit' }], ['pia', .75, .95, .62, 'smile', { legs: 'sit' }]] },
};
// one yearly photo (landscape print) centred at (cx, cy), width w
const famPhoto = (g, cx, cy, w, year, rot = 0, o = {}) => { const Y = YEARS[year], h = w * .78, b = w * .045; g.save(); g.translate(cx, cy); g.rotate(rot);
  g.shadowColor = 'rgba(0,0,0,.4)'; g.shadowBlur = w * .04; rect(g, -w / 2, -h / 2, w, h, '#fbf8ef', null, 0, 4); g.shadowBlur = 0;
  const iw = w - 2 * b, ih = h - 2 * b - (o.caption ? w * .07 : 0), x0 = -w / 2 + b, y0 = -h / 2 + b; g.save(); g.beginPath(); g.rect(x0, y0, iw, ih); g.clip();
  g.fillStyle = year >= 2019 ? '#d9ccb6' : '#f2e2c0'; g.fillRect(x0, y0, iw, ih); rect(g, x0, y0 + ih * .78, iw, ih * .22, '#a8784a');
  rect(g, x0 + iw * .7, y0 + ih * .04, iw * .22, ih * .3, 'rgba(255,248,230,.5)', '#7a5230', 3); text(g, '★', x0 + iw * .81, y0 + ih * .19, ih * .18, '#f2c94c');
  if (year < 2019) { poly(g, [[x0 + iw * .06, y0 + ih * .1], [x0 - iw * .04, y0 + ih * .7], [x0 + iw * .16, y0 + ih * .7]], '#3f8a4a', INK, 3); }
  rect(g, x0 + iw * .08, y0 + ih * .48, iw * .84, ih * .38, '#8a3a3a', INK, 3, 14); rect(g, x0 + iw * .12, y0 + ih * .72, iw * .76, ih * .14, '#a04646', INK, 3, 8);
  for (const [who, xf, yf, sf, ex, ex2] of Y.ppl) {
    if (who[0] === '@') { portrait(g, x0 + iw * xf, y0 + ih * yf, ih * sf * 1.6, who.slice(1)); continue; }
    drawChar(g, { who, x: x0 + iw * xf, y: y0 + ih * yf, s: ih * sf, ex, shadow: false, ...(ex2 || {}) }); }
  if (o.flash) glow(g, x0 + iw * .5, y0 + ih * .4, iw * .8, '#ffffff', .35);
  g.fillStyle = `rgba(255,200,120,${Y.fade})`; g.fillRect(x0, y0, iw, ih); g.restore();
  text(g, Y.stamp, x0 + iw * .97, y0 + ih * .93, w * .045, '#ff8a1e', { w: 700, align: 'right', font: 'monospace' });
  if (o.caption) text(g, o.caption, 0, h / 2 - b - w * .035, w * .04, '#4a3a2a', { w: 600 });
  g.restore(); };
const desk = (g) => { g.fillStyle = lingrad(g, 0, 0, 0, H, [[0, '#7a4e2e'], [1, '#5a3820']]); g.fillRect(0, 0, W, H); for (let y = 60; y < H; y += 110) line(g, 0, y, W, y + 16, 'rgba(0,0,0,.12)', 4); glow(g, 300, 260, 900, '#ffd89a', .3); };
const photoInsert = (year, rot, o = {}) => ({ set: 'bokeh', o: { seed: year % 97, stops: [[0, '#3a2a1a'], [1, '#1a120a']], cols: ['#ffd27a', '#e8574a', '#f2c94c'] }, cam: {},
  overlay: (g) => { desk(g); if (o.under) famPhoto(g, 560, 900, 900, o.under, -.08); famPhoto(g, 540, 960, 960, year, rot, o); } });
// back of a photo with Tatay's handwriting
const photoBack = (g) => { desk(g); famPhoto(g, 600, 700, 860, 1996, .1); g.save(); g.translate(520, 1150); g.rotate(-.05); g.shadowColor = 'rgba(0,0,0,.4)'; g.shadowBlur = 30; rect(g, -430, -330, 860, 660, '#f4eedc', null, 0, 4); g.shadowBlur = 0;
  for (let i = 0; i < 6; i++) line(g, -380, -180 + i * 90, 380, -180 + i * 90, 'rgba(0,0,0,.06)', 3);
  text(g, 'Pasko 1996', 0, -150, 80, '#2a3a7a', { w: 500, font: 'cursive' }); text(g, 'Anim kami.', 0, -20, 70, '#2a3a7a', { w: 500, font: 'cursive' }); text(g, 'Kumpleto ❤', 0, 110, 80, '#2a3a7a', { w: 600, font: 'cursive' }); text(g, '– Tatay', 220, 230, 44, '#2a3a7a', { w: 500, font: 'cursive' }); g.restore(); };
// Tatay's letter
const letter = (g) => { desk(g); g.save(); g.translate(540, 960); g.rotate(.02); g.shadowColor = 'rgba(0,0,0,.4)'; g.shadowBlur = 30; rect(g, -440, -760, 880, 1520, '#fbf7ea', null, 0, 6); g.shadowBlur = 0;
  for (let i = 0; i < 20; i++) line(g, -400, -640 + i * 68, 400, -640 + i * 68, '#c8d8e8', 2);
  const L = ['Mga anak,', '', 'Noong bata ako, isang litrato lang', 'ang meron ako ng buong pamilya ko.', 'Kupas na. Hindi ko na maalala', 'ang boses nila.', '', 'Kaya taon-taon, pinipilit ko kayo.', 'Hindi para bilangin kung sino', 'ang nawala… kundi para makita n\'yo', 'kung gaano kayo kamahal ng bawat', 'isa sa litrato.', '', 'Huwag kayong titigil. Hangga\'t', 'magkakasama kayong tatlo,', 'kumpleto pa rin tayo.', '', '– Tatay ❤'];
  L.forEach((l, i) => text(g, l, -380, -660 + i * 68, 40, '#2a3a7a', { w: 500, align: 'left', font: 'cursive' })); g.restore(); };
// 2021 video call on a laptop
const videoCall = (g) => { desk(g); g.save(); g.translate(540, 900); rect(g, -500, -420, 1000, 660, '#2b2b30', INK, 6, 24); rect(g, -470, -390, 940, 600, '#111');
  const tiles = [['tatayR3', '#f2e2c0', true], ['joy', '#d8e8f0'], ['ben', '#e8e0d0'], ['pia', '#f0dce4']];
  tiles.forEach(([who, bg, home], i) => { const x = -465 + (i % 2) * 470, y = -385 + Math.floor(i / 2) * 297; rect(g, x, y, 460, 290, bg); g.save(); g.beginPath(); g.rect(x, y, 460, 290); g.clip();
    if (home) { text(g, '★', x + 380, y + 70, 70, '#f2c94c'); rect(g, x + 20, y + 170, 420, 120, '#8a3a3a', INK, 3, 14); }
    drawChar(g, { who, x: x + 230, y: y + 560, s: 560, ex: i ? 'smile' : 'soft', shadow: false, pose: i === 2 ? 'wave' : undefined }); g.restore();
    rect(g, x + 10, y + 250, 120, 30, 'rgba(0,0,0,.5)', null, 0, 6); text(g, ['Tatay', 'Joy', 'Ben', 'Pia'][i], x + 70, y + 266, 20, '#fff', { w: 700 }); });
  poly(g, [[-560, 240], [560, 240], [640, 300], [-640, 300]], '#9a9aa2', INK, 5); text(g, '📸 Pasko 2021', 0, -450, 44, '#fff', { w: 800 }); g.restore(); };
// wall of all the photos
const photoWall = (g) => { g.fillStyle = '#e8dcc4'; g.fillRect(0, 0, W, H); for (let x = 0; x < W; x += 120) line(g, x, 0, x, H, 'rgba(120,80,40,.06)', 6); glow(g, 540, 900, 900, '#ffd8a0', .3);
  const ys = [1996, 1999, 2003, 2008, 2014, 2019, 2026]; ys.forEach((y, i) => famPhoto(g, 290 + (i % 2) * 500 + (i === 6 ? 250 : 0), 260 + Math.floor(i / 2) * 460, 460, y, ((i * 37) % 7 - 3) * .012)); };
// world-space props
const frames3 = (g) => { portrait(g, -440, -330, 140, 'lolaI'); portrait(g, 0, -330, 140, 'nanayL2'); portrait(g, 440, -330, 140, 'tatayR3'); };
const flash = (a) => (g) => { g.fillStyle = `rgba(255,255,255,${a})`; g.fillRect(0, 0, W, H); };
const envelope = (g) => { g.save(); g.translate(330, 1640); g.rotate(-.06); g.scale(.85, .85); rect(g, -260, -160, 520, 320, '#fbf7ef', '#c9a033', 6, 8); line(g, -260, -160, 0, 40, '#c9a033', 4); line(g, 260, -160, 0, 40, '#c9a033', 4);
  text(g, 'Buksan sa Paskong', 0, 80, 34, '#2a3a7a', { w: 500, font: 'cursive' }); text(g, 'wala na ako. – Tatay', 0, 125, 34, '#2a3a7a', { w: 500, font: 'cursive' }); g.restore(); };

const blanket = (g) => { rect(g, -1230, -470, 1060, 200, '#a8c8d8', INK, 6, 30); for (let i = 0; i < 5; i++) line(g, -1150 + i * 200, -440, -1100 + i * 200, -300, 'rgba(0,0,0,.08)', 6); };
const F90 = { era: '90s', night: true, wallPhotos: 0 };
const F26 = { era: 'old', year: 2026, tree: false, wallPhotos: 12 };

export const SHOTS = {
  // ---------- SEQ 1 · HOOK ----------
  '1a': { set: 'bokeh', o: {}, cam: {}, overlay: (g) => { desk(g); famPhoto(g, 540, 520, 900, 1996, -.04); famPhoto(g, 540, 1380, 900, 2026, .03);
    text(g, '6', 960, 230, 110, '#fff', { w: 900 }); text(g, '3', 960, 1090, 110, '#ffd27a', { w: 900 }); } },
  '1b': { set: 'salaFam', o: { ...F26, tripod: 700, dim: .25 }, cam: { x: 0, y: -650, z: .85 }, chars: [
    { who: 'pia', x: -160, y: 260, s: 620, ex: 'sad', look: 1, pose: 'hold', hold: 'photo' } ] },

  // ---------- SEQ 2 · 1996 ----------
  '2a': { set: 'salaFam', o: { ...F90, year: 1996, tripod: 900, rocker: true }, cam: { x: -150, y: -650, z: .8 }, chars: [
    { who: 'lolaI', x: 0, y: 0, s: 560, ex: 'happy', legs: 'sit' }, { who: 'nanayL', x: 330, y: 200, s: 600, ex: 'happy', pose: 'hold', hold: 'bilao', look: -1 },
    { who: 'benKid', x: -700, y: 250, s: 380, ex: 'laughcry', pose: 'waveBoth' }, { who: 'joyKid', x: -900, y: 230, s: 400, ex: 'happy', pose: 'reach', look: -1 }, { who: 'piaKid', x: -350, y: 260, s: 330, ex: 'happy', look: 1 },
    { who: 'tatayR', x: 620, y: 160, s: 640, ex: 'happy', look: -1, pose: 'point' } ] },
  '2b': { set: 'salaFam', o: { ...F90, year: 1996, tripod: 650 }, cam: { x: 600, y: -760, z: 1.5 }, chars: [
    { who: 'tatayR', x: 850, y: 120, s: 640, ex: 'laughcry', look: -1, pose: 'waveBoth' } ] },
  '2c': { set: 'salaFam', o: { ...F90, year: 1996, tripod: 900, blink: true }, cam: { x: 150, y: -650, z: .8 }, chars: [
    { who: 'lolaI', x: 0, y: 0, s: 560, ex: 'laughcry', legs: 'sit' }, { who: 'nanayL', x: 400, y: 0, s: 580, ex: 'laughcry', legs: 'sit', pose: 'handMouth' },
    { who: 'joyKid', x: -120, y: 230, s: 400, ex: 'laughcry' }, { who: 'benKid', x: 170, y: 260, s: 380, ex: 'wacky' }, { who: 'piaKid', x: 420, y: 260, s: 330, ex: 'laughcry', pose: 'waveBoth' },
    { who: 'tatayR', x: -400, y: 160, s: 640, ex: 'laughcry', rot: -.28, look: -1, pose: 'waveBoth' } ] },
  '2d': { ...photoInsert(1996, -.03, { flash: true }), overlay: (g) => { desk(g); famPhoto(g, 540, 960, 960, 1996, -.03, { flash: true }); flash(.25)(g); } },
  '2e': { set: 'bokeh', o: {}, cam: {}, overlay: photoBack },

  // ---------- SEQ 3 · TAON-TAON ----------
  '3a': photoInsert(1999, .04, { under: 1996 }),
  '3b': photoInsert(2003, -.03, { under: 1999 }),
  '3c': { set: 'salaFam', o: { ...F90, year: 2008, tripod: 900, rocker: true, rockerPhoto: true, wallPhotos: 4 }, cam: { x: -350, y: -650, z: .75 }, chars: [
    { who: 'nanayL2', x: 300, y: 0, s: 580, ex: 'sad', legs: 'sit', look: -1 }, { who: 'joy', x: -500, y: 220, s: 600, ex: 'sad', look: -1 }, { who: 'ben', x: -150, y: 240, s: 620, ex: 'sad', look: -1 }, { who: 'pia', x: -820, y: 260, s: 580, ex: 'cry', look: 1 },
    { who: 'tatayR2', x: 230, y: 330, s: 660, ex: 'soft', look: -1 } ] },
  '3d': photoInsert(2008, .03, { under: 2003 }),
  '3e': photoInsert(2014, -.04, { under: 2008 }),
  '3f': photoInsert(2019, .03, { under: 2014 }),
  '3g': { set: 'bokeh', o: {}, cam: {}, overlay: videoCall },
  '3h': { set: 'ward', o: { night: true }, cam: { x: -760, y: -620, z: 1.15 }, props: [{ y: -290, d: blanket }], chars: [
    { who: 'pia', x: -480, y: 220, s: 560, ex: 'cry', legs: 'sit', look: -1, flip: true }, { who: 'tatayRSick', x: -950, y: -330, s: 560, ex: 'soft', legs: 'sit', look: 1, pose: 'reach' } ] },
  '3i': { set: 'salaFam', o: { era: 'old', year: 2025, tree: false, wallPhotos: 11, tripod: 700, dim: .45 }, cam: { x: 200, y: -650, z: .85 } },

  // ---------- SEQ 4 · 2026 ----------
  '4a': { set: 'salaFam', o: { ...F26, tripod: 900 }, cam: { x: 0, y: -650, z: .8 }, chars: [
    { who: 'joy', x: -420, y: 220, s: 620, ex: 'sad', look: 1 }, { who: 'ben', x: 0, y: 260, s: 660, ex: 'angry', look: -1, pose: 'shrug' }, { who: 'pia', x: 420, y: 220, s: 600, ex: 'sad', look: -1 } ] },
  '4b': { set: 'salaFam', o: { ...F26, tripod: 700, box: 700 }, cam: { x: 600, y: -620, z: 1.4 }, chars: [
    { who: 'pia', x: 450, y: 120, s: 600, ex: 'stunned', look: 1, pose: 'reach' } ], overlay: envelope },
  '4c': { set: 'bokeh', o: {}, cam: {}, overlay: letter },
  '4d': { set: 'salaFam', o: { ...F26, tripod: 900 }, cam: { x: 0, y: -560, z: 1.35 }, chars: [
    { who: 'joy', x: -260, y: 220, s: 620, ex: 'cry', pose: 'hug', look: 1 }, { who: 'pia', x: 60, y: 240, s: 600, ex: 'sob', pose: 'hug', look: -1 }, { who: 'ben', x: 330, y: 200, s: 660, ex: 'cry', pose: 'pat', look: -1 } ] },
  '4e': { set: 'salaFam', o: { ...F26, tripod: 900 }, cam: { x: 0, y: -560, z: 1.05 }, extra: frames3, chars: [
    { who: 'pia', x: -400, y: 260, s: 600, ex: 'soft', look: 1, pose: 'give', hold: 'photo' }, { who: 'ben', x: 420, y: 260, s: 660, ex: 'soft', look: -1 } ] },
  '4f': { set: 'salaFam', o: { ...F26, tripod: 900, blink: true }, cam: { x: 150, y: -620, z: .82 }, extra: frames3, chars: [
    { who: 'joy', x: -220, y: 0, s: 560, ex: 'laughcry', legs: 'sit' }, { who: 'ben', x: 220, y: 0, s: 600, ex: 'laughcry', legs: 'sit' },
    { who: 'pia', x: 520, y: 200, s: 600, ex: 'laughcry', rot: .25, look: -1, pose: 'waveBoth' } ] },
  '4g': { ...photoInsert(2026, .02), overlay: (g) => { desk(g); famPhoto(g, 540, 960, 960, 2026, .02, { flash: true }); flash(.2)(g); } },

  // ---------- SEQ 5 · ANG ARAL ----------
  '5a': { set: 'bokeh', o: {}, cam: {}, overlay: photoWall },
  '5b': { set: 'bokeh', o: {}, cam: {}, overlay: (g) => { desk(g); famPhoto(g, 520, 760, 880, 1996, -.06); famPhoto(g, 580, 1200, 880, 2026, .05); glow(g, 540, 960, 900, '#ffd8a0', .25); } },
};
export const ORDER = ['1a', '1b', '2a', '2b', '2c', '2d', '2e', '3a', '3b', '3c', '3d', '3e', '3f', '3g', '3h', '3i', '4a', '4b', '4c', '4d', '4e', '4f', '4g', '5a', '5b'];

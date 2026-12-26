// Flat 2D sets, drawn in parallax layers (sky → far → mid → main). World units: px at zoom 1,
// floor/base line at y = 0 (up is negative). withCam(g, cam, p, fn) applies the camera with parallax p.
import { W, H, INK, rng, rect, poly, ell, circ, line, curve, text, lingrad, radgrad, glow, cone, path, fillStroke, drawToyTruck, drawChar, drawPaperBoat, CAST } from './gfx.js';

export function withCam(g, cam, p, fn) {
  g.save(); const z = 1 + (cam.z - 1) * p; const Y0 = H / 2 - cam.y * cam.z;
  g.setTransform(1, 0, 0, 1, 0, 0);
  if (cam.r) { const k = 1 + Math.abs(cam.r) * 1.25; g.translate(W / 2, H / 2); g.rotate(cam.r); g.scale(k, k); g.translate(-W / 2, -H / 2); } // dutch tilt
  g.transform(z, 0, 0, z, W / 2 - cam.x * p * z, Y0); fn(z); g.restore();
}

// ---------- shared pieces ----------
function sky(g, stops, stars = 0, seed = 1) { g.fillStyle = lingrad(g, 0, -2600, 0, 200, stops); g.fillRect(-4000, -4000, 8000, 4400); if (stars) { const r = rng(seed); for (let i = 0; i < stars; i++) circ(g, (r() - .5) * 4000, -2600 + r() * 1900, 1 + r() * 2.5, `rgba(255,255,255,${.3 + r() * .6})`); } }
function moon(g, x, y, r = 70) { circ(g, x, y, r, '#fdf6df'); circ(g, x - r * .3, y - r * .2, r * .18, 'rgba(0,0,0,.06)'); circ(g, x + r * .25, y + r * .25, r * .12, 'rgba(0,0,0,.05)'); }
function clouds(g, seed, y, col = 'rgba(255,255,255,.85)', n = 6) { const r = rng(seed); for (let i = 0; i < n; i++) { const x = -1600 + r() * 3200, yy = y + r() * 300, s = 60 + r() * 70; for (let k = 0; k < 4; k++) circ(g, x + k * s * .8, yy - (k % 2) * s * .4, s, col); } }
const SIGNS = ['LOAD DITO', 'VULCANIZING', 'BOTIKA', 'KARINDERYA', 'BAKERY', 'PANCITERIA', 'LUGAWAN', 'TAHIAN', 'GCASH DITO', 'WATER REFILL'];
function cityRow(g, seed, x0, x1, base, hMin, hMax, cols, lit = .5, signs = true) {
  const r = rng(seed); let x = x0;
  while (x < x1) {
    const w = 160 + r() * 200, h = hMin + r() * (hMax - hMin), col = cols[Math.floor(r() * cols.length)];
    rect(g, x, base - h, w - 8, h, col, INK, 5);
    const ww = 30, wh = 38, gx = 22, gy = 30;
    for (let yy = base - h + 30; yy < base - 140; yy += wh + gy) for (let xx = x + 22; xx < x + w - 50; xx += ww + gx) rect(g, xx, yy, ww, wh, r() < lit ? '#ffe39a' : 'rgba(0,0,0,.25)', INK, 3);
    if (signs) { const s = SIGNS[Math.floor(r() * SIGNS.length)]; const sc = ['#f2c94c', '#e8574a', '#fbfbf7', '#5fb0e8'][Math.floor(r() * 4)]; rect(g, x + 10, base - 120, w - 28, 40, sc, INK, 4); text(g, s, x + w / 2 - 4, base - 100, 22, sc === '#fbfbf7' || sc === '#f2c94c' ? '#c0392b' : '#fff', { w: 900, maxW: w - 40 }); for (let i = 0; i < (w - 28) / 26; i++) rect(g, x + 10 + i * 26, base - 76, 13, 10, i % 2 ? '#fff' : '#e8574a'); rect(g, x + 10, base - 66, w - 28, 66, 'rgba(0,0,0,.35)'); }
    x += w;
  }
}
function pole(g, x, base, h = 1500) { rect(g, x - 14, base - h, 28, h, '#4a4440', INK, 4); rect(g, x - 120, base - h + 60, 240, 18, '#4a4440', INK, 4); rect(g, x - 70, base - h + 140, 140, 14, '#4a4440', INK, 4); for (const dx of [-100, -40, 40, 100]) rect(g, x + dx - 6, base - h + 40, 12, 22, '#ddd', INK, 2); rect(g, x + 18, base - h + 220, 50, 70, '#6a6a6a', INK, 3, 6); }
function wires(g, pts, sag = 60, col = '#1a1a1a', lw = 3) { for (let i = 0; i < pts.length - 1; i++) { const [a, b] = [pts[i], pts[i + 1]]; curve(g, [a, [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2 + sag], b], col, lw); } }
function lamp(g, x, base, h = 1150, dir = 1) { rect(g, x - 10, base - h, 20, h, '#5a5550', INK, 4); curve(g, [[x, base - h], [x + dir * 40, base - h - 60], [x + dir * 140, base - h - 40]], INK, 10); curve(g, [[x, base - h], [x + dir * 40, base - h - 60], [x + dir * 140, base - h - 40]], '#5a5550', 5); poly(g, [[x + dir * 110, base - h - 46], [x + dir * 175, base - h - 40], [x + dir * 165, base - h - 20], [x + dir * 120, base - h - 22]], '#3a3a3a', INK, 4); ell(g, x + dir * 142, base - h - 18, 22, 8, '#fff6d0'); }
function palm(g, x, base, h = 700, lean = .1, col = '#2f5a3a') { curve(g, [[x, base], [x + h * lean, base - h * .5], [x + h * lean * 1.6, base - h]], '#5b4a3a', 22); const tx = x + h * lean * 1.6, ty = base - h; for (let i = 0; i < 7; i++) { const a = -Math.PI * (.05 + i / 6 * .9); g.beginPath(); g.moveTo(tx, ty); g.quadraticCurveTo(tx + Math.cos(a) * 180, ty + Math.sin(a) * 120 - 40, tx + Math.cos(a) * 260, ty + Math.sin(a) * 60 + 80); g.quadraticCurveTo(tx + Math.cos(a) * 160, ty + Math.sin(a) * 60, tx, ty); fillStroke(g, col, INK, 3); } }
function tree(g, x, base, s = 1, col = '#3f6f3a') { rect(g, x - 26 * s, base - 380 * s, 52 * s, 380 * s, '#5b3d24', INK, 4); for (const [dx, dy, r] of [[0, -560, 190], [-150, -470, 140], [150, -470, 150], [-60, -700, 130], [90, -690, 120]]) circ(g, x + dx * s, base + dy * s, r * s, col, INK, 5); for (const [dx, dy] of [[-60, -520], [80, -600], [20, -430], [-120, -640]]) ell(g, x + dx * s, base + dy * s, 16 * s, 22 * s, '#e9b949', INK, 3); }
function mountains(g, base, cols = ['#3b5f6e', '#2f4d5a'], seed = 2) { const r = rng(seed); cols.forEach((c, k) => { g.beginPath(); g.moveTo(-3000, base); let x = -3000; while (x < 3000) { const w = 500 + r() * 600, h = 300 + r() * 500 - k * 120; g.lineTo(x + w / 2, base - h); x += w; g.lineTo(x, base - 50); } g.lineTo(3000, base); g.closePath(); fillStroke(g, c, INK, 4); }); }
function floorTiles(g, y0, y1, c1, c2, sz = 110, x0 = -2500, x1 = 2500) { rect(g, x0, y0, x1 - x0, y1 - y0, c1); for (let y = y0, j = 0; y < y1; y += sz * (.55 + j * .08), j++) for (let x = x0 + (j % 2) * sz / 2; x < x1; x += sz) rect(g, x, y, sz / 2, sz * (.55 + j * .08) / 2, c2); for (let y = y0; y < y1; y += sz * .55) line(g, x0, y, x1, y, 'rgba(0,0,0,.08)', 2); }
function concreteGround(g, y0, y1, col = '#6f7380') { rect(g, -3000, y0, 6000, y1 - y0, col); const r = rng(33); for (let i = 0; i < 70; i++) ell(g, -2000 + r() * 4000, y0 + 30 + r() * (y1 - y0 - 60), 20 + r() * 40, 5 + r() * 8, 'rgba(0,0,0,.12)'); }
function win(g, x, y, w, h, inside = '#ffe9a8', grills = true, frame = '#e8e2d4') { rect(g, x - 10, y - 10, w + 20, h + 20, frame, INK, 5); rect(g, x, y, w, h, inside, INK, 4); if (grills) { for (let i = 1; i < 6; i++) line(g, x + i * w / 6, y, x + i * w / 6, y + h, '#2b2b2b', 4); for (let i = 0; i < 5; i++) { g.beginPath(); g.arc(x + (i + .5) * w / 5, y + h * .35, w / 14, 0, Math.PI * 2); g.strokeStyle = '#2b2b2b'; g.lineWidth = 3; g.stroke(); } } }
function photoFrame(g, x, y, w, h, draw, frame = '#6b4a2b', ribbon = false) { rect(g, x - 10, y - 10, w + 20, h + 20, frame, INK, 5); rect(g, x, y, w, h, '#c9b38a', INK, 3); g.save(); g.beginPath(); g.rect(x, y, w, h); g.clip(); draw && draw(x, y, w, h); g.restore(); if (ribbon) { poly(g, [[x + w - 40, y - 10], [x + w + 10, y - 10], [x + w + 10, y + 40]], '#111'); } }
function tatayPhoto(g, x, y, w, h, ex = 'smile') { g.fillStyle = lingrad(g, x, y, x, y + h, [[0, '#9cc0e8'], [1, '#4a6a9a']]); g.fillRect(x, y, w, h); drawChar(g, { who: PW, x: x + w / 2, y: y + h * 1.55, s: h * 1.7, ex, shadow: false }); }
export function wallClock(g, x, y, r, hh = 11, mm = 0) { circ(g, x, y, r + 8, '#6b4a2b', INK, 5); circ(g, x, y, r, '#fbf7ef', INK, 3); for (let i = 0; i < 12; i++) { const a = i * Math.PI / 6; circ(g, x + Math.cos(a) * r * .82, y + Math.sin(a) * r * .82, r * .05, INK); } const ah = (hh % 12 + mm / 60) / 12 * Math.PI * 2 - Math.PI / 2, am = mm / 60 * Math.PI * 2 - Math.PI / 2; line(g, x, y, x + Math.cos(ah) * r * .5, y + Math.sin(ah) * r * .5, INK, r * .09); line(g, x, y, x + Math.cos(am) * r * .75, y + Math.sin(am) * r * .75, INK, r * .06); circ(g, x, y, r * .07, '#c0392b'); }
function calendar(g, x, y, month, marks = [], markTxt) { rect(g, x, y, 170, 230, '#fff', INK, 4); rect(g, x, y, 170, 60, '#c0392b', INK, 4); text(g, month, x + 85, y + 30, 24, '#fff', { w: 900 }); for (let i = 0; i < 30; i++) { const cx = x + 18 + (i % 7) * 22, cy = y + 80 + Math.floor(i / 7) * 30; rect(g, cx, cy, 14, 14, '#bbb'); if (marks.includes(i)) { if (markTxt) text(g, markTxt, cx + 7, cy + 7, 10, '#c0392b', { w: 900 }); else { line(g, cx - 2, cy - 2, cx + 16, cy + 16, '#c0392b', 3); line(g, cx + 16, cy - 2, cx - 2, cy + 16, '#c0392b', 3); } } } }
export function monobloc(g, x, y, s = 1, col = '#f2f2ee', back = false) { g.save(); g.translate(x, y); g.scale(s, s); line(g, -50, 0, -56, -110, INK, 7); line(g, 50, 0, 56, -110, INK, 7); line(g, -50, 0, -50, -110, col, 4); line(g, 50, 0, 50, -110, col, 4); rect(g, -66, -130, 132, 26, col, INK, 4, 8); rect(g, -60, -300, 120, 170, col, INK, 4, 22); for (let i = 0; i < 3; i++) rect(g, -40, -270 + i * 40, 80, 14, 'rgba(0,0,0,.12)', null, 0, 6); g.restore(); }
function cardTable(g, x, y, w = 360, cups = 3, cards = true) { rect(g, x - w / 2, y - 150, w, 24, '#8a5a2b', INK, 4); line(g, x - w / 2 + 20, y - 126, x - w / 2 + 26, y, INK, 8); line(g, x + w / 2 - 20, y - 126, x + w / 2 - 26, y, INK, 8); rect(g, x - w / 2 - 10, y - 160, w + 20, 16, '#e9e2d0', INK, 3); if (cards) for (let i = 0; i < 5; i++) { g.save(); g.translate(x - 60 + i * 22, y - 165); g.rotate((i - 2) * .15); rect(g, -12, -34, 24, 34, '#fff', INK, 2, 3); circ(g, 0, -17, 5, i % 2 ? '#c0392b' : INK); g.restore(); } for (let i = 0; i < cups; i++) { const cx = x + w * .2 + i * 36; rect(g, cx - 12, y - 196, 24, 30, '#fbfbf7', INK, 3, 3); } rect(g, x - w * .42, y - 230, 44, 70, '#c0392b', INK, 3, 8); rect(g, x - w * .42 + 10, y - 246, 24, 18, '#eee', INK, 3, 4); ell(g, x - w * .1, y - 166, 50, 12, '#e8d6a8', INK, 3); for (let i = 0; i < 5; i++) rect(g, x - w * .1 - 30 + i * 12, y - 182, 18, 14, '#d9b26a', INK, 2, 2); }
function flowerStand(g, x, y, s = 1, ribbonTxt = 'PAKIKIRAMAY') { g.save(); g.translate(x, y); g.scale(s, s); line(g, -40, 0, 0, -300, '#5a4a3a', 8); line(g, 40, 0, 0, -300, '#5a4a3a', 8); line(g, 0, 0, 0, -300, '#5a4a3a', 8); circ(g, 0, -420, 130, '#3f6f3a', INK, 5); const r = rng(Math.floor(x)); for (let i = 0; i < 26; i++) { const a = i / 26 * Math.PI * 2; circ(g, Math.cos(a) * 105, -420 + Math.sin(a) * 105, 26, ['#fbfbf7', '#f6f0dc', '#ffffff', '#f2e6f2'][i % 4], INK, 2.5); } circ(g, 0, -420, 60, '#fbfbf7', INK, 3); poly(g, [[-30, -330], [30, -330], [50, -160], [20, -170], [0, -140], [-20, -170], [-50, -160]], '#fbfbf7', INK, 3); text(g, ribbonTxt, 0, -260, 13, '#7a6a3a', { w: 800, rot: Math.PI / 2 }); g.restore(); }
function candleStand(g, x, y, h = 520) { line(g, x - 40, y, x, y - 40, INK, 8); line(g, x + 40, y, x, y - 40, INK, 8); rect(g, x - 9, y - h, 18, h - 30, '#c9a033', INK, 4); ell(g, x, y - h, 40, 10, '#c9a033', INK, 4); rect(g, x - 16, y - h - 110, 32, 110, '#fbf7ef', INK, 4, 4); ell(g, x, y - h - 135, 13, 26, '#ffb347', INK, 2); ell(g, x, y - h - 128, 6, 12, '#fff6c0'); }
function coffin(g, x, y, s = 1, ella = false) {
  g.save(); g.translate(x, y); g.scale(s, s);
  poly(g, [[-330, 0], [330, 0], [300, -190], [-300, -190]], '#f6f3ec', INK, 5); for (let i = 0; i < 9; i++) curve(g, [[-300 + i * 75, -190], [-290 + i * 75, -100], [-310 + i * 75, 0]], 'rgba(0,0,0,.08)', 4);
  rect(g, -320, -205, 640, 22, '#c9a033', INK, 4);
  g.beginPath(); g.moveTo(-300, -205); g.lineTo(-290, -350); g.quadraticCurveTo(0, -400, 290, -350); g.lineTo(300, -205); g.closePath(); fillStroke(g, '#e9e6ee', INK, 6);
  g.fillStyle = lingrad(g, 0, -390, 0, -205, [[0, '#ffffff'], [1, '#b9b6c4']]); g.fill();
  g.beginPath(); g.moveTo(-300, -205); g.lineTo(-290, -350); g.quadraticCurveTo(0, -400, 290, -350); g.lineTo(300, -205); g.closePath(); g.strokeStyle = INK; g.lineWidth = 6; g.stroke();
  rect(g, -250, -345, 220, 110, '#9fb7d0', INK, 5, 10); g.save(); g.globalAlpha = .55; curve(g, [[-230, -330], [-190, -300], [-170, -250]], '#fff', 6); g.restore();
  for (const hx of [-200, 40, 220]) rect(g, hx - 20, -245, 40, 14, '#c9a033', INK, 3, 4);
  if (ella) { }
  g.restore();
}
function tarp(g, x, y, w, h, lines, photo = true) { rect(g, x, y, w, h, '#1d2238', INK, 6); g.fillStyle = lingrad(g, x, y, x, y + h, [[0, '#2a3456'], [1, '#121628']]); g.fillRect(x + 4, y + 4, w - 8, h - 8); if (photo) { tatayPhotoOval(g, x + h * .55, y + h / 2, h * .38); } const tx = photo ? x + h * 1.05 + (w - h * 1.05) / 2 : x + w / 2; lines.forEach((l, i) => text(g, l.t, tx, y + h * (.25 + i * .25), l.s || 26, l.c || '#f2e6c8', { w: l.w || 800, maxW: w - h * 1.2 })); for (const cx of [x + 14, x + w - 14]) for (const cy of [y + 14, y + h - 14]) circ(g, cx, cy, 6, '#ccc', INK, 2); }
let PW = 'tatay';
function tatayPhotoOval(g, x, y, r) { g.save(); ell(g, x, y, r * .8, r, '#c9a033', INK, 4); g.beginPath(); g.ellipse(x, y, r * .7, r * .9, 0, 0, Math.PI * 2); g.clip(); g.fillStyle = '#7f9cc8'; g.fillRect(x - r, y - r, r * 2, r * 2); drawChar(g, { who: PW, x, y: y + r * 2.3, s: r * 3.3, ex: 'smile', shadow: false }); g.restore(); }
function gateIron(g, x, base, w, h, open = 0) { const segW = w / 2; for (const side of [-1, 1]) { g.save(); g.translate(x + side * w / 2, base); g.scale(side * (1 - open * .7), 1); rect(g, -segW, -h, segW, h, null, '#1a1a1a', 8); for (let i = 1; i < 9; i++) line(g, -segW + i * segW / 9, -h, -segW + i * segW / 9, 0, '#1a1a1a', 5); for (let i = 0; i < 9; i++) { const px = -segW + (i + .5) * segW / 9; poly(g, [[px - 8, -h], [px, -h - 26], [px + 8, -h]], '#1a1a1a'); } line(g, -segW, -h * .5, 0, -h * .5, '#1a1a1a', 6); g.restore(); } rect(g, x - w / 2 - 70, base - h - 60, 70, h + 60, '#cfc8bb', INK, 5); rect(g, x + w / 2, base - h - 60, 70, h + 60, '#cfc8bb', INK, 5); }
function tricycle(g, x, y, s = 1, col = '#c0392b', label = 'TODA') { g.save(); g.translate(x, y); g.scale(s, s); rect(g, -250, -330, 260, 250, col, INK, 6, 30); rect(g, -230, -310, 110, 110, '#9fc3e0', INK, 4, 12); rect(g, -110, -310, 100, 110, '#9fc3e0', INK, 4, 12); text(g, label, -120, -150, 34, '#fff', { w: 900 }); rect(g, 10, -250, 200, 40, '#2b2b2b', INK, 5, 10); line(g, 150, -250, 200, -380, INK, 9); line(g, 170, -380, 240, -380, INK, 9); for (const wx of [-170, 160]) { circ(g, wx, -60, 62, '#222', INK, 5); circ(g, wx, -60, 24, '#888'); } rect(g, -250, -110, 260, 40, '#2b2b2b'); g.restore(); }
function truckSide(g, x, y, s = 1, driver = false) {
  g.save(); g.translate(x, y); g.scale(s, s);
  rect(g, -900, -620, 900, 500, '#d8c9a2', INK, 6, 10); for (let i = 1; i < 9; i++) line(g, -900 + i * 100, -620, -900 + i * 100, -120, 'rgba(0,0,0,.15)', 4); text(g, 'RDS TRUCKING', -450, -440, 70, '#c0392b', { w: 900 }); text(g, 'MANILA – BICOL', -450, -360, 40, '#2f5d8a', { w: 800 });
  g.beginPath(); g.moveTo(10, -120); g.lineTo(10, -560); g.lineTo(260, -560); g.quadraticCurveTo(360, -540, 380, -380); g.lineTo(400, -120); g.closePath(); fillStroke(g, '#2f7d6e', INK, 6);
  poly(g, [[60, -520], [250, -520], [320, -390], [60, -390]], '#9fc3e0', INK, 5); if (driver) { g.save(); path(g, [[60, -520], [250, -520], [320, -390], [60, -390]]); g.clip(); drawChar(g, { who: 'tatay', x: 170, y: -150, s: 420, ex: 'tired', pose: 'wheel', shadow: false }); g.fillStyle = 'rgba(160,200,230,.25)'; g.fillRect(0, -560, 400, 200); g.restore(); poly(g, [[60, -520], [250, -520], [320, -390], [60, -390]], null, INK, 5); } rect(g, 340, -250, 70, 60, '#ffe39a', INK, 4, 8);
  text(g, 'GOD BLESS', 180, -300, 30, '#f2d36b', { w: 900 }); text(g, 'OUR TRIP', 180, -265, 30, '#f2d36b', { w: 900 });
  rect(g, -920, -140, 1340, 40, '#2b2b2b', INK, 4);
  for (const wx of [-760, -600, 250]) { circ(g, wx, -90, 80, '#1f1f1f', INK, 6); circ(g, wx, -90, 32, '#9a9a9a', INK, 3); }
  rect(g, -40, -150, 60, 130, '#1a1a1a'); text(g, 'BASTA DRIVER', -10, -95, 9, '#f2d36b', { w: 900, rot: -Math.PI / 2 });
  g.restore();
}
function bus(g, x, y, s = 1, col = '#e8b13c', sign = 'BICOL') { g.save(); g.translate(x, y); g.scale(s, s); rect(g, -500, -460, 1000, 360, col, INK, 6, 30); rect(g, -500, -200, 1000, 40, '#c0392b'); for (let i = 0; i < 7; i++) rect(g, -460 + i * 130, -420, 110, 140, '#9fc3e0', INK, 4, 8); rect(g, 300, -540, 180, 60, '#111', INK, 4, 6); text(g, sign, 390, -510, 36, '#ffb347', { w: 900 }); for (const wx of [-330, 300]) { circ(g, wx, -100, 70, '#1f1f1f', INK, 6); circ(g, wx, -100, 26, '#9a9a9a'); } g.restore(); }

// back of a head (foreground crowd silhouettes)
export function backHead(g, x, y, s = 1, col = '#1e1a1a') { g.save(); g.translate(x, y); g.scale(s, s); ell(g, 0, 140, 95, 70, '#2b2b30', INK, 8); circ(g, 0, 0, 100, col, INK, 8); curve(g, [[-50, -60], [0, -80], [50, -60]], 'rgba(255,255,255,.25)', 4); g.restore(); }

// interior shell: back wall + floor; o.wall, o.floor
function room(g, wall, floor, floorB, baseboard = '#6b4a2b') { rect(g, -3000, -2600, 6000, 2600, wall); rect(g, -3000, -40, 6000, 40, baseboard); floorTiles(g, 0, 1800, floor, floorB); }

export const SETS = {
  // ===== Family house during the wake (night): tent, chairs, coffin, tarp =====
  burolExt: {
    tint: '#8d9fd6',
    bg(g, cam, o) { PW = o.photoWho || 'tatay';
      withCam(g, cam, .03, () => { sky(g, [[0, '#070b1e'], [.6, '#17254a'], [1, '#2b3f6e']], 220, 4); moon(g, o.moonX ?? 360, o.moonY ?? -1250, 80); });
      withCam(g, cam, .25, () => { cityRow(g, 5, -2600, 2600, -60, 500, 1100, ['#223259', '#2a3a66', '#1c2a4e'], .35, false); });
      withCam(g, cam, .6, () => { cityRow(g, 9, -2400, -700, 0, 420, 720, ['#4a5f8e', '#6a7fae', '#5a6f9e'], .5); cityRow(g, 12, 700, 2400, 0, 420, 720, ['#4a5f8e', '#6a7fae', '#5a6f9e'], .5); pole(g, -900, 0, 1400); pole(g, 1100, 0, 1400); wires(g, [[-2400, -1320], [-1020, -1340], [-780, -1340], [980, -1340], [1220, -1340], [2600, -1320]], 50); wires(g, [[-2400, -1240], [-960, -1260], [1040, -1260], [2600, -1240]], 70); });
      withCam(g, cam, 1, () => {
        concreteGround(g, 0, 1600, '#5f6370');
        // family house facade
        rect(g, -820, -1050, 1640, 1050, '#e6d8c0', INK, 6); for (let y = -1000; y < 0; y += 50) line(g, -820, y, 820, y, 'rgba(0,0,0,.05)', 2);
        poly(g, [[-880, -1050], [880, -1050], [760, -1250], [-760, -1250]], '#8f969c', INK, 6); for (let x = -740; x < 760; x += 60) line(g, x, -1245, x * 1.12, -1052, 'rgba(0,0,0,.15)', 3);
        win(g, -720, -760, 280, 300, '#ffd98a'); win(g, 440, -760, 280, 300, '#ffd98a');
        rect(g, -180, -620, 360, 620, '#ffcf7a', INK, 6); rect(g, -160, -600, 320, 600, lingrad(g, 0, -600, 0, 0, [[0, '#ffe7a8'], [1, '#e8a64a']]));
        rect(g, -150, -520, 120, 160, '#c9a77a', INK, 3); circ(g, 90, -480, 40, '#c0392b', INK, 3); // inside: picture, altar glow
        // tarp
        tarp(g, -420, -1010, 840, 300, [{ t: 'SA MAPAGMAHAL NA ALAALA NI', s: 24 }, { t: o.name || 'RAMON "MON" REYES', s: 46, c: '#ffffff', w: 900 }, { t: o.years || '1966 – 2026', s: 26 }]);
        // tent valance + poles
        line(g, -1100, 600, -1100, -1300, '#9aa0a8', 18); line(g, 1100, 600, 1100, -1300, '#9aa0a8', 18);
        g.beginPath(); g.moveTo(-1400, -1500); g.lineTo(1400, -1500); g.lineTo(1400, -1260); for (let i = 28; i >= 0; i--) g.quadraticCurveTo(-1400 + (i + .5) * 100, -1200, -1400 + i * 100, -1260); g.closePath(); fillStroke(g, '#2f6fd6', INK, 6);
        for (let i = 0; i < 28; i += 2) rect(g, -1400 + i * 100, -1500, 100, 240, 'rgba(255,255,255,.85)');
        if (o.bulbs !== false) { curve(g, [[-1300, -1180], [-650, -1060], [0, -1180]], INK, 3); curve(g, [[0, -1180], [650, -1060], [1300, -1180]], INK, 3); for (let i = 0; i <= 12; i++) { const t = i / 12, x = -1300 + t * 2600, y = -1180 + Math.sin((t * 2 % 1) * Math.PI) * 110; circ(g, x, y + 14, 14, '#ffe7a8', INK, 3); } }
        // coffin, candles, flowers, photo
        flowerStand(g, -620, 120, 1, 'PAKIKIRAMAY'); flowerStand(g, 620, 120, 1, o.flower || 'RDS TRUCKING');
        candleStand(g, -420, 140); candleStand(g, 420, 140);
        rect(g, -360, -90, 720, 220, '#f6f3ec', INK, 5); for (let i = 0; i < 12; i++) curve(g, [[-360 + i * 60, -90], [-345 + i * 60, 30], [-360 + i * 60, 130]], 'rgba(0,0,0,.08)', 4);
        coffin(g, 0, -90, 1);
        rect(g, -110, -640, 220, 260, '#f2f2ee', INK, 0); photoFrame(g, -95, -650, 190, 240, (x, y, w, h) => tatayPhoto(g, x, y, w, h), '#c9a033', true);
        // abuloy box + guest book table (left), thermos table (right)
        rect(g, -900, 0, 160, 170, '#8a5a2b', INK, 5); rect(g, -880, -60, 120, 70, '#fbfbf7', INK, 4); text(g, 'ABULOY', -820, -25, 20, '#c0392b', { w: 900 });
        rect(g, 760, 0, 140, 170, '#8a5a2b', INK, 5); rect(g, 780, -90, 44, 90, '#2f6fd6', INK, 4, 8); rect(g, 840, -60, 40, 60, '#fbfbf7', INK, 3, 4);
        if (o.dog !== false) { ell(g, 980, 330, 70, 34, '#c9a46a', INK, 4); circ(g, 1040, 300, 30, '#c9a46a', INK, 4); poly(g, [[1030, 274], [1050, 250], [1060, 280]], '#a07a48', INK, 3); line(g, 1032, 300, 1044, 300, INK, 3); }
      });
    },
    props(g, o) {
      const out = []; if (o.chairs === false) return out; const r = rng(3);
      for (const row of (o.rows || [[420, .9], [640, 1.05]])) for (let i = -4; i <= 4; i++) { if (o.aisle !== false && i === 0) continue; const x = i * 200 + (row[0] > 500 ? 40 : 0); const col = r() < .25 ? '#5fae6e' : '#f2f2ee'; if (o.skipChairs && o.skipChairs.includes(`${row[0]}:${i}`)) continue; if (o.fallen && o.fallen === `${row[0]}:${i}`) { out.push({ y: row[0] - 1, d: () => { g.save(); g.translate(x, row[0]); g.rotate(-1.35); monobloc(g, 0, 0, row[1], col); g.restore(); } }); continue; } out.push({ y: row[0] - 1, d: () => monobloc(g, x, row[0], row[1], col) }); }
      if (o.tables !== false) { out.push({ y: 560, d: () => cardTable(g, -760, 560, 380, 3) }); out.push({ y: 600, d: () => cardTable(g, 780, 600, 360, 2) }); }
      return out;
    },
    lights(g, cam, o) {
      withCam(g, cam, .03, () => glow(g, o.moonX ?? 360, o.moonY ?? -1250, 380, '#bcd0ff', .55));
      withCam(g, cam, 1, (z) => {
        if (o.bulbs !== false) for (let i = 0; i <= 12; i++) { const t = i / 12, x = -1300 + t * 2600, y = -1180 + Math.sin((t * 2 % 1) * Math.PI) * 110; glow(g, x, y + 14, 120, '#ffcf7a', .7); }
        for (const x of [-420, 420]) glow(g, x, -500, 120, '#ffb347', .9);
        glow(g, 0, -320, 650, '#ffcf7a', .35); glow(g, -580, -610, 260, '#ffd98a', .3); glow(g, 580, -610, 260, '#ffd98a', .3);
      });
    },
  },

  // ===== Street outside the gate (night): street lamp, posts, closed sari-sari, tricycle =====
  street: {
    tint: '#8798cf',
    bg(g, cam, o) {
      withCam(g, cam, .03, () => { sky(g, [[0, '#060a1c'], [.6, '#15234a'], [1, '#283c6a']], 240, 7); moon(g, o.moonX ?? -300, -1650, 75); });
      withCam(g, cam, .25, () => cityRow(g, 15, -2600, 2600, -40, 600, 1200, ['#1e2c52', '#26365f'], .35, false));
      withCam(g, cam, .7, () => { cityRow(g, 21, -2600, 2600, 0, 450, 780, ['#55689a', '#6f83b5', '#4a5d8f', '#7d8fb8'], .55); pole(g, -1200, 0, 1500); pole(g, 900, 0, 1500); wires(g, [[-2600, -1400], [-1320, -1420], [-1080, -1420], [780, -1420], [1020, -1420], [2600, -1400]], 60); wires(g, [[-2600, -1300], [-1260, -1340], [960, -1340], [2600, -1300]], 80); });
      withCam(g, cam, 1, () => {
        rect(g, -3000, 0, 6000, 120, '#8a8e98'); line(g, -3000, 120, 3000, 120, INK, 5); rect(g, -3000, 120, 6000, 1600, '#3d404b'); for (let x = -3000; x < 3000; x += 340) rect(g, x, 640, 180, 22, '#e8e2d0');
        const r = rng(4); for (let i = 0; i < 20; i++) ell(g, -2000 + r() * 4000, 300 + r() * 900, 40 + r() * 90, 8 + r() * 10, 'rgba(120,150,210,.18)');
        if (o.gate !== false) { rect(g, 600, -700, 1400, 700, '#e6d8c0', INK, 6); gateIron(g, 1000, 0, 520, 560, o.gateOpen ?? .6); glow; rect(g, 760, -560, 480, 560, 'rgba(255,207,122,.35)'); }
        lamp(g, o.lampX ?? -80, 120, 1250, 1);
        if (o.trike !== false) tricycle(g, -900, 360, .9, '#c0392b', 'TODA 7');
        rect(g, -2100, -620, 700, 620, '#b98a5a', INK, 6); rect(g, -2050, -520, 600, 300, '#2a2a2a', INK, 4); for (let i = 0; i < 9; i++) line(g, -2050 + i * 75, -520, -2050 + i * 75, -220, '#555', 4); rect(g, -2080, -640, 660, 70, '#f2c94c', INK, 4); text(g, 'ALING NENA STORE', -1750, -605, 34, '#c0392b', { w: 900 }); text(g, 'SARADO', -1750, -370, 40, '#fbfbf7', { w: 900 });
      });
    },
    lights(g, cam, o) {
      withCam(g, cam, .03, () => glow(g, o.moonX ?? -300, -1650, 360, '#bcd0ff', .5));
      withCam(g, cam, 1, () => { const lx = (o.lampX ?? -80) + 142; glow(g, lx, -1150, 220, '#fff0c0', .9); cone(g, lx, -1130, 25, 520, 1500, '#ffe8b0', .28); glow(g, lx, 380, 520, '#ffe0a0', .25); if (o.gate !== false) glow(g, 1000, -300, 600, '#ffcf7a', .45); });
    },
  },

  // ===== Highway at night with the truck (side view) =====
  highway: {
    tint: '#8495cc',
    bg(g, cam, o) {
      withCam(g, cam, .03, () => { sky(g, [[0, '#050818'], [.65, '#16244a'], [1, '#3a4f7e']], 300, 11); moon(g, 260, -1500, 90); });
      withCam(g, cam, .2, () => mountains(g, -80, ['#22385a', '#1b2d4c'], 5));
      withCam(g, cam, .5, () => { for (let x = -2600; x < 2600; x += 520) palm(g, x + ((x / 520) % 2) * 160, 0, 620 + (x % 3) * 60, .08, '#1f3b33'); rect(g, 1200, -700, 340, 200, '#2e7d4f', INK, 5); text(g, 'BICOL', 1370, -640, 50, '#fff', { w: 900 }); text(g, '120 KM', 1370, -570, 40, '#fff', { w: 800 }); line(g, 1300, -500, 1300, 0, '#888', 12); line(g, 1440, -500, 1440, 0, '#888', 12); });
      withCam(g, cam, 1, () => { rect(g, -4000, 0, 8000, 1600, '#2f323c'); rect(g, -4000, 0, 8000, 30, '#8a8e98'); for (let x = -4000; x < 4000; x += 400) rect(g, x, 500, 220, 24, '#f2d36b'); truckSide(g, o.truckX ?? 200, 420, o.truckS ?? 1, true); });
    },
    lights(g, cam, o) { withCam(g, cam, .03, () => glow(g, 260, -1500, 420, '#bcd0ff', .5)); withCam(g, cam, 1, () => { const x = (o.truckX ?? 200) + 375 * (o.truckS ?? 1); glow(g, x, 420 - 220 * (o.truckS ?? 1), 200, '#fff0b0', .9); cone(g, x, 420 - 220 * (o.truckS ?? 1), 20, 260, 900, '#fff0c0', .2); g.save(); g.translate(x, 420 - 220); g.rotate(-Math.PI / 2); g.restore(); }); },
  },

  // ===== Inside the truck cab: dashboard, Sto. Niño, rosary, photos on the visor =====
  cab: {
    tint: '#8a9bd0',
    bg(g, cam, o) {
      withCam(g, cam, .05, () => { sky(g, [[0, '#050818'], [.7, '#1a2a52'], [1, '#3a4f7e']], 200, 3); moon(g, -380, -1300, 80); mountains(g, -300, ['#22385a'], 9); rect(g, -3000, -300, 6000, 2000, '#2f323c'); for (let i = 0; i < 6; i++) rect(g, -10 - i * 4, -280 + i * 90 + i * i * 12, 20 + i * 8, 40 + i * 14, '#f2d36b'); });
      withCam(g, cam, 1, () => {
        g.beginPath(); g.rect(-3000, -3000, 6000, 6000); g.moveTo(-700, -1500); g.lineTo(700, -1500); g.lineTo(760, -250); g.lineTo(-760, -250); g.closePath(); g.fillStyle = '#2a4f5a'; g.fill('evenodd'); line(g, -700, -1500, 700, -1500, INK, 8); line(g, 700, -1500, 760, -250, INK, 8); line(g, -700, -1500, -760, -250, INK, 8);
        // visor with two photos tucked
        rect(g, -660, -1480, 560, 150, '#4a4a52', INK, 5, 20);
        photoFrame(g, -620, -1440, 110, 130, (x, y, w, h) => { g.fillStyle = '#e0c89a'; g.fillRect(x, y, w, h); drawChar(g, { who: 'maraKid', x: x + w / 2, y: y + h * 1.5, s: h * 1.8, ex: 'happy', shadow: false }); }, '#fff');
        photoFrame(g, -480, -1440, 110, 130, (x, y, w, h) => { g.fillStyle = '#f2d6e0'; g.fillRect(x, y, w, h); drawChar(g, { who: 'ella', x: x + w / 2, y: y + h * 1.5, s: h * 1.8, ex: 'happy', shadow: false }); }, '#fff');
        // mirror + rosary + air freshener
        rect(g, 60, -1500, 300, 90, '#9fb7d0', INK, 6, 20); for (let i = 0; i < 16; i++) circ(g, 200 + Math.sin(i * .5) * 30, -1400 + i * 18, 6, '#6b3a1e'); line(g, 200, -1110, 200, -1070, '#d4ac0d', 6); line(g, 186, -1094, 214, -1094, '#d4ac0d', 6);
        poly(g, [[300, -1400], [340, -1330], [300, -1260], [260, -1330]], '#5fae6e', INK, 4);
      });
    },
    fg(g, cam, o) {
        rect(g, -900, -250, 1800, 900, '#3a3a42', INK, 6); rect(g, -900, -250, 1800, 60, '#2b2b30', INK, 4);
        // dashboard figures + sticker
        rect(g, -260, -330, 70, 90, '#c0392b', INK, 4, 10); circ(g, -225, -360, 26, '#f2d9b8', INK, 3); poly(g, [[-255, -386], [-195, -386], [-225, -420]], '#d4ac0d', INK, 3);
        rect(g, 380, -320, 300, 60, '#f2d36b', INK, 4, 8); text(g, 'BASTA DRIVER, SWEET LOVER', 530, -290, 19, '#c0392b', { w: 900 });
        // steering wheel
        const wx = o.wheelX ?? 100; circ(g, wx, 260, 300, null, INK, 46); circ(g, wx, 260, 300, null, '#2b2b2b', 30); circ(g, wx, 260, 70, '#2b2b2b', INK, 6); line(g, wx - 280, 260, wx - 70, 260, '#2b2b2b', 26); line(g, wx + 280, 260, wx + 70, 260, '#2b2b2b', 26);
    },
    lights(g, cam) { withCam(g, cam, 1, () => { glow(g, 0, 200, 500, '#5fd0ff', .18); glow(g, -225, -380, 90, '#ffd27a', .4); }); },
  },

  // ===== Flashback yard (sepia applied by the shot): old wooden house, mango tree, papag =====
  yard: {
    bg(g, cam, o) {
      withCam(g, cam, .03, () => { sky(g, [[0, '#9cc8ea'], [.7, '#f2e2b6'], [1, '#f2e2b6']]); clouds(g, 3, -1800); });
      withCam(g, cam, .3, () => { mountains(g, -60, ['#9ab08a', '#7f9a74'], 8); for (let x = -2400; x < 2400; x += 600) palm(g, x, -20, 650, .1, '#5f8a4a'); });
      withCam(g, cam, 1, () => {
        rect(g, -3000, 0, 6000, 1600, '#c9a46a'); const r = rng(8); for (let i = 0; i < 60; i++) ell(g, -2000 + r() * 4000, 60 + r() * 1200, 20 + r() * 40, 5 + r() * 6, 'rgba(90,60,30,.15)');
        rect(g, -900, -900, 1200, 900, '#8a6440', INK, 6); for (let x = -900; x < 300; x += 60) line(g, x, -900, x, 0, 'rgba(0,0,0,.2)', 3); poly(g, [[-980, -900], [380, -900], [300, -1180], [-900, -1180]], '#8f969c', INK, 6); for (let x = -880; x < 300; x += 50) line(g, x, -1175, x - 10, -905, 'rgba(0,0,0,.18)', 3);
        rect(g, -760, -620, 260, 260, '#2a1a10', INK, 5); rect(g, -340, -700, 220, 700, '#4a3624', INK, 5); rect(g, -760, -640, 260, 30, '#5a4028', INK, 4);
        tree(g, 900, 0, 1.2);
        // papag (bamboo bed) under the tree
        rect(g, 420, -170, 620, 40, '#c9b06a', INK, 5); for (let i = 0; i < 12; i++) line(g, 430 + i * 50, -168, 430 + i * 50, -132, 'rgba(0,0,0,.25)', 3); for (const lx of [440, 1020]) line(g, lx, -130, lx, 0, '#8a7a4a', 12);
        line(g, -1500, -700, -1500, 0, '#6b4a2b', 12); line(g, 300, -720, 300, -660, '#6b4a2b', 12); curve(g, [[-1500, -700], [-600, -620], [300, -700]], INK, 3);
        ['#c0392b', '#f4a6c4', '#2457c5', '#f2f2ee', '#e9b949'].forEach((c, i) => rect(g, -1380 + i * 160, -660 + Math.sin(i) * 10, 110, 150, c, INK, 4));
        if (o.truck) truckSide(g, -1700, 30, .55);
        for (const [x, y, c] of [[600, 320, '#f4f1ea'], [760, 420, '#b5651d']]) { ell(g, x, y, 50, 36, c, INK, 4); circ(g, x + 44, y - 34, 22, c, INK, 4); poly(g, [[x + 62, y - 36], [x + 82, y - 30], [x + 62, y - 26]], '#e9b949'); poly(g, [[x + 38, y - 58], [x + 48, y - 72], [x + 54, y - 56]], '#c0392b'); }
      });
    },
    lights(g, cam) { withCam(g, cam, .03, () => glow(g, 600, -1900, 500, '#fff2c0', .6)); },
  },

  // ===== Office (day) =====
  office: {
    bg(g, cam, o) {
      withCam(g, cam, .1, () => { sky(g, [[0, '#7fb3e8'], [1, '#dcefff']]); clouds(g, 6, -1900); });
      withCam(g, cam, .3, () => cityRow(g, 31, -2600, 2600, -200, 700, 1500, ['#8aa6c8', '#a7bfd9', '#7c97ba'], .1, false));
      withCam(g, cam, 1, () => {
        g.beginPath(); g.rect(-3000, -3000, 6000, 3000); for (let i = -3; i <= 3; i++) g.rect(i * 440 - 190, -1500, 380, 900); g.fillStyle = '#e9e6df'; g.fill('evenodd');
        for (let i = -3; i <= 3; i++) { rect(g, i * 440 - 190, -1500, 380, 900, null, INK, 6); line(g, i * 440, -1500, i * 440, -600, INK, 5); }
        floorTiles(g, 0, 1800, '#b9b3a8', '#aea89c', 160); rect(g, -3000, -600, 6000, 600, '#d9d4ca');
        // cubicle partitions + desks
        for (const x of [-700, 0, 700]) { rect(g, x - 330, -520, 660, 360, '#6b7f99', INK, 5, 8); rect(g, x - 360, -170, 720, 40, '#c9b38a', INK, 5); line(g, x - 330, -130, x - 330, 0, INK, 8); line(g, x + 330, -130, x + 330, 0, INK, 8); rect(g, x - 130, -440, 260, 180, '#2b2b30', INK, 5, 6); rect(g, x - 115, -425, 230, 150, '#e8f0fa'); for (let k = 0; k < 6; k++) line(g, x - 100, -405 + k * 22, x + 60 - (k % 3) * 30, -405 + k * 22, '#9ab', 5); rect(g, x - 20, -260, 40, 90, '#2b2b30'); }
        rect(g, -500, -260, 60, 80, '#fbfbf7', INK, 4, 6); text(g, 'OK', -470, -220, 18, '#c0392b', { w: 900 }); circ(g, 280, -230, 50, '#3f7f3a', INK, 4); rect(g, 255, -200, 50, 40, '#c0603f', INK, 4);
        wallClock(g, 1250, -1200, 80, o.hh ?? 9, o.mm ?? 15); calendar(g, -1500, -1300, o.month || 'NOBYEMBRE', o.marks || [3, 4, 5], o.markTxt);
      });
    },
    lights(g, cam) { withCam(g, cam, 1, () => { for (let i = -3; i <= 3; i++) glow(g, i * 440, -1050, 380, '#ffffff', .25); }); },
  },

  // ===== Hospital corridor =====
  hospital: {
    tint: '#d8ecdf',
    bg(g, cam, o) {
      withCam(g, cam, 1, () => {
        room(g, '#f1efe8', '#c9d1cf', '#bdc6c3', '#7fa89a'); rect(g, -3000, -700, 6000, 700, '#9fd0bd'); line(g, -3000, -700, 3000, -700, INK, 4);
        for (const x of [-1300, 700]) { rect(g, x, -1050, 360, 1050, '#d8e4ea', INK, 6); rect(g, x + 50, -950, 260, 200, '#9fc3e0', INK, 4); circ(g, x + 320, -500, 14, '#888', INK, 3); }
        rect(g, -500, -1330, 760, 140, '#c0392b', INK, 6, 10); text(g, o.sign || 'EMERGENCY ROOM', -120, -1260, 56, '#fff', { w: 900 });
        for (const x of [-1100, 300]) rect(g, x, -1950, 500, 70, '#ffffff', INK, 4, 10);
        rect(g, 1250, -900, 320, 120, '#fbfbf7', INK, 4); text(g, 'BAWAL', 1410, -870, 30, '#c0392b', { w: 900 }); text(g, 'MANIGARILYO', 1410, -830, 26, '#c0392b', { w: 900 });
        // bench
        rect(g, -1600, -230, 700, 40, '#2f6fd6', INK, 5); for (let i = 0; i < 4; i++) rect(g, -1580 + i * 170, -380, 150, 150, '#2f6fd6', INK, 4, 20); line(g, -1560, -190, -1560, 0, INK, 8); line(g, -940, -190, -940, 0, INK, 8);
        // wheelchair
        circ(g, 1350, -110, 110, null, INK, 10); rect(g, 1280, -360, 200, 30, '#555', INK, 4); rect(g, 1440, -560, 30, 230, '#555', INK, 4);
      });
    },
    lights(g, cam) { withCam(g, cam, 1, () => { for (const x of [-850, 550]) glow(g, x, -1915, 420, '#ffffff', .35); }); },
  },

  // ===== Family sala / kitchen at night (confession; plastic bag of Tatay's things) =====
  sala: {
    tint: '#b0a6c8',
    bg(g, cam, o) {
      withCam(g, cam, .05, () => { sky(g, [[0, '#0a1124'], [1, '#1d2c4a']], 80, 9); moon(g, 620, -1250, 55); });
      withCam(g, cam, 1, () => {
        g.beginPath(); g.rect(-3000, -3000, 6000, 3000); g.rect(380, -1450, 520, 560); g.fillStyle = '#d9c7a2'; g.fill('evenodd'); for (let y = -2600; y < 0; y += 140) line(g, -3000, y, 3000, y, 'rgba(0,0,0,.05)', 3);
        rect(g, -3000, -40, 6000, 40, '#6b4a2b'); floorTiles(g, 0, 1800, '#d8c9a8', '#c9b68f', 120);
        rect(g, 370, -1460, 540, 580, null, '#5a4028', 18); for (let i = 1; i < 6; i++) line(g, 380 + i * 520 / 6, -1450, 380 + i * 520 / 6, -890, '#2b2b2b', 5);
        rect(g, 300, -1520, 180, 700, '#c0603f', INK, 4); rect(g, 820, -1520, 180, 700, '#c0603f', INK, 4); for (let i = 0; i < 6; i++) { line(g, 330 + i * 26, -1520, 330 + i * 26, -820, 'rgba(0,0,0,.15)', 4); line(g, 850 + i * 26, -1520, 850 + i * 26, -820, 'rgba(0,0,0,.15)', 4); }
        // altar with Tatay's photo (black ribbon), Sto. Niño, candles
        rect(g, -1250, -900, 600, 40, '#6b4a2b', INK, 5); photoFrame(g, -1060, -1160, 200, 250, (x, y, w, h) => tatayPhoto(g, x, y, w, h), '#c9a033', true);
        rect(g, -1200, -1050, 80, 150, '#c0392b', INK, 4, 10); circ(g, -1160, -1080, 34, '#f2d9b8', INK, 3); poly(g, [[-1195, -1110], [-1125, -1110], [-1160, -1150]], '#d4ac0d', INK, 3);
        for (const cx of [-800, -720]) { rect(g, cx - 12, -990, 24, 90, '#fbf7ef', INK, 3); ell(g, cx, -1004, 8, 16, '#ffb347'); }
        // wall: wedding photo + family portrait + clock + calendar
        photoFrame(g, -380, -1500, 260, 320, (x, y, w, h) => { g.fillStyle = '#e8dcc0'; g.fillRect(x, y, w, h); drawChar(g, { who: 'tatayYoung', x: x + w * .32, y: y + h * 1.25, s: h * 1.3, ex: 'smile', shadow: false }); drawChar(g, { who: { body: '#fbfaf5', hair: 'bun', hairCol: '#1e1a1a', pattern: 'lace' }, x: x + w * .7, y: y + h * 1.25, s: h * 1.25, ex: 'smile', shadow: false }); }, '#fff');
        photoFrame(g, -20, -1450, 300, 220, (x, y, w, h) => { g.fillStyle = '#9cc0e8'; g.fillRect(x, y, w, h); [['tatay', .18], ['nanayHome', .38], ['mara', .58], ['paolo', .74], ['kim', .9]].forEach(([w2, f]) => drawChar(g, { who: w2, x: x + w * f, y: y + h * 1.4, s: h * 1.5, ex: 'smile', shadow: false })); }, '#6b4a2b');
        wallClock(g, 1250, -1350, 90, o.hh ?? 2, o.mm ?? 10); calendar(g, -1700, -1400, 'NOBYEMBRE', [14], '✝');
      });
    },
    props(g, o) { return [{ y: 0, d: () => {
        // table
        rect(g, -700, -330, 1400, 50, '#8a5a2b', INK, 6); rect(g, -690, -280, 1380, 240, '#7a4e26', INK, 5); for (const lx of [-640, 640]) line(g, lx, -40, lx, 0, INK, 14);
        rect(g, -720, -350, 1440, 24, '#e9e2d0', INK, 3); for (let i = 0; i < 12; i++) circ(g, -680 + i * 120, -338, 10, 'rgba(192,57,43,.4)');
        if (o.bag !== false) { g.save(); g.globalAlpha = .85; rect(g, 250, -560, 200, 220, 'rgba(225,235,240,.85)', INK, 4, 20); g.restore(); text(g, 'PATIENT BELONGINGS', 350, -470, 15, '#c0392b', { w: 900 }); rect(g, 290, -430, 100, 60, '#6b4a2b', INK, 3, 4); }
        if (o.envelope) { const ex = o.envX ?? -560; rect(g, ex - 70, -400, 140, 90, '#e8d6a8', INK, 4); line(g, ex - 70, -400, ex, -355, INK, 3); line(g, ex + 70, -400, ex, -355, INK, 3); g.save(); g.translate(ex + 150, -380); g.rotate(-.12); rect(g, -55, -75, 110, 130, '#fbfbf7', INK, 4); g.beginPath(); g.rect(-45, -65, 90, 92); g.clip(); g.fillStyle = '#f4d6e0'; g.fillRect(-45, -65, 90, 92); drawChar(g, { who: { kid: true, body: '#fbfaf5', hair: 'short', hairCol: '#1e1a1a', mole: true }, x: 0, y: 110, s: 170, ex: 'closed', shadow: false }); g.restore(); text(g, 'Ella, 1 buwan', ex + 150, -310, 15, '#5a4a3a', { w: 700, font: 'Georgia, serif' }); }
        rect(g, 1150, -420, 280, 420, '#6b4a2b', INK, 5); rect(g, 1170, -400, 240, 380, '#5a3a22'); rect(g, 1180, -470, 220, 60, '#f2f2ee', INK, 4, 12); // ref/cabinet
      } }]; },
    lights(g, cam, o) { withCam(g, cam, 1, () => { glow(g, 0, -1700, 900, '#ffcf8a', .5); for (const cx of [-800, -720]) glow(g, cx, -1004, 110, '#ffb347', .8); }); withCam(g, cam, .05, () => glow(g, 620, -1250, 260, '#bcd0ff', .4)); },
  },

  // ===== Tatay & Nanay's bedroom (night): Mara alone with the phone =====
  bedroom: {
    tint: '#8a96c8',
    bg(g, cam, o) {
      withCam(g, cam, .05, () => { sky(g, [[0, '#070c20'], [1, '#1b2a4c']], 90, 5); moon(g, -720, -1350, 60); });
      withCam(g, cam, 1, () => {
        g.beginPath(); g.rect(-3000, -3000, 6000, 3000); g.rect(-1000, -1550, 520, 600); g.fillStyle = '#b9c6d8'; g.fill('evenodd'); rect(g, -1010, -1560, 540, 620, null, '#5a4028', 18); for (let i = 1; i < 5; i++) line(g, -1000 + i * 104, -1550, -1000 + i * 104, -950, '#2b2b2b', 5);
        rect(g, -3000, -40, 6000, 40, '#6b4a2b'); floorTiles(g, 0, 1800, '#a9b0bf', '#9aa1b0', 120);
        // aparador with mirror, Tatay's cap + jacket on a nail
        rect(g, 600, -1500, 560, 1500, '#6b4a2b', INK, 6); rect(g, 640, -1450, 230, 900, '#9fb7d0', INK, 5); rect(g, 890, -1450, 230, 900, '#5a3a22', INK, 5); for (let i = 0; i < 2; i++) rect(g, 640, -500 + i * 230, 480, 200, '#5a3a22', INK, 4);
        circ(g, 400, -1300, 8, INK); g.save(); g.translate(400, -1290); g.beginPath(); g.arc(0, 40, 70, Math.PI, 0); g.closePath(); fillStroke(g, '#2f5d8a', INK, 6); ell(g, 50, 40, 70, 14, '#244a70', INK, 5); text(g, 'DRIVER', 0, 10, 20, '#f2d36b', { w: 900 }); g.restore();
        rect(g, 260, -1180, 280, 480, '#5a6b3a', INK, 5, 30); line(g, 400, -1180, 400, -700, INK, 4);
        calendar(g, -300, -1450, 'NOBYEMBRE', [2, 3, 9, 10, 16, 17, 23, 24], 'B');
        // bed
        rect(g, -1500, -560, 1700, 140, '#6b4a2b', INK, 6); rect(g, -1460, -430, 1620, 240, '#e8d8e8', INK, 6, 20); for (let i = 0; i < 9; i++) circ(g, -1380 + i * 180, -320, 30, 'rgba(200,120,170,.35)'); rect(g, -1500, -200, 1700, 70, '#6b4a2b', INK, 6); for (const lx of [-1480, 180]) line(g, lx, -130, lx, 0, INK, 18);
        rect(g, -1420, -530, 380, 110, '#fbfbf7', INK, 5, 40);
        // lampshade
        rect(g, 300, -600, 200, 600, '#8a5a2b', INK, 5); line(g, 400, -600, 400, -760, INK, 8); poly(g, [[330, -900], [470, -900], [510, -760], [290, -760]], '#f2d6a0', INK, 5);
      });
    },
    lights(g, cam) { withCam(g, cam, 1, () => { glow(g, 400, -830, 420, '#ffcf8a', .55); }); withCam(g, cam, .05, () => glow(g, -720, -1350, 260, '#bcd0ff', .5)); },
  },

  // ===== Sari-sari store (day): gossip bench =====
  store: {
    bg(g, cam, o) {
      withCam(g, cam, .03, () => { sky(g, [[0, '#6fa8e0'], [1, '#d8ecff']]); clouds(g, 9, -1900); });
      withCam(g, cam, .5, () => { cityRow(g, 41, -2600, 2600, 0, 450, 800, ['#e8c4a0', '#c9d8a8', '#e8b0a0', '#b0c8e0'], .0); pole(g, 1400, 0, 1500); wires(g, [[-2600, -1400], [1280, -1420], [1520, -1420], [2600, -1400]], 60); });
      withCam(g, cam, 1, () => {
        concreteGround(g, 0, 1600, '#9a9a94');
        rect(g, -1100, -1100, 1700, 1100, '#e8c06a', INK, 6); rect(g, -1150, -1200, 1800, 130, '#c0392b', INK, 6); text(g, 'ALING NENA SARI-SARI STORE', -250, -1135, 58, '#fff', { w: 900 });
        rect(g, -1000, -1000, 1000, 520, '#3a2a20', INK, 5); for (let i = 0; i < 13; i++) line(g, -1000 + i * 83, -1000, -1000 + i * 83, -480, '#2b2b2b', 6); for (let j = 0; j < 4; j++) line(g, -1000, -1000 + j * 130, 0, -1000 + j * 130, '#2b2b2b', 5);
        const r = rng(2); for (let k = 0; k < 6; k++) for (let i = 0; i < 4; i++) rect(g, -960 + k * 160, -980 + i * 34, 60, 30, ['#e74c3c', '#f2c94c', '#2f6fd6', '#2ecc71'][Math.floor(r() * 4)], INK, 2, 3);
        for (let i = 0; i < 4; i++) { rect(g, -900 + i * 120, -620, 90, 120, 'rgba(220,240,255,.6)', INK, 4, 14); for (let k = 0; k < 5; k++) circ(g, -880 + i * 120 + (k % 3) * 25, -560 + Math.floor(k / 3) * 30, 11, ['#e74c3c', '#f2c94c', '#2ecc71'][k % 3]); }
        rect(g, -1000, -480, 1000, 40, '#6b4a2b', INK, 5);
        rect(g, 100, -1000, 400, 180, '#fbfbf7', INK, 5); text(g, 'LOAD DITO', 300, -945, 46, '#c0392b', { w: 900 }); text(g, 'GCASH • PADALA', 300, -880, 30, '#2f6fd6', { w: 800 });
        rect(g, 140, -760, 320, 120, '#fbfbf7', INK, 5); text(g, 'BAWAL ANG UTANG', 300, -718, 28, '#111', { w: 900 }); text(g, 'BUKAS PWEDE', 300, -674, 26, '#c0392b', { w: 800 });
        rect(g, 100, -600, 420, 600, '#c0392b', INK, 6, 14); rect(g, 140, -560, 340, 420, '#bfe3f5', INK, 4, 8); for (let k = 0; k < 3; k++) for (let i = 0; i < 6; i++) rect(g, 160 + i * 52, -540 + k * 140, 36, 110, ['#7a3a1a', '#2ecc71', '#f2c94c'][k], INK, 2, 8); text(g, 'COLD DRINKS', 310, -90, 30, '#fff', { w: 900 });
        // bench
        rect(g, -1500, -230, 1300, 40, '#8a5a2b', INK, 5); for (const lx of [-1460, -240]) line(g, lx, -190, lx, 0, INK, 12);
        ell(g, 900, 120, 110, 40, '#c9a46a', INK, 4); circ(g, 990, 90, 44, '#c9a46a', INK, 4); line(g, 975, 90, 1000, 90, INK, 3);
      });
    },
    lights(g, cam) { withCam(g, cam, .03, () => glow(g, -600, -1900, 520, '#fff6d0', .5)); },
  },

  // ===== Boarding-house row near the bus terminal (day) =====
  paupahan: {
    bg(g, cam, o) {
      withCam(g, cam, .03, () => { sky(g, [[0, '#f2b874'], [.5, '#f9d79a'], [1, '#f9e2b8']]); clouds(g, 12, -1800, 'rgba(255,240,220,.8)'); });
      withCam(g, cam, .45, () => { rect(g, -2600, -500, 5200, 500, '#9a9a94'); bus(g, -1200, 0, 1, '#e8b13c', 'BICOL'); bus(g, 300, 0, 1, '#5fae6e', 'NAGA'); bus(g, 1700, 0, 1, '#2f6fd6', 'DAET'); rect(g, -2600, -1050, 5200, 120, '#c0392b', INK, 5); text(g, 'BUS TERMINAL', 0, -990, 70, '#fff', { w: 900 }); pole(g, -2000, 0, 1500); pole(g, 2100, 0, 1500); wires(g, [[-2600, -1400], [-2120, -1420], [-1880, -1420], [1980, -1420], [2220, -1420], [2600, -1400]], 70); });
      withCam(g, cam, 1, () => {
        concreteGround(g, 0, 1600, '#8f8e88');
        rect(g, -1400, -1000, 2800, 1000, '#d9c39a', INK, 6); poly(g, [[-1480, -1000], [1480, -1000], [1400, -1150], [-1400, -1150]], '#8f969c', INK, 6);
        for (let i = 0; i < 4; i++) { const x = -1250 + i * 680; rect(g, x, -760, 280, 760, ['#5a7bd0', '#c0603f', '#3f7f3a', '#8a5a2b'][i], INK, 6); circ(g, x + 240, -380, 14, '#d4ac0d', INK, 3); rect(g, x + 100, -880, 80, 70, '#fbfbf7', INK, 4); text(g, String(i + 1), x + 140, -845, 44, INK, { w: 900 }); win(g, x + 330, -700, 240, 220, '#3a3530', true); }
        rect(g, -1340, -560, 300, 150, '#c9a46a', INK, 4); text(g, 'ROOM FOR', -1190, -510, 34, '#c0392b', { w: 900, rot: -.05 }); text(g, 'RENT', -1190, -460, 40, '#c0392b', { w: 900, rot: -.05 });
        line(g, -1400, -900, 1400, -880, INK, 3); ['#e74c3c', '#fbfbf7', '#2457c5', '#f2c94c'].forEach((c, i) => rect(g, -700 + i * 130, -890, 90, 120, c, INK, 3));
        for (const [x, c] of [[1100, '#c0603f'], [1220, '#3f7f3a']]) { rect(g, x - 40, -120, 80, 120, c, INK, 4, 6); circ(g, x, -170, 60, '#4f8f4a', INK, 4); }
      });
    },
    lights(g, cam) { withCam(g, cam, .03, () => glow(g, 800, -700, 900, '#ffcf8a', .45)); },
  },

  // ===== Ella's room inside the paupahan (warm afternoon) =====
  ellaRoom: {
    tint: '#ffe2c0',
    bg(g, cam, o) {
      withCam(g, cam, .05, () => { sky(g, [[0, '#f2b874'], [1, '#f9e2b8']]); });
      withCam(g, cam, 1, () => {
        g.beginPath(); g.rect(-3000, -3000, 6000, 3000); g.rect(700, -1500, 460, 520); g.fillStyle = '#e8d8b0'; g.fill('evenodd'); for (let x = -3000; x < 3000; x += 240) line(g, x, -2600, x, 0, 'rgba(0,0,0,.06)', 4);
        rect(g, 690, -1510, 480, 540, null, '#5a4028', 18); for (let i = 1; i < 5; i++) line(g, 700 + i * 92, -1500, 700 + i * 92, -980, '#2b2b2b', 5); rect(g, 640, -1560, 160, 640, '#f2c94c', INK, 4); rect(g, 1060, -1560, 160, 640, '#f2c94c', INK, 4);
        rect(g, -3000, -40, 6000, 40, '#6b4a2b'); floorTiles(g, 0, 1800, '#d8b88a', '#caa87a', 120);
        // wall of drawings + photos
        const draw = (x, y, rot, t, kind) => { g.save(); g.translate(x, y); g.rotate(rot); rect(g, -130, -100, 260, 200, '#fbfbf7', INK, 4); rect(g, -40, -112, 80, 26, 'rgba(255,255,200,.75)'); if (kind === 'truck') drawToyTruck(g, 0, 40, 1.6, true); if (kind === 'fam') { for (const [dx, s2] of [[-50, 1], [40, .7]]) { circ(g, dx, -10 + (1 - s2) * 60, 30 * s2, null, '#2457c5', 5); line(g, dx, 20 + (1 - s2) * 60, dx, 70, '#2457c5', 5); } } if (kind === 'heart') { text(g, '♥', 0, 10, 110, '#e8574a'); } text(g, t, 0, -65, 22, '#c0392b', { w: 900, font: '"Comic Sans MS", Inter' }); g.restore(); };
        draw(-1000, -1330, -.06, 'PAPA KO, DRIVER', 'truck'); draw(-700, -1370, .05, 'AKO AT SI PAPA', 'fam'); draw(-860, -1090, .04, 'I ♥ U PAPA', 'heart');
        photoFrame(g, -520, -1130, 170, 210, (x, y, w, h) => { g.fillStyle = '#9cc0e8'; g.fillRect(x, y, w, h); drawChar(g, { who: 'tatay', x: x + w * .38, y: y + h * 1.45, s: h * 1.5, ex: 'happy', shadow: false }); drawChar(g, { who: 'ella', x: x + w * .75, y: y + h * 1.2, s: h * 1.0, ex: 'happy', shadow: false }); }, '#fff');
        photoFrame(g, -330, -1180, 150, 180, (x, y, w, h) => { g.fillStyle = '#f2d6e0'; g.fillRect(x, y, w, h); drawChar(g, { who: 'ella', x: x + w / 2, y: y + h * 1.45, s: h * 1.6, ex: 'smile', shadow: false }); }, '#fff');
        // medals + shelf of carved wooden trucks
        for (let i = 0; i < 3; i++) { curve(g, [[-150 + i * 80, -1400], [-130 + i * 80, -1300], [-110 + i * 80, -1400]], ['#2457c5', '#c0392b', '#2ecc71'][i], 6); circ(g, -130 + i * 80, -1290, 24, '#d4ac0d', INK, 3); }
        text(g, 'WITH HONORS', -50, -1460, 22, '#2457c5', { w: 900 });
        rect(g, -300, -930, 640, 30, '#8a5a2b', INK, 5); for (let i = 0; i < 4; i++) drawToyTruck(g, -220 + i * 150, -936, .85 - i * .05, true);
        // small bed with stuffed toy, electric fan
        rect(g, -1500, -420, 900, 160, '#f4a6c4', INK, 6, 16); rect(g, -1500, -300, 900, 60, '#8a5a2b', INK, 5); for (const lx of [-1480, -620]) line(g, lx, -240, lx, 0, INK, 14); rect(g, -1460, -480, 260, 90, '#fbfbf7', INK, 5, 30); circ(g, -840, -470, 60, '#c9a46a', INK, 4); circ(g, -880, -525, 24, '#c9a46a', INK, 4); circ(g, -800, -525, 24, '#c9a46a', INK, 4);
        line(g, 1350, -700, 1350, 0, '#7a8a9a', 12); ell(g, 1350, 0, 90, 20, '#7a8a9a', INK, 4); circ(g, 1350, -760, 130, null, '#7a8a9a', 10); for (let i = 0; i < 3; i++) { const a = i * 2.1; ell(g, 1350 + Math.cos(a) * 60, -760 + Math.sin(a) * 60, 55, 25, '#9fd0e8', INK, 3, a); }
        // small ref (optionally open with untouched cake)
        const rx = o.refX ?? 380; rect(g, rx - 200, -760, 400, 760, '#e9eef2', INK, 6, 20); line(g, rx - 200, -520, rx + 200, -520, INK, 5);
        if (o.refOpen) { rect(g, rx - 180, -500, 360, 480, '#f4fbff', INK, 4, 8); line(g, rx - 180, -260, rx + 180, -260, '#9ab', 5); rect(g, rx - 130, -400, 260, 130, '#f8d7e3', INK, 4, 10); rect(g, rx - 130, -400, 260, 36, '#fbfbf7', INK, 3, 10); text(g, 'HAPPY 9th', rx, -330, 26, '#c0392b', { w: 900 }); text(g, 'BIRTHDAY ELLA', rx, -295, 22, '#c0392b', { w: 900 }); line(g, rx, -400, rx, -440, '#5fb0e8', 7); line(g, rx - 30, -400, rx - 30, -432, '#f2c94c', 7); poly(g, [[rx + 200, -760], [rx + 470, -700], [rx + 470, 60], [rx + 200, 0]], '#dfe6ea', INK, 6); }
        else rect(g, rx + 150, -460, 16, 120, '#9ab', INK, 3, 6);
      });
    },
    lights(g, cam, o) { withCam(g, cam, 1, () => { glow(g, 930, -1240, 700, '#ffcf8a', .55); if (o.refOpen) glow(g, o.refX ?? 380, -260, 300, '#e8f6ff', .3); }); },
  },

  // ===== Cemetery (day / golden hour): apartment-type tombs, white tent, gate =====
  cemetery: {
    bg(g, cam, o) {
      const gold = o.gold;
      withCam(g, cam, .03, () => { sky(g, gold ? [[0, '#5a6fae'], [.55, '#f0a47a'], [.8, '#ffd6a0'], [1, '#ffe8c0']] : [[0, '#5e9be0'], [1, '#cfe7ff']]); clouds(g, 14, -1900, gold ? 'rgba(255,200,170,.7)' : 'rgba(255,255,255,.9)'); if (gold) circ(g, -500, -700, 110, '#fff2c0'); });
      withCam(g, cam, .35, () => { for (let x = -2600; x < 2600; x += 700) tree(g, x, 0, .9, gold ? '#4a6a3a' : '#4f8f4a'); });
      withCam(g, cam, 1, () => {
        rect(g, -3000, 0, 6000, 1600, gold ? '#9a8f6a' : '#8fae6a'); rect(g, -3000, 0, 6000, 400, gold ? '#b0a07a' : '#c9c3b5'); for (let x = -3000; x < 3000; x += 160) line(g, x, 0, x - 100, 400, 'rgba(0,0,0,.08)', 3);
        // apartment-type tombs
        const nx = o.nitsoX ?? 200; rect(g, nx - 900, -1300, 1800, 1300, '#bdb8ae', INK, 6); const names = ['MARIA C.', 'J. DELA ROSA', 'PEDRO M.', 'LUZ A.', 'ANTONIO B.', 'ROSA T.', 'E. SANTOS', 'C. LIM', 'F. REYES', 'D. CRUZ', 'L. GARCIA', 'N. VILLA', 'R. TAN', 'A. FLORES', 'M. SY'];
        for (let r2 = 0; r2 < 4; r2++) for (let c = 0; c < 5; c++) { const x = nx - 860 + c * 345, y = -1260 + r2 * 315; if (r2 === 3 && c === 2) { rect(g, x, y, 325, 295, '#2a2a2a', INK, 5); continue; } rect(g, x, y, 325, 295, '#e6e1d6', INK, 5); rect(g, x + 40, y + 40, 245, 150, '#d8d2c4', INK, 3); text(g, names[(r2 * 5 + c) % names.length], x + 162, y + 90, 24, '#5a5550', { w: 800 }); text(g, '✝', x + 162, y + 140, 30, '#5a5550'); ell(g, x + 60, y + 260, 30, 12, ['#e74c3c', '#f2c94c', '#fbfbf7'][(r2 + c) % 3]); }
        // white tent
        line(g, -1500, 400, -1500, -1500, '#ddd', 16); line(g, 1900, 400, 1900, -1500, '#ddd', 16); g.beginPath(); g.moveTo(-1700, -1700); g.lineTo(2100, -1700); g.lineTo(2100, -1480); for (let i = 38; i >= 0; i--) g.quadraticCurveTo(-1700 + (i + .5) * 100, -1420, -1700 + i * 100, -1480); g.closePath(); fillStroke(g, '#fbfbf7', INK, 6);
        // gate arch on the left
        if (o.gate !== false) { const gx = o.gateX ?? -2100; rect(g, gx - 420, -1300, 100, 1300, '#cfc8bb', INK, 6); rect(g, gx + 320, -1300, 100, 1300, '#cfc8bb', INK, 6); g.beginPath(); g.moveTo(gx - 420, -1300); g.quadraticCurveTo(gx, -1650, gx + 420, -1300); g.lineTo(gx + 420, -1200); g.quadraticCurveTo(gx, -1520, gx - 420, -1200); g.closePath(); fillStroke(g, '#cfc8bb', INK, 6); text(g, 'SEMENTERYO', gx, -1400, 54, '#5a4a3a', { w: 900 }); for (let i = 0; i < 10; i++) line(g, gx - 300 + i * 66, -1050, gx - 300 + i * 66, 0, '#1a1a1a', 7); line(g, gx - 320, -1050, gx + 320, -1050, '#1a1a1a', 8); line(g, gx - 320, -500, gx + 320, -500, '#1a1a1a', 8); }
        // white balloons
        if (o.balloons !== false) for (let i = 0; i < 5; i++) { const bx = 1500 + i * 70, by = -1100 - (i % 2) * 90; curve(g, [[bx, by + 60], [bx - 10, by + 300], [1600, -300]], '#888', 2); ell(g, bx, by, 46, 56, '#fbfbf7', INK, 4); }
        if (o.casket) { rect(g, nx - 120, -120, 900, 120, '#5a5550', INK, 5); coffin(g, nx + 330, -120, .8); }
      });
    },
    lights(g, cam, o) { withCam(g, cam, .03, () => glow(g, o.gold ? -500 : 900, o.gold ? -700 : -2000, o.gold ? 900 : 700, o.gold ? '#ffd38a' : '#fff6d0', o.gold ? .8 : .5)); },
  },

  // ===== Reverse angle of the wake: mourners face the camera; the open gate and the street behind them =====
  burolRev: {
    tint: '#8d9fd6',
    bg(g, cam, o) {
      withCam(g, cam, .03, () => { sky(g, [[0, '#070b1e'], [.6, '#17254a'], [1, '#2b3f6e']], 220, 6); moon(g, o.moonX ?? -380, o.moonY ?? -1350, 75); });
      withCam(g, cam, .25, () => cityRow(g, 17, -2600, 2600, -80, 500, 1100, ['#223259', '#2a3a66'], .35, false));
      withCam(g, cam, .55, () => { cityRow(g, 23, -2600, 2600, -40, 420, 700, ['#4a5f8e', '#6a7fae', '#5a6f9e'], .5); pole(g, 900, -40, 1400); wires(g, [[-2600, -1300], [780, -1320], [1020, -1320], [2600, -1300]], 60); rect(g, -2600, -40, 5200, 60, '#3d404b'); });
      withCam(g, cam, 1, () => {
        concreteGround(g, -40, 1600, '#5f6370');
        // fence + open gate at the back
        for (const sx of [-1, 1]) { rect(g, sx > 0 ? 400 : -1800, -560, 1400, 560, '#d8cbb2', INK, 6); for (let i = 0; i < 12; i++) line(g, (sx > 0 ? 450 : -1750) + i * 110, -520, (sx > 0 ? 450 : -1750) + i * 110, -320, '#2b2b2b', 6); line(g, sx > 0 ? 400 : -1800, -320, sx > 0 ? 1800 : -400, -320, INK, 5); }
        rect(g, -420, -760, 90, 760, '#cfc8bb', INK, 6); rect(g, 330, -760, 90, 760, '#cfc8bb', INK, 6);
        for (const sx of [-1, 1]) { const x0 = sx * 420, x1 = sx * 760; g.beginPath(); g.moveTo(x0, -660); g.lineTo(x1, -720); g.lineTo(x1, 90); g.lineTo(x0, 0); g.closePath(); g.strokeStyle = '#1a1a1a'; g.lineWidth = 9; g.stroke(); for (let i = 1; i < 8; i++) { const t = i / 8, x = x0 + (x1 - x0) * t; line(g, x, -660 - 60 * t, x, 90 * t, '#1a1a1a', 6); } line(g, x0, -330, x1, -315, '#1a1a1a', 7); }
        lamp(g, o.lampX ?? -650, -40, 1200, 1);
        if (o.trike !== false) tricycle(g, 1050, -30, .6, '#2457c5', 'TODA 3');
        line(g, -1100, 900, -1100, -1300, '#9aa0a8', 18); line(g, 1100, 900, 1100, -1300, '#9aa0a8', 18);
      });
    },
    props(g, o) {
      const out = []; const r = rng(7);
      if (o.chairs !== false) for (const row of (o.rows || [[300, .85], [560, 1.0], [820, 1.15]])) for (let i = -4; i <= 4; i++) { if (i === 0) continue; const x = i * 210; const col = r() < .25 ? '#5fae6e' : '#f2f2ee'; out.push({ y: row[0] - 1, d: () => monobloc(g, x, row[0], row[1], col) }); }
      if (o.tables !== false) { out.push({ y: 200, d: () => cardTable(g, -980, 200, 340, 3) }); out.push({ y: 220, d: () => cardTable(g, 980, 220, 320, 2) }); }
      return out;
    },
    fg(g, cam, o) {
      g.beginPath(); g.moveTo(-1400, -1500); g.lineTo(1400, -1500); g.lineTo(1400, -1260); for (let i = 28; i >= 0; i--) g.quadraticCurveTo(-1400 + (i + .5) * 100, -1200, -1400 + i * 100, -1260); g.closePath(); fillStroke(g, '#2f6fd6', INK, 6);
      for (let i = 0; i < 28; i += 2) rect(g, -1400 + i * 100, -1500, 100, 240, 'rgba(255,255,255,.85)');
      curve(g, [[-1300, -1180], [-650, -1060], [0, -1180]], INK, 3); curve(g, [[0, -1180], [650, -1060], [1300, -1180]], INK, 3); for (let i = 0; i <= 12; i++) { const t = i / 12, x = -1300 + t * 2600, y = -1180 + Math.sin((t * 2 % 1) * Math.PI) * 110; circ(g, x, y + 14, 14, '#ffe7a8', INK, 3); }
      if (o.heads) for (const [x, y, s, c] of o.heads) backHead(g, x, y, s, c);
    },
    lights(g, cam, o) {
      withCam(g, cam, .03, () => glow(g, o.moonX ?? -380, o.moonY ?? -1350, 360, '#bcd0ff', .5));
      withCam(g, cam, 1, () => { for (let i = 0; i <= 12; i++) { const t = i / 12, x = -1300 + t * 2600, y = -1180 + Math.sin((t * 2 % 1) * Math.PI) * 110; glow(g, x, y + 14, 120, '#ffcf7a', .7); } const lx = (o.lampX ?? -650) + 142; glow(g, lx, -1270, 200, '#fff0c0', .9); cone(g, lx, -1250, 25, 420, 1250, '#ffe8b0', .22); glow(g, 0, 300, 1100, '#ffcf7a', .22); });
    },
  },

  // ===== Phone close-up background: dark, out-of-focus bokeh =====
  bokeh: {
    bg(g, cam, o) {
      g.save(); g.fillStyle = lingrad(g, 0, 0, 0, H, o.stops || [[0, '#0b1124'], [1, '#1b1a2e']]); g.fillRect(0, 0, W, H);
      const r = rng(o.seed || 3); g.globalCompositeOperation = 'lighter'; for (let i = 0; i < (o.n || 22); i++) { const x = r() * W, y = r() * H, s = 40 + r() * 120; g.globalAlpha = .12 + r() * .2; circ(g, x, y, s, (o.cols || ['#ffcf7a', '#7fa8ff', '#ff9f80'])[i % 3]); } g.restore();
    },
  },

  // ===================== Ang Huling Voice Message =====================
  // ----- Small kitchen (night): table, clock, ref, empty chair with Paolo's beanie -----
  kusina: {
    tint: '#9aa3cc',
    bg(g, cam, o) {
      withCam(g, cam, .05, () => { if (o.day) sky(g, [[0, '#8fc3ec'], [1, '#d8ecf8']]); else { sky(g, [[0, '#070c20'], [1, '#1b2a4c']], 90, 7); moon(g, 560, -1240, 60); } });
      withCam(g, cam, 1, () => {
        g.beginPath(); g.rect(-3000, -3000, 6000, 3000); g.rect(330, -1480, 480, 520); g.fillStyle = '#e3d3b0'; g.fill('evenodd');
        for (let y = -900; y < -560; y += 60) for (let x = -1500; x < -500; x += 60) rect(g, x, y, 58, 58, (x / 60 + y / 60) % 2 ? '#d7e6e2' : '#c4d9d4', 'rgba(0,0,0,.08)', 2);
        rect(g, 320, -1490, 500, 540, null, '#6b4a2b', 18); line(g, 570, -1480, 570, -960, '#6b4a2b', 10); rect(g, 280, -940, 580, 30, '#6b4a2b', INK, 4);
        rect(g, -3000, -40, 6000, 40, '#6b4a2b'); floorTiles(g, 0, 1800, '#c9b99a', '#b9a888', 120);
        // stove + pots
        rect(g, -1500, -560, 1000, 560, '#8a8f99', INK, 5); rect(g, -1480, -600, 960, 50, '#b9bec8', INK, 4); for (const px of [-1300, -900]) { rect(g, px - 90, -760, 180, 160, '#6f7680', INK, 5, 14); rect(g, px - 110, -780, 220, 30, '#5a6068', INK, 4, 10); }
        line(g, -700, -1000, -700, -900, INK, 6); for (let i = 0; i < 4; i++) line(g, -1450 + i * 80, -1020, -1450 + i * 80, -930, '#888', 6);
        // ref with magnets + photo of Paolo
        rect(g, 960, -1500, 460, 1500, '#e9edf0', INK, 6, 20); line(g, 960, -1000, 1420, -1000, INK, 5); rect(g, 1000, -1300, 18, 160, '#9aa0a8', INK, 3, 8); rect(g, 1000, -900, 18, 220, '#9aa0a8', INK, 3, 8);
        photoFrame(g, 1080, -1420, 150, 180, (x, y, w, h) => { g.fillStyle = '#9cc0e8'; g.fillRect(x, y, w, h); drawChar(g, { who: 'paoloSea', x: x + w / 2, y: y + h * 1.55, s: h * 1.7, ex: 'smile', shadow: false }); }, '#fff');
        circ(g, 1300, -1350, 20, '#e74c3c', INK, 3); circ(g, 1350, -1250, 18, '#f2c94c', INK, 3); rect(g, 1240, -1200, 130, 90, '#fff', INK, 3); text(g, 'ABC', 1305, -1155, 26, '#4a90d9', { w: 900 });
        wallClock(g, -260, -1330, 85, o.hh ?? 11, o.mm ?? 59);
        calendar(g, -60, -1260, o.month || 'MARSO', o.marks || [14], '🎂');
        if (o.party) { for (let i = 0; i < 9; i++) { const bx = -900 + i * 220; curve(g, [[bx, -1500], [bx + 110, -1440], [bx + 220, -1500]], '#c0392b', 4); poly(g, [[bx + 70, -1470], [bx + 150, -1470], [bx + 110, -1390]], ['#f2c94c', '#4a90d9', '#e74c3c'][i % 3], INK, 3); } for (const [bx, c] of [[-1000, '#e74c3c'], [-880, '#4a90d9'], [880, '#f2c94c']]) { line(g, bx, -1150, bx + 10, -900, INK, 3); ell(g, bx, -1200, 55, 68, c, INK, 4); } }
      });
    },
    props(g, o) { return [{ y: 0, d: () => {
        rect(g, -600, -420, 1200, 40, '#a8743c', INK, 6); rect(g, -620, -440, 1240, 26, '#d9e8f0', INK, 3); for (let i = 0; i < 10; i++) rect(g, -600 + i * 120, -440, 60, 26, 'rgba(74,144,217,.35)'); for (const lx of [-560, 560]) line(g, lx, -380, lx, 0, INK, 14);
        if (o.cake) { rect(g, -120, -540, 240, 100, '#fbe3ec', INK, 5, 14); rect(g, -120, -540, 240, 30, '#fbfbf7', INK, 4, 14); for (let i = 0; i < 6; i++) circ(g, -90 + i * 36, -500, 8, ['#e74c3c', '#4a90d9', '#f2c94c'][i % 3]); line(g, 0, -540, 0, -600, '#4a90d9', 8); ell(g, 0, -615, 9, 16, '#ffb347'); text(g, String(o.cake), 60, -585, 34, '#e74c3c', { w: 900 }); }
        if (o.pancit !== false) { ell(g, -400, -455, 120, 30, '#fbfbf7', INK, 4); ell(g, -400, -465, 95, 20, '#e8c37a'); }
        if (o.beanie !== false) { const cx = o.chairX ?? 420; monobloc(g, cx, 140, 1.25, '#e9e2d0'); g.save(); g.translate(cx, -95); g.beginPath(); g.arc(0, 0, 60, Math.PI, 0); g.closePath(); fillStroke(g, '#2c3e66', INK, 5); rect(g, -63, -14, 126, 22, '#33497a', INK, 4, 6); circ(g, 0, -66, 12, '#e8742c', INK, 3); g.restore(); }
      } }]; },
    lights(g, cam, o) { withCam(g, cam, 1, () => { if (!o.day) { glow(g, 0, -1650, 700, '#ffcf8a', .45); if (o.cake) glow(g, 0, -615, 160, '#ffb347', .9); } else glow(g, 570, -1220, 700, '#fff6d8', .5); }); if (!o.day) withCam(g, cam, .05, () => glow(g, 560, -1240, 240, '#bcd0ff', .45)); },
  },

  // ----- Port (day): ship hull, gangway, families seeing off seafarers -----
  pier: {
    bg(g, cam, o) {
      withCam(g, cam, .03, () => { sky(g, [[0, '#7fb4e6'], [1, '#e8f2f8']]); clouds(g, 6, -1900); });
      withCam(g, cam, .15, () => { rect(g, -4000, -620, 8000, 700, '#4f86b0'); for (let x = -3000; x < 3000; x += 180) line(g, x, -560 + (x % 3) * 40, x + 90, -560 + (x % 3) * 40, 'rgba(255,255,255,.35)', 4); for (const cx of [-1700, 1500]) { line(g, cx, -620, cx, -1500, '#c0392b', 18); line(g, cx, -1500, cx + 500, -1500, '#c0392b', 14); line(g, cx + 200, -1500, cx + 200, -1100, '#333', 3); } });
      withCam(g, cam, .5, () => {
        // ship hull
        const x0 = -2200, x1 = 1900, top = -1300;
        g.beginPath(); g.moveTo(x0, top); g.lineTo(x1, top); g.lineTo(x1 + 200, -500); g.lineTo(x0 + 100, -500); g.closePath(); fillStroke(g, '#1f3c66', INK, 8);
        rect(g, x0 + 60, -700, x1 - x0 + 20, 200, '#a33a2b'); line(g, x0, top + 60, x1 + 40, top + 60, '#f5f5f5', 10);
        text(g, o.ship || 'MV PACIFIC STAR', 600, top + 260, 110, '#f5f5f5', { w: 900 }); for (let i = 0; i < 9; i++) circ(g, -1700 + i * 260, top + 140, 26, '#9fc3e0', INK, 5);
        rect(g, -1500, top - 600, 900, 600, '#f2f2ee', INK, 6); for (let r2 = 0; r2 < 3; r2++) for (let i = 0; i < 6; i++) rect(g, -1460 + i * 145, top - 560 + r2 * 180, 100, 90, '#9fc3e0', INK, 4); rect(g, -1100, top - 900, 120, 300, '#c0392b', INK, 5);
        for (let i = 0; i < 5; i++) rect(g, 0 + i * 330, top - 260, 300, 260, ['#c0392b', '#2f7d6e', '#e8b13c', '#5a7bd0', '#8a5a2b'][i], INK, 5);
        // gangway
        poly(g, [[1250, -500], [1290, -500], [1700, 0], [1660, 0]], '#9a9a9a', INK, 4); for (let i = 0; i < 9; i++) line(g, 1270 + i * 46, -500 + i * 56, 1330 + i * 46, -540 + i * 56, '#666', 4);
      });
      withCam(g, cam, 1, () => { concreteGround(g, 0, 1800, '#a9a49a'); rect(g, -4000, -10, 8000, 30, '#e8e2d0'); for (const bx of [-900, 900]) { rect(g, bx - 40, -90, 80, 90, '#333', INK, 5, 10); ell(g, bx, -95, 60, 18, '#444', INK, 5); } });
    },
  },

  // ----- Ship deck at night (o.storm for the storm) -----
  deck: {
    tint: '#8a9acc',
    bg(g, cam, o) {
      withCam(g, cam, .03, () => { if (o.storm) { sky(g, [[0, '#05060c'], [1, '#1f2638']]); for (let i = 0; i < 6; i++) circ(g, -1600 + i * 650, -1800 + (i % 2) * 200, 420, 'rgba(30,34,48,.9)'); } else { sky(g, [[0, '#040716'], [.7, '#14234a'], [1, '#2a3f6e']], 420, 21); moon(g, o.moonX ?? -380, -1500, 95); } });
      withCam(g, cam, .2, () => { const sea = o.storm ? '#141c2c' : '#132a52'; rect(g, -4000, -480, 8000, 3000, sea); const r = rng(8); for (let i = 0; i < 90; i++) { const x = -3000 + r() * 6000, y = -440 + r() * 600; curve(g, [[x, y], [x + 40, y - (o.storm ? 40 : 10)], [x + 80, y]], o.storm ? 'rgba(200,210,230,.5)' : 'rgba(180,200,255,.28)', o.storm ? 5 : 3); }
        if (o.storm) for (let i = 0; i < 4; i++) { const x = -1800 + i * 1200; g.beginPath(); g.moveTo(x - 500, -200); g.quadraticCurveTo(x, -900, x + 300, -350); g.quadraticCurveTo(x + 420, -250, x + 600, -200); g.closePath(); fillStroke(g, '#1e2a40', INK, 5); curve(g, [[x - 100, -620], [x + 120, -760], [x + 300, -350]], 'rgba(230,240,255,.8)', 8); }
        else { g.save(); g.globalCompositeOperation = 'lighter'; for (let i = 0; i < 26; i++) rect(g, (o.moonX ?? -380) * .2 / .2 - 60 + Math.sin(i) * 40, -460 + i * 22, 120 - i * 2, 6, 'rgba(255,240,200,.25)'); g.restore(); } });
      withCam(g, cam, 1, () => {
        // deck floor + containers + mast
        rect(g, -4000, -60, 8000, 2000, '#5a6a5a'); for (let x = -3000; x < 3000; x += 160) line(g, x, -60, x - 100, 1800, 'rgba(0,0,0,.12)', 4);
        for (let i = 0; i < 4; i++) for (let k = 0; k < 2; k++) rect(g, -2200 + i * 330, -620 - k * 280 - 60, 320, 280, ['#c0392b', '#2f7d6e', '#e8b13c', '#5a7bd0'][(i + k) % 4], INK, 5);
        rect(g, 1500, -2000, 40, 1940, '#ccc', INK, 5); line(g, 1500, -1900, 1100, -60, '#555', 3); line(g, 1540, -1900, 1950, -60, '#555', 3); circ(g, 1520, -2010, 22, o.storm ? '#ff6b5a' : '#fff6c0', INK, 4);
        if (o.storm) { g.save(); g.strokeStyle = 'rgba(240,245,255,.9)'; g.lineWidth = 9; g.beginPath(); g.moveTo(700, -2400); g.lineTo(560, -1900); g.lineTo(680, -1880); g.lineTo(480, -1300); g.stroke(); g.restore(); }
      });
    },
    fg(g, cam, o) { withCam(g, cam, 1, () => { for (const y of [-120, 10]) rect(g, -4000, y + 400, 8000, 18, '#d8d8d0', INK, 4); for (let x = -3000; x < 3000; x += 260) rect(g, x, 260, 18, 300, '#d8d8d0', INK, 4); }); },
    lights(g, cam, o) { withCam(g, cam, 1, () => glow(g, 1520, -2010, 220, o.storm ? '#ff6b5a' : '#fff6c0', .8)); if (!o.storm) withCam(g, cam, .03, () => glow(g, o.moonX ?? -380, -1500, 480, '#bcd0ff', .55)); else withCam(g, cam, 1, () => glow(g, 560, -1700, 900, '#c8d8ff', .35)); },
  },

  // ----- Crew cabin (night): bunk, porthole, desk lamp, family photo -----
  cabin: {
    tint: '#a6a2c8',
    bg(g, cam, o) {
      withCam(g, cam, .05, () => { sky(g, [[0, '#050a1c'], [1, '#132a52']], 60, 4); moon(g, -500, -1250, 50); rect(g, -2000, -1120, 4000, 600, '#132a52'); });
      withCam(g, cam, 1, () => {
        g.beginPath(); g.rect(-3000, -3000, 6000, 3000); g.arc(-500, -1200, 170, 0, Math.PI * 2); g.fillStyle = '#c9cfd6'; g.fill('evenodd'); for (let x = -3000; x < 3000; x += 300) line(g, x, -3000, x, 0, 'rgba(0,0,0,.08)', 4); for (let x = -3000; x < 3000; x += 300) for (let y = -2400; y < 0; y += 300) circ(g, x + 20, y, 6, 'rgba(0,0,0,.18)');
        circ(g, -500, -1200, 190, null, '#7a8088', 40); circ(g, -500, -1200, 190, null, INK, 5); circ(g, -500, -1200, 210, null, INK, 4);
        rect(g, -3000, -40, 6000, 40, '#555'); rect(g, -3000, 0, 6000, 1800, '#7d8a8a');
        // bunk
        rect(g, 300, -1500, 1000, 60, '#5a6068', INK, 5); rect(g, 320, -1440, 960, 120, '#3f5f8a', INK, 5, 12); rect(g, 300, -700, 1000, 60, '#5a6068', INK, 5); rect(g, 320, -640, 960, 140, '#3f5f8a', INK, 5, 12); rect(g, 340, -760, 260, 90, '#f4f4f0', INK, 4, 30); for (const lx of [300, 1290]) line(g, lx, -1500, lx, 0, '#5a6068', 22);
        // photo taped + calendar with X marks + life vest
        photoFrame(g, -1200, -1380, 260, 200, (x, y, w, h) => { g.fillStyle = '#f4d6a0'; g.fillRect(x, y, w, h); drawChar(g, { who: 'jessa', x: x + w * .35, y: y + h * 1.5, s: h * 1.6, ex: 'smile', shadow: false }); drawChar(g, { who: 'migo', x: x + w * .72, y: y + h * 1.3, s: h * 1.1, ex: 'happy', shadow: false }); }, '#fff');
        rect(g, -1100, -1400, 60, 24, 'rgba(255,255,220,.7)'); calendar(g, -820, -1400, 'OKTUBRE', [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21], '✕');
        g.save(); g.translate(0, -1200); poly(g, [[-90, 0], [90, 0], [110, 300], [-110, 300]], '#e8742c', INK, 5); for (const yy of [90, 180]) rect(g, -105, yy, 210, 20, '#f2f2ee'); g.restore();
      });
    },
    props(g, o) { return [{ y: 0, d: () => { rect(g, -1500, -520, 800, 40, '#8a6a4a', INK, 5); for (const lx of [-1460, -740]) line(g, lx, -480, lx, 0, INK, 12); line(g, -820, -520, -820, -700, INK, 6); poly(g, [[-880, -820], [-760, -820], [-730, -700], [-910, -700]], '#f2d6a0', INK, 4); rect(g, -1350, -560, 110, 40, '#2c3e66', INK, 3, 6); } }]; },
    lights(g, cam) { withCam(g, cam, 1, () => glow(g, -820, -740, 380, '#ffcf8a', .6)); withCam(g, cam, .05, () => glow(g, -500, -1250, 200, '#bcd0ff', .5)); },
  },

  // ----- The house (sala): door, wedding photo, Paolo's photo, sofa; o.night, o.ribbon, o.door -----
  bahay: {
    tint: '#c8c0d8',
    bg(g, cam, o) {
      withCam(g, cam, .05, () => { if (o.night) { sky(g, [[0, '#0a1124'], [1, '#1d2c4a']], 60, 3); moon(g, 700, -1250, 55); } else sky(g, [[0, '#8fc3ec'], [1, '#e0f0f8']]); });
      withCam(g, cam, 1, () => {
        g.beginPath(); g.rect(-3000, -3000, 6000, 3000); g.rect(480, -1450, 460, 520); g.rect(-1520, -1500, 440, 1500); g.fillStyle = '#cfe0c8'; g.fill('evenodd'); for (let y = -2600; y < 0; y += 150) line(g, -3000, y, 3000, y, 'rgba(0,0,0,.05)', 3);
        rect(g, 470, -1460, 480, 540, null, '#6b4a2b', 16); line(g, 710, -1450, 710, -930, '#6b4a2b', 8);
        if (!o.night) { withCam; for (let i = 0; i < 4; i++) rect(g, -1500 + i * 110, -1480, 90, 1460, 'rgba(255,250,230,.0)'); }
        // door (o.door 0..1 open)
        const op = o.door ?? 0; rect(g, -1530, -1510, 460, 1510, null, '#6b4a2b', 18); if (op < 1) { g.save(); g.translate(-1520, 0); g.scale(1 - op * .75, 1); rect(g, 0, -1500, 440, 1500, '#8a5a2b', INK, 5); rect(g, 50, -1400, 340, 500, '#7a4e26', INK, 4); rect(g, 50, -800, 340, 600, '#7a4e26', INK, 4); circ(g, 380, -760, 18, '#d4ac0d', INK, 3); g.restore(); } else { g.fillStyle = '#e8f2d8'; g.fillRect(-1520, -1500, 440, 1500); }
        rect(g, -3000, -40, 6000, 40, '#6b4a2b'); floorTiles(g, 0, 1800, '#d8d0c0', '#c8bfa9', 120);
        // wedding photo + seaman photo (+ribbon) + small altar
        photoFrame(g, -700, -1500, 300, 240, (x, y, w, h) => { g.fillStyle = '#f2ead8'; g.fillRect(x, y, w, h); drawChar(g, { who: 'paoloHome', x: x + w * .32, y: y + h * 1.35, s: h * 1.45, ex: 'happy', shadow: false }); drawChar(g, { who: { body: '#fbfaf5', hair: 'clip', hairCol: '#2a1e1a', pattern: 'lace' }, x: x + w * .7, y: y + h * 1.35, s: h * 1.4, ex: 'happy', shadow: false }); }, '#fff');
        photoFrame(g, -230, -1460, 220, 270, (x, y, w, h) => { g.fillStyle = '#9cc0e8'; g.fillRect(x, y, w, h); drawChar(g, { who: 'paoloSea', x: x + w / 2, y: y + h * 1.55, s: h * 1.7, ex: 'smile', shadow: false }); }, '#c9a033', !!o.ribbon);
        rect(g, -260, -1130, 280, 30, '#6b4a2b', INK, 4); rect(g, -230, -1260, 60, 130, '#c0392b', INK, 4, 8); circ(g, -200, -1280, 26, '#f2d9b8', INK, 3); rect(g, -100, -1210, 20, 80, '#fbf7ef', INK, 3); ell(g, -90, -1222, 7, 13, '#ffb347');
        wallClock(g, 1250, -1350, 80, o.hh ?? 3, o.mm ?? 0);
        drawPaperBoat(g, 1250, -1050, 1.2);
        rect(g, 1150, -1030, 200, 16, '#6b4a2b', INK, 3);
      });
    },
    props(g, o) { return o.sofa === false ? [] : [{ y: -300, d: () => { const sx = o.sofaX ?? 300; rect(g, sx - 520, -520, 1040, 200, '#8a5a6a', INK, 6, 40); rect(g, sx - 560, -360, 1120, 200, '#9a6a7a', INK, 6, 30); rect(g, sx - 600, -440, 120, 300, '#8a5a6a', INK, 6, 30); rect(g, sx + 480, -440, 120, 300, '#8a5a6a', INK, 6, 30); for (const lx of [sx - 540, sx + 540]) line(g, lx, -160, lx, -60, INK, 12); } }]; },
    lights(g, cam, o) { withCam(g, cam, 1, () => { if (o.night) { glow(g, -90, -1222, 120, '#ffb347', .8); glow(g, 0, -1750, 800, '#ffcf8a', .35); } else glow(g, 710, -1200, 700, '#fff6d8', .45); }); },
  },

  // ----- Wake in the house (night): coffin, Paolo's photo, flowers, candles -----
  burol2: {
    tint: '#9aa0c8',
    bg(g, cam, o) { PW = o.photoWho || 'tatay';
      withCam(g, cam, 1, () => {
        rect(g, -3000, -3000, 6000, 3000, '#c9d6c2'); for (let y = -2600; y < 0; y += 150) line(g, -3000, y, 3000, y, 'rgba(0,0,0,.05)', 3);
        rect(g, -900, -2000, 1800, 1300, '#e9e6ee'); for (let i = 0; i < 12; i++) curve(g, [[-900 + i * 150, -2000], [-880 + i * 150, -1350], [-900 + i * 150, -700]], 'rgba(0,0,0,.07)', 6);
        photoFrame(g, -170, -1720, 340, 420, (x, y, w, h) => { g.fillStyle = '#9cc0e8'; g.fillRect(x, y, w, h); drawChar(g, { who: 'paoloSea', x: x + w / 2, y: y + h * 1.55, s: h * 1.7, ex: 'smile', shadow: false }); }, '#c9a033', true);
        text(g, o.name || 'PAOLO "PAO" SANTOS', 0, -1240, 44, '#3a3a4a', { w: 900 }); text(g, o.years || '1990 – 2023', 0, -1185, 32, '#3a3a4a', { w: 700 });
        rect(g, -3000, -40, 6000, 40, '#6b4a2b'); floorTiles(g, 0, 1800, '#b9b4c4', '#aaa4b6', 120);
        flowerStand(g, -1150, 0, 1.1); flowerStand(g, 1150, 0, 1.1, 'PAKIKIRAMAY'); candleStand(g, -720, 0); candleStand(g, 720, 0);
        coffin(g, 0, -60, 1.35);
        drawPaperBoat(g, -40, -60 - 1.35 * 395, 1.1);
      });
    },
    props(g, o) { return (o.chairs === false ? [] : [-1300, -1000, -700, 700, 1000, 1300].map(x => ({ y: 620, d: () => monobloc(g, x, 620, 1.3, '#f2f2ee') }))); },
    lights(g, cam) { withCam(g, cam, 1, () => { for (const cx of [-720, 720]) glow(g, cx, -650, 160, '#ffb347', .85); glow(g, 0, -1500, 700, '#ffe7b8', .35); }); },
  },

  // ----- Karinderya (day): pots, sign, small tables -----
  karinderya: {
    bg(g, cam, o) {
      withCam(g, cam, .05, () => { sky(g, [[0, '#8fc3ec'], [1, '#e0f0f8']]); clouds(g, 3, -1800); });
      withCam(g, cam, .4, () => { for (let i = 0; i < 6; i++) { const x = -2200 + i * 760; rect(g, x, -1400, 700, 1400, ['#e8d8b8', '#c9e0d0', '#f0c8b0'][i % 3], INK, 5); rect(g, x + 80, -1200, 200, 220, '#9fc3e0', INK, 4); rect(g, x + 380, -1200, 200, 220, '#9fc3e0', INK, 4); poly(g, [[x - 40, -1400], [x + 350, -1650], [x + 740, -1400]], '#8a3a2b', INK, 5); } });
      withCam(g, cam, 1, () => {
        rect(g, -3000, -3000, 6000, 3000, 'rgba(0,0,0,0)'); rect(g, -1300, -1700, 2600, 1700, '#f4e9d0', INK, 6); poly(g, [[-1500, -1700], [1500, -1700], [1350, -1500], [-1350, -1500]], '#c0392b', INK, 6); for (let i = 0; i < 12; i++) rect(g, -1350 + i * 225, -1520, 112, 40, '#fbfbf7');
        rect(g, -800, -1460, 1600, 150, '#f2c94c', INK, 6, 14); text(g, "KARINDERYA NI JESSA", 0, -1385, 78, '#c0392b', { w: 900 });
        rect(g, -1200, -1200, 2400, 700, '#e8dcc0', INK, 5); rect(g, 700, -1150, 380, 260, '#fff', INK, 4); text(g, 'ULAM ₱50', 890, -1060, 50, '#c0392b', { w: 900 }); text(g, 'KANIN ₱15', 890, -980, 44, '#333', { w: 800 });
        concreteGround(g, 0, 1800, '#9a958a');
      });
    },
    props(g, o) { return [{ y: -40, d: () => { rect(g, -1250, -520, 1900, 480, '#9fb7c0', INK, 6); rect(g, -1270, -560, 1940, 50, '#d8e8ec', INK, 5); for (let i = 0; i < 5; i++) { const px = -1080 + i * 360; rect(g, px - 120, -760, 240, 200, '#a0a6ae', INK, 5, 14); rect(g, px - 135, -780, 270, 30, '#8a9098', INK, 4, 10); ell(g, px, -770, 110, 14, ['#8a4a1e', '#e8c37a', '#5f8a3a', '#c0603f', '#6b3a1e'][i], null); } } }]; },
    lights(g, cam) { withCam(g, cam, 1, () => glow(g, 0, -1800, 1200, '#fff1c8', .25)); },
  },

  // ----- Tagaytay cafe: big window on Taal lake, wood interior, pendant lamps, round table -----
  kapihan: {
    tint: '#f0d2b0',
    bg(g, cam, o) {
      withCam(g, cam, .05, () => sky(g, [[0, '#a9d2ec'], [1, '#f6ecd8']]));
      withCam(g, cam, .25, () => { clouds(g, 7, -1700); mountains(g, -700, ['#7fa58a', '#6a9478'], 5);
        rect(g, -3000, -700, 6000, 500, '#86b6cc'); for (let i = 0; i < 18; i++) line(g, -1800 + i * 210, -560 + (i % 3) * 60, -1700 + i * 210, -560 + (i % 3) * 60, 'rgba(255,255,255,.5)', 4);
        poly(g, [[-250, -620], [-120, -760], [20, -750], [160, -620]], '#5f8a6a', INK, 5); });
      withCam(g, cam, 1, () => {
        g.save(); g.beginPath(); g.rect(-3000, -2400, 6000, 2400); g.rect(-1000, -1650, 2000, 1050); g.clip('evenodd');
        rect(g, -3000, -2400, 6000, 2400, '#e7cfa8'); for (let x = -3000; x < 3000; x += 90) line(g, x, -2400, x, 0, 'rgba(120,80,40,.08)', 4); g.restore();
        rect(g, -1000, -1650, 2000, 1050, null, INK, 6); for (const x of [-333, 333]) rect(g, x - 10, -1650, 20, 1050, '#7a5232', INK, 4); rect(g, -1030, -620, 2060, 40, '#7a5232', INK, 5);
        rect(g, 1150, -1500, 420, 560, '#2b2b2b', '#7a5232', 14, 6); text(g, 'KAPE', 1360, -1400, 70, '#fbf7ef', { w: 900 }); for (const [i, t] of ['Barako  ₱90', 'Latte  ₱120', 'Tablea  ₱110', 'Ube Cake ₱95'].entries()) text(g, t, 1360, -1290 + i * 80, 36, '#f2e6c8', { w: 600 });
        for (const x of [-1500, -1300]) { rect(g, x - 60, -1100, 120, 160, '#5f8a4a', INK, 4, 20); }
        rect(g, -3000, 0, 6000, 1800, '#9a6a3e'); for (let y = 30; y < 1800; y += 70) line(g, -3000, y, 3000, y, 'rgba(0,0,0,.12)', 3);
        for (const x of [-500, 500]) { line(g, x, -2400, x, -1850, INK, 4); poly(g, [[x - 70, -1780], [x + 70, -1780], [x + 40, -1850], [x - 40, -1850]], '#2b2b2b', INK, 4); circ(g, x, -1770, 22, '#ffe7a8'); }
      });
    },
    props(g, o) { const tx = o.tableX ?? 0; return [{ y: 40, d: () => { line(g, tx, -330, tx, -10, INK, 14); ell(g, tx, -10, 110, 20, '#4a3424', INK, 5); ell(g, tx, -340, 330, 50, '#c9965e', INK, 6); ell(g, tx, -352, 320, 44, '#d9a86e'); } }]; },
    lights(g, cam) { withCam(g, cam, 1, () => { for (const x of [-500, 500]) glow(g, x, -1700, 700, '#ffd89a', .35); glow(g, 0, -1100, 1200, '#fff4dc', .25); }); },
  },

  // ----- Beach at golden hour: sun on the horizon, bangka, sea -----
  dagat: {
    bg(g, cam, o) {
      withCam(g, cam, .03, () => { sky(g, [[0, '#3a2a5e'], [.45, '#e07a5a'], [.8, '#f6b56a'], [1, '#ffe0a0']]); clouds(g, 12, -1500, 'rgba(255,190,150,.45)', 5); });
      withCam(g, cam, .08, () => { const sx = o.sunX ?? 200; circ(g, sx, -520, 210, '#ffe9a8'); });
      withCam(g, cam, .2, () => { rect(g, -4000, -520, 8000, 700, '#d8865a'); const r = rng(3); for (let i = 0; i < 80; i++) { const x = -3000 + r() * 6000, y = -500 + r() * 600; rect(g, x, y, 60 + r() * 120, 6, 'rgba(255,230,180,.45)'); } g.save(); g.globalCompositeOperation = 'lighter'; const sx = (o.sunX ?? 200) * .08 / .2; for (let i = 0; i < 30; i++) rect(g, sx - 120 + Math.sin(i * 2) * 50, -500 + i * 20, 240 - i * 4, 8, 'rgba(255,240,190,.35)'); g.restore(); for (const [ix, iw, ih] of [[-1900, 700, 120], [1500, 900, 160], [2600, 500, 90]]) ell(g, ix, -520, iw, ih, '#8a5a7a'); });
      withCam(g, cam, 1, () => { rect(g, -4000, -260, 8000, 300, '#c97a5a'); for (let x = -3000; x < 3000; x += 220) curve(g, [[x, -100], [x + 110, -130], [x + 220, -100]], 'rgba(255,240,220,.7)', 6); rect(g, -4000, -60, 8000, 2000, '#e8c898'); const r = rng(4); for (let i = 0; i < 60; i++) ell(g, -2500 + r() * 5000, 100 + r() * 1200, 10 + r() * 16, 4, 'rgba(120,80,40,.15)');
        if (o.bangka !== false) { const bx = o.bangkaX ?? -700; g.save(); g.translate(bx, 80); poly(g, [[-520, -150], [520, -150], [420, 0], [-420, 0]], '#e8e2d0', INK, 6); rect(g, -520, -175, 1040, 30, '#2f7d6e', INK, 5); text(g, 'MIGO', 0, -80, 60, '#c0392b', { w: 900 }); line(g, -300, -175, -380, -330, INK, 8); line(g, 300, -175, 380, -330, INK, 8); line(g, -650, -330, 650, -330, '#8a6a4a', 12); g.restore(); }
      });
    },
    lights(g, cam, o) { withCam(g, cam, .08, () => glow(g, o.sunX ?? 200, -520, 900, '#ffcf7a', .6)); },
  },

  // ================= SEEN ZONE =================
  // Mark's small condo in Manila (night): window on the city, bed, desk with laptop, couple photo, ring box
  condo: {
    tint: '#9aa6d8',
    bg(g, cam, o) {
      withCam(g, cam, .05, () => { sky(g, [[0, '#070c20'], [1, '#22305a']], 60, 3); });
      withCam(g, cam, .25, () => cityRow(g, 44, -2600, 2600, -600, 500, 1300, ['#1e2c52', '#2a3a66', '#33457a'], .55, false));
      withCam(g, cam, 1, () => {
        g.beginPath(); g.rect(-3000, -3000, 6000, 3000); g.rect(-1150, -1650, 900, 800); g.fillStyle = o.wall || '#cfc7d8'; g.fill('evenodd');
        rect(g, -1160, -1660, 920, 820, null, '#3d3a44', 20); line(g, -700, -1650, -700, -850, '#3d3a44', 10);
        rect(g, -3000, -40, 6000, 40, '#4a4250'); floorTiles(g, 0, 1800, '#a9a2b4', '#9b94a6', 130);
        if (o.photo !== false) photoFrame(g, 120, -1450, 280, 220, (x, y, w, h) => { g.fillStyle = '#f2d6a0'; g.fillRect(x, y, w, h); drawChar(g, { who: 'mark', x: x + w * .35, y: y + h * 1.4, s: h * 1.5, ex: 'happy', shadow: false }); drawChar(g, { who: 'ellaG', x: x + w * .7, y: y + h * 1.4, s: h * 1.4, ex: 'happy', shadow: false }); }, '#fbfbf7');
        else { rect(g, 110, -1460, 300, 240, 'rgba(0,0,0,.08)'); circ(g, 260, -1470, 7, INK); }
        wallClock(g, 650, -1500, 75, o.hh ?? 9, o.mm ?? 42);
        g.restore();
        // desk + laptop
        rect(g, 200, -470, 900, 40, '#6b4a2b', INK, 5); line(g, 240, -430, 240, 0, INK, 10); line(g, 1060, -430, 1060, 0, INK, 10);
        rect(g, 420, -700, 360, 230, '#2b2b30', INK, 5, 8); rect(g, 440, -680, 320, 190, o.laptop || '#4a6fa5'); rect(g, 380, -490, 440, 22, '#3a3a40', INK, 4, 6);
        rect(g, 880, -560, 60, 90, '#fbfbf7', INK, 4, 6);
        // bed
        rect(g, -1700, -520, 160, 520, '#5a4a6a', INK, 6); rect(g, -1560, -330, 1300, 170, '#e8e2f0', INK, 6, 18); rect(g, -1560, -180, 1300, 70, '#5a4a6a', INK, 6); rect(g, -1520, -420, 320, 110, '#fbfbf7', INK, 5, 40);
        for (const lx of [-1540, -280]) line(g, lx, -110, lx, 0, INK, 16);
      });
    },
    props(g, o) { return o.ring ? [{ y: -460, d: () => { const x = o.ringX ?? 620; rect(g, x - 34, -520, 68, 50, '#7a1e3a', INK, 4, 6); g.save(); if (o.ringOpen) { rect(g, x - 34, -566, 68, 44, '#8e2a4a', INK, 4, 6); circ(g, x, -505, 14, null, '#f2d36b', 6); circ(g, x, -521, 6, '#e8f6ff', INK, 2); } else rect(g, x - 34, -540, 68, 24, '#8e2a4a', INK, 4, 6); g.restore(); } }] : []; },
    lights(g, cam, o) { withCam(g, cam, 1, () => { glow(g, 600, -580, 360, '#9fc4ff', .45); glow(g, -700, -1250, 700, '#6f86c8', .25); }); },
  },

  // Ella's room in Cebu: bed with pillow, side table (meds), photo of the couple, fairy lights, window with moon
  kwarto: {
    tint: '#c8a8c0',
    bg(g, cam, o) {
      withCam(g, cam, .05, () => { sky(g, [[0, '#0a1024'], [1, '#2a2a50']], 70, 11); moon(g, 520, -1350, 55); });
      withCam(g, cam, 1, () => {
        g.beginPath(); g.rect(-3000, -3000, 6000, 3000); g.rect(250, -1600, 560, 640); g.fillStyle = '#e6cfd8'; g.fill('evenodd');
        rect(g, 240, -1610, 580, 660, null, '#fbfbf7', 18); line(g, 530, -1600, 530, -960, '#fbfbf7', 8);
        rect(g, 160, -1700, 160, 760, '#c890a8', INK, 4); rect(g, 740, -1700, 160, 760, '#c890a8', INK, 4);
        rect(g, -3000, -40, 6000, 40, '#7a5a6a'); floorTiles(g, 0, 1800, '#cdb6a6', '#c0a898', 120);
        // fairy lights
        for (let i = 0; i < 26; i++) { const x = -1700 + i * 90, y = -1820 + Math.sin(i * .5) * 50; circ(g, x, y, 11, ['#ffe08a', '#ffb3c8', '#b8e0ff'][i % 3], INK, 2); }
        curve(g, [[-1720, -1830], [-560, -1700], [620, -1830]], 'rgba(0,0,0,.4)', 3);
        photoFrame(g, -1350, -1450, 260, 200, (x, y, w, h) => { g.fillStyle = '#a8d8f0'; g.fillRect(x, y, w, h); drawChar(g, { who: 'mika', x: x + w * .35, y: y + h * 1.4, s: h * 1.5, ex: 'happy', shadow: false }); drawChar(g, { who: 'lexa', x: x + w * .68, y: y + h * 1.4, s: h * 1.4, ex: 'happy', shadow: false }); }, '#fbfbf7');
        rect(g, -1000, -1420, 240, 300, '#e8d2a8', INK, 4, 6); for (const [i, c] of ['#f2c94c', '#b39ddb', '#f6a8b8'].entries()) rect(g, -970 + i * 70, -1380 + (i % 2) * 40, 60, 80, c, INK, 3); text(g, 'BEST', -880, -1180, 34, '#8a5a3a', { w: 900 });
        // bed
        rect(g, -1750, -560, 150, 560, '#8a5a6a', INK, 6); rect(g, -1600, -330, 1250, 170, '#f6e6ee', INK, 6, 18); for (let i = 0; i < 7; i++) circ(g, -1500 + i * 180, -250, 26, 'rgba(230,140,170,.35)'); rect(g, -1600, -180, 1250, 70, '#8a5a6a', INK, 6);
        rect(g, -1560, -420, 340, 110, '#fbfbf7', INK, 5, 40); for (const lx of [-1580, -380]) line(g, lx, -110, lx, 0, INK, 16);
        if (o.hair) for (let i = 0; i < 9; i++) curve(g, [[-1500 + i * 30, -390 + (i % 3) * 14], [-1470 + i * 30, -410], [-1440 + i * 32, -372 + (i % 2) * 10]], '#2a1e1a', 4);
        // side table
        rect(g, -250, -380, 300, 30, '#8a5a6a', INK, 5); rect(g, -230, -350, 260, 350, '#7a4e5e', INK, 5);
        if (o.meds) { for (const [x, c] of [[-200, '#f2a03c'], [-130, '#f2f2ee'], [-60, '#f2a03c']]) { rect(g, x, -470, 50, 90, c, INK, 4, 6); rect(g, x - 4, -490, 58, 24, '#fbfbf7', INK, 3, 4); } rect(g, -10, -420, 70, 40, '#fbfbf7', INK, 3, 3); }
        else { rect(g, -180, -470, 70, 90, '#a8d8f0', INK, 4, 10); circ(g, -50, -420, 34, '#fbfbf7', INK, 4); }
      });
    },
    lights(g, cam, o) { withCam(g, cam, 1, () => { for (let i = 0; i < 26; i += 2) glow(g, -1700 + i * 90, -1820 + Math.sin(i * .5) * 50, 70, '#ffd9a0', .5); }); withCam(g, cam, .05, () => glow(g, 520, -1350, 260, '#bcd0ff', .45)); },
  },

  // Hospital room (oncology ward): bed with rails, IV stand, monitor, window, curtain
  ward: {
    tint: '#cfe0dc',
    bg(g, cam, o) {
      withCam(g, cam, .05, () => { sky(g, o.night ? [[0, '#0a1124'], [1, '#22305a']] : [[0, '#a8cce8'], [1, '#f2e6c8']], o.night ? 60 : 0, 4); if (!o.night) clouds(g, 5, -1500); });
      withCam(g, cam, 1, () => {
        g.beginPath(); g.rect(-3000, -3000, 6000, 3000); g.rect(300, -1600, 700, 640); g.fillStyle = '#e8efe9'; g.fill('evenodd');
        rect(g, 290, -1610, 720, 660, null, '#cfd8d4', 18); line(g, 650, -1600, 650, -960, '#cfd8d4', 8); for (let i = 0; i < 8; i++) line(g, 300, -1560 + i * 80, 1000, -1560 + i * 80, 'rgba(255,255,255,.25)', 6);
        rect(g, -3000, -700, 6000, 700, '#bfdcd2'); line(g, -3000, -700, 3000, -700, INK, 4); rect(g, -3000, -40, 6000, 40, '#7fa89a'); floorTiles(g, 0, 1800, '#c9d1cf', '#bdc6c3', 130);
        // curtain rail + curtain
        line(g, -2400, -1900, -900, -1900, '#888', 10); for (let i = 0; i < 9; i++) rect(g, -2400 + i * 80, -1890, 80, 1500, i % 2 ? '#9cc8c0' : '#8fbfb6', INK, 3);
        // monitor + IV
        rect(g, -760, -1500, 260, 200, '#2b2b30', INK, 5, 10); rect(g, -740, -1480, 220, 160, '#0d1a14'); g.beginPath(); for (let i = 0; i <= 22; i++) { const x = -740 + i * 10, y = -1400 + (i % 7 === 3 ? -50 : i % 7 === 4 ? 30 : 0) * (o.flat ? 0 : 1); i ? g.lineTo(x, y) : g.moveTo(x, y); } g.strokeStyle = o.flat ? '#e74c3c' : '#2ecc71'; g.lineWidth = 6; g.stroke(); line(g, -630, -1300, -630, -900, '#555', 8);
        line(g, -300, -1500, -300, 0, '#9aa', 10); line(g, -380, -1500, -220, -1500, '#9aa', 8); rect(g, -360, -1490, 70, 130, 'rgba(220,240,255,.8)', INK, 4, 10); line(g, -325, -1360, -520, -560, 'rgba(120,140,160,.7)', 4);
        // bed
        rect(g, -1500, -620, 60, 620, '#d8dde0', INK, 6); rect(g, -1460, -400, 1300, 120, '#fbfbf7', INK, 6, 14); rect(g, -1460, -290, 1300, 120, '#a8c8d8', INK, 6, 10); rect(g, -1420, -490, 330, 100, '#fbfbf7', INK, 5, 40);
        rect(g, -1100, -520, 800, 26, '#c8ced2', INK, 4, 10); for (let i = 0; i < 6; i++) line(g, -1080 + i * 150, -494, -1080 + i * 150, -400, '#c8ced2', 8);
        for (const lx of [-1440, -200]) { line(g, lx, -170, lx, -30, INK, 12); circ(g, lx, -20, 22, '#555', INK, 4); }
        if (o.empty) { // folded blanket, pink bonnet + phone left on the pillow
          ell(g, -1290, -500, 70, 34, '#e8a0b8', INK, 5); rect(g, -1350, -536, 120, 22, '#d98aa6', INK, 4, 10); circ(g, -1290, -540, 14, '#fbfbf7', INK, 3);
          if (o.phone !== false) { rect(g, -900, -432, 90, 40, '#151515', INK, 3, 8); }
        }
        if (o.flowers) { rect(g, 700, -560, 120, 160, 'rgba(220,240,255,.7)', INK, 4, 10); for (let i = 0; i < 5; i++) circ(g, 700 + i * 30, -600 - (i % 2) * 30, 26, ['#f2c94c', '#f0a0b8', '#fbfbf7'][i % 3], INK, 3); }
        rect(g, 560, -400, 360, 30, '#c8ced2', INK, 4); rect(g, 580, -370, 320, 370, '#e0e6e8', INK, 4);
      });
    },
    lights(g, cam, o) { withCam(g, cam, 1, () => { glow(g, 650, -1280, 800, o.night ? '#8fa8e8' : '#fff4d8', .45); }); },
  },

  // University (sepia flashback): building with columns, acacia trees, bench, walkway
  campus: {
    bg(g, cam, o) {
      withCam(g, cam, .05, () => { sky(g, [[0, '#8cc0ea'], [1, '#eaf4ff']]); clouds(g, 8, -1800); });
      withCam(g, cam, .35, () => { rect(g, -1500, -1700, 3000, 1500, '#e8d8b8', INK, 6); poly(g, [[-1650, -1700], [1650, -1700], [0, -2150]], '#c0603f', INK, 6); for (let i = -5; i <= 5; i++) rect(g, i * 260 - 40, -1550, 80, 1350, '#f6efe0', INK, 5); rect(g, -700, -1640, 1400, 90, '#f6efe0', INK, 5); text(g, 'UNIBERSIDAD NG MAYNILA', 0, -1595, 54, '#6b4a2b', { w: 900 }); text(g, '1908', 0, -1880, 60, '#fbfbf7', { w: 900 }); for (let i = 0; i < 6; i++) rect(g, -900 + i * 60, -200 - i * 0, 1800 - i * 120 + 900 - 900, 0, null); });
      withCam(g, cam, .7, () => { tree(g, -1500, -100, 1.5, '#4f8f3a'); tree(g, 1500, -100, 1.6, '#4f8f3a'); tree(g, -700, -100, 1.1, '#5f9f48'); });
      withCam(g, cam, 1, () => {
        rect(g, -3000, -100, 6000, 1900, '#8fbf6a'); poly(g, [[-500, -100], [500, -100], [1400, 1800], [-1400, 1800]], '#d8c8a8'); for (let i = 0; i < 12; i++) line(g, -500 - i * 80, -100 + i * 160, 500 + i * 80, -100 + i * 160, 'rgba(0,0,0,.08)', 4);
        rect(g, 750, -230, 520, 40, '#8a5a2b', INK, 5); rect(g, 750, -320, 520, 30, '#8a5a2b', INK, 5); for (const lx of [780, 1240]) line(g, lx, -190, lx, 0, INK, 10);
        lamp(g, -1200, 0, 1000, 1);
      });
    },
    lights(g, cam) { withCam(g, cam, .05, () => glow(g, -600, -1900, 900, '#fff4c0', .4)); },
  },

  // Airport departures (NAIA): big window with a plane, departure board, gate seats
  airport: {
    bg(g, cam, o) {
      withCam(g, cam, .05, () => { sky(g, o.night ? [[0, '#0a1124'], [1, '#2a3a6a']] : [[0, '#f2a86a'], [.6, '#f6c890'], [1, '#fde6c0']], o.night ? 80 : 0, 6); });
      withCam(g, cam, .3, () => { rect(g, -3000, -300, 6000, 400, '#8a8e98'); for (let x = -2600; x < 2600; x += 400) rect(g, x, -120, 200, 14, '#f2e6a0');
        g.save(); g.translate(o.planeX ?? 300, -420); ell(g, 0, 0, 620, 90, '#fbfbf7', INK, 6); poly(g, [[-100, 20], [200, 20], [-60, 260], [-200, 260]], '#e8e8ee', INK, 5); poly(g, [[-560, -30], [-470, -30], [-560, -260], [-640, -260]], '#2f6fd6', INK, 5); for (let i = 0; i < 12; i++) circ(g, -380 + i * 70, -20, 14, '#2b3a55'); rect(g, 400, -40, 160, 50, '#2b3a55', null, 0, 20); text(g, 'PH AIR', -80, 40, 50, '#2f6fd6', { w: 900 }); g.restore(); });
      withCam(g, cam, 1, () => {
        g.beginPath(); g.rect(-3000, -3000, 6000, 3000); g.rect(-2400, -1800, 4800, 1600); g.fillStyle = '#d8dce2'; g.fill('evenodd');
        for (let i = -6; i <= 6; i++) line(g, i * 400, -1800, i * 400, -200, '#6f7a88', 16); line(g, -2400, -1000, 2400, -1000, '#6f7a88', 10); rect(g, -2410, -1810, 4820, 1620, null, '#6f7a88', 20);
        rect(g, -3000, -200, 6000, 200, '#b8bec8'); floorTiles(g, 0, 1800, '#d8d4cc', '#ccc8c0', 170);
        // departure board
        rect(g, -1300, -2350, 1500, 420, '#1a1a22', INK, 8, 10); text(g, 'DEPARTURES', -550, -2290, 50, '#f2c94c', { w: 900 });
        [['CEBU', '5J 557', o.boarding ? 'BOARDING' : 'ON TIME'], ['DAVAO', 'PR 2813', 'ON TIME'], ['ILOILO', 'Z2 621', 'DELAYED']].forEach(([c, f, st], i) => { const y = -2200 + i * 90; text(g, c, -1230, y, 44, '#fbfbf7', { w: 800, align: 'left' }); text(g, f, -720, y, 44, '#fbfbf7', { w: 700, align: 'left' }); text(g, st, 120, y, 44, st === 'BOARDING' ? '#2ecc71' : st === 'DELAYED' ? '#e74c3c' : '#9ad0ff', { w: 900, align: 'right' }); });
        rect(g, 500, -2250, 360, 200, '#2f6fd6', INK, 6, 10); text(g, 'GATE 7', 680, -2150, 70, '#fff', { w: 900 });
        // seats
        for (let i = 0; i < 8; i++) { const x = -2200 + i * 170; rect(g, x, -300, 150, 40, '#2f4f7a', INK, 4, 8); rect(g, x + 10, -440, 130, 140, '#2f4f7a', INK, 4, 16); } line(g, -2200, -260, -2200, 0, INK, 8); line(g, -870, -260, -870, 0, INK, 8);
      });
    },
    lights(g, cam, o) { withCam(g, cam, 1, () => { for (let i = -2; i <= 2; i++) glow(g, i * 900, -1400, 500, o.night ? '#a8c0ff' : '#fff0d0', .25); }); },
  },

  // ================= ANG EX NA IKAKASAL =================
  // JM & Trish's apartment: window on the city, sofa, small dining table, front door, couple photo, clock
  unit: {
    tint: '#c8b8a0',
    bg(g, cam, o) {
      const night = !!o.night;
      withCam(g, cam, .05, () => { sky(g, night ? [[0, '#070c20'], [1, '#22305a']] : [[0, '#8cc0ea'], [1, '#f2e8d4']], night ? 60 : 0, 5); if (!night) clouds(g, 4, -1700); });
      withCam(g, cam, .25, () => cityRow(g, 52, -2600, 2600, -700, 400, 1100, night ? ['#1e2c52', '#2a3a66', '#33457a'] : ['#a7bfd9', '#8aa6c8', '#c4d4e6'], night ? .55 : .05, false));
      withCam(g, cam, 1, () => {
        g.beginPath(); g.rect(-3000, -3000, 6000, 3000); g.rect(-1400, -1650, 760, 760); g.fillStyle = o.wall || (night ? '#bfb4c8' : '#eadcc4'); g.fill('evenodd');
        rect(g, -1410, -1660, 780, 780, null, '#fbfbf7', 18); line(g, -1020, -1650, -1020, -890, '#fbfbf7', 8);
        rect(g, -1500, -1720, 160, 860, '#c9a27a', INK, 4); rect(g, -700, -1720, 160, 860, '#c9a27a', INK, 4);
        rect(g, -3000, -40, 6000, 40, '#6b4a2b'); floorTiles(g, 0, 1800, '#cdb898', '#c0aa88', 130);
        // front door (right)
        if (o.doorOpen) { rect(g, 760, -1500, 420, 1500, '#1a1a22', INK, 6); poly(g, [[760, -1500], [900, -1440], [900, -60], [760, 0]], '#8a5a3a', INK, 5); }
        else { rect(g, 760, -1500, 420, 1500, '#8a5a3a', INK, 6); rect(g, 820, -1420, 300, 560, 'rgba(0,0,0,.08)', INK, 3); rect(g, 820, -780, 300, 640, 'rgba(0,0,0,.08)', INK, 3); circ(g, 1120, -720, 20, '#d4ac0d', INK, 3); }
        rect(g, 740, -1520, 460, 24, '#5a3a22', INK, 4);
        // couple photo + clock
        if (o.photo !== false) photoFrame(g, -330, -1520, 300, 230, (x, y, w, h) => { g.fillStyle = '#f2d6a0'; g.fillRect(x, y, w, h); drawChar(g, { who: 'jm', x: x + w * .35, y: y + h * 1.4, s: h * 1.5, ex: 'happy', shadow: false }); drawChar(g, { who: 'trish', x: x + w * .68, y: y + h * 1.4, s: h * 1.4, ex: 'happy', shadow: false }); });
        else { rect(g, -340, -1530, 320, 250, 'rgba(0,0,0,.07)'); circ(g, -180, -1545, 7, INK); }
        wallClock(g, 300, -1450, 75, o.hh ?? 7, o.mm ?? 0);
        if (o.calendar) calendar(g, 420, -1300, 'MARSO', [14], '❤');
        // floor lamp
        line(g, -1700, -1250, -1700, 0, '#5a5550', 12); poly(g, [[-1800, -1250], [-1600, -1250], [-1640, -1420], [-1760, -1420]], '#f2e2b8', INK, 5);
      });
    },
    props(g, o) {
      const out = [];
      if (o.sofa !== false) { const x = o.sofaX ?? -100; out.push({ y: 30, d: () => {
        const st = o.seatY ?? -70; rect(g, x - 600, st - 470, 1200, 470, '#5f7f9a', INK, 6, 40); rect(g, x - 680, st - 240, 140, 270 - st, '#52708a', INK, 6, 30); rect(g, x + 540, st - 240, 140, 270 - st, '#52708a', INK, 6, 30);
        rect(g, x - 560, st, 1120, 80, '#6f90aa', INK, 6, 20); line(g, x, st, x, st + 80, INK, 4); rect(g, x - 560, st + 80, 1120, 30 - st - 80 + 10, '#52708a', INK, 6, 10);
        if (o.pillow) { rect(g, x - 520, (o.seatY ?? -70) - 170, 180, 150, '#f2c94c', INK, 5, 30); } } }); }
      if (o.table) { const x = o.tableX ?? 300; out.push({ y: 40, d: () => {
        rect(g, x - 380, -420, 760, 40, '#8a5a2b', INK, 5, 6); for (const dx of [-340, 340]) line(g, x + dx, -380, x + dx, 30, INK, 12);
        for (const dx of [-170, 170]) { ell(g, x + dx, -428, 110, 22, '#fbfbf7', INK, 4); ell(g, x + dx, -436, 60, 14, o.cold ? '#b89a6a' : '#e8a050', INK, 3); }
        if (o.candle) { rect(g, x - 14, -520, 28, 92, '#fbf7ef', INK, 3); ell(g, x, -532, 9, 16, o.candleOut ? '#777' : '#ffb347'); } } }); }
      if (o.bag) out.push({ y: 120, d: () => { const x = o.bagX ?? 600; rect(g, x - 170, -230, 340, 210, '#c0603f', INK, 6, 30); curve(g, [[x - 90, -230], [x, -330], [x + 90, -230]], INK, 9); rect(g, x - 170, -150, 340, 26, '#a04a30', INK, 4); } });
      if (o.envelope) out.push({ y: 130, d: () => { const x = o.envX ?? 820; rect(g, x - 90, -14, 180, 110, '#fbf7ef', '#c9a033', 5); line(g, x - 90, -14, x, 46, '#c9a033', 4); line(g, x + 90, -14, x, 46, '#c9a033', 4); circ(g, x, 46, 16, '#c0392b', INK, 2); } });
      return out;
    },
    lights(g, cam, o) { withCam(g, cam, 1, () => { glow(g, -1700, -1380, 600, '#ffd89a', o.night ? .55 : .25); if (!o.night) glow(g, -1020, -1270, 900, '#fff4dc', .3); if (o.candle && !o.candleOut) glow(g, o.tableX ?? 300, -532, 160, '#ffb347', .6); }); },
  },

  // Church (San Agustin-ish): arched stained glass, red carpet aisle, pews with guests.
  // o.view = 'altar' (looking at the altar) or 'doors' (looking back at the open doors, light pouring in)
  simbahan: {
    bg(g, cam, o) {
      const doors = o.view === 'doors';
      withCam(g, cam, .6, () => {
        rect(g, -4000, -4000, 8000, 4000, '#efe4cc'); for (let y = -3600; y < 0; y += 220) line(g, -4000, y, 4000, y, 'rgba(150,120,80,.12)', 4);
        // arched stained-glass windows on the side walls
        for (const x of [-2200, -1500, 1500, 2200]) { g.save(); g.beginPath(); g.moveTo(x - 160, -1100); g.lineTo(x - 160, -2100); g.arc(x, -2100, 160, Math.PI, 0); g.lineTo(x + 160, -1100); g.closePath(); g.clip();
          const r = rng(Math.abs(x)); for (let i = 0; i < 40; i++) rect(g, x - 160 + (i % 4) * 80, -2260 + Math.floor(i / 4) * 120, 80, 120, ['#c0392b', '#2f6fd6', '#f2c94c', '#3f9f5a', '#8e44ad'][Math.floor(r() * 5)]);
          g.restore(); g.beginPath(); g.moveTo(x - 160, -1100); g.lineTo(x - 160, -2100); g.arc(x, -2100, 160, Math.PI, 0); g.lineTo(x + 160, -1100); g.closePath(); g.strokeStyle = INK; g.lineWidth = 10; g.stroke(); line(g, x, -2260, x, -1100, INK, 5); line(g, x - 160, -1600, x + 160, -1600, INK, 5); }
        // columns
        for (const x of [-1000, 1000]) { rect(g, x - 90, -3000, 180, 3000, '#e2d4b4', INK, 6); rect(g, x - 120, -3000, 240, 60, '#d8c8a2', INK, 5); }
        if (!doors) { // altar
          g.save(); g.beginPath(); g.moveTo(-620, -600); g.lineTo(-620, -2000); g.arc(0, -2000, 620, Math.PI, 0); g.lineTo(620, -600); g.closePath(); g.fillStyle = lingrad(g, 0, -2600, 0, -600, [[0, '#f2d98a'], [1, '#d4ac5a']]); g.fill(); g.strokeStyle = INK; g.lineWidth = 8; g.stroke(); g.restore();
          rect(g, -30, -2300, 60, 380, '#c9a033', INK, 5); rect(g, -140, -2180, 280, 60, '#c9a033', INK, 5);
          rect(g, -420, -900, 840, 300, '#fbfbf7', INK, 6, 6); rect(g, -420, -900, 840, 60, '#c9a033', INK, 4);
          for (const x of [-560, 560]) { rect(g, x - 70, -820, 140, 220, '#e8dcc0', INK, 4, 10); for (let i = 0; i < 9; i++) circ(g, x - 70 + (i % 3) * 70, -900 - Math.floor(i / 3) * 60, 40, ['#fbfbf7', '#ffc0d0', '#f7e6a0'][i % 3], INK, 3); }
          for (const x of [-300, 300]) { rect(g, x - 12, -1100, 24, 200, '#fbf7ef', INK, 3); ell(g, x, -1114, 9, 18, '#ffb347'); }
        } else { // open entrance doors with daylight
          g.save(); g.beginPath(); g.moveTo(-520, -600); g.lineTo(-520, -1900); g.arc(0, -1900, 520, Math.PI, 0); g.lineTo(520, -600); g.closePath(); g.fillStyle = lingrad(g, 0, -2400, 0, -600, [[0, '#fffbe8'], [1, '#fff1c8']]); g.fill(); g.strokeStyle = INK; g.lineWidth = 10; g.stroke(); g.restore();
          if (o.doorsClosed) { rect(g, -520, -1900, 1040, 1300, '#6b4226', INK, 8); line(g, 0, -1900, 0, -600, INK, 8); circ(g, -40, -1200, 18, '#d4ac0d', INK, 3); circ(g, 40, -1200, 18, '#d4ac0d', INK, 3); }
          else { poly(g, [[-520, -1900], [-760, -1980], [-760, -560], [-520, -600]], '#6b4226', INK, 6); poly(g, [[520, -1900], [760, -1980], [760, -560], [520, -600]], '#6b4226', INK, 6); }
        }
        // garlands
        for (const sx of [-1, 1]) curve(g, [[sx * 700, -1500], [sx * 1250, -1300], [sx * 1800, -1500]], '#fbfbf7', 14);
      });
      withCam(g, cam, 1, () => {
        rect(g, -4000, -600, 8000, 2600, '#d8cdb8'); floorTiles(g, -600, 1800, '#d8cdb8', '#cfc3ab', 150, -4000, 4000);
        poly(g, [[-260, -600], [260, -600], [700, 1800], [-700, 1800]], '#b8323a'); poly(g, [[-200, -600], [200, -600], [600, 1800], [-600, 1800]], '#c94a4f'); for (const sx of [-1, 1]) line(g, sx * 260, -600, sx * 700, 1800, '#e8c060', 8);
        // pews with guests, back to front
        const W0 = ['bea', 'jun', 'nanayHome', 'rodel', 'kim', 'lola', 'mark', 'ellaG', 'tatay', 'maraOffice'];
        const r = rng(o.view === 'doors' ? 21 : 12); const rows = o.rows ?? 4;
        for (let k = 0; k < rows; k++) { const y = -560 + k * 150, inner = 300 + k * 30;
          for (const sx of [-1, 1]) {
            if (o.guests !== false) for (let i = 0; i < 4; i++) { if (r() < .25) continue; const gx = sx * (inner + 120 + i * 230 + r() * 30); const who = W0[Math.floor(r() * W0.length)], gs = 360 + k * 30; if (doors) drawChar(g, { who, x: gx, y: y - 60, s: gs, ex: o.guestEx || 'smile', look: -sx * .4, shadow: false }); else { const c = CAST[who]; ell(g, gx, y - 60 - gs * .3, gs * .26, gs * .3, c.body, INK, 5); circ(g, gx, y - 60 - gs * .72, gs * .2, c.hairCol || '#1e1a1a', INK, 5); } }
            const x0 = sx < 0 ? -2600 : inner, x1 = sx < 0 ? -inner : 2600;
            rect(g, x0, y - 200 - k * 6, x1 - x0, 70, '#7a4a26', INK, 5, 8); rect(g, x0, y - 140 - k * 6, x1 - x0, 120, '#8a5a32', INK, 5); }
        }
      });
    },
    props(g, o) { // a near pew (JM sits behind it): o.pew = { x0, x1, y }
      return o.pew ? [{ y: o.pew.y, d: () => { const { x0, x1, y } = o.pew, h = o.pew.h ?? 230; rect(g, x0, y - h - 60, x1 - x0, 80, '#7a4a26', INK, 6, 10); rect(g, x0, y - h + 20, x1 - x0, h - 20, '#8a5a32', INK, 6); for (const lx of [x0 + 30, x1 - 30]) line(g, lx, y - 20, lx, y + 20, INK, 10); } }] : [];
    },
    lights(g, cam, o) {
      withCam(g, cam, .6, () => { if (o.view === 'doors') { glow(g, 0, -1300, 1500, '#fff6d8', o.doorsClosed ? .2 : .75); } else { glow(g, 0, -1600, 1200, '#ffe6a0', .4); for (const x of [-300, 300]) glow(g, x, -1114, 120, '#ffb347', .7); }
        for (const x of [-2200, -1500, 1500, 2200]) glow(g, x, -1700, 420, '#fff0d0', .25); });
    },
  },

  // ================= KAIBIGAN =================
  // College classroom: green board, windows, rows of armchairs. o.empty = Lexa's seat (index) left empty, o.flowers = flowers on it
  classroom: {
    bg(g, cam, o) {
      withCam(g, cam, .05, () => { sky(g, [[0, '#8cc0ea'], [1, '#eaf4ff']]); clouds(g, 3, -1700); });
      withCam(g, cam, 1, () => {
        g.beginPath(); g.rect(-3000, -3000, 6000, 3000); for (const x of [-2300, -1700]) g.rect(x, -1700, 460, 700); g.fillStyle = o.wall || '#efe6c8'; g.fill('evenodd');
        for (const x of [-2300, -1700]) { rect(g, x, -1700, 460, 700, null, '#fbfbf7', 14); line(g, x + 230, -1700, x + 230, -1000, '#fbfbf7', 8); }
        rect(g, -3000, -700, 6000, 700, '#d8c9a2'); line(g, -3000, -700, 3000, -700, INK, 4); rect(g, -3000, -40, 6000, 40, '#7a6040'); floorTiles(g, 0, 1800, '#cfc6b0', '#c3baa2', 130);
        rect(g, -900, -1800, 1900, 850, '#2f5a46', '#8a6a40', 22, 6); rect(g, -880, -960, 1860, 26, '#8a6a40', INK, 3);
        text(g, o.board || 'UNIT TEST', 50, -1600, 90, '#f2f2e6', { w: 700 }); text(g, o.board2 || 'Psych 101 · 1:00 PM', 50, -1480, 50, '#f2f2e6', { w: 500 });
        rect(g, 1300, -1500, 300, 420, '#c9a27a', INK, 4, 6); text(g, 'ANNOUNCEMENTS', 1450, -1460, 22, '#5a3a22', { w: 900 }); for (let i = 0; i < 4; i++) rect(g, 1330 + (i % 2) * 135, -1410 + Math.floor(i / 2) * 170, 120, 150, ['#fbfbf7', '#f2e6a0', '#a8d8f0', '#f6c6c6'][i], INK, 3);
        wallClock(g, 1800, -1500, 70, o.hh ?? 12, o.mm ?? 50);
      });
    },
    props(g, o) { // armchairs in two rows: back row (y 0) and front row (y 260)
      const out = []; if (o.noDesks) return out;
      for (const [row, y] of [[0, 0], [1, 260]]) for (let i = 0; i < 5; i++) { const x = -1600 + i * 650 + row * 120, idx = row * 5 + i;
        out.push({ y: y - 1, d: () => { rect(g, x - 120, y - 140, 240, 26, '#8a5a32', INK, 4, 6); line(g, x - 100, y - 114, x - 100, y, INK, 8); line(g, x + 100, y - 114, x + 100, y, INK, 8); rect(g, x - 130, y - 440, 30, 300, '#8a5a32', INK, 4, 6); } });
        out.push({ y: y + 1, d: () => { rect(g, x - 20, y - 300, 220, 24, '#a87a4a', INK, 4, 8);
          if (o.flowers === idx) { rect(g, x + 40, y - 420, 70, 120, 'rgba(220,240,255,.8)', INK, 3, 8); for (let k = 0; k < 4; k++) circ(g, x + 50 + k * 18, y - 440 - (k % 2) * 26, 24, ['#f2c94c', '#fbfbf7'][k % 2], INK, 3); rect(g, x + 120, y - 400, 70, 96, '#fbf7ef', INK, 3); drawChar(g, { who: 'lexa', x: x + 155, y: y - 300, s: 110, ex: 'happy', shadow: false }); }
          if (o.papers) rect(g, x + 10, y - 318, 120, 16, '#fbfbf7', INK, 2); } }); }
      return out;
    },
    lights(g, cam) { withCam(g, cam, 1, () => { for (const x of [-2070, -1470]) glow(g, x, -1350, 600, '#fff4d8', .35); }); },
  },

  // School hallway: lockers, windows, long corridor
  // Family sala (Noche Buena): long sofa, capiz window with parol, Christmas tree, calendar with the year, wall of yearly photos.
  // o: era '90s' | 'old', year, night, tree, rocker, rockerPhoto, sofaPhotos [x...], tripod x, box x, wallPhotos n, dim
  salaFam: {
    tint: '#e8d8c0',
    bg(g, cam, o) {
      const old = o.era === 'old', wall = old ? '#d9ccb6' : '#f2e2c0';
      withCam(g, cam, .05, () => { sky(g, [[0, '#0a1124'], [1, '#22305a']], 70, 5); moon(g, 700, -1500, 50); });
      withCam(g, cam, 1, () => {
        g.beginPath(); g.rect(-3200, -3000, 6400, 3000); g.rect(480, -1700, 520, 600); g.fillStyle = wall; g.fill('evenodd');
        for (let x = -3200; x < 3200; x += 160) line(g, x, -3000, x, -420, 'rgba(120,80,40,.06)', 6);
        rect(g, -3200, -420, 6400, 420, old ? '#9a7a5a' : '#a8784a', INK, 4); for (let x = -3200; x < 3200; x += 140) line(g, x, -420, x, 0, 'rgba(0,0,0,.12)', 4);
        floorTiles(g, 0, 1800, old ? '#c8bca8' : '#e6d2b0', old ? '#bcb09c' : '#d8c29e', 130);
        // capiz window + parol
        for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) rect(g, 480 + i * 130, -1700 + j * 150, 130, 150, 'rgba(255,248,230,.18)', '#7a5230', 6);
        rect(g, 470, -1710, 540, 620, null, '#6b4426', 16);
        if (o.parol !== false) { g.save(); g.translate(740, -1420); for (let k = 0; k < 5; k++) { const a = -Math.PI / 2 + k * 2 * Math.PI / 5; poly(g, [[0, 0], [Math.cos(a - .32) * 70, Math.sin(a - .32) * 70], [Math.cos(a) * 160, Math.sin(a) * 160], [Math.cos(a + .32) * 70, Math.sin(a + .32) * 70]], k % 2 ? '#e8574a' : '#f2c94c', INK, 4); } circ(g, 0, 0, 50, '#fbf3d0', INK, 4);
          line(g, -60, 120, -80, 300, '#f2c94c', 8); line(g, 60, 120, 80, 300, '#e8574a', 8); g.restore(); line(g, 740, -1710, 740, -1580, INK, 3); }
        // calendar
        rect(g, -1120, -1560, 260, 330, '#fbfbf7', INK, 4, 6); rect(g, -1120, -1560, 260, 70, '#c0392b', INK, 4, 6); text(g, 'DISYEMBRE', -990, -1524, 30, '#fff', { w: 900 });
        text(g, String(o.year || 1996), -990, -1440, 64, '#2a2a2a', { w: 900 }); for (let i = 0; i < 15; i++) rect(g, -1100 + (i % 5) * 46, -1390 + Math.floor(i / 5) * 46, 38, 38, i === 13 ? '#f2c94c' : '#eee', '#bbb', 2);
        // wall of yearly photos above the sofa
        const n = o.wallPhotos || 0;
        for (let i = 0; i < n; i++) { const x = -560 + (i % 6) * 150, y = -1560 + Math.floor(i / 6) * 150; rect(g, x, y, 120, 96, '#6b4426', INK, 3, 3); rect(g, x + 10, y + 10, 100, 76, i < 3 ? '#e8d6a8' : '#d8e0e8');
          const m = Math.max(3, 6 - Math.floor(i / 3)); for (let k = 0; k < m; k++) circ(g, x + 22 + k * (76 / (m - 1)), y + 52, 10, '#7a6a5a'); }
        // Christmas tree
        if (o.tree !== false) { const tx = -1550; rect(g, tx - 40, -140, 80, 140, '#7a4e2a', INK, 4); for (let k = 0; k < 4; k++) poly(g, [[tx, -1150 + k * 230], [tx - 260 + k * 0, -820 + k * 230 - 100], [tx + 260, -820 + k * 230 - 100]], '#3f8a4a', INK, 5);
          poly(g, [[tx, -1250], [tx - 30, -1180], [tx + 30, -1180]], '#f2c94c', INK, 3); const r = rng(8); for (let i = 0; i < 26; i++) circ(g, tx - 200 + r() * 400, -1050 + r() * 860, 14, ['#e8574a', '#f2c94c', '#5fb0e8', '#fbfbf7'][i % 4], INK, 2);
          for (let i = 0; i < 4; i++) rect(g, tx - 260 + i * 120, -150, 110, 110, ['#e8574a', '#5fb0e8', '#f2c94c', '#7fc8a8'][i], INK, 4, 4); }
        // TV
        rect(g, 1150, -560, 520, 560, '#7a4e2a', INK, 5, 6);
        if (old) { rect(g, 1130, -1060, 560, 330, '#151515', INK, 5, 8); line(g, 1410, -730, 1410, -560, INK, 10); }
        else { rect(g, 1200, -960, 420, 400, '#8a8a8a', INK, 5, 30); rect(g, 1230, -930, 300, 250, '#2a3a40', INK, 4, 40); circ(g, 1575, -870, 18, '#555', INK, 3); circ(g, 1575, -800, 18, '#555', INK, 3); line(g, 1350, -960, 1280, -1120, INK, 4); line(g, 1350, -960, 1440, -1120, INK, 4); }
        // rocking chair (Lola's)
        if (o.rocker) { const rx = -1050; curve(g, [[rx - 220, -10], [rx, 30], [rx + 220, -10]], '#6b4426', 14); line(g, rx - 170, -10, rx - 150, -330, '#6b4426', 14); line(g, rx + 170, -10, rx + 150, -330, '#6b4426', 14);
          rect(g, rx - 190, -350, 380, 50, '#8a5a32', INK, 5, 8); rect(g, rx - 170, -820, 340, 470, '#8a5a32', INK, 5, 14); for (let i = 0; i < 5; i++) line(g, rx - 130 + i * 65, -790, rx - 130 + i * 65, -380, 'rgba(0,0,0,.18)', 6);
          if (o.rockerPhoto) { rect(g, rx - 90, -560, 180, 220, '#6b4426', INK, 5, 4); rect(g, rx - 72, -542, 144, 184, '#e8d6a8'); g.save(); g.beginPath(); g.rect(rx - 72, -542, 144, 184); g.clip(); drawChar(g, { who: 'lolaI', x: rx, y: -170, s: 330, ex: 'smile', shadow: false }); g.restore(); } }
        // sofa
        rect(g, -760, -520, 1520, 380, '#8a3a3a', INK, 6, 40); for (const x of [-760, 640]) rect(g, x, -380, 120, 380, '#7a3030', INK, 6, 30);
        rect(g, -660, -160, 1320, 130, '#a04646', INK, 6, 24); line(g, -220, -160, -220, -30, INK, 4); line(g, 220, -160, 220, -30, INK, 4); rect(g, -700, -30, 1400, 30, '#5a2a2a', INK, 4);
        for (const x of o.sofaPhotos || []) { rect(g, x - 85, -380, 170, 220, '#6b4426', INK, 5, 4); rect(g, x - 68, -363, 136, 186, '#e8d6a8'); }
        if (o.box != null) { const x = o.box; rect(g, x - 150, -170, 300, 170, '#c9a27a', INK, 5, 6); rect(g, x - 165, -195, 330, 40, '#b88f66', INK, 5, 6); rect(g, x - 70, -240, 160, 100, '#fbf7ef', '#c9a033', 4, 4); }
        if (o.tripod != null) { const x = o.tripod; line(g, x, -700, x - 120, 0, INK, 8); line(g, x, -700, x + 120, 0, INK, 8); line(g, x, -700, x, 0, INK, 7); rect(g, x - 90, -820, 180, 120, '#222', INK, 5, 10); rect(g, x - 70, -850, 70, 34, '#bbb', INK, 3, 4); circ(g, x + 40, -760, 40, '#444', INK, 4); circ(g, x + 40, -760, 20, '#6a8aa8', INK, 2); circ(g, x - 60, -790, 8, o.blink ? '#ff4030' : '#a33', INK, 2); }
        if (o.dim) { g.fillStyle = `rgba(20,20,40,${o.dim})`; g.fillRect(-3200, -3000, 6400, 4800); }
      });
    },
    lights(g, cam, o) { withCam(g, cam, 1, () => { if (o.parol !== false) glow(g, 740, -1420, 420, '#ffd27a', .55); if (o.tree !== false) { const r = rng(8); for (let i = 0; i < 26; i++) glow(g, -1750 + r() * 400, -1050 + r() * 860, 50, '#ffd9a0', .35); } glow(g, 0, -900, 1400, '#ffd8a0', o.era === 'old' ? .12 : .25); }); },
  },

  // Office rooftop: railing, city skyline; o.gold (golden hour) or night
  rooftop: {
    tint: '#f0d8c0',
    bg(g, cam, o) {
      const gold = o.gold !== false;
      withCam(g, cam, .03, () => { sky(g, gold ? [[0, '#5a6fae'], [.55, '#f0a47a'], [.85, '#ffd6a0'], [1, '#ffe8c0']] : [[0, '#070c20'], [1, '#22305a']], gold ? 0 : 60, 2); if (gold) circ(g, 600, -700, 120, '#ffe2a0'); });
      withCam(g, cam, .2, () => cityRow(g, 52, -2600, 2600, -300, 500, 1300, gold ? ['#8a6a7a', '#a07a80', '#7a5a70'] : ['#1e2c52', '#2a3a66', '#33457a'], gold ? .15 : .55, false));
      withCam(g, cam, .5, () => cityRow(g, 53, -2600, 2600, -150, 300, 800, gold ? ['#6a4a5a', '#7a5a66'] : ['#18223e', '#22305a'], gold ? .1 : .5, false));
      withCam(g, cam, 1, () => {
        rect(g, -3000, -380, 6000, 380, '#a8a29a', INK, 4); floorTiles(g, 0, 1800, '#b8b2a8', '#aaa49a', 150);
        line(g, -3000, -620, 3000, -620, INK, 10); line(g, -3000, -500, 3000, -500, INK, 6); for (let x = -3000; x < 3000; x += 220) line(g, x, -620, x, -380, INK, 8);
        if (o.plants !== false) for (const x of [-1300, 1300]) { rect(g, x - 90, -200, 180, 200, '#c0603f', INK, 5, 8); for (let k = 0; k < 6; k++) ell(g, x - 60 + k * 24, -260 - (k % 2) * 40, 40, 70, '#4f8f4a', INK, 3); }
      });
    },
    lights(g, cam, o) { if (o.gold !== false) withCam(g, cam, .03, () => glow(g, 600, -700, 900, '#ffd29a', .5)); },
  },

  hallway: {
    tint: '#d8d4c8',
    bg(g, cam, o) {
      withCam(g, cam, .05, () => { sky(g, [[0, '#9cc4e8'], [1, '#eef4fa']]); clouds(g, 9, -1700); });
      withCam(g, cam, .5, () => { rect(g, -3000, -2600, 6000, 2600, '#e6dcc4'); for (let i = -4; i <= 4; i++) { rect(g, i * 600 - 200, -2100, 400, 500, '#bcd8ee', '#fbfbf7', 12); } });
      withCam(g, cam, 1, () => {
        rect(g, -3000, -1500, 6000, 1500, '#ece4cc'); rect(g, -3000, -1500, 6000, 40, '#c9b68f', INK, 3);
        for (let i = 0; i < 26; i++) { const x = -2600 + i * 200; rect(g, x, -1250, 190, 1100, i % 2 ? '#4f7fa8' : '#5a8ab2', INK, 4, 4); for (let k = 0; k < 4; k++) line(g, x + 40, -1180 + k * 18, x + 150, -1180 + k * 18, 'rgba(0,0,0,.25)', 4); rect(g, x + 150, -760, 18, 80, '#d8dde0', INK, 2, 4); }
        rect(g, -3000, -40, 6000, 40, '#7a6040'); floorTiles(g, 0, 1800, '#d8d2c2', '#cbc4b2', 150, -4000, 4000);
      });
    },
    lights(g, cam) { withCam(g, cam, .5, () => { for (let i = -4; i <= 4; i++) glow(g, i * 600, -1850, 420, '#fff8e0', .3); }); },
  },
};

// ===================== SI MAMA AT ANG TIKTOK: detailed sets =====================
const SKIN = ['#f3c9a5', '#e8b48c', '#d9a077', '#c98f63'];
function tileWall(g, x0, y0, x1, y1, sz, c1, c2) { rect(g, x0, y0, x1 - x0, y1 - y0, c1); for (let y = y0; y < y1; y += sz) for (let x = x0; x < x1; x += sz) { if (((x - x0) / sz + (y - y0) / sz) % 2 === 0) rect(g, x, y, sz, sz, c2); } for (let y = y0; y <= y1; y += sz) line(g, x0, y, x1, y, 'rgba(0,0,0,.12)', 2); for (let x = x0; x <= x1; x += sz) line(g, x, y0, x, y1, 'rgba(0,0,0,.12)', 2); rect(g, x0, y0, x1 - x0, y1 - y0, null, INK, 4); }
function jalousie(g, x, y, w, h, outside, frame = '#e8e2d4') { rect(g, x - 14, y - 14, w + 28, h + 28, frame, INK, 5); g.save(); g.beginPath(); g.rect(x, y, w, h); g.clip(); outside(); for (let yy = y + 20; yy < y + h; yy += 46) { g.save(); g.globalAlpha = .28; rect(g, x, yy, w, 26, '#dff0ff'); g.restore(); line(g, x, yy + 26, x + w, yy + 26, 'rgba(255,255,255,.5)', 3); } g.restore(); rect(g, x, y, w, h, null, INK, 4); line(g, x + w / 2, y, x + w / 2, y + h, frame, 10); }
function curtains(g, x, y, w, h, col, dots = '#fff') { for (const side of [0, 1]) { const cx = side ? x + w - w * .22 : x; g.save(); g.beginPath(); g.moveTo(cx, y); g.lineTo(cx + w * .22, y); g.quadraticCurveTo(cx + w * (side ? .02 : .2), y + h * .6, cx + w * (side ? .16 : .06), y + h); g.lineTo(cx + (side ? w * .22 : 0), y + h); g.closePath(); fillStroke(g, col, INK, 4); g.clip(); const r = rng(7 + side); for (let i = 0; i < 26; i++) circ(g, cx + r() * w * .22, y + r() * h, 7, dots); for (let k = 1; k < 4; k++) line(g, cx + k * w * .055, y, cx + k * w * .05, y + h, 'rgba(0,0,0,.12)', 4); g.restore(); } rect(g, x - 30, y - 16, w + 60, 16, '#8a6a4a', INK, 3, 6); }
function potPlant(g, x, y, s = 1, can = false) { g.save(); g.translate(x, y); g.scale(s, s); for (let i = 0; i < 7; i++) { const a = -Math.PI / 2 + (i - 3) * .38; g.save(); g.rotate(a + Math.PI / 2); ell(g, 0, -120, 34, 70, i % 2 ? '#3f8a4a' : '#4f9f58', INK, 3); g.restore(); } if (can) { rect(g, -60, -10, 120, 110, '#c9ced6', INK, 4, 6); rect(g, -60, 20, 120, 40, '#e8574a'); text(g, 'PINTURA', 0, 40, 18, '#fff', { w: 900 }); } else poly(g, [[-62, -10], [62, -10], [46, 100], [-46, 100]], '#c0603f', INK, 4); g.restore(); }
function bottle(g, x, y, col, lab, h = 150) { rect(g, x - 22, y - h, 44, h, col, INK, 3, 10); rect(g, x - 9, y - h - 34, 18, 36, col, INK, 3, 3); rect(g, x - 11, y - h - 44, 22, 14, '#e8574a', INK, 2, 3); rect(g, x - 22, y - h * .62, 44, h * .32, '#fbf7ef', INK, 2); text(g, lab, x, y - h * .46, 13, '#333', { w: 900 }); }
function standFan(g, x, y, s = 1) { g.save(); g.translate(x, y); g.scale(s, s); ell(g, 0, 0, 110, 26, '#e8e8ee', INK, 4); rect(g, -12, -620, 24, 620, '#e8e8ee', INK, 4); circ(g, 0, -760, 165, 'rgba(220,235,250,.55)', INK, 5); for (let i = 0; i < 3; i++) { g.save(); g.translate(0, -760); g.rotate(i * 2.1 + .3); ell(g, 0, -80, 44, 78, '#7fb0e0', INK, 3); g.restore(); } circ(g, 0, -760, 30, '#4a90d9', INK, 4); for (let i = 0; i < 12; i++) { const a = i * Math.PI / 6; line(g, Math.cos(a) * 30, -760 + Math.sin(a) * 30, Math.cos(a) * 160, -760 + Math.sin(a) * 160, 'rgba(0,0,0,.25)', 2); } g.restore(); }
function fairy(g, x0, x1, y, sag = 90, n = 18, lit = true) { const pts = []; for (let i = 0; i <= n; i++) { const t = i / n, x = x0 + (x1 - x0) * t, yy = y + Math.sin(t * Math.PI * 3) * sag * .5 + sag * .5; pts.push([x, yy]); } curve(g, pts, '#3a3a3a', 3); pts.forEach(([x, yy], i) => { ell(g, x, yy + 16, 9, 14, ['#ffe6a0', '#ffd0e0', '#d0f0ff'][i % 3], INK, 2); if (lit) glow(g, x, yy + 16, 60, '#ffd27a', .35); }); }
function polaroid(g, x, y, rot, bg, who, ex = 'smile') { g.save(); g.translate(x, y); g.rotate(rot); rect(g, -70, -84, 140, 168, '#fbfbf7', INK, 3); g.save(); g.beginPath(); g.rect(-58, -72, 116, 116); g.clip(); g.fillStyle = bg; g.fillRect(-58, -72, 116, 116); if (who) drawChar(g, { who, x: 0, y: 150, s: 230, ex, shadow: false }); g.restore(); rect(g, -20, -96, 40, 20, 'rgba(255,240,180,.75)'); g.restore(); }
function famPhoto(g, x, y, w, h, frame = '#6b4a2b') { photoFrame(g, x, y, w, h, (px, py, pw, ph) => { g.fillStyle = lingrad(g, px, py, px, py + ph, [[0, '#a8d0f0'], [1, '#f4e0b8']]); g.fillRect(px, py, pw, ph); const s = ph * 1.55; drawChar(g, { who: 'papaJ', x: px + pw * .2, y: py + ph * 1.42, s, ex: 'smile', shadow: false }); drawChar(g, { who: 'mamaJ', x: px + pw * .45, y: py + ph * 1.42, s, ex: 'happy', shadow: false }); drawChar(g, { who: 'jasmine', x: px + pw * .7, y: py + ph * 1.46, s: s * .95, ex: 'smile', shadow: false }); drawChar(g, { who: 'kiko', x: px + pw * .9, y: py + ph * 1.2, s: s * .62, ex: 'happy', shadow: false }); }, frame); }
function bulb(g, x, y, top = -2600, on = true) { line(g, x, top, x, y - 40, '#2b2b2b', 4); rect(g, x - 16, y - 44, 32, 30, '#8a8a8a', INK, 3); ell(g, x, y, 34, 40, on ? '#fff6c8' : '#d8d8d0', INK, 3); }
function people(g, seed, n, x0, x1, y, s, opts = {}) { const r = rng(seed); for (let i = 0; i < n; i++) { const x = x0 + (x1 - x0) * (i + r() * .6) / n, ss = s * (.8 + r() * .35), yy = y + r() * 40; const col = opts.cols ? opts.cols[i % opts.cols.length] : ['#c0392b', '#2f6fd6', '#f2c94c', '#5fae6e', '#9a8fd0', '#e8742c', '#4a4a52', '#e86a8a'][Math.floor(r() * 8)];
  rect(g, x - ss * .2, yy - ss * .62, ss * .4, ss * .62, col, INK, 3, ss * .16); circ(g, x, yy - ss * .78, ss * .17, SKIN[i % 4], INK, 3); g.beginPath(); g.arc(x, yy - ss * .8, ss * .175, Math.PI, 0); g.closePath(); fillStroke(g, '#1e1a1a', INK, 2);
  if (opts.box && r() < .5) { rect(g, x + ss * .1, yy - ss * .36, ss * .44, ss * .34, '#c9a27a', INK, 3); line(g, x + ss * .1, yy - ss * .2, x + ss * .54, yy - ss * .2, '#2f6fd6', 4); }
  if (opts.sign && r() < .35) { rect(g, x - ss * .3, yy - ss * 1.25, ss * .6, ss * .26, '#fbfbf7', INK, 3); text(g, opts.sign[i % opts.sign.length], x, yy - ss * 1.12, ss * .07, '#c0392b', { w: 900 }); line(g, x, yy - ss * .99, x, yy - ss * .6, INK, 3); } } }
function balikbayan(g, x, y, w, h, label, open = false) { rect(g, x - w / 2, y - h, w, h, '#c9a27a', INK, 5, 4); for (const t of [.25, .75]) line(g, x - w / 2 + w * t, y - h, x - w / 2 + w * t, y, '#2f6fd6', 7); line(g, x - w / 2, y - h * .5, x + w / 2, y - h * .5, '#2f6fd6', 7); text(g, label, x, y - h * .28, Math.min(30, w * .09), '#2a2a2a', { w: 900, font: 'Comic Sans MS, cursive' }); if (open) { poly(g, [[x - w / 2, y - h], [x - w / 2 - 40, y - h - 90], [x, y - h - 60], [x, y - h]], '#b88f66', INK, 4); poly(g, [[x + w / 2, y - h], [x + w / 2 + 40, y - h - 90], [x, y - h - 60], [x, y - h]], '#b88f66', INK, 4); rect(g, x - w * .35, y - h - 50, 90, 60, '#e8574a', INK, 3, 4); rect(g, x - w * .05, y - h - 70, 70, 80, '#f2c94c', INK, 3, 4); rect(g, x + w * .2, y - h - 40, 60, 50, '#5fae6e', INK, 3, 4); } }
function trolley(g, x, y, s = 1, label = 'MAMA WENG') { g.save(); g.translate(x, y); g.scale(s, s); line(g, -200, -40, 200, -40, '#9aa0a8', 10); line(g, 200, -40, 240, -520, '#9aa0a8', 10); line(g, 210, -520, 290, -520, '#555', 16); circ(g, -160, 0, 28, '#2b2b2b', INK, 3); circ(g, 160, 0, 28, '#2b2b2b', INK, 3); balikbayan(g, -10, -50, 360, 220, label); balikbayan(g, -20, -270, 300, 180, 'RIYADH ✈'); rect(g, -170, -500, 200, 230, '#2f4f7a', INK, 5, 20); g.restore(); }
function railing(g, x0, x1, y, h = 260) { line(g, x0, y - h, x1, y - h, '#c9ced6', 14); line(g, x0, y - h, x1, y - h, INK, 3); for (let x = x0; x <= x1; x += 300) { rect(g, x - 10, y - h, 20, h, '#b8bec8', INK, 3); ell(g, x, y, 34, 10, '#9aa0a8', INK, 3); } }
function dish(g, x, y, r = 46, col = '#fbfbf7') { ell(g, x, y, r, r * .3, col, INK, 3); ell(g, x, y - 2, r * .6, r * .16, 'rgba(0,0,0,.06)'); }
function apron(g, x, y) { circ(g, x, y, 10, INK); g.save(); g.translate(x, y); curve(g, [[-40, 20], [0, 0], [40, 20]], '#e8742c', 6); poly(g, [[-70, 30], [70, 30], [90, 330], [-90, 330]], '#f6a33c', INK, 5); for (let i = 0; i < 6; i++) circ(g, -50 + (i % 3) * 50, 100 + Math.floor(i / 3) * 110, 16, '#fbfbf7'); rect(g, -60, 200, 120, 80, '#e8742c', INK, 3, 8); g.restore(); }
function ladleRail(g, x0, x1, y) { line(g, x0, y, x1, y, '#9aa0a8', 10); [['ladle', '#9aa0a8'], ['spat', '#2b2b2b'], ['ladle', '#c9a27a'], ['sieve', '#9aa0a8'], ['spat', '#9aa0a8']].forEach(([t, c], i) => { const x = x0 + 40 + i * (x1 - x0 - 80) / 4; line(g, x, y, x, y + 160, c, 8); if (t === 'ladle') ell(g, x, y + 180, 34, 24, c, INK, 3); else if (t === 'spat') rect(g, x - 28, y + 160, 56, 60, c, INK, 3, 6); else circ(g, x, y + 190, 36, 'rgba(200,200,210,.6)', INK, 3); }); }

Object.assign(SETS, {
  // Jasmine's family kitchen: tiled counter + stove + LPG, jalousie window with curtains, utensil rail, apron hook,
  // ref covered in magnets and drawings, clock + calendar + family photo, beaded curtain to the sala, bare bulb,
  // dining table with plastic floral cover. o: night, apron (hanging on the hook), table (default true), smoke, empty
  kusinaJ: {
    bg(g, cam, o) {
      const night = !!o.night;
      withCam(g, cam, .08, () => sky(g, night ? [[0, '#0a1230'], [1, '#22335a']] : [[0, '#9cd0f2'], [1, '#e6f4fb']], night ? 40 : 0, 3));
      withCam(g, cam, .25, () => { rect(g, -1500, -1500, 900, 900, night ? '#3a3f55' : '#c9b48a', INK, 4); poly(g, [[-1550, -1500], [-550, -1500], [-650, -1650], [-1450, -1650]], night ? '#4a5068' : '#9aa0a8', INK, 4); if (night) rect(g, -1250, -1330, 160, 140, '#ffd98a', INK, 3); else rect(g, -1250, -1330, 160, 140, '#9fc3e0', INK, 3); });
      withCam(g, cam, 1, () => {
        g.beginPath(); g.rect(-3000, -3000, 6000, 3000); g.rect(-1080, -1460, 560, 400); g.fillStyle = '#f1e4c4'; g.fill('evenodd');
        rect(g, -3000, -700, 6000, 660, '#e2d2ac'); line(g, -3000, -700, 3000, -700, '#b89a6a', 8); for (let x = -3000; x < 3000; x += 90) line(g, x, -690, x, -40, 'rgba(0,0,0,.05)', 3);
        const r = rng(4); for (let i = 0; i < 10; i++) ell(g, -2000 + r() * 4000, -1900 + r() * 900, 60 + r() * 80, 30 + r() * 30, 'rgba(150,120,70,.07)');
        // window + curtains + plant on sill
        jalousie(g, -1080, -1460, 560, 400, () => { g.fillStyle = night ? '#16203e' : '#bfe2f6'; g.fillRect(-1080, -1460, 560, 400); if (night) { rect(g, -1040, -1300, 180, 240, '#2a3050'); rect(g, -1000, -1260, 60, 60, '#ffd98a'); } else { rect(g, -1080, -1220, 560, 160, '#b8a07a'); for (let x = -1080; x < -520; x += 40) line(g, x, -1220, x, -1060, 'rgba(0,0,0,.15)', 3); circ(g, -620, -1380, 60, '#4f9f58', INK, 3); } });
        curtains(g, -1110, -1480, 620, 380, '#f4a6c4'); rect(g, -1110, -1060, 620, 24, '#e8e2d4', INK, 4); potPlant(g, -1000, -1140, .55); potPlant(g, -620, -1140, .5, true);
        // backsplash tiles + counter + stove + LPG + rice cooker + dish rack + bottles
        tileWall(g, -1300, -1010, -300, -470, 60, '#e8f1ef', '#cfe3df');
        ladleRail(g, -1240, -760, -980);
        rect(g, -1320, -480, 1040, 40, '#d8d0c0', INK, 5); rect(g, -1300, -440, 1000, 440, '#b5845a', INK, 5); for (const dx of [0, 250, 500, 750]) { rect(g, -1290 + dx, -420, 230, 400, '#c4956a', INK, 4, 6); circ(g, -1290 + dx + (dx % 500 ? 30 : 200), -230, 10, '#e8e2d4', INK, 2); }
        rect(g, -1270, -260, 230, 240, '#2a2a2a', INK, 4); g.save(); g.translate(-1155, -20); rect(g, -70, -200, 140, 190, '#e8742c', INK, 4, 40); rect(g, -40, -230, 80, 30, '#9aa0a8', INK, 3); text(g, 'LPG', 0, -100, 30, '#fff', { w: 900 }); g.restore();
        rect(g, -1260, -540, 420, 60, '#3a3a3a', INK, 4, 8); for (const bx of [-1160, -940]) ell(g, bx, -545, 70, 14, '#1a1a1a', INK, 3);
        g.save(); g.translate(-1160, -560); rect(g, -90, -150, 180, 150, '#7a8088', INK, 4, 12); ell(g, 0, -150, 96, 18, '#8a9099', INK, 4); ell(g, 0, -166, 20, 10, '#2b2b2b', INK, 3); line(g, -90, -120, -120, -120, INK, 8); line(g, 90, -120, 120, -120, INK, 8); g.restore();
        g.save(); g.translate(-940, -560); ell(g, 0, -20, 110, 34, '#2b2b2b', INK, 4); line(g, 100, -30, 220, -60, '#3a2a1a', 14); g.restore();
        g.save(); g.translate(-690, -480); rect(g, -70, -150, 140, 150, '#fbfbf7', INK, 4, 30); ell(g, 0, -150, 66, 20, '#e8e8ee', INK, 4); rect(g, -40, -80, 80, 30, '#e86a8a', INK, 2, 6); g.restore();
        g.save(); g.translate(-470, -480); rect(g, -100, -30, 200, 30, '#9aa0a8', INK, 3); for (let i = 0; i < 5; i++) ell(g, -70 + i * 34, -100, 16, 70, ['#fbfbf7', '#cfe3ff', '#fbfbf7', '#f6d0d0', '#fbfbf7'][i], INK, 3); for (let i = 0; i < 3; i++) rect(g, 40 + i * 20, -140, 18, 110, '#9aa0a8', INK, 2, 4); g.restore();
        bottle(g, -380, -480, '#3a2414', 'TOYO', 120); bottle(g, -330, -480, '#e8e2c8', 'SUKA', 120);
        // apron hook
        if (o.apron) apron(g, -200, -1080); else circ(g, -200, -1080, 10, INK);
        // clock, calendar, family photo, Sto. Niño shelf
        wallClock(g, 40, -1200, 78, o.hh ?? 7, o.mm ?? 15);
        calendar(g, 170, -1060, o.month || 'HUNYO', o.marks || [], '✕');
        famPhoto(g, -120, -980, 230, 170);
        rect(g, -130, -1470, 260, 22, '#8a5a2b', INK, 3); g.save(); g.translate(0, -1470); poly(g, [[-30, 0], [30, 0], [20, -120], [-20, -120]], '#c0392b', INK, 3); circ(g, 0, -140, 24, '#f3c9a5', INK, 3); poly(g, [[-26, -160], [26, -160], [0, -200]], '#f2c94c', INK, 3); g.restore(); circ(g, -90, -1500, 18, '#f6f0e0', INK, 2); circ(g, 90, -1500, 18, '#f6f0e0', INK, 2);
        // ref
        rect(g, 420, -1420, 420, 1420, '#eef1f4', INK, 6, 24); line(g, 420, -960, 840, -960, INK, 5); rect(g, 450, -1260, 18, 160, '#9aa0a8', INK, 3, 8); rect(g, 450, -900, 18, 220, '#9aa0a8', INK, 3, 8);
        rect(g, 520, -1360, 160, 120, '#fff', INK, 3); g.save(); g.beginPath(); g.rect(520, -1360, 160, 120); g.clip(); for (let i = 0; i < 3; i++) curve(g, [[530, -1300 + i * 20], [580, -1340 + i * 20], [670, -1290 + i * 20]], ['#e8574a', '#2f6fd6', '#5fae6e'][i], 6); circ(g, 650, -1330, 22, '#f2c94c'); g.restore(); text(g, 'KIKO ❤', 600, -1220, 22, '#2f6fd6', { w: 900 });
        polaroid(g, 760, -1270, .1, '#ffe0e8', 'jasmine'); polaroid(g, 560, -860, -.08, '#e0f0ff', 'mamaJ', 'happy');
        for (const [mx, my, c] of [[720, -1110, '#e74c3c'], [520, -1180, '#f2c94c'], [760, -790, '#5fae6e'], [700, -880, '#4a90d9']]) circ(g, mx, my, 16, c, INK, 2);
        rect(g, 640, -760, 150, 190, '#fbfbf7', INK, 3); text(g, 'LISTA', 715, -730, 22, '#c0392b', { w: 900 }); ['bigas', 'gatas', 'itlog', 'sardinas'].forEach((t, i) => text(g, '• ' + t, 660, -690 + i * 34, 20, '#333', { w: 600, align: 'left' }));
        rect(g, 460, -1520, 160, 100, '#c0392b', INK, 4, 10); text(g, 'BISKWIT', 540, -1470, 22, '#f2c94c', { w: 900 }); rect(g, 650, -1500, 150, 80, '#5fae6e', INK, 3, 6);
        // doorway + beaded curtain
        rect(g, 900, -1500, 420, 1500, '#5a3a22', INK, 6); rect(g, 930, -1470, 360, 1470, night ? '#2a2438' : '#c9b48a'); for (let i = 0; i < 12; i++) { const bx = 945 + i * 30; for (let k = 0; k < 34; k++) circ(g, bx, -1450 + k * 40, 8, ['#e8574a', '#f2c94c', '#4a90d9', '#5fae6e'][(i + k) % 4], INK, 1); }
        // switch + outlet + extension cord
        rect(g, -260, -800, 60, 90, '#fbfbf7', INK, 3, 6); rect(g, -244, -770, 28, 30, '#ddd', INK, 2); rect(g, 330, -560, 60, 60, '#fbfbf7', INK, 3, 6); curve(g, [[360, -530], [380, -300], [300, -100], [340, -40]], '#fbfbf7', 8);
        // floor (linoleum)
        rect(g, -3000, -40, 6000, 40, '#7a5a3a'); floorTiles(g, 0, 1800, '#d6c6a4', '#c4ae86', 120);
        bulb(g, 120, -1640, -3000, true);
      });
    },
    props(g, o) { if (o.table === false) return []; return [
      { y: -2, d: () => { monobloc(g, -560, 0, 1.15, '#e9e2d0', true); monobloc(g, 560, 0, 1.15, '#e9e2d0', true); } },
      { y: -1, d: () => { rect(g, -470, -430, 940, 34, '#8a5a32', INK, 5); g.save(); g.beginPath(); g.moveTo(-500, -440); g.lineTo(500, -440); g.lineTo(520, -330); g.quadraticCurveTo(0, -300, -520, -330); g.closePath(); fillStroke(g, '#fbe8ef', INK, 4); g.clip(); const r = rng(12); for (let i = 0; i < 40; i++) { const fx = -500 + r() * 1000, fy = -440 + r() * 120; for (let k = 0; k < 5; k++) circ(g, fx + Math.cos(k * 1.26) * 12, fy + Math.sin(k * 1.26) * 12, 9, ['#e86a8a', '#f2a03c', '#7fb0e0'][i % 3]); circ(g, fx, fy, 6, '#f2c94c'); } g.restore(); for (const lx of [-440, 440]) line(g, lx, -330, lx, 0, INK, 14);
        g.save(); g.translate(-230, -440); g.beginPath(); g.arc(0, 0, 110, Math.PI, 0); g.closePath(); fillStroke(g, 'rgba(240,120,170,.55)', INK, 4); for (let i = -4; i <= 4; i++) line(g, i * 24, -Math.sqrt(Math.max(0, 110 * 110 - (i * 24) ** 2)), i * 24, 0, 'rgba(0,0,0,.18)', 2); circ(g, 0, -116, 12, '#e86a8a', INK, 2); g.restore();
        g.save(); g.translate(150, -440); rect(g, -50, -140, 100, 140, '#4a90d9', INK, 4, 18); rect(g, -36, -170, 72, 34, '#fbfbf7', INK, 3, 6); g.restore(); g.save(); g.translate(300, -440); rect(g, -38, -110, 76, 110, 'rgba(200,230,255,.6)', INK, 3, 8); g.restore(); dish(g, 40, -445, 50); } } ]; },
    lights(g, cam, o) { withCam(g, cam, 1, () => { glow(g, 120, -1620, o.night ? 900 : 600, '#ffd98a', o.night ? .5 : .2); if (!o.night) glow(g, -800, -1260, 700, '#fff6d8', .45); if (o.night) glow(g, -1000, -1230, 300, '#ffd98a', .25); }); },
  },

  // Jasmine's bedroom (night): fairy lights, cork board with polaroids, poster, window with city lights,
  // desk with laptop + lamp + books, bed with stuffed toys (the seat at x 0), nightstand clock, stand fan. o.time, o.dark
  kwartoJ: {
    tint: '#cbc6ee',
    bg(g, cam, o) {
      withCam(g, cam, .08, () => sky(g, [[0, '#070c20'], [1, '#1f2c50']], 70, 9));
      withCam(g, cam, .3, () => cityRow(g, 14, -1500, -200, -900, 200, 600, ['#1e2238', '#262b46', '#1a1e30'], .35, false));
      withCam(g, cam, 1, () => {
        g.beginPath(); g.rect(-3000, -3000, 6000, 3000); g.rect(-1250, -1380, 520, 600); g.fillStyle = '#ddd0ec'; g.fill('evenodd');
        for (let x = -3000; x < 3000; x += 160) rect(g, x, -3000, 80, 2960, 'rgba(255,255,255,.12)');
        rect(g, -1260, -1390, 540, 620, null, '#fbfbf7', 16); line(g, -990, -1380, -990, -780, '#fbfbf7', 10); curtains(g, -1290, -1410, 600, 640, '#9ad0c8', '#fbfbf7');
        fairy(g, -1500, 1500, -1200, 110, 26, true);
        g.save(); g.translate(0, 330);
        // cork board
        rect(g, -620, -1300, 520, 380, '#c9a27a', '#8a6a40', 12); const r = rng(3);
        polaroid(g, -540, -1190, -.12, '#ffe0e8', 'mamaJ', 'happy'); polaroid(g, -390, -1200, .08, '#e0f0ff', 'kiko', 'happy'); polaroid(g, -250, -1180, -.05, '#fff0c8', 'bea', 'laughcry');
        rect(g, -560, -1060, 220, 120, '#fbfbf7', INK, 3); text(g, "DEAN'S LIST", -450, -1030, 22, '#c0392b', { w: 900 }); text(g, '1st sem', -450, -995, 18, '#333', { w: 600 }); circ(g, -380, -975, 16, '#f2c94c', INK, 2);
        rect(g, -300, -1060, 160, 110, '#a8d8f0', INK, 3); text(g, 'EXAM', -220, -1030, 20, '#2a4a6a', { w: 900 }); text(g, 'Hun. 15', -220, -995, 18, '#2a4a6a', { w: 700 });
        for (const [px, py] of [[-540, -1280], [-390, -1290], [-250, -1270], [-450, -1065], [-220, -1065]]) circ(g, px, py, 8, '#e74c3c', INK, 2);
        // poster + mirror
        rect(g, 140, -1350, 330, 450, '#2a2f5a', INK, 5); circ(g, 305, -1200, 90, '#fdf0c0'); circ(g, 335, -1220, 80, '#2a2f5a'); for (let i = 0; i < 12; i++) circ(g, 160 + r() * 290, -1340 + r() * 420, 3, '#fff'); text(g, 'DREAM BIG', 305, -980, 44, '#fdf0c0', { w: 900 }); text(g, 'kaya mo ’yan', 305, -935, 24, '#c8d0ff', { w: 600 });
        ell(g, 650, -1150, 110, 150, '#dff0ff', '#e8b8c8', 14); ell(g, 650, -1150, 110, 150, null, INK, 4); g.save(); g.globalAlpha = .5; curve(g, [[600, -1240], [630, -1200], [620, -1130]], '#fff', 6); g.restore(); for (let i = 0; i < 5; i++) circ(g, 560 + i * 45, -1310 + Math.abs(i - 2) * 8, 12, ['#ffd0e0', '#d0f0ff', '#fff0b0'][i % 3], INK, 2);
        g.restore();
        // desk + laptop + lamp + books + mug + tissue
        rect(g, 760, -470, 600, 34, '#e8e2d4', INK, 5); for (const lx of [790, 1330]) line(g, lx, -436, lx, 0, INK, 12); rect(g, 1080, -436, 230, 200, '#d8d0c0', INK, 4);
        g.save(); g.translate(950, -470); poly(g, [[-140, 0], [140, 0], [120, -12], [-120, -12]], '#9aa0a8', INK, 3); rect(g, -120, -190, 240, 178, '#3a3f55', INK, 4, 8); rect(g, -106, -178, 212, 152, o.laptop ? '#cfe3ff' : '#1a1e30', null, 0, 4); g.restore();
        g.save(); g.translate(1240, -470); ell(g, 0, 0, 60, 14, '#f2c94c', INK, 3); line(g, 0, 0, -40, -180, INK, 8); line(g, -40, -180, 40, -260, INK, 8); poly(g, [[10, -300], [100, -240], [70, -200], [-10, -260]], '#f2c94c', INK, 4); g.restore();
        [['#c0392b', 0], ['#2f6fd6', -30], ['#5fae6e', -60], ['#f2c94c', -90]].forEach(([c, dy], i) => rect(g, 800 + i * 4, -500 + dy, 150 - i * 10, 30, c, INK, 3, 4)); g.save(); g.translate(1110, -470); rect(g, -30, -80, 60, 80, '#fbfbf7', INK, 3, 8); for (let i = 0; i < 3; i++) line(g, -12 + i * 12, -80, -18 + i * 16, -140, ['#e74c3c', '#2f6fd6', '#2b2b2b'][i], 6); g.restore();
        // nightstand + alarm clock
        rect(g, -1080, -380, 260, 380, '#b5845a', INK, 5, 6); rect(g, -1060, -250, 220, 110, '#c4956a', INK, 3, 4); circ(g, -950, -200, 8, '#e8e2d4', INK, 2);
        rect(g, -1030, -480, 150, 100, '#fbfbf7', INK, 4, 18); text(g, o.time || '12:47', -955, -430, 40, '#e74c3c', { w: 900 }); curve(g, [[-900, -380], [-860, -330], [-880, -250]], '#fbfbf7', 5);
        // uniform on a hook
        circ(g, 1300, -1300, 10, INK); g.save(); g.translate(1300, -1290); curve(g, [[-80, 40], [0, 0], [80, 40]], '#555', 5); poly(g, [[-110, 40], [110, 40], [100, 420], [-100, 420]], '#fbfbf7', INK, 5); poly(g, [[-110, 40], [-170, 160], [-110, 190]], '#fbfbf7', INK, 4); poly(g, [[110, 40], [170, 160], [110, 190]], '#fbfbf7', INK, 4); poly(g, [[-30, 40], [30, 40], [0, 120]], '#2c3a5a', INK, 3); g.restore();
        rect(g, -3000, -40, 6000, 40, '#7a5a3a'); floorTiles(g, 0, 1800, '#b8a8a0', '#a89890', 130); ell(g, 0, 300, 700, 140, '#c8a8d8', INK, 4); ell(g, 0, 300, 600, 110, null, 'rgba(255,255,255,.5)', 6);
      });
    },
    props(g, o) { return [
      { y: 30, d: () => standFan(g, 1000, 30, .8) },
      { y: 59, d: () => { // bed: headboard behind, mattress + patterned blanket in front of it
        rect(g, -760, -330, 1380, 290, '#b9a0c8', INK, 6, 30); for (let i = 0; i < 6; i++) rect(g, -720 + i * 225, -305, 190, 240, 'rgba(255,255,255,.12)', null, 0, 20);
        rect(g, -720, -200, 1300, 150, '#fbfbf7', INK, 5, 24); for (const px of [-560, -260]) { rect(g, px - 130, -290, 260, 130, '#fbe8ef', INK, 5, 40); }
g.save(); g.translate(-620, -230); circ(g, 0, 0, 60, '#b5845a', INK, 4); circ(g, -44, -50, 24, '#b5845a', INK, 4); circ(g, 44, -50, 24, '#b5845a', INK, 4); circ(g, -18, -6, 7, INK); circ(g, 18, -6, 7, INK); ell(g, 0, 18, 20, 14, '#e8c8a0', INK, 3); ell(g, 0, 90, 64, 50, '#b5845a', INK, 4); g.restore();
        g.save(); g.translate(440, -230); ell(g, 0, 0, 44, 50, '#fbfbf7', INK, 4); ell(g, -22, -80, 14, 50, '#fbfbf7', INK, 4); ell(g, 22, -80, 14, 50, '#fbfbf7', INK, 4); circ(g, -14, -6, 6, INK); circ(g, 14, -6, 6, INK); ell(g, 0, 70, 50, 40, '#fbfbf7', INK, 4); g.restore();
        g.save(); g.beginPath(); g.roundRect(-760, -90, 1400, 150, 26); fillStroke(g, '#f4a6c4', INK, 6); g.clip(); for (let x = -760; x < 640; x += 120) for (let y = -90; y < 60; y += 60) circ(g, x + ((y / 60) % 2 ? 60 : 0), y + 30, 14, '#fbfbf7'); g.restore(); for (const lx of [-730, 600]) line(g, lx, 60, lx, 100, INK, 16); } } ]; },
    lights(g, cam, o) { withCam(g, cam, 1, () => { glow(g, 1270, -250, 500, '#ffd27a', o.dark ? .2 : .45); glow(g, 0, -1500, 1400, '#ffd27a', .12); }); withCam(g, cam, .3, () => glow(g, -950, -1100, 300, '#8ab0ff', .25)); },
  },

  // OFW bedspace in Saudi (night): bunk bed (lower bunk = seat at x 0), taped family photo + flag + calendar with X marks
  // under the upper bunk, rosary, small grilled window with crescent moon + minaret, wall AC, uniforms on hooks,
  // half-packed balikbayan box, suitcase, instant noodles + kettle. o.late (3 AM)
  saudi: {
    tint: '#a7a3c8',
    bg(g, cam, o) {
      withCam(g, cam, .08, () => { sky(g, [[0, '#060a1a'], [1, '#2a2a48']], 60, 12); g.save(); circ(g, -900, -1350, 60, '#fdf0c0'); circ(g, -875, -1365, 54, '#0b1024'); g.restore(); });
      withCam(g, cam, .25, () => { for (let i = 0; i < 9; i++) rect(g, -1500 + i * 170, -1150 - (i % 3) * 60, 150, 400, '#1a1a2a'); rect(g, -1050, -1450, 40, 500, '#1a1a2a'); poly(g, [[-1070, -1450], [-990, -1450], [-1030, -1540]], '#1a1a2a'); circ(g, -1030, -1420, 34, '#1a1a2a'); for (let i = 0; i < 14; i++) rect(g, -1480 + i * 70, -1060 + (i % 4) * 50, 16, 20, '#ffc870'); });
      withCam(g, cam, 1, () => {
        g.beginPath(); g.rect(-3000, -3000, 6000, 3000); g.rect(-1180, -1470, 400, 330); g.fillStyle = '#d6c8ac'; g.fill('evenodd');
        curve(g, [[300, -2000], [340, -1800], [310, -1650], [360, -1500]], 'rgba(0,0,0,.25)', 3); ell(g, 900, -1700, 200, 120, 'rgba(120,90,50,.12)'); rect(g, -3000, -500, 6000, 460, '#c8b896');
        rect(g, -1190, -1480, 420, 350, null, '#8a8a8a', 14); for (let i = 1; i < 6; i++) line(g, -1180 + i * 66, -1470, -1180 + i * 66, -1140, '#4a4a4a', 6); line(g, -1180, -1305, -780, -1305, '#4a4a4a', 6);
        rect(g, 760, -1560, 340, 230, '#e8e8e0', INK, 5, 10); for (let i = 0; i < 8; i++) line(g, 780, -1520 + i * 22, 1080, -1520 + i * 22, 'rgba(0,0,0,.25)', 3); rect(g, 1000, -1350, 60, 20, '#9aa0a8'); for (let i = 0; i < 3; i++) ell(g, 1030, -1300 + i * 60, 6, 10, '#8ac0ff');
        // uniforms on hooks
        for (const [ux, c] of [[820, '#8a8f99'], [1000, '#8a8f99']]) { circ(g, ux, -1160, 9, INK); g.save(); g.translate(ux, -1150); curve(g, [[-70, 36], [0, 0], [70, 36]], '#555', 5); poly(g, [[-95, 36], [95, 36], [85, 420], [-85, 420]], c, INK, 5); rect(g, -40, 120, 80, 50, '#fbfbf7', INK, 2, 4); g.restore(); }
        // balikbayan box + suitcase
        balikbayan(g, -950, 0, 420, 300, 'JASMINE · KIKO', true);
        g.save(); g.translate(980, 0); rect(g, -150, -420, 300, 420, '#7a2a3a', INK, 6, 24); line(g, -150, -210, 150, -210, INK, 4); rect(g, -40, -470, 80, 50, null, INK, 8, 10); for (const wx of [-110, 110]) circ(g, wx, 6, 14, '#2b2b2b'); g.restore();
        rect(g, -3000, -40, 6000, 40, '#6a6a6a'); floorTiles(g, 0, 1800, '#a8a49a', '#9c988e', 140);
        // bunk frame + upper bunk with curtain
        for (const px of [-640, 640]) rect(g, px - 16, -1500, 32, 1500, '#6f7680', INK, 4);
        rect(g, -660, -1060, 1320, 60, '#6f7680', INK, 5); rect(g, -640, -1150, 1280, 90, '#5f7fa8', INK, 4, 12); g.save(); g.beginPath(); g.rect(-640, -1500, 520, 440); g.clip(); for (let x = -640; x < -120; x += 60) rect(g, x, -1500, 30, 440, 'rgba(255,255,255,.2)'); g.restore(); rect(g, -640, -1500, 520, 440, null, INK, 4); rect(g, -660, -1520, 1320, 20, '#555', INK, 3);
        line(g, 200, -1000, 200, -700, '#c9a27a', 3); for (let i = 0; i < 10; i++) circ(g, 200 + Math.sin(i) * 6, -1000 + i * 28, 6, '#8a5a32'); g.save(); g.translate(200, -690); line(g, 0, -20, 0, 30, '#c9a27a', 6); line(g, -16, 0, 16, 0, '#c9a27a', 6); g.restore();
        // wall under the upper bunk: photos, flag, calendar
        g.save(); g.translate(-380, -760); g.rotate(-.06); famPhoto(g, -130, -95, 260, 190, '#fbfbf7'); rect(g, -40, -120, 80, 26, 'rgba(255,240,180,.75)'); g.restore();
        polaroid(g, -150, -620, .12, '#ffe0e8', 'jasmine'); polaroid(g, -40, -860, -.1, '#e0f0ff', 'kiko', 'happy');
        g.save(); g.translate(60, -660); rect(g, 0, 0, 110, 70, '#fbfbf7', INK, 2); poly(g, [[0, 0], [110, 0], [110, 35], [0, 35]], '#2f4fa8'); poly(g, [[0, 35], [110, 35], [110, 70], [0, 70]], '#d03030'); poly(g, [[0, 0], [55, 35], [0, 70]], '#fbfbf7', INK, 2); circ(g, 18, 35, 9, '#f2c94c'); g.restore();
        calendar(g, 300, -880, 'MARSO', o.marks || [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13], '✕'); text(g, 'UWI: 730 araw', 385, -620, 22, '#c0392b', { w: 900 });
        // small stool with noodles + kettle
        rect(g, 680, -260, 200, 26, '#e8742c', INK, 3, 6); for (const lx of [700, 860]) line(g, lx, -234, lx, 0, '#e8742c', 10); g.save(); g.translate(730, -260); poly(g, [[-36, 0], [36, 0], [44, -90], [-44, -90]], '#fbfbf7', INK, 3); rect(g, -44, -70, 88, 26, '#e8574a'); g.restore(); g.save(); g.translate(830, -260); rect(g, -40, -110, 80, 110, '#9aa0a8', INK, 3, 16); line(g, 40, -90, 70, -60, INK, 6); g.restore();
        // tube light
        rect(g, -300, -1700, 600, 40, '#fbfbf7', INK, 4, 18);
      });
    },
    props(g, o) { return [{ y: 59, d: () => { rect(g, -640, -200, 1280, 150, '#4a6a9a', INK, 5, 18); rect(g, -600, -280, 300, 100, '#fbfbf7', INK, 4, 40); rect(g, 260, -250, 300, 60, '#d6b8e0', INK, 4, 14); g.save(); g.beginPath(); g.roundRect(-660, -80, 1320, 140, 20); fillStroke(g, '#3f5f8a', INK, 6); g.clip(); for (let x = -660; x < 660; x += 80) line(g, x, -80, x + 40, 60, 'rgba(255,255,255,.12)', 20); g.restore(); for (const lx of [-640, 640]) line(g, lx, 60, lx, 100, '#6f7680', 20); } }]; },
    lights(g, cam, o) { withCam(g, cam, 1, () => { glow(g, 0, -1680, 1000, '#d8f0ff', o.late ? .12 : .35); }); withCam(g, cam, .08, () => glow(g, -900, -1350, 220, '#fdf0c0', .35)); },
  },

  // College corridor (day): classroom door, jalousie windows, bulletin board, waste bins, water dispenser,
  // ceiling fans + tubes, blurred students walking in the back
  campusJ: {
    bg(g, cam, o) {
      withCam(g, cam, .1, () => sky(g, [[0, '#8cc8f0'], [1, '#eaf6ff']]));
      withCam(g, cam, .5, () => { rect(g, -2600, -1100, 5200, 1100, '#7fb05a'); for (let x = -2400; x < 2400; x += 520) tree(g, x, -500, .9, '#4f8f3a'); });
      withCam(g, cam, .75, () => { g.save(); g.filter = 'blur(5px)'; people(g, 21, 9, -1800, 1800, -60, 560); g.restore(); });
      withCam(g, cam, 1, () => {
        g.beginPath(); g.rect(-3000, -3000, 6000, 2350); for (let x = -2200; x <= 2200; x += 1100) g.rect(x - 380, -1550, 760, 700); g.fillStyle = '#f3ead2'; g.fill('evenodd');
        for (let x = -2200; x <= 2200; x += 1100) { rect(g, x - 390, -1560, 780, 720, null, '#2f7a5a', 16); }
        rect(g, -3000, -900, 6000, 860, '#2f7a5a'); rect(g, -3000, -920, 6000, 24, '#f3ead2', INK, 3);
        // door
        rect(g, -1350, -1450, 420, 1450, '#8a5a32', INK, 6); rect(g, -1300, -1400, 320, 500, '#9fc3e0', INK, 4); circ(g, -980, -700, 16, '#f2c94c', INK, 3); rect(g, -1280, -1560, 280, 80, '#fbfbf7', INK, 4, 8); text(g, 'RM 204', -1140, -1520, 40, '#2f7a5a', { w: 900 });
        // bulletin board
        rect(g, -420, -1420, 820, 520, '#c9a27a', '#6b4a2b', 16); text(g, 'ANNOUNCEMENTS', -10, -1380, 32, '#6b4a2b', { w: 900 });
        [['ENROLLMENT', '#fbfbf7', '2nd Sem', -330, -1300, -.05], ['ORG FAIR', '#f2e6a0', 'Biyernes!', -120, -1290, .04], ['LOST & FOUND', '#a8d8f0', 'Payong', 100, -1300, -.03], ['SCHOLARSHIP', '#f6c6c6', 'Deadline', 290, -1290, .05], ['TUTOR', '#fbfbf7', '09xx', -260, -1080, .06], ['DANCE TROUPE', '#d8f0c8', 'Audition', 20, -1070, -.04], ['NO ID NO ENTRY', '#fbfbf7', '', 260, -1080, .02]].forEach(([t, c, sub, x, y, rt]) => { g.save(); g.translate(x, y); g.rotate(rt); rect(g, -95, -80, 190, 160, c, INK, 3); text(g, t, 0, -40, 19, '#333', { w: 900, maxW: 170 }); text(g, sub, 0, 0, 18, '#666', { w: 600 }); circ(g, 0, -72, 8, '#e74c3c', INK, 2); g.restore(); });
        // things on the green wainscot: fire extinguisher box, signs, notice
        rect(g, -760, -820, 200, 320, '#c0392b', INK, 5, 10); rect(g, -730, -790, 140, 260, '#e8e8ee', INK, 3, 6); rect(g, -690, -760, 60, 180, '#e74c3c', INK, 3, 20); text(g, 'FIRE', -660, -540, 22, '#fff', { w: 900 });
        rect(g, -300, -820, 320, 120, '#f2c94c', INK, 4, 8); text(g, 'BAWAL TUMAKBO', -140, -780, 26, '#2a2a2a', { w: 900 }); text(g, 'sa corridor 🚶', -140, -738, 22, '#2a2a2a', { w: 600 });
        rect(g, 140, -840, 300, 180, '#fbfbf7', INK, 4, 8); text(g, 'CLEAN AS', 290, -800, 28, '#2f7a5a', { w: 900 }); text(g, 'YOU GO ♻', 290, -760, 28, '#2f7a5a', { w: 900 }); line(g, 170, -715, 410, -715, '#2f7a5a', 4);
        rect(g, -3000, -420, 6000, 18, '#26664a');
        // bins + dispenser
        for (const [bx, c, t] of [[700, '#4f9f58', 'NABUBULOK'], [900, '#e8b13c', 'DI-NABUBULOK']]) { rect(g, bx - 80, -320, 160, 320, c, INK, 5, 14); rect(g, bx - 90, -340, 180, 40, c, INK, 4, 10); text(g, t, bx, -200, 17, '#fff', { w: 900, maxW: 150 }); }
        g.save(); g.translate(1250, 0); rect(g, -90, -700, 180, 700, '#e8e8ee', INK, 5, 12); ell(g, 0, -740, 70, 30, '#9fd0ff', INK, 4); rect(g, -70, -840, 140, 110, 'rgba(160,210,255,.7)', INK, 4, 20); circ(g, -30, -480, 14, '#2f6fd6', INK, 2); circ(g, 30, -480, 14, '#e74c3c', INK, 2); g.restore();
        for (const fx of [-900, 900]) { line(g, fx, -2000, fx, -1760, INK, 6); circ(g, fx, -1740, 26, '#9aa0a8', INK, 3); for (const d of [-1, 1]) ell(g, fx + d * 130, -1740, 120, 18, '#c9ced6', INK, 3); }
        rect(g, -300, -1820, 600, 34, '#fbfbf7', INK, 4, 14);
        rect(g, -3000, -40, 6000, 40, '#5a5a5a'); floorTiles(g, 0, 1800, '#c8c4bc', '#b8b4ac', 150);
      });
    },
    lights(g, cam) { withCam(g, cam, 1, () => glow(g, 0, -1780, 900, '#fffbe8', .3)); },
  },

  // Airport terminal: glass wall onto the apron with a plane (o.planeX, o.planeY, o.planeR for take-off), hanging sign
  // (departure / arrival), railings, blurred crowd with balikbayan boxes and welcome signs. o.arrival, o.night, o.trolley
  airportJ: {
    bg(g, cam, o) {
      const dusk = o.night ? [[0, '#0a1124'], [1, '#2a3a6a']] : o.arrival ? [[0, '#8cc8f0'], [1, '#f0f8ff']] : [[0, '#f08a5a'], [.6, '#f6c890'], [1, '#fde6c0']];
      withCam(g, cam, .05, () => { sky(g, dusk, o.night ? 60 : 0, 6); clouds(g, 5, -1900, 'rgba(255,255,255,.45)', 5); });
      withCam(g, cam, .2, () => { rect(g, -3000, -420, 6000, 600, '#8a8e98'); for (let x = -2600; x < 2600; x += 400) rect(g, x, -300, 200, 14, '#f2e6a0'); rect(g, 1300, -1400, 120, 1000, '#c9ced6', INK, 4); rect(g, 1220, -1520, 280, 140, '#9fd0ff', INK, 4, 10);
        g.save(); g.translate(o.planeX ?? 200, o.planeY ?? -560); g.rotate(o.planeR ?? 0); ell(g, 0, 0, 620, 90, '#fbfbf7', INK, 6); poly(g, [[-100, 20], [200, 20], [-60, 260], [-200, 260]], '#e8e8ee', INK, 5); poly(g, [[-560, -30], [-470, -30], [-560, -260], [-640, -260]], '#2f6fd6', INK, 5); for (let i = 0; i < 12; i++) circ(g, -380 + i * 70, -20, 14, '#2b3a55'); rect(g, 400, -40, 160, 50, '#2b3a55', null, 0, 20); text(g, 'PH AIR', -80, 40, 50, '#2f6fd6', { w: 900 }); g.restore(); });
      withCam(g, cam, 1, () => {
        g.beginPath(); g.rect(-3000, -3000, 6000, 3000); g.rect(-2400, -1700, 4800, 1500); g.fillStyle = '#d8dce2'; g.fill('evenodd');
        for (let i = -6; i <= 6; i++) line(g, i * 400, -1700, i * 400, -200, '#6f7a88', 16); line(g, -2400, -950, 2400, -950, '#6f7a88', 10); rect(g, -2410, -1710, 4820, 1520, null, '#6f7a88', 20);
        g.save(); g.globalAlpha = .18; for (let i = -6; i < 6; i++) poly(g, [[i * 400 + 60, -1700], [i * 400 + 180, -1700], [i * 400 + 20, -200], [i * 400 - 100, -200]], '#fff'); g.restore();
        // hanging sign
        line(g, -500, -2400, -500, -2000, INK, 6); line(g, 500, -2400, 500, -2000, INK, 6); rect(g, -700, -2020, 1400, 220, o.arrival ? '#2f7a5a' : '#1f3f7a', INK, 8, 14);
        text(g, o.arrival ? '✈ ARRIVAL' : '✈ DEPARTURE', 0, -1950, 80, '#fbfbf7', { w: 900 }); text(g, o.arrival ? 'Maligayang pagbabalik!' : 'Passengers only beyond this point', 0, -1855, 40, '#f2c94c', { w: 700 });
        rect(g, -3000, -200, 6000, 160, '#b8bec8'); rect(g, -3000, -40, 6000, 40, '#9aa0a8'); floorTiles(g, 0, 1800, '#e2ded6', '#d4d0c8', 170);
      });
      withCam(g, cam, .6, () => { g.save(); g.filter = 'blur(6px)'; people(g, o.arrival ? 31 : 17, 14, -2200, 2200, -230, 400, { box: true, sign: o.arrival ? ['WELCOME HOME PAPA!', 'MAHAL KA NAMIN TITA', 'WELCOME BACK NAY'] : null }); g.restore(); });
      withCam(g, cam, 1, () => railing(g, -2400, 2400, -60, 260));
    },
    props(g, o) { return o.trolley ? [{ y: 20, d: () => trolley(g, o.trolley, 20, 1) }] : []; },
    lights(g, cam, o) { withCam(g, cam, 1, () => { for (let i = -2; i <= 2; i++) glow(g, i * 900, -1300, 520, o.arrival ? '#fff8e0' : '#ffd8a8', .25); }); },
  },

  // School covered court on Family Day (flashback): steel trusses, banner, bunting, balloons, stage, speakers
  familyDay: {
    bg(g, cam, o) {
      withCam(g, cam, .1, () => sky(g, [[0, '#9cd0f2'], [1, '#eaf6ff']]));
      withCam(g, cam, 1, () => {
        rect(g, -3000, -3000, 6000, 2700, '#e9e2cc'); for (let x = -2400; x <= 2400; x += 600) { line(g, x, -2600, x, -300, '#8a8f99', 26); line(g, x, -2600, x, -300, INK, 3); } for (let x = -2400; x < 2400; x += 600) { line(g, x, -2300, x + 300, -2550, '#8a8f99', 10); line(g, x + 300, -2550, x + 600, -2300, '#8a8f99', 10); } line(g, -2600, -2300, 2600, -2300, '#8a8f99', 14);
        for (let x = -2600; x < 2600; x += 220) { curve(g, [[x, -1900], [x + 110, -1830], [x + 220, -1900]], '#c0392b', 4); poly(g, [[x + 60, -1870], [x + 160, -1870], [x + 110, -1780]], ['#f2c94c', '#2f6fd6', '#e74c3c', '#5fae6e'][(x / 220 + 20) % 4 | 0], INK, 3); }
        rect(g, -950, -1700, 1900, 330, '#2f6fd6', INK, 8, 10); text(g, 'FAMILY DAY 2012', 0, -1600, 110, '#fbfbf7', { w: 900, stroke: INK, slw: 10 }); text(g, 'Masayang Pamilya, Masayang Paaralan!', 0, -1460, 52, '#f2c94c', { w: 800 });
        for (const [bx, cs] of [[-1150, ['#e74c3c', '#f2c94c', '#2f6fd6']], [1150, ['#5fae6e', '#e86a8a', '#f2c94c']]]) cs.forEach((c, i) => { line(g, bx, -900, bx + (i - 1) * 70, -1250 + i * 30, INK, 3); ell(g, bx + (i - 1) * 70, -1310 + i * 30, 70, 86, c, INK, 4); });
        for (const sx of [-1350, 1350]) { rect(g, sx - 110, -1050, 220, 750, '#2b2b30', INK, 5, 10); for (const cy of [-900, -560]) { circ(g, sx, cy, 80, '#4a4a52', INK, 4); circ(g, sx, cy, 30, '#1a1a1a'); } }
        rect(g, -1100, -320, 2200, 300, '#8a5a32', INK, 6); g.save(); g.beginPath(); g.rect(-1100, -280, 2200, 260); g.clip(); for (let x = -1100; x < 1100; x += 70) curve(g, [[x, -280], [x + 35, -200], [x + 70, -280]], '#f2c94c', 18); g.restore(); rect(g, -1120, -340, 2240, 30, '#a87a4a', INK, 4);
        rect(g, -3000, -20, 6000, 1900, '#b9a07a'); for (let y = 100; y < 1800; y += 140) line(g, -3000, y, 3000, y, 'rgba(255,255,255,.25)', 6);
      });
    },
    props(g, o) { const out = []; for (const [row, y] of [[0, 260], [1, 460]]) for (let i = 0; i < 7; i++) { const x = -1500 + i * 480 + row * 200; if (o.gap && Math.abs(x - o.gap) < 250) continue; out.push({ y, d: () => monobloc(g, x, y, 1.2, ['#e74c3c', '#2f6fd6', '#f2f2ee'][(i + row) % 3], true) }); } return out; },
    lights(g, cam) { withCam(g, cam, 1, () => { glow(g, -600, -2100, 700, '#fff6d8', .35); glow(g, 600, -2100, 700, '#fff6d8', .35); }); },
  },

  // Evacuation center (flashback, night, rain): covered court with a basketball board, tarps, laundry lines,
  // family cots with sleeping silhouettes, relief boxes, emergency lamp. Characters sit on a mat (banig) at x ±400.
  evac: {
    tint: '#b8b0d0',
    bg(g, cam, o) {
      withCam(g, cam, .1, () => sky(g, [[0, '#0c1226'], [1, '#2a3550']]));
      withCam(g, cam, 1, () => {
        rect(g, -3000, -3000, 6000, 1100, '#3a3f50'); for (let x = -2400; x <= 2400; x += 600) line(g, x, -2600, x, -300, '#6f7680', 24);
        rect(g, -3000, -1900, 6000, 1600, '#c9c2b0'); for (let x = -3000; x < 3000; x += 300) line(g, x, -1900, x, -300, 'rgba(0,0,0,.08)', 6);
        rect(g, -400, -2350, 800, 460, '#fbfbf7', INK, 6); rect(g, -150, -2160, 300, 200, null, '#e8574a', 8); line(g, -110, -1890, 110, -1890, '#e8742c', 10); for (let i = 0; i < 6; i++) line(g, -100 + i * 40, -1890, -80 + i * 32, -1780, 'rgba(255,255,255,.7)', 3);
        rect(g, -900, -1700, 1800, 220, '#2f6fd6', INK, 6, 8); text(g, 'EVACUATION CENTER', 0, -1625, 74, '#fbfbf7', { w: 900 }); text(g, 'Brgy. San Isidro', 0, -1535, 42, '#f2c94c', { w: 700 });
        for (const ly of [-1300, -1150]) { curve(g, [[-1500, ly], [0, ly + 80], [1500, ly]], '#555', 3); const r = rng(ly); for (let i = 0; i < 9; i++) { const x = -1300 + i * 300 + r() * 80, yy = ly + 60 * (1 - ((x / 1500) ** 2)) + 10; rect(g, x - 50, yy, 100, 120 + r() * 50, ['#e74c3c', '#f2c94c', '#2f6fd6', '#fbfbf7', '#5fae6e', '#e86a8a'][i % 6], INK, 3, 4); } }
        for (const [cx, n] of [[-1250, 3], [1250, 3]]) { rect(g, cx - 380, -420, 760, 140, '#5a6b3a', INK, 5, 10); for (let i = 0; i < n; i++) { ell(g, cx - 220 + i * 220, -440, 90, 40, ['#c0392b', '#2f6fd6', '#f2c94c'][i], INK, 3); circ(g, cx - 300 + i * 220, -450, 34, SKIN[i], INK, 3); } }
        for (let i = 0; i < 4; i++) balikbayan(g, 650 + i * 170 - (i > 1 ? 255 : 0), i > 1 ? -460 : -300, 160, 150, 'RELIEF');
        rect(g, -3000, -300, 6000, 2100, '#8a8a82'); const r = rng(5); for (let i = 0; i < 14; i++) ell(g, -1600 + r() * 3200, -100 + r() * 1000, 120 + r() * 160, 20 + r() * 20, 'rgba(180,200,230,.25)');
        g.save(); g.translate(-700, -300); rect(g, -30, -140, 60, 140, '#f2c94c', INK, 4, 10); rect(g, -20, -170, 40, 30, '#555', INK, 3); g.restore();
      });
    },
    props(g, o) { return [{ y: 40, d: () => { g.save(); g.beginPath(); g.roundRect(-760, -20, 1520, 220, 14); fillStroke(g, '#d8b878', INK, 5); g.clip(); for (let x = -760; x < 760; x += 50) line(g, x, -20, x, 200, 'rgba(120,80,30,.25)', 6); for (let y = 0; y < 200; y += 50) line(g, -760, y, 760, y, 'rgba(120,80,30,.15)', 4); for (const c of ['#c0392b', '#2f6fd6', '#5fae6e']) { } g.restore(); } }]; },
    lights(g, cam) { withCam(g, cam, 1, () => { glow(g, -700, -420, 700, '#ffd27a', .5); }); },
  },

  // Back yard (day): clothesline with laundry, batya with suds, plants in paint cans, hollow-block wall,
  // neighbor GI roofs, mango tree, a rooster
  bakuran: {
    bg(g, cam, o) {
      withCam(g, cam, .05, () => { sky(g, [[0, '#8cc8f0'], [1, '#f0f6ea']]); clouds(g, 9, -2000); });
      withCam(g, cam, .35, () => { for (let i = 0; i < 6; i++) { const x = -1800 + i * 640; rect(g, x, -1500, 560, 700, ['#e8d8b8', '#c8d8c8', '#e8c8b8'][i % 3], INK, 4); poly(g, [[x - 40, -1500], [x + 600, -1500], [x + 520, -1660], [x + 40, -1660]], '#9aa0a8', INK, 4); for (let k = 0; k < 6; k++) line(g, x + k * 100, -1655, x + k * 100 - 10, -1505, 'rgba(0,0,0,.2)', 3); rect(g, x + 200, -1350, 160, 180, '#9fc3e0', INK, 3); } tree(g, 1500, -700, 1.5, '#3f7f3a'); });
      withCam(g, cam, 1, () => {
        rect(g, -3000, -1000, 6000, 960, '#d8d0c0'); for (let y = -1000; y < -40; y += 80) for (let x = -3000 + ((y / 80) % 2 ? 0 : 100); x < 3000; x += 200) rect(g, x, y, 200, 80, null, 'rgba(0,0,0,.12)', 3); rect(g, -3000, -1030, 6000, 40, '#c8c0b0', INK, 3);
        rect(g, -3000, -40, 6000, 1840, '#a8956a'); const r = rng(6); for (let i = 0; i < 70; i++) ell(g, -2000 + r() * 4000, r() * 1400, 30 + r() * 50, 6 + r() * 8, 'rgba(70,50,20,.15)'); for (let i = 0; i < 40; i++) { const gx = -2000 + r() * 4000, gy = r() * 1200; for (let k = -2; k <= 2; k++) line(g, gx, gy, gx + k * 10, gy - 30, '#5f8f3a', 4); }
        line(g, -1400, -1500, -1400, -40, '#6b4a2b', 14); line(g, 1400, -1500, 1400, -40, '#6b4a2b', 14); for (const ly of [-1450, -1250]) curve(g, [[-1400, ly], [0, ly + 70], [1400, ly]], '#333', 3);
        [['#e74c3c', -1200, -1450], ['#fbfbf7', -950, -1440], ['#2f6fd6', -700, -1430], ['#f2c94c', 700, -1430], ['#e86a8a', 950, -1440], ['#5fae6e', 1200, -1450], ['#9a8fd0', -1100, -1250], ['#fbfbf7', 1100, -1250]].forEach(([c, x, y], i) => { const yy = y + 70 * (1 - (x / 1400) ** 2); rect(g, x - 80, yy, 160, 200 - (i % 3) * 30, c, INK, 4, 6); circ(g, x - 50, yy, 10, '#f2c94c', INK, 2); circ(g, x + 50, yy, 10, '#5fae6e', INK, 2); });
        for (const [px, can] of [[-1700, true], [-1500, false], [1550, true], [1750, false]]) potPlant(g, px, -100, .9, can);
        g.save(); g.translate(-1050, 80); ell(g, 0, 0, 220, 60, '#4a90d9', INK, 5); ell(g, 0, -10, 190, 44, '#cfe8ff'); for (let i = 0; i < 9; i++) circ(g, -150 + i * 38, -20 - (i % 2) * 20, 26, '#fbfbf7', INK, 2); g.restore();
        g.save(); g.translate(1150, 120); ell(g, 0, 0, 60, 44, '#c0603f', INK, 4); circ(g, 48, -46, 26, '#c0603f', INK, 4); poly(g, [[70, -48], [98, -40], [70, -34]], '#f2c94c', INK, 2); poly(g, [[36, -70], [46, -92], [58, -70]], '#e74c3c', INK, 2); curve(g, [[-56, -10], [-110, -70], [-80, 20]], '#2f5a3a', 14); line(g, -10, 40, -10, 90, '#f2c94c', 6); line(g, 14, 40, 14, 90, '#f2c94c', 6); g.restore();
      });
    },
    lights(g, cam) { withCam(g, cam, .05, () => glow(g, 700, -2000, 700, '#fff2c0', .55)); },
  },
});

// ======================= Utang na Loob: detailed sets =======================
function clockW(g, x, y, r = 70, hh = 3, mm = 0) { circ(g, x, y, r, '#fbfbf7', INK, 5); for (let i = 0; i < 12; i++) { const a = i * Math.PI / 6; line(g, x + Math.cos(a) * r * .78, y + Math.sin(a) * r * .78, x + Math.cos(a) * r * .9, y + Math.sin(a) * r * .9, INK, 3); } const ah = (hh % 12 + mm / 60) * Math.PI / 6 - Math.PI / 2, am = mm * Math.PI / 30 - Math.PI / 2; line(g, x, y, x + Math.cos(ah) * r * .5, y + Math.sin(ah) * r * .5, INK, 7); line(g, x, y, x + Math.cos(am) * r * .75, y + Math.sin(am) * r * .75, INK, 4); circ(g, x, y, 6, '#c0392b'); }
function notice(g, x, y, w, h, col, title, lines = 3, rot = 0) { g.save(); g.translate(x, y); g.rotate(rot); rect(g, -w / 2, -h / 2, w, h, col, INK, 3); if (title) text(g, title, 0, -h / 2 + 24, Math.min(24, w / 7), '#333', { w: 900 }); for (let i = 0; i < lines; i++) line(g, -w / 2 + 16, -h / 2 + 54 + i * 22, w / 2 - 16 - (i % 2) * 30, -h / 2 + 54 + i * 22, 'rgba(0,0,0,.3)', 3); circ(g, 0, -h / 2 + 6, 7, '#e74c3c', INK, 2); g.restore(); }
function ivPole(g, x, y) { line(g, x, y, x, y - 1250, '#9aa0a8', 10); line(g, x, y, x, y - 1250, INK, 2); line(g, x - 60, y - 1250, x + 60, y - 1250, '#9aa0a8', 8); rect(g, x - 70, y - 1240, 60, 120, 'rgba(200,230,255,.8)', INK, 3, 12); curve(g, [[x - 40, y - 1120], [x - 90, y - 900], [x - 20, y - 700]], '#9fd0ff', 3); for (const dx of [-60, 60]) line(g, x, y - 10, x + dx, y + 20, INK, 6); }
function locker(g, x, y, w, h, col, n, deco) { for (let i = 0; i < n; i++) { const lx = x + i * w; rect(g, lx, y - h, w - 6, h, col, INK, 4, 4); for (let k = 0; k < 4; k++) line(g, lx + 20, y - h + 40 + k * 16, lx + w - 26, y - h + 40 + k * 16, 'rgba(0,0,0,.25)', 3); rect(g, lx + w - 30, y - h * .55, 10, 60, '#c9ced6', INK, 2, 4); rect(g, lx + 18, y - h * .7, 70, 40, '#fbfbf7', INK, 2, 3); text(g, (deco && deco[i]) || String(11 + i), lx + 53, y - h * .7 + 21, 20, '#333', { w: 800 }); } }
function scrubs(g, x, y, col) { circ(g, x, y, 9, INK); g.save(); g.translate(x, y + 10); curve(g, [[-70, 36], [0, 0], [70, 36]], '#555', 5); poly(g, [[-95, 36], [95, 36], [85, 380], [-85, 380]], col, INK, 5); poly(g, [[-30, 36], [0, 90], [30, 36]], 'rgba(0,0,0,.15)', INK, 3); rect(g, 20, 130, 50, 40, 'rgba(255,255,255,.25)', INK, 2, 4); g.restore(); }
function pendant(g, x, y, col = '#2b2b30') { line(g, x, -2600, x, y - 60, '#2b2b2b', 4); poly(g, [[x - 70, y], [x + 70, y], [x + 30, y - 70], [x - 30, y - 70]], col, INK, 4); ell(g, x, y + 4, 40, 10, '#ffe7a8'); }
function hangPlant(g, x, y) { line(g, x, -2600, x, y - 80, '#8a6a40', 3); ell(g, x, y - 40, 70, 46, '#c9744a', INK, 4); for (let i = 0; i < 6; i++) { const dx = -60 + i * 24; curve(g, [[dx + x, y - 50], [dx * 1.4 + x, y + 60], [dx * 1.2 + x, y + 160 + (i % 3) * 50]], '#4f8a4a', 10); } }
function santo(g, x, y) { rect(g, x - 170, y, 340, 26, '#8a5a32', INK, 4); rect(g, x - 160, y - 4, 320, 8, '#fbfbf7'); g.save(); g.translate(x, y); poly(g, [[-40, 0], [40, 0], [26, -120], [-26, -120]], '#c0392b', INK, 4); circ(g, 0, -150, 30, '#f0c8a0', INK, 4); poly(g, [[-30, -170], [30, -170], [0, -215]], '#f2c94c', INK, 3); circ(g, 0, -150, 46, null, '#f2c94c', 4); g.restore();
  for (const dx of [-120, 120]) { rect(g, x + dx - 12, y - 90, 24, 90, '#fbfbf7', INK, 3); ell(g, x + dx, y - 104, 8, 16, '#ffb84a'); glow(g, x + dx, y - 104, 70, '#ffd27a', .5); } curve(g, [[x - 70, y - 30], [x - 90, y - 60], [x - 60, y - 70]], '#7a4a2a', 3); }
function sewing(g, x, y) { rect(g, x - 160, y - 340, 320, 30, '#6b4a2b', INK, 4); for (const lx of [x - 140, x + 140]) line(g, lx, y - 310, lx, y, INK, 10); rect(g, x - 140, y - 120, 280, 20, '#4a3a2a', INK, 3); g.save(); g.translate(x, y - 340); poly(g, [[-110, 0], [110, 0], [110, -40], [60, -40], [60, -150], [-90, -150], [-90, -110], [-110, -110]], '#2b2b30', INK, 4); text(g, 'SINGER', -10, -125, 18, '#f2c94c', { w: 900 }); circ(g, 85, -95, 26, '#9aa0a8', INK, 3); g.restore(); }
function banigBed(g, x0, x1, top) { rect(g, x0 - 30, top - 280, 60, 380, '#7a4a2a', INK, 5); rect(g, x0, top - 220, x1 - x0, 200, '#8a5a32', INK, 5, 10); rect(g, x0, top, x1 - x0, 110, '#e8d4a8', INK, 5, 10); g.save(); g.beginPath(); g.rect(x0, top, x1 - x0, 110); g.clip(); for (let x = x0; x < x1; x += 50) for (let y = top; y < top + 110; y += 50) { rect(g, x + ((y - top) / 50 % 2 ? 25 : 0), y, 25, 25, 'rgba(192,57,43,.35)'); rect(g, x + 10, y + 10, 30, 6, 'rgba(47,111,214,.35)'); } g.restore(); rect(g, x0 + 30, top - 70, 240, 80, '#fbe8ef', INK, 4, 30); }
function deckBed(g, x0, x1) { for (const px of [x0, x1]) rect(g, px - 14, -1450, 28, 1450, '#6f7680', INK, 4); rect(g, x0, -1050, x1 - x0, 50, '#6f7680', INK, 4); rect(g, x0 + 10, -1130, x1 - x0 - 20, 80, '#9ab8d8', INK, 4, 12); rect(g, x0, -60, x1 - x0, 50, '#6f7680', INK, 4); rect(g, x0 + 10, -130, x1 - x0 - 20, 80, '#fbfbf7', INK, 4, 14); rect(g, x0 + 30, -190, 200, 70, '#cfe0f0', INK, 3, 26); for (let y = -1000; y < -200; y += 110) line(g, x1 - 14, y, x1 + 70, y + 30, 'rgba(0,0,0,.0)', 0); }

Object.assign(SETS, {
  // nurses' station: counter with monitors + charts, wall clock, board "DUTY ROSTER", hand-sanitizer, IV pole, plants, ward doors with numbers
  hospitalR: {
    tint: '#d8ecdf',
    bg(g, cam, o) {
      withCam(g, cam, 1, () => {
        rect(g, -3000, -3000, 6000, 3000, '#e6efe6'); rect(g, -3000, -900, 6000, 860, '#a8d0bc'); line(g, -3000, -900, 3000, -900, '#7aa890', 10);
        for (const [dx, n] of [[-1500, '301'], [1150, '305']]) { rect(g, dx, -1500, 330, 1460, '#cfdcd6', INK, 6, 8); rect(g, dx + 40, -1400, 250, 300, '#e6f2ff', INK, 4); rect(g, dx + 270, -800, 30, 90, '#9aa0a8', INK, 3, 6); rect(g, dx + 70, -1600, 190, 70, '#2f8a7a', INK, 3, 8); text(g, 'ROOM ' + n, dx + 165, -1565, 26, '#fff', { w: 900 }); }
        rect(g, -780, -1800, 560, 110, '#2f8a7a', INK, 5, 12); text(g, o.sign || 'WARD 3 · NURSES STATION', -500, -1745, 34, '#fff', { w: 900 });
        clockW(g, 380, -1600, 80, 7, 5);
        rect(g, 540, -1450, 520, 360, '#fbfbf7', INK, 5, 6); text(g, 'DUTY ROSTER', 800, -1410, 28, '#2f8a7a', { w: 900 }); for (let r = 0; r < 5; r++) for (let c = 0; c < 4; c++) rect(g, 560 + c * 122, -1370 + r * 52, 116, 44, ['#ffe0e0', '#e0f0ff', '#e8ffe0', '#fff6c8'][(r + c) % 4], 'rgba(0,0,0,.2)', 2);
        notice(g, -150, -1350, 200, 240, '#fff3a8', 'SAFETY FIRST', 6, -.03); notice(g, 90, -1330, 180, 220, '#d8f0ff', 'HAND HYGIENE', 5, .04);
        g.save(); g.translate(-950, -1100); rect(g, -60, -150, 120, 200, '#fbfbf7', INK, 4, 10); rect(g, -40, -120, 80, 90, '#9fd0ff', INK, 3, 8); text(g, 'ALCOHOL', 0, 20, 18, '#2f6fd6', { w: 900 }); rect(g, -14, -190, 28, 40, '#9aa0a8', INK, 3); g.restore();
        rect(g, -3000, -40, 6000, 40, '#7aa890'); floorTiles(g, 0, 1800, '#d4dcd4', '#c4ccc4', 140);
        // counter
        rect(g, -1100, -560, 2000, 60, '#f6f0e4', INK, 6, 10); rect(g, -1080, -500, 1960, 460, '#8fc4b0', INK, 6, 6); for (let i = 0; i < 6; i++) rect(g, -1050 + i * 330, -470, 300, 400, 'rgba(255,255,255,.14)', null, 0, 6);
        for (const mx of [-780, 520]) { rect(g, mx - 110, -800, 220, 160, '#2b2f3a', INK, 5, 8); rect(g, mx - 96, -786, 192, 132, '#3a6a8a'); for (let k = 0; k < 4; k++) line(g, mx - 80, -760 + k * 28, mx + 60 - k * 20, -760 + k * 28, '#9fe0c8', 4); rect(g, mx - 16, -640, 32, 80, '#2b2b30'); }
        for (let i = 0; i < 6; i++) rect(g, -300 + i * 46, -700 + (i % 2) * 10, 40, 140, ['#2f6fd6', '#e74c3c', '#f2c94c', '#5fae6e', '#9b59b6', '#e67e22'][i], INK, 3, 3);
        g.save(); g.translate(150, -590); rect(g, -60, -30, 120, 30, '#fbfbf7', INK, 3); line(g, -30, -30, -30, -120, INK, 3); rect(g, -50, -150, 60, 40, '#e74c3c', INK, 3, 8); g.restore(); potPlant(g, 820, -560, .8);
        potPlant(g, -1300, 0, 1.2); ivPole(g, 1600, 0);
      });
    },
    lights(g, cam) { withCam(g, cam, 1, () => { glow(g, -400, -2000, 1600, '#ffffff', .25); }); },
  },
  // nurses' locker room: blue lockers with names + stickers, bench, mirror, scrubs on hooks, duty bag, schedule board, water dispenser
  lockerR: {
    tint: '#cfdce8',
    bg(g, cam, o) {
      withCam(g, cam, 1, () => {
        rect(g, -3000, -3000, 6000, 3000, '#e4e8ee'); tileWall(g, -3000, -900, 3000, -40, 90, '#dce6ee', '#cfdae4');
        locker(g, -1560, 0, 260, 1500, '#5f86b0', 6, ['RICA', 'BEA', 'JOY', 'ANNE', 'KC', 'MAE']);
        g.save(); const r = rng(8); for (let i = 0; i < 10; i++) { const x = -1500 + r() * 1500, y = -1300 + r() * 700; circ(g, x, y, 18, ['#f2c94c', '#e86a8a', '#7fc8a8', '#fff'][i % 4], INK, 2); } text(g, '♥', -1395, -1250, 46, '#e86a8a', { w: 900 }); g.restore();
        polaroidish(g); 
        rect(g, 260, -1500, 300, 420, '#dff0ff', '#9aa0a8', 12); g.save(); g.globalAlpha = .5; curve(g, [[300, -1450], [360, -1350], [330, -1200]], '#fff', 8); g.restore();
        rect(g, 640, -1480, 560, 380, '#fbfbf7', INK, 5, 6); text(g, 'DUTY SCHEDULE · HULYO', 920, -1440, 26, '#2f6fd6', { w: 900 }); for (let r = 0; r < 5; r++) for (let c = 0; c < 7; c++) rect(g, 660 + c * 76, -1400 + r * 54, 70, 46, ['#e0f0ff', '#ffe0e0', '#e8ffe0'][(r * 7 + c) % 3], 'rgba(0,0,0,.2)', 2);
        notice(g, 560, -1000, 200, 200, '#fff3a8', 'PAALALA', 4, .05);
        for (const [x, c] of [[700, '#5fb8b0'], [880, '#e8a0c0'], [1060, '#5fb8b0']]) scrubs(g, x, -900, c);
        g.save(); g.translate(1400, 0); rect(g, -90, -560, 180, 560, '#e8ecf0', INK, 5, 10); rect(g, -80, -800, 160, 240, 'rgba(160,210,255,.7)', INK, 4, 20); rect(g, -50, -400, 40, 30, '#e74c3c', INK, 2, 4); rect(g, 10, -400, 40, 30, '#2f6fd6', INK, 2, 4); g.restore();
        rect(g, -3000, -40, 6000, 40, '#8a96a4'); floorTiles(g, 0, 1800, '#c4ccd6', '#b4bcc6', 130);
      });
    },
    props(g) { return [{ y: 40, d: () => { rect(g, -1400, -150, 1300, 36, '#b5845a', INK, 5, 8); for (const lx of [-1360, -140]) line(g, lx, -114, lx, 40, INK, 12); g.save(); g.translate(-500, -150); rect(g, -150, -150, 300, 150, '#2f6fd6', INK, 5, 30); curve(g, [[-90, -150], [0, -230], [90, -150]], INK, 8); g.restore(); } }]; },
    lights(g, cam) { withCam(g, cam, 1, () => glow(g, 0, -2000, 1500, '#ffffff', .2)); },
  },
  // café at night: menu board, espresso machine + cups, pastry case, pendant lamps, hanging plants, string lights, window with city lights
  kapihanR: {
    tint: '#e8c8a8',
    bg(g, cam, o) {
      withCam(g, cam, .08, () => sky(g, [[0, '#0d1430'], [1, '#33325a']], 60, 4));
      withCam(g, cam, .3, () => cityRow(g, 31, -2200, 2200, -500, 300, 900, ['#2a2f4a', '#33395a', '#262a40'], .45));
      withCam(g, cam, 1, () => {
        g.beginPath(); g.rect(-3000, -3000, 6000, 3000); g.rect(-1700, -1550, 1400, 900); g.fillStyle = '#f0dcc0'; g.fill('evenodd'); for (let x = -3000; x < 3000; x += 120) rect(g, x, -3000, 6, 2960, 'rgba(120,80,40,.08)');
        rect(g, -1710, -1560, 1420, 920, null, '#3a2a1a', 18); for (const x of [-1240, -770]) line(g, x, -1550, x, -650, '#3a2a1a', 12); text(g, 'Kape’t Kwentuhan', -1000, -1230, 52, 'rgba(255,240,200,.85)', { w: 900 });
        fairy(g, -1700, 1700, -1600, 80, 30, true);
        rect(g, -3000, -640, 6000, 600, '#a85a3a'); for (let y = -640, j = 0; y < -40; y += 60, j++) for (let x = -3000 + (j % 2) * 70; x < 3000; x += 140) rect(g, x + 3, y + 3, 134, 54, j % 3 ? '#b8664a' : '#9c5236', 'rgba(0,0,0,.2)', 2); rect(g, -3000, -660, 6000, 30, '#5a3a22', INK, 4);
        rect(g, -1700, -650, 1400, 36, '#6b4a2b', INK, 4); for (let i = 0; i < 5; i++) { potPlant(g, -1600 + i * 300, -650, .55, i % 2); }
        rect(g, -260, -1000, 940, 24, '#6b4a2b', INK, 4); for (let i = 0; i < 7; i++) { const jx = -200 + i * 130; rect(g, jx, -1130, 90, 130, 'rgba(230,240,250,.6)', INK, 3, 14); rect(g, jx + 6, -1070, 78, 66, ['#6b3a1a', '#c9744a', '#3a2a1a', '#d9a35a'][i % 4], null, 0, 8); rect(g, jx - 4, -1146, 98, 22, '#8a5a32', INK, 3, 6); }
        photoFrame(g, -160, -900, 200, 150, (px, py, pw, ph) => { g.fillStyle = '#f6d8a8'; g.fillRect(px, py, pw, ph); text(g, '☕', px + pw / 2, py + ph / 2, 70, '#6b3a1a'); }, '#3a2a1a');
        photoFrame(g, 120, -900, 260, 150, (px, py, pw, ph) => { g.fillStyle = '#2a2f4a'; g.fillRect(px, py, pw, ph); text(g, 'GOOD COFFEE', px + pw / 2, py + 50, 26, '#f2c94c', { w: 900 }); text(g, 'good stories', px + pw / 2, py + 95, 22, '#fff', { w: 600 }); }, '#3a2a1a');
        for (let i = 0; i < 3; i++) { rect(g, 440 + i * 70, -760, 60, 100, '#c9a27a', INK, 3, 8); text(g, 'BARAKO', 470 + i * 70, -700, 10, '#5a3a22', { w: 900 }); }
        rect(g, 100, -1560, 760, 520, '#2b2b2b', '#6b4a2b', 16); text(g, 'MENU', 480, -1500, 44, '#fbfbf7', { w: 900 }); [['Kapeng barako', '₱90'], ['Spanish latte', '₱140'], ['Ube cheese pandesal', '₱60'], ['Ensaymada', '₱75']].forEach(([a, b], i) => { text(g, a, 150, -1420 + i * 80, 30, '#f6e8c8', { w: 600, align: 'left' }); text(g, b, 810, -1420 + i * 80, 30, '#f2c94c', { w: 800, align: 'right' }); });
        hangPlant(g, 1000, -1350); hangPlant(g, -150, -1450);
        rect(g, 940, -1300, 300, 380, '#c9a27a', INK, 5, 8); for (let r = 0; r < 3; r++) { rect(g, 950, -1180 + r * 120, 280, 14, '#6b4a2b'); for (let k = 0; k < 4; k++) rect(g, 960 + k * 66, -1250 + r * 120, 50, 70, ['#e8d0a0', '#c97a4a', '#7a4a2a', '#e8b8c8'][k], INK, 2, 6); }
        rect(g, -3000, -40, 6000, 40, '#5a3a22'); floorTiles(g, 0, 1800, '#9a6a42', '#8a5a36', 160);
        // counter + espresso machine + pastry case
        rect(g, 200, -640, 1500, 50, '#6b4a2b', INK, 5, 8); rect(g, 220, -590, 1460, 550, '#8a5a32', INK, 5); for (let i = 0; i < 7; i++) line(g, 240 + i * 210, -580, 240 + i * 210, -50, 'rgba(0,0,0,.15)', 6);
        g.save(); g.translate(500, -640); rect(g, -170, -260, 340, 260, '#c9ced6', INK, 5, 14); rect(g, -150, -240, 300, 60, '#2b2b30', INK, 3, 8); for (const dx of [-80, 80]) { rect(g, dx - 16, -170, 32, 60, '#2b2b30', INK, 3); rect(g, dx - 24, -70, 48, 60, '#fbfbf7', INK, 3, 6); } circ(g, 0, -205, 18, '#e74c3c'); g.restore();
        g.save(); g.translate(1150, -640); rect(g, -230, -220, 460, 220, 'rgba(230,245,255,.55)', INK, 5, 14); for (let k = 0; k < 6; k++) ell(g, -170 + k * 68, -60, 28, 20, ['#d9a35a', '#e8b8c8', '#c9744a'][k % 3], INK, 2); for (let k = 0; k < 5; k++) ell(g, -140 + k * 70, -150, 26, 18, ['#f2c94c', '#d9a35a'][k % 2], INK, 2); g.restore();
        for (const px of [-1100, -400, 300, 1000]) pendant(g, px, -1650);
      });
    },
    props(g) { return [{ y: 40, d: () => { for (const tx of [-1150]) { ell(g, tx, -310, 170, 34, '#6b4a2b', INK, 4); line(g, tx, -280, tx, 0, INK, 14); ell(g, tx, 0, 90, 16, '#4a3a2a'); } } }]; },
    lights(g, cam) { withCam(g, cam, 1, () => { for (const px of [-1100, -400, 300, 1000]) glow(g, px, -1500, 520, '#ffd27a', .35); }); },
  },
  // Mama's room: wooden aparador, small altar with Sto. Niño + candles, banig on the bed (seat at x -450), sewing machine,
  // jalousie window with curtains, wall clock, calendar, family photo, rosary, electric fan, rice sack, slippers
  bedroomR: {
    tint: '#e8d0c0',
    bg(g, cam, o) {
      withCam(g, cam, .08, () => o.night ? sky(g, [[0, '#0a1124'], [1, '#22305a']], 60, 3) : sky(g, [[0, '#ffc48a'], [1, '#ffe8c8']]));
      withCam(g, cam, 1, () => {
        g.beginPath(); g.rect(-3000, -3000, 6000, 3000); g.rect(-1450, -1500, 480, 560); g.fillStyle = '#e8dcc4'; g.fill('evenodd'); for (let x = -3000; x < 3000; x += 180) rect(g, x, -3000, 90, 2960, 'rgba(255,255,255,.1)');
        jalousie(g, -1450, -1500, 480, 560, () => { g.fillStyle = o.night ? '#22305a' : '#ffd8a8'; g.fillRect(-1450, -1500, 480, 560); for (let i = 0; i < 3; i++) rect(g, -1430 + i * 160, -1160 - i * 40, 140, 220, o.night ? '#2a3050' : '#e8b080'); }); curtains(g, -1490, -1540, 560, 620, '#e8a0a0', '#fbfbf7');
        for (let x = -3000; x < 3000; x += 70) rect(g, x, -620, 66, 580, x % 140 ? '#b07a4a' : '#a06c40', 'rgba(0,0,0,.18)', 2); rect(g, -3000, -640, 6000, 26, '#7a4a2a', INK, 4);
        rect(g, -1000, -900, 900, 24, '#7a4a2a', INK, 4); for (const bx of [-960, -160]) poly(g, [[bx, -876], [bx + 40, -876], [bx, -830]], '#7a4a2a', INK, 3);
        photoFrame(g, -960, -1060, 120, 150, (px, py, pw, ph) => { g.fillStyle = '#cfe0f0'; g.fillRect(px, py, pw, ph); drawChar(g, { who: 'ricaGrad', x: px + pw / 2, y: py + ph * 1.15, s: ph * 1.1, ex: 'happy', shadow: false }); }, '#c9a033');
        g.save(); g.translate(-700, -900); rect(g, -90, -110, 180, 110, '#5a4a3a', INK, 4, 12); circ(g, -40, -55, 34, '#2b2b2b', INK, 3); for (let k = 0; k < 4; k++) line(g, 20, -85 + k * 18, 70, -85 + k * 18, '#c9b08a', 4); line(g, 60, -110, 90, -190, INK, 4); g.restore();
        santo(g, -420, -900);
        g.save(); g.translate(-170, -900); rect(g, -40, -130, 80, 130, '#e8d4a8', INK, 3, 6); rect(g, -40, -130, 80, 30, '#c0392b', INK, 3, 6); text(g, 'VICKS', 0, -50, 14, '#2a6a4a', { w: 900 }); g.restore();
        ell(g, 230, -820, 90, 120, '#dff0ff', '#c9a033', 10); ell(g, 230, -820, 90, 120, null, INK, 3);
        g.save(); g.translate(420, -880); circ(g, 0, 0, 8, INK); curve(g, [[0, 0], [-70, 60], [-60, 260]], '#8a5a32', 5); curve(g, [[0, 0], [70, 60], [60, 260]], '#8a5a32', 5); rect(g, -80, 240, 160, 150, '#c0603f', INK, 4, 16); g.restore();
        rect(g, -960, -560, 60, 90, '#fbfbf7', INK, 3, 6); circ(g, -940, -530, 6, INK); circ(g, -920, -530, 6, INK);
        famPhoto(g, -280, -1500, 300, 220); calendar(g, 120, -1520, 'HULYO', [15, 30], '₱'); clockW(g, 420, -1420, 70, 5, 40);
        g.save(); g.translate(-90, -1180); circ(g, 0, 0, 8, INK); for (let i = 0; i < 18; i++) { const a = Math.PI * .1 + i * Math.PI * .8 / 17; circ(g, Math.cos(a) * 70, 20 + Math.sin(a) * 160, 9, '#7a4a2a', INK, 1.5); } line(g, 0, 180, 0, 240, '#7a4a2a', 5); line(g, -20, 210, 20, 210, '#7a4a2a', 5); g.restore();
        // aparador
        rect(g, 620, -1650, 620, 1610, '#7a4a2a', INK, 6, 6); rect(g, 660, -1600, 260, 980, '#8a5a32', INK, 5); rect(g, 940, -1600, 260, 980, '#9fb7d0', INK, 5); g.save(); g.globalAlpha = .45; curve(g, [[980, -1550], [1040, -1400], [1010, -1200]], '#fff', 8); g.restore(); for (let i = 0; i < 3; i++) rect(g, 660, -580 + i * 170, 540, 150, '#8a5a32', INK, 4); for (let i = 0; i < 3; i++) circ(g, 930, -505 + i * 170, 12, '#e8c870', INK, 2);
        rect(g, 660, -1780, 200, 130, '#c9a27a', INK, 4, 4); rect(g, 880, -1760, 160, 110, '#e8d4a8', INK, 4, 4);
        sewing(g, 1450, 0);
        rect(g, -3000, -40, 6000, 40, '#6b4a2b'); floorTiles(g, 0, 1800, '#c4a888', '#b49878', 130);
        g.save(); g.translate(200, -10); rect(g, -100, -220, 200, 220, '#e8e2d4', INK, 4, 12); text(g, 'BIGAS', 0, -120, 34, '#c0392b', { w: 900 }); g.restore();
      });
    },
    props(g) { return [{ y: 59, d: () => banigBed(g, -1100, 0, -90) }, { y: 120, d: () => { for (const dx of [0, 70]) ell(g, -200 + dx, 110, 34, 14, '#2f6fd6', INK, 3); } }, { y: 30, d: () => standFan(g, 420, 30, .8) }]; },
    lights(g, cam, o) { withCam(g, cam, 1, () => { glow(g, -1200, -1200, 700, o.night ? '#8ab0ff' : '#ffd8a0', o.night ? .2 : .45); glow(g, -650, -1100, 300, '#ffd27a', .35); }); },
  },
  // hospital staff dorm: double-deck bed (lower bunk = seat at x -760), small locker, table with instant noodles + kettle + mug,
  // window with city night, scrubs on hooks, ID lanyard, electric fan, duffel bag
  dormR: {
    tint: '#b0b8d8',
    bg(g, cam, o) {
      withCam(g, cam, .08, () => sky(g, [[0, '#070c20'], [1, '#1f2c50']], 60, 6));
      withCam(g, cam, .3, () => cityRow(g, 17, -800, 1600, -700, 200, 700, ['#1e2238', '#262b46'], .4, false));
      withCam(g, cam, 1, () => {
        g.beginPath(); g.rect(-3000, -3000, 6000, 3000); g.rect(80, -1500, 560, 520); g.fillStyle = '#c8ccd8'; g.fill('evenodd');
        rect(g, 70, -1510, 580, 540, null, '#e8e8e0', 16); line(g, 360, -1500, 360, -980, '#e8e8e0', 10); curtains(g, 40, -1540, 640, 600, '#7f9fc0', '#fbfbf7');
        for (const [x, c] of [[820, '#5fb8b0'], [990, '#5fb8b0']]) scrubs(g, x, -1250, c); g.save(); g.translate(1150, -1240); circ(g, 0, 0, 8, INK); curve(g, [[0, 0], [-40, 140], [0, 260], [40, 140], [0, 0]], '#2f6fd6', 6); rect(g, -40, 250, 80, 110, '#fbfbf7', INK, 3, 6); circ(g, 0, 285, 20, '#e7aa80'); g.restore();
        notice(g, 420, -900, 220, 180, '#fff3a8', 'DORM RULES', 4, -.04); calendar(g, -200, -1500, 'HULYO', [], '');
        rect(g, -3000, -560, 6000, 520, '#a8b0c4'); rect(g, -3000, -580, 6000, 24, '#6f7680', INK, 3);
        polaroid(g, -1150, -820, -.08, '#ffe0e8', 'mamaL', 'happy'); polaroid(g, -990, -840, .07, '#e0f0ff', 'miguel', 'smile'); polaroid(g, -830, -815, -.05, '#fff0c8', 'papaL', 'happy');
        notice(g, -560, -830, 200, 170, '#d8f0ff', 'DUTY 7-3', 4, .04); notice(g, -340, -850, 150, 140, '#ffd8e0', 'GOD IS GOOD', 2, -.06);
        g.save(); g.translate(-1240, -700); rect(g, -30, -200, 60, 200, '#fbfbf7', INK, 3, 8); g.restore(); rect(g, -700, -640, 260, 22, '#b5845a', INK, 3); rect(g, -680, -720, 60, 80, '#e86a8a', INK, 3, 8); rect(g, -600, -760, 90, 120, '#fbfbf7', INK, 3, 6); text(g, 'NCLEX', -555, -700, 14, '#2f6fd6', { w: 900 }); circ(g, -480, -680, 30, '#7fc8a8', INK, 3);
        rect(g, -3000, -40, 6000, 40, '#5a6070'); floorTiles(g, 0, 1800, '#9aa0b0', '#8a90a0', 130);
        g.save(); g.translate(1350, 0); rect(g, -130, -900, 260, 900, '#8a96a4', INK, 5, 4); for (let k = 0; k < 3; k++) line(g, -90, -820 + k * 18, 90, -820 + k * 18, 'rgba(0,0,0,.25)', 3); rect(g, 90, -500, 12, 60, '#c9ced6'); g.restore();
        g.save(); g.translate(600, 0); rect(g, -260, -480, 520, 30, '#b5845a', INK, 4, 6); for (const lx of [-230, 230]) line(g, lx, -450, lx, 0, INK, 10); rect(g, -200, -600, 110, 120, '#fbfbf7', INK, 3, 10); text(g, 'NOODLES', -145, -540, 16, '#c0392b', { w: 900 }); ell(g, 60, -500, 80, 20, '#9aa0a8', INK, 3); rect(g, 10, -620, 100, 120, '#c9ced6', INK, 3, 20); rect(g, 170, -570, 60, 70, '#e86a8a', INK, 3, 8); g.restore();
      });
    },
    props(g) { return [{ y: -10, d: () => { deckBed(g, -1300, -180); g.save(); g.translate(-100, 30); rect(g, -150, -150, 300, 150, '#c0392b', INK, 5, 30); g.restore(); } }, { y: 40, d: () => standFan(g, 1000, 40, .75) }]; },
    lights(g, cam) { withCam(g, cam, 1, () => { glow(g, 600, -600, 500, '#ffe0a0', .25); glow(g, 360, -1250, 500, '#8ab0ff', .2); }); },
  },
});
function polaroidish(g) { polaroid(g, -1330, -1150, -.1, '#ffe0e8', 'rica', 'happy'); polaroid(g, -1180, -1160, .08, '#e0f0ff', 'miguel', 'smile'); }

// ===== Hindi Kita Tatay: a provincial town street in daylight (school run, bus stop, the jeepney terminal) =====
// o.terminal: shed roof with a TERMINAL sign; o.school: school gate on the right.
SETS.kalsada = {
  bg(g, cam, o) {
    withCam(g, cam, .03, () => { sky(g, [[0, '#86c2ee'], [.75, '#e8f2f6'], [1, '#f6efd8']]); clouds(g, 21, -1900); });
    withCam(g, cam, .3, () => { for (let i = 0; i < 8; i++) { const x = -2400 + i * 640; rect(g, x, -1250, 540, 800, ['#e6d6b6', '#cfdcc6', '#ead0bc', '#d6d0e6'][i % 4], INK, 4); poly(g, [[x - 30, -1250], [x + 570, -1250], [x + 500, -1400], [x + 40, -1400]], ['#b0563a', '#5a7a9a', '#8a6a4a'][i % 3], INK, 4); for (let j = 0; j < 2; j++) rect(g, x + 80 + j * 230, -1130, 150, 150, '#9cc4e0', INK, 3); } });
    withCam(g, cam, 1, () => {
      // shopfronts
      const shops = [['SARI-SARI', '#e74c3c', -2300], ['VULCANIZING', '#2f6fd6', -1250], ['CARINDERIA', '#e08a2a', -200], ['BOTIKA', '#27ae60', 850], ['LOAD · GCASH', '#8e44ad', 1900]];
      for (const [t, c, x] of shops) { rect(g, x, -980, 1000, 980, '#efe6d2', INK, 6); rect(g, x + 60, -700, 880, 560, '#4a3a2a', INK, 5); for (let i = 0; i < 6; i++) rect(g, x + 80 + i * 145, -680, 120, 180, ['#f2c94c', '#e86a8a', '#7fc8a8', '#7fa8ff'][i % 4], INK, 3); rect(g, x + 80, -480, 840, 30, '#8a6a4a', INK, 3);
        for (let i = 0; i < 10; i++) rect(g, x + i * 100, -820, 100, 120, i % 2 ? c : '#fbfbf7', INK, 3); rect(g, x + 120, -960, 760, 110, c, INK, 5); text(g, t, x + 500, -893, 64, '#fff', { w: 900 }); }
      pole(g, -1450, -20, 1700); pole(g, 1350, -20, 1700); wires(g, [[-2800, -1600], [-1570, -1620], [-1330, -1620], [1230, -1620], [1470, -1620], [2800, -1600]], 90);
      // sidewalk + road
      rect(g, -3000, -20, 6000, 130, '#c9c2b4'); line(g, -3000, 110, 3000, 110, INK, 5); for (let x = -3000; x < 3000; x += 200) line(g, x, -20, x, 110, 'rgba(0,0,0,.18)', 3);
      rect(g, -3000, 110, 6000, 1600, '#5a5d66'); for (let x = -3000; x < 3000; x += 360) rect(g, x, 700, 200, 22, '#f2e6c0');
      const r = rng(9); for (let i = 0; i < 26; i++) ell(g, -2600 + r() * 5200, 200 + r() * 1100, 30 + r() * 80, 6 + r() * 8, 'rgba(0,0,0,.08)');
      if (o.school) { rect(g, 700, -1100, 1700, 1100, '#e8e0cc', INK, 6); rect(g, 1100, -760, 760, 760, '#3a5a3a', INK, 5); for (let i = 0; i < 12; i++) line(g, 1120 + i * 62, -740, 1120 + i * 62, 0, '#c9c9c9', 8); rect(g, 900, -1100, 1300, 170, '#1e5a2e', INK, 5); text(g, 'MABABANG PAARALAN', 1550, -1015, 64, '#f2e6c0', { w: 900 }); }
      if (o.terminal) { rect(g, -2600, -1450, 5200, 90, '#c0392b', INK, 6); for (let x = -2400; x <= 2400; x += 800) line(g, x, -1360, x, 110, '#7a7a82', 22); rect(g, -500, -1600, 1000, 160, '#1e2a5a', INK, 6); text(g, 'JEEPNEY TERMINAL', 0, -1505, 70, '#f2c94c', { w: 900 }); }
    });
  },
  lights(g, cam) { withCam(g, cam, .03, () => glow(g, 800, -1900, 700, '#fff2c0', .5)); },
};

// ===================== SIMBANG GABI =====================
// parol (star lantern) hung on a wire, world space
export function parolW(g, x, y, r, c1 = '#f2c94c', c2 = '#e8574a') {
  line(g, x, y - r * 1.6, x, y - r * .9, INK, 3);
  for (let k = 0; k < 5; k++) { const a = -Math.PI / 2 + k * 2 * Math.PI / 5; poly(g, [[x, y], [x + Math.cos(a - .32) * r * .4, y + Math.sin(a - .32) * r * .4], [x + Math.cos(a) * r, y + Math.sin(a) * r], [x + Math.cos(a + .32) * r * .4, y + Math.sin(a + .32) * r * .4]], k % 2 ? c2 : c1, INK, 4); }
  circ(g, x, y, r * .2, '#fff2b0', INK, 3); line(g, x - r * .35, y + r * .75, x - r * .45, y + r * 1.7, c1, 6); line(g, x + r * .35, y + r * .75, x + r * .45, y + r * 1.7, c2, 6);
}
// Church exterior before dawn: lit facade with string lights, parols, a puto bumbong cart (o.stall), people (o.crowd)
SETS.simbaExt = {
  tint: '#a8b0e0',
  bg(g, cam, o) {
    withCam(g, cam, .03, () => { sky(g, o.dawn ? [[0, '#141c44'], [.7, '#3a4a8a'], [1, '#c8a0a8']] : [[0, '#070c22'], [1, '#1e2a58']], 120, 4); moon(g, -700, -1900, 50); });
    withCam(g, cam, .5, () => {
      rect(g, -900, -2200, 1800, 2200, '#e9dcbc', INK, 8); for (const x of [-1300, 900]) { rect(g, x, -2900, 400, 2900, '#e2d2ae', INK, 8); poly(g, [[x - 20, -2900], [x + 420, -2900], [x + 200, -3250]], '#d6c49c', INK, 8); line(g, x + 200, -3250, x + 200, -3420, INK, 10); line(g, x + 140, -3360, x + 260, -3360, INK, 10); }
      poly(g, [[-950, -2200], [950, -2200], [0, -2850]], '#e2d2ae', INK, 8); line(g, 0, -2850, 0, -3050, INK, 10); line(g, -70, -2970, 70, -2970, INK, 10); circ(g, 0, -2380, 170, '#fff3d0', INK, 6);
      g.beginPath(); g.moveTo(-300, 0); g.lineTo(-300, -900); g.arc(0, -900, 300, Math.PI, 0); g.lineTo(300, 0); g.closePath(); g.fillStyle = '#ffcf7a'; g.fill(); g.strokeStyle = INK; g.lineWidth = 8; g.stroke();
      for (const x of [-650, 650, -1100, 1100]) { g.beginPath(); g.moveTo(x - 80, -1300); g.lineTo(x - 80, -1700); g.arc(x, -1700, 80, Math.PI, 0); g.lineTo(x + 80, -1300); g.closePath(); g.fillStyle = '#ffd98a'; g.fill(); g.stroke(); }
      for (const x of [-2600, 1700]) { rect(g, x, -900, 900, 900, x < 0 ? '#c9b48a' : '#b8c4a8', INK, 6); poly(g, [[x - 60, -900], [x + 960, -900], [x + 450, -1250]], '#7a4e2a', INK, 6); win(g, x + 300, -700, 300, 260, '#ffd98a', true); }
    });
    withCam(g, cam, 1, () => {
      rect(g, -4000, 0, 8000, 1800, '#4a4a58'); for (let i = 0; i < 30; i++) line(g, -4000 + i * 300, 0, -4000 + i * 300 - 200, 1800, 'rgba(255,255,255,.04)', 6);
      poly(g, [[-420, 0], [420, 0], [900, 1800], [-900, 1800]], '#8a8478'); for (let y = 80; y < 1800; y += 140) line(g, -420 - y * .27, y, 420 + y * .27, y, 'rgba(0,0,0,.12)', 4);
      // string lights + parols across the churchyard
      const pts = []; for (let x = -2400; x <= 2400; x += 80) pts.push([x, -1250 + Math.cos(x / 800) * 60]); curve(g, pts, '#2a2a2a', 3);
      if (o.parols !== false) [[-1900, '#f2c94c', '#e8574a'], [-900, '#e8574a', '#f2c94c'], [900, '#5fb0e8', '#f2c94c'], [1900, '#3f9f5a', '#e8574a']].forEach(([x, a, b]) => parolW(g, x, -1100, 120, a, b));
      if (o.stall != null) { const x = o.stall; rect(g, x - 260, -620, 520, 70, '#e8574a', INK, 5, 8); for (let i = 0; i < 6; i++) rect(g, x - 260 + i * 87, -620, 87, 70, i % 2 ? '#fbfbf7' : '#e8574a', INK, 3); line(g, x - 230, -550, x - 230, -250, INK, 8); line(g, x + 230, -550, x + 230, -250, INK, 8);
        rect(g, x - 280, -280, 560, 280, '#8a5a32', INK, 6, 8); text(g, 'PUTO BUMBONG · BIBINGKA', x, -470, 34, '#fbfbf7', { w: 900, stroke: INK, slw: 6 });
        for (let i = 0; i < 3; i++) { rect(g, x - 180 + i * 120, -420, 70, 140, '#c9a46a', INK, 4, 6); for (let k = 0; k < 3; k++) { g.save(); g.globalAlpha = .4; circ(g, x - 145 + i * 120 + k * 8, -460 - k * 40, 22, '#f0f0f0'); g.restore(); } }
        ell(g, x + 160, -300, 80, 20, '#3f8a4a', INK, 3); for (let i = 0; i < 3; i++) rect(g, x + 110 + i * 32, -336, 26, 34, '#6a3a8a', INK, 3, 8); }
    });
  },
  lights(g, cam, o) {
    withCam(g, cam, .5, () => { const pts = []; for (let x = -1300; x <= 1300; x += 70) pts.push([x, -2190 - Math.sin((x + 1300) / 2600 * Math.PI) * 40]); for (const [x, y] of [[-1300, -2900], [-900, -2900], [900, -2900], [1300, -2900]]) for (let yy = y; yy < 0; yy += 90) pts.push([x, yy]);
      for (const [x, y] of pts) { glow(g, x, y, 34, '#ffd27a', .7); circ(g, x, y, 7, '#fff2b0'); } glow(g, 0, -600, 700, '#ffb84a', .45); });
    withCam(g, cam, 1, () => { for (let x = -2400; x <= 2400; x += 160) glow(g, x, -1240 + Math.cos(x / 800) * 60, 40, '#ffe0a0', .6); if (o.parols !== false) for (const x of [-1900, -900, 900, 1900]) glow(g, x, -1100, 260, '#ffd27a', .5); if (o.stall != null) glow(g, o.stall, -400, 420, '#ffcf8a', .45); });
  },
};

// ======================= SEATMATE: bus, stopover, terminal =======================
function pine(g, x, base, h = 520, col = '#2f5a3a') { rect(g, x - 12, base - h * .2, 24, h * .2, '#4a3424', INK, 3); for (let k = 0; k < 4; k++) { const y = base - h * .18 - k * h * .2, w = h * (.32 - k * .06); poly(g, [[x - w, y], [x, y - h * .34], [x + w, y]], col, INK, 4); } }
function busSide(g, x, y, s = 1, o = {}) { g.save(); g.translate(x, y); g.scale(s, s);
  rect(g, -900, -620, 1800, 520, '#f3f1ea', INK, 7, 46); rect(g, -900, -250, 1800, 46, '#2f6fd6'); rect(g, -900, -196, 1800, 18, '#f2c94c');
  for (let i = 0; i < 9; i++) { const wx = -820 + i * 175; rect(g, wx, -560, 150, 190, o.lit ? '#ffe3a0' : '#9fc3e0', INK, 4, 10); if (o.lit && i % 2 === 0) { circ(g, wx + 75, -440, 34, 'rgba(40,30,30,.55)'); ell(g, wx + 75, -380, 50, 22, 'rgba(40,30,30,.55)'); } }
  rect(g, 690, -560, 170, 420, '#9fc3e0', INK, 4, 18); rect(g, 600, -560, 70, 420, '#d8d2c4', INK, 4, 6);
  rect(g, -300, -690, 600, 70, '#151518', INK, 4, 10); text(g, o.sign || 'CDO  ➜  BUKIDNON', 0, -655, 40, '#ffb347', { w: 900 });
  text(g, 'MINDANAO EXPRESS', -300, -130, 38, '#2f6fd6', { w: 900 });
  for (const wx of [-600, 520]) { circ(g, wx, -100, 110, '#1b1b1e', INK, 7); circ(g, wx, -100, 50, '#8a8e98', INK, 5); }
  rect(g, 860, -230, 60, 60, '#fff6c8', INK, 4, 8); rect(g, -930, -230, 40, 50, '#c0392b', INK, 4, 6); g.restore(); }
function busFront(g, x, y, s = 1, sign = 'BUKIDNON', col = '#f3f1ea') { g.save(); g.translate(x, y); g.scale(s, s);
  rect(g, -280, -760, 560, 700, col, INK, 7, 50); rect(g, -240, -720, 480, 300, '#9fc3e0', INK, 5, 24); line(g, 0, -720, 0, -420, INK, 5);
  rect(g, -220, -820, 440, 70, '#151518', INK, 4, 10); text(g, sign, 0, -785, 40, '#ffb347', { w: 900 }); rect(g, -280, -330, 560, 40, '#2f6fd6');
  for (const dx of [-190, 190]) { rect(g, dx - 50, -250, 100, 50, '#fff6c8', INK, 4, 12); } rect(g, -120, -150, 240, 50, '#2b2b30', INK, 4, 6); text(g, 'KXL 4021', 0, -125, 28, '#f3f1ea', { w: 900 });
  for (const dx of [-200, 200]) rect(g, dx - 50, -70, 100, 80, '#1b1b1e', INK, 5, 12); g.restore(); }
function seatBack(g, x, col = '#2f4f7a') { rect(g, x - 215, -640, 430, 710, col, INK, 7, 60); for (let i = 1; i < 5; i++) line(g, x - 190, -600 + i * 120, x + 190, -600 + i * 120, 'rgba(255,255,255,.12)', 10);
  rect(g, x - 150, -660, 300, 120, '#f6f3ea', INK, 5, 20); for (let i = 0; i < 8; i++) circ(g, x - 140 + i * 40, -540, 13, '#f6f3ea', INK, 3); rect(g, x - 230, -10, 460, 90, '#26405f', INK, 6, 24); }
function bagOn(g, x, y, w, col) { rect(g, x, y - 90, w, 90, col, INK, 5, 16); rect(g, x + w * .35, y - 112, w * .3, 26, null, INK, 5, 10); }

Object.assign(SETS, {
  // ===== Inside the provincial bus: big window, curtains, overhead rack, two seats (o.night | o.dawn, o.seats, o.scroll) =====
  busIn: {
    tint: '#8f98d0',
    bg(g, cam, o) {
      const dawn = !!o.dawn, sc = o.scroll || 0;
      withCam(g, cam, .08, () => { sky(g, dawn ? [[0, '#2a3a6a'], [.55, '#f08a5a'], [1, '#ffd48a']] : [[0, '#060a1c'], [.7, '#16244a'], [1, '#2c3f6a']], dawn ? 0 : 220, 5); if (!dawn) moon(g, 380, -1150, 80); else circ(g, -300, -780, 120, '#fff0b0'); });
      withCam(g, cam, .22, () => { g.save(); g.translate(-sc * .4, 0); mountains(g, -560, dawn ? ['#7a6a8a', '#5a5a7a'] : ['#1e2e4c', '#17253f'], 4); g.restore(); });
      withCam(g, cam, .5, () => { g.save(); g.translate(-sc, 0); for (let x = -3200; x < 3200; x += 260) pine(g, x + (x % 3) * 40, -640, 380 + ((x / 260) % 3) * 70, dawn ? '#3f6a4a' : '#16302a');
        if (!dawn) { const r = rng(9); for (let i = 0; i < 14; i++) glow(g, -3000 + r() * 6000, -680 - r() * 120, 30, '#ffd27a', .7); } else { rect(g, -3200, -640, 6400, 300, '#9fb85a'); for (let x = -3200; x < 3200; x += 120) line(g, x, -640, x - 60, -340, 'rgba(60,90,40,.35)', 5); }
        g.restore(); });
      withCam(g, cam, 1, () => {
        // bus wall with three window holes
        g.beginPath(); g.rect(-3000, -3000, 6000, 6000); for (const [x0, x1] of [[-1560, -720], [-560, 560], [720, 1560]]) { g.roundRect(x0, -1300, x1 - x0, 620, 40); }
        g.fillStyle = '#d8d2c4'; g.fill('evenodd');
        for (const [x0, x1] of [[-1560, -720], [-560, 560], [720, 1560]]) { g.beginPath(); g.roundRect(x0, -1300, x1 - x0, 620, 40); g.strokeStyle = INK; g.lineWidth = 8; g.stroke(); rect(g, x0 - 20, -700, x1 - x0 + 40, 40, '#a9a294', INK, 5, 8);
          // tied-back curtains
          for (const [cx, d] of [[x0 + 10, 1], [x1 - 10, -1]]) { poly(g, [[cx, -1320], [cx + d * 150, -1320], [cx + d * 60, -1010], [cx + d * 90, -720], [cx, -720]], '#7a3a4a', INK, 5); line(g, cx + d * 20, -1010, cx + d * 80, -1010, '#f2c94c', 8); } }
        rect(g, -3000, -1330, 6000, 40, '#c9c2b2', INK, 5);
        // overhead rack with bags
        rect(g, -3000, -1660, 6000, 120, '#8a8e98', INK, 6); for (let x = -3000; x < 3000; x += 90) line(g, x, -1540, x, -1500, INK, 4); rect(g, -3000, -1510, 6000, 20, '#6a6e78', INK, 4);
        bagOn(g, -1300, -1660, 300, '#5a6b8c'); bagOn(g, -800, -1660, 220, '#c0392b'); bagOn(g, 260, -1660, 360, '#3d4250'); bagOn(g, 800, -1660, 260, '#e8b13c'); rect(g, -420, -1760, 220, 100, '#c9a27a', INK, 5, 6); text(g, 'FRAGILE', -310, -1710, 26, '#8a3a2a', { w: 900 });
        // reading lights + aircon vents
        for (const x of [-300, 300]) { rect(g, x - 60, -1500, 120, 50, '#e8e4dc', INK, 4, 10); circ(g, x - 22, -1475, 12, o.lamp === false ? '#8a8a8a' : '#fff6c8', INK, 3); circ(g, x + 22, -1475, 12, '#bfc4cc', INK, 3); }
        // floor
        rect(g, -3000, 60, 6000, 1600, '#3a3a44'); for (let x = -3000; x < 3000; x += 220) line(g, x, 60, x - 300, 1600, 'rgba(255,255,255,.05)', 6);
        for (const x of (o.seats || [-230, 230])) seatBack(g, x, o.seatCol || '#2f4f7a');
        // seat number sticker
        text(g, o.seatNo || '14A · 14B', 0, -1360, 34, '#3a3a44', { w: 900 });
      });
    },
    fg(g, cam, o) { if (o.arm) { rect(g, -50, -120, 100, 50, '#26405f', INK, 6, 16); rect(g, -30, -70, 60, 130, '#26405f', INK, 6, 10); } },
    lights(g, cam, o) { withCam(g, cam, 1, () => { if (o.dawn) { glow(g, 0, -1200, 1300, '#ffb070', .45); cone(g, 0, -1200, 600, 1600, 1600, '#ffd8a0', .18); } else { if (o.lamp !== false) { cone(g, -322, -1460, 20, 420, 1000, '#fff0c0', .22); glow(g, -322, -1470, 120, '#fff6c8', .7); } glow(g, 380, -1150, 520, '#bcd0ff', .25); } }); },
  },

  // ===== Bus on a mountain highway (o.night | o.dawn, o.busX) =====
  busExt: {
    tint: '#8798cf',
    bg(g, cam, o) {
      const dawn = !!o.dawn;
      withCam(g, cam, .03, () => { sky(g, dawn ? [[0, '#2a3a6a'], [.5, '#e9806a'], [1, '#ffd58a']] : [[0, '#050818'], [.65, '#16244a'], [1, '#34497a']], dawn ? 0 : 300, 13); if (dawn) { circ(g, 600, -700, 160, '#fff3b8'); } else moon(g, -500, -1600, 90); clouds(g, 4, -1900, dawn ? 'rgba(255,220,200,.8)' : 'rgba(120,140,190,.35)', 5); });
      withCam(g, cam, .18, () => mountains(g, -160, dawn ? ['#8a6a8a', '#6a5a80'] : ['#22385a', '#1b2d4c'], 6));
      withCam(g, cam, .45, () => { for (let x = -3000; x < 3000; x += 210) pine(g, x + (x % 2) * 50, -60, 420 + ((x / 210) % 4) * 60, dawn ? '#3f6a4a' : '#1a3a32'); if (dawn) { rect(g, -3000, -60, 6000, 80, '#9fb85a'); } });
      withCam(g, cam, 1, () => { rect(g, -4000, 0, 8000, 1600, '#2f323c'); rect(g, -4000, 0, 8000, 26, '#8a8e98'); for (let x = -4000; x < 4000; x += 420) rect(g, x, 520, 240, 24, '#f2d36b');
        for (let x = -4000; x < 4000; x += 300) { rect(g, x, 200, 16, 120, '#c9c2b2', INK, 3); } rect(g, -4000, 210, 8000, 26, '#d8d2c4', INK, 4);
        busSide(g, o.busX ?? 0, 470, o.busS ?? .95, { lit: !dawn, sign: o.sign });
        rect(g, 1300, -260, 380, 220, '#2e7d4f', INK, 5, 10); text(g, 'BUKIDNON', 1490, -190, 54, '#fff', { w: 900 }); text(g, 'MALAYBALAY 62 km', 1490, -120, 34, '#fff', { w: 700 }); rect(g, 1480, -40, 20, 360, '#8a8e98', INK, 3);
      });
    },
    lights(g, cam, o) { withCam(g, cam, 1, () => { const x = (o.busX ?? 0) + 890 * (o.busS ?? .95); if (!o.dawn) { cone(g, x, 270, 40, 900, 1400, '#fff0b0', .0); glow(g, x, 270, 260, '#fff0b0', .8); glow(g, o.busX ?? 0, 0, 900, '#ffd890', .25); } else glow(g, 600, -700, 1100, '#ffc88a', .5); }); },
  },

  // ===== Roadside stopover at 2 AM: lit karinderya, bench, fairy lights, the bus parked behind =====
  stopover: {
    tint: '#8f98d0',
    bg(g, cam, o) {
      withCam(g, cam, .03, () => { sky(g, [[0, '#050818'], [.7, '#16244a'], [1, '#2c3f6a']], 260, 21); moon(g, 700, -1750, 70); });
      withCam(g, cam, .2, () => mountains(g, -300, ['#1e2e4c', '#17253f'], 8));
      withCam(g, cam, .55, () => { for (let x = -3000; x < 3000; x += 240) pine(g, x, -200, 460 + ((x / 240) % 3) * 80, '#16302a'); busSide(g, -1700, -40, .8, { lit: true }); });
      withCam(g, cam, 1, () => {
        concreteGround(g, 0, 1600, '#5a5e68');
        // karinderya shed
        rect(g, -300, -1500, 2200, 1500, '#c9a27a', INK, 7); rect(g, -360, -1620, 2320, 140, '#c0392b', INK, 6, 10); text(g, 'STOPOVER · KAPE · LUGAW · BALOT', 800, -1550, 56, '#fff6c8', { w: 900 });
        rect(g, -200, -1380, 2000, 800, '#3a2a20', INK, 5); for (let i = 0; i < 6; i++) { rect(g, -150 + i * 320, -1330, 260, 60, '#e8e4dc', INK, 3, 6); }
        // shelves of snacks
        for (let r2 = 0; r2 < 3; r2++) for (let i = 0; i < 14; i++) rect(g, -170 + i * 140, -1240 + r2 * 150, 110, 110, ['#f2c94c', '#e86a8a', '#5fb0e8', '#5fae6e', '#e8772e'][(i + r2) % 5], INK, 3, 8);
        // counter with kaldero + thermos
        rect(g, -260, -560, 2120, 560, '#8a5a32', INK, 6); rect(g, -280, -600, 2160, 60, '#6b4226', INK, 5);
        for (const [x, c] of [[60, '#9aa0a8'], [400, '#9aa0a8'], [740, '#c9a27a']]) { ell(g, x, -610, 130, 30, '#6a6e78', INK, 4); rect(g, x - 130, -740, 260, 130, c, INK, 5, 14); rect(g, x - 50, -790, 100, 50, '#4a4e58', INK, 4, 10); }
        rect(g, 1100, -820, 130, 220, '#c0392b', INK, 5, 20); rect(g, 1120, -860, 90, 50, '#2b2b30', INK, 4, 8); text(g, 'KAPE', 1165, -700, 30, '#fff', { w: 900 });
        // fairy lights + bulbs
        fairy(g, -2400, 2000, -1760, 120, 30); bulb(g, 300, -1300, -1500); bulb(g, 1300, -1300, -1500);
        // bench + monobloc + dog
        rect(g, -1500, -40, 900, 40, '#7a4a26', INK, 6, 8); for (const x of [-1440, -660]) line(g, x, 0, x, 180, INK, 14); rect(g, -1500, -260, 900, 30, '#7a4a26', INK, 5, 8);
        monobloc(g, -2200, 240, 1.4); monobloc(g, -2400, 260, 1.4, '#e86a5a');
        ell(g, 1500, 300, 140, 60, '#c99a6a', INK, 5); circ(g, 1640, 250, 50, '#c99a6a', INK, 5); poly(g, [[1620, 210], [1660, 170], [1680, 220]], '#a07850', INK, 4);
        rect(g, -2800, -900, 500, 900, '#e8e4dc', INK, 6); rect(g, -2780, -880, 460, 120, '#2f6fd6', INK, 4); text(g, 'CR · ₱5', -2550, -820, 48, '#fff', { w: 900 });
      });
    },
    lights(g, cam) { withCam(g, cam, 1, () => { glow(g, 800, -900, 1300, '#ffcf7a', .5); glow(g, 300, -1300, 200, '#fff0c0', .8); glow(g, 1300, -1300, 200, '#fff0c0', .8); }); },
  },

  // ===== Provincial bus terminal (o.day for morning; else rainy night) =====
  terminal: {
    tint: '#8f98d0',
    bg(g, cam, o) {
      const day = !!o.day;
      withCam(g, cam, .05, () => { sky(g, day ? [[0, '#8ec5f0'], [1, '#fdf0d0']] : [[0, '#060a1c'], [1, '#22355e']], day ? 0 : 120, 31); if (day) clouds(g, 6, -2100); });
      withCam(g, cam, .3, () => { if (day) mountains(g, -500, ['#5f8a6a', '#4a7556'], 12); else cityRow(g, 41, -2600, 2600, -400, 500, 900, ['#1e2c52', '#26365f'], .4, false); });
      withCam(g, cam, 1, () => {
        // roof + trusses
        rect(g, -3200, -2300, 6400, 160, '#5a5e68', INK, 6); for (let x = -3200; x < 3200; x += 400) { line(g, x, -2140, x + 200, -1980, '#6a6e78', 14); line(g, x + 400, -2140, x + 200, -1980, '#6a6e78', 14); } rect(g, -3200, -1990, 6400, 30, '#6a6e78', INK, 4);
        for (let x = -2800; x < 2800; x += 700) { rect(g, x - 130, -1950, 260, 24, '#f6f6f0', INK, 3, 8); }
        for (const x of [-2400, -800, 800, 2400]) rect(g, x - 40, -1990, 80, 2000, '#e0b04a', INK, 6);
        // bus bays
        busFront(g, -1600, -20, 1.3, 'CDO'); busFront(g, 1600, -20, 1.3, o.day ? 'MALAYBALAY' : 'BUKIDNON', '#f2e6c8');
        rect(g, -500, -1500, 1000, 150, '#1d3b6a', INK, 6, 12); text(g, o.sign ? o.sign : o.day ? 'MALAYBALAY TERMINAL' : 'BAY 4 · BUKIDNON', 0, -1425, 62, '#f2c94c', { w: 900 }); line(g, -300, -1500, -300, -1990, INK, 6); line(g, 300, -1500, 300, -1990, INK, 6);
        rect(g, -440, -1280, 880, 380, '#2b2b30', INK, 5, 10); text(g, 'ALIS', -300, -1240, 30, '#9fd0ff', { w: 900 }); text(g, 'PATUNGO', 60, -1240, 30, '#9fd0ff', { w: 900 });
        [['10:30 PM', 'BUKIDNON'], ['11:15 PM', 'VALENCIA'], ['12:00 AM', 'DAVAO']].forEach(([t, d], i) => { text(g, t, -300, -1170 + i * 80, 36, '#ffd27a', { w: 800 }); text(g, d, 60, -1170 + i * 80, 36, '#ffd27a', { w: 800 }); });
        concreteGround(g, 0, 1600, '#7a7e88'); for (let x = -3000; x < 3000; x += 500) rect(g, x, 220, 260, 20, '#f2d36b');
        // benches + vendor
        for (const x of [-500, 300]) { rect(g, x, -60, 400, 36, '#2f6fd6', INK, 5, 8); for (const dx of [30, 370]) line(g, x + dx, -24, x + dx, 140, INK, 12); }
        rect(g, 2300, -500, 400, 500, '#c9a27a', INK, 5); ell(g, 2500, -520, 230, 50, '#d8b88a', INK, 5); for (let i = 0; i < 5; i++) ell(g, 2400 + i * 50, -540, 30, 16, ['#5fae6e', '#7a3a8a', '#f2d36b'][i % 3], INK, 3); text(g, 'PUTO · SUMAN', 2500, -300, 34, '#6b3a1e', { w: 900 });
        if (!day) { const r = rng(7); for (let i = 0; i < 16; i++) ell(g, -2600 + r() * 5200, 300 + r() * 1000, 60 + r() * 120, 10 + r() * 10, 'rgba(160,190,240,.22)'); }
        people(g, 11, 6, -2900, -2100, 0, 520);
      });
    },
    lights(g, cam, o) { withCam(g, cam, 1, () => { for (let x = -2800; x < 2800; x += 700) { glow(g, x, -1940, 260, '#e8f4ff', o.day ? .25 : .7); cone(g, x, -1930, 120, 600, 1900, '#e8f4ff', o.day ? .05 : .14); } if (!o.day) for (const x of [-1600, 1600]) glow(g, x, -330, 260, '#fff6c8', .7); }); },
  },
});

// =====================================================================================================
// BARANGAY PAG-ASA: one continuous street, reused by every episode. World x:
//   waiting shed -2700 · Lira's house -1500 · Aling Baby's store 0 · lamp post 820 · old house (burns in Ep 6) 1650 · barangay hall 2750
// o.time: day | gold | dusk | night | storm | dawn     o.flood: water     o.fire: 0..1     o.sec: animation clock
// =====================================================================================================
const TIME = {
  day:   { sky: [[0, '#4f9ad8'], [.7, '#bfe4f6'], [1, '#f6efd2']], hill: ['#8fb39a', '#6f9a78'], tint: null, cloud: 'rgba(255,255,255,.9)', far: 0 },
  gold:  { sky: [[0, '#5f8ec0'], [.55, '#f6c27a'], [1, '#ffe6a8']], hill: ['#b08a6a', '#8a7a56'], tint: '#ffe8c4', cloud: 'rgba(255,226,180,.9)', far: .15 },
  dusk:  { sky: [[0, '#2c2f63'], [.55, '#c2607a'], [1, '#ffb46a']], hill: ['#6a4a6a', '#4c3a58'], tint: '#c49ab4', cloud: 'rgba(240,150,140,.7)', far: .6, lit: true },
  night: { sky: [[0, '#050a20'], [.6, '#13224a'], [1, '#2c4270']], hill: ['#1c2c4a', '#14203a'], tint: '#7484c4', cloud: 'rgba(70,90,140,.4)', far: .55, lit: true, stars: true },
  storm: { sky: [[0, '#10161f'], [.6, '#27333f'], [1, '#4a5a62']], hill: ['#25323a', '#1c272e'], tint: '#73889a', cloud: 'rgba(40,50,60,.9)', far: .25, lit: true },
  dawn:  { sky: [[0, '#6a86c0'], [.5, '#f0b0a0'], [1, '#ffe8b8']], hill: ['#8a86a0', '#74809a'], tint: '#ffe2d0', cloud: 'rgba(255,214,200,.9)', far: .2 },
};
function planks(g, x, y, w, h, col, n = 8, vert = false) { rect(g, x, y, w, h, col, INK, 6); for (let i = 1; i < n; i++) { if (vert) line(g, x + i * w / n, y, x + i * w / n, y + h, 'rgba(0,0,0,.2)', 4); else line(g, x, y + i * h / n, x + w, y + i * h / n, 'rgba(0,0,0,.2)', 4); }
  const r = rng(Math.floor(Math.abs(x) + w)); for (let i = 0; i < 26; i++) { const a = x + 10 + r() * (w - 60), b = y + 12 + r() * (h - 24); line(g, a, b, a + 14 + r() * 34, b, 'rgba(0,0,0,.10)', 3); } }
function yeroRoof(g, x, y, w, rise, col) { poly(g, [[x - 70, y], [x + w + 70, y], [x + w - 40, y - rise], [x + 40, y - rise]], col, INK, 6); for (let i = 1; i < 18; i++) { const t = i / 18; line(g, x - 70 + t * (w + 140), y, x + 40 + t * (w - 80), y - rise, 'rgba(0,0,0,.18)', 4); }
  const r = rng(Math.floor(Math.abs(x)) + 5); for (let i = 0; i < 5; i++) ell(g, x + r() * w, y - rise * (.25 + r() * .5), 50 + r() * 40, 12, 'rgba(140,60,20,.35)'); circ(g, x + w * .7, y - rise * .55, 34, '#2a2a2e', INK, 4); circ(g, x + w * .7, y - rise * .55, 16, '#55555c'); }
// The burning roof caves in. t = seconds since it snapped (t < 0: it sags and creaks). The two halves hinge on the side walls, break in the
// middle, drop inside behind the front wall, bounce once, and throw sheets, dust and embers out. t = 99 is the ruin that stays afterwards.
export const BAGSAK = .43;   // seconds from the snap to the impact
const YB = [[0, 0], [60, 34], [150, 12], [215, 150], [300, 118], [372, 226], [470, 188], [570, 236], [660, 128], [735, 150], [820, 24], [880, 0]];
function guho(g, x, w, h, col, roof, t, sec) {
  const sag = Math.max(0, Math.min(1, (t + 1) / 1)), sg = sag * sag, q = Math.max(0, t), tb = Math.max(0, t - BAGSAK), hit = t >= BAGSAK;
  const full = .98, ang = t < 0 ? .085 * sg : hit ? full - .16 * Math.exp(-tb * 5) * Math.abs(Math.sin(tb * 11)) : .085 + (full - .085) * (q / BAGSAK) ** 2, drop = t < 0 ? 0 : Math.min(1, (q / BAGSAK) ** 2) * 95, jit = t < 0 ? Math.sin(sec * 47) * 3 * sg : 0;
  const open = Math.max(0, Math.min(1, q / .3)), top = YB.map(([a, b]) => [x + a * w / 880, -h + b * open]);
  if (t > 0) { rect(g, x + 6, -h + 4, w - 12, 270, lingrad(g, 0, -h, 0, -h + 270, [[0, '#4a1c12'], [1, '#c4501c']])); for (let i = 0; i < 5; i++) line(g, x + 90 + i * 175, -h + 10, x + 90 + i * 175, -h + 260, '#2a100c', 16); }
  for (const d of [-1, 1]) { g.save(); g.translate(d < 0 ? x + 10 : x + w - 10, -h + drop + jit); g.rotate(-d * ang + (t < 0 ? jit * .0012 : 0)); g.scale(-d, 1); const L = w / 2 - 10, sn = [[L, 0], [L - 26, -46], [L + 14, -88], [L - 22, -140], [L, -190]];
    line(g, 0, 8, L - 14, 8, '#2a1610', 24); poly(g, [[-80, 0], ...sn, [30, -190]], roof, INK, 6); for (let i = 1; i < 9; i++) line(g, -80 + i * (L + 80) / 9, 0, 30 + i * (L - 30) / 9, -190, 'rgba(0,0,0,.2)', 4);
    for (let i = 0; i < 4; i++) ell(g, L * (.3 + i * .2), -60 - (i % 2) * 60, 46, 20, 'rgba(20,10,10,.5)'); curve(g, sn, '#ff9a3a', t < 0 ? 5 * sg : 6); g.restore(); }
  g.save(); g.beginPath(); g.moveTo(x - 6, 0); for (const [a, b] of top) g.lineTo(a, b); g.lineTo(x + w + 6, 0); g.closePath(); g.clip(); planks(g, x, -h, w, h - 90, col, 9); if (t > 0) { g.globalAlpha = open; rect(g, x, -h, w, 460, lingrad(g, 0, -h, 0, -h + 460, [[0, 'rgba(18,10,12,.92)'], [.55, 'rgba(28,16,16,.6)'], [1, 'rgba(28,16,16,0)']])); g.globalAlpha = 1; } g.restore();
  if (t > 0) { for (let i = 1; i < top.length; i++) line(g, top[i - 1][0], top[i - 1][1], top[i][0], top[i][1], INK, 11); g.save(); g.globalAlpha = .55 + .35 * Math.sin(sec * 5); for (let i = 1; i < top.length; i++) line(g, top[i - 1][0], top[i - 1][1] + 9, top[i][0], top[i][1] + 9, '#ff8a2a', 4); g.restore(); }
}
export function talsik(g, x, w, h, t, roof = '#7a4a3a') {   // sheets and planks thrown out by the impact; they land, bounce once and stay
  const k = t - BAGSAK; if (k <= 0) return; const r = rng(77);
  for (let i = 0; i < 15; i++) { const x0 = x + w * (.1 + r() * .8), y0 = -h + 40 + r() * 160, vx = ((i % 2 ? 1 : -1) * (.12 + r() * .45)) * 1150, vy = -(240 + r() * 560), gy = 40 + r() * 330, G = 3000, T = (-vy + Math.sqrt(vy * vy + 2 * G * (gy - y0))) / G, u = Math.min(k, T), over = Math.max(0, k - T), b = Math.min(1, over / .32);
    const px = x0 + vx * u + vx * .16 * b, py = y0 + vy * u + G * u * u / 2 - Math.sin(Math.PI * b) * 46, sheet = i % 3 === 0, sp = (r() - .5) * 13, rest = (r() - .5) * .3, a0 = sp * u, rot = over > 0 ? a0 + (Math.round((a0 - rest) / Math.PI) * Math.PI + rest - a0) * b : a0, L = sheet ? 170 + r() * 90 : 90 + r() * 90;
    g.save(); g.translate(px, py); g.rotate(rot); if (sheet) { rect(g, -L / 2, -26, L, 52, roof, INK, 5); for (let j = 1; j < 7; j++) line(g, -L / 2 + j * L / 7, -26, -L / 2 + j * L / 7, 26, 'rgba(0,0,0,.25)', 4); } else { rect(g, -L / 2, -10, L, 20, '#3a2016', INK, 4); line(g, L / 2 - 30, 0, L / 2 - 4, 0, '#ff8a2a', 7); } g.restore(); }
}
export function alikabok(g, x, w, h, t, front = false) {   // the dust wave: rolls out along the ground and boils up from the hole
  const k = t - BAGSAK; if (k <= 0 || k > 5) return; const r = rng(front ? 5 : 31), n = front ? 34 : 56; g.save();
  for (let i = 0; i < n; i++) { const sd = i % 2 ? 1 : -1, up = !front && i % 3 === 0, z = 1 - Math.exp(-k * (1.5 + r() * .9)), del = r() * .12; if (k < del) { r(); r(); continue; }
    const cx = x + w / 2 + (up ? (r() - .5) * w * .8 : sd * (w * .2 + z * (380 + r() * 760))), cy = up ? -h + 120 - z * (240 + r() * 460) : (front ? 300 : 60) - z * (60 + r() * 200), q = 80 + z * (210 + (i % 5) * 60), a = Math.min(1, (k - del) / .12) * Math.exp(-k * .62) * (front ? .3 : .5);
    g.globalAlpha = a; g.fillStyle = radgrad(g, cx, cy, q, [[0, i % 2 ? 'rgba(150,112,92,1)' : 'rgba(96,72,68,1)'], [.55, i % 2 ? 'rgba(150,112,92,.6)' : 'rgba(96,72,68,.6)'], [1, 'rgba(110,84,76,0)']]); g.beginPath(); g.arc(cx, cy, q, 0, 7); g.fill(); } g.restore();
}
function baga(g, x, w, h, t) {   // embers shot up by the impact (additive)
  const k = t - BAGSAK; if (k <= 0 || k > 4) return; glow(g, x + w / 2, -h + 120, 500 + 600 * Math.exp(-k * 3), '#ffb060', .6 * Math.exp(-k * 2.6)); const r = rng(12);
  for (let i = 0; i < 120; i++) { const vx = (r() - .5) * 1300, vy = -(500 + r() * 1100), life = 1 + r() * 2.2, x0 = x + w * (.25 + r() * .5); if (k > life) { r(); continue; } const drag = (1 - Math.exp(-k * 1.4)) / 1.4, px = x0 + vx * drag + Math.sin(k * 4 + i) * 16, py = -h + 150 + vy * drag + 150 * k * k, f = 1 - k / life; circ(g, px, py, 3 + 7 * f * r(), `rgba(255,${(130 + 90 * f) | 0},${(50 + 60 * f) | 0},${f})`); } }
function bahayan(g, x, w, h, col, roof, o = {}) { // a small house: planked wall, door, grilled window, awning, pots
  rect(g, x, -90, w, 90, '#9a958a', INK, 5); for (let i = 0; i < w / 90; i++) line(g, x + i * 90, -90, x + i * 90, 0, 'rgba(0,0,0,.18)', 3);
  if (o.fall != null) guho(g, x, w, h, col, roof, o.fall, o.sec || 0); else { planks(g, x, -h, w, h - 90, col, 9); yeroRoof(g, x, -h, w, 190, roof); }
  const dx = x + w * (o.door ?? .66), dw = 240; rect(g, dx - 16, -700, dw + 32, 712, '#e6ddc8', INK, 5); planks(g, dx, -684, dw, 684, o.doorCol || '#7a4a2a', 4, true); circ(g, dx + 34, -330, 13, '#d4ac0d', INK, 3); rect(g, dx + 60, -610, 120, 90, 'rgba(0,0,0,.18)', INK, 3); text(g, o.no || '12', dx + dw / 2, -565, 40, '#f2d36b', { w: 900 });
  const wx = x + w * (o.win ?? .16); win(g, wx, -650, 330, 300, o.lit ? '#ffd98a' : '#8fb4c8'); if (o.lit) { g.save(); g.globalAlpha = .5; rect(g, wx + 20, -650, 70, 300, '#e88a6a'); rect(g, wx + 240, -650, 70, 300, '#e88a6a'); g.restore(); }
  poly(g, [[wx - 40, -690], [wx + 370, -690], [wx + 410, -600], [wx - 80, -600]], roof, INK, 5);
  potPlant(g, wx + 40, 20, .9); potPlant(g, wx + 190, 26, .75, true); potPlant(g, wx + 310, 20, .85); }
function laundry(g, x0, y0, x1, y1, sec) { curve(g, [[x0, y0], [(x0 + x1) / 2, y0 + 80], [x1, y1]], '#e8e4d8', 4); const cols = ['#e8574a', '#fbfbf7', '#5fb0e8', '#f2c94c', '#8a6ac0', '#6fbf7a']; for (let i = 0; i < 6; i++) { const t = (i + .7) / 7, x = x0 + (x1 - x0) * t, y = y0 + (y1 - y0) * t + 160 * t * (1 - t), k = Math.sin(sec * 1.6 + i) * 14; poly(g, [[x - 42, y], [x + 42, y], [x + 48 + k, y + 130], [x - 38 + k, y + 130]], cols[i], INK, 4); } }
function bandera(g, x0, y0, x1, y1, sec) { const cols = ['#e8574a', '#f2c94c', '#5fae6e', '#5fb0e8', '#e88ab0']; curve(g, [[x0, y0], [(x0 + x1) / 2, y0 + 170], [x1, y1]], '#fbfbf7', 3); const n = Math.round(Math.abs(x1 - x0) / 85); for (let i = 1; i < n; i++) { const t = i / n, x = x0 + (x1 - x0) * t, y = y0 + (y1 - y0) * t + 340 * t * (1 - t); poly(g, [[x - 28, y], [x + 28, y], [x + Math.sin(sec * 3 + i) * 10, y + 62]], cols[i % 5], INK, 3); } }
function tindahan(g, x, lit, sec) { g.save(); g.translate(x, 0);
  planks(g, -620, -940, 1240, 940, '#e3b45c', 9); yeroRoof(g, -660, -1000, 1320, 170, '#8a3a2c');
  rect(g, -600, -1000, 1200, 150, '#c0392b', INK, 6, 10); text(g, "ALING BABY'S SARI-SARI STORE", 0, -925, 60, '#fff6d8', { w: 900, maxW: 1140 });
  rect(g, -560, -800, 760, 440, lit ? '#6a4a26' : '#3a2a20', INK, 6); const r = rng(8);
  for (let k = 0; k < 3; k++) { rect(g, -560, -680 + k * 110, 760, 10, '#8a5a32'); for (let i = 0; i < 13; i++) { const hh = 44 + r() * 38, c = ['#e74c3c', '#f2c94c', '#2f6fd6', '#2ecc71', '#fbfbf7', '#e88ab0'][Math.floor(r() * 6)]; rect(g, -546 + i * 58, -680 + k * 110 - hh, 40, hh, c, INK, 3, 5); rect(g, -546 + i * 58, -680 + k * 110 - hh * .6, 40, 12, 'rgba(255,255,255,.55)'); } }
  for (let i = 0; i < 9; i++) { const sx = -530 + i * 86, sw = Math.sin(sec * 1.2 + i) * 4; line(g, sx, -800, sx + sw, -760, '#ddd', 3); for (let j = 0; j < 3; j++) rect(g, sx - 24 + sw, -762 + j * 34, 48, 32, ['#e74c3c', '#2ecc71', '#f2c94c', '#8a6ac0'][(i + j) % 4], INK, 2, 4); }
  for (let i = 0; i < 15; i++) line(g, -560 + i * 54, -800, -560 + i * 54, -360, 'rgba(30,30,34,.8)', 5); line(g, -560, -580, 200, -580, 'rgba(30,30,34,.8)', 5);
  rect(g, -600, -370, 840, 46, '#7a4a26', INK, 6); for (let i = 0; i < 4; i++) { rect(g, -560 + i * 110, -478, 86, 108, 'rgba(220,240,255,.7)', INK, 4, 14); rect(g, -564 + i * 110, -494, 94, 22, ['#c0392b', '#2f6fd6', '#f2c94c', '#2ecc71'][i], INK, 4, 4); for (let k = 0; k < 7; k++) circ(g, -540 + i * 110 + (k % 3) * 24, -390 - Math.floor(k / 3) * 24, 11, ['#e74c3c', '#f2c94c', '#2ecc71', '#e88ab0'][(k + i) % 4]); }
  rect(g, 270, -800, 300, 130, '#fbfbf7', INK, 5); text(g, 'BAWAL ANG UTANG', 420, -752, 30, '#c0392b', { w: 900 }); text(g, 'BUKAS, PUWEDE', 420, -708, 26, '#222', { w: 800 });
  rect(g, 290, -630, 270, 620, '#b8322a', INK, 6, 14); rect(g, 316, -600, 218, 420, lit ? '#eafaff' : '#bfe3f5', INK, 4, 8); for (let k = 0; k < 3; k++) for (let i = 0; i < 5; i++) rect(g, 326 + i * 41, -584 + k * 138, 30, 108, ['#7a3a1a', '#2ecc71', '#f2a03c'][k], INK, 2, 8); text(g, 'ICE TUBIG ₱3', 425, -90, 32, '#fff', { w: 900 });
  rect(g, -590, -300, 190, 120, '#ffe27a', INK, 4); text(g, 'LOAD', -495, -262, 36, '#c0392b', { w: 900 }); text(g, 'DITO NA!', -495, -220, 28, '#222', { w: 800 });
  for (let i = 0; i < 2; i++) { rect(g, -340 + i * 200, -170, 180, 170, '#c9502f', INK, 5, 6); for (let k = 0; k < 6; k++) circ(g, -315 + i * 200 + (k % 3) * 64, -170 - (k > 2 ? 0 : 14), 12, '#7a3a1a', INK, 3); }
  bulb(g, -180, -790, -850, lit); g.restore(); }
function shedW(g, x, lit) { g.save(); g.translate(x, 0); for (const px of [-520, 500]) rect(g, px, -960, 40, 970, '#e8e2d4', INK, 6);
  planks(g, -480, -640, 980, 520, '#8fc0a8', 6); for (let i = 0; i < 3; i++) rect(g, -430 + i * 310, -600, 270, 300, 'rgba(255,255,255,.18)', INK, 3);
  yeroRoof(g, -560, -960, 1140, 150, '#3f7a5a'); rect(g, -470, -1000, 960, 120, '#f2e6c0', INK, 6, 8); text(g, 'WAITING SHED · BRGY. PAG-ASA', 10, -938, 48, '#2f5a3a', { w: 900, maxW: 920 });
  notice(g, -300, -470, 150, 190, '#fbfbf7', 'LINIS', 4, -.04); notice(g, 330, -480, 160, 200, '#ffe27a', 'BINGO', 3, .05); text(g, 'ISING ♥ ?', 40, -400, 38, 'rgba(60,40,30,.75)', { w: 800, rot: -.06, font: 'cursive' });
  if (lit) bulb(g, 0, -800, -900, true); g.restore(); }
function bulwagan(g, x, lit) { g.save(); g.translate(x, 0); planks(g, -650, -1050, 1300, 1050, '#f1ead6', 5); yeroRoof(g, -690, -1050, 1380, 200, '#2f5f9a'); for (const px of [-560, -200, 160, 520]) rect(g, px, -900, 50, 900, '#fbf7ec', INK, 5);
  rect(g, -560, -1040, 1130, 130, '#2f5f9a', INK, 6, 6); text(g, 'BARANGAY HALL · PAG-ASA', 0, -974, 62, '#fff', { w: 900, maxW: 1080 }); rect(g, -120, -720, 240, 720, '#6b4a2b', INK, 6); win(g, -470, -700, 230, 260, lit ? '#ffe39a' : '#9fc3d8'); win(g, 250, -700, 230, 260, lit ? '#ffe39a' : '#9fc3d8'); rect(g, 590, -1500, 16, 1500, '#c9ced6', INK, 4); rect(g, 606, -1490, 240, 70, '#2f5fc0', INK, 4); rect(g, 606, -1420, 240, 70, '#c0392b', INK, 4); poly(g, [[606, -1490], [606, -1350], [720, -1420]], '#fbfbf7', INK, 4); g.restore(); }
function apoy(g, x, y, s, sec, k) { g.save(); g.globalCompositeOperation = 'lighter'; for (let i = 0; i < 9; i++) { const fx = x + (i - 4) * 62 * s, h = (190 + 130 * Math.sin(sec * 9 + i * 2.1) + 90 * Math.sin(sec * 15 + i)) * s * k; if (h < 10) continue; for (const [m, c] of [[1, 'rgba(255,80,20,.55)'], [.66, 'rgba(255,160,40,.6)'], [.34, 'rgba(255,240,170,.7)']]) { g.beginPath(); g.moveTo(fx - 58 * s * m, y); g.quadraticCurveTo(fx - 60 * s * m, y - h * m * .6, fx + Math.sin(sec * 7 + i) * 22 * s, y - h * m); g.quadraticCurveTo(fx + 60 * s * m, y - h * m * .6, fx + 58 * s * m, y); g.closePath(); g.fillStyle = c; g.fill(); } } g.restore(); }
function tubig(g, y0, y1, sec, a, col) { g.save(); g.globalAlpha = a; g.fillStyle = lingrad(g, 0, y0, 0, y1, col); g.beginPath(); g.moveTo(-5200, y1); for (let x = -5200; x <= 5200; x += 60) g.lineTo(x, y0 + Math.sin(x * .011 + sec * 2.4) * 9 + Math.sin(x * .027 - sec * 3.1) * 5); g.lineTo(5200, y1); g.closePath(); g.fill(); g.globalAlpha = a * .7; const r = rng(17); for (let i = 0; i < 90; i++) { const x = -4600 + r() * 9200 + Math.sin(sec + i) * 30, y = y0 + 24 + r() * (y1 - y0) * .8, w = 50 + r() * 130; curve(g, [[x - w, y], [x, y - 12], [x + w, y]], 'rgba(214,232,240,.5)', 4); } g.restore(); }
const guhoT = (o, sec) => o.fallAt != null ? (sec - o.fallAt > -1 ? sec - o.fallAt : null) : o.ruin ? 99 : null;
// things carried off by the flood: slipper, basin, bottle, leaves, a plank
function lutang(g, y0, sec) { for (let i = 0; i < 26; i++) { const x = -4300 + i * 340 + (i * 97) % 150 + sec * (16 + i % 3 * 8), y = y0 + 40 + (i * 53) % 210 + Math.sin(sec * 2.2 + i * 1.7) * 7; g.save(); g.translate(x, y); g.rotate(Math.sin(sec * 1.5 + i) * .14); switch (i % 6) {
  case 0: ell(g, 0, 0, 46, 15, '#e8574a', INK, 5); curve(g, [[-14, -6], [10, -20], [22, 0]], '#fbfbf7', 7); break; case 1: poly(g, [[-66, -26], [66, -26], [50, 14], [-50, 14]], '#5fb0e8', INK, 6); ell(g, 0, -26, 66, 13, '#8fd0f4', INK, 5); break;
  case 2: rect(g, -44, -13, 74, 25, 'rgba(190,230,230,.9)', INK, 5, 10); rect(g, 30, -8, 18, 15, '#e8574a', INK, 4, 3); break; case 3: ell(g, 0, 0, 42, 13, '#4f8a4a', INK, 5); line(g, -36, 0, 36, 0, '#2f5f34', 4); break; case 4: rect(g, -120, -9, 240, 21, '#8a5a32', INK, 5, 4); break; default: ell(g, 0, 0, 28, 9, '#7a9a4a', INK, 4); ell(g, 40, 9, 24, 8, '#5f8a3a', INK, 4); } g.restore(); } }
SETS.brgy = {
  bg(g, cam, o) { const T = TIME[o.time || 'day'], sec = o.sec || 0, lit = !!T.lit && !o.dilim && !(sec > o.patay);
    withCam(g, cam, .03, () => { sky(g, T.sky, T.stars ? 260 : 0, 5); if (T.stars) moon(g, 420, -1500, 80); if (o.time === 'gold' || o.time === 'dawn' || o.time === 'dusk') circ(g, o.sunX ?? 300, -620, 110, '#fff3c8'); clouds(g, 6, -1750, T.cloud, o.time === 'storm' ? 16 : 7); if (o.time === 'storm') clouds(g, 15, -1350, T.cloud, 14); });
    withCam(g, cam, .25, () => { mountains(g, -120, T.hill, 4); });
    withCam(g, cam, .55, () => { cityRow(g, 23, -4200, 4200, 0, 300, 560, ['#e0b48a', '#b8c89a', '#dca090', '#a8bccc', '#e6d2a0'], T.far, false); for (let i = 0; i < 11; i++) (i % 2 ? palm : tree)(g, -3600 + i * 720, 0, i % 2 ? 900 : 1.25, i % 2 ? .08 : '#4a7a44'); });
    withCam(g, cam, .8, () => { for (const px of [-3300, -1150, 1050, 3300]) pole(g, px, 0, 1750); for (const dy of [0, 60, 120]) wires(g, [[-5200, -1560 + dy], [-3300, -1640 + dy], [-1150, -1640 + dy], [1050, -1640 + dy], [3300, -1640 + dy], [5200, -1560 + dy]], 110 + dy * .4); });
    withCam(g, cam, 1, () => {
      rect(g, -6000, 0, 12000, 2400, '#a89a86'); rect(g, -6000, 0, 12000, 74, '#c4b8a2', INK, 5); for (let x = -5900; x < 6000; x += 210) line(g, x, 0, x - 24, 74, 'rgba(0,0,0,.2)', 4);
      rect(g, -6000, 120, 12000, 2300, '#7e7a76'); line(g, -6000, 120, 6000, 120, INK, 5); const r = rng(33); for (let i = 0; i < 150; i++) ell(g, -5000 + r() * 10000, 170 + r() * 1200, 24 + r() * 70, 5 + r() * 10, i % 3 ? 'rgba(0,0,0,.10)' : 'rgba(255,240,210,.10)');
      for (let x = -5800; x < 5800; x += 520) poly(g, [[x, 640], [x + 260, 640], [x + 236, 676], [x - 30, 676]], 'rgba(255,236,170,.45)');
      for (const [tx, ts] of [[-3500, 1.4], [-2050, 1.15], [2050, 1.2], [3750, 1.4]]) tree(g, tx, 10, ts, '#3f7440');
      shedW(g, -2700, lit); bahayan(g, -1880, 860, 900, '#b8c8a0', '#6a7078', { lit: lit && !o.dark7, door: .62, no: '7' });
      tindahan(g, 0, lit, sec); const gt = o.h22 ? null : guhoT(o, sec), gk = gt == null || gt < 0 ? 0 : Math.min(1, gt / BAGSAK), sur = gt > BAGSAK && gt < 90 ? 1 + .55 * Math.exp(-(gt - BAGSAK) * 1.5) * Math.min(1, (gt - BAGSAK) * 5) : 1;
      if (o.fire) for (const [fx, fk] of [[1670, 1.5], [1560, 1.15], [1790, 1.2]]) apoy(g, fx, -960 + 200 * gk, fk - .12 * gk, sec + fx, o.fire * 1.35 * sur * (gk > 0 && gk < 1 ? 1 - .4 * gk : 1)); if (o.h22) bahayan(g, 1230, 880, 940, '#8fa6a4', '#5a5f6a', { lit: false, door: .12, win: .52, no: '22', doorCol: '#5a6a7a' }); else bahayan(g, 1230, 880, 940, o.fire ? '#a8745a' : '#c89a7a', o.fire ? '#4a2e2c' : '#7a4a3a', { lit: lit && !o.fire, door: .12, win: .52, no: '15', sec, fall: guhoT(o, sec) }); bulwagan(g, 2950, lit);
      lamp(g, 860, 70, 1180, -1); if (o.time !== 'storm') { laundry(g, -1040, -820, -640, -820, sec); bandera(g, -2160, -1290, 860, -1290, sec); bandera(g, 860, -1290, 3300, -1360, sec); }
            if (o.fire) { if (gk < 1) { apoy(g, 1420, -985, .5, sec + 2, o.fire * (1 - gk)); apoy(g, 1900, -1000, .6, sec + 6, o.fire * (1 - gk)); } else apoy(g, 1690, -735, .75, sec + 2, o.fire * sur); apoy(g, 1853, -350, .62, sec + 3, o.fire * Math.min(1.3, sur)); apoy(g, 1456, -30, .5, sec + 5, o.fire * .9); }
      if (gt != null) { alikabok(g, 1230, 880, 940, gt); talsik(g, 1230, 880, 940, gt); }
      if (o.flood) tubig(g, 30, 1700, sec, 1, [[0, '#6a7466'], [1, '#3c4a4c']]);
    }); },
  props(g, o) { return o.trike === false ? [] : [{ y: (o.trikeY ?? 190) - 100, d: () => tricycle(g, o.trikeX ?? 2150, o.trikeY ?? 190, o.trikeS ?? 1.15, '#1f7a8a', 'PAG-ASA 08') }]; },
  fg(g, cam, o) { if (o.flood) tubig(g, o.flood === true ? 210 : o.flood, 1700, o.sec || 0, o.putik ? .9 : .84, o.putik ? [[0, '#a39474'], [.35, '#7a705c'], [1, '#3a3c3c']] : [[0, '#7b8676'], [1, '#3a474a']]); if (o.putik) lutang(g, o.flood, o.sec || 0); },
  lights(g, cam, o) { const T = TIME[o.time || 'day'], sec = o.sec || 0, f = .9 + .1 * Math.sin(sec * 19) * Math.sin(sec * 7);
    withCam(g, cam, 1, () => { if (T.lit && !o.dilim && !((o.sec || 0) > o.patay)) { glow(g, 730, -1100, 420, '#ffd890', .8 * f); cone(g, 730, -1080, 60, 640, 1200, '#ffd890', .32); glow(g, -200, -620, 620, '#ffc66a', .42 * f); if (!o.dark7) glow(g, -1580, -500, 420, '#ffc66a', .4); glow(g, -2700, -780, 520, '#ffd890', .45 * f); glow(g, 2950, -560, 560, '#ffd890', .3); if (!o.fire) glow(g, 1850, -500, 380, '#ffc66a', .3); }
      if (!o.h22 && guhoT(o, sec) != null) baga(g, 1230, 880, 940, guhoT(o, sec));
      if (o.fire) { glow(g, 1660, -760, 1500, '#ff7a2a', (o.fallAt != null ? .3 : .6) * o.fire * (.85 + .15 * Math.sin(sec * 13))); for (let i = 0; i < 46; i++) { const p = ((sec * (.35 + (i % 5) * .08) + i * .137) % 1); circ(g, 1300 + (i * 97) % 900 + Math.sin(sec * 2 + i) * 60, -300 - p * 1500, 7 * (1 - p) + 2, `rgba(255,${150 + i % 5 * 20},70,${1 - p})`); } } });
    if (o.time === 'gold' || o.time === 'dawn') withCam(g, cam, .03, () => { glow(g, o.sunX ?? 300, -620, 900, '#ffd08a', .7); }); },
};
// ----- inside Lira's / Cora's house. o.night, o.door (shake px), o.wall, o.plates, o.shadow (a man behind the window) -----
SETS.loob = {
  bg(g, cam, o) { const sec = o.sec || 0, w = o.wall || '#a87a52';
    withCam(g, cam, 1, () => { planks(g, -3200, -1900, 6400, 1900, w, 46, true); rect(g, -3200, -1900, 6400, 90, '#5b3a22', INK, 5); for (let x = -3000; x < 3000; x += 700) rect(g, x, -1900, 50, 1900, '#6b4428', INK, 5); rect(g, -3200, -46, 6400, 46, '#5b3a22', INK, 5); floorTiles(g, 0, 1700, '#9a6a44', '#8a5c3a', 170, -3200, 3200);
      const wx = -760; rect(g, wx - 24, -1170, 548, 568, '#e6ddc8', INK, 6); rect(g, wx, -1146, 500, 520, o.night ? '#1a2740' : '#bfe0ee', INK, 5); if (o.shadow) { g.save(); g.beginPath(); g.rect(wx, -1146, 500, 520); g.clip(); rect(g, wx, -1146, 500, 520, '#4a6078'); drawChar(g, { who: 'asawa', x: wx + 250 + Math.sin(sec * 9) * 14, y: -80, s: 1080, ex: 'closed', pose: 'touchUp', shadow: false }); rect(g, wx, -1146, 500, 520, 'rgba(8,10,20,.62)'); g.restore(); }
      for (let i = 1; i < 5; i++) line(g, wx + i * 100, -1146, wx + i * 100, -626, '#2b2b2b', 7); for (let j = 1; j < 3; j++) line(g, wx, -1146 + j * 173, wx + 500, -1146 + j * 173, '#2b2b2b', 7); curtains(g, wx - 40, -1190, 580, 640, o.curt || '#d8866a');
      const sh = (o.door || 0) * (Math.sin(sec * 41) > .2 ? 1 : 0), dx = 260 + sh; rect(g, 236, -1010, 468, 1020, '#e6ddc8', INK, 6); planks(g, dx, -986, 420, 986, '#7a4a2a', 5, true); for (const yy of [-820, -200]) rect(g, dx + 10, yy, 400, 40, '#5f3820', INK, 4); circ(g, dx + 52, -480, 20, '#d4ac0d', INK, 4); rect(g, dx - 34, -640, 150, 34, '#8a8a90', INK, 4, 6); circ(g, dx + 30, -623, 9, INK);
      santo(g, 1040, -900); calendar(g, -1080, -1050, 'HUNYO', []); wallClock(g, 60, -1230, 82, 3, 7); famPhoto(g, 960, -640, 220, 170); fairy(g, -900, 900, -1520, 90, 16, !o.night);
      rect(g, -1500, -760, 330, 760, '#8a5a32', INK, 6, 8); for (let i = 0; i < 4; i++) { rect(g, -1476, -720 + i * 178, 282, 150, '#7a4c28', INK, 4, 4); circ(g, -1335, -645 + i * 178, 11, '#d4ac0d', INK, 3); } potPlant(g, -1335, -780, .8); standFan(g, 1420, 20, 1.05); bulb(g, -60, -1420, -1900, !o.night); }); },
  props(g, o) { return o.plates ? [{ y: 330, d: () => { rect(g, -430, -60, 860, 44, '#8a5a32', INK, 6, 8); for (const x of [-380, 380]) line(g, x, -20, x + (x < 0 ? -14 : 14), 330, INK, 18); rect(g, -400, -66, 800, 14, '#e8574a', INK, 3); for (const x of [-220, 220]) { dish(g, x, -78, 92); ell(g, x, -96, 46, 26, '#fbfbf7', INK, 3); } rect(g, -30, -170, 60, 92, 'rgba(200,230,250,.7)', INK, 4, 6); } }, { y: 60, d: () => { monobloc(g, 330, 180, 1.5, '#5fb0e8'); } }] : []; },
  lights(g, cam, o) { const f = .85 + .15 * Math.sin((o.sec || 0) * 17); withCam(g, cam, 1, () => { if (!o.night) glow(g, -60, -1390, 760, '#ffd890', .5); if (o.candle) glow(g, o.candle[0], o.candle[1], 620, '#ffb45a', .8 * f); }); },
};
export function bagal(g, x, y, s = 1, dir = 1, sec = 0) { // Bagal the turtle, the series mascot (hidden in every episode)
  g.save(); g.translate(x, y); g.scale(s * dir, s); const st = Math.sin(sec * 5) * 5; for (const lx of [-46, 34]) ell(g, lx + st, -8, 20, 13, '#7fae5a', INK, 5); ell(g, 88, -44 + Math.sin(sec * 2) * 3, 32, 27, '#8fbf66', INK, 6); circ(g, 96, -50, 8, INK); circ(g, 99, -53, 3, '#fff'); curve(g, [[92, -32], [102, -27], [112, -34]], INK, 4); poly(g, [[-86, -18], [-108, -8], [-80, -6]], '#7fae5a', INK, 4);
  g.beginPath(); g.moveTo(-84, -14); g.quadraticCurveTo(-70, -108, 0, -108); g.quadraticCurveTo(70, -108, 80, -14); g.closePath(); fillStroke(g, '#4f7f45', INK, 7); for (const [hx, hy, r] of [[-36, -48, 20], [4, -72, 22], [42, -44, 19]]) circ(g, hx, hy, r, '#79a85a', INK, 4); rect(g, -88, -22, 172, 15, '#c8b070', INK, 4, 7); g.restore(); }
export { apoy, tubig, coneG };
function coneG(g, x, y, ang, len, w, col = '255,240,190', a = .5) { g.save(); g.globalCompositeOperation = 'lighter'; g.translate(x, y); g.rotate(ang); const gr = g.createLinearGradient(0, 0, len, 0); gr.addColorStop(0, `rgba(${col},${a})`); gr.addColorStop(1, `rgba(${col},0)`); g.fillStyle = gr; g.beginPath(); g.moveTo(0, -12); g.lineTo(len, -w); g.lineTo(len, w); g.lineTo(0, 12); g.closePath(); g.fill(); g.restore(); }
// ----- Episode 6: Ma'am Tess's house (No. 15). o.fire 0..1, o.smoke 0..1, o.pot (stove flame), o.fall (roof beam 0..1) -----
export function kalan(g, x, y, sec, o = {}) { g.save(); g.translate(x, y); rect(g, -300, -20, 600, 380, '#c9a27a', INK, 7, 6); for (const q of [-150, 150]) { rect(g, q - 130, 20, 260, 310, '#b58a60', INK, 5, 6); circ(g, q + (q < 0 ? 95 : -95), 175, 12, '#d4ac0d', INK, 3); } rect(g, -320, -48, 640, 40, '#e8e2d4', INK, 6, 6);
  rect(g, -170, -104, 340, 58, '#8f98a2', INK, 6, 10); circ(g, 0, -74, 15, '#2b2b30', INK, 4); if (o.pot !== 0) for (let i = -3; i < 4; i++) { const h = 26 + 9 * Math.sin(sec * 13 + i * 2); poly(g, [[i * 24 - 11, -108], [i * 24, -108 - h], [i * 24 + 11, -108]], i % 2 ? '#5fb0ff' : '#ffb14a'); }
  rect(g, -120, -250, 240, 132, '#5a6068', INK, 7, 18); rect(g, -134, -262, 268, 24, '#737b85', INK, 5, 8); circ(g, 0, -276, 13, '#2b2b30', INK, 4); for (const q of [-1, 1]) curve(g, [[q * 120, -214], [q * 158, -206], [q * 122, -174]], INK, 11);
  for (let i = 0; i < 4; i++) { const p = (sec * .5 + i * .25) % 1; g.globalAlpha = .4 * (1 - p); circ(g, -30 + i * 22 + Math.sin(sec * 2 + i) * 16, -300 - p * 230, 22 + p * 44, '#f4f4f4'); } g.globalAlpha = 1; g.restore(); }
function usok(g, sec, k, seed = 4) { const r = rng(seed); g.save(); for (let i = 0; i < 26; i++) { const p = (sec * (.09 + r() * .08) + r()) % 1, x = -1700 + r() * 3400 + Math.sin(sec * .7 + i) * 60, y = 200 - p * 2100, q = 150 + r() * 190; g.globalAlpha = k * .34 * Math.sin(Math.PI * p); g.fillStyle = radgrad(g, x, y, q, [[0, i % 3 ? 'rgba(48,40,44,1)' : 'rgba(110,84,72,1)'], [1, 'rgba(40,34,38,0)']]); g.beginPath(); g.arc(x, y, q, 0, 7); g.fill(); } g.restore(); }
export { usok };
SETS.tess = {
  bg(g, cam, o) { const sec = o.sec || 0, f = o.fire || 0;
    withCam(g, cam, 1, () => { planks(g, -3200, -1900, 6400, 1900, '#c9b48a', 40, true); rect(g, -3200, -520, 6400, 480, '#8a9a86', INK, 5); for (let x = -3150; x < 3200; x += 150) line(g, x, -515, x, -46, 'rgba(0,0,0,.16)', 5); rect(g, -3200, -540, 6400, 30, '#6b4a2b', INK, 5); rect(g, -3200, -46, 6400, 46, '#6b4a2b', INK, 5); rect(g, -3200, -1900, 6400, 100, '#5b3a22', INK, 5); floorTiles(g, 0, 1700, '#a4775a', '#93694e', 170, -3200, 3200);
      // window with curtains
      rect(g, 420, -1190, 520, 560, '#e6ddc8', INK, 6); rect(g, 444, -1166, 472, 512, f ? '#ff8a3a' : '#1a2740', INK, 5); for (let i = 1; i < 4; i++) line(g, 444 + i * 118, -1166, 444 + i * 118, -654, '#2b2b2b', 7); line(g, 444, -910, 916, -910, '#2b2b2b', 7); curtains(g, 400, -1215, 560, 620, '#7f9fc4');
      // small blackboard, 40 years of class pictures, awards
      rect(g, -560, -1180, 620, 400, '#8a5a32', INK, 7, 6); rect(g, -532, -1154, 564, 346, '#2f5a46', INK, 4); text(g, 'Hanapin mo muna', -250, -1040, 58, 'rgba(240,246,240,.9)', { w: 700, font: 'cursive' }); text(g, 'ang alam mo.', -250, -940, 58, 'rgba(240,246,240,.9)', { w: 700, font: 'cursive' }); rect(g, -540, -800, 590, 20, '#6b4426', INK, 4); rect(g, -200, -812, 46, 14, '#fff', INK, 2);
      for (let i = 0; i < 5; i++) { const x = -1230 + (i % 3) * 200, y = -1230 + Math.floor(i / 3) * 210; rect(g, x, y, 176, 150, '#6b4a2b', INK, 5); rect(g, x + 14, y + 14, 148, 122, '#d9c79a', INK, 2); for (let k = 0; k < 9; k++) { circ(g, x + 38 + (k % 5) * 26, y + 58 + Math.floor(k / 5) * 34, 11, ['#b97a4c', '#d9a070', '#a96c42'][k % 3], INK, 2); } text(g, String(1986 + i * 5), x + 88, y + 36, 22, '#4a2a1a', { w: 800 }); }
      notice(g, -780, -760, 170, 200, '#ffe27a', 'KALAN!', 3, -.05); notice(g, 130, -760, 160, 190, '#fbfbf7', 'GAMOT', 4, .04); wallClock(g, 240, -1080, 80, 9, 40);
      // bookshelf, globe, plant, lamp
      rect(g, -1560, -900, 280, 900, '#7a4c28', INK, 6, 6); const r = rng(21); for (let s = 0; s < 4; s++) { rect(g, -1536, -870 + s * 220, 232, 190, '#4a2c18', INK, 4); let x = -1528; while (x < -1330) { const w = 18 + r() * 20, h = 110 + r() * 60; rect(g, x, -680 + s * 220 - h, w, h, ['#c0392b', '#2f6fd6', '#e6b84a', '#3f8a5a', '#8a6ac0', '#f1ead2'][r() * 6 | 0], INK, 3); x += w; } }
      circ(g, -1420, -985, 62, '#5fb0e8', INK, 5); ell(g, -1436, -996, 28, 20, '#5fae6e'); ell(g, -1396, -968, 18, 13, '#5fae6e'); line(g, -1420, -922, -1420, -900, INK, 8); potPlant(g, -1130, 10, 1.3); bulb(g, -260, -1420, -1900, !f);
      rect(g, -820, -430, 420, 400, '#8a5a32', INK, 6, 6); for (let i = 0; i < 2; i++) { rect(g, -796, -400 + i * 180, 372, 160, '#7a4c28', INK, 4, 4); circ(g, -610, -320 + i * 180, 12, '#d4ac0d', INK, 3); } for (let i = 0; i < 4; i++) rect(g, -800 + i * 6, -466 - i * 34, 170 - i * 12, 34, ['#c0392b', '#2f6fd6', '#e6b84a', '#3f8a5a'][i], INK, 4, 3); rect(g, -580, -560, 150, 130, '#d9b88a', INK, 5, 10); circ(g, -540, -495, 34, '#4a3a30', INK, 4); rect(g, -492, -530, 46, 14, '#c0392b', INK, 3); rect(g, -492, -500, 46, 40, '#fbf3dc', INK, 3);
      famPhoto(g, 60, -480, 190, 150); rect(g, 330, -470, 160, 200, '#f2e6a0', INK, 5); text(g, 'GURO', 410, -400, 34, '#8a2a1a', { w: 900 }); text(g, 'ng TAON', 410, -350, 28, '#8a2a1a', { w: 800 }); circ(g, 410, -306, 18, '#e6b84a', INK, 3); line(g, 620, -430, 860, -430, '#5b3a22', 14); curve(g, [[660, -430], [650, -250], [664, -90]], '#3a5a9a', 22); curve(g, [[664, -90], [676, -62], [694, -80]], INK, 8); poly(g, [[770, -424], [840, -424], [866, -190], [744, -190]], '#c86a8a', INK, 5);
      kalan(g, 1420, -340 + 0, sec, o); if (f) { apoy(g, 1420, -380, 2.3, sec, f); apoy(g, 700, -640, 1.5, sec + 2, f); apoy(g, -1420, -20, 1.6, sec + 5, f * .8); apoy(g, 0, -1500, 2.6, sec + 3, f * .5); usok(g, sec, f); }
      if (o.fall) { g.save(); g.translate(260, -1500 + 1180 * o.fall); g.rotate(.5 * o.fall); rect(g, -620, -40, 1240, 80, '#3a2418', INK, 7); g.restore(); apoy(g, 260, -1490 + 1180 * o.fall, 1.7, sec + 1, 1); } }); },
  fg(g, cam, o) { if (o.fire) { apoy(g, -1050, 620, 1.7, o.sec || 0, o.fire); apoy(g, 1050, 640, 1.8, (o.sec || 0) + 4, o.fire); usok(g, (o.sec || 0) + 7, o.fire * .7, 9); } },
  lights(g, cam, o) { const s = o.sec || 0; withCam(g, cam, 1, () => { if (o.fire) { glow(g, 900, -500, 1500, '#ff7a2a', .7 * (.85 + .15 * Math.sin(s * 13))); glow(g, -1100, -100, 900, '#ff7a2a', .45); for (let i = 0; i < 40; i++) { const p = (s * (.3 + (i % 5) * .08) + i * .137) % 1; circ(g, -1500 + (i * 137) % 3000 + Math.sin(s * 2 + i) * 50, 200 - p * 1500, 7 * (1 - p) + 2, `rgba(255,${150 + i % 5 * 20},70,${1 - p})`); } } else { glow(g, -260, -1390, 820, '#ffd890', .5); glow(g, 1420, -460, 280, '#ffb45a', .4); } }); },
};

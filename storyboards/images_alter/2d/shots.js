// Shot list for "Dalawang Mukha" (≈3:00, 9:16). Each shot: set + set options (o), camera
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
// ----- phone screens -----
// dark microblog feed (no brand marks): posts = [{ who: 'anon'|'me', text, img, meta }]
const wrap = (g, s, x, y, maxW, lh, size, col, w = 500) => { g.font = `${w} ${size}px ${FONT}`; const words = s.split(' '); let ln = '', yy = y;
  for (const wd of words) { const t = ln ? ln + ' ' + wd : wd; if (g.measureText(t).width > maxW && ln) { text(g, ln, x, yy, size, col, { w, align: 'left' }); ln = wd; yy += lh; } else ln = t; }
  if (ln) text(g, ln, x, yy, size, col, { w, align: 'left' }); return yy + lh; };
const mugPic = (g, x, y, w, h) => { rect(g, x, y, w, h, '#3a3428'); glow(g, x + w * .8, y + h * .2, w * .5, '#ffd89a', .5); rect(g, x, y + h * .7, w, h * .3, '#6b4a2b');
  rect(g, x + w * .3, y + h * .28, w * .32, h * .45, '#fbfbf7', INK, 3, 6); curve(g, [[x + w * .62, y + h * .38], [x + w * .74, y + h * .48], [x + w * .62, y + h * .6]], INK, 4);
  text(g, 'EMPLOYEE', x + w * .46, y + h * .42, w * .045, '#c9a033', { w: 900 }); text(g, 'OF THE YEAR', x + w * .46, y + h * .5, w * .04, '#c9a033', { w: 900 }); text(g, '🏆', x + w * .46, y + h * .6, w * .06); };
const xFeed = (handle, posts, o = {}) => (g, w, h) => { rect(g, 0, 0, w, h, '#0b0d12'); text(g, o.title || 'Para sa’yo', w * .5, h * .045, w * .045, '#e7e9ea', { w: 800 }); line(g, 0, h * .075, w, h * .075, '#2f3336', 2);
  let y = h * .1;
  for (const p of posts) { const me = p.who === 'me'; circ(g, w * .1, y + w * .05, w * .055, me ? '#5fae6e' : '#3a3f4a'); text(g, me ? '🙂' : '👤', w * .1, y + w * .05, w * .05);
    text(g, me ? 'isang kaopisina' : (o.name || 'late night 🌙'), w * .19, y + w * .02, w * .036, '#e7e9ea', { w: 800, align: 'left' }); text(g, '@' + (me ? 'isangkaopisina' : handle) + ' · ' + (p.meta || '3h'), w * .19, y + w * .07, w * .03, '#71767b', { w: 500, align: 'left' });
    if (p.reply) { text(g, 'Replying to @' + handle, w * .19, y + w * .115, w * .03, '#1d9bf0', { w: 500, align: 'left' }); y += w * .04; }
    y = wrap(g, p.text, w * .19, y + w * .14, w * .76, w * .058, w * .042, '#e7e9ea');
    if (p.lock) { rect(g, w * .19, y - w * .02, w * .76, w * .42, '#1a1d26', '#2f3336', 2, 16); g.save(); g.globalAlpha = .55; glow(g, w * .57, y + w * .19, w * .35, '#8a6bd8', .6); g.restore();
      text(g, '🔒', w * .57, y + w * .14, w * .1); text(g, 'Para sa subscribers lang', w * .57, y + w * .26, w * .036, '#c9ccd1', { w: 700 }); y += w * .44; }
    if (p.img) { rect(g, w * .19, y - w * .02, w * .76, w * .5, '#222', '#2f3336', 2, 16); g.save(); g.beginPath(); g.roundRect(w * .19, y - w * .02, w * .76, w * .5, 16); g.clip(); mugPic(g, w * .19, y - w * .02, w * .76, w * .5); g.restore(); y += w * .52; }
    text(g, '💬 ' + (p.c || 2) + '     🔁 ' + (p.r || 0) + '     ♡ ' + (p.l || 5), w * .19, y + w * .01, w * .032, '#71767b', { w: 500, align: 'left' }); y += w * .07; line(g, 0, y, w, y, '#2f3336', 2); y += w * .04; } };
// light "work profile" post (generic, no brand)
const workPost = (kind) => (g, w, h) => { rect(g, 0, 0, w, h, '#f3f2ef'); rect(g, 0, 0, w, h * .07, '#2f5d8a'); text(g, 'Work Profile', w * .5, h * .036, w * .045, '#fff', { w: 800 });
  rect(g, w * .04, h * .1, w * .92, h * .66, '#fff', '#dcdad5', 2, 14); circ(g, w * .14, h * .145, w * .06, '#cfd8e8'); g.save(); g.beginPath(); g.arc(w * .14, h * .145, w * .06, 0, 7); g.clip(); drawChar(g, { who: 'carloW', x: w * .14, y: h * .145 + w * .2, s: w * .32, ex: 'happy', shadow: false }); g.restore();
  text(g, 'Carlo M.', w * .24, h * .135, w * .042, '#111', { w: 800, align: 'left' }); text(g, 'Senior Analyst · 1st', w * .24, h * .16, w * .03, '#666', { w: 500, align: 'left' });
  const L = kind === 'award' ? ['Sobrang grateful! 🙏 Employee of the', 'Year ulit ngayong 2025! 🏆', 'Hard work pays off. Keep grinding! 💪'] : ['Rise and grind! ☀️ 5AM na naman.', 'Walang pagod-pagod sa taong may goal. 💪', '#Blessed #GrindNeverStops'];
  L.forEach((l, i) => text(g, l, w * .08, h * .21 + i * h * .03, w * .036, '#222', { w: 500, align: 'left' }));
  rect(g, w * .08, h * .31, w * .84, h * .36, kind === 'award' ? '#f6e6b8' : '#d8e8f6', null, 0, 10); g.save(); g.beginPath(); g.rect(w * .08, h * .31, w * .84, h * .36); g.clip();
  drawChar(g, { who: 'carloW', x: w * .5, y: h * .31 + w * 1.05, s: w * .95, ex: 'happy', shadow: false, pose: kind === 'award' ? 'hold' : 'waveBoth' }); if (kind === 'award') text(g, '🏆', w * .62, h * .5, w * .16); g.restore();
  text(g, '👍❤️👏  248 · 56 comments', w * .08, h * .71, w * .032, '#666', { w: 500, align: 'left' }); };
const gcDraft = (deleted) => SCREENS.msgr('Tropa 12F 🍻', [{ meta: '11:48 PM' }, { text: 'tulog na kayo? haha' }, ...(deleted ? [] : [{ me: true, text: '📷 Screenshot' }])],
  { av: '#e8742c', avTxt: '12', sub: '6 members', draft: deleted ? '' : 'Uy, si Carlo ba ’to? 😂|' });
const hotline = (g) => { g.fillStyle = lingrad(g, 0, 0, 0, H, [[0, '#1b2440'], [1, '#2e3a60']]); g.fillRect(0, 0, W, H); glow(g, 540, 700, 700, '#ffd89a', .22);
  text(g, '📵', 540, 470, 130); text(g, 'Bago ka mag-share,', 540, 650, 72, '#fff', { w: 800 }); text(g, 'isipin mo muna.', 540, 740, 72, '#fff', { w: 800 });
  text(g, 'May buhay, may pamilya,', 540, 860, 46, '#d8e0f0', { w: 600 }); text(g, 'may pinagdadaanan.', 540, 920, 46, '#d8e0f0', { w: 600 });
  rect(g, 120, 1040, 840, 300, 'rgba(255,255,255,.1)', 'rgba(255,255,255,.5)', 4, 36);
  text(g, 'Ang pagpapakalat ng', 540, 1120, 40, '#ffd89a', { w: 700 }); text(g, 'maseselang video ng iba', 540, 1172, 40, '#ffd89a', { w: 700 }); text(g, 'nang walang pahintulot ay krimen.', 540, 1224, 40, '#ffd89a', { w: 700 });
  text(g, 'RA 9995 · Anti-Photo and Video Voyeurism Act', 540, 1295, 30, '#d8e0f0', { w: 500 }); };
// world-space bits
const trophy = (x, y) => (g) => { rect(g, x - 40, y, 80, 30, '#6b4a2b', INK, 3); rect(g, x - 12, y - 50, 24, 50, '#e0b84a', INK, 3); g.beginPath(); g.moveTo(x - 60, y - 140); g.lineTo(x + 60, y - 140); g.quadraticCurveTo(x + 55, y - 50, x, y - 50); g.quadraticCurveTo(x - 55, y - 50, x - 60, y - 140); g.closePath(); g.fillStyle = '#f2c94c'; g.fill(); g.strokeStyle = INK; g.lineWidth = 4; g.stroke(); };
const mugW = (x, y) => (g) => { rect(g, x - 30, y - 70, 60, 70, '#fbfbf7', INK, 3, 6); text(g, '🏆', x, y - 36, 28); };
const coffee2 = (x, y) => (g) => { for (const dx of [-30, 30]) { rect(g, x + dx - 22, y - 60, 44, 60, '#f6e6d0', INK, 3, 5); rect(g, x + dx - 24, y - 68, 48, 12, '#fbfbf7', INK, 2, 3); } };
const tearW = (x, y) => (g) => ell(g, x, y, 10, 15, '#9fd0ff', INK, 2);
const sepia = { sepia: true };

export const SHOTS = {
  // ---------- SEQ 1 · HOOK ----------
  '1a': { set: 'bokeh', o: { seed: 3, stops: [[0, '#141a30'], [1, '#0b0f20']], cols: ['#1d9bf0', '#5fae6e', '#ffd27a'] }, cam: {},
    ui: [{ x: 300, y: 900, w: 470, rot: -.05, screen: workPost('award') }, { x: 790, y: 1050, w: 470, rot: .05, screen: xFeed('latenight.m', [{ text: 'Bagong upload mamaya 🔒 DM for rates.', meta: '2h', lock: true, l: 41 }]) }] },
  '1b': { set: 'office', o: { hh: 10, mm: 10 }, cam: { x: 0, y: -560, z: 1.1 }, chars: [
    { who: 'paoloW', x: -380, y: 160, s: 620, ex: 'worried', pose: 'phoneFace', hold: 'phone', look: 1 }, { who: 'carloW', x: 420, y: 60, s: 600, ex: 'happy', pose: 'wave', look: -1 } ] },

  // ---------- SEQ 2 · SI CARLO ----------
  '2a': { set: 'office', o: { hh: 7, mm: 2 }, cam: { x: 100, y: -560, z: 1.0 }, chars: [
    { who: 'carloW', x: 0, y: 120, s: 600, ex: 'happy', pose: 'hold', hold: 'cupR', look: 1 }, { who: 'paoloW', x: 650, y: 200, s: 620, ex: 'tired', look: -1 } ] },
  '2b': { set: 'office', o: { hh: 9, mm: 40 }, tint: '#6a70a8', cam: { x: -350, y: -560, z: 1.1 }, chars: [
    { who: 'cowork', x: -720, y: 120, s: 580, ex: 'worried', look: 1 }, { who: 'carloW', x: -380, y: 160, s: 600, ex: 'smile', pose: 'point', look: -1 } ] },
  '2c': { set: 'office', o: { hh: 3, mm: 0 }, cam: { x: 0, y: -560, z: .9 }, extra: trophy(-20, -720), chars: [
    { who: 'bossM', x: -420, y: 120, s: 620, ex: 'happy', pose: 'waveBoth', look: 1 }, { who: 'carloW', x: 0, y: 140, s: 600, ex: 'happy', pose: 'holdHigh', look: 0 },
    { who: 'jun', x: 420, y: 200, s: 600, ex: 'happy', pose: 'waveBoth', look: -1 }, { who: 'paoloW', x: 760, y: 260, s: 600, ex: 'neutral', look: -1 } ] },
  '2d': { set: 'bokeh', o: { seed: 5, cols: ['#ffd27a', '#5fb0e8'] }, cam: {}, ui: [{ x: 540, y: 960, w: 640, rot: .02, screen: workPost('grind') }] },
  '2e': { set: 'office', o: { hh: 4, mm: 20 }, cam: { x: -700, y: -520, z: 1.8 }, chars: [
    { who: 'paoloW', x: -700, y: 120, s: 620, ex: 'gossip', look: 1, pose: 'phoneFace', hold: 'phone' } ] },

  // ---------- SEQ 3 · ANG ALTER ----------
  '3a': { set: 'unit', o: { night: true, sofaX: 0, photo: false }, tint: '#6a70a8', cam: { x: 0, y: -440, z: 1.6 }, chars: [
    { who: 'paoloHome', x: 0, y: 60, s: 600, ex: 'tired', legs: 'sit', pose: 'phoneFace', hold: 'phone', look: .3 } ], lights: phoneGlow(60, -500, 260) },
  '3b': { set: 'bokeh', o: { seed: 7, stops: [[0, '#0b0f24'], [1, '#05070f']], cols: ['#1d9bf0', '#3a3f6a'] }, cam: {}, ui: [{ x: 540, y: 960, w: 660, rot: -.02, screen: xFeed('latenight.m', [
    { text: 'Late night ulit. 🌙 Bagong set mamaya, subscribers lang.', meta: '1h', img: true, l: 58 }]) }] },
  '3c': { set: 'bokeh', o: { seed: 7, stops: [[0, '#0b0f24'], [1, '#05070f']], cols: ['#1d9bf0'] }, cam: {}, overlay: (g) => { rect(g, 0, 0, W, H, '#05070f'); g.save(); g.translate(540, 960); g.rotate(-.02); rect(g, -500, -380, 1000, 760, '#222', '#555', 4, 30); g.beginPath(); g.roundRect(-500, -380, 1000, 760, 30); g.clip(); mugPic(g, -500 - 1000 * .1, -380 - 760 * .1, 1200, 912); g.restore(); } },
  '3d': { set: 'unit', o: { night: true, sofaX: 0, photo: false }, tint: '#6a70a8', cam: { x: 0, y: -440, z: 2.3 }, chars: [
    { who: 'paoloHome', x: 0, y: 60, s: 600, ex: 'shock', legs: 'sit', pose: 'phoneFace', hold: 'phone', look: 0 } ], lights: phoneGlow(60, -500, 300) },
  '3e': { set: 'bokeh', o: { seed: 9, stops: [[0, '#0b0f24'], [1, '#05070f']], cols: ['#1d9bf0', '#3a3f6a'] }, cam: {}, ui: [{ x: 540, y: 960, w: 660, rot: .02, screen: xFeed('latenight.m', [
    { text: 'Hindi ko ’to gusto. Pero kailangan.', meta: '2w', l: 4 }, { text: 'Dialysis ni Mama, tatlong beses isang linggo. Hindi sapat ang sweldo.', meta: '1w', l: 6 },
    { text: 'Walang nakakaalam. Sana walang makaalam.', meta: '3d', l: 2 }]) }] },
  '3f': { set: 'office', o: { hh: 12, mm: 30 }, ...sepia, cam: { x: 0, y: -520, z: 1.6 }, chars: [
    { who: 'carloW', x: 0, y: 120, s: 600, ex: 'worried', look: 0, pose: 'phoneEar', hold: 'phone' } ] },
  '3g': { set: 'office', o: { hh: 10, mm: 15 }, ...sepia, tint: '#5a6090', cam: { x: 400, y: -800, z: 1.2 }, chars: [
    { who: 'carloW', x: 220, y: -40, s: 560, ex: 'tired', look: 0, pose: 'touchUp' } ] },

  // ---------- SEQ 4 · ISANG PINDOT ----------
  '4a': { set: 'bokeh', o: { seed: 11, stops: [[0, '#141a30'], [1, '#0b0f20']], cols: ['#e8742c', '#5fb0e8'] }, cam: {}, ui: [{ x: 540, y: 960, w: 640, rot: -.02, screen: gcDraft(false) }] },
  '4b': { set: 'unit', o: { night: true, sofaX: 0, photo: false }, tint: '#6a70a8', cam: { x: 0, y: -440, z: 2.0 }, chars: [
    { who: 'paoloHome', x: 0, y: 60, s: 600, ex: 'worried', legs: 'sit', pose: 'phoneFace', hold: 'phone', look: 0 } ], lights: phoneGlow(60, -500, 260) },
  '4c': { set: 'bokeh', o: { seed: 13, stops: [[0, '#0b0f24'], [1, '#05070f']], cols: ['#1d9bf0', '#5fae6e'] }, cam: {}, ui: [{ x: 540, y: 960, w: 660, rot: .02, screen: SCREENS.msgr('Carlo', [{ meta: '12:04 AM' }, { me: true, text: 'Pare, gising ka pa?' }, { me: true, text: 'Kape tayo bukas? Libre ko. ☕' }, { me: true, text: 'May gusto lang akong sabihin. Walang masama, promise. 🤍' }], { av: '#3d6fa8', avTxt: 'C', sub: 'Active now' }) }] },
  '4d': { set: 'condo', o: { photo: false, hh: 12, mm: 10 }, cam: { x: 560, y: -600, z: 1.7 }, extra: tearW(610, -830), chars: [
    { who: 'carloHome', x: 560, y: -120, s: 600, ex: 'cry', legs: 'sit', pose: 'phoneFace', hold: 'phone', look: 0 } ], lights: phoneGlow(600, -560, 260) },

  // ---------- SEQ 5 · KAPE ----------
  '5a': { set: 'office', o: { hh: 9, mm: 5 }, cam: { x: -350, y: -560, z: 1.3 }, extra: mugW(-120, -180), chars: [
    { who: 'carloW', x: -560, y: 140, s: 600, ex: 'shock', look: 1 }, { who: 'paoloW', x: -100, y: 200, s: 620, ex: 'smile', pose: 'give', hold: 'cupR', look: -1 } ] },
  '5b': { set: 'rooftop', o: {}, cam: { x: 0, y: -560, z: 1.3 }, chars: [
    { who: 'paoloW', x: -250, y: 80, s: 620, ex: 'soft', pose: 'hold', hold: 'cupR', look: 1 }, { who: 'carloW', x: 220, y: 80, s: 600, ex: 'stunned', pose: 'hold', hold: 'cupR', look: -1 } ] },
  '5c': { set: 'rooftop', o: {}, cam: { x: 100, y: -560, z: 1.8 }, extra: tearW(250, -900), chars: [
    { who: 'carloW', x: 220, y: 80, s: 600, ex: 'cry', look: -1 }, { who: 'paoloW', x: -200, y: 80, s: 620, ex: 'soft', pose: 'pat', look: 1 } ] },
  '5d': { set: 'bokeh', o: { seed: 15, stops: [[0, '#141a30'], [1, '#0b0f20']], cols: ['#ffd27a', '#1d9bf0'] }, cam: {}, ui: [{ x: 540, y: 960, w: 660, rot: -.02, screen: xFeed('latenight.m', [
    { text: 'Huling post. Salamat sa taong hindi ako hinusgahan. 🤍 Paalam, alter.', meta: '5m', l: 1, c: 0 },
    { text: 'Bagong upload mamaya 🔒 DM for rates.', meta: '1mo', lock: true, l: 41, c: 3 }]) }] },

  // ---------- SEQ 6 · ANG ARAL ----------
  '6a': { set: 'rooftop', o: {}, cam: { x: 0, y: -560, z: .95 }, chars: [
    { who: 'jun', x: -650, y: 120, s: 600, ex: 'laughcry', look: 1 }, { who: 'paoloW', x: -220, y: 100, s: 620, ex: 'happy', pose: 'hold', hold: 'cupR', look: 1 },
    { who: 'carloW', x: 200, y: 100, s: 600, ex: 'laughcry', pose: 'hold', hold: 'cupR', look: -1 }, { who: 'cowork', x: 620, y: 120, s: 580, ex: 'happy', look: -1 } ] },
  '6b': { set: 'bokeh', o: {}, cam: {}, overlay: hotline },
};
export const ORDER = ['1a', '1b', '2a', '2b', '2c', '2d', '2e', '3a', '3b', '3c', '3d', '3e', '3f', '3g', '4a', '4b', '4c', '4d', '5a', '5b', '5c', '5d', '6a', '6b'];

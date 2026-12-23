// 20-second scenery + lighting showcase: ten sets, day → night, each with its own light (god rays, window shafts, practical lamps,
// candle flicker, fairy lights, neon, rain, moonlight, haze, dust and bokeh). 2 s per set, 0.3 s crossfades, slow camera moves.
import { W, H } from './gfx.js';
import { renderShot } from './main.js';
const cl = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const ease = t => { t = cl(t); return t < .5 ? 2 * t * t : 1 - (-2 * t + 2) ** 2 / 2; };
const lerp = (a, b, t) => a + (b - a) * t;
const REF = { x: 0, z: .8 };       // light positions are measured on stills at cam (0, y0, .8/.85); convert to world so they track the camera
const toWorld = (sx, sy, y0, z0) => [(sx - W / 2) / z0, (sy - H / 2) / z0 + y0];
const toScreen = ([wx, wy], c) => [W / 2 + (wx - c.x) * c.z, H / 2 + (wy - c.y) * c.z];
// ---- light helpers (screen space) ----
function glow(g, x, y, r, col, a) { const gr = g.createRadialGradient(x, y, 0, x, y, r); gr.addColorStop(0, `rgba(${col},${a})`); gr.addColorStop(.35, `rgba(${col},${a * .35})`); gr.addColorStop(1, `rgba(${col},0)`); g.fillStyle = gr; g.beginPath(); g.arc(x, y, r, 0, 7); g.fill(); }
function rays(g, x, y, a0, a1, n, len, col, a, sec, sway = .02) { for (let i = 0; i < n; i++) { const ang = lerp(a0, a1, n > 1 ? i / (n - 1) : .5) + Math.sin(sec * .7 + i * 1.3) * sway, w = .025 + (i % 3) * .015;
  const gr = g.createLinearGradient(x, y, x + Math.cos(ang) * len, y + Math.sin(ang) * len); gr.addColorStop(0, `rgba(${col},${a})`); gr.addColorStop(1, `rgba(${col},0)`); g.fillStyle = gr;
  g.beginPath(); g.moveTo(x, y); g.lineTo(x + Math.cos(ang - w) * len, y + Math.sin(ang - w) * len); g.lineTo(x + Math.cos(ang + w) * len, y + Math.sin(ang + w) * len); g.closePath(); g.fill(); } }
function shaft(g, pts, col, a) { const [x0, y0] = pts[0], [x2, y2] = pts[2]; const gr = g.createLinearGradient(x0, y0, x2, y2); gr.addColorStop(0, `rgba(${col},${a})`); gr.addColorStop(1, `rgba(${col},0)`); g.fillStyle = gr; g.beginPath(); pts.forEach(([x, y], i) => i ? g.lineTo(x, y) : g.moveTo(x, y)); g.closePath(); g.fill(); }
function motes(g, sec, n, col, box, a = .5, up = 25) { for (let i = 0; i < n; i++) { const r1 = (i * 0.618) % 1, r2 = (i * 0.414 + .3) % 1; const x = box[0] + r1 * box[2] + Math.sin(sec * .9 + i) * 18, y = box[1] + ((r2 * box[3] - sec * up * (.5 + r1)) % box[3] + box[3]) % box[3];
  glow(g, x, y, 5 + r2 * 9, col, a * (.4 + .6 * Math.abs(Math.sin(sec * 1.7 + i)))); } }
function grade(g, mode, col, a) { g.save(); g.globalCompositeOperation = mode; g.fillStyle = `rgba(${col},${a})`; g.fillRect(0, 0, W, H); g.restore(); }
function vgrad(g, stops) { const gr = g.createLinearGradient(0, 0, 0, H); for (const [o, c] of stops) gr.addColorStop(o, c); g.fillStyle = gr; g.fillRect(0, 0, W, H); }
const flick = (sec, i) => .82 + .1 * Math.sin(sec * 23 + i * 3) + .08 * Math.sin(sec * 41 + i * 7);
// ---- the ten sets ----
const S = [
  { set: 'kusinaJ', y0: -650, z0: .85, label: 'UMAGA · sinag sa bintana', cam: [{ x: -60, y: -650, z: .85 }, { x: 30, y: -640, z: .95 }],
    light(g, c, sec) { grade(g, 'soft-light', '255,236,200', .35);
      const [wx, wy] = toScreen(toWorld(160, 280, -650, .85), c), [lx, ly] = toScreen(toWorld(640, 90, -650, .85), c);
      g.save(); g.globalCompositeOperation = 'lighter';
      shaft(g, [[wx - 70, wy - 110], [wx + 80, wy - 80], [wx + 760, wy + 980], [wx + 260, wy + 1080]], '255,226,160', .34);
      shaft(g, [[wx - 40, wy - 40], [wx + 40, wy - 30], [wx + 520, wy + 1000], [wx + 330, wy + 1030]], '255,240,200', .22);
      glow(g, wx, wy, 330, '255,230,170', .45); glow(g, lx, ly + 40, 170, '255,214,140', .3);
      motes(g, sec, 30, '255,236,190', [wx, wy - 50, 700, 1100], .45, 12); g.restore(); } },
  { set: 'kalsada', y0: -650, z0: .8, label: 'TANGHALI · maaraw na kalye', cam: [{ x: 60, y: -660, z: .8 }, { x: -40, y: -650, z: .86 }],
    light(g, c, sec) { grade(g, 'soft-light', '255,220,170', .25); g.save(); g.globalCompositeOperation = 'lighter';
      glow(g, W * 1.02, -60, 800, '255,246,210', .32); rays(g, W * 1.02, -60, 1.75, 2.75, 9, 2300, '255,244,205', .07, sec);
      motes(g, sec, 18, '255,250,220', [0, 300, W, 1200], .25, 8); g.restore();
      g.save(); g.globalCompositeOperation = 'multiply'; vgrad(g, [[0, 'rgba(255,255,255,0)'], [.72, 'rgba(255,255,255,0)'], [1, 'rgba(120,90,140,.35)']]); g.restore(); } },
  { set: 'dagat', y0: -700, z0: .8, label: 'GOLDEN HOUR · paglubog ng araw', cam: [{ x: 0, y: -720, z: .8 }, { x: 40, y: -690, z: .9 }],
    light(g, c, sec) { g.save(); g.globalCompositeOperation = 'lighter'; const sx = 750, sy = 830;
      glow(g, sx, sy, 650, '255,170,80', .35); glow(g, sx, sy, 200, '255,236,180', .5); rays(g, sx, sy, 0, Math.PI * 2, 16, 1900, '255,200,120', .06, sec, .04);
      for (let i = 0; i < 70; i++) { const x = (i * 137) % W, y = 1000 + ((i * 53) % 300), tw = Math.max(0, Math.sin(sec * 6 + i * 2.1)); glow(g, x + Math.sin(sec + i) * 10, y, 10 + tw * 14, '255,230,170', .5 * tw * (1 - Math.abs(x - sx) / W)); }
      for (const [d, r, a] of [[.35, 70, .25], [.6, 120, .15], [.85, 40, .3]]) glow(g, sx + (W / 2 - sx) * 2 * d, sy + (H * .7 - sy) * 2 * d, r, '255,200,150', a); g.restore(); } },
  { set: 'rooftop', y0: -700, z0: .8, label: 'BLUE HOUR · ilaw ng siyudad', cam: [{ x: -50, y: -700, z: .8 }, { x: 50, y: -720, z: .88 }],
    light(g, c, sec) { grade(g, 'multiply', '120,120,200', .45); g.save(); g.globalCompositeOperation = 'lighter';
      vgrad(g, [[0, 'rgba(60,80,200,.35)'], [.35, 'rgba(255,120,160,.22)'], [.55, 'rgba(255,150,90,.12)'], [1, 'rgba(0,0,0,0)']]);
      for (let i = 0; i < 60; i++) { const x = (i * 211 + 40) % W, y = 120 + ((i * 97) % 900), on = Math.sin(sec * (1.5 + (i % 5)) + i) > -.3; if (on) glow(g, x, y, 16 + (i % 4) * 6, i % 3 ? '255,210,120' : '255,240,200', .55); }
      for (let i = 0; i < 40; i++) glow(g, (i * 311) % W, (i * 71) % 420, 3 + (i % 3), '255,255,255', .5 + .5 * Math.sin(sec * 3 + i)); g.restore(); } },
  { set: 'kapihanR', y0: -650, z0: .85, label: 'GABI · mainit na ilaw ng kapihan', cam: [{ x: 40, y: -640, z: .85 }, { x: -50, y: -660, z: .95 }],
    light(g, c, sec) { grade(g, 'multiply', '150,110,120', .4); g.save(); g.globalCompositeOperation = 'lighter';
      for (const [px, i] of [[230, 0], [790, 1]]) { const [x, y] = toScreen(toWorld(px, 60, -650, .85), c); shaft(g, [[x - 30, y + 20], [x + 30, y + 20], [x + 330, y + 1250], [x - 330, y + 1250]], '255,200,120', .18 * flick(sec, i)); glow(g, x, y + 30, 160, '255,220,150', .75 * flick(sec, i)); }
      glow(g, 950, 380, 260, '255,190,110', .25); motes(g, sec, 22, '255,220,170', [100, 200, 880, 1300], .28, 6); g.restore(); } },
  { set: 'kwartoJ', y0: -600, z0: .85, label: 'HATINGGABI · fairy lights', cam: [{ x: 0, y: -600, z: .85 }, { x: 60, y: -590, z: .95 }],
    light(g, c, sec) { grade(g, 'multiply', '50,55,140', .72); g.save(); g.globalCompositeOperation = 'lighter';
      for (let i = 0; i < 15; i++) { const [x, y] = toScreen(toWorld(30 + i * 72, 505 + Math.sin(i * .9) * 14, -600, .85), c); const tw = .6 + .4 * Math.sin(sec * 3 + i * 1.7); glow(g, x, y, 60, i % 2 ? '255,214,140' : '255,170,200', .6 * tw); glow(g, x, y, 14, '255,250,220', .9 * tw); }
      const [mx, my] = toScreen(toWorld(780, 430, -600, .85), c); glow(g, mx, my, 220, '170,190,255', .3); glow(g, 120, 1350, 420, '255,190,120', .3); g.restore(); } },
  { set: 'stopover', y0: -650, z0: .8, label: 'ULAN · neon sa gabi', rain: true, cam: [{ x: 60, y: -640, z: .8 }, { x: -30, y: -660, z: .88 }],
    light(g, c, sec) { grade(g, 'multiply', '90,110,170', .4); g.save(); g.globalCompositeOperation = 'lighter';
      const [lx, ly] = toScreen(toWorld(780, 430, -650, .8), c); glow(g, lx, ly, 360, '255,220,160', .55 * flick(sec, 2)); shaft(g, [[lx - 40, ly], [lx + 40, ly], [lx + 420, ly + 1300], [lx - 420, ly + 1300]], '255,220,170', .1);
      const [nx, ny] = toScreen(toWorld(800, 100, -650, .8), c); glow(g, nx, ny, 420, '255,60,80', .3 * (Math.sin(sec * 9) > -.8 ? 1 : .3));
      for (let i = 0; i < 26; i++) { const x = (i * 173) % W, y = 1500 + (i * 37) % 380, r = ((sec * 1.4 + i * .37) % 1); g.strokeStyle = `rgba(200,220,255,${.45 * (1 - r)})`; g.lineWidth = 3; g.beginPath(); g.ellipse(x, y, 10 + r * 60, (10 + r * 60) * .28, 0, 0, 7); g.stroke(); }
      vgrad(g, [[0, 'rgba(0,0,0,0)'], [.78, 'rgba(0,0,0,0)'], [1, 'rgba(255,90,110,.16)']]); g.restore(); } },
  { set: 'burolExt', y0: -650, z0: .8, label: 'LIWANAG NG BUWAN · kandila', cam: [{ x: 0, y: -640, z: .8 }, { x: 0, y: -680, z: .9 }],
    light(g, c, sec) { grade(g, 'multiply', '110,130,200', .38); g.save(); g.globalCompositeOperation = 'lighter';
      glow(g, 960, 230, 520, '190,210,255', .35); rays(g, 960, 230, 1.9, 2.6, 6, 1900, '200,220,255', .07, sec, .01);
      for (const [px, i] of [[195, 0], [870, 1]]) { const [x, y] = toScreen(toWorld(px, 1170, -650, .8), c); glow(g, x, y, 230, '255,190,100', .55 * flick(sec, i)); glow(g, x, y, 30, '255,245,200', .9 * flick(sec, i)); }
      for (let i = 0; i < 13; i++) { const [x, y] = toScreen(toWorld(20 + i * 85, 620 + Math.sin(i * 1.4) * 10, -650, .8), c); glow(g, x, y, 40, '255,220,150', .45 + .2 * Math.sin(sec * 2 + i)); } g.restore(); } },
  { set: 'simbahan', y0: -700, z0: .8, label: 'BANAL NA LIWANAG · simbahan', cam: [{ x: 0, y: -760, z: .8 }, { x: 0, y: -700, z: .9 }],
    light(g, c, sec) { g.save(); g.globalCompositeOperation = 'lighter'; const [x, y] = toScreen(toWorld(540, -80, -700, .8), c);
      rays(g, x, y, 1.1, 2.05, 9, 2300, '255,230,170', .1, sec, .015); glow(g, x, y + 200, 600, '255,220,150', .35);
      for (const [px, i] of [[230, 0], [850, 1]]) { const [cx, cy] = toScreen(toWorld(px, 150, -700, .8), c); glow(g, cx, cy, 150, '255,200,110', .6 * flick(sec, i)); }
      motes(g, sec, 30, '255,236,190', [150, 0, 780, 1400], .35, 10); g.restore(); } },
  { set: 'simbaExt', y0: -650, z0: .8, label: 'SIMBANG GABI · mainit na pinto', cam: [{ x: 0, y: -620, z: .8 }, { x: 0, y: -660, z: 1.0 }],
    light(g, c, sec) { grade(g, 'multiply', '90,90,160', .5); g.save(); g.globalCompositeOperation = 'lighter';
      const [dx, dy] = toScreen(toWorld(540, 900, -650, .8), c); glow(g, dx, dy, 650, '255,190,100', .5); rays(g, dx, dy, 0, Math.PI * 2, 18, 1500, '255,210,140', .07, sec, .03);
      shaft(g, [[dx - 190, dy + 300], [dx + 190, dy + 300], [dx + 420, H + 100], [dx - 420, H + 100]], '255,200,120', .25);
      for (let i = 0; i < 13; i++) { const [x, y] = toScreen(toWorld(20 + i * 85, 755 + Math.sin(i * 1.2) * 8, -650, .8), c); glow(g, x, y, 42, '255,225,150', .55 + .25 * Math.sin(sec * 2.5 + i)); }
      for (let i = 0; i < 40; i++) glow(g, (i * 263) % W, (i * 59) % 500, 3 + (i % 3), '255,255,255', .4 + .4 * Math.sin(sec * 2 + i)); g.restore(); } },
];
const D = 2.0, X = .3;
const off = [0, 1].map(() => { const c = document.createElement('canvas'); c.width = W; c.height = H; return c; });
async function renderScene(i, sec, cv) { const s = S[i], u = cl((sec - i * D) / D), e = ease(u * .95 + .025); const cam = { x: lerp(s.cam[0].x, s.cam[1].x, e), y: lerp(s.cam[0].y, s.cam[1].y, e), z: lerp(s.cam[0].z, s.cam[1].z, e) };
  const g = cv.getContext('2d'); await renderShot(g, { set: s.set, cam, chars: [], rain: s.rain, rainSeed: 9 + Math.floor(sec * 15), vignette: .5 }); s.light(g, cam, sec); }
function label(g, txt, a) { g.save(); g.globalAlpha = a; g.font = '900 44px Inter'; g.textAlign = 'center'; const w = g.measureText(txt).width + 80;
  g.fillStyle = 'rgba(10,15,30,.68)'; g.beginPath(); g.roundRect(W / 2 - w / 2, H - 250, w, 84, 42); g.fill(); g.fillStyle = '#ffd54a'; g.fillText(txt, W / 2, H - 194); g.restore(); }
window.frame = async (sec) => {
  const g = document.getElementById('c').getContext('2d'); const i = Math.min(S.length - 1, Math.floor(sec / D)); const local = sec - i * D;
  await renderScene(i, sec, off[0]); g.drawImage(off[0], 0, 0);
  if (local > D - X && i < S.length - 1) { await renderScene(i + 1, sec, off[1]); g.globalAlpha = ease((local - (D - X)) / X); g.drawImage(off[1], 0, 0); g.globalAlpha = 1; }
  label(g, S[i].label, cl(local / .2) * cl((D - X - local) / .15 + (i === S.length - 1 ? 9 : 0)));
  if (sec < .4) { g.fillStyle = `rgba(0,0,0,${1 - sec / .4})`; g.fillRect(0, 0, W, H); }
  if (sec > 19.2) { g.fillStyle = `rgba(0,0,0,${(sec - 19.2) / .8})`; g.fillRect(0, 0, W, H); }
  return g.canvas.toDataURL('image/jpeg', .9);
};
(async () => { await document.fonts.load('900 40px Inter'); window.DONE = true; })();

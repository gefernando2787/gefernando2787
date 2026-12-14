// "Noong unang Pasko" 3x3 collage (2160x2160): eight 2D panels with the page's cast + a Tagalog quote in the middle.
// Each panel is a 1080x1920 frame from the storyboard engine (images_alter/2d), cropped to a 1080x1080 square.
import { W, H, INK, rect, circ, ell, line, poly, glow, lingrad, radgrad, text, rng } from '../images_alter/2d/gfx.js';
import { withCam } from '../images_alter/2d/sets.js';
import { renderShot } from '../images_alter/2d/main.js';

const P = 720, GAP = 10, OUT = 3 * P;
const headY = (c) => c.y - c.s * (c.kid === false ? .804 : .776), headR = (c) => c.s * (c.kid === false ? .19 : .217);
// santa hat on a character's head (world space)
const hat = (c, tilt = -.15) => (g) => { const x = c.x, y = headY(c) - headR(c) * .55, r = headR(c); g.save(); g.translate(x, y); g.rotate(tilt);
  poly(g, [[-r * .95, 0], [r * .95, 0], [r * .35, -r * 1.1], [r * 1.25, -r * .55]], '#d63031', INK, 6); circ(g, r * 1.3, -r * .5, r * .22, '#fbfbf7', INK, 5);
  rect(g, -r * 1.05, -r * .12, r * 2.1, r * .34, '#fbfbf7', INK, 6, r * .17); g.restore(); };
// sparkler (lusis) with a burst of sparks
const lusis = (x, y, len = 160, seed = 1) => (g) => { line(g, x, y, x + len * .25, y - len, '#7a7a80', 6); const sx = x + len * .25, sy = y - len, r = rng(seed);
  glow(g, sx, sy, 160, '#ffd27a', .9); for (let i = 0; i < 46; i++) { const a = r() * 6.28, d = 30 + r() * 110; g.strokeStyle = r() < .5 ? '#fff2b0' : '#ffd23a'; g.lineWidth = 4; g.beginPath(); g.moveTo(sx + Math.cos(a) * d * .3, sy + Math.sin(a) * d * .3); g.lineTo(sx + Math.cos(a) * d, sy + Math.sin(a) * d); g.stroke(); }
  circ(g, sx, sy, 16, '#fffbe0'); };
const gift = (x, y, w, h, col, rib = '#f2c94c') => (g) => { rect(g, x - w / 2, y - h, w, h, col, INK, 5, 4); rect(g, x - w * .08, y - h, w * .16, h, rib, INK, 3); rect(g, x - w / 2, y - h * .62, w, h * .14, rib, INK, 3);
  ell(g, x - w * .16, y - h - 18, w * .16, 18, rib, INK, 3); ell(g, x + w * .16, y - h - 18, w * .16, 18, rib, INK, 3); };
// parol (star lantern inside a ring)
function parol(g, x, y, r, c1, c2, seed) { const q = rng(seed); glow(g, x, y, r * 1.8, c1, .5); circ(g, x, y, r, '#2a1c14', INK, 6); circ(g, x, y, r * .9, c2, INK, 3);
  for (let i = 0; i < 16; i++) { const a = i * Math.PI / 8; circ(g, x + Math.cos(a) * r * .8, y + Math.sin(a) * r * .8, r * .07, '#fff2b0'); }
  const st = []; for (let k = 0; k < 10; k++) { const a = -Math.PI / 2 + k * Math.PI / 5, d = k % 2 ? r * .3 : r * .7; st.push([x + Math.cos(a) * d, y + Math.sin(a) * d]); } poly(g, st, c1, INK, 5);
  circ(g, x, y, r * .16, '#fffbe0', INK, 3); g.save(); g.globalCompositeOperation = 'lighter'; g.fillStyle = radgrad(g, x, y, r, [[0, 'rgba(255,240,180,.55)'], [1, 'rgba(255,200,80,0)']]); g.fillRect(x - r, y - r, 2 * r, 2 * r); g.restore(); }

const K = (who, x, y, s, o = {}) => ({ who, x, y, s, kid: !['carla', 'pao', 'jana', 'migs', 'jm', 'trish'].includes(who), ...o });
const PANELS = [
  { // 1 Simbang Gabi: lit church facade, Carla and Pao walking in
    set: null, cam: { x: 0, y: -1550, z: .36 },
    under: (g) => { g.fillStyle = lingrad(g, 0, -3000, 0, 0, [[0, '#0a1028'], [1, '#2a2f55']]); g.fillRect(-3000, -3500, 6000, 3600); const r = rng(4); for (let i = 0; i < 60; i++) circ(g, -1400 + r() * 2800, -3000 + r() * 1300, 3, '#fff');
      rect(g, -900, -2200, 1800, 2200, '#e9dcbc', INK, 8); for (const x of [-1300, 900]) { rect(g, x, -2900, 400, 2900, '#e2d2ae', INK, 8); poly(g, [[x - 20, -2900], [x + 420, -2900], [x + 200, -3250]], '#d6c49c', INK, 8); line(g, x + 200, -3250, x + 200, -3420, INK, 10); line(g, x + 140, -3360, x + 260, -3360, INK, 10); }
      poly(g, [[-950, -2200], [950, -2200], [0, -2850]], '#e2d2ae', INK, 8); line(g, 0, -2850, 0, -3050, INK, 10); line(g, -70, -2970, 70, -2970, INK, 10); circ(g, 0, -2380, 170, '#fff3d0', INK, 6);
      g.beginPath(); g.moveTo(-300, 0); g.lineTo(-300, -900); g.arc(0, -900, 300, Math.PI, 0); g.lineTo(300, 0); g.closePath(); g.fillStyle = '#ffcf7a'; g.fill(); g.strokeStyle = INK; g.lineWidth = 8; g.stroke();
      for (const x of [-650, 650, -1100, 1100]) { g.beginPath(); g.moveTo(x - 80, -1300); g.lineTo(x - 80, -1700); g.arc(x, -1700, 80, Math.PI, 0); g.lineTo(x + 80, -1300); g.closePath(); g.fillStyle = '#ffd98a'; g.fill(); g.stroke(); }
      rect(g, -3000, 0, 6000, 600, '#3a3a48'); },
    lights: (g) => { const pts = []; for (let x = -1300; x <= 1300; x += 60) pts.push([x, -2190 - Math.sin((x + 1300) / 2600 * Math.PI) * 40]);
      for (const [x, y] of [[-1300, -2900], [-900, -2900], [900, -2900], [1300, -2900]]) for (let yy = y; yy < 0; yy += 70) pts.push([x, yy]);
      for (let k = 0; k <= 20; k++) { pts.push([-950 + k * 47.5, -2200 - k * 32.5]); pts.push([950 - k * 47.5, -2200 - k * 32.5]); }
      for (const [x, y] of pts) { glow(g, x, y, 34, '#ffd27a', .7); circ(g, x, y, 7, '#fff2b0'); } glow(g, 0, -600, 700, '#ffb84a', .45); },
    chars: [K('pao', -230, 60, 900, { ex: 'happy', legs: 'walk', look: 1 }), K('carla', 230, 60, 850, { ex: 'happy', legs: 'walk', look: -1 }), K('neighbor1', -950, -60, 620, { ex: 'smile', legs: 'walk' }), K('neighbor2', 950, -80, 600, { ex: 'smile', legs: 'walk', flip: true })],
  },
  { // 2 the tree and the gifts
    set: 'salaFam', o: { year: 1998, era: 'old', parol: false, rocker: false, tripod: false, wallPhotos: 0 }, cam: { x: -1500, y: -560, z: .75 },
    props: [gift(-1800, 0, 260, 200, '#d63031'), gift(-1520, 30, 200, 260, '#3f9f5a', '#d63031'), gift(-1260, 10, 280, 160, '#2f6fd6'), gift(-1660, 140, 180, 130, '#f2c94c', '#d63031'), gift(-1350, 170, 220, 150, '#e05a7a')],
  },
  { // 3 the barkada, grinning
    set: 'street', o: {}, cam: { x: 0, y: -340, z: .72 },
    chars: [K('maraKid', -560, 160, 620, { ex: 'happy', look: 1 }), K('piaKid', -200, 120, 620, { ex: 'laughcry', pose: 'handMouth', look: 1 }), K('migo', 180, 160, 640, { ex: 'wacky', look: -1 }), K('benKid', 560, 200, 660, { ex: 'happy', pose: 'waveBoth', look: -1 })],
  },
  null, // 4 tansan at barya (drawn flat)
  null, // 5 quote
  { // 6 parol market at night, JM and Trish looking up
    set: null, cam: { x: 0, y: -900, z: .62 },
    under: (g) => { g.fillStyle = '#120c14'; g.fillRect(-3000, -3500, 6000, 3600); rect(g, -3000, 0, 6000, 600, '#2a2028');
      const r = rng(11), cols = [['#ff6b3d', '#ffd23a'], ['#e0245e', '#ffb3c6'], ['#2fbf71', '#ffd23a'], ['#ffb02e', '#ff4d4d'], ['#3d8bff', '#ffd23a']];
      const spots = [[-560, -1450, 260], [420, -1500, 300], [-60, -1000, 200], [760, -900, 190], [-760, -850, 180], [100, -1750, 150], [-820, -1720, 140], [860, -1680, 150]];
      spots.forEach(([x, y, s], i) => parol(g, x, y, s, ...cols[i % cols.length], i + 3)); },
    chars: [K('jm', -230, 200, 820, { ex: 'stunned', look: 1, pose: 'point' }), K('trish', 230, 220, 770, { ex: 'happy', look: -1, pose: 'handChest' })],
  },
  { // 7 lusis
    set: null, cam: { x: 0, y: -430, z: 1.15 },
    under: (g) => { g.fillStyle = '#0e0d14'; g.fillRect(-3000, -3500, 6000, 3600); const r = rng(5); for (let i = 0; i < 40; i++) circ(g, -1500 + r() * 3000, -2400 + r() * 1800, 3, '#fff6c0'); },
    chars: [K('ella', -200, 120, 660, { ex: 'laughcry', pose: 'waveBoth', look: 1 }), K('migo', 230, 160, 560, { ex: 'happy', pose: 'waveBoth', look: -1 })],
    extra: [],
  },
  { // 8 caroling with santa hats and a tansan tambourine
    set: 'street', o: { night: true }, tint: '#9aa0d0', cam: { x: 0, y: -360, z: .72 },
    chars: [K('joyKid', -560, 140, 600, { ex: 'shout', pose: 'reachUp', look: 1 }), K('benKid', -190, 180, 640, { ex: 'happy', pose: 'handChest', look: 1 }), K('piaKid', 190, 160, 620, { ex: 'shout', pose: 'waveBoth', look: -1 }), K('kidBoy', 560, 200, 600, { ex: 'happy', pose: 'hold', look: -1 })],
  },
  { // 9 opening gifts on the floor
    set: 'salaFam', o: { year: 1998, era: 'old', rocker: false, tripod: false, wallPhotos: 0 }, cam: { x: -650, y: -330, z: 1.05 },
    chars: [K('piaKid', -900, 160, 520, { ex: 'happy', legs: 'sit', pose: 'waveBoth', look: 1 }), K('migo', -420, 200, 520, { ex: 'wacky', legs: 'sit', pose: 'waveBoth', look: -1 }), K('maraKid', -650, 60, 500, { ex: 'laughcry', legs: 'sit', pose: 'handMouth' })],
    props: [gift(-1180, 230, 180, 120, '#d63031'), gift(-250, 260, 160, 110, '#3f9f5a', '#d63031')],
    extraFn: (g) => { const r = rng(9); for (let i = 0; i < 9; i++) { const x = -1300 + r() * 1200, y = 160 + r() * 140; g.save(); g.translate(x, y); g.rotate(r() * 3); poly(g, [[-50, -20], [60, -30], [40, 30], [-40, 20]], ['#d63031', '#2f6fd6', '#f2c94c', '#3f9f5a'][i % 4], INK, 3); g.restore(); } },
  },
];
// panel 7: sparklers in the raised hands
{ const p = PANELS[6]; p.extra = p.chars.flatMap((c, i) => [lusis(c.x - c.s * .36, c.y - c.s * .66, c.s * .3, i * 2 + 1), lusis(c.x + c.s * .3, c.y - c.s * .66, c.s * .28, i * 2 + 2)]); }
// panel 8: santa hats + tambourine
{ const p = PANELS[7]; p.extra = [...p.chars.map((c, i) => hat(c, i % 2 ? .15 : -.15)), (g) => { const c = p.chars[3], x = c.x + 170, y = c.y - c.s * .52; circ(g, x, y, 80, null, INK, 10); for (let i = 0; i < 8; i++) { const a = i * Math.PI / 4; circ(g, x + Math.cos(a) * 80, y + Math.sin(a) * 80, 24, '#c9c9d0', INK, 4); } }]; }

function tansanPanel(g, x0, y0) {
  g.save(); g.beginPath(); g.rect(x0, y0, P, P); g.clip(); g.translate(x0, y0); const s = P / 720;
  g.fillStyle = lingrad(g, 0, 0, 0, P, [[0, '#8a5a34'], [1, '#5e3a20']]); g.fillRect(0, 0, P, P); for (let y = 0; y < P; y += 60 * s) line(g, 0, y, P, y + 20, 'rgba(0,0,0,.15)', 3);
  const cap = (x, y, r, col, rot = 0) => { g.save(); g.translate(x * s, y * s); g.rotate(rot); const pts = []; for (let i = 0; i < 42; i++) { const a = i * Math.PI / 21, d = (i % 2 ? .9 : 1) * r * s; pts.push([Math.cos(a) * d, Math.sin(a) * d]); }
    poly(g, pts, '#c8ccd4', INK, 5); circ(g, 0, 0, r * .78 * s, col, INK, 4); circ(g, 0, 0, r * .5 * s, null, 'rgba(255,255,255,.55)', 6); g.restore(); };
  const coin = (x, y, r, col, label) => { ell(g, x * s, y * s + 10, r * s, r * .3 * s, 'rgba(0,0,0,.25)'); circ(g, x * s, y * s, r * s, col, INK, 5); circ(g, x * s, y * s, r * .8 * s, null, 'rgba(0,0,0,.25)', 3); if (label) text(g, label, x * s, y * s, r * .55 * s, 'rgba(60,40,10,.75)', { w: 900 }); };
  coin(130, 120, 85, '#d9b04a', '25¢'); coin(300, 90, 70, '#c9a24a', '1'); coin(560, 140, 90, '#d9b04a', '5'); coin(630, 330, 60, '#b8b8c0', '10¢'); coin(90, 420, 70, '#c9a24a', '1');
  cap(300, 380, 140, '#d63031', .2); cap(500, 520, 120, '#2f6fd6', -.4); cap(180, 600, 110, '#f2c94c', .7); cap(470, 260, 90, '#3f9f5a', 1.1);
  line(g, 0, 380 * s, 620 * s, 470 * s, '#9a9aa4', 10); line(g, 0, 380 * s, 620 * s, 470 * s, INK, 3);   // the wire of a tansan tambourine
  g.restore();
}
function quotePanel(g, x0, y0) {
  rect(g, x0, y0, P, P, '#fffdf7'); g.save(); g.fillStyle = INK; g.textAlign = 'center'; g.textBaseline = 'middle';
  const L = [['Noon, kaunti lang', 60], ['ang meron tayo…', 60], ['pero ang Pasko,', 66], ['ramdam na ramdam.', 66]];
  L.forEach(([t, s], i) => { g.font = `700 ${s}px Fredoka`; g.fillStyle = i >= 2 ? '#b3261e' : INK; g.fillText(t, x0 + P / 2, y0 + 200 + i * 92); });
  g.font = '400 40px Pacifico'; g.fillStyle = '#555'; g.fillText('🎄', x0 + P / 2, y0 + P - 90); g.restore();
}

async function run() {
  for (const f of ['700 40px Fredoka', '400 40px Pacifico', '800 40px Inter']) await document.fonts.load(f);
  const g = document.getElementById('c').getContext('2d'); g.fillStyle = INK; g.fillRect(0, 0, OUT, OUT);
  const tmp = document.createElement('canvas'); tmp.width = W; tmp.height = H; const tg = tmp.getContext('2d');
  for (let i = 0; i < 9; i++) {
    const x0 = (i % 3) * P, y0 = Math.floor(i / 3) * P, p = PANELS[i];
    if (i === 3) { tansanPanel(g, x0, y0); continue; }
    if (i === 4) { quotePanel(g, x0, y0); continue; }
    const sh = { set: p.set, o: p.o || {}, cam: p.cam, tint: p.tint, chars: p.chars || [], vignette: .35,
      under: p.under, props: (p.props || []).map(d => ({ y: 0, d })), lights: p.lights,
      extra: (gg, cam) => { for (const e of p.extra || []) e(gg); if (p.extraFn) p.extraFn(gg); } };
    await renderShot(tg, sh);
    g.drawImage(tmp, 0, 420, W, W, x0, y0, P, P);   // square centred on cam.y
  }
  // panel borders
  for (let k = 0; k <= 3; k++) { rect(g, k * P - GAP / 2, 0, GAP, OUT, INK); rect(g, 0, k * P - GAP / 2, OUT, GAP, INK); }
  window.DONE = true;
}
run().catch(e => { document.title = 'ERR ' + e.message; console.error(e); window.DONE = 'err'; });

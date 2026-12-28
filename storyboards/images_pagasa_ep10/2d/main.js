// Renders one storyboard frame: ?shot=<id>. Layers: set background → characters (sorted by depth) → set foreground
// → extras → mood tint → lights (additive) → screen-space UI → vignette/grain → sepia for flashbacks.
import { W, H, WIDE, CAST, circ, ell, drawChar, finish, glow, phoneUI } from './gfx.js';
import { SETS, withCam } from './sets.js';
import { SHOTS } from './shots.js';
import { animShot } from './anim.js';

const WETX = new Set(['cry', 'sob', 'laughcry', 'closedSad']);
function drops(g, c) {   // animated falling tear drops (never streams)
  if (!WETX.has(c.ex) || c._sec == null) return; const sp = typeof c.who === 'string' ? CAST[c.who] : c.who, kid = !!sp.kid, R = kid ? 96 : 100, L = kid ? 118 : 160, ry = kid ? 78 : 95, k = c.s / (L + ry * 2 + R * 1.75);
  const drop = c.legs === 'sit' ? L * .5 : c.legs === 'kneel' ? L * .78 : 0, hy = -(L + ry) + drop - ry - R * .72 + (c.headDy || 0), lk = (c.look || 0) * R * .12;
  g.save(); g.translate(c.x, c.y); g.scale(k, k); for (const [e, o] of [[-.34, 0], [.34, .45]]) { const p = (c._sec * .8 + o) % 1, x = e * R + lk + (e < 0 ? -6 : 6) * p, y = hy + R * (.34 + p * p * 1.25); g.globalAlpha = p > .8 ? (1 - p) * 5 : 1; ell(g, x, y, R * .05, R * .075, '#a8dcf6', '#1b1410', 3.4); circ(g, x - 1.6, y - 2.4, 2, '#fff'); } g.restore(); }
function drawCharB(g, c) { if (c.from != null && c._sec != null) { const k = (c._sec - c.from) / .3; if (k <= 0) return; if (k < 1) { g.save(); g.globalAlpha = k; drawCharC(g, c); g.restore(); return; } } drawCharC(g, c); drops(g, c); }   // from: second the character steps in
function drawCharC(g, c) {
  if (!c._breath) return drawChar(g, c);
  g.save(); g.translate(c.x, c.y); g.scale(1 - c._breath * .5, 1 + c._breath); g.translate(-c.x, -c.y); drawChar(g, c); g.restore();
}

export async function renderShot(g, sh) {
  const cam0 = { x: 0, y: -420, z: 1, ...(sh.cam || {}) }; const cam = { ...cam0, z: cam0.z * (WIDE ? .66 : 1) };
  g.setTransform(1, 0, 0, 1, 0, 0); g.save(); g.fillStyle = '#000'; g.fillRect(0, 0, W, H); g.restore();
  const set = SETS[sh.set]; const o = sh.o || {};
  if (set) set.bg(g, cam, o);
  if ((WIDE || sh.profile) && sh.dof) softBg(g, sh.dof);
  withCam(g, cam, 1, () => {
    if (sh.under) sh.under(g, cam);
    // characters and set props share one depth sort (larger y = nearer the camera)
    const items = [...(sh.chars || []).map(c => ({ y: c.z ?? c.y, d: () => drawCharB(g, c) })), ...((set && set.props) ? set.props(g, o) : []), ...(sh.props || []).map(p => ({ y: p.y, d: () => p.d(g, o.sec || 0) }))];
    items.sort((a, b) => a.y - b.y); for (const it of items) it.d();
    if (set && set.fg) set.fg(g, cam, o);
    if (sh.extra) sh.extra(g, cam, o);
  });
  // out-of-focus foreground layer (over-the-shoulder heads, door frames, plants): nearer than the scene, so it moves faster
  if (WIDE && sh.set === 'brgy' && ['night', 'storm', 'dusk'].includes(o.time) && !o.flood && !sh.noBars) wet(g, cam, o.sec || 0);
  if (sh.key) { const [kx, ky, kr, ka] = sh.key; g.save(); g.globalCompositeOperation = 'multiply'; const gr = g.createRadialGradient(kx * W, ky * H, kr * W * .35, kx * W, ky * H, kr * W); gr.addColorStop(0, 'rgba(255,255,255,1)'); const v = Math.round(255 * (1 - ka)); gr.addColorStop(1, `rgb(${v},${v},${Math.min(255, v + 14)})`); g.fillStyle = gr; g.fillRect(0, 0, W, H); g.restore(); }
  if (sh.fore) { const q = 1 / 7; fg2.setTransform(1, 0, 0, 1, 0, 0); fg2.clearRect(0, 0, foreC.width, foreC.height); fg2.setTransform(q, 0, 0, q, 0, 0); sh.fore(fg2, o.sec || 0, sh._t ?? .7); g.save(); g.setTransform(1, 0, 0, 1, 0, 0); g.imageSmoothingQuality = 'high'; g.drawImage(foreC, 0, 0, foreC.width * 7, foreC.height * 7); g.restore(); } // out-of-focus foreground, screen space
  finish(g, { tint: (o.patay && (o.sec || 0) > o.patay ? '#66789c' : sh.tint) ?? (sh.set === 'brgy' ? BT[o.time || 'day'] : set?.tint), warm: sh.warm, vignette: -1, grain: 0 });
  if (set && set.lights) set.lights(g, cam, o);
  if (sh.lights) withCam(g, cam, 1, () => sh.lights(g, cam, o));
  if (sh.ui) for (const u of sh.ui) phoneUI(g, u.x, u.y, u.w, u.rot, u.screen, u);
  if (sh.overlay) sh.overlay(g);
  if (sh.set !== 'none' || sh.warmInsert) finish(g, { rain: sh.rain, rainSeed: sh.rainSeed, dust: sh.dust, vignette: sh.vignette ?? .55, grain: sh.sepia ? .3 : .26 });
  if (sh.set !== 'none' || sh.warmInsert) film(g, sh); 
  if (sh.post) sh.post(g, sh.o?.sec || 0, sh._t ?? 1);
  if (sh.sepia) { const c2 = document.createElement('canvas'); c2.width = W; c2.height = H; const g2 = c2.getContext('2d'); g2.filter = 'sepia(.85) contrast(1.05) brightness(1.04)'; g2.drawImage(g.canvas, 0, 0); g.clearRect(0, 0, W, H); g.drawImage(c2, 0, 0); }
  if (!sh.noBars) bars(g);
}

const BT = { day: '#fff4e2', gold: '#ffe6c0', dusk: '#c49ab4', night: '#7f8fcc', storm: '#95a9b9', dawn: '#ffe2d0' };
// ---- the film look: bloom, teal shadows / amber highlights, anamorphic streaks, lightning, gate weave, cinema bars ----
const foreC = document.createElement('canvas'); foreC.width = Math.ceil(W / 7); foreC.height = Math.ceil(H / 7); const fg2 = foreC.getContext('2d');
const small = document.createElement('canvas'); small.width = W / 4; small.height = H / 4; const sg = small.getContext('2d');
export const BAR = WIDE ? 131 : 150;
// shallow focus: the set goes soft, the people stay sharp
const df = document.createElement('canvas'); df.width = W / 2; df.height = H / 2; const dg = df.getContext('2d');
function softBg(g, px) { dg.filter = `blur(${px / 2}px)`; dg.drawImage(g.canvas, 0, 0, df.width, df.height); dg.filter = 'none'; g.save(); g.setTransform(1, 0, 0, 1, 0, 0); g.drawImage(df, 0, 0, W, H); g.restore(); }
// wet asphalt: the scene mirrored under the feet, rippling
function wet(g, cam, sec) { const y0 = H / 2 + (372 - cam.y) * cam.z, h = H - y0; if (h < 24) return; dg.filter = 'blur(2.5px)'; dg.drawImage(g.canvas, 0, 0, df.width, df.height); dg.filter = 'none'; g.save(); g.setTransform(1, 0, 0, 1, 0, 0); g.beginPath(); g.rect(0, y0, W, h); g.clip(); g.globalAlpha = .34; g.globalCompositeOperation = 'screen';
  for (let y = 0; y < h; y += 8) { const sy = (y0 - y - 8) / 2; if (sy < 0) break; g.drawImage(df, 0, sy, df.width, 4, Math.sin(y * .09 + sec * 3) * (2 + y * .02), y0 + y, W, 8); } g.restore(); }
function film(g, sh) {
  sg.filter = 'brightness(.8) contrast(2.3) blur(4.3px)'; sg.clearRect(0, 0, small.width, small.height); sg.drawImage(g.canvas, 0, 0, small.width, small.height); sg.filter = 'none';
  g.save(); g.globalCompositeOperation = 'screen'; g.globalAlpha = .3; g.drawImage(small, 0, 0, W, H); g.restore();
  const cold = sh.look === 'cold', sec = sh.o?.sec || 0;
  g.save(); g.globalCompositeOperation = 'soft-light'; g.fillStyle = cold ? 'rgba(40,110,150,.42)' : 'rgba(255,170,90,.34)'; g.fillRect(0, 0, W, H);
  g.globalCompositeOperation = 'lighten'; g.fillStyle = cold ? 'rgb(10,22,34)' : 'rgb(20,20,30)'; g.fillRect(0, 0, W, H);          // lifted, slightly blue blacks
  g.globalCompositeOperation = 'multiply'; g.fillStyle = cold ? 'rgb(222,238,250)' : 'rgb(255,242,222)'; g.fillRect(0, 0, W, H); g.restore();
  if (sh.streak) { const [sx, sy, a] = sh.streak, x = sx * W, y = sy * H; g.save(); g.globalCompositeOperation = 'lighter'; const gr = g.createLinearGradient(x - W * .8, 0, x + W * .8, 0); gr.addColorStop(0, 'rgba(90,160,255,0)'); gr.addColorStop(.5, `rgba(190,220,255,${a})`); gr.addColorStop(1, 'rgba(90,160,255,0)'); g.fillStyle = gr; g.fillRect(0, y - 3, W, 6); g.globalAlpha = .35; g.fillRect(0, y - 12, W, 24); g.restore(); }
  for (const b of sh.bolt || []) { const d = sec - b; if (d >= 0 && d < .5) { const a = d < .06 ? .85 : d < .12 ? .15 : d < .18 ? .6 : (.5 - d) * .9; g.save(); g.globalCompositeOperation = 'screen'; g.fillStyle = `rgba(200,220,255,${a})`; g.fillRect(0, 0, W, H); g.restore(); } }
}
function bars(g) { g.setTransform(1, 0, 0, 1, 0, 0); g.fillStyle = '#000'; g.fillRect(0, 0, W, BAR); g.fillRect(0, H - BAR, W, BAR); }

const MIX = .4, mixC = document.createElement('canvas'); mixC.width = W; mixC.height = H;
// video mode: window.frame(id, t, sec) renders one animated frame and returns a JPEG data URL
window.frame = async (id, t, sec) => {
  const g = document.getElementById('c').getContext('2d'); const sh = SHOTS[id];
  if (sh.split) {
    const tmp = document.createElement('canvas'); tmp.width = W; tmp.height = H; const tg = tmp.getContext('2d');
    for (let i = 0; i < sh.split.length; i++) { const k = sh.split[i]; await renderShot(tg, animShot(SHOTS[k], k, t, sec)); g.drawImage(tmp, 0, H * .25, W, H / 2, 0, i * H / 2, W, H / 2); }
    g.fillStyle = 'rgba(255,255,255,.9)'; g.fillRect(0, H / 2 - 2, W, 4);
  } else await renderShot(g, animShot(sh, id, t, sec));
  if (sh.mixFrom && sec < MIX) {   // soft dissolve out of the previous shot, which keeps moving underneath
    const p = SHOTS[sh.mixFrom], k = sec / MIX, m = mixC.getContext('2d'); await renderShot(m, animShot(p, sh.mixFrom, 1, p.d + sec));
    g.save(); g.setTransform(1, 0, 0, 1, 0, 0); g.globalAlpha = 1 - k * k * (3 - 2 * k); g.drawImage(mixC, 0, 0); g.restore();
  }
  return g.canvas.toDataURL('image/jpeg', .92);
};

async function run() {
  const q = new URLSearchParams(location.search); const id = q.get('shot');
  if (q.get('video')) { await document.fonts.load('400 40px MiSans'); await document.fonts.load('700 40px MiSans'); await document.fonts.load('700 40px Cinzel'); await document.fonts.load('900 40px Cinzel'); await document.fonts.load('40px Titan'); await document.fonts.load('800 40px Inter'); await document.fonts.load('600 40px Inter'); await document.fonts.load('900 40px Inter'); window.DONE = true; return; }
  await document.fonts.load('400 40px MiSans'); await document.fonts.load('700 40px MiSans'); await document.fonts.load('700 40px Cinzel'); await document.fonts.load('900 40px Cinzel'); await document.fonts.load('40px Titan'); await document.fonts.load('800 40px Inter'); await document.fonts.load('600 40px Inter'); await document.fonts.load('900 40px Inter');
  const g = document.getElementById('c').getContext('2d');
  const sh = SHOTS[id]; if (!sh) throw new Error('no shot ' + id);
  if (sh.split) {
    const tmp = document.createElement('canvas'); tmp.width = W; tmp.height = H; const tg = tmp.getContext('2d');
    for (let i = 0; i < sh.split.length; i++) { await renderShot(tg, SHOTS[sh.split[i]]); g.drawImage(tmp, 0, H * .25, W, H / 2, 0, i * H / 2, W, H / 2); }
    g.fillStyle = 'rgba(255,255,255,.9)'; g.fillRect(0, H / 2 - 2, W, 4);
  } else await renderShot(g, animShot(sh, id, +(q.get('t') ?? .75), +(q.get('t') ?? .75) * (sh.dur || 3)));
  window.DONE = true;
}
if (new URLSearchParams(location.search).has('shot') || new URLSearchParams(location.search).has('video')) run().catch(e => { document.title = 'ERR ' + e.message; console.error(e); window.DONE = 'err'; });

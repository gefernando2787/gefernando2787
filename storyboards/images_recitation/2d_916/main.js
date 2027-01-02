// Renders one storyboard frame: ?shot=<id>. Layers: set background → characters (sorted by depth) → set foreground
// → extras → mood tint → lights (additive) → screen-space UI → vignette/grain → sepia for flashbacks.
import { W, H, drawChar, finish, glow, phoneUI } from './gfx.js';
import { SETS, withCam } from './sets.js';
import { SHOTS } from './shots.js';
import { animShot } from './anim.js';

function drawCharB(g, c) {
  if (!c._breath) return drawChar(g, c);
  g.save(); g.translate(c.x, c.y); g.scale(1 - c._breath * .5, 1 + c._breath); g.translate(-c.x, -c.y); drawChar(g, c); g.restore();
}

export async function renderShot(g, sh) {
  const cam = { x: 0, y: -420, z: 1, ...(sh.cam || {}) }; cam.z *= sh.k916 ?? .75;   // 9:16: same shots, a little wider so the frame holds them
  g.save(); g.fillStyle = '#000'; g.fillRect(0, 0, W, H); g.restore();
  const set = SETS[sh.set]; const o = sh.o || {};
  if (set) set.bg(g, cam, o);
  withCam(g, cam, 1, () => {
    if (sh.under) sh.under(g, cam);
    // characters and set props share one depth sort (larger y = nearer the camera)
    const items = [...(sh.chars || []).map(c => ({ y: c.z ?? c.y, d: () => drawCharB(g, c) })), ...((set && set.props) ? set.props(g, o) : []), ...(sh.props || []).map(p => ({ y: p.y, d: () => p.d(g) }))];
    items.sort((a, b) => a.y - b.y); for (const it of items) it.d();
    if (set && set.fg) set.fg(g, cam, o);
    if (sh.extra) sh.extra(g, cam);
  });
  // out-of-focus foreground layer (over-the-shoulder heads, door frames, plants): nearer than the scene, so it moves faster
  if (sh.fore) { g.save(); g.filter = `blur(${sh.foreBlur ?? 9}px)`; g.translate(-(cam.x - (sh._cx ?? cam.x)) * .6, 0); sh.fore(g); g.restore(); } // screen space
  finish(g, { tint: sh.tint ?? set?.tint, warm: sh.warm, vignette: -1, grain: 0 });
  if (set && set.lights) set.lights(g, cam, o);
  if (sh.lights) withCam(g, cam, 1, () => sh.lights(g, cam));
  if (sh.ui) for (const u of sh.ui) phoneUI(g, u.x, u.y, u.w, u.rot, u.screen, u);
  if (sh.overlay) {   // inserts are drawn 16:9; fit them into the tall frame over a blurred copy
    const c = document.createElement('canvas'); c.width = 1920; c.height = 1080; const gc = c.getContext('2d'); sh.overlay(gc);
    g.save(); g.filter = 'blur(28px) brightness(.7)'; g.drawImage(c, (W - H * 16 / 9) / 2, 0, H * 16 / 9, H); g.restore();
    const k = .84, w = 1920 * k, h = 1080 * k; g.save(); g.shadowColor = 'rgba(0,0,0,.45)'; g.shadowBlur = 40; g.drawImage(c, (W - w) / 2, (H - h) / 2, w, h); g.restore();
  }
  finish(g, { rain: sh.rain, rainSeed: sh.rainSeed, dust: sh.dust, vignette: sh.vignette ?? .22, grain: sh.sepia ? .3 : .26 });
  // warm retro grade: golden soft light + a touch of fade, like printed storybook art
  g.save(); g.globalCompositeOperation = 'soft-light'; g.fillStyle = 'rgba(255,160,80,.30)'; g.fillRect(0, 0, W, H); g.globalCompositeOperation = 'multiply'; g.fillStyle = 'rgba(255,240,220,.22)'; g.fillRect(0, 0, W, H); g.restore();
  if (sh.sepia) { const c2 = document.createElement('canvas'); c2.width = W; c2.height = H; const g2 = c2.getContext('2d'); g2.filter = 'sepia(.55) contrast(1.12) brightness(.98) saturate(1.15)'; g2.drawImage(g.canvas, 0, 0); g.clearRect(0, 0, W, H); g.drawImage(c2, 0, 0); }
  { const lift = sh.lift ?? ({ auditorium: 1.3, audience: 1.35, condo: 1.15, hallway: 1.12 }[sh.set] || 1.1); const c3 = document.createElement('canvas'); c3.width = W; c3.height = H; const g3 = c3.getContext('2d'); g3.filter = `brightness(${lift}) saturate(1.08)`; g3.drawImage(g.canvas, 0, 0); g.clearRect(0, 0, W, H); g.drawImage(c3, 0, 0); }
}

// video mode: window.frame(id, t, sec) renders one animated frame and returns a JPEG data URL
window.frame = async (id, t, sec) => {
  const g = document.getElementById('c').getContext('2d'); const sh = SHOTS[id];
  if (sh.split) {
    const tmp = document.createElement('canvas'); tmp.width = W; tmp.height = H; const tg = tmp.getContext('2d');
    for (let i = 0; i < sh.split.length; i++) { const k = sh.split[i]; await renderShot(tg, animShot(SHOTS[k], k, t, sec)); g.drawImage(tmp, 0, H * .25, W, H / 2, 0, i * H / 2, W, H / 2); }
    g.fillStyle = 'rgba(255,255,255,.9)'; g.fillRect(0, H / 2 - 2, W, 4);
  } else await renderShot(g, animShot(sh, id, t, sec));
  return g.canvas.toDataURL('image/jpeg', .92);
};

async function run() {
  const q = new URLSearchParams(location.search); const id = q.get('shot');
  if (q.get('video')) { await document.fonts.load('800 40px Inter'); await document.fonts.load('600 40px Inter'); await document.fonts.load('900 40px Inter'); window.DONE = true; return; }
  await document.fonts.load('800 40px Inter'); await document.fonts.load('600 40px Inter'); await document.fonts.load('900 40px Inter');
  const g = document.getElementById('c').getContext('2d');
  const sh = SHOTS[id]; if (!sh) throw new Error('no shot ' + id);
  if (sh.split) {
    const tmp = document.createElement('canvas'); tmp.width = W; tmp.height = H; const tg = tmp.getContext('2d');
    for (let i = 0; i < sh.split.length; i++) { await renderShot(tg, SHOTS[sh.split[i]]); g.drawImage(tmp, 0, H * .25, W, H / 2, 0, i * H / 2, W, H / 2); }
    g.fillStyle = 'rgba(255,255,255,.9)'; g.fillRect(0, H / 2 - 2, W, 4);
  } else await renderShot(g, sh);
  window.DONE = true;
}
if (new URLSearchParams(location.search).has('shot') || new URLSearchParams(location.search).has('video')) run().catch(e => { document.title = 'ERR ' + e.message; console.error(e); window.DONE = 'err'; });

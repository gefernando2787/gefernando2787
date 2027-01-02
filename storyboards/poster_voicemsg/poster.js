// Poster art: blurred sunset sea, Paolo's sepia ghost in the sun, Jessa (phone to ear, tear) and Migo (paper boat) sharp in front.
import { W, H, drawChar, phoneUI, SCREENS } from '../images_voicemsg/2d/gfx.js';
import { withCam } from '../images_voicemsg/2d/sets.js';
import { renderShot } from '../images_voicemsg/2d/main.js';
const cam = { x: 60, y: -330, z: .7 };
const layer = () => { const c = document.createElement('canvas'); c.width = W; c.height = H; return [c, c.getContext('2d')]; };
(async () => {
  await document.fonts.ready;
  const g = document.getElementById('c').getContext('2d');
  const [bc, bg] = layer();
  await renderShot(bg, { set: 'dagat', o: { sunX: 0, bangka: false }, cam: { x: 0, y: -560, z: .62 }, vignette: .3 });
  g.filter = 'blur(8px) brightness(.95) saturate(1.1)'; g.drawImage(bc, -30, -30, W + 60, H + 60); g.filter = 'none';
  // sun disc behind the ghost
  g.save(); g.globalCompositeOperation = 'lighter';
  let gr = g.createRadialGradient(540, 640, 120, 540, 640, 620); gr.addColorStop(0, 'rgba(255,180,110,.55)'); gr.addColorStop(1, 'rgba(255,150,90,0)'); g.fillStyle = gr; g.fillRect(0, 0, W, H); g.restore();
  g.beginPath(); g.arc(540, 640, 280, 0, Math.PI * 2); g.fillStyle = 'rgba(255,232,180,.8)'; g.fill();
  // Paolo's ghost, sepia, translucent, soft smile
  const [gc, gg] = layer();
  withCam(gg, cam, 1, () => drawChar(gg, { who: 'paoloSea', x: 40, y: 440, s: 1700, ex: 'soft', pose: 'down', shadow: false }));
  gg.save(); gg.globalCompositeOperation = 'source-atop'; gg.fillStyle = 'rgba(150,70,40,.45)'; gg.fillRect(0, 0, W, H); gg.restore();
  g.save(); g.globalAlpha = .3; g.filter = 'blur(1.5px)'; g.drawImage(gc, 0, 0); g.restore();
  // Jessa and Migo, sharp, warm sunset rim
  const [cc, cg] = layer();
  withCam(cg, cam, 1, () => {
    drawChar(cg, { who: 'jessa', x: -250, y: 820, s: 1480, ex: 'sad', look: .6, fx: ['tear1'], pose: 'handChest' });
    drawChar(cg, { who: 'migo', x: 340, y: 800, s: 960, ex: 'hopeful', look: -1, pose: 'hold', hold: 'boat' });
  });
  cg.save(); cg.globalCompositeOperation = 'source-atop';
  cg.fillStyle = 'rgba(255,140,70,.14)'; cg.fillRect(0, 0, W, H);
  gr = cg.createLinearGradient(0, 0, W, 0); gr.addColorStop(0, 'rgba(110,60,140,.14)'); gr.addColorStop(.6, 'rgba(255,200,120,0)'); gr.addColorStop(1, 'rgba(255,190,120,.2)'); cg.fillStyle = gr; cg.fillRect(0, 0, W, H);
  cg.restore();
  g.drawImage(cc, 0, 0);
  // her phone, pressed to her chest, playing his last voice message
  const PX = 395, PY = 1265;
  phoneUI(g, PX, PY, 118, .12, SCREENS.voice('Paolo Santos', [{ meta: 'MAR 14' }, { voice: '0:42', seed: 1, hi: true, played: 4 }]));
  // voice-message waves rising from the phone toward the ghost
  g.save(); g.globalCompositeOperation = 'lighter';
  for (let i = 0; i < 4; i++) { g.beginPath(); g.arc(PX + 20, PY - 60, 110 + i * 50, -Math.PI * .45, -Math.PI * .1); g.strokeStyle = `rgba(255,230,190,${.55 - i * .12})`; g.lineWidth = 9; g.lineCap = 'round'; g.stroke(); }
  g.restore();
  for (let i = 0; i < 36; i++) { const x = (i * 197) % W, y = 200 + (i * 331) % 1300, r = 2 + (i % 4); g.beginPath(); g.arc(x, y, r, 0, Math.PI * 2); g.fillStyle = `rgba(255,225,170,${.22 + (i % 3) * .14})`; g.fill(); }
  // waveform strip under the title
  const w = document.getElementById('w').getContext('2d');
  for (let i = 0; i < 46; i++) { const h = 10 + Math.abs(Math.sin(i * 1.7) * Math.cos(i * .45)) * 56; w.fillStyle = i < 30 ? '#f2c890' : 'rgba(242,200,144,.35)'; w.beginPath(); w.roundRect(540 - 46 * 9 + i * 18, 40 - h / 2, 9, h, 4); w.fill(); }
  window.DONE = true;
})().catch(e => { document.title = 'ERR ' + e.message; window.DONE = 'err'; });

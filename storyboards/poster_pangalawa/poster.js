// Poster art: blurred golden-hour cemetery, Tatay's sepia ghost in front of the moon, Mara and Ella sharp in front.
import { W, H, drawChar, glow } from '../images_pangalawa/2d/gfx.js';
import { withCam } from '../images_pangalawa/2d/sets.js';
import { renderShot } from '../images_pangalawa/2d/main.js';
const cam = { x: 60, y: -330, z: .7 };
const layer = () => { const c = document.createElement('canvas'); c.width = W; c.height = H; return [c, c.getContext('2d')]; };
(async () => {
  await document.fonts.ready;
  const g = document.getElementById('c').getContext('2d');
  // 1) background: the wake at night, no people, blurred and darkened
  const [bc, bg] = layer();
  await renderShot(bg, { set: 'cemetery', o: { gold: true, balloons: false, nitsoX: 200 }, cam: { x: 200, y: -520, z: .62 }, vignette: .35 });
  g.filter = 'blur(9px) brightness(.9) saturate(1.15)'; g.drawImage(bc, -30, -30, W + 60, H + 60); g.filter = 'none';
  // big soft moon behind the ghost's head
  g.save(); g.globalCompositeOperation = 'lighter';
  let gr = g.createRadialGradient(540, 580, 120, 540, 580, 600); gr.addColorStop(0, 'rgba(255,190,110,.6)'); gr.addColorStop(1, 'rgba(255,170,90,0)'); g.fillStyle = gr; g.fillRect(0, 0, W, H); g.restore();
  g.beginPath(); g.arc(540, 580, 290, 0, Math.PI * 2); g.fillStyle = 'rgba(255,226,170,.82)'; g.fill();
  // 2) Tatay's ghost, sepia and translucent
  const [gc, gg] = layer();
  withCam(gg, cam, 1, () => drawChar(gg, { who: 'tatay', x: 40, y: 400, s: 1700, ex: 'soft', pose: 'down', shadow: false }));
  g.save(); g.globalAlpha = .34; g.filter = 'sepia(1) brightness(1.05) blur(1.5px)'; g.drawImage(gc, 0, 0); g.restore();
  // 3) Mara and Ella, sharp, cool night tint + warm candle rim from the left
  const [cc, cg] = layer();
  withCam(cg, cam, 1, () => {
    drawChar(cg, { who: 'mara', x: -260, y: 820, s: 1480, ex: 'sad', look: .8, fx: ['tear1'], pose: 'relaxed' });
    drawChar(cg, { who: 'ella', x: 330, y: 800, s: 1000, ex: 'hopeful', look: -1, pose: 'hold', hold: 'truck' });
  });
  cg.save(); cg.globalCompositeOperation = 'source-atop';
  cg.fillStyle = 'rgba(255,150,60,.16)'; cg.fillRect(0, 0, W, H);
  gr = cg.createLinearGradient(0, 0, W, 0); gr.addColorStop(0, 'rgba(120,60,120,.12)'); gr.addColorStop(.6, 'rgba(255,200,120,0)'); gr.addColorStop(1, 'rgba(255,200,120,.22)'); cg.fillStyle = gr; cg.fillRect(0, 0, W, H);
  cg.restore();
  g.drawImage(cc, 0, 0);
  // fireflies / dust
  for (let i = 0; i < 40; i++) { const x = (i * 197) % W, y = 200 + (i * 331) % 1300, r = 2 + (i % 4); g.beginPath(); g.arc(x, y, r, 0, Math.PI * 2); g.fillStyle = `rgba(255,220,150,${.25 + (i % 3) * .15})`; g.fill(); }
  window.DONE = true;
})().catch(e => { document.title = 'ERR ' + e.message; window.DONE = 'err'; });

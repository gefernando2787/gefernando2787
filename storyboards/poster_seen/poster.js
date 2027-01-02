// Seen Zone poster: Manila (Mark, condo night) above, Cebu (Ella, hospital) below, split by a cracked diagonal;
// his unanswered "Seen" bubble and her unsent draft float across the crack.
import { W, H, INK, drawChar, rect, text, glow, ell } from '../images_seen/2d/gfx.js';
import { withCam } from '../images_seen/2d/sets.js';
import { renderShot } from '../images_seen/2d/main.js';
const layer = () => { const c = document.createElement('canvas'); c.width = W; c.height = H; return [c, c.getContext('2d')]; };
const cam = { x: 0, y: 0, z: 1 };                                   // world (x, y) -> screen (540 + x, 960 + y)
const CRACK = [[0, 1010], [260, 960], [430, 1000], [640, 900], [820, 930], [1080, 840]];
const top = (g) => { g.beginPath(); g.moveTo(0, 0); g.lineTo(W, 0); for (const [x, y] of [...CRACK].reverse()) g.lineTo(x, y); g.closePath(); };
const bot = (g) => { g.beginPath(); for (const [x, y] of CRACK) g.lineTo(x, y); g.lineTo(W, H); g.lineTo(0, H); g.closePath(); };
function bubble(g, x, y, w, lines, o) {
  g.save(); g.translate(x, y); g.rotate(o.rot || 0); const lh = 44, h = lines.length * lh + 44;
  g.shadowColor = 'rgba(0,0,0,.5)'; g.shadowBlur = 30; g.shadowOffsetY = 10;
  g.beginPath(); g.roundRect(0, 0, w, h, 40); g.fillStyle = o.fill; g.fill(); g.shadowColor = 'transparent';
  if (o.dash) { g.setLineDash([14, 10]); g.strokeStyle = o.dash; g.lineWidth = 4; g.stroke(); g.setLineDash([]); }
  lines.forEach((s, i) => text(g, s, 30, 44 + i * lh, 31, o.col, { align: 'left', w: 600 }));
  if (o.sub) text(g, o.sub, o.subAlign === 'left' ? 10 : w - 10, h + 34, 28, o.subCol, { align: o.subAlign || 'right', w: 700 });
  g.restore();
}
(async () => {
  await document.fonts.ready;
  const g = document.getElementById('c').getContext('2d');
  // Manila: Mark's condo at night
  const [a, ag] = layer();
  await renderShot(ag, { set: 'condo', o: { ring: true, ringOpen: true, hh: 9, mm: 42 }, cam: { x: -300, y: -700, z: .9 }, vignette: .3 });
  g.save(); top(g); g.clip(); g.filter = 'blur(7px) brightness(.55) saturate(.9) hue-rotate(10deg)'; g.drawImage(a, -30, -30, W + 60, H + 60); g.filter = 'none';
  glow(g, 300, 700, 420, '#7fb0ff', .45);
  const [mc, mg] = layer();
  withCam(mg, cam, 1, () => drawChar(mg, { who: 'mark', x: -270, y: 650, s: 1300, ex: 'sad', look: .5, pose: 'phoneFace', hold: 'phone2', shadow: false }));
  mg.save(); mg.globalCompositeOperation = 'source-atop'; mg.fillStyle = 'rgba(60,90,170,.22)'; mg.fillRect(0, 0, W, H); mg.restore();
  g.drawImage(mc, 0, 0); glow(g, 330, 760, 280, '#bcd8ff', .5);
  g.restore();
  // Cebu: Ella in the hospital ward
  const [b, bg] = layer();
  await renderShot(bg, { set: 'ward', o: { night: true }, cam: { x: -900, y: -700, z: 1.0 }, vignette: .3 });
  g.save(); bot(g); g.clip(); g.filter = 'blur(7px) brightness(.6) saturate(.9)'; g.drawImage(b, -30, -30, W + 60, H + 60); g.filter = 'none';
  glow(g, 760, 1350, 460, '#ffcf8a', .35);
  const [ec, eg] = layer();
  withCam(eg, cam, 1, () => drawChar(eg, { who: 'ellaSick', x: 230, y: 1395, s: 1250, ex: 'sad', look: -.6, fx: ['tear1'], pose: 'handChest', hold: 'phone2', shadow: false }));
  eg.save(); eg.globalCompositeOperation = 'source-atop'; eg.fillStyle = 'rgba(255,170,110,.1)'; eg.fillRect(0, 0, W, H); eg.restore();
  g.drawImage(ec, 0, 0);
  g.restore();
  // the crack
  g.save(); g.beginPath(); CRACK.forEach(([x, y], i) => i ? g.lineTo(x, y) : g.moveTo(x, y));
  g.strokeStyle = 'rgba(0,0,0,.7)'; g.lineWidth = 18; g.lineJoin = 'round'; g.stroke();
  g.shadowColor = '#9cc3ff'; g.shadowBlur = 30; g.strokeStyle = '#e8f0ff'; g.lineWidth = 4; g.stroke(); g.restore();
  // his last message (Seen) and her unsent draft
  bubble(g, 560, 600, 490, ['Happy 7th anniversary,', 'mahal ko. Mahal na', 'mahal kita ❤'], { fill: '#1f7bff', col: '#fff', rot: -.04, sub: 'Seen 9:42 PM', subCol: '#ff7b7b' });
  bubble(g, 60, 1120, 560, ['Sorry kung hindi na', 'ako makareply...'], { fill: 'rgba(240,240,245,.93)', col: '#333', rot: .04, dash: '#9aa', sub: 'Draft · hindi naipadala', subCol: '#ffd9a0', subAlign: 'left' });
  for (let i = 0; i < 40; i++) { const x = (i * 197) % W, y = 260 + (i * 331) % 1250, r = 2 + (i % 4); g.beginPath(); g.arc(x, y, r, 0, Math.PI * 2); g.fillStyle = `rgba(200,220,255,${.15 + (i % 3) * .1})`; g.fill(); }
  window.DONE = true;
})().catch(e => { document.title = 'ERR ' + e.message; window.DONE = 'err'; });

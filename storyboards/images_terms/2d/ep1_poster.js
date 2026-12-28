// SOFT MODE · episode key art. One Alma, two versions: what Rey hears (warm, smiling) and what she is really saying (cold, crying). Rey sits in front, happy, earpiece glowing.
import { drawScene, V } from './moves.js';
import { W, H, tex, ui, lingrad, radgrad, rng, line } from './stage.js';
import { actor } from './poster.js';
import { BY } from './trailer.js';
const cx = W / 2, hb = V ? 1500 : H;
export function poster(g) {
  const half = (warm) => tex(W, H, (q) => {
    const s = BY.a1, c = tex(W, H, (p) => drawScene(p, { ...s, act: () => () => {}, over: null, bl: 1 }, 1, 1, 1)), z = V ? 1.15 : 1.05; q.filter = 'blur(9px)'; q.drawImage(c, cx - W * z / 2, V ? -200 : -20, W * z, H * z); q.filter = 'none';
    q.globalCompositeOperation = 'multiply'; q.fillStyle = warm ? '#e8a878' : '#5a78c0'; q.fillRect(0, 0, W, H); q.globalCompositeOperation = 'lighter'; const y = V ? 640 : 380; q.fillStyle = radgrad(q, cx, y, V ? 900 : 820, warm ? [[0, 'rgba(255,190,120,.8)'], [.4, 'rgba(255,130,60,.3)'], [1, 'rgba(120,40,10,0)']] : [[0, 'rgba(120,170,255,.6)'], [.4, 'rgba(50,90,210,.3)'], [1, 'rgba(10,30,100,0)']]); q.fillRect(0, 0, W, H); q.globalCompositeOperation = 'source-over';
    actor(q, 'alma', cx, V ? 640 : 370, V ? 11 : 9.2, { key: warm ? '#ffd090' : '#8fc0ff', sd: warm ? -1 : 1, wash: warm ? 'rgba(255,140,60,.10)' : 'rgba(30,60,150,.26)', fig: { ex: warm ? 'happy' : 'cry', look: 0, tilt: 0 } }); });
  const A = half(true), B = half(false), sl = V ? 26 : 22; g.drawImage(A, 0, 0); g.save(); g.beginPath(); g.moveTo(cx + sl, 0); g.lineTo(W, 0); g.lineTo(W, H); g.lineTo(cx - sl, H); g.closePath(); g.clip(); g.drawImage(B, 0, 0); g.restore();
  g.save(); g.globalCompositeOperation = 'lighter'; g.filter = 'blur(5px)'; line(g, cx + sl, 0, cx - sl, H, 'rgba(200,225,255,.8)', 7); g.filter = 'none'; line(g, cx + sl, 0, cx - sl, H, 'rgba(255,255,255,.9)', 2.5); g.restore();
  { const r = rng(9); g.save(); g.globalCompositeOperation = 'lighter'; for (let i = 0; i < 90; i++) { const x = cx + 30 + r() * W / 2, y = r() * hb, l = 26 + r() * 50; line(g, x, y, x - 5, y + l, `rgba(170,205,255,${.1 + r() * .22})`, 2); } g.restore(); }
  const [rx, ry, rs] = V ? [285, 1195, 6.4] : [385, 640, 5.9];
  actor(g, 'rey', rx, ry, rs, { key: '#ffae60', sd: -1, wash: 'rgba(255,130,50,.06)', fig: { ex: 'happy', look: 0, tilt: .1 } });
  const y0 = V ? 1330 : 690, y1 = V ? 1570 : 900; g.fillStyle = lingrad(g, 0, y0, 0, y1, [[0, 'rgba(4,8,20,0)'], [.7, 'rgba(4,8,20,.86)'], [1, 'rgba(4,8,20,1)']]); g.fillRect(0, y0, W, H - y0);
  g.save(); g.globalCompositeOperation = 'lighter'; g.translate(cx, V ? 1700 : 950); g.scale(1, V ? .42 : .2); g.fillStyle = radgrad(g, 0, 0, W * .55, [[0, 'rgba(255,120,40,.5)'], [1, 'rgba(255,120,40,0)']]); g.fillRect(-W, -W, 2 * W, 2 * W); g.restore();
  const T = (s, y, z) => { g.save(); g.font = `900 ${z}px Cinzel`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.lineJoin = 'round'; g.shadowColor = '#ff8a3f'; g.shadowBlur = 46; g.strokeStyle = '#040817'; g.lineWidth = z * .12; g.strokeText(s, cx, y); g.shadowBlur = 0; g.strokeText(s, cx, y); g.fillStyle = lingrad(g, 0, y - z * .4, 0, y + z * .42, [[0, '#ffffff'], [.46, '#ffe6c8'], [.52, '#f0a860'], [1, '#fff2e2']]); g.fillText(s, cx, y); g.restore(); };
  // series name and episode, above the title
  const series = (y, z) => { g.save(); g.font = `700 ${z}px Cinzel`; const a = 'TERMS & CONDITIONS', wa = g.measureText(a).width; g.font = `700 ${z * .8}px MiSans`; const b = 'EPISODE 1', pw = g.measureText(b).width + z * 1.1, gap = z * .5; if (V) { g.shadowColor = '#000'; g.shadowBlur = 16; ui(g, a, cx, y, z, '#ffe2c0', { font: 'Cinzel' }); g.shadowBlur = 0; } const x = V ? cx - pw / 2 : cx - (wa + gap + pw) / 2, yb = V ? y + z * 1.45 : y; if (!V) { g.shadowColor = '#000'; g.shadowBlur = 16; ui(g, a, x + wa / 2, y, z, '#ffe2c0', { font: 'Cinzel' }); g.shadowBlur = 0; } const bx = V ? x : x + wa + gap; g.beginPath(); g.roundRect(bx, yb - z * .62, pw, z * 1.24, z * .62); g.fillStyle = '#ff9a4a'; g.fill(); g.strokeStyle = '#1c0f06'; g.lineWidth = 4; g.stroke(); ui(g, b, bx + pw / 2, yb + z * .03, z * .8, '#1c0f06'); g.restore(); };
  if (V) { series(1376, 72); T('SOFT', 1645, 200); T('MODE', 1822, 200); } else { series(798, 66); T('SOFT MODE', 955, 178); }
}

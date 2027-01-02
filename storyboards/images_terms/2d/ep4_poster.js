// DELETE FOR EVERYONE · episode key art. Their warm kitchen; Dario is being erased in strips; Nena in front, crying without knowing for whom. The machine's counter: memories of Dario, almost none left.
import { drawScene, V } from './moves.js';
import { W, H, tex, ui, lingrad, radgrad, rect, INK } from './stage.js';
import { actor } from './poster.js';
import { VAR } from './locations.js';
import { ghost } from './trailer.js';
import { BY } from './ep4.js';
const cx = W / 2;
export function poster(g) {
  const back = (id, wash, z, dy) => tex(W, H, (q) => { const s = BY[id]; for (const k in VAR) delete VAR[k]; Object.assign(VAR, s.v || {}); const c = tex(W, H, (p) => drawScene(p, { ...s, fg: null, act: () => () => {}, over: null, bl: 1 }, 1, 1, 1)); q.filter = 'blur(7px)'; q.drawImage(c, cx - W * z / 2, dy, W * z, H * z); q.filter = 'none'; q.globalCompositeOperation = 'multiply'; q.fillStyle = wash; q.fillRect(0, 0, W, H); });
  g.drawImage(back('2q', '#ffd8a0', 1.2, V ? -300 : -70), 0, 0);
  g.save(); g.fillStyle = lingrad(g, 0, 0, W, V ? H * .5 : 0, [[0, 'rgba(20,40,110,0)'], [.45, 'rgba(12,30,90,.35)'], [1, 'rgba(8,18,60,.88)']]); g.fillRect(0, 0, W, H); g.globalCompositeOperation = 'lighter'; g.fillStyle = radgrad(g, W * .28, H * .3, W * .6, [[0, 'rgba(255,170,80,.4)'], [1, 'rgba(255,120,40,0)']]); g.fillRect(0, 0, W, H); g.fillStyle = radgrad(g, W * .85, H * .32, W * .6, [[0, 'rgba(60,180,255,.42)'], [1, 'rgba(20,60,160,0)']]); g.fillRect(0, 0, W, H); g.restore();
  ghost(g, 1.3, .27, (q) => actor(q, 'dario', V ? 340 : 480, V ? 540 : 400, V ? 8 : 8.6, { key: '#ffc070', sd: -1, wash: 'rgba(255,170,80,.12)', fig: { ex: 'smile', look: 1, tilt: .05 } }));
  actor(g, 'nena', V ? 720 : 1130, V ? 900 : 410, V ? 9.2 : 9, { key: '#8fd8ff', sd: 1, wash: 'rgba(20,60,150,.12)', fig: { ex: 'cry', look: 1, tilt: .05 } });
  // the company's counter
  g.save(); g.translate(V ? 262 : 1640, V ? 1105 : 380); g.rotate(V ? -.05 : .05); const z = V ? .8 : .98; g.scale(z, z); g.shadowColor = '#4fc8ff'; g.shadowBlur = 60; rect(g, -240, -190, 480, 380, '#07141f', '#7fdcff', 7, 34); g.shadowBlur = 0; ui(g, 'MGA ALAALA', 0, -128, 48, '#bfeeff'); ui(g, 'NI DARIO', 0, -72, 48, '#bfeeff'); ui(g, '1', 0, 34, 150, '#ffffff'); rect(g, -190, 118, 380, 18, '#1c3648', null, 0, 9); rect(g, -190, 118, 14, 18, '#ff5a4a', null, 0, 7); ui(g, 'BINUBURA…', 0, 162, 36, '#ff8a7a'); g.restore();
  const y0 = V ? 1330 : 690, y1 = V ? 1570 : 900; g.fillStyle = lingrad(g, 0, y0, 0, y1, [[0, 'rgba(4,8,20,0)'], [.7, 'rgba(4,8,20,.86)'], [1, 'rgba(4,8,20,1)']]); g.fillRect(0, y0, W, H - y0);
  g.save(); g.globalCompositeOperation = 'lighter'; g.translate(cx, V ? 1700 : 950); g.scale(1, V ? .42 : .2); g.fillStyle = radgrad(g, 0, 0, W * .55, [[0, 'rgba(255,120,40,.5)'], [1, 'rgba(255,120,40,0)']]); g.fillRect(-W, -W, 2 * W, 2 * W); g.restore();
  const T = (s, y, z) => { g.save(); g.font = `900 ${z}px Cinzel`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.lineJoin = 'round'; g.shadowColor = '#ff8a3f'; g.shadowBlur = 46; g.strokeStyle = '#040817'; g.lineWidth = z * .12; g.strokeText(s, cx, y); g.shadowBlur = 0; g.strokeText(s, cx, y); g.fillStyle = lingrad(g, 0, y - z * .4, 0, y + z * .42, [[0, '#ffffff'], [.46, '#ffe6c8'], [.52, '#f0a860'], [1, '#fff2e2']]); g.fillText(s, cx, y); g.restore(); };
  // series name and episode, above the title
  const series = (y, z) => { g.save(); g.font = `700 ${z}px Cinzel`; const a = 'TERMS & CONDITIONS', wa = g.measureText(a).width; g.font = `700 ${z * .8}px MiSans`; const b = 'EPISODE 4', pw = g.measureText(b).width + z * 1.1, gap = z * .5; if (V) { g.shadowColor = '#000'; g.shadowBlur = 16; ui(g, a, cx, y, z, '#ffe2c0', { font: 'Cinzel' }); g.shadowBlur = 0; } const x = V ? cx - pw / 2 : cx - (wa + gap + pw) / 2, yb = V ? y + z * 1.45 : y; if (!V) { g.shadowColor = '#000'; g.shadowBlur = 16; ui(g, a, x + wa / 2, y, z, '#ffe2c0', { font: 'Cinzel' }); g.shadowBlur = 0; } const bx = V ? x : x + wa + gap; g.beginPath(); g.roundRect(bx, yb - z * .62, pw, z * 1.24, z * .62); g.fillStyle = '#ff9a4a'; g.fill(); g.strokeStyle = '#1c0f06'; g.lineWidth = 4; g.stroke(); ui(g, b, bx + pw / 2, yb + z * .03, z * .8, '#1c0f06'); g.restore(); };
  if (V) { series(1376, 72); T('DELETE FOR', 1640, 148); T('EVERYONE', 1812, 172); } else { series(798, 66); T('DELETE FOR EVERYONE', 955, 132); }
}

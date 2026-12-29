// MOM ON DUTY · episode key art. Grace outside in the rain; in the warm light behind her, Mila saying good night to Lia. The phone: tonight, no message was sent.
import { drawScene, V } from './moves.js';
import { W, H, tex, ui, lingrad, radgrad, rng, line, circ, INK } from './stage.js';
import { actor } from './poster.js';
import { CAST } from './cast.js';
import { VAR } from './locations.js';
import { BY } from './ep3.js';
const cx = W / 2, hb = V ? 1500 : H;
export function poster(g) {
  const back = (id, blur, wash, z, dy) => tex(W, H, (q) => { const s = BY[id]; for (const k in VAR) delete VAR[k]; Object.assign(VAR, s.v || {}); const c = tex(W, H, (p) => drawScene(p, { ...s, fg: null, act: () => () => {}, over: null, bl: 1 }, 1, 1, 1)); q.filter = 'blur(9px)'; q.drawImage(c, cx - W * z / 2, dy, W * z, H * z); q.filter = 'none'; q.globalCompositeOperation = 'multiply'; q.fillStyle = wash; q.fillRect(0, 0, W, H); });
  g.drawImage(back('1a', 9, '#8fa8d8', 1.1, V ? -160 : -40), 0, 0);
  // the children's room
  const w = back('1b', 9, '#ffc890', 1.15, V ? -260 : -60), fx = V ? 250 : 420, fy = V ? 430 : 400, r = V ? 620 : 640; g.drawImage(tex(W, H, (q) => { q.drawImage(w, 0, 0); q.globalCompositeOperation = 'destination-in'; q.fillStyle = radgrad(q, fx, fy, r, [[0, '#000'], [.55, 'rgba(0,0,0,.9)'], [1, 'rgba(0,0,0,0)']]); q.fillRect(0, 0, W, H); }), 0, 0);
  g.save(); g.globalCompositeOperation = 'lighter'; g.fillStyle = radgrad(g, fx, fy, r, [[0, 'rgba(255,170,80,.42)'], [1, 'rgba(255,120,40,0)']]); g.fillRect(0, 0, W, H); g.fillStyle = radgrad(g, W * .8, H * .3, W * .7, [[0, 'rgba(60,170,255,.4)'], [1, 'rgba(20,60,160,0)']]); g.fillRect(0, 0, W, H); g.restore();
  CAST.mila.ear = '#4a4e58'; actor(g, 'mila', V ? 180 : 300, V ? 470 : 400, V ? 6 : 6.4, { key: '#ffc070', sd: -1, wash: 'rgba(255,150,60,.10)', fig: { ex: 'smile', look: 1, tilt: .1 } });
  actor(g, 'lia', V ? 470 : 640, V ? 650 : 560, V ? 5.4 : 5.6, { key: '#ffc070', sd: -1, wash: 'rgba(255,150,60,.10)', fig: { ex: 'happy', look: -1, tilt: -.1 } });
  const R = rng(5); g.save(); g.lineCap = 'round'; for (let i = 0; i < 90; i++) { const x = (V ? 0 : W * .5) + R() * W * (V ? 1.05 : .52), y = R() * H * .9 + (V ? 420 : 0), l = 34 + R() * 60; g.strokeStyle = `rgba(190,215,255,${.12 + R() * .28})`; g.lineWidth = 2 + R() * 2.5; g.beginPath(); g.moveTo(x, y); g.lineTo(x - l * .16, y + l); g.stroke(); } g.restore();
  actor(g, 'grace', V ? 700 : 1190, V ? 860 : 400, V ? 9.4 : 9, { key: '#8fd0ff', sd: 1, wash: 'rgba(20,60,150,.14)', fig: { ex: 'cry', look: -1, tilt: -.05 } });
  // her phone: nothing was sent tonight
  g.save(); g.translate(V ? 230 : 1640, V ? 1075 : 400); g.rotate(V ? -.07 : .07); const z = V ? .92 : 1.08; g.scale(z, z); g.shadowColor = '#ff6a86'; g.shadowBlur = 60; g.beginPath(); g.roundRect(-190, -250, 380, 500, 44); g.fillStyle = '#101216'; g.fill(); g.shadowBlur = 0; g.beginPath(); g.roundRect(-170, -230, 340, 460, 30); g.fillStyle = '#ffeef1'; g.fill(); g.fillStyle = '#d8486a'; g.beginPath(); g.roundRect(-170, -230, 340, 84, [30, 30, 0, 0]); g.fill(); ui(g, '8:02 PM', 0, -186, 50, '#fff'); ui(g, 'Mensahe', 0, -88, 50, '#4a3a44'); ui(g, 'ngayong gabi:', 0, -30, 46, '#4a3a44'); ui(g, 'WALA', 0, 96, 104, '#d0302a'); g.restore();
  const y0 = V ? 1330 : 690, y1 = V ? 1570 : 900; g.fillStyle = lingrad(g, 0, y0, 0, y1, [[0, 'rgba(4,8,20,0)'], [.7, 'rgba(4,8,20,.86)'], [1, 'rgba(4,8,20,1)']]); g.fillRect(0, y0, W, H - y0);
  g.save(); g.globalCompositeOperation = 'lighter'; g.translate(cx, V ? 1700 : 950); g.scale(1, V ? .42 : .2); g.fillStyle = radgrad(g, 0, 0, W * .55, [[0, 'rgba(255,120,40,.5)'], [1, 'rgba(255,120,40,0)']]); g.fillRect(-W, -W, 2 * W, 2 * W); g.restore();
  const T = (s, y, z) => { g.save(); g.font = `900 ${z}px Cinzel`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.lineJoin = 'round'; g.shadowColor = '#ff8a3f'; g.shadowBlur = 46; g.strokeStyle = '#040817'; g.lineWidth = z * .12; g.strokeText(s, cx, y); g.shadowBlur = 0; g.strokeText(s, cx, y); g.fillStyle = lingrad(g, 0, y - z * .4, 0, y + z * .42, [[0, '#ffffff'], [.46, '#ffe6c8'], [.52, '#f0a860'], [1, '#fff2e2']]); g.fillText(s, cx, y); g.restore(); };
  // series name and episode, above the title
  const series = (y, z) => { g.save(); g.font = `700 ${z}px Cinzel`; const a = 'TERMS & CONDITIONS', wa = g.measureText(a).width; g.font = `700 ${z * .8}px MiSans`; const b = 'EPISODE 3', pw = g.measureText(b).width + z * 1.1, gap = z * .5; if (V) { g.shadowColor = '#000'; g.shadowBlur = 16; ui(g, a, cx, y, z, '#ffe2c0', { font: 'Cinzel' }); g.shadowBlur = 0; } const x = V ? cx - pw / 2 : cx - (wa + gap + pw) / 2, yb = V ? y + z * 1.45 : y; if (!V) { g.shadowColor = '#000'; g.shadowBlur = 16; ui(g, a, x + wa / 2, y, z, '#ffe2c0', { font: 'Cinzel' }); g.shadowBlur = 0; } const bx = V ? x : x + wa + gap; g.beginPath(); g.roundRect(bx, yb - z * .62, pw, z * 1.24, z * .62); g.fillStyle = '#ff9a4a'; g.fill(); g.strokeStyle = '#1c0f06'; g.lineWidth = 4; g.stroke(); ui(g, b, bx + pw / 2, yb + z * .03, z * .8, '#1c0f06'); g.restore(); };
  if (V) { series(1376, 72); T('MOM ON', 1645, 190); T('DUTY', 1822, 200); } else { series(798, 66); T('MOM ON DUTY', 955, 170); }
}

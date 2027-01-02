// TIME OF DEATH: TOMORROW · trailer key art. Ines and Celia across the counter of Window 3, the certificate dated tomorrow between them and us, and someone without a face standing behind.
import { drawScene, V } from './moves.js';
import { W, H, tex, ui, lingrad, radgrad, rect, line, circ, INK } from './stage.js';
import { actor } from './poster.js';
import { VAR } from './locations.js';
import { BY } from './tod.js';
const cx = W / 2;
export function poster(g) {
  const s = BY['2a']; g.drawImage(tex(W, H, (q) => { for (const k in VAR) delete VAR[k]; Object.assign(VAR, s.v || {}); const c = tex(W, H, (p) => drawScene(p, { ...s, fg: null, act: () => () => {}, over: null, bl: 1 }, 1, 1, 1)); const z = V ? 1.25 : 1.2; q.filter = 'blur(6px) brightness(1.25)'; q.drawImage(c, cx - W * z / 2, V ? -200 : -90, W * z, H * z); q.filter = 'none'; q.globalCompositeOperation = 'multiply'; q.fillStyle = '#9ad0c4'; q.fillRect(0, 0, W, H); }), 0, 0);
  g.save(); g.globalCompositeOperation = 'lighter'; g.fillStyle = radgrad(g, cx, H * (V ? .2 : .24), W * (V ? .8 : .42), [[0, 'rgba(160,255,225,.55)'], [1, 'rgba(60,160,140,0)']]); g.fillRect(0, 0, W, H); g.fillStyle = radgrad(g, W, H * .35, W * .6, [[0, 'rgba(255,60,40,.38)'], [1, 'rgba(255,40,20,0)']]); g.fillRect(0, 0, W, H); g.restore();
  // the one without a face, against the light
  g.save(); g.filter = 'blur(2px)'; const m = V ? 5.6 : 4.5; g.translate(V ? 540 : 850, V ? 1330 : 965); g.scale(m, m); figureOf(g); g.restore();
  actor(g, 'celia', V ? 800 : 1190, V ? 690 : 440, V ? 7.8 : 8, { key: '#ff8a70', sd: 1, wash: 'rgba(255,80,60,.1)', fig: { ex: 'worried', look: -.6, tilt: .05 } });
  actor(g, 'ines', V ? 330 : 500, V ? 790 : 430, V ? 9.2 : 9.4, { key: '#a8ffe4', sd: -1, wash: 'rgba(80,220,190,.08)', fig: { ex: 'shock', look: .5, tilt: -.04 } });
  // the certificate
  g.save(); g.translate(V ? 765 : 1625, V ? 1130 : 400); g.rotate(.06); const z = V ? .86 : 1.06; g.scale(z, z); g.shadowColor = '#ff5a40'; g.shadowBlur = 70; rect(g, -240, -300, 480, 600, '#f6eed6', INK, 8, 8); g.shadowBlur = 0; g.strokeStyle = 'rgba(60,110,86,.8)'; g.lineWidth = 6; g.strokeRect(-220, -280, 440, 560); ui(g, 'CERTIFICATE', 0, -222, 56, '#23303a'); ui(g, 'OF DEATH', 0, -164, 56, '#23303a'); line(g, -190, -122, 190, -122, '#5a6660', 4); ui(g, 'DATE OF DEATH', 0, -84, 34, '#5a6660'); rect(g, -200, -54, 400, 130, '#ffd84a', null, 0, 6); ui(g, 'BUKAS', 0, 14, 112, '#c8281e'); ui(g, 'TIME OF DEATH', 0, 122, 34, '#5a6660'); ui(g, '9:14 PM', 0, 198, 92, '#22347a'); g.restore();
  const y0 = V ? 1290 : 640, y1 = V ? 1530 : 860; g.fillStyle = lingrad(g, 0, y0, 0, y1, [[0, 'rgba(4,10,12,0)'], [.7, 'rgba(4,10,12,.88)'], [1, 'rgba(4,10,12,1)']]); g.fillRect(0, y0, W, H - y0);
  g.save(); g.globalCompositeOperation = 'lighter'; g.translate(cx, V ? 1690 : 950); g.scale(1, V ? .42 : .2); g.fillStyle = radgrad(g, 0, 0, W * .55, [[0, 'rgba(255,50,30,.5)'], [1, 'rgba(255,50,30,0)']]); g.fillRect(-W, -W, 2 * W, 2 * W); g.restore();
  const T = (t, y, z, c, gl) => { g.save(); g.font = `900 ${z}px Cinzel`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.lineJoin = 'round'; g.shadowColor = gl; g.shadowBlur = 46; g.strokeStyle = '#04080a'; g.lineWidth = z * .12; g.strokeText(t, cx, y); g.shadowBlur = 0; g.strokeText(t, cx, y); g.fillStyle = lingrad(g, 0, y - z * .4, 0, y + z * .42, c); g.fillText(t, cx, y); g.restore(); };
  const A = [[0, '#ffffff'], [.46, '#e8fff6'], [.52, '#9ad8c4'], [1, '#f2fffa']], B = [[0, '#ffe0d4'], [.46, '#ff8a70'], [.52, '#e0301e'], [1, '#ff7a5c']];
  const pill = (y, z) => { g.save(); g.font = `700 ${z}px MiSans`; const t = 'OFFICIAL TRAILER', w = g.measureText(t).width + z * 1.4; rect(g, cx - w / 2, y - z * .78, w, z * 1.56, '#ff5a40', '#1c0806', 4, z * .78); ui(g, t, cx, y + z * .03, z, '#fff'); g.restore(); };
  if (V) { pill(1420, 54); T('TIME OF DEATH', 1560, 112, A, '#5fd8b8'); T('TOMORROW', 1715, 146, B, '#ff3a20'); } else { pill(716, 46); T('TIME OF DEATH', 822, 122, A, '#5fd8b8'); T('TOMORROW', 968, 184, B, '#ff3a20'); }
}
// hat, head, shoulders: nothing else to see (units: cm, feet at 0)
function figureOf(g) { const c = '#04090b'; g.fillStyle = c; g.beginPath(); g.roundRect(-34, -138, 68, 150, 24); g.fill(); g.beginPath(); g.arc(0, -160, 25, 0, 7); g.fill(); g.beginPath(); g.ellipse(0, -174, 42, 7, 0, 0, 7); g.fill(); g.beginPath(); g.roundRect(-24, -204, 48, 32, 9); g.fill(); }

// TIME OF DEATH: TOMORROW · Episode 5 key art. Her own death certificate, dated tomorrow, in the projector light; the "dead" of the cinema behind, Dizon no longer smiling.
import { drawScene, V } from './moves.js';
import { W, H, tex, ui, lingrad, radgrad, rect, line, circ, ell, poly, rng, INK } from './stage.js';
import { actor } from './poster.js';
import { VAR } from './locations.js';
import { CAST } from './cast.js';
import { BY } from './tep5.js';
const cx = W / 2;
export function poster(g) {
  const s = BY['8n']; g.drawImage(tex(W, H, (q) => { for (const k in VAR) delete VAR[k]; Object.assign(VAR, { ...(s.v || {}) }); CAST.ines.id = false; const c = tex(W, H, (p) => drawScene(p, { ...s, fg: null, act: () => () => {}, over: null, bl: 1 }, 1, 1, 1)); q.filter = 'blur(7px) brightness(.62)'; q.drawImage(c, -W * .1, V ? -260 : -120, W * 1.2, H * 1.2); q.filter = 'none'; }), 0, 0);
  // her own death certificate in the projector light, dated tomorrow
  const py = V ? 560 : 350, k = V ? 1.1 : .9; g.save(); g.globalCompositeOperation = 'lighter'; g.fillStyle = radgrad(g, cx, py - 60, V ? 980 : 900, [[0, 'rgba(255,214,140,.7)'], [.45, 'rgba(230,140,60,.25)'], [1, 'rgba(160,70,30,0)']]); g.fillRect(0, 0, W, H); g.translate(cx, -80); for (const [r, w] of [[-.5, 90], [-.22, 130], [.08, 110], [.34, 140], [.6, 80]]) { g.save(); g.rotate(r); g.fillStyle = lingrad(g, 0, 0, 0, 1300, [[0, 'rgba(255,226,170,.26)'], [1, 'rgba(255,200,130,0)']]); poly(g, [[-10, 0], [10, 0], [w, 1300], [-w, 1300]]); g.fill(); g.restore(); } g.restore();
  g.save(); g.translate(cx, py); g.rotate(-.045); g.scale(k, k); g.shadowColor = 'rgba(0,0,0,.6)'; g.shadowBlur = 50; rect(g, -262, -320, 524, 640, '#fffbea', INK, 8, 6); g.shadowBlur = 0; g.lineWidth = 4; g.strokeStyle = '#7fa08a'; g.strokeRect(-240, -298, 480, 596);
  ui(g, 'CERTIFICATE OF DEATH', 0, -246, 38, '#20443a'); const hand = (t, y, z, c) => { g.font = `${z}px "Patrick Hand"`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = c; g.fillText(t, 0, y); };
  hand('Ines Robles', -142, 106, '#1c2f86'); line(g, -205, -78, 205, -78, 'rgba(40,50,80,.5)', 4); hand('Bukas', 2, 130, '#c8201a'); line(g, -205, 76, 205, 76, 'rgba(40,50,80,.5)', 4); hand('9:14 PM', 150, 92, '#1c2f86'); line(g, -205, 208, 205, 208, 'rgba(40,50,80,.5)', 4); g.restore();
  actor(g, 'ines', V ? 850 : 1530, V ? 1010 : 470, V ? 8 : 9.8, { key: '#ffd9a0', sd: -1, wash: 'rgba(255,190,110,.08)', fig: { ex: 'firm', look: -.5, tilt: .04 } });
  actor(g, 'dizon', V ? 230 : 395, V ? 1000 : 480, V ? 8 : 9.8, { key: '#ffd9a0', sd: 1, wash: 'rgba(10,30,30,.34)', fig: { ex: 'shock', look: .6, tilt: -.03 } });
  const y0 = V ? 1230 : 600, y1 = V ? 1480 : 830; g.fillStyle = lingrad(g, 0, y0, 0, y1, [[0, 'rgba(6,7,14,0)'], [.7, 'rgba(6,7,14,.88)'], [1, 'rgba(6,7,14,1)']]); g.fillRect(0, y0, W, H - y0);
  g.save(); g.globalCompositeOperation = 'lighter'; g.translate(cx, V ? 1690 : 950); g.scale(1, V ? .42 : .2); g.fillStyle = radgrad(g, 0, 0, W * .55, [[0, 'rgba(255,50,30,.45)'], [1, 'rgba(255,50,30,0)']]); g.fillRect(-W, -W, 2 * W, 2 * W); g.restore();
  const T = (t, y, z, c, gl) => { g.save(); g.font = `900 ${z}px Cinzel`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.lineJoin = 'round'; g.shadowColor = gl; g.shadowBlur = 46; g.strokeStyle = '#04080a'; g.lineWidth = z * .12; g.strokeText(t, cx, y); g.shadowBlur = 0; g.strokeText(t, cx, y); g.fillStyle = lingrad(g, 0, y - z * .4, 0, y + z * .42, c); g.fillText(t, cx, y); g.restore(); };
  const A = [[0, '#ffffff'], [.46, '#fff4dc'], [.52, '#e6c088'], [1, '#fff8ea']], B = [[0, '#ffe0d4'], [.46, '#ff8a70'], [.52, '#e0301e'], [1, '#ff7a5c']];
  const pill = (t, y, z) => { g.save(); g.font = `700 ${z}px MiSans`; const w = g.measureText(t).width + z * 1.4; rect(g, cx - w / 2, y - z * .78, w, z * 1.56, '#ff5a40', '#1c0806', 4, z * .78); ui(g, t, cx, y + z * .03, z, '#fff'); g.restore(); };
  if (V) { pill('TIME OF DEATH: TOMORROW · FINALE', 1400, 46); T('LATE', 1546, 130, A, '#ffb050'); T('REGISTRATION', 1706, 112, B, '#ff3a20'); } else { pill('TIME OF DEATH: TOMORROW · EPISODE 5 · FINALE', 696, 40); T('LATE', 812, 130, A, '#ffb050'); T('REGISTRATION', 966, 172, B, '#ff3a20'); }
}

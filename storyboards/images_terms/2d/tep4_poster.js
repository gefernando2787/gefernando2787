// TIME OF DEATH: TOMORROW · Episode 4 key art. Twelve papers, one hand: the crossed seven circled in red, Dizon smiling on one side, Ines on the other.
import { drawScene, V } from './moves.js';
import { W, H, tex, ui, lingrad, radgrad, rect, line, circ, ell, poly, rng, INK } from './stage.js';
import { actor } from './poster.js';
import { VAR } from './locations.js';
import { CAST } from './cast.js';
import { BY } from './tep4.js';
const cx = W / 2;
export function poster(g) {
  const s = BY['7p']; g.drawImage(tex(W, H, (q) => { for (const k in VAR) delete VAR[k]; Object.assign(VAR, { ...(s.v || {}) }); CAST.ines.id = false; const c = tex(W, H, (p) => drawScene(p, { ...s, fg: null, act: () => () => {}, over: null, bl: 1 }, 1, 1, 1)); q.filter = 'blur(7px) brightness(.62)'; q.drawImage(c, -W * .1, V ? -260 : -120, W * 1.2, H * 1.2); q.filter = 'none'; }), 0, 0);
  // the crossed seven on twelve papers: one big sheet in front, the rest fan out behind it
  const py = V ? 560 : 360, k = V ? 1.12 : .92; g.save(); g.globalCompositeOperation = 'lighter'; g.fillStyle = radgrad(g, cx, py, V ? 900 : 860, [[0, 'rgba(150,255,210,.62)'], [.5, 'rgba(70,190,150,.22)'], [1, 'rgba(40,160,120,0)']]); g.fillRect(0, 0, W, H); g.restore();
  const siete = (z, c, lw) => { line(g, -z * .24, -z * .36, z * .25, -z * .36, c, lw); line(g, z * .25, -z * .36, -z * .08, z * .42, c, lw); line(g, -z * .17, z * .03, z * .21, 0, c, lw); };
  for (const [x, y, r] of [[-225, 30, -.36], [225, 30, .36], [-120, -40, -.17], [120, -40, .17], [0, 0, -.03]]) { const m = x === 0; g.save(); g.translate(cx + x * k, py + y * k); g.rotate(r); g.scale(k, k); g.shadowColor = 'rgba(0,0,0,.55)'; g.shadowBlur = 40; rect(g, -215, -300, 430, 600, m ? '#fffdf0' : '#d8d4bc', INK, 8, 6); g.shadowBlur = 0; for (let q = 0; q < 9; q++) line(g, -180, -240 + q * 62, 180, -240 + q * 62, 'rgba(70,90,120,.22)', 4); if (m) { siete(470, '#1c2f86', 46); g.save(); g.rotate(-.1); g.beginPath(); g.ellipse(0, 0, 236, 268, 0, .2, 6.9); g.lineWidth = 20; g.lineCap = 'round'; g.strokeStyle = '#e02a1c'; g.stroke(); g.restore(); } else { g.globalAlpha = .6; g.translate(x < 0 ? -120 : 120, -170); siete(120, '#2a3f8a', 13); } g.restore(); }
  actor(g, 'ines', V ? 850 : 1530, V ? 1010 : 470, V ? 8 : 9.8, { key: '#b8ffe0', sd: -1, wash: 'rgba(90,220,170,.08)', fig: { ex: 'shock', look: -.6, tilt: .05 } });
  actor(g, 'dizon', V ? 230 : 395, V ? 1000 : 480, V ? 8 : 9.8, { key: '#b8ffe0', sd: 1, wash: 'rgba(10,30,30,.34)', fig: { ex: 'smirk', look: .6, tilt: -.03 } });
  const y0 = V ? 1230 : 600, y1 = V ? 1480 : 830; g.fillStyle = lingrad(g, 0, y0, 0, y1, [[0, 'rgba(6,7,14,0)'], [.7, 'rgba(6,7,14,.88)'], [1, 'rgba(6,7,14,1)']]); g.fillRect(0, y0, W, H - y0);
  g.save(); g.globalCompositeOperation = 'lighter'; g.translate(cx, V ? 1690 : 950); g.scale(1, V ? .42 : .2); g.fillStyle = radgrad(g, 0, 0, W * .55, [[0, 'rgba(255,50,30,.45)'], [1, 'rgba(255,50,30,0)']]); g.fillRect(-W, -W, 2 * W, 2 * W); g.restore();
  const T = (t, y, z, c, gl) => { g.save(); g.font = `900 ${z}px Cinzel`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.lineJoin = 'round'; g.shadowColor = gl; g.shadowBlur = 46; g.strokeStyle = '#04080a'; g.lineWidth = z * .12; g.strokeText(t, cx, y); g.shadowBlur = 0; g.strokeText(t, cx, y); g.fillStyle = lingrad(g, 0, y - z * .4, 0, y + z * .42, c); g.fillText(t, cx, y); g.restore(); };
  const A = [[0, '#ffffff'], [.46, '#e8fff6'], [.52, '#9ad8c4'], [1, '#f2fffa']], B = [[0, '#ffe0d4'], [.46, '#ff8a70'], [.52, '#e0301e'], [1, '#ff7a5c']];
  const pill = (t, y, z) => { g.save(); g.font = `700 ${z}px MiSans`; const w = g.measureText(t).width + z * 1.4; rect(g, cx - w / 2, y - z * .78, w, z * 1.56, '#ff5a40', '#1c0806', 4, z * .78); ui(g, t, cx, y + z * .03, z, '#fff'); g.restore(); };
  if (V) { pill('TIME OF DEATH: TOMORROW · EP 4', 1400, 46); T('ANG 7', 1546, 130, A, '#5fd8b8'); T('NA MAY GUHIT', 1706, 112, B, '#ff3a20'); } else { pill('TIME OF DEATH: TOMORROW · EPISODE 4', 716, 42); T('ANG 7', 818, 130, A, '#5fd8b8'); T('NA MAY GUHIT', 966, 168, B, '#ff3a20'); }
}

// TIME OF DEATH: TOMORROW · Episode 1 key art. Her kitchen at 9:14: the clock like a moon, Ines looking at us, and Celia coming apart into scraps of paper.
import { drawScene, V } from './moves.js';
import { W, H, tex, ui, lingrad, radgrad, rect, line, circ, poly, rng, INK } from './stage.js';
import { actor } from './poster.js';
import { VAR } from './locations.js';
import { BY } from './tep1.js';
const cx = W / 2;
export function poster(g) {
  const s = BY['7h']; g.drawImage(tex(W, H, (q) => { for (const k in VAR) delete VAR[k]; Object.assign(VAR, s.v || {}, { walangrelo: 1 }); const c = tex(W, H, (p) => drawScene(p, { ...s, fg: null, act: () => () => {}, over: null, bl: 1 }, 1, 1, 1)); const z = V ? 1.5 : 1.5; q.filter = 'blur(7px) brightness(1.15)'; q.drawImage(c, cx - W * z / 2, V ? -420 : -330, W * z, H * z); q.filter = 'none'; q.globalCompositeOperation = 'multiply'; q.fillStyle = '#8c9ccc'; q.fillRect(0, 0, W, H); }), 0, 0);
  // the clock, 9:14
  const kx = V ? 540 : 985, ky = V ? 420 : 330, R = V ? 330 : 290; g.save(); g.globalCompositeOperation = 'lighter'; g.fillStyle = radgrad(g, kx, ky, R * 2.3, [[0, 'rgba(255,90,60,.75)'], [.45, 'rgba(255,60,40,.3)'], [1, 'rgba(255,40,20,0)']]); g.fillRect(0, 0, W, H); g.restore();
  circ(g, kx, ky, R, '#1a1210', INK, 8); circ(g, kx, ky, R * .9, '#fbeedd'); for (let i = 0; i < 60; i++) { const a = i * Math.PI / 30, b = i % 5 ? .83 : .74; line(g, kx + Math.sin(a) * R * b, ky - Math.cos(a) * R * b, kx + Math.sin(a) * R * .87, ky - Math.cos(a) * R * .87, '#2a1a16', i % 5 ? 4 : 11); }
  const hand = (m, l, w, c) => { const a = m * Math.PI / 30; line(g, kx - Math.sin(a) * R * .12, ky + Math.cos(a) * R * .12, kx + Math.sin(a) * R * l, ky - Math.cos(a) * R * l, c, w); }; hand(46.2, .5, 24, '#1a1210'); hand(14, .72, 17, '#1a1210'); hand(0, .8, 7, '#e0301e'); circ(g, kx, ky, 20, '#e0301e', INK, 4);
  // Celia, whole on one side, scraps of paper on the other
  const X = V ? 780 : 1370, Y = V ? 760 : 460, Z = V ? 8 : 8.6, e0 = V ? 800 : 1400, e1 = V ? 1010 : 1650; const r = rng(12);
  g.drawImage(tex(W, H, (q) => { actor(q, 'celia', X, Y, Z, { key: '#ff9a78', sd: -1, wash: 'rgba(255,90,60,.1)', fig: { ex: 'worried', look: -.5, tilt: .05 } }); q.globalCompositeOperation = 'destination-out'; q.fillStyle = lingrad(q, e0, 0, e1, 0, [[0, 'rgba(0,0,0,0)'], [1, 'rgba(0,0,0,.94)']]); q.fillRect(0, 0, W, H); q.fillStyle = '#000'; for (let i = 0; i < 90; i++) { const k = Math.pow(r(), .7), x = e0 + (e1 - e0) * (k * 1.25), y = Y - 330 + r() * 900, z = 12 + 44 * k; q.save(); q.translate(x, y); q.rotate(r() * 3); q.fillRect(-z / 2, -z / 2, z, z * .8); q.restore(); } }), 0, 0);
  for (let i = 0; i < 74; i++) { const k = r(), x = e0 + 70 + (W - e0) * k * 1.02, y = Y - 340 + r() * (V ? 900 : 800) - 130 * k, z = 14 + 34 * r(); g.save(); g.globalAlpha = .95 - .35 * k; g.translate(x, y); g.rotate(r() * 6); poly(g, [[-z / 2, -z * .4], [z / 2, -z * .46], [z * .46, z * .4], [-z * .44, z * .36]], ['#f6ecd2', '#eadcb8', '#ffd9a8', '#f2c84c'][i % 4], INK, 2.4); line(g, -z * .28, -z * .08, z * .28, -z * .1, '#8a7a5a', 2.4); line(g, -z * .28, z * .12, z * .16, z * .1, '#8a7a5a', 2.4); g.restore(); }
  actor(g, 'ines', V ? 330 : 520, V ? 850 : 470, V ? 9.6 : 10, { key: '#9ab8ff', sd: -1, wash: 'rgba(90,120,230,.1)', fig: { ex: 'shock', look: .5, tilt: -.04 } });
  const y0 = V ? 1230 : 600, y1 = V ? 1480 : 830; g.fillStyle = lingrad(g, 0, y0, 0, y1, [[0, 'rgba(6,7,14,0)'], [.7, 'rgba(6,7,14,.88)'], [1, 'rgba(6,7,14,1)']]); g.fillRect(0, y0, W, H - y0);
  g.save(); g.globalCompositeOperation = 'lighter'; g.translate(cx, V ? 1690 : 950); g.scale(1, V ? .42 : .2); g.fillStyle = radgrad(g, 0, 0, W * .55, [[0, 'rgba(255,50,30,.5)'], [1, 'rgba(255,50,30,0)']]); g.fillRect(-W, -W, 2 * W, 2 * W); g.restore();
  const T = (t, y, z, c, gl) => { g.save(); g.font = `900 ${z}px Cinzel`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.lineJoin = 'round'; g.shadowColor = gl; g.shadowBlur = 46; g.strokeStyle = '#04080a'; g.lineWidth = z * .12; g.strokeText(t, cx, y); g.shadowBlur = 0; g.strokeText(t, cx, y); g.fillStyle = lingrad(g, 0, y - z * .4, 0, y + z * .42, c); g.fillText(t, cx, y); g.restore(); };
  const A = [[0, '#ffffff'], [.46, '#e8fff6'], [.52, '#9ad8c4'], [1, '#f2fffa']], B = [[0, '#ffe0d4'], [.46, '#ff8a70'], [.52, '#e0301e'], [1, '#ff7a5c']];
  const pill = (t, y, z) => { g.save(); g.font = `700 ${z}px MiSans`; const w = g.measureText(t).width + z * 1.4; rect(g, cx - w / 2, y - z * .78, w, z * 1.56, '#ff5a40', '#1c0806', 4, z * .78); ui(g, t, cx, y + z * .03, z, '#fff'); g.restore(); };
  if (V) { pill('TIME OF DEATH: TOMORROW · EP 1', 1400, 46); T('ANG BABAE SA', 1548, 116, A, '#5fd8b8'); T('WINDOW 3', 1712, 178, B, '#ff3a20'); } else { pill('TIME OF DEATH: TOMORROW · EPISODE 1', 716, 42); T('ANG BABAE SA', 818, 112, A, '#5fd8b8'); T('WINDOW 3', 966, 190, B, '#ff3a20'); }
}

// TIME OF DEATH: TOMORROW · Episode 3 key art. Three knocks: the door is open, someone stands in the light with a bag of bread; Rita and Ines see him.
import { drawScene, V } from './moves.js';
import { W, H, tex, ui, lingrad, radgrad, rect, line, circ, ell, poly, rng, INK } from './stage.js';
import { actor } from './poster.js';
import { VAR } from './locations.js';
import { CAST } from './cast.js';
import { BY } from './tep3.js';
const cx = W / 2;
export function poster(g) {
  const s = BY['7q']; g.drawImage(tex(W, H, (q) => { for (const k in VAR) delete VAR[k]; Object.assign(VAR, { ...(s.v || {}) }); CAST.ines.id = false; const c = tex(W, H, (p) => drawScene(p, { ...s, fg: null, act: () => () => {}, over: null, bl: 1 }, 1, 1, 1)); q.filter = 'blur(7px) brightness(.62)'; q.drawImage(c, -W * .1, V ? -260 : -120, W * 1.2, H * 1.2); q.filter = 'none'; }), 0, 0);
  const dw = V ? 560 : 500, y0d = V ? 110 : 24, dh = V ? 1330 : 860, x0 = cx - dw / 2, yb = y0d + dh;
  g.save(); g.globalCompositeOperation = 'lighter'; g.fillStyle = radgrad(g, cx, y0d + dh * .42, dw * 2, [[0, 'rgba(255,190,90,.95)'], [.45, 'rgba(255,140,50,.36)'], [1, 'rgba(255,110,30,0)']]); g.fillRect(0, 0, W, H); g.restore();
  rect(g, x0 - 34, y0d - 34, dw + 68, dh + 60, '#3a2418', INK, 9, 8); g.fillStyle = lingrad(g, 0, y0d, 0, yb, [[0, '#fff3c4'], [.5, '#ffcf6a'], [1, '#f09a30']]); g.fillRect(x0, y0d, dw, dh);
  poly(g, [[x0 + dw, y0d], [x0 + dw + (V ? 120 : 130), y0d - 24], [x0 + dw + (V ? 120 : 130), yb], [x0 + dw, yb]], '#5a3826', INK, 8); circ(g, x0 + dw + 26, y0d + dh * .5, 17, '#e0b050', INK, 5);
  // the one who knocks
  const f = V ? 1.5 : 1.16; g.save(); g.translate(cx, y0d + (V ? 800 : 640)); g.scale(f, f); const K = '#0b0910'; circ(g, 0, -395, 88, K); g.beginPath(); g.moveTo(-172, 260); g.bezierCurveTo(-182, -190, -150, -292, -42, -314); g.lineTo(42, -314); g.bezierCurveTo(150, -292, 182, -190, 172, 260); g.closePath(); g.fillStyle = K; g.fill(); g.save(); g.clip(); for (let k = 0; k < 8; k++) { g.beginPath(); g.moveTo(-190, -235 + k * 62); g.quadraticCurveTo(0, -205 + k * 62, 190, -235 + k * 62); g.lineWidth = 20; g.strokeStyle = 'rgba(150,120,110,.34)'; g.stroke(); } g.restore(); g.restore();
  g.save(); g.translate(cx, y0d + (V ? 590 : 498)); g.rotate(-.04); const p = V ? 1.25 : .96; g.scale(p, p); for (const [x, y] of [[-62, -112], [0, -130], [62, -110]]) ell(g, x, y, 48, 34, '#e0a050', INK, 6); poly(g, [[-122, -104], [-90, -84], [-60, -106], [-30, -84], [0, -106], [30, -84], [60, -106], [90, -84], [122, -104], [112, 130], [-112, 130]], '#c89a62', INK, 7); rect(g, -86, -44, 172, 96, '#fffdf2', INK, 4, 5); ui(g, 'PARA KAY', 0, -18, 26, '#3a2a20', { w: 700 }); ui(g, 'RITA', 0, 22, 50, '#c8281c', { w: 700 }); g.restore();
  actor(g, 'ines', V ? 865 : 1500, V ? 960 : 470, V ? 8 : 9.8, { key: '#ffc878', sd: -1, wash: 'rgba(255,160,70,.10)', fig: { ex: 'shock', look: -.6, tilt: .05 } });
  actor(g, 'rita', V ? 215 : 420, V ? 940 : 470, V ? 8 : 9.8, { key: '#ffc878', sd: 1, wash: 'rgba(255,160,70,.10)', fig: { ex: 'shock', look: .6, tilt: -.05 } });
  const y0 = V ? 1230 : 600, y1 = V ? 1480 : 830; g.fillStyle = lingrad(g, 0, y0, 0, y1, [[0, 'rgba(6,7,14,0)'], [.7, 'rgba(6,7,14,.88)'], [1, 'rgba(6,7,14,1)']]); g.fillRect(0, y0, W, H - y0);
  g.save(); g.globalCompositeOperation = 'lighter'; g.translate(cx, V ? 1690 : 950); g.scale(1, V ? .42 : .2); g.fillStyle = radgrad(g, 0, 0, W * .55, [[0, 'rgba(255,50,30,.45)'], [1, 'rgba(255,50,30,0)']]); g.fillRect(-W, -W, 2 * W, 2 * W); g.restore();
  const T = (t, y, z, c, gl) => { g.save(); g.font = `900 ${z}px Cinzel`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.lineJoin = 'round'; g.shadowColor = gl; g.shadowBlur = 46; g.strokeStyle = '#04080a'; g.lineWidth = z * .12; g.strokeText(t, cx, y); g.shadowBlur = 0; g.strokeText(t, cx, y); g.fillStyle = lingrad(g, 0, y - z * .4, 0, y + z * .42, c); g.fillText(t, cx, y); g.restore(); };
  const A = [[0, '#ffffff'], [.46, '#e8fff6'], [.52, '#9ad8c4'], [1, '#f2fffa']], B = [[0, '#ffe0d4'], [.46, '#ff8a70'], [.52, '#e0301e'], [1, '#ff7a5c']];
  const pill = (t, y, z) => { g.save(); g.font = `700 ${z}px MiSans`; const w = g.measureText(t).width + z * 1.4; rect(g, cx - w / 2, y - z * .78, w, z * 1.56, '#ff5a40', '#1c0806', 4, z * .78); ui(g, t, cx, y + z * .03, z, '#fff'); g.restore(); };
  if (V) { pill('TIME OF DEATH: TOMORROW · EP 3', 1400, 46); T('NAGTATAGO ANG', 1548, 102, A, '#5fd8b8'); T('MGA PATAY', 1706, 148, B, '#ff3a20'); } else { pill('TIME OF DEATH: TOMORROW · EPISODE 3', 716, 42); T('NAGTATAGO ANG', 818, 118, A, '#5fd8b8'); T('MGA PATAY', 966, 196, B, '#ff3a20'); }
}

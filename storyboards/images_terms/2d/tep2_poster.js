// TIME OF DEATH: TOMORROW · Episode 2 key art. San Lazaro under a big moon: someone stands in front of it, a phone rings in the one coffin that should be silent.
import { drawScene, V } from './moves.js';
import { W, H, tex, ui, lingrad, radgrad, rect, line, circ, ell, poly, rng, INK } from './stage.js';
import { actor } from './poster.js';
import { VAR } from './locations.js';
import { CAST } from './cast.js';
import { kahon } from './tep2_libing.js';
import { BY } from './tep2.js';
const cx = W / 2;
export function poster(g) {
  const s = BY['8o']; g.drawImage(tex(W, H, (q) => { for (const k in VAR) delete VAR[k]; Object.assign(VAR, { bukas: 10, walangbuwan: 1 }); CAST.ines.id = false; const c = tex(W, H, (p) => drawScene(p, { ...s, fg: null, act: () => () => {}, over: null, bl: 1 }, 1, 1, 1)); const z = V ? 1.25 : 1.3; q.filter = 'blur(4px) brightness(1.2)'; q.drawImage(c, cx - W * z / 2, V ? -380 : -190, W * z, H * z); q.filter = 'none'; }), 0, 0);
  const kx = V ? 540 : 960, ky = V ? 430 : 236, R = V ? 330 : 212;
  g.save(); g.globalCompositeOperation = 'lighter'; g.fillStyle = radgrad(g, kx, ky, R * 2.5, [[0, 'rgba(170,200,255,.8)'], [.4, 'rgba(110,150,240,.34)'], [1, 'rgba(80,120,220,0)']]); g.fillRect(0, 0, W, H); g.restore();
  circ(g, kx, ky, R, '#eef0dc'); for (const [x, y, q] of [[-.45, -.4, .2], [.5, -.45, .14], [.56, .2, .22], [-.6, .25, .15], [-.1, -.68, .1]]) circ(g, kx + x * R, ky + y * R, q * R, 'rgba(176,186,178,.55)');
  // someone in front of the moon
  const f = V ? 1.16 : .72; g.save(); g.translate(kx, ky + R * 1.3); g.scale(f, f); g.fillStyle = '#0a0c16'; circ(g, 0, -395, 82, '#0a0c16'); g.beginPath(); g.moveTo(-158, 60); g.bezierCurveTo(-168, -190, -140, -292, -40, -312); g.lineTo(40, -312); g.bezierCurveTo(140, -292, 168, -190, 158, 60); g.closePath(); g.fill(); g.restore();
  // the coffin that rings
  const kY = V ? 1330 : 770, z = V ? 7.4 : 5; g.save(); g.globalCompositeOperation = 'lighter'; g.fillStyle = radgrad(g, cx, kY - 46 * z, 105 * z, [[0, 'rgba(130,180,255,.95)'], [.5, 'rgba(90,140,255,.4)'], [1, 'rgba(90,140,255,0)']]); g.fillRect(0, 0, W, H); g.restore(); g.save(); g.translate(cx, kY); g.scale(z, z); kahon(g, 1, 1, 10); g.restore();
  actor(g, 'isko', V ? 850 : 1480, V ? 830 : 470, V ? 8 : 9.4, { key: '#9ab8ff', sd: 1, wash: 'rgba(90,120,230,.14)', fig: { ex: 'shock', look: -.6, tilt: .05 } });
  actor(g, 'ines', V ? 230 : 440, V ? 860 : 470, V ? 8.8 : 10, { key: '#9ab8ff', sd: -1, wash: 'rgba(90,120,230,.14)', fig: { ex: 'shock', look: .6, tilt: -.05 } });
  g.save(); g.translate(cx, kY - (V ? 78 : 58) * z); g.rotate(.1); const p = V ? 1.05 : .82; g.scale(p, p); g.shadowColor = '#9ac0ff'; g.shadowBlur = 80; rect(g, -92, -170, 184, 340, '#12141c', INK, 7, 26); g.shadowBlur = 0; rect(g, -78, -156, 156, 312, '#25408c', null, 0, 16); ui(g, 'TUMATAWAG', 0, -98, 22, '#c8d8ff', { w: 400 }); ui(g, 'INES', 0, -50, 58, '#fff'); circ(g, 0, 28, 32, '#9ab4f4'); circ(g, 0, 20, 11, '#25408c'); ell(g, 0, 42, 18, 9, '#25408c'); circ(g, -40, 112, 23, '#e0402e', INK, 4); circ(g, 40, 112, 23, '#3aa850', INK, 4); for (const q of [-1, 1]) for (const k of [0, 1]) { g.beginPath(); g.arc(0, -30, 130 + k * 34, q > 0 ? -.5 : Math.PI - .5, q > 0 ? .5 : Math.PI + .5); g.strokeStyle = '#dce8ff'; g.lineWidth = 9; g.lineCap = 'round'; g.stroke(); } g.restore();
  const r = rng(4); for (let i = 0; i < 70; i++) { const x = r() * W, y = r() * H; line(g, x, y, x - 7, y + 46, 'rgba(200,216,250,.28)', 3); }
  const y0 = V ? 1230 : 600, y1 = V ? 1480 : 830; g.fillStyle = lingrad(g, 0, y0, 0, y1, [[0, 'rgba(6,7,14,0)'], [.7, 'rgba(6,7,14,.88)'], [1, 'rgba(6,7,14,1)']]); g.fillRect(0, y0, W, H - y0);
  g.save(); g.globalCompositeOperation = 'lighter'; g.translate(cx, V ? 1690 : 950); g.scale(1, V ? .42 : .2); g.fillStyle = radgrad(g, 0, 0, W * .55, [[0, 'rgba(255,50,30,.45)'], [1, 'rgba(255,50,30,0)']]); g.fillRect(-W, -W, 2 * W, 2 * W); g.restore();
  const T = (t, y, z, c, gl) => { g.save(); g.font = `900 ${z}px Cinzel`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.lineJoin = 'round'; g.shadowColor = gl; g.shadowBlur = 46; g.strokeStyle = '#04080a'; g.lineWidth = z * .12; g.strokeText(t, cx, y); g.shadowBlur = 0; g.strokeText(t, cx, y); g.fillStyle = lingrad(g, 0, y - z * .4, 0, y + z * .42, c); g.fillText(t, cx, y); g.restore(); };
  const A = [[0, '#ffffff'], [.46, '#e8fff6'], [.52, '#9ad8c4'], [1, '#f2fffa']], B = [[0, '#ffe0d4'], [.46, '#ff8a70'], [.52, '#e0301e'], [1, '#ff7a5c']];
  const pill = (t, y, z) => { g.save(); g.font = `700 ${z}px MiSans`; const w = g.measureText(t).width + z * 1.4; rect(g, cx - w / 2, y - z * .78, w, z * 1.56, '#ff5a40', '#1c0806', 4, z * .78); ui(g, t, cx, y + z * .03, z, '#fff'); g.restore(); };
  if (V) { pill('TIME OF DEATH: TOMORROW · EP 2', 1400, 46); T('LABING-ISANG', 1548, 124, A, '#5fd8b8'); T('KABAONG', 1712, 172, B, '#ff3a20'); } else { pill('TIME OF DEATH: TOMORROW · EPISODE 2', 716, 42); T('LABING-ISANG', 818, 118, A, '#5fd8b8'); T('KABAONG', 966, 200, B, '#ff3a20'); }
}

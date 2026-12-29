// CRY FOR ME · things out of focus near the lens
import { W, H, tex, rect, circ, line, curve } from './stage.js';
import { V, sin } from './moves.js';
const blur = (g, b, fn) => { const K = 6, m = tex(W / K, H / K, (q) => { q.filter = `blur(${b / K}px)`; q.scale(1 / K, 1 / K); fn(q); }); g.save(); g.imageSmoothingQuality = 'high'; g.drawImage(m, 0, 0, W, H); g.restore(); };
export const near = {
  // backs of the mourners in the last row
  pews: (g, t) => blur(g, 15, (q) => { const y = H * (V ? .9 : .86) + 30 * t; for (const [x, r, c] of V ? [[.1, 95, '#15161d'], [.92, 105, '#1b1a20']] : [[.08, 120, '#15161d'], [.3, 96, '#1d1b22'], [.8, 104, '#17181f'], [.97, 128, '#1b1a20']]) { circ(q, W * x, y + 3 * sin(t + x * 9), r, c); rect(q, W * x - r * 1.5, y + r * .8, r * 3, H * .4, c, null, 0, r * .7); } }),
  // black clothes hanging right by the lens
  rack: (g, t) => blur(g, 18, (q) => { const x = W * (V ? .0 : .02) - 26 * t; rect(q, x - 200, H * .1, W * .34 + 60, 16, '#8a929c'); for (let i = 0; i < 4; i++) rect(q, x - 120 + i * W * .07, H * .12, W * .062, H * (.62 + .05 * (i % 2)), ['#14151b', '#1c1d25', '#101117', '#22222b'][i], null, 0, 40); }),
  jambs: (g, t) => blur(g, 24, (q) => { rect(q, -60, -40, W * (V ? .13 : .17) + 10 * t, H + 80, '#120d10'); rect(q, W * (V ? .94 : .92), -40, W * .3, H + 80, '#120d10'); }) };

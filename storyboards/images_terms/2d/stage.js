// TERMS & CONDITIONS set engine: real one-point perspective rooms in metres (x right, y up from the floor, z away from the camera),
// a light map multiplied over the painted set, glossy floor reflections and bloom. at(x,y,z,fn) draws flat props in centimetres, y down.
import { W, H, INK, rng, rect, poly, ell, circ, line, curve, text, lingrad, radgrad, tex } from './gfx.js';
export const cam = { x: 0, y: 1.5, z: 0, f: 1100, hy: H * .5, cx: W / 2 };
export const MOVE = { x: null, y: null, f: 1, fr: 0, sec: 0, hy: null, cx: null, z: null };   // camera move of a directed scene
export const setCam = (o) => { Object.assign(cam, { x: 0, y: 1.5, z: 0, f: 1100, hy: H * .5, cx: W / 2 }, o); if (MOVE.hy != null) cam.hy = MOVE.hy; if (MOVE.cx != null) cam.cx = MOVE.cx; if (MOVE.z != null) cam.z = MOVE.z; if (MOVE.x != null) cam.x = MOVE.x; if (MOVE.y != null) cam.y = MOVE.y; cam.f *= MOVE.f; };
export const P = (x, y, z) => { const s = cam.f / Math.max(.15, z - cam.z); return [cam.cx + (x - cam.x) * s, cam.hy - (y - cam.y) * s, s]; };
export const Q = (g, pts, fill, lw = 0, st = INK) => poly(g, pts.map(p => P(...p)), fill, lw ? st : null, lw);
export const L = (g, a, b, col, lw = 2) => { const p = P(...a), q = P(...b); line(g, p[0], p[1], q[0], q[1], col, lw); };
export const at = (g, x, y, z, fn) => { const [a, b, s] = P(x, y, z); g.save(); g.translate(a, b); g.scale(s / 100, s / 100); fn(g); g.restore(); };
export const mix = (h, f) => { const n = parseInt(h.slice(1), 16), t = f < 0 ? 0 : 255, p = Math.abs(f), k = (v) => Math.round((t - v) * p + v); return `rgb(${k(n >> 16)},${k(n >> 8 & 255)},${k(n & 255)})`; };
export function box(g, x, y, z, w, h, d, col, lw = 3) {   // x,z = centre of the front face, y = bottom
  const x0 = x - w / 2, x1 = x + w / 2, z1 = z + d, y1 = y + h;
  if (cam.y > y1) Q(g, [[x0, y1, z], [x1, y1, z], [x1, y1, z1], [x0, y1, z1]], mix(col, .16), lw); else if (cam.y < y) Q(g, [[x0, y, z], [x1, y, z], [x1, y, z1], [x0, y, z1]], mix(col, -.45), lw);
  if (cam.x > x1) Q(g, [[x1, y, z], [x1, y1, z], [x1, y1, z1], [x1, y, z1]], mix(col, -.28), lw); else if (cam.x < x0) Q(g, [[x0, y, z], [x0, y1, z], [x0, y1, z1], [x0, y, z1]], mix(col, -.28), lw);
  Q(g, [[x0, y, z], [x1, y, z], [x1, y1, z], [x0, y1, z]], col, lw); }
// wide blurs are done at a third of the size: same picture, a fraction of the time
export const soften = (src, b, k = 3) => tex(W / k, H / k, (q) => { q.imageSmoothingQuality = 'high'; q.filter = `blur(${b / k}px)`; q.drawImage(src, 0, 0, W / k, H / k); });
let RM = null;
export function room(g, o) { RM = o; const { x0, x1, h, z, floor, wall, side = wall, ceil } = o, n = .3 + cam.z, a = P(x0, 0, z), b = P(x1, h, z);
  g.fillStyle = '#000'; g.fillRect(0, 0, W, H);
  Q(g, [[x0, 0, n], [x1, 0, n], [x1, 0, z], [x0, 0, z]], floor); if (ceil) Q(g, [[x0, h, n], [x1, h, n], [x1, h, z], [x0, h, z]], ceil);
  for (const x of [x0, x1]) { const e = P(x, 1, z)[0]; Q(g, [[x, 0, n], [x, h, n], [x, h, z], [x, 0, z]], lingrad(g, x === x0 ? 0 : W, 0, e, 0, [[0, mix(side, -.35)], [1, side]])); }
  rect(g, a[0], b[1], b[0] - a[0], a[1] - b[1], wall);
  for (const x of [x0, x1]) { L(g, [x, 0, z], [x, h, z], 'rgba(0,0,0,.45)', 3); L(g, [x, 0, n], [x, 0, z], 'rgba(0,0,0,.5)', 4); if (ceil) L(g, [x, h, n], [x, h, z], 'rgba(0,0,0,.45)', 3); }
  L(g, [x0, 0, z], [x1, 0, z], 'rgba(0,0,0,.5)', 4); if (ceil) L(g, [x0, h, z], [x1, h, z], 'rgba(0,0,0,.45)', 3); }
export function planks(g, x0, x1, z, step, col, lw = 2, seed = 4) { const r = rng(seed); for (let x = x0; x <= x1; x += step) { L(g, [x, 0, .4 + cam.z], [x, 0, z], col, lw); for (let q = cam.z + 1 + r() * 2; q < z; q += 1.4 + r() * 2) L(g, [x, 0, q], [x + step, 0, q], col, lw); } }
export function tiles(g, x0, x1, z, s, col, lw = 2, y = 0) { for (let x = x0; x <= x1 + .01; x += s) L(g, [x, y, .4 + cam.z], [x, y, z], col, lw); for (let q = Math.ceil(cam.z) + .6; q <= z; q += s) L(g, [x0, y, q], [x1, y, q], col, lw); }
export function reflect(g, z, a = .3, blur = 5) { const y = P(0, 0, z)[1], c = soften(g.canvas, blur), m = tex(W, H, (q) => { q.translate(0, 2 * y); q.scale(1, -1); q.drawImage(c, 0, 0, W, H); q.setTransform(1, 0, 0, 1, 0, 0); q.globalCompositeOperation = 'destination-in'; q.fillStyle = lingrad(q, 0, y, 0, H, [[0, '#000'], [1, 'rgba(0,0,0,.12)']]); q.fillRect(0, 0, W, H); });
  g.save(); g.beginPath(); { const n = .3 + cam.z, q = RM ? [[RM.x0, 0, n], [RM.x1, 0, n], [RM.x1, 0, RM.z], [RM.x0, 0, RM.z]].map(p => P(...p)) : [[0, H], [W, H], [W, y], [0, y]]; q.forEach((p, i) => g[i ? 'lineTo' : 'moveTo'](p[0], p[1])); } g.clip(); g.globalAlpha = a; g.drawImage(m, 0, 0); g.restore(); }
// lights: [x, y, z, radius in metres, colour, strength]; amb: ambient colour of the unlit room
export function light(g, amb, list) { const m = tex(W / 4, H / 4, (q) => { q.scale(.25, .25); q.fillStyle = amb; q.fillRect(0, 0, W, H); q.globalCompositeOperation = 'lighter'; for (const [x, y, z, r, col, a = 1, sq = 1] of list) { const [X, Y, s] = P(x, y, z); q.save(); q.globalAlpha = a; q.translate(X, Y); q.scale(1, sq); q.fillStyle = radgrad(q, 0, 0, r * s, [[0, col], [.3, col + 'b0'], [.65, col + '40'], [1, col + '00']]); q.fillRect(-r * s, -r * s, 2 * r * s, 2 * r * s); q.restore(); } });
  g.save(); g.globalCompositeOperation = 'multiply'; g.imageSmoothingQuality = 'high'; g.drawImage(m, 0, 0, W, H); g.restore(); }
export function glo(g, x, y, z, r, col, a = .6) { const [X, Y, s] = P(x, y, z); g.save(); g.globalCompositeOperation = 'lighter'; g.globalAlpha = a; g.fillStyle = radgrad(g, X, Y, r * s, [[0, col], [.3, col + '70'], [1, col + '00']]); g.fillRect(X - r * s, Y - r * s, 2 * r * s, 2 * r * s); g.restore(); }
const clipTo = (g, x0, y0, x1, y1) => { g.beginPath(); g.rect(x0, y0, x1 - x0, y1 - y0); g.clip(); };   // a filter only costs what it covers
export function beam(g, a, b, wa, wb, col, al = .3) { const p = P(...a), q = P(...b), K = 6, bl = Math.max(4, Math.min(16, wb * q[2] / K * .22)); const m = tex(W / K, H / K, (o) => { o.filter = `blur(${bl}px)`; o.scale(1 / K, 1 / K); poly(o, [[p[0] - wa * p[2], p[1]], [p[0] + wa * p[2], p[1]], [q[0] + wb * q[2], q[1]], [q[0] - wb * q[2], q[1]]], lingrad(o, p[0], p[1], q[0], q[1], [[0, col], [.7, col + '70'], [1, col + '00']])); }); g.save(); g.setTransform(1, 0, 0, 1, 0, 0); g.globalCompositeOperation = 'lighter'; g.globalAlpha = al; g.imageSmoothingQuality = 'high'; g.drawImage(m, 0, 0, W, H); g.restore(); }
export function shadow(g, x, z, w, d, a = .45) { const [X, Y, s] = P(x, 0, z), t = P(x, 0, z + d / 2)[1], b = P(x, 0, z - d / 2)[1]; g.save(); { const rx = Math.abs(w / 2 * s) + 30, ry = Math.max(4, (b - t) / 2) + 30; clipTo(g, X - rx, Y - ry, X + rx, Y + ry); } g.filter = 'blur(8px)'; ell(g, X, Y, w / 2 * s, Math.max(4, (b - t) / 2), `rgba(0,0,0,${a})`); g.restore(); }
let GRAIN = null;
export function grade(g, o = {}) { const small = tex(W / 4, H / 4, (q) => { q.filter = `brightness(${o.th ?? .95}) contrast(3.2) blur(9px)`; q.drawImage(g.canvas, 0, 0, W / 4, H / 4); });
  g.save(); g.globalCompositeOperation = 'lighter'; g.globalAlpha = o.bloom ?? .32; g.imageSmoothingQuality = 'high'; g.drawImage(small, 0, 0, W, H); g.restore();
  if (o.haze) { g.save(); g.globalCompositeOperation = 'screen'; g.fillStyle = o.haze; g.fillRect(0, 0, W, H); g.restore(); }
  const r = rng(12); g.save(); g.globalCompositeOperation = 'lighter'; for (let i = 0; i < (o.dust ?? 50); i++) circ(g, (r() * W + Math.sin(MOVE.sec * .7 + i) * 26 + MOVE.sec * 9) % W, (r() * H + H * 4 - MOVE.sec * (8 + i % 5 * 7)) % H, 1 + r() * 2.4, `rgba(255,255,255,${.04 + r() * .13})`); g.restore();
  { const k = H > W ? H / W * .8 : 1; g.save(); g.translate(W / 2, H * .5); g.scale(1, k); g.fillStyle = radgrad(g, 0, 0, W * (k > 1 ? .8 : .62), [[0, 'rgba(0,0,0,0)'], [.55, 'rgba(0,0,0,0)'], [1, `rgba(0,0,0,${(o.vig ?? .6) * (k > 1 ? .75 : 1)})`]]); g.fillRect(-W, -H, 2 * W, 2 * H); g.restore(); }
  const n = GRAIN || (GRAIN = tex(256, 256, (q) => { const d = q.createImageData(256, 256), k = rng(5); for (let i = 0; i < d.data.length; i += 4) { d.data[i] = d.data[i + 1] = d.data[i + 2] = 128 + (k() - .5) * 80; d.data[i + 3] = 255; } q.putImageData(d, 0, 0); }));
  g.save(); g.globalCompositeOperation = 'overlay'; g.globalAlpha = .11; g.fillStyle = g.createPattern(n, 'repeat'); g.translate(-(MOVE.fr * 97) % 256, -(MOVE.fr * 53) % 256); g.fillRect(0, 0, W + 256, H + 256); g.restore(); }
// a night city seen through glass; box in cm, y down, bottom-left origin at (x, y)
const CITY = new Map();
export function city(g, x, y, w, h, o = {}) { const key = JSON.stringify([w, h, o]), K = 5; let im = CITY.get(key); if (!im) { im = tex(w * K, h * K, (q) => { q.scale(K, K); cityStill(q, 0, 0, w, h, o); }); CITY.set(key, im); } const r = rng((o.seed || 3) + 77); g.save(); g.beginPath(); g.rect(x, y, w, h); g.clip(); g.imageSmoothingQuality = 'high'; g.drawImage(im, x, y, w, h);
  if (o.rain !== false) for (let i = 0; i < w * h / 700; i++) { const a = x + r() * w, b = y + (r() * h + MOVE.sec * h * (.55 + (i % 7) * .09)) % h, l = 3 + r() * 12; line(g, a, b, a - .6, b + l, 'rgba(205,225,255,.32)', .8); circ(g, a - .6, b + l, 1.1, 'rgba(230,240,255,.6)'); } g.restore(); }
function cityStill(g, x, y, w, h, o) { const r = rng(o.seed || 3); g.save(); g.beginPath(); g.rect(x, y, w, h); g.clip(); g.fillStyle = lingrad(g, 0, y, 0, y + h, o.sky || [[0, '#070d22'], [.6, '#1b2a55'], [1, '#6a4a78']]); g.fillRect(x, y, w, h);
  for (let k = 0; k < 3; k++) { let u = x - 20; while (u < x + w) { const bw = (22 + r() * 34) * (1 + k * .35) * (o.k || 1), bh = h * (.32 + r() * .5) * (1 - k * .2), top = y + h - bh; g.fillStyle = (o.day ? ['#b4c8d8', '#96afc4', '#7893ab'] : ['#223056', '#151f3e', '#0b1228'])[k]; g.fillRect(u, top, bw - 2, bh); const c = (3.4 + k) * (o.k || 1); for (let yy = top + c; yy < y + h; yy += c * 2.1) for (let xx = u + c * .8; xx < u + bw - c * 1.6; xx += c * 1.9) if (r() < (o.lit ?? .42)) { g.fillStyle = o.day ? `rgba(236,246,255,${.25 + r() * .35})` : r() < .7 ? `rgba(255,214,140,${.35 + r() * .65})` : `rgba(150,205,255,${.3 + r() * .6})`; g.fillRect(xx, yy, c, c * 1.1); }
    if (r() < .25 && !o.day) circ(g, u + bw / 2, top - 5, 1.8, '#ff5a4a'); if (o.neon && k === 1 && r() < .55) { g.fillStyle = ['#ff4f9a', '#38e0d0', '#ffb13b'][Math.floor(r() * 3)]; g.fillRect(u + 4, top + 12, 6, bh * .4); } u += bw + r() * 6; } } g.restore(); }
export const ui = (g, s, x, y, z, col, o = {}) => text(g, s, x, y, z, col, { w: 700, font: 'MiSans, Arial', ...o });
export { W, H, INK, rng, rect, poly, ell, circ, line, curve, text, lingrad, radgrad, tex };

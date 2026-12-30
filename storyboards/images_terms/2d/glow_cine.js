// GLOW UP · camera department: wide, warm and a little handheld while she is happy; every part after the bridge gets cooler, slower and closer.
import { direct } from './ep1_cine.js';
const PL = { am: { c: .2, sh: '#3a2430', hi: '#fff4dc', leak: ['#ffc070', .1, .1, .22] }, in: { c: .22, sh: '#2c1c20', hi: '#fff2dc', leak: ['#ffb868', .8, .1, .2] }, pm: { c: .34, sh: '#141c34', hi: '#e8eef8', leak: ['#8fa8d8', .5, 0, .1], sat: .3 }, gabi: { c: .4, sh: '#0c1024', hi: '#fff0d8', leak: ['#ffb060', .4, .1, .12], sat: .12 } };
const last = {}; let n = 0;
export function camera(s, r0, z, me, x, own) { const seq = parseInt(s.id), pal = seq === 1 || seq >= 8 ? s.v.pal ? PL[s.v.pal] : PL.gabi : seq >= 6 ? PL.pm : seq === 2 || seq === 5 ? PL.in : PL.am, light = seq > 1 && seq < 6, L = last[s.set], other = L && L.me !== me && s.i - L.i < 3 ? L : null; let c;
  if (/wide|two|full|likod/.test(r0.name)) c = [{ a: [-.7, .1], y: 1.5, p: 1.14 }, { a: [.6, -.1], y: 1.3, p: 1.14 }, { a: [-.4, .4], y: 1.6, p: 1.12 }][n++ % 3];
  else { const d = other ? (other.x > x ? 1 : -1) : x < 0 ? 1 : -1, k = n++ % 3; c = k === 0 ? { a: [.5 * d, .1 * d], y: r0.h - .1, p: 1.14, bl: 4 } : k === 1 ? { a: [-.3 * d, .2 * d], y: r0.h + .2, p: 1.12, bl: 4 } : { a: [.3 * d, 0], y: r0.h, p: light ? 1.16 : 1.28, bl: light ? 4 : 8 }; }
  c = { ...c, hh: light ? .35 : seq >= 8 ? .1 : .2, ...own }; if (me) last[s.set] = { me, x, i: s.i }; direct(s, r0, z, c, pal); }

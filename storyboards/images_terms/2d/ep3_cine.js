// MOM ON DUTY · camera department: hand-set angles for the shots that carry the story, automatic coverage for the rest. Uses the rig of ep1_cine.js.
import { direct, FG, PAL } from './ep1_cine.js';
import { near } from './ep2_fg.js';
Object.assign(FG, near);
const P3 = { bed: { c: .34, sh: '#141c40', hi: '#fff2de', leak: ['#ffc070', .95, .5, .22] }, sala: { c: .28, sh: '#2a1a12', hi: '#fff4e2', leak: ['#ffd090', .9, 0, .24] }, rain: { c: .46, sh: '#0a1434', hi: '#eaf0ff', leak: ['#ffb060', .8, .3, .16] }, noah: { c: .4, sh: '#101a40', hi: '#eef2ff', leak: ['#ffe2b0', .9, .7, .16] }, lost: { c: .4, sh: '#0a1230', hi: '#dfe6f8', leak: ['#6f92e0', .1, .1, .14], sat: .24 }, alley: { c: .3, sh: '#241636', hi: '#fff0de', leak: ['#ff9a5a', .5, .2, .2] } };
const pal = (id, set, v) => set === 'bintana' ? P3.rain : set === 'nursery' ? P3.noah : set === 'lobby' ? PAL.corp : set === 'abroad' ? PAL.night : set === 'eskinita' ? P3.alley : v.day ? PAL.dawn : /^[78]/.test(id) ? P3.lost : set === 'silid' ? P3.bed : P3.sala;
const PLAN = {
  '1a': { a: [-1.1, 0], y: [2.3, 1.5], p: 1.24 }, '1c': { a: [-.4, .1], y: 1.0, p: 1.16, bl: 6 }, '1d': { a: [.5, .1], y: 1.3, p: 1.2, sx: [.42, .5], bl: 5 }, '1k': { a: [-.3, .1], y: 1.3, p: 1.3, bl: 8 },
  '2b': { a: [-.6, .1], y: [1.9, 1.4], p: 1.16 }, '2i': { a: [.6, -.2], y: [1.8, 1.4], p: 1.14 }, '2s': { a: [-.5, .3], y: 1.1, p: 1.2 }, '2u': { a: [.4, 0], y: 1.2, p: 1.26, bl: 7 },
  '3b': { a: [-.8, .1], y: [1.7, 1.1], p: 1.16 }, '3d': { a: [.4, 0], y: 1.15, p: 1.24, bl: 7 }, '3t': { a: [0, 0], y: [.5, 1], p: 1.24 }, '3v': { a: [-.5, .4], y: [1.0, 1.7], p: 1.1 },
  '4f': { a: [.4, 0], y: 1.0, p: 1.28, bl: 8 }, '5b': { a: [-.9, 0], y: 1.0, fg: 'jambs', p: 1.16 }, '5f': { a: [.4, 0], y: 1.15, p: 1.28, bl: 8 }, '6d': { a: [.4, 0], y: 1.05, p: 1.3, bl: 8 }, '6h': { a: [-.3, 0], y: 1.1, z: [-1.2, .8], bl: 8 },
  '7a': { a: [-1, .3], y: [1.9, 1.4], fg: 'jambs', p: 1.18 }, '7e': { a: [.5, 0], y: 1.1, hh: 1, p: 1.24, bl: 7 }, '7m': { a: [.6, .1], y: [1.3, 1.9], p: .92 },
  '8a': { a: [-.6, .3], y: [1.9, 1.3], hh: .8, p: 1.14 }, '8l': { a: [.4, 0], y: .95, p: 1.32, bl: 8 }, '8n': { a: [.3, 0], y: .95, z: [-1.1, .7], bl: 9 }, '8o': { a: [-.4, 0], y: 1.05, p: 1.3, bl: 8 },
  '9a': { a: [1.4, -.4], y: [.8, 1.4], p: 1.12 }, '9n': { a: [-.4, 0], y: 1.2, p: 1.26, bl: 8 }, '9r': { a: [.5, 0], y: 1.15, p: 1.32, bl: 8 },
  '10a': { a: [-.9, .1], y: [2.2, 1.3], p: 1.24 }, '10f': { a: [-.4, 0], y: 1.1, p: 1.28, bl: 7 }, '10m': { a: [.4, 0], y: 1.05, p: 1.28, bl: 8 }, '10p': { a: [-.4, .1], y: 1.2, p: 1.2, bl: 7 }, '10x': { a: [-.3, .1], y: .95, p: 1.28, bl: 7 },
  '11d': { a: [-.4, 0], y: 1.15, p: 1.34, bl: 9 }, '11f': { a: [.3, 0], y: 1.15, z: [-1.2, .9], bl: 9 }, '11h': { a: [-.6, .2], y: [1.2, 1.9], p: .88 }, '11i': { a: [.8, -.3], y: [1.3, 1.9], p: .9 } };
const last = {}; let n = 0;
export function camera(s, r0, z, me, x) { let c = PLAN[s.id]; const L = last[s.set], other = L && L.me !== me && s.i - L.i < 3 ? L : null, low = r0.h < 1.1;
  if (!c) { if (/wide|two|bed|fam/.test(r0.name)) c = [{ a: [-.8, .1], y: 1.5, p: 1.16 }, { a: [.7, -.1], y: 1.25, p: 1.16 }, { a: [-.5, .4], y: 1.7, p: 1.16 }][n++ % 3];
    else { const d = other ? (other.x > x ? 1 : -1) : x < 0 ? 1 : -1, k = n++ % 3; c = k === 0 ? { a: [.6 * d, .1 * d], y: r0.h - (low ? .02 : .15), p: 1.2, sx: [.5 - .08 * d, .5], bl: 5 } : k === 1 ? { a: [-.35 * d, .2 * d], y: r0.h + .25, p: 1.16, bl: 5 } : { a: [.4 * d, 0], y: r0.h, p: 1.26, bl: 7 }; } }
  if (me) last[s.set] = { me, x, i: s.i }; direct(s, r0, z, c, pal(s.id, s.set, s.v)); }

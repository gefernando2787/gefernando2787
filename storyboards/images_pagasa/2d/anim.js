// Turns a still storyboard shot into frame t (0..1 of the shot, sec = seconds into the shot).
// Camera eases from `from` to the shot's cam; characters breathe, blink, walk; per-shot extras below.
const ease = t => t < .5 ? 2 * t * t : 1 - (-2 * t + 2) ** 2 / 2;
const lerp = (a, b, t) => a + (b - a) * t;
const BLINKABLE = new Set(['neutral', 'smile', 'soft', 'sad', 'worried', 'firm', 'stunned', 'tired', 'hopeful', 'gossip', 'angry']);

// cam: start camera (partial; missing keys = end value). mv: { charIndex: [dx, dy] } start offset, character travels to its storyboard spot.
// o: option tweens { key: [from, to] }. fn(sh, t, sec): custom changes.
import { W, H, WIDE } from './gfx.js';
import { VOICE } from './voice.js';
const TALK = { a3: 0, a6: 0, c2: 0, c3: 0, c4: 0, e7: 0, e12: 0, f3: 0, f5: 1, f8: 0, f9: 0 };   // which character on screen speaks
export const ANIM = {};   // motion lives inside each shot (sh.a)
const WET = new Set(['cry', 'sob', 'laughcry', 'closedSad']), JOY = new Set(['happy', 'laughcry', 'laugh', 'wacky']);
// default motion: alternate push-in / drift, a bit faster than before so the cut feels alive
const hid = id => [...id].reduce((a, c) => a + c.charCodeAt(0), 0);
const defAnim = (sh, id) => { const i = hid(id); const z = sh.cam?.z ?? 1;
  return i % 3 === 0 ? { cam: { z: z * .86 } } : i % 3 === 1 ? { cam: { x: (sh.cam?.x ?? 0) - 70, z: z * .94 } } : { cam: { x: (sh.cam?.x ?? 0) + 70, z: z * .94 } }; };

export function animShot(sh, id, t, sec) {
  const wcam = { ...(sh.cam || {}), ...(WIDE ? sh.camW || {} : {}) }; sh = { ...sh, cam0: sh.cam, cam: wcam }; let a = sh.a || defAnim(sh, id);
  if (WIDE && sh.camW && a.cam) { const B = { x: 0, y: -420, z: 1, r: 0, ...(sh.cam0 || {}) }, E = { ...B, ...sh.camW }, f = {}; for (const k in a.cam) f[k] = sh.fromW?.[k] ?? (k === 'z' ? E.z * a.cam.z / B.z : k === 'r' ? a.cam.r : E[k] + a.cam[k] - B[k]); a = { ...a, cam: { ...f, ...(sh.fromW || {}) } }; }
  if (WIDE && sh.charsW) sh = { ...sh, chars: sh.charsW };
  const tc = a.crash ? (t - a.crash[0]) / (a.crash[1] - a.crash[0]) : t;   // crash: a fast snap zoom inside [t0, t1] of the shot
  const e = ease(Math.min(1, Math.max(0, tc)));
  const end = { x: 0, y: -420, z: 1, ...(sh.cam || {}) };
  const from = { ...end, ...(a.cam || {}) };
  // 22a pulls back: storyboard cam is the start, ANIM cam is the end
  const cam = a.end ? { x: lerp(end.x, from.x, e), y: lerp(end.y, from.y, e), z: lerp(end.z, from.z, e), r: lerp(end.r || 0, from.r || 0, e) }
    : { x: lerp(from.x, end.x, e), y: lerp(from.y, end.y, e), z: lerp(from.z, end.z, e), r: lerp(from.r || 0, end.r || 0, e) };
  if (WIDE && sh.set !== 'none') { const q = 1 / cam.z; cam.x += (Math.sin(sec * 1.1) * 5 + Math.sin(sec * 2.7 + 1) * 2.4) * q; cam.y += (Math.sin(sec * .9 + 2) * 4 + Math.sin(sec * 2.3) * 2) * q; cam.r = (cam.r || 0) + Math.sin(sec * .8 + 1) * .0022; }   // operator breathing
  if (a.camShake) { const k = a.camShake * (a.crash ? Math.max(.35, 1 - t) : 1); cam.x += (Math.sin(sec * 31) + Math.sin(sec * 17.3) * .6) * k; cam.y += (Math.sin(sec * 27.1) + Math.sin(sec * 13.7) * .5) * k * .7; cam.r += Math.sin(sec * 19.3) * k * .0012; }
  const o = { ...(sh.o || {}), sec };
  for (const [k, [p, q]] of Object.entries(a.o || {})) o[k] = lerp(p, q, t);
  const chars = (sh.chars || []).map((c0, i) => {
    const c = { ...c0, _sec: sec };
    if (c.ride) c.x = o.trikeX + c.ride;
    const ph = i * 1.7 + (c.x || 0) * .003;
    const m = a.mv && a.mv[i];
    const moving = m && t < .999;
    if (m) { const k = 1 - ease(t); c.x += m[0] * k; c.y += m[1] * k; }
    if (a.walk && a.walk.includes(i)) c.legs = moving ? 'walk' : (c0.legs === 'walk' ? 'stand' : c0.legs);
    const gait = c.legs === 'walk' || c.legs === 'run';
    if (gait && moving) { const step = Math.floor(sec * 7.5 + i) % 2; c.legs = step ? c.legs : 'stand'; c.y -= step ? 0 : c.s * .012; }
    else if (gait && !m) { c.legs = Math.floor(sec * 7.5 + i) % 2 ? c.legs : 'stand'; }
    if (TALK[id] === i && VOICE[id]) c.talk = VOICE[id][Math.min(VOICE[id].length - 1, Math.round(sec * 30))];
    // blink: 3 frames every ~3.2 s
    const bt = (((sec + ph) % 3.2) + 3.2) % 3.2;
    if (bt < .1 && BLINKABLE.has(c.ex || 'neutral') && !c.ghost && !c.noBlink) c.ex = 'closed';
    c._breath = Math.sin((sec + ph) * 2.2) * .012;
    // acting: idle head sway, sobs, joyful bounce, waving arms, swaying hugs
    c.headRot = (c.headRot || 0) + Math.sin((sec + ph) * 1.3) * .035;
    if (c0.ex === 'sob' || c0.ex === 'cry') { c.headDy = (c.headDy || 0) + Math.abs(Math.sin(sec * 7)) * 5; c.headRot += Math.sin(sec * 7) * .03; }
    if (JOY.has(c0.ex) && !c.legs?.startsWith?.('sit')) c.y -= c.s * .012 * Math.abs(Math.sin((sec + ph) * 5));
    if (c0.pose === 'waveBoth' || c0.pose === 'wave') { const w = Math.sin((sec + ph) * 11) * 28; c.pose = c0.pose === 'wave' ? { l: [[-20, 70], [-30, 135]], r: [[55, -20], [70 + w, -110]] } : { l: [[-55, -20], [-70 - w, -110]], r: [[55, -20], [70 + w, -110]] }; }
    if (c0.pose === 'hug') c.x += Math.sin(sec * 1.8) * c.s * .012;
    if (c0.pose === 'give') { const k = Math.min(1, t * 2.5); c.pose = { l: [[-20, 70], [-30, 135]], r: [[30 + 40 * k, 70 - 10 * k], [60 + 90 * k, 70 - 10 * k]] }; }
    if (a.nod && a.nod[0] === i && t > a.nod[1] && t < a.nod[2]) { c.y += c.s * .03 * Math.sin(Math.PI * (t - a.nod[1]) / (a.nod[2] - a.nod[1])); if (c.ex === 'closed') c.ex = c0.ex; }
    if (a.shake && a.shake[0] === i) c.x += Math.sin(sec * 38) * a.shake[1] + Math.sin(sec * 23) * a.shake[1] * .5;
    return c;
  });
  // phone UI: slow push (screen space), timed switches and blinking alternates
  let ui = sh.ui;
  if (sh.uiBefore && t < sh.uiBefore.at) ui = sh.uiBefore.ui;
  if (sh.uiBlink && Math.floor(sec / sh.uiBlink.every) % 2) ui = sh.uiBlink.ui;
  if (ui && sh.set === 'bokeh') ui = ui.map(u => ({ ...u, w: u.w * (.94 + .06 * e) }));
  let overlay = sh.overlayAt != null && t < sh.overlayAt ? null : sh.overlay;
  if (overlay) { const ov = overlay, k = 1 + .08 * e; overlay = (g) => { g.save(); g.translate(W / 2, H / 2); g.scale(k, k); g.translate(-W / 2, -H / 2); ov(g, sec, t); g.restore(); }; }
  return { ...sh, _t: t, cam, o, chars, ui, overlay, _cx: end.x, rainSeed: 9 + Math.floor(sec * 15) };
}

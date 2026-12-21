// Turns a still storyboard shot into frame t (0..1 of the shot, sec = seconds into the shot).
// Camera eases from `from` to the shot's cam; characters breathe, blink, walk; per-shot extras below.
const ease = t => t < .5 ? 2 * t * t : 1 - (-2 * t + 2) ** 2 / 2;
const lerp = (a, b, t) => a + (b - a) * t;
const BLINKABLE = new Set(['neutral', 'smile', 'soft', 'sad', 'worried', 'firm', 'stunned', 'tired', 'hopeful', 'gossip', 'shock', 'angry', 'shout']);

// cam: start camera (partial; missing keys = end value). mv: { charIndex: [dx, dy] } start offset, character travels to its storyboard spot.
// o: option tweens { key: [from, to] }. fn(sh, t, sec): custom changes.
export const ANIM = {
  '1a': { cam: { z: .9, r: 0 }, crash: [0, .25], camShake: 11, shake: [0, 9] },
  '1b': { cam: { z: 2.0 }, camShake: 3 },
  '1c': { cam: { z: 1.28 } },
  '1d': { cam: { z: 2.88 } },
  '2a': { cam: { z: 1.0 }, mv: { 1: [-260, 0] } },
  '2b': { cam: { x: -100, z: 1.52 } },
  '2c': { cam: { z: 0.8 } },
  '2d': { cam: { z: 3.24 } },
  '2e': { cam: { x: -200, z: 1.09 } },
  '2f': { cam: { x: 150 } },
  '2g': { cam: { x: 100 }, mv: { 0: [320, 0] } },
  '2h': { cam: { z: 1.6 } },
  '2i': { cam: { z: 2.88 } },
  '3a': { cam: { x: 0, z: 1.1 }, mv: { 1: [-300, 0] } },
  '3b': { cam: { z: 1.7 }, camShake: 2 },
  '3c': { cam: { z: 1.4, r: 0 }, crash: [0, .22], camShake: 11, shake: [0, 9] },
  '3d': { cam: { x: 200 } },
  '3e': { cam: { x: -200, z: 1.14 } },
  '4a': { cam: { z: 0.96 } },
  '4b': { cam: { z: 2.16 } },
  '4c': { cam: { x: 80, z: 1.19 } },
  '4d': { cam: { x: -100 }, mv: { 0: [-320, 0] } },
  '5a': { cam: { z: 1.0 } },
  '5b': { cam: { z: 2.88 } },
  '5c': {},
  '5d': { cam: { x: -420 }, mv: { 0: [-380, 0] } },
  '5e': { cam: { x: -140, z: 1.04 } },
  '5f': { cam: { z: 1.84 } },
  '5g': { cam: { z: 1.68 } },
  '5h': {},
  '5i': { cam: { x: -150, z: 1.42 } },
  '5j': { cam: { z: 2.32 } },
  '5k': { cam: { z: 2.76 } },
  '6a': { cam: { x: 20, z: 1.61 } },
  '6b': { cam: { z: 1.6 }, crash: [0, .2], camShake: 6 },
  '6c': { cam: { z: 2.0 } },
  '6d': { cam: { z: 2.88 } },
  '6e': { cam: { x: 20, z: 2.75 } },
  '6f': { cam: { z: 1.1 } },
  '7a': {},
  '7b': { cam: { z: 0.8 } },
  '7c': { cam: { z: 2.88 } },
  '7d': { cam: { x: -50, z: 2.75 } },
  '7e': { cam: { z: 0.92 } },
  '7f': { cam: { z: 2.88 } },
  '7g': { cam: { z: 2.2 } },
  '7h': { cam: { x: 100, z: 1.52 } },
  '7i': { cam: { z: 0.8 } },
  '7j': { cam: { z: 1.68 } },
  '7k': { cam: { x: -200, z: 2.09 } },
  '7l': { cam: { z: 1.2, y: -520 } },
};
// default motion: alternate push-in / drift, a bit faster than before so the cut feels alive
const hid = id => [...id].reduce((a, c) => a + c.charCodeAt(0), 0);
const defAnim = (sh, id) => { const i = hid(id); const z = sh.cam?.z ?? 1;
  return i % 3 === 0 ? { cam: { z: z * .86 } } : i % 3 === 1 ? { cam: { x: (sh.cam?.x ?? 0) - 70, z: z * .94 } } : { cam: { x: (sh.cam?.x ?? 0) + 70, z: z * .94 } }; };

export function animShot(sh, id, t, sec) {
  const a = ANIM[id] || defAnim(sh, id);
  const tc = a.crash ? (t - a.crash[0]) / (a.crash[1] - a.crash[0]) : t;   // crash: a fast snap zoom inside [t0, t1] of the shot
  const e = ease(Math.min(1, Math.max(0, tc)));
  const end = { x: 0, y: -420, z: 1, ...(sh.cam || {}) };
  const from = { ...end, ...(a.cam || {}) };
  // 22a pulls back: storyboard cam is the start, ANIM cam is the end
  const cam = a.end ? { x: lerp(end.x, from.x, e), y: lerp(end.y, from.y, e), z: lerp(end.z, from.z, e), r: lerp(end.r || 0, from.r || 0, e) }
    : { x: lerp(from.x, end.x, e), y: lerp(from.y, end.y, e), z: lerp(from.z, end.z, e), r: lerp(from.r || 0, end.r || 0, e) };
  if (a.camShake) { const k = a.camShake * (a.crash ? Math.max(.35, 1 - t) : 1); cam.x += (Math.sin(sec * 31) + Math.sin(sec * 17.3) * .6) * k; cam.y += (Math.sin(sec * 27.1) + Math.sin(sec * 13.7) * .5) * k * .7; cam.r += Math.sin(sec * 19.3) * k * .0012; }
  const o = { ...(sh.o || {}) };
  for (const [k, [p, q]] of Object.entries(a.o || {})) o[k] = lerp(p, q, t);
  const chars = (sh.chars || []).map((c0, i) => {
    const c = { ...c0 };
    const ph = i * 1.7 + (c.x || 0) * .003;
    const m = a.mv && a.mv[i];
    const moving = m && t < .999;
    if (m) { const k = 1 - ease(t); c.x += m[0] * k; c.y += m[1] * k; }
    const gait = c.legs === 'walk' || c.legs === 'run';
    if (gait && moving) { const step = Math.floor(sec * 7.5 + i) % 2; c.legs = step ? c.legs : 'stand'; c.y -= step ? 0 : c.s * .012; }
    else if (gait && !m) { c.legs = Math.floor(sec * 7.5 + i) % 2 ? c.legs : 'stand'; }
    // blink: 3 frames every ~3.2 s
    const bt = (sec + ph) % 3.2;
    if (bt < .1 && BLINKABLE.has(c.ex || 'neutral') && !c.ghost) c.ex = 'closed';
    c._breath = Math.sin((sec + ph) * 2.2) * .012;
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
  if (overlay && sh.set === 'bokeh') { const ov = overlay, k = 1 + .07 * e; overlay = (g) => { g.save(); g.translate(540, 960); g.scale(k, k); g.translate(-540, -960); ov(g); g.restore(); }; }
  return { ...sh, cam, o, chars, ui, overlay, _cx: end.x, rainSeed: 9 + Math.floor(sec * 15) };
}

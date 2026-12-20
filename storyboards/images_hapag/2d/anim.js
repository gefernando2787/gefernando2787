// Turns a still storyboard shot into frame t (0..1 of the shot, sec = seconds into the shot).
// Camera eases from `from` to the shot's cam; characters breathe, blink, walk; per-shot extras below.
const ease = t => t < .5 ? 2 * t * t : 1 - (-2 * t + 2) ** 2 / 2;
const lerp = (a, b, t) => a + (b - a) * t;
const BLINKABLE = new Set(['neutral', 'smile', 'soft', 'sad', 'worried', 'firm', 'stunned', 'tired', 'hopeful', 'gossip', 'shock', 'angry', 'shout']);

// cam: start camera (partial; missing keys = end value). mv: { charIndex: [dx, dy] } start offset, character travels to its storyboard spot.
// o: option tweens { key: [from, to] }. fn(sh, t, sec): custom changes.
export const ANIM = {
  '1a': { cam: { z: .8, r: 0 }, crash: [0, .25], camShake: 11, shake: [0, 9] },
  '1b': { cam: { z: 1.25 } },
  '1c': { cam: { z: 1.2, r: 0 }, camShake: 4 },
  '1d': { cam: { z: 1.6 } },
  '2a': { cam: { z: 0.84 } },
  '2b': { cam: { z: 2.0 } },
  '2c': { cam: { x: -240.0, z: 1.3 } },
  '2d': { cam: { x: -140.0, z: 2.12 } },
  '2e': { cam: { z: 1.3, r: 0 }, crash: [0, .22], camShake: 10, shake: [0, 9] },
  '2f': { cam: { z: 1.6 } },
  '2g': { cam: { x: -240.0, z: 1.35 } },
  '2h': { cam: { x: -60.0, z: 1.84 } },
  '2i': { cam: { z: 2.0 } },
  '2j': { cam: { z: 1.44 } },
  '2k': { cam: { z: 1.0, r: 0 }, camShake: 6 },
  '2l': { cam: { z: 1.5, r: 0 }, crash: [0, .25], camShake: 10, shake: [0, 8] },
  '2m': { cam: { x: -300, z: .95 }, mv: { 0: [300, 0] } },
  '3a': { cam: { z: 1.44 } },
  '3b': { cam: { x: -240.0, z: 1.51 } },
  '3c': { cam: { x: 260.0, z: 2.67 } },
  '3d': { cam: { z: 0.8 } },
  '4a': { cam: { z: 1.25 } },
  '4b': { cam: { x: -240, z: 1.08 } },
  '4c': { cam: { x: 240.0, z: 1.06 } },
  '4d': { cam: { z: 2.0 } },
  '4e': { cam: { z: .85, r: 0 }, crash: [0, .2], camShake: 12, shake: [0, 10] },
  '4f': { cam: { z: 1.1 }, mv: { 1: [260, 0] }, camShake: 4 },
  '4g': { cam: { z: 1.5, x: -60 } },
  '4h': { cam: { z: 1.76 } },
  '4i': { cam: { z: 1.0, y: -560 } },
  '5a': { cam: { x: -480 }, mv: { 0: [-380, 0] } },
  '5b': { cam: { x: 690.0, z: 1.47 } },
  '5c': { cam: { z: 1.2 } },
  '5d': { cam: { z: 1.8 }, crash: [0, .3] },
  '5e': { cam: { x: 60.0, z: 1.4 } },
  '5f': { cam: { z: 2.0 } },
  '5g': { cam: { z: 2.08 } },
  '5h': { cam: { z: 3.0 } },
  '5i': { cam: { x: 60.0, z: 2.05 } },
  '5j': { cam: { z: 2.1 } },
  '5k': { cam: { z: 0.96 } },
  '5l': { cam: { z: 1.25 } },
  '5m': { cam: { x: 60.0, z: 1.73 } },
  '6a': { cam: { z: 1.2 } },
  '6b': { cam: { z: 2.16 } },
  '7a': { cam: { z: 1.88 } },
  '7b': { cam: { x: -60.0, z: 3.02 } },
  '7c': { cam: { x: 240.0, z: 1.84 } },
  '7d': { cam: { z: 2.32 } },
  '7e': { cam: { z: 1.62 } },
  '7f': { cam: { x: -240.0, z: 1.19 } },
  '7g': { cam: { x: 660.0, z: 1.84 } },
  '7h': { cam: { z: 2.16 } },
  '7i': { cam: { z: 1.69 } },
  '7j': { cam: { z: 1.3, y: -560 } },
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

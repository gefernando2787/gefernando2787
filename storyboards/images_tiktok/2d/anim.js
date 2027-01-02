// Turns a still storyboard shot into frame t (0..1 of the shot, sec = seconds into the shot).
// Camera eases from `from` to the shot's cam; characters breathe, blink, walk; per-shot extras below.
const ease = t => t < .5 ? 2 * t * t : 1 - (-2 * t + 2) ** 2 / 2;
const lerp = (a, b, t) => a + (b - a) * t;
const BLINKABLE = new Set(['neutral', 'smile', 'soft', 'sad', 'worried', 'firm', 'stunned', 'tired', 'hopeful', 'gossip', 'shock', 'angry', 'shout']);

// cam: start camera (partial; missing keys = end value). mv: { charIndex: [dx, dy] } start offset, character travels to its storyboard spot.
// o: option tweens { key: [from, to] }. fn(sh, t, sec): custom changes.
export const ANIM = {
  '6m0': { cam: { x: 220, z: 1.7, r: -.03 } },
  '6m': { cam: { z: .85 } },
  '5d': { cam: { z: .88 } },
  '1a': { cam: { z: 2.0 } },
  '2a': { cam: { x: -120, z: 1.1 } },
  '2c': { cam: { x: -760, z: 1.3 } },
  '2d': { cam: { x: -200, z: 1.0 } },
  '2e': { cam: { x: 420, z: 1.2 }, shake: [0, 6] },
  '2g': { cam: { z: 1.7, r: 0 } },
  '2h': { cam: { x: -120, y: -560, z: .85 } },
  '2i': { cam: { x: 120 } },
  '2j': { cam: { x: -260 }, mv: { 0: [-420, 0] } },
  '3a': { cam: { z: 1.0 } },
  '3c': { cam: { z: 1.8 } },
  '3d': { cam: { z: 1.05, r: 0 }, shake: [0, 9] },
  '3e': { cam: { z: 2.0 } },
  '3f': { cam: { x: -200, z: 1.2 } },
  '4a': { cam: { x: 900, z: 1.3 }, mv: { 0: [260, 0] } },
  '4c': { cam: { x: -300, z: 1.2 }, mv: { 1: [300, 0] } },
  '4e': { cam: { z: 2.0 } },
  '4f': { cam: { z: 2.0 } },
  '4g': { cam: { z: 2.2 } },
  '4h': { cam: { z: .85, y: -700 } },
  '4i': { cam: { x: -40, z: 1.8 } },
  '4j': { cam: { z: 1.7, r: 0 } },
  '4k': { cam: { y: -620, z: 1.2 }, o: { planeX: [600, -200], planeY: [-560, -900], planeR: [0, -.18] } },
  '5a': { cam: { x: 0, y: -640, z: .95 } },
  '5b': { cam: { x: -600, z: 1.1 } },
  '5c': { cam: { z: 2.1 } },
  '5e': { cam: { z: 1.3 } },
  '5f': { cam: { x: 120, z: 1.4 } },
  '5g': { cam: { y: -560, z: 1.5 } },
  '5h': { cam: { z: 1.4, r: 0 }, shake: [0, 4] },
  '6a': { cam: { x: 0, y: -470, z: 2.0 }, end: true },
  '6d': { cam: { z: 2.2 } },
  '6e': { cam: { x: 600, z: 1.2 }, mv: { 1: [300, 0] } },
  '6f': { cam: { z: 1.8 } },
  '6g': { cam: { x: -200, z: 1.25 } },
  '6h': { cam: { z: 1.9 } },
  '6i': { cam: { z: 2.0 } },
  '6n': { cam: { z: 2.4 } },
  '6p': { cam: { y: -470, z: 2.2 } },
  '7a': { cam: { y: -460, z: 1.1 } },
  '7b': { cam: { x: -760, y: -760, z: 1.5 } },
  '7c': { cam: { x: 100, z: .9 } },
  '7d': { cam: { z: 1.15, r: -.03 }, shake: [2, 7] },
  '7f': { cam: { z: 1.6 }, shake: [0, 3] },
  '7g': { cam: { z: 2.1 } },
  '7i': { cam: { x: 500 }, mv: { 0: [480, 0] } },
  '7j': { cam: { x: -60, z: .9 } },
  '7k': { cam: { z: 1.15 } },
  '7l': { cam: { z: 1.1 } },
  '7m': { cam: { z: 1.0 } },
  '7n': { cam: { z: 1.5 } },
  '7o': { cam: { y: -560, z: 1.3 }, end: false },
};
// default motion: alternate push-in / drift, a bit faster than before so the cut feels alive
const hid = id => [...id].reduce((a, c) => a + c.charCodeAt(0), 0);
const defAnim = (sh, id) => { const i = hid(id); const z = sh.cam?.z ?? 1;
  return i % 3 === 0 ? { cam: { z: z * .86 } } : i % 3 === 1 ? { cam: { x: (sh.cam?.x ?? 0) - 70, z: z * .94 } } : { cam: { x: (sh.cam?.x ?? 0) + 70, z: z * .94 } }; };

export function animShot(sh, id, t, sec) {
  const a = ANIM[id] || defAnim(sh, id);
  const e = ease(Math.min(1, Math.max(0, t)));
  const end = { x: 0, y: -420, z: 1, ...(sh.cam || {}) };
  const from = { ...end, ...(a.cam || {}) };
  // 22a pulls back: storyboard cam is the start, ANIM cam is the end
  const cam = a.end ? { x: lerp(end.x, from.x, e), y: lerp(end.y, from.y, e), z: lerp(end.z, from.z, e), r: lerp(end.r || 0, from.r || 0, e) }
    : { x: lerp(from.x, end.x, e), y: lerp(from.y, end.y, e), z: lerp(from.z, end.z, e), r: lerp(from.r || 0, end.r || 0, e) };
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
